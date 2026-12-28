/* Basistraining Englisch: Vokabeltrainer für alle Jahrgänge. 18 Themenfelder nach dem hessischen Lehrplan, 3.000 Wörter in sechs Stufen mit je 500 Wörtern (durch -- getrennt); die häufigen Wörter stehen in den unteren Stufen.
   Auswahl, Übersetzungen und Sätze sind selbst geschrieben. Daten gebaut mit englisch_bau/vok/bauen.py.
   Eine Zeile je Wort: englisch | deutsch | Satz mit _ als Lücke | Bild (bilder/en) | weitere richtige Schreibweisen. In eckigen Klammern steht der Teil, den das Kind schreibt: [living] room. */
(function (global) {
  'use strict';
  const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const mix = xs => { const a = xs.slice(); for (let i = a.length - 1; i > 0; i--) { const j = R(0, i); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const DATEN = `
# Schule
ruler|Lineal|I draw a line with my _.|ruler
rubber|Radiergummi|A mistake? Take my _.|rubber|eraser
[pencil] case|Federmäppchen|My pens are in my _ case.|pencil_case
[exercise] book|Heft|Write the sentence in your _ book.|exercise_book
classroom|Klassenzimmer|There are 25 chairs in our _.
library|Bücherei|You can read books in the _.
gym|Turnhalle|We play basketball in the _.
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
art|Kunst|We paint pictures in _.
history|Geschichte|We learn about the past in _.
music|Musik|We sing songs in _.
science|Naturwissenschaft|We do experiments in _.
read|lesen|I _ a book every week.
write|schreiben|Please _ your name here.
learn|lernen|We _ new words every day.
line|Zeile, Linie|Read the first _ of the text.
idea|Idee|That’s a great _!
partner|Partner, Partnerin|Work with a _.
group|Gruppe|Work in a _ of four.
--
scissors|Schere|Cut the paper with the _.|scissors
sharpener|Spitzer|My pencil is broken. I need a _.|sharpener
folder|Ordner|Put the worksheet in your _.
[glue] stick|Klebestift|Can I have your _ stick, please?|glue_stick
playground|Schulhof|We meet on the _ at break time.
maths|Mathe|We learn about numbers in _.
grade|Note|I got a good _ in maths.||mark
exercise|Übung|Do _ three on page ten.
explain|erklären|Can you _ this word, please?
understand|verstehen|I don’t _ the question.
[school] trip|Schulausflug|We go to the zoo on our _ trip.
[school] uniform|Schuluniform|British pupils wear a _ uniform.
late|zu spät|Hurry up! We are _.
improve|verbessern|I want to _ my English.
dictation|Diktat|We wrote a _ and I made two mistakes.
sentence|Satz|Write a _ with this word.
word|Wort|What does this _ mean?
meaning|Bedeutung|What is the _ of this word?
correct|korrekt|Is this answer _ or false?
practice|Übung|You need more _.
translate|übersetzen|Can you _ this into German?
pronounce|aussprechen|How do you _ this word?
vocabulary|Wortschatz|I learn new _ every day.
geography|Erdkunde|We look at maps in _.
marker|Filzstift, Marker|Write on the whiteboard with a _.
notebook|Notizbuch|I write my ideas in a small _.
textbook|Schulbuch|Open your _ on page 20.
circle|Kreis|Draw a _ round the right answer.
triangle|Dreieck|A _ has three sides.
tick|abhaken|_ the right box.
verb|Verb|“Go” is a _.
noun|Nomen|“Table” is a _.
alphabet|Alphabet|There are 26 letters in the _.
handwriting|Handschrift|I can’t read your _.
--
exam|Prüfung|I have to study for my _.||test
repeat|wiederholen|Can you _ that, please?
spell|buchstabieren|Can you _ your name?
prepare|vorbereiten|I must _ my talk for Monday.
detention|Nachsitzen|He was rude, so he got _.
locker|Schließfach|I put my jacket in my _.
topic|Thema|The _ of my talk is whales.
presentation|Vortrag|I must give a _ in class.
essay|Aufsatz|I wrote an _ about my holiday.
paragraph|Absatz|Read the first _ of the text.
[boarding] school|Internat|At a _ school you live and sleep there.
university|Universität|She studies law at _.||college
revise|den Stoff wiederholen|I must _ for the test.
whiteboard|Weißtafel|The teacher writes on the _.
blackboard|Tafel|Write the answer on the _ with chalk.
worksheet|Arbeitsblatt|Please fill in this _.
underline|unterstreichen|_ the verbs in red.
fill [in]|ausfüllen|Please _ all the empty boxes.
complete|vervollständigen|_ the sentences with the right words.
adjective|Adjektiv|“Green” is an _.
comma|Komma|Put a _ between the two words.
test|Test|We have a maths _ tomorrow.
attention|Aufmerksamkeit|Pay _ to the teacher!
fact|Tatsache|It’s a _ that the earth is round.
information|Informationen|I need more _ about the trip.
project|Projekt|We work on a _ about London.
study|lernen, studieren|I _ English at university.
[school] report|Schulzeugnis|I got a good _ report this year.
crayon|Wachsmalstift|The little boy draws with a _.
paintbrush|Pinsel|You need a _ and some paint.
--
headteacher|Schulleitung|The _ runs the school.||principal
canteen|Mensa|We eat lunch in the _.||cafeteria
education|Bildung|A good _ is important for a job.
knowledge|Wissen|Reading gives you more _.
pass|bestehen|I hope I will _ the exam.
result|Ergebnis|When do we get the exam _?
ability|Können|He has the _ to learn fast.
principal|Schulleiter (USA)|In the US the head of a school is a _.
[primary] school|Grundschule|My little sister goes to _ school.
[secondary] school|weiterführende Schule|After primary comes _ school.
[physical] education|Sportunterricht|We play football in _ education.
copy|abschreiben|Don’t _ from your neighbour!
note|Notiz|I made a _ in my book.
quote|zitieren|You can _ a line from the text.
chapter|Kapitel|Read the first _ of the book.
title|Titel|What is the _ of the story?
text|Text|Read the _ and answer the questions.
report [card]|Zeugnis (USA)|My report _ says I am good at maths.
assembly|Schulversammlung|All pupils meet at the morning _.
academic|akademisch|She has a long _ career.
discussion|Diskussion|We had a long _ about the rules.
introduction|Einleitung|Every essay starts with an _.
detail|Einzelheit|Tell me every _.
task|Aufgabe|This _ is too difficult for me.
effort|Mühe, Anstrengung|You must make more _.
--
fail|durchfallen|If you don’t learn, you will _.
skill|Fähigkeit|Cooking is a useful _.
experiment|Versuch|The _ in the lab went wrong.
attend|besuchen, teilnehmen|All pupils must _ the lesson.
graduate|Abschluss machen|She wants to _ from school next year.
describe|beschreiben|Can you _ the thief?
compare|vergleichen|_ the two pictures.
discuss|besprechen|We _ the problem in class.
biology|Biologie|We learn about plants in _.
chemistry|Chemie|We mix liquids in _.
physics|Physik|We learn about electricity in _.
passage|Textstelle|Find the _ about the dog.
grammar|Grammatik|I know the words but not the _.
phrase|Ausdruck|“Good morning” is a useful _.
examination|Prüfung|The final _ takes three hours.
conclusion|Schluss, Fazit|Write a _ at the end of your essay.
genius|Genie|Einstein was a _.
intelligent|intelligent|Dolphins are very _ animals.
translation|Übersetzung|I need a German _ of this text.
communicate|sich verständigen|We _ with our hands.
[class]mate|Mitschüler, Mitschülerin|My _mate sits next to me.
--
certificate|Zeugnis|You get a _ at the end of the course.
research|Forschung|She does _ on rare animals.
compulsory|verpflichtend|Maths is _. You must take it.
scholarship|Stipendium|She got a _ for her good grades.
concentrate|sich konzentrieren|I can’t _ with this noise.
summary|Zusammenfassung|Write a short _ of the text.
curriculum|Lehrplan|Coding is part of the new _.
tuition|Nachhilfe|He needs extra _ in maths.
student|Schüler, Studierender|She is a _ at Oxford University.
professor|Professor, Professorin|The _ teaches at a university.
lecture|Vorlesung|The professor gave a _ on physics.
college|Hochschule|After school she wants to go to _.
diploma|Abschlusszeugnis|She got her _ after four years.
absent|abwesend|Tom is ill. He is _ today.
term|Schulhalbjahr, Trimester|The summer _ starts in April.
debate|Debatte|There was a _ about school uniforms.
staff|Personal, Kollegium|The school _ meet on Monday.
accent|Akzent|He speaks English with a French _.
dialect|Dialekt|People here speak a strange _.
fluent|fließend|She speaks _ English.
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
daughter|Tochter|They have a son and a _.
son|Sohn|They have a daughter and a _.
husband|Ehemann|She lives with her _ in Leeds.
wife|Ehefrau|He lives with his _ in York.
married|verheiratet|My parents are _.
[only] child|Einzelkind|I have no brothers. I am an _ child.
born|geboren|I was _ in Germany.
together|zusammen|We play _ every day.
alone|allein|She lives _ in a small flat.
[look] after|sich kümmern um|I _ after my little brother.
[grow] up|aufwachsen|Children _ up very fast.
--
nephew|Neffe|My brother’s son is my _.
niece|Nichte|My brother’s daughter is my _.
relative|Verwandte|We visit a _ in Spain.
stepfather|Stiefvater|Mum’s new husband is my _.||stepdad
neighbour|Nachbar, Nachbarin|Our _ lives next door.||neighbor
teenager|Jugendliche|A _ is between 13 and 19.
adult|Erwachsene|An _ is over 18.||grownup
divorced|geschieden|Her parents are _.
friendship|Freundschaft|Our _ is very strong.
wedding|Hochzeit|My aunt wore white at her _.
relationship|Beziehung|I have a good _ with my dad.
[single] parent|alleinerziehend|Mum is a _ parent.
[get] along|sich verstehen|I _ along with my sister.
[break] up|sich trennen|They want to _ up after a year.
support|unterstützen|Good friends _ each other.
death|Tod|He was sad after the _ of his cat.
[boy]friend|fester Freund|Her _friend gave her flowers.
[girl]friend|feste Freundin|His _friend is called Mia.
miss|vermissen|I _ my family when I am away.
guy|Typ, Kerl|He is a really nice _.
kid|Kind|I played here when I was a _.
lady|Dame|The old _ has a little dog.
couple|Paar|The young _ held hands.
care|sich kümmern|Nurses _ for sick people.
[mother]-in-law|Schwiegermutter|My wife’s mum is my _-in-law.
[half]-sister|Halbschwester|We have the same dad. She is my _-sister.
[family] tree|Stammbaum|My grandpa made a _ tree.
[great]-grandmother|Urgroßmutter|My _-grandmother is 95 years old.
--
generation|Generation|My grandparents’ _ had no phones.
independent|unabhängig|I want to earn money and be _.
responsible|verantwortlich|Who is _ for the dog?
argument|Streit|I had an _ with my brother.
pressure|Druck|My friends put _ on me.
kiss|küssen|I _ my mum goodnight.
pregnant|schwanger|My aunt is _. The baby comes in May.
fellow|Bursche|He is a strange _.
marriage|Ehe|They have a happy _.
ceremony|Feier, Zeremonie|The wedding _ was in a church.
youth|Jugend|In his _ he played in a band.
mate|Kumpel|Tom is my best _.
romantic|romantisch|They had a _ dinner by candlelight.
passion|Leidenschaft|Music is her great _.
separate|trennen|_ the paper from the plastic.
raise|großziehen|They _ three children on a farm.
funeral|Beerdigung|Everybody wore black at the _.
identity|Identität|My language is part of my _.
personality|Persönlichkeit|She has a warm _.
bond|Bindung|Twins have a strong _.
divorce|Scheidung|After the _ I lived with my dad.
split|sich trennen, teilen|Let’s _ the bill.
anniversary|Jahrestag|It’s my parents’ wedding _.
[birth] certificate|Geburtsurkunde|Your _ certificate shows where you were born.
retired|im Ruhestand|Grandma doesn’t work. She is _.
--
childhood|Kindheit|He had a happy _ on a farm.
engaged|verlobt|They are _ and will marry in May.
dependent|abhängig|Babies are _ on their parents.
forgive|verzeihen|I said sorry. Can you _ me?
ignore|ignorieren|Don’t _ me! Talk to me.
gentleman|Herr|A _ holds the door open for you.
bride|Braut|The _ wore a white dress.
elderly|alt, betagt|Give your seat to _ people.
companion|Begleiter, Begleiterin|A dog is a good _.
stranger|Fremder, Fremde|Never go with a _.
crush|Schwarm|He is my secret _.
apology|Entschuldigung|He wrote a letter of _.
rely|sich verlassen|You can _ on me.
grave|Grab|We put flowers on his _.
grief|Trauer|She was full of _ when he died.
teenage|jugendlich|She has two _ sons.
mature|reif|She is only twelve but very _.
loyalty|Treue|Dogs are famous for their _.
loyal|treu|He is a _ friend.
faithful|treu ergeben|The _ dog waited for years.
rival|Rivale, Rivalin|He is my _ in the race.
--
hug|umarmen|I _ my friend to say hello.
widow|Witwe|Her husband died. She is a _.
adopt|adoptieren|They want to _ a child.
groom|Bräutigam|The _ put a ring on her finger.
[god]mother|Patin|My _mother gives me great presents.
adulthood|Erwachsenenalter|At 18 you reach _.
gossip|Klatsch|I don’t listen to _ about people.
nickname|Spitzname|Elizabeth’s _ is Liz.
infant|Säugling|An _ can’t walk yet.
immature|unreif|Don’t be so _! Grow up.
affection|Zuneigung|He shows his _ with hugs.
reunion|Wiedersehen|We had a big family _ last summer.
propose|einen Heiratsantrag machen|He wants to _ to her with a ring.
honeymoon|Flitterwochen|They went to Bali on their _.
obey|gehorchen|Dogs _ their owners.
spoil|verwöhnen|Grandparents often _ children.
persuade|überreden|Can you _ Mum to buy a dog?
--
trustworthy|vertrauenswürdig|She keeps secrets. She is _.
respectful|respektvoll|Be _ to older people.
pensioner|Rentner, Rentnerin|Grandpa stopped working. He is a _.
upbringing|Erziehung|She had a strict _.
orphan|Waisenkind|Harry has no parents. He is an _.
ancestor|Vorfahr|My _ came to America in 1850.
inherit|erben|She will _ her grandma’s house.
confide|sich anvertrauen|I can _ in my best friend.
betray|verraten|A good friend will never _ you.
grandchild|Enkelkind|Grandma has only one _.
surname|Nachname|My first name is Tim, my _ is Smith.
birthplace|Geburtsort|Stratford is Shakespeare’s _.
puberty|Pubertät|Your body changes in _.
clique|Clique|She is in the cool _ at school.
quarrel|streiten|Don’t _ with your sister!
flirt|flirten|They _ with each other all the time.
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
[move] house|umziehen|We _ house next month.
[set] the table|den Tisch decken|I _ the table for dinner.
--
door|Tür|Please close the _.|door
window|Fenster|Look out of the _.|window
wall|Wand|There is a picture on the _.
roof|Dach|A bird is sitting on the _.
floor|Fußboden|Don’t sit on the cold _.
lift|Aufzug|Take the _ to the fifth floor.||elevator
entrance|Eingang|Meet me at the _ of the shop.
exit|Ausgang|We leave the cinema through the _.
[washing] machine|Waschmaschine|Dirty clothes go in the _ machine.
sink|Waschbecken|Wash your hands in the _.
shower|Dusche|I sing in the _.
heating|Heizung|It’s cold. Turn on the _.
[clean] up|sauber machen|We _ up after the party.
dirty|schmutzig|My shoes are _ after the rain.
clean|sauber|I washed the plates. They are _.
vacuum|staubsaugen|I _ the carpet every week.
iron|bügeln|I _ my shirts on Sundays.
tidy|ordentlich|My room is clean and _.
messy|unordentlich|Your room is _! Clean it up.
wardrobe|Kleiderschrank|My clothes are in the _.
rug|Teppich, Läufer|The cat sleeps on the _.
kettle|Wasserkocher|I boil water in the _ for tea.
toaster|Toaster|Put the bread in the _.
microwave|Mikrowelle|Heat the soup in the _.
dishwasher|Spülmaschine|Put the plates in the _.
toothpaste|Zahnpasta|Put some _ on your toothbrush.
shampoo|Shampoo|I wash my hair with _.
comb|Kamm|I need a _ for my hair.
armchair|Sessel|Grandpa sleeps in his _.
--
fridge|Kühlschrank|Put the milk in the _.
oven|Backofen|The pizza is in the hot _.
balcony|Balkon|We have flowers on our _.
cellar|Keller|Our old things are in the _.||basement
upstairs|oben im Haus|My bedroom is _.
downstairs|unten im Haus|The kitchen is _.
blanket|Decke|I’m cold. Give me a _.
sweep|fegen|I _ the floor with a broom.
drawer|Schublade|The spoons are in the _.
bookcase|Bücherregal|I have 100 books in my _.
[share] a flat|in einer WG wohnen|Students often _ a flat.
own|besitzen|We _ a small house.
estate|Wohnsiedlung|We live on a housing _.
insurance|Versicherung|You need _ for your car.
bowl|Schüssel|Put the salad in a big _.
paint|streichen|We _ the wall yellow.
mess|Unordnung|What a _! Clean up your room.
gate|Tor|Close the garden _, please.
yard|Hof|The children play in the _.
concrete|Beton|The bridge is made of _.
apartment|Wohnung (USA)|They live in an _ in New York.||flat
step|Stufe|Be careful, there is a _.
thread|Faden|The _ is too thick for the needle.
[light] bulb|Glühbirne|The lamp is broken. Get a new _ bulb.
lock|abschließen|_ the door when you leave.
handle|Griff, Klinke|The door _ is broken.
--
rent|Miete|We pay the _ every month.
furniture|Möbel|Tables and beds are _.
electricity|Strom|Without _ the lamp doesn’t work.
comfortable|bequem|This sofa is soft and _.
household|Haushalt|Everyone helps in our _.
repair|reparieren|Dad can _ the broken door.||fix
pot|Topf|The soup is in the _.
pan|Pfanne|Fry the egg in a _.
tap|Wasserhahn|Turn off the _! Save water.
bucket|Eimer|I need a _ of water to clean.
sheet|Bettlaken|I put a clean _ on the bed.
wire|Draht, Kabel|Don’t touch the electric _!
hammer|Hammer|You need a _ and a nail.
nail|Nagel|Hang the picture on that _.
rope|Seil|Tie the boat up with a _.
dust|Staub|There is _ on the old books.
fence|Zaun|The dog jumped over the _.
brick|Ziegelstein|The house is made of red _.
basket|Korb|The apples are in a _.
plug|Stecker|Put the _ into the wall.
shed|Schuppen|The tools are in the garden _.
garage|Garage|The car is in the _.
--
landlord|Vermieter|We pay the money to our _.
ceiling|Zimmerdecke|There is a lamp on the _.
neighbourhood|Wohngegend|We live in a quiet _.
mattress|Matratze|My bed has a soft _.
ladder|Leiter|Climb up the _ to the roof.
lawn|Rasen|I cut the _ every week.
terrace|Terrasse|We have breakfast on the _.
attic|Dachboden|Old toys are in our _.
cottage|kleines Landhaus|They live in a _ in the country.
mansion|Villa|The film star lives in a _.
corridor|Flur|My room is at the end of the _.
freezer|Gefrierschrank|The ice cream is in the _.
[tea]pot|Teekanne|Is there anything hot in the _pot?
razor|Rasierer|Dad uses a _ every morning.
needle|Nadel|I need a _ and thread.
lid|Deckel|Put the _ on the pot.
hedge|Hecke|A green _ goes around the garden.
porch|Vorbau, Veranda|We sit on the _ in the evening.
--
tenant|Mieter, Mieterin|The _ pays rent.
decoration|Dekoration|The Christmas _ looks nice.
cosy|gemütlich|Our living room is warm and _.||cozy
spacious|geräumig|The flat is big and _.
broom|Besen|Sweep the floor with a _.
chimney|Schornstein|Smoke comes out of the _.
appliance|Haushaltsgerät|A toaster is a kitchen _.
bungalow|Bungalow|A _ has no stairs.
vase|Vase|Put the flowers in a _.
napkin|Serviette|Clean your mouth with a _.
sponge|Schwamm|Clean the car with a _.
bathtub|Badewanne|I lie in the hot _.
socket|Steckdose|There is no _ for my charger.
stool|Hocker|I sit on a _ at the bar.
cushion|Kissen|There is a red _ on the sofa.
burglar|Einbrecher, Einbrecherin|A _ came in through the window.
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
team|Mannschaft|There are eleven players in our _.
player|Spieler, Spielerin|She is the best _ in our team.
match|Spiel (Sport)|Our team won the football _.||game
member|Mitglied|I am a _ of the chess club.
goal|Tor|He scored a _ in the last minute.
present|Geschenk|Open your _! It’s a book.||gift
[go] for a walk|spazieren gehen|We _ for a walk in the forest.
[have] fun|Spaß haben|We always _ fun together.
training|Training|We have football _ on Tuesdays.
jump|springen|Horses can _ over a fence.
throw|werfen|_ the ball to me!
goalkeeper|Torwart, Torwartin|The _ stopped the ball.
circus|Zirkus|The clown works in a _.
clown|Clown|The _ has a red nose.
comic|Comic|I read a Superman _.
queue|Warteschlange|There’s a long _ at the ticket office.||line
--
coach|Trainer, Trainerin|Our _ shows us how to play.||trainer
join|beitreten|Do you want to _ our club?
practise|trainieren|We _ twice a week.||practice
birthday|Geburtstag|I am twelve today. It’s my _.|birthday
candle|Kerze|There is one _ on the cake.
invite|einladen|I want to _ ten friends to my party.
guest|Gast|Every _ brings some food.
celebrate|feiern|We _ Christmas with our family.
fireworks|Feuerwerk|We watch the _ at midnight.
decorate|schmücken|We _ the room with balloons.
[spare] time|freie Zeit|I paint in my _ time.
[hang] out|abhängen|I _ out with my friends.
climb|klettern|Monkeys can _ trees.
skiing|Skifahren|There is snow. Let’s go _.
riding|Reiten|She has a horse and goes _.
fishing|Angeln|We go _ at the lake.
competition|Wettbewerb|She won first prize in the _.||contest
winner|Sieger, Siegerin|The _ gets a gold cup.
chess|Schach|In _ you must protect your king.
[wash] the dishes|abspülen|I _ the dishes after dinner.
[take] part|teilnehmen|I want to _ part in the race.
event|Veranstaltung|The festival is a big _.
wish|Wunsch|Close your eyes and make a _.
race|Rennen|He came first in the _.
rest|sich ausruhen|You look tired. Sit down and _.
fetch|holen|Can you _ my glasses, please?
drop|fallen lassen|Don’t _ the eggs!
pick|pflücken|We _ apples in autumn.
follow|folgen|The ducks _ their mother.
stand|stehen|We had to _ on the bus.
board [game]|Brettspiel|Monopoly is a board _.
card|Karte|Pick a _ and don’t show it to me.
dice|Würfel|Throw the _ and move.
skateboard|Skateboard|I do tricks on my _.
final|Endspiel|Our team is in the _!
league|Liga|We play in the first _.
record|Rekord|He holds the world _.
violin|Geige|She plays the _ in an orchestra.
flute|Flöte|I play the _.
trumpet|Trompete|He plays the _ in a jazz band.
beat|Takt, Schlag|I like songs with a strong _.
theme [park]|Freizeitpark|We rode a roller coaster at the theme _.
chore|Hausarbeit|Cleaning is my least favourite _.
--
opportunity|Gelegenheit|This is a great _ for you.||chance
challenge|Herausforderung|The marathon is a big _.
band|Band|I play the drums in a _.
stage|Bühne|The singer stands on the _.
score|Spielstand|What is the _? Two to one.
equipment|Ausrüstung|You need special _ for diving.
enjoy|genießen|I _ my free time.
interest|Interesse|I have a great _ in music.
stadium|Stadion|60,000 people were in the _.
tournament|Turnier|Eight teams play in the _.
champion|Meister, Meisterin|She is the new world _ in judo.
kick|treten, schießen|_ the ball into the goal!
golf|Golf|You hit a small white ball in _.
camp|zelten|We _ by the lake every summer.
joke|Witz|That was a funny _.
artist|Künstler, Künstlerin|Picasso was a famous _.
drawing|Zeichnung|The child made a _ of a horse.
painting|Gemälde|The Mona Lisa is a famous _.
festival|Festival|We slept in a tent at the music _.
surprise|Überraschung|The party was a _ for my mum.
gift|Geschenk|This book is a _ from my aunt.||present
wake|aufwachen|I _ up at six o’clock.
carry|tragen|Can you _ this heavy bag?
touch|berühren|Don’t _ the hot plate!
roll|rollen|The ball will _ down the hill.
ring|klingeln|The phone will _ soon.
fix|reparieren|Dad can _ my old bike.||repair
activity|Aktivität|Swimming is my favourite _.
luck|Glück (Zufall)|Good _ in your test!
lucky|Glücks-, glücklich|Seven is my _ number.
row|rudern|We _ the boat with all our strength.
pull|ziehen|_ the door to open it.
push|schieben, drücken|_ the door, don’t pull.
captain|Kapitän, Kapitänin|The _ leads the team.
net|Netz|The ball is in the _.
victory|Sieg|We danced after the _.
seat|Sitzplatz|Is this _ free?
dream|Traum|I had a strange _ last night.
--
audience|Publikum|The _ clapped after the show.
achieve|erreichen|You can _ your goals.
entertainment|Unterhaltung|TV is a kind of _.
concert|Konzert|My favourite band plays a _ tonight.
prize|Preis (Gewinn)|She won first _.
defeat|besiegen|We want to _ the other team.
schedule|Zeitplan|I have a very full _ this week.
prefer|bevorzugen|I _ tea to coffee.
celebration|Feier|There was a big _ after the match.
championship|Meisterschaft|We won the school _.
medal|Medaille|She won a gold _ at the Olympics.
tennis|Tennis|You need a racket to play _.
hockey|Hockey|You play _ with a stick.
rugby|Rugby|You play _ with an egg-shaped ball.
trick|Trick|The magician shows us a _.
toy|Spielzeug|The baby plays with a _.
poetry|Dichtung|She reads and writes _.
gallery|Galerie|I saw great paintings in the _.
photography|Fotografie|My hobby is _.
guitar|Gitarre|A _ has six strings.
lyrics|Liedtext|I love the song and know the _.
membership|Mitgliedschaft|The gym _ costs 20 euros a month.
bother|stören|Don’t _ me when I’m working.
hide|verstecken|I _ the presents in the cupboard.
shake|schütteln|_ the bottle before you open it.
knock|klopfen|Please _ before you come in.
stretch|sich dehnen|You should _ before you run.
bat|Schläger (Baseball), Fledermaus|You hit the ball with a _.
penalty|Elfmeter, Strafe|He scored from the _.
Olympic|olympisch|She won an _ medal.
musical|Musical|We saw a _ in London.
fairy [tale]|Märchen|“Snow White” is a fairy _.
--
exhibition|Ausstellung|We saw old photos at the _.
volunteer|Freiwillige|She works as a _ without pay.
relax|sich entspannen|I _ on the sofa after work.
habit|Gewohnheit|Smoking is a bad _.
instrument|Instrument|The piano is an _.
piano|Klavier|She plays the _.
actress|Schauspielerin|The _ won a prize for her film.
appointment|Termin|I have an _ at the dentist.
routine|Routine|Running is part of my daily _.
trophy|Pokal|The winner holds up the _.
dive|tauchen|I want to _ and see the fish.
puzzle|Puzzle, Rätsel|This _ has 1,000 pieces.
tune|Melodie|I can sing the _ but not the words.
costume|Kostüm|I wear a pirate _ at the party.
invitation|Einladung|I got an _ to the wedding.
hurry|sich beeilen|We must _! The bus is coming.
[roller] skates|Rollschuhe|I go to the park with my _ skates.
sail|segeln|We _ across the lake in our boat.
athlete|Sportler, Sportlerin|The _ won the 100 metres.
opponent|Gegner, Gegnerin|My _ is taller and stronger.
orchestra|Orchester|Eighty people play in the _.
musician|Musiker, Musikerin|The _ plays three instruments.
opera|Oper|They sing in Italian at the _.
ballet|Ballett|She is a _ dancer.
sculpture|Skulptur|There is a stone _ in the garden.
poem|Gedicht|I wrote a _ about the moon.
nightmare|Albtraum|I woke up from a _.
--
performance|Aufführung|The _ starts at eight.||show
rehearsal|Probe|The band has a _ before the concert.
drums|Schlagzeug|He plays the _ in a band.
referee|Schiedsrichter, Schiedsrichterin|The _ shows him the red card.
spectator|Zuschauer, Zuschauerin|Every _ stood up and clapped.
injure|verletzen|Be careful or you will _ yourself.
leisure|Freizeit|Reading is a popular _ activity.
skate|Schlittschuh laufen|In winter we _ on the lake.
choir|Chor|Forty people sing in our _.
applause|Beifall|The singer got a lot of _.
firework|Feuerwerkskörper|A _ goes off at midnight.
balloon|Luftballon|The red _ flew up into the sky.
nap|Nickerchen|The baby has a _ after lunch.
surf|surfen|I _ on the big waves.
racket|Schläger|You need a _ to play tennis.
whistle|Pfeife|The referee has a _.
composer|Komponist, Komponistin|Mozart was a famous _.
melody|Melodie|That is a beautiful _.
magician|Zauberer, Zauberin|The _ made a rabbit disappear.
knit|stricken|Grandma can _ a scarf.
sew|nähen|Can you _ a button on my shirt?
playlist|Playlist|I made a _ for the party.
[merry]-go-round|Karussell|The kids ride the _-go-round.
errand|Besorgung|I have to run an _ in town.
# Zeit und Wetter
cold|kalt|It is _. Put on a warm coat.
hot|heiß|It is _. I want an ice cream.
today|heute|_ is my first day at school.
morning|Morgen|Good _! Breakfast is ready.
week|Woche|There are seven days in a _.
month|Monat|May is my favourite _.
year|Jahr|There are twelve months in a _.
day|Tag|There are 24 hours in a _.
hour|Stunde|There are sixty minutes in an _.
night|Nacht|I can see the stars at _.
summer|Sommer|We swim in the lake in _.|summer
now|jetzt|Let’s start _.
early|früh|I get up _, at five o’clock.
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
--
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
wet|nass|My shoes are _ from the rain.
dry|trocken|No rain today. It is _.
yesterday|gestern|We were at the zoo _.
tomorrow|morgen|See you _!
evening|Abend|We watch a film in the _.
minute|Minute|There are sixty seconds in a _.
afternoon|Nachmittag|We play in the _ after school.
spring|Frühling|Flowers grow in _.|spring
autumn|Herbst|Leaves fall from the trees in _.|autumn|fall
winter|Winter|It is cold and snowy in _.|winter
sun|Sonne|The _ is hot and yellow.
warm|warm|My coat is nice and _.
soon|bald|Summer is coming _.
later|später|I’m busy now. I will call you _.
ago|vor (zeitlich)|I was in Spain two years _.
season|Jahreszeit|Spring is my favourite _.
[last] week|letzte Woche|We were in Rome _ week.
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
future|Zukunft|Nobody knows what the _ will bring.
past|Vergangenheit|In the _, people had no phones.
period|Zeitraum|He was away for a long _.
moment|Augenblick|Wait a _, please.
current|aktuell|What is the _ time in New York?
[Middle] Ages|Mittelalter|Knights lived in the _ Ages.
daily|täglich|I read the _ newspaper.
recent|kürzlich, neueste|This is a _ photo of me.
half|halb|It’s _ past six.
second|Sekunde|A minute has sixty _s.
[time] zone|Zeitzone|New York is in a different _ zone.
former|ehemalig|She is a _ student of our school.
previous|vorherig|I liked my _ school better.
New [Year]|Neujahr|Happy New _!
rainbow|Regenbogen|A _ has seven colours.
snowman|Schneemann|The _ has a carrot for a nose.
cool|kühl|It’s hot outside but _ in the house.
--
decade|Jahrzehnt|A _ is ten years.
climate|Klima|The _ in Africa is hot.
recently|kürzlich|I moved here _, in May.
[bank] holiday|Feiertag|Shops are closed on a _ holiday.
Christmas|Weihnachten|We have a tree at _.
weekly|wöchentlich|We have a _ test every Monday.
annual|jährlich|The _ festival is in June.
forever|für immer|I want to stay here _.
calendar|Kalender|I write the date in my _.
frequent|häufig|He is a _ visitor to this café.
temporary|vorübergehend|It’s only a _ job for three weeks.
permanent|dauerhaft|She wants a _ job, not a summer job.
heat|Hitze|I can’t sleep in this _.
[weather] forecast|Wettervorhersage|The _ forecast says it will rain.
flash|Blitz, Aufleuchten|There was a bright _ of light.
quarter|Viertel|It’s a _ past three.
era|Ära|The Victorian _ was long ago.
rapid|schnell, rasant|The _ growth of cities is a problem.
sudden|plötzlich|There was a _ noise.
upcoming|bevorstehend|I’m nervous about the _ exam.
shadow|Schatten (einer Person)|Peter Pan lost his _.
darkness|Dunkelheit|I’m afraid of the _.
--
flood|Überschwemmung|After the rain there was a _.
earthquake|Erdbeben|The _ made the houses shake.
lightning|Blitz|I saw the _ and heard the thunder.
meanwhile|inzwischen|I cooked. _ Dad set the table.
eve|Vorabend|We open presents on Christmas _.
sunshine|Sonnenschein|We sat in the warm _.
deadline|Abgabetermin|The _ for the project is Friday.
dawn|Morgendämmerung|The birds start to sing at _.
sunset|Sonnenuntergang|The sky is red at _.
thunder|Donner|My dog is afraid of _.
hurricane|Hurrikan|The _ destroyed houses in Florida.
noon|Mittag|The sun is highest at _.
delayed|verspätet|The train is _ by an hour.
eternal|ewig|He promised her _ love.
Thanksgiving|Erntedankfest (USA)|Americans eat turkey at _.
tide|Gezeiten|At high _ the beach is gone.
freezing|eiskalt|It’s _! Put on a coat.
shade|Schatten|It’s too hot. Sit in the _.
--
drought|Dürre|No rain for months. It’s a _.
forecast|Vorhersage|The weather _ says it will rain.
nowadays|heutzutage|_ everybody has a phone.
Easter|Ostern|We look for eggs at _.
humid|schwül|The jungle is hot and _.
mild|mild|The winter was _, without snow.
frost|Frost|The _ killed the flowers.
dusk|Abenddämmerung|It gets dark after _.
sunrise|Sonnenaufgang|We got up at five to see the _.
breeze|Brise|A light _ comes from the sea.
fortnight|vierzehn Tage|We stayed for a _: two whole weeks.
weekday|Wochentag|Tuesday is a _.
hail|Hagel|The _ damaged our car.
puddle|Pfütze|The child jumps into a _.
snowflake|Schneeflocke|A _ fell on my nose.
icy|eisig, vereist|Careful, the road is _.
tornado|Wirbelsturm|A _ destroyed the farm in Texas.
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
[turn] off|ausschalten|Please _ off the light.||switch
lion|Löwe|The _ is the king of the animals.
tiger|Tiger|A _ has black stripes.
elephant|Elefant|An _ has a long nose.
monkey|Affe|The _ eats a banana.
dragon|Drache|The _ can breathe fire.
puppy|Welpe|Our dog had one _.
--
environment|Umwelt|We must protect the _.
protect|schützen|We must _ wild animals.
collect|sammeln|We _ rubbish in the park.
save|sparen|Turn off the light and _ energy.
[throw] away|wegwerfen|Don’t _ away good food.
plant|Pflanze|A _ needs light and water.
nature|Natur|We go hiking and enjoy _.
hill|Hügel|A _ is smaller than a mountain.
coast|Küste|We live near the sea, on the _.
wild|wild|A lion is a _ animal.
fox|Fuchs|A _ has red fur and a long tail.
bear|Bär|A big brown _ eats fish and honey.
wolf|Wolf|A _ looks like a big dog.
waste|verschwenden|Don’t _ water.
rainforest|Regenwald|Many animals live in the _.
volcano|Vulkan|The _ sent fire into the sky.
whale|Wal|The blue _ is the biggest animal.
dolphin|Delfin|A _ is a clever sea animal.
shark|Hai|A _ has very sharp teeth.
kangaroo|Känguru|A _ can jump very far.
penguin|Pinguin|A _ is a bird that can’t fly.
crocodile|Krokodil|A _ lives in rivers and has big teeth.
feather|Feder|A bird lost a white _.
giraffe|Giraffe|A _ has a very long neck.
zebra|Zebra|A _ is black and white.
camel|Kamel|A _ can live in the desert.
donkey|Esel|A _ has long ears.
parrot|Papagei|A _ is a bird that can talk.
owl|Eule|An _ hunts at night.
ant|Ameise|An _ is a tiny insect.
dinosaur|Dinosaurier|T. rex was a big _.
paw|Pfote|The cat has a white _.
kitten|Kätzchen|A baby cat is a _.
waterfall|Wasserfall|Niagara is a famous _.
hamster|Hamster|My _ lives in a small cage.
--
recycle|wiederverwerten|We _ paper and glass.
rubbish|Müll|Put your _ in the bin.||trash, garbage, waste
leaf|Blatt|A green _ falls from the tree.
insect|Insekt|A bee is an _.
bin|Mülleimer|Put your rubbish in the _.
litter|Abfall auf der Straße|Don’t drop _ in the park.
reuse|wiederverwenden|You can _ this bag again.
[climate] change|Klimawandel|The ice melts because of _ change.
species|Art|There is only one human _.
energy|Energie|The sun gives us _.
reduce|verringern|We must _ our plastic waste.
planet|Planet|Earth is our home _.
damage|Schaden|The storm caused a lot of _.
valley|Tal|The river runs through the _.
wave|Welle|The surfer rides a big _.
environmental|Umwelt-|Plastic is an _ problem.
[global] warming|Erderwärmung|The ice melts because of _ warming.
root|Wurzel|The _ of a plant is under the ground.
branch|Ast|A bird sits on a _ of the tree.
bush|Busch|The rabbit hides under a _.
rose|Rose|He gave her a red _.
grow|wachsen|Plants need water to _.
rock|Felsen|He climbed up the _.
sand|Sand|Children play in the _ on the beach.
ground|Boden|The apple fell to the _.
stream|Bach|There is a small _ behind the house.
ocean|Ozean|The Atlantic is an _.
bay|Bucht|The boats are in the _.
peak|Gipfel|There is snow on the _.
air|Luft|Open the window. I need some _.
[wind] turbine|Windrad|A _ turbine makes electricity.
nature [reserve]|Naturschutzgebiet|You can’t hunt in a nature _.
--
destroy|zerstören|Fires _ large forests.
desert|Wüste|There is a lot of sand in the _.
wildlife|Tierwelt|Africa has amazing _.
shore|Ufer|The boat came back to the _.
soil|Erde, Boden|Plants grow in good _.
hunt|jagen|Lions _ zebras.
survive|überleben|You can’t _ without water.
rescue|retten|Firemen _ people from burning houses.
[carbon] footprint|CO2-Fußabdruck|Flying makes your _ footprint bigger.
organic|biologisch|This farm sells _ vegetables.
eagle|Adler|The _ is the bird of the USA.
beast|Bestie|There is a wild _ in the forest.
tail|Schwanz|The happy dog moves its _.
nest|Nest|The bird sits in its _.
cage|Käfig|The tiger lives in a _.
seed|Samen|A small _ becomes a big tree.
oak|Eiche|An _ is a very old, strong tree.
log|Baumstamm|We sat on a _ in the woods.
mud|Schlamm|The pig is lying in the _.
cliff|Klippe|Don’t go near the edge of the _!
ash|Asche|The volcano covered the town in _.
toxic|giftig|This plant is _. Don’t touch it.
poison|Gift|The snake has a strong _.
breed|züchten|They _ horses on this farm.
cattle|Rinder|The cowboy watches the _.
seal|Robbe|A _ is lying on the ice.
--
pollution|Verschmutzung|Cars cause air _.
jungle|Dschungel|Tigers live in the _.
cave|Höhle|The bear sleeps in a _.
deer|Reh|I saw a _ in the forest.
fur|Fell|My cat has soft _.
sustainable|nachhaltig|Trains are a _ way to travel.
harvest|Ernte|The apple _ is in September.
goat|Ziege|A _ gives milk and has a beard.
turtle|Schildkröte|A _ carries its house.||tortoise
swan|Schwan|A _ is a big white bird.
goose|Gans|A _ is bigger than a duck.
crab|Krebs (Tier)|A _ walks sideways.
worm|Wurm|The bird eats a _.
herd|Herde|I saw a _ of elephants.
swamp|Sumpf|Alligators live in the _.
flame|Flamme|The _ of the candle is small.
[greenhouse] gas|Treibhausgas|CO2 is a _ gas.
[fossil] fuel|fossiler Brennstoff|Oil is a _ fuel.
ecosystem|Ökosystem|A lake is a small _.
wheat|Weizen|Flour is made from _.
barn|Scheune|The cows sleep in the _.
tractor|Traktor|The farmer drives a _.
--
endangered|vom Aussterben bedroht|Tigers are an _ species.
extinct|ausgestorben|Dinosaurs are _.
habitat|Lebensraum|The forest is the _ of the owl.
renewable|erneuerbar|Wind is a _ kind of energy.
emission|Ausstoß|We must cut the _ of CO2.
octopus|Krake|An _ has eight arms.
mosquito|Mücke|A _ bit me last night.
claw|Kralle|The eagle has a sharp _.
beak|Schnabel|The parrot has a big _.
landscape|Landschaft|Scotland has a beautiful _.
atmosphere|Atmosphäre|CO2 goes into the _.
glacier|Gletscher|The _ is getting smaller every year.
coal|Kohle|They burn _ to make electricity.
pollute|verschmutzen|Cars _ the air.
conserve|schonen, erhalten|We must _ water.
disaster|Katastrophe|The flood was a _.
agriculture|Landwirtschaft|Most people here work in _.
crop|Feldfrucht, Ernte|Rice is an important _ in Asia.
lizard|Eidechse|A _ is lying on the warm stone.
beetle|Käfer|A _ is a small, hard insect.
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
ill|krank|Ben is _. He stays in bed.||sick
healthy|gesund|Fruit and vegetables are _.
medicine|Medizin|Take your _ three times a day.
pain|Schmerz|I have a _ in my back.
face|Gesicht|Wash your _ in the morning.
pyjamas|Schlafanzug|I wear _ in bed.||pajamas
surprised|überrascht|I was _ by the party.
excited|aufgeregt vor Freude|I am so _ about the trip!
laugh|lachen|We _ about his joke.
feel|fühlen|I _ sick after the bus ride.
sandals|Sandalen|I wear _ on the beach.
cap|Kappe|I wear a baseball _.
--
headache|Kopfschmerzen|My head hurts. I have a _.
plaster|Pflaster|I cut my finger. I need a _.||band-aid
bandage|Verband|The nurse puts a _ on my arm.
ambulance|Krankenwagen|Call an _! He broke his leg.
stomach|Bauch|I ate too much. My _ hurts.||belly
throat|Hals (innen)|My _ hurts when I speak.
tooth|Zahn|The dentist looks at my bad _.
shirt|Hemd|He wears a white _ and a tie.
trainers|Turnschuhe|I wear _ for sport.||sneakers
lonely|einsam|I miss my friends. I feel _.
worried|besorgt|Mum is _ when I come home late.
jealous|eifersüchtig|He is _ of her new bike.
smile|lächeln|Please _ for the photo!
cry|weinen|Babies _ when they are hungry.
injury|Verletzung|He can’t play because of an _.
disease|Krankheit|Malaria is a dangerous _.||illness
treatment|Behandlung|She got _ in hospital.
health|Gesundheit|Sport is good for your _.
skin|Haut|The sun burned my _.
blood|Blut|_ is red.
heart|Herz|My _ beats fast when I run.
brain|Gehirn|You think with your _.
fashion|Mode|Paris is famous for _.
brand|Marke|This _ of shoes is very expensive.
[second]-hand|gebraucht|I buy cheap _-hand clothes.
fear|Angst|She has a _ of spiders.
drug|Droge|Heroin is a dangerous _.
[mental] health|seelische Gesundheit|Talking helps your _ health.
chest|Brust|He has a pain in his _.
breath|Atem|Take a deep _.
cancer|Krebs|Smoking can cause _.
treat|behandeln|Doctors _ sick people.
therapy|Therapie|After the accident he needed _.
birth|Geburt|The _ of the baby was on Monday.
dead|tot|The fish isn’t moving. It’s _.
alive|lebendig|He is badly hurt but still _.
fit|fit|I run every day to keep _.
suit|Anzug|He wears a _ and a tie.
tie|Krawatte|He wears a shirt and a _.
pattern|Muster|I like the _ on your dress.
tight|eng|These jeans are too _.
upset|aufgebracht, bestürzt|She cried. She was very _.
glad|froh|I’m _ that you are here.
pleasure|Vergnügen|It’s a _ to meet you.
shame|Scham, Schande|He looked down in _.
worry|sich Sorgen machen|Don’t _! Everything will be OK.
slippers|Hausschuhe|I wear _ at home.
hoodie|Kapuzenpullover|I wear a grey _.
--
emergency|Notfall|Call 112 in an _.
disappointed|enttäuscht|I was _ because we lost.
confident|selbstbewusst|She is _ and speaks clearly.
bone|Knochen|The dog eats a _.
muscle|Muskel|I have a sore _ in my leg.
trend|Trend|Wide jeans are the new _.
joy|Freude|She jumped for _.
anger|Wut|His face was red with _.
stress|Stress|Exams give me a lot of _.
smoke|rauchen|Don’t _! It’s bad for you.
surgery|Operation|She had _ on her knee.
blind|blind|He is _. He can’t see.
tongue|Zunge|The doctor looked at my _.
hip|Hüfte|Grandma broke her _.
tear|Träne|A _ ran down her cheek.
wound|Wunde|The nurse cleaned the _.
infection|Infektion|I have an ear _.
virus|Virus|Flu is caused by a _.
cure|heilen|The doctors could _ the disease.
operate|operieren|The doctors must _ on him now.
clinic|Klinik|She works at a small _.
pregnancy|Schwangerschaft|A _ lasts nine months.
asleep|am Schlafen|Be quiet! The baby is _.
clothing|Kleidung|You need warm _ in winter.
pocket|Hosentasche|The key is in my _.
loose|locker, weit|I like _ T-shirts.
casual|lässig|I wear _ clothes at the weekend.
fancy|schick|We went to a _ restaurant.
mood|Laune|He is in a bad _ today.
happiness|Glück|Money can’t buy _.
confused|verwirrt|I don’t understand. I’m _.
anxiety|Angst, Sorge|Exams fill him with _.
desperate|verzweifelt|He was _ and asked for help.
satisfied|zufrieden|I got a good mark and I’m _.
grateful|dankbar|I’m _ for your help.
shocked|schockiert|I was _ when I saw the price.
pride|Stolz|She showed her medal with _.
panic|Panik|Stay calm! Don’t _!
suffer|leiden|Many people _ from headaches.
painful|schmerzhaft|The broken leg was very _.
nail [polish]|Nagellack|She has red nail _.
hood|Kapuze|It’s raining. Put up your _.
sensitive|empfindlich|I have very _ skin.
--
fever|Fieber|He is very hot. He has a _.||temperature
breathe|atmen|We need air to _.
comfort|trösten|I _ my sister when she cries.
recover|sich erholen|You need sleep to _.
disabled|behindert|He is _ and uses a wheelchair.
cheek|Wange|She kissed him on the _.
chin|Kinn|His beard covers his _.
lip|Lippe|I bit my lower _.
wrist|Handgelenk|I wear a watch on my _.
thumb|Daumen|A hand has four fingers and a _.
waist|Taille|He wears a belt round his _.
ankle|Knöchel|I can’t walk. I hurt my _.
sweat|schwitzen|You _ when you run.
heal|verheilen|The cut on my hand will _ soon.
surgeon|Chirurg, Chirurgin|The _ operated on his knee.
pill|Tablette|Take one _ after breakfast.
tablet|Tablette, Tablet|I read books on my _.
awake|wach|I can’t sleep. I’m still _.
collar|Kragen|The dog wears a _ with its name.
emotion|Gefühl|Love is a strong _.
anxious|ängstlich, besorgt|I feel _ before a test.
embarrassing|peinlich|I fell off my chair. How _!
guilt|Schuld|His face showed his _.
scream|schreien|I _ when I see a spider.
nerve|Nerv|The _ in my tooth hurts.
liver|Leber|Alcohol is bad for your _.
kidney|Niere|You can live with one _.
pale|blass|You look _. Are you ill?
sore|wund, schmerzend|I have a _ throat.
prescription|Rezept (vom Arzt)|You need a _ for this medicine.
slim|schlank|She is tall and _.
silk|Seide|Her dress is made of _.
bare|nackt, bloß|I walk on the grass in _ feet.
passionate|leidenschaftlich|He is _ about football.
furious|wütend|Dad was _ about the broken window.
--
embarrassed|verlegen|My face was red. I was _.
exhausted|erschöpft|I was _ after the marathon.
lung|Lunge|He has a problem with his left _.
beard|Bart|Santa Claus has a long white _.
depressed|niedergeschlagen|He is always sad. He feels _.
ashamed|beschämt|I lied and now I feel _.
frustrated|frustriert|It doesn’t work! I’m so _.
vaccine|Impfstoff|The _ protects you from flu.
forehead|Stirn|She has hair on her _.
elbow|Ellbogen|My arm hurts at the _.
faint|ohnmächtig werden|I _ when I see blood.
sleeve|Ärmel|My shirt has a hole in the _.
underwear|Unterwäsche|I put on clean _ every day.
necklace|Halskette|She has a gold _ around her neck.
elegant|elegant|She wore an _ black dress.
sadness|Traurigkeit|She felt great _ when he left.
relieved|erleichtert|I was _ that nobody was hurt.
hopeful|zuversichtlich|I’m _ that we will win.
sigh|seufzen|Why do you _? Are you sad?
stressful|stressig|Exam week is always _.
fist|Faust|He hit the table with his _.
scar|Narbe|Harry has a _ on his forehead.
[pain]killer|Schmerzmittel|Take a _killer for your headache.
heel|Ferse, Absatz|My shoe has a high _.
zip|Reißverschluss|The _ of my jacket is broken.||zipper
wool|Wolle|This jumper is made of _.
enthusiastic|begeistert|The fans were very _.
terrified|in Panik|I was _ of the big dog.
envy|beneiden|I _ you! What a great holiday.
--
cough|Husten|Take this medicine for your _.
annoyed|genervt|He is always late. I’m _.
addicted|süchtig|He is _ to computer games.
wheelchair|Rollstuhl|She can’t walk. She uses a _.
deaf|taub|She is _. She can’t hear.
bleed|bluten|Oh no, your nose will _ again.
allergy|Allergie|I have an _ to cats.
symptom|Symptom|A cough is a _ of a cold.
swimsuit|Badeanzug|I wear a _ at the pool.
apron|Schürze|I wear an _ when I cook.
earring|Ohrring|I lost an _.
bracelet|Armband|She wears a _ on her arm.
jewellery|Schmuck|Rings and chains are _.||jewelry
stripe|Streifen|My T-shirt has a red _.
eyebrow|Augenbraue|He raised one _.
moustache|Schnurrbart|My uncle has a black _.
wrinkle|Falte|Grandpa has a _ on his forehead.
bruise|blauer Fleck|I have a big _ on my leg.
rash|Hautausschlag|I have a red _ on my arm.
sneeze|niesen|Cats make me _.
vomit|sich übergeben|I felt sick and had to _.
dizzy|schwindelig|The ride made me _.
stitch|Stich (Naht)|The cut needed only one _.
overweight|übergewichtig|The doctor says I am _.
fashionable|modisch|She always wears _ clothes.
homesick|heimwehkrank|I miss my family. I feel _.
bravery|Tapferkeit|The soldier got a medal for _.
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
price|Preis|The _ is two pounds.
buy|kaufen|We _ milk at the supermarket.
order|bestellen|I’d like to _ a pizza, please.
bill|Rechnung|Can I have the _, please?||check
cereal|Müsli|I have _ with milk for breakfast.
cup|Tasse|I want a _ of tea.
can|Dose|I open a _ of tomatoes.||tin
toast|Toast|I have _ and jam for breakfast.
jam|Marmelade|I put strawberry _ on my toast.
burger|Burger|I eat a _ with chips.
sandwich|Sandwich|I take a cheese _ to school.
lemon|Zitrone|A _ is yellow and sour.
--
recipe|Rezept|I found a _ for apple pie.
bottle|Flasche|I need a _ of water.
sugar|Zucker|Lemonade has a lot of _.
salt|Salz|The soup needs some _.
spoon|Löffel|I eat my yoghurt with a _.
knife|Messer|Cut the bread with a _.
menu|Speisekarte|Can we see the _, please?
waiter|Kellner|The _ brings our food.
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
plate|Teller|Put the meat on your _.
fork|Gabel|I eat with a knife and _.
glass|Glas|I drink a _ of water.
bake|backen|We _ a cake for Mum.
fat|Fett|Butter is almost all _.
wine|Wein|_ is made from grapes.
beer|Bier|In Germany you can buy _ at 16.
alcohol|Alkohol|There is no _ in this drink.
coffee|Kaffee|I drink a cup of black _.
pancake|Pfannkuchen|I’d like a _ with maple syrup.
piece|Stück|Can I have a _ of cake?
course|Gang (beim Essen)|The main _ was fish.
serve|servieren|They _ breakfast until ten.
bar|Bar|We had a drink at the _.
noodle|Nudel|A long _ fell on the floor.
yoghurt|Joghurt|I eat _ with fruit.||yogurt
cream|Sahne|I like strawberries with _.
lemonade|Limonade|I drink cold _ in summer.
[soft] drink|Erfrischungsgetränk|Cola is a _ drink.
--
meal|Mahlzeit|Lunch is my favourite _.
delicious|köstlich|This cake is _. I want more.
fresh|frisch|The bread is _ from the oven.
frozen|tiefgekühlt|The _ peas are in the freezer.
diet|Ernährung|Fruit is part of a healthy _.
mix|mischen|_ the eggs with the flour.
portion|Portion|I want a small _ of rice.
honey|Honig|Bees make _.
beef|Rindfleisch|A burger is made of _.
taste|schmecken|These cookies _ of chocolate.
smell|riechen|Roses _ good.
raw|roh|Sushi is made with _ fish.
tip|Trinkgeld|The waiter was nice. I gave him a _.
reserve|reservieren|I want to _ a table for four.
protein|Eiweiß|Eggs have a lot of _.
chocolate|Schokolade|I love white _.
bacon|Speck|I like eggs and _ for breakfast.
turkey|Truthahn|Americans eat _ at Thanksgiving.
sauce|Soße|Pasta with tomato _ is my favourite.
candy|Süßigkeiten|Children ask for _ at Halloween.||sweets
pie|gefüllter Kuchen|Grandma makes the best apple _.
nut|Nuss|A squirrel eats a _.
corn|Mais|Popcorn is made from _.
pour|gießen|_ the milk into a glass.
bunch|Bund, Strauß|I bought a _ of flowers.
pound|Pfund|A _ is about 450 grams.
tin|Dose|Open the _ of tomatoes.||can
dish|Gericht|My favourite _ is lasagne.
chef|Koch, Köchin|The _ works in a restaurant kitchen.
hunger|Hunger|Many people in the world die of _.
bite|beißen|Does your dog _?
salmon|Lachs|_ is a pink fish.
disgusting|ekelhaft|Yuck! This tastes _.
nutrition|Ernährung|Good _ keeps you healthy.
vitamin|Vitamin|Oranges have a lot of _ C.
--
bitter|bitter|Black coffee is _.
flour|Mehl|Bread is made of _ and water.
pork|Schweinefleisch|Muslims don’t eat _.
lamb|Lammfleisch|We eat _ at Easter.
steak|Steak|I want a big _ with chips.
peach|Pfirsich|A _ is a soft, sweet fruit.
bean|Bohne|A _ is a small vegetable.
spice|Gewürz|Pepper is a _.
salty|salzig|Sea water is _.
rotten|verfault|This egg smells. It’s _.
grill|grillen|We _ sausages in the garden.
stir|umrühren|_ the soup with a spoon.
chop|klein schneiden|_ the onions with a knife.
peel|schälen|_ the potatoes first.
slice|Scheibe|I eat a _ of bread.
jar|Glas (für Marmelade)|There is some jam in the _.
packet|Päckchen|I bought a _ of crisps.
picnic|Picknick|We had a _ in the park.
feast|Festessen|The king gave a great _.
swallow|schlucken|_ the pill with some water.
coconut|Kokosnuss|A _ is brown and hard outside.
roast|Braten-, geröstet|We eat _ beef on Sundays.
herb|Kraut (Gewürz)|Basil is a _.
dough|Teig|Make the _ for the pizza.
straw|Strohhalm|I drink my cola with a _.
tray|Tablett|The waiter carries the cups on a _.
flavour|Geschmack|What _ of ice cream do you want?||flavor
tasty|lecker|This soup is very _.
vegan|vegan|She is _. She eats no eggs or cheese.
appetite|Appetit|I’m ill and have no _.
--
vegetarian|vegetarisch|I don’t eat meat. I am _.
spicy|scharf gewürzt|The curry is hot and _.
boil|kochen (Wasser)|You must _ the eggs for six minutes.
fry|braten|You can _ the fish in oil.
garlic|Knoblauch|_ gives you bad breath.
pumpkin|Kürbis|We cut a face into a _ at Halloween.
allergic|allergisch|I am _ to nuts.
snack|Zwischenmahlzeit|I eat a _ between lunch and dinner.
obesity|Übergewicht|Too much sugar can lead to _.
beverage|Getränk|Tea is a hot _.
grape|Weintraube|A _ is a small green or red fruit.
pineapple|Ananas|A _ is yellow inside.
vinegar|Essig|The British put _ on their chips.
juicy|saftig|The orange is sweet and _.
barbecue|Grillfest|We have a _ in the garden.
thirst|Durst|After the run I had a great _.
chew|kauen|_ your food well.
tuna|Thunfisch|I like _ on my pizza.
seafood|Meeresfrüchte|Crabs are _.
mustard|Senf|I eat my sausage with _.
crust|Kruste|I don’t eat the _ of the bread.
[chewing] gum|Kaugummi|No _ gum in class!
mug|Becher|I drink coffee from a big _.
sip|Schluck|Can I have a _ of your drink?
calorie|Kalorie|There isn’t one _ in water.
--
ingredient|Zutat|Flour is an _ for bread.
mushroom|Pilz|Some of these are poisonous. Don’t eat that _.
lettuce|Kopfsalat|There is _ in my burger.
[takeaway]|Essen zum Mitnehmen|I’m too tired to cook. Let’s get a _.
plum|Pflaume|A _ is a purple fruit.
pea|Erbse|A _ is small, round and green.
cabbage|Kohl|Sauerkraut is made from _.
starve|verhungern|Without food the animals will _.
melon|Melone|A _ is big, round and juicy.
raspberry|Himbeere|A _ is a small pink fruit.
blueberry|Heidelbeere|A _ is small and blue.
spinach|Spinat|Popeye eats _.
broccoli|Brokkoli|_ is a green vegetable.
cauliflower|Blumenkohl|_ is a white vegetable.
celery|Sellerie|I put _ in the soup.
lentil|Linse|A _ is a tiny brown bean.
stew|Eintopf|Irish _ is made with lamb.
gravy|Bratensoße|I like roast beef with _.
ketchup|Ketchup|I want _ on my chips.
muffin|Muffin|I had a chocolate _.
lollipop|Lutscher|The child licks a red _.
smoothie|Smoothie|I made a banana _.
# Stadt und Verkehr
church|Kirche|The _ has a tall tower.
castle|Burg|The king lived in a _.
museum|Museum|You can see old things in a _.
market|Markt|We buy fresh fruit at the _.
hospital|Krankenhaus|The doctor works in a _.
[train] station|Bahnhof|There are ten platforms at the _ station.
bridge|Brücke|Walk over the _ to the other side.
corner|Ecke|The shop is on the _ of the street.
road|Straße, Fahrbahn|Look left and right. Then cross the _.||street
[bus] stop|Bushaltestelle|We wait at the _ stop.
[traffic] light|Ampel|The _ light is red. Stop!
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
town|kleine Stadt|We live in a small _.
city|Großstadt|London is a very big _.
street|Straße im Ort|My friend lives in the same _.||road
shop|Geschäft|You can buy bread in this _.||store
park|Park|We play football in the _.
bus|Bus|I go to school by _.|bus
car|Auto|Dad drives a red _.|car
bike|Fahrrad|I ride my _ to school.|bike|bicycle
village|Dorf|Only 200 people live in our _.
--
bakery|Bäckerei|The bread from this _ is great.||baker's, bakers
[swimming] pool|Schwimmbad|We swim in the _ pool.
crossing|Kreuzung|Stop at the _.||crossroads, intersection
pavement|Gehweg|Walk on the _, not on the road.||sidewalk
bench|Bank zum Sitzen|We sit on a _ in the park.
tram|Straßenbahn|The _ runs through the city.
motorbike|Motorrad|She wears a helmet on her _.||motorcycle
underground|U-Bahn|In London we take the _.||tube, subway
ferry|Fähre|The _ takes cars to the island.
taxi|Taxi|We take a _ to the airport.||cab
tower|Turm|We climb up the high _.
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
traffic|Verkehr|There is a lot of _ on the road.
[cycle] lane|Radweg|I ride my bike on the _ lane.
helicopter|Hubschrauber|A _ can land on a roof.
crowded|überfüllt|The bus is _. I can’t sit down.
[public] transport|öffentliche Verkehrsmittel|Buses are _ transport.
[air]craft|Luftfahrzeug|This _craft can carry 300 people.
supermarket|Supermarkt|We buy our food at the _.
zoo|Zoo|We saw lions at the _.
scooter|Roller|She goes to school on her _.
--
roundabout|Kreisverkehr|Cars drive in a circle at a _.
[driving] licence|Führerschein|You need a _ licence to drive a car.
area|Gegend|There are no shops in this _.
direction|Richtung|You are going in the wrong _.
speed|Geschwindigkeit|The _ limit is 30.
fine|Geldstrafe|I paid a _ because I was too fast.
crowd|Menschenmenge|There was a big _ at the concert.
port|Hafen (für Schiffe)|Hamburg has a big _.
van|Lieferwagen|The parcels are in a white _.
crew|Besatzung|The _ of the ship was very friendly.
[seat] belt|Sicherheitsgurt|Always wear your _ belt in the car.
route|Strecke|This is the shortest _ to the beach.
transport|Verkehrsmittel, Beförderung|Buses are public _.
[track]|Gleis|The train is on _ three.
block|Häuserblock|Walk one _ and turn right.
location|Ort, Lage|The hotel is in a great _.
construction|Bau|The _ of the bridge took two years.
[fire] brigade|Feuerwehr|It’s burning! Call the _ brigade!
[road] sign|Verkehrsschild|The _ sign says “Stop”.
[gas] station|Tankstelle (USA)|The car is empty. Where is a _ station?
truck|Lastwagen (USA)|The _ carries heavy boxes.||lorry
path|Weg, Pfad|Walk along the _ through the woods.
fire [station]|Feuerwache|The red trucks are at the fire _.
[department] store|Kaufhaus|You can buy everything in a _ store.
[shopping] centre|Einkaufszentrum|There are 100 shops in the _ centre.
restaurant|Restaurant|We eat in an Italian _.
district|Bezirk|This is the richest _ of the city.
--
[traffic] jam|Stau|We were late because of a _ jam.
fuel|Kraftstoff|The car needs _.
vehicle|Fahrzeug|A truck is a big _.
platform|Bahnsteig|The train leaves from _ six.
accident|Unfall|There was an _ on the motorway.
distance|Entfernung|The _ to London is 50 miles.
urban|städtisch|Trams are typical of _ areas.
facilities|Einrichtungen|The town has great sports _.
exchange|austauschen, umtauschen|You can _ the shirt at the shop.
mayor|Bürgermeister, Bürgermeisterin|The _ opened the new library.
avenue|Allee|Trees grow along the _.
downtown|Innenstadt|The big shops are in _ Chicago.
railway|Eisenbahn|The _ goes through the tunnel.||railroad
rail|Schiene|The train came off the _.
motor|Motor|The _ of the boat is broken.
pilot|Pilot, Pilotin|The _ flies the plane.
nearby|in der Nähe|Is there a supermarket _?
wing|Flügel, Tragfläche|I sit next to the _ of the plane.
lane|Fahrspur|Stay in the left _.
resident|Bewohner, Bewohnerin|Every _ got a letter from the city.
noise|Lärm|I can’t sleep because of the _.
architecture|Architektur|I like the modern _ of this city.
--
sight|Sehenswürdigkeit|Big Ben is a famous _.
factory|Fabrik|This _ makes cars.
infrastructure|Infrastruktur|Good roads are part of the _.
crash|Zusammenstoß|Two people were hurt in the car _.
rural|ländlich|There are few buses in _ areas.
[rush] hour|Hauptverkehrszeit|Trains are full in the _ hour.
pub|Kneipe|They drink beer in a _.
tunnel|Tunnel|The train goes through a _.
helmet|Helm|Wear a _ when you ride your bike.
brake|bremsen|_! There’s a child on the road!
cancel|absagen, streichen|They had to _ the flight.
fare|Fahrpreis|The bus _ is two pounds.
rob|ausrauben|They wanted to _ a bank.
robbery|Raubüberfall|The bank _ was in the news.
alarm|Alarm|The fire _ is very loud.
subway|U-Bahn (USA)|In New York you take the _.||underground
toll|Maut|You pay a _ to use this bridge.
embassy|Botschaft|I lost my passport. I went to the _.
cemetery|Friedhof|My grandpa’s grave is in the _.
--
suburb|Vorort|We live in a _ outside the city.
countryside|ländliche Gegend|There are many farms in the _.
inhabitant|Einwohner, Einwohnerin|Every _ of the village knows her.
skyscraper|Wolkenkratzer|A _ has over 40 floors.
pedestrian|Fußgänger, Fußgängerin|A _ walks on the pavement.
lorry|Lastwagen|The _ carries wood.||truck
motorway|Autobahn|Cars drive very fast on the _.||highway, freeway
commute|pendeln|Many people _ to work by train.
cathedral|Dom|The _ is bigger than the church.
petrol|Benzin|The car needs _.||gas, gasoline
slum|Elendsviertel|Many poor people live in this _.
[zebra] crossing|Zebrastreifen|Cross the road at the _ crossing.
aquarium|Aquarium|We saw sharks at the _.
monument|Denkmal|This _ remembers the dead soldiers.
landmark|Wahrzeichen|Big Ben is a famous _.
trolley|Einkaufswagen|I push the _ through the supermarket.
escalator|Rolltreppe|Take the _ to the first floor.
# Reisen
beach|Strand|We build sandcastles on the _.
airport|Flughafen|The plane lands at the _.
flight|Flug|Our _ to Rome takes two hours.
map|Landkarte|Find the town on the _.
holiday|Urlaub|We are on _ in Italy.||vacation
trip|Ausflug|We go on a _ to the zoo.
hotel|Hotel|We sleep in a _ near the beach.
country|Land|France is a _ in Europe.
world|Welt|There are seven billion people in the _.
visit|besuchen|We _ my aunt in Hamburg.
travel|reisen|I want to _ around the world.
stay|bleiben|We _ in London for a week.
photo|Foto|I take a _ of the castle.||picture
camera|Kamera|I take photos with my _.
--
tent|Zelt|We sleep in a _ at the campsite.
suitcase|Koffer|I put my clothes in my _.
passport|Reisepass|Show me your _ at the airport.
journey|Reise|The train _ takes three hours.
ticket|Fahrkarte|You need a _ for the train.
postcard|Postkarte|I write a _ to Grandma.
[sleeping] bag|Schlafsack|I sleep in a _ bag in my tent.
[youth] hostel|Jugendherberge|Our class stays at a _ hostel.
pack|packen|I must _ my suitcase tonight.
arrive|ankommen|We _ at the hotel at six.
leave|abfahren|Trains _ from platform three.
border|Grenze|We cross the _ to Poland.
abroad|im Ausland|She lives _, in Canada.
guide|Reiseführer, Reiseführerin|Our _ shows us the old town.
foreign|ausländisch|Spanish is a _ language for me.
language|Sprache|English is a world _.
--
towel|Handtuch|I dry my hair with a _.
toothbrush|Zahnbürste|I clean my teeth with a _.
soap|Seife|Wash your hands with _.
sunglasses|Sonnenbrille|I wear _ in the sun.
umbrella|Regenschirm|It’s raining. Take your _.
torch|Taschenlampe|It’s dark. Where is my _?||flashlight
luggage|Gepäck|Our _ is in the car.||baggage
tourist|Tourist, Touristin|The _ takes photos of Big Ben.
book|buchen|You can _ the hotel online.
[board]|an Bord gehen|You can _ the plane at gate four.
double [room]|Doppelzimmer|We booked a double _ with a big bed.
[check] in|einchecken|We must _ in two hours before the flight.
tour|Rundgang, Rundfahrt|We took a boat _ on the Thames.
opening [hours]|Öffnungszeiten|The opening _ are nine to five.
[life] jacket|Schwimmweste|Wear a _ jacket on the boat.
[first]-aid kit|Verbandkasten|The plasters are in the _-aid kit.
[lost] property|Fundbüro|Ask for your bag at _ property.
[travel] insurance|Reiseversicherung|You should buy _ insurance for your trip.
--
campsite|Campingplatz|We put up our tent on the _.
sightseeing|Besichtigung|We go _ in London.
arrival|Ankunft|We called Mum after our _.
delay|Verspätung|The train has a _ of 20 minutes.
passenger|Fahrgast|Every _ needs a ticket.
adventure|Abenteuer|The trip was an exciting _.
culture|Kultur|I want to learn about their _.
native|einheimisch|Kangaroos are _ to Australia.
discover|entdecken|We want to _ new places.
recommend|empfehlen|Can you _ a good hotel?
view|Aussicht|From the tower you have a great _.
[travel] agency|Reisebüro|You can book a trip at a _ agency.
[return] ticket|Hin- und Rückfahrkarte|A _ ticket takes you there and back.
memory|Erinnerung|The trip is a happy _.
resort|Ferienort|We stayed at a holiday _.
trail|Wanderweg|Follow the _ up the mountain.
[hand] luggage|Handgepäck|You can take one _ bag on the plane.
shell|Muschel|I found a pretty _ on the beach.
tourism|Tourismus|Many people in Spain live from _.
deck|Deck|We sat on the _ of the ship.
--
hairbrush|Haarbürste|I need my _ for my long hair.
destination|Reiseziel|Our holiday _ is Greece.
accommodation|Unterkunft|We need _ for two nights.
departure|Abfahrt|The _ is at nine from platform two.
customs|Zoll|They checked our bags at _.
currency|Währung|The euro is the _ in Germany.
explore|erkunden|We want to _ the old town.
cruise|Kreuzfahrt|We went on a _ around Italy.
hike|Wanderung|We went on a long _ in the hills.
reservation|Reservierung|I have a _ for two nights.
visa|Visum|You need a _ for this country.
lobby|Eingangshalle|Wait for me in the hotel _.
admission|Eintritt|_ to the museum is free.
compass|Kompass|A _ shows you where north is.
canyon|Schlucht|The Grand _ is in Arizona.
expedition|Expedition|They went on an _ to the North Pole.
aisle|Gang (im Flugzeug)|I want a seat on the _.
bikini|Bikini|She wears a _ at the beach.
sailor|Seemann|The _ works on a big ship.
nationality|Staatsangehörigkeit|What is your _? I’m French.
visitor|Besucher, Besucherin|Every _ gets a map of the zoo.
[guided] tour|Führung|We took a _ tour of the castle.
cabin|Hütte, Kabine|We slept in a _ in the woods.
--
hiking|Wandern|We go _ in the mountains.
backpack|Rucksack|I carry my things in a _.
souvenir|Andenken|I bought a _ in London.
sunburn|Sonnenbrand|I have a _ on my back.
seaside|Küste, Meer|We spent a day at the _.
hostel|Herberge|We slept in a cheap _.
brochure|Broschüre|The hotel has a nice _.
leaflet|Faltblatt|Take a _ about the museum.
binoculars|Fernglas|I watch birds with my _.
safari|Safari|We saw lions on a _ in Kenya.
[sun]cream|Sonnencreme|Put _cream on your nose.
swimming [trunks]|Badehose|He wears swimming _ at the pool.
lighthouse|Leuchtturm|The _ shows ships the way.
canoe|Kanu|We went down the river in a _.
foreigner|Ausländer, Ausländerin|A _ asked me the way.
scenery|Landschaft (Aussicht)|I love the wild _ of Ireland.
jet [lag]|Jetlag|After the long flight I had jet _.
hitchhike|trampen|It can be dangerous to _.
unpack|auspacken|We _ our bags at the hotel.
wander|umherstreifen|We _ through the old streets.
climber|Kletterer, Kletterin|The _ reached the top of the mountain.
campfire|Lagerfeuer|We sit around the _ and sing.
traveller|Reisender, Reisende|The _ carried a heavy bag.||traveler
[fun]fair|Jahrmarkt|We ate candy at the _fair.
stopover|Zwischenstopp|We had a _ in Dubai.
# Länder und Menschen
England|England|London is in _.
Germany|Deutschland|Berlin is the capital of _.
flag|Flagge|The British _ is red, white and blue.
king|König|The _ lives in a palace.
queen|Königin|The _ wears a crown.
English|Englisch|People in London speak _.
German|Deutsch|People in Berlin speak _.
home|Zuhause|I want to go _ now.
north|Norden|Scotland is in the _ of Britain.
south|Süden|Italy is in the _ of Europe.
east|Osten|The sun rises in the _.
west|Westen|The sun goes down in the _.
crown|Krone|The queen has a gold _ on her head.
prince|Prinz|The son of a king is a _.
--
Scotland|Schottland|Loch Ness is a lake in _.
Wales|Wales|Cardiff is the capital of _.
Ireland|Irland|Dublin is the capital of _.
America|Amerika|New York is a city in _.
Australia|Australien|Kangaroos live in _.
Canada|Kanada|Toronto is a big city in _.
British|britisch|The pound is _ money.
capital|Hauptstadt|Paris is the _ of France.
population|Bevölkerung|The _ of London is nine million.
tradition|Tradition|Tea at five is a British _.
state|Bundesstaat|Texas is a big _ in the USA.
nation|Nation|The whole _ watched the final.
region|Region|Wales is a _ with many mountains.
[United] Kingdom|Vereinigtes Königreich|Scotland is part of the _ Kingdom.
princess|Prinzessin|The daughter of a king is a _.
--
palace|Palast|The king lives in a big _.
custom|Brauch|Shaking hands is an old _.
mainland|Festland|The ferry goes from the island to the _.
Europe|Europa|France is a country in _.
France|Frankreich|Paris is in _.
Russia|Russland|Moscow is in _.
China|China|Beijing is in _.
India|Indien|Delhi is in _.
[United] States|Vereinigte Staaten|Texas is in the _ States.
American|amerikanisch|Baseball is an _ sport.
French|französisch|_ bread is long and thin.
Russian|russisch|Moscow is a _ city.
Chinese|chinesisch|The panda is a _ animal.
European|europäisch|Spain is a _ country.
[mother] tongue|Muttersprache|My _ tongue is German.
[official] language|Amtssprache|English is an _ language in India.
county|Grafschaft|Kent is a _ in England.
[European] Union|Europäische Union|France is in the _ Union.
--
majority|Mehrheit|The _ of the class said yes.
Great [Britain]|Großbritannien|London is the capital of Great _.
Africa|Afrika|Kenya is a country in _.
Asia|Asien|China is a country in _.
Italy|Italien|Rome is in _.
Japan|Japan|Tokyo is in _.
Mexico|Mexiko|Tacos come from _.
South [Africa]|Südafrika|Cape Town is in South _.
Australian|australisch|The koala is an _ animal.
Canadian|kanadisch|The _ flag has a red leaf on it.
Scottish|schottisch|The kilt is a _ skirt for men.
Spanish|spanisch|Paella is a _ dish.
Italian|italienisch|Pizza is an _ dish.
Japanese|japanisch|Sushi is a _ dish.
Indian|indisch|Curry is an _ dish.
African|afrikanisch|The lion is an _ animal.
[Royal] Family|Königsfamilie|The _ Family lives in the palace.
royal|königlich|The _ wedding was on TV.
kingdom|Königreich|The king rules his _.
[national] anthem|Nationalhymne|They sing the _ anthem before the match.
--
immigration|Einwanderung|America has a long history of _.
origin|Herkunft|What is the _ of this word?
minority|Minderheit|A _ is a small group in a country.
settle|sich niederlassen|Many farmers wanted to _ in the West.
empire|Weltreich|The British _ was very large.
territory|Gebiet|This _ belongs to Canada.
independence|Unabhängigkeit|India won its _ in 1947.
Spain|Spanien|Madrid is in _.
Greece|Griechenland|Athens is in _.
Poland|Polen|Warsaw is in _.
Switzerland|die Schweiz|Zurich is in _.
Brazil|Brasilien|Rio is in _.
Egypt|Ägypten|The pyramids are in _.
Nigeria|Nigeria|Lagos is a big city in _.
New [Zealand]|Neuseeland|The Maori live in New _.
Irish|irisch|St Patrick’s Day is an _ holiday.
Welsh|walisisch|The _ flag has a red dragon on it.
Turkish|türkisch|Döner is a _ dish.
Polish|polnisch|Warsaw is a _ city.
province|Provinz|Ontario is a _ in Canada.
Commonwealth|Commonwealth|Canada is a member of the _.
parade|Umzug|There’s a _ on St Patrick’s Day.
--
immigrant|Einwanderer, Einwanderin|An _ comes to live in a new country.
diverse|vielfältig|New York is a very _ city.
settler|Siedler, Siedlerin|The first _ built a wooden house.
indigenous|einheimisch, indigen|The Maori are _ people.
colony|Kolonie|India was a British _.
continent|Kontinent|Africa is a _, not a country.
multicultural|multikulturell|London is a _ city.
heritage|Erbe|Old castles are part of our _.
Austria|Österreich|Vienna is in _.
bilingual|zweisprachig|She speaks German and Turkish. She is _.
tribe|Stamm|The Sioux are a Native American _.
migrant|Migrant, Migrantin|A _ moves to another country.
emigrate|auswandern|They want to _ to Canada.
pioneer|Pionier, Pionierin|The _ went west in a wagon.
outback|australisches Hinterland|Few people live in the _.
throne|Thron|The king sits on his _.
patriotic|patriotisch|He has a flag. He is very _.
peninsula|Halbinsel|Italy is a _.
equator|Äquator|It’s always hot at the _.
kilt|Schottenrock|The Scottish man wears a _.
bagpipes|Dudelsack|The Scottish man plays the _.
carnival|Karneval|There is a big _ in Rio.
apartheid|Apartheid|_ in South Africa ended in 1994.
overpopulation|Überbevölkerung|Too many people: _ is a problem.
# Geschichte und Politik
sword|Schwert|The knight fights with a _.
knight|Ritter|The _ rides a white horse.
ghost|Geist|I saw a _ in the old castle.
legend|Sage|The _ of Robin Hood is very old.
hero|Held|Robin Hood is a _.
win|gewinnen|We want to _ the match.
president|Präsident, Präsidentin|The _ lives in the White House.
treasure|Schatz|The pirates hid their _ on an island.
--
soldier|Soldat, Soldatin|A _ fights in the army.
army|Armee|The Roman _ came to Britain.
battle|Schlacht|Many men died in the _.
enemy|Feind|The _ attacked at night.
attack|angreifen|Sharks don’t often _ people.
kill|töten|Hunters _ wild animals.
die|sterben|Plants _ without water.
prison|Gefängnis|The thief is in _.||jail
police|Polizei|Call the _! Someone broke in.
ancient|sehr alt, antik|The pyramids are _.
witch|Hexe|The _ flies on a broom.
wizard|Zauberer|Merlin was a great _.
pirate|Pirat, Piratin|The _ looks for gold.
--
steal|stehlen|Don’t _ other people’s things.
thief|Dieb, Diebin|The _ took my bag.
slave|Sklave, Sklavin|A _ had to work without pay.
servant|Diener, Dienerin|The _ brought the king his food.
invent|erfinden|Who did _ the telephone?
invention|Erfindung|The wheel is an important _.
evidence|Beweise|The police need more _.
found|gründen|They want to _ a new party.
trade|Handel|There is a lot of _ with China.
gun|Schusswaffe|The policeman has a _.
[civil] war|Bürgerkrieg|The American _ war ended in 1865.
[World] War|Weltkrieg|The Second _ War ended in 1945.
[Cold] War|Kalter Krieg|Berlin was divided in the _ War.
[political] party|politische Partei|She is a member of a _ party.
political|politisch|We had a _ discussion.
[general] election|Parlamentswahl|The next _ election is in May.
Congress|US-Parlament|The American parliament is called _.
[human] rights|Menschenrechte|Freedom is one of our _ rights.
justice|Gerechtigkeit|We want _ for the victims.
[death] penalty|Todesstrafe|Some US states have the _ penalty.
--
politics|Politik|I am interested in _.
judge|Richter, Richterin|The _ sent him to prison.
[civil] rights|Bürgerrechte|Dr King fought for _ rights.
minister|Minister, Ministerin|The _ is a member of the government.
[prime] minister|Premierminister, Premierministerin|The _ minister lives in Downing Street.
murder|Mord|The police found out about the _.
criminal|Straftäter, Straftäterin|The _ is in prison.
leader|Anführer, Anführerin|Our _ tells us what to do.
[trade] union|Gewerkschaft|The _ union fights for better pay.
historical|geschichtlich|I like _ films about knights.
magic|Zauberei|Harry Potter can do _.
giant|Riese|The _ is ten metres tall.
spirit|Geist (Seele)|The _ of the dead king walks at night.
escape|entkommen|They want to _ from prison.
arrest|verhaften|The police want to _ the thief.
bomb|Bombe|A _ destroyed the bridge.
navy|Marine|She works on a ship in the _.
troops|Truppen|The president sent _ to the border.
threat|Bedrohung|Climate change is a _ to us all.
resistance|Widerstand|There was _ against Hitler.
republic|Republik|The USA is a _.
senator|Senator, Senatorin|She is a _ from Texas.
governor|Gouverneur, Gouverneurin|He is the _ of California.
representative|Vertreter, Vertreterin|He is the _ of our class.
trial|Gerichtsverhandlung|The _ of the murderer begins today.
witness|Zeuge, Zeugin|I saw the accident. I am a _.
proof|Beweis|You have no _ that it was me.
speech|Rede|The president gave a _.
reform|Reform|The country needs a school _.
industrial|industriell|Manchester was an _ city.
crisis|Krise|The country is in a deep _.
--
democracy|Demokratie|In a _ people can vote.
parliament|Parlament|The British _ meets in London.
duty|Pflicht|It is your _ to help.
revolution|Revolution|The French _ began in 1789.
protest|protestieren|People _ against the new law.
constitution|Verfassung|The American _ is very old.
conflict|Konflikt|They want to solve the _.
weapon|Waffe|A gun is a dangerous _.
victim|Opfer|The police helped the _.
innocent|unschuldig|He didn’t do it. He is _.
guilty|schuldig|He did it. He is _.
strike|Streik|The bus drivers are on _.
wealth|Reichtum|He has great _ and five houses.
historic|historisch|This is a _ building from 1600.
Roman|römisch|Caesar was a _ leader.
emperor|Kaiser|Nero was a Roman _.
noble|adlig, edel|The knight came from a _ family.
monster|Monster|There is a _ under my bed!
prisoner|Gefangener, Gefangene|The _ wants to escape.
capture|gefangen nehmen|They want to _ the enemy.
bullet|Kugel (Waffe)|The _ hit him in the leg.
explosion|Explosion|We heard a loud _.
shield|Schild (Waffe)|The knight carries a sword and a _.
invasion|Invasion|The Viking _ began in 793.
defend|verteidigen|The soldiers _ the castle.
defence|Verteidigung|The wall was a good _.||defense
veteran|Veteran, Veteranin|He is a _ of the Vietnam War.
terrorist|Terrorist, Terroristin|A _ put a bomb in the station.
terrorism|Terrorismus|We must fight _.
liberty|Freiheit|The Statue of _ is in New York.
jury|Geschworene|The _ said he was guilty.
suspect|Verdächtiger, Verdächtige|The police asked the _ questions.
detective|Detektiv, Detektivin|Sherlock Holmes is a _.
investigate|ermitteln|The police _ the murder.
clue|Hinweis, Spur|The detective found a _.
corruption|Korruption|The politician took money. That’s _.
scandal|Skandal|The _ was in all the papers.
petition|Unterschriftensammlung|Please sign our _ for a new park.
treaty|Staatsvertrag|The two countries signed a peace _.
--
politician|Politiker, Politikerin|The _ gave a speech.
court|Gericht|The judge works in a _.
power|Macht|The king had a lot of _.
slavery|Sklaverei|Lincoln wanted to end _.
demonstration|Demonstration|Thousands came to the _.
campaign|Kampagne|They started a _ against smoking.
punishment|Strafe|The _ was two years in prison.
elect|wählen (in ein Amt)|We _ a new president every four years.
economy|Wirtschaft|The _ is growing. There are more jobs.
Viking|Wikinger|The _ came to England by ship.
reign|Herrschaft|Queen Victoria’s _ was very long.
peasant|Bauer (früher)|A _ worked for his lord.
lord|Lord, Herr|The _ owned the land and the castle.
monk|Mönch|The _ lived in a monastery.
myth|Mythos|It’s only a _. It isn’t true.
explode|explodieren|The bomb can _ at any time.
arrow|Pfeil|Robin Hood shot an _.
armour|Rüstung|The knight wears heavy _.||armor
invade|einmarschieren in|The Romans wanted to _ Britain.
conquer|erobern|Napoleon wanted to _ Russia.
surrender|sich ergeben|We will fight and never _!
general|General|The _ gives orders to the army.
officer|Offizier, Beamter|The _ gives the soldiers an order.
survivor|Überlebender, Überlebende|There was only one _ of the crash.
riot|Krawall|There was a _ in the streets.
rebel|Rebell, Rebellin|The _ fought against the king.
dictator|Diktator, Diktatorin|Hitler was a _.
dictatorship|Diktatur|In a _ people are not free.
monarchy|Monarchie|A country with a king is a _.
voter|Wähler, Wählerin|Every _ gets one paper.
accuse|anklagen|They _ him of murder.
release|freilassen|They will _ him from prison today.
burglary|Einbruch|There was a _ in our street.
kidnap|entführen|They wanted to _ the rich man’s son.
hostage|Geisel|The robber took a _ in the bank.
smuggle|schmuggeln|They _ drugs across the border.
boycott|Boykott|The bus _ in Montgomery began in 1955.
movement|Bewegung|Dr King led the civil rights _.
negotiate|verhandeln|They _ about the price.
ally|Verbündeter, Verbündete|The USA was an _ of Britain.
colonial|kolonial|India has a long _ history.
explorer|Entdecker, Entdeckerin|Captain Cook was a famous _.
descendant|Nachfahre, Nachfahrin|He is a _ of the king.
# Technik und Wissenschaft
robot|Roboter|The _ can walk and talk.
number|Zahl|Seven is my lucky _.
colour|Farbe|Blue is a _.||color
paper|Papier|I write on a piece of _.
gold|Gold|The ring is made of _.
rocket|Rakete|The _ flies to the moon.
moon|Mond|The _ shines at night.
star|Stern|I can see a bright _ in the sky.
--
machine|Maschine|This _ makes coffee.
metal|Metall|A key is made of _.
wood|Holz|This table is made of _.
plastic|Plastik|The bottle is made of _.
stone|Stein|The wall is made of _.
technology|Technik|Modern _ makes life easier.
space|Weltall|The astronaut flies into _.
earth|Erde|The _ goes around the sun.
oil|Öl|I put _ on my bike chain.
size|Größe|What _ are your shoes?
scientist|Wissenschaftler, Wissenschaftlerin|The _ works in a lab.
divide|teilen, dividieren|_ the cake into six pieces.
--
engine|Motor|The car has a strong _.
tool|Werkzeug|A hammer is a useful _.
wheel|Rad|A car has four of them, a unicycle one _.
button|Knopf|Press the red _.
switch|Schalter|The light _ is next to the door.
gas|Gas|Air is a _.
weight|Gewicht|What is the _ of this parcel?
height|Höhe|What is the _ of the tower?
length|Länge|Measure the _ of the table.
measure|messen|We _ the room in metres.
count|zählen|The baby can _ to ten.
calculator|Taschenrechner|You can use a _ in maths.
multiply|multiplizieren|_ three by four and you get twelve.
metre|Meter|My brother is one _ tall.||meter
kilometre|Kilometer|I walk one _ to school.||kilometer
kilo|Kilo|I bought a _ of apples.
gram|Gramm|One _ is very light.
litre|Liter|I drink a _ of water every day.||liter
astronaut|Astronaut, Astronautin|The _ walked on the moon.
magnet|Magnet|A _ sticks to the fridge.
--
glue|Klebstoff|I need _ to repair the cup.
leather|Leder|My shoes are made of _.
cotton|Baumwolle|My T-shirt is made of _.
width|Breite|Measure the _ of the window.
development|Entwicklung|This is an interesting _.
product|Produkt|This _ sells very well.
[power] station|Kraftwerk|The _ station makes electricity.
risk|Risiko|Smoking is a big _ for your health.
cause|Ursache|What was the _ of the fire?
effect|Wirkung|The medicine had no _.
increase|zunehmen|Prices _ every year.
theory|Theorie|Einstein’s _ is very famous.
prove|beweisen|Can you _ that you were at home?
add|hinzufügen, addieren|_ some salt to the soup.
average|Durchschnitt|The _ of two and four is three.
[per] cent|Prozent|Ten _ cent of a hundred is ten.
amount|Menge, Betrag|A large _ of food was left.
[square] metre|Quadratmeter|My room has twelve _ metres.
scale|Maßstab|Look at the _ of the map.
engineering|Ingenieurwesen|She studied _ and builds bridges.
technical|technisch|The train stopped because of a _ problem.
electric|elektrisch|This is an _ car.
digital|digital|I have a _ camera.
saw|Säge|Cut the wood with a _.
force|Kraft|The _ of the wind broke the tree.
steel|Stahl|The bridge is made of _.
cell|Zelle|You can see a _ under a microscope.
design|entwerfen|Architects _ houses.
control|kontrollieren, steuern|You _ the robot with an app.
code|Code|You need a secret _ to open the door.
--
develop|entwickeln|They want to _ a new medicine.
progress|Fortschritt|You are making good _.
produce|herstellen|They _ cars in this factory.
chemical|Chemikalie|This _ is dangerous for fish.
nuclear|Kern-, atomar|They closed the _ power station.
[solar] panel|Solarmodul|We have a _ panel on our roof.
advantage|Vorteil|One _ of the bike is that it’s cheap.
solution|Lösung|We found a _ to the problem.
method|Methode|This is a new teaching _.
scientific|wissenschaftlich|There is no _ proof for that.
sum|Summe|The _ of two and three is five.
chart|Diagramm|The _ shows how many people smoke.
statistics|Statistik|The _ show that people live longer.
mile|Meile|A _ is about 1.6 kilometres.
inch|Zoll|An _ is about 2.5 centimetres.
ton|Tonne|The car weighs a _.
electronic|elektronisch|A tablet is an _ device.
automatic|automatisch|The _ door opens by itself.
mechanical|mechanisch|This old watch is _.
chain|Kette|The bike _ is broken.
pump|Pumpe|My tyre is flat. I need a _.
hole|Loch|There is a _ in my sock.
satellite|Satellit|The _ goes round the earth.
[space]ship|Raumschiff|The astronauts live in a _ship.
universe|Universum|There are billions of stars in the _.
galaxy|Galaxie|The Milky Way is our _.
alien|Außerirdischer|An _ came from another planet.
motion|Bewegung (Physik)|The train is in _.
steam|Dampf|_ comes from the hot water.
electrical|elektrisch, Elektro-|There is an _ problem in the house.
diamond|Diamant|There is a big _ in the ring.
gene|Gen|This _ gives you blue eyes.
genetic|genetisch|It’s a _ disease. My dad has it too.
[carbon] dioxide|Kohlendioxid|Cars produce _ dioxide.
acid|Säure|Lemon juice is an _.
innovation|Neuerung|The smartphone was a great _.
designer|Designer, Designerin|The _ drew a new dress.
[remote] control|Fernbedienung|Where is the _ control for the TV?
evolution|Evolution|Darwin wrote about _.
--
laboratory|Labor|They test the water in the _.||lab
discovery|Entdeckung|The _ of America was in 1492.
process|Vorgang|Recycling is a long _.
material|Material|Wool is a warm _.
liquid|Flüssigkeit|Water is a _.
disadvantage|Nachteil|The high price is a _.
decrease|abnehmen|We hope that the numbers _ soon.
invisible|unsichtbar|Air is _. You can’t see it.
observe|beobachten|We _ the stars at night.
analyse|analysieren|We _ the water in the lab.||analyze
calculate|berechnen|_ the area of the room.
graph|Grafik, Kurve|The line in the _ goes up.
technician|Techniker, Technikerin|A _ repaired our computer.
screw|Schraube|Turn the _ to the right.
[screw]driver|Schraubenzieher|Can I use your _driver to fix this?
drill|Bohrer|Make a hole in the wall with a _.
pipe|Rohr|Water comes out of the broken _.
tyre|Reifen|My bike has a flat _.||tire
lens|Linse (Kamera)|The camera has a good _.
microscope|Mikroskop|You can see cells with a _.
telescope|Fernrohr|I look at the moon with a _.
orbit|Umlaufbahn|The satellite is in _ around the earth.
gravity|Schwerkraft|Things fall down because of _.
Mars|Mars|_ is the red planet.
surface|Oberfläche|The _ of the moon is grey.
copper|Kupfer|The wire is made of _.
clone|klonen|Scientists can _ sheep.
bacteria|Bakterien|Wash your hands to kill _.
oxygen|Sauerstoff|We need _ to breathe.
inventor|Erfinder, Erfinderin|Edison was a famous _.
construct|bauen, errichten|They _ bridges.
assemble|zusammenbauen|You must _ the shelf yourself.
install|installieren|_ the program on your computer.
function|Funktion|What is the _ of this button?
system|System|The school has a new computer _.
structure|Aufbau, Struktur|The _ of the brain is complex.
element|Element|Gold is a chemical _.
fossil|Fossil|We found a _ of a dinosaur.
drone|Drohne|The _ takes photos from the air.
sensor|Sensor|The door has a _. It opens by itself.
program|programmieren|I can _ a small robot.
coding|Programmieren|We learn _ at school.
# Medien
news|Nachrichten|Dad watches the _ on TV at eight.
phone|Handy|I call my mum with my _.||mobile, telephone
film|Film|We watch a _ at the cinema.||movie
song|Lied|I sing my favourite _.
story|Geschichte|Dad reads me a _ in bed.
call|anrufen|Please _ me tonight.||phone, ring
look|schauen|_ at this photo!
video|Video|We watch a funny _ online.
--
newspaper|Zeitung|Grandpa reads the _ every day.
magazine|Zeitschrift|I read a _ about horses.
screen|Bildschirm|My phone has a small _.
password|Passwort|Don’t tell anyone your _.
message|Nachricht|Send me a _ when you are home.
dictionary|Wörterbuch|Look up the word in a _.
download|herunterladen|You can _ the app for free.
computer|Computer|I play games on my _.
picture|Bild|There is a _ of a dog in the book.
letter|Brief|I write a _ to my friend.
listen|zuhören|Please _ to your teacher.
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
keyboard|Tastatur|I type words on the _.
poster|Plakat|There is a film _ on my wall.
cartoon|Zeichentrickfilm|Tom and Jerry is a _.
stamp|Briefmarke|Put a _ on the letter.
envelope|Briefumschlag|Put the letter in an _.
parcel|Paket|The postman brought a big _.||package
emoji|Emoji|She sent me a _ with a heart.
--
printer|Drucker|The _ has no paper.
data|Daten|The app collects our _.
article|Artikel|I read an _ in the newspaper.
internet|Internet|I look for facts on the _.
post|etwas posten|Think before you _ a photo.
report|berichten|Newspapers _ about the storm.
character|Figur|Harry is the main _ of the book.
director|Regisseur, Regisseurin|The _ tells the actors what to do.
review|Kritik|The film got a good _.
security|Sicherheit|A good password is important for _.
television|Fernsehen, Fernseher|There’s a good film on _.||TV
radio|Radio|I listen to the _ in the car.
episode|Folge|I watched the last _ of the series.
horror [film]|Horrorfilm|The horror _ was too scary.
[science] fiction|Science-Fiction|“Star Wars” is _ fiction.
commercial|Werbespot|I hate the _ in the middle of a film.
target [group]|Zielgruppe|Teenagers are the target _ of this ad.
press|Presse|The minister spoke to the _.
cover|Titelseite|The star is on the _ of the magazine.
image|Bild|This is a famous _ of the earth.
sound|Geräusch, Ton|I heard a strange _.
voice|Stimme|She sings with a beautiful _.
link|Link|Click on the _.
app|App|I have a new _ on my phone.
network|Netzwerk|There is no _ here. I can’t call you.
feature|Funktion, Merkmal|This phone has a new _.
address|Adresse|What is your _? 5 Hill Street.
[freedom] of speech|Redefreiheit|_ of speech is an important right.
setting|Schauplatz|The _ of the story is London.
--
fake|gefälscht|This photo is _. It isn’t real.
influence|Einfluss|Stars have a big _ on teenagers.
device|Gerät|A tablet is a useful _.
software|Software|The computer needs new _.
file|Datei|Save the _ on your computer.
connection|Verbindung|The Wi-Fi _ is bad here.
user|Nutzer, Nutzerin|Every _ needs a password.
chat|chatten|I _ with my friends online.
broadcast|Sendung|We listened to a live _ of the match.
interview|Interview|The star gave an _ on TV.
reality|Wirklichkeit|In _ he is shy.
fan|Fan|I’m a big _ of this band.
novel|Roman|I am reading a _ by a British author.
author|Autor, Autorin|The _ writes books for children.
plot|Handlung|The _ of the film was boring.
scene|Szene|The last _ of the film was sad.
documentary|Dokumentation|I saw a _ about sharks.
[soap] opera|Seifenoper|Grandma never misses her _ opera.
comedy|Komödie|We laughed a lot at the _.
logo|Logo|An apple is the _ of this company.
editor|Redakteur, Redakteurin|The _ checks every article.
column|Spalte, Kolumne|She writes a weekly _.
photographer|Fotograf, Fotografin|The _ takes our school photo.
speaker|Lautsprecher|The music comes from this _.
laptop|Laptop|I do my homework on my _.
cable|Kabel|I need a _ to charge my phone.
blog|Blog|She writes a _ about fashion.
update|aktualisieren|You must _ your software.
icon|Symbol|Click on the little _.
communication|Verständigung|E-mail is a fast way of _.
conversation|Gespräch|We had a long _ on the phone.
announce|ankündigen|They will _ the winner tonight.
announcement|Durchsage|Listen to the _ at the station.
fame|Ruhm|She found _ as a singer.
imagination|Fantasie|Writers need a lot of _.
fiction|erfundene Geschichten|I like reading _, not facts.
trailer|Filmvorschau|The _ for the new film looks great.
--
privacy|Privatsphäre|Close the door. I need some _.
account|Konto|You need an _ to log in.
hack|hacken|Criminals can _ your account.
source|Quelle|Always check the _ of the news.
advertisement|Werbung|I saw an _ for a new phone.||advert, ad
artificial|künstlich|The robot has _ intelligence.
subscribe|abonnieren|_ to my channel!
[cyber]bullying|Mobbing im Internet|Mean messages online are _bullying.
[log] in|sich anmelden|_ in with your password.
delete|löschen|You can _ old messages.
headline|Schlagzeile|I only read the _ of the article.
reporter|Reporter, Reporterin|The _ asks the singer questions.
celebrity|berühmte Person|The _ signed my T-shirt.
manipulate|manipulieren|Fake news can _ people.
[artificial] intelligence|künstliche Intelligenz|Chatbots use _ intelligence.
thriller|Thriller|This _ is very exciting.
viewer|Zuschauer (Fernsehen)|One _ called the TV station.
presenter|Moderator, Moderatorin|The _ welcomes the guests on the show.
advertise|werben|They _ their shoes on TV.
slogan|Werbespruch|“Just do it” is a famous _.
publish|veröffentlichen|They _ a new book every month.
caption|Bildunterschrift|Read the _ under the photo.
microphone|Mikrofon|Speak into the _.
charger|Ladegerät|My battery is empty. Where’s my _?
browser|Browser|Open the page in your _.
follower|Follower|I have one new _ on my channel.
profile|Profil|My _ picture shows my dog.
spam|unerwünschte Mails|My inbox is full of _.
attachment|Anhang|I sent you the photo as an _.
inform|informieren|Please _ your parents.
rumour|Gerücht|It’s not true. It’s only a _.||rumor
censorship|Zensur|There is _ in some countries.
biography|Biografie|I read a _ of Nelson Mandela.
publisher|Verlag|The _ printed 1,000 books.
narrator|Erzähler, Erzählerin|The _ tells the story.
version|Fassung|I like the old _ of the song.
newsletter|Rundbrief|I get the school _ by e-mail.
podcast|Podcast|I listen to a _ about football.
playwright|Bühnenautor, Bühnenautorin|Shakespeare was a famous _.
rhyme|Reim|“Cat” and “hat” are a _.
# Arbeit und Geld
cook|Koch, Köchin|A _ makes food in a restaurant.||chef
[police] officer|Polizist, Polizistin|The _ officer stops the thief.
doctor|Arzt, Ärztin|I am ill. I need a _.
actor|Schauspieler, Schauspielerin|An _ plays in films.
singer|Sänger, Sängerin|The _ has a great voice.
driver|Fahrer, Fahrerin|The bus _ stops at the station.
[shop] assistant|Verkäufer, Verkäuferin|The _ assistant finds a bigger size for me.
sell|verkaufen|We _ our old toys online.
pay|bezahlen|You can _ with your card.
cost|kosten|How much does it _?
--
nurse|Pflegekraft|A _ helps ill people in hospital.
farmer|Landwirt, Landwirtin|A _ works with cows and pigs.
firefighter|Feuerwehrkraft|A _ puts out fires.
hairdresser|Friseur, Friseurin|A _ cuts your hair.
vet|Tierarzt, Tierärztin|My cat is ill. We go to the _.
engineer|Ingenieur, Ingenieurin|An _ plans machines and bridges.
euro|Euro|This ice cream costs one _.
job|Arbeitsstelle|She has a new _ in an office.
money|Geld|I save my pocket _.
company|Firma|The _ makes cars.
experience|Erfahrung|I have some _ with children.
bank|Bank|I keep my money in the _.
change|Wechselgeld|Here is your _: two pounds.
cleaner|Reinigungskraft|The _ washes the floor.
--
earn|verdienen|I _ six pounds an hour.
customer|Kunde, Kundin|The _ wants to buy a coat.
boss|Chef, Chefin|My _ gives me a day off.
successful|erfolgreich|The shop is _. It makes a lot of money.
mechanic|Mechaniker, Mechanikerin|A _ repairs cars.
gardener|Gärtner, Gärtnerin|A _ plants flowers.
carpenter|Tischler, Tischlerin|A _ makes tables from wood.
builder|Bauarbeiter, Bauarbeiterin|A _ builds houses.
lawyer|Anwalt, Anwältin|A _ helps you in court.
journalist|Journalist, Journalistin|A _ writes for a newspaper.
manager|Leiter, Leiterin|The _ runs the hotel.
[pocket] money|Taschengeld|I get five euros _ money a week.
spend|ausgeben|Don’t _ all your money.
deliver|liefern|They _ the pizza to our door.
[job] interview|Vorstellungsgespräch|I wear a shirt for my _ interview.
[work] experience|Berufserfahrung|I have no _ experience yet.
[hard]-working|fleißig|She never stops. She is _-working.
business|Geschäft, Unternehmen|She runs her own _.
[full]-time|Vollzeit|She works _-time: 40 hours.
[part]-time|Teilzeit|She works _-time: 20 hours.
service|Bedienung, Dienst|The _ in this restaurant is slow.
postman|Briefträger|The _ brings the letters.
--
electrician|Elektriker, Elektrikerin|An _ repairs our lights.
application|Bewerbung|I wrote an _ for the job.
career|Karriere|She has a great _ as a singer.
tax|Steuer|You must pay _ on your income.
income|Einkommen|Her _ is higher than mine.
[working] hours|Arbeitszeit|My _ hours are from eight to four.
[training] course|Lehrgang|I’m doing a first-aid _ course.
fire|entlassen|The boss had to _ him.||dismiss
secretary|Sekretär, Sekretärin|The _ answers the phone.
[social] worker|Sozialarbeiter, Sozialarbeiterin|A _ worker helps families.
sale|Schlussverkauf|I bought this cheap in the _.
cash|Bargeld|I have no _, only a card.
[credit] card|Kreditkarte|I pay with my _ card.
[bank] account|Bankkonto|I have 200 euros in my _ account.
[self]-employed|selbstständig|He has no boss. He is _-employed.
candidate|Bewerber, Kandidat|The best _ got the job.
contract|Vertrag|Sign the _ here, please.
sign|unterschreiben|_ your name here, please.
meeting|Besprechung|The boss is in a _.
conference|Konferenz|We have a video _ at ten.
assistant|Assistent, Assistentin|The doctor’s _ gave me a form.
[work]shop|Werkstatt|He repairs cars in his _shop.
goods|Waren|The truck brings the _ to the shop.
delivery|Lieferung|The _ comes on Friday.
supply|liefern, versorgen|They _ the town with water.
demand|Nachfrage|There is a big _ for new phones.
offer|Angebot|That’s a good _: two for one.
till|Kasse|Pay at the _.
loss|Verlust|The company made a _ last year.
budget|Haushaltsgeld, Etat|We have a small _ for the party.
loan|Kredit|I got a _ from the bank for my house.
nursery [school]|Kindergarten|My brother is four. He goes to nursery _.
[trial] period|Probezeit|The _ period in my new job is six months.
[price] tag|Preisschild|Look at the _ tag: 20 euros!
--
apply|sich bewerben|I want to _ for this job.
employer|Arbeitgeber, Arbeitgeberin|My _ pays me every month.
employee|Angestellte|The _ works 40 hours a week.
salary|Gehalt|She gets a good _ every month.||wage, wages
debt|Schulden|He borrowed money and is in _.
wage|Lohn|He gets a low _ per hour.
shift|Schicht|The nurse works the night _.
[covering] letter|Anschreiben|Send your CV and a _ letter.
reference|Zeugnis vom Arbeitgeber|My boss wrote me a good _.
strength|Stärke|My _ is that I work hard.
weakness|Schwäche|My _ is that I’m often late.
trained|ausgebildet|She is a _ nurse.
hire|einstellen|They want to _ ten new workers.||employ
[job] advert|Stellenanzeige|I saw a _ advert in the newspaper.
baker|Bäcker, Bäckerin|A _ makes bread.
afford|sich leisten|I can’t _ a new car.
discount|Rabatt|Students get a _ of ten per cent.
coin|Münze|I put a _ into the machine.
profession|Beruf|What _ does your father have?
occupation|Beruf, Beschäftigung|Write your name and _ here.
employment|Beschäftigung|She found _ in a factory.
unemployment|Arbeitslosigkeit|_ is high. Many have no job.
worker|Arbeiter, Arbeiterin|He is a _ in a factory.
promotion|Beförderung|She got a _. Now she’s the boss.
signature|Unterschrift|I need your _ on this letter.
headquarters|Zentrale|The _ of the company are in Berlin.
supervisor|Vorgesetzter, Vorgesetzte|My _ checks my work.
skilled|gelernt, geschickt|We need _ workers.
warehouse|Lager|The boxes are in the _.
manufacture|fertigen|They _ furniture here.
import|importieren|We _ bananas from Ecuador.
export|exportieren|Germany and Japan _ cars.
bargain|Schnäppchen|Only five pounds? What a _!
client|Kunde, Klient|The lawyer talks to her _.
invest|investieren|They _ money in new machines.
savings|Ersparnisse|I spent all my _ on a bike.
wallet|Geldbeutel|My money is in my _.
dollar|Dollar|The burger costs one _.
penny|Penny|I don’t have a _ left.
fee|Gebühr|The school _ is very high.
expense|Ausgabe|A new car is a big _.
fortune|Vermögen|He made a _ with his app.
pension|Rente|Grandpa gets a _ every month.
wealthy|wohlhabend|The _ man owns three houses.
--
internship|Praktikum|I did an _ at a garage.
apprentice|Auszubildende|The _ learns from the master.
colleague|Kollege, Kollegin|I work with a nice _.
unemployed|arbeitslos|He lost his job. He is _.
qualification|Abschluss|You need a _ for this job.
retire|in Rente gehen|People often _ at 67.
workplace|Arbeitsplatz|My _ is a big office.
overtime|Überstunden|I had to work _ yesterday.
punctual|pünktlich|Always be _ for work.
flexible|flexibel|I can work any day. I’m _.
motivated|motiviert|We are looking for _ people.
resign|kündigen|I don’t like my job. I will _.
industry|Industrie|The car _ is important for Germany.
architect|Architekt, Architektin|An _ plans houses.
plumber|Klempner, Klempnerin|A _ repairs your shower.
butcher|Metzger, Metzgerin|A _ sells meat.
painter|Maler, Malerin|A _ paints your walls.
dentist|Zahnarzt, Zahnärztin|A _ looks after your teeth.
pharmacist|Apotheker, Apothekerin|A _ sells medicine.
paramedic|Sanitäter, Sanitäterin|A _ comes with the ambulance.
receptionist|Empfangskraft|The _ gives you your room key.
programmer|Programmierer, Programmiererin|A _ writes software.
borrow|sich leihen|Can I _ your pen, please?
lend|verleihen|Can you _ me five euros?
owe|schulden|I _ you ten pounds.
receipt|Kassenbon|Keep the _ if you want to change it.
freelance|freiberuflich|She is a _ journalist.
applicant|Bewerber, Bewerberin|Every _ must send a CV.
vacancy|freie Stelle|There is a _ for a cook.
department|Abteilung|She works in the sales _.
teamwork|Teamarbeit|Good _ makes the job easier.
production|Produktion|The _ of cars is falling.
cashier|Kassierer, Kassiererin|Pay the _, please.
refund|Erstattung|It’s broken. I want a _.
profit|Gewinn|The shop made a big _.
investment|Geldanlage, Investition|A house is a good _.
purse|Portemonnaie|She took ten pounds out of her _.
millionaire|Millionär, Millionärin|He has two million. He is a _.
bankrupt|pleite|The company is _. It has no money.
tailor|Schneider, Schneiderin|A _ makes suits.
miner|Bergarbeiter|A _ works under the ground.
fisherman|Fischer|The _ goes out in his boat.
caretaker|Hausmeister, Hausmeisterin|The _ repairs the school door.
childminder|Tagesmutter|The _ looks after small children.
librarian|Bibliothekar, Bibliothekarin|The _ helps you find a book.
bricklayer|Maurer, Maurerin|A _ builds walls.
apprenticeship|Lehre, Ausbildung|He did an _ as a baker.
trainee|Auszubildender, Auszubildende|I work as a _ in a bank.
# Zusammenleben
please|bitte|Can I have some water, _?
thanks|danke|_ for your help!
yes|ja|_, I like it.
people|Leute|There are many _ in the street.
girl|Mädchen|The _ is called Lily.
man|Mann|That _ is my uncle.
like|mögen|I _ chocolate.
love|lieben|I _ my family.
need|brauchen|I am cold. I _ a jacket.
--
hello|hallo|_! My name is Tom.||hi
goodbye|auf Wiedersehen|_! See you tomorrow.||bye
sorry|Entschuldigung|_! I didn’t see you.
boy|Junge|The _ is called Tim.
woman|Frau|That _ is my aunt.
help|helfen|Can you _ me with my bag?
share|teilen|I _ my sandwich with my friend.
trust|vertrauen|I _ you with my secret.
problem|Problem|I have a _. Can you help?
fight|kämpfen|Knights _ with swords.
believe|glauben|I don’t _ in ghosts.
hope|hoffen|I _ you feel better soon.
hate|hassen|I _ spiders. They are terrible.
truth|Wahrheit|Tell me the _!
manners|Manieren|He has good _. He says thank you.
--
rule|Regel|This is an important _ in our class.
respect|respektieren|We _ each other.
argue|streiten|My brothers _ about the TV.
apologise|sich entschuldigen|I was wrong. I want to _.||apologize
promise|versprechen|I _ I will be on time.
decide|entscheiden|You must _: tea or coffee?
choose|auswählen|You can _ a colour.
allow|erlauben|My parents don’t _ me to smoke.
forbidden|verboten|Smoking is _ in schools.
lie|lügen|Don’t _ to me. Tell the truth.
secret|Geheimnis|Don’t tell anyone. It’s a _.
crime|Verbrechen|Stealing is a _.
law|Gesetz|Everybody must follow the _.
government|Regierung|The _ makes new laws.
bully|mobben|It’s wrong to _ other children.
person|Person|She is a very nice _.
greet|begrüßen|They _ each other with a kiss.
tease|necken|My brothers always _ me.
hit|schlagen|Never _ a child.
annoy|ärgern|Flies always _ me.
mind|etwas dagegen haben|Do you _ if I open the window?
[human] being|Mensch, menschliches Wesen|Every _ being needs love.
God|Gott|Christians believe in _.
--
rights|Rechte|All people have the same _.
freedom|Freiheit|People fight for peace and _.
peace|Frieden|After the war there was _.
war|Krieg|Many people died in the _.
election|Wahl (Politik)|The party won the _.
vote|wählen (Politik)|You can _ when you are 18.
society|Gesellschaft|Everybody is part of our _.
community|Gemeinschaft|Everyone in our _ helps.
include|einbeziehen|We want to _ everybody.
accept|akzeptieren|I _ your apology.
agreement|Vereinbarung|We signed an _.
value|Wert|Honesty is an important _.
human|Mensch|A _ has two legs.
decision|Entscheidung|I must make a _ today.
legal|legal|In Germany it’s _ to vote at 18.
cultural|kulturell|There are many _ differences.
suggest|vorschlagen|I _ that we go home now.
request|Bitte, Anfrage|I have a _: be quiet.
prevent|verhindern|Helmets _ injuries.
avoid|vermeiden|I _ crowded places.
blame|beschuldigen|Don’t _ me! It wasn’t my fault.
fault|Schuld, Fehler|It’s my _. I’m sorry.
welcome|willkommen|_ to our school!
doubt|bezweifeln|I _ that he will come.
expect|erwarten|I _ you to be on time.
deserve|verdienen (Lob)|You worked hard. You _ a break.
aid|Hilfe (für Länder)|They sent _ to the flood victims.
Christian|christlich|Easter is a _ festival.
Muslim|muslimisch|Ramadan is a _ festival.
Jewish|jüdisch|Hanukkah is a _ festival.
faith|Glaube, Vertrauen|I have _ in you.
heaven|Himmel (Religion)|Angels live in _.
hell|Hölle|The devil lives in _.
soul|Seele|Music is good for your _.
Bible|Bibel|The _ is the holy book of Christians.
holy|heilig|The Ganges is a _ river for Hindus.
--
equal|gleichberechtigt|Men and women are _.
citizen|Bürger, Bürgerin|She is a _ of Canada.
poverty|Armut|They have no money and live in _.
violence|Gewalt|_ is never the answer.
behaviour|Verhalten|His bad _ makes me angry.||behavior
belong|gehören|These books _ to me.
refuse|sich weigern|I _ to eat meat.
admit|zugeben|I must _ that I was wrong.
encourage|ermutigen|Good teachers _ their pupils.
attitude|Einstellung|You need a positive _.
religion|Religion|Islam is a _.
belief|Glaube|He has a strong _ in God.
pray|beten|They _ in the church.
charity|Wohltätigkeitsorganisation|She gives money to a _.
gender|Geschlecht|Everybody is equal, whatever their _.
responsibility|Verantwortung|A dog is a big _.
gang|Bande|The police stopped a _ of thieves.
illegal|illegal|It is _ to drive without a licence.
introduce|vorstellen|May I _ my wife to you?
bow|sich verbeugen|People in Japan _ when they meet.
favour|Gefallen|Can you do me a _?||favor
suggestion|Vorschlag|I have a _: let’s order pizza.
permit|erlauben|They don’t _ dogs in here.
permission|Erlaubnis|You need your parents’ _.
regret|bedauern|I _ my words. I’m sorry.
deny|abstreiten|He will _ that he took the money.
pretend|so tun, als ob|I _ to be asleep.
praise|loben|Teachers should _ good work.
reward|Belohnung|The finder gets a _ of 50 euros.
participate|teilnehmen|Everybody can _ in the race.
contribute|beitragen|Everyone should _ an idea.
organisation|Organisation|UNICEF is an aid _.||organization
humanity|Menschheit|War is a danger to _.
diversity|Vielfalt|Our school is proud of its _.
integration|Integration|Learning the language helps _.
ethnic|ethnisch|Many _ groups live in London.
racist|rassistisch|That joke is _. It’s not funny.
disability|Behinderung|He is in a wheelchair. He has a _.
privilege|Privileg|Going to school is a _.
shelter|Unterkunft, Schutz|Homeless people sleep in a _.
devil|Teufel|The _ has two horns.
angel|Engel|The _ has white wings.
priest|Priester, Priesterin|The _ speaks in church.
moral|moralisch|This is a _ question, not a legal one.
principle|Grundsatz|Telling the truth is a _ of mine.
ideal|ideal|This is an _ place for a picnic.
--
discrimination|Diskriminierung|_ against women is wrong.
racism|Rassismus|We say no to _.
prejudice|Vorurteil|“Girls can’t play football” is a _.
refugee|Flüchtling|The _ left his country in the war.
homeless|obdachlos|He is _ and sleeps in the street.
tolerance|Toleranz|We need more _ and less hate.
behave|sich benehmen|Children must _ at dinner.
exclude|ausschließen|Don’t _ anyone from the game.
warn|warnen|I _ you: the dog bites!
threaten|bedrohen|Bullies _ smaller children.
convince|überzeugen|You can’t _ me. I say no.
complain|sich beschweren|I want to _ about the food.
criticise|kritisieren|Don’t _ everything I do!||criticize
compromise|Kompromiss|We both gave a little and found a _.
mosque|Moschee|Muslims pray in a _.
donate|spenden|I want to _ ten euros to the animal home.
stereotype|Klischee|“All Germans eat sausage” is a _.
equality|Gleichberechtigung|Women fight for _.
injustice|Ungerechtigkeit|She fights against _.
courage|Mut|You need _ to tell the truth.
honesty|Ehrlichkeit|_ is important in a friendship.
public|öffentlich|Smoking is not allowed in _ places.
private|privat|This is my _ diary. Don’t read it!
social|sozial, gesellig|Humans are _ animals.
politeness|Höflichkeit|The British are known for their _.
kindness|Freundlichkeit|Thank you for your _.
advise|raten|I _ you to see a doctor.
insist|bestehen auf|I _ on paying the bill.
forbid|verbieten|My parents _ me to smoke.
cheat|schummeln|Don’t _ in the test!
insult|beleidigen|Don’t _ people!
offend|kränken|I didn’t want to _ you.
bullying|Mobbing|We say no to _ at our school.
disturb|stören|Do not _! I’m sleeping.
interrupt|unterbrechen|Don’t _ me when I’m talking.
disappoint|enttäuschen|I don’t want to _ my parents.
impress|beeindrucken|He wants to _ the girls.
admire|bewundern|I _ people who help others.
congratulate|gratulieren|I _ you on your birthday!
hesitate|zögern|Don’t _ to ask me.
matter|wichtig sein|Money doesn’t _ to me.
cooperate|zusammenarbeiten|If we _, we can finish today.
organise|organisieren|We _ a party for our class.||organize
welfare|Sozialhilfe|The family lives on _.
integrate|integrieren|We want to _ new pupils.
segregation|Rassentrennung|_ kept black and white people apart.
sexism|Sexismus|“Girls can’t do maths” is _.
inclusion|Inklusion|_ means that everybody is welcome.
beg|betteln|Poor children _ for money in the street.
beggar|Bettler, Bettlerin|I gave the _ some money.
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
difficult|schwierig|The test was too _ for me.||hard
easy|einfach|The first task was very _.
important|wichtig|Sleep is _ for your body.
wrong|falsch|Two and two is five? That’s _.
different|anders|My twin and I are very _.
same|gleich|We have the _ birthday: 4 May.
safe|sicher|Wear a helmet. Then you are _.
full|voll|My glass is _ of milk.
hard|hart|Stones are _.
blue|blau|The sky is _.
brown|braun|Chocolate is _.
grey|grau|Elephants are _.||gray
pink|rosa|Pigs are _.
purple|lila|Plums are _.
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
clever|klug|She is _ and knows everything.||smart
stupid|dumm|That was a _ idea.
lazy|faul|He is _ and never helps.
busy|beschäftigt|I have no time. I am _.
famous|berühmt|Everybody knows her. She is _.
empty|leer|There is nothing in the box. It’s _.
soft|weich|This pillow is very _.
deep|tief|The lake is ten metres _.
modern|modern|Our new school is very _.
terrible|schrecklich|The food was _. I felt sick.||awful, horrible
special|besonders|Today is a _ day. It’s my birthday.
possible|möglich|Is it _ to change my ticket?
mean|gemein|Don’t be _ to your brother.
kind|liebenswürdig|She is _ and helps everyone.
dark|dunkel|It’s _ at night.
blond|blond|He has _ hair and blue eyes.||blonde
major|bedeutend, Haupt-|This is a _ problem.
main|Haupt-|What is the _ idea of the text?
whole|ganz|He ate the _ cake!
entire|gesamt|The _ class was ill.
simple|einfach|The rules are very _.
clear|klar|The water in the lake is _.
true|wahr|Is this story _?
real|echt|Is that a _ diamond?
natural|natürlich|This juice is 100% _.
various|verschiedene|There are _ ways to do this.
certain|sicher, gewiss|I’m not _ that he’ll come.
sure|sicher|Are you _ about that?
ready|bereit|Dinner is _!
pretty|hübsch|She is a _ girl.
available|verfügbar|The room is not _ today.
--
necessary|notwendig|Is it _ to bring a passport?
common|häufig|Smith is a _ name in Britain.
awesome|großartig|The concert was _!
amazing|erstaunlich|What an _ trick!
perfect|perfekt|Nobody is _.
popular|beliebt|Football is a very _ sport.
normal|normal|It’s _ to be nervous before a test.
crazy|verrückt|Jump off the roof? Are you _?
serious|ernst|This is not a joke. I’m _.
similar|ähnlich|My sister and I look very _.
huge|riesig|An elephant is a _ animal.
wide|breit|The river is 100 metres _.
broken|kaputt|My phone is _. It fell down.
fair|gerecht|Everyone gets the same. That’s _.
effective|wirksam|This is an _ way to learn.
silver|silbern|She has a _ ring.
golden|golden|The sun gives a _ light.
bright|hell, leuchtend|The sun is very _ today.
solid|fest, stabil|Ice is water in _ form.
massive|massiv|The storm caused _ damage.
minor|geringfügig|It’s only a _ injury.
extra|zusätzlich|I need _ time for this.
complex|vielschichtig|The brain is very _.
obvious|offensichtlich|It’s _ that he is lying.
false|falsch|True or _?
unique|einzigartig|Every snowflake is _.
excellent|ausgezeichnet|Your work is _. Well done!
wonderful|wunderbar|We had a _ evening.
lovely|reizend, schön|What a _ dress!
cute|süß, niedlich|The puppy is so _!
incredible|unglaublich|What an _ story!
weird|seltsam|He wears _ clothes.
determined|entschlossen|She is _ to win.
appropriate|passend|Jeans are not _ for a wedding.
additional|weitere, zusätzlich|We need _ help.
negative|negativ|Don’t be so _!
positive|positiv|Think _!
physical|körperlich|Building houses is _ work.
--
creative|kreativ|She is _ and paints great pictures.
useful|nützlich|A map is _ on a hike.
rare|selten|This animal is very _.
typical|typisch|Fish and chips is a _ British meal.
fantastic|fantastisch|We had a _ time in Spain.
impossible|unmöglich|You can’t do that. It’s _.
tiny|winzig|An ant is a _ animal.
calm|ruhig|Stay _ and call for help.
careful|vorsichtig|Be _! The road is icy.
wise|weise|My grandmother is old and _.
attractive|attraktiv|She has an _ smile.
smooth|glatt|A baby’s skin is very _.
rough|rau|The sea is very _ today.
complicated|kompliziert|This game is too _.
exact|genau|What is the _ time?
genuine|echt, aufrichtig|This is a _ leather jacket.
unusual|ungewöhnlich|She has an _ name.
extraordinary|außergewöhnlich|He has an _ talent.
brilliant|genial|What a _ idea!
gorgeous|hinreißend|You look _ in that dress!
outstanding|hervorragend|She is an _ student.
awful|furchtbar|The food was _.
horrible|schrecklich|I had a _ dream.
scary|gruselig|I can’t sleep after _ films.
silly|albern|Don’t be _!
ridiculous|lächerlich|You look _ in that hat!
reasonable|angemessen, vernünftig|That is a _ price.
suitable|geeignet|This film is not _ for kids.
essential|unbedingt nötig|Water is _ for life.
odd|merkwürdig, ungerade|Three is an _ number.
superior|überlegen|He thinks he is _ to everyone.
visible|sichtbar|The moon is _ tonight.
--
reliable|zuverlässig|He is always on time. He is _.
curious|neugierig|Cats are _ and look into every box.
useless|nutzlos|A phone without power is _.
impressive|beeindruckend|The view from the top is _.
narrow|schmal|The street is too _ for a bus.
thick|dick|This book is very _: 900 pages.
thin|dünn|The ice is too _. Don’t walk on it.
sharp|scharf (Messer)|Be careful! The knife is _.
strict|streng|Our teacher is _ but fair.
talented|begabt|She is a _ singer.
helpful|hilfsbereit|Thank you, you are very _.
violent|gewalttätig|The film is too _ for children.
handsome|gut aussehend|He is a _ young man.
ordinary|gewöhnlich|It was just an _ day.
valuable|wertvoll|This old painting is very _.
steep|steil|The hill is very _.
shallow|flach (Wasser)|The water is _. You can stand in it.
enormous|riesengroß|A whale is _.
spectacular|spektakulär|The view was _.
magnificent|prächtig|The king lived in a _ palace.
reserved|zurückhaltend|She is quiet and _.
sensible|vernünftig|Wear _ shoes for the hike.
pleasant|angenehm|We had a _ evening.
convenient|praktisch, günstig|The bus stop is very _ for me.
urgent|dringend|Call me now! It’s _.
crucial|entscheidend|This is a _ moment in the match.
--
selfish|egoistisch|He never shares. He is _.
generous|großzügig|Grandma gave me 50 euros. She is _.
stubborn|stur|He never says sorry. He is _.
ambitious|ehrgeizig|She is _ and wants to win.
modest|bescheiden|He is a star but he is very _.
colourful|bunt|Parrots are very _.||colorful
curly|lockig|She has long _ hair.
slippery|rutschig|The wet floor is _.
sticky|klebrig|The honey made my fingers _.
fragile|zerbrechlich|Careful! The glass is _.
hollow|hohl|The old tree is _ inside.
humorous|humorvoll|He gave a _ talk.
bossy|herrisch|My _ sister tells everyone what to do.
naughty|frech, ungezogen|The _ boy threw his food.
greedy|gierig|Don’t be _! Leave some for me.
arrogant|arrogant|He thinks he’s the best. He’s so _.
sociable|gesellig|She is _ and has many friends.
outgoing|kontaktfreudig|He is _ and talks to everyone.
cautious|vorsichtig, bedacht|He is a _ driver.
clumsy|ungeschickt|I drop everything. I’m so _.
nosy|neugierig (negativ)|My _ neighbour watches us.
unpleasant|unangenehm|There is an _ smell in here.
bald|kahl|My grandpa is _. He has no hair.
stylish|stilvoll|That is a very _ jacket.
# Kleine Wörter
before|bevor|Wash your hands _ you eat.
after|nach|We play football _ school.
always|immer|I _ brush my teeth in the morning.
never|nie|I _ eat meat. I am a vegetarian.
and|und|I have a dog _ a cat.
but|aber|I like tea _ I don’t like coffee.
or|oder|Do you want tea _ juice?
with|mit|I live _ my mum.
in|in|The ball is _ the box.
under|unter|The cat is _ the table.|cat_under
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
more|mehr|I’m still hungry. I want _ rice.
some|einige, etwas|I need _ water.
any|irgendwelche|Do you have _ brothers?
all|alle|_ my friends are here.
every|jeder|I get up at six _ day.
then|dann|First we eat, _ we play.
there|dort|Look! The dog is over _.
down|hinunter|The sun goes _ in the evening.
up|hinauf|Climb _ the tree!
into|in ... hinein|The frog jumps _ the water.
from|von, aus|I am _ Germany.
for|für|This present is _ you.
about|über, ungefähr|This book is _ dogs.
at|um, bei|School starts _ eight o’clock.
by|von, mit|I go to school _ bus.
--
suddenly|plötzlich|It was quiet. _ I heard a scream.
finally|schließlich|After two hours, we _ got home.
sometimes|manchmal|_ I walk, sometimes I take the bus.
often|oft|We _ go to the cinema.
behind|hinter|The dog hides _ the tree.|cat_behind
because|weil|I am late _ the bus was late.
although|obwohl|I went out _ it was raining.
reason|Grund|What is the _ for your answer?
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
something|etwas|I want _ to eat.
nothing|nichts|There is _ in the box.
through|durch|We walk _ the forest.
against|gegen|We play _ a strong team.
around|um ... herum|We walk _ the lake.
above|über|The lamp hangs _ the table.
across|auf die andere Seite|We swim _ the river.
along|entlang|We walk _ the beach.
outside|draußen|It’s sunny. Let’s play _.
rather|ziemlich|It’s _ cold today.
quite|recht, ganz|The film was _ good.
really|wirklich|I am _ tired.
only|nur|I have _ one euro.
even|sogar|_ my grandma has a phone.
both|beide|_ my parents work.
each|jeder einzelne|_ child gets one apple.
other|andere|Where is my _ shoe?
another|noch ein|Can I have _ biscuit?
someone|jemand|_ is at the door.||somebody
anything|irgendetwas|Do you need _ from the shop?
few|wenige|Only a _ people came.
many|viele|How _ friends do you have?
much|viel|How _ money do you have?
that|dass|I think _ you are right.
because [of]|wegen|We stayed in because _ the rain.
--
opinion|Meinung|In my _, the film is great.
agree|zustimmen|You are right. I _ with you.
advice|Rat|My friend gave me good _.
choice|Wahl|You have a _: tea or juice.
everybody|alle, jeder|_ likes ice cream.||everyone
nobody|niemand|_ is at home.
usually|normalerweise|I _ get up at seven.
below|unterhalb|The temperature is _ zero.
inside|drinnen|It’s raining. Let’s go _.
everywhere|überall|I looked _ for my key.
somewhere|irgendwo|My glasses are _ in this room.
however|jedoch|I like it. _, it is expensive.
as [well] as|sowie|He plays the drums as _ as the piano.
[so] that|damit|Speak loudly _ that I can hear you.
[for] example|zum Beispiel|I like sports, _ example tennis.
[in] fact|tatsächlich|It’s cheap. _ fact, it’s free.
first|erster|January is the _ month.
last|letzter|December is the _ month.
next|nächster|See you _ week!
once|einmal|I was in London _.
most|die meisten|_ children like ice cream.
less|weniger|You should eat _ sugar.
least|am wenigsten|I like maths _ of all.
several|mehrere|I called you _ times.
such|solch|It was _ a nice day!
else|sonst noch|What _ do you need?
than|als (Vergleich)|I am taller _ you.
as|wie, als|She works _ a nurse.
if|wenn, falls|_ it rains, we stay at home.
which|welcher|_ colour do you like best?
while|während (+ Satz)|I sing _ I have a shower.
away|weg|Go _!
off|aus, weg|Turn the light _.
out|hinaus|Let’s go _ tonight.
over|über ... hinüber|The horse jumps _ the wall.
[even] though|auch wenn|He went to work _ though he was ill.
[such] as|wie zum Beispiel|I like fruit, _ as apples.
also|auch|I play football. I _ play tennis.
just|gerade, nur|I have _ finished my homework.
well|gut|She can sing very _.
--
instead|stattdessen|No tea? Take juice _.
according|laut, gemäß|_ to Tom, the film is good.
especially|besonders|I like fruit, _ apples.
probably|wahrscheinlich|It will _ rain tonight.
actually|eigentlich|_, I don’t like fish.
whether|ob|I don’t know _ he is right.
[due] to|aufgrund|The match was off _ to the rain.
within|innerhalb|Please answer _ two days.
towards|auf ... zu|The dog ran _ me.
among|unter (mehreren)|There is a thief _ us.
exactly|genau|It’s _ ten o’clock.
simply|einfach nur|I _ don’t know.
million|Million|A _ people live in this city.
third|dritter|March is the _ month.
twice|zweimal|I brush my teeth _ a day.
double|doppelt|She earns _ the money I earn.
none|keiner|_ of us knew the answer.
either|einer von beiden|You can have _ tea or coffee.
whose|wessen|_ bag is this? It’s mine.
near|nahe bei|We live _ the station.
otherwise|sonst|Hurry up, _ we’ll be late.
perhaps|vielleicht|_ it will rain.||maybe
definitely|auf jeden Fall|It’s great. I will _ come again.
absolutely|absolut|You are _ right.
completely|völlig|I _ forgot your birthday!
nearly|beinahe|I _ fell off my bike!||almost
currently|zurzeit|He is _ looking for a job.
clearly|deutlich|Speak loudly and _!
quickly|schnell|Come _! I need help.
easily|mühelos|We won the match _.
ahead|voraus|Go _, I’ll follow you.
anyway|jedenfalls|It’s raining, but we’ll go _.
whatever|was auch immer|You can eat _ you like.
--
therefore|deshalb|It was late. _ we went home.
unless|es sei denn|I will go _ it rains.
immediately|sofort|Call the police _!
eventually|nach einiger Zeit|We waited and _ the bus came.
except|bis auf|Everyone laughed _ me.
beyond|jenseits|The village lies _ the hills.
generally|im Allgemeinen|_ I like school, but not today.
obviously|offensichtlich|He is _ tired. Look at him!
certainly|sicherlich|She is _ the best player.
twenty|zwanzig|Two times ten is _.
hundred|hundert|A century has a _ years.
thousand|tausend|A kilometre has a _ metres.
billion|Milliarde|A _ has nine zeros.
zero|null|Water freezes at _ degrees.
neither|keiner von beiden|_ of the two shoes fits.
onto|auf ... hinauf|The cat jumps _ the table.
besides|außerdem|I’m tired. _, it’s late.
totally|total|That’s _ crazy!
extremely|äußerst|It’s _ cold in Alaska.
slightly|ein wenig|She is _ taller than me.
mostly|meistens|We _ eat at home.
mainly|hauptsächlich|The fans were _ young people.
previously|zuvor|She _ worked in Paris.
originally|ursprünglich|This house was _ a school.
basically|im Grunde|_, it’s a very simple game.
slowly|langsam|Please speak _.
anywhere|irgendwo, überall|I can’t find my key _.
whenever|wann immer|Call me _ you need me.
--
despite|trotz|We went out _ the rain.
furthermore|außerdem|It’s cheap. _, it looks good.
nevertheless|trotzdem|It rained. _, we had fun.
moreover|darüber hinaus|It’s cheap. _, it is healthy.
apart|außer|Everyone came _ from Tim.
hardly|kaum|I can _ hear you.
rarely|selten einmal|We _ eat out. It’s too expensive.
constantly|ständig|My brother _ talks. He never stops.
gradually|allmählich|It _ got darker.
unfortunately|leider|_ I can’t come to your party.
luckily|zum Glück|_ nobody was hurt.
surprisingly|überraschenderweise|_ the weak team won.
thirteen|dreizehn|Friday the _th brings bad luck.
fifteen|fünfzehn|Ten and five is _.
thirty|dreißig|June has _ days.
forty|vierzig|Four times ten is _.
fifty|fünfzig|Half of a hundred is _.
beside|direkt neben|Come and sit _ me.
beneath|unter, unterhalb von|The dog sleeps _ the table.
throughout|die ganze Zeit hindurch|It rained _ the night.
thus|somit|He was ill and _ couldn’t come.
fairly|ziemlich|The test was _ easy.
naturally|selbstverständlich|_, I want to win.
carefully|sorgfältig|Read the text _.
nowhere|nirgendwo|There is _ to sit.
`;
  const wort = (z, id, stufe, liste) => { const [en, de, satz, bild, alt] = z.split('|'), m = /\[(.+?)\]/.exec(en);
    return { id, stufe, liste, g: en.replace(/[[\]]/g, ''), wort: m ? m[1] : en, rahmen: m ? en.replace(m[0], '_') : '_', de, satz: satz || '', bild: bild || '', alt: alt ? alt.split(', ') : [] }; };
  const THEMEN = DATEN.trim().split(/^# /m).filter(Boolean).map((b, t) => { const [name, ...z] = b.trim().split('\n'), woerter = []; let s = 1; z.forEach(l => { if (l === '--') s++; else woerter.push(wort(l, `${t}-${woerter.length}`, s, woerter)); }); return { nr: t + 1, name, woerter }; });
  // Wörter mit derselben deutschen Bedeutung gelten beim Schreiben gegenseitig als richtig (z. B. Kissen: pillow, cushion)
  { const D = {}, alle = THEMEN.flatMap(t => t.woerter); alle.forEach(v => v.rahmen === '_' && v.de.split(', ').forEach(d => (D[d] = D[d] || []).push(v))); alle.forEach(v => { if (v.rahmen === '_') v.alt = [...new Set([...v.alt, ...v.de.split(', ').flatMap(d => D[d].map(x => x.wort))])].filter(w => w !== v.wort); }); }
  // ein Thema auf einer Stufe: eigene Wortliste, Reihenfolge wie im Thema
  const STUFEN = 6; THEMEN.forEach(t => { t.stufen = Array.from({ length: STUFEN }, (_, i) => ({ nr: t.nr, name: t.name, stufe: i + 1, thema: t, woerter: t.woerter.filter(v => v.stufe === i + 1) })); });
  // Eigene Liste: Paare [englisch, deutsch], z. B. die Wörter der aktuellen Unit. „to“ am Anfang und Klammern zählen nicht mit; geschrieben wird das längste Wort, der Rest steht da
  const eigene = (name, paare) => { const woerter = []; paare.forEach(([e, d]) => { const g = e.trim(), kern = g.replace(/\(.*?\)/g, ' ').replace(/^to /i, '').split(/[;,\/]/)[0].trim() || g, m = (kern.match(/[A-Za-zÄÖÜäöüß]+/g) || []).sort((a, b) => b.length - a.length)[0]; if (!m || m.length > 18) return;
    woerter.push({ id: 'e-' + woerter.length, stufe: 1, liste: woerter, g, wort: m, rahmen: kern === m ? '_' : kern.replace(m, '_'), de: d.trim(), satz: '', bild: '', alt: [] }); }); return { nr: 0, eigen: true, name: name || 'Meine Vokabeln', woerter }; };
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
  const reihe = vs => { const o = []; [1, 2, 3, 4, 5, 6].forEach(s => { const w = vs.filter(v => v.stufe === s); for (let i = 0; i < w.length; i += 12) o.push(...mix(w.slice(i, i + 12))); }); return o; };
  const lernen = vs => { const r = f => mix(vs).map(f); return [...r(verstehen), ...r(waehlen), ...r(schreiben), ...(vs.some(v => v.satz) ? r(satz) : [])]; };
  const checkOutListe = vs => { const a = mix(vs); return a.length > 7 ? a.map((v, i) => i % 2 ? satz(v) : schreiben(v)) : [...a.map(schreiben), ...mix(a).map(v => v.satz ? satz(v) : verstehen(v))]; };
  global.BT_VOK = { vok: true, TON_DA, NAME: 'Vokabeln', KURZ: ['Englische', 'Vokabeln'], EINS: 'Wort', VIELE: 'Wörter', THEMEN, STUFEN, ALLE: THEMEN.flatMap(t => t.woerter), KLANG, eigene, lesen, verstehen, waehlen, schreiben, satz, reihe, lernen, checkOutListe, woerter: () => THEMEN.flatMap(t => t.woerter.map(v => v.g)) };
})(typeof window !== 'undefined' ? window : globalThis);
