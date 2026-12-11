/* Veri katmanı. Supabase ayarlıysa oradan, değilse bu tarayıcıdan (localStorage) okur/yazar. */
import { createClient } from "@supabase/supabase-js";
import { SUPABASE_URL, SUPABASE_KEY } from "../config.js";

export const REMOTE = !!(SUPABASE_URL && SUPABASE_KEY);
export const sb = REMOTE ? createClient(SUPABASE_URL, SUPABASE_KEY) : null;

const get = (k, d) => { try { const v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch { return d; } };
const set = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* dolu olabilir */ } };

export const LOCAL_USER = { id: "local", name: get("wdik-name", "Ben"), color: "#1d5fd1" };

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
  if (!sb) return [{ ...LOCAL_USER, name: get("wdik-name", "Ben") }];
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
