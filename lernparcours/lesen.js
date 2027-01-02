// Lesetraining Deutsch: „Flüssig lesen“ (Wörter, einzelne Sätze oder ganze Texte; manuell tippt das Kind weiter, automatisch läuft alles im eingestellten Tempo.
// Wörter und Sätze dauern eine Minute, ein Text läuft ganz durch und danach kommen Fragen) und „Leseverstehen“ („Längere Texte“: ganzer Text, Fragen, Lesezeit im Verhältnis zur Länge).
// „Kurze Texte“ (lesen_kurz.js): erst nach der Überschrift vermuten, dann lesen (schwierige Wörter lassen sich antippen), dann drei Fragen.
// Wörter: lesen_woerter.js, Sätze: lesen_saetze.js, Texte: lesen_texte.js. Dazu gehören lesen_genau.js, lesen_zuzweit.js und das Thema „Lesestrategien“ (themen_lesen.js)
// index.html ruft BT_LESEN.start(art, hilfen) auf; Übungszeit und Ergebnis gehen über stand.js
(() => {
  const DAUER = 60000, MIN = 40, MAX = 600, SPEICHER = 'bt-lesen';
  const THEMA = { woerter: { fach: 'deutsch', id: 'lesen-woerter', name: 'Flüssig lesen: Wörter' }, saetze: { fach: 'deutsch', id: 'lesen-saetze', name: 'Flüssig lesen: Sätze' }, tippen: { fach: 'deutsch', id: 'lesen-tippen', name: 'Flüssig lesen: Text manuell' }, tempo: { fach: 'deutsch', id: 'lesen-tempo', name: 'Flüssig lesen: Text' }, text: { fach: 'deutsch', id: 'lesen-text', name: 'Längere Texte' }, kurz: { fach: 'deutsch', id: 'lesen-kurz', name: 'Kurze Texte' } };
  const mix = xs => xs.map(x => [Math.random(), x]).sort((a, b) => a[0] - b[0]).map(x => x[1]), zahl = x => x.toLocaleString('de-DE');
  let H = null, app = null, uhr = 0, bild = 0; const $ = s => app.querySelector(s), TEXTE = () => window.LESETEXTE;
  // Einstellung, Stufe und schon gelesene Texte merkt sich das Gerät, damit nicht immer dieselben Texte kommen
  let M = { art: 'manuell', tempo: 100, stufe: 1, alt: [] }; try { M = { ...M, ...JSON.parse(localStorage.getItem(SPEICHER)) }; } catch (e) {}
  if (!['woerter', 'saetze', 'texte'].includes(M.was)) M.was = M.art === 'auto' ? 'texte' : 'woerter';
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
  const saetze = []; const neuerSatz = () => { if (!saetze.length) saetze.push(...mix(window.LESESAETZE)); return saetze.pop().split(' '); };   // auch hier kommt jeder Satz einmal dran, bevor sich etwas wiederholt
  // ---------------- Texte: erst alle ungelesenen der Stufe, dann der Nachbarstufen; beide Übungen teilen sich den Vorrat
  const naechsterText = () => { let frei = TEXTE().filter(t => !M.alt.includes(t.titel)); if (!frei.length) { M.alt = M.alt.slice(-3); frei = TEXTE().filter(t => !M.alt.includes(t.titel)); }
    const nah = Math.min(...frei.map(t => Math.abs(t.stufe - M.stufe))), t = mix(frei.filter(t => Math.abs(t.stufe - M.stufe) === nah))[0]; M.alt.push(t.titel); merken(); return t; };
  const woerterVon = t => t.absaetze.join(' ').split(/\s+/);
  const stufeNach = (richtig, n) => { if (richtig === n && M.stufe < 3) M.stufe++; else if (richtig < n / 2 && M.stufe > 1) M.stufe--; merken(); };

  // Tempo mit Minus und Plus, in der Einstellung und nach jedem Text. Gedrückt halten zählt weiter
  const zeichen = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" aria-hidden="true"><path d="${d}"/></svg>`;
  const TEMPO = `<div class="le-tempo"><button id="le-minus" aria-label="Langsamer">${zeichen('M5 12h14')}</button><b aria-live="polite"></b><button id="le-plus" aria-label="Schneller">${zeichen('M5 12h14M12 5v14')}</button></div>`;
  function tempoWahl() {
    const a = $('#le-minus'), b = $('#le-plus'), malen = () => { $('.le-tempo b').textContent = M.tempo; a.setAttribute('aria-disabled', M.tempo <= MIN); b.setAttribute('aria-disabled', M.tempo >= MAX); };
    [[a, -10], [b, 10]].forEach(([k, d]) => { let halt = 0, lang = false; const setz = () => { M.tempo = Math.max(MIN, Math.min(MAX, M.tempo + d)); merken(); malen(); }, aus = () => clearTimeout(halt);
      const weiter = () => { if (!k.isConnected || k.getAttribute('aria-disabled') === 'true') return; lang = true; setz(); halt = setTimeout(weiter, 110); };
      k.onpointerdown = () => { lang = false; aus(); halt = setTimeout(weiter, 450); }; k.onpointerup = k.onpointerleave = k.onpointercancel = aus; k.oncontextmenu = e => e.preventDefault();
      k.onclick = () => { aus(); if (!lang) setz(); lang = false; }; }); malen();
  }

  // Was gelesen wird und wie es weitergeht, fragt das Gespräch (index.html, lesenVor). einstellen und textStart führen dorthin zurück
  const einstellen = () => { stopp(); H.heim('lesen'); }, textStart = () => { stopp(); H.heim('text'); }, kurzStart = () => { stopp(); H.heim('kurz'); };
  const runde = () => M.was === 'texte' ? (M.art === 'auto' ? automatisch : textTippen)(naechsterText()) : M.art === 'auto' ? minuteAuto() : manuell();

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
  // Manuell: Das Kind tippt weiter. weiter() liefert das nächste Wort oder nichts, wenn Schluss ist. schluss(zeit) kommt nach dem letzten Wort
  function tippen(info, weiter, tick, schluss) {
    let laeuft = false, seit = 0, gelesen = 0, feld = null, zeit = null; const naechstes = () => { const w = weiter(); if (w === undefined) { laeuft = false; return schluss(zeit()); } setzeWort(feld, w); seit = performance.now(); };
    const tipp = () => { if (!laeuft || performance.now() - seit < 180) return; gelesen++; naechstes(); };   // Doppeltipps zählen nicht
    lauf(info, 30, (f, balken) => { feld = f; laeuft = true; naechstes(); zeit = uhrwerk(t => tick(t, gelesen, balken)); });
    $('#wort').onpointerdown = tipp; beiTaste = tipp; document.addEventListener('keydown', taste);
  }
  const TIPPE = 'Tippe für das nächste Wort.';
  // Wörter und Sätze manuell: eine Minute lang. Gezählt wird, was das Kind geschafft hat
  function manuell() {
    let satz = []; const wort = M.was === 'woerter' ? neuesWort : () => { if (!satz.length) satz = neuerSatz(); return satz.shift(); };
    STAND.los(THEMA[M.was]); tippen(TIPPE, wort, (t, n, balken) => { balken(t / DAUER); if (t >= DAUER) { manuellEnde(n); return false; } });
  }
  // Ergebnis wie überall (index.html, ergebnisSeite)
  const fertig = x => { stopp(); H.ergebnis({ titel: 'Flüssig lesen', los: runde, zurueck: einstellen, ...x }); };
  const fragenHtml = as => H.genau(as.map(a => ['', a.f, a.a, a.r, a.ok]));
  const werte = xs => `<dl class="le-werte" style="margin:0">${xs.map(([n, w]) => `<div><dt>${n}</dt><dd>${w}</dd></div>`).join('')}</dl>`;
  const tempoHtml = () => `<div class="le-paar">${TEMPO}<p class="klein" style="margin:0">Wörter pro Minute</p></div>`;
  function manuellEnde(n) {
    STAND.wert(THEMA[M.was].id, n);
    fertig({ kopf: `${n} ${n === 1 ? 'Wort' : 'Wörter'} pro Minute` });
  }
  // Text manuell: Das Kind tippt sich durch den ganzen Text, danach kommen Fragen
  function textTippen(T) {
    const ws = woerterVon(T); let i = 0; STAND.los(THEMA.tippen);
    tippen(TIPPE, () => ws[i++], (t, n, balken) => { balken(n / ws.length); }, zeit => fragen(T, einstellen, (r, as) => { const tempo = Math.round(ws.length / zeit * 60000), n = T.fragen.length; stufeNach(r, n); if (r >= .75 * n) STAND.wert('lesen-tippen', tempo);
      fertig({ richtig: r, von: n, genau: werte([['Tempo', `${tempo} Wörter pro Minute`]]) + fragenHtml(as) }); }));
  }
  // Automatisch: Die Wörter wechseln von selbst. Am Satzende steht ein Wort etwas länger, im Schnitt stimmt das eingestellte Tempo
  function laufband(ws, schluss) {
    const g = ws.map(w => 1 + (/[.!?]["“]?,?$/.test(w) ? .9 : /[,:;–]["“]?$/.test(w) ? .4 : 0) + (w.length > 11 ? .3 : 0)), summe = g.reduce((a, b) => a + b, 0), jeWort = 60000 / M.tempo * ws.length / summe;
    let grenze = 0; const bis = g.map(x => grenze += x * jeWort);
    lauf(`${M.tempo} Wörter pro Minute`, 600, (feld, balken) => { let i = 0; setzeWort(feld, ws[0]);
      uhrwerk(t => { let j = i; while (j < bis.length && t >= bis[j]) j++; balken(t / grenze); if (j >= ws.length) { schluss(); return false; } if (j !== i) setzeWort(feld, ws[i = j]); }); });
  }
  // Wörter und Sätze automatisch: etwa eine Minute. Ob das Kind mitgekommen ist, weiß nur das Kind selbst, darum gibt es hier keinen Messwert
  function minuteAuto() {
    const ws = []; while (ws.length < M.tempo) ws.push(...(M.was === 'woerter' ? [neuesWort()] : neuerSatz())); STAND.los(THEMA[M.was]);
    laufband(ws, () => { fertig({ kopf: `${M.tempo} Wörter pro Minute`, genau: tempoHtml() }); tempoWahl(); });
  }
  // Text automatisch: Ein ganzer Text läuft durch, danach kommen Fragen zum Inhalt
  function automatisch(T) { STAND.los(THEMA.tempo); laufband(woerterVon(T), () => fragen(T, einstellen, (r, as) => automatischEnde(r, T.fragen.length, as))); }
  function automatischEnde(richtig, n, as) {
    stufeNach(richtig, n); if (richtig >= .75 * n) STAND.wert('lesen-tempo', M.tempo);   // als Wert zählt nur ein Tempo, bei dem der Inhalt verstanden wurde
    const t0 = M.tempo; M.tempo = richtig === n ? Math.min(MAX, t0 + 10) : richtig < n / 2 ? Math.max(MIN, t0 - 10) : t0; merken();   // Vorschlag für den nächsten Text, das Kind kann ihn ändern
    fertig({ richtig, von: n, genau: tempoHtml() + fragenHtml(as) }); tempoWahl();
  }

  // ---------------- Fragen zum Text (beide Übungen). Der Text ist dabei nicht mehr zu sehen. zurueck: wohin „Beenden“ führt
  const textHtml = T => `<div class="card le-k" data-uebt="${Math.round(woerterVon(T).length * 1.5)}"><h1>${T.titel}</h1><div class="le-text">${T.absaetze.map(a => `<p>${a}</p>`).join('')}</div></div>`;
  function fragen(T, zurueck, fertig) {
    let i = 0, richtig = 0; const n = T.fragen.length, as = [];
    const eine = () => { const [f, r, ...x] = T.fragen[i], wahl = mix([r, ...x]); let zu = false;
      const malen = () => { zeige(H.seite, true); app.dataset.l = 'wahl'; $('.buehne').dataset.uebt = 60; $('#aufgabe').hidden = $('#block').hidden = true; if ($('#abc')) $('#abc').hidden = true;
        $('#auftrag').innerHTML = `<span>${f}</span>`;
        const w = $('#wahl'), okb = $('#ord-ok button'); w.hidden = false; w.className = 'antw' + (Math.max(...wahl.map(x => x.length)) > 24 ? ' saetze' : ''); w.style.cssText = `--n:${wahl.length}`; w.innerHTML = wahl.map((a, k) => `<button data-i="${k}" aria-pressed="false">${a}</button>`).join('');
        H.einpassen(); H.balken(i / n, true); H.beenden(() => { zu = true; zurueck(); });
        // Antippen wählt, das Häkchen prüft. Nach einer falschen Antwort steht die richtige da, bis das Kind auf den Pfeil tippt
        w.onclick = e => { const b = e.target.closest('button'); if (!b || zu) return; const an = b.classList.contains('an'); w.querySelectorAll('button').forEach(x => { const y = x === b && !an; x.classList.toggle('an', y); x.setAttribute('aria-pressed', y); }); okb.setAttribute('aria-disabled', an); };
        const weiter = () => ++i < n ? eine() : fertig(richtig, as); let pfeil = false;
        okb.onclick = () => { if (pfeil) return weiter(); const b = w.querySelector('.an'); if (!b || zu) return; zu = true; b.classList.remove('an'); const ok = wahl[+b.dataset.i] === r; as.push({ f, r, a: wahl[+b.dataset.i], ok }); STAND.antwort(ok); if (ok) richtig++; else b.classList.add('schlecht'); w.querySelector(`[data-i="${wahl.indexOf(r)}"]`).classList.add('gut'); H.balken((i + 1) / n);
          if (ok) uhr = setTimeout(weiter, 950); else { pfeil = true; H.okPfeil(true); } }; }; malen(); };
    eine();
  }

  // ---------------- Leseverstehen: ganzer Text im eigenen Tempo. Gemessen wird die Lesezeit im Verhältnis zur Länge (Zeit für 100 Wörter)
  const dauer = ms => { const s = Math.max(1, Math.round(ms / 1000)), m = Math.floor(s / 60); return m ? `${m}:${String(s % 60).padStart(2, '0')} min` : `${s} s`; };
  function textLesen() {
    const T = naechsterText(); STAND.los(THEMA.text); zeige(`<div class="stack" data-titel="Längere Texte">${H.ZURUECK}${textHtml(T)}<button class="los" id="le-f">Zu den Fragen</button></div>`, true); H.zurueckZu(textStart);
    const zeit = uhrwerk(() => {}); $('#le-f').onclick = () => { const z = zeit(); fragen(T, textStart, (richtig, as) => textEnde(T, richtig, z, as)); };
  }
  function textEnde(T, richtig, zeit, as) {
    const n = T.fragen.length, w = woerterVon(T).length, zuSchnell = w / zeit * 60000 > 450, je = zeit / w * 100; stufeNach(richtig, n);
    if (!zuSchnell) STAND.wert('lesen-text', Math.round(je / 1000));
    H.ergebnis({ titel: 'Längere Texte', richtig, von: n, los: textLesen, genau: werte([['Lesezeit', dauer(zeit)], ['Länge des Textes', `${zahl(w)} Wörter`], ['Zeit für 100 Wörter', dauer(je)]]) + fragenHtml(as) });
  }

  // ---------------- Kurze Texte: vermuten, lesen, Fragen. Die eigene Vermutung ist weder richtig noch falsch, sie steht beim Lesen daneben
  const kurzText = () => { const X = window.LESEKURZ; M.kalt = Array.isArray(M.kalt) ? M.kalt : []; M.kstufe = M.kstufe === 2 ? 2 : 1; let frei = X.filter(t => t.s === M.kstufe && !M.kalt.includes(t.t)); if (!frei.length) { const da = X.filter(t => t.s === M.kstufe).map(t => t.t); M.kalt = M.kalt.filter(t => !da.includes(t)).concat(M.kalt.slice(-3).filter(t => da.includes(t))); frei = X.filter(t => t.s === M.kstufe && !M.kalt.includes(t.t)); } const t = mix(frei)[0]; M.kalt.push(t.t); merken(); return t; };
  function kurzLesen() {
    const T = kurzText(), wahl = mix(T.v); STAND.los(THEMA.kurz);
    zeige(`<div class="stack lk" data-titel="Kurze Texte"><div class="card le-k" data-uebt="45"><p class="klein">Die Überschrift heißt:</p><h1>${T.t}</h1><p>Worum geht es wohl in diesem Text?</p><div class="lk-v">${wahl.map(v => `<button type="button">${v}</button>`).join('')}</div></div></div>`, true); H.zurueckZu(kurzStart);
    app.querySelectorAll('.lk-v button').forEach((b, i) => { b.onclick = () => kurzSeite(T, wahl[i]); });
  }
  function kurzSeite(T, v) {
    const html = T.x.replace(/\*([^*]+)\*/g, (m, w) => `<button type="button" class="lk-w" aria-expanded="false">${w}</button><span class="lk-e" hidden>${T.w[w]}</span>`);
    zeige(`<div class="stack" data-titel="Kurze Texte">${H.ZURUECK}<div class="card le-k" data-uebt="120"><h1>${T.t}</h1><p class="klein">Deine Vermutung: ${v}. Stimmt sie?</p><div class="le-text"><p>${html}</p></div><p class="klein">Tippe auf ein unterstrichenes Wort, wenn du es nicht kennst.</p></div><button class="los" id="le-f">Zu den Fragen</button></div>`, true); H.zurueckZu(kurzStart);
    app.querySelectorAll('.lk-w').forEach(b => { b.onclick = () => { const e = b.nextElementSibling; e.hidden = !e.hidden; b.setAttribute('aria-expanded', !e.hidden); }; });
    $('#le-f').onclick = () => fragen({ fragen: T.f }, kurzStart, (richtig, as) => { const n = T.f.length; if (richtig === n && M.kstufe < 2) { M.kgut = (M.kgut || 0) + 1; if (M.kgut > 1) { M.kstufe = 2; M.kgut = 0; } } else if (richtig < n) { M.kgut = 0; if (richtig < n / 2) M.kstufe = 1; } merken();
      H.ergebnis({ titel: 'Kurze Texte', richtig, von: n, los: kurzLesen, genau: fragenHtml(as) }); });
  }
  window.BT_LESEN = { setzeWort, woerterVon, tempo(d) { if (d) { M.tempo = Math.max(MIN, Math.min(MAX, M.tempo + d)); merken(); } return M.tempo; },   // tempo(): eingestellte Wörter pro Minute, tempo(20): schneller
    // was: text (längere Texte), kurz (kurze Texte) oder woerter, saetze, texte; art: manuell oder auto
    start(was, art, hilfen) { H = hilfen; app = document.getElementById('app'); const text = was === 'text', kurz = was === 'kurz'; H.thema(kurz ? 'Kurze Texte' : text ? 'Längere Texte' : 'Flüssig lesen', ''); H.adresse(kurz ? 'kurz' : text ? 'text' : 'schnell'); if (kurz) return kurzLesen(); if (text) return textLesen(); M.was = was; M.art = art; merken(); runde(); } };
})();
