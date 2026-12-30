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
    ia: [
      ['Der Aufbau', [1, 2], [], 'thema_ia_aufbau', 'einleitung hauptteil schluss teile was ist eine inhaltsangabe'],
      ['Die Einleitung', [3, 4], [2], 'thema_ia_einleitung', 'einleitungssatz autor titel textsorte thema worum geht es'],
      ['Das Wichtige finden', [5, 10], [], 'thema_ia_wichtig', 'wichtig unwichtig reihenfolge zusammenhang kürzen markieren'],
      ['Präsens und Sachlichkeit', [6, 7], [], 'thema_ia_praesens', 'gegenwart zeit zeitform zeitformen präteritum meinung sachlich'],
      ['Eigene Worte', [8, 9], [], 'thema_ia_worte', 'wörtliche rede umschreiben abschreiben anführungszeichen indirekte rede'],
      ['Schluss und Überarbeiten', [11, 12], [], 'thema_ia_schluss', 'schlusssatz verbessern prüfen fehler korrigieren checkliste'],
      ['Alles gemischt', [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], []],
    ],
    zf: [
      ['Präsens', [1, 2], [], 'thema_zf_praesens', 'gegenwart jetzt zeitform zeitformen verben personalform konjugieren'],
      ['Präteritum', [3, 4], [], 'thema_zf_praeteritum', 'vergangenheit imperfekt erzählen bericht schreiben war ging'],
      ['Perfekt', [5, 6], [], 'thema_zf_perfekt', 'vergangenheit haben sein partizip gesprochen erzählen'],
      ['Plusquamperfekt', [7, 8], [5], 'thema_zf_plusquam', 'vorvergangenheit hatte war nachdem'],
      ['Futur', [9, 10], [], 'thema_zf_futur', 'zukunft werden morgen'],
      ['Zeitform erkennen', [11, 12], [], 'thema_zf_erkennen', 'zeitformen bestimmen tempus fehler in der zeitform'],
      ['Alles gemischt', [1, 3, 4, 5, 6, 7, 8, 9, 11, 12], []],
    ],
    rs: [
      ['Doppelte Konsonanten', [1, 2], [], 'thema_rs_doppelt', 'doppelkonsonanten mitlaute verdoppeln mm ll tt nn ck tz schärfung kurzer vokal'],
      ['Langes i und h', [3, 4], [], 'thema_rs_dehnung', 'ie dehnung dehnungs-h langer vokal stummes h'],
      ['s, ss oder ß', [5, 6], [], 'thema_rs_slaute', 's-laute scharfes s eszett doppel-s'],
      ['ä oder e, äu oder eu', [7, 8], [], 'thema_rs_ableiten', 'ableiten umlaut verwandte wörter ä e äu eu'],
      ['b/p, d/t, g/k', [9, 10], [], 'thema_rs_verlaengern', 'verlängern auslaut wortende ig lich'],
      ['v oder f, ent oder end', [11, 12], [], 'thema_rs_vorsilben', 'vorsilben ver vor wieder wider entlich endlich'],
      ['Alles gemischt', [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], []],
    ],
    ep: [
      ['am, is, are', [1, 2, 3], [], 'thema_ep_be', 'to be sein bin ist sind am is are'],
      ['he, she, it mit s', [4, 5, 6], [], 'thema_ep_s', 'he she it das s muss mit endung es ies'],
      ['don’t und doesn’t', [7, 8], [], 'thema_ep_dont', 'verneinung verneinen negativ dont doesnt nicht'],
      ['Fragen mit do und does', [9, 10, 11, 12], [], 'thema_ep_fragen', 'fragen questions fragewörter where when who what how why kurzantworten'],
      ['have got', [13, 14], [], 'thema_ep_have', 'haben besitzen has got'],
      ['Häufigkeit und Signalwörter', [15, 16], [4], 'thema_ep_signal', 'always often never every day now present progressive verlaufsform ing-form'],
      ['Alles gemischt', [1, 2, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16], []],
    ],
    ev: [
      ['was und were', [1, 2], [], 'thema_ev_was', 'was were war waren wasnt werent'],
      ['Verben mit -ed', [3, 4], [], 'thema_ev_ed', 'regelmäßige verben regular verbs ed'],
      ['Unregelmäßige Formen', [5, 6], [], 'thema_ev_unregel', 'irregular verbs went saw'],
      ['Verneinung mit didn’t', [7, 8], [], 'thema_ev_didnt', 'didnt verneinen nicht negativ'],
      ['Fragen mit did', [9, 10, 11], [], 'thema_ev_did', 'fragen questions fragewörter kurzantworten'],
      ['Heute oder früher?', [12, 13], [], 'thema_ev_signal', 'signalwörter yesterday last ago unterschied simple present vergleich'],
      ['Alles gemischt', [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13], []],
    ],
    // Noch ohne Bilder: kein eigenes Menü, das Thema startet mit dem Check In, der jedes Unterthema prüft
    gr: [['Längen', [2, 1, 9, 3, 10, 17, 19]], ['Zeit', [5, 4, 8, 11, 16, 22]], ['Gewicht', [6, 12, 18, 20]], ['Liter und Milliliter', [7, 13, 21]], ['Teile, Ergänzen, Subtrahieren', [14, 15, 23]], ['Alles gemischt', [24]]],
    zt: [['Uhr ablesen', [1, 2, 3, 4, 5]], ['Stunden, Minuten, Sekunden', [6, 7, 8, 21]], ['Später und früher', [9, 10, 11, 12, 16]], ['Zeitspannen', [13, 14, 15, 17, 18]], ['Anfang, Dauer, Fahrplan', [19, 20, 22, 23]], ['Alles gemischt', [24]]],
    sa: [['Addieren', [1, 2, 3, 4, 5, 8]], ['Mehrere Zahlen addieren', [6, 7]], ['Subtrahieren', [9, 10, 11, 13, 14, 16]], ['Subtrahieren mit Nullen', [12, 15]], ['Fehlende Ziffern', [17, 18]], ['Überschlag und Sachaufgaben', [19, 21, 22]], ['Alles gemischt', [20, 23, 24]]],
    sm: [['Mal einstellig', [1, 2, 3, 4, 5, 22]], ['Mal zweistellig', [6, 7, 8, 9, 10, 11, 23]], ['Geteilt durch einstellig', [13, 14, 15, 16]], ['Geteilt mit Rest', [17, 18, 19]], ['Überschlag und Sachaufgaben', [12, 20, 21]], ['Alles gemischt', [24]]],
    rb: [['Gleicher Nenner', [1, 2, 3, 4, 5]], ['Gemischte Zahlen', [6, 7]], ['Verschiedene Nenner', [9, 10, 11, 12, 13, 14, 15]], ['Brüche multiplizieren', [17, 20]], ['Brüche dividieren', [18, 19, 21, 22, 23]], ['Alles gemischt', [8, 16, 24]]],
    tv: [['Vielfache', [1, 2, 3]], ['Teiler', [4, 5, 6, 7]], ['Teilbarkeitsregeln', [9, 10, 11, 12, 13, 14, 15]], ['Primzahlen', [17, 18, 19]], ['Kleinstes gemeinsames Vielfaches', [20, 21]], ['Größter gemeinsamer Teiler', [22, 23]], ['Alles gemischt', [8, 16, 24]]],
    pr: [['Prozent, Bruch, Kommazahl', [1, 2, 3, 4, 5]], ['Prozent im Kopf und in Diagrammen', [6, 7]], ['Prozentwert', [9, 10, 11]], ['Prozentsatz', [12, 13]], ['Grundwert', [14, 15]], ['Rabatt und Mehrwertsteuer', [17, 18, 19, 20, 21, 22, 23]], ['Alles gemischt', [8, 16, 24]]],
    po: [['Potenzen', [1, 2, 3, 4, 6, 7]], ['Potenzgesetze', [9, 10, 11, 12, 13]], ['Zehnerpotenzen', [5, 14, 15]], ['Wurzeln', [17, 18, 19, 20]], ['Mit Wurzeln rechnen', [21, 22, 23]], ['Alles gemischt', [8, 16, 24]]],
    gm: [['Figuren und Linien', [1, 2, 3, 4, 7]], ['Symmetrie und Koordinaten', [5, 6]], ['Winkel messen', [9, 10, 11, 12]], ['Winkel berechnen', [13, 14, 15]], ['Körper erkennen', [17, 18, 20]], ['Würfel und Quader', [19, 21, 22, 23]], ['Alles gemischt', [8, 16, 24]]],
    dv: [['Winkel', [1, 2, 4]], ['Besondere Dreiecke und Vierecke', [3, 5, 6, 7]], ['Fläche von Dreieck und Viereck', [9, 10, 11, 12, 13]], ['Umfang und zusammengesetzte Flächen', [14, 15]], ['Kreis', [17, 18, 19, 20]], ['Kreisteile und Sachaufgaben', [21, 22, 23]], ['Alles gemischt', [8, 16, 24]]],
    ko: [['Volumeneinheiten', [2, 1]], ['Ansichten und Netze', [3, 9]], ['Quader', [4, 5, 6]], ['Prisma und Zylinder', [7, 10, 12, 13, 11, 14]], ['Pyramide, Kegel, Kugel', [17, 19, 21, 18, 20]], ['Zusammengesetzte Körper', [15, 22, 23]], ['Alles gemischt', [8, 16, 24]]],
    da: [['Diagramme und Tabellen lesen', [1, 2, 3, 4, 5, 6, 7]], ['Spannweite, Modalwert, Median', [9, 10, 11, 12]], ['Mittelwert', [13, 14, 15]], ['Häufigkeiten', [17, 18, 19]], ['Streuung', [20, 21]], ['Daten beurteilen', [22, 23]], ['Alles gemischt', [8, 16, 24]]],
  };
  Object.entries(LISTE).forEach(([id, xs]) => { BT_THEMEN[id].EINHEITEN = xs.map(([name, s, davor = [], bild, worte], nr) => ({ nr, name, bild, worte, misch: name === 'Alles gemischt' && s.length > 4, erste: davor.length, leiter: [...davor, ...s].map(n => id + n), schritte: s.map(n => id + n) })); BT_THEMEN[id].MENUE = !!xs[0][3]; });   // MENUE: Bilder vorhanden, also eigenes Menü im Chat

  // Weg durch die Aufgaben: weiter(richtig) nach jeder Aufgabe, k = Schritt der nächsten Aufgabe
  const RUNTER = 2, ZURUECK = 3;
  window.BT_WEG = (E, start) => {
    if (E.misch) { let t = [], k; const neu = () => { if (!t.length) t = E.leiter.slice().sort(() => Math.random() - .5); k = t.pop(); }; neu(); return { get k() { return k; }, weit: null, oben: true, weiter: neu }; }   // jeder Schritt kommt gleich oft dran
    const L = E.leiter, HOCH = E.schritte.length > 4 ? 4 : 5; let p = Math.max(0, start ? L.indexOf(start) : E.erste), hoch = p, gut = 0, schlecht = 0;
    return { get k() { return L[p]; }, get weit() { return L[hoch]; }, get oben() { return p === L.length - 1; },
      weiter(richtig) {
        if (richtig) { schlecht = 0; if (++gut >= (p < hoch ? ZURUECK : HOCH) && p < L.length - 1) { p++; gut = 0; hoch = Math.max(hoch, p); } }
        else { gut = 0; if (++schlecht >= RUNTER) { schlecht = 0; if (p) p--; } }
      } };
  };
})();
