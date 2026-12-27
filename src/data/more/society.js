/* İnsan ve toplum: psikoloji, sosyoloji, hukuk ve devlet, mantık, işletme ve pazarlama. */
import { S, T, Q } from "./make.js";
const OS = s => "https://openstax.org/details/books/" + s;

const PS = S("PS", "seviye-psikoloji", "Psikoloji", [
T("Zihin nasıl incelenir?", 6, "Psikoloji, zihni ve davranışı **bilimsel yöntemle** inceler. Sağduyudan farkı budur: test eder.", [
  { h: "Yöntemler" },
  { ul: ["**Deney:** bir değişkeni değiştir, diğerini ölç. Neden-sonuç gösterebilen tek yöntem.", "**Korelasyon çalışması:** iki şey birlikte mi değişiyor?", "**Vaka incelemesi, gözlem, anket.**"] },
  { ex: "'Müzik ders çalışmayı bozar mı?' nasıl test edilir?", a: "Kişiler **rastgele** iki gruba ayrılır: biri müzikli, biri sessiz çalışır; sonra aynı test yapılır. Bağımsız değişken: müzik. Bağımlı değişken: test puanı." },
  { h: "Büyük yaklaşımlar" },
  { tbl: [["Yaklaşım", "Neye bakar", "İsim"], ["Psikanaliz", "bilinçdışı, çocukluk", "Freud"], ["Davranışçılık", "gözlenen davranış, ödül-ceza", "Pavlov, Skinner"], ["Bilişsel", "düşünme, bellek, dikkat", "Neisser, Piaget"], ["Hümanist", "kendini gerçekleştirme", "Rogers, Maslow"], ["Biyolojik", "beyin, genler, hormonlar", ""]] },
], [["Deney", "Experiment"], ["Bağımsız değişken", "Independent variable"], ["Bağımlı değişken", "Dependent variable"], ["Davranış", "Behavior"]],
["Neden-sonuç için deney gerekir.", "Bağımsız değişkeni sen değiştirirsin.", "Freud bilinçdışı, Skinner davranış, Rogers insan."], [
  Q("Which method can show cause and effect?|Hangi yöntem neden-sonuç gösterebilir?", "An experiment|Deney", ["A survey|Anket", "A case study|Vaka incelemesi", "A correlation study|Korelasyon çalışması"], "Çünkü değişkeni araştırmacı kontrol eder.|Because the researcher controls the variable."),
  Q("A study changes sleep hours and measures memory. Sleep is the…|Bir çalışma uyku saatini değiştirip belleği ölçüyor. Uyku hangi değişkendir?", "independent variable|bağımsız değişken", ["dependent variable|bağımlı değişken", "control group|kontrol grubu", "result|sonuç"], "Değiştirilen bağımsız, ölçülen bağımlıdır.|What you change is independent; what you measure is dependent."),
  Q("Who is linked to behaviorism?|Davranışçılık kiminle anılır?", "B. F. Skinner", ["Sigmund Freud", "Carl Rogers", "Jean Piaget"], "Ödül ve ceza üzerine çalıştı.|He studied rewards and punishments."),
  Q("Freud focused on…|Freud neye odaklandı?", "the unconscious mind|bilinçdışına", ["computer models|bilgisayar modellerine", "brain scans|beyin taramalarına", "statistics|istatistiğe"], "Birçok fikri bugün tartışmalıdır.|Many of his ideas are disputed today.")]),
T("Öğrenme ve bellek", 7, "Bu konu doğrudan işine yarar: nasıl daha iyi çalışılır?", [
  { h: "Koşullanma" },
  { ul: ["**Klasik (Pavlov):** zil + yemek → bir süre sonra yalnız zille salya.", "**Edimsel (Skinner):** davranışın sonucu onu artırır (**pekiştirme**) ya da azaltır (**ceza**). 'Olumsuz pekiştirme' ceza değildir: rahatsız edici bir şeyin kalkmasıyla davranış **artar** (kemeri takınca uyarı sesinin kesilmesi)."] },
  { h: "Bellek" },
  { ul: ["**Duyusal → kısa süreli (çalışma belleği) → uzun süreli.**", "Çalışma belleği dardır: kabaca **4 parça** (eski tahmin 7±2). Gruplamak (chunking) yardımcı olur.", "**Unutma eğrisi (Ebbinghaus):** tekrar edilmezse en hızlı unutma ilk günlerdedir."] },
  { h: "İşe yarayan çalışma yöntemleri" },
  { ul: ["**Hatırlama pratiği:** tekrar okumak yerine kendini test et.", "**Aralıklı tekrar:** bu sitedeki 1-3-7 gün sistemi bunun için var.", "**Uyku:** bellek uykuda pekişir."] },
  { tip: "'Görsel öğrenen / işitsel öğrenen' ayrımı çok yaygındır, ama buna göre öğretmenin daha iyi sonuç verdiği araştırmalarda gösterilememiştir." },
], [["Pekiştirme", "Reinforcement"], ["Çalışma belleği", "Working memory"], ["Hatırlama pratiği", "Retrieval practice"], ["Aralıklı tekrar", "Spaced repetition"]],
["Olumsuz pekiştirme ≠ ceza.", "Kendini test etmek, tekrar okumaktan iyidir.", "Aralıklı tekrar unutmayı yavaşlatır."], [
  Q("Which study method works best for long-term memory?|Uzun süreli bellek için en iyi çalışma yöntemi hangisidir?", "Testing yourself over several days|Birkaç güne yayarak kendini test etmek", ["Rereading once|Bir kez tekrar okumak", "Highlighting everything|Her şeyin altını çizmek", "Studying all night|Bütün gece çalışmak"], "Hatırlama pratiği + aralıklı tekrar.|Retrieval practice plus spacing."),
  Q("Negative reinforcement…|Olumsuz pekiştirme ne yapar?", "increases a behavior by removing something unpleasant|rahatsız edici bir şeyi kaldırarak davranışı artırır", ["is the same as punishment|cezayla aynıdır", "makes people forget|insanlara unutturur", "only works on dogs|sadece köpeklerde işler"], "Pekiştirme her zaman davranışı artırır.|Reinforcement always increases a behavior."),
  Q("Pavlov's dogs learned to connect a sound with…|Pavlov'un köpekleri sesi neyle ilişkilendirdi?", "food|yemekle", ["sleep|uykuyla", "water|suyla", "pain only|sadece acıyla"], "Klasik koşullanma.|This is classical conditioning."),
  Q("The forgetting curve shows we forget fastest…|Unutma eğrisine göre en hızlı ne zaman unuturuz?", "soon after learning|öğrendikten hemen sonra", ["after ten years|on yıl sonra", "during sleep only|sadece uykuda", "never|hiçbir zaman"], "Bu yüzden ilk tekrar ertesi gün yapılır.|That is why the first review comes the next day.")]),
T("Kişilik, gelişim ve sosyal etki", 7, "Kim olduğumuz hem içimizden hem çevremizden gelir.", [
  { h: "Beş Büyük (OCEAN)" },
  "Araştırmada en çok desteklenen kişilik modeli: **deneyime açıklık, sorumluluk, dışadönüklük, uyumluluk, duygusal dengesizlik (nörotisizm)**. İnsanlar kutulara değil, bu çizgiler üzerinde bir yere düşer. MBTI (16 tip) eğlencelidir ama bilimsel desteği zayıftır.",
  { h: "Gelişim" },
  { ul: ["**Piaget:** çocuklar düşünmeyi evrelerle öğrenir.", "**Bağlanma (Bowlby, Ainsworth):** bakım verenle kurulan güven, ilişkileri etkiler.", "**Erikson:** yaşam boyu sekiz dönem; ergenlikte soru 'ben kimim?'"] },
  { h: "Başkalarının gücü" },
  { ul: ["**Uyma (Asch):** insanlar açıkça yanlış cevabı grup verdi diye tekrarlayabildi.", "**İtaat (Milgram):** otorite isteyince birçok kişi rahatsız olsa da devam etti.", "**Seyirci etkisi:** kalabalıkta herkes başkası yardım eder sanır. Acil durumda tek bir kişiyi işaret et: 'Sen, ambulansı ara.'"] },
], [["Kişilik", "Personality"], ["Bağlanma", "Attachment"], ["Uyma", "Conformity"], ["Seyirci etkisi", "Bystander effect"]],
["Beş Büyük: tipler değil, çizgiler.", "Asch uyma, Milgram itaat.", "Acil durumda belirli bir kişiden yardım iste."], [
  Q("Which personality model has the strongest research support?|Hangi kişilik modelinin araştırma desteği en güçlüdür?", "The Big Five|Beş Büyük", ["Zodiac signs|Burçlar", "Blood types|Kan grupları", "MBTI|MBTI"], "MBTI yaygındır ama ölçümü tutarsızdır.|MBTI is popular, but its results are not very consistent."),
  Q("Asch's line experiment showed…|Asch'ın çizgi deneyi neyi gösterdi?", "conformity to a group|gruba uymayı", ["how memory fades|belleğin zayıflamasını", "animal learning|hayvanların öğrenmesini", "dream meanings|rüyaların anlamını"], "Doğru cevap apaçık ortadaydı.|The right answer was obvious."),
  Q("In an emergency with a crowd, you should…|Kalabalıkta acil bir durum olursa ne yapmalısın?", "point to one person and give a clear task|bir kişiyi seçip açık bir görev vermelisin", ["wait for someone else|başkasını beklemelisin", "ask the crowd in general|genel olarak kalabalığa sormalısın", "leave quickly|hemen gitmelisin"], "Sorumluluğun dağılmasını engeller.|It stops responsibility from spreading out."),
  Q("Attachment theory studies…|Bağlanma kuramı neyi inceler?", "bonds between a child and caregivers|çocuk ile bakım veren arasındaki bağı", ["bridges and buildings|köprüleri ve binaları", "email files|e-posta eklerini", "eyesight|görme yetisini"], "Bowlby ve Ainsworth.|Bowlby and Ainsworth.")]),
], { t: "OpenStax Psychology 2e", url: OS("psychology-2e") });

