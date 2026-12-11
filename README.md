# What do I know?

Kendi test sitem. Adres: https://kohirumiii.github.io/whatdoiknow/ Dosyalar:

- `index.html`: sayfa
- `style.css`: görünüş
- `quizzes.js`: **bütün sorular burada**. Yeni test eklemek için buraya bir nesne eklenir.
- `app.js`: sayfanın çalışma mantığı
- `config.js`: puanların saklandığı Supabase bilgileri (boşsa puanlar sadece o tarayıcıda kalır)
- `supabase.sql`: Supabase'de puan tablosunu kuran komut

## Bilgisayarda açmak
`index.html` dosyasına çift tıkla. Tarayıcıda açılır.
VS Code'da düzenlemek için: VS Code > File > Open Folder > bu klasör.

## Yeni test eklemek
`quizzes.js` içindeki listeye ekle:

```js
{id:"tarih-2", code:"TA", subject:"Dünya tarihi", level:1, lesson:"Ders 2", title:"Farming and the first cities",
 qs:[ {q:"Soru?", ok:"Doğru cevap", no:["Yanlış 1","Yanlış 2","Yanlış 3"], why:"Kısa açıklama"} ]},
```

`level`: 1 = Başlangıç, 2 = Orta, 3 = İleri. `id` her testte farklı olmalı.

## Kilit
Aynı `subject` içindeki testler sırayla açılır: önce `level`'a, sonra `id`'nin sonundaki numaraya göre sıralanır
(`japonca-1`, `japonca-2`, …). Bir test, bir öncekinden tam testte en az %70 alınınca açılır.
Bu yüzden aynı dersin testlerinde `subject` birebir aynı yazılmalı ve `id` bir numarayla bitmeli.

## Seviye testleri
`placement.js` içinde her ders için 3 seviyeli bir seviye testi var (`seviye-ingilizce`, `seviye-tarih`, …).
Her sorunun `lv` alanı seviyesidir (1 Başlangıç, 2 Orta, 3 İleri). Bir seviyedeki soruların en az %60'ı doğruysa o seviye geçilir;
seviyeler sırayla geçilir. `start` alanı sonuca göre derse nereden başlanacağını yazar.
Okunabilir bir kopyası `seviye-testleri.txt` dosyasında. Bu testler kilit sistemine dahil değil, her zaman açık.
