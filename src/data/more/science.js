/* Fen ve teknoloji: kimya, astronomi, coğrafya, bilgisayar bilimi, istatistik. Ana kaynak: OpenStax (ücretsiz ders kitapları). */
import { S, T, Q } from "./make.js";
const OS = s => "https://openstax.org/details/books/" + s;

const KM = S("KM", "seviye-kimya", "Kimya", [
T("Atom ve periyodik tablo", 6, "Kimya maddenin neyden yapıldığını ve nasıl değiştiğini inceler. Her şey atomla başlar.", [
  { h: "Atomun içi" },
  { tbl: [["Parçacık", "Yük", "Yer"], ["Proton", "+1", "çekirdek"], ["Nötron", "0", "çekirdek"], ["Elektron", "−1", "çekirdeğin çevresi"]] },
  { ul: ["**Atom numarası** = proton sayısı. Elementi bu belirler: 6 proton her zaman karbondur.", "**Kütle numarası** = proton + nötron.", "**İzotop:** aynı element, farklı nötron sayısı (karbon-12, karbon-14)."] },
  { h: "Periyodik tablo" },
  "Satırlar **periyot**, sütunlar **grup**. Aynı gruptaki elementler benzer davranır, çünkü en dış kabuklarındaki (**değerlik**) elektron sayısı aynıdır. Soldan sağa atom küçülür, elektron çekme gücü (elektronegatiflik) genelde artar.",
  { ex: "Klorun atom numarası 17. ³⁵Cl'de kaç nötron var?", a: "35 − 17 = **18 nötron**." },
], [["Çekirdek", "Nucleus"], ["Atom numarası", "Atomic number"], ["Değerlik elektronu", "Valence electron"], ["İzotop", "Isotope"]],
["Proton sayısı elementi belirler.", "Kütle numarası = proton + nötron.", "Aynı grup = benzer davranış."], [
  Q("What decides which element an atom is?|Bir atomun hangi element olduğunu ne belirler?", "The number of protons|Proton sayısı", ["The number of neutrons|Nötron sayısı", "Its temperature|Sıcaklığı", "Its color|Rengi"], "Proton sayısı = atom numarası.|The number of protons is the atomic number."),
  Q("Carbon-14 has 6 protons. How many neutrons?|Karbon-14'ün 6 protonu var. Kaç nötronu var?", "8", ["6", "14", "20"], "14 − 6 = 8.|14 − 6 = 8."),
  Q("Elements in the same group have the same number of…|Aynı gruptaki elementlerin neyi aynıdır?", "valence electrons|değerlik elektronu sayısı", ["neutrons|nötron sayısı", "isotopes|izotop sayısı", "total electrons|toplam elektron sayısı"], "Bu yüzden benzer tepkime verirler.|That is why they react in similar ways."),
  Q("An electron's charge is…|Elektronun yükü nedir?", "negative|negatif", ["positive|pozitif", "zero|sıfır", "changing|değişken"], "Proton pozitif, nötron yüksüzdür.|Protons are positive and neutrons are neutral.")]),
T("Kimyasal bağlar", 6, "Atomlar en dış kabuklarını doldurmak için elektron alır, verir ya da paylaşır. Bağ böyle oluşur.", [
  { tbl: [["Bağ", "Ne olur", "Örnek"], ["İyonik", "elektron alınır / verilir (metal + ametal)", "NaCl (sofra tuzu)"], ["Kovalent", "elektron paylaşılır (ametal + ametal)", "H₂O, CO₂"], ["Metalik", "ortak elektron 'denizi'", "bakır, altın"]] },
  { h: "Polarlık" },
  "Suda oksijen elektronları kendine çeker: oksijen tarafı biraz eksi, hidrojen tarafı biraz artı olur. Su **polar** bir moleküldür. Bu yüzden su molekülleri arasında **hidrojen bağları** kurulur; su bu sayede geç kaynar ve buzu suda yüzer.",
  { tip: "'Benzer benzeri çözer': polar su tuzu çözer, ama apolar yağı çözmez." },
  { ex: "Kahvede şeker çözünür, yağ üstte kalır. Neden?", a: "Şeker polar OH grupları taşır ve suyla bağ kurar. Kahve yağları apolardır, suyla karışmaz." },
], [["İyonik bağ", "Ionic bond"], ["Kovalent bağ", "Covalent bond"], ["Çözücü", "Solvent"], ["Hidrojen bağı", "Hydrogen bond"]],
["İyonik: elektron verilir. Kovalent: paylaşılır.", "Su polardır, hidrojen bağı kurar.", "Benzer benzeri çözer."], [
  Q("Table salt (NaCl) has which bond?|Sofra tuzunda (NaCl) hangi bağ vardır?", "Ionic|İyonik", ["Covalent|Kovalent", "Metallic|Metalik", "None|Hiçbiri"], "Sodyum bir elektron verir, klor alır.|Sodium gives an electron and chlorine takes it."),
  Q("In a covalent bond, electrons are…|Kovalent bağda elektronlar…", "shared|paylaşılır", ["destroyed|yok olur", "turned into protons|protona dönüşür", "moved to the nucleus|çekirdeğe gider"], "Su ve karbondioksit kovalent bağlıdır.|Water and carbon dioxide have covalent bonds."),
  Q("Why does ice float on water?|Buz neden suda yüzer?", "Hydrogen bonds make ice less dense|Hidrojen bağları buzu daha az yoğun yapar", ["Ice is hotter|Buz daha sıcaktır", "Ice has no atoms|Buzda atom yoktur", "Salt pushes it up|Tuz onu yukarı iter"], "Buzda moleküller daha açık bir düzende durur.|In ice the molecules sit in a more open pattern."),
  Q("Oil does not mix with water because oil is…|Yağ suyla karışmaz, çünkü yağ…", "nonpolar|apolardır", ["ionic|iyoniktir", "a metal|metaldir", "too heavy|çok ağırdır"], "Benzer benzeri çözer.|Like dissolves like.")]),
T("Tepkimeler ve mol", 7, "Bir tepkimede atomlar yok olmaz, yeniden dizilir. Mol ise atomları sayma birimidir.", [
  { h: "Denkleştirme" },
  { f: "2 H₂ + O₂ → 2 H₂O" },
  "Solda ve sağda her atomdan eşit sayıda olmalı (**kütlenin korunumu**). Formülün içindeki küçük sayılar değişmez, sadece baştaki **katsayılar** değişir.",
  { h: "Mol" },
  { ul: ["1 mol = 6,022 × 10²³ tane (**Avogadro sayısı**).", "Molar kütle: 1 molün gram olarak kütlesi. H₂O: 2×1 + 16 = **18 g/mol**."] },
  { f: "mol = kütle ÷ molar kütle" },
  { ex: "36 g su kaç moldür?", a: "36 ÷ 18 = **2 mol**." },
  { h: "Tepkime hızı" },
  "Sıcaklık, yüzey alanı, derişim ve **katalizör** hızı artırır. Kahveyi ince öğütünce daha hızlı demlenmesi yüzey alanındandır.",
], [["Tepkime", "Reaction"], ["Katsayı", "Coefficient"], ["Mol", "Mole"], ["Katalizör", "Catalyst"]],
["Atom sayısı iki tarafta eşit olur.", "mol = kütle ÷ molar kütle.", "Yüzey alanı ve sıcaklık tepkimeyi hızlandırır."], [
  Q("Which equation is balanced?|Hangi denklem denktir?", "2 H₂ + O₂ → 2 H₂O", ["H₂ + O₂ → H₂O", "2 H₂ + 2 O₂ → 2 H₂O", "H₂ + 2 O₂ → 2 H₂O"], "İki tarafta da 4 H ve 2 O var.|There are 4 H and 2 O on both sides."),
  Q("How many moles are in 54 g of water (18 g/mol)?|54 g su kaç moldür (18 g/mol)?", "3", ["2", "36", "972"], "54 ÷ 18 = 3.|54 ÷ 18 = 3."),
  Q("A catalyst…|Katalizör ne yapar?", "speeds up a reaction without being used up|tükenmeden tepkimeyi hızlandırır", ["stops every reaction|her tepkimeyi durdurur", "adds new atoms|yeni atom ekler", "cools the liquid|sıvıyı soğutur"], "Enzimler vücudun katalizörleridir.|Enzymes are the body's catalysts."),
  Q("Finely ground coffee extracts faster because of…|İnce öğütülmüş kahve neden daha hızlı demlenir?", "more surface area|yüzey alanı daha büyük olduğu için", ["fewer atoms|daha az atomu olduğu için", "lower temperature|daha soğuk olduğu için", "more protons|daha çok protonu olduğu için"], "Su daha çok yüzeye dokunur.|Water touches more surface.")]),
T("Asitler, bazlar ve pH", 6, "Limon, sabun, kahve, mide... Hepsini tek bir ölçekte karşılaştırabilirsin: pH.", [
  { ul: ["**Asit:** suya H⁺ verir. **Baz:** H⁺ alır ya da OH⁻ verir (Brønsted–Lowry / Arrhenius).", "**pH** 0–14: 7 nötr, altı asidik, üstü bazik.", "Ölçek **logaritmiktir**: pH 4, pH 5'ten **10 kat** daha asidiktir."] },
  { f: "pH = −log[H⁺]" },
  { tbl: [["Madde", "Yaklaşık pH"], ["Mide asidi", "1,5–2"], ["Limon suyu", "2"], ["Kahve", "5"], ["Saf su", "7"], ["Kan", "7,4"], ["Sabun", "9–10"], ["Çamaşır suyu", "12–13"]] },
  { h: "Nötrleşme" },
  "Asit + baz → tuz + su. Örnek: HCl + NaOH → NaCl + H₂O.",
  { tip: "Evde çamaşır suyunu **asla** tuz ruhu, sirke ya da amonyakla karıştırma: zehirli gaz çıkar." },
], [["Asit", "Acid"], ["Baz", "Base"], ["Nötrleşme", "Neutralization"], ["Derişim", "Concentration"]],
["pH 7'nin altı asit, üstü baz.", "Bir pH birimi = 10 kat fark.", "Çamaşır suyunu başka temizleyiciyle karıştırma."], [
  Q("Coffee has a pH of about 5. It is…|Kahvenin pH'ı yaklaşık 5'tir. Kahve…", "slightly acidic|hafif asidiktir", ["strongly basic|güçlü baziktir", "neutral|nötrdür", "a metal|metaldir"], "7'nin altı asidiktir.|Below 7 is acidic."),
  Q("pH 3 is how many times more acidic than pH 5?|pH 3, pH 5'ten kaç kat daha asidiktir?", "100", ["2", "10", "1000"], "İki birim fark: 10 × 10.|Two units apart: 10 × 10."),
  Q("Acid + base gives…|Asit + baz ne verir?", "salt and water|tuz ve su", ["only gas|sadece gaz", "pure metal|saf metal", "sugar|şeker"], "Buna nötrleşme denir.|This is called neutralization."),
  Q("Why should you never mix bleach with other cleaners?|Çamaşır suyu neden başka temizleyicilerle karıştırılmaz?", "It can release toxic gas|Zehirli gaz çıkabilir", ["It becomes too cold|Çok soğur", "It turns into salt water only|Sadece tuzlu suya döner", "It loses its color|Rengini kaybeder"], "Asitle klor gazı, amonyakla kloramin çıkar.|Acids release chlorine gas and ammonia releases chloramine.")]),
], { t: "OpenStax Chemistry 2e", url: OS("chemistry-2e") });

