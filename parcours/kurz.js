// Kurze Erklärung vor dem Üben (Seite „Einstieg“): eine Regel und ein Beispiel. Sie kommt immer, wenn ein Kind gezielt übt, nie vor einem Check In (dort wird gemessen) und nicht bei Kopfrechnen, Vokabeln und „Alles gemischt“.
// Zeile: Schlüssel = Erklärung | Beispiel, Zeile 1 // Zeile 2 … Themen mit Unterthemen: Thema:Nummer des Unterthemas (einheiten.js, ab 0). Themen ohne Unterthemen: Thema:Nummern der Schritte (ab 1).
// {3/4} wird ein Bruch. Beginnt das Beispiel mit ~, ist es keins und steht ohne „Beispiel“ da. Prüfen: node pruefe_kurz.js
(() => {
  const TEXT = `
# Stellenwerte
sw:1,2,6,7,8,15,16,23-26,29 = Der Platz einer Ziffer sagt, wie viel sie wert ist. Von rechts nach links: Einer, Zehner, Hunderter, Tausender. Bleibt ein Platz leer, steht dort eine 0. | 4 T 0 H 7 Z 2 E = 4072
sw:3,4,9,10,17,18,20,27 = Der Nachfolger ist um 1 größer, der Vorgänger um 1 kleiner. Nachbarzehner sind die beiden Zehnerzahlen, zwischen denen deine Zahl liegt. | 563 liegt zwischen den Zehnern 560 und 570. // 563 liegt zwischen den Hundertern 500 und 600.
sw:5,11,19,28 = Finde zuerst heraus, wie groß ein Schritt ist. Zähle dann in diesen Schritten bis zum Pfeil. | Von 300 bis 400 sind es 10 Schritte. // Also ist jeder Schritt 10.
sw:12 = Vergleiche von links nach rechts. Die erste Stelle, die verschieden ist, entscheidet. | 583 und 547: Die Hunderter sind gleich. // 8 Zehner sind mehr als 4 Zehner. // Also ist 583 größer.
sw:21,31 = Zehn von einer Sorte ergeben immer eins von der nächsten: 10 Einer sind 1 Zehner, 10 Zehner sind 1 Hunderter. | 23 H = 230 Z = 2300 E
sw:13,14,22,30 = Schau beim Runden auf die Stelle rechts daneben. Bei 0 bis 4 rundest du ab, bei 5 bis 9 rundest du auf. | 347 auf Hunderter: Rechts daneben steht eine 4, also abrunden: 300 // 352 auf Hunderter: Rechts daneben steht eine 5, also aufrunden: 400
# Geld
ge:4,5,6,9,10,23 = 1 Euro sind 100 Cent. Vor dem Komma stehen die Euro, hinter dem Komma die Cent. | 4,35 € = 4 € 35 ct = 435 ct
ge:1,2,11,12,15,17-19,22 = Rechne Euro und Cent getrennt. Aus 100 Cent wird wieder 1 Euro. | 2,50 € + 1,80 € // 2 € + 1 € = 3 € und 50 ct + 80 ct = 1,30 € // zusammen 4,30 €
ge:3,7,8,13,14,16,20,21 = Beim Wechselgeld rechnest du vom Preis aus hoch, bis du beim bezahlten Geld bist. | Preis 37 €, bezahlt 50 € // 37 € + 3 € = 40 € // 40 € + 10 € = 50 € // Zurück: 3 € + 10 € = 13 €
# Größen umrechnen
gr:0 = Diese Zahlen brauchst du: 1 cm = 10 mm, 1 m = 100 cm, 1 km = 1000 m. In die kleinere Einheit multiplizierst du, in die größere dividierst du. | 3 m = 3 · 100 cm = 300 cm // 1,75 m = 1 m 75 cm = 175 cm
gr:1 = Bei der Zeit rechnest du mit 60, nicht mit 100: 1 min = 60 s, 1 h = 60 min. Ein Tag hat 24 Stunden. | 1 h 30 min = 60 min + 30 min = 90 min
gr:2 = Beim Gewicht geht es immer um 1000: 1 kg = 1000 g und 1 t = 1000 kg. | 2 kg 500 g = 2000 g + 500 g = 2500 g // 1,5 kg = 1500 g
gr:3 = Ein Liter sind 1000 Milliliter. | 2 l = 2000 ml // 1,5 l = 1 l 500 ml = 1500 ml
gr:4 = Rechne zuerst alles in dieselbe kleine Einheit um. Dann kannst du ganz normal rechnen. | 1 m − 35 cm // 100 cm − 35 cm = 65 cm
# Zeit
zt:0 = Der kurze Zeiger zeigt die Stunde, der lange die Minuten. Von einer Zahl zur nächsten sind es beim langen Zeiger 5 Minuten. | Langer Zeiger auf der 3: 15 Minuten // Kurzer Zeiger kurz nach der 4: Es ist 4:15 Uhr.
zt:1 = Eine Stunde hat 60 Minuten, eine Minute hat 60 Sekunden. Nach 12 Uhr mittags zählst du weiter bis 24. | 8 Uhr abends: 8 + 12 = 20 Uhr // 2 min 15 s = 120 s + 15 s = 135 s
zt:2 = Mach an der vollen Stunde eine Pause. Rechne erst bis dorthin und dann den Rest. | 8:45 Uhr + 30 min // 8:45 Uhr + 15 min = 9:00 Uhr // 9:00 Uhr + 15 min = 9:15 Uhr
zt:3 = Eine Zeitspanne sagt, wie lange etwas dauert. Rechne vom Anfang bis zur vollen Stunde und dann bis zum Ende. | Von 8:40 Uhr bis 9:25 Uhr // 20 min bis 9:00 Uhr, dann noch 25 min // zusammen 45 min
zt:4 = Anfang plus Dauer ist das Ende. Ist der Anfang gesucht, rechnest du rückwärts. | Der Bus fährt um 7:48 Uhr ab und braucht 25 min. // Ankunft: 8:13 Uhr
# Schriftlich: Plus und Minus
sa:0 = Schreibe Einer unter Einer und Zehner unter Zehner. Rechne von rechts nach links. Ist eine Spalte 10 oder mehr, kommt die 1 als Übertrag in die nächste Spalte. | 347 + 285 // Einer: 5 + 7 = 12, schreibe 2, übertrage 1 // Zehner: 1 + 8 + 4 = 13, schreibe 3, übertrage 1 // Hunderter: 1 + 2 + 3 = 6 // Ergebnis: 632
sa:1 = Schreibe alle Zahlen untereinander, Einer unter Einer. Addiere in jeder Spalte alle Ziffern. Der Übertrag kann hier auch 2 sein. | Einer: 8 + 7 + 9 = 24 // schreibe 4, übertrage 2
sa:2 = Beim Subtrahieren ergänzt du von unten nach oben. Geht das nicht, ergänzt du bis zum nächsten Zehner und überträgst eine 1. | 523 − 268 // Einer: 8 + 5 = 13, schreibe 5, übertrage 1 // Zehner: 6 + 1 = 7, 7 + 5 = 12, schreibe 5, übertrage 1 // Hunderter: 2 + 1 = 3, 3 + 2 = 5, schreibe 2 // Ergebnis: 255
sa:3 = Steht oben eine 0, ergänzt du bis 10 und überträgst eine 1. Ziehst du zwei Zahlen ab, addierst du unten zuerst die beiden Ziffern. | 400 − 156 // Einer: 6 + 4 = 10, schreibe 4, übertrage 1 // Zehner: 5 + 1 = 6, 6 + 4 = 10, schreibe 4, übertrage 1 // Hunderter: 1 + 1 = 2, 2 + 2 = 4, schreibe 2 // Ergebnis: 244
sa:4 = Mit der Umkehraufgabe findest du die fehlende Zahl. Fehlt in einer Plusaufgabe etwas, rechnest du minus. | 345 + ? = 812 // 812 − 345 = 467
sa:5 = Beim Überschlag rundest du zuerst und rechnest dann. So siehst du, ob dein Ergebnis stimmen kann. „Zusammen“ heißt addieren, „Wie viel mehr?“ heißt subtrahieren. | 389 + 512 // ≈ 400 + 500 = 900
# Schriftlich: Mal und Geteilt
sm:0 = Multipliziere von rechts nach links jede Ziffer einzeln. Was zu viel ist, behältst du im Kopf und addierst es beim nächsten Schritt. | 37 · 4 // 4 · 7 = 28, schreibe 8, 2 im Sinn // 4 · 3 = 12, 12 + 2 = 14 // Ergebnis: 148
sm:1 = Multipliziere zuerst mit dem Zehner, dann mit dem Einer. Die zweite Zeile steht eine Stelle weiter rechts. Am Ende addierst du beide Zeilen. | 34 · 26 // 34 · 20 = 680 // 34 · 6 = 204 // 680 + 204 = 884
sm:2 = Es sind immer dieselben vier Schritte: teilen, multiplizieren, subtrahieren, die nächste Ziffer herunterziehen. | 96 : 4 // 4 passt 2-mal in 9, 2 · 4 = 8, 9 − 8 = 1 // 6 herunterziehen: 16 : 4 = 4 // Ergebnis: 24
sm:3 = Rechne wie immer bis zur letzten Ziffer. Was am Ende übrig bleibt, ist der Rest. Er ist immer kleiner als die Zahl, durch die du teilst. | 97 : 4 = 24 Rest 1 // Probe: 24 · 4 = 96 und 96 + 1 = 97
sm:4 = Immer gleich viel und das mehrmals: multiplizieren. Gerecht verteilen: dividieren. Mit gerundeten Zahlen prüfst du dein Ergebnis. | 48 Kisten mit je 21 Flaschen // ≈ 50 · 20 = 1000 Flaschen
# Dezimalzahlen
dz:1-4 = Die erste Stelle hinter dem Komma sind die Zehntel, die zweite die Hundertstel. | 3,45 = 3 Ganze, 4 Zehntel und 5 Hundertstel // {27/100} = 0,27
dz:5-7,11 = Zwischen zwei ganzen Zahlen liegen zehn Zehntel. Beim Vergleichen gehst du Stelle für Stelle von links nach rechts. | 0,7 und 0,65 // 7 Zehntel sind mehr als 6 Zehntel. // Also ist 0,7 größer.
dz:9,10,17-20 = Es kommt immer Komma unter Komma. Fehlt hinten eine Stelle, denkst du dir eine 0. | 0,25 + 0,5 // 0,25 + 0,50 = 0,75
dz:12,13,21 = Mal 10, 100 oder 1000: Das Komma rückt nach rechts. Geteilt: Es rückt nach links. Für jede Null rückt es eine Stelle. | 3,45 · 10 = 34,5 // 3,45 · 100 = 345 // 45 : 10 = 4,5
dz:14,22,23 = Rechne zuerst ohne Komma. Beim Multiplizieren hat das Ergebnis so viele Stellen hinter dem Komma wie beide Zahlen zusammen. | 0,3 · 0,2 // 3 · 2 = 6 // Zusammen zwei Stellen hinter dem Komma: 0,06
dz:15 = Schau auf die Stelle rechts neben der, auf die du rundest. Bei 0 bis 4 rundest du ab, bei 5 bis 9 rundest du auf. | 3,46 auf Zehntel: Dahinter steht eine 6. // Also aufrunden: 3,5
# Brüche
br:1-6,21 = Der Nenner steht unten. Er sagt, in wie viele gleiche Teile das Ganze geteilt ist. Der Zähler steht oben. Er sagt, wie viele Teile gemeint sind. | Eine Pizza hat 8 Stücke. Du isst 3 davon. // Das sind {3/8} der Pizza.
br:7,20 = Sind die Nenner gleich, vergleichst du nur die Zähler. Sind sie verschieden, machst du sie zuerst gleich. | {2/3} und {3/4} // {8/12} und {9/12} // Also ist {3/4} größer.
br:9-12,23 = Teile durch den Nenner. So weißt du, wie groß ein Teil ist. Dann multiplizierst du mit dem Zähler. | {3/4} von 20 // 20 : 4 = 5 // 5 · 3 = 15
br:13,14 = Beim Erweitern multiplizierst du Zähler und Nenner mit derselben Zahl. Der Bruch bleibt gleich groß. | {2/3} mit 4 erweitert // {2 · 4/3 · 4} = {8/12}
br:15,17 = Beim Kürzen teilst du Zähler und Nenner durch dieselbe Zahl. Der Bruch bleibt gleich groß. | {8/12} mit 4 gekürzt // {8 : 4/12 : 4} = {2/3}
br:18,19 = Eine gemischte Zahl besteht aus Ganzen und einem Bruch. Du kannst die Ganzen auch als Bruch schreiben. | 2 {3/4} // 2 Ganze sind {8/4} // {8/4} + {3/4} = {11/4}
br:22 = Erweitere den Bruch, bis unten 10, 100 oder 1000 steht. Dann kannst du ihn als Dezimalzahl schreiben. | {3/5} = {6/10} = 0,6 // {1/4} = {25/100} = 0,25
# Rechnen mit Brüchen
rb:0 = Sind die Nenner gleich, rechnest du nur mit den Zählern. Der Nenner bleibt, wie er ist. | {2/7} + {3/7} = {5/7}
rb:1 = Rechne zuerst mit den Ganzen und dann mit den Brüchen. | 2 {1/5} + 1 {3/5} // 2 + 1 = 3 und {1/5} + {3/5} = {4/5} // zusammen 3 {4/5}
rb:2 = Mache zuerst die Nenner gleich. Erweitere dafür die Brüche auf einen gemeinsamen Nenner. Dann rechnest du mit den Zählern. | {1/2} + {1/3} // {3/6} + {2/6} = {5/6}
rb:3 = Multipliziere Zähler mal Zähler und Nenner mal Nenner. Bei einer ganzen Zahl multiplizierst du nur den Zähler. | {2/3} · {4/5} = {2 · 4/3 · 5} = {8/15} // {2/7} · 3 = {6/7}
rb:4 = Durch einen Bruch teilst du, indem du mit dem Kehrwert multiplizierst. Drehe dafür den zweiten Bruch um. Bei einer ganzen Zahl multiplizierst du den Nenner mit ihr. | {2/3} : {4/5} // {2/3} · {5/4} = {10/12} = {5/6} // {3/4} : 2 = {3/8}
# Rechenregeln
rr:1,2 = Jede Rechenart hat ihren Namen. Addieren ergibt eine Summe, Subtrahieren eine Differenz, Multiplizieren ein Produkt und Dividieren einen Quotienten. | Das Produkt aus 6 und 4 // 6 · 4 = 24
rr:3 = Stehen nur Plus und Minus da, rechnest du der Reihe nach von links nach rechts. | 20 − 8 + 5 // 12 + 5 = 17
rr:4-7,21,22 = Was in der Klammer steht, rechnest du immer zuerst aus. | 5 · (3 + 4) // 5 · 7 = 35
rr:9-15,23 = Die Reihenfolge ist immer gleich: zuerst Klammern, dann Mal und Geteilt, zuletzt Plus und Minus. Man sagt: Punkt vor Strich. | 4 + 3 · 5 // 4 + 15 = 19
rr:17,18 = Beim Addieren und beim Multiplizieren darfst du die Zahlen vertauschen. Suche zwei, die zusammen eine glatte Zahl ergeben. | 37 + 58 + 63 // 37 + 63 = 100 // 100 + 58 = 158
rr:19,20 = Du kannst eine schwere Malaufgabe in zwei leichte aufteilen. Das geht auch rückwärts. | 7 · 23 = 7 · 20 + 7 · 3 = 140 + 21 = 161 // 6 · 17 + 6 · 3 = 6 · 20 = 120
# Teiler und Vielfache
tv:0 = Vielfache sind die Zahlen der Malreihe. Sie hört nie auf. | Vielfache von 7: 7, 14, 21, 28, 35 …
tv:1 = Ein Teiler teilt eine Zahl ohne Rest. Teiler findest du am besten in Paaren. | Teiler von 12: // 1 und 12, 2 und 6, 3 und 4
tv:2 = Du musst nicht rechnen, um zu sehen, ob eine Zahl teilbar ist. Bei 2, 5 und 10 zählt die letzte Ziffer, bei 3 und 9 die Quersumme. | Ist 471 durch 3 teilbar? // Quersumme: 4 + 7 + 1 = 12 // 12 ist durch 3 teilbar, also auch 471.
tv:3 = Eine Primzahl hat genau zwei Teiler: die 1 und sich selbst. Jede andere Zahl ab 4 kannst du in Primzahlen zerlegen. | 7 ist eine Primzahl. // 12 = 2 · 2 · 3
tv:4 = Das kgV ist die kleinste Zahl, die in beiden Malreihen vorkommt. | kgV von 4 und 6 // 4, 8, 12, 16 … // 6, 12, 18 … // Das kgV ist 12.
tv:5 = Der ggT ist die größte Zahl, durch die du beide Zahlen ohne Rest teilen kannst. | ggT von 12 und 18 // Teiler von 12: 1, 2, 3, 4, 6, 12 // Teiler von 18: 1, 2, 3, 6, 9, 18 // Der ggT ist 6.
# Umfang und Flächeninhalt
uf:0 = Der Umfang ist die Strecke einmal außen herum. Beim Rechteck rechnest du Länge plus Breite und nimmst das Ergebnis mal 2. | Rechteck: 6 cm lang, 4 cm breit // 6 + 4 = 10 // 10 · 2 = 20 cm
uf:1 = Kennst du den Umfang, rechnest du rückwärts. Beim Quadrat teilst du durch 4. Beim Rechteck halbierst du zuerst und ziehst dann die bekannte Seite ab. | Rechteck: Umfang 20 cm, eine Seite 6 cm // 20 : 2 = 10 // 10 − 6 = 4 cm
uf:2 = Die Fläche sagt, wie viel Platz in der Figur ist. Beim Rechteck rechnest du Länge mal Breite. Das Ergebnis steht in Quadratzentimetern. | 6 cm lang, 4 cm breit // 6 · 4 = 24 cm²
uf:3 = Kennst du die Fläche und eine Seite, teilst du die Fläche durch diese Seite. | Fläche 24 cm², eine Seite 6 cm // 24 : 6 = 4 cm
uf:4 = Von einer Flächeneinheit zur nächsten ist es immer 100, denn 10 · 10 = 100. | 1 cm² = 100 mm² // 3 m² = 300 dm²
uf:5 = Frage dich: Geht es um den Rand oder um den Platz innen? Rand ist Umfang, Platz ist Fläche. | Zaun um den Garten: Umfang // Rasen im Garten: Fläche
# Geometrie
gm:0 = Eine Strecke hat zwei Enden, ein Strahl nur einen Anfang, eine Gerade hat keins von beiden. Parallele Linien sind überall gleich weit auseinander. Senkrechte Linien bilden einen rechten Winkel. | Gegenüberliegende Seiten im Rechteck: parallel // Seiten, die sich an der Ecke treffen: senkrecht
gm:1 = An einer Symmetrieachse kannst du die Figur falten, und beide Hälften passen genau aufeinander. Bei einem Punkt gehst du zuerst nach rechts, dann nach oben. | Punkt (3 | 5) // 3 nach rechts, 5 nach oben
gm:2 = Winkel misst man in Grad. Ein spitzer Winkel ist kleiner als 90 Grad, ein rechter genau 90 Grad, ein stumpfer größer. Beim Ablesen beginnst du bei der 0. | 35° ist spitz. // 90° ist ein rechter Winkel. // 120° ist stumpf.
gm:3 = Ein rechter Winkel hat 90 Grad, ein gestreckter 180 Grad, der ganze Kreis 360 Grad. Ziehe ab, was du kennst. | Zwei Winkel ergeben zusammen 180°. Einer hat 110°. // 180° − 110° = 70°
gm:4 = Schau auf die Flächen und die Spitze. Ein Würfel hat sechs Quadrate, ein Zylinder zwei Kreise, ein Kegel einen Kreis und eine Spitze. | Konservendose: Zylinder // Schuhkarton: Quader // Eistüte: Kegel
gm:5 = Das Volumen sagt, wie viel in einen Körper passt. Beim Quader rechnest du Länge mal Breite mal Höhe. | 5 cm lang, 3 cm breit, 2 cm hoch // 5 · 3 · 2 = 30 cm³
# Ganze Zahlen
gz:1-5 = Links von der Null stehen die negativen Zahlen. Je weiter rechts eine Zahl steht, desto größer ist sie. Der Betrag ist der Abstand zur Null. | −3 ist größer als −8. // Der Betrag von −8 ist 8.
gz:6 = Gehe zuerst nach rechts oder links, dann nach oben oder unten. Links und unten sind die Zahlen negativ. | Punkt (−2 | 3) // 2 nach links, 3 nach oben
gz:7,9-15,20 = Plus geht auf der Zahlengeraden nach rechts, Minus nach links. Aus „plus minus“ wird minus, aus „minus minus“ wird plus. | −8 + 5 = −3 // 5 + (−8) = 5 − 8 = −3 // 4 − (−9) = 4 + 9 = 13
gz:17-19,21 = Rechne zuerst ohne Vorzeichen. Sind beide Vorzeichen gleich, ist das Ergebnis positiv. Sind sie verschieden, ist es negativ. | −3 · (−4) = 12 // 3 · (−4) = −12 // −12 : 4 = −3
gz:22,23 = Auch hier gilt: zuerst die Klammer, dann Mal und Geteilt, zuletzt Plus und Minus. | −4 + 3 · (−2) // −4 + (−6) = −10
# Prozentrechnung
pr:0 = Prozent heißt „von hundert“. Deshalb kannst du jede Prozentzahl auch als Bruch oder als Dezimalzahl schreiben. | 25 % = {25/100} = {1/4} = 0,25
pr:1 = Einige Prozentzahlen schaffst du im Kopf: 50 % ist die Hälfte, 25 % ein Viertel, 10 % ein Zehntel. | 10 % von 80 = 8 // 20 % sind doppelt so viel: 16
pr:2 = Der Prozentwert ist der Teil vom Ganzen. Rechne zuerst 1 % aus und multipliziere dann. | 15 % von 200 € // 1 %: 200 € : 100 = 2 € // 15 %: 2 € · 15 = 30 €
pr:3 = Der Prozentsatz sagt, wie viel Prozent ein Teil ist. Teile den Teil durch das Ganze und multipliziere mit 100. | 6 von 24 Kindern // 6 : 24 = 0,25 // 0,25 · 100 = 25 %
pr:4 = Der Grundwert ist das Ganze, also 100 %. Rechne zuerst auf 1 % zurück und dann auf 100 % hoch. | 20 % sind 30 € // 1 %: 30 € : 20 = 1,50 € // 100 %: 1,50 € · 100 = 150 €
pr:5 = Beim Rabatt wird es weniger, bei der Mehrwertsteuer mehr. Der alte Preis ist immer 100 %. | 40 € mit 25 % Rabatt // 25 % von 40 € = 10 € // 40 € − 10 € = 30 €
# Zuordnungen
zo:1 = Ein Graph zeigt, was zusammengehört. Suche die Zahl unten, gehe senkrecht hoch bis zur Linie und dann nach links. | Unten steht 3 kg, links liest du 6 € ab. // Also kosten 3 kg 6 €.
zo:2-6,9-11,13,14 = Beim Dreisatz rechnest du zuerst auf eins zurück und dann auf die gesuchte Menge hoch. | 4 kg kosten 12 € // 1 kg kostet 12 € : 4 = 3 € // 7 kg kosten 3 € · 7 = 21 €
zo:7,15 = Proportional heißt: Wird das eine doppelt so viel, wird auch das andere doppelt so viel. Der Graph ist eine gerade Linie durch den Nullpunkt. | 2 Hefte kosten 3 €, 4 Hefte kosten 6 €. // 3 : 2 = 1,5 und 6 : 4 = 1,5 // Es kommt dasselbe heraus, also proportional.
zo:12 = Preise kannst du nur bei gleicher Menge vergleichen. Rechne deshalb beides auf dieselbe Menge um. | 200 g für 3 €: 100 g kosten 1,50 € // 500 g für 6 €: 100 g kosten 1,20 € // Die große Packung ist günstiger.
zo:17-20 = Antiproportional heißt: Wird das eine doppelt so viel, wird das andere nur halb so viel. Für eins multiplizierst du, danach teilst du. | 3 Personen brauchen 8 Stunden // 1 Person braucht 8 · 3 = 24 Stunden // 4 Personen brauchen 24 : 4 = 6 Stunden
zo:21 = Manche Preise haben einen festen Teil. Rechne zuerst den Teil, der sich ändert, und addiere dann die Grundgebühr. | 4 € Grundgebühr, 2 € je Kilometer, 5 km // 5 · 2 € = 10 € // 10 € + 4 € = 14 €
zo:22,23 = Ein Verhältnis vergleicht zwei Größen. Beim Maßstab 1 : 100 ist in Wirklichkeit alles 100-mal so groß. | 3 cm auf dem Plan, Maßstab 1 : 100 // 3 cm · 100 = 300 cm = 3 m
# Terme
te:1,2 = Ein Buchstabe steht für eine Zahl. 3x heißt 3 mal x. Setze die Zahl ein und rechne: Punkt vor Strich. | 3x + 4 für x = 5 // 3 · 5 + 4 = 19
te:3,22 = Übersetze den Satz Stück für Stück. Das Dreifache heißt mal 3, vermehrt um heißt plus, vermindert um heißt minus. | Das Dreifache einer Zahl, vermehrt um 5 // 3x + 5
te:4-7,13 = Du darfst nur zusammenfassen, was gleich ist: x zu x und Zahlen zu Zahlen. | 3x + 4 + 5x // 8x + 4
te:9-11,14,15,23 = Multipliziere die Zahl vor der Klammer mit jedem Teil in der Klammer. Steht nur ein Minus davor, drehen sich alle Vorzeichen um. | 3(x + 4) = 3x + 12 // −(3x − 2) = −3x + 2
te:12 = Ausklammern ist das Gegenteil von Auflösen. Suche die größte Zahl, die in allen Teilen steckt, und schreibe sie vor die Klammer. | 6x + 9 // 3 steckt in 6 und in 9. // 3(2x + 3)
te:17-21 = Mit den binomischen Formeln löst du solche Klammern schneller auf. | (a + b)² = a² + 2ab + b² // (a − b)² = a² − 2ab + b² // (a + b)(a − b) = a² − b² // (x + 3)² = x² + 6x + 9
# Gleichungen
gl:1-3,6 = Eine Gleichung ist wie eine Waage. Was du auf einer Seite machst, machst du auch auf der anderen. So steht am Ende x allein da. | x + 5 = 12 // auf beiden Seiten minus 5 // x = 7 // Probe: 7 + 5 = 12
gl:4,5,9,15 = Rechne zuerst die Zahl ohne x weg. Teile dann durch die Zahl vor dem x. | 3x − 4 = 11 // auf beiden Seiten plus 4: 3x = 15 // durch 3: x = 5
gl:7,17-19 = Nenne die gesuchte Zahl x. Übersetze den Text Stück für Stück in eine Gleichung und löse sie. | Ich denke mir eine Zahl, multipliziere sie mit 4 und addiere 3. Ich erhalte 23. // 4x + 3 = 23 // 4x = 20, also x = 5
gl:10-12 = Bringe zuerst alle x auf eine Seite und alle Zahlen auf die andere. | 5x + 2 = 3x + 10 // minus 3x: 2x + 2 = 10 // minus 2: 2x = 8 // durch 2: x = 4
gl:13,14,20 = Löse zuerst die Klammer auf. Danach geht es weiter wie sonst. | 2(x + 3) = 14 // 2x + 6 = 14 // 2x = 8, also x = 4
gl:21 = Eine Ungleichung löst du wie eine Gleichung. Heraus kommt aber nicht eine Zahl, sondern viele. | 2x < 9 // x < 4,5 // Die größte ganze Zahl, die passt, ist 4.
gl:22,23 = Eine Formel ist auch eine Gleichung. Setze ein, was du kennst, und löse nach dem Buchstaben auf, der fehlt. | A = a · b mit A = 24 und a = 6 // 24 = 6 · b // b = 4
# Dreieck, Viereck, Kreis
dv:0 = Schneiden sich zwei Geraden, sind gegenüberliegende Winkel gleich groß. Winkel nebeneinander ergeben 180 Grad. Im Dreieck ergeben alle drei Winkel zusammen auch 180 Grad. | Dreieck mit 50° und 60° // 180° − 50° − 60° = 70°
dv:1 = Dreiecke unterscheidest du nach Seiten und Winkeln. Gleichschenklig heißt: Zwei Seiten sind gleich lang. Dann sind auch zwei Winkel gleich groß. Im Viereck ergeben alle Winkel 360 Grad. | Gleichschenklig, Winkel an der Spitze 40° // 180° − 40° = 140° // 140° : 2 = 70° für jeden Winkel unten
dv:2 = Beim Parallelogramm rechnest du Grundseite mal Höhe. Ein Dreieck ist die Hälfte davon. | Dreieck: Grundseite 8 cm, Höhe 5 cm // 8 · 5 = 40 // 40 : 2 = 20 cm²
dv:3 = Für den Umfang addierst du alle Seiten. Eine schwierige Fläche zerlegst du in Figuren, die du kennst. | Haus von vorn: Rechteck 20 m², Dach 6 m² // 20 + 6 = 26 m²
dv:4 = Der Durchmesser d ist doppelt so lang wie der Radius r. Für den Umfang rechnest du π mal d, für die Fläche π mal r mal r. π ist ungefähr 3,14. | r = 5 cm, also d = 10 cm // Umfang: 3,14 · 10 = 31,4 cm // Fläche: 3,14 · 5 · 5 = 78,5 cm²
dv:5 = Überlege zuerst, welcher Teil vom ganzen Kreis gemeint ist. Rechne dann den ganzen Kreis aus und nimm diesen Teil. | 90° von 360° sind ein Viertel. // Ganzer Kreis: 80 cm² // Ausschnitt: 80 : 4 = 20 cm²
# Körper berechnen
ko:0 = Von einer Volumeneinheit zur nächsten ist es immer 1000, denn 10 · 10 · 10 = 1000. Ein Liter ist genau ein Kubikdezimeter. | 1 dm³ = 1000 cm³ // 1 l = 1 dm³ und 1 ml = 1 cm³
ko:1 = Klappst du einen Körper auseinander, erhältst du sein Netz. An den Flächen erkennst du, welcher Körper es ist. | Zwei Kreise und ein Rechteck: Zylinder // Ein Quadrat und vier Dreiecke: Pyramide
ko:2 = Volumen: Länge mal Breite mal Höhe. Für die Oberfläche addierst du alle sechs Flächen. Je zwei sind gleich groß. | 5 cm, 3 cm, 2 cm // Volumen: 5 · 3 · 2 = 30 cm³ // Oberfläche: (15 + 10 + 6) · 2 = 62 cm²
ko:3 = Beide haben unten und oben dieselbe Fläche. Das Volumen ist Grundfläche mal Höhe. Der Mantel ist Umfang mal Höhe. | Prisma: Grundfläche 12 cm², Höhe 5 cm // 12 · 5 = 60 cm³
ko:4 = Pyramide und Kegel laufen spitz zu. Rechne Grundfläche mal Höhe und teile durch 3. Bei der Kugel rechnest du 4 mal π mal r³ und teilst auch durch 3. | Pyramide: Grundfläche 12 cm², Höhe 5 cm // 12 · 5 = 60 // 60 : 3 = 20 cm³
ko:5 = Zerlege den Körper in Teile, die du kennst. Rechne jedes Volumen einzeln aus und addiere. | Turm: Quader 60 cm³, Pyramide darauf 20 cm³ // 60 + 20 = 80 cm³
# Daten und Diagramme
da:0 = Lies zuerst die Beschriftung: Was wird gezählt, und wie groß ist ein Schritt auf der Skala? | Ein Schritt auf der Skala ist 5. // Die Säule endet 3 Schritte über der 0: 3 · 5 = 15
da:1 = Sortiere die Zahlen zuerst. Die Spannweite ist die größte minus die kleinste Zahl. Der Modalwert kommt am häufigsten vor. Der Median steht genau in der Mitte. | 2, 3, 3, 5, 9 // Spannweite: 9 − 2 = 7 // Modalwert: 3 // Median: 3
da:2 = Der Mittelwert ist der Durchschnitt. Addiere alle Zahlen und teile durch die Anzahl. | 4, 6, 8 // 4 + 6 + 8 = 18 // 18 : 3 = 6
da:3 = Die absolute Häufigkeit ist die Anzahl. Die relative Häufigkeit ist der Anteil am Ganzen, meistens in Prozent. | 6 von 24 Kindern // absolut: 6 // relativ: 6 : 24 = 0,25 = 25 %
da:4 = Die Streuung zeigt, wie weit die Werte auseinanderliegen. Berechne, wie weit jeder Wert vom Mittelwert weg ist, und bilde daraus den Durchschnitt. | 4, 6, 8 mit Mittelwert 6 // Abstände: 2, 0, 2 // 2 + 0 + 2 = 4 und 4 : 3 ≈ 1,3
da:5 = Diagramme können täuschen, zum Beispiel wenn die Skala nicht bei 0 beginnt. Lies deshalb immer die Werte ab. Bei einer Stichprobe schließt du von wenigen auf alle. | 10 von 50 befragten Kindern lesen gern. Das sind 20 %. // Bei 300 Kindern sind es ungefähr 60.
# Wahrscheinlichkeit
wk:1-6,9,11,14,15 = Teile die Zahl der passenden Ergebnisse durch die Zahl aller Ergebnisse. | Im Beutel sind 10 Kugeln, 3 davon sind rot. // Wahrscheinlichkeit für Rot: {3/10} = 30 %
wk:7 = Kannst du alles miteinander kombinieren, multiplizierst du die Möglichkeiten. | 3 Hosen und 4 Shirts // 3 · 4 = 12 Möglichkeiten
wk:10,22 = Etwas passiert oder es passiert nicht. Beides zusammen sind immer 100 %. Oft ist es leichter, zuerst das Gegenteil auszurechnen. | Regen: 30 % // kein Regen: 100 % − 30 % = 70 %
wk:12,13 = Die relative Häufigkeit sagt, wie oft etwas bei einem Versuch wirklich passiert ist. Teile die Treffer durch die Zahl der Versuche. | 12 Treffer bei 40 Würfen // 12 : 40 = 0,3 = 30 %
wk:17-21,23 = Zwei Versuche nacheinander zeichnest du als Baumdiagramm. Entlang eines Weges multiplizierst du. Passen mehrere Wege, addierst du sie. | Zweimal Kopf beim Münzwurf // 0,5 · 0,5 = 0,25 = 25 %
# Potenzen und Wurzeln
po:0 = Eine Potenz ist eine kurze Schreibweise. Die Hochzahl sagt, wie oft die Zahl als Faktor dasteht. | 2³ = 2 · 2 · 2 = 8
po:1 = Ist die Zahl unten gleich, rechnest du nur mit den Hochzahlen. Beim Multiplizieren addierst du sie, beim Dividieren subtrahierst du sie. | 2³ · 2⁴ = 2⁷ // 2⁵ : 2² = 2³
po:2 = Zehnerpotenzen machen große und kleine Zahlen kurz. Die Hochzahl sagt, um wie viele Stellen das Komma rückt. | 3,2 · 10⁴ = 32 000 // 3,2 · 10⁻² = 0,032
po:3 = Die Wurzel ist das Gegenteil vom Quadrieren. Frage dich: Welche Zahl mal sich selbst ergibt diese Zahl? | √49 = 7, denn 7 · 7 = 49
po:4 = Beim Multiplizieren und Dividieren darfst du alles unter eine Wurzel schreiben. Steckt eine Quadratzahl darin, kannst du sie herausziehen. | √2 · √8 = √16 = 4 // √50 = √25 · √2 = 5√2
# Zinsrechnung
zi:1,2,5-7 = Zinsen sind Prozente vom Geld. Das Geld heißt Kapital. Teile es durch 100 und multipliziere mit dem Zinssatz. | 500 € zu 3 % // 500 € : 100 = 5 € // 5 € · 3 = 15 € Zinsen im Jahr
zi:3 = Für den Zinssatz teilst du die Zinsen durch das Kapital und multiplizierst mit 100. | 15 € Zinsen für 500 € // 15 : 500 = 0,03 // 0,03 · 100 = 3 %
zi:4 = Für das Kapital rechnest du zuerst auf 1 % zurück und dann auf 100 % hoch. | 15 € sind 3 % // 1 %: 15 € : 3 = 5 € // 100 %: 5 € · 100 = 500 €
zi:9-15 = Rechne zuerst die Zinsen für ein ganzes Jahr aus. Teile dann auf Monate oder Tage auf. Bei Zinsen hat jeder Monat 30 Tage und das Jahr 360. | 36 € Zinsen im Jahr, gesucht sind 5 Monate // 36 € : 12 = 3 € im Monat // 3 € · 5 = 15 €
zi:17-21 = Beim Zinseszins bekommst du auch Zinsen auf die Zinsen. Multipliziere für jedes Jahr einmal mit dem Zinsfaktor. | 1000 € zu 5 % für 2 Jahre, Zinsfaktor 1,05 // 1000 € · 1,05 = 1050 € // 1050 € · 1,05 = 1102,50 €
zi:22,23 = Beim Ratenkauf zahlst du in Teilen. Rechne alle Raten zusammen und vergleiche mit dem Preis. | Preis 300 €, 12 Raten zu 28 € // 12 · 28 € = 336 € // Der Ratenkauf kostet 36 € mehr.
# Gleichungssysteme
ls:1-3 = Zwei Gleichungen haben zwei Unbekannte, x und y. Gesucht ist ein Paar, das in beiden stimmt. | x + y = 7 und x − y = 1 // x = 4 und y = 3 // 4 + 3 = 7 und 4 − 3 = 1
ls:4,7 = Jede Gleichung ist eine Gerade. Die Lösung ist der Punkt, an dem sich beide schneiden. Sind sie parallel, gibt es keine Lösung. | Die Geraden schneiden sich bei (2 | 3). // Also ist x = 2 und y = 3.
ls:5,15 = Ordne zuerst. Bringe alles, was du nicht brauchst, auf die andere Seite und teile dann durch die Zahl vor dem y. | 4x + 2y = 10 // 2y = 10 − 4x // y = 5 − 2x
ls:9 = Beim Einsetzungsverfahren sagt dir eine Gleichung, was y ist. Das setzt du in die andere ein. | y = 2x und x + y = 9 // x + 2x = 9 // 3x = 9, also x = 3 und y = 6
ls:10,18 = Steht zweimal „y =“ da, setzt du beide rechten Seiten gleich. | y = 2x + 1 und y = x + 4 // 2x + 1 = x + 4 // x = 3 und y = 7
ls:6,11,12 = Addiere oder subtrahiere beide Gleichungen so, dass eine Unbekannte wegfällt. | x + y = 7 und x − y = 1 // addieren: 2x = 8 // x = 4 und y = 3
ls:13,14,20 = Steht vor x oder y nicht dieselbe Zahl, multiplizierst du zuerst eine Gleichung. Danach fällt eine Unbekannte weg. | x + 2y = 8 und 3x − y = 3 // die zweite mal 2: 6x − 2y = 6 // addieren: 7x = 14, also x = 2 und y = 3
ls:17,19,21-23 = Nenne die beiden gesuchten Zahlen x und y. Schreibe für jeden Satz eine Gleichung. | Zwei Zahlen sind zusammen 20. Eine ist um 4 größer. // x + y = 20 und x − y = 4 // x = 12 und y = 8
# Lineare Funktionen
lf:1,3,6 = Eine Funktion ist eine Rechenvorschrift. Du setzt eine Zahl für x ein und erhältst y. | y = 2x + 3 für x = 4 // 2 · 4 + 3 = 11
lf:2,7,13 = Ist y bekannt, setzt du es ein und löst nach x auf. Bei der Nullstelle ist y = 0. Dort schneidet die Gerade die x-Achse. | y = 2x − 6, Nullstelle // 0 = 2x − 6 // 2x = 6, also x = 3
lf:4,5,9,10,14,22 = In y = mx + b steckt alles, was du brauchst: b zeigt, wo die Gerade die y-Achse schneidet. m ist die Steigung, also wie weit es bei einem Schritt nach rechts hoch oder runter geht. | y = 2x + 1 // Start bei 1 auf der y-Achse // 1 nach rechts, 2 nach oben
lf:11,12,15 = Teile den Unterschied der y-Werte durch den Unterschied der x-Werte. Das ist m. Setze dann einen Punkt ein und berechne b. | (1 | 3) und (3 | 7) // m = (7 − 3) : (3 − 1) = 4 : 2 = 2 // 3 = 2 · 1 + b, also b = 1 // y = 2x + 1
lf:17-19,23 = Der feste Anfangswert ist b. Was bei jedem Schritt dazukommt oder weggeht, ist m. | 4 € Grundpreis, 2 € je Kilometer // y = 2x + 4 // 5 km: 2 · 5 + 4 = 14 €
lf:20 = Wo sich zwei Geraden schneiden, haben beide denselben y-Wert. Setze deshalb die rechten Seiten gleich. | y = 2x + 1 und y = x + 4 // 2x + 1 = x + 4 // x = 3 und y = 7
lf:21 = Teile den Höhenunterschied durch die waagerechte Strecke und multipliziere mit 100. | 12 m Höhe auf 100 m Strecke // 12 : 100 = 0,12 = 12 %
# Quadratische Funktionen
qf:1-3,6,7 = Bringe x² allein auf eine Seite und ziehe dann die Wurzel. Meistens gibt es zwei Lösungen, eine positive und eine negative. | x² − 9 = 0 // x² = 9 // x = 3 oder x = −3
qf:4,5 = Ein Produkt ist null, wenn einer der Faktoren null ist. Setze deshalb jeden Teil einzeln gleich null. | x(x − 5) = 0 // x = 0 oder x − 5 = 0 // x = 0 oder x = 5
qf:9,10 = Vor x² darf keine Zahl stehen, und rechts muss 0 stehen. Dann ist p die Zahl vor dem x und q die Zahl allein. Das Vorzeichen gehört dazu. | 2x² − 8x + 6 = 0 // alles durch 2: x² − 4x + 3 = 0 // p = −4 und q = 3
qf:11-13,15 = Die p-q-Formel rechnest du in kleinen Schritten: p halbieren, quadrieren, q abziehen, Wurzel ziehen. | x² − 4x + 3 = 0 // p : 2 = −2 // (−2)² − 3 = 1 // √1 = 1 // x₁ = 2 + 1 = 3 und x₂ = 2 − 1 = 1
qf:14 = Halbiere die Zahl vor dem x und quadriere sie. Mit dieser Zahl wird daraus eine Klammer zum Quadrat. | x² + 6x // 6 : 2 = 3 und 3² = 9 // x² + 6x + 9 = (x + 3)²
qf:17,21 = Der Graph heißt Parabel. Steht ein Minus vor x², ist sie nach unten geöffnet. Setzt du ein, quadrierst du immer zuerst. | y = 2x² + 1 für x = 3 // 3² = 9 // 2 · 9 + 1 = 19
qf:18,19,22 = Der Scheitelpunkt ist der tiefste oder höchste Punkt der Parabel. In der Scheitelpunktform kannst du ihn ablesen. Das Vorzeichen in der Klammer drehst du dabei um. | y = (x − 3)² + 2 // Scheitelpunkt: S(3 | 2)
qf:20 = Nullstellen sind die Punkte, an denen die Parabel die x-Achse schneidet. Setze y = 0 und löse die Gleichung. | y = x² − 4 // x² = 4 // x = 2 oder x = −2
qf:23 = Stelle eine Gleichung mit x² auf und löse sie. Eine Länge oder eine Zeit kann nie negativ sein, also passt oft nur eine Lösung. | Ein Quadrat hat 49 cm². // x² = 49, also x = 7 oder x = −7 // Die Seite ist 7 cm lang.
# Wachstum
wa:1-3,22,23 = Linear heißt: Es kommt immer gleich viel dazu. Exponentiell heißt: Es wird immer mit derselben Zahl multipliziert. | linear: 5, 8, 11, 14 (immer plus 3) // exponentiell: 5, 10, 20, 40 (immer mal 2)
wa:4-6 = Der Faktor sagt, womit du bei jedem Schritt multiplizierst. Wächst etwas, rechnest du die Prozente zu 100 % dazu. Wird es weniger, ziehst du sie ab. | 5 % mehr: 105 % = mal 1,05 // 5 % weniger: 95 % = mal 0,95
wa:7,9,10,21 = Multipliziere für jeden Schritt einmal mit dem Faktor. | 200 wächst zweimal um 10 % // 200 · 1,1 = 220 // 220 · 1,1 = 242
wa:11,12 = Bei der Verdopplungszeit ist nach jeder Zeitspanne doppelt so viel da. Bei der Halbwertszeit ist es nur noch die Hälfte. | 80 g, Halbwertszeit 3 Tage // nach 3 Tagen 40 g // nach 6 Tagen 20 g
wa:13 = Ist der Anfangswert gesucht, rechnest du rückwärts. Teile für jeden Schritt einmal durch den Faktor. | Nach 2 Schritten sind es 36, Faktor 3 // 36 : 3 = 12 // 12 : 3 = 4
wa:14,15 = Multipliziere so lange mit dem Faktor, bis du am Ziel bist. Zähle dabei die Schritte. | Wann wird aus 5 die Zahl 40, wenn du immer verdoppelst? // 5, 10, 20, 40 // Das sind 3 Schritte.
wa:17-20 = In y = a · bˣ ist a der Anfangswert und b der Faktor für jeden Schritt. Rechne immer zuerst die Potenz aus. | y = 3 · 2ˣ für x = 4 // 2⁴ = 16 // 3 · 16 = 48
# Satz des Pythagoras
py:1-3 = Im rechtwinkligen Dreieck liegt die längste Seite gegenüber vom rechten Winkel. Sie heißt Hypotenuse, die anderen beiden heißen Katheten. Es gilt: a² + b² = c². | a = 3 cm, b = 4 cm // c² = 9 + 16 = 25
py:4,9-11,14,17 = Ist die längste Seite gesucht, quadrierst du beide Katheten, addierst sie und ziehst die Wurzel. | a = 3 cm, b = 4 cm // 9 + 16 = 25 // √25 = 5 cm
py:5,7,12 = Ist eine kurze Seite gesucht, ziehst du ihr Nachbarquadrat vom großen Quadrat ab. Dann ziehst du die Wurzel. | c = 13 cm, a = 5 cm // 169 − 25 = 144 // √144 = 12 cm
py:6 = Quadriere alle drei Seiten. Ergeben die beiden kleinen Quadrate zusammen das große, ist das Dreieck rechtwinklig. | 6 cm, 8 cm, 10 cm // 36 + 64 = 100 // 10² = 100, also rechtwinklig
py:13,15,18,19,22,23 = Suche zuerst das rechtwinklige Dreieck. Wo ist der rechte Winkel, und welche Seite liegt gegenüber? Dann weißt du, ob du addierst oder subtrahierst. | Eine 5 m lange Leiter steht 3 m von der Wand weg. // Die Leiter ist die Hypotenuse: 25 − 9 = 16 // √16 = 4 m hoch
py:20,21 = Die Höhe teilt die Hypotenuse c in zwei Stücke, p und q. Dann gilt: h² = p · q und a² = c · p. | p = 4 cm, q = 9 cm // h² = 4 · 9 = 36 // h = 6 cm
# Ähnlichkeit
ah:1-3,7,21 = Beim Vergrößern und Verkleinern multiplizierst du jede Seite mit demselben Faktor k. Er ist neue Seite geteilt durch alte Seite. | alt 4 cm, neu 12 cm // k = 12 : 4 = 3 // Eine Seite mit 5 cm wird 5 · 3 = 15 cm lang.
ah:4-6,14 = Ähnliche Figuren haben dieselbe Form, nur die Größe ist anders. Alle Winkel bleiben gleich, und die Seiten haben dasselbe Verhältnis. | 6 cm zu 4 cm und 9 cm zu 6 cm // 6 : 4 = 1,5 und 9 : 6 = 1,5 // Die Rechtecke sind ähnlich.
ah:9-13,20,22 = Beim Strahlensatz schneiden zwei Parallelen zwei Strahlen. So entstehen ein kleines und ein großes Dreieck. Beide haben denselben Faktor. | Strecken auf dem Strahl: 4 cm und 12 cm, also Faktor 3 // kleine Parallele 5 cm // große Parallele 5 · 3 = 15 cm
ah:15 = Bei der zentrischen Streckung vom Nullpunkt aus multiplizierst du beide Koordinaten mit k. | Punkt (2 | 3), k = 4 // neuer Punkt (8 | 12)
ah:17-19,23 = Wird jede Länge mit k multipliziert, wächst die Fläche mit k · k und das Volumen mit k · k · k. | k = 3 // Fläche: 3 · 3 = 9-mal so groß // Volumen: 3 · 3 · 3 = 27-mal so groß
# Sinus, Kosinus, Tangens
tg:1-5 = Schau vom Winkel aus. Die Gegenkathete liegt gegenüber, die Ankathete liegt daran, die Hypotenuse gegenüber vom rechten Winkel. Sinus, Kosinus und Tangens sind Quotienten aus zwei dieser Seiten. | sin = Gegenkathete : Hypotenuse // cos = Ankathete : Hypotenuse // tan = Gegenkathete : Ankathete
tg:6,7 = Einige Werte solltest du kennen. Die beiden spitzen Winkel ergeben zusammen immer 90 Grad. | sin 30° = 0,5 und cos 60° = 0,5 // α = 35°, also β = 90° − 35° = 55°
tg:9-13,22,23 = Überlege: Welche Seite kennst du, und welche suchst du? Danach wählst du Sinus, Kosinus oder Tangens. | Hypotenuse 10 cm, α = 30°, Gegenkathete gesucht // sin 30° = 0,5 // 10 · 0,5 = 5 cm
tg:14,15 = Ist der Winkel gesucht, teilst du die beiden Seiten. Dann suchst du den Winkel zu diesem Ergebnis. | Gegenkathete 5 cm, Hypotenuse 10 cm // 5 : 10 = 0,5 // sin α = 0,5, also α = 30°
tg:17-19 = Ohne rechten Winkel hilft der Sinussatz. Teile eine Seite durch den Sinus vom Winkel gegenüber. Bei allen drei Seiten kommt dasselbe heraus. Kennst du zwei Seiten und den Winkel dazwischen, nimmst du den Kosinussatz. | Sinussatz: a : sin α = b : sin β // Kosinussatz: c² = a² + b² − 2 · a · b · cos γ
tg:20,21 = Die Sinuskurve und die Kosinuskurve schwanken zwischen −1 und 1. Deshalb kommt derselbe Wert bei zwei Winkeln vor. | sin 30° = 0,5 und sin 150° = 0,5 // denn 180° − 30° = 150°
# Groß- und Kleinschreibung
gk:0 = Nomen schreibst du groß. Mach die Probe: Passt „der“, „die“ oder „das“ davor, ist es ein Nomen. Auch Gefühle und Ideen sind Nomen. | der Tisch, die Freude, das Glück
gk:1 = Verben sagen, was man tut. Adjektive sagen, wie etwas ist. Beide schreibst du klein. Wörter auf -heit, -keit, -ung und -schaft sind immer Nomen. | Der <b>schnelle</b> Hund <b>rennt</b>. // die Freiheit, die Übung
gk:2 = Auch Verben und Adjektive können zu Nomen werden. Dann schreibst du sie groß. Achte auf Wörter wie das, beim, zum, etwas und nichts. | Ich <b>lese</b> gern. Aber: Beim <b>Lesen</b> höre ich Musik. // etwas <b>Neues</b>
gk:3 = Die höfliche Anrede schreibst du groß: Sie, Ihnen, Ihr. Tageszeiten schreibst du nach „heute“ oder „am“ groß, mit s am Ende klein. | Können Sie mir helfen? // heute Abend, am Montag, aber: abends, montags
gk:4 = Gehört ein Adjektiv fest zu einem Namen, schreibst du es groß. Ortswörter auf -er sind groß, auf -isch klein. | das Rote Meer // der Lauterbacher Strolch, aber: die hessische Küche
gk:5 = Bei manchen Wörtern kommt es auf den Satz an. Schau, ob das Wort hier wirklich ein Nomen ist. | Ich habe <b>Angst</b>. Aber: Mir ist <b>angst</b>. // am <b>besten</b> (Wie?), aber: das <b>Beste</b>
# Inhaltsangabe
ia:0 = Eine Inhaltsangabe sagt kurz und sachlich, worum es in einem Text geht. Sie hat drei Teile: Einleitung, Hauptteil und Schluss. | ~<b>Einleitung:</b> Titel, Autor, Textsorte, Thema // <b>Hauptteil:</b> das Wichtigste der Reihe nach // <b>Schluss:</b> wie es ausgeht
ia:1 = Die Einleitung nennt Textsorte, Titel, Autor und Thema in einem einzigen Satz. | In der Kurzgeschichte „Die Wette“ von Malte Ohlenberg geht es darum, wie ein Junge ohne Handy mehr Zeit für seinen Bruder findet.
ia:2 = In den Hauptteil kommt nur, was die Handlung weiterbringt. Lass einen Satz weg. Versteht man die Geschichte trotzdem, brauchst du ihn nicht. | <b>Wichtig:</b> Tim findet seinen gestürzten Nachbarn. // <b>Unwichtig:</b> Die Nacht ist kalt.
ia:3 = Schreibe im Präsens und bleibe sachlich. Deine Meinung und wörtliche Rede gehören nicht hinein. | <b>Geschichte:</b> Lina fand ein altes Rad. // <b>Inhaltsangabe:</b> Lina findet ein altes Rad.
ia:4 = Schreibe nicht ab. Sage dasselbe mit deinen eigenen Worten und fasse mehrere Sätze zu einem zusammen. | <b>Text:</b> Emma suchte unter dem Bett, im Schrank und hinter der Tür. // <b>Eigene Worte:</b> Emma sucht überall im Zimmer.
ia:5 = Der Schluss sagt, wie es ausgeht oder was die Geschichte zeigt. Danach liest du alles noch einmal und verbesserst es. | Am Ende erkennt man, dass ein Trick genügt, wenn er funktioniert.
# Zeitformen
zf:0 = Das Präsens ist die Gegenwart. Du benutzt es für das, was jetzt passiert oder immer so ist. Die Endung richtet sich nach der Person. | ich spiele, du spielst, sie spielt // Die Erde ist rund.
zf:1 = Im Präteritum schreibst du Geschichten und Berichte. Regelmäßige Verben bekommen -te, unregelmäßige ändern ihren Vokal. | spielen: ich spielte // gehen: ich ging
zf:2 = Mit dem Perfekt erzählst du mündlich, was passiert ist. Du bildest es mit haben oder sein und dem Partizip. | Ich <b>habe</b> ein Buch <b>gelesen</b>. // Ich <b>bin</b> nach Hause <b>gelaufen</b>.
zf:3 = Das Plusquamperfekt sagt, dass etwas noch früher passiert ist. Du bildest es mit hatte oder war und dem Partizip. | Nachdem sie <b>gegessen hatte</b>, ging sie ins Kino. // Zuerst das Essen, danach das Kino.
zf:4 = Das Futur ist die Zukunft. Du bildest es mit werden und der Grundform. Steht keine Grundform dabei, ist es kein Futur. | Tom <b>wird</b> ein Buch <b>lesen</b>. // Kein Futur: Tom wird müde.
zf:5 = Schau auf das Hilfsverb. Hat oder ist: Perfekt. Hatte oder war: Plusquamperfekt. Wird: Futur. Steht nur ein Verb da, ist es Präsens oder Präteritum. | Sie hat gewonnen: Perfekt // Sie hatte gewonnen: Plusquamperfekt // Sie gewann: Präteritum
# Rechtschreibung
rs:0 = Hörst du einen kurzen Vokal, wird der Konsonant danach verdoppelt. Statt kk schreibst du ck, statt zz schreibst du tz. | kurz: der Himmel, die Jacke, die Katze // lang: die Hose, der Hut
rs:1 = Ein lang gesprochenes i schreibst du meistens ie. Vor l, m, n und r steht nach langem Vokal oft ein h. Diese Wörter musst du dir merken. | das Spiel, der Brief, aber: der Tiger // die Zahl, das Jahr, aber: der Name
rs:2 = Nach kurzem Vokal schreibst du ss. Nach langem Vokal und nach au, ei und eu schreibst du ß, wenn es scharf klingt. Klingt es weich, schreibst du s. | der Fluss, der Fuß, die Hose
rs:3 = Suche ein verwandtes Wort mit a oder au. Findest du eins, schreibst du ä oder äu. Findest du keins, schreibst du e oder eu. | die Hände kommt von Hand // die Bäume kommt von Baum // aber: das Geld, heute
rs:4 = Am Ende eines Wortes klingen b und p, d und t, g und k gleich. Verlängere das Wort, dann hörst du den richtigen Buchstaben. | der Hund: die Hunde, also d // der Berg: die Berge, also g
rs:5 = Die Vorsilben ver- und vor- schreibst du mit v. Hat ein Wort mit „Ende“ zu tun, schreibst du end-, sonst ent-. | verkaufen, vorlesen // das Endspiel, aber: entdecken
# Simple Present
ep:0 = Zu jeder Person gehört eine Form von „sein“: I am, you are, he/she/it is, we are, they are. Für Nein hängst du not an. In der Frage steht die Form ganz vorn. | She is at home. // She isn’t at home. // Is she at home?
ep:1 = Bei he, she und it bekommt das Verb ein s. Merke: he, she, it, das s muss mit. | I play football. // Tom plays football.
ep:2 = Für Nein nimmst du don’t. Bei he, she und it nimmst du doesn’t. Danach steht das Verb ohne s. | I don’t like tea. // Ben doesn’t like tea.
ep:3 = Fragen beginnen mit Do, bei he, she und it mit Does. Ein Fragewort steht noch davor. Das Verb bleibt ohne s. | Do you play football? // Where does Mia live?
ep:4 = „have got“ heißt „haben“ oder „besitzen“. Bei he, she und it heißt es „has got“. | I have got a bike. // Mia has got two cats. // Has Tom got a dog?
ep:5 = Wörter wie always, often und never stehen vor dem Verb, aber hinter am, is und are. Sie zeigen dir, dass etwas immer wieder passiert. | I often play tennis. // Tom is never late.
# Simple Past
ev:0 = Was und were sind die Vergangenheit von am, is und are. Bei I, he, she und it steht was, bei you, we und they steht were. | I was at home. // We were late.
ev:1 = Bei regelmäßigen Verben hängst du in der Vergangenheit -ed an. Das ist bei allen Personen gleich. | I played, he played, they played // try: tried // stop: stopped
ev:2 = Viele wichtige Verben haben in der Vergangenheit eine eigene Form ohne -ed. Diese Formen musst du auswendig lernen. | go: went // see: saw // buy: bought
ev:3 = Für Nein nimmst du didn’t, bei allen Personen. Danach steht das Verb in der Grundform, denn die Vergangenheit steckt schon in didn’t. | She went home. // She didn’t go home.
ev:4 = Fragen beginnen mit Did. Ein Fragewort steht noch davor. Das Verb steht in der Grundform. | Did you see the film? // Where did you go?
ev:5 = Achte auf die Signalwörter. Every day und usually gehören zum simple present, yesterday, last week und ago zum simple past. | Mia usually walks to school. // Yesterday she took the bus.
`;
  const K = {}; TEXT.split('\n').forEach(z => { const m = /^(\w+):([\d,-]+) = (.+?) \| (.+)$/.exec(z); if (!m) return; const x = { key: m[1] + ':' + m[2], text: m[3], bsp: m[4].split(' // ') };
    m[2].split(',').forEach(t => { const [a, b = a] = t.split('-').map(Number); for (let n = a; n <= b; n++) K[m[1] + ':' + n] = x; }); });
  const bruch = t => t.replace(/\{([^}/]+)\/([^}]+)\}/g, (_, z, n) => `<span class="bruch"><span>${z}</span><span>${n}</span></span>`);
  // für einen Schritt (k, z. B. dz15) oder ein Unterthema (E): { key, text, bsp } als HTML oder null
  window.BT_KURZ = { alle: K, fuer(id, k, E) { const B = BT_THEMEN[id]; if (E && E.misch) return null; const x = K[`${id}:${B.EINHEITEN ? (E || B.EINHEITEN.find(e => e.schritte.includes(k)) || {}).nr : +k.slice(id.length)}`];
    return x ? { key: x.key, text: bruch(x.text), bsp: bruch(x.bsp.join('|')) } : null; } };
})();
