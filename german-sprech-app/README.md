# Deutsch Sprechen

Türkçe konuşanlara Almancayı **konuşturarak** öğreten ders uygulaması. Tek kod tabanı; iPhone, Android ve web tarayıcısı (Windows, Mac, Linux) için derlenir.

## Ne var içinde?

- **Öğren.** Kurs bir metro haritası gibi: 24 hat (ünite), her hatta 3 ders ve bir hat sonu sınavı. A1'de 8; A2, B1, B2 ve C1'de dörder hat. Toplam 72 ders, 360 cümle, 216 gramer sorusu.
- **Pratik.** Aralıklı tekrar (Türkçesini gör, Almancasını söyle), "1 dakika konuş" akıcılık turu, hatalarım, cümle atölyesi (kendi cümleni kur, gramer motoru denetlesin), günlük ifadeler ve sözlük.
- **Sınav.** A1'den C1'e her seviye için Lesen, Hören, Schreiben, Sprechen. Goethe ve telc sınavlarının bölümlerine göre hazırlanmış özgün metinler; bu kurumlarla bağlantısı yoktur.
- **Profil.** Seri, haftalık görünüm, günlük hedef, gündüz/gece teması.

## Bir ders nasıl işliyor?

`src/course/generate.ts` her dersi içerikten üretir: kelimeleri dinle → eşleştir → duyduğun cümleyi anla → ipucu → boşluk doldur → duyduğunu diz → **ezberden söyle** → kur → yaz → soruya cevap ver.

Arkasındaki ilkeler:

- Her cümle, öğrenciden istenmeden önce mutlaka duyulur ya da görülür (testle garanti edilir).
- Ders başına 3 cümle ezberden sesli söylenir, bir soru sesli cevaplanır. "Şu an konuşamıyorum" düğmesi bunları yazmaya çevirir.
- Yanlış yapılan soru 4 soru sonra, bir de dersin sonunda daha zor biçimde (söyleyerek) geri gelir.
- Her derse bir önceki dersten bir gramer sorusu karışır; hat sonu sınavı eski hatlardan da sorar.
- Biten dersin cümleleri tekrar destesine girer: 1, 3, 7, 16, 35, 80 gün (`src/course/srs.ts`).
- Yazılı cevap denetimi yazım hatasını hoş görür ama gerçek bir başka kelimeyi (keinen/einen, hatte/hätte) ve yanlış eki hata sayar; hatanın tek nedenini söyler (`src/course/text.ts`).
- Konuşma tanıma yalnızca bazı tarayıcılarda vardır ve yalnızca anladığı kelimeleri işaretler; kararı öğrenci verir.

## İçerik ekleme

`src/course/a1.ts`, `a2.ts`, `b1.ts`, `b2.ts`, `c1.ts`. Sınav metinleri `src/exam/` içinde. Bir ders düz metindir:

```
Im Café | Kafede
t İpucu başlığı :: kural, nedeni, kökeni
w der Kaffee | kahve
p Ich möchte einen Kaffee, bitte. / Ich möchte bitte einen Kaffee. | Bir kahve istiyorum, lütfen.
g Ich möchte {einen|ein|eine} Tee. | Bir çay istiyorum. | "der Tee" eril ve nesne: einen Tee.
r Was möchten Sie trinken? | Ne içmek istersiniz? | Einen Tee, bitte. | Ich esse Kuchen. | Gute Nacht.
```

`npm test` her dersin eksiksiz, her alıştırmanın çözülebilir ve tek cevaplı olduğunu denetler.

## Çalıştırma

```bash
cd german-sprech-app
npm install
npm test            # 241 test: içerik, alıştırma üretimi, cevap denetimi, tekrar, gramer motoru
npm run typecheck
npm start           # telefonda Expo Go ile QR kodu tara
npm run web         # tarayıcıda aç
```

Nasıl doğrulandı: iOS, Android ve web paketleri hatasız derleniyor. Web sürümünde dersler, tekrar, sınav, atölye ve sözlük gerçek bir tarayıcıda telefon ve masaüstü boyutunda, açık ve koyu temada, Almanca sesi olan ve olmayan cihaz gibi denendi. iOS ve Android sürümleri gerçek cihazda henüz açılmadı.

## Yayınlama

**Web:** `npm run build:web` ile oluşan `dist/` klasörü herhangi bir statik barındırma hizmetine yüklenir (Vercel, Netlify, GitHub Pages…). Alt klasörde yayınlanacaksa `app.json` içinde `expo.experiments.baseUrl` ayarlanmalıdır. `public/manifest.json` sayesinde tarayıcıdan ana ekrana eklenebilir; çevrimdışı çalışma henüz yok.

**Mağazalar:** `npm install -g eas-cli`, `eas login`, `eas build --platform ios|android --profile production`, `eas submit`. Apple Developer (yıllık 99 $) ve Google Play Console (tek seferlik 25 $) hesapları gerekir.

## Klasörler

```
src/
  course/      ders içeriği, alıştırma üretimi, cevap denetimi, telaffuz ipuçları, aralıklı tekrar
  exam/        sınav alıştırmaları
  engine/      cümle atölyesinin gramer motoru
  data/        sözlük ve ifadeler
  components/  arayüz parçaları; exercises/ alıştırma türleri
  screens/     ekranlar
  context/     ayarlar, ilerleme, kullanıcının kelimeleri (hepsi cihazda saklanır)
  theme/       renkler ve yazı tipleri
```

## Bilinen sınırlar

- Ses, cihazın kendi okuma sesidir; ana dili Almanca olan birinin kaydı değildir. Almanca sesi olmayan cihazda dinleme soruları yazılı sorulara dönüşür.
- Yazma ve konuşma bölümlerini uygulama puanlamaz; öğrenci bir listeyle kendini değerlendirir ve örnek cevapla karşılaştırır.
- Kendi sesini kaydedip dinleme yok.
- İlerleme cihazda kalır; hesap ve eşitleme yok.
