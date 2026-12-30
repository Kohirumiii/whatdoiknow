/* Yayından önce otomatik kontrol. Kurulmuş siteyi (dist) deneme modunda açar ve ölçer:
   sayfa hatası, yana taşma, üst üste binen menü yazısı, kontrast ve erişilebilirlik (axe), 12 px altı yazı,
   ders satırı uzunluğu, ilk açılış dosyasının boyutu, kayma (CLS).
   Çalıştırma: npm run check   (gerekenler: npm i --no-save playwright axe-core ; npx playwright install chromium) */
import { createServer } from "node:http";
import { readFileSync, existsSync, mkdirSync } from "node:fs";
import { gzipSync } from "node:zlib";
import { createRequire } from "node:module";
import { join, extname } from "node:path";
import { chromium } from "playwright";
import { readContent } from "./content-plugin.js";

const DIST = process.env.DIST || "check-dist", SHOTS = process.env.SHOTS || "check-shots";
const MAX_START_KB = 230, MAX_LINE = 80, MIN_TEXT = 12, MIN_SCENE = 11 /* bar sahnesi dizüstünde topluca küçülür */, MAX_CLS = 0.1;
const axe = readFileSync(createRequire(import.meta.url).resolve("axe-core/axe.min.js"), "utf8");
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript", ".css": "text/css", ".svg": "image/svg+xml", ".webp": "image/webp", ".png": "image/png", ".woff2": "font/woff2", ".webmanifest": "application/json" };
const server = createServer((q, r) => {
  const p = join(DIST, decodeURIComponent(new URL(q.url, "http://x").pathname)), f = p.endsWith("/") ? p + "index.html" : p;
  if (!existsSync(f)) { r.writeHead(404); return r.end(); }
  r.writeHead(200, { "content-type": TYPES[extname(f)] || "application/octet-stream" }); r.end(readFileSync(f));
}).listen(0);
await new Promise(r => server.once("listening", r));
const base = `http://localhost:${server.address().port}/`;

const bad = [], fail = (where, what) => { bad.push(`${where}: ${what}`); console.log("✗", where, "→", what); };
mkdirSync(SHOTS, { recursive: true });

/* 1. Dosya boyutu ve veri bölmesi */
const html = readFileSync(join(DIST, "index.html"), "utf8");
const start = [...html.matchAll(/(?:src|href)="\.?\/?(assets\/[^"]+\.js)"/g)].reduce((n, m) => n + gzipSync(readFileSync(join(DIST, m[1]))).length, 0) / 1024;
console.log(`İlk açılış kodu: ${start.toFixed(0)} KB (sınır ${MAX_START_KB})`);
if (start > MAX_START_KB) fail("boyut", `ilk açılış kodu ${start.toFixed(0)} KB, sınır ${MAX_START_KB}`);
const { core, full } = await readContent();
core.PLACEMENT.forEach((z, i) => { if (full.PLACEMENT[i].length !== z.qs) fail(z.id, "soru sayısı tutmuyor"); });
for (const [k, ts] of Object.entries(core.TOPICS)) if ((full.LEARN[k] || []).length < ts.length) fail(k, "bazı konuların anlatımı yok");

/* 2. Sayfalar */
const PAGES = [["ana", ""], ["dmv", "ders/DM/konu/2"], ["dmvtest", "ders/DM/testler"], ["dmvsinav", "test/deneme-dmv"], ["dmvornek", "test/dmv-ornek"], ["menu", "dersler"], ["ders", "ders/KM"], ["muhasebe", "ders/MU"], ["inanc", "ders/FD"], ["konu", "ders/KM/konu/0"], ["testler", "ders/KM/testler"], ["kartlar", "ders/KM/kartlar"], ["test", "test/karisik"], ["hedefler", "hedefler"], ["postit", "notlar"], ["ben", "ben"], ["kart", "kartlar"], ["oturum", "kartlar/terim-km"]];
const SIZES = [[320, 640], [390, 844], [768, 1024], [1200, 900], [1366, 650], [1920, 960], [2560, 1265]];
const seed = `(()=>{const t=new Date().toISOString();const a=["seviye-muhasebe:0","seviye-muhasebe:1","seviye-cince:0","seviye-cince:1"].map(q=>({id:"s"+q,user_id:"local",quiz:"konu:"+q,subject:"x",kind:"topic",level:0,score:3,total:3,wrong:[],asked:[],part:true,created_at:t}));
localStorage.setItem("wdik-attempts",JSON.stringify(a));localStorage.setItem("wdik-name",JSON.stringify("KOHI"));})();`;

