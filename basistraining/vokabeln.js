/* Basistraining Englisch: Vokabeltrainer für alle Jahrgänge. 15 Themen mit je einer Wortliste in drei Stufen (durch -- getrennt): 1 Grundlagen, 2 Aufbau, 3 Fortgeschritten; die Stufen sieht das Kind nicht.
   Themen wie im Unterricht und in den Lehrplänen; Auswahl, Übersetzungen und Sätze sind selbst geschrieben. Daten gebaut mit englisch_bau/vok/bauen.py.
   Eine Zeile je Wort: englisch | deutsch | Satz mit _ als Lücke | Bild (bilder/en) | weitere richtige Schreibweisen. In eckigen Klammern steht der Teil, den das Kind schreibt: [living] room. */
(function (global) {
  'use strict';
  const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const mix = xs => { const a = xs.slice(); for (let i = a.length - 1; i > 0; i--) { const j = R(0, i); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const DATEN = `
# Schule
ruler|Lineal|I draw a line with my _.|ruler
rubber|Radiergummi|A mistake? Take my _.|rubber|eraser
scissors|Schere|Cut the paper with the _.|scissors
sharpener|Spitzer|My pencil is broken. I need a _.|sharpener
folder|Ordner|Put the worksheet in your _.
[pencil] case|Federmäppchen|My pens are in my _ case.|pencil_case
[exercise] book|Heft|Write the sentence in your _ book.|exercise_book
[glue] stick|Klebestift|Can I have your _ stick, please?|glue_stick
classroom|Klassenzimmer|There are 25 chairs in our _.
library|Bücherei|You can read books in the _.
gym|Turnhalle|We play basketball in the _.
playground|Schulhof|We meet on the _ at break time.
office|Büro|The head teacher is in her _.
toilet|Toilette|Can I go to the _, please?
teacher|Lehrkraft|Our maths _ is very nice.
pupil|Schulkind|Every _ has a tablet.||student
homework|Hausaufgaben|I do my _ in the afternoon.
timetable|Stundenplan|Look at the _. We have art now.||schedule
subject|Schulfach|My favourite _ is music.
lesson|Unterrichtsstunde|The first _ starts at eight.
break|Pause|We eat our sandwiches at _ time.
answer|Antwort|That is the right _.
question|Frage|Can I ask you a _?
mistake|Fehler|There is one _ in your sentence.
pen|Füller, Stift|I write my name with a blue _.
pencil|Bleistift|I draw a cat with a _.|pencil
desk|Schreibtisch|My books are on my _.
[school] bag|Schultasche|I carry my books in my _ bag.|school_bag
page|Seite|Open your books at _ twelve.
class|Klasse|There are 24 pupils in my _.
maths|Mathe|We learn about numbers in _.
art|Kunst|We paint pictures in _.
history|Geschichte|We learn about the past in _.
music|Musik|We sing songs in _.
science|Naturwissenschaft|We do experiments in _.
read|lesen|I _ a book every week.
write|schreiben|Please _ your name here.
learn|lernen|We _ new words every day.
--
exam|Prüfung|I have to study for my _.||test
grade|Note|I got a good _ in maths.||mark
headteacher|Schulleitung|The _ runs the school.||principal
exercise|Übung|Do _ three on page ten.
explain|erklären|Can you _ this word, please?
understand|verstehen|I don’t _ the question.
repeat|wiederholen|Can you _ that, please?
spell|buchstabieren|Can you _ your name?
[school] trip|Schulausflug|We go to the zoo on our _ trip.
[school] uniform|Schuluniform|British pupils wear a _ uniform.
late|zu spät|Hurry up! We are _.
prepare|vorbereiten|I must _ my talk for Monday.
detention|Nachsitzen|He was rude, so he got _.
locker|Schließfach|I put my jacket in my _.
canteen|Mensa|We eat lunch in the _.||cafeteria
improve|verbessern|I want to _ my English.
--
education|Bildung|A good _ is important for a job.
knowledge|Wissen|Reading gives you more _.
university|Universität|She studies law at _.||college
certificate|Zeugnis|You get a _ at the end of the course.
pass|bestehen|I hope I will _ the exam.
fail|durchfallen|If you don’t learn, you will _.
result|Ergebnis|When do we get the exam _?
research|Forschung|She does _ on rare animals.
skill|Fähigkeit|Cooking is a useful _.
experiment|Versuch|The _ in the lab went wrong.
attend|besuchen, teilnehmen|All pupils must _ the lesson.
compulsory|verpflichtend|Maths is _. You must take it.
# Familie und Freunde
parents|Eltern|My _ are Tom and Anna.
sister|Schwester|She is my little _.
brother|Bruder|He is my big _.
aunt|Tante|My _ is my mum’s sister.
uncle|Onkel|My _ is my dad’s brother.
cousin|Cousin, Cousine|My _ is my uncle’s child.
grandparents|Großeltern|My _ are 70 years old.
twin|Zwilling|He looks like me. He is my _.
mother|Mutter|My _ is 40 years old.|mother
father|Vater|My _ is a teacher.|father
grandma|Oma|My _ tells great stories.|grandmother|grandmother
grandpa|Opa|My _ has grey hair.|grandfather|grandfather
baby|Baby|The _ is crying.|baby
child|Kind|She is a happy _.
children|Kinder|They have three _.
friend|Freund, Freundin|Ben is my best _.
pet|Haustier|My _ is a rabbit.
name|Name|What is your _?
age|Alter|Write down your name and _.
--
daughter|Tochter|They have a son and a _.
son|Sohn|They have a daughter and a _.
nephew|Neffe|My brother’s son is my _.
niece|Nichte|My brother’s daughter is my _.
husband|Ehemann|She lives with her _ in Leeds.
wife|Ehefrau|He lives with his _ in York.
relative|Verwandte|We visit a _ in Spain.
stepfather|Stiefvater|Mum’s new husband is my _.||stepdad
neighbour|Nachbar, Nachbarin|Our _ lives next door.||neighbor
teenager|Jugendliche|A _ is between 13 and 19.
adult|Erwachsene|An _ is over 18.||grownup
married|verheiratet|My parents are _.
divorced|geschieden|Her parents are _.
[only] child|Einzelkind|I have no brothers. I am an _ child.
born|geboren|I was _ in Germany.
friendship|Freundschaft|Our _ is very strong.
together|zusammen|We play _ every day.
alone|allein|She lives _ in a small flat.
[look] after|sich kümmern um|I _ after my little brother.
[grow] up|aufwachsen|Children _ up very fast.
wedding|Hochzeit|My aunt wore white at her _.
--
relationship|Beziehung|I have a good _ with my dad.
generation|Generation|My grandparents’ _ had no phones.
childhood|Kindheit|He had a happy _ on a farm.
engaged|verlobt|They are _ and will marry in May.
[single] parent|alleinerziehend|Mum is a _ parent.
[get] along|sich verstehen|I _ along with my sister.
[break] up|sich trennen|They want to _ up after a year.
support|unterstützen|Good friends _ each other.
independent|unabhängig|I want to earn money and be _.
responsible|verantwortlich|Who is _ for the dog?
death|Tod|He was sad after the _ of his cat.
# Zuhause
kitchen|Küche|Dad is cooking in the _.
bathroom|Badezimmer|I brush my teeth in the _.
bedroom|Schlafzimmer|There is a big bed in my _.
[living] room|Wohnzimmer|We watch TV in the _ room.
[dining] room|Esszimmer|We eat dinner in the _ room.
hall|Flur|Your shoes are in the _.
stairs|Treppe|Go up the _ to my room.
garden|Garten|We grow carrots in our _.
shelf|Regal|My books are on the _.|shelf
cupboard|Schrank|The plates are in the _.
mirror|Spiegel|I look at my hair in the _.|mirror
lamp|Lampe|It is dark. Turn on the _.|lamp
chair|Stuhl|Sit down on this _.|chair
carpet|Teppich|The cat sleeps on the soft _.
curtain|Vorhang|Close the _. The sun is too bright.
pillow|Kopfkissen|I put my head on the _.
house|Haus|We live in a big _.
flat|Wohnung|Our _ is on the third floor.||apartment
room|Zimmer|I have my own _.
bed|Bett|I sleep in my _.|bed
table|Tisch|The food is on the _.|table
sofa|Sofa|We sit on the _ and watch TV.|sofa
box|Kiste|My toys are in a big _.
clock|Uhr|The _ on the wall says ten.
key|Schlüssel|I can’t open the door without a _.
big|groß|An elephant is very _.
small|klein|A mouse is very _.
new|neu|My phone is _. I got it today.
old|alt|Grandpa is 80 years _.
--
door|Tür|Please close the _.|door
window|Fenster|Look out of the _.|window
wall|Wand|There is a picture on the _.
roof|Dach|A bird is sitting on the _.
floor|Fußboden|Don’t sit on the cold _.
lift|Aufzug|Take the _ to the fifth floor.||elevator
entrance|Eingang|Meet me at the _ of the shop.
exit|Ausgang|We leave the cinema through the _.
fridge|Kühlschrank|Put the milk in the _.
oven|Backofen|The pizza is in the hot _.
[washing] machine|Waschmaschine|Dirty clothes go in the _ machine.
sink|Waschbecken|Wash your hands in the _.
shower|Dusche|I sing in the _.
heating|Heizung|It’s cold. Turn on the _.
balcony|Balkon|We have flowers on our _.
cellar|Keller|Our old things are in the _.||basement
[clean] up|sauber machen|We _ up after the party.
[move] house|umziehen|We _ house next month.
dirty|schmutzig|My shoes are _ after the rain.
clean|sauber|I washed the plates. They are _.
--
rent|Miete|We pay the _ every month.
furniture|Möbel|Tables and beds are _.
electricity|Strom|Without _ the lamp doesn’t work.
landlord|Vermieter|We pay the money to our _.
comfortable|bequem|This sofa is soft and _.
household|Haushalt|Everyone helps in our _.
ceiling|Zimmerdecke|There is a lamp on the _.
[share] a flat|in einer WG wohnen|Students often _ a flat.
neighbourhood|Wohngegend|We live in a quiet _.
repair|reparieren|Dad can _ the broken door.||fix
# Alltag und Freizeit
[get] up|aufstehen|I _ up at half past six.|get_up
get [dressed]|sich anziehen|I get _ and go to school.
have [breakfast]|frühstücken|I have _ at seven in the morning.|have_breakfast
have [lunch]|zu Mittag essen|We have _ at one o’clock.
have [dinner]|zu Abend essen|We have _ at seven in the evening.
[tidy] up|aufräumen|I _ up my room on Saturdays.
feed|füttern|I _ my rabbit every day.
go to [sleep]|einschlafen|I am tired. I go to _ now.
go [swimming]|schwimmen gehen|We go _ in the lake.|swimming
go [cycling]|Rad fahren gehen|We go _ with our new bikes.
[listen] to music|Musik hören|I _ to music on my phone.
[meet] friends|Freunde treffen|I _ my friends in the park.
[take] photos|Fotos machen|I _ photos with my phone.
play the [guitar]|Gitarre spielen|I can play the _.
draw|zeichnen|I _ pictures of animals.
dance|tanzen|We _ to our favourite song.
play|spielen|We _ football after school.
football|Fußball|We play _ in the park.|football|soccer
[watch] TV|fernsehen|We _ TV in the evening.|watch_tv
have a [shower]|duschen|I have a _ every morning.|have_a_shower
[ride] a bike|Rad fahren|I can _ a bike.
sing|singen|We _ songs at the campfire.
game|Spiel|Chess is a _ for two.
cinema|Kino|We watch a film at the _.
party|Feier|We dance at the _.
weekend|Wochenende|I sleep late at the _.
hobby|Hobby|Reading is my favourite _.
favourite|Lieblings-|Blue is my _ colour.||favorite
work|arbeiten|My parents _ in an office.
--
team|Mannschaft|There are eleven players in our _.
player|Spieler, Spielerin|She is the best _ in our team.
match|Spiel (Sport)|Our team won the football _.||game
coach|Trainer, Trainerin|Our _ shows us how to play.||trainer
member|Mitglied|I am a _ of the chess club.
join|beitreten|Do you want to _ our club?
practise|trainieren|We _ twice a week.||practice
goal|Tor|He scored a _ in the last minute.
birthday|Geburtstag|I am twelve today. It’s my _.|birthday
present|Geschenk|Open your _! It’s a book.||gift
candle|Kerze|There is one _ on the cake.
invite|einladen|I want to _ ten friends to my party.
guest|Gast|Every _ brings some food.
celebrate|feiern|We _ Christmas with our family.
fireworks|Feuerwerk|We watch the _ at midnight.
decorate|schmücken|We _ the room with balloons.
[spare] time|freie Zeit|I paint in my _ time.
[go] for a walk|spazieren gehen|We _ for a walk in the forest.
[have] fun|Spaß haben|We always _ fun together.
[hang] out|abhängen|I _ out with my friends.
climb|klettern|Monkeys can _ trees.
skiing|Skifahren|There is snow. Let’s go _.
riding|Reiten|She has a horse and goes _.
fishing|Angeln|We go _ at the lake.
competition|Wettbewerb|She won first prize in the _.||contest
training|Training|We have football _ on Tuesdays.
winner|Sieger, Siegerin|The _ gets a gold cup.
chess|Schach|In _ you must protect your king.
[wash] the dishes|abspülen|I _ the dishes after dinner.
--
opportunity|Gelegenheit|This is a great _ for you.||chance
audience|Publikum|The _ clapped after the show.
performance|Aufführung|The _ starts at eight.||show
exhibition|Ausstellung|We saw old photos at the _.
volunteer|Freiwillige|She works as a _ without pay.
achieve|erreichen|You can _ your goals.
challenge|Herausforderung|The marathon is a big _.
relax|sich entspannen|I _ on the sofa after work.
entertainment|Unterhaltung|TV is a kind of _.
rehearsal|Probe|The band has a _ before the concert.
[take] part|teilnehmen|I want to _ part in the race.
habit|Gewohnheit|Smoking is a bad _.
# Stadt und Verkehr
church|Kirche|The _ has a tall tower.
castle|Burg|The king lived in a _.
museum|Museum|You can see old things in a _.
market|Markt|We buy fresh fruit at the _.
bakery|Bäckerei|The bread from this _ is great.||baker's, bakers
hospital|Krankenhaus|The doctor works in a _.
[train] station|Bahnhof|There are ten platforms at the _ station.
[swimming] pool|Schwimmbad|We swim in the _ pool.
bridge|Brücke|Walk over the _ to the other side.
corner|Ecke|The shop is on the _ of the street.
road|Straße, Fahrbahn|Look left and right. Then cross the _.||street
crossing|Kreuzung|Stop at the _.||crossroads, intersection
pavement|Gehweg|Walk on the _, not on the road.||sidewalk
[bus] stop|Bushaltestelle|We wait at the _ stop.
[traffic] light|Ampel|The _ light is red. Stop!
bench|Bank zum Sitzen|We sit on a _ in the park.
left|links|The opposite of right is _.
right|rechts|The opposite of left is _.
[straight] on|geradeaus|Don’t turn. Go _ on.
opposite|gegenüber|The bank is _ the school.
between|zwischen|B is _ A and C.
turn|abbiegen|At the corner, _ left.
cross|überqueren|You can _ the river here.
far|weit|Is it _ from here?
plane|Flugzeug|The _ flies to New York.|plane|airplane
train|Zug|The _ is at platform two.|train
ship|Schiff|The _ crosses the ocean.
boat|Boot|We row the _ across the lake.|boat
tram|Straßenbahn|The _ runs through the city.
motorbike|Motorrad|She wears a helmet on her _.||motorcycle
underground|U-Bahn|In London we take the _.||tube, subway
ferry|Fähre|The _ takes cars to the island.
town|kleine Stadt|We live in a small _.
city|Großstadt|London is a very big _.
street|Straße im Ort|My friend lives in the same _.||road
shop|Geschäft|You can buy bread in this _.||store
park|Park|We play football in the _.
bus|Bus|I go to school by _.|bus
car|Auto|Dad drives a red _.|car
bike|Fahrrad|I ride my _ to school.|bike|bicycle
taxi|Taxi|We take a _ to the airport.||cab
village|Dorf|Only 200 people live in our _.
tower|Turm|We climb up the high _.
--
building|Gebäude|The town hall is a big _.
square|Platz|There is a market on the _.
fountain|Brunnen|There is water in the _.
statue|Statue|There is a _ of the king.
harbour|Hafen|Many ships are in the _.||harbor, port
[town] hall|Rathaus|The mayor works in the _ hall.
[police] station|Polizeiwache|The thief is at the _ station.
[post] office|Post|I buy stamps at the _ office.
[car] park|Parkplatz|There are fifty spaces in the _ park.
theatre|Theater|We watch a play at the _.||theater
roundabout|Kreisverkehr|Cars drive in a circle at a _.
traffic|Verkehr|There is a lot of _ on the road.
[cycle] lane|Radweg|I ride my bike on the _ lane.
helicopter|Hubschrauber|A _ can land on a roof.
crowded|überfüllt|The bus is _. I can’t sit down.
--
suburb|Vorort|We live in a _ outside the city.
countryside|ländliche Gegend|There are many farms in the _.
[public] transport|öffentliche Verkehrsmittel|Buses are _ transport.
[traffic] jam|Stau|We were late because of a _ jam.
inhabitant|Einwohner, Einwohnerin|Every _ of the village knows her.
sight|Sehenswürdigkeit|Big Ben is a famous _.
skyscraper|Wolkenkratzer|A _ has over 40 floors.
factory|Fabrik|This _ makes cars.
fuel|Kraftstoff|The car needs _.
[driving] licence|Führerschein|You need a _ licence to drive a car.
pedestrian|Fußgänger, Fußgängerin|A _ walks on the pavement.
area|Gegend|There are no shops in this _.
# Zeit und Wetter
rain|Regen|I am wet from the _.
snow|Schnee|The _ is white and cold.
cloud|Wolke|There is a grey _ in the sky.
storm|Sturm|The _ broke a big tree.
fog|Nebel|I can’t see the road in the _.
wind|Wind|The _ blows my hat away.
ice|Eis|The lake is frozen. Don’t walk on the _.
weather|Wetter|What is the _ like today?
sunny|sonnig|It is _. Take your sunglasses.|sunny
rainy|regnerisch|It is _. Take your umbrella.|rainy
windy|windig|It is _. We can fly a kite.
cloudy|bewölkt|It is _. I can’t see the sun.
cold|kalt|It is _. Put on a warm coat.
hot|heiß|It is _. I want an ice cream.
wet|nass|My shoes are _ from the rain.
dry|trocken|No rain today. It is _.
today|heute|_ is my first day at school.
yesterday|gestern|We were at the zoo _.
tomorrow|morgen|See you _!
morning|Morgen|Good _! Breakfast is ready.
evening|Abend|We watch a film in the _.
week|Woche|There are seven days in a _.
month|Monat|May is my favourite _.
year|Jahr|There are twelve months in a _.
day|Tag|There are 24 hours in a _.
hour|Stunde|There are sixty minutes in an _.
minute|Minute|There are sixty seconds in a _.
night|Nacht|I can see the stars at _.
afternoon|Nachmittag|We play in the _ after school.
spring|Frühling|Flowers grow in _.|spring
summer|Sommer|We swim in the lake in _.|summer
autumn|Herbst|Leaves fall from the trees in _.|autumn|fall
winter|Winter|It is cold and snowy in _.|winter
sun|Sonne|The _ is hot and yellow.
warm|warm|My coat is nice and _.
now|jetzt|Let’s start _.
early|früh|I get up _, at five o’clock.
--
temperature|Temperatur|The _ is 30 degrees.
degree|Grad|It is one _ colder today.
thunderstorm|Gewitter|I am afraid of a _.
foggy|neblig|It is _. I can’t see the road.
stormy|stürmisch|It is _. Trees are falling down.
snowy|verschneit|The mountains are _ in winter.
century|Jahrhundert|A _ is one hundred years.
date|Datum|What is the _ today?
midnight|Mitternacht|The new day starts at _.
soon|bald|Summer is coming _.
later|später|I’m busy now. I will call you _.
ago|vor (zeitlich)|I was in Spain two years _.
season|Jahreszeit|Spring is my favourite _.
[last] week|letzte Woche|We were in Rome _ week.
--
future|Zukunft|Nobody knows what the _ will bring.
past|Vergangenheit|In the _, people had no phones.
decade|Jahrzehnt|A _ is ten years.
climate|Klima|The _ in Africa is hot.
flood|Überschwemmung|After the rain there was a _.
earthquake|Erdbeben|The _ made the houses shake.
drought|Dürre|No rain for months. It’s a _.
lightning|Blitz|I saw the _ and heard the thunder.
forecast|Vorhersage|The weather _ says it will rain.
recently|kürzlich|I moved here _, in May.
meanwhile|inzwischen|I cooked. _ Dad set the table.
# Essen und Trinken
apple|Apfel|The _ is red and sweet.|apple
strawberry|Erdbeere|A _ is small and red.|strawberry
carrot|Karotte|The rabbit eats a _.|carrot
cucumber|Gurke|A _ is long and green.|cucumber
potato|Kartoffel|We make chips from a _.|potato
onion|Zwiebel|I cry when I cut an _.|onion
tomato|Tomate|There is a red _ in the salad.|tomato
cherry|Kirsche|There is a red _ on the cake.|cherry
bread|Brot|I want some _ with cheese.|bread
cheese|Käse|Mice love _.|cheese
butter|Butter|I put _ on my toast.|butter
egg|Ei|I eat a boiled _ for breakfast.|egg
meat|Fleisch|I don’t eat _. I am a vegetarian.
rice|Reis|We eat _ with chicken.
soup|Suppe|I eat my _ with a spoon.|soup
juice|Saft|I drink a glass of orange _.|juice
milk|Milch|Cows give us _.|milk
water|Wasser|I drink a glass of _.|water
tea|Tee|I drink a cup of hot _.|tea
banana|Banane|A _ is long and yellow.|banana
orange|Orange|An _ is round and full of juice.|orange
pear|Birne|A _ is a green or yellow fruit.|pear
cake|Kuchen|There are candles on the _.
[ice] cream|Eis|I eat _ cream in summer.|ice_cream
chicken|Hähnchen|We eat _ and rice.|chicken
fish|Fisch|We eat _ and chips on Fridays.
chips|Pommes|I eat _ with ketchup.|chips|fries
pizza|Pizza|I want a _ with cheese.|pizza
eat|essen|We _ dinner at six.
drink|trinken|I _ water when I am thirsty.
--
recipe|Rezept|I found a _ for apple pie.
bottle|Flasche|I need a _ of water.
sugar|Zucker|Lemonade has a lot of _.
salt|Salz|The soup needs some _.
spoon|Löffel|I eat my yoghurt with a _.
knife|Messer|Cut the bread with a _.
price|Preis|The _ is two pounds.
buy|kaufen|We _ milk at the supermarket.
menu|Speisekarte|Can we see the _, please?
waiter|Kellner|The _ brings our food.
order|bestellen|I’d like to _ a pizza, please.
bill|Rechnung|Can I have the _, please?||check
dessert|Nachtisch|Ice cream is my favourite _.
starter|Vorspeise|We have soup as a _.||appetizer
thirsty|durstig|I am _. Can I have some water?
hungry|hungrig|I am _. When is lunch?
fruit|Obst|Apples and pears are _.
vegetable|Gemüse|A carrot is a _.
sausage|Würstchen|I have a _ with mustard.
ham|Schinken|I like _ and cheese on my bread.
pasta|Nudeln|Spaghetti is a kind of _.||noodles
salad|Salat|I make a _ with tomatoes.
pepper|Pfeffer|I need some salt and _.
biscuit|Keks|I eat a _ with my tea.||cookie
cereal|Müsli|I have _ with milk for breakfast.
plate|Teller|Put the meat on your _.
fork|Gabel|I eat with a knife and _.
cup|Tasse|I want a _ of tea.
glass|Glas|I drink a _ of water.
can|Dose|I open a _ of tomatoes.||tin
bake|backen|We _ a cake for Mum.
--
vegetarian|vegetarisch|I don’t eat meat. I am _.
ingredient|Zutat|Flour is an _ for bread.
meal|Mahlzeit|Lunch is my favourite _.
delicious|köstlich|This cake is _. I want more.
spicy|scharf gewürzt|The curry is hot and _.
fresh|frisch|The bread is _ from the oven.
frozen|tiefgekühlt|The _ peas are in the freezer.
diet|Ernährung|Fruit is part of a healthy _.
bitter|bitter|Black coffee is _.
boil|kochen (Wasser)|You must _ the eggs for six minutes.
fry|braten|You can _ the fish in oil.
mix|mischen|_ the eggs with the flour.
portion|Portion|I want a small _ of rice.
# Körper, Kleidung, Gefühle
head|Kopf|Put your hat on your _.|head
shoulder|Schulter|The parrot sits on his _.
back|Rücken|I carry my school bag on my _.
knee|Knie|I fell and hurt my _.
finger|Finger|She has a ring on her _.
toe|Zeh|My big _ is on my foot.
neck|Hals|A giraffe has a long _.
mouth|Mund|Open your _ and say “Ah”!|mouth
trousers|Hose|These _ are too long for me.|trousers|pants
skirt|Rock|She wears a _ and a T-shirt.|skirt
dress|Kleid|She wears a long blue _.|dress
jacket|Jacke|It’s cold. Put on your _.
gloves|Handschuhe|My hands are warm in my _.|gloves
scarf|Schal|I wear a _ around my neck.|scarf
belt|Gürtel|My jeans are too big. I need a _.
boots|Stiefel|I wear my _ in the snow.|boots
happy|glücklich|It’s my birthday. I am so _!|happy
sad|traurig|She is crying. She is _.|sad
angry|wütend|Dad is _. I broke his phone.|angry
afraid|ängstlich|Don’t be _ of the dog. It’s nice.
tired|müde|I am _. I want to go to bed.|tired
bored|gelangweilt|There is nothing to do. I am _.
proud|stolz|You won! I am _ of you.
nervous|aufgeregt|I have a test today. I am _.
arm|Arm|Your hand is at the end of your _.|arm
leg|Bein|He can stand on one _.|leg
hand|Hand|You have five fingers on one _.|hand
foot|Fuß|I can’t walk. My _ hurts.|foot
eye|Auge|Close one _ and look.|eye
ear|Ohr|I can’t hear with my left _.|ear
nose|Nase|I smell flowers with my _.|nose
hair|Haare|She has long brown _.
shoes|Schuhe|I wear _ on my feet.|shoes
socks|Socken|I put on my _ before my shoes.|socks
hat|Hut|The man has a _ on his head.|hat
coat|Mantel|I wear a long _ in winter.
jumper|Pullover|My woolly _ is warm.|jumper|sweater, pullover
clothes|Kleidung|I put my _ in the wardrobe.
wear|tragen (Kleidung)|I _ jeans and a T-shirt.
--
ill|krank|Ben is _. He stays in bed.||sick
healthy|gesund|Fruit and vegetables are _.
headache|Kopfschmerzen|My head hurts. I have a _.
medicine|Medizin|Take your _ three times a day.
plaster|Pflaster|I cut my finger. I need a _.||band-aid
bandage|Verband|The nurse puts a _ on my arm.
ambulance|Krankenwagen|Call an _! He broke his leg.
pain|Schmerz|I have a _ in my back.
face|Gesicht|Wash your _ in the morning.
stomach|Bauch|I ate too much. My _ hurts.||belly
throat|Hals (innen)|My _ hurts when I speak.
tooth|Zahn|The dentist looks at my bad _.
shirt|Hemd|He wears a white _ and a tie.
trainers|Turnschuhe|I wear _ for sport.||sneakers
pyjamas|Schlafanzug|I wear _ in bed.||pajamas
surprised|überrascht|I was _ by the party.
excited|aufgeregt vor Freude|I am so _ about the trip!
lonely|einsam|I miss my friends. I feel _.
worried|besorgt|Mum is _ when I come home late.
jealous|eifersüchtig|He is _ of her new bike.
smile|lächeln|Please _ for the photo!
cry|weinen|Babies _ when they are hungry.
laugh|lachen|We _ about his joke.
feel|fühlen|I _ sick after the bus ride.
--
injury|Verletzung|He can’t play because of an _.
disease|Krankheit|Malaria is a dangerous _.||illness
treatment|Behandlung|She got _ in hospital.
emergency|Notfall|Call 112 in an _.
fever|Fieber|He is very hot. He has a _.||temperature
cough|Husten|Take this medicine for your _.
breathe|atmen|We need air to _.
embarrassed|verlegen|My face was red. I was _.
disappointed|enttäuscht|I was _ because we lost.
confident|selbstbewusst|She is _ and speaks clearly.
health|Gesundheit|Sport is good for your _.
exhausted|erschöpft|I was _ after the marathon.
# Natur und Umwelt
butterfly|Schmetterling|A _ has colourful wings.
bee|Biene|A _ makes honey.
spider|Spinne|A _ has eight legs.
snail|Schnecke|A _ is very slow and has a house.
hedgehog|Igel|A _ has a lot of spikes.
squirrel|Eichhörnchen|The _ hides nuts in the ground.
mouse|Maus|The cat runs after the _.
frog|Frosch|A green _ jumps into the pond.
tree|Baum|An apple _ stands in our garden.|tree
flower|Blume|A rose is a _.
forest|Wald|There are many trees in a _.||wood, woods
river|Fluss|The Thames is a _ in London.
lake|See|We swim in the _ in summer.
mountain|Berg|We climb the high _.
island|Insel|There is water all around an _.
field|Feld|The farmer works in the _.
dog|Hund|My _ barks at the postman.|dog
cat|Katze|My _ drinks milk and sleeps a lot.|cat
horse|Pferd|She rides a brown _.|horse
bird|Vogel|A _ can fly and sing.
cow|Kuh|A _ gives us milk.|cow
pig|Schwein|A _ is pink and likes mud.|pig
sheep|Schaf|We get wool from a _.|sheep
rabbit|Kaninchen|A _ has long ears.|rabbit
duck|Ente|A _ can swim and fly.|duck
snake|Schlange|A _ has no legs.|snake
animal|Tier|A tiger is a dangerous _.
farm|Bauernhof|Cows and pigs live on a _.
sea|Meer|The _ is deep and blue.||ocean
grass|Gras|Cows eat _.
sky|Himmel|The _ is blue today.
--
environment|Umwelt|We must protect the _.
protect|schützen|We must _ wild animals.
collect|sammeln|We _ rubbish in the park.
recycle|wiederverwerten|We _ paper and glass.
rubbish|Müll|Put your _ in the bin.||trash, garbage, waste
save|sparen|Turn off the light and _ energy.
[turn] off|ausschalten|Please _ off the light.||switch
[throw] away|wegwerfen|Don’t _ away good food.
plant|Pflanze|A _ needs light and water.
leaf|Blatt|A green _ falls from the tree.
nature|Natur|We go hiking and enjoy _.
hill|Hügel|A _ is smaller than a mountain.
coast|Küste|We live near the sea, on the _.
wild|wild|A lion is a _ animal.
fox|Fuchs|A _ has red fur and a long tail.
bear|Bär|A big brown _ eats fish and honey.
wolf|Wolf|A _ looks like a big dog.
insect|Insekt|A bee is an _.
bin|Mülleimer|Put your rubbish in the _.
litter|Abfall auf der Straße|Don’t drop _ in the park.
waste|verschwenden|Don’t _ water.
reuse|wiederverwenden|You can _ this bag again.
--
pollution|Verschmutzung|Cars cause air _.
[climate] change|Klimawandel|The ice melts because of _ change.
endangered|vom Aussterben bedroht|Tigers are an _ species.
extinct|ausgestorben|Dinosaurs are _.
species|Art|There is only one human _.
habitat|Lebensraum|The forest is the _ of the owl.
energy|Energie|The sun gives us _.
renewable|erneuerbar|Wind is a _ kind of energy.
reduce|verringern|We must _ our plastic waste.
destroy|zerstören|Fires _ large forests.
desert|Wüste|There is a lot of sand in the _.
wildlife|Tierwelt|Africa has amazing _.
planet|Planet|Earth is our home _.
damage|Schaden|The storm caused a lot of _.
# Beschreiben
fast|schnell|A racing car is _.||quick
slow|langsam|A snail is very _.
strong|stark|He can lift 100 kilos. He is _.
weak|schwach|I am ill and feel _.
heavy|schwer|I can’t lift this box. It’s too _.
light|leicht|A feather is very _.
loud|laut|Turn the music down. It’s too _.
quiet|leise|Be _! The baby is sleeping.|quiet
beautiful|schön|What a _ picture!
ugly|hässlich|I don’t like it. It is _.
dangerous|gefährlich|Sharks can be _.
expensive|teuer|900 pounds? That’s very _.
cheap|billig|Only one pound? That’s _.
round|rund|A ball is _.
sweet|süß|Sugar is _.
sour|sauer|Lemons are _.
good|gut|This book is _. I like it.
bad|schlecht|The weather is _. It’s raining.
nice|nett|My teacher is very _.
long|lang|A snake is _ and thin.
short|kurz|My hair is _, not long.
tall|groß (Menschen)|He is very _, almost two metres.
young|jung|She is only four. She is very _.
rich|reich|He has lots of money. He is _.
poor|arm|They have no money. They are _.
great|toll|The party was _. I loved it!
red|rot|Tomatoes are _.
yellow|gelb|Bananas are _.
green|grün|Grass is _.
white|weiß|Snow is _.
black|schwarz|The night is _.
--
friendly|freundlich|Our neighbours are _ and say hello.
funny|lustig|He tells good jokes. He is _.
honest|ehrlich|An _ person tells the truth.
brave|mutig|The _ girl saved the dog.
shy|schüchtern|He is _ and doesn’t talk much.
polite|höflich|A _ person says “please”.
rude|unhöflich|Don’t shout at me. That’s _.
patient|geduldig|Be _. It takes some time.
interesting|interessant|I read an _ book about space.
exciting|spannend|The end of the film was _.
boring|langweilig|The film was so _ that I fell asleep.
strange|seltsam|What is that _ noise?||weird, odd
difficult|schwierig|The test was too _ for me.||hard
easy|einfach|The first task was very _.
important|wichtig|Sleep is _ for your body.
wrong|falsch|Two and two is five? That’s _.
clever|klug|She is _ and knows everything.||smart
stupid|dumm|That was a _ idea.
lazy|faul|He is _ and never helps.
busy|beschäftigt|I have no time. I am _.
famous|berühmt|Everybody knows her. She is _.
different|anders|My twin and I are very _.
same|gleich|We have the _ birthday: 4 May.
safe|sicher|Wear a helmet. Then you are _.
full|voll|My glass is _ of milk.
empty|leer|There is nothing in the box. It’s _.
soft|weich|This pillow is very _.
hard|hart|Stones are _.
deep|tief|The lake is ten metres _.
modern|modern|Our new school is very _.
terrible|schrecklich|The food was _. I felt sick.||awful, horrible
--
reliable|zuverlässig|He is always on time. He is _.
creative|kreativ|She is _ and paints great pictures.
selfish|egoistisch|He never shares. He is _.
generous|großzügig|Grandma gave me 50 euros. She is _.
stubborn|stur|He never says sorry. He is _.
ambitious|ehrgeizig|She is _ and wants to win.
curious|neugierig|Cats are _ and look into every box.
necessary|notwendig|Is it _ to bring a passport?
useful|nützlich|A map is _ on a hike.
useless|nutzlos|A phone without power is _.
common|häufig|Smith is a _ name in Britain.
rare|selten|This animal is very _.
impressive|beeindruckend|The view from the top is _.
typical|typisch|Fish and chips is a _ British meal.
# Reisen
beach|Strand|We build sandcastles on the _.
tent|Zelt|We sleep in a _ at the campsite.
suitcase|Koffer|I put my clothes in my _.
passport|Reisepass|Show me your _ at the airport.
airport|Flughafen|The plane lands at the _.
flight|Flug|Our _ to Rome takes two hours.
journey|Reise|The train _ takes three hours.
map|Landkarte|Find the town on the _.
holiday|Urlaub|We are on _ in Italy.||vacation
trip|Ausflug|We go on a _ to the zoo.
hotel|Hotel|We sleep in a _ near the beach.
ticket|Fahrkarte|You need a _ for the train.
country|Land|France is a _ in Europe.
world|Welt|There are seven billion people in the _.
visit|besuchen|We _ my aunt in Hamburg.
travel|reisen|I want to _ around the world.
stay|bleiben|We _ in London for a week.
photo|Foto|I take a _ of the castle.||picture
postcard|Postkarte|I write a _ to Grandma.
camera|Kamera|I take photos with my _.
--
towel|Handtuch|I dry my hair with a _.
toothbrush|Zahnbürste|I clean my teeth with a _.
soap|Seife|Wash your hands with _.
sunglasses|Sonnenbrille|I wear _ in the sun.
umbrella|Regenschirm|It’s raining. Take your _.
torch|Taschenlampe|It’s dark. Where is my _?||flashlight
[sleeping] bag|Schlafsack|I sleep in a _ bag in my tent.
hairbrush|Haarbürste|I need my _ for my long hair.
campsite|Campingplatz|We put up our tent on the _.
[youth] hostel|Jugendherberge|Our class stays at a _ hostel.
luggage|Gepäck|Our _ is in the car.||baggage
pack|packen|I must _ my suitcase tonight.
arrive|ankommen|We _ at the hotel at six.
leave|abfahren|Trains _ from platform three.
border|Grenze|We cross the _ to Poland.
abroad|im Ausland|She lives _, in Canada.
tourist|Tourist, Touristin|The _ takes photos of Big Ben.
sightseeing|Besichtigung|We go _ in London.
guide|Reiseführer, Reiseführerin|Our _ shows us the old town.
foreign|ausländisch|Spanish is a _ language for me.
language|Sprache|English is a world _.
--
destination|Reiseziel|Our holiday _ is Greece.
accommodation|Unterkunft|We need _ for two nights.
departure|Abfahrt|The _ is at nine from platform two.
arrival|Ankunft|We called Mum after our _.
delay|Verspätung|The train has a _ of 20 minutes.
customs|Zoll|They checked our bags at _.
passenger|Fahrgast|Every _ needs a ticket.
adventure|Abenteuer|The trip was an exciting _.
culture|Kultur|I want to learn about their _.
native|einheimisch|Kangaroos are _ to Australia.
discover|entdecken|We want to _ new places.
currency|Währung|The euro is the _ in Germany.
book|buchen|You can _ the hotel online.
# Medien
newspaper|Zeitung|Grandpa reads the _ every day.
magazine|Zeitschrift|I read a _ about horses.
news|Nachrichten|Dad watches the _ on TV at eight.
screen|Bildschirm|My phone has a small _.
password|Passwort|Don’t tell anyone your _.
message|Nachricht|Send me a _ when you are home.
dictionary|Wörterbuch|Look up the word in a _.
download|herunterladen|You can _ the app for free.
phone|Handy|I call my mum with my _.||mobile, telephone
computer|Computer|I play games on my _.
film|Film|We watch a _ at the cinema.||movie
song|Lied|I sing my favourite _.
picture|Bild|There is a _ of a dog in the book.
story|Geschichte|Dad reads me a _ in bed.
letter|Brief|I write a _ to my friend.
call|anrufen|Please _ me tonight.||phone, ring
listen|zuhören|Please _ to your teacher.
look|schauen|_ at this photo!
video|Video|We watch a funny _ online.
headphones|Kopfhörer|I listen to music with my _.
--
website|Webseite|You can find the times on our _.
online|online|I buy my shoes _.
search|suchen|You can _ the word on the internet.
click|anklicken|_ on the green button.
send|schicken|I _ you an email.
upload|hochladen|You can _ your photo here.
comment|Kommentar|Someone wrote a nice _.
[social] media|soziale Medien|Apps for photos are _ media.
channel|Kanal|I watch a sports _ on TV.
series|Serie|This _ has ten episodes.
battery|Akku|My phone is dead. The _ is empty.
charge|aufladen|I must _ my phone.
printer|Drucker|The _ has no paper.
keyboard|Tastatur|I type words on the _.
--
data|Daten|The app collects our _.
privacy|Privatsphäre|Close the door. I need some _.
account|Konto|You need an _ to log in.
hack|hacken|Criminals can _ your account.
fake|gefälscht|This photo is _. It isn’t real.
source|Quelle|Always check the _ of the news.
advertisement|Werbung|I saw an _ for a new phone.||advert, ad
influence|Einfluss|Stars have a big _ on teenagers.
artificial|künstlich|The robot has _ intelligence.
subscribe|abonnieren|_ to my channel!
device|Gerät|A tablet is a useful _.
software|Software|The computer needs new _.
article|Artikel|I read an _ in the newspaper.
[cyber]bullying|Mobbing im Internet|Mean messages online are _bullying.
# Arbeit und Geld
nurse|Pflegekraft|A _ helps ill people in hospital.
farmer|Landwirt, Landwirtin|A _ works with cows and pigs.
firefighter|Feuerwehrkraft|A _ puts out fires.
hairdresser|Friseur, Friseurin|A _ cuts your hair.
cook|Koch, Köchin|A _ makes food in a restaurant.||chef
vet|Tierarzt, Tierärztin|My cat is ill. We go to the _.
engineer|Ingenieur, Ingenieurin|An _ plans machines and bridges.
[police] officer|Polizist, Polizistin|The _ officer stops the thief.
doctor|Arzt, Ärztin|I am ill. I need a _.
actor|Schauspieler, Schauspielerin|An _ plays in films.
singer|Sänger, Sängerin|The _ has a great voice.
driver|Fahrer, Fahrerin|The bus _ stops at the station.
[shop] assistant|Verkäufer, Verkäuferin|The _ assistant finds a bigger size for me.
sell|verkaufen|We _ our old toys online.
pay|bezahlen|You can _ with your card.
euro|Euro|This ice cream costs one _.
cost|kosten|How much does it _?
--
job|Arbeitsstelle|She has a new _ in an office.
money|Geld|I save my pocket _.
earn|verdienen|I _ six pounds an hour.
customer|Kunde, Kundin|The _ wants to buy a coat.
company|Firma|The _ makes cars.
boss|Chef, Chefin|My _ gives me a day off.
experience|Erfahrung|I have some _ with children.
successful|erfolgreich|The shop is _. It makes a lot of money.
mechanic|Mechaniker, Mechanikerin|A _ repairs cars.
electrician|Elektriker, Elektrikerin|An _ repairs our lights.
gardener|Gärtner, Gärtnerin|A _ plants flowers.
carpenter|Tischler, Tischlerin|A _ makes tables from wood.
builder|Bauarbeiter, Bauarbeiterin|A _ builds houses.
lawyer|Anwalt, Anwältin|A _ helps you in court.
journalist|Journalist, Journalistin|A _ writes for a newspaper.
manager|Leiter, Leiterin|The _ runs the hotel.
[pocket] money|Taschengeld|I get five euros _ money a week.
spend|ausgeben|Don’t _ all your money.
bank|Bank|I keep my money in the _.
change|Wechselgeld|Here is your _: two pounds.
deliver|liefern|They _ the pizza to our door.
--
apply|sich bewerben|I want to _ for this job.
application|Bewerbung|I wrote an _ for the job.
[job] interview|Vorstellungsgespräch|I wear a shirt for my _ interview.
internship|Praktikum|I did an _ at a garage.
apprentice|Auszubildende|The _ learns from the master.
employer|Arbeitgeber, Arbeitgeberin|My _ pays me every month.
employee|Angestellte|The _ works 40 hours a week.
colleague|Kollege, Kollegin|I work with a nice _.
salary|Gehalt|She gets a good _ every month.||wage, wages
unemployed|arbeitslos|He lost his job. He is _.
career|Karriere|She has a great _ as a singer.
qualification|Abschluss|You need a _ for this job.
[work] experience|Berufserfahrung|I have no _ experience yet.
debt|Schulden|He borrowed money and is in _.
tax|Steuer|You must pay _ on your income.
retire|in Rente gehen|People often _ at 67.
# Zusammenleben
hello|hallo|_! My name is Tom.||hi
goodbye|auf Wiedersehen|_! See you tomorrow.||bye
please|bitte|Can I have some water, _?
sorry|Entschuldigung|_! I didn’t see you.
thanks|danke|_ for your help!
yes|ja|_, I like it.
people|Leute|There are many _ in the street.
boy|Junge|The _ is called Tim.
girl|Mädchen|The _ is called Lily.
man|Mann|That _ is my uncle.
woman|Frau|That _ is my aunt.
like|mögen|I _ chocolate.
love|lieben|I _ my family.
need|brauchen|I am cold. I _ a jacket.
--
rule|Regel|This is an important _ in our class.
help|helfen|Can you _ me with my bag?
share|teilen|I _ my sandwich with my friend.
respect|respektieren|We _ each other.
argue|streiten|My brothers _ about the TV.
apologise|sich entschuldigen|I was wrong. I want to _.||apologize
promise|versprechen|I _ I will be on time.
trust|vertrauen|I _ you with my secret.
problem|Problem|I have a _. Can you help?
fight|kämpfen|Knights _ with swords.
decide|entscheiden|You must _: tea or coffee?
choose|auswählen|You can _ a colour.
believe|glauben|I don’t _ in ghosts.
hope|hoffen|I _ you feel better soon.
hate|hassen|I _ spiders. They are terrible.
allow|erlauben|My parents don’t _ me to smoke.
forbidden|verboten|Smoking is _ in schools.
lie|lügen|Don’t _ to me. Tell the truth.
truth|Wahrheit|Tell me the _!
secret|Geheimnis|Don’t tell anyone. It’s a _.
crime|Verbrechen|Stealing is a _.
--
law|Gesetz|Everybody must follow the _.
rights|Rechte|All people have the same _.
equal|gleichberechtigt|Men and women are _.
freedom|Freiheit|People fight for peace and _.
peace|Frieden|After the war there was _.
war|Krieg|Many people died in the _.
government|Regierung|The _ makes new laws.
election|Wahl (Politik)|The party won the _.
vote|wählen (Politik)|You can _ when you are 18.
citizen|Bürger, Bürgerin|She is a _ of Canada.
society|Gesellschaft|Everybody is part of our _.
discrimination|Diskriminierung|_ against women is wrong.
racism|Rassismus|We say no to _.
prejudice|Vorurteil|“Girls can’t play football” is a _.
refugee|Flüchtling|The _ left his country in the war.
poverty|Armut|They have no money and live in _.
homeless|obdachlos|He is _ and sleeps in the street.
violence|Gewalt|_ is never the answer.
tolerance|Toleranz|We need more _ and less hate.
# Kleine Wörter
suddenly|plötzlich|It was quiet. _ I heard a scream.
finally|schließlich|After two hours, we _ got home.
before|bevor|Wash your hands _ you eat.
after|nach|We play football _ school.
always|immer|I _ brush my teeth in the morning.
never|nie|I _ eat meat. I am a vegetarian.
sometimes|manchmal|_ I walk, sometimes I take the bus.
often|oft|We _ go to the cinema.
and|und|I have a dog _ a cat.
but|aber|I like tea _ I don’t like coffee.
or|oder|Do you want tea _ juice?
with|mit|I live _ my mum.
in|in|The ball is _ the box.
under|unter|The cat is _ the table.|cat_under
behind|hinter|The dog hides _ the tree.|cat_behind
[next] to|neben|She sits _ to me.|cat_next_to
who|wer|_ is that man?
what|was|_ is your name?
where|wo|_ do you live?
when|wann|_ is your birthday?
why|warum|_ are you sad?
how|wie|_ old are you?
here|hier|Come _, please!
very|sehr|This book is _ good.
too|auch|I like it, _.||also
--
opinion|Meinung|In my _, the film is great.
agree|zustimmen|You are right. I _ with you.
because|weil|I am late _ the bus was late.
advice|Rat|My friend gave me good _.
although|obwohl|I went out _ it was raining.
reason|Grund|What is the _ for your answer?
choice|Wahl|You have a _: tea or juice.
example|Beispiel|Give me an _, please.
without|ohne|I drink tea _ sugar.
during|während|Don’t talk _ the film.
until|bis|The shop is open _ six.||till
since|seit|I have lived here _ 2020.
already|schon|I have _ done my homework.
yet|noch (nicht)|I haven’t eaten _.
still|immer noch|Are you _ in bed?
again|wieder|Say it _, please.
maybe|vielleicht|_ it will rain tomorrow.||perhaps
almost|fast, beinahe|It’s _ midnight.||nearly
enough|genug|We have _ food for everyone.
everybody|alle, jeder|_ likes ice cream.||everyone
nobody|niemand|_ is at home.
something|etwas|I want _ to eat.
nothing|nichts|There is _ in the box.
usually|normalerweise|I _ get up at seven.
through|durch|We walk _ the forest.
against|gegen|We play _ a strong team.
--
however|jedoch|I like it. _, it is expensive.
therefore|deshalb|It was late. _ we went home.
instead|stattdessen|No tea? Take juice _.
unless|es sei denn|I will go _ it rains.
despite|trotz|We went out _ the rain.
according|laut, gemäß|_ to Tom, the film is good.
especially|besonders|I like fruit, _ apples.
probably|wahrscheinlich|It will _ rain tonight.
immediately|sofort|Call the police _!
actually|eigentlich|_, I don’t like fish.
whether|ob|I don’t know _ he is right.
furthermore|außerdem|It’s cheap. _, it looks good.
eventually|nach einiger Zeit|We waited and _ the bus came.
`;
  const wort = (z, id, stufe, liste) => { const [en, de, satz, bild, alt] = z.split('|'), m = /\[(.+?)\]/.exec(en);
    return { id, stufe, liste, g: en.replace(/[[\]]/g, ''), wort: m ? m[1] : en, rahmen: m ? en.replace(m[0], '_') : '_', de, satz: satz || '', bild: bild || '', alt: alt ? alt.split(', ') : [] }; };
  const THEMEN = DATEN.trim().split(/^# /m).filter(Boolean).map((b, t) => { const [name, ...z] = b.trim().split('\n'), woerter = []; let s = 1; z.forEach(l => { if (l === '--') s++; else woerter.push(wort(l, `${t}-${woerter.length}`, s, woerter)); }); return { nr: t + 1, name, woerter }; });
  // Eigene Liste: Paare [englisch, deutsch], z. B. die Wörter der aktuellen Unit. „to“ am Anfang und Klammern zählen nicht mit; geschrieben wird das längste Wort, der Rest steht da
  const eigene = (name, paare) => { const woerter = []; paare.forEach(([e, d]) => { const g = e.trim(), kern = g.replace(/\(.*?\)/g, ' ').replace(/^to /i, '').split(/[;,\/]/)[0].trim() || g, m = (kern.match(/[A-Za-zÄÖÜäöüß]+/g) || []).sort((a, b) => b.length - a.length)[0]; if (!m || m.length > 18) return;
    woerter.push({ id: 'e-' + woerter.length, stufe: 1, liste: woerter, g, wort: m, rahmen: kern === m ? '_' : kern.replace(m, '_'), de: d.trim(), satz: '', bild: '', alt: [] }); }); return { nr: 0, eigen: true, name: name || 'Eigene Liste', woerter }; };
  // Zeilen einlesen: Englisch und Deutsch durch Tabulator, =, – oder ; getrennt
  const lesen = text => text.split('\n').map(z => z.trim()).filter(Boolean).map(z => { const m = /^(.+?)\s*(?:\t+|\s[=–—-]\s|=|–|—|;|\|)\s*(.+)$/.exec(z); return m ? [m[1].trim(), m[2].trim()] : null; });
  const karte = n => ({ h: String(n).replace(/&/g, '&amp;').replace(/</g, '&lt;'), n });
  const wahl = (v, auf, xs, m) => { const o = mix(xs); return { op: 'gs', en: true, v, auf, t: '?', wahl: o.map(karte), l: o.indexOf(xs[0]), k: null, ...m }; };
  // falsche Antworten: Wörter aus der Nachbarschaft in der Liste (gleiches Unterthema), nie mit derselben Bedeutung
  const andere = v => { const i = v.liste.indexOf(v), t = v.de.split(', '), o = [], nah = v.liste.map((x, j) => [Math.abs(i - j) + Math.random() * 5, x]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
    for (const x of nah) if (o.length < 2 && x !== v && !x.de.split(', ').some(d => t.includes(d)) && x.g !== v.g && !o.some(y => y.de === x.de || y.g === x.g)) o.push(x); return o; };
  const TON_DA = false, KLANG = v => v.g;   // Aufnahmen: englisch_bau/ton_vokabeln.json
  const verstehen = v => wahl(v, 'Was bedeutet das Wort?', [v.de, ...andere(v).map(x => x.de)], { text: v.g, ...(TON_DA ? { hoer: v.g } : {}) });
  const waehlen = v => wahl(v, 'Welches Wort passt?', [v.g, ...andere(v).map(x => x.g)], v.bild ? { bild: v.bild } : { text: v.de });
  const schreiben = v => ({ op: 'gs', en: true, v, k: null, auf: 'Schreibe das Wort auf Englisch.', text: v.de, ...(v.bild ? { bild: v.bild } : {}), t: v.rahmen.replace('_', '?'), wort: v.wort, alt: v.alt, l: v.wort, wn: true });
  const satz = v => !v.satz ? schreiben(v) : ({ op: 'gs', en: true, v, k: null, auf: 'Welches Wort fehlt im Satz?', text: v.satz.replace('_', '__'), t: `${v.de}: ?`, wort: v.wort, alt: v.alt, l: v.wort, wn: true });
  const reihe = vs => { const o = []; [1, 2, 3].forEach(s => { const w = vs.filter(v => v.stufe === s); for (let i = 0; i < w.length; i += 12) o.push(...mix(w.slice(i, i + 12))); }); return o; };
  const lernen = vs => { const r = f => mix(vs).map(f); return [...r(verstehen), ...r(waehlen), ...r(schreiben), ...(vs.some(v => v.satz) ? r(satz) : [])]; };
  const checkOutListe = vs => { const a = mix(vs); return a.length > 7 ? a.map((v, i) => i % 2 ? satz(v) : schreiben(v)) : [...a.map(schreiben), ...mix(a).map(v => v.satz ? satz(v) : verstehen(v))]; };
  global.BT_VOK = { vok: true, TON_DA, NAME: 'Vokabeln', KURZ: ['Englische', 'Vokabeln'], EINS: 'Wort', VIELE: 'Wörter', THEMEN, ALLE: THEMEN.flatMap(t => t.woerter), KLANG, eigene, lesen, verstehen, waehlen, schreiben, satz, reihe, lernen, checkOutListe, woerter: () => THEMEN.flatMap(t => t.woerter.map(v => v.g)) };
})(typeof window !== 'undefined' ? window : globalThis);
