// „Genau lesen“: Wörter in Silben schwingen, laut lesen, anhören und selbst prüfen. Wörter: lesen_genau_woerter.js, Aufnahmen: ton/lesen
// Stufe 1 bis 3: Jeder Tipp schwingt eine Silbe (Bogen). Stufe 4 und 5: nur noch Farben. Stufe 6: schwarz, die Silben kommen auf Wunsch.
// Eine Runde hat zehn Wörter. Was noch nicht geklappt hat, kommt am Ende noch einmal; es zählt das erste Mal. index.html ruft BT_GENAU.start(hilfen) auf
(() => {
  const N = 10, SPEICHER = 'bt-genau', THEMA = { fach: 'deutsch', id: 'lesen-genau', name: 'Genau lesen' };
  const mix = xs => xs.map(x => [Math.random(), x]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
  const slug = w => w.toLowerCase().replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss');
  let H = null, app = null, M = { stufe: 0, alt: [] }; const $ = s => app.querySelector(s);
  try { M = { ...M, ...JSON.parse(localStorage.getItem(SPEICHER)) }; } catch (e) {} if (!(M.stufe >= 0 && M.stufe < 6)) M.stufe = 0; if (!Array.isArray(M.alt)) M.alt = [];
  const merken = () => { try { localStorage.setItem(SPEICHER, JSON.stringify(M)); } catch (e) {} };
  const TON = typeof Audio === 'function' ? new Audio() : null, ruhe = () => { if (TON) { TON.onended = TON.onerror = null; TON.pause(); } };
  const ziehen = () => { const alle = window.GENAU_WOERTER[M.stufe]; let frei = alle.filter(w => !M.alt.includes(w.join(''))); if (frei.length < N) { M.alt = M.alt.filter(w => !alle.some(x => x.join('') === w)); frei = alle; } const xs = mix(frei).slice(0, N); M.alt.push(...xs.map(w => w.join(''))); merken(); return xs; };
  const BOGEN = '<svg viewBox="0 0 100 24" preserveAspectRatio="none" aria-hidden="true"><path pathLength="1" d="M8 3Q50 34 92 3"/></svg>';

  function runde() {
    const ws = ziehen(), erg = new Map(), nochmal = []; let i = 0, zu = false; const schwingen = M.stufe < 3, schwarz = M.stufe === 5; STAND.los(THEMA);
    H.zeige(`<div class="ladebalken sofort">${H.X}<div class="spur" aria-hidden="true"><div class="gefahren"></div></div></div><div class="lg" data-uebt="45"><p class="lg-auf" id="lg-auf" aria-live="polite"></p><div class="lg-w" id="lg-w"></div></div><div class="lg-fuss" id="lg-f"></div>`, true);
    H.beenden(() => { zu = true; ruhe(); H.heim(); }); H.balken(0, true);
    const knoepfe = xs => { const f = $('#lg-f'); f.className = 'lg-fuss' + (xs.length > 1 ? ' zwei' : ''); f.innerHTML = xs.map(([t, , kl]) => `<button class="${kl || 'los'}">${t}</button>`).join(''); [...f.children].forEach((b, k) => { b.onclick = xs[k][1]; }); };
    // Lange Wörter werden erst kleiner, dann an einer Silbengrenze getrennt
    const passen = () => { const w = $('#lg-w'); if (!w) return; const s = [...w.querySelectorAll('span')]; w.querySelectorAll('i').forEach(x => x.remove()); s.forEach(x => x.classList.remove('tr')); w.style.flexWrap = 'nowrap'; const gr = innerWidth < 700 || innerHeight < 500 ? [54, 46, 40, 34, 30] : [84, 72, 62, 54, 46]; for (const g of gr) { w.style.fontSize = g + 'px'; if (w.scrollWidth <= w.clientWidth + 1) return; }
      // Trennen möglichst in der Mitte, am liebsten nach einem s (Geschwindigkeits-begrenzung)
      const L = s.map(x => x.textContent.length), sum = (a, b) => L.slice(a, b).reduce((x, y) => x + y, 0); let k = 1, gut = 99; for (let j = 1; j < s.length; j++) { const g = Math.max(sum(0, j), sum(j)) - (/s$/.test(s[j - 1].textContent) ? 2 : 0); if (g < gut) { gut = g; k = j; } }
      s[k - 1].classList.add('tr'); s[k - 1].after(document.createElement('i')); w.style.flexWrap = 'wrap'; for (const g of gr) { w.style.fontSize = g + 'px'; if (Math.max(...[[0, k], [k, s.length]].map(([a, b]) => s.slice(a, b).reduce((x, y) => x + y.offsetWidth, 0))) <= w.clientWidth) return; } };
    const wort = () => {
      const zweite = i >= ws.length, w = zweite ? nochmal[i - ws.length] : ws[i]; let n = 0, gehoert = false; $('#lg-f').innerHTML = '';
      $('#lg-w').className = 'lg-w' + (schwarz ? ' schwarz' : schwingen ? ' boegen' : ''); $('#lg-w').innerHTML = w.map((s, k) => `<span class="s${k % 2 + 1}">${s}${BOGEN}</span>`).join(''); $('#lg-w').setAttribute('aria-label', w.join('')); passen();
      const hoeren = danach => { if (!TON) return danach && danach(); ruhe(); const fertig = () => { TON.onended = TON.onerror = null; if (danach && !zu) danach(); }; TON.src = `ton/lesen/${slug(w.join(''))}.mp3`; TON.onended = TON.onerror = fertig; TON.play().catch(fertig); };
      const pruefen = () => { if (gehoert) return; gehoert = true; $('#lg-auf').textContent = 'Hast du es richtig gelesen?'; $('#lg-w').classList.add('tippbar'); $('#lg-w').onclick = () => hoeren(); knoepfe([['Noch üben', () => weiter(false), 'zweit'], ['Richtig', () => weiter(true)]]); };
      const lesen = () => { $('#lg-w').classList.remove('tippbar'); $('#lg-w').onclick = null; $('#lg-auf').textContent = schwingen ? 'Lies jetzt das ganze Wort laut. Höre es dir dann an.' : 'Lies das Wort laut. Höre es dir dann an.'; const h = [`<span class="ic-zeile">${H.ton}<span>Anhören</span></span>`, () => { const b = $('#lg-f .los'); if (b) b.setAttribute('aria-disabled', 'true'); hoeren(pruefen); setTimeout(() => { if (!zu && ($('#lg-f .los') === b)) pruefen(); }, 4000); }];
        knoepfe(schwarz && $('#lg-w').classList.contains('schwarz') ? [['Silben', () => { $('#lg-w').classList.remove('schwarz'); lesen(); }, 'zweit'], h] : [h]); };
      // Schwingen: Jeder Tipp auf das Wort gehört zur nächsten Silbe
      if (schwingen) { $('#lg-auf').textContent = w.length > 1 ? 'Sprich langsam. Tippe bei jeder Silbe auf das Wort.' : 'Sprich das Wort und tippe darauf.'; $('#lg-w').classList.add('tippbar'); let seit = 0; $('#lg-w').onclick = () => { if (performance.now() - seit < 120 || n >= w.length) return; seit = performance.now(); $('#lg-w').querySelectorAll('span')[n++].classList.add('an'); if (n === w.length) { $('#lg-w').onclick = null; setTimeout(() => { if (!zu) lesen(); }, 500); } }; } else lesen();
      const weiter = ok => { ruhe(); if (!zweite) { erg.set(w, ok); STAND.antwort(ok); if (!ok) nochmal.push(w); } i++; H.balken(i / (ws.length + nochmal.length)); if (i < ws.length + nochmal.length) wort(); else ende(); };
    };
    const neu = () => { if ($('#lg-w')) passen(); else removeEventListener('resize', neu); }; addEventListener('resize', neu);
    const ende = () => { zu = true; const r = ws.filter(w => erg.get(w)).length; if (r >= 9 && M.stufe < 5) M.stufe++; else if (r <= 5 && M.stufe > 0) M.stufe--; merken(); STAND.wert(THEMA.id, r);
      H.ergebnis({ titel: THEMA.name, richtig: r, von: N, xs: ws.map(w => ({ name: w.join('\u00ad'), kann: erg.get(w) })), los: runde, zurueck: H.heim }); };
    wort(); if (document.fonts) document.fonts.ready.then(passen);
  }
  window.BT_GENAU = { start(hilfen) { H = hilfen; app = document.getElementById('app'); H.thema('Genau lesen', ''); H.adresse('genau'); runde(); }, slug };
})();
