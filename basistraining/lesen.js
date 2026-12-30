// Lesetraining Deutsch: „Schnell lesen“ (manuell: einzelne Wörter eine Minute lang, automatisch: ein Text läuft im eingestellten Tempo durch, danach Fragen)
// und „Leseverstehen“ (ganzer Text, Fragen, Lesezeit im Verhältnis zur Länge). Wörter: lesen_woerter.js, Texte: lesen_texte.js.
// index.html ruft BT_LESEN.start(art, hilfen) auf; Übungszeit und Ergebnis gehen über stand.js
(() => {
  const DAUER = 60000, MIN = 40, MAX = 600, SPEICHER = 'bt-lesen';
  const THEMA = { woerter: { fach: 'deutsch', id: 'lesen-woerter', name: 'Schnell lesen: Wörter' }, tempo: { fach: 'deutsch', id: 'lesen-tempo', name: 'Schnell lesen: Text' }, text: { fach: 'deutsch', id: 'lesen-text', name: 'Leseverstehen' } };
  const mix = xs => xs.map(x => [Math.random(), x]).sort((a, b) => a[0] - b[0]).map(x => x[1]), zahl = x => x.toLocaleString('de-DE');
  let H = null, app = null, uhr = 0, bild = 0; const $ = s => app.querySelector(s), TEXTE = () => window.LESETEXTE;
  // Einstellung, Stufe und schon gelesene Texte merkt sich das Gerät, damit nicht immer dieselben Texte kommen
  let M = { art: 'manuell', tempo: 100, stufe: 1, alt: [] }; try { M = { ...M, ...JSON.parse(localStorage.getItem(SPEICHER)) }; } catch (e) {}
  M.tempo = Math.max(MIN, Math.min(MAX, Math.round(M.tempo / 10) * 10 || 100)); M.stufe = [1, 2, 3].includes(M.stufe) ? M.stufe : 1; if (!Array.isArray(M.alt)) M.alt = [];
  const merken = () => { try { localStorage.setItem(SPEICHER, JSON.stringify(M)); } catch (e) {} };

  const stopp = () => { clearTimeout(uhr); cancelAnimationFrame(bild); document.removeEventListener('keydown', taste); beiTaste = null; };
  let beiTaste = null; const taste = e => { if (beiTaste && !document.querySelector('dialog[open]') && (e.key === ' ' || e.key === 'Enter') && !e.repeat && !(e.target.closest && e.target.closest('header, .lb-x'))) { e.preventDefault(); beiTaste(); } };
  const zeige = (html, kopf) => { stopp(); H.zeige(html, kopf); };
  // Zeit läuft nur, wenn die Seite zu sehen und die Übersicht (Übungszeit) geschlossen ist
  const uhrwerk = tick => { let t = 0, vor = performance.now(); const f = () => { const n = performance.now(); if (!document.querySelector('dialog[open]')) t += Math.min(n - vor, 120); vor = n; if (tick(t) !== false) bild = requestAnimationFrame(f); }; bild = requestAnimationFrame(f); return () => t; };

  // ---------------- Wörter: jedes zehnte ist ein Schulwort, kein Wort kommt doppelt, bis der ganze Vorrat durch ist
  const topf = {}; const zieh = k => { if (!topf[k] || !topf[k].length) topf[k] = mix(window.WORTSCHATZ[k].split(' ')); return topf[k].pop(); };
  let gezogen = 0; const neuesWort = () => zieh(gezogen++ % 10 === 6 ? 'schule' : 'allgemein');
  // ---------------- Texte: erst alle ungelesenen der Stufe, dann der Nachbarstufen; beide Übungen teilen sich den Vorrat
  const naechsterText = () => { let frei = TEXTE().filter(t => !M.alt.includes(t.titel)); if (!frei.length) { M.alt = M.alt.slice(-3); frei = TEXTE().filter(t => !M.alt.includes(t.titel)); }
    const nah = Math.min(...frei.map(t => Math.abs(t.stufe - M.stufe))), t = mix(frei.filter(t => Math.abs(t.stufe - M.stufe) === nah))[0]; M.alt.push(t.titel); merken(); return t; };
  const woerterVon = t => t.absaetze.join(' ').split(/\s+/);
  const stufeNach = (richtig, n) => { if (richtig === n && M.stufe < 3) M.stufe++; else if (richtig < n / 2 && M.stufe > 1) M.stufe--; merken(); };

  // Tempo mit Minus und Plus, in der Einstellung und nach jedem Text. Gedrückt halten zählt weiter
  const zeichen = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" aria-hidden="true"><path d="${d}"/></svg>`;
  const TEMPO = `<div class="le-tempo"><button id="le-minus" aria-label="Langsamer">${zeichen('M5 12h14')}</button><b aria-live="polite"></b><button id="le-plus" aria-label="Schneller">${zeichen('M5 12h14M12 5v14')}</button></div>`;
  function tempoWahl() {
    const a = $('#le-minus'), b = $('#le-plus'), malen = () => { $('.le-tempo b').textContent = M.tempo; a.disabled = M.tempo <= MIN; b.disabled = M.tempo >= MAX; };
    [[a, -10], [b, 10]].forEach(([k, d]) => { let halt = 0, lang = false; const setz = () => { M.tempo = Math.max(MIN, Math.min(MAX, M.tempo + d)); merken(); malen(); }, aus = () => clearTimeout(halt);
      const weiter = () => { if (!k.isConnected || k.disabled) return; lang = true; setz(); halt = setTimeout(weiter, 110); };
      k.onpointerdown = () => { lang = false; aus(); halt = setTimeout(weiter, 450); }; k.onpointerup = k.onpointerleave = k.onpointercancel = aus; k.oncontextmenu = e => e.preventDefault();
      k.onclick = () => { aus(); if (!lang) setz(); lang = false; }; }); malen();
  }

  // ---------------- Schnell lesen: Einstellung
  function einstellen() {
    H.thema('Schnell lesen', ''); H.adresse('schnell');
    zeige(`<div class="stack">${H.ZURUECK}<div class="card mitte le-k"><h1>Schnell lesen</h1>
      <div class="le-schalter" role="radiogroup" aria-label="Wie wechseln die Wörter?"><button role="radio" id="le-man">Manuell</button><button role="radio" id="le-aut">Automatisch</button></div><div class="le-unter" id="le-unter"></div></div><button class="los" id="le-los">Los geht’s</button></div>`);
    const malen = () => { const m = M.art === 'manuell'; $('#le-man').setAttribute('aria-checked', m); $('#le-aut').setAttribute('aria-checked', !m);
      $('#le-unter').innerHTML = m ? '<p>Einzelne Wörter, eine Minute lang. Tippe, sobald du das Wort gelesen hast.</p>' : `${TEMPO}<p class="klein">Wörter pro Minute</p><p>Ein Text läuft durch. Danach kommen Fragen zum Inhalt.</p>`; if (!m) tempoWahl(); };
    $('#le-man').onclick = () => { M.art = 'manuell'; merken(); malen(); }; $('#le-aut').onclick = () => { M.art = 'auto'; merken(); malen(); }; malen();
    H.zurueckZu(); $('#le-los').onclick = runde;
  }
  const runde = () => M.art === 'manuell' ? manuell() : automatisch(naechsterText());

  // Der mittlere Buchstabe ist farbig und steht immer genau an derselben Stelle, so bleibt das Auge ruhig. Satzzeichen zählen bei der Mitte nicht mit
  function setzeWort(feld, w) { const b = [...w].map((z, i) => /[\p{L}\d]/u.test(z) ? i : -1).filter(i => i >= 0), m = b.length ? b[Math.floor((b.length - 1) / 2)] : 0;
    feld.style.fontSize = ''; feld.innerHTML = `<span>${w.slice(0, m)}</span><b>${w[m]}</b><span>${w.slice(m + 1)}</span>`;
    const [l, , r] = feld.children, halb = Math.max(l.scrollWidth, r.scrollWidth), platz = l.clientWidth; if (halb > platz + 1) feld.style.fontSize = Math.floor(platz / halb * 96) / 100 + 'em'; }
  // Gemeinsamer Bildschirm: 3, 2, 1, dann los(feld, balken). pause: so viele Sekunden ohne Eingabe zählen als Übungszeit
  function lauf(info, pause, los) {
    zeige(`<div class="ladebalken sofort">${H.X}<div class="spur" aria-hidden="true"><div class="gefahren"></div></div></div><button class="le-wort" id="wort" aria-label="Nächstes Wort"><div class="le-mitte" id="le-m"></div></button><div class="le-fuss"><p class="klein">${info}</p></div>`, true);
    H.beenden(einstellen); const feld = $('#le-m'); H.balken(0, true);
    const zaehlen = n => { if (!n) { feld.classList.remove('vorlauf'); $('#wort').dataset.uebt = pause; return los(feld, a => H.balken(a, true)); } feld.classList.add('vorlauf'); setzeWort(feld, String(n)); uhr = setTimeout(() => zaehlen(n - 1), 700); }; zaehlen(3);
  }
  // Manuell: eine Minute lang einzelne Wörter, das Kind tippt weiter. Gezählt wird, was es geschafft hat
  function manuell() {
    let laeuft = false, seit = 0, gelesen = 0, feld = null; const naechstes = () => { setzeWort(feld, neuesWort()); seit = performance.now(); };
    const tipp = () => { if (!laeuft || performance.now() - seit < 180) return; gelesen++; naechstes(); };   // Doppeltipps zählen nicht
    STAND.los(THEMA.woerter);
    lauf('Tippe für das nächste Wort.', 30, (f, balken) => { feld = f; laeuft = true; naechstes(); uhrwerk(t => { balken(t / DAUER); if (t >= DAUER) { manuellEnde(gelesen); return false; } }); });
    $('#wort').onpointerdown = tipp; beiTaste = tipp; document.addEventListener('keydown', taste);
  }
  function manuellEnde(n) {
    STAND.wert('lesen-woerter', n, `${n} ${n === 1 ? 'einzelnes Wort' : 'einzelne Wörter'} in einer Minute`);
    zeige(`<div class="stack">${H.ZURUECK}<div class="card mitte le-k"><div class="le-paar"><div class="le-gross">${n}</div><p class="klein">${n === 1 ? 'einzelnes Wort' : 'einzelne Wörter'} in einer Minute</p></div><p>Einzelne Wörter liest man langsamer als einen Text. Vergleiche die Zahl nur mit deinen anderen Runden.</p></div><button class="los" id="le-w">Noch einmal</button></div>`); H.zurueckZu(einstellen); $('#le-w').onclick = runde;
  }
  // Automatisch: ein ganzer Text läuft Wort für Wort durch, danach kommen Fragen zum Inhalt. Am Satzende steht ein Wort etwas länger, im Schnitt stimmt das eingestellte Tempo
  function automatisch(T) {
    const ws = woerterVon(T), g = ws.map(w => 1 + (/[.!?]["“]?,?$/.test(w) ? .9 : /[,:;–]["“]?$/.test(w) ? .4 : 0) + (w.length > 11 ? .3 : 0)), summe = g.reduce((a, b) => a + b, 0), jeWort = 60000 / M.tempo * ws.length / summe;
    let grenze = 0; const bis = g.map(x => grenze += x * jeWort); STAND.los(THEMA.tempo);
    lauf(`${M.tempo} Wörter pro Minute`, 600, (feld, balken) => { let i = 0; setzeWort(feld, ws[0]);
      uhrwerk(t => { let j = i; while (j < bis.length && t >= bis[j]) j++; balken(t / grenze); if (j >= ws.length) { fragen(T, false, r => automatischEnde(r, T.fragen.length)); return false; } if (j !== i) setzeWort(feld, ws[i = j]); }); });
  }
  function automatischEnde(richtig, n) {
    stufeNach(richtig, n); if (richtig >= .75 * n) STAND.wert('lesen-tempo', M.tempo, `${M.tempo} Wörter pro Minute`);   // als Wert zählt nur ein Tempo, bei dem der Inhalt verstanden wurde
    const t0 = M.tempo; M.tempo = richtig === n ? Math.min(MAX, t0 + 10) : richtig < n / 2 ? Math.max(MIN, t0 - 10) : t0; merken();   // Vorschlag für den nächsten Text, das Kind kann ihn ändern
    zeige(`<div class="stack">${H.ZURUECK}<div class="card mitte le-k"><h1>${richtig} von ${n} Fragen richtig</h1><p>Gelesen mit ${t0} Wörtern pro Minute. ${richtig === n ? t0 < MAX ? 'Du hast alles verstanden. Probiere es schneller.' : 'Du hast alles verstanden. Schneller geht es nicht.' : richtig < n / 2 ? t0 > MIN ? 'Das war noch zu schnell. Lies etwas langsamer.' : 'Versuche es noch einmal in Ruhe.' : 'Du hast viel verstanden. Bleibe bei diesem Tempo.'}</p>
      <div class="le-paar">${TEMPO}<p class="klein">Wörter pro Minute</p></div></div><button class="los" id="le-w">Nächster Text</button></div>`);
    tempoWahl(); H.zurueckZu(einstellen); $('#le-w').onclick = runde;
  }

  // ---------------- Fragen zum Text (beide Übungen). ansehen: Der Text lässt sich noch einmal öffnen, die Zeit dafür zählt zur Lesezeit
  const textHtml = T => `<div class="card le-k" data-uebt="${Math.round(woerterVon(T).length * 1.5)}"><h1>${T.titel}</h1><div class="le-text">${T.absaetze.map(a => `<p>${a}</p>`).join('')}</div></div>`;
  function fragen(T, ansehen, fertig) {
    let i = 0, richtig = 0, extra = 0; const n = T.fragen.length;
    const eine = () => { const [f, r, ...x] = T.fragen[i], wahl = mix([r, ...x]); let zu = false;
      const malen = () => { zeige(`<div class="ladebalken sofort">${H.X}<div class="spur" aria-hidden="true"><div class="gefahren"></div></div></div><div data-uebt="60"><p class="le-frage">${f}</p><div class="le-antw">${wahl.map((a, k) => `<button data-i="${k}">${a}</button>`).join('')}</div></div>${ansehen ? '<button class="zweit" id="le-tx">Text ansehen</button>' : ''}`, true); H.balken(i / n, true); H.beenden(() => { zu = true; ansehen ? textStart() : einstellen(); });
        if (ansehen) $('#le-tx').onclick = () => { if (zu) return; zeige(`<div class="stack">${textHtml(T)}<button class="los" id="le-fr">Zurück zur Frage</button></div>`, true); const zeit = uhrwerk(() => {}); $('#le-fr').onclick = () => { extra += zeit(); malen(); }; };
        $('.le-antw').onclick = e => { const b = e.target.closest('button'); if (!b || zu) return; zu = true; const ok = wahl[+b.dataset.i] === r; STAND.antwort(ok); if (ok) richtig++; else b.classList.add('nein'); $(`.le-antw [data-i="${wahl.indexOf(r)}"]`).classList.add('gut'); H.balken((i + 1) / n);
          uhr = setTimeout(() => ++i < n ? eine() : fertig(richtig, extra), ok ? 950 : 2400); }; }; malen(); };
    eine();
  }

  // ---------------- Leseverstehen: ganzer Text im eigenen Tempo. Gemessen wird die Lesezeit im Verhältnis zur Länge (Zeit für 100 Wörter)
  const dauer = ms => { const s = Math.max(1, Math.round(ms / 1000)), m = Math.floor(s / 60); return m ? `${m}:${String(s % 60).padStart(2, '0')} min` : `${s} s`; };
  function textStart() {
    H.thema('Leseverstehen', ''); H.adresse('text');
    zeige(`<div class="stack">${H.ZURUECK}<div class="card mitte le-k"><h1>Leseverstehen</h1><p>Lies den Text genau. Danach beantwortest du vier Fragen dazu. Deine Lesezeit wird gemessen.</p></div><button class="los" id="le-los">Los geht’s</button></div>`); H.zurueckZu(); $('#le-los').onclick = textLesen;
  }
  function textLesen() {
    const T = naechsterText(); STAND.los(THEMA.text); zeige(`<div class="stack">${H.ZURUECK}${textHtml(T)}<button class="los" id="le-f">Zu den Fragen</button></div>`, true); H.zurueckZu(textStart);
    const zeit = uhrwerk(() => {}); $('#le-f').onclick = () => { const z = zeit(); fragen(T, true, (richtig, extra) => textEnde(T, richtig, z + extra)); };
  }
  function textEnde(T, richtig, zeit) {
    const n = T.fragen.length, w = woerterVon(T).length, zuSchnell = w / zeit * 60000 > 450, je = zeit / w * 100; stufeNach(richtig, n);
    if (!zuSchnell) STAND.wert('lesen-text', Math.round(je / 1000), `100 Wörter in ${dauer(je)}`);
    zeige(`<div class="stack">${H.ZURUECK}<div class="card mitte le-k"><h1>${richtig} von ${n} Fragen richtig</h1>${zuSchnell ? '<p>So schnell kann man den Text kaum lesen. Lies beim nächsten Mal in Ruhe.</p>' : `<p>${richtig === n ? 'Du hast den Text genau verstanden.' : richtig >= n / 2 ? 'Du hast schon viel verstanden.' : 'Lies beim nächsten Mal noch genauer.'}</p>
      <dl class="le-werte"><div><dt>Lesezeit</dt><dd>${dauer(zeit)}</dd></div><div><dt>Länge des Textes</dt><dd>${zahl(w)} Wörter</dd></div><div><dt>Zeit für 100 Wörter</dt><dd>${dauer(je)}</dd></div></dl>`}</div><button class="los" id="le-n">Nächster Text</button></div>`);
    H.zurueckZu(); $('#le-n').onclick = textLesen;
  }
  window.BT_LESEN = { start(art, hilfen) { H = hilfen; app = document.getElementById('app'); art === 'text' ? textStart() : einstellen(); }, setzeWort, woerterVon };
})();
