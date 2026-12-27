/* Sanat ve yaşam: sanat tarihi, müzik, dünya edebiyatı, kahve ve baristalık, sağlık ve ilk yardım. */
import { S, T, Q } from "./make.js";
const W = p => "https://en.wikipedia.org/wiki/" + p;

const SA = S("SA", "seviye-sanat", "Sanat tarihi", [
T("Bir esere nasıl bakılır?", 6, "Sanat tarihi 'güzel mi?' yerine 'ne görüyorum, neden böyle yapılmış?' diye sorar.", [
  { h: "Dört adım" },
  { ol: 1, ul: ["**Betimle:** ne var? (kişiler, nesneler)", "**Çözümle:** nasıl düzenlenmiş? (çizgi, ışık, renk, denge)", "**Yorumla:** ne anlatıyor olabilir? (simgeler, dönem)", "**Değerlendir:** işe yarıyor mu, neden?"] },
  { h: "Görsel dil" },
  { ul: ["**Kompozisyon:** gözün nereye gittiği.", "**Perspektif:** düz yüzeyde derinlik; çizgiler **kaçış noktasında** buluşur.", "**Chiaroscuro:** güçlü ışık-gölge (Caravaggio). **Sfumato:** yumuşak, dumanlı geçiş (Leonardo).", "**Tamamlayıcı renkler** (mavi-turuncu, kırmızı-yeşil) yan yana gelince birbirini parlatır."] },
  { tip: "Karanlık fantezi estetiği çok şeyi chiaroscuro'dan alır: tek bir sıcak ışık, geri kalanı gölge." },
], [["Kompozisyon", "Composition"], ["Perspektif", "Perspective"], ["Işık-gölge", "Chiaroscuro"], ["Kaçış noktası", "Vanishing point"]],
["Önce betimle, sonra yorumla.", "Perspektifte çizgiler kaçış noktasında buluşur.", "Chiaroscuro = sert ışık-gölge."], [
  Q("Chiaroscuro means strong…|Chiaroscuro ne demektir?", "contrast of light and dark|güçlü ışık-gölge karşıtlığı", ["use of gold|altın kullanımı", "geometric shapes|geometrik şekiller", "flat color|düz renk"], "Caravaggio en ünlü ustalarındandır.|Caravaggio is one of its most famous masters."),
  Q("In linear perspective, lines meet at the…|Çizgisel perspektifte çizgiler nerede buluşur?", "vanishing point|kaçış noktasında", ["frame|çerçevede", "center of the canvas always|her zaman tuvalin ortasında", "signature|imzada"], "Rönesans'ta sistemleştirildi.|It was systematized in the Renaissance."),
  Q("The first step in looking at an artwork is to…|Bir esere bakarken ilk adım nedir?", "describe what you see|gördüğünü betimlemek", ["judge it|yargılamak", "find its price|fiyatını bulmak", "copy it|kopyalamak"], "Yorum betimlemeye dayanmalı.|Interpretation should rest on description."),
  Q("The complementary color of blue is…|Mavinin tamamlayıcı rengi nedir?", "orange|turuncu", ["green|yeşil", "purple|mor", "black|siyah"], "Renk çemberinde karşı karşıyadırlar.|They sit opposite each other on the color wheel.")]),
T("Antik Çağ'dan Barok'a", 7, "İki bin yılı altı durakta geçiyoruz.", [
  { tbl: [["Dönem", "Özellik", "Örnek"], ["Antik Yunan ve Roma", "ideal oran, gerçekçi portre", "Parthenon, Laokoon"], ["Bizans", "altın zemin, ikon, mozaik", "Ayasofya mozaikleri"], ["İslam sanatı", "hat, geometri, bitki motifi, çini", "Elhamra, Selimiye"], ["Gotik", "sivri kemer, vitray, yükseklik", "Chartres Katedrali"], ["Rönesans (15.–16. yy)", "perspektif, insan bedeni, denge", "Leonardo, Michelangelo, Raffaello"], ["Barok (17. yy)", "hareket, dram, ışık-gölge", "Caravaggio, Bernini, Rembrandt"]] },
  { h: "Rönesans neden önemli?" },
  "'Yeniden doğuş': Antik Çağ'a ilgi, insan merkezli düşünce (**hümanizm**), zengin koruyucular (**Mediciler**). Sanatçı zanaatkâr değil, **deha** olarak görülmeye başladı.",
  { h: "Osmanlı mimarisi" },
  "**Mimar Sinan** (yaklaşık 1490–1588) 300'den fazla yapıya imza attı. Süleymaniye'ye 'kalfalık', Edirne'deki **Selimiye**'ye 'ustalık' eserim dediği aktarılır.",
], [["Rönesans", "Renaissance"], ["Barok", "Baroque"], ["Hat sanatı", "Calligraphy"], ["Vitray", "Stained glass"]],
["Bizans altın, Gotik ışık, Rönesans perspektif, Barok dram.", "Rönesans'ı hümanizm ve koruyucular besledi.", "Sinan'ın ustalık eseri Selimiye."], [
  Q("Which period is known for drama, movement and strong light?|Hangi dönem dram, hareket ve güçlü ışıkla bilinir?", "Baroque|Barok", ["Byzantine|Bizans", "Gothic|Gotik", "Ancient Egyptian|Antik Mısır"], "Caravaggio ve Bernini.|Caravaggio and Bernini."),
  Q("Pointed arches and stained glass belong to…|Sivri kemer ve vitray hangi üsluba aittir?", "Gothic architecture|Gotik mimariye", ["Baroque painting|Barok resme", "Roman roads|Roma yollarına", "Cubism|Kübizme"], "Amaç yükseklik ve ışıktı.|The goal was height and light."),
  Q("Which building did Sinan call his masterpiece?|Sinan'ın 'ustalık eserim' dediği yapı hangisidir?", "Selimiye Mosque|Selimiye Camii", ["Hagia Sophia|Ayasofya", "Topkapı Palace|Topkapı Sarayı", "Galata Tower|Galata Kulesi"], "Edirne'de, 1575'te tamamlandı.|It is in Edirne and was finished around 1575."),
  Q("Renaissance means…|Rönesans ne demektir?", "rebirth|yeniden doğuş", ["revolution|devrim", "darkness|karanlık", "gold|altın"], "Antik Çağ'a duyulan yeni ilgiyi anlatır.|It refers to a new interest in antiquity.")]),
T("Modern sanat ve Japon baskıları", 7, "Fotoğraf gerçeği kaydedebilince ressamlar başka bir soru sordu: resim başka ne yapabilir?", [
  { tbl: [["Akım", "Ana fikir", "Sanatçı"], ["Empresyonizm (1870'ler)", "anlık ışık, görünen fırça", "Monet, Renoir"], ["Post-empresyonizm", "duygu ve yapı", "Van Gogh, Cézanne"], ["Ekspresyonizm", "iç dünya, bozma", "Munch, Kirchner"], ["Kübizm (1907+)", "aynı anda birçok açı", "Picasso, Braque"], ["Sürrealizm (1924)", "rüya, bilinçdışı", "Dalí, Magritte"], ["Soyut dışavurumculuk", "hareket ve renk", "Pollock, Rothko"], ["Pop Art", "tüketim kültürü", "Warhol"]] },
  { h: "Ukiyo-e" },
  "Japonya'nın 'yüzen dünya' resimleri: ahşap baskı, düz renk, güçlü kontur. **Hokusai**'nin *Kanagawa'nın Büyük Dalgası* ve **Hiroshige**'nin manzaraları Monet ve Van Gogh'u etkiledi (**Japonizm**). Düz renk ve kontur anlayışı bugünkü manganın görsel köklerinden sayılır.",
  { ex: "Duchamp 1917'de bir pisuarı imzalayıp sergiye yolladı (*Çeşme*). Neden önemli?", a: "'Sanat yapmak mı, seçmek mi?' sorusunu açtı: **hazır nesne (readymade)** ve kavramsal sanatın başlangıcı." },
], [["Akım", "Movement"], ["Soyut", "Abstract"], ["Baskı", "Print"], ["Hazır nesne", "Readymade"]],
["Empresyonizm: ışık. Kübizm: çok açı. Sürrealizm: rüya.", "Ukiyo-e Avrupa'yı etkiledi.", "Duchamp 'sanat nedir' sorusunu değiştirdi."], [
  Q("Cubism shows an object…|Kübizm nesneyi nasıl gösterir?", "from many angles at once|aynı anda birçok açıdan", ["only in blue|sadece mavi", "exactly like a photo|fotoğraf gibi", "from above only|sadece yukarıdan"], "Picasso ve Braque.|Picasso and Braque."),
  Q("The Great Wave was made by…|Büyük Dalga kimin eseridir?", "Hokusai", ["Monet", "Dalí", "Rembrandt"], "Ahşap baskı, yaklaşık 1831.|A woodblock print from about 1831."),
  Q("Surrealism is most interested in…|Sürrealizm en çok neyle ilgilenir?", "dreams and the unconscious|rüyalar ve bilinçdışıyla", ["royal portraits|kraliyet portreleriyle", "perfect geometry|kusursuz geometriyle", "church windows|kilise pencereleriyle"], "Dalí ve Magritte.|Dalí and Magritte."),
  Q("Impressionist painters mainly tried to capture…|Empresyonistler asıl neyi yakalamaya çalıştı?", "changing light|değişen ışığı", ["old battles|eski savaşları", "exact maps|kesin haritaları", "ancient myths|antik mitleri"], "Bu yüzden aynı yeri farklı saatlerde çizdiler.|That is why they painted the same place at different hours.")]),
], { t: "Wikipedia: History of art", url: W("History_of_art") });

