// Kurzer grauer Beisatz unter jedem Menüpunkt (nur die Fächerwahl hat keinen). Höchstens 32 Zeichen, damit er am iPhone in eine Zeile passt.
// THEMA: Themen nach Kürzel; TEIL: Unterthemen, je Zeile eines, Reihenfolge wie in einheiten.js; TEXT: alles andere nach dem Namen im Menü
(() => {
  const THEMA = {
    pm: 'Kopfrechnen bis 1000', md: 'Einmaleins und größere Zahlen', sa: 'Untereinander rechnen', sm: 'Untereinander rechnen', rr: 'Was wird zuerst gerechnet?',
    sw: 'Zahlen bis zur Million verstehen', tv: 'Teilbarkeit und Primzahlen', gz: 'Rechnen unter null', po: 'Zahlen wie 5² und √25', sg: 'Texte verstehen und lösen', ha: 'Klasse 9, alle Themen', ra: 'Klasse 10, alle Themen', zs: 'Römisch, dual und magisch',
    br: 'Ablesen, erweitern und kürzen', rb: 'Plus, minus, mal und geteilt', dz: 'Zahlen wie 0,5 und 2,75',
    ge: 'Preise und Wechselgeld', gr: 'Längen, Zeit, Gewicht', zt: 'Uhr, Dauer und Fahrplan',
    pr: 'Rechnen mit Prozent', zi: 'Geld sparen und leihen', zo: 'Mengen und Preise',
    te: 'Rechnen mit Buchstaben', gl: 'Die gesuchte Zahl x finden', ls: 'Zwei Zahlen gleichzeitig finden',
    lf: 'Geraden berechnen', qf: 'Parabeln und x²', wa: 'Wie schnell etwas mehr wird',
    uf: 'Rand und Größe von Figuren', ab: 'Abbildungen und Symmetrie', ks: 'Lineal, Zirkel und Geodreieck', gm: 'Grundlagen der Geometrie', dv: 'Winkel, Flächen und Formeln', ko: 'Volumen und Oberfläche', py: 'Seiten im rechtwinkligen Dreieck', ah: 'Vergrößern und verkleinern', tg: 'Seiten und Winkel im Dreieck',
    da: 'Ablesen und auswerten', wk: 'Würfel, Glücksrad und Chancen', bd: 'Boxplot, Tabellen und Formeln',
    gk: 'Was schreibt man groß?', ia: 'Texte kurz zusammenfassen', st: 'Tricks für schwere Texte', zf: 'Von Präsens bis Futur', rs: 'Schwierige Wörter schreiben', sz: 'Punkt, Frage oder Ausruf?', wr: 'Tom sagt: „…“', ka: 'Brot, Käse und Milch', kn: '…, weil es regnet', kj: 'Der Hund, der bellt, …', dd: 'Die Probe mit „dieses“', fw: 'Theater, Team, Information', gg: 'Rad fahren, aufstehen', sn: 'Gar-ten, nachschlagen', wo: 'Nomen, Verb, Adjektiv …', no: 'der Löffel, die Gabel', vf: 'Wer? Wessen? Wem? Wen?', pj: 'er, mein, dieser', ad: 'schnell, schneller, am …', pd: 'auf, unter, mit, für', kv: 'weil, aber, heute, dort', se: 'Aussage, Frage, Aufforderung', sj: 'Wer oder was tut etwas?', ob: 'Wem? Wen oder was?', av: 'Wann? Wo? Wie? Warum?', aj: 'der alte Baum am See', hs: 'Ich lese, weil es regnet.', ap: 'Das Brot wird geschnitten.', ih: 'Er sagt, er sei krank.', ky: 'ich wäre, ich hätte', bf: 'Nimm! Lies! Ich muss.', ws: 'fahren, Fahrer, Abfahrt', sy: 'hell, dunkel, strahlend', rw: 'die Daumen drücken', dj: 'Gude! Hallo! Was geht?',
    ep: 'I play, she plays', ev: 'I played, she went', ei: 'I am playing', ew: 'I was playing', er: 'I have played', eq: 'I had played', eu: 'I will play, I’m going to play', na: 'Plural, a, an und the', pn: 'he, him, his', mg: 'much, many, some und any', sv: 'big, bigger, the biggest', pp: 'in, on, at und mehr', ke: 'Hello, my name is …', ek: 'How much is it?', wb: 'Turn left at the lights', tf: 'Can I speak to Tom?', vb: 'Shall we go to the cinema?', em: 'Dear Tom, … Love, Mia', bb: 'In the picture I can see …', be: 'Who, what, when, where?', bg: 'I would like to apply …', mk: 'In my opinion …', zu: 'The text is about …', sk: 'No entry, staff only', tx: 'Geschichten und Sachtexte', lt: 'Lesen wie in der Prüfung', du: 'Bahnhof, Laden, Mailbox', hg: 'Im Café, im Laden, am Telefon', hb: 'Erlebnisse und Radiobeiträge', bz: 'Single or return?', wf: 'used to, will have done', pz: 'walking, stolen, having done', sb: 'Wer, was, wo, wann', fg: 'Do you, how many, who?', mv: 'can, must, should', bw: 'and, because, although', ic: 'If it rains, …', rl: 'who, which, whose', ir: 'He said that …', pa: 'is made, was built', gi: 'I enjoy reading, I want to go',
  };
  const TEIL = {
    ab: `Wie im Spiegel
Nach rechts und nach oben
Zum Beispiel um 90 Grad
Gedreht und doch gleich
Fliesen ohne Lücken`,
    ks: `Zentimeter und Millimeter
Mit dem Geodreieck
Mit dem Zirkel
SSS, SWS und WSW
Rechte Winkel im Halbkreis
Körper räumlich zeichnen
Mit Zirkel und Geodreieck`,
    zs: `Schau auf die letzte Ziffer
Zum Beispiel XIV = 14
Zum Beispiel 101 = 5
Zum Beispiel 1/3 = 0,333 …
Zum Beispiel √2 und π
Jede Reihe hat dieselbe Summe`,
    bd: `Fragen stellen und auswerten
Säulen, Linien und Kreise
Verteilung auf einen Blick
Zwei Merkmale, vier Felder
Formeln wie =A2*B2`,
    sg: `Plus, minus, mal oder geteilt?
Was brauchst du, was fehlt?
Eins mehr oder Rest weg?
Für vier statt für zwei
Zusammen geht es schneller
Wie viele Autos sind im Stau?
Rätsel mit Köpfchen`,
    ha: `Zahlen sicher im Kopf
Zusammenfassen und lösen
Rabatt, Preise und Dreisatz
Umrechnen und ablesen
Winkel, Umfang und Fläche
Würfel, Quader und Zylinder
a² + b² = c²
Würfel, Kugeln, Baumdiagramm
Mit Zirkel und Geodreieck`,
    ra: `Zahlen sicher im Kopf
Grundwert und Zinseszins
Eine oder zwei Unbekannte
p-q-Formel und Parabeln
Steigung und Gleichung
Pythagoras, Sinus und mehr
Zylinder, Pyramide und Kugel
Median und Pfadregel
Faktor und Halbwertszeit
Mit Zirkel und Geodreieck`,
    pm: `Zum Beispiel 4 + 5
Zum Beispiel 8 + 7
Zum Beispiel 40 + 30
Zum Beispiel 47 + 28
Zum Beispiel 300 + 450
Zum Beispiel 365 + 48`,
    md: `Aus 4 + 4 + 4 wird 3 · 4
Reihen mit 2, 5 und 10
Reihen mit 6, 7, 8 und 9
Zum Beispiel 42 : 6
Zum Beispiel 6 · 40
Zum Beispiel 240 : 6
Tricks mit 5, 9 und 11`,
    sw: `Zehner, Einer und Vergleiche
Einer, Zehner, Hunderter
Was kommt davor und danach?
Zahlen genau ablesen
Zum Beispiel 23 H = 230 Z
Zum Beispiel 47 auf 50
Zum Beispiel 3, 7, 11, 15`,
    ge: `Zum Beispiel 4,35 € = 435 ct
Was kostet der Einkauf?
Was bekommst du zurück?`,
    dz: `Was steht hinter dem Komma?
Ist 0,7 mehr als 0,65?
Auf Ganze und Zehntel
Zum Beispiel 2,6 + 0,8
Das Komma verschieben
Zum Beispiel 0,3 · 4`,
    br: `Zähler und Nenner verstehen
Wie viel sind 3/4 von 20?
Zum Beispiel 1/2 = 2/4
Zum Beispiel 6/8 = 3/4
Welcher Bruch ist größer?
Zum Beispiel 1 1/2 = 3/2`,
    rr: `Summe, Produkt und mehr
Zum Beispiel 5 · (3 + 4)
Zum Beispiel 4 + 3 · 5
Erst suchen, dann rechnen
Zum Beispiel 7 · 20 + 7 · 3
Selbst prüfen, ob es stimmt`,
    gz: `Zahlen unter null
Punkte wie (−2 | 3) finden
Zum Beispiel 3 − 8
Minus mal minus gibt plus
Längere Rechnungen lösen`,
    zo: `Graphen und Tabellen prüfen
4 kg, dann 1 kg, dann 7 kg
Je mehr, desto weniger
Welches Angebot ist besser?
Karten lesen und mischen
Weg, Zeit und km/h`,
    te: `Zum Beispiel x = 5
Aus Worten wird ein Term
Zum Beispiel 3x + 5x = 8x
Zum Beispiel 3(x + 4)
Zum Beispiel 6x + 9
Zum Beispiel (x + 3)²
Brüche, in denen x steht`,
    gl: `Zum Beispiel x + 5 = 12
Zum Beispiel 3x + 4 = 19
Zum Beispiel 5x + 2 = 3x + 10
Zum Beispiel 2(x + 3) = 14
Ich denke mir eine Zahl
Zum Beispiel 2x < 9
Zum Beispiel x/4 = 3`,
    wk: `Würfel, Glücksrad und Kugeln
Wie viele Outfits gibt es?
Treffer in Prozent
Was, wenn es nicht passiert?
Zwei Versuche nacheinander`,
    zi: `Wie viel Zinsen gibt es?
Von den Zinsen zurückrechnen
Wenn es kein ganzes Jahr ist
Zinsen auf die Zinsen
Was kostet geliehenes Geld?`,
    ls: `Stimmen x und y?
Wo treffen sich die Geraden?
Aus zwei Gleichungen wird eine
Das Additionsverfahren
Einkaufen, Tarife und Rätsel`,
    lf: `Zu jedem x genau ein y
Zum Beispiel y = 2x + 3
Geraden lesen
Wo schneidet die Gerade?
Aus zwei Punkten zur Gleichung
Taxi, Tarife und Steigungen`,
    qf: `Zum Beispiel x² = 9
Zum Beispiel x(x − 5) = 0
In kleinen Schritten rechnen
Form, Werte und Nullstellen
Der höchste oder tiefste Punkt`,
    wa: `Plus 3 oder mal 3?
5 % mehr heißt mal 1,05
Mehrere Jahre berechnen
Immer doppelt oder halb
Wie viel war es am Anfang?
Zum Beispiel y = 3 · 2ˣ
2 hoch wie viel ist 8?`,
    py: `a² + b² = c²
Die Hypotenuse ist gesucht
Eine Kathete ist gesucht
Mit drei Seiten prüfen
Leitern, Dächer, Pyramiden
Rechnen mit p, q und h`,
    ah: `Alle Seiten mal Faktor k
Gleiche Form, andere Größe
Mit Schatten Höhen berechnen
Punkte im Koordinatensystem
Mal k² und mal k³`,
    tg: `Gegenkathete und Ankathete
Zum Beispiel sin 30° = 0,5
Türme, Rampen und Leitern
Aus zwei Seiten ein Winkel
Ohne rechten Winkel
Sinus und Kosinus am Kreis
Wellen lesen`,
    gr: `Millimeter bis Kilometer
Sekunden bis Tage
Gramm, Kilogramm und Tonnen
Getränke abmessen
Halbe, Viertel und der Rest`,
    zt: `Stunden und Minuten
Zeiten umrechnen
Wie spät ist es dann?
Wie lange dauert das?
Tage planen und Busse finden
Tage, Wochen und Monate`,
    sa: `Plus mit und ohne Übertrag
Drei Zahlen auf einmal
Minus mit und ohne Übertrag
Wenn oben eine Null steht
Rechnungen rückwärts lösen
Ergebnisse schätzen und prüfen`,
    sm: `Zum Beispiel 234 · 6
Zum Beispiel 47 · 23
Zum Beispiel 84 : 3
Wenn etwas übrig bleibt
Mal oder geteilt?`,
    rb: `Zum Beispiel 1/5 + 2/5
Rechnen mit 1 1/2 und 2 3/4
Zuerst gleichnamig machen
Zähler mal Zähler
Mit dem Kehrwert rechnen`,
    tv: `Die Reihen einer Zahl
Was passt ohne Rest hinein?
Mit einem Blick erkennen
Zahlen wie 2, 3, 5 und 7
Das kgV von zwei Zahlen
Der ggT von zwei Zahlen`,
    uf: `Einmal außen herum
Vom Umfang zur Seite
Wie viel passt hinein?
Von der Fläche zur Seite
Von cm² bis Hektar
Was ist gefragt?`,
    gm: `Parallel, senkrecht und mehr
Spiegeln und Punkte ablesen
Wie groß ist der Winkel?
Auf 90 und 180 Grad ergänzen
Würfel, Kegel, Pyramide
Wie viel passt hinein?`,
    pr: `50 % = 1/2 = 0,5
Zum Beispiel 25 % und 50 %
Wie viel sind 20 % von 50 €?
Wie viel Prozent sind 10 von 50?
Wie groß ist das Ganze?
Was kostet es wirklich?
Teile von tausend`,
    dv: `Fehlende Winkel ausrechnen
Zum Beispiel die Raute
Mitten, Höhen und Tangente
Mit der passenden Formel
In einfache Teile zerlegen
Rechnen mit der Zahl Pi
Ausschnitte und Ringe`,
    ko: `Liter, cm³ und m³
Aufklappen und herumgehen
Schachteln berechnen
Zum Beispiel eine Dose
Spitze und runde Körper
In Teile zerlegen
Körper ohne Spitze
Was schwimmt, was sinkt?`,
    da: `Informationen herauslesen
Werte in einer Liste finden
Den Durchschnitt berechnen
Wie oft kommt etwas vor?
Wie stark schwanken Werte?
Täuscht das Diagramm?`,
    po: `Zum Beispiel 2³ = 8
Hochzahlen geschickt nutzen
Sehr große und kleine Zahlen
Zum Beispiel √49 = 7
Wurzeln umformen und nutzen`,
    gk: `Achte auf die Begleiter
Groß oder klein?
Beim Laufen, etwas Schönes
Sie, heute Abend, zu zweit
Personen, Straßen und Orte
Ausnahmen, die man sich merkt`,
    ia: `Drei Teile, feste Folge
Titel, Autor und Thema
Was kannst du weglassen?
Gegenwart, ohne Meinung
Nicht abschreiben
Text beenden und verbessern`,
    st: `Worum könnte es gehen?
Was bedeutet das Wort?
Wer, was, wo, warum?
Das Wichtigste in einem Satz`,
    zf: `Gegenwart: ich spiele
Vergangenheit: ich spielte
Ich habe gespielt
Vorher: ich hatte gespielt
Zukunft: ich werde spielen
Welche Zeit ist das?`,
    rs: `Kommen, Decke, Katze
Liebe, Tiger, fahren
Reise, Kuss, Straße
Bälle, Bäume, Freunde
Das Wort verlängern
Vogel, Fenster, endlich`,
    sz: `Was steht am Ende?
Ich frage mich, …`,
    wr: `Rede und Begleitsatz
Tom sagt: „…“
„…“, sagt Tom.
„…“, sagt Tom, „…“`,
    ka: `Brot, Käse und Milch
Mia, kommst du mit?
Aufzählung, Anrede, Ausruf`,
    kn: `weil, dass, wenn, ob
…, weil es regnet
Wenn es regnet, …
klein, aber stark`,
    kj: `der Hund, der bellt
Tom, mein Bruder, …
…, um zu gewinnen
Kommas begründen`,
    dd: `dieses oder welches?
Ich glaube, dass …
Dass du kommst, …
Artikel, Pronomen, Bindewort`,
    fw: `Dialog, Distanz, aktuell
Theater, Physik, Rhythmus
Information, Maschine
Team, Computer, Jeans`,
    gg: `der Fußballplatz
aufstehen, anrufen
Getrennte Verben
gar nicht, irgendetwas
E-Mail, 16-jährig`,
    sn: `Gar-ten, Som-mer
Zu-cker, Fens-ter
Hand, Haus, Hund
ging: unter gehen`,
    wo: `der Hund, schlafen, alt
der, ich, auf
und, weil, heute, dort
Wo steht das Verb?
auf bleibt immer auf`,
    no: `der Löffel, die Gabel
ein Hund, eine Katze
ein Baum, viele Bäume
die Zeitung, das Mädchen`,
    vf: `Wem helfe ich?
Nominativ, Genitiv, Dativ …
dem Mann oder den Mann?
das Auto meines Vaters`,
    pj: `Der Tisch: Er ist alt.
Ich helfe ihm.
Mia und ihr Hund
der Junge, der singt
Person, Besitz, Zeigen`,
    ad: `schnell, schneller
gut, besser, am besten
größer als, so groß wie
ein kleiner Hund`,
    pd: `auf dem Tisch, um acht Uhr
auf dem Tisch, auf den Tisch
mit dem Bus, für den Vater
warten auf, denken an`,
    kv: `und, aber, weil, wenn
Der Hund ist draußen.
draußen: Wo?
weil es kalt ist`,
    se: `Mia kommt. Kommt Mia?
mit Ja oder mit W-Wort
an erster oder zweiter Stelle
Tom kommt. Kommt Tom?`,
    sj: `Was bleibt zusammen?
Wer oder was bellt?
Was tut das Subjekt?
Mia ruft Oma an.
Heute spielt Mia.`,
    ob: `Wem? Wen oder was?
ihrem Bruder, ein Buch
Wo ist das Dativobjekt?
auf den Bus warten`,
    av: `im Garten: Wo?
vier Arten
Wo steht der Ort?
Worauf? oder Wo?`,
    aj: `der alte Baum
rote, des Hauses, am See
Kann es allein vorn stehen?
Der kleine Hund bellt.`,
    hs: `weil es regnet
weil ich krank bin
Weil ich krank bin, …
zwei Hauptsätze?`,
    ap: `Wer tut etwas?
Das Brot wird geschnitten.
Das Haus wurde gebaut.
vom Koch geschnitten
wird repariert, wird kommen`,
    ih: `Er sagt, er sei krank.
fahren, er fahre
„Ich …“ wird „er …“
ob sie komme, er solle
sie hätten keine Zeit`,
    ky: `Ich bin. Ich wäre gern.
ich war, ich wäre
Ich würde gern kommen.
Wenn ich Zeit hätte, …
Könnten Sie mir helfen?`,
    bf: `Lies! Nimm! Gib!
Komm! Kommt! Kommen Sie!
können, dürfen, müssen
ich kann, du kannst`,
    ws: `fahren, Fahrer, Abfahrt
un-glück-lich
verstehen, bestehen
frei: die Freiheit`,
    sy: `beginnen, anfangen
hell, dunkel
glücklich, unglücklich
„Pst“, flüsterte Mia.
Hammer, Zange: Werkzeuge
Bank: Park oder Geld`,
    rw: `die Nase voll haben
die Daumen drücken
Übung macht den Meister.
ein Rat oder eine Erfahrung
Ist es ein ganzer Satz?`,
    dj: `Hallo! Gude! Was geht?
babbeln, Weck, Moin
Ich habe keine Lust.
Chat oder Bewerbung?`,
    ep: `Ich bin, du bist, sie ist
She plays, he goes
Sätze verneinen
Do you like …? Does she …?
Sagen, was jemand hat
always, never, now`,
    ev: `Ich war, wir waren
play – played
go – went
Sagen, was nicht passiert ist
Did you …? What did …?
Welche Zeit passt?`,
    ei: `She is reading
write – writing
He isn’t sleeping
Are you reading?
Welche Zeit passt?`,
    ew: `I was reading
Was she sleeping?
I was sleeping when …`,
    er: `She has cooked
see – saw – seen
Have you eaten yet?
Jemals, noch nie, schon
Seit wann oder wie lange?
Gestern oder irgendwann?`,
    eq: `She had eaten
Had you eaten?
Zuerst und danach`,
    eu: `I’m going to play
Are you going to play?
It will rain
Geplant oder vermutet?`,
    na: `boxes, babies, toys
child – children
an apple, a uniform
Wann brauchst du the?
Tom’s bag, a cup of tea`,
    pn: `Er, sie, es und sie alle
Ich helfe ihm
my bag – The bag is mine
Hier oder dort drüben?
Sich selbst oder gegenseitig`,
    mg: `eggs oder milk?
Viel und viele
Etwas und ein paar
Ein bisschen und ein paar
Jemand, etwas, nichts
The red one`,
    sv: `Kurze Adjektive steigern
Lange Adjektive steigern
Besser, am besten
Größer als, so groß wie
slow – slowly`,
    pp: `Wo ist es?
Hinter, zwischen, vor
Wohin geht es?
at six, on Monday, in May
Vor, nach und bis
listen to, good at`,
    ke: `Hello! How are you?
Wer bist du? Woher kommst du?
Please, sorry, excuse me`,
    ek: `Suchen, anprobieren, bezahlen
£3.50, £12.99
I’d like the soup, please`,
    wb: `left, right, straight on
Take the first left
How do I get to …?`,
    tf: `This is Mia.
Wo? Was? Wie viele?
My knee hurts`,
    vb: `Shall we …? How about …?
half past three
Tag, Uhrzeit, Ort`,
    em: `Dear …, Love, …
An Freunde, an eine Firma
Aufbau und nützliche Sätze`,
    bb: `at the top, on the left
A boy is reading
He looks tired`,
    be: `Who? What? When? Where?
First … Then … Finally …`,
    bg: `Education, Skills, Interests
I would like to apply …
What are your strengths?`,
    mk: `In my opinion …
On the one hand …`,
    zu: `Was gehört hinein?
The text is about …`,
    sk: `STAFF ONLY, MIND THE GAP
Kurze Nachrichten verstehen
Preis, Zeit und Ort finden`,
    tx: `Wer? Wo? Was passiert?
Tiere, Erfindungen, England
Lesen, was nicht dasteht
Gründe und Folgen finden`,
    lt: `Den Überblick behalten
Überfliegen und suchen
True, false, not in the text`,
    du: `Im Bahnhof, im Laden, im Zoo
Wer ruft an und warum?`,
    hg: `Im Café, im Laden, beim Arzt
Wünsche, Gründe, Pläne`,
    hb: `Erlebnisse von Jugendlichen
Wie im Radio`,
    bz: `ticket, platform, delay
Abfahrt, Ziel, Bahnsteig
Single or return?`,
    wf: `I have been waiting
I will be lying on the beach
By Friday I will have finished
Früher, aber heute nicht mehr`,
    pz: `standing oder stood?
Walking home, she met Tom
I have my hair cut`,
    sb: `Wer, was, wo, wann
Es gibt, da ist
Close the door! Let’s go!`,
    fg: `Do you, are you, have you?
Wie viele, wie lange, wem?
Who called? Who did you call?
When does Tom play?
isn’t it? don’t you?`,
    mv: `Können und nicht können
Müssen, dürfen, nicht müssen
Einen Rat geben
Vielleicht, sicher, unmöglich
Müssen und nicht müssen
could, had to, be allowed to`,
    bw: `Und, aber, oder
Grund und Folge
Obwohl
Als, während, bis, seit
Wörter für deine Texte`,
    ic: `If it rains, we will …
If I had time, I would …
If I had known, …
Möglich, vorgestellt, vorbei`,
    rl: `Der, die, das im Nebensatz
Dessen, deren, wo
Aus zwei Sätzen wird einer
The film I saw`,
    ir: `Tom says that he …
Tom said that he …
Zeit und Ort anpassen
He said, he told me
She asked me if …
She told me to …`,
    pa: `is made, are made
was made, were made
Tut es etwas oder nicht?
must be repaired`,
    gi: `I enjoy reading
I want to go
-ing nach at, in, of
Das Verb wird zum Nomen
Ich will, dass du …`,
  };
  const TEXT = {
    // Startauswahl
    'Mathematik': 'Rechnen, Größen, Geometrie', 'Deutsch': 'Lesen, Schreiben, Grammatik', 'Englisch': 'Vokabeln, Grammatik, Texte', 'Wortarten': 'Nomen, Pronomen, Adjektive', 'Satzbau': 'Subjekt, Objekt, Nebensatz', 'Verbformen': 'Zeitformen, Passiv, Konjunktiv', 'Wortschatz': 'Wortfamilien, Redewendungen', 'Sätze': 'Fragen, if-Sätze, Passiv', 'Gespräche': 'Einkaufen, Weg, Telefon', 'Satzzeichen': 'Punkt, Komma, wörtliche Rede', 'Wortarten': 'Nomen, Pronomen, Adjektive', 'Rechtschreibung': 'Laute, Fremdwörter, das und dass', 'Laute und Buchstaben': 'Himmel, Liebe, Straße', 'Lesen': 'Schilder, Geschichten, Sachtexte', 'Hören': 'Durchsagen, Gespräche, Berichte', 'Schreiben': 'E-Mail, Bericht, Bewerbung', 'Englische Zeitformen': 'Gestern, heute und morgen',
    // Mathematik
    'Rechnen': 'Im Kopf und schriftlich', 'Kopfrechnen': 'Ohne Stift und Papier', 'Schriftlich rechnen': 'Große Zahlen untereinander', 'Zahlen': 'Aufbau, Teiler und Potenzen', 'Brüche und Kommazahlen': 'Teile vom Ganzen', 'Größen': 'Geld, Zeit und Gewicht',
    'Prozente und Zinsen': 'Rabatt, Sparen und Kredit', 'Terme und Gleichungen': 'Rechnen mit x', 'Funktionen': 'Geraden und Parabeln', 'Geometrie': 'Figuren, Winkel und Körper', 'Daten und Zufall': 'Diagramme und Chancen', 'Prüfungsvorbereitung': 'Für den Abschluss üben',
    // Deutsch, Englisch
    'Lese-Check': 'Zeigt dir, wie gut du liest', 'Schreib-Check': 'Zeigt dir, wie gut du schreibst', 'Lesen & Schreiben': 'Checks und Lesetraining', 'Lesetraining': 'Genau, flüssig und mit Köpfchen', 'Genau lesen': 'Wörter in Silben schwingen', 'Flüssig lesen': 'Allein oder zu zweit', 'Leseverstehen': 'Texte mit Fragen', 'Kurze Texte': 'Schnell gelesen, mit Fragen', 'Längere Texte': 'Mehr lesen und verstehen', 'Vokabeln': 'Wörter nach Themen lernen', 'Unregelmäßige Verben': 'go, went, gone', 'Grundschul-Check': 'Was kannst du noch?', 'Eigene Liste': 'Übe deine eigenen Vokabeln',
    'Inhaltsangabe schreiben': 'Schreibe deinen eigenen Text', 'Alles gemischt': 'Aufgaben aus allen Teilen',
    // Vokabelthemen
    'Schule': 'Fächer, Unterricht und Tests', 'Familie und Freunde': 'Eltern, Streit und Liebe', 'Zuhause': 'Zimmer, Möbel und Küche', 'Alltag und Freizeit': 'Hobbys, Sport und Musik', 'Zeit und Wetter': 'Uhrzeit, Monate und Wetter', 'Natur und Umwelt': 'Tiere, Pflanzen und Klima',
    'Körper, Kleidung, Gefühle': 'Aussehen und Gesundheit', 'Essen und Trinken': 'Obst, Snacks und Gerichte', 'Stadt und Verkehr': 'Wege, Bus und Bahn', 'Reisen': 'Flughafen, Hotel und Meer', 'Großbritannien': 'London und Königshaus', 'USA': 'New York und Geschichte',
    'Die Welt': 'Länder und Sprachen', 'Geschichte und Politik': 'Ritter, Gesetze, Regierung', 'Technik und Wissenschaft': 'Computer und Weltall', 'Medien': 'Handy, Internet und Filme', 'Arbeit und Geld': 'Berufe und Einkaufen', 'Zusammenleben': 'Höflichkeit und Regeln',
    'Beschreiben': 'Farben, Größe und Charakter', 'Kleine Wörter': 'Zahlen und Fragewörter',
  };
  // Teile im Grundschul-Check: dieselben Namen bedeuten je Fach etwas anderes
  const GS = {
    mathe: ['Stellenwerte, Runden, Folgen', 'Einmaleins, im Kopf, schriftlich', 'Geld, Längen, Gewicht, Uhrzeit', 'Figuren, Symmetrie und Körper', 'Sachaufgaben und Diagramme'],
    deutsch: ['Wörter richtig schreiben', 'Punkt, Komma, groß und klein', 'Wortarten, Fälle und Zeitformen', 'Satzglieder und Reihenfolge', 'Geschichten, Sachtexte, Tabellen'],
    englisch: ['Wörter, Sätze und Gespräche', 'Farben, Tiere, Essen und mehr', 'Tage, Wetter und Uhrzeit', 'Begrüßen, fragen und danken', 'Wörter, Sätze und kurze Texte'],
  };
  window.BT_BEISATZ = { THEMA, TEIL, TEXT, GS, thema: id => THEMA[id] || '', teil: (id, e) => e.name === 'Alles gemischt' ? TEXT['Alles gemischt'] : ((TEIL[id] || '').split('\n')[e.nr] || ''), text: t => TEXT[t] || '' };
})();
