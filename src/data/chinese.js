/* What do I know?: ÇİNCE (Mandarin), sıfırdan.
   Seviyeler HSK 1 → HSK 2 → HSK 3 (HSK 2.0 adları; Japoncadaki N5–N1 gibi).
   Sorular İngilizce, açıklamalar Türkçe (why) + İngilizce (we). Soruların Türkçesi qt.js'te.
   Dilbilgisi konuları Chinese Grammar Wiki'nin (AllSet Learning) HSK 1–3 listelerine göre seçildi; sorular bu site için yazıldı.
   Pinyin ve tonlar MDBG (CC-CEDICT) sözlüğüyle kontrol edildi. */

const Z = "ZH", S = "Çince";

export const ZH_PLACEMENT = {id:"seviye-cince",code:Z,subject:S,
 lvNames:{1:"HSK 1",2:"HSK 2",3:"HSK 3"},
 placeNames:["HSK 1","HSK 2","HSK 3","HSK 3 tamam"],
 start:{
  0:"HSK 1. Pinyin ve tonlarla başla: Ders 1.",
  1:"HSK 2. Temel kelimeler tamam. Soru cümleleri, olumsuzluk ve ölçü kelimeleriyle devam et.",
  2:"HSK 3. 了, 过, 正在 ve karşılaştırma (比) konularına geç.",
  3:"HSK 3 tamam. Çok iyisin."},
 source:"Chinese Grammar Wiki'nin HSK 1–3 konularına göre yazılmış özgün sorular",qs:[
{lv:1,q:"How many tones does Mandarin have (not counting the neutral tone)?",ok:"4",no:["2","3","6"],why:"Dört ton var: düz yüksek (ā), yükselen (á), inip çıkan (ǎ), düşen (à). Bir de vurgusuz \"hafif ton\" var.",we:"There are four tones: high-flat (ā), rising (á), dipping (ǎ), falling (à), plus an unstressed neutral tone."},
{lv:1,q:"你好 (nǐ hǎo) means…",ok:"hello",no:["goodbye","thank you","sorry"],why:"你 = sen, 好 = iyi. \"İyi misin\" değil, sadece \"merhaba\".",we:"你 = you, 好 = good. It is simply \"hello\"."},
{lv:1,q:"谢谢 (xièxie) means…",ok:"thank you",no:["please","sorry","hello"],why:"谢谢 = teşekkürler. Cevabı: 不客气 (bú kèqi) \"rica ederim\".",we:"谢谢 = thank you. The answer is 不客气 (bú kèqi), \"you're welcome\"."},
{lv:1,q:"Which number is 三 (sān)?",ok:"3",no:["2","4","10"],why:"一 1, 二 2, 三 3, 四 4, 五 5, 六 6, 七 7, 八 8, 九 9, 十 10.",we:"一 1, 二 2, 三 3, 四 4, 五 5, 六 6, 七 7, 八 8, 九 9, 十 10."},
{lv:1,q:"我是学生。(Wǒ shì xuésheng.) means…",ok:"I am a student.",no:["I am a teacher.","You are a student.","Is he a student?"],why:"我 = ben, 是 = -dır/olmak, 学生 = öğrenci.",we:"我 = I, 是 = to be, 学生 = student."},
{lv:2,q:"Which word turns this into a yes/no question? 你是老师___？",ok:"吗 (ma)",no:["呢 (ne)","的 (de)","了 (le)"],why:"Cümlenin sonuna 吗 eklemek onu evet/hayır sorusu yapar, Türkçedeki \"mi\" gibi.",we:"Adding 吗 at the end makes a yes/no question."},
{lv:2,q:"How do you say \"two books\"?",ok:"两本书 (liǎng běn shū)",no:["二本书 (èr běn shū)","两书 (liǎng shū)","本两书 (běn liǎng shū)"],why:"Sayıdan sonra ölçü kelimesi gelir (书 için 本). Bir şeyin \"iki\" tanesi için 二 değil 两 kullanılır.",we:"A measure word comes after the number (本 for books). For \"two of something\", use 两, not 二."},
{lv:2,q:"我不喝咖啡。means…",ok:"I don't drink coffee.",no:["I drink coffee.","Do you drink coffee?","I didn't buy coffee."],why:"不 fiilin önüne gelir ve olumsuz yapar: 不喝 = içmem.",we:"不 goes before the verb and makes it negative: 不喝 = don't drink."},
{lv:2,q:"Which sentence means \"I study Chinese at school\"?",ok:"我在学校学习中文。",no:["我学习中文在学校。","在学校我中文学习。","我学校在学习中文。"],why:"Yer (在 + yer) fiilden önce gelir: özne + 在学校 + fiil + nesne.",we:"The place (在 + place) comes before the verb: subject + 在学校 + verb + object."},
{lv:2,q:"现在三点。means…",ok:"It's three o'clock now.",no:["It's the 3rd of the month.","I have three now.","Three people are here now."],why:"现在 = şimdi, 点 = saat (…de). 三点 = saat üç.",we:"现在 = now, 点 = o'clock. 三点 = three o'clock."},
{lv:3,q:"我吃了饭。What does 了 show here?",ok:"The action is completed",no:["The action will happen","It is a question","It is a comparison"],why:"Fiilden sonraki 了 işin tamamlandığını gösterir: \"Yemek yedim.\"",we:"了 after the verb shows the action is completed: \"I ate.\""},
{lv:3,q:"他比我高。means…",ok:"He is taller than me.",no:["I am taller than him.","He is as tall as me.","He is not tall."],why:"A 比 B + sıfat = A, B'den daha …: O benden uzun.",we:"A 比 B + adjective = A is more … than B."},
{lv:3,q:"我去过北京。means…",ok:"I have been to Beijing (before).",no:["I am going to Beijing.","I didn't go to Beijing.","I live in Beijing."],why:"过 bir şeyi daha önce yaşadığını gösterir: \"Pekin'e gittim (bulundum).\"",we:"过 shows past experience: \"I have been to Beijing.\""},
{lv:3,q:"你吃饭了没有？asks…",ok:"Have you eaten (yet)?",no:["What do you want to eat?","Where did you eat?","Will you eat tomorrow?"],why:"…了没有？ = …dın mı (henüz)? Çin'de günlük bir selamlaşma gibi de kullanılır.",we:"…了没有？ = have you … yet? It is also a common everyday greeting."},
{lv:3,q:"我正在看书。means…",ok:"I am reading right now.",no:["I read books every day.","I have read the book.","I will read a book."],why:"正在 + fiil = şu anda yapılıyor (İngilizcedeki -ing gibi).",we:"正在 + verb = happening right now (like -ing in English)."},
]};

