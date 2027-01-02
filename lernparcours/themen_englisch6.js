/* Lernparcours – Englisch, Lesen: Schilder und Nachrichten (sk), Kurze Texte (tx), Längere Texte (lt). Hören: Durchsagen und Nachrichten (du), Gespräche (hg), Erzählungen und Berichte (hb).
 * Dazu Bus und Bahn (bz), Weitere Zeitformen (wf), Partizipien (pz). Texte und Hörtexte stehen in verstehen_en.js und sind alle eigene. Aufbau und Bausteine wie in themen_englisch.js. Prüfen: pruefe_sprache.js
 */
(function (global) {
  'use strict';
  const { Z, halb, mix, topf, W, O, gr, R, bau } = global.BT_ENGLISCH;
  const UEB = 'Welche Übersetzung ist richtig?', DEU = 'Was bedeutet der Satz auf Deutsch?', L = 'Was passt in die Lücke?', ANT = 'Welche Antwort passt?';
  const zeilen = z => z.split('\n').map(x => x.trim().split('|'));
  const beide = (z, auf = UEB, rueck = DEU) => { const A = zeilen(z), t = topf(A); let n = 0; return () => { const x = t(); return ++n % 2 ? W(auf, x.slice(1), x[0]) : W(rueck, [x[0], ...mix(A.filter(a => a !== x).map(a => a[0])).slice(0, 2)], x[1]); }; };

  // Ein Text nach dem anderen, seine Fragen in fester Reihenfolge
  const teile = z => z.split(/^# /m).filter(x => x.trim()).map(b => { const [titel, ...r] = b.trim().split('\n'), istF = x => x.split('|').length === 4; return { titel, text: r.filter(x => !istF(x)), fragen: r.filter(istF).map(x => x.split('|')) }; });
  const fragen = (xs, aufgabe) => { const t = topf(xs); let b = null, i = 0; return () => { if (!b || i >= b.fragen.length) { b = t(); i = 0; } return aufgabe(b, b.fragen[i++]); }; };
  const lese = (...ks) => fragen(ks.flatMap(k => teile(global.EN_TEXTE[k])), (b, [f, ...xs]) => ({ ...W(f, xs, b.text.join('\n')), titel: b.titel, lese: true }));
  const hoere = k => fragen(teile(global.EN_HOER[k]), (b, [f, ...xs]) => ({ ...W(f, xs), en: true, hoer: b.titel, key: b.titel + f }));

  // ============================================================ Lesen
  const SCHILD = zeilen(global.EN_SCHILDER), alleTexte = Object.values(global.EN_TEXTE).flatMap(teile), STIMMT = ['True', 'False', 'Not in the text'];
  const schild = (() => { const t = topf(SCHILD); let n = 0; return () => { const x = t(); return ++n % 2 ? W('Was bedeutet das Schild?', x.slice(1), x[0]) : W('Welches Schild passt dazu?', [x[0], ...mix(SCHILD.filter(y => y !== x).map(y => y[0])).slice(0, 2)], x[1]); }; })();
  const rfn = fragen([...new Set(zeilen(global.EN_RFN).map(x => x[0]))].map(t => ({ titel: t, text: alleTexte.find(x => x.titel === t).text, fragen: mix(zeilen(global.EN_RFN).filter(x => x[0] === t)) })), (b, [, satz, w]) => ({ ...W(satz, STIMMT, b.text.join('\n')), wahl: STIMMT.map(n => ({ n })), l: 'rfn'.indexOf(w), titel: b.titel, lese: true }));
  const SK = [
    ['Schilder', 0, 'Auf Schildern stehen nur die wichtigsten Wörter. Achte auf no, not und only.', 'STAFF ONLY: nur für Mitarbeiter', schild],
    ['Nachrichten', 0, 'Lies zuerst die Frage. Suche dann die Stelle im Text.', 'When? Suche eine Uhrzeit oder einen Tag.', lese('nachrichten')],
    ['Anzeigen und Aushänge', 0, 'In Anzeigen suchst du gezielt nach Preis, Zeit und Ort.', 'How much? Suche das Zeichen £.', lese('anzeigen')],
  ];
  const TX = [
    ['Kleine Geschichten', 0, 'Lies die Geschichte einmal ganz. Du musst nicht jedes Wort kennen.', 'Who? Suche einen Namen.', lese('gesch1')],
    ['Kleine Sachtexte', 0, 'Die Antwort steht oft mit anderen Worten im Text.', 'Text: cheap. Antwort: It doesn’t cost much.', lese('sach1')],
    ['Geschichten', 1, 'Manche Antworten stehen nicht direkt im Text. Du erschließt sie aus dem, was jemand tut.', 'He smiled. Er freut sich.', lese('gesch2')],
    ['Sachtexte', 1, 'Achte auf because und so. Dort steht der Grund.', 'Why? Suche because.', lese('sach2')],
  ];
  const LT = [
    ['Lange Geschichten', 1, 'Lies zuerst alles und frage dich: Wer? Wo? Was passiert? Danach beantwortest du die Fragen.', 'Die Fragen folgen dem Text.', lese('lang1')],
    ['Lange Sachtexte', 1, 'Überfliege den Text und suche ein Wort aus der Frage. Lies dort genau.', 'When? Suche eine Jahreszahl.', lese('lang2')],
    ['Stimmt das?', 1, 'True: Der Text sagt es. False: Der Text sagt etwas anderes. Not in the text: Der Text sagt dazu nichts.', 'Was du selbst weißt, zählt nicht.', rfn],
  ];

  // ============================================================ Hören
  const TIPP = 'Lies zuerst die Frage. Dann weißt du, worauf du achten musst.';
  const DU = [
    ['Durchsagen', 0, TIPP, 'What time? Achte auf Uhrzeiten.', hoere('durchsagen')],
    ['Nachrichten auf der Mailbox', 0, TIPP + ' Du kannst die Aufnahme noch einmal hören.', 'Who? Der Name kommt am Anfang.', hoere('mailbox')],
  ];
  const HG = [
    ['Kurze Gespräche', 0, 'Achte darauf, wo die Personen sind und was sie wollen.', 'Can I have the menu? Sie sind im Restaurant.', hoere('kurz')],
    ['Längere Gespräche', 1, 'Achte auf but und sorry. Danach ändert sich oft etwas.', 'I’d love to, but … Die Person kann nicht.', hoere('lang')],
  ];
  const HB = [
    ['Jemand erzählt', 1, 'Achte auf die Reihenfolge: first, then, later, in the end.', 'In the end: Jetzt kommt der Schluss.', hoere('ich')],
    ['Berichte', 1, 'Du musst nicht jedes Wort verstehen. Achte auf Zahlen, Orte und Namen.', 'Why? Achte auf because und so.', hoere('berichte')],
  ];

  // ============================================================ Bus und Bahn
  const FAHRT = `eine Fahrkarte|a ticket|a card|a track
    eine einfache Fahrt|a single|a simple|an easy
    eine Hin- und Rückfahrkarte|a return|a back|a double
    der Bahnsteig|the platform|the plate|the train road
    die Verspätung|the delay|the later|the slow
    umsteigen|to change|to step round|to climb
    einsteigen|to get on|to get off|to go down
    aussteigen|to get off|to get on|to step up
    die Haltestelle|the bus stop|the bus hold|the bus place
    der Bahnhof|the station|the railway yard|the train garden
    der Fahrplan|the timetable|the driving plan|the clock table
    die Abfahrt|the departure|the arrival|the way off
    die Ankunft|the arrival|the departure|the come
    der Fahrer|the driver|the rider|the walker
    der nächste Halt|the next stop|the next hold|the near stop
    den Zug verpassen|to miss the train|to lose the train|to pass the train
    pünktlich|on time|in clock|at hour
    der Sitzplatz|the seat|the sit|the place to stand
    die U-Bahn in London|the Tube|the Pipe|the Cellar
    eine Tageskarte|a day ticket|a today card|a daily paper
    das Gepäck|the luggage|the packet|the pack
    der Flughafen|the airport|the fly harbour|the plane house
    die Reise|the journey|the rise|the rice
    der Fahrgast|the passenger|the driving guest|the past
    die Straßenbahn|the tram|the street train|the road car
    das Gleis wurde geändert|the platform has changed|the train has changed|the ticket has changed`;
  const ORTE = ['Leeds', 'York', 'Oxford', 'Bath', 'Dover', 'Brighton', 'Bristol', 'Cardiff', 'Glasgow', 'Liverpool'], zeit = m => `${Math.floor(m / 60)}:${String(m % 60).padStart(2, '0')}`;
  const tafel = () => { const o = mix(ORTE).slice(0, 4), p = mix([1, 2, 3, 4, 5, 6, 7, 8]), sp = R(0, 3); let m = R(8, 18) * 60 + 5 * R(0, 5); const z = o.map((ort, i) => { if (i) m += 5 * R(2, 6); return { ort, m, p: p[i], d: i === sp ? 5 * R(2, 5) : 0 }; }), x = Z(z), a = mix(z.filter(y => y !== x)).slice(0, 2), v = z[sp];
    const [f, ...xs] = Z([() => [`Which platform does the train to ${x.ort} leave from?`, ...[x, ...a].map(y => `Platform ${y.p}`)], () => { const y = Z(z.filter(q => !q.d)); return [`When does the train to ${y.ort} leave?`, ...[y, ...z.filter(q => q !== y && !q.d)].slice(0, 3).map(q => zeit(q.m))]; }, () => ['Which train is late?', ...[v, ...z.filter(q => q !== v)].slice(0, 3).map(q => `The train to ${q.ort}`)], () => [`When will the train to ${v.ort} leave today?`, zeit(v.m + v.d), zeit(v.m), zeit(v.m + v.d + 10)], () => [`Where does the ${zeit(x.m)} train go?`, ...[x, ...a].map(y => `To ${y.ort}`)]])();
    const svg = `<table class="lt"><tr><th>Departure</th><th>To</th><th>Platform</th><th></th></tr>${z.map(y => `<tr><td>${zeit(y.m)}</td><td>${y.ort}</td><td>${y.p}</td><td>${y.d ? `${y.d}&nbsp;min&nbsp;late` : "on&nbsp;time"}</td></tr>`).join('')}</table>`;
    return { ...W(f, xs), svg, key: f + svg }; };
  const SCHALTER = zeilen(`Single or return?|Return, please.|Yes, please.|By train, please.
    When would you like to travel?|Tomorrow morning.|To London.|With my sister.
    How much is a single to York?|It’s £18.50.|It’s platform 4.|It’s half past two.
    Which platform is it?|Platform 6.|Six pounds.|At six o’clock.
    Do I have to change?|Yes, in Crewe.|Yes, your clothes.|Yes, two pounds.
    Is this seat free?|Yes, please sit down.|No, it costs £5.|Yes, it’s platform 2.
    Does this bus go to the zoo?|No, you need the number 7.|No, I don’t like animals.|Yes, I go every day.
    How long does it take?|About twenty minutes.|About twenty pounds.|About twenty people.
    Where do I have to get off?|At the next stop.|At ten past nine.|With the driver.
    What time is the next train?|At quarter past ten.|On platform ten.|For ten pounds.
    Is the train on time?|No, it’s ten minutes late.|No, it’s ten pounds.|Yes, it’s red.
    Where can I buy a ticket?|At the machine over there.|At seven o’clock.|In ten minutes.
    Can I pay by card?|Yes, of course.|Yes, I can play cards.|Yes, it’s my birthday.
    Are there cheaper tickets for students?|Yes, they are half price.|Yes, they are students.|Yes, they are at school.
    Excuse me, is this the train to Bath?|No, it’s the train to Bristol.|No, I had a shower.|Yes, it’s five pounds.
    How often do the buses run?|Every ten minutes.|Ten minutes ago.|Very fast.
    Can I take my bike on the train?|Yes, but you need a ticket for it.|Yes, it is blue.|No, I can’t ride a bike.
    Why is the train late?|There is snow on the track.|It is at four o’clock.|It goes to Leeds.
    Have you got your ticket?|Yes, here you are.|Yes, I am.|Yes, here I go.
    When does the last bus leave?|At 11.30 pm.|From stop B.|To the city centre.
    Where is the bus stop?|Opposite the library.|In ten minutes.|Number 7.
    How do you get to school?|By bus.|At eight o’clock.|In room 12.
    Which bus goes to the beach?|Number 15.|Every fifteen minutes.|Fifteen pounds.
    Is there a toilet on the train?|Yes, at the back.|Yes, at two.|Yes, by train.
    What happened to the 9.15 train?|It was cancelled.|It is £9.15.|It was my brother.
    Could you help me with my suitcase?|Sure, where are you going?|Sure, it is late.|Sure, by bus.
    Who can I ask about lost things?|The office on platform 1.|My umbrella.|Last Monday.`);
  const REISE = `Eine Fahrkarte nach London, bitte.|A ticket to London, please.|A ticket after London, please.|A card for to London, please.
    Muss ich umsteigen?|Do I have to change?|Must I step round?|Do I change myself?
    Wann fährt der nächste Zug?|When does the next train leave?|When drives the next train?|When the next train goes?
    Der Zug hat Verspätung.|The train is late.|The train has late.|The train has a late.
    Ich habe den Bus verpasst.|I have missed the bus.|I have lost the bus.|I have passed the bus by.
    Wo muss ich aussteigen?|Where do I have to get off?|Where must I get on?|Where have I to step out?
    Von welchem Bahnsteig fährt er ab?|Which platform does it leave from?|From what platform drives it?|Which plate does it leave?
    Hin und zurück, bitte.|A return, please.|Out and home, please.|Two ways back, please.
    Wie lange dauert die Fahrt?|How long does the journey take?|How long takes the drive?|How long is the journey going?
    Fährt dieser Bus zum Bahnhof?|Does this bus go to the station?|Drives this bus to the station?|Is this bus going after the station?
    Ist dieser Platz frei?|Is this seat free?|Is this place empty?|Is this sit free?
    Der Zug ist ausgefallen.|The train has been cancelled.|The train has fallen out.|The train is fallen.
    Ich fahre mit dem Bus zur Schule.|I go to school by bus.|I go to school with bus.|I drive by the bus to school.
    Steig an der nächsten Haltestelle aus.|Get off at the next stop.|Get on at the next stop.|Get out of the next hold.
    Der Bus kommt alle zehn Minuten.|The bus comes every ten minutes.|The bus comes all ten minutes.|The bus comes each tenth minute.
    Bitte vergessen Sie Ihr Gepäck nicht.|Please don’t forget your luggage.|Please forget your luggage.|Please don’t forget your pack.`;
  const GESPR = [
    ['Hello. Can I help you?', 'Yes, a ticket to {0}, please.', 'Single or return?', 'Return, please.', 'That’s {1}, please.'],
    ['Excuse me, does this bus go to the {2}?', 'No, you need the number {3}.', 'Oh. And where does it stop?', 'Over there, in front of the bank.', 'Great, thank you!'],
    ['Excuse me, when is the next train to {0}?', 'At {4}, but it’s ten minutes late.', 'And which platform is it?', 'Platform {3}.', 'Thank you very much.'],
    ['Good morning. How much is a day ticket?', 'It’s {1} for adults. How old are you?', 'I’m fourteen.', 'Then it’s only half price.', 'Great. Two tickets, please.'],
    ['Is this seat free?', 'Yes, please sit down. Where are you going?', 'To {0}. And you?', 'I’m getting off before that, at the next stop.', 'Oh, then have a nice day!'],
  ], FUELL = [ORTE, ['£12', '£8.50', '£15', '£9.40'], ['zoo', 'museum', 'station', 'castle', 'beach'], ['3', '7', '12', '5'], ['10.15', '2.40', '5.20', '9.05']];
  const BZ = [
    ['Wörter für die Reise', 0, 'Single: einfache Fahrt. Return: hin und zurück.', 'a return to London', beide(FAHRT, 'Was heißt das auf Englisch?', 'Was heißt das auf Deutsch?')],
    ['Der Fahrplan', 0, 'Suche zuerst den Ort. In derselben Zeile stehen Uhrzeit und Bahnsteig.', 'Zeile Leeds: 10:15, platform 3', tafel],
    ['Am Schalter', 0, 'Achte auf das Fragewort: When fragt nach der Zeit, Which platform nach dem Bahnsteig.', 'Single or return? – Return, please.', (() => { const t = topf(SCHALTER); return () => { const x = t(); return W(ANT, x.slice(1), x[0]); }; })()],
    ['Sätze für unterwegs', 0, 'In Fragen steht do oder does vor der Person.', 'Do I have to change?', beide(REISE)],
    ['Gespräche ordnen', 1, 'Zu jeder Frage gehört die Antwort, die direkt danach kommt.', 'Single or return? – Return, please.', () => { const w = FUELL.map(f => Z(f)); return O('Ordne das Gespräch. Der Anfang steht oben.', Z(GESPR).map(x => x.replace(/\{(\d)\}/g, (_, i) => w[i]))); }],
  ];

  // ============================================================ Weitere Zeitformen
  const WER = [['I', 'have', 'am'], ['you', 'have', 'are'], ['we', 'have', 'are'], ['they', 'have', 'are'], ['Tom', 'has', 'is'], ['Mia', 'has', 'is'], ['my brother', 'has', 'is'], ['our neighbours', 'have', 'are'], ['she', 'has', 'is'], ['he', 'has', 'is']];
  const DAUER = zeilen(`wait|waiting|for the bus
    learn|learning|English
    play|playing|this game
    work|working|in the garden
    sleep|sleeping|on the sofa
    read|reading|the same book
    practise|practising|the song
    look|looking|for the key
    paint|painting|the kitchen
    talk|talking|on the phone
    run|running|in the park
    live|living|in Fulda
    save|saving|money
    cook|cooking|dinner
    train|training|for the race`);
  const SEIT = v => Z(/^(learn|live|save|train)$/.test(v[0]) ? ['for two years', 'since 2024', 'for a long time', 'since last summer', 'for months'] : ['for two hours', 'since this morning', 'for an hour', 'since three o’clock', 'since lunch']);
  const LANG = zeilen(`I have been reading this book since Monday.|I have read fifty pages so far.
    Mia has been writing emails all morning.|Mia has written six emails today.
    Tom has been painting his room for hours.|Tom has painted two walls already.
    We have been cooking since five o’clock.|We have cooked three dishes.
    She has been running for an hour.|She has run ten kilometres.
    They have been playing since lunch.|They have played four matches.
    Ben has been saving money for a year.|Ben has saved £200.
    I have been learning words all evening.|I have learned thirty words.
    He has been eating all day.|He has eaten five apples.
    Lucy has been taking photos since noon.|Lucy has taken a hundred photos.
    We have been watching films all weekend.|We have watched four films.
    They have been building the hut for weeks.|They have built the roof.`).map(([a, b]) => [[a, 1], [b, 0]]).flat();
  const WIRD = zeilen(`lie|lying|on the beach
    fly|flying|to Spain
    write|writing|my test
    sit|sitting|on the train
    play|playing|in the final
    sleep|sleeping|in a tent
    work|working|at the zoo
    have|having|dinner with Grandma
    swim|swimming|in the lake
    watch|watching|the match
    travel|travelling|through Scotland
    dance|dancing|at the party`);
  const DANN = ['This time tomorrow', 'At eight tonight', 'This time next week', 'At noon on Sunday'];
  const FERTIG = zeilen(`finish|finished|school
    build|built|the new bridge
    write|written|the report
    save|saved|enough money
    eat|eaten|all the cake
    learn|learned|all the words
    leave|left|the house
    read|read|the whole book
    sell|sold|the old car
    paint|painted|the whole flat
    clean|cleaned|the kitchen
    see|seen|all the films`);
  const BIS = v => Z(/^(eat|leave|read|clean)$/.test(v[0]) ? ['By ten o’clock', 'By tonight', 'By tomorrow morning'] : ['By next summer', 'By the end of the year', 'By 2035', 'By next month']);
  const FRUEH = zeilen(`play|playing|with toy cars
    live|living|in a small flat
    be|being|afraid of dogs
    hate|hating|vegetables
    have|having|long hair
    walk|walking|to school
    collect|collecting|stamps
    smoke|smoking|a lot
    drink|drinking|a lot of cola
    work|working|in a shop
    wear|wearing|glasses
    sleep|sleeping|with the light on
    go|going|to bed at seven
    have|having|a hamster`);
  const GEWOHNT = `Früher habe ich in Fulda gewohnt.|I used to live in Fulda.|I use to live in Fulda.|I am used living in Fulda.
    Früher hatte sie lange Haare.|She used to have long hair.|She uses to have long hair.|She used having long hair.
    Früher hat er geraucht.|He used to smoke.|He used smoking.|He is using to smoke.
    Früher gab es hier ein Kino.|There used to be a cinema here.|There used a cinema here.|It uses to give a cinema here.
    Früher mochte ich keinen Käse.|I didn’t use to like cheese.|I don’t used to like cheese.|I used not like cheese.
    Hast du früher Fußball gespielt?|Did you use to play football?|Do you used to play football?|Used you play football?
    Früher sind wir zu Fuß zur Schule gegangen.|We used to walk to school.|We use walking to school.|We were use to walk to school.
    Früher hatte er Angst vor Hunden.|He used to be afraid of dogs.|He used be afraid of dogs.|He uses being afraid of dogs.`;
  const wf1 = () => { const w = Z(WER), v = Z(DAUER), hv = w[1]; return halb() ? W(L, [`${hv} been ${v[1]}`, `${w[2]} been ${v[1]}`, `${hv} ${v[1]}`], `${gr(w[0])} __ ${v[2]} ${SEIT(v)}.`) : W(L, [`been ${v[1]}`, `be ${v[1]}`, `been ${v[0]}`], `${gr(w[0])} ${hv} __ ${v[2]} ${SEIT(v)}.`); };
  const wf2 = (() => { const t = topf(LANG), E = ['Es dauert an.', 'Es geht um das Ergebnis.', 'Es passiert erst morgen.'], V = zeilen(`I __ three letters today.|have written|have been writing|have been write
    How many pages __ so far?|have you read|have you been reading|have you been read
    She’s tired because she __ all day.|has been working|has been work|have been working
    They __ two goals so far.|have scored|have been scoring|have been score
    Your eyes are red. __?|Have you been crying|Have you been cry|Has you been crying
    Look, I __ my leg!|have broken|have been breaking|have been broke
    It __ since yesterday, and it still is.|has been raining|has been rain|have been raining
    We __ this film twice.|have seen|have been seeing|have been see
    How long __ for me?|have you been waiting|have you been wait|has you been waiting
    Ben __ his key again. He can’t get in.|has lost|has been losing|has been lose
    I __ five cups of tea today.|have drunk|have been drinking|have been drink
    He’s dirty because he __ in the garden.|has been playing|has been play|have been playing`), t2 = topf(V); let n = 0; return () => { if (++n % 2) { const [s, d] = t(); return W('Was drückt der Satz aus?', d ? E : [E[1], E[0], E[2]], s); } const [s, ...xs] = t2(); return W(L, xs, s); }; })();
  const WF = [
    ['Have been waiting', 1, 'Das present perfect progressive sagt, dass etwas schon länger andauert: have oder has, been und die -ing-Form.', 'I have been waiting for two hours.', wf1],
    ['Dauer oder Ergebnis?', 1, 'Dauer: have been reading. Ergebnis oder Anzahl: have read.', 'I have read fifty pages.', wf2],
    ['Will be lying', 1, 'Das future progressive sagt, was zu einem Zeitpunkt in der Zukunft gerade passiert: will be und die -ing-Form.', 'This time tomorrow I will be lying on the beach.', () => { const w = Z(WER), v = Z(WIRD), e = v[2].replace('my test', 'a test'); return halb() ? W(L, [`will be ${v[1]}`, `will ${v[1]}`, `will be ${v[0]}`], `${Z(DANN)} ${w[0]} __ ${e}.`) : W(L, [v[1], v[0], 'to ' + v[0]], `${Z(DANN)} ${w[0]} will be __ ${e}.`); }],
    ['Will have finished', 1, 'Das future perfect sagt, was bis zu einem Zeitpunkt in der Zukunft fertig ist: will have und die dritte Form.', 'By Friday I will have finished the book.', () => { const w = Z(WER), v = Z(FERTIG), ing = { finish: 'finishing', build: 'building', write: 'writing', save: 'saving', eat: 'eating', learn: 'learning', leave: 'leaving', read: 'reading', sell: 'selling', paint: 'painting', clean: 'cleaning', see: 'seeing' }[v[0]]; return halb() ? W(L, [`will have ${v[1]}`, `will has ${v[1]}`, `will have ${ing}`], `${BIS(v)} ${w[0]} __ ${v[2]}.`) : W(L, [v[1], ing, 'to ' + v[0]], `${BIS(v)} ${w[0]} will have __ ${v[2]}.`); }],
    ['Used to', 1, 'Used to sagt, dass etwas früher so war und heute nicht mehr. Danach steht die Grundform.', 'I used to live in Fulda.', (() => { const t = beide(GEWOHNT); return () => { if (halb(.35)) return t(); const w = Z(WER), v = Z(FRUEH); return halb(.65) ? W(L, [`used to ${v[0]}`, `use to ${v[0]}`, `used ${v[1]}`], `In the past, ${w[0]} __ ${v[2]}.`) : W(L, [`didn’t use to ${v[0]}`, `don’t used to ${v[0]}`, `didn’t used ${v[1]}`], `In the past, ${w[0]} __ ${v[2]}.`); }; })()],
  ];

  // ============================================================ Partizipien
  const WELCH = zeilen(`The girl __ at the door is my sister.|standing|stood|stands
    The car __ yesterday was red.|stolen|stealing|steals
    The man __ the dog is my uncle.|holding|held|holds
    The window __ by Ben was expensive.|broken|breaking|breaks
    Who is the boy __ next to Mia?|sitting|sat|sits
    The cake __ by Grandma was delicious.|made|making|makes
    The people __ for the bus were cold.|waiting|waited|waits
    The letter __ in 1912 is in a museum.|written|writing|writes
    The woman __ the piano is famous.|playing|played|plays
    The photos __ by Lucy are great.|taken|taking|takes
    The children __ in the lake are my cousins.|swimming|swum|swims
    The house __ in 1850 is empty.|built|building|builds
    I know the man __ the lorry.|driving|driven|drives
    The language __ in Brazil is Portuguese.|spoken|speaking|speaks
    The baby __ in the next room is my brother.|crying|cried|cries
    The jacket __ in the bus is mine.|found|finding|finds
    The boy __ the red cap is new.|wearing|worn|wears
    The pictures __ by the class are on the wall.|painted|painting|paints
    I saw a cat __ on the roof.|sleeping|slept|sleeps
    The phone __ last week doesn’t work.|bought|buying|buys
    The boy __ for help was in the water.|shouting|shouted|shouts
    The books __ on the floor are old.|lying|lain|lies
    The team __ by Mr Hill won the cup.|trained|training|trains
    The dog __ behind the postman is ours.|running|run|runs
    The food __ at the party was cold.|served|serving|serves
    The girl __ the bike is very fast.|riding|ridden|rides
    The film __ in Scotland was exciting.|made|making|makes
    The birds __ in the tree woke me up.|singing|sung|sings`);
  const KURZ = zeilen(`The girl who is reading is my sister.|The girl reading is my sister.|The girl read is my sister.|The girl reads is my sister.
    The bike which was stolen was new.|The bike stolen was new.|The bike stealing was new.|The bike stole was new.
    The boy who is waving is Tom.|The boy waving is Tom.|The boy waved is Tom.|The boy waves is Tom.
    While she was walking home, she met Tom.|Walking home, she met Tom.|Walked home, she met Tom.|Walk home, she met Tom.
    Because he was tired, he went to bed.|Being tired, he went to bed.|Been tired, he went to bed.|Be tired, he went to bed.
    After he had eaten, he washed up.|Having eaten, he washed up.|Have eaten, he washed up.|Having eat, he washed up.
    When I opened the door, I saw a fox.|Opening the door, I saw a fox.|Opened the door, I saw a fox.|Open the door, I saw a fox.
    The song which was sung by Mia was great.|The song sung by Mia was great.|The song singing by Mia was great.|The song sang by Mia was great.
    Because she didn’t know the way, she asked.|Not knowing the way, she asked.|Not known the way, she asked.|Not know the way, she asked.
    After she had lost her key, she called me.|Having lost her key, she called me.|Have lost her key, she called me.|Having lose her key, she called me.
    The man who lives next door is a cook.|The man living next door is a cook.|The man lived next door is a cook.|The man lives next door is a cook.
    The bridge which was built in 1900 is closed.|The bridge built in 1900 is closed.|The bridge building in 1900 is closed.|The bridge builds in 1900 is closed.
    Because he felt ill, he stayed at home.|Feeling ill, he stayed at home.|Felt ill, he stayed at home.|Feel ill, he stayed at home.
    The students who are learning Spanish are in room 5.|The students learning Spanish are in room 5.|The students learned Spanish are in room 5.|The students learn Spanish are in room 5.
    While I was looking out of the window, I saw him.|Looking out of the window, I saw him.|Looked out of the window, I saw him.|Look out of the window, I saw him.
    After they had won the match, they danced.|Having won the match, they danced.|Have won the match, they danced.|Having win the match, they danced.
    The dog which was hit by a car is fine again.|The dog hit by a car is fine again.|The dog hitting by a car is fine again.|The dog hits by a car is fine again.
    The woman who is carrying a bag is my aunt.|The woman carrying a bag is my aunt.|The woman carried a bag is my aunt.|The woman carries a bag is my aunt.`);
  const LASSEN = zeilen(`hair|cut|cutting|cuts
    bike|repaired|repairing|repairs
    car|washed|washing|washes
    room|painted|painting|paints
    jacket|cleaned|cleaning|cleans
    computer|checked|checking|checks
    photo|taken|taking|takes
    eyes|tested|testing|tests
    kitchen|cleaned|cleaning|cleans
    trousers|shortened|shortening|shortens
    watch|repaired|repairing|repairs
    windows|cleaned|cleaning|cleans`), BES = [['I', 'my', 'have', 'had'], ['Tom', 'his', 'has', 'had'], ['Mia', 'her', 'has', 'had'], ['we', 'our', 'have', 'had'], ['they', 'their', 'have', 'had'], ['my dad', 'his', 'has', 'had']];
  const SELBST = `Ich lasse mir die Haare schneiden.|I have my hair cut.|I have cut my hair.|I let my hair cutting.
    Ich habe mir die Haare selbst geschnitten.|I have cut my hair.|I have my hair cut.|I let cut my hair.
    Er lässt sein Fahrrad reparieren.|He has his bike repaired.|He has repaired his bike.|He lets repair his bike.
    Er hat sein Fahrrad selbst repariert.|He has repaired his bike.|He has his bike repaired.|He has his bike repairing.
    Sie lässt ihr Auto waschen.|She has her car washed.|She has washed her car.|She lets wash her car.
    Sie hat ihr Auto selbst gewaschen.|She has washed her car.|She has her car washed.|She has her car washing.
    Wir lassen die Küche streichen.|We have the kitchen painted.|We have painted the kitchen.|We let paint the kitchen.
    Wir haben die Küche selbst gestrichen.|We have painted the kitchen.|We have the kitchen painted.|We have the kitchen painting.`;
  const PZ = [
    ['-ing oder dritte Form?', 1, 'Tut die Person es selbst, steht die -ing-Form. Wird etwas mit ihr gemacht, steht die dritte Form.', 'the girl standing at the door, the car stolen yesterday', (() => { const t = topf(WELCH); return () => { const [s, ...xs] = t(); return W(L, xs, s); }; })()],
    ['Sätze kürzen', 1, 'Ein Partizip ersetzt einen Nebensatz. Having und die dritte Form heißt: Das war vorher.', 'After he had eaten, … wird zu Having eaten, …', (() => { const t = topf(KURZ); let n = 0; return () => { const x = t(); return ++n % 3 ? W('Welcher Satz bedeutet dasselbe?', x.slice(1), x[0]) : W('Welcher Satz bedeutet dasselbe?', [x[0], ...mix(KURZ.filter(y => y !== x).map(y => y[0])).slice(0, 2)], x[1]); }; })()],
    ['Etwas machen lassen', 1, 'Macht es jemand anderes für dich, steht have vor der Sache und die dritte Form dahinter.', 'I have my hair cut.', (() => { const t = topf(zeilen(SELBST)); return () => { if (halb(.35)) { const [s, ...xs] = t(); return W(UEB, xs, s); } const w = Z(BES), v = Z(LASSEN), frueh = halb(); return W(L, [v[1], v[2], v[3]], frueh ? `${gr(w[0])} ${w[3]} ${w[1]} ${v[0]} __ ${Z(['yesterday', 'last week', 'on Friday'])}.` : `${gr(w[0])} ${w[2]} ${w[1]} ${v[0]} __ ${Z(['every year', 'twice a year', 'again and again'])}.`); }; })()],
  ];

  Object.assign(global.BT_THEMEN, { sk: bau('sk', 'Schilder und Nachrichten', ['Schilder', ''], SK), tx: bau('tx', 'Kurze Texte', ['Kurze', 'Texte'], TX), lt: bau('lt', 'Längere Texte', ['Längere', 'Texte'], LT),
    du: bau('du', 'Durchsagen und Nachrichten', ['Durch-', 'sagen'], DU), hg: bau('hg', 'Gespräche verstehen', ['Gespräche', ''], HG), hb: bau('hb', 'Erzählungen und Berichte', ['Berichte', ''], HB),
    bz: bau('bz', 'Bus und Bahn', ['Bus und', 'Bahn'], BZ), wf: bau('wf', 'Weitere Zeitformen', ['Weitere', 'Zeiten'], WF), pz: bau('pz', 'Partizipien', ['Partizipien', ''], PZ) });
})(typeof window !== 'undefined' ? window : globalThis);
