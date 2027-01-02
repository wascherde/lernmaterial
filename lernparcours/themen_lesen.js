/* Lernparcours – Deutsch: Lesestrategien (st). Vier Strategien, je drei Stufen: Schritte 1 bis 4 leicht, 5 bis 8 mittel, 9 bis 12 schwer (einheiten.js).
 * Vorhersagen, schwierige Wörter klären, Wichtiges finden, Zusammenfassen: angelehnt an das reziproke Lesen. Alle Texte und Aufgaben sind eigene.
 * W: Text | Frage oder leer | richtige Antwort | falsche Antworten. S: Satz im Text antippen, der richtige steht in *…*
 */
(function (global) {
  'use strict';
  const { bauThema } = global.BT_BAU;
  const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const mix = xs => { const a = xs.slice(); for (let i = a.length - 1; i > 0; i--) { const j = R(0, i); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const topf = xs => { let rest = []; return () => { if (!rest.length) rest = mix(xs); return rest.pop(); }; };
  const on = (auf, x) => ({ op: 'on', t: '?', a: 0, b: 0, auf, ...x });
  const zeilen = s => s.trim().split('\n').map(z => z.split('|').map(x => x.trim()));
  const W = (auf, s) => { const t = topf(zeilen(s)); return () => { const [text, frage, ...xs] = t(), o = mix(xs); return on(frage || auf, { text, wahl: o.map(n => ({ n })), l: o.indexOf(xs[0]), key: text + frage }); }; };
  const S = (auf, s) => { const t = topf(zeilen(s)); return () => { const [frage, text] = t(), xs = text.split(/(?<=[.!?“*]) +(?=[A-ZÄÖÜ„*])/), i = xs.findIndex(x => x[0] === '*'); return on(frage || auf, { paare: { art: 'satztipp', saetze: xs.map(x => x.replace(/\*/g, '')) }, l: String(i), key: 's' + frage + text }); }; };

  // ---------------------------------------------------------------- Vorhersagen
  const V1 = W('Worum geht es wohl in diesem Text?', `
Überschrift: „Die Nacht im Kaufhaus“||Jemand wird aus Versehen eingeschlossen.|Jemand kauft sich dort ein neues Bett.|Ein Haus wird gebaut.
Überschrift: „Warum Flamingos rosa sind“||Ein Text erklärt etwas über Tiere.|Jemand streicht sein Zimmer.|Zwei Freunde streiten sich.
Überschrift: „Zelten bei Regen: fünf Tipps“||Ein Text gibt Ratschläge.|Ein Text erzählt ein Märchen.|Ein Text beschreibt einen Dieb.
Überschrift: „Das verschwundene Fahrrad“||Jemand sucht sein Rad.|Jemand gewinnt ein Radrennen.|Jemand lernt Rad fahren.
Überschrift: „Nie wieder Achterbahn!“||Jemand hat etwas Unangenehmes erlebt.|Jemand baut im Keller eine Modelleisenbahn.|Jemand verpasst den Zug zur Arbeit.
Überschrift: „So entsteht ein Handy“||Ein Text erklärt, wie etwas hergestellt wird.|Ein Text erzählt von einem Telefonstreich.|Ein Text wirbt für einen Urlaub.
Überschrift: „Der Hund, der nach Hause fand“||Ein Tier legt einen langen Weg zurück.|Ein Tier wird im Zoo geboren.|Ein Haus wird verkauft.
Überschrift: „Streit um die neue Handyregel“||In einer Schule gibt es verschiedene Meinungen.|In einem Laden sind neue Handys jetzt billiger.|Zwei Handys werden verglichen.
Überschrift: „Gefangen im Aufzug“||Jemand steckt fest und wartet auf Hilfe.|Jemand zieht in eine Wohnung im vierten Stock.|Jemand repariert ein Auto.
Überschrift: „Mein erster Auftritt“||Jemand steht zum ersten Mal auf der Bühne.|Jemand tritt auf eine Glasscherbe.|Jemand besucht zum ersten Mal einen Arzt.
Überschrift: „Pizza ohne Ofen: So geht es“||Ein Text erklärt ein Rezept.|Ein Text erzählt von einem Brand.|Ein Text berichtet über ein Restaurant in Rom.
Überschrift: „Rettung in letzter Sekunde“||Jemand ist in Gefahr und bekommt Hilfe.|Jemand räumt in letzter Zeit viel im Keller auf.|Jemand stellt seine Uhr richtig.`);
  const V2 = W('Wie geht es wohl weiter?', `
Leon packt Badehose, Handtuch und Sonnencreme in seinen Rucksack. Draußen wartet schon sein Freund mit dem Rad.||Die beiden fahren ins Schwimmbad.|Die beiden fahren zum Skifahren in die Berge.|Leon legt sich wieder ins Bett.
Die Wolken werden immer dunkler. Ein kalter Wind weht über den Grillplatz. In der Ferne donnert es.||Alle packen schnell zusammen.|Alle ziehen ihre Jacken aus.|Alle legen sich in die Sonne.
Aylin hat zwei Wochen lang jeden Tag geübt. Jetzt liegt der Mathetest vor ihr. Die erste Aufgabe kennt sie schon.||Der Test läuft gut für sie.|Sie gibt ein leeres Blatt ab.|Der Lehrer vergisst den Test.
Im Flur steht eine Pfütze. Aus der Decke tropft es. Oben hört man laut Wasser rauschen.||Jemand klingelt bei den Nachbarn oben.|Jemand gießt im Flur noch einmal die Blumen.|Jemand stellt die Heizung höher.
Der Akku zeigt noch ein Prozent. Das Ladekabel liegt zu Hause. Und Mert muss dringend seine Mutter anrufen.||Er leiht sich das Handy von einem Freund.|Er schaut noch schnell ein langes Video.|Er kauft sich ein neues Spiel.
Seit einer Stunde steht der Zug auf freier Strecke. Durch den Lautsprecher knackt es. Alle werden still.||Es kommt eine Durchsage.|Der Zug fährt ins Meer.|Die Leute singen zusammen ein Geburtstagslied.
Emma hat sich eine Katze gewünscht. Heute hat sie Geburtstag. Auf dem Tisch steht ein Korb, und darin raschelt es.||In dem Korb ist ein Tier.|In dem Korb ist die schmutzige Wäsche.|In dem Korb ist ein Geburtstagskuchen.
Can hat sein Referat zu Hause vergessen. In zehn Minuten ist er dran. Sein Bruder ist noch daheim.||Er ruft seinen Bruder an.|Er geht in die Pause und spielt Ball.|Er schreibt das Referat vom letzten Jahr ab.
Der Torwart liegt am Boden. Das Tor ist leer. Nina hat den Ball direkt vor den Füßen.||Nina schießt ein Tor.|Nina setzt sich gemütlich auf die Bank.|Nina gibt dem Torwart den Ball.
Die Spur im Schnee führt vom Hühnerstall bis zum Waldrand. Im Stall fehlen zwei Hühner.||Ein Fuchs hat die Hühner geholt.|Die Hühner sind in den Süden geflogen.|Jemand hat im Schnee Fußball gespielt.
Tom öffnet die Dose mit den Keksen. Sie ist leer. Auf dem Pullover seiner kleinen Schwester sind Krümel.||Seine Schwester hat die Kekse gegessen.|Seine Schwester backt ihm gerade neue Kekse.|Die Dose ist kaputt.
Die Glühbirne flackert. Es knistert kurz. Dann ist es im ganzen Haus dunkel.||Jemand sucht eine Taschenlampe.|Jemand schaltet den Fernseher ein.|Jemand setzt schnell eine Sonnenbrille auf.`);
  const V3 = W('Achte auf das kleine Wort. Wie geht der Satz weiter?', `
Es regnete den ganzen Tag. Trotzdem …||gingen wir wandern.|blieben wir im Trockenen.|war der Himmel grau.
Der Weg war gesperrt. Deshalb …||mussten wir umkehren.|kamen wir schnell durch.|war die Straße breit.
Paul wollte gerade gehen, aber …||da klingelte das Telefon.|er zog schon seine Schuhe an.|er nahm seine Jacke mit.
Zuerst mischt man Mehl und Wasser. Danach …||knetet man den Teig.|kauft man das Mehl.|hatte man Hunger.
Obwohl Sara große Angst hatte, …||sprang sie vom Turm.|blieb sie lieber unten stehen.|lief sie schnell weg.
Der Film war so spannend, dass …||niemand etwas sagte.|alle gähnten.|viele schon früh nach Hause gingen.
Das Handy ist nicht nur teuer, sondern auch …||schlecht verarbeitet.|sehr preiswert.|billig zu haben.
Je länger wir warteten, desto …||ungeduldiger wurden wir.|früher kamen wir an.|weniger Zeit verging.
Niemand glaubte an das Team. Doch am Ende …||gewann es den Pokal.|verlor es wie immer.|hatten alle recht.
Nachdem der Regen aufgehört hatte, …||spielten sie draußen weiter.|holten sie schnell die Schirme heraus.|wurde es noch nasser.
Ich lerne heute Vokabeln, damit …||ich den Test schaffe.|ich gestern krank war.|das Buch blau ist.
Entweder wir beeilen uns, oder …||wir verpassen den Bus.|wir sind sehr schnell.|wir kommen pünktlich.`);
  // ---------------------------------------------------------------- Schwierige Wörter klären
  const K1 = W('', `
Der Hund war völlig durchnässt, also nass bis auf die Haut.|Was bedeutet „durchnässt“?|ganz nass|sehr müde|ziemlich hungrig
Die Ware ist fragil. Das heißt, sie geht leicht kaputt.|Was bedeutet „fragil“?|zerbrechlich|sehr teuer|frisch gewaschen
Viele Tiere sind nachtaktiv. Sie schlafen am Tag und jagen in der Nacht.|Was bedeutet „nachtaktiv“?|in der Nacht wach|immer müde|ohne Angst im Dunkeln
Ein Vegetarier isst kein Fleisch.|Wer ist ein „Vegetarier“?|jemand, der kein Fleisch isst|jemand, der Fleisch verkauft|jemand, der sehr viel und oft isst
Wir trafen uns im Foyer, also in der großen Eingangshalle des Kinos.|Was ist ein „Foyer“?|eine Eingangshalle|ein Kinosaal|ein Parkplatz
Der Zug hat Verspätung. Er kommt zehn Minuten später als geplant.|Was bedeutet „Verspätung“?|etwas kommt zu spät|etwas fällt aus|etwas ist zu voll
Die Mannschaft war komplett. Alle elf Spielerinnen waren da.|Was bedeutet „komplett“?|vollständig|nervös|erfolgreich
Mia ist sehr spontan. Sie entscheidet sich oft ganz schnell, ohne lange zu planen.|Was bedeutet „spontan“?|ohne langes Planen|ohne jede Freude|ohne viel Geld
Der Eintritt ist gratis. Niemand muss etwas bezahlen.|Was bedeutet „gratis“?|kostenlos|verboten|ausverkauft
Man nennt Wale auch Säugetiere, weil sie ihre Jungen mit Milch füttern.|Was tun „Säugetiere“?|Sie füttern ihre Jungen mit Milch.|Sie legen ihre Eier in den warmen Sand.|Sie leben alle im Meer.
Der Koch würzte die Suppe. Er gab Salz, Pfeffer und Kräuter hinein.|Was bedeutet „würzen“?|Gewürze hineingeben|das heiße Wasser abgießen|lange umrühren
Das Spiel wurde vertagt. Es findet erst nächste Woche statt.|Was bedeutet „vertagt“?|auf später verschoben|schon beendet|live im Fernsehen gezeigt`);
  const K2 = W('', `
Die Brücke ist einsturzgefährdet. Niemand darf sie betreten.|Was bedeutet „einsturzgefährdet“?|Sie könnte zusammenbrechen.|Sie ist gerade neu gebaut.|Sie ist bei Touristen sehr beliebt.
Er schlich auf Zehenspitzen an der schlafenden Katze vorbei.|Was bedeutet „schleichen“?|ganz leise gehen|laut stampfen|schnell rennen
Die Schlucht war so tief, dass man den Boden nicht sehen konnte.|Was ist eine „Schlucht“?|ein tiefes, enges Tal|ein hoher Baum|ein breiter Fluss
Nach drei Tagen ohne Essen war der Wanderer völlig entkräftet.|Was bedeutet „entkräftet“?|sehr schwach|sehr stark|sehr wütend
Der Verkäufer feilschte so lange, bis der Kunde doch noch zehn Euro mehr bezahlte.|Was bedeutet „feilschen“?|um den Preis verhandeln|die Sachen gut einpacken|Geld verlieren
Die Forscher entdeckten die Überreste eines Schiffes: ein paar Balken und einen Anker.|Was sind „Überreste“?|was noch übrig ist|was neu gebaut wird|was sehr teuer ist
Der Junge beteuerte immer wieder, dass er nichts gestohlen hatte. Aber niemand glaubte ihm.|Was bedeutet „beteuern“?|fest versichern|leise weinen|heimlich planen
Der Nebel war so dicht, dass wir uns verirrten und den Weg nicht mehr fanden.|Was bedeutet „sich verirren“?|sich verlaufen|sich verletzen|sich verabreden
Nach dem Sturm war der Keller überflutet. Das Wasser stand bis zum Knie.|Was bedeutet „überflutet“?|voller Wasser|voller Staub|voller Leute
Die Wohnung ist geräumig. Sogar das große Sofa passt leicht hinein.|Was bedeutet „geräumig“?|mit viel Platz|sehr sauber|weit oben
Sie musterte den Fremden von oben bis unten.|Was bedeutet „mustern“?|genau ansehen|etwas aufmalen|laut beschimpfen
Der Händler besitzt ein Lager, in dem Hunderte Kisten gestapelt sind.|Was bedeutet „gestapelt“?|aufeinandergestellt|weggeworfen|angemalt`);
  const K3 = W('', `
Als Jan die Rechnung sah, fiel er aus allen Wolken. Mit 300 Euro hatte er nicht gerechnet.|Was bedeutet „aus allen Wolken fallen“?|sehr überrascht sein|mit dem Flugzeug reisen|sich stark verletzen
Lena drückt ein Auge zu, als ihr Bruder wieder zu spät kommt.|Was bedeutet „ein Auge zudrücken“?|nicht so streng sein|müde werden|genau hinschauen
Die neue Regel stieß auf Widerstand. Viele Eltern schrieben Briefe dagegen.|Was bedeutet „auf Widerstand stoßen“?|abgelehnt werden|gefeiert werden|vergessen werden
Der Trainer war skeptisch. Er schüttelte den Kopf und wollte erst einen Beweis sehen.|Was bedeutet „skeptisch“?|voller Zweifel|voller Freude|voller Energie
Plastik ist sehr langlebig. Eine Flasche braucht im Meer oft Hunderte Jahre, bis sie zerfällt.|Was bedeutet „langlebig“?|Es hält sehr lange.|Es lebt im Meer.|Es ist sehr lang.
Der Star äußerte sich nicht zu den Gerüchten. Er sagte den Reportern kein Wort.|Was bedeutet „sich äußern“?|etwas dazu sagen|sich verkleiden|nach draußen gehen
Nach dem Streit herrschte Funkstille. Die beiden schrieben sich eine Woche lang nicht.|Was bedeutet hier „Funkstille“?|Sie hatten keinen Kontakt.|Ihr Radio war kaputt.|Sie hatten beide kein Internet.
Die Zahl der Bienen nimmt drastisch ab. In wenigen Jahren ist die Hälfte verschwunden.|Was bedeutet „drastisch“?|sehr stark|ganz langsam|ein wenig
Um Strom zu sparen, ersetzte die Schule alle alten Lampen durch neue.|Was bedeutet „ersetzen“?|austauschen|ausschalten|putzen
Das Medikament lindert die Schmerzen. Ganz weg sind sie danach aber nicht.|Was bedeutet „lindern“?|schwächer machen|stärker machen|für immer heilen
Er nahm den Vorwurf auf die leichte Schulter und machte einfach weiter wie vorher.|Was bedeutet „auf die leichte Schulter nehmen“?|nicht ernst nehmen|auf dem Rücken tragen|lange darüber nachdenken
Die Firma stellt niemanden mehr ein. Im Gegenteil: Sie muss Leute entlassen.|Was bedeutet hier „entlassen“?|jemandem die Arbeit kündigen|jemanden zum Mittagessen einladen|jemandem mehr Geld geben`);
  // ---------------------------------------------------------------- Wichtiges finden
  const F1 = S('', `
Wer hat das Feuer entdeckt? Tippe den Satz an.|Am Dienstag brannte in Lauterbach eine Scheune. *Ein Radfahrer sah den Rauch als Erster.* Das Feuer begann gegen neun Uhr am Abend. Verletzt wurde niemand.
Wann begann das Feuer? Tippe den Satz an.|In Lauterbach brannte eine Scheune. Ein Radfahrer sah den Rauch als Erster. *Das Feuer begann gegen neun Uhr am Abend.* Verletzt wurde niemand.
Wo findet das Konzert statt? Tippe den Satz an.|Die Schulband gibt ihr erstes Konzert. *Gespielt wird in der alten Turnhalle.* Los geht es am Freitag um 18 Uhr. Der Eintritt kostet zwei Euro.
Was kostet der Eintritt? Tippe den Satz an.|Die Schulband gibt ihr erstes Konzert. Gespielt wird in der alten Turnhalle. Los geht es am Freitag um 18 Uhr. *Eine Karte gibt es für zwei Euro.*
Warum fällt der Sportunterricht aus? Tippe den Satz an.|Am Montag ist die Turnhalle geschlossen. *Nach dem Sturm ist das Dach undicht.* Die Klassen gehen stattdessen spazieren. Ab Mittwoch ist alles wieder normal.
Was machen die Klassen stattdessen? Tippe den Satz an.|Am Montag ist die Turnhalle geschlossen. Nach dem Sturm ist das Dach undicht. *Die Klassen gehen spazieren.* Ab Mittwoch ist alles wieder normal.
Wohin ist der Papagei geflogen? Tippe den Satz an.|Papagei Rocco ist aus seinem Käfig entkommen. Die Tür stand einen Spalt offen. *Nachbarn sahen ihn auf dem Dach der Bäckerei.* Mit einer Banane lockte man ihn zurück.
Wie hat man den Papagei gefangen? Tippe den Satz an.|Papagei Rocco ist aus seinem Käfig entkommen. Die Tür stand einen Spalt offen. Nachbarn sahen ihn auf dem Dach der Bäckerei. *Mit einer Banane lockte man ihn zurück.*
Was sammeln Regenwürmer? Tippe den Satz an.|Regenwürmer leben unter der Erde. Sie haben keine Augen. *Dort unten sammeln sie alte Blätter.* Bei Regen kommen sie nach oben.
Wer hat das Rennen gewonnen? Tippe den Satz an.|Beim Schulfest gab es ein Seifenkistenrennen. Acht Teams bauten ihre Wagen selbst. *Am schnellsten war die rote Kiste der 7b.* Ein Wagen verlor unterwegs ein Rad.
Wie viele Teams machten mit? Tippe den Satz an.|Beim Schulfest gab es ein Seifenkistenrennen. *Acht Gruppen bauten ihre Wagen selbst.* Am schnellsten war die rote Kiste der 7b. Ein Wagen verlor unterwegs ein Rad.
Seit wann gibt es den Laden? Tippe den Satz an.|In der Bahnhofstraße verkauft Herr Yildiz alte Schallplatten. *Er eröffnete sein Geschäft im Jahr 1994.* Viele Kunden kommen von weit her. Am liebsten hört er selbst Jazz.`);
  const F2 = S('Ein Satz sagt, worum es im ganzen Text geht. Tippe ihn an.', `
|*Ameisen arbeiten sehr gut zusammen.* Einige suchen Futter. Andere pflegen die Eier. Wieder andere bewachen den Eingang.
|Der eine trägt Zeitungen aus. Die andere führt Hunde spazieren. Manche helfen im Supermarkt. *Viele Jugendliche verdienen sich etwas dazu.*
|*Ein Smartphone kann ganz schön ablenken.* Ständig leuchtet eine Nachricht auf. Dann schaut man kurz ein Video. Schon ist eine Stunde vorbei.
|Der Eisbär hat ein dickes Fell. Darunter liegt eine Fettschicht. Sogar seine Pfoten sind behaart. *So ist er gut gegen die Kälte geschützt.*
|*Die Klassenfahrt begann mit viel Pech.* Der Bus hatte eine Panne. Ein Koffer ging verloren. In der Jugendherberge gab es kein warmes Wasser.
|Mit Wasser kann man kochen. Man braucht es zum Waschen. Auch Pflanzen und Tiere trinken es. *Ohne Wasser gäbe es kein Leben.*
|*Skaten ist anstrengender, als es aussieht.* Man braucht starke Beine. Der Bauch muss fest sein. Und ohne Gleichgewicht fällt man sofort.
|Herr Klein grüßt jeden Morgen. Er trägt der Nachbarin die Einkäufe hoch. Im Winter streut er für alle den Gehweg. *Er ist der netteste Mensch im ganzen Haus.*
|*Früher war Wäschewaschen harte Arbeit.* Das Wasser kam aus dem Brunnen. Man rieb die Kleidung mit der Hand. Das dauerte einen ganzen Tag.
|Im Frühling sind viele Wege nass. Im Sommer wird es oft zu heiß. Im Winter liegt manchmal Schnee. *Die beste Zeit zum Wandern ist der Herbst.*
|*Gegen Schluckauf hat jeder einen anderen Trick.* Einer hält die Luft an. Die Nächste trinkt Wasser im Kopfstand. Wieder andere lassen sich erschrecken.
|Die Haut einer Banane ist praktisch. Man braucht kein Messer. Sie macht satt und gibt Energie. *Die Banane ist der perfekte Snack beim Sport.*`);
  const F3 = S('Ein Satz ist nicht wichtig. Tippe ihn an.', `
|Am Samstag wurde im Stadtpark eine Bombe aus dem Krieg gefunden. Rund 400 Menschen mussten ihre Häuser verlassen. *Einer von ihnen trug eine grüne Mütze.* Am Abend war die Bombe entschärft.
|Zum Löschen eines kleinen Feuers hilft eine Decke aus Wolle. Lege sie über die Flammen. *Decken gibt es in vielen schönen Farben.* So bekommt das Feuer keine Luft mehr.
|Der Blauwal ist das größte Tier der Erde. Er wird bis zu 30 Meter lang. *Mein Onkel hat ein Buch über Wale.* Trotzdem frisst er nur winzige Krebse.
|Der Bus zur Klassenfahrt fährt um acht Uhr ab. Treffpunkt ist der Parkplatz. *Der Parkplatz wurde vor drei Jahren gebaut.* Bringt ein Lunchpaket mit.
|Ein Dieb stahl am Montag drei Fahrräder. Die Polizei sucht Zeugen. *Fahrrad fahren ist sehr gesund.* Wer etwas gesehen hat, soll sich melden.
|Schneide die Zwiebeln klein. Brate sie kurz in Öl. *Meine Oma mag keine Zwiebeln.* Gib dann die Tomaten dazu.
|Der Vulkan brach in der Nacht aus. Lava floss ins Tal. *Ein Reporter trank gerade Kaffee.* Zum Glück war das Dorf schon leer.
|Nina verliert im Zug ihr Portemonnaie. Ein Mann findet es. *Er hat an diesem Tag einen Schal um.* Er bringt es ihr noch am Abend nach Hause.
|Schlaf ist wichtig für das Gehirn. Jugendliche brauchen etwa neun Stunden. *Betten gibt es aus Holz oder Metall.* Wer zu wenig schläft, kann sich schlecht konzentrieren.
|Der Fluss trat nach dem Regen über die Ufer. Zwei Straßen wurden gesperrt. *In einer davon wohnt ein Zahnarzt.* Die Feuerwehr pumpte Keller leer.
|Wespen greifen nur an, wenn sie sich bedroht fühlen. Bleib also ruhig. *Im letzten Jahr war der Sommer schön.* Puste sie nicht an, denn das macht sie wild.
|Jonas will Tischler werden. Er macht ein Praktikum in einer Werkstatt. *Die Werkstatt hat ein blaues Tor.* Nach zwei Wochen bietet der Chef ihm eine Lehrstelle an.`);
  // ---------------------------------------------------------------- Zusammenfassen
  const Z1 = W('Welche Überschrift passt am besten?', `
Igel fressen sich im Herbst dick. Dann suchen sie einen Haufen aus Laub. Dort schlafen sie bis zum Frühling.||So überwintert der Igel|Zu viel Laub im Garten|Was Tiere im Sommer machen
Der Wecker klingelte nicht. Der Bus war weg. Und in der Schule merkte Tim, dass er zwei verschiedene Schuhe trug.||Ein Morgen voller Pech|Neue Schuhe für Tim|Mit dem Bus in den Urlaub
Man braucht Mehl, Eier und Milch. Alles wird verrührt. Dann kommt der Teig dünn in die heiße Pfanne.||Pfannkuchen selbst machen|Gesunde Getränke|Eier vom Bauernhof
Viele Jugendliche hören beim Lernen Musik. Ruhige Lieder stören kaum. Bei Liedern mit Text macht man mehr Fehler.||Musik beim Lernen|Die besten Lieder des Jahres|Ein Instrument lernen
Das Team lag 0 : 3 zurück. In der zweiten Halbzeit fielen vier Tore. Am Ende tanzten alle im Regen.||Was für eine Aufholjagd!|Training fällt aus|Regen stoppt das Spiel
Ein Mann warf 1978 eine Flasche mit einem Brief ins Meer. 40 Jahre später fand ihn ein Mädchen in Schottland.||Post nach 40 Jahren|Müll am Strand|Ein schöner Urlaub in Schottland
Der Sitz muss fest sein. Bremsen und Licht müssen funktionieren. Auch die Reifen brauchen genug Luft.||Ist dein Rad sicher?|Ein neues Rad kaufen|Radtour am Fluss
Die Klasse 8a pflanzte am Montag 50 Bäume. Alte Bäume waren im trockenen Sommer gestorben. Nun soll der Wald wieder wachsen.||Klasse hilft dem Wald|Ein Sommer im Schwimmbad|Möbel aus Holz
Mücken riechen unseren Atem. Auch Schweiß lockt sie an. Darum wird mancher öfter gestochen als andere.||Wen Mücken gerne stechen|Wie Mücken fliegen|Hilfe bei Schnupfen
Ben übte jeden Tag vor dem Spiegel. Beim Vortrag zitterte nur noch seine Hand. Am Ende klatschten alle.||Üben hilft gegen Lampenfieber|Ein neuer Spiegel|Warum Hände oft kalt werden
Delfine rufen sich mit Pfiffen. Jeder Delfin hat seinen eigenen Pfiff. Der ist wie ein Name.||Wie Delfine sich rufen|Delfine fressen Fisch|Schwimmen mit Delfinen
Das Museum sollte um 18 Uhr schließen. Zwei Mädchen saßen noch im Café und merkten nichts. Erst der Nachtwächter ließ sie hinaus.||Eingeschlossen im Museum|Kaffee und Kuchen|Der neue Nachtwächter`);
  const Z2 = W('Welcher Satz fasst den Text am besten zusammen?', `
Lina wollte einen Kuchen backen. Sie vergaß den Zucker und nahm Salz. Ihr Bruder spuckte den ersten Bissen wieder aus.||Lina verwechselt beim Backen Zucker und Salz.|Lina hat einen Bruder, der gern Kuchen isst.|Lina kann besonders gut backen.
Strauße können nicht fliegen. Dafür rennen sie bis zu 70 Kilometer pro Stunde. Mit einem Tritt können sie sogar einen Löwen vertreiben.||Strauße sind schnell und stark, obwohl sie nicht fliegen.|Löwen haben Angst vor allen Vögeln, die groß sind.|Strauße rennen 70 Kilometer weit.
Der alte Mann fütterte jeden Tag die Krähen. Eines Tages brachten sie ihm einen Knopf. Später folgten ein Ring und eine Münze.||Krähen bedanken sich bei einem Mann mit Geschenken.|Ein Mann verliert einen Ring im Park.|Ein Mann sammelt im Park gern Knöpfe, Ringe und Münzen.
Im Winter war das Jugendzentrum kalt. Die Jugendlichen sammelten Geld. Sie verkauften Waffeln und wuschen Autos. Nun gibt es eine neue Heizung.||Jugendliche sammeln Geld für eine neue Heizung.|Jugendliche essen im Winter gern Waffeln.|Das Jugendzentrum muss schließen.
Viele werfen Brot weg, sobald es hart ist. Dabei kann man daraus noch viel machen: Croutons, Semmelbrösel oder süßen Auflauf.||Hartes Brot kann man noch gut verwenden.|Viele Menschen mögen keinen süßen Auflauf.|Brot wird nach einem Tag hart.
Samu traute sich nicht, die neue Mitschülerin anzusprechen. Er schrieb ihr einen Zettel. Sie schrieb zurück: „Endlich! Ich war auch zu schüchtern.“||Zwei Schüchterne lernen sich durch einen Zettel kennen.|Samu verliert in der Schule einen Zettel.|Eine neue Schülerin ärgert Samu.
Auf dem Mond gibt es keine Luft und keinen Wind. Darum sind die Fußspuren der Astronauten von 1969 dort bis heute zu sehen.||Fußspuren bleiben auf dem Mond sehr lange erhalten.|Astronauten tragen auf dem Mond ganz besondere Schuhe.|Auf dem Mond ist es oft windig.
Familie Öz suchte im ganzen Haus nach der Brille vom Opa. Sie schauten unter das Sofa und in den Kühlschrank. Opa hatte sie auf dem Kopf.||Alle suchen eine Brille, die Opa auf dem Kopf trägt.|Opa braucht dringend eine neue Brille mit anderen Gläsern.|Familie Öz räumt den Kühlschrank auf.
Im Supermarkt steht das Teure meistens in Augenhöhe. Die günstigen Sachen liegen oft ganz unten. Wer sich bückt, spart Geld.||Günstige Waren stehen im Supermarkt oft unten.|Im Supermarkt ist alles sehr teuer.|Man soll beim Einkaufen seinen Rücken schonen.
Die Klasse wollte am See grillen. Keiner hatte an Kohle gedacht. Also gab es kalte Würstchen und einen Sprung ins Wasser. Alle fanden den Tag toll.||Trotz vergessener Kohle hat die Klasse einen schönen Tag.|Die Klasse fährt ohne Grillen enttäuscht wieder nach Hause.|Die Klasse lernt, wie man richtig grillt.
Bienen zeigen einander den Weg zu Blumen. Dazu tanzen sie im Stock. Die Richtung und das Tempo verraten, wo das Futter ist.||Bienen erklären den Weg zum Futter mit einem Tanz.|Bienen tanzen, weil sie fröhlich sind.|Bienen finden Blumen nur durch Zufall.
Der Strom fiel aus. Kein Fernseher, kein Internet. Nach einer Weile holte die Mutter ein altes Kartenspiel. Erst um Mitternacht gingen alle ins Bett.||Ein Stromausfall bringt die Familie zum Spielen zusammen.|Die ganze Familie geht wegen der Dunkelheit sehr früh schlafen.|Die Mutter repariert den Strom um Mitternacht.`);
  const Z3 = W('Was gehört in die Zusammenfassung?', `
Ein Mädchen fand am Bahnhof einen Umschlag mit 2000 Euro. Es regnete leicht. Sie brachte das Geld zur Polizei. Der Besitzer schenkte ihr zum Dank ein Fahrrad.||Ein Mädchen gibt viel Geld zurück und wird belohnt.|Ein Mädchen wartet am Bahnhof im Regen auf den Zug.|Ein Mädchen kauft sich von 2000 Euro ein Fahrrad.
Kaugummi ist schon uralt. Vor 9000 Jahren kauten Menschen das Harz von Birken. Damit klebten sie auch Werkzeuge. Heute besteht Kaugummi meist aus Kunststoff.||Menschen kauen seit Tausenden Jahren, früher Harz, heute Kunststoff.|Birken wachsen in vielen Ländern und haben weißes Holz.|Werkzeuge klebte man vor 9000 Jahren mit Kaugummi aus Kunststoff.
Kemal war neu in der Klasse. In der Pause stand er allein. Dann sah jemand, wie er den Ball zehnmal auf dem Kopf hielt. Am nächsten Tag wollten ihn beide Teams.||Kemal findet durch sein Können am Ball Anschluss.|Kemal steht in jeder Pause allein auf dem Schulhof.|Kemal hat einen neuen Ball bekommen.
In der Wüste ist es am Tag sehr heiß, in der Nacht oft eiskalt. Der Sand speichert die Wärme schlecht. Und ohne Wolken entweicht sie schnell.||In der Wüste wird es nachts kalt, weil die Wärme schnell entweicht.|In der Wüste gibt es sehr viel Sand, aber nur wenige Wolken und Tiere.|In der Wüste ist es am Tag und in der Nacht gleich heiß.
Oma Hilde ist 82. Sie wollte wissen, was ihre Enkel den ganzen Tag spielen. Jetzt hat sie selbst ein Konto und gewinnt fast jede Runde.||Eine Oma probiert ein Computerspiel aus und wird richtig gut.|Eine Oma verbietet ihren Enkeln das Spielen am Computer.|Eine Oma ist 82 Jahre alt und hat mehrere Enkel.
Wer beim Lernen alles nur liest, vergisst viel. Besser ist es, das Buch zuzuklappen und sich selbst Fragen zu stellen. Das ist anstrengend, aber es wirkt.||Sich selbst abzufragen hilft mehr, als nur zu lesen.|Bücher soll man nach dem Lernen immer zuklappen.|Lernen ist anstrengend, darum vergisst man viel.
Der Künstler klebte eine Banane an die Wand. Viele lachten. Dann kaufte jemand das Werk für über 100 000 Euro. Ein Besucher aß die Banane später auf.||Eine angeklebte Banane wird als Kunstwerk teuer verkauft.|Ein Besucher im Museum hat großen Hunger auf Obst.|Ein Künstler malt ein Bild von einer Banane.
Die Jungen wollten nur kurz auf die Insel im See. Dann trieb ihr Boot davon. Sie winkten mit einem roten T-Shirt. Nach vier Stunden sah sie eine Anglerin.||Zwei Jungen sitzen auf einer Insel fest und werden gerettet.|Eine Anglerin fängt im See nach vier Stunden einen Fisch.|Zwei Jungen verlieren beim Baden ein rotes T-Shirt.
Pinguine brüten bei minus 50 Grad. Damit niemand erfriert, stehen sie dicht zusammen. Immer wieder tauschen sie die Plätze: Wer außen stand, darf nach innen.||Pinguine wärmen sich gegenseitig und wechseln dabei die Plätze.|Pinguine streiten sich in der Kälte um den besten Platz.|Pinguine brüten ihre Eier nur im warmen Sommer aus.
Mila verkaufte ihre alten Comics auf dem Flohmarkt. Ein Mann zahlte fünf Euro für ein Heft. Zu Hause las sie im Internet: Es war 800 Euro wert.||Mila verkauft ein wertvolles Heft viel zu billig.|Mila verdient auf dem Flohmarkt 800 Euro.|Mila liest zu Hause gern alte Comics.
Mit Lärm im Ohr schläft man schlechter, auch wenn man nicht aufwacht. Der Körper bleibt in Alarm. Ohrstöpsel oder ein geschlossenes Fenster helfen.||Lärm stört den Schlaf, aber man kann etwas dagegen tun.|Ohrstöpsel sind teuer und drücken beim Schlafen im Ohr.|Wer nicht aufwacht, den stört der Lärm auch nicht.
Der Ort hatte keinen Supermarkt mehr. Darum stellten die Leute einen Automaten auf. Dort gibt es Milch, Eier und Brot von Bauern aus der Nähe, Tag und Nacht.||Ein Dorf ohne Laden versorgt sich mit einem Automaten.|Ein Supermarkt verkauft jetzt auch Eier vom Bauern.|In einem Dorf wird nachts Milch gestohlen.`);

  const ST = [
    ['Von der Überschrift aus', V1, 'Lies zuerst die Überschrift. Überlege: Worum könnte es gehen?', '„Die Nacht im Kaufhaus“: Vielleicht wird jemand eingeschlossen.'],
    ['Im Satz steht die Erklärung', K1, 'Lies den Satz davor und danach. Oft steht dort, was das Wort bedeutet.', 'Der Eintritt ist gratis. Niemand muss etwas bezahlen.'],
    ['W-Fragen beantworten', F1, 'Frage den Text: Wer? Was? Wann? Wo? Warum?', 'Wann? Das Feuer begann gegen neun Uhr.'],
    ['Die passende Überschrift', Z1, 'Eine gute Überschrift passt zum ganzen Text, nicht nur zu einem Satz.', 'Igel im Laub, Schlaf bis zum Frühling: So überwintert der Igel'],
    ['Aus dem Anfang schließen', V2, 'Achte auf Hinweise: Was ist passiert, was liegt bereit, wer ist da?', 'Badehose und Handtuch: Es geht ins Schwimmbad.'],
    ['Aus dem Satz erschließen', K2, 'Setze deine Vermutung in den Satz ein. Ergibt er noch Sinn?', 'Er schlich (ging ganz leise) an der Katze vorbei.'],
    ['Der wichtigste Satz', F2, 'Ein Satz sagt das Wichtigste. Die anderen geben nur Beispiele.', 'Ameisen arbeiten gut zusammen. Einige suchen Futter …'],
    ['In einem Satz sagen', Z2, 'Frage dich: Wer macht was, und was kommt dabei heraus?', 'Lina verwechselt beim Backen Zucker und Salz.'],
    ['Kleine Wörter verraten viel', V3, 'Trotzdem, aber und obwohl kündigen etwas Unerwartetes an. Deshalb kündigt eine Folge an.', 'Es regnete. Trotzdem gingen wir wandern.'],
    ['Redewendungen und Fremdwörter', K3, 'Redewendungen meinen nicht genau das, was dasteht. Der Rest vom Text hilft dir.', 'Er fiel aus allen Wolken: Er war sehr überrascht.'],
    ['Unwichtiges weglassen', F3, 'Lass einen Satz weg. Versteht man den Text noch genauso gut? Dann war er unwichtig.', 'Einer von ihnen trug eine grüne Mütze. (unwichtig)'],
    ['Längere Texte zusammenfassen', Z3, 'Lass Zahlen, Farben und Wetter weg. Nenne nur, was wirklich zählt.', 'Ein Mädchen gibt viel Geld zurück und wird belohnt.'],
  ];
  const stufen = ['Grundlagen', 'Vertiefung', 'Entfaltung'].map(n => ({ name: n, bereich: n, grenze: 20000 }));
  const B = bauThema({ id: 'st', lkey: 'stl', neu: true, name: 'Lesestrategien', kurz: ['Lese-', 'strategien'], erste: 4, fehlerMuster: () => [], stufen, liste: () => ST.map((s, i) => [s[0], Math.floor(i / 4), s[2], s[1]]),
    levels: stufen.map((s, i) => ({ nr: i + 1, name: s.name, schritte: [1, 2, 3, 4].map(n => i * 4 + n), text: '', tipp: '' })) });
  Object.assign(B, { FACH: 'deutsch', NUR_TEILE: true, UEBEN: () => 8, WISSEN: k => { const s = ST[+k.slice(2) - 1] || ST[0]; return { p: [s[2]], b: s[3] }; } });   // NUR_TEILE: im Menü nur die vier Strategien, ohne Check In und „Alles gemischt“
  global.BT_THEMEN.st = B;
  global.BT_STRATEGIEN = ST;
})(typeof window !== 'undefined' ? window : globalThis);
