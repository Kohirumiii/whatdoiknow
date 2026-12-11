/* What do I know?: sayfanın çalışma mantığı. Soruları değiştirmek için quizzes.js dosyasına bak. */
{
const QUIZZES = window.QUIZZES || [];
const PLACEMENT = window.PLACEMENT || [];   /* seviye testleri: placement.js */
const CFG = window.GLOWUP_CONFIG || {};
const REMOTE = !!(CFG.SUPABASE_URL && CFG.SUPABASE_KEY);
const app = document.getElementById("app");
const L = "ABCD";
const LV = {1:"Başlangıç",2:"Orta",3:"İleri"};
const lvName = n => LV[n] || ("Seviye " + n);
const esc = s => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;","'":"&#39;"}[c]));
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const store = { get(k, d) { try { const v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } },
                set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} } };

document.getElementById("s1").textContent = QUIZZES.length;
document.getElementById("s2").textContent = QUIZZES.reduce((n, z) => n + z.qs.length, 0);

let name = store.get("glowup-name", "");
let level = store.get("glowup-level", 0);
let results = [];            /* {name, quiz, subject, level, score, total, wrong, part, created_at} */
let resState = "wait";       /* wait | on | local | err */
let saveMsg = "";
let st = { view: "home" };

const make = (q, z, k) => { const opts = shuffle([q.ok, ...q.no]); return { q: q.q, opts, a: opts.indexOf(q.ok), why: q.why || "", src: z.subject, ar: z.id.includes("osmanlica"), qi: z.id + ":" + k }; };

/* ---------- puanlar: Supabase varsa orada, yoksa bu tarayıcıda ---------- */
const api = (path, opt = {}) => fetch(CFG.SUPABASE_URL.replace(/\/$/, "") + "/rest/v1/" + path, {
  ...opt, headers: { apikey: CFG.SUPABASE_KEY, Authorization: "Bearer " + CFG.SUPABASE_KEY, "Content-Type": "application/json", ...(opt.headers || {}) } });

async function loadResults() {
  if (!REMOTE) { results = store.get("glowup-results", []); resState = "local"; return; }
  try {
    const r = await api("results?select=*&order=created_at.desc&limit=500");
    if (!r.ok) throw new Error(r.status);
    results = await r.json(); resState = "on";
  } catch (e) { results = store.get("glowup-results", []); resState = "err"; }
}
async function saveResult(rec) {
  if (!REMOTE || resState === "err") {
    const all = store.get("glowup-results", []); all.unshift({ ...rec, created_at: new Date().toISOString() });
    store.set("glowup-results", all.slice(0, 300)); results = store.get("glowup-results", []);
    saveMsg = REMOTE ? "Sunucuya ulaşılamadı, puanın bu tarayıcıya kaydedildi." : "Puanın bu tarayıcıya kaydedildi.";
    return;
  }
  try {
    const r = await api("results", { method: "POST", headers: { Prefer: "return=representation" }, body: JSON.stringify(rec) });
    if (!r.ok) throw new Error(r.status);
    const row = (await r.json())[0]; if (row) results.unshift(row);
    saveMsg = "Puanın kaydedildi.";
  } catch (e) { saveMsg = "Puanın kaydedilemedi. İnternet bağlantını kontrol et."; }
}

/* ---------- akış ---------- */
function start(id, items) {
  const pz = PLACEMENT.find(x => x.id === id);
  const z = pz ? { lesson: "Seviye testi", title: "", ...pz } : QUIZZES.find(x => x.id === id);
  let list = items;
  if (!list) {
    if (pz) list = pz.qs.map((q, k) => ({ ...make(q, pz, k), lv: q.lv }));
    else     if (id === "karisik") list = shuffle(QUIZZES.filter(q => (!level || q.level === level) && !lockedBy(q)).flatMap(z => z.qs.map((q, k) => make(q, z, k)))).slice(0, 10);
    else if (z && !lockedBy(z)) list = z.qs.map((q, k) => make(q, z, k));
  }
  if (!list || !list.length) { home(); return; }
  st = { view: "quiz", id, full: !items, saved: false, z: z || { subject: "Karışık test", lesson: "Rastgele 10 soru", title: "", level: level || 0 }, items: list, i: 0, picks: list.map(() => null), sel: list.map(() => null), undo: [], redo: [] };
  if (location.hash !== "#" + id) history.replaceState(null, "", "#" + id);
  render(); window.scrollTo(0, 0);
}
function home() { st = { view: "home" }; if (location.hash) history.replaceState(null, "", location.pathname + location.search); render(); }
function render() { if (st.view === "home") return renderHome(); if (st.view === "quiz") return renderQuiz(); renderDone(); }

