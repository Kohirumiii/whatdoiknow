/* Her ders menüde bir içecek. kind: cup (fincan), small (küçük fincan), glass (bardak, buzlu), boba (bubble tea).
   liq: içeceğin rengi, foam: üstündeki köpük/katman, acc: yazı ve vurgu rengi [gündüz, gece]. */
export const DRINKS = {
  MU:   { en: "Accounting", drinkEn: "Caramel frappe", tagEn: "Run the café's money", drink: "Karamel frappe",            kind: "frappe", liq: "#d4a052", foam: "#fff3e0", acc: ["#8a5410", "#f0bd70"], tag: "Kafenin parasını yönet" },
  FI:   { en: "Finance", drinkEn: "Mango frappe", tagEn: "Budget, interest, investing", drink: "Mango frappe",              kind: "frappe", liq: "#f39c32", foam: "#fff1dc", acc: ["#a24e08", "#ffb465"], tag: "Bütçe, faiz, yatırım" },
  "İK": { en: "Economics", drinkEn: "Vanilla cold foam cold brew", tagEn: "Scarcity, markets, money", drink: "Vanilya cold foam cold brew", kind: "foam", liq: "#5a3420", foam: "#fff6e6", acc: ["#6b3f22", "#d9a27a"], tag: "Kıtlık, piyasa, para" },
  MA:   { en: "Math", drinkEn: "Mint cold brew", tagEn: "Numbers and equations", drink: "Naneli cold brew",          kind: "foam",   liq: "#6cc3a8", foam: "#eafff7", acc: ["#1c7560", "#7ddcc0"], tag: "Sayılar ve denklemler" },
  EN:   { en: "English", drinkEn: "Raspberry frappe", tagEn: "From A1 to C1", drink: "Ahududu frappe",            kind: "frappe", liq: "#d6336c", foam: "#ffe6ef", acc: ["#a01d50", "#ff86b2"], tag: "A1'den C1'e" },
  JA:   { en: "Japanese", drinkEn: "Sakura cold foam latte", tagEn: "From kana to kanji", drink: "Sakura cold foam latte",    kind: "foam",   liq: "#f5b5c8", foam: "#fff0f5", acc: ["#b0466a", "#f7b3c8"], tag: "Kana'dan kanjiye" },
  ZH:   { en: "Chinese", drinkEn: "Taro bubble tea", tagEn: "From pinyin to HSK 3", drink: "Taro bubble tea",           kind: "boba",   liq: "#b9a0dc", foam: "#efe6fb", acc: ["#6b4ca0", "#cdb6f2"], tag: "Pinyin'den HSK 3'e" },
  LA:   { en: "Latin", drinkEn: "Grape soda", tagEn: "The language of Rome", drink: "Üzüm sodası",               kind: "glass",  liq: "#8c2f5a", foam: "#c76a96", acc: ["#7a2350", "#e58bb8"], tag: "Roma'nın dili" },
  TR:   { en: "Advanced Turkish", drinkEn: "Banana frappe", tagEn: "Spelling, meaning, literature", drink: "Muzlu frappe",              kind: "frappe", liq: "#f2d45c", foam: "#fffbe6", acc: ["#8a6a00", "#f5dc78"], tag: "Yazım, anlam, edebiyat" },
  OS:   { en: "Ottoman Turkish", drinkEn: "Pistachio latte", tagEn: "Turkish in the old script", drink: "Fıstıklı latte",            kind: "foam",   liq: "#a8c66c", foam: "#f3f8e4", acc: ["#56701e", "#c3dc8a"], tag: "Eski harflerle Türkçe" },
  FZ:   { en: "Physics", drinkEn: "Blue lemonade", tagEn: "From motion to electricity", drink: "Mavi limonata",             kind: "glass",  liq: "#4fb6d6", foam: "#c9eef8", acc: ["#14708e", "#7fd2ec"], tag: "Hareketten elektriğe" },
  "İF": { en: "Advanced Physics", drinkEn: "Butterfly pea tea", tagEn: "From Lagrange to quantum", drink: "Kelebek çayı",              kind: "glass",  liq: "#4b5fc4", foam: "#8e7ad8", acc: ["#3a4a9c", "#a4b2f0"], tag: "Lagrange'dan kuantuma" },
  "Bİ": { en: "Biology", drinkEn: "Matcha frappe", tagEn: "From cells to ecosystems", drink: "Matcha frappe",             kind: "frappe", liq: "#6fa84a", foam: "#eef7e4", acc: ["#3f6e1c", "#a5d67e"], tag: "Hücreden ekosisteme" },
  JE:   { en: "Geology", drinkEn: "Dark chocolate frappe", tagEn: "Inside and outside the Earth", drink: "Bitter çikolata frappe",    kind: "frappe", liq: "#4a2a1c", foam: "#f6e8dc", acc: ["#5e3524", "#d4a08a"], tag: "Dünyanın içi ve dışı" },
  TA:   { en: "World History", drinkEn: "Pomegranate sherbet", tagEn: "From the first humans to today", drink: "Nar şerbeti",               kind: "glass",  liq: "#c0392b", foam: "#f08a7e", acc: ["#a02a1e", "#ff8f82"], tag: "İlk insanlardan bugüne" },
  "İN": { en: "Religions & Philosophy", drinkEn: "Blackberry frappe", tagEn: "Faiths and thinkers", drink: "Böğürtlen frappe",          kind: "frappe", liq: "#6c3fa0", foam: "#efe4fa", acc: ["#5a2e8c", "#c29ef0"], tag: "Dinler ve düşünürler" },
};
/* Gemini ile çizilen içecek resimleri: public/img/drinks/<kod>.webp (Türkçe harfsiz kod) */
const ASCII = { "İK": "IK", "İF": "IF", "Bİ": "BI", "İN": "IN" };
for (const [k, v] of Object.entries(DRINKS)) v.img = import.meta.env.BASE_URL + "img/drinks/" + (ASCII[k] || k) + ".webp";

/* Menünün bölümleri */
export const MENU = [
  ["Numbers & money", ["MU", "FI", "İK", "MA"]],
  ["Languages", ["EN", "JA", "ZH", "LA", "TR", "OS"]],
  ["Science", ["FZ", "İF", "Bİ", "JE"]],
  ["History & ideas", ["TA", "İN"]],
];
const DEF = { drink: "Kahve", kind: "cup", liq: "#6b3f22", foam: "#d9a066", acc: ["#7b4a2a", "#e0a96d"], tag: "" };
export const metaOf = code => DRINKS[code] || DEF;
