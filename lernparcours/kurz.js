// Kurze Erklärung vor dem Üben (Seite „Einstieg“): eine Regel und ein Beispiel. Sie kommt immer, wenn ein Kind gezielt übt, nie vor einem Check In (dort wird gemessen) und nicht bei Kopfrechnen, Vokabeln und „Alles gemischt“.
// Zeile: Schlüssel = Erklärung | Beispiel, Zeile 1 // Zeile 2 … Schlüssel: Thema:Nummer des Unterthemas (einheiten.js, ab 0).
// {3/4} wird ein Bruch. Beginnt das Beispiel mit ~, ist es keins und steht ohne „Beispiel“ da. Prüfen: node pruefe_kurz.js
(() => {
  const TEXT = `
# Stellenwerte
sw:1 = Der Platz einer Ziffer sagt, wie viel sie wert ist. Von rechts nach links: Einer, Zehner, Hunderter, Tausender. Bleibt ein Platz leer, steht dort eine 0. | 4 T 0 H 7 Z 2 E = 4072
sw:2 = Der Nachfolger ist um 1 größer, der Vorgänger um 1 kleiner. Nachbarzehner sind die beiden Zehnerzahlen, zwischen denen deine Zahl liegt. | 563 liegt zwischen den Zehnern 560 und 570. // 563 liegt zwischen den Hundertern 500 und 600.
sw:3 = Finde zuerst heraus, wie groß ein Schritt ist. Zähle dann in diesen Schritten bis zum Pfeil. | Von 300 bis 400 sind es 10 Schritte. // Also ist jeder Schritt 10.
sw:4 = Vergleiche Zahlen von links nach rechts. Die erste verschiedene Stelle entscheidet. Beim Bündeln werden immer zehn von einer Sorte zu eins von der nächsten. | 583 ist größer als 547, denn 8 Zehner sind mehr als 4 Zehner. // 10 Zehner = 1 Hunderter // 23 H = 230 Z
sw:5 = Schau beim Runden auf die Stelle rechts daneben. Bei 0 bis 4 rundest du ab, bei 5 bis 9 rundest du auf. | 347 auf Hunderter: Rechts daneben steht eine 4, also abrunden: 300 // 352 auf Hunderter: Rechts daneben steht eine 5, also aufrunden: 400
# Geld
ge:0 = 1 Euro sind 100 Cent. Vor dem Komma stehen die Euro, hinter dem Komma die Cent. | 4,35 € = 4 € 35 ct = 435 ct
ge:1 = Rechne Euro und Cent getrennt. Aus 100 Cent wird wieder 1 Euro. | 2,50 € + 1,80 € // 2 € + 1 € = 3 € und 50 ct + 80 ct = 1,30 € // zusammen 4,30 €
ge:2 = Beim Wechselgeld rechnest du vom Preis aus hoch, bis du beim bezahlten Geld bist. | Preis 37 €, bezahlt 50 € // 37 € + 3 € = 40 € // 40 € + 10 € = 50 € // Zurück: 3 € + 10 € = 13 €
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
dz:0 = Die erste Stelle hinter dem Komma sind die Zehntel, die zweite die Hundertstel. | 3,45 = 3 Ganze, 4 Zehntel und 5 Hundertstel // {27/100} = 0,27
dz:1 = Zwischen zwei ganzen Zahlen liegen zehn Zehntel. Beim Vergleichen gehst du Stelle für Stelle von links nach rechts. | 0,7 und 0,65 // 7 Zehntel sind mehr als 6 Zehntel. // Also ist 0,7 größer.
dz:2 = Schau auf die Stelle rechts neben der, auf die du rundest. Bei 0 bis 4 rundest du ab, bei 5 bis 9 rundest du auf. | 3,46 auf Zehntel: Dahinter steht eine 6. // Also aufrunden: 3,5
dz:3 = Es kommt immer Komma unter Komma. Fehlt hinten eine Stelle, denkst du dir eine 0. | 0,25 + 0,5 // 0,25 + 0,50 = 0,75
dz:4 = Mal 10, 100 oder 1000: Das Komma rückt nach rechts. Geteilt: Es rückt nach links. Für jede Null rückt es eine Stelle. | 3,45 · 10 = 34,5 // 3,45 · 100 = 345 // 45 : 10 = 4,5
dz:5 = Rechne zuerst ohne Komma. Beim Multiplizieren hat das Ergebnis so viele Stellen hinter dem Komma wie beide Zahlen zusammen. | 0,3 · 0,2 // 3 · 2 = 6 // Zusammen zwei Stellen hinter dem Komma: 0,06
# Brüche
br:0 = Der Nenner steht unten. Er sagt, in wie viele gleiche Teile das Ganze geteilt ist. Der Zähler steht oben. Er sagt, wie viele Teile gemeint sind. | Eine Pizza hat 8 Stücke. Du isst 3 davon. // Das sind {3/8} der Pizza.
br:1 = Teile durch den Nenner. So weißt du, wie groß ein Teil ist. Dann multiplizierst du mit dem Zähler. | {3/4} von 20 // 20 : 4 = 5 // 5 · 3 = 15
br:2 = Beim Erweitern multiplizierst du Zähler und Nenner mit derselben Zahl. Der Bruch bleibt gleich groß. | {2/3} mit 4 erweitert // {2 · 4/3 · 4} = {8/12}
br:3 = Beim Kürzen teilst du Zähler und Nenner durch dieselbe Zahl. Der Bruch bleibt gleich groß. | {8/12} mit 4 gekürzt // {8 : 4/12 : 4} = {2/3}
br:4 = Sind die Nenner gleich, vergleichst du nur die Zähler. Sind sie verschieden, machst du sie zuerst gleich. | {2/3} und {3/4} // {8/12} und {9/12} // Also ist {3/4} größer.
br:5 = Eine gemischte Zahl besteht aus Ganzen und einem Bruch. Die Ganzen kannst du auch als Bruch schreiben. Für eine Dezimalzahl erweiterst du, bis unten 10 oder 100 steht. | 2 {3/4} = {8/4} + {3/4} = {11/4} // {3/5} = {6/10} = 0,6
# Rechnen mit Brüchen
rb:0 = Sind die Nenner gleich, rechnest du nur mit den Zählern. Der Nenner bleibt, wie er ist. | {2/7} + {3/7} = {5/7}
rb:1 = Rechne zuerst mit den Ganzen und dann mit den Brüchen. | 2 {1/5} + 1 {3/5} // 2 + 1 = 3 und {1/5} + {3/5} = {4/5} // zusammen 3 {4/5}
rb:2 = Mache zuerst die Nenner gleich. Erweitere dafür die Brüche auf einen gemeinsamen Nenner. Dann rechnest du mit den Zählern. | {1/2} + {1/3} // {3/6} + {2/6} = {5/6}
rb:3 = Multipliziere Zähler mal Zähler und Nenner mal Nenner. Bei einer ganzen Zahl multiplizierst du nur den Zähler. | {2/3} · {4/5} = {2 · 4/3 · 5} = {8/15} // {2/7} · 3 = {6/7}
rb:4 = Durch einen Bruch teilst du, indem du mit dem Kehrwert multiplizierst. Drehe dafür den zweiten Bruch um. Bei einer ganzen Zahl multiplizierst du den Nenner mit ihr. | {2/3} : {4/5} // {2/3} · {5/4} = {10/12} = {5/6} // {3/4} : 2 = {3/8}
# Rechenregeln
rr:0 = Jede Rechenart hat ihren Namen. Addieren ergibt eine Summe, Subtrahieren eine Differenz, Multiplizieren ein Produkt und Dividieren einen Quotienten. | Das Produkt aus 6 und 4 // 6 · 4 = 24
rr:1 = Was in der Klammer steht, rechnest du immer zuerst aus. Stehen nur Plus und Minus da, rechnest du von links nach rechts. | 5 · (3 + 4) = 5 · 7 = 35 // 20 − 8 + 5 = 12 + 5 = 17
rr:2 = Die Reihenfolge ist immer gleich: zuerst Klammern, dann Mal und Geteilt, zuletzt Plus und Minus. Man sagt: Punkt vor Strich. | 25 − 4 · (2 + 3) // = 25 − 4 · 5 // = 25 − 20 // = 5
rr:3 = Beim Addieren und beim Multiplizieren darfst du die Zahlen vertauschen. Suche zwei, die zusammen eine glatte Zahl ergeben. | 37 + 58 + 63 // 37 + 63 = 100 // 100 + 58 = 158
rr:4 = Du kannst eine schwere Malaufgabe in zwei leichte aufteilen. Das geht auch rückwärts. | 7 · 23 = 7 · 20 + 7 · 3 = 140 + 21 = 161 // 6 · 17 + 6 · 3 = 6 · 20 = 120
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
gz:0 = Links von der Null stehen die negativen Zahlen. Je weiter rechts eine Zahl steht, desto größer ist sie. Der Betrag ist der Abstand zur Null. | −3 ist größer als −8. // Der Betrag von −8 ist 8.
gz:1 = Gehe zuerst nach rechts oder links, dann nach oben oder unten. Links und unten sind die Zahlen negativ. | Punkt (−2 | 3) // 2 nach links, 3 nach oben
gz:2 = Plus geht auf der Zahlengeraden nach rechts, Minus nach links. Aus „plus minus“ wird minus, aus „minus minus“ wird plus. | −8 + 5 = −3 // 5 + (−8) = 5 − 8 = −3 // 4 − (−9) = 4 + 9 = 13
gz:3 = Rechne zuerst ohne Vorzeichen. Sind beide Vorzeichen gleich, ist das Ergebnis positiv. Sind sie verschieden, ist es negativ. | −3 · (−4) = 12 // 3 · (−4) = −12 // −12 : 4 = −3
gz:4 = Auch hier gilt: zuerst die Klammer, dann Mal und Geteilt, zuletzt Plus und Minus. | −4 + 3 · (−2) // −4 + (−6) = −10
# Prozentrechnung
pr:0 = Prozent heißt „von hundert“. Deshalb kannst du jede Prozentzahl auch als Bruch oder als Dezimalzahl schreiben. | 25 % = {25/100} = {1/4} = 0,25
pr:1 = Einige Prozentzahlen schaffst du im Kopf: 50 % ist die Hälfte, 25 % ein Viertel, 10 % ein Zehntel. | 10 % von 80 = 8 // 20 % sind doppelt so viel: 16
pr:2 = Der Prozentwert ist der Teil vom Ganzen. Rechne zuerst 1 % aus und multipliziere dann. | 15 % von 200 € // 1 %: 200 € : 100 = 2 € // 15 %: 2 € · 15 = 30 €
pr:3 = Der Prozentsatz sagt, wie viel Prozent ein Teil ist. Rechne zuerst aus, wie viel 1 % vom Ganzen ist. Schau dann, wie oft das in den Teil passt. | 18 von 300 Kindern // 1 %: 300 : 100 = 3 // 18 : 3 = 6 %
pr:4 = Der Grundwert ist das Ganze, also 100 %. Rechne zuerst auf 1 % zurück und dann auf 100 % hoch. | 20 % sind 30 € // 1 %: 30 € : 20 = 1,50 € // 100 %: 1,50 € · 100 = 150 €
pr:5 = Beim Rabatt wird es weniger, bei der Mehrwertsteuer mehr. Der alte Preis ist immer 100 %. | 40 € mit 25 % Rabatt // 25 % von 40 € = 10 € // 40 € − 10 € = 30 €
# Zuordnungen
zo:0 = Proportional heißt: Wird das eine doppelt so viel, wird auch das andere doppelt so viel. Der Graph ist eine gerade Linie durch den Nullpunkt. | 2 Hefte kosten 3 €, 4 Hefte kosten 6 €. // 3 : 2 = 1,5 und 6 : 4 = 1,5 // Es kommt dasselbe heraus, also proportional.
zo:1 = Beim Dreisatz rechnest du zuerst auf eins zurück und dann auf die gesuchte Menge hoch. | 4 kg kosten 12 € // 1 kg kostet 12 € : 4 = 3 € // 7 kg kosten 3 € · 7 = 21 €
zo:2 = Antiproportional heißt: Wird das eine doppelt so viel, wird das andere nur halb so viel. Für eins multiplizierst du, danach teilst du. | 3 Personen brauchen 8 Stunden // 1 Person braucht 8 · 3 = 24 Stunden // 4 Personen brauchen 24 : 4 = 6 Stunden
zo:3 = Preise kannst du nur bei gleicher Menge vergleichen. Rechne deshalb beides auf dieselbe Menge um. Gibt es eine Grundgebühr, addierst du sie erst am Ende. | 200 g für 3 €: 100 g kosten 1,50 € // 500 g für 6 €: 100 g kosten 1,20 € // Die große Packung ist günstiger.
zo:4 = Ein Verhältnis vergleicht zwei Größen. Beim Maßstab 1 : 100 ist in Wirklichkeit alles 100-mal so groß. | 3 cm auf dem Plan, Maßstab 1 : 100 // 3 cm · 100 = 300 cm = 3 m
# Terme
te:0 = Ein Buchstabe steht für eine Zahl. 3x heißt 3 mal x. Setze die Zahl ein und rechne: Punkt vor Strich. | 3x + 4 für x = 5 // = 3 · 5 + 4 // = 15 + 4 // = 19
te:1 = Übersetze den Satz Stück für Stück. Das Dreifache heißt mal 3, vermehrt um heißt plus, vermindert um heißt minus. | Das Dreifache einer Zahl, vermehrt um 5 // 3x + 5
te:2 = Du darfst nur zusammenfassen, was gleich ist: x zu x und Zahlen zu Zahlen. | 3x + 4 + 5x // 8x + 4
te:3 = Multipliziere die Zahl vor der Klammer mit jedem Teil in der Klammer. Steht nur ein Minus davor, drehen sich alle Vorzeichen um. | 3(x + 4) = 3x + 12 // −(3x − 2) = −3x + 2
te:4 = Ausklammern ist das Gegenteil von Auflösen. Suche die größte Zahl, die in allen Teilen steckt, und schreibe sie vor die Klammer. | 6x + 9 // 3 steckt in 6 und in 9. // 3(2x + 3)
te:5 = Mit den binomischen Formeln löst du solche Klammern schneller auf. | (a + b)² = a² + 2ab + b² // (a − b)² = a² − 2ab + b² // (a + b)(a − b) = a² − b² // (5x − 3)² // = 25x² − 2 · 5 · 3x + 9 // = 25x² − 30x + 9
# Gleichungen
gl:0 = Eine Gleichung ist wie eine Waage. Was du auf einer Seite machst, machst du auch auf der anderen. Rechts neben dem Strich steht, was du auf beiden Seiten rechnest. | x + 5 = 12   ¦ − 5 // x = 7 // Probe: 7 + 5 = 12
gl:1 = Rechne zuerst die Zahl ohne x weg. Teile dann durch die Zahl vor dem x. Rechts neben dem Strich steht, was du auf beiden Seiten rechnest. | 3x − 4 = 11   ¦ + 4 // 3x = 15   ¦ : 3 // x = 5
gl:2 = Bringe zuerst alle x auf eine Seite und alle Zahlen auf die andere. Rechts neben dem Strich steht, was du auf beiden Seiten rechnest. | 5x + 2 = 3x + 10   ¦ − 3x // 2x + 2 = 10   ¦ − 2 // 2x = 8   ¦ : 2 // x = 4
gl:3 = Löse zuerst die Klammer auf. Danach geht es weiter wie sonst. | 2(x + 3) = 14 // 2x + 6 = 14   ¦ − 6 // 2x = 8   ¦ : 2 // x = 4
gl:4 = Nenne die gesuchte Zahl x. Übersetze den Text Stück für Stück in eine Gleichung und löse sie. | Eine Zahl mal 4 und dann plus 3 ergibt 23. // 4x + 3 = 23   ¦ − 3 // 4x = 20   ¦ : 4 // x = 5
gl:5 = Formeln und Ungleichungen löst du wie eine Gleichung: Auf beiden Seiten machst du dasselbe. Bei einer Ungleichung passen am Ende viele Zahlen. | 2x + 1 < 9   ¦ − 1 // 2x < 8   ¦ : 2 // x < 4
# Dreieck, Viereck, Kreis
dv:0 = Schneiden sich zwei Geraden, sind gegenüberliegende Winkel gleich groß. Winkel nebeneinander ergeben 180 Grad. Im Dreieck ergeben alle drei Winkel zusammen auch 180 Grad. | Dreieck mit 50° und 60° // 180° − 50° − 60° = 70°
dv:1 = Dreiecke unterscheidest du nach Seiten und Winkeln. Gleichschenklig heißt: Zwei Seiten sind gleich lang. Dann sind auch zwei Winkel gleich groß. Im Viereck ergeben alle Winkel 360 Grad. | Gleichschenklig, Winkel an der Spitze 40° // 180° − 40° = 140° // 140° : 2 = 70° für jeden Winkel unten
dv:3 = Beim Parallelogramm rechnest du Grundseite mal Höhe. Ein Dreieck ist die Hälfte davon. | Dreieck: Grundseite 8 cm, Höhe 5 cm // 8 · 5 = 40 // 40 : 2 = 20 cm²
dv:4 = Für den Umfang addierst du alle Seiten. Eine schwierige Fläche zerlegst du in Figuren, die du kennst. | Haus von vorn: Rechteck 20 m², Dach 6 m² // 20 + 6 = 26 m²
dv:5 = Der Durchmesser d ist doppelt so lang wie der Radius r. Für den Umfang rechnest du π mal d, für die Fläche π mal r mal r. π ist ungefähr 3,14. | r = 5 cm, also d = 10 cm // Umfang: 3,14 · 10 = 31,4 cm // Fläche: 3,14 · 5 · 5 = 78,5 cm²
dv:6 = Überlege zuerst, welcher Teil vom ganzen Kreis gemeint ist. Rechne dann den ganzen Kreis aus und nimm diesen Teil. | 90° von 360° sind ein Viertel. // Ganzer Kreis: 80 cm² // Ausschnitt: 80 : 4 = 20 cm²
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
da:3 = Die absolute Häufigkeit ist die Anzahl. Die relative Häufigkeit ist der Anteil am Ganzen. Bringe den Bruch auf Hundertstel, dann kannst du die Prozente ablesen. | 6 von 20 Kindern // absolut: 6 // relativ: {6/20} = {30/100} = 30 %
da:4 = Die Streuung zeigt, wie weit die Werte auseinanderliegen. Berechne, wie weit jeder Wert vom Mittelwert weg ist, und bilde daraus den Durchschnitt. | 4, 6, 8 mit Mittelwert 6 // Abstände: 2, 0, 2 // 2 + 0 + 2 = 4 und 4 : 3 ≈ 1,3
da:5 = Diagramme können täuschen, zum Beispiel wenn die Skala nicht bei 0 beginnt. Lies deshalb immer die Werte ab. Bei einer Stichprobe schließt du von wenigen auf alle. | 10 von 50 befragten Kindern lesen gern. Das sind 20 %. // Bei 300 Kindern sind es ungefähr 60.
# Wahrscheinlichkeit
wk:0 = Teile die Zahl der passenden Ergebnisse durch die Zahl aller Ergebnisse. | Im Beutel sind 10 Kugeln, 3 davon sind rot. // Wahrscheinlichkeit für Rot: {3/10} = 30 %
wk:1 = Kannst du alles miteinander kombinieren, multiplizierst du die Möglichkeiten. | 3 Hosen und 4 Shirts // 3 · 4 = 12 Möglichkeiten
wk:2 = Die relative Häufigkeit sagt, wie oft etwas bei einem Versuch wirklich passiert ist. Schreibe Treffer und Versuche als Bruch und bringe ihn auf Hundertstel. | 12 Treffer bei 50 Würfen // {12/50} = {24/100} = 24 %
wk:3 = Etwas passiert oder es passiert nicht. Beides zusammen sind immer 100 %. Oft ist es leichter, zuerst das Gegenteil auszurechnen. | Regen: 30 % // kein Regen: 100 % − 30 % = 70 %
wk:4 = Zwei Versuche nacheinander zeichnest du als Baumdiagramm. Entlang eines Weges multiplizierst du. Passen mehrere Wege, addierst du sie. | Zweimal Kopf beim Münzwurf // 0,5 · 0,5 = 0,25 = 25 %
# Potenzen und Wurzeln
po:0 = Eine Potenz ist eine kurze Schreibweise. Die Hochzahl sagt, wie oft die Zahl als Faktor dasteht. | 2³ = 2 · 2 · 2 = 8
po:1 = Ist die Zahl unten gleich, rechnest du nur mit den Hochzahlen. Beim Multiplizieren addierst du sie, beim Dividieren subtrahierst du sie. | 2³ · 2⁴ = 2⁷ // 2⁵ : 2² = 2³
po:2 = Zehnerpotenzen machen große und kleine Zahlen kurz. Die Hochzahl sagt, um wie viele Stellen das Komma rückt. | 3,2 · 10⁴ = 32 000 // 3,2 · 10⁻² = 0,032
po:3 = Die Wurzel ist das Gegenteil vom Quadrieren. Frage dich: Welche Zahl mal sich selbst ergibt diese Zahl? | √49 = 7, denn 7 · 7 = 49
po:4 = Beim Multiplizieren und Dividieren darfst du alles unter eine Wurzel schreiben. Steckt eine Quadratzahl darin, kannst du sie herausziehen. | √2 · √8 = √16 = 4 // √50 = √25 · √2 = 5√2
# Zinsrechnung
zi:0 = Zinsen sind Prozente vom Geld. Das Geld heißt Kapital. Teile es durch 100 und multipliziere mit dem Zinssatz. | 500 € zu 3 % // 500 € : 100 = 5 € // 5 € · 3 = 15 € Zinsen im Jahr
zi:1 = Für den Zinssatz rechnest du 1 % vom Kapital aus und schaust, wie oft es in die Zinsen passt. Für das Kapital rechnest du zuerst auf 1 % zurück und dann auf 100 % hoch. | 15 € Zinsen für 500 €: 1 % sind 5 €, 15 : 5 = 3 % // 15 € sind 3 %: 1 % sind 5 €, 100 % sind 500 €
zi:2 = Rechne zuerst die Zinsen für ein ganzes Jahr aus. Teile dann auf Monate oder Tage auf. Bei Zinsen hat jeder Monat 30 Tage und das Jahr 360. | 36 € Zinsen im Jahr, gesucht sind 5 Monate // 36 € : 12 = 3 € im Monat // 3 € · 5 = 15 €
zi:3 = Beim Zinseszins bekommst du auch Zinsen auf die Zinsen. Multipliziere für jedes Jahr einmal mit dem Zinsfaktor. | 1000 € zu 5 % für 2 Jahre, Zinsfaktor 1,05 // 1000 € · 1,05 = 1050 € // 1050 € · 1,05 = 1102,50 €
zi:4 = Leihst du dir Geld, zahlst du mehr zurück, als du bekommen hast. Rechne alle Raten zusammen und vergleiche mit dem Preis. | Preis 300 €, 12 Raten zu 28 € // 12 · 28 € = 336 € // Der Ratenkauf kostet 36 € mehr.
# Gleichungssysteme
ls:0 = Zwei Gleichungen haben zwei Unbekannte, x und y. Gesucht ist ein Paar, das in beiden stimmt. | x + y = 7 und x − y = 1 // x = 4 und y = 3 // 4 + 3 = 7 und 4 − 3 = 1
ls:1 = Jede Gleichung ist eine Gerade. Die Lösung ist der Punkt, an dem sich beide schneiden. Sind sie parallel, gibt es keine Lösung. | Die Geraden schneiden sich bei (2 | 3). // Also ist x = 2 und y = 3.
ls:2 = Steht zweimal „y =“ da, setzt du beide rechten Seiten gleich. Steht es nur einmal da, setzt du es in die andere Gleichung ein. | y = 2x und x + y = 9 // x + 2x = 9 // 3x = 9   ¦ : 3 // x = 3   ¦ einsetzen // y = 6
ls:3 = Addiere oder subtrahiere beide Gleichungen so, dass eine Unbekannte wegfällt. Geht das nicht sofort, multiplizierst du zuerst eine Gleichung. | x + y = 7 und x − y = 1 // addieren: 2x = 8 // x = 4 und y = 3
ls:4 = Nenne die beiden gesuchten Zahlen x und y. Schreibe für jeden Satz eine Gleichung. | Zwei Zahlen sind zusammen 20. Eine ist um 4 größer. // x + y = 20 und x − y = 4 // x = 12 und y = 8
# Lineare Funktionen
lf:1 = Eine Funktion ist eine Rechenvorschrift. Du setzt eine Zahl für x ein und erhältst y. Ist y bekannt, löst du nach x auf. | y = 2x + 3 für x = 4 // 2 · 4 + 3 = 11 // Der Punkt (4 | 11) liegt auf der Geraden.
lf:2 = In y = mx + b steckt alles, was du brauchst: b zeigt, wo die Gerade die y-Achse schneidet. m ist die Steigung, also wie weit es bei einem Schritt nach rechts hoch oder runter geht. | y = 2x + 1 // Start bei 1 auf der y-Achse // 1 nach rechts, 2 nach oben
lf:3 = Bei der Nullstelle schneidet die Gerade die x-Achse. Dort ist y = 0. Schneiden sich zwei Geraden, setzt du die rechten Seiten gleich. | Nullstelle von y = 2x − 6 // 2x − 6 = 0   ¦ + 6 // 2x = 6   ¦ : 2 // x = 3
lf:4 = Teile den Unterschied der y-Werte durch den Unterschied der x-Werte. Das ist m. Setze dann einen Punkt ein und berechne b. | (1 | 3) und (3 | 7) // y: 7 − 3 = 4 // x: 3 − 1 = 2 // m = 4 : 2 = 2 // 3 = 2 · 1 + b // b = 1
lf:5 = Der feste Anfangswert ist b. Was bei jedem Schritt dazukommt oder weggeht, ist m. | 4 € Grundpreis, 2 € je Kilometer // y = 2x + 4 // 5 km: 2 · 5 + 4 = 14 €
# Quadratische Funktionen
qf:0 = Bringe x² allein auf eine Seite und ziehe dann die Wurzel. Meistens gibt es zwei Lösungen, eine positive und eine negative. | x² − 9 = 0   ¦ + 9 // x² = 9   ¦ √ // x₁ = 3 // x₂ = −3
qf:1 = Ein Produkt ist null, wenn einer der Faktoren null ist. Setze deshalb jeden Teil einzeln gleich null. | x · (x − 5) = 0 // x₁ = 0 // x − 5 = 0   ¦ + 5 // x₂ = 5
qf:2 = Die p-q-Formel rechnest du in kleinen Schritten: p halbieren, quadrieren, q abziehen, Wurzel ziehen. | x² − 4x + 3 = 0 // p : 2 = −2 // (−2)² − 3 = 1 // √1 = 1 // x₁ = 2 + 1 = 3 und x₂ = 2 − 1 = 1
qf:3 = Der Graph heißt Parabel. Steht ein Minus vor x², ist sie nach unten geöffnet. Bei den Nullstellen schneidet sie die x-Achse, dort ist y = 0. | Nullstellen von y = x² − 4 // x² − 4 = 0   ¦ + 4 // x² = 4   ¦ √ // x₁ = 2 // x₂ = −2
qf:4 = Der Scheitelpunkt ist der tiefste oder höchste Punkt der Parabel. In der Scheitelpunktform kannst du ihn ablesen. Das Vorzeichen in der Klammer drehst du dabei um. | y = (x − 3)² + 2 // Scheitelpunkt: S(3 | 2)
# Wachstum
wa:0 = Linear heißt: Es kommt immer gleich viel dazu. Exponentiell heißt: Es wird immer mit derselben Zahl multipliziert. | linear: 5, 8, 11, 14 (immer plus 3) // exponentiell: 5, 10, 20, 40 (immer mal 2)
wa:1 = Der Faktor sagt, womit du bei jedem Schritt multiplizierst. Wächst etwas, rechnest du die Prozente zu 100 % dazu. Wird es weniger, ziehst du sie ab. | 5 % mehr: 105 % = mal 1,05 // 5 % weniger: 95 % = mal 0,95
wa:2 = Multipliziere für jeden Schritt einmal mit dem Faktor. | 200 wächst zweimal um 10 % // 200 · 1,1 = 220 // 220 · 1,1 = 242
wa:3 = Bei der Verdopplungszeit ist nach jeder Zeitspanne doppelt so viel da. Bei der Halbwertszeit ist es nur noch die Hälfte. | 80 g, Halbwertszeit 3 Tage // nach 3 Tagen 40 g // nach 6 Tagen 20 g
wa:4 = Ist der Anfangswert gesucht, teilst du für jeden Schritt einmal durch den Faktor. Sind die Schritte gesucht, multiplizierst du, bis du am Ziel bist, und zählst mit. | Nach 2 Schritten sind es 36, Faktor 3 // 36 : 3 = 12, 12 : 3 = 4 // Von 5 auf 40 mit Faktor 2: 5, 10, 20, 40, also 3 Schritte
wa:5 = In y = a · bˣ ist a der Anfangswert und b der Faktor für jeden Schritt. Rechne immer zuerst die Potenz aus. | y = 3 · 2ˣ für x = 4 // 2⁴ = 16 // 3 · 16 = 48
# Satz des Pythagoras
py:0 = Im rechtwinkligen Dreieck liegt die längste Seite gegenüber vom rechten Winkel. Sie heißt Hypotenuse, die anderen beiden heißen Katheten. Es gilt: a² + b² = c². | a = 3 cm, b = 4 cm // c² = 9 + 16 = 25
py:1 = Ist die längste Seite gesucht, quadrierst du beide Katheten, addierst sie und ziehst die Wurzel. | a = 3 cm, b = 4 cm // 9 + 16 = 25 // √25 = 5 cm
py:2 = Ist eine kurze Seite gesucht, ziehst du ihr Nachbarquadrat vom großen Quadrat ab. Dann ziehst du die Wurzel. | c = 13 cm, a = 5 cm // 169 − 25 = 144 // √144 = 12 cm
py:3 = Quadriere alle drei Seiten. Ergeben die beiden kleinen Quadrate zusammen das große, ist das Dreieck rechtwinklig. | 6 cm, 8 cm, 10 cm // 36 + 64 = 100 // 10² = 100, also rechtwinklig
py:4 = Suche zuerst das rechtwinklige Dreieck. Wo ist der rechte Winkel, und welche Seite liegt gegenüber? Dann weißt du, ob du addierst oder subtrahierst. | Eine 5 m lange Leiter steht 3 m von der Wand weg. // Die Leiter ist die Hypotenuse: 25 − 9 = 16 // √16 = 4 m hoch
py:5 = Die Höhe teilt die Hypotenuse c in zwei Stücke, p und q. Dann gilt: h² = p · q und a² = c · p. | p = 4 cm, q = 9 cm // h² = 4 · 9 = 36 // h = 6 cm
# Ähnlichkeit
ah:0 = Beim Vergrößern und Verkleinern multiplizierst du jede Seite mit demselben Faktor k. Er ist neue Seite geteilt durch alte Seite. | alt 4 cm, neu 12 cm // k = 12 : 4 = 3 // Eine Seite mit 5 cm wird 5 · 3 = 15 cm lang.
ah:1 = Ähnliche Figuren haben dieselbe Form, nur die Größe ist anders. Alle Winkel bleiben gleich, und die Seiten haben dasselbe Verhältnis. | 6 cm zu 4 cm und 9 cm zu 6 cm // 6 : 4 = 1,5 und 9 : 6 = 1,5 // Die Rechtecke sind ähnlich.
ah:2 = Beim Strahlensatz schneiden zwei Parallelen zwei Strahlen. So entstehen ein kleines und ein großes Dreieck. Beide haben denselben Faktor. | Strecken auf dem Strahl: 4 cm und 12 cm, also Faktor 3 // kleine Parallele 5 cm // große Parallele 5 · 3 = 15 cm
ah:3 = Bei der zentrischen Streckung vom Nullpunkt aus multiplizierst du beide Koordinaten mit k. | Punkt (2 | 3), k = 4 // neuer Punkt (8 | 12)
ah:4 = Wird jede Länge mit k multipliziert, wächst die Fläche mit k · k und das Volumen mit k · k · k. | k = 3 // Fläche: 3 · 3 = 9-mal so groß // Volumen: 3 · 3 · 3 = 27-mal so groß
# Sinus, Kosinus, Tangens
tg:0 = Schau vom Winkel aus. Die Gegenkathete liegt gegenüber, die Ankathete liegt daran, die Hypotenuse gegenüber vom rechten Winkel. Sinus, Kosinus und Tangens sind Quotienten aus zwei dieser Seiten. | sin = Gegenkathete : Hypotenuse // cos = Ankathete : Hypotenuse // tan = Gegenkathete : Ankathete
tg:1 = Einige Werte solltest du kennen. Die beiden spitzen Winkel ergeben zusammen immer 90 Grad. | sin 30° = 0,5 und cos 60° = 0,5 // α = 35°, also β = 90° − 35° = 55°
tg:2 = Überlege: Welche Seite kennst du, und welche suchst du? Danach wählst du Sinus, Kosinus oder Tangens. | Hypotenuse 10 cm, α = 30°, Gegenkathete gesucht // sin 30° = 0,5 // 10 · 0,5 = 5 cm
tg:3 = Ist der Winkel gesucht, teilst du die beiden Seiten. Dann suchst du den Winkel zu diesem Ergebnis. | Gegenkathete 5 cm, Hypotenuse 10 cm // 5 : 10 = 0,5 // sin α = 0,5, also α = 30°
tg:4 = Ohne rechten Winkel hilft der Sinussatz. Teile eine Seite durch den Sinus vom Winkel gegenüber. Bei allen drei Seiten kommt dasselbe heraus. Kennst du zwei Seiten und den Winkel dazwischen, nimmst du den Kosinussatz. | Sinussatz: a : sin α = b : sin β // Kosinussatz: c² = a² + b² − 2 · a · b · cos γ
tg:6 = Die Sinuskurve und die Kosinuskurve schwanken zwischen −1 und 1. Deshalb kommt derselbe Wert bei zwei Winkeln vor. | sin 30° = 0,5 und sin 150° = 0,5 // denn 180° − 30° = 150°
# Ergänzungen Mathematik
md:0 = Mal heißt: Dieselbe Zahl kommt mehrmals dazu. Zu jeder Malaufgabe gehören drei weitere Aufgaben mit denselben Zahlen. | 4 + 4 + 4 = 3 · 4 = 12 // 12 : 3 = 4
zt:5 = Eine Woche hat sieben Tage. Nach sieben Tagen ist wieder derselbe Wochentag. Die Monate haben 30 oder 31 Tage, nur der Februar hat 28 oder 29. | Heute ist Montag. In 9 Tagen: 9 = 7 + 2 // zwei Tage nach Montag: Mittwoch
zo:5 = Geschwindigkeit ist Weg geteilt durch Zeit. Willst du den Weg wissen, rechnest du Geschwindigkeit mal Zeit. | 30 km in 2 h: 30 : 2 = 15 km/h // 15 km/h, 3 h lang: 15 · 3 = 45 km
gl:6 = Multipliziere beide Seiten mit dem Nenner. Dann ist der Bruch weg, und du rechnest weiter wie immer. | {x/4} = 3 // x = 3 · 4 = 12
wa:6 = Der Logarithmus ist die Hochzahl, die du suchst. log₂ 8 fragt: 2 hoch wie viel ist 8? | 2³ = 8, also log₂ 8 = 3
lf:0 = Bei einer Funktion gehört zu jedem x genau ein y. f(3) heißt: Setze für x die 3 ein. | f(x) = 2x + 1 // f(3) = 2 · 3 + 1 = 7
ko:6 = Ein Stumpf ist ein Körper, dem die Spitze fehlt. Rechne: ganzer Körper minus Spitze. | ganze Pyramide 80 cm³, Spitze 10 cm³ // 80 − 10 = 70 cm³
ko:7 = Die Dichte sagt, wie schwer ein Kubikzentimeter von einem Stoff ist. Das Gewicht ist Dichte mal Volumen. | Eisen: 1 cm³ wiegt 7,9 g // 10 cm³ wiegen 79 g
pr:6 = Promille heißt: von tausend. 1 % sind 10 ‰. Teile durch 1000, dann hast du 1 ‰. | 3 ‰ von 2000 € // 2000 : 1000 = 2 // 3 · 2 = 6 €
ab:0 = Jeder Punkt ist nach dem Spiegeln genauso weit von der Achse entfernt wie vorher, nur auf der anderen Seite. | Der Punkt liegt 3 Kästchen links von der Achse. // Der Bildpunkt liegt 3 Kästchen rechts davon.
ab:1 = Beim Verschieben wandern alle Ecken gleich weit in dieselbe Richtung. Die Figur dreht sich nicht. | A(2 | 1) wird 4 nach rechts und 2 nach oben verschoben. // A′(6 | 3)
ab:2 = Eine ganze Drehung sind 360 Grad, eine halbe 180 Grad und eine Vierteldrehung 90 Grad. | großer Uhrzeiger in 15 Minuten: eine Vierteldrehung, 90 Grad // in 5 Minuten: 30 Grad
ab:3 = Punktsymmetrisch ist eine Figur, wenn sie auf dem Kopf stehend genauso aussieht. Bei gleichen Teilen rechnest du 360 Grad geteilt durch ihre Anzahl. | Windrad mit 4 Flügeln: 360° : 4 = 90°
ab:4 = Figuren passen ohne Lücken zusammen, wenn ihre Winkel an jedem Punkt zusammen 360 Grad ergeben. | Sechseck: 3 · 120° = 360°, passt // Fünfeck: 3 · 108° = 324°, Lücke
ks:0 = Lege die 0 an den Anfang der Strecke und lies am Ende ab. Zwischen zwei Zahlen liegen zehn Millimeter. | 4 cm und 7 mm = 47 mm = 4,7 cm
ks:1 = Die Null vom Geodreieck liegt auf dem Scheitel, die lange Kante auf einem Schenkel. Ein spitzer Winkel hat weniger als 90 Grad, ein stumpfer mehr. | Am Geodreieck steht 50 und 130. // Der Winkel ist spitz, also 50 Grad.
ks:2 = Stelle den Zirkel auf den Radius ein. Der Radius ist halb so lang wie der Durchmesser. | d = 8 cm, also r = 4 cm // Zirkel 4 cm weit öffnen
ks:3 = Mit drei passenden Angaben kannst du ein Dreieck genau zeichnen: SSS, SWS, WSW oder SsW. S heißt Seite, W heißt Winkel. | SWS: zwei Seiten und der Winkel dazwischen
ks:4 = Liegt C auf dem Halbkreis über AB, dann ist der Winkel bei C immer 90 Grad. | α = 35° // β = 90° − 35° = 55°
ks:5 = Die Vorderseite zeichnest du in echter Größe. Kanten nach hinten zeichnest du halb so lang und im Winkel von 45 Grad. Verdeckte Kanten sind gestrichelt. | Kiste 6 cm tief // im Schrägbild: 6 : 2 = 3 cm
zs:0 = Schau nur auf die letzte Ziffer. Bei 0, 2, 4, 6 und 8 ist die Zahl gerade, bei 1, 3, 5, 7 und 9 ungerade. | 358 endet auf 8, also gerade // 471 endet auf 1, also ungerade
zs:1 = Die Römer schrieben Zahlen mit Buchstaben: I ist 1, V ist 5, X ist 10, L ist 50, C ist 100, D ist 500 und M ist 1000. Steht das kleinere Zeichen davor, ziehst du es ab. | XIV = 10 + 4 = 14 // XL = 50 − 10 = 40
zs:2 = Im Dualsystem gibt es nur 0 und 1. Die Stellen sind von rechts nach links 1, 2, 4, 8 und 16 wert. Addiere alle Stellen mit einer 1. | 1011 = 8 + 2 + 1 = 11
zs:3 = Manche Brüche ergeben eine Dezimalzahl, die nie aufhört. Wiederholt sich etwas, heißt sie periodisch. | {1/3} = 1 : 3 = 0,333 … // 0,777 … = {7/9}
zs:4 = Rationale Zahlen kannst du als Bruch schreiben. Irrationale Zahlen nicht: Ihre Dezimalzahl hört nie auf und wiederholt sich nie. | √9 = 3, rational // √2 = 1,41421…, irrational
zs:5 = In einem magischen Quadrat hat jede Reihe, jede Spalte und jede Diagonale dieselbe Summe. | 2 + 7 + 6 = 15 // 9 + ? + 1 = 15, also fehlt die 5
bd:0 = Stelle eine klare Frage mit festen Antworten. Frage Leute aus allen Gruppen. Teile am Ende durch die Zahl aller Befragten. | 12 von 50 sagen Ja. // 1 von 50 sind 2 %, also sind es 24 %.
bd:1 = Säulen sind gut zum Vergleichen, Linien für einen Verlauf, Kreise für Anteile vom Ganzen. Im Kreis ist 1 % immer 3,6 Grad. | 30 Kinder, 1 Kästchen für 5 Kinder: 30 : 5 = 6 Kästchen // 25 % im Kreis: 90 Grad
bd:2 = Ein Boxplot zeigt fünf Werte: Minimum, unteres Quartil, Median, oberes Quartil und Maximum. In der Box liegt die Hälfte aller Werte. | Box von 6 bis 14: Quartilsabstand 14 − 6 = 8 // von 2 bis 19: Spannweite 19 − 2 = 17
bd:3 = Eine Vierfeldertafel zeigt zwei Merkmale gleichzeitig. In jeder Zeile und Spalte ergeben die ersten beiden Zahlen die Summe. | Zeile: 12 + ? = 17 // 17 − 12 = 5
bd:4 = Jede Zelle hat einen Namen aus Buchstabe und Zahl. Eine Formel beginnt immer mit einem Gleichheitszeichen. | =A2*B2 multipliziert die Zellen A2 und B2. // =SUMME(B1:B3) addiert B1, B2 und B3.
sw:0 = Die Zahlen von 11 bis 19 bestehen aus einem Zehner und einigen Einern. Je weiter rechts eine Zahl am Zahlenstrahl steht, desto größer ist sie. | 14 = 10 + 4 // 13 < 17
sw:6 = Suche die Regel: Was passiert von einer Zahl zur nächsten? Diese Regel gilt für die ganze Folge. | 3, 7, 11, 15: immer + 4 // nächste Zahl: 15 + 4 = 19
rr:5 = Mit der Umkehraufgabe prüfst du dein Ergebnis selbst. Plus prüfst du mit Minus, Mal prüfst du mit Geteilt. | 34 + 25 = 59 // Probe: 59 − 25 = 34, stimmt
dv:2 = Im Dreieck gibt es vier besondere Linien. Am Kreis ist die Tangente wichtig: Sie berührt ihn nur in einem Punkt. | Seite 8 cm: Die Mittelsenkrechte teilt sie in 4 cm und 4 cm. // Winkel 60°: Die Winkelhalbierende teilt ihn in 30° und 30°.
sg:0 = Stelle dir die Geschichte vor. Kommt etwas dazu, geht etwas weg, gibt es gleiche Gruppen oder wird verteilt? | 24 sitzen im Bus, 6 steigen aus // 24 − 6 = 18
sg:1 = Lies zuerst die Frage. Suche dann nur die Zahlen, die du dafür brauchst. | Ein Buch hat 120 Seiten und kostet 9 €. Du liest 20 Seiten am Tag. // 120 : 20 = 6 Tage, die 9 € brauchst du nicht
sg:2 = Bleibt beim Teilen etwas übrig, schau auf die Frage. Braucht der Rest auch einen Platz, nimmst du eins mehr. | 14 : 4 = 3 Rest 2 // Zelte für 14 Personen: 4
sg:3 = Rechne zuerst aus, wie viel es für eine Person ist. Danach multiplizierst du. | 400 g für 4 Personen // 1 Person: 100 g // 6 Personen: 600 g
sg:4 = Überlege, welcher Teil in einer Stunde fertig wird. Addiere die Teile von beiden. | 3 Stunden allein: {1/3} pro Stunde // 6 Stunden allein: {1/6} pro Stunde // {1/3} + {1/6} = {1/2}, also 2 Stunden
sg:5 = Bei einer Fermi-Aufgabe gibt es keine genauen Zahlen. Du schätzt sinnvoll und rechnest in kleinen Schritten. | 3 km Stau, 6 m pro Auto // 3000 : 6 = 500 Autos
sg:6 = Mache dir eine kleine Skizze oder fange am Ende an. Dann wird ein schwieriges Rätsel einfach. | Zaun 10 m lang, alle 2 m ein Pfahl // 5 Abstände, aber 6 Pfähle
te:6 = Ein Bruchterm ist ein Bruch, in dem unten ein x steht. Du rechnest damit wie mit normalen Brüchen. | {6x/9x} = {2/3} // {2/x} + {3/x} = {5/x}
tg:5 = Im Einheitskreis ist der Radius 1. Zu jedem Winkel gehört ein Punkt: Sein x-Wert ist der Kosinus, sein y-Wert ist der Sinus. | 30°: P (0,87 | 0,5) // cos 30° = 0,87 und sin 30° = 0,5
ha:0 = Im ersten Teil der Prüfung gibt es keinen Taschenrechner. Brüche, Kommazahlen und negative Zahlen musst du sicher können. | {1/2} + {1/3} = {3/6} + {2/6} = {5/6} // 0,4 · 6 = 2,4 // 5 − (−3) = 8
ha:1 = Fasse zuerst zusammen, was zusammengehört. Mache dann auf beiden Seiten dasselbe, bis x allein steht. | 5x + 3 = 2x + 15 // 3x = 12 // x = 4
ha:2 = Bei Prozenten und beim Dreisatz rechnest du zuerst auf 1 Prozent oder auf 1 Stück zurück. | 15 % von 80 €: 80 : 100 = 0,80 // 0,80 · 15 = 12 €
ha:3 = Achte immer auf die Einheit. Beim Durchschnitt zählst du alles zusammen und teilst durch die Anzahl. | 2 km 300 m = 2300 m // (4 + 6 + 8) : 3 = 6
ha:4 = Zerlege schwierige Figuren in Teile, die du kennst. Für den Kreis brauchst du den Radius und π. | Dreieck: 6 · 4 : 2 = 12 cm² // Kreis mit r = 5 cm: 3,14 · 25 = 78,5 cm²
ha:5 = Das Volumen ist Grundfläche mal Höhe. Die Oberfläche sind alle Außenflächen zusammen. | Quader 5 cm, 4 cm, 3 cm // V = 5 · 4 · 3 = 60 cm³
ha:6 = Im rechtwinkligen Dreieck gilt a² + b² = c². Die Hypotenuse c liegt gegenüber vom rechten Winkel. | a = 3, b = 4: 9 + 16 = 25 // c = 5
ha:7 = Die Wahrscheinlichkeit ist: passende Ergebnisse geteilt durch alle möglichen. | 3 von 12 Kugeln sind rot // {3/12} = {1/4} = 25 %
ra:0 = Im ersten Teil der Prüfung gibt es keinen Taschenrechner. Brüche, Potenzen und Wurzeln musst du sicher können. | {2/3} + {1/4} = {8/12} + {3/12} = {11/12} // √81 = 9
ra:1 = Frage dich zuerst, was 100 % sind. Nach einem Rabatt ist der neue Preis weniger als 100 %. | 60 € sind 80 % // 1 %: 0,75 € // 100 %: 75 €
ra:2 = Bei zwei Unbekannten brauchst du zwei Gleichungen. Mache daraus eine Gleichung mit nur einer Unbekannten. | x + y = 10 und x − y = 4 // addiert: 2x = 14 // x = 7, y = 3
ra:3 = Bringe alles auf eine Seite, sodass x² + px + q = 0 dasteht. Dann setzt du p und q in die Formel ein. | x² − 6x + 5 = 0 // x = 3 ± √(9 − 5) // x = 5 oder x = 1
ra:4 = Bei y = mx + b ist m die Steigung und b der Schnittpunkt mit der y-Achse. | (1 | 5) und (3 | 9) // m = (9 − 5) : (3 − 1) = 2 // b = 5 − 2 · 1 = 3
ra:5 = Sind zwei Seiten bekannt, nimm Pythagoras. Sind eine Seite und ein Winkel bekannt, nimm Sinus, Kosinus oder Tangens. | sin α = Gegenkathete : Hypotenuse // cos α = Ankathete : Hypotenuse // tan α = Gegenkathete : Ankathete
ra:6 = Prüfe zuerst, ob der Körper spitz ist. Spitze Körper haben nur ein Drittel vom Volumen. | Pyramide: G = 36 cm², h = 10 cm // V = 36 · 10 : 3 = 120 cm³
ra:7 = Der Median ist der Wert in der Mitte, wenn du alles der Größe nach ordnest. Im Baumdiagramm multiplizierst du entlang eines Pfades. | 2, 3, 7, 8, 30 // Median 7, Mittelwert 10
ra:8 = Beim exponentiellen Wachstum wird in jedem Schritt mit demselben Faktor multipliziert. | + 20 % heißt · 1,2 // − 20 % heißt · 0,8
ks:6 = Beim Konstruieren zeichnest du genau. Du beginnst mit einer Seite, findest die fehlende Ecke und misst am Ende nach. | c zeichnen // C finden // verbinden und nachmessen
ha:8 = Beim Konstruieren zeichnest du genau. Du beginnst mit einer Seite, findest die fehlende Ecke und misst am Ende nach. | c zeichnen // C finden // verbinden und nachmessen
ra:9 = Beim Konstruieren zeichnest du genau. Du beginnst mit einer Seite, findest die fehlende Ecke und misst am Ende nach. | c zeichnen // C finden // verbinden und nachmessen
# Ende Ergänzungen
# Groß- und Kleinschreibung
gk:0 = Nomen schreibst du groß. Mach die Probe: Passt „der“, „die“ oder „das“ davor, ist es ein Nomen. Auch Gefühle und Ideen sind Nomen. | der Tisch, die Freude, das Glück
gk:1 = Verben sagen, was man tut. Adjektive sagen, wie etwas ist. Beide schreibst du klein. Wörter auf -heit, -keit, -ung und -schaft sind immer Nomen. | Der <b>schnelle</b> Hund <b>rennt</b>. // die Freiheit, die Übung
gk:2 = Auch Verben und Adjektive können zu Nomen werden. Dann schreibst du sie groß. Achte auf Wörter wie das, beim, zum, etwas und nichts. | Ich <b>lese</b> gern. Aber: Beim <b>Lesen</b> höre ich Musik. // etwas <b>Neues</b>
gk:3 = Die höfliche Anrede schreibst du groß: Sie, Ihnen, Ihr. Tageszeiten schreibst du nach „heute“ oder „am“ groß, mit s am Ende klein. | Können Sie mir helfen? // heute Abend, am Montag, aber: abends, montags
gk:4 = Gehört ein Adjektiv fest zu einem Namen, schreibst du es groß. Ortswörter auf -er sind groß, auf -isch klein. | das Rote Meer // der Lauterbacher Strolch, aber: die hessische Küche
gk:5 = Bei manchen Wörtern kommt es auf den Satz an. Schau, ob das Wort hier wirklich ein Nomen ist. | Ich habe <b>Angst</b>. Aber: Mir ist <b>angst</b>. // am <b>besten</b> (Wie?), aber: das <b>Beste</b>
# Inhaltsangabe
ia:0 = Eine Inhaltsangabe sagt kurz und sachlich, worum es in einem Text geht. Sie hat drei Teile: Einleitung, Hauptteil und Schluss. | ~<b>Einleitung:</b> Titel, Autor, Textsorte, Thema // <b>Hauptteil:</b> das Wichtigste der Reihe nach // <b>Schluss:</b> wie es ausgeht
ia:1 = Die Einleitung nennt Textsorte, Titel, Autor und Thema in einem einzigen Satz. | In der Kurzgeschichte „Die Wette“ von Malte Ohlenberg geht es darum, wie Zeit ohne Handy zwei Brüder verbindet.
ia:2 = In den Hauptteil kommt nur, was die Handlung weiterbringt. Lass einen Satz weg. Versteht man die Geschichte trotzdem, brauchst du ihn nicht. | <b>Wichtig:</b> Tim findet seinen gestürzten Nachbarn. // <b>Unwichtig:</b> Die Nacht ist kalt.
ia:3 = Schreibe im Präsens und bleibe sachlich. Deine Meinung und wörtliche Rede gehören nicht hinein. | <b>Geschichte:</b> Lina fand ein altes Rad. // <b>Inhaltsangabe:</b> Lina findet ein altes Rad.
ia:4 = Schreibe nicht ab. Sage dasselbe mit deinen eigenen Worten und fasse mehrere Sätze zu einem zusammen. | <b>Text:</b> Emma suchte unter dem Bett, im Schrank und hinter der Tür. // <b>Eigene Worte:</b> Emma sucht überall im Zimmer.
ia:5 = Der Schluss sagt, wie es ausgeht oder was die Geschichte zeigt. Danach liest du alles noch einmal und verbesserst es. | Am Ende erkennt man, dass ein Trick genügt, wenn er funktioniert.
# Lesestrategien
st:0 = Überlege schon vor dem Lesen, worum es geht. Dann verstehst du den Text leichter. | „Die Nacht im Kaufhaus“ // Vielleicht wird jemand eingesperrt.
st:1 = Lies den Satz davor und den Satz danach. Oft steckt dort die Erklärung. | Der Eintritt ist <b>gratis</b>. Niemand muss etwas bezahlen. // gratis = kostenlos
st:2 = Stelle dem Text W-Fragen: Wer? Was? Wann? Wo? Warum? Die Antworten sind das Wichtigste. | <b>Wo?</b> in Lauterbach // <b>Was?</b> Eine Scheune brannte.
st:3 = Lass weg, was man nicht braucht. Sage den Rest in einem eigenen Satz. | Lina backt mit Salz statt Zucker.
# Zeitformen
zf:0 = Das Präsens ist die Gegenwart. Du benutzt es für das, was jetzt passiert oder immer so ist. Die Endung richtet sich nach der Person. | ich spiele, du spielst, sie spielt // Die Erde ist rund.
zf:1 = Im Präteritum schreibst du Geschichten und Berichte. Regelmäßige Verben bekommen -te, unregelmäßige ändern ihren Vokal. | spielen: ich spielte // gehen: ich ging
zf:2 = Mit dem Perfekt erzählst du mündlich, was passiert ist. Du bildest es mit haben oder sein und dem Partizip. | Ich <b>habe</b> ein Buch <b>gelesen</b>. // Ich <b>bin</b> nach Hause <b>gelaufen</b>.
zf:3 = Das Plusquamperfekt sagt, dass etwas noch früher passiert ist. Du bildest es mit hatte oder war und dem Partizip. | Nachdem er <b>gegessen hatte</b>, ging er ins Kino. // Zuerst das Essen, danach das Kino.
zf:4 = Das Futur ist die Zukunft. Du bildest es mit werden und der Grundform. Steht keine Grundform dabei, ist es kein Futur. | Tom <b>wird</b> ein Buch <b>lesen</b>. // Kein Futur: Tom wird müde.
zf:5 = Schau auf das Hilfsverb. Hat oder ist: Perfekt. Hatte oder war: Plusquamperfekt. Wird: Futur. Steht nur ein Verb da, ist es Präsens oder Präteritum. | Sie hat gewonnen: Perfekt // Sie hatte gewonnen: Plusquamperfekt // Sie gewann: Präteritum
# Rechtschreibung
rs:0 = Hörst du einen kurzen Vokal, wird der Konsonant danach verdoppelt. Statt kk schreibst du ck, statt zz schreibst du tz. | kurz: der Himmel, die Jacke, die Katze // lang: die Hose, der Hut
rs:1 = Ein lang gesprochenes i schreibst du meistens ie. Vor l, m, n und r steht nach langem Vokal oft ein h. Diese Wörter musst du dir merken. | das Spiel, der Brief, aber: der Tiger // die Zahl, das Jahr, aber: der Name
rs:2 = Nach kurzem Vokal schreibst du ss. Nach langem Vokal und nach au, ei und eu schreibst du ß, wenn es scharf klingt. Klingt es weich, schreibst du s. | der Fluss, der Fuß, die Hose
rs:3 = Suche ein verwandtes Wort mit a oder au. Findest du eins, schreibst du ä oder äu. Findest du keins, schreibst du e oder eu. | die Hände kommt von Hand // die Bäume kommt von Baum // aber: das Geld, heute
rs:4 = Am Ende eines Wortes klingen b und p, d und t, g und k gleich. Verlängere das Wort, dann hörst du den richtigen Buchstaben. | der Hund: die Hunde, also d // der Berg: die Berge, also g
rs:5 = Die Vorsilben ver- und vor- schreibst du mit v. Hat ein Wort mit „Ende“ zu tun, schreibst du end-, sonst ent-. | verkaufen, vorlesen // das Endspiel, aber: entdecken

# Satzende
sz:0 = Eine Aussage endet mit einem Punkt, eine Frage mit einem Fragezeichen, ein Ausruf mit einem Ausrufezeichen. | Der Bus kommt. // Kommst du mit? // Hör auf!
sz:1 = Entscheidend ist der Anfang des ganzen Satzes. „Ich frage mich, wann er kommt“ ist eine Aussage. | Ich frage mich, wann er kommt. // Weißt du, wann er kommt?

# Wörtliche Rede
wr:0 = Wörtliche Rede ist genau das, was jemand sagt. Der Begleitsatz nennt, wer spricht. | Tom sagt: „Ich komme später.“
wr:1 = Steht der Begleitsatz vorn, folgt ein Doppelpunkt. Das Satzzeichen steht noch vor den Anführungszeichen. | Mia fragt: „Hast du Zeit?“
wr:2 = Steht der Begleitsatz hinten, trennst du ihn mit einem Komma ab. Der Punkt der Rede fällt weg. | „Ich komme“, sagt Tom. // „Kommst du?“, fragt Mia.
wr:3 = Der Begleitsatz steht zwischen zwei Kommas. Beide Teile der Rede bekommen Anführungszeichen. | „Morgen“, sagt Tom, „fahren wir nach Fulda.“

# Komma bei Aufzählungen und Anreden
ka:0 = Zwischen den Teilen einer Aufzählung steht ein Komma. Vor „und“ und „oder“ steht keins. | Ich kaufe Brot, Käse und Milch.
ka:1 = Sprichst du jemanden an, trennst du die Anrede mit einem Komma ab. Das gilt auch nach „ja“, „nein“ und „oh“. | Mia, kommst du mit? // Ja, ich komme gleich.
ka:2 = Frage dich: Werden Dinge aufgezählt? Wird jemand angesprochen? Oder steht vorn ein Ausruf? | Kommst du mit, Mia? // Oh, das tut weh!

# Komma bei Nebensätzen
kn:0 = Ein Nebensatz beginnt oft mit einem Bindewort. Sein Verb steht am Ende. | weil es regnet // ob du kommst
kn:1 = Zwischen Haupt- und Nebensatz steht immer ein Komma. | Ich bleibe zu Hause, weil es regnet.
kn:2 = Steht der Nebensatz vorn, kommt das Komma nach seinem Verb. | Wenn es regnet, bleibe ich zu Hause.
kn:3 = Vor aber, sondern, denn und doch steht ein Komma. | Er ist klein, aber stark. // Ich komme nicht heute, sondern morgen.

# Komma bei Einschüben
kj:0 = Ein Relativsatz erklärt ein Nomen. Er beginnt oft mit der, die oder das und wird immer abgetrennt. | Das ist der Hund, der bellt. // Der Hund, der bellt, gehört Tom.
kj:1 = Eine Erklärung nach einem Namen oder Nomen steht zwischen zwei Kommas. | Herr Weber, unser Nachbar, ist krank.
kj:2 = Beginnt ein Teil mit um, ohne oder statt und folgt „zu“, steht ein Komma. | Er rennt, um den Bus zu bekommen.
kj:3 = Endet der Teil mit einem Verb? Ist es nur eine Erklärung? Oder steht dort „zu“? | Das ist Emre, unser Torwart. // Er rennt, um zu gewinnen.

# das oder dass
dd:0 = Setze „dieses“ oder „welches“ ein. Passt eins davon, schreibst du „das“. Passt keins, schreibst du „dass“. | Ich suche das Buch: dieses Buch // Ich glaube, dass es regnet: keins passt
dd:1 = „Dass“ steht oft nach glauben, hoffen, sagen und wissen. Trotzdem machst du immer die Probe. | Ich hoffe, dass du kommst. // Das Rad, das dort steht, gehört mir.
dd:2 = Auch am Satzanfang hilft die Probe mit „dieses“. | Das Essen ist fertig. // Dass du da bist, freut mich.
dd:3 = „Das“ ist ein Artikel oder ein Pronomen. „Dass“ ist immer ein Bindewort. | das Buch: Artikel // dass es regnet: Bindewort

# Fremdwörter
fw:0 = Ein Fremdwort kommt aus einer anderen Sprache. Oft kennst du ein verwandtes Wort. | kontrollieren: prüfen // maximal: höchstens
fw:1 = Wörter mit ph, th, rh und y kommen meistens aus dem Griechischen. Du musst sie dir merken. | Theater // Physik // Rhythmus
fw:2 = Kennst du die Endung, kannst du viele Fremdwörter richtig schreiben. | reparieren // Information // Maschine // aktiv
fw:3 = Englische Wörter behalten ihre Schreibung. Nomen schreibst du groß. | das Team // der Computer // joggen

# Getrennt oder zusammen
gg:0 = Aus zwei Wörtern wird ein neues Nomen. Du schreibst es ohne Lücke. | der Bus + der Fahrer: der Busfahrer
gg:1 = Wörter wie auf, an, mit und los gehören zum Verb. In der Grundform schreibst du sie zusammen. | Ich muss aufstehen. // Ich stehe auf.
gg:2 = Zwei Verben schreibst du getrennt, auch Nomen und Verb. Mit „sein“ schreibst du immer getrennt. | spazieren gehen // Rad fahren // da sein
gg:3 = „Gar nicht“ schreibst du immer getrennt, Wörter mit irgend- immer zusammen. | gar nicht // irgendetwas // auf einmal // dreimal
gg:4 = Nach einzelnen Buchstaben, Abkürzungen und Ziffern steht ein Bindestrich. | E-Mail // USB-Kabel // 16-jährig

# Silbentrennung und Wörterbuch
sn:0 = Sprich das Wort in Silben. Der letzte Konsonant kommt in die neue Zeile. | Gar-ten // Som-mer // Blu-me
sn:1 = ck, ch und sch bleiben zusammen. Ein st wird getrennt. Ein Buchstabe steht nie allein. | Zu-cker // Fens-ter // Ofen: gar nicht
sn:2 = Ist der erste Buchstabe gleich, zählt der zweite. Ist auch der gleich, zählt der dritte. | Hand, Haus, Hund
sn:3 = Verben stehen in der Grundform, Nomen in der Einzahl, Adjektive ohne Steigerung. | ging: gehen // Häuser: Haus // am schönsten: schön

# Wortarten im Überblick
wo:0 = Nomen haben einen Artikel. Verben sagen, was jemand tut. Adjektive sagen, wie etwas ist. | Der alte Hund schläft. // Hund: Nomen, schläft: Verb, alte: Adjektiv
wo:1 = Artikel stehen vor einem Nomen. Pronomen ersetzen ein Nomen oder zeigen, wem etwas gehört. Präpositionen zeigen zum Beispiel, wo etwas ist. | der, eine: Artikel // er, mein: Pronomen // auf, mit: Präposition
wo:2 = Konjunktionen verbinden Wörter oder Sätze. Adverbien sagen, wann, wo oder wie etwas geschieht. | und, weil, aber: Konjunktion // heute, dort, gern: Adverb
wo:3 = Gehe den Satz Wort für Wort durch. Mache bei jedem Wort die passende Probe. | Der alte Hund schläft heute. Gesucht ist das Verb: schläft
wo:4 = Nomen, Verben, Adjektive, Artikel und Pronomen haben verschiedene Formen. Präpositionen, Konjunktionen und Adverbien bleiben immer gleich. | Hund, Hunde, Hundes: verschiedene Formen // auf: immer gleich

# Nomen und Artikel
no:0 = Jedes Nomen hat einen festen Artikel: der, die oder das. Lerne ihn immer gleich mit. | der Löffel, die Gabel, das Messer
no:1 = „Der“ und „das“ werden zu „ein“, „die“ wird zu „eine“. Auf die Frage „Wen oder was?“ wird aus „der“ das Wort „einen“. | Da ist ein Hund. // Ich sehe einen Hund.
no:2 = Setze „viele“ vor das Nomen. Oft kommt eine Endung oder ein Umlaut dazu, manchmal bleibt das Wort gleich. | ein Baum, viele Bäume // ein Auto, viele Autos // ein Fenster, viele Fenster
no:3 = -ung, -heit, -keit, -schaft, -ei und -ion: die. -chen und -lein: das. -ling: der. | die Zeitung, das Mädchen, der Lehrling

# Die vier Fälle
vf:0 = Jeder Fall hat eine eigene Frage: Wer oder was? Wessen? Wem? Wen oder was? | Ich helfe dem Mann. Wem helfe ich? Dem Mann.
vf:1 = Wer oder was: Nominativ. Wessen: Genitiv. Wem: Dativ. Wen oder was: Akkusativ. | Ich sehe den Hund. Wen oder was? Akkusativ
vf:2 = Stelle zuerst die Frage. Bei „Wem?“ steht dem oder der. Bei „Wen oder was?“ steht den, die oder das. | Ich helfe dem Mann. Wem? // Ich sehe den Mann. Wen?
vf:3 = Frage „Wessen?“. Bei „der“ und „das“ steht „des“ und am Nomen ein s oder es. Bei „die“ steht „der“. Namen bekommen nur ein s. | der Film: das Ende des Films // die Tür: die Farbe der Tür // Toms Jacke

# Pronomen
pj:0 = Ein Personalpronomen ersetzt ein Nomen. Der wird zu er, die zu sie, das zu es. | Tom ist müde. Er schläft. // Die Lampe ist neu. Sie leuchtet hell.
pj:1 = Frage „Wem?“: mir, dir, ihm, ihr. Frage „Wen?“: mich, dich, ihn, sie. | Ich helfe ihm. Wem? // Ich sehe ihn. Wen?
pj:2 = Possessivpronomen zeigen, wem etwas gehört. Bei „er“ und „es“ steht sein, bei „sie“ steht ihr. | Tom und sein Rad // Mia und ihr Rad
pj:3 = Ein Relativpronomen passt zum Nomen vor dem Komma. „Dieser“ zeigt auf etwas Bestimmtes. | der Junge, der gut singt // Dieser Hund hier ist lieb.
pj:4 = Person: Personalpronomen. Besitz: Possessivpronomen. Zeigen: Demonstrativpronomen. Nach dem Komma im Nebensatz: Relativpronomen. | ich: Personalpronomen // mein: Possessivpronomen // dieser: Demonstrativpronomen

# Adjektive
ad:0 = In der ersten Steigerung kommt -er dazu. In der höchsten Stufe steht „am“ und die Endung -sten oder -esten. | schnell, schneller, am schnellsten
ad:1 = Aus a, o und u wird oft ä, ö und ü. Einige Wörter ändern sich ganz. | alt, älter, am ältesten // gut, besser, am besten
ad:2 = Bei einem Unterschied steht „als“. Ist etwas gleich, steht „wie“. | Tom ist größer als Ben. // Mia ist so groß wie Lena.
ad:3 = Die Endung richtet sich nach dem Nomen und nach dem Artikel davor. | ein kleiner Hund, der kleine Hund, mit dem kleinen Hund

# Präpositionen
pd:0 = Präpositionen zeigen Ort, Zeit oder Art. Stelle dir die Situation genau vor. | auf dem Tisch // um acht Uhr // mit dem Messer
pd:1 = Wohin? Dann steht der Akkusativ: auf den Tisch. Wo? Dann steht der Dativ: auf dem Tisch. | Ich lege das Buch auf den Tisch. Wohin? // Das Buch liegt auf dem Tisch. Wo?
pd:2 = Nach mit, nach, bei, seit, von, zu und aus steht der Dativ. Nach für, durch, gegen, ohne und um steht der Akkusativ. | mit dem Bus: Dativ // für den Vater: Akkusativ
pd:3 = Zu vielen Verben gehört eine feste Präposition. Lerne beide zusammen. | warten auf, denken an, träumen von

# Konjunktionen und Adverbien
kv:0 = Konjunktionen verbinden Wörter und Sätze. Überlege, wie die beiden Teile zusammenhängen. | Grund: weil, denn // Gegensatz: aber, obwohl // Bedingung: wenn, falls
kv:1 = Adverbien sagen genauer, wann, wo, wie oder warum etwas geschieht. Achte auf den Rest des Satzes. | Ich bin krank. Deshalb bleibe ich im Bett.
kv:2 = Frage nach dem Adverb: Wo? Wann? Wie? Warum? | draußen: Wo? Ort // oft: Wie oft? Zeit // deshalb: Warum? Grund
kv:3 = Schaue, wo das Verb steht. Nach „weil“ und „obwohl“ steht es am Ende. Nach „denn“ und „aber“ folgt ein Hauptsatz. Nach „deshalb“ und „trotzdem“ kommt gleich das Verb. | weil es kalt ist // denn es ist kalt // deshalb ziehe ich eine Jacke an

# Satzarten
se:0 = Ein Aussagesatz teilt etwas mit. Ein Fragesatz fragt etwas. Ein Aufforderungssatz sagt, was jemand tun soll. | Mia kommt. // Kommt Mia? // Komm her!
se:1 = Kannst du mit Ja oder Nein antworten, ist es eine Entscheidungsfrage. Beginnt die Frage mit einem W-Wort, ist es eine Ergänzungsfrage. | Kommst du? Ja. // Wann kommst du? Um acht.
se:2 = In Aussagesätzen steht das Verb an zweiter Stelle. In Entscheidungsfragen und Aufforderungen steht es an erster Stelle. | Im Garten spielen die Kinder. Zweite Stelle // Kommst du? Erste Stelle
se:3 = Für eine Frage stellst du das Verb an den Anfang. Bei einer Aufforderung steht die Befehlsform vorn, „du“ und „ihr“ fallen weg. | Tom kommt heute. Kommt Tom heute? // Du hilfst mir. Hilf mir!

# Subjekt und Prädikat
sj:0 = Stelle den Satz um. Wörter, die dabei zusammenbleiben, sind ein Satzglied. | Mia liest im Garten. // Im Garten liest Mia. Drei Satzglieder
sj:1 = Frage mit dem Verb: Wer oder was? Die Antwort ist das Subjekt. Es steht nicht immer am Anfang. | Im Garten bellt der Hund. Wer oder was bellt? Der Hund
sj:2 = Das Prädikat sagt, was das Subjekt tut. Es ist immer ein Verb. | Der Hund bellt laut. Prädikat: bellt
sj:3 = Manche Prädikate haben zwei Teile. Der zweite Teil steht meistens ganz am Ende. | Mia ruft ihre Oma an. Prädikat: ruft … an // Ich habe ihn gesehen. Prädikat: habe … gesehen
sj:4 = Stelle ein anderes Satzglied an den Anfang. Das Verb bleibt an der zweiten Stelle, danach kommt das Subjekt. | Mia spielt heute im Garten. // Heute spielt Mia im Garten.

# Objekte
ob:0 = Nimm Subjekt und Verb und frage: Wem? Oder: Wen oder was? | Mia hilft ihrem Opa. Wem hilft Mia? // Mia kauft ein Buch. Was kauft Mia?
ob:1 = Wem? Die Antwort ist das Dativobjekt. Wen oder was? Die Antwort ist das Akkusativobjekt. | Mia schenkt ihrem Bruder ein Buch. // ihrem Bruder: Wem? Dativobjekt // ein Buch: Was? Akkusativobjekt
ob:2 = Stelle die passende Frage und suche im Satz die Antwort. | Tom dankt seinem Freund. Wem? Seinem Freund: Dativobjekt
ob:3 = Gehört zum Verb eine Präposition, steckt sie auch in der Frage: Worauf? Woran? Bei Personen: Auf wen? An wen? | Mia wartet auf den Bus. Worauf wartet Mia? // Mia wartet auf Tom. Auf wen wartet Mia?

# Adverbiale Bestimmungen
av:0 = Adverbiale Bestimmungen nennen die näheren Umstände. Frage: Wann? Wo? Wie? Warum? | am Abend: Wann? // im Garten: Wo? // mit dem Bus: Womit? // wegen des Regens: Warum?
av:1 = Wann? Zeit. Wo? Ort. Wie? Art und Weise. Warum? Grund. | um acht Uhr: Zeit // zur Schule: Ort // leise: Art und Weise // wegen des Regens: Grund
av:2 = Stelle die passende Frage und suche im Satz die Antwort. | Der Bus fährt um acht Uhr zur Schule. Zeit: um acht Uhr
av:3 = Achte auf die Frage. Wem, wen, was und worauf: Objekt. Wann, wo, wie und warum: adverbiale Bestimmung. | Mia wartet auf den Bus. Worauf? Objekt // Mia wartet auf dem Bahnsteig. Wo? Bestimmung

# Attribute
aj:0 = Ein Attribut beschreibt ein Nomen genauer. Es steht direkt davor oder dahinter. | der alte Baum: Was für ein Baum? // das Dach des Hauses: Welches Dach?
aj:1 = Ein Attribut kann ein Adjektiv sein, im Genitiv stehen, mit einer Präposition beginnen oder ein Relativsatz sein. | die rote Mütze: Adjektiv // das Dach des Hauses: Genitiv // der Mann mit dem Hut: mit Präposition
aj:2 = Stelle den Satz um. Ein Attribut wandert nur zusammen mit seinem Nomen. Ein Satzglied kann allein vor dem Verb stehen. | Der Mann mit dem Hut winkt. Attribut // Mit dem Bus fährt Tom zur Schule. Satzglied
aj:3 = Mache aus dem zweiten Satz ein Attribut. Achte auf die Endung und auf die richtige Stelle. | Der Hund bellt. Er ist klein. // Der kleine Hund bellt.

# Haupt- und Nebensatz
hs:0 = Ein Hauptsatz kann allein stehen. Ein Nebensatz beginnt mit einem Bindewort, und sein Verb steht am Ende. | es regnet: Hauptsatz // weil es regnet: Nebensatz
hs:1 = Nach weil, dass, wenn, ob, obwohl und als steht das Verb ganz am Ende des Nebensatzes. | Ich bleibe im Bett, weil ich krank bin.
hs:2 = Steht der Nebensatz vorn, treffen sich am Komma zwei Verben. Das Verb des Hauptsatzes kommt direkt nach dem Komma. | Weil ich krank bin, bleibe ich im Bett.
hs:3 = Zwei Hauptsätze bilden eine Satzreihe. Ein Hauptsatz und ein Nebensatz bilden ein Satzgefüge. | Es regnet und ich lese. Satzreihe // Ich lese, weil es regnet. Satzgefüge

# Aktiv und Passiv
ap:0 = Im Aktiv tut das Subjekt selbst etwas. Im Passiv wird mit dem Subjekt etwas gemacht. | Mia füttert den Hund: Aktiv // Der Hund wird gefüttert: Passiv
ap:1 = Das Passiv besteht aus „werden“ und dem Partizip. Bei einer Sache steht „wird“, bei mehreren „werden“. | Das Brot wird geschnitten. // Die Blumen werden gegossen.
ap:2 = In der Vergangenheit steht „wurde“ oder „wurden“. Das Partizip bleibt gleich. | Das Haus wurde gebaut. // Die Türen wurden geschlossen.
ap:3 = Was im Aktiv „Wen oder was?“ war, steht im Passiv vorn. Wer es tut, steht mit „von“ dabei. | Der Koch schneidet das Brot. // Das Brot wird vom Koch geschnitten.
ap:4 = „Wird“ mit Partizip ist Passiv. „Wird“ mit der Grundform ist Futur. | Das Rad wird repariert: Passiv // Tom wird kommen: Futur

# Indirekte Rede
ih:0 = In der indirekten Rede steht das Verb im Konjunktiv 1. Bei er, sie und es endet er auf -e. Nur bei „sein“ heißt es „sei“. | Er sagt, er sei krank. // Sie sagt, sie habe Hunger.
ih:1 = Streiche bei der Grundform das n am Ende. Der Vokal ändert sich nicht. | kommen: er komme // fahren: sie fahre, nicht: fährt
ih:2 = Lass die Anführungszeichen weg und setze ein Komma. Aus „ich“ wird „er“ oder „sie“, aus „mein“ wird „sein“ oder „ihr“. | Tom sagt: „Ich bin müde.“ // Tom sagt, er sei müde.
ih:3 = Kann man mit Ja oder Nein antworten, steht „ob“. W-Fragen behalten ihr W-Wort. Aufforderungen gibst du mit „solle“ wieder. | „Kommst du?“ Er fragt, ob sie komme. // „Warte!“ Er sagt, sie solle warten.
ih:4 = Bei mehreren Personen sieht der Konjunktiv 1 oft aus wie die normale Form. Dann nimmst du den Konjunktiv 2 oder „würden“. | Sie sagen, sie hätten keine Zeit.

# Konjunktiv 2
ky:0 = Mit dem Konjunktiv 2 sagst du, was du dir nur vorstellst oder wünschst: wäre, hätte, könnte, würde. | Ich habe einen Hund: wirklich // Ich hätte gern einen Hund: vorgestellt
ky:1 = Nimm das Präteritum. Aus a, o und u wird oft ä, ö und ü, und am Ende steht ein e. | ich war, ich wäre // er ging, er ginge // sie konnte, sie könnte
ky:2 = Bei vielen Verben nimmst du „würde“ und die Grundform. Die Endung richtet sich nach der Person. | ich würde helfen // du würdest helfen // wir würden helfen
ky:3 = Ist etwas nur vorgestellt, steht in beiden Teilen der Konjunktiv 2. | Wenn ich Zeit hätte, käme ich mit.
ky:4 = Mit „könnten“, „würden“, „dürfte“ und „hätte gern“ klingt eine Bitte höflich. | Könnten Sie mir bitte helfen? // Ich hätte gern ein Eis.

# Befehlsform und Modalverben
bf:0 = Nimm die du-Form und lass „du“ und -st weg. Aus ä wird dabei wieder a. | du nimmst, nimm! // du liest, lies! // du fährst, fahr!
bf:1 = Die Befehlsform zeigt, mit wem du sprichst. Bei Fremden steht „Sie“ dabei. | Komm bitte her! Ein Freund // Kommt bitte her! Mehrere Freunde // Kommen Sie bitte her! Eine Fremde
bf:2 = können: Fähigkeit. dürfen: Erlaubnis. müssen: Pflicht. sollen: Auftrag. wollen: fester Wunsch. mögen: Geschmack. | Ich kann schwimmen. // Ich darf mitkommen. // Ich muss warten.
bf:3 = Bei „ich“ und „er“ sind die Formen gleich. Bei „wir“ steht die Grundform. | ich kann, du kannst, er kann // wir können, ihr könnt

# Wortfamilien und Wortbausteine
ws:0 = Wörter einer Familie haben denselben Stamm und gehören von der Bedeutung her zusammen. | fahren, Fahrer, Abfahrt // nicht: Gefahr
ws:1 = Die Vorsilbe steht vorn, die Nachsilbe hinten. Der Stamm in der Mitte trägt die Bedeutung. | unglücklich: un ist die Vorsilbe, glück der Stamm, lich die Nachsilbe
ws:2 = Eine Vorsilbe verändert die Bedeutung. Setze jede ein und lies den ganzen Satz. | stehen: verstehen, bestehen, entstehen
ws:3 = Nomen entstehen mit -ung, -heit, -keit, -schaft und -nis. Adjektive entstehen mit -ig und -lich. | frei: die Freiheit // Sonne: sonnig

# Ähnliche Wörter und Gegenteile
sy:0 = Wörter mit fast derselben Bedeutung heißen Synonyme. Setze beide in denselben Satz ein und vergleiche. | beginnen, anfangen // der Aufzug, der Fahrstuhl
sy:1 = Frage dich: Was ist genau das andere Ende? Ein Gegenteil heißt auch Antonym. | hell, dunkel // kaufen, verkaufen
sy:2 = Viele Gegenteile entstehen mit un-, miss-, in- oder -los. Lies das Wort laut. Klingt es bekannt? | glücklich, unglücklich // sinnvoll, sinnlos // verstehen, missverstehen
sy:3 = Stelle dir die Szene vor: laut oder leise, schnell oder langsam, fröhlich oder traurig? | „Pst“, flüsterte Mia. // „Hilfe!“, schrie der Mann.
sy:4 = Ein Oberbegriff fasst mehrere Wörter zusammen. Er muss zu allen passen. | Hammer, Zange, Säge: Werkzeuge
sy:5 = Lies beide Hinweise. Das gesuchte Wort muss zu beiden passen. | Man sitzt darauf. Man bringt Geld dorthin. Bank

# Redewendungen und Sprichwörter
rw:0 = Eine Redewendung meint etwas anderes, als die Wörter sagen. | die Nase voll haben: genug von etwas haben
rw:1 = Redewendungen sind fest. Kein Wort darf ausgetauscht werden. | jemandem die Daumen drücken // kalte Füße bekommen
rw:2 = Ein Sprichwort ist ein ganzer, fester Satz. Manche reimen sich, das hilft dir. | Übung macht den Meister. // Ohne Fleiß kein Preis.
rw:3 = Ein Sprichwort gibt einen Rat oder eine Erfahrung weiter. Übertrage das Bild auf Menschen. | Lügen haben kurze Beine: Lügen kommen bald heraus.
rw:4 = Ein Sprichwort ist ein ganzer Satz. Eine Redewendung musst du erst in einen Satz einbauen. | die Ohren spitzen: Redewendung // Übung macht den Meister: Sprichwort

# Dialekt und Standardsprache
dj:0 = Standardsprache versteht jeder. Dialekt gehört zu einer Gegend. Jugendsprache sprechen vor allem junge Leute. | Guten Tag: Standardsprache // Gude: Dialekt // Was geht: Jugendsprache
dj:1 = Viele Dinge heißen in jeder Gegend anders. Der Klang oder die Gegend hilft dir beim Raten. | das Brötchen: in Hessen Weck, in Bayern Semmel, in Berlin Schrippe
dj:2 = Lass lockere Wörter wie „voll“, „krass“ und „Typ“ weg. Schreibe ganze Sätze. | Hab kein Bock. Ich habe keine Lust.
dj:3 = Überlege, mit wem du sprichst. Bei Freunden darf es locker sein, im Beruf und bei Fremden nicht. | Bewerbung: Ich freue mich auf Ihre Antwort. // Chat: Bin gleich da!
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
# Present Progressive
ei:0 = Was gerade jetzt passiert, sagst du mit am, is oder are und dem Verb mit -ing. | I am reading. // Mia is singing. // They are dancing.
ei:1 = Ein stummes e am Ende fällt vor -ing weg. Nach einem kurzen Vokal verdoppelst du den letzten Buchstaben. | write: writing // swim: swimming // lie: lying
ei:2 = Für Nein steht not hinter am, is oder are. Meistens nimmst du die Kurzform isn’t oder aren’t. | Tom is playing. // Tom isn’t playing.
ei:3 = In der Frage steht Am, Is oder Are ganz vorn. Ein Fragewort steht noch davor. | Are you reading? // What are you reading? // Yes, I am.
ei:4 = Was immer wieder passiert, steht im simple present. Was gerade jetzt passiert, steht im present progressive. | Tom plays football every day. // Look! Tom is playing football.

# Past Progressive
ew:0 = Was gestern zu einer bestimmten Zeit gerade im Gange war, sagst du mit was oder were und dem Verb mit -ing. | At eight o’clock Mia was reading. // They were playing.
ew:1 = Für Nein nimmst du wasn’t oder weren’t. In der Frage steht Was oder Were ganz vorn. | Ben wasn’t sleeping. // Was Ben sleeping?
ew:2 = Was schon lief, steht im past progressive. Was plötzlich dazukam, steht im simple past. | I was sleeping when the phone rang. // While I was sleeping, the phone rang.

# Present Perfect
er:0 = Du nimmst have oder has und die dritte Form. Du sagst nicht, wann es war, denn wichtig ist das Ergebnis. | I have cooked dinner. // Tom has cleaned the kitchen.
er:1 = Die dritte Form endet bei regelmäßigen Verben auf -ed. Unregelmäßige Formen musst du auswendig lernen. | play: played // see: seen // go: gone
er:2 = Für Nein nimmst du haven’t oder hasn’t. In der Frage steht Have oder Has ganz vorn. | Tom hasn’t eaten yet. // Has Tom eaten yet?
er:3 = Die Wörter ever, never, just und already stehen vor der dritten Form. Yet steht am Ende. | I have never been to London. // I haven’t eaten yet.
er:4 = Vor einem Zeitpunkt steht since, vor einer Dauer steht for. | I have lived here since 2019. // I have lived here for five years.
er:5 = Steht im Satz, wann es war, nimmst du das simple past. Ist das Ergebnis jetzt wichtig, nimmst du das present perfect. | I lost my key yesterday. // I have lost my key.

# Past Perfect
eq:0 = Was noch früher war, sagst du mit had und der dritten Form. Das ist bei allen Personen gleich. | I had eaten. // They had gone home.
eq:1 = Für Nein nimmst du hadn’t. In der Frage steht Had ganz vorn. | Tom hadn’t eaten. // Had Tom eaten?
eq:2 = Was zuerst war, steht im past perfect. Was danach kam, steht im simple past. | After Tom had eaten, he went home.

# Future
eu:0 = Was du vorhast, sagst du mit am, is oder are, going to und der Grundform. | I am going to cook. // Tom is going to play football.
eu:1 = Für Nein steht not hinter am, is oder are. In der Frage stehen diese Wörter ganz vorn. | Tom isn’t going to play. // Is Tom going to play?
eu:2 = Was du vermutest oder gerade erst entscheidest, sagst du mit will und der Grundform. Für Nein nimmst du won’t. | I think Mia will win. // Ben won’t be late.
eu:3 = Was schon geplant ist, sagst du mit going to. Vermutungen und spontane Entschlüsse sagst du mit will. | I am going to visit my aunt. // I think it will rain.

# Nomen und Artikel
na:0 = Meistens hängst du ein s an. Nach ch, sh, ss und x kommt -es. Aus Konsonant und y wird -ies. | bag: bags // box: boxes // baby: babies
na:1 = Manche Wörter haben im Plural eine eigene Form. Diese Formen musst du auswendig lernen. | child: children // foot: feet // knife: knives
na:2 = Hörst du am Anfang des nächsten Wortes einen Vokal, steht an. Sonst steht a. | an apple // a banana // an hour
na:3 = Bestimmtes steht mit the, Allgemeines ohne Artikel. Bei Berufen steht a oder an. | Close the door. // I like films. // My mum is a nurse.
na:4 = Bei Menschen und Tieren zeigt ’s, wem etwas gehört. Bei Dingen und Mengen nimmst du meistens of. | Tom’s bag // my parents’ room // a cup of tea

# Pronomen
pn:0 = Für einen Jungen steht he, für ein Mädchen she, für eine Sache it und für mehrere they. | Tom: he // the ball: it // the girls: they
pn:1 = Nach dem Verb und nach Wörtern wie for oder to steht die zweite Form: me, him, her, us, them. | I help him. // Wait for me!
pn:2 = Vor einem Nomen steht my, your, his oder her. Ohne Nomen steht mine, yours, his oder hers. | This is my bag. // This bag is mine.
pn:3 = Nah bei dir sagst du this und these. Weiter weg sagst du that und those. | this book, these books // that book, those books
pn:4 = Tut jemand etwas mit sich selbst, steht -self oder -selves. Gegenseitig heißt each other. | I hurt myself. // They help each other.

# Mengen
mg:0 = Passt „two“ davor, ist das Wort zählbar. Sonst ist es nicht zählbar und hat keinen Plural. | one egg, two eggs // milk, water, money
mg:1 = Zählbares steht mit many, nicht Zählbares mit much. Im Aussagesatz passt a lot of immer. | How many eggs? // How much milk? // a lot of eggs
mg:2 = Im Aussagesatz steht some, in der Verneinung und in den meisten Fragen any. Beim Anbieten steht some. | We have got some milk. // We haven’t got any milk. // Would you like some tea?
mg:3 = Zählbares steht mit a few, nicht Zählbares mit a little. | a few eggs // a little milk
mg:4 = Wörter mit some- stehen in Aussagen, mit any- in Verneinungen und Fragen. Mit no- heißen sie „niemand“ oder „nichts“. | somebody // anything // nothing
mg:5 = Willst du ein Nomen nicht wiederholen, nimmst du one für ein Ding und ones für mehrere. | The red one. // The blue ones.

# Vergleichen
sv:0 = Kurze Adjektive bekommen -er und -est. Achte auf die Schreibung. | old, older, the oldest // big, bigger, the biggest // easy, easier, the easiest
sv:1 = Lange Adjektive bekommen keine Endung. Davor steht more oder the most. | more interesting // the most interesting
sv:2 = Wenige Adjektive haben eigene Formen. Diese musst du auswendig lernen. | good, better, the best // bad, worse, the worst
sv:3 = Ist etwas verschieden, steht than. Ist es gleich, steht as vor und hinter dem Adjektiv. | Tom is taller than Mia. // Ben is as tall as Tom.
sv:4 = Das Adjektiv sagt, wie etwas ist. Das Adverb sagt, wie jemand etwas tut. Es endet meistens auf -ly. | a slow bus // He walks slowly.

# Präpositionen
pp:0 = In heißt „drin“, on heißt „auf einer Fläche“, under heißt „unter“. At steht bei einem festen Ort. | in the box // on the box // at the bus stop
pp:1 = Behind heißt „hinter“, in front of „vor“, between „zwischen“ und next to „neben“. | behind the box // between the boxes
pp:2 = Diese Wörter zeigen eine Bewegung: into hinein, out of heraus, through durch, across über, past vorbei an. | into the shop // across the street
pp:3 = Bei der Uhrzeit steht at, bei Tagen on, bei Monaten, Jahreszeiten und Jahren in. | at six o’clock // on Monday // in May
pp:4 = Before heißt „vor“, after „nach“, until „bis“ und during „während“. | before dinner // until eight
pp:5 = Zu manchen Wörtern gehört immer dieselbe Präposition. Lerne beides zusammen. | listen to // good at // afraid of

# Satzbau
sb:0 = Zuerst kommt die Person, dann das Verb, dann der Rest. Am Ende steht der Ort vor der Zeit. | Tom plays football in the park. // Yesterday I went home.
sb:1 = „Es gibt“ heißt there is oder there are. Bei einem Ding steht is, bei mehreren are. | There is a dog. // There are two cats. // Is there a bank?
sb:2 = Für eine Aufforderung nimmst du die Grundform ohne Person. Verneint steht Don’t davor. Mit Let’s schlägst du etwas vor. | Close the door, please. // Don’t run! // Let’s go!

# Fragen
fg:0 = Mit einem Verb fragst du mit do, does oder did. Ohne Verb fragst du mit is oder are, bei got mit have oder has. | Do you like pizza? // Are you tired? // Have you got a dog?
fg:1 = Mit how und einem zweiten Wort fragst du genauer. Whose fragt, wem etwas gehört. | How many books? // How long is the film? // Whose bag is this?
fg:2 = Fragst du mit who nach „wer“, steht das Verb direkt dahinter. Fragst du nach „wen“, brauchst du do, does oder did. | Who called Tom? // Who did Tom call?
fg:3 = Die Reihenfolge ist immer gleich: Fragewort, do oder did, Person, Verb, Rest. | When does Tom play tennis? // Why did you go home?
fg:4 = Ist der Satz bejaht, ist der Anhang verneint. Ist der Satz verneint, ist der Anhang bejaht. | It is cold, isn’t it? // You like pizza, don’t you?

# Modalverben
mv:0 = Can heißt „können“, can’t „nicht können“. Danach steht das Verb in der Grundform, ohne s und ohne to. | She can swim. // A fish can’t walk.
mv:1 = Must heißt „müssen“, mustn’t „nicht dürfen“ und needn’t „nicht müssen“. | You must stop. // You mustn’t smoke. // You needn’t pay.
mv:2 = Mit should gibst du einen Rat: „du solltest“. Mit shouldn’t rätst du von etwas ab. | You should see a doctor. // You shouldn’t eat sweets.
mv:3 = Might heißt „vielleicht“, must „ganz sicher“ und can’t „unmöglich“. | He might be ill. // She must be rich. // That can’t be Ben.
mv:4 = Have to heißt „müssen“. Bei he, she, it steht has to. Verneint heißt es don’t have to oder doesn’t have to. | I have to go. // Tom has to help. // He doesn’t have to cook.
mv:5 = Can, must und may haben nicht alle Zeitformen. Dafür gibt es be able to, have to und be allowed to. | I could swim. // I had to help. // I will be allowed to go.

# Bindewörter
bw:0 = And verbindet, but zeigt einen Gegensatz, or eine Auswahl. | bread and milk // small, but strong // tea or coffee
bw:1 = Nach because steht der Grund, nach so die Folge. | I went to bed because I was tired. // I was tired, so I went to bed.
bw:2 = Although heißt „obwohl“. Danach steht etwas, das eigentlich dagegen spricht. | We played outside although it was raining.
bw:3 = When heißt „als“ oder „wenn“, while „während“, until „bis“ und since „seit“. | while I was reading // until I come back // since we were five
bw:4 = Mit diesen Wörtern verbindest du Sätze in einem Text. Sie stehen oft am Anfang, danach kommt ein Komma. | However, it was cold. // Therefore, we stayed at home. // for example

# if-Sätze
ic:0 = Im if-Teil steht das simple present, in der Folge will mit der Grundform. | If it rains, we will stay at home.
ic:1 = Im if-Teil steht das simple past, in der Folge would mit der Grundform. | If I had more time, I would visit you.
ic:2 = Im if-Teil steht had mit der dritten Form, in der Folge would have mit der dritten Form. | If I had studied, I would have got a good mark.
ic:3 = Will: Es kann passieren. Would: Es ist nur vorgestellt. Would have: Es ist vorbei. | I will help // I would help // I would have helped

# Relativsätze
rl:0 = Bei Menschen steht who, bei Dingen und Tieren which. That passt oft für beides. | the girl who lives here // the book which is on the table
rl:1 = Whose heißt „dessen“ oder „deren“. Where steht bei einem Ort. | the boy whose bike is red // the shop where I work
rl:2 = Who oder which ersetzt he, she oder it. Das Pronomen fällt deshalb weg. | This is the boy. He helped me. // This is the boy who helped me.
rl:3 = Steht nach who, which oder that noch eine Person, darfst du es weglassen. Steht dort gleich das Verb, muss es bleiben. | the film (that) I saw // the man who helped us

# Indirekte Rede
ir:0 = Aus I wird he oder she, aus my wird his oder her. Das Verb bleibt in derselben Zeit. | Tom: “I like my dog.” // Tom says that he likes his dog.
ir:1 = Nach said rückt das Verb eine Zeit zurück: like wird liked, will wird would, can wird could. | “I need help.” → He said he needed help. // “I will come.” → She said she would come.
ir:2 = Erzählst du später davon, passt „heute“ nicht mehr. Today wird that day, tomorrow the next day, here wird there. | today: that day // tomorrow: the next day // here: there
ir:3 = Nach told steht immer, wem etwas gesagt wird. Nach said steht das nicht. | He told me that he was ill. // He said that he was ill.
ir:4 = In der indirekten Frage steht zuerst die Person, dann das Verb. Gibt es kein Fragewort, nimmst du if. | She asked me where I lived. // He asked me if I was tired.
ir:5 = Nach told me steht to mit der Grundform. Verneint heißt es not to. | She told me to close the door. // He told me not to run.

# Passiv
pa:0 = Im Passiv ist wichtig, was gemacht wird, nicht wer es tut. Du brauchst is oder are und die dritte Form. | English is spoken here. // The windows are cleaned.
pa:1 = In der Vergangenheit steht was oder were und die dritte Form. | The house was built in 1990. // The eggs were collected.
pa:2 = Im Aktiv tut die Person selbst etwas. Im Passiv wird etwas gemacht. Mit by sagst du, wer es getan hat. | Mia fed the dog. // The dog was fed by Mia.
pa:3 = Nach can, must, will und should steht be und die dritte Form. | The bike must be repaired. // The cake will be eaten.

# -ing oder to
gi:0 = Nach enjoy, miss, finish, stop, keep, avoid und don’t mind steht das nächste Verb mit -ing. | I enjoy reading. // She misses playing tennis.
gi:1 = Nach want, hope, plan, decide, promise, learn und would like steht to mit der Grundform. | I want to go home. // She plans to travel.
gi:2 = Nach einer Präposition wie at, in, of oder for steht das Verb immer mit -ing. | good at drawing // tired of waiting
gi:3 = Steht ein Verb vorn wie ein Nomen, bekommt es -ing. | Swimming is fun. // Cooking dinner takes time.
gi:4 = „Ich will, dass du“ heißt I want you to. Danach steht die Grundform. Einen Satz mit that gibt es hier nicht. | I want you to help me. // Mum wants him to cook.

# Kennenlernen
ke:0 = Auf viele Sätze gibt es eine feste Antwort. Lerne beides zusammen. | How are you? – I’m fine, thanks. // Thank you! – You’re welcome.
ke:1 = Mit Where, How old und When fragst du nach der Person. | Where are you from? // How old are you?
ke:2 = Mit please, could you und may I klingst du höflich. | Could you help me, please? // Excuse me! // I’m sorry.

# Einkaufen und bestellen
ek:0 = Mit I’m looking for sagst du, was du suchst. Mit How much is it? fragst du nach dem Preis. | I’m looking for a jacket. // How much is it? // I’ll take it.
ek:1 = Zuerst kommen die Pfund, dann die Pence. Das Wort „and“ sagt man dazwischen nicht. | £3.50: three pounds fifty // £1.20: one pound twenty
ek:2 = Mit I’d like bestellst du höflich. Nach der Rechnung fragst du Can I have the bill, please? | I’d like the soup, please. // Can I have the bill, please?

# Weg beschreiben
wb:0 = Turn left heißt „links abbiegen“, turn right „rechts abbiegen“ und go straight on „geradeaus gehen“. | Turn left. // Go straight on. // It’s on the right.
wb:1 = Zähle die Straßen: The first left ist die erste Straße links, the second left die zweite. | Take the first left. // Take the second right.
wb:2 = Zuerst sprichst du die Person mit Excuse me an. Dann fragst du How do I get to …? | Excuse me, how do I get to the station?

# Telefon, Arzt, Notruf
tf:0 = Am Telefon sagst du This is Mia, nicht I am Mia. | Hello, this is Mia. // Can I speak to Tom, please?
tf:1 = Sage, wo du bist und was passiert ist. Lege erst auf, wenn du keine Fragen mehr beantworten musst. | There has been an accident. // I’m in Park Street.
tf:2 = Mit I’ve got nennst du deine Beschwerden. Mit hurts sagst du, was wehtut. | I’ve got a headache. // My knee hurts.

# Sich verabreden
vb:0 = Mit Shall we, Let’s und How about schlägst du etwas vor. | Shall we go to the cinema? // Good idea! // Sorry, I can’t.
vb:1 = Past zählt die Minuten nach der vollen Stunde, to die Minuten bis zur nächsten. | 3:10: ten past three // 3:30: half past three // 3:50: ten to four
vb:2 = Zuerst fragst du nach der Zeit, dann machst du einen Vorschlag, dann klärt ihr Uhrzeit und Ort. | Are you free on Saturday? // What time shall we meet?

# E-Mail und Brief
em:0 = An Freunde schreibst du Hi und Love, an Fremde Dear Mrs Hill und Yours sincerely. | Hi Tom, … Love, Mia // Dear Mrs Hill, … Yours sincerely,
em:1 = An eine Firma schreibst du ganze, höfliche Sätze. Ausrufe und Umgangssprache passen dort nicht. | What’s up? // I hope you are well.
em:2 = Eine E-Mail hat fünf Teile: Anrede, Dank oder Anlass, Hauptteil, Schlusssatz und Gruß. | Thank you for your email. // Write back soon!

# Bild beschreiben
bb:0 = At the top heißt „oben“, at the bottom „unten“, on the left „links“ und in the middle „in der Mitte“. | at the top // in the middle // in the bottom left corner
bb:1 = Was jemand auf dem Bild tut, beschreibst du mit is oder are und der -ing-Form. | A boy is reading. // Two people are painting a wall.
bb:2 = Mit looks sagst du, wie jemand wirkt. Mit maybe und might vermutest du etwas. | She looks happy. // Maybe they are friends. // In the background

# Bericht
be:0 = Ein Bericht beantwortet Who, What, When, Where und Why. | yesterday at six: When? // in Park Street: Where?
be:1 = Ein Bericht steht im simple past. Erzähle der Reihe nach und lass deine Meinung weg. | A car crashed into a wall. // First … Then … Finally …

# Sich bewerben
bg:0 = Ein Lebenslauf heißt CV. Er besteht aus festen Teilen. | Personal details // Education // Work experience // Skills
bg:1 = Nenne zuerst die Stelle, dann deine Stärken, und beende den Brief höflich. | I would like to apply for the job. // I look forward to hearing from you.
bg:2 = Antworte in ganzen Sätzen und nenne ein Beispiel. | What are your strengths? // I’m reliable and friendly.

# Meinung
mk:0 = Mit I think und In my opinion sagst du deine Meinung. I agree heißt „Ich stimme zu“. | In my opinion … // I agree with you. // I don’t agree.
mk:1 = Mit On the one hand und On the other hand stellst du zwei Seiten gegenüber. Am Ende steht deine Meinung. | On the one hand … // On the other hand … // In my opinion …

# Zusammenfassung
zu:0 = In eine Zusammenfassung gehört nur, was für die Geschichte wichtig ist. Einzelheiten und deine Meinung lässt du weg. | Tom finds a dog and takes it home.
zu:1 = Beginne mit The text is about und schreibe im simple present. | The text is about a boy. // Tom finds a dog.

# Schilder und Nachrichten
sk:0 = Auf Schildern stehen nur die wichtigsten Wörter. Achte auf no, not und only. | NO ENTRY: Eintritt verboten // STAFF ONLY: nur für Mitarbeiter
sk:1 = Lies zuerst die Frage. Suche dann im Text die passende Stelle. | When? Suche eine Uhrzeit oder einen Tag.
sk:2 = In Anzeigen suchst du gezielt: nach Preis, Zeit und Ort. | £3, children under 12 // open until 6 pm

# Kurze Texte
tx:0 = Lies die Geschichte einmal ganz. Du musst nicht jedes Wort kennen. | Who? Where? What happened?
tx:1 = Die Antwort steht oft mit anderen Worten im Text. | expensive: It costs a lot of money.
tx:2 = Manches steht nicht direkt im Text. Du erkennst es daran, was jemand tut. | She smiled. // His hands were shaking.
tx:3 = Nach because steht der Grund, nach so die Folge. | because they were safe // so the tunnels were dark

# Längere Texte
lt:0 = Lies zuerst alles. Danach gehst du Frage für Frage durch den Text. | Who? Where? What happens?
lt:1 = Überfliegen heißt: den ganzen Text schnell lesen. Suchen heißt: nur eine Stelle finden. | In which year? Suche eine Zahl.
lt:2 = True: Der Text sagt es. False: Er sagt etwas anderes. Not in the text: Er sagt dazu nichts. | True // False // Not in the text

# Durchsagen und Nachrichten
du:0 = Lies zuerst die Frage. Dann weißt du, worauf du achten musst. | platform six // at two o’clock
du:1 = Am Anfang hörst du, wer anruft. Danach kommt der Grund. | Hi Tom, it’s Mia. // Please call me back.

# Gespräche verstehen
hg:0 = Achte darauf, wo die Personen sind und was sie möchten. | Can I have the menu, please?
hg:1 = Achte auf but und sorry. Danach ändert sich oft etwas. | I’d love to, but I can’t.

# Erzählungen und Berichte
hb:0 = Achte auf die Reihenfolge: first, then, later, in the end. | First … // Then … // In the end …
hb:1 = Du musst nicht jedes Wort verstehen. Achte auf Zahlen, Orte und Namen. | in 1904 // in Germany // because …

# Bus und Bahn
bz:0 = Single heißt „einfache Fahrt“, return heißt „hin und zurück“. | get on: einsteigen // get off: aussteigen // change: umsteigen
bz:1 = Suche zuerst deinen Ort. In derselben Zeile stehen Uhrzeit und Bahnsteig. | 10:15 Leeds, platform 3
bz:2 = Nenne das Ziel und sage, ob du auch zurückfährst. | A return to York, please. // Do I have to change?

# Weitere Zeitformen
wf:0 = Mit have been und der -ing-Form sagst du, dass etwas schon länger andauert. | I have been waiting for two hours. // She has been reading all day.
wf:1 = Mit will be und der -ing-Form sagst du, was in der Zukunft gerade passiert. | This time tomorrow I will be lying on the beach.
wf:2 = Mit will have und der dritten Form sagst du, was bis dahin fertig ist. | By Friday I will have finished the book.
wf:3 = Used to sagt, dass etwas früher so war und heute nicht mehr. | I used to live in Fulda. // I didn’t use to like cheese.

# Partizipien
pz:0 = Tut es die Person selbst, steht die -ing-Form. Wird es mit ihr gemacht, steht die dritte Form. | the girl standing at the door // the car stolen yesterday
pz:1 = Ein Partizip kann einen ganzen Nebensatz ersetzen. | Walking home, she met Tom. // Having eaten, he washed up.
pz:2 = Have, die Sache und die dritte Form: Jemand anderes macht es für dich. | I have my hair cut. // He had his bike repaired.
`;
  const K = {}; TEXT.split('\n').forEach(z => { const m = /^(\w+):([\d,-]+) = (.+?) \| (.+)$/.exec(z); if (!m) return; const x = { key: m[1] + ':' + m[2], text: m[3], bsp: m[4].split(' // ') };
    m[2].split(',').forEach(t => { const [a, b = a] = t.split('-').map(Number); for (let n = a; n <= b; n++) K[m[1] + ':' + n] = x; }); });
  const bruch = t => t.replace(/\{([^}/]+)\/([^}]+)\}/g, (_, z, n) => `<span class="bruch"><span>${z}</span><span>${n}</span></span>`);
  // für einen Schritt (k, z. B. dz15) oder ein Unterthema (E): { key, text, bsp } als HTML oder null
  window.BT_KURZ = { alle: K, fuer(id, k, E) { const B = BT_THEMEN[id]; if (E && E.misch) return null; const x = K[`${id}:${(E || B.EINHEITEN.find(e => e.schritte.includes(k)) || {}).nr}`];
    return x ? { key: x.key, text: bruch(x.text), bsp: bruch(x.bsp.join('\n')).replace(/ \| /g, '\u00a0|\u00a0').replace(/ *\u00a6/g, '\u00a0\u00a0\u00a0\u2223') } : null; } };
})();
