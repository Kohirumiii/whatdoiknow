/* Veri katmanı. Giriş yapılmışsa Supabase'den, yapılmamışsa (misafir) bu tarayıcıdan (localStorage) okur/yazar.
   Böylece site hesapsız da çalışır; giriş yapanlar (sen ve sevgilin) cihazlar arası eşitlenir ve birbirini görür. */
import { createClient } from "@supabase/supabase-js";
import { SUPABASE_URL, SUPABASE_KEY } from "../config.js";

export const REMOTE = !!(SUPABASE_URL && SUPABASE_KEY) && !import.meta.env.VITE_LOCAL; /* VITE_LOCAL=1: test için deneme modu */
export const sb = REMOTE ? createClient(SUPABASE_URL, SUPABASE_KEY) : null;
let online = false; /* giriş yapılmış mı */
export const setOnline = v => { online = !!(sb && v); };
const live = () => online;

const get = (k, d) => { try { const v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch { return d; } };
const set = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* dolu olabilir */ } };

export const LOCAL_USER = { id: "local", name: get("wdik-name", ""), color: "#7b4a2a" };

export async function listAttempts() {
  if (!live()) return get("wdik-attempts", []);
  const { data, error } = await sb.from("attempts").select("*").order("created_at", { ascending: false }).limit(3000);
  if (error) throw error;
  return data;
}

export async function addAttempt(rec) {
  if (!live()) {
    const row = { ...rec, id: Date.now(), user_id: "local", created_at: new Date().toISOString() };
    set("wdik-attempts", [row, ...get("wdik-attempts", [])].slice(0, 2000));
    return row;
  }
  const { data, error } = await sb.from("attempts").insert(rec).select().single();
  if (error) throw error;
  return data;
}

/* Rainex bir test bitirince sayfa yenilemeden görünsün. */
export function watchAttempts(cb) {
  if (!live()) return () => {};
  const ch = sb.channel("attempts-feed")
    .on("postgres_changes", { event: "INSERT", schema: "public", table: "attempts" }, p => cb(p.new))
    .subscribe();
  return () => { sb.removeChannel(ch); };
}

export async function listProfiles() {
  if (!live()) return [{ ...LOCAL_USER, name: get("wdik-name", "") }];
  const { data, error } = await sb.from("profiles").select("*").order("created_at");
  if (error) throw error;
  return data;
}

export async function saveProfile(id, patch) {
  if (!live()) { if (patch.name !== undefined) set("wdik-name", patch.name); return { ...LOCAL_USER, ...patch }; }
  const { data, error } = await sb.from("profiles").update(patch).eq("id", id).select().single();
  if (error) throw error;
  return data;
}

/* ---------- 2. aşama tabloları: goals, checks, penalties, rewards, ledger ---------- */
const T = name => "wdik-t-" + name;
export async function listTable(table) {
  if (!live()) return get(T(table), []);
  const { data, error } = await sb.from(table).select("*").order("created_at").limit(5000);
  if (error) throw error;
  return data;
}
export async function insertRow(table, row) {
  if (!live()) {
    const r = { user_id: "local", created_by: "local", ...row, id: Date.now() + Math.floor(Math.random() * 1000), created_at: new Date().toISOString() };
    set(T(table), [...get(T(table), []), r]);
    return r;
  }
  const { data, error } = await sb.from(table).insert(row).select().single();
  if (error) throw error;
  return data;
}
export async function deleteRow(table, id) {
  if (!live()) { set(T(table), get(T(table), []).filter(r => r.id !== id)); return; }
  const { error } = await sb.from(table).delete().eq("id", id);
  if (error) throw error;
}
export function watchTable(table, cb) {
  if (!live()) return () => {};
  const ch = sb.channel("t-" + table).on("postgres_changes", { event: "*", schema: "public", table }, () => cb()).subscribe();
  return () => { sb.removeChannel(ch); };
}

export async function updateRow(table, id, patch) {
  if (!live()) {
    const rows = get(T(table), []).map(r => r.id === id ? { ...r, ...patch } : r);
    set(T(table), rows);
    return rows.find(r => r.id === id);
  }
  const { data, error } = await sb.from(table).update(patch).eq("id", id).select().single();
  if (error) throw error;
  return data;
}

/* Kalem izleri: (kaynak, kişi, sayfa) başına tek satır */
export async function saveStrokes(resource_id, user_id, page, strokes) {
  if (!live()) {
    const all = get(T("annotations"), []), i = all.findIndex(a => a.resource_id === resource_id && a.page === page);
    const row = { id: i >= 0 ? all[i].id : Date.now(), resource_id, user_id: "local", page, strokes, updated_at: new Date().toISOString() };
    if (i >= 0) all[i] = row; else all.push(row);
    set(T("annotations"), all); return row;
  }
  const { data, error } = await sb.from("annotations").upsert({ resource_id, user_id, page, strokes, updated_at: new Date().toISOString() }, { onConflict: "resource_id,user_id,page" }).select().single();
  if (error) throw error;
  return data;
}

/* PDF deposu (gizli) */
const localPdfs = new Map(); /* deneme modu: PDF sadece bu oturumda açılır */
export async function uploadPdf(file, uid) {
  if (!live()) { const path = "local/" + Date.now(); localPdfs.set(path, URL.createObjectURL(file)); return path; }
  const safe = file.name.normalize("NFKD").replace(/[^\w.-]+/g, "_").slice(-80);
  const path = `${uid}/${Date.now()}-${safe}`;
  const { error } = await sb.storage.from("pdfs").upload(path, file, { contentType: "application/pdf", upsert: false });
  if (error) throw error;
  return path;
}
export async function pdfUrl(path) {
  if (!live()) { const u = localPdfs.get(path); if (!u) throw new Error("Deneme modunda PDF sadece yüklendiği oturumda açılır."); return u; }
  const { data, error } = await sb.storage.from("pdfs").createSignedUrl(path, 3600);
  if (error) throw error;
  return data.signedUrl;
}
export async function removePdf(path) { if (live() && path) await sb.storage.from("pdfs").remove([path]); }
