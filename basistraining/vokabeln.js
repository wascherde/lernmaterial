/* Basistraining Englisch: Vokabeltrainer für alle Jahrgänge. 20 Themen nach dem hessischen Lehrplan (# Thema), darin Unterthemen (## Unterthema), gut 3.000 Wörter; im Unterthema stehen häufige Wörter zuerst.
   Auswahl, Übersetzungen und Sätze sind selbst geschrieben. Daten gebaut mit englisch_bau/vok/bauen.py.
   Eine Zeile je Wort: englisch | deutsch | Satz mit _ als Lücke | Bild (bilder/en) | weitere richtige Schreibweisen. In eckigen Klammern steht der Teil, den das Kind schreibt: [living] room. */
(function (global) {
  'use strict';
  const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const mix = xs => { const a = xs.slice(); for (let i = a.length - 1; i > 0; i--) { const j = R(0, i); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const DATEN = `
# Schule
## Schulsachen
timetable|Stundenplan|Look at the _. We have art now.||schedule
[school] bag|Schultasche|I carry my books in my _ bag.|school_bag
page|Seite|Open your books at _ twelve.
[exercise] book|Heft|Write the sentence in your _ book.|exercise_book
desk|Schreibtisch|My books are on my _.
pen|Füller, Stift|I write my name with a blue _.
rubber|Radiergummi|A mistake? Take my _.|rubber|eraser
[pencil] case|Federmäppchen|My pens are in my _ case.|pencil_case
pencil|Bleistift|I draw a cat with a _.|pencil
ruler|Lineal|I draw a line with my _.|ruler
[glue] stick|Klebestift|Can I have your _ stick, please?|glue_stick
folder|Ordner|Put the worksheet in your _.
scissors|Schere|Cut the paper with the _.|scissors
marker|Filzstift, Marker|Write on the whiteboard with a _.
textbook|Schulbuch|Open your _ on page 20.
notebook|Notizbuch|I write my ideas in a small _.
sharpener|Spitzer|My pencil is broken. I need a _.|sharpener
crayon|Wachsmalstift|The little boy draws with a _.
blackboard|Tafel|Write the answer on the _ with chalk.
worksheet|Arbeitsblatt|Please fill in this _.
whiteboard|Weißtafel|The teacher writes on the _.
paintbrush|Pinsel|You need a _ and some paint.
## In der Schule
partner|Partner, Partnerin|Work with a _.
group|Gruppe|Work in a _ of four.
office|Büro|The head teacher is in her _.
class|Klasse|There are 24 pupils in my _.
break|Pause|We eat our sandwiches at _ time.
teacher|Lehrkraft|Our maths _ is very nice.
library|Bücherei|You can read books in the _.
gym|Turnhalle|We play basketball in the _.
toilet|Toilette|Can I go to the _, please?
classroom|Klassenzimmer|There are 25 chairs in our _.
pupil|Schulkind|Every _ has a tablet.||student
playground|Schulhof|We meet on the _ at break time.
[school] trip|Schulausflug|We go to the zoo on our _ trip.
late|zu spät|Hurry up! We are _.
[school] uniform|Schuluniform|British pupils wear a _ uniform.
detention|Nachsitzen|He was rude, so he got _.
[boarding] school|Internat|At a _ school you live and sleep there.
locker|Schließfach|I put my jacket in my _.
canteen|Mensa|We eat lunch in the _.||cafeteria
[primary] school|Grundschule|My little sister goes to _ school.
assembly|Schulversammlung|All pupils meet at the morning _.
[secondary] school|weiterführende Schule|After primary comes _ school.
principal|Schulleiter (USA)|In the US the head of a school is a _.
headteacher|Schulleitung|The _ runs the school.||principal
[class]mate|Mitschüler, Mitschülerin|My _mate sits next to me.
attend|besuchen, teilnehmen|All pupils must _ the lesson.
absent|abwesend|Tom is ill. He is _ today.
term|Schulhalbjahr, Trimester|The summer _ starts in April.
staff|Personal, Kollegium|The school _ meet on Monday.
## Fächer
music|Musik|We sing songs in _.
history|Geschichte|We learn about the past in _.
art|Kunst|We paint pictures in _.
science|Naturwissenschaft|We do experiments in _.
subject|Schulfach|My favourite _ is music.
lesson|Unterrichtsstunde|The first _ starts at eight.
maths|Mathe|We learn about numbers in _.
geography|Erdkunde|We look at maps in _.
[physical] education|Sportunterricht|We play football in _ education.
physics|Physik|We learn about electricity in _.
chemistry|Chemie|We mix liquids in _.
biology|Biologie|We learn about plants in _.
## Im Unterricht
idea|Idee|That’s a great _!
question|Frage|Can I ask you a _?
answer|Antwort|That is the right _.
learn|lernen|We _ new words every day.
circle|Kreis|Draw a _ round the right answer.
understand|verstehen|I don’t _ the question.
triangle|Dreieck|A _ has three sides.
practice|Übung|You need more _.
tick|abhaken|_ the right box.
explain|erklären|Can you _ this word, please?
improve|verbessern|I want to _ my English.
correct|korrekt|Is this answer _ or false?
exercise|Übung|Do _ three on page ten.
repeat|wiederholen|Can you _ that, please?
presentation|Vortrag|I must give a _ in class.
underline|unterstreichen|_ the verbs in red.
fill [in]|ausfüllen|Please _ all the empty boxes.
information|Informationen|I need more _ about the trip.
fact|Tatsache|It’s a _ that the earth is round.
study|lernen, studieren|I _ English at university.
project|Projekt|We work on a _ about London.
attention|Aufmerksamkeit|Pay _ to the teacher!
complete|vervollständigen|_ the sentences with the right words.
effort|Mühe, Anstrengung|You must make more _.
copy|abschreiben|Don’t _ from your neighbour!
ability|Können|He has the _ to learn fast.
discussion|Diskussion|We had a long _ about the rules.
task|Aufgabe|This _ is too difficult for me.
detail|Einzelheit|Tell me every _.
discuss|besprechen|We _ the problem in class.
describe|beschreiben|Can you _ the thief?
genius|Genie|Einstein was a _.
intelligent|intelligent|Dolphins are very _ animals.
compare|vergleichen|_ the two pictures.
skill|Fähigkeit|Cooking is a useful _.
experiment|Versuch|The _ in the lab went wrong.
concentrate|sich konzentrieren|I can’t _ with this noise.
research|Forschung|She does _ on rare animals.
debate|Debatte|There was a _ about school uniforms.
## Sprache und Texte
read|lesen|I _ a book every week.
write|schreiben|Please _ your name here.
line|Zeile, Linie|Read the first _ of the text.
dictation|Diktat|We wrote a _ and I made two mistakes.
word|Wort|What does this _ mean?
verb|Verb|“Go” is a _.
translate|übersetzen|Can you _ this into German?
alphabet|Alphabet|There are 26 letters in the _.
meaning|Bedeutung|What is the _ of this word?
noun|Nomen|“Table” is a _.
vocabulary|Wortschatz|I learn new _ every day.
handwriting|Handschrift|I can’t read your _.
pronounce|aussprechen|How do you _ this word?
sentence|Satz|Write a _ with this word.
adjective|Adjektiv|“Green” is an _.
comma|Komma|Put a _ between the two words.
topic|Thema|The _ of my talk is whales.
spell|buchstabieren|Can you _ your name?
essay|Aufsatz|I wrote an _ about my holiday.
paragraph|Absatz|Read the first _ of the text.
title|Titel|What is the _ of the story?
note|Notiz|I made a _ in my book.
text|Text|Read the _ and answer the questions.
chapter|Kapitel|Read the first _ of the book.
introduction|Einleitung|Every essay starts with an _.
quote|zitieren|You can _ a line from the text.
conclusion|Schluss, Fazit|Write a _ at the end of your essay.
translation|Übersetzung|I need a German _ of this text.
phrase|Ausdruck|“Good morning” is a useful _.
passage|Textstelle|Find the _ about the dog.
communicate|sich verständigen|We _ with our hands.
grammar|Grammatik|I know the words but not the _.
summary|Zusammenfassung|Write a short _ of the text.
accent|Akzent|He speaks English with a French _.
dialect|Dialekt|People here speak a strange _.
fluent|fließend|She speaks _ English.
## Tests und Abschluss
mistake|Fehler|There is one _ in your sentence.
homework|Hausaufgaben|I do my _ in the afternoon.
grade|Note|I got a good _ in maths.||mark
prepare|vorbereiten|I must _ my talk for Monday.
revise|den Stoff wiederholen|I must _ for the test.
exam|Prüfung|I have to study for my _.||test
[school] report|Schulzeugnis|I got a good _ report this year.
test|Test|We have a maths _ tomorrow.
university|Universität|She studies law at _.||college
education|Bildung|A good _ is important for a job.
report [card]|Zeugnis (USA)|My report _ says I am good at maths.
result|Ergebnis|When do we get the exam _?
pass|bestehen|I hope I will _ the exam.
knowledge|Wissen|Reading gives you more _.
academic|akademisch|She has a long _ career.
fail|durchfallen|If you don’t learn, you will _.
graduate|Abschluss machen|She wants to _ from school next year.
examination|Prüfung|The final _ takes three hours.
lecture|Vorlesung|The professor gave a _ on physics.
certificate|Zeugnis|You get a _ at the end of the course.
scholarship|Stipendium|She got a _ for her good grades.
curriculum|Lehrplan|Coding is part of the new _.
diploma|Abschlusszeugnis|She got her _ after four years.
tuition|Nachhilfe|He needs extra _ in maths.
college|Hochschule|After school she wants to go to _.
compulsory|verpflichtend|Maths is _. You must take it.
student|Schüler, Studierender|She is a _ at Oxford University.
professor|Professor, Professorin|The _ teaches at a university.
# Familie und Freunde
## Meine Familie
father|Vater|My _ is a teacher.|father
mother|Mutter|My _ is 40 years old.|mother
parents|Eltern|My _ are Tom and Anna.
brother|Bruder|He is my big _.
sister|Schwester|She is my little _.
uncle|Onkel|My _ is my dad’s brother.
pet|Haustier|My _ is a rabbit.
cousin|Cousin, Cousine|My _ is my uncle’s child.
twin|Zwilling|He looks like me. He is my _.
aunt|Tante|My _ is my mum’s sister.
grandma|Oma|My _ tells great stories.|grandmother|grandmother
[only] child|Einzelkind|I have no brothers. I am an _ child.
grandparents|Großeltern|My _ are 70 years old.
grandpa|Opa|My _ has grey hair.|grandfather|grandfather
son|Sohn|They have a daughter and a _.
wife|Ehefrau|He lives with his _ in York.
daughter|Tochter|They have a son and a _.
husband|Ehemann|She lives with her _ in Leeds.
relative|Verwandte|We visit a _ in Spain.
nephew|Neffe|My brother’s son is my _.
[family] tree|Stammbaum|My grandpa made a _ tree.
niece|Nichte|My brother’s daughter is my _.
[half]-sister|Halbschwester|We have the same dad. She is my _-sister.
[mother]-in-law|Schwiegermutter|My wife’s mum is my _-in-law.
[single] parent|alleinerziehend|Mum is a _ parent.
[great]-grandmother|Urgroßmutter|My _-grandmother is 95 years old.
stepfather|Stiefvater|Mum’s new husband is my _.||stepdad
[god]mother|Patin|My _mother gives me great presents.
orphan|Waisenkind|Harry has no parents. He is an _.
ancestor|Vorfahr|My _ came to America in 1850.
grandchild|Enkelkind|Grandma has only one _.
## Alter und Lebensabschnitte
name|Name|What is your _?
children|Kinder|They have three _.
age|Alter|Write down your name and _.
child|Kind|She is a happy _.
baby|Baby|The _ is crying.|baby
born|geboren|I was _ in Germany.
[grow] up|aufwachsen|Children _ up very fast.
adult|Erwachsene|An _ is over 18.||grownup
teenager|Jugendliche|A _ is between 13 and 19.
death|Tod|He was sad after the _ of his cat.
kid|Kind|I played here when I was a _.
[birth] certificate|Geburtsurkunde|Your _ certificate shows where you were born.
youth|Jugend|In his _ he played in a band.
generation|Generation|My grandparents’ _ had no phones.
retired|im Ruhestand|Grandma doesn’t work. She is _.
funeral|Beerdigung|Everybody wore black at the _.
pregnant|schwanger|My aunt is _. The baby comes in May.
grave|Grab|We put flowers on his _.
childhood|Kindheit|He had a happy _ on a farm.
elderly|alt, betagt|Give your seat to _ people.
teenage|jugendlich|She has two _ sons.
grief|Trauer|She was full of _ when he died.
infant|Säugling|An _ can’t walk yet.
adopt|adoptieren|They want to _ a child.
nickname|Spitzname|Elizabeth’s _ is Liz.
widow|Witwe|Her husband died. She is a _.
adulthood|Erwachsenenalter|At 18 you reach _.
inherit|erben|She will _ her grandma’s house.
surname|Nachname|My first name is Tim, my _ is Smith.
puberty|Pubertät|Your body changes in _.
birthplace|Geburtsort|Stratford is Shakespeare’s _.
pensioner|Rentner, Rentnerin|Grandpa stopped working. He is a _.
## Freunde und Streit
friend|Freund, Freundin|Ben is my best _.
together|zusammen|We play _ every day.
alone|allein|She lives _ in a small flat.
friendship|Freundschaft|Our _ is very strong.
[get] along|sich verstehen|I _ along with my sister.
neighbour|Nachbar, Nachbarin|Our _ lives next door.||neighbor
guy|Typ, Kerl|He is a really nice _.
support|unterstützen|Good friends _ each other.
miss|vermissen|I _ my family when I am away.
lady|Dame|The old _ has a little dog.
fellow|Bursche|He is a strange _.
bond|Bindung|Twins have a strong _.
mate|Kumpel|Tom is my best _.
argument|Streit|I had an _ with my brother.
rely|sich verlassen|You can _ on me.
stranger|Fremder, Fremde|Never go with a _.
ignore|ignorieren|Don’t _ me! Talk to me.
loyal|treu|He is a _ friend.
rival|Rivale, Rivalin|He is my _ in the race.
loyalty|Treue|Dogs are famous for their _.
gentleman|Herr|A _ holds the door open for you.
companion|Begleiter, Begleiterin|A dog is a good _.
faithful|treu ergeben|The _ dog waited for years.
apology|Entschuldigung|He wrote a letter of _.
forgive|verzeihen|I said sorry. Can you _ me?
reunion|Wiedersehen|We had a big family _ last summer.
gossip|Klatsch|I don’t listen to _ about people.
betray|verraten|A good friend will never _ you.
quarrel|streiten|Don’t _ with your sister!
trustworthy|vertrauenswürdig|She keeps secrets. She is _.
clique|Clique|She is in the cool _ at school.
confide|sich anvertrauen|I can _ in my best friend.
## Liebe und Hochzeit
married|verheiratet|My parents are _.
wedding|Hochzeit|My aunt wore white at her _.
divorced|geschieden|Her parents are _.
couple|Paar|The young _ held hands.
[girl]friend|feste Freundin|His _friend is called Mia.
[break] up|sich trennen|They want to _ up after a year.
[boy]friend|fester Freund|Her _friend gave her flowers.
relationship|Beziehung|I have a good _ with my dad.
marriage|Ehe|They have a happy _.
separate|trennen|_ the paper from the plastic.
split|sich trennen, teilen|Let’s _ the bill.
anniversary|Jahrestag|It’s my parents’ wedding _.
passion|Leidenschaft|Music is her great _.
romantic|romantisch|They had a _ dinner by candlelight.
ceremony|Feier, Zeremonie|The wedding _ was in a church.
divorce|Scheidung|After the _ I lived with my dad.
kiss|küssen|I _ my mum goodnight.
engaged|verlobt|They are _ and will marry in May.
crush|Schwarm|He is my secret _.
bride|Braut|The _ wore a white dress.
propose|einen Heiratsantrag machen|He wants to _ to her with a ring.
affection|Zuneigung|He shows his _ with hugs.
hug|umarmen|I _ my friend to say hello.
honeymoon|Flitterwochen|They went to Bali on their _.
groom|Bräutigam|The _ put a ring on her finger.
flirt|flirten|They _ with each other all the time.
## Erziehung und Erwachsenwerden
[look] after|sich kümmern um|I _ after my little brother.
care|sich kümmern|Nurses _ for sick people.
pressure|Druck|My friends put _ on me.
raise|großziehen|They _ three children on a farm.
independent|unabhängig|I want to earn money and be _.
responsible|verantwortlich|Who is _ for the dog?
identity|Identität|My language is part of my _.
personality|Persönlichkeit|She has a warm _.
mature|reif|She is only twelve but very _.
dependent|abhängig|Babies are _ on their parents.
obey|gehorchen|Dogs _ their owners.
persuade|überreden|Can you _ Mum to buy a dog?
spoil|verwöhnen|Grandparents often _ children.
immature|unreif|Don’t be so _! Grow up.
respectful|respektvoll|Be _ to older people.
upbringing|Erziehung|She had a strict _.
# Zuhause
## Haus und Wohnung
house|Haus|We live in a big _.
room|Zimmer|I have my own _.
hall|Flur|Your shoes are in the _.
garden|Garten|We grow carrots in our _.
flat|Wohnung|Our _ is on the third floor.||apartment
stairs|Treppe|Go up the _ to my room.
door|Tür|Please close the _.|door
wall|Wand|There is a picture on the _.
floor|Fußboden|Don’t sit on the cold _.
window|Fenster|Look out of the _.|window
roof|Dach|A bird is sitting on the _.
lift|Aufzug|Take the _ to the fifth floor.||elevator
entrance|Eingang|Meet me at the _ of the shop.
exit|Ausgang|We leave the cinema through the _.
upstairs|oben im Haus|My bedroom is _.
balcony|Balkon|We have flowers on our _.
downstairs|unten im Haus|The kitchen is _.
cellar|Keller|Our old things are in the _.||basement
step|Stufe|Be careful, there is a _.
apartment|Wohnung (USA)|They live in an _ in New York.||flat
yard|Hof|The children play in the _.
gate|Tor|Close the garden _, please.
garage|Garage|The car is in the _.
shed|Schuppen|The tools are in the garden _.
fence|Zaun|The dog jumped over the _.
mansion|Villa|The film star lives in a _.
cottage|kleines Landhaus|They live in a _ in the country.
lawn|Rasen|I cut the _ every week.
ceiling|Zimmerdecke|There is a lamp on the _.
terrace|Terrasse|We have breakfast on the _.
corridor|Flur|My room is at the end of the _.
porch|Vorbau, Veranda|We sit on the _ in the evening.
hedge|Hecke|A green _ goes around the garden.
attic|Dachboden|Old toys are in our _.
chimney|Schornstein|Smoke comes out of the _.
bungalow|Bungalow|A _ has no stairs.
## Zimmer und Möbel
new|neu|My phone is _. I got it today.
[living] room|Wohnzimmer|We watch TV in the _ room.
bed|Bett|I sleep in my _.|bed
table|Tisch|The food is on the _.|table
box|Kiste|My toys are in a big _.
chair|Stuhl|Sit down on this _.|chair
mirror|Spiegel|I look at my hair in the _.|mirror
bedroom|Schlafzimmer|There is a big bed in my _.
clock|Uhr|The _ on the wall says ten.
carpet|Teppich|The cat sleeps on the soft _.
[dining] room|Esszimmer|We eat dinner in the _ room.
lamp|Lampe|It is dark. Turn on the _.|lamp
shelf|Regal|My books are on the _.|shelf
pillow|Kopfkissen|I put my head on the _.
curtain|Vorhang|Close the _. The sun is too bright.
sofa|Sofa|We sit on the _ and watch TV.|sofa
cupboard|Schrank|The plates are in the _.
wardrobe|Kleiderschrank|My clothes are in the _.
rug|Teppich, Läufer|The cat sleeps on the _.
armchair|Sessel|Grandpa sleeps in his _.
blanket|Decke|I’m cold. Give me a _.
drawer|Schublade|The spoons are in the _.
bookcase|Bücherregal|I have 100 books in my _.
comfortable|bequem|This sofa is soft and _.
sheet|Bettlaken|I put a clean _ on the bed.
furniture|Möbel|Tables and beds are _.
mattress|Matratze|My bed has a soft _.
decoration|Dekoration|The Christmas _ looks nice.
cushion|Kissen|There is a red _ on the sofa.
vase|Vase|Put the flowers in a _.
stool|Hocker|I sit on a _ at the bar.
spacious|geräumig|The flat is big and _.
cosy|gemütlich|Our living room is warm and _.||cozy
## In der Küche
kitchen|Küche|Dad is cooking in the _.
[set] the table|den Tisch decken|I _ the table for dinner.
microwave|Mikrowelle|Heat the soup in the _.
kettle|Wasserkocher|I boil water in the _ for tea.
toaster|Toaster|Put the bread in the _.
dishwasher|Spülmaschine|Put the plates in the _.
sink|Waschbecken|Wash your hands in the _.
oven|Backofen|The pizza is in the hot _.
fridge|Kühlschrank|Put the milk in the _.
bowl|Schüssel|Put the salad in a big _.
pot|Topf|The soup is in the _.
pan|Pfanne|Fry the egg in a _.
tap|Wasserhahn|Turn off the _! Save water.
basket|Korb|The apples are in a _.
[tea]pot|Teekanne|Is there anything hot in the _pot?
lid|Deckel|Put the _ on the pot.
freezer|Gefrierschrank|The ice cream is in the _.
appliance|Haushaltsgerät|A toaster is a kitchen _.
napkin|Serviette|Clean your mouth with a _.
## Bad und Sauberkeit
bathroom|Badezimmer|I brush my teeth in the _.
messy|unordentlich|Your room is _! Clean it up.
[clean] up|sauber machen|We _ up after the party.
clean|sauber|I washed the plates. They are _.
shampoo|Shampoo|I wash my hair with _.
tidy|ordentlich|My room is clean and _.
comb|Kamm|I need a _ for my hair.
iron|bügeln|I _ my shirts on Sundays.
toothpaste|Zahnpasta|Put some _ on your toothbrush.
dirty|schmutzig|My shoes are _ after the rain.
shower|Dusche|I sing in the _.
[washing] machine|Waschmaschine|Dirty clothes go in the _ machine.
vacuum|staubsaugen|I _ the carpet every week.
sweep|fegen|I _ the floor with a broom.
mess|Unordnung|What a _! Clean up your room.
dust|Staub|There is _ on the old books.
bucket|Eimer|I need a _ of water to clean.
razor|Rasierer|Dad uses a _ every morning.
sponge|Schwamm|Clean the car with a _.
bathtub|Badewanne|I lie in the hot _.
broom|Besen|Sweep the floor with a _.
## Wohnen und reparieren
key|Schlüssel|I can’t open the door without a _.
[move] house|umziehen|We _ house next month.
heating|Heizung|It’s cold. Turn on the _.
own|besitzen|We _ a small house.
[share] a flat|in einer WG wohnen|Students often _ a flat.
handle|Griff, Klinke|The door _ is broken.
insurance|Versicherung|You need _ for your car.
[light] bulb|Glühbirne|The lamp is broken. Get a new _ bulb.
estate|Wohnsiedlung|We live on a housing _.
paint|streichen|We _ the wall yellow.
lock|abschließen|_ the door when you leave.
concrete|Beton|The bridge is made of _.
thread|Faden|The _ is too thick for the needle.
wire|Draht, Kabel|Don’t touch the electric _!
rent|Miete|We pay the _ every month.
brick|Ziegelstein|The house is made of red _.
household|Haushalt|Everyone helps in our _.
nail|Nagel|Hang the picture on that _.
electricity|Strom|Without _ the lamp doesn’t work.
repair|reparieren|Dad can _ the broken door.||fix
hammer|Hammer|You need a _ and a nail.
plug|Stecker|Put the _ into the wall.
rope|Seil|Tie the boat up with a _.
ladder|Leiter|Climb up the _ to the roof.
needle|Nadel|I need a _ and thread.
neighbourhood|Wohngegend|We live in a quiet _.
landlord|Vermieter|We pay the money to our _.
tenant|Mieter, Mieterin|The _ pays rent.
socket|Steckdose|There is no _ for my charger.
burglar|Einbrecher, Einbrecherin|A _ came in through the window.
# Alltag und Freizeit
## Mein Tag
[get] up|aufstehen|I _ up at half past six.|get_up
work|arbeiten|My parents _ in an office.
go to [sleep]|einschlafen|I am tired. I go to _ now.
have [dinner]|zu Abend essen|We have _ at seven in the evening.
feed|füttern|I _ my rabbit every day.
have [lunch]|zu Mittag essen|We have _ at one o’clock.
have [breakfast]|frühstücken|I have _ at seven in the morning.|have_breakfast
have a [shower]|duschen|I have a _ every morning.|have_a_shower
get [dressed]|sich anziehen|I get _ and go to school.
[tidy] up|aufräumen|I _ up my room on Saturdays.
queue|Warteschlange|There’s a long _ at the ticket office.||line
[wash] the dishes|abspülen|I _ the dishes after dinner.
chore|Hausarbeit|Cleaning is my least favourite _.
rest|sich ausruhen|You look tired. Sit down and _.
dream|Traum|I had a strange _ last night.
seat|Sitzplatz|Is this _ free?
wake|aufwachen|I _ up at six o’clock.
schedule|Zeitplan|I have a very full _ this week.
appointment|Termin|I have an _ at the dentist.
nightmare|Albtraum|I woke up from a _.
routine|Routine|Running is part of my daily _.
hurry|sich beeilen|We must _! The bus is coming.
relax|sich entspannen|I _ on the sofa after work.
habit|Gewohnheit|Smoking is a bad _.
nap|Nickerchen|The baby has a _ after lunch.
errand|Besorgung|I have to run an _ in town.
## Hobbys
[take] photos|Fotos machen|I _ photos with my phone.
game|Spiel|Chess is a _ for two.
play|spielen|We _ football after school.
[watch] TV|fernsehen|We _ TV in the evening.|watch_tv
[meet] friends|Freunde treffen|I _ my friends in the park.
weekend|Wochenende|I sleep late at the _.
favourite|Lieblings-|Blue is my _ colour.||favorite
hobby|Hobby|Reading is my favourite _.
[go] for a walk|spazieren gehen|We _ for a walk in the forest.
dice|Würfel|Throw the _ and move.
[hang] out|abhängen|I _ out with my friends.
[spare] time|freie Zeit|I paint in my _ time.
board [game]|Brettspiel|Monopoly is a board _.
chess|Schach|In _ you must protect your king.
card|Karte|Pick a _ and don’t show it to me.
interest|Interesse|I have a great _ in music.
luck|Glück (Zufall)|Good _ in your test!
enjoy|genießen|I _ my free time.
activity|Aktivität|Swimming is my favourite _.
camp|zelten|We _ by the lake every summer.
lucky|Glücks-, glücklich|Seven is my _ number.
joke|Witz|That was a funny _.
membership|Mitgliedschaft|The gym _ costs 20 euros a month.
prefer|bevorzugen|I _ tea to coffee.
toy|Spielzeug|The baby plays with a _.
puzzle|Puzzle, Rätsel|This _ has 1,000 pieces.
leisure|Freizeit|Reading is a popular _ activity.
knit|stricken|Grandma can _ a scarf.
sew|nähen|Can you _ a button on my shirt?
## Ballsport und Teams
football|Fußball|We play _ in the park.|football|soccer
team|Mannschaft|There are eleven players in our _.
player|Spieler, Spielerin|She is the best _ in our team.
member|Mitglied|I am a _ of the chess club.
match|Spiel (Sport)|Our team won the football _.||game
goal|Tor|He scored a _ in the last minute.
goalkeeper|Torwart, Torwartin|The _ stopped the ball.
join|beitreten|Do you want to _ our club?
coach|Trainer, Trainerin|Our _ shows us how to play.||trainer
winner|Sieger, Siegerin|The _ gets a gold cup.
final|Endspiel|Our team is in the _!
league|Liga|We play in the first _.
captain|Kapitän, Kapitänin|The _ leads the team.
net|Netz|The ball is in the _.
victory|Sieg|We danced after the _.
kick|treten, schießen|_ the ball into the goal!
stadium|Stadion|60,000 people were in the _.
champion|Meister, Meisterin|She is the new world _ in judo.
score|Spielstand|What is the _? Two to one.
tournament|Turnier|Eight teams play in the _.
golf|Golf|You hit a small white ball in _.
championship|Meisterschaft|We won the school _.
penalty|Elfmeter, Strafe|He scored from the _.
hockey|Hockey|You play _ with a stick.
rugby|Rugby|You play _ with an egg-shaped ball.
tennis|Tennis|You need a racket to play _.
bat|Schläger (Baseball), Fledermaus|You hit the ball with a _.
defeat|besiegen|We want to _ the other team.
opponent|Gegner, Gegnerin|My _ is taller and stronger.
trophy|Pokal|The winner holds up the _.
whistle|Pfeife|The referee has a _.
referee|Schiedsrichter, Schiedsrichterin|The _ shows him the red card.
racket|Schläger|You need a _ to play tennis.
spectator|Zuschauer, Zuschauerin|Every _ stood up and clapped.
## Sport und Fitness
[ride] a bike|Rad fahren|I can _ a bike.
go [swimming]|schwimmen gehen|We go _ in the lake.|swimming
go [cycling]|Rad fahren gehen|We go _ with our new bikes.
training|Training|We have football _ on Tuesdays.
competition|Wettbewerb|She won first prize in the _.||contest
riding|Reiten|She has a horse and goes _.
fishing|Angeln|We go _ at the lake.
skateboard|Skateboard|I do tricks on my _.
climb|klettern|Monkeys can _ trees.
skiing|Skifahren|There is snow. Let’s go _.
practise|trainieren|We _ twice a week.||practice
record|Rekord|He holds the world _.
race|Rennen|He came first in the _.
equipment|Ausrüstung|You need special _ for diving.
row|rudern|We _ the boat with all our strength.
Olympic|olympisch|She won an _ medal.
medal|Medaille|She won a gold _ at the Olympics.
stretch|sich dehnen|You should _ before you run.
dive|tauchen|I want to _ and see the fish.
athlete|Sportler, Sportlerin|The _ won the 100 metres.
sail|segeln|We _ across the lake in our boat.
[roller] skates|Rollschuhe|I go to the park with my _ skates.
surf|surfen|I _ on the big waves.
skate|Schlittschuh laufen|In winter we _ on the lake.
injure|verletzen|Be careful or you will _ yourself.
## Musik
[listen] to music|Musik hören|I _ to music on my phone.
sing|singen|We _ songs at the campfire.
play the [guitar]|Gitarre spielen|I can play the _.
violin|Geige|She plays the _ in an orchestra.
trumpet|Trompete|He plays the _ in a jazz band.
flute|Flöte|I play the _.
beat|Takt, Schlag|I like songs with a strong _.
band|Band|I play the drums in a _.
musical|Musical|We saw a _ in London.
guitar|Gitarre|A _ has six strings.
lyrics|Liedtext|I love the song and know the _.
concert|Konzert|My favourite band plays a _ tonight.
tune|Melodie|I can sing the _ but not the words.
opera|Oper|They sing in Italian at the _.
piano|Klavier|She plays the _.
instrument|Instrument|The piano is an _.
orchestra|Orchester|Eighty people play in the _.
musician|Musiker, Musikerin|The _ plays three instruments.
choir|Chor|Forty people sing in our _.
composer|Komponist, Komponistin|Mozart was a famous _.
melody|Melodie|That is a beautiful _.
drums|Schlagzeug|He plays the _ in a band.
playlist|Playlist|I made a _ for the party.
rehearsal|Probe|The band has a _ before the concert.
## Kunst und Bühne
dance|tanzen|We _ to our favourite song.
draw|zeichnen|I _ pictures of animals.
cinema|Kino|We watch a film at the _.
comic|Comic|I read a Superman _.
circus|Zirkus|The clown works in a _.
clown|Clown|The _ has a red nose.
theatre|Theater|We watch a play at the _.||theater
theme [park]|Freizeitpark|We rode a roller coaster at the theme _.
stage|Bühne|The singer stands on the _.
artist|Künstler, Künstlerin|Picasso was a famous _.
painting|Gemälde|The Mona Lisa is a famous _.
drawing|Zeichnung|The child made a _ of a horse.
audience|Publikum|The _ clapped after the show.
gallery|Galerie|I saw great paintings in the _.
trick|Trick|The magician shows us a _.
photography|Fotografie|My hobby is _.
poetry|Dichtung|She reads and writes _.
entertainment|Unterhaltung|TV is a kind of _.
fairy [tale]|Märchen|“Snow White” is a fairy _.
poem|Gedicht|I wrote a _ about the moon.
actress|Schauspielerin|The _ won a prize for her film.
costume|Kostüm|I wear a pirate _ at the party.
exhibition|Ausstellung|We saw old photos at the _.
ballet|Ballett|She is a _ dancer.
sculpture|Skulptur|There is a stone _ in the garden.
applause|Beifall|The singer got a lot of _.
[merry]-go-round|Karussell|The kids ride the _-go-round.
magician|Zauberer, Zauberin|The _ made a rabbit disappear.
performance|Aufführung|The _ starts at eight.||show
## Feiern
party|Feier|We dance at the _.
[have] fun|Spaß haben|We always _ fun together.
present|Geschenk|Open your _! It’s a book.||gift
birthday|Geburtstag|I am twelve today. It’s my _.|birthday
guest|Gast|Every _ brings some food.
celebrate|feiern|We _ Christmas with our family.
invite|einladen|I want to _ ten friends to my party.
candle|Kerze|There is one _ on the cake.
fireworks|Feuerwerk|We watch the _ at midnight.
wish|Wunsch|Close your eyes and make a _.
decorate|schmücken|We _ the room with balloons.
event|Veranstaltung|The festival is a big _.
gift|Geschenk|This book is a _ from my aunt.||present
surprise|Überraschung|The party was a _ for my mum.
festival|Festival|We slept in a tent at the music _.
celebration|Feier|There was a big _ after the match.
invitation|Einladung|I got an _ to the wedding.
balloon|Luftballon|The red _ flew up into the sky.
firework|Feuerwerkskörper|A _ goes off at midnight.
## Bewegungen und Handgriffe
jump|springen|Horses can _ over a fence.
throw|werfen|_ the ball to me!
fetch|holen|Can you _ my glasses, please?
[take] part|teilnehmen|I want to _ part in the race.
follow|folgen|The ducks _ their mother.
stand|stehen|We had to _ on the bus.
pick|pflücken|We _ apples in autumn.
drop|fallen lassen|Don’t _ the eggs!
touch|berühren|Don’t _ the hot plate!
carry|tragen|Can you _ this heavy bag?
pull|ziehen|_ the door to open it.
push|schieben, drücken|_ the door, don’t pull.
ring|klingeln|The phone will _ soon.
roll|rollen|The ball will _ down the hill.
fix|reparieren|Dad can _ my old bike.||repair
opportunity|Gelegenheit|This is a great _ for you.||chance
challenge|Herausforderung|The marathon is a big _.
hide|verstecken|I _ the presents in the cupboard.
bother|stören|Don’t _ me when I’m working.
prize|Preis (Gewinn)|She won first _.
knock|klopfen|Please _ before you come in.
achieve|erreichen|You can _ your goals.
shake|schütteln|_ the bottle before you open it.
# Zeit und Wetter
## Tage und Monate
January|Januar|The new year starts in _.
February|Februar|_ has only 28 days.
April|April|_ comes after March.
July|Juli|The Fourth of _ is a US holiday.
August|August|_ comes after July.
September|September|School starts again in _.
October|Oktober|Halloween is at the end of _.
November|November|_ comes before December.
December|Dezember|Christmas is in _.
Monday|Montag|_ comes after Sunday.
Tuesday|Dienstag|_ comes after Monday.
Wednesday|Mittwoch|_ is in the middle of the week.
Thursday|Donnerstag|_ comes before Friday.
Friday|Freitag|_ is the last school day of the week.
Saturday|Samstag|_ comes before Sunday.
March|März|_ comes after February.
May|Mai|Mother’s Day is in _.
June|Juni|Summer starts in _.
Sunday|Sonntag|We have no school on _.
year|Jahr|There are twelve months in a _.
week|Woche|There are seven days in a _.
month|Monat|May is my favourite _.
date|Datum|What is the _ today?
calendar|Kalender|I write the date in my _.
weekday|Wochentag|Tuesday is a _.
## Uhrzeit und Tageszeit
now|jetzt|Let’s start _.
day|Tag|There are 24 hours in a _.
night|Nacht|I can see the stars at _.
today|heute|_ is my first day at school.
early|früh|I get up _, at five o’clock.
morning|Morgen|Good _! Breakfast is ready.
hour|Stunde|There are sixty minutes in an _.
tomorrow|morgen|See you _!
minute|Minute|There are sixty seconds in a _.
yesterday|gestern|We were at the zoo _.
evening|Abend|We watch a film in the _.
afternoon|Nachmittag|We play in the _ after school.
later|später|I’m busy now. I will call you _.
soon|bald|Summer is coming _.
midnight|Mitternacht|The new day starts at _.
[time] zone|Zeitzone|New York is in a different _ zone.
second|Sekunde|A minute has sixty _s.
half|halb|It’s _ past six.
quarter|Viertel|It’s a _ past three.
darkness|Dunkelheit|I’m afraid of the _.
dawn|Morgendämmerung|The birds start to sing at _.
noon|Mittag|The sun is highest at _.
sunset|Sonnenuntergang|The sky is red at _.
sunrise|Sonnenaufgang|We got up at five to see the _.
dusk|Abenddämmerung|It gets dark after _.
## Vergangenheit und Zukunft
[last] week|letzte Woche|We were in Rome _ week.
ago|vor (zeitlich)|I was in Spain two years _.
century|Jahrhundert|A _ is one hundred years.
former|ehemalig|She is a _ student of our school.
past|Vergangenheit|In the _, people had no phones.
future|Zukunft|Nobody knows what the _ will bring.
daily|täglich|I read the _ newspaper.
current|aktuell|What is the _ time in New York?
recent|kürzlich, neueste|This is a _ photo of me.
moment|Augenblick|Wait a _, please.
previous|vorherig|I liked my _ school better.
period|Zeitraum|He was away for a long _.
annual|jährlich|The _ festival is in June.
recently|kürzlich|I moved here _, in May.
forever|für immer|I want to stay here _.
era|Ära|The Victorian _ was long ago.
weekly|wöchentlich|We have a _ test every Monday.
permanent|dauerhaft|She wants a _ job, not a summer job.
temporary|vorübergehend|It’s only a _ job for three weeks.
sudden|plötzlich|There was a _ noise.
rapid|schnell, rasant|The _ growth of cities is a problem.
upcoming|bevorstehend|I’m nervous about the _ exam.
decade|Jahrzehnt|A _ is ten years.
frequent|häufig|He is a _ visitor to this café.
meanwhile|inzwischen|I cooked. _ Dad set the table.
delayed|verspätet|The train is _ by an hour.
deadline|Abgabetermin|The _ for the project is Friday.
eternal|ewig|He promised her _ love.
nowadays|heutzutage|_ everybody has a phone.
fortnight|vierzehn Tage|We stayed for a _: two whole weeks.
## Jahreszeiten und Feste
summer|Sommer|We swim in the lake in _.|summer
spring|Frühling|Flowers grow in _.|spring
winter|Winter|It is cold and snowy in _.|winter
autumn|Herbst|Leaves fall from the trees in _.|autumn|fall
season|Jahreszeit|Spring is my favourite _.
[Christmas] tree|Weihnachtsbaum|There are candles on the _ tree.
New [Year]|Neujahr|Happy New _!
Halloween|Halloween|Children wear costumes at _.
[Easter] egg|Osterei|I found an _ egg in the garden.
[bank] holiday|Feiertag|Shops are closed on a _ holiday.
Christmas|Weihnachten|We have a tree at _.
eve|Vorabend|We open presents on Christmas _.
Easter|Ostern|We look for eggs at _.
## Das Wetter
hot|heiß|It is _. I want an ice cream.
cold|kalt|It is _. Put on a warm coat.
ice|Eis|The lake is frozen. Don’t walk on the _.
sun|Sonne|The _ is hot and yellow.
weather|Wetter|What is the _ like today?
wind|Wind|The _ blows my hat away.
dry|trocken|No rain today. It is _.
rain|Regen|I am wet from the _.
warm|warm|My coat is nice and _.
snow|Schnee|The _ is white and cold.
wet|nass|My shoes are _ from the rain.
cloud|Wolke|There is a grey _ in the sky.
sunny|sonnig|It is _. Take your sunglasses.|sunny
fog|Nebel|I can’t see the road in the _.
rainy|regnerisch|It is _. Take your umbrella.|rainy
windy|windig|It is _. We can fly a kite.
cloudy|bewölkt|It is _. I can’t see the sun.
rainbow|Regenbogen|A _ has seven colours.
degree|Grad|It is one _ colder today.
temperature|Temperatur|The _ is 30 degrees.
snowman|Schneemann|The _ has a carrot for a nose.
snowy|verschneit|The mountains are _ in winter.
cool|kühl|It’s hot outside but _ in the house.
foggy|neblig|It is _. I can’t see the road.
[weather] forecast|Wettervorhersage|The _ forecast says it will rain.
flash|Blitz, Aufleuchten|There was a bright _ of light.
shadow|Schatten (einer Person)|Peter Pan lost his _.
shade|Schatten|It’s too hot. Sit in the _.
sunshine|Sonnenschein|We sat in the warm _.
mild|mild|The winter was _, without snow.
forecast|Vorhersage|The weather _ says it will rain.
breeze|Brise|A light _ comes from the sea.
icy|eisig, vereist|Careful, the road is _.
puddle|Pfütze|The child jumps into a _.
snowflake|Schneeflocke|A _ fell on my nose.
## Unwetter und Klima
storm|Sturm|The _ broke a big tree.
stormy|stürmisch|It is _. Trees are falling down.
thunderstorm|Gewitter|I am afraid of a _.
heat|Hitze|I can’t sleep in this _.
climate|Klima|The _ in Africa is hot.
thunder|Donner|My dog is afraid of _.
flood|Überschwemmung|After the rain there was a _.
hurricane|Hurrikan|The _ destroyed houses in Florida.
tide|Gezeiten|At high _ the beach is gone.
freezing|eiskalt|It’s _! Put on a coat.
lightning|Blitz|I saw the _ and heard the thunder.
earthquake|Erdbeben|The _ made the houses shake.
hail|Hagel|The _ damaged our car.
tornado|Wirbelsturm|A _ destroyed the farm in Texas.
frost|Frost|The _ killed the flowers.
drought|Dürre|No rain for months. It’s a _.
humid|schwül|The jungle is hot and _.
# Natur und Umwelt
## Haustiere und Bauernhof
field|Feld|The farmer works in the _.
dog|Hund|My _ barks at the postman.|dog
animal|Tier|A tiger is a dangerous _.
cat|Katze|My _ drinks milk and sleeps a lot.|cat
horse|Pferd|She rides a brown _.|horse
farm|Bauernhof|Cows and pigs live on a _.
duck|Ente|A _ can swim and fly.|duck
sheep|Schaf|We get wool from a _.|sheep
cow|Kuh|A _ gives us milk.|cow
pig|Schwein|A _ is pink and likes mud.|pig
rabbit|Kaninchen|A _ has long ears.|rabbit
puppy|Welpe|Our dog had one _.
kitten|Kätzchen|A baby cat is a _.
donkey|Esel|A _ has long ears.
hamster|Hamster|My _ lives in a small cage.
cattle|Rinder|The cowboy watches the _.
breed|züchten|They _ horses on this farm.
goat|Ziege|A _ gives milk and has a beard.
wheat|Weizen|Flour is made from _.
barn|Scheune|The cows sleep in the _.
goose|Gans|A _ is bigger than a duck.
harvest|Ernte|The apple _ is in September.
tractor|Traktor|The farmer drives a _.
herd|Herde|I saw a _ of elephants.
agriculture|Landwirtschaft|Most people here work in _.
crop|Feldfrucht, Ernte|Rice is an important _ in Asia.
## Wilde Tiere
lion|Löwe|The _ is the king of the animals.
tiger|Tiger|A _ has black stripes.
elephant|Elefant|An _ has a long nose.
monkey|Affe|The _ eats a banana.
snake|Schlange|A _ has no legs.|snake
shark|Hai|A _ has very sharp teeth.
dinosaur|Dinosaurier|T. rex was a big _.
whale|Wal|The blue _ is the biggest animal.
camel|Kamel|A _ can live in the desert.
wild|wild|A lion is a _ animal.
bear|Bär|A big brown _ eats fish and honey.
paw|Pfote|The cat has a white _.
dolphin|Delfin|A _ is a clever sea animal.
fox|Fuchs|A _ has red fur and a long tail.
zebra|Zebra|A _ is black and white.
giraffe|Giraffe|A _ has a very long neck.
crocodile|Krokodil|A _ lives in rivers and has big teeth.
wolf|Wolf|A _ looks like a big dog.
species|Art|There is only one human _.
tail|Schwanz|The happy dog moves its _.
seal|Robbe|A _ is lying on the ice.
survive|überleben|You can’t _ without water.
beast|Bestie|There is a wild _ in the forest.
hunt|jagen|Lions _ zebras.
rescue|retten|Firemen _ people from burning houses.
cage|Käfig|The tiger lives in a _.
wildlife|Tierwelt|Africa has amazing _.
deer|Reh|I saw a _ in the forest.
fur|Fell|My cat has soft _.
crab|Krebs (Tier)|A _ walks sideways.
habitat|Lebensraum|The forest is the _ of the owl.
endangered|vom Aussterben bedroht|Tigers are an _ species.
claw|Kralle|The eagle has a sharp _.
octopus|Krake|An _ has eight arms.
extinct|ausgestorben|Dinosaurs are _.
## Vögel und kleine Tiere
bird|Vogel|A _ can fly and sing.
mouse|Maus|The cat runs after the _.
spider|Spinne|A _ has eight legs.
bee|Biene|A _ makes honey.
butterfly|Schmetterling|A _ has colourful wings.
frog|Frosch|A green _ jumps into the pond.
squirrel|Eichhörnchen|The _ hides nuts in the ground.
snail|Schnecke|A _ is very slow and has a house.
hedgehog|Igel|A _ has a lot of spikes.
owl|Eule|An _ hunts at night.
ant|Ameise|An _ is a tiny insect.
penguin|Pinguin|A _ is a bird that can’t fly.
parrot|Papagei|A _ is a bird that can talk.
feather|Feder|A bird lost a white _.
insect|Insekt|A bee is an _.
eagle|Adler|The _ is the bird of the USA.
nest|Nest|The bird sits in its _.
turtle|Schildkröte|A _ carries its house.||tortoise
swan|Schwan|A _ is a big white bird.
worm|Wurm|The bird eats a _.
lizard|Eidechse|A _ is lying on the warm stone.
mosquito|Mücke|A _ bit me last night.
beetle|Käfer|A _ is a small, hard insect.
beak|Schnabel|The parrot has a big _.
## Pflanzen und Landschaft
sea|Meer|The _ is deep and blue.||ocean
river|Fluss|The Thames is a _ in London.
island|Insel|There is water all around an _.
tree|Baum|An apple _ stands in our garden.|tree
lake|See|We swim in the _ in summer.
mountain|Berg|We climb the high _.
sky|Himmel|The _ is blue today.
forest|Wald|There are many trees in a _.||wood, woods
flower|Blume|A rose is a _.
grass|Gras|Cows eat _.
nature|Natur|We go hiking and enjoy _.
plant|Pflanze|A _ needs light and water.
coast|Küste|We live near the sea, on the _.
hill|Hügel|A _ is smaller than a mountain.
waterfall|Wasserfall|Niagara is a famous _.
volcano|Vulkan|The _ sent fire into the sky.
rainforest|Regenwald|Many animals live in the _.
leaf|Blatt|A green _ falls from the tree.
air|Luft|Open the window. I need some _.
ground|Boden|The apple fell to the _.
rock|Felsen|He climbed up the _.
grow|wachsen|Plants need water to _.
rose|Rose|He gave her a red _.
bay|Bucht|The boats are in the _.
ocean|Ozean|The Atlantic is an _.
stream|Bach|There is a small _ behind the house.
branch|Ast|A bird sits on a _ of the tree.
peak|Gipfel|There is snow on the _.
valley|Tal|The river runs through the _.
bush|Busch|The rabbit hides under a _.
sand|Sand|Children play in the _ on the beach.
root|Wurzel|The _ of a plant is under the ground.
wave|Welle|The surfer rides a big _.
seed|Samen|A small _ becomes a big tree.
log|Baumstamm|We sat on a _ in the woods.
soil|Erde, Boden|Plants grow in good _.
oak|Eiche|An _ is a very old, strong tree.
desert|Wüste|There is a lot of sand in the _.
mud|Schlamm|The pig is lying in the _.
shore|Ufer|The boat came back to the _.
cliff|Klippe|Don’t go near the edge of the _!
cave|Höhle|The bear sleeps in a _.
jungle|Dschungel|Tigers live in the _.
swamp|Sumpf|Alligators live in the _.
glacier|Gletscher|The _ is getting smaller every year.
landscape|Landschaft|Scotland has a beautiful _.
## Umwelt schützen
[turn] off|ausschalten|Please _ off the light.||switch
save|sparen|Turn off the light and _ energy.
protect|schützen|We must _ wild animals.
environment|Umwelt|We must protect the _.
[throw] away|wegwerfen|Don’t _ away good food.
waste|verschwenden|Don’t _ water.
collect|sammeln|We _ rubbish in the park.
bin|Mülleimer|Put your rubbish in the _.
rubbish|Müll|Put your _ in the bin.||trash, garbage, waste
litter|Abfall auf der Straße|Don’t drop _ in the park.
reuse|wiederverwenden|You can _ this bag again.
recycle|wiederverwerten|We _ paper and glass.
energy|Energie|The sun gives us _.
[global] warming|Erderwärmung|The ice melts because of _ warming.
damage|Schaden|The storm caused a lot of _.
[wind] turbine|Windrad|A _ turbine makes electricity.
nature [reserve]|Naturschutzgebiet|You can’t hunt in a nature _.
reduce|verringern|We must _ our plastic waste.
[climate] change|Klimawandel|The ice melts because of _ change.
environmental|Umwelt-|Plastic is an _ problem.
planet|Planet|Earth is our home _.
destroy|zerstören|Fires _ large forests.
[carbon] footprint|CO2-Fußabdruck|Flying makes your _ footprint bigger.
toxic|giftig|This plant is _. Don’t touch it.
organic|biologisch|This farm sells _ vegetables.
ash|Asche|The volcano covered the town in _.
poison|Gift|The snake has a strong _.
flame|Flamme|The _ of the candle is small.
[fossil] fuel|fossiler Brennstoff|Oil is a _ fuel.
pollution|Verschmutzung|Cars cause air _.
sustainable|nachhaltig|Trains are a _ way to travel.
[greenhouse] gas|Treibhausgas|CO2 is a _ gas.
ecosystem|Ökosystem|A lake is a small _.
renewable|erneuerbar|Wind is a _ kind of energy.
emission|Ausstoß|We must cut the _ of CO2.
conserve|schonen, erhalten|We must _ water.
coal|Kohle|They burn _ to make electricity.
atmosphere|Atmosphäre|CO2 goes into the _.
pollute|verschmutzen|Cars _ the air.
disaster|Katastrophe|The flood was a _.
# Körper, Kleidung, Gefühle
## Der Körper
back|Rücken|I carry my school bag on my _.
head|Kopf|Put your hat on your _.|head
hand|Hand|You have five fingers on one _.|hand
hair|Haare|She has long brown _.
eye|Auge|Close one _ and look.|eye
foot|Fuß|I can’t walk. My _ hurts.|foot
mouth|Mund|Open your _ and say “Ah”!|mouth
arm|Arm|Your hand is at the end of your _.|arm
leg|Bein|He can stand on one _.|leg
neck|Hals|A giraffe has a long _.
nose|Nase|I smell flowers with my _.|nose
shoulder|Schulter|The parrot sits on his _.
finger|Finger|She has a ring on her _.
ear|Ohr|I can’t hear with my left _.|ear
knee|Knie|I fell and hurt my _.
toe|Zeh|My big _ is on my foot.
face|Gesicht|Wash your _ in the morning.
stomach|Bauch|I ate too much. My _ hurts.||belly
throat|Hals (innen)|My _ hurts when I speak.
tooth|Zahn|The dentist looks at my bad _.
heart|Herz|My _ beats fast when I run.
blood|Blut|_ is red.
brain|Gehirn|You think with your _.
skin|Haut|The sun burned my _.
chest|Brust|He has a pain in his _.
breath|Atem|Take a deep _.
hip|Hüfte|Grandma broke her _.
tongue|Zunge|The doctor looked at my _.
tear|Träne|A _ ran down her cheek.
bone|Knochen|The dog eats a _.
muscle|Muskel|I have a sore _ in my leg.
nerve|Nerv|The _ in my tooth hurts.
liver|Leber|Alcohol is bad for your _.
bare|nackt, bloß|I walk on the grass in _ feet.
sweat|schwitzen|You _ when you run.
lip|Lippe|I bit my lower _.
breathe|atmen|We need air to _.
kidney|Niere|You can live with one _.
wrist|Handgelenk|I wear a watch on my _.
thumb|Daumen|A hand has four fingers and a _.
chin|Kinn|His beard covers his _.
ankle|Knöchel|I can’t walk. I hurt my _.
cheek|Wange|She kissed him on the _.
waist|Taille|He wears a belt round his _.
fist|Faust|He hit the table with his _.
lung|Lunge|He has a problem with his left _.
forehead|Stirn|She has hair on her _.
beard|Bart|Santa Claus has a long white _.
elbow|Ellbogen|My arm hurts at the _.
scar|Narbe|Harry has a _ on his forehead.
eyebrow|Augenbraue|He raised one _.
moustache|Schnurrbart|My uncle has a black _.
wrinkle|Falte|Grandpa has a _ on his forehead.
## Kleidung
wear|tragen (Kleidung)|I _ jeans and a T-shirt.
dress|Kleid|She wears a long blue _.|dress
clothes|Kleidung|I put my _ in the wardrobe.
shoes|Schuhe|I wear _ on my feet.|shoes
hat|Hut|The man has a _ on his head.|hat
belt|Gürtel|My jeans are too big. I need a _.
coat|Mantel|I wear a long _ in winter.
boots|Stiefel|I wear my _ in the snow.|boots
jacket|Jacke|It’s cold. Put on your _.
gloves|Handschuhe|My hands are warm in my _.|gloves
socks|Socken|I put on my _ before my shoes.|socks
skirt|Rock|She wears a _ and a T-shirt.|skirt
pyjamas|Schlafanzug|I wear _ in bed.||pajamas
trousers|Hose|These _ are too long for me.|trousers|pants
jumper|Pullover|My woolly _ is warm.|jumper|sweater, pullover
scarf|Schal|I wear a _ around my neck.|scarf
cap|Kappe|I wear a baseball _.
sandals|Sandalen|I wear _ on the beach.
shirt|Hemd|He wears a white _ and a tie.
hoodie|Kapuzenpullover|I wear a grey _.
slippers|Hausschuhe|I wear _ at home.
trainers|Turnschuhe|I wear _ for sport.||sneakers
suit|Anzug|He wears a _ and a tie.
tie|Krawatte|He wears a shirt and a _.
pocket|Hosentasche|The key is in my _.
clothing|Kleidung|You need warm _ in winter.
hood|Kapuze|It’s raining. Put up your _.
collar|Kragen|The dog wears a _ with its name.
underwear|Unterwäsche|I put on clean _ every day.
sleeve|Ärmel|My shirt has a hole in the _.
zip|Reißverschluss|The _ of my jacket is broken.||zipper
heel|Ferse, Absatz|My shoe has a high _.
apron|Schürze|I wear an _ when I cook.
swimsuit|Badeanzug|I wear a _ at the pool.
## Mode und Schmuck
[second]-hand|gebraucht|I buy cheap _-hand clothes.
brand|Marke|This _ of shoes is very expensive.
fashion|Mode|Paris is famous for _.
tight|eng|These jeans are too _.
pattern|Muster|I like the _ on your dress.
loose|locker, weit|I like _ T-shirts.
fancy|schick|We went to a _ restaurant.
nail [polish]|Nagellack|She has red nail _.
trend|Trend|Wide jeans are the new _.
casual|lässig|I wear _ clothes at the weekend.
silk|Seide|Her dress is made of _.
slim|schlank|She is tall and _.
elegant|elegant|She wore an _ black dress.
wool|Wolle|This jumper is made of _.
necklace|Halskette|She has a gold _ around her neck.
jewellery|Schmuck|Rings and chains are _.||jewelry
bracelet|Armband|She wears a _ on her arm.
fashionable|modisch|She always wears _ clothes.
stripe|Streifen|My T-shirt has a red _.
earring|Ohrring|I lost an _.
## Gute Gefühle
happy|glücklich|It’s my birthday. I am so _!|happy
proud|stolz|You won! I am _ of you.
feel|fühlen|I _ sick after the bus ride.
excited|aufgeregt vor Freude|I am so _ about the trip!
surprised|überrascht|I was _ by the party.
laugh|lachen|We _ about his joke.
smile|lächeln|Please _ for the photo!
glad|froh|I’m _ that you are here.
pleasure|Vergnügen|It’s a _ to meet you.
pride|Stolz|She showed her medal with _.
sensitive|empfindlich|I have very _ skin.
mood|Laune|He is in a bad _ today.
happiness|Glück|Money can’t buy _.
grateful|dankbar|I’m _ for your help.
joy|Freude|She jumped for _.
satisfied|zufrieden|I got a good mark and I’m _.
confident|selbstbewusst|She is _ and speaks clearly.
emotion|Gefühl|Love is a strong _.
comfort|trösten|I _ my sister when she cries.
passionate|leidenschaftlich|He is _ about football.
relieved|erleichtert|I was _ that nobody was hurt.
enthusiastic|begeistert|The fans were very _.
hopeful|zuversichtlich|I’m _ that we will win.
bravery|Tapferkeit|The soldier got a medal for _.
## Schlechte Gefühle
sad|traurig|She is crying. She is _.|sad
tired|müde|I am _. I want to go to bed.|tired
afraid|ängstlich|Don’t be _ of the dog. It’s nice.
angry|wütend|Dad is _. I broke his phone.|angry
nervous|aufgeregt|I have a test today. I am _.
bored|gelangweilt|There is nothing to do. I am _.
worried|besorgt|Mum is _ when I come home late.
cry|weinen|Babies _ when they are hungry.
lonely|einsam|I miss my friends. I feel _.
jealous|eifersüchtig|He is _ of her new bike.
worry|sich Sorgen machen|Don’t _! Everything will be OK.
fear|Angst|She has a _ of spiders.
upset|aufgebracht, bestürzt|She cried. She was very _.
shame|Scham, Schande|He looked down in _.
confused|verwirrt|I don’t understand. I’m _.
anxiety|Angst, Sorge|Exams fill him with _.
desperate|verzweifelt|He was _ and asked for help.
shocked|schockiert|I was _ when I saw the price.
panic|Panik|Stay calm! Don’t _!
disappointed|enttäuscht|I was _ because we lost.
anger|Wut|His face was red with _.
embarrassing|peinlich|I fell off my chair. How _!
scream|schreien|I _ when I see a spider.
guilt|Schuld|His face showed his _.
anxious|ängstlich, besorgt|I feel _ before a test.
furious|wütend|Dad was _ about the broken window.
sigh|seufzen|Why do you _? Are you sad?
terrified|in Panik|I was _ of the big dog.
sadness|Traurigkeit|She felt great _ when he left.
exhausted|erschöpft|I was _ after the marathon.
frustrated|frustriert|It doesn’t work! I’m so _.
envy|beneiden|I _ you! What a great holiday.
ashamed|beschämt|I lied and now I feel _.
embarrassed|verlegen|My face was red. I was _.
annoyed|genervt|He is always late. I’m _.
homesick|heimwehkrank|I miss my family. I feel _.
## Krank und gesund
pain|Schmerz|I have a _ in my back.
healthy|gesund|Fruit and vegetables are _.
medicine|Medizin|Take your _ three times a day.
ill|krank|Ben is _. He stays in bed.||sick
ambulance|Krankenwagen|Call an _! He broke his leg.
headache|Kopfschmerzen|My head hurts. I have a _.
plaster|Pflaster|I cut my finger. I need a _.||band-aid
health|Gesundheit|Sport is good for your _.
dead|tot|The fish isn’t moving. It’s _.
bandage|Verband|The nurse puts a _ on my arm.
fit|fit|I run every day to keep _.
cancer|Krebs|Smoking can cause _.
treatment|Behandlung|She got _ in hospital.
birth|Geburt|The _ of the baby was on Monday.
alive|lebendig|He is badly hurt but still _.
treat|behandeln|Doctors _ sick people.
disease|Krankheit|Malaria is a dangerous _.||illness
therapy|Therapie|After the accident he needed _.
injury|Verletzung|He can’t play because of an _.
operate|operieren|The doctors must _ on him now.
emergency|Notfall|Call 112 in an _.
virus|Virus|Flu is caused by a _.
surgery|Operation|She had _ on her knee.
asleep|am Schlafen|Be quiet! The baby is _.
infection|Infektion|I have an ear _.
pregnancy|Schwangerschaft|A _ lasts nine months.
cure|heilen|The doctors could _ the disease.
painful|schmerzhaft|The broken leg was very _.
wound|Wunde|The nurse cleaned the _.
clinic|Klinik|She works at a small _.
awake|wach|I can’t sleep. I’m still _.
surgeon|Chirurg, Chirurgin|The _ operated on his knee.
heal|verheilen|The cut on my hand will _ soon.
pale|blass|You look _. Are you ill?
recover|sich erholen|You need sleep to _.
tablet|Tablette, Tablet|I read books on my _.
pill|Tablette|Take one _ after breakfast.
prescription|Rezept (vom Arzt)|You need a _ for this medicine.
fever|Fieber|He is very hot. He has a _.||temperature
sore|wund, schmerzend|I have a _ throat.
faint|ohnmächtig werden|I _ when I see blood.
vaccine|Impfstoff|The _ protects you from flu.
[pain]killer|Schmerzmittel|Take a _killer for your headache.
cough|Husten|Take this medicine for your _.
bleed|bluten|Oh no, your nose will _ again.
rash|Hautausschlag|I have a red _ on my arm.
symptom|Symptom|A cough is a _ of a cold.
stitch|Stich (Naht)|The cut needed only one _.
allergy|Allergie|I have an _ to cats.
vomit|sich übergeben|I felt sick and had to _.
dizzy|schwindelig|The ride made me _.
sneeze|niesen|Cats make me _.
bruise|blauer Fleck|I have a big _ on my leg.
## Sucht, Seele, Behinderung
drug|Droge|Heroin is a dangerous _.
[mental] health|seelische Gesundheit|Talking helps your _ health.
stress|Stress|Exams give me a lot of _.
suffer|leiden|Many people _ from headaches.
smoke|rauchen|Don’t _! It’s bad for you.
blind|blind|He is _. He can’t see.
disabled|behindert|He is _ and uses a wheelchair.
depressed|niedergeschlagen|He is always sad. He feels _.
stressful|stressig|Exam week is always _.
deaf|taub|She is _. She can’t hear.
overweight|übergewichtig|The doctor says I am _.
wheelchair|Rollstuhl|She can’t walk. She uses a _.
addicted|süchtig|He is _ to computer games.
# Essen und Trinken
## Obst und Gemüse
apple|Apfel|The _ is red and sweet.|apple
orange|Orange|An _ is round and full of juice.|orange
cherry|Kirsche|There is a red _ on the cake.|cherry
potato|Kartoffel|We make chips from a _.|potato
banana|Banane|A _ is long and yellow.|banana
onion|Zwiebel|I cry when I cut an _.|onion
tomato|Tomate|There is a red _ in the salad.|tomato
strawberry|Erdbeere|A _ is small and red.|strawberry
carrot|Karotte|The rabbit eats a _.|carrot
pear|Birne|A _ is a green or yellow fruit.|pear
cucumber|Gurke|A _ is long and green.|cucumber
lemon|Zitrone|A _ is yellow and sour.
fruit|Obst|Apples and pears are _.
pepper|Pfeffer|I need some salt and _.
vegetable|Gemüse|A carrot is a _.
corn|Mais|Popcorn is made from _.
nut|Nuss|A squirrel eats a _.
bean|Bohne|A _ is a small vegetable.
coconut|Kokosnuss|A _ is brown and hard outside.
peach|Pfirsich|A _ is a soft, sweet fruit.
grape|Weintraube|A _ is a small green or red fruit.
garlic|Knoblauch|_ gives you bad breath.
pumpkin|Kürbis|We cut a face into a _ at Halloween.
pineapple|Ananas|A _ is yellow inside.
plum|Pflaume|A _ is a purple fruit.
cabbage|Kohl|Sauerkraut is made from _.
pea|Erbse|A _ is small, round and green.
raspberry|Himbeere|A _ is a small pink fruit.
broccoli|Brokkoli|_ is a green vegetable.
spinach|Spinat|Popeye eats _.
mushroom|Pilz|Some of these are poisonous. Don’t eat that _.
lettuce|Kopfsalat|There is _ in my burger.
melon|Melone|A _ is big, round and juicy.
celery|Sellerie|I put _ in the soup.
blueberry|Heidelbeere|A _ is small and blue.
cauliflower|Blumenkohl|_ is a white vegetable.
lentil|Linse|A _ is a tiny brown bean.
## Süßes und Snacks
[ice] cream|Eis|I eat _ cream in summer.|ice_cream
cake|Kuchen|There are candles on the _.
chips|Pommes|I eat _ with ketchup.|chips|fries
jam|Marmelade|I put strawberry _ on my toast.
sugar|Zucker|Lemonade has a lot of _.
pancake|Pfannkuchen|I’d like a _ with maple syrup.
dessert|Nachtisch|Ice cream is my favourite _.
biscuit|Keks|I eat a _ with my tea.||cookie
chocolate|Schokolade|I love white _.
candy|Süßigkeiten|Children ask for _ at Halloween.||sweets
pie|gefüllter Kuchen|Grandma makes the best apple _.
honey|Honig|Bees make _.
snack|Zwischenmahlzeit|I eat a _ between lunch and dinner.
[chewing] gum|Kaugummi|No _ gum in class!
muffin|Muffin|I had a chocolate _.
lollipop|Lutscher|The child licks a red _.
## Frühstück und Gerichte
eat|essen|We _ dinner at six.
fish|Fisch|We eat _ and chips on Fridays.
meat|Fleisch|I don’t eat _. I am a vegetarian.
chicken|Hähnchen|We eat _ and rice.|chicken
cereal|Müsli|I have _ with milk for breakfast.
cheese|Käse|Mice love _.|cheese
rice|Reis|We eat _ with chicken.
bread|Brot|I want some _ with cheese.|bread
egg|Ei|I eat a boiled _ for breakfast.|egg
pizza|Pizza|I want a _ with cheese.|pizza
butter|Butter|I put _ on my toast.|butter
soup|Suppe|I eat my _ with a spoon.|soup
sandwich|Sandwich|I take a cheese _ to school.
burger|Burger|I eat a _ with chips.
toast|Toast|I have _ and jam for breakfast.
noodle|Nudel|A long _ fell on the floor.
yoghurt|Joghurt|I eat _ with fruit.||yogurt
salad|Salat|I make a _ with tomatoes.
ham|Schinken|I like _ and cheese on my bread.
pasta|Nudeln|Spaghetti is a kind of _.||noodles
sausage|Würstchen|I have a _ with mustard.
cream|Sahne|I like strawberries with _.
turkey|Truthahn|Americans eat _ at Thanksgiving.
sauce|Soße|Pasta with tomato _ is my favourite.
bacon|Speck|I like eggs and _ for breakfast.
beef|Rindfleisch|A burger is made of _.
salmon|Lachs|_ is a pink fish.
steak|Steak|I want a big _ with chips.
pork|Schweinefleisch|Muslims don’t eat _.
lamb|Lammfleisch|We eat _ at Easter.
seafood|Meeresfrüchte|Crabs are _.
tuna|Thunfisch|I like _ on my pizza.
stew|Eintopf|Irish _ is made with lamb.
gravy|Bratensoße|I like roast beef with _.
ketchup|Ketchup|I want _ on my chips.
## Getränke
water|Wasser|I drink a glass of _.|water
drink|trinken|I _ water when I am thirsty.
tea|Tee|I drink a cup of hot _.|tea
milk|Milch|Cows give us _.|milk
juice|Saft|I drink a glass of orange _.|juice
cup|Tasse|I want a _ of tea.
glass|Glas|I drink a _ of water.
lemonade|Limonade|I drink cold _ in summer.
bottle|Flasche|I need a _ of water.
thirsty|durstig|I am _. Can I have some water?
coffee|Kaffee|I drink a cup of black _.
wine|Wein|_ is made from grapes.
beer|Bier|In Germany you can buy _ at 16.
[soft] drink|Erfrischungsgetränk|Cola is a _ drink.
alcohol|Alkohol|There is no _ in this drink.
straw|Strohhalm|I drink my cola with a _.
mug|Becher|I drink coffee from a big _.
beverage|Getränk|Tea is a hot _.
sip|Schluck|Can I have a _ of your drink?
thirst|Durst|After the run I had a great _.
smoothie|Smoothie|I made a banana _.
## Kochen
can|Dose|I open a _ of tomatoes.||tin
salt|Salz|The soup needs some _.
plate|Teller|Put the meat on your _.
knife|Messer|Cut the bread with a _.
recipe|Rezept|I found a _ for apple pie.
fork|Gabel|I eat with a knife and _.
bake|backen|We _ a cake for Mum.
spoon|Löffel|I eat my yoghurt with a _.
piece|Stück|Can I have a _ of cake?
bunch|Bund, Strauß|I bought a _ of flowers.
mix|mischen|_ the eggs with the flour.
pound|Pfund|A _ is about 450 grams.
raw|roh|Sushi is made with _ fish.
pour|gießen|_ the milk into a glass.
tin|Dose|Open the _ of tomatoes.||can
slice|Scheibe|I eat a _ of bread.
stir|umrühren|_ the soup with a spoon.
spice|Gewürz|Pepper is a _.
jar|Glas (für Marmelade)|There is some jam in the _.
roast|Braten-, geröstet|We eat _ beef on Sundays.
dough|Teig|Make the _ for the pizza.
grill|grillen|We _ sausages in the garden.
peel|schälen|_ the potatoes first.
flour|Mehl|Bread is made of _ and water.
chop|klein schneiden|_ the onions with a knife.
packet|Päckchen|I bought a _ of crisps.
herb|Kraut (Gewürz)|Basil is a _.
crust|Kruste|I don’t eat the _ of the bread.
mustard|Senf|I eat my sausage with _.
fry|braten|You can _ the fish in oil.
vinegar|Essig|The British put _ on their chips.
boil|kochen (Wasser)|You must _ the eggs for six minutes.
ingredient|Zutat|Flour is an _ for bread.
## Im Restaurant
order|bestellen|I’d like to _ a pizza, please.
buy|kaufen|We _ milk at the supermarket.
price|Preis|The _ is two pounds.
bill|Rechnung|Can I have the _, please?||check
hungry|hungrig|I am _. When is lunch?
menu|Speisekarte|Can we see the _, please?
starter|Vorspeise|We have soup as a _.||appetizer
course|Gang (beim Essen)|The main _ was fish.
waiter|Kellner|The _ brings our food.
bar|Bar|We had a drink at the _.
serve|servieren|They _ breakfast until ten.
fresh|frisch|The bread is _ from the oven.
taste|schmecken|These cookies _ of chocolate.
reserve|reservieren|I want to _ a table for four.
tip|Trinkgeld|The waiter was nice. I gave him a _.
bite|beißen|Does your dog _?
portion|Portion|I want a small _ of rice.
smell|riechen|Roses _ good.
meal|Mahlzeit|Lunch is my favourite _.
chef|Koch, Köchin|The _ works in a restaurant kitchen.
disgusting|ekelhaft|Yuck! This tastes _.
dish|Gericht|My favourite _ is lasagne.
delicious|köstlich|This cake is _. I want more.
frozen|tiefgekühlt|The _ peas are in the freezer.
bitter|bitter|Black coffee is _.
feast|Festessen|The king gave a great _.
swallow|schlucken|_ the pill with some water.
appetite|Appetit|I’m ill and have no _.
tasty|lecker|This soup is very _.
rotten|verfault|This egg smells. It’s _.
picnic|Picknick|We had a _ in the park.
tray|Tablett|The waiter carries the cups on a _.
salty|salzig|Sea water is _.
flavour|Geschmack|What _ of ice cream do you want?||flavor
juicy|saftig|The orange is sweet and _.
chew|kauen|_ your food well.
barbecue|Grillfest|We have a _ in the garden.
spicy|scharf gewürzt|The curry is hot and _.
[takeaway]|Essen zum Mitnehmen|I’m too tired to cook. Let’s get a _.
## Gesunde Ernährung
fat|Fett|Butter is almost all _.
diet|Ernährung|Fruit is part of a healthy _.
protein|Eiweiß|Eggs have a lot of _.
hunger|Hunger|Many people in the world die of _.
nutrition|Ernährung|Good _ keeps you healthy.
vitamin|Vitamin|Oranges have a lot of _ C.
vegan|vegan|She is _. She eats no eggs or cheese.
calorie|Kalorie|There isn’t one _ in water.
obesity|Übergewicht|Too much sugar can lead to _.
vegetarian|vegetarisch|I don’t eat meat. I am _.
allergic|allergisch|I am _ to nuts.
starve|verhungern|Without food the animals will _.
# Stadt und Verkehr
## In der Stadt
market|Markt|We buy fresh fruit at the _.
park|Park|We play football in the _.
hospital|Krankenhaus|The doctor works in a _.
shop|Geschäft|You can buy bread in this _.||store
[swimming] pool|Schwimmbad|We swim in the _ pool.
bench|Bank zum Sitzen|We sit on a _ in the park.
bakery|Bäckerei|The bread from this _ is great.||baker's, bakers
[post] office|Post|I buy stamps at the _ office.
zoo|Zoo|We saw lions at the _.
[police] station|Polizeiwache|The thief is at the _ station.
building|Gebäude|The town hall is a big _.
[town] hall|Rathaus|The mayor works in the _ hall.
supermarket|Supermarkt|We buy our food at the _.
fountain|Brunnen|There is water in the _.
[department] store|Kaufhaus|You can buy everything in a _ store.
fire [station]|Feuerwache|The red trucks are at the fire _.
[fire] brigade|Feuerwehr|It’s burning! Call the _ brigade!
[shopping] centre|Einkaufszentrum|There are 100 shops in the _ centre.
restaurant|Restaurant|We eat in an Italian _.
exchange|austauschen, umtauschen|You can _ the shirt at the shop.
mayor|Bürgermeister, Bürgermeisterin|The _ opened the new library.
embassy|Botschaft|I lost my passport. I went to the _.
cemetery|Friedhof|My grandpa’s grave is in the _.
aquarium|Aquarium|We saw sharks at the _.
trolley|Einkaufswagen|I push the _ through the supermarket.
escalator|Rolltreppe|Take the _ to the first floor.
## Nach dem Weg fragen
right|rechts|The opposite of left is _.
between|zwischen|B is _ A and C.
left|links|The opposite of right is _.
far|weit|Is it _ from here?
turn|abbiegen|At the corner, _ left.
street|Straße im Ort|My friend lives in the same _.||road
road|Straße, Fahrbahn|Look left and right. Then cross the _.||street
[straight] on|geradeaus|Don’t turn. Go _ on.
cross|überqueren|You can _ the river here.
[traffic] light|Ampel|The _ light is red. Stop!
corner|Ecke|The shop is on the _ of the street.
opposite|gegenüber|The bank is _ the school.
crossing|Kreuzung|Stop at the _.||crossroads, intersection
roundabout|Kreisverkehr|Cars drive in a circle at a _.
location|Ort, Lage|The hotel is in a great _.
path|Weg, Pfad|Walk along the _ through the woods.
direction|Richtung|You are going in the wrong _.
distance|Entfernung|The _ to London is 50 miles.
nearby|in der Nähe|Is there a supermarket _?
## Bus, Bahn, Schiff, Flugzeug
[train] station|Bahnhof|There are ten platforms at the _ station.
train|Zug|The _ is at platform two.|train
ship|Schiff|The _ crosses the ocean.
[bus] stop|Bushaltestelle|We wait at the _ stop.
bus|Bus|I go to school by _.|bus
plane|Flugzeug|The _ flies to New York.|plane|airplane
boat|Boot|We row the _ across the lake.|boat
underground|U-Bahn|In London we take the _.||tube, subway
taxi|Taxi|We take a _ to the airport.||cab
ferry|Fähre|The _ takes cars to the island.
tram|Straßenbahn|The _ runs through the city.
helicopter|Hubschrauber|A _ can land on a roof.
harbour|Hafen|Many ships are in the _.||harbor, port
[air]craft|Luftfahrzeug|This _craft can carry 300 people.
[public] transport|öffentliche Verkehrsmittel|Buses are _ transport.
[track]|Gleis|The train is on _ three.
port|Hafen (für Schiffe)|Hamburg has a big _.
crew|Besatzung|The _ of the ship was very friendly.
transport|Verkehrsmittel, Beförderung|Buses are public _.
route|Strecke|This is the shortest _ to the beach.
wing|Flügel, Tragfläche|I sit next to the _ of the plane.
pilot|Pilot, Pilotin|The _ flies the plane.
railway|Eisenbahn|The _ goes through the tunnel.||railroad
platform|Bahnsteig|The train leaves from _ six.
rail|Schiene|The train came off the _.
[rush] hour|Hauptverkehrszeit|Trains are full in the _ hour.
cancel|absagen, streichen|They had to _ the flight.
fare|Fahrpreis|The bus _ is two pounds.
commute|pendeln|Many people _ to work by train.
## Auto und Straße
car|Auto|Dad drives a red _.|car
bridge|Brücke|Walk over the _ to the other side.
bike|Fahrrad|I ride my _ to school.|bike|bicycle
pavement|Gehweg|Walk on the _, not on the road.||sidewalk
[car] park|Parkplatz|There are fifty spaces in the _ park.
motorbike|Motorrad|She wears a helmet on her _.||motorcycle
traffic|Verkehr|There is a lot of _ on the road.
scooter|Roller|She goes to school on her _.
[cycle] lane|Radweg|I ride my bike on the _ lane.
[road] sign|Verkehrsschild|The _ sign says “Stop”.
[gas] station|Tankstelle (USA)|The car is empty. Where is a _ station?
fine|Geldstrafe|I paid a _ because I was too fast.
[seat] belt|Sicherheitsgurt|Always wear your _ belt in the car.
van|Lieferwagen|The parcels are in a white _.
speed|Geschwindigkeit|The _ limit is 30.
[driving] licence|Führerschein|You need a _ licence to drive a car.
truck|Lastwagen (USA)|The _ carries heavy boxes.||lorry
[traffic] jam|Stau|We were late because of a _ jam.
lane|Fahrspur|Stay in the left _.
vehicle|Fahrzeug|A truck is a big _.
motor|Motor|The _ of the boat is broken.
fuel|Kraftstoff|The car needs _.
accident|Unfall|There was an _ on the motorway.
crash|Zusammenstoß|Two people were hurt in the car _.
tunnel|Tunnel|The train goes through a _.
toll|Maut|You pay a _ to use this bridge.
helmet|Helm|Wear a _ when you ride your bike.
brake|bremsen|_! There’s a child on the road!
petrol|Benzin|The car needs _.||gas, gasoline
pedestrian|Fußgänger, Fußgängerin|A _ walks on the pavement.
[zebra] crossing|Zebrastreifen|Cross the road at the _ crossing.
motorway|Autobahn|Cars drive very fast on the _.||highway, freeway
lorry|Lastwagen|The _ carries wood.||truck
## Stadt und Land
city|Großstadt|London is a very big _.
town|kleine Stadt|We live in a small _.
village|Dorf|Only 200 people live in our _.
crowded|überfüllt|The bus is _. I can’t sit down.
area|Gegend|There are no shops in this _.
district|Bezirk|This is the richest _ of the city.
construction|Bau|The _ of the bridge took two years.
crowd|Menschenmenge|There was a big _ at the concert.
noise|Lärm|I can’t sleep because of the _.
facilities|Einrichtungen|The town has great sports _.
urban|städtisch|Trams are typical of _ areas.
architecture|Architektur|I like the modern _ of this city.
resident|Bewohner, Bewohnerin|Every _ got a letter from the city.
rural|ländlich|There are few buses in _ areas.
factory|Fabrik|This _ makes cars.
infrastructure|Infrastruktur|Good roads are part of the _.
countryside|ländliche Gegend|There are many farms in the _.
suburb|Vorort|We live in a _ outside the city.
slum|Elendsviertel|Many poor people live in this _.
inhabitant|Einwohner, Einwohnerin|Every _ of the village knows her.
# Reisen
## Reise planen
world|Welt|There are seven billion people in the _.
country|Land|France is a _ in Europe.
visit|besuchen|We _ my aunt in Hamburg.
travel|reisen|I want to _ around the world.
trip|Ausflug|We go on a _ to the zoo.
map|Landkarte|Find the town on the _.
holiday|Urlaub|We are on _ in Italy.||vacation
journey|Reise|The train _ takes three hours.
ticket|Fahrkarte|You need a _ for the train.
passport|Reisepass|Show me your _ at the airport.
tourist|Tourist, Touristin|The _ takes photos of Big Ben.
book|buchen|You can _ the hotel online.
[travel] insurance|Reiseversicherung|You should buy _ insurance for your trip.
[return] ticket|Hin- und Rückfahrkarte|A _ ticket takes you there and back.
[travel] agency|Reisebüro|You can book a trip at a _ agency.
recommend|empfehlen|Can you _ a good hotel?
tourism|Tourismus|Many people in Spain live from _.
currency|Währung|The euro is the _ in Germany.
destination|Reiseziel|Our holiday _ is Greece.
visa|Visum|You need a _ for this country.
reservation|Reservierung|I have a _ for two nights.
brochure|Broschüre|The hotel has a nice _.
leaflet|Faltblatt|Take a _ about the museum.
## Am Flughafen
flight|Flug|Our _ to Rome takes two hours.
airport|Flughafen|The plane lands at the _.
suitcase|Koffer|I put my clothes in my _.
leave|abfahren|Trains _ from platform three.
border|Grenze|We cross the _ to Poland.
pack|packen|I must _ my suitcase tonight.
arrive|ankommen|We _ at the hotel at six.
luggage|Gepäck|Our _ is in the car.||baggage
[lost] property|Fundbüro|Ask for your bag at _ property.
[check] in|einchecken|We must _ in two hours before the flight.
[board]|an Bord gehen|You can _ the plane at gate four.
[hand] luggage|Handgepäck|You can take one _ bag on the plane.
arrival|Ankunft|We called Mum after our _.
delay|Verspätung|The train has a _ of 20 minutes.
passenger|Fahrgast|Every _ needs a ticket.
departure|Abfahrt|The _ is at nine from platform two.
customs|Zoll|They checked our bags at _.
aisle|Gang (im Flugzeug)|I want a seat on the _.
jet [lag]|Jetlag|After the long flight I had jet _.
unpack|auspacken|We _ our bags at the hotel.
stopover|Zwischenstopp|We had a _ in Dubai.
## Hotel und Camping
stay|bleiben|We _ in London for a week.
hotel|Hotel|We sleep in a _ near the beach.
tent|Zelt|We sleep in a _ at the campsite.
[sleeping] bag|Schlafsack|I sleep in a _ bag in my tent.
[youth] hostel|Jugendherberge|Our class stays at a _ hostel.
soap|Seife|Wash your hands with _.
towel|Handtuch|I dry my hair with a _.
torch|Taschenlampe|It’s dark. Where is my _?||flashlight
double [room]|Doppelzimmer|We booked a double _ with a big bed.
toothbrush|Zahnbürste|I clean my teeth with a _.
campsite|Campingplatz|We put up our tent on the _.
resort|Ferienort|We stayed at a holiday _.
cabin|Hütte, Kabine|We slept in a _ in the woods.
hairbrush|Haarbürste|I need my _ for my long hair.
lobby|Eingangshalle|Wait for me in the hotel _.
accommodation|Unterkunft|We need _ for two nights.
hostel|Herberge|We slept in a cheap _.
campfire|Lagerfeuer|We sit around the _ and sing.
## Am Meer
beach|Strand|We build sandcastles on the _.
sunglasses|Sonnenbrille|I wear _ in the sun.
[life] jacket|Schwimmweste|Wear a _ jacket on the boat.
deck|Deck|We sat on the _ of the ship.
shell|Muschel|I found a pretty _ on the beach.
cruise|Kreuzfahrt|We went on a _ around Italy.
sailor|Seemann|The _ works on a big ship.
bikini|Bikini|She wears a _ at the beach.
seaside|Küste, Meer|We spent a day at the _.
lighthouse|Leuchtturm|The _ shows ships the way.
canoe|Kanu|We went down the river in a _.
swimming [trunks]|Badehose|He wears swimming _ at the pool.
[sun]cream|Sonnencreme|Put _cream on your nose.
sunburn|Sonnenbrand|I have a _ on my back.
## Ausflüge und Besichtigungen
photo|Foto|I take a _ of the castle.||picture
camera|Kamera|I take photos with my _.
postcard|Postkarte|I write a _ to Grandma.
guide|Reiseführer, Reiseführerin|Our _ shows us the old town.
abroad|im Ausland|She lives _, in Canada.
umbrella|Regenschirm|It’s raining. Take your _.
opening [hours]|Öffnungszeiten|The opening _ are nine to five.
[first]-aid kit|Verbandkasten|The plasters are in the _-aid kit.
tour|Rundgang, Rundfahrt|We took a boat _ on the Thames.
view|Aussicht|From the tower you have a great _.
sightseeing|Besichtigung|We go _ in London.
culture|Kultur|I want to learn about their _.
memory|Erinnerung|The trip is a happy _.
trail|Wanderweg|Follow the _ up the mountain.
adventure|Abenteuer|The trip was an exciting _.
discover|entdecken|We want to _ new places.
admission|Eintritt|_ to the museum is free.
explore|erkunden|We want to _ the old town.
[guided] tour|Führung|We took a _ tour of the castle.
visitor|Besucher, Besucherin|Every _ gets a map of the zoo.
expedition|Expedition|They went on an _ to the North Pole.
compass|Kompass|A _ shows you where north is.
hike|Wanderung|We went on a long _ in the hills.
scenery|Landschaft (Aussicht)|I love the wild _ of Ireland.
wander|umherstreifen|We _ through the old streets.
hiking|Wandern|We go _ in the mountains.
backpack|Rucksack|I carry my things in a _.
traveller|Reisender, Reisende|The _ carried a heavy bag.||traveler
[fun]fair|Jahrmarkt|We ate candy at the _fair.
climber|Kletterer, Kletterin|The _ reached the top of the mountain.
souvenir|Andenken|I bought a _ in London.
binoculars|Fernglas|I watch birds with my _.
hitchhike|trampen|It can be dangerous to _.
# Großbritannien
## London
museum|Museum|You can see old things in a _.
tower|Turm|We climb up the high _.
square|Platz|There is a market on the _.
statue|Statue|There is a _ of the king.
[big] wheel|Riesenrad|From the _ wheel you can see all of London.
[river] bank|Flussufer|We walk along the _ bank.
guard|Wache|The _ stands in front of the palace.
[crown] jewels|Kronjuwelen|The _ jewels are in the Tower of London.
[double]-decker|Doppeldeckerbus|I sit upstairs on the red _-decker.
sight|Sehenswürdigkeit|Big Ben is a famous _.
wax|Wachs|At Madame Tussauds the stars are made of _.
monument|Denkmal|This _ remembers the dead soldiers.
landmark|Wahrzeichen|Big Ben is a famous _.
borough|Stadtbezirk|Camden is a _ of London.
raven|Rabe|A _ is a big black bird.
cathedral|Dom|The _ is bigger than the church.
skyline|Skyline|You can see the city’s _ from the boat.
Londoner|Londoner, Londonerin|She was born in London. She is a _.
busker|Straßenmusiker, Straßenmusikerin|A _ plays the guitar in the station.
## Schottland, Wales, Irland
Scotland|Schottland|Loch Ness is a lake in _.
Ireland|Irland|Dublin is the capital of _.
Wales|Wales|Cardiff is the capital of _.
[Northern] Ireland|Nordirland|Belfast is the capital of _ Ireland.
Scottish|schottisch|The kilt is a _ skirt for men.
Irish|irisch|St Patrick’s Day is an _ holiday.
Welsh|walisisch|The _ flag has a red dragon on it.
Celtic|keltisch|Welsh is a _ language.
clan|Clan|Every Scottish _ has its own tartan.
highlands|Hochland|There are high mountains in the Scottish _.
harp|Harfe|The _ has many strings. It’s on Irish coins.
thistle|Distel|The _ is the flower of Scotland.
tartan|Schottenmuster|The kilt has a red _.
kilt|Schottenrock|The Scottish man wears a _.
shamrock|Kleeblatt|The _ is green and has three leaves.
leek|Lauch|A _ is a long green and white vegetable.
bagpipes|Dudelsack|The Scottish man plays the _.
leprechaun|irischer Kobold|A _ is a small man with a pot of gold.
daffodil|Narzisse|The yellow _ is the flower of Wales.
## Das Königshaus
king|König|The _ lives in a palace.
queen|Königin|The _ wears a crown.
crown|Krone|The queen has a gold _ on her head.
prince|Prinz|The son of a king is a _.
princess|Prinzessin|The daughter of a king is a _.
palace|Palast|The king lives in a big _.
[Royal] Family|Königsfamilie|The _ Family lives in the palace.
royal|königlich|The _ wedding was on TV.
kingdom|Königreich|The king rules his _.
duke|Herzog|The _ is a brother of the king.
throne|Thron|The king sits on his _.
reign|Herrschaft|Queen Victoria’s _ was very long.
heir|Erbe, Thronfolger|The prince is the _ to the throne.
carriage|Kutsche|The queen came in a golden _.
duchess|Herzogin|The wife of a duke is a _.
coronation|Krönung|The _ of the king was in the church.
jubilee|Jubiläum|The queen celebrated her golden _.
## Land und Bevölkerung
home|Zuhause|I want to go _ now.
English|Englisch|People in London speak _.
England|England|London is in _.
flag|Flagge|The British _ is red, white and blue.
[United] Kingdom|Vereinigtes Königreich|Scotland is part of the _ Kingdom.
British|britisch|The pound is _ money.
capital|Hauptstadt|Paris is the _ of France.
population|Bevölkerung|The _ of London is nine million.
county|Grafschaft|Kent is a _ in England.
[Union] Jack|britische Flagge|The _ Jack is red, white and blue.
[national] anthem|Nationalhymne|They sing the _ anthem before the match.
Great [Britain]|Großbritannien|London is the capital of Great _.
Commonwealth|Commonwealth|Canada is a member of the _.
pub|Kneipe|They drink beer in a _.
postbox|Briefkasten|Put the letter in the red _.
## Feste und Bräuche
tradition|Tradition|Tea at five is a British _.
custom|Brauch|Shaking hands is an old _.
[afternoon] tea|Nachmittagstee|We have _ tea with cakes at four.
cricket|Cricket|In _ you need a bat and white clothes.
[Boxing] Day|zweiter Weihnachtstag|The day after Christmas is _ Day.
parade|Umzug|There’s a _ on St Patrick’s Day.
carnival|Karneval|There is a big _ in Rio.
cracker|Knallbonbon|There’s a small present in the Christmas _.
[Bonfire] Night|Feuernacht am 5. November|There are fireworks on _ Night.
scone|englisches Teegebäck|I eat a _ with cream and jam.
# USA
## Alltag und Kultur
state|Bundesstaat|Texas is a big _ in the USA.
America|Amerika|New York is a city in _.
nation|Nation|The whole _ watched the final.
[high] school|weiterführende Schule (USA)|American teens go to _ school.
American|amerikanisch|Baseball is an _ sport.
[United] States|Vereinigte Staaten|Texas is in the _ States.
[road] trip|Reise mit dem Auto|We went on a _ trip across the USA.
[Stars] and Stripes|amerikanische Flagge|The US flag is called the _ and Stripes.
baseball|Baseball|You need a bat and a glove for _.
Thanksgiving|Erntedankfest (USA)|Americans eat turkey at _.
ranch|Ranch|There are 500 cows on this _ in Texas.
cowboy|Cowboy|The _ rides a horse and wears a big hat.
patriotic|patriotisch|He has a flag. He is very _.
prom|Abschlussball|She wears a long dress to the school _.
diner|Schnellrestaurant (USA)|We ate burgers in an American _.
rodeo|Rodeo|The cowboy rides a bull at the _.
cheerleader|Cheerleader|The _ dances at the football game.
## New York
[fire] escape|Feuerleiter|Climb down the _ escape if it burns.
block|Häuserblock|Walk one _ and turn right.
avenue|Allee|Trees grow along the _.
downtown|Innenstadt|The big shops are in _ Chicago.
[Statue] of Liberty|Freiheitsstatue|The _ of Liberty stands in New York Harbor.
subway|U-Bahn (USA)|In New York you take the _.||underground
elevator|Aufzug (USA)|The _ goes up to floor 86.
billboard|Werbetafel|There is a huge _ at Times Square.
sidewalk|Gehweg (USA)|In New York people walk on the _.
commuter|Pendler, Pendlerin|The _ takes the train to work.
bagel|Bagel|A _ is round bread with a hole.
skyscraper|Wolkenkratzer|A _ has over 40 floors.
crosswalk|Zebrastreifen (USA)|In the US you cross the street at a _.
## Einwanderung und Vielfalt
majority|Mehrheit|The _ of the class said yes.
origin|Herkunft|What is the _ of this word?
immigration|Einwanderung|America has a long history of _.
minority|Minderheit|A _ is a small group in a country.
heritage|Erbe|Old castles are part of our _.
citizenship|Staatsbürgerschaft|She has German _ now.
diverse|vielfältig|New York is a very _ city.
Hispanic|hispanisch|Many _ people in the US speak Spanish.
homeland|Heimatland|He left his _ because of the war.
immigrant|Einwanderer, Einwanderin|An _ comes to live in a new country.
[melting] pot|Schmelztiegel|New York is called a _ pot of cultures.
refugee|Flüchtling|The _ left his country in the war.
migrant|Migrant, Migrantin|A _ moves to another country.
bilingual|zweisprachig|She speaks German and Turkish. She is _.
multicultural|multikulturell|London is a _ city.
emigrate|auswandern|They want to _ to Canada.
## Siedler und Ureinwohner
[gold] rush|Goldrausch|Many people came in the _ rush of 1849.
[Native] American|Ureinwohner, Ureinwohnerin (USA)|A _ American chief spoke to the settlers.
independence|Unabhängigkeit|India won its _ in 1947.
settle|sich niederlassen|Many farmers wanted to _ in the West.
buffalo|Bison|The Sioux hunted the _.
tribe|Stamm|The Sioux are a Native American _.
pioneer|Pionier, Pionierin|The _ went west in a wagon.
wagon|Planwagen|The family travelled west in a _.
explorer|Entdecker, Entdeckerin|Captain Cook was a famous _.
[Pilgrim] Fathers|Pilgerväter|The _ Fathers came on the Mayflower.
descendant|Nachfahre, Nachfahrin|He is a _ of the king.
settler|Siedler, Siedlerin|The first _ built a wooden house.
## Sklaverei und Bürgerrechte
slave|Sklave, Sklavin|A _ had to work without pay.
[civil] war|Bürgerkrieg|The American _ war ended in 1865.
[civil] rights|Bürgerrechte|Dr King fought for _ rights.
liberty|Freiheit|The Statue of _ is in New York.
racism|Rassismus|We say no to _.
slavery|Sklaverei|Lincoln wanted to end _.
boycott|Boykott|The bus _ in Montgomery began in 1955.
plantation|Plantage|Slaves worked on the cotton _.
segregation|Rassentrennung|_ kept black and white people apart.
abolish|abschaffen|Lincoln wanted to _ slavery.
movement|Bewegung|Dr King led the civil rights _.
## Natur in den USA
[national] park|Nationalpark|Yellowstone is a _ park.
canyon|Schlucht|The Grand _ is in Arizona.
prairie|Prärie|There is only grass on the _.
cactus|Kaktus|A _ needs very little water.
coyote|Kojote|A _ looks like a small wolf.
wildfire|Waldbrand|The _ in California burned for weeks.
alligator|Alligator|An _ lives in the swamps of Florida.
rattlesnake|Klapperschlange|The _ makes a noise with its tail.
geyser|Geysir|Hot water shoots out of the _.
# Die Welt
## Länder
Germany|Deutschland|Berlin is the capital of _.
Canada|Kanada|Toronto is a big city in _.
China|China|Beijing is in _.
France|Frankreich|Paris is in _.
Russia|Russland|Moscow is in _.
Japan|Japan|Tokyo is in _.
Mexico|Mexiko|Tacos come from _.
Italy|Italien|Rome is in _.
Spain|Spanien|Madrid is in _.
Brazil|Brasilien|Rio is in _.
Egypt|Ägypten|The pyramids are in _.
Greece|Griechenland|Athens is in _.
Poland|Polen|Warsaw is in _.
Switzerland|die Schweiz|Zurich is in _.
Sweden|Schweden|Stockholm is in _.
Syria|Syrien|Damascus is in _.
Ukraine|die Ukraine|Kyiv is in _.
Austria|Österreich|Vienna is in _.
Afghanistan|Afghanistan|Kabul is in _.
Belgium|Belgien|Brussels is in _.
Norway|Norwegen|Oslo is in _.
Portugal|Portugal|Lisbon is in _.
Denmark|Dänemark|Copenhagen is in _.
Croatia|Kroatien|Zagreb is in _.
## Sprachen und Nationalitäten
German|Deutsch|People in Berlin speak _.
language|Sprache|English is a world _.
foreign|ausländisch|Spanish is a _ language for me.
[mother] tongue|Muttersprache|My _ tongue is German.
[official] language|Amtssprache|English is an _ language in India.
French|französisch|_ bread is long and thin.
European|europäisch|Spain is a _ country.
Russian|russisch|Moscow is a _ city.
Chinese|chinesisch|The panda is a _ animal.
Japanese|japanisch|Sushi is a _ dish.
Spanish|spanisch|Paella is a _ dish.
Canadian|kanadisch|The _ flag has a red leaf on it.
Italian|italienisch|Pizza is an _ dish.
native|einheimisch|Kangaroos are _ to Australia.
Polish|polnisch|Warsaw is a _ city.
Turkish|türkisch|Döner is a _ dish.
nationality|Staatsangehörigkeit|What is your _? I’m French.
foreigner|Ausländer, Ausländerin|A _ asked me the way.
## Karte und Kontinente
south|Süden|Italy is in the _ of Europe.
north|Norden|Scotland is in the _ of Britain.
west|Westen|The sun goes down in the _.
east|Osten|The sun rises in the _.
region|Region|Wales is a _ with many mountains.
mainland|Festland|The ferry goes from the island to the _.
[European] Union|Europäische Union|France is in the _ Union.
Europe|Europa|France is a country in _.
Africa|Afrika|Kenya is a country in _.
Asia|Asien|China is a country in _.
province|Provinz|Ontario is a _ in Canada.
territory|Gebiet|This _ belongs to Canada.
peninsula|Halbinsel|Italy is a _.
continent|Kontinent|Africa is a _, not a country.
equator|Äquator|It’s always hot at the _.
overpopulation|Überbevölkerung|Too many people: _ is a problem.
## Australien und Neuseeland
Australia|Australien|Kangaroos live in _.
kangaroo|Känguru|A _ can jump very far.
Australian|australisch|The koala is an _ animal.
New [Zealand]|Neuseeland|The Maori live in New _.
indigenous|einheimisch, indigen|The Maori are _ people.
coral|Koralle|A _ looks like a plant but is an animal.
reef|Riff|Many fish live at the coral _.
[Aboriginal] art|Kunst der Ureinwohner Australiens|_ art often shows animals in dots.
kiwi|Kiwi|The _ is a bird from New Zealand.
surfer|Surfer, Surferin|The _ is waiting for a big wave.
outback|australisches Hinterland|Few people live in the _.
boomerang|Bumerang|Throw the _ and it comes back.
emu|Emu|An _ is a big bird that can’t fly.
koala|Koala|A _ sleeps in a tree all day.
bushfire|Buschfeuer|A _ killed many koalas in Australia.
## Indien und Afrika
India|Indien|Delhi is in _.
South [Africa]|Südafrika|Cape Town is in South _.
Indian|indisch|Curry is an _ dish.
African|afrikanisch|The lion is an _ animal.
temple|Tempel|Hindus pray in a _.
Nigeria|Nigeria|Lagos is a big city in _.
empire|Weltreich|The British _ was very large.
drum|Trommel|He plays an African _ with his hands.
township|Township|Soweto is a _ in South Africa.
curry|Curry|_ is a spicy Indian dish.
colony|Kolonie|India was a British _.
Hindi|Hindi|Many people in India speak _.
safari|Safari|We saw lions on a _ in Kenya.
apartheid|Apartheid|_ in South Africa ended in 1994.
monsoon|Monsun|The _ brings heavy rain to India.
sari|Sari|The Indian woman wears a silk _.
rickshaw|Rikscha|We went through Delhi in a _.
savanna|Savanne|Lions live on the African _.
# Geschichte und Politik
## Ritter und Mittelalter
castle|Burg|The king lived in a _.
sword|Schwert|The knight fights with a _.
knight|Ritter|The _ rides a white horse.
treasure|Schatz|The pirates hid their _ on an island.
ancient|sehr alt, antik|The pyramids are _.
servant|Diener, Dienerin|The _ brought the king his food.
invention|Erfindung|The wheel is an important _.
invent|erfinden|Who did _ the telephone?
[Middle] Ages|Mittelalter|Knights lived in the _ Ages.
industrial|industriell|Manchester was an _ city.
historical|geschichtlich|I like _ films about knights.
Roman|römisch|Caesar was a _ leader.
historic|historisch|This is a _ building from 1600.
shield|Schild (Waffe)|The knight carries a sword and a _.
emperor|Kaiser|Nero was a Roman _.
noble|adlig, edel|The knight came from a _ family.
colonial|kolonial|India has a long _ history.
arrow|Pfeil|Robin Hood shot an _.
monk|Mönch|The _ lived in a monastery.
armour|Rüstung|The knight wears heavy _.||armor
peasant|Bauer (früher)|A _ worked for his lord.
Viking|Wikinger|The _ came to England by ship.
lord|Lord, Herr|The _ owned the land and the castle.
## Sagen und Fabelwesen
ghost|Geist|I saw a _ in the old castle.
hero|Held|Robin Hood is a _.
legend|Sage|The _ of Robin Hood is very old.
dragon|Drache|The _ can breathe fire.
witch|Hexe|The _ flies on a broom.
pirate|Pirat, Piratin|The _ looks for gold.
wizard|Zauberer|Merlin was a great _.
spirit|Geist (Seele)|The _ of the dead king walks at night.
magic|Zauberei|Harry Potter can do _.
giant|Riese|The _ is ten metres tall.
monster|Monster|There is a _ under my bed!
myth|Mythos|It’s only a _. It isn’t true.
## Krieg und Frieden
win|gewinnen|We want to _ the match.
attack|angreifen|Sharks don’t often _ people.
kill|töten|Hunters _ wild animals.
die|sterben|Plants _ without water.
army|Armee|The Roman _ came to Britain.
battle|Schlacht|Many men died in the _.
enemy|Feind|The _ attacked at night.
soldier|Soldat, Soldatin|A _ fights in the army.
[World] War|Weltkrieg|The Second _ War ended in 1945.
[Cold] War|Kalter Krieg|Berlin was divided in the _ War.
troops|Truppen|The president sent _ to the border.
bomb|Bombe|A _ destroyed the bridge.
threat|Bedrohung|Climate change is a _ to us all.
navy|Marine|She works on a ship in the _.
defence|Verteidigung|The wall was a good _.||defense
defend|verteidigen|The soldiers _ the castle.
capture|gefangen nehmen|They want to _ the enemy.
conflict|Konflikt|They want to solve the _.
weapon|Waffe|A gun is a dangerous _.
treaty|Staatsvertrag|The two countries signed a peace _.
bullet|Kugel (Waffe)|The _ hit him in the leg.
invasion|Invasion|The Viking _ began in 793.
explosion|Explosion|We heard a loud _.
veteran|Veteran, Veteranin|He is a _ of the Vietnam War.
ally|Verbündeter, Verbündete|The USA was an _ of Britain.
surrender|sich ergeben|We will fight and never _!
survivor|Überlebender, Überlebende|There was only one _ of the crash.
negotiate|verhandeln|They _ about the price.
general|General|The _ gives orders to the army.
explode|explodieren|The bomb can _ at any time.
conquer|erobern|Napoleon wanted to _ Russia.
invade|einmarschieren in|The Romans wanted to _ Britain.
officer|Offizier, Beamter|The _ gives the soldiers an order.
## Verbrechen und Polizei
police|Polizei|Call the _! Someone broke in.
crime|Verbrechen|Stealing is a _.
prison|Gefängnis|The thief is in _.||jail
steal|stehlen|Don’t _ other people’s things.
thief|Dieb, Diebin|The _ took my bag.
gun|Schusswaffe|The policeman has a _.
escape|entkommen|They want to _ from prison.
murder|Mord|The police found out about the _.
arrest|verhaften|The police want to _ the thief.
criminal|Straftäter, Straftäterin|The _ is in prison.
violence|Gewalt|_ is never the answer.
suspect|Verdächtiger, Verdächtige|The police asked the _ questions.
rob|ausrauben|They wanted to _ a bank.
terrorist|Terrorist, Terroristin|A _ put a bomb in the station.
victim|Opfer|The police helped the _.
investigate|ermitteln|The police _ the murder.
alarm|Alarm|The fire _ is very loud.
gang|Bande|The police stopped a _ of thieves.
terrorism|Terrorismus|We must fight _.
detective|Detektiv, Detektivin|Sherlock Holmes is a _.
prisoner|Gefangener, Gefangene|The _ wants to escape.
clue|Hinweis, Spur|The detective found a _.
robbery|Raubüberfall|The bank _ was in the news.
hostage|Geisel|The robber took a _ in the bank.
kidnap|entführen|They wanted to _ the rich man’s son.
burglary|Einbruch|There was a _ in our street.
smuggle|schmuggeln|They _ drugs across the border.
## Gericht und Gesetz
[death] penalty|Todesstrafe|Some US states have the _ penalty.
law|Gesetz|Everybody must follow the _.
justice|Gerechtigkeit|We want _ for the victims.
evidence|Beweise|The police need more _.
trial|Gerichtsverhandlung|The _ of the murderer begins today.
legal|legal|In Germany it’s _ to vote at 18.
judge|Richter, Richterin|The _ sent him to prison.
proof|Beweis|You have no _ that it was me.
witness|Zeuge, Zeugin|I saw the accident. I am a _.
jury|Geschworene|The _ said he was guilty.
illegal|illegal|It is _ to drive without a licence.
guilty|schuldig|He did it. He is _.
innocent|unschuldig|He didn’t do it. He is _.
punishment|Strafe|The _ was two years in prison.
accuse|anklagen|They _ him of murder.
court|Gericht|The judge works in a _.
release|freilassen|They will _ him from prison today.
## Staat und Regierung
president|Präsident, Präsidentin|The _ lives in the White House.
[general] election|Parlamentswahl|The next _ election is in May.
found|gründen|They want to _ a new party.
government|Regierung|The _ makes new laws.
[political] party|politische Partei|She is a member of a _ party.
political|politisch|We had a _ discussion.
Congress|US-Parlament|The American parliament is called _.
trade|Handel|There is a lot of _ with China.
vote|wählen (Politik)|You can _ when you are 18.
election|Wahl (Politik)|The party won the _.
minister|Minister, Ministerin|The _ is a member of the government.
leader|Anführer, Anführerin|Our _ tells us what to do.
governor|Gouverneur, Gouverneurin|He is the _ of California.
politics|Politik|I am interested in _.
crisis|Krise|The country is in a deep _.
republic|Republik|The USA is a _.
[prime] minister|Premierminister, Premierministerin|The _ minister lives in Downing Street.
senator|Senator, Senatorin|She is a _ from Texas.
representative|Vertreter, Vertreterin|He is the _ of our class.
reform|Reform|The country needs a school _.
parliament|Parlament|The British _ meets in London.
corruption|Korruption|The politician took money. That’s _.
constitution|Verfassung|The American _ is very old.
democracy|Demokratie|In a _ people can vote.
wealth|Reichtum|He has great _ and five houses.
scandal|Skandal|The _ was in all the papers.
citizen|Bürger, Bürgerin|She is a _ of Canada.
voter|Wähler, Wählerin|Every _ gets one paper.
politician|Politiker, Politikerin|The _ gave a speech.
elect|wählen (in ein Amt)|We _ a new president every four years.
power|Macht|The king had a lot of _.
monarchy|Monarchie|A country with a king is a _.
dictator|Diktator, Diktatorin|Hitler was a _.
dictatorship|Diktatur|In a _ people are not free.
economy|Wirtschaft|The _ is growing. There are more jobs.
## Protest und Rechte
[human] rights|Menschenrechte|Freedom is one of our _ rights.
rights|Rechte|All people have the same _.
[trade] union|Gewerkschaft|The _ union fights for better pay.
speech|Rede|The president gave a _.
freedom|Freiheit|People fight for peace and _.
resistance|Widerstand|There was _ against Hitler.
duty|Pflicht|It is your _ to help.
strike|Streik|The bus drivers are on _.
equal|gleichberechtigt|Men and women are _.
revolution|Revolution|The French _ began in 1789.
petition|Unterschriftensammlung|Please sign our _ for a new park.
protest|protestieren|People _ against the new law.
riot|Krawall|There was a _ in the streets.
rebel|Rebell, Rebellin|The _ fought against the king.
equality|Gleichberechtigung|Women fight for _.
demonstration|Demonstration|Thousands came to the _.
campaign|Kampagne|They started a _ against smoking.
# Technik und Wissenschaft
## Zahlen und Messen
number|Zahl|Seven is my lucky _.
divide|teilen, dividieren|_ the cake into six pieces.
size|Größe|What _ are your shoes?
weight|Gewicht|What is the _ of this parcel?
metre|Meter|My brother is one _ tall.||meter
gram|Gramm|One _ is very light.
count|zählen|The baby can _ to ten.
calculator|Taschenrechner|You can use a _ in maths.
length|Länge|Measure the _ of the table.
multiply|multiplizieren|_ three by four and you get twelve.
litre|Liter|I drink a _ of water every day.||liter
measure|messen|We _ the room in metres.
height|Höhe|What is the _ of the tower?
kilometre|Kilometer|I walk one _ to school.||kilometer
kilo|Kilo|I bought a _ of apples.
width|Breite|Measure the _ of the window.
[per] cent|Prozent|Ten _ cent of a hundred is ten.
average|Durchschnitt|The _ of two and four is three.
amount|Menge, Betrag|A large _ of food was left.
add|hinzufügen, addieren|_ some salt to the soup.
increase|zunehmen|Prices _ every year.
scale|Maßstab|Look at the _ of the map.
[square] metre|Quadratmeter|My room has twelve _ metres.
statistics|Statistik|The _ show that people live longer.
mile|Meile|A _ is about 1.6 kilometres.
inch|Zoll|An _ is about 2.5 centimetres.
chart|Diagramm|The _ shows how many people smoke.
sum|Summe|The _ of two and three is five.
ton|Tonne|The car weighs a _.
graph|Grafik, Kurve|The line in the _ goes up.
decrease|abnehmen|We hope that the numbers _ soon.
calculate|berechnen|_ the area of the room.
## Material
colour|Farbe|Blue is a _.||color
gold|Gold|The ring is made of _.
paper|Papier|I write on a piece of _.
metal|Metall|A key is made of _.
stone|Stein|The wall is made of _.
wood|Holz|This table is made of _.
plastic|Plastik|The bottle is made of _.
oil|Öl|I put _ on my bike chain.
gas|Gas|Air is a _.
leather|Leder|My shoes are made of _.
cotton|Baumwolle|My T-shirt is made of _.
glue|Klebstoff|I need _ to repair the cup.
steel|Stahl|The bridge is made of _.
diamond|Diamant|There is a big _ in the ring.
copper|Kupfer|The wire is made of _.
liquid|Flüssigkeit|Water is a _.
surface|Oberfläche|The _ of the moon is grey.
material|Material|Wool is a warm _.
## Werkzeug und Maschinen
machine|Maschine|This _ makes coffee.
magnet|Magnet|A _ sticks to the fridge.
engine|Motor|The car has a strong _.
switch|Schalter|The light _ is next to the door.
tool|Werkzeug|A hammer is a useful _.
button|Knopf|Press the red _.
wheel|Rad|A car has four of them, a unicycle one _.
saw|Säge|Cut the wood with a _.
[power] station|Kraftwerk|The _ station makes electricity.
engineering|Ingenieurwesen|She studied _ and builds bridges.
technical|technisch|The train stopped because of a _ problem.
hole|Loch|There is a _ in my sock.
chain|Kette|The bike _ is broken.
steam|Dampf|_ comes from the hot water.
mechanical|mechanisch|This old watch is _.
[solar] panel|Solarmodul|We have a _ panel on our roof.
pump|Pumpe|My tyre is flat. I need a _.
screw|Schraube|Turn the _ to the right.
pipe|Rohr|Water comes out of the broken _.
[screw]driver|Schraubenzieher|Can I use your _driver to fix this?
drill|Bohrer|Make a hole in the wall with a _.
construct|bauen, errichten|They _ bridges.
technician|Techniker, Technikerin|A _ repaired our computer.
assemble|zusammenbauen|You must _ the shelf yourself.
tyre|Reifen|My bike has a flat _.||tire
## Computer und Roboter
robot|Roboter|The _ can walk and talk.
technology|Technik|Modern _ makes life easier.
control|kontrollieren, steuern|You _ the robot with an app.
design|entwerfen|Architects _ houses.
code|Code|You need a secret _ to open the door.
digital|digital|I have a _ camera.
electric|elektrisch|This is an _ car.
electronic|elektronisch|A tablet is an _ device.
software|Software|The computer needs new _.
device|Gerät|A tablet is a useful _.
electrical|elektrisch, Elektro-|There is an _ problem in the house.
designer|Designer, Designerin|The _ drew a new dress.
[remote] control|Fernbedienung|Where is the _ control for the TV?
automatic|automatisch|The _ door opens by itself.
install|installieren|_ the program on your computer.
drone|Drohne|The _ takes photos from the air.
system|System|The school has a new computer _.
sensor|Sensor|The door has a _. It opens by itself.
coding|Programmieren|We learn _ at school.
program|programmieren|I can _ a small robot.
function|Funktion|What is the _ of this button?
## Weltall
star|Stern|I can see a bright _ in the sky.
moon|Mond|The _ shines at night.
rocket|Rakete|The _ flies to the moon.
space|Weltall|The astronaut flies into _.
earth|Erde|The _ goes around the sun.
astronaut|Astronaut, Astronautin|The _ walked on the moon.
universe|Universum|There are billions of stars in the _.
motion|Bewegung (Physik)|The train is in _.
[space]ship|Raumschiff|The astronauts live in a _ship.
satellite|Satellit|The _ goes round the earth.
alien|Außerirdischer|An _ came from another planet.
galaxy|Galaxie|The Milky Way is our _.
Mars|Mars|_ is the red planet.
gravity|Schwerkraft|Things fall down because of _.
orbit|Umlaufbahn|The satellite is in _ around the earth.
telescope|Fernrohr|I look at the moon with a _.
## Forschung und Experimente
scientist|Wissenschaftler, Wissenschaftlerin|The _ works in a lab.
force|Kraft|The _ of the wind broke the tree.
cause|Ursache|What was the _ of the fire?
development|Entwicklung|This is an interesting _.
theory|Theorie|Einstein’s _ is very famous.
cell|Zelle|You can see a _ under a microscope.
risk|Risiko|Smoking is a big _ for your health.
effect|Wirkung|The medicine had no _.
prove|beweisen|Can you _ that you were at home?
product|Produkt|This _ sells very well.
scientific|wissenschaftlich|There is no _ proof for that.
solution|Lösung|We found a _ to the problem.
method|Methode|This is a new teaching _.
progress|Fortschritt|You are making good _.
produce|herstellen|They _ cars in this factory.
advantage|Vorteil|One _ of the bike is that it’s cheap.
[carbon] dioxide|Kohlendioxid|Cars produce _ dioxide.
develop|entwickeln|They want to _ a new medicine.
nuclear|Kern-, atomar|They closed the _ power station.
acid|Säure|Lemon juice is an _.
evolution|Evolution|Darwin wrote about _.
gene|Gen|This _ gives you blue eyes.
chemical|Chemikalie|This _ is dangerous for fish.
genetic|genetisch|It’s a _ disease. My dad has it too.
innovation|Neuerung|The smartphone was a great _.
oxygen|Sauerstoff|We need _ to breathe.
discovery|Entdeckung|The _ of America was in 1492.
bacteria|Bakterien|Wash your hands to kill _.
lens|Linse (Kamera)|The camera has a good _.
laboratory|Labor|They test the water in the _.||lab
observe|beobachten|We _ the stars at night.
fossil|Fossil|We found a _ of a dinosaur.
invisible|unsichtbar|Air is _. You can’t see it.
clone|klonen|Scientists can _ sheep.
inventor|Erfinder, Erfinderin|Edison was a famous _.
microscope|Mikroskop|You can see cells with a _.
disadvantage|Nachteil|The high price is a _.
analyse|analysieren|We _ the water in the lab.||analyze
process|Vorgang|Recycling is a long _.
structure|Aufbau, Struktur|The _ of the brain is complex.
element|Element|Gold is a chemical _.
# Medien
## Handy und Computer
phone|Handy|I call my mum with my _.||mobile, telephone
computer|Computer|I play games on my _.
screen|Bildschirm|My phone has a small _.
download|herunterladen|You can _ the app for free.
password|Passwort|Don’t tell anyone your _.
headphones|Kopfhörer|I listen to music with my _.
send|schicken|I _ you an email.
charge|aufladen|I must _ my phone.
click|anklicken|_ on the green button.
battery|Akku|My phone is dead. The _ is empty.
keyboard|Tastatur|I type words on the _.
upload|hochladen|You can _ your photo here.
printer|Drucker|The _ has no paper.
data|Daten|The app collects our _.
network|Netzwerk|There is no _ here. I can’t call you.
link|Link|Click on the _.
app|App|I have a new _ on my phone.
feature|Funktion, Merkmal|This phone has a new _.
update|aktualisieren|You must _ your software.
cable|Kabel|I need a _ to charge my phone.
connection|Verbindung|The Wi-Fi _ is bad here.
file|Datei|Save the _ on your computer.
speaker|Lautsprecher|The music comes from this _.
laptop|Laptop|I do my homework on my _.
icon|Symbol|Click on the little _.
[log] in|sich anmelden|_ in with your password.
delete|löschen|You can _ old messages.
browser|Browser|Open the page in your _.
attachment|Anhang|I sent you the photo as an _.
charger|Ladegerät|My battery is empty. Where’s my _?
## Internet und soziale Medien
[social] media|soziale Medien|Apps for photos are _ media.
online|online|I buy my shoes _.
website|Webseite|You can find the times on our _.
search|suchen|You can _ the word on the internet.
comment|Kommentar|Someone wrote a nice _.
channel|Kanal|I watch a sports _ on TV.
emoji|Emoji|She sent me a _ with a heart.
post|etwas posten|Think before you _ a photo.
security|Sicherheit|A good password is important for _.
internet|Internet|I look for facts on the _.
blog|Blog|She writes a _ about fashion.
influence|Einfluss|Stars have a big _ on teenagers.
user|Nutzer, Nutzerin|Every _ needs a password.
fake|gefälscht|This photo is _. It isn’t real.
chat|chatten|I _ with my friends online.
podcast|Podcast|I listen to a _ about football.
privacy|Privatsphäre|Close the door. I need some _.
spam|unerwünschte Mails|My inbox is full of _.
artificial|künstlich|The robot has _ intelligence.
[artificial] intelligence|künstliche Intelligenz|Chatbots use _ intelligence.
hack|hacken|Criminals can _ your account.
subscribe|abonnieren|_ to my channel!
follower|Follower|I have one new _ on my channel.
[cyber]bullying|Mobbing im Internet|Mean messages online are _bullying.
account|Konto|You need an _ to log in.
profile|Profil|My _ picture shows my dog.
## Fernsehen und Film
video|Video|We watch a funny _ online.
song|Lied|I sing my favourite _.
film|Film|We watch a _ at the cinema.||movie
series|Serie|This _ has ten episodes.
cartoon|Zeichentrickfilm|Tom and Jerry is a _.
horror [film]|Horrorfilm|The horror _ was too scary.
sound|Geräusch, Ton|I heard a strange _.
[science] fiction|Science-Fiction|“Star Wars” is _ fiction.
radio|Radio|I listen to the _ in the car.
episode|Folge|I watched the last _ of the series.
director|Regisseur, Regisseurin|The _ tells the actors what to do.
review|Kritik|The film got a good _.
television|Fernsehen, Fernseher|There’s a good film on _.||TV
fan|Fan|I’m a big _ of this band.
reality|Wirklichkeit|In _ he is shy.
comedy|Komödie|We laughed a lot at the _.
trailer|Filmvorschau|The _ for the new film looks great.
documentary|Dokumentation|I saw a _ about sharks.
[soap] opera|Seifenoper|Grandma never misses her _ opera.
broadcast|Sendung|We listened to a live _ of the match.
thriller|Thriller|This _ is very exciting.
viewer|Zuschauer (Fernsehen)|One _ called the TV station.
presenter|Moderator, Moderatorin|The _ welcomes the guests on the show.
microphone|Mikrofon|Speak into the _.
## Zeitung und Werbung
news|Nachrichten|Dad watches the _ on TV at eight.
picture|Bild|There is a _ of a dog in the book.
magazine|Zeitschrift|I read a _ about horses.
newspaper|Zeitung|Grandpa reads the _ every day.
poster|Plakat|There is a film _ on my wall.
target [group]|Zielgruppe|Teenagers are the target _ of this ad.
press|Presse|The minister spoke to the _.
report|berichten|Newspapers _ about the storm.
cover|Titelseite|The star is on the _ of the magazine.
image|Bild|This is a famous _ of the earth.
commercial|Werbespot|I hate the _ in the middle of a film.
article|Artikel|I read an _ in the newspaper.
[freedom] of speech|Redefreiheit|_ of speech is an important right.
interview|Interview|The star gave an _ on TV.
editor|Redakteur, Redakteurin|The _ checks every article.
fame|Ruhm|She found _ as a singer.
column|Spalte, Kolumne|She writes a weekly _.
announcement|Durchsage|Listen to the _ at the station.
logo|Logo|An apple is the _ of this company.
photographer|Fotograf, Fotografin|The _ takes our school photo.
announce|ankündigen|They will _ the winner tonight.
inform|informieren|Please _ your parents.
reporter|Reporter, Reporterin|The _ asks the singer questions.
publish|veröffentlichen|They _ a new book every month.
celebrity|berühmte Person|The _ signed my T-shirt.
censorship|Zensur|There is _ in some countries.
headline|Schlagzeile|I only read the _ of the article.
newsletter|Rundbrief|I get the school _ by e-mail.
slogan|Werbespruch|“Just do it” is a famous _.
caption|Bildunterschrift|Read the _ under the photo.
advertise|werben|They _ their shoes on TV.
advertisement|Werbung|I saw an _ for a new phone.||advert, ad
manipulate|manipulieren|Fake news can _ people.
rumour|Gerücht|It’s not true. It’s only a _.||rumor
source|Quelle|Always check the _ of the news.
## Bücher und Geschichten
story|Geschichte|Dad reads me a _ in bed.
dictionary|Wörterbuch|Look up the word in a _.
character|Figur|Harry is the main _ of the book.
setting|Schauplatz|The _ of the story is London.
scene|Szene|The last _ of the film was sad.
author|Autor, Autorin|The _ writes books for children.
fiction|erfundene Geschichten|I like reading _, not facts.
novel|Roman|I am reading a _ by a British author.
plot|Handlung|The _ of the film was boring.
imagination|Fantasie|Writers need a lot of _.
publisher|Verlag|The _ printed 1,000 books.
biography|Biografie|I read a _ of Nelson Mandela.
narrator|Erzähler, Erzählerin|The _ tells the story.
rhyme|Reim|“Cat” and “hat” are a _.
version|Fassung|I like the old _ of the song.
playwright|Bühnenautor, Bühnenautorin|Shakespeare was a famous _.
## Post und Gespräch
look|schauen|_ at this photo!
call|anrufen|Please _ me tonight.||phone, ring
listen|zuhören|Please _ to your teacher.
message|Nachricht|Send me a _ when you are home.
letter|Brief|I write a _ to my friend.
stamp|Briefmarke|Put a _ on the letter.
envelope|Briefumschlag|Put the letter in an _.
parcel|Paket|The postman brought a big _.||package
voice|Stimme|She sings with a beautiful _.
address|Adresse|What is your _? 5 Hill Street.
conversation|Gespräch|We had a long _ on the phone.
communication|Verständigung|E-mail is a fast way of _.
# Arbeit und Geld
## Berufe
[police] officer|Polizist, Polizistin|The _ officer stops the thief.
doctor|Arzt, Ärztin|I am ill. I need a _.
[shop] assistant|Verkäufer, Verkäuferin|The _ assistant finds a bigger size for me.
driver|Fahrer, Fahrerin|The bus _ stops at the station.
cook|Koch, Köchin|A _ makes food in a restaurant.||chef
actor|Schauspieler, Schauspielerin|An _ plays in films.
singer|Sänger, Sängerin|The _ has a great voice.
engineer|Ingenieur, Ingenieurin|An _ plans machines and bridges.
nurse|Pflegekraft|A _ helps ill people in hospital.
farmer|Landwirt, Landwirtin|A _ works with cows and pigs.
vet|Tierarzt, Tierärztin|My cat is ill. We go to the _.
firefighter|Feuerwehrkraft|A _ puts out fires.
hairdresser|Friseur, Friseurin|A _ cuts your hair.
cleaner|Reinigungskraft|The _ washes the floor.
manager|Leiter, Leiterin|The _ runs the hotel.
lawyer|Anwalt, Anwältin|A _ helps you in court.
journalist|Journalist, Journalistin|A _ writes for a newspaper.
postman|Briefträger|The _ brings the letters.
builder|Bauarbeiter, Bauarbeiterin|A _ builds houses.
carpenter|Tischler, Tischlerin|A _ makes tables from wood.
mechanic|Mechaniker, Mechanikerin|A _ repairs cars.
gardener|Gärtner, Gärtnerin|A _ plants flowers.
[social] worker|Sozialarbeiter, Sozialarbeiterin|A _ worker helps families.
electrician|Elektriker, Elektrikerin|An _ repairs our lights.
nursery [school]|Kindergarten|My brother is four. He goes to nursery _.
secretary|Sekretär, Sekretärin|The _ answers the phone.
assistant|Assistent, Assistentin|The doctor’s _ gave me a form.
baker|Bäcker, Bäckerin|A _ makes bread.
architect|Architekt, Architektin|An _ plans houses.
painter|Maler, Malerin|A _ paints your walls.
dentist|Zahnarzt, Zahnärztin|A _ looks after your teeth.
tailor|Schneider, Schneiderin|A _ makes suits.
librarian|Bibliothekar, Bibliothekarin|The _ helps you find a book.
miner|Bergarbeiter|A _ works under the ground.
butcher|Metzger, Metzgerin|A _ sells meat.
fisherman|Fischer|The _ goes out in his boat.
caretaker|Hausmeister, Hausmeisterin|The _ repairs the school door.
programmer|Programmierer, Programmiererin|A _ writes software.
plumber|Klempner, Klempnerin|A _ repairs your shower.
pharmacist|Apotheker, Apothekerin|A _ sells medicine.
receptionist|Empfangskraft|The _ gives you your room key.
paramedic|Sanitäter, Sanitäterin|A _ comes with the ambulance.
bricklayer|Maurer, Maurerin|A _ builds walls.
childminder|Tagesmutter|The _ looks after small children.
## Bewerbung
job|Arbeitsstelle|She has a new _ in an office.
experience|Erfahrung|I have some _ with children.
[work] experience|Berufserfahrung|I have no _ experience yet.
[hard]-working|fleißig|She never stops. She is _-working.
[job] interview|Vorstellungsgespräch|I wear a shirt for my _ interview.
[training] course|Lehrgang|I’m doing a first-aid _ course.
[trial] period|Probezeit|The _ period in my new job is six months.
career|Karriere|She has a great _ as a singer.
candidate|Bewerber, Kandidat|The best _ got the job.
application|Bewerbung|I wrote an _ for the job.
apply|sich bewerben|I want to _ for this job.
strength|Stärke|My _ is that I work hard.
reference|Zeugnis vom Arbeitgeber|My boss wrote me a good _.
trained|ausgebildet|She is a _ nurse.
[job] advert|Stellenanzeige|I saw a _ advert in the newspaper.
[covering] letter|Anschreiben|Send your CV and a _ letter.
skilled|gelernt, geschickt|We need _ workers.
weakness|Schwäche|My _ is that I’m often late.
motivated|motiviert|We are looking for _ people.
flexible|flexibel|I can work any day. I’m _.
qualification|Abschluss|You need a _ for this job.
vacancy|freie Stelle|There is a _ for a cook.
applicant|Bewerber, Bewerberin|Every _ must send a CV.
apprentice|Auszubildende|The _ learns from the master.
apprenticeship|Lehre, Ausbildung|He did an _ as a baker.
trainee|Auszubildender, Auszubildende|I work as a _ in a bank.
internship|Praktikum|I did an _ at a garage.
punctual|pünktlich|Always be _ for work.
## Arbeitswelt
company|Firma|The _ makes cars.
successful|erfolgreich|The shop is _. It makes a lot of money.
boss|Chef, Chefin|My _ gives me a day off.
[part]-time|Teilzeit|She works _-time: 20 hours.
[full]-time|Vollzeit|She works _-time: 40 hours.
business|Geschäft, Unternehmen|She runs her own _.
[self]-employed|selbstständig|He has no boss. He is _-employed.
[working] hours|Arbeitszeit|My _ hours are from eight to four.
meeting|Besprechung|The boss is in a _.
[work]shop|Werkstatt|He repairs cars in his _shop.
sign|unterschreiben|_ your name here, please.
fire|entlassen|The boss had to _ him.||dismiss
conference|Konferenz|We have a video _ at ten.
contract|Vertrag|Sign the _ here, please.
employment|Beschäftigung|She found _ in a factory.
worker|Arbeiter, Arbeiterin|He is a _ in a factory.
promotion|Beförderung|She got a _. Now she’s the boss.
headquarters|Zentrale|The _ of the company are in Berlin.
shift|Schicht|The nurse works the night _.
employee|Angestellte|The _ works 40 hours a week.
signature|Unterschrift|I need your _ on this letter.
unemployment|Arbeitslosigkeit|_ is high. Many have no job.
pension|Rente|Grandpa gets a _ every month.
wage|Lohn|He gets a low _ per hour.
occupation|Beruf, Beschäftigung|Write your name and _ here.
hire|einstellen|They want to _ ten new workers.||employ
salary|Gehalt|She gets a good _ every month.||wage, wages
profession|Beruf|What _ does your father have?
warehouse|Lager|The boxes are in the _.
employer|Arbeitgeber, Arbeitgeberin|My _ pays me every month.
supervisor|Vorgesetzter, Vorgesetzte|My _ checks my work.
retire|in Rente gehen|People often _ at 67.
workplace|Arbeitsplatz|My _ is a big office.
colleague|Kollege, Kollegin|I work with a nice _.
resign|kündigen|I don’t like my job. I will _.
overtime|Überstunden|I had to work _ yesterday.
freelance|freiberuflich|She is a _ journalist.
unemployed|arbeitslos|He lost his job. He is _.
department|Abteilung|She works in the sales _.
teamwork|Teamarbeit|Good _ makes the job easier.
## Geld
pay|bezahlen|You can _ with your card.
euro|Euro|This ice cream costs one _.
money|Geld|I save my pocket _.
change|Wechselgeld|Here is your _: two pounds.
bank|Bank|I keep my money in the _.
spend|ausgeben|Don’t _ all your money.
earn|verdienen|I _ six pounds an hour.
[pocket] money|Taschengeld|I get five euros _ money a week.
loss|Verlust|The company made a _ last year.
[bank] account|Bankkonto|I have 200 euros in my _ account.
tax|Steuer|You must pay _ on your income.
budget|Haushaltsgeld, Etat|We have a small _ for the party.
[credit] card|Kreditkarte|I pay with my _ card.
income|Einkommen|Her _ is higher than mine.
cash|Bargeld|I have no _, only a card.
loan|Kredit|I got a _ from the bank for my house.
dollar|Dollar|The burger costs one _.
fee|Gebühr|The school _ is very high.
debt|Schulden|He borrowed money and is in _.
savings|Ersparnisse|I spent all my _ on a bike.
afford|sich leisten|I can’t _ a new car.
invest|investieren|They _ money in new machines.
fortune|Vermögen|He made a _ with his app.
expense|Ausgabe|A new car is a big _.
wealthy|wohlhabend|The _ man owns three houses.
wallet|Geldbeutel|My money is in my _.
penny|Penny|I don’t have a _ left.
coin|Münze|I put a _ into the machine.
purse|Portemonnaie|She took ten pounds out of her _.
owe|schulden|I _ you ten pounds.
borrow|sich leihen|Can I _ your pen, please?
millionaire|Millionär, Millionärin|He has two million. He is a _.
bankrupt|pleite|The company is _. It has no money.
lend|verleihen|Can you _ me five euros?
investment|Geldanlage, Investition|A house is a good _.
profit|Gewinn|The shop made a big _.
## Kaufen und Verkaufen
cost|kosten|How much does it _?
sell|verkaufen|We _ our old toys online.
customer|Kunde, Kundin|The _ wants to buy a coat.
deliver|liefern|They _ the pizza to our door.
service|Bedienung, Dienst|The _ in this restaurant is slow.
[price] tag|Preisschild|Look at the _ tag: 20 euros!
offer|Angebot|That’s a good _: two for one.
demand|Nachfrage|There is a big _ for new phones.
supply|liefern, versorgen|They _ the town with water.
till|Kasse|Pay at the _.
sale|Schlussverkauf|I bought this cheap in the _.
goods|Waren|The truck brings the _ to the shop.
delivery|Lieferung|The _ comes on Friday.
client|Kunde, Klient|The lawyer talks to her _.
export|exportieren|Germany and Japan _ cars.
discount|Rabatt|Students get a _ of ten per cent.
import|importieren|We _ bananas from Ecuador.
manufacture|fertigen|They _ furniture here.
bargain|Schnäppchen|Only five pounds? What a _!
refund|Erstattung|It’s broken. I want a _.
receipt|Kassenbon|Keep the _ if you want to change it.
cashier|Kassierer, Kassiererin|Pay the _, please.
production|Produktion|The _ of cars is falling.
industry|Industrie|The car _ is important for Germany.
# Zusammenleben
## Begrüßen und höflich sein
people|Leute|There are many _ in the street.
man|Mann|That _ is my uncle.
please|bitte|Can I have some water, _?
yes|ja|_, I like it.
thanks|danke|_ for your help!
girl|Mädchen|The _ is called Lily.
woman|Frau|That _ is my aunt.
sorry|Entschuldigung|_! I didn’t see you.
boy|Junge|The _ is called Tim.
hello|hallo|_! My name is Tom.||hi
goodbye|auf Wiedersehen|_! See you tomorrow.||bye
manners|Manieren|He has good _. He says thank you.
greet|begrüßen|They _ each other with a kiss.
person|Person|She is a very nice _.
welcome|willkommen|_ to our school!
introduce|vorstellen|May I _ my wife to you?
favour|Gefallen|Can you do me a _?||favor
bow|sich verbeugen|People in Japan _ when they meet.
kindness|Freundlichkeit|Thank you for your _.
congratulate|gratulieren|I _ you on your birthday!
politeness|Höflichkeit|The British are known for their _.
## Meinung und Entscheidungen
like|mögen|I _ chocolate.
need|brauchen|I am cold. I _ a jacket.
love|lieben|I _ my family.
believe|glauben|I don’t _ in ghosts.
hope|hoffen|I _ you feel better soon.
choose|auswählen|You can _ a colour.
decide|entscheiden|You must _: tea or coffee?
mind|etwas dagegen haben|Do you _ if I open the window?
expect|erwarten|I _ you to be on time.
doubt|bezweifeln|I _ that he will come.
avoid|vermeiden|I _ crowded places.
decision|Entscheidung|I must make a _ today.
prevent|verhindern|Helmets _ injuries.
request|Bitte, Anfrage|I have a _: be quiet.
suggest|vorschlagen|I _ that we go home now.
agreement|Vereinbarung|We signed an _.
accept|akzeptieren|I _ your apology.
deserve|verdienen (Lob)|You worked hard. You _ a break.
attitude|Einstellung|You need a positive _.
suggestion|Vorschlag|I have a _: let’s order pizza.
advise|raten|I _ you to see a doctor.
convince|überzeugen|You can’t _ me. I say no.
insist|bestehen auf|I _ on paying the bill.
compromise|Kompromiss|We both gave a little and found a _.
hesitate|zögern|Don’t _ to ask me.
matter|wichtig sein|Money doesn’t _ to me.
## Regeln und Streit
problem|Problem|I have a _. Can you help?
fight|kämpfen|Knights _ with swords.
allow|erlauben|My parents don’t _ me to smoke.
rule|Regel|This is an important _ in our class.
secret|Geheimnis|Don’t tell anyone. It’s a _.
lie|lügen|Don’t _ to me. Tell the truth.
annoy|ärgern|Flies always _ me.
argue|streiten|My brothers _ about the TV.
forbidden|verboten|Smoking is _ in schools.
apologise|sich entschuldigen|I was wrong. I want to _.||apologize
war|Krieg|Many people died in the _.
fault|Schuld, Fehler|It’s my _. I’m sorry.
blame|beschuldigen|Don’t _ me! It wasn’t my fault.
permission|Erlaubnis|You need your parents’ _.
regret|bedauern|I _ my words. I’m sorry.
admit|zugeben|I must _ that I was wrong.
deny|abstreiten|He will _ that he took the money.
pretend|so tun, als ob|I _ to be asleep.
permit|erlauben|They don’t _ dogs in here.
refuse|sich weigern|I _ to eat meat.
cheat|schummeln|Don’t _ in the test!
complain|sich beschweren|I want to _ about the food.
warn|warnen|I _ you: the dog bites!
disappoint|enttäuschen|I don’t want to _ my parents.
forbid|verbieten|My parents _ me to smoke.
interrupt|unterbrechen|Don’t _ me when I’m talking.
disturb|stören|Do not _! I’m sleeping.
criticise|kritisieren|Don’t _ everything I do!||criticize
## Helfen und zusammenhalten
help|helfen|Can you _ me with my bag?
share|teilen|I _ my sandwich with my friend.
trust|vertrauen|I _ you with my secret.
respect|respektieren|We _ each other.
promise|versprechen|I _ I will be on time.
community|Gemeinschaft|Everyone in our _ helps.
include|einbeziehen|We want to _ everybody.
society|Gesellschaft|Everybody is part of our _.
aid|Hilfe (für Länder)|They sent _ to the flood victims.
responsibility|Verantwortung|A dog is a big _.
participate|teilnehmen|Everybody can _ in the race.
organisation|Organisation|UNICEF is an aid _.||organization
contribute|beitragen|Everyone should _ an idea.
reward|Belohnung|The finder gets a _ of 50 euros.
praise|loben|Teachers should _ good work.
encourage|ermutigen|Good teachers _ their pupils.
charity|Wohltätigkeitsorganisation|She gives money to a _.
integration|Integration|Learning the language helps _.
belong|gehören|These books _ to me.
courage|Mut|You need _ to tell the truth.
volunteer|Freiwillige|She works as a _ without pay.
inclusion|Inklusion|_ means that everybody is welcome.
admire|bewundern|I _ people who help others.
impress|beeindrucken|He wants to _ the girls.
tolerance|Toleranz|We need more _ and less hate.
social|sozial, gesellig|Humans are _ animals.
donate|spenden|I want to _ ten euros to the animal home.
cooperate|zusammenarbeiten|If we _, we can finish today.
honesty|Ehrlichkeit|_ is important in a friendship.
integrate|integrieren|We want to _ new pupils.
organise|organisieren|We _ a party for our class.||organize
## Ausgrenzung und Mobbing
hate|hassen|I _ spiders. They are terrible.
bully|mobben|It’s wrong to _ other children.
tease|necken|My brothers always _ me.
hit|schlagen|Never _ a child.
racist|rassistisch|That joke is _. It’s not funny.
gender|Geschlecht|Everybody is equal, whatever their _.
ethnic|ethnisch|Many _ groups live in London.
diversity|Vielfalt|Our school is proud of its _.
disability|Behinderung|He is in a wheelchair. He has a _.
behaviour|Verhalten|His bad _ makes me angry.||behavior
discrimination|Diskriminierung|_ against women is wrong.
insult|beleidigen|Don’t _ people!
bullying|Mobbing|We say no to _ at our school.
behave|sich benehmen|Children must _ at dinner.
threaten|bedrohen|Bullies _ smaller children.
injustice|Ungerechtigkeit|She fights against _.
offend|kränken|I didn’t want to _ you.
prejudice|Vorurteil|“Girls can’t play football” is a _.
exclude|ausschließen|Don’t _ anyone from the game.
sexism|Sexismus|“Girls can’t do maths” is _.
stereotype|Klischee|“All Germans eat sausage” is a _.
## Glaube und Werte
church|Kirche|The _ has a tall tower.
truth|Wahrheit|Tell me the _!
God|Gott|Christians believe in _.
[human] being|Mensch, menschliches Wesen|Every _ being needs love.
human|Mensch|A _ has two legs.
hell|Hölle|The devil lives in _.
value|Wert|Honesty is an important _.
Christian|christlich|Easter is a _ festival.
holy|heilig|The Ganges is a _ river for Hindus.
faith|Glaube, Vertrauen|I have _ in you.
soul|Seele|Music is good for your _.
peace|Frieden|After the war there was _.
Muslim|muslimisch|Ramadan is a _ festival.
Jewish|jüdisch|Hanukkah is a _ festival.
heaven|Himmel (Religion)|Angels live in _.
Bible|Bibel|The _ is the holy book of Christians.
religion|Religion|Islam is a _.
moral|moralisch|This is a _ question, not a legal one.
angel|Engel|The _ has white wings.
ideal|ideal|This is an _ place for a picnic.
principle|Grundsatz|Telling the truth is a _ of mine.
priest|Priester, Priesterin|The _ speaks in church.
humanity|Menschheit|War is a danger to _.
devil|Teufel|The _ has two horns.
belief|Glaube|He has a strong _ in God.
pray|beten|They _ in the church.
mosque|Moschee|Muslims pray in a _.
## Armut und Gesellschaft
cultural|kulturell|There are many _ differences.
shelter|Unterkunft, Schutz|Homeless people sleep in a _.
poverty|Armut|They have no money and live in _.
privilege|Privileg|Going to school is a _.
beg|betteln|Poor children _ for money in the street.
homeless|obdachlos|He is _ and sleeps in the street.
public|öffentlich|Smoking is not allowed in _ places.
private|privat|This is my _ diary. Don’t read it!
beggar|Bettler, Bettlerin|I gave the _ some money.
welfare|Sozialhilfe|The family lives on _.
# Beschreiben
## Farben
blue|blau|The sky is _.
brown|braun|Chocolate is _.
grey|grau|Elephants are _.||gray
pink|rosa|Pigs are _.
purple|lila|Plums are _.
white|weiß|Snow is _.
black|schwarz|The night is _.
light|leicht|A feather is very _.
red|rot|Tomatoes are _.
green|grün|Grass is _.
yellow|gelb|Bananas are _.
blond|blond|He has _ hair and blue eyes.||blonde
dark|dunkel|It’s _ at night.
silver|silbern|She has a _ ring.
golden|golden|The sun gives a _ light.
bright|hell, leuchtend|The sun is very _ today.
colourful|bunt|Parrots are very _.||colorful
## Größe und Form
long|lang|A snake is _ and thin.
big|groß|An elephant is very _.
small|klein|A mouse is very _.
short|kurz|My hair is _, not long.
round|rund|A ball is _.
tall|groß (Menschen)|He is very _, almost two metres.
deep|tief|The lake is ten metres _.
whole|ganz|He ate the _ cake!
major|bedeutend, Haupt-|This is a _ problem.
main|Haupt-|What is the _ idea of the text?
entire|gesamt|The _ class was ill.
extra|zusätzlich|I need _ time for this.
additional|weitere, zusätzlich|We need _ help.
huge|riesig|An elephant is a _ animal.
wide|breit|The river is 100 metres _.
massive|massiv|The storm caused _ damage.
minor|geringfügig|It’s only a _ injury.
tiny|winzig|An ant is a _ animal.
enormous|riesengroß|A whale is _.
thin|dünn|The ice is too _. Don’t walk on it.
thick|dick|This book is very _: 900 pages.
narrow|schmal|The street is too _ for a bus.
shallow|flach (Wasser)|The water is _. You can stand in it.
steep|steil|The hill is very _.
## Gegenteile
fast|schnell|A racing car is _.||quick
poor|arm|They have no money. They are _.
heavy|schwer|I can’t lift this box. It’s too _.
sweet|süß|Sugar is _.
rich|reich|He has lots of money. He is _.
slow|langsam|A snail is very _.
dangerous|gefährlich|Sharks can be _.
cheap|billig|Only one pound? That’s _.
expensive|teuer|900 pounds? That’s very _.
quiet|leise|Be _! The baby is sleeping.|quiet
loud|laut|Turn the music down. It’s too _.
sour|sauer|Lemons are _.
same|gleich|We have the _ birthday: 4 May.
different|anders|My twin and I are very _.
full|voll|My glass is _ of milk.
hard|hart|Stones are _.
important|wichtig|Sleep is _ for your body.
wrong|falsch|Two and two is five? That’s _.
easy|einfach|The first task was very _.
difficult|schwierig|The test was too _ for me.||hard
safe|sicher|Wear a helmet. Then you are _.
modern|modern|Our new school is very _.
soft|weich|This pillow is very _.
empty|leer|There is nothing in the box. It’s _.
true|wahr|Is this story _?
possible|möglich|Is it _ to change my ticket?
positive|positiv|Think _!
common|häufig|Smith is a _ name in Britain.
negative|negativ|Don’t be so _!
false|falsch|True or _?
impossible|unmöglich|You can’t do that. It’s _.
rare|selten|This animal is very _.
useful|nützlich|A map is _ on a hike.
rough|rau|The sea is very _ today.
unusual|ungewöhnlich|She has an _ name.
smooth|glatt|A baby’s skin is very _.
useless|nutzlos|A phone without power is _.
## Eigenschaften von Dingen
famous|berühmt|Everybody knows her. She is _.
strange|seltsam|What is that _ noise?||weird, odd
sure|sicher|Are you _ about that?
real|echt|Is that a _ diamond?
ready|bereit|Dinner is _!
available|verfügbar|The room is not _ today.
clear|klar|The water in the lake is _.
certain|sicher, gewiss|I’m not _ that he’ll come.
various|verschiedene|There are _ ways to do this.
special|besonders|Today is a _ day. It’s my birthday.
natural|natürlich|This juice is 100% _.
simple|einfach|The rules are very _.
similar|ähnlich|My sister and I look very _.
physical|körperlich|Building houses is _ work.
complex|vielschichtig|The brain is very _.
popular|beliebt|Football is a very _ sport.
weird|seltsam|He wears _ clothes.
normal|normal|It’s _ to be nervous before a test.
unique|einzigartig|Every snowflake is _.
solid|fest, stabil|Ice is water in _ form.
necessary|notwendig|Is it _ to bring a passport?
appropriate|passend|Jeans are not _ for a wedding.
effective|wirksam|This is an _ way to learn.
broken|kaputt|My phone is _. It fell down.
obvious|offensichtlich|It’s _ that he is lying.
essential|unbedingt nötig|Water is _ for life.
exact|genau|What is the _ time?
complicated|kompliziert|This game is too _.
ridiculous|lächerlich|You look _ in that hat!
superior|überlegen|He thinks he is _ to everyone.
odd|merkwürdig, ungerade|Three is an _ number.
visible|sichtbar|The moon is _ tonight.
suitable|geeignet|This film is not _ for kids.
genuine|echt, aufrichtig|This is a _ leather jacket.
typical|typisch|Fish and chips is a _ British meal.
valuable|wertvoll|This old painting is very _.
crucial|entscheidend|This is a _ moment in the match.
sharp|scharf (Messer)|Be careful! The knife is _.
ordinary|gewöhnlich|It was just an _ day.
convenient|praktisch, günstig|The bus stop is very _ for me.
urgent|dringend|Call me now! It’s _.
hollow|hohl|The old tree is _ inside.
fragile|zerbrechlich|Careful! The glass is _.
sticky|klebrig|The honey made my fingers _.
slippery|rutschig|The wet floor is _.
## Lob und Kritik
good|gut|This book is _. I like it.
great|toll|The party was _. I loved it!
bad|schlecht|The weather is _. It’s raining.
nice|nett|My teacher is very _.
beautiful|schön|What a _ picture!
ugly|hässlich|I don’t like it. It is _.
interesting|interessant|I read an _ book about space.
terrible|schrecklich|The food was _. I felt sick.||awful, horrible
exciting|spannend|The end of the film was _.
boring|langweilig|The film was so _ that I fell asleep.
perfect|perfekt|Nobody is _.
amazing|erstaunlich|What an _ trick!
wonderful|wunderbar|We had a _ evening.
lovely|reizend, schön|What a _ dress!
excellent|ausgezeichnet|Your work is _. Well done!
awesome|großartig|The concert was _!
incredible|unglaublich|What an _ story!
brilliant|genial|What a _ idea!
outstanding|hervorragend|She is an _ student.
fantastic|fantastisch|We had a _ time in Spain.
awful|furchtbar|The food was _.
horrible|schrecklich|I had a _ dream.
scary|gruselig|I can’t sleep after _ films.
extraordinary|außergewöhnlich|He has an _ talent.
impressive|beeindruckend|The view from the top is _.
pleasant|angenehm|We had a _ evening.
spectacular|spektakulär|The view was _.
magnificent|prächtig|The king lived in a _ palace.
unpleasant|unangenehm|There is an _ smell in here.
## Aussehen
old|alt|Grandpa is 80 years _.
young|jung|She is only four. She is very _.
strong|stark|He can lift 100 kilos. He is _.
weak|schwach|I am ill and feel _.
pretty|hübsch|She is a _ girl.
cute|süß, niedlich|The puppy is so _!
gorgeous|hinreißend|You look _ in that dress!
attractive|attraktiv|She has an _ smile.
handsome|gut aussehend|He is a _ young man.
bald|kahl|My grandpa is _. He has no hair.
stylish|stilvoll|That is a very _ jacket.
curly|lockig|She has long _ hair.
## Charakter
funny|lustig|He tells good jokes. He is _.
stupid|dumm|That was a _ idea.
patient|geduldig|Be _. It takes some time.
busy|beschäftigt|I have no time. I am _.
honest|ehrlich|An _ person tells the truth.
friendly|freundlich|Our neighbours are _ and say hello.
brave|mutig|The _ girl saved the dog.
rude|unhöflich|Don’t shout at me. That’s _.
lazy|faul|He is _ and never helps.
clever|klug|She is _ and knows everything.||smart
shy|schüchtern|He is _ and doesn’t talk much.
polite|höflich|A _ person says “please”.
mean|gemein|Don’t be _ to your brother.
kind|liebenswürdig|She is _ and helps everyone.
serious|ernst|This is not a joke. I’m _.
crazy|verrückt|Jump off the roof? Are you _?
fair|gerecht|Everyone gets the same. That’s _.
determined|entschlossen|She is _ to win.
reasonable|angemessen, vernünftig|That is a _ price.
silly|albern|Don’t be _!
creative|kreativ|She is _ and paints great pictures.
careful|vorsichtig|Be _! The road is icy.
calm|ruhig|Stay _ and call for help.
wise|weise|My grandmother is old and _.
violent|gewalttätig|The film is too _ for children.
curious|neugierig|Cats are _ and look into every box.
helpful|hilfsbereit|Thank you, you are very _.
reserved|zurückhaltend|She is quiet and _.
talented|begabt|She is a _ singer.
reliable|zuverlässig|He is always on time. He is _.
strict|streng|Our teacher is _ but fair.
sensible|vernünftig|Wear _ shoes for the hike.
generous|großzügig|Grandma gave me 50 euros. She is _.
selfish|egoistisch|He never shares. He is _.
naughty|frech, ungezogen|The _ boy threw his food.
modest|bescheiden|He is a star but he is very _.
cautious|vorsichtig, bedacht|He is a _ driver.
greedy|gierig|Don’t be _! Leave some for me.
arrogant|arrogant|He thinks he’s the best. He’s so _.
ambitious|ehrgeizig|She is _ and wants to win.
humorous|humorvoll|He gave a _ talk.
outgoing|kontaktfreudig|He is _ and talks to everyone.
stubborn|stur|He never says sorry. He is _.
clumsy|ungeschickt|I drop everything. I’m so _.
bossy|herrisch|My _ sister tells everyone what to do.
sociable|gesellig|She is _ and has many friends.
nosy|neugierig (negativ)|My _ neighbour watches us.
# Kleine Wörter
## Zahlen
one|eins|Three minus two is _.
two|zwei|I have _ eyes.
three|drei|A triangle has _ sides.
four|vier|A dog has _ legs.
five|fünf|I have _ fingers on each hand.
six|sechs|Two times three is _.
seven|sieben|A week has _ days.
eight|acht|A spider has _ legs.
nine|neun|Ten minus one is _.
ten|zehn|I have _ fingers.
eleven|elf|There are _ players in a team.
twelve|zwölf|A year has _ months.
first|erster|January is the _ month.
last|letzter|December is the _ month.
next|nächster|See you _ week!
once|einmal|I was in London _.
million|Million|A _ people live in this city.
third|dritter|March is the _ month.
double|doppelt|She earns _ the money I earn.
twice|zweimal|I brush my teeth _ a day.
billion|Milliarde|A _ has nine zeros.
hundred|hundert|A century has a _ years.
twenty|zwanzig|Two times ten is _.
thousand|tausend|A kilometre has a _ metres.
zero|null|Water freezes at _ degrees.
thirty|dreißig|June has _ days.
fifty|fünfzig|Half of a hundred is _.
forty|vierzig|Four times ten is _.
fifteen|fünfzehn|Ten and five is _.
thirteen|dreizehn|Friday the _th brings bad luck.
## Fragewörter
what|was|_ is your name?
when|wann|_ is your birthday?
who|wer|_ is that man?
how|wie|_ old are you?
where|wo|_ do you live?
why|warum|_ are you sad?
which|welcher|_ colour do you like best?
whatever|was auch immer|You can eat _ you like.
whether|ob|I don’t know _ he is right.
whose|wessen|_ bag is this? It’s mine.
whenever|wann immer|Call me _ you need me.
## Ortsangaben
there|dort|Look! The dog is over _.
down|hinunter|The sun goes _ in the evening.
up|hinauf|Climb _ the tree!
into|in ... hinein|The frog jumps _ the water.
from|von, aus|I am _ Germany.
at|um, bei|School starts _ eight o’clock.
in|in|The ball is _ the box.
here|hier|Come _, please!
under|unter|The cat is _ the table.|cat_under
[next] to|neben|She sits _ to me.|cat_next_to
behind|hinter|The dog hides _ the tree.|cat_behind
through|durch|We walk _ the forest.
around|um ... herum|We walk _ the lake.
against|gegen|We play _ a strong team.
along|entlang|We walk _ the beach.
across|auf die andere Seite|We swim _ the river.
outside|draußen|It’s sunny. Let’s play _.
above|über|The lamp hangs _ the table.
inside|drinnen|It’s raining. Let’s go _.
below|unterhalb|The temperature is _ zero.
somewhere|irgendwo|My glasses are _ in this room.
everywhere|überall|I looked _ for my key.
out|hinaus|Let’s go _ tonight.
over|über ... hinüber|The horse jumps _ the wall.
off|aus, weg|Turn the light _.
away|weg|Go _!
near|nahe bei|We live _ the station.
within|innerhalb|Please answer _ two days.
among|unter (mehreren)|There is a thief _ us.
towards|auf ... zu|The dog ran _ me.
onto|auf ... hinauf|The cat jumps _ the table.
beyond|jenseits|The village lies _ the hills.
anywhere|irgendwo, überall|I can’t find my key _.
apart|außer|Everyone came _ from Tim.
nowhere|nirgendwo|There is _ to sit.
beneath|unter, unterhalb von|The dog sleeps _ the table.
beside|direkt neben|Come and sit _ me.
## Zeitangaben
then|dann|First we eat, _ we play.
after|nach|We play football _ school.
before|bevor|Wash your hands _ you eat.
never|nie|I _ eat meat. I am a vegetarian.
always|immer|I _ brush my teeth in the morning.
often|oft|We _ go to the cinema.
sometimes|manchmal|_ I walk, sometimes I take the bus.
finally|schließlich|After two hours, we _ got home.
suddenly|plötzlich|It was quiet. _ I heard a scream.
still|immer noch|Are you _ in bed?
since|seit|I have lived here _ 2020.
during|während|Don’t talk _ the film.
again|wieder|Say it _, please.
until|bis|The shop is open _ six.||till
already|schon|I have _ done my homework.
yet|noch (nicht)|I haven’t eaten _.
usually|normalerweise|I _ get up at seven.
while|während (+ Satz)|I sing _ I have a shower.
currently|zurzeit|He is _ looking for a job.
previously|zuvor|She _ worked in Paris.
immediately|sofort|Call the police _!
originally|ursprünglich|This house was _ a school.
eventually|nach einiger Zeit|We waited and _ the bus came.
hardly|kaum|I can _ hear you.
constantly|ständig|My brother _ talks. He never stops.
rarely|selten einmal|We _ eat out. It’s too expensive.
gradually|allmählich|It _ got darker.
throughout|die ganze Zeit hindurch|It rained _ the night.
## Mengenangaben
more|mehr|I’m still hungry. I want _ rice.
some|einige, etwas|I need _ water.
any|irgendwelche|Do you have _ brothers?
all|alle|_ my friends are here.
every|jeder|I get up at six _ day.
other|andere|Where is my _ shoe?
much|viel|How _ money do you have?
many|viele|How _ friends do you have?
something|etwas|I want _ to eat.
both|beide|_ my parents work.
another|noch ein|Can I have _ biscuit?
each|jeder einzelne|_ child gets one apple.
someone|jemand|_ is at the door.||somebody
few|wenige|Only a _ people came.
nothing|nichts|There is _ in the box.
anything|irgendetwas|Do you need _ from the shop?
enough|genug|We have _ food for everyone.
nobody|niemand|_ is at home.
everybody|alle, jeder|_ likes ice cream.||everyone
most|die meisten|_ children like ice cream.
such|solch|It was _ a nice day!
less|weniger|You should eat _ sugar.
least|am wenigsten|I like maths _ of all.
several|mehrere|I called you _ times.
else|sonst noch|What _ do you need?
either|einer von beiden|You can have _ tea or coffee.
none|keiner|_ of us knew the answer.
neither|keiner von beiden|_ of the two shoes fits.
## Bindewörter
and|und|I have a dog _ a cat.
but|aber|I like tea _ I don’t like coffee.
or|oder|Do you want tea _ juice?
because|weil|I am late _ the bus was late.
reason|Grund|What is the _ for your answer?
although|obwohl|I went out _ it was raining.
example|Beispiel|Give me an _, please.
that|dass|I think _ you are right.
choice|Wahl|You have a _: tea or juice.
agree|zustimmen|You are right. I _ with you.
opinion|Meinung|In my _, the film is great.
advice|Rat|My friend gave me good _.
if|wenn, falls|_ it rains, we stay at home.
[so] that|damit|Speak loudly _ that I can hear you.
[in] fact|tatsächlich|It’s cheap. _ fact, it’s free.
[for] example|zum Beispiel|I like sports, _ example tennis.
[even] though|auch wenn|He went to work _ though he was ill.
[such] as|wie zum Beispiel|I like fruit, _ as apples.
as [well] as|sowie|He plays the drums as _ as the piano.
however|jedoch|I like it. _, it is expensive.
actually|eigentlich|_, I don’t like fish.
instead|stattdessen|No tea? Take juice _.
ahead|voraus|Go _, I’ll follow you.
anyway|jedenfalls|It’s raining, but we’ll go _.
otherwise|sonst|Hurry up, _ we’ll be late.
unless|es sei denn|I will go _ it rains.
therefore|deshalb|It was late. _ we went home.
besides|außerdem|I’m tired. _, it’s late.
nevertheless|trotzdem|It rained. _, we had fun.
furthermore|außerdem|It’s cheap. _, it looks good.
moreover|darüber hinaus|It’s cheap. _, it is healthy.
thus|somit|He was ill and _ couldn’t come.
## Präpositionen
for|für|This present is _ you.
about|über, ungefähr|This book is _ dogs.
by|von, mit|I go to school _ bus.
with|mit|I live _ my mum.
without|ohne|I drink tea _ sugar.
because [of]|wegen|We stayed in because _ the rain.
as|wie, als|She works _ a nurse.
than|als (Vergleich)|I am taller _ you.
[due] to|aufgrund|The match was off _ to the rain.
according|laut, gemäß|_ to Tom, the film is good.
except|bis auf|Everyone laughed _ me.
despite|trotz|We went out _ the rain.
## Adverbien
very|sehr|This book is _ good.
too|auch|I like it, _.||also
only|nur|I have _ one euro.
even|sogar|_ my grandma has a phone.
really|wirklich|I am _ tired.
maybe|vielleicht|_ it will rain tomorrow.||perhaps
almost|fast, beinahe|It’s _ midnight.||nearly
rather|ziemlich|It’s _ cold today.
quite|recht, ganz|The film was _ good.
just|gerade, nur|I have _ finished my homework.
also|auch|I play football. I _ play tennis.
well|gut|She can sing very _.
probably|wahrscheinlich|It will _ rain tonight.
perhaps|vielleicht|_ it will rain.||maybe
completely|völlig|I _ forgot your birthday!
nearly|beinahe|I _ fell off my bike!||almost
quickly|schnell|Come _! I need help.
especially|besonders|I like fruit, _ apples.
absolutely|absolut|You are _ right.
definitely|auf jeden Fall|It’s great. I will _ come again.
exactly|genau|It’s _ ten o’clock.
clearly|deutlich|Speak loudly and _!
easily|mühelos|We won the match _.
simply|einfach nur|I _ don’t know.
totally|total|That’s _ crazy!
mostly|meistens|We _ eat at home.
extremely|äußerst|It’s _ cold in Alaska.
certainly|sicherlich|She is _ the best player.
slightly|ein wenig|She is _ taller than me.
generally|im Allgemeinen|_ I like school, but not today.
basically|im Grunde|_, it’s a very simple game.
slowly|langsam|Please speak _.
mainly|hauptsächlich|The fans were _ young people.
obviously|offensichtlich|He is _ tired. Look at him!
fairly|ziemlich|The test was _ easy.
naturally|selbstverständlich|_, I want to win.
carefully|sorgfältig|Read the text _.
unfortunately|leider|_ I can’t come to your party.
surprisingly|überraschenderweise|_ the weak team won.
luckily|zum Glück|_ nobody was hurt.
`;
  const wort = (z, id, stufe, liste) => { const [en, de, satz, bild, alt] = z.split('|'), m = /\[(.+?)\]/.exec(en);
    return { id, stufe, liste, g: en.replace(/[[\]]/g, ''), wort: m ? m[1] : en, rahmen: m ? en.replace(m[0], '_') : '_', de, satz: satz || '', bild: bild || '', alt: alt ? alt.split(', ') : [], fremd: alt ? alt.split(', ') : [] }; };
  // Kürzel der Unterthemen stehen in Links und QR-Codes (?vokabeln=london,schottland-wales-irland): Namen deshalb nicht ohne Not ändern
  const kurz = n => n.toLowerCase().replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss').replace(/[^a-z]+/g, '-').replace(/^-|-$/g, '');
  const THEMEN = DATEN.trim().split(/^# /m).filter(Boolean).map((b, t) => { const [kopf, ...u] = b.trim().split(/^## /m), woerter = [], thema = { nr: t + 1, name: kopf.trim(), id: kurz(kopf.trim()), woerter };
    thema.unter = u.map(x => { const [name, ...z] = x.trim().split('\n'), ws = z.map(l => wort(l, `${t}-${woerter.length}`, 1, woerter)); ws.forEach((w, i) => { w.id = `${t}-${woerter.length}`; woerter.push(w); }); return { id: kurz(name), name, thema, woerter: ws }; }); return thema; });
  const UNTER = THEMEN.flatMap(t => t.unter);
  // frühere Namen (28.12.2026 bis 15 Uhr): Links damit gehen weiter
  const ALT_NAMEN = {'Ein Leben lang': 'Alter und Lebensabschnitte', 'Bewegung und Tun': 'Bewegungen und Handgriffe', 'Früher und heute': 'Vergangenheit und Zukunft', 'Unterwegs entdecken': 'Ausflüge und Besichtigungen', 'Land und Leute': 'Land und Bevölkerung', 'Land und Leute in den USA': 'Alltag und Kultur', 'Forschung': 'Forschung und Experimente', 'Mögen und meinen': 'Meinung und Entscheidungen', 'Gegensätze': 'Gegenteile', 'Genauer beschreiben': 'Eigenschaften von Dingen', 'Gut und schlecht': 'Lob und Kritik', 'Wo und wohin': 'Ortsangaben', 'Wann und wie oft': 'Zeitangaben', 'Wie viel': 'Mengenangaben', 'Sätze verbinden': 'Bindewörter', 'Wie genau': 'Adverbien'}; const ALT = {}; Object.keys(ALT_NAMEN).forEach(a => { ALT[kurz(a)] = kurz(ALT_NAMEN[a]); });
  // Wörter mit derselben deutschen Bedeutung gelten beim Schreiben gegenseitig als richtig (z. B. Kissen: pillow, cushion)
  { const D = {}, alle = THEMEN.flatMap(t => t.woerter); alle.forEach(v => v.rahmen === '_' && v.de.split(', ').forEach(d => (D[d] = D[d] || []).push(v))); alle.forEach(v => { if (v.rahmen === '_') v.alt = [...new Set([...v.alt, ...v.de.split(', ').flatMap(d => D[d].map(x => x.wort))])].filter(w => w !== v.wort); }); }
  // Vorrat für eigene Listen: alle Vokabeln und dazu die unregelmäßigen Verben, die noch nicht dabei sind
  let VOR = null; const VORRAT = () => { if (VOR) return VOR; VOR = THEMEN.flatMap(t => t.woerter); const da = new Set(VOR.map(v => v.g)); if (global.BT_VERB) VOR = VOR.concat(BT_VERB.ALPHA.filter(v => !da.has(v.g)).map(v => ({ id: 'v-' + v.g, stufe: 1, liste: VOR, g: v.g, wort: v.g, rahmen: '_', de: v.de, satz: '', bild: '', alt: [], fremd: [], verb: true }))); return VOR; };
  let FINDE = null; const finde = e => { if (!FINDE) { FINDE = new Map(); VORRAT().forEach(v => FINDE.set(schluessel(v.g), v)); VORRAT().forEach(v => v.rahmen === '_' && v.fremd.forEach(g => { if (!FINDE.has(schluessel(g))) FINDE.set(schluessel(g), v); })); } return FINDE.get(schluessel(e)) || null; };
  // Eigene Liste: Paare [englisch, deutsch], z. B. die Wörter der aktuellen Unit. „to“ am Anfang und Klammern zählen nicht mit; geschrieben wird das längste Wort, der Rest steht da
  const eigene = (name, paare) => { const woerter = []; paare.forEach(([e, d]) => { const g = e.trim(), kern = g.replace(/\(.*?\)/g, ' ').replace(/^to /i, '').split(/[;,\/]/)[0].trim() || g, m = (kern.match(/[A-Za-zÄÖÜäöüß]+/g) || []).sort((a, b) => b.length - a.length)[0]; if (!m || m.length > 18) return;
    const da = VORRAT().find(v => v.g === g && v.de === d.trim()); if (da) return void woerter.push({ ...da, id: 'e-' + woerter.length, liste: woerter });   // Wort aus unserem Vorrat: mit Satz, Bild und Aufnahme
    woerter.push({ id: 'e-' + woerter.length, stufe: 1, liste: woerter, g, wort: m, rahmen: kern === m ? '_' : kern.replace(m, '_'), de: d.trim(), satz: '', bild: '', alt: [] }); }); return { nr: 0, eigen: true, name: name || 'Meine Vokabeln', woerter }; };
  // Eingefügten Text in Paare [englisch, deutsch] zerlegen: Tabellen (Tabulator), Trennzeichen, Lautschrift in Klammern, nur ein Leerzeichen, abwechselnde Zeilen oder zwei Blöcke untereinander. Unklares bleibt ohne Deutsch
  const schluessel = e => e.toLowerCase().replace(/\(.*?\)/g, ' ').replace(/[’‘`]/g, "'").replace(/^\s*(to|a|an|the) (?=\S)/, '').replace(/[!?.,;…]+$/, '').replace(/\s+/g, ' ').trim();
  let KENNT = null; const kennt = e => { if (!KENNT) { KENNT = new Map(); THEMEN.forEach(t => t.woerter.forEach(v => [v.g, ...(v.rahmen === '_' ? v.fremd : [])].forEach(g => { if (!KENNT.has(g.toLowerCase())) KENNT.set(g.toLowerCase(), v.de); }))); if (global.BT_VERB) BT_VERB.ALPHA.forEach(v => { if (!KENNT.has(v.g)) KENNT.set(v.g, v.de); }); } return KENNT.get(schluessel(e)) || ''; };
  let DEUTSCH = null; const deutsch = z => { if (!DEUTSCH) DEUTSCH = new Set(THEMEN.flatMap(t => t.woerter.flatMap(v => v.de.toLowerCase().split(', ')))); return !kennt(z) && (/^[A-ZÄÖÜ]|[äöüß]/.test(z) || DEUTSCH.has(z.toLowerCase().split(/[,(]/)[0].trim())); };
  const paar = z => { let m = /^(.+?)\s*[\[/]([^\]/]*[ɑ-ʯˈˌːæðŋθ][^\]/]*)[\]/]\s*(.*)$/.exec(z); if (m) return [m[1].trim(), m[3].replace(/^[\s=–—:-]+/, '').trim()];
    m = /^(.+?)\s*(?:\t+|\s{2,}|\s[=–—-]\s|=|–|—|;|\||:\s)\s*(.+)$/.exec(z); if (m) return [m[1].trim(), m[2].split('\t')[0].trim()];
    if (kennt(z)) return [z, '']; const w = z.split(/\s+/);
    for (let n = w.length - 1; n > 0; n--) if (kennt(w.slice(0, n).join(' '))) return [w.slice(0, n).join(' '), w.slice(n).join(' ')];
    if (/^[a-z]/.test(w[0])) { const g = w.findIndex((x, i) => i && /^[A-ZÄÖÜ]/.test(x)); if (g > 0) return [w.slice(0, g).join(' '), w.slice(g).join(' ')]; }
    return [z, '']; };
  const lesen = text => { const zs = String(text).replace(/\u00a0/g, ' ').split(/\r?\n/).map(z => z.replace(/^\s*(?:[•*·]|\d{1,3}[.)])\s*/, '').trim()).filter(Boolean), ps = zs.map(paar), n = zs.length, offen = ps.filter(p => !p[1]).length;
    if (n >= 4 && n % 2 === 0 && offen >= .7 * n) { const h = n / 2, q = f => zs.filter((z, i) => f(i) && kennt(z)).length / h, d = f => zs.filter((z, i) => f(i) && deutsch(z)).length / h;
      if (q(i => i % 2 === 0) >= .3 && d(i => i % 2) >= .5) return zs.filter((z, i) => i % 2 === 0).map((z, i) => [z, zs[2 * i + 1]]);
      if (q(i => i < h) >= .3 && d(i => i >= h) >= .5) return zs.slice(0, h).map((z, i) => [z, zs[h + i]]); }
    return ps; };
  const karte = n => ({ h: String(n).replace(/&/g, '&amp;').replace(/</g, '&lt;'), n });
  const wahl = (v, auf, xs, m) => { const o = mix(xs); return { op: 'gs', en: true, v, auf, t: '?', wahl: o.map(karte), l: o.indexOf(xs[0]), k: null, ...m }; };
  // falsche Antworten: Wörter aus der Nachbarschaft in der Liste (gleiches Unterthema), nie mit derselben Bedeutung
  const andere = v => { const i = v.liste.indexOf(v), t = v.de.split(', '), o = [], nah = v.liste.map((x, j) => [Math.abs(i - j) + Math.random() * 5, x]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
    for (const x of nah) if (o.length < 2 && x !== v && !x.de.split(', ').some(d => t.includes(d)) && x.g !== v.g && !o.some(y => y.de === x.de || y.g === x.g)) o.push(x); return o; };
  const TON_DA = true;   // Aufnahmen: englisch_bau/ton_woerter.py (Liste aus ton_liste.js)
  // Text der Aufnahme oder '' (eigene Listen: nur Wörter, die auch in unserer Liste stehen; „to“ davor zählt nicht)
  let TOENE = null; const KLANG = v => { if (!TOENE) TOENE = new Set([...THEMEN.flatMap(t => t.woerter.map(x => x.g)), ...(global.BT_VERB ? BT_VERB.woerter() : [])].map(BT_GSE.ton)); return [v.g, v.g.trim().replace(/^to /i, '')].find(x => TOENE.has(BT_GSE.ton(x))) || ''; };
  const verstehen = v => wahl(v, 'Was bedeutet das Wort?', [v.de, ...andere(v).map(x => x.de)], { text: v.g, ...(TON_DA && KLANG(v) ? { hoer: KLANG(v) } : {}) });
  const waehlen = v => wahl(v, 'Welches Wort passt?', [v.g, ...andere(v).map(x => x.g)], v.bild ? { bild: v.bild } : { text: v.de });
  const schreiben = v => ({ op: 'gs', en: true, v, k: null, auf: 'Schreibe das Wort auf Englisch.', text: v.de, ...(v.bild ? { bild: v.bild } : {}), t: v.rahmen.replace('_', '?'), wort: v.wort, alt: v.alt, l: v.wort, wn: true });
  const satz = v => !v.satz ? schreiben(v) : ({ op: 'gs', en: true, v, k: null, auf: 'Welches Wort fehlt im Satz?', text: v.satz.replace('_', '__'), t: `${v.de}: ?`, wort: v.wort, alt: v.alt, l: v.wort, wn: true });
  // Häufige Wörter zuerst, über mehrere Unterthemen hinweg abwechselnd; in Zwölferschritten gemischt
  const reihe = vs => { const g = {}, o = []; vs.forEach(v => { const k = UNTER.findIndex(u => u.woerter.includes(v)); (g[k] = g[k] || []).push(v); }); const L = Object.values(g), alle = []; for (let i = 0; i < Math.max(...L.map(l => l.length)); i++) L.forEach(l => l[i] && alle.push(l[i])); for (let i = 0; i < alle.length; i += 12) o.push(...mix(alle.slice(i, i + 12))); return o; };
  const lernen = vs => { const r = f => mix(vs).map(f); return [...r(verstehen), ...r(waehlen), ...r(schreiben), ...(vs.some(v => v.satz) ? r(satz) : [])]; };
  const checkOutListe = vs => { const a = mix(vs); return a.length > 7 ? a.map((v, i) => i % 2 ? satz(v) : schreiben(v)) : [...a.map(schreiben), ...mix(a).map(v => v.satz ? satz(v) : verstehen(v))]; };
  global.BT_VOK = { vok: true, TON_DA, NAME: 'Vokabeln', KURZ: ['Englische', 'Vokabeln'], EINS: 'Wort', VIELE: 'Wörter', THEMEN, UNTER, ALT, ALLE: THEMEN.flatMap(t => t.woerter), KLANG, eigene, VORRAT, finde, lesen, kennt, verstehen, waehlen, schreiben, satz, reihe, lernen, checkOutListe, woerter: () => THEMEN.flatMap(t => t.woerter.map(v => v.g)) };
})(typeof window !== 'undefined' ? window : globalThis);
