/* Her dersin simgesi ve kısa sloganı (ders kutularında ve ders sitesinin başlığında). */
export const META = {
  MU: ["📒", "Kafenin parasını yönet"], EN: ["💬", "A1'den C1'e"], TA: ["🏛️", "İlk insanlardan bugüne"], MA: ["➗", "Sayılar ve denklemler"],
  JE: ["🪨", "Dünyanın içi ve dışı"], FI: ["💰", "Bütçe, faiz, yatırım"], "Bİ": ["🧬", "Hücreden ekosisteme"], "İN": ["🕯️", "Dinler ve düşünürler"],
  "İK": ["📈", "Kıtlık, piyasa, para"], LA: ["🏺", "Roma'nın dili"], TR: ["✍️", "Yazım, anlam, edebiyat"], OS: ["📜", "Eski harflerle Türkçe"],
  JA: ["🌸", "Kana'dan kanjiye"], FZ: ["⚛️", "Hareketten elektriğe"], "İF": ["🌌", "Lagrange'dan kuantuma"], ZH: ["🏮", "Pinyin'den HSK 3'e"],
};
export const metaOf = code => META[code] || ["📘", ""];