const MZ = S("MZ", "seviye-muzik", "Müzik teorisi", [
T("Notalar, ritim, ölçü", 6, "Müzik iki eksende yürür: **yükseklik** (hangi nota) ve **zaman** (ne kadar, ne zaman).", [
  { h: "Notalar" },
  { tbl: [["Do", "Re", "Mi", "Fa", "Sol", "La", "Si"], ["C", "D", "E", "F", "G", "A", "B"]] },
  "En küçük adım **yarım ses**tir (piyanoda yan yana iki tuş). Mi–Fa ve Si–Do arası zaten yarım sestir. **Diyez (♯)** yarım ses inceltir, **bemol (♭)** yarım ses kalınlaştırır.",
  { h: "Süre" },
  { ul: ["Birlik 4 vuruş, ikilik 2, dörtlük 1, sekizlik ½, on altılık ¼.", "**Ölçü sayısı:** 4/4 = her ölçüde 4 dörtlük (pop, rock). 3/4 = vals. 9/8 = birçok Türk halk ezgisi (2+2+2+3).", "**Tempo:** dakikadaki vuruş (**BPM**). Lo-fi yaklaşık 70–90, house yaklaşık 120–130."] },
  { ex: "120 BPM'de bir dörtlük kaç saniye sürer?", a: "60 ÷ 120 = **0,5 saniye**." },
], [["Yarım ses", "Semitone (half step)"], ["Diyez / bemol", "Sharp / flat"], ["Ölçü sayısı", "Time signature"], ["Tempo", "Tempo"]],
["Mi–Fa ve Si–Do yarım sestir.", "4/4'te her ölçü 4 vuruştur.", "Süre = 60 ÷ BPM."], [
  Q("Which two notes are only a half step apart?|Hangi iki nota arasında sadece yarım ses vardır?", "E and F (Mi, Fa)|Mi ve Fa", ["C and D (Do, Re)|Do ve Re", "F and G (Fa, Sol)|Fa ve Sol", "A and B (La, Si)|La ve Si"], "Diğeri Si ile Do.|The other pair is B and C."),
  Q("A waltz is usually in…|Vals genelde hangi ölçüdedir?", "3/4", ["4/4", "5/4", "7/8"], "Bir-iki-üç, bir-iki-üç.|One-two-three, one-two-three."),
  Q("At 60 BPM, one quarter note lasts…|60 BPM'de bir dörtlük ne kadar sürer?", "1 second|1 saniye", ["half a second|yarım saniye", "2 seconds|2 saniye", "4 seconds|4 saniye"], "60 ÷ 60 = 1.|60 ÷ 60 = 1."),
  Q("A sharp (♯) makes a note…|Diyez (♯) notayı ne yapar?", "a half step higher|yarım ses inceltir", ["a half step lower|yarım ses kalınlaştırır", "twice as loud|iki kat yükseltir", "longer|uzatır"], "Bemol kalınlaştırır.|A flat makes it lower.")]),
T("Gamlar ve akorlar", 7, "Gam bir şarkının alfabesi, akor ise kelimeleridir.", [
  { h: "Majör ve minör gam" },
  { f: "Majör: tam tam yarım tam tam tam yarım\nDo majör: Do Re Mi Fa Sol La Si Do" },
  "**Doğal minör**: tam yarım tam tam yarım tam tam. La minör, Do majörle aynı notaları kullanır (**ilgili minör**). Majör genelde parlak, minör hüzünlü duyulur; bu büyük ölçüde kültürel alışkanlıktır.",
  { h: "Akor" },
  { ul: ["**Majör üçlü:** kök + 4 yarım ses + 3 yarım ses (Do–Mi–Sol).", "**Minör üçlü:** kök + 3 + 4 (La–Do–Mi)."] },
  { h: "Akor yürüyüşü" },
  "Gamın her derecesine bir akor kurulur ve Roma rakamıyla yazılır. **I–V–vi–IV** (Do, Sol, La minör, Fa) sayısız pop şarkısında var. **ii–V–I** cazın temelidir.",
  { h: "Makam" },
  "Türk müziğinde aralıklar yarım sesten daha ince bölünür (**koma**) ve makam, notaların yanında bir **seyir** (ezginin nasıl gezineceği) da belirler. Örnek: Hicaz, Uşşak, Rast.",
], [["Gam", "Scale"], ["Akor", "Chord"], ["Kök", "Root"], ["Makam", "Makam (mode)"]],
["Majör: T T Y T T T Y.", "Majör üçlü 4+3, minör üçlü 3+4.", "I–V–vi–IV en ünlü pop yürüyüşü."], [
  Q("Which notes make a C major chord?|Do majör akoru hangi notalardan oluşur?", "C, E, G|Do, Mi, Sol", ["C, D, E|Do, Re, Mi", "A, C, E|La, Do, Mi", "C, F, A|Do, Fa, La"], "La–Do–Mi, La minördür.|A–C–E is A minor."),
  Q("The relative minor of C major is…|Do majörün ilgili minörü nedir?", "A minor|La minör", ["E minor|Mi minör", "G minor|Sol minör", "C minor|Do minör"], "Aynı notaları kullanırlar.|They use the same notes."),
  Q("In C major, I–V–vi–IV is…|Do majörde I–V–vi–IV hangisidir?", "C, G, Am, F|Do, Sol, La m, Fa", ["C, F, G, C|Do, Fa, Sol, Do", "Dm, G, C, C|Re m, Sol, Do, Do", "C, D, E, F|Do, Re, Mi, Fa"], "Pop müziğin en bilinen yürüyüşüdür.|It is pop music's best-known progression."),
  Q("Besides notes, a makam also defines…|Makam, notaların yanında neyi de belirler?", "how the melody moves (seyir)|ezginin nasıl ilerleyeceğini (seyir)", ["the singer's age|şarkıcının yaşını", "the volume|ses yüksekliğini", "the number of instruments|çalgı sayısını"], "Aynı notalar farklı seyirle farklı makam olabilir.|The same notes with a different path can be a different makam.")]),
T("Müzik tarihi ve bir şarkının yapısı", 6, "Kulaklıktaki şarkı yüzyılların birikimidir.", [
  { tbl: [["Dönem", "Özellik", "Besteci"], ["Barok (1600–1750)", "iç içe melodiler, süsleme", "Bach, Vivaldi, Händel"], ["Klasik (1750–1820)", "denge, açık biçim", "Mozart, Haydn"], ["Romantik (1800'ler)", "duygu, büyük orkestra", "Chopin, Çaykovski"], ["20. yüzyıl", "yeni sesler, caz, elektronik", "Debussy, Stravinski"]] },
  "**Beethoven** Klasik'ten Romantik'e köprüdür; işitmesini kaybettikten sonra da besteledi.",
  { h: "Popüler müziğin kökü" },
  "**Blues ve caz**, ABD'de Afrikalı Amerikalı topluluklarda doğdu; rock, soul, funk ve hip hop bu ağaçtan dallandı. Hip hop 1970'lerde New York'un Bronx bölgesinde başladı.",
  { h: "Şarkı yapısı" },
  { ul: ["**Verse:** hikâye, sözler değişir. **Chorus:** ana fikir, tekrarlanır. **Bridge:** farklı bir köşe.", "En yaygın: verse–chorus–verse–chorus–bridge–chorus."] },
], [["Nakarat", "Chorus"], ["Kıta", "Verse"], ["Köprü", "Bridge"], ["Doğaçlama", "Improvisation"]],
["Bach Barok, Mozart Klasik, Chopin Romantik.", "Caz ve blues popüler müziğin köküdür.", "Nakarat tekrar eder, köprü değiştirir."], [
  Q("Bach belongs to which period?|Bach hangi döneme aittir?", "Baroque|Barok", ["Romantic|Romantik", "Classical|Klasik", "20th century|20. yüzyıl"], "1685–1750.|1685–1750."),
  Q("The part of a song that repeats the main idea is the…|Şarkıda ana fikri tekrarlayan bölüm hangisidir?", "chorus|nakarat", ["bridge|köprü", "verse|kıta", "intro|giriş"], "En akılda kalan bölümdür.|It is the most memorable part."),
  Q("Hip hop started in…|Hip hop nerede başladı?", "the Bronx, New York|Bronx, New York", ["London|Londra", "Tokyo|Tokyo", "Vienna|Viyana"], "1970'lerde blok partilerinde.|At block parties in the 1970s."),
  Q("Beethoven is seen as a bridge between…|Beethoven hangi iki dönem arasında köprü sayılır?", "Classical and Romantic|Klasik ve Romantik", ["Baroque and Classical|Barok ve Klasik", "Romantic and jazz|Romantik ve caz", "Medieval and Baroque|Orta Çağ ve Barok"], "Biçimi Klasik, duygusu Romantik.|Classical in form, Romantic in feeling.")]),
], { t: "Wikipedia: Music theory", url: W("Music_theory") });

