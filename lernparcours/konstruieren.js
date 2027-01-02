/* Lernparcours – Konstruieren auf Papier (bt214). Zirkel und Geodreieck lassen sich am Bildschirm nicht üben: Das Kind zeichnet auf Papier, misst nach und tippt den Messwert ein (a.tol: erlaubte Abweichung).
 * Danach baut sich die Konstruktion Schritt für Schritt auf (zeigen). Beim Zeichnen holt die Glühbirne dieselbe Ansicht, dann ohne den Messwert.
 * a.bau = { art, … } beschreibt die Aufgabe; plan() rechnet Punkte und Schritte aus. Längen in cm, Winkel in Grad, y nach oben. skizze(): Planfigur, mit Absicht nicht maßstäblich, damit man am Bildschirm nichts abmessen kann.
 */
(global => {
  'use strict';
  const rad = g => g * Math.PI / 180, grad = r => r * 180 / Math.PI, S = 30, INK = '#262626', OR = '#E87511', GR = '#8A8A90', AK = '#1E6EF4', HE = '#CFE0FD';
  const pol = (p, g, r) => [p[0] + r * Math.cos(rad(g)), p[1] + r * Math.sin(rad(g))], dist = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]), ri = (p, q) => (grad(Math.atan2(q[1] - p[1], q[0] - p[0])) + 360) % 360, mitte = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
  const winkel = (x, y, z) => grad(Math.acos((x * x + y * y - z * z) / (2 * x * y)));   // Winkel zwischen den Seiten x und y, gegenüber von z
  const cm = v => String(Math.round(v * 10) / 10).replace('.', ',') + '\u00a0cm', r1 = v => Math.round(v * 10) / 10;
  // Bausteine eines Schritts: l Linie, h Hilfslinie, b Zirkelbogen (Mitte, Radius, von, bis), p Punkt, w Winkel, t Beschriftung an einer Linie
  const l = (p, q) => ({ a: 'l', p, q }), h = (p, q) => ({ a: 'h', p, q }), b = (m, r, zu, d = 16) => ({ a: 'b', m, r, von: ri(m, zu) - d, bis: ri(m, zu) + d }), kr = (m, r) => ({ a: 'b', m, r, von: 0, bis: 360 }), p = (q, n, g = 90) => ({ a: 'p', p: q, n, g }), w = (m, von, bis, n) => ({ a: 'w', m, von, bis, n }), t = (x, y, n, s = 1) => ({ a: 't', p: x, q: y, n, s });
  const A = [0, 0], dreieckC = (bl, al) => pol(A, al, bl);
  const PLAN = {
    sss: ({ a, b: bb, c }) => { const B = [c, 0], al = winkel(bb, c, a), C = dreieckC(bb, al), ga = Math.round(winkel(a, bb, c)); return { l: ga, mess: 'den Winkel bei C', erg: ga + '°', s: [
      [`Zeichne mit dem Lineal die Seite c = ${cm(c)}. Die Enden heißen A und B.`, l(A, B), p(A, 'A', 225), p(B, 'B', 315), t(A, B, cm(c), -1)],
      [`Stelle den Zirkel auf b = ${cm(bb)} ein. Stich in A ein, und zeichne einen Bogen.`, b(A, bb, C)],
      [`Stelle den Zirkel auf a = ${cm(a)} ein. Stich in B ein, und zeichne einen Bogen.`, b(B, a, C)],
      ['Wo sich die Bögen schneiden, liegt C. Verbinde C mit A und B.', p(C, 'C'), l(A, C), l(B, C)],
      ['m', w(C, ri(C, A), ri(C, B), 'γ')]] }; },
    sws: ({ b: bb, c, al }) => { const B = [c, 0], C = dreieckC(bb, al), a = r1(dist(B, C)); return { l: a, mess: 'die Seite a', erg: cm(a), s: [
      [`Zeichne mit dem Lineal die Seite c = ${cm(c)}. Die Enden heißen A und B.`, l(A, B), p(A, 'A', 225), p(B, 'B', 315), t(A, B, cm(c), -1)],
      [`Lege das Geodreieck bei A an. Zeichne den Winkel α = ${al}°.`, h(A, pol(A, al, bb + 1.3)), w(A, 0, al, 'α')],
      [`Miss auf dieser Linie von A aus b = ${cm(bb)} ab. Dort liegt C.`, l(A, C), p(C, 'C'), t(A, C, cm(bb))],
      ['Verbinde B und C.', l(B, C)],
      ['m', t(C, B, 'a')]] }; },
    wsw: ({ c, al, be }) => { const B = [c, 0], bb = c * Math.sin(rad(be)) / Math.sin(rad(180 - al - be)), C = dreieckC(bb, al), e = r1(bb); return { l: e, mess: 'die Seite b', erg: cm(e), s: [
      [`Zeichne mit dem Lineal die Seite c = ${cm(c)}. Die Enden heißen A und B.`, l(A, B), p(A, 'A', 225), p(B, 'B', 315), t(A, B, cm(c), -1)],
      [`Lege das Geodreieck bei A an. Zeichne den Winkel α = ${al}°.`, h(A, pol(A, al, bb + 1.2)), w(A, 0, al, 'α')],
      [`Lege das Geodreieck bei B an. Zeichne den Winkel β = ${be}°.`, h(B, pol(B, 180 - be, dist(B, C) + 1.2)), w(B, 180 - be, 180, 'β')],
      ['Wo sich die Linien schneiden, liegt C. Ziehe die Seiten nach.', p(C, 'C', 0), l(A, C), l(B, C)],
      ['m', t(A, C, 'b')]] }; },
    halb: ({ al }) => { const P = pol(A, 0, 3), Q = pol(A, al, 3), R = pol(A, al / 2, 3 * Math.cos(rad(al / 2)) + Math.sqrt(9 - (3 * Math.sin(rad(al / 2))) ** 2)); return { l: al / 2, mess: 'einen der beiden kleinen Winkel', erg: al / 2 + '°', s: [
      [`Zeichne mit dem Geodreieck einen Winkel von ${al}°. Die Spitze heißt S.`, l(A, pol(A, 0, 5.4)), l(A, pol(A, al, 5.4)), p(A, 'S', 225)],
      ['Stich mit dem Zirkel in S ein. Zeichne einen Bogen durch beide Linien. So entstehen P und Q.', { a: 'b', m: A, r: 3, von: -12, bis: al + 12 }, p(P, 'P', 300), p(Q, 'Q', al + 60)],
      ['Stich in P ein, und zeichne einen Bogen. Stelle den Zirkel danach nicht mehr um.', b(P, 3, R, 18)],
      ['Stich mit derselben Öffnung in Q ein, und zeichne noch einen Bogen. So entsteht R.', b(Q, 3, R, 18), p(R, 'R', al / 2 - 60)],
      ['Zeichne eine Linie von S durch R. Das ist die Winkelhalbierende.', { ...l(A, pol(A, al / 2, dist(A, R) + 1)), f: OR }],
      ['m', w(A, 0, al / 2, '')]] }; },
    umkreis: ({ a, b: bb, c }) => { const B = [c, 0], al = winkel(bb, c, a), C = dreieckC(bb, al), R = a / 2 / Math.sin(rad(al)), M = [c / 2, Math.sqrt(R * R - c * c / 4)], z = Math.max(a, bb, c) * .68, ms = (X, Y, L) => { const m = mitte(X, Y), g = ri(X, Y) + 90, d = Math.sqrt(z * z - (dist(X, Y) / 2) ** 2), U = pol(m, g, d), V = pol(m, g + 180, d); return [b(X, z, U, 13), b(X, z, V, 13), b(Y, z, U, 13), b(Y, z, V, 13), h(pol(U, g, .5), pol(V, g + 180, .5))]; }, e = r1(R); return { l: e, mess: 'den Radius', erg: cm(e), s: [
      [`Konstruiere zuerst das Dreieck mit a = ${cm(a)}, b = ${cm(bb)} und c = ${cm(c)}.`, l(A, B), l(A, C), l(B, C), p(A, 'A', 200), p(B, 'B', 340), p(C, 'C')],
      ['Stich mit derselben Öffnung in A und in B ein. Verbinde die Schnittpunkte. Das ist die Mittelsenkrechte von c.', ...ms(A, B)],
      ['Mache dasselbe mit A und C. Das ist die Mittelsenkrechte von b.', ...ms(A, C)],
      ['Wo sich die Mittelsenkrechten schneiden, liegt der Mittelpunkt M.', p(M, 'M', 20)],
      ['Stich in M ein, und stelle den Zirkel bis A. Der Kreis geht durch alle drei Ecken.', kr(M, R)],
      ['m', { ...l(M, A), f: OR }, t(A, M, 'r', -1)]] }; },
    para: ({ a, d, al }) => { const B = [a, 0], D = pol(A, al, d), C = [D[0] + a, D[1]], e = r1(dist(A, C)); return { l: e, mess: 'die Strecke von A nach C', erg: cm(e), s: [
      [`Zeichne mit dem Lineal die Seite a = ${cm(a)}. Die Enden heißen A und B.`, l(A, B), p(A, 'A', 225), p(B, 'B', 315), t(A, B, cm(a), -1)],
      [`Lege das Geodreieck bei A an. Zeichne den Winkel α = ${al}°.`, h(A, pol(A, al, d + 1.2)), w(A, 0, al, 'α')],
      [`Miss auf dieser Linie von A aus d = ${cm(d)} ab. Dort liegt D.`, l(A, D), p(D, 'D', 120), t(A, D, cm(d))],
      [`Stelle den Zirkel auf ${cm(a)} ein. Stich in D ein, und zeichne einen Bogen.`, b(D, a, C, 11)],
      [`Stelle den Zirkel auf ${cm(d)} ein. Stich in B ein, und zeichne einen Bogen.`, b(B, d, C)],
      ['Wo sich die Bögen schneiden, liegt C. Verbinde C mit B und D.', p(C, 'C', 45), l(B, C), l(D, C)],
      ['m', { ...l(A, C), f: OR }]] }; },
    hoehe: ({ c, hc, al }) => { const B = [c, 0], bb = hc / Math.sin(rad(al)), C = dreieckC(bb, al), e = r1(bb), F = [c * .8, 0], G = [c * .8, hc]; return { l: e, mess: 'die Seite b', erg: cm(e), s: [
      [`Zeichne mit dem Lineal die Seite c = ${cm(c)}. Die Enden heißen A und B.`, l(A, B), p(A, 'A', 225), p(B, 'B', 315), t(A, B, cm(c), -1)],
      [`Zeichne mit dem Geodreieck eine Parallele zu c. Der Abstand ist die Höhe h = ${cm(hc)}.`, h(F, G), h([Math.min(0, C[0]) - .6, hc], [Math.max(c, C[0]) + .6, hc]), t(G, F, 'h')],
      [`Lege das Geodreieck bei A an. Zeichne den Winkel α = ${al}°.`, h(A, pol(A, al, bb + 1)), w(A, 0, al, 'α')],
      ['Wo diese Linie die Parallele schneidet, liegt C. Verbinde C mit A und B.', p(C, 'C'), l(A, C), l(B, C)],
      ['m', t(A, C, 'b')]] }; },
  };
  const plan = o => { const P = PLAN[o.art](o), n = P.s.length; P.s[n - 1][0] = `Miss ${P.mess}. Es sind etwa ${P.erg}.`; return P; };

  // ---------------- Zeichnen: Schritt j ist neu (orange, läuft), alles davor steht schon da
  const txt = (x, y, s, f = INK, g = 15, an = 'middle') => `<text x="${r1(x)}" y="${r1(y + g * .36)}" font-size="${g}" font-weight="700" text-anchor="${an}" fill="${f}">${s}</text>`;
  function bild(P, j) {
    const els = P.s.flatMap((z, i) => z.slice(1).map(e => ({ ...e, i }))), box = [1e9, 1e9, -1e9, -1e9], dazu = (q, m = 0) => { box[0] = Math.min(box[0], q[0] - m); box[1] = Math.min(box[1], q[1] - m); box[2] = Math.max(box[2], q[0] + m); box[3] = Math.max(box[3], q[1] + m); };
    els.forEach(e => { if (e.a === 'b') { for (let g = e.von; g <= e.bis; g += 4) dazu(pol(e.m, g, e.r), .1); } else if (e.a === 'p') dazu(e.p, .75); else if (e.p && e.a !== 't') { dazu(e.p, .1); dazu(e.q, .1); } else if (e.a === 't') dazu(mitte(e.p, e.q), .7); });
    const X = q => (q[0] - box[0]) * S, Y = q => (box[3] - q[1]) * S, W = (box[2] - box[0]) * S, H = (box[3] - box[1]) * S; let o = '', zeit = 0;
    const lauf = (neu, d) => { if (!neu) return ''; const s = ` class="kon-l" style="animation-delay:${zeit.toFixed(2)}s;animation-duration:${d}s"`; zeit += d; return s; }, da = neu => neu ? ` class="kon-p" style="animation-delay:${zeit.toFixed(2)}s"` : '';
    const ebene = { w: '', b: '', h: '', l: '', p: '', t: '' };
    els.filter(e => e.i <= j).forEach(e => { const neu = e.i === j, f = neu ? OR : e.f || (e.a === 'l' ? INK : GR);
      if (e.a === 'l' || e.a === 'h') ebene[e.a] += `<path pathLength="1" d="M${r1(X(e.p))} ${r1(Y(e.p))}L${r1(X(e.q))} ${r1(Y(e.q))}" stroke="${f}" stroke-width="${e.a === 'l' ? 3.4 : 2}"${lauf(neu, .7)}/>`;
      else if (e.a === 'b') { const R = e.r * S, d = Math.min(1.6, .6 + (e.bis - e.von) / 260), q0 = pol(e.m, e.von, e.r), z0 = zeit, ganz = e.bis - e.von >= 360, hm = pol(e.m, e.von + 180, e.r), q1 = pol(e.m, e.bis, e.r), gr = e.bis - e.von > 180 ? 1 : 0;
        ebene.b += `<path pathLength="1" d="M${r1(X(q0))} ${r1(Y(q0))}${ganz ? `A${r1(R)} ${r1(R)} 0 0 0 ${r1(X(hm))} ${r1(Y(hm))}A${r1(R)} ${r1(R)} 0 0 0 ${r1(X(q0))} ${r1(Y(q0))}` : `A${r1(R)} ${r1(R)} 0 ${gr} 0 ${r1(X(q1))} ${r1(Y(q1))}`}" stroke="${f}" stroke-width="2.2"${lauf(neu, d)}/>`;
        // der Zirkel: Spitze in der Mitte, Stift auf dem Bogen; verschwindet am Ende
        if (neu) { const m = [X(e.m), Y(e.m)], q = [X(q0), Y(q0)], k = Math.min(.55, 46 / R), sp = [(m[0] + q[0]) / 2 - (q[1] - m[1]) * -k, (m[1] + q[1]) / 2 + (q[0] - m[0]) * -k]; ebene.t += `<g class="kon-z" style="transform-origin:${r1(m[0])}px ${r1(m[1])}px;--w:${-(e.bis - e.von)}deg;animation-delay:${z0.toFixed(2)}s;animation-duration:${d}s"><path d="M${r1(m[0])} ${r1(m[1])}L${r1(sp[0])} ${r1(sp[1])}L${r1(q[0])} ${r1(q[1])}" stroke="${AK}" stroke-width="3.4"/><circle cx="${r1(sp[0])}" cy="${r1(sp[1])}" r="5.5" fill="${AK}" stroke="none"/></g>`; } }
      else if (e.a === 'p') { const x = X(e.p), y = Y(e.p), n = pol([0, 0], e.g, 17); ebene.p += `<g${da(neu)}><path d="M${r1(x - 5)} ${r1(y - 5)}l10 10M${r1(x - 5)} ${r1(y + 5)}l10 -10" stroke="${neu ? OR : INK}" stroke-width="2.6"/>${txt(x + n[0], y - n[1], e.n, neu ? OR : INK, 17)}</g>`; }
      else if (e.a === 'w') { const R = 30, v = e.von, d = ((e.bis - e.von) % 360 + 360) % 360, k = d > 180 ? 360 - d : d, v0 = d > 180 ? e.bis : v, q0 = [X(e.m) + R * Math.cos(rad(v0)), Y(e.m) - R * Math.sin(rad(v0))], q1 = [X(e.m) + R * Math.cos(rad(v0 + k)), Y(e.m) - R * Math.sin(rad(v0 + k))], n = pol([0, 0], v0 + k / 2, 19); ebene.w += `<g${da(neu)}><path d="M${r1(X(e.m))} ${r1(Y(e.m))}L${r1(q0[0])} ${r1(q0[1])}A${R} ${R} 0 0 0 ${r1(q1[0])} ${r1(q1[1])}Z" fill="${HE}" stroke="${neu ? OR : AK}" stroke-width="2"/>${e.n ? txt(X(e.m) + n[0], Y(e.m) - n[1], e.n, neu ? OR : INK, 14) : ''}</g>`; }
      else { const m = mitte(e.p, e.q), g = ri(e.p, e.q) + 90 * e.s, n = pol([0, 0], g, Math.abs(Math.cos(rad(g))) * 16 + 13); ebene.t += `<g${da(neu)}>${txt(X(m) + n[0], Y(m) - n[1], e.n, neu ? OR : INK, 15)}</g>`; } });
    o = `<g fill="none" stroke-linecap="round" stroke-linejoin="round">${ebene.w}${ebene.h}${ebene.b}${ebene.l}${ebene.p}${ebene.t}</g>`;
    return `<svg viewBox="-6 -6 ${r1(W + 12)} ${r1(H + 12)}" aria-hidden="true">${o}</svg>`;
  }

  // ---------------- Planfigur: immer dieselbe Form, nur die Angaben wechseln
  const skizze = o => { const T = (x, y, s, f = INK, g = 15, an) => txt(x, y, s, f, g, an), ecke = (x, y, s) => T(x, y, s, INK, 16), bogen = (x, y, v, k, s) => { const q0 = [x + 30 * Math.cos(rad(v)), y - 30 * Math.sin(rad(v))], q1 = [x + 30 * Math.cos(rad(v + k)), y - 30 * Math.sin(rad(v + k))]; return `<path d="M${x} ${y}L${r1(q0[0])} ${r1(q0[1])}A30 30 0 0 0 ${r1(q1[0])} ${r1(q1[1])}Z" fill="${HE}" stroke="${AK}" stroke-width="1.8"/>` + s; }, rahm = (w_, h_, x) => `<svg class="fig" viewBox="0 0 ${w_} ${h_}" aria-hidden="true"><g stroke-linejoin="round" stroke-linecap="round">${x}</g></svg>`, linie = (d, f = 'none') => `<path d="${d}" fill="${f}" stroke="${INK}" stroke-width="2.6"/>`;
    if (o.art === 'halb') return rahm(230, 130, bogen(40, 105, 0, 48, '') + linie('M40 105H210M40 105L150 -8'.replace('-8', '8')) + `<path d="M40 105L205 32" stroke="${OR}" stroke-width="2.4" stroke-dasharray="6 6" fill="none"/>` + T(92, 94, '?', OR, 16) + ecke(24, 112, 'S'));
    if (o.art === 'para') return rahm(320, 150, '<g transform="translate(30 0)">' + bogen(44, 118, 0, 65, '') + linie('M44 118H204L244 32H84Z') + `<path d="M44 118L244 32" stroke="${OR}" stroke-width="2.4" stroke-dasharray="6 6"/>` + T(172, 52, '?', OR, 17) + T(63, 109, 'α', INK, 13) + ecke(28, 126, 'A') + ecke(218, 126, 'B') + ecke(258, 26, 'C') + ecke(70, 26, 'D') + T(124, 137, 'a = ' + cm(o.a)) + T(50, 72, 'd = ' + cm(o.d), INK, 15, 'end').replace('x="50"', 'x="58"') + T(116, 105, `α = ${o.al}°`, INK, 14, 'start') + '</g>');
    const x = { sss: ['a = ' + cm(o.a), 'b = ' + cm(o.b), ''], sws: ['a = ?', 'b = ' + cm(o.b), `α = ${o.al}°`], wsw: ['', 'b = ?', `α = ${o.al}°`], umkreis: ['', '', ''], hoehe: ['h = ' + cm(o.hc), 'b = ?', `α = ${o.al}°`] }[o.art], r = o.art === 'umkreis';
    const A_ = [84, 122], B_ = [230, 122], C_ = [142, 26];
    return rahm(310, r ? 196 : 158, (r ? '<g transform="translate(-60 14)">' : '') + (r ? `<circle cx="157" cy="100.6" r="76" fill="none" stroke="${OR}" stroke-width="2.4" stroke-dasharray="6 6"/>` : '') + (x[2] ? bogen(...A_, 0, 58.9, T(102, 112, 'α', INK, 13)) : '') + (o.be ? `<path d="M230 122L200 122A30 30 0 0 1 ${r1(230 - 30 * Math.cos(rad(47.5)))} ${r1(122 - 30 * Math.sin(rad(47.5)))}Z" fill="${HE}" stroke="${AK}" stroke-width="1.8"/>` + T(211, 113, 'β', INK, 13) : '') + (o.art === 'sss' ? `<path d="M142 26L${r1(142 - 30 * Math.cos(rad(58.9)))} ${r1(26 + 30 * Math.sin(rad(58.9)))}A30 30 0 0 0 ${r1(142 + 30 * Math.cos(rad(47.5)))} ${r1(26 + 30 * Math.sin(rad(47.5)))}Z" fill="#FFE2CC" stroke="${OR}" stroke-width="1.8"/>` + T(143, 46, 'γ', OR, 14) : '') + (o.hc ? `<path d="M142 122V26" stroke="${GR}" stroke-width="2.2" stroke-dasharray="5 5"/>` + T(148, 88, 'h', INK, 14, 'start') : '') + linie(`M${A_}L${B_}L${C_}Z`) + (r ? `<path d="M157 100.6L229 76.5" stroke="${OR}" stroke-width="2.8"/><circle cx="157" cy="100.6" r="3.5" fill="${OR}"/>` + T(216, 92, 'r', OR, 15) : '') + ecke(r ? 70 : 68, 130, 'A') + ecke(r ? 245 : 246, 130, 'B') + ecke(r ? 138 : 142, 12, 'C') + (r ? [['a', o.a], ['b', o.b], ['c', o.c]].map(([n, v], i) => T(282, 76 + i * 25, `${n} = ${cm(v)}`, INK, 15, 'start') + T([172, 127, 157][i], [76, 76, 111][i], n, INK, 14)).join('') : T(157, 142, 'c = ' + cm(o.c))) + (x[1] ? T(r ? 106 : 104, 66, x[1], x[1].endsWith('?') ? OR : INK, 15, 'end') : '') + (x[0] ? T(r ? 192 : 194, 66, x[0], x[0].endsWith('?') ? OR : INK, 15, 'start') : '') + (x[2] ? T(x[1] ? 62 : 90, x[1] ? 104 : 64, x[2], INK, 15, 'end') : '') + (o.be ? T(202, 64, `β = ${o.be}°`, INK, 15, 'start') : '') + (r ? '</g>' : '')); };

  // ---------------- Ansicht: je Tipp ein Schritt; hilfe = beim Zeichnen geöffnet, dann fehlt der Messwert
  function zeigen(a, fertig, hilfe) {
    const P = plan(a.bau), n = P.s.length - (hilfe ? 1 : 0), d = document.createElement('dialog'), esc = s => s.replace(/</g, '&lt;'); let j = -1;
    d.className = 'blick kon'; d.innerHTML = `<div class="stack einstieg"><h1>Schritt für Schritt</h1><div class="kon-b"></div><p class="kon-t" role="status"></p><div class="erg-u zwei"><button class="zweit" data-a="neu">Von vorn</button><button class="los" data-a="vor"></button></div></div>`; document.body.append(d);
    const vor = d.querySelector('[data-a=vor]'), neu = d.querySelector('[data-a=neu]');
    const geh = k => { j = k; d.querySelector('.kon-b').innerHTML = bild(P, j); d.querySelector('.kon-t').innerHTML = `<b>${j + 1}</b><span>${esc(P.s[j][0])}</span>`; vor.textContent = j < n - 1 ? 'Nächster Schritt' : 'Weiter üben'; neu.disabled = !j; };
    vor.onclick = () => j < n - 1 ? geh(j + 1) : d.close(); neu.onclick = () => geh(0); const vorher = document.activeElement; if (vorher && vorher.blur) vorher.blur();   // sonst öffnet die Eingabetaste danach die Glühbirne noch einmal
    d.addEventListener('keydown', e => e.stopPropagation()); d.addEventListener('close', () => { d.remove(); if (document.activeElement && document.activeElement.blur) document.activeElement.blur(); if (fertig) fertig(); });
    geh(0); d.showModal(); d.scrollTop = 0;
  }
  global.BT_KONSTRUKTION = { plan, skizze, zeigen, bild };
})(typeof window !== 'undefined' ? window : globalThis);
