/* Seviye testlerinin konu haritası.
   Her seviye testi için konular, kolaydan zora sırayla. qs = o konuya ait seviye testi sorularının sırası (0'dan başlar).
   quiz = o konuyu çalıştıran ders testi (varsa). read = okunacak kaynak. video = YouTube'da aranacak ifade.
   Sonuç ekranı her konu için "biliyorsun / kısmen / çalışmalısın" gösterir ve ilk eksik konudan başlamanı önerir. */
const OS = slug => "https://openstax.org/details/books/" + slug;

export const TOPICS = {
  "seviye-muhasebe": [
    { name: "Temel kavramlar: varlık, borç, gelir, gider", qs: [0, 1, 2, 3, 4], quiz: "muhasebe-1",
      read: { t: "OpenStax Principles of Accounting Vol. 1, Bölüm 1 (Role of Accounting in Society)", url: OS("principles-financial-accounting") },
      video: { t: "Accounting basics (Accounting Stuff kanalı)", q: "Accounting Stuff accounting basics explained" } },
    { name: "Muhasebe denklemi ve finansal tablolar", qs: [5, 8, 9], quiz: "muhasebe-2",
      read: { t: "OpenStax Principles of Accounting Vol. 1, Bölüm 2 (Introduction to Financial Statements)", url: OS("principles-financial-accounting") },
      video: { t: "Accounting equation ve finansal tablolar", q: "accounting equation financial statements explained" } },
    { name: "Borç-alacak (debit/credit) ve kayıtların etkisi", qs: [6, 7], quiz: "muhasebe-3",
      read: { t: "OpenStax Principles of Accounting Vol. 1, Bölüm 3 (Analyzing and Recording Transactions)", url: OS("principles-financial-accounting") },
      video: { t: "Debits and credits", q: "debits and credits explained journal entries" } },
    { name: "Dönem sonu düzeltme kayıtları", qs: [10, 11, 12, 13], quiz: "muhasebe-4",
      read: { t: "OpenStax Principles of Accounting Vol. 1, Bölüm 4 (The Adjustment Process)", url: OS("principles-financial-accounting") },
      video: { t: "Adjusting entries", q: "adjusting entries accruals deferrals explained" } },
    { name: "Kapanış kayıtları ve dönemi bitirme", qs: [14],
      read: { t: "OpenStax Principles of Accounting Vol. 1, Bölüm 5 (Completing the Accounting Cycle)", url: OS("principles-financial-accounting") },
      video: { t: "Closing entries", q: "closing entries accounting cycle explained" } },
  ],
  "seviye-ingilizce": [
    { name: "Temel yapılar: be, present simple, past simple, karşılaştırma", qs: [0, 1, 2, 3, 4, 5], quiz: "ingilizce-1",
      read: { t: "English Grammar in Use: içindekilerden present simple, past simple ve comparatives ünitelerini bul" },
      video: { t: "BBC Learning English: present simple ve past simple", q: "BBC Learning English present simple past simple" } },
    { name: "Perfect ve continuous zamanlar", qs: [7, 9, 10, 23],
      read: { t: "English Grammar in Use: present perfect, past continuous ve future perfect üniteleri" },
      video: { t: "Present perfect anlatımı", q: "BBC Learning English present perfect" } },
    { name: "Koşul cümleleri (if)", qs: [8, 16],
      read: { t: "English Grammar in Use: if cümleleri (conditionals) üniteleri" },
      video: { t: "Conditionals: first, second, third", q: "English conditionals first second third explained" } },
    { name: "Edilgen yapı ve dolaylı anlatım", qs: [11, 12],
      read: { t: "English Grammar in Use: passive ve reported speech üniteleri" },
      video: { t: "Passive voice ve reported speech", q: "passive voice reported speech English grammar lesson" } },
    { name: "Kalıplar: used to, modals, -ing / to", qs: [13, 15, 18, 20],
      read: { t: "English Grammar in Use: used to, must/mustn't, would rather, verb + -ing üniteleri" },
      video: { t: "Verb + -ing or to", q: "gerund or infinitive English grammar lesson" } },
    { name: "Kelime bilgisi ve deyimler", qs: [6, 14, 19, 22],
      read: { t: "Her gün 10 dakika İngilizce okuma (haber, kısa hikâye). Bilmediğin kelimeleri not al." },
      video: { t: "Advanced vocabulary ve idioms", q: "BBC Learning English idioms" } },
    { name: "İleri yapılar: devrik cümle (inversion)", qs: [17, 21],
      read: { t: "Advanced Grammar in Use veya İngilizce kaynaklarda 'inversion' konusu" },
      video: { t: "Inversion: hardly, not only", q: "inversion English grammar hardly not only" } },
  ],
  "seviye-tarih": [
    { name: "İlk insanlar ve eski çağ", qs: [1, 3, 11, 14], quiz: "tarih-1",
      read: { t: "OpenStax World History Vol. 1, ilk bölümler (Early Humans, Mesopotamia, Egypt)", url: OS("world-history-volume-1") },
      video: { t: "Crash Course World History", q: "Crash Course World History agricultural revolution" } },
    { name: "Orta çağ ve Türk tarihi", qs: [6, 7, 9, 15],
      read: { t: "OpenStax World History Vol. 1, orta çağ bölümleri", url: OS("world-history-volume-1") },
      video: { t: "Türklerin erken tarihi ve Malazgirt", q: "Göktürkler Orhun yazıtları belgesel" } },
    { name: "Osmanlı tarihi", qs: [0, 13, 16, 17],
      read: { t: "Osmanlı'yı Yeniden Keşfetmek (kitabın sende var)" },
      video: { t: "Osmanlı tarihi özet", q: "Osmanlı tarihi kuruluştan yıkılışa özet" } },
    { name: "Modern dünya: devrimler ve dünya savaşları", qs: [2, 4, 5, 8, 10, 12],
      read: { t: "OpenStax World History Vol. 2", url: OS("world-history-volume-2") },
      video: { t: "Crash Course: Industrial Revolution, French Revolution", q: "Crash Course World History French Revolution" } },
  ],
  "seviye-matematik": [
    { name: "İşlem sırası ve tam sayılar", qs: [0, 1, 4], quiz: "matematik-1",
      read: { t: "OpenStax Prealgebra 2e, Bölüm 1-3", url: OS("prealgebra-2e") },
      video: { t: "Khan Academy: order of operations", q: "Khan Academy order of operations" } },
    { name: "Kesirler, yüzdeler ve oranlar", qs: [2, 3, 5, 7, 11],
      read: { t: "OpenStax Prealgebra 2e, kesirler ve yüzdeler bölümleri", url: OS("prealgebra-2e") },
      video: { t: "Khan Academy: fractions ve percents", q: "Khan Academy percent word problems" } },
    { name: "Cebir: denklemler, üsler, fonksiyonlar", qs: [6, 8, 9, 12, 16],
      read: { t: "OpenStax Elementary Algebra 2e", url: OS("elementary-algebra-2e") },
      video: { t: "Khan Academy: linear equations", q: "Khan Academy solving linear equations" } },
    { name: "Geometri ve doğru grafiği", qs: [10, 13, 14],
      read: { t: "OpenStax Elementary Algebra 2e, grafikler bölümü; Prealgebra geometri bölümü", url: OS("elementary-algebra-2e") },
      video: { t: "Pisagor ve eğim", q: "Khan Academy Pythagorean theorem slope" } },
    { name: "Olasılık ve istatistik", qs: [15, 17],
      read: { t: "OpenStax Introductory Statistics 2e, ilk bölümler", url: OS("introductory-statistics-2e") },
      video: { t: "Khan Academy: basic probability", q: "Khan Academy basic probability" } },
  ],
  "seviye-jeoloji": [
    { name: "Dünyanın katmanları", qs: [0, 1, 4, 11], quiz: "jeoloji-1",
      read: { t: "Physical Geology (Steven Earle, ücretsiz açık kitap), Earth's interior bölümü", url: "https://opentextbc.ca/physicalgeology2ed/" },
      video: { t: "Earth's layers", q: "layers of the Earth explained crust mantle core" } },
    { name: "Kayaçlar ve mineraller", qs: [2, 5, 6, 8, 9],
      read: { t: "Physical Geology (Earle), minerals ve rock cycle bölümleri", url: "https://opentextbc.ca/physicalgeology2ed/" },
      video: { t: "Rock cycle", q: "rock cycle igneous sedimentary metamorphic explained" } },
    { name: "Levha hareketleri ve depremler", qs: [3, 7, 13, 14],
      read: { t: "Physical Geology (Earle), plate tectonics ve earthquakes bölümleri", url: "https://opentextbc.ca/physicalgeology2ed/" },
      video: { t: "Plate tectonics ve Kuzey Anadolu Fayı", q: "Kuzey Anadolu Fayı nasıl oluştu" } },
    { name: "Jeolojik zaman ve yaşlandırma", qs: [10, 12],
      read: { t: "Physical Geology (Earle), geological time bölümü", url: "https://opentextbc.ca/physicalgeology2ed/" },
      video: { t: "Radiometric dating", q: "radiometric dating explained" } },
  ],
  "seviye-finans": [
    { name: "Bütçe, birikim ve borç", qs: [0, 1, 2, 3, 8], quiz: "finans-1",
      read: { t: "OpenStax Principles of Finance, kişisel finans bölümleri", url: OS("principles-finance") },
      video: { t: "Bütçe ve 50/30/20 kuralı", q: "50/30/20 budget rule explained" } },
    { name: "Enflasyon ve faiz", qs: [4, 5, 6, 7, 13, 14],
      read: { t: "OpenStax Principles of Finance, time value of money bölümü", url: OS("principles-finance") },
      video: { t: "Bileşik faiz ve reel getiri", q: "Khan Academy compound interest" } },
    { name: "Yatırım: çeşitlendirme, tahvil, fon, hisse", qs: [9, 10, 11, 12],
      read: { t: "OpenStax Principles of Finance, stocks ve bonds bölümleri", url: OS("principles-finance") },
      video: { t: "Index funds ve bonds", q: "index funds bonds explained for beginners" } },
  ],
  "seviye-biyoloji": [
    { name: "Hücre", qs: [0, 1, 4, 5], quiz: "biyoloji-1",
      read: { t: "OpenStax Biology 2e, Bölüm 4 (Cell Structure)", url: OS("biology-2e") },
      video: { t: "Crash Course Biology: cells", q: "Crash Course Biology cell" } },
    { name: "İnsan vücudu ve bağışıklık", qs: [3, 8, 13],
      read: { t: "OpenStax Biology 2e, dolaşım ve bağışıklık bölümleri", url: OS("biology-2e") },
      video: { t: "Immune system ve vaccines", q: "how vaccines work immune system explained" } },
    { name: "Bitkiler ve ekoloji", qs: [2, 9, 14],
      read: { t: "OpenStax Biology 2e, Bölüm 8 (Photosynthesis) ve ekoloji bölümleri", url: OS("biology-2e") },
      video: { t: "Photosynthesis ve food chain", q: "Crash Course Biology photosynthesis" } },
    { name: "Genetik ve evrim", qs: [6, 7, 10, 11, 12],
      read: { t: "OpenStax Biology 2e, DNA, meiosis ve evrim bölümleri", url: OS("biology-2e") },
      video: { t: "DNA, meiosis, natural selection", q: "Crash Course Biology DNA meiosis" } },
  ],
  "seviye-inanclar": [
    { name: "Dinler ve inanç türleri", qs: [0, 1, 2, 3, 4, 6, 7, 9], quiz: "inanclar-1",
      read: { t: "OpenStax Introduction to Philosophy, din felsefesi bölümleri", url: OS("introduction-philosophy") },
      video: { t: "World religions overview", q: "Crash Course World Religions" } },
    { name: "Antik felsefe: Sokrates, Stoacılık, Epikür", qs: [5, 8, 14],
      read: { t: "OpenStax Introduction to Philosophy, antik felsefe bölümleri", url: OS("introduction-philosophy") },
      video: { t: "Crash Course Philosophy", q: "Crash Course Philosophy Socrates Stoicism" } },
    { name: "Modern felsefe: Kant, Nietzsche, varoluşçuluk", qs: [10, 11, 12, 13],
      read: { t: "OpenStax Introduction to Philosophy, etik ve varoluşçuluk bölümleri", url: OS("introduction-philosophy") },
      video: { t: "Existentialism, Kant", q: "Crash Course Philosophy existentialism Kant" } },
  ],
  "seviye-iktisat": [
    { name: "Temel kavramlar: kıtlık, fırsat maliyeti, teşvik", qs: [0, 1, 2, 3, 4], quiz: "iktisat-1",
      read: { t: "OpenStax Principles of Economics 3e, Bölüm 1-2", url: OS("principles-economics-3e") },
      video: { t: "Crash Course Economics", q: "Crash Course Economics intro scarcity" } },
    { name: "Piyasalar: arz-talep, tekel, esneklik", qs: [5, 6, 13],
      read: { t: "OpenStax Principles of Economics 3e, Bölüm 3-5", url: OS("principles-economics-3e") },
      video: { t: "Supply and demand", q: "Crash Course Economics supply and demand" } },
    { name: "Makro: GSYH, faiz, kur, enflasyon", qs: [7, 8, 9, 11, 14],
      read: { t: "OpenStax Principles of Economics 3e, makroekonomi bölümleri", url: OS("principles-economics-3e") },
      video: { t: "GDP, central banks", q: "Crash Course Economics GDP central bank" } },
    { name: "İktisatçılar ve dış ticaret", qs: [10, 12],
      read: { t: "OpenStax Principles of Economics 3e, uluslararası ticaret bölümü", url: OS("principles-economics-3e") },
      video: { t: "Comparative advantage", q: "comparative advantage explained" } },
  ],
  "seviye-latince": [
    { name: "Okunuş ve ilk kelimeler", qs: [0, 1, 3], quiz: "latince-1",
      read: { t: "Latince 1. dersin (sitede ders testinin altında linki var)" },
      video: { t: "Classical Latin pronunciation", q: "classical Latin pronunciation guide" } },
    { name: "Basit cümleler: est, sunt, fiiller", qs: [2, 4, 6, 8, 9],
      read: { t: "Wheelock's Latin, ilk bölümler" },
      video: { t: "Latin lesson: sum, esse", q: "Latin lesson sum esse present tense" } },
    { name: "Haller ve isim çekimleri", qs: [5, 7, 12, 14],
      read: { t: "Wheelock's Latin, first declension bölümü" },
      video: { t: "First declension", q: "Latin first declension cases explained" } },
    { name: "Ünlü sözler ve zamanlar", qs: [10, 11, 13],
      read: { t: "Wheelock's Latin, perfect tense bölümü" },
      video: { t: "Latin perfect tense", q: "Latin perfect tense lesson" } },
  ],
  "seviye-turkce": [
    { name: "Yazım kuralları", qs: [0, 1, 2, 3, 4, 5, 11], quiz: "turkce-1",
      read: { t: "TDK Yazım Kılavuzu: yazım kuralları", url: "https://tdk.gov.tr/icerik/yazim-kurallari/" },
      video: { t: "de/da, ki, mi yazımı", q: "de da ki mi yazımı konu anlatımı" } },
    { name: "Kelime ve deyim anlamı", qs: [6, 8, 9],
      read: { t: "TDK Güncel Türkçe Sözlük", url: "https://sozluk.gov.tr/" },
      video: { t: "Deyimler ve anlamları", q: "deyimler ve anlamları konu anlatımı" } },
    { name: "Anlatım bozuklukları ve noktalama", qs: [7, 10],
      read: { t: "TDK Yazım Kılavuzu: noktalama işaretleri", url: "https://tdk.gov.tr/icerik/yazim-kurallari/" },
      video: { t: "Anlatım bozuklukları", q: "anlatım bozuklukları konu anlatımı" } },
    { name: "Dil bilgisi: fiilimsiler, ögeler, ses olayları", qs: [12, 13, 14, 15],
      read: { t: "Bir lise Türk dili ve edebiyatı dil bilgisi kitabı" },
      video: { t: "Fiilimsiler ve cümlenin ögeleri", q: "fiilimsiler konu anlatımı" } },
    { name: "Edebiyat: yazarlar ve eserler", qs: [16, 17],
      read: { t: "Huzur (Ahmet Hamdi Tanpınar) ve Tutunamayanlar (Oğuz Atay)" },
      video: { t: "Cumhuriyet dönemi romanı", q: "Cumhuriyet dönemi Türk romanı Tanpınar Oğuz Atay" } },
  ],
  "seviye-osmanlica": [
    { name: "Alfabe: harfler ve okuma yönü", qs: [0, 1, 2, 3, 4], quiz: "osmanlica-1",
      read: { t: "Osmanlıca 1. dersin (sitede ders testinin altında linki var)" },
      video: { t: "Osmanlıca alfabe", q: "Osmanlıca alfabe dersi harfler" } },
    { name: "Türkçe kelimeleri okuma: ünlüler ve ekler", qs: [5, 6, 7, 8, 9],
      read: { t: "Osmanlıca yol haritan, 2. aşama" },
      video: { t: "Osmanlıca okuma", q: "Osmanlıca Türkçe kelimeler okuma dersi" } },
    { name: "Arapça-Farsça yapılar ve yazı türleri", qs: [10, 11, 12, 13, 14],
      read: { t: "Osmanlıca yol haritan, 3. aşama (tamlamalar, kalıplar)" },
      video: { t: "Farsça tamlama ve Arapça kalıplar", q: "Osmanlıca Farsça tamlama Arapça kalıplar" } },
  ],
  "seviye-japonca": [
    { name: "Kana: hiragana ve katakana", qs: [0, 1, 11],
      read: { t: "Tae Kim's Guide to Japanese: Hiragana ve Katakana", url: "https://guidetojapanese.org/learn/" },
      video: { t: "Hiragana öğren", q: "learn hiragana in one hour" } },
    { name: "Temel kelimeler ve selamlaşma", qs: [2, 3, 4, 5, 6], quiz: "japonca-1",
      read: { t: "Japonca 1. dersin (sitede ders testinin altında linki var)" },
      video: { t: "Basic Japanese greetings", q: "basic Japanese greetings for beginners" } },
    { name: "Cümle yapısı ve parçacıklar (wa, no, ka)", qs: [7, 8, 10],
      read: { t: "Tae Kim's Guide: Particles bölümü", url: "https://guidetojapanese.org/learn/" },
      video: { t: "Japanese particles", q: "Japanese particles wa no ka beginner" } },
    { name: "Fiiller: -masu, geçmiş, olumsuz", qs: [12, 13, 14, 16],
      read: { t: "Tae Kim's Guide: Verb basics ve polite form", url: "https://guidetojapanese.org/learn/" },
      video: { t: "Japanese masu form", q: "Japanese masu form past negative" } },
    { name: "İlk kanjiler", qs: [9, 15, 17],
      read: { t: "Tae Kim's Guide: Kanji bölümü", url: "https://guidetojapanese.org/learn/" },
      video: { t: "Beginner kanji", q: "JLPT N5 kanji for beginners" } },
  ],
};

