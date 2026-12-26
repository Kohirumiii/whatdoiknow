/* Her ders menüde bir içecek. kind: cup (fincan), small (küçük fincan), glass (bardak, buzlu), boba (bubble tea).
   liq: içeceğin rengi, foam: üstündeki köpük/katman, acc: yazı ve vurgu rengi [gündüz, gece]. */
export const DRINKS = {
  MU:   { drink: "Espresso",              kind: "small", liq: "#3b2216", foam: "#c58b54", acc: ["#5a3520", "#d9a273"], tag: "Kafenin parasını yönet" },
  FI:   { drink: "Karamel latte",         kind: "cup",   liq: "#c58640", foam: "#f3dcb8", acc: ["#8a5418", "#e8b468"], tag: "Bütçe, faiz, yatırım" },
  "İK": { drink: "Americano",             kind: "cup",   liq: "#4a2c1c", foam: "#6d4129", acc: ["#6b3f22", "#d39b72"], tag: "Kıtlık, piyasa, para" },
  MA:   { drink: "Cold brew",             kind: "glass", liq: "#3a2416", foam: "#5a3a26", acc: ["#4f3a2c", "#c4a68e"], tag: "Sayılar ve denklemler" },
  EN:   { drink: "English Breakfast çayı", kind: "cup",  liq: "#a4461c", foam: "#c8693a", acc: ["#9a3d16", "#f0a070"], tag: "A1'den C1'e" },
  JA:   { drink: "Sakura latte",          kind: "cup",   liq: "#eaa2b6", foam: "#fde6ec", acc: ["#a3385a", "#f2a5bd"], tag: "Kana'dan kanjiye" },
  ZH:   { drink: "Bubble tea",            kind: "boba",  liq: "#cfa274", foam: "#ead3b2", acc: ["#8a5a2a", "#e6bd8a"], tag: "Pinyin'den HSK 3'e" },
  LA:   { drink: "Cappuccino",            kind: "cup",   liq: "#86553a", foam: "#f1e4d2", acc: ["#7a4a2c", "#ddb08e"], tag: "Roma'nın dili" },
  TR:   { drink: "Salep",                 kind: "cup",   liq: "#f0e2c6", foam: "#fbf3e4", acc: ["#9a6524", "#e8c48c"], tag: "Yazım, anlam, edebiyat", spice: true },
  OS:   { drink: "Menengiç kahvesi",      kind: "small", liq: "#6e5c2a", foam: "#b9a466", acc: ["#665716", "#d3c27a"], tag: "Eski harflerle Türkçe" },
  FZ:   { drink: "Buzlu latte",           kind: "glass", liq: "#c99d74", foam: "#efe0cc", acc: ["#7d5532", "#dcb48e"], tag: "Hareketten elektriğe" },
  "İF": { drink: "Kelebek çayı",          kind: "glass", liq: "#4b5fc4", foam: "#8e7ad8", acc: ["#3a4a9c", "#a4b2f0"], tag: "Lagrange'dan kuantuma" },
  "Bİ": { drink: "Matcha latte",          kind: "cup",   liq: "#8fb05a", foam: "#e4efcf", acc: ["#4f6e22", "#b2d07e"], tag: "Hücreden ekosisteme" },
  JE:   { drink: "Mocha",                 kind: "cup",   liq: "#5a3424", foam: "#a8745a", acc: ["#5e3524", "#d4a08a"], tag: "Dünyanın içi ve dışı" },
  TA:   { drink: "Türk kahvesi",          kind: "small", liq: "#2a1810", foam: "#a77b55", acc: ["#6b3a1c", "#d89a6c"], tag: "İlk insanlardan bugüne" },
  "İN": { drink: "Lavanta latte",         kind: "cup",   liq: "#b7a2d6", foam: "#eee6f8", acc: ["#6a4a8e", "#c4aae6"], tag: "Dinler ve düşünürler" },
};
/* Menünün bölümleri */
export const MENU = [
  ["Sayılar ve para", ["MU", "FI", "İK", "MA"]],
  ["Diller", ["EN", "JA", "ZH", "LA", "TR", "OS"]],
  ["Bilim", ["FZ", "İF", "Bİ", "JE"]],
  ["Tarih ve düşünce", ["TA", "İN"]],
];
const DEF = { drink: "Kahve", kind: "cup", liq: "#6b3f22", foam: "#d9a066", acc: ["#7b4a2a", "#e0a96d"], tag: "" };
export const metaOf = code => DRINKS[code] || DEF;
