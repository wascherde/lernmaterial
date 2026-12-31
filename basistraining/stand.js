// Übungszeit: misst nur in diesem Fenster, wie lange und was geübt wurde. Die Kapsel oben zeigt die Minuten; Antippen lädt sofort die Karte mit dem QR-Code herunter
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

  // ---------------- Kapsel
  const heuteMin = () => Math.floor(Object.values(lesen().t[heute()] || {}).reduce((n, z) => n + z[0], 0) / 60);
  // Kurz gesagt, was heute geübt wurde. Ohne Fächer, damit die Karte gleich bleibt, wenn welche dazukommen; wie viel je Fach und Thema steht im Code
  const kurz = () => { const Z = Object.values(lesen().t[heute()] || {}).filter(z => z[2] || z[0] >= 5), n = Z.reduce((a, z) => a + z[2], 0), r = Z.reduce((a, z) => a + z[1], 0); return [['Themen', `${Z.length}`], ['Aufgaben', `${n}`], ['Richtig', n ? `${Math.round(r / n * 100)} %` : '–']]; };
  const UHR = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="#1557C8" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="13.6" r="8"/><path d="M12 9.4v4.2l2.6 1.6M9.6 2.4h4.8M12 2.4v3.2M18.4 6.2l1.3 1.3"/></svg>';
  const HAKEN = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="#1557C8" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.6l4.6 4.6L19.4 7.400"/></svg>';
  const minuten = n => `${n} Minute${n === 1 ? '' : 'n'}`;
  const knopf = document.createElement('button'); knopf.type = 'button'; knopf.className = 'kapsel'; $('header').append(knopf);
  // Ganze Minuten: Mit Sekunden wäre zu sehen, dass die Messung ohne Eingabe stehen bleibt
  let sagtUhr = 0; const malen = (zeichen, text) => { knopf.innerHTML = `<span>${zeichen}${text}</span>`; };
  function kapsel() { const min = heuteMin(); if (sagtUhr || knopf.dataset.min === String(min)) return; knopf.dataset.min = min; malen(UHR, `${min} min`); knopf.setAttribute('aria-label', `Heute ${minuten(min)} geübt. Karte herunterladen`); }
  const sagt = (zeichen, text) => { clearTimeout(sagtUhr); malen(zeichen, text); sagtUhr = setTimeout(() => { sagtUhr = 0; delete knopf.dataset.min; kapsel(); }, 2200); };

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
  const adresse = () => location.origin + location.pathname + '#' + packen();
  // mindestens Größe 6 (41 Kästchen), damit die Codes auf allen Karten gleich fein aussehen
  const codeVon = text => { const mit = v => { const q = qrcode(v, 'L'); q.addData(text); q.make(); return q; }; try { const q = mit(0); return q.getModuleCount() < 41 ? mit(6) : q; } catch (e) { return null; } };
  const EINFACH = '#1a1a1a', GRAU = '#595959';
  function codeTeile(q) { const n = q.getModuleCount(), marke = (a, b) => (a < 7 && b < 7) || (a < 7 && b >= n - 7) || (a >= n - 7 && b < 7);
    const an = (a, b) => a < n && b < n && q.isDark(a, b) && !marke(a, b); let d = '';
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) if (an(i, j)) d += `M${j + .5} ${i + .5}h${an(i, j + 1) ? 1 : 0.001}${an(i + 1, j) ? `M${j + .5} ${i + .5}v1` : ''}`;
    return { n, d, augen: [[0, 0], [0, n - 7], [n - 7, 0]] }; }

  // ---------------- Karte zum Aufheben, wie in Wallet: eine Vorlage für jeden Zweck, immer 1500 × 2100 Pixel, PNG mit durchsichtigen Ecken. Jede Angabe hat ihren festen Platz:
  // oben Logo, titel und Datum · eine Zeile große Felder (gross) · eine Zeile kleine Felder (klein) · Code · eine Zeile fuss. Die Karte ist weiß, Farbe haben nur die Wortmarke, große Werte und die Ecken des Codes.
  // gross, klein: [[Beschriftung, Wert], …], höchstens drei nebeneinander; steht bei gross nur eins, bekommt es die ganze Breite. farbe: aus KARTE, name: Anfang des Dateinamens
  const KARTE = { blau: '#1557C8', orange: '#C2510C' };   // Wascherde-Farben je Zweck, dunkel genug als Schrift auf Weiß: blau = Übungszeit, orange = Checks
  const eck = (c, x, y, w, h, r) => { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); };
  async function bild(code, { titel, gross, klein, fuss, farbe = 'blau', name }) {
    try { await Promise.all([500, 600, 700, 800].map(g => document.fonts.load(`${g} 40px Inter`))); } catch (e) {}
    const logo = new Image(); logo.src = 'logo.png'; try { await logo.decode(); } catch (e) {}
    const B = 1000, H = 1400, X = 64, SP = (B - 2 * X) / 3, cv = document.createElement('canvas'); cv.width = B * 1.5; cv.height = H * 1.5; const c = cv.getContext('2d'), F = 'Inter, -apple-system, sans-serif'; c.scale(1.5, 1.5);
    const t = (x, X, Y, g, dick, platz = B, rechts) => { do c.font = `${dick} ${g}px ${F}`; while (c.measureText(x).width > platz && --g > 20); c.fillText(x, rechts ? X - c.measureText(x).width : X, Y); return c.measureText(x).width; };
    const feld = ([kopf, wert], X, Y, g, platz, rechts, bunt) => { c.fillStyle = GRAU; t(kopf, X, Y, 28, 600, platz, rechts); c.fillStyle = bunt ? KARTE[farbe] : EINFACH; t(wert, X, Y + 14 + g * .86, g, 700, platz, rechts); };
    c.fillStyle = '#fff'; eck(c, 1.5, 1.5, B - 3, H - 3, 72); c.fill(); c.strokeStyle = '#D1D1D6'; c.lineWidth = 3; c.stroke();
    c.drawImage(logo, X, 66, 96, 96);
    c.fillStyle = EINFACH; t(titel, X + 124, 112, 46, 700, 480); if ('letterSpacing' in c) c.letterSpacing = '3px'; c.fillStyle = '#2e7fe0'; const lc = t('LERNCAMPUS ', X + 124, 152, 22, 800); c.fillStyle = '#f2852b'; t('WASCHERDE', X + 124 + lc, 152, 22, 800); if ('letterSpacing' in c) c.letterSpacing = '0px';
    const d0 = new Date(); feld([d0.toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' }) + ' Uhr', d0.toLocaleDateString('de-DE', { day: '2-digit', month: '2-digit', year: 'numeric' })], B - X, 98, 40, 260, true);
    gross.forEach((f, i) => feld(f, X + i * SP, 262, 88, gross.length > 1 ? SP - 24 : B - 2 * X, false, true)); klein.forEach((f, i) => feld(f, X + i * SP, 424, 50, SP - 24));
    const S = 680, py = 564;
    const { n, d, augen } = code; c.save(); c.translate((B - S) / 2, py); c.scale(S / n, S / n); c.strokeStyle = EINFACH; c.lineWidth = .96; c.lineCap = c.lineJoin = 'round'; c.stroke(new Path2D(d));
    augen.forEach(([a, b]) => { c.strokeStyle = c.fillStyle = KARTE[farbe]; c.lineWidth = 1; eck(c, b + .5, a + .5, 6, 6, 1.7); c.stroke(); eck(c, b + 2, a + 2, 3, 3, .9); c.fill(); }); c.restore();
    c.font = `600 28px ${F}`; c.fillStyle = GRAU; t(fuss, (B - c.measureText(fuss).width) / 2, 1340, 28, 600);
    return new Promise(ok => cv.toBlob(b => ok(b && new File([b], `${name} - ${new Date().toLocaleDateString('de-DE')}.png`, { type: 'image/png' })), 'image/png'));
  }
  const laden = datei => { const a = document.createElement('a'); a.href = URL.createObjectURL(datei); a.download = datei.name; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 20000); };

  // ---------------- Antippen: kein Fenster, sofort die Karte
  const hatConcierge = () => { try { return localStorage.getItem(MERKER) === '1'; } catch (e) { return false; } };
  let arbeitet = false;
  const karte = async (adresse, was) => { const q = codeVon(adresse), datei = q && await bild(codeTeile(q), was); if (!datei) throw 0; laden(datei); };
  async function zeitKarte() { if (arbeitet) return; arbeitet = true; try { await karte(adresse(), { titel: 'Parcours', name: 'Parcours', gross: [['Geübt', minuten(heuteMin())]], klein: kurz(), fuss: 'Mit Concierge einscannen. Jeder Code zählt nur einmal.' }); sagt(HAKEN, 'Geladen'); } catch (e) { sagt(UHR, 'Noch einmal'); } arbeitet = false; }
  knopf.onclick = () => { knopf.blur(); sichern(); kapsel(); if (!heuteMin()) return sagt(UHR, 'Erst üben');
    if (!hatConcierge()) return zeitKarte(); location.href = APP + packen(); setTimeout(() => { if (!document.hidden) zeitKarte(); }, 2500); };   // öffnet sich die App nicht, gibt es die Karte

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
    karte,                                                                         // karte(Adresse, { titel, gross, klein, fuss, farbe, name }): Bild mit QR-Code laden (Lese-Check)
    beimOeffnen: null, packen, kapsel,
  };
  kapsel();
})();
