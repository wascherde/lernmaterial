/* Lernparcours – Deutsch, Satzbau: Satzarten (se), Subjekt und Prädikat (sj), Objekte (ob), Adverbiale Bestimmungen (av), Attribute (aj), Haupt- und Nebensatz (hs).
 * Umfang nach den hessischen Lehrplänen Haupt- und Realschule. Alle Sätze neu geschrieben. Bausteine aus themen_sprache.js. Prüfen: pruefe_sprache.js
 */
(function (global) {
  'use strict';
  const { R, Z, halb, mix, topf, on, W, bau } = global.BT_SPRACHE;
  const zeilen = z => z.split('\n').map(x => x.trim()).filter(Boolean), teile = z => zeilen(z).map(x => x.split('|'));
  const gr = s => s[0].toUpperCase() + s.slice(1), zwei = a => ({ ...a, zwei: true });
  const lang = a => ({ ...a, zeichen: true });                      // ganze Sätze als Antwort: große Tasten
  const wahl = (z, auf) => { const t = topf(Array.isArray(z) ? z : teile(z)); return () => { const [s, ...xs] = t(); return W(auf, xs, s); }; };
  const saetze = (z, auf) => { const t = topf(teile(z)); return () => { const [s, ...xs] = t(); return lang(W(auf, xs, s)); }; };

  // ------------------------------------------------------------ Sätze mit ihren Satzgliedern
  // S Subjekt, P Prädikat, D Dativobjekt, A Akkusativobjekt, V Objekt mit Präposition, Z Zeit, O Ort, M Art und Weise, G Grund
  const KORPUS = zeilen(`der Hund/S versteckt/P seinen Knochen/A im Garten/O
    Mia/S schenkt/P ihrem Bruder/D ein Buch/A
    wir/S essen/P am Abend/Z Suppe/A
    der Bus/S fährt/P um acht Uhr/Z zur Schule/O
    Opa/S repariert/P den Zaun/A mit einem Hammer/M
    Lena/S hilft/P ihrer Mutter/D in der Küche/O
    das Spiel/S endete/P wegen des Regens/G früher/Z
    die Kinder/S bauen/P im Winter/Z einen Schneemann/A
    Emre/S wartet/P seit einer Stunde/Z auf den Zug/V
    meine Tante/S schreibt/P mir/D jede Woche/Z
    der Lehrer/S erklärt/P den Kindern/D die Aufgabe/A
    ich/S trinke/P morgens/Z einen Tee/A
    die Katze/S schläft/P den ganzen Tag/Z auf dem Sofa/O
    Tom/S dankt/P seinem Freund/D für die Hilfe/V
    das Fahrrad/S gehört/P meiner Schwester/D
    der Trainer/S lobt/P nach dem Spiel/Z die Mannschaft/A
    Selin/S singt/P mit lauter Stimme/M
    die Nachbarn/S feiern/P heute/Z im Hof/O
    Papa/S kocht/P am Sonntag/Z Nudeln/A
    der Zug/S hält/P wegen einer Störung/G im Tunnel/O
    wir/S besuchen/P im Sommer/Z unsere Großeltern/A
    die Ärztin/S gibt/P dem Patienten/D ein Rezept/A
    Ben/S geht/P mit schnellen Schritten/M nach Hause/O
    der Vogel/S baut/P im Baum/O ein Nest/A
    Nele/S denkt/P oft/Z an ihre Oma/V
    das Museum/S öffnet/P um zehn Uhr/Z
    die Feuerwehr/S löscht/P den Brand/A in wenigen Minuten/Z
    ich/S spiele/P jeden Freitag/Z Fußball/A
    der Kellner/S bringt/P den Gästen/D das Essen/A
    die Schüler/S arbeiten/P leise/M an ihren Plakaten/V
    Oma/S pflanzt/P im Frühling/Z Tomaten/A
    der Film/S gefällt/P meinen Eltern/D
    Jonas/S fehlt/P wegen einer Erkältung/G seit Montag/Z
    die Mannschaft/S trainiert/P zweimal pro Woche/Z in der Halle/O
    ein Mann/S zeigt/P dem Touristen/D den Weg/A
    die Sonne/S scheint/P seit gestern/Z
    Mama/S schneidet/P das Brot/A mit einem scharfen Messer/M
    meine Schwester/S hofft/P auf gutes Wetter/V
    der Bäcker/S verkauft/P am Morgen/Z frische Brötchen/A
    Paul/S antwortet/P der Lehrerin/D höflich/M
    viele Leute/S warten/P geduldig/M vor dem Kino/O
    das Kind/S weint/P vor Freude/G
    der Gärtner/S gießt/P abends/Z die Blumen/A
    Lukas/S leiht/P seinem Nachbarn/D eine Leiter/A`).map(z => z.split(/(?<=\/[A-Z]) /).map(x => { const m = /^(.+)\/([A-Z])$/.exec(x); if (!m) throw new Error(z); return { t: m[1], r: m[2] }; }));
  const text = G => gr(G.map(g => g.t).join(' ')) + '.', hat = (...rs) => KORPUS.filter(G => rs.some(r => G.filter(g => g.r === r).length === 1));
  const taste = G => G.map((g, i) => ({ n: (i ? g.t : gr(g.t)) + (i === G.length - 1 ? '.' : '') }));
  // mal das Subjekt vorn, mal eine Angabe: sonst stünde das Subjekt immer an erster Stelle
  const stelle = G => { const k = G.filter(g => 'ZOMGV'.includes(g.r)); if (!k.length || halb(.4)) return G; const v = Z(k); return [v, G[1], G[0], ...G.slice(2).filter(g => g !== v)]; };
  const finde = (rs, auf) => { const t = topf(hat(...rs)); return () => { const G = stelle(t()), r = Z(rs.filter(x => G.filter(g => g.r === x).length === 1)); return on(auf(r), { satz: true, wahl: taste(G), l: G.findIndex(g => g.r === r), key: r + text(G) }); }; };
  const FRAGE = { S: 'Wer oder was?', D: 'Wem?', A: 'Wen oder was?', Z: 'Wann? Wie lange? Wie oft?', O: 'Wo? Wohin?', M: 'Wie? Womit?', G: 'Warum?' };
  const NAME = { S: 'Subjekt', P: 'Prädikat', D: 'Dativobjekt', A: 'Akkusativobjekt', Z: 'Zeit', O: 'Ort', M: 'Art und Weise', G: 'Grund' };
  const stueck = (rs, auf, X, falsch) => { const t = topf(KORPUS.flatMap(G => G.filter(g => rs.includes(g.r)).map(g => [G, g]))); return () => { const [G, g] = t(); return W(auf(g.t), [X[g.r], ...mix([...falsch].filter(x => x !== g.r)).slice(0, 2).map(x => X[x])], text(G)); }; };

  // ============================================================ Satzarten
  const ART = topf(teile(`A|Mia geht heute ins Kino.
    A|Der Hund bellt laut.
    A|Morgen schreiben wir einen Test.
    A|Opa liest die Zeitung.
    A|Im Winter wird es früh dunkel.
    A|Das Essen ist fertig.
    A|Ich habe meinen Schlüssel verloren.
    A|Auf dem Dach sitzt eine Katze.
    A|Gestern hat es geregnet.
    A|Unser Zug fährt um neun Uhr ab.
    A|Die Kinder spielen im Hof.
    F|Kommst du mit ins Kino?
    F|Wo wohnst du?
    F|Hast du Hunger?
    F|Wann beginnt der Film?
    F|Wer hat das Fenster geöffnet?
    F|Ist das dein Fahrrad?
    F|Warum lachst du?
    F|Kannst du mir helfen?
    F|Wie heißt dein Hund?
    F|Geht es dir gut?
    F|Was kostet das Eis?
    U|Komm bitte her!
    U|Mach das Licht aus!
    U|Seid leise!
    U|Öffne bitte das Fenster!
    U|Hilf mir beim Tragen!
    U|Warte auf mich!
    U|Lies den Text genau!
    U|Räumt euer Zimmer auf!
    U|Gib mir bitte das Salz!
    U|Pass auf dich auf!
    U|Geh nicht so schnell!`)), ANAME = { A: 'Aussagesatz', F: 'Fragesatz', U: 'Aufforderungssatz' };
  const FR = topf(teile(`E|Kommst du morgen?
    E|Hast du Geschwister?
    E|Regnet es draußen?
    E|Spielt ihr heute Fußball?
    E|Magst du Pizza?
    E|Ist der Platz frei?
    E|Kann ich dir helfen?
    E|Fährt der Bus noch?
    E|Habt ihr gewonnen?
    E|War der Film gut?
    E|Darf ich kurz stören?
    E|Gehört das dir?
    E|Bist du müde?
    E|Liest du gern?
    E|Wohnt Tom in Lauterbach?
    E|Sind alle da?
    W|Wann kommst du?
    W|Wo liegt mein Heft?
    W|Wer hat angerufen?
    W|Warum weinst du?
    W|Wie spät ist es?
    W|Was machst du da?
    W|Wem gehört die Jacke?
    W|Wohin fahrt ihr?
    W|Welches Buch liest du?
    W|Wie viele Karten brauchst du?
    W|Woher kommt der Lärm?
    W|Wen hast du getroffen?
    W|Wie lange dauert der Film?
    W|Womit schneidest du das?
    W|Wieso ist es so kalt?
    W|Was gibt es zu essen?`));
  const VST = topf(teile(`Der Hund [bellt] laut.|2
    Heute [kommt] Oma.|2
    [Kommst] du mit?|1
    Im Garten [spielen] die Kinder.|2
    [Mach] die Tür zu!|1
    Wann [beginnt] der Film?|2
    [Hast] du Zeit?|1
    Mein Bruder [liest] gern.|2
    Jeden Abend [lese] ich ein Buch.|2
    [Hilf] mir bitte!|1
    Wo [liegt] dein Heft?|2
    [Regnet] es noch?|1
    Nach der Schule [essen] wir.|2
    [Öffnet] eure Bücher!|1
    Die Lehrerin [erklärt] die Aufgabe.|2
    [Ist] das dein Ernst?|1
    Wer [hat] gewonnen?|2
    [Warte] auf mich!|1
    Gestern [war] es kalt.|2
    [Spielt] ihr mit?|1
    Warum [lachst] du?|2
    [Seid] bitte leise!|1
    Auf dem Tisch [steht] eine Lampe.|2
    [Magst] du Käse?|1
    Der kleine Junge [weint].|2
    [Lies] den Text!|1
    Am Montag [beginnt] die Schule.|2
    [Gehört] das dir?|1
    Die Katze [schläft] im Korb.|2
    [Kann] ich gehen?|1`));
  const BAU3 = topf(teile(`Tom|kommt|heute|F
    Mia|spielt|Fußball|F
    der Film|beginnt|um acht|F
    es|regnet|draußen|F
    Lena|wohnt|in Fulda|F
    die Suppe|schmeckt|gut|F
    der Zug|hält|hier|F
    Opa|schläft|noch|F
    ihr|geht|ins Kino|F
    das Buch|gehört|dir|F
    Emre|hat|einen Hund|F
    die Läden|schließen|um sechs|F
    wir|fahren|morgen|F
    das Fenster|ist|offen|F
    du|magst|Pizza|F
    du|hilfst|mir|U|Hilf
    du|wartest|hier|U|Warte
    du|liest|den Text|U|Lies
    du|öffnest|das Fenster|U|Öffne
    du|kommst|zu mir|U|Komm
    ihr|seid|leise|U|Seid
    du|gibst|mir das Buch|U|Gib
    ihr|holt|eure Hefte|U|Holt
    du|nimmst|den Bus|U|Nimm
    du|gehst|nach Hause|U|Geh
    ihr|hört|genau zu|U|Hört
    du|isst|deine Suppe|U|Iss
    du|schreibst|deinen Namen|U|Schreibe
    ihr|stellt|die Stühle hoch|U|Stellt
    du|sprichst|lauter|U|Sprich`));
  const forme = () => { const [s, v, r, a, im] = BAU3(), aus = `${gr(s)} ${v} ${r}.`, frage = `${gr(v)} ${s} ${r}?`, verdreht = `${gr(s)} ${r} ${v}${a === 'F' ? '?' : '!'}`;
    return lang(a === 'F' ? W('Welcher Satz ist die passende Frage?', [frage, verdreht, `${gr(r)} ${v} ${s}.`], aus) : W('Welcher Satz ist die passende Aufforderung?', [`${im} ${r}!`, frage, verdreht], aus)); };
  const SE = [
    ['Aussage, Frage, Aufforderung', 0, 'Ein Aussagesatz teilt etwas mit, ein Fragesatz fragt, ein Aufforderungssatz sagt, was jemand tun soll.', 'Mia kommt. Kommt Mia? Komm her!', () => { const [a, s] = ART(); return W('Welche Satzart ist das?', [ANAME[a], ...Object.keys(ANAME).filter(k => k !== a).map(k => ANAME[k])], s); }],
    ['Zwei Arten von Fragen', 0, 'Kannst du mit Ja oder Nein antworten, ist es eine Entscheidungsfrage. Beginnt die Frage mit einem W-Wort, ist es eine Ergänzungsfrage.', 'Kommst du? Wann kommst du?', () => { const [a, s] = FR(), x = ['Entscheidungsfrage', 'Ergänzungsfrage']; return zwei(W('Welche Art von Frage ist das?', a === 'E' ? x : x.reverse(), s)); }],
    ['Wo steht das Verb?', 1, 'Zähle die Satzglieder. In Aussagesätzen steht das Verb an zweiter Stelle, auch nach W-Wörtern. Bei anderen Fragen und bei Aufforderungen steht es vorn.', 'Im Garten spielen die Kinder. Zweite Stelle', () => { const [s, n] = VST(), v = /\[(.+)\]/.exec(s)[1], x = ['an erster Stelle', 'an zweiter Stelle']; return W(`Wo steht das Verb „${v}“?`, [...(n === '1' ? x : x.reverse()), 'am Ende'], s.replace(/[\[\]]/g, '')); }],
    ['Sätze umformen', 1, 'Für eine Frage stellst du das Verb an den Anfang. Bei einer Aufforderung steht die Befehlsform vorn, „du“ und „ihr“ fallen weg.', 'Tom kommt heute. Kommt Tom heute?', forme],
  ];

  // ============================================================ Subjekt und Prädikat
  const ALLE = topf(KORPUS), ZAHL = { 2: 'zwei', 3: 'drei', 4: 'vier', 5: 'fünf' };
  const umstellen = () => { const G = ALLE(), ks = G.filter(g => !'SP'.includes(g.r)), v = Z(ks), S = G.find(g => g.r === 'S').t, P = G.find(g => g.r === 'P').t, rest = ks.filter(g => g !== v).map(g => g.t).join(' '), R1 = rest ? ' ' + rest : '';
    return lang(W(`Stelle den Satz um. Beginne mit „${v.t}“.`, [`${gr(v.t)} ${P} ${S}${R1}.`, `${gr(v.t)} ${S} ${P}${R1}.`, rest ? `${gr(v.t)}${R1} ${S} ${P}.` : `${gr(S)} ${v.t} ${P}.`], text(G))); };
  const TEIL = topf(teile(`Mia [ruft] ihre Oma _an_.
    Der Zug [fährt] um acht Uhr _ab_.
    Ich [habe] meinen Schlüssel _verloren_.
    Wir [werden] morgen _gewinnen_.
    Tom [steht] jeden Tag früh _auf_.
    Die Kinder [haben] im Hof _gespielt_.
    Du [musst] dein Zimmer _aufräumen_.
    Papa [macht] das Licht _aus_.
    Der Film [hat] um acht Uhr _begonnen_.
    Lena [kann] sehr gut _schwimmen_.
    Wir [sind] nach Hause _gegangen_.
    Die Lehrerin [teilt] die Hefte _aus_.
    Opa [will] im Garten _arbeiten_.
    Das Flugzeug [kommt] pünktlich _an_.
    Emre [hat] gestern _gekocht_.
    Ich [lade] meine Freunde _ein_.
    Der Hund [ist] über den Zaun _gesprungen_.
    Ihr [dürft] heute länger _bleiben_.
    Selin [zieht] ihre Jacke _an_.
    Morgen [wird] es den ganzen Tag _regnen_.
    Nele [bringt] das Buch _zurück_.
    Die Mannschaft [soll] am Samstag _spielen_.
    Ben [hört] seinem Freund _zu_.
    Oma [hat] einen Kuchen _gebacken_.
    Der Kurs [findet] am Montag _statt_.
    Im Winter [können] wir Schlitten _fahren_.
    Paul [schaltet] den Fernseher _ein_.
    Meine Tante [ist] nach Hamburg _gezogen_.
    Ich [gebe] dir das Geld _zurück_.
    Die Gäste [wollen] im Garten _essen_.
    Der Bus [hält] vor der Schule _an_.
    Jonas [hat] die Frage nicht _verstanden_.`).map(x => x[0]));
  const teil2 = () => { const s = TEIL(), v = /\[(.+)\]/.exec(s)[1], ws = s.replace(/[\[\]]/g, '').split(' '), l = ws.findIndex(w => w.startsWith('_')); return on(`Ein Teil des Prädikats ist „${v}“. Tippe den anderen Teil an.`, { satz: true, wahl: ws.map(w => ({ n: w.replace(/_/g, '') })), l, key: 't' + s }); };
  const SJ = [
    ['Satzglieder zählen', 0, 'Stelle den Satz um. Was dabei zusammenbleibt, ist ein Satzglied.', 'Mia | liest | im Garten: drei Satzglieder', () => { const G = stelle(ALLE()), n = G.length; return W('Wie viele Satzglieder hat der Satz?', [ZAHL[n], ...mix([2, 3, 4, 5].filter(x => x !== n)).slice(0, 2).map(x => ZAHL[x])], text(G)); }],
    ['Das Subjekt finden', 0, 'Frage „Wer oder was?“. Die Antwort ist das Subjekt.', 'Der Hund bellt. Wer oder was bellt? Der Hund', finde(['S'], () => 'Tippe das Subjekt an.')],
    ['Das Prädikat finden', 0, 'Das Prädikat ist das Verb im Satz. Frage: Was tut das Subjekt?', 'Der Hund bellt laut. Prädikat: bellt', finde(['P'], () => 'Tippe das Prädikat an.')],
    ['Prädikat aus zwei Teilen', 1, 'Ein Prädikat kann zwei Teile haben. Der zweite Teil steht meistens am Ende.', 'Mia ruft ihre Oma an. Prädikat: ruft … an', teil2],
    ['Sätze umstellen', 1, 'Stelle ein anderes Satzglied an den Anfang. Das Verb bleibt an der zweiten Stelle.', 'Heute spielt Mia im Garten.', umstellen],
  ];

  // ============================================================ Objekte
  const PRAE = teile(`Mia wartet [auf den Bus].|Worauf?|Wo?|Wem?
    Ich denke [an die Ferien].|Woran?|Wann?|Wen?
    Wir sprechen [über das Spiel].|Worüber?|Wo?|Wem?
    Tom freut sich [auf das Fest].|Worauf?|Wann?|Wem?
    Er träumt [von einer Reise].|Wovon?|Woher?|Wen?
    Lena fragt [nach dem Weg].|Wonach?|Wohin?|Wem?
    Oma kümmert sich [um den Hund].|Um wen?|Wo?|Wem?
    Das Kind hat Angst [vor Spinnen].|Wovor?|Wo?|Wem?
    Ich verlasse mich [auf dich].|Auf wen?|Wo?|Wem?
    Wir bitten [um Ruhe].|Worum?|Wo?|Wem?
    Opa erzählt [von seiner Jugend].|Wovon?|Wann?|Wen?
    Selin interessiert sich [für Sport].|Wofür?|Warum?|Wem?
    Die Klasse nimmt [am Turnier] teil.|Woran?|Wo?|Wen?
    Ben ärgert sich [über den Lärm].|Worüber?|Wo?|Wen?
    Der Tee schmeckt [nach Minze].|Wonach?|Wohin?|Wem?
    Ich danke dir [für das Geschenk].|Wofür?|Warum?|Wen?
    Sie denkt oft [an ihre Oma].|An wen?|Wo?|Wem?
    Er schreibt [an einem Roman].|Woran?|Wo?|Wen?
    Emre spricht [mit seinem Lehrer].|Mit wem?|Womit?|Wen?
    Wir beginnen [mit der ersten Aufgabe].|Womit?|Wann?|Wen?
    Die Suppe besteht [aus Kartoffeln].|Woraus?|Woher?|Wen?
    Nele erinnert sich [an den Urlaub].|Woran?|Wann?|Wem?
    Der Hund gehorcht nicht, er hört nur [auf Papa].|Auf wen?|Wo?|Was?
    Sie lacht [über den Witz].|Worüber?|Wo?|Wem?
    Paul entscheidet sich [für das blaue Rad].|Wofür?|Warum?|Wem?
    Alle hoffen [auf gutes Wetter].|Worauf?|Wann?|Wem?
    Der Erfolg hängt [vom Training] ab.|Wovon?|Woher?|Wen?
    Ich zweifle [an seiner Antwort].|Woran?|Wo?|Wen?
    Jonas entschuldigt sich [bei seiner Schwester].|Bei wem?|Wo?|Wen?
    Mama sorgt [für Ordnung].|Wofür?|Warum?|Wem?`);
  const PRO = topf(PRAE);
  const OB = [
    ['Nach Objekten fragen', 0, 'Frage mit dem Subjekt und dem Verb: „Wem?“ oder „Wen oder was?“.', 'Mia hilft ihrem Opa. Wem hilft Mia?', stueck(['D', 'A', 'S'], t => `Wie fragst du nach „${t}“?`, FRAGE, 'SDA')],
    ['Dativobjekt und Akkusativobjekt', 0, 'Wem? Das ist das Dativobjekt. Wen oder was? Das ist das Akkusativobjekt.', 'Mia schenkt ihrem Bruder (Wem?) ein Buch (Was?).', stueck(['D', 'A', 'S'], t => `Was ist „${t}“?`, NAME, 'SDA')],
    ['Das Objekt finden', 1, 'Frage nach dem gesuchten Objekt und tippe auf die Antwort.', 'Tom dankt seinem Freund. Wem? Dativobjekt', finde(['D', 'A'], r => `Tippe das ${NAME[r]} an.`)],
    ['Objekt mit Präposition', 1, 'Manche Objekte beginnen mit einer Präposition. Dann steckt sie auch in der Frage: Worauf? An wen?', 'Mia wartet auf den Bus. Worauf wartet sie?', () => { const [s, ...xs] = PRO(), m = /\[(.+)\]/.exec(s)[1]; return W(`Wie fragst du nach „${m}“?`, xs, s.replace(/[\[\]]/g, '')); }],
  ];

  // ============================================================ Adverbiale Bestimmungen
  const ADV = { Z: 'Adverbiale der Zeit', O: 'Adverbiale des Ortes', M: 'Adverbiale der Art und Weise', G: 'Adverbiale des Grundes' }, AFR = { Z: 'der Zeit', O: 'des Ortes', M: 'der Art und Weise', G: 'des Grundes' };
  const MEHR = zeilen(`G|[Wegen des Nebels] landete das Flugzeug später.
    G|Lena blieb [wegen ihrer Erkältung] zu Hause.
    G|[Aus Angst] versteckte sich die Katze.
    G|Er wurde rot [vor Wut].
    G|[Wegen der Hitze] fiel der Unterricht aus.
    G|Sie half ihm [aus Mitleid].
    G|[Vor Freude] sprang er in die Luft.
    G|Der Zug stand [wegen eines Unfalls] lange still.
    M|Der Junge öffnet [vorsichtig] die Tür.
    M|Wir fahren [mit dem Bus] in die Stadt.
    M|[Mit großer Mühe] hob er die Kiste hoch.
    M|Die Schnecke kriecht [langsam] über den Weg.
    M|Sie malt das Bild [mit Wasserfarben].
    M|[Leise] schlich er aus dem Zimmer.
    O|[Hinter dem Haus] steht ein Apfelbaum.
    O|Wir wandern [auf den Berg].
    O|[In Lauterbach] gibt es ein Museum.
    O|Der Ball rollt [unter das Auto].
    Z|[Vor dem Essen] waschen wir uns die Hände.
    Z|Der Laden schließt [in einer halben Stunde].
    Z|[Letzte Woche] hatten wir frei.
    Z|Sie lernte [drei Stunden lang].`).map(x => x.split('|'));
  const ADVS = [...KORPUS.flatMap(G => G.filter(g => 'ZOMG'.includes(g.r)).map(g => [g.r, text(G), g.t])), ...MEHR.map(([r, s]) => [r, s.replace(/[\[\]]/g, ''), /\[(.+)\]/.exec(s)[1]])];
  const gleich = xs => { const t = { Z: 0, O: 0, M: 0, G: 0 }; const T = Object.fromEntries('ZOMG'.split('').map(r => [r, topf(xs.filter(x => x[0] === r))])); let n = R(0, 3); return () => T['ZOMG'[n++ % 4]](); };
  const A1 = gleich(ADVS), A2 = gleich(ADVS), klein = (s, t) => s.startsWith(t) ? t[0].toLowerCase() + t.slice(1) : t;
  const adv = (X, auf, quelle) => () => { const [r, s, t] = quelle(); return W(auf(t), [X[r], ...mix([...'ZOMG'].filter(x => x !== r)).slice(0, 2).map(x => X[x])], s); };
  const ODER = topf(teile(`O|Mia wartet [auf den Bus].
    V|Mia wartet [auf dem Bahnsteig].
    O|Ich denke [an meine Oma].
    V|Die Lampe hängt [an der Decke].
    O|Tom freut sich [über das Geschenk].
    V|Der Vogel fliegt [über das Haus].
    O|Wir sprechen [über den Film].
    V|Wir treffen uns [vor dem Kino].
    O|Das Kind hat Angst [vor dem Hund].
    V|Der Hund liegt [vor der Tür].
    O|Papa repariert [das Rad].
    V|Papa arbeitet [am Abend].
    O|Lena hilft [ihrem Bruder].
    V|Lena tanzt [mit viel Schwung].
    O|Er achtet [auf die Ampel].
    V|Der Ball liegt [auf der Straße].
    O|Sie interessiert sich [für Musik].
    V|Sie übt [jeden Tag].
    O|Ben isst [einen Apfel].
    V|Ben isst [im Garten].
    O|Wir glauben [dem Zeugen].
    V|Wir blieben [wegen des Regens] zu Hause.
    O|Opa erzählt [von früher].
    V|Opa kommt [vom Markt].
    O|Der Lehrer lobt [die Klasse].
    V|Der Lehrer spricht [deutlich].
    O|Nele bittet [um Hilfe].
    V|Nele kommt [um acht Uhr].
    O|Der Hund sucht [seinen Ball].
    V|Der Hund schläft [den ganzen Tag].
    O|Jonas träumt [von einem Hund].
    V|Jonas träumt [in der Nacht].`));
  const AV = [
    ['Wann, wo, wie, warum?', 0, 'Adverbiale Bestimmungen nennen die Umstände. Frage: Wann? Wo? Wie? Warum?', 'Wir essen im Garten. Wo? Im Garten', adv({ Z: 'Wann oder wie lange?', O: 'Wo oder wohin?', M: 'Wie oder womit?', G: 'Warum?' }, t => `Auf welche Frage antwortet „${t}“?`, () => { const [r, s, t] = A1(); return [r, s, klein(s, t)]; })],
    ['Zeit, Ort, Art oder Grund', 0, 'Wann? Zeit. Wo? Ort. Wie? Art und Weise. Warum? Grund.', 'wegen des Regens: Warum? Grund', adv(ADV, t => `Was ist „${t}“?`, () => { const [r, s, t] = A2(); return [r, s, klein(s, t)]; })],
    ['Die Bestimmung finden', 1, 'Stelle die passende Frage und tippe auf die Antwort.', 'Der Bus fährt um acht Uhr. Wann? Um acht Uhr', finde(['Z', 'O', 'M', 'G'], r => `Tippe die adverbiale Bestimmung ${AFR[r]} an.`)],
    ['Objekt oder Bestimmung?', 1, 'Fragst du „Wem?“, „Wen oder was?“ oder „Worauf?“, ist es ein Objekt. Fragst du „Wann?“, „Wo?“, „Wie?“ oder „Warum?“, ist es eine adverbiale Bestimmung.', 'auf den Bus warten: Worauf? Objekt', () => { const [a, s] = ODER(), m = /\[(.+)\]/.exec(s)[1], x = ['Objekt', 'adverbiale Bestimmung']; return zwei(W(`Was ist „${m}“?`, a === 'O' ? x : x.reverse(), s.replace(/[\[\]]/g, ''))); }],
  ];

  // ============================================================ Attribute
  // J Adjektiv, G Genitiv, P mit Präposition, R Relativsatz; [Attribut], {Nomen}
  const ATT = teile(`J|Der [alte] {Baum} steht im Hof.
    J|Sie trägt eine [rote] {Mütze}.
    J|Das [kleine] {Kind} lacht.
    J|Wir kaufen [frisches] {Brot}.
    J|Ein [lauter] {Knall} weckt uns.
    J|Opa fährt ein [blaues] {Auto}.
    J|Der [schnelle] {Läufer} gewinnt.
    J|Ich mag [spannende] {Bücher}.
    G|Das Dach [des Hauses] ist undicht.
    G|Die Tasche [meiner Mutter] ist schwer.
    G|Der Hund [des Nachbarn] bellt oft.
    G|Die Farbe [der Wand] gefällt mir.
    G|Das Ende [des Films] war traurig.
    G|Der Motor [des Busses] ist kaputt.
    G|Die Stimme [der Sängerin] klingt hell.
    G|Das Zimmer [meines Bruders] ist groß.
    P|Der Mann [mit dem Hut] winkt.
    P|Das Haus [am See] ist verkauft.
    P|Die Frau [aus Fulda] kommt heute.
    P|Der Brief [an Oma] liegt dort.
    P|Das Mädchen [mit den Locken] singt.
    P|Die Lampe [über dem Tisch] flackert.
    P|Der Weg [zur Schule] ist gesperrt.
    P|Das Buch [über Wale] ist spannend.
    R|Der Hund, [der dort bellt], gehört Tom.
    R|Das Buch, [das ich lese], ist dick.
    R|Die Frau, [die nebenan wohnt], ist nett.
    R|Der Film, [den wir sahen], war lang.
    R|Die Kinder, [die im Hof spielen], sind laut.
    R|Das Rad, [das dort steht], ist neu.
    R|Der Stuhl, [auf dem du sitzt], wackelt.
    R|Die Jacke, [die ich suche], ist grün.`);
  const AT1 = topf(ATT), ATN = { J: 'Adjektiv', G: 'Genitiv', P: 'mit Präposition', R: 'Relativsatz' }, sauber = s => s.replace(/[\[\]{}]/g, '');
  const NOMEN = topf(teile(`Der alte Baum steht im Hof.|alte|Baum|Hof
    Mia trägt eine rote Mütze.|rote|Mütze|Mia
    Der Hund des Nachbarn bellt im Garten.|des Nachbarn|Hund|Garten
    Die Tasche meiner Mutter liegt im Auto.|meiner Mutter|Tasche|Auto
    Der Mann mit dem Hut wartet am Bahnhof.|mit dem Hut|Mann|Bahnhof
    Das Haus am See gehört meinem Onkel.|am See|Haus|Onkel
    Das Buch, das ich lese, liegt im Schrank.|das ich lese|Buch|Schrank
    Die Frau, die nebenan wohnt, hat einen Hund.|die nebenan wohnt|Frau|Hund
    Im Garten blüht eine gelbe Blume.|gelbe|Blume|Garten
    Die Farbe der Tür passt zum Haus.|der Tür|Farbe|Haus
    Der Junge mit der Brille malt ein Bild.|mit der Brille|Junge|Bild
    Die Kinder essen warme Suppe.|warme|Suppe|Kinder
    Das Dach der Scheune ist voller Schnee.|der Scheune|Dach|Schnee
    Tom repariert sein kaputtes Rad.|kaputtes|Rad|Tom
    Der Weg zum Schloss führt durch den Wald.|zum Schloss|Weg|Wald
    Der Zug, der gerade kommt, fährt nach Kassel.|der gerade kommt|Zug|Kassel
    Auf dem Tisch steht eine große Vase.|große|Vase|Tisch
    Die Stimme der Lehrerin füllt den Raum.|der Lehrerin|Stimme|Raum
    Die Brücke über den Fluss führt zur Stadt.|über den Fluss|Brücke|Stadt
    Das Kind isst einen süßen Apfel.|süßen|Apfel|Kind
    Die Schuhe meines Bruders stehen im Flur.|meines Bruders|Schuhe|Flur
    Der Koffer, den ich packe, ist für die Reise.|den ich packe|Koffer|Reise
    Ein kalter Wind weht über das Feld.|kalter|Wind|Feld
    Das Mädchen mit dem Zopf gibt Tom den Ball.|mit dem Zopf|Mädchen|Ball
    Die Uhr an der Wand zeigt Mia die Zeit.|an der Wand|Uhr|Zeit
    Oma liest den Kindern ein altes Märchen.|altes|Märchen|Kindern
    Der Trainer der Mannschaft sucht den Ball.|der Mannschaft|Trainer|Ball
    Das Foto, das hier hängt, zeigt meinen Opa.|das hier hängt|Foto|Opa
    Der Bäcker verkauft knusprige Brötchen.|knusprige|Brötchen|Bäcker
    Die Blätter des Baumes fallen auf den Weg.|des Baumes|Blätter|Weg`));
  const VERB2 = topf(teile(`Der Hund bellt. Er ist klein.|Der kleine Hund bellt.|Der Hund klein bellt.|Der kleiner Hund bellt.
    Ich lese ein Buch. Es ist dick.|Ich lese ein dickes Buch.|Ich lese ein Buch dick.|Ich lese ein dicke Buch.
    Mia trägt eine Jacke. Sie ist grün.|Mia trägt eine grüne Jacke.|Mia trägt eine Jacke grün.|Mia trägt eine grün Jacke.
    Der Ball rollt weg. Er gehört Tom.|Toms Ball rollt weg.|Tom sein Ball rollt weg.|Der Ball Tom rollt weg.
    Das Rad ist neu. Es gehört meiner Schwester.|Das Rad meiner Schwester ist neu.|Meine Schwester das Rad ist neu.|Das Rad meine Schwester ist neu.
    Die Tür klemmt. Sie gehört zum Auto.|Die Tür des Autos klemmt.|Die Tür das Auto klemmt.|Die Tür dem Auto klemmt.
    Der Mann winkt. Er hat einen Hut.|Der Mann mit dem Hut winkt.|Der Mann dem Hut winkt.|Der Mann winkt dem Hut.
    Das Haus ist alt. Es steht am See.|Das Haus am See ist alt.|Das Haus ist am alten See.|Das am See Haus ist alt.
    Die Frau singt. Sie wohnt nebenan.|Die Frau, die nebenan wohnt, singt.|Die Frau, sie nebenan wohnt, singt.|Die Frau, die wohnt nebenan, singt.
    Der Film war gut. Ich habe ihn gesehen.|Der Film, den ich gesehen habe, war gut.|Der Film, der ich gesehen habe, war gut.|Der Film, den ich habe gesehen, war gut.
    Oma kocht Suppe. Die Suppe ist heiß.|Oma kocht heiße Suppe.|Oma kocht Suppe heiße.|Oma kocht heißer Suppe.
    Wir suchen den Hund. Er ist schwarz.|Wir suchen den schwarzen Hund.|Wir suchen den Hund schwarzen.|Wir suchen den schwarzer Hund.
    Das Kind weint. Es hat eine Mütze.|Das Kind mit der Mütze weint.|Das Kind der Mütze weint.|Das Kind weint mit die Mütze.
    Das Buch ist lustig. Es liegt dort.|Das Buch, das dort liegt, ist lustig.|Das Buch, es dort liegt, ist lustig.|Das Buch, das liegt dort, ist lustig.
    Der Tisch wackelt. Er ist alt.|Der alte Tisch wackelt.|Der Tisch alte wackelt.|Der alter Tisch wackelt.
    Der Hund schläft. Er gehört Mia.|Mias Hund schläft.|Mia ihr Hund schläft.|Der Hund Mia schläft.
    Ich kenne den Jungen. Er singt.|Ich kenne den Jungen, der singt.|Ich kenne den Jungen, den singt.|Ich kenne den Jungen, er singt der.
    Die Lampe flackert. Sie hängt im Flur.|Die Lampe im Flur flackert.|Die im Flur Lampe flackert.|Die Lampe den Flur flackert.
    Papa kauft Äpfel. Sie sind rot.|Papa kauft rote Äpfel.|Papa kauft Äpfel rote.|Papa kauft roten Äpfel.
    Die Stimme ist leise. Sie gehört dem Kind.|Die Stimme des Kindes ist leise.|Die Stimme das Kind ist leise.|Dem Kind die Stimme ist leise.
    Der Stuhl ist weg. Er stand hier.|Der Stuhl, der hier stand, ist weg.|Der Stuhl, der stand hier, ist weg.|Der Stuhl, den hier stand, ist weg.
    Lena hat eine Katze. Die Katze ist weiß.|Lena hat eine weiße Katze.|Lena hat eine Katze weiße.|Lena hat eine weißer Katze.
    Der Junge lacht. Er hat Locken.|Der Junge mit den Locken lacht.|Der Junge den Locken lacht.|Der Junge lacht den Locken.
    Das Auto parkt hier. Es gehört dem Arzt.|Das Auto des Arztes parkt hier.|Das Auto der Arzt parkt hier.|Dem Arzt sein Auto parkt hier.
    Der Bus ist voll. Er fährt nach Fulda.|Der Bus nach Fulda ist voll.|Der nach Fulda Bus ist voll.|Der Bus Fulda ist voll.
    Ich esse eine Birne. Sie ist reif.|Ich esse eine reife Birne.|Ich esse eine Birne reife.|Ich esse eine reifen Birne.
    Die Blumen duften. Ich habe sie gepflückt.|Die Blumen, die ich gepflückt habe, duften.|Die Blumen, sie ich gepflückt habe, duften.|Die Blumen, die ich habe gepflückt, duften.
    Der Lehrer hilft uns. Er ist nett.|Der nette Lehrer hilft uns.|Der Lehrer nette hilft uns.|Der netter Lehrer hilft uns.
    Die Straße ist glatt. Sie führt zum Dorf.|Die Straße zum Dorf ist glatt.|Die zum Dorf Straße ist glatt.|Die Straße das Dorf ist glatt.
    Emre hat einen Koffer. Er ist schwer.|Emre hat einen schweren Koffer.|Emre hat einen Koffer schweren.|Emre hat einen schwerer Koffer.`));
  const AODER = topf(teile(`A|Der Mann [mit dem Hut] winkt.
    B|[Im Garten] spielen die Kinder.
    A|Das Haus [am See] ist alt.
    B|[Am See] baden heute viele Leute.
    A|Die Frau [aus Fulda] lacht.
    B|[Mit dem Bus] fährt Tom zur Schule.
    A|Die Lampe [über dem Tisch] ist neu.
    B|[Über dem Tisch] hängt eine Lampe.
    A|Der Weg [zur Schule] ist lang.
    B|[Zur Schule] läuft Mia zu Fuß.
    A|Die Uhr [an der Wand] geht vor.
    B|[An der Wand] hängt ein Bild.
    A|Das Mädchen [mit der Brille] liest.
    B|[Mit einem Messer] schneidet er Brot.
    A|Der Zug [nach Kassel] ist voll.
    B|[Nach dem Essen] spült Papa ab.
    A|Die Katze [auf dem Dach] miaut.
    B|[Auf dem Dach] sitzt eine Katze.
    A|Der Brief [von Oma] ist da.
    B|[Von Montag an] haben wir frei.
    A|Das Buch [über Hunde] ist gut.
    B|[Wegen des Regens] bleiben wir hier.
    A|Die Tür [zum Keller] klemmt.
    B|[Im Keller] steht ein altes Rad.
    A|Der Junge [neben mir] flüstert.
    B|[Neben mir] sitzt heute Emre.
    A|Die Kinder [aus der Nachbarklasse] singen.
    B|[In der Pause] essen wir Brote.
    A|Das Bild [im Flur] ist schief.
    B|[Im Flur] stehen viele Schuhe.
    A|Die Bank [vor dem Haus] ist nass.
    B|[Vor dem Haus] parkt ein Auto.`));
  const AJ = [
    ['Zu welchem Nomen gehört es?', 0, 'Ein Attribut beschreibt ein Nomen genauer. Frage: Welcher? Welche? Was für ein?', 'der alte Baum: Was für ein Baum? Ein alter.', () => { const [s, a, n, ...f] = NOMEN(); const x = [n, ...f]; return zwei(W(`Was beschreibt „${a}“ genauer?`, x, s)); }],
    ['Vier Arten von Attributen', 0, 'Ein Attribut kann ein Adjektiv sein, im Genitiv stehen, mit einer Präposition beginnen oder ein Relativsatz sein.', 'die rote Mütze, das Dach des Hauses, der Mann mit dem Hut', () => { const [a, s] = AT1(), m = /\[(.+)\]/.exec(s)[1]; return W(`Welche Art von Attribut ist „${m}“?`, [ATN[a], ...mix(Object.keys(ATN).filter(k => k !== a)).slice(0, 2).map(k => ATN[k])], sauber(s)); }],
    ['Attribut oder Satzglied?', 1, 'Stelle den Satz um. Wandert das Stück nur mit seinem Nomen, ist es ein Attribut. Kann es allein vorn stehen, ist es ein Satzglied.', 'Der Mann mit dem Hut winkt. Attribut', () => { const [a, s] = AODER(), m = klein(sauber(s), /\[(.+)\]/.exec(s)[1]), x = ['Attribut', 'eigenes Satzglied']; return zwei(W(`Was ist „${m}“?`, a === 'A' ? x : x.reverse(), sauber(s))); }],
    ['Aus zwei Sätzen wird einer', 1, 'Mache aus dem zweiten Satz ein Attribut. Achte auf die Endung und auf die Stellung.', 'Der Hund bellt. Er ist klein. Der kleine Hund bellt.', () => { const [s, ...xs] = VERB2(); return lang(W('Welcher Satz fasst beide richtig zusammen?', xs, s)); }],
  ];

  // ============================================================ Haupt- und Nebensatz
  // Hauptsatz|Konjunktion|Anfang des Nebensatzes|Verb
  const GEF = teile(`ich bleibe im Bett|weil|ich krank|bin
    wir gehen raus|obwohl|es stark|regnet
    Mia freut sich|dass|du Zeit|hast
    ruf mich an|wenn|du zu Hause|bist
    Tom fragt|ob|das Essen fertig|ist
    Opa liest|während|Oma Suppe|kocht
    ich warte hier|bis|der Bus endlich|kommt
    Lena lernt viel|damit|sie den Test|besteht
    wir essen|sobald|alle ihr Essen|haben
    der Hund bellt|wenn|er einen Fremden|hört
    Ben ist müde|weil|er schlecht|geschlafen hat
    sie lachte laut|als|sie den Witz|hörte
    ich glaube|dass|er das Spiel|gewinnt
    nimm eine Jacke mit|falls|es abends kalt|wird
    Emre spielt weiter|obwohl|sein Knie sehr|schmerzt
    wasch dir die Hände|bevor|du das Brot|isst
    wir gingen nach Hause|nachdem|das Spiel zu Ende|war
    Papa macht Licht|damit|wir etwas|sehen
    ich weiß nicht|ob|der Laden noch offen|hat
    Selin ist froh|dass|die Ferien lang|sind
    das Kind weint|weil|es seinen Ball|sucht
    wir sparen Geld|damit|wir ans Meer|fahren können
    Nele singt|während|sie das Zimmer|aufräumt
    er kam zu spät|weil|der Zug Verspätung|hatte
    komm sofort|wenn|ich dich laut|rufe
    Paul übt Gitarre|obwohl|er schon gut|spielt
    die Lehrerin wartet|bis|alle Kinder leise|sind
    ich war fünf|als|ich schwimmen|lernte
    Jonas hofft|dass|sein Team einen Punkt|holt
    die Katze schläft|sobald|es draußen dunkel|wird`), G1 = topf(GEF), G2 = topf(GEF), G3 = topf(GEF);
  const verschoben = (n, v) => { const w = n.split(' '), k = /^(der|die|das|den|sein|alle|ihr)$/.test(w[0]) ? 2 : 1; return [...w.slice(0, k), v, ...w.slice(k)].join(' '); };
  const HAUPT = topf(zeilen(`der Hund bellt laut
    heute scheint die Sonne
    wir fahren ans Meer
    Mia hat Geburtstag
    im Garten steht ein Baum
    Opa repariert sein Rad
    morgen beginnt die Schule
    ich trinke gern Tee
    die Kinder spielen im Hof
    nach dem Essen schläft er
    Lena mag keine Pilze
    das Fenster ist offen
    jetzt kommt der Bus
    Tom lernt für den Test
    die Suppe schmeckt gut
    am Abend lesen wir
    Emre wohnt in Lauterbach
    der Film war spannend
    dort liegt mein Heft
    wir gewinnen das Spiel
    Oma backt einen Kuchen
    es schneit seit gestern
    sie spricht drei Sprachen
    der Lehrer erklärt alles
    dann ging das Licht aus`)), NEBEN = topf(GEF.map(([, k, n, v]) => `${k} ${n} ${v}`));
  const GEFUEGE = topf(GEF.map(([h, k, n, v]) => `${gr(h)}, ${k} ${n} ${v}.`)), REIHE = topf(zeilen(`Mia liest und Tom spielt Gitarre.
    Es regnet, aber wir gehen raus.
    Ich bleibe hier, denn ich bin müde.
    Opa kocht und Oma deckt den Tisch.
    Der Film war lang, aber er war gut.
    Wir eilen, denn der Zug fährt gleich.
    Lena mag Hunde, aber sie hat Angst vor Katzen.
    Die Sonne scheint und die Vögel singen.
    Kommst du mit oder bleibst du hier?
    Emre ist krank, deshalb fehlt er heute.
    Ben ist müde, trotzdem trainiert er.
    Es klingelt und der Unterricht beginnt.
    Ich habe Hunger, denn das Frühstück fiel aus.
    Papa putzt, aber das Bad ist noch schmutzig.
    Das Rad ist kaputt, deshalb laufe ich.
    Nele singt und alle klatschen.
    Der Hund bellt, aber er beißt nicht.
    Wir sparen, denn das Spiel ist teuer.
    Es ist spät, trotzdem spielen sie weiter.
    Ich rufe an oder ich schreibe dir.
    Jonas lacht, denn der Witz ist gut.
    Der Bus kommt nicht, deshalb gehen wir zu Fuß.
    Selin malt und ihr Bruder baut einen Turm.
    Das Wasser ist kalt, aber Paul springt hinein.`));
  const verbinde = () => { const [h, k, n, v] = G3(), ns = `${k} ${n} ${v}`, hv = h.split(' '); return lang(W('Welcher Satz ist richtig gebaut?', [`${gr(h)}, ${ns}.`, `${gr(h)}, ${k} ${verschoben(n, v)}.`, `${gr(h)}, ${n} ${k} ${v}.`])); };
  const vornH = { 'ich bleibe im Bett': 'bleibe ich im Bett', 'wir gehen raus': 'gehen wir raus', 'Mia freut sich': 'freut sich Mia', 'Opa liest': 'liest Opa', 'ich warte hier': 'warte ich hier', 'Lena lernt viel': 'lernt Lena viel', 'wir essen': 'essen wir', 'der Hund bellt': 'bellt der Hund', 'Ben ist müde': 'ist Ben müde', 'sie lachte laut': 'lachte sie laut', 'ich glaube': 'glaube ich', 'Emre spielt weiter': 'spielt Emre weiter', 'wir gingen nach Hause': 'gingen wir nach Hause', 'Papa macht Licht': 'macht Papa Licht', 'Selin ist froh': 'ist Selin froh', 'das Kind weint': 'weint das Kind', 'wir sparen Geld': 'sparen wir Geld', 'Nele singt': 'singt Nele', 'er kam zu spät': 'kam er zu spät', 'Paul übt Gitarre': 'übt Paul Gitarre', 'die Lehrerin wartet': 'wartet die Lehrerin', 'ich war fünf': 'war ich fünf', 'Jonas hofft': 'hofft Jonas', 'die Katze schläft': 'schläft die Katze', 'ich weiß nicht': 'weiß ich nicht', 'Tom fragt': 'fragt Tom' };
  const V1 = topf(GEF.filter(g => vornH[g[0]]));
  const vorn = () => { const [h, k, n, v] = V1(), ns = gr(`${k} ${n} ${v}`); return lang(W('Der Nebensatz steht vorn. Welcher Satz ist richtig?', [`${ns}, ${vornH[h]}.`, `${ns}, ${h}.`, `${gr(k)} ${verschoben(n, v)}, ${vornH[h]}.`])); };
  const HS = [
    ['Hauptsatz oder Nebensatz?', 0, 'Ein Hauptsatz kann allein stehen, sein Verb steht an zweiter Stelle. Ein Nebensatz beginnt mit einem Bindewort, sein Verb steht am Ende.', 'es regnet: Hauptsatz. weil es regnet: Nebensatz', () => { const h = halb(), x = ['Hauptsatz', 'Nebensatz']; return zwei(W('Was ist das?', h ? x : x.reverse(), `… ${h ? HAUPT() : NEBEN()} …`)); }],
    ['Das Verb am Ende', 0, 'Nach weil, dass, wenn, ob, obwohl und als steht das Verb ganz am Ende.', 'Ich bleibe im Bett, weil ich krank bin.', verbinde],
    ['Der Nebensatz steht vorn', 1, 'Steht der Nebensatz vorn, kommt nach dem Komma sofort das Verb des Hauptsatzes.', 'Weil ich krank bin, bleibe ich im Bett.', vorn],
    ['Satzreihe oder Satzgefüge?', 1, 'Zwei Hauptsätze bilden eine Satzreihe. Hauptsatz und Nebensatz bilden ein Satzgefüge.', 'Es regnet und ich lese. Satzreihe', () => { const h = halb(), x = ['Satzreihe', 'Satzgefüge']; return zwei(W('Was ist das?', h ? x : x.reverse(), h ? REIHE() : GEFUEGE())); }],
  ];

  Object.assign(global.BT_THEMEN, { se: bau('se', 'Satzarten', ['Satz-', 'arten'], SE), sj: bau('sj', 'Subjekt und Prädikat', ['Subjekt', ''], SJ), ob: bau('ob', 'Objekte', ['Objekte', ''], OB), av: bau('av', 'Adverbiale Bestimmungen', ['Wann?', 'Wo?'], AV), aj: bau('aj', 'Attribute', ['Attribute', ''], AJ), hs: bau('hs', 'Haupt- und Nebensatz', ['Haupt-', 'satz'], HS) });
})(typeof window !== 'undefined' ? window : globalThis);
