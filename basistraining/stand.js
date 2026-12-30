// Übungszeit: misst nur auf diesem Gerät, wie lange und was geübt wurde. Oben die Kapsel, darunter öffnet sich die Übersicht mit QR-Code
// oder, wenn Concierge auf dem Gerät ist, mit einem Knopf. Kein Name, kein Server: Alles steht im Speicher des Browsers.
(() => {
  const FARBE = { mathe: '#1E6EF4', deutsch: '#DFA000', englisch: '#DB3338' };
  const SPEICHER = 'bt-stand', MERKER = 'bt-concierge', TAGE = 60;     // so viele Tage bleiben im Gerät
  const PAUSE = 30, PAUSE_LANG = 90;                                   // Sekunden ohne Eingabe, die noch zählen (lang: Lesetexte, schriftliches Rechnen)
  const APP = 'concierge://stand?d=';                                  // Adresse, unter der Concierge den Stand annimmt
  const $ = s => document.querySelector(s), esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const tagVon = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`, heute = () => tagVon(new Date());

  // ---------------- Speicher. Tag → Thema → [Sekunden, richtig, Aufgaben, Schritt, Fach, Name, Messwert, Messwert als Text]
  let ersatz = null;   // falls der Browser nichts speichern darf: nur bis zum Neuladen
  const lesen = () => { let s = null; try { s = JSON.parse(localStorage.getItem(SPEICHER)); } catch (e) {} s = s || ersatz; return s && s.g && s.t ? s : { g: Math.random().toString(36).slice(2, 8), t: {} }; };
  const schreiben = s => { const grenze = tagVon(new Date(Date.now() - TAGE * 864e5)); Object.keys(s.t).forEach(t => { if (t < grenze) delete s.t[t]; }); ersatz = s; try { localStorage.setItem(SPEICHER, JSON.stringify(s)); } catch (e) {} };
  let thema = null, offen = { s: 0, r: 0, n: 0 }, probe = { r: 0, n: 0 };
  function sichern() {
    if (!thema || !(offen.s || offen.n)) return;
    const st = lesen(), tag = st.t[heute()] = st.t[heute()] || {}, z = tag[thema.id] = tag[thema.id] || [0, 0, 0, '', thema.fach, thema.name];
    z[0] = Math.round((z[0] + offen.s) * 10) / 10; z[1] += offen.r; z[2] += offen.n; if (thema.k) z[3] = thema.k; z[4] = thema.fach; z[5] = thema.name;
    offen = { s: 0, r: 0, n: 0 }; schreiben(st);
  }

  // ---------------- Zeit messen: nur bei sichtbarer Aufgabe, geschlossener Übersicht und solange etwas eingegeben wird
  let eingabe = 0, letzter = performance.now(), uebte = false, seit = 0, pause = 0, zuGeht = 0;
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
    if (!u && uebte) { sichern(); kapsel(); }     // Runde vorbei: erst jetzt springt die Zahl
    else if (offen.s >= 5) sichern();
    uebte = u;
  }, 500);
  addEventListener('pagehide', sichern); document.addEventListener('visibilitychange', () => { if (document.hidden) sichern(); });

  // ---------------- Kapsel
  const liste = () => { const xs = Object.entries(lesen().t[heute()] || {}).map(([id, z]) => ({ id, s: z[0], r: z[1], n: z[2], fach: z[4], name: z[5], wert: z[7] })).filter(x => x.n || x.s >= 5).sort((a, b) => b.s - a.s);
    const min = Math.floor(xs.reduce((n, x) => n + x.s, 0) / 60); xs.forEach(x => { x.m = Math.floor(x.s / 60); });
    let rest = min - xs.reduce((n, x) => n + x.m, 0); [...xs].sort((a, b) => b.s % 60 - a.s % 60).forEach(x => { if (rest > 0) { x.m++; rest--; } });   // die Zeilen ergeben zusammen die Zahl oben
    return { xs, min }; };
  const UHR = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="#1E6EF4" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.2 2"/></svg>';
  const minuten = n => `${n} Minute${n === 1 ? '' : 'n'}`, zeitText = x => x.m ? `${x.m} min` : 'unter 1 min';
  const knopf = document.createElement('button'); knopf.type = 'button'; knopf.className = 'kapsel'; $('header').append(knopf);
  function kapsel() { const { min } = liste(); knopf.innerHTML = `<span>${UHR}${min} min</span>`; knopf.setAttribute('aria-label', `Heute ${minuten(min)} geübt. Übersicht öffnen`); }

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
  // Vor dem # steht, wo es weitergeht: ?w=uf7~gk4 (neueste zuerst). Wer den Code auf einem anderen Gerät scannt, übt dort weiter. Concierge braucht nur den Teil nach dem #
  const MERK = 12, merken = (id, k) => { const st = lesen(), w = st.w = st.w || {}; delete w[id]; w[id] = k; schreiben(st); };
  const adresse = () => { const w = Object.values(lesen().w || {}).reverse().slice(0, MERK); return location.origin + location.pathname + (w.length ? '?w=' + w.join('~') : '') + '#' + packen(); };
  const codeVon = text => { try { const q = qrcode(0, 'L'); q.addData(text); q.make(); return q; } catch (e) { return null; } };
  const EINFACH = '#1a1a1a', AUGE = '#1557C8';
  function codeTeile(q) { const n = q.getModuleCount(), marke = (a, b) => (a < 7 && b < 7) || (a < 7 && b >= n - 7) || (a >= n - 7 && b < 7);
    const an = (a, b) => a < n && b < n && q.isDark(a, b) && !marke(a, b); let d = '';
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) if (an(i, j)) d += `M${j + .5} ${i + .5}h${an(i, j + 1) ? 1 : 0.001}${an(i + 1, j) ? `M${j + .5} ${i + .5}v1` : ''}`;
    return { n, d, augen: [[0, 0], [0, n - 7], [n - 7, 0]] }; }
  const codeSvg = ({ n, d, augen }) => `<svg viewBox="0 0 ${n} ${n}" aria-hidden="true"><path d="${d}" fill="none" stroke="${EINFACH}" stroke-width=".96" stroke-linecap="round" stroke-linejoin="round"/>${augen.map(([a, b]) => `<rect x="${b + .5}" y="${a + .5}" width="6" height="6" rx="1.7" fill="none" stroke="${AUGE}"/><rect x="${b + 2}" y="${a + 2}" width="3" height="3" rx=".9" fill="${AUGE}"/>`).join('')}</svg>`;

  // ---------------- Karte zum Aufheben, wie in Wallet: immer 1500 × 2100 Pixel, PNG ohne Hintergrund (Ecken durchsichtig). Fächer, Themen und Aufgaben stehen nur im Code
  const eck = (c, x, y, w, h, r) => { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); };
  async function bild(code, { min }) {
    try { await Promise.all([500, 600, 700, 800].map(g => document.fonts.load(`${g} 40px Inter`))); } catch (e) {}
    const logo = new Image(); logo.src = 'logo.png'; try { await logo.decode(); } catch (e) {}
    const B = 1000, H = 1400, X = 72, S = B - 2 * X, yp = 392, cv = document.createElement('canvas'); cv.width = B * 1.5; cv.height = H * 1.5; const c = cv.getContext('2d'), F = 'Inter, -apple-system, sans-serif'; c.scale(1.5, 1.5);
    const t = (x, X, Y, g, dick, farbe, platz = B) => { do c.font = `${dick} ${g}px ${F}`; while (c.measureText(x).width > platz && --g > 20); c.fillStyle = farbe; c.fillText(x, X, Y); return c.measureText(x).width; };
    c.fillStyle = '#fff'; c.strokeStyle = '#D1D1D6'; c.lineWidth = 3; eck(c, 1.5, 1.5, B - 3, H - 3, 72); c.fill(); c.stroke();
    c.drawImage(logo, X, 64, 100, 100); t('Basistraining', X + 126, 111, 42, 700, '#1a1a1a'); if ('letterSpacing' in c) c.letterSpacing = '3.2px'; const w = t('LERNCAMPUS ', X + 126, 151, 23, 800, '#2e7fe0'); t('WASCHERDE', X + 126 + w, 151, 23, 800, '#f2852b'); if ('letterSpacing' in c) c.letterSpacing = '0px';
    t(minuten(min) + ' geübt', X, 278, 72, 800, '#1a1a1a', B - 2 * X); t(new Date().toLocaleString('de-DE', { weekday: 'long', day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' }) + ' Uhr', X, 332, 32, 500, '#595959');
    const { n, d, augen } = code; c.save(); c.translate((B - S) / 2, yp); c.scale(S / n, S / n); c.strokeStyle = EINFACH; c.lineWidth = .96; c.lineCap = c.lineJoin = 'round'; c.stroke(new Path2D(d));
    augen.forEach(([a, b]) => { c.strokeStyle = c.fillStyle = AUGE; c.lineWidth = 1; eck(c, b + .5, a + .5, 6, 6, 1.7); c.stroke(); eck(c, b + 2, a + 2, 3, 3, .9); c.fill(); }); c.restore();
    ['Concierge liest die Fächer, Themen und Aufgaben aus dem Code.', 'Jeder Code zählt nur einmal.', 'Auf einem anderen Gerät scannen und dort weiterüben.'].forEach((z, i) => { c.font = `500 27px ${F}`; t(z, (B - c.measureText(z).width) / 2, 1288 + i * 38, 27, 500, '#595959'); });
    return new Promise(ok => cv.toBlob(b => ok(b && new File([b], `Basistraining - ${new Date().toLocaleDateString('de-DE')}.png`, { type: 'image/png' })), 'image/png'));
  }
  async function bildSichern(datei) {
    if (!datei) return;
    if (matchMedia('(pointer: coarse)').matches && navigator.canShare && navigator.canShare({ files: [datei] })) { try { await navigator.share({ files: [datei] }); } catch (e) {} return; }   // Handy und iPad: „Bild sichern“ im Teilen-Menü
    const a = document.createElement('a'); a.href = URL.createObjectURL(datei); a.download = datei.name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 20000);
  }

  // ---------------- Übersicht
  const hatConcierge = () => { try { return localStorage.getItem(MERKER) === '1'; } catch (e) { return false; } };
  function oeffnen() {
    if (dialogDa()) return; sichern(); kapsel(); if (window.STAND.beimOeffnen) window.STAND.beimOeffnen();
    const st = liste(), { xs, min } = st, app = hatConcierge(), d = document.createElement('dialog'); d.className = 'stand'; const auf = jetzt();
    d.innerHTML = `<div class="st-kopf"><h2>Deine Übungszeit</h2><button type="button" class="st-zu" aria-label="Schließen"><span><svg viewBox="0 0 14 14" fill="none" stroke="#595959" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M2 2l10 10M12 2L2 12"/></svg></span></button></div>
      ${xs.length ? `<ul class="st-liste">${xs.map(x => `<li><i style="background:${FARBE[x.fach]}"></i><span><b>${esc(x.name)}</b>${x.n || x.wert ? `<small>${esc([x.n && `${x.r} von ${x.n} richtig`, x.wert].filter(Boolean).join('; '))}</small>` : ''}</span><em>${zeitText(x)}</em></li>`).join('')}<li class="st-summe"><span><b>Heute zusammen</b></span><em>${min ? min + ' min' : 'unter 1 min'}</em></li></ul>` : '<p class="st-leer">Heute hast du noch nicht geübt.</p>'}<div class="st-fuss"></div><div class="st-ecke">${window.MELDEN ? MELDEN.knopf() : ''}</div>`;
    const fuss = d.querySelector('.st-fuss'), da = Object.keys(lesen().t).length > 0;
    const code = () => { const q = codeVon(adresse()); if (!q || fuss.querySelector('.st-code')) return; const teile = codeTeile(q), b = document.createElement('button'); b.type = 'button'; b.className = 'st-code'; b.setAttribute('aria-label', 'QR-Code als Bild sichern'); b.innerHTML = codeSvg(teile); fuss.insertAdjacentHTML('beforeend', '<p class="st-hin">Scanne den Code auf einem anderen Gerät. Dann übst du dort weiter.</p>'); fuss.append(b);
      let datei = null; const fertig = bild(teile, st).then(f => { datei = f; }).catch(() => {}); b.onclick = async () => { if (!datei) await fertig; bildSichern(datei); }; };
    if (da && app) { const b = document.createElement('button'); b.type = 'button'; b.className = 'st-app'; b.textContent = 'In Concierge übernehmen'; fuss.append(b);
      b.onclick = () => { location.href = APP + packen(); setTimeout(() => { if (!document.hidden && d.open) code(); }, 2500); }; }   // öffnet sich nichts, gibt es den Code
    else if (da) code(); else fuss.remove();
    d.addEventListener('keydown', e => e.stopPropagation()); d.onclick = e => { if (e.target === d || e.target.closest('.st-zu, .kaefer')) { d.close(); knopf.blur(); } };   // der Käfer öffnet danach „Fehler melden“ (melden.js)
    d.addEventListener('close', () => { d.remove(); pause += jetzt() - auf; beruehrt(); knopf.blur(); });   // ohne Fokus, sonst öffnet die Eingabetaste die Übersicht wieder
    document.body.append(d); d.showModal(); if (document.activeElement) document.activeElement.blur();
  }
  knopf.onclick = oeffnen;

  // Concierge öffnet das Basistraining mit ?concierge. Das Gerät merkt sich das (?concierge=0 vergisst es wieder)
  { const q = new URLSearchParams(location.search); if (q.has('concierge')) try { q.get('concierge') === '0' ? localStorage.removeItem(MERKER) : localStorage.setItem(MERKER, '1'); } catch (e) {} }

  window.STAND = {
    los(t) { if (!thema || thema.id !== t.id) { sichern(); probe = { r: 0, n: 0 }; } thema = t; },             // t: { id, fach, name, k }
    antwort(richtig, check) { const z = check ? probe : offen; z.n++; if (richtig) z.r++; },   // check: gilt erst mit gilt(); ein abgebrochener Check zählt nur als Zeit
    gilt() { offen.n += probe.n; offen.r += probe.r; probe = { r: 0, n: 0 }; },
    verwerfen() { probe = { r: 0, n: 0 }; },
    uhr: () => performance.now() - pause,                                          // Uhr der Checks: steht still, solange die Übersicht offen ist
    schritt(id, k) { sichern(); const st = lesen(), z = (st.t[heute()] || {})[id]; if (z) z[3] = k; schreiben(st); merken(id, k); },
    merken, weiter: id => (lesen().w || {})[id] || '',                             // letzter Schritt in diesem Thema
    zuletzt: () => Object.values(lesen().w || {}).reverse(),                       // Merkzeichen, neueste zuerst: Schritt (uf7) oder Übung ohne Schritte (verben, vok-schule, lesen-text)
    uebernehmen(xs, idVon) { xs.slice(0, MERK).reverse().forEach(k => merken(idVon(k), k)); },   // Stand aus dem Code eines anderen Geräts. Minuten kommen nicht mit, sie zählen nur dort
    wert(id, zahl, text) { sichern(); const st = lesen(), z = (st.t[heute()] || {})[id]; if (z) { z[6] = zahl; z[7] = text; schreiben(st); } },   // Messwert der letzten Runde (Lesen)
    pausiert(ms) { pause += ms; beruehrt(); },                                     // Fenster „Fehler melden“ war so lange offen
    beimOeffnen: null, packen, kapsel,
  };
  kapsel();
})();
