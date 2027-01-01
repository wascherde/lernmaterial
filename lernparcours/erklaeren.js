// „Erklär’s mir“: Der Chat erklärt ein Unterthema in kurzen Schritten. Alles hier ist fest geschrieben, es geht also ohne Concierge AI.
// Schlüssel: Thema:Nummer des Unterthemas wie in einheiten.js; nur das Thema = Überblick („Thema erklären“ im Menü).
// s = Schritte: [Text, Beispiel, noch ein Beispiel, einfacher gesagt]; f = Zwischenfrage: [Frage, [richtig, falsch, falsch], Lob, Hilfe]; q = typische Fragen: [Frage, Antwort]
// Ein Thema bekommt immer alles auf einmal: den Überblick und jedes Unterthema, nie nur einzelne Teile (einheitlich in allen Fächern).
// Beginnt das Beispiel mit ~, ist es kein Beispiel, sondern gehört zur Erklärung (Regeln, Begriffe, Vergleiche) und steht ohne weiße Fläche da. Weiß ist nur ein echtes Beispiel.
// Neue Zeile im Beispiel: |. Nach Änderungen: node erklaerungen_ausgeben.js (Textfassung für die Concierge AI)
(() => {
  // Prozentstreifen, genau gezeichnet: oben Prozent, unten der Wert
  const streifen = (p, teil, ganz) => { const W = 240, x = W * p / 100, t = (X, Y, s, a = 'middle') => `<text x="${X}" y="${Y}" text-anchor="${a}">${s}</text>`;
    return `<svg class="erk-s" viewBox="-14 0 ${W + 28} 74" role="img" aria-label="${p} % sind ${teil}, 100 % sind ${ganz}"><rect x="0" y="24" width="${W}" height="24" rx="5" fill="#fff" stroke="#1d1d1f" stroke-width="2"/><path d="M5 24H${x}V48H5a5 5 0 0 1-5-5V29a5 5 0 0 1 5-5Z" fill="#5B94D6" stroke="#1d1d1f" stroke-width="2"/>${p < 25 ? '' : t(0, 16, '0 %', 'start')}${t(x, 16, p + ' %')}${t(W, 16, '100 %', 'end')}${t(x, 66, teil)}${t(W, 66, ganz, 'end')}</svg>`; };
  const E = {
    // ------------------------------------------------ Inhaltsangabe
    ia: { bild: 'm_schreiben', s: [
      ['Eine Inhaltsangabe sagt kurz, worum es in einem Text geht. Wer sie liest, versteht die Geschichte, ohne sie zu kennen.', '~Jemand fragt dich: „Worum geht es in dem Buch?“ Du antwortest in wenigen Sätzen. Genau das ist eine Inhaltsangabe.'],
      ['Sie hat immer drei Teile.', '~<b>Einleitung:</b> Titel, Autor, Textsorte und Thema|<b>Hauptteil:</b> das Wichtigste der Reihe nach|<b>Schluss:</b> wie es ausgeht oder was die Geschichte zeigt'],
      ['Dazu gibt es vier Regeln.', '~Schreibe im <b>Präsens</b>.|Bleibe <b>sachlich</b>, ohne deine Meinung.|Benutze keine <b>wörtliche Rede</b>.|Schreibe in <b>eigenen Worten</b>.'],
      ['So sieht eine fertige Inhaltsangabe aus.', '<b>Einleitung:</b> In der Kurzgeschichte „Der letzte Bus“ von Jana Reutholz geht es darum, wie aus einem Missgeschick etwas Gutes entsteht.|<b>Hauptteil:</b> Tim verpasst den letzten Bus und geht zu Fuß. Unterwegs findet er seinen gestürzten Nachbarn. Er ruft Hilfe und bleibt bei ihm. Später bedankt sich der Nachbar bei Tim.|<b>Schluss:</b> Am Ende zeigt sich, dass der verpasste Bus ein Glück für den Nachbarn war.']],
      f: ['Was gehört nicht in eine Inhaltsangabe?', ['deine Meinung', 'das Ende der Geschichte', 'die Hauptfiguren'], 'Eine Inhaltsangabe bleibt sachlich.', 'Das gehört hinein, sonst versteht man die Geschichte nicht. Was hat mit der Geschichte selbst nichts zu tun?'],
      q: [['Wie lang soll sie sein?', 'Viel kürzer als der Text. Für eine kurze Geschichte reichen oft sechs bis zehn Sätze.'], ['Darf ich das Ende verraten?', 'Ja, das musst du sogar. Eine Inhaltsangabe soll nicht spannend machen, sondern alles Wichtige sagen.'], ['Was mache ich zuerst?', 'Lies den Text zweimal. Unterstreiche beim zweiten Lesen, was wichtig ist. Dann schreibst du los.']] },
    'ia:0': { s: [
      ['Eine Inhaltsangabe sagt kurz und sachlich, worum es in einem Text geht. Sie steht im Präsens und verrät auch das Ende.', '~So weiß jemand, was passiert, ohne den Text zu lesen.'],
      ['Sie hat drei Teile: Einleitung, Hauptteil und Schluss. Zwischen den Teilen machst du einen Absatz.', '~Denk an ein Brötchen: oben eine Hälfte, unten eine Hälfte und in der Mitte das Wichtigste.'],
      ['In der Einleitung stellst du den Text vor. Ein Satz reicht.', 'In der Fabel „Der Fuchs und der Igel“ von Ida Wernbeck geht es darum, dass eine Sache, die man gut kann, mehr hilft als viele halbe.'],
      ['Im Hauptteil stehen die wichtigsten Ereignisse in der richtigen Reihenfolge.', 'Der Fuchs gibt mit seinen vielen Tricks an. Ein Hund greift die beiden Tiere an. Der Igel schützt sich sofort mit seinem einzigen Trick.'],
      ['Der Schluss sagt, wie es ausgeht oder was die Geschichte zeigt.', 'Am Ende erkennt man, dass ein Trick genügt, wenn er funktioniert.']],
      f: ['„Lina findet das alte Rad ihrer Oma.“ In welchen Teil gehört dieser Satz?', ['Hauptteil', 'Einleitung', 'Schluss'], 'Der Satz erzählt ein wichtiges Ereignis.', 'Der Satz erzählt, was in der Geschichte passiert. Wo stehen die Ereignisse?'],
      q: [['Wie lang ist jeder Teil?', 'Die Einleitung ist ein Satz, der Schluss ein oder zwei Sätze. Der Hauptteil ist am längsten.'], ['Schreibe ich „Einleitung“ darüber?', 'Nein. Man erkennt die Teile an den Absätzen, nicht an Überschriften.']] },
    'ia:1': { s: [
      ['Die Einleitung nennt vier Angaben: Textsorte, Titel, Autor und Thema.', '<b>Textsorte:</b> Kurzgeschichte|<b>Titel:</b> „Die Wette“|<b>Autor:</b> Malte Ohlenberg|<b>Thema:</b> wie ein Junge ohne Handy mehr Zeit für seinen Bruder findet'],
      ['Daraus baust du einen einzigen Satz. Der Titel steht in Anführungszeichen.', 'In der Kurzgeschichte „Die Wette“ von Malte Ohlenberg geht es darum, wie ein Junge ohne Handy mehr Zeit für seinen Bruder findet.', 'In der Erzählung „Das rote Fahrrad“ von Karim Selbach geht es darum, wie ein Mädchen mit Geduld aus etwas Altem etwas Besonderes macht.'],
      ['Am schwersten ist das Thema. Es ist nicht die Handlung, sondern das, worum es im Kern geht.', '<b>Handlung:</b> Jonas wettet um zehn Euro.|<b>Thema:</b> Ohne Handy hat man mehr Zeit für andere.', '', 'Die Handlung sagt, was passiert. Das Thema sagt, was man daraus versteht.']],
      f: ['„In der Fabel ‚Der Fuchs und der Igel‘ geht es darum, dass eine gute Sache reicht.“ Was fehlt?', ['der Autor oder die Autorin', 'der Titel', 'das Thema'], 'Der Name Ida Wernbeck fehlt noch.', 'Diese Angabe steht im Satz. Gehe die vier Angaben der Reihe nach durch.'],
      q: [['Wie finde ich das Thema?', 'Frage dich: Was lernt die Hauptfigur? Was soll man verstehen? Oft beginnt das Thema mit „wie“ oder „dass“.'], ['Wo finde ich die Textsorte?', 'Sie steht oft bei der Überschrift. Sonst hilft: Reden Tiere und gibt es eine Lehre, ist es meistens eine Fabel.']] },
    'ia:2': { s: [
      ['In den Hauptteil kommt nur, was die Handlung weiterbringt. Einzelheiten lässt du weg.', '<b>Wichtig:</b> Tim findet seinen gestürzten Nachbarn.|<b>Unwichtig:</b> Die Nacht ist kalt.', '<b>Wichtig:</b> Lina repariert das alte Rad.|<b>Unwichtig:</b> Das Rad steht im Keller.'],
      ['Mach die Probe: Lass den Satz weg. Versteht man die Geschichte trotzdem? Dann brauchst du ihn nicht.', '„Der Hund ist groß.“ Ohne diesen Satz versteht man alles. Also weglassen.'],
      ['Erzähle der Reihe nach und verbinde die Sätze. So klingt dein Text nicht wie eine Liste.', 'Tim geht zu Fuß, <b>weil</b> er den Bus verpasst hat. <b>Danach</b> findet er seinen Nachbarn.', 'Lina gibt nicht auf, <b>obwohl</b> ihr Bruder lacht. <b>Deshalb</b> fährt das Rad am Ende wieder.']],
      f: ['Was kannst du weglassen?', ['Der Kuchen schmeckt nach Schokolade.', 'Tim ruft einen Krankenwagen.', 'Tim verpasst den Bus.'], 'Ohne den Geschmack versteht man die Geschichte genauso gut.', 'Ohne diesen Satz fehlt etwas Wichtiges. Welcher Satz ist nur eine Einzelheit?'],
      q: [['Muss ich alle Namen nennen?', 'Nein, nur die Hauptfiguren. Bei Nebenfiguren reicht zum Beispiel „eine Nachbarin“.'], ['Welche Wörter verbinden Sätze?', 'Zum Beispiel: zuerst, danach, schließlich, weil, obwohl, deshalb und trotzdem.']] },
    'ia:3': { s: [
      ['Geschichten stehen meistens in der Vergangenheit. Deine Inhaltsangabe steht im Präsens, also in der Gegenwart.', '<b>Geschichte:</b> Lina fand ein altes Rad.|<b>Inhaltsangabe:</b> Lina findet ein altes Rad.', '<b>Geschichte:</b> Emma lief ihm aus dem Weg.|<b>Inhaltsangabe:</b> Emma läuft ihm aus dem Weg.'],
      ['Ist etwas schon vorher passiert, nimmst du das Perfekt.', 'Tim geht zu Fuß, weil er den Bus <b>verpasst hat</b>.', '', 'Alles, was gerade passiert: Präsens. Alles, was davor war: Perfekt mit „hat“ oder „ist“.'],
      ['Schreibe sachlich. Sage, was passiert, und nicht, wie du es findest.', '<b>Nicht:</b> Zum Glück hilft der nette Tim!|<b>Besser:</b> Tim hilft dem Nachbarn.', '<b>Nicht:</b> Plötzlich kommt ein riesiger Hund!|<b>Besser:</b> Ein Hund greift die Tiere an.']],
      f: ['Welcher Satz passt in eine Inhaltsangabe?', ['Jonas gewinnt die Wette.', 'Jonas gewann die Wette.', 'Super, Jonas gewinnt die Wette!'], 'Der Satz steht im Präsens und ist sachlich.', 'Prüfe zwei Dinge: Steht der Satz in der Gegenwart? Steht keine Meinung darin?'],
      q: [['Warum im Präsens?', 'Weil der Inhalt immer gleich bleibt. Jedes Mal, wenn jemand die Geschichte liest, passiert dasselbe.'], ['Welche Wörter sind nicht sachlich?', 'Zum Beispiel: leider, zum Glück, plötzlich, toll und schrecklich. Auch Ausrufezeichen lässt du weg.']] },
    'ia:4': { s: [
      ['In einer Inhaltsangabe spricht niemand selbst. Du sagst in einem eigenen Satz, was jemand meint.', '<b>Geschichte:</b> „Halte dich von ihm fern“, warnte eine Nachbarin.|<b>Inhaltsangabe:</b> Eine Nachbarin warnt Emma vor dem Mann.', '<b>Geschichte:</b> „Ich bin gestürzt“, flüsterte er.|<b>Inhaltsangabe:</b> Der Nachbar erklärt, dass er gestürzt ist.'],
      ['Dabei helfen dir starke Verben.', 'erklären, warnen, bitten, zugeben, vorschlagen, auffordern'],
      ['Schreibe auch sonst nichts ab. Der Sinn bleibt gleich, die Wörter sind deine eigenen.', '<b>Geschichte:</b> Am ersten Tag griff er ständig in die leere Tasche.|<b>Inhaltsangabe:</b> Zuerst fehlt Jonas das Handy sehr.', '', 'Lies einen Abschnitt, decke ihn zu und sage laut, was du behalten hast. Das schreibst du auf.']],
      f: ['„Das ist doch Schrott“, lachte ihr Bruder. Wie steht das in der Inhaltsangabe?', ['Ihr Bruder macht sich über das Rad lustig.', 'Ihr Bruder sagt: „Das ist doch Schrott.“', 'Das Rad ist doch Schrott.'], 'Der Sinn stimmt, und es ist deine eigene Formulierung.', 'Achte auf zwei Dinge: keine Anführungszeichen, und es muss klar sein, wer das meint.'],
      q: [['Darf ich einzelne Wörter übernehmen?', 'Ja. Namen und einfache Wörter wie „Fahrrad“ bleiben gleich. Ganze Sätze übernimmst du nicht.'], ['Was ist wörtliche Rede?', 'Das ist, was eine Figur genau so sagt. Man erkennt sie an den Anführungszeichen.']] },
    'ia:5': { s: [
      ['Der Schluss sagt in ein oder zwei Sätzen, wie es ausgeht oder was die Geschichte zeigt. Er enthält nichts Neues.', 'Am Ende ist Lina mit dem alten Rad zufriedener als mit einem neuen.', 'Am Ende merkt Jonas, dass ihm die Zeit mit seinem Bruder wichtiger ist als das Handy.'],
      ['Danach liest du deinen Text noch einmal. Achte bei jedem Lesen nur auf eine Sache.', '~<b>Erstes Lesen:</b> Steht alles im Präsens?|<b>Zweites Lesen:</b> Gibt es wörtliche Rede?|<b>Drittes Lesen:</b> Steht irgendwo meine Meinung?'],
      ['Findest du etwas, streichst du es oder schreibst es um.', '<b>Vorher:</b> Der Fuchs ist wirklich sehr dumm.|<b>Nachher:</b> Der Fuchs überlegt zu lange.']],
      f: ['Welcher Satz ist ein guter Schluss?', ['Am Ende schämt sich Emma und lädt ihren Nachbarn ein.', 'Wie es ausgeht, müsst ihr selbst lesen!', 'Ich fand die Geschichte sehr schön.'], 'Der Satz sagt sachlich, wie es ausgeht.', 'Der Schluss verrät das Ende und enthält keine eigene Meinung.'],
      q: [['Darf ich nie meine Meinung sagen?', 'Doch, wenn die Aufgabe danach fragt. Dann schreibst du sie erst nach der Inhaltsangabe auf.'], ['Warum mehrmals lesen?', 'Wenn du nur auf eine Sache achtest, findest du viel mehr Fehler.']] },
    // ------------------------------------------------ Prozentrechnung
    pr: { bild: 'm_prozent', s: [
      ['Prozent heißt „von hundert“. Mit Prozent sagst du, wie groß ein Teil vom Ganzen ist.', '25 % heißt: 25 von 100.', '', 'Stell dir eine Tafel Schokolade mit 100 Stücken vor. 25 % sind 25 Stücke davon.'],
      ['Drei Wörter brauchst du immer wieder.', '~<b>Grundwert:</b> das Ganze, also 100 %|<b>Prozentsatz:</b> die Zahl mit dem Prozentzeichen|<b>Prozentwert:</b> der Teil', '20 % von 50 € sind 10 €.|<b>Grundwert:</b> 50 €|<b>Prozentsatz:</b> 20 %|<b>Prozentwert:</b> 10 €' + streifen(20, '10 €', '50 €')],
      ['Zwei davon sind bekannt, das dritte rechnest du aus.', '~<b>Prozentwert:</b> Teile das Ganze durch 100, dann mal die Prozentzahl.|<b>Prozentsatz:</b> Teile den Teil durch das Ganze, dann mal 100.|<b>Grundwert:</b> Teile den Teil durch die Prozentzahl, dann mal 100.', '<b>Prozentwert:</b>|50 € : 100 · 20 = 10 €|<b>Prozentsatz:</b>|10 : 50 = 0,20 = 20 %|<b>Grundwert:</b>|10 € : 20 · 100 = 50 €'],
      ['Prozente begegnen dir überall.', '30 % Rabatt auf eine Hose|80 % Akku am Handy|19 % Mehrwertsteuer']],
      f: ['20 % von 60 Kindern spielen Fußball. Das sind 12 Kinder. Was ist der Grundwert?', ['60 Kinder', '12 Kinder', '20 %'], '60 Kinder sind das Ganze, also 100 %.', 'Der Grundwert ist immer das Ganze. Wie viele Kinder sind es insgesamt?'],
      q: [['Womit fange ich an?', 'Frage dich zuerst: Was ist das Ganze? Danach schaust du, welche Angabe fehlt.'], ['Brauche ich einen Taschenrechner?', 'Oft nicht. 50 % ist die Hälfte, 25 % ein Viertel und 10 % ein Zehntel. Das geht im Kopf.']] },
    'pr:0': { s: [
      ['Prozent heißt „von hundert“. Du kannst jede Prozentzahl auch als Bruch oder als Kommazahl schreiben.', '7 % = 7/100 = 0,07', '50 % = 50/100 = 0,5'],
      ['Von Prozent zur Kommazahl: Teile durch 100.', '45 % = 45 : 100 = 0,45', '8 % = 8 : 100 = 0,08', 'Das Komma rückt zwei Stellen nach links. Aus 45 wird 0,45.'],
      ['Von der Kommazahl zu Prozent: Multipliziere mit 100.', '0,6 · 100 = 60|<b>0,6 = 60 %</b>', '0,35 · 100 = 35|<b>0,35 = 35 %</b>'],
      ['Vom Bruch zu Prozent: Erweitere auf Hundertstel.', '3/4 = 75/100 = 75 %', '2/5 = 40/100 = 40 %', 'Der Nenner soll 100 sein. Bei 3/4 rechnest du oben und unten mal 25.']],
      f: ['Wie schreibst du 5 % als Kommazahl?', ['0,05', '0,5', '5,0'], '5 : 100 = 0,05.', '5 % sind fünf Hundertstel. Teile 5 durch 100.'],
      q: [['Was soll ich auswendig können?', '1/2 = 50 %, 1/4 = 25 %, 1/5 = 20 % und 1/10 = 10 %. Damit kommst du sehr weit.'], ['Ist 0,5 dasselbe wie 5 %?', 'Nein. 0,5 ist die Hälfte, also 50 %. 5 % sind nur 0,05.']] },
    'pr:1': { s: [
      ['Manche Prozente sind einfache Teile vom Ganzen. Die schaffst du im Kopf.', '~50 % ist die Hälfte: Teile durch 2.|25 % ist ein Viertel: Teile durch 4.|20 % ist ein Fünftel: Teile durch 5.|10 % ist ein Zehntel: Teile durch 10.', '50 % von 40 sind 20.|25 % von 40 sind 10.|20 % von 40 sind 8.|10 % von 40 sind 4.'],
      ['Andere Prozente setzt du daraus zusammen.', '75 % von 40|25 % sind 10.|75 % ist dreimal so viel, also 30.', '5 % von 60|10 % sind 6.|5 % ist die Hälfte davon, also 3.'],
      ['In einem Diagramm sind alle Teile zusammen 100 %. Fehlt ein Teil, ziehst du die anderen ab.', 'Bus 45 %, Fahrrad 30 %, der Rest geht zu Fuß.|100 % − 45 % − 30 % = 25 %|<b>25 % gehen zu Fuß.</b>']],
      f: ['Was sind 25 % von 80?', ['20', '40', '25'], '80 : 4 = 20.', '25 % ist ein Viertel. Teile 80 durch 4.'],
      q: [['Was sind 33 1/3 %?', 'Genau ein Drittel. 33 1/3 % von 60 sind 20.'], ['Wie lese ich ein Kreisdiagramm?', 'Der ganze Kreis sind 100 %. Ein halber Kreis sind 50 %, ein Viertelkreis 25 %.']] },
    'pr:2': { s: [
      ['Prozent heißt „von hundert“. Das Ganze sind immer 100 %. Der Prozentwert ist ein Teil davon.', '20 % von 50 €: Wie viel Euro sind das?', '', 'Stell dir vor, du teilst die 50 € in 100 gleiche Teile. 20 % heißt: Du nimmst 20 von diesen Teilen.'],
      ['Zuerst rechnest du aus, wie viel 1 % ist. Dafür teilst du das Ganze durch 100.', '50 € : 100 = 0,50 €|<b>1 % sind 0,50 €.</b>', '300 kg : 100 = 3 kg|<b>1 % sind 3 kg.</b>'],
      ['Dann multiplizierst du mit der Prozentzahl.', '0,50 € · 20 = 10 €|<b>20 % von 50 € sind 10 €.</b>' + streifen(20, '10 €', '50 €'), '15 % von 60 m|60 m : 100 = 0,60 m|0,60 m · 15 = 9 m|<b>15 % von 60 m sind 9 m.</b>' + streifen(15, '9 m', '60 m')],
      ['Manche Prozente schaffst du sofort im Kopf.', '50 % ist die Hälfte.|25 % ist ein Viertel.|10 % ist ein Zehntel.', '50 % von 80 € sind 40 €.|25 % von 80 € sind 20 €.|10 % von 80 € sind 8 €.']],
      f: ['Was sind 5 % von 200 €?', ['10 €', '40 €', '5 €'], '1 % sind 2 €, und 2\u00a0€\u00a0·\u00a05 = 10\u00a0€.', 'Rechne zuerst 1 % aus: 200 € : 100 = 2 €. Und dann?'],
      q: [['Warum teile ich durch 100?', 'Weil das Ganze 100 % sind. Teilst du es in 100 gleiche Teile, ist jeder Teil genau 1 %.'], ['Was ist der Grundwert?', 'Das Ganze, also 100 %. Bei „20 % von 50 €“ sind die 50 € der Grundwert und 10 € der Prozentwert.'], ['Gibt es mehr als 100 %?', 'Ja. 150 % von 40 € sind 60 €, also mehr als das Ganze. Das kommt vor, wenn etwas teurer wird.']] },
    'pr:3': { s: [
      ['Der Prozentsatz sagt, wie viel Prozent ein Teil vom Ganzen ist.', '12 von 48 Kindern kommen mit dem Rad. Wie viel Prozent sind das?'],
      ['Zuerst teilst du den Teil durch das Ganze.', '12 : 48 = 0,25', '9 von 60 Losen gewinnen.|9 : 60 = 0,15'],
      ['Dann multiplizierst du mit 100. So bekommst du Prozent.', '0,25 · 100 = 25|<b>12 von 48 sind 25 %.</b>' + streifen(25, '12', '48'), '0,15 · 100 = 15|<b>9 von 60 sind 15 %.</b>' + streifen(15, '9', '60')],
      ['Mit Prozent kannst du fair vergleichen.', 'Ana trifft 12 von 20 Würfen: 60 %|Ben trifft 14 von 25 Würfen: 56 %|<b>Ana trifft besser.</b>', '', 'Ben hat öfter getroffen, aber auch öfter geworfen. Erst in Prozent siehst du, wer besser trifft.']],
      f: ['Wie viel Prozent sind 10 von 40?', ['25 %', '40 %', '10 %'], '10 : 40 = 0,25, also 25 %.', 'Teile den Teil durch das Ganze: 10 : 40. Dann multiplizierst du mit 100.'],
      q: [['Welche Zahl teile ich durch welche?', 'Immer den Teil durch das Ganze. Das Ganze steht oft hinter dem Wort „von“.'], ['Gibt es mehr als 100 %?', 'Ja, wenn der Teil größer ist als das Ganze. 30 sind 150 % von 20.']] },
    'pr:4': { s: [
      ['Der Grundwert ist das Ganze, also 100 %. Manchmal kennst du nur einen Teil davon.', '20 % sind 12 €. Wie viel Euro sind 100 %?'],
      ['Zuerst rechnest du 1 % aus. Dafür teilst du durch die Prozentzahl.', '12 € : 20 = 0,60 €|<b>1 % sind 0,60 €.</b>', '15 % sind 9 kg.|9 kg : 15 = 0,6 kg|<b>1 % sind 0,6 kg.</b>'],
      ['Dann multiplizierst du mit 100.', '0,60 € · 100 = 60 €|<b>Das Ganze sind 60 €.</b>' + streifen(20, '12 €', '60 €'), '0,6 kg · 100 = 60 kg|<b>Das Ganze sind 60 kg.</b>' + streifen(15, '9 kg', '60 kg')],
      ['Lies genau, was gesucht ist.', '<b>Prozentwert:</b> Wie viel sind 20 % von 60 €?|<b>Prozentsatz:</b> Wie viel Prozent sind 12 € von 60 €?|<b>Grundwert:</b> 20 % sind 12 €. Wie viel ist das Ganze?']],
      f: ['10 % sind 7 €. Wie viel ist das Ganze?', ['70 €', '17 €', '0,70 €'], '1 % sind 0,70 €, und 100 % sind 70 €.', 'Das Ganze ist viel größer als der Teil. 10 % passen zehnmal in 100 %.'],
      q: [['Geht es auch kürzer?', 'Manchmal. 25 % passen viermal in 100 %. Sind 25 % also 8 €, ist das Ganze 32 €.'], ['Woran erkenne ich den Grundwert?', 'Frage dich: Was sind hier 100 %? Das ist zum Beispiel der alte Preis oder die ganze Klasse.']] },
    'pr:5': { s: [
      ['Rabatt heißt: Es wird billiger. Zuerst rechnest du den Rabatt aus.', '20 % Rabatt auf 40 €|40 € : 100 · 20 = 8 €|<b>Du sparst 8 €.</b>', '25 % Rabatt auf 60 €|60 € : 100 · 25 = 15 €|<b>Du sparst 15 €.</b>'],
      ['Dann ziehst du den Rabatt vom alten Preis ab.', '40 € − 8 € = 32 €|<b>Der neue Preis ist 32 €.</b>', '60 € − 15 € = 45 €|<b>Der neue Preis ist 45 €.</b>'],
      ['Es geht auch in einem Schritt. Bei 20 % Rabatt zahlst du noch 80 %.', '40 € · 0,80 = 32 €', '25 % Rabatt: Du zahlst noch 75 %.|60 € · 0,75 = 45 €'],
      ['Die Mehrwertsteuer kommt zum Preis dazu. Meistens sind es 19 %.', '19 % von 100 € sind 19 €.|100 € + 19 € = 119 €|<b>In einem Schritt:</b> 100 € · 1,19 = 119 €', '7 % auf 50 €|50 € · 1,07 = 53,50 €'],
      ['Suchst du den alten Preis, teilst du.', '32 € : 0,80 = 40 €', '', 'Die 32 € sind 80 % vom alten Preis. Du suchst also das Ganze.']],
      f: ['Eine Jacke kostet 50 €. Es gibt 10 % Rabatt. Was zahlst du?', ['45 €', '40 €', '5 €'], '10 % von 50 € sind 5 €, und 50 € − 5 € = 45 €.', 'Rechne zuerst 10 % von 50 € aus. Das ist der Rabatt, und den ziehst du vom Preis ab.'],
      q: [['Was ist Skonto?', 'Ein kleiner Rabatt, wenn man eine Rechnung schnell bezahlt. Oft sind es 2 %.'], ['Was ist Tara?', 'Das Gewicht der Verpackung. Brutto ist alles zusammen, netto ist nur der Inhalt.'], ['Kann ich 20 % einfach wieder dazurechnen?', 'Nein. 20 % von 32 € sind nur 6,40 €. Die 20 % gehören zum alten Preis, nicht zum neuen.']] },
  };
  // Zahl und Einheit bleiben immer in einer Zeile
  const fest = x => typeof x === 'string' ? x.replace(/(\d) (?=(€|%|kg|m)(?![a-zäöü]))/g, '$1\u00a0') : Array.isArray(x) ? x.map(fest) : x;
  Object.values(E).forEach(x => ['s', 'f', 'q'].forEach(k => x[k] = fest(x[k])));
  window.BT_ERKLAEREN = E;
})();
