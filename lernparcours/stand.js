// Übungszeit: misst nur in diesem Fenster, wie lange und was geübt wurde. Die Kapsel in der Kopfzeile zeigt die Zeit von heute und öffnet „Dein Lernparcours“: QR-Code und Übersicht; ein Tipp auf den Code lädt die Karte herunter
// oder öffnet Concierge, wenn die App auf dem Gerät ist. Kein Name, kein Server, nichts bleibt: Ist das Fenster zu, ist die Zeit weg (sessionStorage).
(() => {
  const SPEICHER = 'bt-stand', MERKER = 'bt-concierge';
  const PAUSE = 30, PAUSE_LANG = 90;                                   // Sekunden ohne Eingabe, die noch zählen (lang: Lesetexte, schriftliches Rechnen)
  const APP = 'concierge://stand?d=';                                  // Adresse, unter der Concierge den Stand annimmt
  const $ = s => document.querySelector(s), esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const tagVon = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`, heute = () => tagVon(new Date());

  // ---------------- Speicher. Tag → Thema → [Sekunden, richtig, Aufgaben, Schritt, Fach, Name, Messwert]
  // Bleibt beim Wechseln der Seiten und beim Neuladen, nicht beim Schließen. Jedes Fenster hat eine eigene Kennung (g): Zwei Übungszeiten am selben Tag zählen zusammen
  let ersatz = null; try { localStorage.removeItem(SPEICHER); } catch (e) {}   // Zeiten aus früheren Fassungen lagen dauerhaft im Gerät
  const lesen = () => { let s = null; try { s = JSON.parse(sessionStorage.getItem(SPEICHER)); } catch (e) {} s = s || ersatz; return s && s.g && s.t ? s : { g: Math.random().toString(36).slice(2, 8), t: {} }; };
  const schreiben = s => { ersatz = s; try { sessionStorage.setItem(SPEICHER, JSON.stringify(s)); } catch (e) {} };
  let thema = null, offen = { s: 0, r: 0, n: 0 }, probe = { r: 0, n: 0 };
  function sichern() {
    if (!thema || !(offen.s || offen.n)) return;
    const st = lesen(), tag = st.t[heute()] = st.t[heute()] || {}, z = tag[thema.id] = tag[thema.id] || [0, 0, 0, '', thema.fach, thema.name];
    z[0] = Math.round((z[0] + offen.s) * 10) / 10; z[1] += offen.r; z[2] += offen.n; if (thema.k) z[3] = thema.k; z[4] = thema.fach; z[5] = thema.name;
    offen = { s: 0, r: 0, n: 0 }; schreiben(st);
  }

  // ---------------- Zeit messen: nur bei sichtbarer Aufgabe, ohne offenes Fenster davor und solange etwas eingegeben wird
  let eingabe = 0, letzter = performance.now(), uebte = false, seit = 0, pause = 0;
  const jetzt = () => performance.now(), dialogDa = () => !!$('dialog[open]');
  const beruehrt = () => { eingabe = jetzt(); };
  ['pointerdown', 'keydown'].forEach(e => addEventListener(e, beruehrt, { capture: true, passive: true }));
  const uebt = () => !!(($('#app .ladebalken') && $('#aufgabe')) || $('#app [data-uebt]'));   // data-uebt: Übung ohne Aufgabenfeld (Lesen), Wert = Sekunden ohne Eingabe, die noch zählen
  const grenze = () => { const e = $('#app [data-uebt]'); return e ? +e.dataset.uebt || PAUSE : langes() ? PAUSE_LANG : PAUSE; };
  const langes = () => { const s = $('#sicht'), a = $('#aufgabe'), t = $('#auftrag'); return (s && !s.hidden && s.textContent.length > 160) || (t && t.textContent.length > 160) || (a && (a.classList.contains('sch') || a.classList.contains('treppe'))); };
  setInterval(() => {
    const t = jetzt(), d = (t - letzter) / 1000, u = uebt(); letzter = t;
    if (u && !uebte) { eingabe = Math.max(eingabe, t); seit = t; }
    if (u && thema && !document.hidden && !dialogDa() && d < 3 && (t - eingabe) / 1000 <= grenze()) offen.s += d;
    if (!u && uebte) { sichern(); kapsel(); }     
    else if (offen.s >= 5) { sichern(); kapsel(); }   // auch mitten im Üben: Die Minute springt um, sobald sie voll ist
    uebte = u;
  }, 500);
  addEventListener('pagehide', sichern); document.addEventListener('visibilitychange', () => { if (document.hidden) sichern(); });

  // ---------------- Was heute geübt wurde
  const heuteMin = () => Math.floor(Object.values(lesen().t[heute()] || {}).reduce((n, z) => n + z[0], 0) / 60);
  // Kurz gesagt, was heute geübt wurde. Von den Fächern nur die Anzahl, damit die Karte gleich bleibt, wenn welche dazukommen; wie viel je Fach und Thema steht im Code
  const heutige = () => Object.values(lesen().t[heute()] || {}).filter(z => z[2] || z[0] >= 5);
  const kurz = (Z = heutige()) => { const n = Z.reduce((a, z) => a + z[2], 0), r = Z.reduce((a, z) => a + z[1], 0); const F = new Set(Z.map(z => z[4])).size; return [[F === 1 ? 'Fach' : 'Fächer', `${F}`], [Z.length === 1 ? 'Thema' : 'Themen', `${Z.length}`], [n === 1 ? 'Aufgabe' : 'Aufgaben', `${n}`], ['Richtig', n ? `${Math.round(r / n * 100)} %` : '–']]; };
  const minuten = n => `${n} Minute${n === 1 ? '' : 'n'}`;
  const kopf = $('header .zeit-k'), kapsel = () => { const min = heuteMin(); kopf.querySelector('span').textContent = `${min} min`; kopf.setAttribute('aria-label', `Lernparcours. Heute ${minuten(min)} geübt. Mehr anzeigen`); };

  // ---------------- Inhalt des Codes, vollständig lesbar ohne weitere Liste: s2.Gerät.Themen.Einträge
  // Themen, getrennt mit ~: Kennung_Fach_Name (Fach m, d oder e; Leerzeichen als +). Einträge, getrennt mit ~, neueste zuerst: Tag_Thema_Sekunden_richtig_Aufgaben_Schritt, beim Lesen dazu _Messwert
  // Zahlen zur Basis 36, Tag = Tage seit 1.1.2026, Thema = Stelle in der Themenliste ab 0. Neue Felder kommen immer hinten dazu.
  // Es sind immer Tagessummen: Ein neuer Scan ersetzt den alten Stand desselben Geräts, nichts zählt doppelt.
  const MAX = 16, z36 = n => Math.round(n).toString(36), text = x => encodeURIComponent(String(x).replace(/[._~+%#&]/g, ' ').replace(/ +/g, ' ').trim()).replace(/%20/g, '+').replace(/%3A/g, ':').replace(/%2C/g, ',');
  function packen() { const st = lesen(), T = [], E = [];
    Object.keys(st.t).sort().reverse().forEach(tag => { const [j, m, d] = tag.split('-'), nr = z36((Date.UTC(j, m - 1, d) - Date.UTC(2026, 0, 1)) / 864e5);
      Object.entries(st.t[tag]).filter(([, z]) => z[2] || z[0] >= 5).sort((a, b) => b[1][0] - a[1][0]).forEach(([id, z]) => { if (E.length >= MAX) return;
        let i = T.findIndex(t => t.id === id); if (i < 0) i = T.push({ id, s: [id, z[4][0], text(z[5])].join('_') }) - 1;
        E.push([nr, z36(i), z36(z[0]), z36(z[1]), z36(z[2]), z[3] || '', ...(z[6] ? [z36(z[6])] : [])].join('_')); }); });
    return `s2.${st.g}.${T.map(t => t.s).join('~')}.${E.join('~')}`; }
  // Code einer Karte wieder lesen (Scan mit einer normalen Kamera): [{ tag, Z }], neueste zuerst, oder null, wenn er nicht lesbar ist
  function auspacken(code) { try { const [art, , t, e] = code.split('.'), zahl = x => parseInt(x, 36); if (art !== 's2' || !t || !e) return null;
    const T = t.split('~').map(x => { const [, f, ...n] = x.split('_'); return [{ m: 'mathe', d: 'deutsch', e: 'englisch' }[f], decodeURIComponent(n.join(' ').replace(/\+/g, ' ')).slice(0, 80)]; }), D = new Map();
    for (const x of e.split('~').slice(0, MAX)) { const [d, i, s, r, n] = x.split('_').map(zahl), th = T[i]; if (!th || !th[0] || !th[1] || !(d >= 0 && d < 36500 && s >= 0 && s < 86400 && n >= 0 && n < 1e5 && r >= 0 && r <= n)) return null; D.set(d, [...(D.get(d) || []), [s, r, n, '', ...th]]); }
    return [...D].sort((a, b) => b[0] - a[0]).map(([d, Z]) => ({ tag: new Date(Date.UTC(2026, 0, 1 + d)).toLocaleDateString('de-DE', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }), Z })); } catch (e) { return null; } }
  const adresse = () => location.origin + location.pathname + '#' + packen();
  // mindestens Größe 6 (41 Kästchen), damit die Codes auf allen Karten gleich fein aussehen
  const codeVon = text => { const mit = v => { const q = qrcode(v, 'L'); q.addData(text); q.make(); return q; }; try { const q = mit(0); return q.getModuleCount() < 41 ? mit(6) : q; } catch (e) { return null; } };
  const EINFACH = '#1a1a1a', GRAU = '#595959';
  // Alle QR-Codes sehen gleich aus, am Bildschirm und auf jeder Karte: Punkte dunkelblau, Ecken orange (dunkel genug zum Scannen)
  const CODE = { punkte: '#123F94', ecken: '#DB5F0B' };
  function codeTeile(q) { const n = q.getModuleCount(), marke = (a, b) => (a < 7 && b < 7) || (a < 7 && b >= n - 7) || (a >= n - 7 && b < 7);
    const an = (a, b) => a < n && b < n && q.isDark(a, b) && !marke(a, b); let d = '';
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) if (an(i, j)) d += `M${j + .5} ${i + .5}h${an(i, j + 1) ? 1 : 0.001}${an(i + 1, j) ? `M${j + .5} ${i + .5}v1` : ''}`;
    return { n, d, augen: [[0, 0], [0, n - 7], [n - 7, 0]] }; }

  const codeSvg = ({ n, d, augen }, rand = 0, zusatz = 'aria-hidden="true"') => `<svg viewBox="${-rand} ${-rand} ${n + 2 * rand} ${n + 2 * rand}" ${zusatz} fill="none" stroke="${CODE.punkte}" stroke-width=".96" stroke-linecap="round" stroke-linejoin="round"><path d="${d}"/>${augen.map(([a, b]) => `<rect x="${b + .5}" y="${a + .5}" width="6" height="6" rx="1.7" stroke="${CODE.ecken}" stroke-width="1"/><rect x="${b + 2}" y="${a + 2}" width="3" height="3" rx=".9" fill="${CODE.ecken}" stroke="none"/>`).join('')}</svg>`;
  const codeMalen = (c, { n, d, augen }, x, y, S) => {
    c.save(); c.translate(x, y); c.scale(S / n, S / n); c.strokeStyle = CODE.punkte; c.lineWidth = .96; c.lineCap = c.lineJoin = 'round'; c.stroke(new Path2D(d));
    c.strokeStyle = c.fillStyle = CODE.ecken; c.lineWidth = 1; augen.forEach(([a, b]) => { eck(c, b + .5, a + .5, 6, 6, 1.7); c.stroke(); eck(c, b + 2, a + 2, 3, 3, .9); c.fill(); }); c.restore(); };

  // ---------------- Karte zum Aufheben, wie in Wallet: eine Vorlage für jeden Zweck, immer 1500 × 2100 Pixel, PNG mit durchsichtigen Ecken. Jede Angabe hat ihren festen Platz:
  // oben Logo, titel und Datum · eine Zeile große Felder (gross) · eine Zeile kleine Felder (klein) · Code. Die Karte ist weiß, Farbe haben nur die Wortmarke, große Werte und die Ecken des Codes.
  // gross, klein: [[Beschriftung, Wert], …], bei gross höchstens drei nebeneinander, bei klein vier; steht bei gross nur eins, bekommt es die ganze Breite. farbe: aus KARTE, name: Anfang des Dateinamens
  const KARTE = { blau: '#1557C8', orange: '#C2510C' };   // Wascherde-Farben je Zweck, dunkel genug als Schrift auf Weiß: blau = Übungszeit, orange = Checks
  const eck = (c, x, y, w, h, r) => { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); };
  async function bild(code, { titel, gross, klein, farbe = 'blau', name }) {
    try { await Promise.all([500, 600, 700, 800].map(g => document.fonts.load(`${g} 40px Inter`))); } catch (e) {}
    const logo = new Image(); logo.src = 'logo.png'; try { await logo.decode(); } catch (e) {}
    const B = 1000, H = 1400, X = 64, cv = document.createElement('canvas'); cv.width = B * 1.5; cv.height = H * 1.5; const c = cv.getContext('2d'), F = 'Inter, -apple-system, sans-serif'; c.scale(1.5, 1.5);
    const t = (x, X, Y, g, dick, platz = B, lage = 0) => { do c.font = `${dick} ${g}px ${F}`; while (c.measureText(x).width > platz && --g > 20); c.fillText(x, X - c.measureText(x).width * lage, Y); return c.measureText(x).width; };
    const feld = ([kopf, wert], X, Y, g, platz, lage, bunt) => { c.fillStyle = GRAU; t(kopf, X, Y, 28, 600, platz, lage); c.fillStyle = bunt ? KARTE[farbe] : EINFACH; t(wert, X, Y + 14 + g * .86, g, 700, platz, lage); };
    c.fillStyle = '#fff'; eck(c, 1.5, 1.5, B - 3, H - 3, 72); c.fill(); c.strokeStyle = '#D1D1D6'; c.lineWidth = 3; c.stroke();
    c.drawImage(logo, X, 66, 96, 96);
    c.fillStyle = EINFACH; t(titel, X + 124, 112, 46, 700, 480); if ('letterSpacing' in c) c.letterSpacing = '3px'; c.fillStyle = '#2e7fe0'; const lc = t('LERNCAMPUS ', X + 124, 152, 22, 800); c.fillStyle = '#f2852b'; t('WASCHERDE', X + 124 + lc, 152, 22, 800); if ('letterSpacing' in c) c.letterSpacing = '0px';
    const d0 = new Date(); feld([d0.toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' }) + ' Uhr', d0.toLocaleDateString('de-DE', { day: '2-digit', month: '2-digit', year: 'numeric' })], B - X, 98, 40, 260, 1);
    // Werte mittig, jede Zeile über die ganze Breite gleichmäßig verteilt
    const reihe = (fs, Y, g, bunt) => { const w = (B - 2 * X) / fs.length; fs.forEach((f, i) => feld(f, X + (i + .5) * w, Y, g, w - 24, .5, bunt)); }; reihe(gross, 262, 88, true); reihe(klein, 424, 50);
    const S = 760, py = 568;
    codeMalen(c, code, (B - S) / 2, py, S);
    return new Promise(ok => cv.toBlob(b => ok(b && new File([b], `${name} - ${new Date().toLocaleDateString('de-DE')}.png`, { type: 'image/png' })), 'image/png'));
  }
  const laden = datei => { const a = document.createElement('a'); a.href = URL.createObjectURL(datei); a.download = datei.name; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 20000); };

  // ---------------- „Dein Lernparcours“, beim Tipp auf die Zeit in der Kopfzeile: QR-Code und Übersicht
  const hatConcierge = () => { try { return localStorage.getItem(MERKER) === '1'; } catch (e) { return false; } };
  let arbeitet = false;
  const karte = async (adresse, was) => { const q = codeVon(adresse), datei = q && await bild(codeTeile(q), was); if (!datei) throw 0; laden(datei); };
  const zeitKarte = () => karte(adresse(), { titel: 'Dein Lernparcours', name: 'Lernparcours', gross: [['Geübt', heuteMin() ? minuten(heuteMin()) : 'unter 1 Minute']], klein: kurz() });
  const KREUZ = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"/></svg>';   // überall dasselbe Kreuz, wie in den Aufgaben (index.html, BEENDEN_X)
  const FACH = { mathe: 'Mathematik', deutsch: 'Deutsch', englisch: 'Englisch' };
  // Übersicht: drei Werte, darunter je Fach eine Karte in der Fachfarbe mit allen Themen. Werden es viele, wird gescrollt
  const zeit = s => s < 60 ? 'unter 1 Minute' : minuten(Math.floor(s / 60));
  function uebersicht(Z = heutige()) { const min = Math.floor(Z.reduce((n, z) => n + z[0], 0) / 60), k = kurz(Z), F = Object.keys(FACH).filter(f => Z.some(z => z[4] === f));
    return `<div class="dp-l"><dl class="dp-w">${[['Effektive Lernzeit', min ? `${min} min` : '< 1 min'], k[2], k[3]].map(([n, w]) => `<div><dt>${n}</dt><dd>${w}</dd></div>`).join('')}</dl>${F.map(f => { const T = Z.filter(z => z[4] === f);
      return `<section class="dp-f" data-fach="${f}"><h3>${FACH[f]}<span>${zeit(T.reduce((n, z) => n + z[0], 0))}</span></h3><ul>${T.map(z => `<li>${esc(z[5])}<span>${z[2] ? `${z[2]} Aufgabe${z[2] === 1 ? '' : 'n'}, ${z[1]} richtig` : zeit(z[0])}</span></li>`).join('')}</ul></section>`; }).join('')}</div>`; }
  const codeBild = code => codeSvg(code);
  // Fenster mit Titel und Kreuz, sieht aus wie „Fehler melden“ (melden.js), auch für „Info“ (info.js). Der Inhalt scrollt, der Titel bleibt stehen. Ein Tipp daneben schließt es
  function flaeche(titel, innen) { if (dialogDa()) return null; sichern(); if (window.STAND.beimOeffnen) window.STAND.beimOeffnen();
    const auf = jetzt(), d = document.createElement('dialog'); d.className = 'stand flaeche'; d.tabIndex = -1; d.setAttribute('aria-labelledby', 'dp-t');
    d.innerHTML = `<div class="st-kopf"><h2 id="dp-t">${titel}</h2><button type="button" class="lb-x st-zu" aria-label="Schließen">${KREUZ}</button></div><div class="dp-i">${innen}</div>`;
    document.body.append(d); d.addEventListener('keydown', e => e.stopPropagation()); d.addEventListener('close', () => { d.remove(); window.STAND.pausiert(jetzt() - auf); });
    d.addEventListener('click', e => { if (e.target === d || e.target.closest('.st-zu')) d.close(); });
    d.showModal(); d.focus(); return d; }
  function fenster() { if (dialogDa()) return; sichern();
    const etwas = Object.values(lesen().t[heute()] || {}).some(z => z[2] || z[0] >= 5), q = etwas && codeVon(adresse()), app = hatConcierge();
    const HINWEIS = 'Tippe auf den Code, um deinen Lernfortschritt zu sichern.';
    const d = flaeche('Dein Lernparcours', `<div class="dp-o">${q ? `<button type="button" class="dp-c" aria-label="Lernfortschritt sichern">${codeBild(codeTeile(q))}</button>` : ''}<p class="dp-h" role="status">${etwas ? HINWEIS : 'Hier siehst du, was du heute geübt hast. Übe zuerst ein Thema.'}</p></div>${etwas ? uebersicht() : ''}`);
    const k = d.querySelector('.dp-c'), h = d.querySelector('.dp-h'); if (k) k.onclick = async () => { if (arbeitet) return; arbeitet = true; k.blur();
      const laedt = async () => { try { await zeitKarte(); h.textContent = 'Deine Karte ist gesichert.'; } catch (e) { h.textContent = 'Das hat nicht geklappt. Tippe noch einmal auf den Code.'; } arbeitet = false; };
      if (!app) return laedt(); location.href = APP + packen(); setTimeout(() => { if (!document.hidden) laedt(); else arbeitet = false; }, 2500); }; }   // öffnet sich die App nicht, gibt es die Karte
  kopf.onclick = e => { e.preventDefault(); kopf.blur(); fenster(); };

  // Concierge öffnet das Basistraining mit ?concierge. Das Gerät merkt sich das (?concierge=0 vergisst es wieder)
  { const q = new URLSearchParams(location.search); if (q.has('concierge')) try { q.get('concierge') === '0' ? localStorage.removeItem(MERKER) : localStorage.setItem(MERKER, '1'); } catch (e) {} }

  window.STAND = {
    los(t) { if (!thema || thema.id !== t.id) { sichern(); probe = { r: 0, n: 0 }; } thema = t; },             // t: { id, fach, name, k }
    antwort(richtig, check) { const z = check ? probe : offen; z.n++; if (richtig) z.r++; },   // check: gilt erst mit gilt(); ein abgebrochener Check zählt nur als Zeit
    gilt() { offen.n += probe.n; offen.r += probe.r; probe = { r: 0, n: 0 }; },
    verwerfen() { probe = { r: 0, n: 0 }; },
    uhr: () => performance.now() - pause,                                          // Uhr der Checks: steht still, solange ein Fenster offen ist
    schritt(id, k) { sichern(); const st = lesen(), z = (st.t[heute()] || {})[id]; if (z) { z[3] = k; schreiben(st); } },
    wert(id, zahl) { sichern(); const st = lesen(), z = (st.t[heute()] || {})[id]; if (z) { z[6] = zahl; schreiben(st); } },   // Messwert der letzten Runde (Lesen)
    pausiert(ms) { pause += ms; beruehrt(); },                                     // Fenster „Fehler melden“ war so lange offen
    karte,                                                                         // karte(Adresse, { titel, gross, klein, farbe, name }): Bild mit QR-Code laden (Lese-Check)
    ansehen: code => { const D = auspacken(code); return D && D.map(({ tag, Z }) => `<p class="dp-t">${tag}</p>${uebersicht(Z)}`).join(''); },   // Übersicht aus dem Code einer Karte
    code: { teile: codeTeile, svg: codeSvg, malen: codeMalen, farbe: CODE },       // dieselben Codes überall: Meldung, Vokabelliste, Lernblatt
    beimOeffnen: null, packen, kapsel, flaeche,
  };
  kapsel();
})();
