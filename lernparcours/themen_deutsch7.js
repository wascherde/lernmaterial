/* Lernparcours – Deutsch, Wortschatz: Wortfamilien und Wortbausteine (ws), Ähnliche Wörter und Gegenteile (sy), Redewendungen und Sprichwörter (rw), Dialekt, Jugendsprache, Standardsprache (dj).
 * Umfang nach den hessischen Lehrplänen Haupt- und Realschule. Alle Aufgaben selbst geschrieben; Redewendungen, Sprichwörter und Dialektwörter sind Allgemeingut. Prüfen: pruefe_sprache.js
 */
(function (global) {
  'use strict';
  const { Z, halb, mix, topf, W, T, bau } = global.BT_SPRACHE;
  const zeilen = z => z.split('\n').map(x => x.trim()).filter(Boolean), teile = z => zeilen(z).map(x => x.split('|'));
  const zwei = a => ({ ...a, zwei: true }), lang = a => ({ ...a, zeichen: true }), L = 'Was passt in die Lücke?';
  const wahl = (z, auf = L) => { const t = topf(teile(z)); return () => { const [s, ...xs] = t(); return W(auf, xs, s); }; };
  const frage = (z, auf, l) => { const t = topf(teile(z)); return () => { const [s, ...xs] = t(), a = W(auf(s), xs); return l ? lang(a) : a; }; };   // das Wort steht schon in der Frage
  const saetze = (z, auf) => { const t = topf(teile(z)); return () => { const [s, ...xs] = t(); return lang(W(auf, xs, s)); }; };

  // ============================================================ Wortfamilien und Wortbausteine
  // Stamm|gehört nicht dazu|gehören dazu …
  const FAM = topf(teile(`fahren|Gefahr|Fahrrad|Abfahrt|Fahrer
    spielen|Spiegel|Spielplatz|Mitspieler|verspielt
    lesen|lösen|Leser|Lesebuch|vorlesen
    schreiben|Schraube|Schreibtisch|Schreiber|abschreiben
    wohnen|gewinnen|Wohnung|Bewohner|Wohnort
    backen|packen|Bäcker|Gebäck|Backofen
    kaufen|Haufen|Verkäufer|Einkauf|Kaufhaus
    Freund|Fremder|freundlich|Freundschaft|befreundet
    Haus|Maus|häuslich|Haustür|Gehäuse
    arbeiten|Abenteuer|Arbeiter|Arbeitsplatz|Mitarbeiterin
    Glück|Glocke|glücklich|Glückwunsch|verunglücken
    krank|schlank|Krankheit|Krankenhaus|erkranken
    Kind|blind|kindlich|Kindheit|Kindergarten
    sprechen|brechen|Gespräch|Sprache|Sprecher
    fliegen|Fliese|Flugzeug|Flieger|abfliegen
    singen|sinken|Sänger|Gesang|mitsingen
    Farbe|Fabrik|farbig|Farbstift|einfärben
    warm|Wurm|Wärme|aufwärmen|lauwarm
    Hand|Hund|Handschuh|handlich|Händler
    lieben|leben|lieblich|verliebt|Liebling
    rechnen|regnen|Rechnung|Rechner|ausrechnen
    Schule|Schulter|Schüler|Schulhof|Einschulung
    Traum|Trauer|träumen|verträumt|Traumberuf
    Wasser|Wäsche|wässrig|Wasserhahn|bewässern
    trinken|trennen|Getränk|Trinker|austrinken
    lernen|leeren|Lernziel|gelernt|verlernen
    Ruhe|Rahmen|ruhig|beruhigen|unruhig
    helfen|Hälfte|Helfer|Hilfe|hilfsbereit
    Kraft|Karte|kräftig|kraftvoll|Kraftwerk
    Sonne|sondern|sonnig|Sonnenbrille|sonnen`));
  const ZERL = topf(teile(`un|glück|lich|unglücklich
    ver|fahr|en|verfahren
    be|schreib|ung|Beschreibung
    un|freund|lich|unfreundlich
    be|gleit|ung|Begleitung
    ent|deck|ung|Entdeckung
    un|acht|sam|unachtsam
    er|find|ung|Erfindung
    be|wohn|er|Bewohner
    ver|käuf|er|Verkäufer
    un|glaub|lich|unglaublich
    ver|pack|ung|Verpackung
    zer|stör|ung|Zerstörung
    un|trink|bar|untrinkbar
    be|nutz|er|Benutzer
    ver|änder|ung|Veränderung
    er|zähl|ung|Erzählung
    un|end|lich|unendlich`).flatMap(w => [0, 1, 2].map(i => [w, i])));
  const VOR = `Ich kann dich nicht __stehen, es ist zu laut.|ver|be|ent
    Wir __suchen morgen unsere Oma.|be|ver|ent
    Der Forscher will eine neue Insel __decken.|ent|ver|be
    Die Vase ist __brochen, überall liegen Scherben.|zer|be|ent
    Kannst du mir die Aufgabe __klären?|er|be|ent
    Ich habe meinen Schlüssel __loren.|ver|be|zer
    Der Hund ist __laufen und kam nicht zurück.|ent|be|zer
    Opa will uns eine Geschichte __zählen.|er|be|ent
    Wir müssen die Rechnung __zahlen.|be|er|ent
    Das Kind hat sich im Wald __laufen.|ver|be|er
    Du musst das Papier klein __reißen.|zer|be|ent
    Der Verkäufer will das Rad __kaufen.|ver|be|ent
    Nach dem Streit haben sie sich __söhnt.|ver|be|er
    Die Polizei konnte den Dieb __wischen.|er|be|zer
    Kannst du das Bild genau __schreiben?|be|er|ent
    Der Sturm hat das Dach __stört.|zer|be|ver
    Wir wollen das alte Haus __nutzen.|be|ver|ent
    Ich muss mich noch __scheiden: blau oder rot?|ent|ver|be
    Sie hat eine gute Note __reicht.|er|be|ver
    Pass auf, du kannst dich leicht __letzen!|ver|be|er
    Papa will den Brief __antworten.|be|ver|er
    Mia hat ihre Freunde zum Geburtstag __rascht.|über|unter|zer
    Der Lehrer will den Streit __hindern.|ver|be|er
    Du sollst nicht __treiben, so schlimm war es nicht!|über|unter|be
    Das Eis ist in der Sonne __laufen.|zer|be|ent
    Bitte __schuldige dich bei ihr!|ent|be|ver
    Oma will den Kuchen __zieren.|ver|be|ent
    Die Gäste haben den Saal schon __lassen.|ver|be|ent
    Auf der Reise wollen wir viel __leben.|er|be|ent
    Den Gips darf jeder mit Stiften __malen.|be|ent|er`;
  // Wort|neues Wort mit Artikel oder Satzrahmen|Lösung
  const NACH = topf(teile(`frei|die __|Freiheit
    schön|die __|Schönheit
    krank|die __|Krankheit
    gesund|die __|Gesundheit
    klug|die __|Klugheit
    dunkel|die __|Dunkelheit
    sauber|die __|Sauberkeit
    fröhlich|die __|Fröhlichkeit
    einsam|die __|Einsamkeit
    freundlich|die __|Freundlichkeit
    möglich|die __|Möglichkeit
    wohnen|die __|Wohnung
    heizen|die __|Heizung
    üben|die __|Übung
    rechnen|die __|Rechnung
    einladen|die __|Einladung
    erzählen|die __|Erzählung
    zeichnen|die __|Zeichnung
    Freund|die __|Freundschaft
    Nachbar|die __|Nachbarschaft
    ereignen|das __|Ereignis
    erleben|das __|Erlebnis
    Glück|ein __er Tag|glücklich
    Sonne|ein __er Tag|sonnig
    Salz|ein __er Keks|salzig
    Freund|ein __er Mann|freundlich
    Mut|ein __er Junge|mutig
    Hunger|ein __er Hund|hungrig
    Gefahr|ein __er Weg|gefährlich
    Sport|ein __er Typ|sportlich
    Wind|ein __er Tag|windig`));
  const WS = [
    ['Wortfamilien', 0, 'Wörter einer Familie haben denselben Stamm und gehören von der Bedeutung her zusammen.', 'fahren, Fahrer, Abfahrt', () => { const [s, f, ...xs] = FAM(); return W(`Welches Wort gehört nicht zur Familie von „${s}“?`, [f, ...mix(xs).slice(0, 2)]); }],
    ['Vorsilbe, Stamm, Nachsilbe', 0, 'Die Vorsilbe steht vorn, die Nachsilbe hinten. Der Stamm in der Mitte trägt die Bedeutung.', 'un-glück-lich: Vorsilbe un, Stamm glück, Nachsilbe lich', () => { const [w, i] = ZERL(); return W(['Was ist die Vorsilbe?', 'Was ist der Stamm?', 'Was ist die Nachsilbe?'][i], [w[i], ...[0, 1, 2].filter(k => k !== i).map(k => w[k])], w[3]); }],
    ['Die passende Vorsilbe', 1, 'Setze jede Vorsilbe ein und lies den Satz. Nur eine ergibt Sinn.', 'stehen: verstehen, bestehen, entstehen', wahl(VOR, 'Welche Vorsilbe passt?')],
    ['Neue Wörter mit Nachsilben', 1, 'Nomen entstehen mit -ung, -heit, -keit, -schaft und -nis. Adjektive entstehen mit -ig und -lich.', 'frei: die Freiheit; Sonne: sonnig', () => { const [a, s, b] = NACH(), adj = !/^d/.test(s); return T(`Bilde aus „${a}“ ein ${adj ? 'Adjektiv' : 'Nomen'}.`, `${a}: ${s}`, b); }],
  ];

  // ============================================================ Ähnliche Wörter und Gegenteile
  const SYN = `beginnen|anfangen|aufhören|warten
    der Aufzug|der Fahrstuhl|die Treppe|der Anzug
    klug|schlau|dumm|stark
    bekommen|erhalten|geben|verlieren
    schnell|rasch|langsam|leise
    das Auto|der Wagen|das Rad|der Zug
    sprechen|reden|hören|schweigen
    die Angst|die Furcht|der Mut|die Wut
    traurig|betrübt|fröhlich|müde
    das Haus|das Gebäude|der Garten|die Straße
    antworten|erwidern|fragen|rufen
    der Arzt|der Mediziner|der Patient|der Lehrer
    wütend|zornig|ruhig|hungrig
    kaputt|defekt|neu|ganz
    der Junge|der Bub|das Mädchen|der Mann
    oft|häufig|selten|nie
    schmutzig|dreckig|sauber|nass
    der Lohn|der Verdienst|die Arbeit|die Strafe
    probieren|versuchen|vergessen|verbieten
    die Pause|die Unterbrechung|der Unterricht|der Anfang
    sofort|gleich|später|gestern
    das Ziel|der Zweck|der Start|der Weg
    berühmt|bekannt|unbekannt|arm
    schließen|zumachen|öffnen|klopfen
    die Nachricht|die Mitteilung|die Frage|der Brief
    vielleicht|möglicherweise|sicher|niemals
    der Lärm|der Krach|die Stille|die Musik
    lustig|witzig|ernst|langweilig
    das Geschäft|der Laden|das Büro|die Kasse
    reparieren|ausbessern|zerstören|verkaufen
    mutig|tapfer|ängstlich|klug
    der Urlaub|die Ferien|die Arbeit|der Koffer`;
  const ANT = `hell|dunkel|grell|bunt
    laut|leise|lang|schrill
    alt|jung|groß|grau
    reich|arm|geizig|stark
    lachen|weinen|lächeln|singen
    kaufen|verkaufen|bezahlen|sparen
    der Anfang|das Ende|der Start|die Mitte
    der Freund|der Feind|der Bruder|der Kumpel
    oben|unten|hinten|drüben
    voll|leer|satt|schwer
    nass|trocken|feucht|kalt
    der Tag|die Nacht|der Morgen|die Woche
    fleißig|faul|müde|klug
    öffnen|schließen|klopfen|brechen
    der Sieg|die Niederlage|der Kampf|der Pokal
    immer|nie|oft|manchmal
    süß|sauer|lecker|heiß
    mutig|feige|stark|schnell
    der Krieg|der Frieden|der Streit|der Kampf
    finden|verlieren|suchen|sehen
    weich|hart|zart|rund
    billig|teuer|günstig|wertlos
    erlauben|verbieten|fragen|bitten
    dick|dünn|breit|rund
    die Frage|die Antwort|das Rätsel|die Bitte
    früh|spät|morgens|bald
    gewinnen|verlieren|spielen|siegen
    tief|hoch|weit|unten
    der Eingang|der Ausgang|die Tür|der Flur
    loben|tadeln|danken|helfen
    einsteigen|aussteigen|abfahren|aufstehen
    gesund|krank|fit|munter`;
  const MITV = `glücklich|unglücklich|inglücklich|missglücklich
    höflich|unhöflich|höflichlos|inhöflich
    legal|illegal|unlegal|legallos
    sinnvoll|sinnlos|unsinnvoll|missinnvoll
    geduldig|ungeduldig|geduldlos|ingeduldig
    verstehen|missverstehen|unverstehen|inverstehen
    aktiv|inaktiv|unaktiv|aktivlos
    humorvoll|humorlos|unhumorvoll|inhumorvoll
    möglich|unmöglich|möglichlos|immöglich
    regelmäßig|unregelmäßig|regelmäßiglos|inregelmäßig
    der Erfolg|der Misserfolg|der Unerfolg|der Inerfolg
    fair|unfair|infair|fairlos
    liebevoll|lieblos|unliebevoll|missliebevoll
    ehrlich|unehrlich|ehrlichlos|inehrlich
    diskret|indiskret|undiskret|diskretlos
    sicher|unsicher|sicherlos|insicher
    die Ordnung|die Unordnung|die Missordnung|die Inordnung
    trauen|misstrauen|untrauen|intrauen
    bequem|unbequem|bequemlos|inbequem
    hoffnungsvoll|hoffnungslos|unhoffnungsvoll|inhoffnungsvoll
    gesund|ungesund|gesundlos|ingesund
    stabil|instabil|unstabillos|missstabil
    kompliziert|unkompliziert|inkompliziert|kompliziertlos
    vollständig|unvollständig|vollständiglos|invollständig
    pünktlich|unpünktlich|pünktlichlos|inpünktlich
    die Geduld|die Ungeduld|die Missgeduld|die Ingeduld
    rücksichtsvoll|rücksichtslos|unrücksichtsvoll|inrücksichtsvoll
    gerecht|ungerecht|gerechtlos|ingerecht
    tolerant|intolerant|untolerant|tolerantlos
    bekannt|unbekannt|bekanntlos|inbekannt`;
  const FELD = `„Pst, das Baby schläft“, __ Mia.|flüsterte|brüllte|jubelte
    „Hilfe!“, __ der Mann laut.|schrie|murmelte|flüsterte
    „Wir haben gewonnen!“, __ die Kinder.|jubelten|jammerten|flüsterten
    „Mein Bein tut so weh“, __ Tom.|jammerte|jubelte|lachte
    „Wie spät ist es?“, __ Lena.|fragte|antwortete|befahl
    „Es ist acht Uhr“, __ Ben.|antwortete|fragte|bat
    „Räum sofort auf!“, __ Papa.|befahl|bat|fragte
    „Darf ich bitte mit?“, __ Nele.|bat|befahl|drohte
    „Ich war das nicht!“, __ Paul.|behauptete|fragte|sang
    „I-i-ich weiß nicht“, __ er aufgeregt.|stotterte|erklärte|sang
    Die alte Frau __ mit ihrem Stock über den Hof.|humpelte|rannte|hüpfte
    Der Dieb __ leise durch den Flur.|schlich|stampfte|trampelte
    Die Kinder __ zum Bus, er fährt gleich ab.|rennen|schlendern|bummeln
    Am Sonntag __ wir gemütlich durch die Stadt.|bummeln|hetzen|rasen
    Die Königin __ feierlich durch den Saal.|schreitet|humpelt|flitzt
    Wir __ durch den tiefen Schnee.|stapfen|flitzen|schweben
    Der Soldat __ im gleichen Schritt.|marschiert|schlendert|taumelt
    Ohne Karte __ sie im Wald umher.|irrten|eilten|marschierten
    Opa __ heimlich durch das Schlüsselloch.|späht|winkt|blättert
    Die Forscherin __ die Vögel stundenlang.|beobachtet|übersieht|erblickt
    Er __ nur kurz auf die Uhr.|blickt|starrt|glotzt
    Das Kind __ mit offenem Mund auf das Feuerwerk.|starrt|blinzelt|zwinkert
    Plötzlich __ sie in der Ferne ein Licht.|entdeckt|betrachtet|mustert
    Der Hund hat großen Hunger und __ sein Futter.|verschlingt|knabbert|kostet
    Die Maus __ an einem Stück Käse.|knabbert|schlingt|trinkt
    Der Koch __ die Suppe mit einem kleinen Löffel.|kostet|verschlingt|kaut
    Selin __ heimlich ein paar Süßigkeiten.|nascht|speist|trinkt
    Das Baby __ vor Freude.|quietscht|schimpft|stöhnt
    Der Verletzte __ vor Schmerzen.|stöhnt|kichert|jubelt
    Die Mädchen __ leise über den Witz.|kichern|weinen|brüllen
    Der Nachbar __ über den Lärm.|schimpft|jubelt|kichert
    Emre __ seinem Freund ein Geheimnis ins Ohr.|flüstert|brüllt|ruft`;
  const OBER = `Hammer, Zange, Säge|Werkzeuge|Möbel|Fahrzeuge
    Apfel, Birne, Kirsche|Obst|Gemüse|Blumen
    Tisch, Stuhl, Schrank|Möbel|Werkzeuge|Zimmer
    Auto, Bus, Fahrrad|Fahrzeuge|Straßen|Werkzeuge
    Rose, Tulpe, Nelke|Blumen|Bäume|Gemüse
    Hund, Katze, Hamster|Haustiere|Insekten|Vögel
    Amsel, Spatz, Eule|Vögel|Insekten|Fische
    Jacke, Hose, Pullover|Kleidung|Schmuck|Stoffe
    Gitarre, Flöte, Klavier|Instrumente|Lieder|Spielzeuge
    Karotte, Gurke, Kohl|Gemüse|Obst|Gewürze
    Montag, Freitag, Sonntag|Wochentage|Monate|Feiertage
    Mai, Juli, Oktober|Monate|Jahreszeiten|Wochentage
    Ring, Kette, Armband|Schmuck|Kleidung|Werkzeuge
    Wasser, Saft, Tee|Getränke|Speisen|Flaschen
    Hessen, Bayern, Sachsen|Bundesländer|Städte|Länder Europas
    Frankreich, Italien, Spanien|Länder Europas|Städte|Bundesländer
    Kreis, Quadrat, Dreieck|Formen|Farben|Zahlen
    Rot, Grün, Blau|Farben|Formen|Gefühle
    Freude, Wut, Trauer|Gefühle|Krankheiten|Farben
    Biene, Ameise, Käfer|Insekten|Vögel|Säugetiere
    Fußball, Tennis, Schwimmen|Sportarten|Spielzeuge|Vereine
    Bäckerin, Lehrer, Ärztin|Berufe|Hobbys|Verwandte
    Onkel, Oma, Schwester|Verwandte|Berufe|Freunde
    Salz, Pfeffer, Paprikapulver|Gewürze|Getränke|Gemüse
    Fulda, Kassel, Lauterbach|Städte|Flüsse|Bundesländer
    Rhein, Main, Lahn|Flüsse|Seen|Städte
    Buche, Eiche, Tanne|Bäume|Blumen|Sträucher
    Teller, Tasse, Schüssel|Geschirr|Besteck|Möbel
    Messer, Gabel, Löffel|Besteck|Geschirr|Werkzeuge
    Gold, Eisen, Kupfer|Metalle|Farben|Edelsteine
    Roman, Märchen, Gedicht|Texte|Bilder|Filme
    Frühling, Sommer, Herbst|Jahreszeiten|Monate|Feste`;
  const TEE = `Man sitzt im Park darauf. Man bringt Geld dorthin.|Bank|Stuhl|Kasse
    Ein König wohnt darin. Es hängt an der Tür.|Schloss|Burg|Klinke
    Man schießt ihn ins Tor. Man tanzt dort in schönen Kleidern.|Ball|Puck|Fest
    Man isst sie. Sie leuchtet im Zimmer.|Birne|Kirsche|Kerze
    Es wiehert im Stall. Man turnt darüber.|Pferd|Esel|Reck
    Er kräht auf dem Hof. Aus ihm fließt Wasser.|Hahn|Huhn|Schlauch
    Sie piepst und mag Käse. Man klickt damit.|Maus|Ratte|Taste
    Sie wärmt im Bett. Sie ist oben im Zimmer.|Decke|Kissen|Lampe
    Er fährt auf Schienen. Man macht ihn beim Schach.|Zug|Bus|Sprung
    Man schreibt darauf. Es hängt am Baum.|Blatt|Heft|Ast
    Er ist ein großer Vogel. Man schenkt ihn aus Blumen.|Strauß|Adler|Kranz
    Man näht damit. Sie wächst an der Tanne.|Nadel|Schere|Zapfen
    Man trägt ihn auf dem Kopf. Ein Pilz hat ihn auch.|Hut|Stiel|Helm
    Man schleckt es im Sommer. Im Winter rutscht man darauf aus.|Eis|Schnee|Bonbon
    Man geht hindurch. Man schießt den Ball hinein.|Tor|Tür|Netz
    Die Königin trägt sie. Der Zahnarzt setzt sie auf einen Zahn.|Krone|Kette|Füllung
    Ein Vogel hat sie. Sie steckt auch in der Matratze.|Feder|Kralle|Wolle
    Man klebt sie auf den Brief. Sie steht groß auf teuren Schuhen.|Marke|Adresse|Sohle
    Man schlägt ihn in die Wand. Man hat ihn auch am Finger.|Nagel|Ring|Haken
    Sie summt durchs Zimmer. Der Herr trägt sie am Hemdkragen.|Fliege|Mücke|Krawatte
    Er ist ein sehr breiter Fluss. Er kommt aus der Steckdose.|Strom|Bach|Stecker
    An einer Schnur steigt er in den Himmel. Im Märchen speit er Feuer.|Drachen|Ballon|Riese
    Sie hat Kinder. Man dreht sie auf eine Schraube.|Mutter|Oma|Scheibe
    Ein Nadelbaum heißt so. Darin stecken die Zähne.|Kiefer|Tanne|Mund
    Er ist hinten am Schuh. Ein Text hat mehrere davon.|Absatz|Sohle|Zeile
    Man legt Obst hinein. Die Banane hat auch eine.|Schale|Korb|Kern
    Der Musiker spielt sie. Sie steht im Zeugnis.|Note|Saite|Zahl
    Man isst es. Dort arbeitet die Richterin.|Gericht|Gemüse|Rathaus
    Man zeigt ihn an der Grenze. Man spielt ihn beim Fußball.|Pass|Ausweis|Elfmeter
    Der Vogel hat zwei. Im Konzert spielt man darauf.|Flügel|Schnabel|Geige
    Man spielt damit. Man findet damit den Weg.|Karte|Würfel|Kompass
    Er kämpft im Ring. Ein Hund heißt auch so.|Boxer|Ringer|Pudel`;
  const SY = [
    ['Ähnliche Wörter', 0, 'Wörter mit fast derselben Bedeutung heißen Synonyme. Setze beide in einen Satz ein und vergleiche.', 'beginnen, anfangen', frage(SYN, s => `Was bedeutet fast dasselbe wie „${s}“?`)],
    ['Gegenteile', 0, 'Frage dich: Was ist genau das andere Ende? Ein Gegenteil heißt auch Antonym.', 'hell, dunkel', frage(ANT, s => `Was ist das Gegenteil von „${s}“?`)],
    ['Gegenteile mit Wortbausteinen', 1, 'Viele Gegenteile entstehen mit un-, miss-, in- oder -los.', 'glücklich, unglücklich; sinnvoll, sinnlos', frage(MITV, s => `Wie heißt das Gegenteil von „${s}“?`)],
    ['Das treffende Verb', 1, 'Stelle dir die Szene vor: laut oder leise, schnell oder langsam?', '„Pst“, flüsterte Mia.', wahl(FELD)],
    ['Oberbegriffe', 0, 'Ein Oberbegriff fasst mehrere Wörter zusammen.', 'Hammer, Zange, Säge: Werkzeuge', wahl(OBER, 'Wie heißt der Oberbegriff?')],
    ['Ein Wort, zwei Bedeutungen', 1, 'Lies beide Hinweise. Das gesuchte Wort muss zu beiden passen.', 'Man sitzt darauf. Man bringt Geld dorthin. Bank', wahl(TEE, 'Welches Wort passt zu beiden Hinweisen?')],
  ];

  // ============================================================ Redewendungen und Sprichwörter
  const RED = `Tomaten auf den Augen haben|etwas nicht sehen|gern Gemüse essen|rote Augen haben
    den Faden verlieren|nicht weiterwissen|schlecht nähen|etwas verlieren
    nur Bahnhof verstehen|nichts verstehen|gern Zug fahren|alles verstehen
    jemandem die Daumen drücken|jemandem Glück wünschen|jemandem wehtun|jemandem die Hand geben
    ins Fettnäpfchen treten|etwas Peinliches tun|ausrutschen|fettig essen
    die Nase voll haben|genug von etwas haben|erkältet sein|satt sein
    etwas auf die lange Bank schieben|etwas aufschieben|Möbel rücken|etwas teilen
    die Katze im Sack kaufen|etwas ungeprüft kaufen|ein Haustier kaufen|etwas stehlen
    zwei Fliegen mit einer Klappe schlagen|zwei Dinge auf einmal erledigen|Insekten jagen|zwei Fehler machen
    einen Vogel haben|verrückt sein|Tiere mögen|gut singen
    kalte Füße bekommen|Angst bekommen|frieren|nass werden
    jemandem einen Bären aufbinden|jemanden anlügen|jemanden umarmen|jemandem etwas schenken
    auf dem Schlauch stehen|etwas nicht begreifen|den Garten gießen|müde sein
    die Ohren spitzen|genau zuhören|sich verkleiden|nicht zuhören
    aus allen Wolken fallen|völlig überrascht sein|einen Unfall haben|traurig sein
    im Geld schwimmen|sehr reich sein|im Schwimmbad sein|Geld verlieren
    Schwein haben|Glück haben|einen Hof haben|schmutzig sein
    jemandem auf die Nerven gehen|jemanden stören|jemandem helfen|jemanden heilen
    das Herz am rechten Fleck haben|ein guter Mensch sein|krank sein|verliebt sein
    ein Auge zudrücken|etwas durchgehen lassen|schlafen|schlecht sehen
    sich aus dem Staub machen|heimlich weglaufen|sauber machen|krank werden
    alles auf eine Karte setzen|alles riskieren|Karten spielen|Post schreiben
    jemanden auf den Arm nehmen|jemanden veralbern|ein Baby tragen|jemanden trösten
    die Flinte ins Korn werfen|aufgeben|auf die Jagd gehen|ernten
    Hals über Kopf|sehr eilig|kopfüber|ganz langsam
    seinen Senf dazugeben|ungefragt die Meinung sagen|Würstchen grillen|ein Rezept verraten
    wie auf Kohlen sitzen|ungeduldig warten|im Warmen sitzen|sich verbrennen
    Haare auf den Zähnen haben|sich gut wehren können|krank sein|zum Zahnarzt müssen
    jemandem den Kopf waschen|jemanden ausschimpfen|jemanden frisieren|jemandem helfen
    ins Wasser fallen|nicht stattfinden|schwimmen lernen|nass werden
    unter vier Augen sprechen|zu zweit sprechen|eine Brille tragen|zu viert sprechen
    auf großem Fuß leben|viel Geld ausgeben|große Schuhe tragen|viel wandern`;
  const REDL = `Tomaten auf den __ haben|Augen|Ohren|Händen
    den __ verlieren, weil man abgelenkt ist|Faden|Knopf|Stoff
    nur __ verstehen|Bahnhof|Flughafen|Hafen
    jemandem die __ drücken|Daumen|Ohren|Füße
    ins __ treten|Fettnäpfchen|Honigglas|Salzfass
    die __ voll haben|Nase|Hand|Tasse
    etwas auf die lange __ schieben|Bank|Leiter|Straße
    die __ im Sack kaufen|Katze|Maus|Kuh
    zwei __ mit einer Klappe schlagen|Fliegen|Mücken|Käfer
    kalte __ bekommen|Füße|Ohren|Hände
    jemandem einen __ aufbinden|Bären|Hund|Löwen
    auf dem __ stehen|Schlauch|Dach|Tisch
    aus allen __ fallen|Wolken|Bäumen|Betten
    ein __ zudrücken|Auge|Ohr|Fenster
    sich aus dem __ machen|Staub|Sand|Schnee
    alles auf eine __ setzen|Karte|Bank|Zahl
    jemanden auf den __ nehmen|Arm|Kopf|Rücken
    die Flinte ins __ werfen|Korn|Gras|Wasser
    Hals über __|Kopf|Bauch|Bein
    seinen __ dazugeben|Senf|Honig|Zucker
    wie auf __ sitzen|Kohlen|Steinen|Kissen
    jemandem den __ waschen|Kopf|Fuß|Mantel
    ins __ fallen: Das Fest findet nicht statt.|Wasser|Loch|Feuer
    unter vier __ sprechen|Augen|Ohren|Händen
    auf großem __ leben|Fuß|Haus|Berg
    den __ auf den Kopf treffen|Nagel|Hammer|Ball
    mit dem linken __ aufstehen|Bein|Arm|Ohr
    jemandem Honig um den __ schmieren|Bart|Hals|Bauch
    kein Blatt vor den __ nehmen|Mund|Kopf|Bauch
    sich die __ aus dem Leib schreien|Seele|Nase|Zunge
    den __ zu voll nehmen|Mund|Topf|Bauch
    schwarz __, also ohne Fahrkarte|fahren|sehen|malen`;
  const SPRL = `Übung macht den __.|Meister|Lehrer|Anfänger
    Der Apfel fällt nicht weit vom __.|Stamm|Ast|Garten
    Viele Köche verderben den __.|Brei|Kuchen|Salat
    Lügen haben kurze __.|Beine|Arme|Haare
    Morgenstund hat Gold im __.|Mund|Haar|Schrank
    Wer anderen eine Grube gräbt, fällt selbst __.|hinein|um|auf
    Aller Anfang ist __.|schwer|leicht|schnell
    Ende gut, alles __.|gut|aus|neu
    Es ist nicht alles Gold, was __.|glänzt|klingt|brennt
    Wer zuletzt lacht, lacht am __.|besten|lautesten|längsten
    Hunde, die bellen, __ nicht.|beißen|schlafen|fressen
    Wer nicht wagt, der nicht __.|gewinnt|verliert|lacht
    Stille Wasser sind __.|tief|kalt|klar
    Kleider machen __.|Leute|Mode|Freude
    Was du heute kannst besorgen, das verschiebe nicht auf __.|morgen|später|Sonntag
    Einem geschenkten Gaul schaut man nicht ins __.|Maul|Ohr|Auge
    Gleich und gleich gesellt sich __.|gern|nie|schnell
    Der frühe Vogel fängt den __.|Wurm|Käfer|Fisch
    Ohne Fleiß kein __.|Preis|Geld|Brot
    Wer A sagt, muss auch __ sagen.|B|Z|Nein
    Reden ist Silber, Schweigen ist __.|Gold|Eisen|Bronze
    Alte Liebe rostet __.|nicht|schnell|immer
    In der Kürze liegt die __.|Würze|Kraft|Ruhe
    Wo ein Wille ist, ist auch ein __.|Weg|Ziel|Haus
    Viele Wege führen nach __.|Rom|Paris|Berlin
    Scherben bringen __.|Glück|Ärger|Geld
    Doppelt genäht hält __.|besser|länger|schlechter
    Die Zeit heilt alle __.|Wunden|Kranken|Sorgen
    Kommt Zeit, kommt __.|Rat|Geld|Freund
    Ist die Katze aus dem Haus, tanzen die __ auf dem Tisch.|Mäuse|Hunde|Kinder`;
  const SPRB = `Übung macht den Meister.|Wer oft übt, wird besser.|Nur Meister dürfen üben.|Üben ist langweilig.
    Der Apfel fällt nicht weit vom Stamm.|Kinder ähneln ihren Eltern.|Äpfel sind schwer.|Obst ist gesund.
    Viele Köche verderben den Brei.|Zu viele Helfer schaden.|Köche kochen schlecht.|Zusammen geht alles besser.
    Lügen haben kurze Beine.|Lügen kommen bald heraus.|Lügner sind klein.|Lügen ist leicht.
    Morgenstund hat Gold im Mund.|Früh aufstehen lohnt sich.|Gold ist teuer.|Morgens ist man müde.
    Wer anderen eine Grube gräbt, fällt selbst hinein.|Wer schaden will, schadet sich selbst.|Graben ist gefährlich.|Man soll Löcher zumachen.
    Aller Anfang ist schwer.|Am Anfang klappt es oft nicht gut.|Man soll nichts anfangen.|Am Anfang ist alles leicht.
    Es ist nicht alles Gold, was glänzt.|Der Schein kann täuschen.|Gold ist selten.|Alles Schöne ist teuer.
    Hunde, die bellen, beißen nicht.|Wer laut droht, tut oft nichts.|Hunde sind freundlich.|Bellen ist verboten.
    Wer nicht wagt, der nicht gewinnt.|Man muss etwas riskieren.|Man soll vorsichtig sein.|Gewinnen ist Zufall.
    Stille Wasser sind tief.|Ruhige Menschen überraschen oft.|Seen sind gefährlich.|Ruhige Menschen sind traurig.
    Kleider machen Leute.|Aussehen beeinflusst andere.|Mode ist teuer.|Schneider haben viel Arbeit.
    Was du heute kannst besorgen, das verschiebe nicht auf morgen.|Erledige es gleich.|Kaufe heute ein.|Morgen ist auch noch Zeit.
    Einem geschenkten Gaul schaut man nicht ins Maul.|Über Geschenke meckert man nicht.|Pferde beißen.|Man soll keine Pferde verschenken.
    Der frühe Vogel fängt den Wurm.|Wer früh beginnt, hat Vorteile.|Vögel schlafen wenig.|Man soll spät aufstehen.
    Ohne Fleiß kein Preis.|Erfolg braucht Arbeit.|Preise sind hoch.|Glück ist wichtiger als Arbeit.
    Wer A sagt, muss auch B sagen.|Was man beginnt, führt man zu Ende.|Man soll das Alphabet lernen.|Man soll wenig reden.
    Reden ist Silber, Schweigen ist Gold.|Manchmal ist Schweigen besser.|Gold ist mehr wert als Silber.|Man soll immer alles sagen.
    In der Kürze liegt die Würze.|Kurz ist oft besser.|Kleine Leute kochen gut.|Man soll mehr würzen.
    Wo ein Wille ist, ist auch ein Weg.|Wer wirklich will, schafft es.|Alle Straßen sind gleich.|Man soll viel wandern.
    Viele Wege führen nach Rom.|Es gibt mehrere Lösungen.|Rom ist weit weg.|Nur ein Weg ist richtig.
    Doppelt genäht hält besser.|Sicherheit geht vor.|Nähen ist schwer.|Einmal reicht immer.
    Die Zeit heilt alle Wunden.|Mit der Zeit wird Trauer leichter.|Man braucht keinen Arzt.|Wunden heilen sofort.
    Kommt Zeit, kommt Rat.|Mit Geduld findet sich eine Lösung.|Man soll sich beeilen.|Uhren sind wichtig.
    Ist die Katze aus dem Haus, tanzen die Mäuse auf dem Tisch.|Ohne Aufsicht macht jeder, was er will.|Katzen mögen keine Mäuse.|Mäuse können tanzen.
    Wer zuletzt lacht, lacht am besten.|Erst am Ende zeigt sich, wer gewinnt.|Man soll nicht lachen.|Witze sind am Ende lustig.
    Gleich und gleich gesellt sich gern.|Ähnliche Menschen mögen sich.|Gegensätze ziehen sich an.|Alle Menschen sind gleich.
    Scherben bringen Glück.|Ein zerbrochenes Glas ist nicht schlimm.|Man soll Gläser werfen.|Glas ist wertvoll.
    Alte Liebe rostet nicht.|Echte Liebe bleibt lange.|Alte Menschen lieben nicht.|Eisen rostet schnell.
    Ende gut, alles gut.|Am Schluss zählt das Ergebnis.|Am Ende wird es schlecht.|Der Anfang ist wichtiger.`;
  const RS1 = topf(zeilen(SPRB).map(x => x.split('|')[0])), RS2 = topf(zeilen(RED).map(x => x.split('|')[0]));
  const RW = [
    ['Redewendungen verstehen', 0, 'Eine Redewendung meint etwas anderes, als die Wörter sagen. Suche das Bild dahinter.', 'die Nase voll haben: genug von etwas haben', frage(RED, s => `Was bedeutet „${s}“?`, true)],
    ['Redewendungen ergänzen', 0, 'Redewendungen sind fest. Kein Wort darf ausgetauscht werden.', 'jemandem die Daumen drücken', wahl(REDL)],
    ['Sprichwörter ergänzen', 0, 'Ein Sprichwort ist ein ganzer, fester Satz. Manche reimen sich, das hilft dir.', 'Übung macht den Meister.', wahl(SPRL)],
    ['Was will das Sprichwort sagen?', 1, 'Ein Sprichwort gibt einen Rat oder eine Erfahrung weiter.', 'Lügen haben kurze Beine: Lügen kommen bald heraus.', saetze(SPRB, 'Was will das Sprichwort sagen?')],
    ['Redewendung oder Sprichwort?', 1, 'Ein Sprichwort ist ein ganzer Satz. Eine Redewendung musst du erst in einen Satz einbauen.', 'die Ohren spitzen: Redewendung', () => { const r = halb(), x = ['Redewendung', 'Sprichwort']; return zwei(W('Redewendung oder Sprichwort?', r ? x : x.reverse(), r ? RS2() : RS1())); }],
  ];

  // ============================================================ Dialekt, Jugendsprache, Standardsprache
  const DIA = `babbeln|Hessen|reden|weinen|laufen
    Gude!|Hessen|Hallo!|Gute Nacht!|Vorsicht!
    der Bub|Hessen und Süddeutschland|der Junge|der Vater|der Hund
    der Weck|Hessen|das Brötchen|der Wecker|der Weg
    die Grumbeere|Südhessen und der Pfalz|die Kartoffel|die Erdbeere|die Birne
    der Ebbelwoi|Hessen|der Apfelwein|der Apfelkuchen|das Apfelmus
    der Kreppel|Hessen|der Berliner mit Marmelade|die Kruste|das Brötchen
    Moin!|Norddeutschland|Hallo!|Tschüss!|Danke!
    schnacken|Norddeutschland|sich unterhalten|schnarchen|essen
    die Deern|Norddeutschland|das Mädchen|das Tier|die Tante
    das Rundstück|Hamburg|das Brötchen|der Ball|der Kreis
    lütt|Norddeutschland|klein|laut|alt
    de Buddel|Norddeutschland|die Flasche|der Pudel|der Ball
    Servus!|Bayern|Hallo!|Bitte!|Entschuldigung!
    die Semmel|Bayern|das Brötchen|die Suppe|der Sessel
    das Fleischpflanzerl|Bayern|die Frikadelle|die Topfpflanze|das Steak
    Pfiat di!|Bayern|Tschüss!|Hallo!|Guten Appetit!
    das Madl|Bayern|das Mädchen|die Mutter|das Messer
    der Erdapfel|Bayern und Österreich|die Kartoffel|der Apfel|die Rübe
    die Brezn|Bayern|die Brezel|die Bremse|der Besen
    die Schrippe|Berlin|das Brötchen|die Treppe|die Grippe
    die Bulette|Berlin|die Frikadelle|die Kugel|die Tablette
    ick|Berlin|ich|dick|dich
    schaffe|Schwaben|arbeiten|schlafen|essen
    das Häusle|Schwaben|das kleine Haus|der Hase|der Haushalt
    die Spätzle|Schwaben|die Nudeln|die Vögel|die Späße
    Grüezi!|der Schweiz|Guten Tag!|Auf Wiedersehen!|Danke schön!
    das Velo|der Schweiz|das Fahrrad|das Auto|das Fell
    der Jänner|Österreich|der Januar|der Jäger|der Junge
    die Paradeiser|Österreich|die Tomaten|die Paprika|die Äpfel`;
  const DIAT = topf(teile(DIA)), dialekt = () => { const [w, o, ...xs] = DIAT(); return W(`„${w}“ sagt man in ${o}. Was heißt das?`, xs); };
  const ARTT = topf(teile(`S|Ich habe heute leider keine Zeit.
    S|Wir bitten um Ihr Verständnis.
    S|Der Zug hat zehn Minuten Verspätung.
    S|Können Sie mir bitte helfen?
    S|Die Sitzung beginnt um acht Uhr.
    S|Ich interessiere mich für den Ausbildungsplatz.
    S|Das Wetter wird morgen sonnig.
    S|Vielen Dank für Ihre Nachricht.
    S|Der Versuch dauerte zwei Stunden.
    S|Bitte schließen Sie die Tür.
    D|Ei, isch hab kaa Lust.
    D|Gude, wie geht’s der?
    D|Des is mir worscht.
    D|Komm, mir gehe haam.
    D|Ick weeß nich, wat du willst.
    D|Dat is aber ’n lütten Hund.
    D|I mog di.
    D|Moin, wat kost dat?
    D|Mir schwätze schwäbisch.
    D|Host mi?
    J|Digga, was geht?
    J|Das ist voll cringe.
    J|Ey, der Song ist mega nice.
    J|Lass mal chillen, Bro.
    J|Ich feier das so hart.
    J|Der Typ ist echt lost.
    J|Safe, ich bin dabei.
    J|Was für ein krasser Move, Alter!
    J|Läuft bei dir!
    J|Kein Plan, Bruder.`)), ANAME = { S: 'Standardsprache', D: 'Dialekt', J: 'Jugendsprache' };
  const STD = `Hab kein Bock.|Ich habe keine Lust.|Hab gar kein Bock, ey.|Kein Bock hab ich.
    Was geht?|Wie geht es dir?|Was läuft so?|Na, alles klar?
    Das war mega krass.|Das war sehr beeindruckend.|Das war voll krass.|Das war echt der Hammer.
    Der Typ nervt.|Der Mann stört mich.|Der Kerl nervt voll.|Der Typ geht gar nicht.
    Ich hau ab.|Ich gehe jetzt.|Ich verzieh mich.|Ich bin dann mal weg.
    Keine Ahnung, Mann.|Das weiß ich leider nicht.|Kein Plan.|Was weiß ich?
    Gib mal her!|Gib es mir bitte.|Her damit!|Rück raus!
    Ich bin voll kaputt.|Ich bin sehr müde.|Ich bin total platt.|Ich bin echt fertig.
    Halt die Klappe!|Sei bitte leise.|Halt den Mund!|Ruhe, Mann!
    Die Klamotten sind cool.|Die Kleidung gefällt mir.|Die Sachen sind voll cool.|Mega Klamotten!
    Das kostet voll viel Kohle.|Das ist sehr teuer.|Das kostet echt Asche.|Das ist mega teuer, Mann.
    Der hat gepennt.|Er hat geschlafen.|Der war am Pennen.|Der hat voll gepennt.
    Ich check das nicht.|Ich verstehe das nicht.|Ich raff das nicht.|Kapier ich nicht, ey.
    Wir haben fett gewonnen.|Wir haben deutlich gewonnen.|Wir haben die plattgemacht.|Wir haben voll abgeräumt.
    Der Lehrer war sauer.|Der Lehrer war verärgert.|Der Lehrer ist ausgerastet.|Der Lehrer war voll geladen.
    Lass uns was futtern.|Lass uns etwas essen.|Lass mal was reinhauen.|Komm, wir futtern was.
    Mein Rad ist im Eimer.|Mein Fahrrad ist kaputt.|Mein Rad ist hinüber.|Mein Rad ist voll Schrott.
    Das ist mir schnuppe.|Das ist mir gleichgültig.|Das ist mir wurst.|Das juckt mich nicht.
    Die Party war der Hammer.|Die Feier war sehr schön.|Die Party war mega.|Die Party hat gerockt.
    Ich krieg die Krise.|Das ärgert mich sehr.|Ich raste aus.|Ich dreh gleich durch.
    Wo ist das Klo?|Wo ist die Toilette?|Wo kann ich hier mal?|Wo ist denn das Klo, Mann?
    Der Film war öde.|Der Film war langweilig.|Der Film war voll lahm.|Der Film war zum Gähnen.
    Ich hab Schiss.|Ich habe Angst.|Ich hab voll Schiss.|Mir geht die Düse.
    Mach mal hinne!|Beeile dich bitte.|Mach schon!|Los, zack, zack!
    Das hab ich verbockt.|Das war mein Fehler.|Das hab ich vergeigt.|Ich hab’s vermasselt.
    Die Bude ist voll klein.|Die Wohnung ist sehr klein.|Die Bude ist winzig, ey.|Die Butze ist klein.
    Der Chef hat gemeckert.|Der Chef hat sich beschwert.|Der Chef war am Meckern.|Der Chef hat rumgemotzt.
    Krieg ich ’ne Cola?|Ich hätte gern eine Cola.|’ne Cola, aber flott!|Mach mir mal ’ne Cola.
    Ich hab das total verpeilt.|Ich habe das vergessen.|Hab ich voll verplant.|War nicht auf dem Schirm.
    Der labert nur.|Er redet sehr viel.|Der quatscht ohne Ende.|Der sabbelt voll.`;
  const SIT = `Du schreibst eine Bewerbung.|Ich freue mich auf Ihre Antwort.|Meldet euch mal!|Hau rein, bis dann!
    Du schreibst deinem besten Freund.|Hey, hast du Zeit?|Sehr geehrter Herr Ben,|Hochachtungsvoll, dein Tom
    Du rufst beim Arzt an.|Guten Tag, ich brauche einen Termin.|Ey, habt ihr was frei?|Jo, ich bin krank.
    Du hältst ein Referat.|Heute spreche ich über Wale.|Also, Wale sind voll krass.|Leute, hört mal her, ey!
    Du schreibst deiner Lehrerin.|Liebe Frau Koch, ich bin heute krank.|Hi, bin krank, tschau.|Yo, komme heute nicht.
    Du sprichst mit deiner Oma.|Hallo Oma, wie geht es dir?|Was geht, Alte?|Sehr geehrte Frau Großmutter,
    Du schreibst der Polizei als Zeuge.|Der Wagen war rot.|Die Karre war rot, Mann.|So ’ne rote Kiste halt.
    Du kaufst beim Bäcker ein.|Zwei Brötchen, bitte.|Gib mal zwei Dinger.|Her mit dem Brot!
    Du schreibst in die Klassengruppe.|Wer hat die Hausaufgaben?|Sehr geehrte Damen und Herren,|Hiermit beantrage ich Hilfe.
    Du hast ein Gespräch wegen einer Ausbildung.|Ich arbeite gern mit Holz.|Holz ist voll mein Ding, Digga.|Äh, keine Ahnung.
    Du schreibst einen Bericht für die Zeitung.|Das Fest besuchten 300 Gäste.|Das Fest war mega voll.|Boah, war da was los!
    Du tröstest eine Freundin.|Das tut mir leid. Ich bin da.|Wir bedauern den Vorfall.|Selbst schuld.
    Du beschwerst dich im Geschäft.|Die Jacke hat leider ein Loch.|Was ist das für ein Schrott?|Ihr habt sie ja nicht alle!
    Du fragst einen Fremden nach dem Weg.|Entschuldigung, wo ist der Bahnhof?|Ey du, Bahnhof?|Sag mal an, wo lang?
    Du gratulierst deinem Bruder.|Alles Gute, du Held!|Wir beglückwünschen Sie herzlich.|Mit freundlichen Grüßen
    Du schreibst an den Bürgermeister.|Sehr geehrter Herr Bürgermeister,|Hallöchen!|Na, Chef?
    Du schreibst eine Inhaltsangabe.|Die Hauptfigur ist verzweifelt.|Die Hauptfigur ist voll am Ende.|Die ist echt fertig mit der Welt.
    Du entschuldigst dich bei der Nachbarin.|Der Lärm tut mir leid.|Chill mal, war doch nichts.|Sorry, aber Pech gehabt.
    Du schreibst im Chat mit Freunden.|Bin gleich da!|Ich werde in Kürze eintreffen.|Mit vorzüglicher Hochachtung
    Du beantwortest eine Frage im Test.|Die Pflanze braucht Licht.|Die Pflanze will halt Sonne, ne.|Ohne Licht ist die tot, Alter.
    Du sprichst am ersten Tag im Praktikum mit der Chefin.|Guten Morgen, was kann ich tun?|Na, was liegt an?|Moin, hab noch gepennt.
    Du sagst im Restaurant, was du möchtest.|Ich hätte gern die Suppe.|Suppe, aber flott!|Ich nehm das Zeug da.
    Du sprichst beim Fußball mit deinem Team.|Los, Leute, weiter!|Ich bitte Sie, schneller zu laufen.|Sehr geehrte Mannschaft,
    Du schreibst einen Leserbrief.|Ich bin anderer Meinung.|So ein Quatsch, ey!|Wer hat sich das denn ausgedacht?
    Du meldest einen Unfall beim Notruf.|In der Bahnhofstraße gab es einen Unfall.|Alter, hier hat’s voll gekracht!|Kommt mal schnell, ey!
    Du schreibst deiner Schwester aus dem Urlaub.|Hier ist es so schön!|Hiermit berichte ich über meine Reise.|Mit freundlichen Grüßen
    Du bedankst dich nach dem Praktikum im Betrieb.|Vielen Dank für die schöne Zeit.|War ganz okay bei euch.|Danke, Leute, haut rein!
    Du fragst in der Bücherei nach einem Buch.|Haben Sie Bücher über Wölfe?|Wo sind hier die Wolfsdinger?|Gib mal was über Wölfe.
    Du sagst deinem Cousin ab.|Ich kann morgen leider nicht.|Ich bedaure, Ihnen absagen zu müssen.|Der Termin entfällt ersatzlos.
    Du stellst dich in der neuen Klasse vor.|Ich heiße Nele und spiele gern Handball.|Ich bin halt Nele, was soll’s.|Hiermit stelle ich mich offiziell vor.`;
  const DJ = [
    ['Welche Sprache ist das?', 0, 'Standardsprache versteht jeder. Dialekt gehört zu einer Gegend. Jugendsprache sprechen vor allem junge Leute.', 'Gude: Dialekt. Digga: Jugendsprache', () => { const [a, s] = ARTT(); return W('Welche Sprache ist das?', [ANAME[a], ...Object.keys(ANAME).filter(k => k !== a).map(k => ANAME[k])], s); }],
    ['Dialektwörter verstehen', 0, 'Viele Dinge heißen in jeder Gegend anders. Das Brötchen heißt auch Weck, Semmel oder Schrippe.', 'babbeln: reden', dialekt],
    ['In Standardsprache sagen', 1, 'Lass lockere Wörter wie „voll“, „krass“ und „Typ“ weg. Schreibe ganze Sätze.', 'Hab kein Bock. Ich habe keine Lust.', saetze(STD, 'Wie heißt das in Standardsprache?')],
    ['Was passt zur Situation?', 1, 'Überlege, mit wem du sprichst. Bei Freunden darf es locker sein, im Beruf und bei Fremden nicht.', 'Bewerbung: Standardsprache', saetze(SIT, 'Welcher Satz passt dazu?')],
  ];

  Object.assign(global.BT_THEMEN, { ws: bau('ws', 'Wortfamilien und Wortbausteine', ['Wort-', 'familie'], WS), sy: bau('sy', 'Ähnliche Wörter und Gegenteile', ['Ähnliche', 'Wörter'], SY), rw: bau('rw', 'Redewendungen und Sprichwörter', ['Sprich-', 'wörter'], RW), dj: bau('dj', 'Dialekt und Standardsprache', ['Dialekt', ''], DJ) });
})(typeof window !== 'undefined' ? window : globalThis);
