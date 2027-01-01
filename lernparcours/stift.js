// Schreibfläche für Apple Pencil, Finger und Maus. Alles sind Vektoren in Blatt-Einheiten (4 je mm), deshalb bleibt die Schrift beim Zoomen und im PDF scharf.
// Sobald einmal ein Stift benutzt wurde, schreiben Finger nicht mehr: Ein Finger schiebt das Blatt, zwei Finger zoomen, der Handballen wird ignoriert.
(() => {
  const E = 4, LUECKE = 24;
  // dick in mm, druck: wie stark der Druck die Breite ändert, korn: körniger Strich wie auf Papier. Der Textmarker liegt immer unter der Schrift
  const ART = { fueller: { dick: .62, druck: .42 }, bleistift: { dick: .5, druck: .35, korn: .5 }, buntstift: { dick: 1.15, druck: .45, korn: .42 }, marker: { dick: 5.2, druck: 0 } };
  const FARBEN = { buntstift: { Schwarz: '#1f1f1f', Rot: '#D92D2D', Orange: '#F08419', Gelb: '#F5C400', Grün: '#2E9E44', Blau: '#2468D6', Lila: '#7A3FB8', Pink: '#E8529E', Braun: '#8A5630', Weiß: '#FFFFFF' }, marker: { Gelb: '#FFF066', Grün: '#BDF294', Blau: '#ADE0FF', Rot: '#FFB8B8' } };
  const form = (p, art, stift, fertig) => { const A = ART[art]; return STRICH(p, { size: A.dick * E * (stift || !A.druck ? 1 : 1.1), thinning: stift ? A.druck : 0, smoothing: .5, streamline: art === 'marker' ? .4 : .26, simulatePressure: false, last: fertig }); };
  // Korn: eine Kachel in der Stiftfarbe mit unterschiedlich deckenden Punkten
  const kacheln = {}; const farbe = (c, art, f) => { const k = ART[art].korn; if (!k) return f; const id = f + k; if (!kacheln[id]) { const t = document.createElement('canvas'); t.width = t.height = 96; const x = t.getContext('2d'); x.fillStyle = f; let z = 7; for (let i = 0; i < 96; i++) for (let j = 0; j < 96; j++) { z = (z * 16807) % 2147483647; x.globalAlpha = 1 - k * (z / 2147483647) ** 1.4; x.fillRect(i, j, 1, 1); } const m = c.createPattern(t, 'repeat'); if (m.setTransform) m.setTransform(new DOMMatrix().scale(.42)); kacheln[id] = m; } return kacheln[id]; };
  const pfad = u => { const w = new Path2D(); if (u.length < 3) return w; w.moveTo((u[0][0] + u[u.length - 1][0]) / 2, (u[0][1] + u[u.length - 1][1]) / 2);
    for (let i = 0; i < u.length; i++) { const [x, y] = u[i], [a, b] = u[(i + 1) % u.length]; w.quadraticCurveTo(x, y, (x + a) / 2, (y + b) / 2); } w.closePath(); return w; };
  const fertigen = s => { if (s.p.length === 1) { const [x, y] = s.p[0], r = ART[s.a].dick * E * .55; s.u = Array.from({ length: 12 }, (_, i) => [x + r * Math.cos(i * Math.PI / 6), y + r * Math.sin(i * Math.PI / 6)]); } else s.u = form(s.p, s.a, s.s, true);
    s.w = pfad(s.u); const xs = s.u.map(q => q[0]), ys = s.u.map(q => q[1]); s.k = [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)]; return s; };

  window.Stift = class {
    // papier: 'linien' (so breit wie A4, wächst um weitere Blätter; im PDF kommt oben der Kopf dazu) oder 'karo' (ein Blatt, B × H mm)
    constructor(feld, { papier, b = 210, h = 258, mass = 0, beiAenderung = () => {}, beiBeginn = () => {} }) {
      Object.assign(this, { feld, papier, mass, B: b * E, H: h * E, beiAenderung, beiBeginn, striche: [], verlauf: [], stand: 0, werkzeug: papier === 'karo' ? 'bleistift' : 'fueller', farben: { fueller: '#1B2F7A', bleistift: '#58585E', buntstift: FARBEN.buntstift.Rot, marker: FARBEN.marker.Gelb }, stiftDa: false, zuletzt: 0, griff: null });
      this.grund = document.createElement('canvas'); this.live = document.createElement('canvas'); this.klein = document.createElement('canvas'); [this.klein, this.grund, this.live].forEach(c => { c.style.transformOrigin = '0 0'; }); this.grund.style.willChange = this.klein.style.willChange = 'transform'; feld.append(this.klein, this.grund, this.live); this.g = this.grund.getContext('2d'); this.l = this.live.getContext('2d');
      const halt = e => e.preventDefault(); ['touchstart', 'touchmove', 'touchend', 'touchcancel'].forEach(n => feld.addEventListener(n, e => { e.preventDefault(); this.gesten(e); }, { passive: false })); ['gesturestart', 'contextmenu', 'selectstart'].forEach(n => feld.addEventListener(n, halt, { passive: false }));
      feld.addEventListener('pointerdown', e => this.runter(e)); feld.addEventListener('pointermove', e => this.zieh(e)); ['pointerup', 'pointercancel'].forEach(n => feld.addEventListener(n, e => this.hoch(e, n !== 'pointerup')));
      feld.addEventListener('wheel', e => { e.preventDefault(); const r = feld.getBoundingClientRect(); if (e.ctrlKey) this.zoom(this.s * Math.exp(-e.deltaY * .01), e.clientX - r.left, e.clientY - r.top); else { this.x -= e.deltaX; this.y -= e.deltaY; } this.rand(); this.takt(); }, { passive: false });
      new ResizeObserver(() => this.groesse()).observe(feld); this.groesse();
    }
    get blaetter() { if (this.papier === 'karo') return 1; const u = Math.max(0, ...this.striche.map(s => s.k[3])); return Math.floor(u / (this.H + LUECKE)) + 1 + ((u % (this.H + LUECKE)) > this.H * .8 ? 1 : 0); }
    groesse() { const b = this.feld.clientWidth, h = this.feld.clientHeight; if (!b || !h) return; const alt = this.passt, d = this.d = Math.min(devicePixelRatio || 1, 2);
      for (const c of [this.grund, this.live]) { c.width = b * d; c.height = h * d; } this.b = b; this.h = h; const rand = this.rd = b > 700 && !this.mass ? 14 : 0; this.passt = this.mass || Math.min((b - 2 * rand) / this.B, 1.55); if (this.mass) { this.B = Math.max(this.B, b / this.mass); this.H = Math.max(this.H, h / this.mass); }   // mass: feste Kästchengröße, das Blatt füllt die Fläche und wird nie kleiner 
      if (!alt) { this.s = this.passt; this.x = rand; this.y = rand; } else { const f = this.passt / alt; this.s *= f; this.y *= f; this.x *= f; } this.rand(); this.malen(); }
    rand() { const B = this.B * this.s, H = (this.blaetter * (this.H + LUECKE) - LUECKE) * this.s, r = this.rd; this.x = B + 2 * r <= this.b ? (this.b - B) / 2 : Math.min(r, Math.max(this.b - B - r, this.x)); this.y = H + 2 * r <= this.h ? Math.min(r, this.h) : Math.min(r, Math.max(this.h - H - (this.mass ? 0 : Math.max(r, 40)), this.y)); }
    zoom(s, x, y) { s = Math.min(this.passt * 4, Math.max(this.passt * .5, s)); this.x = x - (x - this.x) * s / this.s; this.y = y - (y - this.y) * s / this.s; this.s = s; }
    ort(e) { const r = this.r || this.feld.getBoundingClientRect(); return [(e.clientX - r.left - this.x) / this.s, (e.clientY - r.top - this.y) / this.s, e.pressure || .5]; }

    // ---------------- Zeichnen
    linien() { const L = []; if (this.papier === 'linien') for (let y = 14 * E; y <= this.H - 6 * E; y += 10 * E) L.push([(this.mass ? 4 : 14) * E, y, this.B - (this.mass ? 4 : 14) * E, y]); else { for (let y = 5 * E; y < this.H; y += 5 * E) L.push([0, y, this.B, y]); for (let x = 5 * E; x < this.B; x += 5 * E) L.push([x, 0, x, this.H]); } return L; }
    malen() { if (!this.b) return; clearTimeout(this.ruhe); this.scharf = true; this.auf(this.g, this.b, this.h, this.d, this.s, this.x, this.y); this.grund.style.transform = 'none'; clearTimeout(this.gleich); this.gleich = setTimeout(() => this.ueberblick(), 300); }
    // Das ganze Dokument klein im Hintergrund, damit beim Schieben und Verkleinern sofort etwas zu sehen ist
    ueberblick() { if (this.griff || this.an || !this.b) return; const s = this.passt, c = this.klein, h = (this.blaetter * (this.H + LUECKE) - LUECKE) * s; c.width = Math.ceil(this.B * s); c.height = Math.ceil(Math.min(h, 8000)); c.style.width = c.width + 'px'; c.style.height = c.height + 'px'; this.auf(c.getContext('2d'), c.width, c.height, 1, s, 0, 0); }
    // Während der Bewegung: nur fertige Bilder verschieben und vergrößern, kein Strich wird neu berechnet. In Ruhe wird scharf nachgezeichnet
    schnell() { const [s, x, y] = this.gezeigt, f = this.s / s, k = this.s / this.passt; this.scharf = false; this.grund.style.transform = `translate3d(${this.x - x * f}px,${this.y - y * f}px,0) scale(${f})`; this.klein.style.transform = `translate3d(${this.x}px,${this.y}px,0) scale(${k})`; clearTimeout(this.ruhe); this.ruhe = setTimeout(() => this.malen(), 130); }
    auf(g, b, h, d, s, x0, y0) { if (g === this.g) this.gezeigt = [s, x0, y0]; g.setTransform(d, 0, 0, d, 0, 0); g.globalCompositeOperation = 'source-over'; g.fillStyle = '#ECECF1'; g.fillRect(0, 0, b, h); g.setTransform(d * s, 0, 0, d * s, d * x0, d * y0);
      const oben = -y0 / s, unten = (h - y0) / s;
      for (let i = 0; i < this.blaetter; i++) { const y = i * (this.H + LUECKE); if (y > unten || y + this.H < oben) continue; g.fillStyle = '#fff'; g.fillRect(0, y, this.B, this.H); g.strokeStyle = this.papier === 'karo' ? '#D3DCEA' : '#B9C3D3'; g.lineWidth = 1 / s; g.beginPath(); this.linien().forEach(([a, b, c, e]) => { g.moveTo(a, y + b); g.lineTo(c, y + e); }); g.stroke();}
      const da = this.striche.filter(t => t.k[3] > oben && t.k[1] < unten); g.globalCompositeOperation = 'multiply'; for (const t of da) if (t.a === 'marker') { g.fillStyle = t.f; g.fill(t.w); } g.globalCompositeOperation = 'source-over'; for (const t of da) if (t.a !== 'marker') { g.fillStyle = farbe(g, t.a, t.f); g.fill(t.w); } }
    liveLeer() { const { l } = this; l.setTransform(1, 0, 0, 1, 0, 0); l.clearRect(0, 0, this.live.width, this.live.height); l.setTransform(this.d * this.s, 0, 0, this.d * this.s, this.d * this.x, this.d * this.y); }

    // ---------------- Eingabe
    // Striche kommen über Zeiger-Ereignisse (Stift, Maus und Finger, solange kein Stift benutzt wurde), Schieben und Zoomen über gesten()
    runter(e) {
      if (e.button > 0) return; e.preventDefault(); cancelAnimationFrame(this.schwung);
      if (e.pointerType === 'touch') { if (this.stiftDa || this.an || this.griff) return; } else { if (e.pointerType === 'pen') this.stiftDa = true; this.griff = null; if (e.pointerType === 'mouse') try { this.feld.setPointerCapture(e.pointerId); } catch (x) {} }
      this.r = this.feld.getBoundingClientRect(); if (!this.scharf) this.malen(); const [x, y, p] = this.ort(e); this.an = { id: e.pointerId, art: e.pointerType };
      if (this.werkzeug === 'radierer' || e.buttons === 32) { this.weg = []; this.radieren(x, y); } else this.an.strich = { a: this.werkzeug, f: this.farben[this.werkzeug], s: e.pointerType === 'pen', p: [[x, y, p]] }; this.live.style.mixBlendMode = this.werkzeug === 'marker' ? 'multiply' : ''; this.beiBeginn();
    }
    // Jedes Ereignis nennt alle Finger, die gerade aufliegen. Deshalb wird nichts gemerkt, was hängen bleiben könnte
    gesten(e) {
      const alle = [...e.touches], stift = alle.some(t => t.touchType === 'stylus'), A = this.an;
      if (A && A.art === 'pen' && e.type === 'touchstart' && !stift && alle.some(t => t.touchType === 'direct')) this.hoch({ pointerId: A.id }, false);   // der Stift liegt nicht mehr auf, sein Ende kam nie an
      if (stift || (this.an && this.an.art === 'pen')) { this.griff = null; return; }
      const q = alle.filter(t => this.feld.contains(t.target)).slice(-2).map(t => [t.clientX, t.clientY]); if (!q.length) return this.loslassen(); if (q.length === 1 && !this.stiftDa) { this.griff = null; return; }
      if (this.an) { this.an = null; if (this.weg && this.weg.length) this.merke({ weg: this.weg, da: [] }); this.weg = null; this.liveLeer(); }
      if (!this.griff || this.griff.q.length !== q.length || performance.now() - this.zuletzt < 200) return this.greifen(q); this.bewegen(q);
    }
    greifen(q) { cancelAnimationFrame(this.schwung); this.r = this.feld.getBoundingClientRect(); this.griff = { q, vor: q, x: this.x, y: this.y, s: this.s, t: performance.now(), v: [0, 0], frei: false }; }
    bewegen(q) { const G = this.griff, r = this.r, zwei = q.length > 1, mitte = z => zwei ? [(z[0][0] + z[1][0]) / 2, (z[0][1] + z[1][1]) / 2] : z[0], weit = z => zwei ? Math.hypot(z[0][0] - z[1][0], z[0][1] - z[1][1]) : 0, [a, b] = mitte(G.q), [c, d] = mitte(q);
      if (!G.frei) { if (Math.hypot(c - a, d - b) < (zwei ? 5 : 9) && Math.abs(weit(q) - weit(G.q)) < 6) return; this.greifen(q); this.griff.frei = true; return; }   // ab hier zählt die Bewegung, so ruckt nichts beim Start
      this.x = G.x; this.y = G.y; this.s = G.s; if (zwei) this.zoom(G.s * weit(q) / Math.max(20, weit(G.q)), a - r.left, b - r.top); this.x += c - a; this.y += d - b; this.rand();
      const t = performance.now(), dt = Math.max(4, t - G.t), [e, f] = mitte(G.vor); G.v = [(c - e) / dt, (d - f) / dt]; G.t = t; G.vor = q; this.takt(); }
    loslassen() { const G = this.griff; this.griff = null; if (!G || !G.frei || G.q.length > 1 || performance.now() - G.t > 60) return; let [a, b] = G.v, t = performance.now(); const lauf = n => { const dt = Math.min(40, n - t); t = n; this.x += a * dt; this.y += b * dt; const k = .95 ** (dt / 16); a *= k; b *= k; this.rand(); this.schnell(); if (Math.hypot(a, b) > .02) this.schwung = requestAnimationFrame(lauf); }; this.schwung = requestAnimationFrame(lauf); }
    zieh(e) {
      const A = this.an; if (!A || A.id !== e.pointerId) return; const alle = e.getCoalescedEvents ? e.getCoalescedEvents() : []; const ps = (alle.length ? alle : [e]).map(z => this.ort(z)); if (A.art === 'pen') this.zuletzt = performance.now();
      if (this.weg) { ps.forEach(([x, y]) => this.radieren(x, y)); return; }
      if (A.von) return this.gerade(ps[ps.length - 1]);
      { const [x, y] = ps[ps.length - 1], a = A.halt; if (!a || Math.hypot(x - a[0], y - a[1]) * this.s > 3) { A.halt = [x, y]; clearTimeout(this.wartezeit); this.wartezeit = setTimeout(() => this.begradigen(A), 420); } }
      const P = A.strich.p; for (const q of ps) { const z = P[P.length - 1]; if (Math.hypot(q[0] - z[0], q[1] - z[1]) > .25 / this.s) P.push(q); }
      const vor = e.getPredictedEvents ? e.getPredictedEvents().slice(0, 2).map(z => this.ort(z)) : []; this.liveLeer(); this.l.fillStyle = farbe(this.l, A.strich.a, A.strich.f); this.l.fill(pfad(form(P.concat(vor), A.strich.a, A.strich.s, true)));
    }
    // Strich ziehen und kurz stillhalten: Er wird gerade und folgt dem Stift bis zum Absetzen. Buchstaben bleiben, wie sie sind: nur fast gerade Striche ab 8 mm
    begradigen(A) { if (this.an !== A || !A.strich || A.von) return; const P = A.strich.p, a = P[0], b = P[P.length - 1], l = Math.hypot(b[0] - a[0], b[1] - a[1]); if (l < 8 * E) return; const ab = Math.max(...P.map(q => Math.abs((b[0] - a[0]) * (a[1] - q[1]) - (a[0] - q[0]) * (b[1] - a[1])) / l)); let weg = 0; for (let i = 1; i < P.length; i++) weg += Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]); if (ab > l * .12 || weg > l * 1.3) return; A.von = a; this.gerade(b); }
    // Fast waagerecht, senkrecht oder diagonal rastet ein
    gerade([x, y]) { const A = this.an, [a, b] = A.von, l = Math.hypot(x - a, y - b); let w = Math.atan2(y - b, x - a); const r = Math.round(w / (Math.PI / 4)) * Math.PI / 4; if (Math.abs(w - r) < .045) w = r; const n = Math.max(2, Math.ceil(l / 6)); A.strich.p = Array.from({ length: n + 1 }, (_, i) => [a + Math.cos(w) * l * i / n, b + Math.sin(w) * l * i / n, .5]); this.liveLeer(); this.l.fillStyle = farbe(this.l, A.strich.a, A.strich.f); this.l.fill(pfad(form(A.strich.p, A.strich.a, A.strich.s, true))); }
    hoch(e, abbruch) {
      const A = this.an; if (!A || A.id !== e.pointerId) return; this.an = null; clearTimeout(this.wartezeit); if (A.art === 'pen') this.zuletzt = performance.now(); this.liveLeer();
      if (this.weg) { const w = this.weg; this.weg = null; if (w.length) this.merke({ weg: w, da: [] }); return; }
      if (abbruch && A.strich.p.length < 3) return; const vor = this.blaetter, s = fertigen(A.strich); this.striche.push(s); this.merke({ weg: [], da: [s] }); if (this.blaetter !== vor || s.a === 'marker') this.malen(); else { const { g, d } = this; g.setTransform(d * this.s, 0, 0, d * this.s, d * this.x, d * this.y); g.fillStyle = farbe(g, s.a, s.f); g.fill(s.w); }
    }
    takt() { if (this.wartet) return; this.wartet = true; requestAnimationFrame(() => { this.wartet = false; this.schnell(); }); }
    // Radierer: nimmt ganze Striche weg, wie der Strich-Radierer in Notiz-Apps
    radieren(x, y) { const R0 = 2 * E / Math.max(1, this.s / this.passt); const trifft = s => { const R = R0 + (s.a === 'marker' ? ART.marker.dick * E * .4 : 0); if (x < s.k[0] - R || x > s.k[2] + R || y < s.k[1] - R || y > s.k[3] + R) return false; const p = s.p; if (p.length === 1) return Math.hypot(p[0][0] - x, p[0][1] - y) < R * 1.4; for (let i = 1; i < p.length; i++) { const [a, b] = p[i - 1], [c, d] = p[i], q = (c - a) ** 2 + (d - b) ** 2, t = q ? Math.max(0, Math.min(1, ((x - a) * (c - a) + (y - b) * (d - b)) / q)) : 0; if (Math.hypot(a + t * (c - a) - x, b + t * (d - b) - y) < R) return true; } return false; };
      const raus = this.striche.filter(trifft); if (raus.length) { this.weg.push(...raus); this.striche = this.striche.filter(s => !raus.includes(s)); this.malen(); } this.liveLeer(); this.l.strokeStyle = '#8e8e93'; this.l.lineWidth = 1.5 / this.s; this.l.beginPath(); this.l.arc(x, y, R0, 0, 7); this.l.stroke(); }

    // ---------------- Verlauf und Speichern
    merke(v) { this.verlauf.length = this.stand; this.verlauf.push(v); this.stand++; this.beiAenderung(); }
    tausch(raus, rein) { this.striche = this.striche.filter(s => !raus.includes(s)).concat(rein); this.rand(); this.malen(); this.beiAenderung(); }
    zurueck() { if (!this.stand) return; const v = this.verlauf[--this.stand]; this.tausch(v.da, v.weg); }
    vor() { if (this.stand >= this.verlauf.length) return; const v = this.verlauf[this.stand++]; this.tausch(v.weg, v.da); }
    leeren() { if (!this.striche.length) return; const w = this.striche; this.striche = []; this.y = 1e6; this.rand(); this.merke({ weg: w, da: [] }); this.malen(); }
    neu() { this.striche = []; this.verlauf = []; this.stand = 0; this.s = this.passt; this.rand(); this.malen(); this.beiAenderung(); }
    get daten() { return this.striche.map(s => [s.a, s.f, +s.s, s.p.map(p => [Math.round(p[0] * 10) / 10, Math.round(p[1] * 10) / 10, Math.round(p[2] * 100) / 100])]); }
    set daten(d) { this.striche = d.map(([a, f, s, p]) => fertigen({ a, f, s: !!s, p })); this.rand(); this.malen(); }

    // ---------------- Blätter ins PDF, als scharfe Flächen
    pdf(doc, ab) { const n = Math.max(1, ...this.striche.map(s => Math.floor(s.k[1] / (this.H + LUECKE)) + 1)); for (let i = 0; i < n; i++) { if (i) doc.addPage(); const y = i * (this.H + LUECKE), linien = () => { doc.setDrawColor(185, 195, 211); doc.setLineWidth(.2); this.linien().forEach(([a, b, c, e]) => doc.line(a / E, ab + b / E, c / E, ab + e / E)); };
      for (const s of [...this.striche.filter(s => s.a === 'marker'), null, ...this.striche.filter(s => s.a !== 'marker')]) { if (!s) { linien(); continue; } if (s.k[3] < y || s.k[1] > y + this.H) continue; doc.setFillColor(s.f); const u = s.u.map(q => [q[0] / E, ab + (q[1] - y) / E]); doc.lines(u.slice(1).map((q, k) => [q[0] - u[k][0], q[1] - u[k][1]]), u[0][0], u[0][1], [1, 1], 'F', true); } } }
  };
  window.Stift.FARBEN = FARBEN;
})();
