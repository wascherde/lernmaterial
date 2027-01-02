/* Lernparcours – Englisch, Gespräche: Kennenlernen (ke), Einkaufen und bestellen (ek), Nach dem Weg fragen (wb), Telefon, Arzt, Notruf (tf), Verabreden (vb).
 * Schreiben: E-Mail und Brief (em), Bild beschreiben (bb), Bericht (be), Bewerbung (bg), Meinung (mk), Zusammenfassung (zu).
 * Umfang nach Orange Line 1 bis 6, den hessischen Lehrplänen und den Niveaustufen Englisch. Alle Sätze neu geschrieben. Aufbau und Bausteine wie in themen_englisch.js. Prüfen: pruefe_sprache.js
 */
(function (global) {
  'use strict';
  const { Z, halb, mix, topf, W, O, gr, R, bau } = global.BT_ENGLISCH;
  const ANT = 'Welche Antwort passt?', SAGST = 'Was sagst du auf Englisch?', UEB = 'Welche Übersetzung ist richtig?', GES = 'Ordne das Gespräch. Der Anfang steht oben.', ORD = 'Ordne den Text. Der Anfang steht oben.', L = 'Was passt in die Lücke?';
  const zeilen = z => z.split('\n').map(x => x.trim().split('|')), reihe = z => topf(zeilen(z));
  const aus = (liste, auf = ANT) => () => { const [t, ...xs] = liste(); return W(auf, xs, t); }, ohne = (x, xs) => mix(xs.filter(y => y !== x)).slice(0, 2);
  // Übersetzen in beide Richtungen: Die falschen deutschen Sätze kommen aus anderen Zeilen
  const beide = (liste, auf, rueck = 'Was bedeutet der Satz auf Deutsch?') => { const A = []; let n = 0; return () => { const x = liste(); if (A.length < 400) A.push(x); if (++n % 2 || new Set(A.map(a => a[0])).size < 4) return W(auf, x.slice(1), x[0]); const f = mix([...new Set(A.map(a => a[0]))].filter(t => t !== x[0])).slice(0, 2); return W(rueck, [x[0], ...f], x[1]); }; };
  // Gespräch oder Text aus Vorlagen: {0}, {1} werden aus den Listen gefüllt, gleiche Nummer bleibt gleich
  const ordne = (auf, vorlagen) => () => { const [xs, ...listen] = Z(vorlagen), w = listen.map(l => Z(l)); return O(auf, xs.map(x => x.replace(/\{(\d)\}/g, (_, i) => w[i]))); };
  const NAMEN = ['Tom', 'Mia', 'Ben', 'Lucy', 'Emma', 'Sam', 'Oscar', 'Ruby'];

  // ============================================================ Kennenlernen
  const HALLO = reihe(`Hi, how are you?|I’m fine, thanks.|I’m eleven.|Yes, I am.
    What’s your name?|My name is Ben.|I’m fine.|He is Ben.
    Nice to meet you.|Nice to meet you, too.|Yes, please.|You’re welcome.
    Good morning!|Good morning!|Good night!|Goodbye!
    See you tomorrow!|See you!|Hello!|Nice to meet you!
    Thank you very much!|You’re welcome.|Yes, please.|I’m sorry.
    This is my friend Lucy.|Hi Lucy, nice to meet you.|Goodbye, Lucy.|Thank you, Lucy.
    How old are you?|I’m twelve.|I’m fine.|It’s half past twelve.
    Have a nice weekend!|Thanks, you too!|Yes, I have.|No, thank you.
    Happy birthday!|Thank you!|You too!|You’re welcome.
    Good night!|Good night, sleep well!|Good morning!|Hello!
    I’m sorry I’m late.|No problem.|Yes, please.|Thank you.
    Would you like some cake?|Yes, please.|Yes, I am.|You’re welcome.
    Excuse me, are you Mrs Hill?|Yes, I am.|Yes, I do.|Yes, please.
    Do you speak English?|Yes, a little.|Yes, I am.|Yes, it is.
    Good luck with your test!|Thanks!|No, thank you.|Same to you, it’s my birthday.
    Goodbye, have a good trip!|Thank you, bye!|Hello, how are you?|Yes, please.
    How was your day?|It was great, thanks.|It is Monday.|I’m from Fulda.
    What does this word mean?|Sorry, I don’t know.|I’m fine, thanks.|Yes, please.
    Is this seat free?|Yes, of course.|Yes, I do.|You’re welcome.
    Merry Christmas!|Thank you, the same to you!|Happy birthday!|No, thanks.
    Can I come in?|Sure, come in.|Yes, I can.|No, I’m not.
    Hello, my name is Tom.|Hi Tom, I’m Mia.|Goodbye, Tom.|You’re welcome.
    Goodbye!|Bye, see you!|Hello!|Good morning!
    Good evening!|Good evening!|Good night!|Sleep well!
    Where do you live?|In a small village.|At eight o’clock.|With my bike.
    Who is that girl?|That’s my cousin.|She is at home.|It’s a girl’s bag.
    Have you got a minute?|Sure, what is it?|Yes, sixty seconds.|No, I’m a minute.
    I don’t feel well.|Oh, I’m sorry to hear that.|Congratulations!|You’re welcome.
    I passed my test!|Well done!|I’m so sorry.|Never mind.
    Do you like our town?|Yes, it’s really nice.|Yes, I am.|Yes, it likes me.
    Can you help me?|Yes, of course.|Yes, I am.|No, it isn’t.
    Welcome to our school!|Thank you.|You’re welcome.|Goodbye.
    Sorry, is this your bag?|Yes, it’s mine. Thanks!|Yes, I’m a bag.|No, it’s yesterday.
    Happy New Year!|Happy New Year to you, too!|Happy birthday!|No, thank you.
    Are you new here?|Yes, this is my first day.|Yes, it’s new.|No, I’m old.
    Would you like something to drink?|Just some water, please.|Yes, I drink was.|I’m sorry to hear that.`);
  const PERSON = [['Where are you from?', x => `I’m from ${x}.`, ['Germany', 'Fulda', 'Spain', 'Hesse']], ['How old are you?', x => `I’m ${x} years old.`, ['eleven', 'twelve', 'thirteen', 'fourteen']], ['When is your birthday?', x => `It’s in ${x}.`, ['May', 'June', 'October', 'March']], ['What’s your hobby?', x => `I like ${x}.`, ['dancing', 'reading', 'swimming', 'cooking']], ['Have you got any pets?', x => `Yes, I have got ${x}.`, ['a dog', 'two cats', 'a rabbit', 'a hamster']], ['How do you get to school?', x => `I go ${x}.`, ['by bus', 'by bike', 'on foot', 'by train']], ['What’s your favourite food?', x => `It’s ${x}.`, ['pizza', 'soup', 'pasta', 'fish']], ['Have you got any brothers or sisters?', x => `Yes, I have got ${x}.`, ['a brother', 'two sisters', 'a little sister', 'an older brother']]];
  const HOEFL = reihe(`Du möchtest jemanden ansprechen.|Excuse me, please.|I’m sorry.|You’re welcome.
    Du hast jemanden gestoßen.|I’m sorry!|Excuse me?|You’re welcome.
    Jemand bedankt sich bei dir.|You’re welcome.|Yes, please.|Excuse me.
    Du hast etwas nicht verstanden.|Sorry, can you say that again, please?|I don’t like that.|You’re welcome.
    Du möchtest noch etwas Saft.|Can I have some more juice, please?|Give me juice!|I want juice now.
    Du lehnst ein Angebot höflich ab.|No, thank you.|No!|I don’t want it.
    Jemand spricht zu schnell.|Could you speak more slowly, please?|You are too fast.|Stop talking.
    Du brauchst Hilfe.|Could you help me, please?|Help me now!|You must help me.
    Du möchtest das Fenster öffnen.|May I open the window?|I open the window now.|Open the window!
    Du kommst zu spät.|Sorry I’m late.|You’re welcome.|Excuse me, please.
    Dir gefällt ein Geschenk.|Thank you, it’s lovely!|Yes, please.|You’re welcome.
    Jemand entschuldigt sich bei dir.|That’s all right.|Yes, please.|Thank you, I am.
    Du verstehst ein Wort nicht.|What does this word mean?|This word is stupid.|What is your name?
    Du möchtest ein Foto von jemandem machen.|May I take a photo of you?|Stand there!|You look at me.
    Du bietest Hilfe an.|Can I help you?|Help me, please.|You need help!
    Du möchtest dich setzen.|Is this seat free?|This is my seat.|Go away, please.
    Ein Freund ist krank.|I hope you feel better soon.|Congratulations!|You’re welcome.
    Eine Freundin hat gewonnen.|Congratulations!|I’m sorry.|Get well soon!
    Du musst gehen.|I’m sorry, I have to go now.|Go home now.|You have to go.
    Du möchtest auf die Toilette.|May I go to the toilet, please?|I go to the toilet.|Where is toilet?
    Du weißt etwas nicht.|I’m sorry, I don’t know.|That is not my problem.|You’re welcome.
    Jemand hat sich verletzt.|Are you all right?|Well done!|You’re welcome.
    Du hast dich verspätet und entschuldigst dich am Telefon.|Sorry, I’m running late.|I run late, OK?|Late is good.
    Du möchtest dir einen Stift leihen.|Could I borrow your pen, please?|Give me your pen!|Your pen is mine.
    Jemand steht im Weg.|Excuse me, can I get past?|Move!|You’re welcome.
    Du hast jemanden falsch angesprochen.|Oh, I’m sorry, I thought you were somebody else.|Who are you?|You are wrong.
    Dir schmeckt das Essen sehr gut.|This is delicious, thank you!|Give me more food!|The food is OK, yes.
    Du möchtest, dass jemand leiser ist.|Could you be a little quieter, please?|Shut up!|You are loud people.
    Du weißt nicht, wie ein Wort geschrieben wird.|How do you spell that, please?|Write it for me!|This word is wrong.
    Du bedankst dich für Hilfe.|Thank you for your help.|That was OK.|You had to help me.
    Jemand fragt, ob er sich setzen darf.|Yes, please sit down.|Yes, I sit.|Sit!
    Du hast etwas kaputt gemacht.|I’m so sorry, I’ll pay for it.|It was old anyway.|That’s not my glass.
    Jemand niest.|Bless you!|Well done!|Cheers to you, goodbye!
    Du wünschst jemandem Glück.|Good luck!|Get lucky now!|You need luck.
    Jemand fährt in den Urlaub.|Have a nice trip!|Get well soon!|Go away now!
    Du hast jemandem nicht zugehört.|Sorry, what did you say?|What?|Say it again, now!
    Du hältst jemandem die Tür auf.|After you.|Go in now!|The door is open, see?`);
  const KE = [
    ['Begrüßen und antworten', 0, 'Auf viele Sätze gibt es eine feste Antwort. Thank you! – You’re welcome.', 'How are you? – I’m fine, thanks.', aus(HALLO)],
    ['Fragen zur Person', 0, 'Lies die Antwort und überlege, wonach gefragt wurde.', 'I’m from Germany. – Where are you from?', () => { const [f, a, xs] = Z(PERSON), x = PERSON.filter(p => p[0] !== f && !(/Have you got/.test(f) && /Have you got/.test(p[0]))); return W('Welche Frage passt zur Antwort?', [f, ...mix(x).slice(0, 2).map(p => p[0])], a(Z(xs))); }],
    ['Höflich sein', 0, 'Mit please, excuse me, sorry und could you klingst du freundlich.', 'Could you help me, please?', aus(HOEFL, SAGST)],
    ['Gespräch ordnen', 1, 'Achte darauf, welche Antwort zu welcher Frage gehört.', 'Hello! – Hi! – What’s your name?', ordne(GES, [[['Hi! What’s your name?', 'I’m {0}. And what’s your name?', 'My name is {1}. Where are you from?', 'I’m from {2}.'], ['Tom', 'Ben', 'Sam'], ['Mia', 'Lucy', 'Ruby'], ['Germany', 'Spain', 'Italy']], [['Hi {0}, how are you?', 'I’m fine, thanks. This is my friend {1}.', 'Nice to meet you, {1}.', 'Nice to meet you, too.'], ['Tom', 'Ben', 'Sam'], ['Mia', 'Lucy', 'Ruby']], [['Excuse me, is this seat free?', 'Yes, of course. Are you new here?', 'Yes, I am. I’m from {0}.', 'Oh, I was there last {1}!'], ['Berlin', 'Rome', 'Vienna'], ['summer', 'year', 'week']]])],
  ];

  // ============================================================ Einkaufen und bestellen
  const LADEN = reihe(`Du suchst einen Pullover.|I’m looking for a jumper.|I look a jumper.|I’m looking at a jumper.
    Du fragst nach dem Preis.|How much is it?|How many is it?|How old is it?
    Du möchtest etwas anprobieren.|Can I try it on, please?|Can I try it, yes?|I put it on now.
    Es ist dir zu klein.|It’s too small.|It’s two small.|It’s to small.
    Du brauchst eine andere Größe.|Have you got it in a bigger size?|Have you got a bigger price?|Do you get bigger?
    Du nimmst es.|I’ll take it.|I’ll give it.|I become it.
    Du möchtest nur schauen.|I’m just looking, thank you.|I just see you.|I only watch, please.
    Es ist dir zu teuer.|It’s too expensive.|It’s too cheap.|It’s too much expensive.
    Du möchtest mit Karte zahlen.|Can I pay by card?|Can I pay a card?|Do you buy my card?
    Du brauchst eine Tüte.|Can I have a bag, please?|Can I become a bag?|Give a bag to me!
    Du fragst nach einer anderen Farbe.|Have you got it in blue?|Are you blue?|Is it a blue?
    Du möchtest etwas umtauschen.|I’d like to change this, please.|I like change.|I’d like to become this.
    Du fragst, wann der Laden schließt.|When do you close?|When are you closing your eyes?|Where do you close?
    Du suchst die Umkleidekabine.|Where are the changing rooms?|Where is my room?|When are the changing rooms?
    Du brauchst den Kassenbon.|Can I have the receipt, please?|Can I have the recipe, please?|Can I have the ticket home?
    Du fragst nach Milch.|Where can I find the milk?|Who can find the milk?|When can I find milk?
    Du möchtest ein Kilo Äpfel.|A kilo of apples, please.|A kilo apples, please.|Kilo from apples, please.
    Es gefällt dir nicht.|I don’t like it.|I’m not like it.|It doesn’t like me.
    Du möchtest noch etwas.|I’d also like some bread, please.|I’m also bread.|I also become bread.
    Das ist alles.|That’s all, thank you.|That’s every, thank you.|It is over now.
    Du fragst nach einem Sonderangebot.|Is this on sale?|Is this for sail?|Is this a salad?
    Die Hose passt gut.|The trousers fit well.|The trousers are fit.|The trousers pass good.`);
  const EINER = 'zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split(' '), ZEHN = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'], wort = n => n < 20 ? EINER[n] : ZEHN[Math.floor(n / 10)] + (n % 10 ? '-' + EINER[n % 10] : ''), preis = (p, c) => `${wort(p)} pound${p === 1 ? '' : 's'}${c ? ' ' + wort(c) : ''}`;
  const ESSEN = reihe(`Are you ready to order?|Yes, I’d like the soup, please.|Yes, I’m fine.|No, I’m not a waiter.
    What would you like to drink?|A glass of water, please.|A salad, please.|With my friends, please.
    Would you like a starter?|No, thanks. Just the main course.|Yes, I started.|No, I’m finished.
    How was your meal?|It was delicious, thank you.|It was ten pounds.|It was at eight.
    Anything else?|No, that’s all, thanks.|Yes, I am.|You’re welcome.
    Would you like ice in your cola?|Yes, please.|Yes, I do cola.|It’s very nice.
    A table for two?|Yes, please. By the window.|No, two tables are blue.|Yes, we are four.
    Can I take your plate?|Yes, thank you.|No, it’s my birthday.|Yes, take a seat.
    How would you like to pay?|In cash, please.|At the table.|It’s very expensive.
    Would you like chips or rice?|Chips, please.|Yes, I would.|No, I’m hungry.
    Can I have the bill, please?|Of course, here you are.|Yes, I’m Bill.|No, it’s delicious.
    Is there any meat in this soup?|No, it’s vegetarian.|Yes, I meet you.|No, it’s too hot.
    What can you recommend?|The fish is very good.|I’m from Hamburg.|Yes, please.
    Would you like some dessert?|Yes, the ice cream, please.|No, it’s a desert.|Yes, a soup to start.
    Have you booked a table?|Yes, the name is Hill.|Yes, I like books.|No, it’s brown.
    Is everything all right?|Yes, thank you. It’s great.|Yes, turn right.|It’s on the right.
    Small or large?|Large, please.|Yes, please.|On the left, please.
    Eat in or take away?|Take away, please.|Yes, I eat.|No, thank you, I can.
    Here is your coffee.|Thank you.|You’re welcome.|Yes, I am.
    I ordered fish, not chicken.|I’m so sorry. I’ll bring you the fish.|Congratulations!|The chicken is nice, goodbye.
    What would you like to eat?|I’d like the pizza, please.|I’m eating yesterday.|At six o’clock, please.
    Do you have any vegetarian dishes?|Yes, the vegetable curry, for example.|Yes, the chicken is new.|No, the dishes are clean.
    Still or sparkling water?|Still, please.|Yes, please.|Water is wet.
    Is the service good here?|Yes, the waiters are friendly.|Yes, I serve tennis.|No, it’s soup.
    Would you like to see the menu?|Yes, please.|Yes, I see you.|No, I’m a man.
    Excuse me, this soup is cold.|I’m sorry. I’ll warm it up for you.|Put on a jacket.|Thank you very much.
    Are you allergic to anything?|Yes, I can’t eat nuts.|Yes, I love nuts.|No, I’m from Leeds.
    Would you like some more bread?|No, thanks. I’m full.|No, thanks. I’m bread.|Yes, I would.
    Where can I wash my hands?|The toilets are over there.|Your hands are here.|With soap and a spoon.
    Who ordered the burger?|That’s for me, thanks.|The burger is hot.|I order you.
    How would you like your egg?|Hard-boiled, please.|From a hen, please.|Egg is good for you.
    Here is the menu.|Thank you. What’s the soup of the day?|No, thank you, I’m the menu.|You’re welcome.
    Do you take cards?|Yes, we do.|No, we play football.|Yes, two cards and a pen.
    Enjoy your meal!|Thank you!|You’re welcome!|Yes, I enjoy.
    Would you like sugar in your tea?|Just one spoon, please.|No, it’s tea.|Yes, I’m sweet.`);
  const KLEID = ['a jacket', 'a T-shirt', 'a jumper', 'a dress', 'a shirt'], MENUE = ['the soup', 'the pizza', 'the fish', 'the salad', 'the burger'], TRINK = ['a cola', 'a water', 'an orange juice', 'a tea'];
  const EK = [
    ['Im Laden', 0, 'Mit I’m looking for … sagst du, was du suchst. Mit How much is it? fragst du nach dem Preis.', 'I’m looking for a jumper. How much is it?', beide(LADEN, SAGST, 'Wann sagst du diesen Satz?')],
    ['Preise verstehen', 0, 'Zuerst kommen die Pfund, dann die Pence: £3.50 = three pounds fifty.', '£3.50 = three pounds fifty', () => { const p = R(1, 39), c = Z([0, 15, 20, 25, 30, 40, 50, 60, 75, 80, 90, 99]), f = p >= 13 && p <= 19 ? (p - 10) * 10 : p % 10 === 0 || p < 3 ? p + 10 : p < 10 ? p + 20 : p - 10, q = c >= 20 && c % 10 === 0 ? c / 10 + 10 : c === 15 ? 50 : c ? c - 5 : 50; return W('Welcher Preis ist das?', [preis(p, c), preis(f, c), preis(p, q)], `£${p}.${String(c).padStart(2, '0')}`); }],
    ['Im Restaurant', 0, 'Mit I’d like … bestellst du höflich. I want … klingt unhöflich.', 'I’d like the soup, please.', aus(ESSEN)],
    ['Gespräche ordnen', 1, 'Im Laden fragt meistens zuerst die Person, die verkauft: Can I help you?', 'Can I help you? – Yes, please.', ordne(GES, [[['Hello, can I help you?', 'Yes, I’m looking for {0}.', 'What size are you?', '{1}, please.', 'Here you are. You can try it on over there.'], KLEID, ['Small', 'Medium', 'Large']], [['Are you ready to order?', 'Yes, I’d like {0}, please.', 'And what would you like to drink?', 'Just {1}, please.'], MENUE, TRINK], [['Can I have the bill, please?', 'Of course. That’s {0} pounds.', 'Here you are. Keep the change.', 'Thank you very much. Goodbye!'], ['twelve', 'twenty', 'fifteen', 'thirty']]])],
  ];

  // ============================================================ Nach dem Weg fragen
  const RICHT = reihe(`Biegen Sie links ab.|Turn left.|Turn right.|Go left back.
    Biegen Sie rechts ab.|Turn right.|Turn left.|Be right.
    Gehen Sie geradeaus.|Go straight on.|Go street on.|Go back.
    Nehmen Sie die erste Straße links.|Take the first street on the left.|Take the first street on the right.|Take one left street.
    Nehmen Sie die zweite Straße rechts.|Take the second street on the right.|Take the second street on the left.|Take two streets right.
    Gehen Sie über die Brücke.|Go across the bridge.|Go under the bridge.|Go over there.
    Gehen Sie an der Kirche vorbei.|Go past the church.|Go into the church.|Go through the church.
    Es ist auf der linken Seite.|It’s on the left.|It’s on the right.|It has left.
    Es ist auf der rechten Seite.|It’s on the right.|It’s on the left.|It’s right.
    Es ist gegenüber der Bank.|It’s opposite the bank.|It’s next to the bank.|It’s behind the bank.
    Es ist neben der Post.|It’s next to the post office.|It’s opposite the post office.|It’s in the post office.
    Biegen Sie an der Ampel ab.|Turn at the traffic lights.|Turn off the lights.|Stop at the lamp.
    Gehen Sie bis zur Kreuzung.|Go to the crossroads.|Cross the roads.|Go to the corner shop.
    Es ist an der Ecke.|It’s on the corner.|It’s in the corner shop.|It’s round.
    Gehen Sie durch den Park.|Go through the park.|Go past the park.|Go to the car park.
    Es ist nicht weit.|It’s not far.|It’s very far.|It’s not for you.
    Es sind fünf Minuten zu Fuß.|It’s a five-minute walk.|It’s five feet.|It walks five minutes.
    Steigen Sie am Bahnhof aus.|Get off at the station.|Get on at the station.|Go out of the station.
    Nehmen Sie den Bus Nummer 5.|Take the number 5 bus.|Drive the bus 5 times.|Wait five buses.
    Gehen Sie die Straße entlang.|Go along the street.|Go across the street.|Go a long street.`);
  // Stadtplan: unten stehst du, zwei Querstraßen, vier Orte und einer am Ende
  const ORTE = ['bank', 'school', 'cinema', 'park', 'museum', 'station', 'church', 'library', 'zoo', 'hotel'], LAGE = ['Take the first left.', 'Take the first right.', 'Take the second left.', 'Take the second right.', 'Go straight on to the end.'];
  const plan = o => { const S = '#C9CDD6', h = (x, y, n) => `<rect x="${x}" y="${y}" width="82" height="30" rx="8" style="fill:#fff;stroke:var(--ink)" stroke-width="2"/><text x="${x + 41}" y="${y + 20}" text-anchor="middle" style="fill:var(--ink);stroke:none" font-size="15" font-weight="700">${n}</text>`; return `<svg viewBox="0 0 280 214" class="ort" role="img" aria-label="Stadtplan" fill="none"><path d="M140 196V46M50 146H230M50 92H230" style="stroke:${S}" stroke-width="20" stroke-linecap="round"/><path d="M140 190V60" stroke="#fff" stroke-width="2.4" stroke-dasharray="8 8"/>${h(4, 131, o[0])}${h(194, 131, o[1])}${h(4, 77, o[2])}${h(194, 77, o[3])}${h(99, 8, o[4])}<circle cx="140" cy="198" r="12" style="fill:var(--ak)"/><path d="M140 168l-8 12h16z" style="fill:var(--ak)"/></svg>`; };
  const WB = [
    ['Wege beschreiben', 0, 'left: links, right: rechts, straight on: geradeaus', 'Turn left. Go straight on.', beide(RICHT, UEB)],
    ['Wohin führt der Weg?', 0, 'Du stehst beim roten Punkt und schaust nach oben. Folge der Beschreibung.', 'Take the first left.', () => { const o = mix(ORTE).slice(0, 5), i = R(0, 4); return { ...W(`${LAGE[i]} Where are you?`, [`at the ${o[i]}`, ...mix(o.filter((_, j) => j !== i)).slice(0, 2).map(x => `at the ${x}`)]), svg: plan(o), key: LAGE[i] + o }; }],
    ['Den Weg erklären', 1, 'Zähle die Straßen bis zum Ziel: first ist die erste, second die zweite.', 'How do I get to the bank? – Take the second right.', () => { const o = mix(ORTE).slice(0, 5), i = R(0, 4); return { ...W(`How do I get to the ${o[i]}?`, [LAGE[i], ...mix(LAGE.filter((_, j) => j !== i)).slice(0, 2)]), svg: plan(o), key: 'w' + i + o }; }],
    ['Gespräch ordnen', 1, 'Zuerst sprichst du die Person an, dann fragst du. Am Ende bedankst du dich.', 'Excuse me, how do I get to the station?', ordne(GES, [[['Excuse me, how do I get to the {0}?', 'Go straight on and take the {1}.', 'Is it far?', 'No, it’s only {2} minutes.', 'Thank you for your help!'], ORTE, ['first left', 'first right', 'second left', 'second right'], ['five', 'ten', 'three']], [['Excuse me, is there a {0} near here?', 'Yes, there is one next to the {1}.', 'And how do I get there?', 'Turn {2} at the traffic lights.', 'Great, thank you!'], ['bank', 'hotel', 'library'], ['park', 'museum', 'church'], ['left', 'right']]])],
  ];

  // ============================================================ Telefon, Arzt, Notruf
  const TELE = reihe(`Hello, can I speak to Tom, please?|Just a moment, please.|Yes, he speaks.|No, I’m Tom’s phone.
    Who’s calling, please?|This is Mia Hill.|I am calling.|It’s a phone.
    I’m sorry, he isn’t here.|Can I leave a message?|Can I leave home?|He is fine, thanks.
    Can you hear me?|No, the line is bad.|Yes, I’m listening to music.|No, you are here.
    Can I take a message?|Yes, please tell her to call me back.|No, it’s my message.|Yes, she takes it.
    Could you spell your name, please?|Yes, it’s H-I-L-L.|Yes, it’s a nice name.|No, I can’t spell.
    What’s your phone number?|It’s 01632 960204.|It’s half past two.|It’s a mobile phone.
    When will she be back?|At about six o’clock.|In the kitchen.|She is my sister.
    Sorry, I think I have the wrong number.|No problem. Goodbye.|The number is right here.|Yes, it’s seven.
    Could you call back later?|Yes, of course.|Yes, my back is fine.|No, it was late.
    Hello, this is Ben. Is Lucy there?|No, she’s out at the moment.|No, she is Lucy.|Yes, it’s there.
    Could you speak up, please?|Oh, sorry. Is this better?|Yes, I stand up.|No, I speak German.
    Thanks for calling.|You’re welcome. Bye!|I’m sorry, who?|Yes, please call.
    Hold the line, please.|All right, I’ll wait.|Which line do I hold?|No, I’m not in line.
    Is this a good time to talk?|Yes, I’ve got a minute.|It’s three o’clock.|Yes, time is good.
    I’ll put you through to Mrs Hill.|Thank you very much.|No, I’m not through.|Put it on the table.
    Is that Mrs Hill speaking?|Yes, speaking.|Yes, she talks a lot.|No, that’s a phone.
    Can I speak to your mum, please?|Yes, I’ll get her.|Yes, my mum is a teacher.|No, I speak German.
    I can’t hear you very well.|Let me call you back.|I hear music.|You have nice ears.
    What is it about?|It’s about the summer job.|It’s about ten o’clock in my house.|It is a mobile.
    When can I call you?|Any time after four.|By phone.|Under the table.
    Please leave a message after the tone.|Hi, this is Sam. Please call me back.|No, thank you, goodbye tone.|Yes, I leave now.
    The line is busy.|I’ll try again later.|Then clean it.|I’m busy, too.
    Would you like to hold?|No, I’ll call again.|Yes, I hold a cup.|No, it’s too heavy.
    Can you give me your email address?|Yes, have you got a pen?|Yes, it’s in Park Street.|No, I’m not an email.
    My battery is almost empty.|OK, let’s talk tomorrow.|OK, drink something.|Then open the door.
    Did you get my message?|Yes, thanks. I read it this morning.|Yes, I get up.|No, it’s your bus.
    I’ll tell him you called.|Thank you very much.|I’m called Tom.|No, he is tall.
    Hello, is this the Park Hotel?|Yes, how can I help you?|No, the park is green.|Yes, I’m in bed.
    Could I speak to somebody about my order?|Yes, what’s your order number?|Yes, in this order.|No, order is good.
    Sorry, who did you say you are?|Ben Woods, from the sports club.|I say hello.|I’m very well, thanks.`);
  const NOT = reihe(`Which service do you need?|Ambulance, please.|The bus, please.|I need some tea.
    What’s the problem?|There has been an accident.|I have no homework.|It’s my birthday.
    Where are you?|I’m in Park Street, near the school.|I’m fine, thank you.|I’m thirteen.
    What’s your name?|My name is Lucy Hill.|My friend is hurt.|It’s a fire.
    Is anybody hurt?|Yes, a boy has broken his leg.|Yes, we are happy.|No, I’m in Park Street.
    How many people are hurt?|Two people.|Two o’clock.|Two streets.
    Is he breathing?|Yes, he is.|Yes, he has.|No, he isn’t at home.
    What can you see?|There is a lot of smoke.|I can’t come.|I see you later.
    What’s your phone number?|It’s 01632 960204.|It’s in my bag.|It’s on the phone.
    Which service do you need? – There’s a fire!|Fire brigade, please.|Police car park, please.|The cook, please.
    Somebody has stolen my bag.|Call the police.|Call the fire brigade.|Call a taxi.
    The house is on fire!|Call the fire brigade.|Call the teacher.|Call a taxi.
    The man can’t breathe!|Call an ambulance.|Call the police station tomorrow.|Call his friend.
    Can you stay with him?|Yes, I’ll wait here.|No, he is a boy.|Yes, he stays.
    When did it happen?|Five minutes ago.|In the street.|My friend.
    Help is on the way.|Thank you. Please hurry!|Which way is it?|No, I’m not on the way.
    There is a lot of blood!|Call an ambulance.|Call a plumber.|Call me tomorrow.
    Somebody is breaking into the house!|Call the police.|Call the school.|Call your dentist.
    What does the man look like?|He is tall and has a beard.|He likes tea.|He looks at me.
    What happened?|A car has hit a cyclist.|It happens at night.|It’s five to six.
    Can you see the street name?|Yes, it’s Station Road.|Yes, my name is Tom.|No, I’m in a car park name.
    How old is the boy?|About ten, I think.|He is new.|It’s old.
    Is the woman awake?|No, she doesn’t answer me.|No, she gets up at six.|Yes, it’s a wake.
    Are you in danger?|No, I’m outside now.|No, I’m in Denmark.|Yes, I’m dangerous.
    Is there still somebody in the house?|Yes, my little sister!|Yes, a kitchen.|No, the house is red.
    Are you hurt, too?|No, I’m OK.|No, I hurt nobody.|Two people? No.
    Has the other driver stopped?|No, he drove away.|No, the bus stop is there.|Yes, he is a driver.
    Please stay on the phone.|OK, I will.|No, I’m on the bus.|OK, I stand on it.
    What number do I call in Britain?|999|12 pounds|Number one
    What number do I call in Germany?|112|12 pounds|Number one
    Did you see the car?|Yes, it was white.|Yes, I drive.|No, I’m a car.`);
  const ARZT = reihe(`What’s the matter?|I’ve got a sore throat.|It doesn’t matter.|I’m a doctor.
    Where does it hurt?|My knee hurts.|It hurts at school.|Yes, it does.
    Have you got a temperature?|Yes, 39 degrees.|Yes, it’s sunny.|No, I’m cold water.
    How long have you been ill?|For two days.|At two o’clock.|Two metres.
    Are you allergic to anything?|Yes, to nuts.|Yes, at night.|No, I’m not hungry.
    Open your mouth, please.|All right.|The door is closed.|No, it’s my book.
    Do you take any medicine?|No, I don’t.|No, I’m not.|Yes, I am.
    You should stay in bed.|For how long?|How much is it?|Which bed is new?
    Take this medicine twice a day.|Before or after meals?|Two pounds?|In which shoes?
    Can you move your arm?|No, it hurts too much.|No, I move house.|Yes, I have two.
    Does your head hurt?|Yes, it does.|Yes, it is.|Yes, I have.
    I’d like to see a doctor, please.|Have you got an appointment?|The doctor is tall.|Look at this picture.
    How did it happen?|I fell off my bike.|It happens tomorrow.|It’s a bike.
    Do you feel sick?|Yes, I feel terrible.|Yes, I’m six.|No, I feel it.
    When can I play football again?|In two weeks.|On the field.|With a ball.
    Get well soon!|Thank you.|You’re welcome.|Yes, please.
    What seems to be the problem?|I’ve got a bad cough.|My maths homework is a problem.|No problem, thanks.
    Does it hurt when I press here?|Ouch! Yes, it does.|Yes, press it.|No, I’m not here.
    When did the pain start?|Yesterday evening.|In my leg.|Very much.
    Do you have a cough?|Yes, especially at night.|Yes, with milk, please.|No, I drink tea.
    Have you had this before?|No, never.|No, after.|Yes, before the door.
    Is my arm broken?|We need an X-ray to see.|Yes, buy a new one.|No, it’s an arm.
    Can I go to school tomorrow?|No, stay at home for three days.|School is a building.|Yes, yesterday.
    I feel dizzy.|Sit down for a moment.|Well done!|Run around a little.
    How often do I take the tablets?|Three times a day.|With water.|In my bag.
    I can’t sleep at night.|Don’t drink cola in the evening.|Wake up!|Sleep is at night.
    I’ve cut my finger.|I’ll put a plaster on it.|Cut it again.|I’ll give you some glue and paper.
    My tooth hurts.|You should see a dentist.|You should see a film.|You should eat more sweets.
    Do I need an operation?|No, don’t worry.|No, the radio is fine.|Yes, two kilos.
    How are you feeling today?|Much better, thank you.|With my hands.|I feel a table.
    I’m allergic to cats.|Then you shouldn’t have one at home.|Then buy two.|Cats are allergic.`);
  const TF = [
    ['Am Telefon', 0, 'This is … sagst du, wenn du deinen Namen nennst, nicht I am …', 'Hello, this is Ben. Can I speak to Lucy, please?', aus(TELE)],
    ['Notruf', 0, 'Sage kurz: Wo bist du? Was ist passiert? Wie viele Verletzte gibt es? Dann warte auf Rückfragen.', 'There has been an accident in Park Street.', aus(NOT)],
    ['Beim Arzt', 0, 'Mit I’ve got … nennst du deine Beschwerden. Mit … hurts sagst du, was wehtut.', 'I’ve got a headache. My knee hurts.', aus(ARZT)],
    ['Telefongespräch ordnen', 1, 'Am Telefon meldet man sich, sagt seinen Namen und dann, was man möchte.', 'Hello, this is Mia.', ordne(GES, [[['Hello?', 'Hi, this is {0}. Can I speak to {1}, please?', 'I’m sorry, she isn’t here.', 'Can you tell her to call me back?', 'Of course. Goodbye!'], ['Tom', 'Ben', 'Sam'], ['Mia', 'Lucy', 'Ruby']], [['Emergency. Which service do you need?', 'Ambulance, please. {0} has had an accident.', 'Where are you?', 'We are in {1} Street.', 'All right. Help is on the way.'], ['My friend', 'A boy', 'A woman'], ['Park', 'Station', 'Church']], [['Good morning. What’s the matter?', 'I’ve got a {0}.', 'How long have you had it?', 'For {1} days.', 'Take this medicine and stay in bed.'], ['headache', 'sore throat', 'bad cough'], ['two', 'three', 'four']]])],
  ];

  // ============================================================ Verabreden
  const VORS = reihe(`Shall we go to the cinema?|Good idea!|Yes, I am.|At the cinema.
    Would you like to come to my party?|I’d love to, thanks!|Yes, I like parties are.|No, I’m not a party.
    Let’s go swimming!|Sorry, I can’t. I’ve got a cold.|Yes, I swim was.|The pool is blue.
    What time shall we meet?|At half past three.|In front of the school.|On foot.
    Where shall we meet?|In front of the station.|At six o’clock.|With Tom.
    Are you free on Saturday?|Yes, I am. Why?|Yes, it’s free.|No, Saturday is red.
    How about a pizza?|Great, I’m hungry!|A pizza is round.|It’s about ten.
    Do you want to play tennis?|I’m sorry, I’m busy.|Yes, he wants.|No, tennis is a ball.
    What about Sunday?|Sunday is fine.|It is about Sunday.|Sunday is a day.
    Can you come at five?|Five is too early. How about six?|I’m five.|Yes, I come from five.
    See you at the bus stop!|OK, see you then!|I see the bus.|No, it stops.
    Would you like to watch a film?|Yes, which film?|Yes, I like watch.|It’s a clock.
    Why don’t we go to the beach?|Good idea, it’s hot today.|Because it’s a beach.|No, we don’t why.
    Shall I bring some drinks?|Yes, please.|Yes, I drink.|No, I’m not.
    How shall we get there?|Let’s take the bus.|At ten o’clock.|It’s in town.
    I can’t come on Friday.|What a pity! How about Saturday?|Congratulations!|Friday is the best day.
    Do you fancy an ice cream?|Yes, that would be nice.|Yes, I’m fancy.|No, it’s winter was.
    Who else is coming?|Ben and Lucy.|At eight.|By bus.
    Can I bring my sister?|Of course, no problem.|Yes, she is my sister.|No, bring it back.
    Let’s meet at my house.|OK. What’s your address?|OK. What’s your hobby?|Your house is meeting.
    Let’s go for a walk!|OK, I’ll get my jacket.|I walk was nice.|No, a walk is long ago.
    Are you doing anything tonight?|No, why?|Yes, I’m anything.|Tonight is at night.
    Would you like to have lunch with me?|Sure, where shall we go?|Lunch is food.|Yes, I have launched.
    Can we meet a little later?|Yes, is four o’clock OK?|No, it’s a little.|Later is a word.
    How long will it take?|About two hours.|At two o’clock.|Two metres.
    What shall I wear?|Something warm. It’s cold outside.|At my house.|At seven.
    Who is going to bring the ball?|I will.|The ball is round.|At three.
    Shall we play cards?|No, I’d rather watch a film.|Yes, I’m a card.|No, it’s my card number.
    Shall I pick you up?|Yes, please. At six.|Yes, I’m heavy.|No, I’m not up.
    How much are the tickets?|Eight pounds each.|Two tickets.|On Friday.
    Is Ben coming, too?|No, he has to work.|No, two are coming was.|Yes, two Bens.
    Sorry, I missed the bus.|Don’t worry, I’ll wait.|I miss you too, bus.|Well done!
    Shall we go inside? It’s raining.|Yes, good idea.|Yes, I rain.|No, it’s water.
    What would you like to do on Sunday?|Let’s go to the lake.|Sunday is after Saturday.|I did it on Sunday.
    I’m having a party on Friday.|Great! Can I bring something?|Get well soon!|Friday is having it.`);
  const UHR = (h, m) => { const s = n => EINER[(n + 11) % 12 + 1]; return m === 0 ? `${s(h)} o’clock` : m === 30 ? `half past ${s(h)}` : m === 15 ? `quarter past ${s(h)}` : m === 45 ? `quarter to ${s(h + 1)}` : m < 30 ? `${wort(m)} past ${s(h)}` : `${wort(60 - m)} to ${s(h + 1)}`; };
  const VB = [
    ['Vorschlagen und antworten', 0, 'Mit Shall we …?, Let’s … und How about …? schlägst du etwas vor.', 'Shall we go to the cinema? – Good idea!', aus(VORS)],
    ['Uhrzeiten verabreden', 0, 'past: nach der vollen Stunde, to: vor der nächsten Stunde. half past three ist 3:30 Uhr.', 'half past three = 3:30', () => { const h = R(1, 12), m = Z([0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55]), r = UHR(h, m), f = m === 30 ? [UHR(h === 1 ? 12 : h - 1, 30), UHR(h % 12 + 1, 30)] : m === 0 ? [UHR(h % 12 + 1, 0), UHR(h, 30)] : [UHR(h, 60 - m), m < 30 ? UHR(h === 1 ? 12 : h - 1, 60 - m) : UHR(h % 12 + 1, 60 - m)]; return W('Wann trefft ihr euch?', [r, ...f].map(x => `at ${x}`), `${h}:${String(m).padStart(2, '0')}`); }],
    ['Gespräch ordnen', 1, 'Zuerst kommt der Vorschlag, dann die Zeit und der Ort.', 'Are you free on Saturday? – Yes, why?', ordne(GES, [[['Are you free on {0}?', 'Yes, I am. Why?', 'Let’s go to the {1}!', 'Great! What time shall we meet?', 'At {2}, at the bus stop.'], ['Friday', 'Saturday', 'Sunday'], ['cinema', 'pool', 'zoo', 'park'], ['two', 'three', 'four']], [['Would you like to {0} on {1}?', 'Sorry, I can’t. I’m visiting my grandma.', 'What a pity! How about next week?', 'Yes, that’s fine. See you then!'], ['play tennis', 'go swimming', 'watch a film', 'play football'], ['Friday', 'Saturday', 'Sunday']]])],
  ];

  // ============================================================ E-Mail und Brief
  const FREI = ['Hi Tom,', 'Dear Mia,', 'Hello Ben,', 'Hi Lucy,', 'Hey Sam,', 'Dear Grandma,'], FORM = ['Dear Mr Hill,', 'Dear Mrs Green,', 'Dear Sir or Madam,', 'Dear Ms Brown,'], FREIS = ['Love, Mia', 'See you soon, Tom', 'Best wishes, Ben', 'Bye for now, Lucy', 'Take care, Sam'], FORMS = ['Yours sincerely,', 'Yours faithfully,', 'Kind regards,'];
  const TON = zeilen(`Thanks a lot for your mail!|Thank you very much for your email.
    Can you tell me more?|Could you please send me more information?
    Write back soon!|I look forward to hearing from you.
    Sorry, I can’t come.|I am sorry, but I am not able to come.
    What’s up?|I hope you are well.
    I want to know the price.|I would like to know the price.
    Call me!|Please call me at the number below.
    The food was awful!|Unfortunately, the food was not very good.
    Guess what? I’ve got a new dog!|I would like to inform you about a change.
    I’ve got a question.|I am writing to ask about your courses.
    See you!|Thank you for your time.
    Hey, that’s so cool!|I was very pleased to read your message.
    Send me the photos, OK?|Could you please send me the photos?
    My phone is broken again!|Unfortunately, the phone I bought is broken.`);
  const MAILS = reihe(`Danke für deine E-Mail.|Thank you for your email.|Thank you from your email.|Thanks you for your email.
    Ich freue mich auf deine Antwort.|I look forward to your answer.|I look for your answer.|I forward your answer.
    Ich hoffe, es geht dir gut.|I hope you are well.|I hope you are good at it.|I hope it goes you good.
    Schreib bald zurück!|Write back soon!|Write your back soon!|Write soon behind!
    Ich schreibe Ihnen, weil ich eine Frage habe.|I am writing to you because I have a question.|I write you because I am a question.|I am writing to you because I become a question.
    Im Anhang findest du ein Foto.|I have attached a photo.|I have hung a photo.|In the hanger is a photo.
    Entschuldige, dass ich so spät antworte.|Sorry for my late answer.|Sorry that I am too late.|Sorry for the late bus.
    Liebe Grüße|Best wishes|Lovely greets|Dear wishes
    Kannst du mich besuchen?|Can you visit me?|Can you see my visit?|Can you visit to me?
    Wie war dein Urlaub?|How was your holiday?|Who was your holiday?|How is your holiday been?
    Ich habe gute Neuigkeiten.|I have got good news.|I have got a good new.|I have got good newspapers.
    Grüße deine Eltern von mir.|Say hello to your parents.|Greet your parents from my.|Say your parents hello me.
    Ich vermisse dich.|I miss you.|I lose you.|You miss me.
    Erzähl mir von deiner neuen Schule.|Tell me about your new school.|Say me from your new school.|Tell me over your new school.
    Ich muss jetzt Schluss machen.|I have to stop now.|I must make end now.|I have to close me now.
    Bis bald!|See you soon!|Until bald!|See you last week!
    Vielen Dank im Voraus.|Thank you in advance.|Thank you before.|Much thanks in the front.
    Könnten Sie mir bitte helfen?|Could you help me, please?|Can you help, or what?|You must help me, please.`);
  const EM = [
    ['Anrede und Schluss', 0, 'An Freunde schreibst du Hi … und Love oder Best wishes. An Fremde schreibst du Dear Mr … und Yours sincerely.', 'Dear Mrs Hill, … Yours sincerely,', () => { const f = halb(), a = halb(), N = Z(['Hill', 'Green', 'Brown', 'Smith', 'Baker', 'Woods']); if (a) return f ? W('Welche Anrede passt?', [Z(['Hi Tom,', 'Hi Lucy,', 'Dear Mia,', 'Hello Ben,']), `Dear Sir or Madam,`, `Dear Mr ${N},`], Z(['Du schreibst an einen Freund.', 'Du schreibst an eine Freundin.'])) : W('Welche Anrede passt?', [`Dear Mrs ${N},`, `Hi Mrs ${N},`, `Hey ${N}!`], `Du schreibst an Frau ${N} von einer Firma.`); return f ? W('Welcher Schluss passt?', [Z(FREIS).split(',')[0] + ',', 'Yours sincerely,', 'Yours faithfully,'], Z(['Du schreibst an einen Freund.', 'Du schreibst an eine Freundin.', 'Du schreibst an deine Oma.'])) : W('Welcher Schluss passt?', [Z(FORMS), 'Love,', 'See you soon,'], Z([`Du schreibst an Herrn ${N} von einer Firma.`, `Du schreibst an Frau ${N} vom Hotel.`])); }],
    ['An Freunde oder an Fremde', 1, 'In einer förmlichen E-Mail schreibst du vollständige, höfliche Sätze, ohne Ausrufe und Kurzformen.', 'What’s up? – I hope you are well.', () => { const f = halb(), a = Z(TON), b = mix(TON.filter(x => x !== a)).slice(0, 2); return f ? W('Welcher Satz passt an einen Freund?', [a[0], b[0][1], b[1][1]]) : W('Welcher Satz passt an eine Firma?', [a[1], b[0][0], b[1][0]]); }],
    ['Nützliche Sätze', 0, 'Diese Sätze kannst du in fast jeder E-Mail benutzen.', 'Thank you for your email. Write back soon!', beide(MAILS, UEB)],
    ['E-Mail ordnen', 1, 'Anrede, Dank oder Anlass, Hauptteil, Schlusssatz, Gruß', 'Dear Tom, … Write back soon! Love, Mia', ordne('Ordne die E-Mail. Der Anfang steht oben.', [[['Hi {0},', 'Thanks for your email!', 'Last week I went to {1}. It was great.', 'Write back soon!', 'Love, {2}'], ['Tom', 'Ben', 'Sam'], ['London', 'Berlin', 'the zoo', 'the beach'], ['Mia', 'Lucy', 'Ruby']], [['Dear Sir or Madam,', 'I am writing to ask about {0}.', 'Could you please send me the prices?', 'I look forward to hearing from you.', 'Yours faithfully, {1} Hill'], ['your rooms', 'your courses', 'your tours'], ['Mia', 'Tom', 'Lucy']]])],
  ];

  // ============================================================ Bild beschreiben
  const FELD = [['in the top left corner', 52, 40], ['at the top', 130, 34], ['in the top right corner', 208, 40], ['on the left', 46, 90], ['in the middle', 130, 90], ['on the right', 214, 90], ['in the bottom left corner', 52, 142], ['at the bottom', 130, 148], ['in the bottom right corner', 208, 142]];
  const NAHE = { 0: [1, 3], 2: [1, 5], 6: [7, 3], 8: [7, 5], 1: [0, 2], 7: [6, 8], 3: [0, 6], 5: [2, 8], 4: [] };   // was fast auch stimmt, kommt nicht als falsche Antwort vor
  const DINGE = [['star', (x, y) => `<path d="M${x} ${y - 20}l6 13 14 2 -10 10 2 14 -12 -7 -12 7 2 -14 -10 -10 14 -2z" style="fill:var(--ak)"/>`], ['ball', (x, y) => `<circle cx="${x}" cy="${y}" r="17" style="fill:var(--ak)"/>`], ['heart', (x, y) => `<path d="M${x} ${y + 18}C${x - 34} ${y - 4} ${x - 18} ${y - 26} ${x} ${y - 8}C${x + 18} ${y - 26} ${x + 34} ${y - 4} ${x} ${y + 18}z" style="fill:var(--ak)"/>`], ['house', (x, y) => `<path d="M${x - 15} ${y + 16}v-18h-6l21 -18 21 18h-6v18z" style="fill:var(--ak)"/>`]];
  const TUT = zeilen(`einstieg/fussballer|A boy is playing football.
    einstieg/basketball|A boy is playing basketball.
    einstieg/radfahrerin|A woman is riding a bike.
    einstieg/foto|A girl is taking a photo.
    einstieg/hund_rennt|A dog is running.
    einstieg/junge_liest|A boy is reading a book.
    einstieg/leiter_junge|A boy is climbing a ladder.
    einstieg/wand_streichen|Two people are painting a wall.
    einstieg/zaun_streichen|Three people are painting a fence.
    einstieg/unter_bett|A girl is looking under the bed.
    einstieg/kasse|A girl is paying in a shop.
    einstieg/schulweg|A boy is walking to school.
    einstieg/fruehstueck|A boy is having breakfast.
    einstieg/sprinterin|A girl is running.
    einstieg/winken|A boy is waving.
    en/swimming|A boy is swimming.
    en/surfing|A boy is surfing.
    en/skating|A girl is skating.
    en/walk_the_dog|A boy is walking the dog.
    en/watch_tv|A boy is watching TV.
    en/clean_board|A girl is cleaning the board.
    en/brush_my_teeth|A boy is brushing his teeth.
    en/dancing|A girl is dancing.
    en/drawing|A boy is drawing a picture.`), foto = (b, t) => `<svg viewBox="0 0 220 200" class="ort" role="img" aria-label="Bild"><image href="bilder/${b}.webp" x="0" y="0" width="220" height="200"/></svg>`;
  const FUEHL = [['einstieg/erschrocken', 'scared', 'angry', 'tired'], ['einstieg/allein', 'sad', 'happy', 'excited'], ['einstieg/muede', 'tired', 'angry', 'excited'], ['einstieg/lacht', 'happy', 'sad', 'scared'], ['einstieg/rad_gefunden', 'happy', 'bored', 'angry'], ['en/angry', 'angry', 'happy', 'tired'], ['en/sad', 'sad', 'proud', 'excited'], ['en/happy', 'happy', 'angry', 'sad'], ['en/tired', 'tired', 'excited', 'angry'], ['en/scared', 'scared', 'happy', 'bored']];
  const BBS = reihe(`Auf dem Bild sehe ich einen Park.|In the picture I can see a park.|On the picture I see a park.|At the picture is a park.
    Im Vordergrund sitzt eine Frau.|In the foreground a woman is sitting.|In front a woman sits her.|Before the ground is a woman.
    Im Hintergrund sind Berge.|In the background there are mountains.|Behind the ground there are mountains.|In the back are mountain.
    Vielleicht warten sie auf den Bus.|Maybe they are waiting for the bus.|They are waiting maybe on the bus.|Maybe they wait the bus.
    Ich glaube, sie ist traurig.|I think she is sad.|I think she has sad.|I mean she sad.
    Der Junge sieht müde aus.|The boy looks tired.|The boy sees tired.|The boy looks tiredly.
    Das Foto wurde am Strand gemacht.|The photo was taken at the beach.|The photo was making at the beach.|The photo made at the beach.
    Links steht ein Baum.|On the left there is a tree.|Left stands it a tree.|In the left is tree.
    Die Leute tragen warme Jacken.|The people are wearing warm jackets.|The people carry warm jackets.|The people are warm jackets.
    Es könnte Winter sein.|It could be winter.|It can winter.|It was could winter.
    Das Bild gefällt mir.|I like the picture.|The picture likes me.|I am like the picture.
    Auf dem Bild sind drei Personen.|There are three people in the picture.|There is three people on the picture.|It gives three people.
    Das Bild zeigt eine Straße.|The picture shows a street.|The picture is showing of a street.|The picture looks a street.
    Neben dem Haus steht ein Auto.|There is a car next to the house.|It is a car neben the house.|Next the house stands car.`);
  const BB = [
    ['Wo im Bild?', 0, 'at the top: oben, at the bottom: unten, in the middle: in der Mitte, on the left: links', 'The ball is in the top left corner.', () => { const i = R(0, 8), [n, x, y] = FELD[i], [d, f] = Z(DINGE), xs = mix(FELD.map((_, j) => j).filter(j => j !== i && !NAHE[i].includes(j))).slice(0, 2); return { ...W(`Where is the ${d}?`, [n, ...xs.map(j => FELD[j][0])]), svg: `<svg viewBox="0 0 260 182" class="ort" role="img" aria-label="Bild" style="stroke:var(--ink)" stroke-width="2.4" stroke-linejoin="round" fill="none"><rect x="4" y="4" width="252" height="174" rx="12"/>${f(x, y)}</svg>`, key: d + i + xs }; }],
    ['Was passiert im Bild?', 0, 'Was jemand auf dem Bild gerade tut, beschreibst du mit dem present progressive.', 'A boy is reading a book.', () => { const [b, t] = Z(TUT), xs = mix(TUT.filter(x => x[1] !== t && x[1].split(' ').slice(-1)[0] !== t.split(' ').slice(-1)[0] && !(/running|walking/.test(t) && /running|walking|dancing/.test(x[1])) && !(/reading|drawing/.test(t) && /reading|drawing/.test(x[1])))).slice(0, 2).map(x => x[1]); return { ...W('What is happening in the picture?', [t, ...xs]), svg: foto(b), key: b + xs }; }],
    ['Wie geht es der Person?', 1, 'looks sagt, wie jemand aussieht: He looks tired. Danach steht ein Adjektiv.', 'She looks happy.', () => { const [b, r, ...f] = Z(FUEHL), g = Z([x => `looks ${x}`, x => `seems to be ${x}`, x => `might be ${x}`]); return { ...W('What can you say about the person?', [r, ...f].map(x => `The person ${g(x)}.`)), svg: foto(b), key: b + g('') }; }],
    ['Nützliche Sätze', 1, 'Im Englischen heißt es in the picture, nicht on the picture.', 'In the background there are mountains.', beide(BBS, UEB)],
  ];

  // ============================================================ Bericht
  const WF = ['Who?', 'What?', 'When?', 'Where?', 'Why?'], WTEIL = [['Who?', ['a young man', 'two girls', 'a bus driver', 'our neighbour', 'a little boy', 'the firefighters']], ['When?', ['yesterday at six', 'on Monday morning', 'last night', 'at ten o’clock', 'on 3 May', 'two days ago']], ['Where?', ['in Park Street', 'near the station', 'at the lake', 'in the city centre', 'behind the school', 'on the bridge']], ['Why?', ['because the road was wet', 'because it was dark', 'because he was tired', 'because the brakes were broken', 'because nobody saw the car', 'because of the storm']], ['What?', ['there was an accident', 'somebody stole a bike', 'a tree fell on a car', 'a fire broke out', 'the bus hit a wall', 'a dog ran away']]];
  const BERV = reihe(`A car __ into a wall yesterday.|crashed|crashes|is crashing
    The driver __ the red light.|did not see|does not see|will not see
    The police __ ten minutes later.|arrived|arrive|are arriving
    Two people __ hurt.|were|are|will be
    An ambulance __ them to hospital.|took|takes|is taking
    The fire __ in the kitchen.|started|starts|will start
    Nobody __ what happened.|knew|knows|will know
    The firefighters __ the family.|saved|save|are saving
    A woman __ the police.|called|calls|will call
    The thief __ through the window.|escaped|escapes|is escaping
    The storm __ many trees.|destroyed|destroys|will destroy
    The boy __ off his bike.|fell|falls|is falling
    He __ a helmet.|was wearing|wears|will wear
    The bus __ at the lights.|stopped|stops|is stopping
    The girl __ her arm.|broke|breaks|will break
    The accident __ at eight o’clock.|happened|happens|is happening
    They __ the cat on the roof.|found|find|will find
    The match __ because of the rain.|ended|ends|will end
    The dog __ a little girl.|bit|bites|is biting
    The police __ the thief the next day.|caught|catch|will catch
    The train __ two hours late.|was|is|will be
    Many people __ the concert last night.|visited|visit|will visit
    The plane __ safely in Rome.|landed|lands|will land
    The shop owner __ the thief clearly.|saw|sees|is seeing
    Somebody __ a wallet in the park.|lost|loses|will lose
    The bus driver __ to hospital.|went|goes|is going
    The river __ over the road.|flowed|flows|is flowing
    The teacher __ the fire alarm.|heard|hears|will hear
    All the pupils __ the building.|left|leave|are leaving
    The man __ a broken leg.|had|has|will have
    They __ for the missing child all night.|looked|look|are looking
    The boat __ in the storm.|sank|sinks|is sinking
    The owner __ 2,000 pounds.|paid|pays|will pay
    The mayor __ the winners.|thanked|thanks|is thanking`);
  const BE = [
    ['Die W-Fragen', 0, 'Ein Bericht beantwortet: Who? What? When? Where? Why?', 'yesterday at six → When?', () => { const [f, xs] = Z(WTEIL); return W('Welche Frage wird beantwortet?', [f, ...ohne(f, WF)], Z(xs)); }],
    ['Die richtige Zeit', 0, 'Ein Bericht steht in der Vergangenheit, meistens im simple past.', 'The police arrived ten minutes later.', aus(BERV, L)],
    ['Bericht ordnen', 1, 'Am Anfang steht, wann und wo etwas war. Dann folgt, was der Reihe nach passiert ist.', 'Yesterday … Then … Finally …', ordne('Ordne den Bericht. Der Anfang steht oben.', [[['{0} there was an accident in {1}.', 'First, a car hit a bike.', 'Then a woman called the police.', 'After ten minutes an ambulance arrived.', 'Finally, the boy was taken to hospital.'], ['Yesterday', 'On Monday', 'Last night', 'On Friday'], ['Park Street', 'the city centre', 'Station Road']], [['{0} a fire broke out in {1}.', 'First, a neighbour saw the smoke.', 'Then he called the fire brigade.', 'Ten minutes later they arrived.', 'Finally, they put out the fire.'], ['Yesterday', 'On Sunday', 'Last night', 'Last week'], ['a restaurant', 'an old house', 'a garage', 'a school']], [['{0} a thief got into {1}.', 'First, he broke a window.', 'Then he took some money.', 'A neighbour saw him and called the police.', 'Finally, the police caught the man.'], ['Yesterday', 'On Sunday', 'Last night'], ['a shop', 'a house', 'a café']]])],
  ];

  // ============================================================ Bewerbung
  const CV = [['Personal details', ['Lucy Hill', '14 Park Street, Leeds', 'born on 3 May 2011', 'phone: 01632 960118', 'lucy.hill@example.org']], ['Education', ['2021–2027: Green Park School', 'exams in English and maths', '2017–2021: primary school in Leeds', 'final exam in June 2027']], ['Work experience', ['two weeks in a garage', 'summer job in a café', 'babysitting since 2025', 'work experience in a hospital']], ['Skills', ['German: first language', 'good computer skills', 'English: good', 'driving licence for mopeds']], ['Interests', ['football and hiking', 'playing the drums', 'reading and cooking', 'member of a judo club']]];
  const BEWS = reihe(`Ich möchte mich um die Stelle bewerben.|I would like to apply for the job.|I want the job, please.|I would like to become the job.
    Ich habe Ihre Anzeige gelesen.|I have read your advertisement.|I have seen your advice.|I read your add-on.
    Ich bin zuverlässig.|I am reliable.|I am relative.|I am relaxed.
    Ich arbeite gern im Team.|I enjoy working in a team.|I like work on teams me.|I enjoy to team.
    Ich spreche gut Englisch.|I speak English well.|I speak good in English.|I speak English goodly.
    Ich habe ein Praktikum gemacht.|I did work experience.|I made a practice.|I made a practical.
    Mein Lebenslauf ist beigefügt.|I have attached my CV.|My life run is hanging.|I have my life in it.
    Ich bin freundlich und pünktlich.|I am friendly and punctual.|I am friendly and pointy.|I am friend and point.
    Ich kann im Juli anfangen.|I can start in July.|I can begin on July me.|I can in July start.
    Ich freue mich auf Ihre Antwort.|I look forward to hearing from you.|I look after your answer.|I hear you look forward.
    Ich habe Erfahrung mit Kindern.|I have experience with children.|I have an experiment with children.|I am experience of children.
    Ich lerne schnell.|I am a fast learner.|I learn fastly.|I am learning fast food.
    Ich interessiere mich für Technik.|I am interested in technology.|I interest me for technology.|I am interesting in technology.
    Ich bin im neunten Schuljahr.|I am in year nine.|I have nine years.|I am nine years in.
    Kann ich am Wochenende arbeiten?|Can I work at the weekend?|Can I work the week end?|Do I can work weekends?`);
  const INTER = reihe(`Why do you want this job?|I like working with people.|Because it’s Monday.|Yes, I do.
    What are your strengths?|I’m reliable and friendly.|I can lift ten kilos.|I’m fifteen years.
    Have you got any work experience?|Yes, I worked in a café last summer.|Yes, I have got a bike.|No, I’m not hungry.
    When can you start?|I can start next week.|I started school in 2017.|At the door.
    Do you like working in a team?|Yes, I play in a football team, too.|No, I’m a team.|Yes, it’s red.
    What are your hobbies?|I play the drums and I like hiking.|I’m hobby.|My hobby is two.
    Can you work on Saturdays?|Yes, that’s no problem.|Yes, Saturday works hard.|It’s on Saturday.
    What is your favourite subject?|I like maths best.|My subject is a person.|I’m the best.
    Which languages do you speak?|German and some English.|I speak loud.|Yes, two.
    Do you have any questions?|Yes, what are the working hours?|No, I’m fine, and you?|Yes, I am.
    Did you find us easily?|Yes, thank you. I took the bus.|No, you are difficult.|Yes, I’m easy.
    Would you like a glass of water?|Yes, please. Thank you.|No, it’s raining.|Yes, I would water it.
    Tell me something about yourself.|I’m sixteen and I go to school in Leeds.|You are very nice.|Yourself is a word.
    Can you use a computer?|Yes, I use one every day.|Yes, it’s on the table.|No, I use the stairs.
    How would your friends describe you?|They say I’m helpful.|They write with a pen.|They are ten friends.
    Why should we take you?|Because I’m friendly and I learn fast.|Because you are nice.|Take me home, please.
    How did you hear about this job?|I saw your advertisement online.|With my ears.|It’s a loud job.
    Do you like working with children?|Yes, I often look after my cousins.|Yes, I’m a child.|No, children work.
    What did you learn in your work experience?|I learnt how to talk to customers.|I was at school.|It was in May.
    Are you good at maths?|Yes, it’s my best subject.|Yes, maths is good to me.|I’m good, thanks.
    What are your weaknesses?|I’m sometimes a little nervous.|Monday and Tuesday.|I’m strong, look!
    How long does it take you to get here?|About twenty minutes by bus.|Twenty metres.|At twenty to eight.
    What would you like to do in five years?|I’d like to be a cook.|I’ll be five.|In five years it’s Monday.
    Can you work under pressure?|Yes, I stay calm.|Yes, under the table.|No, I work on top.
    Do you have a driving licence?|Not yet, but I’m learning to drive.|Yes, I drive crazy.|No, it’s a car.
    Have you ever worked in a shop?|Yes, I helped in my aunt’s shop.|Yes, I shop a lot.|No, the shop works.
    Are you still at school?|Yes, I finish in June.|Yes, school is still.|No, I’m in the school bus.
    When do I hear from you?|We will call you next week.|You hear me now.|At school.
    Thank you for coming.|Thank you for your time.|You’re late.|I come from Leeds.
    Is it all right if you start at six?|Yes, I’m used to getting up early.|No, I’m sixteen.|Six is my number.`);
  const BG = [
    ['Der Lebenslauf', 0, 'Ein Lebenslauf heißt CV. Er hat feste Teile: Personal details, Education, Work experience, Skills, Interests.', 'summer job in a café → Work experience', () => { const [f, xs] = Z(CV); return W('Zu welchem Teil gehört das?', [f, ...ohne(f, CV.map(c => c[0]))], Z(xs)); }],
    ['Sätze für die Bewerbung', 0, 'In einer Bewerbung schreibst du höflich: I would like to …', 'I would like to apply for the job.', beide(BEWS, UEB)],
    ['Das Vorstellungsgespräch', 1, 'Antworte in ganzen Sätzen und nenne ein Beispiel.', 'What are your strengths? – I’m reliable.', aus(INTER)],
    ['Anschreiben ordnen', 1, 'Anrede, Anlass, über dich, Schlusssatz, Gruß', 'Dear Mr Hill, I would like to apply …', ordne('Ordne das Anschreiben. Der Anfang steht oben.', [[['Dear {0},', 'I would like to apply for the job as {1}.', 'I am reliable and I enjoy working in a team.', 'I look forward to hearing from you.', 'Yours sincerely, {2} Woods'], ['Mr Hill', 'Mrs Green', 'Ms Brown'], ['a shop assistant', 'a waiter', 'a babysitter', 'a gardener'], ['Mia', 'Tom', 'Lucy']]])],
  ];

  // ============================================================ Meinung
  const MEIN = reihe(`Ich finde, dass …|I think that …|I find it that …|I mean what …
    Meiner Meinung nach …|In my opinion …|After my meaning …|To my mind reading …
    Ich stimme dir zu.|I agree with you.|I am agree with you.|I agree you to.
    Ich stimme nicht zu.|I don’t agree.|I’m not agree.|I agree never.
    Einerseits …|On the one hand …|On one side hand …|With one hand …
    Andererseits …|On the other hand …|On the next hand …|With other hands …
    Außerdem …|Besides …|Beside …|Outside …
    Deshalb …|That’s why …|That’s what …|There why …
    Ich bin dafür.|I’m for it.|I’m four it.|I’m before it.
    Ich bin dagegen.|I’m against it.|I’m again it.|I’m opposite it.
    Zum Schluss möchte ich sagen …|Finally, I would like to say …|At the end I like say …|To the close I say …
    Das ist ein gutes Argument.|That’s a good point.|That’s a good dot.|That’s a good argue.
    Ein Vorteil ist …|One advantage is …|One advance is …|One front part is …
    Ein Nachteil ist …|One disadvantage is …|One after part is …|One bad is …
    Ich bin nicht sicher.|I’m not sure.|I’m not safe.|I’m not secure.
    Zum Beispiel …|For example …|To example …|For exam …`);
  const THEMA = [['school uniforms', ['They save time in the morning.', 'Nobody is laughed at because of old clothes.', 'They make everybody equal.'], ['You can’t show your own style.', 'They are expensive for parents.', 'Many pupils find them uncomfortable.'], ['Uniforms are often blue or grey.', 'Some schools in Britain have uniforms.', 'A uniform has a tie.']], ['phones at school', ['You can look up words quickly.', 'You can call your parents in an emergency.', 'You can take photos of the board.'], ['Many pupils don’t listen in class.', 'Somebody could steal them.', 'Pupils don’t talk to each other in the breaks.'], ['Phones have a screen.', 'Most phones are black.', 'The first mobile phone was very heavy.']], ['homework', ['You practise what you have learnt.', 'You learn to work on your own.', 'Parents see what you are doing at school.'], ['You have less time for your hobbies.', 'Not everybody gets help at home.', 'Many children are tired in the evening.'], ['Homework is often in an exercise book.', 'Our maths teacher is called Mr Hill.', 'Some homework is on page ten.']], ['pets', ['They make people happy.', 'You learn to look after somebody.', 'You are never alone.'], ['They cost a lot of money.', 'You need time for them every day.', 'Holidays are more difficult.'], ['Cats have four legs.', 'My neighbour’s dog is brown.', 'A rabbit eats carrots.']]];
  const MK = [
    ['Die Meinung sagen', 0, 'Mit I think that … und In my opinion … sagst du, was du denkst.', 'In my opinion, homework is important.', beide(MEIN, UEB)],
    ['Dafür oder dagegen', 0, 'Ein Argument spricht für oder gegen etwas. Eine Tatsache ohne Wertung ist kein Argument.', 'They save time. → dafür', () => { const [t, ...a] = Z(THEMA), i = R(0, 2), M = ['Das spricht dafür.', 'Das spricht dagegen.', 'Das ist kein Argument.']; return W(`Thema: ${t}`, [M[i], ...M.filter((_, j) => j !== i)], Z(a[i])); }],
    ['Stellungnahme ordnen', 1, 'Thema, Argumente dafür, Argumente dagegen, eigene Meinung', 'On the one hand … On the other hand … In my opinion …', () => { const [t, d, g] = Z(THEMA), a = Z(d), b = Z(g), k = s => s[0].toLowerCase() + s.slice(1); return O(ORD, [`Many people talk about ${t}.`, `On the one hand, ${k(a)}`, `On the other hand, ${k(b)}`, `In my opinion, ${t} ${t === 'homework' ? 'is' : 'are'} ${Z(['a good idea', 'not a good idea'])}.`]); }],
  ];

  // ============================================================ Zusammenfassung
  const GESCH = zeilen(`Tom|find|finds|found|a dog in the forest
    Mia|lose|loses|lost|her key on the way home
    an old man|help|helps|helped|the two children
    the family|move|moves|moved|to a new town
    Ben|win|wins|won|an important race
    the girl|write|writes|wrote|a letter to her father
    the boys|build|build|built|a tree house
    Lucy|meet|meets|met|a new friend at school
    the thief|hide|hides|hid|the money in the garden
    the children|discover|discover|discovered|an old map
    Sam|decide|decides|decided|to tell the truth
    the teacher|give|gives|gave|him a second chance`);
  const RAUS = zeilen(`Tom finds a dog and takes it home.|I think the dog is very cute.|The dog has a small brown spot on its left ear.
    Mia runs away because she had a fight.|I would never do that.|She eats two sandwiches with cheese.
    The children find an old map.|The story is really boring.|The map is 30 centimetres long.
    Ben wins the race and forgives his friend.|I like Ben best.|His shoes are blue with white stripes.
    The family moves to a new town.|Moving is stupid, in my opinion.|The new house has got seventeen windows.
    Lucy tells her parents the truth.|That was very brave of her, I think.|Her mother is wearing a green scarf.
    The two boys become friends.|You should read this book!|They sit on a wooden bench next to a red bin.
    The thief is caught by the police.|The ending is great!|The police car stops at 8:14.
    The girl learns to believe in herself.|I learnt a lot from this story.|She drinks a cup of peppermint tea.
    Sam saves the little boy from the river.|Sam is my hero!|The water is twelve degrees cold.
    The team loses, but they stay together.|I hate it when a team loses.|The ticket costs four pounds fifty.
    The old man shares his secret with Emma.|What a strange man!|His clock makes a quiet ticking sound.
    The girl finds her real father.|I cried at the end.|He lives on the third floor on the right.
    The friends start their own band.|Their music is not my style.|The guitar has six strings.`);
  const ZUS = reihe(`Der Text handelt von einem Jungen.|The text is about a boy.|The text handles a boy.|The text is over a boy.
    Die Geschichte spielt in London.|The story takes place in London.|The story plays in London.|The story makes London.
    Die Hauptfigur heißt Mia.|The main character is called Mia.|The head figure calls Mia.|The main person names Mia.
    Der Autor möchte zeigen, dass …|The author wants to show that …|The author will show what …|The author becomes to show …
    Am Anfang ist sie allein.|At the beginning she is alone.|On the start she is alone.|In begin she is alone.
    Am Ende werden sie Freunde.|In the end they become friends.|At end they get friends.|In the finish they are become friends.
    Der Artikel erklärt das Problem.|The article explains the problem.|The article clears the problem up.|The article is explain the problem.
    Der Text wurde 2020 geschrieben.|The text was written in 2020.|The text wrote in 2020.|The text was writing 2020.
    Plötzlich passiert etwas.|Suddenly something happens.|Sudden happens something.|Suddenly something is pass.
    Zum Schluss sagt er die Wahrheit.|Finally, he tells the truth.|To the end he says truth.|Finally, he speaks the true.
    Es geht um Freundschaft.|It is about friendship.|It goes around friendship.|It is over friendship.
    Der Text informiert über Tiere.|The text gives information about animals.|The text informs over animals.|The text is an information animals.
    Danach ziehen sie um.|After that they move house.|After they pull house.|Afterwards they are moving them.
    Der Erzähler ist ein Junge.|The narrator is a boy.|The teller is from a boy.|The counter is a boy.`);
  const ZU = [
    ['Was gehört hinein?', 0, 'In eine Zusammenfassung gehört nur das Wichtigste. Deine Meinung und kleine Einzelheiten lässt du weg.', 'Tom finds a dog and takes it home.', () => { const x = Z(RAUS), y = Z(RAUS.filter(a => a !== x)); return W('Welcher Satz gehört in eine Zusammenfassung?', [x[0], x[1], halb() ? x[2] : y[2]]); }],
    ['Im simple present schreiben', 0, 'Eine Zusammenfassung steht im simple present, auch wenn die Geschichte in der Vergangenheit erzählt wird.', 'Tom finds a dog. He takes it home.', () => { const [w, g, s, v, r] = Z(GESCH); return W('Welche Form passt in die Zusammenfassung?', [s, v, 'will ' + g], `${Z(['At the beginning', 'Then', 'In the end', 'One day'])} ${w} __ ${r}.`); }],
    ['Sätze für den Anfang', 0, 'Am Anfang nennst du, worum es geht: The text is about …', 'The story takes place in London.', beide(ZUS, UEB)],
  ];

  global.BT_PLAN = () => plan(['bank', 'park', 'zoo', 'hotel', 'school']);   // Stadtplan für den Einstieg
  Object.assign(global.BT_THEMEN, { ke: bau('ke', 'Kennenlernen', ['Kennen-', 'lernen'], KE), ek: bau('ek', 'Einkaufen und bestellen', ['Einkaufen', ''], EK), wb: bau('wb', 'Weg beschreiben', ['Weg', ''], WB), tf: bau('tf', 'Telefon, Arzt, Notruf', ['Telefon', ''], TF), vb: bau('vb', 'Sich verabreden', ['Verabreden', ''], VB),
    em: bau('em', 'E-Mail und Brief', ['E-Mail', ''], EM), bb: bau('bb', 'Bild beschreiben', ['Bild', ''], BB), be: bau('be', 'Bericht', ['Bericht', ''], BE), bg: bau('bg', 'Sich bewerben', ['Bewerbung', ''], BG), mk: bau('mk', 'Meinung', ['Meinung', ''], MK), zu: bau('zu', 'Zusammenfassung', ['Zusammen-', 'fassung'], ZU) });
})(typeof window !== 'undefined' ? window : globalThis);