export const ytSearch = q => "https://www.youtube.com/results?search_query=" + encodeURIComponent(q);

/* Bir seviye testi denemesinden konu konu sonuç çıkarır. wrong / asked: "seviye-x:3" gibi soru kimlikleri. */
export function topicReport(pid, wrong, asked) {
  const ts = TOPICS[pid]; if (!ts) return null;
  const W = new Set(wrong || []), A = asked && asked.length ? new Set(asked) : null;
  return ts.map(t => {
    const ids = t.qs.map(k => pid + ":" + k).filter(id => !A || A.has(id));
    const ok = ids.filter(id => !W.has(id)).length, n = ids.length;
    const status = !n ? "na" : ok === n ? "good" : ok / n >= 0.5 ? "some" : "weak";
    return { ...t, ok, n, status };
  });
}

/* Her konu için seçilmiş videolar (v) ve okuma linkleri (a): makaleler ve ücretsiz açık kitaplar.
   Sıra TOPICS'teki konu sırasıyla aynı. Linkler 2026-12-11'de web aramasıyla bulundu. */
const Y = id => "https://www.youtube.com/watch?v=" + id;
const W = (lang, page) => `https://${lang}.wikipedia.org/wiki/${page}`;
const AC = p => "https://www.accountingcoach.com/" + p;
const BC = p => "https://learnenglish.britishcouncil.org/" + p;
const TF = p => "https://www.tofugu.com/" + p;
const SEP = p => "https://plato.stanford.edu/entries/" + p + "/";
const PA = OS("principles-financial-accounting");
const EARLE = "https://opentextbc.ca/physicalgeology2ed/wp-content/uploads/sites/298/2019/08/";