const ED = S("ED", "seviye-edebiyat", "Dünya edebiyatı", [
T("Hikâye nasıl çalışır?", 6, "Bir romanı sevmek başka, neden işe yaradığını görmek başka bir keyif.", [
  { h: "Yapı taşları" },
  { ul: ["**Olay örgüsü:** serim → yükselen çatışma → doruk → düşüş → çözüm.", "**Çatışma:** insan–insan, insan–toplum, insan–doğa, insan–kendisi.", "**Tema:** hikâyenin altındaki fikir. Konu 'savaş' ise tema 'savaş masumiyeti yok eder' olabilir."] },
  { h: "Anlatıcı" },
  { tbl: [["Bakış açısı", "Özelliği"], ["Birinci kişi (ben)", "yakın ama sınırlı, bazen **güvenilmez**"], ["Üçüncü kişi sınırlı", "bir karakterin omzundan"], ["Tanrısal (her şeyi bilen)", "herkesin aklını bilir"]] },
  { h: "Teknikler" },
  { ul: ["**Önsezdirme (foreshadowing):** sonrası için ipucu.", "**İroni:** beklenen ile olan arasındaki fark. **Dramatik ironi:** okur bilir, karakter bilmez.", "**Metafor** (benzerlik kurar), **simge** (bir nesne bir fikri taşır)."] },
  { tip: "Çehov'un tüfeği: ilk perdede duvarda tüfek varsa sonra patlamalı. Gereksiz ayrıntı bırakma." },
], [["Olay örgüsü", "Plot"], ["Tema", "Theme"], ["Önsezdirme", "Foreshadowing"], ["Güvenilmez anlatıcı", "Unreliable narrator"]],
["Konu ne olduğu, tema ne dediğidir.", "Birinci kişi güvenilmez olabilir.", "Dramatik ironide okur daha çok bilir."], [
  Q("The reader knows the killer is behind the door, but the hero doesn't. This is…|Okur katilin kapının arkasında olduğunu biliyor, kahraman bilmiyor. Bu nedir?", "dramatic irony|dramatik ironi", ["a metaphor|metafor", "the theme|tema", "a flashback|geriye dönüş"], "Gerilim buradan doğar.|This is where the tension comes from."),
  Q("The turning point with the highest tension is the…|Gerilimin en yüksek olduğu dönüm noktası nedir?", "climax|doruk", ["exposition|serim", "setting|mekân", "epilogue|sonsöz"], "Sonrasında düşüş ve çözüm gelir.|The falling action and resolution follow."),
  Q("'War destroys innocence' is an example of a…|'Savaş masumiyeti yok eder' neye örnektir?", "theme|temaya", ["plot|olay örgüsüne", "setting|mekâna", "character|karaktere"], "Konu tek kelime (savaş), tema bir düşüncedir.|The topic is one word (war); the theme is a statement."),
  Q("An unreliable narrator…|Güvenilmez anlatıcı kimdir?", "tells the story in a way we cannot fully trust|anlattıklarına tam güvenemediğimiz anlatıcıdır", ["knows everything|her şeyi bilendir", "is always the villain|her zaman kötü karakterdir", "never says 'I'|asla 'ben' demeyendir"], "Yalan söyleyebilir ya da yanılıyor olabilir.|They may be lying or simply mistaken.")]),
T("Destanlardan romana", 7, "Yazılı edebiyat 4.000 yıldan eskidir ve ilk büyük eseri bir dostluk ve ölüm hikâyesidir.", [
  { ul: ["**Gılgamış Destanı** (Mezopotamya, MÖ 2100'lerden itibaren): ölümsüzlük arayan kral.", "**Homeros:** *İlyada* (Truva Savaşı), *Odysseia* (eve dönüş).", "**Binbir Gece Masalları:** Şehrazat hikâye anlatarak hayatta kalır; **çerçeve hikâye**.", "**Genji'nin Hikâyesi** (Murasaki Shikibu, yaklaşık 1010, Japonya): birçok kişiye göre dünyanın ilk romanı.", "**Dante,** *İlahi Komedya*: Cehennem, Araf, Cennet.", "**Shakespeare** (1564–1616): *Hamlet, Macbeth, Romeo ve Juliet*.", "**Cervantes,** *Don Kişot* (1605): modern romanın başlangıcı sayılır."] },
  { h: "Türk edebiyatının kökleri" },
  { ul: ["**Dede Korkut Kitabı:** Oğuz hikâyeleri.", "**Yunus Emre:** sade Türkçeyle tasavvuf. **Fuzûlî,** *Leylâ ile Mecnun*: Divan geleneği."] },
], [["Destan", "Epic"], ["Çerçeve hikâye", "Frame story"], ["Trajedi", "Tragedy"], ["Roman", "Novel"]],
["Gılgamış en eski büyük destandır.", "Genji çoğu zaman ilk roman sayılır.", "Don Kişot modern romanı başlatır."], [
  Q("The Odyssey tells about…|Odysseia neyi anlatır?", "a hero's long journey home|bir kahramanın uzun eve dönüşünü", ["the building of Rome|Roma'nın kuruluşunu", "a detective in London|Londra'da bir dedektifi", "a war in Japan|Japonya'da bir savaşı"], "Truva Savaşı'nı İlyada anlatır.|The Iliad is the one about the Trojan War."),
  Q("The Tale of Genji was written by…|Genji'nin Hikâyesi'ni kim yazdı?", "Murasaki Shikibu", ["Homer|Homeros", "Bashō|Başo", "Haruki Murakami"], "Japon sarayında bir kadın yazar, 11. yüzyıl.|A woman writer at the Japanese court, 11th century."),
  Q("One Thousand and One Nights is famous for its…|Binbir Gece Masalları neyiyle ünlüdür?", "frame story|çerçeve hikâyesiyle", ["mathematical proofs|matematik ispatlarıyla", "lack of characters|karakter olmamasıyla", "short length|kısalığıyla"], "Hikâye içinde hikâye.|Stories inside a story."),
  Q("Which work is often called the first modern novel?|Hangi eser çoğu zaman ilk modern roman sayılır?", "Don Quixote|Don Kişot", ["Hamlet|Hamlet", "The Iliad|İlyada", "The Divine Comedy|İlahi Komedya"], "Cervantes, 1605.|Cervantes, 1605.")]),
T("Modern klasikler ve türler", 7, "19. yüzyıldan bugüne: gerçekçilik, bilinç akışı, distopya, polisiye.", [
  { tbl: [["Akım", "Fikir", "Örnek"], ["Gotik", "karanlık, sır, korku", "Mary Shelley, *Frankenstein*; Bram Stoker, *Dracula*"], ["Gerçekçilik", "hayatı olduğu gibi", "Tolstoy, Flaubert"], ["Psikolojik roman", "suçluluk, vicdan", "Dostoyevski, *Suç ve Ceza*"], ["Modernizm", "bilinç akışı, parçalı zaman", "Woolf, Joyce, Kafka"], ["Distopya", "kötüye giden toplum", "Orwell, *1984*; Huxley"], ["Büyülü gerçekçilik", "olağanüstü, sıradanmış gibi", "García Márquez, *Yüzyıllık Yalnızlık*"]] },
  { h: "Dedektif hikâyesi" },
  "**Edgar Allan Poe** 1841'de Dupin'le türü başlattı; **Arthur Conan Doyle** Sherlock Holmes'u, **Agatha Christie** Poirot ve Miss Marple'ı yarattı. Kural: ipuçları okurun önünde olmalı (**adil oyun**), dikkat dağıtan sahte ipucuna **kızıl ringa (red herring)** denir.",
  { h: "Türk romanı" },
  "Yaşar Kemal (*İnce Memed*), Ahmet Hamdi Tanpınar (*Huzur*), Sabahattin Ali (*Kürk Mantolu Madonna*), 2006 Nobel ödüllü **Orhan Pamuk** (*Benim Adım Kırmızı*).",
], [["Bilinç akışı", "Stream of consciousness"], ["Distopya", "Dystopia"], ["Büyülü gerçekçilik", "Magical realism"], ["Sahte ipucu", "Red herring"]],
["Kafka ve Woolf modernisttir.", "Distopya geleceğin uyarısıdır.", "İyi polisiyede ipuçları okura açıktır."], [
  Q("A false clue in a detective story is called a…|Polisiyede sahte ipucuna ne denir?", "red herring|kızıl ringa (red herring)", ["plot twist|ters köşe", "prologue|önsöz", "stanza|kıta"], "Okurun dikkatini başka yöne çeker.|It pulls the reader's attention away."),
  Q("Which book is a dystopia?|Hangi kitap bir distopyadır?", "1984", ["Don Quixote|Don Kişot", "The Odyssey|Odysseia", "Romeo and Juliet|Romeo ve Juliet"], "George Orwell, 1949.|George Orwell, 1949."),
  Q("Who wrote Frankenstein?|Frankenstein'ı kim yazdı?", "Mary Shelley", ["Bram Stoker", "Edgar Allan Poe", "Virginia Woolf"], "1818'de, yirmi yaşındayken yayımlandı.|It was published in 1818, when she was twenty."),
  Q("Which Turkish author won the Nobel Prize in Literature?|Nobel Edebiyat Ödülü alan Türk yazar kimdir?", "Orhan Pamuk", ["Yaşar Kemal", "Sabahattin Ali", "Ahmet Hamdi Tanpınar"], "2006.|2006.")]),
], { t: "Wikipedia: World literature", url: W("World_literature") });

