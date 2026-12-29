/* Yeni dersler için kısa yazım.
   S(kod, seviyeTestiId, ad, konular, kaynak)
   T(ad, dakika, giriş, bloklar, terimler, özet, sorular)        (bloklar: data/learn/index.js'teki öğeler)
   Q("soru en|soru tr", "doğru en|tr", ["yanlış en|tr", …], "açıklama tr|en")
   "|" iki dili ayırır; ikinci dil yazılmazsa tek dil görünür. Konu sırası değişmesin: ilerleme sıraya bağlı. */
export const T = (name, mins, intro, blocks, terms, sum, qs) => ({ name, L: { mins, intro, blocks, terms, sum }, qs });
export const Q = (q, ok, no, why, pic) => ({ q, ok, no, why, pic }); /* pic: soruda gösterilecek işaret (pages/RoadPic.jsx) */
export const S = (code, pid, name, topics, read) => ({ code, pid, name, topics, read });