const RES = {
  "seviye-muhasebe": [
    { v: [["Assets, Liabilities & Equity: Made Easy!", Y("p1k6EKTQHbs")]], a: [["AccountingCoach: Accounting Basics", AC("accounting-basics/explanation")], ["OpenStax Principles of Accounting Vol. 1, Bölüm 1", PA]] },
    { v: [["The Accounting Equation for Beginners", Y("56xscQ4viWE")]], a: [["Saylor: Accounting Equation", "https://learn.saylor.org/mod/page/view.php?id=59132"], ["OpenStax Principles of Accounting Vol. 1, Bölüm 2", PA]] },
    { v: [["Debits & Credits: Explained in (Almost) 2 Minutes", Y("mJfalbgYwzI")]], a: [["AccountingCoach: Debits and Credits", AC("debits-and-credits/explanation")], ["OpenStax Principles of Accounting Vol. 1, Bölüm 3", PA]] },
    { v: [["Adjusting Journal Entries. Explained.", Y("7AhGA5wJois")]], a: [["AccountingCoach: Adjusting Entries", AC("adjusting-entries/explanation")], ["OpenStax Principles of Accounting Vol. 1, Bölüm 4", PA]] },
    { v: [["Closing Entries: Everything You Need To Know", Y("e1z2lpdQyGQ")]], a: [["Lumen: Closing Entries", "https://courses.lumenlearning.com/tc3-accounting1/chapter/closing-entries"], ["OpenStax Principles of Accounting Vol. 1, Bölüm 5", PA]] },
  ],
  "seviye-ingilizce": [
    { v: [["BBC: Take a 'tenses tour' (6 Minute Grammar)", Y("FGQPFqqduec")]], a: [["British Council: Present tense", BC("grammar/english-grammar-reference/present-tense")], ["British Council: Talking about the past", BC("grammar/english-grammar-reference/talking-about-past")]] },
    { v: [["BBC: Present perfect and past simple (6 Minute Grammar)", Y("jwmKjgwlMk8")]], a: [["British Council: Present perfect", BC("grammar/english-grammar-reference/present-perfect")], ["British Council: Perfect aspect", BC("grammar/english-grammar-reference/perfect-aspect")]] },
    { v: [["All conditionals: 0, 1, 2, 3 and mixed", Y("PiBLQfNb8RQ")]], a: [["British Council: Verbs in 'if' clauses", BC("grammar/english-grammar-reference/verbs-time-clauses-if-clauses")]] },
    { v: [["Passive voice lesson", Y("Qe6dHB0MC94")]], a: [["British Council: Passives", BC("free-resources/grammar/b1-b2/passives")], ["British Council: Reported speech", BC("free-resources/grammar/english-grammar-reference/reported-speech")]] },
    { v: [["Gerund (-ing) or infinitive (to)", Y("D4QJ_irvoyw")]], a: [["British Council: Verbs followed by the infinitive", BC("english-grammar-reference/verbs-followed-by-the-infinitive")], ["British Council: Clause structure and verb patterns", BC("free-resources/grammar/english-grammar-reference/clause-structure-verb-patterns")]] },
    { v: [["BBC: Learn 10 idiomatic English expressions", Y("WHCsOQvDkeQ")]], a: [] },
    { v: [["Inversion after negative adverbs", Y("-Guv_qUFCOk")]], a: [["British Council: Inversion and conditionals", BC("free-resources/grammar/c1/inversion-conditionals")]] },
  ],
  "seviye-tarih": [
    { v: [["Crash Course: The Agricultural Revolution", Y("Yocja_N5s1I")], ["Crash Course: Mesopotamia", Y("sohXPx_XZ6Y")]], a: [["Wikipedia: Neolithic Revolution", W("en", "Neolithic_Revolution")], ["OpenStax World History Vol. 1", OS("world-history-volume-1")]] },
    { v: [["TRT: Göktürk (Orhun) Yazıtları belgeseli", Y("e_ZvZ5Hqi1g")], ["Malazgirt Savaşı", Y("sLwB74ERKOw")]], a: [["Vikipedi: Orhun Yazıtları", W("tr", "Orhun_Yazıtları")], ["Vikipedi: Malazgirt Muharebesi", W("tr", "Malazgirt_Meydan_Muharebesi")]] },
    { v: [["Osmanlı İmparatorluğu tarihi: kuruluşundan yıkılışına", Y("czIS3zSrRao")]], a: [["Vikipedi: Tanzimat Fermanı", W("tr", "Tanzimat_Fermanı")], ["Vikipedi: Sevr Antlaşması", W("tr", "Sevr_Antlaşması")]] },
    { v: [["Crash Course: The French Revolution", Y("lTTvKwCylFY")], ["Crash Course: Coal, Steam and the Industrial Revolution", Y("zhL5DCizj5c")]], a: [["Wikipedia: Industrial Revolution", W("en", "Industrial_Revolution")], ["OpenStax World History Vol. 2", OS("world-history-volume-2")]] },
  ],
  "seviye-matematik": [
    { v: [["Khan Academy: Introduction to order of operations", Y("ClYdw4d4OmA")]], a: [["Khan Academy: Order of operations review", "https://www.khanacademy.org/math/cc-sixth-grade-math/x0267d782:cc-6th-exponents-and-order-of-operations/x0267d782:more-on-order-of-operations/a/order-of-operations-review"]] },
    { v: [["Khan Academy: Finding a percentage", Y("FaDtge_vkbg")]], a: [["OpenStax Prealgebra 2e (kesirler, yüzdeler)", OS("prealgebra-2e")]] },
    { v: [["Khan Academy: Linear equations 1", Y("bAerID24QJ0")]], a: [["Khan Academy: Algebra basics", "https://www.khanacademy.org/math/algebra-basics"], ["OpenStax Elementary Algebra 2e", OS("elementary-algebra-2e")]] },
    { v: [["Khan Academy: Introduction to the Pythagorean theorem", Y("s9t7rNhaBp8")], ["Khan Academy: Intro to slope", Y("ggglhtB3qNk")]], a: [["Khan Academy: Pythagorean theorem", "https://www.khanacademy.org/math/geometry/hs-geo-trig/hs-geo-pythagorean-theorem/v/pythagorean-theorem"]] },
    { v: [["Khan Academy: Probability of a sum on dice", Y("ApBl8pb0xwM")], ["Khan Academy: Statistics, the average", Y("uhxtUt_-GyM")]], a: [["OpenStax Introductory Statistics 2e", OS("introductory-statistics-2e")]] },
  ],
  "seviye-jeoloji": [
    { v: [["Earth's layers: structure of the Earth explained", Y("-rrQuSJq66s")]], a: [["Physical Geology (Earle), Bölüm 9: Earth's Interior (PDF)", EARLE + "Physical-Geology-2nd-Edition-Chapter-9-Earths-Interior.pdf"]] },
    { v: [["Rock cycle and 3 types of rocks", Y("_1Ru_JkB5cw")]], a: [["Physical Geology (Earle), Bölüm 3: Igneous Rocks (PDF)", EARLE + "Physical-Geology-2nd-Edition-Chapter-3-Intrusive-Igneous-Rocks.pdf"]] },
    { v: [["Prof. Dr. İhsan Ketin'in anlatımıyla deprem (1986)", Y("UDr-lmHA2pc")], ["Kuzey Anadolu Fay Hattı", Y("iJ2CWn8tlkI")]], a: [["Physical Geology (Earle), Bölüm 10: Plate Tectonics (PDF)", EARLE + "Physical-Geology-2nd-Ed-Chapter-10-Plate-Tectonics.pdf"]] },
    { v: [["Absolute dating: radiometric dating", Y("FXn1kaNHBEg")]], a: [["Physical Geology (Earle), bütün kitap", "https://opentextbc.ca/physicalgeology2ed/"]] },
  ],
  "seviye-finans": [
    { v: [["The 50/30/20 budget rule, explained simply", Y("RCQPEIFY_-A")]], a: [["OpenStax Principles of Finance", OS("principles-finance")]] },
    { v: [["Khan Academy: Compound interest introduction", Y("Rm6UdfRs3gw")], ["Real rate of return explained", Y("Kz58FvLo-SI")]], a: [["Wikipedia: Compound interest", W("en", "Compound_interest")], ["Wikipedia: Real interest rate", W("en", "Real_interest_rate")]] },
    { v: [["Index funds for beginners", Y("DZbH_PD-GBc")]], a: [["Wikipedia: Index fund", W("en", "Index_fund")], ["Wikipedia: Diversification (finance)", W("en", "Diversification_(finance)")]] },
  ],
  "seviye-biyoloji": [
    { v: [["Crash Course: A tour of the cell", Y("jsDxw63QqK0")]], a: [["Khan Academy: Cell parts and functions", "https://www.khanacademy.org/science/ms-biology/x0c5bb03129646fd6:cells-and-organisms/x0c5bb03129646fd6:cell-parts-and-functions/a/cell-parts-and-functions-tx-8th"], ["OpenStax Biology 2e", OS("biology-2e")]] },
    { v: [["TED-Ed: How do vaccines work?", Y("rb7TVW77ZCs")]], a: [["Wikipedia: Vaccine", W("en", "Vaccine")]] },
    { v: [["Crash Course: Photosynthesis", Y("sQK3Yr4Sc_k")], ["Crash Course: Ecosystem ecology", Y("Jh4UsA2see0")]], a: [["OpenStax Biology 2e, Bölüm 8", OS("biology-2e")]] },
    { v: [["Crash Course: DNA structure and replication", Y("8kK2zwjRV0M")], ["Crash Course: Natural selection", Y("aTftyFboC_M")]], a: [["OpenStax Biology 2e", OS("biology-2e")]] },
  ],
  "seviye-inanclar": [
    { v: [["Crash Course: Buddha and Ashoka", Y("8Nn5uqE3C9w")]], a: [["Wikipedia: Four Noble Truths", W("en", "Four_Noble_Truths")], ["Vikipedi: Tengricilik", W("tr", "Tengricilik")]] },
    { v: [["The Socratic method", Y("_VTdup6dQI0")], ["What is Stoicism? A 3-minute crash course", Y("VQ4LCfPQxmc")]], a: [["Stanford Encyclopedia: Stoicism", SEP("stoicism")], ["Stanford Encyclopedia: Ancient Ethical Theory", SEP("ethics-ancient")]] },
    { v: [["Crash Course Philosophy: Existentialism", Y("YaDvRdLMkHs")], ["Crash Course Philosophy: Kant & categorical imperatives", Y("8bIys6JoEDw")]], a: [["Stanford Encyclopedia: Existentialism", SEP("existentialism")], ["Stanford Encyclopedia: Kant's Moral Philosophy", SEP("kant-moral")]] },
  ],
  "seviye-iktisat": [
    { v: [["Crash Course Economics #1: Intro", Y("3ez10ADR_gM")]], a: [["Wikipedia: Opportunity cost", W("en", "Opportunity_cost")], ["OpenStax Principles of Economics 3e", OS("principles-economics-3e")]] },
    { v: [["Crash Course Economics: Supply and demand", Y("g9aDizJpd_s")]], a: [["Wikipedia: Price elasticity of demand", W("en", "Price_elasticity_of_demand")]] },
    { v: [["Crash Course Economics: Macroeconomics", Y("d8uTB5XorBw")], ["Crash Course Economics: Recession, hyperinflation, stagflation", Y("BHw4NStQsT8")]], a: [["Wikipedia: Gross domestic product", W("en", "Gross_domestic_product")]] },
    { v: [["Crash Course Economics: Specialization and trade", Y("NI9TLDIPVcs")], ["Crash Course Economics: Economic schools of thought", Y("tZvjh1dxz08")]], a: [["Wikipedia: Comparative advantage", W("en", "Comparative_advantage")]] },
  ],
  "seviye-latince": [
    { v: [["Latin pronunciation guide (Classical Latin)", Y("7NN30fapfBU")]], a: [["Wikipedia: Latin phonology and orthography", W("en", "Latin_phonology_and_orthography")]] },
    { v: [["Present forms of sum, esse", Y("7DnNjSrb9Oc")]], a: [["Wikibooks: Latin Lesson 3, Present Verbs", "https://en.wikibooks.org/wiki/Latin/Lesson_3-Present_Verbs"]] },
    { v: [["First declension nouns", Y("G19gamTxqBI")]], a: [["Wikipedia: Latin declension", W("en", "Latin_declension")]] },
    { v: [["The perfect tense in Latin", Y("pG_esKTnEhE")]], a: [["Wikibooks: Latin Lesson 5, Perfect Indicative", "https://en.wikibooks.org/wiki/Latin/Lesson_5-Perfect_Indicative"]] },
  ],
  "seviye-turkce": [
    { v: [["Ek ve bağlaç olan de'nin yazımı", Y("bdrVJFEcjuc")], ["Bağlaç olan ki ve ek olan ki'nin yazımı", Y("MmL6X_5rJ6k")]], a: [["TDK: Bağlaç olan da, de'nin yazılışı", "https://tdk.gov.tr/icerik/yazim-kurallari/baglac-olan-da-denin-yazilisi/"], ["TDK: Bağlaç olan ki'nin yazılışı", "https://tdk.gov.tr/icerik/yazim-kurallari/baglac-olan-kinin-yazilisi/"]] },
    { v: [["Atasözü ve deyimler, ayrıntılı konu anlatımı", Y("3xquuDyVZic")]], a: [["TDK Güncel Türkçe Sözlük", "https://sozluk.gov.tr/"]] },
    { v: [["Anlatım bozuklukları (konu anlatımı ve örnek metinler)", Y("r6msgIIafuA")]], a: [["TDK: Noktalama işaretleri", "https://tdk.gov.tr/icerik/yazim-kurallari/noktalama-isaretleri-aciklamalar/"]] },
    { v: [["Fiilimsiler: isim-fiil, sıfat-fiil, zarf-fiil", Y("JPP4w9nWu_M")]], a: [["Vikipedi: Fiilimsi", W("tr", "Fiilimsi")]] },
    { v: [["Huzur romanı analizi", Y("yP14mv2UXBc")], ["Tutunamayanlar roman incelemesi", Y("9FEylNqrOMM")]], a: [["Vikipedi: Huzur (roman)", W("tr", "Huzur_(roman)")]] },
  ],
  "seviye-osmanlica": [
    { v: [["Osmanlıca Dersi 1: Harflerin tanıtımı ve ses karşılıkları", Y("kp1EaQS5vgU")]], a: [] },
    { v: [["Osmanlıca Dersleri (Türkçe Unsurlar) 01", Y("uFkcw1l9Teo")]], a: [] },
    { v: [["Farsçada tamlamalar", Y("4ctxnHpz74s")], ["Arapça tamlamalar", Y("rnWar4sKAv8")]], a: [] },
  ],
  "seviye-japonca": [
    { v: [["Learn all hiragana in 1 hour", Y("6p9Il_j0zjc")]], a: [["Tofugu: Learn Hiragana", TF("japanese/learn-hiragana/")]] },
    { v: [["Japanese self introduction and greetings", Y("UjyFct0WXsU")]], a: [["Tofugu: Jikoshoukai, how to introduce yourself", TF("japanese/jikoshoukai/")]] },
    { v: [["Wa, mo, ka, no particles (JLPT N5)", Y("_Hkvm-CbRL0")]], a: [["Tofugu: Particle は (topic marker)", TF("japanese-grammar/particle-wa/")]] },
    { v: [["Past tense and past negative of masu verbs", Y("L6UU-AYJuVI")]], a: [["Tofugu: 〜ます polite form", TF("japanese-grammar/masu/")]] },
    { v: [["Learn 117 basic kanji for JLPT N5", Y("HQCkq4rIv-E")]], a: [["Tofugu: How should you learn kanji?", TF("japanese/how-to-learn-kanji/")]] },
  ],
};
for (const [pid, list] of Object.entries(RES)) list.forEach((r, i) => {
  const t = TOPICS[pid]?.[i]; if (!t) return;
  t.videos = r.v.map(([t, url]) => ({ t, url }));
  t.links = r.a.map(([t, url]) => ({ t, url }));
});