const AS = S("AS", "seviye-astronomi", "Astronomi", [
T("Güneş Sistemi ve gökyüzü", 6, "Dünya, sıradan bir yıldızın çevresinde dönen sekiz gezegenden biri.", [
  { ul: ["**Kayalık gezegenler:** Merkür, Venüs, Dünya, Mars.", "**Dev gezegenler:** Jüpiter, Satürn (gaz), Uranüs, Neptün (buz).", "**Cüce gezegenler:** Plüton, Ceres, Eris… Plüton 2006'da bu sınıfa alındı."] },
  { h: "Neden mevsim var?" },
  "Dünya'nın ekseni yaklaşık **23,5°** eğiktir. Yarım küremiz Güneş'e doğru eğildiğinde ışık daha dik gelir: yaz. Uzaklık değil, **eğiklik** önemli; Dünya Güneş'e ocak başında en yakındır.",
  { h: "Ay" },
  { ul: ["**Evreler:** Ay'ın aydınlık yüzünün ne kadarını gördüğümüze bağlıdır (yaklaşık 29,5 gün).", "**Güneş tutulması:** Ay, Güneş ile Dünya'nın arasında. **Ay tutulması:** Dünya, Güneş ile Ay'ın arasında."] },
  { ex: "Güneş ışığı bize kaç dakikada gelir?", a: "150 milyon km ÷ 300.000 km/s = 500 s ≈ **8 dakika 20 saniye**." },
], [["Yörünge", "Orbit"], ["Eksen eğikliği", "Axial tilt"], ["Tutulma", "Eclipse"], ["Evre", "Phase"]],
["Sekiz gezegen: dört kayalık, dört dev.", "Mevsimlerin nedeni eksen eğikliğidir.", "Güneş tutulmasında Ay ortadadır."], [
  Q("Why does Earth have seasons?|Dünya'da neden mevsimler olur?", "Its axis is tilted|Ekseni eğiktir", ["It gets closer to the Sun in summer|Yazın Güneş'e yaklaşır", "The Moon blocks light|Ay ışığı keser", "The Sun gets hotter|Güneş ısınır"], "Kuzey yarım küre kışın Güneş'e daha yakındır.|Earth is closest to the Sun in early January."),
  Q("In a solar eclipse, what is in the middle?|Güneş tutulmasında ortada ne vardır?", "The Moon|Ay", ["The Earth|Dünya", "The Sun|Güneş", "Venus|Venüs"], "Ay tutulmasında ortada Dünya vardır.|In a lunar eclipse the Earth is in the middle."),
  Q("Which planet is a gas giant?|Hangi gezegen bir gaz devidir?", "Jupiter|Jüpiter", ["Mars|Mars", "Venus|Venüs", "Mercury|Merkür"], "Güneş Sistemi'nin en büyük gezegenidir.|It is the largest planet in the Solar System."),
  Q("Sunlight reaches Earth in about…|Güneş ışığı Dünya'ya yaklaşık ne kadar sürede gelir?", "8 minutes|8 dakika", ["1 second|1 saniye", "24 hours|24 saat", "1 year|1 yıl"], "Güneş'i hep 8 dakika önceki hâliyle görürüz.|We always see the Sun as it was 8 minutes ago.")]),
T("Yıldızların yaşamı", 6, "Yıldızlar doğar, yaşar, ölür. Vücudundaki demir ve oksijen bir zamanlar bir yıldızın içindeydi.", [
  { h: "Yıldız nasıl parlar?" },
  "Çekirdekte hidrojen birleşip helyuma dönüşür: **çekirdek kaynaşması (füzyon)**. İçeri çeken kütleçekim ile dışarı iten basınç dengedeyken yıldız kararlıdır (**ana kol**). Güneş yaklaşık 4,6 milyar yaşında, ömrünün ortasında.",
  { h: "Son, kütleye bağlıdır" },
  { tbl: [["Kütle", "Yol"], ["Güneş gibi", "kırmızı dev → gezegenimsi bulutsu → **beyaz cüce**"], ["Büyük (yaklaşık 8 Güneş üstü)", "süperdev → **süpernova** → nötron yıldızı"], ["Çok büyük", "süpernova → **kara delik**"]] },
  { h: "Renk = sıcaklık" },
  "Mavi yıldızlar en sıcak, kırmızılar en soğuktur. Musluktaki renklerin tersi.",
], [["Kaynaşma", "Fusion"], ["Beyaz cüce", "White dwarf"], ["Kara delik", "Black hole"], ["Bulutsu", "Nebula"]],
["Yıldızı kaynaşma parlatır.", "Güneş beyaz cüce olarak bitecek.", "Mavi yıldız kırmızıdan sıcaktır."], [
  Q("Stars shine because of…|Yıldızlar neden parlar?", "nuclear fusion|çekirdek kaynaşması yüzünden", ["burning wood|odun yanması yüzünden", "reflected moonlight|yansıyan ay ışığı yüzünden", "electric wires|elektrik telleri yüzünden"], "Hidrojen helyuma dönüşür.|Hydrogen turns into helium."),
  Q("What will the Sun become at the end?|Güneş sonunda ne olacak?", "A white dwarf|Beyaz cüce", ["A black hole|Kara delik", "A neutron star|Nötron yıldızı", "A planet|Gezegen"], "Kara delik olmak için kütlesi çok az.|It has far too little mass to become a black hole."),
  Q("Which star is the hottest?|Hangi yıldız en sıcaktır?", "A blue star|Mavi yıldız", ["A red star|Kırmızı yıldız", "An orange star|Turuncu yıldız", "A yellow star|Sarı yıldız"], "Renk yüzey sıcaklığını gösterir.|Color shows the surface temperature."),
  Q("A supernova is…|Süpernova nedir?", "the explosion of a massive star|büyük kütleli bir yıldızın patlaması", ["a small planet|küçük bir gezegen", "a type of telescope|bir teleskop türü", "a comet's tail|kuyruklu yıldızın kuyruğu"], "Demirden ağır elementlerin bir kısmı bu gibi olaylarda oluşur.|Some elements heavier than iron form in events like this.")]),
T("Galaksiler ve Büyük Patlama", 7, "Evren 13,8 milyar yıl önce sıcak ve yoğun bir hâlden genişlemeye başladı ve hâlâ genişliyor.", [
  { ul: ["**Işık yılı** zaman değil, **uzaklıktır**: ışığın bir yılda aldığı yol (yaklaşık 9,5 trilyon km).", "**Samanyolu:** 100 milyardan fazla yıldızlı bir çubuklu sarmal galaksi. Merkezinde **Sagittarius A** adlı dev kara delik var.", "**Andromeda:** en yakın büyük galaksi, yaklaşık 2,5 milyon ışık yılı."] },
  { h: "Büyük Patlama'nın kanıtları" },
  { ul: ["**Kırmızıya kayma:** uzak galaksilerin ışığı kırmızıya kayar; uzaklaşıyorlar (**Hubble**).", "**Kozmik mikrodalga arka plan:** ilk ışığın bugünkü soluk kalıntısı.", "Evrendeki hidrojen ve helyum oranı hesapla uyuşur."] },
  { h: "Bilmediklerimiz" },
  "Bildiğimiz madde evrenin yalnızca yaklaşık **%5**'i. Yaklaşık %27'si **karanlık madde**, %68'i **karanlık enerji**.",
], [["Işık yılı", "Light-year"], ["Kırmızıya kayma", "Redshift"], ["Karanlık madde", "Dark matter"], ["Büyük Patlama", "Big Bang"]],
["Işık yılı uzaklık birimidir.", "Uzak galaksiler uzaklaşıyor: evren genişliyor.", "Sıradan madde yalnızca yaklaşık %5."], [
  Q("A light-year measures…|Işık yılı neyi ölçer?", "distance|uzaklığı", ["time|zamanı", "brightness|parlaklığı", "mass|kütleyi"], "Işığın bir yılda aldığı yoldur.|It is how far light travels in a year."),
  Q("The light of distant galaxies is redshifted. This means…|Uzak galaksilerin ışığı kırmızıya kayar. Bu ne demektir?", "they are moving away from us|bizden uzaklaşıyorlar", ["they are made of iron|demirden yapılmışlar", "they are cold|soğuklar", "they are coming closer|yaklaşıyorlar"], "Evrenin genişlediğinin ana kanıtıdır.|It is the main evidence for the expanding universe."),
  Q("How old is the universe?|Evren kaç yaşında?", "About 13.8 billion years|Yaklaşık 13,8 milyar yıl", ["About 4.6 billion years|Yaklaşık 4,6 milyar yıl", "About 6,000 years|Yaklaşık 6.000 yıl", "About 1 trillion years|Yaklaşık 1 trilyon yıl"], "4,6 milyar, Güneş Sistemi'nin yaşıdır.|4.6 billion years is the age of the Solar System."),
  Q("Ordinary matter is about what share of the universe?|Sıradan madde evrenin yaklaşık ne kadarıdır?", "5%", ["95%", "50%", "27%"], "Gerisi karanlık madde ve karanlık enerji.|The rest is dark matter and dark energy.")]),
], { t: "OpenStax Astronomy 2e", url: OS("astronomy-2e") });

