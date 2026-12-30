// Unterthemen zum Selbstaussuchen. Ein Thema mit EINHEITEN bietet sie im Chat als Menü mit Bildern an (höchstens sechs, dazu als Kapseln „Alles gemischt“ und der Check In).
// [Name, Schritte von leicht nach schwer, leichtere Schritte zum Ausweichen, Bild im Menü (bilder/), Suchwörter]
// Beim Üben passt sich die Schwierigkeit an: zwei Fehler hintereinander → ein Schritt zurück (höchstens bis zu den Ausweichschritten),
// danach drei richtige → wieder hoch; sonst nach fünf richtigen (bei fünf Schritten nach vier) ein Schritt weiter. Es zählt der erste Versuch.
(() => {
  const LISTE = {
    uf: [
      ['Umfang bestimmen', [1, 2, 3, 4], [], 'thema_uf_umfang', 'zaun einzäunen rand außen herum rahmen strecke laufen'],
      ['Umfang: Seite gesucht', [5, 6, 7], [2, 3], 'thema_uf_seite', 'seite fehlt seitenlänge rückwärts zaun'],
      ['Fläche bestimmen', [9, 10, 11, 12, 13], [], 'thema_uf_flaeche', 'flächeninhalt fliesen boden rasen quadratmeter rechteck quadrat'],
      ['Fläche: Seite gesucht', [14, 15], [11, 12], 'thema_uf_flaeche_seite', 'flächeninhalt seite fehlt seitenlänge breite teppich'],
      ['Flächenmaße umrechnen', [17, 18, 19, 20], [], 'thema_uf_masse', 'quadratmeter quadratzentimeter hektar ar einheiten umwandeln m2 cm2'],
      ['Umfang oder Fläche?', [21, 22, 23], [3, 11], 'thema_uf_oder', 'unterschied flächeninhalt rahmen streichen'],
      ['Alles gemischt', [8, 16, 24], []],
    ],
    gk: [
      ['Nomen erkennen', [1, 2, 3, 4], [], 'thema_gk_nomen', 'namenwort hauptwort substantiv artikel dinge'],
      ['Nomen, Verben, Adjektive', [5, 6, 7], [2], 'thema_gk_wortarten', 'wortarten tunwort tuwort wiewort eigenschaftswort zeitwort'],
      ['Nominalisierungen', [11, 12, 13, 14], [2, 3], 'thema_gk_nominal', 'substantivierung beim laufen das schwimmen verb als nomen'],
      ['Anrede, Tageszeiten, Zahlen', [9, 10, 15], [], 'thema_gk_anrede', 'sie ihnen brief höflichkeit heute abend morgen uhrzeit wochentage'],
      ['Eigennamen und Orte', [17, 18], [1], 'thema_gk_namen', 'namen städte länder straßen ortsnamen'],
      ['Besondere Fälle', [19, 20, 21, 22, 23], [4], 'thema_gk_besonders', 'ausnahmen recht angst schuld'],
      ['Alles gemischt', [8, 16, 24], []],
    ],
  };
  Object.entries(LISTE).forEach(([id, xs]) => { BT_THEMEN[id].EINHEITEN = xs.map(([name, s, davor, bild, worte], nr) => ({ nr, name, bild, worte, erste: davor.length, leiter: [...davor, ...s].map(n => id + n), schritte: s.map(n => id + n) })); });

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
