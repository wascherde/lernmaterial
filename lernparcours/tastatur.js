// Eigenes Textfeld mit eigener Tastatur: Das Gerät sieht kein Eingabefeld, deshalb gibt es keine Autokorrektur, keine Vorschläge und keine roten Linien.
// Angeschlossene Tastaturen gehen auch, jede Taste kommt unverändert an.
(() => {
  const ABC = ['qwertzuiopü', 'asdfghjklöä', 'yxcvbnmß'], ZEICHEN = ['1234567890', '-–:;()„“"\'', '!?€&%+=/'];
  const svg = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const I = { hoch: svg('<path d="M12 4l8 8.500h-4.200V19H8.200v-6.500H4z"/>'), weg: svg('<path d="M9 5h11a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H9l-6-7z"/><path d="M12.500 9.500l5 5M17.500 9.500l-5 5"/>'), neu: svg('<path d="M20 6v6a2 2 0 0 1-2 2H5M9 10l-4 4 4 4"/>') };
  // Die eine Tastatur für alle Fächer: vier Reihen, mit Umlauten, Leertaste und Satzzeichen, „123“ wechselt zu Zahlen und Zeichen. Auch index.html (abcHtml) nimmt sie von hier
  const tasten = (seite = 'abc', gross = 0, ohneNeu = true) => { const abc = seite === 'abc', R = abc ? ABC : ZEICHEN, k = z => `<button type="button" data-t="${z === '"' ? '&quot;' : z}">${gross && abc && z !== 'ß' ? z.toUpperCase() : z}</button>`;
    return `<div>${[...R[0]].map(k).join('')}</div><div>${[...R[1]].map(k).join('')}</div><div>${abc ? `<button type="button" data-t="hoch" class="s br gr${gross ? ' an' : ''}${gross > 1 ? ' fest' : ''}" aria-label="Großbuchstaben">${I.hoch}</button>` : ''}${[...R[2]].map(k).join('')}<button type="button" data-t="weg" class="s br del" aria-label="Löschen">${I.weg}</button></div>
        <div><button type="button" data-t="seite" class="s br">${abc ? '123' : 'ABC'}</button>${k(',')}<button type="button" data-t=" " class="leer" aria-label="Leerzeichen"></button>${k('.')}${k('?')}${ohneNeu ? '' : `<button type="button" data-t="neu" class="s br" aria-label="Neue Zeile">${I.neu}</button>`}</div>`; };
  window.Tippen = class {
    constructor(feld, tasten, { ohneNeu = false, beiAenderung = () => {} }) { Object.assign(this, { feld, tasten, ohneNeu, beiAenderung, text: '', c: 0, gross: 0, seite: 'abc', verlauf: [], stand: 0, wann: 0 });
      feld.innerHTML = '<div class="blatt-t"></div>'; this.t = feld.firstChild; feld.addEventListener('click', e => { this.c = this.stelle(e.clientX, e.clientY); this.zeige(); });
      ['touchstart', 'contextmenu', 'selectstart'].forEach(n => tasten.addEventListener(n, e => e.preventDefault(), { passive: false }));
      tasten.addEventListener('pointerdown', e => { const b = e.target.closest('[data-t]'); if (!b) return; e.preventDefault(); this.druck(b); }); ['pointerup', 'pointercancel', 'pointerleave'].forEach(n => tasten.addEventListener(n, () => { clearTimeout(this.halten); }));
      this.bauen(); this.zeige(); }
    bauen() { this.tasten.innerHTML = tasten(this.seite, this.gross, this.ohneNeu);
      [...this.tasten.children].forEach(z => { z.style.gridTemplateColumns = [...z.children].map(b => `minmax(0, ${b.classList.contains('leer') ? 6 : b.classList.contains('br') ? 1.45 : 1}fr)`).join(' '); }); }
    druck(b) { const t = b.dataset.t; b.classList.add('ge'); setTimeout(() => b.classList.remove('ge'), 110);
      if (t === 'hoch') { const n = performance.now(); this.gross = this.gross === 1 && n - this.wannHoch < 350 ? 2 : this.gross ? 0 : 1; this.wannHoch = n; return this.bauen(); }
      if (t === 'seite') { this.seite = this.seite === 'abc' ? '123' : 'abc'; return this.bauen(); }
      if (t === 'weg') { let n = 0; const los = () => { this.weg(n > 14); n++; this.halten = setTimeout(los, n === 1 ? 420 : n > 14 ? 150 : 65); }; clearTimeout(this.halten); return los(); }
      if (t === 'neu') return this.ein('\n'); const z = this.gross && this.seite === 'abc' && t !== 'ß' ? t.toUpperCase() : t; this.ein(z); if (this.gross === 1 && t.length === 1 && /\p{L}/u.test(t)) { this.gross = 0; this.bauen(); } if (this.seite === '123' && (t === ' ' || t === "'")) { this.seite = 'abc'; this.bauen(); } }
    merke(neuer) { const n = performance.now(); if (neuer || n - this.wann > 1200) { this.verlauf.length = this.stand; this.verlauf.push([this.text, this.c]); this.stand++; } this.wann = n; }
    ein(z) { this.merke(/\s/.test(z)); this.verlauf.length = this.stand; this.text = this.text.slice(0, this.c) + z + this.text.slice(this.c); this.c += z.length; this.zeige(true); }
    weg(wort) { if (!this.c) return; this.merke(wort); this.verlauf.length = this.stand; const n = wort ? (this.text.slice(0, this.c).match(/\S*\s*$/)[0].length || 1) : 1; this.text = this.text.slice(0, this.c - n) + this.text.slice(this.c); this.c -= n; this.zeige(true); }
    zurueck() { if (!this.stand) return; const j = [this.text, this.c]; if (this.stand === this.verlauf.length) this.verlauf.push(j); [this.text, this.c] = this.verlauf[--this.stand]; this.wann = 0; this.zeige(true); }
    vor() { if (this.stand + 1 >= this.verlauf.length) return; [this.text, this.c] = this.verlauf[++this.stand]; this.wann = 0; this.zeige(true); }
    leeren() { if (!this.text) return; this.merke(true); this.verlauf.length = this.stand; this.text = ''; this.c = 0; this.zeige(true); }
    get woerter() { return (this.text.match(/[\p{L}\d][\p{L}\d'’-]*/gu) || []).length; }
    zeige(geaendert) { const { t, text, c } = this; t.replaceChildren(document.createTextNode(text.slice(0, c)), Object.assign(document.createElement('i'), { className: 'marke' }), document.createTextNode(text.slice(c) + '\u200b'));
      const m = t.children[0].getBoundingClientRect(), f = this.feld.getBoundingClientRect(); if (m.bottom > f.bottom - 16) this.feld.scrollTop += m.bottom - f.bottom + 28; else if (m.top < f.top + 8) this.feld.scrollTop -= f.top - m.top + 20; if (geaendert) this.beiAenderung(); }
    stelle(x, y) { const n = [this.t.childNodes[0], this.t.childNodes[2]], r = document.createRange(); let best = [1e9, 0]; n.forEach((k, j) => { const L = j ? k.length - 1 : k.length; for (let i = 0; i < L; i++) { r.setStart(k, i); r.setEnd(k, i + 1); const q = [...r.getClientRects()].pop(); if (!q) continue; const dy = y < q.top ? q.top - y : y > q.bottom ? y - q.bottom : 0, o = (j ? this.c : 0) + i, umbruch = k.data[i] === '\n'; [[q.left, o], ...(umbruch ? [] : [[q.right, o + 1]])].forEach(([a, p]) => { const d = dy * 1000 + Math.abs(x - a); if (d < best[0]) best = [d, p]; }); } });
      const ende = n[1]; r.setStart(ende, ende.length - 1); r.setEnd(ende, ende.length); const q = r.getBoundingClientRect(); if (y > q.top && (!this.text || (y > q.bottom || (this.text.endsWith('\n') && y >= q.top)))) return this.text.length; return best[0] < 1e9 ? best[1] : this.text.length; }
    // Angeschlossene Tastatur: true, wenn die Taste verarbeitet wurde
    taste(e) { if ((e.metaKey || e.ctrlKey) && !e.altKey) { if (e.key === 'z') { e.shiftKey ? this.vor() : this.zurueck(); return true; } return false; } const k = e.key;
      if (k === 'Dead') { this.tot = e.code === 'Equal' ? (e.shiftKey ? '\u0300' : '\u0301') : '\u0302'; return true; }
      if (k.length === 1) { this.ein(this.tot ? (k + this.tot).normalize('NFC') : k); this.tot = ''; return true; }
      if (k === 'Backspace') this.weg(e.altKey); else if (k === 'Enter') this.ein('\n'); else if (k === 'ArrowLeft') { this.c = Math.max(0, this.c - 1); this.zeige(); } else if (k === 'ArrowRight') { this.c = Math.min(this.text.length, this.c + 1); this.zeige(); }
      else if (k === 'ArrowUp' || k === 'ArrowDown') { const m = this.t.children[0].getBoundingClientRect(); this.c = this.stelle(m.left, k === 'ArrowUp' ? m.top - 12 : m.bottom + 12); this.zeige(); } else return false; return true; }
    pdf(doc, ab) { doc.setFont('helvetica', 'normal'); doc.setFontSize(13); doc.setTextColor(26); let y = ab + 12; this.text.split('\n').forEach(a => { (a ? doc.splitTextToSize(a, 178) : ['']).forEach(z => { if (y > 280) { doc.addPage(); y = ab + 12; } doc.text(z, 14, y); y += 8; }); }); }
  };
  Tippen.reihen = tasten;
})();