function best(id) {
  const a = results.filter(r => r.quiz === id && r.name === name && !r.part); if (!a.length) return "";
  const b = a.reduce((x, y) => y.score / y.total > x.score / x.total ? y : x);
  return `<br><span class="best">En iyi puanın: ${b.score}/${b.total}</span>`;
}
/* ---------- kilit: aynı dersteki bir test, bir öncekinden en az %70 almadan açılmaz ---------- */
const PASS = 0.7;
const cleared = new Set();   /* bu oturumda geçilen testler; puan sunucuya ulaşmadan da kilit açılsın diye */
const num = id => +(id.match(/(\d+)$/) || [0, 0])[1];
const chain = z => QUIZZES.filter(x => x.subject === z.subject).sort((a, b) => (a.level || 1) - (b.level || 1) || num(a.id) - num(b.id));
const near = (z, d) => { const c = chain(z), k = c.indexOf(z); return k < 0 ? null : c[k + d] || null; };
const passed = id => cleared.has(name + "|" + id) || results.some(r => r.quiz === id && r.name === name && !r.part && r.score / r.total >= PASS);
const lockedBy = z => { const p = near(z, -1); return p && !passed(p.id) ? p : null; };

const fmt = t => { const d = new Date(t); return d.toLocaleDateString("tr-TR", { day: "numeric", month: "short" }) + " " + d.toLocaleTimeString("tr-TR", { hour: "2-digit", minute: "2-digit" }); };

function resultsHtml() {
  if (resState === "wait") return `<section class="results"><h2>Sonuçlar</h2><p class="hint">Sonuçlar yükleniyor…</p></section>`;
  const note = resState === "on" ? "Bu siteye giren herkes bu tabloyu görür." : resState === "err" ? "Sunucuya ulaşılamadı. Sadece bu tarayıcıdaki sonuçlar görünüyor." : "Sonuçlar şimdilik sadece bu tarayıcıda saklanıyor.";
  if (!results.length) return `<section class="results"><h2>Sonuçlar</h2><p class="hint">${note} Henüz sonuç yok. Bir test bitirince puanın buraya eklenir.</p></section>`;
  const by = {};
  for (const r of results) (by[r.name] = by[r.name] || []).push(r);
  const people = Object.entries(by).map(([n, a]) => ({ n, c: a.length, pct: Math.round(a.reduce((s, r) => s + r.score / r.total, 0) / a.length * 100), last: a.reduce((m, r) => Math.max(m, +new Date(r.created_at)), 0) })).sort((x, y) => y.last - x.last);
  const recent = results.slice().sort((x, y) => new Date(y.created_at) - new Date(x.created_at)).slice(0, 12);
  return `<section class="results"><h2>Sonuçlar</h2><p class="hint" style="margin-top:0">${note}</p><div class="rcols">
  <div><h3>Kişiler</h3><div class="scroll"><table><thead><tr><th>Kişi</th><th class="r">Test</th><th class="r">Ortalama</th><th class="r">Son test</th></tr></thead><tbody>${people.map(p => `<tr><td>${esc(p.n)}</td><td class="r">${p.c}</td><td class="r">%${p.pct}</td><td class="r">${esc(fmt(p.last))}</td></tr>`).join("")}</tbody></table></div></div>
  <div><h3>Son denemeler</h3><div class="scroll"><table><thead><tr><th>Kişi</th><th>Test</th><th class="r">Puan</th><th class="r">Tarih</th></tr></thead><tbody>${recent.map(r => `<tr><td>${esc(r.name)}</td><td>${esc(r.subject)}${r.part ? " (yanlışlar)" : ""}</td><td class="r">${r.score}/${r.total}</td><td class="r">${esc(fmt(r.created_at))}</td></tr>`).join("")}</tbody></table></div></div>
  </div></section>`;
}