/* tarayıcıda çalışır */
const measure = ({ MIN_TEXT, MIN_SCENE }) => {
  const tooSmall = e => parseFloat(getComputedStyle(e).fontSize) * zoomOf(e) < (e.closest(".barscene") && innerWidth > 1000 ? MIN_SCENE : MIN_TEXT) - 0.05;
  const zoomOf = e => { let z = 1; for (; e; e = e.parentElement) z *= +(e.style?.zoom || 1) || 1; return z; };
  const shown = e => e.checkVisibility?.({ opacityProperty: true, visibilityProperty: true }) && e.getBoundingClientRect().width > 0;
  const own = e => [...e.childNodes].some(n => n.nodeType === 3 && n.textContent.trim());
  const texts = [...document.querySelectorAll("body *")].filter(e => own(e) && shown(e) && !e.closest("[aria-hidden=true],script,style,svg"));
  const box = e => { const r = document.createRange(); r.selectNodeContents(e); return r.getBoundingClientRect(); };
  const hits = [];
  document.querySelectorAll(".mitem,.mr2,.bnav,.csign,.ftabs,.phh").forEach(g => {
    const ts = texts.filter(e => g.contains(e)).map(e => [e, box(e)]);
    ts.forEach(([a, p], i) => ts.slice(i + 1).forEach(([b, q]) => {
      if (a.contains(b) || b.contains(a)) return;
      if (Math.min(p.right, q.right) - Math.max(p.left, q.left) > 2 && Math.min(p.bottom, q.bottom) - Math.max(p.top, q.top) > 6) hits.push(a.textContent.trim() + " × " + b.textContent.trim());
    }));
  });
  document.querySelectorAll(".mname b").forEach(e => { const t = e.textContent.trim(); if (shown(e) && !/\s/.test(t)) { const r = document.createRange(); r.selectNodeContents(e); if (r.getClientRects().length > 1) hits.push("bölünen kelime: " + t); } });
  /* yazı kendi kutusundan (kâğıt, tahta, düğme) dışarı çıkmasın */
  const out = [];
  texts.forEach(e => {
    const b = e.closest(".paper,.face>div,.brd,.csign nav,.bnav a,.bnav button,button,a.solid,a.ghost"); if (!b || e.closest(".scroll,pre")) return;
    const B = b.getBoundingClientRect();
    for (const n of e.childNodes) if (n.nodeType === 3 && n.textContent.trim()) { const r = document.createRange(); r.selectNodeContents(n); if ([...r.getClientRects()].some(q => q.right > B.right + 1.5 || q.left < B.left - 1.5)) out.push(n.textContent.trim().slice(0, 24)); }
  });
  document.querySelectorAll(".loy ol").forEach(o => { const p = o.closest(".paper").getBoundingClientRect(); if ([...o.children].some(c => c.getBoundingClientRect().right > p.right - 4)) out.push("damga kartı"); });
  const para = [...document.querySelectorAll(".lbody p,.lbody li,.lintro")].sort((a, b) => b.textContent.length - a.textContent.length)[0];
  let line = 0;
  if (para) { const c = document.createElement("canvas").getContext("2d"), s = getComputedStyle(para); c.font = `${s.fontWeight} ${s.fontSize} ${s.fontFamily}`; line = Math.round(para.clientWidth / (c.measureText(para.textContent).width / para.textContent.length)); }
  return {
    side: document.documentElement.scrollWidth - innerWidth,
    small: [...new Set(texts.filter(e => !e.classList.contains("sr") && tooSmall(e)).map(e => `${e.tagName.toLowerCase()}.${e.className} "${e.textContent.trim().slice(0, 18)}" ${(parseFloat(getComputedStyle(e).fontSize) * zoomOf(e)).toFixed(1)}px`))].slice(0, 6),
    hits: hits.slice(0, 4), out: [...new Set(out)].slice(0, 4), line, empty: !document.querySelector("main")?.textContent.trim() || !!document.querySelector(".loading"),
  };
};

