/* Uygulamanın ortak durumu: oturum, profiller, test denemeleri. */
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { REMOTE, sb, LOCAL_USER, listAttempts, addAttempt, watchAttempts, listProfiles, saveProfile, listTable, insertRow, deleteRow, watchTable, updateRow } from "./lib/db.js";

export const TABLES = ["goals", "checks", "penalties", "rewards", "ledger", "notes", "resources", "annotations"];
const EMPTY = Object.fromEntries(TABLES.map(t => [t, []]));

const Ctx = createContext(null);
export const useData = () => useContext(Ctx);

export function DataProvider({ children }) {
  const [session, setSession] = useState(REMOTE ? undefined : { user: { id: "local" } }); /* undefined = yükleniyor */
  const [profiles, setProfiles] = useState([]);
  const [attempts, setAttempts] = useState([]);
  const [status, setStatus] = useState("wait"); /* wait | ok | err */
  const [errText, setErrText] = useState("");
  const [tables, setTables] = useState(EMPTY);

  useEffect(() => {
    if (!sb) return;
    sb.auth.getSession().then(({ data }) => setSession(data.session || null));
    const { data } = sb.auth.onAuthStateChange((_e, s) => setSession(s || null));
    return () => data.subscription.unsubscribe();
  }, []);

  const uid = session?.user?.id || null;

  const reload = useCallback(async () => {
    try {
      const [p, a, ...ts] = await Promise.all([listProfiles(), listAttempts(), ...TABLES.map(t => listTable(t).catch(e => { console.error(t, e); return []; }))]);
      setProfiles(p); setAttempts(a); setTables(Object.fromEntries(TABLES.map((t, i) => [t, ts[i]]))); setStatus("ok");
    } catch (e) { console.error(e); setErrText(e?.message || String(e)); setStatus("err"); }
  }, []);

  useEffect(() => {
    if (!uid) return;
    reload();
    const offs = [watchAttempts(row => setAttempts(a => a.some(x => x.id === row.id) ? a : [row, ...a])),
      ...TABLES.map(t => watchTable(t, () => listTable(t).then(rows => setTables(s => ({ ...s, [t]: rows })), () => {})))];
    return () => offs.forEach(f => f());
  }, [uid, reload]);

  const add = useCallback(async rec => {
    const row = await addAttempt(rec);
    setAttempts(a => a.some(x => x.id === row.id) ? a : [row, ...a]);
    return row;
  }, []);

  const ins = useCallback(async (t, row) => {
    const r = await insertRow(t, row);
    setTables(s => ({ ...s, [t]: s[t].some(x => x.id === r.id) ? s[t] : [...s[t], r] }));
    return r;
  }, []);
  const del = useCallback(async (t, id) => {
    await deleteRow(t, id);
    setTables(s => ({ ...s, [t]: s[t].filter(x => x.id !== id) }));
  }, []);

  const upd = useCallback(async (t, id, patch) => {
    const r = await updateRow(t, id, patch);
    if (r) setTables(s => ({ ...s, [t]: s[t].map(x => x.id === id ? { ...x, ...r } : x) }));
    return r;
  }, []);
  /* Sunucudan gelen bir satırı yerel listeye koy (örneğin upsert sonrası) */
  const put = useCallback((t, row) => setTables(s => ({ ...s, [t]: s[t].some(x => x.id === row.id) ? s[t].map(x => x.id === row.id ? row : x) : [...s[t], row] })), []);

  const updateMe = useCallback(async patch => {
    const row = await saveProfile(uid, patch);
    setProfiles(ps => ps.some(p => p.id === row.id) ? ps.map(p => p.id === row.id ? { ...p, ...row } : p) : [...ps, row]);
  }, [uid]);

  const value = useMemo(() => {
    /* Bireysel site: herkes sadece kendi verisini görür. */
    const me = profiles.find(p => p.id === uid) || (uid ? { ...LOCAL_USER, id: uid, name: "" } : null);
    const partner = null;
    const own = r => (r.user_id ?? r.created_by ?? uid) === uid;
    const mine = attempts.filter(own);
    const myTables = Object.fromEntries(TABLES.map(t => [t, tables[t].filter(own)]));
    const nameOf = id => profiles.find(p => p.id === id)?.name || "?";
    const profileOf = id => profiles.find(p => p.id === id) || null;
    return { remote: REMOTE, session, uid, me, partner, profiles: me ? [me] : [], attempts: mine, tables: myTables, ins, del, upd, put, status, errText, add, updateMe, reload, nameOf,
      profileOf, signOut: () => sb && sb.auth.signOut() };
  }, [session, uid, profiles, attempts, tables, ins, del, upd, put, status, errText, add, updateMe, reload]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
