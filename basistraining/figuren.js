/* Basistraining – Figuren: einmal beschrieben, gleich gezeichnet auf dem Bildschirm (SVG) und im Übungspaket (PDF, Vektoren)
 * fig: { art, … } → BT_FIG.bild(fig) = { w, h, mm (Höhe im PDF), el: [Elemente] }
 * Elemente: { p: [[x,y]…], f, s, w, d, o } Vieleck/Linie (o: offen, d: gestrichelt), { c: [x,y,r], f, s, w } Kreis, { t, x, y, g, f, a } Text (y = Mitte)
 * Farben als Namen: ak (Fachfarbe), hell, mittel, dunkel, or (Orange), ink, grau, weiss
 */
(function (global) {
  'use strict';
  const rad = g => g * Math.PI / 180, r1 = v => Math.round(v * 100) / 100;
  const P = (p, x = {}) => ({ p, f: 'hell', s: 'ak', w: 2.4, ...x }), L = (x1, y1, x2, y2, s = 'ink', w = 2.4, x = {}) => ({ p: [[x1, y1], [x2, y2]], o: 1, s, w, ...x });
  const C = (x, y, r, m = {}) => ({ c: [x, y, r], f: 'hell', s: 'ak', w: 2.4, ...m }), T = (t, x, y, g = 13, m = {}) => ({ t: String(t), x, y, g, f: 'ink', a: 'm', ...m });
  const schieb = (el, dx, dy, k = 1) => el.map(e => e.p ? { ...e, p: e.p.map(([x, y]) => [x * k + dx, y * k + dy]) } : e.c ? { ...e, c: [e.c[0] * k + dx, e.c[1] * k + dy, e.c[2] * k] } : { ...e, x: e.x * k + dx, y: e.y * k + dy, g: e.g * k });
  const bogen = (cx, cy, r, a, b, rx = 1) => { const n = Math.max(2, Math.ceil(Math.abs(b - a) / 6)); return Array.from({ length: n + 1 }, (_, i) => { const w = rad(a + (b - a) * i / n); return [cx + r * Math.cos(w), cy - r * rx * Math.sin(w)]; }); };
  const reg = (n, r, cx = 50, cy = 40, d = 90) => Array.from({ length: n }, (_, i) => { const w = rad(d + 360 * i / n); return [cx + r * Math.cos(w), cy - r * Math.sin(w)]; });
  const drehe = (p, g, cx = 50, cy = 40) => p.map(([x, y]) => { const w = rad(g), a = x - cx, b = y - cy; return [cx + a * Math.cos(w) - b * Math.sin(w), cy + a * Math.sin(w) + b * Math.cos(w)]; });
  const LEER = { f: 'weiss' }, G = { f: null, w: 1.5, d: 1 };

  // ---------------- Flächen, Symmetrie (Feld 100 × 80)
  const FLAECHE = {
    Dreieck: [P([[50, 8], [86, 68], [20, 68]])], Quadrat: [P([[22, 12], [78, 12], [78, 68], [22, 68]])], Rechteck: [P([[8, 20], [92, 20], [92, 60], [8, 60]])], Kreis: [C(50, 40, 31)],
    Parallelogramm: [P([[30, 16], [94, 16], [70, 64], [6, 64]])], Raute: [P([[50, 6], [82, 40], [50, 74], [18, 40]])], Trapez: [P([[32, 16], [68, 16], [92, 64], [8, 64]])], Drachen: [P([[50, 4], [76, 28], [50, 76], [24, 28]])],
    Fünfeck: [P(reg(5, 34, 50, 43))], Sechseck: [P(reg(6, 34))], Achteck: [P(reg(8, 34, 50, 40, 22.5))],
  };
  const herz = [...bogen(33, 26, 17, 180, 20), ...bogen(67, 26, 17, 160, 0), [50, 74]];
  const SYM = { Herz: [[P(herz)], 1], Pfeil: [[P([[50, 6], [82, 38], [63, 38], [63, 74], [37, 74], [37, 38], [18, 38]])], 1], Haus: [[P([[50, 8], [84, 34], [84, 72], [16, 72], [16, 34]])], 1],
    'Dreieck mit zwei gleichen Seiten': [[P([[50, 6], [74, 74], [26, 74]])], 1], Drachen: [FLAECHE.Drachen, 1], Trapez: [FLAECHE.Trapez, 1],
    'Buchstabe H': [[P([[24, 10], [38, 10], [38, 33], [62, 33], [62, 10], [76, 10], [76, 70], [62, 70], [62, 47], [38, 47], [38, 70], [24, 70]])], 2], Rechteck: [FLAECHE.Rechteck, 2], Raute: [[P([[50, 10], [92, 40], [50, 70], [8, 40]])], 2],
    'Dreieck mit drei gleichen Seiten': [[P(reg(3, 38, 50, 48))], 3], Quadrat: [FLAECHE.Quadrat, 4], Kreuz: [[P([[40, 8], [60, 8], [60, 30], [82, 30], [82, 50], [60, 50], [60, 72], [40, 72], [40, 50], [18, 50], [18, 30], [40, 30]])], 4],
    Parallelogramm: [FLAECHE.Parallelogramm, 0], 'Buchstabe L': [[P([[28, 8], [46, 8], [46, 56], [82, 56], [82, 72], [28, 72]])], 0], Fahne: [[P([[24, 6], [84, 22], [34, 40], [34, 74], [24, 74]])], 0], 'Buchstabe Z': [[P([[22, 10], [78, 10], [78, 24], [44, 56], [78, 56], [78, 70], [22, 70], [22, 56], [56, 24], [22, 24]])], 0] };

  // ---------------- Körper (Feld 100 × 80): Vorderseite, dann Tiefe nach rechts oben, verdeckte Kanten gestrichelt
  const quader = (b, h, t, cx = 50, cy = 40) => { const x = cx - (b + t) / 2, y = cy + (h + t * .7) / 2, dx = t, dy = -t * .7;
    return [P([[x, y], [x + b, y], [x + b, y - h], [x, y - h]]), P([[x + b, y], [x + b + dx, y + dy], [x + b + dx, y + dy - h], [x + b, y - h]]), P([[x, y - h], [x + b, y - h], [x + b + dx, y + dy - h], [x + dx, y + dy - h]]),
      L(x, y, x + dx, y + dy, 'ak', 1.5, { d: 1 }), L(x + dx, y + dy, x + b + dx, y + dy, 'ak', 1.5, { d: 1 }), L(x + dx, y + dy, x + dx, y + dy - h, 'ak', 1.5, { d: 1 })]; };
  const V = (a, b) => L(...a, ...b, 'ak', 1.5, { d: 1 });
  const KOERPER = {
    Würfel: () => quader(42, 42, 18), Quader: ({ b = 62, h = 26, t = 18 } = {}) => quader(b, h, t), Kugel: () => [C(50, 40, 32), { p: bogen(50, 40, 32, 0, -180, .3), o: 1, s: 'ak', w: 1.8 }, { p: bogen(50, 40, 32, 0, 180, .3), o: 1, s: 'ak', w: 1.5, d: 1 }],
    Zylinder: () => [P([[26, 18], ...bogen(50, 62, 24, 180, 360, .33), [74, 18]]), P(bogen(50, 18, 24, 0, 354, .33)), { p: bogen(50, 62, 24, 0, 180, .33), o: 1, s: 'ak', w: 1.5, d: 1 }],
    Kegel: () => [P([[50, 6], ...bogen(50, 62, 28, 180, 360, .32)]), { p: bogen(50, 62, 28, 0, 180, .32), o: 1, s: 'ak', w: 1.5, d: 1 }],
    Pyramide: () => [P([[50, 6], [16, 62], [64, 74]]), P([[50, 6], [64, 74], [88, 54]]), V([16, 62], [40, 46]), V([40, 46], [88, 54]), V([40, 46], [50, 6])],
    Prisma: () => [P([[14, 68], [52, 68], [33, 30]]), P([[52, 68], [86, 48], [67, 10], [33, 30]]), V([14, 68], [48, 48]), V([48, 48], [86, 48]), V([48, 48], [67, 10])],
  };
  const ZAEHL = { Würfel: { Flächen: 6, Kanten: 12, Ecken: 8 }, Quader: { Flächen: 6, Kanten: 12, Ecken: 8 }, Pyramide: { Flächen: 5, Kanten: 8, Ecken: 5 }, Prisma: { Flächen: 5, Kanten: 9, Ecken: 6 } };

  // ---------------- Winkel: Schenkel mit Bogen; rot = Richtung des ersten Schenkels
  const winkel = (g, rot = 0, { cx = 50, cy = 40, r = 40, mitte = 1, label } = {}) => { const e = w => [r * Math.cos(rad(w)), -r * Math.sin(rad(w))];
    let sx = 0, sy = 0; if (mitte) { const pts = [[0, 0], e(rot), e(rot + g)], xs = pts.map(p => p[0]), ys = pts.map(p => p[1]); sx = (Math.min(...xs) + Math.max(...xs)) / 2; sy = (Math.min(...ys) + Math.max(...ys)) / 2; }
    const x = cx - sx, y = cy - sy, q = r * .34, a = e(rot), b = e(rot + g);
    const feld = g === 90 ? [[x, y], ...[[1, 0], [1, 1], [0, 1]].map(([u, v]) => [x + q * .8 * (u * Math.cos(rad(rot)) + v * Math.cos(rad(rot + 90))), y - q * .8 * (u * Math.sin(rad(rot)) + v * Math.sin(rad(rot + 90)))])] : [[x, y], ...bogen(x, y, q, rot, rot + g)];
    return [P(feld, { s: 'ak', w: 1.6 }), ...(g === 90 ? [{ c: [x + q * .4 * (Math.cos(rad(rot)) + Math.cos(rad(rot + 90))), y - q * .4 * (Math.sin(rad(rot)) + Math.sin(rad(rot + 90))), r * .03], f: 'ak', s: null }] : []),
      L(x, y, x + a[0], y + a[1], 'ink', 2.8), L(x, y, x + b[0], y + b[1], 'ink', 2.8), ...(label ? [T(label, x + r * .56 * Math.cos(rad(rot + g / 2)), y - r * .56 * Math.sin(rad(rot + g / 2)), 12)] : [])]; };

  // ---------------- nebeneinander, mit Nummern in Kreisen darunter
  const nummern = (teile, bw = 100, bh = 80) => { const el = []; teile.forEach((e, i) => { const x = i * (bw + 14); el.push(...schieb(e, x + 2, 2)); el.push(C(x + 2 + bw / 2, bh + 17, 10.5, { f: 'ak', s: null }), T(i + 1, x + 2 + bw / 2, bh + 17, 13.5, { f: 'weiss' })); });
    return { w: teile.length * (bw + 14) - 10, h: bh + 30, el }; };
  const bruch = (z, n, x, y, g = 26) => { const b = Math.max(String(z).length, String(n).length) * g * .34 + 5; return [T(z, x, y - g * .62, g), L(x - b, y, x + b, y, 'ink', 2.4), T(n, x, y + g * .62, g)]; };

  const ART = {
    // Bruchkreis mit n Teilen, m gefärbt
    kreis: ({ n, m }) => { const el = []; for (let i = 0; i < n; i++) el.push(P([[42, 42], ...bogen(42, 42, 39, 90 - i * 360 / n, 90 - (i + 1) * 360 / n)], { f: i < m ? 'mittel' : 'weiss', s: 'ink', w: 1.6 })); return { w: 84, h: 84, mm: 19, el }; },
    // Rechteck mit z Zeilen und s Spalten, m Felder gefärbt
    feld: ({ z, s, m }) => { const W = 132, H = z === 1 ? 40 : 70, el = []; for (let i = 0; i < z * s; i++) { const x = 2 + (i % s) * W / s, y = 2 + Math.floor(i / s) * H / z; el.push(P([[x, y], [x + W / s, y], [x + W / s, y + H / z], [x, y + H / z]], { f: i < m ? 'mittel' : 'weiss', s: 'ink', w: 1.6 })); } return { w: W + 4, h: H + 4, mm: z === 1 ? 9 : 15, el }; },
    // Zahlenstrahl von 0 bis „bis“, jedes Ganze in n Teile; Pfeil bei wert/n
    strahl: ({ n, bis, wert }) => { const W = 230, x0 = 14, y = 40, el = [L(x0 - 8, y, x0 + W + 8, y, 'ink', 2.4)]; for (let i = 0; i <= n * bis; i++) { const x = x0 + W * i / (n * bis), g = i % n === 0; el.push(L(x, y - (g ? 9 : 5), x, y + (g ? 9 : 5), 'ink', g ? 2.6 : 1.7)); if (g) el.push(T(i / n, x, y + 22, 16)); }
      const x = x0 + W * wert / (n * bis); el.push(L(x, 5, x, 20, 'or', 3), { p: [[x, 30], [x - 5.5, 19], [x + 5.5, 19]], f: 'or', s: null }); return { w: W + 28, h: 74, mm: 14, el }; },
    // Brüche zum Vergleichen: Nummer und Bruch
    brueche: ({ xs }) => { const el = []; xs.forEach(([z, n], i) => { const x = 14 + i * 96; el.push(C(x, 36, 10.5, { f: 'ak', s: null }), T(i + 1, x, 36, 13.5, { f: 'weiss' }), ...bruch(z, n, x + 40, 36)); }); return { w: xs.length * 96 - 12, h: 72, mm: 13, el }; },
    // Rechteck mit Seitenlängen (Zahl oder '?')
    recht: ({ a, b, e = 'cm', max = 1 }) => { const A = +a || +b * 1.5, B = +b || +a * .6, k = Math.min(132 / A, 66 / B), w = Math.max(46, A * k), h = Math.max(26, B * k), x = 6, y = 4, lab = v => v === '?' ? '?' : `${v} ${e}`, rw = String(lab(b)).length * 8.6 + 10;
      return { w: x + w + rw, h: y + h + 24, mm: (y + h + 24) * .215, el: [P([[x, y], [x + w, y], [x + w, y + h], [x, y + h]]), T(lab(a), x + w / 2, y + h + 14, 15, a === '?' ? { f: 'or' } : {}), T(lab(b), x + w + 7, y + h / 2, 15, { a: 's', ...(b === '?' ? { f: 'or' } : {}) })] }; },
    // Winkel-L: außen a × b, oben rechts fehlt ein Rechteck c × d; alle Seiten beschriftet
    ecke: ({ a, b, c, d }) => { const k = Math.min(120 / a, 84 / b), w1 = Math.max(36, (a - c) * k), w2 = Math.max(34, c * k), h1 = Math.max(28, d * k), h2 = Math.max(32, (b - d) * k), x = 24, y = 18, W = w1 + w2, H = h1 + h2;
      return { w: x + W + 24, h: y + H + 20, mm: (y + H + 20) * .215, el: [P([[x, y], [x + w1, y], [x + w1, y + h1], [x + W, y + h1], [x + W, y + H], [x, y + H]]), T(a, x + W / 2, y + H + 11, 14), T(b, x - 7, y + H / 2, 14, { a: 'e' }), T(a - c, x + w1 / 2, y - 9, 14), T(d, x + w1 - 6, y + h1 / 2, 14, { a: 'e' }), T(c, x + w1 + w2 / 2, y + h1 + 11, 14), T(b - d, x + W + 7, y + h1 + h2 / 2, 14, { a: 's' })] }; },
    // Kästchen: q = Liste ganzer Kästchen [x,y], h = halbe Kästchen [x,y,ecke 0–3]
    kaestchen: ({ W, H, q, h = [], umriss }) => { const s = 15, el = []; for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) el.push(P([[2 + x * s, 2 + y * s], [2 + (x + 1) * s, 2 + y * s], [2 + (x + 1) * s, 2 + (y + 1) * s], [2 + x * s, 2 + (y + 1) * s]], { f: q.some(p => p[0] === x && p[1] === y) ? 'mittel' : 'weiss', s: 'grau', w: .8 }));
      h.forEach(([x, y, k]) => { const c = [[0, 0], [1, 0], [1, 1], [0, 1]].filter((_, i) => i !== k); el.push(P(c.map(([u, v]) => [2 + (x + u) * s, 2 + (y + v) * s]), { f: 'mittel', s: 'grau', w: .8 })); });
      if (umriss) { const d = (x, y) => q.some(p => p[0] === x && p[1] === y); q.forEach(([x, y]) => { const X = 2 + x * s, Y = 2 + y * s; if (!d(x, y - 1)) el.push(L(X, Y, X + s, Y, 'ak', 3)); if (!d(x, y + 1)) el.push(L(X, Y + s, X + s, Y + s, 'ak', 3)); if (!d(x - 1, y)) el.push(L(X, Y, X, Y + s, 'ak', 3)); if (!d(x + 1, y)) el.push(L(X + s, Y, X + s, Y + s, 'ak', 3)); }); }
      return { w: W * s + 4, h: H * s + 4, mm: 4.4 * H + 1, el }; },
    formen: ({ xs, dreh = [] }) => ({ ...nummern(xs.map((n, i) => FLAECHE[n].map(e => e.p && dreh[i] ? { ...e, p: drehe(e.p, dreh[i]) } : e))), mm: 19 }),
    vieleck: ({ p }) => ({ w: 100, h: 80, mm: 18, el: [P(p), ...p.map(([x, y]) => ({ c: [x, y, 2.4], f: 'ak', s: null }))] }),
    sym: ({ n }) => ({ w: 100, h: 80, mm: 18, el: SYM[n][0] }), syms: ({ xs }) => ({ ...nummern(xs.map(n => SYM[n][0])), mm: 19 }),
    // Geraden g und drei nummerierte Geraden: lagen in Grad gegen g
    geraden: ({ g, xs }) => ({ ...nummern(xs.map(w => { const l = (cx, cy, a, s) => { const r = 34, dx = r * Math.cos(rad(a)), dy = r * Math.sin(rad(a)); return L(cx - dx, cy + dy, cx + dx, cy - dy, s, 3); };
      return w === 0 ? [l(50 + 13 * Math.sin(rad(g)), 40 + 13 * Math.cos(rad(g)), g, 'ink'), l(50 - 13 * Math.sin(rad(g)), 40 - 13 * Math.cos(rad(g)), g, 'ak')] : [l(50, 40, g, 'ink'), l(50, 40, g + w, 'ak')]; })), mm: 19 }),
    // Strecke, Strahl, Gerade
    striche: ({ xs, g = 0 }) => ({ ...nummern(xs.map(n => { const r = n === 'Gerade' ? 47 : 34, d = (t, o = 0) => [50 + t * Math.cos(rad(g)) - o * Math.sin(rad(g)), 40 - t * Math.sin(rad(g)) - o * Math.cos(rad(g))], pk = t => ({ c: [...d(t), 3.4], f: 'ak', s: null });
      return n === 'Strecke' ? [L(...d(-34), ...d(34)), pk(-34), pk(34)] : n === 'Strahl' ? [L(...d(-34), ...d(47)), pk(-34)] : [L(...d(-47), ...d(47)), pk(-14), pk(14)]; })), mm: 17 }),
    punkt: ({ x, y }) => { const s = 17, x0 = 20, y0 = 6 + 5 * s, el = []; for (let i = 0; i <= 7; i++) { el.push(L(x0 + i * s, y0, x0 + i * s, y0 - 5 * s, i ? 'linie' : 'ink', i ? 1 : 2.2)); el.push(T(i, x0 + i * s, y0 + 11, 10.5)); } for (let j = 0; j <= 5; j++) { el.push(L(x0, y0 - j * s, x0 + 7 * s, y0 - j * s, j ? 'linie' : 'ink', j ? 1 : 2.2)); if (j) el.push(T(j, x0 - 8, y0 - j * s, 10.5)); }
      el.push(T('x', x0 + 7 * s + 9, y0, 12), T('y', x0 + 9, 4, 12), { c: [x0 + x * s, y0 - y * s, 4.4], f: 'or', s: null }, T('P', x0 + x * s + 9, y0 - y * s - 8, 13, { f: 'or' })); return { w: x0 + 7 * s + 18, h: y0 + 20, mm: 25, el }; },
    radius: ({ was, v, e = 'cm' }) => { const el = [C(44, 42, 38), { c: [44, 42, 2.8], f: 'ink', s: null }]; el.push(was === 'r' ? L(44, 42, 82, 42, 'or', 3) : L(6, 42, 82, 42, 'or', 3)); el.push(T(`${was} = ${v} ${e}`, 44, 58, 11.5)); return { w: 88, h: 84, mm: 20, el }; },
    winkel: ({ xs }) => ({ ...nummern(xs.map(([g, r]) => winkel(g, r, { r: g > 100 ? 40 : 52 }))), mm: 19 }),
    // Winkelmesser mit Skala in Zehnerschritten; ein Schenkel auf 0°
    messer: ({ g }) => { const x = 130, y = 124, R = 112, el = [P([...bogen(x, y, R, 0, 180)], { w: 1.8 })]; for (let i = 0; i <= 180; i += 5) { const w = rad(i), q = i % 30 === 0, z = i % 10 === 0, l = q ? 11 : z ? 8 : 4.5; el.push(L(x + R * Math.cos(w), y - R * Math.sin(w), x + (R - l) * Math.cos(w), y - (R - l) * Math.sin(w), 'ink', q ? 1.8 : z ? 1.2 : .8)); if (z) el.push(T(i, x + (R - 21) * Math.cos(w), y - (R - 21) * Math.sin(w) + (i === 0 || i === 180 ? -6 : 0), 8)); }
      el.push(L(x, y, x + 126, y, 'or', 3), L(x, y, x + 121 * Math.cos(rad(g)), y - 121 * Math.sin(rad(g)), 'or', 3), { p: bogen(x, y, 34, 0, g), o: 1, s: 'or', w: 2 }, { c: [x, y, 3], f: 'or', s: null }); return { w: 260, h: 130, mm: 30, el }; },
    // ganzer Winkel (90, 180, 360) in zwei Teilen: ein Teil beschriftet, der andere gesucht
    teil: ({ ganz, g }) => { const cx = ganz === 360 ? 52 : ganz === 180 ? 62 : 14, cy = ganz === 360 ? 48 : 66, r = ganz === 360 ? 44 : ganz === 180 ? 56 : 60, q = r * .42, e = w => [cx + r * Math.cos(rad(w)), cy - r * Math.sin(rad(w))], lab = (t, a, b, f) => { const m = (a + b) / 2, d = Math.abs(b - a) < 34 ? r * .8 : r * .63; return T(t, cx + d * Math.cos(rad(m)), cy - d * Math.sin(rad(m)), 12, { f }); };
      const o = g > 180 ? 0 : 0; return { w: ganz === 90 ? 92 : ganz === 180 ? 124 : 104, h: ganz === 360 ? 96 : 72, mm: ganz === 360 ? 23 : 17, el: [P([[cx, cy], ...bogen(cx, cy, q, 0, g)], { w: 1.4 }), P([[cx, cy], ...bogen(cx, cy, q, g, ganz)], { f: 'orhell', s: 'or', w: 1.4 }), L(cx, cy, ...e(0), 'ink', 2.6), L(cx, cy, ...e(g), 'ink', 2.6), ...(ganz < 360 ? [L(cx, cy, ...e(ganz), 'ink', 2.6)] : []), lab(g + '°', 0, g, 'ink'), lab('?', g, ganz, 'or')] }; },
    uhr: ({ h }) => { const el = [C(44, 44, 41, { f: 'weiss', s: 'ink' })]; for (let i = 1; i <= 12; i++) { const w = rad(90 - i * 30); el.push(L(44 + 40 * Math.cos(w), 44 - 40 * Math.sin(w), 44 + 35 * Math.cos(w), 44 - 35 * Math.sin(w), 'ink', 1.8), T(i, 44 + 27.5 * Math.cos(w), 44 - 27.5 * Math.sin(w), 8.6)); }
      const w = 90 - h * 30, g = Math.min(h, 12 - h) * 30, von = h <= 6 ? w : 90, bis = h <= 6 ? 90 : 90 + g; el.push(P([[44, 44], ...bogen(44, 44, 13, von, bis)], { w: 1.2 }), L(44, 44, 44, 14, 'ink', 2.6), L(44, 44, 44 + 19 * Math.cos(rad(w)), 44 - 19 * Math.sin(rad(w)), 'ink', 4.4), { c: [44, 44, 2.8], f: 'ink', s: null }); return { w: 88, h: 88, mm: 21, el }; },
    koerper: ({ xs }) => ({ ...nummern(xs.map(n => KOERPER[n]())), mm: 19 }), einer: ({ n, m }) => ({ w: 100, h: 80, mm: 18, el: KOERPER[n](m) }),
    // Quader mit Kantenlängen a (vorn), b (Tiefe), c (Höhe)
    quader: ({ a, b, c, e = 'cm' }) => { const k = Math.min(84 / a, 52 / c, 1e9), bb = Math.max(34, a * k), hh = Math.max(20, c * k), t = Math.max(16, Math.min(34, b * k * .55)), el = quader(bb, hh, t, 34 + (bb + t) / 2, 6 + (hh + t * .7) / 2), x = 34, y = 6 + hh + t * .7;
      const lab = v => `${v} ${e}`; el.push(T(lab(a), x + bb / 2, y + 12, 13), T(lab(c), x - 5, y - hh / 2, 13, { a: 'e' }), T(lab(b), x + bb + t / 2 + 6, y - t * .35 + 7, 13, { a: 's' })); return { w: x + bb + t + 28, h: y + 22, mm: (y + 22) * .235, el }; },
    // Bauwerk aus Würfeln: H[y][x] = Höhe, hinten hoch, vorn niedrig
    bau: ({ H }) => { const e = 20, X = e * .87, Y = e * .5, Q = (x, y, z) => [(x - y) * X, (x + y) * Y - z * e], el = []; const f = (p, c) => el.push(P(p, { f: c, s: 'ink', w: 1.1 }));
      H.forEach((r, y) => r.forEach((h, x) => { for (let z = 0; z < h; z++) { f([Q(x, y + 1, z), Q(x + 1, y + 1, z), Q(x + 1, y + 1, z + 1), Q(x, y + 1, z + 1)], 'mittel'); f([Q(x + 1, y, z), Q(x + 1, y + 1, z), Q(x + 1, y + 1, z + 1), Q(x + 1, y, z + 1)], 'dunkel'); f([Q(x, y, z + 1), Q(x + 1, y, z + 1), Q(x + 1, y + 1, z + 1), Q(x, y + 1, z + 1)], 'hell'); } }));
      const xs = el.flatMap(q => q.p.map(p => p[0])), ys = el.flatMap(q => q.p.map(p => p[1])), a = Math.min(...xs) - 2, b = Math.min(...ys) - 2; return { w: Math.max(...xs) - a + 2, h: Math.max(...ys) - b + 2, mm: 21, el: schieb(el, -a, -b) }; },
    netze: ({ xs }) => { const s = 17; return { ...nummern(xs.map(q => { const W = Math.max(...q.map(p => p[0])) + 1, H = Math.max(...q.map(p => p[1])) + 1, k = Math.min(1, 100 / (W * s), 72 / (H * s)); return schieb(q.map(([x, y]) => P([[x * s, y * s], [(x + 1) * s, y * s], [(x + 1) * s, (y + 1) * s], [x * s, (y + 1) * s]], { s: 'ink', w: 1.5 })), 50 - W * s * k / 2, 40 - H * s * k / 2, k); })), mm: 20 }; },
  };
  const bild = f => ART[f.art](f);
  const WEB = { ak: '#1E6EF4', hell: '#CFE0FD', mittel: '#7FAEF9', dunkel: '#4C8CF6', or: '#E87511', orhell: '#FFE2CC', ink: '#262626', grau: '#8A8A90', linie: '#C9C9CF', weiss: '#fff' };
  const DRUCK = { ak: [20, 82, 174], hell: [222, 233, 250], mittel: [137, 176, 232], dunkel: [92, 141, 212], or: [226, 110, 16], orhell: [255, 230, 211], ink: [30, 30, 30], grau: [130, 130, 138], linie: [201, 201, 207], weiss: [255, 255, 255] };
  function svg(f) {
    const B = bild(f), k = c => c ? WEB[c] : 'none';
    const o = B.el.map(e => e.p ? `<${e.o ? 'polyline' : 'polygon'} points="${e.p.map(q => q.map(r1).join(',')).join(' ')}" fill="${e.o ? 'none' : k(e.f)}" stroke="${k(e.s)}" stroke-width="${e.w || 0}" stroke-linejoin="round" stroke-linecap="round"${e.d ? ' stroke-dasharray="3 4"' : ''}/>`
      : e.c ? `<circle cx="${r1(e.c[0])}" cy="${r1(e.c[1])}" r="${r1(e.c[2])}" fill="${k(e.f)}" stroke="${k(e.s)}" stroke-width="${e.s ? e.w : 0}"/>`
      : `<text x="${r1(e.x)}" y="${r1(e.y + e.g * .36)}" font-size="${r1(e.g)}" font-weight="700" text-anchor="${{ m: 'middle', s: 'start', e: 'end' }[e.a]}" fill="${k(e.f)}">${e.t}</text>`).join('');
    return `<svg class="fig" viewBox="0 0 ${r1(B.w)} ${r1(B.h)}" aria-hidden="true">${o}</svg>`;
  }
  // PDF: linke obere Ecke x, y, Höhe h in mm
  function pdf(doc, f, x, y, h) {
    const B = bild(f), k = h / B.h, X = v => x + v * k, Y = v => y + v * k;
    B.el.forEach(e => {
      if (e.s) { doc.setDrawColor(...DRUCK[e.s]); doc.setLineWidth(Math.max(.12, e.w * k)); } if (e.f && !e.t) doc.setFillColor(...DRUCK[e.f]);
      const st = e.f && !e.o ? (e.s ? 'FD' : 'F') : 'S';
      if (e.p) { if (e.d) doc.setLineDashPattern([3 * k, 3 * k], 0); doc.setLineCap('round'); doc.setLineJoin('round'); const v = e.p.slice(1).map((q, i) => [(q[0] - e.p[i][0]) * k, (q[1] - e.p[i][1]) * k]); doc.lines(v, X(e.p[0][0]), Y(e.p[0][1]), [1, 1], st, !e.o); if (e.d) doc.setLineDashPattern([], 0); }
      else if (e.c) doc.circle(X(e.c[0]), Y(e.c[1]), e.c[2] * k, st);
      else { doc.setFont('helvetica', 'bold'); doc.setFontSize(e.g * k / .3528); doc.setTextColor(...DRUCK[e.f]); doc.text(e.t, X(e.x), Y(e.y + e.g * .36), { align: { m: 'center', s: 'left', e: 'right' }[e.a] }); }
    });
    doc.setLineCap('butt'); doc.setLineJoin('miter'); doc.setTextColor(20);
  }
  const mm = f => bild(f).mm, breite = (f, h) => { const B = bild(f); return h * B.w / B.h; };
  global.BT_FIG = { bild, svg, pdf, mm, breite, FLAECHE, SYM, KOERPER, ZAEHL };
})(typeof window !== 'undefined' ? window : globalThis);
