/* Lernparcours – Englisch, Sätze: Satzbau (sb), Fragen (fg), Modalverben (mv), Bindewörter (bw), if-Sätze (ic), Relativsätze (rl), Indirekte Rede (ir), Passiv (pa), ‑ing oder to (gi).
 * Umfang nach Orange Line 1 bis 6, den hessischen Lehrplänen und den Niveaustufen Englisch. Alle Sätze neu geschrieben. Aufbau und Bausteine wie in themen_englisch.js. Prüfen: pruefe_sprache.js
 */
(function (global) {
  'use strict';
  const { Z, halb, mix, topf, W, T, O, gr, R, WER, NAMEN, LAUF, be, form, bau } = global.BT_ENGLISCH;
  const L = 'Was passt in die Lücke?', SATZ = 'Welcher Satz ist richtig?', WORT = 'Welches Wort passt?', VERB = 'Welche Form ist richtig?', ORD = 'Ordne den Satz. Der Anfang steht oben.', ORDF = 'Ordne die Frage. Das erste Wort steht oben.';
  const zeilen = z => z.split('\n').map(x => x.trim().split('|')), reihe = z => topf(zeilen(z)), kl = s => /^(I|Tom|Mia|Ben|Lucy|Mr|Mrs|Grandma|Dad|Mum|English)\b/.test(s) ? s : s[0].toLowerCase() + s.slice(1);
  const aus = (liste, auf = L) => () => { const [t, ...xs] = liste(); return W(auf, xs, t); }, tipp = (liste, auf) => () => { const [t, w] = liste(); return T(auf, t, w); }, ohne = (x, xs) => mix(xs.filter(y => y !== x)).slice(0, 2);
  const LEUTE = NAMEN.filter(n => n[2]), OHNEI = WER.filter(w => w[0] !== 'I');
  const OBJ = { he: 'him', she: 'her', they: 'them' }, MEIN = { he: 'his', she: 'her', they: 'their' };

  const ing = g => ({ cut: 'cutting', use: 'using', choose: 'choosing', write: 'writing', make: 'making', take: 'taking', bake: 'baking' }[g] || g + 'ing');

  // ============================================================ Satzbau
  const TUTWO = zeilen(`play|played|football|in the park
    play|played|cards|at home
    eat|ate|pizza|in the kitchen
    read|read|a book|in the garden
    meet|met|friends|in town
    drink|drank|tea|in the café
    buy|bought|bread|at the market
    see|saw|a film|at the cinema
    do|did|homework|in the library
    write|wrote|emails|at work
    ride|rode|horses|on the farm
    sing|sang|songs|at school`), WANN = ['on Sundays', 'in the morning', 'after school', 'every day', 'in the evening', 'at the weekend'], WIR = ['We', 'They', 'My parents', 'My friends', 'Tom and Mia', 'The girls', 'I'], GESTERN = ['Yesterday', 'Last week', 'Two days ago', 'Last Sunday', 'On Monday', 'In the evening'];
  const EINS = ['a dog', 'a big tree', 'a cat', 'an old chair', 'a spider', 'a blue bag', 'a new lamp', 'a ball'], MEHRERE = ['two dogs', 'three boys', 'many people', 'some books', 'five chairs', 'a lot of flowers', 'four bags', 'some bottles'], DORT = ['in the garden', 'in our classroom', 'in the kitchen', 'behind the house', 'next to the door', 'in the park', 'under the tree'];
  const TU = zeilen(`Close|the window
    Open|your books
    Listen|to the teacher
    Wash|your hands
    Turn|left at the church
    Sit|down
    Wait|for me
    Look|at the board
    Help|your sister
    Write|the date
    Call|the doctor
    Bring|your sports shoes
    Read|the text
    Clean|the table`), TUNICHT = zeilen(`Touch|the cooker. It is hot
    Run|in the corridor
    Shout|in the library
    Forget|your keys
    Worry|about the test
    Eat|in the computer room
    Open|the door. The dog is outside
    Be|late for school
    Drink|this water. It is dirty
    Use|your phone in class
    Feed|the animals in the zoo
    Walk|on the ice. It is thin
    Play|near the road
    Talk|during the test`);
  const AUF = reihe(`Careful! __ touch the dog. It is dangerous.|Don’t|Let’s|Do
    I am bored. __ go to the cinema!|Let’s|Don’t|Does
    It is sunny today. __ have a picnic!|Let’s|Don’t|Doesn’t
    The baby is sleeping. __ make any noise.|Don’t|Let’s|Do
    We are all hungry. __ order a pizza!|Let’s|Don’t|Does
    The floor is wet. __ run!|Don’t|Let’s|Do
    Ben has his birthday tomorrow. __ make him a cake!|Let’s|Don’t|Doesn’t
    This glass is broken. __ drink from it.|Don’t|Let’s|Do
    We have got two hours. __ play a game!|Let’s|Don’t|Does
    The bridge is closed. __ walk on it.|Don’t|Let’s|Do
    The bus has gone. __ walk home together!|Let’s|Don’t|Doesn’t
    That is a secret. __ tell anybody!|Don’t|Let’s|Do
    We are late. __ take a taxi!|Let’s|Don’t|Doesn’t
    The milk is bad. __ drink it!|Don’t|Let’s|Do
    Our room is a mess. __ tidy it up together!|Let’s|Don’t|Does
    The dog is ill. __ give him chocolate.|Don’t|Let’s|Do
    It is hot today. __ go swimming!|Let’s|Don’t|Doesn’t
    The traffic light is red. __ cross the road!|Don’t|Let’s|Do
    Mum is tired. __ cook dinner for her!|Let’s|Don’t|Does
    The website is not safe. __ type in your password.|Don’t|Let’s|Do
    We need some fresh air. __ go for a walk!|Let’s|Don’t|Doesn’t
    The test is easy. __ worry!|Don’t|Let’s|Do
    Grandma is alone today. __ visit her!|Let’s|Don’t|Doesn’t
    The plate is very hot. __ pick it up!|Don’t|Let’s|Do
    Nobody knows the way. __ ask that woman!|Let’s|Don’t|Does
    The paint is still wet. __ sit on the chair!|Don’t|Let’s|Do
    We have won the match. __ celebrate!|Let’s|Don’t|Doesn’t
    You are ill. __ go to school today.|Don’t|Let’s|Do
    The concert starts soon. __ hurry up!|Let’s|Don’t|Doesn’t
    That bag isn’t yours. __ open it!|Don’t|Let’s|Do
    I like this song. __ dance!|Let’s|Don’t|Does
    It is raining. __ forget your umbrella!|Don’t|Let’s|Do`);
  const SB = [
    ['Person, Verb, Rest', 0, 'Im Aussagesatz steht zuerst die Person, dann das Verb und dann der Rest.', 'Tom plays football every day.', () => { const w = Z(WER), v = Z(LAUF); return O(ORD, [gr(w[0]), form(v, w), v.rest, Z(['every day.', 'every week.', 'after school.', 'at the weekend.'])]); }],
    ['Ort vor Zeit', 0, 'Am Ende steht zuerst der Ort, dann die Zeit.', 'We play football in the park on Sundays.', () => { const [v, , o, wo] = Z(TUTWO), p = Z(WIR), z = Z(WANN); return W(SATZ, [`${p} ${v} ${o} ${wo} ${z}.`, `${p} ${v} ${o} ${z} ${wo}.`, `${p} ${v} ${wo} ${o} ${z}.`]); }],
    ['Die Zeit am Anfang', 1, 'Steht die Zeit vorn, kommt trotzdem zuerst die Person und dann das Verb.', 'Yesterday I went to the cinema.', () => { const [, v, o, wo] = Z(TUTWO), p = kl(Z(WIR)), g = Z(GESTERN); return W(SATZ, [`${g} ${p} ${v} ${o} ${wo}.`, `${g} ${v} ${p} ${o} ${wo}.`, `${g} ${o} ${v} ${p} ${wo}.`]); }],
    ['there is, there are', 0, '„Es gibt“ heißt there is (eins) oder there are (mehrere).', 'There is a dog in the garden. There are two cats.', () => { const e = halb(), n = Z(e ? EINS : MEHRERE); return W(L, e ? ['There is', 'There are', 'It gives'] : ['There are', 'There is', 'It gives'], `__ ${n} ${Z(DORT)}.`); }],
    ['there is: Frage und Nein', 1, 'In der Frage stehen is und are vorn: Is there …? Verneint heißt es there isn’t und there aren’t.', 'Is there a bank here? There aren’t any shops.', () => { const e = halb(), d = Z(DORT), n = e ? Z(EINS) : 'any ' + Z(['dogs', 'books', 'chairs', 'flowers', 'people', 'bottles', 'apples', 'bags']); return halb() ? W(L, e ? ['Is there', 'Are there', 'Gives it'] : ['Are there', 'Is there', 'Are they'], `__ ${n} ${d}?`) : W(L, e ? ['There isn’t', 'There aren’t', 'There don’t'] : ['There aren’t', 'There isn’t', 'There don’t'], `__ ${n} ${d}.`); }],
    ['Befehle', 0, 'Für einen Befehl oder eine Anweisung nimmst du die Grundform, ohne Person. Verneint steht Don’t davor.', 'Close the window, please. Don’t run!', () => { if (halb()) { const [v, r] = Z(TU); return W(L, [v, gr(/(ss|sh|ch)$/.test(v) ? v + 'es' : v + 's'), 'You ' + v.toLowerCase() + 'ing'], `__ ${r}, please.`); } const [v, r] = Z(TUNICHT); return W(L, [`Don’t ${v.toLowerCase()}`, `Not ${v.toLowerCase()}`, `${v} not`], `__ ${r}.`); }],
    ['Don’t oder Let’s', 0, 'Don’t …! heißt „Tu das nicht!“. Let’s …! heißt „Lass uns …!“.', 'Let’s go! Don’t shout!', aus(AUF)],
  ];

  // ============================================================ Fragen
  const FRAG = reihe(`__ books have you got? – About twenty.|How many|How much|How long
    __ money do you need? – Ten pounds.|How much|How many|How old
    __ is the film? – Two hours.|How long|How old|How many
    __ do you go swimming? – Twice a week.|How often|How long|How much
    __ is it to the station? – Two miles.|How far|How old|How much
    __ bag is this? – It is Mia’s.|Whose|Who|Who’s
    __ do you prefer, tea or coffee? – Tea, please.|Which|Who|Whose
    __ does the lesson start? – At eight.|What time|How long|Who
    __ is your grandpa? – Seventy.|How old|How long|How many
    __ are these shoes? – Forty pounds.|How much|How many|How long
    __ people were there? – About fifty.|How many|How much|How far
    __ kind of music do you like? – Rock.|What|Who|How
    __ shoes are these? – They are Tom’s.|Whose|Who|Who’s
    __ have you lived here? – For three years.|How long|How many|How much
    __ do you see your cousins? – Every month.|How often|How old|How many
    __ bus goes to the zoo? – Number 12.|Which|Whose|Who
    __ water do you drink a day? – Two litres.|How much|How many|How often
    __ colour is your bike? – Blue.|What|Who|Whose
    __ players are in a football team? – Eleven.|How many|How much|How old
    __ is that tower? – Ninety metres.|How tall|How many|How often
    __ is the lake? – Ten metres.|How deep|How often|How many
    __ do you get up? – At half past six.|What time|How long|How far
    __ phone is ringing? – Dad’s.|Whose|Who|Who’s
    __ did the match take? – Ninety minutes.|How long|How old|How many
    __ of these pens is yours? – The red one.|Which|Whose|Who
    __ sugar do you take? – One spoon.|How much|How many|How far
    __ brothers have you got? – Two.|How many|How much|How old
    __ does he clean his room? – Once a month.|How often|How far|How many
    __ can you run? – Five kilometres.|How far|How old|How many
    __ is your school? – It is a hundred years old.|How old|How long|How far
    __ jacket is on my chair? – Ben’s.|Whose|Who|Who’s
    __ does the shop close? – At six.|What time|How many|How far
    __ pages has the book got? – Two hundred.|How many|How much|How often
    __ size do you need? – Medium.|What|Who|Whose
    __ were you ill? – For a week.|How long|How much|How many
    __ time have we got? – Ten minutes.|How much|How many|How often
    __ hand do you write with? – The left one.|Which|Who|Whose
    __ do you phone your grandma? – Every Sunday.|How often|How far|How much`);
  const WERWEN = zeilen('call|called|angerufen\nvisit|visited|besucht\ninvite|invited|eingeladen\nsee|saw|gesehen\nmeet|met|getroffen\nfind|found|gefunden');
  const ISTEN = zeilen(`It|is|it|cold today
    You|are|you|from Lauterbach
    Mia|is|she|your sister
    The boys|are|they|late
    Tom|is|he|ill
    The test|was|it|easy
    Your parents|were|they|at home
    Ben|was|he|very tired
    The shops|are|they|closed
    The film|was|it|great
    Lucy|was|she|at the party
    We|are|we|too early
    The soup|is|it|hot
    The girls|were|they|funny`), TAGS = [['can', 'can’t', 'speak English'], ['will', 'won’t', 'help us'], ['should', 'shouldn’t', 'ask the teacher'], ['can', 'can’t', 'swim'], ['will', 'won’t', 'come tomorrow'], ['could', 'couldn’t', 'see the lake']];
  const FG = [
    ['Do, Are oder Have', 0, 'Steht ein Verb dabei, fragst du mit do. Ohne Verb fragst du mit are. Bei got fragst du mit have.', 'Do you like pizza? Are you tired? Have you got a dog?', () => { const q = R(1, 3), e = halb(), p = e ? Z(['Tom', 'Mia', 'your brother', 'your friend', 'your sister', 'he', 'she']) : Z(['you', 'your parents', 'they', 'the boys', 'your friends']), X = e ? ['Does', 'Is', 'Has'] : ['Do', 'Are', 'Have'], v = Z(LAUF); return W(L, [X[q - 1], ...X.filter((_, i) => i !== q - 1)], q === 1 ? `__ ${p} ${v.g} ${v.rest}?` : q === 2 ? `__ ${p} ${Z(['tired', 'hungry', 'at home', 'ill', 'happy', 'in the garden'])}?` : `__ ${p} got ${Z(['a dog', 'a bike', 'an umbrella', 'a new phone', 'a garden', 'a cold'])}?`); }],
    ['Do, Does oder Did', 0, 'Heute oder jeden Tag: do, bei he, she, it does. Früher: did.', 'Does Tom play football? Did Tom play yesterday?', () => { const w = Z(OHNEI), v = Z(LAUF), d = halb(), r = d ? 'Did' : w[1] ? 'Does' : 'Do'; return W(L, [r, ...['Do', 'Does', 'Did'].filter(x => x !== r)], `__ ${w[0]} ${v.g} ${v.rest} ${Z(d ? ['yesterday', 'last Sunday', 'last week', 'two days ago'] : ['every day', 'every week', 'on Saturdays'])}?`); }],
    ['How many, how long, whose', 0, 'Lies zuerst die Antwort. Sie zeigt dir, wonach gefragt wird.', 'How many books? – Twenty. Whose bag? – Tom’s.', aus(FRAG, 'Welches Fragewort passt?')],
    ['Wer oder wen?', 1, 'Fragst du mit who, wer etwas tut, brauchst du kein do, does oder did. Fragst du „wen“, brauchst du es.', 'Who called Tom? Who did Tom call?', () => { const [g, p, d] = Z(WERWEN), n = Z(['Tom', 'Mia', 'Ben', 'Lucy', 'Emma', 'Sam']); return halb() ? W('Welche Frage passt?', [`Who ${p} ${n}?`, `Who did ${n} ${g}?`, `Who did ${g} ${n}?`], `Jemand hat ${n} ${d}. Du fragst: Wer?`) : W('Welche Frage passt?', [`Who did ${n} ${g}?`, `Who ${p} ${n}?`, `Who ${n} ${p}?`], `${n} hat jemanden ${d}. Du fragst: Wen?`); }],
    ['Fragen ordnen', 1, 'Reihenfolge: Fragewort – do, does oder did – Person – Verb – Rest.', 'How often do you play tennis?', () => { const w = Z(OHNEI), v = Z(LAUF), f = Z(['Why', 'When', 'How often', 'How long']), d = halb() ? 'did' : w[1] ? 'does' : 'do'; return O(ORDF, [f, d, w[0], v.g, v.rest + '?']); }],
    ['Nicht wahr? Mit is, are, was', 1, '„Nicht wahr?“ heißt im Englischen nach is: isn’t it? Ist der Satz verneint, steht hinten is it?', 'It is cold, isn’t it?', () => { const [n, b, p, r] = Z(ISTEN), v = halb(.3); return v ? W(L, [`${b} ${p}`, `${b}n’t ${p}`, `do ${p}`], `${n} ${b}n’t ${r}, __?`) : W(L, [`${b}n’t ${p}`, `${b} ${p}`, `don’t ${p}`], `${n} ${b} ${r}, __?`); }],
    ['Nicht wahr? Mit allen Verben', 1, 'Nach can steht can’t, nach will steht won’t. Steht nur ein Verb da, nimmst du don’t, doesn’t oder didn’t.', 'You like pizza, don’t you? Tom can swim, can’t he?', () => { const w = Z([['You', 0, 'you'], ['They', 0, 'they'], ...LEUTE]), p = w[2]; if (halb(.4)) { const [m, n, r] = Z(TAGS); return W(L, [`${n} ${p}`, `${m} ${p}`, `${w[1] ? 'doesn’t' : 'don’t'} ${p}`], `${gr(w[0])} ${m} ${r}, __?`); } const v = Z(LAUF.filter(v => v.past !== v.g)), d = halb(); return W(L, [`${d ? 'didn’t' : w[1] ? 'doesn’t' : 'don’t'} ${p}`, `${d ? 'did' : w[1] ? 'does' : 'do'} ${p}`, `${w[1] ? 'isn’t' : 'aren’t'} ${p}`], `${gr(w[0])} ${d ? v.past : form(v, w)} ${v.rest}, __?`); }],
  ];

  // ============================================================ Modalverben
  const KANN = zeilen(`A fish|swim|walk
    A bird|fly|read
    A horse|run fast|fly
    A snake|climb trees|walk
    A baby|cry|drive a car
    A dog|swim|speak English
    A cat|climb trees|fly
    A monkey|climb trees|write emails
    A duck|swim|read books
    An elephant|carry trees|fly
    A mouse|hide in a shoe|lift a car
    A lion|run fast|open a door with a key
    A frog|jump|talk
    A parrot|fly|cook dinner
    A rabbit|jump|sing songs
    A tiger|swim|ride a bike`);
  const MUSS = reihe(`The light is red. You __ stop.|must|mustn’t|needn’t
    You __ use your phone in the test. It is not allowed.|mustn’t|must|needn’t
    Tomorrow is Sunday. You __ get up early.|needn’t|must|mustn’t
    You __ touch that wire. It is dangerous!|mustn’t|must|needn’t
    We have got enough milk. You __ buy any.|needn’t|must|mustn’t
    You __ wear a helmet here. It is the rule.|must|mustn’t|needn’t
    You __ smoke at a petrol station.|mustn’t|must|needn’t
    The bus is free. You __ pay.|needn’t|must|mustn’t
    I feel really ill. I __ see a doctor.|must|mustn’t|needn’t
    You __ park here. It is for the fire brigade.|mustn’t|must|needn’t
    I can walk home. You __ pick me up.|needn’t|must|mustn’t
    You __ be quiet. The baby is asleep.|must|mustn’t|needn’t
    You __ feed the bears. It makes them ill.|mustn’t|must|needn’t
    The dishes are clean. You __ wash them.|needn’t|must|mustn’t
    Passengers __ have a ticket.|must|mustn’t|needn’t
    You __ swim here. The river is too fast.|mustn’t|must|needn’t
    The test is next month. You __ worry now.|needn’t|must|mustn’t
    It is late. The children __ go to bed now.|must|mustn’t|needn’t
    You __ tell anybody. It is a secret!|mustn’t|must|needn’t
    It is warm. You __ take a jacket.|needn’t|must|mustn’t
    In Britain you __ drive on the left.|must|mustn’t|needn’t
    You __ run near the pool. The floor is wet.|mustn’t|must|needn’t
    I know the answer already. You __ help me.|needn’t|must|mustn’t
    The dog is hungry. We __ feed him.|must|mustn’t|needn’t
    You __ open the door to strangers.|mustn’t|must|needn’t
    I have got two pens. You __ give me yours.|needn’t|must|mustn’t
    The film starts in five minutes. We __ hurry.|must|mustn’t|needn’t
    You __ copy from your neighbour in the test.|mustn’t|must|needn’t
    Dinner is ready. You __ cook.|needn’t|must|mustn’t
    You __ wash your hands before you eat.|must|mustn’t|needn’t
    You __ drive without a licence.|mustn’t|must|needn’t
    The door is open. You __ use your key.|needn’t|must|mustn’t
    My bike is broken. I __ repair it.|must|mustn’t|needn’t
    You __ drink this water. It is dirty.|mustn’t|must|needn’t
    Lunch is at school today. You __ make a sandwich.|needn’t|must|mustn’t
    You __ call the police. There has been an accident!|must|mustn’t|needn’t`);
  const RAT = zeilen(`I have got a headache.|drink some water|look at a screen all day
    I am always tired.|go to bed earlier|stay up so late
    My room is a mess.|tidy it up|buy more things
    I have got a test tomorrow.|study a little|go out tonight
    I am very cold.|put on a jacket|open the window
    My tooth hurts.|go to the dentist|eat sweets
    I had a fight with my friend.|say sorry|wait for months
    It is raining.|take an umbrella|wear sandals
    I want to be fit.|do more sport|sit around all day
    I never have any money.|save a little|spend it all at once
    My phone is broken.|take it to a shop|put it in water
    I can’t sleep.|read a book|drink coffee
    I feel sick.|stay at home|go to school
    I am lost.|ask somebody|walk on in the dark
    My dog is getting fat.|walk him more often|give him biscuits
    I am often late.|get up earlier|watch TV in the morning
    I don’t understand this word.|look it up|just guess
    My knee hurts.|rest for a few days|play football
    Somebody sends me nasty messages.|tell an adult|answer them
    I am new in town.|join a club|sit alone at home`);
  const VERM = reihe(`Tom isn’t at school. He __ be ill. (vielleicht)|might|must|can’t
    She has got three cars. She __ be rich. (ganz sicher)|must|might|can’t
    That __ be Ben. Ben is in Spain. (unmöglich)|can’t|must|might
    Take an umbrella. It __ rain later. (vielleicht)|might|must|can’t
    The lights are on. They __ be at home. (ganz sicher)|must|might|can’t
    This __ be my bag. Mine is red. (unmöglich)|can’t|must|might
    I am not sure, but we __ go to Italy. (vielleicht)|might|must|can’t
    You have worked all day. You __ be tired. (ganz sicher)|must|might|can’t
    She __ be hungry. She has just eaten two pizzas. (unmöglich)|can’t|must|might
    Ask Lucy. She __ know the answer. (vielleicht)|might|must|can’t
    He speaks perfect English. He __ be from England. (ganz sicher)|must|might|can’t
    It __ be midnight. The sun is shining! (unmöglich)|can’t|must|might
    My keys __ be in the car. I will look. (vielleicht)|might|must|can’t
    Everybody is wearing a coat. It __ be cold outside. (ganz sicher)|must|might|can’t
    That story __ be true. Nobody can fly. (unmöglich)|can’t|must|might
    We __ come to the party. I will tell you later. (vielleicht)|might|must|can’t
    There is smoke. There __ be a fire. (ganz sicher)|must|might|can’t
    She __ be his mother. She is only twenty. (unmöglich)|can’t|must|might
    The shop __ be open. Let’s have a look. (vielleicht)|might|must|can’t
    Listen to the dog. Somebody __ be at the door. (ganz sicher)|must|might|can’t
    He __ be at work. Today is a holiday. (unmöglich)|can’t|must|might
    Mia __ be late today. The traffic is bad. (vielleicht)|might|must|can’t
    He trains every day. He __ be very fit. (ganz sicher)|must|might|can’t
    This answer __ be right. Two and two is not five. (unmöglich)|can’t|must|might
    Don’t throw it away. We __ need it one day. (vielleicht)|might|must|can’t
    You have won the cup! You __ be very happy. (ganz sicher)|must|might|can’t
    The cat __ be outside. I can see her on the sofa. (unmöglich)|can’t|must|might
    Wait a minute. I __ have a pen in my bag. (vielleicht)|might|must|can’t
    The phone __ be broken. It works perfectly. (unmöglich)|can’t|must|might
    Her hair is wet. She __ be back from the pool. (vielleicht)|might|must|can’t`);
  const TUEN = ['swim', 'stay up late', 'drive a car', 'go out alone', 'play the guitar', 'ride a horse', 'speak French', 'cook dinner', 'wear a uniform', 'work at the weekend', 'leave early', 'use a tablet'];
  const ERSATZ = [['be able to', 'können'], ['be allowed to', 'dürfen'], ['have to', 'müssen']], DAMALS = [['could', 'konnte'], ['couldn’t', 'konnte nicht'], ['had to', 'musste'], ['didn’t have to', 'musste nicht'], ['was allowed to', 'durfte'], ['wasn’t allowed to', 'durfte nicht']];
  const MV = [
    ['can und can’t', 0, 'can heißt „können“, can’t „nicht können“. Die Form ist für alle gleich, auch bei he, she, it.', 'A fish can swim. It can’t walk.', () => { const [n, j, k] = Z(KANN), ja = halb(); return W(L, [ja ? 'can' : 'can’t', ja ? 'can’t' : 'can', 'cans'], `${n} __ ${ja ? j : k}.`); }],
    ['Das Verb nach can und must', 0, 'Nach can, must, should, may und will steht die Grundform: ohne s und ohne to.', 'She can swim. He must go.', () => { const w = Z(WER), v = Z(LAUF); return W(L, [v.g, v.s, 'to ' + v.g], `${gr(w[0])} ${Z(['can', 'must', 'should', 'may', 'can’t', 'shouldn’t', 'mustn’t'])} __ ${v.rest}.`); }],
    ['must, mustn’t, needn’t', 1, 'must: müssen, mustn’t: nicht dürfen, needn’t: nicht müssen. Achtung: mustn’t heißt nicht „nicht müssen“!', 'You must stop. You mustn’t smoke. You needn’t pay.', aus(MUSS)],
    ['should und shouldn’t', 0, 'Mit should gibst du einen Rat: „du solltest“. shouldn’t heißt „du solltest nicht“.', 'You should see a doctor.', () => { const [p, j, k] = Z(RAT), ja = halb(); return W(L, [ja ? 'should' : 'shouldn’t', ja ? 'shouldn’t' : 'should', 'shoulds'], `${p} – You __ ${ja ? j : k}.`); }],
    ['might, must, can’t be', 1, 'So vermutest du etwas: might „vielleicht“, must „ganz sicher“, can’t „unmöglich“.', 'He might be ill. She must be rich.', aus(VERM)],
    ['have to und has to', 0, 'have to heißt „müssen“. Bei he, she, it steht has to. „Nicht müssen“ heißt don’t have to oder doesn’t have to.', 'I have to go. Tom has to help. He doesn’t have to cook.', () => { const w = Z(WER), t = Z(TUEN); return halb() ? W(L, [w[1] ? 'has to' : 'have to', w[1] ? 'have to' : 'has to', w[1] ? 'is to have' : 'having to'], `${gr(w[0])} __ ${t}.`) : W(L, [w[1] ? 'doesn’t have to' : 'don’t have to', w[1] ? 'don’t have to' : 'doesn’t have to', w[1] ? 'hasn’t to' : 'haven’t to'], `${gr(w[0])} __ ${t}. (nicht müssen)`); }],
    ['Ersatzformen nach will', 1, 'can, may und must haben keine Zukunftsform. Dafür nimmst du be able to, be allowed to und have to.', 'I will be able to swim soon.', () => { const [r, d] = Z(ERSATZ), w = Z(WER); return W(L, [r, ...ERSATZ.map(x => x[0]).filter(x => x !== r)], `${Z(['Next year', 'One day', 'Tomorrow', 'Next summer'])} ${w[0]} will __ ${Z(TUEN)}. (${d})`); }],
    ['konnte, musste, durfte', 1, 'Früher: could (konnte), had to (musste), was allowed to (durfte).', 'I could swim. I had to help. I was allowed to go.', () => { const [r, d] = Z(DAMALS), w = Z([['I'], ...LEUTE.filter(n => n[1])]); return W(L, [r, ...ohne(r, DAMALS.map(x => x[0]))], `${Z(['Last year', 'Two years ago', 'At that time'])} ${w[0]} __ ${Z(TUEN)}. (${d})`); }],
  ];

  // ============================================================ Bindewörter
  const UND = reihe(`I like football __ tennis. I play both.|and|but|or
    Tom is small, __ he is very strong.|but|or|so
    Would you like tea __ coffee?|or|but|so
    Mia has got a dog __ two cats.|and|but|or
    The room is nice, __ it is too expensive.|but|or|so
    Is it on the left __ on the right?|or|but|so
    We went home __ had dinner.|and|but|or
    I called you, __ you didn’t answer.|but|or|so
    Do you go by bus __ do you walk?|or|but|so
    She opened the door __ said hello.|and|but|or
    The test was hard, __ I got a good mark.|but|or|so
    Shall we go today __ tomorrow?|or|but|so
    Ben bought bread __ milk.|and|but|or
    I would like to come, __ I have no time.|but|or|so
    Is your brother older __ younger than you?|or|but|so
    Dad is in the kitchen __ Mum is in the garden.|and|or|because
    The phone is old, __ it still works.|but|or|so
    Do you want to win __ lose?|or|but|so
    He took his bag __ left the house.|and|but|or
    I like fish, __ my sister hates it.|but|or|so
    You can pay now __ later.|or|but|so
    My aunt __ my uncle live in Spain.|and|but|or
    It was sunny, __ it was very cold.|but|or|so
    Is the answer true __ false?|or|but|so
    We sang songs __ danced all night.|and|but|or
    She is rich, __ she isn’t happy.|but|or|so
    Hurry up, __ we will miss the bus!|or|but|because
    Come in __ sit down, please.|and|but|or
    I looked everywhere, __ I couldn’t find it.|but|or|so
    Put on a jacket, __ you will be cold.|or|but|because
    My hands __ my feet are cold.|and|but|or
    The shop was open, __ there was no bread.|but|or|so`);
  const GRUND = zeilen(`I was tired|I went to bed early
    it was raining|we stayed at home
    Tom was ill|he didn’t go to school|Tom didn’t go to school|he was ill
    the bus was late|we missed the film
    I was hungry|I made a sandwich
    Mia lost her key|she couldn’t get in|Mia couldn’t get in|she lost her key
    the shop was closed|we had no bread
    it was hot|they went swimming
    Ben studied a lot|he got a good mark|Ben got a good mark|he studied a lot
    my phone was broken|I couldn’t call you
    the baby was asleep|we were very quiet
    she forgot her umbrella|she got wet
    the box was heavy|nobody could lift it|nobody could lift the box|it was heavy
    I had no money|I couldn’t buy a ticket
    the soup was cold|nobody ate it|nobody ate the soup|it was cold
    the road was closed|we took the train
    he broke his leg|he couldn’t play football
    it was Mia’s birthday|we made a cake
    the music was too loud|the neighbours were angry
    the film was boring|I fell asleep
    we were late|we took a taxi
    the dog was dirty|Dad washed him|Dad washed the dog|he was dirty`);
  const TROTZ = zeilen(`it was raining|we played outside
    she was ill|she went to work
    he is rich|he isn’t happy
    the car is old|it still runs well|the car still runs well|it is old
    I was tired|I couldn’t sleep
    the test was hard|Ben got a good mark
    Tom had a headache|he went to the party|Tom went to the party|he had a headache
    it was very cold|she didn’t wear a coat
    the shoes were expensive|Lucy bought them|Lucy bought the shoes|they were expensive
    we hurried|we missed the bus
    the food was bad|he ate everything
    my grandma is eighty|she rides a bike|my grandma rides a bike|she is eighty
    I called three times|nobody answered
    the water was cold|they went swimming
    he knew the answer|he didn’t say anything
    they played well|they lost the match
    the dog is small|it is very brave|the dog is very brave|it is small
    Mia was afraid|she jumped into the water|Mia jumped into the water|she was afraid
    it was late|the shop was still open
    he broke his arm|he finished the match`);
  const ZEITW = reihe(`__ I came home, my parents were cooking.|When|Until|So
    Wait here __ I come back.|until|while|since
    __ I was reading, my brother was playing.|While|Until|As soon as
    Call me __ you arrive.|as soon as|until|since
    I have known her __ we were five.|since|until|while
    She stayed in bed __ she felt better.|until|since|while
    __ Mum was sleeping, we made breakfast.|While|Until|Since
    I will help you __ I have finished this.|as soon as|while|since
    __ I was six, I learnt to swim.|When|Until|As long as
    We have lived here __ I was born.|since|until|while
    Don’t open the box __ I tell you.|until|since|while
    The phone rang __ I was having a shower.|while|until|since
    __ the rain stops, we will go out.|As soon as|While|Since
    He was very happy __ he won the cup.|when|until|while
    They danced __ the music stopped.|until|since|as soon as
    I haven’t seen him __ he moved away.|since|until|while
    __ Dad was driving, we were singing songs.|While|Until|As soon as
    Turn off the light __ you leave the room.|when|until|since
    Stir the soup __ it is hot.|until|since|while
    __ you were out, somebody called.|While|Until|As soon as
    Ben has been happier __ he changed schools.|since|until|while
    Keep your ticket __ the journey is over.|until|since|as soon as
    Tell me __ dinner is ready.|when|while|since
    __ I see him, I will tell him.|As soon as|While|Since
    You can’t go out __ your homework is done.|until|since|while
    She fell __ she was running.|while|until|since
    My grandpa lived on a farm __ he was young.|when|until|since
    I have felt ill __ I ate that fish.|since|until|while
    We waited __ the doctor came.|until|since|while
    __ I was waiting for the bus, it started to snow.|While|Until|As soon as`);
  const TEXTW = reihe(`First we packed our bags. __, we took the bus. (dann)|Then|However|For example
    I like many sports, __ tennis and judo. (zum Beispiel)|for example|however|therefore
    The hotel was cheap. __, it was very dirty. (jedoch)|However|Therefore|For example
    It was raining. __, we stayed at home. (deshalb)|Therefore|However|For example
    We looked for hours. __, we found the cat. (endlich)|Finally|However|First
    Cars are fast. __, they are bad for the air. (andererseits)|On the other hand|Therefore|First
    The book is funny. __, it is easy to read. (außerdem)|Besides|However|Therefore
    __, I want to talk about my family. (zuerst)|First|Finally|However
    Many animals live here, __ foxes and deer. (zum Beispiel)|for example|therefore|however
    The test was long. __, everybody finished it. (jedoch)|However|Therefore|For example
    He had no ticket. __, he had to pay. (deshalb)|Therefore|However|Besides
    We waited and waited. __, the train arrived. (endlich)|Finally|First|For example
    Wash the apples. __, cut them into pieces. (dann)|Then|However|Besides
    City life is exciting. __, it is very loud. (andererseits)|On the other hand|First|Therefore
    The shop is close. __, it is cheap. (außerdem)|Besides|However|First
    __, turn on the computer. Then open the program. (zuerst)|First|Finally|Besides
    You can help in many ways, __ with your time. (zum Beispiel)|for example|however|therefore
    I studied a lot. __, I got a bad mark. (jedoch)|However|Therefore|First
    The road was closed. __, we took the train. (deshalb)|Therefore|However|For example
    __, I would like to say thank you. (zum Schluss)|Finally|First|However
    A phone is useful. __, it can make you tired. (andererseits)|On the other hand|Therefore|First
    She is a good friend. __, she is very funny. (außerdem)|Besides|However|Therefore
    The food was good. __, we waited for an hour. (jedoch)|However|Therefore|For example
    I was ill. __, I couldn’t come. (deshalb)|Therefore|However|Besides
    Boil the water. __, put in the eggs. (dann)|Then|However|Besides
    Some jobs are dangerous, __ police work. (zum Beispiel)|for example|therefore|however
    __, we visited the castle. Then we had lunch. (zuerst)|First|Finally|However
    Mia called all her friends. __, Ben answered. (endlich)|Finally|First|For example
    Uniforms are practical. __, many pupils hate them. (andererseits)|On the other hand|Therefore|First
    Trains are fast. __, you can read on a train. (außerdem)|Besides|However|First`);
  const BW = [
    ['and, but, or', 0, 'and: und, but: aber, or: oder. Bei but kommt etwas, das du nicht erwartest.', 'He is small, but he is strong.', aus(UND, WORT)],
    ['because oder so', 0, 'Nach because steht der Grund, nach so die Folge.', 'I stayed at home because I was ill. I was ill, so I stayed at home.', () => { const [g, f, f2, g2] = Z(GRUND); return halb() ? W(WORT, ['because', 'so', 'but'], `${gr(f2 || f)} __ ${g2 || g}.`) : W(WORT, ['so', 'because', 'but'], `${gr(g)}, __ ${f}.`); }],
    ['although', 1, 'although heißt „obwohl“. Danach kommt etwas, das eigentlich dagegen spricht.', 'We played outside although it was raining.', () => { const [g, f, f2, g2] = Z(TROTZ); return halb() ? W(WORT, ['Although', 'Because', 'So'], `__ ${g}, ${f}.`) : W(WORT, ['although', 'because', 'so'], `${gr(f2 || f)} __ ${g2 || g}.`); }],
    ['when, while, until, since', 1, 'when: als oder wenn, while: während, until: bis, since: seit, as soon as: sobald', 'Wait until I come back.', aus(ZEITW, WORT)],
    ['however, therefore', 1, 'Mit diesen Wörtern verbindest du Sätze in einem Text: first, then, finally, however, therefore, for example.', 'It was raining. Therefore, we stayed at home.', aus(TEXTW, WORT)],
  ];

  // ============================================================ if-Sätze: Person, Verb (jetzt, mit s falls nötig | früher | dritte Form | Grundform), Rest – Folge: Person, Grundform, früher, dritte Form, Rest
  const WENN = zeilen(`it|rains|rained|rained|rain||we|stay|stayed|stayed|at home
    Tom|misses|missed|missed|miss|the bus|he|walk|walked|walked|to school
    Mia|has|had|had|have|more time|she|visit|visited|visited|her aunt
    you|ask|asked|asked|ask|the teacher|she|help|helped|helped|you
    I|win|won|won|win|a lot of money|I|buy|bought|bought|a boat
    Ben|studies|studied|studied|study|for the test|he|get|got|got|a good mark
    they|leave|left|left|leave|now|they|catch|caught|caught|the train
    we|find|found|found|find|the key|we|open|opened|opened|the box
    the sun|shines|shone|shone|shine||the girls|go|went|gone|swimming
    Lucy|eats|ate|eaten|eat|too much|she|feel|felt|felt|sick
    my phone|breaks|broke|broken|break||I|need|needed|needed|a new one
    Dad|comes|came|come|come|home early|he|cook|cooked|cooked|dinner
    you|tell|told|told|tell|me the truth|I|believe|believed|believed|you
    the dog|sees|saw|seen|see|a cat|it|run|ran|run|away
    I|know|knew|known|know|the answer|I|say|said|said|it
    my friends|invite|invited|invited|invite|me|I|go|went|gone|to the party
    Tom|saves|saved|saved|save|his money|he|buy|bought|bought|a new bike
    we|take|took|taken|take|a taxi|we|arrive|arrived|arrived|in time
    she|forgets|forgot|forgotten|forget|her umbrella|she|get|got|got|wet
    you|speak|spoke|spoken|speak|slowly|Grandma|understand|understood|understood|you
    the shop|closes|closed|closed|close|early|we|have|had|had|no bread
    Ben|trains|trained|trained|train|every day|he|become|became|become|a good player
    I|see|saw|seen|see|Mia|I|give|gave|given|her the book
    they|lose|lost|lost|lose|the match|they|be|were|been|very sad`);
  const mit = (v, r) => r ? `${v} ${r}` : v, wenn = (p, v, r, q, f, rr, vorn) => vorn || /teacher|Mia$/.test(p + r) || /Grandma/.test(q) ? `If ${p} ${mit(v, r)}, ${q} ${mit(f, rr)}.` : /^(he|she|it)$/.test(q) && !/^(she|he|it|you|I)$/.test(p) ? `${gr(p)} ${mit(f, rr)} if ${q} ${mit(v, r)}.` : `${gr(q)} ${mit(f, rr)} if ${p} ${mit(v, r)}.`;
  const IC = [
    ['Wenn es passieren kann: if-Teil', 0, 'Etwas kann wirklich passieren: Im if-Teil steht das simple present. will steht dort nie.', 'If it rains, we will stay at home.', () => { const [p, v, v2, , g, r, q, f, , , rr] = Z(WENN); return W(L, [v, 'will ' + g, 'would ' + g], wenn(p, '__', r, q, 'will ' + f, rr, halb(.6))); }],
    ['Wenn es passieren kann: Folge', 0, 'Im anderen Teil sagst du, was dann passiert: will + Grundform.', 'If it rains, we will stay at home.', () => { const [p, v, , , , r, q, f, f2, , rr] = Z(WENN); return W(L, ['will ' + f, 'would ' + f, f2], wenn(p, v, r, q, '__', rr, halb(.6))); }],
    ['Was wäre, wenn: if-Teil', 1, 'Du stellst dir etwas nur vor: Im if-Teil steht das simple past. would steht dort nie.', 'If I had more time, I would visit you.', () => { const [p, v, v2, , g, r, q, f, , , rr] = Z(WENN); return W(L, [v2, v, 'would ' + g], wenn(p, '__', r, q, 'would ' + f, rr, halb(.6))); }],
    ['Was wäre, wenn: Folge', 1, 'Im anderen Teil steht would + Grundform: „ich würde …“.', 'If I won a lot of money, I would buy a boat.', () => { const [p, , v2, , , r, q, f, f2, , rr] = Z(WENN); return W(L, ['would ' + f, 'will ' + f, f2], wenn(p, v2, r, q, '__', rr, halb(.6))); }],
    ['Zu spät: Was wäre gewesen?', 1, 'Es ist vorbei und nicht mehr zu ändern: if + had + dritte Form, dann would have + dritte Form.', 'If Tom had studied, he would have got a good mark.', () => { const [p, v, , v3, , r, q, f, , f3, rr] = Z(WENN), u = halb(.6); return halb() ? W(L, ['had ' + v3, v, 'would have ' + v3], wenn(p, '__', r, q, 'would have ' + f3, rr, u)) : W(L, ['would have ' + f3, 'will ' + f, 'had ' + f3], wenn(p, 'had ' + v3, r, q, '__', rr, u)); }],
    ['Was bedeutet der Satz?', 1, 'will: Es kann passieren. would: nur vorgestellt. would have: Es ist vorbei.', 'If I had time, I would help. → nur vorgestellt', () => { const [p, v, v2, v3, , r, q, f, , f3, rr] = Z(WENN), a = R(0, 2), M = ['Das kann noch passieren.', 'Das ist nur vorgestellt.', 'Das ist vorbei, man kann es nicht mehr ändern.']; return W('Was bedeutet der Satz?', [M[a], ...M.filter((_, i) => i !== a)], [wenn(p, v, r, q, 'will ' + f, rr, 1), wenn(p, v2, r, q, 'would ' + f, rr, 1), wenn(p, 'had ' + v3, r, q, 'would have ' + f3, rr, 1)][a]); }],
  ];

  // ============================================================ Relativsätze
  const DER = zeilen(`girl|lives next door|is my friend|1|She
    boy|found my keys|is very nice|1|He
    man|repaired our car|is my uncle|1|He
    woman|works in the library|speaks French|1|She
    teacher|helped me|is new here|1|She
    boy|plays the drums|is in my class|1|He
    doctor|looked at my knee|was very friendly|1|She
    girl|won the race|is only ten|1|She
    man|sold us the bike|was very old|1|He
    singer|wrote this song|comes from Wales|1|She
    dog|barks all night|is very small|0|It
    book|is on the table|is mine|0|It
    bus|goes to the station|is always late|0|It
    bike|has a red light|is new|0|It
    film|starts at eight|is for children|0|It
    shop|sells old books|is closed today|0|It
    cake|has nuts in it|tastes great|0|It
    phone|was under the sofa|is broken|0|It
    house|has a green door|is very old|0|It
    train|leaves at six|is full|0|It
    man|drives the school bus|is always friendly|1|He
    woman|lost her dog|is very sad|1|She
    boy|sits next to me|is from Spain|1|He
    girl|broke her arm|is in hospital|1|She
    waiter|brought the soup|was very polite|1|He
    nurse|works at night|is often tired|1|She
    cat|sleeps on my bed|is black|0|It
    key|opens this door|is lost|0|It
    jacket|is on the chair|belongs to Ben|0|It
    tree|stands in our garden|is very tall|0|It
    museum|opens at ten|is free|0|It
    song|is on the radio|is from Spain|0|It`);
  const WHOSE = reihe(`That is the boy __ bike was stolen.|whose|who|which
    The girl __ lives there is my cousin.|who|whose|which
    I know a man __ son is a pilot.|whose|who|which
    This is the shop __ I bought my shoes.|where|which|whose
    The car __ is parked outside is ours.|which|whose|where
    The woman __ dog barks all day is angry.|whose|who|which
    That is the park __ we play football.|where|which|whose
    The people __ work here are friendly.|who|whose|which
    I have got a friend __ mother is a doctor.|whose|who|which
    Is this the room __ you slept?|where|which|whose
    The letter __ came today is for you.|which|whose|where
    He is the player __ shot three goals.|who|whose|which
    The boy __ leg is broken is in hospital.|whose|who|which
    We went back to the café __ we first met.|where|which|whose
    The pen __ is on the floor is Tom’s.|which|whose|where
    My aunt is a woman __ loves animals.|who|whose|which
    There is the girl __ jacket I found.|whose|who|which
    This is the school __ my mum works.|where|which|whose
    The cheese __ is in the fridge smells.|which|whose|where
    She is the singer __ songs I like most.|whose|who|which
    The village __ I was born is very small.|where|which|whose
    Do you know the man __ is waving?|who|whose|which
    The family __ house burnt down needs help.|whose|who|which
    Show me the place __ you found the ring.|where|which|whose
    The machine __ makes coffee is broken.|which|whose|where
    Children __ eat fruit are healthy.|who|whose|which
    I met a boy __ name is Oscar.|whose|who|which
    That is the hotel __ we stayed last year.|where|which|whose
    The story __ won the prize is very sad.|which|whose|where
    The nurse __ looked after me was great.|who|whose|which`);
  const WEGLASS = zeilen(`The film that I saw was great.
    The girl who you met is my sister.
    This is the book which I am reading.
    The man who we asked was friendly.
    The shoes that she bought are too small.
    The cake which Dad made was good.
    The song that they sang was old.
    The boy who Mia likes is in my class.
    The phone which I want is expensive.
    The people who we visited live in Wales.
    The bag that you found is mine.
    The game which we played was fun.`), BLEIBT = zeilen(`The girl who lives here is my sister.
    The film that starts at eight is funny.
    The man who helped us was friendly.
    The book which is on the desk is mine.
    The dog that barks all night is small.
    The boy who plays the drums is nice.
    The bus which goes to town is late.
    The woman who works here is my aunt.
    The phone that is ringing is Ben’s.
    The shop which sells bread is closed.
    The people who live there are old.
    The car that stops here is a taxi.`);
  const RL = [
    ['who oder which', 0, 'Bei Menschen steht who, bei Dingen und Tieren which.', 'the girl who lives here, the book which is on the table', () => { const [n, a, b, m] = Z(DER), ja = m === '1'; return W(WORT, ja ? ['who', 'which', 'what'] : ['which', 'who', 'what'], halb() ? `The ${n} __ ${a} ${b}.` : `That is the ${n} __ ${a}.`); }],
    ['whose und where', 1, 'whose heißt „dessen“ oder „deren“: Da gehört jemandem etwas. where steht bei einem Ort.', 'the boy whose bike is red, the shop where I work', aus(WHOSE, WORT)],
    ['Zwei Sätze verbinden', 1, 'who oder which ersetzt he, she oder it. Das Pronomen fällt also weg.', 'This is the boy. He helped me. → This is the boy who helped me.', () => { const [n, a, , m, p] = Z(DER), r = m === '1' ? 'who' : 'which', f = m === '1' ? 'which' : 'who', s = Z(['This is', 'That is', 'Look at']); return W('Welcher Satz verbindet beides richtig?', [`${s} the ${n} ${r} ${a}.`, `${s} the ${n} ${r} ${p.toLowerCase()} ${a}.`, `${s} the ${n} ${f} ${a}.`], `${s} the ${n}. ${p} ${a}.`); }],
    ['Relativsätze ordnen', 0, 'Der Relativsatz steht direkt hinter dem Wort, das er beschreibt.', 'The girl | who lives next door | is my friend.', () => { const [n, a, b, m] = Z(DER); return O(ORD, [`The ${n}`, `${m === '1' ? 'who' : 'which'} ${a.split(' ')[0]}`, a.split(' ').slice(1).join(' '), `${b}.`]); }],
    ['who und which weglassen', 1, 'Steht nach who, which oder that noch eine Person, kannst du es weglassen: the film (that) I saw.', 'The film I saw was great.', () => W('In welchem Satz kannst du who, which oder that weglassen?', [Z(WEGLASS)[0], ...mix(BLEIBT).slice(0, 2).map(x => x[0])])],
  ];

  // ============================================================ Indirekte Rede
  const SAGT = zeilen(`like|likes|liked|MY dog
    love|loves|loved|MY new bike
    need|needs|needed|help
    play|plays|played|football every day
    want|wants|wanted|a new phone
    know|knows|knew|the answer
    hate|hates|hated|spiders
    live|lives|lived|in London
    work|works|worked|in a shop
    miss|misses|missed|MY friends
    have|has|had|a headache
    feel|feels|felt|ill
    speak|speaks|spoke|three languages
    visit|visits|visited|MY grandma every week`);
  const NUR = LEUTE.filter(n => n[1] || /parents|friends/.test(n[0]));
  const ZURUECK = zeilen(`am tired|was tired|is tired|has been tired
    am hungry|was hungry|is hungry|has been hungry
    am waiting for the bus|was waiting for the bus|is waiting for the bus|waits for the bus
    can swim|could swim|can swim|swam
    can’t find MY key|couldn’t find MY key|can’t find MY key|don’t find MY key
    will call you|would call me|will call me|calls me
    will be late|would be late|will be late|is late
    will help you|would help me|will help me|helps me
    have lost MY bag|had lost MY bag|has lost MY bag|loses MY bag
    have eaten already|had eaten already|has eaten already|eats already
    saw a fox|had seen a fox|sees a fox|has seen a fox
    went to the zoo|had gone to the zoo|goes to the zoo|has gone to the zoo
    bought a car|had bought a car|buys a car|has bought a car
    must go|had to go|must go|has gone
    am reading a book|was reading a book|is reading a book|reads a book
    can speak French|could speak French|can speak French|speak French
    found a ring|had found a ring|finds a ring|has found a ring
    will buy a dog|would buy a dog|will buy a dog|buys a dog`);
  const DREI = ['Tom', 'Mia', 'Ben', 'Lucy', 'My brother', 'My sister', 'My aunt', 'My uncle'], PRO = n => /Tom|Ben|brother|uncle/.test(n) ? 'he' : 'she';
  const ZEITEN = [['today', 'that day'], ['tomorrow', 'the next day'], ['yesterday', 'the day before'], ['now', 'then'], ['here', 'there'], ['last week', 'the week before'], ['next week', 'the following week'], ['tonight', 'that night']];
  const ZSATZ = { today: ['I’m at home', 'was at home'], tomorrow: ['I’ll come back', 'would come back'], yesterday: ['I saw Sam', 'had seen Sam'], now: ['I’m busy', 'was busy'], here: ['I like it', 'liked it'], 'last week': ['I was ill', 'had been ill'], 'next week': ['I’ll be in Rome', 'would be in Rome'], tonight: ['I’ll stay up late', 'would stay up late'] };
  const FRAGT = zeilen(`Do you like pizza?|if I liked pizza|if I like pizza|did I like pizza
    Where do you live?|where I lived|where did I live|where do I live
    Can you swim?|if I could swim|could I swim|that I can swim
    What is your name?|what my name was|what was my name|what my name
    Are you tired?|if I was tired|was I tired|that I am tired
    When does the film start?|when the film started|when did the film start|when does the film start
    Have you got a dog?|if I had a dog|had I got a dog|that I have a dog
    Why are you sad?|why I was sad|why was I sad|why am I sad
    Do you play football?|if I played football|did I play football|that I play football
    How old are you?|how old I was|how old was I|how old am I
    Will you help me?|if I would help|would I help|that I will help
    Where is the station?|where the station was|where was the station|where is the station
    Do you speak English?|if I spoke English|did I speak English|that I speak English
    What do you want?|what I wanted|what did I want|what do I want
    Is it raining?|if it was raining|was it raining|that it rains
    Who is that man?|who that man was|who was that man|who is that man
    Did you see Mia?|if I had seen Mia|had I seen Mia|did I see Mia
    How do you get to school?|how I got to school|how did I get to school|how do I get to school
    Can you drive?|if I could drive|could I drive|that I can drive
    What time is it?|what time it was|what time was it|what time is it`);
  const IR = [
    ['says: Wer ist gemeint?', 0, 'Erzählst du weiter, was jemand sagt, wird aus I he oder she und aus my his oder her.', 'Tom: “I like my dog.” → Tom says that he likes his dog.', () => { const w = Z(NUR), [g, s, , r] = Z(SAGT), p = w[2], n = gr(w[0]), m = MEIN[p], v = w[1] ? s : g, q = x => r.replace('MY', x), a = { he: 'she', she: 'he', they: 'we' }[p]; return W(SATZ, [`${n} ${w[1] ? 'says' : 'say'} that ${p} ${v} ${q(m)}.`, `${n} ${w[1] ? 'says' : 'say'} that I ${g} ${q('my')}.`, `${n} ${w[1] ? 'says' : 'say'} that ${a} ${a === 'we' ? g : s} ${q({ he: 'his', she: 'her', we: 'our' }[a])}.`], w[1] ? `${n}: “I ${g} ${q('my')}.”` : `${n}: “We ${g} ${q('our')}.”`); }],
    ['said: Aus heute wird früher', 0, 'Steht vorn said, rückt das Verb eine Zeit zurück: like wird liked.', 'Tom: “I need help.” → Tom said that he needed help.', () => { const n = Z(DREI), p = PRO(n), [g, s, v, r] = Z(SAGT), m = r.replace('MY', MEIN[p]); return W(L, [v, g, v === 'had' ? 'having' : 'will ' + g], `${n}: “I ${g} ${r.replace('MY', 'my')}.” → ${gr(p)} said that ${p} __ ${m}.`); }],
    ['said: Alle Zeiten', 1, 'am wird was, will wird would, can wird could. Aus dem simple past und aus have wird had + dritte Form.', 'Mia: “I will help you.” → Mia said that she would help me.', () => { const n = Z(DREI), p = PRO(n), m = MEIN[p], [d, r, a, b] = Z(ZURUECK), q = x => x.replace('MY', m); return W(SATZ, [r, a, b].map(x => `${n} said that ${p} ${q(x)}.`), `${n}: “I ${d.replace('MY', 'my')}.”`); }],
    ['Zeit- und Ortswörter', 1, 'Später erzählt passt „heute“ nicht mehr: today wird that day, tomorrow the next day, here wird there.', 'Mia: “I’ll come tomorrow.” → She said she would come the next day.', () => { const n = Z(DREI), p = PRO(n), [h, d] = Z(ZEITEN), [x, y] = ZSATZ[h]; return W(L, [d, ...ohne(d, ZEITEN.map(z => z[1]))], `${n}: “${x} ${h}.” → ${gr(p)} said that ${p} ${y} __.`); }],
    ['say oder tell', 0, 'Nach tell steht immer, wem du etwas sagst: He told me. Nach say nicht: He said.', 'He told me that he was ill. He said that he was ill.', () => { const n = Z(DREI), p = PRO(n), o = Z(['me', 'us', 'the teacher', 'her mum', 'his friends', 'the doctor'].filter(x => p === 'he' ? !/^her/.test(x) : !/^his/.test(x))), x = Z(['was ill', 'needed help', 'was tired', 'had no time', 'liked the film', 'wanted to go home']); return halb() ? W(L, ['told', 'said', 'talked'], `${n} __ ${o} that ${p} ${x}.`) : W(L, ['said', 'told', 'talked'], `${n} __ that ${p} ${x}.`); }],
    ['Fragen weitererzählen', 1, 'In der indirekten Frage steht wieder zuerst die Person, dann das Verb. Ohne Fragewort steht if (ob).', '“Where do you live?” → She asked me where I lived.', () => { const [f, ...xs] = Z(FRAGT), n = Z(DREI); return W(L, xs, `${n}: “${f}” → ${gr(PRO(n))} asked me __.`); }],
    ['Bitten und Befehle', 1, 'Aus einer Aufforderung wird told me to + Grundform. Verneint: told me not to.', '“Close the door!” → She told me to close the door.', () => { const n = Z(DREI), nein = halb(.4), [v, r] = Z((nein ? TUNICHT.filter(x => !/\./.test(x[1])) : TU.filter(x => !(/teacher/.test(n) && /teacher/.test(x[1])) && !(/sister/.test(n) && /sister/.test(x[1]))))), g = v.toLowerCase(), y = r.replace('your', 'my').replace(/\bme\b/, PRO(n) === 'he' ? 'him' : 'her'); return nein ? W(L, [`not to ${g}`, `to don’t ${g}`, `don’t ${g}`], `${n}: “Don’t ${g} ${r}!” → ${gr(PRO(n))} told me __ ${y}.`) : W(L, [`to ${g}`, `that I ${g}`, g], `${n}: “${v} ${r}!” → ${gr(PRO(n))} told me __ ${y}.`); }],
  ];

  // ============================================================ Passiv: Sache | 1 = eine | Grundform, mit s, früher, dritte Form | Rest heute | Rest früher | Täter | Täter Einzahl
  const PASS = zeilen(`The windows|0|clean|cleans|cleaned|cleaned|every week|yesterday|my dad|1
    The letter|1|write|writes|wrote|written|every month|last week|the teacher|1
    English|1|speak|speaks|spoke|spoken|in many countries|at the meeting|my aunt|1
    The cars|0|build|builds|built|built|in this factory|in 1990|the company|1
    The grass|1|cut|cuts|cut|cut|every Saturday|last Saturday|my brother|1
    The cake|1|make|makes|made|made|in our kitchen|this morning|my grandma|1
    The dog|1|feed|feeds|fed|fed|every morning|an hour ago|Mia|1
    The flowers|0|buy|buys|bought|bought|in spring|on Sunday|the woman|1
    The songs|0|sing|sings|sang|sung|at every concert|at the party|the children|0
    The house|1|paint|paints|painted|painted|every ten years|last summer|my uncle|1
    The bikes|0|repair|repairs|repaired|repaired|in this shop|two days ago|Tom|1
    The pizza|1|bring|brings|brought|brought|to our door|at seven|a young man|1
    The match|1|watch|watches|watched|watched|all over the world|last Sunday|thousands of people|0
    The doors|0|lock|locks|locked|locked|at six|at nine|the teacher|1
    The room|1|use|uses|used|used|every day|yesterday|our class|1
    The apples|0|pick|picks|picked|picked|in September|last week|the workers|0
    The newspaper|1|deliver|delivers|delivered|delivered|every morning|at seven|a girl|1
    The eggs|0|collect|collects|collected|collected|every morning|this morning|the farmer|1
    The photos|0|take|takes|took|taken|at every party|on the beach|Lucy|1
    The bread|1|bake|bakes|baked|baked|every night|this morning|the baker|1
    The food|1|cook|cooks|cooked|cooked|at noon|at noon|my grandpa|1
    The plates|0|wash|washes|washed|washed|after every meal|after dinner|my sister|1
    The tickets|0|check|checks|checked|checked|on the train|on the train|a tall man|1
    The story|1|tell|tells|told|told|at bedtime|last night|Grandma|1
    The room|1|tidy|tidies|tidied|tidied|every Saturday|last Saturday|my brother|1
    The bins|0|empty|empties|emptied|emptied|on Mondays|on Monday|two men|0
    The horses|0|brush|brushes|brushed|brushed|every evening|yesterday|the girls|0
    The goals|0|count|counts|counted|counted|after the game|after the game|the teacher|1
    The music|1|choose|chooses|chose|chosen|before every party|last week|the girls|0
    The parcels|0|send|sends|sent|sent|every day|yesterday|my aunt|1
    The trees|0|plant|plants|planted|planted|in autumn|in 2020|our class|1
    The pictures|0|draw|draws|drew|drawn|in the art lesson|on Tuesday|the children|0
    The fish|1|catch|catches|caught|caught|early in the morning|at the lake|my uncle|1
    The animals|0|visit|visits|visited|visited|at the weekend|in May|many people|0
    The suitcase|1|carry|carries|carried|carried|to the room|to the room|a young woman|1
    The tea|1|drink|drinks|drank|drunk|in the afternoon|at four|Dad|1`);
  const DRITTE = reihe(`The bridge was __ in 1890. (build)|built
    My bike was __ last night. (steal)|stolen
    The book was __ by a young woman. (write)|written
    The window was __ yesterday. (break)|broken
    English is __ all over the world. (speak)|spoken
    The thief was __ by the police. (catch)|caught
    These photos were __ in Spain. (take)|taken
    The keys were __ under the sofa. (find)|found
    This cheese is __ from milk. (make)|made
    The dog is __ twice a day. (feed)|fed
    The cars are __ in Asia. (sell)|sold
    The song was __ by a famous band. (sing)|sung
    The letter was __ last week. (send)|sent
    The tree was __ down by my dad. (cut)|cut
    We were __ a funny story. (tell)|told
    The film was __ in our class. (show)|shown
    All the cake was __ at the party. (eat)|eaten
    The goal was __ in the last minute. (score)|scored
    The house was __ in the fire. (destroy)|destroyed
    The room is __ every day. (clean)|cleaned
    The cup was __ by our team. (win)|won
    The car was __ by my aunt. (drive)|driven
    The picture was __ by a child. (draw)|drawn
    The old shoes were __ away. (throw)|thrown
    The money was __ behind the wall. (hide)|hidden
    The test was __ on Monday. (write)|written
    The boxes were __ into the house. (carry)|carried
    The shop is __ at six. (close)|closed
    The jacket was __ on the bus. (forget)|forgotten
    The ball was __ over the fence. (kick)|kicked
    The boy was __ by a dog. (bite)|bitten
    The phone was __ in 1876. (invent)|invented
    The party was __ because of the storm. (stop)|stopped
    The flowers were __ by my brother. (buy)|bought
    The bill was __ by Grandma. (pay)|paid
    The match was __ in the rain. (play)|played`);
  const PA = [
    ['Passiv heute', 0, 'Im Passiv ist nicht wichtig, wer etwas tut. Du brauchst am, is oder are und die dritte Form.', 'The windows are cleaned every week.', () => { const [s, e, g, gs, , p, h] = Z(PASS), b = e === '1' ? 'is' : 'are'; return W(L, [`${b} ${p}`, `${b} ${ing(g)}`, p === g ? `${b} ${g}s` : e === '1' ? gs : g], `${s} __ ${h}. (${g})`); }],
    ['Passiv früher', 0, 'In der Vergangenheit steht was oder were und die dritte Form.', 'The cake was made this morning.', () => { const [s, e, g, , , p, , f] = Z(PASS), b = e === '1' ? 'was' : 'were'; return W(L, [`${b} ${p}`, `${b} ${ing(g)}`, `did ${g}`], `${s} __ ${f}. (${g})`); }],
    ['is, are, was oder were', 0, 'Prüfe zwei Dinge: Eins oder mehrere? Heute oder früher?', 'It is sold every day. They were sold last week.', () => { const [s, e, , , , p, h, f] = Z(PASS), fr = halb(), b = (fr ? ['were', 'was'] : ['are', 'is'])[+e], a = fr ? ['were', 'was'][1 - e] : ['are', 'is'][1 - e]; return W(L, [b, a, fr ? 'has' : 'do'], `${s} __ ${p} ${fr ? f : h}.`); }],
    ['Die dritte Form schreiben', 1, 'Regelmäßig: ‑ed. Die anderen Formen findest du bei „Unregelmäßige Verben“.', 'build – built, write – written', tipp(DRITTE, 'Schreibe die dritte Form.')],
    ['Aktiv oder Passiv', 1, 'Tut die Person selbst etwas? Aktiv. Wird etwas mit ihr oder der Sache gemacht? Passiv.', 'Tom repaired the bike. The bike was repaired by Tom.', () => { const [s, e, g, , v, p, , f, t] = Z(PASS), b = e === '1' ? 'was' : 'were', akt = halb(); return akt ? W(L, [v === p ? v : v, `was ${p}`, `were ${p}`], `${gr(t)} __ ${kl(s)} ${f}. (${g})`) : W(L, [`${b} ${p}`, v === p ? `has ${p}` : v, `${b} ${ing(g)}`], `${s} __ by ${t}. (${g})`); }],
    ['Aus Aktiv wird Passiv', 1, 'Die Sache rückt nach vorn. Dann folgen was oder were und die dritte Form. Mit by sagst du, wer es getan hat.', 'Mia fed the dog. → The dog was fed by Mia.', () => { const [s, e, , , v, p, , , t] = Z(PASS), b = e === '1' ? 'was' : 'were'; return W('Welcher Satz im Passiv passt?', [`${s} ${b} ${p} by ${t}.`, `${gr(t)} was ${p} by ${kl(s)}.`, `${s} ${v === p ? 'has ' + p : v} by ${t}.`], `${gr(t)} ${v} ${kl(s)}.`); }],
    ['Passiv mit will, can, must', 1, 'Nach will, can, must und should steht be und die dritte Form.', 'The bike must be repaired.', () => { const [s, , g, , , p] = Z(PASS); return W(L, [`be ${p}`, `is ${p}`, `be ${ing(g)}`], `${s} ${Z(['will', 'can', 'must', 'should', 'can’t', 'won’t'])} __${Z([' tomorrow', ' today', ' soon', ' here'])}. (${g})`); }],
  ];

  // ============================================================ ‑ing oder to
  const MACHEN = zeilen(`swim|swimming|in the sea
    read|reading|comics
    cook|cooking|dinner
    play|playing|chess
    dance|dancing|to music
    draw|drawing|animals
    write|writing|stories
    sing|singing|songs
    run|running|in the park
    learn|learning|new words
    travel|travelling|by train
    ride|riding|a horse
    bake|baking|cakes
    work|working|in the garden
    drive|driving|a car
    wait|waiting|for the bus`);
  const INGV = [['enjoy', 'enjoys'], ['miss', 'misses'], ['don’t mind', 'doesn’t mind'], ['often practise', 'often practises'], ['have stopped', 'has stopped'], ['have finished', 'has finished'], ['avoid', 'avoids'], ['keep', 'keeps']], TOV = [['want', 'wants'], ['hope', 'hopes'], ['plan', 'plans'], ['would like', 'would like'], ['have decided', 'has decided'], ['need', 'needs'], ['have promised', 'has promised'], ['are learning', 'is learning']];
  const tv = (v, w) => w[0] === 'I' ? v[0].replace('are ', 'am ') : v[w[1] ? 1 : 0], ING2 = [['good at', 'gut in'], ['interested in', ''], ['tired of', ''], ['afraid of', ''], ['bad at', ''], ['proud of', '']];
  const SPASS = ['is fun', 'is not easy', 'is my hobby', 'makes me happy', 'can be boring', 'is good for you', 'is great', 'takes a lot of time'];
  const GI = [
    ['Nach enjoy und stop: -ing', 0, 'Nach enjoy, miss, finish, stop, keep, avoid, practise und don’t mind steht das Verb mit ‑ing.', 'I enjoy reading.', () => { const w = Z(WER), v = Z(INGV), [g, i, r] = Z(MACHEN); return W(VERB, v[0] === 'have stopped' ? [i, g, g + 's'] : [i, 'to ' + g, g], `${gr(w[0])} ${tv(v, w)} __ ${r}.`); }],
    ['Nach want und hope: to', 0, 'Nach want, hope, plan, decide, promise, need, learn und would like steht to + Grundform.', 'I want to go home.', () => { const w = Z(WER), v = Z(TOV.filter(x => x[0] !== 'need')), [g, i, r] = Z(MACHEN); return W(VERB, ['to ' + g, i, g], `${gr(w[0])} ${tv(v, w)} __ ${r}.`); }],
    ['-ing oder to', 1, 'Das erste Verb entscheidet: enjoy + ‑ing, want + to.', 'She enjoys dancing. She wants to dance.', () => { const w = Z(WER), a = halb(), v = Z(a ? INGV.filter(x => x[0] !== 'have stopped') : TOV.filter(x => x[0] !== 'need')), [g, i, r] = Z(MACHEN); return W(VERB, a ? [i, 'to ' + g, g] : ['to ' + g, i, g], `${gr(w[0])} ${tv(v, w)} __ ${r}.`); }],
    ['Nach Präpositionen: -ing', 1, 'Nach at, in, of, for, about und without steht das Verb immer mit ‑ing.', 'She is good at drawing. Thank you for helping me.', () => { const w = Z(WER), [p] = Z(ING2), [g, i, r] = Z(MACHEN); return W(VERB, [i, 'to ' + g, g], `${gr(w[0])} ${be(w)} ${p} __ ${r}.`); }],
    ['-ing am Satzanfang', 1, 'Steht das Verb vorn wie ein Nomen, bekommt es ‑ing: Schwimmen macht Spaß.', 'Swimming is fun.', () => { const [g, i, r] = Z(MACHEN); return W(VERB, [gr(i), gr(g), gr(g) + 's'], `__ ${r} ${Z(SPASS)}.`); }],
    ['want somebody to', 1, '„Ich will, dass du …“ heißt I want you to … Einen Satz mit that gibt es hier nicht.', 'I want you to help me. Mum wants him to cook.', () => { const w = Z(NAMEN.filter(n => n[1])), p = Z(['me', 'you', 'him', 'her', 'us', 'them']), [g, i, r] = Z(MACHEN), v = Z([['wants', 'will'], ['would like', 'möchte']]); return W(L, [`${p} to ${g}`, `that ${{ me: 'I', him: 'he', her: 'she', us: 'we', them: 'they', you: 'you' }[p]} ${g}`, `${p} ${g}`], `${gr(w[0])} ${v[0]} __ ${r}.`); }],
  ];

  Object.assign(global.BT_THEMEN, { sb: bau('sb', 'Satzbau', ['Satzbau', ''], SB), fg: bau('fg', 'Fragen', ['Fragen', ''], FG), mv: bau('mv', 'Modalverben', ['Modalverben', ''], MV), bw: bau('bw', 'Bindewörter', ['Bindewörter', ''], BW), ic: bau('ic', 'if-Sätze', ['if-Sätze', ''], IC), rl: bau('rl', 'Relativsätze', ['Relativsätze', ''], RL), ir: bau('ir', 'Indirekte Rede', ['Indirekte', 'Rede'], IR), pa: bau('pa', 'Passiv', ['Passiv', ''], PA), gi: bau('gi', '-ing oder to', ['-ing', 'oder to'], GI) });
})(typeof window !== 'undefined' ? window : globalThis);
