/* Lernparcours – Deutsch, Satzzeichen: Satzende (sz), Wörtliche Rede (wr), Komma bei Aufzählung und Anrede (ka), Komma bei Nebensätzen (kn), Komma bei Relativsatz, Einschub und „um … zu“ (kj).
 * Umfang nach den hessischen Lehrplänen Haupt- und Realschule. Alle Sätze neu geschrieben. ~ zeigt, wo das Zeichen fehlt. Bausteine aus themen_sprache.js. Prüfen: pruefe_sprache.js
 */
(function (global) {
  'use strict';
  const { R, halb, mix, topf, on, W, bau } = global.BT_SPRACHE;
  const WZ = (auf, xs) => ({ ...W(auf, xs), zeichen: true });   // Sätze, die sich nur in den Zeichen unterscheiden: große Tasten
  const zeilen = z => z.split('\n').map(x => x.trim()).filter(Boolean), ohne = s => s.replace(/~/g, '');

  // Ein Zeichen fehlt: Wort antippen, nach dem es stehen muss. In der Lösung steht das Zeichen dabei
  const tippe = (S, zeichen, auf) => { const ws = S.split(' '), i = ws.findIndex(w => w.includes('~')), n = ohne(ws[i]); return on(auf, { satz: true, wahl: ws.map(w => ({ n: ohne(w) })), l: i, loes: n + zeichen, key: 't' + S }); };
  const KOMMA = 'Ein Komma fehlt. Tippe das Wort davor an.';
  // Derselbe Satz dreimal: richtig, ohne Komma, Komma an falscher Stelle
  const falschesKomma = S => { const ws = S.split(' '), i = ws.findIndex(w => w.includes('~')), g = ws.map((w, k) => k).filter(k => k !== i && k < ws.length - 1 && k > 0 && !/[,.!?:“„]/.test(ws[k]) && Math.abs(k - i) < 4), k = g[R(0, g.length - 1)]; return k === undefined ? null : ws.map((w, j) => ohne(w) + (j === k ? ',' : '')).join(' '); };
  const dreimal = S => { const f = falschesKomma(S); return f ? WZ('Welcher Satz ist richtig?', [S.replace('~', ','), ohne(S), f]) : tippe(S, ',', KOMMA); };
  const komma = (z, p = .65) => { const t = topf(zeilen(z)); return () => { const S = t(); return halb(p) ? tippe(S, ',', KOMMA) : dreimal(S); }; };
  const wahl = (auf, z) => { const t = topf(zeilen(z).map(x => x.split('|'))); return () => { const [s, ...xs] = t(); return W(auf, xs, s); }; };

  // ============================================================ Satzende
  const ENDE = `Der Bus kommt um sieben|.
    Wir treffen uns am Marktplatz|.
    Mein Bruder spielt Gitarre|.
    Heute fällt die erste Stunde aus|.
    Das Freibad öffnet im Mai|.
    Ich habe mein Handy zu Hause vergessen|.
    Der Film dauert zwei Stunden|.
    Im Winter wird es früh dunkel|.
    Nach der Schule gehe ich zum Training|.
    Die Karten kosten acht Euro|.
    Der Hund schläft unter dem Tisch|.
    Kommst du heute mit ins Kino|?
    Wann fährt der nächste Zug|?
    Hast du meine Jacke gesehen|?
    Wo liegt Lauterbach|?
    Wer hat das Fenster geöffnet|?
    Darf ich mal dein Fahrrad ausleihen|?
    Warum bist du so spät|?
    Wie heißt deine neue Lehrerin|?
    Gibt es noch Karten für das Konzert|?
    Welche Farbe gefällt dir besser|?
    Habt ihr schon gegessen|?
    Achtung, ein Auto|!
    Hör sofort damit auf|!
    Hilfe, ich rutsche ab|!
    Was für ein Tor|!
    Lass mich endlich in Ruhe|!
    So ein Pech|!
    Pass auf, die Platte ist heiß|!
    Herzlichen Glückwunsch zum Geburtstag|!
    Juhu, wir haben gewonnen|!
    Komm sofort her|!
    Wie schön du singst|!
    Halt, da kommt ein Zug|!`;
  const NAME = { '.': 'Punkt', '?': 'Fragezeichen', '!': 'Ausrufezeichen' };
  const zeichen = z => { const t = topf(zeilen(z).map(x => x.split('|'))); return () => { const [s, c] = t(); return W('Welches Zeichen fehlt?', [NAME[c], ...Object.values(NAME).filter(n => n !== NAME[c])], s + ' __'); }; };
  const VERSTECKT = `Ich frage mich, wann der Bus kommt|.
    Mia will wissen, wo du wohnst|.
    Er fragt, ob du mitkommst|.
    Ich weiß nicht, wie das geht|.
    Sag mir bitte, wie spät es ist|.
    Niemand weiß, wer das war|.
    Mich interessiert, warum er geht|.
    Der Lehrer fragt, wer heute fehlt|.
    Wir überlegen, was wir kochen|.
    Ich habe vergessen, wie sie heißt|.
    Tom möchte wissen, was das kostet|.
    Sie erklärt uns, wie der Automat funktioniert|.
    Weißt du, wann der Bus kommt|?
    Kannst du mir sagen, wo der Bahnhof ist|?
    Hast du gehört, was passiert ist|?
    Verstehst du, was ich meine|?
    Wissen Sie, wann der Laden öffnet|?
    Erinnerst du dich, wie er hieß|?
    Kannst du erkennen, was dort steht|?
    Du kommst doch mit, oder|?
    Das ist dein Rad, nicht wahr|?
    Könnten Sie mir helfen|?
    Würdest du kurz warten|?
    Ist dir klar, was das bedeutet|?
    Hast du eine Ahnung, wem das gehört|?
    Fragst du sie, ob sie Zeit hat|?`;
  const GRENZE = zeilen(`Der Bus hält an~ Tom steigt aus.
    Es regnet seit Stunden~ Mia bleibt zu Hause.
    Das Licht geht aus~ Jonas sucht eine Taschenlampe.
    Der Wecker klingelt~ Lena dreht sich um.
    Die Suppe ist heiß~ Oma pustet.
    Wir warten am Bahnhof~ Papa holt uns ab.
    Die Tür steht offen~ Niemand ist da.
    Der Ball rollt auf die Straße~ Autos bremsen.
    Das Spiel ist vorbei~ Emre jubelt.
    Die Pause beginnt~ Alle rennen hinaus.
    Der Hund bellt laut~ Nachbarn schauen aus dem Fenster.
    Mein Akku ist leer~ Ben leiht mir sein Kabel.
    Es schneit~ Kinder bauen einen Schneemann.
    Der Zug hat Verspätung~ Reisende schauen auf die Uhr.
    Die Kerze geht aus~ Rauch steigt auf.
    Das Regal ist voll~ Bücher liegen auf dem Boden.
    Der Wald ist still~ Äste knacken.
    Sina öffnet den Brief~ Ihre Hände zittern.
    Der Kuchen ist fertig~ Selin schneidet ihn an.
    Die Ampel wird rot~ Radfahrer halten an.
    Wir kommen zu spät~ Die Karten sind ausverkauft.
    Die Musik beginnt~ Paare tanzen.
    Das Eis schmilzt~ Kilian leckt schneller.
    Der Strom fällt aus~ Computer gehen aus.
    Die Klasse lacht~ Frau Koch lacht mit.
    Der Wind wird stärker~ Blätter fliegen durch die Luft.`);
  const SZ = [
    ['Punkt, Frage oder Ausruf?', 0, 'Aussage: Punkt. Frage: Fragezeichen. Ausruf oder Befehl: Ausrufezeichen.', 'Kommst du mit?', zeichen(ENDE)],
    ['Versteckte Fragen', 1, 'Schaue auf den Anfang: Beginnt der ganze Satz wie eine Frage, steht ein Fragezeichen. „Ich frage mich, …“ ist eine Aussage.', 'Ich frage mich, wann er kommt.', zeichen(VERSTECKT)],
    ['Wo endet der Satz?', 0, 'Lies laut. Wo du die Stimme senkst und etwas Neues beginnt, steht ein Punkt.', 'Der Bus hält an. Tom steigt aus.', (() => { const t = topf(GRENZE); return () => tippe(t(), '.', 'Ein Punkt fehlt. Tippe das Wort davor an.'); })()],
  ];

  // ============================================================ Wörtliche Rede
  // Sprecher|sagt, fragt oder ruft|was gesprochen wird|Zeichen
  const REDE = zeilen(`Tom|sagt|Ich komme später|.
    Mia|fragt|Hast du Zeit|?
    Der Trainer|ruft|Lauft schneller|!
    Lena|erzählt|Wir waren am Meer|.
    Papa|fragt|Wo ist mein Schlüssel|?
    Jonas|ruft|Warte auf mich|!
    Frau Koch|erklärt|Morgen schreiben wir einen Test|.
    Die Verkäuferin|fragt|Kann ich dir helfen|?
    Emre|antwortet|Das weiß ich nicht|.
    Oma|ruft|Das Essen ist fertig|!
    Selin|fragt|Wann beginnt der Film|?
    Der Arzt|sagt|Du brauchst Ruhe|.
    Ben|flüstert|Da ist jemand|.
    Die Schaffnerin|fragt|Wohin möchten Sie|?
    Sina|schreit|Hör auf|!
    Kilian|meint|Das ist eine gute Idee|.
    Der Busfahrer|ruft|Bitte einsteigen|!
    Meine Schwester|fragt|Leihst du mir dein Rad|?
    Herr Weber|antwortet|Der Laden schließt um sechs|.
    Ein Junge|ruft|Der Ball ist weg|!
    Mama|fragt|Hast du schon gegessen|?
    Lukas|sagt|Mir ist kalt|.
    Die Lehrerin|ruft|Kommt herein|!
    Nele|fragt|Wem gehört die Jacke|?
    Der Kellner|sagt|Die Suppe ist leider aus|.
    Paul|ruft|Wir haben gewonnen|!`).map(x => x.split('|'));
  const VORN = topf(REDE), HINTEN = topf(REDE), LUECKE = topf(REDE), TEIL = topf(REDE);
  const klein = s => s.replace(/^(Der|Die|Mein|Meine|Ein|Eine) /, m => m.toLowerCase());
  const MITTE = zeilen(`Morgen|sagt Tom|fahren wir nach Fulda|.
    Wenn du willst|meint Mia|helfe ich dir|.
    Nach dem Essen|sagt Papa|gehen wir spazieren|.
    Im Sommer|erzählt Lena|waren wir am Meer|.
    Vielleicht|überlegt Ben|ist er schon zu Hause|.
    Am Samstag|sagt Oma|backe ich einen Kuchen|.
    Zuerst|erklärt Frau Koch|lest ihr den Text|.
    Glaubst du|fragt Selin|dass er kommt|?
    Weißt du|fragt Jonas|wo mein Heft ist|?
    Bevor wir gehen|sagt Mama|räumst du auf|.
    Heute Abend|verspricht Papa|schauen wir einen Film|.
    Leider|antwortet der Arzt|musst du im Bett bleiben|.
    In der Pause|schlägt Emre vor|spielen wir Fußball|.
    Hast du Lust|fragt Nele|mit ins Kino zu gehen|?
    Seit gestern|erzählt Kilian|habe ich einen Hund|.
    Beim nächsten Mal|sagt der Trainer|gewinnen wir|.
    Ohne dich|meint Sina|macht es keinen Spaß|.
    Wenn es regnet|sagt Lukas|bleiben wir hier|.
    Kannst du mir sagen|fragt Paul|wie spät es ist|?
    Um acht Uhr|sagt die Lehrerin|fährt der Bus ab|.
    Ehrlich gesagt|flüstert Lena|habe ich Angst|.
    Zu Hause|sagt Oma|ist es am schönsten|.
    Falls du Hunger hast|sagt Mama|steht Suppe im Kühlschrank|.
    Zum Glück|erzählt Ben|ist nichts passiert|.`).map(x => x.split('|'));
  const MIT = topf(MITTE);
  const WR = [
    ['Was wird gesprochen?', 0, 'Wörtliche Rede ist genau das, was jemand sagt. Der Begleitsatz nennt, wer spricht.', 'Tom sagt: „Ich komme später.“ Gesprochen wird: Ich komme später.', () => { const [w, v, s, z] = TEIL(); return W('Was wird gesprochen?', [s + z, w + ' ' + v, w + ' ' + v + ' ' + s[0].toLowerCase() + s.slice(1)], `${w} ${v}: „${s}${z}“`); }],
    ['Begleitsatz vorn', 0, 'Nach dem Begleitsatz steht ein Doppelpunkt. Das Satzzeichen steht vor den Anführungszeichen oben.', 'Mia fragt: „Hast du Zeit?“', () => { const [w, v, s, z] = VORN(), a = `${w} ${v}`; return WZ('Welcher Satz ist richtig?', [`${a}: „${s}${z}“`, ...mix([`${a}, „${s}${z}“`, `${a}: „${s}“${z}`, `${a}: ${s}${z}`, `„${a}: ${s}${z}“`]).slice(0, 2)]); }],
    ['Begleitsatz hinten', 0, 'Nach der wörtlichen Rede steht ein Komma. Der Punkt fällt weg, Fragezeichen und Ausrufezeichen bleiben.', '„Hast du Zeit?“, fragt Mia.', () => { const [w, v, s, z] = HINTEN(), e = z === '.' ? '' : z, n = `${v} ${klein(w)}.`; return WZ('Welcher Satz ist richtig?', [`„${s}${e}“, ${n}`, ...mix([`„${s}${e}“ ${n}`, e ? `„${s},“ ${n}` : `„${s}.“, ${n}`, `„${s}${e}, ${n}“`]).slice(0, 2)]); }],
    ['Welches Zeichen fehlt?', 1, 'Vorn: Doppelpunkt. Hinten: Komma. Was jemand sagt, steht zwischen Anführungszeichen.', 'Tom sagt: „Ich komme.“', () => { const [w, v, s, z] = LUECKE(), e = z === '.' ? '' : z, n = `${v} ${klein(w)}.`, A = 'Welches Zeichen fehlt?', D = 'Doppelpunkt', K = 'Komma', P = 'Punkt', k = R(0, 2);
      return k === 0 ? W(A, [D, K, P], `${w} ${v} __ „${s}${z}“`) : k === 1 ? W(A, [K, D, P], `„${s}${e}“ __ ${n}`) : W(A, [NAME[z], ...Object.values(NAME).filter(x => x !== NAME[z])], `${w} ${v}: „${s} __“`); }],
    ['Begleitsatz in der Mitte', 1, 'Der Begleitsatz steht zwischen zwei Kommas. Die Rede geht klein weiter.', '„Morgen“, sagt Tom, „fahren wir nach Fulda.“', () => { const [a, b, c, z] = MIT(); return WZ('Welcher Satz ist richtig?', [`„${a}“, ${b}, „${c}${z}“`, ...mix([`„${a}“ ${b} „${c}${z}“`, `„${a}, ${b}, ${c}${z}“`, `„${a}“, ${b}: „${c}${z}“`]).slice(0, 2)]); }],
  ];

  // ============================================================ Komma bei Aufzählung, Anrede und Ausruf
  const AUFZ = `Ich kaufe Brot~ Käse und Milch.
    Im Rucksack liegen Hefte~ Stifte und ein Apfel.
    Tom spielt Fußball~ Tennis und Schach.
    Wir waren in Fulda~ Kassel und Gießen.
    Zum Frühstück gibt es Müsli~ Obst und Tee.
    Der Hund ist alt~ müde und hungrig.
    Mia singt~ tanzt und lacht.
    Im Zoo sahen wir Affen~ Löwen und Zebras.
    Die Hose gibt es in Rot~ Blau und Grün.
    Am Montag~ Mittwoch und Freitag habe ich Training.
    Auf die Pizza kommen Käse~ Pilze und Tomaten.
    Er packt Zahnbürste~ Handtuch und Schlafanzug ein.
    Das Zimmer ist hell~ groß und ruhig.
    Lena~ Ben und Emre gehen ins Kino.
    Wir brauchen Mehl~ Eier oder Butter.
    Der Film war lang~ laut und langweilig.
    Im Garten wachsen Rosen~ Tulpen und Kräuter.
    Opa kocht~ backt und bügelt gern.
    Möchtest du Saft~ Wasser oder Tee?
    Sie spricht Deutsch~ Türkisch und Englisch.
    Auf dem Tisch stehen Teller~ Gläser und eine Kanne.
    Der Weg führt durch Wälder~ Wiesen und Dörfer.
    Er war höflich~ ruhig und pünktlich.
    Wir malen~ kleben und basteln.
    In der Schublade sind Scheren~ Kleber und Papier.
    Kommst du am Freitag~ Samstag oder Sonntag?
    Im Team sind Sina~ Paul und Nele.
    Das Wasser war kalt~ klar und tief.
    Mein Onkel repariert Autos~ Roller und Fahrräder.
    Zum Zelten brauchen wir Schlafsäcke~ Lampen und Decken.`;
  const KEIN = zeilen(`Ich esse Brot und Käse.
    Tom und Mia gehen ins Kino.
    Möchtest du Saft oder Wasser?
    Der Hund ist alt und müde.
    Wir fahren nach Kassel oder Fulda.
    Lena singt und tanzt.
    Das Heft und der Stift gehören mir.
    Die Jacke ist warm und leicht.
    Kommst du heute oder morgen?
    Im Garten stehen Bäume und Büsche.
    Er liest Comics und Krimis.
    Wir spielen Karten oder Schach.
    Der Kaffee ist heiß und stark.
    Opa kocht und backt gern.
    Auf dem Hof sind Hühner und Enten.
    Sie lernt Deutsch und Mathematik.
    Das Spiel war kurz und spannend.
    Nimmst du den Bus oder das Rad?
    Wir lachen und reden.
    Der Himmel ist blau und klar.
    Meine Tante und mein Onkel kommen.
    Die Katze schläft auf dem Sofa oder im Bett.
    Das Zimmer hat zwei Fenster und eine Tür.
    Ben kauft Äpfel und Birnen.
    Der Wolf und der Hund sind verwandt.
    Trinkst du Tee oder Kakao?
    Das Wasser ist kalt und tief.
    Nele reitet und schwimmt gern.
    Im Keller stehen Kisten und Koffer.
    Sollen wir laufen oder fahren?`);
  const keinK = (() => { const t = topf(KEIN); return () => { const s = t(), ws = s.split(' '), i = ws.findIndex(w => /^(und|oder)$/.test(w)), setz = k => ws.map((w, j) => j === k ? w + ',' : w).join(' '); return WZ('Welcher Satz ist richtig?', [s, setz(i - 1), setz(i)]); }; })();
  const ANREDE = `Mia~ kommst du mit?
    Kommst du mit~ Mia?
    Tom~ dein Handy klingelt.
    Papa~ wo ist mein Fahrrad?
    Hast du Zeit~ Oma?
    Frau Koch~ ich habe eine Frage.
    Guten Morgen~ Herr Weber!
    Leute~ hört mal zu!
    Setz dich bitte~ Emre.
    Liebe Selin~ vielen Dank für deinen Brief.
    Hallo Ben~ wie geht es dir?
    Kinder~ das Essen ist fertig!
    Was machst du da~ Jonas?
    Danke~ Lena!
    Herr Doktor~ mein Knie tut weh.
    Komm her~ Bello!
    Lukas~ du bist dran.
    Wo wart ihr~ Jungs?
    Sehr geehrte Damen und Herren~ ich möchte mich bewerben.
    Nele~ hast du das Tor gesehen?
    Bis morgen~ Paul!
    Mama~ darf ich noch bleiben?
    Viel Glück~ Sina!
    Kilian~ vergiss deine Jacke nicht.
    Oh~ das tut weh!
    Ja~ ich komme gleich.
    Nein~ das stimmt nicht.
    Au~ mein Finger!
    Hey~ das ist mein Platz!
    Ach~ das macht nichts.
    Juhu~ wir haben frei!
    Schade~ der Laden ist zu.
    Klar~ das mache ich.
    Hm~ das schmeckt gut.`;
  const WARUM = topf([...zeilen(AUFZ).map(s => [s, 0]), ...zeilen(ANREDE).map(s => [s, /^(Oh|Ja|Nein|Au|Hey|Ach|Juhu|Schade|Klar|Hm)~/.test(s) ? 2 : 1])]), GRUND = ['Aufzählung', 'Anrede', 'Ausruf oder kurze Antwort'];
  const KA = [
    ['Aufzählung', 0, 'Zwischen den Teilen einer Aufzählung steht ein Komma. Vor „und“ und „oder“ steht keins.', 'Brot, Käse und Milch', komma(AUFZ)],
    ['Kein Komma vor und', 0, '„und“ und „oder“ ersetzen bei Aufzählungen das Komma.', 'Ich esse Brot und Käse.', keinK],
    ['Anrede und Ausruf', 0, 'Sprichst du jemanden an, trennst du den Namen mit einem Komma ab. Das gilt auch nach „ja“, „nein“ und „oh“.', 'Mia, kommst du mit?', komma(ANREDE, .75)],
    ['Warum steht hier ein Komma?', 1, 'Werden Dinge aufgezählt? Wird jemand angesprochen? Oder steht vorn ein Ausruf?', 'Kommst du mit, Mia? Das ist eine Anrede.', () => { const [s, g] = WARUM(); return W('Warum steht hier ein Komma?', [GRUND[g], ...GRUND.filter((x, i) => i !== g)], s.replace('~', ',')); }],
  ];

  // ============================================================ Komma zwischen Haupt- und Nebensatz
  const NACH = `Ich bleibe zu Hause~ weil es regnet.
    Tom freut sich~ weil er gewonnen hat.
    Wir warten~ bis der Bus kommt.
    Sie fragt~ ob du mitkommst.
    Ich rufe dich an~ wenn ich fertig bin.
    Er ging ins Bett~ obwohl er nicht müde war.
    Ich hoffe~ dass du bald gesund wirst.
    Mia lernt viel~ damit sie die Prüfung schafft.
    Wir gingen schwimmen~ als die Sonne schien.
    Ben hört Musik~ während er kocht.
    Nimm eine Jacke mit~ falls es kalt wird.
    Der Hund bellt~ sobald es klingelt.
    Ich weiß nicht~ wo mein Schlüssel ist.
    Sie erzählte uns~ was passiert war.
    Lena spart Geld~ weil sie ein Rad kaufen will.
    Wir essen~ nachdem alle da sind.
    Mach das Licht aus~ bevor du gehst.
    Er weiß genau~ wie das geht.
    Ich glaube~ dass es heute noch schneit.
    Die Kinder spielten draußen~ bis es dunkel wurde.
    Du darfst kommen~ wann du willst.
    Jonas fehlt~ weil er krank ist.
    Oma lacht~ wenn sie das Foto sieht.
    Das Spiel geht weiter~ obwohl es regnet.
    Selin kennt ihn~ seit sie in Lauterbach wohnt.
    Ich schreibe es auf~ damit ich es nicht vergesse.
    Emre ärgert sich~ dass der Zug zu spät kommt.
    Wir fragten ihn~ warum er so lachte.`;
  const VORNE = `Wenn es regnet~ bleibe ich zu Hause.
    Weil er krank ist~ fehlt Jonas heute.
    Als die Sonne schien~ gingen wir schwimmen.
    Obwohl er müde war~ sah er den Film zu Ende.
    Nachdem wir gegessen hatten~ spielten wir Karten.
    Bevor du gehst~ mach bitte das Licht aus.
    Während Papa kocht~ decke ich den Tisch.
    Falls es kalt wird~ nimm eine Jacke mit.
    Sobald es klingelt~ bellt der Hund.
    Wenn du Zeit hast~ ruf mich an.
    Seit sie in Lauterbach wohnt~ fährt sie mit dem Rad.
    Da der Bus nicht kam~ gingen wir zu Fuß.
    Damit niemand friert~ machen wir die Heizung an.
    Ob er kommt~ weiß ich nicht.
    Dass du gewonnen hast~ freut mich sehr.
    Als ich klein war~ hatte ich Angst vor Hunden.
    Wenn die Ampel rot ist~ musst du warten.
    Weil das Eis dünn ist~ dürfen wir nicht darauf.
    Bis der Film beginnt~ dauert es noch zehn Minuten.
    Obwohl sie geübt hatte~ war sie nervös.
    Was er gesagt hat~ stimmt nicht.
    Wie das funktioniert~ erkläre ich dir später.
    Nachdem es geschneit hatte~ bauten wir einen Schneemann.
    Wenn ich groß bin~ kaufe ich mir ein Motorrad.
    Während es donnert~ sitzt die Katze unter dem Bett.
    Sobald ich fertig bin~ komme ich nach.`;
  const ABER = `Ich wollte kommen~ aber ich war krank.
    Er ist klein~ aber sehr stark.
    Wir fahren nicht mit dem Bus~ sondern gehen zu Fuß.
    Sie nimmt einen Schirm mit~ denn es regnet.
    Das Essen war teuer~ aber lecker.
    Das ist kein Hund~ sondern ein Wolf.
    Mia bleibt zu Hause~ denn sie hat Fieber.
    Ich mag Katzen~ aber keine Spinnen.
    Der Film beginnt nicht um sieben~ sondern um acht.
    Ben lernt viel~ denn morgen ist ein Test.
    Die Jacke ist schön~ aber zu groß.
    Tom kommt nicht heute~ sondern morgen.
    Wir müssen laufen~ denn der Zug fährt gleich.
    Der Weg ist kurz~ aber steil.
    Sie spielt nicht Gitarre~ sondern Klavier.
    Ich esse nichts~ denn ich habe keinen Hunger.
    Das Rad ist alt~ doch es fährt gut.
    Er suchte lange~ doch er fand nichts.
    Lena ist müde~ trotzdem geht sie zum Training.
    Es ist kalt~ deshalb ziehe ich eine Mütze an.
    Der Laden ist zu~ also gehen wir nach Hause.
    Wir haben verloren~ trotzdem feiern wir.
    Mein Akku ist leer~ deshalb kann ich nicht anrufen.
    Die Suppe ist heiß~ aber sie schmeckt gut.`;
  const BINDE = 'weil dass wenn ob obwohl damit als während falls sobald nachdem bevor bis seit da was wo wie wann warum'.split(' ');
  const finde = (() => { const t = topf([...zeilen(NACH), ...zeilen(VORNE)]); return () => { const s = ohne(t().replace('~', ',')), ws = s.split(' '), i = ws.findIndex((w, k) => BINDE.includes(w.toLowerCase()) && (k === 0 || ws[k - 1].endsWith(',')));
    return on('Welches Wort leitet den Nebensatz ein? Tippe es an.', { satz: true, wahl: ws.map(n => ({ n })), l: i, key: 'b' + s }); }; })();
  const KN = [
    ['Den Nebensatz finden', 0, 'Ein Nebensatz beginnt oft mit weil, dass, wenn, ob oder obwohl. Sein Verb steht am Ende.', 'weil es regnet', finde],
    ['Nebensatz hinten', 0, 'Das Komma steht direkt vor dem Bindewort.', 'Ich bleibe zu Hause, weil es regnet.', komma(NACH)],
    ['Nebensatz vorn', 1, 'Steht der Nebensatz vorn, kommt das Komma nach seinem Verb. Dann treffen zwei Verben aufeinander.', 'Wenn es regnet, bleibe ich zu Hause.', komma(VORNE)],
    ['aber, sondern, denn', 0, 'Vor aber, sondern, denn und doch steht ein Komma.', 'Er ist klein, aber stark.', komma(ABER)],
  ];

  // ============================================================ Komma bei Relativsatz, Einschub und um … zu
  const RELA = `Das ist der Hund~ der immer bellt.
    Ich suche die Jacke~ die du mir geliehen hast.
    Kennst du das Mädchen~ das dort wartet?
    Wir besuchen den Onkel~ der in Kassel wohnt.
    Er trägt die Schuhe~ die er gestern gekauft hat.
    Das ist das Buch~ von dem ich erzählt habe.
    Sie hilft dem Mann~ der hingefallen ist.
    Gib mir den Stift~ der auf dem Tisch liegt.
    Hier wohnt die Frau~ der das Café gehört.
    Ich mag Filme~ die spannend sind.
    Das ist der Junge~ dessen Rad gestohlen wurde.
    Wir suchen ein Zelt~ in das vier Leute passen.
    Mia zeigt uns das Foto~ das sie gemacht hat.
    Das ist die Stadt~ in der ich geboren bin.
    Er isst den Kuchen~ den Oma gebacken hat.
    Dort steht der Bus~ mit dem wir fahren.
    Ich kenne jemanden~ der dir helfen kann.
    Wo ist das Heft~ das hier lag?
    Wir sahen einen Vogel~ der ganz blau war.
    Das sind die Freunde~ mit denen ich spiele.
    Der Hund, der laut bellt~ gehört Tom.
    Die Jacke, die dort hängt~ ist neu.
    Das Mädchen, das gewonnen hat~ heißt Selin.
    Der Film, den wir gesehen haben~ war lustig.
    Die Leute, die nebenan wohnen~ sind nett.
    Das Haus~ das leer steht, wird verkauft.
    Der Zug~ der um acht fährt, ist pünktlich.
    Die Frau~ die uns half, war Ärztin.
    Der Kuchen~ den du gebacken hast, schmeckt gut.
    Die Stadt~ in der er wohnt, liegt am Meer.`;
  const EIN = `Herr Weber, unser Nachbar~ ist krank.
    Mia~ meine beste Freundin, zieht um.
    Fulda~ eine alte Stadt, hat einen großen Dom.
    Bello, der Hund von Tom~ ist verschwunden.
    Frau Koch~ unsere Lehrerin, kommt aus Kassel.
    Wir treffen Lena~ die Schwester von Ben.
    Das ist Emre~ unser neuer Torwart.
    Am Montag, dem ersten Schultag~ regnete es.
    Mein Bruder~ ein guter Schwimmer, hat gewonnen.
    Der Hoherodskopf, ein Berg im Vogelsberg~ ist oft verschneit.
    Ich lese ein Buch von Kästner~ meinem Lieblingsautor.
    Paul, der Jüngste im Team~ schoss das Tor.
    Der Gepard~ das schnellste Landtier, jagt am Tag.
    Opa, ein echter Langschläfer~ steht um elf auf.
    Wir fahren nach Berlin~ der Hauptstadt von Deutschland.
    Die Alster~ ein Fluss in Hamburg, ist sehr beliebt.
    Sina, die Klassensprecherin~ leitet das Gespräch.
    Ich esse gern Obst~ besonders Äpfel.
    Er mag Sport~ vor allem Handball.
    Wir treffen uns am Samstag~ also morgen.
    Sie spielt ein Instrument~ nämlich Geige.
    Der Wal, ein Säugetier~ atmet Luft.
    Das ist Herr Yilmaz~ der Hausmeister.
    Gold~ ein weiches Metall, rostet nicht.`;
  const UMZU = `Er rennt schnell~ um den Bus zu bekommen.
    Sie ging weg~ ohne sich zu verabschieden.
    Er spielt am Handy~ statt zu lernen.
    Ich stehe früh auf~ um zu joggen.
    Wir sparen Geld~ um in den Urlaub zu fahren.
    Tom verließ das Haus~ ohne die Tür zu schließen.
    Mia ruft an~ um sich zu entschuldigen.
    Lena liest ein Buch~ statt fernzusehen.
    Er hob den Stein auf~ ohne nachzudenken.
    Wir brauchen Mehl~ um einen Kuchen zu backen.
    Ben fährt Rad~ statt den Bus zu nehmen.
    Sie lernt Spanisch~ um in Madrid zu arbeiten.
    Der Dieb floh~ ohne Spuren zu hinterlassen.
    Oma setzt die Brille auf~ um besser zu sehen.
    Jonas redet~ statt zuzuhören.
    Wir gingen leise~ um niemanden zu wecken.
    Er fuhr los~ ohne sich anzuschnallen.
    Selin trainiert jeden Tag~ um schneller zu werden.
    Um pünktlich zu sein~ fahren wir früh los.
    Statt zu helfen~ schaute er nur zu.
    Ohne zu zögern~ sprang sie ins Wasser.
    Um Strom zu sparen~ schalten wir das Licht aus.
    Emre klettert auf die Leiter~ um die Lampe zu wechseln.
    Sie kaufte die Schuhe~ ohne sie anzuprobieren.
    Um Geld zu verdienen~ trägt Paul Zeitungen aus.
    Statt zu schlafen~ chatten sie die ganze Nacht.`;
  const WARUM2 = topf([...zeilen(RELA).slice(0, 20).map(s => [s, 0]), ...zeilen(EIN).filter(s => !/besonders|vor allem|also|nämlich/.test(s)).map(s => [s, 1]), ...zeilen(UMZU).map(s => [s, 2])]), GRUND2 = ['Relativsatz', 'Einschub', 'um, ohne oder statt mit zu'];
  const KJ = [
    ['Relativsatz', 0, 'Ein Relativsatz beginnt mit der, die, das, den oder dem und erklärt ein Nomen. Er wird immer abgetrennt, in der Mitte mit zwei Kommas.', 'Der Hund, der laut bellt, gehört Tom.', komma(RELA)],
    ['Einschub', 1, 'Erklärst du einen Namen oder ein Nomen genauer, steht vor und nach der Erklärung ein Komma.', 'Herr Weber, unser Nachbar, ist krank.', komma(EIN)],
    ['um, ohne, statt', 1, 'Beginnt ein Teil mit um, ohne oder statt und folgt ein „zu“, trennst du ihn mit einem Komma ab.', 'Er rennt, um den Bus zu bekommen.', komma(UMZU)],
    ['Welcher Grund?', 1, 'Beginnt es mit der, die, das und einem Verb am Ende? Wird ein Name erklärt? Oder steht dort „um … zu“?', 'Das ist Emre, unser neuer Torwart. Das ist ein Einschub.', () => { const [s, g] = WARUM2(); return W('Warum steht hier ein Komma?', [GRUND2[g], ...GRUND2.filter((x, i) => i !== g)], s.replace('~', ',')); }],
  ];

  Object.assign(global.BT_THEMEN, { sz: bau('sz', 'Satzende', ['Satz-', 'ende'], SZ), wr: bau('wr', 'Wörtliche Rede', ['Wörtliche', 'Rede'], WR), ka: bau('ka', 'Komma bei Aufzählungen und Anreden', ['Komma', ''], KA), kn: bau('kn', 'Komma bei Nebensätzen', ['Komma', ''], KN), kj: bau('kj', 'Komma bei Einschüben', ['Komma', ''], KJ) });
})(typeof window !== 'undefined' ? window : globalThis);
