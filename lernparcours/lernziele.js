// Kurze Vorstellung vor dem Start: „Hier übst du …“ | „Danach kannst du …“
// Themen mit Unterthemen: je Zeile ein Unterthema in der Reihenfolge von einheiten.js (ohne „Alles gemischt“). Themen ohne Unterthemen: eine Zeile.
// Beginnt der erste Teil mit einem Komma, schließt er ohne Leerzeichen an. Prüfen: pruefe_lernziele.js
(() => {
  const Z = {
    // ---------------------------------------------------------------- Mathematik
    ab: `, Figuren und Punkte an einer Achse zu spiegeln.|ein richtiges Spiegelbild erkennen und Punkte spiegeln.
, Figuren auf Kästchen zu verschieben.|sagen, wie weit eine Figur gewandert ist, und neue Punkte angeben.
, Figuren zu drehen.|erkennen, um wie viel Grad sich etwas gedreht hat.
, welche Figuren nach einer Drehung wieder gleich aussehen.|punktsymmetrische und drehsymmetrische Figuren erkennen.
, Muster fortzusetzen und Flächen lückenlos auszulegen.|sagen, welche Vielecke ohne Lücken zusammenpassen.`,
    ks: `, Längen am Lineal abzulesen.|auf den Millimeter genau messen.
, wie du Winkel mit dem Geodreieck misst und zeichnest.|die richtige der beiden Zahlen ablesen.
, wie du mit dem Zirkel einen Kreis zeichnest.|den Zirkel richtig einstellen und die Teile vom Kreis benennen.
, wie du ein Dreieck aus drei Angaben zeichnest.|den passenden Kongruenzsatz finden und die Schritte ordnen.
, warum im Halbkreis immer ein rechter Winkel entsteht.|fehlende Winkel mit dem Satz des Thales berechnen.
, Körper räumlich zu zeichnen.|ein richtiges Schrägbild erkennen.
, mit Lineal, Geodreieck und Zirkel zu konstruieren.|auf Papier sauber zeichnen und selbst nachmessen, ob es stimmt.`,
    zs: `, gerade und ungerade Zahlen zu unterscheiden.|auch bei großen Zahlen sofort sagen, ob sie gerade sind.
, römische Zahlen zu lesen und zu schreiben.|Jahreszahlen an alten Gebäuden lesen.
, wie Computer mit 0 und 1 zählen.|Dualzahlen lesen und schreiben.
Dezimalzahlen, die nie aufhören.|Brüche wie 1/3 als Dezimalzahl schreiben und zurück.
, welche Arten von Zahlen es gibt.|rationale und irrationale Zahlen unterscheiden.
das Rechnen in magischen Quadraten.|fehlende Zahlen finden.`,
    bd: `, eine gute Umfrage zu planen und auszuwerten.|faire Fragen stellen und das Ergebnis in Prozent angeben.
, wie du Daten als Diagramm zeichnest.|das passende Diagramm wählen und Säulen und Winkel berechnen.
, einen Boxplot zu lesen.|Median, Quartile und Spannweite ablesen und erklären.
, eine Vierfeldertafel zu lesen und zu ergänzen.|zwei Merkmale gleichzeitig auswerten.
, wie ein Tabellenprogramm rechnet.|Zellen benennen und einfache Formeln schreiben.`,
    sg: `, zu einer Textaufgabe die passende Rechnung zu finden.|dich nicht mehr von Wörtern wie „mehr“ täuschen lassen.
, welche Zahlen in einer Textaufgabe wichtig sind.|sagen, was du nicht brauchst und was noch fehlt.
, was du mit dem Rest machst.|entscheiden, ob du eins mehr nimmst oder den Rest weglässt.
, Rezepte für mehr oder weniger Personen umzurechnen.|auch Mengen wie 3/4 Liter verdoppeln oder halbieren.
, wie lange eine Arbeit zu zweit dauert.|mit dem Anteil rechnen, der in einer Stunde geschafft ist.
, große Zahlen sinnvoll zu schätzen.|eine schwierige Frage in kleine Schritte zerlegen.
, schwierige Rätsel mit einem Plan zu lösen.|rückwärts denken und Fälle ordnen.`,
    ha: `, was du in der Prüfung ohne Taschenrechner kannst.|sicher mit Brüchen, Kommazahlen und negativen Zahlen rechnen.
, Terme zu vereinfachen und Gleichungen zu lösen.|auch zu einer Textaufgabe die Gleichung finden.
, Prozentwert, Prozentsatz und Dreisatz sicher zu berechnen.|Aufgaben zu Preisen, Rabatt und Mengen lösen.
, Größen umzurechnen und Diagramme zu lesen.|Zeitspannen und den Durchschnitt berechnen.
, Winkel, Umfang und Fläche zu berechnen.|auch Trapez, Kreis und zusammengesetzte Figuren berechnen.
, Volumen und Oberfläche zu berechnen.|mit Würfel, Quader und Zylinder rechnen.
, fehlende Seiten im rechtwinkligen Dreieck zu finden.|auch Aufgaben mit Leitern, Masten und Diagonalen lösen.
, Chancen als Bruch und in Prozent anzugeben.|ein Baumdiagramm vervollständigen.
, mit Lineal, Geodreieck und Zirkel zu konstruieren.|auf Papier sauber zeichnen und selbst nachmessen, ob es stimmt.`,
    ra: `, was du in der Prüfung ohne Taschenrechner kannst.|sicher mit Brüchen, Potenzen und Wurzeln rechnen.
, Grundwert, Zinseszins und Maßstab zu berechnen.|auch vom neuen Preis auf den alten zurückrechnen.
, Gleichungen und Gleichungssysteme zu lösen.|das passende Verfahren auswählen.
, quadratische Gleichungen zu lösen.|Scheitelpunkt und Nullstellen einer Parabel finden.
, mit linearen Funktionen zu rechnen.|aus zwei Punkten die Gleichung der Geraden finden.
, Seiten und Winkel in Dreiecken zu berechnen.|zwischen Pythagoras, Sinus, Kosinus und Tangens wählen.
, Zylinder, Pyramide und Kugel zu berechnen.|aus dem Volumen die Masse berechnen.
, Median, Mittelwert und Chancen zu berechnen.|mit der Pfadregel rechnen.
, exponentielles Wachstum zu berechnen.|aus Prozenten den Wachstumsfaktor finden.
, mit Lineal, Geodreieck und Zirkel zu konstruieren.|auf Papier sauber zeichnen und selbst nachmessen, ob es stimmt.`,
    pm: `das Rechnen mit Zahlen bis 10.|kleine Plus- und Minusaufgaben sofort lösen.
das Rechnen bis 20, auch über den Zehner.|Aufgaben wie 8 + 7 im Kopf lösen.
das Rechnen bis 100 ohne schwierigen Übergang.|sicher mit Zehnern und Einern rechnen.
das Rechnen bis 100 mit Zehnerübergang.|Aufgaben wie 47 + 28 im Kopf lösen.
das Rechnen bis 1000 mit glatten Zahlen.|Hunderter und Zehner schnell zusammenrechnen.
das Rechnen bis 1000 mit Übergang.|Aufgaben wie 365 + 48 im Kopf lösen.`,
    md: `, was Mal eigentlich bedeutet.|aus drei Zahlen vier Aufgaben machen.
die leichten Reihen vom Einmaleins.|Aufgaben mit 2, 5 und 10 sofort lösen.
die schwierigen Reihen vom Einmaleins.|auch Aufgaben wie 7 · 8 sicher lösen.
das Dividieren im Einmaleins.|Aufgaben wie 42 : 6 im Kopf lösen.
das Multiplizieren mit größeren Zahlen.|Aufgaben wie 6 · 40 oder 4 · 23 im Kopf lösen.
das Dividieren mit größeren Zahlen.|Aufgaben wie 240 : 6 im Kopf lösen.
Rechentricks für das Multiplizieren.|mit 5, 9 und 11 schnell im Kopf rechnen.`,
    sw: `, die Zahlen bis 20 zu zerlegen und zu vergleichen.|Nachbarzahlen und das passende Zeichen sofort nennen.
, was jede Ziffer in einer Zahl wert ist.|große Zahlen lesen, schreiben und zerlegen.
, welche Zahlen vor und nach einer Zahl kommen.|Vorgänger, Nachfolger und Nachbarzehner sofort nennen.
, Zahlen am Zahlenstrahl abzulesen.|erkennen, wie groß ein Schritt ist, und große Zahlen finden.
, Zahlen zu vergleichen und Stellen umzutauschen.|Zahlen ordnen und sagen, wie viele Zehner in einer Zahl stecken.
, Zahlen zu runden.|auf Zehner, Hunderter und Tausender runden.
, Zahlenfolgen fortzusetzen.|die Regel in einer Folge finden.`,
    ge: `, Euro in Cent umzurechnen und zurück.|Preise mit Komma richtig lesen und schreiben.
, Preise zusammenzurechnen und zu vergleichen.|ausrechnen, was dein Einkauf kostet.
, dein Wechselgeld auszurechnen.|an der Kasse prüfen, ob du genug zurückbekommst.`,
    dz: `, was die Ziffern hinter dem Komma bedeuten.|Dezimalzahlen lesen und Brüche als Dezimalzahl schreiben.
, Dezimalzahlen zu vergleichen und zu ergänzen.|sagen, welche Zahl größer ist, und sie am Zahlenstrahl finden.
, Dezimalzahlen zu runden.|auf Ganze und auf Zehntel runden.
, Dezimalzahlen zu addieren und zu subtrahieren.|mit Kommazahlen rechnen, im Kopf und schriftlich.
, das Komma richtig zu verschieben.|sofort mit 10, 100 und 1000 rechnen.
, Dezimalzahlen zu multiplizieren und zu dividieren.|das Komma im Ergebnis an die richtige Stelle setzen.`,
    br: `, was Zähler und Nenner bedeuten.|Brüche in Bildern und am Zahlenstrahl ablesen.
, einen Bruchteil von etwas auszurechnen.|zum Beispiel drei Viertel von 20 berechnen.
, Brüche zu erweitern.|einen Bruch mit einem größeren Nenner schreiben.
, Brüche zu kürzen.|einen Bruch so einfach wie möglich schreiben.
, Brüche zu vergleichen.|sagen, welcher von zwei Brüchen größer ist.
, Brüche anders zu schreiben.|gemischte Zahlen und Dezimalzahlen in Brüche umwandeln.`,
    rr: `die Namen der Rechenarten.|wissen, was Summe, Differenz, Produkt und Quotient bedeuten.
, Aufgaben mit Klammern zu lösen.|in der richtigen Reihenfolge rechnen.
die Regel Punkt vor Strich.|längere Rechnungen ohne Fehler lösen.
, Zahlen geschickt zu vertauschen.|lange Aufgaben schnell im Kopf lösen.
, schwere Malaufgaben aufzuteilen.|Aufgaben wie 7 · 23 im Kopf lösen.
, dein Ergebnis selbst zu prüfen.|mit der Umkehraufgabe sehen, ob du richtig gerechnet hast.`,
    gz: `, wo negative Zahlen auf der Zahlengeraden stehen.|negative Zahlen vergleichen, Betrag und Gegenzahl nennen.
, Punkte im Koordinatensystem abzulesen.|auch Punkte mit negativen Zahlen genau angeben.
das Addieren und Subtrahieren mit negativen Zahlen.|zum Beispiel mit Temperaturen und Schulden rechnen.
das Multiplizieren und Dividieren mit negativen Zahlen.|sofort sagen, ob ein Ergebnis positiv oder negativ ist.
längere Rechnungen mit negativen Zahlen.|die richtige Reihenfolge einhalten und fehlende Zahlen finden.`,
    zo: `, Graphen zu lesen und proportionale Zuordnungen zu erkennen.|an Tabelle und Graph sehen, ob etwas proportional ist.
den Dreisatz.|ausrechnen, was andere Mengen kosten.
, wenn etwas weniger wird, weil anderes mehr wird.|ausrechnen, wie lange mehrere zusammen brauchen.
, Angebote und Tarife zu vergleichen.|sagen, was günstiger ist.
das Rechnen mit Maßstab und Mischungen.|Entfernungen auf einer Karte ausrechnen und Getränke richtig mischen.
, wie Weg, Zeit und Geschwindigkeit zusammenhängen.|ausrechnen, wie schnell, wie weit oder wie lange jemand unterwegs ist.`,
    te: `, Zahlen in einen Term einzusetzen.|den Wert eines Terms ausrechnen, auch mit negativen Zahlen.
, einen Text als Term zu schreiben.|Rechnungen mit Buchstaben kurz aufschreiben.
, gleiche Terme zusammenzufassen.|lange Terme kürzer schreiben.
, Klammern in Termen aufzulösen.|auch mit einem Minus vor der Klammer richtig rechnen.
, eine Zahl vor die Klammer zu ziehen.|aus einer Summe ein Produkt machen.
die drei binomischen Formeln.|Klammern wie (x + 3)² schnell auflösen.
, mit Brüchen zu rechnen, in denen x steht.|Bruchterme kürzen, addieren und multiplizieren.`,
    gl: `, x mit einem Schritt zu finden.|einfache Gleichungen lösen und deine Lösung prüfen.
, Gleichungen in zwei Schritten zu lösen.|Gleichungen wie 3x + 4 = 19 sicher lösen.
, Gleichungen mit x auf beiden Seiten zu lösen.|alle x auf eine Seite bringen.
, Gleichungen mit Klammern zu lösen.|zuerst die Klammer auflösen und dann x finden.
, aus einem Text eine Gleichung zu machen.|Zahlenrätsel und Sachaufgaben mit x lösen.
das Rechnen mit Ungleichungen und Formeln.|Formeln umstellen und alle passenden Zahlen finden.
, Gleichungen mit Brüchen zu lösen.|den Nenner geschickt verschwinden lassen.`,
    wk: `, wie groß eine Chance ist.|Chancen beim Würfeln oder am Glücksrad ausrechnen.
, alle Möglichkeiten zu zählen.|zum Beispiel ausrechnen, wie viele Outfits du zusammenstellen kannst.
, Versuche auszuwerten.|Treffer in Prozent angeben und vorhersagen, was ungefähr passiert.
, mit dem Gegenteil zu rechnen.|schnell sagen, wie wahrscheinlich etwas nicht passiert.
das Rechnen mit Baumdiagrammen.|ausrechnen, wie wahrscheinlich zwei Dinge nacheinander sind.`,
    zi: `, Zinsen für ein Jahr zu berechnen.|ausrechnen, wie viel Geld du beim Sparen dazubekommst.
, den Zinssatz oder das Kapital zu berechnen.|von den Zinsen zurückrechnen.
, Zinsen für einen Teil vom Jahr zu berechnen.|Zinsen für Monate und Tage ausrechnen.
, Zinsen über mehrere Jahre zu berechnen.|ausrechnen, wie dein Geld Jahr für Jahr wächst.
das Rechnen mit Krediten und Raten.|erkennen, wie viel mehr du beim Ratenkauf bezahlst.`,
    ls: `, Zahlenpaare in zwei Gleichungen einzusetzen.|prüfen, ob x und y in beiden Gleichungen stimmen.
, die Lösung am Graphen abzulesen.|am Schnittpunkt von zwei Geraden x und y erkennen.
das Einsetzungs- und das Gleichsetzungsverfahren.|aus zwei Gleichungen eine machen.
das Additionsverfahren.|Gleichungen so zusammenrechnen, dass x oder y wegfällt.
, aus einem Text zwei Gleichungen zu machen.|Preise, Tarife und Rätsel mit zwei Unbekannten lösen.`,
    lf: `, was eine Funktion ist.|Funktionen erkennen und f(x) lesen.
, Werte einer Funktion zu berechnen.|eine Tabelle ausfüllen und Punkte prüfen.
, Geraden zu lesen.|an der Geraden erkennen, wie die Gleichung heißt.
, wo Geraden sich und die Achsen schneiden.|Nullstellen und Schnittpunkte berechnen.
, aus Punkten die Gleichung einer Geraden zu finden.|Steigung und Achsenabschnitt berechnen.
, Preise und Tarife als Funktion zu sehen.|zum Beispiel eine Taxifahrt berechnen.`,
    qf: `, Gleichungen mit x² zu lösen.|beide Lösungen finden, wenn es zwei gibt.
, Gleichungen zu lösen, bei denen ein Produkt null ist.|x ausklammern und beide Lösungen sofort sehen.
die p-q-Formel in kleinen Schritten.|quadratische Gleichungen mit der Formel lösen.
, wie Parabeln aussehen und wo sie die x-Achse schneiden.|Werte und Nullstellen einer Parabel berechnen.
, den höchsten oder tiefsten Punkt einer Parabel zu finden.|den Scheitelpunkt ablesen und berechnen.`,
    wa: `, zwei Arten von Wachstum zu unterscheiden.|erkennen, ob immer gleich viel dazukommt oder immer mal gerechnet wird.
, Prozente als Faktor zu schreiben.|zum Beispiel wissen, dass 5 % mehr mal 1,05 heißt.
, Wachstum über mehrere Schritte zu berechnen.|ausrechnen, was nach mehreren Jahren daraus wird.
, wie schnell etwas doppelt so viel oder nur noch halb so viel ist.|Verdopplungen und Halbwertszeiten berechnen.
, Anfangswert und Zahl der Schritte zu finden.|vom Ergebnis zurückrechnen.
Funktionen, bei denen x in der Hochzahl steht.|Werte berechnen und die Kurven erkennen.
, was ein Logarithmus ist.|die Hochzahl finden, auch wenn sie keine ganze Zahl ist.`,
    py: `, wie die Seiten im rechtwinkligen Dreieck heißen.|den Satz des Pythagoras erklären und anwenden.
, die längste Seite zu berechnen.|zum Beispiel die Diagonale von einem Bildschirm ausrechnen.
, eine kurze Seite zu berechnen.|die fehlende Kathete finden.
, zu prüfen, ob ein Dreieck rechtwinklig ist.|ohne Geodreieck einen rechten Winkel nachweisen.
, rechtwinklige Dreiecke im Alltag zu finden.|Leitern, Dächer und Körper berechnen.
, mit den Abschnitten der Hypotenuse zu rechnen.|Höhe und Katheten berechnen.`,
    ah: `, Figuren zu vergrößern und zu verkleinern.|den Faktor finden und neue Längen berechnen.
, ähnliche Figuren zu erkennen.|mit Verhältnissen fehlende Längen finden.
den Strahlensatz.|zum Beispiel die Höhe von einem Baum berechnen.
, Punkte vom Nullpunkt aus zu strecken.|die neuen Koordinaten berechnen.
, wie Flächen und Volumen mitwachsen.|sagen, wie viel mehr in einen doppelt so großen Würfel passt.`,
    tg: `, welche Seite wie heißt und was sin, cos und tan bedeuten.|Sinus, Kosinus und Tangens als Bruch angeben.
wichtige Werte von Sinus, Kosinus und Tangens.|den zweiten spitzen Winkel sofort nennen.
, fehlende Seiten mit Sinus, Kosinus und Tangens zu berechnen.|zum Beispiel die Höhe von einem Turm ausrechnen.
, einen Winkel aus zwei Seiten zu berechnen.|auch den Winkel zu einer Steigung finden.
, Dreiecke ohne rechten Winkel zu berechnen.|Sinussatz und Kosinussatz anwenden.
, Sinus und Kosinus an einem Kreis abzulesen.|für jeden Winkel sagen, ob der Wert positiv oder negativ ist.
, wie die Kurven von Sinus und Kosinus aussehen.|Werte an der Kurve ablesen.`,
    gr: `, Längen umzurechnen: Millimeter, Zentimeter, Meter und Kilometer.|Längen in der passenden Einheit angeben, auch mit Komma.
, Zeiten umzurechnen: Sekunden, Minuten, Stunden und Tage.|Zeiten umrechnen und Zeitspannen ausrechnen.
, Gewichte umzurechnen: Gramm, Kilogramm und Tonnen.|Gewichte in der passenden Einheit angeben, auch mit Komma.
, Liter und Milliliter umzurechnen.|Mengen beim Kochen und Trinken in Liter und Milliliter angeben.
das Rechnen mit Größen: halbe und Viertel, ergänzen und subtrahieren.|sagen, wie viel bis zum nächsten Kilogramm, Liter oder Kilometer fehlt.`,
    zt: `, die Uhr mit Zeigern abzulesen.|jede Uhrzeit auf die Minute genau ablesen.
, Uhrzeiten vom Nachmittag zu schreiben und Zeiten umzurechnen.|Stunden, Minuten und Sekunden sicher umrechnen.
, wie spät es vorher war oder nachher ist.|Uhrzeiten vorwärts und rückwärts ausrechnen.
, wie viel Zeit zwischen zwei Uhrzeiten vergeht.|ausrechnen, wie lange etwas dauert.
, Anfang und Dauer zu berechnen und Fahrpläne zu lesen.|deinen Tag planen und mit einem Fahrplan den richtigen Bus finden.
, mit Tagen, Wochen und Monaten zu rechnen.|Wochentage und Termine selbst ausrechnen.`,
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
das Rechnen mit Rabatt und Mehrwertsteuer.|ausrechnen, was etwas im Angebot wirklich kostet.
, mit Promille zu rechnen.|Prozent in Promille umrechnen und kleine Anteile berechnen.`,
    dv: `, fehlende Winkel an Geraden und im Dreieck zu berechnen.|Winkel ausrechnen, ohne sie zu messen.
, Dreiecke und Vierecke nach ihren Eigenschaften zu ordnen.|zum Beispiel ein gleichschenkliges Dreieck oder eine Raute erkennen.
, welche besonderen Linien es an Dreieck und Kreis gibt.|sie erkennen und fehlende Winkel an der Tangente berechnen.
, den Flächeninhalt von Dreieck, Parallelogramm, Trapez und Raute zu berechnen.|die passende Formel auswählen und anwenden.
, Umfang und Fläche von zusammengesetzten Figuren zu berechnen.|schwierige Figuren in einfache Teile zerlegen.
das Rechnen am Kreis mit der Zahl Pi.|Umfang und Fläche von Kreisen berechnen.
das Rechnen mit Teilen vom Kreis.|Kreisausschnitte und Kreisringe berechnen und Sachaufgaben lösen.`,
    ko: `, Volumeneinheiten umzurechnen.|zwischen Litern und Kubikzentimetern wechseln.
, Körper von allen Seiten zu betrachten und Netze zu erkennen.|dir einen Körper aufgeklappt vorstellen.
, Volumen und Oberfläche vom Quader zu berechnen.|auch Körper aus mehreren Quadern berechnen.
, Volumen und Oberfläche von Prisma und Zylinder zu berechnen.|zum Beispiel ausrechnen, wie viel in eine Dose passt.
, Volumen und Oberfläche von Pyramide, Kegel und Kugel zu berechnen.|für jeden dieser Körper die richtige Formel nutzen.
, Körper aus mehreren Teilen zu berechnen.|Körper zerlegen und Sachaufgaben mit Gewicht und Dichte lösen.
, Körper mit abgeschnittener Spitze zu berechnen.|das Volumen von einem Eimer oder Blumentopf berechnen.
, wie schwer verschiedene Stoffe sind.|aus Volumen und Dichte das Gewicht berechnen.`,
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
    st: `, schon vor dem Lesen zu überlegen, worum es geht.|aus der Überschrift und dem Anfang schließen, wie ein Text weitergeht.
, unbekannte Wörter selbst zu klären.|aus den Sätzen davor und danach erkennen, was ein Wort bedeutet.
, in einem Text das Wichtige zu finden.|W-Fragen beantworten und Unwichtiges weglassen.
, einen Text mit einem einzigen Satz zusammenzufassen.|sagen, worum es geht, ohne alles nachzuerzählen.`,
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
    sz: `, welches Zeichen am Ende eines Satzes steht.|Punkt, Fragezeichen und Ausrufezeichen richtig setzen.
, echte Fragen von versteckten zu unterscheiden.|auch bei langen Sätzen das richtige Zeichen setzen.`,
    wr: `, wörtliche Rede und Begleitsatz zu unterscheiden.|erkennen, was jemand genau sagt.
, wörtliche Rede nach einem Begleitsatz zu schreiben.|Doppelpunkt und Anführungszeichen setzen.
, wörtliche Rede vor einem Begleitsatz zu schreiben.|das Komma nach der wörtlichen Rede setzen.
, wörtliche Rede zu unterbrechen.|einen Begleitsatz in die Mitte setzen.`,
    ka: `das Komma bei Aufzählungen.|Dinge, Tätigkeiten und Eigenschaften richtig aufzählen.
das Komma bei Anreden und Ausrufen.|Namen und Ausrufe richtig abtrennen.
, ein Komma zu begründen.|erklären, warum ein Komma steht.`,
    kn: `, Nebensätze zu erkennen.|sehen, wo ein Nebensatz beginnt und endet.
das Komma vor einem Nebensatz.|vor weil, dass und ob das Komma setzen.
das Komma nach einem Nebensatz am Anfang.|Sätze richtig trennen, die mit wenn oder weil beginnen.
das Komma vor aber, sondern und denn.|Gegensätze und Gründe richtig verbinden.`,
    kj: `das Komma bei Relativsätzen.|Nomen mit einem Nebensatz genauer erklären.
das Komma bei Einschüben.|Namen und Nomen genauer erklären.
das Komma bei „um … zu“, „ohne … zu“ und „statt … zu“.|Ziele richtig ausdrücken.
, ein Komma zu begründen.|erklären, welche Kommaregel gilt.`,
    dd: `einen Trick für das und dass.|mit der Probe herausfinden, wie du schreibst.
, das und dass im Satz richtig zu schreiben.|das und dass sicher unterscheiden.
, wann ein Satz mit „Dass“ beginnt.|auch am Satzanfang richtig schreiben.
, warum du das oder dass schreibst.|die Wortart von das und dass bestimmen.`,
    fw: `, was häufige Fremdwörter bedeuten.|schwierige Wörter in Texten verstehen.
Fremdwörter mit ph, th, rh und y.|schwierige Fremdwörter richtig schreiben.
typische Endungen von Fremdwörtern.|viele Fremdwörter an der Endung richtig schreiben.
Wörter, die aus dem Englischen kommen.|englische Wörter in deutschen Texten richtig schreiben.`,
    gg: `, zusammengesetzte Nomen richtig zu schreiben.|aus mehreren Wörtern ein Nomen bilden.
, wann du Verben zusammenschreibst.|Verben mit einem kleinen Wort davor richtig schreiben.
, wann du Verben getrennt schreibst.|Rad fahren und spazieren gehen richtig schreiben.
kleine Wörter, die oft falsch geschrieben werden.|gar nicht und irgendetwas richtig schreiben.
, wann du einen Bindestrich setzt.|Zahlen und Abkürzungen richtig verbinden.`,
    sn: `, Wörter am Zeilenende zu trennen.|ein Wort an der richtigen Stelle trennen.
besondere Regeln für die Silbentrennung.|Wörter mit ck, st und sch richtig trennen.
, Wörter nach dem Alphabet zu ordnen.|Wörter im Wörterbuch schnell finden.
, unter welchem Wort du nachschlägst.|jedes Wort im Wörterbuch finden.`,
    wo: `Nomen, Verben und Adjektive zu unterscheiden.|Nomen, Verben und Adjektive unterscheiden.
Artikel, Pronomen und Präpositionen zu erkennen.|Artikel, Pronomen und Präpositionen erkennen.
Konjunktionen und Adverbien zu unterscheiden.|Konjunktionen und Adverbien unterscheiden.
Wortarten im Satz zu finden.|Wortarten im Satz finden.
Wörter zu erkennen, die immer gleich bleiben.|Wörter erkennen, die immer gleich bleiben.`,
    no: `den richtigen Artikel zu einem Nomen zu finden.|zu einem Nomen den richtigen Artikel nennen.
ein, eine und einen richtig zu verwenden.|ein, eine und einen richtig verwenden.
die Mehrzahl von Nomen zu bilden.|die Mehrzahl von Nomen bilden.
den Artikel an der Endung zu erkennen.|den Artikel an der Endung erkennen.`,
    vf: `nach den vier Fällen zu fragen.|nach den vier Fällen fragen.
den Fall eines Nomens zu bestimmen.|den Fall eines Nomens bestimmen.
dem, den, der und des richtig zu verwenden.|dem, den, der und des richtig verwenden.
den Genitiv zu bilden.|den Genitiv bilden.`,
    pj: `Nomen durch Pronomen zu ersetzen.|Nomen durch Pronomen ersetzen.
mir und mich, ihm und ihn zu unterscheiden.|mir und mich, ihm und ihn unterscheiden.
zu sagen, wem etwas gehört.|sagen, wem etwas gehört.
Relativpronomen und dieser, diese, dieses richtig zu verwenden.|Relativpronomen und dieser, diese, dieses richtig verwenden.
vier Arten von Pronomen zu unterscheiden.|vier Arten von Pronomen unterscheiden.`,
    ad: `Adjektive zu steigern.|Adjektive steigern.
Adjektive mit besonderer Steigerung zu steigern.|Adjektive mit besonderer Steigerung steigern.
beim Vergleichen als und wie richtig zu verwenden.|beim Vergleichen als und wie richtig verwenden.
Adjektive mit der richtigen Endung zu schreiben.|Adjektive mit der richtigen Endung schreiben.`,
    pd: `passende Präpositionen zu finden.|passende Präpositionen finden.
nach wo und wohin den richtigen Artikel zu setzen.|nach wo und wohin den richtigen Artikel setzen.
nach Präpositionen den richtigen Fall zu verwenden.|nach Präpositionen den richtigen Fall verwenden.
Verben mit der richtigen Präposition zu verwenden.|Verben mit der richtigen Präposition verwenden.`,
    kv: `Sätze mit passenden Konjunktionen zu verbinden.|Sätze mit passenden Konjunktionen verbinden.
passende Adverbien zu finden.|passende Adverbien finden.
Adverbien nach ihrer Bedeutung zu ordnen.|Adverbien nach ihrer Bedeutung ordnen.
weil, denn, deshalb, obwohl und trotzdem richtig zu verwenden.|weil, denn, deshalb, obwohl und trotzdem richtig verwenden.`,
    se: `drei Satzarten zu unterscheiden.|drei Satzarten unterscheiden.
zwei Arten von Fragen zu unterscheiden.|zwei Arten von Fragen unterscheiden.
die Stelle des Verbs im Satz zu finden.|die Stelle des Verbs im Satz finden.
aus Aussagen Fragen und Aufforderungen zu machen.|aus Aussagen Fragen und Aufforderungen machen.`,
    sj: `Satzglieder mit der Umstellprobe zu finden.|Satzglieder mit der Umstellprobe finden.
das Subjekt in einem Satz zu finden.|das Subjekt in einem Satz finden.
das Prädikat in einem Satz zu finden.|das Prädikat in einem Satz finden.
beide Teile eines Prädikats zu finden.|beide Teile eines Prädikats finden.
Sätze richtig umzustellen.|Sätze richtig umstellen.`,
    ob: `nach Objekten zu fragen.|nach Objekten fragen.
Dativobjekt und Akkusativobjekt zu unterscheiden.|Dativobjekt und Akkusativobjekt unterscheiden.
Objekte im Satz zu finden.|Objekte im Satz finden.
nach Objekten mit Präposition zu fragen.|nach Objekten mit Präposition fragen.`,
    av: `nach adverbialen Bestimmungen zu fragen.|nach adverbialen Bestimmungen fragen.
vier Arten von adverbialen Bestimmungen zu unterscheiden.|vier Arten von adverbialen Bestimmungen unterscheiden.
adverbiale Bestimmungen im Satz zu finden.|adverbiale Bestimmungen im Satz finden.
Objekte und adverbiale Bestimmungen zu unterscheiden.|Objekte und adverbiale Bestimmungen unterscheiden.`,
    aj: `zu einem Attribut das passende Nomen zu finden.|zu einem Attribut das passende Nomen finden.
vier Arten von Attributen zu unterscheiden.|vier Arten von Attributen unterscheiden.
Attribute von Satzgliedern zu unterscheiden.|Attribute von Satzgliedern unterscheiden.
zwei Sätze mit einem Attribut zu verbinden.|zwei Sätze mit einem Attribut verbinden.`,
    hs: `Hauptsätze und Nebensätze zu unterscheiden.|Hauptsätze und Nebensätze unterscheiden.
Nebensätze richtig zu bauen.|Nebensätze richtig bauen.
Sätze mit dem Nebensatz vorn zu bauen.|Sätze mit dem Nebensatz vorn bauen.
Satzreihe und Satzgefüge zu unterscheiden.|Satzreihe und Satzgefüge unterscheiden.`,
    ap: `Aktiv und Passiv zu unterscheiden.|Aktiv und Passiv unterscheiden.
das Passiv im Präsens zu bilden.|das Passiv im Präsens bilden.
das Passiv in der Vergangenheit zu bilden.|das Passiv in der Vergangenheit bilden.
Sätze vom Aktiv ins Passiv zu setzen.|Sätze vom Aktiv ins Passiv setzen.
Passiv und Futur zu unterscheiden.|Passiv und Futur unterscheiden.`,
    ih: `den Konjunktiv 1 in der indirekten Rede zu verwenden.|den Konjunktiv 1 in der indirekten Rede verwenden.
den Konjunktiv 1 zu bilden.|den Konjunktiv 1 bilden.
direkte Rede in indirekte Rede umzuwandeln.|direkte Rede in indirekte Rede umwandeln.
Fragen und Aufforderungen wiederzugeben.|Fragen und Aufforderungen wiedergeben.
zu wissen, wann du den Konjunktiv 2 als Ersatz brauchst.|den Konjunktiv 2 als Ersatz verwenden.`,
    ky: `Wirkliches und Vorgestelltes zu unterscheiden.|Wirkliches und Vorgestelltes unterscheiden.
den Konjunktiv 2 zu bilden.|den Konjunktiv 2 bilden.
die Form mit „würde“ zu bilden.|die Form mit „würde“ bilden.
Wenn-Sätze mit dem Konjunktiv 2 zu bilden.|Wenn-Sätze mit dem Konjunktiv 2 bilden.
höflich um etwas zu bitten.|höflich um etwas bitten.`,
    bf: `die Befehlsform für „du“ zu bilden.|die Befehlsform für „du“ bilden.
die Befehlsform für „du“, „ihr“ und „Sie“ zu unterscheiden.|die Befehlsform für „du“, „ihr“ und „Sie“ unterscheiden.
das passende Modalverb zu finden.|das passende Modalverb finden.
Modalverben in der richtigen Form zu schreiben.|Modalverben in der richtigen Form schreiben.`,
    ws: `verwandte Wörter an ihrem Stamm zu erkennen.|verwandte Wörter an ihrem Stamm erkennen.
Wörter in ihre Bausteine zu zerlegen.|Wörter in ihre Bausteine zerlegen.
Vorsilben richtig einzusetzen.|Vorsilben richtig einsetzen.
mit Nachsilben neue Wörter zu bilden.|mit Nachsilben neue Wörter bilden.`,
    sy: `Wörter mit ähnlicher Bedeutung zu finden.|Wörter mit ähnlicher Bedeutung finden.
Gegenteile zu finden.|Gegenteile finden.
Gegenteile mit Wortbausteinen zu bilden.|Gegenteile mit Wortbausteinen bilden.
treffende Verben auszuwählen.|treffende Verben auswählen.
Oberbegriffe zu finden.|Oberbegriffe finden.
Wörter mit zwei Bedeutungen zu finden.|Wörter mit zwei Bedeutungen finden.`,
    rw: `Redewendungen zu verstehen.|Redewendungen verstehen.
Redewendungen richtig zu verwenden.|Redewendungen richtig verwenden.
bekannte Sprichwörter zu ergänzen.|bekannte Sprichwörter ergänzen.
Sprichwörter zu erklären.|Sprichwörter erklären.
Redewendungen und Sprichwörter zu unterscheiden.|Redewendungen und Sprichwörter unterscheiden.`,
    dj: `Standardsprache, Dialekt und Jugendsprache zu unterscheiden.|Standardsprache, Dialekt und Jugendsprache unterscheiden.
Wörter aus verschiedenen Dialekten zu verstehen.|Wörter aus verschiedenen Dialekten verstehen.
Umgangssprache in Standardsprache umzuwandeln.|Umgangssprache in Standardsprache umwandeln.
passend zur Situation zu sprechen und zu schreiben.|passend zur Situation sprechen und schreiben.`,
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
    ei: `, mit am, is oder are und -ing zu sagen, was gerade passiert.|beschreiben, was jemand in diesem Moment tut.
, wie man Verben mit -ing richtig schreibt.|Formen wie writing und swimming ohne Fehler schreiben.
, Sätze mit isn’t und aren’t zu verneinen.|sagen, was gerade nicht passiert.
, zu fragen, was jemand gerade tut.|Fragen wie „What are you doing?“ stellen und kurz antworten.
, simple present und present progressive zu unterscheiden.|entscheiden, ob etwas immer wieder oder gerade jetzt passiert.`,
    ew: `, mit was oder were und -ing zu sagen, was gerade im Gange war.|erzählen, was du gestern um acht gemacht hast.
, das past progressive zu verneinen und Fragen zu stellen.|jemanden fragen, was er gerade gemacht hat.
when und while in Geschichten.|erzählen, was passierte, während etwas anderes schon lief.`,
    er: `, Sätze mit have und has zu bilden.|sagen, was du schon gemacht hast.
die dritte Form wichtiger Verben.|Formen wie seen, gone und written erkennen und schreiben.
, das present perfect zu verneinen und Fragen zu stellen.|sagen, was noch nicht fertig ist, und danach fragen.
ever, never, just, already und yet.|erzählen, was du schon einmal oder noch nie gemacht hast.
since und for.|sagen, seit wann oder wie lange etwas schon so ist.
, simple past und present perfect zu unterscheiden.|entscheiden, welche Zeit passt, wenn etwas schon passiert ist.`,
    eq: `, mit had und der dritten Form zu sagen, was noch früher war.|Sätze wie „She had eaten“ bilden.
, das past perfect zu verneinen und Fragen zu stellen.|fragen, was vorher schon passiert war.
, in einer Geschichte die richtige Reihenfolge zu zeigen.|sagen, was zuerst war und was danach kam.`,
    eu: `, mit going to über Pläne zu sprechen.|erzählen, was du morgen oder am Wochenende vorhast.
, Sätze mit going to zu verneinen und Fragen zu stellen.|nach Plänen fragen und sagen, was du nicht vorhast.
will und won’t.|sagen, was du vermutest, und spontan Hilfe anbieten.
, will und going to zu unterscheiden.|entscheiden, ob etwas geplant oder nur vermutet ist.`,
    na: `, den Plural mit -s, -es und -ies zu bilden.|Wörter im Plural richtig schreiben.
Wörter mit einem besonderen Plural.|Formen wie children, feet und knives erkennen und schreiben.
, wann a und wann an steht.|hören, welcher Artikel passt.
, wann du einen Artikel brauchst.|the, a oder keinen Artikel richtig einsetzen.
, mit ’s und of zu sagen, wem etwas gehört.|sagen, wem etwas gehört und wovon du wie viel möchtest.`,
    pn: `, Nomen durch he, she, it, we oder they zu ersetzen.|über Personen und Dinge sprechen, ohne sie ständig zu nennen.
me, him, her, us und them.|sagen, wem du hilfst oder wen du magst.
my, your, his, her und mine, yours, hers.|sagen, wem etwas gehört.
this, that, these und those.|auf Dinge zeigen, die nah oder weiter weg sind.
myself, himself, themselves und each other.|sagen, ob jemand etwas mit sich selbst oder gegenseitig tut.`,
    mg: `, zählbare und nicht zählbare Wörter zu unterscheiden.|erkennen, welche Wörter einen Plural haben.
much, many und a lot of.|nach Mengen fragen und sagen, wie viel du hast.
some und any.|sagen, was da ist und was fehlt, und höflich etwas anbieten.
a little und a few.|sagen, dass du nur wenig von etwas hast.
Wörter wie somebody, anything und nothing.|über Personen, Dinge und Orte sprechen, die du nicht genau kennst.
one und ones.|beim Auswählen sagen, welches Ding du meinst.`,
    sv: `, kurze Adjektive mit -er und -est zu steigern.|sagen, was größer, älter oder am größten ist.
, lange Adjektive mit more und most zu steigern.|Dinge wie Filme, Handys und Sportarten vergleichen.
die Formen von good, bad, much und little.|sagen, was besser, schlechter oder am besten ist.
, mit than und as … as zu vergleichen.|sagen, ob zwei Personen gleich groß oder gleich alt sind.
, Adjektive und Adverbien zu unterscheiden.|sagen, wie etwas ist und wie jemand etwas tut.`,
    pp: `, mit in, on, under und at zu sagen, wo etwas ist.|beschreiben, wo du Dinge und Personen findest.
behind, between und in front of.|genau beschreiben, wo etwas liegt.
Wörter wie into, through, across und past.|einen Weg beschreiben.
at, on und in bei Zeitangaben.|sagen, um wie viel Uhr, an welchem Tag oder in welchem Monat etwas ist.
before, after, until und during.|sagen, was vorher, nachher oder gleichzeitig passiert.
Wörter, zu denen immer dieselbe Präposition gehört.|Ausdrücke wie „listen to“ und „good at“ richtig benutzen.`,
    ke: `, auf Begrüßungen und Wünsche zu antworten.|ein Gespräch beginnen und beenden.
, jemanden nach Name, Alter und Hobbys zu fragen.|jemanden kennenlernen und über dich erzählen.
höfliche Sätze für viele Situationen.|freundlich bitten, danken und dich entschuldigen.`,
    ek: `Sätze für das Einkaufen.|in einem Laden sagen, was du suchst.
englische Preise zu verstehen.|erkennen, wie viel etwas kostet.
, im Restaurant zu bestellen und zu bezahlen.|etwas bestellen und nach der Rechnung fragen.`,
    wb: `Wörter für die Wegbeschreibung.|verstehen, wohin du gehen sollst.
, einem Weg auf dem Stadtplan zu folgen.|einen Weg auf der Karte finden und beschreiben.
, jemanden nach dem Weg zu fragen.|dich in einer fremden Stadt zurechtfinden.`,
    tf: `Sätze für das Telefonieren.|jemanden anrufen und eine Nachricht hinterlassen.
, was du bei einem Notruf auf Englisch sagst.|im Notfall Hilfe holen.
, beim Arzt zu sagen, was dir fehlt.|beschreiben, wo es wehtut.`,
    vb: `, etwas vorzuschlagen und darauf zu antworten.|dich mit Freunden verabreden.
, eine Uhrzeit auf Englisch zu nennen.|sagen, wann ihr euch trefft.
, in welcher Reihenfolge eine Verabredung abläuft.|ein ganzes Gespräch führen.`,
    em: `passende Anreden und Grüße.|eine E-Mail richtig beginnen und beenden.
, lockere und förmliche Sätze zu unterscheiden.|den richtigen Ton treffen.
den Aufbau einer E-Mail und nützliche Sätze.|eine ganze E-Mail schreiben.`,
    bb: `, zu sagen, wo etwas auf einem Bild ist.|beschreiben, wo du etwas siehst.
, zu sagen, was auf einem Bild gerade passiert.|beschreiben, was Personen tun.
, zu sagen, wie jemand wirkt und was sein könnte.|deinen Eindruck von einem Bild beschreiben.`,
    be: `die Fragen, die ein Bericht beantwortet.|wichtige Informationen erkennen.
den Aufbau und die Zeitform eines Berichts.|einen kurzen Bericht schreiben.`,
    bg: `die Teile eines englischen Lebenslaufs.|deine Angaben richtig einordnen.
Sätze und Aufbau eines Anschreibens.|dich auf Englisch um eine Stelle bewerben.
, Fragen im Vorstellungsgespräch zu beantworten.|dich gut vorstellen.`,
    mk: `Sätze, mit denen du deine Meinung sagst.|zustimmen und widersprechen.
Argumente zu erkennen und zu ordnen.|einen kurzen Kommentar schreiben.`,
    zu: `, Wichtiges und Unwichtiges zu unterscheiden.|den Kern eines Textes erkennen.
den Anfang und die Zeitform einer Zusammenfassung.|eine kurze Zusammenfassung schreiben.`,
    sk: `, englische Schilder zu verstehen.|dich unterwegs in England zurechtfinden.
, in kurzen Nachrichten das Wichtige zu finden.|englische Nachrichten schnell verstehen.
, in Anzeigen gezielt nach Angaben zu suchen.|Preise, Zeiten und Orte finden.`,
    tx: `, eine kurze Geschichte zu verstehen.|Fragen zu einer Geschichte beantworten.
, Angaben in einem Sachtext zu finden.|einem kurzen Sachtext Informationen entnehmen.
, aus einer Geschichte etwas zu erschließen.|verstehen, wie sich jemand fühlt und warum.
, Gründe und Folgen in einem Sachtext zu finden.|erklären, warum etwas so ist.`,
    lt: `, bei einer langen Geschichte den Überblick zu behalten.|eine ganze Seite auf Englisch lesen.
, einen Text zu überfliegen und gezielt zu suchen.|in langen Texten schnell etwas finden.
, Aussagen mit einem Text zu vergleichen.|erkennen, was ein Text wirklich sagt.`,
    du: `, wichtige Angaben in einer Durchsage zu hören.|Durchsagen auf Englisch verstehen.
, Nachrichten auf der Mailbox zu verstehen.|wissen, wer angerufen hat und was du tun sollst.`,
    hg: `, ein kurzes Gespräch zu verstehen.|erkennen, wo Personen sind und was sie wollen.
, einem längeren Gespräch zu folgen.|Meinungen und Gründe heraushören.`,
    hb: `, einer längeren Erzählung zu folgen.|verstehen, was jemand erlebt hat.
, in einem Bericht Zahlen, Orte und Gründe zu hören.|einen kurzen Radiobeitrag verstehen.`,
    bz: `Wörter für Bus und Bahn.|sagen, was du unterwegs brauchst.
, eine englische Abfahrtstafel zu lesen.|deinen Zug finden.
Fragen und Antworten für die Fahrt.|eine Fahrkarte kaufen und nach dem Zug fragen.`,
    wf: `das present perfect progressive.|sagen, wie lange etwas schon dauert.
das future progressive.|sagen, was du morgen um diese Zeit gerade tust.
das future perfect.|sagen, was bis zu einem Zeitpunkt fertig ist.
, mit used to über früher zu sprechen.|erzählen, was früher anders war.`,
    pz: `, wann -ing und wann die dritte Form steht.|Personen und Dinge genauer beschreiben.
, Nebensätze mit einem Partizip zu kürzen.|längere Sätze auf Englisch besser verstehen.
, mit have zu sagen, dass jemand etwas für dich macht.|unterscheiden, ob du etwas selbst machst.`,
    sb: `, in welcher Reihenfolge die Wörter im Satz stehen.|englische Sätze richtig aufbauen.
there is und there are.|sagen und fragen, was es irgendwo gibt.
, jemanden aufzufordern und etwas vorzuschlagen.|Anweisungen geben, etwas verbieten und Vorschläge machen.`,
    fg: `, womit eine Frage beginnt.|einfache Fragen stellen.
zusammengesetzte Fragewörter wie how many und how long.|genau nach Menge, Dauer, Entfernung und Besitz fragen.
, mit who nach „wer“ und nach „wen“ zu fragen.|herausfinden, wer etwas getan hat und wen es betrifft.
, in welcher Reihenfolge die Wörter in einer Frage stehen.|längere Fragen mit Fragewort bilden.
, „nicht wahr?“ an einen Satz anzuhängen.|dir etwas bestätigen lassen.`,
    mv: `can und can’t.|sagen, was jemand kann und was nicht.
den Unterschied zwischen must, mustn’t und needn’t.|sagen, was Pflicht ist, was verboten ist und was nicht nötig ist.
should und shouldn’t.|jemandem einen Rat geben.
, mit might, must und can’t etwas zu vermuten.|sagen, wie sicher du dir bist.
have to, has to und ihre Verneinung.|über Pflichten zu Hause und in der Schule sprechen.
, in der Vergangenheit und in der Zukunft „können“, „müssen“ und „dürfen“ zu sagen.|erzählen, was du früher konntest und was du später darfst.`,
    bw: `and, but und or.|Wörter und kurze Sätze verbinden.
because und so.|begründen, warum etwas passiert.
although.|sagen, dass etwas trotzdem passiert.
Bindewörter für die Zeit.|erzählen, was gleichzeitig oder nacheinander passiert.
Wörter, die Sätze in einem Text verbinden.|einen Text schreiben, der gut zusammenhängt.`,
    ic: `if-Sätze über Dinge, die wirklich passieren können.|sagen, was du tust, wenn etwas passiert.
if-Sätze über Dinge, die du dir nur vorstellst.|sagen, was du tun würdest.
if-Sätze über Dinge, die vorbei sind.|sagen, was anders gekommen wäre.
, die drei Arten von if-Sätzen zu unterscheiden.|erkennen, ob etwas noch möglich, nur vorgestellt oder vorbei ist.`,
    rl: `who und which.|Personen und Dinge genauer beschreiben.
whose und where.|sagen, wem etwas gehört und wo etwas passiert.
, aus zwei kurzen Sätzen einen mit who oder which zu machen.|flüssigere Sätze schreiben.
, wann who, which und that wegfallen dürfen.|kurze Relativsätze verstehen und selbst bilden.`,
    ir: `, mit says weiterzuerzählen, was jemand sagt.|wiedergeben, was jemand gerade sagt.
, wie sich die Zeit nach said ändert.|erzählen, was jemand gesagt hat.
, Zeit- und Ortsangaben in der indirekten Rede zu ändern.|richtig erzählen, wann und wo etwas war.
den Unterschied zwischen say und tell.|said und told richtig benutzen.
, Fragen in der indirekten Rede wiederzugeben.|erzählen, was jemand gefragt hat.
, Bitten und Befehle weiterzuerzählen.|erzählen, was jemand von dir wollte.`,
    pa: `das Passiv in der Gegenwart.|sagen, was mit einer Sache gemacht wird.
das Passiv in der Vergangenheit.|sagen, was mit einer Sache gemacht wurde.
, Aktiv und Passiv zu unterscheiden und umzuformen.|Sätze vom Aktiv ins Passiv setzen.
das Passiv nach can, must, will und should.|sagen, was gemacht werden muss oder kann.`,
    gi: `Verben, nach denen -ing steht.|sagen, was du gern tust oder vermisst.
Verben, nach denen to steht.|über Wünsche und Pläne sprechen.
, welche Verbform nach einer Präposition steht.|sagen, was du gut kannst und was dich interessiert.
, ein Verb mit -ing wie ein Nomen zu benutzen.|sagen, was Spaß macht oder schwierig ist.
, wie du sagst, dass jemand etwas tun soll.|jemanden um etwas bitten und Erwartungen ausdrücken.`,
  };
  const teile = z => { const [a, b] = z.trim().split('|'); return ['Hier übst du' + (a[0] === ',' ? '' : ' ') + a, 'Danach kannst du ' + b]; };
  window.BT_ZIELE = {
    Z, thema: id => teile(Z[id]), einheit: (id, E) => E.nr < BT_THEMEN[id].EINHEITEN.length - 1 ? teile(Z[id].split('\n')[E.nr]) : ['Hier kommen Aufgaben aus allen Unterthemen, bunt gemischt.', 'Danach kannst du selbst erkennen, was bei welcher Aufgabe gefragt ist.'],
    schreiben: ['Hier liest du eine kurze Geschichte und schreibst selbst eine Inhaltsangabe dazu.', 'Danach kannst du eine ganze Inhaltsangabe schreiben und deinen Text als PDF teilen.'],
    checkIn: ['Du bekommst Aufgaben aus allen Unterthemen.', 'Danach weißt du, was du schon kannst und was du noch üben solltest.'] };
})();
