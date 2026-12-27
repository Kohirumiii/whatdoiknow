/* Din bilgisi. Tanıtım amaçlıdır: her inanç kendi kaynaklarına ve inananlarının anlatımına göre anlatılır,
   hiçbiri üstün ya da aşağı gösterilmez. Nüfus sayıları: Pew Research Center, 2020 tahmini (rapor 2025). */
import { S, T, Q } from "./make.js";
const W = p => "https://en.wikipedia.org/wiki/" + p;

const YH = S("YH", "seviye-yahudilik", "Yahudilik", [
T("Temel inançlar ve kutsal metinler", 6, "Yahudilik, bugün yaşayan en eski tek tanrılı dinlerden biridir. Yaklaşık 15 milyon inananı var, ama Hristiyanlık ve İslam üzerindeki etkisi çok büyük.", [
  { h: "Tek Tanrı ve ahit" },
  "Yahudiliğin kalbinde **ahit** (berit) vardır: Tanrı ile İsrail halkı arasındaki antlaşma. Geleneğe göre ahit önce **İbrahim** ile, sonra Sina Dağı'nda **Musa** ile yapıldı. En bilinen inanç cümlesi **Şema**'dır: 'Dinle ey İsrail, Rab Tanrımız, Rab birdir.'",
  { h: "Metinler" },
  { ul: ["**Tanah:** Yahudi kutsal kitabı. Üç bölüm: **Tora** (Tevrat, ilk beş kitap), **Neviim** (Peygamberler), **Ketuvim** (Yazılar).", "**Talmud:** hahamların yüzyıllar süren tartışmaları ve yorumları. Mişna + Gemara'dan oluşur.", "**Mitsva:** emir. Gelenek Tora'da **613 mitsva** sayar."] },
  { tip: "Hristiyanların 'Eski Ahit' dediği metinler büyük ölçüde Tanah ile aynıdır, ama sıralama ve yorum farklıdır." },
], [["Ahit", "Covenant"], ["Tevrat", "Torah"], ["Haham", "Rabbi"], ["Emir", "Mitzvah"]],
["Tek Tanrı ve ahit fikri merkezdedir.", "Tanah = Tora + Peygamberler + Yazılar.", "Talmud, metnin nasıl yaşanacağını tartışır."], [
  Q("What is the Torah in the narrow sense?|Dar anlamda Tora nedir?", "The first five books of the Bible|Kutsal kitabın ilk beş kitabı", ["A book of prayers from the Middle Ages|Orta Çağ'dan bir dua kitabı", "The letters of Paul|Pavlus'un mektupları", "A list of kings|Bir krallar listesi"], "Tekvin, Çıkış, Levililer, Sayılar, Tesniye.|Genesis, Exodus, Leviticus, Numbers and Deuteronomy."),
  Q("The Shema says that…|Şema duası ne söyler?", "God is one|Tanrı birdir", ["there are two gods|iki tanrı vardır", "the world has no beginning|dünyanın başlangıcı yoktur", "only priests can pray|sadece rahipler dua edebilir"], "Şema, tek Tanrı inancının en kısa ifadesidir.|The Shema is the shortest statement of Jewish monotheism."),
  Q("What is the Talmud?|Talmud nedir?", "Rabbinic discussions of law and tradition|Hahamların hukuk ve gelenek üzerine tartışmaları", ["The oldest part of the Torah|Tora'nın en eski bölümü", "A holy city|Kutsal bir şehir", "A yearly fast|Yıllık bir oruç"], "Mişna ve Gemara'dan oluşur.|It is made of the Mishnah and the Gemara."),
  Q("A 'covenant' (berit) is…|'Ahit' (berit) nedir?", "an agreement between God and the people|Tanrı ile halk arasındaki antlaşma", ["a type of bread|bir ekmek türü", "a synagogue building|bir sinagog binası", "a musical instrument|bir çalgı"], "İbrahim ve Musa ile yapılan ahit, Yahudi kimliğinin temelidir.|The covenant with Abraham and Moses is the basis of Jewish identity.")]),
T("Yaşam: Şabat, bayramlar, kaşer", 6, "Yahudilikte inanç kadar **uygulama** da önemlidir: haftanın ritmi, bayramlar ve yemek kuralları günlük hayatı şekillendirir.", [
  { h: "Şabat" },
  "Cuma gün batımından cumartesi akşamına kadar süren dinlenme günü. Mumlar yakılır, **halla** ekmeği paylaşılır, işe ara verilir. Kaynağı, Tanrı'nın yedinci gün dinlenmesidir.",
  { h: "Bayramlar" },
  { tbl: [["Bayram", "Ne anlatır"], ["Pesah (Hamursuz)", "Mısır'dan çıkış; mayasız ekmek (matsa) yenir"], ["Roş Aşana", "Yahudi yeni yılı"], ["Yom Kipur", "Kefaret günü; oruç ve af dileme"], ["Hanuka", "Tapınağın yeniden adanması; sekiz gün mum yakılır"]] },
  { h: "Kaşer" },
  "Yemek kuralları (**kaşrut**): domuz eti ve kabuklu deniz ürünleri yenmez, et ile süt karıştırılmaz.",
  { h: "Geçiş törenleri" },
  "Erkek çocuklar 13, kız çocuklar 12 ya da 13 yaşında **Bar / Bat Mitsva** ile dinî sorumluluk alır.",
], [["Şabat", "Sabbath"], ["Hamursuz Bayramı", "Passover"], ["Kefaret günü", "Day of Atonement"], ["Sinagog", "Synagogue"]],
["Şabat cuma akşamı başlar.", "Pesah = Mısır'dan çıkış, Yom Kipur = kefaret.", "Kaşer: et ve süt ayrı, domuz yok."], [
  Q("When does Shabbat begin?|Şabat ne zaman başlar?", "Friday at sunset|Cuma gün batımında", ["Sunday morning|Pazar sabahı", "Monday at noon|Pazartesi öğlen", "Saturday at midnight|Cumartesi gece yarısı"], "Yahudi takviminde gün, gün batımında başlar.|In the Jewish calendar a day starts at sunset."),
  Q("Passover (Pesach) remembers…|Pesah neyi hatırlatır?", "leaving slavery in Egypt|Mısır'da kölelikten çıkışı", ["the birth of Moses|Musa'nın doğumunu", "the building of Rome|Roma'nın kuruluşunu", "the end of the harvest only|sadece hasadın bitişini"], "Aceleyle çıktıkları için hamur mayalanmadı; bu yüzden matsa yenir.|They left in a hurry, so the dough did not rise: that is why matzah is eaten."),
  Q("Which meal breaks kosher rules?|Hangi yemek kaşer kurallarını bozar?", "A cheeseburger|Peynirli hamburger", ["Lentil soup|Mercimek çorbası", "Grilled vegetables|Izgara sebze", "Rice with olive oil|Zeytinyağlı pilav"], "Et ile süt ürünü birlikte yenmez.|Meat and dairy are not eaten together."),
  Q("What do people do on Yom Kippur?|Yom Kipur'da ne yapılır?", "They fast and ask for forgiveness|Oruç tutulur ve af dilenir", ["They light eight candles|Sekiz mum yakılır", "They give birthday gifts|Doğum günü hediyesi verilir", "They plant rice|Pirinç ekilir"], "Yılın en kutsal günü sayılır.|It is considered the holiest day of the year.")]),
T("Tarih ve kollar", 6, "Yahudi tarihi tapınak, sürgün ve dağılma (**diaspora**) etrafında şekillenir. Bugün farklı uygulama biçimleri bir arada yaşar.", [
  { h: "Kısa tarih" },
  { ul: ["**MÖ 586:** Babil, Kudüs'ü ve Birinci Tapınak'ı yıktı; sürgün başladı.", "**MS 70:** Roma, İkinci Tapınak'ı yıktı. İbadet tapınaktan **sinagoga** ve hahamlara geçti.", "**1492:** İspanya'dan sürülen Yahudilerin bir bölümü Osmanlı topraklarına geldi (**Sefaradlar**).", "**1933–1945, Holokost (Şoa):** Nazi Almanyası yaklaşık altı milyon Yahudiyi öldürdü.", "**1948:** İsrail devleti kuruldu."] },
  { h: "Topluluklar ve kollar" },
  { ul: ["Kültürel: **Aşkenaz** (Orta ve Doğu Avrupa), **Sefarad** (İspanya, Portekiz), **Mizrahi** (Orta Doğu).", "Uygulama: **Ortodoks** (yasaya sıkı bağlılık), **Muhafazakâr / Masorti** (arada), **Reform** (modern hayata uyarlama)."] },
], [["Diaspora", "Diaspora"], ["Sürgün", "Exile"], ["Holokost", "Holocaust (Shoah)"]],
["İkinci Tapınak MS 70'te yıkıldı.", "Sefaradların bir kısmı 1492'de Osmanlı'ya geldi.", "Ortodoks, Muhafazakâr, Reform: üç büyük uygulama biçimi."], [
  Q("Who destroyed the Second Temple in 70 CE?|MS 70'te İkinci Tapınak'ı kim yıktı?", "The Romans|Romalılar", ["The Babylonians|Babilliler", "The Ottomans|Osmanlılar", "The Greeks|Yunanlar"], "Babil birinci tapınağı yıkmıştı.|Babylon had destroyed the First Temple."),
  Q("Sephardic Jews have roots in…|Sefarad Yahudilerinin kökeni nerededir?", "Spain and Portugal|İspanya ve Portekiz", ["Poland and Russia|Polonya ve Rusya", "India|Hindistan", "Norway|Norveç"], "Sefarad, İbranicede İspanya demektir.|Sefarad is the Hebrew word for Spain."),
  Q("'Diaspora' means…|'Diaspora' ne demektir?", "a people living spread outside their homeland|bir halkın anavatanı dışında dağılmış yaşaması", ["a holy meal|kutsal bir yemek", "a prayer leader|bir dua önderi", "a type of temple|bir tapınak türü"], "Yunanca 'dağılma' kelimesinden gelir.|It comes from a Greek word for scattering."),
  Q("Which movement most adapts practice to modern life?|Hangi kol uygulamayı modern hayata en çok uyarlar?", "Reform|Reform", ["Orthodox|Ortodoks", "Hasidic|Hasidik", "Karaite|Karay"], "Reform Yahudiliği 19. yüzyılda Almanya'da doğdu.|Reform Judaism began in 19th-century Germany.")]),
], { t: "Wikipedia: Judaism", url: W("Judaism") });

