/* Dinler ve felsefe konu anlatımları. Kaynaklar: OpenStax Introduction to Philosophy, Stanford Encyclopedia of Philosophy (ücretsiz).
   Amaç tanıtmak; hiçbir inancı üstün ya da aşağı göstermez. */
const L = [
{ mins: 8, intro: "Dünyadaki inançları tanımak, insanları ve tarihi anlamaya yardım eder. Bu not büyük dinleri ve inanç türlerini kısaca tanıtır.",
  blocks: [
    { h: "İnanç türleri" },
    { tbl: [["Tür", "Anlamı", "Örnek"], ["Tek tanrıcılık", "tek bir Tanrı", "Yahudilik, Hristiyanlık, İslam"], ["Çok tanrıcılık", "birçok tanrı", "Antik Yunan, Hinduizmin bazı yorumları"], ["Panteizm", "Tanrı ile evren bir", "Spinoza'nın görüşü"], ["Ateizm", "tanrı inancı yok", ""], ["Agnostisizm", "tanrının varlığı bilinemez", ""]] },
    { h: "İbrahimî dinler" },
    { ul: ["**Yahudilik:** tek Tanrı, Tevrat, Musa. Kutsal gün cumartesi (Şabat).", "**Hristiyanlık:** İsa'nın öğretisi, İncil. Katolik, Ortodoks, Protestan kolları.", "**İslam:** Hz. Muhammed, Kur'an. Beş şart: kelime-i şehadet, namaz, oruç, zekât, hac."] },
    { h: "Doğu dinleri" },
    { ul: ["**Hinduizm:** karma (eylemin sonucu), samsara (yeniden doğuş döngüsü), dharma (görev).", "**Budizm:** Buda'nın **Dört Yüce Gerçeği**: hayatta acı var; acının kaynağı arzu; acı sona erdirilebilir; yolu **Sekiz Aşamalı Yol**. Hedef nirvana.", "**Taoizm:** Tao (yol) ile uyum, wu wei (zorlamadan eylem).", "**Şintoizm:** Japonya; doğadaki kami (ruhlar)."] },
    { h: "Tengricilik" },
    "Eski Türklerin inancı: gök tanrısı **Tengri**, yer-su ruhları, atalara saygı. Şamanlar (kam) insanlarla ruhlar arasında aracıdır. Orhun Yazıtları'nda 'Tengri' adı geçer.",
    { tip: "Bir inancı anlatırken o inancın kendi kaynaklarını ve inananların anlatımını esas almak en adil yoldur." },
  ],
  terms: [["Tek tanrıcılık", "Monotheism"], ["Çok tanrıcılık", "Polytheism"], ["Karma", "Karma"], ["Nirvana", "Nirvana"], ["Tengricilik", "Tengrism"]],
  sum: ["Yahudilik, Hristiyanlık, İslam: İbrahimî dinler.", "Budizm: Dört Yüce Gerçek, Sekiz Aşamalı Yol.", "Hinduizm: karma, samsara.", "Tengricilik: eski Türk gök inancı."] },

{ mins: 7, intro: "Batı felsefesi Antik Yunan'da 'Nasıl yaşamalı?' ve 'Neyi bilebiliriz?' sorularıyla başladı.",
  blocks: [
    { h: "Sokrates (MÖ 470–399)" },
    "Hiç kitap yazmadı; onu öğrencisi Platon'dan tanıyoruz. Sorular sorarak insanların ne bildiklerini sınadı (**Sokratik yöntem**). 'Sorgulanmamış hayat yaşanmaya değmez.' Gençleri yoldan çıkarmakla suçlanıp ölüme mahkûm edildi.",
    { h: "Platon ve Aristoteles" },
    { ul: ["**Platon:** gördüğümüz dünya gölgedir; gerçek olan **idealar**dır (Mağara alegorisi).", "**Aristoteles:** gözleme dayalı bilim, mantık (kıyas). Etikte **erdem orta yoldur**: cesaret, korkaklık ile pervasızlık arasındadır. Amaç **eudaimonia** (iyi yaşamak, gelişmek)."] },
    { h: "Stoacılık" },
    "Zenon ile başladı, Epiktetos ve Marcus Aurelius ile ünlendi. Ana fikir: **kontrol ikiliği**.",
    { ul: ["Kontrolümüzde olanlar: düşüncelerimiz, yargılarımız, eylemlerimiz.", "Kontrolümüzde olmayanlar: başkalarının davranışı, hava, şöhret, sonuçlar.", "Huzur, ikincileri dert etmeyip birincilere odaklanmaktan gelir."] },
    { ex: "Sınavdan önce Stoacı bir öğrenci neye odaklanır?", a: "Sonucu (not) değil, **kontrolündeki şeyi**: iyi hazırlanmayı ve sınavda elinden geleni yapmayı." },
    { h: "Epikürcülük" },
    "Epikür'e göre iyi hayat **hazdır**, ama bu aşırılık değil: acı ve kaygının yokluğu (**ataraksia**). Sade yaşam, dostluk, ölüm korkusundan kurtulmak. 'Ölüm bizim için hiçbir şeydir: biz varken o yok, o varken biz yokuz.'",
  ],
  terms: [["Sokratik yöntem", "Socratic method"], ["İdealar", "Forms"], ["Erdem", "Virtue"], ["Stoacılık", "Stoicism"], ["Dinginlik", "Ataraxia"]],
  sum: ["Sokrates: sorgulayarak öğren.", "Aristoteles: erdem orta yol.", "Stoacılar: kontrolündekine odaklan.", "Epikür: sade hayat, kaygısızlık."] },

{ mins: 8, intro: "Modern felsefe aklın sınırlarını, ahlakın temelini ve Tanrı'sız bir dünyada anlamı sorguladı.",
  blocks: [
    { h: "Immanuel Kant (1724–1804)" },
    "Ahlak sonuca değil **ödeve** dayanır. Bir eylemin doğru olup olmadığını **kategorik buyruk** ile test edersin:",
    { ul: ["**Evrenselleştirme:** 'Herkes böyle yapsa olur mu?' Yalan söylemeyi evrenselleştiremezsin, çünkü o zaman kimse kimseye inanmaz.", "**İnsanlık formülü:** İnsanlara asla sadece bir **araç** olarak değil, her zaman bir **amaç** olarak davran."] },
    { h: "Faydacılık (Bentham, Mill)" },
    "Kant'a karşı: doğru eylem **en çok sayıda insana en çok mutluluğu** getirendir. Sonuca bakar.",
    { ex: "Bir yalan beş kişiyi kurtaracaksa Kant ve bir faydacı ne der?", a: "**Faydacı:** yalan söyle, sonuç daha iyi. **Kant:** yalan ödeve aykırıdır, sonuç ne olursa olsun yanlıştır." },
    { h: "Friedrich Nietzsche (1844–1900)" },
    { ul: ["'**Tanrı öldü**': modern Avrupa geleneksel değerlerin temelini kaybetti.", "Bu boşluk **nihilizme** (hiçbir şeyin anlamı yok) yol açabilir.", "Çözüm: kendi değerlerini yaratan **Übermensch** (üstinsan) ve hayatı olduğu gibi kucaklamak (**amor fati**)."] },
    { h: "Varoluşçuluk" },
    { ul: ["**Sartre:** 'Varoluş özden önce gelir.' Önce varız, ne olacağımızı seçimlerimizle biz belirleriz. Özgürlük ağır bir sorumluluktur.", "**Camus:** Dünya anlam vermez ama biz anlam ararız: **absürt**. Sisifos taşı her gün yukarı iter; 'Sisifos'u mutlu hayal etmek gerekir.'", "**Kierkegaard:** kaygı, bireyin seçim karşısındaki baş dönmesidir."] },
  ],
  terms: [["Kategorik buyruk", "Categorical imperative"], ["Faydacılık", "Utilitarianism"], ["Hiççilik", "Nihilism"], ["Varoluşçuluk", "Existentialism"], ["Absürt", "The absurd"]],
  sum: ["Kant: ödev, evrenselleştir, insanı araç yapma.", "Faydacılık: en çok kişiye en çok mutluluk.", "Nietzsche: Tanrı öldü, değerini kendin yarat.", "Sartre: varoluş özden önce gelir."] },
];
export default { "seviye-inanclar": L };
