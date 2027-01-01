/* Gemeinsame Aufgabenformate zum Antippen und Ziehen für das Basistraining (index.html) und die Übungen aus den Lernpaketen (mtrain.js). Seit 29.12.2026.
   Formate.zeigen(a, w, fertig): zeichnet die Aufgabe a in das Element w und ruft fertig(antwort) auf, sobald alles gesetzt ist.
   a.paare = { art: …, … }, a.l = richtige Antwort als Text. Danach hängen an w: paareFarbe() richtig/falsch einfärben, paareLoesung() Lösung zeigen,
   paareLeer() noch einmal von vorn. w.dataset.fest = 1 sperrt die Eingabe.
   w.dataset.pruefen = 1 (Basistraining): Antippen wählt nur aus und lässt sich zurücknehmen, geprüft wird erst mit dem Häkchen. w.stand() ist die Antwort, wie sie gerade dasteht, oder null, solange etwas fehlt.
   Was beim ersten Versuch richtig war, bleibt grün stehen (fix). Aussehen: training.css (.fo…).
     fehler   { zeilen | woerter: [...], richtig: 'Text statt der falschen Stelle' }   l = Nummer der falschen Stelle
     stelle   { strahl: {lo, hi, st, lab, bruch} } l = Nummer des Strichs · { netz: {x0, x1, y0, y1, kurven: [x => y]} } l = "x y"
     einordnen { strahl: wie bei stelle, karten: [...] }                   l = je Karte die Nummer des Strichs, "3 9 1"
     buchstaben { wort, vor: 'er ' }                                        l = das Wort, aus Buchstabenkärtchen gelegt
     setzen   { teile: [...], zeichen: ',' | '-', wort: true }              l = Nummern der Stellen (nach Teil i), "1 3"
     seite    { p: [[x, y], …], r: Ecke mit rechtem Winkel, e: Texte }       l = Nummer der Seite (von Ecke i zu i + 1)
     bild     { fig: Name in FIG oder {vb, svg, ziele}, karten: [...] }   l = je Ziel die Nummer der Karte, "2 0 1"
     bilder   { bilder: [HTML, …], karten: [...] }                          l wie bei bild
     gross    { worte: ['Der', 'hund', …] }                                 l = Nummern der Wörter, die großgeschrieben werden
     satztipp { saetze: [...] }                                             l = Nummer des Satzes
     kaesten  { kaesten: ['positiv', 'negativ'], karten: [...] }            l = je Karte die Nummer des Kastens, "0 1 1 0"
     luecke   { text: 'Der Hund {0} laut.', karten: [...] }                 l = je Lücke die Nummer der Karte */
