/* Basistraining – Kern (ohne Oberfläche)
 * 47 feine Schritte „Kopfrechnen Plus und Minus“ (Namen: allgemeiner Begriff + Zahlenraum, Stand 22.12.2026) (bis 20: 16, bis 100: 17, bis 1000: 14) mit Rechenstrategien
 * (verliebte Zahlen, Zehnerübergang, fast verdoppeln, + 9 als + 10 − 1, ergänzen statt abziehen, Partner zuerst), Aufgaben-Erzeuger,
 * Kurz-Check (Halbieren mit vorzeitigem Abbruch), Weiter-Check für einen Schritt, Fehleranalyse und Daten fürs Blatt.
 * Ohne Login und ohne gespeicherten Lernstand: Das Gedächtnis steckt im Blatt (QR-Code „Weiter üben“ mit dem Schritt).
 * Ohne DOM, damit derselbe Kern im Schritt-Trainer (lernparcours/index.html), in „Mein Training“ (lernparcours/) und später in Concierge läuft.
 *
 * Aufgabenformat: { t: Text mit genau einem „?“ für die Lücke, l: Lösung, op: '+', '-', 'e' (ergänzen), 'z' (zerlegen), 'h' (halbieren), '3' (drei Zahlen), a, b, k }
 *   „8 + 5 = ?“ · „4 + ? = 10“ · „10 = 4 + ?“ · „Die Hälfte von 14 ist ?“
 * Darstellungen (form): Gleichung, Satz, Pfeilbild, Zahlenmauer, Rechenstrich, Rechenkette – gleiche Rechnung, andere Form.
 * Stand 22.12.2026.
 */
