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
school|Schule|Our _ has a big playground.
break|Pause|We eat our sandwiches at _ time.
form|Klasse, Formular|Please fill in this _.
teacher|Lehrkraft|Our maths _ is very nice.
library|Bücherei|You can read books in the _.
gym|Turnhalle|We play basketball in the _.
toilet|Toilette|Can I go to the _, please?
classroom|Klassenzimmer|There are 25 chairs in our _.
diary|Tagebuch|I write in my _ every evening.
pupil|Schulkind|Every _ has a tablet.||student
playground|Schulhof|We meet on the _ at break time.
open [day]|Tag der offenen Tür|Parents can visit the school on open _.
public [school]|Privatschule (GB)|Eton is a famous public _.
sticker|Aufkleber|There’s a funny _ on my laptop.
tutor|Klassenlehrer, Nachhilfelehrer|My _ helps me with maths.
planner|Terminplaner|Write the homework in your _.
encyclopedia|Lexikon|Look it up in the _.
[school] trip|Schulausflug|We go to the zoo on our _ trip.
late|zu spät|Hurry up! We are _.
middle [school]|Mittelschule (USA)|After elementary comes middle _.
yearbook|Jahrbuch|There’s a photo of our class in the _.
[school] uniform|Schuluniform|British pupils wear a _ uniform.
detention|Nachsitzen|He was rude, so he got _.
projector|Beamer|Turn on the _, please.
school [council]|Schulkonferenz|The school _ meets once a month.
[boarding] school|Internat|At a _ school you live and sleep there.
locker|Schließfach|I put my jacket in my _.
tutoring|Nachhilfe|I get _ in English.
canteen|Mensa|We eat lunch in the _.||cafeteria
[primary] school|Grundschule|My little sister goes to _ school.
assembly|Schulversammlung|All pupils meet at the morning _.
student [council]|Schülervertretung|The student _ has great ideas.
[secondary] school|weiterführende Schule|After primary comes _ school.
principal|Schulleiter (USA)|In the US the head of a school is a _.
learning [platform]|Lernplattform|The homework is on the learning _.
lunchbox|Brotdose|My sandwich is in my _.
elementary [school]|Grundschule (USA)|My little brother is at elementary _.
headteacher|Schulleitung|The _ runs the school.||principal
[class]mate|Mitschüler, Mitschülerin|My _mate sits next to me.
attend|besuchen, teilnehmen|All pupils must _ the lesson.
absent|abwesend|Tom is ill. He is _ today.
term|Schulhalbjahr, Trimester|The summer _ starts in April.
staff|Personal, Kollegium|The school _ meet on Monday.
slide [show]|Bildschirmpräsentation|We made a slide _ about our trip.
[paper] clip|Büroklammer|I need a _ clip for these pages.
packed [lunch]|Lunchpaket|I take a packed _ to school.
homeroom|Klassenraum am Morgen (USA)|We meet in our _ at eight.
stapler|Tacker|Can I have your _, please?
high school [diploma]|Schulabschluss (USA)|She got her high school _ last year.
tutor [time]|Klassenstunde|We talk about problems in tutor _.
pair of [scissors]|Schere|I need a pair of _.
## Fächer
music|Musik|We sing songs in _.
history|Geschichte|We learn about the past in _.
art|Kunst|We paint pictures in _.
science|Naturwissenschaft|We do experiments in _.
subject|Schulfach|My favourite _ is music.
lesson|Unterrichtsstunde|The first _ starts at eight.
RE|Religion (Fach)|We learn about religions in _.
maths|Mathe|We learn about numbers in _.
drama|Theater, Schauspiel|We act in plays in _.
geography|Erdkunde|We look at maps in _.
Latin|Latein|The Romans spoke _.
[physical] education|Sportunterricht|We play football in _ education.
math|Mathe (USA)|_ is my favorite subject.
physics|Physik|We learn about electricity in _.
chemistry|Chemie|We mix liquids in _.
biology|Biologie|We learn about plants in _.
PE|Sport (Fach)|We play basketball in _.
astronomy|Astronomie|In _ you learn about stars.
computer [science]|Informatik|He wants to study computer _.
## Im Unterricht
idea|Idee|That’s a great _!
question|Frage|Can I ask you a _?
answer|Antwort|That is the right _.
learn|lernen|We _ new words every day.
guess|raten|Can you _ my age?
role|Rolle|Who wants to play the _ of the king?
continue|fortfahren, weitermachen|Please _ with exercise three.
writing|Schreiben|_ is easier than speaking for me.
difference|Unterschied|What’s the _ between a rat and a mouse?
individual|einzeln, individuell|This is _ work, not team work.
finish|beenden, fertig werden|When do you _ school today?
notice|bemerken|Did you _ the mistake?
purpose|Zweck, Absicht|What’s the _ of this text?
description|Beschreibung|Write a _ of your room.
session|Sitzung, Einheit|The first _ starts at nine.
advanced|fortgeschritten|This is an _ course.
survey|Umfrage|We did a _ about pets.
context|Zusammenhang|Look at the _ of the word.
determine|bestimmen|Tests _ your level.
theme|Thema, Motto|The _ of the party is pirates.
draft|Entwurf|This is only the first _ of my text.
definition|Definition|Look up the _ in the dictionary.
accurate|genau|Your drawing is very _.
identify|erkennen, bestimmen|Can you _ this bird?
circle|Kreis|Draw a _ round the right answer.
understand|verstehen|I don’t _ the question.
expression|Ausdruck|Do you know this English _?
document|Dokument|Save the _ first.
improvement|Verbesserung|Your new text is a big _.
heading|Überschrift|Every part of the text needs a _.
percentage|Prozentsatz|What _ of pupils walk to school?
gap|Lücke|Write the right word in the _.
transition|Übergang|The _ to a new school is hard.
explanation|Erklärung|Thanks for the good _.
procedure|Ablauf, Verfahren|Follow the _ step by step.
rank|einstufen|_ the ideas from one to five.
label|beschriften|_ the parts of the plant.
solve|lösen|We must _ the problem.
kit|Ausrüstung, Set|Don’t forget your PE _.
objective|Ziel, sachlich|Our _ is to learn ten words a day.
feedback|Rückmeldung|Give your partner _.
define|definieren|Can you _ this word?
edit|bearbeiten|_ your text and print it.
segment|Abschnitt|The film has three _s.
highlight|hervorheben, Höhepunkt|Please _ the new words in yellow.
criteria|Kriterien|These are the _ for a good text.
grid|Raster, Tabelle|Copy the _ into your exercise book.
assignment|Aufgabe, Arbeitsauftrag|The _ is for Monday.
reflection|Spiegelbild|I saw my _ in the water.
notion|Vorstellung|I have no _ of time.
instruction|Anweisung|Read the _s before you start.
overview|Überblick|This page gives you an _.
assess|bewerten, einschätzen|Teachers _ our work.
preview|Vorschau|The _ shows the first page.
triangle|Dreieck|A _ has three sides.
practice|Übung|You need more _.
correction|Korrektur|Write the _s in red.
outline|Entwurf, Umriss|Write an _ before you start your essay.
tick|abhaken|_ the right box.
explain|erklären|Can you _ this word, please?
improve|verbessern|I want to _ my English.
correct|korrekt|Is this answer _ or false?
exercise|Übung|Do _ three on page ten.
repeat|wiederholen|Can you _ that, please?
presentation|Vortrag|I must give a _ in class.
prompt|Stichwort, Hilfe|The _s on the card will help you.
diagram|Diagramm|Look at the _ on page five.
revision|Wiederholung|We do some _ before the test.
quiz|Quiz|Let’s do a _ about animals.
tutorial|Anleitung (Video)|I watched a _ about knots.
[talk] about|sprechen über|Let’s _ about your holidays.
template|Vorlage|Use this _ for your letter.
underline|unterstreichen|_ the verbs in red.
illustrate|veranschaulichen|_ your story with pictures.
fill [in]|ausfüllen|Please fill _ all the empty boxes.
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
[report] on|berichten über|Please _ on your trip.
hands-[on]|praktisch, zum Mitmachen|It’s a hands-_ course.
[match] up|zuordnen|_ up the words and the pictures.
aloud|laut|Read the text _.
rewrite|neu schreiben|Please _ the last sentence.
checklist|Checkliste|Use the _ to check your text.
[role] play|Rollenspiel|Practise the _ play with a partner.
starting [point]|Ausgangspunkt|The map shows the starting _.
public [speaking]|Reden vor Publikum|I’m nervous about public _.
skim|überfliegen|_ the text first.
well-[prepared]|gut vorbereitet|She was well-_ for the test.
multiple [choice]|Auswahlaufgabe|The test has multiple _ questions.
[mind] map|Mindmap|Write your ideas in a _ map.
emphasise|betonen|_ the first part of the word.
handout|Arbeitsblatt, Handzettel|The teacher gave us a _.
[example] sentence|Beispielsatz|Write an _ sentence.
trick [question]|Fangfrage|Be careful! It’s a trick _.
[sum] up|kurz zusammenfassen|To _ up, it was a great trip.
introduce [yourself]|sich vorstellen|Please introduce _ to the class.
summarise|zusammenfassen|_ the text in three sentences.
flowchart|Flussdiagramm|The _ shows every step.
pie [chart]|Kreisdiagramm|The pie _ shows our hobbies.
retell|nacherzählen|_ the story in your own words.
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
literature|Literatur|She studies English _.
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
irony|Ironie|I didn’t get the _.
full [stop]|Punkt am Satzende|Put a full _ at the end.
dialect|Dialekt|People here speak a strange _.
fluent|fließend|She speaks _ English.
mediation|Sprachmittlung|_ is part of the English test.
home [language]|Familiensprache|My home _ is Turkish.
question [mark]|Fragezeichen|Every question needs a question _.
prefix|Vorsilbe|The _ un- means not.
capital [letter]|Großbuchstabe|Names start with a capital _.
paraphrase|umschreiben|_ the words that you don’t know.
suffix|Nachsilbe|The _ -ful makes an adjective.
wordplay|Wortspiel|The joke is a _.
phrase [book]|Sprachführer|Take a phrase _ to Spain.
exclamation [mark]|Ausrufezeichen|Don’t use too many exclamation _s.
## Grammatik
regular|regelmäßig|Play is a _ verb.
active|aktiv|My grandma is seventy, but very _.
comparison|Vergleich, Steigerung|Big, bigger, biggest: That’s the _.
formal|förmlich|This is a _ letter.
passive|Passiv|The house was built: That’s the _.
tense|Zeitform|Which _ do you need here?
bracket|Klammer|Use the words in _s.
comparative|Komparativ|Bigger is a _.
irregular|unregelmäßig|Go is an _ verb.
past [perfect]|Plusquamperfekt|I had seen it: That’s the past _.
simple [past]|einfache Vergangenheit|Went is the simple _ of go.
keyword|Stichwort|Underline the _s in the text.
present [perfect]|Perfekt|I have seen it: That’s the present _.
[simple] present|einfache Gegenwart|I go is the _ present.
pronoun|Pronomen|She is a _.
synonym|Synonym|Large is a _ for big.
reported [speech]|indirekte Rede|Change the sentence into reported _.
intonation|Satzmelodie|Listen to the _ of the question.
superlative|Superlativ|Biggest is a _.
past [progressive]|Verlaufsform der Vergangenheit|I was reading: That’s the past _.
present [progressive]|Verlaufsform der Gegenwart|I am reading: That’s the present _.
preposition|Präposition|Under is a _.
bullet [point]|Stichpunkt|Write your ideas as bullet _s.
adverb|Adverb|Slowly is an _.
if-[clause]|Bedingungssatz|An if-_ starts with if.
relative [clause]|Relativsatz|A relative _ often starts with who.
gerund|Gerundium|Swimming is fun: The first word is a _.
past [participle]|Partizip Perfekt|Gone is the past _ of go.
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
success|Erfolg|The school party was a big _.
fail|durchfallen|If you don’t learn, you will _.
award|Auszeichnung|She won an _ for her book.
graduate|Abschluss machen|She wants to _ from school next year.
talent|Talent|She has a great _ for music.
examination|Prüfung|The final _ takes three hours.
educational|lehrreich, Bildungs-|The trip was fun and _.
lecture|Vorlesung|The professor gave a _ on physics.
academy|Akademie|He goes to a football _.
certificate|Zeugnis|You get a _ at the end of the course.
campus|Campus|The university has a green _.
scholarship|Stipendium|She got a _ for her good grades.
achievement|Leistung, Erfolg|Your medal is a great _.
curriculum|Lehrplan|Coding is part of the new _.
registration|Anmeldung, Anwesenheitskontrolle|_ is at ten to nine every morning.
diploma|Abschlusszeugnis|She got her _ after four years.
preparation|Vorbereitung|Good _ is important for a test.
tuition|Nachhilfe|He needs extra _ in maths.
college|Hochschule|After school she wants to go to _.
faculty|Fakultät, Lehrkörper (USA)|The _ meets on Monday.
succeed|Erfolg haben|You will _ if you work hard.
compulsory|verpflichtend|Maths is _. You must take it.
student|Schüler, Studierender|She is a _ at Oxford University.
professor|Professor, Professorin|The _ teaches at a university.
qualify|sich qualifizieren|Did you _ for the final?
semester|Semester|The new _ starts in October.
training [session]|Trainingseinheit|The next training _ is on Monday.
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
family|Familie|There are five people in my _.
wife|Ehefrau|He lives with his _ in York.
mom|Mama (USA)|My _ drives me to school.
daughter|Tochter|They have a son and a _.
husband|Ehemann|She lives with her _ in Leeds.
female|weiblich|A _ dog can have puppies.
dad|Papa|My _ is a good cook.
relative|Verwandte|We visit a _ in Spain.
male|männlich|A _ cat is called a tom.
nephew|Neffe|My brother’s son is my _.
parent|Elternteil|Bring one _ to the meeting.
[family] tree|Stammbaum|My grandpa made a _ tree.
mum|Mama|My _ works in a hospital.
niece|Nichte|My brother’s daughter is my _.
first [name]|Vorname|My first _ is Lena.
[half]-sister|Halbschwester|We have the same dad. She is my _-sister.
sibling|Geschwisterkind|Have you got any _s?
[mother]-in-law|Schwiegermutter|My wife’s mum is my _-in-law.
home [town]|Heimatstadt|My home _ is Lauterbach.
[single] parent|alleinerziehend|Mum is a _ parent.
stepmother|Stiefmutter|My dad’s new wife is my _.
[great]-grandmother|Urgroßmutter|My _-grandmother is 95 years old.
stepfather|Stiefvater|Mum’s new husband is my _.||stepdad
host [family]|Gastfamilie|I stayed with a host _ in England.
[god]mother|Patin|My _mother gives me great presents.
orphan|Waisenkind|Harry has no parents. He is an _.
ancestor|Vorfahr|My _ came to America in 1850.
grandchild|Enkelkind|Grandma has only one _.
stepbrother|Stiefbruder|My _ and I share a room.
stepsister|Stiefschwester|My _ is two years older than me.
[au] pair|Au-pair|The _ pair looks after the children.
great-[grandparents]|Urgroßeltern|My great-_ are ninety.
stepmum|Stiefmama|My _ is really nice.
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
life|Leben|My grandpa has had a long _.
pensioner|Rentner, Rentnerin|Grandpa stopped working. He is a _.
life [cycle]|Lebenszyklus|We learned about the life _ of a frog.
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
trouble|Ärger, Schwierigkeiten|You will get into _!
ignore|ignorieren|Don’t _ me! Talk to me.
reputation|Ruf|The school has a good _.
loyal|treu|He is a _ friend.
buddy|Kumpel|Hey _, how are you?
rival|Rivale, Rivalin|He is my _ in the race.
revenge|Rache|He wanted _ for the joke.
loyalty|Treue|Dogs are famous for their _.
get to [know]|kennenlernen|I want to get to _ my new classmates.
gentleman|Herr|A _ holds the door open for you.
dispute|Streit|The neighbours had a _.
companion|Begleiter, Begleiterin|A dog is a good _.
lover|Geliebter, Liebhaberin|She is a real book _.
faithful|treu ergeben|The _ dog waited for years.
gathering|Treffen|We had a small family _.
apology|Entschuldigung|He wrote a letter of _.
forgive|verzeihen|I said sorry. Can you _ me?
peer|Gleichaltriger|He talks a lot with his _s.
shout|schreien, rufen|Don’t _ at your brother!
reunion|Wiedersehen|We had a big family _ last summer.
gossip|Klatsch|I don’t listen to _ about people.
whisper|flüstern|Please _. The baby is asleep.
disagreement|Meinungsverschiedenheit|We had a _ about money.
betray|verraten|A good friend will never _ you.
quarrel|streiten|Don’t _ with your sister!
trustworthy|vertrauenswürdig|She keeps secrets. She is _.
clique|Clique|She is in the cool _ at school.
be [honest]|ehrlich sein|I will always be _ with you.
youth [club]|Jugendzentrum|We play table tennis at the youth _.
calm [down]|sich beruhigen|Calm _! Everything is fine.
confide|sich anvertrauen|I can _ in my best friend.
troublemaker|Unruhestifter|He is the _ in our class.
bestie|beste Freundin|My _ knows all my secrets.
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
gay|schwul, homosexuell|My uncle is _ and has a husband.
engaged|verlobt|They are _ and will marry in May.
beauty|Schönheit|Everyone talked about her _.
crush|Schwarm|He is my secret _.
desire|Wunsch, Verlangen|Her biggest _ is to travel.
bride|Braut|The _ wore a white dress.
marry|heiraten|Will you _ me?
propose|einen Heiratsantrag machen|He wants to _ to her with a ring.
lesbian|lesbisch|The _ couple has two kids.
affection|Zuneigung|He shows his _ with hugs.
hug|umarmen|I _ my friend to say hello.
compliment|Kompliment|He made me a nice _.
honeymoon|Flitterwochen|They went to Bali on their _.
groom|Bräutigam|The _ put a ring on her finger.
flirt|flirten|They _ with each other all the time.
fall in [love]|sich verlieben|Romeo and Juliet fall in _.
heartbroken|untröstlich|She was _ when he left.
get [married]|heiraten (Hochzeit feiern)|They want to get _ in June.
sense of [humour]|Sinn für Humor|I like his sense of _.
## Erziehung und Erwachsenwerden
[look] after|sich kümmern um|I _ after my little brother.
care|sich kümmern|Nurses _ for sick people.
pressure|Druck|My friends put _ on me.
senior|älterer Mensch, Senioren-|There’s a café for _s.
raise|großziehen|They _ three children on a farm.
independent|unabhängig|I want to earn money and be _.
responsible|verantwortlich|Who is _ for the dog?
identity|Identität|My language is part of my _.
personality|Persönlichkeit|She has a warm _.
junior|jünger, Junioren-|He plays in the _ team.
teen|Teenager|Many _s like this band.
mature|reif|She is only twelve but very _.
dependent|abhängig|Babies are _ on their parents.
patience|Geduld|You need a lot of _ with little kids.
adoption|Adoption|The _ of the baby took a year.
educate|erziehen, bilden|Schools _ young people.
nursery|Kita, Kinderkrippe|My little sister goes to _.
obey|gehorchen|Dogs _ their owners.
persuade|überreden|Can you _ Mum to buy a dog?
spoil|verwöhnen|Grandparents often _ children.
immature|unreif|Don’t be so _! Grow up.
respectful|respektvoll|Be _ to older people.
cradle|Wiege|The baby sleeps in a _.
be [born]|geboren werden|Our baby will be _ in May.
coming of [age]|Erwachsenwerden|The book is about coming of _.
upbringing|Erziehung|She had a strict _.
childcare|Kinderbetreuung|We need _ in the afternoon.
role [model]|Vorbild|My coach is my role _.
babysitting|Babysitten|I earn some money with _.
first [step]s|erste Schritte|The baby took his first _s today.
nursery [teacher]|Erzieher, Erzieherin|The nursery _ sings with the children.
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
owner|Besitzer, Besitzerin|Who is the _ of this dog?
balcony|Balkon|We have flowers on our _.
bell|Glocke|The school _ rings at eight.
downstairs|unten im Haus|The kitchen is _.
chamber|Kammer|There’s a secret _ in the castle.
cellar|Keller|Our old things are in the _.||basement
step|Stufe|Be careful, there is a _.
apartment|Wohnung (USA)|They live in an _ in New York.||flat
yard|Hof|The children play in the _.
gate|Tor|Close the garden _, please.
residence|Wohnsitz|The White House is the president’s _.
garage|Garage|The car is in the _.
shed|Schuppen|The tools are in the garden _.
fence|Zaun|The dog jumped over the _.
couch|Sofa|The dog is on the _ again!
mansion|Villa|The film star lives in a _.
cottage|kleines Landhaus|They live in a _ in the country.
lawn|Rasen|I cut the _ every week.
ceiling|Zimmerdecke|There is a lamp on the _.
terrace|Terrasse|We have breakfast on the _.
corridor|Flur|My room is at the end of the _.
porch|Vorbau, Veranda|We sit on the _ in the evening.
hedge|Hecke|A green _ goes around the garden.
hallway|Flur|Leave your shoes in the _.
outdoors|draußen|We eat _ in summer.
drive[way]|Einfahrt|The car is in the drive_.
attic|Dachboden|Old toys are in our _.
indoors|drinnen|It’s raining. Let’s play _.
staircase|Treppenhaus|The _ is dark at night.
chimney|Schornstein|Smoke comes out of the _.
fireplace|Kamin|We sit in front of the _ in winter.
loft|Dachboden|Our old toys are in the _.
open [space]|freie Fläche|The kids need open _s to play.
next [door]|nebenan|My best friend lives next _.
bungalow|Bungalow|A _ has no stairs.
front [door]|Haustür|Someone is at the front _.
ground [floor]|Erdgeschoss|The kitchen is on the ground _.
doorbell|Türklingel|The _ rang twice.
estate [agent]|Immobilienmakler|The estate _ showed us the flat.
houseboat|Hausboot|They live on a _ in London.
outdoor [pool]|Freibad|The outdoor _ is open in summer.
air [conditioning]|Klimaanlage|It’s hot. Turn on the air _.
gated [community]|bewachte Wohnanlage|They live in a gated _.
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
cooker|Herd|The pot is on the _.
jug|Krug|There is water in the _.
napkin|Serviette|Clean your mouth with a _.
corkscrew|Korkenzieher|You need a _ for the wine.
tin [opener]|Dosenöffner|Where is the tin _?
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
laundry|Wäsche|I do my own _.
sweep|fegen|I _ the floor with a broom.
mess|Unordnung|What a _! Clean up your room.
dust|Staub|There is _ on the old books.
bucket|Eimer|I need a _ of water to clean.
tub|Badewanne, Becher|Buy a _ of ice cream, please.
razor|Rasierer|Dad uses a _ every morning.
sponge|Schwamm|Clean the car with a _.
bathtub|Badewanne|I lie in the hot _.
broom|Besen|Sweep the floor with a _.
mop|Wischmopp, wischen|Please _ the kitchen floor.
toilet [paper]|Toilettenpapier|We need more toilet _.
untidy|unordentlich|Your room is very _!
[washing]-up|Abwasch|Who does the _-up today?
hairdryer|Föhn|Can I use your _? My hair is wet.
shower [gel]|Duschgel|My shower _ smells of lemon.
vacuum [cleaner]|Staubsauger|The vacuum _ is very loud.
tumble [dryer]|Wäschetrockner|The towels are in the tumble _.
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
tape|Klebeband|Close the box with _.
nail|Nagel|Hang the picture on that _.
electricity|Strom|Without _ the lamp doesn’t work.
repair|reparieren|Dad can _ the broken door.||fix
hammer|Hammer|You need a _ and a nail.
plug|Stecker|Put the _ into the wall.
rope|Seil|Tie the boat up with a _.
ladder|Leiter|Climb up the _ to the roof.
container|Behälter|Put the rice in a _.
needle|Nadel|I need a _ and thread.
neighbourhood|Wohngegend|We live in a quiet _.
landlord|Vermieter|We pay the money to our _.
tenant|Mieter, Mieterin|The _ pays rent.
renovation|Renovierung|The _ of our house took a year.
wallpaper|Tapete, Hintergrundbild|The _ in my room is green.
socket|Steckdose|There is no _ for my charger.
power [cut]|Stromausfall|We sat in the dark after a power _.
burglar|Einbrecher, Einbrecherin|A _ came in through the window.
renovate|renovieren|My parents want to _ the kitchen.
toolbox|Werkzeugkasten|The hammer is in the _.
fireproof|feuerfest|Firefighters wear _ jackets.
repair [service]|Reparaturdienst|Call the repair _!
removal [van]|Umzugswagen|The removal _ is here.
smoke [alarm]|Rauchmelder|The smoke _ is very loud.
bin [bag]|Müllbeutel|Put it in a bin _.
glue [gun]|Klebepistole|Be careful, the glue _ is hot.
sticky [tape]|Klebeband (klebrig)|I need some sticky _ for the box.
# Alltag und Freizeit
## Häufige Verben
want|wollen|I _ a glass of water, please.
use|benutzen|Can I _ your phone?
start|anfangen|Lessons _ at eight o’clock.
stop|aufhören, anhalten|Please _ talking!
try|versuchen, probieren|_ this cake! It’s great.
open|öffnen, offen|Please _ the window.
talk|reden, sprechen|Can we _ about it later?
remember|sich erinnern, daran denken|I can’t _ her name.
close|schließen, nah|Please _ the door.
wait|warten|_ for me!
move|bewegen, umziehen|Don’t _! There’s a bee on your arm.
ask|fragen, bitten|_ your teacher for help.
watch|anschauen, beobachten|We _ a film every Friday.
act|handeln, schauspielern|We must _ quickly.
happen|passieren|What will _ next?
return|zurückkehren, zurückgeben|Please _ the book on Friday.
provide|zur Verfügung stellen|The school will _ the books.
walk|gehen, zu Fuß gehen|I _ to school every morning.
seem|scheinen|You _ very tired today.
create|erschaffen, gestalten|We want to _ our own game.
consider|in Erwägung ziehen|Please _ my idea.
claim|behaupten|They _ that they saw a ghost.
reach|erreichen|I can’t _ the top shelf.
wonder|sich fragen|I _ where she is.
imagine|sich vorstellen|_ you could fly!
spot|entdecken, Fleck|Can you _ the bird in the tree?
appear|erscheinen, auftauchen|Stars _ in the sky at night.
receive|erhalten, bekommen|Did you _ my message?
attempt|Versuch, versuchen|It was his first _ at skiing.
remain|bleiben|Please _ in your seats.
enter|betreten, eintreten|Please knock before you _.
bet|wetten|I _ you can’t do it!
exist|existieren|Do aliens _?
mention|erwähnen|Did he _ my name?
remove|entfernen|Please _ your shoes at the door.
limit|Grenze, begrenzen|There’s a _ of two tickets per person.
express|ausdrücken|It’s hard to _ my feelings.
maintain|instand halten|It costs a lot to _ a castle.
secure|sicher, sichern|Is your password _?
display|ausstellen, Anzeige|The _ shows the time.
struggle|kämpfen, sich abmühen|I _ with maths.
seek|suchen (gehoben)|They _ help from a doctor.
cycle|radeln, Rad fahren|I _ to school every day.
get [on]|einsteigen|We must get _ the bus here.
affect|beeinflussen|The weather can _ your mood.
replace|ersetzen|We must _ the broken window.
represent|vertreten, darstellen|I _ my class in the council.
combat|bekämpfen|We must _ climate change.
promote|fördern, bewerben|We _ our concert with flyers.
manage|schaffen, leiten|Can you _ it without help?
quit|aufhören, kündigen|He wants to _ his job.
burn|brennen, verbrennen|Don’t _ the toast!
respond|antworten, reagieren|He didn’t _ to my message.
aim|zielen, Ziel|_ at the middle of the board.
swear|fluchen, schwören|Don’t _ in class!
contain|enthalten|Do these biscuits _ nuts?
occur|geschehen|Storms often _ in autumn.
mount|besteigen|She tried to _ the horse.
wash|waschen|_ your hands before you eat.
select|auswählen|_ a colour from the list.
chase|jagen, verfolgen|Dogs often _ cats.
reveal|enthüllen|He won’t _ the secret.
crack|Riss, knacken|There’s a _ in the glass.
confirm|bestätigen|Please _ your email address.
obtain|erhalten, beschaffen|You must _ a visa first.
get [there]|hinkommen|How do I get _ by bus?
reflect|nachdenken, spiegeln|Mirrors _ light.
associate|verbinden (gedanklich)|I _ summer with ice cream.
connect|verbinden|_ the tablet to the TV.
monitor|überwachen, Bildschirm|My _ is broken.
remind|erinnern|_ me to call Grandma.
reverse|umkehren, rückwärtsfahren|Can you _ the car into the garage?
expand|ausdehnen, erweitern|The company wants to _.
indicate|anzeigen|The signs _ the way out.
extend|verlängern|Can I _ my stay by one day?
commit|begehen, sich festlegen|Why do people _ crimes?
dare|sich trauen|I don’t _ to jump.
ruin|ruinieren, Ruine|The rain will _ our picnic.
enable|ermöglichen|Computers _ us to work at home.
estimate|schätzen|Can you _ how tall it is?
involve|mit sich bringen|What does the job _?
submit|einreichen|_ your work by Friday.
slip|ausrutschen|Don’t _ on the ice!
go [out]|ausgehen|Do you want to go _ tonight?
overcome|überwinden|She wants to _ her fear.
realise|merken, erkennen|I didn’t _ how late it was.
pursue|verfolgen|She wants to _ her dream.
vary|variieren|Prices _ from shop to shop.
trigger|auslösen|Cats _ my allergy.
gather|sammeln, sich versammeln|We _ wood for the fire.
spy|Spion, ausspähen|The _ had three passports.
attract|anlocken|Flowers _ bees.
resist|widerstehen|I can’t _ chocolate.
demonstrate|vorführen, demonstrieren|Let me _ how it works.
patch|Flicken|I have a _ on my jeans.
[look] for|suchen|I must _ for my keys.
collapse|zusammenbrechen|The old bridge could _.
restore|wiederherstellen|They want to _ the old castle.
examine|untersuchen|The doctor will _ your ear.
acknowledge|anerkennen, zugeben|You should _ your mistake.
get [off]|aussteigen|You must get _ at the next stop.
resolve|lösen (Streit)|We must _ this problem today.
[look] at|anschauen|_ at this photo!
embrace|umarmen|They _ at the airport.
scratch|kratzen|Cats _ when they are afraid.
strain|zerren, belasten|Don’t _ your back!
convert|umwandeln|_ the miles into kilometres.
disappear|verschwinden|My keys always _.
leak|undicht sein, Leck|The roof has a _.
approve|genehmigen|My parents didn’t _ the plan.
[get] used to|sich gewöhnen an|You will _ used to the noise.
find [out]|herausfinden|Let’s find _ who did it.
declare|erklären|The king wanted to _ war.
transform|verwandeln|They want to _ the old factory.
put [on]|anziehen|Put _ your jacket. It’s cold.
reject|ablehnen|They may _ your application.
give [up]|aufgeben|Don’t give _! You can do it.
abandon|verlassen, aufgeben|Don’t _ your pets!
arrange|vereinbaren, anordnen|Let’s _ a meeting for Monday.
come [back]|zurückkommen|When will you come _?
leap|springen, Sprung|The cat can _ over the wall.
locate|den Ort finden|Can you _ Spain on the map?
oppose|ablehnen|Many people _ the new road.
float|schweben, treiben|Wood can _ on water.
recognise|wiedererkennen|I didn’t _ you with your new hair.
toss|werfen|_ me the keys, please!
stare|starren|Don’t _ at him!
glow|leuchten, glühen|The stars on my wall _ at night.
rebuild|wieder aufbauen|They had to _ the house after the fire.
yell|schreien|You don’t have to _. I can hear you.
accompany|begleiten|Dogs may _ their owners.
take [care] of|sich kümmern um|I take _ of my little brother.
distribute|verteilen|Can you _ the books?
surround|umgeben|Tall trees _ the house.
modify|verändern|You can _ the recipe.
[hand] over|übergeben|Please _ over the keys.
perceive|wahrnehmen|Dogs _ more sounds than we do.
distract|ablenken|Don’t _ the driver!
[deal] with|sich befassen mit|I can’t _ with this problem now.
turn [on]|einschalten|Turn _ the light, please.
appoint|ernennen|They want to _ a new manager.
overlap|sich überschneiden|The two lessons _.
[stay] up|aufbleiben|I can _ up late on Saturdays.
wait and [see]|abwarten|We must wait and _.
suspend|vom Unterricht ausschließen|They will _ him for a week.
navigate|navigieren, steuern|Sailors _ by the stars.
assign|zuweisen|The teacher will _ the jobs.
run [away]|weglaufen|Don’t run _! The dog is friendly.
get [ready]|sich fertig machen|Get _! We must leave in five minutes.
motivate|motivieren|Good music can _ me.
hum|summen|I often _ when I cook.
shuffle|mischen|_ the cards first.
pick [up]|abholen, aufheben|Can you pick me _ at five?
[pass] on|weitergeben|Please _ on this message.
look [forward] to|sich freuen auf|I look _ to the holidays.
carve|schnitzen|We _ faces into pumpkins.
[focus] on|sich konzentrieren auf|_ on your work, please.
sort [out]|klären, in Ordnung bringen|I’ll sort _ the problem.
reach [out]|die Hand ausstrecken|Reach _ and take my hand.
carry [on]|weitermachen|Carry _! You’re doing great.
throw [out]|hinauswerfen, wegwerfen|Don’t throw _ the old bread.
[stick] to|sich halten an|We must _ to the rules.
wake [up]|aufwachen, wecken|Wake _! It’s seven o’clock.
take [turns]|sich abwechseln|We take _ on the swing.
extinguish|löschen (Feuer)|They tried to _ the fire.
[lay] down|hinlegen|_ down your pens, please.
switch [off]|ausschalten|Switch _ your phone, please.
[refer] to|sich beziehen auf|These words _ to the photo.
get [settled]|sich einleben|It takes time to get _.
[belong] to|gehören|Does this pen _ to you?
tear [down]|abreißen|They want to tear _ the old school.
fall [asleep]|einschlafen (auf dem Sofa)|I often fall _ on the sofa.
[depend] on|abhängen von|It will _ on the weather.
[cope] with|zurechtkommen mit|I can’t _ with so much work.
[zoom] in|heranzoomen|_ in on the picture.
[dispose] of|entsorgen|Please _ of old batteries here.
## Häufige Nomen
time|Zeit|I have no _ today.
way|Weg, Art und Weise|This is the best _ to learn.
thing|Ding, Sache|What is that green _?
place|Ort, Platz|This is my favourite _.
end|Ende|The _ of the film was sad.
top|Spitze, oberes Ende|We climbed to the _ of the hill.
case|Fall, Koffer|The police have a new _.
point|Punkt|Our team needs one more _.
side|Seite|The shop is on the other _ of the road.
level|Niveau, Stufe|This game has ten _s.
fun|Spaß|The trip was great _.
plan|Plan, planen|We need a _ for tomorrow.
front|Vorderseite|Sit at the _ of the bus.
type|Art, Typ|What _ of music do you like?
action|Handlung, Tat|We need _, not words.
issue|Problem, Thema|Bullying is a serious _.
site|Gelände, Stelle|This is the _ of the old castle.
position|Position|What _ do you play?
middle|Mitte|There is a table in the _ of the room.
stuff|Zeug, Sachen|Take your _ off the table!
rate|Rate, bewerten|_ the film from one to ten.
model|Modell, Vorbild|I built a _ of a ship.
range|Auswahl, Reichweite|The shop has a big _ of hats.
situation|Situation|This is a difficult _.
potential|Potenzial, möglich|You have a lot of _.
sort|Sorte, sortieren|_ the cards by colour.
content|Inhalt|I like the _ of this website.
section|Abschnitt|Read the last _ again.
unit|Einheit, Lektion|We are on _ three of our book.
opening|Eröffnung, Öffnung|The _ of the shop is on Friday.
impact|Auswirkung|Plastic has a big _ on nature.
lack|Mangel|He was ill from a _ of sleep.
status|Status|What’s the _ of your project?
condition|Zustand, Bedingung|The old car is in good _.
bottom|unteres Ende, Boden|The ship is at the _ of the sea.
basis|Grundlage|Trust is the _ of friendship.
bag|Tasche|My _ is very heavy.
concept|Konzept|I like the _ of the game.
variety|Vielfalt|There’s a big _ of food.
strategy|Strategie|We need a new _ to win.
zone|Bereich, Zone|This is a quiet _.
capacity|Kapazität|The hall has a _ of 500 people.
factor|Faktor|Money is an important _.
signal|Signal|I have no _ on my phone.
selection|Auswahl|They have a big _ of books.
facility|Einrichtung|The new sports _ has a pool.
danger|Gefahr|The sign says: _! Keep out!
frame|Rahmen|I put the photo in a _.
category|Kategorie|Put the words into the right _.
storage|Lagerung, Speicher|My phone has no more _.
object|Gegenstand|There is a strange _ in the garden.
error|Fehler|There’s an _ in the program.
panel|Platte, Feld|The solar _ is on the roof.
gear|Ausrüstung, Gang|Put on your diving _.
layer|Schicht|The cake has three _s.
string|Schnur, Saite|A guitar has six _s.
occasion|Anlass|A wedding is a special _.
impression|Eindruck|The hotel made a good _ on us.
outcome|Ergebnis|We don’t know the _ of the match.
sequence|Reihenfolge|Put the pictures in the right _.
complaint|Beschwerde|I’d like to make a _.
relation|Beziehung|Is there a _ between the two?
symbol|Symbol|A heart is a _ of love.
loop|Schleife|The film plays in a _.
arrangement|Vereinbarung|We made an _ to meet at five.
powder|Pulver|Add the milk _ last.
barrier|Absperrung, Hindernis|Stay behind the _.
pile|Stapel|There’s a _ of books on my desk.
junk|Gerümpel, Schrott|The garage is full of _.
portal|Portal|You find it on our online _.
stall|Stand, Bude|She has a _ at the market.
circumstance|Umstand|Don’t open it under any _!
big [deal]|große Sache|Don’t worry, it’s no big _.
plan of [action]|Aktionsplan|We made a plan of _.
carton|Karton, Tüte|Buy a _ of milk.
[piece] of paper|Blatt Papier|Take a _ of paper.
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
dinner|Abendessen|What’s for _ tonight?
nightmare|Albtraum|I woke up from a _.
lunch|Mittagessen|We have _ at one o’clock.
routine|Routine|Running is part of my daily _.
breakfast|Frühstück|I have eggs for _.
hurry|sich beeilen|We must _! The bus is coming.
relax|sich entspannen|I _ on the sofa after work.
habit|Gewohnheit|Smoking is a bad _.
nap|Nickerchen|The baby has a _ after lunch.
bedtime|Schlafenszeit|It’s nine o’clock. It’s _!
babysitter|Babysitter, Babysitterin|The _ reads us a story.
errand|Besorgung|I have to run an _ in town.
everyday [life]|Alltag|Phones are part of everyday _.
daily [routine]|Tagesablauf|Tell me about your daily _.
teatime|Teezeit|Come in, it’s _!
## Hobbys
club|Verein, Klub|I’m in the chess _.
ball|Ball|Throw me the _!
collection|Sammlung|He has a big _ of coins.
walking|Wandern, Gehen|We went _ in the hills.
hunting|Jagen|_ is not allowed in the park.
craft|basteln, Handwerk|We _ presents for Christmas.
[take] photos|Fotos machen|I _ photos with my phone.
game|Spiel|Chess is a _ for two.
play|spielen|We _ football after school.
ski|Ski, Ski fahren|I learned to _ in Austria.
cycling|Radfahren|_ is my favourite sport.
meditation|Meditation|_ helps me to relax.
[watch] TV|fernsehen|We _ TV in the evening.|watch_tv
free [time]|Freizeit (freie Zeit)|What do you do in your free _?
[meet] friends|Freunde treffen|I _ my friends in the park.
weekend|Wochenende|I sleep late at the _.
favourite|Lieblings-|Blue is my _ colour.||favorite
hobby|Hobby|Reading is my favourite _.
collector|Sammler, Sammlerin|My uncle is a stamp _.
pottery|Töpfern, Keramik|We made a bowl in the _ class.
video [game]|Videospiel|We played a video _ all evening.
parachute|Fallschirm|He jumped out of the plane with a _.
[go] for a walk|spazieren gehen|We _ for a walk in the forest.
dice|Würfel|Throw the _ and move.
model [making]|Modellbau|His hobby is model _.
jogging|Joggen|My mum goes _ every morning.
[hang] out|abhängen|I _ out with my friends.
biker|Motorradfahrer, Radfahrerin|The _ wears a leather jacket.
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
jog|joggen|I _ in the park twice a week.
pastime|Zeitvertreib|Reading is her favourite _.
kayaking|Kajakfahren|We went _ on the river.
scrapbook|Sammelalbum|I put my photos in a _.
mountaineering|Bergsteigen|_ can be dangerous.
bike [ride]|Radtour|Let’s go for a bike _.
mountain [bike]|Mountainbike|He rides his mountain _ in the forest.
horse [riding]|Reiten (auf Pferden)|I go horse _ on Saturdays.
handicraft|Handarbeit|_ is my grandma’s hobby.
socialise|unter Leute gehen|I _ a lot at the weekend.
rock [climbing]|Klettern|You need strong arms for rock _.
climbing [wall]|Kletterwand|There’s a climbing _ in our gym.
geocaching|Geocaching|For _ you need a phone with GPS.
ice [skating]|Schlittschuhlaufen|We go ice _ in winter.
skate [park]|Skatepark|We meet at the skate _ after school.
arts and [crafts]|Kunsthandwerk|She loves arts and _.
mountain [biking]|Mountainbiken|We go mountain _ every summer.
inline [skating]|Inlineskaten|You need a helmet for inline _.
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
sport|Sport|My favourite _ is tennis.
tournament|Turnier|Eight teams play in the _.
golf|Golf|You hit a small white ball in _.
basketball|Basketball|He is tall, so he plays _.
championship|Meisterschaft|We won the school _.
penalty|Elfmeter, Strafe|He scored from the _.
pitch|Spielfeld|The players run onto the _.
hockey|Hockey|You play _ with a stick.
rugby|Rugby|You play _ with an egg-shaped ball.
compete|an einem Wettkampf teilnehmen|Ten teams _ for the cup.
tennis|Tennis|You need a racket to play _.
bat|Schläger (Baseball), Fledermaus|You hit the ball with a _.
defeat|besiegen|We want to _ the other team.
opponent|Gegner, Gegnerin|My _ is taller and stronger.
trophy|Pokal|The winner holds up the _.
tackle|angreifen, angehen|He tried to _ the player.
defender|Verteidiger, Verteidigerin|A _ must stop the other team.
loser|Verlierer, Verliererin|A good _ says well done.
striker|Stürmer, Stürmerin|The _ scored two goals.
whistle|Pfeife|The referee has a _.
referee|Schiedsrichter, Schiedsrichterin|The _ shows him the red card.
volleyball|Volleyball|We play _ on the beach.
lacrosse|Lacrosse|_ is an old game from North America.
American [football]|American Football|American _ players wear helmets.
racket|Schläger|You need a _ to play tennis.
spectator|Zuschauer, Zuschauerin|Every _ stood up and clapped.
badminton|Badminton|You play _ over a net.
sports [centre]|Sportzentrum|We play badminton at the sports _.
snooker|Snooker|You play _ on a big green table.
world [championship]|Weltmeisterschaft|She won the world _ in judo.
ice [hockey]|Eishockey|Ice _ is very popular in Canada.
stopwatch|Stoppuhr|The coach has a _ in his hand.
## Sport und Fitness
pool|Becken, Billard|The _ is two metres deep.
squad|Kader, Mannschaft|The _ has twenty players.
offensive|angreifend, beleidigend|They play _ football.
[ride] a bike|Rad fahren|I can _ a bike.
fitness|Fitness|Swimming is good for your _.
go [swimming]|schwimmen gehen|We go _ in the lake.|swimming
defensive|verteidigend|The team was very _ today.
go [cycling]|Rad fahren gehen|We go _ with our new bikes.
training|Training|We have football _ on Tuesdays.
competition|Wettbewerb|She won first prize in the _.||contest
riding|Reiten|She has a horse and goes _.
fishing|Angeln|We go _ at the lake.
rally|Rallye, Kundgebung|The _ goes through the desert.
yoga|Yoga|My mum does _ on a mat.
runner|Läufer, Läuferin|The fastest _ wins.
boxing|Boxen|You need gloves for _.
marathon|Marathon|A _ is about 42 kilometres long.
skateboard|Skateboard|I do tricks on my _.
climb|klettern|Monkeys can _ trees.
wrestling|Ringen|_ is a very old sport.
workout|Training, Fitnessübung|I feel great after my _.
skiing|Skifahren|There is snow. Let’s go _.
mat|Matte|Lie down on the _.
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
athletics|Leichtathletik|She is good at _, above all at running.
gymnastics|Turnen|We do _ on the bars and mats.
wrestler|Ringer, Ringerin|The _ is very strong.
swimmer|Schwimmer, Schwimmerin|He is a strong _.
shot [put]|Kugelstoßen|He is good at the shot _.
goggles|Schwimmbrille, Schutzbrille|I can see under water with my _.
judo|Judo|In _ you wear a white suit.
track and [field]|Leichtathletik (USA)|She is on the track and _ team.
cheerleading|Cheerleading|She does _ after school.
lifeguard|Rettungsschwimmer|The _ watches the swimmers.
hammer [throw]|Hammerwerfen|The hammer _ is an old sport.
[roller] skates|Rollschuhe|I go to the park with my _ skates.
surf|surfen|I _ on the big waves.
skate|Schlittschuh laufen|In winter we _ on the lake.
injure|verletzen|Be careful or you will _ yourself.
leisure [centre]|Freizeitzentrum|There’s a pool in the leisure _.
[relay] race|Staffellauf|Four people run in a _ race.
athletics [track]|Laufbahn|We run on the athletics _.
stretching [exercise]|Dehnübung|Do a stretching _ before you run.
## Musik
[listen] to music|Musik hören|I _ to music on my phone.
sing|singen|We _ songs at the campfire.
play the [guitar]|Gitarre spielen|I can play the _.
violin|Geige|She plays the _ in an orchestra.
trumpet|Trompete|He plays the _ in a jazz band.
album|Album|Their new _ is great.
flute|Flöte|I play the _.
beat|Takt, Schlag|I like songs with a strong _.
band|Band|I play the drums in a _.
solo|Solo, allein|She sang a _ in the concert.
singing|Gesang|I like her _.
musical|Musical|We saw a _ in London.
recording|Aufnahme|This is an old _ of my voice.
tone|Ton, Klang|I don’t like his _ of voice.
guitar|Gitarre|A _ has six strings.
lyrics|Liedtext|I love the song and know the _.
concert|Konzert|My favourite band plays a _ tonight.
blues|Blues|The _ is often sad music.
jazz|Jazz|My grandpa plays the piano in a _ band.
bass|Bass|He plays the _ in our band.
tune|Melodie|I can sing the _ but not the words.
opera|Oper|They sing in Italian at the _.
piano|Klavier|She plays the _.
instrument|Instrument|The piano is an _.
gospel|Gospel|They sing _ songs in the church.
verse|Strophe, Vers|The song has three _s.
vocal|Gesangs-|She has a great _ range.
rhythm|Rhythmus|Clap your hands to the _.
orchestra|Orchester|Eighty people play in the _.
musician|Musiker, Musikerin|The _ plays three instruments.
chorus|Refrain, Chor|Everyone sings the _.
choir|Chor|Forty people sing in our _.
composer|Komponist, Komponistin|Mozart was a famous _.
melody|Melodie|That is a beautiful _.
drums|Schlagzeug|He plays the _ in a band.
playlist|Playlist|I made a _ for the party.
rehearsal|Probe|The band has a _ before the concert.
hymn|Kirchenlied|We sang a _ in church.
chant|Sprechgesang|The fans have a new _.
clap|klatschen|Everyone starts to _ after the song.
jingle|Werbemelodie|I can’t stop singing that _.
saxophone|Saxofon|She plays the _ in a jazz band.
recording [studio]|Tonstudio|The band is in the recording _.
hip-[hop]|Hip-Hop|We dance to hip-_ music.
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
perform|auftreten, aufführen|We will _ our play on Friday.
trick|Trick|The magician shows us a _.
studio|Studio, Atelier|The artist works in her _.
photography|Fotografie|My hobby is _.
poetry|Dichtung|She reads and writes _.
entertainment|Unterhaltung|TV is a kind of _.
glory|Ruhm|The actors enjoyed their _.
mask|Maske|He wore a scary _.
brush|Pinsel, Bürste, bürsten|_ your teeth before you go to bed.
fairy [tale]|Märchen|“Snow White” is a fairy _.
poem|Gedicht|I wrote a _ about the moon.
actress|Schauspielerin|The _ won a prize for her film.
portrait|Porträt|She painted a _ of her dog.
costume|Kostüm|I wear a pirate _ at the party.
exhibition|Ausstellung|We saw old photos at the _.
artistic|künstlerisch|My brother is very _.
premiere|Premiere|The _ of the play is on Friday.
exhibit|ausstellen|She will _ her pictures in May.
sketch|Skizze, zeichnen|Make a quick _ first.
ballet|Ballett|She is a _ dancer.
sculpture|Skulptur|There is a stone _ in the garden.
applause|Beifall|The singer got a lot of _.
performer|Darsteller, Künstlerin|The street _ can juggle.
prop|Requisit|The crown is a _ for the play.
audition|Vorsingen, Vorsprechen|She has an _ for the musical.
[merry]-go-round|Karussell|The kids ride the _-go-round.
graffiti|Graffiti|There’s _ on the old train.
magician|Zauberer, Zauberin|The _ made a rabbit disappear.
performance|Aufführung|The _ starts at eight.||show
mural|Wandgemälde|There’s a big _ on the school wall.
collage|Collage|We made a _ from old magazines.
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
host|Gastgeber, ausrichten|The _ opened the door for us.
surprise|Überraschung|The party was a _ for my mum.
festival|Festival|We slept in a tent at the music _.
celebration|Feier|There was a big _ after the match.
invitation|Einladung|I got an _ to the wedding.
cheer|jubeln|The fans _ for their team.
balloon|Luftballon|The red _ flew up into the sky.
bonfire|großes Feuer im Freien|We sat around the _.
firework|Feuerwerkskörper|A _ goes off at midnight.
fancy [dress]|Verkleidung|Come to the party in fancy _.
fairground|Rummelplatz|There’s a big wheel at the _.
roller [coaster]|Achterbahn|The roller _ is very fast.
fairground [ride]|Fahrgeschäft|My favourite fairground _ is very fast.
## Bewegungen und Handgriffe
jump|springen|Horses can _ over a fence.
throw|werfen|_ the ball to me!
load|beladen|_ the boxes into the car.
grab|greifen, packen|_ my hand!
hop|hüpfen|Rabbits _ over the grass.
spin|sich drehen|The dancers _ on the ice.
punch|schlagen, Faustschlag|He gave the ball a hard _.
drag|ziehen, schleppen|Don’t _ the chair over the floor!
filter|filtern, Filter|_ the coffee, please.
stroke|streicheln|_ the cat gently.
twist|drehen, verdrehen|_ the lid to open the jar.
snap|schnipsen, zerbrechen|Be careful or the stick will _.
wrap|einwickeln|Let’s _ the present.
lean|sich lehnen|Don’t _ on the door.
bend|biegen, sich bücken|_ your knees.
fetch|holen|Can you _ my glasses, please?
fold|falten|_ the paper in the middle.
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
stack|stapeln|_ the chairs in the corner, please.
insert|einfügen, einwerfen|_ a coin into the machine.
swap|tauschen|Let’s _ our cards.
squeeze|drücken, auspressen|_ the lemon over the fish.
[point] at|zeigen auf|Don’t _ at people!
splash|spritzen|Don’t _ me with water!
crawl|krabbeln|The baby can _ now.
attach|befestigen, anhängen|_ the photo to your email.
nod|nicken|_ if you understand me.
stand [up]|aufstehen (vom Stuhl)|Please stand _.
wink|Zwinkern, zwinkern|She gave me a _ and smiled.
turn [round]|sich umdrehen|Turn _! He is behind you.
shrug|Schulterzucken|He just gave a _ and went away.
sit [down]|sich hinsetzen|Please sit _.
unload|ausladen|Help me to _ the car.
lie [down]|sich hinlegen|You should lie _ for an hour.
[roll] up|aufrollen, hochkrempeln|_ up your sleeves!
shiver|zittern|It’s so cold that I _.
stretch [out]|sich ausstrecken|The cat likes to stretch _ in the sun.
unwrap|auspacken|Can I _ my present now?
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
tonight|heute Abend|What’s on TV _?
[time] zone|Zeitzone|New York is in a different _ zone.
second|Sekunde|A minute has sixty _s.
half|halb|It’s _ past six.
quarter|Viertel|It’s a _ past three.
on [time]|pünktlich|Our train was on _.
darkness|Dunkelheit|I’m afraid of the _.
dawn|Morgendämmerung|The birds start to sing at _.
overnight|über Nacht|We stayed at the hotel _.
noon|Mittag|The sun is highest at _.
sunset|Sonnenuntergang|The sky is red at _.
o’[clock]|Uhr (volle Stunde)|It’s eight o’_.
at [night]|in der Nacht|Owls hunt at _.
daylight|Tageslicht|You can’t see bats in _.
sunrise|Sonnenaufgang|We got up at five to see the _.
[long] ago|vor langer Zeit|Dinosaurs lived _ ago.
at the [moment]|im Moment|I’m busy at the _.
half [past]|halb (nach der vollen Stunde)|It’s half _ six.
dusk|Abenddämmerung|It gets dark after _.
in the [evening]|am Abend|I read in the _.
clockwise|im Uhrzeigersinn|Turn the wheel _.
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
beginning|Anfang|The _ of the book is boring.
annual|jährlich|The _ festival is in June.
recently|kürzlich|I moved here _, in May.
prior|vorherig|You don’t need any _ knowledge.
existing|vorhanden|We can use the _ chairs.
forever|für immer|I want to stay here _.
ending|Ende, Schluss|The film has a happy _.
era|Ära|The Victorian _ was long ago.
weekly|wöchentlich|We have a _ test every Monday.
permanent|dauerhaft|She wants a _ job, not a summer job.
immediate|sofortig|We need _ help.
monthly|monatlich|This is a _ magazine.
initially|anfangs|_ I didn’t like the school.
contemporary|zeitgenössisch|I like _ art.
temporary|vorübergehend|It’s only a _ job for three weeks.
lately|in letzter Zeit|I haven’t seen him _.
sudden|plötzlich|There was a _ noise.
lifetime|Lebenszeit|It’s the chance of a _.
rapid|schnell, rasant|The _ growth of cities is a problem.
upcoming|bevorstehend|I’m nervous about the _ exam.
decade|Jahrzehnt|A _ is ten years.
instant|sofortig, Augenblick|It was an _ success.
frequent|häufig|He is a _ visitor to this café.
meanwhile|inzwischen|I cooked. _ Dad set the table.
formerly|früher|The café was _ a bank.
continuous|ununterbrochen|There was a _ noise all night.
delayed|verspätet|The train is _ by an hour.
simultaneously|gleichzeitig|You can’t talk and listen _.
sometime|irgendwann|Let’s meet _ next week.
timeline|Zeitstrahl|Put the kings on the _.
duration|Dauer|What’s the _ of the flight?
deadline|Abgabetermin|The _ for the project is Friday.
eternal|ewig|He promised her _ love.
nowadays|heutzutage|_ everybody has a phone.
someday|eines Tages|_ I will visit New York.
these [days]|zurzeit, heutzutage|These _ most people have a phone.
period of [time]|Zeitspanne|It was a short period of _.
fortnight|vierzehn Tage|We stayed for a _: two whole weeks.
the day after [tomorrow]|übermorgen|The test is the day after _.
tomorrow [morning]|morgen früh|We leave tomorrow _.
the day before [yesterday]|vorgestern|She called the day before _.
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
mist|leichter Nebel|There is _ over the lake.
icy|eisig, vereist|Careful, the road is _.
blizzard|Schneesturm|We couldn’t drive in the _.
chilly|frisch, kühl|It’s _ today. Take a jacket.
misty|neblig|It was a _ morning.
puddle|Pfütze|The child jumps into a _.
snowflake|Schneeflocke|A _ fell on my nose.
drizzle|Nieselregen|It’s only a light _.
heatwave|Hitzewelle|There was a _ in July.
sunbathing|Sonnenbaden|_ can be bad for your skin.
raincoat|Regenmantel|Wear your yellow _.
suntan|Sonnenbräune|She came back with a _.
hailstone|Hagelkorn|A _ broke our window.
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
agricultural|landwirtschaftlich|This is an _ area.
cattle|Rinder|The cowboy watches the _.
breed|züchten|They _ horses on this farm.
goat|Ziege|A _ gives milk and has a beard.
wheat|Weizen|Flour is made from _.
barn|Scheune|The cows sleep in the _.
shepherd|Schäfer|The _ looks after his sheep.
goose|Gans|A _ is bigger than a duck.
harvest|Ernte|The apple _ is in September.
tractor|Traktor|The farmer drives a _.
greenhouse|Gewächshaus|We grow tomatoes in the _.
herd|Herde|I saw a _ of elephants.
agriculture|Landwirtschaft|Most people here work in _.
crop|Feldfrucht, Ernte|Rice is an important _ in Asia.
calf|Kalb|The cow has a little _.
fertile|fruchtbar|The ground here is very _.
hen|Henne|The _ sits on her eggs.
shear|scheren|The farmers _ the sheep in May.
farmland|Ackerland|There’s good _ near the river.
allotment|Schrebergarten|Grandpa grows beans on his _.
dairy [farm]|Milchbauernhof|There are fifty cows on the dairy _.
guinea [pig]|Meerschweinchen|My guinea _ loves carrots.
litter [tray]|Katzenklo|I clean the litter _ every day.
## Wilde Tiere
bull|Bulle|The _ has big horns.
trap|Falle|The mouse is in the _.
lion|Löwe|The _ is the king of the animals.
tiger|Tiger|A _ has black stripes.
rat|Ratte|The _ ran under the house.
creature|Wesen, Tier|A strange _ lives in the lake.
horn|Horn, Hupe|A goat has two _s.
elephant|Elefant|An _ has a long nose.
monkey|Affe|The _ eats a banana.
snake|Schlange|A _ has no legs.|snake
shark|Hai|A _ has very sharp teeth.
prey|Beute|The eagle looks for its _.
sanctuary|Schutzgebiet|The elephants live in a _.
crow|Krähe|A _ is a clever black bird.
dinosaur|Dinosaurier|T. rex was a big _.
whale|Wal|The blue _ is the biggest animal.
predator|Raubtier|The lion is a _.
flock|Schwarm, Schafherde|A _ of birds flew over the house.
camel|Kamel|A _ can live in the desert.
wild|wild|A lion is a _ animal.
bear|Bär|A big brown _ eats fish and honey.
gill|Kieme|Fish breathe with their _s.
gorilla|Gorilla|A _ is a very big ape.
beaver|Biber|A _ builds dams in the river.
moose|Elch|A _ stood in the middle of the road.
paw|Pfote|The cat has a white _.
dolphin|Delfin|A _ is a clever sea animal.
fox|Fuchs|A _ has red fur and a long tail.
pigeon|Taube|A _ sat on my car.
leopard|Leopard|A _ has black spots.
rhino|Nashorn|A _ has a horn on its nose.
zebra|Zebra|A _ is black and white.
poisonous|giftig|Don’t eat it! It’s _.
giraffe|Giraffe|A _ has a very long neck.
furry|pelzig, flauschig|Our cat is small and _.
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
moth|Motte|A _ flew into the lamp.
cub|Tierjunges|The lion has a little _.
octopus|Krake|An _ has eight arms.
extinct|ausgestorben|Dinosaurs are _.
roam|umherstreifen|Wolves _ through the forest.
iceberg|Eisberg|The ship hit an _.
mammal|Säugetier|A whale is a _, not a fish.
raccoon|Waschbär|A _ looks for food in the bin.
bison|Bison|Many _ lived on the plains.
reptile|Reptil|A snake is a _.
animal [home]|Tierheim|We got our cat from the animal _.
hippo|Nilpferd|The _ sleeps in the river.
ferret|Frettchen|My _ sleeps all day.
tusk|Stoßzahn|An elephant has two _s.
iguana|Leguan|The _ sits in the sun all day.
sea [lion]|Seelöwe|The sea _ plays with a ball.
[adapt] to|sich anpassen|Animals _ to the cold.
blue [whale]|Blauwal|The blue _ is the biggest animal.
polar [bear]|Eisbär|Polar _s live in the Arctic.
grizzly [bear]|Grizzlybär|A grizzly _ can catch fish.
orang-[utan]|Orang-Utan|The orang-_ has red hair.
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
robin|Rotkehlchen|The _ has a red breast.
eagle|Adler|The _ is the bird of the USA.
bug|Käfer, Programmfehler|There’s a _ on your shirt!
nest|Nest|The bird sits in its _.
turtle|Schildkröte|A _ carries its house.||tortoise
swan|Schwan|A _ is a big white bird.
sting|stechen, Stich|A bee can _ you.
shrimp|Garnele|_s live in the sea.
worm|Wurm|The bird eats a _.
lizard|Eidechse|A _ is lying on the warm stone.
mosquito|Mücke|A _ bit me last night.
beetle|Käfer|A _ is a small, hard insect.
wasp|Wespe|There’s a _ in my juice!
beak|Schnabel|The parrot has a big _.
jellyfish|Qualle|Don’t touch the _!
germ|Keim|Wash your hands. There are _s on them.
flamingo|Flamingo|A _ stands on one leg.
dragonfly|Libelle|A blue _ flew over the pond.
ladybird|Marienkäfer|A _ is red with black spots.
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
plain|Ebene, schlicht|I like _ white T-shirts.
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
creek|Bach (USA)|We played in the _ behind the house.
dirt|Schmutz, Erde|There’s _ on your shoes.
canal|Kanal|The boat goes along the _.
oak|Eiche|An _ is a very old, strong tree.
desert|Wüste|There is a lot of sand in the _.
grain|Getreide, Korn|The farmer sells his _.
dam|Staudamm|They built a _ across the river.
rocky|felsig|The beach is very _.
mud|Schlamm|The pig is lying in the _.
shore|Ufer|The boat came back to the _.
cliff|Klippe|Don’t go near the edge of the _!
cave|Höhle|The bear sleeps in a _.
jungle|Dschungel|Tigers live in the _.
trunk|Baumstamm, Kofferraum|The _ of the oak is very thick.
pond|Teich|There are ducks on the _.
wilderness|Wildnis|Bears live in the _.
reservoir|Stausee|The _ is almost empty.
bark|Rinde, bellen|Our dog _s at the postman.
swamp|Sumpf|Alligators live in the _.
daisy|Gänseblümchen|A _ is white and yellow.
wood[land]|Waldgebiet|We walked through the wood_.
plateau|Hochebene|The village is on a high _.
glacier|Gletscher|The _ is getting smaller every year.
landscape|Landschaft|Scotland has a beautiful _.
coastline|Küste, Küstenlinie|The _ is full of rocks.
birch|Birke|A _ has a white trunk.
thorn|Dorn|A rose has _s.
hillside|Hang|Sheep stand on the _.
sunflower|Sonnenblume|The _ is taller than me.
seaweed|Seetang|There’s a lot of _ on the beach.
tulip|Tulpe|_s come from Holland.
wetland|Feuchtgebiet|Many birds live in this _.
acorn|Eichel|The squirrel hides an _.
thorny|dornig|Roses are _.
nature [trail]|Naturlehrpfad|We walked along the nature _.
wildlife [park]|Wildpark|We saw deer in the wildlife _.
coastal [path]|Küstenweg|We walked along the coastal _.
highland [cow]|Hochlandrind|A highland _ has long hair.
coral [reef]|Korallenriff|Many fish live near the coral _.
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
protection|Schutz|Bees need our _.
[global] warming|Erderwärmung|The ice melts because of _ warming.
damage|Schaden|The storm caused a lot of _.
resource|Ressource|Water is an important _.
destruction|Zerstörung|The fire caused a lot of _.
[wind] turbine|Windrad|A _ turbine makes electricity.
consumption|Verbrauch|We must cut our water _.
nature [reserve]|Naturschutzgebiet|You can’t hunt in a nature _.
reduce|verringern|We must _ our plastic waste.
conservation|Artenschutz, Naturschutz|Animal _ is important.
radiation|Strahlung|The sun’s _ can hurt your skin.
[climate] change|Klimawandel|The ice melts because of _ change.
environmental|Umwelt-|Plastic is an _ problem.
planet|Planet|Earth is our home _.
destroy|zerstören|Fires _ large forests.
consequence|Folge, Konsequenz|Every mistake has a _.
packaging|Verpackung|There’s too much plastic _.
shortage|Mangel|There’s a water _ in summer.
consume|verbrauchen|We _ too much energy.
[carbon] footprint|CO2-Fußabdruck|Flying makes your _ footprint bigger.
toxic|giftig|This plant is _. Don’t touch it.
organic|biologisch|This farm sells _ vegetables.
ash|Asche|The volcano covered the town in _.
poison|Gift|The snake has a strong _.
flame|Flamme|The _ of the candle is small.
sustainability|Nachhaltigkeit|_ is important for our future.
recycling|Recycling|Put the bottle in the _ bin.
extinction|Aussterben|Tigers are in danger of _.
single-[use]|Einweg-|We don’t buy single-_ plastic.
footprint|Fußabdruck|I saw a _ in the snow.
groundwater|Grundwasser|The _ is clean here.
[fossil] fuel|fossiler Brennstoff|Oil is a _ fuel.
pollution|Verschmutzung|Cars cause air _.
sustainable|nachhaltig|Trains are a _ way to travel.
reusable|wiederverwendbar|Take a _ bottle with you.
drinking [water]|Trinkwasser|Don’t waste drinking _.
rainwater|Regenwasser|We collect _ for the garden.
[greenhouse] gas|Treibhausgas|CO2 is a _ gas.
ecosystem|Ökosystem|A lake is a small _.
renewable|erneuerbar|Wind is a _ kind of energy.
emission|Ausstoß|We must cut the _ of CO2.
conserve|schonen, erhalten|We must _ water.
coal|Kohle|They burn _ to make electricity.
atmosphere|Atmosphäre|CO2 goes into the _.
food [chain]|Nahrungskette|Plants start the food _.
pollute|verschmutzen|Cars _ the air.
disaster|Katastrophe|The flood was a _.
hydropower|Wasserkraft|_ comes from rivers.
solar [energy]|Solarenergie|Our house uses solar _.
natural [resource]|Bodenschatz|Oil is a natural _.
low-[emission]|schadstoffarm|This is a low-_ car.
eco-[friendly]|umweltfreundlich|This soap is eco-_.
litter [picking]|Müllsammeln|Our class goes litter _ in spring.
upcycle|aus Altem Neues machen|We _ old jeans into bags.
throwaway [cup]|Wegwerfbecher|Don’t buy a throwaway _.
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
body|Körper|Swimming is good for your _.
thumb|Daumen|A hand has four fingers and a _.
sense|Sinn|A dog has a good _ of smell.
chin|Kinn|His beard covers his _.
physically|körperlich|The job is _ hard.
ankle|Knöchel|I can’t walk. I hurt my _.
breathing|Atmung|Listen to your _.
cheek|Wange|She kissed him on the _.
palm|Handfläche, Palme|There’s a big _ tree on the beach.
waist|Taille|He wears a belt round his _.
flesh|Fleisch (Körper)|The knife cut into his _.
fist|Faust|He hit the table with his _.
organ|Organ, Orgel|The heart is an important _.
lung|Lunge|He has a problem with his left _.
consciousness|Bewusstsein|She lost _ for a minute.
forehead|Stirn|She has hair on her _.
beard|Bart|Santa Claus has a long white _.
jaw|Kiefer|My _ hurts when I eat.
spine|Wirbelsäule|Sit straight. It’s good for your _.
elbow|Ellbogen|My arm hurts at the _.
scar|Narbe|Harry has a _ on his forehead.
rib|Rippe|He broke a _ when he fell.
fingerprint|Fingerabdruck|The police found a _ on the glass.
eyebrow|Augenbraue|He raised one _.
body [language]|Körpersprache|His body _ shows that he is angry.
moustache|Schnurrbart|My uncle has a black _.
wrinkle|Falte|Grandpa has a _ on his forehead.
eyelash|Wimper|You have an _ on your cheek.
fingernail|Fingernagel|She painted every _ red.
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
uniform|Uniform|The police officer wears a _.
shoe|Schuh|I’ve lost my left _.
hoodie|Kapuzenpullover|I wear a grey _.
boot|Stiefel, Kofferraum|My left _ is wet.
slippers|Hausschuhe|I wear _ at home.
jeans|Jeans|My _ are too short.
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
glove|Handschuh|I can only find one _.
vest|Unterhemd, Weste|Wear a yellow _ on your bike.
sock|Socke|There’s a hole in my _.
blouse|Bluse|Mum wears a white _ to work.
apron|Schürze|I wear an _ when I cook.
tights|Strumpfhose|She wears _ under her skirt.
swimsuit|Badeanzug|I wear a _ at the pool.
slipper|Hausschuh|The dog has my _!
swimwear|Badesachen|Don’t forget your _.
beanie|Mütze|I wear a _ in winter.
T-[shirt]|T-Shirt|I wear a T-_ in summer.
wellies|Gummistiefel|Put on your _. It’s raining.
dressing [gown]|Bademantel|Put on your dressing _.
flip-[flops]|Flipflops|I wear flip-_ at the beach.
sunhat|Sonnenhut|Wear a _ on the beach.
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
style|Stil|I like your new _.
silk|Seide|Her dress is made of _.
luxury|Luxus|A long bath is pure _ for me.
slim|schlank|She is tall and _.
make-[up]|Schminke|She doesn’t wear make-_.
elegant|elegant|She wore an _ black dress.
stunning|umwerfend|You look _ in that dress!
wool|Wolle|This jumper is made of _.
outfit|Outfit|I need a new _ for the party.
necklace|Halskette|She has a gold _ around her neck.
tattoo|Tätowierung|My uncle has a _ on his arm.
jewellery|Schmuck|Rings and chains are _.||jewelry
pearl|Perle|She found a _ in the shell.
bracelet|Armband|She wears a _ on her arm.
tan|Bräune|She came home with a _.
fashionable|modisch|She always wears _ clothes.
perfume|Parfüm|This _ smells of roses.
stripe|Streifen|My T-shirt has a red _.
hairstyle|Frisur|Do you like my new _?
earring|Ohrring|I lost an _.
crop [top]|bauchfreies Oberteil|She wears a crop _ in summer.
## Gute Gefühle
happy|glücklich|It’s my birthday. I am so _!|happy
feeling|Gefühl|Winning is a great _.
proud|stolz|You won! I am _ of you.
feel|fühlen|I _ sick after the bus ride.
excited|aufgeregt vor Freude|I am so _ about the trip!
appreciate|schätzen, dankbar sein für|I really _ your help.
surprised|überrascht|I was _ by the party.
laugh|lachen|We _ about his joke.
emotional|gefühlvoll, emotional|It was an _ moment.
confidence|Selbstvertrauen|You need more _.
smile|lächeln|Please _ for the photo!
glad|froh|I’m _ that you are here.
pleasure|Vergnügen|It’s a _ to meet you.
hopefully|hoffentlich|_ it will be sunny tomorrow.
relief|Erleichterung|What a _! You’re safe.
pride|Stolz|She showed her medal with _.
sensitive|empfindlich|I have very _ skin.
mood|Laune|He is in a bad _ today.
happiness|Glück|Money can’t buy _.
inspiration|Inspiration|Nature is my _.
grateful|dankbar|I’m _ for your help.
joy|Freude|She jumped for _.
romance|Romanze, Liebesgeschichte|I like films with a little _.
satisfied|zufrieden|I got a good mark and I’m _.
confident|selbstbewusst|She is _ and speaks clearly.
peaceful|friedlich|It’s very _ by the lake.
emotion|Gefühl|Love is a strong _.
comfort|trösten|I _ my sister when she cries.
excitement|Aufregung|The kids were full of _.
satisfaction|Zufriedenheit|He smiled with _.
paradise|Paradies|This island is a real _.
laughter|Lachen|We heard _ from the garden.
passionate|leidenschaftlich|He is _ about football.
inspiring|inspirierend|Her speech was really _.
enthusiasm|Begeisterung|He plays with a lot of _.
inspire|inspirieren|Good teachers _ their pupils.
delight|Freude|She opened the present with _.
relieved|erleichtert|I was _ that nobody was hurt.
thankful|dankbar|I’m _ for your help.
amazed|erstaunt|I was _ by her talent.
ambition|Ehrgeiz, Ziel|It’s my _ to be a doctor.
enthusiastic|begeistert|The fans were very _.
hopeful|zuversichtlich|I’m _ that we will win.
bravery|Tapferkeit|The soldier got a medal for _.
be [interested] in|sich interessieren für|You should be _ in your future.
proud [of]|stolz auf|I’m very proud _ you.
be [lucky]|Glück haben|You must be _ to win this game.
[fond] of|gern mögen|I’m very _ of my grandma.
## Schlechte Gefühle
sad|traurig|She is crying. She is _.|sad
tired|müde|I am _. I want to go to bed.|tired
afraid|ängstlich|Don’t be _ of the dog. It’s nice.
angry|wütend|Dad is _. I broke his phone.|angry
nervous|aufgeregt|I have a test today. I am _.
bored|gelangweilt|There is nothing to do. I am _.
worried|besorgt|Mum is _ when I come home late.
mad|verrückt, wütend|My dad was _ at me.
cry|weinen|Babies _ when they are hungry.
scared|verängstigt|I’m _ of spiders.
lonely|einsam|I miss my friends. I feel _.
shock|Schock|The news was a big _.
jealous|eifersüchtig|He is _ of her new bike.
worry|sich Sorgen machen|Don’t _! Everything will be OK.
fear|Angst|She has a _ of spiders.
upset|aufgebracht, bestürzt|She cried. She was very _.
shame|Scham, Schande|He looked down in _.
confused|verwirrt|I don’t understand. I’m _.
anxiety|Angst, Sorge|Exams fill him with _.
horror|Entsetzen, Horror|She looked at the spider in _.
desperate|verzweifelt|He was _ and asked for help.
awkward|peinlich, unangenehm|There was an _ silence.
shocked|schockiert|I was _ when I saw the price.
panic|Panik|Stay calm! Don’t _!
disappointed|enttäuscht|I was _ because we lost.
anger|Wut|His face was red with _.
burden|Last|Don’t carry this _ alone.
tension|Spannung|You could feel the _ in the room.
uncomfortable|unbequem, unwohl|These shoes are very _.
embarrassing|peinlich|I fell off my chair. How _!
scream|schreien|I _ when I see a spider.
tragedy|Tragödie|The accident was a _.
guilt|Schuld|His face showed his _.
shocking|schockierend|It was a _ story.
anxious|ängstlich, besorgt|I feel _ before a test.
suspicious|misstrauisch|The policeman looked _.
miserable|elend|I felt _ after the match.
unhappy|unglücklich|Why are you so _?
hatred|Hass|There was _ in his eyes.
disappointment|Enttäuschung|The match was a big _.
furious|wütend|Dad was _ about the broken window.
frustration|Frust|He threw the pen in _.
sigh|seufzen|Why do you _? Are you sad?
distress|Kummer, Not|The ship was in _.
terrified|in Panik|I was _ of the big dog.
sadness|Traurigkeit|She felt great _ when he left.
exhausted|erschöpft|I was _ after the marathon.
frustrated|frustriert|It doesn’t work! I’m so _.
overwhelmed|überfordert, überwältigt|I feel _ by all this work.
envy|beneiden|I _ you! What a great holiday.
ashamed|beschämt|I lied and now I feel _.
embarrassed|verlegen|My face was red. I was _.
annoyed|genervt|He is always late. I’m _.
helpless|hilflos|I felt _ without my phone.
frightening|beängstigend|The storm was really _.
loneliness|Einsamkeit|Old people often know _.
heartbreaking|herzzerreißend|The end of the film was _.
hurtful|verletzend|That was a _ comment.
[worry] about|sich sorgen um|Don’t _ about me!
envious|neidisch|I’m _ of your new bike.
be [afraid]|Angst haben|Don’t be _ of the dark.
frighten|erschrecken|Did I _ you?
get [scared]|Angst bekommen|I get _ in the dark.
homesick|heimwehkrank|I miss my family. I feel _.
be [ashamed] of|sich schämen für|Don’t be _ of your mistakes.
be [homesick]|Heimweh haben|You can be _ at a summer camp.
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
medical|medizinisch|He needs _ help.
cure|heilen|The doctors could _ the disease.
severe|schwer, heftig|He had a _ headache.
painful|schmerzhaft|The broken leg was very _.
clinical|klinisch|The doctor did some _ tests.
wound|Wunde|The nurse cleaned the _.
healthcare|Gesundheitswesen|My mum works in _.
clinic|Klinik|She works at a small _.
healing|Heilung|_ takes time.
awake|wach|I can’t sleep. I’m still _.
diagnosis|Diagnose|The doctor told us the _.
surgeon|Chirurg, Chirurgin|The _ operated on his knee.
dose|Dosis|Don’t take a second _ today.
heal|verheilen|The cut on my hand will _ soon.
diabetes|Diabetes|He has _ and can’t eat much sugar.
pale|blass|You look _. Are you ill?
recover|sich erholen|You need sleep to _.
medication|Medikamente|Take your _ after lunch.
tablet|Tablette, Tablet|I read books on my _.
pill|Tablette|Take one _ after breakfast.
prescription|Rezept (vom Arzt)|You need a _ for this medicine.
fever|Fieber|He is very hot. He has a _.||temperature
sore|wund, schmerzend|I have a _ throat.
unconscious|bewusstlos|The man was _ after the accident.
epidemic|Epidemie|There was a flu _ last winter.
faint|ohnmächtig werden|I _ when I see blood.
vaccine|Impfstoff|The _ protects you from flu.
choke|sich verschlucken, ersticken|Eat slowly or you will _.
obese|stark übergewichtig|The vet says our cat is _.
wellbeing|Wohlbefinden|Sleep is good for your _.
ache|Schmerz, schmerzen|My legs _ after the run.
first [aid]|Erste Hilfe|We learned first _ at school.
emergency [call]|Notruf|She made an emergency _.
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
emergency [service]|Rettungsdienst|Call the emergency _s!
emergency [room]|Notaufnahme (USA)|We took him to the emergency _.
ice [pack]|Kühlpack|Put an ice _ on your knee.
tweezers|Pinzette|Take out the splinter with _.
[recover] from|sich erholen von|She must _ from the flu.
emergency [worker]|Rettungskraft|The emergency _ was very quick.
safety [pin]|Sicherheitsnadel|Close the bandage with a safety _.
rescuer|Retter, Retterin|The _ pulled him out of the water.
seasick|seekrank|I always get _ on boats.
allergic [to]|allergisch gegen|I’m allergic _ cats.
stomach [ache]|Bauchschmerzen|I’ve got a stomach _.
## Sucht, Seele, Behinderung
drug|Droge|Heroin is a dangerous _.
mental|psychisch, geistig|_ health is important.
depression|Depression|She got help for her _.
[mental] health|seelische Gesundheit|Talking helps your _ health.
stress|Stress|Exams give me a lot of _.
suffer|leiden|Many people _ from headaches.
smoke|rauchen|Don’t _! It’s bad for you.
blind|blind|He is _. He can’t see.
disabled|behindert|He is _ and uses a wheelchair.
psychological|psychisch|Stress is a _ problem.
syndrome|Syndrom|My cousin has Down _.
depressed|niedergeschlagen|He is always sad. He feels _.
addiction|Sucht|Gambling can become an _.
trauma|Trauma|The war was a _ for the children.
autism|Autismus|My brother has _.
stressful|stressig|Exam week is always _.
deaf|taub|She is _. She can’t hear.
overweight|übergewichtig|The doctor says I am _.
wheelchair|Rollstuhl|She can’t walk. She uses a _.
addicted|süchtig|He is _ to computer games.
counselling|psychologische Beratung|He gets _ at school.
self-help [group]|Selbsthilfegruppe|He goes to a self-help _.
paralympic|paralympisch|She is a _ swimmer.
sign [language]|Gebärdensprache|She talks to him in sign _.
support [worker]|Betreuer, Betreuerin|My support _ helps me at school.
addicted [to]|süchtig nach|He is addicted _ computer games.
wheelchair [user]|Rollstuhlfahrer|There’s a ramp for wheelchair _s.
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
berry|Beere|You can’t eat this red _.
cabbage|Kohl|Sauerkraut is made from _.
ginger|Ingwer|I put _ in my tea.
pea|Erbse|A _ is small, round and green.
peanut|Erdnuss|Tim is allergic to _s.
raspberry|Himbeere|A _ is a small pink fruit.
lime|Limette|Put some _ in your water.
broccoli|Brokkoli|_ is a green vegetable.
cinnamon|Zimt|I like apple pie with _.
spinach|Spinat|Popeye eats _.
groceries|Lebensmittel, Einkäufe|Carry the _ into the kitchen, please.
mushroom|Pilz|Some of these are poisonous. Don’t eat that _.
blackberry|Brombeere|_ jam is my favourite.
lettuce|Kopfsalat|There is _ in my burger.
mango|Mango|A _ is sweet and juicy.
melon|Melone|A _ is big, round and juicy.
celery|Sellerie|I put _ in the soup.
blueberry|Heidelbeere|A _ is small and blue.
cauliflower|Blumenkohl|_ is a white vegetable.
pecan|Pekannuss|Do you like _ pie?
clove|Nelke (Gewürz)|A _ smells like Christmas.
lentil|Linse|A _ is a tiny brown bean.
orange [juice]|Orangensaft|I drink orange _ for breakfast.
grocery [store]|Lebensmittelgeschäft (USA)|The grocery _ is open until ten.
sweetcorn|Mais|There’s _ in the salad.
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
crisp|Kartoffelchip|Can I have a _?
yummy|lecker|This cake is _!
caramel|Karamell|This chocolate has _ in it.
marshmallow|Marshmallow|We roast _s over the fire.
gingerbread|Lebkuchen|We bake _ in December.
apple [pie]|Apfelkuchen|I love hot apple _ with ice cream.
[chewing] gum|Kaugummi|No _ gum in class!
muffin|Muffin|I had a chocolate _.
lollipop|Lutscher|The child licks a red _.
junk [food]|ungesundes Essen|Don’t eat so much junk _.
snack [bar]|Imbiss|We ate chips at the snack _.
whipped [cream]|Schlagsahne|I’d like cake with whipped _.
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
food|Essen, Lebensmittel|Pizza is my favourite _.
pizza|Pizza|I want a _ with cheese.|pizza
butter|Butter|I put _ on my toast.|butter
soup|Suppe|I eat my _ with a spoon.|soup
sandwich|Sandwich|I take a cheese _ to school.
dairy|Milch-, Milchprodukte|I don’t eat _ products.
burger|Burger|I eat a _ with chips.
toast|Toast|I have _ and jam for breakfast.
sushi|Sushi|_ is made with rice and fish.
spaghetti|Spaghetti|I love _ with tomato sauce.
edible|essbar|Are these mushrooms _?
noodle|Nudel|A long _ fell on the floor.
fast [food]|Fast Food|Fast _ isn’t very healthy.
tofu|Tofu|Vegetarians often eat _.
mayonnaise|Mayonnaise|Chips with _, please.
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
hot [dog]|Hotdog|He ate a hot _ at the game.
macaroni|Makkaroni|We had _ with cheese.
porridge|Haferbrei|She eats _ for breakfast.
kebab|Döner|I had a _ for lunch.
risotto|Risotto|_ is made with rice.
heavy [cream]|Schlagsahne (USA)|You need heavy _ for this cake.
omelette|Omelett|You need three eggs for an _.
margarine|Margarine|I put _ on my bread.
cream [cheese]|Frischkäse|A bagel with cream _, please.
plantain|Kochbanane|We fried a _ in the pan.
lasagne|Lasagne|My dad makes the best _.
flatbread|Fladenbrot|We ate _ with vegetables.
dried [fruit]|Trockenobst|I put dried _ in my cereal.
fried [egg]|Spiegelei|I had a fried _ on toast.
peanut [butter]|Erdnussbutter|He loves peanut _ sandwiches.
roast [beef]|Roastbeef|We have roast _ on Sundays.
soy [milk]|Sojamilch|I drink soy _ because I’m vegan.
maple [syrup]|Ahornsirup|I eat pancakes with maple _.
mashed [potatoes]|Kartoffelbrei|I like fish with mashed _.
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
cola|Cola|Can I have a _, please?
mug|Becher|I drink coffee from a big _.
beverage|Getränk|Tea is a hot _.
sip|Schluck|Can I have a _ of your drink?
thirst|Durst|After the run I had a great _.
smoothie|Smoothie|I made a banana _.
refill|auffüllen|You can _ your bottle here.
fizzy|sprudelnd|I don’t like _ water.
hot [chocolate]|heißer Kakao|I drink hot _ in winter.
mineral [water]|Mineralwasser|A bottle of mineral _, please.
drinking [fountain]|Trinkbrunnen|There’s a drinking _ in the park.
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
fill|füllen|_ the pot with water.
grill|grillen|We _ sausages in the garden.
mixture|Mischung|Pour the _ into the pan.
peel|schälen|_ the potatoes first.
combine|kombinieren|_ the eggs and the milk.
flour|Mehl|Bread is made of _ and water.
dip|eintauchen|_ the bread in the soup.
chop|klein schneiden|_ the onions with a knife.
melt|schmelzen|_ the butter in a pan.
packet|Päckchen|I bought a _ of crisps.
herb|Kraut (Gewürz)|Basil is a _.
crust|Kruste|I don’t eat the _ of the bread.
mustard|Senf|I eat my sausage with _.
fry|braten|You can _ the fish in oil.
vinegar|Essig|The British put _ on their chips.
boil|kochen (Wasser)|You must _ the eggs for six minutes.
ingredient|Zutat|Flour is an _ for bread.
soak|einweichen|_ the beans in water.
drip|tropfen|The ice cream will _ on your shirt.
crispy|knusprig|I like my bacon _.
teaspoon|Teelöffel|Add a _ of sugar.
grate|reiben|_ the cheese over the pasta.
tablespoon|Esslöffel|You need one _ of oil.
cooking [oil]|Speiseöl|Put some cooking _ in the pan.
baking [powder]|Backpulver|Add some baking _.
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
buffet|Büfett|You can eat as much as you like at the _.
eat [out]|essen gehen|We eat _ once a month.
bartender|Barkeeper|The _ makes great drinks.
main [course]|Hauptgericht|I’ll have fish for my main _.
[takeaway]|Essen zum Mitnehmen|I’m too tired to cook. Let’s get a _.
dress [code]|Kleiderordnung|There’s a dress _ in this restaurant.
caterer|Partyservice|The _ brings the food at six.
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
station|Bahnhof, Station|The train leaves the _ at ten.
centre|Zentrum|The shops are in the _ of the town.
shop|Geschäft|You can buy bread in this _.||store
arena|Arena|The concert is in a big _.
mall|Einkaufszentrum (USA)|We go to the _ on Saturdays.
metro|U-Bahn (USA, Paris)|We took the _ to the Eiffel Tower.
casino|Kasino|You must be 18 to go to a _.
[swimming] pool|Schwimmbad|We swim in the _ pool.
bench|Bank zum Sitzen|We sit on a _ in the park.
lounge|Wartehalle, Aufenthaltsraum|We waited in the airport _.
salon|Salon|She works in a hair _.
bakery|Bäckerei|The bread from this _ is great.||baker's, bakers
kindergarten|Kindergarten (USA)|My brother is in _.
[post] office|Post|I buy stamps at the _ office.
zoo|Zoo|We saw lions at the _.
lost and [found]|Fundbüro (USA)|Ask at the lost and _.
high [street]|Hauptstraße (Geschäfte)|There’s a bakery in the high _.
[police] station|Polizeiwache|The thief is at the _ station.
building|Gebäude|The town hall is a big _.
public [building]|öffentliches Gebäude|The library is a public _.
capital [city]|Hauptstadt|Rome is the capital _ of Italy.
[town] hall|Rathaus|The mayor works in the _ hall.
supermarket|Supermarkt|We buy our food at the _.
fountain|Brunnen|There is water in the _.
post [box]|Briefkasten|Put the letter in the post _.
[department] store|Kaufhaus|You can buy everything in a _ store.
fire [station]|Feuerwache|The red trucks are at the fire _.
city [hall]|Rathaus (USA)|The mayor’s office is in city _.
showroom|Ausstellungsraum|The cars are in the _.
parking [lot]|Parkplatz (USA)|The parking _ is full today.
ticket [hall]|Schalterhalle|We meet in the ticket _.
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
information [desk]|Auskunft|Ask at the information _.
nursing [home]|Pflegeheim|My great-grandma lives in a nursing _.
archway|Torbogen|Walk through the _ into the garden.
tourist [office]|Touristeninformation|Get a map at the tourist _.
clock [tower]|Uhrenturm|Big Ben is a famous clock _.
tourist information [centre]|Touristeninformation|Is there a tourist information _?
recreation [centre]|Freizeitzentrum|We play table tennis at the recreation _.
petrol [station]|Tankstelle|We need petrol. Is there a petrol _?
launderette|Waschsalon|I wash my clothes at the _.
car [showroom]|Autohaus|New cars stand in the car _.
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
straight|gerade|Draw a _ line.
opposite|gegenüber|The bank is _ the school.
direct|direkt, leiten|Is there a _ train to London?
crossing|Kreuzung|Stop at the _.||crossroads, intersection
over [there]|da drüben|The toilets are over _.
roundabout|Kreisverkehr|Cars drive in a circle at a _.
location|Ort, Lage|The hotel is in a great _.
path|Weg, Pfad|Walk along the _ through the woods.
direction|Richtung|You are going in the wrong _.
distance|Entfernung|The _ to London is 50 miles.
nearby|in der Nähe|Is there a supermarket _?
upwards|aufwärts|The path goes _.
get [lost]|sich verlaufen|Take a map or you will get _.
turn [left]|links abbiegen|Turn _ at the church.
downwards|abwärts|The road goes _ to the sea.
on the [corner]|an der Ecke|The bank is on the _.
signpost|Wegweiser|The _ shows the way to the lake.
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
transportation|Beförderung, Verkehrsmittel (USA)|Buses are cheap _.
tram|Straßenbahn|The _ runs through the city.
rush|eilen, Eile|Don’t _! We have time.
helicopter|Hubschrauber|A _ can land on a roof.
fleet|Flotte|The company has a _ of ships.
harbour|Hafen|Many ships are in the _.||harbor, port
[air]craft|Luftfahrzeug|This _craft can carry 300 people.
vessel|Schiff|The _ was full of fish.
cargo|Fracht, Ladung|The ship carries _.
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
airline|Fluggesellschaft|Which _ do you fly with?
freight|Fracht|The train carries _.
pier|Seebrücke, Anleger|We walked along the _.
submarine|U-Boot|A _ can go deep under the sea.
conductor|Schaffner, Dirigentin|The _ checks our tickets.
on [board]|an Bord|Welcome on _!
means of [transport]|Verkehrsmittel|The bus is a cheap means of _.
ticket [office]|Fahrkartenschalter|Buy your ticket at the ticket _.
cable [car]|Seilbahn|We took the cable _ up the mountain.
[rush] hour|Hauptverkehrszeit|Trains are full in the _ hour.
cancel|absagen, streichen|They had to _ the flight.
fare|Fahrpreis|The bus _ is two pounds.
commute|pendeln|Many people _ to work by train.
bus [lane]|Busspur|Don’t park in the bus _!
delay on the [line]|Zugverspätung|There’s a delay on the _.
underground [train]|U-Bahn-Zug|We took the underground _ to the museum.
sailing [boat]|Segelboot|He has a small sailing _.
shuttle [bus]|Pendelbus|A shuttle _ takes you to the hotel.
rowing [boat]|Ruderboot|We took a rowing _ on the lake.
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
license|Führerschein, Lizenz (USA)|Can I see your driver’s _?
[driving] licence|Führerschein|You need a _ licence to drive a car.
truck|Lastwagen (USA)|The _ carries heavy boxes.||lorry
rear|hinterer, Rück-|The _ light is broken.
bumper|Stoßstange|There’s a sticker on the _.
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
caravan|Wohnwagen|We go on holiday with our _.
bonnet|Motorhaube|Open the _ and look at the engine.
back [seat]|Rücksitz|The dog sits on the back _.
electric [car]|Elektroauto|We have a new electric _.
headlight|Scheinwerfer|One _ is broken.
speed [limit]|Tempolimit|The speed _ is 50 here.
windscreen|Windschutzscheibe|There’s ice on the _.
truck [driver]|Lkw-Fahrer|My uncle is a truck _.
moped|Moped|You need a licence for a _.
charging [point]|Ladesäule|Is there a charging _ for the car?
roadworks|Straßenbauarbeiten|There are _ on the way to town.
campervan|Wohnmobil|They sleep in their _.
steering [wheel]|Lenkrad|Hold the steering _ with two hands.
[zebra] crossing|Zebrastreifen|Cross the road at the _ crossing.
motorway|Autobahn|Cars drive very fast on the _.||highway, freeway
lorry|Lastwagen|The _ carries wood.||truck
driver’s [license]|Führerschein (USA)|She got her driver’s _ at sixteen.
tow [truck]|Abschleppwagen|The tow _ took our car away.
driverless [car]|selbstfahrendes Auto|The driverless _ stops by itself.
## Stadt und Land
city|Großstadt|London is a very big _.
town|kleine Stadt|We live in a small _.
village|Dorf|Only 200 people live in our _.
crowded|überfüllt|The bus is _. I can’t sit down.
area|Gegend|There are no shops in this _.
local|örtlich, einheimisch|The _ shop sells fresh bread.
district|Bezirk|This is the richest _ of the city.
international|international|We go to an _ school.
construction|Bau|The _ of the bridge took two years.
central|zentral|Our hotel is very _.
crowd|Menschenmenge|There was a big _ at the concert.
western|westlich|Cologne is in _ Germany.
noise|Lärm|I can’t sleep because of the _.
northern|nördlich|Hamburg is in _ Germany.
facilities|Einrichtungen|The town has great sports _.
southern|südlich|Naples is in _ Italy.
urban|städtisch|Trams are typical of _ areas.
eastern|östlich|Dresden is in _ Germany.
architecture|Architektur|I like the modern _ of this city.
regional|regional|We buy _ food.
resident|Bewohner, Bewohnerin|Every _ got a letter from the city.
rural|ländlich|There are few buses in _ areas.
factory|Fabrik|This _ makes cars.
worldwide|weltweit|The band is famous _.
infrastructure|Infrastruktur|Good roads are part of the _.
residential|Wohn-|This is a quiet _ area.
overseas|in Übersee|He works _.
coastal|Küsten-|It’s a small _ town.
countryside|ländliche Gegend|There are many farms in the _.
metropolitan|großstädtisch|Berlin is a _ area.
suburb|Vorort|We live in a _ outside the city.
inhabited|bewohnt|This island is not _.
slum|Elendsviertel|Many poor people live in this _.
overcrowded|überfüllt|The bus is always _ in the morning.
inhabitant|Einwohner, Einwohnerin|Every _ of the village knows her.
ghost [town]|Geisterstadt|Nobody lives in this ghost _.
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
travelling|Reisen|I love _ by train.
[travel] insurance|Reiseversicherung|You should buy _ insurance for your trip.
voyage|Seereise|The _ to America took weeks.
[return] ticket|Hin- und Rückfahrkarte|A _ ticket takes you there and back.
adapter|Adapter|You need an _ in England.
[travel] agency|Reisebüro|You can book a trip at a _ agency.
recommend|empfehlen|Can you _ a good hotel?
tourism|Tourismus|Many people in Spain live from _.
currency|Währung|The euro is the _ in Germany.
destination|Reiseziel|Our holiday _ is Greece.
visa|Visum|You need a _ for this country.
reservation|Reservierung|I have a _ for two nights.
city [break]|Städtereise|We had a city _ in Paris.
brochure|Broschüre|The hotel has a nice _.
special [offer]|Sonderangebot|There’s a special _ for families.
leaflet|Faltblatt|Take a _ about the museum.
exchange [student]|Austauschschüler|Our exchange _ is from Spain.
travel [guide]|Reiseführer|The travel _ has good maps.
gap [year]|Auszeitjahr nach der Schule|He worked on a farm in his gap _.
holiday [flat]|Ferienwohnung|The holiday _ has two bedrooms.
packing [list]|Packliste|Write a packing _ for the trip.
holiday [cottage]|Ferienhäuschen|We rent a holiday _ by the sea.
penknife|Taschenmesser|You can’t take a _ on a plane.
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
[hand] luggage|Handgepäck|My _ luggage is very small.
arrival|Ankunft|We called Mum after our _.
land|landen, Land|We _ in London at six.
delay|Verspätung|The train has a _ of 20 minutes.
passenger|Fahrgast|Every _ needs a ticket.
departure|Abfahrt|The _ is at nine from platform two.
customs|Zoll|They checked our bags at _.
take [off]|abheben, ausziehen|The plane will take _ in ten minutes.
boarding|Einsteigen, Boarding|_ starts at gate five.
aisle|Gang (im Flugzeug)|I want a seat on the _.
check [out]|auschecken|We must check _ at ten.
non-[stop]|ohne Halt|It’s a non-_ flight to New York.
final [call]|letzter Aufruf|This is the final _ for flight 12.
jet [lag]|Jetlag|After the long flight I had jet _.
unpack|auspacken|We _ our bags at the hotel.
window [seat]|Fensterplatz|I’d like a window _, please.
stopover|Zwischenstopp|We had a _ in Dubai.
boarding [pass]|Bordkarte|Show your boarding _, please.
flight [attendant]|Flugbegleiter|The flight _ brings us water.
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
room [service]|Zimmerservice|We ordered pizza from room _.
hostel|Herberge|We slept in a cheap _.
campfire|Lagerfeuer|We sit around the _ and sing.
base [camp]|Basislager|The climbers are at base _.
guest [house]|Pension|We stayed in a small guest _.
front [desk]|Rezeption (USA)|Ask for the key at the front _.
camping [mat]|Isomatte|I sleep on a camping _.
## Am Meer
beach|Strand|We build sandcastles on the _.
sunglasses|Sonnenbrille|I wear _ in the sun.
[life] jacket|Schwimmweste|Wear a _ jacket on the boat.
deck|Deck|We sat on the _ of the ship.
shell|Muschel|I found a pretty _ on the beach.
cruise|Kreuzfahrt|We went on a _ around Italy.
sailor|Seemann|The _ works on a big ship.
surfing|Surfen, Wellenreiten|He goes _ every weekend.
bikini|Bikini|She wears a _ at the beach.
seaside|Küste, Meer|We spent a day at the _.
lighthouse|Leuchtturm|The _ shows ships the way.
canoe|Kanu|We went down the river in a _.
diver|Taucher, Taucherin|The _ saw a shark.
promenade|Promenade|Let’s walk along the _.
seawater|Meerwasser|_ is salty.
coastguard|Küstenwache|The _ helped the sailors.
snorkel|Schnorchel|You need a mask and a _.
seafront|Strandpromenade|There are ice cream shops on the _.
high [tide]|Flut|At high _ the beach is gone.
swimming [trunks]|Badehose|He wears swimming _ at the pool.
low [tide]|Ebbe|At low _ you can walk to the island.
[sun]cream|Sonnencreme|Put _cream on your nose.
sunburn|Sonnenbrand|I have a _ on my back.
sandcastle|Sandburg|We built a _ on the beach.
seaside [town]|Badeort|Brighton is a seaside _.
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
entry|Eintritt, Eintrag|_ is free for children.
compass|Kompass|A _ shows you where north is.
photograph|Foto, fotografieren|This is an old _ of the town.
hike|Wanderung|We went on a long _ in the hills.
attraction|Attraktion|The tower is a famous _.
scenery|Landschaft (Aussicht)|I love the wild _ of Ireland.
observatory|Sternwarte|You can see the stars from the _.
wander|umherstreifen|We _ through the old streets.
hiking|Wandern|We go _ in the mountains.
backpack|Rucksack|I carry my things in a _.
traveller|Reisender, Reisende|The _ carried a heavy bag.||traveler
opening [times]|Öffnungszeiten (z. B. Museum)|Check the opening _ of the museum.
living history [village]|Freilichtmuseum|They bake bread in the living history _.
tour [guide]|Reiseleiter|The tour _ speaks German.
audio [guide]|Audioguide|The audio _ tells you about the castle.
[fun]fair|Jahrmarkt|We ate candy at the _fair.
climber|Kletterer, Kletterin|The _ reached the top of the mountain.
souvenir|Andenken|I bought a _ in London.
binoculars|Fernglas|I watch birds with my _.
visitor [centre]|Besucherzentrum|You can get a map at the visitor _.
tourist [trap]|Touristenfalle|The shop is a tourist _.
whale [watching]|Walbeobachtung|We went whale _ in Canada.
zip [line]|Seilrutsche|The zip _ goes over the river.
hitchhike|trampen|It can be dangerous to _.
selfie [spot]|Selfie-Stelle|This bridge is a great selfie _.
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
Britain|Großbritannien (kurz)|_ has a king.
[United] Kingdom|Vereinigtes Königreich|Scotland is part of the _ Kingdom.
British|britisch|The pound is _ money.
capital|Hauptstadt|Paris is the _ of France.
population|Bevölkerung|The _ of London is nine million.
county|Grafschaft|Kent is a _ in England.
Norman|Normanne, normannisch|The _s built many castles.
isle|Insel|The _ of Man is a small island.
loch|See (Schottland)|A monster lives in the _, people say.
Scandinavia|Skandinavien|The Vikings came from _.
[Union] Jack|britische Flagge|The _ Jack is red, white and blue.
[Industrial] Revolution|Industrielle Revolution|The _ Revolution started in Britain.
fish and [chips]|Fisch mit Pommes|We ate fish and _ on the pier.
[national] anthem|Nationalhymne|They sing the _ anthem before the match.
Great [Britain]|Großbritannien|London is the capital of Great _.
Commonwealth|Commonwealth|Canada is a member of the _.
pub|Kneipe|They drink beer in a _.
Celt|Kelte, Keltin|The _s lived in Britain before the Romans.
pub [quiz]|Kneipenquiz|There’s a pub _ every Tuesday.
postbox|Briefkasten|Put the letter in the red _.
double-decker [bus]|Doppeldecker|I sat on top of the double-decker _.
Anglo-[Saxon]|Angelsachse, angelsächsisch|They found an Anglo-_ ring.
stately [home]|Herrenhaus|We visited a stately _ in Kent.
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
Hogmanay|Silvester in Schottland|They dance in the streets at _.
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
Mexican|mexikanisch, Mexikaner|Tacos are _ food.
cowboy|Cowboy|The _ rides a horse and wears a big hat.
sheriff|Sheriff|The _ wears a star.
patriotic|patriotisch|He has a flag. He is very _.
pledge|Versprechen, Treueschwur|Some pupils say the _ every morning.
prom|Abschlussball|She wears a long dress to the school _.
dime|10-Cent-Münze|A _ is ten cents.
diner|Schnellrestaurant (USA)|We ate burgers in an American _.
drive-[in]|Autokino|We watched a film at the drive-_.
rodeo|Rodeo|The cowboy rides a bull at the _.
cheerleader|Cheerleader|The _ dances at the football game.
cornbread|Maisbrot|We eat _ with chili.
powwow|Fest der Native Americans|They dance at the _.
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
settlement|Siedlung|This was the first _ in the area.
migrant|Migrant, Migrantin|A _ moves to another country.
migration|Migration, Wanderung|The film is about _.
bilingual|zweisprachig|She speaks German and Turkish. She is _.
migrate|auswandern, umherziehen|Birds _ to the south in autumn.
multicultural|multikulturell|London is a _ city.
Amish|die Amischen|The _ live without cars.
emigrate|auswandern|They want to _ to Canada.
immigrate|einwandern|Many people _ to the USA.
## Siedler und Ureinwohner
[gold] rush|Goldrausch|Many people came in the _ rush of 1849.
[Native] American|Ureinwohner, Ureinwohnerin (USA)|A _ American chief spoke to the settlers.
independence|Unabhängigkeit|India won its _ in 1947.
settle|sich niederlassen|Many farmers wanted to _ in the West.
buffalo|Bison|The Sioux hunted the _.
tribe|Stamm|The Sioux are a Native American _.
pioneer|Pionier, Pionierin|The _ went west in a wagon.
wagon|Planwagen|The family travelled west in a _.
rifle|Gewehr|The hunter carries a _.
explorer|Entdecker, Entdeckerin|Captain Cook was a famous _.
Navajo|Navajo|The _ live in Arizona and New Mexico.
[Pilgrim] Fathers|Pilgerväter|The _ Fathers came on the Mayflower.
descendant|Nachfahre, Nachfahrin|He is a _ of the king.
settler|Siedler, Siedlerin|The first _ built a wooden house.
trading [post]|Handelsposten|They sold fur at the trading _.
Inuit|Inuit|The _ live in the cold north.
log [cabin]|Blockhütte|The settlers lived in a log _.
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
allegiance|Treue|They pledge _ to the flag.
abolish|abschaffen|Lincoln wanted to _ slavery.
movement|Bewegung|Dr King led the civil rights _.
southerner|Südstaatler, Südstaatlerin|A _ comes from the south of the USA.
penal [colony]|Strafkolonie|Australia was once a penal _.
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
prairie [dog]|Präriehund|A prairie _ lives under the ground.
# Die Welt
## Länder
Germany|Deutschland|Berlin is the capital of _.
Canada|Kanada|Toronto is a big city in _.
China|China|Beijing is in _.
France|Frankreich|Paris is in _.
Russia|Russland|Moscow is in _.
Japan|Japan|Tokyo is in _.
Israel|Israel|Jerusalem is in _.
Mexico|Mexiko|Tacos come from _.
Italy|Italien|Rome is in _.
Iran|Iran|_ is a country in Asia.
Spain|Spanien|Madrid is in _.
Brazil|Brasilien|Rio is in _.
Pakistan|Pakistan|Cricket is popular in _.
Egypt|Ägypten|The pyramids are in _.
Iraq|Irak|His parents come from _.
Vietnam|Vietnam|Rice grows in _.
Greece|Griechenland|Athens is in _.
Indonesia|Indonesien|_ has thousands of islands.
Poland|Polen|Warsaw is in _.
Switzerland|die Schweiz|Zurich is in _.
Sweden|Schweden|Stockholm is in _.
Syria|Syrien|Damascus is in _.
Ukraine|die Ukraine|Kyiv is in _.
Argentina|Argentinien|They dance the tango in _.
Thailand|Thailand|We flew to _ in winter.
Austria|Österreich|Vienna is in _.
Afghanistan|Afghanistan|Kabul is in _.
Belgium|Belgien|Brussels is in _.
Norway|Norwegen|Oslo is in _.
Portugal|Portugal|Lisbon is in _.
Denmark|Dänemark|Copenhagen is in _.
Lebanon|Libanon|Beirut is the capital of _.
Finland|Finnland|_ has many lakes.
Jamaica|Jamaika|Reggae music comes from _.
Hungary|Ungarn|Budapest is the capital of _.
Bulgaria|Bulgarien|We went to the beach in _.
Morocco|Marokko|It’s hot in _ in summer.
Romania|Rumänien|He was born in _.
Croatia|Kroatien|Zagreb is in _.
Serbia|Serbien|Belgrade is the capital of _.
Somalia|Somalia|_ is in East Africa.
Lithuania|Litauen|Her family comes from _.
Kosovo|Kosovo|My friend’s family is from _.
Slovakia|Slowakei|Bratislava is the capital of _.
Albania|Albanien|My friend was born in _.
Mexico [City]|Mexiko-Stadt|Mexico _ is very big.
Eritrea|Eritrea|His family comes from _.
South [Korea]|Südkorea|K-pop comes from South _.
Czech [Republic]|Tschechien|Prague is in the Czech _.
## Sprachen und Nationalitäten
German|Deutsch|People in Berlin speak _.
language|Sprache|English is a world _.
foreign|ausländisch|Spanish is a _ language for me.
Asian|asiatisch|I love _ food.
Greek|griechisch, Griechisch|We ate at a _ restaurant.
Korean|koreanisch|I love _ food.
Dutch|niederländisch|_ people often ride bikes.
Israeli|israelisch|She is an _ singer.
Arab|arabisch, Araber|He has many _ friends.
Brazilian|brasilianisch|The _ team won the cup.
Swedish|schwedisch|_ winters are long.
[mother] tongue|Muttersprache|My _ tongue is German.
Swiss|schweizerisch|_ chocolate is famous.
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
Egyptian|ägyptisch|The museum has _ statues.
Ukrainian|ukrainisch|My classmate speaks _.
Thai|thailändisch|_ food can be very hot.
Iranian|iranisch|My neighbour is _.
Syrian|syrisch|_ bread is very good.
Nigerian|nigerianisch|She loves _ music.
Arabic|Arabisch|You write _ from right to left.
Portuguese|Portugiesisch|People speak _ in Brazil.
Hindu|Hindu|A _ prays in a temple.
Danish|dänisch|She speaks _ with her grandma.
Hungarian|ungarisch|_ is a difficult language.
nationality|Staatsangehörigkeit|What is your _? I’m French.
Hawaiian|hawaiianisch|She wore a _ shirt.
Romanian|rumänisch|His mum teaches him _.
foreigner|Ausländer, Ausländerin|A _ asked me the way.
English-[speaking]|englischsprachig|Australia is an English-_ country.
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
Pacific|Pazifik|The _ is the biggest ocean.
province|Provinz|Ontario is a _ in Canada.
territory|Gebiet|This _ belongs to Canada.
Atlantic|Atlantik|We flew across the _.
globe|Globus|Find Africa on the _.
southeast|Südosten|Munich is in the _ of Germany.
northwest|Nordwesten|Bremen is in the _.
peninsula|Halbinsel|Italy is a _.
continent|Kontinent|Africa is a _, not a country.
Arctic|Arktis|It’s very cold in the _.
hemisphere|Erdhalbkugel|Australia is in the southern _.
equator|Äquator|It’s always hot at the _.
Antarctica|Antarktis|Penguins live in _.
overpopulation|Überbevölkerung|Too many people: _ is a problem.
square [kilometre]|Quadratkilometer|The park is one square _.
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
Aboriginal|der Ureinwohner Australiens|_ people have lived there for ages.
emu|Emu|An _ is a big bird that can’t fly.
koala|Koala|A _ sleeps in a tree all day.
platypus|Schnabeltier|A _ has a beak and lays eggs.
bushfire|Buschfeuer|A _ killed many koalas in Australia.
didgeridoo|Didgeridoo|He plays the _ at the festival.
Great Barrier [Reef]|Großes Barriereriff|We dived at the Great Barrier _.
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
famine|Hungersnot|Many people died in the _.
monsoon|Monsun|The _ brings heavy rain to India.
chai|indischer Gewürztee|We drank _ with milk and sugar.
sari|Sari|The Indian woman wears a silk _.
Zulu|Zulu|_ is a language in South Africa.
rickshaw|Rikscha|We went through Delhi in a _.
poaching|Wilderei|_ is a crime against animals.
savanna|Savanne|Lions live on the African _.
rupee|Rupie|The _ is the money in India.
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
foundation|Stiftung, Grundlage|The _ helps poor children.
colonial|kolonial|India has a long _ history.
founder|Gründer, Gründerin|She is the _ of the club.
arrow|Pfeil|Robin Hood shot an _.
legendary|legendär|Robin Hood is a _ hero.
monk|Mönch|The _ lived in a monastery.
armour|Rüstung|The knight wears heavy _.||armor
monarch|Monarch, Monarchin|The _ wears a crown.
peasant|Bauer (früher)|A _ worked for his lord.
Viking|Wikinger|The _ came to England by ship.
lord|Lord, Herr|The _ owned the land and the castle.
Saxon|Sachse, sächsisch|The _s lived in England long ago.
dungeon|Kerker|The prisoners were in the _.
Roman [Empire]|Römisches Reich|The Roman _ was very big.
drawbridge|Zugbrücke|They closed the _ at night.
## Sagen und Fabelwesen
ghost|Geist|I saw a _ in the old castle.
hero|Held|Robin Hood is a _.
legend|Sage|The _ of Robin Hood is very old.
dragon|Drache|The _ can breathe fire.
witch|Hexe|The _ flies on a broom.
mystery|Rätsel, Geheimnis|It’s still a _ who did it.
pirate|Pirat, Piratin|The _ looks for gold.
mysterious|geheimnisvoll|We heard a _ sound.
wizard|Zauberer|Merlin was a great _.
spirit|Geist (Seele)|The _ of the dead king walks at night.
magic|Zauberei|Harry Potter can do _.
giant|Riese|The _ is ten metres tall.
monster|Monster|There is a _ under my bed!
myth|Mythos|It’s only a _. It isn’t true.
fairy|Fee|The _ gave her three wishes.
dwarf|Zwerg|The _ lives in a cave.
unicorn|Einhorn|A _ has one horn.
spooky|gruselig|We told _ stories in the tent.
haunted [house]|Spukhaus|I’m afraid of the haunted _.
magic [wand]|Zauberstab|The wizard waved his magic _.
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
military|Militär, militärisch|He is in the _.
threat|Bedrohung|Climate change is a _ to us all.
mission|Einsatz, Mission|The soldiers have a new _.
navy|Marine|She works on a ship in the _.
tank|Panzer, Tank|The _ rolled through the street.
defence|Verteidigung|The wall was a good _.||defense
marine|Marinesoldat, Meeres-|He was a _ for ten years.
defend|verteidigen|The soldiers _ the castle.
commander|Befehlshaber|The _ gave an order.
capture|gefangen nehmen|They want to _ the enemy.
conflict|Konflikt|They want to solve the _.
weapon|Waffe|A gun is a dangerous _.
memorial|Denkmal|The _ is for the soldiers.
alliance|Bündnis|The two countries have an _.
treaty|Staatsvertrag|The two countries signed a peace _.
bullet|Kugel (Waffe)|The _ hit him in the leg.
invasion|Invasion|The Viking _ began in 793.
explosion|Explosion|We heard a loud _.
unity|Einheit|We celebrate German _ in October.
veteran|Veteran, Veteranin|He is a _ of the Vietnam War.
victor|Sieger|The _ marched into the city.
warrior|Krieger, Kriegerin|The _ had a long sword.
torture|Folter, foltern|_ is against human rights.
missile|Rakete (Waffe)|The _ flew over the sea.
ally|Verbündeter, Verbündete|The USA was an _ of Britain.
surrender|sich ergeben|We will fight and never _!
survivor|Überlebender, Überlebende|There was only one _ of the crash.
negotiate|verhandeln|They _ about the price.
general|General|The _ gives orders to the army.
battlefield|Schlachtfeld|Many men died on the _.
occupy|besetzen|The army tried to _ the town.
ammunition|Munition|The army had no more _.
bury|begraben|They want to _ him next to his wife.
explode|explodieren|The bomb can _ at any time.
conquer|erobern|Napoleon wanted to _ Russia.
bunker|Bunker|They hid in a _.
invade|einmarschieren in|The Romans wanted to _ Britain.
officer|Offizier, Beamter|The _ gives the soldiers an order.
catastrophe|Katastrophe|The flood was a _.
rescue [mission]|Rettungseinsatz|The rescue _ took all night.
peace [treaty]|Friedensvertrag|They signed a peace _.
prisoner of [war]|Kriegsgefangener|My great-grandpa was a prisoner of _.
aircraft [carrier]|Flugzeugträger|The aircraft _ is longer than our street.
## Verbrechen und Polizei
police|Polizei|Call the _! Someone broke in.
crime|Verbrechen|Stealing is a _.
prison|Gefängnis|The thief is in _.||jail
steal|stehlen|Don’t _ other people’s things.
thief|Dieb, Diebin|The _ took my bag.
gun|Schusswaffe|The policeman has a _.
escape|entkommen|They want to _ from prison.
murder|Mord|The police found out about the _.
investigation|Ermittlung|The _ took two years.
arrest|verhaften|The police want to _ the thief.
criminal|Straftäter, Straftäterin|The _ is in prison.
violence|Gewalt|_ is never the answer.
abuse|Missbrauch, misshandeln|You must report _ to the police.
suspect|Verdächtiger, Verdächtige|The police asked the _ questions.
assault|Überfall|The police stopped the _.
fraud|Betrug|He went to prison for _.
cop|Polizist (umgangssprachlich)|The _ stopped our car.
rob|ausrauben|They wanted to _ a bank.
sin|Sünde|Lying is a _, says my grandma.
terrorist|Terrorist, Terroristin|A _ put a bomb in the station.
victim|Opfer|The police helped the _.
investigate|ermitteln|The police _ the murder.
alarm|Alarm|The fire _ is very loud.
gang|Bande|The police stopped a _ of thieves.
inspector|Kommissar, Inspektorin|The _ asked many questions.
terrorism|Terrorismus|We must fight _.
detective|Detektiv, Detektivin|Sherlock Holmes is a _.
prisoner|Gefangener, Gefangene|The _ wants to escape.
clue|Hinweis, Spur|The detective found a _.
violation|Verstoß|It’s a _ of the rules.
corrupt|korrupt|The _ politician took money.
theft|Diebstahl|Call the police if you see a _.
robbery|Raubüberfall|The bank _ was in the news.
scam|Betrug|Don’t click on it. It’s a _!
get [away]|davonkommen, entkommen|Don’t let the thief get _!
hostage|Geisel|The robber took a _ in the bank.
convict|Sträfling|The _ ran away from prison.
kidnap|entführen|They wanted to _ the rich man’s son.
burglary|Einbruch|There was a _ in our street.
handcuffs|Handschellen|The thief wore _.
smuggle|schmuggeln|They _ drugs across the border.
hijack|entführen (Flugzeug)|They wanted to _ the plane.
crime [scene]|Tatort|Don’t touch anything at the crime _.
shoplifting|Ladendiebstahl|_ is a crime, too.
kidnapper|Entführer|The _ wanted a lot of money.
violent [crime]|Gewaltverbrechen|There’s less violent _ now.
pickpocket|Taschendieb|A _ took my phone.
## Gericht und Gesetz
[death] penalty|Todesstrafe|Some US states have the _ penalty.
law|Gesetz|Everybody must follow the _.
justice|Gerechtigkeit|We want _ for the victims.
evidence|Beweise|The police need more _.
trial|Gerichtsverhandlung|The _ of the murderer begins today.
legal|legal|In Germany it’s _ to vote at 18.
judge|Richter, Richterin|The _ sent him to prison.
authority|Behörde, Autorität|Ask the local _.
proof|Beweis|You have no _ that it was me.
attorney|Anwalt (USA)|You can speak to your _.
witness|Zeuge, Zeugin|I saw the accident. I am a _.
legislation|Gesetzgebung|We need new _ on this.
jury|Geschworene|The _ said he was guilty.
illegal|illegal|It is _ to drive without a licence.
guilty|schuldig|He did it. He is _.
innocent|unschuldig|He didn’t do it. He is _.
regulation|Vorschrift|There’s a new _ for scooters.
amendment|Zusatz zur Verfassung|The first _ is about free speech.
punishment|Strafe|The _ was two years in prison.
warrant|Haftbefehl|The police have a _ for him.
copyright|Urheberrecht|The photo has a _.
testimony|Zeugenaussage|Her _ was important.
accuse|anklagen|They _ him of murder.
court|Gericht|The judge works in a _.
release|freilassen|They will _ him from prison today.
law [court]|Gerichtshof|The trial is at the law _.
community [service]|Sozialstunden|He must do community _.
pass a [law]|ein Gesetz verabschieden|They want to pass a _ against it.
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
policy|politische Richtlinie|The school has a no-phone _.
leader|Anführer, Anführerin|Our _ tells us what to do.
official|offiziell|English is an _ language in India.
governor|Gouverneur, Gouverneurin|He is the _ of California.
federal|Bundes-|Germany is a _ republic.
politics|Politik|I am interested in _.
council|Rat|The town _ meets every month.
crisis|Krise|The country is in a deep _.
committee|Ausschuss|The _ plans the school party.
republic|Republik|The USA is a _.
administration|Verwaltung|The school _ is on the first floor.
[prime] minister|Premierminister, Premierministerin|The _ minister lives in Downing Street.
executive|leitender Angestellter|She is an _ in a big company.
senator|Senator, Senatorin|She is a _ from Texas.
democratic|demokratisch|We live in a _ country.
representative|Vertreter, Vertreterin|He is the _ of our class.
republican|Republikaner, republikanisch|The _ won in Texas.
reform|Reform|The country needs a school _.
parliament|Parlament|The British _ meets in London.
liberal|liberal|She has _ parents.
ministry|Ministerium|He works at the _ of health.
corruption|Korruption|The politician took money. That’s _.
conservative|konservativ|My uncle is very _.
constitution|Verfassung|The American _ is very old.
opposition|Opposition|The _ was against the plan.
democracy|Demokratie|In a _ people can vote.
deputy|Stellvertreter|The _ head is Mrs Jones.
wealth|Reichtum|He has great _ and five houses.
cabinet|Kabinett, Schrank|The _ meets on Wednesdays.
scandal|Skandal|The _ was in all the papers.
establish|gründen|They want to _ a new party.
citizen|Bürger, Bürgerin|She is a _ of Canada.
institution|Einrichtung|A school is a public _.
voter|Wähler, Wählerin|Every _ gets one paper.
regime|Regime|The _ was very cruel.
politician|Politiker, Politikerin|The _ gave a speech.
imperial|kaiserlich|We visited the _ palace.
elect|wählen (in ein Amt)|We _ a new president every four years.
power|Macht|The king had a lot of _.
propaganda|Propaganda|The poster is war _.
chancellor|Kanzler, Kanzlerin|The _ lives in Berlin.
monarchy|Monarchie|A country with a king is a _.
dictator|Diktator, Diktatorin|Hitler was a _.
dictatorship|Diktatur|In a _ people are not free.
economy|Wirtschaft|The _ is growing. There are more jobs.
city [council]|Stadtrat|The city _ wants more trees.
border [control]|Grenzkontrolle|We waited at the border _.
national [holiday]|Nationalfeiertag|The third of October is a national _.
colonise|kolonisieren|They wanted to _ the island.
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
ban|verbieten, Verbot|They want to _ cars in the centre.
petition|Unterschriftensammlung|Please sign our _ for a new park.
protest|protestieren|People _ against the new law.
civilian|Zivilist, zivil|Many _s died in the war.
revolutionary|revolutionär|It was a _ idea.
riot|Krawall|There was a _ in the streets.
activist|Aktivist, Aktivistin|The _ talks about the climate.
rebel|Rebell, Rebellin|The _ fought against the king.
equality|Gleichberechtigung|Women fight for _.
demonstration|Demonstration|Thousands came to the _.
campaign|Kampagne|They started a _ against smoking.
unrest|Unruhen|There was _ in the city.
equal [rights]|gleiche Rechte|They fight for equal _.
raise [awareness]|auf etwas aufmerksam machen|We want to raise _ for the problem.
protestor|Demonstrant, Demonstrantin|The _ held up a sign.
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
figure|Zahl, Figur|Look at _ two on page ten.
litre|Liter|I drink a _ of water every day.||liter
plus|plus|Two _ two is four.
measure|messen|We _ the room in metres.
minimum|Minimum, mindestens|The _ age is 16.
height|Höhe|What is the _ of the tower?
approximately|ungefähr|It takes _ an hour.
kilometre|Kilometer|I walk one _ to school.||kilometer
maximum|Maximum, höchstens|The _ is ten points.
kilo|Kilo|I bought a _ of apples.
depth|Tiefe|What’s the _ of the lake?
width|Breite|Measure the _ of the window.
angle|Winkel|A square has four right _s.
[per] cent|Prozent|Ten _ cent of a hundred is ten.
average|Durchschnitt|The _ of two and four is three.
amount|Menge, Betrag|A large _ of food was left.
add|hinzufügen, addieren|_ some salt to the soup.
increase|zunehmen|Prices _ every year.
scale|Maßstab|Look at the _ of the map.
ratio|Verhältnis|The _ of boys to girls is two to one.
parallel|parallel|The two roads are _.
infinite|unendlich|Is space _?
vertical|senkrecht|Draw a _ line.
diameter|Durchmesser|The _ of the wheel is one metre.
equation|Gleichung|Solve the _.
[square] metre|Quadratmeter|My room has twelve _ metres.
statistics|Statistik|The _ show that people live longer.
mile|Meile|A _ is about 1.6 kilometres.
inch|Zoll|An _ is about 2.5 centimetres.
chart|Diagramm|The _ shows how many people smoke.
sum|Summe|The _ of two and three is five.
ton|Tonne|The car weighs a _.
graph|Grafik, Kurve|The line in the _ goes up.
decrease|abnehmen|We hope that the numbers _ soon.
minus|minus|Ten _ three is seven.
weigh|wiegen|How much does the baby _?
horizontal|waagerecht|Hold the stick _.
calculate|berechnen|_ the area of the room.
[round] up|aufrunden|_ up to the next euro.
statistic|Statistik|This _ is from last year.
thermometer|Thermometer|The _ shows ten degrees.
kilogram|Kilogramm|One _ is a thousand grams.
square [mile]|Quadratmeile|The island is one square _.
centimetre|Zentimeter|The pen is ten _s long.
decimal [point]|Dezimalpunkt|The decimal _ is a dot in English.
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
crystal|Kristall|The ice looks like _.
leather|Leder|My shoes are made of _.
cotton|Baumwolle|My T-shirt is made of _.
bronze|Bronze|He won a _ medal.
ore|Erz|They dug for _ in the hills.
fabric|Stoff|The _ of this shirt is soft.
glue|Klebstoff|I need _ to repair the cup.
steel|Stahl|The bridge is made of _.
diamond|Diamant|There is a big _ in the ring.
copper|Kupfer|The wire is made of _.
liquid|Flüssigkeit|Water is a _.
surface|Oberfläche|The _ of the moon is grey.
material|Material|Wool is a warm _.
marble|Marmor, Murmel|The floor is made of _.
ceramic|Keramik-|She drinks from a _ cup.
cardboard|Pappe|Put it in a _ box.
emerald|Smaragd|An _ is green.
sapphire|Saphir|A _ is blue.
gemstone|Edelstein|The ring has a green _.
iron [ore]|Eisenerz|They found iron _ in the hills.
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
technique|Technik, Methode|She learned a new _.
output|Leistung, Ausgabe|The _ of the factory is high.
mechanical|mechanisch|This old watch is _.
manual|Anleitung|Read the _ first.
operator|Bediener, Vermittlung|The _ starts the machine.
[solar] panel|Solarmodul|We have a _ panel on our roof.
component|Bauteil|One _ of the phone is broken.
pump|Pumpe|My tyre is flat. I need a _.
mechanism|Mechanismus|The clock has an old _.
screw|Schraube|Turn the _ to the right.
pipe|Rohr|Water comes out of the broken _.
wireless|kabellos|I have _ headphones.
laser|Laser|A _ can cut metal.
[screw]driver|Schraubenzieher|Can I use your _driver to fix this?
blade|Klinge|The _ is very sharp.
drill|Bohrer|Make a hole in the wall with a _.
controller|Controller, Steuergerät|The _ needs a new battery.
construct|bauen, errichten|They _ bridges.
technician|Techniker, Technikerin|A _ repaired our computer.
assemble|zusammenbauen|You must _ the shelf yourself.
tyre|Reifen|My bike has a flat _.||tire
equip|ausrüsten|They _ the boat for the trip.
construction [kit]|Baukasten|He got a construction _ for his birthday.
wheelbarrow|Schubkarre|Put the stones in the _.
metal [detector]|Metalldetektor|He found a coin with his metal _.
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
server|Server|The _ is down again.
electrical|elektrisch, Elektro-|There is an _ problem in the house.
designer|Designer, Designerin|The _ drew a new dress.
programming|Programmieren|We learn _ at school.
input|Eingabe|The robot reacts to your _.
database|Datenbank|The names are in the _.
chip|Chip, Kartoffelchip|There’s a tiny _ in the card.
hardware|Hardware|The screen is part of the _.
upgrade|verbessern, Upgrade|I want to _ my computer.
[remote] control|Fernbedienung|Where is the _ control for the TV?
automatic|automatisch|The _ door opens by itself.
install|installieren|_ the program on your computer.
algorithm|Algorithmus|The _ chooses the videos for you.
drone|Drohne|The _ takes photos from the air.
system|System|The school has a new computer _.
sensor|Sensor|The door has a _. It opens by itself.
coding|Programmieren|We learn _ at school.
program|programmieren|I can _ a small robot.
function|Funktion|What is the _ of this button?
cybersecurity|IT-Sicherheit|_ is very important today.
spreadsheet|Tabellenkalkulation|Write the numbers in a _.
web-[based]|internetbasiert|It’s a web-_ program.
bionic|bionisch|She has a _ hand.
antivirus|Virenschutz-|You need an _ program.
virtual [reality]|virtuelle Realität|You need glasses for virtual _.
screensaver|Bildschirmschoner|My _ shows the sea.
[hack] into|sich einhacken in|They tried to _ into the bank.
## Weltall
star|Stern|I can see a bright _ in the sky.
moon|Mond|The _ shines at night.
launch|starten, Start|They will _ the rocket at noon.
rocket|Rakete|The _ flies to the moon.
space|Weltall|The astronaut flies into _.
earth|Erde|The _ goes around the sun.
Mercury|Merkur, Quecksilber|_ is near the sun.
Venus|Venus|_ is a very hot planet.
spacecraft|Raumfahrzeug|The _ landed on the moon.
Jupiter|Jupiter|_ is the biggest planet.
astronaut|Astronaut, Astronautin|The _ walked on the moon.
universe|Universum|There are billions of stars in the _.
motion|Bewegung (Physik)|The train is in _.
Saturn|Saturn|_ has beautiful rings.
[space]ship|Raumschiff|The astronauts live in a _ship.
satellite|Satellit|The _ goes round the earth.
alien|Außerirdischer|An _ came from another planet.
galaxy|Galaxie|The Milky Way is our _.
Mars|Mars|_ is the red planet.
gravity|Schwerkraft|Things fall down because of _.
orbit|Umlaufbahn|The satellite is in _ around the earth.
telescope|Fernrohr|I look at the moon with a _.
space [station]|Raumstation|Astronauts live on the space _.
space [travel]|Raumfahrt|Space _ costs a lot of money.
astronomer|Astronom, Astronomin|The _ found a new star.
full [moon]|Vollmond|There’s a full _ tonight.
shooting [star]|Sternschnuppe|Make a wish! A shooting _!
black [hole]|Schwarzes Loch|Nothing comes out of a black _.
space [suit]|Raumanzug|The astronaut puts on his space _.
launch [site]|Startplatz|The rocket is on the launch _.
solar [system]|Sonnensystem|There are eight planets in our solar _.
rocket [launch]|Raketenstart|We watched the rocket _ on TV.
zero [gravity]|Schwerelosigkeit|Astronauts float in zero _.
milky [way]|Milchstraße|You can see the Milky _ tonight.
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
response|Antwort, Reaktion|I got no _ to my email.
genetic|genetisch|It’s a _ disease. My dad has it too.
analysis|Analyse|The _ of the water took two days.
innovation|Neuerung|The smartphone was a great _.
reaction|Reaktion|What was her _ to the news?
oxygen|Sauerstoff|We need _ to breathe.
expert|Experte, Expertin|Ask an _ about it.
discovery|Entdeckung|The _ of America was in 1492.
sample|Probe, Muster|They took a water _.
bacteria|Bakterien|Wash your hands to kill _.
philosophy|Philosophie|My brother reads books about _.
lens|Linse (Kamera)|The camera has a good _.
aspect|Aspekt, Gesichtspunkt|We talked about every _ of the plan.
laboratory|Labor|They test the water in the _.||lab
tissue|Taschentuch, Gewebe|I need a _ for my nose.
observe|beobachten|We _ the stars at night.
psychology|Psychologie|She studies _.
fossil|Fossil|We found a _ of a dinosaur.
experimental|experimentell|It’s an _ drug.
invisible|unsichtbar|Air is _. You can’t see it.
specialist|Spezialist, Spezialistin|You should see a _.
clone|klonen|Scientists can _ sheep.
inspection|Kontrolle|The _ of the lift takes an hour.
inventor|Erfinder, Erfinderin|Edison was a famous _.
phenomenon|Phänomen|A rainbow is a natural _.
microscope|Mikroskop|You can see cells with a _.
predict|vorhersagen|Nobody can _ the future.
disadvantage|Nachteil|The high price is a _.
detect|entdecken, feststellen|The machine can _ metal.
analyse|analysieren|We _ the water in the lab.||analyze
process|Vorgang|Recycling is a long _.
structure|Aufbau, Struktur|The _ of the brain is complex.
element|Element|Gold is a chemical _.
measurement|Messung, Maß|Write down every _.
extract|Auszug|Read this _ from the book.
prediction|Vorhersage|His _ was wrong.
researcher|Forscher, Forscherin|The _ works with bacteria.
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
email|E-Mail|I’ll send you an _.
cable|Kabel|I need a _ to charge my phone.
connection|Verbindung|The Wi-Fi _ is bad here.
file|Datei|Save the _ on your computer.
print|drucken|Can you _ this page for me?
speaker|Lautsprecher|The music comes from this _.
laptop|Laptop|I do my homework on my _.
icon|Symbol|Click on the little _.
scan|scannen|_ the code with your phone.
portable|tragbar|I have a _ speaker.
dial|wählen (Telefon)|_ 112 in an emergency.
notification|Benachrichtigung|I got a _ on my phone.
screenshot|Bildschirmfoto|I took a _ of the message.
wrong [number]|falsch verbunden|Sorry, you have the wrong _.
swipe|wischen|_ to the left to see more.
phone [call]|Anruf|I must make a phone _.
screen [time]|Bildschirmzeit|My screen _ is too high.
[log] in|sich anmelden|_ in with your password.
delete|löschen|You can _ old messages.
browser|Browser|Open the page in your _.
attachment|Anhang|I sent you the photo as an _.
charger|Ladegerät|My battery is empty. Where’s my _?
voice [message]|Sprachnachricht|I left you a voice _.
text [message]|SMS, Textnachricht|Send me a text _.
touchscreen|Touchscreen|The _ doesn’t work with gloves.
charging [cable]|Ladekabel|I forgot my charging _.
wi-[fi]|WLAN|Is there free wi-_ here?
## Internet und soziale Medien
[social] media|soziale Medien|Apps for photos are _ media.
online|online|I buy my shoes _.
website|Webseite|You can find the times on our _.
search|suchen|You can _ the word on the internet.
comment|Kommentar|Someone wrote a nice _.
channel|Kanal|I watch a sports _ on TV.
info|Info|You find more _ on our website.
tag|markieren, Schild|_ your friends in the photo.
emoji|Emoji|She sent me a _ with a heart.
post|etwas posten|Think before you _ a photo.
security|Sicherheit|A good password is important for _.
internet|Internet|I look for facts on the _.
blog|Blog|She writes a _ about fashion.
influence|Einfluss|Stars have a big _ on teenagers.
user|Nutzer, Nutzerin|Every _ needs a password.
fake|gefälscht|This photo is _. It isn’t real.
chat|chatten|I _ with my friends online.
forum|Forum|I read about it in an online _.
domain|Domain|The _ ends in .com.
clip|Clip, Klammer|I watched a short _.
podcast|Podcast|I listen to a _ about football.
privacy|Privatsphäre|Close the door. I need some _.
subscription|Abo|The _ costs five euros a month.
spam|unerwünschte Mails|My inbox is full of _.
artificial|künstlich|The robot has _ intelligence.
gif|bewegtes Bildchen|She sent me a funny _.
scroll|scrollen|_ down to the end of the page.
username|Benutzername|Choose a _ and a password.
hashtag|Hashtag|Don’t forget the _ in your post.
hacker|Hacker, Hackerin|A _ stole the data.
wiki|Wiki|Our class writes a _ about animals.
firewall|Firewall|A _ protects your computer.
online [shop]|Onlineshop|I bought it in an online _.
search [engine]|Suchmaschine|Type the word into the search _.
[artificial] intelligence|künstliche Intelligenz|Chatbots use _ intelligence.
hack|hacken|Criminals can _ your account.
subscribe|abonnieren|_ to my channel!
follower|Follower|I have one new _ on my channel.
fake [news]|Falschmeldungen|Don’t believe fake _.
live [stream]|Livestream|We watched the live _ of the concert.
influencer|Influencer, Influencerin|The _ shows her new shoes.
phishing|Datenklau per Mail|_ mails want your password.
[cyber]bullying|Mobbing im Internet|Mean messages online are _bullying.
account|Konto|You need an _ to log in.
profile|Profil|My _ picture shows my dog.
chat [room]|Chatraum|Don’t give your name in a chat _.
cybercrime|Internetkriminalität|The police fight _.
data [leak]|Datenleck|There was a data _ at the bank.
## Fernsehen und Film
video|Video|We watch a funny _ online.
song|Lied|I sing my favourite _.
live|live, leben|The band plays _ on TV.
film|Film|We watch a _ at the cinema.||movie
series|Serie|This _ has ten episodes.
background|Hintergrund|You can see the sea in the _.
programme|Sendung, Programm|This is my favourite TV _.
cartoon|Zeichentrickfilm|Tom and Jerry is a _.
Hollywood|Hollywood|She wants to be a star in _.
horror [film]|Horrorfilm|The horror _ was too scary.
sound|Geräusch, Ton|I heard a strange _.
audio|Ton, Audio|The _ is too quiet.
script|Drehbuch|The actors read the _.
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
Oscar|Oscar|The film won an _.
footage|Filmmaterial|The _ shows the accident.
animation|Animation|The _ in this film is great.
spotlight|Scheinwerferlicht|She likes to be in the _.
villain|Bösewicht|The _ wants to rule the world.
superhero|Superheld, Superheldin|My favourite _ can fly.
entertain|unterhalten|The clown can _ the kids.
radio [play]|Hörspiel|We listened to a radio _.
film [star]|Filmstar|I met a film _ in Berlin.
foreground|Vordergrund|There’s a tree in the _.
subtitle|Untertitel|I watch films with English _s.
[soap] opera|Seifenoper|Grandma never misses her _ opera.
broadcast|Sendung|We listened to a live _ of the match.
thriller|Thriller|This _ is very exciting.
viewer|Zuschauer (Fernsehen)|One _ called the TV station.
presenter|Moderator, Moderatorin|The _ welcomes the guests on the show.
microphone|Mikrofon|Speak into the _.
leading [role]|Hauptrolle|She got the leading _.
special [effect]s|Spezialeffekte|The film has great special _s.
split [screen]|geteilter Bildschirm|We play on a split _.
slow [motion]|Zeitlupe|Let’s watch the goal in slow _.
comic [strip]|Comicstrip|Read the comic _ first.
speech [bubble]|Sprechblase|Write in the speech _s.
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
media|Medien|We talk about the _ in class.
logo|Logo|An apple is the _ of this company.
statement|Aussage|Is this _ true or false?
photographer|Fotograf, Fotografin|The _ takes our school photo.
marketing|Marketing|She works in _.
announce|ankündigen|They will _ the winner tonight.
journal|Zeitschrift, Tagebuch|I keep a travel _.
inform|informieren|Please _ your parents.
advertising|Werbung|The company spends a lot on _.
reporter|Reporter, Reporterin|The _ asks the singer questions.
publication|Veröffentlichung|The _ of the book is in May.
publish|veröffentlichen|They _ a new book every month.
celebrity|berühmte Person|The _ signed my T-shirt.
commentary|Kommentar (Sport)|I like the _ on TV.
layout|Gestaltung|I like the _ of this page.
censorship|Zensur|There is _ in some countries.
headline|Schlagzeile|I only read the _ of the article.
newsletter|Rundbrief|I get the school _ by e-mail.
slogan|Werbespruch|“Just do it” is a famous _.
caption|Bildunterschrift|Read the _ under the photo.
advertise|werben|They _ their shoes on TV.
advertisement|Werbung|I saw an _ for a new phone.||advert, ad
manipulate|manipulieren|Fake news can _ people.
flyer|Flyer|The _ tells you about the concert.
multimedia|Multimedia-|It’s a _ show with music.
catchy|eingängig|The song has a _ tune.
rumour|Gerücht|It’s not true. It’s only a _.||rumor
source|Quelle|Always check the _ of the news.
front [page]|Titelseite (Zeitung)|He was on the front _ of the paper.
press [officer]|Pressesprecher|The press _ answers our questions.
press [conference]|Pressekonferenz|The coach is at a press _.
brand [name]|Markenname|It’s an expensive brand _.
infographic|Infografik|The _ shows how we use water.
target [audience]|Zielpublikum|Teens are the target _.
conspiracy [theory]|Verschwörungstheorie|Don’t believe that conspiracy _.
## Bücher und Geschichten
story|Geschichte|Dad reads me a _ in bed.
writer|Schriftsteller, Autorin|The _ lives in London.
perspective|Perspektive|Tell it from the dog’s _.
fantasy|Fantasy, Fantasie|I love _ books with dragons.
narrative|Erzählung|The _ jumps back in time.
reader|Leser, Leserin|She is a fast _.
dictionary|Wörterbuch|Look up the word in a _.
character|Figur|Harry is the main _ of the book.
setting|Schauplatz|The _ of the story is London.
scene|Szene|The last _ of the film was sad.
author|Autor, Autorin|The _ writes books for children.
fiction|erfundene Geschichten|I like reading _, not facts.
novel|Roman|I am reading a _ by a British author.
plot|Handlung|The _ of the film was boring.
literary|literarisch|It’s a _ magazine.
dialogue|Dialog|Read the _ with a partner.
tale|Erzählung, Geschichte|It’s a _ about a brave girl.
quest|Suche, Heldenreise|The knight goes on a _.
imagination|Fantasie|Writers need a lot of _.
publisher|Verlag|The _ printed 1,000 books.
biography|Biografie|I read a _ of Nelson Mandela.
fictional|erfunden|Harry is a _ character.
narrator|Erzähler, Erzählerin|The _ tells the story.
storytelling|Geschichtenerzählen|She is good at _.
rhyme|Reim|“Cat” and “hat” are a _.
version|Fassung|I like the old _ of the song.
suspense|Spannung|The book is full of _.
e-[book]|E-Book|I read the e-_ on my tablet.
point of [view]|Standpunkt|From my point of _ it’s wrong.
playwright|Bühnenautor, Bühnenautorin|Shakespeare was a famous _.
glossary|Wörterverzeichnis|You find the words in the _.
audiobook|Hörbuch|We listen to an _ in the car.
turning [point]|Wendepunkt|This is the turning _ of the story.
happy [ending]|glückliches Ende|I like stories with a happy _.
non-[fiction]|Sachliteratur|I prefer non-_ to novels.
first-person [narrator]|Ich-Erzähler|The story has a first-person _.
## Post und Gespräch
look|schauen|_ at this photo!
call|anrufen|Please _ me tonight.||phone, ring
listen|zuhören|Please _ to your teacher.
message|Nachricht|Send me a _ when you are home.
contact|Kontakt, kontaktieren|Please _ me by email.
letter|Brief|I write a _ to my friend.
Dear|Liebe, Lieber (Brief)|_ Grandma, how are you?
mail|Post|There’s some _ for you.
reply|antworten, Antwort|Please _ to my email.
stamp|Briefmarke|Put a _ on the letter.
Sincerely|mit freundlichen Grüßen|_, John Miller
envelope|Briefumschlag|Put the letter in an _.
greeting|Gruß|He sent me a friendly _.
parcel|Paket|The postman brought a big _.||package
voice|Stimme|She sings with a beautiful _.
address|Adresse|What is your _? 5 Hill Street.
conversation|Gespräch|We had a long _ on the phone.
communication|Verständigung|E-mail is a fast way of _.
caller|Anrufer, Anruferin|The _ didn’t say his name.
small [talk]|Plauderei|We made small _ about the weather.
speak [up]|lauter sprechen|Speak _, please! I can’t hear you.
sender|Absender, Absenderin|The _ is my aunt.
hang [up]|auflegen|Don’t hang _! I must tell you something.
kind [regards]|viele Grüße|Kind _, Anna
language [barrier]|Sprachbarriere|The language _ was a problem.
greeting [card]|Grußkarte|I bought a greeting _.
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
agent|Agent, Vermittlerin|The actor has a new _.
journalist|Journalist, Journalistin|A _ writes for a newspaper.
chairman|Vorsitzender|He is the _ of our club.
postman|Briefträger|The _ brings the letters.
producer|Produzent, Produzentin|The film _ has a lot of money.
builder|Bauarbeiter, Bauarbeiterin|A _ builds houses.
hunter|Jäger, Jägerin|The _ saw a deer.
carpenter|Tischler, Tischlerin|A _ makes tables from wood.
developer|Entwickler, Entwicklerin|A game _ makes new games.
mechanic|Mechaniker, Mechanikerin|A _ repairs cars.
consultant|Berater, Beraterin|She works as a _.
gardener|Gärtner, Gärtnerin|A _ plants flowers.
fisher|Fischer, Fischerin|The _ goes out to sea at night.
[social] worker|Sozialarbeiter, Sozialarbeiterin|A _ worker helps families.
seller|jemand, der etwas verkauft|The ticket _ is ill today.
electrician|Elektriker, Elektrikerin|An _ repairs our lights.
dancer|Tänzer, Tänzerin|She is a famous _.
nursery [school]|Kindergarten|My brother is four. He goes to nursery _.
secretary|Sekretär, Sekretärin|The _ answers the phone.
assistant|Assistent, Assistentin|The doctor’s _ gave me a form.
baker|Bäcker, Bäckerin|A _ makes bread.
architect|Architekt, Architektin|An _ plans houses.
investor|Investor, Investorin|The _ bought the old factory.
painter|Maler, Malerin|A _ paints your walls.
treasurer|Kassenwart, Kassenwartin|The _ looks after the club’s money.
ranger|Ranger, Rangerin|The _ shows us the forest.
economist|Volkswirt, Volkswirtin|The _ talks about prices.
dentist|Zahnarzt, Zahnärztin|A _ looks after your teeth.
social [work]|Sozialarbeit|She wants to study social _.
gardening|Gartenarbeit|My grandma loves _.
tailor|Schneider, Schneiderin|A _ makes suits.
attendant|Aufsicht, Begleiter|Ask the museum _.
librarian|Bibliothekar, Bibliothekarin|The _ helps you find a book.
miner|Bergarbeiter|A _ works under the ground.
butcher|Metzger, Metzgerin|A _ sells meat.
interpreter|Dolmetscher, Dolmetscherin|The _ speaks Arabic and German.
fisherman|Fischer|The _ goes out in his boat.
caretaker|Hausmeister, Hausmeisterin|The _ repairs the school door.
programmer|Programmierer, Programmiererin|A _ writes software.
plumber|Klempner, Klempnerin|A _ repairs your shower.
pharmacist|Apotheker, Apothekerin|A _ sells medicine.
receptionist|Empfangskraft|The _ gives you your room key.
paramedic|Sanitäter, Sanitäterin|A _ comes with the ambulance.
chairperson|Vorsitzende, Vorsitzender|The _ opens the meeting.
florist|Florist, Floristin|The _ sells beautiful roses.
security [guard]|Wachmann|The security _ checks our bags.
trucker|Lkw-Fahrer (USA)|The _ drives all night.
sales [assistant]|Verkaufskraft im Laden|The sales _ helped me with the shoes.
welder|Schweißer|A _ must wear a mask.
care [worker]|Pflegekraft (Heim)|My aunt is a care _.
delivery [driver]|Lieferfahrer|The delivery _ is at the door.
bricklayer|Maurer, Maurerin|A _ builds walls.
zookeeper|Tierpfleger im Zoo|The _ feeds the lions.
beautician|Kosmetikerin|The _ does my nails.
roofer|Dachdecker|The _ repairs our roof.
childminder|Tagesmutter|The _ looks after small children.
stonemason|Steinmetz|The _ works on the old church.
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
experienced|erfahren|We are looking for an _ cook.
apprenticeship|Lehre, Ausbildung|He did an _ as a baker.
expectation|Erwartung|My _s are high.
trainee|Auszubildender, Auszubildende|I work as a _ in a bank.
internship|Praktikum|I did an _ at a garage.
CV|Lebenslauf|Send us your _ and a photo.
letter of [application]|Bewerbungsschreiben|I wrote a letter of _.
punctual|pünktlich|Always be _ for work.
voluntary [work]|ehrenamtliche Arbeit|She does voluntary _ in an old people’s home.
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
management|Leitung, Geschäftsführung|The _ wants to talk to us.
conference|Konferenz|We have a video _ at ten.
economic|wirtschaftlich|The country has _ problems.
contract|Vertrag|Sign the _ here, please.
professional|professionell, Profi|She is a _ dancer.
employment|Beschäftigung|She found _ in a factory.
safety|Sicherheit|_ comes first!
worker|Arbeiter, Arbeiterin|He is a _ in a factory.
operation|Operation, Einsatz|She needs an _ on her knee.
promotion|Beförderung|She got a _. Now she’s the boss.
agency|Agentur|She works for a travel _.
headquarters|Zentrale|The _ of the company are in Berlin.
transfer|versetzen, übertragen|They want to _ him to London.
shift|Schicht|The nurse works the night _.
labour|Arbeit, Arbeitskräfte|Child _ is illegal.
employee|Angestellte|The _ works 40 hours a week.
corporation|Konzern|The _ has offices all over the world.
signature|Unterschrift|I need your _ on this letter.
manufacturing|Herstellung|She works in car _.
unemployment|Arbeitslosigkeit|_ is high. Many have no job.
mining|Bergbau|_ was a hard job.
pension|Rente|Grandpa gets a _ every month.
retirement|Ruhestand|Grandpa enjoys his _.
wage|Lohn|He gets a low _ per hour.
partnership|Partnerschaft|The two firms have a _.
occupation|Beruf, Beschäftigung|Write your name and _ here.
practical|praktisch|I like _ work.
hire|einstellen|They want to _ ten new workers.||employ
economics|Wirtschaft (Fach)|She studies _ in Frankfurt.
salary|Gehalt|She gets a good _ every month.||wage, wages
productive|produktiv|I’m very _ in the morning.
profession|Beruf|What _ does your father have?
warehouse|Lager|The boxes are in the _.
employer|Arbeitgeber, Arbeitgeberin|My _ pays me every month.
supervisor|Vorgesetzter, Vorgesetzte|My _ checks my work.
retire|in Rente gehen|People often _ at 67.
workplace|Arbeitsplatz|My _ is a big office.
colleague|Kollege, Kollegin|I work with a nice _.
resign|kündigen|I don’t like my job. I will _.
overtime|Überstunden|I had to work _ yesterday.
start-[up]|junges Unternehmen|He works for a start-_ in Berlin.
freelance|freiberuflich|She is a _ journalist.
unemployed|arbeitslos|He lost his job. He is _.
department|Abteilung|She works in the sales _.
vocational|beruflich|He goes to a _ school.
break [time]|Pausenzeit|We play football at break _.
teamwork|Teamarbeit|Good _ makes the job easier.
workload|Arbeitspensum|My _ is too high.
building [site]|Baustelle|Wear a helmet on the building _.
staff [room]|Lehrerzimmer, Personalraum|The teacher is in the staff _.
job [centre]|Arbeitsagentur|He went to the job _.
office [manager]|Büroleiter|Ask the office _ for the key.
trade [fair]|Messe|They show new cars at the trade _.
jobless|arbeitslos|He has been _ for a year.
technical [support]|technischer Kundendienst|Call technical _.
night [shift]|Nachtschicht|Nurses often work the night _.
voluntary [year]|freiwilliges Jahr|She did a voluntary _ in a hospital.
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
financial|finanziell|They have _ problems.
dollar|Dollar|The burger costs one _.
fund|Fonds, finanzieren|They _ the project with donations.
fee|Gebühr|The school _ is very high.
gain|gewinnen, Zunahme|You can _ a lot from this.
debt|Schulden|He borrowed money and is in _.
grant|Zuschuss, gewähren|The school got a _ for tablets.
savings|Ersparnisse|I spent all my _ on a bike.
payment|Zahlung|The first _ is in May.
afford|sich leisten|I can’t _ a new car.
finance|Finanzen, finanzieren|He works in _.
invest|investieren|They _ money in new machines.
revenue|Einnahmen|The shop’s _ went up.
fortune|Vermögen|He made a _ with his app.
funding|Finanzierung|The project needs more _.
expense|Ausgabe|A new car is a big _.
mortgage|Hypothek|They have a _ on their house.
wealthy|wohlhabend|The _ man owns three houses.
earnings|Einkommen|Her _ are quite good.
wallet|Geldbeutel|My money is in my _.
deposit|Anzahlung, Kaution|We paid a _ for the flat.
penny|Penny|I don’t have a _ left.
asset|Vermögenswert|The house is their biggest _.
coin|Münze|I put a _ into the machine.
affordable|bezahlbar|We need _ flats.
purse|Portemonnaie|She took ten pounds out of her _.
transaction|Überweisung, Geschäft|The _ took two days.
owe|schulden|I _ you ten pounds.
inflation|Inflation|_ makes everything expensive.
borrow|sich leihen|Can I _ your pen, please?
debts|Schulden|He has a lot of _.
millionaire|Millionär, Millionärin|He has two million. He is a _.
bankrupt|pleite|The company is _. It has no money.
lend|verleihen|Can you _ me five euros?
investment|Geldanlage, Investition|A house is a good _.
profit|Gewinn|The shop made a big _.
free of [charge]|kostenlos|The tour is free of _.
cash [machine]|Geldautomat|Is there a cash _ near here?
prize [money]|Preisgeld|She gave the prize _ to her mum.
banknote|Geldschein|I found a _ in the street.
piggy [bank]|Sparschwein|I put a euro in my piggy _.
## Kaufen und Verkaufen
cost|kosten|How much does it _?
sell|verkaufen|We _ our old toys online.
customer|Kunde, Kundin|The _ wants to buy a coat.
deliver|liefern|They _ the pizza to our door.
service|Bedienung, Dienst|The _ in this restaurant is slow.
[price] tag|Preisschild|Look at the _ tag: 20 euros!
offer|Angebot|That’s a good _: two for one.
sales|Schlussverkauf|I bought this coat in the _.
demand|Nachfrage|There is a big _ for new phones.
supply|liefern, versorgen|They _ the town with water.
till|Kasse|Pay at the _.
sale|Schlussverkauf|I bought this cheap in the _.
purchase|Kauf, kaufen|Keep the receipt for your _.
goods|Waren|The truck brings the _ to the shop.
delivery|Lieferung|The _ comes on Friday.
consumer|Verbraucher, Verbraucherin|The _ wants low prices.
retail|Einzelhandel|He has a job in _.
client|Kunde, Klient|The lawyer talks to her _.
guarantee|Garantie|The watch has a two-year _.
auction|Auktion|The painting was sold at an _.
export|exportieren|Germany and Japan _ cars.
discount|Rabatt|Students get a _ of ten per cent.
import|importieren|We _ bananas from Ecuador.
buyer|Käufer, Käuferin|I found a _ for my bike.
manufacture|fertigen|They _ furniture here.
bargain|Schnäppchen|Only five pounds? What a _!
refund|Erstattung|It’s broken. I want a _.
receipt|Kassenbon|Keep the _ if you want to change it.
try [on]|anprobieren|Can I try _ these jeans?
vendor|Straßenverkäufer|The ice cream _ is on the beach.
retailer|Einzelhändler|The _ has ten shops.
cashier|Kassierer, Kassiererin|Pay the _, please.
production|Produktion|The _ of cars is falling.
industry|Industrie|The car _ is important for Germany.
sold [out]|ausverkauft|The tickets are sold _.
changing [room]|Umkleidekabine|The changing _ is over there.
shopping [list]|Einkaufszettel|Eggs are on the shopping _.
customer [service]|Kundendienst|Call customer _ if it’s broken.
corner [shop]|Laden an der Ecke|Buy some milk at the corner _.
car boot [sale]|Flohmarkt aus dem Kofferraum|We found this lamp at a car boot _.
wrapping [paper]|Geschenkpapier|I need wrapping _ for the gift.
gift [voucher]|Gutschein|I got a gift _ for a book shop.
flea [market]|Flohmarkt|I sell my old toys at the flea _.
# Zusammenleben
## Begrüßen und höflich sein
people|Leute|There are many _ in the street.
man|Mann|That _ is my uncle.
Mr|Herr|_ Brown is our teacher.
please|bitte|Can I have some water, _?
yes|ja|_, I like it.
thanks|danke|_ for your help!
girl|Mädchen|The _ is called Lily.
woman|Frau|That _ is my aunt.
sorry|Entschuldigung|_! I didn’t see you.
boy|Junge|The _ is called Tim.
hey|hey|_, how are you?
sir|mein Herr|Can I help you, _?
Mrs|Frau (verheiratet)|_ Miller lives next door.
hello|hallo|_! My name is Tom.||hi
Ms|Frau|_ Taylor is our new teacher.
excuse|entschuldigen, Ausrede|_ me, where is the station?
goodbye|auf Wiedersehen|_! See you tomorrow.||bye
regards|Grüße|Give my _ to your mum.
cheers|prost, danke|_! Let’s drink to Grandpa.
gentlemen|Herren|Ladies and _, welcome!
farewell|Lebewohl|We had a _ party for him.
thank [you]|danke|Thank _ for your help!
well [done]|gut gemacht|Well _! That was great.
manners|Manieren|He has good _. He says thank you.
pardon|Wie bitte?|_? I didn’t hear you.
greet|begrüßen|They _ each other with a kiss.
person|Person|She is a very nice _.
welcome|willkommen|_ to our school!
introduce|vorstellen|May I _ my wife to you?
favour|Gefallen|Can you do me a _?||favor
bow|sich verbeugen|People in Japan _ when they meet.
kindness|Freundlichkeit|Thank you for your _.
see you [later]|bis später|Bye! See you _!
your [turn]|du bist dran|It’s your _ now.
have a nice [day]|einen schönen Tag|Goodbye! Have a nice _!
goodnight|gute Nacht|_, Mum! See you tomorrow.
congratulate|gratulieren|I _ you on your birthday!
be [sorry]|leidtun|Don’t be _. It’s okay.
nice to [meet] you|schön, dich kennenzulernen|Nice to _ you, Tom!
good [luck]|viel Glück|Good _ with your test!
politeness|Höflichkeit|The British are known for their _.
shake [hands]|die Hand geben|People often shake _ when they meet.
bless [you]|Gesundheit!|Atchoo! – Bless _!
## Meinung und Entscheidungen
like|mögen|I _ chocolate.
need|brauchen|I am cold. I _ a jacket.
love|lieben|I _ my family.
believe|glauben|I don’t _ in ghosts.
hope|hoffen|I _ you feel better soon.
deal|Abmachung, Geschäft|It’s a _! Shake my hand.
pro|Argument dafür|Write down one _ and one con.
approach|Herangehensweise|That’s a new _ to the problem.
choose|auswählen|You can _ a colour.
critical|kritisch|He is very _ of the plan.
option|Möglichkeit, Wahl|Walking is a good _, too.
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
alternative|Alternative|Is there an _ to meat?
deserve|verdienen (Lob)|You worked hard. You _ a break.
resolution|guter Vorsatz|My New Year’s _ is to read more.
attitude|Einstellung|You need a positive _.
possibility|Möglichkeit|There’s only one _.
criticism|Kritik|I can’t take _ very well.
proposal|Vorschlag, Heiratsantrag|I like your _.
priority|Priorität|School is my first _.
valid|gültig, stichhaltig|Your ticket isn’t _.
logic|Logik|I don’t understand your _.
unlikely|unwahrscheinlich|It’s _ that he will come.
suggestion|Vorschlag|I have a _: let’s order pizza.
controversial|umstritten|It’s a _ topic.
logical|logisch|That’s a _ answer.
advise|raten|I _ you to see a doctor.
convince|überzeugen|You can’t _ me. I say no.
recommendation|Empfehlung|The film was a _ from my friend.
insist|bestehen auf|I _ on paying the bill.
compromise|Kompromiss|We both gave a little and found a _.
reasoning|Begründung, Denken|I can’t follow your _.
absurd|absurd|What an _ idea!
judgement|Urteil|I trust your _.
hesitate|zögern|Don’t _ to ask me.
matter|wichtig sein|Money doesn’t _ to me.
negotiation|Verhandlung|The _s took all night.
no [matter]|egal|No _ what you say, I’m going.
no [idea]|keine Ahnung|I have no _ where he is.
make up your [mind]|sich entscheiden|Come on, make up your _!
speculate|spekulieren|We can only _ about the reason.
persuasive|überzeugend|Her speech was very _.
agree [on]|sich einigen auf|We can’t agree _ a film.
in my [opinion]|meiner Meinung nach|In my _ it’s too expensive.
comment [on]|kommentieren|Please don’t comment _ my hair.
scepticism|Zweifel|I understand your _.
pros and [cons]|Vor- und Nachteile|Let’s talk about the pros and _.
## Regeln und Streit
problem|Problem|I have a _. Can you help?
fight|kämpfen|Knights _ with swords.
allow|erlauben|My parents don’t _ me to smoke.
rule|Regel|This is an important _ in our class.
secret|Geheimnis|Don’t tell anyone. It’s a _.
lie|lügen|Don’t _ to me. Tell the truth.
annoy|ärgern|Flies always _ me.
access|Zugang, Zugriff|Pupils have no _ to this room.
argue|streiten|My brothers _ about the TV.
command|Befehl|My dog knows ten _s.
forbidden|verboten|Smoking is _ in schools.
warning|Warnung|This is your last _!
apologise|sich entschuldigen|I was wrong. I want to _.||apologize
war|Krieg|Many people died in the _.
fault|Schuld, Fehler|It’s my _. I’m sorry.
blame|beschuldigen|Don’t _ me! It wasn’t my fault.
exclusive|exklusiv|It’s an _ club.
permission|Erlaubnis|You need your parents’ _.
approval|Zustimmung|I need my parents’ _.
silence|Stille|_, please!
regret|bedauern|I _ my words. I’m sorry.
admit|zugeben|I must _ that I was wrong.
exception|Ausnahme|We can make an _ for you.
deny|abstreiten|He will _ that he took the money.
pretend|so tun, als ob|I _ to be asleep.
requirement|Anforderung|English is a _ for this job.
discipline|Disziplin|You need _ to learn an instrument.
permit|erlauben|They don’t _ dogs in here.
refuse|sich weigern|I _ to eat meat.
obligation|Verpflichtung|You have no _ to buy it.
cheat|schummeln|Don’t _ in the test!
complain|sich beschweren|I want to _ about the food.
warn|warnen|I _ you: the dog bites!
prohibited|verboten|Smoking is _ here.
restriction|Einschränkung|There’s a speed _ here.
confrontation|Auseinandersetzung|I try to avoid _.
disappoint|enttäuschen|I don’t want to _ my parents.
forbid|verbieten|My parents _ me to smoke.
interrupt|unterbrechen|Don’t _ me when I’m talking.
disturb|stören|Do not _! I’m sleeping.
be [allowed] to|dürfen|You will be _ to stay longer.
make [peace]|Frieden schließen|After a fight you should make _.
house [rules]|Hausordnung|Read the house _ first.
contradict|widersprechen|Don’t _ your teacher all the time.
be [supposed] to|sollen|You may be _ to wait here.
fair [play]|faires Spiel|Our coach wants fair _.
expel|von der Schule verweisen|They may _ him from school.
criticise|kritisieren|Don’t _ everything I do!||criticize
make a [mess]|Unordnung machen|Don’t make a _ in the kitchen.
permission [slip]|Einverständniserklärung|Bring the permission _ tomorrow.
## Helfen und zusammenhalten
help|helfen|Can you _ me with my bag?
share|teilen|I _ my sandwich with my friend.
trust|vertrauen|I _ you with my secret.
respect|respektieren|We _ each other.
promise|versprechen|I _ I will be on time.
community|Gemeinschaft|Everyone in our _ helps.
include|einbeziehen|We want to _ everybody.
society|Gesellschaft|Everybody is part of our _.
involved|beteiligt|Many people were _ in the project.
union|Union, Vereinigung|The European _ has many members.
association|Verein, Verband|She works for a sports _.
benefit|Vorteil, Nutzen|What’s the _ of this plan?
aid|Hilfe (für Länder)|They sent _ to the flood victims.
responsibility|Verantwortung|A dog is a big _.
dedicated|engagiert|She’s a _ nurse.
participate|teilnehmen|Everybody can _ in the race.
assist|helfen|Can I _ you?
organisation|Organisation|UNICEF is an aid _.||organization
contribute|beitragen|Everyone should _ an idea.
contribution|Beitrag|Every small _ helps.
reward|Belohnung|The finder gets a _ of 50 euros.
praise|loben|Teachers should _ good work.
encourage|ermutigen|Good teachers _ their pupils.
charity|Wohltätigkeitsorganisation|She gives money to a _.
cooperation|Zusammenarbeit|Thanks for your _.
collective|gemeinsam|It was a _ decision.
backing|Unterstützung|The plan has the _ of the class.
integration|Integration|Learning the language helps _.
belong|gehören|These books _ to me.
courage|Mut|You need _ to tell the truth.
volunteer|Freiwillige|She works as a _ without pay.
supporter|Anhänger, Unterstützerin|He’s a _ of our team.
supportive|unterstützend|My parents are very _.
sponsor|Sponsor, Sponsorin|The _ pays for our shirts.
inclusion|Inklusion|_ means that everybody is welcome.
admire|bewundern|I _ people who help others.
[care] for|sich kümmern um|We _ for old people.
impress|beeindrucken|He wants to _ the girls.
tolerance|Toleranz|We need more _ and less hate.
social|sozial, gesellig|Humans are _ animals.
donate|spenden|I want to _ ten euros to the animal home.
donor|Spender, Spenderin|The _ gave a thousand euros.
unite|vereinen|Music can _ people.
cooperative|kooperativ|The class was very _ today.
fundraising|Spendensammeln|Our school does _ for the zoo.
cooperate|zusammenarbeiten|If we _, we can finish today.
honesty|Ehrlichkeit|_ is important in a friendship.
encouragement|Ermutigung|Thanks for your _!
integrate|integrieren|We want to _ new pupils.
tolerant|tolerant|Be _ of other people.
self-[help]|Selbsthilfe|I read a self-_ book.
organise|organisieren|We _ a party for our class.||organize
[join] in|mitmachen|Come on, _ in the game!
community [centre]|Gemeindezentrum|There’s a party at the community _.
[rely] on|sich verlassen auf|You can _ on me.
youth [worker]|Jugendarbeiter|The youth _ plays football with us.
lend a [hand]|mit anpacken|Can you lend a _ with the boxes?
first [responder]|Ersthelfer|The first _ was very calm.
## Ausgrenzung und Mobbing
hate|hassen|I _ spiders. They are terrible.
bully|mobben|It’s wrong to _ other children.
tease|necken|My brothers always _ me.
hit|schlagen|Never _ a child.
racist|rassistisch|That joke is _. It’s not funny.
gender|Geschlecht|Everybody is equal, whatever their _.
ethnic|ethnisch|Many _ groups live in London.
harm|schaden, Schaden|Words can _ people, too.
diversity|Vielfalt|Our school is proud of its _.
racial|rassisch, Rassen-|They fight against _ hatred.
disability|Behinderung|He is in a wheelchair. He has a _.
behaviour|Verhalten|His bad _ makes me angry.||behavior
discrimination|Diskriminierung|_ against women is wrong.
bias|Voreingenommenheit|The report shows a clear _.
cruel|grausam|Don’t be _ to animals!
harassment|Belästigung|She reported the _ to her boss.
insult|beleidigen|Don’t _ people!
bullying|Mobbing|We say no to _ at our school.
behave|sich benehmen|Children must _ at dinner.
threaten|bedrohen|Bullies _ smaller children.
injustice|Ungerechtigkeit|She fights against _.
isolate|isolieren, ausgrenzen|Don’t _ your classmates.
offend|kränken|I didn’t want to _ you.
prejudice|Vorurteil|“Girls can’t play football” is a _.
exclude|ausschließen|Don’t _ anyone from the game.
outsider|Außenseiter, Außenseiterin|He felt like an _.
sexism|Sexismus|“Girls can’t do maths” is _.
discriminate|diskriminieren|It’s wrong to _ against people.
provoke|provozieren|Don’t let him _ you.
stereotype|Klischee|“All Germans eat sausage” is a _.
segregated|nach Hautfarbe getrennt|Buses were _ in Alabama.
self-[respect]|Selbstachtung|Don’t lose your self-_.
hate [speech]|Hassrede|Report hate _ on the internet.
intercultural|interkulturell|We had an _ party at school.
person of [colour]|Person of Color|She is the first person of _ in this job.
non-[violent]|gewaltfrei|It was a non-_ protest.
## Glaube und Werte
church|Kirche|The _ has a tall tower.
truth|Wahrheit|Tell me the _!
God|Gott|Christians believe in _.
Jesus|Jesus|Christmas is the birthday of _.
religious|religiös|My grandma is very _.
Catholic|katholisch|The Pope is the head of the _ Church.
Islamic|islamisch|Ramadan is an _ tradition.
Islam|Islam|_ has many followers.
prayer|Gebet|She says a _ every night.
saint|Heiliger, Heilige|_ Patrick is important in Ireland.
spiritual|geistlich, spirituell|She is a very _ person.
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
bishop|Bischof|The _ wears a tall hat.
pope|Papst|The _ lives in Rome.
fate|Schicksal|It was _ that we met.
principle|Grundsatz|Telling the truth is a _ of mine.
priest|Priester, Priesterin|The _ speaks in church.
humanity|Menschheit|War is a danger to _.
devil|Teufel|The _ has two horns.
belief|Glaube|He has a strong _ in God.
pray|beten|They _ in the church.
wisdom|Weisheit|Grandpa’s _ helps me a lot.
worship|anbeten, Gottesdienst|People _ in this temple.
sacred|heilig|This mountain is _ to them.
Christianity|Christentum|_ is a world religion.
ritual|Ritual|Our evening _ is a cup of tea.
mosque|Moschee|Muslims pray in a _.
Jew|Jude, Jüdin|A _ prays in a synagogue.
Buddhist|Buddhist, buddhistisch|A _ temple is a quiet place.
Protestant|evangelisch|This is a _ church.
coffin|Sarg|They carried the _ to the grave.
devotion|Hingabe|He looks after her with _.
nun|Nonne|The _ lives in a monastery.
Buddhism|Buddhismus|_ comes from India.
Judaism|Judentum|_ is a very old religion.
fasting|Fasten|_ is part of Ramadan.
baptism|Taufe|The baby’s _ is on Sunday.
synagogue|Synagoge|The _ is next to the park.
pilgrim|Pilger, Pilgerin|The _ walked for weeks.
afterlife|Leben nach dem Tod|Many people believe in an _.
Hinduism|Hinduismus|_ is a religion in India.
Ramadan|Ramadan|Many Muslims fast in _.
Easter [bunny]|Osterhase|The Easter _ brings the eggs.
## Armut und Gesellschaft
cultural|kulturell|There are many _ differences.
shelter|Unterkunft, Schutz|Homeless people sleep in a _.
poverty|Armut|They have no money and live in _.
lifestyle|Lebensstil|She has a healthy _.
privilege|Privileg|Going to school is a _.
folk|Leute, Volks-|_ here are very friendly.
beg|betteln|Poor children _ for money in the street.
homeless|obdachlos|He is _ and sleeps in the street.
public|öffentlich|Smoking is not allowed in _ places.
private|privat|This is my _ diary. Don’t read it!
social [security]|Sozialversicherung|He gets money from social _.
living [conditions]|Lebensbedingungen|The living _ in the camp were bad.
beggar|Bettler, Bettlerin|I gave the _ some money.
welfare|Sozialhilfe|The family lives on _.
overcrowding|Überfüllung|_ is a problem in the city.
old people’s [home]|Altenheim|He lives in an old people’s _.
generation [gap]|Generationenkonflikt|There’s a big generation _.
gender [roles]|Geschlechterrollen|We talked about gender _ in class.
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
light [green]|hellgrün|I painted my room light _.
dark [blue]|dunkelblau|My coat is dark _.
## Größe und Form
long|lang|A snake is _ and thin.
big|groß|An elephant is very _.
small|klein|A mouse is very _.
short|kurz|My hair is _, not long.
round|rund|A ball is _.
tall|groß (Menschen)|He is very _, almost two metres.
deep|tief|The lake is ten metres _.
little|klein, wenig|I have a _ sister.
whole|ganz|He ate the _ cake!
high|hoch|The mountain is very _.
major|bedeutend, Haupt-|This is a _ problem.
large|groß|They live in a _ house.
main|Haupt-|What is the _ idea of the text?
low|niedrig|The chair is too _ for me.
entire|gesamt|The _ class was ill.
extra|zusätzlich|I need _ time for this.
additional|weitere, zusätzlich|We need _ help.
huge|riesig|An elephant is a _ animal.
wide|breit|The river is 100 metres _.
edge|Rand, Kante|Don’t stand on the _!
massive|massiv|The storm caused _ damage.
shape|Form|A ball has a round _.
minor|geringfügig|It’s only a _ injury.
tiny|winzig|An ant is a _ animal.
broad|breit|He has _ shoulders.
vast|riesig, weit|The desert is _.
pointed|spitz|The witch has a _ hat.
mini|Mini-, klein|We ate _ pizzas.
substantial|beträchtlich|She won a _ sum of money.
bold|fett gedruckt, mutig|The title is in _ letters.
enormous|riesengroß|A whale is _.
thin|dünn|The ice is too _. Don’t walk on it.
thick|dick|This book is very _: 900 pages.
narrow|schmal|The street is too _ for a bus.
curve|Kurve|There’s a _ in the road.
compact|kompakt|It’s a small, _ car.
shallow|flach (Wasser)|The water is _. You can stand in it.
steep|steil|The hill is very _.
oval|oval|An egg is _.
circular|kreisförmig|We sat at a _ table.
gigantic|gigantisch|We saw a _ tree.
spiky|stachelig|A hedgehog is _.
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
lower|unterer, senken|Please _ your voice.
difficult|schwierig|The test was too _ for me.||hard
safe|sicher|Wear a helmet. Then you are _.
modern|modern|Our new school is very _.
closed|geschlossen|The shop is _ on Sundays.
upper|oberer|The bedrooms are on the _ floor.
soft|weich|This pillow is very _.
internal|innerer, intern|The doctor found an _ injury.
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
unlike|anders als|_ my brother, I like fish.
latter|letzterer|I like tea and coffee, but prefer the _.
unknown|unbekannt|The call came from an _ number.
external|äußerlich, extern|Save it on an _ drive.
inner|innerer|I live in the _ city.
rough|rau|The sea is very _ today.
unusual|ungewöhnlich|She has an _ name.
smooth|glatt|A baby’s skin is very _.
outer|äußerer|He took off his _ jacket.
unexpected|unerwartet|We had an _ visitor.
useless|nutzlos|A phone without power is _.
unnecessary|unnötig|Don’t buy _ things.
unfair|unfair|That’s _! I want one, too.
beloved|geliebt|He lost his _ dog.
theoretical|theoretisch|It’s only a _ question.
incorrect|falsch|Your answer is _.
unhealthy|ungesund|Too much sugar is _.
untrue|unwahr|This story is _.
unequal|ungleich|The teams were _.
## Eigenschaften von Dingen
free|frei, kostenlos|The museum is _ on Sundays.
national|national|Football is our _ sport.
following|folgend|Answer the _ questions.
able|fähig|She is _ to speak five languages.
living|lebend|Trees are _ things.
personal|persönlich|That’s a _ question!
related|verwandt|English and German are _ languages.
specific|bestimmt, genau|Can you be more _, please?
standard|Standard, üblich|This is the _ size.
particular|bestimmt, besonderer|Do you want a _ colour?
significant|bedeutend|It was a _ change.
global|weltweit|Climate change is a _ problem.
basic|grundlegend|We learned some _ words in Turkish.
primary|Haupt-, wichtigster|Safety is our _ goal.
powerful|mächtig, stark|The car has a _ engine.
actual|tatsächlich|The _ price was higher.
famous|berühmt|Everybody knows her. She is _.
traditional|traditionell|They wear _ clothes at the wedding.
classic|klassisch, Klassiker|It’s a _ film.
fixed|fest, festgelegt|The shop has _ prices.
connected|verbunden|The two rooms are _.
numerous|zahlreich|There are _ shops here.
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
pure|rein|This ring is _ gold.
obvious|offensichtlich|It’s _ that he is lying.
essential|unbedingt nötig|Water is _ for life.
familiar|vertraut, bekannt|Your face looks _.
relevant|wichtig für das Thema|Only tell us _ facts.
extreme|extrem|The heat was _.
exact|genau|What is the _ time?
detailed|ausführlich|He gave a _ description.
visual|visuell|The teacher uses _ material.
equivalent|gleichwertig|One mile is _ to 1.6 kilometres.
universal|universell|Music is a _ language.
stable|stabil, Stall|The horse is in the _.
complicated|kompliziert|This game is too _.
everyday|alltäglich|These are my _ shoes.
ridiculous|lächerlich|You look _ in that hat!
superior|überlegen|He thinks he is _ to everyone.
odd|merkwürdig, ungerade|Three is an _ number.
efficient|effizient|This lamp is very _.
remote|abgelegen|They live in a _ village.
dramatic|dramatisch|The match had a _ end.
visible|sichtbar|The moon is _ tonight.
suitable|geeignet|This film is not _ for kids.
vital|lebenswichtig|Water is _ for plants.
genuine|echt, aufrichtig|This is a _ leather jacket.
typical|typisch|Fish and chips is a _ British meal.
valuable|wertvoll|This old painting is very _.
epic|episch|It was an _ battle.
precious|kostbar|Water is _ in the desert.
wooden|aus Holz|We sat on a _ bench.
fundamental|grundlegend|Freedom is a _ right.
steady|stetig, ruhig|Hold the ladder _.
crucial|entscheidend|This is a _ moment in the match.
sharp|scharf (Messer)|Be careful! The knife is _.
ordinary|gewöhnlich|It was just an _ day.
outdoor|im Freien|We went to an _ concert.
magical|magisch|It was a _ evening.
identical|identisch|The twins look _.
vulnerable|verletzlich|Babies are very _.
widespread|weit verbreitet|The problem is _.
endless|endlos|The road seemed _.
structural|baulich|The house has _ problems.
magnetic|magnetisch|The board is _.
realistic|realistisch|Be _! We can’t win.
deadly|tödlich|This snake is _.
convenient|praktisch, günstig|The bus stop is very _ for me.
urgent|dringend|Call me now! It’s _.
blank|leer, unbeschrieben|Take a _ sheet of paper.
alike|gleich, ähnlich|The twins look _.
beneficial|nützlich|Sport is _ to your health.
varied|abwechslungsreich|We eat a _ diet.
bizarre|bizarr|That was a _ film.
delicate|zart, empfindlich|The flowers are very _.
seasonal|saisonal|We cook with _ vegetables.
hollow|hohl|The old tree is _ inside.
optional|freiwillig|Homework is _ today.
unstable|instabil|The old ladder is _.
vague|vage, ungenau|He gave a _ answer.
fragile|zerbrechlich|Careful! The glass is _.
homemade|selbst gemacht|I love _ jam.
sticky|klebrig|The honey made my fingers _.
glowing|leuchtend|We saw two _ eyes in the dark.
noisy|laut|Our neighbours are very _.
handmade|handgemacht|This is a _ bag from Peru.
damp|feucht|My shoes are still _.
slippery|rutschig|The wet floor is _.
ready-[made]|fertig, Fertig-|I bought a ready-_ pizza.
high-[quality]|hochwertig|These are high-_ shoes.
top [secret]|streng geheim|This plan is top _.
comical|komisch|He made a _ face.
high-[tech]|hochmodern|This is a high-_ kitchen.
unhelpful|nicht hilfreich|His answer was _.
colour[less]|farblos|Water is colour_.
old-[fashioned]|altmodisch|Grandpa’s hat is old-_.
ups and [downs]|Höhen und Tiefen|Every year has its ups and _.
## Lob und Kritik
good|gut|This book is _. I like it.
great|toll|The party was _. I loved it!
bad|schlecht|The weather is _. It’s raining.
nice|nett|My teacher is very _.
beautiful|schön|What a _ picture!
worth|wert|The ring is _ a lot of money.
ugly|hässlich|I don’t like it. It is _.
quality|Qualität|The _ of the photo is bad.
interesting|interessant|I read an _ book about space.
super|super|That’s a _ idea!
terrible|schrecklich|The food was _. I felt sick.||awful, horrible
grand|großartig|They had a _ wedding.
exciting|spannend|The end of the film was _.
failure|Misserfolg|The plan was a _.
boring|langweilig|The film was so _ that I fell asleep.
perfect|perfekt|Nobody is _.
amazing|erstaunlich|What an _ trick!
wonderful|wunderbar|We had a _ evening.
lovely|reizend, schön|What a _ dress!
excellent|ausgezeichnet|Your work is _. Well done!
awesome|großartig|The concert was _!
incredible|unglaublich|What an _ story!
importance|Wichtigkeit|We learned the _ of trees.
brilliant|genial|What a _ idea!
dumb|dumm, blöd|That was a _ mistake.
ultimate|ultimativ|This is the _ burger!
outstanding|hervorragend|She is an _ student.
fantastic|fantastisch|We had a _ time in Spain.
awful|furchtbar|The food was _.
horrible|schrecklich|I had a _ dream.
insane|irrsinnig|The prices are _!
scary|gruselig|I can’t sleep after _ films.
extraordinary|außergewöhnlich|He has an _ talent.
impressive|beeindruckend|The view from the top is _.
prominent|prominent, bekannt|She’s a _ writer.
remarkable|bemerkenswert|She has a _ memory.
worthy|würdig, wert|He is a _ winner.
hilarious|urkomisch|The clown was _.
acceptable|annehmbar|Your work is _.
pleasant|angenehm|We had a _ evening.
nasty|gemein, eklig|What a _ smell!
nonsense|Unsinn|Don’t talk _!
harsh|hart, streng|The winter was _.
fascinating|faszinierend|The film about space was _.
excellence|Spitzenleistung|The school is known for its _.
spectacular|spektakulär|The view was _.
magnificent|prächtig|The king lived in a _ palace.
lame|lahm, langweilig|That’s a _ excuse.
worthless|wertlos|The old coin is _.
unpleasant|unangenehm|There is an _ smell in here.
prestige|Ansehen|The job has a lot of _.
exaggerated|übertrieben|The story is a bit _.
disgusted|angewidert|I was _ by the smell.
gloomy|düster|It was a dark and _ day.
## Aussehen
old|alt|Grandpa is 80 years _.
young|jung|She is only four. She is very _.
strong|stark|He can lift 100 kilos. He is _.
weak|schwach|I am ill and feel _.
pretty|hübsch|She is a _ girl.
cute|süß, niedlich|The puppy is so _!
gorgeous|hinreißend|You look _ in that dress!
attractive|attraktiv|She has an _ smile.
appearance|Aussehen, Auftritt|His _ has changed a lot.
handsome|gut aussehend|He is a _ young man.
bald|kahl|My grandpa is _. He has no hair.
stylish|stilvoll|That is a very _ jacket.
curly|lockig|She has long _ hair.
curl|Locke|She has a _ on her forehead.
barefoot|barfuß|We walked _ on the beach.
ponytail|Pferdeschwanz|I wear a _ for PE.
freckles|Sommersprossen|She has _ on her nose.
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
aware|bewusst|Are you _ of the danger?
careful|vorsichtig|Be _! The road is icy.
willing|bereit, gewillt|Are you _ to help?
calm|ruhig|Stay _ and call for help.
intelligence|Intelligenz|Dolphins are known for their _.
wise|weise|My grandmother is old and _.
competitive|ehrgeizig im Wettkampf|My brother is very _.
violent|gewalttätig|The film is too _ for children.
curious|neugierig|Cats are _ and look into every box.
awareness|Bewusstsein|The film creates _ of the problem.
helpful|hilfsbereit|Thank you, you are very _.
radical|radikal|She has _ ideas.
aggressive|aggressiv|The dog was very _.
reserved|zurückhaltend|She is quiet and _.
talented|begabt|She is a _ singer.
reliable|zuverlässig|He is always on time. He is _.
strict|streng|Our teacher is _ but fair.
caring|fürsorglich|He’s a _ father.
gentle|sanft|Be _ with the baby.
determination|Entschlossenheit|You need _ to win.
influential|einflussreich|He is an _ man in politics.
sensible|vernünftig|Wear _ shoes for the hike.
generous|großzügig|Grandma gave me 50 euros. She is _.
selfish|egoistisch|He never shares. He is _.
obsessed|besessen|He is _ with cars.
characteristic|Eigenschaft|Courage is a _ of good firefighters.
naughty|frech, ungezogen|The _ boy threw his food.
modest|bescheiden|He is a star but he is very _.
reckless|leichtsinnig|_ drivers are dangerous.
decisive|entschlossen, entscheidend|A captain must be _.
cautious|vorsichtig, bedacht|He is a _ driver.
greedy|gierig|Don’t be _! Leave some for me.
arrogant|arrogant|He thinks he’s the best. He’s so _.
ambitious|ehrgeizig|She is _ and wants to win.
respectable|anständig, angesehen|He’s a _ man.
humorous|humorvoll|He gave a _ talk.
cheerful|fröhlich|He is always _ in the morning.
outgoing|kontaktfreudig|He is _ and talks to everyone.
stubborn|stur|He never says sorry. He is _.
impatient|ungeduldig|Don’t be so _!
fearless|furchtlos|The _ girl held the snake.
dishonest|unehrlich|It’s _ to lie.
cheeky|frech|My little brother is very _.
clumsy|ungeschickt|I drop everything. I’m so _.
attentive|aufmerksam|Be _ in the lesson!
modesty|Bescheidenheit|His _ is very nice.
unfriendly|unfreundlich|The man in the shop was _.
bossy|herrisch|My _ sister tells everyone what to do.
sociable|gesellig|She is _ and has many friends.
argumentative|streitlustig|He is tired and _.
nosy|neugierig (negativ)|My _ neighbour watches us.
self-[confident]|selbstbewusst|She is a very self-_ girl.
character [trait]|Charakterzug|Honesty is a good character _.
# Kleine Wörter
## Pronomen
you|du, ihr, Sie|Are _ from Germany?
he|er|This is Ben. _ is my brother.
she|sie (Einzahl)|This is Emma. _ is my sister.
it|es|Look at the dog. _ is very big.
we|wir|My friends and I: _ are a team.
they|sie (Mehrzahl)|Tom and Mia are late. Where are _?
me|mich, mir|Can you help _, please?
him|ihn, ihm|That is my uncle. I like _.
them|sie, ihnen|My shoes are old, but I love _.
us|uns|We are here. Come with _!
my|mein, meine|This is _ room.
your|dein, deine, euer|Is this _ pen, Tom?
his|sein, seine|Ben loves _ new bike.
her|ihr, ihre|Mia is looking for _ keys.
its|sein, ihr (Dinge und Tiere)|The cat is washing _ paws.
our|unser, unsere|We love _ new house.
their|ihr, ihre (Mehrzahl)|The children play with _ dog.
mine|meiner, meins|This book isn’t yours. It’s _.
yours|deiner, deins|My bag is red. Is _ blue?
hers|ihrer, ihres|That isn’t my jacket. It’s _.
ours|unserer, unseres|That car isn’t yours. It’s _.
theirs|ihrer, ihres (Mehrzahl)|Our garden is small, but _ is big.
myself|mich, mir, selbst|I made this cake _.
yourself|dich, dir, selbst|Did you do it _?
himself|sich, selbst (er)|He taught _ to play the guitar.
herself|sich, selbst (sie)|She looked at _ in the mirror.
itself|sich, selbst (es)|The door closed by _.
ourselves|uns, selbst|We painted the room _.
yourselves|euch, selbst|Help _ to some cake, children!
themselves|sich, selbst (Mehrzahl)|The kids made lunch _.
this|dies, dieser, diese|_ is my best friend.
these|diese hier|Look at _ shoes here.
those|jene, die dort|Who are _ people over there?
anybody|irgendjemand|Is _ at home?
anyone|irgendjemand|Does _ know the answer?
[no] one|niemand (zwei Wörter)|I called, but _ one answered.
[each] other|einander|They help _ other.
[one] another|einander, sich gegenseitig|We must help _ another.
everything|alles|_ is ready for the party.
whom|wen, wem|To _ did you give the key?
## Hilfsverben und Kurzwörter
could|konnte, könnte|_ you open the window, please?
should|sollte|You _ drink more water.
would|würde|I _ like a glass of milk.
must|müssen|You _ wear a helmet.
might|könnte vielleicht|Take an umbrella. It _ rain.
will|werden (Zukunft)|Tomorrow we _ go to the beach.
[won]’t|wird nicht|Don’t worry. It _’t hurt.
shall|sollen|_ we dance?
[ought] to|sollte eigentlich|You _ to say sorry.
[used] to|früher immer|I _ to play with dolls, but now I don’t.
no|nein, kein|_, thank you. I’m not hungry.
not|nicht|I’m _ tired.
OK|okay|Is everything _?
oh|oh|_, that’s nice!
of|von|A map _ the town is on the wall.
the|der, die, das|_ sun is hot today.
an|ein, eine (vor Vokal)|I eat _ apple every day.
be [able] to|können|One day we will be _ to fly to Mars.
cannot|nicht können|I _ find my glasses.
okay|okay|_, let’s go!
yeah|ja (umgangssprachlich)|_, that’s right.
wow|wow|_, what a big fish!
versus|gegen|It’s Germany _ France tonight.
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
## Ordnungszahlen
fourth|vierter|April is the _ month of the year.
fifth|fünfter|Our flat is on the _ floor.
sixth|sechster|June is the _ month.
seventh|siebter|Sunday is the _ day of the week.
eighth|achter|August is the _ month of the year.
ninth|neunter|September is the _ month.
tenth|zehnter|She is ten. Today is her _ birthday.
eleventh|elfter|November is the _ month.
twelfth|zwölfter|December is the _ month.
thirteenth|dreizehnter|Friday the _ is an unlucky day.
fifteenth|fünfzehnter|The test is on the _ of May.
twentieth|zwanzigster|My birthday is on the _ of June.
thirtieth|dreißigster|The party is on the _ of April.
hundredth|hundertster|My great-grandmother has her _ birthday.
fourteen|vierzehn|Seven and seven is _.
sixteen|sechzehn|Eight and eight is _.
seventeen|siebzehn|Ten and seven is _.
eighteen|achtzehn|You can vote when you are _.
nineteen|neunzehn|Twenty minus one is _.
sixty|sechzig|An hour has _ minutes.
seventy|siebzig|Grandpa is _ years old.
eighty|achtzig|Four times twenty is _.
ninety|neunzig|Nine times ten is _.
[twenty]-one|einundzwanzig|My brother is _-one years old.
fourteenth|vierzehnter|Valentine’s Day is on the _ of February.
sixteenth|sechzehnter|She has a big party for her _ birthday.
nineteenth|neunzehnter|They built the house in the _ century.
fiftieth|fünfzigster|Dad has his _ birthday this year.
dozen|Dutzend|I need a _ eggs.
triple|dreifach|He did a _ jump.
seventeenth|siebzehnter|The concert is on the _ of June.
fortieth|vierzigster|Mum has her _ birthday.
sixtieth|sechzigster|Grandma had her _ birthday in May.
seventieth|siebzigster|It’s their _ wedding day.
eightieth|achtzigster|My great-aunt has her _ birthday.
ninetieth|neunzigster|He ran a race on his _ birthday.
[twenty]-two|zweiundzwanzig|A football match has _-two players.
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
part|Teil|The first _ of the film was funny.
anything|irgendetwas|Do you need _ from the shop?
enough|genug|We have _ food for everyone.
per|pro|The ticket costs ten pounds _ person.
single|einzig, einzeln|I didn’t get a _ present.
nobody|niemand|_ is at home.
list|Liste|Write milk on the shopping _.
everybody|alle, jeder|_ likes ice cream.||everyone
most|die meisten|_ children like ice cream.
such|solch|It was _ a nice day!
less|weniger|You should eat _ sugar.
least|am wenigsten|I like maths _ of all.
several|mehrere|I called you _ times.
else|sonst noch|What _ do you need?
either|einer von beiden|You can have _ tea or coffee.
total|gesamt|The _ price is twenty euros.
percent|Prozent|Fifty _ is one half.
limited|begrenzt|We only have a _ number of tickets.
none|keiner|_ of us knew the answer.
neither|keiner von beiden|_ of the two shoes fits.
pair|Paar|I need a new _ of shoes.
item|Gegenstand, Artikel|There are ten _s on the list.
the [most]|am meisten|Who has the _ stickers?
[more] than|mehr als|I have _ than fifty stickers.
a [lot] of|viel, viele|We have a _ of homework today.
[less] than|weniger als|It costs _ than ten euros.
[lots] of|viele, jede Menge|There are _ of people in the park.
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
though|obwohl, jedoch|It was fun, _ it rained all day.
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
in [front] of|vor|The bus stops in _ of the school.
in [ages]|seit Ewigkeiten|I haven’t seen you in _!
## Adverbien
very|sehr|This book is _ good.
too|auch|I like it, _.||also
only|nur|I have _ one euro.
even|sogar|_ my grandma has a phone.
really|wirklich|I am _ tired.
ever|jemals|Have you _ been to London?
maybe|vielleicht|_ it will rain tomorrow.||perhaps
almost|fast, beinahe|It’s _ midnight.||nearly
rather|ziemlich|It’s _ cold today.
further|weiter, zusätzlich|For _ information, ask your teacher.
quite|recht, ganz|The film was _ good.
just|gerade, nur|I have _ finished my homework.
also|auch|I play football. I _ play tennis.
well|gut|She can sing very _.
probably|wahrscheinlich|It will _ rain tonight.
likely|wahrscheinlich|It’s _ to rain today.
forward|vorwärts|Take two steps _.
upon|auf (gehoben)|Once _ a time there was a king.
perhaps|vielleicht|_ it will rain.||maybe
via|über|We flew to Sydney _ Dubai.
completely|völlig|I _ forgot your birthday!
nearly|beinahe|I _ fell off my bike!||almost
quickly|schnell|Come _! I need help.
especially|besonders|I like fruit, _ apples.
absolutely|absolut|You are _ right.
definitely|auf jeden Fall|It’s great. I will _ come again.
exactly|genau|It’s _ ten o’clock.
particularly|besonders|I like fruit, _ apples.
seriously|ernsthaft|Are you _ ill?
clearly|deutlich|Speak loudly and _!
easily|mühelos|We won the match _.
simply|einfach nur|I _ don’t know.
literally|buchstäblich|I was _ two minutes late.
directly|direkt|The bus goes _ to the station.
highly|sehr, höchst|This is a _ interesting book.
fully|völlig|The bus is _ booked.
truly|wirklich|I’m _ sorry.
totally|total|That’s _ crazy!
mostly|meistens|We _ eat at home.
apparently|anscheinend|_ the shop is closed today.
extremely|äußerst|It’s _ cold in Alaska.
certainly|sicherlich|She is _ the best player.
indeed|in der Tat|It was a very good film _.
nor|noch, auch nicht|He has neither time _ money.
slightly|ein wenig|She is _ taller than me.
generally|im Allgemeinen|_ I like school, but not today.
toward|in Richtung (USA)|She walked _ the door.
honestly|ehrlich|_, I don’t know.
relatively|ziemlich, relativ|The test was _ easy.
properly|richtig|Close the door _, please.
basically|im Grunde|_, it’s a very simple game.
slowly|langsam|Please speak _.
perfectly|perfekt|The dress fits _.
largely|größtenteils|The town is _ new.
mainly|hauptsächlich|The fans were _ young people.
obviously|offensichtlich|He is _ tired. Look at him!
normally|normalerweise|I _ get up at seven.
personally|persönlich|_, I don’t like the colour.
ultimately|letztendlich|_ it’s your choice.
frequently|häufig|Buses go _ in the city centre.
surely|sicherlich|_ you know the answer!
somewhat|etwas, ein wenig|The water is _ cold.
widely|weit verbreitet|English is _ spoken.
heavily|stark|It rained _ last night.
constant|ständig|The _ noise makes me tired.
somehow|irgendwie|We must get home _.
officially|offiziell|The new gym is now _ open.
closely|genau, eng|Look at the picture _.
regularly|regelmäßig|Brush your teeth _.
automatically|automatisch|The door opens _.
fairly|ziemlich|The test was _ easy.
barely|kaum|I could _ hear him.
naturally|selbstverständlich|_, I want to win.
regardless|trotzdem, ungeachtet|It rained, but they played on _.
shortly|in Kürze|The train will arrive _.
strongly|stark, sehr|I _ believe in you.
carefully|sorgfältig|Read the text _.
unfortunately|leider|_ I can’t come to your party.
elsewhere|anderswo|It’s full here. Let’s go _.
badly|schlecht, schlimm|He plays _ today.
deeply|tief, zutiefst|Breathe in _.
afterwards|danach, hinterher|We ate pizza and _ we had ice cream.
newly|neu, frisch|This is a _ painted room.
whoever|wer auch immer|_ did this must clean it up.
whereas|während, wohingegen|I like tea, _ my sister likes milk.
equally|gleich|Both teams are _ good.
occasionally|gelegentlich|We _ eat out.
yep|jep|_, I’m coming!
increasingly|zunehmend|Electric cars are _ popular.
commonly|häufig, gewöhnlich|It’s a _ used word.
incredibly|unglaublich|She is _ fast.
hence|daher|It’s late, _ the bus is empty.
whilst|während|She sings _ she cooks.
merely|nur, lediglich|It’s _ a small mistake.
roughly|ungefähr|It costs _ ten euros.
rapidly|schnell, rasch|The town is growing _.
greatly|sehr|This will _ help us.
partly|teilweise|It’s _ my fault.
wherever|wo auch immer|I’ll find you, _ you are.
safely|sicher|We got home _.
briefly|kurz|We talked _ on the phone.
correctly|richtig|You spelled my name _.
quietly|leise|She closed the door _.
surprisingly|überraschenderweise|_ the weak team won.
separately|getrennt|Please pack the glasses _.
backwards|rückwärts|Can you count _ from ten?
specially|extra, speziell|I made this cake _ for you.
luckily|zum Glück|_ nobody was hurt.
secondly|zweitens|Firstly it’s cheap and _ it’s good.
of [course]|natürlich|Can I help you? Of _!
at [least]|mindestens|You need at _ ten minutes.
firstly|erstens|_, I want to say thank you.
no [longer]|nicht mehr|He no _ lives here.
all of a [sudden]|auf einmal|All of a _ the lights went out.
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
  const VERBSATZ = {"be": "I want to _ a pilot one day.", "become": "She wants to _ a doctor.", "begin": "The lessons _ at eight.", "blow": "_ out the candles!", "bring": "Can you _ some juice to the party?", "build": "We _ a snowman every winter.", "catch": "_ the ball!", "come": "Can you _ to my party?", "cut": "_ the cake, please.", "dig": "Dogs often _ holes in the garden.", "do": "I _ my homework after lunch.", "drive": "My parents _ to work every day.", "fall": "Leaves _ from the trees in autumn.", "find": "I can’t _ my keys.", "fly": "Birds can _.", "forget": "Don’t _ your lunchbox!", "freeze": "Water can _ in winter.", "get": "I often _ letters from my aunt.", "give": "_ me the book, please.", "go": "I _ to school by bus.", "hang": "_ your jacket on the door.", "have": "I _ two cats.", "hear": "Can you _ the music?", "hold": "_ my hand, please.", "hurt": "My feet _ after the long walk.", "keep": "You can _ the pen.", "know": "I _ the answer.", "lay": "Hens _ eggs.", "lead": "The guides _ us through the cave.", "let": "_ me help you.", "lose": "Don’t _ your ticket!", "make": "I _ breakfast on Sundays.", "meet": "Let’s _ at the station.", "put": "_ your books on the table.", "ride": "I _ my bike to school.", "rise": "The balloons _ into the sky.", "run": "I can _ very fast.", "say": "_ hello to your mum!", "see": "I can _ the sea from here.", "set": "_ the clock to seven.", "shine": "The stars _ at night.", "shoot": "He can _ the ball very hard.", "show": "_ me your photos!", "shut": "_ the door, please.", "sit": "I always _ next to Tom.", "sleep": "I _ in a small room.", "slide": "The children _ on the ice.", "speak": "I _ English and German.", "spread": "_ the butter on the bread.", "stick": "_ the photo in your book.", "swim": "I can _ in deep water.", "swing": "The monkeys _ from tree to tree.", "take": "_ an umbrella with you.", "teach": "Can you _ me to dance?", "tell": "_ me a story!", "think": "I _ you are right."};   // Beispielsätze in der Grundform
  // Vorrat für eigene Listen: alle Vokabeln und dazu die unregelmäßigen Verben, die noch nicht dabei sind
  let VOR = null; const VORRAT = () => { if (VOR) return VOR; VOR = THEMEN.flatMap(t => t.woerter); const da = new Set(VOR.map(v => v.g)); if (global.BT_VERB) VOR = VOR.concat(BT_VERB.ALPHA.filter(v => !da.has(v.g)).map(v => ({ id: 'v-' + v.g, stufe: 1, liste: VOR, g: v.g, wort: v.g, rahmen: '_', de: v.de, satz: VERBSATZ[v.g] || '', bild: '', alt: [], fremd: [], verb: true }))); return VOR; };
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
  // vs: die falschen Wörter, intensiv: verstehen, wählen, schreiben. gemischt: danach alle noch einmal im Satz, dazwischen schon bekannte Wörter
  const lernen = vs => { const r = f => mix(vs).map(f); return [...r(verstehen), ...r(waehlen), ...r(schreiben)]; };
  const gemischt = (vs, bekannt) => mix([...vs.map(satz), ...bekannt.map(schreiben)]);
  const checkOutListe = vs => { const a = mix(vs); return a.length > 7 ? a.map((v, i) => i % 2 ? satz(v) : schreiben(v)) : [...a.map(schreiben), ...mix(a).map(v => v.satz ? satz(v) : verstehen(v))]; };
  global.BT_VOK = { vok: true, TON_DA, NAME: 'Vokabeln', KURZ: ['Englische', 'Vokabeln'], EINS: 'Wort', VIELE: 'Wörter', THEMEN, UNTER, ALT, ALLE: THEMEN.flatMap(t => t.woerter), KLANG, eigene, VORRAT, finde, lesen, kennt, verstehen, waehlen, schreiben, satz, reihe, lernen, gemischt, checkOutListe, woerter: () => THEMEN.flatMap(t => t.woerter.map(v => v.g)) };
})(typeof window !== 'undefined' ? window : globalThis);
