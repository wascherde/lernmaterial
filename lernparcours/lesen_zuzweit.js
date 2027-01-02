// „Zu zweit“: Zwei Kinder lesen sich denselben Text abwechselnd vor, jedes hat ein eigenes Tablet. Zuerst tauschen beide die Tablets:
// Auf dem Tablet des Kindes, das liest, markiert der Partner die Fehler. So steht das Ergebnis am Ende auf dem eigenen Gerät, ohne dass etwas übertragen wird.
// Gerät 1 zeigt den QR-Code (?lesen=zuzweit&t=Nummer des Textes), Gerät 2 scannt ihn. Jeder liest zweimal, höchstens eine Minute. Alle Anweisungen sprechen das Kind an, das das Gerät gerade hält
(() => {
  const DAUER = 60000, SPEICHER = 'bt-zuzweit', THEMA = { fach: 'deutsch', id: 'lesen-zuzweit', name: 'Zu zweit lesen' };
  let H = null, app = null, T = null, nr = 0, zweites = false, ws = [], erg = [], bild = 0, zu = false; const $ = s => app.querySelector(s), stopp = () => cancelAnimationFrame(bild);
  let M = { stufe: 1, alt: [] }; try { M = { ...M, ...JSON.parse(localStorage.getItem(SPEICHER)) }; } catch (e) {} if (![1, 2, 3].includes(M.stufe)) M.stufe = 1; if (!Array.isArray(M.alt)) M.alt = [];
  const merken = () => { try { localStorage.setItem(SPEICHER, JSON.stringify(M)); } catch (e) {} };
  const TEXTE = () => window.LESETEXTE, waehle = () => { let frei = TEXTE().map((t, i) => i).filter(i => TEXTE()[i].stufe === M.stufe && !M.alt.includes(i)); if (!frei.length) { M.alt = []; frei = TEXTE().map((t, i) => i).filter(i => TEXTE()[i].stufe === M.stufe); } const i = frei[Math.floor(Math.random() * frei.length)]; M.alt.push(i); merken(); return i; };
  // Zwei Tablets wechseln im Bogen die Seite: „Du“ und „Partner“
  const tablet = (x, f, name) => `<g><rect x="${x}" y="34" width="86" height="116" rx="12" fill="#fff" stroke="${f}" stroke-width="5"/><path d="M${x + 18} 60h50M${x + 18} 76h50M${x + 18} 92h34" stroke="#C9C9CF" stroke-width="5" stroke-linecap="round"/><text x="${x + 43}" y="134" text-anchor="middle" font-size="17" font-weight="700" fill="${f}">${name}</text></g>`;
  const TAUSCH = `<svg class="lz-t" viewBox="0 0 280 184" font-family="Inter, sans-serif" role="img" aria-label="Zwei Tablets werden getauscht">${tablet(22, '#123F94', 'Du')}${tablet(172, '#C24E00', 'Partner')}</svg>`;
  const seite = (titel, text, knopf, weiter, mitte = '') => { stopp(); H.zeige(`<div class="stack lc-start erg" data-titel="Zu zweit"><div class="card mitte lc-vor lz-k">${mitte}<h1>${titel}</h1>${text.map(x => `<p>${x}</p>`).join('')}</div><div class="erg-u"><button class="los" id="lz-w">${knopf}</button></div></div>`); $('#lz-w').onclick = weiter; };
  const kopf = () => `<div class="ladebalken sofort">${H.X}<div class="spur" aria-hidden="true"><div class="gefahren"></div></div></div>`;
  const weg = () => { zu = true; stopp(); H.heim(); };
  const teilen = a => a.replace(/(\d) (?=\d{3})/g, '$1\u00a0').split(/ +/);   // „15 000“ ist ein Wort
  const absaetze = wort => { let n = 0; return T.absaetze.map(a => `<p>${teilen(a).map(w => wort(w, n++)).join(' ')}</p>`).join(''); };

  // Gerät 1: Der Partner holt sich denselben Text
  function code() { const link = `${location.origin}${location.pathname}?lesen=zuzweit&t=${nr + 1}`; stopp();
    H.zeige(`<div class="stack lc-start" data-titel="Zu zweit"><div class="card mitte lc-vor lz-k"><h1>Hol deinen Partner dazu</h1><div class="lz-q">${H.qr(link)}</div><p>Dein Partner scannt den Code mit der Kamera. Dann habt ihr beide denselben Text.</p></div><button class="los" id="lz-w">Bereit</button></div>`);
    H.zurueckZu(H.heim); $('#lz-w').onclick = () => tauschen(); }
  function tauschen() { seite('Tauscht jetzt eure Tablets', ['Gib dein Tablet deinem Partner. Du bekommst seins.', 'So kann jeder die Fehler vom anderen markieren.'], 'Wir haben getauscht', () => schritt(0), TAUSCH); }
  // Gerät 1 markiert zuerst, Gerät 2 wird zuerst vorgelesen. Danach wechselt es sich ab
  const schritt = k => { const markieren = k % 2 === (zweites ? 1 : 0), r = Math.floor(k / 2); if (k === 4) return zurueckTauschen(); return markieren ? vorMarkieren(k, r) : vorlesen(k, r); };
  function vorlesen(k, r) { stopp(); H.zeige(`${kopf()}<div class="lz-rolle"><b>Du liest jetzt laut vor.</b> Dein Partner hört zu und startet die Zeit.</div><div class="lz-text" data-uebt="90"><h1>${T.titel}</h1><div class="le-text">${absaetze(w => w)}</div></div><div class="lg-fuss"><button class="los" id="lz-w">Ich bin fertig</button></div>`, true); H.beenden(weg); H.balken(k / 4, true); $('#lz-w').onclick = () => schritt(k + 1); }
  function vorMarkieren(k, r) { seite(r ? 'Noch einmal' : 'Du hörst jetzt zu', [r ? 'Dein Partner liest denselben Text noch einmal. Schafft er mehr?' : 'Dein Partner liest laut vor. Tippe auf jedes Wort, das er falsch liest oder auslässt.', 'Tippe auf „Los“, wenn er anfängt. Nach einer Minute ist Schluss.'], 'Los', () => markieren(k, r)); }
  function markieren(k, r) {
    const falsch = new Set(); let zeit = 0, davor = performance.now(), letztes = -1, phase = 'lesen'; stopp();
    H.zeige(`${kopf()}<div class="lz-rolle" id="lz-r" aria-live="polite"><b>Tippe auf falsche Wörter.</b></div><div class="lz-text markieren" data-uebt="90"><h1>${T.titel}</h1><div class="le-text" id="lz-t">${absaetze((w, i) => `<button type="button" data-i="${i}">${w}</button>`)}</div></div><div class="lg-fuss"><button class="los" id="lz-w">Fertig gelesen</button></div>`, true);
    H.beenden(weg); H.balken(0, true); const t = $('#lz-t'), k0 = $('#lz-w'), b = i => t.querySelector(`[data-i="${i}"]`);
    const fertig = () => { stopp(); const n = letztes + 1, f = [...falsch].filter(i => i <= letztes); erg[r] = { n, f: f.length, tempo: Math.round((n - f.length) / Math.max(zeit, 5000) * 60000) }; ueben(k, r, [...new Set(f.sort((x, y) => x - y).map(i => ws[i].replace(/^[^\p{L}\d]+|[^\p{L}\d]+$/gu, '')))]); };
    k0.onclick = () => { if (phase === 'lesen') { letztes = ws.length - 1; fertig(); } else if (letztes >= 0) fertig(); };
    t.onclick = e => { const x = e.target.closest('button'); if (!x) return; const i = +x.dataset.i; if (phase === 'lesen') { falsch.has(i) ? falsch.delete(i) : falsch.add(i); x.classList.toggle('x'); } else { if (letztes >= 0) b(letztes).classList.remove('bis'); letztes = i; x.classList.add('bis'); [...t.querySelectorAll('button')].forEach(y => y.classList.toggle('aus', +y.dataset.i > i)); k0.setAttribute('aria-disabled', 'false'); } };
    const tick = () => { const n = performance.now(); if (!document.querySelector('dialog[open]')) zeit += Math.min(n - davor, 120); davor = n; H.balken(zeit / DAUER, true); if (zeit >= DAUER) { zeit = DAUER; phase = 'ende'; $('#lz-r').innerHTML = '<b>Stopp! Die Minute ist um.</b> Tippe auf das letzte Wort, das dein Partner gelesen hat.'; k0.textContent = 'Weiter'; k0.setAttribute('aria-disabled', 'true'); return; } bild = requestAnimationFrame(tick); }; bild = requestAnimationFrame(tick); }
  // Falsch gelesene Wörter üben beide gleich zusammen
  function ueben(k, r, fs) { const e = erg[r]; seite(`${e.n} Wörter, ${e.f === 0 ? 'kein Fehler' : e.f === 1 ? 'ein Fehler' : e.f + ' Fehler'}`, [fs.length ? 'Zeige deinem Partner diese Wörter. Lest sie zusammen noch einmal.' : 'Sag deinem Partner, was er gut gemacht hat.'], 'Weiter', () => schritt(k + 1)); if (fs.length) $('.lz-k').insertAdjacentHTML('beforeend', `<div class="lz-w">${fs.slice(0, 12).map(w => `<span>${w}</span>`).join('')}</div>`); }
  function zurueckTauschen() { seite('Tauscht eure Tablets zurück', ['Jeder bekommt wieder sein eigenes Tablet. Darauf steht dein Ergebnis.'], 'Ergebnis ansehen', ende, TAUSCH); }
  function ende() { const [a, b] = erg, fehler = b.n ? b.f / b.n : 1; M.stufe = fehler <= .02 && b.tempo >= 110 ? Math.min(3, M.stufe + 1) : fehler > .1 ? Math.max(1, M.stufe - 1) : M.stufe; merken(); STAND.wert(THEMA.id, b.tempo);
    H.ergebnis({ titel: 'Zu zweit', tabelle: [['', 'Runde 1', 'Runde 2'], ['Gelesene Wörter', a.n, b.n], ['Fehler', a.f, b.f], ['Richtig pro Minute', a.tempo, b.tempo]], los: () => start(), zurueck: H.heim }); }
  function start(t) { zu = false; erg = []; zweites = t >= 0; nr = zweites ? t : waehle(); T = TEXTE()[nr]; ws = T.absaetze.flatMap(teilen); STAND.los(THEMA); H.adresse(zweites ? `zuzweit&t=${nr + 1}` : 'zuzweit'); if (!zweites) return code();
    seite('Du liest mit einem Partner', [`Euer Text heißt „${T.titel}“.`, 'Warte, bis dein Partner auch bereit ist.'], 'Bereit', () => tauschen()); H.zurueckZu(H.heim); }
  // t: Nummer des Textes auf dem zweiten Gerät (ab 0), sonst beginnt hier das erste Gerät
  window.BT_ZUZWEIT = { start(hilfen, t) { H = hilfen; app = document.getElementById('app'); H.thema('Zu zweit lesen', ''); start(Number.isInteger(t) && TEXTE()[t] ? t : undefined); } };
})();
