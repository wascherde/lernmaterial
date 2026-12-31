// Unterthemen zum Selbstaussuchen. Ein Thema mit EINHEITEN bietet sie im Chat als Menü mit Bildern an (höchstens sechs, davor der Check In, danach „Alles gemischt“).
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
    gr: [
      ['Längen', [2, 1, 9, 3, 10, 17, 19], [], 'thema_gr_laengen', 'kilometer meter zentimeter millimeter km cm mm strecke'],
      ['Zeit', [5, 4, 8, 11, 16, 22], [], 'm_zeit', 'stunden minuten sekunden tage wochen'],
      ['Gewicht', [6, 12, 18, 20], [], 'thema_gr_gewicht', 'gramm kilogramm tonne kg wiegen masse schwer'],
      ['Liter und Milliliter', [7, 13, 21], [], 'thema_gr_liter', 'ml liter milliliter volumen trinken messbecher'],
      ['Teile, Ergänzen, Subtrahieren', [14, 15, 23], [], 'thema_gr_teile', 'halber viertel dreiviertel ergänzen subtrahieren'],
      ['Alles gemischt', [24], []],
    ],
    zt: [
      ['Uhr ablesen', [1, 2, 3, 4, 5], [], 'thema_zt_uhr', 'uhrzeit zeiger halb viertel digital'],
      ['Stunden, Minuten, Sekunden', [6, 7, 8, 21], [], 'thema_zt_einheiten', 'umrechnen sekunden minuten stunden'],
      ['Später und früher', [9, 10, 11, 12, 16], [], 'thema_zt_spaeter', 'uhrzeit vorher nachher in einer stunde'],
      ['Zeitspannen', [13, 14, 15, 17, 18], [], 'thema_zt_spanne', 'wie lange dauer vergangen zeitspanne'],
      ['Anfang, Dauer, Fahrplan', [19, 20, 22, 23], [], 'thema_zt_fahrplan', 'bus zug ankunft abfahrt beginn ende'],
      ['Alles gemischt', [24], []],
    ],
    sa: [
      ['Addieren', [1, 2, 3, 4, 5, 8], [], 'm_schriftlich_plus', 'schriftlich addieren plus übertrag untereinander'],
      ['Mehrere Zahlen addieren', [6, 7], [], 'thema_sa_mehrere', 'schriftlich addieren drei zahlen summanden'],
      ['Subtrahieren', [9, 10, 11, 13, 14, 16], [], 'thema_sa_minus', 'schriftlich subtrahieren minus übertrag'],
      ['Subtrahieren mit Nullen', [12, 15], [], 'thema_sa_nullen', 'schriftlich subtrahieren null minus'],
      ['Fehlende Ziffern', [17, 18], [], 'thema_sa_ziffern', 'lücken klecks ziffer fehlt'],
      ['Überschlag und Sachaufgaben', [19, 21, 22], [], 'thema_sa_sach', 'runden ungefähr textaufgaben einkaufen'],
      ['Alles gemischt', [20, 23, 24], []],
    ],
    sm: [
      ['Mal einstellig', [1, 2, 3, 4, 5, 22], [], 'm_schriftlich_mal', 'schriftlich multiplizieren mal'],
      ['Mal zweistellig', [6, 7, 8, 9, 10, 11, 23], [], 'thema_sm_zwei', 'schriftlich multiplizieren mal zweistellig teilzeilen'],
      ['Geteilt durch einstellig', [13, 14, 15, 16], [], 'thema_sm_geteilt', 'schriftlich dividieren geteilt durch teilen division'],
      ['Geteilt mit Rest', [17, 18, 19], [], 'thema_sm_rest', 'schriftlich dividieren rest teilen division'],
      ['Überschlag und Sachaufgaben', [12, 20, 21], [], 'thema_sm_sach', 'runden ungefähr textaufgaben'],
      ['Alles gemischt', [24], []],
    ],
    rb: [
      ['Gleicher Nenner', [1, 2, 3, 4, 5], [], 'thema_rb_gleich', 'brüche addieren subtrahieren gleichnamig plus minus'],
      ['Gemischte Zahlen', [6, 7], [], 'thema_rb_gemischt', 'gemischte zahl ganze brüche'],
      ['Verschiedene Nenner', [9, 10, 11, 12, 13, 14, 15], [], 'm_brueche_rechnen', 'brüche addieren subtrahieren ungleichnamig hauptnenner erweitern plus minus'],
      ['Brüche multiplizieren', [17, 20], [], 'thema_rb_mal', 'brüche mal multiplizieren'],
      ['Brüche dividieren', [18, 19, 21, 22, 23], [], 'thema_rb_geteilt', 'brüche geteilt dividieren kehrwert'],
      ['Alles gemischt', [8, 16, 24], []],
    ],
    tv: [
      ['Vielfache', [1, 2, 3], [], 'thema_tv_vielfache', 'vielfache einmaleins reihe'],
      ['Teiler', [4, 5, 6, 7], [], 'm_teiler', 'teilbar teilen teilermenge'],
      ['Teilbarkeitsregeln', [9, 10, 11, 12, 13, 14, 15], [], 'thema_tv_regeln', 'teilbar quersumme endziffer durch 2 3 5 9 10'],
      ['Primzahlen', [17, 18, 19], [], 'thema_tv_prim', 'primzahl primfaktoren zerlegen'],
      ['Kleinstes gemeinsames Vielfaches', [20, 21], [], 'thema_tv_kgv', 'kgv'],
      ['Größter gemeinsamer Teiler', [22, 23], [], 'thema_tv_ggt', 'ggt'],
      ['Alles gemischt', [8, 16, 24], []],
    ],
    pr: [
      ['Prozent, Bruch, Kommazahl', [1, 2, 3, 4, 5], [], 'thema_pr_dreifach', 'prozent umwandeln bruch dezimalzahl hundertstel'],
      ['Prozent im Kopf und in Diagrammen', [6, 7], [], 'thema_pr_kreis', 'prozent kreisdiagramm streifen im kopf'],
      ['Prozentwert', [9, 10, 11], [], 'thema_pr_wert', 'prozent berechnen anteil von'],
      ['Prozentsatz', [12, 13], [], 'thema_pr_satz', 'prozent berechnen wie viel prozent anteil'],
      ['Grundwert', [14, 15], [], 'thema_pr_grund', 'prozent berechnen das ganze 100 prozent'],
      ['Rabatt und Mehrwertsteuer', [17, 18, 19, 20, 21, 22, 23], [], 'thema_pr_rabatt', 'sale reduziert mehrwertsteuer preis erhöht skonto'],
      ['Alles gemischt', [8, 16, 24], []],
    ],
    po: [
      ['Potenzen', [1, 2, 3, 4, 6, 7], [], 'm_potenzen', 'hochzahl exponent basis quadratzahl hoch'],
      ['Potenzgesetze', [9, 10, 11, 12, 13], [], 'thema_po_gesetze', 'potenzen multiplizieren dividieren gleiche basis exponent'],
      ['Zehnerpotenzen', [5, 14, 15], [], 'thema_po_zehner', 'zehnerpotenz wissenschaftliche schreibweise große zahlen'],
      ['Wurzeln', [17, 18, 19, 20], [], 'thema_po_wurzel', 'quadratwurzel wurzelziehen kubikwurzel'],
      ['Mit Wurzeln rechnen', [21, 22, 23], [], 'thema_po_wurzelrechnen', 'wurzelgesetze wurzeln multiplizieren zusammenfassen'],
      ['Alles gemischt', [8, 16, 24], []],
    ],
    gm: [
      ['Figuren und Linien', [1, 2, 3, 4, 7], [], 'thema_gm_linien', 'parallel senkrecht gerade strecke strahl figuren viereck'],
      ['Symmetrie und Koordinaten', [5, 6], [], 'thema_gm_symmetrie', 'spiegeln spiegelachse achsensymmetrisch koordinatensystem punkte'],
      ['Winkel messen', [9, 10, 11, 12], [], 'thema_gm_messen', 'winkel geodreieck grad spitz stumpf'],
      ['Winkel berechnen', [13, 14, 15], [], 'thema_gm_winkel', 'scheitelwinkel nebenwinkel stufenwinkel winkel ausrechnen'],
      ['Körper erkennen', [17, 18, 20], [], 'm_koerper', 'ecken kanten flächen zylinder pyramide kugel kegel'],
      ['Würfel und Quader', [19, 21, 22, 23], [], 'thema_gm_wuerfel', 'würfelnetz quadernetz schrägbild volumen'],
      ['Alles gemischt', [8, 16, 24], []],
    ],
    dv: [
      ['Winkel', [1, 2, 4], [], 'thema_dv_winkel', 'winkelsumme dreieck viereck 180 grad 360'],
      ['Besondere Dreiecke und Vierecke', [3, 5, 6, 7], [], 'thema_dv_besondere', 'gleichseitig gleichschenklig raute parallelogramm trapez drachen haus der vierecke'],
      ['Fläche von Dreieck und Viereck', [9, 10, 11, 12, 13], [], 'thema_dv_flaeche', 'flächeninhalt dreieck trapez parallelogramm höhe grundseite'],
      ['Umfang und zusammengesetzte Flächen', [14, 15], [], 'thema_dv_umfang', 'flächeninhalt figuren zerlegen zusammengesetzte figur'],
      ['Kreis', [17, 18, 19, 20], [], 'thema_dv_kreis', 'pi radius durchmesser kreisumfang kreisfläche'],
      ['Kreisteile und Sachaufgaben', [21, 22, 23], [], 'thema_dv_kreisteile', 'kreisausschnitt halbkreis kreisring kreisbogen'],
      ['Alles gemischt', [8, 16, 24], []],
    ],
    ko: [
      ['Volumeneinheiten', [2, 1], [], 'thema_ko_volumen', 'kubikmeter kubikzentimeter liter m3 cm3 umrechnen rauminhalt'],
      ['Ansichten und Netze', [3, 9], [], 'thema_ko_netz', 'netz würfelnetz ansicht von oben vorne schrägbild'],
      ['Quader', [4, 5, 6], [], 'thema_ko_quader', 'volumen oberfläche rauminhalt würfel'],
      ['Prisma und Zylinder', [7, 10, 12, 13, 11, 14], [], 'thema_ko_prisma', 'volumen oberfläche mantel säule dose'],
      ['Pyramide, Kegel, Kugel', [17, 19, 21, 18, 20], [], 'thema_ko_spitz', 'volumen oberfläche spitze körper'],
      ['Zusammengesetzte Körper', [15, 22, 23], [], 'thema_ko_zusammen', 'volumen zusammengesetzt körper zerlegen'],
      ['Alles gemischt', [8, 16, 24], []],
    ],
    da: [
      ['Diagramme und Tabellen lesen', [1, 2, 3, 4, 5, 6, 7], [], 'm_daten', 'säulendiagramm balkendiagramm kreisdiagramm liniendiagramm tabelle'],
      ['Spannweite, Modalwert, Median', [9, 10, 11, 12], [], 'thema_da_median', 'zentralwert maximum minimum rangliste'],
      ['Mittelwert', [13, 14, 15], [], 'thema_da_mittel', 'durchschnitt arithmetisches mittel notendurchschnitt'],
      ['Häufigkeiten', [17, 18, 19], [], 'thema_da_haeufig', 'strichliste absolute relative häufigkeit'],
      ['Streuung', [20, 21], [], 'thema_da_streuung', 'abweichung quartil boxplot streuung'],
      ['Daten beurteilen', [22, 23], [], 'thema_da_urteil', 'manipulation diagramme täuschen bewerten'],
      ['Alles gemischt', [8, 16, 24], []],
    ],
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