const CO = S("CO", "seviye-cografya", "Coğrafya", [
T("Harita, konum ve iklim", 6, "Coğrafya iki soru sorar: **nerede** ve **neden orada**?", [
  { h: "Koordinatlar" },
  { ul: ["**Enlem:** ekvatorun kuzeyi / güneyi (0–90°). İklimi en çok bu etkiler.", "**Boylam:** Greenwich'in doğusu / batısı (0–180°). Saati bu belirler: 360° ÷ 24 = saatte **15°**."] },
  { h: "Harita her zaman biraz yalan söyler" },
  "Küre düz kâğıda bozulmadan açılamaz. **Mercator** haritası yönleri korur ama kutuplara yakın yerleri büyütür: Grönland Afrika kadar görünür, oysa Afrika yaklaşık **14 kat** büyüktür.",
  { h: "İklim" },
  { ul: ["**Hava durumu** bugün, **iklim** en az 30 yılın ortalamasıdır.", "Etkenler: enlem, yükseklik, denize uzaklık, okyanus akıntıları, dağlar.", "**Yağmur gölgesi:** dağın rüzgâr alan yüzü yağışlı, arkası kuraktır."] },
  { ex: "Los Angeles ile İstanbul arasında yaklaşık kaç saat fark var?", a: "Boylamlar yaklaşık 118° B ve 29° D: 147° ÷ 15 ≈ 10. Uygulamada kışın **11 saat**, çünkü Türkiye yıl boyu UTC+3 kullanır." },
], [["Enlem", "Latitude"], ["Boylam", "Longitude"], ["Ölçek", "Scale"], ["İklim", "Climate"]],
["Enlem iklimi, boylam saati etkiler.", "Her düz harita bir şeyi bozar.", "İklim = uzun yılların ortalaması."], [
  Q("Which one affects climate the most?|İklimi en çok hangisi etkiler?", "Latitude|Enlem", ["Longitude|Boylam", "Time zone|Saat dilimi", "The country's name|Ülkenin adı"], "Ekvatora yakınlık güneş açısını belirler.|Distance from the equator sets the angle of sunlight."),
  Q("How many degrees of longitude make one hour?|Kaç derece boylam bir saat eder?", "15", ["10", "24", "60"], "360 ÷ 24 = 15.|360 ÷ 24 = 15."),
  Q("On a Mercator map, Greenland looks too…|Mercator haritasında Grönland nasıl görünür?", "big|olduğundan büyük", ["small|olduğundan küçük", "warm|olduğundan sıcak", "far south|çok güneyde"], "Afrika aslında yaklaşık 14 kat büyüktür.|Africa is really about 14 times larger."),
  Q("A rain shadow is…|Yağmur gölgesi nedir?", "a dry area behind a mountain|dağın arkasındaki kurak alan", ["a cloud over the sea|denizin üstündeki bulut", "a flooded river|taşmış bir nehir", "a night storm|bir gece fırtınası"], "Hava dağı aşarken yağışını bırakır.|Air drops its rain while climbing the mountain.")]),
T("Nüfus, şehir ve göç", 6, "Dünyada 8 milyardan fazla insan var ve yarısından fazlası şehirlerde yaşıyor.", [
  { h: "Demografik dönüşüm" },
  "Ülkeler geliştikçe önce **ölüm hızı** düşer, nüfus hızla artar; sonra **doğum hızı** da düşer ve nüfus durulur, hatta yaşlanır (Japonya, İtalya). Nüfusun kendini yenilemesi için kadın başına yaklaşık **2,1** çocuk gerekir.",
  { h: "Göç: itme ve çekme" },
  { ul: ["**İten:** savaş, işsizlik, kuraklık, baskı.", "**Çeken:** iş, eğitim, güvenlik, aile.", "**Göçmen** kendi kararıyla taşınır; **mülteci** zulüm ya da savaştan kaçar ve uluslararası hukukla korunur."] },
  { h: "Şehirleşme" },
  "10 milyonu aşan şehirlere **megakent** denir (Tokyo, Delhi, İstanbul). Sorunlar: konut, ulaşım, ısı adası.",
], [["Nüfus yoğunluğu", "Population density"], ["Göç", "Migration"], ["Mülteci", "Refugee"], ["Şehirleşme", "Urbanization"]],
["Önce ölüm, sonra doğum hızı düşer.", "Yenilenme düzeyi yaklaşık 2,1.", "Mülteci ile göçmen aynı şey değildir."], [
  Q("The replacement fertility level is about…|Nüfusun yenilenme düzeyi yaklaşık kaç çocuktur?", "2.1|2,1", ["1.0|1,0", "3.5|3,5", "5.0|5,0"], "Altında kalan ülkeler göç almazsa zamanla küçülür.|Countries below it shrink over time without immigration."),
  Q("Which is a pull factor?|Hangisi çekici bir etkendir?", "Better jobs|Daha iyi iş", ["War|Savaş", "Drought|Kuraklık", "Persecution|Zulüm"], "Diğerleri iten etkenlerdir.|The others are push factors."),
  Q("A refugee is someone who…|Mülteci kimdir?", "flees persecution or war|zulüm ya da savaştan kaçan kişi", ["travels for a holiday|tatile giden kişi", "moves for a better salary|daha iyi maaş için taşınan kişi", "studies abroad|yurt dışında okuyan kişi"], "1951 Mülteci Sözleşmesi tanımlar.|The 1951 Refugee Convention defines it."),
  Q("A megacity has more than…|Megakentin nüfusu kaçtan fazladır?", "10 million people|10 milyon", ["100,000 people|100.000", "1 million people|1 milyon", "1 billion people|1 milyar"], "İstanbul da bir megakenttir.|Istanbul is a megacity too.")]),
T("Kahvenin coğrafyası ve küresel ticaret", 6, "Bir fincan kahve, dünya coğrafyasının küçük bir özetidir.", [
  { h: "Kahve kuşağı" },
  "Kahve, Yengeç ve Oğlak dönenceleri arasında (yaklaşık 25° K – 30° G) yetişir. **Arabica** yüksek ve serin yerleri (kabaca 1.000–2.000 m), **Robusta** alçak ve sıcak yerleri sever.",
  { tbl: [["Ülke", "Bilinen yanı"], ["Brezilya", "en büyük üretici"], ["Vietnam", "ikinci; ağırlıkla Robusta"], ["Kolombiya", "yıkanmış Arabica"], ["Etiyopya", "Arabica'nın anavatanı"]] },
  { h: "Küreselleşme" },
  { ul: ["**Tedarik zinciri:** çiftçi → işleme → ihracatçı → kavurucu → kafe.", "Fincana ödediğin paranın çoğu taşıma, kavurma, kira ve işçiliktir; çiftçiye küçük bir pay kalır.", "**Fair Trade** ve doğrudan ticaret bu payı artırmayı amaçlar."] },
  { h: "İklim değişikliği" },
  "Arabica sıcaklığa duyarlıdır. Araştırmalar, uygun arazinin yüzyıl ortasına kadar belirgin biçimde azalabileceğini söylüyor; çiftçiler daha yükseğe çıkıyor ya da dayanıklı türler deniyor.",
], [["Dönence", "Tropic"], ["Tedarik zinciri", "Supply chain"], ["Küreselleşme", "Globalization"], ["Rakım", "Altitude"]],
["Kahve dönenceler arasında yetişir.", "Arabica yüksek ve serin, Robusta alçak ve sıcak.", "En büyük üretici Brezilya, anavatan Etiyopya."], [
  Q("Coffee grows mainly…|Kahve çoğunlukla nerede yetişir?", "between the tropics|dönenceler arasında", ["near the North Pole|Kuzey Kutbu'na yakın", "only in Italy|sadece İtalya'da", "in deserts|çöllerde"], "Buna kahve kuşağı denir.|This is called the coffee belt."),
  Q("Which country produces the most coffee?|En çok kahveyi hangi ülke üretir?", "Brazil|Brezilya", ["Italy|İtalya", "Turkey|Türkiye", "Ethiopia|Etiyopya"], "Uzun süredir birinci, Vietnam ikinci.|It has long been first, with Vietnam second."),
  Q("Arabica was first found in…|Arabica'nın anavatanı neresidir?", "Ethiopia|Etiyopya", ["Brazil|Brezilya", "Indonesia|Endonezya", "Spain|İspanya"], "Oradan Yemen'e, sonra dünyaya yayıldı.|From there it went to Yemen and then the world."),
  Q("Compared with Robusta, Arabica likes…|Robusta'ya göre Arabica nereyi sever?", "higher and cooler places|daha yüksek ve serin yerleri", ["lower and hotter places|daha alçak ve sıcak yerleri", "salty soil|tuzlu toprağı", "deep shade indoors|kapalı gölgeyi"], "Yüksekte çekirdek yavaş olgunlaşır, tat yoğunlaşır.|At altitude the bean ripens slowly and builds flavor.")]),
], { t: "OpenStax Introduction to Sociology 3e, nüfus ve şehirleşme bölümü", url: OS("introduction-sociology-3e") });