const HR = S("HR", "seviye-hristiyanlik", "Hristiyanlık", [
T("İsa ve temel inançlar", 6, "Hristiyanlık yaklaşık 2,3 milyar inananıyla dünyanın en kalabalık dinidir. Merkezinde **Nasıralı İsa**'nın hayatı, ölümü ve dirilişi vardır.", [
  { h: "Temel inançlar" },
  { ul: ["**Mesih:** Hristiyanlara göre İsa, beklenen Mesih ve Tanrı'nın Oğlu'dur.", "**Üçleme (Teslis):** tek Tanrı, üç kişi: Baba, Oğul, Kutsal Ruh.", "**Çarmıh ve diriliş:** İsa'nın insanların günahı için öldüğüne ve üçüncü gün dirildiğine inanılır.", "**Lütuf:** kurtuluş Tanrı'nın armağanıdır."] },
  { h: "İsa'nın öğretisi" },
  "**Dağdaki Vaaz** en bilinen konuşmasıdır: düşmanını sev, yargılama, alçakgönüllü ol. En büyük iki buyruk: Tanrı'yı sev, **komşunu kendin gibi sev**.",
  { tip: "Üçleme üç ayrı tanrı demek değildir. Hristiyanlar kendilerini tek tanrıcı olarak tanımlar." },
], [["Üçleme", "Trinity"], ["Diriliş", "Resurrection"], ["Lütuf", "Grace"], ["Günah", "Sin"]],
["Merkezde İsa'nın ölümü ve dirilişi var.", "Üçleme: tek Tanrı, üç kişi.", "En büyük buyruk: Tanrı'yı ve komşunu sev."], [
  Q("The Trinity is the belief in…|Üçleme inancı nedir?", "one God in three persons|üç kişide tek Tanrı", ["three separate gods|üç ayrı tanrı", "three prophets|üç peygamber", "three holy cities|üç kutsal şehir"], "Baba, Oğul ve Kutsal Ruh.|Father, Son and Holy Spirit."),
  Q("Christians believe that on the third day Jesus…|Hristiyanlara göre İsa üçüncü gün…", "rose from the dead|ölümden dirildi", ["wrote the Gospels|İncilleri yazdı", "became king of Rome|Roma kralı oldu", "moved to Egypt|Mısır'a taşındı"], "Diriliş Paskalya'da kutlanır.|The resurrection is celebrated at Easter."),
  Q("'Love your neighbor as yourself' is…|'Komşunu kendin gibi sev' nedir?", "one of the two greatest commandments Jesus named|İsa'nın en büyük saydığı iki buyruktan biri", ["a Roman law|bir Roma yasası", "a line from Greek myth|Yunan mitolojisinden bir cümle", "a rule only for priests|sadece rahipler için bir kural"], "Bu cümle Tanah'taki Levililer kitabında da geçer.|The sentence also appears in Leviticus, in the Hebrew Bible."),
  Q("In Christianity, 'grace' means…|Hristiyanlıkta 'lütuf' ne demektir?", "a free gift from God|Tanrı'nın karşılıksız armağanı", ["a church tax|bir kilise vergisi", "a long fast|uzun bir oruç", "a type of hymn book|bir ilahi kitabı"], "Özellikle Protestan düşüncede merkezîdir.|It is especially central in Protestant thought.")]),
T("Kutsal Kitap, ibadet ve bayramlar", 6, "Hristiyan Kutsal Kitabı iki bölümdür. İbadet çoğunlukla pazar günü kilisede yapılır.", [
  { h: "Kutsal Kitap" },
  { ul: ["**Eski Ahit:** Yahudi kutsal metinleri.", "**Yeni Ahit:** dört **İncil** (Matta, Markos, Luka, Yuhanna), Elçilerin İşleri, mektuplar (çoğu **Pavlus**'a atfedilir) ve Vahiy."] },
  { h: "Törenler (sakramentler)" },
  "**Vaftiz** (suyla topluluğa katılma) ve **Efkaristiya / Komünyon** (ekmek ve şarapla Son Akşam Yemeği'ni anma) hemen hemen bütün kiliselerde vardır. Katolik ve Ortodokslar yedi sakrament sayar.",
  { h: "Takvim" },
  { tbl: [["Gün", "Anlamı"], ["Noel", "İsa'nın doğumu"], ["Büyük Perhiz", "Paskalya öncesi 40 günlük hazırlık"], ["Kutsal Cuma", "Çarmıha geriliş"], ["Paskalya", "Diriliş"]] },
], [["İncil", "Gospel"], ["Vaftiz", "Baptism"], ["Paskalya", "Easter"], ["Kilise", "Church"]],
["Kutsal Kitap = Eski Ahit + Yeni Ahit.", "Dört İncil: Matta, Markos, Luka, Yuhanna.", "Noel doğumu, Paskalya dirilişi kutlar."], [
  Q("How many Gospels are in the New Testament?|Yeni Ahit'te kaç İncil var?", "Four|Dört", ["Two|İki", "Seven|Yedi", "Twelve|On iki"], "Matta, Markos, Luka, Yuhanna.|Matthew, Mark, Luke and John."),
  Q("Easter celebrates…|Paskalya neyi kutlar?", "the resurrection of Jesus|İsa'nın dirilişini", ["the birth of Jesus|İsa'nın doğumunu", "the first church|ilk kiliseyi", "the ten commandments|on emri"], "Doğum Noel'de kutlanır.|The birth is celebrated at Christmas."),
  Q("Baptism uses…|Vaftizde ne kullanılır?", "water|su", ["salt|tuz", "fire|ateş", "sand|kum"], "Topluluğa katılmanın işaretidir.|It is the sign of joining the community."),
  Q("Many letters in the New Testament are linked to…|Yeni Ahit'teki birçok mektup kime atfedilir?", "Paul|Pavlus", ["Plato|Platon", "Moses|Musa", "Constantine|Konstantin"], "Pavlus Hristiyanlığı Yahudi olmayanlara yayan en önemli isimdir; Tarsusluydu.|Paul, from Tarsus in today's Turkey, spread Christianity among non-Jews.")]),
T("Tarih: Roma'dan Büyük Bölünme'ye", 6, "Küçük bir Yahudi hareketi olarak başlayan Hristiyanlık, 400 yıl içinde Roma İmparatorluğu'nun dini oldu.", [
  { ul: ["**1.–3. yüzyıl:** zaman zaman baskı; topluluklar Anadolu'da, Suriye'de, Mısır'da büyüdü.", "**313, Milano Fermanı:** Konstantin döneminde Hristiyanlık serbest kaldı.", "**325, İznik Konsili:** İsa'nın Tanrı ile aynı özden olduğu kabul edildi.", "**380:** Roma'nın resmî dini oldu.", "**1054, Büyük Bölünme:** Batı (Katolik, Roma) ile Doğu (Ortodoks, Konstantinopolis) ayrıldı.", "**1517, Reform:** Martin Luther'in 95 tezi; Protestanlık doğdu."] },
  { ex: "İznik neden önemlidir?", a: "Kiliselerin çoğunun bugün de kullandığı **İznik İnanç Bildirisi**'nin temeli 325'te orada, bugünkü Bursa'nın İznik ilçesinde atıldı." },
  { h: "Luther ne diyordu?" },
  "Kilisenin **endüljans** (günah cezasının affı için ödeme) uygulamasına karşı çıktı: kurtuluş yalnız imanla gelir ve son söz Kutsal Kitap'ındır.",
], [["Konsil", "Council"], ["Bölünme", "Schism"], ["Reform", "Reformation"], ["Sapkınlık", "Heresy"]],
["313 serbestlik, 325 İznik, 380 resmî din.", "1054: Katolik ve Ortodoks ayrıldı.", "1517: Luther ve Protestanlık."], [
  Q("What did the Edict of Milan (313) do?|Milano Fermanı (313) ne yaptı?", "It allowed Christianity in the Roman Empire|Roma'da Hristiyanlığı serbest bıraktı", ["It banned Christianity|Hristiyanlığı yasakladı", "It created the Protestant church|Protestan kilisesini kurdu", "It moved the pope to France|Papayı Fransa'ya taşıdı"], "Resmî din olması 380'dedir.|It became the official religion later, in 380."),
  Q("The Council of Nicaea met in today's…|İznik Konsili bugünkü hangi ülkede toplandı?", "Turkey|Türkiye", ["Italy|İtalya", "Egypt|Mısır", "Greece|Yunanistan"], "Nicaea = İznik, Bursa.|Nicaea is İznik, near Bursa."),
  Q("The Great Schism of 1054 separated…|1054 Büyük Bölünmesi kimleri ayırdı?", "Catholics and Orthodox|Katolikleri ve Ortodoksları", ["Catholics and Protestants|Katolikleri ve Protestanları", "Jews and Christians|Yahudileri ve Hristiyanları", "Sunnis and Shias|Sünnileri ve Şiileri"], "Protestanlık 16. yüzyılda doğdu.|Protestantism began in the 16th century."),
  Q("Who wrote the 95 Theses?|95 Tez'i kim yazdı?", "Martin Luther|Martin Luther", ["John Calvin|Jean Calvin", "Thomas Aquinas|Thomas Aquinas", "Constantine|Konstantin"], "1517, Wittenberg.|1517, Wittenberg.")]),
T("Kiliseler: Katolik, Ortodoks, Protestan", 6, "Hristiyanlığın üç büyük kolu temel inançları paylaşır, ama otorite, ibadet ve gelenekte ayrılır.", [
  { tbl: [["", "Katolik", "Ortodoks", "Protestan"], ["Önder", "Papa (Roma)", "patrikler; İstanbul Patriği 'eşitler arasında birinci'", "tek bir önder yok"], ["Kaynak", "Kutsal Kitap + gelenek + kilise öğretisi", "Kutsal Kitap + gelenek + ilk konsiller", "öncelikle Kutsal Kitap"], ["Rahipler", "Latin kolunda evlenmez", "evli erkek rahip olabilir", "evlenebilir; birçok kilisede kadın da olabilir"], ["İkon", "heykel ve resim", "ikonlar çok önemli", "genelde sade"]] },
  { h: "Protestan aileleri" },
  { ul: ["**Lutherci, Anglikan, Reforme / Presbiteryen**", "**Baptist, Metodist**", "**Pentikostal / Evanjelik:** 20. yüzyılda en hızlı büyüyenlerden."] },
  { h: "Diğer topluluklar" },
  "**Doğu Ortodoksları dışında** Ermeni, Kıpti ve Süryani kiliseleri (Oryantal Ortodoks) vardır. **Mormonlar** ve **Yehova'nın Şahitleri** kendilerini Hristiyan sayar, ama birçok kilise Üçleme farkı nedeniyle onları ayrı değerlendirir.",
], [["Papa", "Pope"], ["Patrik", "Patriarch"], ["Mezhep", "Denomination"], ["İkon", "Icon"]],
["Katolik: papa. Ortodoks: patrikler. Protestan: Kutsal Kitap öncelikli.", "Ortodokslarda ikon merkezîdir.", "Ermeni, Kıpti, Süryani: Oryantal Ortodoks."], [
  Q("Who leads the Catholic Church?|Katolik Kilisesi'nin başında kim var?", "The pope|Papa", ["The patriarch of Istanbul|İstanbul patriği", "The king of England|İngiltere kralı", "A council of rabbis|Hahamlar meclisi"], "Papa Vatikan'da, Roma'da yaşar.|The pope lives in Vatican City, in Rome."),
  Q("Icons are most central in worship for…|İkonlar en çok hangi kolda merkezîdir?", "Orthodox Christians|Ortodokslar", ["Baptists|Baptistler", "Quakers|Quakerlar", "Presbyterians|Presbiteryenler"], "İkon 'göklere açılan pencere' diye anlatılır.|An icon is described as a window to heaven."),
  Q("The principle 'Scripture first' belongs mainly to…|'Önce Kutsal Kitap' ilkesi en çok kimindir?", "Protestants|Protestanlar", ["Catholics|Katolikler", "Orthodox|Ortodokslar", "Copts|Kıptiler"], "Latince: sola scriptura.|In Latin: sola scriptura."),
  Q("The Coptic Church is historically from…|Kıpti Kilisesi tarihsel olarak nerelidir?", "Egypt|Mısır", ["Ireland|İrlanda", "Russia|Rusya", "Greece|Yunanistan"], "Oryantal Ortodoks kiliselerdendir.|It is one of the Oriental Orthodox churches.")]),
], { t: "Wikipedia: Christianity", url: W("Christianity") });

