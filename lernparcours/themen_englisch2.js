/* Lernparcours – Englisch, weitere Zeitformen: Present Progressive (ei), Past Progressive (ew), Present Perfect (er), Past Perfect (eq), Future (eu).
 * Umfang nach den hessischen Lehrplänen und den Niveaustufen Englisch 5 bis 10. Bausteine (Personen, Tätigkeiten, Aufgabenarten) aus themen_englisch.js, alle Sätze neu geschrieben.
 * Je Zeile: [Name, Stufe, Regel, Beispiel, Aufgabe]. Prüfen: pruefe_sprache.js
 */
(function (global) {
  'use strict';
  const { VERBEN, Z, halb, topf, W, T, O, gr, WER, NAMEN, LAUF, NICHTI, be, war, form, bau } = global.BT_ENGLISCH;
  const L = 'Was passt in die Lücke?', ORD = 'Ordne die Frage. Das erste Wort steht oben.', ANTW = 'Welche Antwort passt?', SATZ = 'Welcher Satz ist richtig?';
  const PART = { eat: 'eaten', drink: 'drunk', read: 'read', write: 'written', ride: 'ridden', sing: 'sung', buy: 'bought', take: 'taken', make: 'made', speak: 'spoken', swim: 'swum', draw: 'drawn', sleep: 'slept', meet: 'met', feed: 'fed' };
  const part = v => PART[v.g] || v.past, FERTIG = LAUF.filter(v => part(v) !== v.g);   // ohne read: Dort sehen alle drei Formen gleich aus
  const ANDERE = WER.filter(w => w[0] !== 'I'), nicht = w => w[0] === 'I' ? 'am not' : be(w) + 'n’t', zwei = xs => { const a = Z(xs); let b; do b = Z(xs); while (b === a); return [a, b]; };
  const reihe = z => topf(z.split('\n').map(x => x.trim().split('|')));   // je Zeile: Satz|richtig|falsch|falsch

  // ============================================================ Present Progressive
  const ING = reihe(`Ben is __ a letter. (write)|writing|writeing|writting
    The children are __ in the lake. (swim)|swimming|swiming|swimeing
    Look! The dog is __ in the park. (run)|running|runing|runeing
    Mum is __ a cake. (make)|making|makeing|makking
    The cat is __ on my bed. (sit)|sitting|siting|sitteing
    They are __ to loud music. (dance)|dancing|danceing|danccing
    Tom is __ photos of the castle. (take)|taking|takeing|takking
    The bus is __. (come)|coming|comeing|comming
    We are __ dinner right now. (have)|having|haveing|havving
    Mia is __ her new bike. (ride)|riding|rideing|ridding
    Dad is __ the bread. (cut)|cutting|cuting|cuteing
    It is __ cold. (get)|getting|geting|geteing
    I am __ the books on the shelf. (put)|putting|puting|puteing
    Are you __ my pen? (use)|using|useing|ussing
    We are __ in town. (shop)|shopping|shoping|shopeing
    Our team is __! (win)|winning|wining|wineing
    Why are you __? (smile)|smiling|smileing|smilling
    My aunt is __ to Berlin. (drive)|driving|driveing|drivving
    The girls are __ a party. (plan)|planning|planing|planeing
    The baby is __ on the sofa. (lie)|lying|lieing|liing
    Be quiet! Grandpa is __. (sleep)|sleeping|sleepping|sleepeing
    I am __ for my keys. (look)|looking|lookking|lookeing`);
  const OHNE = reihe(`I __ this song. It is great.|like|am liking|likes
    Tom __ a new bike for his birthday.|wants|is wanting|want
    We __ some milk for the cake.|need|are needing|needs
    Mia __ the answer.|knows|is knowing|know
    I __ what you mean.|understand|am understanding|understands
    She __ you. You always tell the truth.|believes|is believing|believe
    My little brother __ dogs.|loves|is loving|love
    They __ maths homework.|hate|are hating|hates
    I __ his name now.|remember|am remembering|remembers
    Ben __ a sandwich, please.|wants|is wanting|want
    My parents __ our neighbours very well.|know|are knowing|knows
    Lucy __ help with her homework.|needs|is needing|need
    We __ the rules of the game.|understand|are understanding|understands
    Our cat __ fish.|loves|is loving|love`);
  const JETZT = ['right now', 'at the moment', 'now'], OFT = ['every day', 'every week', 'every weekend', 'on Saturdays'], VORBEI = ['yesterday', 'last week', 'two days ago', 'last Sunday'];
  const EI = [
    ['am, is, are mit ‑ing', 0, 'Du brauchst zwei Teile: am, is oder are und das Verb mit ‑ing.', 'I am reading. Mia is singing. They are dancing.', () => { const w = Z(WER), v = Z(LAUF), b = be(w); return W(L, [`${b} ${v.ing}`, ...['am', 'is', 'are'].filter(x => x !== b).map(x => `${x} ${v.ing}`)], `${gr(w[0])} __ ${v.rest} ${Z(JETZT)}.`); }],
    ['Beide Teile', 0, 'Nur mit beiden Teilen ist der Satz vollständig: am, is oder are und ‑ing.', 'Look! Tom is swimming.', () => { const w = Z(WER), v = Z(LAUF), b = be(w); return W(L, [`${b} ${v.ing}`, v.ing, `${b} ${v.g}`], halb() ? `Look! ${gr(w[0])} __ ${v.rest}.` : `${gr(w[0])} __ ${v.rest} ${Z(JETZT)}.`); }],
    ['Richtig geschrieben', 0, 'Ein stummes e am Ende fällt weg: write – writing. Nach kurzem Vokal verdoppelst du: swim – swimming.', 'make – making, run – running', () => { const [t, r, a, b] = ING(); return W('Welche Schreibweise ist richtig?', [r, a, b], t); }],
    ['Selbst schreiben', 1, 'Prüfe das Ende des Verbs: Fällt ein e weg? Wird ein Buchstabe verdoppelt?', 'take – taking, sit – sitting', () => { const [t, r] = ING(); return T('Schreibe das Verb mit ‑ing.', t, r); }],
    ['Verneinung', 0, 'not steht zwischen am, is, are und dem Verb. Kurz: isn’t, aren’t.', 'He isn’t sleeping. We aren’t playing.', () => { const w = Z(WER), v = Z(LAUF), b = be(w); return W(L, [`${nicht(w)} ${v.ing}`, `${w[1] ? 'doesn’t' : 'don’t'} ${v.ing}`, b === 'are' ? `isn’t ${v.ing}` : `aren’t ${v.ing}`], `${gr(w[0])} __ ${v.rest} ${Z(JETZT)}.`); }],
    ['Wo steht not?', 1, 'not steht direkt hinter am, is oder are.', 'Tom is not playing tennis.', () => { const w = Z(WER), v = Z(LAUF), b = be(w), n = gr(w[0]); return W(SATZ, [`${n} ${b} not ${v.ing} ${v.rest}.`, `${n} not ${b} ${v.ing} ${v.rest}.`, `${n} ${b} ${v.ing} not ${v.rest}.`]); }],
    ['Fragen', 0, 'In der Frage steht Am, Is oder Are ganz vorn.', 'Are you listening to music?', () => { const w = Z(ANDERE), v = Z(LAUF), b = gr(be(w)); if (halb(.6)) return W(L, [b, b === 'Is' ? 'Are' : 'Is', w[1] ? 'Does' : 'Do'], `__ ${w[0]} ${v.ing} ${v.rest}?`);
      return halb() ? O(ORD, ['Why', be(w), w[0], v.ing, v.rest + '?']) : O(ORD, [b, w[0], v.ing, v.rest + '?']); }],
    ['Kurzantworten', 1, 'Fragt jemand mit Is oder Are, antwortest du auch damit.', 'Is Mia reading? – Yes, she is.', () => { const w = Z(NICHTI), v = Z(LAUF), b = be(w), p = w[2], ja = halb(), f = b === 'is' ? 'are' : 'is', d = w[1] ? 'does' : 'do'; return W(ANTW, (ja ? [b, f, d] : [b + 'n’t', f + 'n’t', d + 'n’t']).map(x => `${ja ? 'Yes' : 'No'}, ${p} ${x}.`), `${gr(b)} ${w[0]} ${v.ing} ${v.rest}?`); }],
    ['Signalwörter', 0, 'now, right now, at the moment und Look! zeigen: Es passiert gerade jetzt.', 'I am cooking dinner at the moment.', () => { const w = Z(WER), v = Z(LAUF); return halb(.6) ? W('Welche Zeitangabe passt?', [Z(JETZT), ...zwei(VORBEI)], `${gr(w[0])} ${be(w)} ${v.ing} ${v.rest} __.`) : W('Welche Zeitangabe passt?', [Z(OFT), ...zwei(JETZT)], `${gr(w[0])} ${form(v, w)} ${v.rest} __.`); }],
    ['Immer wieder oder gerade jetzt', 1, 'Immer wieder: simple present. Gerade jetzt: present progressive.', 'Tom plays football every day. Look! Tom is playing football.', () => { const w = Z(NAMEN), v = Z(LAUF), f = form(v, w), p = `${be(w)} ${v.ing}`, n = gr(w[0]); return halb() ? W(L, [p, f, v.ing], halb() ? `Look! ${n} __ ${v.rest}.` : `${n} __ ${v.rest} ${Z(JETZT)}.`) : W(L, [f, p, v.ing], `${n} __ ${v.rest} ${Z(OFT)}.`); }],
    ['Verben ohne ‑ing', 1, 'Gefühle und Gedanken stehen im simple present: like, love, want, need, know, understand.', 'I know the answer.', () => { const [t, r, a, b] = OHNE(); return W(L, [r, a, b], t); }],
  ];

  // ============================================================ Past Progressive
  const UHR = ['At eight o’clock yesterday', 'At six o’clock yesterday', 'At this time yesterday', 'At nine o’clock last night'], EREIGNIS = [['the phone', 'rang', 'rings', 'was ringing'], ['the lights', 'went out', 'go out', 'were going out'], ['it', 'started to rain', 'starts to rain', 'was starting to rain'], ['Dad', 'came home', 'comes home', 'was coming home'], ['a dog', 'ran past', 'runs past', 'was running past'], ['the door', 'opened', 'opens', 'was opening'], ['a friend', 'called', 'calls', 'was calling']];
  const DABEI = LAUF.filter(v => !/^(open|buy|make|bake|take)$/.test(v.g));   // was eine Weile dauert
  const EW = [
    ['was oder were mit ‑ing', 0, 'Du brauchst zwei Teile: was oder were und das Verb mit ‑ing.', 'I was sleeping. They were playing.', () => { const w = Z(WER), v = Z(DABEI), b = war(w); return W(L, [`${b} ${v.ing}`, `${b === 'was' ? 'were' : 'was'} ${v.ing}`, `${be(w)} ${v.ing}`], `${Z(UHR)} ${w[0]} __ ${v.rest}.`); }],
    ['Beide Teile', 0, 'Ohne was oder were fehlt etwas. Ohne ‑ing auch.', 'Mia was reading at nine.', () => { const w = Z(WER), v = Z(DABEI), b = war(w); return W(L, [`${b} ${v.ing}`, v.ing, `${b} ${v.g}`], `${Z(UHR)} ${w[0]} __ ${v.rest}.`); }],
    ['Verneinung', 0, 'Verneinung: wasn’t, weren’t. Das Verb behält ‑ing.', 'Ben wasn’t listening.', () => { const w = Z(WER), v = Z(DABEI), b = war(w); return W(L, [`${b}n’t ${v.ing}`, `${b === 'was' ? 'were' : 'was'}n’t ${v.ing}`, `didn’t ${v.ing}`], `${Z(UHR)} ${w[0]} __ ${v.rest}.`); }],
    ['Fragen und Kurzantworten', 1, 'In der Frage steht Was oder Were ganz vorn.', 'Were you sleeping? – Yes, I was.', () => { const v = Z(DABEI); if (halb(.6)) { const w = Z(ANDERE), b = gr(war(w)); return W(L, [b, b === 'Was' ? 'Were' : 'Was', 'Did'], `__ ${w[0]} ${v.ing} ${v.rest} at six?`); }
      const w = Z(NICHTI), b = war(w), ja = halb(), n = ja ? '' : 'n’t'; return W(ANTW, [b, b === 'was' ? 'were' : 'was', 'did'].map(x => `${ja ? 'Yes' : 'No'}, ${w[2]} ${x}${n}.`), `${gr(b)} ${w[0]} ${v.ing} ${v.rest} at six?`); }],
    ['Was kam plötzlich dazu?', 0, 'Was schon lief, steht mit ‑ing. Was plötzlich dazukam, steht im simple past.', 'I was sleeping when the phone rang.', () => { const w = Z(NAMEN), v = Z(DABEI), [a, b] = zwei(EREIGNIS), q = `${w[0]} ${war(w)} ${v.ing} ${v.rest}`, e = `${a[0]} ${a[1]}`; return W('Was kam plötzlich dazu?', [`${gr(e)}.`, `${gr(q)}.`, `${gr(b[0])} ${b[1]}.`], halb() ? `${gr(q)} when ${e}.` : `While ${q}, ${e}.`); }],
    ['when und while', 1, 'Nach while steht meistens die Form mit ‑ing. Nach when steht oft, was plötzlich passiert ist.', 'While Tom was cooking, Dad came home.', () => { const w = Z(NAMEN), v = Z(DABEI), e = Z(EREIGNIS), b = war(w); return halb() ? W(L, [`${b} ${v.ing}`, `${be(w)} ${v.ing}`, form(v, w)], `While ${w[0]} __ ${v.rest}, ${e[0]} ${e[1]}.`) : W(L, [e[1], e[2], e[3]], `${gr(w[0])} ${b} ${v.ing} ${v.rest} when suddenly ${e[0]} __.`); }],
  ];

  // ============================================================ Present Perfect
  let PP = null, P3 = null; const dritte = nur => { PP = PP || topf(ALLE3()); P3 = P3 || topf(ALLE3().filter(v => v.part !== v.past && v.part !== v.g)); return (nur ? P3 : PP)(); };
  const s3 = v => v.s3.replace('_', '__').replace(/__ ([.!?,])/, '__$1');
  const ALLE3 = () => VERBEN().filter(v => v.s3 && /^[a-z]+$/.test(v.part) && /\b(have|has)\b|’ve\b/i.test(v.s3));
  const WANN = reihe(`Have you __ eaten snails? (jemals)|ever|never|yet
    Has Tom __ been to London? (jemals)|ever|never|already
    Have they __ seen a whale? (jemals)|ever|yet|never
    Has your dad __ worked abroad? (jemals)|ever|just|yet
    I have __ been to America. (noch nie)|never|ever|yet
    Mia has __ ridden a horse. (noch nie)|never|ever|yet
    We have __ eaten Indian food. (noch nie)|never|ever|yet
    My parents have __ flown in a plane. (noch nie)|never|ever|yet
    Ben has __ come home. (gerade eben)|just|yet|ever
    I have __ finished my homework. (gerade eben)|just|yet|ever
    The train has __ left. (gerade eben)|just|ever|yet
    They have __ called me. (gerade eben)|just|ever|yet
    I have __ done the shopping. (schon)|already|yet|ever
    Lucy has __ read this book. (schon)|already|yet|ever
    We have __ seen that film. (schon)|already|yet|ever
    Dad has __ cooked dinner. (schon)|already|ever|yet
    I haven’t tidied my room __. (noch nicht)|yet|already|just
    Tom hasn’t answered my message __. (noch nicht)|yet|just|already
    We haven’t met the new teacher __. (noch nicht)|yet|ever|just
    Has the film started __? (schon)|yet|ever|never`);
  const SEIT = ['2019', 'last summer', 'May', 'last year', 'Monday', 'her birthday', 'Christmas', 'January'], LANG = ['two years', 'three months', 'a long time', 'six weeks', 'five days', 'many years', 'a year', 'ten days'];
  const STAMM = ['I have lived here', 'We have known Ben', 'Tom has had a dog', 'Mia has played the guitar', 'My parents have worked in Fulda', 'She has been in our class', 'They have had a new car', 'My sister has been a nurse'];
  const PPF = reihe(`I __ in this town since 2019.|have lived|lived|live
    Tom __ his keys. He can’t open the door now.|has lost|lost|loses
    We __ Ben for five years. He is still our best friend.|have known|knew|know
    Mia __ two books this month, and she is reading a third one now.|has read|read|reads
    My sister __ ill since Monday.|has been|was|is
    My cousin __ his leg. He can’t play today.|has broken|broke|breaks
    I __ my homework already. Can I go out now?|have done|did|do
    Somebody __ my bike. Now I have to walk.|has taken|took|takes
    We __ two tests so far this week.|have written|wrote|write
    She __ here for a long time. She still likes her job.|has worked|worked|works`);
  const DAMALS = reihe(`I __ my grandma last Sunday.|visited|have visited|visit
    Tom __ his arm two years ago.|broke|has broken|breaks
    We __ to Spain in 2024.|went|have gone|go
    Mia __ a cat when she was five.|had|has had|has
    The film __ at eight yesterday.|started|has started|starts
    My parents __ this house in 2015.|bought|have bought|buy
    I __ Lucy in town last night.|saw|have seen|see
    She __ me an email an hour ago.|wrote|has written|writes
    Our team __ the match last week.|won|has won|wins
    Dad __ dinner yesterday evening.|cooked|has cooked|cooks`);
  const ER = [
    ['have oder has', 0, 'Du brauchst zwei Teile: have oder has und die dritte Form. Bei he, she, it steht has.', 'I have cooked. Mia has cooked.', () => { const w = Z(WER), v = Z(FERTIG), h = w[1] ? 'has' : 'have'; return W(L, [h, w[1] ? 'have' : 'has', be(w)], `${gr(w[0])} __ already ${part(v)} ${v.rest}.`); }],
    ['Beide Teile', 0, 'Bei regelmäßigen Verben sieht die dritte Form aus wie das simple past: cleaned.', 'Tom has cleaned the kitchen.', () => { const w = Z(WER), v = Z(FERTIG), h = w[1] ? 'has' : 'have'; return W(L, [`${h} ${part(v)}`, `${h} ${v.g}`, `${w[1] ? 'have' : 'has'} ${part(v)}`], `${gr(w[0])} __ ${v.rest} twice this week.`); }],
    ['Dritte Form erkennen', 0, 'Viele wichtige Verben haben eine eigene dritte Form: see – saw – seen.', 'I have seen this film.', () => { const v = dritte(true); return W(`Welche Form passt? Das Verb heißt „${v.g}“.`, [v.part, v.past, v.g], s3(v)); }],
    ['Dritte Form schreiben', 1, 'Lerne immer alle drei Formen zusammen: go – went – gone.', 'write – wrote – written', () => { const v = dritte(); return T('Schreibe die dritte Form.', `${s3(v)} (${v.g})`, v.part); }],
    ['Verneinung', 0, 'Verneinung: haven’t, hasn’t. yet heißt hier „noch nicht“ und steht am Ende.', 'Tom hasn’t eaten yet.', () => { const w = Z(WER), v = Z(FERTIG), h = w[1] ? 'hasn’t' : 'haven’t'; return W(L, [`${h} ${part(v)}`, `${w[1] ? 'haven’t' : 'hasn’t'} ${part(v)}`, `didn’t ${part(v)}`], `${gr(w[0])} __ ${v.rest} yet.`); }],
    ['Fragen und Kurzantworten', 1, 'In der Frage steht Have oder Has ganz vorn.', 'Have you seen Tom? – No, I haven’t.', () => { const v = Z(FERTIG); if (halb(.6)) { const w = Z(ANDERE); return W(L, [w[1] ? 'Has' : 'Have', w[1] ? 'Have' : 'Has', 'Did'], `__ ${w[0]} ${part(v)} ${v.rest} yet?`); }
      const w = Z(NICHTI), ja = halb(), n = ja ? '' : 'n’t'; return W(ANTW, [w[1] ? 'has' : 'have', w[1] ? 'have' : 'has', be(w)].map(x => `${ja ? 'Yes' : 'No'}, ${w[2]} ${x}${n}.`), `${w[1] ? 'Has' : 'Have'} ${w[0]} ${part(v)} ${v.rest} yet?`); }],
    ['ever, never, just, already, yet', 0, 'ever: jemals, never: noch nie, just: gerade eben, already: schon, not … yet: noch nicht', 'Have you ever seen a whale? – No, never.', () => { const [t, r, a, b] = WANN(); return W('Welches Wort passt?', [r, a, b], t); }],
    ['since oder for', 0, 'since steht vor einem Zeitpunkt: since Monday. for steht vor einer Dauer: for two days.', 'since 2019, for five years', () => { const p = halb(), s = Z(STAMM); let z = Z(p ? SEIT : LANG); if (z === 'her birthday' && !/^(Mia|She|My sister)/.test(s)) z = '2020'; return W(L, p ? ['since', 'for', 'ago'] : ['for', 'since', 'ago'], `${s} __ ${z}.`); }],
    ['Zeitpunkt vorbei oder noch wichtig', 1, 'Steht dabei, wann es war? Dann simple past. Ist das Ergebnis jetzt wichtig? Dann present perfect.', 'I lost my key yesterday. I have lost my key. I can’t get in.', () => { const [t, r, a, b] = halb() ? PPF() : DAMALS(); return W(L, [r, a, b], t); }],
    ['Welche Zeitangabe passt?', 1, 'yesterday, last week und ago stehen nie beim present perfect.', 'I have been there before. I was there last year.', () => { const w = Z(WER), v = Z(FERTIG), n = gr(w[0]); return halb() ? W('Welche Zeitangabe passt?', [Z(['before', 'three times this week', 'twice this year', 'many times']), ...zwei(VORBEI)], `${n} ${w[1] ? 'has' : 'have'} ${part(v)} ${v.rest} __.`) : W('Welche Zeitangabe passt?', [Z(VORBEI), 'since Monday', 'so far'], `${n} ${v.past} ${v.rest} __.`); }],
  ];

  // ============================================================ Past Perfect
  const MIT = NAMEN.filter(n => n[2]), SPAETER = ['before Mum came home', 'before the party started', 'before it got dark', 'before the film started'];
  const EQ = [
    ['had und dritte Form', 0, 'Du brauchst had und die dritte Form. had ist für alle Personen gleich.', 'I had eaten. They had eaten.', () => { const w = Z(WER), v = Z(FERTIG); return W(L, [`had ${part(v)}`, `has ${part(v)}`, `had ${v.g}`], `${gr(w[0])} __ ${v.rest} ${Z(SPAETER)}.`); }],
    ['Dritte Form schreiben', 1, 'Nach had steht immer die dritte Form: had gone, had seen.', 'She had written an email.', () => { const v = dritte(); return T('Schreibe die dritte Form.', `${s3(v).replace(/^Have\b/, 'Had').replace(/\b(have|has)\b/, 'had').replace(/’ve\b/, ' had')} (${v.g})`, v.part); }],
    ['Verneinung und Fragen', 0, 'Verneinung: hadn’t. In der Frage steht Had ganz vorn.', 'Had you eaten? – No, I hadn’t.', () => { const v = Z(FERTIG); if (halb()) { const w = Z(WER); return W(L, [`hadn’t ${part(v)}`, `hasn’t ${part(v)}`, `didn’t ${part(v)}`].map((x, i) => i === 1 && !w[1] ? `haven’t ${part(v)}` : x), `${gr(w[0])} __ ${v.rest} ${Z(SPAETER)}.`); }
      const w = Z(ANDERE); return W(L, ['Had', w[1] ? 'Has' : 'Have', 'Did'], `__ ${w[0]} ${part(v)} ${v.rest} ${Z(SPAETER)}?`); }],
    ['Was war zuerst?', 0, 'Was im past perfect steht, war zuerst. Was im simple past steht, kam danach.', 'After Tom had eaten, he went home.', () => { const w = Z(MIT), [a, b] = zwei(FERTIG), n = w[0], h = x => `${part(x)} ${x.rest}`, d = x => `${x.past} ${x.rest}`; return W('Was war zuerst?', [`${gr(n)} ${d(a)}.`, `${gr(n)} ${d(b)}.`, 'Beides war gleichzeitig.'], Z([`After ${n} had ${h(a)}, ${w[2]} ${d(b)}.`, `Before ${n} ${d(b)}, ${w[2]} had ${h(a)}.`, `${gr(n)} ${d(b)} after ${w[2]} had ${h(a)}.`])); }],
    ['Zuerst und danach', 1, 'After leitet ein, was zuerst war. Dort steht had.', 'After she had cooked dinner, she watched a film.', () => { const w = Z(MIT), [a, b] = zwei(FERTIG), n = w[0]; return halb() ? W(L, [`had ${part(a)}`, `${w[1] ? 'has' : 'have'} ${part(a)}`, form(a, w)], `After ${n} __ ${a.rest}, ${w[2]} ${b.past} ${b.rest}.`) : W(L, [b.past, form(b, w), `${w[1] ? 'has' : 'have'} ${part(b)}`], `After ${n} had ${part(a)} ${a.rest}, ${w[2]} __ ${b.rest}.`); }],
  ];

  // ============================================================ Future
  const MORGEN = ['tomorrow', 'next week', 'next Saturday', 'this weekend'];
  const SINN = reihe(`Tom is going to visit his uncle in May. He has got a ticket.|ein fester Plan|eine Vermutung|ein spontaner Entschluss
    We are going to buy a new car next month. We have saved money.|ein fester Plan|eine Vermutung|ein spontaner Entschluss
    I am going to learn Spanish. I start on Monday.|ein fester Plan|eine Vermutung|ein spontaner Entschluss
    Mia is going to have a party. She has invited ten friends.|ein fester Plan|eine Vermutung|ein spontaner Entschluss
    They are going to move to Kassel in June.|ein fester Plan|eine Vermutung|ein spontaner Entschluss
    I think it will rain tomorrow.|eine Vermutung|ein fester Plan|ein spontaner Entschluss
    Maybe Ben will win the match.|eine Vermutung|ein fester Plan|ein spontaner Entschluss
    I’m sure you will like the film.|eine Vermutung|ein fester Plan|ein spontaner Entschluss
    In 2060 people will live longer.|eine Vermutung|ein fester Plan|ein spontaner Entschluss
    The test will probably be easy.|eine Vermutung|ein fester Plan|ein spontaner Entschluss
    It’s cold in here. – I’ll close the window.|ein spontaner Entschluss|ein fester Plan|eine Vermutung
    The phone is ringing. – I’ll get it.|ein spontaner Entschluss|ein fester Plan|eine Vermutung
    This bag is heavy. – Wait, I’ll help you.|ein spontaner Entschluss|ein fester Plan|eine Vermutung
    What would you like? – I’ll have a tea, please.|ein spontaner Entschluss|ein fester Plan|eine Vermutung
    Oh, I forgot my pen. – I’ll give you mine.|ein spontaner Entschluss|ein fester Plan|eine Vermutung`);
  const WILL = reihe(`Tom __ visit his uncle in May. He has got a ticket. (Plan)|is going to|will|goes to
    We __ paint my room on Saturday. We have bought the paint. (Plan)|are going to|will|go to
    Lucy __ start a new job next week. (Plan)|is going to|will|goes to
    My parents __ sell their car. It is in the newspaper. (Plan)|are going to|will|go to
    Mia __ have a party. She has invited everyone. (Plan)|is going to|will|goes to
    The boys __ play football after school. They have got the ball with them. (Plan)|are going to|will|go to
    Maybe it __ snow at Christmas. (Vermutung)|will|is going to|goes to
    I think our team __ win on Sunday. (Vermutung)|will|is going to|goes to
    People __ probably live on Mars one day. (Vermutung)|will|are going to|go to
    I’m sure you __ like the food there. (Vermutung)|will|are going to|go to
    Perhaps Ben __ be famous one day. (Vermutung)|will|is going to|goes to
    It’s dark in here. – Wait, I __ turn on the light. (spontan)|will|am going to|go to
    There’s no milk. – OK, I __ buy some. (spontan)|will|am going to|go to
    I can’t do this task. – Wait, I __ help you. (spontan)|will|am going to|go to
    Somebody is at the door. – I __ open it. (spontan)|will|am going to|go to`);
  const EU = [
    ['going to bilden', 0, 'Du brauchst drei Teile: am, is oder are, dann going to, dann die Grundform.', 'Tom is going to play tennis.', () => { const w = Z(WER), v = Z(LAUF), b = be(w), f = b === 'are' ? 'is' : 'are'; return W(L, [`${b} going to`, `${f} going to`, 'going to'], `${gr(w[0])} __ ${v.g} ${v.rest} ${Z(MORGEN)}.`); }],
    ['Grundform nach going to', 0, 'Nach going to steht das Verb, wie es im Wörterbuch steht: ohne s und ohne ‑ing.', 'She is going to buy milk.', () => { const w = Z(WER), v = Z(LAUF); return W(L, [v.g, v.ing, v.s], `${gr(w[0])} ${be(w)} going to __ ${v.rest} ${Z(MORGEN)}.`); }],
    ['Zeitangaben', 0, 'tomorrow, next week, this weekend: Es passiert erst noch.', 'We are going to swim tomorrow.', () => { const w = Z(WER), v = Z(LAUF); return W('Welche Zeitangabe passt?', [Z(MORGEN), ...zwei(VORBEI)], `${gr(w[0])} ${halb() ? be(w) + ' going to' : 'will'} ${v.g} ${v.rest} __.`); }],
    ['going to verneinen', 0, 'not steht hinter am, is oder are: isn’t going to, aren’t going to.', 'We aren’t going to sleep in a tent.', () => { const w = Z(WER), v = Z(LAUF), b = be(w); return W(L, [`${nicht(w)} going to`, `${b === 'are' ? 'isn’t' : 'aren’t'} going to`, `${w[1] ? 'doesn’t' : 'don’t'} going to`], `${gr(w[0])} __ ${v.g} ${v.rest} ${Z(MORGEN)}.`); }],
    ['Fragen mit going to', 1, 'In der Frage steht Am, Is oder Are ganz vorn.', 'Are you going to help me?', () => { const w = Z(ANDERE), v = Z(LAUF), b = gr(be(w)); return halb(.6) ? W(L, [b, b === 'Is' ? 'Are' : 'Is', w[1] ? 'Does' : 'Do'], `__ ${w[0]} going to ${v.g} ${v.rest} ${Z(MORGEN)}?`) : O(ORD, [b, w[0], 'going to', v.g, v.rest + '?']); }],
    ['will mit Grundform', 0, 'will ist für alle Personen gleich. Danach steht die Grundform.', 'I think Mia will help us.', () => { const w = Z(WER), v = Z(LAUF); return W(L, [`will ${v.g}`, `will ${v.s}`, `wills ${v.g}`], `${Z(['I think', 'Maybe', 'I’m sure', 'Perhaps'])} ${w[0]} __ ${v.rest} ${Z(MORGEN)}.`); }],
    ['won’t und Fragen mit will', 1, 'Verneinung: won’t. In der Frage steht Will ganz vorn.', 'Ben won’t be late. Will you come?', () => { const w = Z(ANDERE), v = Z(LAUF), b = be(w); return halb() ? W(L, ['won’t', `${b}n’t`, `${w[1] ? 'hasn’t' : 'haven’t'}`], `I think ${w[0]} __ ${v.g} ${v.rest} ${Z(MORGEN)}.`) : W(L, ['Will', gr(b), w[1] ? 'Has' : 'Have'], `__ ${w[0]} ${v.g} ${v.rest} ${Z(MORGEN)}?`); }],
    ['Plan, Vermutung oder spontan', 0, 'going to: Es ist schon geplant. will: Du vermutest etwas oder entscheidest dich gerade erst.', 'I’m going to visit Ben. Maybe he’ll cook.', () => { const [t, r, a, b] = SINN(); return W('Was drückt der Satz aus?', [r, a, b], t); }],
    ['will oder going to', 1, 'Plan: going to. Vermutung oder spontaner Entschluss: will.', 'Wait, I will help you.', () => { const [t, r, a, b] = WILL(); return W(L, [r, a, b], t); }],
  ];

  Object.assign(global.BT_THEMEN, { ei: bau('ei', 'Present Progressive', ['Present', 'Progressive'], EI), ew: bau('ew', 'Past Progressive', ['Past', 'Progressive'], EW), er: bau('er', 'Present Perfect', ['Present', 'Perfect'], ER), eq: bau('eq', 'Past Perfect', ['Past', 'Perfect'], EQ), eu: bau('eu', 'Future', ['Future', ''], EU) });
})(typeof window !== 'undefined' ? window : globalThis);
