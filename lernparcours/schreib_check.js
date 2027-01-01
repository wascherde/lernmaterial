// Schreib-Check Deutsch: Das Kind hört Wörter und Sätze und schreibt sie mit der eigenen Tastatur (tastatur.js, keine Autokorrektur). Keine Zeitmessung, Ergebnis erst am Ende.
// 1. Klasse eingeben, 2. je vier Wörter zur Einschätzung, bis die Stufe passt, 3. genau diese eine Stufe ganz. Aufgaben: schreib_check_aufgaben.js. index.html ruft BT_SCHREIBCHECK.start(klasse, hilfen) auf.
// Gezählt werden nicht Fehler, sondern richtige Stellen im Wort, getrennt nach vier Strategien. Keine Normwerte.
(() => {
  const TEILE = [['a', 'Genau hinhören', 'Hinhören'], ['o', 'Regeln und Merkwörter', 'Regeln'], ['m', 'Wörter ableiten', 'Ableiten'], ['w', 'Groß, klein und Satzzeichen', 'Satzzeichen']];
  const START = { 5: 5, 6: 5, 7: 6, 8: 6, 9: 7, 10: 7 }, MIN = 5;   // MIN: Unter fünf Stellen gibt es für eine Strategie keinen Wert
  const esc = x => String(x).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])), LUECKE = '____';
  const ton = w => 'w_' + w.toLowerCase().replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss'), PFAD = k => `ton/schreiben/${k}.mp3`;

  // ---------------- Aufgabe aus der Schreibweise mit Klammern: text und Stellen { c, von, bis, art }
  function lies(roh, zeichen = '') {
    let text = ''; const st = [];
    roh.split(' ').forEach((t, i) => { if (i) text += ' '; const [w, z = zeichen] = t.split('|'), ab = text.length; let j = 0;
      while (j < w.length) { const k = /^([aom])\[([^\]]*)\]/.exec(w.slice(j)); if (k) { st.push({ c: k[1], von: text.length, bis: text.length + k[2].length }); text += k[2]; j += k[0].length; } else text += w[j++]; }
      z.split(',').filter(Boolean).forEach(art => { const buchst = [...text.slice(ab)].findIndex(x => /\p{L}/u.test(x)) + ab, ende = [...text].findLastIndex(x => /\p{L}/u.test(x));
        if (/^(groß|klein)/.test(art)) st.push({ c: 'w', art: 'fall', von: buchst, bis: buchst + 1 }); else if (art === 'Komma davor') st.push({ c: 'w', art: 'davor' });
        else if (art === 'm') st.push({ c: 'w', von: ende, bis: ende + 1 }); else if (art === 'ss') st.push({ c: 'w', von: ende - 1, bis: ende + 1 });
        else if (art === 'Redezeichen_vorn') st.push({ c: 'w', von: ab, bis: ab + 1 }); else if (art === 'Redezeichen_hinten_+_Komma') st.push({ c: 'w', von: text.length - 2, bis: text.length }); else st.push({ c: 'w', von: text.length - 1, bis: text.length }); }); });
    return { text, st }; }

  // ---------------- Auswerten: Geschriebenes und Zielwort Buchstabe für Buchstabe nebeneinanderlegen, dann jede Stelle ansehen
  const glatt = s => s.normalize('NFC').replace(/[“”»«‟"]|,,/g, '„').replace(/[’‘]/g, "'").replace(/\s+/g, ' ').trim();
  function legen(ziel, ist) {
    const Z = [...ziel], I = [...ist], n = Z.length, m = I.length, D = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(0));
    const voll = x => /[aeiouäöüy]/i.test(x), preis = (a, b) => a === b ? 0 : a.toLowerCase() === b.toLowerCase() ? .2 : /\p{L}/u.test(a) && /\p{L}/u.test(b) ? voll(a) === voll(b) ? 1 : 1.3 : 1.9;
    for (let i = 0; i <= n; i++) for (let j = 0; j <= m; j++) if (i || j) D[i][j] = Math.min(i ? D[i - 1][j] + 1 : 1e9, j ? D[i][j - 1] + 1 : 1e9, i && j ? D[i - 1][j - 1] + preis(Z[i - 1], I[j - 1]) : 1e9);
    const zu = new Array(n).fill(-1), mehr = []; let i = n, j = m;
    while (i || j) { if (i && j && Math.abs(D[i][j] - D[i - 1][j - 1] - preis(Z[i - 1], I[j - 1])) < 1e-9) { zu[--i] = --j; } else if (i && Math.abs(D[i][j] - D[i - 1][j] - 1) < 1e-9) i--; else { j--; mehr.push([i, j]); } }
    return { zu, mehr, abstand: D[n][m] }; }   // zu: Stelle im Geschriebenen; mehr: zusätzlich Geschriebenes [vor welchem Zielbuchstaben, Stelle]
  function werten(a, roh) {
    const ziel = glatt(a.text), davor = /^\s*,/.test(roh), ist = glatt(a.davor ? roh.replace(/^\s*,\s*/, '') : roh), { zu, mehr, abstand } = legen(ziel, ist);
    const fremd = ziel.length > 2 && abstand > ziel.replace(/\s/g, '').length * .6, klein = x => (x || '').toLowerCase();
    const extra = ([, j]) => { const x = klein(ist[j]), v = klein(ist[j - 1]); return /\p{L}/u.test(x) && (x === v || x === klein(ist[j + 1]) || (x === 'h' && /[aeiouäöü]/.test(v)) || (x === 'e' && v === 'i') || (x === 'c' && klein(ist[j + 1]) === 'k') || (x === 't' && klein(ist[j + 1]) === 'z')); };   // überflüssige Zeichen: ein h, ein e nach i oder ein doppelter Buchstabe, wo keiner hingehört (Tohmate, Schaal). Genau hingehört hat das Kind trotzdem
    const st = a.st.map(s => { if (fremd) return { c: s.c, ok: false }; if (s.art === 'davor') return { c: 'w', ok: davor };
      let ok = true; for (let i = s.von; i < s.bis; i++) if (zu[i] < 0 || (s.art === 'fall' ? ist[zu[i]] !== ziel[i] : klein(ist[zu[i]]) !== klein(ziel[i]))) ok = false;
      // In der Stelle steht etwas dazwischen, oder ein Buchstabe daneben ist verdoppelt („Hutt“)
      if (ok && s.art !== 'fall' && mehr.filter(x => s.c !== 'a' || !extra(x)).some(([i, j]) => (i > s.von && i < s.bis) || (i === s.bis && klein(ist[j]) === klein(ziel[i - 1])) || (i === s.von && klein(ist[j]) === klein(ziel[i])))) ok = false;
      return { c: s.c, ok }; });
    const zuviel = fremd ? 0 : mehr.filter(extra).length;
    return { st, fremd, zuviel, richtig: !fremd && abstand === 0 && (!a.davor || davor) }; }

  // ---------------- Ablauf
  let H = null, klasse = 5, weg = [], stufe = 0, antworten = [], box = null, taste = null, lauf = 0; const spieler = typeof Audio === 'function' ? new Audio() : null, lade = {};
  const aufgabe = (x, clip) => { const luecke = x.length > 2, zeichen = luecke ? x[2] : '', a = lies(x[0], zeichen); a.davor = zeichen.includes('Komma davor'); const satz = / /.test(x[0]);
    return { ...a, bild: luecke ? '' : x[1], satz, luecke: luecke ? x[1] : '', clips: satz ? [clip] : luecke ? [ton(a.text), x[3] || clip, ton(a.text)] : [ton(a.text)] }; };
  const einschaetzung = s => SCHREIBCHECK.EINSCHAETZUNG[s - 1].map(x => aufgabe(x, x[3]));
  const ganze = s => { const S = SCHREIBCHECK.STUFEN[s - 1]; return [...S.W.map((x, i) => aufgabe(x, `l${s}_${i + 1}`)), ...S.S.map((x, i) => aufgabe(x, `satz${s}_${i + 1}`))]; };
  const vorladen = a => { if (!a) return; if (a.bild) new Image().src = `bilder/schreiben/${a.bild}.webp`; a.clips.forEach(k => { lade[k] = lade[k] || fetch(PFAD(k)).then(r => r.ok ? r.blob() : Promise.reject()).then(b => URL.createObjectURL(b)).catch(() => { delete lade[k]; return null; }); }); };
  const still = () => { lauf++; if (spieler) spieler.pause(); const k = box && box.querySelector('.hoer'); if (k) k.classList.remove('laeuft'); };
  async function sprich(a) { still(); const mein = lauf, k = box.querySelector('.hoer'); k.classList.add('laeuft');
    for (let i = 0; i < a.clips.length; i++) { if (i) await new Promise(f => setTimeout(f, 600)); if (mein !== lauf) return; const url = await (lade[a.clips[i]] || null) || PFAD(a.clips[i]); if (mein !== lauf) return;
      await new Promise(f => { spieler.onended = spieler.onerror = spieler.onpause = f; spieler.src = url; spieler.play().catch(f); }); if (mein !== lauf) return; }
    k.classList.remove('laeuft'); }
  const ende = () => { still(); if (taste) document.removeEventListener('keydown', taste); taste = null; box = null; };
  const beenden = () => H.frage('Deine Antworten werden dann nicht ausgewertet.', () => { ende(); STAND.verwerfen(); H.heim(); });
  const PFEIL = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M12.500 5.500 19 12l-6.500 6.500"/></svg>', KREUZ = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"/></svg>';
  const LAUT = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500z" fill="currentColor"/><path d="M15.500 9a4.200 4.200 0 0 1 0 6M18 6.500a7.800 7.800 0 0 1 0 11"/></svg>';

  // Eine Folge von Aufgaben schreiben lassen; fertig(erg) mit [{ a, text, w }]
  function schreiben(liste, fertig, check) {
    const erg = []; let i = 0, tipp = null; vorladen(liste[0]); vorladen(liste[1]);
    H.zeige(`<div id="diktat" class="sf" data-uebt="120"><div class="dk-oben ladebalken"><button type="button" class="lb-x" aria-label="Beenden">${KREUZ}</button><div class="spur" aria-hidden="true"><div class="gefahren"></div></div></div>
      <div class="dk-mitte"><div class="dk-zeig"></div><button type="button" class="hoer" aria-label="Noch einmal hören">${LAUT}</button><div class="dk-zeile"><div class="sf-feld" role="textbox" aria-label="Deine Antwort"></div><button type="button" class="dk-ok" aria-label="Weiter" disabled>${PFEIL}</button></div></div><div class="sf-tasten"></div></div>`);
    box = document.getElementById('diktat'); const $ = q => box.querySelector(q), ok = $('.dk-ok');
    class Feld extends Tippen { ein(z) { if (z === '\n') return weiter(); if (this.text.length < 120) super.ein(z); } }   // Eingabetaste = Weiter
    const neu = () => { const a = liste[i], feld = $('.sf-feld'), tasten = $('.sf-tasten'), f2 = feld.cloneNode(false), t2 = tasten.cloneNode(false); feld.replaceWith(f2); tasten.replaceWith(t2);
      box.classList.toggle('satz', a.satz); box.classList.toggle('luecke', !!a.luecke); $('.dk-zeig').innerHTML = a.bild ? `<img src="bilder/schreiben/${a.bild}.webp" alt="">` : `<p>${esc(a.luecke.replace('_', (a.davor ? ' ' : '') + LUECKE))}</p>`;
      tipp = new Feld(f2, t2, { beiAenderung: () => { ok.disabled = !tipp.text.trim(); } }); ok.disabled = true; $('.gefahren').style.width = `${i / liste.length * 100}%`; vorladen(liste[i + 1]); sprich(a); };
    const weiter = () => { const t = tipp.text.trim(); if (!t) return; const a = liste[i], w = werten(a, t); erg.push({ a, text: t, w }); if (check) STAND.antwort(w.richtig, true); if (++i < liste.length) neu(); else { ende(); fertig(erg); } };
    ok.onclick = weiter; $('.hoer').onclick = () => sprich(liste[i]); $('.lb-x').onclick = beenden;
    taste = e => { if (!box || !box.isConnected) return ende(); if (document.querySelector('dialog[open]')) return; if (tipp.taste(e)) { e.preventDefault(); if (document.activeElement) document.activeElement.blur(); } }; document.addEventListener('keydown', taste);
    neu(); }

  const karte = (bild, klein, h1, ps, los) => { H.zeige(`<div class="stack lc-start" data-titel="Schreib-Check"><div class="card mitte lc-vor"><img src="bilder/menue/${bild}.webp" alt=""><p class="klein">${klein}</p><h1>${h1}</h1>${ps.map(p => `<p>${p}</p>`).join('')}</div><button class="los" id="lc-los">Los geht’s</button></div>`); document.getElementById('lc-los').onclick = los; };
  const SATZ = 'Achte auch auf Groß- und Kleinschreibung.';
  // Ungefähre Dauer einer Stufe, auf fünf Minuten gerundet: Wort mit Bild 25, Wort in der Lücke 35, Satz 75 Sekunden (hören, schreiben, weiter). Dazu kommen fünf Minuten Einschätzung; die Dauer steht einmal am Anfang, geschätzt nach der Klasse
  const dauer = S => Math.max(5, Math.round((S.W.reduce((n, x) => n + (x.length > 2 ? 35 : 25), 0) + S.S.length * 75) / 300) * 5);
  function vor() { karte('m_schreiben', 'Teil 1 von 2', 'Einschätzung', ['Höre die Wörter an und schreibe sie auf.', SATZ, `Der ganze Check dauert etwa ${dauer(SCHREIBCHECK.STUFEN[weg[0] - 1]) + 5} Minuten.`], () => teste()); H.zurueckZu(H.heim); }
  // Unter der Hälfte der Stellen: eine Stufe leichter. Mindestens neun Zehntel: eine schwerer. Dazwischen passt sie. Dreht die Richtung, zählt die leichtere der beiden
  function teste() { const jetzt = weg[weg.length - 1], vorher = weg[weg.length - 2];
    schreiben(einschaetzung(jetzt), erg => { const st = erg.flatMap(e => e.w.st), q = st.filter(s => s.ok).length / st.length, r = q < .5 ? -1 : q >= .9 ? 1 : 0, n = jetzt + r;
      if (!r || n < 1 || n > 7) return ganz(jetzt); if (n === vorher) return ganz(Math.min(jetzt, vorher)); weg.push(n); teste(); }); }
  const ZAHL = n => ['null', 'ein', 'zwei', 'drei', 'vier', 'fünf', 'sechs', 'sieben', 'acht', 'neun', 'zehn', 'elf', 'zwölf'][n] || n;
  function ganz(s) { stufe = s; const S = SCHREIBCHECK.STUFEN[s - 1], n = S.S.length;
    karte('m_schreiben', 'Teil 2 von 2', 'Schreiben', [`Jetzt schreibst du ${S.W.length > 12 ? S.W.length : ZAHL(S.W.length)} Wörter${n ? ` und ${n === 1 ? 'einen Satz' : `${ZAHL(n)} Sätze`}` : ''}.`, n ? `Schreibe ${n === 1 ? 'den Satz' : 'die Sätze'} mit allen Satzzeichen.` : 'Jedes Wort gehört in die Lücke im Satz. Fehlt davor ein Komma, schreibe es mit.'], () => schreiben(ganze(s), erg => { antworten = erg; auswerten(); }, true)); H.zurueckZu(beenden); }

  function auswerten() { STAND.gilt(); const st = antworten.flatMap(e => e.w.st), E = { stufe, werte: TEILE.map(([c]) => { const x = st.filter(s => s.c === c); return [x.filter(s => s.ok).length, x.length]; }), ganz: [antworten.filter(e => e.w.richtig).length, antworten.length], zuviel: antworten.reduce((n, e) => n + e.w.zuviel, 0), fremd: antworten.filter(e => e.w.fremd).length };
    const quote = ([r, n]) => n < MIN ? 2 : r / n, schwach = E.werte.reduce((s, w, k) => quote(w) < quote(E.werte[s]) ? k : s, 1);   // „Weiter üben“ führt zur schwächsten Strategie
    zeigen(E, () => H.ueben(TEILE[schwach][0] === 'w' ? 'gk' : 'rs'), null, H.genau(antworten.map(({ a, text, w }) => [a.bild ? `<div class="gd-b"><img src="bilder/schreiben/${a.bild}.webp" alt=""></div>` : '', a.luecke ? a.luecke.replace('_', LUECKE) : '', esc(text), esc((a.davor ? ', ' : '') + a.text), w.richtig])));
    const adresse = `${location.origin}${location.pathname}#${packen(E)}`;
    H.laden(() => STAND.karte(adresse, { titel: 'Schreib-Check', name: 'Schreib-Check', farbe: 'orange', gross: [['Stufe', `${stufe}`], ['Ganz richtig', `${E.ganz[0]} von ${E.ganz[1]}`]], klein: TEILE.map(([, , k], i) => [k, anteil(E.werte[i])]), fuss: 'Mit Concierge einscannen. Jeder Code zählt nur einmal.' })); }
  const anteil = ([r, n]) => n < MIN ? '–' : `${Math.round(r / n * 100)} %`;
  const zeigen = (E, los, wann, genau) => H.ergebnis({ titel: 'Schreib-Check', wann, tabelle: [[`Stufe ${E.stufe}`, 'Richtig'], ...TEILE.map(([, n], i) => [n, anteil(E.werte[i])]).filter((z, i) => E.werte[i][1]), ['Ganz richtig geschrieben', `${E.ganz[0]} von ${E.ganz[1]}`]], genau, zurueck: H.heim, los });

  // ---------------- Ergebnis im QR-Code, ohne Namen: r1.Minuten seit 1.1.2026.Stufe.richtig_Stellen je Strategie (a, o, m, w, mit ~).richtig_alle Wörter und Sätze.überflüssige Zeichen.nicht lesbar. Zahlen zur Basis 36
  const z36 = n => n.toString(36), NULL = Date.UTC(2026, 0, 1), paar = w => w.map(z36).join('_');
  const packen = E => `r1.${z36(Math.round((Date.now() - NULL) / 60000))}.${z36(E.stufe)}.${E.werte.map(paar).join('~')}.${paar(E.ganz)}.${z36(E.zuviel)}.${z36(E.fremd)}`;
  function lesen(code) { const [art, m, s, w, g, u, f] = code.split('.'), zahl = x => parseInt(x, 36), p = x => x.split('_').map(zahl), E = { stufe: zahl(s), werte: w.split('~').map(p), ganz: p(g), zuviel: zahl(u), fremd: zahl(f) };
    if (art !== 'r1' || !(zahl(m) >= 0) || !(E.stufe >= 1 && E.stufe <= 7) || E.werte.length !== 4 || [...E.werte, E.ganz].some(([r, n]) => !(r >= 0 && r <= n && n < 1000))) return null;
    return { ...E, wann: new Date(NULL + zahl(m) * 60000).toLocaleString('de-DE', { day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit' }) + ' Uhr' }; }
  window.BT_SCHREIBCHECK = { start(k, hilfen) { H = hilfen; klasse = k; weg = [START[k] || 5]; antworten = []; STAND.los({ fach: 'deutsch', id: 'schreib-check', name: 'Schreib-Check' }); if (spieler) { spieler.src = PFAD(ton('Tomate')); spieler.muted = true; spieler.play().then(() => { spieler.pause(); }).catch(() => {}).finally(() => { spieler.muted = false; }); } vor(); },
    ansehen(code, hilfen) { H = hilfen; let e = null; try { e = lesen(code); } catch (x) {} if (!e) return false; zeigen(e, H.heim, e.wann); return true; },
    test: { dauer, lies, werten, aufgabe, einschaetzung, ganze } };
})();
