/* Lernparcours – Englisch, Wortarten: Nomen und Artikel (na), Pronomen (pn), Mengen (mg), Vergleichen (sv), Präpositionen (pp).
 * Umfang nach Orange Line 1 bis 5, den hessischen Lehrplänen und den Niveaustufen Englisch. Alle Sätze neu geschrieben. Aufbau und Bausteine wie in themen_englisch.js.
 * BT_ORT(Name): Zeichnung „Ball und Kiste“ für Orte und Wege, auch im Einstieg und im Lernfilm. Prüfen: pruefe_sprache.js
 */
(function (global) {
  'use strict';
  const { Z, halb, mix, topf, W, T, O, gr, R, bau } = global.BT_ENGLISCH;
  const L = 'Was passt in die Lücke?', SCH = 'Welche Schreibweise ist richtig?', UEB = 'Welche Übersetzung ist richtig?', WORT = 'Welches Wort passt?';
  const reihe = z => topf(z.split('\n').map(x => x.trim().split('|')));   // je Zeile: Satz|richtig|falsch|falsch
  const aus = (liste, auf = L) => () => { const [t, ...xs] = liste(); return W(auf, xs, t); }, tipp = (liste, auf) => () => { const [t, w] = liste(); return T(auf, t, w); }, ohne = (x, xs) => mix(xs.filter(y => y !== x)).slice(0, 2);

  // ============================================================ Zeichnung: Ball und Kiste
  const INK = 'var(--ink)', KI = '#E3B77F', KD = '#C99557', BALL = 'var(--ak)';
  const kiste = (x, y, o = {}) => `<path d="M${x} ${y}h64v46h-64z" style="fill:${KI}"/><path d="M${x} ${y}l16 -14h64l-16 14z" style="fill:${o.offen ? KD : '#F0CFA0'}"/><path d="M${x + 64} ${y}l16 -14v46l-16 14z" style="fill:${KD}"/>`, kugel = (x, y, q = 17) => `<circle cx="${x}" cy="${y}" r="${q}" style="fill:${BALL}"/>`;
  const pfeil = (d, x, y, w) => `<path d="${d}" style="fill:none;stroke:${BALL}" stroke-width="5" stroke-dasharray="9 8"/><path transform="translate(${x} ${y}) rotate(${w})" d="M9 0L-8 -9V9Z" style="fill:${BALL};stroke:${BALL}" stroke-width="2"/>`;
  const ORT = {
    'in': kugel(108, 62) + `<path d="M68 76l16 -14h64l-16 14z" style="fill:${KD}"/>` + kugel(108, 62) + `<path d="M68 76h64v46h-64z" style="fill:${KI}"/><path d="M132 76l16 -14v46l-16 14z" style="fill:${KD}"/>`,
    'on': kiste(68, 76) + kugel(108, 51),
    'under': `<path d="M50 50h100v10h-100zM58 60h9v62h-9zM133 60h9v62h-9z" style="fill:${KI}"/>` + kugel(100, 105),
    'next to': kiste(38, 76) + kugel(146, 105),
    'behind': kugel(118, 54, 19) + kiste(68, 76),
    'in front of': kiste(68, 62) + kugel(92, 106, 19),
    'between': kiste(8, 76) + kiste(132, 76) + kugel(111, 105),
    'into': kiste(96, 76, { offen: 1 }) + pfeil('M22 96C26 20 100 6 130 50', 133, 56, 66),
    'out of': kiste(20, 76, { offen: 1 }) + pfeil('M66 64C80 8 158 16 172 88', 173, 94, 82),
    'through': `<path d="M58 122V74a42 42 0 0 1 84 0v48h-18V78a24 24 0 0 0 -48 0v44z" style="fill:${KI}"/>` + pfeil('M14 104H178', 184, 104, 0),
    'up': `<path d="M30 122V104h34V86h34V68h34V50h40v72z" style="fill:${KI}"/>` + pfeil('M26 84L136 26', 142, 23, -28),
    'down': `<path d="M30 122V50h40V68h34V86h34v18h34v18z" style="fill:${KI}"/>` + pfeil('M62 24L172 82', 177, 85, 28),
    'across': `<path d="M14 40h172v64H14z" style="fill:#D5D7DE"/><path d="M24 72h22M62 72h22M116 72h22M154 72h22" stroke="#fff" stroke-width="5"/>` + pfeil('M100 126V26', 100, 20, -90),
    'past': kiste(64, 46) + pfeil('M14 118H178', 184, 118, 0),
  };
  const ort = n => `<svg viewBox="0 0 220 132" class="ort" role="img" aria-label="Ball und Kiste" style="stroke:${INK}" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round" fill="none">${ORT[n]}</svg>`;
  const bildfrage = (namen, auf, satz) => () => { const n = Z(namen), f = ohne(n, namen); return { ...W(auf, [n, ...f].map(satz)), svg: ort(n), key: auf + n + f }; };

  // ============================================================ Nomen und Artikel
  const PLUR = reihe(`two __ (box)|boxes|boxs|boxies
    three __ (baby)|babies|babys|babyes
    two __ (bus)|buses|buss|busies
    many __ (party)|parties|partys|partyes
    big __ (city)|cities|citys|cityes
    dirty __ (dish)|dishes|dishs|dishies
    two __ (watch)|watches|watchs|watchies
    old __ (toy)|toys|toies|toyes
    my __ (key)|keys|keies|keyes
    funny __ (story)|stories|storys|storyes
    two __ (family)|families|familys|familyes
    red __ (tomato)|tomatoes|tomatos|tomaties
    hot __ (potato)|potatoes|potatos|potaties
    our __ (class)|classes|classs|classies
    three __ (glass)|glasses|glasss|glassies
    heavy __ (bag)|bags|bages|baggs
    black __ (cat)|cats|cates|catts
    sunny __ (day)|days|daies|dayes
    white __ (horse)|horses|horsees|horsies
    long __ (holiday)|holidays|holidaies|holidayes
    two __ (fox)|foxes|foxs|foxies
    five __ (boy)|boys|boies|boyes
    small __ (country)|countries|countrys|countryes
    fresh __ (strawberry)|strawberries|strawberrys|strawberryes
    three __ (match)|matches|matchs|matchies
    new __ (brush)|brushes|brushs|brushies
    two __ (lady)|ladies|ladys|ladyes
    long __ (beach)|beaches|beachs|beachies
    ten __ (pen)|pens|penes|penns
    two __ (church)|churches|churchs|churchies
    wild __ (pony)|ponies|ponys|ponyes
    grey __ (donkey)|donkeys|donkies|donkeyes
    three __ (kiss)|kisses|kisss|kissies
    green __ (tree)|trees|treees|treies
    old __ (diary)|diaries|diarys|diaryes
    two __ (sandwich)|sandwiches|sandwichs|sandwichies
    four __ (tray)|trays|traies|trayes
    yellow __ (dress)|dresses|dresss|dressies
    tall __ (building)|buildings|buildinges|buildingies
    little __ (fly)|flies|flys|flyes
    fast __ (bike)|bikes|bikees|bikies
    two __ (hobby)|hobbies|hobbys|hobbyes`);
  const UNREG = reihe(`I saw two __ in the garden. (mouse)|mice|mouses|mices
    The __ are playing in the park. (child)|children|childs|childrens
    There are three __ at the bus stop. (man)|men|mans|mens
    The two __ work in a hospital. (woman)|women|womans|womens
    My __ hurt after the long walk. (foot)|feet|foots|feets
    Brush your __ after breakfast. (tooth)|teeth|tooths|teeths
    A lot of __ were at the concert. (person)|people|peoples|persones
    There are ten __ on the farm. (sheep)|sheep|sheeps|sheepes
    We caught five __ in the lake. (fish)|fish|fishs|fishies
    Put the __ and forks on the table. (knife)|knives|knifes|knifs
    The __ are yellow in autumn. (leaf)|leaves|leafs|leafes
    Cats have nine __. (life)|lives|lifes|lifs
    The books are on the __. (shelf)|shelves|shelfs|shelfes
    We heard two __ in the night. (wolf)|wolves|wolfs|wolfes
    The men came with their __. (wife)|wives|wifes|wifs
    All the __ in our family are tall. (woman)|women|womans|womens
    The dentist looked at my __. (tooth)|teeth|tooths|teeths
    Two __ lifted the heavy sofa. (man)|men|mans|mens
    I invited five __ to my party. (child)|children|childs|childrens
    Our cat has caught three __. (mouse)|mice|mouses|mices
    We cut the apple into two __. (half)|halves|halfs|halfes
    The baker sold twenty __ of bread. (loaf)|loaves|loafs|loafes
    The police caught the __. (thief)|thieves|thiefs|thiefes
    These shoes are too small for my __. (foot)|feet|foots|feets
    Many __ take the bus to work. (person)|people|peoples|persones
    The farmer sold six __. (sheep)|sheep|sheeps|sheepes
    The __ are sharp, so be careful. (knife)|knives|knifes|knifs
    Ten __ are swimming on the lake. (goose)|geese|gooses|geeses
    The wind blew the __ off the tree. (leaf)|leaves|leafs|leafes
    Three __ called the fire brigade. (woman)|women|womans|womens
    We need new __ for our books. (shelf)|shelves|shelfs|shelfes
    You can see __ in the forest at night. (deer)|deer|deers|deeres
    The firefighters saved many __. (life)|lives|lifes|lifs
    Two __ were playing chess. (policeman)|policemen|policemans|policemens
    My little brother has lost two __. (tooth)|teeth|tooths|teeths`);
  const AN = 'apple|egg|orange|umbrella|ice cream|old car|hour|email|interesting book|animal|uncle|easy test|elephant|English lesson|open window'.split('|'), AA = 'banana|dog|uniform|new bike|house|university|friend|yellow bag|hotel|good idea|European city|table|sandwich|big egg|nice uncle'.split('|');
  const ARTI = reihe(`I like __ music.|kein Artikel|the|a
    Can you turn off __ music? It is too loud.|the|kein Artikel|a
    __ Tom lives next to us.|kein Artikel|The|A
    I go to __ school by bus.|kein Artikel|the|a
    My mum is __ nurse.|a|kein Artikel|the
    She wants to become __ mechanic.|a|kein Artikel|the
    We have __ dinner at six.|kein Artikel|the|a
    Can you close __ door, please?|the|kein Artikel|a
    Mia plays __ guitar.|the|kein Artikel|a
    The boys play __ football.|kein Artikel|the|a
    They live in __ Germany.|kein Artikel|the|a
    Look! __ sun is shining.|The|kein Artikel|A
    I have got __ dog. Its name is Rex.|a|kein Artikel|the
    We travel by __ train.|kein Artikel|the|a
    Ben is __ good student.|a|kein Artikel|the
    Where is __ key to this room?|the|kein Artikel|a
    __ life is short.|kein Artikel|The|A
    There is __ spider in the bathroom.|a|kein Artikel|the
    My dad is __ electrician.|an|kein Artikel|the
    Tom wants to be __ cook.|a|kein Artikel|the
    I love __ animals.|kein Artikel|the|an
    Who is __ girl next to Ben?|the|kein Artikel|a
    We go to __ bed at nine.|kein Artikel|the|a
    __ moon is very bright tonight.|The|kein Artikel|A
    Lucy plays __ piano.|the|kein Artikel|a
    We play __ tennis on Fridays.|kein Artikel|the|a
    My aunt lives in __ London.|kein Artikel|the|a
    There is __ old man at the bus stop.|an|kein Artikel|the
    Can you open __ window, please?|the|kein Artikel|a
    I have __ breakfast at seven.|kein Artikel|the|a
    __ milk is good for you.|kein Artikel|The|A
    He is at __ work.|kein Artikel|the|a
    We saw __ good film yesterday.|a|kein Artikel|the
    I go to school by __ bike.|kein Artikel|the|a
    This is __ best day of my life.|the|kein Artikel|a
    My sister is __ engineer.|an|kein Artikel|the
    __ Mrs Hill is our teacher.|kein Artikel|The|A
    We live on __ second floor.|the|kein Artikel|a
    Where is __ toilet, please?|the|kein Artikel|an
    She speaks __ English very well.|kein Artikel|the|an`);
  const EINE = ['Tom', 'Mia', 'my brother', 'my sister', 'our teacher', 'the dog', 'my friend', 'the boy', 'the girl', 'my cousin'], MEHR = ['my parents', 'the girls', 'the boys', 'my friends', 'my grandparents', 'our neighbours', 'my brothers', 'my sisters'], BES = [['child', 'children'], ['woman', 'women'], ['man', 'men']], SACHE = ['room', 'ball', 'garden', 'bag', 'car', 'bed', 'table', 'house'];
  const OF = reihe(`der Name der Straße|the name of the street|the name from the street|the name the street
    Toms Tasche|Tom’s bag|Toms bag|the bag from Tom
    eine Tasse Tee|a cup of tea|a cup tea|a cup from tea
    das Ende des Films|the end of the film|the end from the film|the end the film
    ein Stück Kuchen|a piece of cake|a piece cake|a piece from cake
    die Farbe des Autos|the colour of the car|the colour from the car|the cars colour
    ein Glas Wasser|a glass of water|a glass water|a water of glass
    die Schuhe meines Bruders|my brother’s shoes|my brothers shoes|the shoes from my brother
    das Zimmer meiner Eltern|my parents’ room|my parents room|the room from my parents
    der erste Tag der Woche|the first day of the week|the first day from the week|the first week’s day
    eine Flasche Milch|a bottle of milk|a bottle milk|a bottle from milk
    der Hund meiner Freundin|my friend’s dog|my friends dog|the dog from my friend
    das Dach der Schule|the roof of the school|the roof from the school|the roof the school
    Mias Bruder|Mia’s brother|Mias brother|the brother from Mia
    eine Packung Chips|a packet of crisps|a packet crisps|a packet from crisps
    das Handy meiner Mutter|my mum’s phone|my mums phone|the phone from my mum
    der Anfang der Geschichte|the beginning of the story|the beginning from the story|the beginning the story
    das Auto meines Onkels|my uncle’s car|my uncles car|the car from my uncle
    eine Scheibe Brot|a slice of bread|a slice bread|a slice from bread
    der Name des Hundes|the dog’s name|the dogs name|the name from the dog
    das Zimmer meiner Schwester|my sister’s room|my sisters room|the room from my sister
    das Ende der Straße|the end of the road|the end from the road|the end the road
    ein Paar Schuhe|a pair of shoes|a pair shoes|a pair from shoes
    Bens Fahrrad|Ben’s bike|Bens bike|the bike from Ben
    das Haus meiner Großeltern|my grandparents’ house|my grandparents house|the house from my grandparents
    eine Dose Suppe|a tin of soup|a tin soup|a tin from soup
    die Tür des Hauses|the door of the house|the door from the house|the houses door
    der Geburtstag meines Vaters|my dad’s birthday|my dads birthday|the birthday from my dad
    ein Kilo Äpfel|a kilo of apples|a kilo apples|a kilo from apples
    die erste Seite des Buches|the first page of the book|the first page from the book|the first page the book
    die Mutter meiner Freundin|my friend’s mother|my friends mother|the mother from my friend
    eine Tafel Schokolade|a bar of chocolate|a bar chocolate|a bar from chocolate
    das Spielzeug der Katze|the cat’s toy|the cats toy|the toy from the cat
    ein Foto meiner Klasse|a photo of my class|a photo from of my class|a photo my class
    das Futter der Hunde|the dogs’ food|the dogs food|the food from the dogs
    die Mitte des Zimmers|the middle of the room|the middle from the room|the middle the room`);
  const NA = [
    ['Plural bilden', 0, 'Meistens hängst du ‑s an. Nach ch, sh, ss und x kommt ‑es. Aus Konsonant + y wird ‑ies.', 'bag – bags, box – boxes, baby – babies', aus(PLUR, SCH)],
    ['Plural schreiben', 1, 'Prüfe das Ende des Wortes, bevor du ‑s anhängst.', 'city – cities, toy – toys', tipp(PLUR, 'Schreibe das Wort im Plural.')],
    ['Besonderer Plural', 0, 'Manche Wörter haben eine eigene Form. Diese Formen musst du auswendig lernen.', 'child – children, mouse – mice', aus(UNREG, 'Welche Form ist richtig?')],
    ['Besonderen Plural schreiben', 1, 'Aus f oder fe wird oft ‑ves: knife – knives.', 'foot – feet, leaf – leaves', tipp(UNREG, 'Schreibe das Wort im Plural.')],
    ['a oder an', 0, 'Beginnt das nächste Wort mit einem Vokal, den du hörst, steht an. Sonst steht a.', 'an apple, an hour, a uniform', () => { const an = halb(), [x, y] = an ? [AN, AA] : [AA, AN], w = Z(x); return W('Welches Wort passt?', [w, ...mix(y).slice(0, 2)], an ? 'an __' : 'a __'); }],
    ['the, a oder kein Artikel', 1, 'Bei Namen und bei allgemeinen Dingen steht kein Artikel. Bei Berufen steht a oder an.', 'I like music. My mum is a nurse.', aus(ARTI, 'Welcher Artikel passt?')],
    ['Genitiv mit ’s oder s’', 0, 'Gehört etwas einer Person, hängst du ’s an. Endet der Plural schon auf s, kommt nur noch ein Apostroph.', 'Tom’s room, my parents’ room', () => { const s = Z(SACHE), q = R(1, 9); if (q <= 4) { const n = Z(EINE); return W(L, [`${n}’s`, `${n}s’`, `${n}s`], `${gr(n)} has got a ${s}. It is __ ${s}.`); } if (q <= 8) { const n = Z(MEHR); return W(L, [`${n}’`, `${n.slice(0, -1)}’s`, n], `${gr(n)} have got a ${s}. It is __ ${s}.`); } const [, n] = Z(BES); return W(L, [`the ${n}’s`, `the ${n}s’`, `the ${n}s`], `The ${n} have got a ${s}. It is __ ${s}.`); }],
    ['’s oder of', 1, 'Bei Menschen und Tieren nimmst du ’s, bei Dingen und Mengen meistens of.', 'Mia’s brother, the end of the film, a cup of tea', aus(OF, UEB)],
  ];

  // ============================================================ Pronomen
  const FORM = { I: ['I', 'me', 'my', 'mine', 'myself'], you: ['you', 'you', 'your', 'yours', 'yourself'], he: ['he', 'him', 'his', 'his', 'himself'], she: ['she', 'her', 'her', 'hers', 'herself'], it: ['it', 'it', 'its', '', 'itself'], we: ['we', 'us', 'our', 'ours', 'ourselves'], they: ['they', 'them', 'their', 'theirs', 'themselves'] };
  const WERP = [['Tom', 'he'], ['Mia', 'she'], ['your brother', 'he'], ['your sister', 'she'], ['Mr Hill', 'he'], ['Mrs Hill', 'she'], ['your aunt', 'she'], ['your uncle', 'he'], ['the ball', 'it'], ['the cat', 'it'], ['your bike', 'it'], ['Tom and Mia', 'they'], ['your parents', 'they'], ['the boys', 'they'], ['the books', 'they'], ['your shoes', 'they']], MENSCH = WERP.filter(w => w[1] !== 'it' && !/books|shoes/.test(w[0]));
  const WO = ['in the garden', 'in the kitchen', 'at home', 'on the sofa', 'in the living room', 'behind the house'];
  const OBJ = reihe(`I need help. Can you help __?|me|I|my
    We are over here! Can you see __?|us|we|our
    Where are my keys? I can’t find __.|them|they|their
    This is a great song. I love __.|it|its|he
    My friends are in the park. Let’s call __.|them|they|their
    I am here! Wait for __!|me|I|mine
    Mum is at work. Can I give __ a message?|her|she|hers
    Dad has got a new phone. Grandma gave it to __.|him|he|his
    We have got a problem. Nobody believes __.|us|we|ours
    Ben is funny. Everybody likes __.|him|he|his
    Your dog is hungry. Feed __, please.|it|its|them
    Mia can’t do the task. Can you help __?|her|she|hers
    I like these shoes. I want to buy __.|them|they|it
    Tom and I are late. Please wait for __.|us|we|them`);
  const HAT = { I: 'I have got', you: 'You have got', he: 'Tom has got', she: 'Mia has got', we: 'We have got', they: 'The girls have got' }, DING = ['a dog', 'a bike', 'a room', 'a car', 'a phone', 'a cat', 'a garden', 'a football'], GEH = { I: 'me', you: 'you', he: 'Tom', she: 'Mia', we: 'us', they: 'my parents' };
  const SELBST = { I: 'I', you: 'You', he: 'Tom', she: 'Mia', it: 'The cat', we: 'We', they: 'The boys' };
  const PN = [
    ['he, she, it, we, they', 0, 'Ein Pronomen steht für ein Nomen. Ein Junge: he, ein Mädchen: she, eine Sache: it, mehrere: they.', 'Where is Mia? – She is at home.', () => { const [n, p] = Z(WERP), ein = p !== 'they'; return W(WORT, [gr(p), ...(ein ? ohne(p, ['he', 'she', 'it']).map(gr) : ['It', 'He'])], `Where ${ein ? 'is' : 'are'} ${n}? – __ ${ein ? 'is' : 'are'} ${/garden|house/.test(n) ? 'here' : Z(WO)}.`); }],
    ['me, him, her, us, them', 0, 'Nach dem Verb und nach Wörtern wie for oder to steht eine andere Form: me, him, her, us, them.', 'I know Tom. I like him.', () => { if (halb()) return aus(OBJ)(); const [n, p] = Z(MENSCH), f = FORM[p], m = n.replace('your', 'my'); return W(L, [f[1], f[0], p === 'she' ? 'hers' : f[2]], `${Z([`That is ${m}. Do you know __?`, `${gr(m)} ${p === 'they' ? 'are' : 'is'} nice. I like __.`, `${gr(m)} ${p === 'they' ? 'are' : 'is'} at the door. Can you see __?`])}`.replace('That is', p === 'they' ? 'Those are' : 'That is')); }],
    ['my, your, his, her', 0, 'Vor einem Nomen zeigt dieses Wort, wem etwas gehört: my bike, his bike, her bike.', 'Mia has got a dog. It is her dog.', () => { const p = Z(Object.keys(HAT)), f = FORM[p], d = Z(DING), and = p === 'he' ? 'her' : p === 'she' ? 'his' : f[3]; return W(L, [f[2], and, p === 'she' ? 'she' : f[1]].map((x, i, a) => i && x === a[0] ? f[0] : x), `${HAT[p]} ${d}. It is __ ${d.slice(2)}.`); }],
    ['mine, yours, hers', 1, 'Steht kein Nomen dahinter, brauchst du mine, yours, his, hers, ours oder theirs.', 'This bag is mine.', () => { const p = Z(Object.keys(GEH)), f = FORM[p], d = Z(DING).slice(2); return W(L, [f[3], ...(p === 'he' ? ['him', 'he'] : p === 'you' ? ['your', 'you'] : [f[2], f[1]].map((x, i, a) => i && x === a[0] ? f[0] : x))], `This ${d} belongs to ${GEH[p]}. It is __.`); }],
    ['this, that, these, those', 0, 'Hier bei dir: this (eins), these (mehrere). Dort drüben: that (eins), those (mehrere).', 'this book here, those books over there', () => { const [e, m] = Z([['book', 'books'], ['shoe', 'shoes'], ['bag', 'bags'], ['picture', 'pictures'], ['car', 'cars'], ['dog', 'dogs'], ['house', 'houses'], ['child', 'children']]), viele = halb(), da = halb(), F = [['This', 'That'], ['These', 'Those']]; return W(L, [F[+viele][+da], F[+!viele][+da], F[+viele][+!da]], `__ ${viele ? m : e} ${da ? 'over there' : 'here'} ${viele ? 'are' : 'is'} ${Z(['new', 'nice', 'very old', 'great'])}.`); }],
    ['myself, himself, themselves', 1, 'Tut jemand etwas mit sich selbst, steht ‑self, bei mehreren ‑selves.', 'I hurt myself. They hurt themselves.', () => { const p = Z(Object.keys(SELBST)), xs = Object.keys(SELBST).filter(x => x !== p && !(x === 'it' && p !== 'it')); return W(L, [FORM[p][4], ...mix(xs).slice(0, 2).map(x => FORM[x][4])], `${SELBST[p]} ${Z(p === 'it' ? ['hurt __ in the garden', 'washed __', 'looked at __ in the mirror'] : ['hurt __ in the garden', 'looked at __ in the mirror', 'enjoyed __ at the party', 'bought __ a present'])}.`); }],
    ['each other', 1, 'each other heißt „sich gegenseitig“: Tom hilft Mia, und Mia hilft Tom.', 'They help each other.', () => { const n = Z(['Tom and Mia', 'The girls', 'My friends', 'My brothers', 'We', 'The neighbours']); return W(L, ['each other', n === 'We' ? 'ourselves' : 'themselves', n === 'We' ? 'us' : 'them'], `${n} ${Z(['help', 'like', 'know', 'write to', 'visit', 'understand'])} __. (sich gegenseitig)`); }],
  ];

  // ============================================================ Mengen
  const VIEL = ['apples', 'eggs', 'books', 'friends', 'chairs', 'bananas', 'sandwiches', 'tomatoes', 'bottles', 'pens', 'pictures', 'coins'], MENGE = ['water', 'milk', 'bread', 'money', 'homework', 'rice', 'cheese', 'sugar', 'butter', 'time', 'furniture', 'juice'], ESSV = ['apples', 'eggs', 'bananas', 'sandwiches', 'tomatoes', 'bottles'], ESSM = ['water', 'milk', 'bread', 'rice', 'cheese', 'sugar', 'butter', 'juice'];
  const WER = [['We', 'have', 'haven’t'], ['Tom', 'has', 'hasn’t'], ['Mia', 'has', 'hasn’t'], ['I', 'have', 'haven’t'], ['My parents', 'have', 'haven’t'], ['They', 'have', 'haven’t']];
  const JEMAND = reihe(`I can hear __ in the kitchen. (etwas)|something|anything|nothing
    There is __ at the door. (jemand)|somebody|anybody|something
    I can’t see __. It is too dark. (nichts)|anything|something|nothing
    __ was at home, so we left again. (niemand)|Nobody|Anybody|Nothing
    Have you got __ for me? (etwas)|anything|anybody|nothing
    Does __ know the answer? (jemand)|anybody|nobody|anything
    There is __ in the fridge. We must go shopping. (nichts)|nothing|anything|nobody
    I don’t know __ here. (niemanden)|anybody|somebody|nobody
    My glasses must be __ in this room. (irgendwo)|somewhere|anywhere|something
    __ in our class likes ice cream. (jeder)|Everybody|Anything|Everything
    He told me __ about his holiday. (alles)|everything|everybody|anybody
    __ has taken my pen! (jemand)|Somebody|Anybody|Something
    We didn’t buy __ in town. (nichts)|anything|something|nothing
    I have looked __, but I can’t find my key. (überall)|everywhere|somewhere|everything
    __ is ready for the party. (alles)|Everything|Everybody|Anything
    I have got __ for you. Close your eyes! (etwas)|something|anybody|nothing
    __ knows where he is. We are worried. (niemand)|Nobody|Anybody|Nothing
    Did you see __ in the garden? (jemanden)|anybody|nobody|nothing
    Is there __ to drink? (etwas)|anything|nobody|nothing
    __ left a bag on the bus. (jemand)|Somebody|Anybody|Something
    I haven’t told __ about it. (niemandem)|anybody|nobody|somebody
    Let’s go __ nice on Sunday. (irgendwohin)|somewhere|anywhere|something
    __ was wrong with the bike, so I rode home. (nichts)|Nothing|Anything|Nobody
    __ in the team was happy after the match. (jeder)|Everybody|Everything|Anything
    She never says __ in class. (etwas)|anything|nothing|nobody
    I can’t find my phone __. (nirgendwo)|anywhere|nowhere|nothing
    We have packed __ for the trip. (alles)|everything|everybody|anybody
    __ rang the bell, but I didn’t open. (jemand)|Somebody|Something|Anything
    The box is empty. There is __ in it. (nichts)|nothing|anything|nobody
    Does __ want the last piece of cake? (jemand)|anybody|nobody|nothing
    There is __ strange in this soup. (etwas)|something|somebody|nobody
    __ could answer the question, so the teacher helped. (niemand)|Nobody|Anybody|Nothing
    I met __ from my old school. (jemanden)|somebody|something|nothing
    There were people __. (überall)|everywhere|everything|everybody
    Don’t touch __! It is hot. (etwas)|anything|nothing|nobody
    __ is closed on Sundays here. (alles)|Everything|Everybody|Anybody
    Has __ seen my blue jacket? (jemand)|anybody|nobody|anything`);
  const FARBE = ['red', 'blue', 'green', 'big', 'small', 'new', 'white'], PAAR = [['bag', 'bags'], ['bike', 'bikes'], ['jacket', 'jackets'], ['cap', 'caps'], ['book', 'books'], ['shirt', 'shirts']];
  const MG = [
    ['Zählbar oder nicht', 0, 'Kannst du „eins, zwei, drei“ davor sagen? Dann ist das Wort zählbar.', 'one egg, two eggs – aber: milk', () => { const z = halb(); return z ? W('Welches Wort kannst du zählen?', [Z(VIEL), ...mix(MENGE).slice(0, 2)]) : W('Welches Wort kannst du nicht zählen?', [Z(MENGE), ...mix(VIEL).slice(0, 2)]); }],
    ['much oder many', 0, 'many steht bei Dingen, die du zählen kannst, much bei allem anderen.', 'How many eggs? How much milk?', () => { const z = halb(), n = Z(z ? VIEL : MENGE), w = Z(WER); return halb() ? W(L, z ? ['many', 'much', 'lot'] : ['much', 'many', 'lot'], `How __ ${n} ${w[0] === 'Tom' || w[0] === 'Mia' ? 'does' : 'do'} ${/^I$/.test(w[0]) ? w[0] : w[0][0].toLowerCase() + w[0].slice(1)} need?`.replace('tom', 'Tom').replace('mia', 'Mia')) : W(L, z ? ['many', 'much', 'lot'] : ['much', 'many', 'lot'], `${w[0]} ${w[2]} got __ ${n}.`); }],
    ['a lot of', 0, 'a lot of passt immer, egal ob du es zählen kannst oder nicht. Es steht meistens in Aussagen.', 'a lot of eggs, a lot of milk', () => { const z = halb(), n = Z(z ? VIEL : MENGE), w = Z(WER); return W(L, ['a lot of', 'a lot', z ? 'much' : 'many'], `${w[0]} ${w[1]} got __ ${n}.`); }],
    ['some oder any', 0, 'some steht in Aussagen, any in Verneinungen und in den meisten Fragen.', 'We have got some milk. We haven’t got any eggs.', () => { const z = halb(), n = Z(z ? VIEL : MENGE), w = Z(WER), q = R(1, 3); return q === 1 ? W(L, ['some', 'any', 'a'], `${w[0]} ${w[1]} got __ ${n}.`) : q === 2 ? W(L, ['any', 'some', 'no'], `${w[0]} ${w[2]} got __ ${n}.`) : W(L, ['any', 'a', z ? 'much' : 'many'], `Have you got __ ${n}?`); }],
    ['some beim Anbieten', 1, 'Bietest du etwas an oder bittest du höflich um etwas, steht auch in der Frage some.', 'Would you like some tea?', () => { const z = halb(), n = Z(z ? ESSV : ESSM); return W(L, ['some', 'a', z ? 'much' : 'many'], Z([`Would you like __ ${n}?`, `Can I have __ ${n}, please?`, `Could you give me __ ${n}, please?`])); }],
    ['a little oder a few', 0, 'a few heißt „ein paar“ und steht bei zählbaren Dingen. a little heißt „ein bisschen“ und steht bei allem anderen.', 'a few eggs, a little milk', () => { const z = halb(), n = Z(z ? VIEL : MENGE), w = Z(WER); return W(L, z ? ['a few', 'a little', 'much'] : ['a little', 'a few', 'many'], `${w[0]} ${w[1]} only got __ ${n}.`); }],
    ['somebody, anything, nothing', 0, 'some- steht in Aussagen, any- in Verneinungen und Fragen, no- heißt „nicht“ oder „kein“.', 'There is somebody at the door. I can’t see anything.', aus(JEMAND, WORT)],
    ['one und ones', 0, 'Willst du ein Nomen nicht wiederholen, nimmst du one (eins) oder ones (mehrere).', 'Which bag? – The red one.', () => { const [e, m] = Z(PAAR), z = halb(), [a, b] = mix(FARBE); return W(L, z ? ['ones', 'one', 'once'] : ['one', 'ones', 'once'], Z([`Which ${z ? m : e} do you like? – The ${a} __.`, `I don’t like the ${a} ${z ? m : e}. I want the ${b} __.`])); }],
  ];

  // ============================================================ Vergleichen
  const ER = reihe(`A bus is __ than a car. (big)|bigger|biger|more big
    My grandma is __ than my mum. (old)|older|more old|oldest
    July is __ than April. (hot)|hotter|hoter|more hot
    This test was __ than the last one. (easy)|easier|easyer|more easy
    A plane is __ than a train. (fast)|faster|more fast|fastest
    The river is __ than the road. (long)|longer|more long|longest
    Ben is __ than his brother. (funny)|funnier|funnyer|more funny
    The red bag is __ than the blue one. (cheap)|cheaper|more cheap|cheapest
    Our new house is __ than the old one. (nice)|nicer|niceer|more nice
    My bag is __ than yours. (heavy)|heavier|heavyer|more heavy
    An elephant is __ than a horse. (strong)|stronger|more strong|strongest
    Today I am __ than yesterday. (happy)|happier|happyer|more happy
    This is the __ house in our street. (old)|oldest|most old|older
    Mia is the __ girl in our team. (tall)|tallest|most tall|taller
    That was the __ day of the year. (hot)|hottest|hotest|hotter
    Tom is the __ boy in my class. (funny)|funniest|funnyest|funnier
    It is the __ city in Germany. (big)|biggest|bigest|bigger
    This is the __ way to the station. (easy)|easiest|easyest|easier
    My room is __ than my sister’s room. (small)|smaller|more small|smallest
    A lake is __ than a pool. (deep)|deeper|more deep|deepest
    Winter is __ than autumn. (cold)|colder|more cold|coldest
    Lucy is __ than her cousin. (young)|younger|more young|youngest
    This box is __ than that one. (light)|lighter|more light|lightest
    The library is __ than the sports hall. (quiet)|quieter|more quiet|quietest
    The soup is __ than the tea. (hot)|hotter|hoter|more hot
    Our dog is __ than yours. (big)|bigger|biger|more big
    The kitchen is __ than my room. (tidy)|tidier|tidyer|more tidy
    These apples are __ than those. (sweet)|sweeter|more sweet|sweetest
    My hair is __ than yours. (short)|shorter|more short|shortest
    It is the __ shop in town. (cheap)|cheapest|most cheap|cheaper
    Ben is the __ runner in our school. (fast)|fastest|most fast|faster
    This is the __ room in the house. (small)|smallest|most small|smaller
    January was the __ month. (cold)|coldest|most cold|colder
    That was the __ joke of the evening. (funny)|funniest|funnyest|funnier
    It is the __ bridge in the country. (long)|longest|most long|longer
    She is the __ of three children. (young)|youngest|most young|younger
    Who has got the __ bag? (heavy)|heaviest|heavyest|heavier
    This is the __ lake in Europe. (deep)|deepest|most deep|deeper
    Saturday was the __ day of the week. (sunny)|sunniest|sunnyest|sunnier
    The elephant is the __ animal in the zoo. (big)|biggest|bigest|bigger`);
  const MORE = reihe(`The film was __ than the book. (interesting)|more interesting|interestinger|most interesting
    Football is __ than tennis here. (popular)|more popular|popularer|most popular
    This phone is __ than mine. (expensive)|more expensive|expensiver|most expensive
    Maths is __ than art for me. (difficult)|more difficult|difficulter|most difficult
    The blue dress is __ than the green one. (beautiful)|more beautiful|beautifuller|most beautiful
    Climbing is __ than walking. (dangerous)|more dangerous|dangerouser|most dangerous
    The second match was __ than the first. (exciting)|more exciting|excitinger|most exciting
    The chair is __ than the sofa. (comfortable)|more comfortable|comfortabler|most comfortable
    This is the __ car in the shop. (expensive)|most expensive|expensivest|more expensive
    She is the __ singer in the world. (famous)|most famous|famousest|more famous
    It was the __ day of my life. (exciting)|most exciting|excitingest|more exciting
    That is the __ animal in Africa. (dangerous)|most dangerous|dangerousest|more dangerous
    Health is the __ thing in life. (important)|most important|importantest|more important
    This is the __ lesson of the week. (boring)|most boring|boringest|more boring
    My homework is __ than yours. (difficult)|more difficult|difficulter|most difficult
    Breakfast is __ than a snack. (important)|more important|importanter|most important
    The city centre is __ than our village. (interesting)|more interesting|interestinger|most interesting
    This story is __ than the last one. (boring)|more boring|boringer|most boring
    A taxi is __ than the bus. (expensive)|more expensive|expensiver|most expensive
    Be __ than last time! (careful)|more careful|carefuller|most careful
    New tablets are __ than old ones. (modern)|more modern|moderner|most modern
    The train is __ than the bus. (comfortable)|more comfortable|comfortabler|most comfortable
    She is __ than her brother. (successful)|more successful|successfuller|most successful
    This song is __ than the old one. (popular)|more popular|popularer|most popular
    My old boots are __ than my new shoes. (comfortable)|more comfortable|comfortabler|most comfortable
    This is the __ place in the city. (beautiful)|most beautiful|beautifullest|more beautiful
    It is the __ game at the moment. (popular)|most popular|popularest|more popular
    That was the __ question in the test. (difficult)|most difficult|difficultest|more difficult
    Our teacher told us the __ story. (interesting)|most interesting|interestingest|more interesting
    This is the __ sofa in the shop. (comfortable)|most comfortable|comfortablest|more comfortable
    It was the __ moment of the match. (exciting)|most exciting|excitingest|more exciting
    He is the __ boy I know. (careful)|most careful|carefullest|more careful
    This is the __ bridge in London. (famous)|most famous|famousest|more famous
    She wore the __ dress at the party. (beautiful)|most beautiful|beautifullest|more beautiful
    The blue jacket is the __ one. (expensive)|most expensive|expensivest|more expensive
    It was the __ holiday of my life. (relaxing)|most relaxing|relaxingest|more relaxing
    Your family is the __ thing you have. (important)|most important|importantest|more important
    It is the __ road in the country. (dangerous)|most dangerous|dangerousest|more dangerous`);
  const GUT = reihe(`My new phone is __ than the old one. (good)|better|gooder|best
    Mia is the __ player in our team. (good)|best|goodest|better
    The weather is __ than yesterday. (bad)|worse|badder|worst
    That was the __ film I have ever seen. (bad)|worst|baddest|worse
    Tom has got __ money than Ben. (much)|more|mucher|most
    Who has got the __ books? (many)|most|maniest|more
    I have got __ time than you. (little)|less|littler|least
    The station is __ than the school. (far)|further|farer|furthest
    Your English is __ than mine. (good)|better|more good|best
    This soup tastes __ than the last one. (bad)|worse|more bad|worst
    Saturday is the __ day of the week. (good)|best|most good|better
    My cold is getting __. I must see a doctor. (bad)|worse|bader|worst
    There are __ people here than last year. (many)|more|manyer|most
    This is the __ restaurant in town. We always eat here. (good)|best|goodest|better
    The food here is __ than at home. (good)|better|gooder|best
    Ben is a __ swimmer than I am. (good)|better|gooder|best
    Lucy has got the __ marks in our class. (good)|best|goodest|better
    My headache is __ than this morning. (bad)|worse|badder|worst
    It was the __ storm for years. (bad)|worst|baddest|worse
    We need __ milk. This is not enough. (much)|more|mucher|most
    You eat __ vegetables than I do. (many)|more|manyer|most
    Mia has got the __ friends of all. (many)|most|maniest|more
    Tom drinks __ water than his brother. He should drink more. (little)|less|littler|least
    Who has got the __ money of all? He can’t pay. (little)|least|littlest|less
    The beach is __ than the park. (far)|further|farer|furthest
    Which planet is the __ from the sun? (far)|furthest|farest|further
    My new bike is __ than my old one. (good)|better|more good|best
    This is the __ pizza in the whole town! (good)|best|most good|better
    His cold is __ than mine. He must stay in bed. (bad)|worse|more bad|worst
    That was my __ day at school. Everything went wrong. (bad)|worst|most bad|worse
    There is __ snow in January than in May. (much)|more|mucher|most
    Most people in the survey have __ time than before. They are stressed. (little)|less|littler|least
    The second half was __ than the first. We scored three goals! (good)|better|gooder|best
    The blue team scored the __ goals and won the cup. (many)|most|maniest|more
    It is always __ to ask than to guess. (good)|better|gooder|best
    The service was bad, but the food was even __. (bad)|worse|badder|worst`);
  const ADJ = [['tall', 'taller'], ['old', 'older'], ['fast', 'faster'], ['strong', 'stronger'], ['funny', 'funnier'], ['young', 'younger'], ['famous', 'more famous'], ['careful', 'more careful'], ['friendly', 'friendlier'], ['popular', 'more popular']], NAM = ['Tom', 'Mia', 'Ben', 'Lucy', 'my brother', 'my sister', 'our teacher', 'my cousin'];
  const ADV = reihe(`She sings __.|beautifully|beautiful|more beautiful
    It is a __ song.|beautiful|beautifully|beauty
    Please drive __. The road is wet.|carefully|careful|care
    My uncle is a __ driver.|careful|carefully|care
    Tom speaks English very __.|well|good|goodly
    Mia is a __ student.|good|well|goodly
    The bus is very __ today.|slow|slowly|slowness
    The old man walks __.|slowly|slow|slowness
    Be __! The baby is sleeping.|quiet|quietly|quieten
    He closed the door __.|quietly|quiet|quieten
    Our team played __ and lost.|badly|bad|worst
    That was a __ idea.|bad|badly|worse
    She answered all the questions __.|correctly|correct|correction
    Your answer is __.|correct|correctly|correction
    The soup smells __.|good|goodly|goodness
    The children are laughing __.|loudly|loud|loudness
    The music is too __.|loud|loudly|loudness
    He looks __. What is wrong?|sad|sadly|sadness
    My sister can dance __.|perfectly|perfect|perfection
    This is a __ place for a picnic.|perfect|perfectly|perfection
    He answered the question __.|politely|polite|politeness
    The new waiter is very __.|polite|politely|politeness
    Please speak __. The baby is asleep.|quietly|quiet|quieten
    The street is __ at night.|quiet|quietly|quieten
    Mia looked __ at her present.|happily|happy|happiness
    My grandpa is a __ man.|happy|happily|happiness
    She shouted __ at the dog.|angrily|angry|anger
    Our neighbour was very __.|angry|angrily|anger
    Ben learns new words very __.|quickly|quick|quickness
    That was a __ answer.|quick|quickly|quickness
    I can find the station __.|easily|easy|ease
    This task is __.|easy|easily|ease
    The boy ran __ across the road.|dangerously|dangerous|danger
    This road is very __.|dangerous|dangerously|danger
    My brother cooks very __.|well|good|goodly
    This cake tastes __.|good|goodly|goodness
    Lucy drew the picture __.|beautifully|beautiful|beauty
    The lamp is too __.|bright|brightly|brightness
    Dad waited __ for two hours.|patiently|patient|patience
    A nurse must be __.|patient|patiently|patience`);
  const LY = reihe(`The dog can run very __. (quick)|quickly
    She smiled __. (happy)|happily
    We found the house __. (easy)|easily
    He talked __ to his son. (angry)|angrily
    Mia can swim very __. (good)|well
    My dad works very __. (hard)|hard
    The car drove too __. (fast)|fast
    Read the text __. (careful)|carefully
    The cat moved __. (quiet)|quietly
    They waited __ for the bus. (nervous)|nervously
    The team played __. (bad)|badly
    Speak __, please. (slow)|slowly
    He opened the letter __. (nervous)|nervously
    The fire was burning __. (bright)|brightly
    He answered __. (polite)|politely
    The baby slept __. (peaceful)|peacefully
    I can __ see the mountains. (clear)|clearly
    She opened the door __. (slow)|slowly
    They shouted __. (loud)|loudly
    Lucy sings __. (beautiful)|beautifully
    He waited __ for the doctor. (patient)|patiently
    We ran home __. (quick)|quickly
    The boys laughed __. (happy)|happily
    Ben plays the guitar very __. (good)|well
    It rained __ all day. (heavy)|heavily
    She looked at him __. (sad)|sadly
    Please write your name __. (clear)|clearly
    The dog barked __. (angry)|angrily
    He did all the tasks __. (correct)|correctly
    I __ forgot my keys. (complete)|completely
    They helped us __. (brave)|bravely
    The old bus drives too __. (slow)|slowly
    Mia solved the problem __. (easy)|easily
    He ran very __ and won the race. (fast)|fast
    My sister studied __ for the test. (hard)|hard
    Cut the paper __. (careful)|carefully
    We talked __ in the library. (quiet)|quietly
    The story ended __. (happy)|happily`);
  const kl = s => s[0].toUpperCase() + s.slice(1);
  const SV = [
    ['‑er und ‑est', 0, 'Kurze Adjektive bekommen ‑er und ‑est. Achte auf die Schreibung: big – bigger, easy – easier.', 'old, older, the oldest', aus(ER, 'Welche Form ist richtig?')],
    ['Formen schreiben', 1, 'than im Satz: ‑er. the davor: ‑est.', 'older than, the oldest', tipp(ER, 'Schreibe das Adjektiv in der richtigen Form.')],
    ['more und most', 0, 'Lange Adjektive bleiben gleich. Davor steht more oder most.', 'interesting, more interesting, the most interesting', aus(MORE, 'Welche Form ist richtig?')],
    ['good, better, best', 0, 'Wenige Adjektive haben eigene Formen. Diese musst du auswendig lernen.', 'good – better – best, bad – worse – worst', aus(GUT, 'Welche Form ist richtig?')],
    ['than oder as', 0, 'Bei einem Unterschied steht than. Ist es gleich, steht as … as.', 'Tom is taller than Mia. Ben is as tall as Tom.', () => { const [a, c] = Z(ADJ), [x, y] = mix(NAM); return halb() ? W(L, ['than', 'as', 'then'], `${kl(x)} is ${c} __ ${y}.`) : W(L, ['as', 'than', 'like'], `${kl(x)} is as ${a} __ ${y}.`); }],
    ['Vergleichen', 1, 'Schau zuerst, was größer oder kleiner ist. Suche dann den passenden Satz.', 'Tom: 1.60 m, Mia: 1.50 m → Tom is taller than Mia.', () => { const [x, y] = mix(['Tom', 'Mia', 'Ben', 'Lucy', 'Sam', 'Emma']), [a, b] = mix(['tall|taller|m', 'old|older|years']), [g, c, e] = a.split('|'), w = e === 'm' ? () => R(140, 185) : () => R(10, 17), f = v => e === 'm' ? `${(v / 100).toFixed(2)} m` : `${v} ${e}`, q = w(); let p = halb(.3) ? q : w(); const s = { gr: `${x} is ${c} than ${y}.`, kl: `${y} is ${c} than ${x}.`, gl: `${x} is as ${g} as ${y}.` }, r = q > p ? 'gr' : q < p ? 'kl' : 'gl'; return W('Welcher Satz ist richtig?', [s[r], ...['gr', 'kl', 'gl'].filter(z => z !== r).map(z => s[z])], `${x}: ${f(q)}. ${y}: ${f(p)}.`); }],
    ['Adjektiv oder Adverb', 0, 'Wie ist jemand oder etwas? Adjektiv. Wie tut jemand etwas? Adverb, meistens mit ‑ly.', 'a slow bus, he walks slowly', aus(ADV)],
    ['Adverbien schreiben', 1, 'Meistens hängst du ‑ly an. Besonders: good – well, fast – fast, hard – hard.', 'quick – quickly, happy – happily', tipp(LY, 'Schreibe das Adverb.')],
  ];

  // ============================================================ Präpositionen
  const ORTE = reihe(`There is a picture __ the wall.|on|in|at
    Mum is cooking __ the kitchen.|in|on|at
    We are waiting __ the bus stop.|at|in|on
    My cousin lives __ Berlin.|in|at|on
    Your keys are __ the table.|on|in|at
    Tom isn’t here. He is __ home.|at|in|on
    There are two people __ the car.|in|on|at
    We live __ the second floor.|on|in|at
    Somebody is __ the door. Can you open it?|at|in|on
    The milk is __ the fridge.|in|on|at
    The cat is sleeping __ the sofa.|on|at|to
    They are swimming __ the lake.|in|on|at
    There is a spider __ the ceiling.|on|in|at
    I have got a pen __ my school bag.|in|on|at
    Dad isn’t here. He is __ work.|at|in|on
    There is a lot of milk __ the bottle.|in|on|at
    Your jacket is __ the chair.|on|in|at
    She is sitting __ the sofa.|on|at|to
    Ben is __ his room.|in|on|at
    I saw Lucy __ the party.|at|on|in
    There is a clock __ the wall.|on|in|at
    The children are playing __ the garden.|in|on|at
    Write your name __ the board.|on|in|at
    There are ten eggs __ the box.|in|on|at
    My aunt lives __ Spain.|in|on|at
    There is a big map __ the wall of our classroom.|on|in|at
    Turn left __ the traffic lights.|at|in|on
    What have you got __ your hand?|in|on|at
    There is a stain __ your shirt.|on|in|at
    The dog is swimming __ the river.|in|on|at
    There were two birds __ the roof.|on|in|at
    Is there any soup __ the pot?|in|on|at
    Who is __ the front door?|at|in|on
    The answer is __ page ten.|on|in|at
    There is somebody __ the bathroom.|in|on|at
    I found this photo __ the internet.|on|in|at
    We stayed __ home all weekend.|at|in|on
    The plates are __ the cupboard.|in|on|at`);
  const WEG = reihe(`Go __ the bridge. (über)|across|through|into
    The train goes __ the tunnel. (durch)|through|across|past
    Walk __ the church and turn left. (vorbei an)|past|into|through
    She ran __ the stairs to her room. (hinauf)|up|down|past
    He fell __ the water. (hinein)|into|out of|past
    The dog jumped __ the car. (heraus)|out of|into|up
    We walked __ the river for an hour. (entlang)|along|across|into
    Be careful when you go __ the street. (über)|across|into|up
    The ball rolled __ the hill. (hinunter)|down|up|through
    Go __ the shop. The cheese is on the left. (hinein)|into|out of|across
    We cycled __ the forest. (durch)|through|past|down
    The bus drove __ our house. (vorbei an)|past|through|into
    Walk __ this street to the park. (entlang)|along|into|up
    The cat climbed __ the tree. (hinauf)|up|down|past
    The cat ran __ the house and hid. (hinein)|into|out of|past
    Mia came __ the shop with two bags. (heraus)|out of|into|up
    The boat went __ the lake. (über)|across|up|into
    Climb __ the ladder and get the ball. (hinauf)|up|down|through
    We rode our bikes __ the hill very fast. (hinunter)|down|up|into
    Drive __ the school and then stop. (vorbei an)|past|through|into
    The bird flew __ the open window. (durch)|through|past|along
    Let’s walk __ the beach. (entlang)|along|into|up
    He put the letter __ the box. (hinein)|into|out of|across
    Take the milk __ the fridge, please. (heraus)|out of|into|past
    The dog swam __ the river. (über)|across|up|into
    The path goes __ a dark forest. (durch)|through|past|up
    She walked __ me and didn’t say hello. (vorbei an)|past|into|through
    He carried the bags __ to the third floor. (hinauf)|up|down|into
    The water runs __ the window. (hinunter)|down|up|into
    Everybody jumped __ the pool. (hinein)|into|out of|past
    We drove __ the coast all day. (entlang)|along|into|through
    The mouse ran __ its hole. (heraus)|out of|into|up
    Look left and right before you walk __ the road. (über)|across|into|up
    Go __ the gate and you will see the house. (durch)|through|along|down
    Run __ the field to the big tree. (über)|across|into|up
    Walk __ the cinema. The café is on the right. (vorbei an)|past|through|into
    The children slid __ the snowy hill. (hinunter)|down|up|through
    Follow me __ the corridor to room ten. (entlang)|along|into|up`);
  const AT = ['six o’clock', 'half past ten', 'midnight', 'night', 'eight o’clock', 'lunchtime'], ON = ['Monday', 'my birthday', 'Saturday morning', '3 May', 'Sundays', 'the first day'], IN = ['May', 'summer', '2024', 'the morning', 'the evening', 'winter'];
  const VORNACH = reihe(`I brush my teeth __ breakfast. (nach)|after|before|until
    Wash your hands __ dinner. (vor)|before|after|since
    The shop is open __ eight o’clock in the evening. (bis)|until|since|before
    We have school __ eight to one. (von)|from|since|after
    I can’t talk now. Call me __ school. (nach)|after|before|during
    My phone was off __ the film. (während)|during|until|before
    Wait here __ I come back. (bis)|until|after|during
    Lock the door __ you go to bed. (bevor)|before|after|until
    We went home __ the match was over. (nachdem)|after|before|until
    Don’t eat anything __ the test. (vor)|before|until|since
    It rained __ our holiday. (während)|during|until|from
    The museum is closed __ Monday to Wednesday. (von)|from|until|during
    He stayed in bed __ noon. (bis)|until|during|after
    She called me __ her holiday in Spain. (nach)|after|from|since
    I do my homework __ lunch. (nach)|after|before|until
    We must get home __ it gets dark. (bevor)|before|after|until
    The pool is open __ six o’clock. (bis)|until|since|from
    He works __ Monday to Friday. (von)|from|since|until
    Don’t eat __ the lesson. (während)|during|until|after
    __ you leave, turn off the lights. (bevor)|Before|After|Until
    Stay on the bus __ the last stop. (bis)|until|after|from
    __ the film we went for a pizza. (nach)|After|Before|During
    I always warm up __ the match. (vor)|before|after|until
    My grandma fell asleep __ the concert. (während)|during|until|before
    We were on holiday __ 3 to 17 July. (von)|from|until|during
    Keep the card __ you get your money back. (bis)|until|after|during
    Put the milk in the fridge __ you come home. (nachdem)|after|before|until
    Look at the map __ you start. (bevor)|before|after|until
    It was very quiet __ the test. (während)|during|until|from
    I didn’t sleep __ midnight. (bis)|until|after|from
    We had ice cream __ dinner. (nach)|after|before|until
    Call the doctor __ you take the medicine. (bevor)|before|after|during
    She lived in Rome __ 2018 to 2021. (von)|from|since|until
    Many birds fly south __ the winter. (vor)|before|after|during
    I was tired __ the long trip. (nach)|after|before|until
    The phone rang __ the night. (während)|during|until|from`);
  const FEST = reihe(`I go to school __ bus.|by|with|on
    Ben is good __ maths.|at|in|for
    We often listen __ music.|to|at|for
    Look __ this picture!|at|on|to
    I am looking __ my glasses. I can’t find them.|for|at|to
    Lucy is afraid __ spiders.|of|from|before
    Are you interested __ sport?|in|on|for
    Wait __ me, please!|for|on|at
    My parents are proud __ me.|of|on|at
    This present is __ my aunt in London.|from|of|by
    She always thinks __ her family.|of|on|at
    I walk. I go to school __ foot.|on|by|to
    Everybody laughed __ my joke.|at|over|from
    Can I talk __ you for a minute?|to|at|by
    The book was written __ a famous author.|by|from|of
    What are you talking __?|about|of|at
    I am tired __ waiting.|of|at|for
    He is very good __ cooking.|at|in|for
    We are looking forward __ the trip.|to|at|on
    Thank you __ your help.|for|of|about
    She is married __ a doctor.|to|with|by
    I agree __ you.|with|to|by
    The film is __ two brothers.|about|over|at
    Don’t be angry __ me!|with|by|from
    My sister is bad __ sport.|at|on|by
    That depends __ the weather.|on|of|from
    I am sorry __ the noise.|about|of|at
    We went to Paris __ plane.|by|with|on
    What is wrong __ your bike?|with|by|at
    He is famous __ his songs.|for|by|of
    Who does this bag belong __?|to|at|by
    Can you help me __ my homework?|with|by|at
    I am scared __ big dogs.|of|from|for
    She is dreaming __ a holiday by the sea.|of|from|at
    Let’s ask __ the price.|for|after|to
    Take care __ your little brother.|of|on|at
    What is this __ English?|in|on|at
    I saw it __ TV.|on|in|at
    The bottle is full __ water.|of|from|by`);
  const PP = [
    ['in, on, under, next to', 0, 'in: in etwas drin, on: auf etwas drauf, under: unter, next to: neben', 'The ball is in the box.', bildfrage(['in', 'on', 'next to', 'under'], 'Where is the ball?', n => `${n} the ${n === 'under' ? 'table' : 'box'}`)],
    ['Alle Orte', 1, 'behind: hinter, in front of: vor, between: zwischen', 'The ball is behind the box.', bildfrage(['in', 'on', 'next to', 'behind', 'in front of', 'between'], 'Where is the ball?', n => n === 'between' ? 'between the boxes' : `${n} the box`)],
    ['in, on oder at', 1, 'in: in einem Raum oder einer Stadt, on: auf einer Fläche, at: an einem Punkt', 'in the kitchen, on the wall, at the bus stop', aus(ORTE)],
    ['Wege im Bild', 0, 'Diese Wörter zeigen eine Bewegung: into, out of, through, across, past, up, down', 'He goes into the house.', bildfrage(['into', 'out of', 'through', 'up', 'down', 'across', 'past'], 'Welche Bewegung siehst du?', n => n)],
    ['Wege beschreiben', 1, 'into: hinein, out of: heraus, through: durch, across: über, past: vorbei an, along: entlang', 'Walk past the church.', aus(WEG)],
    ['at, on oder in bei Zeiten', 0, 'at: Uhrzeit, on: Tag und Datum, in: Monat, Jahreszeit, Jahr und Tageszeit', 'at six, on Monday, in May', () => { const a = R(0, 2), z = Z([AT, ON, IN][a]), xs = ['at', 'on', 'in']; return W(L, [xs[a], ...xs.filter((_, i) => i !== a)], `${Z(/^(night|Sundays|summer|winter|the |May|lunch)/.test(z) ? ['I often read', 'We play football', 'We visit Grandma'] : /2024/.test(z) ? ['We moved here', 'My sister was born', 'They built this house'] : ['The party starts', 'We meet our friends', 'The film starts'])} __ ${z}.`); }],
    ['before, after, until', 0, 'before: vor, after: nach, until: bis, from … to: von … bis, during: während', 'after school, until eight', aus(VORNACH)],
    ['Feste Verbindungen', 0, 'Zu manchen Wörtern gehört immer dieselbe Präposition. Lerne beides zusammen.', 'listen to, good at, afraid of', aus(FEST)],
  ];

  global.BT_ORT = ort;
  Object.assign(global.BT_THEMEN, { na: bau('na', 'Nomen und Artikel', ['Nomen und', 'Artikel'], NA), pn: bau('pn', 'Pronomen', ['Pronomen', ''], PN), mg: bau('mg', 'Mengen', ['Mengen', ''], MG), sv: bau('sv', 'Vergleichen', ['Vergleichen', ''], SV), pp: bau('pp', 'Präpositionen', ['Präpositionen', ''], PP) });
})(typeof window !== 'undefined' ? window : globalThis);