export const ZH_QUIZZES = [
{id:"cince-1",code:Z,subject:S,level:1,lesson:"Ders 1",title:"Pinyin and the four tones",qs:[
{q:"Which tone is mā?",ok:"1st tone (high and flat)",no:["2nd tone (rising)","3rd tone (dipping)","4th tone (falling)"],why:"Düz çizgi (ā) = 1. ton: yüksek ve düz, şarkı söyler gibi.",we:"A flat line (ā) = 1st tone: high and level."},
{q:"Which tone is mǎ?",ok:"3rd tone (low, dipping)",no:["1st tone (high and flat)","2nd tone (rising)","4th tone (falling)"],why:"Çentik (ǎ) = 3. ton: önce iner, sonra biraz çıkar.",we:"A dip mark (ǎ) = 3rd tone: it goes down, then a little up."},
{q:"妈 mā, 麻 má, 马 mǎ, 骂 mà — which one means \"horse\"?",ok:"马 mǎ",no:["妈 mā","麻 má","骂 mà"],why:"妈 anne, 麻 kenevir, 马 at, 骂 azarlamak. Aynı hece, farklı ton → farklı kelime.",we:"妈 mother, 麻 hemp, 马 horse, 骂 to scold. Same syllable, different tone, different word."},
{q:"你好 is written nǐ hǎo. How is it said?",ok:"ní hǎo",no:["nǐ hāo","nì hào","nǐ hǎo with both fully dipping"],why:"İki 3. ton yan yana gelince ilki 2. tona döner: nǐ hǎo → ní hǎo.",we:"When two 3rd tones meet, the first one becomes a 2nd tone: nǐ hǎo → ní hǎo."},
{q:"不 (bù) before a 4th tone, as in 不是, is said…",ok:"bú (2nd tone)",no:["bū (1st tone)","bǔ (3rd tone)","bù (no change)"],why:"不 normalde bù ama 4. tondan önce bú olur: 不是 bú shì.",we:"不 is normally bù, but before a 4th tone it becomes bú: 不是 bú shì."},
{q:"In pinyin, x (as in 谢谢 xièxie) sounds closest to…",ok:"a soft \"ş\" (English \"sh\" with a smile)",no:["Turkish \"ks\"","Turkish \"z\"","Turkish \"h\""],why:"Pinyin'de x, dudaklar gülümser gibi söylenen yumuşak bir ş sesidir. \"ks\" değil.",we:"In pinyin, x is a soft \"sh\" said with spread lips. It is not \"ks\"."}]},
{id:"cince-2",code:Z,subject:S,level:1,lesson:"Ders 2",title:"Greetings and introducing yourself",qs:[
{q:"你叫什么名字？means…",ok:"What is your name?",no:["Where are you from?","How old are you?","What do you do?"],why:"叫 = (adı) olmak, 什么 = ne, 名字 = isim.",we:"叫 = to be called, 什么 = what, 名字 = name."},
{q:"我叫 Kohi。means…",ok:"My name is Kohi.",no:["I am calling Kohi.","Kohi is calling me.","I am looking for Kohi."],why:"我叫 + isim = Benim adım …",we:"我叫 + name = My name is …"},
{q:"你是哪国人？asks…",ok:"What country are you from?",no:["Which city do you live in?","What language do you speak?","Where are you going?"],why:"哪 = hangi, 国 = ülke, 人 = insan: \"Hangi ülkelisin?\"",we:"哪 = which, 国 = country, 人 = person: \"Which country's person are you?\""},
{q:"我是土耳其人。means…",ok:"I am Turkish.",no:["I live in Turkey.","I speak Turkish.","I am going to Turkey."],why:"土耳其 (Tǔ'ěrqí) = Türkiye. Ülke + 人 = o ülkeden biri.",we:"土耳其 (Tǔ'ěrqí) = Turkey. Country + 人 = a person from that country."},
{q:"认识你很高兴。means…",ok:"Nice to meet you.",no:["See you later.","I'm very busy.","I know you well."],why:"认识 = tanımak, 很高兴 = çok mutlu: \"Seni tanıdığıma memnun oldum.\"",we:"认识 = to get to know, 很高兴 = very happy: \"Nice to meet you.\""},
{q:"再见 (zàijiàn) means…",ok:"goodbye",no:["hello","welcome","thank you"],why:"再 = tekrar, 见 = görmek: \"Tekrar görüşmek üzere.\"",we:"再 = again, 见 = see: \"See you again.\""}]},
{id:"cince-3",code:Z,subject:S,level:1,lesson:"Ders 3",title:"Numbers, dates and money",qs:[
{q:"十五 is…",ok:"15",no:["50","105","5"],why:"十 (10) + 五 (5) = 15. 五十 olsaydı 50 olurdu.",we:"十 (10) + 五 (5) = 15. 五十 would be 50."},
{q:"二十 is…",ok:"20",no:["12","200","2"],why:"二 (2) × 十 (10) = 20. 十二 = 12.",we:"二 (2) × 十 (10) = 20. 十二 = 12."},
{q:"How do you say \"two people\"?",ok:"两个人 (liǎng ge rén)",no:["二个人 (èr ge rén)","两人个 (liǎng rén ge)","二人个 (èr rén ge)"],why:"Sayı + ölçü kelimesi (个) + isim. \"İki tane\" için 两.",we:"Number + measure word (个) + noun. Use 两 for \"two of something\"."},
{q:"今天几月几号？asks…",ok:"What's the date today?",no:["What time is it?","How old are you?","What day of the week is it?"],why:"几月 = kaçıncı ay, 几号 = ayın kaçı. Haftanın günü için 星期几 sorulur.",we:"几月 = which month, 几号 = which day of the month. For the weekday you ask 星期几."},
{q:"这个多少钱？asks…",ok:"How much is this?",no:["How many are there?","What is this?","Where is the money?"],why:"多少 = ne kadar, 钱 = para.",we:"多少 = how much, 钱 = money."},
{q:"星期一 (xīngqīyī) is…",ok:"Monday",no:["Sunday","January","the 1st of the month"],why:"星期 = hafta, 一 = 1: pazartesi. Pazar 星期天 ya da 星期日.",we:"星期 = week, 一 = 1: Monday. Sunday is 星期天 or 星期日."}]},
];
