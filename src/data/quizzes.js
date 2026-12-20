import { JAPANESE } from "./japanese.js";
import { ACCT1A } from "./acct1a.js";
import { PHYSICS_QUIZZES } from "./physics.js";
import { MORE_LESSONS } from "./lessons-more.js";
import { ZH_QUIZZES } from "./chinese.js";
/* What do I know?: tüm sorular burada.
   Yeni test eklemek için listeye bir nesne daha ekle:
   {id:"tarih-2", code:"TA", subject:"Dünya tarihi", level:1, lesson:"Ders 2", title:"...", doc:"(isteğe bağlı link)",
    qs:[ {q:"Soru", ok:"Doğru cevap", no:["Yanlış 1","Yanlış 2","Yanlış 3"], why:"Kısa açıklama"} ]}
   level = seviye (1 = başlangıç, 2 = orta, 3 = ileri). id her test için farklı olmalı. */
export const QUIZZES = [
...ACCT1A,
{id:"ingilizce-1",code:"EN",subject:"İngilizce",level:1,lesson:"Ders 1",title:"Small mistakes that make a big difference",doc:"https://claude.ai/artifact/PhJ4pmMkFgjgzjdLXxdGTn",qs:[
{q:"Which sentence is correct in writing?",ok:"I want to improve myself.",no:["I wanna improve myself.","I want improve myself.","I wanna to improve myself."],why:"\"Wanna\" is spoken English. In writing, use \"want to\"."},
{q:"I want to be ___ intellectual person.",ok:"an",no:["a","the","—"],why:"Use \"an\" before a vowel sound: an intellectual, an idea, an apple."},
{q:"She studies at ___ university.",ok:"a",no:["an","—","the a"],why:"\"University\" starts with a \"you\" sound, so we say \"a university\"."},
{q:"Which spelling is correct?",ok:"subject",no:["subjact","subjekt","sabject"],why:"subject = konu, ders."},
{q:"In writing, \"gonna\" becomes…",ok:"going to",no:["got to","want to","have to"],why:"gonna → going to, wanna → want to, gotta → have to."},
{q:"\"habit\" in Turkish is…",ok:"alışkanlık",no:["hedef","çaba","ilerleme"],why:"Reading every day is a good habit (alışkanlık)."},
{q:"\"effort\" in Turkish is…",ok:"çaba",no:["bilgi","merak","günlük"],why:"Learning needs time and effort (çaba)."}]},
{id:"tarih-1",code:"TA",subject:"Dünya tarihi",level:1,lesson:"Ders 1",title:"The big picture of human history",doc:"https://claude.ai/artifact/SoYBXFYDCphfPnUzPCmvqG",qs:[
{q:"Which is older: 800 BC or 1200 BC?",ok:"1200 BC",no:["800 BC","They are the same age","We cannot know"],why:"In BC, bigger numbers are earlier."},
{q:"The Battle of Malazgirt was in 1071. Which century is that?",ok:"The 11th century",no:["The 10th century","The 12th century","The 1st century"],why:"The 1000s are the 11th century."},
{q:"What is prehistory (tarih öncesi)?",ok:"The time before writing",no:["The time before Christ","The time before the first cities","The time before the Ottomans"],why:"Writing began about 3200 BC in Mesopotamia. Before that is prehistory."},
{q:"An Ottoman tax record from 1530 is a…",ok:"primary source",no:["secondary source","prehistoric source"],why:"It comes from the time itself, so it is primary (birincil)."},
{q:"Where and when did Homo sapiens first appear?",ok:"In Africa, about 300,000 years ago",no:["In Europe, about 45,000 years ago","In Mesopotamia, about 3200 BC","In Asia, about 70,000 years ago"],why:"Later, about 60,000–70,000 years ago, small groups left Africa."},
{q:"Why is Göbekli Tepe so important?",ok:"Hunter-gatherers built big temples there about 11,500 years ago, before farming and cities",no:["It is the first city with writing","The Romans built it as a fortress","It is the oldest pyramid in the world"],why:"It showed that big temples can come before farming and cities."}]},
{id:"matematik-1",code:"MA",subject:"Matematik",level:1,lesson:"Ders 1",title:"Numbers and the number line",doc:"https://claude.ai/artifact/CC9MDGy3TxsDAf5sUKZ2yY",qs:[
{q:"-7 + 10 = ?",ok:"3",no:["-17","17","-3"],why:"Start at -7 and move 10 steps right."},
{q:"4 − 9 = ?",ok:"-5",no:["5","-13","13"],why:"Start at 4 and move 9 steps left."},
{q:"6 − (−4) = ?",ok:"10",no:["2","-10","-2"],why:"Minus a negative is plus: 6 + 4 = 10."},
{q:"(−5) × (−5) = ?",ok:"25",no:["-25","10","-10"],why:"Negative times negative is positive."},
{q:"3 + 4 × 2 = ?",ok:"11",no:["14","24","10"],why:"Multiply first: 4 × 2 = 8, then 3 + 8."},
{q:"10 − 2² × 3 = ?",ok:"-2",no:["24","4","18"],why:"2² = 4, then 4 × 3 = 12, then 10 − 12 = -2."},
{q:"Morning: -6°C. By noon it is 9 degrees warmer. In the evening it falls 5 degrees. Evening temperature?",ok:"-2°C",no:["8°C","2°C","-10°C"],why:"-6 + 9 = 3, then 3 − 5 = -2."},
{q:"Are (−2)² and −2² the same?",ok:"No: (−2)² = 4 but −2² = −4",no:["Yes, both are 4","Yes, both are −4","No: (−2)² = −4 but −2² = 4"],why:"The exponent comes before the minus sign: −2² = −(2 × 2)."}]},
{id:"jeoloji-1",code:"JE",subject:"Jeoloji",level:1,lesson:"Ders 1",title:"Inside the Earth",qs:[
{q:"Which layer do we live on?",ok:"The crust (yer kabuğu)",no:["The mantle","The outer core","The inner core"],why:"The crust is only about 5 to 70 km thick."},
{q:"Is the mantle liquid or solid?",ok:"Solid, but it moves very slowly",no:["Liquid, like water","Gas","Empty inside"],why:"It moves like very thick honey over millions of years."},
{q:"Which layer makes Earth's magnetic field?",ok:"The outer core",no:["The crust","The mantle","The inner core"],why:"Liquid iron and nickel move in the outer core. That is why a compass works."},
{q:"Why is the inner core solid, even though it is very hot?",ok:"The pressure is enormous",no:["It is actually cold","It is made of ice","It is made of light rock"],why:"Huge pressure (basınç) keeps the iron solid at 5,000–6,000 °C."},
{q:"How do scientists know about the layers?",ok:"From seismic waves of earthquakes",no:["People dug holes down to the core","Volcanoes bring up the core","From satellite photos"],why:"Seismic waves change speed and direction in each layer, like an X-ray."},
{q:"How deep is the deepest hole ever dug?",ok:"About 12 km",no:["About 120 km","About 1,200 km","About 2,900 km"],why:"It is in Russia, and it is still only in the crust."}]},
{id:"finans-1",code:"FI",subject:"Finans",level:1,lesson:"Ders 1",title:"Money basics: budget",qs:[
{q:"What is income (gelir)?",ok:"Money that comes in, like a salary",no:["Money that goes out, like rent","Money you owe the bank","Money you keep under the bed"],why:"Expenses (giderler) are money that goes out."},
{q:"Netflix is a…",ok:"want (istek)",no:["need (ihtiyaç)","saving (birikim)","debt (borç)"],why:"You can live without it, so it is a want."},
{q:"Your electricity bill is a…",ok:"need (ihtiyaç)",no:["want (istek)","saving (birikim)","income (gelir)"],why:"Needs are rent, food, transport and bills."},
{q:"Ayşe earns 30,000 TL. With the 50/30/20 rule, how much should she save?",ok:"6,000 TL",no:["9,000 TL","15,000 TL","3,000 TL"],why:"20% of 30,000 = 6,000 TL."},
{q:"Ali earns 40,000 TL. With 50/30/20, how much goes to wants?",ok:"12,000 TL",no:["20,000 TL","8,000 TL","10,000 TL"],why:"30% of 40,000 = 12,000 TL."},
{q:"What does \"pay yourself first\" mean?",ok:"Put money into savings on payday, before you spend",no:["Buy yourself something nice on payday","Pay all your debts at the end of the year","Spend first, then save what is left"],why:"If you wait until the end of the month, usually nothing is left."}]},
{id:"biyoloji-1",code:"Bİ",subject:"Biyoloji",level:1,lesson:"Ders 1",title:"What is life?",qs:[
{q:"What is the smallest living unit?",ok:"The cell (hücre)",no:["The atom","The organ","DNA"],why:"Bacteria are only one cell."},
{q:"Fire grows and uses energy. Why is it not alive?",ok:"It is not made of cells",no:["It is too hot","It does not move","It is not green"],why:"Living things are made of cells, reproduce and keep their inside stable."},
{q:"What is one difference between a bacteria cell and your cell?",ok:"A bacteria cell has no nucleus",no:["A bacteria cell is bigger","Your cell has no DNA","A bacteria cell has no DNA"],why:"Bacteria are prokaryotic; your cells are eukaryotic, with a nucleus (çekirdek)."},
{q:"What does \"reproduce\" (üremek) mean?",ok:"To make new living things like itself",no:["To grow bigger","To use energy","To react to the world"],why:"Every living thing makes new living things like itself."},
{q:"True or false: a plant does not respond to its world.",ok:"False",no:["True"],why:"A plant turns to the light. That is a response (tepki)."},
{q:"About how many cells are in your body?",ok:"About 37 trillion",no:["About 37 million","About 37 thousand","About 370"],why:"37 trillion = 37 trilyon."},
{q:"Why are viruses \"at the edge of life\"?",ok:"They have genes but need a cell to copy themselves",no:["They are made of many cells","They make food from sunlight","They are a kind of bacteria"],why:"Without a cell, a virus cannot live or copy itself."}]},
{id:"inanclar-1",code:"İN",subject:"Dinler ve felsefe",level:1,lesson:"Ders 1",title:"The big map of beliefs",qs:[
{q:"Monotheism means…",ok:"one God",no:["many gods","no God","God is nature"],why:"Polytheism = many gods, like ancient Greece."},
{q:"Deism says…",ok:"God made the world but does not act in it now",no:["God and nature are the same thing","We cannot know if God exists","There are many gods"],why:"Many thinkers of the 1700s believed this."},
{q:"Spinoza's pantheism says…",ok:"God and nature are the same thing",no:["There is no God","God made the world and left","There are two gods"],why:"Pan = all, theos = God."},
{q:"Agnosticism says…",ok:"We cannot know if God exists",no:["I do not believe a God exists","God exists and cares about us","Life has no meaning"],why:"Thomas Huxley made up the word in 1869."},
{q:"Nihilism is mainly a question about…",ok:"meaning",no:["God","the afterlife","worship"],why:"A nihilist says life has no built-in meaning or value."},
{q:"\"belief\" in Turkish is…",ok:"inanç",no:["ibadet","şüphe","ahiret"],why:"worship = ibadet, doubt = şüphe, afterlife = ahiret."}]},
{id:"iktisat-1",code:"İK",subject:"İktisat",level:1,lesson:"Ders 1",title:"Scarcity and choice",doc:"https://claude.ai/artifact/CKvDYnB1Y5chvASjEhdAhj",qs:[
{q:"What is the basic problem that economics studies?",ok:"Scarcity: wants are unlimited, resources are limited",no:["Inflation","Taxes","How banks work"],why:"Because of scarcity (kıtlık), everyone must choose."},
{q:"Elif has 500 TL. She buys a concert ticket instead of shoes. What is her opportunity cost?",ok:"The shoes she did not buy",no:["500 TL","The concert ticket","Nothing"],why:"Opportunity cost = the best thing you give up."},
{q:"A 2,000 TL fine for parking on the sidewalk is a…",ok:"negative incentive",no:["positive incentive","trade-off","market economy"],why:"It punishes a behavior so people stop doing it."},
{q:"\"Why did bread prices in all of Turkey go up 40%?\" is a…",ok:"macro question",no:["micro question"],why:"The whole country = macroeconomics."},
{q:"\"Why is this bakery cheaper than the one next door?\" is a…",ok:"micro question",no:["macro question"],why:"One shop, one market = microeconomics."},
{q:"What kind of economy is Turkey today?",ok:"Mixed economy",no:["Planned economy","Pure market economy","No economy"],why:"Mostly markets, with some government role."},
{q:"\"There is no such thing as a free lunch\" means…",ok:"Everything has a cost, even if you do not pay money",no:["Restaurants never give free food","Lunch is the most expensive meal","Only rich people eat lunch"],why:"Someone always gives up something."}]},
{id:"latince-1",code:"LA",subject:"Latince",level:1,lesson:"Ders 1",title:"Sounds, first words, and \"est\"",doc:"https://claude.ai/artifact/UeP4u6swpTbhg2tzjaSbUA",qs:[
{q:"How do you say \"Caesar\" the Classical way?",ok:"Kaysar",no:["Sezar","Çezar","Keser"],why:"c is always k, and ae sounds like ay."},
{q:"How do you say \"via\" (road)?",ok:"wia",no:["via","fia","bia"],why:"Latin v sounds like English w."},
{q:"Terra magna est.",ok:"The land is big.",no:["The water is good.","The road is small.","The girl is big."],why:"terra = land, magna = big, est = is."},
{q:"\"The woman is good\" in Latin is…",ok:"Femina bona est.",no:["Puella bona est.","Femina parva est.","Rosa bona est."],why:"femina = woman, bona = good. puella = girl."},
{q:"Vita brevis est.",ok:"Life is short.",no:["Life is good.","The road is long.","The rose is small."],why:"Hayat kısadır."},
{q:"\"aquarium\" comes from which Latin word?",ok:"aqua",no:["vita","terra","patria"],why:"aqua = water (su)."},
{q:"How do you say \"the\" in Latin?",ok:"Latin has no word for \"a\" or \"the\"",no:["est","et","non"],why:"Like Turkish, Latin has no \"the\"."}]},
{id:"turkce-1",code:"TR",subject:"İleri Türkçe",level:1,lesson:"1. ders",title:"\"de\", \"ki\" ve \"mi\" yazımı",doc:"https://claude.ai/artifact/UzV7qgTvXgk2Ytc9zk8ZAF",qs:[
{q:"Hangisi doğru yazılmış?",ok:"Ben de seninle sinemaya geleceğim.",no:["Bende seninle sinemaya geleceğim.","Ben'de seninle sinemaya geleceğim.","Ben te seninle sinemaya geleceğim."],why:"\"dahi\" anlamındaki bağlaç \"de\" ayrı yazılır."},
{q:"Hangisi doğru yazılmış?",ok:"Evdeki kitapları getirdin mi?",no:["Evde ki kitapları getirdin mi?","Evdeki kitapları getirdinmi?","Evde ki kitapları getirdinmi?"],why:"İlgi eki \"-ki\" bitişik, soru eki \"mi\" ayrı yazılır."},
{q:"Hangisi doğru yazılmış?",ok:"Kitap da masanın üstündeydi.",no:["Kitap ta masanın üstündeydi.","Kitapda masanın üstündeydi.","Kitap'da masanın üstündeydi."],why:"Bağlaç \"de/da\" asla \"te/ta\" olmaz."},
{q:"Hangisi doğru yazılmış?",ok:"Yarın toplantıya gelecek misin?",no:["Yarın toplantıya gelicek misin?","Yarın toplantıya gelecekmisin?","Yarın toplantıya gelicekmisin?"],why:"\"gelicek\" konuşma dilidir; soru eki ayrı yazılır, sonraki ekler ona bitişir."},
{q:"\"Öyle yorgundum ki eve gelir gelmez uyudum.\" Bu cümle…",ok:"doğru yazılmış",no:["yanlış: \"yorgundumki\" olmalı","yanlış: \"yorgundum-ki\" olmalı"],why:"Buradaki \"ki\" bağlaçtır, ayrı yazılır."},
{q:"Hangisi doğru yazılmış?",ok:"Ahmet de bu fikre katılıyor.",no:["Ahmet'de bu fikre katılıyor.","Ahmet'te bu fikre katılıyor.","Ahmetde bu fikre katılıyor."],why:"Bağlaç \"de\" özel isimden sonra da ayrı yazılır ve kesme işareti almaz."},
{q:"Hangisi doğru yazılmış?",ok:"Sana bir şey söylemek istiyorum ama yalnız kalmak istemiyorum.",no:["Sana birşey söylemek istiyorum ama yanlız kalmak istemiyorum.","Sana birşey söylemek istiyorum ama yalnız kalmak istemiyorum.","Sana bir şey söylemek istiyorum ama yanlız kalmak istemiyorum."],why:"\"bir şey\" ayrı yazılır; \"yalnız\" kelimesi \"yalın\"dan gelir."},
{q:"Hangisi her zaman bitişik yazılır?",ok:"belki",no:["ben de","geldin mi","duydum ki"],why:"Kalıplaşmış olanlar bitişik: belki, çünkü, sanki, halbuki, mademki."}]},
{id:"osmanlica-1",code:"OS",subject:"Osmanlıca",level:1,lesson:"Ders 1",title:"Elif ve \"be ailesi\"",doc:"https://claude.ai/artifact/HwHtjGAZEi1kv9jCNuEfED",qs:[
{q:"ت harfi hangi sesi verir?",ok:"t",no:["b","n","s"],why:"Te: üstünde iki nokta."},
{q:"ث harfi hangi sesi verir?",ok:"s",no:["t","p","n"],why:"Se: üstünde üç nokta, sadece Arapça kelimelerde."},
{q:"پ harfi hangi sesi verir?",ok:"p",no:["b","t","s"],why:"Pe: altında üç nokta, Farsçadan gelir."},
{q:"بابا nasıl okunur?",ok:"baba",no:["binâ","bâb","tâb"],why:"Sağdan sola: b-a-b-a."},
{q:"ثابت nasıl okunur?",ok:"sâbit",no:["sebât","nebât","tâb"],why:"Elif ilk hecede, uzun \"â\" orada."},
{q:"نبات ne demek?",ok:"bitki",no:["kapı","oğul","güç"],why:"nebât = bitki; \"nebatat\" = bitkiler."},
{q:"باب ne demek?",ok:"kapı",no:["baba","bitki","sebat"],why:"Bâb-ı Âlî = Yüce Kapı."},
{q:"Osmanlıca hangi yöne okunur?",ok:"Sağdan sola",no:["Soldan sağa","Yukarıdan aşağı","Aşağıdan yukarı"],why:"Kitaplar da bizim arka kapak dediğimiz yerden açılır."},
{q:"بابا neden iki parçaya ayrılmış gibi görünür?",ok:"Elif kendinden sonraki harfe bağlanmaz",no:["Kelime iki ayrı kelimedir","Be harfi bağlanmaz","Kısa ünlüler yazılmaz"],why:"Her elifden sonra yazı yeni bir parça olarak başlar: با + با."}]},
{id:"japonca-1",code:"JA",subject:"Japonca",level:1,lesson:"Lesson 1",title:"Meeting someone (tanışma)",doc:"https://claude.ai/artifact/NRzbVqwMS3LmE9sXf3Us1D",qs:[
{q:"How do you read か?",ok:"ka",no:["ki","ku","ko"],why:"か ka, き ki, く ku, け ke, こ ko."},
{q:"How do you read し?",ok:"shi",no:["si","su","sa"],why:"し is shi (like Turkish şı), not si."},
{q:"こんにちは means…",ok:"hello (merhaba)",no:["thank you","good night","nice to meet you"],why:"konnichiwa."},
{q:"\"How do you do? / Nice to meet you\" (when you meet someone for the first time) is…",ok:"はじめまして (hajimemashite)",no:["よろしく (yoroshiku)","ありがとう (arigatō)","おやすみ (oyasumi)"],why:"Hajimemashite = How do you do? (Tanıştığımıza memnun oldum.) It is NOT \"What do you do?\" (Ne iş yapıyorsun?). At the end you say よろしくおねがいします."},
{q:"\"I am a student\" is…",ok:"わたしは がくせいです。",no:["わたしは トルコじんです。","がくせいは わたしですか。","わたしは がくせいですか。"],why:"Watashi wa gakusei desu. = Ben öğrenciyim."},
{q:"Which word makes a question, like Turkish \"mi?\"",ok:"ka",no:["wa","desu","san"],why:"Gakusei desu ka? = Öğrenci misin?"},
{q:"The letter は is normally read \"ha\". But in わたしは (watashi wa), as the topic marker, how do you read it?",ok:"wa",no:["ha","ba","a"],why:"It is written は but said wa."},
{q:"Can you use -san after your own name?",ok:"No, never",no:["Yes, always","Only with friends","Only in writing"],why:"-san is only for other people."},
{q:"ねこ means…",ok:"cat",no:["water","student","book"],why:"neko = kedi. みず (mizu) = water."}]},
...JAPANESE,
...PHYSICS_QUIZZES,
...MORE_LESSONS,
...ZH_QUIZZES,
];