const IS = S("IS", "seviye-islam", "İslam", [
T("Temel inançlar ve Kur'an", 6, "İslam yaklaşık 2 milyar inananıyla dünyanın ikinci büyük dinidir. 'İslam' kelimesi **teslim olma** anlamına gelir ve barış (selam) ile aynı köktendir.", [
  { h: "İmanın altı şartı (Sünni sayım)" },
  { ul: ["**Allah'a** inanmak: birlik (**tevhid**) merkezdedir.", "**Meleklere**, **kitaplara** ve **peygamberlere** inanmak: Âdem, Nuh, İbrahim, Musa, İsa ve son peygamber Muhammed.", "**Ahiret gününe** ve **kadere** inanmak."] },
  "Şii gelenek inanç esaslarını tevhid, adalet, peygamberlik, **imamet** ve ahiret olarak sayar.",
  { h: "Kur'an ve hadis" },
  { ul: ["**Kur'an:** Müslümanlara göre Allah'ın sözü, Cebrail aracılığıyla 610–632 arasında Hz. Muhammed'e vahyedildi. **114 sure**.", "**Hadis:** Peygamber'in sözleri ve davranışlarının aktarımı. **Sünnet** onun örnek yaşam biçimidir."] },
  { tip: "Kur'an'da İsa ve Musa büyük peygamberler olarak geçer; Meryem'in adını taşıyan bir sure vardır." },
], [["Tevhid", "Oneness of God"], ["Peygamber", "Prophet"], ["Vahiy", "Revelation"], ["Hadis", "Hadith"]],
["Tevhid: Allah'ın birliği.", "Kur'an 114 suredir, 610–632 arasında vahyedildiğine inanılır.", "Hadis ve sünnet ikinci büyük kaynaktır."], [
  Q("'Tawhid' means…|'Tevhid' ne demektir?", "the oneness of God|Allah'ın birliği", ["the pilgrimage|hac", "the call to prayer|ezan", "charity|sadaka"], "İslam'ın en temel ilkesidir.|It is the most basic principle of Islam."),
  Q("How many surahs (chapters) does the Quran have?|Kur'an'da kaç sure vardır?", "114", ["99", "66", "40"], "İlki Fatiha, sonuncusu Nâs suresidir.|The first is al-Fatiha and the last is an-Nas."),
  Q("In Islam, Jesus (Isa) is seen as…|İslam'da İsa nasıl görülür?", "a prophet|bir peygamber", ["the son of God|Tanrı'nın oğlu", "an angel|bir melek", "a Roman king|bir Roma kralı"], "İslam'da Tanrı'nın oğlu fikri kabul edilmez.|Islam does not accept the idea of a son of God."),
  Q("A hadith is…|Hadis nedir?", "a report of the Prophet's words or actions|Peygamber'in söz ve davranışlarının aktarımı", ["a chapter of the Quran|Kur'an'ın bir bölümü", "a mosque tower|bir cami kulesi", "a month of fasting|bir oruç ayı"], "Hadisler aktaranların zincirine göre değerlendirilir.|Hadiths are judged by their chain of transmitters.")]),
T("Beş şart, ibadet ve bayramlar", 6, "İslam'ın uygulaması **beş şart** etrafında kurulur.", [
  { tbl: [["Şart", "Ne demek"], ["Şehadet", "Allah'tan başka ilah olmadığına ve Muhammed'in O'nun elçisi olduğuna tanıklık"], ["Namaz", "günde beş vakit, Kâbe'ye dönerek"], ["Oruç", "Ramazan ayında tan vaktinden gün batımına kadar"], ["Zekât", "malın belli bir kısmını ihtiyaç sahibine vermek (çoğu mal için %2,5)"], ["Hac", "gücü yetenler için ömürde bir kez Mekke"]] },
  { h: "Bayramlar ve günler" },
  { ul: ["**Ramazan Bayramı:** orucun bitişi.", "**Kurban Bayramı:** İbrahim'in sınanmasını anar, hac zamanına denk gelir.", "**Kandiller**, **Kadir Gecesi**, **Aşure** günü (Şiiler için Kerbela yası)."] },
  { h: "Takvim" },
  "Hicri takvim aya göredir ve yaklaşık **11 gün** kısadır; bu yüzden Ramazan her yıl daha erken gelir.",
], [["Namaz", "Prayer (salah)"], ["Oruç", "Fasting (sawm)"], ["Zekât", "Almsgiving (zakat)"], ["Hac", "Pilgrimage (hajj)"]],
["Beş şart: şehadet, namaz, oruç, zekât, hac.", "Ramazan her yıl yaklaşık 11 gün erken gelir.", "Namazda Kâbe'ye dönülür."], [
  Q("Which one is NOT one of the Five Pillars?|Hangisi beş şarttan biri DEĞİLDİR?", "Reading the whole Quran every year|Her yıl Kur'an'ın tamamını okumak", ["Fasting in Ramadan|Ramazan orucu", "Giving zakat|Zekât vermek", "The pilgrimage to Mecca|Mekke'ye hac"], "Okumak teşvik edilir, ama beş şarttan biri değildir.|It is encouraged, but it is not one of the five."),
  Q("Why does Ramadan move earlier each year?|Ramazan neden her yıl daha erken gelir?", "The Islamic calendar follows the moon|Hicri takvim aya göredir", ["The government changes it|Devlet değiştirir", "It follows the harvest|Hasadı izler", "The year has 13 months|Yılda 13 ay vardır"], "Ay yılı güneş yılından yaklaşık 11 gün kısadır.|A lunar year is about 11 days shorter than a solar year."),
  Q("Muslims pray facing…|Müslümanlar namazda nereye döner?", "the Kaaba in Mecca|Mekke'deki Kâbe'ye", ["Jerusalem|Kudüs'e", "the rising sun|doğan güneşe", "Medina|Medine'ye"], "Yöne kıble denir. İlk yıllarda kıble Kudüs'tü.|The direction is called the qibla. In the first years it was Jerusalem."),
  Q("Eid al-Adha (Kurban Bayramı) remembers…|Kurban Bayramı neyi anar?", "Abraham's test|İbrahim'in sınanmasını", ["the end of Ramadan|Ramazan'ın bitişini", "the birth of Moses|Musa'nın doğumunu", "the first mosque|ilk camiyi"], "Ramazan'ın bitişi Ramazan Bayramı'dır.|The end of Ramadan is Eid al-Fitr.")]),
T("Tarih: Mekke'den imparatorluklara", 6, "İslam 7. yüzyılda Arabistan'da doğdu ve yüz yıl içinde İspanya'dan Orta Asya'ya ulaştı.", [
  { ul: ["**610:** Hz. Muhammed'e Hira mağarasında ilk vahiy.", "**622, Hicret:** Mekke'den Medine'ye göç. Hicri takvimin başlangıcı.", "**632:** Peygamber'in vefatı. **Dört Halife:** Ebubekir, Ömer, Osman, Ali.", "**661–750 Emevîler** (Şam), **750–1258 Abbasîler** (Bağdat).", "**Osmanlı, Safevî, Babür:** 16. yüzyılın üç büyük Müslüman imparatorluğu."] },
  { h: "Bilim ve kültür" },
  "Bağdat'taki **Beytü'l-Hikme** çevresinde Yunanca, Farsça ve Hintçe eserler çevrildi. **Harezmî** cebirin kurucularındandır ('algoritma' adından gelir), **İbn Sînâ**'nın tıp kitabı Avrupa'da yüzyıllarca okutuldu.",
], [["Hicret", "Hijra"], ["Halife", "Caliph"], ["Hanedan", "Dynasty"]],
["Hicret 622: takvimin başı.", "Dört Halife → Emevî → Abbasî.", "Harezmî'nin adı 'algoritma' kelimesinde yaşar."], [
  Q("The Islamic calendar starts with…|Hicri takvim neyle başlar?", "the Hijra in 622|622'deki Hicret'le", ["the Prophet's birth|Peygamber'in doğumuyla", "the first revelation|ilk vahiyle", "the conquest of Istanbul|İstanbul'un fethiyle"], "Hicret: Mekke'den Medine'ye göç.|The Hijra was the move from Mecca to Medina."),
  Q("Which order is right?|Hangi sıra doğrudur?", "Four Caliphs, Umayyads, Abbasids|Dört Halife, Emevîler, Abbasîler", ["Abbasids, Four Caliphs, Umayyads|Abbasîler, Dört Halife, Emevîler", "Umayyads, Abbasids, Four Caliphs|Emevîler, Abbasîler, Dört Halife", "Ottomans, Umayyads, Abbasids|Osmanlılar, Emevîler, Abbasîler"], "632–661, 661–750, 750–1258.|632–661, 661–750, 750–1258."),
  Q("The word 'algorithm' comes from the name of…|'Algoritma' kelimesi kimin adından gelir?", "al-Khwarizmi|Harezmî", ["Ibn Sina|İbn Sînâ", "Saladin|Selahaddin", "Rumi|Mevlânâ"], "Cebir üzerine yazdığı kitap alana adını verdi.|His book on al-jabr also gave us the word algebra."),
  Q("The Abbasid capital was…|Abbasîlerin başkenti neresiydi?", "Baghdad|Bağdat", ["Cordoba|Kurtuba", "Damascus|Şam", "Delhi|Delhi"], "Şam, Emevîlerin başkentiydi.|Damascus was the Umayyad capital.")]),
T("Mezhepler, tasavvuf ve Alevilik", 7, "İslam tek renk değildir. İlk ayrılık, Peygamber'den sonra topluluğa kimin önderlik edeceği sorusundan doğdu.", [
  { h: "Sünni ve Şii" },
  { ul: ["**Sünniler** (Müslümanların büyük çoğunluğu, yaklaşık %85–90): ilk dört halifeyi meşru sayar. Dört fıkıh mezhebi: **Hanefî, Şâfiî, Mâlikî, Hanbelî**.", "**Şiiler:** önderliğin Hz. Ali ve soyuna (**imamlar**) ait olduğuna inanır. En büyük kol **On İki İmam** Şiiliğidir (İran, Irak, Azerbaycan).", "**İbadîler:** Umman'da çoğunluktadır."] },
  { h: "Tasavvuf" },
  "Tanrı'ya sevgi ve iç arınma yoluyla yaklaşma geleneği. Tarikatlar bir şeyh çevresinde toplanır. **Mevlânâ** (Mevlevîlik) ve **Yunus Emre** Anadolu'daki en bilinen isimlerdir.",
  { h: "Alevilik" },
  "Türkiye'de büyük bir topluluktur. **Hak, Muhammed, Ali** sevgisi ve **Hacı Bektaş Veli** önemlidir. İbadet **cem**'dir; dede yönetir, saz çalınır, kadın ve erkek birlikte **semah** döner. İlke: 'Eline, diline, beline sahip ol.' Alevilerin bir kısmı kendini İslam içinde bir yol, bir kısmı ayrı bir inanç olarak tanımlar.",
  { tip: "Bir topluluğu tanımlarken en sağlam başlangıç, o insanların kendilerini nasıl tanımladığıdır." },
], [["Mezhep", "School / denomination"], ["Tasavvuf", "Sufism"], ["İmam (Şiilikte)", "Imam"], ["Cem", "Cem ceremony"]],
["Sünni–Şii ayrılığı önderlik sorusundan doğdu.", "Tasavvuf: sevgi ve iç arınma yolu.", "Alevilikte ibadet cemdir, semah dönülür."], [
  Q("The Sunni–Shia split began over…|Sünni–Şii ayrılığı hangi konudan başladı?", "who should lead after the Prophet|Peygamber'den sonra kimin önder olacağından", ["the number of prayers|namaz sayısından", "the language of the Quran|Kur'an'ın dilinden", "the location of Mecca|Mekke'nin yerinden"], "Şiiler Hz. Ali ve soyunun önderliğini savunur.|Shias hold that leadership belonged to Ali and his family."),
  Q("Which is a Sunni school of law?|Hangisi bir Sünni fıkıh mezhebidir?", "Hanafi|Hanefî", ["Twelver|On İki İmamcı", "Mevlevi|Mevlevîlik", "Bahá'í|Bahailik"], "Diğerleri: Şâfiî, Mâlikî, Hanbelî.|The others are Shafi'i, Maliki and Hanbali."),
  Q("Sufism focuses on…|Tasavvuf neye odaklanır?", "inner purification and love of God|iç arınma ve Tanrı sevgisi", ["sea trade|deniz ticareti", "the study of stars only|sadece yıldızları incelemek", "rejecting all prayer|bütün duaları reddetmek"], "Mevlânâ ve Yunus Emre bu gelenektendir.|Rumi and Yunus Emre belong to this tradition."),
  Q("The main Alevi ceremony is called…|Alevilerin temel ibadetine ne denir?", "cem|cem", ["hajj|hac", "mass|ayin (kilise)", "puja|puja"], "Cemi dede yönetir; semah dönülür.|It is led by a dede and includes the semah.")]),
], { t: "Wikipedia: Islam", url: W("Islam") });

