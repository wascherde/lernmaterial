/* Grundschul-Check: Teile, Bereiche und eigene Aufgaben (Geometrie, Daten, Größen, Sachrechnen).
   Grundlage: Kerncurriculum Hessen, Primarstufe Mathematik (2011, Kap. 6.1 und 6.3) und Rahmenplan Grundschule Hessen (1995, Teil B, Mathematik):
   was am Ende von Klasse 4 sitzen soll. Nicht digital prüfbar und deshalb nicht dabei: messen, zeichnen, wiegen, bauen, begründen.
   Aufgabe: { t, l, auf (Anweisung), svg (Bild), text (Text im Feld), wahl (Antworten zum Antippen: { h: HTML, n: Name }) } */
(function (global) {
  'use strict';
  const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1)), Z = xs => xs[R(0, xs.length - 1)];
  const mix = xs => { const a = xs.slice(); for (let i = a.length - 1; i > 0; i--) { const j = R(0, i); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const BL = '#1E6EF4', OR = '#F2852B', HELL = '#CFE0FD', INK = '#262626', GRAU = '#8A8A90';
  const A = (auf, t, l, mehr = {}) => ({ op: 'gs', auf, t, l, ...mehr });
  // Antworten zum Antippen: die erste ist richtig, dann wird gemischt; fest: Reihenfolge bleibt (richtig = Index)
  const wahl = (auf, xs, mehr = {}, fest = -1) => { const o = fest >= 0 ? xs : mix(xs); return { op: 'gs', auf, t: '?', wahl: o, l: fest >= 0 ? fest : o.indexOf(xs[0]), ...mehr }; };
  const W = n => ({ h: n, n });
  const svg = (w, h, inner) => `<svg viewBox="0 0 ${w} ${h}" aria-hidden="true">${inner}</svg>`;
  const poly = p => `<polygon points="${p.map(q => q.join(',')).join(' ')}" fill="${HELL}" stroke="${BL}" stroke-width="2.4" stroke-linejoin="round"/>`;
  const linie = (x1, y1, x2, y2, f = BL, b = 2.4, extra = '') => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${f}" stroke-width="${b}" stroke-linecap="round" ${extra}/>`;
  const text = (x, y, t, g = 11, f = INK) => `<text x="${x}" y="${y}" text-anchor="middle" font-size="${g}" font-weight="700" fill="${f}">${t}</text>`;
  const kinder = [['Mia', 'sie'], ['Lea', 'sie'], ['Elif', 'sie'], ['Emma', 'sie'], ['Jonas', 'er'], ['Ben', 'er'], ['Can', 'er'], ['Milan', 'er']];

  // ------------------------------------------------ Figuren und Körper (Feld 100 × 80)
  const reg = (n, r, cx = 50, cy = 40, d = -90) => Array.from({ length: n }, (_, i) => { const w = (d + 360 * i / n) * Math.PI / 180; return [+(cx + r * Math.cos(w)).toFixed(1), +(cy + r * Math.sin(w)).toFixed(1)]; });
  const FIG = {
    Dreieck: poly([[50, 10], [84, 68], [22, 68]]), Quadrat: poly([[22, 12], [78, 12], [78, 68], [22, 68]]), Rechteck: poly([[10, 20], [90, 20], [90, 60], [10, 60]]),
    Kreis: `<circle cx="50" cy="40" r="30" fill="${HELL}" stroke="${BL}" stroke-width="2.4"/>`, Fünfeck: poly(reg(5, 32, 50, 43)), Sechseck: poly(reg(6, 32)), Parallelogramm: poly([[28, 18], [92, 18], [72, 62], [8, 62]]),
  };
  const V = 'stroke-dasharray="3 4"';   // verdeckte Kanten gestrichelt
  const quader = (b, h, t) => { const x = 50 - (b + t) / 2, y = 40 + (h + t * .7) / 2, dx = t, dy = -t * .7;
    return poly([[x, y], [x + b, y], [x + b, y - h], [x, y - h]]) + poly([[x + b, y], [x + b + dx, y + dy], [x + b + dx, y + dy - h], [x + b, y - h]]) + poly([[x, y - h], [x + b, y - h], [x + b + dx, y + dy - h], [x + dx, y + dy - h]])
      + linie(x, y, x + dx, y + dy, BL, 1.5, V) + linie(x + dx, y + dy, x + b + dx, y + dy, BL, 1.5, V) + linie(x + dx, y + dy, x + dx, y + dy - h, BL, 1.5, V); };
  const KOERPER = {
    Würfel: quader(42, 42, 18), Quader: quader(62, 26, 18),
    Kugel: `<circle cx="50" cy="40" r="30" fill="${HELL}" stroke="${BL}" stroke-width="2.4"/><ellipse cx="50" cy="40" rx="30" ry="9" fill="none" stroke="${BL}" stroke-width="1.5" ${V}/>`,
    Zylinder: `<path d="M26 20 V60 A24 8 0 0 0 74 60 V20" fill="${HELL}" stroke="${BL}" stroke-width="2.4"/><ellipse cx="50" cy="20" rx="24" ry="8" fill="${HELL}" stroke="${BL}" stroke-width="2.4"/>`,
    Pyramide: poly([[50, 8], [18, 62], [64, 70]]) + poly([[50, 8], [64, 70], [86, 52]]) + linie(18, 62, 40, 48, BL, 1.5, V) + linie(40, 48, 86, 52, BL, 1.5, V) + linie(40, 48, 50, 8, BL, 1.5, V),
  };
  const bild = (n, q) => ({ h: svg(100, 80, q[n]), n });
  const formen1 = () => { const [n, art] = Z([['Dreieck', 'ein Dreieck'], ['Quadrat', 'ein Quadrat'], ['Rechteck', 'ein Rechteck'], ['Kreis', 'ein Kreis']]);
    const rest = mix(['Dreieck', 'Quadrat', 'Rechteck', 'Kreis', 'Fünfeck'].filter(x => x !== n && !(n === 'Rechteck' && x === 'Quadrat'))).slice(0, 3); return wahl(`Welche Figur ist ${art}?`, [n, ...rest].map(x => bild(x, FIG))); };
  const formen2 = () => { const [n, art] = Z([['Würfel', 'ein Würfel'], ['Quader', 'ein Quader'], ['Kugel', 'eine Kugel'], ['Pyramide', 'eine Pyramide'], ['Zylinder', 'ein Zylinder (Rundsäule)']]);
    const rest = mix(Object.keys(KOERPER).filter(x => x !== n && !(n === 'Quader' && x === 'Würfel'))).slice(0, 3); return wahl(`Welcher Körper ist ${art}?`, [n, ...rest].map(x => bild(x, KOERPER))); };
  const formen3 = () => { const [n, art, w] = Z([['Würfel', 'der Würfel', { Flächen: 6, Kanten: 12, Ecken: 8 }], ['Quader', 'der Quader', { Flächen: 6, Kanten: 12, Ecken: 8 }], ['Pyramide', 'die Pyramide', { Flächen: 5, Kanten: 8, Ecken: 5 }]]), was = Z(Object.keys(w));
    return A(`Wie viele ${was} hat ${art}?`, `? ${was}`, w[was], { svg: svg(100, 80, KOERPER[n]) }); };

  // ------------------------------------------------ Linien und Winkel
  const paar = (a, b) => svg(100, 80, linie(...a, INK, 3) + linie(...b, INK, 3));
  const LIN = { parallel: () => Z([paar([14, 24, 86, 24], [14, 54, 86, 54]), paar([20, 60, 70, 10], [36, 72, 86, 22]), paar([34, 10, 34, 70], [64, 10, 64, 70])]),
    schraeg: () => Z([paar([14, 14, 86, 32], [14, 64, 86, 46]), paar([26, 10, 44, 70], [76, 10, 56, 70])]), kreuz: () => paar([18, 62, 82, 22], [24, 20, 78, 66]), knick: () => paar([20, 66, 84, 66], [20, 66, 70, 22]), senkrecht: () => paar([50, 10, 50, 70], [18, 40, 82, 40]),
    recht: () => Z([paar([26, 66, 84, 66], [26, 66, 26, 12]), paar([50, 66, 14, 30], [50, 66, 86, 30])]), stumpf: () => paar([44, 64, 88, 64], [44, 64, 14, 18]), spitz: () => paar([18, 64, 86, 64], [18, 64, 68, 20]), flach: () => paar([50, 60, 90, 44], [50, 60, 10, 44]) };
  const L = (k, n) => ({ h: LIN[k](), n });
  const linien1 = () => R(0, 1) ? wahl('Welche beiden Linien kreuzen sich?', [L('kreuz', 'gekreuzte Linien'), L('parallel', 'parallele Linien'), L('schraeg', 'schräge Linien')]) : wahl('Welche beiden Linien sind parallel?', [L('parallel', 'parallele Linien'), L('schraeg', 'schräge Linien'), L('kreuz', 'gekreuzte Linien'), L('knick', 'Linien mit einer Ecke')]);
  const linien2 = () => R(0, 1) ? wahl('Welche beiden Linien sind senkrecht zueinander?', [L('senkrecht', 'senkrechte Linien'), L('kreuz', 'schräg gekreuzte Linien'), L('parallel', 'parallele Linien'), L('spitz', 'spitzer Winkel')]) : wahl('Wo siehst du einen rechten Winkel?', [L('recht', 'rechter Winkel'), L('spitz', 'spitzer Winkel'), L('stumpf', 'stumpfer Winkel'), L('flach', 'sehr stumpfer Winkel')]);
  const linien3 = () => { const [p, n, name] = Z([[[[12, 14], [58, 14], [88, 66], [12, 66]], 2, 'Viereck mit einer schrägen Seite'], [[[18, 12], [18, 68], [86, 68]], 1, 'Dreieck'], [[[10, 20], [90, 20], [90, 60], [10, 60]], 4, 'Rechteck'], [[[28, 18], [92, 18], [72, 62], [8, 62]], 0, 'Parallelogramm']]);
    return A('Wie viele rechte Winkel hat die Figur?', '? rechte Winkel', n, { svg: svg(100, 80, poly(p)), name }); };

  // ------------------------------------------------ Symmetrie: [Figur, Zahl der Spiegelachsen]
  const pfad = d => `<path d="${d}" fill="${HELL}" stroke="${BL}" stroke-width="2.4" stroke-linejoin="round"/>`;
  const SYM = { Herz: [pfad('M50 70 C10 44 14 12 34 12 C44 12 50 20 50 26 C50 20 56 12 66 12 C86 12 90 44 50 70 Z'), 1], Pfeil: [poly([[50, 8], [80, 38], [62, 38], [62, 72], [38, 72], [38, 38], [20, 38]]), 1], Haus: [poly([[50, 8], [82, 34], [82, 70], [18, 70], [18, 34]]), 1],
    'Buchstabe H': [poly([[24, 10], [38, 10], [38, 33], [62, 33], [62, 10], [76, 10], [76, 70], [62, 70], [62, 47], [38, 47], [38, 70], [24, 70]]), 2], Rechteck: [FIG.Rechteck, 2],
    Quadrat: [FIG.Quadrat, 4], 'Dreieck mit drei gleichen Seiten': [poly(reg(3, 36, 50, 48)), 3], Parallelogramm: [FIG.Parallelogramm, 0], Kreuz: [poly([[40, 10], [60, 10], [60, 30], [80, 30], [80, 50], [60, 50], [60, 70], [40, 70], [40, 50], [20, 50], [20, 30], [40, 30]]), 4] };
  const SCHIEF = { Fahne: poly([[24, 8], [82, 22], [34, 40], [34, 72], [24, 72]]), 'Buchstabe L': poly([[28, 8], [46, 8], [46, 56], [82, 56], [82, 72], [28, 72]]), Blitz: poly([[56, 6], [24, 44], [46, 44], [36, 74], [76, 32], [54, 32], [70, 6]]), 'schiefes Dreieck': poly([[24, 10], [90, 56], [12, 70]]), 'schiefes Viereck': poly([[18, 22], [70, 10], [88, 60], [30, 70]]) };
  const symm1 = () => { const n = Z(['Herz', 'Pfeil', 'Haus', 'Buchstabe H']); return wahl(Z(['Welche Figur kannst du so falten, dass beide Hälften genau aufeinanderpassen?', 'Welche Figur ist symmetrisch? Stell dir einen Spiegel in der Mitte vor.']), [{ h: svg(100, 80, SYM[n][0]), n }, ...mix(Object.keys(SCHIEF)).slice(0, 3).map(x => bild(x, SCHIEF))]); };
  const symmN = ns => () => { const n = Z(ns); return A('Wie viele Spiegelachsen (Faltlinien) hat die Figur?', '? Spiegelachsen', SYM[n][1], { svg: svg(100, 80, SYM[n][0]), name: n }); };

  // ------------------------------------------------ Umfang und Fläche
  const gitter = (w, h, z, s = 14) => { let o = ''; for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) o += `<rect x="${2 + x * s}" y="${2 + y * s}" width="${s}" height="${s}" fill="${z(x, y) ? '#A9C8FB' : '#fff'}" stroke="${GRAU}" stroke-width=".7"/>`; return svg(w * s + 4, h * s + 4, o); };
  const flaeche1 = () => { const a = R(3, 5), b = R(2, 3), c = R(1, a - 1); return A('Wie viele Kästchen ist die blaue Fläche groß?', '? Kästchen', a * b + c, { svg: gitter(8, 5, (x, y) => (y >= 1 && y <= b && x >= 1 && x <= a) || (y === b + 1 && x >= 1 && x <= c)) }); };
  const flaeche2 = () => { const b = R(3, 6), a = b + R(2, 5), s = Math.min(150 / a, 60 / b), w = a * s, h = b * s; return A('Wie groß ist der Umfang (einmal ganz außen herum)?', 'Umfang ? cm', 2 * (a + b), { name: `Rechteck, ${a} cm lang und ${b} cm breit`,
    svg: svg(230, 100, `<rect x="${115 - w / 2}" y="10" width="${w}" height="${h}" fill="${HELL}" stroke="${BL}" stroke-width="2.6"/>` + text(115, 10 + h + 18, `${a} cm`, 15) + `<text x="${115 + w / 2 + 8}" y="${15 + h / 2}" font-size="15" font-weight="700" fill="${INK}">${b} cm</text>`) }); };
  const flaeche3 = () => { const a = R(6, 9), b = R(4, 5), s = 14, q = (x, y) => `<rect x="${2 + x * s}" y="${2 + y * s}" width="${s}" height="${s}" fill="#A9C8FB" stroke="${INK}" stroke-width=".8"/>`; let o = `<rect x="2" y="2" width="${a * s}" height="${b * s}" fill="#fff" stroke="${INK}" stroke-width="1.8"/>`;
    for (let x = 0; x < a; x++) o += q(x, b - 1); for (let y = 0; y < b - 1; y++) o += q(0, y);
    return A('Das ganze Rechteck wird mit Quadraten ausgelegt. Wie viele Quadrate sind es dann insgesamt?', '? Quadrate', a * b, { name: `${a} Quadrate lang, ${b} Quadrate breit`, svg: svg(a * s + 4, b * s + 4, o) }); };

  // ------------------------------------------------ Würfelgebäude: hinten hoch, vorn niedrig, deshalb ist jeder Turm zu sehen
  const bau = H => { const e = 20, X = e * .87, Y = e * .5, P = (x, y, z) => [(x - y) * X, (x + y) * Y - z * e], pts = []; let o = '';
    const f = (p, c) => { pts.push(...p); return `<polygon points="${p.map(q => q.map(v => v.toFixed(1)).join(',')).join(' ')}" fill="${c}" stroke="${INK}" stroke-width="1.1" stroke-linejoin="round"/>`; };
    H.forEach((r, y) => r.forEach((h, x) => { for (let z = 0; z < h; z++) o += f([P(x, y + 1, z), P(x + 1, y + 1, z), P(x + 1, y + 1, z + 1), P(x, y + 1, z + 1)], '#7FAEF9') + f([P(x + 1, y, z), P(x + 1, y + 1, z), P(x + 1, y + 1, z + 1), P(x + 1, y, z + 1)], '#4C8CF6') + f([P(x, y, z + 1), P(x + 1, y, z + 1), P(x + 1, y + 1, z + 1), P(x, y + 1, z + 1)], '#D6E5FE'); }));
    const xs = pts.map(p => p[0]), ys = pts.map(p => p[1]), a = Math.min(...xs) - 2, b = Math.min(...ys) - 2; return `<svg viewBox="${a.toFixed(1)} ${b.toFixed(1)} ${(Math.max(...xs) - a + 2).toFixed(1)} ${(Math.max(...ys) - b + 2).toFixed(1)}" aria-hidden="true">${o}</svg>`; };
  const gebaut = (auf, H, mehr = {}) => A(auf, '? Würfel', H.flat().reduce((s, x) => s + x, 0), { svg: bau(H), ...mehr });
  const wuerfel1 = () => gebaut('Aus wie vielen Würfeln ist das gebaut?', Z([[[1, 1, 1], [1, 0, 0]], [[1, 1, 1], [1, 1, 0]], [[2, 1, 1]], [[2, 1], [1, 0]], [[2, 1, 1], [1, 0, 0]], [[2, 2, 1]]]));
  const wuerfel2 = () => gebaut('Aus wie vielen Würfeln ist das gebaut? Denke auch an die verdeckten.', Z([[[3, 2, 1], [1, 1, 0]], [[2, 2, 1], [2, 1, 0]], [[3, 1, 1], [2, 1, 0]], [[3, 2], [2, 1]], [[2, 2, 2], [1, 1, 0]], [[3, 2, 1], [2, 1, 1]]]));
  const wuerfel3 = () => { const [a, b, h] = Z([[3, 2, 2], [4, 2, 2], [3, 3, 2], [4, 3, 2], [3, 2, 3], [3, 3, 3], [4, 2, 3]]); return gebaut('Der Quader ist innen voll. Aus wie vielen Würfeln ist er gebaut?', Array.from({ length: b }, () => Array(a).fill(h)), { name: `Quader ${a} × ${b} × ${h}` }); };

  // ------------------------------------------------ Zahlen ordnen: Karten verschieben. l: Buchstaben der gezeigten Karten in richtiger Folge (fürs PDF)
  const ZT = n => String(n).replace(/\B(?=(\d{3})+$)/g, '\u202f');
  const ordne = (auf, xs) => { let o; do { o = mix(xs.map((_, i) => i)); } while (o.every((x, i) => x === i)); return { op: 'gs', auf, t: '?', ord: o.map(i => xs[i]), l: xs.map((_, i) => 'ABCDE'[o.indexOf(i)]).join(' ') }; };
  const ordZ = (von, bis) => () => { const f = R(von, bis), z = [...new Set([f, +mix([...String(f)]).join(''), +mix([...String(f)]).join(''), +[...String(f)].reverse().join(''), f + 10, f - 100, f + 90, f + 1])].filter(x => x >= von / 10).slice(0, 4).sort((a, b) => a - b), ab = R(0, 1);
    return ordne(`Verschiebe die Zahlen. Beginne mit der ${ab ? 'größten' : 'kleinsten'}.`, (ab ? z.reverse() : z).map(ZT)); };
  // ------------------------------------------------ Zahlenfolgen
  const folge = xs => A('Wie geht die Reihe weiter?', `${xs.slice(0, -1).join('; ')}; ?`, xs[xs.length - 1]);
  const folge1 = () => { const s = Z([2, 3, 4, 5, 10]), a = R(1, 30); return folge([0, 1, 2, 3].map(i => a + i * s)); };
  const folge2 = () => { const s = Z([15, 25, 30, 50, 60]), a = 10 * R(40, 80); return folge([0, 1, 2, 3].map(i => a - i * s)); };
  const folge3 = () => Z([() => { const a = R(3, 9); return folge([1, 2, 4, 8, 16].map(f => f * a)); }, () => { const a = R(2, 20), s = R(1, 3); return folge([0, 1, 3, 6, 10].map(f => a + f * s)); }, () => { const a = R(20, 40), p = R(8, 12), m = R(2, 5); return folge([a, a + p, a + p - m, a + 2 * p - m, a + 2 * p - 2 * m]); }])();

  // ------------------------------------------------ Größen einschätzen (erste Antwort richtig)
  const EIN = [
    [['Wie lang ist ein neuer Bleistift ungefähr?', '18 cm', '18 mm', '18 m'], ['Wie hoch ist eine Zimmertür ungefähr?', '2 m', '2 cm', '20 m'], ['Wie dick ist ein Schulheft ungefähr?', '3 mm', '3 cm', '3 m'], ['Wie lange dauert eine große Pause ungefähr?', '20 Minuten', '20 Sekunden', '20 Stunden']],
    [['Wie schwer ist eine Tafel Schokolade?', '100 g', '1 g', '10 kg'], ['Wie schwer ist ein voller Schulranzen ungefähr?', '5 kg', '5 g', '500 kg'], ['Wie viel passt in ein Trinkglas ungefähr?', '200 ml', '2 ml', '20 l'], ['Wie viel passt in einen Putzeimer ungefähr?', '10 l', '10 ml', '1000 l']],
    [['Wie schwer ist ein Auto ungefähr?', '1 t', '10 kg', '100 t'], ['Wie weit kommst du zu Fuß in einer Stunde ungefähr?', '4 km', '400 m', '40 km'], ['Wie viel Wasser passt in eine Badewanne ungefähr?', '150 l', '15 l', '1500 ml'], ['Wie lang ist ein Fußballfeld ungefähr?', '100 m', '10 m', '1 km']],
  ];
  const ein = i => () => { const [f, ...o] = Z(EIN[i]); return wahl(f, o.map(W)); };

  // ------------------------------------------------ Sachaufgaben (Text, Frage, dann die Antwortzeile)
  const LIES = 'Lies genau.', LIES2 = 'Lies genau. Du brauchst nicht jede Zahl.';
  const sach1 = () => { const [n, er] = Z(kinder); return Z([
    () => { const a = R(23, 48), b = R(13, 29); return A(LIES, `${n} hat ${a} Sammelkarten. Zum Geburtstag bekommt ${er} noch ${b} Karten dazu. Wie viele Karten sind es jetzt? Jetzt: ? Karten`, a + b); },
    () => { const a = R(41, 80), b = R(13, 28); return A(LIES, `${n} hat ${a} € gespart. Für ein Spiel gibt ${er} ${b} € aus. Wie viel Geld bleibt übrig? Übrig: ? €`, a - b); }])(); };
  const sach2 = () => { const [n, er] = Z(kinder); return Z([
    () => { const a = R(4, 8), b = R(6, 9); return A(LIES, `Für das Schulfest an der Wascherde werden ${a} Kisten Saft gekauft. In jeder Kiste sind ${b} Flaschen. Wie viele Flaschen sind es? Zusammen: ? Flaschen`, a * b); },
    () => { const a = R(4, 8), q = R(6, 9); return A(LIES, `${n} verteilt ${a * q} Kekse. Auf jeden Teller legt ${er} ${a} Kekse. Wie viele Teller braucht ${er}? Es sind: ? Teller`, q); }])(); };
  const sach3 = () => { const [n, er] = Z(kinder); return Z([
    () => { const a = R(3, 5), p = R(4, 9); return A(LIES2, `${n} ist ${R(10, 12)} Jahre alt und kauft in Lauterbach ${a} Bücher. Jedes Buch kostet ${p} €. ${er === 'er' ? 'Er' : 'Sie'} bezahlt mit einem 50-Euro-Schein. Wie viel Geld bekommt ${er} zurück? Zurück: ? €`, 50 - a * p); },
    () => { const k = R(21, 27), p = R(4, 8), b = 10 * R(8, 14); return A(LIES2, `Die Klasse 5a macht um 9 Uhr einen Ausflug. ${k} Kinder fahren mit. Der Bus kostet ${b} €, dazu kommt für jedes Kind ${p} € Eintritt. Wie viel kostet der Ausflug zusammen? Zusammen: ? €`, k * p + b); }])(); };

  // ------------------------------------------------ Zuordnungen in Tabellen
  const tab = (k, w) => { const br = 58, x0 = 80, B = x0 + w.length * br; let o = `<rect x="1" y="1" width="${B}" height="68" rx="8" fill="#fff" stroke="${GRAU}" stroke-width="1.2"/>` + linie(1, 35, B + 1, 35, GRAU, 1.2);
    k.forEach((t, i) => { o += text(41, 23 + i * 34, t, 14); }); w.forEach(([a, b], i) => { o += linie(x0 + i * br, 1, x0 + i * br, 69, GRAU, 1.2) + text(x0 + (i + .5) * br, 24, a, 17) + text(x0 + (i + .5) * br, 58, b == null ? '?' : `${b} €`, 17, b == null ? BL : INK); }); return svg(B + 2, 70, o); };
  const zuo = (paare, l) => { const m = Z(['Hefte', 'Brötchen', 'Karten', 'Eiskugeln']); return A(`Jedes Stück kostet gleich viel. Wie viel kosten ${paare[paare.length - 1][0]} ${m}?`, '? €', l, { name: paare.map(p => `${p[0]} ${m}: ${p[1] == null ? '?' : p[1]} €`).join(', '), svg: tab([m, 'Preis'], paare) }); };
  const zuo1 = () => { const p = R(2, 5), n = R(3, 6); return zuo([[1, p], [2, 2 * p], [n, null]], n * p); };
  const zuo2 = () => { const p = R(2, 4), a = R(2, 4), f = R(2, 3); return zuo([[a, a * p], [a * f, null]], a * f * p); };
  const zuo3 = () => { const p = R(2, 6), a = R(3, 5), b = Z([2, 7, 8, 9]); return zuo([[a, a * p], [b, null]], b * p); };

  // ------------------------------------------------ Säulendiagramm
  const DIA = [['Lieblingssport', ['Fußball', 'Reiten', 'Turnen', 'Tennis']], ['Lieblingstiere', ['Hund', 'Katze', 'Hase', 'Fisch']], ['Lieblingseis', ['Vanille', 'Schoko', 'Erdbeer', 'Zitrone']]];
  const dia = (titel, namen, w, s) => { const y0 = 96, h = 16, bx = i => 44 + i * 50; let o = text(132, 11, titel, 11);
    for (let i = 0; i <= 5; i++) o += linie(32, y0 - i * h, 234, y0 - i * h, i ? '#C9C9CF' : INK, i ? .8 : 1.6) + `<text x="27" y="${y0 - i * h + 3.6}" text-anchor="end" font-size="10.5" font-weight="600" fill="${INK}">${i * s}</text>`;
    w.forEach((v, i) => { o += `<rect x="${bx(i)}" y="${y0 - v / s * h}" width="28" height="${v / s * h}" fill="${[BL, OR][i % 2]}"/>` + text(bx(i) + 14, y0 + 13, namen[i], 10.5); }); return svg(240, 114, o); };
  const D = (s, halb, f) => () => { const [t, ns] = Z(DIA); let w; do { w = [0, 1, 2, 3].map(() => halb ? R(2, 10) * s / 2 : R(1, 5) * s); } while (new Set(w).size < 4);
    return f(ns, w, { svg: dia(t, ns, w, s), name: ns.map((n, i) => `${n} ${w[i]}`).join(', ') }); };
  const dia1 = D(2, false, (ns, w, m) => { const i = R(0, 3); return A(`Wie viele Kinder haben ${ns[i]} gewählt?`, '? Kinder', w[i], m); });
  const dia2 = D(5, false, (ns, w, m) => { const o = [0, 1, 2, 3].sort((a, b) => w[b] - w[a]), i = o[0], j = o[R(1, 3)]; return A(`Wie viele Kinder mehr haben ${ns[i]} als ${ns[j]} gewählt?`, '? Kinder mehr', w[i] - w[j], m); });
  const dia3 = D(20, true, (ns, w, m) => { const [i, j] = mix([0, 1, 2, 3]); return A(`${ns[i]} und ${ns[j]}: Wie viele Kinder sind das zusammen?`, '? Kinder', w[i] + w[j], m); });

  // ------------------------------------------------ Zufall
  const zufall1 = () => { const [f, i] = Z([['Im Beutel sind nur rote Kugeln. Du ziehst eine rote Kugel.', 0], ['Im Beutel sind rote und blaue Kugeln. Du ziehst eine blaue Kugel.', 1], ['Im Beutel sind nur rote Kugeln. Du ziehst eine blaue Kugel.', 2], ['Du würfelst mit einem normalen Spielwürfel eine 7.', 2], ['Du würfelst mit einem normalen Spielwürfel eine Zahl von 1 bis 6.', 0], ['Du würfelst mit einem normalen Spielwürfel eine 6.', 1]]);
    return wahl('Ist das sicher, möglich oder unmöglich?', ['sicher', 'möglich, aber nicht sicher', 'unmöglich'].map(W), { text: f }, i); };
  const rad = (n, b) => { let o = ''; const p = k => { const w = (k / n * 360 - 90) * Math.PI / 180; return `${(50 + 34 * Math.cos(w)).toFixed(1)} ${(40 + 34 * Math.sin(w)).toFixed(1)}`; };
    for (let i = 0; i < n; i++) o += `<path d="M50 40 L${p(i)} A34 34 0 0 1 ${p(i + 1)} Z" fill="${i < b ? BL : '#FFE2CC'}" stroke="#fff" stroke-width="1.6"/>`; return svg(100, 80, o + `<circle cx="50" cy="40" r="3.5" fill="${INK}"/>`); };
  const zufall2b = () => { const [b, o] = Z([[6, 2], [2, 6], [4, 4], [5, 2], [3, 6], [5, 5]]), w = ['blau', 'orange', 'beides gleich wahrscheinlich'].map(W); return wahl('Du ziehst eine Kugel, ohne hinzuschauen. Welche Farbe ist wahrscheinlicher?', w, { svg: beutel(b, o), name: `${b} blaue und ${o} orange Kugeln` }, b > o ? 0 : b < o ? 1 : 2); };
  const zufall2 = () => { if (R(0, 1)) return zufall2b(); const xs = [Z([[6, 4], [8, 6], [8, 5]]), ...mix([[4, 1], [8, 2], [6, 1], [8, 3], [6, 2], [4, 2]]).slice(0, 3)]; return wahl('Du gewinnst bei Blau. Welches Glücksrad nimmst du am besten?', xs.map(([n, b]) => ({ h: rad(n, b), n: `${b} von ${n} Feldern blau` }))); };
  const beutel = (b, r) => { const k = mix([...Array(b).fill(BL), ...Array(r).fill(OR)]), je = Math.ceil(k.length / 2); return svg(100, 60, `<rect x="3" y="4" width="94" height="52" rx="16" fill="#fff" stroke="${INK}" stroke-width="2"/>` + k.map((c, i) => `<circle cx="${50 + ((i % je) - ((i < je ? je : k.length - je) - 1) / 2) * 16}" cy="${i < je ? 21 : 39}" r="6.6" fill="${c}"/>`).join('')); };
  // Würfel: Welches Ereignis ist am wahrscheinlichsten? (erste Antwort richtig)
  const zufall3b = () => wahl('Du würfelst einmal. Was ist am wahrscheinlichsten?', Z([['eine gerade Zahl', 'eine 6', 'eine 1 oder eine 2'], ['eine Zahl größer als 2', 'eine gerade Zahl', 'eine 5'], ['eine Zahl kleiner als 6', 'eine ungerade Zahl', 'eine 6']]).map(W));
  const zufall3 = () => R(0, 1) ? zufall3b() : wahl('Du ziehst, ohne hinzuschauen, und gewinnst bei Blau. Welchen Beutel nimmst du am besten?', Z([[[3, 1], [4, 4], [4, 6]], [[2, 1], [3, 5], [4, 5]], [[4, 1], [5, 5], [5, 4]]]).map(([b, r]) => ({ h: beutel(b, r), n: `${b} blaue und ${r} orange Kugeln` })));

  // ------------------------------------------------ Möglichkeiten finden (Kombinatorik)
  const M = 'Finde alle Möglichkeiten.';
  const moegl = (a, b) => { const [n, er] = Z(kinder); return Z([
    () => A(M, `${n} hat ${a} T-Shirts und ${b} Hosen. ${er === 'er' ? 'Er' : 'Sie'} zieht immer ein T-Shirt und eine Hose an. Wie viele verschiedene Outfits gibt es? Es sind: ? Outfits`, a * b),
    () => A(M, `In der Eisdiele gibt es ${a} Sorten Eis und ${b} verschiedene Soßen. ${n} nimmt eine Kugel mit einer Soße. Wie viele verschiedene Eisbecher gibt es? Es sind: ? Eisbecher`, a * b)])(); };
  const moegl3 = () => Z([
    () => { const z = mix([1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 3).sort(); return A(M, `Du hast die Ziffernkarten ${z[0]}, ${z[1]} und ${z[2]}, jede nur einmal. Wie viele verschiedene zweistellige Zahlen kannst du damit legen? Es sind: ? Zahlen`, 6); },
    () => { const n = R(4, 5); return A(M, `${n} Kinder treffen sich. Alle geben sich gegenseitig einmal die Hand. Wie oft werden Hände geschüttelt? Es sind: ? Mal`, n * (n - 1) / 2); },
    () => { const [a, b, c] = mix(kinder.map(k => k[0])); return A(M, `${a}, ${b} und ${c} stellen sich für ein Foto nebeneinander auf. Wie viele verschiedene Reihenfolgen gibt es? Es sind: ? Reihenfolgen`, 6); }])();

  // ------------------------------------------------ Maßstab, Körpernetze und Würfel kippen (ergänzt 28.12.2026 nach dem Abgleich mit „Grundwissen Mathe“ Klasse 2 bis 4)
  const mass1 = () => { const c = R(2, 9), m = Z([2, 5, 10]); return A(LIES, `Auf einem Plan ist 1 cm in Wirklichkeit ${m} m lang. Ein Weg ist auf dem Plan ${c} cm lang. Wie lang ist er in Wirklichkeit? Der Weg: ? m`, c * m); };
  const mass2 = () => { const c = R(3, 12); return A(LIES, `Ein Zimmer ist im Maßstab 1 : 100 gezeichnet. 1 cm auf dem Papier sind also 100 cm. Eine Wand ist auf dem Papier ${c} cm lang. Wie viele Meter sind es in Wirklichkeit? Die Wand: ? m`, c); };
  const mass3 = () => Z([() => { const f = Z([5, 10, 20]), c = R(4, 9); return A(LIES, `Ein Modellauto ist im Maßstab 1 : ${f} gebaut. Das Rad vom Modell ist ${c} cm hoch. Wie hoch ist das echte Rad? Das echte Rad: ? cm`, f * c); },
    () => { const f = Z([2, 4, 5]), c = R(3, 8); return A(LIES, `Im Buch ist ein Käfer im Maßstab ${f} : 1 vergrößert. Auf dem Bild ist er ${f * c} mm lang. Wie lang ist der echte Käfer? Der echte Käfer: ? mm`, c); }])();
  const q4 = (x, y, w, h) => poly([[x, y], [x + w, y], [x + w, y + h], [x, y + h]]);
  const NETZ = { Würfel: q4(34, 4, 18, 18) + q4(16, 22, 18, 18) + q4(34, 22, 18, 18) + q4(52, 22, 18, 18) + q4(70, 22, 18, 18) + q4(34, 40, 18, 18), Quader: q4(32, 6, 24, 12) + q4(20, 18, 12, 32) + q4(32, 18, 24, 32) + q4(56, 18, 12, 32) + q4(68, 18, 24, 32) + q4(32, 50, 24, 12),
    Pyramide: q4(38, 28, 24, 24) + poly([[38, 28], [62, 28], [50, 6]]) + poly([[38, 52], [62, 52], [50, 74]]) + poly([[38, 28], [38, 52], [16, 40]]) + poly([[62, 28], [62, 52], [84, 40]]),
    Zylinder: q4(18, 26, 64, 28) + `<circle cx="50" cy="15.8" r="10.2" fill="${HELL}" stroke="${BL}" stroke-width="2.4"/><circle cx="50" cy="64.2" r="10.2" fill="${HELL}" stroke="${BL}" stroke-width="2.4"/>` };
  const netz1 = () => { const n = Z(Object.keys(NETZ)); return wahl('Welchen Körper kannst du aus diesem Netz falten?', [n, ...mix(Object.keys(NETZ).filter(x => x !== n))].map(W), { svg: svg(100, 80, NETZ[n]), name: `Netz: ${n}` }); };
  const kippen = () => { const [o, v, r] = Z([[1, 2, 3], [2, 6, 3], [3, 1, 2], [6, 5, 3], [5, 1, 4], [4, 2, 1], [6, 2, 4], [3, 5, 1]]), zahl = (x, y, n) => `<text x="${x}" y="${y}" text-anchor="middle" font-size="17" font-weight="700" fill="${INK}">${n}</text>`;
    const bild = svg(100, 80, poly([[26, 28], [62, 28], [62, 66], [26, 66]]) + poly([[62, 28], [78, 14], [78, 52], [62, 66]]) + poly([[26, 28], [42, 14], [78, 14], [62, 28]]) + zahl(44, 53, v) + zahl(70, 46, r) + zahl(52, 27, o));
    const [wie, l] = Z([['nach vorne', 7 - v], ['nach hinten', v], ['nach rechts', 7 - r], ['nach links', r]]);
    return A(`Beim Spielwürfel ergeben gegenüberliegende Seiten zusammen 7. Du kippst ihn einmal ${wie}. Welche Zahl liegt oben?`, 'oben: ?', l, { svg: bild, name: `oben ${o}, vorne ${v}, rechts ${r}` }); };

  // ------------------------------------------------ Teile und Bereiche. s: leicht, mittel, schwer (Schritt aus einem Thema, mehrere zur Auswahl oder eigene Aufgabe)
  // p: Schritt fürs Übungspaket je Stufe, wenn die Aufgabe selbst aus keinem Thema kommt; ohne p gibt es (noch) kein Übungspaket
  // min: Zeit je Teil in Minuten, zusammen 41 und mit den Pausen höchstens 45; danach wird abgekürzt. Geschätzte Dauer in Minuten bei ruhigem Tempo (Kopfrechnen, Ablesen, Antippen etwa 15 bis 25 s je Aufgabe, schriftlich und Sachaufgaben etwa 50 s)
  const TEILE = [
    { id: 'zahlen', min: 5, name: 'Zahlen', feld: 'Zahl und Operation; Muster und Strukturen', b: [
      { name: 'Stellenwerte', s: ['sw6', 'sw15', 'sw25'] },
      { name: 'Zahlen lesen und ordnen', s: [['sw3', 'sw4', 'sw5'], ['sw10', 'sw11', 'sw12', ordZ(234, 987)], ['sw24', 'sw27', 'sw28', ordZ(23456, 98765)]] },
      { name: 'Runden und Überschlag', s: ['sw13', ['sw14', 'sw22'], 'sa19'] },
      { name: 'Zahlenfolgen', s: [folge1, folge2, folge3], p: ['sw20', 'sw20', 'sw20'] }] },
    { id: 'rechnen', min: 14, name: 'Rechnen', feld: 'Zahl und Operation', b: [
      { name: 'Plus und Minus im Kopf', s: [['pm21', 'pm22'], ['pm29', 'pm30'], ['pm37', 'pm44']] },
      { name: 'Einmaleins', s: ['md4', 'md10', ['md11', 'md16']] },
      { name: 'Geteilt im Kopf', s: ['md12', ['md13', 'tv7'], 'md18'] },
      { name: 'Schriftlich Plus', s: ['sa2', 'sa3', ['sa6', 'sa7']] },
      { name: 'Schriftlich Minus', s: ['sa10', 'sa11', ['sa12', 'sa13']] },
      { name: 'Schriftlich Mal', s: ['sm2', 'sm3', 'sm10'] },
      { name: 'Schriftlich Geteilt', s: ['sm13', 'sm14', ['sm16', 'sm18']] },
      { name: 'Rechenregeln', s: ['rr1', ['rr9', 'rr4'], ['rr15', 'rr14']] }] },
    { id: 'groessen', min: 8, name: 'Größen', feld: 'Größen und Messen', b: [
      { name: 'Geld', s: ['ge4', 'ge9', ['ge14', 'ge15', 'ge21']] },
      { name: 'Längen', s: ['gr1', ['gr2', 'gr3', 'gr9'], ['gr10', 'gr17']] },
      { name: 'Gewichte und Liter', s: [['gr6', 'gr7'], ['gr12', 'gr13'], ['gr14:kg|\\d l|[½¼¾] l', 'gr20']] },
      { name: 'Uhr lesen', s: ['zt3', 'zt4', 'zt5'] },
      { name: 'Zeitspannen', s: [['zt7', 'gr4'], ['zt10', 'zt14'], ['zt11', 'zt15', 'zt23']] },
      { name: 'Größen einschätzen', s: [ein(0), ein(1), ein(2)] },
      { name: 'Maßstab', s: [mass1, mass2, mass3] }] },
    { id: 'geometrie', min: 6, name: 'Geometrie', feld: 'Raum und Form', b: [
      { name: 'Figuren und Körper', s: [formen1, formen2, formen3], p: ['gm1', 'gm17', 'gm18'] },
      { name: 'Linien und Winkel', s: [linien1, linien2, linien3], p: ['gm4', 'gm4', 'gm9'] },
      { name: 'Symmetrie', s: [symm1, symmN(['Herz', 'Rechteck', 'Haus', 'Buchstabe H']), symmN(['Quadrat', 'Dreieck mit drei gleichen Seiten', 'Parallelogramm', 'Kreuz'])], p: ['gm5', 'gm5', 'gm5'] },
      { name: 'Umfang und Fläche', s: [flaeche1, flaeche2, flaeche3], p: ['uf9', 'uf3', 'uf11'] },
      { name: 'Würfelgebäude', s: [wuerfel1, wuerfel2, wuerfel3], p: ['gm19', 'gm19', 'gm21'] },
      { name: 'Netze und Würfel kippen', s: [netz1, 'gm20', kippen], p: ['gm20', 'gm20', 'gm20'] }] },
    { id: 'daten', min: 8, name: 'Sachrechnen und Daten', feld: 'Zahl und Operation; Muster und Strukturen; Daten und Zufall', b: [
      { name: 'Sachaufgaben', s: [sach1, sach2, sach3], p: ['sa21', 'sm20', 'sm20'] },
      { name: 'Preise in Tabellen', s: [zuo1, zuo2, zuo3] },
      { name: 'Diagramme lesen', s: [dia1, dia2, dia3] },
      { name: 'Zufall', s: [zufall1, zufall2, zufall3] },
      { name: 'Möglichkeiten finden', s: [() => moegl(2, R(2, 3)), () => moegl(3, R(3, 5)), moegl3] }] },
  ];
  const BEREICHE = TEILE.flatMap((t, i) => t.b.map(b => ({ ...b, teil: i })));
  const paket = (b, stufe) => { const B = BEREICHE[b], q = B.s[stufe]; return B.p ? B.p[stufe] : typeof q === 'function' ? null : (Array.isArray(q) ? q[0] : q).split(':')[0]; };
  const roh = (b, stufe) => { const q = BEREICHE[b].s[stufe], k = Array.isArray(q) ? Z(q) : q;
    if (typeof k === 'function') return { ...k(), k: null, bereich: b, stufe };
    const [s, nur] = k.split(':'), T = global.btThemaVon(s); let a; do { a = T.aufgabe(s, null, true); } while ((nur && !new RegExp(nur).test(a.t)) || a.paare);   // 'gr14:kg': nur Aufgaben, die zum Bereich passen
    return { ...a, bereich: b, stufe }; };
  const gleich = a => [a.t, a.auf, a.name, a.text, a.wahl ? a.wahl.map(x => x.n).sort().join() : a.ord ? a.ord.slice().sort().join() : a.l, a.uhr && a.uhr.h + ':' + a.uhr.m].join('|');
  const aufgabe = (b, stufe, vorher = []) => { const schon = vorher.map(gleich); let a, n = 0;
    do { a = roh(b, stufe); n++; } while (n < 60 && (schon.includes(gleich(a)) || (n < 30 && a.wahl && vorher.some(x => x.auf === a.auf)))); return a; };   // beim Antippen möglichst auch eine andere Frage
  // Drei Aufgaben je Bereich, die nächste hängt von den bisherigen ab (0 leicht, 1 mittel, 2 schwer). Kein Ergebnis hängt an einer einzigen Antwort:
  //   mittel ✓ → schwer; schwer ✓ → noch einmal schwer; schwer ✗ → noch einmal mittel
  //   mittel ✗ → leicht; leicht ✓ → noch einmal mittel; leicht ✗ → noch einmal leicht
  const naechste = r => !r.length ? 1 : r.length === 1 ? (r[0].richtig ? 2 : 0) : r[0].richtig ? (r[1].richtig ? 2 : 1) : (r[1].richtig ? 1 : 0);
  // sitzt: alle drei richtig; fast: zwei richtig, darunter mittel; wackelt: genau eine richtig (bzw. nur leicht); üben: keine
  // Ist die Zeit um, zählen auch zwei Aufgaben oder eine; keine Aufgabe: nicht geprüft
  const urteil = r => { if (!r.length) return 'offen'; if (r.length === 1) return r[0].richtig ? 'fast' : 'wackelt'; if (r.length === 2) return r[0].richtig ? (r[1].richtig ? 'sitzt' : 'fast') : r[1].richtig ? 'wackelt' : 'ueben';
    const [a, b, c] = r.map(x => x.richtig); return a ? (b && c ? 'sitzt' : b || c ? 'fast' : 'wackelt') : b ? (c ? 'fast' : 'wackelt') : c ? 'wackelt' : 'ueben'; };
  global.BT_GS = { TEILE, BEREICHE, aufgabe, naechste, urteil, paket };
})(typeof window !== 'undefined' ? window : globalThis);