(function (global) {
  'use strict';
  const M = '\u2212';
  const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const zufall = xs => xs[Math.floor(Math.random() * xs.length)];
  const P = (a, b) => ({ a, b, op: '+', t: `${a} + ${b} = ?`, l: a + b });
  const N = (a, b) => ({ a, b, op: '-', t: `${a} ${M} ${b} = ?`, l: a - b });
  const E = (a, c) => ({ a, b: c, op: 'e', t: `${a} + ? = ${c}`, l: c - a });
  const Z = (n, a) => ({ a: n, b: a, op: 'z', t: `${n} = ${a} + ?`, l: n - a });
  const D = (a, b, c) => ({ a, b, c, op: '3', t: `${a} + ${b} + ${c} = ?`, l: a + b + c });
  const H = n => ({ a: n, b: 2, op: 'h', t: `Die Hälfte von ${n} ist ?`, l: n / 2 });
  const E1 = x => x % 10, E2 = x => Math.floor(x / 10) % 10;      // Einer, Zehner
  const halb = p => Math.random() < p;
  // Sachaufgaben: Namen von Kindern und ein Satz mit einer Zahl, die man nicht braucht (in der Hälfte der Aufgaben)
  const NAMEN_M = ['Jonas', 'Emil', 'Ben', 'Noah', 'Can', 'Luis', 'Milan', 'Elias'], NAMEN_W = ['Mia', 'Lea', 'Lina', 'Elif', 'Amira', 'Emma', 'Sophie', 'Hanna'];
  const ablenk = satz => halb(.5) ? ' ' + satz : '';


  // ------------------------------------------------------------ Aufgabenformate (gleiche Rechnung, andere Darstellung)
  // Jede Aufgabe bleibt mathematisch dieselbe (gleiche Lösung l), wird aber anders gezeigt. Genau eine Lücke (null).
  //   gl     Gleichung oder Satz mit Lücke (t mit „?“)
  //   satz   Rechensatz in Worten: „8 mehr als 34 ist ?“, „Das Doppelte von 7 ist ?“
  //   pfeil  Pfeilbild: Zahl → (Rechenzeichen und Zahl) → Zahl; Lücke vorne, hinten oder am Pfeil
  //   mauer  Zahlenmauer (nur plus und minus): jeder Stein ist die Summe der beiden darunter
  //   strich Rechenstrich mit einem Sprung (nur plus und minus)
  //   kette  Rechenkette mit zwei Pfeilen (drei Zahlen; nur auf dem Übungspaket, dort zwei Lücken)
  function form(a, art) {
    const { op } = a, b = a.b;
    if (art === 'gl') return { art: 'gl', t: a.t };
    if (art === 'satz') {
      const t = op === '+' ? (a.a === b ? `Das Doppelte von ${a.a} ist ?` : `${b} mehr als ${a.a} ist ?`)
        : op === '-' ? `${b} weniger als ${a.a} ist ?`
        : op === 'e' ? `Von ${a.a} bis ${b} fehlen ?`
        : op === 'z' ? `${a.a} ist ${b} und ?`
        : op === 'h' ? `Halbiere ${a.a}. Das ergibt ?`
        : op === '·' ? (a.a === 2 ? `Das Doppelte von ${b} ist ?` : a.a === 3 ? `Das Dreifache von ${b} ist ?` : `${a.a}-mal ${b} ist ?`)
        : op === ':' ? (b === 2 ? `Die Hälfte von ${a.a} ist ?` : `${a.a} geteilt durch ${b} ist ?`)
        : op === 'f' ? `${a.a}-mal ? ist ${b}`
        : op === '3' ? `${a.a} und ${b} und ${a.c} sind zusammen ?` : null;
      return t && { art: 'gl', t };
    }
    if (art === 'pfeil') {
      if (op === '+') return a.a === b && halb(.5) ? { art: 'pfeil', von: a.a, lab: { text: 'verdoppeln' }, nach: null } : { art: 'pfeil', von: a.a, lab: { vor: '+ ', wert: b }, nach: null };
      if (op === '-') return halb(.7) ? { art: 'pfeil', von: a.a, lab: { vor: M + ' ', wert: b }, nach: null } : { art: 'pfeil', von: null, lab: { vor: '+ ', wert: b }, nach: a.a };
      if (op === 'e') return { art: 'pfeil', von: a.a, lab: { vor: '+ ', wert: null }, nach: b };
      if (op === 'z') return { art: 'pfeil', von: b, lab: { vor: '+ ', wert: null }, nach: a.a };
      if (op === 'h') return { art: 'pfeil', von: a.a, lab: { text: 'Hälfte' }, nach: null };
      if (op === '·') return { art: 'pfeil', von: a.a, lab: { vor: '· ', wert: b }, nach: null };
      if (op === ':') return { art: 'pfeil', von: a.a, lab: { vor: ': ', wert: b }, nach: null };
      if (op === 'f') return { art: 'pfeil', von: a.a, lab: { vor: '· ', wert: null }, nach: b };
      return null;
    }
    if (art === 'mauer') {
      if (op === '+') {
        if (a.a >= 2 && b >= 2 && halb(.6)) { const y = R(1, Math.min(a.a, b) - 1); return { art: 'mauer', reihen: [[null], [a.a, b], [a.a - y, y, b - y]] }; }
        return { art: 'mauer', reihen: [[null], [a.a, b]] };
      }
      if (op === '-') return { art: 'mauer', reihen: [[a.a], halb(.5) ? [b, null] : [null, b]] };
      if (op === 'e') return { art: 'mauer', reihen: [[b], halb(.5) ? [a.a, null] : [null, a.a]] };
      if (op === 'z') return { art: 'mauer', reihen: [[a.a], halb(.5) ? [b, null] : [null, b]] };
      return null;
    }
    if (art === 'strich') {
      if (op === '+') return { art: 'strich', links: a.a, lab: { vor: '+ ', wert: b }, rechts: null, r: 1 };
      if (op === '-') return { art: 'strich', links: null, lab: { vor: M + ' ', wert: b }, rechts: a.a, r: -1 };
      if (op === 'e') return { art: 'strich', links: a.a, lab: { vor: '+ ', wert: null }, rechts: b, r: 1 };
      if (op === 'z') return { art: 'strich', links: b, lab: { vor: '+ ', wert: null }, rechts: a.a, r: 1 };
      return null;
    }
    if (art === 'dreieck') {
      // Rechendreieck: innen drei Zahlen (oben, links unten, rechts unten), außen an jeder Seite die Summe bzw. das Produkt
      // der beiden Zahlen an dieser Seite: links = oben ∘ links unten, rechts = oben ∘ rechts unten, unten = links unten ∘ rechts unten
      const mal = ['·', ':', 'f'].includes(op), v = (x, y) => mal ? x * y : x + y;
      let o, lu, z, links;
      if (op === '+' || op === '·') { o = a.a; lu = b; links = null; }
      else if (op === 'e') { o = a.a; lu = null; links = b; }
      else if (op === 'z') { o = b; lu = null; links = a.a; }
      else if (op === '-') { o = b; lu = null; links = a.a; }
      else if (op === 'f') { o = a.a; lu = null; links = b; }
      else if (op === ':') { o = b; lu = null; links = a.a; }
      else return null;
      const wLu = lu == null ? a.l : lu;
      const hoch = mal ? Math.max(3, Math.min(o, wLu, 9)) : Math.max(2, Math.min(o, wLu));
      for (let v = 0; v < 12; v++) { z = R(mal ? 2 : 1, hoch); if (z !== o && z !== wLu) break; }   // keine doppelten Zahlen im Dreieck
      return { art: 'dreieck', mal, innen: [o, lu, z], aussen: [links, v(o, z), v(wLu, z)] };
    }
    if (art === 'kette') return op === '3' ? { art: 'kette', von: a.a, labs: [{ vor: '+ ', wert: b }, { vor: '+ ', wert: a.c }], werte: [a.a + b, a.l] } : null;
    return null;
  }

  // ------------------------------------------------------------ Fabrik: ein Thema aus Stufen, Schritten und Levels
  // def: id (Schlüssel-Präfix der Schritte, z. B. 'pm' → pm1 … pm47), lkey (Präfix der Level), name, stufen, liste(G), levels, erste (erste Probe im Check In), fehlerMuster
  function bauThema(def) {
  const STUFEN = def.stufen;
  const G = [];
  const LISTE = def.liste(G), BASIS = LISTE.length; LISTE.push(...((global.BT_MEHR || {})[def.id] || []));   // spätere Ergänzungen: themen_mehr.js, immer hinten angehängt
  G.push(...LISTE.map(x => x[3]));
  const SCHRITTE = LISTE.map(([name, stufe, tipp, , faktor], i) => ({ k: def.id + (i + 1), nr: i + 1, name, stufe, tipp, faktor: faktor || 1 }));
  const IDX = Object.fromEntries(SCHRITTE.map((s, i) => [s.k, i]));
  // Drei Level zum Selbst-Auswählen, nach Schwierigkeit (nicht nach Zahlenraum) zusammengefasst
  const LEVELS = def.levels.map((l, i) => ({ ...l, k: def.lkey + l.nr, typ: 'level', schritte: [...l.schritte.map(n => def.id + n), ...(i === def.levels.length - 1 ? SCHRITTE.slice(BASIS).map(s => s.k) : [])], titel: l.name,
    untertitel: `${l.schritte.length} Übungsarten gemischt` }));
  SCHRITTE.forEach(s => { s.typ = 'schritt'; s.titel = `Schritt ${s.nr}: ${s.name}`; s.untertitel = `${STUFEN[s.stufe].name} · ${STUFEN[s.stufe].bereich}`;
    s.level = LEVELS.findIndex(l => l.schritte.includes(s.k)); });
  const LIDX = Object.fromEntries(LEVELS.map((l, i) => [l.k, i]));
  const istLevel = k => Object.prototype.hasOwnProperty.call(LIDX, k);
  const schritt = k => istLevel(k) ? LEVELS[LIDX[k]] : SCHRITTE[IDX[k]];
  const grenze = k => STUFEN[SCHRITTE[IDX[k]].stufe].grenze * SCHRITTE[IDX[k]].faktor;   // nur für Schritte
  // Lesezeit kommt immer obendrauf: 0,7 s je Wort der Aufgabe (ab dem dritten Wort; langsames Lesen, rund 85 Wörter in der Minute),
  // bei der ersten Aufgabe einer Probe auch für die Anweisung darüber, die danach gleich bleibt
  const woerter = t => (String(t).match(/[A-Za-zÄÖÜäöüß]{3,}|\d+(?:[.,:]\d+)?/g) || []);
  const lese = (a, erste) => { const w = /[A-Za-zÄÖÜäöüß]{3,}/.test(a.t) ? woerter(a.t).length : 0;
    const jedesMal = erste || (a.g && a.g.bild.art === 'kauf');   // beim Wechselgeld steht die Geschichte in der Anweisung
    return 700 * Math.max(0, w - 2) + (a.treppe ? 1200 * a.treppe.reduce((n, z) => n + z.z.length, 0) : 0) + (jedesMal && global.BT_AUFTRAG ? 700 * Math.max(0, woerter(global.BT_AUFTRAG(a).lang).length - 2) : 0); };
  const grenzeA = (a, erste) => grenze(a.k) + lese(a, erste);
  // Tempo zählt nur beim Kopfrechnen (def.kopf). Überall sonst darf das Kind auf Papier rechnen: Dann zählt nur, ob es richtig ist.
  const tempo = antworten => !def.kopf ? 0 : median(antworten.map((a, i) => a.ms / grenzeA(a, i === 0)));   // ≤ 1 = flott genug (je Aufgabe an ihrem Schritt und ihrer Textlänge gemessen)

  // online = true: Fassung für den Bildschirm (themen_online.js). Alles ist dort ohne Papier lösbar; das Übungspaket nimmt immer die Fassung aus der Liste oben.
  function aufgabe(k, vermeiden, online) {
    if (istLevel(k)) return aufgabe(zufall(LEVELS[LIDX[k]].schritte), vermeiden, online);
    let a, n = 0, neu = G[IDX[k]]; const O = online && global.BT_ONLINE;
    if (O && O[k]) neu = () => ({ ...O[k](), online: true });
    else if (O && istGemischt(k)) { const S = SCHRITTE[IDX[k]], xs = SCHRITTE.filter(s => s.stufe === S.stufe && s.nr < S.nr && !istGemischt(s.k)).map(s => s.k); if (xs.some(x => O[x])) neu = () => ({ ...aufgabe(zufall(xs), vermeiden, true), online: true }); }
    do { a = neu(); n++; } while (vermeiden && vermeiden.has(a.key || a.t) && n < (def.neu ? 8 : 40));
    if (O && global.BT_TIPPEN) a = global.BT_TIPPEN(a);   // „Nummer ?“ und Zahlen zur Auswahl: antippen statt eintippen
    a.k = k;
    return a;
  }
  function aufgaben(k, anzahl, online) {
    const schon = new Set(), out = [];
    for (let i = 0; i < anzahl; i++) { const a = aufgabe(k, schon, online); schon.add(a.key || a.t); out.push(a); }
    return out;
  }
  // Text vor und nach der Lücke (für Bildschirm und Blatt)
  function teile(a) { const i = a.t.lastIndexOf('?');   // die Lücke ist das letzte „?“ (Sachaufgaben haben vorher eine Frage)
    let vor = a.t.slice(0, i), nach = a.t.slice(i + 1), m;
    // Lücke im Bruch: unter = Nenner unter der Lücke (?/8), ueber = Zähler über der Lücke (3/?)
    if ((m = nach.match(/^\/(\d+)/))) return { vor: vor.trimEnd(), nach: nach.slice(m[0].length).trimStart(), unter: m[1] };
    if ((m = vor.match(/(\d+)\/$/))) return { vor: vor.slice(0, -m[0].length).trimEnd(), nach: nach.trimStart(), ueber: m[1] };
    return { vor: vor.trimEnd(), nach: nach.trimStart() }; }

  // ------------------------------------------------------------ Hilfen
  const median = xs => { if (!xs.length) return 0; const s = [...xs].sort((x, y) => x - y), m = s.length >> 1; return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2; };
  const gueltig = k => typeof k === 'string' && (Object.prototype.hasOwnProperty.call(IDX, k) || istLevel(k));
  const liste = k => istLevel(k) ? LEVELS : SCHRITTE, pos = k => istLevel(k) ? LIDX[k] : IDX[k];
  const naechster = k => liste(k)[Math.min(pos(k) + 1, liste(k).length - 1)].k;
  const voriger = k => liste(k)[Math.max(pos(k) - 1, 0)].k;
  const istLetzter = k => pos(k) === liste(k).length - 1, istErster = k => pos(k) === 0;

  // ------------------------------------------------------------ Kurz-Check: Halbieren
  // Gesucht ist der erste Schritt, der noch nicht sitzt. Erste Probe bei Schritt 11 (Plus mit Zehnerübergang bis 20),
  // danach wird der offene Bereich immer halbiert. Je Probe höchstens 4 Aufgaben:
  //   nach 2 Fehlern      → nicht bestanden, sofort weiter (eine Probe ist dann nicht mehr zu schaffen)
  //   3 richtig und flott → bestanden, die vierte Aufgabe entfällt (Tempo nur beim Kopfrechnen, siehe tempo)
  //   sonst nach 4 Aufgaben: mindestens 3 richtig und Median unter der Grenze
  // Schwaches Kind: etwa 4–5 Proben à 2 Aufgaben (8–10 leichte Aufgaben). Starkes Kind: etwa 5–6 Proben à 3 Aufgaben.
  const JE_PROBE = 4, ERSTE_PROBE = def.erste;
  function checkStart() { return { lo: -1, hi: BASIS, i: ERSTE_PROBE, ergebnisse: {}, falsch: [], fertig: false, start: null }; }
  const probeSchritt = c => SCHRITTE[c.i].k;
  function checkAufgaben(c) { return aufgaben(probeSchritt(c), JE_PROBE, true); }
  // Darf die Probe schon enden? (nach jeder Antwort aufrufen)
  function probeEntschieden(c, antworten) {
    const f = antworten.filter(a => !a.richtig).length, r = antworten.length - f;
    if (f >= 2) return true;
    if (r >= 3 && f === 0 && tempo(antworten) <= 1) return true;
    return antworten.length >= JE_PROBE;
  }
  function checkAuswerten(c, antworten) {
    const k = probeSchritt(c);
    const richtig = antworten.filter(a => a.richtig).length, falsch = antworten.length - richtig;
    const med = median(antworten.map(a => a.ms));
    const genug = falsch <= 1 && richtig >= 3;
    const bestanden = genug && tempo(antworten) <= 1;
    c.ergebnisse[k] = { richtig, von: antworten.length, median: Math.round(med), bestanden, langsam: genug && !bestanden };
    c.falsch.push(...antworten.filter(a => !a.richtig));
    if (bestanden) c.lo = c.i; else c.hi = c.i;
    if (c.hi - c.lo <= 1) return fertig(c, SCHRITTE[Math.min(c.hi, BASIS - 1)].k);
    c.i = Math.floor((c.lo + c.hi) / 2);
    return c;
  }
  function fertig(c, start) {
    c.fertig = true; c.start = start; c.alles = c.hi >= BASIS;
    const alle = Object.values(c.ergebnisse);
    c.richtig = alle.reduce((s, e) => s + e.richtig, 0); c.von = alle.reduce((s, e) => s + e.von, 0);
    c.langsam = !!(c.ergebnisse[start] && c.ergebnisse[start].langsam);
    return c;
  }

  // ------------------------------------------------------------ Neueinschätzung (QR-Code auf den Blättern)
  // Kürzer als der Check In: startet bei dem Schritt, der gerade geübt wird, und geht schrittweise hoch oder runter.
  // Gleiche Proben wie im Check In (höchstens 4 Aufgaben, nach 2 Fehlern Schluss, 3 flott richtig = bestanden).
  //   bestanden → einen Schritt höher probieren; nicht bestanden → einen tiefer.
  //   Ende, sobald die Richtung wechselt, nach höchstens 4 Proben oder am Rand.
  // Ergebnis: der erste Schritt, der noch nicht sitzt (weiter / bleiben / zurück gegenüber dem bisherigen Schritt).
  const NEU_PROBEN = 4;
  function neuStart(k) {
    const s = istLevel(k) ? LEVELS[LIDX[k]].schritte.find(x => !istGemischt(x)) : k;
    return { i: IDX[s], von: IDX[s], richtung: 0, proben: 0, ergebnisse: {}, falsch: [], fertig: false, start: null };
  }
  function neuAuswerten(c, antworten) {
    const k = SCHRITTE[c.i].k;
    const richtig = antworten.filter(a => a.richtig).length, falsch = antworten.length - richtig;
    const genug = falsch <= 1 && richtig >= 3, bestanden = genug && tempo(antworten) <= 1;
    c.ergebnisse[k] = { richtig, von: antworten.length, bestanden, langsam: genug && !bestanden };
    c.falsch.push(...antworten.filter(a => !a.richtig)); c.proben++;
    const ende = i => { c.fertig = true; c.i = Math.max(0, Math.min(BASIS - 1, i)); c.start = SCHRITTE[c.i].k;
      const alle = Object.values(c.ergebnisse); c.richtig = alle.reduce((x, e) => x + e.richtig, 0); c.von = alle.reduce((x, e) => x + e.von, 0);
      c.ergebnis = c.i > c.von_i ? 'weiter' : c.i < c.von_i ? 'zurueck' : 'bleiben'; c.langsam = !!(c.ergebnisse[c.start] && c.ergebnisse[c.start].langsam);
      c.alles = bestanden && c.i === BASIS - 1; return c; };
    c.von_i = c.von;
    if (bestanden) {
      if (c.richtung === -1 || c.i === BASIS - 1) return ende(c.richtung === -1 ? c.i + 1 : c.i);
      if (c.proben >= NEU_PROBEN) return ende(c.i + 1);
      c.richtung = 1; c.i++;
    } else {
      if (c.richtung === 1 || c.i === 0 || c.proben >= NEU_PROBEN) return ende(c.i);
      c.richtung = -1; c.i--;
    }
    return c;
  }

  // ------------------------------------------------------------ Weiter-Check (QR-Code auf dem Blatt)
  // 8 Aufgaben aus dem Schritt des Blatts.
  //   sitzt:        mindestens 7 richtig und schnell genug → nächster Schritt
  //   wackelt:      mindestens 5 richtig (oder richtig, aber langsam) → derselbe Schritt, neue Aufgaben
  //   klappt nicht: 4 Fehler → ein Schritt zurück; der Check endet dann sofort
  const WEITER_N = 8, WEITER_STOPP = 4;
  function weiterAufgaben(k) { return aufgaben(k, WEITER_N); }
  function weiterEntschieden(antworten) { return antworten.filter(a => !a.richtig).length >= WEITER_STOPP || antworten.length >= WEITER_N; }
  function weiterAuswerten(k, antworten) {
    const r = antworten.filter(a => a.richtig), richtig = r.length, falsch = antworten.length - richtig;
    const schnell = richtig > 0 && tempo(r) <= 1;
    let ergebnis, ziel;
    if (falsch >= WEITER_STOPP) { ergebnis = istErster(k) ? 'bleiben' : 'zurueck'; ziel = voriger(k); }
    else if (richtig >= WEITER_N - 1 && schnell) { ergebnis = istLetzter(k) ? 'alles' : 'weiter'; ziel = naechster(k); }
    else { ergebnis = 'bleiben'; ziel = k; }
    return { ergebnis, ziel, richtig, von: antworten.length, langsam: richtig >= WEITER_N - 1 && !schnell,
      falsch: antworten.filter(a => !a.richtig), hinweise: fehlerMuster(antworten) };
  }

  // ------------------------------------------------------------ Check Out (Fitness-Test für ein Level, 3 Minuten)
  // Aufgaben aus allen Übungsarten des Levels (ohne die gemischten) in gemischter Runde, jede Art kommt reihum dran.
  // Keine Rückmeldung. Ende nach 3 Minuten, oder vorher nach 5 Fehlern in Folge (dann ist das Level noch zu schwer).
  // Fitness 0–100 aus drei Teilen:
  //   Genauigkeit (45 %): Anteil richtiger Aufgaben
  //   Tempo (35 %):       je richtige Aufgabe Zeit im Verhältnis zur Grenze ihres Schritts; bis zur Grenze volle Punkte, ab doppelter Zeit keine
  //   Menge (20 %):       geschaffte Aufgaben im Verhältnis zu dem, was ein flottes Kind in 3 Minuten schafft
  // Unter 90 % richtig höchstens 79 (fast fit), unter 80 % richtig höchstens 59 (Übungsbedarf).
  //   ab 80: fit, kein Übungsbedarf · 60–79: fast fit, gezielt üben · unter 60: Übungsbedarf
  const OUT_MS = 180000, OUT_SERIE = 5;
  const istGemischt = k => /^Gemischt/.test(SCHRITTE[IDX[k]].name);
  const outArten = level => LEVELS[level].schritte.filter(k => !istGemischt(k));
  function checkOutAufgaben(level, anzahl = 90) {      // genug für 3 Minuten; reihum, jede Runde neu gemischt
    const arten = outArten(level), out = [], schon = new Set();
    while (out.length < anzahl) {
      const runde = arten.map(k => [Math.random(), k]).sort((x, y) => x[0] - y[0]).map(x => x[1]);
      runde.forEach(k => { const a = aufgabe(k, schon); schon.add(a.key || a.t); out.push(a); });
    }
    return out.slice(0, anzahl);
  }
  function checkOutEntschieden(antworten) {            // 5 Fehler in Folge
    if (antworten.length < OUT_SERIE) return false;
    return antworten.slice(-OUT_SERIE).every(a => !a.richtig);
  }
  function checkOutAuswerten(level, antworten, dauerMs) {
    const n = antworten.length, r = antworten.filter(a => a.richtig), richtig = r.length;
    const genau = n ? richtig / n : 0;
    const gesehen = new Set(), neu = new Set(antworten.filter(a => !gesehen.has(a.k) && gesehen.add(a.k))), erste = a => neu.has(a);   // je Übungsart wird die Anweisung einmal gelesen
    const tempoPunkte = r.length ? r.reduce((s, a) => s + Math.max(0, Math.min(1, 2 - a.ms / grenzeA(a, erste(a)))), 0) / r.length : 0;
    const arten = outArten(level);
    const sollJeAufgabe = n ? antworten.reduce((s, a) => s + grenzeA(a, erste(a)), 0) / n : arten.reduce((s, k) => s + grenze(k), 0) / arten.length;     // ms, die ein flottes Kind im Schnitt braucht
    const soll = OUT_MS / sollJeAufgabe;
    const menge = Math.min(1, n / soll);
    let fitness = Math.round(100 * (.45 * genau + .35 * tempoPunkte + .2 * menge));
    if (genau < .9) fitness = Math.min(fitness, 79);      // mehr als jede zehnte falsch: höchstens „fast fit“
    if (genau < .8) fitness = Math.min(fitness, 59);      // mehr als jede fünfte falsch: Übungsbedarf
    const abbruch = checkOutEntschieden(antworten) && (dauerMs || 0) < OUT_MS - 500;
    if (abbruch) fitness = Math.min(fitness, 30);
    const urteil = fitness >= 80 ? 'fit' : fitness >= 60 ? 'fast' : 'ueben';
    // je Übungsart: wackelt, wenn ein Fehler dabei war oder sie im Schnitt deutlich zu lange gedauert hat
    const proArt = arten.map(k => {
      const as = antworten.filter(a => a.k === k), rs = as.filter(a => a.richtig);
      const zeit = rs.length ? median(rs.map(a => a.ms / grenzeA(a, erste(a)))) : null;
      return { k, gesehen: as.length, richtig: rs.length, langsam: zeit !== null && zeit > 1.5, sitzt: as.length > 0 && rs.length === as.length && !(zeit > 1.5) };
    });
    const msJe = n ? Math.round(antworten.reduce((s, a) => s + a.ms, 0) / n) : 0;
    return { level, fitness, urteil, abbruch, anzahl: n, richtig, genau, tempo: tempoPunkte, menge, msJe, proArt,
      offen: proArt.filter(x => x.gesehen && !x.sitzt).map(x => x.k), hinweise: fehlerMuster(antworten), falsch: antworten.filter(a => !a.richtig) };
  }

  const fehlerMuster = ergebnisse => def.fehlerMuster(ergebnisse);

  // ------------------------------------------------------------ Übungsblatt
  // 6 Päckchen à 7 aus dem Schritt + 3 Päckchen à 4 „Weißt du noch?“:
  // zuerst bis zu 4 Aufgaben, die im Check falsch waren (aus diesem oder einem leichteren Schritt), dann die drei Schritte darunter.
  // Platzhalteraufgabe: dieselbe Rechnung, aber die Lücke steht an der zweiten Zahl (27 + ? = 35, 42 − ? = 35, 6 · ? = 42)
  const platz = a => a.op === '+' && a.a !== a.b ? { ...a, op: 'e', b: a.l, t: `${a.a} + ? = ${a.l}`, l: a.b }
    : a.op === '-' ? { ...a, op: 'm', t: `${a.a} ${M} ? = ${a.l}`, l: a.b }
    : a.op === '·' ? { ...a, op: 'f', b: a.l, t: `${a.a} · ? = ${a.l}`, l: a.b }
    : a.op === ':' ? { ...a, op: 'g', t: `${a.a} : ? = ${a.l}`, l: a.b } : null;
  const mitPlatzhaltern = haupt => haupt.map((p, i) => i < haupt.length - 2 || p.filter(platz).length < p.length ? p : p.map(platz));
  // plan (vom Blatt-Layout): { paeckchen, je, wdh, wdhJe } – so viele Päckchen und Aufgaben, wie auf die Seite passen.
  // Ohne plan: 6 Päckchen à je (Standard je nach Art) und 3 Päckchen zur Wiederholung. je im Ergebnis = Standard.
  const gruppe = a => a.auf ? (a.gr || a.kurz) + (a.fig ? '|bild' : '') /* mit und ohne Zeichnung nie im selben Päckchen */ : a.op === 'nz' ? a.schritt + '|' + a.t.endsWith('?') : a.op === 'rd' ? a.schritt : '';
  const gleichArt = (p, neu) => { let a = neu(), notfalls = null; if (!p.length) return a; const g = gruppe(p[0]);
    // neue Themen: dieselbe Anweisung im ganzen Päckchen (Pflicht), möglichst keine Aufgabe doppelt
    for (let v = 0; v < (def.neu ? 400 : 80); v++, a = neu()) { if (gruppe(a) !== g) continue; if (!def.neu || !p.some(x => x.key === a.key)) return a; notfalls = notfalls || a; }
    if (!notfalls && def.neu) for (let v = 0; v < 400 && gruppe(a) !== g; v++) a = aufgabe(p[0].k);   // Art ausgeschöpft: Aufgaben dürfen wiederkehren
    return notfalls || a; };
  // neue Themen: lange Sachaufgaben und kurze Aufgaben nie auf derselben Seite (verschiedene Darstellung)
  const istSach = a => !a.sch && !a.uhr && !a.g && !a.fig && a.op !== 'zs' && a.t.length > 45, passtZu = (probe, a) => !def.neu || istSach(probe) === istSach(a);
  function blatt(k, falsch0, plan = {}) {
    const falsch = (falsch0 || []).map(e => e.online ? aufgabe(e.k) : e);   // Fehler aus einer Online-Aufgabe: im Paket kommt eine Papier-Aufgabe derselben Übungsart
    if (istLevel(k)) return blattLevel(k, falsch, plan);
    const haupt = [], schon = new Set();
    const lang = istSach;   // lange Textaufgaben (Sachaufgaben)
    const probe = aufgabe(k), std = probe.op === 'zs' ? 4 : probe.uhr || probe.fig ? 3 : /\d\/|\/\d/.test(probe.t) && def.neu ? 5 : probe.sch ? schJe(probe, k) : probe.g ? 5 : lang(probe) ? 4 : 7;   // Zahlenstrahl und Geld-Bilder brauchen höhere Zeilen
    const je = plan.je || std, P = plan.paeckchen ?? 6, W = plan.wdh ?? 3, wdhJe = plan.wdhJe || (probe.sch ? 1 : 4);
    for (let i = 0; i < P; i++) { const p = []; for (let j = 0; j < je; j++) { const a = gleichArt(p, () => aufgabe(k, schon)); schon.add(a.key || a.t); p.push(a); } haupt.push(p); }
    const unten = [1, 2, 3].map(d => IDX[k] - d).filter(i => i >= 0).map(i => SCHRITTE[i].k).filter(x => passtZu(probe, aufgabe(x)));
    const pool = (falsch || []).filter(e => IDX[e.k] <= IDX[k] && !schon.has(e.key || e.t) && passtZu(probe, e)).slice(0, 4).map(e => ({ ...e })).sort((x, y) => IDX[x.k] - IDX[y.k]);
    pool.forEach(e => schon.add(e.key || e.t));
    // jedes Wiederholungs-Päckchen hat eine Übungsart (gleich gebaute Aufgaben stehen sauber untereinander); Fehler aus dem Check zuerst
    const wdh = [];
    for (let i = 0; i < W; i++) {
      const art = pool.length ? pool[0].k : unten.length ? unten[i % unten.length] : k, p = [];
      while (pool.length && pool[0].k === art && p.length < wdhJe && (!def.neu || !p.length || gruppe(pool[0]) === gruppe(p[0]))) p.push(pool.shift());
      while (p.length < wdhJe) { const a = probe.sch ? aufgabe(art, schon) : gleichArt(p, () => ohneStrahl(() => aufgabe(art, schon), schon)); schon.add(a.key || a.t); p.push(a); }
      wdh.push(p);
    }
    return { schritt: schritt(k), haupt: mitPlatzhaltern(haupt), wdh, je: std, wdhJe: probe.sch ? 1 : 4 };
  }

  // „Weißt du noch?“ hat niedrige Zeilen: dort keine Zahlenstrahl-Aufgaben (wenn es sich vermeiden lässt)
  const hoch = a => a.op === 'zs' || !!a.uhr || !!a.sch || !!a.fig;
  const flach = x => !Array.from({ length: def.neu ? 14 : 1 }, () => aufgabe(x)).some(hoch);   // neue Themen: Übungsart ganz ohne Zeichnungen
  // schriftliche Aufgaben: bis drei Karo-Zeilen drei Aufgaben je Päckchen, sonst zwei
  const schZeilen = a => a.sch ? a.sch.zeilen.length + (a.sch.pdfLeer || 0) : 1;
  const schJe = (a, k) => (k && istGemischt(k)) || schZeilen(a) > 3 ? 2 : 3;
  // Notfalls eine niedrige Übungsart aus dem Thema (bei Zeit sind die ersten Schritte alle mit Uhr)
  const niedrig = () => SCHRITTE.filter(x => !istGemischt(x.k) && !hoch(aufgabe(x.k))).map(x => x.k);
  const ohneStrahl = (gen, schon) => { let a; for (let v = 0; v < 15; v++) { a = gen(); if (!hoch(a) || def.neu) return a; } const n = niedrig(); return n.length ? aufgabe(zufall(n.slice(0, 2)), schon) : a; };
  function blattLevel(k, falsch, plan = {}) {
    const L = LEVELS[LIDX[k]], schon = new Set(), P = plan.paeckchen ?? 6, W = plan.wdh ?? 3;
    const mischen = xs => xs.map(x => [Math.random(), x]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
    // Runden mit allen Übungsarten in gemischter Reihenfolge: so kommen auf jeder Seite verschiedene Arten vor
    const reihum = xs => { const out = []; while (out.length < P) out.push(...mischen(xs)); return out.slice(0, P); };
    // Zahlenstrahl-Aufgaben brauchen höhere Zeilen; im gemischten Paket der Stufe deshalb nur die anderen Übungsarten
    const arten = L.schritte.filter(x => !istGemischt(x) && flach(x) && !(def.neu && istSach(aufgabe(x))));
    // zu wenige niedrige Übungsarten (Zeit, Stufe 1): dann Päckchen mit je drei Uhren
    const uhren = L.schritte.filter(x => !istGemischt(x) && hoch(aufgabe(x)) && (def.neu || aufgabe(x).t.startsWith('?')));
    const mitSch = L.schritte.some(x => aufgabe(x).sch);
    const fuell = (x, je) => { const p = []; for (let j = 0; j < je; j++) { const a = gleichArt(p, () => aufgabe(x, schon)); schon.add(a.key || a.t); p.push(a); } return p; };
    const std = mitSch ? 2 : arten.length >= (def.neu ? 3 : 4) ? (def.neu && /\//.test(aufgabe(arten[0]).t) ? 5 : 7) : 3;
    const haupt = mitSch ? reihum(L.schritte.filter(x => !istGemischt(x))).map(x => fuell(x, aufgabe(x).sch ? (plan.je || 2) : (plan.jePlain || 4)))
      : arten.length >= (def.neu ? 3 : 4) ? reihum(arten).map(x => fuell(x, plan.je || 7))
      : Array.from({ length: P }, (_, i) => fuell(uhren[i % uhren.length], plan.je || 3));
    const unten = LIDX[k] > 0 ? LEVELS[LIDX[k] - 1].k : k, wdhJe = plan.wdhJe || (mitSch ? 1 : 4);
    const pool = (falsch || []).filter(e => !schon.has(e.key || e.t) && !(def.neu && istSach(e))).slice(0, 4).map(e => ({ ...e })); pool.forEach(e => schon.add(e.key || e.t));
    const wdh = [];
    const untenArten = (LIDX[k] > 0 ? LEVELS[LIDX[k] - 1].schritte : L.schritte).filter(x => !istGemischt(x) && (mitSch || flach(x)) && !(def.neu && istSach(aufgabe(x))));
    pool.sort((x, y) => IDX[x.k] - IDX[y.k]);
    for (let i = 0; i < W; i++) { const art = pool.length ? pool[0].k : zufall(untenArten.length ? untenArten : [unten]), p = [];
      while (pool.length && pool[0].k === art && p.length < wdhJe && (!def.neu || !p.length || gruppe(pool[0]) === gruppe(p[0]))) p.push(pool.shift());
      while (p.length < wdhJe) { const a = mitSch ? aufgabe(art, schon) : gleichArt(p, () => ohneStrahl(() => aufgabe(art, schon), schon)); schon.add(a.key || a.t); p.push(a); }
      wdh.push(p); }
    return { schritt: L, haupt: mitPlatzhaltern(haupt), wdh, je: std, wdhJe: mitSch ? 1 : 4 };
  }

  // Formatseiten des Übungspakets: n Aufgaben im gewünschten Format (passt es nicht, wird es übersprungen)
  function formAufgaben(k, art, n) {
    const out = [], schon = new Set();
    for (let v = 0; v < 400 && out.length < n; v++) {
      const a = aufgabe(k, schon), f = form(a, art);
      if (f) { schon.add(a.key || a.t); out.push({ ...a, f }); }
    }
    return out;
  }
  const formPasst = (k, art) => formAufgaben(k, art, 3).length >= 3;

  return {
    ID: def.id, NAME: def.name, KURZ: def.kurz, KOMMA: !!def.komma, MINUS: !!def.minus, form, formAufgaben, formPasst,
    kopf: !!def.kopf, M, STUFEN, SCHRITTE, LEVELS, istLevel, schritt, grenze, tempo, gueltig, aufgabe, aufgaben, teile, median, naechster, voriger,
    JE_PROBE, checkStart, checkAufgaben, probeEntschieden, checkAuswerten, probeSchritt, neuStart, neuAuswerten,
    WEITER_N, weiterAufgaben, weiterEntschieden, weiterAuswerten, OUT_MS, checkOutAufgaben, checkOutEntschieden, checkOutAuswerten, fehlerMuster, blatt,
  };
  }

  // ------------------------------------------------------------ Fehleranalyse
  function fehlerPM(ergebnisse) {
    const f = ergebnisse.filter(e => !e.richtig && e.antwort !== null && e.antwort !== undefined && e.antwort !== '');
    const zaehl = { eins: 0, zehn: 0, zeichen: 0, uebergang: 0 };
    f.forEach(e => {
      const d = e.antwort - e.l;
      if (Math.abs(d) === 1) zaehl.eins++;
      if (Math.abs(d) === 10 || Math.abs(d) === 100) zaehl.zehn++;
      if (e.op === '-' && e.antwort === e.a + e.b) zaehl.zeichen++;
      if (e.op === 'e' && e.antwort === e.a + e.b) zaehl.zeichen++;
      if (e.op === '+' && E1(e.a) + E1(e.b) >= 10 && d === -10) zaehl.uebergang++;
    });
    const h = [];
    if (zaehl.zeichen >= 1) h.push({ art: 'zeichen', text: 'Schau genau hin: Musst du plus rechnen, minus rechnen oder ergänzen?' });
    if (zaehl.eins >= 2) h.push({ art: 'zaehlen', text: 'Oft lagst du genau um 1 daneben. Das passiert beim Abzählen. Rechne lieber erst bis zum Zehner, dann weiter.' });
    if (zaehl.uebergang >= 1 || zaehl.zehn >= 2) h.push({ art: 'zehner', text: 'Beim Zehner ist etwas verrutscht. Über den Zehner kommt ein Zehner dazu (oder weg).' });
    return h.slice(0, 2);
  }


  // ------------------------------------------------------------ Thema 1: Kopfrechnen Plus und Minus (47 Schritte, Level l1–l3)
  const PM = bauThema({ id: 'pm', lkey: 'l', kopf: true, name: 'Kopfrechnen: Plus und Minus', kurz: ['Kopfrechnen:', 'Plus und Minus'], erste: 10, fehlerMuster: fehlerPM,
    stufen: [
    { name: 'Stufe 1', bereich: 'bis 20', grenze: 4000 },
    { name: 'Stufe 2', bereich: 'bis 100', grenze: 6500 },
    { name: 'Stufe 3', bereich: 'bis 1000', grenze: 9000 },
  ],
  // [Name, Stufe, Tipp (Rechenweg, der das Rechnen erleichtert), Erzeuger, Zeitfaktor]
    liste: G => [
    // ---------- bis 20
    ['Zahlzerlegung bis 6', 0, 'Stell dir die Zahl als Punkte vor und teile sie in zwei Gruppen.', () => { const n = R(3, 6); return Z(n, R(1, n - 1)); }],
    ['Zahlzerlegung bis 10', 0, 'Teile die Zahl in zwei Gruppen. Bei der 10 helfen dir die verliebten Zahlen.', () => { const n = R(7, 10); return Z(n, R(1, n - 1)); }],
    ['Plus bis 10', 0, 'Tauschaufgabe: Fang mit der großen Zahl an. 2 + 7 = 7 + 2', () => { const a = R(1, 9); return P(a, R(1, 10 - a)); }],
    ['Minus bis 10', 0, 'Denk an die Plusaufgabe: 9 − 4 = 5, weil 4 + 5 = 9.', () => { const a = R(2, 10); return N(a, R(1, a - 1)); }],
    ['Verliebte Zahlen bis 10', 0, 'Verliebte Zahlen ergeben zusammen 10: 1 + 9; 2 + 8; 3 + 7; 4 + 6; 5 + 5', () =>
      halb(.6) ? E(R(1, 9), 10) : Z(10, R(1, 9))],
    ['Gemischt bis 10', 0, 'Plus, minus oder ergänzen? Schau genau auf die Aufgabe.', () => { const r = Math.random();
      if (r < .35) return G[2](); if (r < .7) return G[3](); const a = R(1, 7); return E(a, R(a + 1, 9)); }],
    ['Verdoppeln bis 20', 0, 'Verdoppeln heißt: zweimal dieselbe Zahl. 7 + 7 = 14', () => { const a = R(2, 10); return P(a, a); }],
    ['Halbieren bis 20', 0, 'Halbieren ist das Gegenteil: 7 + 7 = 14, also ist die Hälfte von 14 die 7.', () => H(2 * R(2, 10))],
    ['Fast verdoppeln bis 20', 0, 'Nachbarzahlen: 6 + 7 ist 6 + 6 und noch 1 dazu.', () => { const a = R(2, 9); return halb(.5) ? P(a, a + 1) : P(a + 1, a); }],
    ['Rechnen bis 20', 0, 'Rechne nur mit den Einern, der Zehner bleibt: 13 + 4 ist wie 3 + 4.', () => {
      if (halb(.5)) { const a = R(10, 18), b = R(1, 9 - E1(a)); return halb(.25) ? P(b, a) : P(a, b); }
      const a = R(11, 19); return N(a, R(1, Math.max(1, E1(a)))); }],
    ['Zehnerübergang plus bis 20', 0, 'Erst bis zur 10, dann weiter: 8 + 5 = 8 + 2 + 3', () => { for (;;) { const a = R(2, 9), b = R(2, 9); if (a + b > 10) return P(a, b); } }],
    ['Zehnerübergang minus bis 20', 0, 'Erst bis zur 10, dann weiter: 13 − 5 = 13 − 3 − 2', () => { for (;;) { const a = R(11, 18), b = R(2, 9); if (E1(a) < b && a - b >= 2) return N(a, b); } }],
    ['Geschickt rechnen bis 20', 0, 'Geschickt: + 9 ist + 10 und dann − 1. Und − 9 ist − 10 und dann + 1.', () =>
      halb(.5) ? P(R(2, 11), 9) : N(R(11, 19), 9)],
    ['Drei Zahlen bis 20', 0, 'Rechne die verliebten Zahlen zuerst: 7 + 5 + 3 = 7 + 3 + 5', () => { for (;;) {
      const x = R(1, 9), y = 10 - x, z = R(1, 9); if (z === x || z === y) continue;
      return halb(.5) ? D(x, z, y) : D(z, x, y); } }, 1.6],
    ['Ergänzen bis 20', 0, 'Erst bis zur 10, dann weiter: 8 + 2 = 10 und 10 + 5 = 15, zusammen 7.', () => { for (;;) {
      const c = R(11, 20), a = R(Math.max(2, c - 9), c - 2); if (a < 10 || halb(.3)) return E(a, c); } }, 1.2],
    ['Gemischt bis 20', 0, 'Schau erst, welcher Rechenweg am leichtesten ist.', () => G[zufall([8, 9, 10, 10, 11, 11, 12, 13, 14])]()],
    // ---------- bis 100
    ['Zehnerzahlen bis 100', 1, 'Rechne mit Zehnern wie mit Einern: 3 + 4 = 7, also 30 + 40 = 70.', () => {
      if (halb(.5)) { const a = R(1, 9) * 10; return P(a, R(1, 10 - a / 10) * 10); }
      const a = R(2, 10) * 10; return N(a, R(1, a / 10 - 1) * 10); }],
    ['Verliebte Zahlen bis 100', 1, 'Verliebte Zahlen gibt es auch für die 100: 30 + 70; 40 + 60', () => { const a = R(1, 9) * 10;
      return halb(.6) ? E(a, 100) : E(a, R(a / 10 + 1, 10) * 10); }],
    ['Einspluseins bis 100', 1, 'Die Einer rechnest du wie bis 10, der Zehner bleibt: 34 + 5 ist wie 4 + 5.', () => { const z = R(1, 9) * 10;
      if (halb(.5)) { const a = R(1, 8); return P(z + a, R(1, 9 - a)); } const a = R(2, 9); return N(z + a, R(1, a - 1)); }],
    ['Ergänzen zum Zehner', 1, 'Die Einer brauchen ihre verliebte Zahl: 36 + 4 = 40', () => { const a = R(1, 9) * 10 + R(1, 9); return E(a, Math.ceil(a / 10) * 10); }],
    ['Zehnerübergang plus bis 100', 1, 'Erst bis zum Zehner, dann weiter: 38 + 5 = 38 + 2 + 3', () => { for (;;) { const a = R(1, 8) * 10 + R(2, 9), b = R(2, 9); if (E1(a) + b > 10 && a + b < 100) return P(a, b); } }],
    ['Zehnerübergang minus bis 100', 1, 'Erst bis zum Zehner, dann weiter: 43 − 7 = 43 − 3 − 4', () => { for (;;) { const a = R(21, 98), b = R(2, 9); if (E1(a) < b) return N(a, b); } }],
    ['Zehnerschritte bis 100', 1, 'Nur die Zehner ändern sich, die Einer bleiben: 45 + 30 = 75', () => {
      if (halb(.5)) { const a = R(1, 8) * 10 + R(1, 9); return P(a, R(1, 9 - Math.floor(a / 10)) * 10); }
      const a = R(2, 9) * 10 + R(1, 9); return N(a, R(1, Math.floor(a / 10) - 1) * 10); }],
    ['Geschickt rechnen bis 100', 1, 'Geschickt: + 19 ist + 20 und dann − 1. Und − 19 ist − 20 und dann + 1.', () => { for (;;) {
      const b = zufall([9, 9, 19, 19, 29, 39]);
      if (halb(.5)) { const a = R(11, 89); if (a + b <= 100 && E1(a)) return P(a, b); } else { const a = R(b + 2, 99); if (E1(a) && E1(a) < 9) return N(a, b); } } }],
    ['Glatte Zehner bis 100', 1, 'Ergeben die Einer zusammen 10, wird es ein glatter Zehner: 37 + 13 = 50', () => { for (;;) {
      const a = R(11, 79), e = 10 - E1(a); if (!E1(a)) continue; const b = R(0, 6) * 10 + e; if (b > 0 && a + b <= 100) return P(a, b); } }],
    ['Ergänzen bis 100', 1, 'Erst bis zum Zehner, dann bis 100: 64 + 6 = 70 und 70 + 30 = 100, zusammen 36.', () => E(R(1, 9) * 10 + R(1, 9), 100), 1.2],
    ['Plus bis 100', 1, 'Erst die Zehner, dann die Einer: 34 + 25 = 34 + 20 + 5', () => { for (;;) { const a = R(11, 88), b = R(11, 88);
      if (E1(a) && E1(b) && E1(a) + E1(b) <= 9 && a + b <= 99) return P(a, b); } }],
    ['Minus bis 100', 1, 'Erst die Zehner, dann die Einer: 68 − 25 = 68 − 20 − 5', () => { for (;;) { const a = R(22, 99), b = R(11, a - 1);
      if (E1(b) && E1(b) <= E1(a)) return N(a, b); } }],
    ['Plus mit Übergang bis 100', 1, 'Erst die Zehner, dann die Einer über den Zehner: 38 + 47 = 78 + 7', () => { for (;;) { const a = R(12, 79), b = R(12, 79);
      if (E1(a) && E1(b) && E1(a) + E1(b) > 10 && a + b < 100) return P(a, b); } }],
    ['Minus mit Übergang bis 100', 1, 'Erst die Zehner, dann die Einer über den Zehner: 72 − 38 = 42 − 8', () => { for (;;) { const a = R(30, 99), b = R(12, a - 10);
      if (E1(b) > E1(a)) return N(a, b); } }],
    ['Ergänzen statt minus bis 100', 1, 'Liegen die Zahlen nah beieinander, ergänze: 58 + 3 = 61, also ist 61 − 58 = 3.', () => { for (;;) {
      const b = R(12, 95), d = R(2, 9), a = b + d; if (a <= 100 && Math.floor(a / 10) !== Math.floor(b / 10)) return N(a, b); } }],
    ['Drei Zahlen bis 100', 1, 'Suche Zahlen, deren Einer zusammen 10 ergeben, und rechne sie zuerst: 26 + 18 + 4 = 30 + 18', () => { for (;;) {
      const x = R(11, 69), e = 10 - E1(x); if (!E1(x)) continue; const y = R(0, 2) * 10 + e, z = R(11, 49);
      if (E1(z) === 0 || E1(z) === e || E1(z) === E1(x) || x + y + z > 100) continue;
      return halb(.5) ? D(x, z, y) : D(y, z, x); } }, 1.6],
    ['Gemischt bis 100', 1, 'Schau erst, welcher Rechenweg am leichtesten ist.', () => G[zufall([18, 20, 21, 22, 23, 24, 26, 27, 28, 29, 29, 30])]()],
    // ---------- bis 1000
    ['Hunderterzahlen bis 1000', 2, 'Rechne mit Hundertern wie mit Einern: 3 + 4 = 7, also 300 + 400 = 700.', () => {
      if (halb(.5)) { const a = R(1, 9) * 100; return P(a, R(1, 10 - a / 100) * 100); }
      const a = R(2, 10) * 100; return N(a, R(1, a / 100 - 1) * 100); }],
    ['Hunderter und Zehner bis 1000', 2, 'Nur eine Stelle ändert sich: 340 + 30 = 370; 560 − 200 = 360', () => { for (;;) {
      const a = R(1, 8) * 100 + R(1, 9) * 10;
      if (halb(.5)) { const b = halb(.5) ? R(1, 3) * 100 : R(1, 8) * 10; if (a + b < 1000 && (b >= 100 || a % 100 + b < 100)) return P(a, b); }
      else { const b = halb(.5) ? R(1, 3) * 100 : R(1, 8) * 10; if (b < a && (b >= 100 || a % 100 > b)) return N(a, b); } } }],
    ['Hunderterübergang bis 1000', 2, 'Erst bis zum Hunderter, dann weiter: 380 + 50 = 380 + 20 + 30', () => { for (;;) { const a = R(11, 98) * 10, b = R(2, 9) * 10;
      if (halb(.5)) { if (a % 100 + b > 100 && a + b < 1000) return P(a, b); } else if (a % 100 < b && a > 100) return N(a, b); } }],
    ['Ergänzen bis 1000', 2, 'Erst bis zum Hunderter, dann weiter: 650 + 50 = 700 und 700 + 300 = 1000', () => {
      if (halb(.5)) return E(R(1, 99) * 10, 1000);
      const a = R(1, 9) * 100 + R(1, 9) * 10; return E(a, Math.ceil(a / 100) * 100); }, 1.2],
    ['Zehnerübergang plus bis 1000', 2, 'Erst bis zum Zehner, dann weiter: 346 + 7 = 346 + 4 + 3', () => { for (;;) { const a = R(101, 989), b = R(2, 9);
      if (E1(a) && a + b < 1000 && (E1(a) + b > 10 || halb(.25))) return P(a, b); } }],
    ['Zehnerübergang minus bis 1000', 2, 'Erst bis zum Zehner, dann weiter: 523 − 8 = 523 − 3 − 5', () => { for (;;) { const a = R(110, 999), b = R(2, 9);
      if (a - b >= 100 && (E1(a) < b || halb(.25))) return N(a, b); } }],
    ['Zehnerschritte bis 1000', 2, 'Nur Zehner und Hunderter ändern sich, die Einer bleiben: 465 + 30 = 495', () => { for (;;) { const a = R(101, 989), b = R(1, 9) * 10;
      if (!E1(a)) continue;
      if (halb(.5)) { if (a + b < 1000) return P(a, b); } else if (a - b >= 100) return N(a, b); } }],
    ['Geschickt rechnen bis 1000', 2, 'Geschickt: + 99 ist + 100 und dann − 1. Und − 98 ist − 100 und dann + 2.', () => { for (;;) {
      const b = zufall([99, 99, 98, 101, 199, 198, 299]);
      if (halb(.5)) { const a = R(101, 899); if (a + b < 1000) return P(a, b); } else { const a = R(b + 100, 999); return N(a, b); } } }],
    ['Plus bis 1000', 2, 'Erst die Zehner, dann die Einer: 432 + 25 = 432 + 20 + 5', () => { for (;;) { const a = R(101, 899), b = R(11, 89);
      if (E1(b) && E1(a) + E1(b) <= 9 && a % 100 + b <= 99) return P(a, b); } }],
    ['Minus bis 1000', 2, 'Erst die Zehner, dann die Einer: 468 − 25 = 468 − 20 − 5', () => { for (;;) { const a = R(111, 999), b = R(11, 89);
      if (E1(b) && E1(b) <= E1(a) && E2(b) <= E2(a)) return N(a, b); } }],
    ['Gemischt mit Übergang bis 1000', 2, 'Zerlege die zweite Zahl: 468 + 37 = 468 + 30 + 7', () => { for (;;) { const a = R(110, 989), b = R(12, 99);
      if (!E1(b)) continue;
      if (halb(.5)) { if (a + b < 1000 && (E1(a) + E1(b) >= 10 || a % 100 + b >= 100)) return P(a, b); }
      else if (a - b >= 100 && (E1(b) > E1(a) || b > a % 100)) return N(a, b); } }],
    ['Ergänzen statt minus bis 1000', 2, 'Nah beieinander? Ergänze: 698 + 2 = 700 und 700 + 3 = 703, also 5.', () => { for (;;) {
      const b = R(102, 990), d = R(2, 19), a = b + d; if (a < 1000 && Math.floor(a / 100) !== Math.floor(b / 100)) return N(a, b); } }],
    ['Drei Zahlen bis 1000', 2, 'Suche Partner, die zusammen einen glatten Hunderter ergeben: 135 + 65 = 200', () => { for (;;) {
      const x = R(101, 689), y = Math.ceil(x / 100) * 100 - x, z = halb(.5) ? R(1, 9) * 10 : R(11, 199);
      if (!E1(x) || y < 11 || x + y + z >= 1000 || z === x || z === y || (z + x) % 100 === 0 || (z + y) % 100 === 0) continue;
      return halb(.5) ? D(x, z, y) : D(z, x, y); } }, 1.6],
    ['Gemischt bis 1000', 2, 'Schau erst, welcher Rechenweg am leichtesten ist.', () => G[zufall([34, 35, 37, 38, 39, 40, 41, 42, 43, 43, 44])]()],
  ],
    levels: [
    // Stufen nach Reihenfolge der Schritte: wer weiter ist, steht nie in einer niedrigeren Stufe
    { nr: 1, name: 'Grundlagen', schritte: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16],
      text: 'Zahlen bis 20: zerlegen, verliebte Zahlen, verdoppeln, plus und minus, auch über den Zehner.',
      tipp: 'Rechne im Kopf, ohne Finger. Über den Zehner in zwei Schritten: erst bis zum Zehner, dann weiter.' },
    { nr: 2, name: 'Vertiefung', schritte: [17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33],
      text: 'Zahlen bis 100: Zehnerzahlen, ergänzen, Zehnerübergang, zweistellig plus und minus, drei Zahlen.',
      tipp: 'Rechne erst die Zehner, dann die Einer. + 9 ist + 10 − 1.' },
    { nr: 3, name: 'Entfaltung', schritte: [34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47],
      text: 'Zahlen bis 1000: Hunderter, Hunderterübergang, ergänzen, geschickt rechnen und drei Zahlen.',
      tipp: 'Nimm den leichtesten Weg: bei kleinem Unterschied ergänzen, + 99 ist + 100 − 1.' },
  ],
  });
  // ------------------------------------------------------------ Thema 2: Kopfrechnen Mal und geteilt (32 Schritte, Level mdl1–mdl3)
  // Deutsche Zeichen: Mittelpunkt · für mal, Doppelpunkt : für geteilt. „3 · 4“ heißt drei Vierer (3 Reihen zu je 4).
  function fehlerMD(ergebnisse) {
    const f = ergebnisse.filter(e => !e.richtig && e.antwort !== null && e.antwort !== undefined && e.antwort !== '');
    const z = { plus: 0, reihe: 0, null: 0, umkehr: 0 };
    f.forEach(e => {
      const d = e.antwort - e.l;
      if (e.op === '·' && e.antwort === e.a + e.b) z.plus++;
      if (e.op === '·' && d && (Math.abs(d) === e.a || Math.abs(d) === e.b)) z.reihe++;
      if (e.l && (e.antwort === e.l * 10 || e.antwort * 10 === e.l || e.antwort === e.l * 100 || e.antwort * 100 === e.l)) z.null++;
      if (e.op === ':' && e.antwort === e.a * e.b) z.umkehr++;
    });
    const h = [];
    if (z.plus >= 1) h.push({ art: 'plus', text: 'Achtung: Bei mal rechnest du gleich große Gruppen zusammen, nicht plus.' });
    if (z.umkehr >= 1) h.push({ art: 'umkehr', text: 'Bei geteilt fragst du: Wie oft passt die Zahl hinein? Die Malaufgabe hilft dir dabei.' });
    if (z.reihe >= 2) h.push({ art: 'reihe', text: 'Oft war es eine Reihe zu viel oder zu wenig. Geh von einer Kernaufgabe aus: mal 2, mal 5 oder mal 10.' });
    if (z.null >= 1) h.push({ art: 'null', text: 'Achte auf die Nullen: Rechne erst ohne Nullen und hänge sie am Ende genau an.' });
    return h.slice(0, 2);
  }
  const MAL = (a, b) => ({ a, b, op: '·', t: `${a} · ${b} = ?`, l: a * b });
  const GET = (c, b) => ({ a: c, b, op: ':', t: `${c} : ${b} = ?`, l: c / b });
  const MF = (a, c) => ({ a, b: c, op: 'f', t: `${a} · ? = ${c}`, l: c / a });
  const mal = (a, b) => halb(.5) ? MAL(a, b) : MAL(b, a);
  const MD = bauThema({ id: 'md', lkey: 'mdl', kopf: true, name: 'Kopfrechnen: Mal und Geteilt', kurz: ['Kopfrechnen:', 'Mal und Geteilt'], erste: 5, fehlerMuster: fehlerMD,
    stufen: [
      { name: 'Stufe 1', bereich: 'bis 100', grenze: 4500 },
      { name: 'Stufe 2', bereich: 'bis 1000', grenze: 7000 },
      { name: 'Stufe 3', bereich: 'bis 10 000', grenze: 10000 },
    ],
    liste: G => [
      // ---------- bis 100: Einmaleins und Umkehraufgaben
      ['Malaufgaben bis 20', 0, 'Mal heißt: gleich große Gruppen. 3 · 4 sind drei Vierer: 4 + 4 + 4 = 12', () => { for (;;) { const a = R(2, 5), b = R(2, 5); if (a * b <= 20) return MAL(a, b); } }],
      ['Zweier und Zehner bis 100', 0, 'Mal 2 ist verdoppeln: 2 · 7 = 7 + 7 = 14. Mal 10 hängt eine 0 an: 7 · 10 = 70', () => mal(R(1, 10), zufall([2, 10]))],
      ['Fünfer bis 100', 0, 'Mal 5 ist die Hälfte von mal 10: 6 · 5 = 30, weil 6 · 10 = 60', () => mal(R(1, 10), 5)],
      ['Kernaufgaben bis 100', 0, 'Kernaufgaben sind mal 1, mal 2, mal 5 und mal 10. Mit ihnen findest du alle anderen.', () => mal(R(2, 10), zufall([1, 2, 5, 10]))],
      ['Tauschaufgaben bis 100', 0, 'Tausche, wenn es leichter wird: 9 · 2 = 2 · 9 = 18', () => MAL(R(6, 10), zufall([2, 3, 4, 5]))],
      ['Vierer und Achter bis 100', 0, 'Mal 4 ist zweimal verdoppeln: 7 · 2 = 14, 7 · 4 = 28. Mal 8 ist noch einmal verdoppeln: 56', () => mal(R(2, 10), zufall([4, 8]))],
      ['Dreier und Sechser bis 100', 0, 'Mal 6 ist mal 5 und noch einmal: 6 · 7 = 5 · 7 + 7 = 35 + 7 = 42', () => mal(R(2, 10), zufall([3, 6]))],
      ['Neuner und Siebener bis 100', 0, 'Mal 9 ist mal 10 und einmal weniger: 9 · 7 = 70 − 7 = 63', () => mal(R(2, 10), zufall([7, 9]))],
      ['Quadratzahlen bis 100', 0, 'Eine Zahl mal sich selbst: 7 · 7 = 49. Diese Aufgaben solltest du auswendig wissen.', () => { const a = R(2, 10); return MAL(a, a); }],
      ['Gemischt mal bis 100', 0, 'Schau erst: Welche Kernaufgabe hilft dir? 4 · 8 = 2 · 8 + 2 · 8 = 32', () => MAL(R(2, 10), R(2, 10))],
      ['Fehlende Zahl bis 100', 0, 'Welche Zahl fehlt? Geh die Reihe durch: 6 · ? = 42, also 6 · 7 = 42', () => { const a = R(2, 10); return MF(a, a * R(2, 10)); }, 1.2],
      ['Geteilt einfach bis 100', 0, 'Geteilt ist die Umkehraufgabe: 15 : 5 = 3, weil 3 · 5 = 15', () => { const b = zufall([2, 5, 10]); return GET(R(1, 10) * b, b); }],
      ['Geteilt bis 100', 0, 'Denk an die Malaufgabe: 24 : 6 = 4, weil 4 · 6 = 24', () => { const b = R(2, 10); return GET(R(2, 10) * b, b); }, 1.2],
      ['Gemischt bis 100', 0, 'Mal oder geteilt? Schau genau auf das Zeichen: 12 : 3 = 4, weil 4 · 3 = 12', () => zufall([G[9], G[9], G[10], G[12], G[12]])()],
      // ---------- bis 1000: mit Zehnern und zweistellig mal Einer
      ['Mal 10 und mal 100 bis 1000', 1, 'Mal 10 hängt eine 0 an, mal 100 zwei Nullen: 7 · 10 = 70; 7 · 100 = 700', () => { for (;;) { const a = R(2, 99), b = zufall([10, 10, 100]); if (a * b <= 1000) return mal(a, b); } }],
      ['Zehnerzahlen mal bis 1000', 1, 'Rechne erst ohne Null, dann hänge die 0 an: 3 · 40, also 3 · 4 = 12 und 120', () => mal(R(2, 9), R(2, 9) * 10)],
      ['Durch 10 und 100 bis 1000', 1, 'Geteilt durch 10 nimmt eine 0 weg: 340 : 10 = 34. Durch 100 zwei Nullen: 800 : 100 = 8', () => halb(.6) ? GET(R(2, 99) * 10, 10) : GET(R(1, 10) * 100, 100)],
      ['Zehnerzahlen geteilt bis 1000', 1, 'Denk an die kleine Aufgabe: 24 : 6 = 4, also 240 : 6 = 40', () => { const b = R(2, 9); return GET(R(2, 9) * 10 * b, b); }, 1.2],
      ['Doppelt und halb bis 1000', 1, 'Zehner und Einer einzeln: 2 · 36 = 60 + 12 = 72. Die Hälfte von 72 ist 35 + 1 = 36', () => { const n = R(13, 99); return halb(.5) ? MAL(2, n) : H(2 * n); }],
      ['Zweistellig mal Einer bis 100', 1, 'Zerlege die große Zahl: 13 · 6 = 10 · 6 + 3 · 6 = 60 + 18 = 78', () => { for (;;) { const a = R(11, 33), b = R(3, 9); if (a * b <= 100 && E1(a)) return mal(a, b); } }, 1.3],
      ['Zweistellig mal Einer bis 1000', 1, 'Erst die Zehner, dann die Einer: 24 · 7 = 20 · 7 + 4 · 7 = 140 + 28 = 168', () => { for (;;) { const a = R(12, 99), b = R(3, 9); if (a * b < 1000 && E1(a)) return mal(a, b); } }, 1.5],
      ['Zweistellig geteilt bis 100', 1, 'Zerlege in leichte Teile: 84 : 4 = 80 : 4 + 4 : 4 = 20 + 1 = 21', () => { for (;;) { const b = R(2, 9), q = R(11, 49); if (q * b <= 99 && E1(q)) return GET(q * b, b); } }, 1.4],
      ['Fehlende Zahl bis 1000', 1, '6 · ? = 240: Denk an 6 · 4 = 24, also fehlt die 40', () => { const a = R(2, 9); return MF(a, a * R(2, 9) * 10); }, 1.3],
      ['Gemischt bis 1000', 1, 'Mal oder geteilt? Rechne erst die kleine Aufgabe ohne Nullen.', () => zufall([G[15], G[17], G[20], G[21], G[22]])()],
      // ---------- bis 10 000: Hunderter und geschickt rechnen
      ['Hunderterzahlen mal bis 10 000', 2, 'Rechne ohne Nullen und hänge sie an: 4 · 300, also 4 · 3 = 12 und 1200', () => mal(R(2, 9), R(2, 9) * 100)],
      ['Hunderterzahlen geteilt bis 10 000', 2, 'Denk an die kleine Aufgabe: 35 : 7 = 5, also 3500 : 7 = 500', () => { const b = R(2, 9); return GET(R(2, 9) * 100 * b, b); }, 1.2],
      ['Geschickt mal 5 bis 1000', 2, 'Mal 5 ist mal 10 und dann halbieren: 48 · 5 = 480 : 2 = 240', () => mal(R(12, 98), 5), 1.3],
      ['Geschickt mal 9 und 11 bis 1000', 2, 'Mal 9 ist mal 10 und einmal weniger: 24 · 9 = 240 − 24 = 216. Mal 11 ist einmal mehr.', () => mal(R(12, 90), zufall([9, 11])), 1.5],
      ['Mal Zehnerzahl bis 10 000', 2, 'Erst ohne Null rechnen: 23 · 30, also 23 · 3 = 69 und 690', () => { for (;;) { const a = R(12, 99); if (E1(a)) return mal(a, R(2, 9) * 10); } }, 1.5],
      ['Dreistellig geteilt bis 1000', 2, 'Zerlege die Zahl: 468 : 4 = 400 : 4 + 68 : 4 = 100 + 17 = 117', () => { for (;;) { const b = R(2, 9), q = R(21, 199); if (q * b <= 999 && E1(q)) return GET(q * b, b); } }, 1.6],
      ['Zehner mal Zehner bis 10 000', 2, 'Rechne ohne Nullen und hänge beide an: 30 · 40, also 3 · 4 = 12 und 1200', () => MAL(R(2, 9) * 10, R(2, 9) * 10)],
      ['Gemischt bis 10 000', 2, 'Schau erst, welcher Rechenweg am leichtesten ist.', () => zufall([G[24], G[25], G[26], G[27], G[28], G[29]])()],
    ],
    levels: [
      // Stufen nach Reihenfolge der Schritte: wer weiter ist, steht nie in einer niedrigeren Stufe
      { nr: 1, name: 'Grundlagen', schritte: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
        text: 'Das Einmaleins: Malaufgaben verstehen, Kernaufgaben mal 2, 5 und 10, alle Reihen und Quadratzahlen.',
        tipp: 'Geh von einer Kernaufgabe aus: 6 · 7 = 5 · 7 + 7.' },
      { nr: 2, name: 'Vertiefung', schritte: [11, 12, 13, 14, 15, 16, 17, 18, 19, 20],
        text: 'Fehlende Zahl, geteilt bis 100, mal und geteilt mit Zehnern und Hundertern, zweistellig mal Einer.',
        tipp: 'Denk an die Umkehraufgabe: 42 : 6 = 7, weil 6 · 7 = 42.' },
      { nr: 3, name: 'Entfaltung', schritte: [21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32],
        text: 'Zweistellig mal Einer, geteilt mit großen Zahlen, Hunderter und geschickt rechnen mit 5, 9 und 11.',
        tipp: 'Zerlege große Zahlen: 24 · 7 = 140 + 28.' },
    ],
  });

  // ------------------------------------------------------------ Thema 3: Stellenwerte (32 Schritte bis 1 Million, Level swl1–swl3)
  // Schreibweise der Stellen wie in der Stellenwerttafel: E, Z, H, T, ZT, HT. Große Zahlen ab 10 000 mit Leerzeichen gegliedert.
  // Jede Aufgabe hat genau eine Zahl als Antwort. Zahlenstrahl-Aufgaben (op 'zs') werden als Bild gezeigt.
  const fz = n => n >= 10000 ? String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ') : String(n);
  const KUERZEL = ['E', 'Z', 'H', 'T', 'ZT', 'HT'];
  const ziffern = (n, st) => { const d = String(n).padStart(st, '0').split('').map(Number); return d; };            // höchste Stelle zuerst
  const tafel = (n, st, luecke, ohneNull) => ziffern(n, st).map((z, i) => i === luecke ? `? ${KUERZEL[st - 1 - i]}` : (ohneNull && !z ? '' : `${z} ${KUERZEL[st - 1 - i]}`)).filter(Boolean).join(' ');
  const SW = (t, l, op = 'st', x = {}) => ({ op, t, l, a: l, b: 0, ...x });
  const mitNull = (lo, hi, p) => { for (;;) { const n = R(lo, hi); if (!halb(p) || /0/.test(String(n).slice(1))) return n; } };
  const rund = (n, s) => Math.round(n / s) * s;
  const EIN = ['', 'ein', 'zwei', 'drei', 'vier', 'fünf', 'sechs', 'sieben', 'acht', 'neun', 'zehn', 'elf', 'zwölf', 'dreizehn', 'vierzehn', 'fünfzehn', 'sechzehn', 'siebzehn', 'achtzehn', 'neunzehn'];
  const ZEHN = ['', '', 'zwanzig', 'dreißig', 'vierzig', 'fünfzig', 'sechzig', 'siebzig', 'achtzig', 'neunzig'];
  const w999 = (n, ende) => { const h = Math.floor(n / 100), r = n % 100; let s = h ? EIN[h] + 'hundert' : '';
    if (r) s += r < 20 ? (r === 1 && ende ? 'eins' : EIN[r]) : (r % 10 ? EIN[r % 10] + 'und' : '') + ZEHN[Math.floor(r / 10)];
    return s; };
  const wort = n => { const t = Math.floor(n / 1000), r = n % 1000; return (t ? w999(t, false) + 'tausend' : '') + (r ? w999(r, true) : '') || 'null'; };
  const ZS = (von, bis, schritt, wert) => ({ op: 'zs', von, bis, schritt, a: wert, b: 0, l: wert, t: `Zahlenstrahl ${fz(von)} bis ${fz(bis)}: ?` });
  const zahlenstrahl = gross => {   // gross: Schritt der groben Einteilung (10, 100, 1000, …)
    if (halb(.5)) return ZS(0, 10 * gross, gross, gross * R(1, 9));
    const lo = gross * R(0, 9), s = gross / 10; return ZS(lo, lo + gross, s, lo + s * R(1, 9));
  };
  const nachbar = (lo, hi, rand) => { const n = halb(.5) ? rand * R(1, Math.floor(hi / rand) - 1) - 1 : R(lo, hi - 2);
    return halb(.5) ? SW(`Direkt nach ${fz(n)} kommt ?`, n + 1, 'nb') : SW(`Direkt vor ${fz(n + 1)} kommt ?`, n, 'nb'); };
  // Stelle immer nennen („Nachbarhunderter“), sonst wären mehrere Antworten richtig (687 liegt auch zwischen 686 und 700)
  const STELLE = { 10: 'zehner', 100: 'hunderter', 1000: 'tausender', 10000: 'zehntausender', 100000: 'hunderttausender' }, gross1 = t => t[0].toUpperCase() + t.slice(1);
  const zwischen = (n, s) => { const lo = Math.floor(n / s) * s, l = halb(.5); return SW(`Nachbar${STELLE[s]} von ${fz(n)}: ${l ? '?' : fz(lo)} und ${l ? fz(lo + s) : '?'}`, l ? lo : lo + s, 'nz', { schritt: s }); };
  const RUNDEN = (n, s, k) => SW(`Runde auf ${gross1(STELLE[s])}: ${fz(n)} ≈ ?`, rund(n, s), 'rd', { schritt: s });
  const ohneVielfaches = (lo, hi, s) => { for (;;) { const n = R(lo, hi); if (n % s) return n; } };
  const teileVon = (n, st) => ziffern(n, st).map((z, i) => z * 10 ** (st - 1 - i)).filter(Boolean);
  const zerlegt = (n, st, luecke) => { const teile = ziffern(n, st).map((z, i) => z * 10 ** (st - 1 - i)).filter(Boolean);
    const j = luecke == null ? R(0, teile.length - 1) : luecke; const l = teile[j];
    return SW(`${fz(n)} = ${teile.map((v, i) => i === j ? '?' : fz(v)).join(' + ')}`, l, 'zl'); };
  const buendeln = paare => { const [gross, klein, max] = zufall(paare), a = R(2, max);
    return halb(.5) ? SW(`${a} ${gross} = ? ${klein}`, a * 10, 'bu') : SW(`${a * 10} ${klein} = ? ${gross}`, a, 'bu'); };
  const fehlerSW = ergebnisse => {
    const f = ergebnisse.filter(e => !e.richtig && e.antwort !== null && e.antwort !== undefined && e.antwort !== '');
    const z = { null: 0, stelle: 0, runden: 0 };
    f.forEach(e => {
      const a = String(e.antwort), l = String(e.l);
      if (a.length < l.length && /0/.test(l)) z.null++;
      if (a.length === l.length && a !== l && a.split('').sort().join('') === l.split('').sort().join('')) z.stelle++;
      if (e.op === 'rd' && Math.abs(e.antwort - e.l) === e.schritt) z.runden++;
    });
    const h = [];
    if (z.null >= 1) h.push({ art: 'null', text: 'Achte auf die Nullen: Jede Stelle bekommt eine Ziffer, auch wenn dort nichts ist. Dann schreibst du eine 0.' });
    if (z.stelle >= 1) h.push({ art: 'stelle', text: 'Schau genau, an welcher Stelle eine Ziffer steht: E, Z, H, T. Die Stellenwerttafel hilft dir.' });
    if (z.runden >= 1) h.push({ art: 'runden', text: 'Beim Runden entscheidet die Ziffer rechts daneben: Bei 0 bis 4 rundest du ab, bei 5 bis 9 auf.' });
    return h.slice(0, 2);
  };
  const SWT = bauThema({ id: 'sw', lkey: 'swl', name: 'Stellenwerte', kurz: ['Stellenwerte', 'bis 1 Million'], erste: 9, fehlerMuster: fehlerSW,
    stufen: [
      { name: 'Stufe 1', bereich: 'bis 1000', grenze: 6000 },
      { name: 'Stufe 2', bereich: 'bis 100 000', grenze: 8000 },
      { name: 'Stufe 3', bereich: 'bis 1 Million', grenze: 10000 },
    ],
    liste: G => [
      // ---------- bis 1000
      ['Zehner und Einer bis 100', 0, 'Z heißt Zehner, E heißt Einer. 4 Z 7 E sind 4 Zehner und 7 Einer: 47', () => { const n = R(11, 99); return SW(`${tafel(n, 2)} = ?`, n); }],
      ['Zahlen zerlegen bis 100', 0, 'Die erste Ziffer sagt dir die Zehner: 47 = 4 Z 7 E = 40 + 7', () => { const n = R(11, 99);
        return halb(.5) ? SW(`${n} = ${tafel(n, 2, 0)}`, Math.floor(n / 10)) : SW(`${n} = ${Math.floor(n / 10) * 10} + ?`, n % 10); }],
      ['Nachbarzahlen bis 100', 0, 'Nach einer Zahl kommt die Zahl, die um 1 größer ist. Nach 59 kommt 60.', () => nachbar(10, 100, 10)],
      ['Nachbarzehner bis 100', 0, '47 liegt zwischen den Zehnerzahlen 40 und 50. Schau auf die Zehnerziffer.', () => zwischen(ohneVielfaches(11, 99, 10), 10)],
      ['Zahlenstrahl bis 100', 0, 'Zähle die Striche in Schritten: Wie groß ist ein Schritt? Dann zähle bis zum Pfeil.', () => zahlenstrahl(10), 1.2],
      ['Hunderter, Zehner, Einer bis 1000', 0, 'H heißt Hunderter. 3 H 4 Z 7 E = 347. Fehlt eine Stelle, schreibst du eine 0.', () => { const n = mitNull(101, 999, .35); return SW(`${tafel(n, 3)} = ?`, n); }],
      ['Stellen bestimmen bis 1000', 0, 'Lies die Zahl von links: Hunderter, Zehner, Einer. 563 = 5 H 6 Z 3 E', () => { const n = mitNull(101, 999, .25), j = R(0, 2); return SW(`${n} = ${tafel(n, 3, j)}`, ziffern(n, 3)[j]); }],
      ['Zerlegen bis 1000', 0, 'Zerlege nach Stellen: 563 = 500 + 60 + 3', () => { let n; do n = mitNull(111, 999, .2); while (teileVon(n, 3).length < 2); return halb(.6) ? zerlegt(n, 3) : SW(`? = ${teileVon(n, 3).join(' + ')}`, n, 'zl'); }],
      ['Nachbarzahlen bis 1000', 0, 'Achtung beim Übergang: Nach 399 kommt 400, vor 700 kommt 699.', () => nachbar(100, 1000, 100)],
      ['Nachbarzehner und -hunderter bis 1000', 0, '563 liegt zwischen 560 und 570 (Zehner) und zwischen 500 und 600 (Hunderter).', () => halb(.5) ? zwischen(ohneVielfaches(101, 999, 10), 10) : zwischen(ohneVielfaches(101, 999, 100), 100)],
      ['Zahlenstrahl bis 1000', 0, 'Erst den Schritt finden: Von 300 bis 400 sind es 10 Schritte, also ist jeder Schritt 10.', () => zahlenstrahl(100), 1.2],
      ['Zahlen vergleichen und bilden bis 1000', 0, 'Vergleiche zuerst die Hunderter, dann die Zehner, dann die Einer. Für die größte Zahl kommt die größte Ziffer nach vorn.', () => { if (halb(.55)) { const h = R(1, 9) * 100, g = halb(.5), x = new Set(); while (x.size < 3) x.add(halb(.7) ? h + R(1, 99) : R(101, 999)); const y = [...x]; return SW(`Die ${g ? 'größte' : 'kleinste'} Zahl von ${y[0]}, ${y[1]} und ${y[2]} ist ?`, g ? Math.max(...y) : Math.min(...y), 'vg'); } const d = []; while (d.length < 3) { const z = R(1, 9); if (!d.includes(z)) d.push(z); }
        const gr = halb(.5), s = [...d].sort((x, y) => gr ? y - x : x - y).join(''); return SW(`${gr ? 'Größte' : 'Kleinste'} dreistellige Zahl aus ${d.join('; ')}: ?`, +s, 'gk'); }],
      ['Runden auf Zehner bis 1000', 0, 'Schau auf die Einer: 0 bis 4 abrunden, 5 bis 9 aufrunden.', () => RUNDEN(ohneVielfaches(11, 994, 10), 10, 'Z')],
      ['Runden auf Hunderter bis 1000', 0, 'Schau auf die Zehner: 347 ≈ 300, 352 ≈ 400', () => RUNDEN(ohneVielfaches(101, 949, 100), 100, 'H')],
      // ---------- bis 100 000
      ['Stellenwerttafel bis 10 000', 1, 'T heißt Tausender. 4 T 0 H 7 Z 2 E = 4072. Die 0 hält den Platz frei.', () => { const n = mitNull(1001, 9999, .45); return SW(`${tafel(n, 4)} = ?`, n); }],
      ['Zerlegen bis 10 000', 1, 'Zerlege nach Stellen: 4072 = 4000 + 70 + 2', () => { let n; do n = mitNull(1011, 9999, .3); while (teileVon(n, 4).length < 2); return halb(.5) ? zerlegt(n, 4) : (() => { const j = R(0, 3); return SW(`${n} = ${tafel(n, 4, j)}`, ziffern(n, 4)[j]); })(); }],
      ['Nachbarzahlen bis 10 000', 1, 'Beim Übergang wird die nächste Stelle größer: Nach 4999 kommt 5000.', () => nachbar(1000, 10000, halb(.5) ? 1000 : 100)],
      ['Nachbarhunderter und -tausender bis 10 000', 1, '4720 liegt zwischen 4700 und 4800 (Hunderter) und zwischen 4000 und 5000 (Tausender).', () => halb(.5) ? zwischen(ohneVielfaches(1001, 9999, 100), 100) : zwischen(ohneVielfaches(1001, 9999, 1000), 1000)],
      ['Zahlenstrahl bis 10 000', 1, 'Erst den Schritt finden: Von 4000 bis 5000 sind es 10 Schritte, also ist jeder Schritt 100.', () => zahlenstrahl(1000), 1.2],
      ['Zahlenfolgen bis 10 000', 1, 'Finde den Schritt: 3400; 3500; 3600 – es kommt immer 100 dazu.', () => { const d = zufall([10, 100, 1000]), auf = halb(.7);
        // Start ist ein Vielfaches des Schritts (bei 1000er-Schritten mit Hundertern), alle Zahlen bleiben zwischen 100 und 9999
        let s = d === 1000 ? R(1, 6) * 1000 + R(1, 9) * 100 : d * R(Math.ceil(1000 / d), Math.floor((9999 - 3 * d) / d));
        if (!auf) s += 3 * d; const f = [0, 1, 2].map(i => s + (auf ? i : -i) * d); return SW(`${f.map(fz).join('; ')}; ?`, s + (auf ? 3 : -3) * d, 'zf'); }, 1.2],
      ['Bündeln bis 10 000', 1, '10 Einer sind 1 Zehner, 10 Zehner sind 1 Hunderter, 10 Hunderter sind 1 Tausender: 23 H = 230 Z', () => buendeln([['Z', 'E', 30], ['H', 'Z', 40], ['T', 'H', 9]]), 1.2],
      ['Runden auf Tausender bis 10 000', 1, 'Schau auf die Hunderter: 4720 ≈ 5000', () => RUNDEN(ohneVielfaches(1001, 9499, 1000), 1000, 'T')],
      ['Stellenwerttafel bis 100 000', 1, 'ZT heißt Zehntausender. 3 ZT 4 T 0 H 7 Z 2 E = 34 072', () => { const n = mitNull(10001, 99999, .45); return SW(`${tafel(n, 5)} = ?`, n); }],
      ['Zahlwörter bis 100 000', 1, 'Lies das Wort in Teilen: vier|tausend|zwei|hundert = 4200', () => { for (;;) { const n = R(1, 99) * 1000 + (halb(.6) ? R(1, 9) * 100 : 0) + (halb(.3) ? R(1, 99) : 0); if (wort(n).length <= 26) return SW(`${wort(n)} = ?`, n, 'zw'); } }, 1.4],
      // ---------- bis 1 Million
      ['Stellenwerttafel bis 1 Million', 2, 'HT heißt Hunderttausender. 4 HT 3 ZT 5 H = 430 500. Leere Stellen bekommen eine 0.', () => { for (;;) { const n = R(100, 999) * 1000 + (halb(.6) ? R(1, 9) * 100 : 0) + (halb(.3) ? R(1, 9) * 10 : 0); const t = tafel(n, 6, null, true);
        if (t.split(' ').length <= 10) return SW(`${t} = ?`, n); } }, 1.2],
      ['Zerlegen bis 1 Million', 2, 'Tausender und Rest: 430 500 = 430 000 + 500', () => { const T = R(100, 999), r = R(1, 9) * 100 + (halb(.4) ? R(1, 9) * 10 : 0), n = T * 1000 + r;
        return halb(.5) ? SW(`${fz(n)} = ${fz(T * 1000)} + ?`, r, 'zl') : SW(`${fz(n)} = ? + ${fz(r)}`, T * 1000, 'zl'); }, 1.2],
      ['Nachbarzahlen bis 1 Million', 2, 'Beim Übergang werden mehrere Stellen zu 0: Nach 299 999 kommt 300 000.', () => nachbar(100000, 1000000, zufall([1000, 10000, 100000]))],
      ['Zahlenstrahl bis 1 Million', 2, 'Erst den Schritt finden: Von 300 000 bis 400 000 sind es 10 Schritte, also ist jeder Schritt 10 000.', () => zahlenstrahl(100000), 1.2],
      ['Zahlwörter bis 1 Million', 2, 'Lies das Wort in Teilen: dreihundertvierzig|tausend = 340 000', () => { for (;;) { const n = R(100, 999) * 1000 + (halb(.5) ? R(1, 9) * 100 : 0); if (wort(n).length <= 30) return SW(`${wort(n)} = ?`, n, 'zw'); } }, 1.5],
      ['Runden auf Zehn- und Hunderttausender', 2, 'Schau auf die Stelle rechts daneben.', () => halb(.5)
        ? RUNDEN(ohneVielfaches(10001, 994999, 10000), 10000, 'ZT') : RUNDEN(ohneVielfaches(100001, 949999, 100000), 100000, 'HT')],
      ['Bündeln bis 1 Million', 2, '10 Tausender sind 1 Zehntausender: 34 T = 340 H; 50 ZT = 500 T', () => buendeln([['T', 'H', 99], ['ZT', 'T', 99], ['HT', 'ZT', 9]]), 1.2],
      ['Gemischt bis 1 Million', 2, 'Schau erst, welche Stelle gemeint ist: E, Z, H, T, ZT oder HT.', () => zufall([G[24], G[25], G[26], G[28], G[29], G[30]])()],
    ],
    levels: [
      // Stufen nach Reihenfolge der Schritte: wer weiter ist, steht nie in einer niedrigeren Stufe
      { nr: 1, name: 'Grundlagen', schritte: Array.from({ length: 14 }, (_, i) => i + 1),
        text: 'Zahlen bis 1000: Stellenwerte, zerlegen, Nachbarzahlen, Zahlenstrahl und runden.',
        tipp: 'Lies die Zahl von links nach rechts: Hunderter, Zehner, Einer.' },
      { nr: 2, name: 'Vertiefung', schritte: Array.from({ length: 10 }, (_, i) => i + 15),
        text: 'Zahlen bis 100 000: Stellenwerttafel, Nachbarzahlen, Zahlenfolgen, bündeln, runden und Zahlwörter.',
        tipp: 'Jede Stelle bekommt eine Ziffer. Leere Stellen füllst du mit 0.' },
      { nr: 3, name: 'Entfaltung', schritte: Array.from({ length: 8 }, (_, i) => i + 25),
        text: 'Zahlen bis 1 Million: große Zahlen lesen, schreiben, zerlegen, runden und bündeln.',
        tipp: 'Gliedere große Zahlen in Dreiergruppen: 430 500.' },
    ],
  });

  // ------------------------------------------------------------ Gemeinsames für Geld und Größen
  // Alle Aufgaben haben eine ganze Zahl als Antwort (der Ziffernblock hat kein Komma). Kommazahlen stehen nur in der Aufgabe.
  const GR = (t, l, g) => ({ op: 'gr', t, l, a: l, b: 0, ...(g ? { g } : {}) });
  // Geld mit Bild: g = { bild: { art: 'muenzen', werte: [Cent …] } oder { art: 'kauf', preis, bezahlt } (Cent), vor, nach }
  const stueckelung = c => { const out = []; for (const m of [20000, 10000, 5000, 2000, 1000, 500, 200, 100, 50, 20, 10, 5, 2, 1]) while (c >= m) { out.push(m); c -= m; } return out; };
  const kauf = (preis, bezahlt, einheit) => GR(`Preis ${preis % 100 ? euro(preis) : preis / 100 + ' €'}, bezahlt ${bezahlt / 100} €: ? ${einheit} zurück`, einheit === 'ct' ? bezahlt - preis : (bezahlt - preis) / 100,
    { bild: { art: 'kauf', preis, bezahlt }, vor: 'zurück:', nach: einheit });
  const kz = (ganz, rest, stellen) => `${ganz},${String(rest).padStart(stellen, '0')}`.replace(/,0+$/, m => stellen === 2 && m === ',00' ? ',00' : m);   // 4,35 · 2,50 · 1,5
  const euro = ct => `${Math.floor(ct / 100)},${String(ct % 100).padStart(2, '0')} €`;
  const uhr = min => `${Math.floor(min / 60)}:${String(min % 60).padStart(2, '0')} Uhr`;
  const fehlerFaktor = text => ergebnisse => {
    const f = ergebnisse.filter(e => !e.richtig && e.antwort !== null && e.antwort !== undefined && e.antwort !== '' && e.l);
    const faktor = f.filter(e => [10, 100, 1000].some(m => e.antwort === e.l * m || e.antwort * m === e.l)).length;
    return faktor ? [{ art: 'faktor', text }] : [];
  };

  // ------------------------------------------------------------ Thema 4: Geld (24 Schritte bis 1000 €, Level gel1–gel3)
  const GE = bauThema({ id: 'ge', lkey: 'gel', name: 'Geld', kurz: ['Geld', 'Euro und Cent'], erste: 8,
    fehlerMuster: fehlerFaktor('Achte auf die Umrechnung: 1 € = 100 ct. Aus Euro werden Cent, indem du zwei Nullen anhängst.'),
    stufen: [
      { name: 'Stufe 1', bereich: 'bis 20 €', grenze: 6000 },
      { name: 'Stufe 2', bereich: 'bis 100 €', grenze: 8000 },
      { name: 'Stufe 3', bereich: 'bis 1000 €', grenze: 10000 },
    ],
    liste: G => [
      // ---------- bis 20 €
      ['Cent zusammenrechnen bis 1 €', 0, 'Fang mit der größten Münze an: 50 ct + 20 ct + 5 ct = 75 ct', () => { for (;;) { const m = [50, 20, 10, 5, 2, 1], w = Array.from({ length: R(3, 4) }, () => zufall(m)).sort((x, y) => y - x); const s = w.reduce((x, y) => x + y, 0);
        if (s <= 100) return GR(`${w.map(v => v + ' ct').join(' + ')} = ? ct`, s, { bild: { art: 'muenzen', werte: w }, vor: '=', nach: 'ct' }); } }],
      ['Scheine und Münzen bis 20 €', 0, 'Fang mit dem größten Schein an: 10 € + 5 € + 2 € = 17 €', () => { for (;;) { const m = [10, 5, 2, 1], w = Array.from({ length: R(3, 4) }, () => zufall(m)).sort((x, y) => y - x); const s = w.reduce((x, y) => x + y, 0);
        if (s <= 20) return GR(`${w.map(v => v + ' €').join(' + ')} = ? €`, s, { bild: { art: 'muenzen', werte: w.map(v => v * 100) }, vor: '=', nach: '€' }); } }],
      ['Ergänzen bis 1 €', 0, '1 € sind 100 ct. Ergänze bis 100: 70 ct + 30 ct = 100 ct = 1 €', () => { const c = R(1, 19) * 5; return GR(`${c} ct + ? ct = 1 €`, 100 - c, { bild: { art: 'muenzen', werte: stueckelung(c) }, vor: '+', nach: 'ct = 1 €' }); }],
      ['Euro in Cent', 0, '1 € = 100 ct. Für Cent hängst du zwei Nullen an: 3 € = 300 ct', () => { const e = R(1, 20); return GR(`${e} € = ? ct`, e * 100); }],
      ['Cent in Euro', 0, '100 ct = 1 €. Nimm zwei Nullen weg: 500 ct = 5 €', () => { const e = R(1, 20); return GR(`${e * 100} ct = ? €`, e); }],
      ['Euro und Cent', 0, '2 € 45 ct sind 200 ct und 45 ct, also 245 ct.', () => { const e = R(1, 9), c = R(1, 99); return halb(.5) ? GR(`${e} € ${c} ct = ? ct`, e * 100 + c) : GR(`${e * 100 + c} ct = ${e} € ? ct`, c); }],
      ['Ergänzen bis 10 €', 0, 'Ergänze erst die Cent zum vollen Euro, dann die Euro: 4 € 50 ct + 50 ct = 5 €', () => halb(.5) ? (e => GR(`${e} € + ? € = 10 €`, 10 - e))(R(1, 9)) : (([e, c]) => GR(`${e} € ${c} ct + ? ct = ${e + 1} €`, 100 - c))([R(1, 8), R(1, 19) * 5])],
      ['Wechselgeld bis 20 €', 0, 'Rechne vom Preis hoch bis zum bezahlten Geld: 13 € + 7 € = 20 €', () => { const z = zufall([10, 20]), p = R(1, z - 1); return kauf(p * 100, z * 100, '€'); }],
      // ---------- bis 100 €
      ['Kommaschreibweise in Cent', 1, 'Das Komma trennt Euro und Cent: 4,35 € = 4 € 35 ct = 435 ct', () => { const ct = R(1, 99) * 100 + R(1, 99); return GR(`${euro(ct)} = ? ct`, ct); }],
      ['Euro und Cent beim Komma', 1, 'Vor dem Komma stehen die Euro, dahinter die Cent: 4,35 € = 4 € + 35 ct', () => { const e = R(1, 99), c = R(1, 99); return halb(.5) ? GR(`${euro(e * 100 + c)} = ${e} € + ? ct`, c) : GR(`${euro(e * 100 + c)} = ? € + ${c} ct`, e); }],
      ['Preise addieren bis 100 €', 1, 'Erst die Zehner, dann die Einer: 24 € + 18 € = 34 € + 8 € = 42 €', () => { const a = R(11, 69), b = R(11, 99 - a); return GR(`${a} € + ${b} € = ? €`, a + b); }],
      ['Preise subtrahieren bis 100 €', 1, 'Zieh erst die Zehner ab, dann die Einer: 72 € − 35 € = 42 € − 5 € = 37 €', () => { const a = R(30, 99), b = R(11, a - 5); return GR(`${a} € ${M} ${b} € = ? €`, a - b); }],
      ['Ergänzen bis 100 €', 1, 'Erst bis zum nächsten Zehner, dann bis 100: 37 € + 3 € + 60 € = 100 €', () => { const a = R(11, 99); return GR(`${a} € + ? € = 100 €`, 100 - a); }],
      ['Wechselgeld bis 100 €', 1, 'Rechne vom Preis hoch: 37 € + 3 € = 40 €, + 10 € = 50 €. Zurück: 13 €', () => { const z = zufall([50, 50, 100]), p = R(11, z - 1); return kauf(p * 100, z * 100, '€'); }],
      ['Preise mit Cent addieren', 1, 'Rechne Euro und Cent getrennt: 2,50 € + 1,50 € = 3 € + 100 ct = 4 €', () => { const c = zufall([25, 50, 75, 20, 40, 60, 80]), a = R(1, 20) * 100 + c, b = R(1, 20) * 100 + (100 - c); return GR(`${euro(a)} + ${euro(b)} = ? €`, (a + b) / 100); }],
      ['Ergänzen zum vollen Euro', 1, 'Schau nur auf die Cent: 3,60 € + 40 ct = 4 €', () => { const e = R(1, 49), c = R(1, 19) * 5; return GR(`${euro(e * 100 + c)} + ? ct = ${e + 1} €`, 100 - c); }],
      // ---------- bis 1000 €
      ['Mehrere gleiche Preise', 2, 'Gleiche Preise multiplizierst du: 4 · 2,50 € = 10 €, weil 2 · 2,50 € = 5 €', () => halb(.5) ? (([n, p]) => GR(`${n} · ${p} € = ? €`, n * p))([R(2, 9), R(2, 20)]) : (([n, c]) => GR(`${n} · ${euro(c)} = ? €`, n * c / 100))(zufall([[2, 250], [4, 250], [2, 150], [4, 125], [2, 450], [4, 75], [5, 120], [10, 150], [5, 220], [4, 150]]))],
      ['Preis für ein Stück', 2, 'Teile den Gesamtpreis: 4 Hefte kosten 12 €, ein Heft kostet 12 € : 4 = 3 €', () => { const n = R(2, 9), p = R(2, 15), [was, mz] = zufall([['Hefte', 'Heft'], ['Stifte', 'Stift'], ['Bälle', 'Ball'], ['Bücher', 'Buch']]); return GR(`Für die Klasse werden ${n} gleiche ${was} gekauft. Zusammen kosten sie ${n * p} €.${ablenk('Die Klasse hat 24 Kinder.')} Wie viel kostet ein ${mz}? 1 ${mz}: ? €`, p, null); }, 1.8],
      ['Preise addieren bis 1000 €', 2, 'Erst die Hunderter, dann die Zehner und Einer: 245 € + 180 € = 345 € + 80 € = 425 €', () => { const a = R(110, 690), b = R(110, 999 - a); return GR(`${a} € + ${b} € = ? €`, a + b); }],
      ['Wechselgeld bis 1000 €', 2, 'Rechne vom Preis hoch: 365 € + 35 € = 400 €, + 100 € = 500 €. Zurück: 135 €', () => { const z = zufall([200, 500, 500]), p = R(101, z - 1); return kauf(p * 100, z * 100, '€'); }, 1.2],
      ['Wechselgeld mit Cent', 2, 'Erst bis zum vollen Euro, dann weiter: 7,40 € + 60 ct = 8 €, + 2 € = 10 €. Zurück: 2,60 € = 260 ct', () => { const z = zufall([10, 20]), p = R(1, z - 1) * 100 + R(1, 19) * 5; return kauf(p, z * 100, 'ct'); }, 1.4],
      ['Halber Preis und Rabatt', 2, 'Halber Preis heißt: durch 2 teilen. 10 € Rabatt heißt: 10 € weniger.', () => halb(.5) ? (p => GR(`Die Hälfte von ${p} € ist ? €`, p / 2))(2 * R(5, 250)) : (([p, r]) => GR(`Preis ${p} €, ${r} € Rabatt: neuer Preis ? €`, p - r))([R(60, 500), zufall([5, 10, 20, 50])])],
      ['Große Beträge in Cent', 2, 'Das Komma trennt Euro und Cent: 12,50 € = 1250 ct', () => { const ct = R(10, 999) * 100 + R(0, 19) * 5; return GR(`${euro(ct)} = ? ct`, ct); }],
      ['Gemischt bis 1000 €', 2, 'Schau genau: Ist nach Euro oder nach Cent gefragt?', () => zufall([G[16], G[17], G[18], G[19], G[20], G[21], G[22]])()],
    ],
    levels: [
      { nr: 1, name: 'Grundlagen', schritte: [1, 2, 3, 4, 5, 6, 7, 8], text: 'Bis 20 €: Münzen und Scheine, Euro und Cent umrechnen, ergänzen und Wechselgeld.', tipp: '1 € = 100 ct.' },
      { nr: 2, name: 'Vertiefung', schritte: [9, 10, 11, 12, 13, 14, 15, 16], text: 'Bis 100 €: Kommaschreibweise, Preise addieren und subtrahieren, ergänzen und Wechselgeld.', tipp: 'Das Komma trennt Euro und Cent: 4,35 € = 4 € 35 ct.' },
      { nr: 3, name: 'Entfaltung', schritte: [17, 18, 19, 20, 21, 22, 23, 24], text: 'Bis 1000 €: mehrere Preise, Preis für ein Stück, Wechselgeld mit Cent und Rabatt.', tipp: 'Rechne beim Wechselgeld vom Preis hoch bis zum bezahlten Betrag.' },
    ],
  });

  // ------------------------------------------------------------ Thema 5: Größen umrechnen (24 Schritte, Level grl1–grl3)
  const EINH = { // [groß, klein, Faktor]
    mcm: ['m', 'cm', 100], cmmm: ['cm', 'mm', 10], kmm: ['km', 'm', 1000], hmin: ['h', 'min', 60], mins: ['min', 's', 60],
    kgg: ['kg', 'g', 1000], lml: ['l', 'ml', 1000], tkg: ['t', 'kg', 1000] };
  const umrechnen = (key, max = 9) => { const [g, k, f] = EINH[key], n = R(2, max); return halb(.5) ? GR(`${n} ${g} = ? ${k}`, n * f) : GR(`${n * f} ${k} = ? ${g}`, n); };
  const gemischtGr = key => { const [g, k, f] = EINH[key], n = R(1, 9), r = f === 60 ? R(1, 11) * 5 : f === 10 ? R(1, 9) : f === 100 ? R(1, 99) : R(1, 19) * 50;
    return halb(.55) ? GR(`${n} ${g} ${r} ${k} = ? ${k}`, n * f + r) : GR(`${n * f + r} ${k} = ${n} ${g} ? ${k}`, r); };
  const kommaGr = (key, nach) => { const [g, k, f] = EINH[key], n = R(1, 9), teil = zufall(nach), wert = n * f + teil * f / (nach.includes(25) || nach.includes(75) ? 100 : 10);
    const t = nach.includes(25) || nach.includes(75) ? (teil % 10 ? `${n},${String(teil).padStart(2, '0')}` : `${n},${teil / 10}`) : `${n},${teil}`; return GR(`${t} ${g} = ? ${k}`, wert); };
  const GRT = bauThema({ id: 'gr', lkey: 'grl', name: 'Größen umrechnen', kurz: ['Größen', 'umrechnen'], erste: 8,
    fehlerMuster: fehlerFaktor('Achte auf die Umrechnungszahl: 1 m = 100 cm, 1 km = 1000 m, 1 kg = 1000 g, 1 h = 60 min.'),
    stufen: [
      { name: 'Stufe 1', bereich: 'eine Einheit', grenze: 6000 },
      { name: 'Stufe 2', bereich: 'zwei Einheiten', grenze: 8000 },
      { name: 'Stufe 3', bereich: 'Kommazahlen', grenze: 10000 },
    ],
    liste: G => [
      // ---------- eine Einheit
      ['Meter und Zentimeter', 0, '1 m = 100 cm. Für Zentimeter hängst du zwei Nullen an: 3 m = 300 cm', () => umrechnen('mcm')],
      ['Zentimeter und Millimeter', 0, '1 cm = 10 mm. Für Millimeter hängst du eine Null an: 4 cm = 40 mm', () => umrechnen('cmmm')],
      ['Kilometer und Meter', 0, '1 km = 1000 m. Für Meter hängst du drei Nullen an: 2 km = 2000 m', () => umrechnen('kmm')],
      ['Stunden und Minuten', 0, '1 h = 60 min. Achtung: Hier sind es 60, nicht 100! 2 h = 120 min', () => umrechnen('hmin', 5)],
      ['Minuten und Sekunden', 0, '1 min = 60 s. 3 min = 60 s + 60 s + 60 s = 180 s', () => umrechnen('mins', 5)],
      ['Kilogramm und Gramm', 0, '1 kg = 1000 g. Für Gramm hängst du drei Nullen an: 4 kg = 4000 g', () => umrechnen('kgg')],
      ['Liter und Milliliter', 0, '1 l = 1000 ml. Für Milliliter hängst du drei Nullen an: 2 l = 2000 ml', () => umrechnen('lml')],
      ['Tage, Stunden und Wochen', 0, '1 Tag hat 24 h, 1 Woche hat 7 Tage.', () => halb(.5) ? (n => GR(`${n} Tage = ? h`, n * 24))(R(2, 4)) : (n => halb(.5) ? GR(`${n} Wochen = ? Tage`, n * 7) : GR(`${n * 7} Tage = ? Wochen`, n))(R(2, 9))],
      // ---------- zwei Einheiten
      ['Meter und Zentimeter gemischt', 1, '2 m 45 cm sind 200 cm und 45 cm, also 245 cm.', () => gemischtGr('mcm')],
      ['Kilometer und Meter gemischt', 1, '3 km 200 m sind 3000 m und 200 m, also 3200 m.', () => gemischtGr('kmm')],
      ['Stunden und Minuten gemischt', 1, '1 h 30 min sind 60 min und 30 min, also 90 min.', () => gemischtGr('hmin')],
      ['Kilogramm und Gramm gemischt', 1, '2 kg 500 g sind 2000 g und 500 g, also 2500 g.', () => gemischtGr('kgg')],
      ['Liter und Milliliter gemischt', 1, '1 l 250 ml sind 1000 ml und 250 ml, also 1250 ml.', () => gemischtGr('lml')],
      ['Halbe und Viertel', 1, '½ h = 30 min, ¼ h = 15 min, ½ kg = 500 g, ¼ kg = 250 g, ½ m = 50 cm', () => zufall([['½ h', 30, 'min'], ['¼ h', 15, 'min'], ['¾ h', 45, 'min'], ['½ kg', 500, 'g'], ['¼ kg', 250, 'g'], ['¾ kg', 750, 'g'], ['½ m', 50, 'cm'], ['¼ m', 25, 'cm'], ['½ l', 500, 'ml'], ['¼ l', 250, 'ml'], ['½ km', 500, 'm']].map(([a, l, k]) => GR(`${a} = ? ${k}`, l)))],
      ['Ergänzen zur nächsten Einheit', 1, 'Wie viel fehlt bis zur vollen Einheit? 65 cm + 35 cm = 1 m', () => zufall([
        () => { const v = R(1, 19) * 5; return GR(`${v} cm + ? cm = 1 m`, 100 - v); },
        () => { const v = R(1, 19) * 50; return GR(`${v} g + ? g = 1 kg`, 1000 - v); },
        () => { const v = R(1, 11) * 5; return GR(`${v} min + ? min = 1 h`, 60 - v); },
        () => { const v = R(1, 19) * 50; return GR(`${v} m + ? m = 1 km`, 1000 - v); },
        () => { const v = R(1, 19) * 50; return GR(`${v} ml + ? ml = 1 l`, 1000 - v); }])()],
      ['Zeitspannen in einer Stunde', 1, 'Rechne bis zur vollen Stunde: Von 8:15 Uhr bis 9:00 Uhr sind es 45 min.', () => { const h = R(7, 17), a = R(0, 10) * 5, b = R(a / 5 + 1, 12) * 5; return GR(`Von ${uhr(h * 60 + a)} bis ${uhr(h * 60 + b)}: ? min`, b - a); }, 1.3],
      // ---------- Kommazahlen
      ['Meter mit Komma', 2, 'Hinter dem Komma stehen die Zentimeter: 1,75 m = 1 m 75 cm = 175 cm; 2,5 m = 250 cm', () => halb(.5) ? kommaGr('mcm', [25, 50, 75, 10, 40, 80]) : kommaGr('mcm', [1, 2, 5, 8])],
      ['Kilogramm mit Komma', 2, '1,5 kg = 1 kg 500 g = 1500 g; 2,25 kg = 2250 g', () => halb(.5) ? kommaGr('kgg', [25, 50, 75]) : kommaGr('kgg', [1, 2, 5, 8])],
      ['Kilometer mit Komma', 2, '3,2 km = 3 km 200 m = 3200 m', () => kommaGr('kmm', [1, 2, 4, 5, 6, 8])],
      ['Tonnen und Kilogramm', 2, '1 t = 1000 kg. 2 t 400 kg = 2400 kg', () => halb(.5) ? umrechnen('tkg') : gemischtGr('tkg')],
      ['Liter mit Komma', 2, '1,5 l = 1 l 500 ml = 1500 ml', () => halb(.5) ? kommaGr('lml', [25, 50, 75]) : kommaGr('lml', [1, 2, 5, 8])],
      ['Zeitspannen über die volle Stunde', 2, 'Rechne in Schritten: 9:40 Uhr bis 10:00 Uhr sind 20 min, bis 11:15 Uhr noch 75 min. Zusammen 95 min.', () => { const a = R(7, 15) * 60 + R(1, 11) * 5, d = R(5, 30) * 5; return GR(`Von ${uhr(a)} bis ${uhr(a + d)}: ? min`, d); }, 1.4],
      ['Größen subtrahieren', 2, 'Rechne erst in die kleine Einheit um: 1 m − 35 cm = 100 cm − 35 cm = 65 cm', () => zufall([
        () => { const n = R(1, 5), v = R(1, 19) * 5; return GR(`${n} m ${M} ${v} cm = ? cm`, n * 100 - v); },
        () => { const n = R(1, 5), v = R(1, 19) * 50; return GR(`${n} kg ${M} ${v} g = ? g`, n * 1000 - v); },
        () => { const n = R(1, 3), v = R(1, 11) * 5; return GR(`${n} h ${M} ${v} min = ? min`, n * 60 - v); },
        () => { const n = R(1, 5), v = R(1, 19) * 50; return GR(`${n} l ${M} ${v} ml = ? ml`, n * 1000 - v); }])(), 1.2],
      ['Gemischt', 2, 'Schau erst auf die Einheiten: Wie viele kleine Einheiten sind eine große?', () => zufall([G[16], G[17], G[18], G[19], G[20], G[21], G[22]])()],
    ],
    levels: [
      { nr: 1, name: 'Grundlagen', schritte: [1, 2, 3, 4, 5, 6, 7, 8], text: 'Eine Einheit umrechnen: Längen, Zeit, Gewichte und Hohlmaße.', tipp: '1 m = 100 cm, 1 kg = 1000 g, 1 h = 60 min.' },
      { nr: 2, name: 'Vertiefung', schritte: [9, 10, 11, 12, 13, 14, 15, 16], text: 'Zwei Einheiten gemischt, halbe und viertel, ergänzen und Zeitspannen.', tipp: '2 m 45 cm = 245 cm.' },
      { nr: 3, name: 'Entfaltung', schritte: [17, 18, 19, 20, 21, 22, 23, 24], text: 'Kommazahlen, Tonnen, Zeitspannen über die volle Stunde und Größen subtrahieren.', tipp: '1,5 kg = 1 kg 500 g = 1500 g.' },
    ],
  });

  // ------------------------------------------------------------ Thema 6: Zeit (24 Schritte, Level ztl1–ztl3)
  // Uhrzeiten als Antwort: uz = true, l = Stunde · 100 + Minute (8:45 → 845; Eingabe zeigt 8:45). alt = weitere richtige Antworten
  // (analoge Uhr: 3:45 und 15:45; volle Stunden auch nur die Stunde). Analoge Uhr als Bild: uhr = { h, m }.
  const zz = n => String(n).padStart(2, '0');
  const hm = min => { min = ((min % 1440) + 1440) % 1440; return [Math.floor(min / 60), min % 60]; };
  const uz = min => { const [h, m] = hm(min); return `${h}:${zz(m)} Uhr`; };
  const uzWert = min => { const [h, m] = hm(min); return h * 100 + m; };
  const ZT = (t, l, extra = {}) => ({ op: 'zt', t, l, a: l, b: 0, ...extra });
  const ZU = (t, min, extra = {}) => { const w = uzWert(min); return ZT(t, w, { uz: true, alt: [...(w % 100 ? [] : [w / 100]), ...(w ? [] : [24, 2400])], ...extra }); };
  // Uhr ablesen: Antwort zwölfstündig, 24-Stunden-Schreibweise auch richtig; bei vollen Stunden reicht die Stunde
  const ablesen = (h, m, vor = '', extra = {}) => {
    const w = h * 100 + m, alt = [w + 1200, ...(m === 0 ? [h, h + 12] : []), ...(h === 12 ? [m] : [])];
    return ZT(`${vor}? Uhr`, w, { uz: true, alt, uhr: { h, m }, key: `uhr${vor}${h}:${m}`, ...extra });
  };
  const uhrZuf = (minuten) => [R(1, 12), zufall(minuten)];
  const dauer = min => min % 60 === 0 ? `${min / 60} h` : min < 60 ? `${min} min` : `${Math.floor(min / 60)} h ${min % 60} min`;
  function fehlerZeit(ergebnisse) {
    const f = ergebnisse.filter(e => !e.richtig && e.antwort !== null && e.antwort !== undefined && e.antwort !== '' && e.l != null);
    const hundert = f.filter(e => [40, 60].includes(Math.abs(e.antwort - e.l) % 100) && Math.abs(e.antwort - e.l) < 200).length;
    const zeiger = f.filter(e => e.uhr && e.antwort % 100 === e.l % 100 && e.antwort !== e.l).length;
    const out = [];
    if (hundert) out.push({ art: 'zeit', text: 'Achtung: Eine Stunde hat 60 Minuten, nicht 100. Nach 8:59 Uhr kommt 9:00 Uhr.' });
    if (zeiger) out.push({ art: 'zeiger', text: 'Schau beim kurzen Zeiger genau hin: Er zeigt die Stunde. Steht er zwischen zwei Zahlen, gilt die kleinere.' });
    return out;
  }
  const ZEIT = bauThema({ id: 'zt', lkey: 'ztl', name: 'Zeit', kurz: ['Zeit', 'Uhr und Zeitspannen'], erste: 6, fehlerMuster: fehlerZeit,
    stufen: [
      { name: 'Stufe 1', bereich: 'Uhr lesen', grenze: 9000 },
      { name: 'Stufe 2', bereich: 'Zeitpunkte und Zeitspannen', grenze: 10000 },
      { name: 'Stufe 3', bereich: 'Rechnen mit Zeit', grenze: 12000 },
    ],
    liste: G => [
      // ---------- Uhr lesen
      ['Volle Stunden ablesen', 0, 'Der lange Zeiger steht auf der 12. Der kurze Zeiger zeigt die Stunde: 3 Uhr.', () => ablesen(R(1, 12), 0)],
      ['Halbe Stunden ablesen', 0, 'Der lange Zeiger steht auf der 6: halb. Der kurze Zeiger steht zwischen 3 und 4: 3:30 Uhr.', () => ablesen(R(1, 12), 30)],
      ['Viertelstunden ablesen', 0, 'Langer Zeiger auf der 3: Viertel nach, 4:15 Uhr. Auf der 9: Viertel vor, 4:45 Uhr.', () => ablesen(...uhrZuf([15, 45, 15, 45, 30, 0]))],
      ['In 5-Minuten-Schritten ablesen', 0, 'Von Zahl zu Zahl sind es 5 Minuten. Zähle in Fünferschritten: 5, 10, 15, 20 …', () => ablesen(...uhrZuf([5, 10, 20, 25, 35, 40, 50, 55]))],
      ['Minutengenau ablesen', 0, 'Erst in Fünferschritten bis zur Zahl vor dem langen Zeiger, dann die kleinen Striche weiterzählen: 25, 26, 27.', () => ablesen(R(1, 12), R(1, 59)), 1.3],
      ['Vormittag und Nachmittag', 0, 'Nach 12 Uhr zählt man weiter: 1 Uhr nachmittags ist 13 Uhr, 8 Uhr abends ist 20 Uhr.', () => {
        const h = R(1, 11), m = zufall([0, 0, 15, 30, 45]), w = (h + 12) * 100 + m, wann = h <= 5 ? 'nachmittags' : 'abends';
        return halb(.5) ? ZT(`${h}:${zz(m)} Uhr ${wann} = ? Uhr`, w, { uz: true, alt: m ? [] : [h + 12], key: `nm${h}${m}` })
                        : ZT(`${h + 12}:${zz(m)} Uhr = ? Uhr ${wann}`, h * 100 + m, { uz: true, alt: m ? [] : [h], key: `vm${h}${m}` }); }],
      ['Minuten bis zur vollen Stunde', 0, 'Zähle vom langen Zeiger weiter bis zur 12: Von 3:40 Uhr bis 4:00 Uhr sind es 20 min.', () => { const [h, m] = uhrZuf([5, 10, 15, 20, 30, 35, 40, 45, 50, 55]);
        return ZT('bis zur vollen Stunde: ? min', 60 - m, { uhr: { h, m }, key: `bis${h}:${m}` }); }],
      ['Viertel, halbe, ganze Stunde', 0, '1 h = 60 min, ½ h = 30 min, ¼ h = 15 min, ¾ h = 45 min', () => zufall([['1 h', 60], ['½ h', 30], ['¼ h', 15], ['¾ h', 45], ['2 h', 120], ['1 ½ h', 90], ['3 h', 180], ['2 ½ h', 150]].map(([a, l]) => ZT(`${a} = ? min`, l)))],
      // ---------- Zeitpunkte und Zeitspannen
      ['Später: volle Stunden', 1, 'Zähle die Stunden weiter: 8:00 Uhr + 3 h = 11:00 Uhr', () => { const a = R(6, 18) * 60 + zufall([0, 0, 15, 30, 45]), d = R(1, 5); return ZU(`${uz(a)} + ${d} h = ? Uhr`, a + d * 60); }],
      ['Später: in derselben Stunde', 1, 'Nur die Minuten ändern sich: 8:10 Uhr + 25 min = 8:35 Uhr', () => { const h = R(6, 18), m = R(0, 8) * 5, d = R(1, (55 - m) / 5) * 5; return ZU(`${uz(h * 60 + m)} + ${d} min = ? Uhr`, h * 60 + m + d); }],
      ['Später: über die volle Stunde', 1, 'Erst bis zur vollen Stunde, dann weiter: 8:45 Uhr + 15 min = 9:00 Uhr, + 15 min = 9:15 Uhr', () => { const h = R(6, 18), m = R(7, 11) * 5, d = R((65 - m) / 5, 10) * 5; return ZU(`${uz(h * 60 + m)} + ${d} min = ? Uhr`, h * 60 + m + d); }],
      ['Früher', 1, 'Rechne rückwärts bis zur vollen Stunde: 9:20 Uhr − 20 min = 9:00 Uhr, − 20 min = 8:40 Uhr', () => { const a = R(7, 19) * 60 + R(0, 11) * 5, d = R(2, 11) * 5; return ZU(`${uz(a)} ${M} ${d} min = ? Uhr`, a - d); }],
      ['Zeitspanne in Stunden', 1, 'Zähle die Stunden: Von 8 Uhr bis 13 Uhr sind es 5 h.', () => { const a = R(6, 15), d = R(1, 8), m = zufall([0, 0, 30]); return ZT(`Von ${uz(a * 60 + m)} bis ${uz((a + d) * 60 + m)}: ? h`, d); }],
      ['Zeitspanne in einer Stunde', 1, 'Minuten abziehen: Von 8:15 Uhr bis 8:50 Uhr sind es 35 min.', () => { const h = R(6, 18), a = R(0, 9) * 5, b = R(a / 5 + 1, 11) * 5; return ZT(`Von ${uz(h * 60 + a)} bis ${uz(h * 60 + b)}: ? min`, b - a); }],
      ['Zeitspanne über die volle Stunde', 1, 'In zwei Schritten: 8:40 Uhr bis 9:00 Uhr sind 20 min, bis 9:25 Uhr noch 25 min. Zusammen 45 min.', () => { const a = R(6, 18) * 60 + R(7, 11) * 5, d = R((Math.ceil(a / 60) * 60 - a) / 5 + 1, 11) * 5; return ZT(`Von ${uz(a)} bis ${uz(a + d)}: ? min`, d); }],
      ['An der Uhr weiterrechnen', 1, 'Lies erst die Uhrzeit ab, dann rechne weiter: 2:50 Uhr + 20 min = 3:10 Uhr', () => { const [h, m] = uhrZuf([0, 10, 15, 20, 30, 40, 45, 50]), d = zufall([10, 15, 20, 25, 30, 45]);
        const e = h * 60 + m + d, [eh, em] = hm(e), h12 = eh > 12 ? eh - 12 : eh === 0 ? 12 : eh, w = h12 * 100 + em;
        return ZT(`in ${d} min: ? Uhr`, w, { uz: true, alt: [w + 1200, ...(h12 === 12 ? [em] : []), ...(em ? [] : [h12, h12 + 12])], uhr: { h, m }, key: `in${h}:${m}+${d}` }); }, 1.3],
      // ---------- Rechnen mit Zeit
      ['Zeitspanne in Stunden und Minuten', 2, 'Erst die vollen Stunden, dann die Minuten: 7:45 Uhr bis 10:20 Uhr = 2 h 35 min', () => { const a = R(6, 14) * 60 + R(0, 11) * 5, d = R(1, 4) * 60 + R(1, 11) * 5, h = Math.floor(d / 60), m = d % 60;
        return halb(.5) ? ZT(`Von ${uz(a)} bis ${uz(a + d)}: ${h} h ? min`, m) : ZT(`Von ${uz(a)} bis ${uz(a + d)}: ? h ${m} min`, h); }, 1.3],
      ['Lange Zeitspannen in Minuten', 2, 'Rechne die Stunden in Minuten um: Von 9:30 Uhr bis 11:00 Uhr = 1 h 30 min = 90 min', () => { const a = R(6, 15) * 60 + zufall([0, 15, 30, 45]), d = zufall([75, 90, 105, 120, 135, 150, 80, 100]); return ZT(`Von ${uz(a)} bis ${uz(a + d)}: ? min`, d); }, 1.3],
      ['Anfangszeit gesucht', 2, 'Rechne rückwärts: ? + 45 min = 10:15 Uhr. 10:15 Uhr − 45 min = 9:30 Uhr', () => { const e = R(8, 19) * 60 + R(0, 11) * 5, d = zufall([15, 20, 25, 30, 40, 45, 50, 90]); return ZU(`? Uhr + ${dauer(d)} = ${uz(e)}`, e - d); }, 1.3],
      ['Zeitdauern addieren', 2, 'Minuten zusammen, 60 min sind 1 h: 1 h 40 min + 35 min = 1 h 75 min = 2 h 15 min', () => { const h = R(0, 3), a = R(5, 11) * 5, b = R((65 - a) / 5, 11) * 5, s = h * 60 + a + b;
        return ZT(`${h ? h + ' h ' : ''}${a} min + ${b} min = ${Math.floor(s / 60)} h ? min`, s % 60); }, 1.2],
      ['Minuten und Sekunden', 2, '1 min = 60 s. 2 min 15 s = 120 s + 15 s = 135 s', () => zufall([
        () => { const m = R(1, 4), s = R(1, 11) * 5; return ZT(`${m} min ${s} s = ? s`, m * 60 + s); },
        () => { const t = R(65, 290); return ZT(`${t} s = ${Math.floor(t / 60)} min ? s`, t % 60); },
        () => { const a = R(70, 150), b = R(20, a - 30); return ZT(`${a} s ${M} ${b} s = ? s`, a - b); }])()],
      ['Über Mitternacht', 2, 'Nach 23:59 Uhr kommt 0:00 Uhr. Von 23:30 Uhr bis 0:15 Uhr sind es 45 min.', () => { const a = 1440 - R(1, 8) * 5 - zufall([0, 0, 60]), d = 1440 - a + R(1, 9) * 5;
        return halb(.5) ? ZU(`${uz(a)} + ${dauer(d)} = ? Uhr`, a + d) : ZT(`Von ${uz(a)} bis ${uz(a + d)}: ? min`, d); }, 1.3],
      ['Fahrplan', 2, 'Abfahrt + Fahrzeit = Ankunft: Der Bus fährt um 7:48 Uhr ab und braucht 25 min. Er kommt um 8:13 Uhr an.', () => { const ab = R(6, 17) * 60 + R(0, 59), d = R(8, 55), was = zufall(['Bus', 'Zug']);
        const n = zufall([...NAMEN_M, ...NAMEN_W]), ziel = was === 'Bus' ? zufall(['Alsfeld', 'Schlitz', 'Herbstein', 'Grebenhain']) : zufall(['Fulda', 'Gießen', 'Alsfeld']);
        return zufall([() => ZU(`${n} fährt mit dem ${was} von Lauterbach nach ${ziel}. Der ${was} fährt um ${uz(ab)} ab. Die Fahrt dauert ${d} min.${ablenk(`Eine Fahrkarte kostet ${R(3, 9)} €.`)} Wann kommt ${n} an? Ankunft: ? Uhr`, ab + d), () => ZT(`${n} fährt mit dem ${was} von Lauterbach nach ${ziel}. Abfahrt ist um ${uz(ab)}, Ankunft um ${uz(ab + d)}.${ablenk(`Unterwegs hält der ${was} ${R(3, 8)}-mal.`)} Wie lange dauert die Fahrt? Fahrzeit: ? min`, d)])(); }, 2],
      ['Gemischt', 2, 'Lies genau: Ist eine Uhrzeit oder eine Zeitspanne gesucht?', () => zufall([G[10], G[11], G[14], G[16], G[17], G[18], G[19], G[21], G[22]])()],
    ],
    levels: [
      { nr: 1, name: 'Grundlagen', schritte: [1, 2, 3, 4, 5, 6, 7, 8], text: 'Die Uhr lesen: volle, halbe und Viertelstunden, Minuten, Vormittag und Nachmittag.', tipp: 'Der kurze Zeiger zeigt die Stunde, der lange die Minuten.' },
      { nr: 2, name: 'Vertiefung', schritte: [9, 10, 11, 12, 13, 14, 15, 16], text: 'Zeitpunkte später und früher, Zeitspannen in Stunden und Minuten.', tipp: 'Rechne erst bis zur vollen Stunde.' },
      { nr: 3, name: 'Entfaltung', schritte: [17, 18, 19, 20, 21, 22, 23, 24], text: 'Lange Zeitspannen, Anfangszeit, Dauern addieren, Sekunden, Mitternacht und Fahrplan.', tipp: '1 h = 60 min, 1 min = 60 s.' },
    ],
  });

  // ------------------------------------------------------------ Sachaufgaben: mehrere Sätze mit Lebensweltbezug (Lauterbach),
  // manchmal mit einer Zahl, die für die Rechnung nicht gebraucht wird (ablenk). Am Ende steht kurz, was gesucht ist („Zusammen: ? €“).
  const sach = (t, l, extra = {}) => ZT(t, l, { key: t, sach: true, ...extra });
  // Vorlagen reihum in gemischter Reihenfolge, damit nicht zweimal hintereinander dieselbe Geschichte kommt
  // BT_SAAT: Aufgaben sollen aus einer Zahl wieder genau so entstehen (Detail-Seite des Grundschul-Checks), dann ohne Gedächtnis
  const reihum = () => { let q = []; return xs => { if (global.BT_SAAT) return zufall(xs); if (!q.length) q = xs.map((_, i) => i).sort(() => Math.random() - .5); return xs[q.pop()]; }; };
  const RH_PLUS = reihum(), RH_MINUS = reihum(), RH_MAL = reihum(), RH_GETEILT = reihum();

  // ------------------------------------------------------------ Schriftliches Rechnen (gemeinsam für Thema 7 und 8)
  // sch = { zeilen: [{ op, z, v, luecke, nach }], linie, richtung, pdfLeer }: Aufgabe untereinander im Karo.
  //   z: Zeichen der Zeile (Ziffern, ·, :, =), v: Versatz von rechts (in Kästchen), luecke: Anzahl Eingabekästchen in dieser Zeile
  //   (genau eine Zeile hat sie), nach: Zeichen hinter der Lücke, linie: Strich unter dieser Zeile, richtung: 'rl' (Ergebnis von rechts
  //   nach links eintippen, wie beim schriftlichen Rechnen) oder 'lr' (Division), pdfLeer: leere Karo-Zeilen fürs Blatt (Teilzeilen, Langform)
  const S = n => String(n);
  // ue: Überträge je Spalte von rechts (ue[i] = Übertrag in Spalte i); dann steht über dem Strich eine Zeile mit kleinen Übertragskästchen
  const SP = (t, l, zeilen, linie, extra = {}) => { const { richtung = 'rl', pdfLeer = 0, leerNach = linie, ue = null, ...rest } = extra;
    return { op: 'sp', t, l, a: l, b: 0, key: t, sch: { zeilen, linie, richtung, pdfLeer, leerNach, ue }, ...rest }; };
  const zahlN = n => R(10 ** (n - 1), 10 ** n - 1);
  const stelle = (x, i) => Math.floor(x / 10 ** i) % 10;
  const uebertraegeAdd = zs => { let c = 0, n = 0; const L = Math.max(...zs.map(z => S(z).length)); for (let i = 0; i < L; i++) { const s = zs.reduce((t, z) => t + stelle(z, i), c); c = Math.floor(s / 10); if (c) n++; } return n; };
  const uebertraegeSub = (m, ss) => { let c = 0, n = 0; const L = S(m).length; for (let i = 0; i < L; i++) { const u = ss.reduce((t, z) => t + stelle(z, i), c), o = stelle(m, i); c = 0; while (u > o + 10 * c) c++; if (c) n++; } return n; };
  const ueAdd = zs => { const L = Math.max(...zs.map(z => S(z).length)), ue = [0]; let c = 0; for (let i = 0; i < L - 1; i++) { c = Math.floor((zs.reduce((t, z) => t + stelle(z, i), 0) + c) / 10); ue.push(c); } return ue; };
  const ueSub = (m, ss) => { const L = S(m).length, ue = [0]; let c = 0; for (let i = 0; i < L - 1; i++) { const u = ss.reduce((t, z) => t + stelle(z, i), c), o = stelle(m, i); c = 0; while (u > o + 10 * c) c++; ue.push(c); } return ue; };
  const ohneUebertragAdd = zs => { const L = Math.max(...zs.map(z => S(z).length)); let r = 0; for (let i = 0; i < L; i++) r += (zs.reduce((t, z) => t + stelle(z, i), 0) % 10) * 10 ** i; return r; };
  const kleinVonGross = (m, s) => { const L = S(m).length; let r = 0; for (let i = 0; i < L; i++) r += Math.abs(stelle(m, i) - stelle(s, i)) * 10 ** i; return r; };
  // Addition: Längen der Summanden, Bedingung an die Zahl der Überträge
  const plus = (laengen, pruef, bis = Infinity) => { for (let v = 0; v < 600; v++) { const zs = laengen.map(zahlN), u = uebertraegeAdd(zs), l = zs.reduce((a, b) => a + b, 0); if ((pruef(u) && l <= bis) || v === 599) {
    return SP(`${zs.join(' + ')} = ?`, l, [{ z: S(zs[0]) }, ...zs.slice(1).map(z => ({ op: '+', z: S(z) })), { luecke: S(l).length }], zs.length - 1, { art: 'plus', zahlen: zs, ue: ueAdd(zs) }); } } };
  const minus = (lm, ls, pruef, extra) => { for (let v = 0; v < 400; v++) { const m = extra && extra.m ? extra.m() : zahlN(lm), ss = ls.map(n => zahlN(n)), sum = ss.reduce((a, b) => a + b, 0);
    if (sum >= m || sum < 10) continue; const u = uebertraegeSub(m, ss); if (pruef(u) || v === 399) { const l = m - sum;
      return SP(`${m} ${M} ${ss.join(` ${M} `)} = ?`, l, [{ z: S(m) }, ...ss.map(z => ({ op: '−', z: S(z) })), { luecke: S(l).length }], ss.length, { art: 'minus', zahlen: [m, ...ss], ue: ueSub(m, ss) }); } } };
  // Lücke in einer Zeile (Summand oder Subtrahend gesucht)
  const plusLuecke = () => { const a = zahlN(3), b = zahlN(3), s = a + b; return SP(`${a} + ? = ${s}`, b, [{ z: S(a) }, { op: '+', luecke: S(b).length }, { z: S(s) }], 1, { art: 'plus', zahlen: [a, b] }); };
  const minusLuecke = () => { const s = zahlN(3), l = R(100, 999 - Math.min(899, s % 900)); const m = s + l < 1000 ? s + l : s + R(10, 999 - s);
    const d = m - s; return SP(`${m} ${M} ? = ${d}`, s, [{ z: S(m) }, { op: '−', luecke: S(s).length }, { z: S(d) }], 1, { art: 'minus', zahlen: [m, s] }); };
  // Multiplikation: erste Zeile „345 · 23“; Zehner zuerst – jede Teilzeile endet unter ihrer Ziffer des zweiten Faktors
  const malZeile = (a, b) => ({ z: `${a}·${b}` });
  const teile2 = (a, b) => S(b).split('').map((d, i) => ({ wert: a * +d, v: S(b).length - 1 - i }));
  const malEin = (a, b) => SP(`${a} · ${b} = ?`, a * b, [malZeile(a, b), { luecke: S(a * b).length }], 0, { art: 'mal', zahlen: [a, b] });
  const malZwei = (a, b) => SP(`${a} · ${b} = ?`, a * b, [malZeile(a, b), { luecke: S(a * b).length }], 0, { art: 'mal', zahlen: [a, b], pdfLeer: S(b).length,
    ...(b % 10 ? { mzeilen: teile2(a, b).map(x => ({ z: S(x.wert), v: x.v })), mue: ueAdd(teile2(a, b).map(x => x.wert * 10 ** x.v)) } : {}) });   // mzeilen: Teilzeilen zum Eintragen am Bildschirm, mue: Überträge beim Addieren
  const malTeil = (a, b, welche) => { const t = teile2(a, b), zs = [malZeile(a, b)];
    t.forEach((x, i) => { if (i < welche) zs.push({ z: S(x.wert), v: x.v }); else if (i === welche) zs.push({ luecke: S(x.wert).length, v: x.v }); });
    return SP(`${a} · ${b}: Teilzeile ${welche + 1} = ?`, t[welche].wert, zs, -1, { art: 'teil', zahlen: [a, b] }); };
  const malSumme = (a, b) => { const t = teile2(a, b); return SP(`${a} · ${b} = ? (Teilzeilen ${t.map(x => x.wert).join(', ')})`, a * b,
    [malZeile(a, b), ...t.map(x => ({ z: S(x.wert), v: x.v })), { luecke: S(a * b).length }], t.length, { art: 'mal', zahlen: [a, b], ue: ueAdd(t.map(x => x.wert * 10 ** x.v)) }); };
  // Division: „672 : 4 = ▢▢▢“ in einer Zeile, Ergebnis von links nach rechts; Platz für die Langform auf dem Blatt
  // Treppchen (Langform) zum Eintragen am Bildschirm: je Schritt die Malzahl zum Abziehen, darunter Rest und heruntergeholte Ziffer.
  // Zeile: { z: Ziffern, ende: unter welcher Ziffer des Dividenden sie enden, minus: wird abgezogen (Strich darunter) }
  const treppchen = (a, b) => { const D = S(a).split('').map(Number), zs = []; let ende = 0, x = D[0]; if (x < b && D.length > 1) x = x * 10 + D[++ende];
    for (;;) { const p = Math.floor(x / b) * b, d = x - p; zs.push({ z: S(p), ende, minus: true }); if (ende === D.length - 1) { zs.push({ z: S(d), ende }); return zs; } x = d * 10 + D[++ende]; zs.push({ z: S(d) + D[ende], ende }); } };
  // vorn bleibt eine Spalte frei für das Minuszeichen; auf dem Blatt immer gleich viele Zeilen (genug für das längste Treppchen)
  const geteilt = (a, b) => { const q = Math.floor(a / b), r = a % b;
    return SP(`${a} : ${b} = ?`, q, [{ z: ` ${a}:${b}=`, luecke: S(q).length, nach: r ? `R${r}` : '' }], -1, { richtung: 'lr', art: 'div', zahlen: [a, b], pdfLeer: 2 * S(a).length, leerNach: 0, treppe: treppchen(a, b) }); };
  const geteiltRest = (a, b) => { const q = Math.floor(a / b), r = a % b;
    return SP(`${a} : ${b} = ${q} Rest ?`, r, [{ z: ` ${a}:${b}=${q}R`, luecke: 1 }], -1, { richtung: 'lr', art: 'rest', zahlen: [a, b], pdfLeer: 2 * S(a).length, leerNach: 0, treppe: treppchen(a, b) }); };
  const divZahl = (n, b, mitNull) => { for (let v = 0; v < 300; v++) { // Dividend mit n Stellen, durch b teilbar; bei 4 Stellen ist die Tausenderziffer durch b teilbar
    const q = R(Math.max(10, Math.ceil(10 ** (n - 1) / b)), Math.floor((10 ** n - 1) / b)), a = q * b;
    if (n === 4 && stelle(a, 3) % b) continue;
    if (mitNull === true && !S(q).slice(0, -1).includes('0') && v < 250) continue;   // Null möglichst in der Mitte (206), nicht nur am Ende (70)
    if (mitNull === false && S(q).includes('0')) continue; return a; } return 84; };
  function fehlerSchriftlich(ergebnisse) {
    const f = ergebnisse.filter(e => !e.richtig && e.antwort !== null && e.antwort !== undefined && e.antwort !== '' && e.zahlen);
    const out = [];
    if (f.some(e => e.art === 'plus' && e.l === e.zahlen.reduce((a, b) => a + b, 0) && e.antwort === ohneUebertragAdd(e.zahlen)))
      out.push({ art: 'uebertrag', text: 'Denk an den Übertrag: Wird eine Spalte 10 oder mehr, schreibst du die Einer hin und nimmst die 1 in die nächste Spalte mit.' });
    if (f.some(e => e.art === 'minus' && e.zahlen.length === 2 && e.antwort === kleinVonGross(e.zahlen[0], e.zahlen[1])))
      out.push({ art: 'ergaenzen', text: 'Rechne nicht „kleine Zahl von großer Zahl“. Ergänze von unten nach oben: 8 + ? = 13, schreibe 5 und nimm 1 mit.' });
    if (f.some(e => (e.art === 'div' || e.art === 'rest') && S(e.antwort).length < S(e.l).length))
      out.push({ art: 'null', text: 'Vergiss die Null im Ergebnis nicht: Passt der Teiler nicht hinein, schreibst du 0 und ziehst die nächste Ziffer herunter.' });
    return out;
  }

  // ------------------------------------------------------------ Thema 7: Schriftlich Plus und Minus (24 Schritte, Level sal1–sal3)
  const SA = bauThema({ id: 'sa', lkey: 'sal', name: 'Schriftlich: Plus und Minus', kurz: ['Schriftlich:', 'Plus und Minus'], erste: 1, fehlerMuster: fehlerSchriftlich,
    stufen: [
      { name: 'Stufe 1', bereich: 'addieren', grenze: 25000 },
      { name: 'Stufe 2', bereich: 'subtrahieren', grenze: 30000 },
      { name: 'Stufe 3', bereich: 'anwenden', grenze: 40000 },
    ],
    liste: G => [
      // ---------- addieren
      ['Addieren ohne Übertrag', 0, 'Schreibe Einer unter Einer, Zehner unter Zehner. Rechne von rechts nach links: erst die Einer, dann die Zehner, dann die Hunderter.', () => plus([3, 3], u => u === 0, 999)],
      ['Addieren mit einem Übertrag', 0, 'Ist eine Spalte 10 oder mehr, schreibe die Einer hin und die 1 klein in die nächste Spalte: 7 + 5 = 12, schreibe 2, 1 im Sinn.', () => plus([3, 3], u => u === 1, 999)],
      ['Addieren mit mehreren Überträgen', 0, 'Den Übertrag rechnest du in der nächsten Spalte mit: 1 + 4 + 8 = 13, schreibe 3, 1 im Sinn.', () => plus([3, 3], u => u >= 2, 999)],
      ['Vierstellige Zahlen addieren', 0, 'Genauso wie bei dreistelligen Zahlen, nur mit einer Spalte mehr: die Tausender.', () => plus([4, 4], u => u >= 1), 1.2],
      ['Verschieden lange Zahlen addieren', 0, 'Schreibe die Zahlen rechtsbündig: Einer unter Einer. Wo eine Ziffer fehlt, rechnest du mit 0.', () => plus([4, zufall([2, 3])], u => u >= 1)],
      ['Drei Zahlen addieren', 0, 'Addiere in jeder Spalte alle drei Ziffern. Der Übertrag kann auch 2 sein.', () => plus([3, 3, 3], u => u >= 1), 1.3],
      ['Drei verschieden lange Zahlen', 0, 'Rechtsbündig schreiben, dann Spalte für Spalte von rechts addieren.', () => plus([4, 3, 2], u => u >= 1), 1.3],
      ['Große Zahlen addieren', 0, 'Auch bei großen Zahlen: Spalte für Spalte von rechts, den Übertrag nicht vergessen.', () => plus([zufall([5, 6]), zufall([4, 5])], u => u >= 2), 1.4],
      // ---------- subtrahieren (Ergänzungsverfahren)
      ['Subtrahieren ohne Übertrag', 1, 'Ergänze von unten nach oben: 3 + ? = 8, schreibe 5. Rechne von rechts nach links.', () => minus(3, [3], u => u === 0)],
      ['Subtrahieren mit einem Übertrag', 1, 'Ist die untere Ziffer größer: 8 + ? = 13, schreibe 5 und schreibe die 1 klein in die nächste Spalte unten.', () => minus(3, [3], u => u === 1)],
      ['Subtrahieren mit mehreren Überträgen', 1, 'Den Übertrag rechnest du unten dazu: 4 + 1 = 5, 5 + ? = 12, schreibe 7, 1 im Sinn.', () => minus(3, [3], u => u >= 2)],
      ['Mit Null in der oberen Zahl', 1, 'Auch bei einer 0 oben ergänzt du: 6 + ? = 10, schreibe 4, 1 im Sinn.', () => minus(3, [zufall([2, 3])], u => u >= 1, { m: () => zufall([R(1, 9) * 100 + R(1, 9), R(1, 9) * 100, R(1, 9) * 100 + R(1, 9) * 10, 1000]) })],
      ['Vierstellige Zahlen subtrahieren', 1, 'Genauso wie bei dreistelligen Zahlen, nur mit einer Spalte mehr.', () => minus(4, [4], u => u >= 1), 1.2],
      ['Verschieden lange Zahlen subtrahieren', 1, 'Rechtsbündig schreiben. Wo unten eine Ziffer fehlt, ergänzt du von 0 aus (mit Übertrag von 1).', () => minus(4, [zufall([2, 3])], u => u >= 1)],
      ['Zwei Zahlen abziehen', 1, 'Rechne in jeder Spalte die unteren Ziffern zusammen und ergänze dann bis zur oberen: 4 + 3 = 7, 7 + ? = 12.', () => minus(4, [3, 3], u => u >= 1), 1.4],
      ['Große Zahlen subtrahieren', 1, 'Auch bei großen Zahlen: Spalte für Spalte von rechts ergänzen.', () => minus(zufall([5, 6]), [zufall([4, 5])], u => u >= 2), 1.4],
      // ---------- anwenden
      ['Lücke in der Plusaufgabe', 2, 'Gesucht ist eine Zahl in der Mitte: Rechne unten minus oben. 812 − 345 = 467', () => plusLuecke(), 1.3],
      ['Lücke in der Minusaufgabe', 2, 'Gesucht ist die Zahl, die abgezogen wird: oben minus unten. 812 − 345 = 467', () => minusLuecke(), 1.3],
      ['Überschlag', 2, 'Runde jede Zahl auf Hunderter und rechne dann: 389 + 512 ≈ 400 + 500 = 900', () => { const a = R(110, 890), b = R(110, 890), ra = Math.round(a / 100) * 100, rb = Math.round(b / 100) * 100;
        return halb(.5) || ra <= rb ? ZT(`Runde zuerst auf Hunderter: ${a} + ${b} ≈ ?`, ra + rb, { key: `ue${a}+${b}` }) : ZT(`Runde zuerst auf Hunderter: ${a} ${M} ${b} ≈ ?`, ra - rb, { key: `ue${a}-${b}` }); }],
      ['Plus und Minus in einer Rechnung', 2, 'Rechne von links nach rechts: erst addieren, dann das Ergebnis schriftlich subtrahieren.', () => { const a = zahlN(3), b = zahlN(3), c = R(100, a + b - 50); return ZT(`${a} + ${b} ${M} ${c} = ?`, a + b - c); }, 1.6],
      ['Sachaufgaben: zusammen', 2, 'Lies genau: Welche Zahlen brauchst du? Zusammen heißt addieren. Schreibe die Zahlen untereinander und rechne schriftlich.', () => RH_PLUS([
        () => { const a = R(320, 890), b = R(45, 129), n = zufall(NAMEN_W); return sach(`${n} ist 11 Jahre alt und möchte ein neues Fahrrad. Im Fahrradladen in Lauterbach kostet das Rad ${a} €. Dazu braucht sie einen Helm für ${b} €.${ablenk('Der Laden hat montags bis samstags geöffnet.')} Wie viel kostet beides zusammen? Zusammen: ? €`, a + b); },
        () => { const a = R(1250, 3800), b = R(850, 2900), k = R(19, 26); return sach(`Die Klasse 5b wandert von der Schule an der Wascherde zur Burg Eisenbach. Bis zum Waldrand sind es ${a} m. Danach geht es noch ${b} m bergauf bis zur Burg.${ablenk(`Mit dabei sind ${k} Kinder.`)} Wie lang ist der ganze Weg? Weg: ? m`, a + b); },
        () => { const a = R(230, 690), b = R(190, 590); return sach(`Im Hohhaus-Museum in Lauterbach wird gezählt. Am Samstag kommen ${a} Besucher, am Sonntag ${b} Besucher.${ablenk('Eine Führung durch das Museum dauert 45 Minuten.')} Wie viele Besucher waren es am ganzen Wochenende? Zusammen: ? Besucher`, a + b); },
        () => { const a = R(1200, 4800), b = R(900, 3900), t = R(12, 38); return sach(`Auf dem Ferienhof Zinn in Rimlos wird Heu gelagert. Im Juni werden ${a} kg eingefahren, im Juli noch einmal ${b} kg.${ablenk(`Auf dem Hof leben ${t} Tiere.`)} Wie viel Heu ist es zusammen? Zusammen: ? kg`, a + b); },
        () => { const a = R(380, 960), b = R(240, 870); return sach(`Die Buchhandlung Das Buch in Lauterbach zählt ihre verkauften Bücher. Im November waren es ${a} Bücher. Im Dezember kamen ${b} Bücher dazu, weil viele Geschenke gekauft wurden.${ablenk('Ein Kinderbuch kostet etwa 12 €.')} Wie viele Bücher wurden in beiden Monaten verkauft? Zusammen: ? Bücher`, a + b); },
        () => { const a = R(310, 890), b = R(240, 760), n = zufall(NAMEN_M); return sach(`${n} sammelt mit seiner Klasse Pfandflaschen für die Klassenkasse. In der ersten Woche kommen ${a} Flaschen zusammen, in der zweiten Woche ${b} Flaschen.${ablenk('Für jede Flasche gibt es 25 ct.')} Wie viele Flaschen sind es insgesamt? Insgesamt: ? Flaschen`, a + b); }])(), 2.4],
      ['Sachaufgaben: Unterschied', 2, 'Lies genau: Wie viel fehlt? Wie viel mehr? Dann rechnest du minus. Nicht jede Zahl im Text brauchst du.', () => RH_MINUS([
        () => { const a = R(320, 590), b = R(110, a - 60), n = zufall(NAMEN_M); return sach(`${n} wünscht sich eine Spielkonsole. Sie kostet ${a} €. Er hat schon ${b} € gespart.${ablenk('Jeden Monat bekommt er 15 € Taschengeld.')} Wie viel Geld fehlt ihm noch? Es fehlen: ? €`, a - b); },
        () => { const a = R(12600, 14100), b = R(1800, 6900); return sach(`In Lauterbach leben etwa ${fz(a)} Menschen. In einer Nachbargemeinde im Vogelsberg leben ${fz(b)} Menschen.${ablenk('Beide Orte liegen etwa 9 km voneinander entfernt.')} Wie viele Menschen leben in Lauterbach mehr? Unterschied: ? Menschen`, a - b); },
        () => { const a = R(280, 640), b = R(90, a - 40), n = zufall(NAMEN_W); return sach(`${n} hat sich in der Buchhandlung Das Buch einen dicken Roman gekauft. Das Buch hat ${a} Seiten. Bis heute hat sie ${b} Seiten gelesen.${ablenk('Jeden Abend liest sie etwa 20 Seiten.')} Wie viele Seiten muss sie noch lesen? Noch: ? Seiten`, a - b); },
        () => { const a = R(900, 1500), b = R(260, a - 120); return sach(`Beim Schulfest der Schule an der Wascherde soll Geld für neue Spielgeräte gesammelt werden. Das Ziel sind ${a} €. Bis zum Mittag sind ${b} € in der Kasse.${ablenk('Das Fest dauert bis 17 Uhr.')} Wie viel Geld fehlt noch bis zum Ziel? Es fehlen: ? €`, a - b); },
        () => { const a = R(1800, 4200), b = R(700, a - 300), n = zufall(NAMEN_M); return sach(`${n} trainiert für den Lauterbacher Stadtlauf. Die Strecke ist ${a} m lang. Nach ${b} m macht er eine kurze Trinkpause.${ablenk('Am Lauf nehmen 230 Kinder teil.')} Wie viele Meter muss er nach der Pause noch laufen? Noch: ? m`, a - b); }])(), 2.4],
      ['Große Zahlen gemischt', 2, 'Erst schauen: plus oder minus? Dann Spalte für Spalte von rechts.', () => halb(.5) ? plus([6, zufall([5, 6])], u => u >= 2) : minus(6, [zufall([5, 6])], u => u >= 2), 1.5],
      ['Gemischt', 2, 'Schau genau auf das Rechenzeichen: plus addieren, minus ergänzen.', () => zufall([G[2], G[3], G[4], G[5], G[10], G[11], G[12], G[13], G[14]])(), 1.3],
    ],
    levels: [
      { nr: 1, name: 'Grundlagen', schritte: [1, 2, 3, 4, 5, 6, 7, 8], text: 'Schriftlich addieren: mit Übertrag, vierstellige, verschieden lange, drei und große Zahlen.', tipp: 'Einer unter Einer, von rechts nach links rechnen.' },
      { nr: 2, name: 'Vertiefung', schritte: [9, 10, 11, 12, 13, 14, 15, 16], text: 'Schriftlich subtrahieren im Ergänzungsverfahren: mit Übertrag, mit Null, zwei Zahlen abziehen.', tipp: 'Ergänze von unten nach oben.' },
      { nr: 3, name: 'Entfaltung', schritte: [17, 18, 19, 20, 21, 22, 23, 24], text: 'Lücken, Überschlag, Plus und Minus in einer Rechnung, Sachaufgaben und große Zahlen.', tipp: 'Erst überschlagen, dann genau rechnen.' },
    ],
  });

  // ------------------------------------------------------------ Thema 8: Schriftlich Mal und Geteilt (24 Schritte, Level sml1–sml3)
  const ohneNull = (lo, hi) => { for (;;) { const b = R(lo, hi); if (!S(b).includes('0')) return b; } };
  const ziffernOhne = (n, f) => { for (let v = 0; v < 300; v++) { const a = zahlN(n); if (S(a).split('').every(d => +d * f < 10)) return a; } return 12; };
  const SM = bauThema({ id: 'sm', lkey: 'sml', name: 'Schriftlich: Mal und Geteilt', kurz: ['Schriftlich:', 'Mal und Geteilt'], erste: 1, fehlerMuster: fehlerSchriftlich,
    stufen: [
      { name: 'Stufe 1', bereich: 'mal einstellig', grenze: 25000 },
      { name: 'Stufe 2', bereich: 'mal zweistellig und geteilt', grenze: 35000 },
      { name: 'Stufe 3', bereich: 'Rest und anwenden', grenze: 40000 },
    ],
    liste: G => [
      // ---------- mal einstellig
      ['Mal einstellig ohne Übertrag', 0, 'Rechne von rechts nach links: erst Einer mal Zahl, dann Zehner mal Zahl. 32 · 3 = 96', () => { const f = R(2, 4); return malEin(ziffernOhne(zufall([2, 3]), f), f); }],
      ['Zweistellig mal einstellig', 0, 'Mit Übertrag: 4 · 7 = 28, schreibe 8, 2 im Sinn. Dann 3 · 7 = 21, + 2 = 23.', () => { const f = R(3, 9); return malEin(R(13, 99), f); }],
      ['Dreistellig mal einstellig', 0, 'Spalte für Spalte von rechts. Den Übertrag rechnest du nach dem Malnehmen dazu.', () => malEin(zahlN(3), R(3, 9)), 1.2],
      ['Vierstellig mal einstellig', 0, 'Genauso, nur eine Spalte mehr. Die Merkzahl im Kopf behalten.', () => malEin(zahlN(4), R(3, 9)), 1.3],
      ['Mit Null in der Zahl', 0, 'Null mal eine Zahl ist 0. Den Übertrag aber trotzdem dazurechnen: 0 · 6 + 4 = 4.', () => { const h = R(1, 9), e = R(1, 9); return malEin(zufall([h * 100 + e, h * 1000 + R(1, 9) * 10 + e, h * 100 + R(1, 9) * 10]), R(3, 9)); }, 1.2],
      ['Mal Zehnerzahlen', 0, 'Rechne ohne die Null und hänge sie dann an: 34 · 20 = 34 · 2 · 10 = 680', () => { const a = R(12, 99), z = R(2, 9) * 10; return ZT(`${a} · ${z} = ?`, a * z); }],
      ['Erste Teilzeile', 0, 'Zehner zuerst: 345 · 23, erst 345 · 2 = 690. Die Teilzeile endet unter der 2.', () => malTeil(R(12, 99), ohneNull(12, 49), 0), 1.2],
      ['Zweite Teilzeile', 0, 'Dann die Einer: 345 · 3 = 1035. Diese Teilzeile steht eine Stelle weiter rechts.', () => malTeil(R(12, 99), ohneNull(12, 49), 1), 1.2],
      // ---------- mal zweistellig und geteilt
      ['Teilzeilen addieren', 1, 'Zum Schluss beide Teilzeilen addieren: 690 + 1035. Achte auf die verschobene Stelle.', () => malSumme(zahlN(zufall([2, 3])), ohneNull(12, 49)), 1.3],
      ['Zweistellig mal zweistellig', 1, 'Zehner zuerst, dann die Einer eine Stelle weiter rechts, dann addieren.', () => malZwei(R(12, 99), ohneNull(12, 99)), 1.5],
      ['Dreistellig mal zweistellig', 1, 'Wie bei zweistelligen Zahlen: zwei Teilzeilen, dann addieren.', () => malZwei(zahlN(3), ohneNull(12, 99)), 1.8],
      ['Überschlag beim Malnehmen', 1, 'Runde beide Zahlen auf Zehner: 48 · 21 ≈ 50 · 20 = 1000', () => { const a = R(12, 98), b = R(12, 98), ra = Math.round(a / 10) * 10, rb = Math.round(b / 10) * 10; return ZT(`Runde zuerst auf Zehner: ${a} · ${b} ≈ ?`, ra * rb, { key: `uem${a}·${b}` }); }],
      ['Zweistellig geteilt durch einstellig', 1, 'Von links: Wie oft passt 4 in 9? 2-mal, 2 · 4 = 8, 9 − 8 = 1. Die 6 herunterziehen: 16 : 4 = 4.', () => { const b = R(2, 6); return geteilt(divZahl(2, b), b); }],
      ['Dreistellig geteilt durch einstellig', 1, 'Immer: teilen, malnehmen, minus, herunterziehen. 672 : 4 = 168', () => { const b = R(3, 9); return geteilt(divZahl(3, b, false), b); }, 1.3],
      ['Mit Null im Ergebnis', 1, 'Passt der Teiler nicht in die Zahl, schreibe 0 und ziehe die nächste Ziffer herunter: 618 : 3 = 206', () => { const b = R(2, 9); return geteilt(divZahl(3, b, true), b); }, 1.3],
      ['Vierstellig geteilt durch einstellig', 1, 'Die erste Ziffer ist durch den Teiler teilbar. Dann weiter wie gewohnt: 8 432 : 4 = 2 108', () => { const b = R(2, 9); return geteilt(divZahl(4, b), b); }, 1.5],
      // ---------- Rest und anwenden
      ['Geteilt mit Rest', 2, 'Bleibt am Ende etwas übrig, ist das der Rest: 97 : 4 = 24 Rest 1, denn 24 · 4 = 96.', () => { const b = R(3, 9), a = R(2, 9) * b * R(1, 3) + R(1, b - 1); return halb(.5) ? geteilt(Math.min(a, 99), b) : geteiltRest(Math.min(a, 99), b); }, 1.2],
      ['Dreistellig mit Rest', 2, 'Rechne bis zum Ende. Was zuletzt übrig bleibt, ist der Rest: 734 : 6 = 122 Rest 2', () => { const b = R(3, 9), a = divZahl(3, b, false) + R(1, b - 1); return a > 999 ? geteiltRest(700 + 1, 3) : halb(.5) ? geteilt(a, b) : geteiltRest(a, b); }, 1.4],
      ['Geteilt durch Zehnerzahlen', 2, 'Nimm bei beiden Zahlen eine Null weg: 840 : 20 = 84 : 2 = 42', () => { const z = R(2, 9) * 10, q = R(2, 49); return ZT(`${q * z} : ${z} = ?`, q); }],
      ['Malaufgaben in Sachaufgaben', 2, 'Gleich viel mehrmals heißt malnehmen. Lies genau, welche Zahlen du brauchst, und rechne schriftlich.', () => RH_MAL([
        () => { const n = R(18, 28), p = R(34, 89); return sach(`Die Klasse 5a fährt für drei Tage ins Schullandheim. ${n} Kinder fahren mit. Jedes Kind bezahlt ${p} € für Fahrt, Essen und Unterkunft.${ablenk('Die Busfahrt dauert 2 Stunden.')} Wie viel Geld kommt zusammen? Zusammen: ? €`, n * p); },
        () => { const n = R(4, 9), k = R(124, 389), x = R(6, 14); return sach(`Auf dem Ferienhof Zinn in Rimlos werden Äpfel geerntet. Am Ende stehen ${n} volle Kisten im Hof. In jeder Kiste liegen ${k} Äpfel.${ablenk(`Bei der Ernte haben ${x} Kinder geholfen.`)} Wie viele Äpfel sind es insgesamt? Insgesamt: ? Äpfel`, n * k); },
        () => { const t = R(14, 28), s = R(23, 65), n = zufall(NAMEN_M); return sach(`${n} hat sich vorgenommen, mehr zu lesen. Er liest ${t} Tage lang jeden Tag ${s} Seiten.${ablenk('Sein Lieblingsbuch hat er schon 3-mal gelesen.')} Wie viele Seiten liest er in dieser Zeit insgesamt? Insgesamt: ? Seiten`, t * s); },
        () => { const k = R(145, 380), n = zufall(NAMEN_W); return sach(`Im Sommer hat die Eisdiele am Marktplatz in Lauterbach jeden Tag geöffnet. An jedem Tag einer Woche verkauft sie etwa ${k} Kugeln Eis.${ablenk(`${n} isst am liebsten Erdbeere, eine Kugel kostet 2 €.`)} Wie viele Kugeln sind es in 7 Tagen? Insgesamt: ? Kugeln`, 7 * k); },
        () => { const km = R(14, 48), t = R(18, 23); return sach(`Ein Schulbus bringt jeden Morgen Kinder aus den Dörfern zur Schule an der Wascherde. Auf seiner Runde fährt er ${km} km. Im Januar gibt es ${t} Schultage.${ablenk('Im Bus sitzen meistens 35 Kinder.')} Wie viele Kilometer fährt der Bus im Januar für die Morgenrunde? Insgesamt: ? km`, km * t); }])(), 2.4],
      ['Geteiltaufgaben in Sachaufgaben', 2, 'Gerecht verteilen oder aufteilen heißt teilen. Lies genau, welche Zahlen du brauchst, und rechne schriftlich.', () => RH_GETEILT([
        () => { const n = R(3, 8), p = R(24, 128); return sach(`Beim Flohmarkt auf dem Lauterbacher Marktplatz verkaufen ${n} Kinder alte Spielsachen. Am Ende haben sie zusammen ${n * p} € eingenommen. Sie teilen das Geld gerecht auf.${ablenk('Der Flohmarkt hat 5 Stunden gedauert.')} Wie viel Geld bekommt jedes Kind? Jedes Kind: ? €`, p); },
        () => { const n = R(4, 9), st = R(18, 45); return sach(`Für die Theateraufführung werden in der Aula ${n * st} Stühle aufgestellt. Sie stehen in ${n} gleich langen Reihen.${ablenk('Die Aufführung beginnt um 18 Uhr.')} Wie viele Stühle stehen in jeder Reihe? Je Reihe: ? Stühle`, st); },
        () => { const je = zufall([6, 10]), k = R(24, 96); return sach(`Die Hühner auf dem Ferienhof Zinn legen in einer Woche ${je * k} Eier. Die Eier werden in Schachteln mit je ${je} Eiern verpackt.${ablenk('Auf dem Hof leben 85 Hühner.')} Wie viele Schachteln werden voll? Schachteln: ?`, k); },
        () => { const n = R(3, 8), m = R(250, 980); return sach(`Ein Rundweg um Lauterbach ist ${n * m} m lang. Die Gruppe teilt ihn in ${n} gleich lange Abschnitte und macht nach jedem Abschnitt eine Pause.${ablenk('Die Wanderung beginnt um 9 Uhr.')} Wie lang ist ein Abschnitt? Ein Abschnitt: ? m`, m); },
        () => { const n = R(4, 9), p = R(12, 39), z = R(22, 28); return sach(`Die Klasse kauft für das Klassenfrühstück ein. Der Einkauf kostet ${n * p} €. Das Geld wird gleichmäßig aus ${n} Gruppenkassen bezahlt.${ablenk(`In der Klasse sind ${z} Kinder.`)} Wie viel bezahlt jede Gruppe? Jede Gruppe: ? €`, p); }])(), 2.4],
      ['Große Zahlen mal einstellig', 2, 'Spalte für Spalte von rechts, die Merkzahl im Kopf behalten.', () => malEin(zahlN(5), R(3, 9)), 1.5],
      ['Mit Null im zweiten Faktor', 2, 'Hat der zweite Faktor eine 0 (z. B. 30), ist die Teilzeile mit 0 nur Nullen. Rechne 412 · 30 = 412 · 3 · 10.', () => { const a = zahlN(3), b = R(2, 9) * 10; return malZwei(a, b); }, 1.4],
      ['Gemischt', 2, 'Schau genau auf das Rechenzeichen: mal oder geteilt?', () => zufall([G[2], G[3], G[9], G[10], G[13], G[14], G[15], G[16]])(), 1.4],
    ],
    levels: [
      { nr: 1, name: 'Grundlagen', schritte: [1, 2, 3, 4, 5, 6, 7, 8], text: 'Schriftlich mal einstellig, mit Null, mal Zehnerzahlen und die ersten Teilzeilen.', tipp: 'Von rechts nach links, Merkzahl im Kopf.' },
      { nr: 2, name: 'Vertiefung', schritte: [9, 10, 11, 12, 13, 14, 15, 16], text: 'Mal zweistellig, Überschlag und schriftlich geteilt durch einstellig.', tipp: 'Teilen, malnehmen, minus, herunterziehen.' },
      { nr: 3, name: 'Entfaltung', schritte: [17, 18, 19, 20, 21, 22, 23, 24], text: 'Geteilt mit Rest, durch Zehnerzahlen, Sachaufgaben und große Zahlen.', tipp: 'Probe: Ergebnis mal Teiler plus Rest.' },
    ],
  });

  // ------------------------------------------------------------ Thema 9: Dezimalzahlen (24 Schritte, Level dzl1–dzl3)
  // Antworten sind Kommazahlen (l als Zahl, z. B. 3.45; der Ziffernblock hat in diesem Thema eine Komma-Taste).
  // Schriftlich mit Komma: Komma unter Komma, fehlende Stellen mit 0 aufgefüllt; die Lücke ist ein Muster wie '__,__'.
  const rn = x => Math.round(x * 1000) / 1000;
  const dk = x => String(rn(x)).replace('.', ',');                       // 3.45 → „3,45“
  const DZ = (t, l, extra = {}) => ({ op: 'dz', t, l: rn(l), a: rn(l), b: 0, ...extra });
  const zehntel = (lo, hi) => R(lo * 10, hi * 10) / 10;
  const ohneGanz = (lo, hi, st) => { for (;;) { const x = R(Math.round(lo * 10 ** st), Math.round(hi * 10 ** st)); if (x % 10 ** st && (st < 2 || x % 10)) return x / 10 ** st; } };
  const kommaStr = (x, st) => x.toFixed(st).replace('.', ',');
  // schriftlich mit Komma: Zahlen mit gleich vielen Nachkommastellen (st), skaliert als ganze Zahlen gerechnet
  const kommaSch = (art) => { for (let v = 0; v < 300; v++) {
    const st = R(1, 2), A = R(art === 'plus' ? 10 ** st : 3 * 10 ** st, 999 * (st === 1 ? 10 : 1) + 9), B = R(10 ** (st - 1) + 1, art === 'plus' ? 99 * 10 ** st : A - 10 ** st);
    if (art === 'minus' && (B >= A || B < 10)) continue;
    const L = art === 'plus' ? A + B : A - B, a = kommaStr(A / 10 ** st, st), b = kommaStr(B / 10 ** st, st);
    const ue0 = art === 'plus' ? ueAdd([A, B]) : ueSub(A, [B]); if (!ue0.some(x => x) && v < 200) continue;
    const ue = [...ue0.slice(0, st), 0, ...ue0.slice(st)];
    const lz = String(L).padStart(st + 1, '0'), muster = '_'.repeat(lz.length - st) + ',' + '_'.repeat(st);
    return SP(`${a} ${art === 'plus' ? '+' : M} ${b} = ?`, L / 10 ** st, [{ z: a }, { op: art === 'plus' ? '+' : '−', z: b }, { luecke: muster }], 1, { art: 'k' + art, dez: st, ue, op: 'dz' }); } };
  function fehlerDZ(ergebnisse) {
    const f = ergebnisse.filter(e => !e.richtig && typeof e.antwort === 'number' && !isNaN(e.antwort) && e.l);
    const out = [];
    if (f.some(e => [10, 100, 1000].some(m => Math.abs(e.antwort - e.l * m) < 1e-9 || Math.abs(e.antwort * m - e.l) < 1e-9)))
      out.push({ art: 'komma', text: 'Achte auf die Stelle des Kommas: Die Ziffern stimmen, das Komma steht an der falschen Stelle.' });
    if (f.some(e => /größere|kleinere/.test(e.t)))
      out.push({ art: 'vergleich', text: 'Längere Zahlen sind nicht immer größer: Vergleiche Stelle für Stelle von links. 0,7 ist größer als 0,65.' });
    return out;
  }
  const DEZ = bauThema({ id: 'dz', lkey: 'dzl', name: 'Dezimalzahlen', kurz: ['Dezimalzahlen', 'Zahlen mit Komma'], erste: 6, fehlerMuster: fehlerDZ, komma: true,
    stufen: [
      { name: 'Stufe 1', bereich: 'Zehntel und Hundertstel', grenze: 7000 },
      { name: 'Stufe 2', bereich: 'im Kopf rechnen', grenze: 9000 },
      { name: 'Stufe 3', bereich: 'Hundertstel und schriftlich', grenze: 12000 },
    ],
    liste: G => [
      // ---------- Zehntel und Hundertstel
      ['Zehntel als Kommazahl', 0, 'Die Zehntel stehen direkt hinter dem Komma: 7 Zehntel = 0,7; 2 Ganze und 3 Zehntel = 2,3', () => halb(.4) ? (z => DZ(`${z} Zehntel = ?`, z / 10))(R(1, 9)) : (([g, z]) => DZ(`${g} Ganze und ${z} Zehntel = ?`, g + z / 10))([R(1, 19), R(1, 9)])],
      ['Kommazahlen in der Stellenwerttafel', 0, 'E = Einer, z = Zehntel, h = Hundertstel: 3 E 4 z 5 h = 3,45', () => { const e = R(0, 9), z = halb(.2) ? 0 : R(1, 9), h = R(1, 9);
        return DZ(`${e ? e + ' E ' : ''}${z || e ? z + ' z ' : ''}${h} h = ?`, e + z / 10 + h / 100); }],
      ['Ziffern hinter dem Komma', 0, 'Die erste Stelle hinter dem Komma sind die Zehntel, die zweite die Hundertstel. 4,58 hat 5 Zehntel und 8 Hundertstel.', () => { const x = R(1, 99) + R(10, 99) / 100, zif = dk(x).split(',')[1];
        if (zif.length < 2) return DZ(`Zehntel-Ziffer von ${dk(x)}: ?`, +zif[0], { key: 'zh' + x });
        return halb(.5) ? DZ(`Zehntel-Ziffer von ${dk(x)}: ?`, +zif[0], { key: 'z' + x }) : DZ(`Hundertstel-Ziffer von ${dk(x)}: ?`, +zif[1], { key: 'h' + x }); }],
      ['Brüche als Kommazahl', 0, 'Zehntel: eine Stelle nach dem Komma. Hundertstel: zwei Stellen. 3 Zehntel = 0,3; 27 Hundertstel = 0,27; 9 Hundertstel = 0,09', () => zufall([
        () => { const z = R(1, 9); return DZ(`${z}/10 = ?`, z / 10); },
        () => { const h = R(11, 99); return h % 10 ? DZ(`${h}/100 = ?`, h / 100) : DZ(`${h + 1}/100 = ?`, (h + 1) / 100); },
        () => { const h = R(1, 9); return DZ(`${h}/100 = ?`, h / 100); }])()],
      ['Zahlenstrahl mit Zehnteln', 0, 'Zwischen zwei ganzen Zahlen liegen 10 Zehntel. Zähle die Striche: 2,1; 2,2; 2,3 …', () => { const g = R(0, 9), z = R(1, 9);
        return { op: 'zs', von: g, bis: g + 1, schritt: .1, a: rn(g + z / 10), b: 0, l: rn(g + z / 10), t: `Zahlenstrahl ${g} bis ${g + 1}: ?` }; }],
      ['Kommazahlen vergleichen', 0, 'Vergleiche Stelle für Stelle von links: 0,7 und 0,65. 7 Zehntel sind mehr als 6 Zehntel, also ist 0,7 größer.', () => { for (;;) {
        const g = R(0, 9), a = g + R(1, 9) / 10, b = g + R(11, 99) / 100; if (Math.abs(a - b) < .001 || Math.round(b * 100) % 10 === 0) continue;
        const gr = halb(.5), paar = halb(.5) ? [a, b] : [b, a], l = gr ? Math.max(a, b) : Math.min(a, b);
        return DZ(`Die ${gr ? 'größere' : 'kleinere'} Zahl von ${dk(paar[0])} und ${dk(paar[1])} ist ?`, l); } }],
      ['Ergänzen bis 1', 0, 'Ergänze bis 10 Zehntel: 0,6 + 0,4 = 1. Bei Hundertstel bis 100 Hundertstel: 0,25 + 0,75 = 1', () => halb(.55) ? (z => DZ(`0,${z} + ? = 1`, (10 - z) / 10))(R(1, 9)) : (h => DZ(`${dk(h / 100)} + ? = 1`, (100 - h) / 100))(R(1, 19) * 5)],
      ['Gemischt', 0, 'Schau genau hin: Zehntel oder Hundertstel?', () => zufall([G[0], G[1], G[2], G[3], G[5], G[6]])()],
      // ---------- im Kopf rechnen
      ['Zehntel addieren', 1, 'Rechne mit Zehnteln: 6 Zehntel + 8 Zehntel = 14 Zehntel = 1,4. Also: 2,6 + 0,8 = 3,4', () => { const a = ohneGanz(.1, 9.9, 1), b = zehntel(.1, .9); return DZ(`${dk(a)} + ${dk(b)} = ?`, a + b); }],
      ['Zehntel subtrahieren', 1, 'Zieh erst bis zur ganzen Zahl ab, dann den Rest: 3,2 − 0,5 = 3,2 − 0,2 − 0,3 = 2,7', () => { for (;;) { const a = zehntel(1, 9.9), b = zehntel(.1, .9); if (b < a && rn(a - b) > 0) return DZ(`${dk(a)} ${M} ${dk(b)} = ?`, a - b); } }],
      ['Ergänzen zur nächsten ganzen Zahl', 1, 'Wie viel fehlt bis zur nächsten ganzen Zahl? 4,3 + 0,7 = 5; 6,75 + 0,25 = 7', () => { const g = R(1, 19); return halb(.55) ? (z => DZ(`${dk(g + z / 10)} + ? = ${g + 1}`, (10 - z) / 10))(R(1, 9)) : (h => DZ(`${dk(g + h / 100)} + ? = ${g + 1}`, (100 - h) / 100))(R(1, 19) * 5); }],
      ['Mal 10, 100 und 1000', 1, 'Mal 10: Das Komma rückt eine Stelle nach rechts. 3,45 · 10 = 34,5; 3,45 · 100 = 345', () => { const m = zufall([10, 10, 100, 100, 1000]), x = halb(.5) ? ohneGanz(.1, 9.9, 1) : ohneGanz(.01, 9.99, 2); return DZ(`${dk(x)} · ${m} = ?`, x * m); }],
      ['Geteilt durch 10, 100 und 1000', 1, 'Geteilt durch 10: Das Komma rückt eine Stelle nach links. 45 : 10 = 4,5; 45 : 100 = 0,45', () => { const d = zufall([10, 10, 100, 100, 1000]), x = d === 1000 || halb(.6) ? ohneVielfaches(11, 999, 10) : ohneGanz(1, 99, 1); return DZ(`${dk(x)} : ${d} = ?`, x / d); }],
      ['Kommazahl mal einstellig', 1, 'Rechne ohne Komma: 3 · 4 = 12. Dann setze das Komma wie in der Aufgabe: 0,3 · 4 = 1,2', () => { const x = ohneGanz(.1, 2.5, 1), b = R(2, 9); return DZ(`${dk(x)} · ${b} = ?`, x * b); }],
      ['Runden', 1, 'Schau auf die Stelle dahinter: Bei 0 bis 4 rundest du ab, bei 5 bis 9 auf. 3,46 ≈ 3,5 (auf Zehntel); 7,8 ≈ 8 (auf Ganze)', () => halb(.55)
        ? (x => DZ(`Runde auf Zehntel: ${dk(x)} ≈ ?`, Math.round(Math.round(x * 100) / 10) / 10, { schritt: .1 }))(ohneGanz(.11, 19.99, 2))
        : (x => DZ(`Runde auf Ganze: ${dk(x)} ≈ ?`, Math.round(Math.round(x * 10) / 10), { schritt: 1 }))(ohneGanz(1.1, 29.9, 1))],
      ['Gemischt', 1, 'Erst schauen: plus, minus, mal oder geteilt? Wohin rückt das Komma?', () => zufall([G[8], G[9], G[10], G[11], G[12], G[13], G[14]])()],
      // ---------- Hundertstel und schriftlich
      ['Hundertstel addieren und subtrahieren', 2, 'Achte auf die Stellen: 0,5 = 0,50. Also 0,25 + 0,5 = 0,25 + 0,50 = 0,75', () => { for (;;) {
        const a = R(1, 499) / 100, b = zufall([R(1, 9) / 10, R(1, 99) / 100]), plus = halb(.5);
        if (Math.round(a * 100) % 10 === 0) continue; if (!plus && b >= a) continue;
        return plus ? DZ(`${dk(a)} + ${dk(b)} = ?`, a + b) : DZ(`${dk(a)} ${M} ${dk(b)} = ?`, a - b); } }],
      ['Schriftlich addieren mit Komma', 2, 'Komma unter Komma! Dann rechnest du wie gewohnt von rechts nach links. Das Komma kommt im Ergebnis genau darunter.', () => kommaSch('plus'), 3],
      ['Schriftlich subtrahieren mit Komma', 2, 'Komma unter Komma! Ergänze von unten nach oben wie gewohnt. Das Komma kommt im Ergebnis genau darunter.', () => kommaSch('minus'), 3],
      ['Preise mit Komma', 2, 'Rechne erst die Euro, dann die Cent: 3,50 € + 2,75 € = 5 € + 1,25 € = 6,25 €', () => halb(.55)
        ? (([a, b]) => DZ(`${kommaStr(a / 100, 2)} € + ${kommaStr(b / 100, 2)} € = ? €`, (a + b) / 100))([R(1, 19) * 100 + R(1, 19) * 5, R(1, 19) * 100 + R(1, 19) * 5])
        : (([z, p]) => DZ(`${z} € ${M} ${kommaStr(p / 100, 2)} € = ? €`, (z * 100 - p) / 100))(zufall([[10, R(101, 999)], [20, R(101, 1999)], [5, R(101, 499)]]))],
      ['Mal und geteilt durch 10, 100, 1000', 2, 'Mal: Das Komma rückt nach rechts. Geteilt: Das Komma rückt nach links. Für jede Null eine Stelle.', () => { const m = zufall([10, 100, 1000]);
        if (halb(.5)) { const x = ohneGanz(.001, 9.999, zufall([2, 3])); return DZ(`${dk(x)} · ${m} = ?`, x * m); }
        const x = ohneGanz(.1, 99.9, 1), d = m === 1000 ? 100 : m; return DZ(`${dk(x)} : ${d} = ?`, x / d); }],
      ['Kommazahl geteilt durch einstellig', 2, 'Rechne ohne Komma: 48 : 2 = 24. Dann setze das Komma wie in der Aufgabe: 4,8 : 2 = 2,4', () => { for (;;) { const q = R(1, 49) / 10, b = R(2, 9); if (Math.round(q * 10) % 10) return DZ(`${dk(q * b)} : ${b} = ?`, q); } }],
      ['Kommazahl mal Kommazahl', 2, 'Rechne ohne Komma: 3 · 2 = 6. Das Ergebnis hat so viele Stellen hinter dem Komma wie beide Zahlen zusammen: 0,3 · 0,2 = 0,06', () => { const a = halb(.6) ? R(1, 9) / 10 : ohneGanz(1.1, 2.5, 1), b = R(1, 9) / 10; return DZ(`${dk(a)} · ${dk(b)} = ?`, a * b); }, 1.3],
      ['Gemischt', 2, 'Schau genau auf das Rechenzeichen und auf die Stellen hinter dem Komma.', () => zufall([G[16], G[19], G[20], G[21], G[22]])()],
    ],
    levels: [
      { nr: 1, name: 'Grundlagen', schritte: [1, 2, 3, 4, 5, 6, 7, 8], text: 'Zehntel und Hundertstel: Stellenwerttafel, Brüche, Zahlenstrahl, vergleichen und ergänzen.', tipp: '1 Ganzes = 10 Zehntel = 100 Hundertstel.' },
      { nr: 2, name: 'Vertiefung', schritte: [9, 10, 11, 12, 13, 14, 15, 16], text: 'Im Kopf: Zehntel addieren und subtrahieren, mal und geteilt durch 10, 100, 1000, runden.', tipp: 'Mal 10: Das Komma rückt eine Stelle nach rechts.' },
      { nr: 3, name: 'Entfaltung', schritte: [17, 18, 19, 20, 21, 22, 23, 24], text: 'Hundertstel, schriftlich mit Komma, Preise, geteilt und mal mit Kommazahlen.', tipp: 'Schriftlich: Komma unter Komma.' },
    ],
  });


  // ------------------------------------------------------------ Kurze Anweisung zu jeder Aufgabe (lang: online über der Aufgabe, kurz: Kopf des Päckchens im PDF)
  const STELLEN_NAMEN = { HT: 'Hunderttausender', ZT: 'Zehntausender', T: 'Tausender', H: 'Hunderter', Z: 'Zehner', E: 'Einer', z: 'Zehntel', h: 'Hundertstel' };
  const legende = t => Object.keys(STELLEN_NAMEN).filter(x => new RegExp(`(^|[\\d\\s?])${x}(\\s|$)`).test(t)).map(x => `${x}\u00a0=\u00a0${STELLEN_NAMEN[x]}`).join(', ');
  const REIHE = { 10: ['Zehner', '10, 20, 30 …'], 100: ['Hunderter', '100, 200, 300 …'], 1000: ['Tausender', '1000, 2000, 3000 …'], 10000: ['Zehntausender', '10 000, 20 000 …'], 100000: ['Hunderttausender', '100 000, 200 000 …'], 1: ['Ganze', '1, 2, 3 …'], 0.1: ['Zehntel', '0,1; 0,2; 0,3 …'] };
  // Was gekauft wird, passend zum Preis (Cent); gleicher Preis, gleiche Ware
  const ware = c => { const [, w] = [[500, ['Ein Heft', 'Ein Eis', 'Ein Stift']], [2000, ['Ein Buch', 'Ein Ball', 'Ein Kartenspiel']], [10000, ['Ein Rucksack', 'Ein Brettspiel', 'Ein Pullover']], [Infinity, ['Ein Fahrrad', 'Ein Handy', 'Ein Tablet']]].find(([bis]) => c < bis); return w[Math.round(c / 5) % 3]; };
  global.BT_AUFTRAG = (a, f) => {
    const t = a.t, A = (lang, kurz = '') => ({ lang, kurz }), TIPPE = ' Tippe 830 für 8:30 Uhr.', art = f && f.art;
    if (a.auf) return A(a.auf, a.kurz ?? a.auf);
    if (a.sach || (!a.sch && t.length > 60)) return A('Lies genau. Vielleicht brauchst du nicht jede Zahl.', 'Lies genau.');
    if (a.op === 'zs') return A('Auf welche Zahl zeigt der Pfeil?', 'Auf welche Zahl zeigt der Pfeil?');
    if (a.uhr) return /^bis/.test(t) ? A('Wie viele Minuten sind es bis zur nächsten vollen Stunde?', 'Bis zur nächsten vollen Stunde') : /^in /.test(t) ? A(`Wie spät ist es ${t.split(':')[0].replace(' min', ' Minuten')}?${TIPPE}`, 'Wie spät ist es dann?') : A('Wie spät ist es?' + TIPPE, 'Wie spät ist es?');
    if (a.sch) {
      const kl = a.sch.ue && a.sch.ue.some(x => x > 0) ? ' In die kleinen Kästchen kommt der Übertrag.' : '';
      if (a.art === 'teil') { const n = +t.match(/Teilzeile (\d)/)[1], [x, y] = a.zahlen; return A(`Rechne nur die ${n === 1 ? 'erste' : 'zweite'} Teilzeile: ${x} · ${String(y)[n - 1]}`, `Nur die ${n === 1 ? 'erste' : 'zweite'} Teilzeile`); }
      if (/Teilzeilen/.test(t)) return A('Addiere die beiden Teilzeilen.' + kl, 'Addiere die Teilzeilen.');
      if (a.art === 'rest') return A('Rechne in Treppchenform. Welcher Rest (R) bleibt übrig?', 'Welcher Rest (R) bleibt?');
      if (a.art === 'div') return a.zahlen[0] % a.zahlen[1] ? A('Rechne schriftlich in Treppchenform.', 'Rechne schriftlich.') : A('Rechne schriftlich in Treppchenform.', 'Rechne schriftlich.');
      if (!/= \?$/.test(t)) return A('Welche Zahl fehlt?' + kl, 'Welche Zahl fehlt?');
      return A('Rechne schriftlich.' + kl);
    }
    if (a.g) return a.g.bild.art === 'kauf' ? A(`${ware(a.g.bild.preis)} kostet ${a.g.bild.preis % 100 ? (a.g.bild.preis / 100).toFixed(2).replace('.', ',') : a.g.bild.preis / 100} €. Du bezahlst mit ${a.g.bild.bezahlt / 100} €. Wie viel Geld bekommst du zurück?${/ct/.test(a.g.nach) ? ' Antworte in Cent.' : ''}`, 'Du kaufst etwas. Wie viel bekommst du zurück?') : /\+ \?/.test(t) ? A('Wie viel fehlt noch?', 'Wie viel fehlt noch?') : A('Wie viel Geld ist es zusammen?', 'Wie viel ist es zusammen?');
    if (/^Runde zuerst/.test(t)) return A('Runde jede Zahl. Rechne dann mit den gerundeten Zahlen.', 'Erst runden, dann rechnen');
    if (/^Runde auf/.test(t)) { const [n, bsp] = REIHE[a.schritt]; return A(`Welche Zahl ist am nächsten? ${n}: ${bsp}`, `${n}: ${bsp}`); }
    if (a.op === 'nz') { const [n, bsp] = REIHE[a.schritt]; return A(`Zwischen welchen beiden liegt die Zahl? ${n}: ${bsp}`, `${n}: ${bsp}`); }
    if (a.op === 'nb') return / vor /.test(t) ? A('Welche Zahl kommt direkt davor?', '') : A('Welche Zahl kommt direkt danach?', '');
    if (a.op === 'vg') return A('Vergleiche die Zahlen. Schreibe die passende auf.', 'Vergleiche.');
    if (a.op === 'gk') return A('Benutze jede Ziffer genau einmal.', 'Jede Ziffer genau einmal');
    if (a.op === 'zf') return A('Wie geht die Reihe weiter?', 'Wie geht es weiter?');
    if (a.op === 'zw') return A('Schreibe das Wort als Zahl.', 'Schreibe als Zahl.');
    if (/-Ziffer von/.test(t)) return A('Welche Ziffer steht an dieser Stelle?', 'Eine Ziffer gesucht');
    if (/^Die (größere|kleinere)/.test(t)) return A('Vergleiche die Zahlen. Schreibe die passende auf.', 'Vergleiche.');
    if (a.op === 'st' || a.op === 'bu' || a.op === 'dz') { const l = legende(t); if (l) return A(l, l.length <= 34 ? l : a.op === 'bu' ? 'Rechne um.' : /= \?$/.test(t) ? 'Schreibe als Zahl.' : 'Welche Zahl fehlt?'); }
    if (a.uz) return /^\? Uhr/.test(t) ? A('Um wie viel Uhr geht es los?' + TIPPE, 'Wann geht es los?') : /nachmittags = |abends = /.test(t) ? A('Wie heißt die Uhrzeit, wenn man bis 24 Uhr zählt?' + TIPPE, 'Zähle bis 24 Uhr.') : /nachmittags$|abends$/.test(t) ? A('Wie sagt man die Uhrzeit im Alltag?' + TIPPE, 'Uhrzeit im Alltag') : A('Welche Uhrzeit ist es dann?' + TIPPE, 'Welche Uhrzeit ist es dann?');
    if (/^Von .* bis /.test(t)) return A('Wie viel Zeit vergeht?', 'Wie viel Zeit vergeht?');
    if (/Rabatt/.test(t)) return A('Rabatt heißt: Es wird billiger. Was kostet es jetzt?', 'Rabatt: Es wird billiger.');
    if (/€ = .*€ \+/.test(t)) return A('Zerlege in Euro und Cent.', 'Zerlege in Euro und Cent.');
    if (/^(gr|zt)$/.test(a.op) && /[a-z€]/i.test(t.replace('Hälfte von', '').replace('Die', '').replace('ist', ''))) { if (/[+] \?/.test(t)) return A('Wie viel fehlt noch?', 'Wie viel fehlt noch?'); if (!/[+\u2212·:]|Hälfte/.test(t)) return A('Rechne in die andere Einheit um.', 'Rechne um.'); const eh = new Set(t.match(/€|ct|cm|km|mm|kg|ml|min|[mglsh](?![a-z])/g)); if (eh.size > 1) return A('Rechne aus. Achte auf die Einheiten.', 'Achte auf die Einheiten.'); }
    if (art === 'mauer') return A('Zwei Steine nebeneinander ergeben zusammen den Stein darüber.');
    if (art === 'dreieck') return A(f.mal ? 'Zwei Zahlen innen malgenommen ergeben die Zahl außen dazwischen.' : 'Zwei Zahlen innen zusammengezählt ergeben die Zahl außen dazwischen.');
    if (art === 'pfeil' || art === 'strich') return A('Welche Zahl fehlt?');
    return /(=|ist) \?( [a-z€]+)?$/.test(f && f.t || t) ? A('Rechne aus.') : A('Welche Zahl fehlt?', 'Welche Zahl fehlt?');
  };

  global.BT_THEMEN = { pm: PM, md: MD, sw: SWT, ge: GE, gr: GRT, zt: ZEIT, sa: SA, sm: SM, dz: DEZ };
  global.btThemaVon = k => typeof k === 'string' && global.BT_THEMEN[k.slice(0, 2)] || PM;   // weitere Themen: themen2.js
  global.BT_BAU = { bauThema, M };
  global.BT = PM;
})(typeof window !== 'undefined' ? window : globalThis);