const DO = S("DO", "seviye-dogu-dinleri", "Doğu dinleri", [
T("Hinduizm", 7, "Hinduizm yaklaşık 1,2 milyar inananıyla üçüncü büyük dindir. Tek bir kurucusu ve tek bir kutsal kitabı yoktur; birçok geleneğin ailesi gibidir.", [
  { h: "Temel kavramlar" },
  { ul: ["**Brahman:** her şeyin altındaki en yüce gerçeklik. **Atman:** kişinin özü.", "**Samsara:** doğum, ölüm ve yeniden doğuş döngüsü.", "**Karma:** eylemlerin sonuçları. **Dharma:** kişinin görevi, doğru yaşam.", "**Mokşa:** döngüden kurtuluş."] },
  { h: "Tanrılar" },
  "Birçok Hindu, tanrıları tek bir gerçekliğin farklı yüzleri olarak görür. **Vişnu** (koruyan; Krişna ve Rama onun **avatar**larıdır), **Şiva** (dönüştüren) ve **Devi** (Ana Tanrıça) büyük geleneklerin merkezindedir.",
  { h: "Metinler ve bayramlar" },
  { ul: ["**Vedalar** ve **Upanişadlar**; **Bhagavad Gita** (Mahabharata destanının içinde).", "**Divali** (ışık bayramı), **Holi** (renk bayramı)."] },
], [["Yeniden doğuş", "Reincarnation"], ["Kurtuluş", "Moksha"], ["Görev / düzen", "Dharma"], ["Destan", "Epic"]],
["Tek kurucu, tek kitap yok.", "Samsara → karma → mokşa.", "Vişnu, Şiva, Devi: üç büyük odak."], [
  Q("Moksha is…|Mokşa nedir?", "freedom from the cycle of rebirth|yeniden doğuş döngüsünden kurtuluş", ["a festival of colors|bir renk bayramı", "a holy river|kutsal bir nehir", "a warrior class|bir savaşçı sınıfı"], "Renk bayramı Holi'dir.|The festival of colors is Holi."),
  Q("Krishna is an avatar of…|Krişna hangi tanrının avatarıdır?", "Vishnu|Vişnu", ["Shiva|Şiva", "Buddha|Buda", "Indra|İndra"], "Avatar: tanrının dünyaya inmiş biçimi.|An avatar is a form a god takes on earth."),
  Q("The Bhagavad Gita is part of…|Bhagavad Gita hangi eserin parçasıdır?", "the Mahabharata|Mahabharata", ["the Quran|Kur'an", "the Tao Te Ching|Tao Te Ching", "the Avesta|Avesta"], "Arcuna ile Krişna'nın savaş alanındaki konuşmasıdır.|It is a talk between Arjuna and Krishna on a battlefield."),
  Q("Diwali is the festival of…|Divali ne bayramıdır?", "lights|ışık", ["fasting|oruç", "books|kitap", "rain|yağmur"], "Işığın karanlığa üstün gelmesini kutlar.|It celebrates light winning over darkness.")]),
T("Budizm", 7, "Budizm, MÖ 5. yüzyıl civarında **Siddhartha Gautama**'nın (Buda, 'uyanmış kişi') öğretisiyle başladı. Merkezinde yaratıcı bir tanrı değil, acının sona ermesi vardır.", [
  { h: "Dört Yüce Gerçek" },
  { ol: 1, ul: ["Hayatta **dukkha** (acı, tatminsizlik) vardır.", "Kaynağı arzu ve bağlanmadır.", "Sona erebilir (**nirvana**).", "Yolu **Sekiz Aşamalı Yol**'dur: doğru görüş, niyet, söz, davranış, geçim, çaba, farkındalık, odaklanma."] },
  { h: "Üç işaret" },
  "Her şey **geçicidir** (anicca), tatmin etmez (dukkha) ve sabit bir **benlik yoktur** (anatta).",
  { h: "Kollar" },
  { ul: ["**Theravada:** Sri Lanka, Tayland, Myanmar. En eski metinlere bağlı.", "**Mahayana:** Çin, Kore, Japonya, Vietnam. **Bodhisattva** ideali: herkesin uyanışı için çalışmak. **Zen** bu koldandır.", "**Vajrayana:** Tibet; **Dalai Lama** en tanınan önderdir."] },
], [["Uyanış", "Enlightenment"], ["Farkındalık", "Mindfulness"], ["Geçicilik", "Impermanence"]],
["Dört Yüce Gerçek, Sekiz Aşamalı Yol.", "Hedef nirvana.", "Theravada, Mahayana (Zen), Vajrayana (Tibet)."], [
  Q("According to Buddhism, what causes suffering?|Budizm'e göre acının kaynağı nedir?", "craving and attachment|arzu ve bağlanma", ["the weather|hava", "angry gods|kızgın tanrılar", "a lack of money|parasızlık"], "İkinci Yüce Gerçek.|This is the Second Noble Truth."),
  Q("Zen belongs to which branch?|Zen hangi koldandır?", "Mahayana", ["Theravada", "Vajrayana", "Jainism|Caynizm"], "Çin'de Chan adıyla doğdu, Japonya'da Zen oldu.|It began in China as Chan and became Zen in Japan."),
  Q("'Anatta' is the teaching that…|'Anatta' öğretisi ne der?", "there is no fixed, permanent self|sabit, kalıcı bir benlik yoktur", ["God is one|Tanrı birdir", "animals cannot suffer|hayvanlar acı çekmez", "the world is flat|dünya düzdür"], "Hinduizm'deki atman fikrinden önemli bir farktır.|This is an important difference from the Hindu idea of atman."),
  Q("A bodhisattva is someone who…|Bodhisattva kimdir?", "works for the awakening of all beings|bütün canlıların uyanışı için çalışan kişi", ["collects temple taxes|tapınak vergisi toplayan kişi", "guards a border|sınır koruyan kişi", "writes royal laws|kraliyet yasaları yazan kişi"], "Mahayana'nın ana idealidir.|It is the main ideal of Mahayana.")]),
T("Sihizm ve Caynizm", 6, "İkisi de Hindistan'da doğdu ve bugün milyonlarca inananı var: Sihizm yaklaşık 25–30 milyon, Caynizm birkaç milyon.", [
  { h: "Sihizm" },
  { ul: ["Pencap'ta **Guru Nanak** (1469–1539) kurdu; ardından dokuz guru daha geldi.", "**Tek Tanrı**, insanların eşitliği, dürüst çalışma ve paylaşma.", "Kutsal kitap **Guru Granth Sahib**, son ve yaşayan guru sayılır.", "Tapınak: **gurdwara**. **Langar** mutfağında herkese, dinine bakılmadan ücretsiz yemek verilir.", "Beş K: kesilmeyen saç, tarak, çelik bilezik, özel iç giysi, küçük kılıç (kirpan)."] },
  { h: "Caynizm" },
  { ul: ["**Mahavira** (MÖ 6.–5. yy) bu çağın 24. ve son **tirthankara**'sı (yol gösteren) sayılır.", "En yüksek ilke **ahimsa**: hiçbir canlıya zarar vermemek. Bu yüzden vejetaryenlik çok yaygındır.", "**Anekantavada:** gerçeğin birçok yönü vardır, tek bir bakış hepsini görmez."] },
  { ex: "Gandhi'nin şiddetsizliği hangi kavrama yakındır?", a: "**Ahimsa**. Gandhi Hindu'ydu, ama Gujarat'ta Cayn topluluklarıyla iç içe büyüdü ve bu fikirden etkilendi." },
], [["Şiddetsizlik", "Non-violence (ahimsa)"], ["Eşitlik", "Equality"], ["Ortak mutfak", "Langar"]],
["Sihizm: tek Tanrı, eşitlik, langar.", "Caynizm: ahimsa her şeyin üstünde.", "Guru Granth Sahib yaşayan guru sayılır."], [
  Q("Who founded Sikhism?|Sihizm'i kim kurdu?", "Guru Nanak", ["Mahavira", "Laozi", "Ashoka|Aşoka"], "15. yüzyılda, Pencap'ta.|In the 15th century, in Punjab."),
  Q("What happens in a langar?|Langarda ne olur?", "Everyone gets a free meal together|Herkes birlikte ücretsiz yemek yer", ["Only priests study law|Sadece rahipler hukuk okur", "People buy clothes|İnsanlar giysi alır", "Students take exams|Öğrenciler sınava girer"], "Yere yan yana oturmak eşitliği gösterir.|Sitting side by side shows equality."),
  Q("The highest principle of Jainism is…|Caynizm'in en yüksek ilkesi nedir?", "ahimsa (non-violence)|ahimsa (şiddetsizlik)", ["holy war|kutsal savaş", "becoming rich|zengin olmak", "worship of kings|krallara tapmak"], "Bazı Cayn rahipler böcek solumamak için ağızlarını örter.|Some Jain monks cover their mouths to avoid harming insects."),
  Q("For Sikhs, the final Guru is…|Sihler için son Guru kimdir?", "the holy book, Guru Granth Sahib|kutsal kitap Guru Granth Sahib", ["the Dalai Lama|Dalai Lama", "Gandhi|Gandhi", "a living king|yaşayan bir kral"], "Onuncu guru Gobind Singh gurululuğu kitaba bıraktı.|The tenth Guru passed the guruship to the book.")]),
T("Taoizm, Konfüçyüsçülük ve Şinto", 7, "Doğu Asya'da insanlar çoğu zaman tek bir dine 'üye' olmaz; aynı kişi bir Şinto tapınağında dua edip Budist cenaze töreni yapabilir.", [
  { h: "Taoizm (Çin)" },
  "**Laozi**'ye atfedilen **Tao Te Ching** temel metindir. **Tao** (Yol) evrenin akışıdır. **Wu wei**: zorlamadan, akışla uyumlu hareket. Yin ve yang, birbirini tamamlayan karşıtlardır.",
  { h: "Konfüçyüsçülük (Çin)" },
  { ul: ["**Konfüçyüs** (MÖ 551–479). Merkezde **ren** (insan sevgisi) ve **li** (törensel saygı, doğru davranış).", "Beş ilişki: hükümdar–halk, ebeveyn–çocuk, eşler, kardeşler, arkadaşlar.", "Bir din mi, bir ahlak felsefesi mi olduğu tartışmalıdır; tapınakları ve törenleri vardır."] },
  { h: "Şinto (Japonya)" },
  "'Tanrıların yolu'. **Kami**: doğada, atalarda, yerlerde bulunan kutsal varlıklar. Kurucusu yoktur. Tapınağın girişindeki **torii** kapısı kutsal alanın sınırını gösterir; arınma (suyla el yıkama) önemlidir.",
], [["Yol", "Tao / Dao"], ["Evlat saygısı", "Filial piety"], ["Tapınak kapısı", "Torii gate"]],
["Tao: akışla uyum, wu wei.", "Konfüçyüs: ren ve li, doğru ilişkiler.", "Şinto: kami, arınma, torii."], [
  Q("Wu wei means…|Wu wei ne demektir?", "acting without forcing|zorlamadan hareket etmek", ["fighting every day|her gün savaşmak", "strict fasting|sıkı oruç", "praying to one God|tek Tanrı'ya dua etmek"], "Su gibi: yumuşak ama yolunu bulur.|Like water: soft, but it finds its way."),
  Q("In Shinto, kami are…|Şinto'da kami nedir?", "sacred beings found in nature, places and ancestors|doğada, yerlerde ve atalarda bulunan kutsal varlıklar", ["Buddhist monks|Budist rahipler", "holy books|kutsal kitaplar", "city walls|şehir surları"], "Fuji Dağı da kutsal sayılır.|Mount Fuji is also seen as sacred."),
  Q("Confucianism puts most weight on…|Konfüçyüsçülük en çok neye önem verir?", "good relationships and proper conduct|iyi ilişkilere ve doğru davranışa", ["escaping society|toplumdan kaçmaya", "a creator God|yaratıcı bir Tanrı'ya", "rebirth|yeniden doğuşa"], "Ren ve li kavramları.|The ideas of ren and li."),
  Q("A torii gate marks…|Torii kapısı neyi gösterir?", "the entrance to a sacred space|kutsal alanın girişini", ["a train station|bir tren istasyonunu", "a royal grave|bir kral mezarını", "a market|bir pazarı"], "Şinto tapınaklarının girişindedir.|It stands at the entrance of Shinto shrines.")]),
], { t: "Wikipedia: Eastern religions", url: W("Eastern_religions") });

