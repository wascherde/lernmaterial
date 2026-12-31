// Schreiben mit Stift oder eigener Tastatur: Werkzeugleiste (Schreibfeld), Nebenrechnung neben den Aufgaben (NEBEN), Schreibaufgabe mit PDF (SCHREIBEN).
// Das Blatt selbst steckt in stift.js, die Tastatur in tastatur.js. Nichts wird verschickt; der Name steht nur im PDF.
(() => {
  const K = 'stroke="#8E8E93" stroke-width=".9" stroke-linejoin="round"', spitz = (c, k) => `<path d="M6 14v20h12V14z" fill="${k}" ${K}/><path d="M10 14v20M14 14v20" stroke="rgba(0,0,0,.16)" stroke-width=".9"/><path d="M6 14L12 2l6 12q-3-2-6 0-3-2-6 0z" fill="#EBD2AC" ${K}/><path d="M9.6 6.8L12 2l2.4 4.8q-2.4 1-4.8 0z" fill="${c}"/>`;
  const BILD = { fueller: c => `<path d="M6.5 17h11v17h-11z" fill="${c}"/><path d="M12 1.5l5 10.5-1.8 5H8.8L7 12z" fill="#E3E4EA" ${K}/><path d="M12 1.5l1.9 4h-3.8z" fill="${c}"/><path d="M12 6v5" stroke="#6E6E73" stroke-width="1"/><circle cx="12" cy="11.8" r="1.2" fill="#6E6E73"/>`, bleistift: c => spitz(c, '#C9CBD3'), buntstift: c => spitz(c, c), marker: c => `<path d="M5 17h14v17H5z" fill="${c}" ${K}/><path d="M8 10h8l1.5 7h-11z" fill="#3a3a3c"/><path d="M9 10V5l6-3v8z" fill="${c}" ${K}/>`, radierer: () => `<path d="M6 16h12v18H6z" fill="#5B7FC7" ${K}/><path d="M6 16V9q0-4 4-4h4q4 0 4 4v7z" fill="#F4AEB4" ${K}/>` };
  const NAME = { fueller: 'Füller', bleistift: 'Bleistift', buntstift: 'Buntstift', marker: 'Textmarker', radierer: 'Radierer' };
  const svg = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const I = { zur: svg('<path d="M8 5L4 9l4 4M4 9h10a5.5 5.5 0 0 1 0 11H9"/>'), vor: svg('<path d="M16 5l4 4-4 4M20 9H10a5.5 5.5 0 0 0 0 11h5"/>'), leer: svg('<path d="M4.5 7h15M9.5 7V4.500h5V7M6.5 7l.8 12.500h9.400L17.5 7M10.3 11v5M13.7 11v5"/>'), x: svg('<path d="M6 6l12 12M18 6L6 18"/>'), stift: svg('<path d="M4 20l1-4.500L16 4.500a1.8 1.8 0 0 1 2.5 0l1 1a1.8 1.8 0 0 1 0 2.500L8.5 19zM14 6.500l3.5 3.5"/>'), ok: svg('<path d="M5 12.500l4.5 4.500L19 7.5"/>'), raus: svg('<path d="M10 21H2"/><path d="M10 3H7a2 2 0 0 0-2 2v16"/><path d="M14 12h.01"/><path d="M19 21V5a2 2 0 0 0-1.675-1.974l-6.163-1.013A1 1 0 0 0 10 3v18a1 1 0 0 0 1.124.992z"/><path d="M22 21h-3"/>'), gross: svg('<path d="M14 4h6v6M20 4l-7 7M10 20H4v-6M4 20l7-7"/>'), kleiner: svg('<path d="M19 11h-6V5M13 11l7-7M5 13h6v6M11 13l-7 7"/>') };
  const esc = s => String(s).replace(/[&<>"]/g, z => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[z]);

  // ---------------- Farben für Buntstift und Textmarker, ein gemeinsames Fenster
  let farbenBox = null; const farbenZu = () => { if (farbenBox) farbenBox.hidden = true; };
  document.addEventListener('pointerdown', e => { if (!(e.target.closest && e.target.closest('#sf-farben, .sf-stifte'))) farbenZu(); }, true);
  function farbenAuf(b, stift, dann) { if (!farbenBox) { farbenBox = document.createElement('div'); farbenBox.id = 'sf-farben'; farbenBox.setAttribute('role', 'group'); farbenBox.setAttribute('aria-label', 'Farbe'); document.body.append(farbenBox); } const z = b.dataset.z, F = Stift.FARBEN[z], n = Object.keys(F).length;
    farbenBox.innerHTML = Object.entries(F).map(([name, c]) => `<button type="button" data-c="${c}" aria-label="${name}" aria-pressed="${stift.farben[z] === c}"><i style="background:${c}"></i></button>`).join(''); farbenBox.style.gridTemplateColumns = `repeat(${Math.min(5, n)}, 46px)`; farbenBox.hidden = false; const r = b.getBoundingClientRect(), w = farbenBox.offsetWidth; farbenBox.style.top = r.bottom + 8 + 'px'; farbenBox.style.left = Math.max(8, Math.min(innerWidth - w - 8, r.left + r.width / 2 - w / 2)) + 'px';
    farbenBox.onclick = e => { const k = e.target.closest('[data-c]'); if (!k) return; stift.farben[z] = k.dataset.c; farbenZu(); dann(); }; }

  // ---------------- Werkzeuge: Stifte, Rückgängig, Wiederholen, Löschen. aktiv() liefert das Blatt oder die Tastatur
  const werkHtml = stifte => `<div class="sf-werk${stifte.length > 4 ? ' gross' : ''}"><span class="sf-zahl" hidden></span><span class="sf-stifte" data-s="${stifte.join(' ')}"></span><span class="strich"></span><button type="button" data-w="zurueck" aria-label="Rückgängig">${I.zur}</button><button type="button" data-w="vor" aria-label="Wiederholen">${I.vor}</button><button type="button" data-w="leeren" aria-label="Alles löschen">${I.leer}</button></div>`;
  function werkzeuge(box, aktiv) { const st = box.querySelector('.sf-stifte'); let alt = '';
    const malen = () => { const j = aktiv(), blatt = j instanceof Stift; st.hidden = box.querySelector('.strich').hidden = !blatt; if (blatt) { const h = st.dataset.s.split(' ').map(z => `<button type="button" data-z="${z}" aria-label="${NAME[z]}" aria-pressed="${j.werkzeug === z}"><svg viewBox="0 0 24 34" aria-hidden="true">${BILD[z](j.farben[z])}</svg></button>`).join(''); if (h !== alt) st.innerHTML = alt = h; } else farbenZu();
      const aus = (w, x) => box.querySelector(`[data-w=${w}]`).setAttribute('aria-disabled', !!x); aus('zurueck', !j.stand); aus('vor', blatt ? j.stand >= j.verlauf.length : j.stand + 1 >= j.verlauf.length); aus('leeren', blatt ? !j.striche.length : !j.text); };   // nie disabled: siehe echterTipp in index.html
    box.addEventListener('click', e => { const w = e.target.closest('[data-w]'), b = e.target.closest('[data-z]'), j = aktiv(); if (w && w.getAttribute('aria-disabled') !== 'true') j[w.dataset.w](); if (!b) return; const z = b.dataset.z, offen = farbenBox && !farbenBox.hidden && j.werkzeug === z; j.werkzeug = z; farbenZu(); malen(); if (Stift.FARBEN[z] && !offen) farbenAuf(st.querySelector(`[data-z=${z}]`), j, malen); });
    return malen; }

  // ================================================================ Nebenrechnung: Karoblatt, das sich über die Tastatur legt. Die Aufgabe bleibt stehen; Vollbild auf Wunsch
  // Der Stift ist bei jeder Aufgabe da, in allen Fächern
  let feld = null, blatt = null, malen = null, offen = false, benutzt = false, voll = false, weg = 0;
  const papier = () => /deutsch|englisch/.test(document.documentElement.className) ? 'linien' : 'karo';   // Mathematik kariert, Deutsch und Englisch liniert
  // Der Stift-Knopf ist vorerst ausgeblendet (31.12.2026), das Notizblatt bleibt eingebaut. Wieder zeigen: true; zum Prüfen ?stift
  const STIFT = false || new URLSearchParams(location.search).has('stift');
  function knopf() { const l = STIFT && document.querySelector('#app .ladebalken'); if (!l) return null; let k = l.querySelector('.nb-k'); if (!k) { l.insertAdjacentHTML('beforeend', `<button type="button" class="nb-k" aria-label="Nebenrechnung" aria-pressed="false">${I.stift}</button>`); k = l.querySelector('.nb-k'); k.onclick = () => { offen ? zu() : auf(); k.blur(); }; k.addEventListener('keydown', e => e.stopPropagation()); } return k; }
  // Lage: genau auf der Tastatur und genauso groß. Aufgaben ohne Tastatur (Auswahl, Ordnen …) rücken dafür auf ihre Hälfte (data-blatt, aufteilung.css)
  function lage() { if (!offen) return; const q = s => document.querySelector('#app' + s), r = e => e.getBoundingClientRect(), t = [q(' > #block'), q(' > #abc')].find(e => e && !e.hidden), S = feld.style; if (!t) q('').dataset.blatt = 1; let R;
    if (t) R = r(t); else { const a = r(q('')), b = r(q(' > .ladebalken')); if (innerWidth > innerHeight) { const g = Math.max(12, Math.min(22, innerWidth * .018)), x = a.left + (a.width + g) / 2; R = { left: x, top: b.bottom + 12, width: a.right - x, height: a.bottom - b.bottom - 12 }; } else { const h = a.height / 2 - 28; R = { left: a.left, top: a.bottom - h, width: a.width, height: h }; } }
    for (const k of ['left', 'top', 'width', 'height']) S[k] = R[k] + 'px'; }
  function auf() { offen = benutzt = true; voll = false;
    if (feld && feld.dataset.p !== papier()) { feld.remove(); feld = null; }
    if (!feld) { feld = document.createElement('div'); feld.id = 'neben'; feld.dataset.p = papier(); feld.className = 'sf'; feld.innerHTML = `<div class="sf-leiste">${werkHtml(['bleistift', 'fueller', 'buntstift', 'radierer'])}<span class="sf-sp"></span><button type="button" class="sf-rund" data-n="voll"></button><button type="button" class="sf-rund" data-n="zu" aria-label="Nebenrechnung schließen">${I.x}</button></div><div class="sf-flaeche"></div>`; document.body.append(feld);
      blatt = new Stift(feld.querySelector('.sf-flaeche'), { papier: papier(), b: 60, h: 260, mass: Math.min(innerWidth, innerHeight) < 600 ? 1.15 : 1.35, beiAenderung: () => malen && malen() }); malen = werkzeuge(feld.querySelector('.sf-werk'), () => blatt);
      feld.querySelector('[data-n=zu]').onclick = zu; feld.querySelector('[data-n=voll]').onclick = () => { voll = !voll; zeigen(); }; }
    clearTimeout(weg); feld.classList.add('aus'); feld.hidden = false; zeigen(); feld.offsetWidth; feld.classList.remove('aus'); const k = knopf(); if (k) k.setAttribute('aria-pressed', 'true'); malen(); }
  function zeigen() { farbenZu(); const b = feld.querySelector('[data-n=voll]'); b.innerHTML = voll ? I.kleiner : I.gross; b.setAttribute('aria-label', voll ? 'Aufgabe zeigen' : 'Vollbild'); feld.classList.toggle('voll', voll); lage(); NEBEN.gleich(); }
  function zu() { offen = false; farbenZu(); delete document.querySelector('#app').dataset.blatt; if (feld) { feld.classList.remove('voll'); feld.classList.add('aus'); clearTimeout(weg); weg = setTimeout(() => { feld.hidden = true; }, 400); } const k = knopf(); if (k) k.setAttribute('aria-pressed', 'false'); NEBEN.gleich(); }
  document.addEventListener('keydown', e => { if (offen && (e.metaKey || e.ctrlKey) && e.key === 'z') { e.preventDefault(); e.shiftKey ? blatt.vor() : blatt.zurueck(); } });
  addEventListener('resize', () => { if (offen) requestAnimationFrame(lage); });
  const NEBEN = window.NEBEN = {
    gleich: () => {},   // aus index.html: Aufgabe neu einpassen
    aufgabe() { knopf(); benutzt = false; if (blatt) blatt.neu(); if (offen) zu(); },
    schliessen() { if (offen) zu(); }, get benutzt() { return benutzt; }, get offen() { return offen; }, get blatt() { return blatt; }
  };

  // ================================================================ Schreibaufgabe
  // A: { id, fach, name, titel, art, auf, quelle (HTML), check: [Sätze], muster: [Absätze] }; hilfen: zeige, frage(text, tun), zurueckZu, ZURUECK, fertig()
  let logo = null; function logoLaden() { if (logo) return; const b = new Image(); b.onload = async () => { try { await Promise.all([700, 800].map(g => document.fonts.load(`${g} 22px Inter`))); } catch (e) {} const c = document.createElement('canvas'); c.width = 280 * 6; c.height = 56 * 6; const x = c.getContext('2d'); x.scale(6, 6); x.drawImage(b, 0, 0, 56, 56); x.font = '700 22px Inter, sans-serif'; x.fillStyle = '#1a1a1a'; x.fillText('Basistraining', 70, 27); x.font = '800 12px Inter, sans-serif'; let l = 70; [['LERNCAMPUS ', '#2e7fe0'], ['WASCHERDE', '#f2852b']].forEach(([t, f]) => { x.fillStyle = f; for (const z of t) { x.fillText(z, l, 46.4); l += x.measureText(z).width + 1.68; } }); logo = c.toDataURL('image/png'); }; b.src = 'logo.png'; }
  const platz = id => 'bt-schreiben-' + id, lies = id => { try { return JSON.parse(sessionStorage.getItem(platz(id))) || {}; } catch (e) { return {}; } };
  const SCHREIBEN = window.SCHREIBEN = {
    entwurf: id => lies(id),
    start(A, H, weiter) {
      logoLaden(); const alt = lies(A.id), s = { weise: innerWidth < 700 ? 'tippen' : 'stift', ms: 0, ...(alt.titel === A.titel ? alt : {}) }; let zuletzt = 0, spaeter = 0;
      H.zeige(`<div id="schreib" class="sf" data-uebt="120"><div class="sf-leiste"><button type="button" class="sf-rund" data-n="x" aria-label="Beenden">${I.raus}</button><div class="sf-wahl" role="radiogroup" aria-label="Schreiben mit"><button type="button" role="radio" data-m="stift">Stift</button><button type="button" role="radio" data-m="tippen">Tastatur</button></div><button type="button" class="sf-zweit" data-n="auf" aria-expanded="true">Aufgabe</button><span class="sf-sp"></span>${werkHtml(['fueller', 'bleistift', 'buntstift', 'marker', 'radierer'])}<button type="button" class="sf-los" data-n="fertig">Fertig</button></div>
        <div class="sf-haupt"><div class="sf-auf"><h1>${esc(A.name)}</h1><p>${esc(A.auf)}</p>${A.quelle}</div><div class="sf-arbeit"><div class="sf-flaeche"></div><div class="sf-feld"></div><div class="sf-tasten"></div></div></div></div>`);
      STAND.los({ fach: A.fach, id: 'schreiben-' + A.id, name: `${A.name} schreiben` });
      const box = document.getElementById('schreib'), $ = q => box.querySelector(q), da = () => box.isConnected;
      const uhr = () => { const n = Date.now(); if (zuletzt && n - zuletzt < 120000) s.ms += n - zuletzt; zuletzt = n; };   // Schreibzeit: Pausen über zwei Minuten zählen nicht
      const sichern = () => { clearTimeout(spaeter); spaeter = 0; s.titel = A.titel; s.striche = blatt.daten; s.text = tipp.text; try { sessionStorage.setItem(platz(A.id), JSON.stringify(s)); } catch (e) {} };
      const geaendert = () => { uhr(); knoepfe(); clearTimeout(spaeter); spaeter = setTimeout(() => da() && sichern(), 400); };
      const blatt = new Stift($('.sf-flaeche'), { papier: 'linien', beiAenderung: geaendert, beiBeginn: uhr }), tipp = new Tippen($('.sf-feld'), $('.sf-tasten'), { sprache: A.fach === 'englisch' ? 'en' : 'de', beiAenderung: geaendert });
      if (s.striche && s.striche.length) blatt.daten = s.striche; if (s.text) { tipp.text = s.text; tipp.c = s.text.length; tipp.zeige(); }
      const aktiv = () => s.weise === 'stift' ? blatt : tipp, malen = werkzeuge($('.sf-werk'), aktiv);
      function knoepfe() { malen(); const t = s.weise === 'tippen'; $('.sf-zahl').hidden = !t; $('.sf-zahl').textContent = t ? `${tipp.woerter} ${tipp.woerter === 1 ? 'Wort' : 'Wörter'}` : ''; $('[data-n=fertig]').disabled = t ? !tipp.text.trim() : !blatt.striche.length; }
      function weise(w) { s.weise = w; const t = w === 'tippen'; $('.sf-flaeche').hidden = t; $('.sf-feld').hidden = $('.sf-tasten').hidden = !t; box.querySelectorAll('[data-m]').forEach(b => b.setAttribute('aria-checked', b.dataset.m === w)); if (t) tipp.zeige(); knoepfe(); }
      box.addEventListener('click', e => { const m = e.target.closest('[data-m]'), n = e.target.closest('[data-n]'); if (m) return weise(m.dataset.m); if (!n) return;
        if (n.dataset.n === 'auf') { const an = n.getAttribute('aria-expanded') !== 'true'; n.setAttribute('aria-expanded', an); n.style.background = an ? '' : 'var(--ak-hell)'; $('.sf-auf').hidden = !an; }
        else if (n.dataset.n === 'x') { const weg = () => { clearTimeout(spaeter); sessionStorage.removeItem(platz(A.id)); farbenZu(); H.fertig(); }; blatt.striche.length || tipp.text.trim() ? H.frage('Dein Text wird dann gelöscht.', weg) : weg(); }
        else { sichern(); farbenZu(); if (s.weise === 'tippen') STAND.wert('schreiben-' + A.id, tipp.woerter, `${tipp.woerter} ${tipp.woerter === 1 ? 'Wort' : 'Wörter'}`); SCHREIBEN.pruefen(A, H, weiter, s, name => pdf(A, s, blatt, tipp, name)); } });
      const taste = e => { if (!da()) return document.removeEventListener('keydown', taste); if (document.querySelector('dialog[open]')) return; if (s.weise === 'tippen' ? tipp.taste(e) : (e.metaKey || e.ctrlKey) && e.key === 'z' && (e.shiftKey ? blatt.vor() : blatt.zurueck(), true)) { e.preventDefault(); if (document.activeElement) document.activeElement.blur(); } }; document.addEventListener('keydown', taste);
      weise(s.weise);
    },
    // Danach: Checkliste, dann ein Beispiel zum Vergleichen
    pruefen(A, H, weiter, s, bauen) {
      const an = new Set(s.haken || []);
      H.zeige(`<div class="stack">${H.ZURUECK}<div class="card stack"><h1 style="margin:0">Prüfe deinen Text</h1><p class="klein" style="margin:0">Hake ab, was du geschafft hast.</p><ul class="sc-check">${A.check.map((t, i) => `<li><button type="button" role="checkbox" aria-checked="${an.has(i)}" data-i="${i}"><i>${I.ok}</i><span>${esc(t)}</span></button></li>`).join('')}</ul></div>
        <button class="los" id="sc-pdf">PDF teilen</button><button class="zweit" id="sc-weiter">Text ändern</button><button class="zweit" id="sc-bsp">Beispiel ansehen</button><div class="card sc-muster" id="sc-m" hidden><div class="skn">So könnte es aussehen</div>${A.muster.map(t => `<p>${esc(t)}</p>`).join('')}</div>${weiter ? '<button class="zweit" id="sc-neu">Andere Geschichte</button>' : ''}</div>`);
      const $ = q => document.querySelector(q), merken = () => { s.haken = [...an]; try { sessionStorage.setItem(platz(A.id), JSON.stringify(s)); } catch (e) {} };
      H.zurueckZu(() => H.frage('Dein Text wird dann gelöscht.', () => { sessionStorage.removeItem(platz(A.id)); H.fertig(); }));
      $('.sc-check').onclick = e => { const b = e.target.closest('button'); if (!b) return; const i = +b.dataset.i; an.has(i) ? an.delete(i) : an.add(i); b.setAttribute('aria-checked', an.has(i)); merken(); };
      $('#sc-weiter').onclick = () => SCHREIBEN.start(A, H, weiter); $('#sc-bsp').onclick = e => { e.currentTarget.remove(); $('#sc-m').hidden = false; $('#sc-m').scrollIntoView({ behavior: 'smooth', block: 'nearest' }); };
      if (weiter) $('#sc-neu').onclick = () => H.frage('Dein Text wird dann gelöscht.', () => { sessionStorage.removeItem(platz(A.id)); weiter(); });
      $('#sc-pdf').onclick = () => { const d = document.createElement('dialog'); d.className = 'frage'; d.innerHTML = '<h2>PDF teilen</h2><p>Dein Name steht nur im PDF.</p><label for="sc-name">Dein Name</label><input class="sc-name" id="sc-name" autocomplete="off" autocorrect="off" spellcheck="false" enterkeyhint="done"><button class="los" data-w="1">Teilen</button><button class="zweit">Abbrechen</button>'; document.body.append(d); d.addEventListener('close', () => d.remove());
        d.addEventListener('keydown', e => { e.stopPropagation(); if (e.key === 'Enter' && e.target.id === 'sc-name') { e.preventDefault(); d.querySelector('[data-w]').click(); } }); d.onclick = e => { const b = e.target.closest('button'); if (e.target === d || (b && !b.dataset.w)) return d.close(); if (b) { const f = bauen(d.querySelector('input').value.trim()); d.close(); teilen(f); } }; d.showModal(); };
    }
  };
  function pdf(A, s, blatt, tipp, name) {
    const doc = new jspdf.jsPDF({ unit: 'mm', format: 'a4', compress: true }), j = new Date(), min = Math.max(1, Math.round(s.ms / 60000)), AB = 32; (s.weise === 'tippen' ? tipp : blatt).pdf(doc, AB); const n = doc.getNumberOfPages(), wann = j.toLocaleDateString('de-DE', { day: 'numeric', month: 'long', year: 'numeric' }) + ', ' + j.toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' }) + ' Uhr';
    for (let i = 1; i <= n; i++) { doc.setPage(i); if (logo) doc.addImage(logo, 'PNG', 14, 12, 75, 15, 'logo', 'FAST'); doc.setDrawColor(227, 227, 232); doc.setLineWidth(.35); doc.line(14, 31, 196, 31); doc.setTextColor(26); doc.setFont('helvetica', 'bold'); doc.setFontSize(13); doc.text(name || 'Name: ____________________', 196, 16, { align: 'right' }); doc.setFont('helvetica', 'normal'); doc.setFontSize(10); doc.setTextColor(89); doc.text(wann, 196, 21.5, { align: 'right' }); doc.text(`Schreibzeit: ${min} min${n > 1 ? `; Seite ${i} von ${n}` : ''}`, 196, 26.5, { align: 'right' }); }
    return new File([doc.output('blob')], `${A.fach === 'englisch' ? 'Englisch' : 'Deutsch'} - ${A.name} - ${A.titel}${name ? ' - ' + name.replace(/[^\p{L}\d ._-]/gu, '') : ''}.pdf`, { type: 'application/pdf' });
  }
  async function teilen(f) { if (matchMedia('(pointer: coarse)').matches && navigator.canShare && navigator.canShare({ files: [f] })) { try { await navigator.share({ files: [f] }); } catch (e) {} return; } const a = document.createElement('a'); a.href = URL.createObjectURL(f); a.download = f.name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 20000); }
})();
