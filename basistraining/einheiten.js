// Unterthemen zum Selbstaussuchen. Ein Thema mit EINHEITEN bietet sie im Chat als Blasen an (höchstens sechs, dazu „Alles gemischt“ und der Check In).
// [Name, Schritte von leicht nach schwer, leichtere Schritte zum Ausweichen]
// Beim Üben passt sich die Schwierigkeit an: zwei Fehler hintereinander → ein Schritt zurück (höchstens bis zu den Ausweichschritten),
// danach drei richtige → wieder hoch; sonst nach fünf richtigen (bei fünf Schritten nach vier) ein Schritt weiter. Es zählt der erste Versuch.
(() => {
  const LISTE = {
    uf: [
      ['Umfang bestimmen', [1, 2, 3, 4], []],
      ['Umfang: Seite gesucht', [5, 6, 7], [2, 3]],
      ['Fläche bestimmen', [9, 10, 11, 12, 13], []],
      ['Fläche: Seite gesucht', [14, 15], [11, 12]],
      ['Flächenmaße umrechnen', [17, 18, 19, 20], []],
      ['Umfang oder Fläche?', [21, 22, 23], [3, 11]],
      ['Alles gemischt', [8, 16, 24], []],
    ],
    gk: [
      ['Nomen erkennen', [1, 2, 3, 4], []],
      ['Nomen, Verben, Adjektive', [5, 6, 7], [2]],
      ['Nominalisierungen', [11, 12, 13, 14], [2, 3]],
      ['Anrede, Tageszeiten, Zahlen', [9, 10, 15], []],
      ['Eigennamen und Orte', [17, 18], [1]],
      ['Besondere Fälle', [19, 20, 21, 22, 23], [4]],
      ['Alles gemischt', [8, 16, 24], []],
    ],
  };
  Object.entries(LISTE).forEach(([id, xs]) => { BT_THEMEN[id].EINHEITEN = xs.map(([name, s, davor], nr) => ({ nr, name, erste: davor.length, leiter: [...davor, ...s].map(n => id + n), schritte: s.map(n => id + n) })); });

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