function renderHome() {
  const levels = [...new Set(QUIZZES.map(z => z.level || 1))].sort();
  const shown = QUIZZES.filter(z => !level || (z.level || 1) === level);
  app.innerHTML = `
  <form class="who" id="who">${name ? `<span>Merhaba <b>${esc(name)}</b>. Puanların bu isimle kaydedilir.</span><button type="button" class="ghost" data-rename>Değiştir</button>` :
    `<label for="nm">Adın ne? Puanların bu isimle kaydedilir.</label><input id="nm" maxlength="40" autocomplete="nickname" placeholder="Örneğin kohi"><button class="solid">Kaydet</button>`}</form>
  ${levels.length > 1 ? `<div class="chips"><button class="chip${level ? "" : " on"}" data-lv="0">Tüm seviyeler</button>${levels.map(l => `<button class="chip${level === l ? " on" : ""}" data-lv="${l}">${esc(lvName(l))}</button>`).join("")}</div>` : ""}
  <h2 class="sec">Seviye testleri</h2>
  <p class="hint" style="margin:0 0 14px">Her ders için 15–24 soruluk bir test. Sorular kolaydan zora gider; sonunda seviyeni ve derse nereden başlaman gerektiğini söyler.</p>
  <div class="grid">${PLACEMENT.map(z => { const b = lastPlacement(z.id);
    return `<button class="card place" data-go="${esc(z.id)}"><span class="code">${esc(z.code)}</span><h3>${esc(z.subject)}</h3><small>Seviye testi · ${z.qs.length} soru${b ? `<br><span class="best">Son sonucun: ${esc(placeName(b.level))}</span>` : ""}</small></button>`; }).join("")}</div>
  <h2 class="sec">Ders testleri</h2>
  <div class="grid">
  <button class="card mix" data-go="karisik"><span class="code">10</span><h3>Karışık test</h3><small>${level ? esc(lvName(level)) + " seviyesinden" : "Tüm derslerden"} rastgele 10 soru</small></button>
  ${shown.map(z => { const p = lockedBy(z);
    return `<button class="card${p ? " locked" : ""}" data-go="${esc(z.id)}" ${p ? "disabled" : ""}><span class="code">${esc(z.code)}</span><h3>${esc(z.subject)}</h3><small>${esc(z.lesson)}<span class="lvl">${esc(lvName(z.level || 1))}</span> · ${z.qs.length} soru<br>${esc(z.title)}${p ? `<br><span class="lock">Kilitli: önce ${esc(p.lesson)} testinden en az %${Math.round(PASS * 100)} al</span>` : best(z.id)}</small></button>`; }).join("")}
  </div>
  <p class="hint">Bir dersin sonraki testi, öncekinden en az %${Math.round(PASS * 100)} alınca açılır. Bir testi açınca adres o teste gider. O linki paylaşırsan, açan kişi doğrudan aynı testi görür.</p>
  ${resultsHtml()}`;
}

function sheet() {
  const cnt = st.picks.filter(p => p !== null).length;
  const ok = st.items.filter((it, k) => st.picks[k] === it.a).length;
  return `<aside class="sheet" aria-label="Cevap kâğıdı"><header>Cevap kâğıdı<span>${cnt} / ${st.items.length}</span></header><div class="rows">${st.items.map((it, k) => {
    const p = st.picks[k];
    return `<button class="row${k === st.i && st.view === "quiz" ? " cur" : ""}" data-row="${k}" ${p === null && k !== st.i ? "disabled" : ""} aria-label="Soru ${k + 1}"><span class="n">${k + 1}</span>${it.opts.map((_, j) => {
      let c = "dot";
      if (p !== null) { if (j === p) c += " pick " + (p === it.a ? "okd" : "badd"); else if (j === it.a) c += " ring"; else c += " x"; }
      return `<span class="${c}">${L[j]}</span>`; }).join("")}${it.opts.length < 4 ? "<span></span>".repeat(4 - it.opts.length) : ""}</button>`; }).join("")}</div>
    <div class="tally"><span>Doğru <b style="color:var(--ok)">${ok}</b></span><span>Yanlış <b style="color:var(--bad)">${cnt - ok}</b></span><span>Boş <b>${st.items.length - cnt}</b></span></div></aside>`;
}

