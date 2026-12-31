// Lese-Check Deutsch: drei Teile auf Zeit, aufgebaut wie Wort, Satz und Text in Lesetests, aber mit eigenen Aufgaben und ohne Normwerte.
// Ausgewertet wird wie dort getrennt: bearbeitet = Anteil aller Aufgaben des Teils (Tempo), richtig = Anteil der bearbeiteten (Genauigkeit). Aufgaben: lese_check_aufgaben.js. index.html ruft BT_LESECHECK.start(hilfen) auf.
// Hier gibt es keinen Haken: Es geht um Tempo, darum führt ein Tipp gleich zur nächsten Aufgabe. Ob es richtig war, steht erst im Ergebnis
(() => {
  const TEILE = [
    { id: 'woerter', name: 'Wörter', min: 1, auf: 'Welches Wort passt zum Bild?', ueben: 'woerter' },
    { id: 'saetze', name: 'Sätze', min: 2, auf: 'Welches Wort fehlt im Satz?', ueben: 'saetze' },
    { id: 'texte', name: 'Texte', min: 5, auf: 'Lies den Text und beantworte die Frage.', ueben: 'text' }];
  const mix = xs => xs.map(x => [Math.random(), x]).sort((a, b) => a[0] - b[0]).map(x => x[1]), LUECKE = '____';
  // a[0] ist die richtige Antwort
  const ALLE = {
    woerter: LESECHECK.WOERTER.map(xs => xs.map(([bild, ...a]) => ({ en: true, bild, auf: 'Welches Wort passt?', a }))),
    saetze: LESECHECK.SAETZE.map(xs => xs.map(([s, ...a]) => ({ auf: s.replace('_', LUECKE), a }))),
    texte: LESECHECK.TEXTE.map(xs => xs.map(([text, auf, ...a]) => ({ text, auf, a }))) };
  // Reihenfolge: Die Stufen kommen nacheinander, gemischt wird nur in der Stufe. Texte werden auch darin länger (Fünfergruppen)
  const gruppen = (xs, n) => xs.length ? [xs.slice(0, n), ...gruppen(xs.slice(n), n)] : [];
  const ziehen = { woerter: () => ALLE.woerter.flatMap(mix), saetze: () => ALLE.saetze.flatMap(mix), texte: () => gruppen(ALLE.texte.flat(), 5).flatMap(mix) };
  const vorladen = as => as.forEach(a => { if (a && a.bild) new Image().src = `bilder/en/${a.bild}.webp`; });   // das nächste Bild ist schon da, wenn es dran ist
  let H = null, bild = 0, nr = 0, erg = [], liste = [];
  const app = () => document.getElementById('app'), stopp = () => cancelAnimationFrame(bild);
  const weg = () => H.frage('Deine Antworten werden dann nicht ausgewertet.', () => { stopp(); STAND.verwerfen(); H.heim(); });

  // Vor jedem Teil: was zu tun ist. Die Zeit beginnt erst mit „Los geht’s“
  function vor() { stopp(); const t = TEILE[nr]; liste = ziehen[t.id](); vorladen(liste.slice(0, 12));
    H.zeige(`<div class="stack" data-titel="Lese-Check"><div class="card mitte lc-vor"><p class="klein">Teil ${nr + 1} von ${TEILE.length}</p><h1>${t.name}</h1><p>${t.auf}</p><p>Du hast ${t.min === 1 ? 'eine Minute' : `${{ 2: 'zwei', 5: 'fünf' }[t.min]} Minuten`} Zeit.</p></div><button class="los" id="lc-los">Los geht’s</button></div>`);
    H.zurueckZu(nr ? weg : H.heim); document.getElementById('lc-los').onclick = teil; }

  function teil() {
    const t = TEILE[nr], DAUER = t.min * 60000, as = []; let i = 0, aktiv = false, zeit = 0, davor = performance.now(), zu = false; erg[nr] = as;
    H.zeige(H.seite, true); app().querySelector('.buehne').dataset.uebt = 90; app().classList.add('lc'); H.balken(0, true); H.beenden(weg);
    const fertig = () => { if (zu) return; zu = true; stopp(); app().classList.remove('lc'); if (++nr < TEILE.length) vor(); else ende(); };
    const naechste = () => { const a = liste[i], wahl = mix(a.a.map((n, k) => ({ n, k }))); H.setzen({ k: null, t: '?', ...a, wahl }); H.einpassen(); aktiv = true;
      document.getElementById('wahl').onclick = e => { const b = e.target.closest('button'); if (!b || !aktiv || zu) return; aktiv = false; b.classList.add('an'); const w = wahl[+b.dataset.i];
        as.push({ a, k: w.k }); STAND.antwort(!w.k, true); vorladen([liste[i + 12]]); setTimeout(() => { if (zu) return; if (++i < liste.length) naechste(); else fertig(); }, 130); }; };
    // Der Balken oben zeigt die Zeit. Sie steht still, solange die Seite nicht zu sehen oder ein Fenster offen ist
    const tick = () => { const n = performance.now(); if (!document.querySelector('dialog[open]')) zeit += Math.min(n - davor, 120); davor = n; H.balken(zeit / DAUER, true); if (zeit >= DAUER) return fertig(); bild = requestAnimationFrame(tick); };
    naechste(); bild = requestAnimationFrame(tick);
  }

  function ende() {
    STAND.gilt(); const werte = TEILE.map((t, k) => [erg[k].filter(x => !x.k).length, erg[k].length, ALLE[t.id].flat().length]), quote = w => w[1] ? w[0] / w[1] : 0;
    const schwach = werte.reduce((s, w, k) => quote(w) < quote(werte[s]) ? k : s, 2);   // „Weiter üben“ führt zu dem Teil, der am wenigsten geklappt hat, sonst zum Leseverstehen
    zeigen(werte, () => H.ueben(TEILE[schwach].ueben)); const adresse = `${location.origin}${location.pathname}#${packen(werte)}`;
    H.laden(() => STAND.karte(adresse, { titel: 'Lese-Check', name: 'Lese-Check', farbe: 'orange', gross: zeilen(werte).map(([n, , r]) => [`${n} richtig`, r]), klein: zeilen(werte).map(([, b]) => ['Bearbeitet', b]), fuss: 'Mit Concierge einscannen. Jeder Code zählt nur einmal.' }));
  }
  const KOPF = ['', 'Bearbeitet', 'Richtig'], anteil = (a, b) => b ? `${Math.round(a / b * 100)} %` : '–', zeilen = werte => TEILE.map((t, k) => { const [r, n, alle] = werte[k]; return [t.name, anteil(n, alle), anteil(r, n)]; });
  const zeigen = (werte, los, wann) => H.ergebnis({ titel: 'Lese-Check', wann, tabelle: [KOPF, ...zeilen(werte)], zurueck: H.heim, los });

  // ---------------- Ergebnis im QR-Code, ohne Namen: c1.Minuten seit 1.1.2026.richtig_bearbeitet_vorhanden je Teil (mit ~). Zahlen zur Basis 36
  const z36 = n => n.toString(36), START = Date.UTC(2026, 0, 1);
  const packen = werte => `c1.${z36(Math.round((Date.now() - START) / 60000))}.${werte.map(w => w.map(z36).join('_')).join('~')}`;
  function lesen(code) { const [art, m, w] = code.split('.'), zahl = x => parseInt(x, 36), werte = w.split('~').map(x => x.split('_').map(zahl));
    if (art !== 'c1' || !(zahl(m) >= 0) || werte.length !== TEILE.length || werte.some(([r, n, alle]) => !(r >= 0 && r <= n && n <= alle && alle < 1000))) return null;
    return { werte, wann: new Date(START + zahl(m) * 60000).toLocaleString('de-DE', { day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit' }) + ' Uhr' }; }
  window.BT_LESECHECK = { start(hilfen) { H = hilfen; nr = 0; erg = []; STAND.los({ fach: 'deutsch', id: 'lese-check', name: 'Lese-Check' }); vor(); },
    // Ergebnis aus einem QR-Code zeigen; false, wenn der Code nicht lesbar ist
    ansehen(code, hilfen) { H = hilfen; let e = null; try { e = lesen(code); } catch (x) {} if (!e) return false; zeigen(e.werte, H.heim, e.wann); return true; } };
})();
