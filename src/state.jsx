/* Uygulamanın ortak durumu: oturum, profiller, test denemeleri. */
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { REMOTE, sb, LOCAL_USER, listAttempts, addAttempt, watchAttempts, listProfiles, saveProfile } from "./lib/db.js";

const Ctx = createContext(null);
export const useData = () => useContext(Ctx);

export function DataProvider({ children }) {
  const [session, setSession] = useState(REMOTE ? undefined : { user: { id: "local" } }); /* undefined = yükleniyor */
  const [profiles, setProfiles] = useState([]);
  const [attempts, setAttempts] = useState([]);
  const [status, setStatus] = useState("wait"); /* wait | ok | err */

  useEffect(() => {
    if (!sb) return;
    sb.auth.getSession().then(({ data }) => setSession(data.session || null));
    const { data } = sb.auth.onAuthStateChange((_e, s) => setSession(s || null));
    return () => data.subscription.unsubscribe();
  }, []);

  const uid = session?.user?.id || null;

  const reload = useCallback(async () => {
    try {
      const [p, a] = await Promise.all([listProfiles(), listAttempts()]);
      setProfiles(p); setAttempts(a); setStatus("ok");
    } catch (e) { console.error(e); setStatus("err"); }
  }, []);

  useEffect(() => {
    if (!uid) return;
    reload();
    return watchAttempts(row => setAttempts(a => a.some(x => x.id === row.id) ? a : [row, ...a]));
  }, [uid, reload]);

  const add = useCallback(async rec => {
    const row = await addAttempt(rec);
    setAttempts(a => a.some(x => x.id === row.id) ? a : [row, ...a]);
    return row;
  }, []);

  const updateMe = useCallback(async patch => {
    const row = await saveProfile(uid, patch);
    setProfiles(ps => ps.some(p => p.id === row.id) ? ps.map(p => p.id === row.id ? { ...p, ...row } : p) : [...ps, row]);
  }, [uid]);

  const value = useMemo(() => {
    const me = profiles.find(p => p.id === uid) || (uid ? { ...LOCAL_USER, id: uid, name: "" } : null);
    const partner = profiles.find(p => p.id !== uid) || null;
    const nameOf = id => profiles.find(p => p.id === id)?.name || "?";
    const profileOf = id => profiles.find(p => p.id === id) || null;
    return { remote: REMOTE, session, uid, me, partner, profiles, attempts, status, add, updateMe, reload, nameOf,
      profileOf, signOut: () => sb && sb.auth.signOut() };
  }, [session, uid, profiles, attempts, status, add, updateMe, reload]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
