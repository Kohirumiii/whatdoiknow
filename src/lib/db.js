/* Veri katmanı. Supabase ayarlıysa oradan, değilse bu tarayıcıdan (localStorage) okur/yazar. */
import { createClient } from "@supabase/supabase-js";
import { SUPABASE_URL, SUPABASE_KEY } from "../config.js";

export const REMOTE = !!(SUPABASE_URL && SUPABASE_KEY);
export const sb = REMOTE ? createClient(SUPABASE_URL, SUPABASE_KEY) : null;

const get = (k, d) => { try { const v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch { return d; } };
const set = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* dolu olabilir */ } };

export const LOCAL_USER = { id: "local", name: get("wdik-name", ""), color: "#7b4a2a" };

export async function listAttempts() {
  if (!sb) return get("wdik-attempts", []);
  const { data, error } = await sb.from("attempts").select("*").order("created_at", { ascending: false }).limit(3000);
  if (error) throw error;
  return data;
}

export async function addAttempt(rec) {
  if (!sb) {
    const row = { ...rec, id: Date.now(), user_id: "local", created_at: new Date().toISOString() };
    set("wdik-attempts", [row, ...get("wdik-attempts", [])].slice(0, 2000));
    return row;
  }
  const { data, error } = await sb.from("attempts").insert(rec).select().single();
  if (error) throw error;
  return data;
}

/* Sevgilin bir test bitirince sayfa yenilemeden görünsün. */
export function watchAttempts(cb) {
  if (!sb) return () => {};
  const ch = sb.channel("attempts-feed")
    .on("postgres_changes", { event: "INSERT", schema: "public", table: "attempts" }, p => cb(p.new))
    .subscribe();
  return () => { sb.removeChannel(ch); };
}

export async function listProfiles() {
  if (!sb) return [{ ...LOCAL_USER, name: get("wdik-name", "") }];
  const { data, error } = await sb.from("profiles").select("*").order("created_at");
  if (error) throw error;
  return data;
}

export async function saveProfile(id, patch) {
  if (!sb) { if (patch.name !== undefined) set("wdik-name", patch.name); return { ...LOCAL_USER, ...patch }; }
  const { data, error } = await sb.from("profiles").update(patch).eq("id", id).select().single();
  if (error) throw error;
  return data;
}

/* ---------- 2. aşama tabloları: goals, checks, penalties, rewards, ledger ---------- */
const T = name => "wdik-t-" + name;
export async function listTable(table) {
  if (!sb) return get(T(table), []);
  const { data, error } = await sb.from(table).select("*").order("created_at").limit(5000);
  if (error) throw error;
  return data;
}
export async function insertRow(table, row) {
  if (!sb) {
    const r = { user_id: "local", created_by: "local", ...row, id: Date.now() + Math.floor(Math.random() * 1000), created_at: new Date().toISOString() };
    set(T(table), [...get(T(table), []), r]);
    return r;
  }
  const { data, error } = await sb.from(table).insert(row).select().single();
  if (error) throw error;
  return data;
}
export async function deleteRow(table, id) {
  if (!sb) { set(T(table), get(T(table), []).filter(r => r.id !== id)); return; }
  const { error } = await sb.from(table).delete().eq("id", id);
  if (error) throw error;
}
export function watchTable(table, cb) {
  if (!sb) return () => {};
  const ch = sb.channel("t-" + table).on("postgres_changes", { event: "*", schema: "public", table }, () => cb()).subscribe();
  return () => { sb.removeChannel(ch); };
}