const SO = S("SO", "seviye-sosyoloji", "Sosyoloji", [
T("Sosyolojik bakış", 6, "Sosyoloji, bireyin hayatını içinde yaşadığı toplumla birlikte okur.", [
  { h: "Sosyolojik imgelem (C. Wright Mills)" },
  "Kişisel dertlerle toplumsal sorunlar arasındaki bağı görmek. Bir kişinin işsiz olması kişisel dert, milyonların işsiz olması **toplumsal sorundur**.",
  { h: "Üç büyük kuram" },
  { tbl: [["Kuram", "Soru", "İsim"], ["İşlevselcilik", "Bu kurum toplumu nasıl ayakta tutuyor?", "Durkheim"], ["Çatışma kuramı", "Bundan kim kazanıyor, kim kaybediyor?", "Marx"], ["Sembolik etkileşimcilik", "İnsanlar buna hangi anlamı veriyor?", "Mead, Goffman"]] },
  { ex: "Bir kafeye üç kuramla bak.", a: "**İşlevsel:** insanları buluşturur, iş yaratır. **Çatışma:** barista ile sahibi kazancı nasıl paylaşıyor? **Etkileşimci:** 'kahve içelim mi?' aslında 'konuşalım mı?' demektir." },
], [["Toplum", "Society"], ["Kurum", "Institution"], ["Çatışma kuramı", "Conflict theory"], ["Etkileşim", "Interaction"]],
["Kişisel dert ile toplumsal sorunu bağla.", "İşlev, çatışma, anlam: üç bakış.", "Durkheim, Marx, Mead."], [
  Q("The 'sociological imagination' connects…|'Sosyolojik imgelem' neyi bağlar?", "personal troubles and public issues|kişisel dertlerle toplumsal sorunları", ["dreams and art|rüyalarla sanatı", "maps and weather|haritalarla havayı", "numbers and letters|sayılarla harfleri"], "Kavram C. Wright Mills'indir.|The idea comes from C. Wright Mills."),
  Q("'Who benefits from this?' is a question of…|'Bundan kim kazanıyor?' hangi kuramın sorusudur?", "conflict theory|çatışma kuramının", ["functionalism|işlevselciliğin", "symbolic interactionism|sembolik etkileşimciliğin", "psychoanalysis|psikanalizin"], "Marx'ın düşüncesinden gelir.|It grows out of Marx's work."),
  Q("Which thinker is linked to functionalism?|İşlevselcilik kiminle anılır?", "Émile Durkheim", ["Karl Marx", "George Herbert Mead", "Sigmund Freud"], "Toplumsal dayanışma ve intihar üzerine çalışmalarıyla bilinir.|He is known for his work on social solidarity."),
  Q("Symbolic interactionism looks at…|Sembolik etkileşimcilik neye bakar?", "meanings in everyday interaction|gündelik etkileşimdeki anlamlara", ["only the economy|sadece ekonomiye", "the solar system|Güneş Sistemi'ne", "the law of supply|arz yasasına"], "Bir bakış ya da selam da anlam taşır.|Even a look or a greeting carries meaning.")]),
T("Kültür ve toplumsallaşma", 6, "Balık suyu fark etmez. Kültür de böyledir: başka bir kültürle karşılaşınca görünür olur.", [
  { ul: ["**Değerler:** neyin iyi olduğu. **Normlar:** nasıl davranılacağı. **Simgeler ve dil.**", "**Maddi kültür** (eşya, yemek) ve **manevi kültür** (inanç, kural).", "**Alt kültür:** kendi tarzı olan grup (anime hayranları). **Karşı kültür:** ana değerlere karşı çıkan grup."] },
  { h: "Toplumsallaşma" },
  "Toplumun kurallarını öğrenme süreci: aile, okul, arkadaşlar, medya. Yeni bir ülkeye taşınınca **yeniden toplumsallaşma** yaşarız; önce yaşanan şaşkınlığa **kültür şoku** denir.",
  { h: "İki tutum" },
  { ul: ["**Etnosentrizm:** kendi kültürünü ölçü almak.", "**Kültürel görelilik:** bir davranışı kendi bağlamında anlamaya çalışmak. Anlamak, her şeyi onaylamak demek değildir."] },
], [["Norm", "Norm"], ["Değer", "Value"], ["Toplumsallaşma", "Socialization"], ["Kültürel görelilik", "Cultural relativism"]],
["Değer ne iyi, norm nasıl davranılır.", "Toplumsallaşma ömür boyu sürer.", "Göreli bakmak onaylamak değildir."], [
  Q("Judging other cultures by your own standards is…|Başka kültürleri kendi ölçülerinle yargılamak nedir?", "ethnocentrism|etnosentrizm", ["cultural relativism|kültürel görelilik", "socialization|toplumsallaşma", "a subculture|alt kültür"], "Karşıtı kültürel göreliliktir.|The opposite is cultural relativism."),
  Q("Rules for how to behave are called…|Nasıl davranılacağına dair kurallara ne denir?", "norms|normlar", ["symbols|simgeler", "atoms|atomlar", "classes|sınıflar"], "Sırada beklemek bir normdur.|Waiting in line is a norm."),
  Q("Anime fans with their own style and words are a…|Kendi tarzı ve sözcükleri olan anime hayranları nedir?", "subculture|alt kültür", ["counterculture|karşı kültür", "government|hükümet", "social class|toplumsal sınıf"], "Karşı kültür, ana değerlere karşı çıkar.|A counterculture rejects the main values."),
  Q("Learning the rules of a new country is…|Yeni bir ülkenin kurallarını öğrenmek nedir?", "resocialization|yeniden toplumsallaşma", ["stratification|tabakalaşma", "inflation|enflasyon", "ethnography|etnografi"], "İlk şaşkınlığa kültür şoku denir.|The first confusion is called culture shock.")]),
T("Eşitsizlik ve toplumsal değişim", 7, "Toplumlar kaynakları eşit dağıtmaz. Sosyoloji bunun nasıl sürdüğünü ve nasıl değiştiğini inceler.", [
  { h: "Tabakalaşma" },
  { ul: ["**Kast** (doğumla belirlenir, değişmez) ve **sınıf** (değişebilir) sistemleri.", "**Weber:** eşitsizlik yalnız para değildir: **servet, saygınlık, güç**.", "**Toplumsal hareketlilik:** aileden farklı bir konuma geçmek.", "**Kültürel sermaye (Bourdieu):** dil, tavır, bilgi; okulda ve işte avantaj sağlar."] },
  { h: "Kesişimsellik" },
  "**Kimberlé Crenshaw**'ın kavramı: cinsiyet, ırk, sınıf gibi konumlar üst üste gelir ve tek tek bakınca görünmeyen deneyimler yaratır.",
  { h: "Değişim nasıl olur?" },
  "Teknoloji, çatışma, nüfus ve **toplumsal hareketler** (kadın hakları, sivil haklar, çevre). Hareketler çoğu zaman şu yolu izler: ortaya çıkma → birleşme → kurumsallaşma → sönme ya da başarı.",
], [["Tabakalaşma", "Stratification"], ["Hareketlilik", "Mobility"], ["Saygınlık", "Prestige"], ["Toplumsal hareket", "Social movement"]],
["Weber: servet, saygınlık, güç.", "Kültürel sermaye görünmez bir avantajdır.", "Hareketler ortaya çıkar, birleşir, kurumsallaşır."], [
  Q("For Max Weber, inequality has three parts: wealth, prestige and…|Weber'e göre eşitsizliğin üç yanı: servet, saygınlık ve…", "power|güç", ["height|boy", "language|dil", "luck|şans"], "Marx daha çok üretim araçlarına bakar.|Marx looks mostly at who owns the means of production."),
  Q("Moving from a poor family to a rich position is…|Yoksul bir aileden varlıklı bir konuma geçmek nedir?", "upward mobility|yukarı doğru hareketlilik", ["a caste system|kast sistemi", "downward mobility|aşağı doğru hareketlilik", "a norm|norm"], "Aşağı doğru olanı da vardır.|It can also go downward."),
  Q("Cultural capital includes…|Kültürel sermayeye hangisi girer?", "ways of speaking and knowledge|konuşma biçimi ve bilgi", ["bank loans|banka kredileri", "factory machines|fabrika makineleri", "land taxes|arazi vergileri"], "Kavram Pierre Bourdieu'nündür.|The idea comes from Pierre Bourdieu."),
  Q("Intersectionality looks at…|Kesişimsellik neye bakar?", "how different identities overlap|farklı kimliklerin nasıl üst üste geldiğine", ["road crossings|kavşaklara", "only income|sadece gelire", "the weather|havaya"], "Kimberlé Crenshaw, 1989.|Kimberlé Crenshaw, 1989.")]),
], { t: "OpenStax Introduction to Sociology 3e", url: OS("introduction-sociology-3e") });