const browser = await chromium.launch(process.env.CHROMIUM ? { executablePath: process.env.CHROMIUM } : {});
for (const theme of ["dark", "light"]) for (const [w, h] of SIZES) {
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, reducedMotion: "reduce", serviceWorkers: "block" });
  await ctx.addInitScript(seed + `localStorage.setItem("wdik-theme","${theme}")`);
  await ctx.addInitScript(() => { window.__cls = 0; new PerformanceObserver(l => l.getEntries().forEach(e => { if (!e.hadRecentInput) window.__cls += e.value; })).observe({ type: "layout-shift", buffered: true }); });
  if (process.env.FONT_CSS) await ctx.route("**://fonts.googleapis.com/**", r => r.fulfill({ contentType: "text/css", body: readFileSync(process.env.FONT_CSS, "utf8") })); /* internetsiz ortam için */
  const page = await ctx.newPage(); let where = "";
  page.on("pageerror", e => fail(where, "sayfa hatası: " + e.message));
  for (const [name, path] of PAGES) {
    where = `${name} ${w}px ${theme}`;
    await page.goto(base + "?" + name + "#/" + path);
    await page.waitForFunction(() => document.querySelector("main")?.textContent.trim() && !document.querySelector(".loading"), null, { timeout: 15000 }).catch(() => {});
    await page.evaluate(() => document.fonts.ready); await page.waitForTimeout(450);
    const m = await page.evaluate(measure, { MIN_TEXT, MIN_SCENE });
    if (m.empty) fail(where, "sayfa boş ya da yüklenmedi");
    if (m.side > 0) fail(where, `yana ${m.side} px taşıyor`);
    if (m.small.length) fail(where, "çok küçük yazı: " + m.small.join(" | "));
    if (m.out.length) fail(where, "kutusundan taşan yazı: " + m.out.join(" | "));
    if (m.hits.length) fail(where, "üst üste binen yazı: " + m.hits.join(" | "));
    if (w <= 760) { const off = await page.evaluate(() => { const t = document.querySelector(".bnav"); return t ? Math.round(innerHeight - t.getBoundingClientRect().bottom) : 0; }); if (off) fail(where, `alt menü ekranın altına yapışık değil (${off} px)`); }
    if (m.line > MAX_LINE) fail(where, `satırda ${m.line} karakter`);
    if (name === "konu" && w >= 1366 && theme === "dark") console.log(`Ders satırı ${w}px: ${m.line} karakter`);
    const cls = await page.evaluate(() => window.__cls); if (cls > MAX_CLS) fail(where, `kayma (CLS) ${cls.toFixed(2)}`);
    if (w === 390 || w === 1366) {
      await page.evaluate(axe);
      const v = await page.evaluate(() => axe.run({ runOnly: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"] }).then(r => r.violations.map(x => `${x.id} (${x.nodes.length}): ` + x.nodes.slice(0, 3).map(n => n.target.join(" ") + " " + (n.any[0]?.data?.contrastRatio || "")).join(", "))));
      v.forEach(x => fail(where, x));
    }
    if (["ana", "menu", "ders", "konu", "dmv", "dmvtest", "dmvsinav"].includes(name)) await page.screenshot({ path: `${SHOTS}/${name}-${w}-${theme}.png` });
  }
  await ctx.close();
}
await browser.close(); server.close();
console.log(bad.length ? `\n${bad.length} sorun bulundu, yayınlanmamalı.` : "\nBütün kontroller geçti ✓");
process.exit(bad.length ? 1 : 0);
