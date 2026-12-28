/* Basistraining Englisch: Verben. Ein Päckchen regelmäßige Verben (Schreibregeln mit ed), dann zwölf Päckchen unregelmäßige Verben nach Muster und Häufigkeit; je Verb: Grundform, simple past, past participle, Deutsch, Satz im simple past, Satz mit past participle (_ = Lücke), bei regelmäßigen Verben dazu ein typischer Schreibfehler.
   Umfang nach den hessischen Lehrplänen Englisch (Realschule: rund 70 Verben in Klasse 6, je 20 weitere in 7 und 8; Hauptschule: Formen zu den Themen). Alle Sätze neu geschrieben.
   formen: 2 = nur simple past, 3 = alle drei Formen. Aufgaben im Format von gse.js (wahl, wort, ord, hoer, text). */
(function (global) {
  'use strict';
  const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1)), Z = xs => xs[R(0, xs.length - 1)];
  const mix = xs => { const a = xs.slice(); for (let i = a.length - 1; i > 0; i--) { const j = R(0, i); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const P = [
    ['Regelmäßige Verben', 'Hänge ed an: play – played. Endet das Verb auf e, kommt nur d dazu. Bei try und carry wird y zu ied. Bei stop und plan verdoppelst du den letzten Buchstaben.', [
      ['play', 'played', 'played', 'spielen', 'We _ football in the park.', 'I have never _ tennis.', 'plaied'],
      ['help', 'helped', 'helped', 'helfen', 'I _ my grandma in the garden.', 'You have _ me a lot.', 'helpt'],
      ['like', 'liked', 'liked', 'mögen', 'He _ the new film.', 'I have always _ dogs.', 'likeed'],
      ['dance', 'danced', 'danced', 'tanzen', 'They _ all night at the party.', 'She has _ in many shows.', 'danceed'],
      ['try', 'tried', 'tried', 'versuchen', 'She _ to open the box.', 'Have you ever _ sushi?', 'tryed'],
      ['carry', 'carried', 'carried', 'tragen', 'He _ the heavy bag upstairs.', 'I have _ this box all day.', 'carryed'],
      ['stop', 'stopped', 'stopped', 'anhalten, aufhören', 'The bus _ at the corner.', 'The rain has _ . Let’s go!', 'stoped'],
      ['plan', 'planned', 'planned', 'planen', 'We _ a trip to London.', 'Mum has _ a big surprise.', 'planed']]],
    ['Die wichtigsten', 'Diese acht Verben brauchst du ständig. Lerne sie zuerst.', [
      ['be', 'was/were', 'been', 'sein', 'The film _ really funny.', 'I have never _ to London.'],
      ['have', 'had', 'had', 'haben', 'We _ pizza for lunch yesterday.', 'I have _ this bike for two years.'],
      ['do', 'did', 'done', 'tun, machen', 'I _ my homework after school.', 'Have you _ your homework?'],
      ['go', 'went', 'gone', 'gehen, fahren', 'Last Sunday we _ to the zoo.', 'Tom is not here. He has _ home.'],
      ['get', 'got', 'got', 'bekommen', 'She _ a new phone for her birthday.', 'I have just _ a message from Mia.'],
      ['make', 'made', 'made', 'machen, herstellen', 'My dad _ a cake last night.', 'Look! I have _ a card for you.'],
      ['say', 'said', 'said', 'sagen', '“Hello!”, he _ .', 'She has already _ sorry.'],
      ['see', 'saw', 'seen', 'sehen', 'I _ a fox in our garden last night.', 'Have you ever _ a shark?']]],
    ['Alles bleibt gleich', 'Hier ändert sich nichts: cut – cut – cut.', [
      ['cut', 'cut', 'cut', 'schneiden', 'He _ the bread with a big knife.', 'I have _ my finger.'],
      ['put', 'put', 'put', 'legen, stellen', 'She _ the keys on the table.', 'Where have you _ my bag?'],
      ['let', 'let', 'let', 'lassen', 'Mum _ me stay up late on Friday.', 'Dad has never _ me drive the car.'],
      ['hit', 'hit', 'hit', 'schlagen, treffen', 'The ball _ the window.', 'The ball has _ the wall three times.'],
      ['hurt', 'hurt', 'hurt', 'verletzen, wehtun', 'I _ my knee at football training.', 'Ben has _ his arm.'],
      ['cost', 'cost', 'cost', 'kosten', 'The tickets _ ten pounds.', 'This trip has _ a lot of money.'],
      ['shut', 'shut', 'shut', 'schließen', 'She _ the door and went out.', 'Have you _ the window?'],
      ['set', 'set', 'set', 'setzen, stellen', 'He _ the alarm for six o’clock.', 'I have _ the table for dinner.']]],
    ['Mit -ought und -aught', 'Diese Formen klingen am Ende gleich. bring, buy, think und fight haben ought, catch und teach haben aught.', [
      ['bring', 'brought', 'brought', 'bringen', 'Lucy _ her dog to school.', 'I have _ some cake for you.'],
      ['buy', 'bought', 'bought', 'kaufen', 'We _ a present for Grandma.', 'Mum has _ new shoes.'],
      ['think', 'thought', 'thought', 'denken', 'I _ the test was easy.', 'I have _ about your question.'],
      ['fight', 'fought', 'fought', 'kämpfen', 'The two cats _ in the garden.', 'The knights have _ for hours.'],
      ['catch', 'caught', 'caught', 'fangen', 'Tom _ the ball with one hand.', 'The police have _ the thief.'],
      ['teach', 'taught', 'taught', 'unterrichten, beibringen', 'My uncle _ me to swim.', 'Mrs Hill has _ English for ten years.']]],
    ['Zwei gleiche mit -t', 'Die zweite und die dritte Form sind gleich und enden auf t.', [
      ['feel', 'felt', 'felt', 'fühlen', 'I _ tired after the match.', 'She has _ ill all day.'],
      ['keep', 'kept', 'kept', 'behalten', 'He _ the old photos in a box.', 'I have _ your secret.'],
      ['sleep', 'slept', 'slept', 'schlafen', 'We _ in a tent last summer.', 'The baby has _ for three hours.'],
      ['leave', 'left', 'left', 'verlassen, abfahren', 'The train _ at eight o’clock.', 'I have _ my jacket at school.'],
      ['meet', 'met', 'met', 'treffen', 'I _ my best friend in Year 5.', 'Have you _ my sister?'],
      ['lose', 'lost', 'lost', 'verlieren', 'Our team _ the match.', 'Oh no! I have _ my key.'],
      ['send', 'sent', 'sent', 'schicken', 'Emma _ me a funny photo.', 'I have _ you an email.'],
      ['spend', 'spent', 'spent', 'ausgeben, verbringen', 'We _ a week at the beach.', 'He has _ all his money.']]],
    ['Zwei gleiche mit -d', 'Die zweite und die dritte Form sind gleich. Viele enden auf d.', [
      ['find', 'found', 'found', 'finden', 'She _ a coin on the street.', 'Have you _ your glasses?'],
      ['hold', 'held', 'held', 'halten', 'He _ the baby very carefully.', 'I have never _ a snake.'],
      ['tell', 'told', 'told', 'erzählen', 'Grandpa _ us a story.', 'I have _ you the truth.'],
      ['sell', 'sold', 'sold', 'verkaufen', 'They _ their old car last week.', 'The shop has _ all the tickets.'],
      ['hear', 'heard', 'heard', 'hören', 'I _ a strange noise last night.', 'Have you _ this song?'],
      ['stand', 'stood', 'stood', 'stehen', 'We _ at the bus stop for an hour.', 'The tree has _ here for years.'],
      ['understand', 'understood', 'understood', 'verstehen', 'I _ every word of the story.', 'Have you _ the rules?'],
      ['sit', 'sat', 'sat', 'sitzen', 'The cat _ on my book.', 'She has _ in the sun all day.']]],
    ['Mit i, a und u', 'Aus i wird a, dann u: sing – sang – sung. Bei come, become und run sieht die dritte Form aus wie die erste.', [
      ['begin', 'began', 'begun', 'beginnen', 'The film _ at seven o’clock.', 'The lesson has already _ .'],
      ['drink', 'drank', 'drunk', 'trinken', 'He _ two glasses of water.', 'Who has _ my juice?'],
      ['sing', 'sang', 'sung', 'singen', 'We _ songs at the campfire.', 'She has _ in a band for years.'],
      ['swim', 'swam', 'swum', 'schwimmen', 'I _ in the lake last summer.', 'Have you ever _ in the sea?'],
      ['ring', 'rang', 'rung', 'klingeln', 'My phone _ in the middle of the film.', 'The bell has _ . Let’s go in.'],
      ['come', 'came', 'come', 'kommen', 'My cousin _ to my party.', 'The bus has just _ .'],
      ['become', 'became', 'become', 'werden', 'They _ good friends.', 'He has _ a famous singer.'],
      ['run', 'ran', 'run', 'rennen', 'The dog _ after the ball.', 'I have never _ so fast.']]],
    ['Dritte Form mit -en 1', 'Die dritte Form endet auf en: eat – ate – eaten.', [
      ['eat', 'ate', 'eaten', 'essen', 'We _ fish and chips on Friday.', 'Who has _ my sandwich?'],
      ['give', 'gave', 'given', 'geben', 'She _ me her phone number.', 'Dad has _ me five pounds.'],
      ['take', 'took', 'taken', 'nehmen', 'We _ the bus to town.', 'Someone has _ my pen.'],
      ['fall', 'fell', 'fallen', 'fallen', 'Leo _ off his bike yesterday.', 'The picture has _ off the wall.'],
      ['write', 'wrote', 'written', 'schreiben', 'He _ a letter to his grandma.', 'I have _ three pages.'],
      ['drive', 'drove', 'driven', 'fahren (Auto)', 'My aunt _ us to the station.', 'Have you ever _ a tractor?'],
      ['ride', 'rode', 'ridden', 'reiten, fahren (Rad)', 'I _ my bike to school.', 'She has never _ a horse.'],
      ['forget', 'forgot', 'forgotten', 'vergessen', 'I _ my homework again.', 'Oh no! We have _ the tickets.']]],
    ['Mit -ew und -own', 'Aus ow wird ew, dann own: know – knew – known. fly, draw, wear und show gehen ihren eigenen Weg.', [
      ['know', 'knew', 'known', 'wissen, kennen', 'She _ all the answers.', 'I have _ Ben since Year 1.'],
      ['grow', 'grew', 'grown', 'wachsen', 'The plant _ very fast.', 'You have _ a lot!'],
      ['throw', 'threw', 'thrown', 'werfen', 'He _ the ball over the fence.', 'Who has _ this paper on the floor?'],
      ['blow', 'blew', 'blown', 'blasen, wehen', 'The wind _ my hat away.', 'She has _ out the candles.'],
      ['fly', 'flew', 'flown', 'fliegen', 'The bird _ out of the window.', 'Have you ever _ in a helicopter?'],
      ['draw', 'drew', 'drawn', 'zeichnen', 'Mia _ a picture of her cat.', 'He has _ a map of the island.'],
      ['wear', 'wore', 'worn', 'tragen (Kleidung)', 'She _ a red dress at the party.', 'I have never _ this shirt.'],
      ['show', 'showed', 'shown', 'zeigen', 'He _ us his new room.', 'I have _ you all my photos.']]],
    ['Dritte Form mit -en 2', 'In der zweiten Form steht oft ein o, die dritte endet auf en: speak – spoke – spoken.', [
      ['speak', 'spoke', 'spoken', 'sprechen', 'I _ to the teacher after the lesson.', 'Have you _ to your parents?'],
      ['break', 'broke', 'broken', 'zerbrechen, kaputt machen', 'My brother _ my headphones.', 'Someone has _ the window.'],
      ['choose', 'chose', 'chosen', 'wählen, aussuchen', 'She _ the blue bag.', 'Have you _ a book?'],
      ['steal', 'stole', 'stolen', 'stehlen', 'The thief _ a gold ring.', 'Someone has _ my bike!'],
      ['wake', 'woke', 'woken', 'aufwachen, wecken', 'I _ up at five o’clock.', 'The noise has _ the baby.'],
      ['hide', 'hid', 'hidden', 'verstecken', 'He _ the present under his bed.', 'Where have you _ my shoes?'],
      ['bite', 'bit', 'bitten', 'beißen', 'The dog _ the postman.', 'A mosquito has _ me.'],
      ['freeze', 'froze', 'frozen', 'gefrieren, frieren', 'The lake _ last winter.', 'The water has _ . Be careful!']]],
    ['Zwei gleiche: noch mehr', 'Die zweite und die dritte Form sind gleich. read schreibt man immer gleich, aber man spricht die Vergangenheit wie red.', [
      ['build', 'built', 'built', 'bauen', 'We _ a tree house last year.', 'They have _ a new school.'],
      ['lend', 'lent', 'lent', 'verleihen', 'My friend _ me her bike.', 'I have _ him my calculator.'],
      ['pay', 'paid', 'paid', 'bezahlen', 'Dad _ for the ice cream.', 'Have you _ for the tickets?'],
      ['read', 'read', 'read', 'lesen', 'Last week I _ a book about sharks.', 'Have you _ this comic?'],
      ['win', 'won', 'won', 'gewinnen', 'Our team _ the match.', 'She has _ a prize.'],
      ['lead', 'led', 'led', 'führen', 'The path _ us to an old castle.', 'He has _ the team for three years.'],
      ['feed', 'fed', 'fed', 'füttern', 'We _ the ducks in the park.', 'Have you _ the cat?'],
      ['mean', 'meant', 'meant', 'bedeuten, meinen', 'I _ the other door.', 'Music has always _ a lot to me.']]],
    ['Neue Vokale', 'Der Vokal in der Mitte ändert sich, die zweite und die dritte Form sind gleich: dig – dug – dug.', [
      ['hang', 'hung', 'hung', 'hängen', 'She _ her jacket on the door.', 'I have _ the picture on the wall.'],
      ['stick', 'stuck', 'stuck', 'kleben, stecken', 'He _ a photo in his book.', 'The key has _ in the lock.'],
      ['dig', 'dug', 'dug', 'graben', 'The dog _ a hole in the garden.', 'They have _ a deep hole.'],
      ['swing', 'swung', 'swung', 'schwingen', 'The monkey _ from tree to tree.', 'The door has _ open.'],
      ['shoot', 'shot', 'shot', 'schießen', 'He _ the ball into the goal.', 'She has _ three goals today.'],
      ['shine', 'shone', 'shone', 'scheinen', 'The sun _ all day.', 'The sun has _ all morning.'],
      ['slide', 'slid', 'slid', 'rutschen', 'The children _ down the hill.', 'The plate has _ off the table.'],
      ['lay', 'laid', 'laid', 'legen', 'The hen _ an egg this morning.', 'The hen has _ two eggs.']]],
    ['Für Profis', 'Diese Verben haben drei verschiedene Formen oder eine besondere dritte Form. Lerne sie in kleinen Portionen.', [
      ['tear', 'tore', 'torn', 'zerreißen', 'He _ the letter into pieces.', 'I have _ my new jeans.'],
      ['rise', 'rose', 'risen', 'steigen, aufgehen', 'The sun _ at six o’clock.', 'The river has _ after the rain.'],
      ['shake', 'shook', 'shaken', 'schütteln', 'She _ her head.', 'Have you _ the bottle?'],
      ['lie', 'lay', 'lain', 'liegen', 'We _ on the beach all day.', 'The dog has _ here since lunch.'],
      ['sink', 'sank', 'sunk', 'sinken', 'The Titanic _ in 1912.', 'The boat has _ .'],
      ['beat', 'beat', 'beaten', 'schlagen, besiegen', 'We _ the other team last week.', 'Nobody has ever _ her at chess.'],
      ['forgive', 'forgave', 'forgiven', 'verzeihen', 'He said sorry and I _ him.', 'She has _ her brother.'],
      ['spread', 'spread', 'spread', 'verbreiten, ausbreiten', 'The news _ very quickly.', 'The fire has _ to the next house.']]],
  ];
  const PAECK = P.map(([name, tipp, vs], i) => ({ nr: i + 1, name, tipp, verben: vs.map(([g, p, pp, de, s2, s3, falsch], j) => ({ falsch, id: i + '-' + j, p: i, g, past: p.split('/')[0], pasts: p.split('/'), pZeig: p.replace('/', ' / '), part: pp, de, s2, s3 })) }));
  const ALLE = PAECK.flatMap(p => p.verben);
  // falsche regelmäßige Form (goed, cutted): typischer Fehler
  const DOPPELT = ['cut', 'put', 'let', 'hit', 'shut', 'set', 'get', 'sit', 'swim', 'begin', 'forget', 'win', 'run', 'dig'];
  const ed = g => DOPPELT.includes(g) ? g + g.slice(-1) + 'ed' : /e$/.test(g) ? g + 'd' : /[^aeiou]y$/.test(g) ? g.slice(0, -1) + 'ied' : g + 'ed';
  // Aussprache: read (Vergangenheit) klingt wie red
  const KLANG = (v, f) => v.g === 'read' && f > 1 ? 'red' : f === 1 ? v.g : f === 2 ? v.past : v.part;
  const FORM = { 2: 'simple past', 3: 'past participle' }, wert = (v, f) => f === 3 ? v.part : f === 2 ? v.past : v.g;
  const karte = n => ({ h: String(n).replace(/&/g, '&amp;'), n });
  const wahl = (v, auf, xs, m = {}) => { const o = mix([...new Set(xs)].slice(0, 3)); return { op: 'gs', en: true, v, auf, t: '?', wahl: o.map(karte), l: o.indexOf(xs[0]), k: null, ...m }; };
  // ---------------- Aufgabenarten
  const teile = d => d.replace(/\(.*?\)/g, '').split(/,\s*/).map(t => t.trim()), nah = (a, b) => teile(a.de).some(t => teile(b.de).includes(t));   // legen/legen, schlagen/schlagen nie zusammen
  const andereDe = v => mix(PAECK[v.p].verben.concat(Z(PAECK).verben, Z(PAECK).verben).filter(x => !nah(x, v) && !x.pasts.includes(v.past))).map(x => x.de);
  const TON_DA = false;   // Aufnahmen vorhanden (ton/en, Liste englisch_bau/ton_verben.json)? Ohne sie zeigt die Seite keine Hörtasten
  const verstehen = v => wahl(v, 'Was bedeutet das Verb?', [v.de, ...andereDe(v)], { ...(TON_DA ? { hoer: KLANG(v, 2) } : {}), text: v.past === v.g ? `Yesterday: ${v.past}` : v.past, f: 2 });
  const waehlen = (v, f = 2) => { const w = wert(v, f), x = [w, v.falsch || ed(v.g), ...(f === 3 && v.past !== w ? [v.past] : []), ...(v.g !== w ? [v.g] : []), ...mix(PAECK[v.p].verben.filter(o => o !== v)).map(o => wert(o, f))].filter((y, i, a) => i === 0 || (y !== w && !v.pasts.includes(y) || (f === 3 && y === v.past && y !== w)));
    return wahl(v, `Welche Form ist das ${FORM[f]}?`, x, { text: v.g, f }); };
  const schreiben = (v, f = 2) => ({ op: 'gs', en: true, v, f, k: null, auf: `Schreibe das ${FORM[f]}.`, text: v.de, t: f === 3 ? `${v.g} – ${v.pZeig} – ?` : v.past === v.part ? `${v.g} – ?` : `${v.g} – ? – ${v.part}`, wort: wert(v, f), alt: f === 2 ? v.pasts : [], l: wert(v, f), wn: true });
  const satz = (v, f = 2) => ({ op: 'gs', en: true, v, f, k: null, auf: f === 2 ? 'Setze das Verb in das simple past.' : 'Setze das past participle ein.', text: (f === 2 ? v.s2 : v.s3).replace('_', '__').replace('__ .', '__.').replace('__ !', '__!'), t: `${v.g} – ?`, wort: wert(v, f), alt: [], l: wert(v, f), wn: true });
  const ordnen = v => { const xs = [v.g, v.past, v.part]; let o; do { o = mix([0, 1, 2]); } while (o.every((x, i) => x === i)); return { op: 'gs', en: true, v, f: 3, k: null, auf: 'Verschiebe: Grundform, simple past, past participle.', text: v.de, t: '?', ord: o.map(i => xs[i]), l: [0, 1, 2].map(i => 'ABC'[o.indexOf(i)]).join(' ') }; };
  const dreiVersch = v => new Set([v.g, v.past, v.part]).size === 3;
  // Es werden immer alle drei Formen zusammen geübt (go – went – gone)
  const gleich = v => v.past === v.part;
  // Regelmäßige Verben (Päckchen 0): verstehen, auswählen, schreiben, im Satz
  const ueben = nr => { const vs = PAECK[nr].verben, r = f => mix(vs).map(f); return [...r(verstehen), ...r(v => waehlen(v, Z([2, 3]))), ...r(v => schreiben(v)), ...r(v => satz(v, Z([2, 3])))]; };
  // Unregelmäßige Verben: eine Liste, wichtige Verben zuerst
  const ZUERST = 'be have do go get make say see take come know think give find tell become leave feel put bring begin keep hold write stand hear let mean meet run pay sit speak read grow lose fall send build understand eat drink buy sleep sell win wear drive fly break choose forget swim sing ride throw catch teach spend cut hurt draw show wake fight'.split(' ');
  const UNREGEL = PAECK.slice(1).flatMap(p => p.verben).sort((a, b) => { const q = v => { const i = ZUERST.indexOf(v.g); return i < 0 ? 999 : i; }; return q(a) - q(b) || a.p - b.p; });
  const ALPHA = UNREGEL.slice().sort((a, b) => a.g < b.g ? -1 : 1);   // Reihenfolge der Liste; Nummern im QR-Code
  const reihe = () => { const o = []; for (let i = 0; i < UNREGEL.length; i += 10) o.push(...mix(UNREGEL.slice(i, i + 10))); return o; };
  const lernen = vs => { const r = f => mix(vs).map(f); return [...r(v => dreiVersch(v) ? ordnen(v) : waehlen(v, 3)), ...r(v => schreiben(v, 2)), ...mix(vs.filter(v => !gleich(v))).map(v => schreiben(v, 3)), ...r(v => satz(v, Z([2, 3])))]; };
  // Check Out: jedes Verb im simple past und als past participle, einmal davon im Satz
  const checkOutListe = vs => { const a = mix(vs), im = Math.random() < .5 ? 0 : 1; return [...a.map((v, i) => i % 2 === im ? satz(v) : schreiben(v)), ...mix(a.map((v, i) => i % 2 === im && !gleich(v) ? schreiben(v, 3) : satz(v, 3)))]; };
  const checkOut = nr => checkOutListe(PAECK[nr].verben);
  const woerter = () => { const o = {}; ALLE.forEach(v => [1, 2, 3].forEach(f => { const w = KLANG(v, f); o[w] = 1; })); return Object.keys(o); };
  global.BT_VERB = { NAME: 'Verben', KURZ: ['Englische', 'Verben'], PARAM: 'verben', EINS: 'Verb', VIELE: 'Verben', TITEL: 'Verben', TON_DA, PAECK, ALLE, FORM, wert, ed, KLANG, verstehen, waehlen, schreiben, satz, ordnen, ueben, lernen, gleich, reihe, UNREGEL, ALPHA, checkOut, checkOutListe, woerter };
})(typeof window !== 'undefined' ? window : globalThis);
