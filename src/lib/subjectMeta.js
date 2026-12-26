/* Her ders menüde bir içecek. kind: cup (fincan), small (küçük fincan), glass (bardak, buzlu), boba (bubble tea).
   liq: içeceğin rengi, foam: üstündeki köpük/katman, acc: yazı ve vurgu rengi [gündüz, gece]. */
export const DRINKS = {
  MU:   { drink: "Karamel frappe",            kind: "frappe", liq: "#d4a052", foam: "#fff3e0", acc: ["#8a5410", "#f0bd70"], tag: "Kafenin parasını yönet" },
  FI:   { drink: "Mango frappe",              kind: "frappe", liq: "#f39c32", foam: "#fff1dc", acc: ["#a24e08", "#ffb465"], tag: "Bütçe, faiz, yatırım" },
  "İK": { drink: "Vanilya cold foam cold brew", kind: "foam", liq: "#5a3420", foam: "#fff6e6", acc: ["#6b3f22", "#d9a27a"], tag: "Kıtlık, piyasa, para" },
  MA:   { drink: "Naneli cold brew",          kind: "foam",   liq: "#6cc3a8", foam: "#eafff7", acc: ["#1c7560", "#7ddcc0"], tag: "Sayılar ve denklemler" },
  EN:   { drink: "Ahududu frappe",            kind: "frappe", liq: "#d6336c", foam: "#ffe6ef", acc: ["#a01d50", "#ff86b2"], tag: "A1'den C1'e" },
  JA:   { drink: "Sakura cold foam latte",    kind: "foam",   liq: "#f5b5c8", foam: "#fff0f5", acc: ["#b0466a", "#f7b3c8"], tag: "Kana'dan kanjiye" },
  ZH:   { drink: "Taro bubble tea",           kind: "boba",   liq: "#b9a0dc", foam: "#efe6fb", acc: ["#6b4ca0", "#cdb6f2"], tag: "Pinyin'den HSK 3'e" },
  LA:   { drink: "Üzüm sodası",               kind: "glass",  liq: "#8c2f5a", foam: "#c76a96", acc: ["#7a2350", "#e58bb8"], tag: "Roma'nın dili" },
  TR:   { drink: "Muzlu frappe",              kind: "frappe", liq: "#f2d45c", foam: "#fffbe6", acc: ["#8a6a00", "#f5dc78"], tag: "Yazım, anlam, edebiyat" },
  OS:   { drink: "Fıstıklı latte",            kind: "foam",   liq: "#a8c66c", foam: "#f3f8e4", acc: ["#56701e", "#c3dc8a"], tag: "Eski harflerle Türkçe" },
  FZ:   { drink: "Mavi limonata",             kind: "glass",  liq: "#4fb6d6", foam: "#c9eef8", acc: ["#14708e", "#7fd2ec"], tag: "Hareketten elektriğe" },
  "İF": { drink: "Kelebek çayı",              kind: "glass",  liq: "#4b5fc4", foam: "#8e7ad8", acc: ["#3a4a9c", "#a4b2f0"], tag: "Lagrange'dan kuantuma" },
  "Bİ": { drink: "Matcha frappe",             kind: "frappe", liq: "#6fa84a", foam: "#eef7e4", acc: ["#3f6e1c", "#a5d67e"], tag: "Hücreden ekosisteme" },
  JE:   { drink: "Bitter çikolata frappe",    kind: "frappe", liq: "#4a2a1c", foam: "#f6e8dc", acc: ["#5e3524", "#d4a08a"], tag: "Dünyanın içi ve dışı" },
  TA:   { drink: "Nar şerbeti",               kind: "glass",  liq: "#c0392b", foam: "#f08a7e", acc: ["#a02a1e", "#ff8f82"], tag: "İlk insanlardan bugüne" },
  "İN": { drink: "Böğürtlen frappe",          kind: "frappe", liq: "#6c3fa0", foam: "#efe4fa", acc: ["#5a2e8c", "#c29ef0"], tag: "Dinler ve düşünürler" },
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