const HU = S("HU", "seviye-hukuk", "Hukuk ve devlet", [
T("Devlet ve yönetim biçimleri", 6, "Devlet, belli bir toprakta kural koyma ve uygulama yetkisine sahip örgüttür. Bu not genel bilgi içindir, hukuki tavsiye değildir.", [
  { h: "Kuvvetler ayrılığı (Montesquieu)" },
  { tbl: [["Güç", "Ne yapar", "Örnek"], ["Yasama", "yasa yapar", "TBMM, Kongre"], ["Yürütme", "yasayı uygular", "Cumhurbaşkanı, Başkan"], ["Yargı", "yasayı yorumlar, uyuşmazlığı çözer", "mahkemeler"]] },
  { h: "Yönetim biçimleri" },
  { ul: ["**Demokrasi:** güç halktan gelir; doğrudan ya da temsilî.", "**Cumhuriyet:** devlet başkanı seçilir. **Monarşi:** başta kral / kraliçe vardır; **anayasal monarşide** (İngiltere, Japonya) yetkisi semboliktir.", "**Otoriter yönetim:** güç tek kişide ya da grupta toplanır.", "**Başkanlık:** yürütmenin başı ayrı seçilir (ABD). **Parlamenter:** hükümet meclisten çıkar (Almanya).", "**Federal:** eyaletlerin kendi yetkisi vardır (ABD). **Üniter:** yetki merkezdedir (Türkiye, Fransa)."] },
], [["Yasama", "Legislative branch"], ["Yürütme", "Executive branch"], ["Yargı", "Judicial branch"], ["Anayasa", "Constitution"]],
["Yasama yapar, yürütme uygular, yargı yorumlar.", "Japonya ve İngiltere anayasal monarşidir.", "ABD federal, Türkiye üniterdir."], [
  Q("Which branch makes laws?|Yasaları hangi güç yapar?", "The legislative branch|Yasama", ["The judicial branch|Yargı", "The executive branch|Yürütme", "The press|Basın"], "Meclis ya da kongre.|A parliament or congress."),
  Q("Japan is a…|Japonya nasıl yönetilir?", "constitutional monarchy|anayasal monarşi", ["federal republic|federal cumhuriyet", "absolute monarchy|mutlak monarşi", "city-state|şehir devleti"], "İmparatorun görevi semboliktir.|The emperor's role is symbolic."),
  Q("In a federal state…|Federal devlette…", "power is shared with states or regions|yetki eyaletlerle paylaşılır", ["there are no laws|yasa yoktur", "one city rules alone|tek bir şehir yönetir", "the army makes laws|yasaları ordu yapar"], "ABD, Almanya, Brezilya.|The USA, Germany, Brazil."),
  Q("Separation of powers exists mainly to…|Kuvvetler ayrılığının asıl amacı nedir?", "prevent abuse of power|gücün kötüye kullanılmasını önlemek", ["save money|para tasarrufu", "speed up elections|seçimleri hızlandırmak", "choose judges by age|yargıçları yaşa göre seçmek"], "Güçler birbirini denetler.|The branches check each other.")]),
T("Hukukun temelleri", 6, "Trafik cezasından iş sözleşmesine kadar gündelik hayatın görünmeyen iskeleti.", [
  { ul: ["**Ceza hukuku:** devlet, suç işleyene karşı. Sonuç: hapis, para cezası.", "**Özel (medeni) hukuk:** kişiler arası: sözleşme, kira, boşanma, tazminat.", "**Kıta Avrupası sistemi** (Türkiye, Almanya): yazılı kanunlar esastır. **Common law** (ABD, İngiltere): mahkeme kararları (**içtihat / emsal**) bağlayıcıdır."] },
  { h: "Temel ilkeler" },
  { ul: ["**Masumiyet karinesi:** suçu ispatlanana kadar herkes masumdur.", "**Kanunsuz suç olmaz:** yapıldığı gün suç olmayan şeyden ceza verilmez.", "**İspat ölçüsü:** ceza davasında 'makul şüphenin ötesinde', özel davada daha düşük bir ölçü."] },
  { h: "Geçerli bir sözleşme" },
  { ex: "Kafene kahve makinesi kiralıyorsun. Sözleşmede ne aranır?", a: "**Teklif ve kabul**, tarafların **ehliyeti** (yaş, akıl sağlığı), hukuka uygun **konu**, serbest irade; common law'da ayrıca karşılıklı bir bedel (**consideration**). İmzadan önce süre, fesih ve ceza maddelerini oku." },
], [["Ceza hukuku", "Criminal law"], ["Özel hukuk", "Civil law"], ["Emsal", "Precedent"], ["Sözleşme", "Contract"]],
["Ceza: devlet–suçlu. Özel: kişi–kişi.", "Common law'da emsal bağlar.", "Masumiyet karinesi temeldir."], [
  Q("A dispute about rent is usually a matter of…|Kira anlaşmazlığı genelde hangi hukuka girer?", "civil law|özel hukuka", ["criminal law|ceza hukukuna", "space law|uzay hukukuna", "military law|askerî hukuka"], "İki kişi arasındadır.|It is between two private parties."),
  Q("Presumption of innocence means…|Masumiyet karinesi ne demektir?", "a person is innocent until proven guilty|suçu ispatlanana kadar kişi masumdur", ["everyone must prove innocence|herkes masumluğunu ispatlamalıdır", "children cannot be sued|çocuklara dava açılamaz", "judges are always right|yargıçlar hep haklıdır"], "İspat yükü savcıdadır.|The burden of proof is on the prosecutor."),
  Q("In common law systems, courts must follow…|Common law sisteminde mahkemeler neye uymalıdır?", "precedent|emsal kararlara", ["newspapers|gazetelere", "the mayor|belediye başkanına", "old customs only|sadece eski geleneklere"], "Benzer davada önceki karar yol gösterir.|Earlier decisions guide similar cases."),
  Q("Which is NOT needed for a valid contract?|Geçerli bir sözleşme için hangisi gerekli DEĞİLDİR?", "A lawyer's signature|Bir avukatın imzası", ["Offer and acceptance|Teklif ve kabul", "A legal purpose|Hukuka uygun konu", "Free consent|Serbest irade"], "Avukat faydalıdır, ama genel bir şart değildir.|A lawyer helps, but is not a general requirement.")]),
T("ABD sistemi: Anayasa ve haklar", 7, "California'da yaşıyorsan işine yarayacak temel çerçeve.", [
  { h: "Anayasa (1787)" },
  { ul: ["Üç güç birbirini **denetler ve dengeler**: Başkan veto eder, Kongre üçte iki ile vetoyu aşabilir, Yüksek Mahkeme yasayı anayasaya aykırı bulabilir (**Marbury v. Madison**, 1803).", "**Kongre:** Senato (100 üye, eyalet başına 2) + Temsilciler Meclisi (435, nüfusa göre).", "Federal yasa ile eyalet yasası çelişirse federal üstündür."] },
  { h: "Haklar Bildirgesi (ilk 10 değişiklik, 1791)" },
  { tbl: [["Değişiklik", "Konu"], ["1.", "ifade, din, basın, toplanma özgürlüğü"], ["2.", "silah taşıma"], ["4.", "keyfî arama ve el koymaya karşı koruma"], ["5.", "susma hakkı, adil süreç"], ["6.", "avukat ve hızlı yargılanma hakkı"], ["8.", "zalimane ceza yasağı"]] },
  { h: "Sonraki dönüm noktaları" },
  { ul: ["**13.** (1865): kölelik kaldırıldı. **14.** (1868): eşit koruma. **19.** (1920): kadınlara oy hakkı. **26.** (1971): oy yaşı 18."] },
], [["Denge ve denetleme", "Checks and balances"], ["Değişiklik", "Amendment"], ["Yüksek Mahkeme", "Supreme Court"], ["Adil süreç", "Due process"]],
["Her eyaletin 2 senatörü var.", "1. Değişiklik: ifade ve din özgürlüğü.", "14. Değişiklik: eşit koruma."], [
  Q("How many senators does each US state have?|Her ABD eyaletinin kaç senatörü vardır?", "2", ["1", "10", "It depends on population|Nüfusa göre değişir"], "Nüfusa göre olan Temsilciler Meclisi'dir.|The House of Representatives depends on population."),
  Q("Freedom of speech is in the…|İfade özgürlüğü hangi değişikliktedir?", "First Amendment|Birinci", ["Second Amendment|İkinci", "Fifth Amendment|Beşinci", "Nineteenth Amendment|On dokuzuncu"], "Din, basın ve toplanma özgürlüğü de oradadır.|Religion, press and assembly are there too."),
  Q("The Nineteenth Amendment (1920) gave…|On Dokuzuncu Değişiklik (1920) ne verdi?", "women the right to vote|kadınlara oy hakkı", ["free college|ücretsiz üniversite", "the right to a lawyer|avukat hakkı", "18-year-olds the right to drive|18 yaşındakilere araba kullanma hakkı"], "Türkiye'de genel seçim hakkı 1934'tedir.|In Turkey, women gained the national vote in 1934."),
  Q("Who can declare a US law unconstitutional?|ABD'de bir yasayı kim anayasaya aykırı bulabilir?", "The courts, finally the Supreme Court|Mahkemeler, son olarak Yüksek Mahkeme", ["Any mayor|Herhangi bir belediye başkanı", "The army|Ordu", "Newspapers|Gazeteler"], "Buna yargısal denetim denir.|This is called judicial review.")]),
], { t: "OpenStax American Government 3e", url: OS("american-government-3e") });

