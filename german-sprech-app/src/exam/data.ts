import { CourseLevel } from '../course/types';
import { upperExams } from './upper';

/**
 * Practice for the four parts every German certificate exam shares. All texts
 * and tasks are written for this app; none are taken from real exam papers.
 */
export interface Question {
  q: string;
  options: string[];
  /** index into options */
  answer: number;
  why: string;
}
export interface ReadingTask {
  title: string;
  text: string;
  questions: Question[];
}
export interface ListeningTask {
  title: string;
  /** spoken in turn; "A" and "B" get different voices */
  lines: { who: 'A' | 'B'; de: string }[];
  questions: Question[];
}
export interface WritingTask {
  situation: string;
  points: string[];
  minWords: number;
  phrases: { de: string; tr: string }[];
  sample: string;
}
export interface SpeakingTask {
  title: string;
  task: string;
  seconds: number;
  hints: string[];
  sample: string;
}
export interface ExamSet {
  level: CourseLevel;
  lesen: ReadingTask[];
  hoeren: ListeningTask[];
  schreiben: WritingTask;
  sprechen: SpeakingTask[];
}

export const exams: ExamSet[] = [
  {
    level: 'A1',
    lesen: [
      {
        title: 'Eine Nachricht von Lena',
        text: 'Hallo Deniz,\n\nam Samstag habe ich Geburtstag und mache eine kleine Party. Sie beginnt um 18 Uhr bei mir zu Hause. Wir grillen im Garten. Fleisch und Getränke habe ich schon. Kannst du bitte einen Salat mitbringen?\n\nBei Regen essen wir in der Küche.\n\nViele Grüße\nLena',
        questions: [
          { q: 'Wann beginnt die Party?', options: ['Um acht Uhr morgens', 'Um sechs Uhr abends', 'Um acht Uhr abends'], answer: 1, why: '"18 Uhr" akşam altı demektir. Günlük dilde "sechs Uhr abends" denir.' },
          { q: 'Was soll Deniz mitbringen?', options: ['Salat', 'Fleisch', 'Getränke'], answer: 0, why: '"Kannst du bitte einen Salat mitbringen?" Et ve içecekler zaten var ("habe ich schon").' },
          { q: 'Was machen sie, wenn es regnet?', options: ['Die Party ist am Sonntag.', 'Sie essen im Garten.', 'Sie essen in der Küche.'], answer: 2, why: '"Bei Regen" = yağmur yağarsa. O zaman mutfakta yenecek.' },
        ],
      },
      {
        title: 'Schild an der Tür',
        text: 'Praxis Dr. Sommer\n\nSprechzeiten:\nMontag bis Donnerstag 8–12 Uhr und 14–17 Uhr\nFreitag 8–12 Uhr\n\nVom 3. bis 14. August ist die Praxis geschlossen.\nIn dringenden Fällen gehen Sie bitte zu Frau Dr. Yildiz, Gartenstraße 9.',
        questions: [
          { q: 'Sie möchten am Freitag um 15 Uhr kommen. Geht das?', options: ['Ja', 'Nein', 'Nur mit Termin'], answer: 1, why: 'Cuma yalnızca 8–12 arası açık.' },
          { q: 'Sie sind am 10. August sehr krank. Was machen Sie?', options: ['Ich gehe zu Dr. Sommer.', 'Ich warte bis September.', 'Ich gehe in die Gartenstraße 9.'], answer: 2, why: '3–14 Ağustos kapalı. "In dringenden Fällen" = acil durumlarda diğer doktora gidilir.' },
        ],
      },
    ],
    hoeren: [
      {
        title: 'Am Bahnhof',
        lines: [
          { who: 'A', de: 'Guten Tag. Wann fährt der nächste Zug nach Bremen?' },
          { who: 'B', de: 'Um zehn Uhr zwanzig, von Gleis vier.' },
          { who: 'A', de: 'Muss ich umsteigen?' },
          { who: 'B', de: 'Ja, einmal, in Hannover.' },
          { who: 'A', de: 'Und was kostet die Fahrkarte?' },
          { who: 'B', de: 'Neunundzwanzig Euro.' },
        ],
        questions: [
          { q: 'Von welchem Gleis fährt der Zug?', options: ['Gleis 10', 'Gleis 4', 'Gleis 20'], answer: 1, why: '"von Gleis vier". 10.20 ise kalkış saati.' },
          { q: 'Wo muss die Person umsteigen?', options: ['In Hannover', 'In Bremen', 'Sie muss nicht umsteigen.'], answer: 0, why: '"einmal, in Hannover" = bir kez, Hannover\'de.' },
          { q: 'Was kostet die Fahrkarte?', options: ['92 Euro', '19 Euro', '29 Euro'], answer: 2, why: 'neun-und-zwanzig: önce 9, sonra 20 → 29.' },
        ],
      },
      {
        title: 'Auf der Mailbox',
        lines: [
          { who: 'A', de: 'Hallo Emre, hier ist Jan. Ich kann heute leider nicht zum Fußball kommen. Ich muss länger arbeiten. Hast du morgen Zeit? Wir können um halb sieben spielen. Ruf mich bitte an. Tschüss!' },
        ],
        questions: [
          { q: 'Warum kommt Jan heute nicht?', options: ['Er ist krank.', 'Er muss arbeiten.', 'Er hat kein Auto.'], answer: 1, why: '"Ich muss länger arbeiten" = daha uzun çalışmam gerekiyor.' },
          { q: 'Um wie viel Uhr möchte er morgen spielen?', options: ['18.30 Uhr', '19.30 Uhr', '17.30 Uhr'], answer: 0, why: '"halb sieben" yediye yarım saat var: 6.30, yani 18.30.' },
        ],
      },
    ],
    schreiben: {
      situation: 'Doktordaki randevuna gelemiyorsun. Muayenehaneye kısa bir e-posta yaz.',
      points: ['Neden yazdığını söyle (hangi randevu, ne zaman?)', 'Neden gelemediğini açıkla', 'Yeni bir randevu iste'],
      minWords: 30,
      phrases: [
        { de: 'Sehr geehrte Damen und Herren,', tr: 'Sayın Yetkililer,' },
        { de: 'ich habe am … einen Termin.', tr: '… günü randevum var.' },
        { de: 'Leider kann ich nicht kommen. Ich muss …', tr: 'Maalesef gelemiyorum. … gerekiyor.' },
        { de: 'Haben Sie nächste Woche einen Termin frei?', tr: 'Gelecek hafta boş randevunuz var mı?' },
        { de: 'Mit freundlichen Grüßen', tr: 'Saygılarımla' },
      ],
      sample: 'Sehr geehrte Damen und Herren,\n\nich habe am Dienstag um 10 Uhr einen Termin. Leider kann ich nicht kommen. Ich muss arbeiten. Haben Sie nächste Woche einen Termin frei? Ich habe am Montag oder am Mittwoch Zeit.\n\nVielen Dank und mit freundlichen Grüßen\nDeniz Kaya',
    },
    sprechen: [
      {
        title: 'Sich vorstellen',
        task: 'Kendini tanıt.',
        seconds: 60,
        hints: ['Name', 'Alter', 'Land', 'Wohnort', 'Sprachen', 'Beruf', 'Hobby'],
        sample: 'Hallo, ich heiße Deniz. Ich bin 32 Jahre alt und komme aus der Türkei. Jetzt wohne ich in Dortmund. Ich spreche Türkisch, Englisch und ein bisschen Deutsch. Ich bin Koch von Beruf. In meiner Freizeit spiele ich gern Fußball.',
      },
      {
        title: 'Fragen und antworten',
        task: '"Einkaufen" konusunda üç soru sor ve her birine kendin cevap ver. (Sınavda soruyu sen sorarsın, karşındaki cevap verir; sonra roller değişir.)',
        seconds: 45,
        hints: ['Wo …?', 'Was …?', 'Wie viel …?', 'Kaufen Sie gern …?'],
        sample: 'Wo kaufen Sie Brot? – Ich kaufe Brot beim Bäcker in der Bahnhofstraße. Wie viel kostet ein Brot? – Ungefähr vier Euro. Kaufen Sie gern im Supermarkt ein? – Ja, er ist groß und nicht teuer.',
      },
    ],
  },
  {
    level: 'A2',
    lesen: [
      {
        title: 'Aushang im Treppenhaus',
        text: 'Liebe Nachbarinnen und Nachbarn,\n\nvom 6. bis 10. Mai werden in unserem Haus die Wasserleitungen repariert. In dieser Zeit gibt es zwischen 9 und 15 Uhr kein warmes Wasser. Kaltes Wasser haben Sie den ganzen Tag, nur am Mittwoch, dem 8. Mai, ist das Wasser von 10 bis 12 Uhr ganz abgestellt.\n\nDie Handwerker müssen am Donnerstag auch in Ihre Wohnung. Wenn Sie nicht zu Hause sind, geben Sie Ihren Schlüssel bitte bis Mittwochabend bei Ihrer Nachbarin Frau Kern im Erdgeschoss ab.\n\nVielen Dank für Ihr Verständnis!\nIhre Hausverwaltung',
        questions: [
          { q: 'Wann gibt es gar kein Wasser?', options: ['Jeden Tag von 9 bis 15 Uhr', 'Am Mittwoch von 10 bis 12 Uhr', 'Am Donnerstag den ganzen Tag'], answer: 1, why: '"ganz abgestellt" = tamamen kesik. Diğer günlerde 9–15 arasında yalnızca sıcak su yok.' },
          { q: 'Was sollen Bewohner tun, die am Donnerstag arbeiten?', options: ['Den Schlüssel abgeben', 'Die Handwerker anrufen', 'Zu Hause bleiben'], answer: 0, why: '"geben Sie Ihren Schlüssel … bei Frau Kern ab" = anahtarı bırakın.' },
          { q: 'Wer ist Frau Kern?', options: ['Eine Handwerkerin', 'Die Chefin der Hausverwaltung', 'Eine Nachbarin im Erdgeschoss'], answer: 2, why: '"bei Ihrer Nachbarin Frau Kern im Erdgeschoss" = zemin kattaki komşunuz Frau Kern\'de.' },
        ],
      },
      {
        title: 'Eine E-Mail von der Arbeit',
        text: 'Hallo zusammen,\n\nunser Sommerfest findet dieses Jahr am 21. Juni statt. Wir treffen uns um 14 Uhr am See, nicht wie letztes Jahr im Büro. Familie und Freunde sind herzlich willkommen.\n\nEs gibt auch einen Bus. Er fährt um 13.15 Uhr vor der Firma ab. Bitte sagt mir bis Freitag, ob ihr kommt und mit wie vielen Personen, damit ich genug Essen bestellen kann.\n\nLiebe Grüße\nSandra',
        questions: [
          { q: 'Was ist dieses Jahr anders?', options: ['Die Uhrzeit', 'Der Ort', 'Die Familie darf nicht mitkommen.'], answer: 1, why: '"am See, nicht wie letztes Jahr im Büro": yer değişti.' },
          { q: 'Warum braucht Sandra die Antwort bis Freitag?', options: ['Sie muss Essen bestellen.', 'Sie muss einen Bus mieten.', 'Sie fährt am Freitag in Urlaub.'], answer: 0, why: '"damit ich genug Essen bestellen kann" = yeterince yemek sipariş edebilmem için.' },
        ],
      },
    ],
    hoeren: [
      {
        title: 'Ein Anruf bei der Vermieterin',
        lines: [
          { who: 'A', de: 'Guten Tag, Frau Beck. Ich rufe wegen der Wohnung in der Lindenstraße an. Ist sie noch frei?' },
          { who: 'B', de: 'Ja, aber es gibt schon viele Interessenten. Was möchten Sie wissen?' },
          { who: 'A', de: 'Wie hoch ist die Miete? In der Anzeige steht sechshundertfünfzig Euro.' },
          { who: 'B', de: 'Das ist die Kaltmiete. Mit Heizung und Wasser sind es achthundert.' },
          { who: 'A', de: 'Gut. Und darf ich eine Katze haben?' },
          { who: 'B', de: 'Eine Katze ist kein Problem, aber keine Hunde. Können Sie am Dienstag um siebzehn Uhr kommen?' },
          { who: 'A', de: 'Am Dienstag arbeite ich bis sechs. Geht auch halb sieben?' },
          { who: 'B', de: 'Ja, das passt.' },
        ],
        questions: [
          { q: 'Wie hoch ist die Miete mit Heizung und Wasser?', options: ['650 Euro', '800 Euro', '860 Euro'], answer: 1, why: 'Kaltmiete 650; ısınma ve su dahil 800.' },
          { q: 'Welche Tiere sind erlaubt?', options: ['Katzen', 'Hunde', 'Keine Tiere'], answer: 0, why: '"Eine Katze ist kein Problem, aber keine Hunde."' },
          { q: 'Wann ist die Besichtigung?', options: ['Am Dienstag um 17 Uhr', 'Am Dienstag um 18 Uhr', 'Am Dienstag um 18.30 Uhr'], answer: 2, why: '"halb sieben" = 18.30. 17.00 ev sahibesinin ilk önerisiydi, 18.00 ise işin bittiği saat.' },
        ],
      },
      {
        title: 'Durchsage im Supermarkt',
        lines: [
          { who: 'B', de: 'Liebe Kundinnen und Kunden, heute haben wir frische Erdbeeren im Angebot, fünfhundert Gramm für nur zwei Euro neunundvierzig. Bitte beachten Sie: Wir schließen heute wegen des Feiertags schon um achtzehn Uhr. Morgen bleibt unser Markt geschlossen. Wir wünschen Ihnen einen schönen Feiertag.' },
        ],
        questions: [
          { q: 'Was kostet heute weniger?', options: ['Getränke', 'Brot', 'Erdbeeren'], answer: 2, why: '"im Angebot" = indirimde. İndirimdeki ürün çilek.' },
          { q: 'Warum schließt der Markt früher?', options: ['Wegen des Feiertags', 'Wegen Krankheit', 'Wegen einer Reparatur'], answer: 0, why: '"wegen des Feiertags" = resmî tatil nedeniyle.' },
        ],
      },
    ],
    schreiben: {
      situation: 'Arkadaşın Lukas seni hafta sonundaki doğum günü partisine davet etti. Ona cevap yaz.',
      points: ['Davet için teşekkür et', 'Geleceğini söyle, ama geç kalacağını belirt ve nedenini yaz', 'Ne getirebileceğini sor'],
      minWords: 40,
      phrases: [
        { de: 'Lieber Lukas,', tr: 'Sevgili Lukas,' },
        { de: 'vielen Dank für die Einladung!', tr: 'davet için çok teşekkürler!' },
        { de: 'Ich komme gern, aber …', tr: 'Seve seve gelirim ama …' },
        { de: 'Was soll ich mitbringen?', tr: 'Ne getireyim?' },
        { de: 'Ich freue mich auf …', tr: '… için sabırsızlanıyorum.' },
        { de: 'Liebe Grüße', tr: 'Sevgiler' },
      ],
      sample: 'Lieber Lukas,\n\nvielen Dank für die Einladung! Ich komme sehr gern zu deiner Party. Leider kann ich erst um 21 Uhr da sein, weil ich am Samstag bis acht arbeiten muss. Was soll ich mitbringen? Ich könnte einen Salat oder einen Kuchen machen.\n\nIch freue mich schon auf Samstag!\n\nLiebe Grüße\nDeniz',
    },
    sprechen: [
      {
        title: 'Von sich erzählen',
        task: 'Geçen hafta sonunu anlat. Geçmiş zaman kullan: fiillerde Perfekt, sein ve haben için "war" ve "hatte".',
        seconds: 75,
        hints: ['Wo waren Sie?', 'Mit wem?', 'Was haben Sie gemacht?', 'Wie war es?'],
        sample: 'Am Samstag war ich mit meiner Schwester in Köln. Wir sind mit dem Zug gefahren. Zuerst haben wir den Dom besichtigt und dann in einem türkischen Restaurant gegessen. Am Abend waren wir müde, aber es war ein sehr schöner Tag.',
      },
      {
        title: 'Etwas planen',
        task: 'Bir arkadaşınla sinemaya gitmek istiyorsun. Gün, saat ve buluşma yeri öner.',
        seconds: 75,
        hints: ['Hast du … Zeit?', 'Wie wäre es mit …?', 'Treffen wir uns …?', 'Das passt mir (nicht).'],
        sample: 'Hast du am Freitagabend Zeit? Ich möchte gern ins Kino gehen. Der Film beginnt um acht. Wie wäre es, wenn wir vorher etwas essen? Treffen wir uns um halb sieben vor dem Bahnhof? Wenn dir das nicht passt, können wir auch am Samstag gehen.',
      },
    ],
  },
  {
    level: 'B1',
    lesen: [
      {
        title: 'Ein Jahr ohne Auto',
        text: 'Vor zwölf Monaten hat Familie Brandt aus Kassel ihr Auto verkauft. "Eigentlich war es ein Zufall", erzählt Mutter Julia. "Das Auto war kaputt, und die Reparatur hätte mehr gekostet, als es wert war. Da haben wir gesagt: Wir versuchen es ein Jahr lang ohne."\n\nDie ersten Wochen waren schwierig. Besonders der große Einkauf am Samstag wurde zum Problem. Inzwischen kauft die Familie öfter, aber weniger ein, und zwar mit dem Lastenrad. Die beiden Kinder fahren mit dem Bus zum Sport und sind dadurch selbstständiger geworden.\n\nInsgesamt hat die Familie rund 3.000 Euro gespart. Trotzdem will Julia nicht behaupten, dass jeder auf das Auto verzichten kann: "In dem Dorf, in dem meine Eltern leben, fährt der letzte Bus um 18 Uhr. Da geht es einfach nicht." Für den Urlaub mieten die Brandts ab und zu einen Wagen. Ein eigenes Auto wollen sie vorerst nicht mehr.',
        questions: [
          { q: 'Warum hat die Familie das Auto verkauft?', options: ['Sie wollte die Umwelt schützen.', 'Die Reparatur wäre zu teuer gewesen.', 'Die Kinder wollten lieber Bus fahren.'], answer: 1, why: '"die Reparatur hätte mehr gekostet, als es wert war": tamir, arabanın değerinden pahalıydı. Julia "Zufall" (tesadüf) diyor.' },
          { q: 'Was hat sich beim Einkaufen geändert?', options: ['Sie kaufen häufiger kleine Mengen.', 'Sie lassen sich alles liefern.', 'Sie kaufen nur noch samstags.'], answer: 0, why: '"öfter, aber weniger" = daha sık ama daha az.' },
          { q: 'Was denkt Julia über das Leben ohne Auto?', options: ['Jeder sollte sein Auto verkaufen.', 'Auf dem Land ist es kaum möglich.', 'Es war ein Fehler.'], answer: 1, why: 'Köydeki son otobüs 18.00\'de: "Da geht es einfach nicht."' },
          { q: 'Wie fahren die Brandts in den Urlaub?', options: ['Immer mit dem Zug', 'Sie machen keinen Urlaub mehr.', 'Manchmal mit einem Mietwagen'], answer: 2, why: '"mieten … ab und zu einen Wagen" = ara sıra araba kiralıyorlar.' },
        ],
      },
      {
        title: 'Benutzungsordnung der Stadtbibliothek',
        text: 'Mit dem Bibliotheksausweis können Sie bis zu 20 Medien gleichzeitig ausleihen. Die Leihfrist beträgt vier Wochen, für Filme und Zeitschriften eine Woche. Sie können die Frist zweimal verlängern, sofern niemand das Medium vorbestellt hat.\n\nBei verspäteter Rückgabe zahlen Sie 50 Cent pro Woche und Medium. Verlorene oder beschädigte Medien müssen ersetzt werden.\n\nIm Lesesaal ist Essen nicht gestattet; Wasser in geschlossenen Flaschen ist erlaubt. Telefonieren Sie bitte nur im Eingangsbereich.',
        questions: [
          { q: 'Sie haben einen Film ausgeliehen. Wie lange dürfen Sie ihn behalten?', options: ['Eine Woche', 'Zwei Wochen', 'Vier Wochen'], answer: 0, why: 'Dört hafta kitaplar için; "für Filme und Zeitschriften eine Woche".' },
          { q: 'Wann können Sie die Frist nicht verlängern?', options: ['Wenn Sie 20 Medien haben', 'Wenn jemand anderes das Medium möchte', 'Wenn Sie die Frist schon einmal verlängert haben'], answer: 1, why: '"sofern niemand … vorbestellt hat" = başkası ayırtmadığı sürece. İki kez uzatmak serbest.' },
          { q: 'Was ist im Lesesaal erlaubt?', options: ['Ein Brötchen essen', 'Leise telefonieren', 'Wasser trinken'], answer: 2, why: '"Wasser in geschlossenen Flaschen ist erlaubt."' },
        ],
      },
    ],
    hoeren: [
      {
        title: 'Homeoffice oder Büro?',
        lines: [
          { who: 'A', de: 'Sag mal, Meike, arbeitest du eigentlich noch von zu Hause?' },
          { who: 'B', de: 'Nur noch zwei Tage pro Woche, Tobias. Am Anfang fand ich es toll, weil ich nicht mehr pendeln musste. Aber nach einem halben Jahr haben mir die Kollegen gefehlt.' },
          { who: 'A', de: 'Das verstehe ich. Bei mir ist es umgekehrt. Im Büro werde ich ständig gestört. Zu Hause schaffe ich in vier Stunden mehr als dort an einem ganzen Tag.' },
          { who: 'B', de: 'Du hast ja auch ein eigenes Arbeitszimmer. Ich sitze am Küchentisch, und abends tut mir der Rücken weh.' },
          { who: 'A', de: 'Hast du deine Firma mal nach einem richtigen Stuhl gefragt? Meine hat die Hälfte bezahlt.' },
          { who: 'B', de: 'Wirklich? Das ist eine gute Idee. Ich schreibe gleich morgen eine E-Mail an den Chef.' },
        ],
        questions: [
          { q: 'Warum ist Meike wieder öfter im Büro?', options: ['Ihr Chef will es so.', 'Sie hat ihre Kollegen vermisst.', 'Sie wohnt jetzt näher am Büro.'], answer: 1, why: '"haben mir die Kollegen gefehlt" = iş arkadaşlarımı özledim.' },
          { q: 'Was sagt Tobias über die Arbeit im Büro?', options: ['Er kann sich dort nicht gut konzentrieren.', 'Er arbeitet dort schneller.', 'Er mag seine Kollegen nicht.'], answer: 0, why: '"Im Büro werde ich ständig gestört" = sürekli rahatsız ediliyorum.' },
          { q: 'Was will Meike morgen tun?', options: ['Einen Stuhl kaufen', 'Zum Arzt gehen', 'Ihrem Chef schreiben'], answer: 2, why: '"Ich schreibe gleich morgen eine E-Mail an den Chef."' },
        ],
      },
      {
        title: 'Radiomeldung',
        lines: [
          { who: 'B', de: 'Und nun das Wetter. In der Nacht ziehen von Westen Wolken auf, die am Vormittag kräftigen Regen bringen. Am Nachmittag wird es im Süden wieder sonnig, während es an der Küste windig und nass bleibt. Die Temperaturen liegen zwischen zwölf Grad im Norden und neunzehn Grad am Bodensee. Autofahrer aufgepasst: Auf der A sieben kommt es wegen einer Baustelle zu langen Staus. Wer kann, sollte lieber die Bahn nehmen.' },
        ],
        questions: [
          { q: 'Wo scheint am Nachmittag die Sonne?', options: ['Im Westen', 'An der Küste', 'Im Süden'], answer: 2, why: '"Am Nachmittag wird es im Süden wieder sonnig."' },
          { q: 'Warum gibt es auf der A7 Staus?', options: ['Wegen einer Baustelle', 'Wegen des Regens', 'Wegen eines Unfalls'], answer: 0, why: '"wegen einer Baustelle" = yol çalışması nedeniyle.' },
        ],
      },
    ],
    schreiben: {
      situation: 'Bir internet forumunda "Çocukların 14 yaşından önce akıllı telefonu olmamalı" görüşü tartışılıyor. Fikrini yaz.',
      points: ['Kendi görüşünü söyle', 'Görüşünü en az iki nedenle destekle', 'Karşı tarafın bir argümanına değin', 'Kısa bir sonuç yaz'],
      minWords: 80,
      phrases: [
        { de: 'Meiner Meinung nach …', tr: 'Bence …' },
        { de: 'Einerseits …, andererseits …', tr: 'Bir yandan …, öte yandan …' },
        { de: 'Ein wichtiger Grund dafür ist, dass …', tr: 'Bunun önemli bir nedeni, … olmasıdır.' },
        { de: 'Ich kann verstehen, dass …, aber …', tr: '… olmasını anlıyorum ama …' },
        { de: 'Aus meiner eigenen Erfahrung weiß ich, dass …', tr: 'Kendi deneyimimden biliyorum ki …' },
        { de: 'Zusammenfassend kann man sagen, dass …', tr: 'Özetle denebilir ki …' },
      ],
      sample: 'Meiner Meinung nach brauchen Kinder unter 14 Jahren kein eigenes Smartphone.\n\nEin wichtiger Grund dafür ist, dass viele Kinder sehr viel Zeit am Handy verbringen und sich dadurch schlechter konzentrieren können. Außerdem sehen sie im Internet manchmal Dinge, die nicht für sie geeignet sind.\n\nIch kann verstehen, dass Eltern ihr Kind auf dem Schulweg erreichen möchten. Dafür reicht aber ein einfaches Handy, mit dem man nur telefonieren kann. Meine Nichte hat so ein Telefon und ist damit zufrieden.\n\nZusammenfassend kann man sagen, dass ein Smartphone praktisch ist, Kinder aber erst lernen müssen, verantwortungsvoll damit umzugehen.',
    },
    sprechen: [
      {
        title: 'Gemeinsam etwas planen',
        task: 'Bir iş arkadaşın hastanede. Başka bir iş arkadaşınla birlikte ziyareti planlıyorsun. Önerilerini söyle ve gerekçelendir.',
        seconds: 90,
        hints: ['Wann besuchen?', 'Wie hinkommen?', 'Was mitbringen?', 'Wer sagt den anderen Bescheid?'],
        sample: 'Ich schlage vor, dass wir Thomas am Samstagnachmittag besuchen, weil wir da beide frei haben. Wir könnten mit dem Bus fahren, denn am Krankenhaus gibt es kaum Parkplätze. Was hältst du davon, wenn wir ihm ein Buch mitbringen? Blumen sind auf manchen Stationen nicht erlaubt. Könntest du den anderen Kollegen Bescheid sagen und sie fragen, ob sie eine Karte unterschreiben möchten? Dann kaufe ich das Buch.',
      },
      {
        title: 'Ein Thema präsentieren',
        task: '"Online ders mi, sınıfta ders mi?" konusunda kısa bir sunum yap: konuyu tanıt, kendi deneyimini ve ülkendeki durumu anlat, artı ve eksileri ve görüşünü söyle, sonunda teşekkür et.',
        seconds: 120,
        hints: ['Ich spreche heute über …', 'In meinem Heimatland …', 'Ein Vorteil / Nachteil ist …', 'Ich persönlich finde …', 'Vielen Dank fürs Zuhören!'],
        sample: 'Ich spreche heute über Online-Unterricht und Unterricht im Kursraum. Zuerst erzähle ich von meiner Erfahrung, dann spreche ich über mein Heimatland und über Vor- und Nachteile. Am Ende sage ich meine Meinung.\n\nIch habe letztes Jahr einen Deutschkurs im Internet gemacht. Das war praktisch, weil ich abends nach der Arbeit lernen konnte. Aber ich habe wenig gesprochen.\n\nIn meinem Heimatland, der Türkei, lernen inzwischen viele Leute online, besonders Sprachen. An den Schulen findet der Unterricht aber normalerweise im Klassenzimmer statt.\n\nEin großer Vorteil ist, dass man keine Fahrzeit hat und überall lernen kann. Ein Nachteil ist, dass man sich zu Hause leichter ablenken lässt. Außerdem lernt man die anderen Teilnehmer nicht so gut kennen.\n\nIch persönlich finde eine Mischung am besten: Grammatik kann man gut online lernen, aber sprechen sollte man im Kurs.\n\nVielen Dank fürs Zuhören! Haben Sie Fragen?',
      },
    ],
  },
  ...upperExams,
];

export type Part = 'lesen' | 'hoeren' | 'schreiben' | 'sprechen';
export const PARTS: { key: Part; de: string; tr: string }[] = [
  { key: 'lesen', de: 'Lesen', tr: 'Okuma' },
  { key: 'hoeren', de: 'Hören', tr: 'Dinleme' },
  { key: 'schreiben', de: 'Schreiben', tr: 'Yazma' },
  { key: 'sprechen', de: 'Sprechen', tr: 'Konuşma' },
];

/** What a learner without a teacher can check in their own text. */
export const WRITING_CHECKS = [
  'Girişi ve kapanışı var (mektupta: hitap ve selam)',
  'Her cümlede fiil doğru yerde (düz cümlede 2., weil/dass ile en sonda)',
  'İsimler büyük harfle başlıyor',
];
