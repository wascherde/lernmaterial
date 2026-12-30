// Unterthemen zum Selbstaussuchen (Themenseite). Ein Thema mit EINHEITEN bekommt statt des Gesprächs eine Liste, der Check In steht oben darüber.
// [Name, Zeile darunter, Schritte von leicht nach schwer, leichtere Schritte zum Ausweichen]
// Beim Üben passt sich die Schwierigkeit an: zwei Fehler hintereinander → ein Schritt zurück (höchstens bis zu den Ausweichschritten),
// danach drei richtige → wieder hoch; sonst nach fünf richtigen (bei fünf Schritten nach vier) ein Schritt weiter. Es zählt der erste Versuch.
(() => {
  const LISTE = {
    uf: [
      ['Umfang bestimmen', 'Quadrat und Rechteck', [1, 2, 3, 4], []],
      ['Umfang: Seite gesucht', 'Auch Winkelfiguren', [5, 6, 7], [2, 3]],
      ['Kästchen zählen', 'Ganze und halbe Kästchen', [9, 10], []],
      ['Fläche bestimmen', 'Quadrat und Rechteck', [11, 12, 13], [9]],
      ['Fläche: Seite gesucht', 'Auch Winkelfiguren', [14, 15], [11, 12]],
      ['Flächenmaße umrechnen', 'Von mm² bis Hektar', [17, 18, 19, 20], []],
      ['Umfang oder Fläche?', 'Mit Sachaufgaben', [21, 22, 23], [3, 11]],
      ['Alles gemischt', 'Aus allen Unterthemen', [8, 16, 24], []],
    ],
    gk: [
      ['Nomen erkennen', 'Namen, Begleiter, Gefühle', [1, 2, 3, 4], []],
      ['Nomen, Verben, Adjektive', 'Endungen und lange Wörter', [5, 6, 7], [2]],
      ['Anrede, Tageszeiten, Zahlen', 'Sie, heute Abend, ein paar', [9, 10, 15], []],
      ['Verben werden Nomen', 'das Lesen, beim Lesen', [11, 12], [2, 3]],
      ['Adjektive werden Nomen', 'etwas Schönes', [13, 14], [2, 3]],
      ['Eigennamen und Orte', 'das Rote Meer, Berliner Straße', [17, 18], [1]],
      ['Besondere Fälle', 'Feste Wendungen und Ausnahmen', [19, 20, 21, 22, 23], [4]],
      ['Alles gemischt', 'Aus allen Unterthemen', [8, 16, 24], []],
    ],
  };
  Object.entries(LISTE).forEach(([id, xs]) => { BT_THEMEN[id].EINHEITEN = xs.map(([name, info, s, davor], nr) => ({ nr, name, info, erste: davor.length, leiter: [...davor, ...s].map(n => id + n), schritte: s.map(n => id + n) })); });

  // Weg durch die Aufgaben: weiter(richtig) nach jeder Aufgabe, k = Schritt der nächsten Aufgabe
  const RUNTER = 2, ZURUECK = 3;
  window.BT_WEG = (E, start) => {
    const L = E.leiter, HOCH = E.schritte.length > 4 ? 4 : 5; let p = Math.max(0, start ? L.indexOf(start) : E.erste), hoch = p, gut = 0, schlecht = 0;
    return { get k() { return L[p]; }, get weit() { return L[hoch]; }, get oben() { return p === L.length - 1; },
      weiter(richtig) {
        if (richtig) { schlecht = 0; if (++gut >= (p < hoch ? ZURUECK : HOCH) && p < L.length - 1) { p++; gut = 0; hoch = Math.max(hoch, p); } }
        else { gut = 0; if (++schlecht >= RUNTER) { schlecht = 0; if (p) p--; } }
      } };
  };
})();