const MN = S("MN", "seviye-mantik", "Mantık ve eleştirel düşünme", [
T("Bir argümanın anatomisi", 6, "Mantıkta 'argüman' kavga değildir: **öncüller** + bunlardan çıkan bir **sonuç**.", [
  { f: "Öncül 1: Bütün insanlar ölümlüdür.\nÖncül 2: Sokrates insandır.\nSonuç: Sokrates ölümlüdür." },
  { h: "Geçerli ve sağlam" },
  { ul: ["**Geçerli:** öncüller doğru olsaydı sonuç zorunlu olurdu (biçim doğru).", "**Sağlam:** hem geçerli hem öncülleri gerçekten doğru."] },
  { ex: "'Bütün kuşlar uçar. Penguen kuştur. O hâlde penguen uçar.'", a: "**Geçerli** ama **sağlam değil**: ilk öncül yanlış." },
  { h: "Üç akıl yürütme" },
  { tbl: [["Tür", "Yön", "Kesinlik"], ["Tümdengelim", "genelden özele", "kesin"], ["Tümevarım", "örnekten genele", "olası"], ["En iyi açıklama (abduction)", "belirtiden nedene", "olası; dedektif ve doktorun yöntemi"]] },
], [["Öncül", "Premise"], ["Sonuç", "Conclusion"], ["Tümdengelim", "Deduction"], ["Tümevarım", "Induction"]],
["Argüman = öncüller + sonuç.", "Geçerlilik biçimle, sağlamlık gerçekle ilgilidir.", "Dedektif çoğunlukla en iyi açıklamaya gider."], [
  Q("'All cats are green. Tom is a cat. So Tom is green.' This argument is…|'Bütün kediler yeşildir. Tom kedidir. O hâlde Tom yeşildir.' Bu argüman…", "valid but not sound|geçerli ama sağlam değil", ["sound|sağlam", "invalid|geçersiz", "not an argument|argüman değil"], "Biçim doğru, ilk öncül yanlış.|The form is right, but the first premise is false."),
  Q("Going from many examples to a general rule is…|Birçok örnekten genel kurala gitmek nedir?", "induction|tümevarım", ["deduction|tümdengelim", "a fallacy every time|her zaman safsata", "a definition|tanım"], "Güçlü olabilir ama kesin değildir.|It can be strong, but it is not certain."),
  Q("The statement an argument tries to prove is the…|Bir argümanın kanıtlamaya çalıştığı cümleye ne denir?", "conclusion|sonuç", ["premise|öncül", "example|örnek", "question|soru"], "'O hâlde, bu yüzden' gibi sözler onu gösterir.|Words like 'so' and 'therefore' point to it."),
  Q("A detective who picks the best explanation for the clues uses…|İpuçlarına en iyi açıklamayı seçen dedektif hangi yöntemi kullanır?", "abduction|en iyi açıklamaya çıkarım", ["pure deduction|saf tümdengelim", "addition|toplama", "luck only|sadece şans"], "Sherlock Holmes buna 'deduction' der, ama çoğu aslında budur.|Sherlock Holmes calls it deduction, but most of it is this.")]),
T("Koşullar ve doğruluk", 6, "'Eğer … ise' cümleleri en çok hata yaptığımız yerdir.", [
  { h: "P ise Q" },
  { tbl: [["Çıkarım", "Biçim", "Geçerli mi?"], ["Modus ponens", "P ise Q. P. → Q", "✓"], ["Modus tollens", "P ise Q. Q değil. → P değil", "✓"], ["Ardılı onaylama", "P ise Q. Q. → P", "✗"], ["Öncülü reddetme", "P ise Q. P değil. → Q değil", "✗"]] },
  { ex: "'Yağmur yağarsa yer ıslanır. Yer ıslak.' Yağmur yağdı mı?", a: "Kesin değil: biri yeri yıkamış olabilir. Bu, **ardılı onaylama** hatasıdır." },
  { h: "Gerekli ve yeterli" },
  { ul: ["**Gerekli:** o olmadan olmaz (ateş için oksijen).", "**Yeterli:** o varsa kesin olur (kare olmak, dikdörtgen olmak için yeterlidir)."] },
  { h: "Ve, veya, değil" },
  "**De Morgan:** 'A ve B değil' = 'A değil **veya** B değil'. Programlamada da aynen kullanılır.",
], [["Koşul", "Conditional"], ["Gerekli koşul", "Necessary condition"], ["Yeterli koşul", "Sufficient condition"], ["Değilleme", "Negation"]],
["Q'dan P'ye geri gidemezsin.", "Q yoksa P de yoktur.", "Gerekli ile yeterli farklıdır."], [
  Q("If it is a dog, it is an animal. It is not an animal. So…|Köpekse hayvandır. Hayvan değil. O hâlde…", "it is not a dog|köpek değildir", ["it is a dog|köpektir", "we know nothing|hiçbir şey bilinmez", "it is a cat|kedidir"], "Modus tollens.|This is modus tollens."),
  Q("If you study, you pass. You passed. Did you study?|Çalışırsan geçersin. Geçtin. Çalıştın mı?", "We cannot be sure|Emin olamayız", ["Yes, certainly|Evet, kesinlikle", "No, certainly|Hayır, kesinlikle", "Only on Monday|Sadece pazartesi"], "Başka bir nedenle de geçmiş olabilirsin.|You may have passed for another reason."),
  Q("Oxygen is ___ for fire.|Oksijen ateş için ___ koşuldur.", "necessary but not sufficient|gerekli ama yeterli olmayan", ["sufficient but not necessary|yeterli ama gerekli olmayan", "both necessary and sufficient|hem gerekli hem yeterli olan", "neither|ikisi de olmayan"], "Yakıt ve ısı da gerekir.|You also need fuel and heat."),
  Q("The opposite of 'I drink coffee and tea' is…|'Kahve ve çay içerim' cümlesinin değili nedir?", "I don't drink coffee or I don't drink tea|Kahve içmem veya çay içmem", ["I drink nothing|Hiçbir şey içmem", "I drink only tea|Sadece çay içerim", "I love coffee|Kahveyi severim"], "De Morgan kuralı.|This is De Morgan's rule.")]),
T("Safsatalar ve zihin tuzakları", 7, "Kötü argümanı tanımak, iyi argüman kurmanın yarısıdır.", [
  { tbl: [["Safsata", "Ne yapar", "Örnek"], ["Ad hominem", "fikre değil kişiye saldırır", "'Sen daha 18 yaşındasın, ne anlarsın?'"], ["Korkuluk adam", "karşı görüşü çarpıtır", "'Daha az araba' → 'Demek herkes yürüsün istiyorsun'"], ["Yanlış ikilem", "sadece iki seçenek varmış gibi", "'Ya bizdensin ya düşman'"], ["Kaygan zemin", "kanıtsız felaket zinciri", "'Bir gün geç kalırsan işini kaybedersin'"], ["Otoriteye başvurma", "konu dışı uzman", "'Ünlü oyuncu bu vitamini öneriyor'"], ["Döngüsel", "sonucu öncül yapar", "'Doğru söylüyorum, çünkü yalan söylemem'"]] },
  { h: "Bilişsel yanlılıklar" },
  { ul: ["**Doğrulama yanlılığı:** sadece bize uyan kanıtı görmek.", "**Çıpalama:** ilk duyduğun sayıya takılmak (üstü çizili eski fiyat).", "**Batık maliyet:** 'O kadar para verdim, bırakamam.' Geçmişte harcanan geri gelmez; geleceğe göre karar ver.", "**Hayatta kalma yanlılığı:** sadece başaranlara bakmak."] },
  { tip: "En güçlü alışkanlık: 'Fikrimi ne değiştirirdi?' diye sormak. Cevap 'hiçbir şey' ise bu bir inançtır, sonuç değil." },
], [["Safsata", "Fallacy"], ["Yanlılık", "Bias"], ["Batık maliyet", "Sunk cost"], ["Korkuluk adam", "Straw man"]],
["Kişiye değil, fikre bak.", "Batık maliyet geri gelmez.", "Kendine karşı kanıt ara."], [
  Q("'You are too young to understand taxes' is an example of…|'Vergiden anlamak için çok gençsin' neye örnektir?", "ad hominem", ["a sound argument|sağlam argümana", "a straw man|korkuluk adama", "induction|tümevarıma"], "Fikre değil, kişiye yöneliktir.|It attacks the person, not the idea."),
  Q("'I already paid for the movie, so I must finish it, even though it's bad.' This is the…|'Film kötü ama parasını verdim, bitirmeliyim.' Bu hangi hatadır?", "sunk cost fallacy|batık maliyet", ["false dilemma|yanlış ikilem", "slippery slope|kaygan zemin", "bandwagon|sürü etkisi"], "Para her iki durumda da gitti.|The money is gone either way."),
  Q("Looking only for evidence that agrees with you is…|Sadece sana uyan kanıtı aramak nedir?", "confirmation bias|doğrulama yanlılığı", ["anchoring|çıpalama", "deduction|tümdengelim", "a paradox|paradoks"], "Çözüm: karşı kanıtı bilerek ara.|The cure is to look for opposing evidence on purpose."),
  Q("'Either we ban phones or students learn nothing.' This is…|'Ya telefonları yasaklarız ya öğrenciler hiçbir şey öğrenmez.' Bu nedir?", "a false dilemma|yanlış ikilem", ["circular reasoning|döngüsel akıl yürütme", "modus tollens", "a definition|tanım"], "Arada birçok seçenek var.|There are many options in between.")]),
], { t: "OpenStax Introduction to Philosophy, mantık bölümü", url: OS("introduction-philosophy") });