(function () {
  const esc = t => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'), M = '\u2212', kom = v => { const t = String(Math.round(v * 1e6) / 1e6).replace('.', ',').replace('-', M); return Math.abs(v) >= 10000 ? t.replace(/\B(?=(\d{3})+$)/g, '\u2009') : t; };
  let txt = t => esc(t);   // Text mit Brüchen und Hochzahlen: setzt die Seite über Formate.text
  const AK = 'var(--ak)', HELL = 'var(--ak-hell)', TINTE = '#1a1a1a', OR = '#E8690B';
  const strich = (a, b, c, d, f = TINTE, s = 2.4, x = '') => `<line x1="${a}" y1="${b}" x2="${c}" y2="${d}" stroke="${f}" stroke-width="${s}" stroke-linecap="round" ${x}/>`;
  const punkt = (x, y, r = 4, f = TINTE) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"/>`;
  const zeig = (a, b, c, d) => strich(a, b, c, d, '#8E8E93', 1.4) + punkt(c, d, 2.6, '#8E8E93');   // dünne Linie vom Schild zur Stelle

  // ------------------------------------------------------------ Bilder zum Beschriften: Schilder sind 104 × 32, ziele = Mitte des Schilds
  const FIG = {
    kreis: { vb: [360, 230], ziele: [[30, 40], [330, 40], [330, 196], [30, 196]], namen: ['Radius', 'Mittelpunkt', 'Durchmesser', 'Kreislinie'],
      svg: `<circle cx="180" cy="115" r="82" fill="${HELL}" stroke="${TINTE}" stroke-width="2.4"/>${strich(98, 115, 262, 115, OR, 3)}${strich(180, 115, 122, 57, AK, 3)}${punkt(180, 115)}${zeig(84, 56, 146, 82)}${zeig(276, 56, 183, 111)}${zeig(276, 180, 232, 117)}${zeig(84, 180, 116, 166)}` },
    rechtwinklig: { vb: [360, 230], ziele: [[72, 86], [330, 112], [172, 212]], namen: ['Hypotenuse', 'Gegenkathete', 'Ankathete'],
      svg: `<path d="M70 184 H254 V54 Z" fill="${HELL}" stroke="${TINTE}" stroke-width="2.6" stroke-linejoin="round"/><path d="M236 184 v-18 h18" fill="none" stroke="${TINTE}" stroke-width="1.8"/>${punkt(246, 175, 2)}<path d="M108 184 A38 38 0 0 0 101 162" fill="none" stroke="${OR}" stroke-width="2.6"/><text x="86" y="180" font-size="15" font-weight="700" fill="${OR}">α</text>` },
    zylinder: { vb: [360, 240], ziele: [[30, 60], [30, 150], [330, 128], [330, 34]], namen: ['Grundfläche', 'Mantel', 'Höhe', 'Radius'],
      svg: `<path d="M116 60 V186 A66 20 0 0 0 248 186 V60" fill="${HELL}" stroke="${TINTE}" stroke-width="2.4"/><ellipse cx="182" cy="60" rx="66" ry="20" fill="#fff" stroke="${TINTE}" stroke-width="2.4"/><path d="M116 186 A66 20 0 0 1 248 186" fill="none" stroke="${TINTE}" stroke-width="1.6" stroke-dasharray="5 5"/>${strich(182, 60, 246, 56, OR, 3)}${punkt(182, 60, 3)}${strich(182, 62, 182, 186, AK, 2.4, 'stroke-dasharray="6 5"')}${zeig(84, 60, 148, 60)}${zeig(84, 150, 140, 150)}${zeig(276, 128, 184, 128)}${zeig(276, 50, 226, 56)}` },
    quader: { vb: [360, 230], ziele: [[30, 36], [330, 36], [30, 200]], namen: ['Ecke', 'Kante', 'Fläche'],
      svg: `<path d="M100 88 H226 V188 H100 Z M100 88 L144 52 H270 L226 88 Z M226 88 L270 52 V152 L226 188 Z" fill="${HELL}" stroke="${TINTE}" stroke-width="2.4" stroke-linejoin="round"/>${strich(226, 88, 270, 52, OR, 4)}${punkt(144, 52, 5, OR)}${zeig(84, 40, 139, 50)}${zeig(276, 52, 250, 68)}${zeig(84, 184, 146, 144)}` },
    dreieckhoehe: { vb: [360, 230], ziele: [[30, 60], [180, 212], [330, 96]], namen: ['Spitze', 'Grundseite', 'Höhe'],
      svg: `<path d="M70 184 H290 L196 40 Z" fill="${HELL}" stroke="${TINTE}" stroke-width="2.6" stroke-linejoin="round"/>${strich(196, 40, 196, 184, OR, 2.8, 'stroke-dasharray="6 5"')}<path d="M196 170 h14 v14" fill="none" stroke="${TINTE}" stroke-width="1.6"/>${strich(70, 184, 290, 184, AK, 4)}${punkt(196, 40, 4.5)}${zeig(84, 56, 190, 41)}${zeig(276, 100, 199, 112)}` },
    achsen: { vb: [360, 240], ziele: [[30, 40], [330, 160], [30, 206]], namen: ['y-Achse', 'x-Achse', 'Ursprung'],
      svg: `${[1, 2, 3, 4, 5].map(i => strich(130 + i * 26, 30, 130 + i * 26, 190, '#E3E3E8', 1.4) + strich(130, 190 - i * 26, 276, 190 - i * 26, '#E3E3E8', 1.4)).join('')}${strich(130, 200, 130, 26)}${strich(120, 190, 284, 190)}<path d="M130 18 l-6 12 h12z M292 190 l-12 -6 v12z" fill="${TINTE}"/>${punkt(130, 190, 4.5, OR)}${zeig(84, 44, 129, 60)}${zeig(290, 176, 262, 189)}${zeig(84, 192, 126, 190)}` },
    bruch: { vb: [360, 200], ziele: [[330, 52], [30, 100], [330, 148]], namen: ['Zähler', 'Bruchstrich', 'Nenner'],
      svg: `<text x="180" y="84" font-size="62" font-weight="700" text-anchor="middle" fill="${TINTE}">3</text>${strich(150, 100, 210, 100, OR, 5)}<text x="180" y="164" font-size="62" font-weight="700" text-anchor="middle" fill="${TINTE}">4</text>${zeig(276, 52, 204, 62)}${zeig(84, 100, 146, 100)}${zeig(276, 148, 204, 142)}` },
    gerade: { vb: [360, 240], ziele: [[30, 112], [330, 196], [330, 50]], namen: ['Achsenabschnitt', 'Nullstelle', 'Steigung'],
      svg: `${[0, 1, 2, 3, 4, 5, 6].map(i => strich(96 + i * 26, 24, 96 + i * 26, 216, '#E3E3E8', 1.4)).join('')}${[0, 1, 2, 3, 4, 5, 6].map(i => strich(96, 34 + i * 26, 256, 34 + i * 26, '#E3E3E8', 1.4)).join('')}${strich(148, 224, 148, 18)}${strich(90, 164, 266, 164)}<path d="M148 10 l-6 12 h12z M274 164 l-12 -6 v12z" fill="${TINTE}"/>${strich(96, 190, 250, 36, AK, 3)}${strich(174, 112, 200, 112, OR, 3)}${strich(200, 112, 200, 86, OR, 3)}${punkt(148, 138, 5, OR)}${punkt(122, 164, 5, OR)}${zeig(84, 116, 144, 136)}${zeig(276, 196, 127, 167)}${zeig(276, 54, 203, 98)}` },
    parabel: { vb: [360, 240], ziele: [[30, 206], [330, 196], [330, 40]], namen: ['Scheitelpunkt', 'Nullstelle', 'Symmetrieachse'],
      svg: `${[0, 1, 2, 3, 4, 5, 6].map(i => strich(102 + i * 26, 24, 102 + i * 26, 216, '#E3E3E8', 1.4)).join('')}${[0, 1, 2, 3, 4, 5, 6].map(i => strich(96, 34 + i * 26, 264, 34 + i * 26, '#E3E3E8', 1.4)).join('')}${strich(128, 224, 128, 18)}${strich(90, 138, 268, 138)}<path d="M128 10 l-6 12 h12z M276 138 l-12 -6 v12z" fill="${TINTE}"/>${strich(180, 28, 180, 218, OR, 2.4, 'stroke-dasharray="6 5"')}<path d="M121 60 Q180 320 239 60" fill="none" stroke="${AK}" stroke-width="3"/>${punkt(180, 190, 5, OR)}${punkt(144, 138, 5, OR)}${punkt(216, 138, 5, OR)}${zeig(84, 204, 175, 191)}${zeig(276, 180, 219, 141)}${zeig(276, 44, 183, 56)}` },
  };

  // Ziehen mit Finger oder Maus; ohne Bewegung zählt es als Antippen. los(ziel) bekommt das Element unter dem Finger
  // ueber(x, y) wird beim Ziehen laufend aufgerufen, los bekommt zusätzlich die Stelle des Fingers
  function ziehbar(el, frei, tipp, los, ueber) {
    let st = null, geist = null;
    el.onpointerdown = e => { if (e.button || !frei()) return; st = { x: e.clientX, y: e.clientY, zug: false }; try { el.setPointerCapture(e.pointerId); } catch (x) {} };
    el.onpointermove = e => { if (!st) return; if (!st.zug && Math.hypot(e.clientX - st.x, e.clientY - st.y) > 9) { st.zug = true; const r = el.getBoundingClientRect(); geist = el.cloneNode(true); geist.classList.add('fo-geist'); Object.assign(geist.style, { width: r.width + 'px', height: r.height + 'px' }); st.ox = e.clientX - r.left; st.oy = e.clientY - r.top; document.body.appendChild(geist); el.classList.add('fo-weg'); }
      if (st.zug) { geist.style.left = e.clientX - st.ox + 'px'; geist.style.top = e.clientY - st.oy + 'px'; if (ueber) ueber(e.clientX, e.clientY); e.preventDefault(); } };
    const ende = (e, ab) => { if (!st) return; const zug = st.zug; st = null; if (geist) { geist.remove(); geist = null; } el.classList.remove('fo-weg'); if (!zug) { if (!ab) tipp(); return; } los(ab ? null : document.elementFromPoint(e.clientX, e.clientY), e.clientX, e.clientY); };
    el.onpointerup = e => ende(e, false); el.onpointercancel = e => ende(e, true);
    el.onclick = e => { if (e.detail === 0 && frei()) tipp(); };   // Tastatur
  }

  // ------------------------------------------------------------ Karten auf Plätze legen (bild, bilder, luecke)
  // platz(i, text, klasse): zeichnet Platz i neu; plaetze(): alle Elemente mit data-p
  function karten(a, w, fertig, n, zeichne) {
    const K = a.paare.karten; let sitz = Array(n).fill(null), sel = null, urteil = false, fix = []; const soll = a.l.split(' ').map(Number);
    const frei = () => !w.dataset.fest, passt = i => fix.includes(i); w.stand = () => sitz.includes(null) ? null : sitz.join(' ');
    const neu = () => { const naechster = sitz.indexOf(null);
      zeichne(i => sitz[i] === null ? null : K[sitz[i]], i => (passt(i) ? ' gut' : urteil && sitz[i] !== null ? (sitz[i] === soll[i] ? ' gut' : ' schlecht') : sitz[i] !== null ? ' voll' : sel !== null || i === naechster ? ' dran' : ''));
      w.querySelector('.fo-vorrat').innerHTML = K.map((t, k) => `<button class="fo-karte${sitz.includes(k) ? ' fo-fort' : ''}${sel === k ? ' sel' : ''}" data-k="${k}"${sitz.includes(k) ? ' tabindex="-1" aria-hidden="true"' : ''}>${txt(t)}</button>`).join('');
      w.querySelectorAll('.fo-karte').forEach(b => { const k = +b.dataset.k; ziehbar(b, () => frei() && !sitz.includes(k), () => { if (n === 1 || sel === k) return setze(naechster, k); sel = k; neu(); }, z => { const p = z && z.closest && z.closest('[data-p]'); if (p) setze(+p.dataset.p, k); }); });
      w.querySelectorAll('[data-p]').forEach(p => { const i = +p.dataset.p; p.onclick = () => { if (!frei()) return; if (passt(i)) return; if (sel !== null) return setze(i, sel); if (sitz[i] !== null) { sitz[i] = null; neu(); } }; }); };
    const setze = (i, k) => { if (i < 0 || passt(i)) return; const alt = sitz.indexOf(k); if (alt >= 0) sitz[alt] = null; sitz[i] = k; sel = null; neu(); if (!sitz.includes(null)) fertig(sitz.join(' ')); };
    w.paareFarbe = () => { urteil = true; neu(); }; w.paareLoesung = () => { sitz = [...soll]; urteil = true; neu(); };
    w.paareLeer = () => { sitz = sitz.map((k, i) => k === soll[i] ? k : null); if (w.dataset.pruefen) fix = sitz.map((k, i) => k === null ? -1 : i).filter(i => i >= 0); urteil = false; sel = null; neu(); };   // Richtiges bleibt liegen
    neu();
  }

  // Zahlenstrahl: Striche als SVG, n Schritte, x(i) = Lage von Strich i im Bild (360 breit)
  const strahlBild = s => { const n = Math.round((s.hi - s.lo) / s.st), x = i => 24 + i * 304 / n; let o = strich(10, 44, 344, 44) + `<path d="M354 44 l-12 -6 v12z" fill="${TINTE}"/>`;
    for (let i = 0; i <= n; i++) { const gr = s.lab.includes(i); o += strich(x(i), gr ? 34 : 38, x(i), gr ? 54 : 50, TINTE, gr ? 2.4 : 1.6) + (gr ? `<text x="${x(i)}" y="76" font-size="15" font-weight="600" text-anchor="middle" fill="${TINTE}">${kom(s.lo + i * s.st)}</text>` : ''); }
    return { n, x, o }; };

  const ART = {
    fehler(a, w, fertig) { const p = a.paare, X = p.zeilen || p.woerter; let wahl = null, urteil = 0, aus = null; w.stand = () => wahl === null ? null : String(wahl);
      const neu = () => { w.innerHTML = `<div class="${p.zeilen ? 'fo-zeilen' : 'fo-satz'}">${X.map((t, i) => { const r = String(i) === a.l, k = urteil ? r && (urteil === 2 || wahl === i) ? ' gut' : wahl === i && !r ? ' schlecht' : '' : wahl === i ? ' an' : ''; return `<button class="${p.zeilen ? 'fo-zeile' : 'fo-wort'}${k || ''}" data-i="${i}"${aus === i ? ' aria-disabled="true"' : ''}>${/gut/.test(k) && p.richtig ? `<s>${txt(t)}</s> <b>${txt(p.richtig)}</b>` : txt(t)}</button>`; }).join(p.zeilen ? '' : ' ')}</div>`;
        w.querySelectorAll('button').forEach(b => b.onclick = () => { const i = +b.dataset.i; if (w.dataset.fest || aus === i) return; if (!w.dataset.pruefen) { wahl = i; return fertig(String(wahl)); } wahl = wahl === i ? null : i; neu(); fertig(w.stand()); }); };
      w.paareFarbe = () => { urteil = 1; neu(); }; w.paareLoesung = () => { urteil = 2; neu(); }; w.paareLeer = () => { urteil = 0; if (w.dataset.pruefen) aus = wahl; wahl = null; neu(); }; neu(); },

    stelle(a, w, fertig) { const p = a.paare, s = p.strahl, g = p.netz; let wahl = null, urteil = 0; w.stand = () => wahl; const farbe = t => urteil ? (t === a.l ? 'var(--ok)' : 'var(--no)') : AK;
      const neu = () => { let o = '', vb;
        const marke = (x, y, t) => punkt(x, y, 7.5, farbe(t)) + (urteil ? '' : `<circle cx="${x}" cy="${y}" r="12" fill="none" stroke="${AK}" stroke-width="2" opacity=".4"/>`);
        if (s) { const { n, x: X, o: grund } = strahlBild(s); vb = '0 0 360 96'; o = grund;
          const m = t => t === null ? '' : marke(X(+t), 44, String(t)); o += (urteil === 2 && wahl !== a.l ? '' : m(wahl)) + (urteil === 2 ? m(a.l) : '');
          w.innerHTML = `<svg class="fo-flaeche" viewBox="${vb}">${o}<rect width="360" height="96" fill="transparent"/></svg>`;
          w.firstChild.onclick = e => { if (w.dataset.fest) return; const r = w.firstChild.getScreenCTM(), x = (e.clientX - r.e) / r.a, i = Math.max(0, Math.min(n, Math.round((x - 24) * n / 304))); wahl = String(i); neu(); fertig(wahl); };
        } else { const nx = g.x1 - g.x0, ny = g.y1 - g.y0, k = 300 / Math.max(nx, ny), X = x => 30 + (x - g.x0) * k, Y = y => 14 + (g.y1 - y) * k, B = 60 + nx * k, H = 44 + ny * k;
          for (let x = g.x0; x <= g.x1; x++) o += strich(X(x), Y(g.y1), X(x), Y(g.y0), '#E3E3E8', 1.4); for (let y = g.y0; y <= g.y1; y++) o += strich(X(g.x0), Y(y), X(g.x1), Y(y), '#E3E3E8', 1.4);
          o += strich(X(g.x0), Y(0), X(g.x1) + 10, Y(0)) + strich(X(0), Y(g.y0), X(0), Y(g.y1) - 4) + `<path d="M${X(g.x1) + 20} ${Y(0)} l-12 -5 v10z M${X(0)} ${Y(g.y1) - 13} l-5 12 h10z" fill="${TINTE}"/><text x="${X(g.x1) + 14}" y="${Y(0) + 20}" font-size="14" font-style="italic" text-anchor="middle">x</text><text x="${X(0) + 14}" y="${Y(g.y1) - 2}" font-size="14" font-style="italic" text-anchor="middle">y</text>`;
          for (let x = g.x0; x <= g.x1; x++) if (x && (nx < 9 || x % 2 === 0)) o += `<text x="${X(x)}" y="${Y(0) + 16}" font-size="12" font-weight="600" text-anchor="middle">${kom(x)}</text>`; for (let y = g.y0; y <= g.y1; y++) if (y && (ny < 9 || y % 2 === 0)) o += `<text x="${X(0) - 7}" y="${Y(y) + 4}" font-size="12" font-weight="600" text-anchor="end">${kom(y)}</text>`;
          for (const [q, kurve] of (g.kurven || []).entries()) { let d = '', an = false; for (let x = g.x0; x <= g.x1 + 1e-9; x += nx / 120) { const y = kurve(x), ok = y >= g.y0 - .01 && y <= g.y1 + .01; d += ok ? `${an ? 'L' : 'M'}${X(x).toFixed(1)} ${Y(y).toFixed(1)}` : ''; an = ok; } o += `<path d="${d}" fill="none" stroke="${q ? OR : AK}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`; }
          const m = t => { if (t === null) return ''; const [x, y] = t.split(' ').map(Number); return marke(X(x), Y(y), t); }; o += (urteil === 2 && wahl !== a.l ? '' : m(wahl)) + (urteil === 2 ? m(a.l) : '');
          w.innerHTML = `<svg class="fo-flaeche" viewBox="0 0 ${B} ${H}">${o}<rect width="${B}" height="${H}" fill="transparent"/></svg>`;
          w.firstChild.onclick = e => { if (w.dataset.fest) return; const r = w.firstChild.getScreenCTM(), x = Math.round((((e.clientX - r.e) / r.a) - 30) / k + g.x0), y = Math.round(g.y1 - (((e.clientY - r.f) / r.d) - 14) / k); wahl = `${Math.max(g.x0, Math.min(g.x1, x))} ${Math.max(g.y0, Math.min(g.y1, y))}`; neu(); fertig(wahl); }; } };
      w.paareFarbe = () => { urteil = 1; neu(); }; w.paareLoesung = () => { urteil = 2; neu(); }; w.paareLeer = () => { urteil = 0; wahl = null; neu(); }; neu(); },

    // Wort aus Buchstaben legen: antippen legt den Buchstaben ans Ende, ein Tipp auf die Reihe nimmt ihn wieder weg
    buchstaben(a, w, fertig) { const p = a.paare, W = [...p.wort]; let K; do K = mischen(W); while (W.length > 2 && K.join('') === p.wort && new Set(W).size > 1); let reihe = [], urteil = 0, fix = 0; const frei = () => !w.dataset.fest; w.stand = () => reihe.length === W.length ? reihe.map(k => K[k]).join('') : null;
      const neu = () => { w.innerHTML = `<div class="fo-reihe${W.length > 8 ? ' viele' : ''}">${p.vor ? `<span class="fo-vor">${esc(p.vor)}</span>` : ''}${W.map((c, i) => { const k = reihe[i], t = urteil === 2 ? c : k === undefined ? '' : K[k]; return `<button class="fo-feld${t ? ' voll' : i === reihe.length ? ' dran' : ''}${urteil === 2 || t && t === c && (urteil || i < fix) ? ' gut' : urteil && t ? ' schlecht' : ''}" data-i="${i}"${t ? '' : ' tabindex="-1"'}>${esc(t)}</button>`; }).join('')}</div><div class="fo-vorrat">${K.map((c, k) => `<button class="fo-karte fo-bu${reihe.includes(k) || urteil === 2 ? ' fo-fort' : ''}" data-k="${k}">${esc(c)}</button>`).join('')}</div>`;
        w.querySelectorAll('.fo-bu').forEach(b => b.onclick = () => { const k = +b.dataset.k; if (!frei() || reihe.includes(k)) return; reihe.push(k); neu(); if (reihe.length === W.length) fertig(reihe.map(k => K[k]).join('')); });
        w.querySelectorAll('.fo-feld').forEach(b => b.onclick = () => { const i = +b.dataset.i; if (frei() && i >= fix && i < reihe.length) { reihe = reihe.slice(0, i); neu(); } }); };
      w.paareFarbe = () => { urteil = 1; neu(); }; w.paareLoesung = () => { urteil = 2; neu(); }; w.paareLeer = () => { urteil = 0; const i = reihe.findIndex((k, j) => K[k] !== W[j]); reihe = reihe.slice(0, i < 0 ? 0 : i); if (w.dataset.pruefen) fix = reihe.length; neu(); }; neu(); },

    // Zeichen setzen: zwischen die Buchstaben (trennen) oder Wörter (Komma) tippen; die nächste Lücke zählt
    setzen(a, w, fertig) { const p = a.paare, T = p.teile, soll = a.l.split(' ').map(Number); let da = [], urteil = 0, fix = []; w.stand = () => da.length ? da.join(' ') : null;
      const neu = () => { w.innerHTML = `<div class="fo-setz${p.wort ? ' wort' + (T.length > 10 ? ' lang' : '') : ''}">${T.map((t, i) => { const hier = da.includes(i) || (urteil === 2 && soll.includes(i)), ok = soll.includes(i); return `<span class="fo-teil">${txt(t)}</span>` + (i < T.length - 1 ? `<button class="fo-spalt${hier ? ' da' : ''}${(urteil || fix.includes(i)) && hier ? (ok ? ' gut' : ' schlecht') : ''}" data-i="${i}" aria-label="Zeichen setzen">${hier && !(urteil === 2 && !ok) ? p.zeichen : ''}</button>` : ''); }).join('')}</div>`; };
      w.foTipp = e => { if (w.dataset.fest || !w.querySelector('.fo-setz') || !w.querySelector('.fo-setz').contains(e.target)) return; let best = null, wert = 1e9; w.querySelectorAll('.fo-spalt').forEach(b => { const r = b.getBoundingClientRect(), d = e.detail === 0 && e.target === b ? -1 : Math.abs(e.clientX - (r.left + r.width / 2)) + 4 * Math.max(0, r.top - e.clientY, e.clientY - r.bottom); if (d < wert) { wert = d; best = +b.dataset.i; } });
        if (best === null || fix.includes(best)) return; da = da.includes(best) ? da.filter(i => i !== best) : [...da, best].sort((x, y) => x - y); neu(); if (w.dataset.pruefen || da.length === soll.length) fertig(da.join(' ')); };
      w.paareFarbe = () => { urteil = 1; neu(); }; w.paareLoesung = () => { urteil = 2; da = [...soll]; neu(); }; w.paareLeer = () => { urteil = 0; da = da.filter(i => soll.includes(i)); if (w.dataset.pruefen) fix = [...da]; neu(); }; neu(); },

    // Alles ist kleingeschrieben: antippen macht den Anfangsbuchstaben groß (noch einmal: wieder klein)
    gross(a, w, fertig) { const X = a.paare.worte, soll = a.l.split(' ').map(Number), P = !!w.dataset.pruefen; let da = [], urteil = 0, fix = [], falsch = []; const G = t => t.replace(/[a-zäöü]/, c => c.toUpperCase()); w.stand = () => da.length ? da.join(' ') : null;
      // mit Häkchen bleibt ein angetipptes Wort klein, bis feststeht, ob es großgeschrieben wird: Eine falsche Schreibung steht nie da
      const neu = () => { w.innerHTML = `<div class="fo-satz">${X.map((t, i) => { const an = da.includes(i), ok = soll.includes(i), klar = an && (urteil || fix.includes(i)), rot = falsch.includes(i); return `<button class="fo-wort${an ? ' an' : ''}${klar ? ok ? ' gut' : ' schlecht' : rot ? ' schlecht' : ''}" data-i="${i}">${txt(an && (!P || klar && ok) ? G(t) : t)}</button>`; }).join(' ')}</div>`;
        w.querySelectorAll('button').forEach(b => b.onclick = () => { const i = +b.dataset.i; if (w.dataset.fest || !i || fix.includes(i)) return; da = da.includes(i) ? da.filter(x => x !== i) : [...da, i].sort((x, y) => x - y); neu(); if (P || da.length === soll.length) fertig(da.join(' ')); }); };
      w.paareFarbe = () => { urteil = 1; neu(); }; w.paareLoesung = () => { urteil = 2; if (P) falsch = da.filter(i => !soll.includes(i)); da = [...soll]; neu(); }; w.paareLeer = () => { urteil = 0; da = da.filter(i => soll.includes(i)); if (w.dataset.pruefen) fix = [...da]; neu(); }; neu(); },

    // Einen Satz in einem Text antippen
    satztipp(a, w, fertig) { const X = a.paare.saetze; let wahl = null, urteil = 0, aus = null; w.stand = () => wahl === null ? null : String(wahl);
      const neu = () => { w.innerHTML = `<div class="fo-absatz">${X.map((t, i) => { const r = String(i) === a.l; return `<span role="button" tabindex="0" class="fo-s${aus === i ? ' aus' : ''}${urteil ? (r && (urteil === 2 || wahl === i) ? ' gut' : wahl === i && !r ? ' schlecht' : '') : wahl === i ? ' an' : ''}" data-i="${i}">${txt(t)}</span>`; }).join(' ')}</div>`;
        w.querySelectorAll('.fo-s').forEach(b => { const los = () => { const i = +b.dataset.i; if (w.dataset.fest || aus === i) return; wahl = w.dataset.pruefen && wahl === i ? null : i; neu(); fertig(String(wahl)); }; b.onclick = los; b.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); los(); } }; }); };
      w.paareFarbe = () => { urteil = 1; neu(); }; w.paareLoesung = () => { urteil = 2; neu(); }; w.paareLeer = () => { urteil = 0; if (w.dataset.pruefen) aus = wahl; wahl = null; neu(); }; neu(); },

    // Karten in zwei Kästen sortieren: Oben liegt immer genau eine Karte, ein Tipp auf den Kasten legt sie hinein. Ein Tipp auf eine liegende Karte holt sie zurück, Ziehen geht auch
    kaesten(a, w, fertig) { const { kaesten: N, karten: K } = a.paare, soll = a.l.split(' ').map(Number); let wo = Array(K.length).fill(null), sel = null, urteil = false, fix = []; const frei = () => !w.dataset.fest; w.stand = () => wo.includes(null) ? null : wo.join(' ');
      const lege = (k, n) => { if (k < 0 || fix.includes(k)) return; wo[k] = n; sel = null; neu(); fertig(w.stand()); };
      const neu = () => { const dran = sel !== null ? sel : wo.indexOf(null), kl = k => fix.includes(k) ? ' gut' : urteil ? (wo[k] === soll[k] ? ' gut' : ' schlecht') : '';
        w.innerHTML = `<div class="fo-vorrat">${K.map((t, k) => `<button class="fo-karte${k === dran ? ' sel' : ' fo-fort'}" data-k="${k}"${k === dran ? '' : ' tabindex="-1" aria-hidden="true"'}>${txt(t)}</button>`).join('')}</div><div class="fo-kreihe">${N.map((t, n) => `<div class="fo-kasten${dran >= 0 && !urteil ? ' dran' : ''}" data-n="${n}" role="button" tabindex="0" aria-label="${esc(t)}"><b>${txt(t)}</b>${K.map((x, k) => wo[k] === n ? `<button class="fo-karte${kl(k)}" data-k="${k}">${txt(x)}</button>` : '').join('')}</div>`).join('')}</div>`;
        w.querySelectorAll('.fo-karte:not(.fo-fort)').forEach(b => { const k = +b.dataset.k; ziehbar(b, () => frei() && !fix.includes(k), () => { if (wo[k] !== null) { wo[k] = null; sel = k; } else sel = k; neu(); fertig(w.stand()); }, z => { const p = z && z.closest && z.closest('.fo-kasten'); if (p) lege(k, +p.dataset.n); }); });
        w.querySelectorAll('.fo-kasten').forEach(p => { const los = () => { if (frei()) lege(sel !== null ? sel : wo.indexOf(null), +p.dataset.n); }; p.onclick = e => { if (!e.target.closest('.fo-karte')) los(); }; p.onkeydown = e => { if (e.target === p && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); e.stopPropagation(); los(); } }; }); };
      w.paareFarbe = () => { urteil = true; neu(); }; w.paareLoesung = () => { wo = [...soll]; urteil = true; neu(); }; w.paareLeer = () => { wo = wo.map((n, k) => n === soll[k] ? n : null); fix = w.dataset.pruefen ? wo.map((n, k) => n === null ? -1 : k).filter(k => k >= 0) : []; urteil = false; sel = null; neu(); }; neu(); },

    // Seite eines Dreiecks antippen
    seite(a, w, fertig) { const { p, r, e = [] } = a.paare, xs = p.map(q => q[0]), ys = p.map(q => q[1]), x0 = Math.min(...xs), y0 = Math.min(...ys), k = Math.min(260 / (Math.max(...xs) - x0), 170 / (Math.max(...ys) - y0)), P = p.map(([x, y]) => [30 + (x - x0) * k, 24 + (y - y0) * k]), n = P.length, B = 60 + (Math.max(...xs) - x0) * k, H = 48 + (Math.max(...ys) - y0) * k; let wahl = null, urteil = 0; w.stand = () => wahl === null ? null : String(wahl);
      const ein = (q, z, d) => { const l = Math.hypot(z[0] - q[0], z[1] - q[1]); return [(z[0] - q[0]) / l * d, (z[1] - q[1]) / l * d]; }, ecke = i => [P[i], P[(i + 1) % n], P[(i + n - 1) % n]];
      const neu = () => { let o = `<polygon points="${P.map(q => q.join(',')).join(' ')}" fill="${HELL}"/>`;
        P.forEach((q, i) => { const [c, v, u] = ecke(i); if (i === r) { const s = ein(c, v, 20), t = ein(c, u, 20); o += `<path d="M${c[0] + s[0]} ${c[1] + s[1]} l${t[0]} ${t[1]} l${-s[0]} ${-s[1]}" fill="none" stroke="${TINTE}" stroke-width="1.8"/>` + punkt(c[0] + (s[0] + t[0]) / 2, c[1] + (s[1] + t[1]) / 2, 2.2); }
          else if (e[i]) { const s = ein(c, v, 1), t = ein(c, u, 1), h = Math.hypot(s[0] + t[0], s[1] + t[1]), f = Math.min(62, 22 / Math.sin(Math.acos(Math.max(-1, Math.min(1, s[0] * t[0] + s[1] * t[1]))) / 2)); o += `<path d="M${c[0] + s[0] * f * .62} ${c[1] + s[1] * f * .62} A${f * .62} ${f * .62} 0 0 ${s[0] * t[1] - s[1] * t[0] > 0 ? 1 : 0} ${c[0] + t[0] * f * .62} ${c[1] + t[1] * f * .62}" fill="none" stroke="${OR}" stroke-width="2.4"/><text x="${c[0] + (s[0] + t[0]) / h * f * .95}" y="${c[1] + (s[1] + t[1]) / h * f * .95 + 6}" font-size="17" font-weight="700" text-anchor="middle" fill="${OR}">${esc(e[i])}</text>`; } });
        P.forEach((q, i) => { const z = P[(i + 1) % n], r1 = String(i) === a.l, f = urteil ? (r1 && (urteil === 2 || wahl === i) ? 'var(--ok)' : wahl === i && !r1 ? 'var(--no)' : TINTE) : wahl === i ? AK : TINTE; o += strich(...q, ...z, f, f === TINTE ? 3 : 7); });
        P.forEach((q, i) => { o += `<line class="fo-seite" data-i="${i}" x1="${q[0]}" y1="${q[1]}" x2="${P[(i + 1) % n][0]}" y2="${P[(i + 1) % n][1]}" stroke="transparent" stroke-width="44" role="button" tabindex="0" aria-label="Seite ${i + 1}"/>`; });
        w.innerHTML = `<svg class="fo-flaeche" viewBox="0 0 ${B} ${H}">${o}</svg>`; };
      // die nächste Seite zählt, auch neben der Linie
      w.foTipp = ev => { const s = w.querySelector('svg.fo-flaeche'); if (w.dataset.fest || !s || !s.contains(ev.target)) return; const m = s.getScreenCTM(), x = (ev.clientX - m.e) / m.a, y = (ev.clientY - m.f) / m.d; let best = 0, wert = 1e9; P.forEach((q, i) => { const z = P[(i + 1) % n], dx = z[0] - q[0], dy = z[1] - q[1], t = Math.max(0, Math.min(1, ((x - q[0]) * dx + (y - q[1]) * dy) / (dx * dx + dy * dy))), d = Math.hypot(x - q[0] - t * dx, y - q[1] - t * dy); if (d < wert) { wert = d; best = i; } }); wahl = best; neu(); fertig(String(wahl)); };
      w.paareFarbe = () => { urteil = 1; neu(); }; w.paareLoesung = () => { urteil = 2; neu(); }; w.paareLeer = () => { urteil = 0; wahl = null; neu(); }; neu(); },

    // Mehrere Zahlen einordnen: Karte wählen und auf den Strahl tippen oder Karte ziehen; sie steht dann als Fähnchen am nächsten Strich
    einordnen(a, w, fertig) { const p = a.paare, K = p.karten, soll = a.l.split(' ').map(Number), { n, x: X, o: grund } = strahlBild(p.strahl); let ort = K.map(() => null), sel = 0, urteil = false, vor = null, fix = []; w.stand = () => ort.includes(null) ? null : ort.join(' ');
      w.innerHTML = `<div class="fo-einord${K.some(t => /class="bru/.test(txt(t))) ? ' hoch' : ''}"><div class="fo-fahnen"></div><svg class="fo-flaeche" viewBox="0 0 360 86">${grund}<g></g></svg></div><div class="fo-vorrat"></div>`;
      const feld = w.querySelector('.fo-einord'), fahnen = w.querySelector('.fo-fahnen'), bild = feld.querySelector('svg'), marken = bild.querySelector('g'), vorrat = w.querySelector('.fo-vorrat'), frei = () => !w.dataset.fest;
      const strichBei = cx => { const r = bild.getScreenCTM(); return Math.max(0, Math.min(n, Math.round(((cx - r.e) / r.a - 24) * n / 304))); };
      const nah = (cx, cy) => { const r = feld.getBoundingClientRect(); return cy > r.top - 24 && cy < r.bottom + 24 && cx > r.left - 24 && cx < r.right + 24 ? strichBei(cx) : null; };
      const farbe = k => urteil || fix.includes(k) ? (ort[k] === soll[k] ? 'var(--ok)' : 'var(--no)') : AK;
      const punkte = () => { marken.innerHTML = (vor === null ? '' : `<circle cx="${X(vor)}" cy="44" r="12" fill="none" stroke="${AK}" stroke-width="2" opacity=".5"/>` + punkt(X(vor), 44, 6, AK)) + ort.map((i, k) => i === null ? '' : punkt(X(i), 44, 6, farbe(k))).join(''); };
      // Fähnchen so auf drei Höhen verteilen, dass keins ein anderes oder dessen Stange verdeckt
      const stellen = () => { const F = [...fahnen.querySelectorAll('.fo-fahne')], W = fahnen.clientWidth, c0 = bild.getScreenCTM(); if (!F.length || !W || !c0) return; const r0 = fahnen.getBoundingClientRect(), q0 = r0.width / W; fahnen.style.setProperty('--s', (c0.f + 44 * c0.d - r0.bottom) / q0 + 'px');
        const D = F.map(f => { const b = f.offsetWidth, m = (c0.e + X(ort[+f.dataset.k]) * c0.a - r0.left) / q0, l = Math.max(0, Math.min(W - b, m - b / 2)); return { f, b, m, l }; }), q = D.length; let best = null, wert = 1e9;
        for (let c = 0; c < 3 ** q; c++) { const h = D.map((_, i) => Math.floor(c / 3 ** i) % 3); let v = h.reduce((x, y) => x + y, 0); D.forEach((d, i) => D.forEach((e, j) => { if (i === j) return; if (h[i] === h[j] && d.l < e.l + e.b + 4 && e.l < d.l + d.b + 4) v += 100; if (h[i] > h[j] && d.m > e.l - 3 && d.m < e.l + e.b + 3) v += 30; })); if (v < wert) { wert = v; best = h; } }
        D.forEach((d, i) => { d.f.style.left = d.l + 'px'; d.f.style.setProperty('--h', best[i]); const s = d.f.nextElementSibling; s.style.left = d.m + 'px'; s.style.setProperty('--h', best[i]); }); };
      const greifen = (b, k, tipp) => ziehbar(b, () => frei() && !fix.includes(k), tipp, (z, cx, cy) => { vor = null; const i = z ? nah(cx, cy) : null; if (i !== null) return setze(k, i); if (ort[k] !== null && z) { ort[k] = null; sel = k; } neu(); }, (cx, cy) => { const v = nah(cx, cy); if (v !== vor) { vor = v; punkte(); } });
      const neu = () => { fahnen.innerHTML = ort.map((i, k) => i === null ? '' : `<button class="fo-fahne${urteil || fix.includes(k) ? (i === soll[k] ? ' gut' : ' schlecht') : ''}" data-k="${k}">${txt(K[k])}</button><i style="--g:${farbe(k)}"></i>`).join(''); punkte(); stellen();
        vorrat.innerHTML = K.map((t, k) => `<button class="fo-karte${ort[k] !== null ? ' fo-fort' : ''}${sel === k && ort[k] === null && !urteil ? ' sel' : ''}" data-k="${k}"${ort[k] !== null ? ' tabindex="-1" aria-hidden="true"' : ''}>${txt(t)}</button>`).join('');
        vorrat.querySelectorAll('.fo-karte').forEach(b => { const k = +b.dataset.k; if (ort[k] === null) greifen(b, k, () => { sel = k; neu(); }); });
        fahnen.querySelectorAll('.fo-fahne').forEach(b => { const k = +b.dataset.k; greifen(b, k, () => { ort[k] = null; sel = k; neu(); }); }); };   // antippen: zurück zu den Karten
      const setze = (k, i) => { ort[k] = i; sel = ort.indexOf(null); neu(); if (sel < 0) fertig(ort.join(' ')); };
      feld.onclick = e => { if (!frei() || sel < 0 || ort[sel] !== null || e.target.closest('button')) return; setze(sel, strichBei(e.clientX)); };
      w.paareFarbe = () => { urteil = true; neu(); }; w.paareLoesung = () => { ort = [...soll]; urteil = true; neu(); };
      w.paareLeer = () => { ort = ort.map((i, k) => i === soll[k] ? i : null); if (w.dataset.pruefen) fix = ort.map((i, k) => i === null ? -1 : k).filter(k => k >= 0); urteil = false; sel = ort.indexOf(null); neu(); };
      neu(); if (window.ResizeObserver) { const g = new ResizeObserver(stellen); g.observe(fahnen); g.observe(bild); } },

    bild(a, w, fertig) { const f = typeof a.paare.fig === 'string' ? FIG[a.paare.fig] : a.paare.fig, Zi = a.paare.ziele || f.ziele;
      w.innerHTML = `<svg class="fo-flaeche" viewBox="-30 0 ${f.vb[0] + 60} ${f.vb[1]}">${f.svg}<g class="fo-schilder"></g></svg><div class="fo-vorrat"></div>`;
      karten(a, w, fertig, Zi.length, (text, kl) => { w.querySelector('.fo-schilder').innerHTML = Zi.map(([x, y], i) => { const t = text(i); return `<g class="fo-schild${kl(i)}" data-p="${i}" role="button" tabindex="0" aria-label="${t ? esc(t) : 'leeres Schild'}"><rect x="${x - 57}" y="${y - 16}" width="114" height="32" rx="10"/>${t ? `<text x="${x}" y="${y + 5}" text-anchor="middle" font-size="${t.length > 13 ? 13 : 14.500}">${esc(t)}</text>` : ''}</g>`; }).join(''); }); },

    bilder(a, w, fertig) { const B = a.paare.bilder;
      w.innerHTML = `<div class="fo-bilder">${B.map((b, i) => `<div class="fo-bk">${b}<button class="fo-platz" data-p="${i}"></button></div>`).join('')}</div><div class="fo-vorrat"></div>`;
      karten(a, w, fertig, B.length, (text, kl) => { w.querySelectorAll('.fo-platz').forEach((p, i) => { const t = text(i); p.className = 'fo-platz' + kl(i); p.innerHTML = t ? txt(t) : ''; }); }); },

    luecke(a, w, fertig) { const T = a.paare.text.split(/\{\d+\}/);
      w.innerHTML = '<div class="fo-text"></div><div class="fo-vorrat"></div>';
      karten(a, w, fertig, T.length - 1, (text, kl) => { w.querySelector('.fo-text').innerHTML = T.map((s, i) => txt(s).replace(/\n/g, '<br>') + (i < T.length - 1 ? `<button class="fo-luecke${kl(i)}" data-p="${i}">${text(i) ? txt(text(i)) : ''}</button>` : '')).join(''); }); },
  };
  const mischen = xs => { const o = [...xs]; for (let i = o.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [o[i], o[j]] = [o[j], o[i]]; } return o; };
  // Karten mischen und die Lösung dazu: ziele = richtige Texte der Reihe nach, mehr = Karten, die übrig bleiben
  const legen = (ziele, mehr = []) => { const k = mischen([...ziele, ...mehr]); return { karten: k, l: ziele.map(t => k.indexOf(t)).join(' ') }; };
  // Text und Sätze werden kleiner, bis alles ohne Scrollen auf den Bildschirm passt (Basistraining)
  let zuletzt = null; const eng = w => { zuletzt = w; w.style.removeProperty('--fs'); w.style.removeProperty('--lh'); const t = w.querySelector('.fo-satz, .fo-absatz, .fo-text'); if (!t || !document.body.classList.contains('fest')) return;
    const zu = () => w.scrollHeight > w.clientHeight + 1 || document.documentElement.scrollHeight > innerHeight + 1; let g = parseFloat(getComputedStyle(t).fontSize); if (zu()) w.style.setProperty('--lh', 1.6); while (zu() && g > 16) w.style.setProperty('--fs', (g -= .5) + 'px'); if (zu()) w.style.setProperty('--lh', 1.3); while (zu() && g > 13) w.style.setProperty('--fs', (g -= .5) + 'px'); };
  addEventListener('resize', () => { if (zuletzt && zuletzt.isConnected && zuletzt.classList.contains('fo')) eng(zuletzt); });
  window.Formate = { FIG, legen, mischen, zeigen(a, w, fertig) { w.className = 'antw fo fo-' + a.paare.art; delete w.neu; w.foTipp = null; if (!w.foHoert) { w.foHoert = true; w.addEventListener('click', e => w.foTipp && w.foTipp(e)); } ART[a.paare.art](a, w, fertig); eng(w); }, set text(f) { txt = f; } };
})();
