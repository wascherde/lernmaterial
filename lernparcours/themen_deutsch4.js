/* Lernparcours – Deutsch, Wortarten: Überblick (wo), Nomen und Artikel (no), Die vier Fälle (vf), Pronomen (pj), Adjektive (ad), Präpositionen (pd), Konjunktionen und Adverbien (kv).
 * Umfang nach den hessischen Lehrplänen Haupt- und Realschule. Alle Sätze neu geschrieben. Bausteine aus themen_sprache.js. Prüfen: pruefe_sprache.js
 */
(function (global) {
  'use strict';
  const { R, Z, halb, mix, topf, on, W, T, bau } = global.BT_SPRACHE;
  const zeilen = z => z.split('\n').map(x => x.trim()).filter(Boolean), teile = z => zeilen(z).map(x => x.split('|'));
  const L = 'Was passt in die Lücke?', wahl = (z, auf = L) => { const t = topf(Array.isArray(z) ? z : teile(z)); return () => { const [s, ...xs] = t(); return W(auf, xs, s); }; };
  const abwechseln = (...fs) => { let n = R(0, 9); return () => fs[n++ % fs.length](); };

  // ============================================================ Überblick
  // Jedes Wort mit seiner Wortart: N Nomen, V Verb, J Adjektiv, A Artikel, R Pronomen, P Präposition, K Konjunktion, D Adverb
  const ART = { N: 'Nomen', V: 'Verb', J: 'Adjektiv', A: 'Artikel', R: 'Pronomen', P: 'Präposition', K: 'Konjunktion', D: 'Adverb' }, DIE = { N: 'das Nomen', V: 'das Verb', J: 'das Adjektiv', A: 'den Artikel', R: 'das Pronomen', P: 'die Präposition', K: 'die Konjunktion', D: 'das Adverb' };
  const SAETZE = zeilen(`Der/A alte/J Hund/N schläft/V heute/D.
    Wir/R spielen/V im/P Garten/N.
    Heute/D regnet/V es/R.
    Die/A kleine/J Katze/N sitzt/V auf/P dem/A Dach/N.
    Mia/N und/K Tom/N tanzen/V gern/D.
    Sie/R trägt/V eine/A rote/J Jacke/N.
    Ich/R esse/V oft/D Obst/N.
    Das/A Buch/N liegt/V unter/P dem/A Bett/N.
    Er/R lacht/V laut/J.
    Morgen/D besuchen/V wir/R unsere/R Oma/N.
    Der/A Zug/N fährt/V nach/P Kassel/N.
    Ich/R bleibe/V hier/D, weil/K es/R schneit/V.
    Ein/A Vogel/N singt/V dort/D.
    Ben/N sucht/V seinen/R Schlüssel/N.
    Die/A Suppe/N ist/V sehr/D heiß/J.
    Wir/R warten/V vor/P der/A Schule/N.
    Das/A Wasser/N ist/V kalt/J, aber/K klar/J.
    Lena/N läuft/V schnell/J zum/P Bus/N.
    Gestern/D fand/V er/R eine/A Münze/N.
    Ohne/P Brille/N sehe/V ich/R nichts/R.
    Opa/N kocht/V, obwohl/K er/R müde/J ist/V.
    Mein/R Bruder/N kommt/V immer/D pünktlich/J.
    Der/A Apfel/N schmeckt/V süß/J.
    Du/R findest/V mich/R draußen/D.
    Kaufst/V du/R Brot/N oder/K Brötchen/N?
    Neben/P dem/A Haus/N steht/V ein/A hoher/J Baum/N.
    Ich/R glaube/V, dass/K sie/R gewinnt/V.
    Die/A Kinder/N bauen/V eine/A große/J Burg/N.
    Abends/D liest/V Papa/N die/A Zeitung/N.
    Nele/N malt/V mit/P bunten/J Stiften/N.
    Er/R wohnt/V jetzt/D in/P Fulda/N.
    Das/A neue/J Rad/N steht/V dort/D.
    Ich/R warte/V, bis/K der/A Bus/N kommt/V.
    Draußen/D ist/V es/R dunkel/J.
    Selten/D isst/V sie/R Fisch/N.
    Wenn/K es/R klingelt/V, bellt/V der/A Hund/N.
    Oben/D wohnt/V eine/A Familie/N.
    Sie/R lacht/V, denn/K der/A Film/N ist/V lustig/J.
    Bald/D beginnen/V die/A Ferien/N.
    Er/R übt/V, damit/K er/R besser/J spielt/V.
    Links/D steht/V ein/A Schrank/N.
    Niemand/R weiß/V, ob/K das/A Spiel/N stattfindet/V.`).map(z => z.split(' ').map(w => { const m = /^([^/]+)\/([A-Z])([.,?!]*)$/.exec(w); if (!m) throw new Error(z); return { w: m[1], a: m[2], z: m[3] }; }));
  const text = S => S.map(x => x.w + x.z).join(' '), ALLE = topf(SAETZE);
  const welche = (arten, falsch) => { const xs = topf(SAETZE.flatMap(S => S.filter(x => arten.includes(x.a) && S.filter(y => y.w === x.w).length === 1).map(x => [S, x]))); return () => { const [S, x] = xs(), f = mix(falsch.split('').filter(a => a !== x.a)).slice(0, 2); return W(`Welche Wortart ist „${x.w}“?`, [ART[x.a], ...f.map(a => ART[a])], text(S)); }; };
  const finde = () => { for (;;) { const S = ALLE(), ks = Object.keys(ART).filter(a => S.filter(x => x.a === a).length === 1); if (!ks.length) continue; const a = Z(ks); return on(`Tippe ${DIE[a]} an.`, { satz: true, wahl: S.map(x => ({ n: x.w + x.z })), l: S.findIndex(x => x.a === a), key: a + text(S) }); } };
  const FEST = 'auf unter neben ohne mit und oder aber weil dass obwohl hier dort heute gestern immer draußen jetzt'.split(' '), BEUGT = 'Hund Katze Haus Baum laufen singen lesen kochen schnell klein kalt süß mein dieser'.split(' ');
  const WO = [
    ['Nomen, Verb, Adjektiv', 0, 'Nomen haben einen Artikel. Verben sagen, was jemand tut. Adjektive sagen, wie etwas ist.', 'der Hund, schlafen, alt', welche('NVJ', 'NVJ')],
    ['Artikel, Pronomen, Präposition', 0, 'Artikel stehen vor einem Nomen. Pronomen ersetzen ein Nomen oder zeigen, wem etwas gehört. Präpositionen sagen oft, wo etwas ist.', 'der, ich, auf', welche('ARP', 'ARP')],
    ['Konjunktion und Adverb', 1, 'Konjunktionen verbinden Wörter und Sätze. Adverbien sagen, wann, wo oder wie etwas geschieht.', 'und, weil: Konjunktion. heute, dort: Adverb.', welche('KD', 'KDP')],
    ['Finde das Wort', 1, 'Gehe den Satz Wort für Wort durch und mache die Proben.', 'Der Hund schläft. Das Verb ist „schläft“.', finde],
    ['Was ändert sich nie?', 1, 'Nomen, Verben, Adjektive und Pronomen haben verschiedene Formen. Präpositionen, Konjunktionen und Adverbien bleiben immer gleich.', 'Hund, Hunde, Hundes – aber immer: auf', () => W('Welches Wort bleibt immer gleich?', [Z(FEST), ...mix(BEUGT).slice(0, 2)])],
  ];

  // ============================================================ Nomen und Artikel
  const GEN = { der: 'Tisch Löffel Mond Garten Schlüssel Koffer Ball Berg Schrank Brief Käse Regen Wald Hammer Spiegel Teppich Zug Fluss Salat Honig'.split(' '), die: 'Lampe Gabel Sonne Tür Uhr Brücke Flasche Hand Insel Karte Milch Nacht Schere Stadt Tasche Wand Butter Schraube Kartoffel Treppe'.split(' '), das: 'Messer Fenster Bett Auto Bild Dach Ei Feuer Glas Hemd Kissen Licht Papier Regal Schiff Tier Wetter Zelt Schwein Eis'.split(' ') };
  const NOM = topf(Object.entries(GEN).flatMap(([a, ws]) => ws.map(w => [w, a]))), EIN = { der: ['ein', 'eine'], die: ['eine', 'ein'], das: ['ein', 'eine'] };
  const artikel = () => { const [w, a] = NOM(); return W('Welcher Artikel passt?', [a, ...['der', 'die', 'das'].filter(x => x !== a)], `__ ${w}`); };
  const UNB = teile(`Im Zimmer steht __ Lampe.|eine|ein|einen
    Ich sehe __ Hund.|einen|ein|eine
    Das ist __ Haus.|ein|eine|einen
    Wir brauchen __ Zelt.|ein|eine|einen
    Mia kauft __ Tasche.|eine|ein|einen
    Opa baut __ Schrank.|einen|ein|eine
    Dort steht __ Baum.|ein|eine|einen
    Tom isst __ Apfel.|einen|ein|eine
    Ich schreibe __ Brief.|einen|ein|eine
    Auf dem Tisch liegt __ Messer.|ein|eine|einen
    Sie öffnet __ Flasche.|eine|ein|einen
    Hier wohnt __ Frau.|eine|ein|einen
    Ben findet __ Schlüssel.|einen|ein|eine
    Wir mieten __ Auto.|ein|eine|einen
    Am Himmel steht __ Stern.|ein|eine|einen
    Lena malt __ Bild.|ein|eine|einen
    Hast du __ Stift für mich?|einen|ein|eine
    Ich brauche __ Pause.|eine|ein|einen
    Da kommt __ Zug.|ein|eine|einen
    Er trägt __ Koffer.|einen|ein|eine
    Papa kocht __ Suppe.|eine|ein|einen
    Im Hof spielt __ Kind.|ein|eine|einen
    Emre hat __ Idee.|eine|ein|einen
    Wir sehen __ Film.|einen|ein|eine
    Auf der Wiese steht __ Kuh.|eine|ein|einen
    Selin schreibt __ Gedicht.|ein|eine|einen
    Wir bauen __ Turm.|einen|ein|eine
    Im Korb liegt __ Ei.|ein|eine|einen
    Opa pflanzt __ Baum.|einen|ein|eine
    Da hängt __ Jacke.|eine|ein|einen
    Ich habe __ Frage.|eine|ein|einen
    Mia zeichnet __ Kreis.|einen|ein|eine`);
  const PLUR = 'Baum|Bäume,Haus|Häuser,Kind|Kinder,Buch|Bücher,Auto|Autos,Blume|Blumen,Tisch|Tische,Stuhl|Stühle,Apfel|Äpfel,Hand|Hände,Maus|Mäuse,Schiff|Schiffe,Glas|Gläser,Foto|Fotos,Katze|Katzen,Bruder|Brüder,Vogel|Vögel,Stadt|Städte,Tasche|Taschen,Bild|Bilder,Zug|Züge,Blatt|Blätter,Brief|Briefe,Ei|Eier,Kuh|Kühe,Nuss|Nüsse,Radio|Radios,Insel|Inseln,Schlüssel|Schlüssel,Messer|Messer,Fenster|Fenster,Lehrer|Lehrer'.split(',').map(x => x.split('|')), PL = topf(PLUR);
  const KNIFF = teile(`__ Heizung|die|der|das
    __ Mädchen|das|die|der
    __ Freiheit|die|der|das
    __ Kätzchen|das|die|der
    __ Freundschaft|die|der|das
    __ Lehrling|der|die|das
    __ Zeitung|die|der|das
    __ Häuschen|das|der|die
    __ Möglichkeit|die|das|der
    __ Schmetterling|der|die|das
    __ Gesundheit|die|der|das
    __ Brötchen|das|die|der
    __ Bäckerei|die|der|das
    __ Frühling|der|die|das
    __ Mannschaft|die|der|das
    __ Märchen|das|die|der
    __ Station|die|der|das
    __ Übung|die|der|das
    __ Bächlein|das|der|die
    __ Rechnung|die|der|das
    __ Flüssigkeit|die|der|das
    __ Kaninchen|das|der|die
    __ Krankheit|die|der|das
    __ Häschen|das|der|die
    __ Wohnung|die|der|das
    __ Zwilling|der|die|das
    __ Säugling|der|die|das
    __ Polizei|die|das|der
    __ Büchlein|das|die|der
    __ Klugheit|die|der|das
    __ Region|die|der|das
    __ Feigling|der|die|das
    __ Hoffnung|die|der|das`);
  const NO = [
    ['der, die oder das', 0, 'Jedes Nomen hat ein Geschlecht. Lerne den Artikel immer gleich mit.', 'der Löffel, die Gabel, das Messer', artikel],
    ['ein, eine, einen', 0, 'der und das werden zu „ein“, die wird zu „eine“. Fragst du „Wen oder was?“, wird aus „der“ das Wort „einen“.', 'der Hund: ein Hund. Ich sehe einen Hund.', wahl(UNB)],
    ['Einzahl und Mehrzahl', 0, 'Setze „viele“ davor. Oft kommt ein Umlaut oder eine Endung dazu, manchmal ändert sich nichts.', 'ein Baum, viele Bäume', () => { const [e, m] = PL(); return T('Schreibe die Mehrzahl.', `ein${/^(Blume|Hand|Maus|Katze|Stadt|Tasche|Kuh|Nuss|Insel)$/.test(e) ? 'e' : ''} ${e}, viele __`, m); }],
    ['Die Endung verrät es', 1, '-ung, -heit, -keit, -schaft, -ei und -ion: die. -chen und -lein: das. -ling: der.', 'die Zeitung, das Mädchen, der Lehrling', wahl(KNIFF, 'Welcher Artikel passt?')],
  ];

  // ============================================================ Die vier Fälle
  // N Nominativ, G Genitiv, D Dativ, A Akkusativ; [ ] ist das gesuchte Satzstück
  const FALL = { N: 'Nominativ', G: 'Genitiv', D: 'Dativ', A: 'Akkusativ' }, FRAGE = { N: 'Wer oder was?', G: 'Wessen?', D: 'Wem?', A: 'Wen oder was?' };
  const FAELLE = topf(teile(`N|[Der Hund] bellt laut.
    N|Heute kommt [die neue Lehrerin].
    N|[Das Auto] steht vor dem Haus.
    N|Im Garten spielt [ein Kind].
    N|[Mein Bruder] kocht Nudeln.
    N|Um acht beginnt [der Film].
    N|[Die Katze] fängt eine Maus.
    N|Morgen fährt [der Bus] später.
    N|[Ein Gewitter] zieht auf.
    G|Das Rad [des Jungen] ist neu.
    G|Die Farbe [der Tür] gefällt mir.
    G|Das Dach [des Hauses] ist undicht.
    G|Der Hund [der Nachbarin] heißt Bello.
    G|Am Ende [des Tages] sind alle müde.
    G|Die Regeln [des Spiels] sind einfach.
    G|Der Titel [des Buches] ist lang.
    G|Die Stimme [der Sängerin] ist toll.
    G|Das ist das Zimmer [meiner Schwester].
    D|Ich helfe [dem Mann].
    D|Das Buch gehört [der Lehrerin].
    D|Mia dankt [ihrem Opa].
    D|Der Kuchen schmeckt [den Kindern].
    D|Tom gibt [dem Hund] Wasser.
    D|Die Jacke passt [meiner Mutter].
    D|Wir zeigen [dem Besuch] die Stadt.
    D|Lena schreibt [ihrer Freundin].
    D|Das Spiel gefällt [dem Jungen].
    A|Ich sehe [den Hund].
    A|Ben kauft [einen Apfel].
    A|Wir besuchen [die Großeltern].
    A|Oma liest [die Zeitung].
    A|Der Junge wirft [den Ball].
    A|Sie öffnet [das Fenster].
    A|Papa repariert [den Zaun].
    A|Emre sucht [seinen Schlüssel].
    A|Die Katze fängt [eine Maus].`));
  const stueck = S => /\[(.+)\]/.exec(S)[1], glatt = S => S.replace(/[\[\]]/g, '');
  const FORM = teile(`Ich helfe __ Mann.|dem|den|der
    Wir sehen __ Hund.|den|dem|der
    __ Bus kommt zu spät.|Der|Den|Dem
    Das Fahrrad __ Mädchens ist kaputt.|des|dem|das
    Ich danke __ Lehrerin.|der|die|den
    Ich frage __ Lehrer.|den|dem|der
    Der Ball gehört __ Kind.|dem|das|den
    Ich kenne __ Frau dort.|die|der|dem
    Das Dach __ Schule ist neu.|der|die|den
    Ben wirft __ Ball weg.|den|dem|der
    Die Suppe schmeckt __ Gästen.|den|die|dem
    Papa repariert __ Lampe.|die|der|dem
    Am Ende __ Films weinte sie.|des|dem|den
    Wir folgen __ Weg bis zum See.|dem|den|der
    Ich rufe __ Arzt an.|den|dem|der
    Das Kleid gefällt __ Mutter.|der|die|den
    __ Kinder schlafen schon.|Die|Den|Der
    Ich gebe __ Katze Futter.|der|die|den
    Die Tür __ Zimmers klemmt.|des|dem|das
    Er glaubt __ Freund nicht.|dem|den|der
    Ich trage __ Koffer.|den|dem|der
    Die Blätter __ Baumes sind gelb.|des|dem|den
    Sie antwortet __ Polizisten.|dem|der|des
    Kannst du __ Fenster schließen?|das|dem|des
    Der Name __ Straße ist lang.|der|die|den
    Wir gratulieren __ Gewinnerin.|der|die|den
    Ich besuche __ Onkel.|den|dem|der
    Das Ergebnis überrascht __ Trainer.|den|dem|der
    Ich antworte __ Lehrerin.|der|die|den
    Wir putzen __ Boden.|den|dem|der
    Die Blumen gefallen __ Gast.|dem|den|der
    Am Anfang __ Buches steht ein Bild.|des|dem|den`);
  const GENI = teile(`Das ist das Auto __.|meines Vaters|meinem Vater|von mein Vater
    Das ist __ Jacke.|Toms|Tom seine|dem Tom
    Wegen __ blieben wir zu Hause.|des Regens|den Regen|der Regen
    Ich kenne den Namen __.|der Frau|die Frau|von die Frau
    Das sind die Schuhe __.|meiner Schwester|meine Schwester|von meine Schwester
    Während __ schlief Opa.|des Films|den Film|der Film
    __ Fahrrad ist blau.|Mias|Mia ihr|Der Mia
    Der Motor __ ist kaputt.|des Autos|das Auto|dem Auto
    Trotz __ gingen wir hinaus.|der Kälte|die Kälte|den Kälte
    Das Ende __ war traurig.|der Geschichte|die Geschichte|den Geschichte
    Wir warten am Eingang __.|des Kinos|das Kino|von das Kino
    Der Besitzer __ ist verreist.|des Hundes|der Hund|den Hund
    __ Hund heißt Bello.|Omas|Oma ihr|Der Oma
    Die Farbe __ gefällt mir.|des Kleides|das Kleid|dem Kleid
    Am Anfang __ war sie nervös.|der Prüfung|die Prüfung|den Prüfung
    Statt __ gab es Nudeln.|der Suppe|die Suppe|den Suppe
    Die Räder __ quietschen.|des Zuges|den Zug|dem Zug
    Der Chef __ ist nett.|der Firma|die Firma|den Firma
    __ Katze schläft viel.|Lenas|Lena ihre|Der Lena
    Die Seiten __ sind nass.|des Heftes|das Heft|dem Heft
    Der Preis __ ist hoch.|der Schuhe|die Schuhe|den Schuhe
    Das Lachen __ steckt an.|der Kinder|die Kinder|den Kinder
    Am Rand __ liegt Schnee.|des Weges|der Weg|dem Weg
    Ich lese das Ende __.|des Briefes|den Brief|der Brief
    Die Eltern __ kamen zu Besuch.|meines Freundes|meinem Freund|mein Freund
    Das ist die Meinung __.|des Arztes|der Arzt|den Arzt
    Der Geruch __ war stark.|des Käses|der Käse|dem Käse
    __ Zimmer ist aufgeräumt.|Bens|Ben sein|Dem Ben
    Die Höhe __ beträgt zehn Meter.|des Turms|der Turm|den Turm
    Außerhalb __ ist es ruhig.|der Stadt|die Stadt|den Stadt
    Die Blüten __ duften.|der Rosen|die Rosen|den Rosen
    Der Trainer __ ist streng.|der Mannschaft|die Mannschaft|den Mannschaft`);
  const fall = (X, auf) => () => { const [f, S] = FAELLE(); return W(auf(stueck(S)), [X[f], ...mix(Object.keys(X).filter(k => k !== f)).slice(0, 2).map(k => X[k])], glatt(S)); };
  const VF = [
    ['Die Fragen', 0, 'Jeder Fall hat eine Frage: Wer oder was? Wessen? Wem? Wen oder was?', 'Ich helfe dem Mann. Wem helfe ich?', fall(FRAGE, x => `Wie fragst du nach „${x}“?`)],
    ['Welcher Fall?', 0, 'Wer oder was: Nominativ. Wessen: Genitiv. Wem: Dativ. Wen oder was: Akkusativ.', 'Ich helfe dem Mann. Wem? Dativ.', fall(FALL, x => `In welchem Fall steht „${x}“?`)],
    ['Den richtigen Artikel setzen', 1, 'Stelle zuerst die Frage. Bei „Wem?“ steht dem oder der, bei „Wen?“ steht den, die oder das.', 'Ich helfe dem Mann. Ich sehe den Mann.', wahl(FORM)],
    ['Der Genitiv', 1, 'Frage „Wessen?“. Im Genitiv steht „des“ mit s am Nomen oder „der“. Namen bekommen nur ein s.', 'das Auto meines Vaters, Toms Jacke', wahl(GENI)],
  ];

  // ============================================================ Pronomen
  const PERS = teile(`Tom ist müde. __ geht ins Bett.|Er|Sie|Es
    Mia hat Hunger. __ isst ein Brot.|Sie|Er|Es
    Das Auto ist neu. __ ist rot.|Es|Er|Sie
    Die Lampe ist kaputt. __ leuchtet nicht mehr.|Sie|Er|Es
    Der Tisch ist alt. __ hat nur noch drei Beine.|Er|Es|Sie
    Lena und ich sind Freunde. __ spielen oft zusammen.|Wir|Ihr|Sie
    Ben und Emre lachen. __ haben einen Witz gehört.|Sie|Wir|Er
    Du und Nele kommt mit. __ sitzt hinten.|Ihr|Wir|Sie
    Das Kind weint. __ ist hingefallen.|Es|Er|Sie
    Der Zug ist voll. __ fährt gleich ab.|Er|Sie|Es
    Die Kinder rennen. __ sind spät dran.|Sie|Wir|Es
    Die Suppe ist heiß. __ kommt gerade vom Herd.|Sie|Er|Es
    Das Fenster ist offen. __ klappert.|Es|Sie|Er
    Der Kuchen ist fertig. __ steht auf dem Tisch.|Er|Sie|Es
    Oma ruft an. __ kommt morgen.|Sie|Es|Er
    Das Wetter ist schön. __ bleibt so.|Es|Er|Sie
    Mein Bruder kocht. __ macht Nudeln.|Er|Sie|Es
    Die Blume ist gelb. __ blüht lange.|Sie|Es|Er
    Papa und ich angeln. __ fangen nichts.|Wir|Sie|Ihr
    Der Schlüssel ist weg. __ lag hier.|Er|Es|Sie
    Die Uhr geht falsch. __ geht vor.|Sie|Er|Es
    Das Brot ist frisch. __ liegt im Korb.|Es|Er|Sie
    Emre und ich lernen. __ üben Vokabeln.|Wir|Sie|Ihr
    Der Regen hört auf. __ war sehr stark.|Er|Sie|Es
    Die Schuhe drücken. __ sind zu klein.|Sie|Es|Er
    Das Zelt ist neu. __ steht im Garten.|Es|Er|Sie
    Die Brücke ist gesperrt. __ wird repariert.|Sie|Er|Es
    Du und dein Bruder seid laut. __ stört uns.|Ihr|Wir|Sie
    Der Baum ist alt. __ trägt keine Äpfel mehr.|Er|Es|Sie
    Das Pferd ist schnell. __ gewinnt oft.|Es|Er|Sie`);
  const OBJ = teile(`Tom ist krank. Ich besuche __.|ihn|ihm|er
    Mia hat Geburtstag. Ich gratuliere __.|ihr|sie|ihm
    Da ist der Hund. Siehst du __?|ihn|ihm|er
    Ben braucht Hilfe. Ich helfe __.|ihm|ihn|er
    Oma ist allein. Wir rufen __ an.|sie|ihr|ihm
    Der Ball ist weg. Hast du __?|ihn|ihm|er
    Ich suche dich. Wo finde ich __?|dich|dir|du
    Ich habe Durst. Gibst du __ Wasser?|mir|mich|ich
    Das Kind weint. Tröste __ bitte.|es|ihm|ihn
    Die Kinder warten. Sag __ Bescheid.|ihnen|sie|ihn
    Wir sind hier. Hörst du __?|uns|wir|euch
    Ihr seid nett. Ich mag __.|euch|ihr|uns
    Opa ist da. Die Jacke gehört __.|ihm|ihn|er
    Lena ist neu. Zeig __ die Schule.|ihr|sie|ihn
    Der Film ist gut. Ich kenne __.|ihn|ihm|er
    Du hast recht. Ich glaube __.|dir|dich|du
    Ich bin spät. Warte auf __!|mich|mir|ich
    Die Jacke ist schön. Ich nehme __.|sie|ihr|es
    Emre hat gewonnen. Alle feiern __.|ihn|ihm|er
    Die Gäste sind da. Öffne __ die Tür.|ihnen|sie|ihn
    Wir haben Hunger. Kochst du __ etwas?|uns|wir|euch
    Mia kommt auch. Ich fahre mit __.|ihr|sie|ihn
    Das Buch ist toll. Lies __!|es|ihm|ihn
    Ihr habt Zeit. Ich komme zu __.|euch|ihr|uns
    Der Koffer ist schwer. Trägst du __?|ihn|ihm|er
    Meine Eltern feiern. Ich backe __ einen Kuchen.|ihnen|sie|ihn
    Du bist traurig. Was fehlt __?|dir|dich|du
    Ich bin krank. Besuchst du __?|mich|mir|ich
    Papa arbeitet. Störe __ nicht!|ihn|ihm|er
    Das Mädchen ist neu. Wir helfen __.|ihm|es|ihn
    Wir sind allein. Besucht __ doch!|uns|wir|euch
    Die Lampe ist kaputt. Ich repariere __.|sie|ihr|es`);
  const POSS = teile(`Ich suche __ Schlüssel. Er gehört mir.|meinen|deinen|seinen
    Tom fährt mit __ Rad. Es gehört ihm.|seinem|ihrem|meinem
    Mia trägt __ neue Jacke.|ihre|seine|ihr
    Hast du __ Handy dabei?|dein|deine|deinen
    Wir wohnen in __ neuen Haus.|unserem|unser|unseren
    Lena liebt __ Hund.|ihren|seinen|ihr
    Ben vergisst immer __ Brille.|seine|ihre|sein
    Kommt ihr mit __ Eltern?|euren|eure|euer
    Die Kinder räumen __ Tisch ab.|ihren|seinen|ihr
    Ich besuche __ Tante.|meine|mein|meinen
    Oma sucht __ Tasche.|ihre|seine|ihr
    Der Hund frisst __ Futter.|sein|ihr|seine
    Das Kind ruft __ Mutter.|seine|ihre|sein
    Du hast __ Jacke vergessen.|deine|dein|deinen
    Wir warten auf __ Bus.|unseren|unser|unsere
    Papa kocht __ Lieblingsessen.|sein|ihr|seinen
    Die Katze leckt __ Pfote.|ihre|seine|ihr
    Habt ihr __ Hausaufgaben gemacht?|eure|euer|euren
    Selin zeigt __ Bruder das Foto.|ihrem|seinem|ihren
    Ich helfe __ Vater.|meinem|meinen|mein
    Emre putzt __ Schuhe.|seine|ihre|sein
    Die Lehrerin sucht __ Brille.|ihre|seine|ihr
    Nele ruft __ Oma an.|ihre|seine|ihr
    Paul verliert __ Handschuh.|seinen|ihren|sein
    Opa pflegt __ Garten.|seinen|ihren|sein
    Wir packen __ Koffer.|unsere|unser|unserem
    Mama fährt mit __ Auto.|ihrem|seinem|ihren
    Ich putze __ Zähne.|meine|mein|meinem
    Der Junge umarmt __ Hund.|seinen|ihren|sein
    Die Sängerin zeigt __ neues Lied.|ihr|sein|ihre
    Zeigst du mir __ Zimmer?|dein|deine|deinen
    Der Vogel baut __ Nest.|sein|ihr|seine`);
  const RELD = teile(`Das ist der Junge, __ gut singt.|der|die|das
    Ich suche die Tasche, __ hier lag.|die|der|das
    Das ist das Haus, __ verkauft wird.|das|der|die
    Kennst du den Mann, __ dort steht?|der|den|dem
    Das ist der Film, __ ich meine.|den|der|dem
    Wir treffen die Leute, __ nebenan wohnen.|die|den|der
    Das ist die Frau, __ ich geholfen habe.|der|die|dem
    Da ist der Hund, __ du gesucht hast.|den|der|dem
    Das Kind, __ dort spielt, ist mein Bruder.|das|der|die
    Der Stuhl, auf __ du sitzt, wackelt.|dem|den|der
    Die Stadt, in __ ich wohne, ist klein.|der|die|dem
    Das Messer, mit __ ich schneide, ist scharf.|dem|das|den
    __ Jacke hier gefällt mir besser als die dort.|Diese|Dieser|Dieses
    __ Hund hier ist lieb, der andere nicht.|Dieser|Diese|Dieses
    __ Buch hier kenne ich schon.|Dieses|Diese|Dieser
    Ich nehme __ Apfel hier.|diesen|dieser|diesem
    Mit __ Stift hier schreibe ich gern.|diesem|diesen|dieser
    Ich mag die Lieder, __ sie singt.|die|den|das
    Der Freund, __ ich schreibe, wohnt weit weg.|dem|den|der
    In __ Haus hier wohnt niemand.|diesem|dieses|diesen
    Das ist der Berg, __ wir bestiegen haben.|den|dem|der
    __ Kinder hier warten auf den Bus.|Diese|Dieser|Dieses
    Das ist der Lehrer, __ ich gefragt habe.|den|der|dem
    Ich mag die Farbe, __ du gewählt hast.|die|der|das
    Das ist das Kind, __ ich geholfen habe.|dem|das|den
    Die Straße, auf __ wir fahren, ist neu.|der|die|dem
    Der Tisch, __ dort steht, ist aus Holz.|der|den|dem
    __ Film hier war langweilig.|Dieser|Diese|Dieses
    Ich möchte __ Schuhe hier.|diese|dieser|dieses
    Das ist das Lied, __ alle kennen.|das|die|der
    Die Freunde, mit __ ich spiele, sind nett.|denen|die|den
    Auf __ Bank hier sitze ich gern.|dieser|diese|diesem`);
  const ARTP = topf(teile(`P||Ich komme gleich.|Ich
    P||Wir warten hier.|Wir
    P||Kannst du mir helfen?|mir
    P||Er sieht sie.|sie
    P||Das gehört euch.|euch
    P||Ich kenne ihn gut.|ihn
    B||Mein Vater kocht.|Mein
    B||Wo ist deine Jacke?|deine
    B||Sie liebt ihren Hund.|ihren
    B||Unser Haus ist alt.|Unser
    B||Er putzt seine Schuhe.|seine
    B||Ist das euer Auto?|euer
    D||Dieser Film ist gut.|Dieser
    D||Ich nehme diese Hose.|diese
    D||Jener Berg dort ist hoch.|Jener
    D||Mit diesem Bus fahren wir.|diesem
    D||Dieses Lied kenne ich.|Dieses
    L||Das ist der Hund, der bellt.|, der
    L||Die Frau, die singt, ist berühmt.|, die
    L||Das Buch, das ich lese, ist spannend.|, das
    L||Der Ball, den du suchst, liegt hier.|, den
    L||Die Leute, denen wir halfen, waren nett.|, denen
    P||Morgen besucht ihr Oma.|ihr
    P||Das Geschenk ist für dich.|dich
    P||Es gefällt ihnen.|ihnen
    B||Das ist sein Rad.|sein
    B||Wir suchen unseren Ball.|unseren
    D||Diesen Stift brauche ich.|Diesen
    D||Ich wohne in dieser Straße.|dieser
    D||An jenem Tag regnete es.|jenem
    L||Der Zug, der gerade kommt, ist voll.|, der
    L||Die Jacke, die dort hängt, gehört mir.|, die
    L||Das Kind, das weint, ist müde.|, das`)), ARTN = { P: 'Personalpronomen', B: 'Possessivpronomen', D: 'Demonstrativpronomen', L: 'Relativpronomen' };
  const PJ = [
    ['er, sie, es', 0, 'Ein Personalpronomen ersetzt ein Nomen. Schaue auf den Artikel: der wird zu er, die zu sie, das zu es.', 'Der Tisch ist alt. Er wackelt.', wahl(PERS)],
    ['mir oder mich, ihm oder ihn', 1, 'Frage „Wem?“: mir, dir, ihm, ihr. Frage „Wen?“: mich, dich, ihn, sie.', 'Ich helfe ihm. Ich sehe ihn.', wahl(OBJ)],
    ['mein, dein, sein, ihr', 0, 'Possessivpronomen zeigen, wem etwas gehört. Bei einem Jungen steht sein, bei einem Mädchen ihr.', 'Tom und sein Rad, Mia und ihr Rad', wahl(POSS, 'Was passt zur Person im Satz?')],
    ['der, die, das und dieser', 1, 'Ein Relativpronomen passt zum Nomen davor. „Dieser“ zeigt auf etwas Bestimmtes.', 'der Junge, der gut singt', wahl(RELD)],
    ['Welches Pronomen?', 1, 'Person: Personalpronomen. Besitz: Possessivpronomen. Zeigen: Demonstrativpronomen. Nebensatz: Relativpronomen.', 'mein: Possessivpronomen', () => { const [a, , S, w] = ARTP(), n = w.replace(', ', ''); return W(a === 'L' ? `Welches Pronomen ist „${n}“ nach dem Komma?` : `Welches Pronomen ist „${n}“?`, [ARTN[a], ...mix(Object.keys(ARTN).filter(k => k !== a)).slice(0, 2).map(k => ARTN[k])], S); }],
  ];

  // ============================================================ Adjektive
  const REG = 'schnell|schneller|schnellsten,klein|kleiner|kleinsten,schön|schöner|schönsten,laut|lauter|lautesten,leise|leiser|leisesten,hell|heller|hellsten,dick|dicker|dicksten,leicht|leichter|leichtesten,schwer|schwerer|schwersten,tief|tiefer|tiefsten,billig|billiger|billigsten,lustig|lustiger|lustigsten,wild|wilder|wildesten,breit|breiter|breitesten,weich|weicher|weichsten,ruhig|ruhiger|ruhigsten'.split(',').map(x => x.split('|'));
  const UMR = 'alt|älter|ältesten,jung|jünger|jüngsten,groß|größer|größten,lang|länger|längsten,kurz|kürzer|kürzesten,warm|wärmer|wärmsten,kalt|kälter|kältesten,stark|stärker|stärksten,hart|härter|härtesten,klug|klüger|klügsten,arm|ärmer|ärmsten,gut|besser|besten,viel|mehr|meisten,krank|kränker|kränksten,hoch|höher|höchsten,nah|näher|nächsten'.split(',').map(x => x.split('|'));
  const steige = X => { const t = topf(X); return () => { const [a, b, c] = t(); return halb() ? T('Schreibe die Steigerung.', `${a}, __, am ${c}`, b) : T('Schreibe die Steigerung.', `${a}, ${b}, am __`, c); }; };
  const ALSW = teile(`Tom ist größer __ Ben.|als|wie|als wie
    Mia ist so alt __ Lena.|wie|als|als wie
    Der Zug ist schneller __ der Bus.|als|wie|als wie
    Heute ist es so kalt __ gestern.|wie|als|als wie
    Gold ist teurer __ Silber.|als|wie|als wie
    Er läuft so schnell __ ein Profi.|wie|als|als wie
    Der Berg ist höher __ der Turm.|als|wie|als wie
    Die Hose ist genauso lang __ der Rock.|wie|als|als wie
    Mein Koffer ist schwerer __ deiner.|als|wie|als wie
    Das Eis schmeckt besser __ der Kuchen.|als|wie|als wie
    Opa ist doppelt so alt __ Papa.|wie|als|als wie
    Ich lese lieber __ du.|als|wie|als wie
    Der See ist so tief __ das Meer.|wie|als|als wie
    Im Mai ist es wärmer __ im März.|als|wie|als wie
    Emre singt genauso gut __ Selin.|wie|als|als wie
    Ein Wal ist größer __ ein Elefant.|als|wie|als wie
    Das ist nicht so schlimm __ gedacht.|wie|als|als wie
    Dein Zimmer ist heller __ meins.|als|wie|als wie
    Wir haben mehr Punkte __ ihr.|als|wie|als wie
    Nele springt so weit __ Paul.|wie|als|als wie
    Fliegen geht schneller __ fahren.|als|wie|als wie
    Der Test war leichter __ der letzte.|als|wie|als wie
    Sie ist ebenso mutig __ ihr Bruder.|wie|als|als wie
    Hier ist es ruhiger __ in der Stadt.|als|wie|als wie
    Die Ampel ist höher __ das Auto.|als|wie|als wie
    Mein Bruder isst so viel __ zwei.|wie|als|als wie
    Blei ist schwerer __ Holz.|als|wie|als wie
    Das Zimmer ist so dunkel __ ein Keller.|wie|als|als wie
    Selin rechnet schneller __ ich.|als|wie|als wie
    Der Hund ist so groß __ ein Pony.|wie|als|als wie
    Im Norden ist es windiger __ hier.|als|wie|als wie
    Der Film war genauso lustig __ das Buch.|wie|als|als wie`);
  const ENDU = teile(`Das ist ein __ Hund.|kleiner|kleines|kleine
    Ich sehe einen __ Hund.|kleinen|kleiner|kleines
    Sie trägt eine __ Jacke.|rote|roter|rotes
    Wir haben ein __ Auto.|neues|neuer|neue
    Der __ Mann lacht.|alte|alter|altes
    Ich helfe dem __ Mann.|alten|alte|alter
    Das __ Buch gefällt mir.|dicke|dickes|dicker
    Er trinkt __ Tee.|heißen|heißer|heiße
    Mit einem __ Messer schneide ich Brot.|scharfen|scharfes|scharfer
    Die __ Katze schläft.|schwarze|schwarzer|schwarzes
    Das ist __ Wasser.|kaltes|kalter|kalte
    Ich kaufe eine __ Lampe.|helle|heller|helles
    Oma backt einen __ Kuchen.|leckeren|leckerer|leckeres
    Die __ Kinder spielen.|kleinen|kleine|kleiner
    Ein __ Baum steht im Hof.|hoher|hohes|hohe
    Wir wohnen in einer __ Stadt.|großen|große|großer
    Das war ein __ Spiel.|spannendes|spannender|spannende
    Mia liest ein __ Gedicht.|kurzes|kurzer|kurze
    Auf dem __ Weg liegt Schnee.|langen|lange|langer
    Der __ Sturm zerstörte das Dach.|starke|starker|starkes
    Ich mag __ Musik.|laute|lauter|lautes
    Papa hat __ Haare.|graue|grauen|grauer
    Sie wirft den __ Stein ins Wasser.|flachen|flache|flacher
    Das __ Mädchen gewinnt.|schnelle|schnelles|schneller
    Wir sitzen an einem __ Tisch.|runden|runder|rundes
    Ein __ Kind weint.|kleines|kleiner|kleine
    Ich lese den __ Brief.|langen|langer|lange
    Die __ Blumen duften.|gelben|gelbe|gelber
    Er hat einen __ Koffer.|schweren|schwerer|schweres
    Sie wohnt in dem __ Haus.|grünen|grüne|grünes
    Das ist eine __ Idee.|gute|guter|gutes
    __ Regen fällt auf das Dach.|Starker|Starkes|Starke`);
  const AD = [
    ['Steigern', 0, 'Beim Vergleichen kommt -er dazu, in der höchsten Stufe -sten oder -esten.', 'schnell, schneller, am schnellsten', steige(REG)],
    ['Besondere Steigerung', 1, 'Aus a, o und u wird oft ä, ö und ü. Einige Wörter ändern sich ganz.', 'alt, älter, am ältesten; gut, besser, am besten', steige(UMR)],
    ['als oder wie', 0, 'Bei einem Unterschied steht „als“. Ist etwas gleich, steht „wie“.', 'größer als Ben, so groß wie Ben', wahl(ALSW)],
    ['Die richtige Endung', 1, 'Die Endung richtet sich nach dem Nomen und dem Artikel davor.', 'ein kleiner Hund, der kleine Hund', wahl(ENDU)],
  ];

  // ============================================================ Präpositionen
  const ORT = teile(`Die Lampe hängt __ dem Tisch. Ihr Licht scheint hinunter.|über|unter|in
    Der Hund liegt __ dem Tisch und wartet auf Krümel.|unter|über|zwischen
    Die Milch bleibt __ Kühlschrank kalt.|im|am|auf
    Das Bild hängt __ der Wand.|an|in|unter
    Ich sitze __ Tom und Mia. Einer ist links, eine rechts.|zwischen|über|in
    Der Bus hält __ der Schule. Ich gehe gleich hinein.|vor|in|über
    Das Buch liegt __ dem Tisch. Ich sehe es sofort.|auf|unter|in
    Wir fahren __ Berlin.|nach|zu|in
    Ich gehe __ Arzt.|zum|nach|im
    Die Katze versteckt sich __ dem Sofa. Man sieht nur den Schwanz.|hinter|auf|in
    Wir treffen uns __ acht Uhr.|um|am|im
    Ich habe __ Montag Training.|am|im|um
    Mein Geburtstag ist __ Mai.|im|am|um
    __ dem Essen waschen wir uns die Hände.|Vor|In|Auf
    Er geht __ Schirm in den Regen und wird nass.|ohne|mit|für
    Das Geschenk ist __ dich.|für|ohne|gegen
    Wir laufen __ den Wald bis zur anderen Seite.|durch|auf|an
    Der Ball fliegt __ das Fenster. Es zerbricht.|gegen|für|ohne
    Sie schneidet das Brot __ einem Messer.|mit|ohne|für
    Ich bleibe __ zwölf Uhr hier, dann gehe ich.|bis|seit|ab
    __ zwei Jahren spielt er Gitarre, und er übt noch immer.|Seit|Bis|Um
    Sie kommt __ der Schweiz.|aus|nach|bei
    Opa wohnt __ uns im Haus.|bei|aus|nach
    Es regnete stark. __ des Regens spielten wir weiter.|Trotz|Ohne|Seit
    Der Hund rennt __ das Haus herum.|um|für|ohne
    Die Schuhe stehen __ der Tür, nicht draußen.|hinter|über|um
    Ich treffe dich __ Bahnhof.|am|nach|um
    Wir haben __ Winter Ferien.|im|um|am
    Der Brief kommt __ meiner Tante.|von|für|gegen
    Sie fährt __ dem Rad zur Schule.|mit|ohne|durch
    Der Schwimmer springt __ Wasser.|ins|am|auf
    __ der Schule gehe ich gleich nach Hause.|Nach|Aus|Um`);
  const WOW = teile(`Ich lege das Buch auf __ Tisch.|den|dem|der
    Das Buch liegt auf __ Tisch.|dem|den|der
    Wir gehen in __ Schule.|die|der|den
    Wir sind in __ Schule.|der|die|dem
    Sie hängt das Bild an __ Wand.|die|der|dem
    Das Bild hängt an __ Wand.|der|die|den
    Ich schiebe den Koffer unter __ Bett.|das|dem|den
    Der Koffer liegt unter __ Bett.|dem|das|den
    Stell die Tasse neben __ Teller.|den|dem|der
    Die Tasse steht neben __ Teller.|dem|den|der
    Er setzt sich zwischen __ Kinder.|die|der|dem
    Er sitzt zwischen __ Kindern.|den|die|dem
    Setz die Katze auf __ Sofa.|das|dem|den
    Die Katze liegt auf __ Sofa.|dem|das|den
    Ich stelle das Rad vor __ Haus.|das|dem|den
    Das Rad steht vor __ Haus.|dem|das|den
    Papa fährt das Auto in __ Garage.|die|der|den
    Das Auto steht in __ Garage.|der|die|dem
    Der Vogel fliegt über __ See.|den|der|des
    Nebel liegt über __ See.|dem|den|der
    Wirf den Müll in __ Eimer!|den|dem|der
    Der Müll ist in __ Eimer.|dem|den|der
    Sie stellt sich hinter __ Baum.|den|dem|der
    Sie steht hinter __ Baum.|dem|den|der
    Leg den Brief in __ Schublade.|die|der|den
    Der Brief ist in __ Schublade.|der|die|dem
    Ich setze mich an __ Tisch.|den|dem|der
    Ich sitze an __ Tisch.|dem|den|der
    Stell die Schuhe vor __ Tür.|die|der|dem
    Die Schuhe stehen vor __ Tür.|der|die|den
    Häng die Jacke über __ Stuhl.|den|dem|der
    Die Jacke hängt über __ Stuhl.|dem|den|der`);
  const FESTF = teile(`Ich fahre mit __ Bus.|dem|den|der
    Das Geschenk ist für __ Vater.|den|dem|der
    Wir gehen durch __ Tunnel.|den|dem|der
    Nach __ Schule essen wir.|der|die|den
    Sie kommt aus __ Haus.|dem|das|den
    Er geht ohne __ Hund spazieren.|den|dem|der
    Ich wohne bei __ Großeltern.|den|die|dem
    Seit __ Sommer schwimmt sie im Verein.|dem|den|der
    Das Auto fährt gegen __ Zaun.|den|dem|der
    Der Brief ist von __ Tante.|der|die|den
    Wir sitzen um __ Feuer.|das|dem|den
    Zu __ Kuchen gibt es Sahne.|dem|den|der
    Mit __ Schere schneidest du Papier.|der|die|den
    Für __ Reise brauche ich einen Koffer.|die|der|dem
    Nach __ Film gehen wir heim.|dem|den|der
    Ohne __ Brille sehe ich nichts.|die|der|dem
    Aus __ Flasche tropft Wasser.|der|die|dem
    Durch __ Fenster sieht man den Berg.|das|dem|den
    Bei __ Spiel verletzte er sich.|dem|das|den
    Gegen __ Mannschaft haben wir verloren.|die|der|dem
    Von __ Turm siehst du die ganze Stadt.|dem|den|der
    Mit __ Freunden macht es mehr Spaß.|den|die|dem
    Seit __ Unfall fährt er vorsichtig.|dem|den|der
    Wir laufen um __ See.|den|dem|der
    Bei __ Arzt warten viele Leute.|dem|den|der
    Das Paket ist für __ Nachbarin.|die|der|dem
    Aus __ Fenster schaut eine Katze.|dem|das|den
    Durch __ Tür kommt kalte Luft.|die|der|dem
    Nach __ Pause geht es weiter.|der|die|den
    Ohne __ Karte finden wir nicht hin.|die|der|dem`);
  const VERBP = teile(`Ich warte __ den Bus.|auf|für|an
    Sie denkt __ ihre Oma.|an|auf|von
    Wir freuen uns __ die Ferien. Sie beginnen morgen.|auf|an|für
    Er interessiert sich __ Autos.|für|auf|an
    Ich erinnere mich __ den Urlaub.|an|auf|von
    Sie träumt __ einer großen Reise.|von|an|für
    Wir sprechen __ das Spiel.|über|an|für
    Kümmerst du dich __ den Hund?|um|für|an
    Er hat Angst __ Spinnen.|vor|für|von
    Ich bitte dich __ Hilfe.|um|für|nach
    Sie fragt __ dem Weg.|nach|für|um
    Der Tee schmeckt __ Minze.|nach|von|für
    Wir nehmen __ dem Turnier teil.|an|bei|in
    Ich ärgere mich __ den Lärm.|über|an|für
    Sie entscheidet sich __ das rote Kleid.|für|auf|an
    Pass __ deine Tasche auf!|auf|für|an
    Er entschuldigt sich __ seinen Fehler.|für|über|an
    Das hängt __ Wetter ab.|vom|am|zum
    Ich bin stolz __ dich.|auf|für|an
    Er gewöhnt sich __ die neue Schule.|an|auf|für
    Die Suppe besteht __ Kartoffeln und Möhren.|aus|von|mit
    Wir beginnen __ der ersten Aufgabe.|mit|an|von
    Sie verabschiedet sich __ ihren Freunden.|von|an|mit
    Sie lacht __ den Witz.|über|an|für
    Ich verlasse mich __ dich.|auf|für|an
    Er leidet __ Kopfschmerzen.|an|auf|für
    Sie bewirbt sich __ eine Stelle.|um|an|von
    Wir suchen __ dem Schlüssel.|nach|um|für
    Er glaubt __ Gespenster.|an|auf|für
    Der Saft riecht __ Erdbeeren.|nach|für|an
    Ich gratuliere dir __ Geburtstag.|zum|am|vom
    Sie nimmt Rücksicht __ andere.|auf|für|an`);
  const PD = [
    ['Wo? Wann? Womit?', 0, 'Präpositionen zeigen, wie Dinge zusammenhängen: Ort, Zeit oder Art.', 'auf dem Tisch, um acht Uhr, mit dem Messer', wahl(ORT)],
    ['Wo oder wohin?', 1, 'Wohin? Dann steht der Akkusativ: auf den Tisch. Wo? Dann steht der Dativ: auf dem Tisch.', 'Ich lege es auf den Tisch. Es liegt auf dem Tisch.', wahl(WOW)],
    ['Immer derselbe Fall', 1, 'Nach mit, nach, bei, seit, von, zu und aus steht der Dativ. Nach für, durch, gegen, ohne und um steht der Akkusativ.', 'mit dem Bus, für den Vater', wahl(FESTF)],
    ['Verben mit Präposition', 1, 'Zu vielen Verben gehört eine feste Präposition. Lerne sie zusammen.', 'warten auf, denken an', wahl(VERBP)],
  ];

  // ============================================================ Konjunktionen und Adverbien
  const KONJ = teile(`Ich esse Brot __ Käse.|und|aber|weil
    Möchtest du Tee __ Kakao?|oder|aber|denn
    Der Film war lang, __ spannend.|aber|oder|ob
    Ich bleibe zu Hause, __ ich krank bin.|weil|aber|oder
    Er ging raus, __ es regnete.|obwohl|damit|ob
    Ich frage mich, __ er kommt.|ob|dass|weil
    Ich glaube, __ er kommt.|dass|ob|damit
    Sie lernt viel, __ sie besteht.|damit|sondern|ob
    Ruf mich an, __ du zu Hause bist.|sobald|damit|ob
    Das ist kein Hund, __ ein Wolf.|sondern|aber|oder
    __ es klingelte, lief der Hund zur Tür.|Als|Ob|Damit
    Wir warten, __ der Regen aufhört.|bis|ob|sondern
    Ich nehme einen Schirm, __ es regnet.|falls|dass|sondern
    Mia liest, __ Tom kocht.|während|sondern|ob
    Wasch dir die Hände, __ du isst.|bevor|ob|dass
    Sie ist müde, __ sie hat schlecht geschlafen.|denn|sondern|oder
    Ich komme nicht heute, __ morgen.|sondern|denn|oder
    __ du Zeit hast, hilf mir bitte.|Wenn|Ob|Dass
    Er lachte, __ ihm nicht zum Lachen war.|obwohl|damit|ob
    Mach das Licht an, __ wir etwas sehen.|damit|obwohl|ob
    Es ist schade, __ du gehst.|dass|ob|damit
    Nimm den Apfel __ die Birne, nicht beides.|oder|und|denn
    __ sie gegessen hatten, gingen sie los.|Nachdem|Damit|Ob
    Ich weiß nicht, __ das stimmt.|ob|damit|sondern
    Ich hoffe, __ es dir gut geht.|dass|ob|damit
    Nimm eine Jacke mit, __ du nicht frierst.|damit|obwohl|ob
    Er hat Hunger, __ er nichts gegessen hat.|weil|sondern|ob
    Wir fahren nicht ans Meer, __ in die Berge.|sondern|denn|ob
    Sie prüft, __ die Tür zu ist.|ob|sondern|denn
    __ ich klein war, hatte ich Angst im Dunkeln.|Als|Damit|Ob
    Räum auf, __ die Gäste kommen.|bevor|ob|dass
    Emre __ Selin spielen zusammen Karten.|und|aber|sondern`);
  const ADVA = topf(teile(`heute|Zeit
    gestern|Zeit
    morgens|Zeit
    bald|Zeit
    oft|Zeit
    nie|Zeit
    immer|Zeit
    jetzt|Zeit
    damals|Zeit
    hier|Ort
    dort|Ort
    draußen|Ort
    oben|Ort
    überall|Ort
    links|Ort
    drinnen|Ort
    nirgends|Ort
    unten|Ort
    deshalb|Grund
    darum|Grund
    deswegen|Grund
    daher|Grund
    gern|Art und Weise
    allein|Art und Weise
    kaum|Art und Weise
    sehr|Art und Weise`)), ADVF = { Zeit: 'Wann oder wie oft?', Ort: 'Wo?', Grund: 'Warum?', 'Art und Weise': 'Wie oder wie sehr?' };
  const ADVS = teile(`Komm schnell, der Hund ist __!|draußen|deshalb|gestern
    Es war __ sehr heiß, heute ist es kühler.|gestern|dort|gern
    Ich bin krank. __ bleibe ich im Bett.|Deshalb|Oben|Gern
    Tom isst __ Pizza. Es ist sein Lieblingsessen.|gern|nirgends|deshalb
    Mein Zimmer ist __, unter dem Dach.|oben|bald|kaum
    Warte noch kurz, ich komme __!|gleich|dort|deshalb
    Ich finde meine Brille __.|nirgends|gestern|sehr
    Der Film war __ gut, ich war begeistert.|sehr|draußen|nirgends
    Er war noch __ am Meer.|nie|darum|oben
    Biege an der Kreuzung __ ab.|links|bald|gern
    Der Bus kam nicht. __ gingen wir zu Fuß.|Darum|Links|Oft
    Im Winter wird es __ um fünf dunkel.|schon|dort|kaum
    Früher gab es keine Handys. __ schrieb man Briefe.|Damals|Oben|Gern
    Es ist neblig, man sieht __ etwas.|kaum|immer|oben
    Opa geht __ spazieren, niemand begleitet ihn.|allein|oben|darum
    Der Schlüssel liegt __ auf dem Tisch, siehst du ihn?|dort|nie|deshalb
    Im Keller, ganz __, steht das alte Rad.|hinten|bald|sehr
    Sie übt jeden Tag. __ spielt sie so gut.|Deshalb|Draußen|Nirgends
    Hier regnet es __, fast jeden Tag.|oft|links|darum
    Nach dem Fest lag __ Müll, in jeder Ecke.|überall|deshalb|nie
    Der Zug fährt __ ab, wir müssen rennen!|gleich|oben|gern
    Ich habe verschlafen. __ kam ich zu spät.|Deshalb|Dort|Immer
    Die Katze sitzt __ auf dem Dach.|oben|unten|darum
    Ich trinke __ Kaffee, er schmeckt mir nicht.|nie|dort|darum
    Tim wohnt __, im selben Haus wie ich.|hier|bald|sehr
    __ war ich im Kino, heute bleibe ich daheim.|Gestern|Gern|Draußen
    Das Wasser ist __ kalt, ich friere.|sehr|dort|nie
    Komm __, hier im Haus ist es warm!|herein|gestern|deshalb
    Sie singt __, das macht ihr Spaß.|gern|nie|darum
    Warte __, geh nicht weg!|hier|damals|sehr`);
  const BAUT = teile(`Ich bleibe hier, __ es heute stark regnet.|weil|denn|deshalb
    Ich bleibe hier, __ es ist kalt.|denn|weil|obwohl
    Es regnet, __ bleibe ich hier.|deshalb|weil|denn
    Mia lacht, __ der Witz gut ist.|weil|denn|deshalb
    Mia lacht, __ der Witz ist gut.|denn|weil|obwohl
    Der Witz ist gut, __ lacht Mia.|deshalb|weil|denn
    Er geht raus, __ es draußen stark schneit.|obwohl|aber|trotzdem
    Es schneit, __ geht er raus.|trotzdem|obwohl|aber
    Ben ist müde, __ liest er weiter.|trotzdem|obwohl|aber
    Ben liest weiter, __ er müde ist.|obwohl|trotzdem|aber
    Ben ist müde, __ er liest weiter.|aber|obwohl|trotzdem
    Wir eilen, __ der Zug gleich fährt.|weil|denn|deshalb
    Wir eilen, __ der Zug fährt gleich.|denn|weil|obwohl
    Der Zug fährt gleich, __ eilen wir.|deshalb|weil|denn
    Sie kauft das Kleid, __ es teuer ist.|obwohl|aber|trotzdem
    Das Kleid ist teuer, __ kauft sie es.|trotzdem|obwohl|aber
    Das Kleid ist teuer, __ sie kauft es.|aber|obwohl|trotzdem
    Emre ist krank, __ kommt er nicht.|deshalb|weil|denn
    Emre kommt nicht, __ er krank ist.|weil|denn|deshalb
    Emre kommt nicht, __ er ist krank.|denn|weil|obwohl
    Lena hat Angst, __ sie springt.|aber|obwohl|trotzdem
    Lena springt, __ sie Angst hat.|obwohl|trotzdem|aber
    Lena hat Angst, __ springt sie.|trotzdem|obwohl|aber
    Das Licht ist aus, __ niemand da ist.|weil|denn|deshalb
    Nele friert, __ zieht sie eine Jacke an.|deshalb|weil|denn
    Nele zieht eine Jacke an, __ sie friert sehr.|denn|weil|obwohl
    Nele zieht eine Jacke an, __ sie sehr friert.|weil|denn|deshalb
    Die Suppe ist kalt, __ isst Opa sie.|trotzdem|obwohl|aber
    Opa isst die Suppe, __ sie kalt ist.|obwohl|trotzdem|aber
    Die Suppe ist kalt, __ Opa isst sie.|aber|obwohl|trotzdem`);
  const KV = [
    ['Konjunktionen', 0, 'Konjunktionen verbinden. Überlege: Ist es ein Grund, ein Gegensatz, eine Bedingung oder eine Frage?', 'weil: Grund. aber: Gegensatz. wenn: Bedingung.', wahl(KONJ)],
    ['Welches Adverb passt?', 0, 'Adverbien sagen genauer, wann, wo, wie oder warum etwas geschieht.', 'Der Hund ist draußen.', wahl(ADVS)],
    ['Ort, Zeit, Art oder Grund', 1, 'Frage nach dem Adverb: Wo? Wann? Wie? Warum?', 'draußen: Wo? Also Ort.', () => { const [w, a] = ADVA(), ks = Object.keys(ADVF), f = mix(ks.filter(k => k !== a)).slice(0, 2); return halb() ? W(`Was sagt das Adverb „${w}“?`, [a, ...f]) : W(`Auf welche Frage antwortet „${w}“?`, [ADVF[a], ...f.map(k => ADVF[k])]); }],
    ['weil, denn, deshalb', 1, 'Schaue auf das Verb. Nach „weil“ und „obwohl“ steht es am Ende. Nach „denn“ und „aber“ folgt ein normaler Satz. Nach „deshalb“ und „trotzdem“ kommt sofort das Verb.', 'weil es kalt ist; denn es ist kalt; deshalb bleibe ich', wahl(BAUT)],
  ];

  Object.assign(global.BT_THEMEN, { wo: bau('wo', 'Wortarten im Überblick', ['Wort-', 'arten'], WO), no: bau('no', 'Nomen und Artikel', ['Nomen', ''], NO), vf: bau('vf', 'Die vier Fälle', ['Vier', 'Fälle'], VF), pj: bau('pj', 'Pronomen', ['Pronomen', ''], PJ), ad: bau('ad', 'Adjektive', ['Adjektive', ''], AD), pd: bau('pd', 'Präpositionen', ['Präpo-', 'sitionen'], PD), kv: bau('kv', 'Konjunktionen und Adverbien', ['Binde-', 'wörter'], KV) });
})(typeof window !== 'undefined' ? window : globalThis);
