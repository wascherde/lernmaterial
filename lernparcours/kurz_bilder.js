// Gezeichnete Erklärungen für die Seite „Einstieg“ (index.html, einstiegHtml): wenige Schritte, jeder mit einem Bild und höchstens zwei kurzen Sätzen.
// Alles ist aus Zahlen und Wörtern berechnet und genau konstruiert, keine Bilddateien. Gibt es hier einen Eintrag, ersetzt er Text und Beispiel aus kurz.js. Schlüssel wie dort: Thema:Nummer des Unterthemas.
// Eintrag: { kopf: ein Satz, breit: true bei breiten Bildern (Zahlenstrahl), s: [[Bild, Text], …] }. Farben kommen vom Fach (--ak, --ak-mark)
(() => {
  const AK = 'var(--ak)', MARK = 'var(--ak-mark)', T = 'var(--ink)', G = '#6E6E73';
  const svg = (w, h, in_) => `<svg viewBox="0 0 ${w} ${h}" aria-hidden="true" font-family="Inter, sans-serif">${in_}</svg>`;
  const t = (x, y, s, g = 26, f = T, d = 600, a = 'middle') => `<text x="${x}" y="${y}" font-size="${g}" font-weight="${d}" text-anchor="${a}" style="fill:${f}">${s}</text>`;
  const r = (x, y, w, h, f, rx = 8) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" style="fill:${f}"/>`;
  const l = (x1, y1, x2, y2, f = T, b = 2.5) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" style="stroke:${f}" stroke-width="${b}" stroke-linecap="round"/>`;

  // ---------------- Schriftlich addieren und subtrahieren: je Spalte ein Bild. bis: so viele Spalten sind fertig, die letzte davon ist hervorgehoben
  const STELLE = ['Einer', 'Zehner', 'Hunderter', 'Tausender'];
  function saeulen(zs, op) {
    const erg = op === '+' ? zs.reduce((a, b) => a + b) : zs.slice(1).reduce((a, b) => a - b, zs[0]), n = Math.max(...zs, erg).toString().length, z = (v, i) => Math.floor(v / 10 ** i) % 10, W = 34, L = 30;
    const spalten = []; let u = 0;
    for (let i = 0; i < n; i++) { const d = zs.map(v => z(v, i)), da = zs.map(v => v >= 10 ** i), alt = u; let text;
      if (op === '+') { const xs = [...(alt ? [alt] : []), ...d.filter((_, k) => da[k]).reverse()], s = xs.reduce((a, b) => a + b, 0); u = Math.floor(s / 10); text = `${xs.length > 1 ? `${xs.join(' + ')}${xs.length > 3 ? ' <wbr>' : ' '}= ${s}` : s}. Schreibe ${s % 10}${u ? `, übertrage\u00a0${u}` : ''}.`; }
      else { const xs = [...d.slice(1).filter((_, k) => da[k + 1]).reverse(), ...(alt ? [alt] : [])], s = xs.reduce((a, b) => a + b, 0), ziel = d[0] >= s ? d[0] : d[0] + 10 * Math.ceil((s - d[0]) / 10); u = (ziel - d[0]) / 10; text = `${xs.length > 1 ? `${xs.join(' + ')} = ${s}. ` : ''}Von ${s} bis ${ziel} fehlen ${ziel - s}. Schreibe ${ziel - s}${u ? `, übertrage\u00a0${u}` : ''}.`; }
      spalten.push({ text, e: z(erg, i), u }); }
    const bild = bis => { const X = i => L + (n - i - .5) * W, H = 26 + zs.length * 32, el = []; if (bis) el.push(r(X(bis - 1) - W / 2 + 1, 2, W - 2, H + 66, MARK));
      for (let i = 0; i < n; i++) el.push(t(X(i), 18, STELLE[i][0], 14, bis === i + 1 ? T : G, 700));
      zs.forEach((v, k) => { String(v).split('').reverse().forEach((c, i) => el.push(t(X(i), 47 + k * 32, c))); if (k) el.push(t(13, 47 + k * 32, op === '-' ? '−' : '+')); });
      spalten.slice(0, bis).forEach((s, i) => { if (s.u && i + 1 < n) el.push(t(X(i + 1), H + 18, s.u, 17, AK, 700)); });
      el.push(l(4, H + 27, L + n * W, H + 27)); spalten.slice(0, bis).forEach((s, i) => el.push(t(X(i), H + 57, s.e, 26, i === bis - 1 ? AK : T, 700))); return svg(L + n * W + 4, H + 70, el.join('')); };
    return [[bild(0), 'Schreibe die Zahlen untereinander. Einer stehen unter Einern.'], ...spalten.map((s, i) => [bild(i + 1), `<b>${STELLE[i]}:</b> ${s.text}`])]; }

  // ---------------- Brüche: Kreis mit n Stücken, davon z gefärbt, daneben der Bruch
  const kreis = (n, z, oben, unten) => { const R = 52, p = k => { const a = (k / n * 2 - .5) * Math.PI; return [60 + R * Math.cos(a), 60 + R * Math.sin(a)]; }, zahl = (y, s, an) => (an ? r(141, y - 27, 38, 36, MARK) : '') + (s === '' ? `<rect x="146" y="${y - 23}" width="28" height="28" rx="6" fill="none" style="stroke:${G}" stroke-width="1.5" stroke-dasharray="3 3"/>` : t(160, y, s, 27, an ? AK : T, 700));
    return svg(190, 120, `<circle cx="60" cy="60" r="${R}" fill="#fff"/>${Array.from({ length: n }, (_, k) => { const [a, b] = p(k), [c, d] = p(k + 1); return `<path d="M60 60L${a.toFixed(1)} ${b.toFixed(1)}A${R} ${R} 0 0 1 ${c.toFixed(1)} ${d.toFixed(1)}Z" style="fill:${k < z ? AK : '#fff'};stroke:${T}" stroke-width="2.2" stroke-linejoin="round"/>`; }).join('')}${zahl(48, oben[0], oben[1])}${l(144, 60, 176, 60)}${zahl(92, unten[0], unten[1])}`); };

  // ---------------- Zahlenstrahl von a bis b mit n Schritten. boegen: Schritte zählen, pfeil: gesuchte Stelle, wert: Zahl am Pfeil
  const strahl = (a, b, n, { enden, boegen = 0, pfeil, wert }) => { const X = i => 30 + i * 300 / n, el = []; if (enden) el.push(r(6, 72, 48, 26, MARK), r(306, 72, 48, 26, MARK));
    el.push(l(14, 54, 346, 54)); for (let i = 0; i <= n; i++) el.push(l(X(i), i % n ? 47 : 42, X(i), i % n ? 61 : 66, T, i % n ? 2 : 2.8)); el.push(t(30, 91, a, 18), t(330, 91, b, 18));
    for (let i = 0; i < boegen; i++) el.push(`<path d="M${X(i)} 42Q${X(i + .5)} 18 ${X(i + 1)} 42" fill="none" style="stroke:${AK}" stroke-width="2.4"/>`, t(X(i + .5), 20, i + 1, 13, AK, 700));
    if (pfeil != null) el.push(`<path d="M${X(pfeil)} 40l-7-11h14Z" style="fill:${AK}"/>`, l(X(pfeil), 29, X(pfeil), 22, AK, 3.4), t(X(pfeil), 15, wert == null ? '?' : wert, 17, AK, 700)); return svg(360, 102, el.join('')); };

  // ---------------- Wörter: [..] ist hervorgehoben, • unter kurzem, – unter langem Vokal (Stelle im Wort)
  const wort = (w, vokal, lang, g = 34) => { const Z = [...w.replace(/[[\]]/g, '')], B = { i: 9, l: 9, m: 31, H: 26, J: 20, K: 24, M: 32, t: 13, s: 18, k: 19, j: 9 }, b = c => (B[c] || 21) * g / 34, x0 = []; let x = 10; Z.forEach(c => { x0.push(x); x += b(c); }); const an = []; let k = 0, offen = false; for (const c of w) { if (c === '[') offen = true; else if (c === ']') offen = false; else { if (offen) an.push(k); k++; } }
    const m = an.length ? r(x0[an[0]] - 3, 8, x0[an[an.length - 1]] + b(Z[an[an.length - 1]]) - x0[an[0]] + 6, 42, MARK) : '', v = vokal == null ? '' : lang ? l(x0[vokal] + 1, 61, x0[vokal] + b(Z[vokal]) - 1, 61, AK, 5) : `<circle cx="${x0[vokal] + b(Z[vokal]) / 2}" cy="61" r="4.5" style="fill:${AK}"/>`;
    return { w: x + 10, el: m + Z.map((c, i) => t(x0[i] + b(c) / 2, 40, c, g, an.includes(i) ? AK : T, 700)).join('') + v }; };
  const woerter = (...ws) => { const W = Math.max(...ws.map(w => w.w)); return svg(W, 74 * ws.length, ws.map((w, i) => `<g transform="translate(${(W - w.w) / 2} ${i * 74})">${w.el}</g>`).join('')); };

  // ---------------- Personen: eine Figur je Person, darunter die Wörter
  const figur = (x, an, kl = 1) => `<g transform="translate(${x} ${34 - 30 * (kl - 1)}) scale(${kl})" style="fill:${an ? AK : '#C7C7CC'}"><circle cy="-14" r="11"/><path d="M-18 24a18 20 0 0 1 36 0v4a4 4 0 0 1-4 4h-28a4 4 0 0 1-4-4z"/></g>`;
  const person = (an, wer, form) => svg(200, 130, [40, 100, 160].map((x, i) => figur(x, an.includes(i))).join('') + t(100, 92, wer, 19, G, 600) + t(100, 122, form, 28, AK, 800));

  window.BT_KURZBILD = {
    'sa:0': { kopf: 'Rechne von rechts nach links, Spalte für Spalte.', s: saeulen([347, 285], '+') },
    'sa:1': { kopf: 'Bei drei Zahlen kann der Übertrag auch 2 sein.', s: saeulen([158, 67, 249], '+') },
    'sa:2': { kopf: 'Ergänze von unten nach oben. Beginne rechts.', s: saeulen([523, 268], '-') },
    'sa:3': { kopf: 'Steht oben eine 0, ergänzt du bis 10.', s: saeulen([400, 156], '-') },
    'sw:2': { kopf: 'Finde zuerst heraus, wie groß ein Schritt ist.', breit: true, s: [[strahl(300, 400, 10, { enden: true, pfeil: 7 }), 'Suche zwei Zahlen: 300 und 400. Dazwischen liegen 100.'], [strahl(300, 400, 10, { boegen: 10 }), 'Zähle die Schritte: Es sind 10. Rechne 100 : 10 = 10. Jeder Schritt ist 10.'], [strahl(300, 400, 10, { pfeil: 7, wert: 370 }), 'Der Pfeil steht beim siebten Schritt: 300 + 70 = 370.']] },
    'br:0': { kopf: 'Ein Bruch sagt, wie viel von einem Ganzen gemeint ist.', s: [[kreis(8, 0, [''], [8, true]), '<b>Nenner:</b> Die Pizza hat 8 gleiche Stücke. Die 8 steht unten.'], [kreis(8, 3, [3, true], [8]), '<b>Zähler:</b> Du isst 3 Stücke. Die 3 steht oben.']] },
    'rs:0': { kopf: 'Sprich das Wort laut. Klingt der Vokal kurz oder lang?', s: [[woerter(wort('Hi[mm]el', 1)), '<b>Kurz:</b> Der Konsonant danach wird verdoppelt.'], [woerter(wort('Ho[s]e', 1, true)), '<b>Lang:</b> Es bleibt bei einem Konsonanten.'], [woerter(wort('Ja[ck]e', 1), wort('Ka[tz]e', 1)), 'Statt kk schreibst du ck. Statt zz schreibst du tz.']] },
    'ep:0': { kopf: 'Zu jeder Person gehört eine Form von „sein“.', s: [[person([0], 'I', 'am'), 'I <b>am</b> at home.'], [person([1], 'he, she, it', 'is'), 'She <b>is</b> at home. Nein: She <b>isn’t</b> at home.'], [person([0, 1, 2], 'you, we, they', 'are'), 'They <b>are</b> at home. Frage: <b>Are</b> they at home?']] },
  };
})();
