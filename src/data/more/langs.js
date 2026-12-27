/* Diller: Korece ve İspanyolca, sıfırdan A1. */
import { S, T, Q } from "./make.js";
const W = p => "https://en.wikipedia.org/wiki/" + p;
const k = (say, t) => ({ say, lang: "ko-KR", t }), e = (say, t) => ({ say, lang: "es-MX", t });

const KO = S("KO", "seviye-korece", "Korece", [
T("Hangul: harfler", 8, "Hangul 1440'larda **Kral Sejong** döneminde, halk kolay okusun diye tasarlandı. Bir hafta sonunda öğrenilebilir.", [
  { h: "Ünlüler" },
  { tbl: [["ㅏ", "ㅓ", "ㅗ", "ㅜ", "ㅡ", "ㅣ", "ㅐ", "ㅔ"], ["a", "açık o / ı arası (eo)", "o", "u", "ı", "i", "e", "e"]] },
  "Kısa çizgi iki olunca başına y gelir: ㅑ ya, ㅕ yeo, ㅛ yo, ㅠ yu.",
  { h: "Ünsüzler" },
  { tbl: [["ㄱ", "ㄴ", "ㄷ", "ㄹ", "ㅁ", "ㅂ", "ㅅ", "ㅇ", "ㅈ", "ㅎ"], ["g/k", "n", "d/t", "r/l", "m", "b/p", "s", "başta sessiz, sonda ng", "c", "h"]] },
  "Nefesli: ㅋ k, ㅌ t, ㅍ p, ㅊ ç. Çift (gergin): ㄲ ㄸ ㅃ ㅆ ㅉ.",
  { h: "Hece bloğu" },
  "Harfler yan yana değil, **kutu** hâlinde yazılır: ㅎ+ㅏ+ㄴ = **한**, ㄱ+ㅡ+ㄹ = **글** → 한글 (Hangul).",
  k("커피", "keopi: kahve"), k("친구", "çingu: arkadaş"), k("한국", "hanguk: Kore"),
], [["Ünlü", "Vowel"], ["Ünsüz", "Consonant"], ["Hece bloğu", "Syllable block"]],
["ㅇ başta sessiz, sonda ng.", "Harfler hece kutusunda birleşir.", "커피 = kahve."], [
  Q("What does 커피 mean?|커피 ne demektir?", "coffee|kahve", ["friend|arkadaş", "water|su", "Korea|Kore"], "keo-pi, İngilizce coffee'den.|keo-pi, from English coffee."),
  Q("How do you read ㅏ?|ㅏ nasıl okunur?", "a", ["o", "u", "i"], "ㅗ o, ㅜ u, ㅣ i.|ㅗ is o, ㅜ is u, ㅣ is i."),
  Q("At the end of a syllable, ㅇ sounds like…|Hece sonunda ㅇ nasıl okunur?", "ng", ["silent|sessiz", "h", "m"], "Başta ise sessizdir.|At the start it is silent."),
  Q("Which block is h + a + n?|Hangisi h + a + n hecesidir?", "한", ["글", "나", "안"], "ㅎ+ㅏ+ㄴ.|ㅎ+ㅏ+ㄴ.")]),
T("Selamlaşma ve ben … im", 7, "Korecede kiminle konuştuğun fiilin sonunu değiştirir. Güvenli başlangıç: **-요** ile biten kibar konuşma.", [
  k("안녕하세요", "annyeonghaseyo: merhaba (kibar)"), k("감사합니다", "gamsahamnida: teşekkür ederim"), k("죄송합니다", "coesonghamnida: özür dilerim"), k("네 / 아니요", "ne / aniyo: evet / hayır"),
  { h: "'… im' demek" },
  { f: "저는 ___ 이에요 / 예요" },
  "**저는**: ben (kibar) + konu eki. İsim ünsüzle biterse **이에요**, ünlüyle biterse **예요**.",
  k("저는 학생이에요", "Ben öğrenciyim. (학생 ünsüzle bitiyor)"), k("저는 바리스타예요", "Ben baristayım. (ünlüyle bitiyor)"),
  { h: "Türkçeye benzeyen yanlar" },
  { ul: ["Fiil **sondadır**: Ben elma yerim → 저는 사과를 먹어요.", "Kelimelere **ek** gelir: 는/은 (konu), 를/을 (nesne, -ı/-i gibi), 에 (-de/-e), 에서 (-de, -den).", "Cinsiyet ve 'the/a' yoktur."] },
], [["Konu eki", "Topic particle"], ["Nesne eki", "Object particle"], ["Kibar biçim", "Polite form"]],
["Merhaba: 안녕하세요.", "Ünsüz + 이에요, ünlü + 예요.", "Fiil sonda, ekler kelimenin arkasında."], [
  Q("How do you politely say 'thank you'?|Kibarca 'teşekkür ederim' nasıl denir?", "감사합니다", ["안녕하세요", "아니요", "죄송합니다"], "죄송합니다 özür dilerim demektir.|죄송합니다 means I'm sorry."),
  Q("저는 학생___. Fill the blank.|저는 학생___. Boşluğu doldur.", "이에요", ["예요", "를", "에서"], "학생 ünsüzle bitiyor.|학생 ends in a consonant."),
  Q("Where does the verb go in Korean?|Korecede fiil nerededir?", "At the end|Sonda", ["At the start|Başta", "After the subject|Özneden hemen sonra", "Anywhere|Herhangi bir yerde"], "Türkçe gibi.|Just like Turkish."),
  Q("Which particle marks the object?|Nesneyi hangi ek gösterir?", "를 / 을", ["는 / 은", "에", "요"], "Türkçedeki -ı / -i gibi.|It works like Turkish -ı / -i.")]),
T("Kafede sipariş ve sayılar", 7, "İki sayı sistemi var: fiyat için Çin kökenli, adet için yerli Korece.", [
  { tbl: [["", "1", "2", "3", "4", "5", "10"], ["Çin kökenli (para, tarih)", "일", "이", "삼", "사", "오", "십"], ["Yerli (adet, yaş)", "하나", "둘", "셋", "넷", "다섯", "열"]] },
  "Yerli sayılar sayaçtan önce kısalır: 하나 → **한**, 둘 → **두**. Bardak sayacı **잔**.",
  { h: "Sipariş" },
  k("아메리카노 한 잔 주세요", "amerikano han can cuseyo: bir americano lütfen"), k("얼마예요?", "eolmayeyo: ne kadar?"), k("여기요", "yeogiyo: bakar mısınız?"), k("맛있어요", "maşisseoyo: lezzetli"),
  { h: "İstemek ve sevmek" },
  { ul: ["**주세요:** lütfen verin. İsmin arkasına gelir.", "**좋아해요:** severim. 저는 커피를 좋아해요 = Kahveyi severim."] },
  { ex: "'İki latte lütfen' nasıl denir?", a: "**라떼 두 잔 주세요** (ratte du can cuseyo)." },
], [["Sayaç", "Counter"], ["Lütfen verin", "Please give (주세요)"], ["Fiyat", "Price"]],
["Adet: 한, 두, 세 + 잔.", "… 주세요 = … lütfen.", "얼마예요? = Ne kadar?"], [
  Q("'One coffee, please' is…|'Bir kahve lütfen' hangisidir?", "커피 한 잔 주세요", ["커피 얼마예요?", "커피를 좋아해요", "커피 아니요"], "한 잔 = bir bardak.|한 잔 = one cup."),
  Q("얼마예요? means…|얼마예요? ne demektir?", "How much is it?|Ne kadar?", ["Where is it?|Nerede?", "Who is it?|Kim?", "Is it tasty?|Lezzetli mi?"], "Alışverişin en gerekli cümlesi.|The most useful shopping phrase."),
  Q("Which number system is used for cups?|Bardak sayarken hangi sayılar kullanılır?", "Native Korean (한, 두, 세)|Yerli Korece (한, 두, 세)", ["Sino-Korean (일, 이, 삼)|Çin kökenli (일, 이, 삼)", "English only|Sadece İngilizce", "Roman numerals|Roma rakamları"], "Para için Çin kökenli olanlar.|Sino-Korean numbers are for money."),
  Q("저는 커피를 좋아해요 means…|저는 커피를 좋아해요 ne demektir?", "I like coffee|Kahveyi severim", ["I sell coffee|Kahve satarım", "I don't drink coffee|Kahve içmem", "Coffee is expensive|Kahve pahalı"], "좋아해요 = severim.|좋아해요 = I like.")]),
], { t: "Wikipedia: Hangul", url: W("Hangul") });

