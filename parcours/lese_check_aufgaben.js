// Aufgaben für den Lese-Check (lese_check.js), alle selbst geschrieben. Die richtige Antwort steht immer zuerst, die drei anderen dürfen auf keinen Fall passen.
// Jede Liste hat sechs Stufen, die nacheinander drankommen und schwerer werden. Aus jeder Stufe zieht ein Durchgang gleich viele Aufgaben (PRO in lese_check.js), der Rest bleibt Vorrat.
// Aufgaben aus gekauften Tests (z. B. ELFE) gehören nicht hierher: geschützt, und wer sie kennt, kann damit nicht mehr getestet werden
// WOERTER: Bild (Pfad ab bilder/en; freigestellt, zeigt genau diesen einen Gegenstand, ohne Schilder, Zahlen oder Beiwerk), Wort, drei falsche. 1 eine Silbe, ganz verschieden · 2 eine Silbe, ähnlich · 3 zwei Silben, sehr ähnlich · 4 meist drei Silben, ähnlich · 5 Zusammensetzungen mit gleichem Anfang · 6 vier und mehr Silben mit gleichem Wortstamm
// SAETZE: _ ist die Lücke. 1 kurz, ganz verschieden · 2 zwei Silben, verschieden · 3 zum Verwechseln ähnlich · 4 drei Silben, gleicher Anfang · 5 gleicher Stamm, andere Vorsilbe · 6 lang und missverständlich, auch Bindewörter und Verneinung
// TEXTE: Text, Frage, Antworten. Sie werden länger, bekommen mehr Fremdwörter, und die Antworten werden ähnlicher (auch mit „nicht“ und „nur“)
window.LESECHECK = {
  WOERTER: [`dog Hund Brot Stern Glas
bed Bett Schiff Mond Zahn
egg Ei Uhr Bär Topf
cow Kuh Dach Fest Licht
bread Brot Hemd Wald Knie
pig Schwein Blatt Turm Ring
table Tisch Wolf Nuss Berg
foot Fuß Lied Korb Stein
lc_milch Milch Gans Sturm Schuh
../motiv_ball Ball Kleid Frosch Weg
../m_zuhause Haus Stift Zwerg Kamm
train Zug Herz Blitz Schal
ice_cream Eis Dorf Pilz Floß`,
`tree Baum Raum Saum Bauch
book Buch Tuch Bach Busch
hand Hand Wand Rand Hund
ear Ohr Rohr Ort Uhr
leg Bein Wein Stein Blei
arm Arm Arzt Darm Alm
head Kopf Topf Knopf Kropf
mouth Mund Mond Hund Bund
horse Pferd Herd Pferch Pfad
sheep Schaf Schal Schlaf Schar
hen Huhn Hut Huf Hohn
door Tür Tier Kür Teer
chair Stuhl Stahl Strahl Stiel
boat Boot Brot Bock Lot
juice Saft Schaft Kraft Sand
lc_zaun Zaun Zahn Zaum Saum`,
`cat Katze Tatze Kerze Kanne
eye Auge Lauge Auto Aula
nose Nase Hase Vase Nadel
rabbit Hase Nase Hose Vase
lion Löwe Möwe Lüge Löffel
monkey Affe Waffe Asche Achse
snake Schlange Stange Schlinge Zange
duck Ente Ernte Rente Elle
tiger Tiger Tinte Finger Geiger
cheese Käse Käfer Käfig Nase
soup Suppe Puppe Gruppe Kuppe
butter Butter Mutter Futter Kutter
cherry Kirsche Kirche Kirmes Kutsche
pear Birne Biene Birke Stirne
cucumber Gurke Gurte Gurgel Furche
scissors Schere Scherbe Schiene Schale
../m_zeit Wecker Bäcker Becher Stecker
sunny Sonne Tonne Nonne Sonde
../motiv_saeule Säule Schule Eule Säure
lc_lupe Lupe Lippe Luke Hupe
car Auto Autor Audio Auge`,
`onion Zwiebel Zweifel Zwieback Ziegel
mirror Spiegel Siegel Spiele Spatel
window Fenster Fenchel Förster Gespenster
pizza Pizza Pilze Pfütze Pinzette
hamster Hamster Hammer Muster Halfter
carrot Karotte Krawatte Karosse Kassette
potato Kartoffel Pantoffel Karussell Kartusche
tomato Tomate Tornado Automat Tombola
banana Banane Bandage Baracke Fontäne
giraffe Giraffe Karaffe Gitarre Girlande
elephant Elefant Element Elfmeter Elektriker
strawberry Erdbeere Erdbeben Himbeere Erdboden
chocolate Schokolade Schublade Marmelade Limonade
ruler Lineal Linoleum Limone Admiral
../motiv_mikroskop Mikroskop Mikrofon Mikrowelle Mikrochip
../m_daten Diagramm Diagonale Programm Diamant
../motiv_globus Globus Globuli Kaktus Zirkus
orange Orange Orchidee Organe Orakel
chips Pommes Kompass Pompon Promis`,
`plane Flugzeug Flugblatt Flugsteig Flugschein
pencil Bleistift Bleirohr Bleigewicht Filzstifte
wardrobe Kleiderschrank Kleiderbügel Kleiderhaken Kleiderbürste
tea Teetasse Teekanne Teelöffel Teekessel
glue_stick Klebestift Klebeband Klebezettel Kleberolle
school_bag Schulrucksack Schulabschluss Schulausflug Schulaufsatz
../thema_zt_uhr Wanduhr Sanduhr Wandbild Wandtafel
../thema_gr_laengen Maßband Maßstab Maßkrug Maßarbeit
../thema_gr_liter Messbecher Messlatte Messdiener Messerblock
../m_zinsen Sparschwein Sparbuch Sparkasse Sparpreis
../motiv_brille Schwimmbrille Schwimmflosse Schwimmweste Schwimmhalle
../m_wahrscheinlichkeit Glücksrad Glücksklee Glücksfall Glückstag
../m_gs_deutsch Schultüte Schultasche Schultafel Schulklasse
lc_zahnbuerste Zahnbürste Zahnspange Zahnlücke Zahnärztin
lc_giesskanne Gießkanne Milchkanne Teekanne Kaffeekanne
lc_blumentopf Blumentopf Blumenkohl Blumenladen Blumenwiese
snowy Schneewolke Schneebälle Schneeschippe Schneeketten
lc_schmetterling Schmetterling Schmetterball Schmutzfinken Schmerzmittel
lc_kopfhoerer Kopfhörer Kopfkissen Kopfschmerzen Kopftücher
../motiv_geld Geldbeutel Geldbuße Geldautomat Geldstrafe`,
`bike Kinderfahrrad Kinderfahrkarte Kinderzimmer Kindergeburtstag
shelf Bücherregal Bücherwürmer Bücherkiste Büchereien
water Wasserflasche Wasserfarbe Wasserleitung Wasserfälle
../motiv_torte Geburtstagstorte Geburtstagskarte Geburtstagslieder Geburtstagsgäste
../m_dezimal Küchenwaage Küchenlampe Küchenschere Küchentische
rainy Regenwolke Regenjacke Regenrinne Regenschirme
sharpener Bleistiftspitzer Bleistiftmine Bleistiftzeichnung Bleistiftstriche
lamp Schreibtischlampe Schreibtischplatte Schreibtischschublade Schreibtischstühle
../m_familie Familienfoto Familienferien Familienname Familienausflug
../motiv_usa Freiheitsstatue Freiheitskämpfer Freiheitsstrafe Freiheitsgefühle
../thema_zt_fahrplan Bushaltestelle Busunternehmen Busfahrerinnen Busrundreise
lc_korb Einkaufskorb Einkaufswagen Einkaufszettel Einkaufsstraße
lc_radierer Radiergummi Radieschen Radiosender Radfahrerin
pencil_case Federmäppchen Federballschläger Federballspiele Federkissen
../motiv_handy Mobiltelefon Mobilfunkmasten Mobilfunkvertrag Telefonzelle
lc_thermometer Thermometer Thermalbäder Thermoskanne Kilometer
bus Doppeldeckerbus Doppelhaushälfte Doppelgängerin Doppelstockbetten`].map(s => s.split('\n').map(z => z.split(' '))),
  SAETZE: [`Der Hund _ laut.|bellt|kocht|malt|liest
Im Winter ist es oft _.|kalt|süß|rund|klug
Ich schlafe in meinem _.|Bett|Brief|Zahn|Hut
Im _ kann man schwimmen.|See|Buch|Herd|Schrank
Die Suppe ist noch _.|heiß|krumm|reich|blind
Nachts scheint der _.|Mond|Stuhl|Schuh|Knopf
Der _ hält am Bahnhof.|Zug|Baum|Keks|Berg
Die Kuh frisst _.|Gras|Blech|Geld|Sand
Tom _ ein Glas Milch.|trinkt|singt|rennt|schwimmt
Der Vogel baut ein _.|Nest|Bad|Kleid|Heft`,
`Wir kaufen Brot beim _.|Bäcker|Förster|Maler|Piloten
Ich putze mir jeden Abend die _.|Zähne|Wolken|Straßen|Löffel
Die Vögel _ im Baum.|singen|rechnen|kochen|bügeln
Mit der Schere kann man Papier _.|schneiden|trinken|hören|fragen
Nach dem Sport ist Mia sehr _.|müde|eckig|flüssig|billig
Ohne Wasser _ die Blumen.|welken|tanzen|lachen|lesen
Im Sommer tragen viele Kinder kurze _.|Hosen|Betten|Tische|Gläser
Zitronen schmecken _.|sauer|leise|dunkel|eilig
Der Koch schält die _.|Möhren|Fenster|Bücher|Lampen
Im Herbst fallen die _ vom Baum.|Blätter|Teller|Treppen|Hemden`,
`Die Kinder _ im Garten mit dem Ball.|spielen|spülen|spulen|sparen
Nach dem Essen _ wir das Geschirr.|spülen|spielen|spuren|sparen
Mit dem Schlüssel öffnet sie das _ an ihrem Fahrrad.|Schloss|Schiff|Schild|Schaf
Die Feuerwehr _ den Brand in wenigen Minuten.|löschte|lachte|lauschte|lutschte
Opa braucht zum Lesen eine _.|Brille|Brise|Grille|Bremse
Emre _ überall nach seinem Handy.|sucht|siebt|summt|seufzt
An der Kasse müssen wir lange _.|warten|wachsen|waschen|wandern
Der Bauer füttert die _ im Stall.|Ziegen|Ziegel|Zeugen|Zungen
Auf dem See schwimmen zwei _.|Enten|Ernten|Renten|Enden
Nach dem 3:0 feiert die Mannschaft den _.|Sieg|Sitz|Sinn|Sims`,
`Wir warten an der _ auf den nächsten Bus.|Haltestelle|Halskette|Haarspange|Haltbarkeit
Vor dem Test sollte man die Vokabeln noch einmal _.|wiederholen|widersprechen|widerrufen|widerspiegeln
Weil die Straße glatt ist, fährt das Auto sehr _.|langsam|langweilig|langjährig|länglich
An diesem Automaten kann man die Fahrkarte _.|bezahlen|bezwingen|beziffern|bezaubern
Wer zu spät kommt, sollte sich dafür _.|entschuldigen|entzünden|entkernen|entfärben
Das Rezept reicht für vier _.|Personen|Perücken|Pedale|Pergamente
Bevor du losfährst, musst du den Helm _.|aufsetzen|aufessen|aufwecken|aufkochen
Die Ärztin hat mir eine Salbe _.|verschrieben|verschoben|verschlafen|verschwunden
Die Ware war _, deshalb bekam ich mein Geld zurück.|beschädigt|beschäftigt|beschildert|beschuldigt
Zum Frühstück esse ich Brot mit _.|Marmelade|Maskerade|Marionetten|Margeriten`,
`Obwohl er viel gelernt hatte, konnte Jan die Prüfung nicht _.|bestehen|entstehen|aufstehen|beistehen
Durch das Gewitter ist im Keller ein großer Schaden _.|entstanden|bestanden|verstanden|gestanden
Die Zeugin konnte sich nicht mehr an das Kennzeichen _.|erinnern|erneuern|ernähren|erwidern
Dieses Medikament darf man nur nach dem Essen _.|einnehmen|einrahmen|einweihen|einebnen
Wegen der Baustelle müssen alle Autos eine _ fahren.|Umleitung|Zuleitung|Ableitung|Anleitung
Damit der Schrank sicher steht, lesen wir zuerst die _.|Anleitung|Umleitung|Ableitung|Begleitung
Das Konzert wurde auf den nächsten Monat _.|verschoben|verschroben|verschrieben|verschieden
Bei der _ wurde eine neue Klassensprecherin gewählt.|Abstimmung|Verstimmung|Umstimmung|Bestimmung
Die Wandergruppe verlief sich, weil der Weg schlecht _ war.|beschildert|beschuldigt|beschleunigt|bescheinigt
Im _ stehen alle Kapitel mit ihren Seitenzahlen.|Inhaltsverzeichnis|Straßenverzeichnis|Telefonverzeichnis|Vorlesungsverzeichnis`,
`Strom aus Wind und Sonne zählt zu den _ Energien.|erneuerbaren|erinnerbaren|unerreichbaren|erklärbaren
Wer beim Fahren auf sein Handy schaut, handelt _.|verantwortungslos|verantwortungsvoll|verantwortungsbewusst|verantwortungsfreudig
Obwohl alle Karten verkauft waren, blieben im Stadion überraschend viele Plätze _.|unbesetzt|unbesorgt|besetzt|ersetzt
Der Versuch gilt erst dann als gelungen, _ das Ergebnis mehrfach bestätigt wurde.|wenn|wen|denn|wem
Je gründlicher man sich vorbereitet, _ unwahrscheinlicher wird ein Fehler.|desto|dessen|deshalb|dennoch
Die Mannschaft verlor das Spiel, _ sie bis zur letzten Minute geführt hatte.|obwohl|weil|damit|sodass
Der Antrag wurde nicht abgelehnt, sondern im Gegenteil ausdrücklich _.|befürwortet|befürchtet|beantwortet|verantwortet
Die Gebrauchsanweisung war so _ geschrieben, dass niemand das Gerät einschalten konnte.|missverständlich|selbstverständlich|allgemeinverständlich|leichtverständlich
Weder die Schulleiterin _ ihre Stellvertreterin war an diesem Vormittag erreichbar.|noch|nach|doch|auch
Für die Messung ist volle _ nötig, denn schon die kleinste Ablenkung verfälscht das Ergebnis.|Konzentration|Kommunikation|Konstruktion|Kombination`].map(s => s.split('\n').map(z => z.split('|'))),
  TEXTE: [`Es regnet stark. Jana nimmt den Schirm mit.|Wie ist es draußen?|nass|sonnig|trocken|verschneit
Paul ist krank. Er bleibt heute im Bett und trinkt Tee.|Wo ist Paul?|im Bett|in der Schule|im Kino|auf dem Sportplatz
Opa hat Geburtstag. Elif backt ihm einen Kuchen mit Äpfeln.|Für wen backt Elif?|für Opa|für Oma|für Paul|für sich selbst
Der Kiosk hat heute zu. Emre kauft sein Brötchen beim Bäcker.|Wo kauft Emre sein Brötchen?|beim Bäcker|am Kiosk|am Bahnhof|in der Mensa
Mias Hund heißt Balu. Er ist klein und braun. Er mag Käse.|Was mag Balu?|Käse|Wurst|Gras|Kuchen`,
`Tim hat zwei Schwestern. Mara ist älter als er. Lilli ist jünger als er.|Wer ist am jüngsten?|Lilli|Tim|Mara|Alle sind gleich alt.
Olga hat keinen Hunger. Sie gibt ihr Brot ihrer Freundin Zeynep. Den Apfel packt sie wieder ein.|Was macht Olga mit dem Brot?|Sie gibt es Zeynep.|Sie isst es selbst.|Sie packt es ein.|Sie wirft es weg.
Das rote Fahrrad gehört Max. Das blaue gehört seinem Bruder. Das grüne steht im Keller und ist kaputt.|Welches Fahrrad ist kaputt?|das grüne|das rote|das blaue|keins
Im Zoo sieht Nura zuerst die Affen. Danach geht sie zu den Löwen. Am Ende kauft sie sich ein Eis.|Wohin geht Nura direkt nach den Affen?|zu den Löwen|zum Eisstand|zum Ausgang|zu den Elefanten
Ben sucht seine Mütze. Sie liegt nicht im Schrank und hängt nicht an der Tür. Da sieht er sie unter dem Bett.|Wo ist die Mütze?|unter dem Bett|auf dem Bett|im Schrank|an der Tür`,
`Das Freibad öffnet um neun Uhr. Kinder zahlen zwei Euro, Erwachsene zahlen vier Euro. Ab 17 Uhr kostet es für alle nur die Hälfte.|Was zahlt ein Kind um 18 Uhr?|einen Euro|zwei Euro|vier Euro|nichts
Bienen zeigen einander mit einem Tanz, wo es Futter gibt. Ist das Futter weit weg, tanzen sie langsam. Ist es nah, tanzen sie schnell.|Eine Biene tanzt schnell. Was bedeutet das?|Das Futter ist nah.|Das Futter ist weit weg.|Es gibt kein Futter.|Die Biene ist müde.
Wer in der Bücherei ein Buch ausleiht, darf es vier Wochen behalten. Danach kostet jede weitere Woche einen Euro. Filme darf man nur eine Woche behalten.|Du bringst ein Buch nach sechs Wochen zurück. Was zahlst du?|zwei Euro|einen Euro|sechs Euro|nichts
Hannah hat den Wecker nicht gehört. Sie rennt ohne Frühstück los. An der Schule ist alles still, und an der Tür hängt ein Zettel: „Heute kein Unterricht. Die Heizung ist ausgefallen.“|Warum ist es so still?|Niemand hat Unterricht.|Alle haben schon Unterricht.|Hannah ist zu früh da.|Alle sind in der Pause.
Herr Krause schließt sein Rad jeden Abend vor dem Haus an. Heute Morgen liegt dort nur noch ein aufgebrochenes Schloss. Herr Krause schaut die Straße hinunter. Dann ruft er die Polizei.|Was ist passiert?|Das Rad wurde gestohlen.|Das Rad wurde repariert.|Das Rad war nicht abgeschlossen.|Das Schloss wurde gestohlen.`,
`Lea sagt: „Klar, ich komme gern mit zum Klettern.“ Dabei schaut sie auf den Boden und knetet ihre Finger. Den ganzen Weg über redet sie kaum ein Wort. Als der Bus vor der Kletterhalle hält, lässt sie alle anderen vor und steigt als Letzte aus.|Wie fühlt sich Lea wahrscheinlich?|unsicher|ungeduldig|unbeschwert|unbesiegbar
Igel halten Winterschlaf. Im Herbst fressen sie sich deshalb eine dicke Fettschicht an. Für ihr Nest brauchen sie trockenes Laub und Äste. Wer seinen Garten im Herbst komplett aufräumt, nimmt ihnen diesen Platz. Fachleute empfehlen darum, in einer Ecke einen Laubhaufen liegen zu lassen.|Welcher Satz stimmt?|Igel brauchen Laub zum Schlafen.|Igel brauchen Laub zum Fressen.|Igel brauchen kein Laub.|Igel schlafen nicht im Winter.
Eisbären leben rund um den Nordpol, Pinguine fast nur auf der Südhalbkugel. In freier Natur begegnen sie sich deshalb nie. Auf Postkarten sieht man sie trotzdem oft zusammen auf einer Eisscholle. Viele Menschen glauben darum, dass Eisbären Pinguine jagen.|Warum jagen Eisbären keine Pinguine?|Sie begegnen sich nie.|Sie begegnen sich nur selten.|Sie begegnen sich nur im Winter.|Eisbären jagen gar nicht.
Die Trainerin war nach dem Spiel enttäuscht. „Wir haben nicht verloren, weil die anderen so stark waren“, sagte sie. „Vorn haben wir drei große Chancen vergeben, hinten haben wir zweimal geschlafen. Wir haben uns selbst geschlagen.“ Für Montag kündigte sie ein Sondertraining an.|Was meint die Trainerin?|Die eigenen Fehler waren schuld.|Die Fehler der anderen waren schuld.|Die anderen waren zu stark.|Niemand hat Fehler gemacht.
Opa zieht um, und Finn hat versprochen zu helfen. Während Opa eine Kiste nach der anderen zum Auto schleppt, sitzt Finn auf der Treppe und schaut auf sein Handy. Nach einer Stunde bleibt Opa vor ihm stehen und wischt sich den Schweiß von der Stirn. „Du bist mir ja eine große Hilfe“, sagt er.|Wie meint Opa den Satz?|Finn hat ihm nicht geholfen.|Finn hat ihm sehr geholfen.|Finn soll ihm nicht mehr helfen.|Finn braucht selbst Hilfe.`,
`Früher hatten die Menschen keinen Kühlschrank. Um Lebensmittel zu konservieren, also haltbar zu machen, salzten sie Fleisch, trockneten Obst oder legten Gemüse in Essig ein. Salz und Essig sorgen dafür, dass sich Bakterien kaum vermehren. Beim Trocknen verlieren die Lebensmittel Wasser, das die Bakterien zum Leben brauchen.|Warum verdirbt getrocknetes Obst nicht so schnell?|Den Bakterien fehlt das Wasser.|Den Bakterien fehlt das Salz.|Das Obst enthält viel Wasser.|Das Obst enthält viel Essig.
Der Ingenieur arbeitete zwölf Jahre an seinem Prototyp. Immer wieder ging etwas schief, und fast die ganze Nachbarschaft lachte über ihn. Als die Maschine endlich funktionierte und er ein Patent bekam, wollte plötzlich jeder sein Freund sein. Er blieb höflich, lud zur Feier aber nur die eine Nachbarin ein, die ihm all die Jahre Mut gemacht hatte.|Warum lud er nur eine Nachbarin ein?|Nur sie hatte immer an ihn geglaubt.|Nur sie hatte nie an ihn geglaubt.|Nur sie hatte über ihn gelacht.|Nur sie hatte die Maschine gebaut.
Für ein Experiment hörte eine Gruppe von Pflanzen jeden Tag klassische Musik, eine zweite Gruppe nicht. Alle Pflanzen bekamen exakt gleich viel Wasser. Nach vier Wochen waren die Pflanzen mit Musik deutlich größer. Allerdings standen sie auch näher am Fenster als die anderen. Ob die Musik oder das Licht der Grund war, lässt sich deshalb nicht sagen.|Welcher Satz stimmt?|Es ist nicht bewiesen, dass Musik hilft.|Es ist bewiesen, dass Musik hilft.|Es ist bewiesen, dass Musik nicht hilft.|Es ist bewiesen, dass Licht nicht hilft.
Im Vertrag steht: „Das Abonnement verlängert sich automatisch um ein Jahr, wenn es nicht spätestens einen Monat vor Ablauf schriftlich gekündigt wird.“ Das Abonnement von Nele läuft bis zum 31. August. Am 15. August merkt sie, dass sie es gar nicht mehr braucht. Sie formuliert sofort eine Kündigung und schickt sie ab.|Was passiert mit dem Abonnement?|Es läuft noch ein Jahr weiter.|Es läuft noch einen Monat weiter.|Es endet am 15. August.|Es endet am 31. August.
Die Stadt diskutiert, ob die Straße vor der Schule für Autos gesperrt wird. Viele Eltern sind dafür, weil der Schulweg dann sicherer wird. Die Ladenbesitzer protestieren, weil sie weniger Kundschaft befürchten. Der Bürgermeister möchte sich noch nicht endgültig festlegen. Er schlägt vor, die Sperrung drei Monate lang zu testen und das Ergebnis danach gemeinsam zu analysieren.|Was will der Bürgermeister?|eine Sperrung auf Probe|eine Sperrung für immer|keine Sperrung|eine Sperrung nur für Eltern`,
`Der Waschbär stammt ursprünglich aus Nordamerika. 1934 wurden in Hessen einige Tiere ausgesetzt. Weil ihm natürliche Feinde fehlen und er sich an fast jede Umgebung anpasst, hat er sich rasant ausgebreitet. In der Biologie nennt man eine eingewanderte Art invasiv, wenn sie heimische Arten verdrängt oder gefährdet. Nicht jede eingewanderte Art ist jedoch invasiv: Viele integrieren sich, ohne Schaden anzurichten.|Wann nennt man eine Art invasiv?|wenn sie heimischen Arten schadet|wenn sie heimischen Arten nicht schadet|wenn sie aus einem anderen Land stammt|wenn sie keine natürlichen Feinde hat
Die Schülervertretung debattierte über das Handyverbot. Die einen argumentierten, Smartphones lenkten permanent ab, die anderen hielten ein Verbot für unzeitgemäß. Schließlich einigte man sich auf einen Kompromiss: Im Unterricht bleiben die Geräte ausgeschaltet, sofern die Lehrkraft nichts anderes erlaubt. In den Pausen dürfen sie ab Klasse 8 benutzt werden, jedoch nicht in der Mensa. Für die jüngeren Jahrgänge gilt das Verbot weiterhin den ganzen Vormittag.|Was ist in Klasse 8 immer erlaubt?|das Handy in der Pause auf dem Hof|das Handy in der Pause in der Mensa|das Handy im Unterricht|das Handy am ganzen Vormittag
Eine Statistik zeigte: In Monaten, in denen viel Eis verkauft wird, passieren auch mehr Badeunfälle. Ein Politiker forderte daraufhin, den Eisverkauf an Seen zu verbieten. Eine Wissenschaftlerin widersprach. Das Eis sei nicht die Ursache, sondern beide Zahlen stiegen aus demselben Grund, nämlich wegen der Hitze. Wer zwei Entwicklungen parallel beobachtet, dürfe nicht automatisch schließen, dass die eine die andere auslöst.|Was meint die Wissenschaftlerin?|Die Hitze ist der Grund für beides.|Das Eis ist der Grund für die Unfälle.|Die Unfälle sind der Grund für den Eisverkauf.|Die Hitze ist für beides nicht der Grund.
Eine Lokalzeitung wollte wissen, wie gern die Menschen in der Stadt lesen. Ein Journalist stellte sich einen Nachmittag lang vor die Bibliothek und interviewte alle, die herauskamen. Von 100 Befragten gaben 80 an, gern zu lesen. Am nächsten Tag lautete die Schlagzeile: „Vier von fünf Menschen in unserer Stadt lesen gern.“ Eine Statistikerin kritisierte, die Umfrage sei nicht repräsentativ, denn wer eine Bibliothek besucht, lese vermutlich ohnehin gern.|Was kritisiert die Statistikerin?|Es wurden vor allem Menschen befragt, die gern lesen.|Es wurden vor allem Menschen befragt, die nicht gern lesen.|Es wurden Menschen aus der ganzen Stadt befragt.|Es wurden keine Besucher der Bibliothek befragt.
In einem medizinischen Experiment bekamen zwei Gruppen Tabletten gegen Kopfschmerzen. Nur die Tabletten der ersten Gruppe enthielten einen Wirkstoff, die der zweiten bestanden aus Zucker. Das wusste niemand. Trotzdem berichtete auch in der zweiten Gruppe fast ein Drittel, dass die Schmerzen nachließen. Dieses Phänomen heißt Placebo-Effekt: Allein die Erwartung, dass eine Therapie hilft, kann Beschwerden lindern. In der ersten Gruppe ging es allerdings deutlich mehr Menschen besser.|Welche Aussage stimmt?|Auch ohne Wirkstoff ging es einigen besser.|Ohne Wirkstoff ging es niemandem besser.|Ohne Wirkstoff ging es den meisten besser.|Der Wirkstoff half nicht besser als Zucker.`].map(s => s.split('\n').map(z => z.split('|'))),
};