const KF = S("KF", "seviye-kahve", "Kahve ve baristalık", [
T("Çekirdekten kavurmaya", 6, "Kahve aslında bir meyvenin çekirdeğidir. Tadının büyük kısmı fincana gelmeden belirlenir.", [
  { h: "İşleme" },
  { tbl: [["Yöntem", "Nasıl", "Tat"], ["Yıkanmış (washed)", "meyve önce ayrılır, sonra kurutulur", "temiz, parlak, asidik"], ["Doğal (natural)", "meyveyle birlikte kurutulur", "meyvemsi, tatlı, dolgun"], ["Ballı (honey)", "meyve etinin bir kısmı bırakılır", "ikisinin arası"]] },
  { h: "Kavurma" },
  { ul: ["**Açık:** asidite ve köken tadı öne çıkar. **Orta:** denge, karamel. **Koyu:** acılık, is, daha az asit.", "**Birinci çatlama** (first crack) yaklaşık 196°C'de başlar; açık kavurma bunun hemen sonrasında biter.", "Koyu kavurma belirgin biçimde 'daha kafeinli' değildir; fark küçüktür."] },
  { h: "Tazelik" },
  "Kavrulan çekirdek birkaç gün CO₂ salar (**dinlenme**). Filtre için yaklaşık 4–14 gün, espresso için 7–21 gün sonrası iyi bir aralıktır. Hava, ışık, nem ve ısıdan koru; demlemeden hemen önce öğüt.",
], [["İşleme", "Processing"], ["Kavurma", "Roast"], ["Asidite", "Acidity"], ["Gövde", "Body"]],
["Yıkanmış temiz, doğal meyvemsi.", "Açık kavurmada köken tadı kalır.", "Demlemeden hemen önce öğüt."], [
  Q("Which process usually tastes the fruitiest?|Hangi işleme genelde en meyvemsi tadı verir?", "Natural|Doğal", ["Washed|Yıkanmış", "Decaf|Kafeinsiz", "Instant|Hazır"], "Çekirdek meyveyle birlikte kurur.|The bean dries together with the fruit."),
  Q("A light roast tends to be more…|Açık kavurma genelde nasıl olur?", "acidic and origin-focused|daha asidik ve köken tadı belirgin", ["smoky|isli", "bitter|acı", "oily|yağlı"], "Koyu kavurma acılığı artırır.|A dark roast brings more bitterness."),
  Q("A coffee bean is really the…|Kahve çekirdeği aslında nedir?", "seed of a fruit|bir meyvenin tohumu", ["root of a tree|bir ağacın kökü", "leaf|yaprak", "nut from a pine|çam fıstığı"], "Meyvesine kahve kirazı denir.|The fruit is called a coffee cherry."),
  Q("When should you grind coffee?|Kahveyi ne zaman öğütmelisin?", "Right before brewing|Demlemeden hemen önce", ["A month before|Bir ay önce", "After brewing|Demledikten sonra", "It doesn't matter|Fark etmez"], "Öğütülünce aroma hızla kaçar.|Ground coffee loses its aroma quickly.")]),
T("Demleme: oran, öğütme, süre", 7, "İyi kahve = doğru **çözünme (extraction)**. Az çözünürse ekşi, çok çözünürse acı olur.", [
  { h: "Dört ayar" },
  { ul: ["**Oran:** filtre için 1:15–1:17 (18 g kahve, yaklaşık 290 g su).", "**Öğütme:** ince = hızlı çözünme.", "**Su:** 90–96°C, temiz ve çok sert olmayan.", "**Süre:** V60 yaklaşık 2:30–3:30, French press 4 dk."] },
  { h: "Tadı düzelt" },
  { tbl: [["Tat", "Sorun", "Çözüm"], ["ekşi, zayıf, tuzlumsu", "az çözünmüş", "daha ince öğüt, daha sıcak, daha uzun"], ["acı, kuru, buruk", "çok çözünmüş", "daha kalın öğüt, daha kısa"]] },
  { h: "V60, 18 g için basit tarif" },
  { ol: 1, ul: ["Filtreyi sıcak suyla ıslat, suyu dök.", "18 g orta-ince kahve. 40–50 g su dök, **30–45 sn bekle (bloom)**: gaz çıkar.", "Toplam 290 g'a kadar daireler çizerek iki üç seferde dök.", "Yaklaşık 3 dakikada bitmeli."] },
  { tip: "Her seferinde tek bir şeyi değiştir. Yoksa neyin işe yaradığını bilemezsin." },
], [["Çözünme", "Extraction"], ["Oran", "Ratio"], ["Öğütme", "Grind size"], ["Ön demleme", "Bloom"]],
["Ekşi → daha ince. Acı → daha kalın.", "Filtre oranı yaklaşık 1:16.", "Bir seferde tek ayar değiştir."], [
  Q("Your filter coffee is sour and weak. What should you do?|Filtre kahven ekşi ve zayıf. Ne yaparsın?", "Grind finer|Daha ince öğütürüm", ["Grind coarser|Daha kalın öğütürüm", "Use colder water|Daha soğuk su kullanırım", "Brew for less time|Daha kısa demlerim"], "Az çözünmüş demektir.|It is under-extracted."),
  Q("With a 1:16 ratio, 20 g of coffee needs about…|1:16 oranında 20 g kahveye yaklaşık ne kadar su gerekir?", "320 g", ["200 g", "160 g", "500 g"], "20 × 16 = 320.|20 × 16 = 320."),
  Q("The bloom lets out…|Bloom sırasında ne çıkar?", "carbon dioxide|karbondioksit", ["caffeine|kafein", "sugar|şeker", "milk|süt"], "Taze kahve daha çok kabarır.|Fresher coffee bubbles more."),
  Q("Bitter and dry taste usually means…|Acı ve kuru tat genelde ne demektir?", "over-extraction|fazla çözünme", ["under-extraction|az çözünme", "too little coffee flavor|az kahve aroması", "old cups|eski bardaklar"], "Daha kalın öğüt ya da süreyi kısalt.|Grind coarser or brew for less time.")]),
T("Espresso, süt ve menü", 7, "Kafe menüsünün çoğu iki malzemeden oluşur: espresso ve süt.", [
  { h: "Espresso" },
  { f: "18 g kahve → 36 g espresso, 25–30 saniye (1:2)" },
  { ul: ["Çok hızlı aktı (15 sn), ekşi: **daha ince** öğüt.", "Çok yavaş aktı (45 sn), acı: **daha kalın** öğüt.", "Kahveyi eşit dağıt ve düz bastır; yoksa su kolay yolu bulur (**kanallanma**)."] },
  { h: "Süt" },
  "Önce kısa süre hava ver, sonra girdapla karıştır. **55–65°C** arası en tatlı hâlidir; 70°C'yi geçince tadı bozulur. İyi köpük **ıslak boya** gibi parlaktır.",
  { h: "Menü sözlüğü" },
  { tbl: [["İçecek", "Ne var"], ["Americano", "espresso + sıcak su"], ["Macchiato", "espresso + bir kaşık köpük"], ["Cortado", "espresso + eşit süt"], ["Cappuccino", "espresso + süt + kalın köpük"], ["Latte", "espresso + bol süt + ince köpük"], ["Flat white", "çift espresso + ince mikro köpük"], ["Mocha", "latte + çikolata"], ["Cold brew", "soğuk suda 12–18 saat demleme"]] },
  { h: "Hijyen" },
  "Buhar çubuğunu her kullanımdan sonra sil ve boşalt, sütü soğukta tut (4°C altı), aynı sütü tekrar tekrar ısıtma.",
], [["Buhar", "Steam"], ["Mikro köpük", "Microfoam"], ["Bastırma", "Tamping"], ["Verim", "Yield"]],
["Espresso: 1:2, 25–30 sn.", "Süt 55–65°C.", "Buhar çubuğunu her seferinde sil."], [
  Q("Your espresso runs in 14 seconds and tastes sour. You should…|Espresson 14 saniyede akıyor ve ekşi. Ne yaparsın?", "grind finer|daha ince öğütürüm", ["grind coarser|daha kalın öğütürüm", "add sugar only|sadece şeker eklerim", "heat the milk more|sütü daha çok ısıtırım"], "Su çok hızlı geçiyor.|The water passes too fast."),
  Q("Best milk temperature for a latte?|Latte için en iyi süt sıcaklığı?", "About 55–65°C|Yaklaşık 55–65°C", ["About 30°C|Yaklaşık 30°C", "About 90°C|Yaklaşık 90°C", "Boiling|Kaynar"], "70°C üstünde tat bozulur.|Above 70°C the taste suffers."),
  Q("Espresso with hot water is…|Espresso + sıcak su nedir?", "an Americano|Americano", ["a cortado|cortado", "a mocha|mocha", "a cappuccino|cappuccino"], "Filtre kahveden farklı bir gövdesi vardır.|Its body differs from filter coffee."),
  Q("Cold brew is made with…|Cold brew nasıl yapılır?", "cold water over many hours|soğuk suyla saatlerce", ["boiling water in seconds|kaynar suyla saniyeler içinde", "steam|buharla", "only ice cream|sadece dondurmayla"], "Düşük asitli ve yumuşak olur.|It turns out smooth and low in acidity.")]),
], { t: "Wikipedia: Coffee preparation", url: W("Coffee_preparation") });

