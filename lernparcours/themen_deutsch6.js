/* Lernparcours – Deutsch, Verbformen: Aktiv und Passiv (ap), Indirekte Rede (ih), Konjunktiv 2 (ky), Befehlsform und Modalverben (bf).
 * Umfang nach den hessischen Lehrplänen Haupt- und Realschule. Alle Sätze neu geschrieben. Bausteine aus themen_sprache.js. Prüfen: pruefe_sprache.js
 */
(function (global) {
  'use strict';
  const { Z, halb, mix, topf, W, T, bau } = global.BT_SPRACHE;
  const zeilen = z => z.split('\n').map(x => x.trim()).filter(Boolean), teile = z => zeilen(z).map(x => x.split('|'));
  const gr = s => s[0].toUpperCase() + s.slice(1), zwei = a => ({ ...a, zwei: true }), lang = a => ({ ...a, zeichen: true });
  const L = 'Was passt in die Lücke?', wahl = (z, auf = L) => { const t = topf(Array.isArray(z) ? z : teile(z)); return () => { const [s, ...xs] = t(); return W(auf, xs, s); }; };
  const saetze = (z, auf) => { const t = topf(teile(z)); return () => { const [s, ...xs] = t(); return lang(W(auf, xs, s)); }; };
  // abwechselnd aus zwei Listen, zwei Antworten
  const zweierlei = (auf, a, xs, b, ys) => { const p = topf(zeilen(xs)), q = topf(zeilen(ys)); return () => halb() ? zwei(W(auf, [a, b], p())) : zwei(W(auf, [b, a], q())); };

  // ============================================================ Aktiv und Passiv
  // Täter|vom Täter|Verb|Sache (wer oder was?)|Sache (wen oder was?)|Partizip|wird oder werden|wurde(n) als Aktiv im Präteritum
  const TAT = teile(`der Koch|vom Koch|schneidet|das Brot|das Brot|geschnitten|e
    die Ärztin|von der Ärztin|untersucht|der Patient|den Patienten|untersucht|e
    der Lehrer|vom Lehrer|erklärt|die Aufgabe|die Aufgabe|erklärt|e
    Mia|von Mia|füttert|der Hund|den Hund|gefüttert|e
    die Kinder|von den Kindern|bauen|ein Turm|einen Turm|gebaut|e
    Opa|von Opa|repariert|das Rad|das Rad|repariert|e
    der Bäcker|vom Bäcker|backt|die Brötchen|die Brötchen|gebacken|m
    Tom|von Tom|öffnet|das Fenster|das Fenster|geöffnet|e
    die Feuerwehr|von der Feuerwehr|löscht|der Brand|den Brand|gelöscht|e
    der Trainer|vom Trainer|lobt|die Mannschaft|die Mannschaft|gelobt|e
    Lena|von Lena|malt|die Bilder|die Bilder|gemalt|m
    der Gärtner|vom Gärtner|gießt|die Blumen|die Blumen|gegossen|m
    die Polizei|von der Polizei|sucht|der Dieb|den Dieb|gesucht|e
    der Kellner|vom Kellner|bringt|die Suppe|die Suppe|gebracht|e
    Emre|von Emre|trägt|der Koffer|den Koffer|getragen|e
    die Schüler|von den Schülern|lesen|das Buch|das Buch|gelesen|e
    Oma|von Oma|kocht|die Nudeln|die Nudeln|gekocht|m
    der Hausmeister|vom Hausmeister|schließt|die Türen|die Türen|geschlossen|m
    Selin|von Selin|schreibt|der Brief|den Brief|geschrieben|e
    der Friseur|vom Friseur|wäscht|die Haare|die Haare|gewaschen|m
    die Klasse|von der Klasse|singt|das Lied|das Lied|gesungen|e
    Papa|von Papa|streicht|die Wand|die Wand|gestrichen|e
    der Bauer|vom Bauern|erntet|die Kartoffeln|die Kartoffeln|geerntet|m
    die Katze|von der Katze|fängt|die Maus|die Maus|gefangen|e
    der Verkäufer|vom Verkäufer|verkauft|die Karten|die Karten|verkauft|m
    Ben|von Ben|wirft|der Ball|den Ball|geworfen|e
    die Mechanikerin|von der Mechanikerin|prüft|die Bremsen|die Bremsen|geprüft|m
    Nele|von Nele|zieht|der Schlitten|den Schlitten|gezogen|e
    der Postbote|vom Postboten|liefert|das Paket|das Paket|geliefert|e
    die Nachbarn|von den Nachbarn|feiern|das Fest|das Fest|gefeiert|e`);
  const AKTIV = `Der Koch schneidet das Brot.
    Mia füttert den Hund.
    Die Feuerwehr löscht den Brand.
    Opa repariert das Rad.
    Die Kinder bauten einen Turm.
    Der Lehrer erklärt die Aufgabe.
    Tom öffnete das Fenster.
    Lena malt ein Bild.
    Die Katze fing die Maus.
    Wir essen heute Suppe.
    Der Trainer lobt das Team.
    Emre trug den Koffer.
    Oma kocht Nudeln.
    Die Polizei sucht den Dieb.
    Der Bus hält an der Schule.
    Ben hat den Ball geworfen.`, PASSIV = `Das Brot wird geschnitten.
    Der Hund wird gefüttert.
    Der Brand wurde gelöscht.
    Das Rad wird repariert.
    Der Turm wurde gebaut.
    Die Aufgabe wird erklärt.
    Das Fenster wurde geöffnet.
    Das Bild wird von Lena gemalt.
    Die Maus wurde gefangen.
    Die Suppe wird heute gekocht.
    Das Team wurde vom Trainer gelobt.
    Der Koffer wird getragen.
    Die Nudeln wurden gegessen.
    Der Dieb wird gesucht.
    Die Schule wurde 1970 gebaut.
    Die Bälle werden geworfen.`;
  const WANN = ['gerade', 'heute', 'jeden Tag', 'jetzt'], FRUEHER = ['gestern', 'letzte Woche', 'vor einer Stunde', 'am Montag'], TA = topf(TAT), TB = topf(TAT), TC = topf(TAT);
  const praes = () => { const [, , , o, , p, n] = TA(), e = n === 'e'; return W(L, e ? ['wird', 'werden', 'hat'] : ['werden', 'wird', 'haben'], `${gr(o)} __ ${Z(WANN)} ${p}.`); };
  const praet = () => { const [, , , o, , p, n] = TB(), e = n === 'e'; return W(L, e ? ['wurde', 'wurden', 'hatte'] : ['wurden', 'wurde', 'hatten'], `${gr(o)} __ ${Z(FRUEHER)} ${p}.`); };
  const umwandeln = () => { const [t, vt, v, o, oa, p, n] = TC(), h = n === 'e' ? 'wird' : 'werden'; return lang(W('Welcher Satz sagt dasselbe im Passiv?', [`${gr(o)} ${h} ${vt} ${p}.`, `${gr(oa)} ${v} ${t}.`, `${gr(o)} ${n === 'e' ? 'hat' : 'haben'} ${t} ${p}.`], `${gr(t)} ${v} ${oa}.`)); };
  const AP = [
    ['Aktiv oder Passiv?', 0, 'Im Aktiv tut das Subjekt selbst etwas. Im Passiv wird mit ihm etwas gemacht.', 'Mia füttert den Hund. Der Hund wird gefüttert.', zweierlei('Aktiv oder Passiv?', 'Aktiv', AKTIV, 'Passiv', PASSIV)],
    ['Passiv heute', 0, 'Das Passiv besteht aus „werden“ und dem Partizip. Bei einer Sache steht „wird“, bei mehreren „werden“.', 'Das Brot wird geschnitten.', praes],
    ['Passiv früher', 0, 'In der Vergangenheit steht „wurde“ oder „wurden“ und das Partizip.', 'Das Haus wurde gebaut.', praet],
    ['Vom Aktiv ins Passiv', 1, 'Was im Aktiv „Wen oder was?“ war, steht im Passiv vorn. Wer es tut, steht mit „von“ dabei.', 'Der Koch schneidet das Brot. Das Brot wird vom Koch geschnitten.', umwandeln],
    ['Passiv oder Futur?', 1, '„Wird“ mit Partizip ist Passiv. „Wird“ mit Grundform ist Futur.', 'Das Rad wird repariert. Tom wird kommen.', zweierlei('Passiv oder Futur?', 'Passiv', `Das Auto wird gewaschen.
      Der Brief wird geschrieben.
      Die Tür wird geschlossen.
      Das Lied wird gesungen.
      Der Kuchen wird gebacken.
      Die Straße wird gesperrt.
      Das Spiel wird übertragen.
      Die Hefte werden verteilt.
      Der Baum wird gefällt.
      Die Äpfel werden gepflückt.
      Das Zimmer wird gestrichen.
      Der Film wird gezeigt.
      Die Gäste werden begrüßt.
      Das Paket wird abgeholt.
      Die Wäsche wird gebügelt.`, 'Futur', `Tom wird morgen kommen.
      Es wird bald regnen.
      Wir werden das Spiel gewinnen.
      Mia wird ihre Oma besuchen.
      Der Zug wird später abfahren.
      Ich werde dir helfen.
      Die Kinder werden im Garten spielen.
      Opa wird das Rad reparieren.
      Du wirst das schaffen.
      Lena wird einen Brief schreiben.
      Der Winter wird kalt werden.
      Ihr werdet viel Spaß haben.
      Emre wird ein Lied singen.
      Die Gäste werden um acht gehen.
      Selin wird den Film sehen.`)],
  ];

  // ============================================================ Indirekte Rede
  const SEIS = teile(`Er sagt, er __ krank.|sei|ist|war
    Sie sagt, sie __ Hunger.|habe|hat|hatte
    Tom meint, das Spiel __ spannend.|sei|ist|war
    Mia behauptet, sie __ alles.|wisse|weiß|wusste
    Der Lehrer sagt, der Test __ leicht.|sei|ist|war
    Lena sagt, sie __ heute nicht.|komme|kommt|kam
    Opa erzählt, er __ jeden Tag spazieren.|gehe|geht|ging
    Emre sagt, er __ einen Hund.|habe|hat|hatte
    Die Ärztin sagt, es __ ihm besser.|gehe|geht|ging
    Ben behauptet, er __ das Buch.|kenne|kennt|kannte
    Selin sagt, sie __ gern Pizza.|esse|isst|aß
    Der Trainer meint, das Team __ gewinnen.|könne|kann|konnte
    Papa sagt, er __ noch arbeiten.|müsse|muss|musste
    Nele sagt, sie __ in Fulda.|wohne|wohnt|wohnte
    Der Mann behauptet, er __ nichts.|sehe|sieht|sah
    Jonas sagt, der Film __ um acht.|beginne|beginnt|begann
    Oma sagt, sie __ keine Zeit.|habe|hat|hatte
    Die Zeugin sagt, das Auto __ rot.|sei|ist|war
    Paul meint, es __ bald.|regne|regnet|regnete
    Die Chefin sagt, sie __ uns.|helfe|hilft|half
    Lukas behauptet, er __ nie.|lüge|lügt|log
    Der Junge sagt, er __ nicht schwimmen.|dürfe|darf|durfte
    Mama sagt, das Essen __ fertig.|sei|ist|war
    Der Gast sagt, die Suppe __ gut.|schmecke|schmeckt|schmeckte
    Tim sagt, er __ das Rad.|brauche|braucht|brauchte
    Die Frau sagt, sie __ auf den Bus.|warte|wartet|wartete
    Der Sprecher sagt, der Zug __ später.|fahre|fährt|fuhr
    Anna sagt, sie __ den Schlüssel.|finde|findet|fand
    Der Arzt sagt, er __ morgen zurück.|rufe|ruft|rief
    Ein Nachbar sagt, der Hund __ oft.|belle|bellt|bellte`);
  const KEINS = topf('haben|habe,kommen|komme,gehen|gehe,wissen|wisse,können|könne,müssen|müsse,dürfen|dürfe,wollen|wolle,sollen|solle,machen|mache,sagen|sage,spielen|spiele,fahren|fahre,laufen|laufe,lesen|lese,sehen|sehe,geben|gebe,nehmen|nehme,essen|esse,schlafen|schlafe,helfen|helfe,werden|werde,bleiben|bleibe,schreiben|schreibe,finden|finde,tragen|trage,lassen|lasse,sprechen|spreche,treffen|treffe,halten|halte,vergessen|vergesse,mögen|möge'.split(',').map(x => x.split('|')));
  const WER = ['er', 'sie', 'es'];
  const INDI = `Lea sagt: „Ich habe Hunger.“|Lea sagt, sie habe Hunger.|Lea sagt, ich habe Hunger.|Lea sagt, sie haben Hunger.
    Tom sagt: „Ich bin müde.“|Tom sagt, er sei müde.|Tom sagt, ich sei müde.|Tom sagt, er bin müde.
    Mia sagt: „Mein Bruder ist krank.“|Mia sagt, ihr Bruder sei krank.|Mia sagt, mein Bruder sei krank.|Mia sagt, ihr Bruder bin krank.
    Ben sagt: „Ich komme später.“|Ben sagt, er komme später.|Ben sagt, ich komme später.|Ben sagt, er kommen später.
    Oma sagt: „Mein Hund bellt nie.“|Oma sagt, ihr Hund belle nie.|Oma sagt, mein Hund belle nie.|Oma sagt, ihr Hund bellen nie.
    Emre sagt: „Ich kann schwimmen.“|Emre sagt, er könne schwimmen.|Emre sagt, ich könne schwimmen.|Emre sagt, er können schwimmen.
    Selin sagt: „Ich muss lernen.“|Selin sagt, sie müsse lernen.|Selin sagt, ich müsse lernen.|Selin sagt, sie müssen lernen.
    Opa sagt: „Meine Brille ist weg.“|Opa sagt, seine Brille sei weg.|Opa sagt, meine Brille sei weg.|Opa sagt, seine Brille bin weg.
    Lena sagt: „Ich weiß es nicht.“|Lena sagt, sie wisse es nicht.|Lena sagt, ich wisse es nicht.|Lena sagt, sie wissen es nicht.
    Paul sagt: „Ich gehe nach Hause.“|Paul sagt, er gehe nach Hause.|Paul sagt, ich gehe nach Hause.|Paul sagt, er gehen nach Hause.
    Nele sagt: „Mein Rad ist kaputt.“|Nele sagt, ihr Rad sei kaputt.|Nele sagt, mein Rad sei kaputt.|Nele sagt, ihr Rad bin kaputt.
    Jonas sagt: „Ich esse kein Fleisch.“|Jonas sagt, er esse kein Fleisch.|Jonas sagt, ich esse kein Fleisch.|Jonas sagt, er essen kein Fleisch.
    Papa sagt: „Ich habe keine Zeit.“|Papa sagt, er habe keine Zeit.|Papa sagt, ich habe keine Zeit.|Papa sagt, er haben keine Zeit.
    Mama sagt: „Mein Zug fährt gleich.“|Mama sagt, ihr Zug fahre gleich.|Mama sagt, mein Zug fahre gleich.|Mama sagt, ihr Zug fahren gleich.
    Tim sagt: „Ich lese gern.“|Tim sagt, er lese gern.|Tim sagt, ich lese gern.|Tim sagt, er lesen gern.
    Anna sagt: „Ich will Ärztin werden.“|Anna sagt, sie wolle Ärztin werden.|Anna sagt, ich wolle Ärztin werden.|Anna sagt, sie wollen Ärztin werden.
    Lukas sagt: „Mein Vater kocht gut.“|Lukas sagt, sein Vater koche gut.|Lukas sagt, mein Vater koche gut.|Lukas sagt, sein Vater kochen gut.
    Der Mann sagt: „Ich sehe nichts.“|Der Mann sagt, er sehe nichts.|Der Mann sagt, ich sehe nichts.|Der Mann sagt, er sehen nichts.
    Die Frau sagt: „Ich wohne hier.“|Die Frau sagt, sie wohne dort.|Die Frau sagt, ich wohne dort.|Die Frau sagt, sie wohnen dort.
    Tante Eva sagt: „Ich brauche Hilfe.“|Tante Eva sagt, sie brauche Hilfe.|Tante Eva sagt, ich brauche Hilfe.|Tante Eva sagt, sie brauchen Hilfe.
    Der Junge sagt: „Ich darf bleiben.“|Der Junge sagt, er dürfe bleiben.|Der Junge sagt, ich dürfe bleiben.|Der Junge sagt, er dürfen bleiben.
    Leo sagt: „Ich bin zu spät.“|Leo sagt, er sei zu spät.|Leo sagt, ich sei zu spät.|Leo sagt, er bin zu spät.
    Ida sagt: „Ich spiele Geige.“|Ida sagt, sie spiele Geige.|Ida sagt, ich spiele Geige.|Ida sagt, sie spielen Geige.
    Der Koch sagt: „Meine Suppe ist fertig.“|Der Koch sagt, seine Suppe sei fertig.|Der Koch sagt, meine Suppe sei fertig.|Der Koch sagt, seine Suppe bin fertig.
    Max sagt: „Ich habe gewonnen.“|Max sagt, er habe gewonnen.|Max sagt, ich habe gewonnen.|Max sagt, er haben gewonnen.
    Die Lehrerin sagt: „Ich komme gleich.“|Die Lehrerin sagt, sie komme gleich.|Die Lehrerin sagt, ich komme gleich.|Die Lehrerin sagt, sie kommen gleich.
    Finn sagt: „Ich bin gelaufen.“|Finn sagt, er sei gelaufen.|Finn sagt, ich sei gelaufen.|Finn sagt, er bin gelaufen.
    Ella sagt: „Meine Jacke ist neu.“|Ella sagt, ihre Jacke sei neu.|Ella sagt, meine Jacke sei neu.|Ella sagt, ihre Jacke bin neu.
    Der Gast sagt: „Ich nehme Tee.“|Der Gast sagt, er nehme Tee.|Der Gast sagt, ich nehme Tee.|Der Gast sagt, er nehmen Tee.
    Karim sagt: „Ich helfe dir.“|Karim sagt, er helfe mir.|Karim sagt, ich helfe mir.|Karim sagt, er helfen mir.`;
  const FRAG = teile(`„Kommst du mit?“ Er fragt, __ sie mitkomme.|ob|dass|wo
    „Wo wohnst du?“ Er fragt, __ sie wohne.|wo|ob|dass
    „Warte hier!“ Er sagt, sie __ dort warten.|solle|ob|sei
    „Hast du Hunger?“ Sie fragt, __ er Hunger habe.|ob|dass|wann
    „Wann beginnt der Film?“ Sie fragt, __ der Film beginne.|wann|ob|dass
    „Sei leise!“ Sie sagt, er __ leise sein.|solle|sei|ob
    „Ist das Essen fertig?“ Tom fragt, __ das Essen fertig sei.|ob|dass|wer
    „Warum weinst du?“ Mia fragt, __ das Kind weine.|warum|ob|dass
    „Mach die Tür zu!“ Oma sagt, er __ die Tür zumachen.|solle|habe|ob
    „Regnet es?“ Ben fragt, __ es regne.|ob|wo|dass
    „Wer hat gewonnen?“ Opa fragt, __ gewonnen habe.|wer|ob|dass
    „Hilf mir!“ Lena sagt, er __ ihr helfen.|solle|wolle|habe
    „Kannst du schwimmen?“ Er fragt, __ sie schwimmen könne.|ob|dass|wie
    „Wie heißt du?“ Sie fragt, __ er heiße.|wie|ob|dass
    „Lies den Text!“ Der Lehrer sagt, sie __ den Text lesen.|solle|lese|ob
    „Gehört das dir?“ Emre fragt, __ das ihr gehöre.|ob|wem|dass
    „Was machst du?“ Papa fragt, __ sie mache.|was|ob|dass
    „Ruf mich an!“ Tim sagt, er __ ihn anrufen.|solle|rufe|ob
    „Ist Nele da?“ Selin fragt, __ Nele da sei.|ob|dass|wer
    „Wohin gehst du?“ Mama fragt, __ er gehe.|wohin|ob|dass
    „Komm zurück!“ Die Frau sagt, er __ zurückkommen.|solle|komme|ob
    „Magst du Pizza?“ Jonas fragt, __ sie Pizza möge.|ob|dass|was
    „Wem gehört das Rad?“ Paul fragt, __ das Rad gehöre.|wem|ob|dass
    „Iss langsam!“ Opa sagt, sie __ langsam essen.|solle|esse|ob
    „Fährt der Bus noch?“ Anna fragt, __ der Bus noch fahre.|ob|dass|wer
    „Wie spät ist es?“ Der Mann fragt, __ es sei.|wie spät|ob|dass
    „Pass auf dich auf!“ Oma sagt, er __ auf sich aufpassen.|solle|passe|ob
    „Darf ich gehen?“ Lukas fragt, __ er gehen dürfe.|ob|dass|wann
    „Woher kommst du?“ Ida fragt, __ er komme.|woher|ob|dass
    „Räum auf!“ Mama sagt, sie __ aufräumen.|solle|räume|ob`);
  // erkennt man den Konjunktiv 1? Nur wenn er anders aussieht als die normale Form
  const ER2 = (() => { const P = [['Die Kinder', 'sie'], ['Die Nachbarn', 'sie'], ['Meine Eltern', 'sie'], ['Tom und Mia', 'sie'], ['Die Gäste', 'sie'], ['Die Schüler', 'sie'], ['Die Spieler', 'sie'], ['Die Zeugen', 'sie']], X = [['keine Zeit', 'hätten', 'haben', 'habe'], ['viel Spaß', 'hätten', 'haben', 'habe'], ['davon nichts', 'wüssten', 'wissen', 'wisse'], ['mit dem Bus', 'kämen', 'kommen', 'komme'], ['gleich nach Hause', 'gingen', 'gehen', 'gehe'], ['bis zum Abend', 'blieben', 'bleiben', 'bleibe'], ['morgen anrufen', 'würden', 'werden', 'werde'], ['gern mitspielen', 'würden', 'werden', 'werde']], t = topf(P.flatMap(p => X.map(x => [p, x]))); return () => { const [[w], [r, a, b, c]] = t(), v = Z(['sagen', 'behaupten', 'erzählen']); return W(L, [a, b, c], `${w} ${v}, sie __ ${r}.`); }; })();
  const IH = [
    ['Konjunktiv 1 einsetzen', 0, 'In der indirekten Rede steht das Verb im Konjunktiv 1. Bei er, sie und es endet er auf -e. Nur bei sein heißt es „sei“.', 'Er sagt, er sei krank. Sie sagt, sie habe Hunger.', wahl(SEIS, 'Setze den Konjunktiv 1 ein.')],
    ['Konjunktiv 1 bilden', 0, 'Streiche bei der Grundform das n: kommen, er komme. Der Vokal ändert sich nicht.', 'fahren: er fahre (nicht: fährt)', () => { const [g, k] = KEINS(); return T('Schreibe den Konjunktiv 1.', `${g}: ${Z(WER)} __`, k); }],
    ['Von direkt zu indirekt', 1, 'Lass die Anführungszeichen weg und setze ein Komma. Aus „ich“ wird „er“ oder „sie“, aus „mein“ wird „sein“ oder „ihr“.', 'Tom sagt: „Ich bin müde.“ Tom sagt, er sei müde.', saetze(INDI, 'Welche indirekte Rede ist richtig?')],
    ['Fragen und Aufforderungen', 1, 'Ja-Nein-Fragen beginnen mit „ob“. W-Fragen behalten ihr W-Wort. Aufforderungen gibst du mit „solle“ wieder.', 'Er fragt, ob sie komme. Er sagt, sie solle warten.', wahl(FRAG)],
    ['Ersatz mit Konjunktiv 2', 1, 'Bei mehreren Personen sieht der Konjunktiv 1 oft aus wie die normale Form. Dann nimmst du den Konjunktiv 2 oder „würden“.', 'Sie sagen, sie hätten keine Zeit.', ER2],
  ];

  // ============================================================ Konjunktiv 2
  const K2 = topf('war|wäre,hatte|hätte,wurde|würde,konnte|könnte,musste|müsste,durfte|dürfte,mochte|möchte,kam|käme,ging|ginge,gab|gäbe,wusste|wüsste,blieb|bliebe,fand|fände,ließ|ließe,nahm|nähme,sah|sähe,brachte|brächte,dachte|dächte'.split(',').flatMap(x => { const [a, b] = x.split('|'); return [['ich', a, b], ['er', a, b]]; }));
  const WUER = (() => { const P = [['ich', 'würde'], ['du', 'würdest'], ['er', 'würde'], ['Mia', 'würde'], ['wir', 'würden'], ['ihr', 'würdet'], ['die Kinder', 'würden'], ['Tom und Lena', 'würden']], X = ['gern mitkommen', 'dir helfen', 'lieber zu Hause bleiben', 'das nie tun', 'sofort anrufen', 'gern verreisen', 'das Rad kaufen', 'länger schlafen'], F = ['würde', 'würdest', 'würden', 'würdet'], t = topf(P.flatMap(p => X.filter(x => !/dir/.test(x) || !/^(du|ihr)$/.test(p[0])).map(x => [p, x]))); return () => { const [[p, f], x] = t(); return W(L, [f, ...mix(F.filter(y => y !== f)).slice(0, 2)], `${gr(p)} __ ${x}.`); }; })();
  const WENN = teile(`Wenn ich Zeit __, käme ich mit.|hätte|habe|hat
    Wenn ich reich __, würde ich reisen.|wäre|bin|sei
    Wenn er fliegen __, wäre er schnell da.|könnte|kann|könne
    Wenn wir ein Auto __, führen wir ans Meer.|hätten|haben|habe
    Wenn du hier __, könnten wir spielen.|wärst|bist|sei
    Wenn sie mehr __, würde sie bestehen.|lernte|lernt|lernen
    Wenn es nicht so kalt __, gingen wir raus.|wäre|ist|sei
    Wenn ich das __, würde ich es dir sagen.|wüsste|weiß|wisse
    Wenn Opa jünger __, würde er mitlaufen.|wäre|ist|sei
    Wenn ihr leiser __, könnte das Baby schlafen.|wärt|seid|sei
    Wenn der Bus __, müssten wir nicht laufen.|käme|kommt|komme
    Wenn ich du __, würde ich fragen.|wäre|bin|sei
    Wenn Mia Flügel __, würde sie fliegen.|hätte|hat|haben
    Wenn das Wetter besser __, würden wir baden.|wäre|ist|sei
    Wenn es Schnee __, könnten wir Schlitten fahren.|gäbe|gibt|gebe
    Wenn Tom größer __, käme er an das Regal.|wäre|ist|sei
    Wenn die Jacke billiger __, würde ich sie kaufen.|wäre|ist|sei
    Wenn ich __, würde ich länger bleiben.|dürfte|darf|dürfe
    Wenn wir den Weg __, wären wir schon da.|wüssten|wissen|wisse
    Wenn er ein Handy __, würde er anrufen.|hätte|hat|haben
    Wenn das Spiel heute __, wären alle da.|wäre|ist|sei
    Wenn du nicht so müde __, würdest du lachen.|wärst|bist|sei
    Wenn ich nicht arbeiten __, hätte ich frei.|müsste|muss|müsse
    Wenn Lena ein Pferd __, würde sie reiten.|hätte|hat|haben
    Wenn mein Bruder hier __, würde er helfen.|wäre|ist|sei
    Wenn wir früher __, bekämen wir Plätze.|kämen|kommen|komme
    Wenn die Suppe wärmer __, würde sie schmecken.|wäre|ist|sei
    Wenn ich schwimmen __, ginge ich ins Tiefe.|könnte|kann|könne
    Wenn er mehr Geld __, würde er es spenden.|hätte|hat|haben
    Wenn heute Sonntag __, würde ich ausschlafen.|wäre|ist|sei`);
  const BITTE = `Du brauchst Hilfe.|Könnten Sie mir bitte helfen?|Helfen Sie mir!|Sie müssen mir helfen.
    Du möchtest ein Eis.|Ich hätte gern ein Eis.|Ich will ein Eis.|Gib mir ein Eis!
    Das Fenster soll zu.|Würdest du bitte das Fenster schließen?|Mach das Fenster zu!|Das Fenster muss zu.
    Du suchst den Bahnhof.|Könnten Sie mir den Weg zum Bahnhof zeigen?|Wo ist der Bahnhof?|Zeigen Sie mir den Bahnhof!
    Du willst vorbei.|Dürfte ich bitte vorbei?|Gehen Sie weg!|Ich will vorbei.
    Du brauchst einen Stift.|Könntest du mir einen Stift leihen?|Gib mir einen Stift!|Ich brauche einen Stift.
    Die Musik ist zu laut.|Würdet ihr die Musik bitte leiser machen?|Macht die Musik leiser!|Ihr seid zu laut.
    Du möchtest bezahlen.|Ich würde gern bezahlen.|Ich will bezahlen.|Bringen Sie die Rechnung!
    Du hast eine Frage.|Dürfte ich Sie etwas fragen?|Ich habe eine Frage.|Antworten Sie mir!
    Du brauchst mehr Zeit.|Könnte ich bitte mehr Zeit bekommen?|Ich will mehr Zeit.|Geben Sie mir Zeit!
    Du möchtest Tee.|Ich hätte gern einen Tee.|Einen Tee!|Ich will Tee.
    Der Platz ist vielleicht frei.|Dürfte ich mich hier hinsetzen?|Ich setze mich hierhin.|Rück zur Seite!
    Du hast etwas nicht verstanden.|Könnten Sie das bitte wiederholen?|Was?|Sagen Sie das noch einmal!
    Du willst telefonieren.|Dürfte ich kurz telefonieren?|Ich telefoniere jetzt.|Gib mir das Telefon!
    Dir ist kalt.|Könntest du bitte die Heizung anmachen?|Mach die Heizung an!|Mir ist kalt.
    Du möchtest mitspielen.|Dürfte ich mitspielen?|Lasst mich mitspielen!|Ich spiele mit.
    Du suchst deinen Hund.|Könnten Sie mir beim Suchen helfen?|Wo ist mein Hund?|Suchen Sie meinen Hund!
    Du brauchst das Salz.|Würden Sie mir bitte das Salz reichen?|Salz!|Geben Sie mir das Salz!
    Die Tür geht schwer auf.|Könnten Sie mir bitte die Tür aufhalten?|Tür auf!|Halten Sie die Tür auf!
    Du möchtest ein Brot kaufen.|Ich hätte gern ein Brot.|Ich will ein Brot.|Ein Brot her!
    Du kommst zu spät zum Arzt.|Könnte ich einen neuen Termin bekommen?|Ich will einen neuen Termin.|Geben Sie mir einen Termin!
    Deine Tasche ist schwer.|Würdest du mir bitte tragen helfen?|Trag meine Tasche!|Die Tasche ist schwer.
    Du möchtest früher gehen.|Dürfte ich heute früher gehen?|Ich gehe jetzt.|Lassen Sie mich gehen!
    Du brauchst Wasser.|Könnte ich bitte ein Glas Wasser haben?|Ich will Wasser.|Hol mir Wasser!
    Jemand steht auf deinem Fuß.|Würden Sie bitte zur Seite gehen?|Gehen Sie da weg!|Sie stehen im Weg.
    Du möchtest eine Auskunft.|Könnten Sie mir bitte Auskunft geben?|Ich will eine Auskunft.|Sagen Sie mir alles!
    Du brauchst ein Blatt.|Hättest du ein Blatt für mich?|Blatt her!|Ich nehme mir dein Blatt.
    Du möchtest die rote Jacke.|Ich würde gern die rote Jacke anprobieren.|Ich will die rote Jacke.|Her mit der roten Jacke!
    Du verstehst die Aufgabe nicht.|Könnten Sie mir die Aufgabe erklären?|Erklären Sie mir das!|Die Aufgabe ist blöd.
    Du willst das Bild sehen.|Dürfte ich das Bild einmal sehen?|Zeig her!|Ich will das Bild sehen.`;
  const KY = [
    ['Wirklich oder vorgestellt?', 0, 'Mit dem Konjunktiv 2 sagst du, was du dir nur vorstellst oder wünschst: wäre, hätte, könnte, würde.', 'Ich bin reich: wirklich. Ich wäre gern reich: vorgestellt', zweierlei('Ist das wirklich so oder nur vorgestellt?', 'wirklich', `Ich habe einen Hund.
      Heute scheint die Sonne.
      Wir sind im Garten.
      Tom kann gut schwimmen.
      Mia kommt um acht Uhr.
      Der Film war gut.
      Opa hat ein altes Auto.
      Wir fahren jeden Sommer ans Meer.
      Lena weiß die Antwort.
      Es gibt heute Nudeln.
      Ich darf länger bleiben.
      Emre ging gestern ins Kino.
      Die Tür ist offen.
      Ben musste lachen.
      Wir bleiben zu Hause.`, 'vorgestellt', `Ich hätte gern einen Hund.
      Wäre doch heute schönes Wetter!
      Wir wären jetzt gern im Garten.
      Tom könnte viel besser schwimmen.
      Mia käme gern mit.
      Ohne Regen wäre es schöner.
      Opa hätte gern ein neues Auto.
      Ich würde gern ans Meer fahren.
      Wenn Lena das nur wüsste!
      Am liebsten gäbe es jeden Tag Nudeln.
      An deiner Stelle würde ich bleiben.
      Emre ginge lieber ins Kino.
      Mit Flügeln könnte ich fliegen.
      Hätte ich doch mehr Zeit!
      Wir blieben gern noch länger.`)],
    ['Konjunktiv 2 bilden', 0, 'Nimm das Präteritum. Aus a, o und u wird oft ä, ö und ü, am Ende steht -e.', 'ich war, ich wäre; er ging, er ginge', () => { const [p, a, b] = K2(); return T('Schreibe den Konjunktiv 2.', `${p} ${a}, ${p} __`, b); }],
    ['Die Form mit „würde“', 0, 'Bei vielen Verben nimmst du „würde“ und die Grundform.', 'Ich würde gern mitkommen.', WUER],
    ['Was wäre, wenn …', 1, 'Steht im zweiten Teil „würde“, „wäre“ oder „käme“, brauchst du auch im wenn-Teil den Konjunktiv 2.', 'Wenn ich Zeit hätte, käme ich mit.', wahl(WENN)],
    ['Höflich bitten', 1, 'Mit „könnten“, „würden“, „dürfte“ und „hätte gern“ klingt eine Bitte höflich.', 'Könnten Sie mir bitte helfen?', saetze(BITTE, 'Was klingt am höflichsten?')],
  ];

  // ============================================================ Befehlsform und Modalverben
  const IMP = teile(`lesen|__ den Text genau!|Lies|Lese|Liest
    nehmen|__ den Bus!|Nimm|Nehme|Nimmst
    geben|__ mir das Buch!|Gib|Gebe|Gibst
    helfen|__ mir bitte!|Hilf|Helfe|Hilfst
    essen|__ deine Suppe!|Iss|Esse|Isst
    sprechen|__ lauter!|Sprich|Spreche|Sprichst
    sehen|__ mich an!|Sieh|Sehe|Siehst
    vergessen|__ den Schlüssel nicht!|Vergiss|Vergesse|Vergisst
    werfen|__ den Ball!|Wirf|Werfe|Wirfst
    treffen|__ mich um acht!|Triff|Treffe|Triffst
    sein|__ vorsichtig!|Sei|Bist|Sein
    haben|__ keine Angst!|Hab|Hast|Hat
    kommen|__ bitte her!|Komm|Kommst|Kommen
    gehen|__ nicht so schnell!|Geh|Gehst|Geht
    warten|__ auf mich!|Warte|Wartest|Warten
    öffnen|__ das Fenster!|Öffne|Öffnest|Öffnen
    fahren|__ langsam!|Fahr|Fährst|Fähr
    laufen|__ los!|Lauf|Läufst|Läuf
    schlafen|__ gut!|Schlaf|Schläfst|Schläf
    tragen|__ die Tasche!|Trag|Trägst|Träg
    halten|__ das fest!|Halt|Hältst|Hält
    schreiben|__ deinen Namen auf!|Schreib|Schreibst|Schreiben
    machen|__ das Licht aus!|Mach|Machst|Machen
    stehen|__ auf!|Steh|Stehst|Stehen
    brechen|__ das nicht ab!|Brich|Breche|Brichst
    werden|__ bald gesund!|Werde|Wirst|Wird
    lassen|__ das sein!|Lass|Lässt|Läss
    erschrecken|__ nicht!|Erschrick|Erschrecke|Erschrickst
    messen|__ den Tisch!|Miss|Messe|Misst
    treten|__ nicht auf die Blumen!|Tritt|Trete|Trittst
    empfehlen|__ mir ein Buch!|Empfiehl|Empfehle|Empfiehlst`);
  const IM = topf(IMP), ANR = (() => { const V = teile(`Komm|Kommt|Kommen Sie|bitte her
    Nimm|Nehmt|Nehmen Sie|bitte Platz
    Lies|Lest|Lesen Sie|den Text
    Warte|Wartet|Warten Sie|einen Moment
    Gib|Gebt|Geben Sie|mir das Buch
    Öffne|Öffnet|Öffnen Sie|das Fenster
    Hilf|Helft|Helfen Sie|mir bitte
    Sei|Seid|Seien Sie|bitte leise
    Schreibe|Schreibt|Schreiben Sie|den Namen auf
    Iss|Esst|Essen Sie|nicht so schnell
    Sprich|Sprecht|Sprechen Sie|lauter
    Fahr|Fahrt|Fahren Sie|vorsichtig`), A = ['zu einem Freund', 'zu zwei Freunden', 'zu einer fremden Frau'], t = topf(V.flatMap(v => [0, 1, 2].map(i => [v, i]))); return () => { const [v, i] = t(); return W('Zu wem sagst du das?', [A[i], ...A.filter((_, k) => k !== i)], `${v[i]} ${v[3]}!`); }; })();
  const MODB = teile(`Tom übt jeden Tag. Jetzt __ er schwimmen.|kann|darf|soll
    Hier ist Rauchen verboten. Man __ hier nicht rauchen.|darf|kann|will
    Der Test ist morgen. Ich __ heute lernen.|muss|darf|mag
    Mia träumt davon: Sie __ Pilotin werden.|will|muss|darf
    Der Arzt hat es geraten: Ich __ viel trinken.|soll|darf|will
    Die Ampel ist rot. Du __ warten.|musst|darfst|magst
    Mama hat es erlaubt. Ich __ ins Kino gehen.|darf|muss|soll
    Lena __ keine Pilze. Sie schmecken ihr nicht.|mag|muss|darf
    Der Zug fährt gleich. Wir __ uns beeilen.|müssen|dürfen|mögen
    Ben hat ein gebrochenes Bein. Er __ nicht laufen.|kann|will|mag
    Oma hat gesagt, du __ sie anrufen.|sollst|magst|willst
    Das Museum ist zu. Man __ nicht hinein.|kann|will|mag
    Ich bin schon 18. Ich __ jetzt wählen.|darf|muss|soll
    Opa hört schlecht. Er __ uns nicht verstehen.|kann|darf|will
    Ohne Helm geht es nicht. Auf der Baustelle __ man einen Helm tragen.|muss|darf|kann
    Selin __ unbedingt gewinnen. Sie trainiert sehr viel.|will|darf|soll
    Der Chef hat angerufen: Papa __ früher kommen.|soll|mag|will
    Emre spricht drei Sprachen. Er __ auch Spanisch.|kann|muss|soll
    Im Unterricht __ wir nicht essen. Das steht in den Regeln.|dürfen|müssen|wollen
    Paul __ Hunde sehr gern.|mag|muss|soll
    Die Brücke ist gesperrt. Wir __ einen Umweg fahren.|müssen|dürfen|mögen
    Nele ist erst fünf. Sie __ noch nicht allein reisen.|darf|muss|will
    Kein Problem, ich __ dir helfen. Ich habe Zeit.|kann|muss|soll
    Das Kind __ nicht ins Bett. Es möchte noch spielen.|will|soll|muss
    Ich habe keinen Schlüssel. Ich __ nicht ins Haus.|kann|mag|will
    Der Hund ist krank. Er __ zum Tierarzt.|muss|darf|mag
    Der Herd ist heiß. Du __ ihn nicht anfassen.|darfst|musst|willst
    Die Lehrerin sagt, wir __ leise sein.|sollen|mögen|dürfen
    Ihr habt Ferien. Ihr __ ausschlafen.|könnt|müsst|sollt
    Man __ nicht bei Rot über die Straße gehen.|darf|muss|will`);
  const MODF = (() => { const F = { 'können': ['kann', 'kannst', 'kann', 'können', 'könnt'], 'müssen': ['muss', 'musst', 'muss', 'müssen', 'müsst'], 'dürfen': ['darf', 'darfst', 'darf', 'dürfen', 'dürft'], 'wollen': ['will', 'willst', 'will', 'wollen', 'wollt'], 'sollen': ['soll', 'sollst', 'soll', 'sollen', 'sollt'] }, P = ['ich', 'du', 'er', 'wir', 'ihr'], X = ['heute kommen', 'hier bleiben', 'jetzt gehen', 'morgen arbeiten', 'das lesen'], t = topf(Object.keys(F).flatMap(v => P.map((p, i) => [v, p, F[v][i]]))); return () => { const [v, p, f] = t(); return T('Schreibe das Verb in der richtigen Form.', `${gr(p)} __ ${Z(X)}. (${v})`, f); }; })();
  const BF = [
    ['Befehlsform für „du“', 0, 'Nimm die du-Form und lass -st weg: du nimmst, nimm! Aus ä wird wieder a: du fährst, fahr!', 'Lies! Nimm! Gib! Sei!', () => { const [g, s, ...xs] = IM(); return W(`Setze die Befehlsform von „${g}“ ein.`, xs, s); }],
    ['du, ihr oder Sie', 0, 'Die Befehlsform zeigt, mit wem du sprichst: Komm! Kommt! Kommen Sie!', 'Kommen Sie bitte her! Das sagst du zu Fremden.', ANR],
    ['Welches Modalverb passt?', 0, 'können: Fähigkeit. dürfen: Erlaubnis. müssen: Pflicht. sollen: Auftrag. wollen: fester Wunsch. mögen: Geschmack.', 'Die Ampel ist rot. Du musst warten.', wahl(MODB)],
    ['Modalverben bilden', 1, 'Bei „ich“ und „er“ sehen Modalverben gleich aus: ich kann, er kann. Bei „wir“ steht die Grundform.', 'können: ich kann, du kannst, wir können', MODF],
  ];

  Object.assign(global.BT_THEMEN, { ap: bau('ap', 'Aktiv und Passiv', ['Aktiv', 'Passiv'], AP), ih: bau('ih', 'Indirekte Rede', ['Indirekte', 'Rede'], IH), ky: bau('ky', 'Konjunktiv 2', ['Konjunktiv', '2'], KY), bf: bau('bf', 'Befehlsform und Modalverben', ['Befehl', ''], BF) });
})(typeof window !== 'undefined' ? window : globalThis);
