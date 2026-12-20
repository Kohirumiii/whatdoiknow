/* Kart tekrarı. Ayrı tablo yok: her kart oturumu attempts tablosuna kind = "cards" olarak yazılır
   (quiz = "kart-<deste>", asked = gösterilen kartlar, wrong = "bilmiyorum" denenler). Sıra buradan hesaplanır.
   Bilmiyorum → bugün tekrar. Biliyorum → 1, 3, 7, 30 gün sonra; sonra 60 günde bir.
   İlk görüşte "biliyorum" → 3 gün sonra. Vaktinden önce görmek sırayı ilerletmez. */
import { dayKey } from "./quiz.js";
import { DECKS, deckOf } from "../data/cards.js";

const GAPS = [1, 3, 7, 30, 60];
const addDays = (day, n) => { const d = new Date(day + "T12:00:00"); d.setDate(d.getDate() + n); return dayKey(d); };
export const CARD_KIND = "cards";
export const LEARNED_STEP = 3; /* 7 günlük aralığı geçen kart "öğrenildi" sayılır */

export function cardState(attempts, uid) {
  const st = new Map();
  const rows = attempts.filter(r => r.user_id === uid && r.kind === CARD_KIND).sort((a, b) => new Date(a.created_at) - new Date(b.created_at));
  for (const r of rows) {
    const day = dayKey(r.created_at), wrong = new Set(r.wrong || []);
    for (const c of r.asked || []) {
      const s = st.get(c);
      if (wrong.has(c)) st.set(c, { step: 0, due: day });
      else if (!s) st.set(c, { step: 2, due: addDays(day, GAPS[1]) });
      else if (day >= s.due) { const n = Math.min(s.step + 1, GAPS.length - 1); st.set(c, { step: n, due: addDays(day, GAPS[s.step] ?? GAPS.at(-1)) }); }
    }
  }
  return st;
}

export function deckStats(st, deck) {
  const today = dayKey(Date.now());
  let fresh = 0, due = 0, learned = 0;
  deck.cards.forEach((_, k) => { const s = st.get(deck.id + ":" + k); if (!s) fresh++; else { if (s.due <= today) due++; if (s.step >= LEARNED_STEP) learned++; } });
  return { fresh, due, learned, total: deck.cards.length };
}

export const allDue = st => { const today = dayKey(Date.now()); return DECKS.reduce((n, d) => n + d.cards.filter((_, k) => { const s = st.get(d.id + ":" + k); return s && s.due <= today; }).length, 0); };
export const learnedCount = st => [...st.values()].filter(s => s.step >= LEARNED_STEP).length;

/* Bir oturum: zamanı gelenler önce, sonra en fazla 10 yeni kart (toplam en fazla 20). */
export function pickSession(st, deckId, rnd = Math.random) {
  const deck = deckOf(deckId); if (!deck) return [];
  const today = dayKey(Date.now()), ids = deck.cards.map((_, k) => deck.id + ":" + k);
  const sh = a => a.map(x => [rnd(), x]).sort((p, q) => p[0] - q[0]).map(p => p[1]);
  const due = sh(ids.filter(c => st.get(c) && st.get(c).due <= today));
  const fresh = ids.filter(c => !st.get(c)).slice(0, 10);
  return [...due, ...fresh].slice(0, 20);
}
