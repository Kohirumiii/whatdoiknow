/* Ders yolu: her konu bir durak. Konu bitti = konunun mini kontrolünü en az %70 ile geçmek.
   Mini kontrol attempts tablosuna kind = "topic", quiz = "konu:<seviyeTestiId>:<sıra>" olarak yazılır;
   sorular seviye testinden geldiği için yanlışlar 1-3-7 tekrarına da girer. */
import { PASS } from "./quiz.js";
export const topicKey = (pid, n) => "konu:" + pid + ":" + n;
export const topicBest = (attempts, uid, pid, n) => {
  const k = topicKey(pid, n);
  return attempts.filter(r => r.user_id === uid && r.quiz === k).reduce((b, r) => Math.max(b, r.total ? r.score / r.total : 0), -1);
};
export const topicDone = (attempts, uid, pid, n) => topicBest(attempts, uid, pid, n) >= PASS;
