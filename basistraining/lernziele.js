// Kurze Vorstellung vor dem Start: „Hier übst du …“ | „Danach kannst du …“
// Themen mit Unterthemen: je Zeile ein Unterthema in der Reihenfolge von einheiten.js (ohne „Alles gemischt“). Themen ohne Unterthemen: eine Zeile.
// Beginnt der erste Teil mit einem Komma, schließt er ohne Leerzeichen an. Prüfen: pruefe_lernziele.js
(() => {
  const Z = {
    // ---------------------------------------------------------------- Mathematik
    pm: `Plus und Minus im Kopf, von kleinen Zahlen bis 1000.|sicher und schnell im Kopf addieren und subtrahieren.`,
    md: `Mal und Geteilt im Kopf, vom Einmaleins bis zu großen Zahlen.|sicher und schnell im Kopf multiplizieren und dividieren.`,
    sw: `, was jede Ziffer in einer Zahl wert ist, und wie du Zahlen rundest.|große Zahlen lesen, vergleichen, am Zahlenstrahl finden und runden.`,
    ge: `das Rechnen mit Euro und Cent.|Preise zusammenrechnen und dein Wechselgeld prüfen.`,
    dz: `das Rechnen mit Kommazahlen.|Kommazahlen vergleichen, runden und mit ihnen rechnen.`,
    br: `, Brüche zu lesen, zu vergleichen, zu erweitern und zu kürzen.|Brüche verstehen und einen Bruchteil von etwas berechnen.`,
    rr: `, in welcher Reihenfolge man rechnet: Klammern, Punkt vor Strich, von links nach rechts.|längere Rechnungen richtig lösen und geschickt rechnen.`,
    gz: `das Rechnen mit Zahlen unter null, zum Beispiel bei Temperaturen oder Schulden.|mit positiven und negativen Zahlen sicher rechnen.`,
    zo: `, wie zwei Größen zusammenhängen, zum Beispiel Menge und Preis.|mit dem Dreisatz Preise, Mengen und Zeiten berechnen.`,
    te: `das Rechnen mit Buchstaben: zusammenfassen, Klammern auflösen und ausklammern.|Terme aufstellen und vereinfachen.`,
    gl: `, die unbekannte Zahl x zu finden.|Gleichungen Schritt für Schritt lösen und deine Lösung prüfen.`,
    wk: `, wie wahrscheinlich etwas ist, zum Beispiel beim Würfeln oder am Glücksrad.|Chancen vergleichen und Wahrscheinlichkeiten berechnen.`,
    zi: `, wie viel Zinsen man bekommt oder bezahlen muss.|Zinsen für Jahre, Monate und Tage berechnen.`,
    ls: `, zwei Gleichungen mit zwei Unbekannten zu lösen.|x und y mit verschiedenen Verfahren berechnen und das bei Sachaufgaben anwenden.`,
    lf: `, wie Gleichung, Tabelle und Gerade zusammengehören.|Steigung und Schnittpunkte bestimmen und passende Gleichungen aufstellen.`,
    qf: `quadratische Gleichungen und Parabeln.|quadratische Gleichungen lösen, auch mit der p-q-Formel, und Parabeln beschreiben.`,
    wa: `, wie etwas wächst oder weniger wird, Schritt für Schritt oder in Prozent.|lineares und exponentielles Wachstum unterscheiden und berechnen.`,
    py: `, wie die drei Seiten im rechtwinkligen Dreieck zusammenhängen.|fehlende Seiten berechnen, zum Beispiel bei einer Leiter oder einem Bildschirm.`,
    ah: `das Vergrößern und Verkleinern von Figuren.|mit Maßstabsfaktor und Strahlensatz fehlende Längen berechnen.`,
    tg: `, wie im Dreieck Seiten und Winkel zusammenhängen.|mit Sinus, Kosinus und Tangens fehlende Seiten und Winkel berechnen.`,
    gr: `, Längen umzurechnen: Millimeter, Zentimeter, Meter und Kilometer.|Längen in der passenden Einheit angeben, auch mit Komma.
, Zeiten umzurechnen: Sekunden, Minuten, Stunden und Tage.|Zeiten umrechnen und Zeitspannen ausrechnen.
, Gewichte umzurechnen: Gramm, Kilogramm und Tonnen.|Gewichte in der passenden Einheit angeben, auch mit Komma.
, Liter und Milliliter umzurechnen.|Mengen beim Kochen und Trinken in Liter und Milliliter angeben.
das Rechnen mit Größen: halbe und Viertel, ergänzen und subtrahieren.|sagen, wie viel bis zum nächsten Kilogramm, Liter oder Kilometer fehlt.`,
    zt: `, die Uhr mit Zeigern abzulesen.|jede Uhrzeit auf die Minute genau ablesen.
, Uhrzeiten vom Nachmittag zu schreiben und Zeiten umzurechnen.|Stunden, Minuten und Sekunden sicher umrechnen.
, wie spät es vorher war oder nachher ist.|Uhrzeiten vorwärts und rückwärts ausrechnen.
, wie viel Zeit zwischen zwei Uhrzeiten vergeht.|ausrechnen, wie lange etwas dauert.
, Anfang und Dauer zu berechnen und Fahrpläne zu lesen.|deinen Tag planen und mit einem Fahrplan den richtigen Bus finden.`,
    sa: `, zwei Zahlen schriftlich untereinander zu addieren.|auch große Zahlen mit Übertrag sicher addieren.
, drei Zahlen auf einmal schriftlich zu addieren.|mehrere Zahlen richtig untereinanderschreiben und zusammenrechnen.
, zwei Zahlen schriftlich zu subtrahieren.|auch große Zahlen mit Übertrag sicher subtrahieren.
das schriftliche Subtrahieren, wenn oben Nullen stehen oder du zwei Zahlen abziehst.|auch schwierige Minusaufgaben ohne Fehler lösen.
, fehlende Ziffern in einer Rechnung zu finden.|rückwärts denken und deine Rechnungen besser prüfen.
, Ergebnisse zu schätzen und Sachaufgaben zu lösen.|erkennen, ob du addieren oder subtrahieren musst und ob dein Ergebnis stimmen kann.`,
    sm: `, schriftlich mit einer einstelligen Zahl zu multiplizieren.|auch große Zahlen mal eine einstellige Zahl rechnen.
, schriftlich mit einer zweistelligen Zahl zu multiplizieren.|die Teilzeilen richtig aufschreiben und addieren.
, schriftlich durch eine einstellige Zahl zu dividieren.|große Zahlen Schritt für Schritt teilen.
das schriftliche Dividieren, wenn etwas übrig bleibt.|den Rest richtig angeben und auch durch Zehnerzahlen teilen.
, Ergebnisse zu schätzen und Sachaufgaben zu lösen.|erkennen, ob du multiplizieren oder dividieren musst.`,
    rb: `, Brüche mit gleichem Nenner zu addieren und zu subtrahieren.|solche Brüche sicher zusammenrechnen und bis zum Ganzen ergänzen.
das Rechnen mit gemischten Zahlen wie eineinhalb.|gemischte Zahlen addieren und subtrahieren.
, Brüche mit verschiedenen Nennern zu addieren und zu subtrahieren.|einen gemeinsamen Nenner finden und damit rechnen.
, Brüche zu multiplizieren.|einen Bruch mal eine ganze Zahl und Bruch mal Bruch rechnen.
, Brüche zu dividieren.|mit dem Kehrwert rechnen und Sachaufgaben mit Brüchen lösen.`,
    tv: `, Vielfache einer Zahl zu finden.|Zahlenreihen fortsetzen und das nächste Vielfache nennen.
, alle Teiler einer Zahl zu finden.|sagen, durch welche Zahlen du ohne Rest teilen kannst.
Regeln, mit denen du sofort siehst, ob eine Zahl teilbar ist.|ohne Rechnen prüfen, ob eine Zahl durch 2, 3, 4, 5, 6, 9 oder 10 teilbar ist.
, Primzahlen zu erkennen.|Zahlen in Primzahlen zerlegen.
, das kleinste gemeinsame Vielfache zu finden, kurz kgV.|das kgV von zwei Zahlen bestimmen. Das hilft dir später bei Brüchen.
, den größten gemeinsamen Teiler zu finden, kurz ggT.|den ggT bestimmen und bei Sachaufgaben entscheiden, ob du kgV oder ggT brauchst.`,
    uf: `, wie lang der Rand einer Figur ist.|den Umfang von Quadrat und Rechteck berechnen.
, aus dem Umfang eine fehlende Seite zu berechnen.|vom Umfang auf die Seitenlänge zurückrechnen.
, wie groß eine Fläche ist.|den Flächeninhalt von Quadrat und Rechteck berechnen.
, aus dem Flächeninhalt eine fehlende Seite zu berechnen.|zurückrechnen und auch Figuren mit Ecken zerlegen.
, Flächenmaße umzurechnen.|zwischen Quadratzentimetern, Quadratmetern, Ar und Hektar wechseln.
, Umfang und Flächeninhalt zu unterscheiden.|bei Sachaufgaben entscheiden, was du berechnen musst.`,
    gm: `, Figuren, Strecken und Geraden zu erkennen.|Figuren benennen und sagen, was parallel und was senkrecht ist.
, Symmetrieachsen zu finden und Punkte im Koordinatensystem abzulesen.|spiegelgleiche Figuren erkennen und Punkte genau angeben.
, Winkel zu erkennen, abzulesen und zu schätzen.|sagen, wie groß ein Winkel ist und wie er heißt.
, fehlende Winkel auszurechnen.|Winkel bis 90 und 180 Grad ergänzen, auch an der Uhr.
, Körper wie Würfel, Kegel und Pyramide zu unterscheiden.|Körper benennen und ihre Ecken, Kanten und Flächen zählen.
, Volumen und Oberfläche von Würfel und Quader zu bestimmen.|ausrechnen, wie viel in eine Schachtel passt.`,
    pr: `, Prozente als Bruch und als Kommazahl zu schreiben.|zwischen Prozent, Bruch und Kommazahl wechseln.
das Rechnen mit einfachen Prozentsätzen wie 50 % oder 10 %.|Prozente im Kopf ausrechnen und in Diagrammen ablesen.
, wie viel ein bestimmter Prozentsatz von etwas ist.|zum Beispiel 20 % von 50 € berechnen.
, wie viel Prozent ein Teil vom Ganzen ist.|Anteile in Prozent angeben und fair vergleichen.
, das Ganze zu berechnen, wenn du nur einen Teil kennst.|den Grundwert berechnen und erkennen, welche Größe gesucht ist.
das Rechnen mit Rabatt und Mehrwertsteuer.|ausrechnen, was etwas im Angebot wirklich kostet.`,
    dv: `, fehlende Winkel an Geraden und im Dreieck zu berechnen.|Winkel ausrechnen, ohne sie zu messen.
, Dreiecke und Vierecke nach ihren Eigenschaften zu ordnen.|zum Beispiel ein gleichschenkliges Dreieck oder eine Raute erkennen.
, den Flächeninhalt von Dreieck, Parallelogramm, Trapez und Raute zu berechnen.|die passende Formel auswählen und anwenden.
, Umfang und Fläche von zusammengesetzten Figuren zu berechnen.|schwierige Figuren in einfache Teile zerlegen.
das Rechnen am Kreis mit der Zahl Pi.|Umfang und Fläche von Kreisen berechnen.
das Rechnen mit Teilen vom Kreis.|Kreisausschnitte und Kreisringe berechnen und Sachaufgaben lösen.`,
    ko: `, Volumeneinheiten umzurechnen.|zwischen Litern und Kubikzentimetern wechseln.
, Körper von allen Seiten zu betrachten und Netze zu erkennen.|dir einen Körper aufgeklappt vorstellen.
, Volumen und Oberfläche vom Quader zu berechnen.|auch Körper aus mehreren Quadern berechnen.
, Volumen und Oberfläche von Prisma und Zylinder zu berechnen.|zum Beispiel ausrechnen, wie viel in eine Dose passt.
, Volumen und Oberfläche von Pyramide, Kegel und Kugel zu berechnen.|für jeden dieser Körper die richtige Formel nutzen.
, Körper aus mehreren Teilen zu berechnen.|Körper zerlegen und Sachaufgaben mit Gewicht und Dichte lösen.`,
    da: `, Diagramme, Strichlisten und Tabellen zu lesen.|Informationen aus Diagrammen ablesen und vergleichen.
, wichtige Werte in einer Liste zu finden.|Spannweite, Modalwert und Median bestimmen.
, den Durchschnitt zu berechnen.|einen Mittelwert ausrechnen, zum Beispiel von Noten.
, wie oft etwas vorkommt, als Zahl und als Anteil.|absolute und relative Häufigkeiten berechnen und als Kreisdiagramm darstellen.
, wie weit Werte auseinanderliegen.|die mittlere Abweichung, Varianz und Standardabweichung berechnen.
, genau hinzuschauen, ob ein Diagramm ehrlich ist.|täuschende Diagramme erkennen und Umfragen hochrechnen.`,
    po: `, Potenzen zu schreiben und zu berechnen.|Quadratzahlen und Kubikzahlen sicher ausrechnen.
, wie man mit Potenzen rechnet.|Potenzen multiplizieren und dividieren, ohne sie auszurechnen.
, sehr große und sehr kleine Zahlen mit Zehnerpotenzen zu schreiben.|Zahlen wie 3 000 000 kurz aufschreiben.
, Wurzeln zu ziehen und zu schätzen.|sagen, welche Zahl mal sich selbst das Ergebnis ist.
das Rechnen mit Wurzeln.|Wurzeln multiplizieren, umformen und in Sachaufgaben nutzen.`,
    // ---------------------------------------------------------------- Deutsch
    gk: `, Nomen an ihren Begleitern zu erkennen.|Nomen im Satz finden und großschreiben.
, Nomen, Verben und Adjektive zu unterscheiden.|an der Endung erkennen, ob ein Wort großgeschrieben wird.
, wann Verben und Adjektive zu Nomen werden.|Ausdrücke wie „beim Laufen“ oder „etwas Schönes“ richtig schreiben.
die Schreibung von Anreden, Tageszeiten und Zahlen.|zum Beispiel einen Brief oder eine Einladung ohne Fehler schreiben.
die Schreibung von Eigennamen und Orten.|Namen von Orten, Straßen und Gebäuden richtig schreiben.
schwierige Fälle, bei denen viele unsicher sind.|auch Ausnahmen wie „Angst haben“ und „angst sein“ richtig schreiben.`,
    ia: `, woraus eine Inhaltsangabe besteht.|erklären, was in Einleitung, Hauptteil und Schluss gehört.
, wie eine Einleitung aufgebaut ist.|einen Einleitungssatz schreiben und das Thema einer Geschichte nennen.
, Wichtiges von Unwichtigem zu trennen.|eine Geschichte auf die wichtigsten Schritte kürzen.
, im Präsens und sachlich zu schreiben.|eine Handlung wiedergeben, ohne zu erzählen oder zu bewerten.
, Texte in eigenen Worten wiederzugeben.|wörtliche Rede umformen und nichts abschreiben.
, einen Schluss zu schreiben und Fehler zu finden.|deine Inhaltsangabe selbst prüfen und verbessern.`,
    zf: `das Präsens, die Zeitform der Gegenwart.|Verben im Präsens bilden und Sätze im Präsens erkennen.
das Präteritum, die Zeitform für Geschichten und Berichte.|regelmäßige und unregelmäßige Verben ins Präteritum setzen.
das Perfekt, die Zeitform beim mündlichen Erzählen.|entscheiden, ob „haben“ oder „sein“ passt, und das Partizip bilden.
das Plusquamperfekt, also was vor etwas anderem passiert ist.|das Plusquamperfekt bilden und erkennen, was zuerst war.
das Futur, die Zeitform der Zukunft.|sagen und schreiben, was passieren wird.
, alle Zeitformen auseinanderzuhalten.|die Zeitform eines Satzes bestimmen und beim Schreiben in einer Zeitform bleiben.`,
    rs: `, wann ein Konsonant doppelt geschrieben wird, auch ck und tz.|am kurzen Vokal hören, wie du das Wort schreibst.
die Schreibung mit ie und mit h.|Wörter mit langem Vokal richtig schreiben.
, wann du s, ss oder ß schreibst.|am Klang erkennen, welcher s-Laut passt.
, wann du ä oder e und wann du äu oder eu schreibst.|ein verwandtes Wort suchen und damit richtig entscheiden.
, welcher Buchstabe am Ende steht, zum Beispiel d oder t.|Wörter verlängern und so den richtigen Buchstaben hören.
Wörter mit v und f und Vorsilben wie ent- und wieder-.|schwierige Wortanfänge richtig schreiben.`,
    // ---------------------------------------------------------------- Englisch
    ep: `die Formen von „sein“: am, is und are.|sagen, wer du bist, und Fragen stellen wie „Are you hungry?“.
, wann das Verb ein s bekommt.|richtig über andere sprechen, zum Beispiel „She plays football“.
, Sätze mit don’t und doesn’t zu verneinen.|sagen, was du oder andere nicht tun.
, Fragen mit do und does zu stellen.|jemanden nach seinem Alltag fragen und kurz antworten.
have got und has got.|sagen und fragen, was jemand hat.
Wörter wie always und never und den Unterschied zwischen „jeden Tag“ und „gerade jetzt“.|erzählen, wie oft du etwas tust und was gerade passiert.`,
    ev: `was und were, die Vergangenheit von „sein“.|sagen, wo du gestern warst und wie es war.
die Vergangenheit mit -ed.|regelmäßige Verben im simple past richtig schreiben.
wichtige Verben mit eigener Form, zum Beispiel go und went.|unregelmäßige Verben erkennen und schreiben.
, Sätze in der Vergangenheit mit didn’t zu verneinen.|sagen, was du gestern nicht gemacht hast.
Fragen in der Vergangenheit mit did.|jemanden fragen, was er gemacht hat, und kurz antworten.
, simple present und simple past zu unterscheiden.|an Wörtern wie yesterday erkennen, welche Zeit passt.`,
  };
  const teile = z => { const [a, b] = z.trim().split('|'); return ['Hier übst du' + (a[0] === ',' ? '' : ' ') + a, 'Danach kannst du ' + b]; };
  window.BT_ZIELE = {
    Z, thema: id => teile(Z[id]), einheit: (id, E) => E.nr < BT_THEMEN[id].EINHEITEN.length - 1 ? teile(Z[id].split('\n')[E.nr]) : ['Hier kommen Aufgaben aus allen Unterthemen, bunt gemischt.', 'Danach kannst du selbst erkennen, was bei welcher Aufgabe gefragt ist.'],
    schreiben: ['Hier liest du eine kurze Geschichte und schreibst selbst eine Inhaltsangabe dazu.', 'Danach kannst du eine ganze Inhaltsangabe schreiben und deinen Text als PDF teilen.'],
    checkIn: ['Du bekommst Aufgaben aus allen Unterthemen.', 'Danach weißt du, was du schon kannst und was du noch üben solltest.'] };
})();