function renderQuiz() {
  const it = st.items[st.i], p = st.picks[st.i], s = st.sel[st.i], n = st.items.length, last = st.picks.every(x => x !== null);
  const dir = it.ar ? ' dir="auto"' : "";
  const doc = st.z.doc && /^https:\/\//.test(st.z.doc) ? ` · <a class="doc" href="${esc(st.z.doc)}" target="_blank" rel="noopener">Dersi aç</a>` : "";
  app.innerHTML = `<div class="bar"><div><h2>${esc(st.z.subject)}</h2><div class="sub">${esc(st.z.lesson)}${st.z.title ? " · " + esc(st.z.title) : ""}${doc}</div></div><button class="ghost" data-home>Tüm testler</button></div>
  <div class="lay"><section aria-live="polite">
    <div class="qno">Soru ${st.i + 1} / ${n}${st.id === "karisik" ? " · " + esc(it.src) : ""}</div>
    <p class="q"${dir}><bdi>${esc(it.q)}</bdi></p>
    <div class="opts">${it.opts.map((o, j) => {
      let c = "opt"; if (p !== null) { if (j === it.a) c += " ok"; else if (j === p) c += " bad"; else c += " dim"; } else if (j === s) c += " sel";
      return `<button class="${c}" data-pick="${j}" ${p !== null ? "disabled" : `aria-pressed="${j === s}"`}><span class="b">${L[j]}</span><bdi${dir}>${esc(o)}</bdi></button>`; }).join("")}</div>
    ${p === null ? `<div class="next"><button class="solid" data-confirm ${s === null ? "disabled" : ""}>Cevapla</button><button class="ghost" data-undo ${st.undo.length ? "" : "disabled"} title="Ctrl+Z">Geri al</button><button class="ghost" data-redo ${st.redo.length ? "" : "disabled"} title="Ctrl+Y">Yinele</button></div>
      <p class="keys">İpucu: A, B, C, D veya 1–4 tuşlarıyla seç, Enter ile cevapla. Ctrl+Z geri alır, Ctrl+Y yineler.</p>` :
      `<div class="fb ${p === it.a ? "ok" : "bad"}"><b>${p === it.a ? "Doğru!" : "Yanlış. Doğru cevap: " + L[it.a]}</b>${esc(it.why)}</div>
      <div class="next">${last ? `<button class="solid" data-done>Sonucu gör</button>` : `<button class="solid" data-next>Sonraki soru</button>`}<span class="keys">Enter ile devam</span></div>`}
  </section>${sheet()}</div>`;
  const f = app.querySelector(p !== null ? ".solid" : s !== null ? "[data-confirm]" : ".opt"); if (f && st.moved) f.focus({ preventScroll: true });
}

/* ---------- seviye testi sonucu: her seviyede en az %60 doğru → o seviye geçildi; sırayla ---------- */
const PLACE_PASS = 0.6;
const placeName = n => ["Başlangıç", "Orta", "İleri", "İleri+"][n] || "Başlangıç";
const lastPlacement = id => results.filter(r => r.quiz === id && r.name === name && !r.part).sort((a, b) => new Date(b.created_at) - new Date(a.created_at))[0];
function placement() {
  const by = {};
  st.items.forEach((it, k) => { const b = by[it.lv] = by[it.lv] || { n: 0, ok: 0 }; b.n++; if (st.picks[k] === it.a) b.ok++; });
  const lvs = Object.keys(by).map(Number).sort();
  let reached = 0;
  for (const l of lvs) { if (by[l].ok / by[l].n >= PLACE_PASS) reached = l; else break; }
  return { by, lvs, reached };
}
function placementHtml(r) {
  const advice = (st.z.start && st.z.start[r.reached]) || "";
  return `<div class="place-res"><h3>Seviyen: ${esc(placeName(r.reached))}</h3><p>${esc(advice)}</p>
  ${r.lvs.map(l => { const b = r.by[l], pc = Math.round(b.ok / b.n * 100), okL = b.ok / b.n >= PLACE_PASS;
    return `<div class="lvrow"><span>${esc(lvName(l))}</span><span class="track"><span style="width:${pc}%" class="${okL ? "g" : "r"}"></span></span><b>${b.ok}/${b.n}</b></div>`; }).join("")}
  <p class="hint" style="margin-top:8px">Bir seviyeyi geçmek için o seviyedeki soruların en az %${Math.round(PLACE_PASS * 100)}'ı doğru olmalı.</p></div>`;
}