const ES = S("ES", "seviye-ispanyolca", "İspanyolca", [
T("Sesler, selam, ser", 6, "İspanyolca yaklaşık 500 milyon kişinin ana dili ve California'da her yerde karşına çıkar. Türkler için güzel haber: neredeyse yazıldığı gibi okunur.", [
  { h: "Okuma" },
  { tbl: [["Harf", "Ses", "Örnek"], ["j", "sert h", "jugo (hugo): meyve suyu"], ["ll", "y", "llamo (yamo)"], ["ñ", "ny", "año (anyo): yıl"], ["h", "okunmaz", "hola (ola)"], ["ce, ci", "s (Latin Amerika)", "gracias (grasyas)"], ["que, qui", "ke, ki", "queso (keso): peynir"]] },
  e("¡Hola! ¿Cómo estás?", "Merhaba! Nasılsın?"), e("Me llamo Kohi.", "Adım Kohi."), e("Mucho gusto.", "Memnun oldum."), e("Gracias. De nada.", "Teşekkürler. Bir şey değil."),
  { h: "Ser (olmak: kimlik, köken)" },
  { tbl: [["yo", "tú", "él / ella", "nosotros", "ellos"], ["soy", "eres", "es", "somos", "son"]] },
  e("Soy estudiante. Soy de Turquía.", "Öğrenciyim. Türkiyeliyim."),
], [["Selam", "Greeting"], ["Kimlik", "Identity"], ["Köken", "Origin"]],
["j = sert h, ll = y, ñ = ny, h okunmaz.", "soy, eres, es, somos, son.", "Me llamo … = Adım …"], [
  Q("How do you say 'My name is Ana'?|'Adım Ana' nasıl denir?", "Me llamo Ana.", ["Soy de Ana.", "Mucho gusto Ana.", "De nada, Ana."], "llamo 'yamo' diye okunur.|llamo sounds like 'yamo'."),
  Q("How is the h in 'hola' pronounced?|'hola'daki h nasıl okunur?", "It is silent|Okunmaz", ["Like English h|İngilizce h gibi", "Like k|k gibi", "Like y|y gibi"], "ola.|It sounds like 'ola'."),
  Q("Nosotros ___ estudiantes.|Boşluğu doldur: Nosotros ___ estudiantes.", "somos", ["soy", "es", "son"], "Biz öğrenciyiz.|We are students."),
  Q("'Gracias' means…|'Gracias' ne demektir?", "Thank you|Teşekkürler", ["Hello|Merhaba", "Please|Lütfen", "Goodbye|Hoşça kal"], "Lütfen: por favor.|Please is por favor.")]),
T("İsimler, sıfatlar, ser ve estar", 7, "Türkçede olmayan iki şey: her ismin **cinsiyeti** var ve 'olmak' için **iki fiil** var.", [
  { h: "Cinsiyet ve tanımlık" },
  { tbl: [["", "Tekil", "Çoğul"], ["Eril", "el café / un café", "los cafés"], ["Dişil", "la taza / una taza", "las tazas"]] },
  "Çoğu -o ile biten eril, -a ile biten dişildir (istisna: **el día**, **la mano**). Sıfat isme uyar ve genelde **arkasından** gelir: la casa **blanca**, el café **negro**.",
  { h: "Ser ve estar" },
  { ul: ["**Ser:** kimlik, köken, meslek, kalıcı özellik. *Soy alto.*", "**Estar:** yer ve geçici durum. *Estoy cansado. El café está frío.*"] },
  { tbl: [["yo", "tú", "él / ella", "nosotros", "ellos"], ["estoy", "estás", "está", "estamos", "están"]] },
  { ex: "'Es aburrido' ile 'Está aburrido' farkı?", a: "**Es aburrido:** o sıkıcı biri. **Está aburrido:** şu an sıkılmış." },
], [["Eril / dişil", "Masculine / feminine"], ["Tanımlık", "Article"], ["Sıfat", "Adjective"]],
["Sıfat isme uyar ve arkadan gelir.", "Ser: ne olduğun. Estar: nasıl ya da nerede olduğun.", "el día ve la mano istisnadır."], [
  Q("Which is correct?|Hangisi doğru?", "la taza blanca", ["el taza blanco", "la taza blanco", "la blanca taza roja"], "taza dişildir, sıfat da dişil olur.|taza is feminine, so the adjective is too."),
  Q("The coffee is cold (now): El café ___ frío.|Kahve (şu an) soğuk: El café ___ frío.", "está", ["es", "soy", "son"], "Geçici durum → estar.|A temporary state takes estar."),
  Q("I am from Turkey: ___ de Turquía.|Türkiyeliyim: ___ de Turquía.", "Soy", ["Estoy", "Está", "Tengo"], "Köken → ser.|Origin takes ser."),
  Q("The plural of 'el café' is…|'el café' sözünün çoğulu nedir?", "los cafés", ["las cafés", "el cafés", "los café"], "Eril çoğul tanımlık: los.|The masculine plural article is los.")]),
T("Şimdiki zaman ve kafede İspanyolca", 7, "Fiiller üç gruba ayrılır: -ar, -er, -ir.", [
  { tbl: [["", "hablar (konuşmak)", "comer (yemek)", "vivir (yaşamak)"], ["yo", "hablo", "como", "vivo"], ["tú", "hablas", "comes", "vives"], ["él / ella", "habla", "come", "vive"], ["nosotros", "hablamos", "comemos", "vivimos"], ["ellos", "hablan", "comen", "viven"]] },
  "Türkçedeki gibi zamir atılabilir: *Vivo en California.* Kişi ekten anlaşılır.",
  { h: "Düzensiz ama çok gerekli" },
  { ul: ["**tener** (sahip olmak): tengo, tienes, tiene. *Tengo 18 años* = 18 yaşındayım (yaş 'sahip olunur').", "**ir** (gitmek): voy, vas, va. **Ir a + fiil** = gelecek: *Voy a estudiar.*", "**querer** (istemek): quiero, quieres, quiere."] },
  { h: "Kafede" },
  e("Quiero un café con leche, por favor.", "Bir sütlü kahve istiyorum, lütfen."), e("¿Cuánto cuesta?", "Ne kadar?"), e("La cuenta, por favor.", "Hesap, lütfen."), e("¿Algo más?", "Başka bir şey?"),
  { h: "Gustar" },
  "'Severim' tersten kurulur: *Me gusta el café* = Kahve bana hoş gelir. Çoğulda: *Me gustan los libros.*",
], [["Çekim", "Conjugation"], ["Hesap", "The bill (la cuenta)"], ["Yaş", "Age"]],
["-ar: -o, -as, -a, -amos, -an.", "Yaş için tener kullanılır.", "Me gusta + tekil, me gustan + çoğul."], [
  Q("I am 18 years old:|18 yaşındayım:", "Tengo 18 años.", ["Soy 18 años.", "Estoy 18 años.", "Voy 18 años."], "Yaş için tener.|Age takes tener."),
  Q("Ella ___ en Irvine. (vivir)", "vive", ["vivo", "vives", "viven"], "O (kadın) Irvine'de yaşıyor.|She lives in Irvine."),
  Q("'I like books' is…|'Kitapları severim' hangisidir?", "Me gustan los libros.", ["Me gusta los libros.", "Yo gusto libros.", "Me gustan el libro."], "Kitaplar çoğul → gustan.|Books are plural, so use gustan."),
  Q("Voy a estudiar means…|Voy a estudiar ne demektir?", "I am going to study|Çalışacağım", ["I studied|Çalıştım", "I hate studying|Çalışmaktan nefret ederim", "I always study|Hep çalışırım"], "ir a + fiil = yakın gelecek.|ir a + verb is the near future.")]),
], { t: "Wikibooks: Spanish", url: "https://en.wikibooks.org/wiki/Spanish" });

export default [KO, ES];
