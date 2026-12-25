import type { ExamSet } from './data';

/** B2 and C1 practice sets. Original texts; people, places and figures are invented. */
export const upperExams: ExamSet[] = [
  {
    level: 'B2',
    lesen: [
      {
        title: 'Die Vier-Tage-Woche im Test',
        text: 'Als die Tischlerei Holm vor zwei Jahren ankündigte, nur noch von Montag bis Donnerstag zu arbeiten, reagierten viele Kunden skeptisch. "Einige haben gefragt, ob wir finanzielle Probleme hätten", erinnert sich Inhaberin Greta Holm. Dabei war das Gegenteil der Fall: Der Betrieb hatte so viele Aufträge, dass er dringend Personal brauchte, aber niemanden fand.\n\nHeute arbeiten die elf Beschäftigten an vier Tagen jeweils neun Stunden, bei gleichem Lohn. Statt vierzig sind es also nur noch sechsunddreißig Stunden pro Woche. Trotzdem ist der Umsatz nicht gesunken. Holm führt das vor allem darauf zurück, dass weniger Zeit für das Auf- und Abbauen auf den Baustellen verloren geht. Auch die Zahl der Krankheitstage habe sich spürbar verringert.\n\nGanz ohne Schwierigkeiten verlief die Umstellung allerdings nicht. Zwei Mitarbeiter mit kleinen Kindern konnten die langen Arbeitstage nicht mit den Öffnungszeiten der Kita vereinbaren. Für sie wurde eine Ausnahme gemacht: Sie verteilen ihre Stunden weiterhin auf fünf Tage.\n\nOb sich das Modell auf andere Branchen übertragen lässt, bezweifelt Holm. "In einer Klinik oder im Supermarkt sieht das völlig anders aus. Ich würde niemandem raten, uns einfach zu kopieren." Für ihren eigenen Betrieb zieht sie jedoch eine klare Bilanz: Auf die letzte Stellenanzeige gingen nicht wie früher zwei, sondern dreiundvierzig Bewerbungen ein.',
        questions: [
          { q: 'Warum hat der Betrieb die Arbeitszeit geändert?', options: ['Es gab zu wenige Aufträge.', 'Er suchte dringend Mitarbeiter.', 'Die Kunden hatten es sich gewünscht.'], answer: 1, why: '"so viele Aufträge, dass er dringend Personal brauchte, aber niemanden fand": iş çoktu, eleman yoktu. Mali sorun yalnızca müşterilerin tahminiydi.' },
          { q: 'Womit erklärt Greta Holm den stabilen Umsatz?', options: ['Auf den Baustellen geht weniger Zeit verloren.', 'Die Preise wurden erhöht.', 'Die Beschäftigten verdienen weniger.'], answer: 0, why: '"führt das vor allem darauf zurück, dass weniger Zeit für das Auf- und Abbauen … verloren geht". Ücret aynı kaldı: "bei gleichem Lohn".' },
          { q: 'Was gilt für die beiden Mitarbeiter mit kleinen Kindern?', options: ['Sie haben den Betrieb verlassen.', 'Sie arbeiten weniger Stunden als die anderen.', 'Sie arbeiten an fünf Tagen pro Woche.'], answer: 2, why: '"Sie verteilen ihre Stunden weiterhin auf fünf Tage": saat sayısı aynı, dağılımı farklı.' },
          { q: 'Was denkt Holm über andere Branchen?', options: ['Das Modell passt nicht überall.', 'Alle sollten ihrem Beispiel folgen.', 'Kliniken sollten damit anfangen.'], answer: 0, why: '"bezweifelt Holm … Ich würde niemandem raten, uns einfach zu kopieren."' },
        ],
      },
      {
        title: 'Leserbriefe: Autofreie Innenstadt?',
        text: 'Anja P.: Endlich! Seit die Brückenstraße gesperrt ist, kann man dort wieder in Ruhe einkaufen. Dass die Geschäfte darunter leiden, halte ich für ein Gerücht: In den Cafés findet man samstags kaum noch einen Platz.\n\nMurat K.: Grundsätzlich bin ich für weniger Autos in der Stadt. Aber man kann nicht den zweiten Schritt vor dem ersten machen. Solange der Bus aus den Vororten nur einmal pro Stunde fährt, trifft die Sperrung genau die Menschen, die sich eine Wohnung im Zentrum nicht leisten können.\n\nHelga S.: Mein Mann ist gehbehindert. Zwar gibt es angeblich Ausnahmegenehmigungen, doch auf unsere warten wir nun seit elf Wochen. Vom Parkhaus bis zur Arztpraxis sind es 600 Meter. An uns hat offenbar niemand gedacht.',
        questions: [
          { q: 'Wie sieht Anja P. die Lage der Geschäfte?', options: ['Sie verlieren viele Kunden.', 'Sie haben keinen Grund zur Klage.', 'Sie sollten samstags schließen.'], answer: 1, why: '"halte ich für ein Gerücht" = buna söylenti diyorum, inanmıyorum. Cumartesileri kafeler dolu.' },
          { q: 'Was fordert Murat K. indirekt?', options: ['Zuerst bessere Busverbindungen', 'Billigere Parkplätze im Zentrum', 'Mehr Autos in den Vororten'], answer: 0, why: '"nicht den zweiten Schritt vor dem ersten": önce otobüsler sıklaşmalı, sonra yol kapanmalı.' },
          { q: 'Worüber beschwert sich Helga S.?', options: ['Das Parkhaus ist zu teuer.', 'Der Arzt hat keinen Termin frei.', 'Ihr Antrag wurde noch nicht bearbeitet.'], answer: 2, why: '"auf unsere warten wir nun seit elf Wochen": on bir haftadır özel izin bekliyorlar.' },
        ],
      },
    ],
    hoeren: [
      {
        title: 'Radiogespräch: Lebensmittel retten',
        lines: [
          { who: 'B', de: 'Frau Lindner, Sie holen abends in Bäckereien und Supermärkten Lebensmittel ab, die sonst im Müll landen würden. Wie sind Sie dazu gekommen?' },
          { who: 'A', de: 'Eigentlich durch einen Ferienjob. Ich habe als Schülerin in einer Bäckerei gearbeitet und musste jeden Abend zwei Säcke Brot wegwerfen. Das hat mich jahrelang nicht losgelassen.' },
          { who: 'B', de: 'Und was geschieht mit den Sachen, die Sie einsammeln?' },
          { who: 'A', de: 'Das meiste kommt in einen öffentlichen Kühlschrank am Marktplatz. Dort darf sich jeder etwas nehmen, ganz gleich, ob er bedürftig ist oder nicht. Das ist uns wichtig, denn sonst schämen sich manche.' },
          { who: 'B', de: 'Kritiker sagen, das sei nur ein Tropfen auf den heißen Stein.' },
          { who: 'A', de: 'Da haben sie sogar recht. Wir lösen das Problem nicht. Der größte Teil wird ja gar nicht im Handel weggeworfen, sondern bei uns zu Hause. Aber wer einmal mitgeholfen hat, kauft danach anders ein. Darum geht es mir.' },
          { who: 'B', de: 'Was würden Sie sich von der Politik wünschen?' },
          { who: 'A', de: 'Klare Regeln, wer haftet, wenn jemand krank wird. Viele Geschäfte würden gern mitmachen, haben aber Angst vor rechtlichen Folgen.' },
        ],
        questions: [
          { q: 'Wodurch wurde Frau Lindner auf das Thema aufmerksam?', options: ['Durch einen Job in der Schulzeit', 'Durch einen Bericht im Radio', 'Durch ihre Arbeit im Supermarkt'], answer: 0, why: '"durch einen Ferienjob … als Schülerin in einer Bäckerei".' },
          { q: 'Für wen ist der öffentliche Kühlschrank gedacht?', options: ['Nur für Bedürftige', 'Für alle Menschen', 'Nur für die Helfer'], answer: 1, why: '"Dort darf sich jeder etwas nehmen, ganz gleich, ob er bedürftig ist oder nicht."' },
          { q: 'Wie reagiert sie auf die Kritik?', options: ['Sie weist die Kritik zurück.', 'Sie gibt den Kritikern teilweise recht.', 'Sie möchte ihre Arbeit beenden.'], answer: 1, why: '"Da haben sie sogar recht", ama ardından "Aber …" ile asıl amacını anlatıyor.' },
          { q: 'Warum machen viele Geschäfte nicht mit?', options: ['Es kostet sie zu viel Zeit.', 'Sie verdienen damit kein Geld.', 'Sie fürchten rechtliche Probleme.'], answer: 2, why: '"haben aber Angst vor rechtlichen Folgen".' },
        ],
      },
      {
        title: 'Durchsage und Hinweise im Betrieb',
        lines: [
          { who: 'A', de: 'Guten Morgen, liebe Kolleginnen und Kollegen. Drei kurze Hinweise. Erstens: Wegen der Wartungsarbeiten steht das Computersystem heute zwischen zwölf und vierzehn Uhr nicht zur Verfügung. Bitte speichern Sie Ihre Arbeit rechtzeitig ab. Zweitens: Die Sicherheitsschulung findet nicht wie geplant am Donnerstag statt, sondern erst kommenden Dienstag. Wer an diesem Tag verhindert ist, meldet sich bitte bis Freitag bei Frau Seidel. Und drittens: Der Parkplatz hinter Halle zwei bleibt bis Monatsende gesperrt. Als Ersatz können Sie die Plätze vor dem Hauptgebäude nutzen, allerdings nur mit einem Ausweis, den Sie am Empfang bekommen.' },
        ],
        questions: [
          { q: 'Was sollen die Beschäftigten vor zwölf Uhr tun?', options: ['Ihre Dateien sichern', 'Den Computer austauschen', 'In die Pause gehen'], answer: 0, why: '"Bitte speichern Sie Ihre Arbeit rechtzeitig ab."' },
          { q: 'Wer muss sich bei Frau Seidel melden?', options: ['Alle, die am Donnerstag kommen', 'Alle, die am Dienstag nicht können', 'Alle, die neu im Betrieb sind'], answer: 1, why: '"Wer an diesem Tag verhindert ist": eğitim salıya kaydı, o gün gelemeyenler haber verecek.' },
          { q: 'Was braucht man für den Ersatzparkplatz?', options: ['Einen Ausweis vom Empfang', 'Eine Erlaubnis von Frau Seidel', 'Kleingeld'], answer: 0, why: '"nur mit einem Ausweis, den Sie am Empfang bekommen".' },
        ],
      },
    ],
    schreiben: {
      situation: 'Bir internet forumunda "Şehir merkezleri otomobillere tamamen kapatılmalı mı?" sorusu tartışılıyor. Bir katkı yaz.',
      points: ['Bu konudaki görüşünü söyle', 'Görüşünü gerekçelendir', 'Başka çözüm yolları öner', 'Önerilerinin yararlarını anlat'],
      minWords: 150,
      phrases: [
        { de: 'In letzter Zeit wird viel darüber diskutiert, ob …', tr: 'Son zamanlarda … olup olmadığı çok tartışılıyor.' },
        { de: 'Ich bin der Ansicht, dass …', tr: 'Ben … görüşündeyim.' },
        { de: 'Dafür spricht vor allem, dass …', tr: 'Bunu en çok … olması destekliyor.' },
        { de: 'Zwar …, aber …', tr: 'Gerçi … ama …' },
        { de: 'Eine sinnvolle Alternative wäre, …', tr: '… mantıklı bir alternatif olurdu.' },
        { de: 'Das hätte den Vorteil, dass …', tr: 'Bunun … gibi bir yararı olurdu.' },
        { de: 'Alles in allem bin ich davon überzeugt, dass …', tr: 'Sonuç olarak … olduğuna inanıyorum.' },
      ],
      sample: 'In letzter Zeit wird viel darüber diskutiert, ob Autos in den Innenstädten verboten werden sollten. Ich bin der Ansicht, dass weniger Verkehr allen guttun würde, halte ein vollständiges Verbot aber für falsch.\n\nFür weniger Autos spricht vor allem, dass die Luft sauberer wird und Kinder sicherer unterwegs sind. Außerdem gewinnt man Platz für Bäume, Cafés und Radwege. In meiner Stadt wurde vor einem Jahr eine große Straße gesperrt, und seitdem treffen sich dort viel mehr Menschen.\n\nEin komplettes Verbot würde jedoch diejenigen treffen, die auf das Auto angewiesen sind, zum Beispiel ältere Menschen, Handwerker oder Pflegekräfte.\n\nEine sinnvolle Alternative wäre, nur bestimmte Straßen zu sperren und gleichzeitig günstige Parkplätze am Stadtrand anzubieten. Von dort könnten kostenlose Busse alle zehn Minuten ins Zentrum fahren. Das hätte den Vorteil, dass niemand ausgeschlossen wird und trotzdem weniger Autos in der Stadt sind. Darüber hinaus könnten Lieferungen auf die frühen Morgenstunden beschränkt werden.\n\nAlles in allem bin ich davon überzeugt, dass man die Menschen eher mit guten Angeboten als mit Verboten erreicht.',
    },
    sprechen: [
      {
        title: 'Einen Vortrag halten',
        task: '"Bir şey satın almak yerine ödünç almak ya da paylaşmak" (Teilen statt kaufen) konusunda kısa bir sunum yap: farklı biçimlerini anlat, birini ayrıntılı ele al, artılarını ve eksilerini değerlendir. (Örnek cevap kısaltılmıştır.)',
        seconds: 240,
        hints: ['Mein Vortrag handelt von …', 'Zunächst möchte ich …', 'Ein gutes Beispiel dafür ist …', 'Einerseits …, andererseits …', 'Zusammenfassend lässt sich sagen, …'],
        sample: 'Mein Vortrag hat das Thema "Teilen statt kaufen". Zunächst möchte ich verschiedene Formen vorstellen, dann gehe ich auf ein Beispiel genauer ein, und zum Schluss spreche ich über Vor- und Nachteile.\n\nTeilen kann man heute fast alles: Autos, Fahrräder, Werkzeug, Kleidung und sogar Gärten. Manche Angebote sind kommerziell, andere werden von Nachbarn organisiert.\n\nEin gutes Beispiel dafür ist die Bibliothek der Dinge. Dort leiht man sich keine Bücher, sondern Gegenstände, die man nur selten braucht, etwa eine Bohrmaschine oder ein Zelt. Eine Freundin von mir hat sich dort eine Nähmaschine geliehen, bevor sie sich eine eigene gekauft hat. So wusste sie, ob ihr das Nähen überhaupt Spaß macht.\n\nEinerseits spart man dadurch Geld und Platz, und es werden weniger Dinge produziert. Andererseits muss man planen, denn das Gerät ist vielleicht gerade nicht da. Außerdem gehen nicht alle Menschen sorgfältig mit fremden Sachen um.\n\nZusammenfassend lässt sich sagen, dass sich das Teilen besonders bei Dingen lohnt, die man selten benutzt. Alltagsgegenstände kaufe ich mir lieber selbst.\n\nVielen Dank für Ihre Aufmerksamkeit. Ich beantworte gern Ihre Fragen.',
      },
      {
        title: 'Eine Diskussion führen',
        task: 'Tartışma sorusu: "Okullarda not verilmesine son verilmeli mi?" Görüşünü ve gerekçelerini söyle, karşı tarafın bir argümanına yanıt ver, sonunda kısaca özetle.',
        seconds: 150,
        hints: ['Ich vertrete den Standpunkt, dass …', 'Das ist ein berechtigter Einwand, aber …', 'Wie sehen Sie das?', 'Da bin ich anderer Meinung, denn …', 'Wir könnten uns darauf einigen, dass …'],
        sample: 'Ich vertrete den Standpunkt, dass man Noten nicht völlig abschaffen sollte, zumindest nicht in den höheren Klassen. Noten geben eine schnelle Rückmeldung, und viele Arbeitgeber und Universitäten orientieren sich daran.\n\nSie sagen, dass Noten Kinder unter Druck setzen. Das ist ein berechtigter Einwand, besonders in der Grundschule. Dort halte ich persönliche Berichte ebenfalls für sinnvoller, weil eine Zahl nicht zeigt, was ein Kind schon kann und was es noch üben muss.\n\nBei älteren Schülern bin ich allerdings anderer Meinung. Ohne Noten wäre es schwer, Leistungen zu vergleichen. Wie sehen Sie das?\n\nVielleicht könnten wir uns darauf einigen, dass es in den ersten Schuljahren keine Noten gibt und dass später zu jeder Note eine kurze Erklärung gehört. Damit wären meiner Meinung nach beide Seiten zufrieden.',
      },
    ],
  },
  {
    level: 'C1',
    lesen: [
      {
        title: 'Vom Nutzen der Langeweile',
        text: 'Kaum ein Gefühl genießt einen so schlechten Ruf wie die Langeweile. Wer sich langweilt, gilt als einfallslos, und wer sich an der Bushaltestelle langweilt, greift reflexartig zum Telefon. Leere Minuten, so scheint es, sind zu einem Mangel geworden, den es umgehend zu beheben gilt.\n\nDabei spricht einiges dafür, dass uns mit der Langeweile auch etwas Wertvolles abhandenkommt. Wenn die Gedanken kein Ziel haben, beginnen sie zu wandern: Sie verknüpfen Erinnerungen, spielen Gespräche durch und stoßen dabei mitunter auf Lösungen, nach denen man am Schreibtisch vergeblich gesucht hat. Nicht zufällig berichten so viele Menschen, ihnen seien die besten Einfälle unter der Dusche gekommen, also an einem der letzten Orte ohne Bildschirm.\n\nNun wäre es naiv, daraus ein Loblied auf jede Form der Langeweile abzuleiten. Wer tagein, tagaus dieselben Handgriffe verrichtet und keine Aussicht auf Veränderung hat, wird davon nicht kreativ, sondern krank. Entscheidend ist offenbar, ob man der Leere jederzeit ein Ende setzen könnte. Die freiwillige Pause und die erzwungene Eintönigkeit haben wenig mehr gemeinsam als den Namen.\n\nBemerkenswert ist zudem, wie rasch wir verlernen, nichts zu tun. Wer sich vornimmt, zehn Minuten lang nur aus dem Fenster zu sehen, wird feststellen, dass die ersten drei davon kaum auszuhalten sind. Danach allerdings geschieht etwas Merkwürdiges: Die Unruhe legt sich, und plötzlich sind zehn Minuten zu kurz. Vielleicht sollten wir unseren Kindern also nicht versprechen, dass ihnen nie wieder langweilig sein wird. Es wäre eine Drohung.',
        questions: [
          { q: 'Wie beschreibt der Autor den heutigen Umgang mit leeren Minuten?', options: ['Man nutzt sie bewusst zur Erholung.', 'Man versucht, sie sofort zu füllen.', 'Man nimmt sie gar nicht wahr.'], answer: 1, why: '"ein Mangel …, den es umgehend zu beheben gilt": hemen giderilmesi gereken bir eksiklik gibi görülüyor.' },
          { q: 'Wozu dient das Beispiel mit der Dusche?', options: ['Es zeigt, wo ungestörtes Nachdenken noch möglich ist.', 'Es kritisiert die Verschwendung von Wasser.', 'Es belegt, dass Bildschirme krank machen.'], answer: 0, why: '"an einem der letzten Orte ohne Bildschirm": ekransız kalan son yerlerden biri.' },
          { q: 'Wann ist Langeweile laut Text schädlich?', options: ['Wenn sie länger als zehn Minuten dauert', 'Wenn man allein ist', 'Wenn man ihr nicht entkommen kann'], answer: 2, why: '"Entscheidend ist offenbar, ob man der Leere jederzeit ein Ende setzen könnte." Zorunlu tekdüzelik hasta eder.' },
          { q: 'Was meint der Autor mit dem letzten Satz?', options: ['Kinder brauchen mehr Unterhaltung.', 'Ein Leben ohne Langeweile wäre ein Verlust.', 'Eltern sollten ihren Kindern nicht drohen.'], answer: 1, why: 'Hiç sıkılmamak bir vaat gibi durur; yazara göre ise bir tehdittir, çünkü sıkılmanın yararı da kaybolur.' },
        ],
      },
      {
        title: 'Aus einem Mietvertrag',
        text: '§ 8 Schäden an der Mietsache\nDer Mieter hat Schäden an der Mietsache dem Vermieter unverzüglich anzuzeigen. Unterlässt er die Anzeige, so haftet er für die daraus entstehenden Folgeschäden.\n\n§ 9 Bauliche Veränderungen\nBauliche Veränderungen bedürfen der vorherigen schriftlichen Zustimmung des Vermieters. Sofern nichts anderes vereinbart wurde, ist der ursprüngliche Zustand bei Auszug auf Kosten des Mieters wiederherzustellen. Das Anbringen von Regalen und Bildern gilt nicht als bauliche Veränderung.\n\n§ 10 Untervermietung\nDie Überlassung der Wohnung an Dritte ist ohne Erlaubnis des Vermieters nicht gestattet. Dies gilt nicht für Besucher, deren Aufenthalt sechs Wochen nicht überschreitet.',
        questions: [
          { q: 'Ein Rohr tropft, und Sie sagen dem Vermieter nichts. Was kann passieren?', options: ['Sie müssen für weitere Schäden zahlen.', 'Sie müssen sofort ausziehen.', 'Der Vermieter muss die Miete senken.'], answer: 0, why: '"Unterlässt er die Anzeige, so haftet er für die … Folgeschäden": bildirmezse sonraki zararlardan sorumlu olur. "Anzeige" burada bildirim demektir.' },
          { q: 'Wofür brauchen Sie eine schriftliche Zustimmung?', options: ['Um ein Bild aufzuhängen', 'Um eine Wand zu entfernen', 'Um Besuch zu empfangen'], answer: 1, why: 'Duvar yıkmak "bauliche Veränderung" sayılır. Raf ve resim asmak açıkça hariç tutulmuş.' },
          { q: 'Ihre Schwester möchte drei Monate bei Ihnen wohnen. Was gilt nach diesem Vertrag?', options: ['Das ist ohne Weiteres erlaubt.', 'Das ist grundsätzlich verboten.', 'Sie müssen den Vermieter um Erlaubnis bitten.'], answer: 2, why: 'İzinsiz misafirlik en çok altı hafta. Üç ay bunu aşıyor, izin gerekiyor; ama tamamen yasak değil.' },
        ],
      },
    ],
    hoeren: [
      {
        title: 'Interview: Wie Sprachen sterben',
        lines: [
          { who: 'A', de: 'Herr Professor Arndt, Sie erforschen Sprachen, die kaum noch jemand spricht. Woran erkennt man, dass eine Sprache bedroht ist?' },
          { who: 'B', de: 'Weniger an der Zahl der Sprecher, als man meinen könnte. Entscheidend ist, ob die Kinder sie noch lernen. Eine Sprache mit fünfhundert Sprechern kann stabil sein, während eine andere mit hunderttausend innerhalb von zwei Generationen verschwindet.' },
          { who: 'A', de: 'Aber geben die Eltern ihre Sprache denn freiwillig auf?' },
          { who: 'B', de: 'Freiwillig ist ein schwieriges Wort. Meist hoffen sie, ihren Kindern damit bessere Chancen zu verschaffen. Das ist verständlich, beruht aber auf einem Irrtum, nämlich dass eine Sprache der anderen den Platz wegnehme. Kinder kommen mit zwei Sprachen problemlos zurecht.' },
          { who: 'A', de: 'Was geht denn verloren, wenn eine Sprache verschwindet? Man könnte ja auch sagen: Dann verstehen sich eben alle besser.' },
          { who: 'B', de: 'Dieses Argument höre ich oft, und ich halte es für zu kurz gedacht. Bürgerkriege werden bekanntlich häufig unter Menschen geführt, die dieselbe Sprache sprechen. Verloren geht vor allem Wissen: über Pflanzen, über das Wetter, über die eigene Geschichte. Vieles davon wurde nie aufgeschrieben.' },
          { who: 'A', de: 'Lässt sich der Prozess denn umkehren?' },
          { who: 'B', de: 'In Einzelfällen durchaus. Aufnahmen und Wörterbücher allein reichen dafür allerdings nicht. Die bewahren eine Sprache wie ein Museum. Leben wird sie nur dort, wo man in ihr streitet, scherzt und einkauft.' },
        ],
        questions: [
          { q: 'Wann gilt eine Sprache laut Arndt als bedroht?', options: ['Wenn sie weniger als 500 Sprecher hat', 'Wenn sie nicht an die Kinder weitergegeben wird', 'Wenn es kein Wörterbuch gibt'], answer: 1, why: '"Entscheidend ist, ob die Kinder sie noch lernen." Konuşan sayısı tek başına belirleyici değil.' },
          { q: 'Welchen Irrtum sieht er bei vielen Eltern?', options: ['Dass Kinder nur eine Sprache gut lernen können', 'Dass Schulen alle Sprachen unterrichten', 'Dass ihre Sprache leicht zu lernen ist'], answer: 0, why: '"dass eine Sprache der anderen den Platz wegnehme": bir dilin ötekinin yerini kaptığı yanılgısı. "wegnehme" Konjunktiv I, yani mesafeli aktarım.' },
          { q: 'Warum erwähnt er Bürgerkriege?', options: ['Weil dabei viele Sprachen sterben', 'Um zu zeigen, dass eine gemeinsame Sprache keinen Frieden garantiert', 'Weil er darüber ein Buch geschrieben hat'], answer: 1, why: 'Sunucunun "herkes daha iyi anlaşır" savını çürütüyor: aynı dili konuşanlar da savaşıyor.' },
          { q: 'Was hält er von Aufnahmen und Wörterbüchern?', options: ['Sie sind nutzlos.', 'Sie retten jede Sprache.', 'Sie genügen nicht, um eine Sprache lebendig zu halten.'], answer: 2, why: '"allein reichen dafür allerdings nicht. Die bewahren eine Sprache wie ein Museum."' },
        ],
      },
      {
        title: 'Vortrag: Entscheidungen im Alltag',
        lines: [
          { who: 'B', de: 'Meine Damen und Herren, stellen Sie sich vor, Sie stehen vor einem Regal mit vierundzwanzig Sorten Marmelade. Man sollte annehmen, dass eine große Auswahl glücklich macht. Häufig ist jedoch das Gegenteil der Fall: Je mehr Möglichkeiten wir haben, desto schwerer fällt uns die Wahl, und desto eher zweifeln wir hinterher daran. Ich möchte Ihnen daher keine Methode vorstellen, mit der Sie immer die beste Lösung finden. Eine solche Methode gibt es meines Erachtens nicht. Mein Vorschlag ist bescheidener: Legen Sie vorher fest, was gut genug ist. Wer eine Wohnung sucht, notiert drei Bedingungen, die unbedingt erfüllt sein müssen, und nimmt die erste, die passt. Das klingt zunächst unvernünftig, spart aber nicht nur Zeit, sondern schützt auch vor dem quälenden Gedanken, man hätte noch etwas Besseres finden können. Bei wirklich folgenreichen Entscheidungen, etwa bei einer Operation, gilt das selbstverständlich nicht. Da sollten Sie sich alle Zeit der Welt nehmen.' },
        ],
        questions: [
          { q: 'Welche Wirkung hat eine große Auswahl laut Vortrag oft?', options: ['Sie macht unzufriedener.', 'Sie führt zu besseren Entscheidungen.', 'Sie spart Zeit.'], answer: 0, why: '"desto schwerer fällt uns die Wahl, und desto eher zweifeln wir hinterher daran".' },
          { q: 'Was wird im Vortrag empfohlen?', options: ['Immer nach der besten Lösung zu suchen', 'Vorher festzulegen, was ausreicht', 'Andere entscheiden zu lassen'], answer: 1, why: '"Legen Sie vorher fest, was gut genug ist."' },
          { q: 'Für welchen Fall gilt der Rat nicht?', options: ['Für die Wohnungssuche', 'Für den täglichen Einkauf', 'Für medizinische Eingriffe'], answer: 2, why: '"Bei wirklich folgenreichen Entscheidungen, etwa bei einer Operation, gilt das selbstverständlich nicht."' },
        ],
      },
    ],
    schreiben: {
      situation: 'Bir gazetenin internet sayfasında şu tez tartışılıyor: "Yapay zekâ sayesinde artık kimsenin yabancı dil öğrenmesine gerek kalmayacak." Tartışmaya ayrıntılı bir yazıyla katıl.',
      points: ['Konuya giriş yap ve tezi kendi sözlerinle aktar', 'Tezi destekleyen en az bir argümanı değerlendir', 'Kendi görüşünü örneklerle gerekçelendir', 'Dil öğretiminin nasıl değişmesi gerektiğini anlat', 'Bir sonuca var'],
      minWords: 230,
      phrases: [
        { de: 'Die These, dass …, klingt zunächst überzeugend.', tr: '… tezi ilk bakışta ikna edici geliyor.' },
        { de: 'Es lässt sich nicht leugnen, dass …', tr: '… olduğu inkâr edilemez.' },
        { de: 'Dem ist jedoch entgegenzuhalten, dass …', tr: 'Buna karşılık şu söylenmelidir: …' },
        { de: 'Hinzu kommt, dass …', tr: 'Buna … da ekleniyor.' },
        { de: 'Dies zeigt sich besonders deutlich, wenn …', tr: 'Bu, özellikle … olduğunda açıkça görülür.' },
        { de: 'Daraus ergibt sich, dass …', tr: 'Buradan … sonucu çıkar.' },
        { de: 'Letztlich kommt es darauf an, ob …', tr: 'Sonuçta önemli olan … olup olmadığıdır.' },
      ],
      sample: 'Übersetzungsprogramme sind in den letzten Jahren erstaunlich gut geworden. Manche ziehen daraus den Schluss, das mühsame Lernen von Vokabeln und Grammatik sei bald überflüssig. Diese These klingt zunächst überzeugend, greift meines Erachtens aber zu kurz.\n\nEs lässt sich nicht leugnen, dass künstliche Intelligenz im Alltag enorm hilft. Wer im Urlaub eine Speisekarte lesen oder beim Arzt Beschwerden schildern muss, findet in Sekunden die passenden Worte. Davon profitieren gerade Menschen, die weder Zeit noch Geld für einen Kurs haben.\n\nDem ist jedoch entgegenzuhalten, dass Sprache weit mehr ist als der Austausch von Informationen. Als ich nach Deutschland kam, konnte ich mit dem Handy zwar Formulare ausfüllen, aber keine Freundschaften schließen. Erst als ich selbst sprach, langsam und voller Fehler, änderte sich das. Wer eine Sprache lernt, zeigt seinem Gegenüber, dass er sich Mühe gibt. Hinzu kommt, dass sich Humor, Höflichkeit und Ironie nur schwer übersetzen lassen.\n\nAllerdings sollte sich der Unterricht verändern. Texte Satz für Satz zu übersetzen, ist tatsächlich nicht mehr zeitgemäß. Sinnvoller wäre es, von Anfang an mehr zu sprechen, kulturelle Unterschiede zu besprechen und zu üben, wie man die Ergebnisse eines Programms kritisch prüft. Auf diese Weise würde die Technik zum Werkzeug und nicht zum Ersatz.\n\nLetztlich kommt es darauf an, was man mit einer Sprache erreichen möchte. Wer nur etwas verstehen will, dem genügt künftig vielleicht eine Maschine. Wer aber dazugehören möchte, wird auch in Zukunft nicht darum herumkommen, selbst zu lernen.',
    },
    sprechen: [
      {
        title: 'Ein Thema vertiefen',
        task: '"Birçok iş artık evden yapılabiliyor. Bu gelişme toplumu nasıl değiştiriyor?" konusunda yapılandırılmış bir sunum yap: gelişmeyi anlat, farklı etkilerini örneklerle tartış, kendi değerlendirmeni gerekçelendir. (Örnek cevap kısaltılmıştır.)',
        seconds: 300,
        hints: ['Lassen Sie mich mit … beginnen.', 'Dies hat zur Folge, dass …', 'Nicht zu unterschätzen ist auch …', 'Dem steht gegenüber, dass …', 'Ich komme daher zu dem Schluss, dass …'],
        sample: 'Lassen Sie mich mit einer Beobachtung beginnen. In dem Haus, in dem ich wohne, brennt inzwischen auch vormittags in vielen Wohnungen Licht. Noch vor einigen Jahren war dort tagsüber kaum jemand zu Hause. Ich möchte zunächst auf die Folgen für die Arbeitenden eingehen, danach auf die Folgen für die Städte und schließlich meine eigene Einschätzung begründen.\n\nFür viele Beschäftigte bedeutet das Arbeiten von zu Hause vor allem Freiheit. Der Arbeitsweg entfällt, und Familie und Beruf lassen sich leichter vereinbaren. Dies hat allerdings auch zur Folge, dass die Grenze zwischen Arbeit und Freizeit verschwimmt. Wer seinen Schreibtisch im Schlafzimmer hat, hat streng genommen nie Feierabend.\n\nNicht zu unterschätzen sind auch die Auswirkungen auf die Städte. Wenn Büros leer stehen, fehlen den Restaurants in der Umgebung die Mittagsgäste. Umgekehrt gewinnen kleinere Orte, die man früher wegen der weiten Wege gemieden hätte.\n\nBesonders wichtig erscheint mir jedoch ein dritter Punkt: Längst nicht alle können zu Hause arbeiten. Eine Pflegerin oder ein Busfahrer hat diese Wahl nicht. Es besteht also die Gefahr, dass eine neue Ungleichheit entsteht.\n\nIch komme daher zu dem Schluss, dass die Entwicklung grundsätzlich zu begrüßen ist, aber klare Regeln braucht. Dazu gehören feste Zeiten, in denen man nicht erreichbar sein muss, und ein Ausgleich für diejenigen, die vor Ort arbeiten, etwa in Form zusätzlicher freier Tage.\n\nIch danke Ihnen für Ihre Aufmerksamkeit und bin gespannt auf Ihre Fragen.',
      },
      {
        title: 'Kontrovers diskutieren',
        task: 'Tartışma sorusu: "Herkes için zorunlu bir toplumsal hizmet yılı getirilmeli mi?" Bir tutum belirle, karşı argümanı ciddiye alarak çürüt, uzlaşma önerisiyle bitir.',
        seconds: 180,
        hints: ['Ich sehe das differenziert.', 'Das mag zutreffen, allerdings …', 'Man darf nicht außer Acht lassen, dass …', 'Selbst wenn man davon ausgeht, dass …', 'Ein denkbarer Kompromiss wäre …'],
        sample: 'Ich sehe das differenziert. Die Idee, dass junge Menschen ein Jahr lang in einer Klinik, im Umweltschutz oder bei der Feuerwehr mithelfen, finde ich sympathisch. Eine Pflicht lehne ich dennoch ab.\n\nHäufig wird angeführt, ein solches Jahr stärke den Zusammenhalt, weil Menschen aus ganz unterschiedlichen Milieus einander begegnen. Das mag zutreffen, allerdings entsteht Zusammenhalt nicht auf Befehl. Wer gegen seinen Willen in einem Pflegeheim arbeitet, tut weder sich noch den Bewohnern einen Gefallen.\n\nMan darf außerdem nicht außer Acht lassen, dass Pflegekräfte ausgebildete Fachleute sind. Selbst wenn man davon ausgeht, dass die Helfer motiviert sind, können sie fehlendes Personal nicht ersetzen. Es bestünde sogar die Gefahr, dass die Politik das eigentliche Problem, nämlich schlechte Arbeitsbedingungen, weiter vor sich herschiebt.\n\nEin denkbarer Kompromiss wäre, das freiwillige Jahr deutlich attraktiver zu machen: durch eine angemessene Bezahlung, kostenlose Fahrkarten und Vorteile bei der Vergabe von Studienplätzen. Ich bin überzeugt, dass sich dann weit mehr Menschen melden würden, und zwar solche, die es wirklich wollen. Könnten Sie sich darauf einlassen?',
      },
    ],
  },
];