const DI = S("DI", "seviye-diger-inanclar", "Diğer inanç toplulukları", [
T("Zerdüştlük, Ezidilik ve Dürzilik", 7, "Orta Doğu ve İran'da doğan, bugün küçük ama yaşayan topluluklar.", [
  { h: "Zerdüştlük" },
  { ul: ["Peygamber **Zerdüşt** (Zarathustra); yaşadığı dönem tartışmalıdır, birçok araştırmacı MÖ 1500–1000 arasını önerir.", "Yüce tanrı **Ahura Mazda**; karşısında yıkıcı güç **Angra Mainyu**. İnsan **iyi düşünce, iyi söz, iyi davranış** ile iyinin yanında yer alır.", "Kutsal metin **Avesta**; ateş, saflığın ve ilahi ışığın simgesidir (ateşe tapma değildir).", "Hindistan'daki topluluğa **Parsi** denir. **Nevruz**'un kökleri bu dünyaya uzanır."] },
  { h: "Ezidilik" },
  "Çoğunluğu Kürtçe konuşan bir topluluk; kutsal merkezi Irak'taki **Laleş**. Tek Tanrı'ya ve dünyayı onun adına gözeten yedi meleğe inanırlar; en önemlisi **Melek Tavus**'tur. 2014'te IŞİD'in saldırıları BM tarafından **soykırım** olarak nitelendi.",
  { h: "Dürzilik" },
  "11. yüzyılda Mısır'da doğdu; bugün Lübnan, Suriye ve İsrail'de yaşar. Tek tanrıcıdır, yeniden doğuşa inanır. Öğretinin derin bölümü yalnızca **ukkal** (bilenler) tarafından okunur; dışarıdan din değiştirme kabul edilmez.",
], [["Ateş tapınağı", "Fire temple"], ["Düalizm", "Dualism"], ["Topluluk", "Community"]],
["Zerdüştlük: iyi düşünce, iyi söz, iyi davranış.", "Ezidilik: Laleş ve Melek Tavus.", "Dürzilik: gizli öğreti, yeniden doğuş."], [
  Q("The motto of Zoroastrian ethics is…|Zerdüşt ahlakının özü nedir?", "good thoughts, good words, good deeds|iyi düşünce, iyi söz, iyi davranış", ["eye for an eye|göze göz", "pray, fast, travel|dua et, oruç tut, yola çık", "work, trade, save|çalış, ticaret yap, biriktir"], "Üçü birlikte söylenir.|The three are said together."),
  Q("In Zoroastrianism, fire is…|Zerdüştlükte ateş nedir?", "a symbol of purity and divine light|saflığın ve ilahi ışığın simgesi", ["a god to be feared|korkulan bir tanrı", "forbidden|yasak", "a weapon|bir silah"], "Ateşin kendisine tapılmaz.|The fire itself is not worshipped."),
  Q("The holy center of the Yazidis is…|Ezidilerin kutsal merkezi neresidir?", "Lalish in Iraq|Irak'taki Laleş", ["Varanasi in India|Hindistan'daki Varanasi", "Mecca|Mekke", "Haifa|Hayfa"], "Hayfa, Bahailerin merkezidir.|Haifa is the Bahá'í center."),
  Q("Which is true about the Druze?|Dürziler için hangisi doğrudur?", "They believe in one God and in reincarnation|Tek Tanrı'ya ve yeniden doğuşa inanırlar", ["They actively seek converts|Etkin olarak yeni inanan ararlar", "They live mostly in China|Çoğunlukla Çin'de yaşarlar", "They worship the sun|Güneşe taparlar"], "Topluluk yüzyıllardır yeni üye almaz.|The community has not taken converts for centuries.")]),
T("Bahailik ve modern dinler", 6, "Son iki yüzyılda da yeni dinler doğdu; bazıları bugün dünya çapında topluluklar.", [
  { ul: ["**Bahailik** (19. yy, İran): kurucusu **Bahaullah**. Üç birlik: Tanrı'nın birliği, dinlerin birliği, insanlığın birliği. Kadın-erkek eşitliği ve eğitim vurgulanır. Merkezi Hayfa'dadır. Birkaç milyon inananı var.", "**Rastafari** (1930'lar, Jamaika): Afrika'ya dönüş ve özgürlük teması; Etiyopya imparatoru Haile Selassie'ye özel bir yer verir. Reggae ile dünyaya tanındı.", "**Wicca ve modern paganizm** (20. yy): doğa, mevsim döngüleri, tanrıça ve tanrı. Yeni kuşak pagan hareketleri eski Avrupa inançlarından esinlenir.", "**Cao Đài** (1926, Vietnam): Budizm, Taoizm, Konfüçyüsçülük ve Katoliklikten öğeler birleştirir.", "**Üniteryen Evrenselcilik:** ortak bir inanç bildirisi yerine ortak ilkeler; tanrıya inanan da inanmayan da üye olabilir."] },
  { h: "Yeni dinî hareketleri değerlendirirken" },
  "Araştırmacılar 'tarikat, kült' gibi yargı yüklü sözler yerine **yeni dinî hareket** der. Yine de her grupta şu sorular anlamlıdır: ayrılmak serbest mi, soru sorulabiliyor mu, para ve aile üzerinde baskı var mı?",
], [["Yeni dinî hareket", "New religious movement"], ["Birlik", "Unity"], ["Doğa inancı", "Nature religion"]],
["Bahailik: Tanrı, dinler ve insanlık birdir.", "Rastafari Jamaika'da doğdu.", "Üniteryen Evrenselciler ortak inanç değil, ortak ilke arar."], [
  Q("The Bahá'í Faith teaches the unity of…|Bahailik neyin birliğini öğretir?", "God, religions and humanity|Tanrı'nın, dinlerin ve insanlığın", ["one nation only|sadece bir milletin", "gold and silver|altın ve gümüşün", "the army|ordunun"], "Kurucusu Bahaullah'tır.|Its founder is Bahá'u'lláh."),
  Q("Rastafari began in…|Rastafari nerede doğdu?", "Jamaica|Jamaika", ["Japan|Japonya", "Norway|Norveç", "Iran|İran"], "1930'larda.|In the 1930s."),
  Q("Modern paganism, such as Wicca, focuses on…|Wicca gibi modern paganizm neye odaklanır?", "nature and the cycle of seasons|doğa ve mevsim döngüsü", ["a single written law|tek bir yazılı yasa", "space travel|uzay yolculuğu", "banking|bankacılık"], "Yılın Çarkı denen sekiz mevsim bayramı vardır.|It has eight seasonal festivals called the Wheel of the Year."),
  Q("Scholars usually call recently founded religions…|Araştırmacılar yeni kurulan dinlere genelde ne der?", "new religious movements|yeni dinî hareketler", ["false religions|sahte dinler", "dead religions|ölü dinler", "state religions|devlet dinleri"], "Bu terim yargı içermez.|The term does not carry a judgment.")]),
T("Yerli inançlar ve Tengricilik", 6, "Yerli dinler çoğu zaman yazıya değil, söze, törene ve yere dayanır. 'İlkel' değil, farklı bir bilgi biçimidir.", [
  { h: "Ortak özellikler" },
  { ul: ["**Animizm:** hayvanların, dağların, nehirlerin ruhu ya da canlılığı vardır.", "**Atalar** topluluğun parçasıdır.", "Bilgi, yaşlılar ve **şaman** gibi uzmanlarca aktarılır."] },
  { h: "Örnekler" },
  { ul: ["**Yoruba** (Nijerya): **orişa** denen kutsal varlıklar. Atlantik köle ticaretiyle Amerika'ya taşındı: Küba'da **Santería**, Brezilya'da **Candomblé**.", "**Navajo** (ABD): **hózhó**, yani denge ve güzellik içinde yaşamak.", "**Avustralya Aborjinleri:** 'Düş Zamanı' (Dreaming), ataların dünyayı şekillendirdiği ve hâlâ süren zaman.", "**Maori** (Yeni Zelanda): **tapu** (kutsal yasak; 'tabu' kelimesi Polinezya dillerinden gelir) ve **mana** (manevi güç)."] },
  { h: "Tengricilik" },
  "Eski Türk ve Moğol inancı: **Gök Tanrı (Tengri)**, yer-su ruhları, **Umay**, atalar ve **kam** (şaman). Orhun Yazıtları'nda geçer. Bugün Moğolistan, Kırgızistan ve Sibirya'da yaşayan ya da canlandırılan biçimleri vardır.",
], [["Canlıcılık", "Animism"], ["Atalar", "Ancestors"], ["Sözlü gelenek", "Oral tradition"], ["Şaman / kam", "Shaman"]],
["Animizm: doğada ruh ve canlılık.", "Santería ve Candomblé'nin kökü Yoruba'dır.", "Tengricilik: Gök Tanrı, yer-su, kam."], [
  Q("Animism is the idea that…|Animizm nedir?", "nature and things have spirit or life|doğanın ve nesnelerin ruhu ya da canlılığı olduğu düşüncesi", ["animals should be sold|hayvanların satılması gerektiği", "there is no nature|doğanın olmadığı", "only books are holy|sadece kitapların kutsal olduğu"], "Latince anima: ruh, nefes.|From Latin anima: soul, breath."),
  Q("Santería in Cuba has roots in…|Küba'daki Santería'nın kökeni nedir?", "Yoruba religion from West Africa|Batı Afrika'daki Yoruba dini", ["Shinto|Şinto", "Greek myths|Yunan mitleri", "Zoroastrianism|Zerdüştlük"], "Köleleştirilen insanlar inançlarını yanlarında taşıdı.|Enslaved people carried their beliefs with them."),
  Q("The word 'taboo' comes from…|'Tabu' kelimesi hangi dillerden gelir?", "Polynesian languages|Polinezya dillerinden", ["Latin|Latinceden", "Arabic|Arapçadan", "Old Turkic|Eski Türkçeden"], "Maori dilinde tapu.|In Māori it is tapu."),
  Q("In Tengrism, a 'kam' is…|Tengricilikte 'kam' kimdir?", "a shaman|şaman", ["a horse|at", "a sky god|gök tanrısı", "a written law|yazılı yasa"], "İnsanlarla ruhlar arasında aracıdır.|A mediator between people and spirits.")]),
], { t: "Wikipedia: Major religious groups", url: W("Major_religious_groups") });

