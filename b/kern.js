/* Basistraining – Kern (ohne Oberfläche)
 * 47 feine Schritte „Kopfrechnen Plus und Minus“ (bis 20: 16, bis 100: 17, bis 1000: 14) mit Rechenstrategien
 * (verliebte Zahlen, Zehnerübergang, fast verdoppeln, + 9 als + 10 − 1, ergänzen statt abziehen, Partner zuerst), Aufgaben-Erzeuger,
 * Kurz-Check (Halbieren mit vorzeitigem Abbruch), Weiter-Check für einen Schritt, Fehleranalyse und Daten fürs Blatt.
 * Ohne Login und ohne gespeicherten Lernstand: Das Gedächtnis steckt im Blatt (QR-Code „Weiter üben“ mit dem Schritt).
 * Ohne DOM, damit derselbe Kern im Schritt-Trainer (b/index.html), in „Mein Training“ (b/t/) und später in Concierge läuft.
 *
 * Aufgabenformat: { t: Text mit genau einem „?“ für die Lücke, l: Lösung, op: '+', '-', 'e' (ergänzen), 'z' (zerlegen), 'h' (halbieren), '3' (drei Zahlen), a, b, k }
 *   „8 + 5 = ?“ · „4 + ? = 10“ · „10 = 4 + ?“ · „Die Hälfte von 14 ist ?“
 * Stand 21.12.2026.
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

  // ------------------------------------------------------------ Stufen und Schritte
  // grenze = Median der Antwortzeit (ms), unter dem eine Aufgabe als automatisiert gilt
  const STUFEN = [
    { name: 'Stufe 1', bereich: 'bis 20', grenze: 4000 },
    { name: 'Stufe 2', bereich: 'bis 100', grenze: 6500 },
    { name: 'Stufe 3', bereich: 'bis 1000', grenze: 9000 },
  ];
  // [Name, Stufe, Tipp (Rechenweg, der das Rechnen erleichtert), Erzeuger, Zeitfaktor]
  const LISTE = [
    // ---------- bis 20
    ['Zerlegen bis 6', 0, 'Stell dir die Zahl als Punkte vor und teile sie in zwei Gruppen.', () => { const n = R(3, 6); return Z(n, R(1, n - 1)); }],
    ['Zerlegen bis 10', 0, 'Teile die Zahl in zwei Gruppen. Bei der 10 helfen dir die verliebten Zahlen.', () => { const n = R(7, 10); return Z(n, R(1, n - 1)); }],
    ['Plus bis 10', 0, 'Tauschaufgabe: Fang mit der großen Zahl an. 2 + 7 = 7 + 2', () => { const a = R(1, 9); return P(a, R(1, 10 - a)); }],
    ['Minus bis 10', 0, 'Denk an die Plusaufgabe: 9 − 4 = 5, weil 4 + 5 = 9.', () => { const a = R(2, 10); return N(a, R(1, a - 1)); }],
    ['Verliebte Zahlen', 0, 'Verliebte Zahlen ergeben zusammen 10: 1 + 9; 2 + 8; 3 + 7; 4 + 6; 5 + 5', () =>
      halb(.6) ? E(R(1, 9), 10) : Z(10, R(1, 9))],
    ['Gemischt bis 10', 0, 'Plus, minus oder ergänzen? Schau genau auf die Aufgabe.', () => { const r = Math.random();
      if (r < .35) return G[2](); if (r < .7) return G[3](); const a = R(1, 7); return E(a, R(a + 1, 9)); }],
    ['Verdoppeln', 0, 'Verdoppeln heißt: zweimal dieselbe Zahl. 7 + 7 = 14', () => { const a = R(2, 10); return P(a, a); }],
    ['Halbieren', 0, 'Halbieren ist das Gegenteil: 7 + 7 = 14, also ist die Hälfte von 14 die 7.', () => H(2 * R(2, 10))],
    ['Fast verdoppeln', 0, 'Nachbarzahlen: 6 + 7 ist 6 + 6 und noch 1 dazu.', () => { const a = R(2, 9); return halb(.5) ? P(a, a + 1) : P(a + 1, a); }],
    ['Bis 20 ohne Zehnerübergang', 0, 'Rechne nur mit den Einern, der Zehner bleibt: 13 + 4 ist wie 3 + 4.', () => {
      if (halb(.5)) { const a = R(10, 18), b = R(1, 9 - E1(a)); return halb(.25) ? P(b, a) : P(a, b); }
      const a = R(11, 19); return N(a, R(1, Math.max(1, E1(a)))); }],
    ['Plus mit Zehnerübergang', 0, 'Erst bis zur 10, dann weiter: 8 + 5 = 8 + 2 + 3', () => { for (;;) { const a = R(2, 9), b = R(2, 9); if (a + b > 10) return P(a, b); } }],
    ['Minus mit Zehnerübergang', 0, 'Erst bis zur 10, dann weiter: 13 − 5 = 13 − 3 − 2', () => { for (;;) { const a = R(11, 18), b = R(2, 9); if (E1(a) < b && a - b >= 2) return N(a, b); } }],
    ['Plus und minus 9', 0, 'Geschickt: + 9 ist + 10 und dann − 1. Und − 9 ist − 10 und dann + 1.', () =>
      halb(.5) ? P(R(2, 11), 9) : N(R(11, 19), 9)],
    ['Drei Zahlen: Verliebte zuerst', 0, 'Rechne die verliebten Zahlen zuerst: 7 + 5 + 3 = 7 + 3 + 5', () => { for (;;) {
      const x = R(1, 9), y = 10 - x, z = R(1, 9); if (z === x || z === y) continue;
      return halb(.5) ? D(x, z, y) : D(z, x, y); } }, 1.6],
    ['Ergänzen bis 20', 0, 'Erst bis zur 10, dann weiter: 8 + 2 = 10 und 10 + 5 = 15, zusammen 7.', () => { for (;;) {
      const c = R(11, 20), a = R(Math.max(2, c - 9), c - 2); if (a < 10 || halb(.3)) return E(a, c); } }, 1.2],
    ['Gemischt bis 20', 0, 'Schau erst, welcher Rechenweg am leichtesten ist.', () => G[zufall([8, 9, 10, 10, 11, 11, 12, 13, 14])]()],
    // ---------- bis 100
    ['Zehnerzahlen', 1, 'Rechne mit Zehnern wie mit Einern: 3 + 4 = 7, also 30 + 40 = 70.', () => {
      if (halb(.5)) { const a = R(1, 9) * 10; return P(a, R(1, 10 - a / 10) * 10); }
      const a = R(2, 10) * 10; return N(a, R(1, a / 10 - 1) * 10); }],
    ['Verliebte Zehnerzahlen', 1, 'Verliebte Zahlen gibt es auch für die 100: 30 + 70; 40 + 60', () => { const a = R(1, 9) * 10;
      return halb(.6) ? E(a, 100) : E(a, R(a / 10 + 1, 10) * 10); }],
    ['Wie im kleinen Einspluseins', 1, 'Die Einer rechnest du wie bis 10, der Zehner bleibt: 34 + 5 ist wie 4 + 5.', () => { const z = R(1, 9) * 10;
      if (halb(.5)) { const a = R(1, 8); return P(z + a, R(1, 9 - a)); } const a = R(2, 9); return N(z + a, R(1, a - 1)); }],
    ['Zum nächsten Zehner ergänzen', 1, 'Die Einer brauchen ihre verliebte Zahl: 36 + 4 = 40', () => { const a = R(1, 9) * 10 + R(1, 9); return E(a, Math.ceil(a / 10) * 10); }],
    ['Plus mit Zehnerübergang', 1, 'Erst bis zum Zehner, dann weiter: 38 + 5 = 38 + 2 + 3', () => { for (;;) { const a = R(1, 8) * 10 + R(2, 9), b = R(2, 9); if (E1(a) + b > 10 && a + b < 100) return P(a, b); } }],
    ['Minus mit Zehnerübergang', 1, 'Erst bis zum Zehner, dann weiter: 43 − 7 = 43 − 3 − 4', () => { for (;;) { const a = R(21, 98), b = R(2, 9); if (E1(a) < b) return N(a, b); } }],
    ['Plus und minus mit Zehnern', 1, 'Nur die Zehner ändern sich, die Einer bleiben: 45 + 30 = 75', () => {
      if (halb(.5)) { const a = R(1, 8) * 10 + R(1, 9); return P(a, R(1, 9 - Math.floor(a / 10)) * 10); }
      const a = R(2, 9) * 10 + R(1, 9); return N(a, R(1, Math.floor(a / 10) - 1) * 10); }],
    ['Plus und minus 9, 19, 29', 1, 'Geschickt: + 19 ist + 20 und dann − 1. Und − 19 ist − 20 und dann + 1.', () => { for (;;) {
      const b = zufall([9, 9, 19, 19, 29, 39]);
      if (halb(.5)) { const a = R(11, 89); if (a + b <= 100 && E1(a)) return P(a, b); } else { const a = R(b + 2, 99); if (E1(a) && E1(a) < 9) return N(a, b); } } }],
    ['Einer werden zum Zehner', 1, 'Ergeben die Einer zusammen 10, wird es ein glatter Zehner: 37 + 13 = 50', () => { for (;;) {
      const a = R(11, 79), e = 10 - E1(a); if (!E1(a)) continue; const b = R(0, 6) * 10 + e; if (b > 0 && a + b <= 100) return P(a, b); } }],
    ['Ergänzen bis 100', 1, 'Erst bis zum Zehner, dann bis 100: 64 + 6 = 70 und 70 + 30 = 100, zusammen 36.', () => E(R(1, 9) * 10 + R(1, 9), 100), 1.2],
    ['Zweistellig plus zweistellig ohne Übergang', 1, 'Erst die Zehner, dann die Einer: 34 + 25 = 34 + 20 + 5', () => { for (;;) { const a = R(11, 88), b = R(11, 88);
      if (E1(a) && E1(b) && E1(a) + E1(b) <= 9 && a + b <= 99) return P(a, b); } }],
    ['Zweistellig minus zweistellig ohne Übergang', 1, 'Erst die Zehner, dann die Einer: 68 − 25 = 68 − 20 − 5', () => { for (;;) { const a = R(22, 99), b = R(11, a - 1);
      if (E1(b) && E1(b) <= E1(a)) return N(a, b); } }],
    ['Zweistellig plus zweistellig mit Übergang', 1, 'Erst die Zehner, dann die Einer über den Zehner: 38 + 47 = 78 + 7', () => { for (;;) { const a = R(12, 79), b = R(12, 79);
      if (E1(a) && E1(b) && E1(a) + E1(b) > 10 && a + b < 100) return P(a, b); } }],
    ['Zweistellig minus zweistellig mit Übergang', 1, 'Erst die Zehner, dann die Einer über den Zehner: 72 − 38 = 42 − 8', () => { for (;;) { const a = R(30, 99), b = R(12, a - 10);
      if (E1(b) > E1(a)) return N(a, b); } }],
    ['Kleiner Unterschied: ergänzen', 1, 'Liegen die Zahlen nah beieinander, ergänze: 58 + 3 = 61, also ist 61 − 58 = 3.', () => { for (;;) {
      const b = R(12, 95), d = R(2, 9), a = b + d; if (a <= 100 && Math.floor(a / 10) !== Math.floor(b / 10)) return N(a, b); } }],
    ['Drei Zahlen: Partner zuerst', 1, 'Suche Zahlen, deren Einer zusammen 10 ergeben, und rechne sie zuerst: 26 + 18 + 4 = 30 + 18', () => { for (;;) {
      const x = R(11, 69), e = 10 - E1(x); if (!E1(x)) continue; const y = R(0, 2) * 10 + e, z = R(11, 49);
      if (E1(z) === 0 || E1(z) === e || E1(z) === E1(x) || x + y + z > 100) continue;
      return halb(.5) ? D(x, z, y) : D(y, z, x); } }, 1.6],
    ['Gemischt bis 100', 1, 'Schau erst, welcher Rechenweg am leichtesten ist.', () => G[zufall([18, 20, 21, 22, 23, 24, 26, 27, 28, 29, 29, 30])]()],
    // ---------- bis 1000
    ['Hunderterzahlen', 2, 'Rechne mit Hundertern wie mit Einern: 3 + 4 = 7, also 300 + 400 = 700.', () => {
      if (halb(.5)) { const a = R(1, 9) * 100; return P(a, R(1, 10 - a / 100) * 100); }
      const a = R(2, 10) * 100; return N(a, R(1, a / 100 - 1) * 100); }],
    ['Hunderter und Zehner ohne Übergang', 2, 'Nur eine Stelle ändert sich: 340 + 30 = 370; 560 − 200 = 360', () => { for (;;) {
      const a = R(1, 8) * 100 + R(1, 9) * 10;
      if (halb(.5)) { const b = halb(.5) ? R(1, 3) * 100 : R(1, 8) * 10; if (a + b < 1000 && (b >= 100 || a % 100 + b < 100)) return P(a, b); }
      else { const b = halb(.5) ? R(1, 3) * 100 : R(1, 8) * 10; if (b < a && (b >= 100 || a % 100 > b)) return N(a, b); } } }],
    ['Zehnerzahlen über den Hunderter', 2, 'Erst bis zum Hunderter, dann weiter: 380 + 50 = 380 + 20 + 30', () => { for (;;) { const a = R(11, 98) * 10, b = R(2, 9) * 10;
      if (halb(.5)) { if (a % 100 + b > 100 && a + b < 1000) return P(a, b); } else if (a % 100 < b && a > 100) return N(a, b); } }],
    ['Ergänzen bis 1000', 2, 'Erst bis zum Hunderter, dann weiter: 650 + 50 = 700 und 700 + 300 = 1000', () => {
      if (halb(.5)) return E(R(1, 99) * 10, 1000);
      const a = R(1, 9) * 100 + R(1, 9) * 10; return E(a, Math.ceil(a / 100) * 100); }, 1.2],
    ['Dreistellig plus Einer', 2, 'Erst bis zum Zehner, dann weiter: 346 + 7 = 346 + 4 + 3', () => { for (;;) { const a = R(101, 989), b = R(2, 9);
      if (E1(a) && a + b < 1000 && (E1(a) + b > 10 || halb(.25))) return P(a, b); } }],
    ['Dreistellig minus Einer', 2, 'Erst bis zum Zehner, dann weiter: 523 − 8 = 523 − 3 − 5', () => { for (;;) { const a = R(110, 999), b = R(2, 9);
      if (a - b >= 100 && (E1(a) < b || halb(.25))) return N(a, b); } }],
    ['Dreistellig plus und minus Zehner', 2, 'Nur Zehner und Hunderter ändern sich, die Einer bleiben: 465 + 30 = 495', () => { for (;;) { const a = R(101, 989), b = R(1, 9) * 10;
      if (!E1(a)) continue;
      if (halb(.5)) { if (a + b < 1000) return P(a, b); } else if (a - b >= 100) return N(a, b); } }],
    ['Plus und minus 99, 98, 101', 2, 'Geschickt: + 99 ist + 100 und dann − 1. Und − 98 ist − 100 und dann + 2.', () => { for (;;) {
      const b = zufall([99, 99, 98, 101, 199, 198, 299]);
      if (halb(.5)) { const a = R(101, 899); if (a + b < 1000) return P(a, b); } else { const a = R(b + 100, 999); return N(a, b); } } }],
    ['Dreistellig plus zweistellig ohne Übergang', 2, 'Erst die Zehner, dann die Einer: 432 + 25 = 432 + 20 + 5', () => { for (;;) { const a = R(101, 899), b = R(11, 89);
      if (E1(b) && E1(a) + E1(b) <= 9 && a % 100 + b <= 99) return P(a, b); } }],
    ['Dreistellig minus zweistellig ohne Übergang', 2, 'Erst die Zehner, dann die Einer: 468 − 25 = 468 − 20 − 5', () => { for (;;) { const a = R(111, 999), b = R(11, 89);
      if (E1(b) && E1(b) <= E1(a) && E2(b) <= E2(a)) return N(a, b); } }],
    ['Dreistellig plus und minus zweistellig mit Übergang', 2, 'Zerlege die zweite Zahl: 468 + 37 = 468 + 30 + 7', () => { for (;;) { const a = R(110, 989), b = R(12, 99);
      if (!E1(b)) continue;
      if (halb(.5)) { if (a + b < 1000 && (E1(a) + E1(b) >= 10 || a % 100 + b >= 100)) return P(a, b); }
      else if (a - b >= 100 && (E1(b) > E1(a) || b > a % 100)) return N(a, b); } }],
    ['Kleiner Unterschied: ergänzen bis 1000', 2, 'Nah beieinander? Ergänze: 698 + 2 = 700 und 700 + 3 = 703, also 5.', () => { for (;;) {
      const b = R(102, 990), d = R(2, 19), a = b + d; if (a < 1000 && Math.floor(a / 100) !== Math.floor(b / 100)) return N(a, b); } }],
    ['Drei Zahlen: Partner zuerst bis 1000', 2, 'Suche Partner, die zusammen einen glatten Hunderter ergeben: 135 + 65 = 200', () => { for (;;) {
      const x = R(101, 689), y = Math.ceil(x / 100) * 100 - x, z = halb(.5) ? R(1, 9) * 10 : R(11, 199);
      if (!E1(x) || y < 11 || x + y + z >= 1000 || z === x || z === y || (z + x) % 100 === 0 || (z + y) % 100 === 0) continue;
      return halb(.5) ? D(x, z, y) : D(z, x, y); } }, 1.6],
    ['Gemischt bis 1000', 2, 'Schau erst, welcher Rechenweg am leichtesten ist.', () => G[zufall([34, 35, 37, 38, 39, 40, 41, 42, 43, 43, 44])]()],
  ];
  const G = LISTE.map(x => x[3]);
  const SCHRITTE = LISTE.map(([name, stufe, tipp, , faktor], i) => ({ k: 'pm' + (i + 1), nr: i + 1, name, stufe, tipp, faktor: faktor || 1 }));
  const IDX = Object.fromEntries(SCHRITTE.map((s, i) => [s.k, i]));
  // Drei Level zum Selbst-Auswählen, nach Schwierigkeit (nicht nach Zahlenraum) zusammengefasst
  const LEVELS = [
    { nr: 1, name: 'Einsteiger', schritte: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 17, 18, 19, 23, 34, 35],
      text: 'Zerlegen, verliebte Zahlen, Verdoppeln und Rechnen ohne Zehnerübergang, auch mit Zehnern und Hundertern.',
      tipp: 'Rechne im Kopf, ohne Finger. Verliebte Zahlen und Tauschaufgaben helfen dir.' },
    { nr: 2, name: 'Fortgeschritten', schritte: [11, 12, 13, 14, 15, 16, 20, 21, 22, 24, 25, 27, 28, 36, 38, 39],
      text: 'Zehnerübergang bis 20, bis 100 und über den Hunderter, ergänzen und geschickt rechnen mit 9 und 19.',
      tipp: 'Über den Zehner in zwei Schritten: erst bis zum Zehner, dann weiter. + 9 ist + 10 − 1.' },
    { nr: 3, name: 'Profi', schritte: [26, 29, 30, 31, 32, 33, 37, 40, 41, 42, 43, 44, 45, 46, 47],
      text: 'Zweistellig und dreistellig im Kopf, ergänzen bis 1000, kleiner Unterschied und plus oder minus 99.',
      tipp: 'Nimm den leichtesten Weg: Zehner zuerst, bei kleinem Unterschied ergänzen, + 99 ist + 100 − 1.' },
  ].map(l => ({ ...l, k: 'l' + l.nr, typ: 'level', schritte: l.schritte.map(n => 'pm' + n), titel: `Level ${l.nr}: ${l.name}`,
    untertitel: `${l.schritte.length} Übungsarten gemischt` }));
  SCHRITTE.forEach(s => { s.typ = 'schritt'; s.titel = `Schritt ${s.nr}: ${s.name}`; s.untertitel = `${STUFEN[s.stufe].name} · ${STUFEN[s.stufe].bereich}`;
    s.level = LEVELS.findIndex(l => l.schritte.includes(s.k)); });
  const LIDX = Object.fromEntries(LEVELS.map((l, i) => [l.k, i]));
  const istLevel = k => Object.prototype.hasOwnProperty.call(LIDX, k);
  const schritt = k => istLevel(k) ? LEVELS[LIDX[k]] : SCHRITTE[IDX[k]];
  const grenze = k => STUFEN[SCHRITTE[IDX[k]].stufe].grenze * SCHRITTE[IDX[k]].faktor;   // nur für Schritte
  const tempo = antworten => median(antworten.map(a => a.ms / grenze(a.k)));             // ≤ 1 = flott genug (je Aufgabe an ihrem Schritt gemessen)

  function aufgabe(k, vermeiden) {
    if (istLevel(k)) return aufgabe(zufall(LEVELS[LIDX[k]].schritte), vermeiden);
    let a, n = 0;
    do { a = G[IDX[k]](); n++; } while (vermeiden && vermeiden.has(a.t) && n < 40);
    a.k = k;
    return a;
  }
  function aufgaben(k, anzahl) {
    const schon = new Set(), out = [];
    for (let i = 0; i < anzahl; i++) { const a = aufgabe(k, schon); schon.add(a.t); out.push(a); }
    return out;
  }
  // Text vor und nach der Lücke (für Bildschirm und Blatt)
  function teile(a) { const i = a.t.indexOf('?'); return { vor: a.t.slice(0, i).trimEnd(), nach: a.t.slice(i + 1).trimStart() }; }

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
  //   3 richtig und flott → bestanden, die vierte Aufgabe entfällt
  //   sonst nach 4 Aufgaben: mindestens 3 richtig und Median unter der Grenze
  // Schwaches Kind: etwa 4–5 Proben à 2 Aufgaben (8–10 leichte Aufgaben). Starkes Kind: etwa 5–6 Proben à 3 Aufgaben.
  const JE_PROBE = 4, ERSTE_PROBE = 10;
  function checkStart() { return { lo: -1, hi: SCHRITTE.length, i: ERSTE_PROBE, ergebnisse: {}, falsch: [], fertig: false, start: null }; }
  const probeSchritt = c => SCHRITTE[c.i].k;
  function checkAufgaben(c) { return aufgaben(probeSchritt(c), JE_PROBE); }
  // Darf die Probe schon enden? (nach jeder Antwort aufrufen)
  function probeEntschieden(c, antworten) {
    const f = antworten.filter(a => !a.richtig).length, r = antworten.length - f;
    if (f >= 2) return true;
    if (r >= 3 && f === 0 && median(antworten.map(a => a.ms)) <= grenze(probeSchritt(c))) return true;
    return antworten.length >= JE_PROBE;
  }
  function checkAuswerten(c, antworten) {
    const k = probeSchritt(c);
    const richtig = antworten.filter(a => a.richtig).length, falsch = antworten.length - richtig;
    const med = median(antworten.map(a => a.ms));
    const genug = falsch <= 1 && richtig >= 3;
    const bestanden = genug && med <= grenze(k);
    c.ergebnisse[k] = { richtig, von: antworten.length, median: Math.round(med), bestanden, langsam: genug && !bestanden };
    c.falsch.push(...antworten.filter(a => !a.richtig));
    if (bestanden) c.lo = c.i; else c.hi = c.i;
    if (c.hi - c.lo <= 1) return fertig(c, SCHRITTE[Math.min(c.hi, SCHRITTE.length - 1)].k);
    c.i = Math.floor((c.lo + c.hi) / 2);
    return c;
  }
  function fertig(c, start) {
    c.fertig = true; c.start = start; c.alles = c.hi >= SCHRITTE.length;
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
    const med = median(antworten.map(a => a.ms));
    const genug = falsch <= 1 && richtig >= 3, bestanden = genug && med <= grenze(k);
    c.ergebnisse[k] = { richtig, von: antworten.length, bestanden, langsam: genug && !bestanden };
    c.falsch.push(...antworten.filter(a => !a.richtig)); c.proben++;
    const ende = i => { c.fertig = true; c.i = Math.max(0, Math.min(SCHRITTE.length - 1, i)); c.start = SCHRITTE[c.i].k;
      const alle = Object.values(c.ergebnisse); c.richtig = alle.reduce((x, e) => x + e.richtig, 0); c.von = alle.reduce((x, e) => x + e.von, 0);
      c.ergebnis = c.i > c.von_i ? 'weiter' : c.i < c.von_i ? 'zurueck' : 'bleiben'; c.langsam = !!(c.ergebnisse[c.start] && c.ergebnisse[c.start].langsam);
      c.alles = bestanden && c.i === SCHRITTE.length - 1; return c; };
    c.von_i = c.von;
    if (bestanden) {
      if (c.richtung === -1 || c.i === SCHRITTE.length - 1) return ende(c.richtung === -1 ? c.i + 1 : c.i);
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
      runde.forEach(k => { const a = aufgabe(k, schon); schon.add(a.t); out.push(a); });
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
    const tempoPunkte = r.length ? r.reduce((s, a) => s + Math.max(0, Math.min(1, 2 - a.ms / grenze(a.k))), 0) / r.length : 0;
    const arten = outArten(level);
    const sollJeAufgabe = arten.reduce((s, k) => s + grenze(k), 0) / arten.length;     // ms, die ein flottes Kind im Schnitt braucht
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
      const zeit = rs.length ? median(rs.map(a => a.ms / grenze(k))) : null;
      return { k, gesehen: as.length, richtig: rs.length, langsam: zeit !== null && zeit > 1.5, sitzt: as.length > 0 && rs.length === as.length && !(zeit > 1.5) };
    });
    const msJe = n ? Math.round(antworten.reduce((s, a) => s + a.ms, 0) / n) : 0;
    return { level, fitness, urteil, abbruch, anzahl: n, richtig, genau, tempo: tempoPunkte, menge, msJe, proArt,
      offen: proArt.filter(x => x.gesehen && !x.sitzt).map(x => x.k), hinweise: fehlerMuster(antworten), falsch: antworten.filter(a => !a.richtig) };
  }

  // ------------------------------------------------------------ Fehleranalyse
  function fehlerMuster(ergebnisse) {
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

  // ------------------------------------------------------------ Übungsblatt
  // 6 Päckchen à 7 aus dem Schritt + 3 Päckchen à 4 „Weißt du noch?“:
  // zuerst bis zu 4 Aufgaben, die im Check falsch waren (aus diesem oder einem leichteren Schritt), dann die drei Schritte darunter.
  function blatt(k, falsch) {
    if (istLevel(k)) return blattLevel(k, falsch);
    const haupt = [], schon = new Set();
    for (let i = 0; i < 6; i++) { const p = []; for (let j = 0; j < 7; j++) { const a = aufgabe(k, schon); schon.add(a.t); p.push(a); } haupt.push(p); }
    const unten = [1, 2, 3].map(d => IDX[k] - d).filter(i => i >= 0).map(i => SCHRITTE[i].k);
    const pool = (falsch || []).filter(e => IDX[e.k] <= IDX[k] && !schon.has(e.t)).slice(0, 4).map(e => ({ ...e }));
    pool.forEach(e => schon.add(e.t));
    const wdh = [];
    let n = 0;
    for (let i = 0; i < 3; i++) {
      const p = [];
      for (let j = 0; j < 4; j++) {
        if (pool.length) p.push(pool.shift());
        else { const a = aufgabe(unten.length ? unten[n++ % unten.length] : k, schon); schon.add(a.t); p.push(a); }
      }
      wdh.push(p);
    }
    return { schritt: schritt(k), haupt, wdh };
  }

  function blattLevel(k, falsch) {
    const L = LEVELS[LIDX[k]], schon = new Set();
    const arten = L.schritte.filter(x => !istGemischt(x));
    const wahl = arten.map(x => [Math.random(), x]).sort((a, b) => a[0] - b[0]).slice(0, 6).map(x => x[1]).sort((a, b) => IDX[a] - IDX[b]);
    const haupt = wahl.map(x => { const p = []; for (let j = 0; j < 7; j++) { const a = aufgabe(x, schon); schon.add(a.t); p.push(a); } return p; });
    const unten = LIDX[k] > 0 ? LEVELS[LIDX[k] - 1].k : k;
    const pool = (falsch || []).filter(e => !schon.has(e.t)).slice(0, 4).map(e => ({ ...e })); pool.forEach(e => schon.add(e.t));
    const wdh = [];
    for (let i = 0; i < 3; i++) { const p = []; for (let j = 0; j < 4; j++) { if (pool.length) p.push(pool.shift()); else { const a = aufgabe(unten, schon); schon.add(a.t); p.push(a); } } wdh.push(p); }
    return { schritt: L, haupt, wdh };
  }

  global.BT = {
    M, STUFEN, SCHRITTE, LEVELS, istLevel, schritt, grenze, tempo, gueltig, aufgabe, aufgaben, teile, median, naechster, voriger,
    JE_PROBE, checkStart, checkAufgaben, probeEntschieden, checkAuswerten, probeSchritt, neuStart, neuAuswerten,
    WEITER_N, weiterAufgaben, weiterEntschieden, weiterAuswerten, OUT_MS, checkOutAufgaben, checkOutEntschieden, checkOutAuswerten, fehlerMuster, blatt,
  };
})(typeof window !== 'undefined' ? window : globalThis);
