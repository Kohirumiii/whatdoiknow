/* Uygulamanın ortak durumu: oturum, profiller, test denemeleri. */
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { REMOTE, sb, setOnline, LOCAL_USER, listAttempts, addAttempt, watchAttempts, listProfiles, saveProfile, listTable, insertRow, deleteRow, watchTable, updateRow } from "./lib/db.js";

export const TABLES = ["goals", "checks", "penalties", "rewards", "ledger", "notes", "resources", "annotations"];
const EMPTY = Object.fromEntries(TABLES.map(t => [t, []]));
const GUEST = { user: { id: "local" }, guest: true }; /* girişsiz: ilerleme bu tarayıcıda */

const Ctx = createContext(null);
export const useData = () => useContext(Ctx);

export function DataProvider({ children }) {
  const [session, setSession] = useState(REMOTE ? undefined : GUEST); /* undefined = yükleniyor */
  const [profiles, setProfiles] = useState([]);
  const [attempts, setAttempts] = useState([]);
  const [status, setStatus] = useState("wait"); /* wait | ok | err */
  const [errText, setErrText] = useState("");
  const [tables, setTables] = useState(EMPTY);
  const [follow, setFollowState] = useState(() => { try { return localStorage.getItem("wdik-follow") || ""; } catch { return ""; } });
  const setFollow = useCallback(id => { setFollowState(id); try { localStorage.setItem("wdik-follow", id); } catch { /* yok */ } }, []);

  useEffect(() => {
    if (!sb) return;
    const apply = s => { setOnline(!!s); setSession(s || GUEST); };
    sb.auth.getSession().then(({ data }) => apply(data.session));
    const { data } = sb.auth.onAuthStateChange((_e, s) => apply(s));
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
    setStatus("wait"); setAttempts([]); setTables(EMPTY); setProfiles([]);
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
    /* Herkes kendi verisiyle çalışır; sevgilinin ilerlemesi yarış olmadan, sadece görmek için gelir.
       attempts / tables = senin. theirs = sevgilinin denemeleri; theirTables = onun hedefleri ve tikleri.
       Notlarda: kendi notların + onun "paylaş" dediği notlar. */
    const me = profiles.find(p => p.id === uid) || (uid ? { ...LOCAL_USER, id: uid, name: "" } : null);
    /* Birden fazla kişi olabilir: herkes sıralamada görünür. "Takip ettiğin" kişi (Profil'den seçilir) Hedefler ve Dersler'de ayrıca görünür.
       Tek bir kişi daha varsa o otomatik seçilir. */
    const others = profiles.filter(p => p.id !== uid);
    const partner = others.find(p => p.id === follow) || (others.length === 1 ? others[0] : null);
    const owner = r => r.user_id ?? r.created_by ?? uid;
    const own = r => owner(r) === uid;
    const mine = attempts.filter(own);
    const theirs = partner ? attempts.filter(r => owner(r) === partner.id) : [];
    const myTables = Object.fromEntries(TABLES.map(t => [t, tables[t].filter(t === "notes" ? r => own(r) || r.shared : own)]));
    const theirTables = partner ? { goals: tables.goals.filter(r => owner(r) === partner.id), checks: tables.checks.filter(r => owner(r) === partner.id) } : { goals: [], checks: [] };
    const nameOf = id => profiles.find(p => p.id === id)?.name || "?";
    const profileOf = id => profiles.find(p => p.id === id) || null;
    return { remote: REMOTE, guest: !!session?.guest, session, uid, me, partner, others, follow, setFollow, profiles: [me, ...others].filter(Boolean), attempts: mine, theirs, everyone: attempts, tables: myTables, theirTables, ins, del, upd, put, status, errText, add, updateMe, reload, nameOf,
      profileOf, signOut: () => sb && sb.auth.signOut() };
  }, [session, uid, profiles, attempts, tables, ins, del, upd, put, status, errText, add, updateMe, reload, follow, setFollow]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
