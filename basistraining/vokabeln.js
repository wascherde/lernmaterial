/* Basistraining Englisch: Vokabeltrainer. Päckchen mit je acht Wörtern, sortiert nach Themen, die im Unterricht und in den Lehrplänen vorkommen. Zusammenstellung, Übersetzungen und Sätze sind selbst geschrieben.
   Eine Zeile je Wort: englisch | deutsch | Satz mit _ als Lücke | Bild (bilder/en) | weitere richtige Schreibweisen. In eckigen Klammern steht der Teil, den das Kind schreibt: [living] room.
   Gleiche Schnittstelle wie verben.js (PAECK, ueben, checkIn, checkOut …), damit index.html beide Trainer mit denselben Seiten zeigt. */
(function (global) {
  'use strict';
  const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1)), Z = xs => xs[R(0, xs.length - 1)];
  const mix = xs => { const a = xs.slice(); for (let i = a.length - 1; i > 0; i--) { const j = R(0, i); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const G = [
    ['Schule', [
      ['Schulsachen', `
ruler|Lineal|I draw a line with my _.|ruler
rubber|Radiergummi|A mistake? Take my _.|rubber|eraser
scissors|Schere|Cut the paper with the _.|scissors
sharpener|Spitzer|My pencil is broken. I need a _.|sharpener
folder|Ordner|Put the worksheet in your _.
[pencil] case|Federmäppchen|My pens are in my _ case.|pencil_case
[exercise] book|Heft|Write the sentence in your _ book.|exercise_book
[glue] stick|Klebestift|Can I have your _ stick, please?|glue_stick`],
      ['In der Schule', `
classroom|Klassenzimmer|There are 25 chairs in our _.
library|Bücherei|You can read books in the _.
gym|Turnhalle|We play basketball in the _.
playground|Schulhof|We meet on the _ at break time.
office|Büro|The head teacher is in her _.
toilet|Toilette|Can I go to the _, please?
teacher|Lehrkraft|Our maths _ is very nice.
pupil|Schulkind|Every _ has a tablet.||student`],
      ['Im Unterricht', `
homework|Hausaufgaben|I do my _ in the afternoon.
timetable|Stundenplan|Look at the _. We have art now.||schedule
subject|Schulfach|My favourite _ is music.
lesson|Unterrichtsstunde|The first _ starts at eight.
break|Pause|We eat our sandwiches at _ time.
answer|Antwort|That is the right _.
question|Frage|Can I ask you a _?
mistake|Fehler|There is one _ in your sentence.`]]],
    ['Familie', [
      ['Meine Familie', `
parents|Eltern|My _ are Tom and Anna.
sister|Schwester|She is my little _.
brother|Bruder|He is my big _.
aunt|Tante|My _ is my mum’s sister.
uncle|Onkel|My _ is my dad’s brother.
cousin|Cousin, Cousine|My _ is my uncle’s child.
grandparents|Großeltern|My _ are 70 years old.
twin|Zwilling|He looks like me. He is my _.`],
      ['Noch mehr Familie', `
daughter|Tochter|They have a son and a _.
son|Sohn|They have a daughter and a _.
nephew|Neffe|My brother’s son is my _.
niece|Nichte|My brother’s daughter is my _.
husband|Ehemann|She lives with her _ in Leeds.
wife|Ehefrau|He lives with his _ in York.
relative|Verwandte|We visit a _ in Spain.
stepfather|Stiefvater|Mum’s new husband is my _.||stepdad`]]],
    ['Zuhause', [
      ['Räume', `
kitchen|Küche|Dad is cooking in the _.
bathroom|Badezimmer|I brush my teeth in the _.
bedroom|Schlafzimmer|There is a big bed in my _.
[living] room|Wohnzimmer|We watch TV in the _ room.
[dining] room|Esszimmer|We eat dinner in the _ room.
hall|Flur|Your shoes are in the _.
stairs|Treppe|Go up the _ to my room.
garden|Garten|We grow carrots in our _.`],
      ['Möbel und Dinge', `
shelf|Regal|My books are on the _.|shelf
cupboard|Schrank|The plates are in the _.
mirror|Spiegel|I look at my hair in the _.|mirror
lamp|Lampe|It is dark. Turn on the _.|lamp
chair|Stuhl|Sit down on this _.|chair
carpet|Teppich|The cat sleeps on the soft _.
curtain|Vorhang|Close the _. The sun is too bright.
pillow|Kopfkissen|I put my head on the _.`],
      ['Am Haus', `
door|Tür|Please close the _.|door
window|Fenster|Look out of the _.|window
wall|Wand|There is a picture on the _.
roof|Dach|A bird is sitting on the _.
floor|Fußboden|Don’t sit on the cold _.
lift|Aufzug|Take the _ to the fifth floor.||elevator
entrance|Eingang|Meet me at the _ of the shop.
exit|Ausgang|We leave the cinema through the _.`]]],
    ['Alltag und Freizeit', [
      ['Tagesablauf', `
[get] up|aufstehen|I _ up at half past six.|get_up
get [dressed]|sich anziehen|I get _ and go to school.
have [breakfast]|frühstücken|I have _ at seven in the morning.|have_breakfast
have [lunch]|zu Mittag essen|We have _ at one o’clock.
have [dinner]|zu Abend essen|We have _ at seven in the evening.
[tidy] up|aufräumen|I _ up my room on Saturdays.
[feed]|füttern|I _ my rabbit every day.
go to [sleep]|einschlafen|I am tired. I go to _ now.`],
      ['Hobbys', `
go [swimming]|schwimmen gehen|We go _ in the lake.|swimming
go [cycling]|Rad fahren gehen|We go _ with our new bikes.
[listen] to music|Musik hören|I _ to music on my phone.
[meet] friends|Freunde treffen|I _ my friends in the park.
[take] photos|Fotos machen|I _ photos with my phone.
play the [guitar]|Gitarre spielen|I can play the _.
[draw]|zeichnen|I _ pictures of animals.
[dance]|tanzen|We _ to our favourite song.`],
      ['Im Verein', `
team|Mannschaft|There are eleven players in our _.
player|Spieler, Spielerin|She is the best _ in our team.
match|Spiel|Our team won the football _.||game
coach|Trainer, Trainerin|Our _ shows us how to play.||trainer
member|Mitglied|I am a _ of the chess club.
join|beitreten|Do you want to _ our club?
practise|trainieren|We _ twice a week.||practice
goal|Tor|He scored a _ in the last minute.`],
      ['Feiern', `
birthday|Geburtstag|I am twelve today. It’s my _.|birthday
present|Geschenk|Open your _! It’s a book.||gift
candle|Kerze|There is one _ on the cake.
invite|einladen|I want to _ ten friends to my party.
guest|Gast|Every _ brings some food.
celebrate|feiern|We _ Christmas with our family.
fireworks|Feuerwerk|We watch the _ at midnight.
decorate|schmücken|We _ the room with balloons.`]]],
    ['Stadt', [
      ['Orte in der Stadt', `
church|Kirche|The _ has a tall tower.
castle|Burg|The king lived in a _.
museum|Museum|You can see old things in a _.
market|Markt|We buy fresh fruit at the _.
bakery|Bäckerei|The bread from this _ is great.||baker's, bakers
hospital|Krankenhaus|The doctor works in a _.
[train] station|Bahnhof|There are ten platforms at the _ station.
[swimming] pool|Schwimmbad|We swim in the _ pool.`],
      ['Unterwegs', `
bridge|Brücke|Walk over the _ to the other side.
corner|Ecke|The shop is on the _ of the street.
road|Straße|Look left and right. Then cross the _.||street
crossing|Kreuzung|Stop at the _.||crossroads, intersection
pavement|Gehweg|Walk on the _, not on the road.||sidewalk
[bus] stop|Bushaltestelle|We wait at the _ stop.
[traffic] light|Ampel|The _ light is red. Stop!
bench|Bank zum Sitzen|We sit on a _ in the park.`],
      ['Wegbeschreibung', `
left|links|The opposite of right is _.
right|rechts|The opposite of left is _.
[straight] on|geradeaus|Don’t turn. Go _ on.
opposite|gegenüber|The bank is _ the school.
between|zwischen|B is _ A and C.
turn|abbiegen|At the corner, _ left.
cross|überqueren|You can _ the river here.
far|weit|Is it _ from here?`],
      ['Verkehrsmittel', `
plane|Flugzeug|The _ flies to New York.|plane|airplane
train|Zug|The _ is at platform two.|train
ship|Schiff|The _ crosses the ocean.
boat|Boot|We row the _ across the lake.|boat
tram|Straßenbahn|The _ runs through the city.
motorbike|Motorrad|She wears a helmet on her _.||motorcycle
underground|U-Bahn|In London we take the _.||tube, subway
ferry|Fähre|The _ takes cars to the island.`]]],
    ['Zeit und Wetter', [
      ['Das Wetter', `
rain|Regen|I am wet from the _.
snow|Schnee|The _ is white and cold.
cloud|Wolke|There is a grey _ in the sky.
storm|Sturm|The _ broke a big tree.
fog|Nebel|I can’t see the road in the _.
wind|Wind|The _ blows my hat away.
ice|Eis|The lake is frozen. Don’t walk on the _.
weather|Wetter|What is the _ like today?`],
      ['Wie ist das Wetter?', `
sunny|sonnig|It is _. Take your sunglasses.|sunny
rainy|regnerisch|It is _. Take your umbrella.|rainy
windy|windig|It is _. We can fly a kite.
cloudy|bewölkt|It is _. I can’t see the sun.
cold|kalt|It is _. Put on a warm coat.
hot|heiß|It is _. I want an ice cream.
wet|nass|My shoes are _ from the rain.
dry|trocken|No rain today. It is _.`],
      ['Wann?', `
today|heute|_ is my first day at school.
yesterday|gestern|We were at the zoo _.
tomorrow|morgen|See you _!
morning|Morgen|Good _! Breakfast is ready.
evening|Abend|We watch a film in the _.
week|Woche|There are seven days in a _.
month|Monat|May is my favourite _.
year|Jahr|There are twelve months in a _.`]]],
    ['Essen', [
      ['Obst und Gemüse', `
apple|Apfel|The _ is red and sweet.|apple
strawberry|Erdbeere|A _ is small and red.|strawberry
carrot|Karotte|The rabbit eats a _.|carrot
cucumber|Gurke|A _ is long and green.|cucumber
potato|Kartoffel|We make chips from a _.|potato
onion|Zwiebel|I cry when I cut an _.|onion
tomato|Tomate|There is a red _ in the salad.|tomato
cherry|Kirsche|There is a red _ on the cake.|cherry`],
      ['Auf dem Tisch', `
bread|Brot|I want some _ with cheese.|bread
cheese|Käse|Mice love _.|cheese
butter|Butter|I put _ on my toast.|butter
egg|Ei|I eat a boiled _ for breakfast.|egg
meat|Fleisch|I don’t eat _. I am a vegetarian.
rice|Reis|We eat _ with chicken.
soup|Suppe|I eat my _ with a spoon.|soup
juice|Saft|I drink a glass of orange _.|juice`],
      ['Kochen und einkaufen', `
recipe|Rezept|I found a _ for apple pie.
bottle|Flasche|I need a _ of water.
sugar|Zucker|Lemonade has a lot of _.
salt|Salz|The soup needs some _.
spoon|Löffel|I eat my yoghurt with a _.
knife|Messer|Cut the bread with a _.
price|Preis|The _ is two pounds.
buy|kaufen|We _ milk at the supermarket.`],
      ['Im Restaurant', `
menu|Speisekarte|Can we see the _, please?
waiter|Kellner|The _ brings our food.
order|bestellen|I’d like to _ a pizza, please.
bill|Rechnung|Can I have the _, please?||check
dessert|Nachtisch|Ice cream is my favourite _.
starter|Vorspeise|We have soup as a _.||appetizer
thirsty|durstig|I am _. Can I have some water?
hungry|hungrig|I am _. When is lunch?`]]],
    ['Körper und Kleidung', [
      ['Der Körper', `
head|Kopf|Put your hat on your _.|head
shoulder|Schulter|The parrot sits on his _.
back|Rücken|I carry my school bag on my _.
knee|Knie|I fell and hurt my _.
finger|Finger|She has a ring on her _.
toe|Zeh|My big _ is on my foot.
neck|Hals|A giraffe has a long _.
mouth|Mund|Open your _ and say “Ah”!|mouth`],
      ['Kleidung', `
trousers|Hose|These _ are too long for me.|trousers|pants
skirt|Rock|She wears a _ and a T-shirt.|skirt
dress|Kleid|She wears a long blue _.|dress
jacket|Jacke|It’s cold. Put on your _.
gloves|Handschuhe|My hands are warm in my _.|gloves
scarf|Schal|I wear a _ around my neck.|scarf
belt|Gürtel|My jeans are too big. I need a _.
boots|Stiefel|I wear my _ in the snow.|boots`],
      ['Gefühle', `
happy|glücklich|It’s my birthday. I am so _!|happy
sad|traurig|She is crying. She is _.|sad
angry|wütend|Dad is _. I broke his phone.|angry
afraid|ängstlich|Don’t be _ of the dog. It’s nice.
tired|müde|I am _. I want to go to bed.|tired
bored|gelangweilt|There is nothing to do. I am _.
proud|stolz|You won! I am _ of you.
nervous|aufgeregt|I have a test today. I am _.`],
      ['Krank und gesund', `
ill|krank|Ben is _. He stays in bed.||sick
healthy|gesund|Fruit and vegetables are _.
headache|Kopfschmerzen|My head hurts. I have a _.
medicine|Medizin|Take your _ three times a day.
plaster|Pflaster|I cut my finger. I need a _.||band-aid
bandage|Verband|The nurse puts a _ on my arm.
ambulance|Krankenwagen|Call an _! He broke his leg.
pain|Schmerz|I have a _ in my back.`]]],
    ['Natur', [
      ['Kleine Tiere', `
butterfly|Schmetterling|A _ has colourful wings.
bee|Biene|A _ makes honey.
spider|Spinne|A _ has eight legs.
snail|Schnecke|A _ is very slow and has a house.
hedgehog|Igel|A _ has a lot of spikes.
squirrel|Eichhörnchen|The _ hides nuts in the ground.
mouse|Maus|The cat runs after the _.
frog|Frosch|A green _ jumps into the pond.`],
      ['Draußen', `
tree|Baum|An apple _ stands in our garden.|tree
flower|Blume|A rose is a _.
forest|Wald|There are many trees in a _.||wood, woods
river|Fluss|The Thames is a _ in London.
lake|See|We swim in the _ in summer.
mountain|Berg|We climb the high _.
island|Insel|There is water all around an _.
field|Feld|The farmer works in the _.`],
      ['Umwelt', `
environment|Umwelt|We must protect the _.
protect|schützen|We must _ wild animals.
collect|sammeln|We _ rubbish in the park.
recycle|wiederverwerten|We _ paper and glass.
rubbish|Müll|Put your _ in the bin.||trash, garbage, waste
save|sparen|Turn off the light and _ energy.
[turn] off|ausschalten|Please _ off the light.||switch
[throw] away|wegwerfen|Don’t _ away good food.`]]],
    ['Beschreiben', [
      ['Gegenteile', `
fast|schnell|A racing car is _.||quick
slow|langsam|A snail is very _.
strong|stark|He can lift 100 kilos. He is _.
weak|schwach|I am ill and feel _.
heavy|schwer|I can’t lift this box. It’s too _.
light|leicht|A feather is very _.
loud|laut|Turn the music down. It’s too _.
quiet|leise|Be _! The baby is sleeping.|quiet`],
      ['Dinge beschreiben', `
beautiful|schön|What a _ picture!
ugly|hässlich|I don’t like it. It is _.
dangerous|gefährlich|Sharks can be _.
expensive|teuer|900 pounds? That’s very _.
cheap|billig|Only one pound? That’s _.
round|rund|A ball is _.
sweet|süß|Sugar is _.
sour|sauer|Lemons are _.`],
      ['Menschen beschreiben', `
friendly|freundlich|Our neighbours are _ and say hello.
funny|lustig|He tells good jokes. He is _.
honest|ehrlich|An _ person tells the truth.
brave|mutig|The _ girl saved the dog.
shy|schüchtern|He is _ and doesn’t talk much.
polite|höflich|A _ person says “please”.
rude|unhöflich|Don’t shout at me. That’s _.
patient|geduldig|Be _. It takes some time.`],
      ['Meinung sagen', `
interesting|interessant|I read an _ book about space.
exciting|spannend|The end of the film was _.
boring|langweilig|The film was so _ that I fell asleep.
strange|seltsam|What is that _ noise?||weird, odd
difficult|schwierig|The test was too _ for me.||hard
easy|einfach|The first task was very _.
important|wichtig|Sleep is _ for your body.
wrong|falsch|Two and two is five? That’s _.`]]],
    ['Reisen', [
      ['Im Urlaub', `
beach|Strand|We build sandcastles on the _.
tent|Zelt|We sleep in a _ at the campsite.
suitcase|Koffer|I put my clothes in my _.
passport|Reisepass|Show me your _ at the airport.
airport|Flughafen|The plane lands at the _.
flight|Flug|Our _ to Rome takes two hours.
journey|Reise|The train _ takes three hours.
map|Landkarte|Find the town on the _.`],
      ['Koffer packen', `
towel|Handtuch|I dry my hair with a _.
toothbrush|Zahnbürste|I clean my teeth with a _.
soap|Seife|Wash your hands with _.
sunglasses|Sonnenbrille|I wear _ in the sun.
umbrella|Regenschirm|It’s raining. Take your _.
torch|Taschenlampe|It’s dark. Where is my _?||flashlight
[sleeping] bag|Schlafsack|I sleep in a _ bag in my tent.
hairbrush|Haarbürste|I need my _ for my long hair.`]]],
    ['Medien und Arbeit', [
      ['Medien', `
newspaper|Zeitung|Grandpa reads the _ every day.
magazine|Zeitschrift|I read a _ about horses.
news|Nachrichten|Dad watches the _ on TV at eight.
screen|Bildschirm|My phone has a small _.
password|Passwort|Don’t tell anyone your _.
message|Nachricht|Send me a _ when you are home.
dictionary|Wörterbuch|Look up the word in a _.
[download]|herunterladen|You can _ the app for free.`],
      ['Berufe', `
nurse|Pflegekraft|A _ helps ill people in hospital.
farmer|Landwirt, Landwirtin|A _ works with cows and pigs.
firefighter|Feuerwehrkraft|A _ puts out fires.
hairdresser|Friseur, Friseurin|A _ cuts your hair.
cook|Koch, Köchin|A _ makes food in a restaurant.||chef
vet|Tierarzt, Tierärztin|My cat is ill. We go to the _.
engineer|Ingenieur, Ingenieurin|An _ plans machines and bridges.
[police] officer|Polizist, Polizistin|The _ officer stops the thief.`],
      ['Geld und Arbeit', `
job|Arbeitsstelle|She has a new _ in an office.
money|Geld|I save my pocket _.
earn|verdienen|I _ six pounds an hour.
customer|Kunde, Kundin|The _ wants to buy a coat.
company|Firma|The _ makes cars.
boss|Chef, Chefin|My _ gives me a day off.
experience|Erfahrung|I have some _ with children.
successful|erfolgreich|The shop is _. It makes a lot of money.`]]],
    ['Miteinander reden', [
      ['Zusammenleben', `
rule|Regel|This is an important _ in our class.
help|helfen|Can you _ me with my bag?
share|teilen|I _ my sandwich with my friend.
respect|respektieren|We _ each other.
argue|streiten|My brothers _ about the TV.
apologise|sich entschuldigen|I was wrong. I want to _.||apologize
promise|versprechen|I _ I will be on time.
trust|vertrauen|I _ you with my secret.`],
      ['Meinung und Gründe', `
opinion|Meinung|In my _, the film is great.
agree|zustimmen|You are right. I _ with you.
because|weil|I am late _ the bus was late.
advice|Rat|My friend gave me good _.
although|obwohl|I went out _ it was raining.
reason|Grund|What is the _ for your answer?
choice|Wahl|You have a _: tea or juice.
example|Beispiel|Give me an _, please.`],
      ['Geschichten erzählen', `
suddenly|plötzlich|It was quiet. _ I heard a scream.
finally|schließlich|After two hours, we _ got home.
before|bevor|Wash your hands _ you eat.
after|nach|We play football _ school.
always|immer|I _ brush my teeth in the morning.
never|nie|I _ eat meat. I am a vegetarian.
sometimes|manchmal|_ I walk, sometimes I take the bus.
often|oft|We _ go to the cinema.`]]],
  ];
  const TIPPS = ['Sprich jedes Wort laut. Verdecke dann die englische Seite und sprich es auswendig.', 'Male zu jedem Wort im Kopf ein Bild. Das hilft beim Merken.', 'Lerne immer nur vier Wörter auf einmal. Wiederhole sie morgen noch einmal.', 'Bilde zu jedem Wort einen eigenen kurzen Satz.', 'Schreibe schwere Wörter auf Zettel und hänge sie zu Hause auf.', 'Achte beim Schreiben auf Buchstaben, die man nicht hört.'];
  const PAECK = [], GRUPPEN = G.map(([name, ps], g) => ({ name, p: ps.map(([pn, zeilen]) => { const i = PAECK.length;
    PAECK.push({ nr: i + 1, name: pn, gruppe: g, tipp: TIPPS[i % TIPPS.length], verben: zeilen.trim().split('\n').map((z, j) => { const [en, de, satz, bild, alt] = z.split('|'), m = /\[(.+?)\]/.exec(en);
      return { id: i + '-' + j, p: i, g: en.replace(/[[\]]/g, ''), wort: m ? m[1] : en, rahmen: m ? en.replace(m[0], '_') : '_', de, satz, bild: bild || '', alt: alt ? alt.split(', ') : [] }; }) }); return i; }) }));
  const ALLE = PAECK.flatMap(p => p.verben), TON_DA = false;   // Aufnahmen: englisch_bau/ton_vokabeln.json
  const KLANG = v => v.g, karte = n => ({ h: String(n).replace(/&/g, '&amp;'), n });
  const wahl = (v, auf, xs, m) => { const o = mix(xs); return { op: 'gs', en: true, v, auf, t: '?', wahl: o.map(karte), l: o.indexOf(xs[0]), k: null, ...m }; };
  const andere = v => mix(PAECK[v.p].verben.filter(x => x !== v)).slice(0, 2);
  const luecke = s => s.replace('_', '__').replace('__ .', '__.');
  // ---------------- Aufgabenarten: verstehen (Englisch → Deutsch), auswählen (Bild oder Deutsch → Englisch), schreiben, im Satz schreiben
  const verstehen = v => wahl(v, 'Was bedeutet das Wort?', [v.de, ...andere(v).map(x => x.de)], { text: v.g, ...(TON_DA ? { hoer: v.g } : {}) });
  const waehlen = v => wahl(v, 'Welches Wort passt?', [v.g, ...andere(v).map(x => x.g)], v.bild ? { bild: v.bild } : { text: v.de });
  const schreiben = v => ({ op: 'gs', en: true, v, k: null, auf: 'Schreibe das Wort auf Englisch.', text: v.de, ...(v.bild ? { bild: v.bild } : {}), t: v.rahmen.replace('_', '?'), wort: v.wort, alt: v.alt, l: v.wort, wn: true });
  const satz = v => ({ op: 'gs', en: true, v, k: null, auf: 'Welches Wort fehlt im Satz?', text: luecke(v.satz), t: `${v.de}: ?`, wort: v.wort, alt: v.alt, l: v.wort, wn: true });
  const ueben = nr => { const vs = PAECK[nr].verben, r = f => mix(vs).map(f); return [...r(verstehen), ...r(waehlen), ...r(schreiben), ...r(satz)]; };
  // Check In je Thema: drei Wörter je Päckchen (eins verstehen, zwei schreiben)
  const checkIn = g => GRUPPEN[g].p.flatMap(i => { const [a, b, c] = mix(PAECK[i].verben); return [verstehen(a), schreiben(b), satz(c)]; });
  const checkInStand = erg => PAECK.map((p, i) => { const e = erg.filter(a => a.v.p === i), n = e.filter(a => a.richtig).length; return e.length < 3 ? 'offen' : n === 3 ? 'gut' : n ? 'ueben' : 'lernen'; });
  const checkOut = nr => mix(PAECK[nr].verben).map((v, i) => i % 2 ? satz(v) : schreiben(v));
  global.BT_VOK = { vok: true, TON_DA, NAME: 'Vokabeln', KURZ: ['Englische', 'Vokabeln'], PARAM: 'vokabeln', EINS: 'Wort', VIELE: 'Wörter', TITEL: 'Vokabeln', PAECK, GRUPPEN, ALLE, KLANG, verstehen, waehlen, schreiben, satz, ueben, checkIn, checkInStand, checkOut, woerter: () => ALLE.map(v => v.g) };
})(typeof window !== 'undefined' ? window : globalThis);
