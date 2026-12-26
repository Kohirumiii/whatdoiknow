/* Osmanlıca konu anlatımları. Elif-ba sırası, Türkçe kelimelerin okunuşu ve Arapça-Farsça yapılar. */
const L = [
{ mins: 8, intro: "Osmanlı Türkçesi Arap harfleriyle, **sağdan sola** yazılır. Harflerin çoğu kelimenin başında, ortasında ve sonunda farklı biçim alır.",
  blocks: [
    { h: "Temel kurallar" },
    { ul: ["Yazı **sağdan sola** gider.", "Büyük-küçük harf yoktur.", "Harflerin çoğu bir sonraki harfe **bağlanır**.", "Altı harf sonrakine bağlanmaz: **ا د ذ ر ز و** (elif, dal, zel, rı, ze, vav)."] },
    { h: "Elif-ba (bir kısmı)" },
    { tbl: [["Harf", "Adı", "Ses"], ["ا", "elif", "a, e (ünlü)"], ["ب", "be", "b"], ["پ", "pe", "p"], ["ت", "te", "t"], ["ج", "cim", "c"], ["چ", "çim", "ç"], ["د", "dal", "d"], ["ر", "rı", "r"], ["ز", "ze", "z"], ["س", "sin", "s"], ["ش", "şın", "ş"], ["ك", "kef", "k, g, ñ"], ["ل", "lam", "l"], ["م", "mim", "m"], ["ن", "nun", "n"], ["و", "vav", "v, o, ö, u, ü"], ["ه", "he", "h, e (sonda)"], ["ى", "ye", "y, ı, i"]] },
    { tip: "پ (p), چ (ç), ژ (j) ve گ (g) Arapçada yok; Farsça ve Türkçe sesler için eklenmiş harfler." },
    { h: "Aynı sese birden çok harf" },
    "Arapçadaki farklı sesler yüzünden Türkçede aynı okunan birkaç harf var: **s** için ث س ص, **z** için ذ ز ض ظ, **h** için ح خ ه, **t** için ت ط. Türkçe kelimelerde genelde س, ز, ه, ت kullanılır.",
    { h: "Biçim değişimi" },
    "Örnek: ب (be) başta **بـ**, ortada **ـبـ**, sonda **ـب**. Noktası hep altta tek nokta; ت (te) iki nokta üstte, ث (se) üç nokta üstte. Bu harfler sadece noktalarıyla ayrılır.",
  ],
  terms: [["Elif-ba", "Ottoman alphabet"], ["Bitişen harf", "Connecting letter"], ["Nokta", "Dot (nuqta)"]],
  sum: ["Sağdan sola.", "ا د ذ ر ز و sonrakine bağlanmaz.", "پ چ ژ گ Türkçe/Farsça için.", "ب ت ث sadece noktayla ayrılır."] },

{ mins: 7, intro: "Türkçe kelimelerde ünlüler genelde **harflerle** gösterilir: ا (a/e), و (o/ö/u/ü), ى (ı/i), ه (sonda e/a).",
  blocks: [
    { h: "Ünlü gösterme" },
    { tbl: [["Ses", "Harf", "Örnek"], ["a / e (başta)", "ا (a için آ)", "آت at, ال el"], ["a (ortada)", "çoğu zaman ا; e çoğu zaman yazılmaz", "باش baş, كلدى geldi"], ["a / e (sonda)", "ه", "كيجه gece"], ["o, ö, u, ü", "و", "اوت ot, اوزوم üzüm"], ["ı, i", "ى", "ايكى iki"]] },
    { tip: "Kelime başındaki o/u/ı/i gibi ünlüler bir **elif** ile başlar: او (o/u), اى (ı/i)." },
    { h: "Sık Türkçe ekler" },
    { tbl: [["Ek", "Yazılışı", "Örnek"], ["-lar / -ler (çoğul)", "لر", "كتابلر kitaplar"], ["-dı / -di (geçmiş)", "دى", "كلدى geldi"], ["-mak / -mek (mastar)", "مق / مك", "يازمق yazmak, كلمك gelmek"], ["-ın / -in", "ڭ", "اوڭ evin"], ["-da / -de", "ده", "اوده evde"]] },
    { h: "Ses uyumuna göre harf" },
    "Kalın ünlülü kelimelerde **ق (kaf)** ve **غ (gayın)**, ince ünlülü kelimelerde **ك (kef)** kullanılır: **قاپى** kapı (kalın) – **كيم** kim (ince). Bu ipucu kelimeyi okurken çok yardım eder.",
    { ex: "'يازمق' nasıl okunur?", a: "ي (y) + ا (a) + ز (z) + م (m) + ق (k, kalın) → **yazmak**." },
  ],
  terms: [["Ünlü harf", "Vowel letter"], ["Kalın / ince", "Back / front vowel"], ["Mastar", "Infinitive"]],
  sum: ["ا a/e, و o/ö/u/ü, ى ı/i, sondaki ه e/a.", "Kalın kelimede ق, ince kelimede ك.", "Çoğul لر, geçmiş دى, mastar مق / مك."] },

{ mins: 8, intro: "Osmanlıcada çok sayıda Arapça ve Farsça kelime ve kalıp vardır. Birkaç yapıyı tanımak metinleri çok kolaylaştırır.",
  blocks: [
    { h: "Farsça tamlama (izafet)" },
    "Türkçenin tersine sıralanır: önce **tamlanan**, sonra **tamlayan**, aradaki ses **-i / -ı**.",
    { tbl: [["Osmanlıca", "Okunuş", "Türkçe karşılığı"], ["بحر سفيد", "bahr-i sefid", "beyaz deniz (Akdeniz)"], ["دار الفنون", "darülfünun", "fenler evi (üniversite)"], ["شاه ايران", "şah-ı İran", "İran'ın şahı"], ["مكتب ادبيه", "mekteb-i edebiye", "edebiyat okulu"]] },
    { tip: "Ters çevir, araya 'nın/sı' koy: **bab-ı âli** → âlinin babı → 'yüce kapı'." },
    { h: "Arapça kalıplar (vezinler)" },
    "Arapça kelimeler genelde üç harfli bir **kökten** türer. Kalıp kelimenin anlamını söyler:",
    { tbl: [["Kök: K-T-B (yazmak)", "Kalıp", "Anlam"], ["kâtib", "fâil", "yazan, katip"], ["mektûb", "mefûl", "yazılmış, mektup"], ["mekteb", "mef'al", "yazma yeri, okul"], ["kitâb", "fiâl", "yazı, kitap"]] },
    "Aynı kökten: **ilm** (bilgi) → âlim (bilen), malûm (bilinen), muallim (öğreten).",
    { h: "Yazı türleri" },
    { ul: ["**Nesih:** kitap yazısı, en kolay okunanı, matbaa harfleri buna dayanır.", "**Rika:** el yazısı, gündelik ve hızlı.", "**Divani:** ferman ve resmî belgeler, süslü ve kıvrımlı.", "**Talik:** şiir ve kitabelerde, eğik ve zarif.", "**Sülüs:** cami yazıları, büyük ve görkemli."] },
    { ex: "'Mekteb-i Harbiye' ne demek?", a: "Tamlanan mekteb (okul), tamlayan harbiye (savaş): **savaş okulu**, yani Harp Okulu." },
  ],
  terms: [["Farsça tamlama", "Persian izafet"], ["Arapça kök", "Arabic root"], ["Kalıp", "Pattern (vezin)"], ["Nesih / Rika", "Naskh / Ruq'ah"]],
  sum: ["Farsça tamlama ters: tamlanan + i + tamlayan.", "Kök K-T-B: kâtib, mektup, mekteb, kitap.", "Nesih kitap, rika el yazısı.", "Divani resmî belgeler."] },
];
export default { "seviye-osmanlica": L };