function renderDone() {
  const n = st.items.length, ok = st.items.filter((it, k) => st.picks[k] === it.a).length, pct = Math.round(ok / n * 100);
  const isPlace = !!st.z.start && st.full, pr = isPlace ? placement() : null;
  if (!st.saved) {
    st.saved = true;
    if (name) { saveMsg = "Puanın kaydediliyor…"; saveResult({ name, quiz: st.id, subject: st.z.subject + (st.z.start ? " (seviye testi)" : ""), level: isPlace ? pr.reached : (st.z.level || 0), score: ok, total: n, wrong: st.items.filter((it, k) => st.picks[k] !== it.a).map(it => it.qi), part: !st.full }).then(() => { const e = document.getElementById("sv"); if (e) e.textContent = saveMsg; }); }
    else saveMsg = "Puanın kaydedilmedi, çünkü adını yazmadın. Ana sayfada adını yazarsan sonraki testler kaydedilir.";
  }
  const pass = st.full && ok / n >= PASS, nx = st.full ? near(st.z, 1) : null;
  if (pass) cleared.add(name + "|" + st.id);
  const unlock = !nx ? "" : pass ? `<p>Sonraki test açıldı: <b>${esc(nx.lesson)}</b></p>` : `<p>Sonraki test (${esc(nx.lesson)}) için en az %${Math.round(PASS * 100)} gerekiyor.</p>`;
  const msg = pct >= 80 ? "Harika! Bu dersi iyi anlamışsın." : pct >= 50 ? "İyi gidiyor. Yanlışlara bir daha bak." : "Dersi bir kez daha oku, sonra tekrar dene.";
  app.innerHTML = `<div class="bar"><div><h2>${esc(st.z.subject)}: sonuç</h2><div class="sub">${esc(st.z.lesson)}</div></div><button class="ghost" data-home>Tüm testler</button></div>
  <p class="saved" id="sv">${esc(saveMsg)}</p>
  <div class="res"><div><div class="score"><div class="num">${ok}<small> / ${n}</small></div><p><b>%${pct}</b>${isPlace ? "" : " · " + msg}</p>${isPlace ? placementHtml(pr) : unlock}
    <div class="next">${nx && pass ? `<button class="solid" data-go="${esc(nx.id)}">Sonraki teste geç</button><button class="ghost" data-again>Baştan çöz</button>` : `<button class="solid" data-again>Baştan çöz</button>`}${ok < n ? `<button class="ghost" data-wrong>Sadece yanlışları çöz</button>` : ""}</div></div>
    <div style="margin-top:20px">${sheet()}</div></div>
  <div class="review">${st.items.map((it, k) => { const p = st.picks[k], good = p === it.a, dir = it.ar ? ' dir="auto"' : "";
    return `<div class="rv${good ? "" : " bad"}"><p${dir}>${k + 1}. ${esc(it.q)}</p><div${dir}>${good ? `<span class="c">✓ ${esc(it.opts[it.a])}</span>` : `<span class="y">Senin cevabın: ${esc(it.opts[p])}</span><br><span class="c">Doğru: ${esc(it.opts[it.a])}</span>`}<br>${esc(it.why)}</div></div>`; }).join("")}</div></div>`;
}