const BL = S("BL", "seviye-bilgisayar", "Bilgisayar bilimi", [
T("Bilgisayar nasıl düşünür?", 6, "Bilgisayar çok hızlı ama çok basit bir şeydir: yalnızca 0 ve 1'i bilir.", [
  { h: "İkili sistem" },
  "Her basamak 2'nin bir kuvvetidir. **Bit** tek bir 0 ya da 1, **bayt** 8 bittir (256 farklı değer).",
  { f: "1011₂ = 8 + 0 + 2 + 1 = 11" },
  { h: "Parçalar" },
  { ul: ["**CPU (işlemci):** komutları yapar.", "**RAM:** çalışma masası; hızlı, elektrik kesilince silinir.", "**Depolama (SSD):** dolap; yavaş ama kalıcı.", "**İşletim sistemi:** hepsini yöneten müdür (Windows, macOS, Linux, Android)."] },
  { h: "Algoritma" },
  "Bir işi yapmanın adım adım, açık ve biten tarifidir. Kahve tarifi de bir algoritmadır.",
  { ex: "RAM dolunca bilgisayar neden yavaşlar?", a: "Masada yer kalmayınca verileri dolaba (depolamaya) taşıyıp geri getirmek zorunda kalır; dolap çok daha yavaştır." },
], [["Bit / bayt", "Bit / byte"], ["İşlemci", "Processor (CPU)"], ["Bellek", "Memory (RAM)"], ["Algoritma", "Algorithm"]],
["1 bayt = 8 bit.", "RAM geçici, SSD kalıcı.", "Algoritma: adım adım tarif."], [
  Q("What is 101 in binary?|İkili 101 kaçtır?", "5", ["3", "101", "6"], "4 + 0 + 1 = 5.|4 + 0 + 1 = 5."),
  Q("What happens to RAM when power is off?|Elektrik kesilince RAM'e ne olur?", "It is erased|Silinir", ["It is saved forever|Sonsuza dek saklanır", "It becomes an SSD|SSD olur", "It gets bigger|Büyür"], "Bu yüzden kaydetmek gerekir.|That is why you need to save."),
  Q("One byte equals…|Bir bayt kaça eşittir?", "8 bits|8 bit", ["2 bits|2 bit", "10 bits|10 bit", "1000 bits|1000 bit"], "2⁸ = 256 farklı değer.|2⁸ = 256 different values."),
  Q("An algorithm is…|Algoritma nedir?", "a clear step-by-step method|açık, adım adım bir yöntem", ["a computer brand|bir bilgisayar markası", "a type of screen|bir ekran türü", "a virus|bir virüs"], "Yemek tarifi gibi.|Like a recipe.")]),
T("Programlamanın temelleri", 8, "Bütün diller aynı birkaç fikri kullanır: değişken, koşul, döngü, fonksiyon. Örnekler Python ile.", [
  { h: "Değişken ve tür" },
  { code: "price = 4.5      # sayı\nname = \"latte\"   # yazı\nready = True     # doğru / yanlış" },
  { h: "Koşul" },
  { code: "if price > 5:\n    print(\"pahalı\")\nelse:\n    print(\"uygun\")" },
  { h: "Döngü ve liste" },
  { code: "menu = [\"latte\", \"mocha\", \"matcha\"]\nfor drink in menu:\n    print(drink)" },
  "Listede sayma **0'dan** başlar: `menu[0]` 'latte'dir.",
  { h: "Fonksiyon" },
  { code: "def total(price, count):\n    return price * count" },
  { ex: "`total(4, 3)` ne verir?", a: "4 × 3 = **12**." },
  { tip: "Hata mesajı düşman değildir: son satırını oku, çoğu zaman sorunu ve satır numarasını söyler." },
], [["Değişken", "Variable"], ["Koşul", "Condition"], ["Döngü", "Loop"], ["Fonksiyon", "Function"]],
["= atar, == karşılaştırır.", "Listeler 0'dan başlar.", "Fonksiyon girdi alır, sonuç döndürür."], [
  Q("menu = [\"latte\", \"mocha\", \"matcha\"]. What is menu[1]?|menu[1] nedir?", "mocha", ["latte", "matcha", "an error|bir hata"], "Sayma 0'dan başlar.|Counting starts at 0."),
  Q("Which one compares two values in Python?|Python'da iki değeri hangisi karşılaştırır?", "==", ["=", "=>", "::"], "= atama yapar.|A single = assigns a value."),
  Q("What does a loop do?|Döngü ne yapar?", "Repeats steps|Adımları tekrarlar", ["Deletes files|Dosya siler", "Draws a circle only|Sadece daire çizer", "Stops the computer|Bilgisayarı kapatır"], "for ve while iki ana türüdür.|for and while are the two main kinds."),
  Q("def f(x): return x * 2 + 1. What is f(3)?|f(3) kaçtır?", "7", ["6", "8", "9"], "3 × 2 + 1 = 7.|3 × 2 + 1 = 7.")]),
T("Veri yapıları ve hız", 7, "Aynı işi yapan iki programdan biri saniyede, diğeri yıllarca sürebilir. Fark algoritmadadır.", [
  { h: "Veri yapıları" },
  { ul: ["**Dizi / liste:** sıralı kutular.", "**Yığın (stack):** son giren ilk çıkar (geri al düğmesi).", "**Kuyruk (queue):** ilk giren ilk çıkar (kafe sırası).", "**Sözlük / hash tablosu:** anahtarla anında bulma.", "**Ağaç, çizge:** klasörler, haritalar, sosyal ağlar."] },
  { h: "Büyük O" },
  { tbl: [["Gösterim", "Anlamı", "Örnek"], ["O(1)", "hep aynı", "sözlükten bulma"], ["O(log n)", "her adımda yarıya iner", "ikili arama"], ["O(n)", "hepsine bakar", "sırayla arama"], ["O(n²)", "her çifti karşılaştırır", "basit sıralama"]] },
  { ex: "1.000.000 sıralı isimde ikili arama en fazla kaç adım sürer?", a: "2²⁰ ≈ 1 milyon, yani yaklaşık **20 adım**. Sırayla arama 1 milyon adım sürebilir." },
], [["Yığın", "Stack"], ["Kuyruk", "Queue"], ["İkili arama", "Binary search"], ["Karmaşıklık", "Complexity"]],
["Yığın: son giren ilk çıkar. Kuyruk: ilk giren ilk çıkar.", "İkili arama sıralı veri ister.", "O(log n), O(n)'den çok daha hızlıdır."], [
  Q("A line of customers works like a…|Müşteri sırası hangi yapı gibi çalışır?", "queue|kuyruk", ["stack|yığın", "tree|ağaç", "hash table|hash tablosu"], "İlk gelen ilk alır.|First come, first served."),
  Q("Binary search needs the data to be…|İkili arama için veri nasıl olmalı?", "sorted|sıralı", ["random|rastgele", "encrypted|şifreli", "very small|çok küçük"], "Her adımda yarısını eler.|Each step removes half."),
  Q("Which grows the slowest?|Hangisi en yavaş büyür?", "O(log n)", ["O(n)", "O(n²)", "O(2ⁿ)"], "Veri iki katına çıkınca sadece bir adım artar.|When the data doubles, it adds only one step."),
  Q("The 'undo' button is a good example of a…|'Geri al' düğmesi hangi yapıya örnektir?", "stack|yığın", ["queue|kuyruk", "graph|çizge", "database|veritabanı"], "En son yapılan ilk geri alınır.|The last action is undone first.")]),
T("İnternet, güvenlik ve yapay zekâ", 7, "Bir siteyi açtığında saniyeden kısa sürede birçok bilgisayar konuşur.", [
  { h: "Bir site nasıl açılır?" },
  { ol: 1, ul: ["Tarayıcı **DNS**'e adresin IP numarasını sorar.", "Sunucuya **HTTPS** ile şifreli bağlanır.", "Sunucu **HTML** (yapı), **CSS** (görünüm) ve **JavaScript** (davranış) yollar.", "Tarayıcı bunları ekrana çizer."] },
  { h: "Güvenlik" },
  { ul: ["Her hesaba **farklı, uzun** parola; bir parola yöneticisi kullan.", "**İki aşamalı doğrulama** aç.", "**Oltalama (phishing):** acele ettiren, link tıklatmaya çalışan sahte mesaj. Adresi kontrol et."] },
  { h: "Yapay zekâ" },
  "**Makine öğrenmesi** kuralları elle yazmak yerine örneklerden öğrenir. Büyük dil modelleri metindeki örüntülerden sıradaki parçayı tahmin ederek yazar; bu yüzden akıcı ama **yanlış** şeyler de söyleyebilir. Önemli bilgiyi kaynaktan doğrula. Veri önyargılıysa sonuç da önyargılı olur.",
], [["Sunucu", "Server"], ["Şifreleme", "Encryption"], ["Oltalama", "Phishing"], ["Makine öğrenmesi", "Machine learning"]],
["DNS adı numaraya çevirir.", "HTML yapı, CSS görünüm, JS davranış.", "Yapay zekânın akıcı olması doğru olması demek değildir."], [
  Q("What does DNS do?|DNS ne yapar?", "Turns a site name into an IP address|Site adını IP adresine çevirir", ["Blocks all ads|Bütün reklamları engeller", "Stores your photos|Fotoğraflarını saklar", "Charges the battery|Pili şarj eder"], "İnternetin telefon rehberi gibi.|It is like the phone book of the internet."),
  Q("Which one styles a web page?|Bir web sayfasının görünümünü hangisi belirler?", "CSS", ["HTML", "DNS", "SQL"], "HTML yapıyı verir.|HTML gives the structure."),
  Q("A message says 'Your account closes in 1 hour, click here'. It is probably…|'Hesabın 1 saat içinde kapanacak, tıkla' mesajı büyük olasılıkla nedir?", "phishing|oltalama", ["a software update|yazılım güncellemesi", "a DNS record|DNS kaydı", "an algorithm|algoritma"], "Acele ettirmek klasik bir işarettir.|Creating urgency is a classic sign."),
  Q("Machine learning mainly learns from…|Makine öğrenmesi asıl neyden öğrenir?", "examples (data)|örneklerden (veriden)", ["the weather|havadan", "screen size|ekran boyutundan", "the keyboard|klavyeden"], "Bu yüzden verinin kalitesi önemlidir.|That is why data quality matters.")]),
], { t: "OpenStax Introduction to Computer Science", url: OS("introduction-computer-science") });

