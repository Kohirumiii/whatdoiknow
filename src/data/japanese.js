/* Japonca testleri: Genki I'in ders sırasına (konularına) uyacak şekilde yazılmış özgün sorular.
   Kitaptan metin veya alıştırma kopyalanmadı. Sorular İngilizce + Japonca, açıklamalar Türkçe. */
const C = "JA", S = "Japonca";
const src = n => `Genki I, ${n}. dersin konularına uygun özgün sorular`;

export const JAPANESE = [
{id:"jp-g1",code:C,subject:S,level:1,lesson:"Genki 1",title:"Tanışma: は…です, か, の, saatler",source:src(1),qs:[
{q:"わたしは がくせいです。 means…",ok:"I am a student.",no:["I am a teacher.","Are you a student?","I was a student."],why:"は konuyu gösterir (Türkçedeki 'ben' vurgusu gibi), です cümleyi kibarca bitirir: 'Ben öğrenciyim.'"},
{q:"How do you turn やまださんは せんせいです into a question?",ok:"やまださんは せんせいですか。",no:["やまださんは せんせいですね。","やまださんか せんせいです。","やまださんは せんせいか です。"],why:"Cümlenin sonuna か eklemek onu soru yapar, Türkçedeki 'mi' eki gibi."},
{q:"にほんだいがくの がくせい means…",ok:"a student of Nihon University",no:["Nihon University's teacher","a Japanese student at a university","a university in Japan"],why:"の iki ismi bağlar, Türkçedeki -ın/-in gibi: 'Nihon Üniversitesi'nin öğrencisi'."},
{q:"いま なんじですか。 asks…",ok:"What time is it now?",no:["How old are you?","What is your major?","Where are you from?"],why:"なんじ = saat kaç. いま = şimdi."},
{q:"How do you say 4 o'clock?",ok:"よじ",no:["よんじ","しじ","よっつじ"],why:"4 normalde よん, ama saatte よじ olur. Bu bir istisna, ezberlemek gerekir."},
{q:"How do you say 9 o'clock?",ok:"くじ",no:["きゅうじ","ここのじ","くうじ"],why:"9 için saatte く kullanılır: くじ."},
{q:"なんさいですか。 asks about…",ok:"age",no:["time","nationality","phone number"],why:"〜さい yaş demek. なんさい = kaç yaşında."},
{q:"せんこうは なんですか。 asks…",ok:"What is your major?",no:["What is your name?","Who is your teacher?","What is this?"],why:"せんこう = bölüm, uzmanlık alanı (üniversitede)."},
{q:"Someone asks 'がくせいですか。' and it is true. A natural short answer is…",ok:"はい、そうです。",no:["いいえ、そうです。","はい、ちがいます。","そうですか。"],why:"はい、そうです = Evet, öyle. いいえ, ちがいます = Hayır, değil."},
]},

{id:"jp-g2",code:C,subject:S,level:1,lesson:"Genki 2",title:"Alışveriş: これ/それ/あれ, この, いくら, sayılar",source:src(2),qs:[
{q:"You point at a pen in the LISTENER's hand. Which word do you use?",ok:"それ",no:["これ","あれ","どれ"],why:"これ = bana yakın, それ = sana yakın, あれ = ikimize de uzak. Türkçedeki bu / şu / o gibi."},
{q:"Which phrase is correct?",ok:"この ほん",no:["これ ほん","この です","これの ほん"],why:"この/その/あの tek başına durmaz, hemen arkasından isim gelir: この ほん = bu kitap."},
{q:"トイレは どこですか。 means…",ok:"Where is the restroom?",no:["Is this the restroom?","Whose restroom is it?","How much is the restroom?"],why:"どこ = nerede. ここ/そこ/あそこ = burada/şurada/orada."},
{q:"これは いくらですか。 means…",ok:"How much is this?",no:["What is this?","Whose is this?","Where is this?"],why:"いくら = ne kadar (fiyat)."},
{q:"How do you say 300 yen?",ok:"さんびゃくえん",no:["さんひゃくえん","さんぴゃくえん","みっつひゃくえん"],why:"300'de ses değişir: さんびゃく. Diğerleri: ろっぴゃく (600), はっぴゃく (800)."},
{q:"How do you say 8,000?",ok:"はっせん",no:["はちせん","やっせん","はっぜん"],why:"8.000 = はっせん. 3.000 de değişir: さんぜん."},
{q:"だれの かさですか。 means…",ok:"Whose umbrella is it?",no:["Who has an umbrella?","Where is the umbrella?","Is this an umbrella?"],why:"だれ = kim, だれの = kimin."},
{q:"How do you say 'I am not a student'?",ok:"わたしは がくせいじゃないです。",no:["わたしは がくせいですない。","わたしは がくせいでした。","わたしは がくせいも です。"],why:"です'nin olumsuzu じゃないです (veya じゃありません)."},
{q:"'Takeshi is ALSO Japanese.' Which particle replaces は?",ok:"も",no:["の","か","を"],why:"も = de/da (Türkçedeki 'de' bağlacı gibi): たけしさんも にほんじんです。"},
]},

{id:"jp-g3",code:C,subject:S,level:1,lesson:"Genki 3",title:"Fiiller (-ます), で/に/を, davet etmek",source:src(3),qs:[
{q:"What is the polite negative of たべます?",ok:"たべません",no:["たべないます","たべます じゃない","たべませんでした"],why:"〜ます → 〜ません. (たべませんでした geçmiş olumsuzdur.)"},
{q:"Which verb is an U-verb?",ok:"のむ (to drink)",no:["たべる (to eat)","みる (to see)","おきる (to get up)"],why:"たべる, みる, おきる RU-fiilidir. のむ → のみます, U-fiilidir. Genki'nin fiil grupları bu ayrıma dayanır."},
{q:"としょかん＿ べんきょうします。 (I study AT the library.) Which particle?",ok:"で",no:["に","を","の"],why:"Eylemin yapıldığı yer で ile gösterilir: Türkçedeki '-de' (kütüphanede çalışırım)."},
{q:"がっこう＿ いきます。 (I go TO school.) Which particle?",ok:"に",no:["で","を","が"],why:"Gidilen yer に (veya へ) ile gösterilir: Türkçedeki '-e' (okula giderim)."},
{q:"コーヒー＿ のみます。 (I drink coffee.) Which particle?",ok:"を",no:["に","で","は"],why:"Doğrudan nesne を ile gösterilir: Türkçedeki belirtme eki '-i' gibi."},
{q:"How do you invite someone: 'Would you like to see a movie?'",ok:"えいがを みませんか。",no:["えいがを みますか。","えいがを みましょう か ません。","えいがを みたですか。"],why:"〜ませんか = 'yapmaz mısın?' şeklinde kibar davet."},
{q:"よく テレビを みます。 よく means…",ok:"often",no:["never","not much","yesterday"],why:"よく = sık sık. あまり (olumsuzla) = pek değil, ぜんぜん (olumsuzla) = hiç."},
{q:"What are the -ます forms of する and くる?",ok:"します and きます",no:["すます and くます","しります and こます","します and くります"],why:"する ve くる düzensiz fiillerdir: します, きます."},
{q:"Which time word does NOT take に?",ok:"あした (tomorrow)",no:["しちじ (7 o'clock)","にちようび (Sunday)","くじはん (9:30)"],why:"Saat ve gün adları に alır. あした, きょう, まいにち gibi göreli zaman sözcükleri に almaz."},
]},

{id:"jp-g4",code:C,subject:S,level:2,lesson:"Genki 4",title:"あります/います, konum, geçmiş zaman",source:src(4),qs:[
{q:"'There is a cat.' Which is correct?",ok:"ねこが います。",no:["ねこが あります。","ねこは です。","ねこを います。"],why:"Canlılar için います, cansızlar için あります kullanılır."},
{q:"'There is a bookstore over there.' Which is correct?",ok:"あそこに ほんやが あります。",no:["あそこに ほんやが います。","あそこで ほんやが あります。","あそこに ほんやを あります。"],why:"Dükkân cansızdır: あります. Bulunduğu yer に ile gösterilir."},
{q:"つくえの うえ means…",ok:"on the desk",no:["under the desk","next to the desk","in the desk"],why:"うえ = üst, した = alt, なか = iç, となり = yan. Yapı: [yer]の [konum]."},
{q:"'The bag is under the table.' Which is correct?",ok:"かばんは テーブルの したに あります。",no:["かばんは テーブルの したで あります。","かばんは したの テーブルに あります。","かばんは テーブルに したが います。"],why:"[şey]は [yer]の [konum]に あります. Türkçedeki 'masanın altında' sırası ile aynı."},
{q:"What is the past tense of いきます?",ok:"いきました",no:["いきませんでした","いきまして","いったです"],why:"〜ます → 〜ました (geçmiş). 〜ませんでした geçmiş olumsuzdur."},
{q:"'I did not drink coffee.' Which is correct?",ok:"コーヒーを のみませんでした。",no:["コーヒーを のみません。","コーヒーを のみました。","コーヒーを のみませんです。"],why:"Geçmiş olumsuz: 〜ませんでした."},
{q:"'It was Monday.' Which is correct?",ok:"げつようびでした。",no:["げつようびです。","げつようびましたです。","げつようびじゃないです。"],why:"です'nin geçmişi でした."},
{q:"'I went with a friend.' Which particle means 'with'?",ok:"と",no:["に","で","の"],why:"と = ile: ともだちと いきました. Türkçedeki 'arkadaşımla' gibi."},
{q:"にじかん means…",ok:"two hours",no:["two o'clock","twice","two days"],why:"〜じかん = süre (saat boyunca). にじ = saat iki."},
]},

{id:"jp-g5",code:C,subject:S,level:2,lesson:"Genki 5",title:"Sıfatlar, すき/きらい, 〜ましょう",source:src(5),qs:[
{q:"Which one is a NA-adjective (even though it ends in い)?",ok:"きれい (pretty, clean)",no:["たかい (expensive)","おおきい (big)","あたらしい (new)"],why:"きれい, ゆうめい, きらい い ile bitse de NA-sıfattır. Tuzak kelimeler, ezberlemek gerekir."},
{q:"What is the negative of たかいです?",ok:"たかくないです",no:["たかいじゃないです","たかないです","たかいません"],why:"İ-sıfat: son い düşer, くない eklenir."},
{q:"What is the negative of いいです (good)?",ok:"よくないです",no:["いくないです","いいじゃないです","よいません"],why:"いい düzensizdir, çekimde よ kökü kullanılır: よくない, よかった."},
{q:"What is the past of たのしいです (fun)?",ok:"たのしかったです",no:["たのしいでした","たのしかったでした","たのしくでした"],why:"İ-sıfat geçmiş: い düşer, かった eklenir. いでした yanlıştır."},
{q:"What is the past of しずかです (quiet)?",ok:"しずかでした",no:["しずかかったです","しずかったです","しずかいでした"],why:"NA-sıfatlar isim gibi çekilir: しずかでした."},
{q:"'I like sushi.' Which is correct?",ok:"すしが すきです。",no:["すしを すきです。","すしに すきです。","すしが すきます。"],why:"すき bir fiil değil, sıfattır. Sevilen şey が ile gösterilir."},
{q:"'Let's go!' in Japanese is…",ok:"いきましょう。",no:["いきませんか。","いきました。","いきたいです。"],why:"〜ましょう = hadi yapalım. 〜ませんか = yapmaz mıyız? (daha kibar davet)."},
{q:"たかい くるま means…",ok:"an expensive car",no:["the car is expensive","a car that was expensive","a high car park"],why:"Sıfat isimden önce gelince onu niteler, Türkçedeki 'pahalı araba' gibi."},
]},

{id:"jp-g6",code:C,subject:S,level:2,lesson:"Genki 6",title:"て-form, 〜てください, 〜てもいい, 〜てはいけない",source:src(6),qs:[
{q:"What is the て-form of たべる?",ok:"たべて",no:["たべって","たべいて","たべんで"],why:"RU-fiil: る düşer, て eklenir."},
{q:"What is the て-form of のむ?",ok:"のんで",no:["のみて","のむて","のって"],why:"む, ぶ, ぬ ile biten U-fiiller → んで."},
{q:"What is the て-form of かく (write)?",ok:"かいて",no:["かって","かんで","かきて"],why:"く ile bitenler → いて. (Tek istisna いく.)"},
{q:"What is the て-form of いく (go)?",ok:"いって",no:["いいて","いきて","いんで"],why:"いく istisnadır: いいて değil いって."},
{q:"What is the て-form of かえる (go home)?",ok:"かえって",no:["かえて","かえんで","かえいて"],why:"かえる る ile bitse de U-fiildir: う, つ, る → って. Tuzak fiil."},
{q:"What is the て-form of はなす (speak)?",ok:"はなして",no:["はなって","はないて","はなすて"],why:"す ile bitenler → して."},
{q:"'Please wait.' in Japanese is…",ok:"まってください。",no:["まちください。","まってもいいです。","まつください。"],why:"て-form + ください = lütfen yap. まつ → まって."},
{q:"'May I take a picture?' Which is correct?",ok:"しゃしんを とっても いいですか。",no:["しゃしんを とっては いけませんか。","しゃしんを とってください。","しゃしんを とりましょう。"],why:"て-form + も いいですか = yapabilir miyim? (izin isteme)."},
{q:"'You must not smoke here.' Which is correct?",ok:"ここで たばこを すっては いけません。",no:["ここで たばこを すっても いいです。","ここで たばこを すってください。","ここに たばこを すいません。"],why:"て-form + は いけません = yapmak yasak."},
]},
];
