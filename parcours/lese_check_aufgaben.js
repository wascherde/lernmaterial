// Aufgaben für den Lese-Check (lese_check.js), alle selbst geschrieben. Die richtige Antwort steht immer zuerst.
// Jede Liste hat Stufen, die nacheinander drankommen: Wörter und Sätze werden zum Verwechseln ähnlicher, Texte länger und schwerer.
// Aufgaben aus gekauften Tests (z. B. ELFE) gehören nicht hierher: geschützt, und wer sie kennt, kann damit nicht mehr getestet werden
// WOERTER: Bild (nur freigestellte Motive, Pfad ab bilder/en), richtiges Wort, drei falsche. Stufen: 1 deutlich verschieden, 2 ähnlich, 3 sehr ähnlich, 4 lang mit gleichem Anfang, 5 Zusammensetzungen mit gleichem Teil
// SAETZE: _ ist die Lücke. Stufen: 1 deutlich verschieden, 2 gleicher Anfang, 3 zum Verwechseln ähnlich und kleine Wörter
// TEXTE: Text, Frage, Antworten. Stufen: 1 steht wörtlich da, 2 zwei Angaben verbinden, 3 zwischen den Zeilen lesen
window.LESECHECK = {
  WOERTER: [`apple Apfel Abend Insel Onkel
dog Hund Hemd Herz Hof
cat Katze Kanne Kino Kerze
car Auto Arzt Oma Ast
bed Bett Baum Berg Bild
egg Ei Eis Eule Eimer
cow Kuh Koch König Kino
sunny Sonne Seife Salat Sofa
baby Baby Bauer Bogen Buch
bread Brot Brief Bank Blume
bus Bus Bad Bein Berg
cheese Käse König Koffer Kuchen
pig Schwein Schnee Schule Schiff
table Tisch Topf Tag Tür
foot Fuß Fisch Feld Farbe
milk Milch Maus Messer Mond
../motiv_ball Ball Bach Burg Biene
../m_zuhause Haus Hahn Herz Honig
summer Baum Boden Bett Burg
duck Ente Esel Erde Eimer
book Buch Boot Bild Bett`,
`hand Hand Wand Rand Hunde
nose Nase Nadel Nebel Hose
ear Ohr Ort Uhr Ofen
eye Auge Auto Aula Lauge
leg Bein Wein Stein Beil
arm Arm Arzt Alarm Art
head Kopf Knopf Topf Korb
mouth Mund Mond Hund Wunde
horse Pferd Pfund Herd Pfau
sheep Schaf Schal Schiff Schlaf
lion Löwe Möwe Löffel Lüge
tiger Tiger Tinte Finger Tipp
monkey Affe Waffel Amsel Treffer
snake Schlange Schlitten Stange Zange
rabbit Hase Hose Hafen Nase
hen Huhn Hut Uhr Ruhm
door Tür Tier Tuch Kür
chair Stuhl Strahl Stall Stift
boat Boot Brot Bote Boden
lamp Lampe Rampe Lappen Lama
soup Suppe Puppe Gruppe Suche`,
`butter Butter Mutter Futter Kutter
cherry Kirsche Kirche Kirmes Kutsche
pear Birne Biene Birke Stirn
onion Zwiebel Zwieback Zweifel Ziegel
cucumber Gurke Gurte Gurgel Kurve
carrot Karotte Krawatte Marotte Karosse
potato Kartoffel Pantoffel Kartenspiel Karussell
tomato Tomate Tornado Automat Tombola
banana Banane Bandage Baracke Bahnen
strawberry Erdbeere Erdbeben Himbeere Erdboden
pizza Pizza Pilze Pfütze Spitze
chips Pommes Kompass Sommer Pompon
mirror Spiegel Siegel Spiele Ziegel
scissors Schere Schiene Schale Scheune
window Fenster Fenchel Gespenst Polster
rainy Regen Degen Segen Regal
sofa Sofa Soda Soja Sohle
giraffe Giraffe Karaffe Gitarre Girlande
elephant Elefant Elfenbein Elektriker Elternteil
hamster Hamster Hammer Muster Halfter
../m_zeit Wecker Bäcker Wächter Becher
exercise_book Heft Hecht Haft Hefe`,
`ruler Lineal Lineatur Linoleum Limonade
sharpener Spitzer Spitze Spritzer Sprinter
pencil_case Mäppchen Mädchen Märchen Häppchen
chocolate Schokolade Schublade Marmelade Schikane
orange Orange Orakel Orchidee Organist
../motiv_mikroskop Mikroskop Mikrofon Mikrowelle Mikrochip
../m_daten Diagramm Diagonale Programm Dialog
../m_ganze_zahlen Thermometer Tachometer Thermalbad Kilometer
../motiv_globus Globus Kaktus Globuli Zirkus
../motiv_saeule Säule Schule Säure Säge
../m_checkin Lupe Lippe Luke Lunge
../motiv_handy Handy Handel Hände Handtuch
../motiv_geld Geldbeutel Geldbuße Geldautomat Schlafbeutel
../thema_uf_umfang Zaun Zahn Zaum Saum
../thema_gm_symmetrie Schmetterling Schmetterball Schmuckstück Schwächling
bike Fahrrad Fahrbahn Fahrrinne Fahrplan
plane Flugzeug Flughafen Flugblatt Flugschein
../m_hoeren Kopfhörer Kopfkissen Kopftuch Zuhörer
school_bag Rucksack Rückblick Rückstand Dudelsack
../m_liste Notizblock Notausgang Motorblock Notarzt`,
`pencil Bleistift Bleigewicht Bleigießen Lippenstift
glue_stick Klebestift Klebeband Klebezettel Kleberolle
rubber Radiergummi Radfahrer Kaugummi Gummistiefel
shelf Bücherregal Bücherwurm Bücherei Küchenregal
wardrobe Kleiderschrank Kleiderbügel Kleiderhaken Küchenschrank
water Wasserflasche Wasserfarbe Wasserleitung Wärmflasche
tea Teetasse Teekanne Teelicht Teekessel
juice Orangensaft Orangenbaum Orangenhaut Orangenschale
ice_cream Eiswaffel Eiswürfel Eiskaffee Eiszapfen
../motiv_torte Geburtstagstorte Geburtstagskarte Geburtstagslied Geburtstagsgast
../thema_zt_uhr Wanduhr Sanduhr Wandbild Wandtafel
../m_dezimal Küchenwaage Küchenlampe Küchenschere Küchentisch
../thema_gr_laengen Maßband Maßstab Maßkrug Armband
../thema_gr_liter Messbecher Messlatte Messdiener Zahnputzbecher
../m_zinsen Sparschwein Sparbuch Wildschwein Stachelschwein
../motiv_brille Schwimmbrille Schwimmbad Schwimmflosse Sonnenbrille
../m_wahrscheinlichkeit Glücksrad Glücksklee Glücksfall Zahnrad
../m_gs_deutsch Schultüte Schultasche Schultafel Schulhof
../m_prozent Preisschild Preisliste Preisträger Straßenschild
snowy Schneewolke Schneemann Schneeball Schneepflug`].map(s => s.split('\n').map(z => z.split(' '))),
  SAETZE: [`Der Hund _ laut.|bellt|liest|kocht|malt
Im Winter ist es draußen oft _.|kalt|süß|eckig|hungrig
Mia trinkt ein Glas _.|Wasser|Papier|Steine|Holz
Ich putze mir jeden Abend die _.|Zähne|Bäume|Wolken|Straßen
Die Katze _ auf dem Sofa.|schläft|rechnet|singt|bügelt
Wir kaufen Brot beim _.|Bäcker|Zahnarzt|Förster|Piloten
Mit der Schere kann man Papier _.|schneiden|trinken|hören|fragen
Im _ kann man schwimmen.|See|Baum|Buch|Schrank
Der Ball rollt _ den Tisch.|unter|weil|oder|nie
Zum Geburtstag bekommt Ali ein _.|Geschenk|Gewitter|Fieber|Loch
Ohne Wasser _ die Blumen.|vertrocknen|tanzen|rechnen|verreisen
Die _ schreibt an die Tafel.|Lehrerin|Banane|Wolke|Lampe
Nach dem Sport bin ich sehr _.|müde|eckig|flüssig|billig
Ein _ hat zwölf Monate.|Jahr|Tisch|Vogel|Dach
Tom hat Hunger und macht sich ein _.|Brötchen|Fenster|Klavier|Handtuch
Im Wald stehen viele _.|Bäume|Betten|Busse|Herde
Die Suppe ist noch zu _.|heiß|klug|schnell|traurig
Lena _ einen Brief an ihre Oma.|schreibt|trinkt|fährt|pflanzt
Zitronen schmecken _.|sauer|laut|blau|leise
Der Zug hält am _.|Bahnhof|Himmel|Teller|Kissen`,
`Der Bus hält an der _.|Haltestelle|Handtasche|Halskette|Haarspange
In der Nacht scheint der _.|Mond|Mund|Mohn|Mantel
Der Schlüssel passt nicht in das _.|Schloss|Schiff|Schild|Schaf
Vor dem Test sollte man die Vokabeln _.|wiederholen|widersprechen|widerrufen|wiegen
Jonas hat sein Handy verloren und _ es überall.|sucht|siebt|säubert|summt
Nach dem Essen _ wir das Geschirr.|spülen|spielen|sparen|sprechen
Die Straße ist glatt, deshalb fährt das Auto _.|langsam|langweilig|lauwarm|ledig
Am Automaten muss man _ bezahlen.|passend|passiert|peinlich|pausenlos
Die Mannschaft freut sich über den _.|Sieg|Sitz|Sirup|Sand
Im Herbst fallen die _ von den Bäumen.|Blätter|Bretter|Blitze|Blusen
Wer zu spät kommt, sollte sich _.|entschuldigen|entzünden|entkernen|enthaaren
Die Feuerwehr _ den Brand.|löschte|lachte|lutschte|lockte
Ohne _ kann Oma die kleine Schrift nicht lesen.|Brille|Brise|Brühe|Bremse
Nach dem Regen trat der Fluss über die _.|Ufer|Uhren|Urlaube|Umwege
Bevor du losfährst, musst du den Helm _.|aufsetzen|aufessen|aufwachen|aufkochen
Das Rezept reicht für vier _.|Personen|Perlen|Pinsel|Pausen
Wir gingen trotz des _ nach draußen.|Regens|Regals|Rechnens|Riegels
Die Ärztin sagt, ich soll viel _.|schlafen|schleifen|schleppen|schlagen
An der Kasse muss man oft _.|warten|wandern|wachsen|waschen
Der Film war so _, dass niemand redete.|spannend|sparsam|spitz|spontan`,
`Obwohl es spät war, _ die Kinder noch nicht müde.|waren|warben|warnten|wahrten
Die Ware war _, deshalb bekam ich mein Geld zurück.|beschädigt|beschäftigt|besichtigt|beschwichtigt
Statt zu streiten, sollten wir gemeinsam nach einer _ suchen.|Lösung|Löschung|Lesung|Lüftung
Je länger der Akku lädt, _ voller wird er.|desto|dessen|dafür|damit
Die Versammlung wurde _, weil zu wenige gekommen waren.|verschoben|verschroben|verschrieben|verschieden
Der Zeuge konnte sich nicht an das Kennzeichen _.|erinnern|erneuern|ernähren|erhitzen
Während die einen aufräumen, _ die anderen das Essen vor.|bereiten|beraten|berichten|bereuen
Dieses Medikament soll man nur nach dem Essen _.|einnehmen|einrahmen|einnisten|einebnen
Der Vertrag gilt erst, _ beide ihn unterschrieben haben.|wenn|wen|wem|wann
Die Wanderer verirrten sich, weil der Weg schlecht _ war.|beschildert|beschimpft|beschleunigt|bescheinigt
Der Schreiner _ das Brett auf die richtige Länge.|kürzte|kürte|küsste|kündigte
Trotz aller Vorsicht ging die Vase zu _.|Bruch|Brauch|Buch|Besuch
Strom aus Wind und Sonne gehört zu den _ Energien.|erneuerbaren|erinnerbaren|erreichbaren|erklärbaren
Weder der Trainer _ die Spieler waren zufrieden.|noch|nach|nicht|nur
Der Händler senkte den Preis, um mehr Kunden zu _.|gewinnen|gerinnen|beginnen|gewittern
Das Gericht _ den Angeklagten frei.|sprach|sprang|sprühte|sparte
Er kam zu spät, _ er pünktlich losgefahren war.|obwohl|sowohl|wohl|ob
Die Brücke ist gesperrt, deshalb müssen alle einen _ fahren.|Umweg|Umzug|Umfang|Umhang
Aus Angst, sich zu _, sagte er lieber nichts.|blamieren|blondieren|plombieren|bombardieren
Ich kenne jemanden, _ diese Aufgabe lösen kann.|der|den|dem|des`].map(s => s.split('\n').map(z => z.split('|'))),
  TEXTE: [`Der Kiosk hat heute zu. Emre kauft sein Brötchen deshalb beim Bäcker.|Wo kauft Emre sein Brötchen?|beim Bäcker|am Kiosk|in der Mensa|im Supermarkt
Mias Hund heißt Balu. Er ist klein und braun. Am liebsten frisst er Käse.|Was frisst Balu am liebsten?|Käse|Wurst|Knochen|Gras
Tim hat zwei Schwestern. Mara ist älter als er. Lilli ist jünger als er.|Wer ist am jüngsten?|Lilli|Tim|Mara|Das steht nicht im Text.
Der Bus kommt heute nicht. Paul wartet zehn Minuten. Dann geht er zu Fuß zur Schule.|Wie kommt Paul zur Schule?|zu Fuß|mit dem Bus|mit dem Fahrrad|mit dem Auto
Am Samstag backt Elif mit ihrer Oma einen Kuchen. Elif rührt den Teig. Oma schneidet die Äpfel.|Was macht Elif?|Sie rührt den Teig.|Sie schneidet Äpfel.|Sie isst Kuchen.|Sie kauft Äpfel.
Im Zoo sieht Nura zuerst die Affen. Danach geht sie zu den Löwen. Am Ende kauft sie sich ein Eis.|Wohin geht Nura direkt nach den Affen?|zu den Löwen|zum Eisstand|zum Ausgang|zu den Elefanten
Olga hat heute keinen Hunger. Sie gibt ihr Brot ihrer Freundin Zeynep. Den Apfel packt sie wieder ein.|Was macht Olga mit dem Brot?|Sie gibt es Zeynep.|Sie isst es selbst.|Sie packt es ein.|Sie wirft es weg.
Jana zieht ihre Gummistiefel an und nimmt den Schirm mit. Vor der Tür springt sie in die erste Pfütze.|Wie ist das Wetter?|Es regnet.|Es schneit.|Die Sonne scheint.|Es ist neblig.
Das rote Fahrrad gehört Max. Das blaue gehört seinem Bruder. Das grüne steht im Keller und ist kaputt.|Welches Fahrrad ist kaputt?|das grüne|das rote|das blaue|keins
Ben sucht seine Mütze. Sie liegt nicht im Schrank. Sie hängt nicht an der Tür. Da sieht er sie unter dem Bett.|Wo ist die Mütze?|unter dem Bett|im Schrank|an der Tür|auf dem Bett`,
`Das Freibad öffnet um neun Uhr. Kinder zahlen zwei Euro, Erwachsene zahlen vier Euro. Ab 17 Uhr kostet es für alle nur die Hälfte.|Was zahlt ein Kind um 18 Uhr?|einen Euro|zwei Euro|vier Euro|nichts
Bienen zeigen einander mit einem Tanz, wo es Futter gibt. Ist das Futter weit weg, tanzen sie langsam. Ist es nah, tanzen sie schnell.|Eine Biene tanzt schnell. Was bedeutet das?|Das Futter ist nah.|Das Futter ist weit weg.|Es gibt kein Futter.|Die Biene ist müde.
Für die Pizza muss der Teig zuerst eine Stunde ruhen. Danach wird er ausgerollt und belegt. Im Ofen braucht die Pizza nur noch 15 Minuten.|Was macht man direkt nach dem Ruhen?|den Teig ausrollen|den Teig kneten|die Pizza backen|die Pizza belegen
Amir steht mit dem Koffer am Bahnsteig. Auf der Anzeige steht, dass sein Zug 20 Minuten später kommt. Er setzt sich und holt sein Buch heraus.|Warum liest Amir?|Er muss warten.|Er muss lernen.|Er sitzt schon im Zug.|Er hat den Zug verpasst.
Karim will Fußball spielen. Er sucht den Ball im Keller und in der Garage. Dann fällt ihm ein, dass er ihn gestern seinem Freund Leo geliehen hat.|Wo ist der Ball?|bei Leo|im Keller|in der Garage|auf dem Sportplatz
Wer in der Bücherei ein Buch ausleiht, darf es vier Wochen behalten. Danach kostet jede weitere Woche einen Euro. Filme darf man nur eine Woche behalten.|Du bringst ein Buch nach sechs Wochen zurück. Was zahlst du?|zwei Euro|nichts|einen Euro|sechs Euro
Frau Weber hängt einen Zettel auf: „Unsere Katze Minka ist weg. Sie ist schwarz und hat eine weiße Pfote. Bitte schauen Sie auch in Ihrer Garage nach.“|Warum hängt sie den Zettel auf?|Sie sucht ihre Katze.|Sie verkauft ihre Katze.|Sie hat eine Katze gefunden.|Sie vermietet ihre Garage.
Igel schlafen im Winter. Vorher fressen sie sich dick. Im Garten finden sie unter Laub und Ästen einen guten Platz. Deshalb sollte man im Herbst nicht alles wegräumen.|Warum sollte man Laub liegen lassen?|Igel schlafen darunter.|Igel fressen das Laub.|Es hält die Wiese sauber.|Es wächst im Winter weiter.
Herr Krause schließt sein Rad jeden Abend vor dem Haus an. Heute Morgen liegt dort nur noch ein aufgebrochenes Schloss. Herr Krause schaut die Straße hinunter. Dann ruft er die Polizei.|Was ist passiert?|Das Rad wurde gestohlen.|Der Schlüssel ist weg.|Das Rad ist kaputt.|Jemand war in der Wohnung.
Hannah hat den Wecker nicht gehört. Sie rennt ohne Frühstück los. An der Schule ist alles still, und an der Tür hängt ein Zettel: „Heute kein Unterricht. Die Heizung ist ausgefallen.“|Warum ist es so still?|Niemand hat Unterricht.|Alle schreiben einen Test.|Hannah ist zu früh.|Alle sind in der Pause.`,
`Lea sagt: „Klar, ich komme gern mit zum Klettern.“ Dabei schaut sie auf den Boden und knetet ihre Finger. Den ganzen Weg über redet sie kaum ein Wort. Als der Bus vor der Kletterhalle hält, lässt sie alle anderen vor und steigt als Letzte aus.|Wie fühlt sich Lea wahrscheinlich?|unsicher|fröhlich|wütend|stolz
Eisbären leben rund um den Nordpol, Pinguine fast nur auf der Südhalbkugel. In freier Natur begegnen sie sich deshalb nie. Auf Postkarten sieht man sie trotzdem oft zusammen auf einer Eisscholle. Viele Menschen glauben darum, dass Eisbären Pinguine jagen.|Warum jagen Eisbären keine Pinguine?|Sie treffen nie aufeinander.|Eisbären fressen nur Pflanzen.|Pinguine sind ihnen zu schnell.|Pinguine schmecken ihnen nicht.
Für einen Versuch hörte eine Gruppe von Pflanzen jeden Tag Musik, die andere nicht. Alle Pflanzen bekamen gleich viel Wasser. Nach vier Wochen waren die Pflanzen mit Musik deutlich größer. Allerdings standen sie auch näher am Fenster als die anderen.|Warum beweist der Versuch nicht, dass Musik hilft?|Es könnte am Licht liegen.|Es könnte am Wasser liegen.|Die Musik war zu leise.|Vier Wochen waren zu lang.
Die Stadt will die Straße vor der Schule für Autos sperren. Viele Eltern begrüßen das, weil der Schulweg dann sicherer wird. Die Ladenbesitzer fürchten dagegen, dass weniger Kunden kommen. Der Bürgermeister schlägt vor, die Sperrung erst einmal drei Monate lang zu testen.|Warum sind die Ladenbesitzer dagegen?|Sie könnten weniger verkaufen.|Der Schulweg wird gefährlicher.|Der Test dauert ihnen zu lang.|Sie finden keinen Parkplatz.
Früher hatten die Menschen keinen Kühlschrank. Damit Lebensmittel nicht verdarben, salzten sie Fleisch, trockneten Obst oder legten Gemüse in Essig ein. Salz und Essig sorgen dafür, dass sich Bakterien kaum vermehren. Beim Trocknen fehlt ihnen das Wasser, das sie zum Leben brauchen.|Warum hält getrocknetes Obst länger?|Bakterien fehlt das Wasser.|Das Obst wird dabei sauer.|Das Salz schützt das Obst.|Die Sonne kühlt das Obst.
Die Trainerin war nach dem Spiel enttäuscht. „Wir haben nicht verloren, weil die anderen so stark waren“, sagte sie. „Vorn haben wir drei große Chancen vergeben, hinten haben wir zweimal geschlafen. Wir haben uns selbst geschlagen.“ Dann kündigte sie für Montag ein Sondertraining an.|Was meint die Trainerin?|Die eigenen Fehler waren schuld.|Die anderen waren besser.|Die Mannschaft war zu müde.|Das Training war zu hart.
Der Erfinder arbeitete zwölf Jahre an seiner Maschine. Immer wieder ging etwas schief, und die Nachbarn lachten über ihn. Als sie endlich lief, wollte plötzlich jeder sein Freund sein. Er blieb höflich, lud aber nur die eine Nachbarin ein, die ihm all die Jahre Mut gemacht hatte.|Warum lud er nur eine Nachbarin ein?|Sie hatte zu ihm gehalten.|Sie hatte die Maschine gebaut.|Sie hatte am lautesten gelacht.|Sie wohnte allein im Haus.
Im Vertrag steht: „Das Abo verlängert sich um ein Jahr, wenn es nicht spätestens einen Monat vor Ablauf schriftlich gekündigt wird.“ Das Abo von Nele läuft bis zum 31. August. Am 15. August merkt sie, dass sie es gar nicht mehr braucht, und schreibt sofort eine Kündigung.|Was passiert mit dem Abo?|Es läuft ein Jahr weiter.|Es endet am 15. August.|Es endet am 31. August.|Es endet nach einem Monat.
Opa zieht um, und Finn hat versprochen zu helfen. Während Opa eine Kiste nach der anderen zum Auto schleppt, sitzt Finn auf der Treppe und schaut auf sein Handy. Nach einer Stunde bleibt Opa vor ihm stehen und wischt sich den Schweiß von der Stirn. „Du bist mir ja eine große Hilfe“, sagt er.|Wie meint Opa den Satz?|Er ärgert sich über Finn.|Er bedankt sich bei Finn.|Er braucht keine Hilfe.|Er lobt das neue Handy.
Eine Zeitung wollte wissen, wie gern die Menschen in der Stadt lesen. Ein Reporter stellte sich einen Nachmittag lang vor die Bücherei und befragte alle, die herauskamen. Von 100 Befragten sagten 80, dass sie gern lesen. Am nächsten Tag stand in der Zeitung: „Vier von fünf Menschen in unserer Stadt lesen gern.“|Was ist das Problem an der Umfrage?|Gefragt wurden fast nur Leser.|Gefragt wurden zu viele.|80 ist falsch gerechnet.|Niemand wollte antworten.`].map(s => s.split('\n').map(z => z.split('|'))),
};