/* Bir seçenek önce sadece seçilir; "Cevapla" deyince kesinleşir. Geri al / yinele sadece kesinleşmemiş seçimlerde çalışır. */
function pick(j) {
  if (st.view !== "quiz" || st.picks[st.i] !== null || j >= st.items[st.i].opts.length || st.sel[st.i] === j) return;
  st.undo.push({ k: st.i, from: st.sel[st.i], to: j }); st.redo = [];
  st.sel[st.i] = j; st.moved = true; render();
}
function answer() {
  if (st.view !== "quiz" || st.picks[st.i] !== null || st.sel[st.i] === null) return;
  const k = st.i; st.picks[k] = st.sel[k];
  st.undo = st.undo.filter(h => h.k !== k); st.redo = st.redo.filter(h => h.k !== k);
  st.moved = true; render();
}
function step(back) {
  if (st.view !== "quiz") return;
  const h = (back ? st.undo : st.redo).pop(); if (!h) return;
  (back ? st.redo : st.undo).push(h);
  st.sel[h.k] = back ? h.from : h.to; st.i = h.k; st.moved = true; render();
}
function next() {
  if (st.view !== "quiz" || st.picks[st.i] === null) return;
  const k = st.picks.findIndex(x => x === null);
  if (k < 0) { st.view = "done"; render(); window.scrollTo(0, 0); return; }
  st.i = st.i + 1 < st.items.length && st.picks[st.i + 1] === null ? st.i + 1 : k; st.moved = true; render();
}

app.addEventListener("submit", e => {
  e.preventDefault();
  const v = (document.getElementById("nm")?.value || "").trim().slice(0, 40);
  if (v) { name = v; store.set("glowup-name", name); render(); }
});
app.addEventListener("click", e => {
  const b = e.target.closest("button,a"); if (!b) return;
  if (b.dataset.go) start(b.dataset.go);
  else if (b.dataset.lv !== undefined) { level = +b.dataset.lv; store.set("glowup-level", level); render(); }
  else if (b.hasAttribute("data-rename")) { name = ""; store.set("glowup-name", ""); render(); document.getElementById("nm")?.focus(); }
  else if (b.hasAttribute("data-home")) home();
  else if (b.dataset.pick !== undefined) pick(+b.dataset.pick);
  else if (b.hasAttribute("data-confirm")) answer();
  else if (b.hasAttribute("data-undo")) step(true);
  else if (b.hasAttribute("data-redo")) step(false);
  else if (b.hasAttribute("data-next")) next();
  else if (b.hasAttribute("data-done")) { st.view = "done"; render(); window.scrollTo(0, 0); }
  else if (b.dataset.row !== undefined && st.view === "quiz") { st.i = +b.dataset.row; render(); }
  else if (b.hasAttribute("data-again")) start(st.id);
  else if (b.hasAttribute("data-wrong")) { const w = st.items.filter((it, k) => st.picks[k] !== it.a).map(it => { const o = shuffle(it.opts); return { ...it, opts: o, a: o.indexOf(it.opts[it.a]) }; }); start(st.id, w); }
});
document.addEventListener("keydown", e => {
  if (st.view !== "quiz" || e.altKey) return;
  const k = e.key.toUpperCase();
  if (e.ctrlKey || e.metaKey) {
    if (k === "Z") { step(!e.shiftKey); e.preventDefault(); }
    else if (k === "Y") { step(false); e.preventDefault(); }
    return;
  }
  if (k.length === 1 && "ABCD".includes(k)) { pick("ABCD".indexOf(k)); e.preventDefault(); }
  else if (k.length === 1 && "1234".includes(k)) { pick(+k - 1); e.preventDefault(); }
  else if (e.key === "Enter" && st.picks[st.i] === null && !e.target.closest("button,a")) { answer(); e.preventDefault(); }
  else if ((e.key === "Enter" || e.key === "ArrowRight") && st.picks[st.i] !== null && !e.target.closest("button,a")) { next(); e.preventDefault(); }
});
const fromHash = () => { const h = decodeURIComponent(location.hash.slice(1)); if (h && (h === "karisik" || QUIZZES.some(z => z.id === h) || PLACEMENT.some(z => z.id === h))) { if (st.id !== h || st.view === "home") start(h); } else if (st.view !== "home") home(); };
window.addEventListener("hashchange", fromHash);
/* Kilitler puanlara bağlı: sunucudan puanlar gelmeden linkteki testi açma. Yerel modda puanlar hemen yüklenir. */
const ready = loadResults();
render();
if (resState === "wait") ready.then(() => { fromHash(); if (st.view === "home") render(); });
else fromHash();
}
