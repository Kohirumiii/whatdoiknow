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
  "İN": { en: "Philosophy", drinkEn: "Blackberry frappe", tagEn: "Big questions, big thinkers", drink: "Böğürtlen frappe",          kind: "frappe", liq: "#6c3fa0", foam: "#efe4fa", acc: ["#5a2e8c", "#c29ef0"], tag: "Büyük sorular, büyük düşünürler" },
  /* --- Aralık 2026'da eklenen dersler (bardaklar: tools/drinks.py) --- */
  YH: { en: "Judaism", drinkEn: "Honey cold foam latte", tagEn: "Covenant, Torah, Shabbat", drink: "Ballı cold foam latte", kind: "foam", liq: "#e8b23c", foam: "#fff6e6", acc: ["#8a6200", "#f0c768"], tag: "Ahit, Tevrat, Şabat" },
  HR: { en: "Christianity", drinkEn: "Blueberry vanilla foam", tagEn: "Jesus, Bible, churches", drink: "Yaban mersinli vanilya foam", kind: "foam", liq: "#7f93d8", foam: "#fff6e6", acc: ["#3f539c", "#aebcf0"], tag: "İsa, Kutsal Kitap, kiliseler" },
  IS: { en: "Islam", drinkEn: "Date and cardamom latte", tagEn: "Quran, five pillars, history", drink: "Hurmalı kakuleli latte", kind: "foam", liq: "#b67a42", foam: "#fff6e6", acc: ["#85501f", "#e2ae7c"], tag: "Kur'an, beş şart, tarih" },
  DO: { en: "Eastern Religions", drinkEn: "Jasmine boba", tagEn: "Hinduism, Buddhism, Sikhism, Tao", drink: "Yaseminli boba", kind: "boba", liq: "#93c489", foam: "#eef8ea", acc: ["#3f6d36", "#b3dcaa"], tag: "Hinduizm, Budizm, Sihizm, Tao" },
  DI: { en: "More Living Faiths", drinkEn: "Saffron boba", tagEn: "Zoroastrian, Yazidi, Bahá'í, Tengri", drink: "Safranlı boba", kind: "boba", liq: "#f2c04a", foam: "#fff6dc", acc: ["#8a6000", "#f6d077"], tag: "Zerdüştlük, Ezidilik, Bahailik, Tengri" },
  FD: { en: "Philosophical Beliefs", drinkEn: "Earl grey cold foam", tagEn: "Deism, agnosticism, atheism", drink: "Earl grey cold foam", kind: "foam", liq: "#6fa7a2", foam: "#fff6e6", acc: ["#2f6762", "#a2d4cf"], tag: "Deizm, agnostisizm, ateizm" },
  KM: { en: "Chemistry", drinkEn: "Green apple soda", tagEn: "Atoms, bonds, reactions", drink: "Yeşil elma sodası", kind: "glass", liq: "#7cc142", foam: "#e6f6d6", acc: ["#3f6f12", "#b0e07e"], tag: "Atomlar, bağlar, tepkimeler" },
  AS: { en: "Astronomy", drinkEn: "Midnight boba", tagEn: "Planets, stars, galaxies", drink: "Gece mavisi boba", kind: "boba", liq: "#3b4fa8", foam: "#dfe4fa", acc: ["#34468f", "#a3b2f2"], tag: "Gezegenler, yıldızlar, galaksiler" },
  CO: { en: "Geography", drinkEn: "Kiwi cooler", tagEn: "Maps, climate, cities", drink: "Kivili ferahlatıcı", kind: "glass", liq: "#35a383", foam: "#d9f3ea", acc: ["#176a52", "#7fd8bd"], tag: "Haritalar, iklim, şehirler" },
  BL: { en: "Computer Science", drinkEn: "Blue coconut boba", tagEn: "Code, data, the internet", drink: "Mavi hindistan cevizli boba", kind: "boba", liq: "#45b4cd", foam: "#e0f5fa", acc: ["#136b80", "#8bdcee"], tag: "Kod, veri, internet" },
  ST: { en: "Statistics", drinkEn: "Peach iced tea", tagEn: "Data, chance, evidence", drink: "Şeftalili soğuk çay", kind: "glass", liq: "#f2a07c", foam: "#ffeadf", acc: ["#9c4a26", "#ffc0a4"], tag: "Veri, olasılık, kanıt" },
  PS: { en: "Psychology", drinkEn: "Rose milk boba", tagEn: "Mind, memory, personality", drink: "Güllü sütlü boba", kind: "boba", liq: "#e08aa2", foam: "#fdecf1", acc: ["#9a3d58", "#f7b4c5"], tag: "Zihin, bellek, kişilik" },
  SO: { en: "Sociology", drinkEn: "Hibiscus iced tea", tagEn: "Culture, groups, change", drink: "Hibiskuslu soğuk çay", kind: "glass", liq: "#cc3358", foam: "#fbdbe3", acc: ["#9c1f40", "#ff93ab"], tag: "Kültür, gruplar, değişim" },
  HU: { en: "Law & Government", drinkEn: "Black iced tea", tagEn: "States, courts, rights", drink: "Soğuk siyah çay", kind: "glass", liq: "#8a4522", foam: "#f0dccb", acc: ["#7a3a1a", "#dda37f"], tag: "Devlet, mahkeme, haklar" },
  MN: { en: "Logic", drinkEn: "Lemon iced tea", tagEn: "Arguments and fallacies", drink: "Limonlu soğuk çay", kind: "glass", liq: "#ecca3e", foam: "#fdf6d2", acc: ["#7d6500", "#f6dd74"], tag: "Argümanlar ve safsatalar" },
  PZ: { en: "Business & Marketing", drinkEn: "Brown sugar boba", tagEn: "From idea to café", drink: "Esmer şekerli boba", kind: "boba", liq: "#c4814a", foam: "#fbeadb", acc: ["#87501f", "#ecb486"], tag: "Fikirden kafeye" },
  SA: { en: "Art History", drinkEn: "Strawberry boba", tagEn: "From cave to pop art", drink: "Çilekli boba", kind: "boba", liq: "#e8695c", foam: "#fde2df", acc: ["#a3352a", "#ffa49b"], tag: "Antik Çağ'dan pop art'a" },
  MZ: { en: "Music Theory", drinkEn: "Violet soda", tagEn: "Notes, scales, chords", drink: "Menekşe sodası", kind: "glass", liq: "#a04fcb", foam: "#f0def9", acc: ["#73299a", "#d9a3f5"], tag: "Notalar, gamlar, akorlar" },
  ED: { en: "World Literature", drinkEn: "Black cherry frappe", tagEn: "From Gilgamesh to detectives", drink: "Vişneli frappe", kind: "frappe", liq: "#7c1c3c", foam: "#fbe6ec", acc: ["#7c1c3c", "#ee93b0"], tag: "Gılgamış'tan polisiyeye" },
  KF: { en: "Coffee & Barista", drinkEn: "Iced latte", tagEn: "Beans, brewing, milk", drink: "Buzlu latte", kind: "foam", liq: "#a06a40", foam: "#fff6e6", acc: ["#7a4a24", "#dcab82"], tag: "Çekirdek, demleme, süt" },
  SG: { en: "Health & First Aid", drinkEn: "Orange carrot juice", tagEn: "Body basics and emergencies", drink: "Portakal havuç suyu", kind: "glass", liq: "#f38428", foam: "#ffe9d5", acc: ["#a04a05", "#ffb77a"], tag: "Vücut ve acil durumlar" },
  DM: { en: "Driving (DMV)", drinkEn: "Road trip frappe", tagEn: "California license test", drink: "Yol frappesi", kind: "frappe", liq: "#3f86c9", foam: "#eaf3fb", acc: ["#1f5f9c", "#93c4f2"], tag: "California ehliyet sınavı" },
  KO: { en: "Korean", drinkEn: "Dalgona latte", tagEn: "From Hangul to ordering", drink: "Dalgona latte", kind: "frappe", liq: "#cf9650", foam: "#fff3e0", acc: ["#8a5714", "#efc184"], tag: "Hangul'dan siparişe" },
  ES: { en: "Spanish", drinkEn: "Horchata", tagEn: "From hola to the café", drink: "Horchata", kind: "frappe", liq: "#ead2ae", foam: "#fffaf0", acc: ["#7d6030", "#f0dcb8"], tag: "Hola'dan kafeye" },
};
/* Gemini ile çizilen içecek resimleri: public/img/drinks/<kod>.webp (Türkçe harfsiz kod) */
const ASCII = { "İK": "IK", "İF": "IF", "Bİ": "BI", "İN": "IN" };
for (const [k, v] of Object.entries(DRINKS)) v.img = import.meta.env.BASE_URL + "img/drinks/" + (ASCII[k] || k) + ".webp";

/* Menünün bölümleri */
export const MENU = [
  ["Numbers & money", ["MU", "FI", "İK", "PZ", "MA", "ST"]],
  ["Languages", ["EN", "JA", "ZH", "KO", "ES", "LA", "TR", "OS"]],
  ["Science", ["FZ", "İF", "KM", "Bİ", "JE", "AS", "CO", "BL"]],
  ["People & ideas", ["TA", "İN", "MN", "PS", "SO", "HU"]],
  ["Faiths & beliefs", ["YH", "HR", "IS", "DO", "DI", "FD"]],
  ["Arts & life", ["DM", "SA", "MZ", "ED", "KF", "SG"]],
];
const DEF = { drink: "Kahve", kind: "cup", liq: "#6b3f22", foam: "#d9a066", acc: ["#7b4a2a", "#e0a96d"], tag: "" };
export const metaOf = code => DRINKS[code] || DEF;
