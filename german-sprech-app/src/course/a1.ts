/**
 * A1 course content. One block per lesson, one item per line:
 *   t Başlık :: açıklama                     ders öncesi ipucu
 *   w Almanca | Türkçe                       kelime
 *   p Almanca (/ başka doğru sıra) | Türkçe (| başka doğru ifade ; bir başkası)
 *                                            cümle; son alan yalnızca yazma ve söylemede kabul edilir
 *   g Cümle {doğru|yanlış|yanlış} | Türkçe | neden
 *   r Soru | Türkçesi | doğru cevap | yanlış | yanlış
 */
export const A1 = [
  {
    id: 'u1', title: 'Kennenlernen', tr: 'Tanışma', color: '#1F5FD0',
    lessons: [
`Hallo! | Selamlaşma
t Günün saatine göre selam :: "Guten Morgen" sabah, "Guten Tag" gün boyu, "Guten Abend" akşam söylenir. "Gute Nacht" ise selam değil, yatmadan önceki vedadır. "Gut" değil "guten" denmesinin nedeni: kalıbın aslı "Ich wünsche dir einen guten Morgen", yani "Sana iyi bir sabah dilerim". Dilenen şey nesnedir, o yüzden Akkusativ.
w der Morgen | sabah
w der Tag | gün
w der Abend | akşam
w die Nacht | gece
w bitte | lütfen
w danke | teşekkürler
p Guten Morgen, Anna! | Günaydın Anna!
p Guten Tag, Herr Weber. | İyi günler Bay Weber.
p Gute Nacht und bis morgen! / Bis morgen und gute Nacht! | İyi geceler, yarın görüşürüz!
p Vielen Dank und auf Wiedersehen! / Auf Wiedersehen und vielen Dank! | Çok teşekkürler ve hoşça kalın!
p Bis bald! | Yakında görüşürüz!
g {Guten|Gute|Gutes} Abend, Frau Klein! | İyi akşamlar Bayan Klein! | "der Abend" eril. Dilek nesne sayıldığı için Akkusativ olur: guten Abend.
g {Gute|Guten|Guter} Nacht! | İyi geceler! | "die Nacht" dişil, bu yüzden "gute".
g Auf {Wiedersehen|Willkommen|Wiederhören}! | Hoşça kalın! (yüz yüze) | "Wieder-sehen" tekrar görmek demek. "Wiederhören" telefonda söylenir.
r Guten Tag! Wie geht es Ihnen? | İyi günler! Nasılsınız? | Danke, gut. Und Ihnen? | Gute Nacht! | Bis morgen!`,
`Ich heiße … | Adın ne?
t du mu, Sie mi? :: Arkadaşlara, çocuklara ve aileye "du", tanımadığın yetişkinlere ve resmî yerlerde "Sie" denir. "Sie" aslında "onlar" ile aynı kelimedir; 18. yüzyılda birine "onlar" diye hitap etmek saygı göstergesiydi. Bu yüzden fiil de çoğul çekilir: Wie heißen Sie?
w der Name | isim
w heißen | adı olmak
w kommen | gelmek
w wohnen | oturmak, ikamet etmek
w die Türkei | Türkiye
w die Stadt | şehir
p Ich heiße Deniz. | Benim adım Deniz. | Mein Name ist Deniz. ; Ich bin Deniz.
p Wie heißt du? | Adın ne? | Wie ist dein Name?
p Ich komme aus der Türkei. | Türkiye'den geliyorum.
p Ich wohne jetzt in Köln. / Jetzt wohne ich in Köln. | Şimdi Köln'de oturuyorum.
p Woher kommen Sie? | Nerelisiniz? (resmî)
g Ich {komme|kommst|kommt} aus Izmir. | İzmir'den geliyorum. | "ich" ile fiil -e alır: ich komme.
g Wie {heißen|heißt|heiße} Sie? | Adınız ne? (resmî) | Resmî "Sie" ile fiil mastar gibi görünür: Sie heißen.
g Er wohnt {in|aus|nach} Berlin. | O Berlin'de oturuyor. | Bir şehirde bulunmak "in" ile söylenir. "aus" nereden geldiğini, "nach" nereye gittiğini gösterir.
r Woher kommst du? | Nerelisin? | Ich komme aus Ankara. | Um acht Uhr. | Mir geht es gut.`,
`Wie geht's? | Hâl hatır
t Neden "mir"? :: Almancada "Ben iyiyim" denmez, "Es geht mir gut" denir: "Bana iyi gidiyor". "mir" (bana) burada Dativ hâlidir. "Ich bin gut" dersen "Ben (bir işte) iyiyim" anlamına gelir.
w gut | iyi
w müde | yorgun
w krank | hasta
w heute | bugün
w sehr | çok
w leider | ne yazık ki
p Wie geht es dir? | Nasılsın? | Wie geht's dir? ; Wie geht's?
p Mir geht es gut, danke. / Es geht mir gut, danke. / Danke, mir geht es gut. / Danke, es geht mir gut. | İyiyim, teşekkürler.
p Ich bin heute sehr müde. / Heute bin ich sehr müde. | Bugün çok yorgunum.
p Nicht so gut, ich bin krank. | Pek iyi değil, hastayım.
p Und wie geht es Ihnen? | Peki siz nasılsınız?
g Wie geht es {dir|du|dich}? | Nasılsın? | "Sana nasıl gidiyor?" diye sorulur; sana = dir (Dativ).
g Mir geht es {gut|gute|guten}. | İyiyim. | Sıfat fiili nitelediğinde ek almaz.
g Ich {bin|habe|ist} müde. | Yorgunum. | Durum bildiren sıfatlar "sein" ile kullanılır: ich bin.
r Wie geht es dir heute? | Bugün nasılsın? | Leider nicht so gut. | Ich heiße Tim. | Aus Hamburg.`,
    ],
  },
  {
    id: 'u2', title: 'Familie und Freunde', tr: 'Aile ve arkadaşlar', color: '#C4302B',
    lessons: [
`Meine Familie | Ailem
t mein mi, meine mi? :: "mein" kelimesi "ein" gibi çekilir. Özne olarak (Nominativ) eril ve nötr isimde ek almaz (mein Bruder, mein Kind), dişil ve çoğulda -e alır (meine Mutter, meine Eltern). Eril isim nesne olunca -en gelir: Ich habe einen Bruder.
w die Mutter | anne
w der Vater | baba
w der Bruder | erkek kardeş
w die Schwester | kız kardeş
w die Eltern | anne baba
w das Kind | çocuk
p Das ist meine Mutter. | Bu benim annem.
p Mein Bruder heißt Emre. | Erkek kardeşimin adı Emre.
p Ich habe eine Schwester. | Bir kız kardeşim var.
p Meine Eltern wohnen in Bursa. | Annemle babam Bursa'da oturuyor.
p Hast du Kinder? | Çocuğun var mı?
g Das ist {mein|meine|meinen} Vater. | Bu benim babam. | "der Vater" eril; "mein" burada ek almaz.
g Ich habe {einen|ein|eine} Bruder. | Bir erkek kardeşim var. | "haben" Akkusativ ister ve eril "ein" → "einen" olur.
g {Meine|Mein|Meinen} Schwester ist zehn Jahre alt. | Kız kardeşim on yaşında. | "die Schwester" dişil, bu yüzden "meine".
r Hast du Geschwister? | Kardeşin var mı? | Ja, ich habe einen Bruder. | Ja, ich bin müde. | Nein, danke.`,
`Meine Freunde | Arkadaşlarım
t haben ve sein :: Almancanın en çok kullanılan iki fiili düzensizdir: ich habe, du hast, er hat ve ich bin, du bist, er ist. Yaş söylerken "haben" değil "sein" kullanılır, tıpkı Türkçedeki "30 yaşındayım" gibi: Ich bin 30 Jahre alt.
w der Freund | arkadaş (erkek); sevgili
w die Freundin | arkadaş (kadın); sevgili
w nett | nazik, hoş
w lustig | komik
w jung | genç
w alt | yaşlı, eski
p Mein Freund ist sehr nett. | Arkadaşım çok nazik.
p Wie alt bist du? | Kaç yaşındasın?
p Ich bin dreißig Jahre alt. | Otuz yaşındayım.
p Sie ist jung und lustig. | O (kadın) genç ve komik.
p Wir sind gute Freunde. | Biz iyi arkadaşız.
g Du {bist|bin|ist} sehr lustig! | Çok komiksin! | "du" ile sein: du bist.
g Er {hat|habe|hast} viele Freunde. | Onun çok arkadaşı var. | "er" ile haben: er hat.
g Wir {sind|seid|ist} zu Hause. | Biz evdeyiz. | "wir" ile sein: wir sind.
r Wer ist das? | Bu kim? | Das ist meine Freundin Lea. | Das ist sehr teuer. | Ich bin zu Hause.`,
`Was machst du gern? | Hobiler
t gern ile sevmek :: Bir şeyi yapmayı sevdiğini söylemek için fiilin yanına "gern" koyarsın: Ich koche gern. Kelime "begehren" (arzulamak) ile akraba. "gern geschehen" (rica ederim) da buradan gelir: "seve seve oldu".
w lesen | okumak
w kochen | yemek pişirmek
w tanzen | dans etmek
w spielen | oynamak, çalmak
w die Musik | müzik
w gern | severek
p Ich koche gern. | Yemek yapmayı severim.
p Was machst du gern? | Ne yapmayı seversin?
p Er spielt gern Fußball. | O (erkek) futbol oynamayı sever.
p Wir hören oft Musik. / Oft hören wir Musik. | Sık sık müzik dinleriz.
p Liest du gern Bücher? | Kitap okumayı sever misin?
g Meine Schwester {liest|lest|lesen} ein Buch. | Kız kardeşim bir kitap okuyor. | "lesen" düzensizdir: du liest, er/sie liest.
g Ich spiele {gern|mag|gefällt} Gitarre. | Gitar çalmayı severim. | "gern" fiille birlikte "severek" anlamı verir.
g {Tanzt|Tanzen|Tanze} du gern? | Dans etmeyi sever misin? | "du" ile tanzen: du tanzt. Kök -z ile bittiği için yalnızca -t eklenir.
r Was machst du am Wochenende? | Hafta sonu ne yapıyorsun? | Ich spiele Fußball. | Ich komme aus Köln. | Am Montag.`,
    ],
  },
  {
    id: 'u3', title: 'Essen und Trinken', tr: 'Yeme içme', color: '#0A7F7A',
    lessons: [
`Im Café | Kafede
t Kibarca istemek :: "Ich will" kulağa emir gibi gelir. Bunun yerine "Ich möchte" ya da "Ich hätte gern" de. "möchte" aslında "mögen" fiilinin "isterdim" biçimidir; dilek kipi isteği yumuşatır.
w der Kaffee | kahve
w der Tee | çay
w das Wasser | su
w die Milch | süt
w der Kuchen | kek, pasta
w trinken | içmek
p Ich möchte einen Kaffee, bitte. / Ich möchte bitte einen Kaffee. | Bir kahve istiyorum, lütfen.
p Ich hätte gern ein Stück Kuchen. / Ein Stück Kuchen hätte ich gern. | Bir dilim pasta rica ediyorum.
p Trinkst du Tee oder Kaffee? | Çay mı kahve mi içersin?
p Mit Milch und Zucker? | Sütlü ve şekerli mi?
p Das macht vier Euro fünfzig. | Dört avro elli sent tutuyor.
g Ich möchte {einen|ein|eine} Tee. | Bir çay istiyorum. | "der Tee" eril ve nesne: einen Tee.
g Ich trinke {ein|einen|eine} Wasser. | Bir su içiyorum. | "das Wasser" nötr; nötr isimde "ein" değişmez.
g Er {möchte|möchtest|möchten} zahlen. | O hesabı ödemek istiyor. | "er" ile: er möchte (ek almaz).
r Was möchten Sie trinken? | Ne içmek istersiniz? | Einen Tee, bitte. | Ich esse Kuchen. | Gute Nacht.`,
`Im Supermarkt | Markette
t Çoğul ezber ister :: Almancada tek bir çoğul eki yok: der Apfel → die Äpfel, das Ei → die Eier, die Tomate → die Tomaten. İyi haber: çoğulda artikel hep "die". Dişil isimlerin çoğu -n ya da -en alır.
w das Brot | ekmek
w der Käse | peynir
w das Ei | yumurta
w der Apfel | elma
w die Tomate | domates
w kaufen | satın almak
p Ich kaufe Brot und Käse. | Ekmek ve peynir alıyorum.
p Wir brauchen noch Eier. | Bize bir de yumurta lazım.
p Was kostet der Käse? | Peynir ne kadar? | Wie viel kostet der Käse?
p Ich nehme zwei Kilo Tomaten. | İki kilo domates alıyorum.
p Haben Sie auch Äpfel? | Elmanız da var mı?
g Ich brauche {den|der|dem} Käse. | Peynire ihtiyacım var. | "brauchen" Akkusativ ister: der Käse → den Käse.
g Die Äpfel {kosten|kostet|koste} drei Euro. | Elmalar üç avro. | Özne çoğul, bu yüzden fiil -en alır.
g Wir kaufen {das|den|die} Brot. | Ekmeği alıyoruz. | "das Brot" nötr; Akkusativde değişmez.
r Brauchen Sie eine Tüte? | Poşet ister misiniz? | Nein, danke. | Ja, zwei Kilo. | Ich bin satt.`,
`Im Restaurant | Restoranda
t Afiyet olsun :: "Guten Appetit!" yemeğe başlarken herkesin birbirine söylediği dilektir. Öğle vakti iş yerinde yalnızca "Mahlzeit!" duyarsın; bu bir selamdır ve "öğün" demektir. "Gesegnete Mahlzeit" (bereketli öğün) kalıbının kısalmış hâlidir.
w die Speisekarte | menü
w das Fleisch | et
w der Salat | salata
w die Rechnung | hesap, fatura
w lecker | lezzetli
w bestellen | sipariş vermek
p Die Speisekarte, bitte! / Bitte die Speisekarte! | Menü lütfen!
p Ich esse kein Fleisch. | Et yemiyorum.
p Können wir bitte bestellen? / Können wir bestellen, bitte? | Sipariş verebilir miyiz lütfen?
p Der Salat ist sehr lecker. | Salata çok lezzetli.
p Wir möchten bitte zahlen. / Wir möchten zahlen, bitte. | Hesabı ödemek istiyoruz lütfen.
g Ich esse {kein|nicht|keinen} Fleisch. | Et yemem. | İsmi olumsuz yapmak için "kein" kullanılır. "das Fleisch" nötr olduğu için ek almaz.
g Ich nehme {den|der|dem} Salat. | Salatayı alıyorum. | "nehmen" Akkusativ ister: den Salat.
g Die Suppe ist {nicht|kein|keine} heiß. | Çorba sıcak değil. | Sıfat "nicht" ile olumsuz yapılır.
r Zusammen oder getrennt? | Birlikte mi ayrı mı (ödeyeceksiniz)? | Zusammen, bitte. | Mit Milch, bitte. | Sehr lecker.`,
    ],
  },
  {
    id: 'u4', title: 'Mein Tag', tr: 'Günlük hayat', color: '#7A3FA8',
    lessons: [
`Wie spät ist es? | Saat kaç?
t halb zehn = 9.30 :: Türkçede "dokuz buçuk" dediğin saate Almanlar "halb zehn" der: "ona yarım (kala)". Yani dolmakta olan saat söylenir. Çeyrekler: Viertel nach neun (9.15), Viertel vor zehn (9.45).
w die Uhr | saat (alet)
w die Stunde | saat (süre)
w spät | geç
w früh | erken
w halb | yarım, buçuk
w um | (saat) -de, -da
p Wie spät ist es? | Saat kaç? | Wie viel Uhr ist es?
p Es ist halb zehn. | Saat dokuz buçuk.
p Der Film beginnt um acht Uhr. / Um acht Uhr beginnt der Film. | Film saat sekizde başlıyor.
p Es ist Viertel nach sechs. | Saat altıyı çeyrek geçiyor.
p Ich komme um halb drei. / Um halb drei komme ich. | İki buçukta gelirim.
g Der Kurs beginnt {um|am|im} neun Uhr. | Kurs saat dokuzda başlıyor. | Saatle "um", günle "am", ayla "im" kullanılır.
g Es ist {halb acht|acht halb|halb sieben}. | Saat yedi buçuk (7.30). | "halb acht", sekize yarım saat var demektir: 7.30.
g Es ist Viertel {vor|nach|um} zehn. | Saat ona çeyrek var. | vor = kala, nach = geçe.
r Um wie viel Uhr treffen wir uns? | Saat kaçta buluşuyoruz? | Um halb sieben. | Am Montag. | Drei Stunden lang.`,
`Mein Morgen | Sabahım
t Fiil ikiye ayrılır :: "aufstehen" (kalkmak) gibi fiillerde ön ek cümlenin sonuna gider: Ich stehe um sieben Uhr auf. Dinlerken cümlenin sonunu bekle; anlam bazen son kelimede belli olur.
w aufstehen | kalkmak
w frühstücken | kahvaltı etmek
w duschen | duş almak
w anfangen | başlamak
w die Arbeit | iş
w immer | her zaman
p Ich stehe um sieben Uhr auf. / Um sieben Uhr stehe ich auf. | Saat yedide kalkarım.
p Wann stehst du auf? | Ne zaman kalkarsın?
p Ich frühstücke immer zu Hause. | Her zaman evde kahvaltı ederim.
p Die Arbeit fängt um neun an. / Um neun fängt die Arbeit an. | İş dokuzda başlıyor.
p Dann dusche ich. / Ich dusche dann. | Sonra duş alırım.
g Ich stehe früh {auf|an|aus}. | Erken kalkarım. | "aufstehen" fiilinin ön eki "auf" sona gider.
g Der Unterricht {fängt|fangt|fange} um acht an. | Ders sekizde başlıyor. | "anfangen": du fängst, er fängt (a → ä).
g Am Morgen {trinke ich|ich trinke|trinken ich} Tee. | Sabahları çay içerim. | Başa zaman geldiğinde fiil yine 2. sıradadır, özne arkasına geçer.
r Wann stehst du am Sonntag auf? | Pazar günü kaçta kalkarsın? | Um zehn Uhr. | Seit zehn Jahren. | Zu Hause.`,
`Die Woche | Hafta
t Günlerin sırrı :: Montag "ay günü" (Mond), Sonntag "güneş günü" (Sonne) demektir. Mittwoch tam olarak "hafta ortası"dır. Dienstag, Donnerstag ve Freitag tanrı adları taşır: Donnerstag, gök gürültüsü tanrısı Donar'ın günü. Samstag ise "Sabbat" (Şabat) kelimesinden gelir.
w der Montag | pazartesi
w der Mittwoch | çarşamba
w der Samstag | cumartesi
w das Wochenende | hafta sonu
w arbeiten | çalışmak
w die Zeit | zaman
p Am Montag arbeite ich. / Ich arbeite am Montag. | Pazartesi çalışıyorum.
p Hast du am Samstag Zeit? | Cumartesi vaktin var mı?
p Am Wochenende schlafe ich lange. / Ich schlafe am Wochenende lange. | Hafta sonu uzun uyurum.
p Von Montag bis Freitag habe ich Kurs. / Ich habe von Montag bis Freitag Kurs. | Pazartesiden cumaya kadar kursum var.
p Heute ist Mittwoch. | Bugün çarşamba.
g {Am|Um|Im} Dienstag habe ich frei. | Salı günü boşum. | Günlerle "am" kullanılır.
g Hast du heute {Zeit|Uhr|Stunde}? | Bugün vaktin var mı? | die Zeit = zaman, die Uhr = saat (alet).
g Er {arbeitet|arbeit|arbeitest} auch am Samstag. | Cumartesi de çalışıyor. | Kök -t ile bitince araya -e- girer: er arbeitet.
r Hast du am Freitag Zeit? | Cuma vaktin var mı? | Nein, da arbeite ich. | Es ist halb acht. | Ja, heute ist Freitag.`,
    ],
  },
  {
    id: 'u5', title: 'Meine Wohnung', tr: 'Ev', color: '#B85200',
    lessons: [
`Zimmer und Möbel | Odalar ve eşyalar
t Bileşik kelime = son kelimenin artikeli :: Almanca kelimeleri üst üste ekler: schlafen + das Zimmer = das Schlafzimmer. Artikeli her zaman son kelime belirler. Uzun kelimeyi sondan başa oku: Küchentisch, mutfak masası.
w die Wohnung | daire
w das Zimmer | oda
w die Küche | mutfak
w der Tisch | masa
w der Stuhl | sandalye
w das Bett | yatak
p Meine Wohnung hat drei Zimmer. | Dairemin üç odası var.
p Die Küche ist klein, aber schön. | Mutfak küçük ama güzel.
p Der Tisch steht in der Küche. / In der Küche steht der Tisch. | Masa mutfakta duruyor.
p Wir haben vier Stühle. | Dört sandalyemiz var.
p Das Bett ist neu. | Yatak yeni.
g {Das|Der|Die} Schlafzimmer ist groß. | Yatak odası büyük. | Son kelime "das Zimmer", bu yüzden "das Schlafzimmer".
g Ich kaufe {einen|ein|eine} Tisch. | Bir masa satın alıyorum. | "der Tisch" eril ve nesne: einen Tisch.
g Die Küche {ist|hat|bin} klein. | Mutfak küçük. | Özelliği "sein" bildirir: sie ist.
r Wie groß ist die Wohnung? | Daire ne kadar büyük? | Sechzig Quadratmeter. | Sechzig Euro. | Sechzig Jahre.`,
`Wo ist …? | Nerede?
t Nerede? → Dativ :: "Nerede?" sorusunun cevabında in, auf, unter, neben gibi edatlar Dativ alır: der → dem, das → dem, die → der. "in dem" günlük dilde kaynaşır: im. "an dem" de am olur.
w auf | üstünde
w unter | altında
w neben | yanında
w in | içinde
w der Schlüssel | anahtar
w das Handy | cep telefonu
p Wo ist mein Handy? | Cep telefonum nerede?
p Dein Handy liegt auf dem Tisch. | Telefonun masanın üstünde.
p Der Schlüssel ist in der Tasche. | Anahtar çantada.
p Die Katze schläft unter dem Bett. / Unter dem Bett schläft die Katze. | Kedi yatağın altında uyuyor.
p Das Bad ist neben der Küche. / Neben der Küche ist das Bad. | Banyo mutfağın yanında.
g Das Buch liegt auf {dem|den|der} Tisch. | Kitap masanın üstünde duruyor. | Nerede? → Dativ. der Tisch → auf dem Tisch.
g Ich bin in {der|die|dem} Küche. | Mutfaktayım. | Nerede? → Dativ. die Küche → in der Küche.
g Das Auto steht {im|in|ins} Garten. | Araba bahçede duruyor. | in + dem Garten = im Garten.
r Wo ist der Schlüssel? | Anahtar nerede? | Er liegt auf dem Stuhl. | Er kommt aus Bonn. | Um acht Uhr.`,
`Eine Wohnung mieten | Ev kiralama
t Kalt mı warm mı? :: İlanda iki kira yazar. "Kaltmiete" çıplak kira, "Warmmiete" ısınma ve yan giderler (Nebenkosten) dahil kiradır. Ayrıca "Kaution", yani depozito istenir.
w die Miete | kira
w mieten | kiralamak
w teuer | pahalı
w hell | aydınlık
w der Balkon | balkon
w frei | boş
p Ist die Wohnung noch frei? | Daire hâlâ boş mu?
p Wie hoch ist die Miete? | Kira ne kadar?
p Die Wohnung ist hell, aber teuer. | Daire aydınlık ama pahalı.
p Gibt es einen Balkon? | Balkon var mı?
p Wann kann ich die Wohnung sehen? | Daireyi ne zaman görebilirim?
g Es gibt {einen|ein|einem} Balkon. | Bir balkon var. | "es gibt" her zaman Akkusativ ister: einen Balkon.
g Ich kann die Wohnung {mieten|miete|mietet}. | Daireyi kiralayabilirim. | "kann" ile ikinci fiil mastar olur ve sona gider.
g Die Miete ist zu {hoch|groß|lang}. | Kira fazla yüksek. | Kira için "hoch" (yüksek) denir.
r Wie hoch ist die Miete? | Kira ne kadar? | Siebenhundert Euro warm. | Im dritten Stock. | Drei Zimmer.`,
    ],
  },
  {
    id: 'u6', title: 'Unterwegs', tr: 'Yolda', color: '#C2327A',
    lessons: [
`Nach dem Weg fragen | Yol sormak
t Entschuldigung! :: Birini durdurmak için önce "Entschuldigung" de. Kelimenin içinde "Schuld" (suç, borç) var; "ent-" eki uzaklaştırır. Yani aslında "beni suçtan arındırın" demiş olursun.
w links | sol(a)
w rechts | sağ(a)
w geradeaus | düz
w die Straße | cadde, sokak
w der Bahnhof | tren istasyonu
w weit | uzak
p Entschuldigung, wo ist der Bahnhof? | Affedersiniz, tren istasyonu nerede?
p Gehen Sie geradeaus und dann links. | Düz gidin, sonra sola.
p Ist es weit von hier? / Ist es von hier weit? | Buradan uzak mı?
p Die Bank ist an der Ecke. / An der Ecke ist die Bank. | Banka köşede.
p Ich bin nicht von hier. | Ben buralı değilim.
g {Gehen|Geht|Gehe} Sie nach rechts! | Sağa gidin! | Resmî emir: fiil + Sie. Gehen Sie!
g Wie komme ich {zum|zur|zu} Bahnhof? | İstasyona nasıl giderim? | zu + dem = zum (der Bahnhof). Dişil isimde zur olur.
g Nehmen Sie die {zweite|zwei|zweiten} Straße links. | İkinci sokaktan sola dönün. | Sıra sayısı: zweite (ikinci).
r Ist es weit? | Uzak mı? | Nein, nur fünf Minuten zu Fuß. | Ja, ich bin müde. | Um fünf Uhr.`,
`Bus und Bahn | Otobüs ve tren
t mit + Dativ :: "mit" her zaman Dativ ister: der Bus → mit dem Bus, die Bahn → mit der Bahn. Yürüyerek gitmek ise "zu Fuß" kalıbıyla söylenir; artikel almaz.
w der Bus | otobüs
w der Zug | tren
w die Haltestelle | durak
w umsteigen | aktarma yapmak
w das Fahrrad | bisiklet
w fahren | (araçla) gitmek
p Ich fahre mit dem Bus zur Arbeit. / Zur Arbeit fahre ich mit dem Bus. / Mit dem Bus fahre ich zur Arbeit. | İşe otobüsle gidiyorum.
p Der Zug hat zehn Minuten Verspätung. | Trenin on dakika rötarı var.
p Wo muss ich umsteigen? | Nerede aktarma yapmam gerekiyor?
p Fährt der Bus zum Rathaus? | Bu otobüs belediyeye gidiyor mu?
p Sie fährt gern Fahrrad. | O (kadın) bisiklet sürmeyi sever.
g Wir fahren mit {der|die|dem} U-Bahn. | Metroyla gidiyoruz. | "mit" Dativ ister: die U-Bahn → mit der U-Bahn.
g {Fährst|Fahrst|Fährt} du mit dem Auto? | Arabayla mı gidiyorsun? | "fahren": du fährst (a → ä).
g Ich gehe {zu Fuß|mit Fuß|zum Fuß}. | Yürüyerek gidiyorum. | Sabit kalıp: zu Fuß.
r Wie kommst du zur Arbeit? | İşe nasıl gidiyorsun? | Mit dem Fahrrad. | Um acht Uhr. | Sehr weit.`,
`Eine Fahrkarte, bitte | Bilet almak
t nach, zu, in :: Şehir ve ülke adlarında "nach" (nach Berlin), kişi ve yerlerde "zu" (zum Arzt), artikelli ülkelerde "in" kullanılır: Ich fliege in die Türkei. Ev istisnadır: nach Hause (eve), zu Hause (evde).
w die Fahrkarte | bilet
w einfach | tek yön; kolay
w hin und zurück | gidiş dönüş
w das Gleis | peron
w abfahren | hareket etmek
w ankommen | varmak
p Eine Fahrkarte nach München, bitte. / Bitte eine Fahrkarte nach München. | Münih'e bir bilet lütfen.
p Einfach oder hin und zurück? | Tek yön mü, gidiş dönüş mü?
p Der Zug fährt von Gleis sieben ab. | Tren yedinci perondan kalkıyor.
p Wann kommt der Zug in Köln an? | Tren Köln'e ne zaman varıyor?
p Ich fliege im Sommer in die Türkei. / Im Sommer fliege ich in die Türkei. | Yazın Türkiye'ye uçuyorum.
g Ich fahre {nach|zu|zur} Hamburg. | Hamburg'a gidiyorum. | Şehirlere "nach" ile gidilir.
g Wir fliegen in {die|den|dem} Türkei. | Türkiye'ye uçuyoruz. | Nereye? → Akkusativ: in die Türkei.
g Der Zug kommt um elf {an|ab|auf}. | Tren on birde varıyor. | ankommen = varmak, ön ek sona gider. abfahren = kalkmak.
r Einfach oder hin und zurück? | Tek yön mü, gidiş dönüş mü? | Hin und zurück, bitte. | Von Gleis sieben. | Zwei Stunden.`,
    ],
  },
  {
    id: 'u7', title: 'Einkaufen', tr: 'Alışveriş', color: '#2B6CB0',
    lessons: [
`Kleidung | Giysiler
t Hoşuma gidiyor :: "Die Jacke gefällt mir" kelimesi kelimesine "Ceket bana hoş geliyor" demektir. Türkçedeki "hoşuma gidiyor" ile aynı mantık: beğenilen şey özne, beğenen kişi Dativ (mir, dir, Ihnen).
w die Jacke | ceket
w die Hose | pantolon
w das Hemd | gömlek
w der Schuh | ayakkabı
w die Größe | beden
w anprobieren | denemek (giysi)
p Die Jacke gefällt mir. / Mir gefällt die Jacke. | Ceket hoşuma gidiyor.
p Kann ich die Hose anprobieren? | Pantolonu deneyebilir miyim?
p Welche Größe haben Sie? | Kaç beden giyiyorsunuz?
p Das Hemd ist mir zu klein. / Mir ist das Hemd zu klein. | Gömlek bana küçük geliyor.
p Diese Schuhe sind sehr bequem. | Bu ayakkabılar çok rahat.
g Die Schuhe {gefallen|gefällt|gefalle} mir. | Ayakkabılar hoşuma gidiyor. | Özne "die Schuhe" çoğul: sie gefallen.
g Gefällt {dir|du|dich} das Hemd? | Gömleği beğendin mi? | "gefallen" Dativ ister: dir.
g Ich suche {einen|ein|eine} Pullover. | Bir kazak arıyorum. | "der Pullover" eril ve nesne: einen.
r Passt Ihnen die Hose? | Pantolon size oldu mu? | Nein, sie ist zu eng. | Ja, ich trinke gern Tee. | Dreißig Euro.`,
`Was kostet das? | Fiyat sormak
t Sayılar ters okunur :: 25 = fünfundzwanzig, yani "beş ve yirmi". Önce birler, sonra onlar basamağı söylenir. Telefon numarası not alırken bu yüzden herkes zorlanır; sayıyı sonuna kadar dinle, sonra yaz.
w der Preis | fiyat
w billig | ucuz
w das Angebot | teklif, indirim
w die Kasse | kasa
w bar | nakit
w die Karte | kart
p Wie viel kostet das? | Bu ne kadar? | Was kostet das?
p Das ist mir zu teuer. / Mir ist das zu teuer. | Bu bana çok pahalı.
p Ist das heute im Angebot? | Bu bugün indirimde mi?
p Kann ich mit Karte zahlen? | Kartla ödeyebilir miyim?
p Die Kasse ist da vorne. / Da vorne ist die Kasse. | Kasa şurada, ön tarafta.
g Das macht {fünfundzwanzig|zwanzigfünf|zwanzigundfünf} Euro. | Yirmi beş avro tutuyor. | Önce birler: fünf-und-zwanzig.
g Zahlen Sie {bar|barlich|Bar mit}? | Nakit mi ödüyorsunuz? | "bar zahlen" sabit kalıptır.
g Der Mantel ist {im|am|in} Angebot. | Palto indirimde. | Kalıp: im Angebot sein.
r Zahlen Sie bar oder mit Karte? | Nakit mi kart mı? | Mit Karte, bitte. | Das ist zu teuer. | An der Kasse.`,
`Umtauschen | İade ve değişim
t Dativ kime, Akkusativ neyi? :: "Ich gebe dem Verkäufer den Bon": Kime? dem Verkäufer (Dativ). Neyi? den Bon (Akkusativ). Türkçedeki "satıcıya fişi" ile aynı düzen: -e hâli çoğu zaman Dativ, -i hâli çoğu zaman Akkusativ olur, ama her fiilde değil.
w kaputt | bozuk
w umtauschen | değiştirmek (ürün)
w der Bon | fiş
w zurückgeben | iade etmek
w gestern | dün
w das Geld | para
p Ich möchte das umtauschen. | Bunu değiştirmek istiyorum.
p Das Gerät ist leider kaputt. / Leider ist das Gerät kaputt. | Cihaz maalesef bozuk.
p Haben Sie den Bon noch? / Haben Sie noch den Bon? | Fiş hâlâ sizde mi?
p Ich bekomme mein Geld zurück. | Paramı geri alıyorum.
p Können Sie mir bitte helfen? / Können Sie mir helfen, bitte? | Bana yardım edebilir misiniz lütfen?
g Ich gebe {dem|den|der} Mann den Bon. | Adama fişi veriyorum. | Kime? → Dativ. der Mann → dem Mann.
g Können Sie {mir|mich|ich} helfen? | Bana yardım edebilir misiniz? | "helfen" Dativ ister: mir.
g Hier ist {der|den|dem} Bon. | Fiş burada. | Burada "Bon" özne, bu yüzden Nominativ.
r Was ist das Problem? | Sorun nedir? | Die Jacke ist kaputt. | Ich zahle bar. | In Größe M.`,
    ],
  },
  {
    id: 'u8', title: 'Termine und Gesundheit', tr: 'Randevu ve sağlık', color: '#44702A',
    lessons: [
`Beim Arzt | Doktorda
t Ağrı nasıl söylenir? :: Vücut parçası + "-schmerzen": Kopfschmerzen (baş ağrısı), Bauchschmerzen (karın ağrısı). Ya da "Mein Kopf tut weh" (başım ağrıyor). "wehtun" ayrılabilen bir fiildir.
w der Arzt | doktor
w der Kopf | baş
w der Bauch | karın
w das Fieber | ateş
w die Tablette | hap
w der Hals | boğaz
p Ich habe Kopfschmerzen. | Başım ağrıyor.
p Mein Hals tut weh. | Boğazım ağrıyor.
p Seit wann haben Sie Fieber? | Ne zamandan beri ateşiniz var?
p Nehmen Sie diese Tabletten dreimal am Tag. / Nehmen Sie dreimal am Tag diese Tabletten. | Bu hapları günde üç kez alın.
p Gute Besserung! | Geçmiş olsun!
g Ich habe {seit|vor|für} zwei Tagen Fieber. | İki gündür ateşim var. | Başlayıp hâlâ süren durum: seit + Dativ.
g Mein Bauch tut {weh|Schmerzen|krank}. | Karnım ağrıyor. | "wehtun" fiili: es tut weh.
g Herr Weber, Sie {müssen|musst|muss} viel trinken. | Bay Weber, bol bol su içmelisiniz. | Resmî "Sie" ile: Sie müssen.
r Was fehlt Ihnen? | Neyiniz var? | Ich habe Husten und Fieber. | Um zehn Uhr. | Ich bin Arzt.`,
`Einen Termin machen | Randevu almak
t der Termin :: Almanya'da doktordan bankaya kadar her şey randevuyla yürür. "Termin" Latince "terminus" (sınır taşı) kelimesinden gelir; zamana konmuş bir sınır. Arkadaşla buluşma için "Verabredung" denir, "Termin" değil.
w der Termin | randevu
w die Praxis | muayenehane
w absagen | iptal etmek
w verschieben | ertelemek
w pünktlich | dakik
w nächste Woche | gelecek hafta
p Ich hätte gern einen Termin. | Bir randevu rica ediyorum.
p Passt Ihnen Dienstag um zehn? | Salı saat on size uyar mı?
p Ich muss den Termin leider absagen. / Leider muss ich den Termin absagen. / Ich muss leider den Termin absagen. | Maalesef randevuyu iptal etmem gerekiyor.
p Können wir den Termin verschieben? | Randevuyu erteleyebilir miyiz?
p Bitte kommen Sie pünktlich. / Kommen Sie bitte pünktlich. | Lütfen tam vaktinde gelin.
g Haben Sie nächste Woche {einen|ein|einem} Termin frei? | Gelecek hafta boş randevunuz var mı? | "der Termin" eril ve nesne: einen Termin.
g Ich muss den Termin {absagen|absage|sagen ab}. | Randevuyu iptal etmeliyim. | Modal fiille mastar bölünmez ve sona gider.
g Der Termin ist {am|um|im} dritten Mai. | Randevu 3 Mayıs'ta. | Tarih "am" ile söylenir.
r Passt es Ihnen am Donnerstag? | Perşembe size uyar mı? | Ja, das passt mir gut. | Ja, ich bin krank. | Nein, danke, ich bin satt.`,
`Regeln: müssen, dürfen | Kurallar
t nicht müssen ≠ -memeli :: "Du musst nicht kommen", "Gelmek zorunda değilsin" demektir; "Gelmemelisin" değil! Yasak için "dürfen" kullan: Hier darf man nicht rauchen (Burada sigara içilmez).
w müssen | zorunda olmak
w dürfen | izni olmak
w können | -ebilmek
w rauchen | sigara içmek
w leise | sessiz
w verboten | yasak
p Hier darf man nicht rauchen. / Man darf hier nicht rauchen. | Burada sigara içilmez.
p Du musst heute nicht kommen. / Heute musst du nicht kommen. | Bugün gelmek zorunda değilsin.
p Darf ich hier parken? | Buraya park edebilir miyim? | Kann ich hier parken?
p Ich kann heute nicht arbeiten. / Heute kann ich nicht arbeiten. | Bugün çalışamam.
p Bitte seien Sie leise. / Seien Sie bitte leise. | Lütfen sessiz olun.
g Hier {darf|muss|möchte} man nicht telefonieren, es ist verboten. | Burada telefonla konuşulmaz, yasak. | Yasak: nicht dürfen.
g Morgen ist Sonntag, ich {muss|musst|müssen} nicht arbeiten. | Yarın pazar, çalışmak zorunda değilim. | Zorunluluk yok: nicht müssen. "ich" ile: ich muss.
g {Kannst|Kann|Könnst} du mir helfen? | Bana yardım edebilir misin? | "können": ich kann, du kannst.
r Darf ich hier fotografieren? | Burada fotoğraf çekebilir miyim? | Nein, das ist verboten. | Ja, um zehn Uhr. | Das ist ein Foto.`,
    ],
  },
] as const;