const FD = S("FD", "seviye-felsefi-inanclar", "Felsefi inançlar: deizm, agnostisizm, ateizm…", [
T("Teizm ve deizm", 6, "'Tanrı var mı?' sorusuna verilen cevaplar iki kutudan çok daha fazlasıdır. İlk iki durak: teizm ve deizm.", [
  { tbl: [["Görüş", "Tanrı var mı?", "Dünyaya karışır mı?"], ["Teizm", "evet", "evet: vahiy, dua, mucize"], ["Deizm", "evet", "hayır: yarattı, yasaları koydu, karışmaz"], ["Panteizm", "Tanrı = evren", "ayrı bir varlık değil"], ["Ateizm", "inanmaz", "–"], ["Agnostisizm", "bilinmiyor / bilinemez", "–"]] },
  { h: "Deizm" },
  "17.–18. yüzyılda, Aydınlanma ile yayıldı. Tanrı'ya **akılla** ve doğaya bakarak ulaşılır; peygamber, kutsal kitap ve kurumlara gerek görülmez. **Saatçi benzetmesi**: saat gibi düzenli bir evrenin bir ustası olmalı. **Voltaire** ve **Thomas Paine** en bilinen isimlerdir; ABD'nin kurucularından **Jefferson** da deizme yakındı.",
  { h: "Eleştiriler" },
  { ul: ["Teistler: karışmayan bir Tanrı'yla ilişki kurulamaz.", "Ateistler: düzen için bir yaratıcı gerekmez; evrim ve fizik yeterlidir.", "Deistler: vahiyler birbiriyle çelişir, akıl ise ortaktır."] },
], [["Yaradancılık (deizm)", "Deism"], ["Vahiy", "Revelation"], ["Akıl", "Reason"], ["Aydınlanma", "Enlightenment"]],
["Teist: Tanrı var ve karışır.", "Deist: Tanrı var, karışmaz; akıl yeter.", "Saatçi benzetmesi deizmin simgesidir."], [
  Q("A deist believes that God…|Bir deist Tanrı hakkında ne düşünür?", "created the world but does not intervene|dünyayı yarattı ama karışmaz", ["answers every prayer|her duayı cevaplar", "is the same as nature|doğayla aynıdır", "does not exist|yoktur"], "Doğayla aynı diyen panteisttir.|The one who says God is nature is a pantheist."),
  Q("Deists reach God through…|Deistler Tanrı'ya nasıl ulaşır?", "reason and observing nature|akıl ve doğayı gözlemleyerek", ["one holy book|tek bir kutsal kitapla", "a prophet|bir peygamberle", "a priest|bir rahiple"], "Vahye gerek görmezler.|They see no need for revelation."),
  Q("Which thinker was a famous deist?|Hangi düşünür ünlü bir deistti?", "Voltaire", ["Thomas Aquinas", "Friedrich Nietzsche", "Mother Teresa|Rahibe Teresa"], "Kiliseyi eleştirdi ama Tanrı'ya inandı.|He criticized the Church but believed in God."),
  Q("The watchmaker image argues that…|Saatçi benzetmesi neyi savunur?", "an ordered universe suggests a maker|düzenli bir evren bir ustaya işaret eder", ["time does not exist|zamanın olmadığını", "watches are holy|saatlerin kutsal olduğunu", "the world is random|dünyanın rastgele olduğunu"], "Karşı görüş: düzen doğa yasalarıyla da açıklanır.|The reply is that natural laws can also explain order.")]),
T("Agnostisizm ve ateizm", 6, "İkisi sık karıştırılır. Biri **bilgi**, diğeri **inanç** hakkındadır.", [
  { h: "Bilmek ve inanmak" },
  { tbl: [["", "Tanrı'ya inanır", "Tanrı'ya inanmaz"], ["'Biliyorum' der", "gnostik teist", "gnostik ateist"], ["'Bilinemez / bilmiyorum' der", "agnostik teist", "agnostik ateist"]] },
  "Yani bir insan hem agnostik hem ateist, ya da hem agnostik hem inançlı olabilir. Kelimeyi 1869'da **Thomas Henry Huxley** ortaya attı: a- (yok) + gnosis (bilgi).",
  { h: "Türleri" },
  { ul: ["**Güçlü agnostisizm:** Tanrı'nın varlığı ilke olarak bilinemez.", "**Zayıf agnostisizm:** şu an bilmiyoruz, ileride bilinebilir.", "**Zayıf ateizm:** tanrı inancının olmaması. **Güçlü ateizm:** 'tanrı yoktur' iddiası.", "**Apateizm:** soru önemli değil, hayatımı değiştirmez."] },
  { h: "Ünlü akıl yürütmeler" },
  { ul: ["**Russell'ın çaydanlığı:** uzayda dönen görünmez bir çaydanlığı çürütemezsin; ispat yükü iddia edendedir.", "**Pascal'ın bahsi:** kazanç sonsuzsa inanmak mantıklı bir bahistir. Eleştiri: hangi tanrıya?"] },
], [["Bilinemezcilik", "Agnosticism"], ["Tanrıtanımazlık", "Atheism"], ["İspat yükü", "Burden of proof"]],
["Agnostisizm bilgiyle, ateizm inançla ilgilidir.", "Agnostik ateist ve agnostik teist mümkündür.", "Russell: ispat yükü. Pascal: bahis."], [
  Q("Agnosticism is mainly about…|Agnostisizm asıl neyle ilgilidir?", "what can be known|neyin bilinebileceğiyle", ["how to pray|nasıl dua edileceğiyle", "which food is allowed|hangi yemeğin serbest olduğuyla", "church buildings|kilise binalarıyla"], "Gnosis: bilgi.|Gnosis means knowledge."),
  Q("'I don't believe in a god, but I can't be sure.' This person is…|'Tanrı'ya inanmıyorum ama emin olamam.' Bu kişi…", "an agnostic atheist|agnostik ateist", ["a gnostic theist|gnostik teist", "a deist|deist", "a polytheist|politeist"], "İnanç: yok. Bilgi: emin değil.|Belief: no. Knowledge: not certain."),
  Q("Russell's teapot is about…|Russell'ın çaydanlığı ne hakkındadır?", "the burden of proof|ispat yükü", ["how tea was invented|çayın icadı", "life on Mars|Mars'ta yaşam", "the age of the Earth|Dünya'nın yaşı"], "Çürütülememesi bir iddiayı doğru yapmaz.|A claim is not true just because nobody can disprove it."),
  Q("An 'apatheist' thinks the question of God is…|Bir 'apateist' için Tanrı sorusu…", "not important for life|hayat için önemli değildir", ["already solved by science|bilimle çözülmüştür", "only for priests|sadece rahipler içindir", "the most important question|en önemli sorudur"], "Apati + teizm.|Apathy + theism.")]),
T("Panteizm, hümanizm ve maneviyat", 6, "Geleneksel dinlerin dışında da anlam arayan güçlü yollar var.", [
  { ul: ["**Panteizm:** Tanrı ve evren birdir. **Spinoza** (1632–1677): 'Tanrı ya da Doğa'. Einstein da 'Spinoza'nın Tanrısı'na' yakın olduğunu söylemişti.", "**Panenteizm:** evren Tanrı'nın içindedir, ama Tanrı evrenden fazlasıdır.", "**Seküler hümanizm:** doğaüstüne başvurmadan akıl, empati ve insan onuruyla iyi yaşamak. Kendi tören görevlileri (düğün, cenaze) olan dernekleri vardır.", "**'Manevi ama dindar değil' (SBNR):** meditasyon, doğa, kişisel arayış; bir kuruma bağlı olmadan.", "**Mistisizm:** Tanrı'yla ya da bütünle doğrudan birlik deneyimi; her büyük dinde bir mistik damar vardır (tasavvuf, Kabala, Zen)."] },
  { h: "'Dinsiz' tek bir şey değildir" },
  "2020'de dünyada yaklaşık **1,9 milyar** insan (kabaca dörtte bir) kendini hiçbir dine bağlı görmüyordu. Bu grubun içinde ateistler, agnostikler ve bir şeye inanıp dine bağlanmayanlar vardır.",
], [["Tümtanrıcılık", "Pantheism"], ["İnsancılık", "Humanism"], ["Gizemcilik", "Mysticism"], ["Maneviyat", "Spirituality"]],
["Panteizm: Tanrı = evren (Spinoza).", "Seküler hümanizm: akıl, empati, insan onuru.", "Dine bağlı olmayanlar tek tip değildir."], [
  Q("'God, or Nature' is linked to…|'Tanrı ya da Doğa' sözü kiminle anılır?", "Spinoza", ["Kant", "Muhammad Iqbal|Muhammed İkbal", "Luther"], "Panteizmin en bilinen filozofu.|He is the best-known philosopher of pantheism."),
  Q("Panentheism says that…|Panenteizm ne der?", "the universe is in God, but God is more|evren Tanrı'dadır, ama Tanrı daha fazlasıdır", ["there is no universe|evren yoktur", "there are 100 gods|100 tanrı vardır", "God left the world|Tanrı dünyayı terk etti"], "'En' eki 'içinde' demektir.|The 'en' part means 'in'."),
  Q("Secular humanism bases ethics on…|Seküler hümanizm ahlakı neye dayandırır?", "reason, empathy and human dignity|akla, empatiye ve insan onuruna", ["a holy book|kutsal bir kitaba", "astrology|astrolojiye", "a king's orders|bir kralın emirlerine"], "Doğaüstüne başvurmaz.|It does not appeal to the supernatural."),
  Q("In 2020 about how many people had no religious affiliation?|2020'de yaklaşık kaç kişi hiçbir dine bağlı değildi?", "1.9 billion|1,9 milyar", ["19 million|19 milyon", "190 million|190 milyon", "5 billion|5 milyar"], "Pew Research Center tahmini; kabaca dörtte bir.|A Pew Research Center estimate, about a quarter of the world.")]),
T("Tanrı üzerine büyük tartışmalar", 7, "Felsefe burada karar vermez; iki tarafın en güçlü hâlini görmene yardım eder.", [
  { h: "Lehte üç klasik kanıt" },
  { ul: ["**Kozmolojik:** her şeyin bir nedeni varsa bir ilk neden gerekir (Aristoteles, Fârâbî, Aquinas; **kelâm** kanıtı: Gazzâlî).", "**Teleolojik (tasarım):** evrendeki düzen ve ince ayar bir amaca işaret eder.", "**Ontolojik (Anselmus):** düşünülebilecek en yüce varlık, var olmak zorundadır."] },
  { h: "İtirazlar" },
  { ul: ["İlk nedenin nedeni ne? Evren neden kendisi ilk olmasın? (**Hume**)", "Düzen, evrim ve doğa yasalarıyla açıklanabilir.", "Var olmak bir özellik değildir (**Kant**)."] },
  { h: "Kötülük problemi" },
  { ex: "Tanrı her şeye gücü yeten ve tamamen iyiyse neden kötülük var?", a: "İtiraz eden der ki: üçü birden (güç, iyilik, kötülük) çelişir. Savunma yolları (**teodise**): **özgür irade** (kötülük insan seçimidir), **ruh olgunlaştırma** (zorluk insanı geliştirir), insan aklının sınırı. Karşı itiraz: peki depremler ve çocukların acısı?" },
  { tip: "Bir tartışmayı gerçekten anladığının işareti: karşı tarafın görüşünü, onun kabul edeceği şekilde anlatabilmek." },
], [["İlk neden", "First cause"], ["Kötülük problemi", "Problem of evil"], ["Teodise", "Theodicy"], ["Özgür irade", "Free will"]],
["Kozmolojik, teleolojik, ontolojik kanıt.", "Hume ve Kant en etkili itirazları yazdı.", "Kötülük problemi en güçlü karşı kanıt sayılır; cevabı teodisedir."], [
  Q("The cosmological argument starts from…|Kozmolojik kanıt neyden yola çıkar?", "the need for a first cause|bir ilk nedenin gerekliliğinden", ["the beauty of music|müziğin güzelliğinden", "a dream|bir rüyadan", "a holy text|kutsal bir metinden"], "Gazzâlî ve Aquinas bilinen savunucularıdır.|Al-Ghazali and Aquinas are well-known defenders."),
  Q("Kant objected to the ontological argument by saying…|Kant ontolojik kanıta nasıl itiraz etti?", "existence is not a property|var olmak bir özellik değildir", ["God is nature|Tanrı doğadır", "miracles happen daily|mucizeler her gün olur", "logic is useless|mantık işe yaramaz"], "Yüz gerçek para ile yüz hayalî paranın kavramı aynıdır.|A hundred real coins and a hundred imagined coins have the same concept."),
  Q("A theodicy is an attempt to explain…|Teodise neyi açıklama çabasıdır?", "why a good God allows evil|iyi bir Tanrı'nın kötülüğe neden izin verdiğini", ["how to build a temple|tapınağın nasıl yapılacağını", "the history of Rome|Roma tarihini", "the size of the universe|evrenin büyüklüğünü"], "Kelimeyi Leibniz ortaya attı.|Leibniz coined the word."),
  Q("The free will defense says that evil comes from…|Özgür irade savunması kötülüğün kaynağını nerede görür?", "human choices|insan seçimlerinde", ["bad weather|kötü havada", "old books|eski kitaplarda", "numbers|sayılarda"], "Doğal afetleri açıklamakta zorlandığı söylenir.|Critics say it struggles to explain natural disasters.")]),
], { t: "Stanford Encyclopedia of Philosophy: Atheism and Agnosticism", url: "https://plato.stanford.edu/entries/atheism-agnosticism/" });

export default [YH, HR, IS, DO, DI, FD];