const SG = S("SG", "seviye-saglik", "Sağlık ve ilk yardım", [
T("Beslenme, uyku, hareket", 6, "Genel sağlık bilgisi. Kişisel bir durumun, hastalığın ya da ilacın varsa doğru adres doktorundur.", [
  { h: "Besin grupları" },
  { ul: ["**Karbonhidrat:** ana enerji. Tam tahıl ve bakliyat **lif** de verir.", "**Protein:** kas ve doku onarımı.", "**Yağ:** hücreler ve hormonlar için gerekli; zeytinyağı, kuruyemiş ve balıktaki doymamış yağlar tercih edilir.", "**Vitamin, mineral, su:** az miktarda ama vazgeçilmez."] },
  "Basit tabak: yarısı sebze ve meyve, dörtte biri tam tahıl, dörtte biri protein (Harvard'ın sağlıklı tabak modeli).",
  { h: "Uyku" },
  "Yetişkinler için genel öneri en az **7 saat** (CDC). Kafeinin yarılanma süresi yaklaşık 5 saattir: öğleden sonraki kahvenin bir kısmı gece hâlâ vücudundadır.",
  { h: "Hareket" },
  "Dünya Sağlık Örgütü yetişkinlere haftada **150–300 dakika** orta tempolu hareket ve 2 gün kas güçlendirme öneriyor. Az da olsa hiç yoktan iyidir.",
], [["Lif", "Fiber"], ["Protein", "Protein"], ["Doymamış yağ", "Unsaturated fat"], ["Yarılanma süresi", "Half-life"]],
["Tabağın yarısı sebze ve meyve.", "Yetişkinler için en az 7 saat uyku.", "Haftada 150 dakika hareket."], [
  Q("Which nutrient mainly repairs muscles?|Kasları asıl onaran besin grubu hangisidir?", "Protein|Protein", ["Fiber|Lif", "Water|Su", "Caffeine|Kafein"], "Baklagiller, yumurta, et, süt ürünleri.|Legumes, eggs, meat and dairy."),
  Q("How much sleep do adults generally need?|Yetişkinlere genelde ne kadar uyku önerilir?", "At least 7 hours|En az 7 saat", ["4 hours|4 saat", "12 hours|12 saat", "It never matters|Hiç önemli değil"], "CDC önerisi.|This is the CDC's advice."),
  Q("Caffeine's half-life is about 5 hours. After 5 hours, a 100 mg coffee leaves about…|Kafeinin yarılanma süresi yaklaşık 5 saat. 100 mg'dan 5 saat sonra ne kalır?", "50 mg", ["0 mg", "20 mg", "100 mg"], "Yarısı kalır, 10 saatte dörtte biri.|Half is left, and a quarter after 10 hours."),
  Q("WHO suggests adults get at least how much moderate activity a week?|DSÖ yetişkinlere haftada en az ne kadar orta tempolu hareket önerir?", "150 minutes|150 dakika", ["10 minutes|10 dakika", "600 minutes|600 dakika", "None|Hiç"], "Üstüne iki gün kas güçlendirme.|Plus muscle work on two days.")]),
T("Vücudun savunması: mikroplar ve bağışıklık", 6, "Her gün milyonlarca mikropla karşılaşırız ve çoğunu fark etmeyiz.", [
  { tbl: [["", "Bakteri", "Virüs"], ["Nedir", "tek hücreli canlı", "hücreye muhtaç genetik paket"], ["Örnek", "strep boğaz, tüberküloz", "grip, soğuk algınlığı, COVID-19"], ["Antibiyotik", "işe yarar", "**işe yaramaz**"]] },
  { h: "Bağışıklık iki katlıdır" },
  { ul: ["**Doğuştan:** deri, ateş, iltihap; hızlı ama genel.", "**Kazanılmış:** B hücreleri antikor yapar, T hücreleri hasta hücreleri hedefler; yavaş ama **hatırlar**. Aşı bu belleği hastalanmadan kurar."] },
  { h: "Antibiyotik direnci" },
  "Gereksiz ya da düzensiz antibiyotik, dirençli bakterileri öne çıkarır. Antibiyotiği yalnız doktor yazarsa, onun söylediği şekilde kullan.",
  { h: "Bulaşmayı azalt" },
  "El yıkama en az **20 saniye** (CDC), dirseğe öksürme, hastayken evde kalma, kapalı yeri havalandırma.",
], [["Bağışıklık", "Immunity"], ["Antikor", "Antibody"], ["Direnç", "Resistance"], ["Bulaş", "Transmission"]],
["Antibiyotik virüse işlemez.", "Aşı bağışıklık belleği kurar.", "Elleri 20 saniye yıka."], [
  Q("Antibiotics do NOT work on…|Antibiyotik hangisinde işe yaramaz?", "the flu|gripte", ["strep throat|strep boğazda", "tuberculosis|tüberkülozda", "a bacterial infection|bakteriyel enfeksiyonda"], "Gribin nedeni virüstür.|Flu is caused by a virus."),
  Q("Which cells make antibodies?|Antikorları hangi hücreler yapar?", "B cells|B hücreleri", ["Red blood cells|Alyuvarlar", "Nerve cells|Sinir hücreleri", "Skin cells|Deri hücreleri"], "Bellek B hücreleri yıllarca kalabilir.|Memory B cells can last for years."),
  Q("A vaccine works by…|Aşı nasıl işler?", "training immune memory|bağışıklık belleğini eğiterek", ["killing all bacteria|bütün bakterileri öldürerek", "replacing blood|kanı değiştirerek", "cooling the body|vücudu soğutarak"], "Vücut mikrobu sonradan tanır.|The body recognizes the germ later."),
  Q("How long should you wash your hands?|Eller ne kadar yıkanmalı?", "At least 20 seconds|En az 20 saniye", ["2 seconds|2 saniye", "5 minutes|5 dakika", "Only rinse|Sadece durula"], "Sabun ve suyla.|With soap and water.")]),
T("İlk yardımın temelleri", 7, "Bu not kurs yerine geçmez. Gerçek bir ilk yardım kursu al (Kızılay, American Red Cross, AHA). Acil numara: ABD **911**, Türkiye **112**.", [
  { h: "Her olayda ilk üç adım" },
  { ol: 1, ul: ["**Güvenlik:** önce kendin tehlikede misin?", "**Kontrol:** tepki veriyor mu, normal nefes alıyor mu?", "**Ara:** 911 / 112. Telefonu hoparlöre al; görevli seni yönlendirir."] },
  { h: "Tepkisiz ve normal nefes almıyor (yetişkin)" },
  { ul: ["Göğsün ortasına iki elle, **dakikada 100–120**, yaklaşık **5–6 cm** derinlikte bas; her basıştan sonra göğsün kalkmasına izin ver.", "Eğitimliysen 30 basış : 2 nefes; değilsen **sadece bas**.", "**AED** (otomatik kalp cihazı) gelir gelmez aç, sesli yönergeleri izle."] },
  { h: "Boğulma (bilinci açık yetişkin, konuşamıyor, öksüremiyor)" },
  "**5 sırt vuruşu**, ardından **5 karın basısı**; cisim çıkana ya da kişi bilincini kaybedene kadar dönüşümlü sürdür (AHA 2025). Bilinci giderse kalp masajına başla. Bebeklerde karın basısı **yapılmaz**.",
  { h: "Kanama ve yanık" },
  { ul: ["**Kanama:** temiz bezle güçlü ve sürekli bastır, bezi kaldırma, üstüne ekle.", "**Yanık:** serin (buzlu değil) akan su altında 10–20 dakika tut; diş macunu, yoğurt, buz sürme.", "**İnme belirtisi (FAST):** yüzde kayma, kolda güçsüzlük, konuşma bozukluğu → hemen ara."] },
], [["Kalp masajı", "Chest compressions (CPR)"], ["Karın basısı", "Abdominal thrust"], ["Kanama", "Bleeding"], ["İnme", "Stroke"]],
["Güvenlik → kontrol → 911 / 112.", "Kalp masajı: 100–120/dk, 5–6 cm.", "Boğulma: 5 sırt vuruşu + 5 karın basısı.", "Yanığa serin su; diş macunu değil."], [
  Q("An adult is not responding and not breathing normally. After calling for help, you…|Yetişkin biri tepkisiz ve normal nefes almıyor. Yardım çağırdıktan sonra ne yaparsın?", "start chest compressions|kalp masajına başlarım", ["give water|su veririm", "wait 10 minutes|10 dakika beklerim", "lift the legs only|sadece ayakları kaldırırım"], "Dakikada 100–120 basış.|100–120 compressions a minute."),
  Q("A conscious adult is choking and cannot speak. The 2025 AHA advice is…|Bilinci açık bir yetişkin boğuluyor ve konuşamıyor. AHA 2025 ne önerir?", "5 back blows, then 5 abdominal thrusts, repeated|5 sırt vuruşu, sonra 5 karın basısı, tekrarla", ["a glass of water|bir bardak su", "wait and see|bekleyip görmek", "chest massage while standing for 10 minutes|10 dakika ayakta göğüs masajı"], "Bilinci kapanırsa kalp masajına geçilir.|If they become unresponsive, start CPR."),
  Q("What is best for a fresh minor burn?|Yeni ve küçük bir yanığa en iyisi nedir?", "Cool running water|Serin akan su", ["Toothpaste|Diş macunu", "Ice directly on skin|Deriye doğrudan buz", "Yogurt|Yoğurt"], "Buz dokuya zarar verebilir.|Ice can damage the tissue."),
  Q("The first step in any emergency is to…|Her acil durumda ilk adım nedir?", "make sure the place is safe for you|ortamın senin için güvenli olduğundan emin olmak", ["move the person quickly|kişiyi hemen taşımak", "take a photo|fotoğraf çekmek", "give medicine|ilaç vermek"], "İkinci bir kurban olma.|Do not become a second victim.")]),
], { t: "American Heart Association: CPR", url: "https://cpr.heart.org/en/resuscitation-science/cpr-and-ecc-guidelines/adult-basic-life-support" });

export default [SA, MZ, ED, KF, SG];