const PZ = S("PZ", "seviye-isletme", "İşletme ve pazarlama", [
T("İş fikrinden iş modeline", 7, "İyi fikir tek başına iş değildir. İş modeli şunu cevaplar: **kime, ne veriyorsun ve nasıl para kazanıyorsun?**", [
  { h: "Temel sorular" },
  { ul: ["**Değer önerisi:** müşteri neden rakibi değil seni seçsin?", "**Müşteri kesimi:** 'herkes' bir cevap değildir.", "**Gelir ve gider:** para nereden gelir, nereye gider?"] },
  { h: "SWOT" },
  { tbl: [["", "Olumlu", "Olumsuz"], ["İç", "Güçlü yanlar (S)", "Zayıf yanlar (W)"], ["Dış", "Fırsatlar (O)", "Tehditler (T)"]] },
  { h: "Başabaş noktası" },
  { f: "başabaş adet = sabit gider ÷ (fiyat − değişken gider)" },
  { ex: "Aylık sabit gider 9.000 $, bir içecek 6 $, malzemesi 1,50 $. Kaç içecek satmalısın?", a: "9.000 ÷ 4,50 = ayda **2.000** içecek, günde yaklaşık **67**. Altında zarar, üstünde kâr." },
  { h: "ABD'de şirket türleri (genel)" },
  { ul: ["**Sole proprietorship:** kolay kurulur, ama borçtan kişisel olarak sorumlusun.", "**LLC:** kişisel malvarlığını işten ayırır, vergisi esnektir.", "**Corporation:** hisseli, kuralları daha ağır. Seçmeden önce bir uzmana danış."] },
], [["Değer önerisi", "Value proposition"], ["Sabit gider", "Fixed cost"], ["Değişken gider", "Variable cost"], ["Başabaş", "Break-even"]],
["Kime, ne, nasıl para?", "Başabaş = sabit ÷ (fiyat − değişken).", "SWOT: iç S/W, dış O/T."], [
  Q("Fixed costs $6,000, price $5, variable cost $2. Break-even units?|Sabit gider 6.000 $, fiyat 5 $, değişken gider 2 $. Başabaş kaç adet?", "2,000|2.000", ["1,200|1.200", "3,000|3.000", "857|857"], "6.000 ÷ 3.|6,000 ÷ 3."),
  Q("In SWOT, a new competitor next door is a…|SWOT'ta yan tarafa açılan yeni rakip nedir?", "threat|tehdit", ["strength|güçlü yan", "weakness|zayıf yan", "opportunity|fırsat"], "Dış ve olumsuz.|It is external and negative."),
  Q("Which is a variable cost for a café?|Bir kafe için hangisi değişken giderdir?", "Milk|Süt", ["Rent|Kira", "Insurance|Sigorta", "The sign outside|Dış tabela"], "Satış arttıkça artar.|It rises with sales."),
  Q("A value proposition explains…|Değer önerisi neyi açıklar?", "why customers should choose you|müşterinin neden seni seçeceğini", ["how to pay tax|verginin nasıl ödeneceğini", "who owns the building|binanın kimin olduğunu", "the opening hours only|sadece çalışma saatlerini"], "Rakipten farkını söyler.|It states how you differ from rivals.")]),
T("Pazarlama: 4P ve marka", 6, "Pazarlama yalnız reklam değildir; ürünün kendisinden başlar.", [
  { h: "4P" },
  { ul: ["**Product (ürün):** hangi ihtiyacı karşılıyor?", "**Price (fiyat):** maliyete, rakibe ya da **algılanan değere** göre.", "**Place (yer):** konum, çevrim içi, paket servis.", "**Promotion (tanıtım):** reklam, sosyal medya, etkinlik."] },
  { h: "STP" },
  "**Segmentasyon** (pazarı böl) → **Hedefleme** (birini seç) → **Konumlandırma** (akılda nasıl kalacaksın?).",
  { ex: "'Kitap ve kutu oyunu seven öğrenciler için karanlık fantezi temalı kafe' hangi adımları içeriyor?", a: "Segment: öğrenciler ve oyun severler. Hedef: bu grup. Konum: 'sıradan kahveci değil, içinde vakit geçirilen bir dünya'." },
  { h: "Marka" },
  "Marka logo değil, insanların aklındaki **sözdür**. Tutarlılık (renk, ses, hizmet) güven yaratır.",
  { h: "Sayılar" },
  { ul: ["**CAC:** bir müşteri kazanmanın maliyeti. **LTV:** bir müşterinin toplam kazandırdığı. Sağlıklı işte LTV, CAC'nin birkaç katıdır.", "Sadakat kartı işe yarar, çünkü eski müşteriyi tutmak genelde yenisini bulmaktan ucuzdur."] },
], [["Hedef kitle", "Target audience"], ["Konumlandırma", "Positioning"], ["Marka", "Brand"], ["Sadakat", "Loyalty"]],
["4P: ürün, fiyat, yer, tanıtım.", "STP: böl, seç, konumlan.", "LTV, CAC'den belirgin yüksek olmalı."], [
  Q("Which is NOT one of the 4 Ps?|Hangisi 4P'den biri DEĞİLDİR?", "Profit|Kâr", ["Price|Fiyat", "Place|Yer", "Promotion|Tanıtım"], "Dördüncüsü Product (ürün).|The fourth is Product."),
  Q("Choosing one customer group to serve is called…|Hizmet edilecek bir müşteri grubu seçmeye ne denir?", "targeting|hedefleme", ["positioning|konumlandırma", "auditing|denetim", "accounting|muhasebe"], "Önce böl, sonra seç, sonra konumlan.|First segment, then target, then position."),
  Q("CAC is $20 and LTV is $15. This business…|CAC 20 $, LTV 15 $. Bu iş…", "loses money on each customer|her müşteride zarar eder", ["is very healthy|çok sağlıklıdır", "has no customers|müşterisi yoktur", "breaks even|başabaştır"], "20 harcayıp 15 kazanıyor.|It spends 20 to earn 15."),
  Q("A brand is best described as…|Marka en iyi nasıl tanımlanır?", "what people think and expect of you|insanların senden ne düşündüğü ve beklediği", ["only the logo|sadece logo", "the tax number|vergi numarası", "the building|bina"], "Logo onun yalnızca işaretidir.|The logo is only its sign.")]),
T("Yönetim ve ekip", 6, "Bir kafenin en büyük gideri de en büyük gücü de insanlarıdır.", [
  { h: "Dört yönetim işlevi" },
  "**Planlama → örgütleme → yöneltme (liderlik) → kontrol.** Kontrolden gelen bilgi yeni planı besler.",
  { h: "Motivasyon" },
  { ul: ["**Maslow:** temel ihtiyaçlar karşılanmadan üstleri zor çalışır.", "**Herzberg:** maaş ve koşullar kötüyse **mutsuz** eder; ama asıl **motive** eden başarı, sorumluluk ve gelişimdir.", "**Öz belirleme:** özerklik, yetkinlik, bağ."] },
  { h: "Süreç iyileştirme" },
  { ul: ["**PDCA:** planla, uygula, kontrol et, önlem al.", "**Darboğaz:** sistemin hızını en yavaş adım belirler.", "**Kök neden (5 Neden):** 'Neden?' diye beş kez sor."] },
  { ex: "Kafede sıra uzuyor. Kasada sipariş 20 sn, espresso 60 sn, teslim 10 sn. Ne yaparsın?", a: "Darboğaz **espresso**. İkinci kasiyer işe yaramaz; ikinci bir makine başı ya da işi bölmek (süt ve şat ayrı kişide) gerekir." },
  { h: "Geri bildirim" },
  "Kişiye değil **davranışa** yönelik, somut ve zamanında: 'Dün üç bardak yanlış çıktı, birlikte bakalım mı?'",
], [["Darboğaz", "Bottleneck"], ["Motivasyon", "Motivation"], ["Kök neden", "Root cause"], ["Geri bildirim", "Feedback"]],
["Planla, örgütle, yönelt, kontrol et.", "Hızı darboğaz belirler.", "Geri bildirim davranışa yönelik olur."], [
  Q("Ordering takes 20 s, making 60 s, handing over 10 s. The bottleneck is…|Sipariş 20 sn, hazırlama 60 sn, teslim 10 sn. Darboğaz hangisidir?", "making|hazırlama", ["ordering|sipariş", "handing over|teslim", "all of them|hepsi"], "En yavaş adım hızı belirler.|The slowest step sets the pace."),
  Q("According to Herzberg, what truly motivates people?|Herzberg'e göre insanları asıl ne motive eder?", "Achievement and growth|Başarı ve gelişim", ["Only salary|Sadece maaş", "A new chair|Yeni bir sandalye", "Strict rules|Sıkı kurallar"], "Maaşın azlığı mutsuz eder, ama tek başına motive etmez.|Low pay causes unhappiness, but pay alone does not motivate."),
  Q("Good feedback talks about…|İyi geri bildirim neden söz eder?", "specific behavior|belirli bir davranıştan", ["someone's personality|birinin kişiliğinden", "rumors|söylentilerden", "last year only|sadece geçen yıldan"], "Somut ve zamanında olmalı.|It should be concrete and timely."),
  Q("PDCA stands for…|PDCA'nın açılımı nedir?", "Plan, Do, Check, Act|Planla, Uygula, Kontrol et, Önlem al", ["Pay, Deliver, Cook, Ask|Öde, Teslim et, Pişir, Sor", "Price, Demand, Cost, Asset|Fiyat, Talep, Maliyet, Varlık", "People, Data, Code, App|İnsan, Veri, Kod, Uygulama"], "Sürekli iyileştirme döngüsüdür.|It is a cycle of continuous improvement.")]),
], { t: "OpenStax Introduction to Business", url: OS("introduction-business") });

export default [PS, SO, HU, MN, PZ];
