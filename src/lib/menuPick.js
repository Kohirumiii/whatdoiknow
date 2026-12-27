/* Ana sayfanın menü tahtasında hangi içecekler dursun: herkes kendisi seçer (Menu sayfasındaki kutucuklar).
   Kişinin kendi "notes" satırında body.menu olarak saklanır; giriş yapanlarda cihazlar arasında eşitlenir, misafirde tarayıcıda kalır. */
import { useCallback, useState } from "react";
import { useData } from "../state.jsx";
import { MENU } from "./subjectMeta.js";

export const MAX_PICKS = 20;
export const DEFAULT_PICKS = ["MU", "FI", "İK", "MA", "EN", "JA", "ZH", "LA", "TR", "OS", "FZ", "İF", "Bİ", "JE", "TA", "İN"];
const ORDER = MENU.flatMap(([, c]) => c);
export const isMenuRow = n => Array.isArray(n?.body?.menu);
export const isSticky = n => !!n?.body?.sticky;

let queue = Promise.resolve(), madeId = null; /* art arda tıklamalarda tek satır kalsın */

/* main: tezgâhtaki "ana içecek" (Next up kartı). Boşsa en son çalışılan ders gelir. */
export function useMenuPicks() {
  const { uid, tables, ins, upd } = useData();
  const rows = tables.notes.filter(n => isMenuRow(n) && n.created_by === uid);
  const row = rows[rows.length - 1];
  const [draft, setDraft] = useState(null);
  const now = draft || row?.body || {};
  const picks = (now.menu || DEFAULT_PICKS).filter(c => ORDER.includes(c)), main = ORDER.includes(now.main) ? now.main : null;
  const save = useCallback(body => {
    setDraft(body);
    queue = queue.then(async () => {
      const id = row?.id ?? (madeId?.uid === uid ? madeId.id : null);
      if (id) await upd("notes", id, { body });
      else { const r = await ins("notes", { kind: "text", subject: "", title: "", body, shared: false }); madeId = { uid, id: r.id }; }
    }).catch(e => { console.error(e); setDraft(null); });
  }, [row?.id, uid, ins, upd]);
  const setPicks = list => save({ menu: ORDER.filter(c => list.includes(c)), main });
  const toggle = code => {
    if (picks.includes(code)) setPicks(picks.filter(c => c !== code));
    else if (picks.length < MAX_PICKS) setPicks([...picks, code]);
  };
  return { picks, main, setMain: code => save({ menu: picks, main: code || null }), toggle, reset: () => setPicks(DEFAULT_PICKS), full: picks.length >= MAX_PICKS };
}