const ST = S("ST", "seviye-istatistik", "İstatistik", [
T("Veriyi özetlemek", 6, "Yüzlerce sayıyı birkaç sayıyla anlatmak: istatistiğin ilk işi.", [
  { h: "Merkez" },
  { ul: ["**Ortalama:** topla, sayıya böl. Uç değerlerden çok etkilenir.", "**Ortanca (medyan):** sıraya diz, ortadaki. Uç değerlere dayanıklı.", "**Mod:** en sık görülen."] },
  { ex: "Beş günün satışları: 40, 42, 45, 43, 200. Hangisi 'tipik günü' daha iyi anlatır?", a: "Ortalama 74, medyan **43**. 200 bir uç değer; medyan daha dürüst." },
  { h: "Yayılım" },
  { ul: ["**Aralık:** en büyük − en küçük.", "**Standart sapma:** değerlerin ortalamadan tipik uzaklığı.", "**Çeyrekler açıklığı (IQR):** ortadaki %50'nin genişliği."] },
  { h: "Normal dağılım" },
  "Çan eğrisinde değerlerin yaklaşık **%68**'i ortalamanın 1, **%95**'i 2, **%99,7**'si 3 standart sapma içindedir.",
], [["Ortalama", "Mean"], ["Ortanca", "Median"], ["Standart sapma", "Standard deviation"], ["Uç değer", "Outlier"]],
["Uç değer varsa medyana bak.", "Standart sapma yayılımı ölçer.", "68–95–99,7 kuralı."], [
  Q("Sales: 10, 12, 11, 13, 100. Which describes a typical day best?|Satışlar: 10, 12, 11, 13, 100. Tipik günü en iyi hangisi anlatır?", "The median (12)|Medyan (12)", ["The mean (29.2)|Ortalama (29,2)", "The maximum (100)|En büyük (100)", "The sum (146)|Toplam (146)"], "100 uç değerdir ve ortalamayı çeker.|100 is an outlier and pulls the mean up."),
  Q("The median of 3, 8, 5 is…|3, 8, 5 sayılarının medyanı kaçtır?", "5", ["8", "5.33|5,33", "3"], "Önce sırala: 3, 5, 8.|Sort first: 3, 5, 8."),
  Q("A larger standard deviation means the data is…|Standart sapma büyükse veri nasıldır?", "more spread out|daha yayılmış", ["more correct|daha doğru", "smaller|daha küçük", "sorted|sıralı"], "Küçükse değerler ortalamaya yakındır.|If it is small, values sit near the mean."),
  Q("In a normal distribution, about 95% of values are within…|Normal dağılımda değerlerin yaklaşık %95'i kaç standart sapma içindedir?", "2 standard deviations|2 standart sapma", ["1 standard deviation|1 standart sapma", "5 standard deviations|5 standart sapma", "half a standard deviation|yarım standart sapma"], "1 için %68, 3 için %99,7.|68% for 1 and 99.7% for 3.")]),
T("Olasılık", 6, "Olasılık 0 (imkânsız) ile 1 (kesin) arasındadır.", [
  { f: "P(A) = istenen sonuç ÷ bütün sonuçlar" },
  { ul: ["**Değil:** P(A değil) = 1 − P(A).", "**Ve (bağımsız olaylar):** çarp. İki kez yazı: ½ × ½ = ¼.", "**Veya (birlikte olamayan olaylar):** topla. Zarda 1 veya 2: 1/6 + 1/6 = 1/3."] },
  { h: "Kumarbaz yanılgısı" },
  "Beş kez tura geldi diye yazı 'sırası gelmiş' olmaz. Paranın hafızası yoktur: her atış yine ½.",
  { h: "Koşullu olasılık" },
  { ex: "Bir hastalık 1000 kişiden 1'inde var. Test hastaları hep buluyor, ama sağlıklıların %5'ine de yanlışlıkla 'pozitif' diyor. Pozitif çıkan birinin gerçekten hasta olma olasılığı?", a: "1000 kişide 1 gerçek pozitif, yaklaşık 50 yanlış pozitif. 1 ÷ 51 ≈ **%2**. Nadir olaylarda yanlış alarm çoktur." },
  { h: "Beklenen değer" },
  "Her sonucu olasılığıyla çarpıp topla. Piyango biletinin beklenen değeri neredeyse her zaman fiyatından düşüktür.",
], [["Olasılık", "Probability"], ["Bağımsız olay", "Independent event"], ["Koşullu olasılık", "Conditional probability"], ["Beklenen değer", "Expected value"]],
["Bağımsız 've' → çarp.", "Paranın hafızası yoktur.", "Nadir durumlarda pozitif test yanıltabilir."], [
  Q("Probability of two heads in two coin flips?|İki atışta iki tura gelme olasılığı?", "1/4", ["1/2", "1/3", "1"], "½ × ½.|½ × ½."),
  Q("A coin shows heads five times. The next flip is heads with probability…|Para beş kez tura geldi. Sıradaki atışta tura olasılığı?", "1/2", ["1/6", "almost 0|neredeyse 0", "almost 1|neredeyse 1"], "Atışlar bağımsızdır.|The flips are independent."),
  Q("P(rain) = 0.3. P(no rain) = ?|P(yağmur) = 0,3. P(yağmur yok) = ?", "0.7|0,7", ["0.3|0,3", "1.3|1,3", "0.09|0,09"], "1 − 0,3.|1 − 0.3."),
  Q("A game: win $10 with probability 1/5, else nothing. Expected value?|1/5 olasılıkla 10 $ kazanılan bir oyunun beklenen değeri?", "$2|2 $", ["$10|10 $", "$5|5 $", "$0.20|0,20 $"], "10 × 1/5 = 2.|10 × 1/5 = 2.")]),
T("Örneklem, anlamlılık ve yalan söyleyen grafikler", 7, "Haberlerdeki 'araştırmaya göre' cümlesini okuyabilmek için üç fikir yeter.", [
  { h: "Örneklem" },
  "**Popülasyon** merak ettiğin herkes, **örneklem** ölçtüğün kişilerdir. Örneklem **rastgele** değilse büyük olması kurtarmaz. Sadece kafene gelenlere sorup 'şehir kahveyi seviyor' diyemezsin.",
  { h: "Korelasyon neden değildir" },
  { ex: "Dondurma satışı ile boğulma vakaları birlikte artıyor. Dondurma boğar mı?", a: "Hayır: ikisini de artıran **sıcak hava** (karıştırıcı değişken). Nedeni göstermek için **rastgele kontrollü deney** gerekir." },
  { h: "p-değeri" },
  "'Gerçekte hiç fark olmasaydı, bu kadar ya da daha büyük bir fark görme olasılığımız neydi?' p < 0,05 genelde 'istatistiksel olarak anlamlı' sayılır. Ama anlamlı ≠ **önemli**, ve p-değeri hipotezin doğru olma olasılığı değildir.",
  { h: "Grafikte bakılacaklar" },
  { ul: ["Eksen sıfırdan mı başlıyor?", "Yüzde mi, sayı mı? '%100 arttı' 1'den 2'ye çıkmak olabilir.", "Hangi dönem seçilmiş?"] },
], [["Örneklem", "Sample"], ["Yanlılık", "Bias"], ["Korelasyon", "Correlation"], ["Güven aralığı", "Confidence interval"]],
["Rastgelelik, büyüklükten önemlidir.", "Korelasyon neden göstermez.", "p-değeri hipotezin doğruluk olasılığı değildir."], [
  Q("Ice cream sales and drownings rise together. The best explanation?|Dondurma satışı ve boğulmalar birlikte artıyor. En iyi açıklama?", "Hot weather raises both|Sıcak hava ikisini de artırır", ["Ice cream causes drowning|Dondurma boğulmaya yol açar", "Drowning sells ice cream|Boğulmalar dondurma sattırır", "It is a law of nature|Bu bir doğa yasasıdır"], "Buna karıştırıcı değişken denir.|This is called a confounding variable."),
  Q("The best sample is…|En iyi örneklem hangisidir?", "random|rastgele seçilen", ["only your friends|sadece arkadaşların", "people who answered online first|internette ilk cevap verenler", "only happy customers|sadece mutlu müşteriler"], "Rastgelelik yanlılığı azaltır.|Randomness reduces bias."),
  Q("p < 0.05 means that, if there were no real effect…|p < 0,05 şu demektir: gerçek bir etki olmasaydı…", "such a result would be rare|böyle bir sonuç nadir görülürdü", ["the result is important|sonuç önemlidir", "the theory is 95% true|teori %95 doğrudur", "the sample was too small|örneklem çok küçüktü"], "Önem ile anlamlılık farklı şeylerdir.|Significance is not the same as importance."),
  Q("A bar chart starts at 95 instead of 0. This…|Bir çubuk grafik 0 yerine 95'ten başlıyor. Bu ne yapar?", "makes small differences look big|küçük farkları büyük gösterir", ["makes the data false|veriyi yanlış yapar", "is always required|her zaman zorunludur", "hides all differences|bütün farkları gizler"], "Eksene her zaman bak.|Always check the axis.")]),
], { t: "OpenStax Introductory Statistics 2e", url: OS("introductory-statistics-2e") });

export default [KM, AS, CO, BL, ST];
