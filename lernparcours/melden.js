// Fehler melden: Der Knopf ([data-bug]) ist immer da: in der Kopfzeile links neben der Zeit (im Chat steht dort das i, das Melden ist im Fenster „Info“), in der Übung neben der Glühbirne. MELDEN.knopf() gibt zusätzlich den Käfer allein aus. Das Kind wählt, was nicht stimmt; daraus entsteht ein Code mit allem, was man zum Nachstellen braucht.
// Es wird nichts verschickt und nichts gespeichert: Alles steckt im QR-Code. Wer ihn scannt, öffnet #m1.… und sieht dieselbe Aufgabe wieder.
// index.html ruft MELDEN.aufgabe(a) beim Zeigen und MELDEN.antwort(w) beim Antworten auf und setzt MELDEN.app (Hilfen zum Anzeigen).
(() => {
  const $ = s => document.querySelector(s), esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const GRUND = ['Die Lösung stimmt nicht', 'Ich kann nicht weiter', 'Etwas sieht komisch aus', 'Etwas anderes'], MAX = 1500, TEXT = 200;
  const FASSUNG = ((document.currentScript || {}).src || '').replace(/^.*-(bt\d+).*$/, '$1');
  let jetzt = null, davor = null, fehler = '';
  // Beim Üben ist die Kopfzeile ausgeblendet. Die letzte Aufgabe bleibt darum bis zum Schließen des Fensters gemerkt und lässt sich danach vom Menü oder vom Ergebnis aus melden
  const LETZTE = 'bt-letzte', kern = x => { const a = schlank(x.a), o = { q: lesbar(x.a).slice(0, 400), l: wert(x.a, x.a.wort || x.a.l).slice(0, 120), t: wert(x.a, x.w).slice(0, 120) }; if (a) o.a = a; if (x.w !== undefined) o.w = x.w; return o; };
  const letzte = () => { try { return JSON.parse(sessionStorage.getItem(LETZTE)); } catch (e) { return null; } }, sichern = () => { try { sessionStorage.setItem(LETZTE, JSON.stringify({ thema: jetzt.thema, k: kern(jetzt) })); } catch (e) {} };
  const merke = m => { fehler = String(m).slice(0, 140); };
  addEventListener('error', e => { if (e.message) merke(`${e.message} (${(e.filename || '').split('/').pop().split('?')[0]}:${e.lineno})`); });
  addEventListener('unhandledrejection', e => merke((e.reason && e.reason.message) || e.reason));

  // ---------------- Verpacken: JSON, verkleinert (wenn der Browser es kann), als Text für die Adresse
  const b64 = u => { let s = ''; u.forEach(b => { s += String.fromCharCode(b); }); return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); };
  const u8 = t => Uint8Array.from(atob(t.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0));
  const strom = async (u, S) => new Uint8Array(await new Response(new Blob([u]).stream().pipeThrough(S)).arrayBuffer());
  const packen = async o => { const u = new TextEncoder().encode(JSON.stringify(o)); try { return 'z' + b64(await strom(u, new CompressionStream('deflate-raw'))); } catch (e) { return 'j' + b64(u); } };
  const entpacken = async t => { let u = u8(t.slice(1)); if (t[0] === 'z') u = await strom(u, new DecompressionStream('deflate-raw')); return JSON.parse(new TextDecoder().decode(u)); };
  // Aus der Adresse kommt fremder Text. Alles, was nach HTML aussieht, macht die Aufgabe ungültig; sie wird dann nur als Text gezeigt
  const sauber = x => typeof x === 'string' ? !/["`]|<[a-z\/!?]|\bon\w+\s*=/i.test(x) : !x || typeof x !== 'object' || Object.entries(x).every(([k, v]) => sauber(k) && sauber(v));
  // Aufgabe ohne Bilder als HTML; sind Zeichnungen darin, reicht die Aufgabe, aus der sie entstehen (roh)
  const schlank = a => { if (a.gs) return { gs: a.gs }; if (a.en || a.v) return null; if (a.roh) return { roh: schlank(a.roh), k: a.k };
    const { key, roh, antwort, richtig, ms, ...o } = a; if (o.wahl) o.wahl = o.wahl.map(({ h, ...w }) => h && /^</.test(h) ? null : w); return (o.wahl && o.wahl.includes(null)) || o.svg || !sauber(o) ? null : o; };

  // ---------------- Lesbar: Aufgabe, Lösung und Antwort als Text
  const zahl = v => String(v).replace('.', ',');
  function lesbar(a, kurz) {   // kurz: jede Angabe in eigener Zeile, ohne Auswahl (Ergebnisseite)
     const p = a.paare; let t = [a.auf, a.titel && `„${a.titel}“`, a.text, a.zeilen && a.zeilen.join(' '), a.weg && a.weg.join('; '), a.felder && a.felder.join('; ').replace(/\{[^}]*\}/g, '__').replace(/\u2039([^|\u203a]*)\|[^\u203a]*\u203a/g, '$1'), a.t && a.t !== '?' && a.t];
    if (a.satz) t.push(a.wahl.map(w => w.n).join(' ')); else if (a.wahl && !kurz) t.push('Auswahl: ' + a.wahl.map(w => w.n).join(' | '));
    if (a.ord && !kurz) t.push('Karten: ' + a.ord.join(' | '));
    if (p && !(kurz && p.l)) t.push(p.l ? p.l.join(' | ') + ' – ' + p.r.join(' | ') : [p.text, p.worte && p.worte.join(' '), p.saetze && p.saetze.join(' '), p.teile && p.teile.join(p.wort ? '' : ' '), p.zeilen && p.zeilen.join('; '), p.woerter && p.woerter.join(' '), p.wort && !p.teile && p.wort, p.karten && !kurz && 'Karten: ' + p.karten.join(' | ')].filter(Boolean).join(' '));
    return kurz ? t.filter(Boolean).map(x => String(x).replace(/\s+/g, ' ')).join('\n') : t.filter(Boolean).join(' · ').replace(/\s+/g, ' '); }
  function wert(a, w) { if (w === undefined || w === null) return ''; const p = a.paare, I = () => String(w).split(' ').map(Number);
    if (w === -1 && (a.wahl || a.ord || a.wort)) return 'Weiß ich nicht';
    if (a.wahl) return a.wahl[w] ? a.wahl[w].n : String(w);
    if (a.ord) return String(w).split(' ').map(b => a.ord['ABCDE'.indexOf(b)]).join(' → ');
    if (p && p.l) return I().map((r, i) => isNaN(r) ? '' : `${p.l[i]} – ${p.r[r]}`).filter(Boolean).join('; ');
    if (p) { if (p.kaesten) return p.kaesten.map((t, n) => `${t}: ${p.karten.filter((_, k) => I()[k] === n).join(', ') || '–'}`).join('; '); if (p.worte) return I().map(i => p.worte[i]).join(', '); if (p.saetze) return p.saetze[+w]; if (p.teile) return p.teile.map((x, i) => x + (I().includes(i) ? p.zeichen : p.wort ? '' : ' ')).join(''); if (p.zeilen || p.woerter) return (p.zeilen || p.woerter)[+w]; if (p.karten && !p.strahl) return I().map(i => isNaN(i) ? '__' : p.karten[i]).join('; '); return String(w); }
    return Array.isArray(w) ? w.map(zahl).join('; ') : typeof w === 'number' ? zahl(w) : String(w); }

  // ---------------- Gerät
  const geraet = () => { const u = navigator.userAgent, t = navigator.maxTouchPoints > 1, v = r => (u.match(r) || [])[1] || '';
    const g = /iPhone/.test(u) ? 'iPhone' : /iPad/.test(u) || (/Macintosh/.test(u) && t) ? 'iPad' : /Android/.test(u) ? 'Android' : /Macintosh/.test(u) ? 'Mac' : /Windows/.test(u) ? 'Windows' : 'anderes Gerät';
    const b = /Edg\//.test(u) ? 'Edge ' + v(/Edg\/(\d+)/) : /Firefox|FxiOS/.test(u) ? 'Firefox ' + v(/(?:Firefox|FxiOS)\/(\d+)/) : /Chrome|CriOS/.test(u) ? 'Chrome ' + v(/(?:Chrome|CriOS)\/(\d+)/) : 'Safari ' + v(/Version\/([\d.]+)/);
    return `${g}, ${b.trim()}, ${innerWidth} × ${innerHeight}`; };
  const kennung = t => { let h = 2166136261; for (const c of t) h = Math.imul(h ^ c.charCodeAt(0), 16777619) >>> 0; const Z = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; let o = ''; for (let i = 0; i < 4; i++) { o += Z[h % 32]; h = Math.floor(h / 32); } return o; };   // ohne I, O, 0, 1

  // ---------------- Fenster
  const ZU = '<button type="button" class="st-zu" aria-label="Schließen"><span><svg viewBox="0 0 14 14" fill="none" stroke="#595959" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M2 2l10 10M12 2L2 12"/></svg></span></button>';
  const KAEFER = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8.2 8.4a3.8 3.8 0 0 1 7.600 0"/><rect x="7" y="8.400" width="10" height="11.600" rx="5"/><path d="M12 12v8M7 11.500 3.800 9.400M17 11.500l3.200-2.100M7 14.500H3.400M17 14.500h3.600M7.600 17.600 4.600 20M16.400 17.600l3 2.400M9.300 5.200 7.800 3.400M14.700 5.200l1.500-1.800"/></svg>';
  const wahl = (name, xs, an) => `<div class="me-w" role="radiogroup" aria-label="${name}">${xs.map(([v, t]) => `<button type="button" role="radio" aria-checked="${v === an}" data-n="${name}" data-v="${v}">${esc(t)}</button>`).join('')}</div>`;
  function oeffnen() {
    if ($('dialog[open]')) return; if (window.STAND && STAND.beimOeffnen) STAND.beimOeffnen();
    const auf = performance.now(), da = $('#aufgabe') ? jetzt : null, alt = da ? davor : jetzt || letzte(), titel = ($('#app h1') || {}).textContent || ($('#wort') && MELDEN.app.thema()) || ($('#chat') ? 'Startseite' : ''), wo = [da && ['da', 'Diese Aufgabe'], !da && ['seite', 'Diese Seite'], alt && ['alt', da ? 'Die Aufgabe davor' : 'Die letzte Aufgabe']].filter(Boolean);
    const st = { wo: wo[0][0], grund: null }, d = document.createElement('dialog'); d.className = 'stand melden';
    d.innerHTML = `<div class="st-kopf"><h2>Fehler melden</h2>${ZU}</div>${wo.length > 1 ? wahl('wo', wo, st.wo) : ''}<div class="me-l">Was stimmt nicht?</div><select class="me-s" aria-label="Was stimmt nicht?"><option value="">Bitte auswählen</option>${GRUND.map((t, i) => `<option value="${i}">${t}</option>`).join('')}</select>
      <textarea rows="2" enterkeyhint="send" maxlength="${TEXT}" aria-label="Was ist passiert?" placeholder="Was ist passiert? Du kannst das Feld auch leer lassen."></textarea><p class="me-h">Schreibe keinen Namen dazu.</p><button type="button" class="st-app" disabled>Weiter</button>`;
    d.onclick = e => { if (e.target === d || e.target.closest('.st-zu')) return d.close(); const b = e.target.closest('[role=radio]');
      if (b) { st[b.dataset.n] = b.dataset.v; d.querySelectorAll(`[data-n="${b.dataset.n}"]`).forEach(x => x.setAttribute('aria-checked', x === b)); bereit(); }
      else if (e.target.closest('.st-app')) los(); };
    d.querySelector('.me-s').onchange = e => { st.grund = e.target.value || null; bereit(); };
    const feld = d.querySelector('textarea'), bereit = () => { d.querySelector('.st-app').disabled = st.grund === null && !feld.value.trim(); };
    let laeuft = false; const los = async () => { if (laeuft) return; laeuft = true; const x = st.wo === 'da' ? da : st.wo === 'alt' ? alt : null; zeigeCode(d, await bauen(x, st.grund === null ? GRUND.length - 1 : +st.grund, feld.value.trim(), titel)); };   // nur Text ohne Auswahl: „Etwas anderes“
    feld.oninput = bereit; feld.onkeydown = e => { if (e.key !== 'Enter' || e.shiftKey || e.isComposing) return; e.preventDefault(); if (feld.value.trim()) los(); };   // Eingabetaste schickt ab
    d.addEventListener('keydown', e => e.stopPropagation());   // sonst tippt man nebenbei die Antwort ein
    d.addEventListener('close', () => { d.remove(); if (window.STAND && STAND.pausiert) STAND.pausiert(performance.now() - auf); });
    document.body.append(d); d.showModal(); if (document.activeElement) document.activeElement.blur();
  }
  async function bauen(x, grund, text, titel) {
    const m = { g: grund, x: text, f: FASSUNG, u: geraet(), z: Math.round(Date.now() / 6e4), h: x ? x.thema : titel }; if (fehler) m.e = fehler;
    const k = x && (x.k || kern(x)); if (k) { if (k.a) m.a = k.a; if (k.w !== undefined) m.w = k.w; if (!k.a || k.a.gs) { m.q = k.q; m.l = k.l; m.w = k.t; } }
    const adr = async () => location.origin + location.pathname + '#m1.' + await packen(m); let url = await adr();
    if (url.length > MAX && m.a) { delete m.a; m.q = k.q.slice(0, 300); m.l = k.l.slice(0, 100); m.w = k.t.slice(0, 100); url = await adr(); }   // zu groß für einen gut lesbaren Code: nur als Text
    return { m, url, nr: kennung(url.split('#m1.')[1]) };
  }
  // ---------------- QR-Code, auch als Bild zum Sichern oder Teilen
  const pfad = q => { const n = q.getModuleCount(); let p = ''; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) if (q.isDark(i, j)) { let k = j; while (k < n && q.isDark(i, k)) k++; p += `M${j} ${i}h${k - j}v1h${j - k}z`; j = k; } return { n, p }; };
  function zeigeCode(d, r) {
    const q = qrcode(0, 'L'); q.addData(r.url); q.make(); const c = pfad(q);
    d.innerHTML = `<div class="st-kopf"><h2>Meldung ${r.nr}</h2>${ZU}</div><p class="me-t">Zeige den Code deiner Lehrkraft oder schicke ihn ihr als Bild.</p>
      <svg class="me-code" viewBox="-2 -2 ${c.n + 4} ${c.n + 4}" role="img" aria-label="QR-Code der Meldung" shape-rendering="crispEdges"><path d="${c.p}" fill="#1a1a1a"/></svg><button type="button" class="st-app">Als Bild sichern</button>`;
    d.scrollTop = 0; let datei = null; const fertig = bild(c, r).then(f => { datei = f; }).catch(() => {});
    d.onclick = async e => { if (e.target === d || e.target.closest('.st-zu')) return d.close(); if (!e.target.closest('.st-app')) return; if (!datei) await fertig; if (!datei) return;
      if (matchMedia('(pointer: coarse)').matches && navigator.canShare && navigator.canShare({ files: [datei] })) { try { await navigator.share({ files: [datei] }); } catch (x) {} return; }
      const a = document.createElement('a'); a.href = URL.createObjectURL(datei); a.download = datei.name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 20000); };
  }
  async function bild(c, r) {
    try { await Promise.all([600, 800].map(g => document.fonts.load(`${g} 40px Inter`))); } catch (e) {}
    const B = 1080, R = 90, S = B - 2 * R, H = 330 + S + R, cv = document.createElement('canvas'); cv.width = B; cv.height = H; const k = cv.getContext('2d'), t = (x, y, g, d, f) => { let q = g; do { k.font = `${d} ${q}px Inter, -apple-system, sans-serif`; } while (k.measureText(x).width > S && --q > 20); k.fillStyle = f; k.fillText(x, R, y); };
    k.fillStyle = '#fff'; k.fillRect(0, 0, B, H); t('Meldung ' + r.nr, 150, 72, 800, '#1a1a1a'); t('Lernparcours' + (r.m.h ? ', ' + r.m.h : ''), 212, 36, 600, '#6e6e73'); t(GRUND[r.m.g], 264, 36, 600, '#6e6e73');
    k.save(); k.translate(R, 320); k.scale(S / c.n, S / c.n); k.fillStyle = '#1a1a1a'; k.fill(new Path2D(c.p)); k.restore();
    return new Promise(ok => cv.toBlob(b => ok(b && new File([b], `Meldung ${r.nr}.png`, { type: 'image/png' })), 'image/png'));
  }

  // ---------------- Meldung ansehen (#m1.…)
  async function ansehen(code, getestet) {
    const A = MELDEN.app; let m = null; try { m = await entpacken(code); } catch (e) {} if (!m || typeof m !== 'object') { A.zeige('<div class="stack"><div class="card stack mitte"><h1>Diese Meldung lässt sich nicht lesen</h1><p style="margin:0">Der Code ist unvollständig. Scanne ihn noch einmal.</p></div></div>'); return; }
    let a = null, gleich = true; try { if (m.a && sauber(m.a)) a = A.bauen(m.a); } catch (e) {}
    if (a && m.a.gs && lesbar(a).slice(0, 400) !== m.q) { gleich = false; a = null; }   // Grundschul-Check wurde seitdem geändert
    const nr = kennung(code), frage = a ? lesbar(a) : m.q, zeilen = [['Problem', GRUND[m.g]], ['Nachricht', m.x], ['Thema', [m.h, a && a.k].filter(Boolean).join(', ')], ['Aufgabe', frage], ['Richtige Lösung', a ? wert(a, a.wort || a.l) : m.l], ['Antwort', a && !m.a.gs ? wert(a, m.w) : m.w], ['Technischer Fehler', m.e], ['Gerät', m.u], ['Fassung', m.f], ['Zeit', new Date(m.z * 6e4).toLocaleString('de-DE', { dateStyle: 'medium', timeStyle: 'short' })]].filter(z => z[1]);
    A.zeige(`<div class="stack"><div class="card stack"><h1 style="margin:0">Meldung ${nr}</h1>${getestet ? `<p class="me-e">${esc(getestet)}</p>` : ''}${gleich ? '' : '<p class="me-e">Diese Aufgabe wurde seit der Meldung geändert.</p>'}<dl class="me-d">${zeilen.map(([k, v]) => `<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl></div>
      ${a ? '<button class="los" id="me-auf">Aufgabe öffnen</button>' : ''}<button class="${a ? 'zweit' : 'los'}" id="me-kop">Meldung kopieren</button></div>`);
    if (a) $('#me-auf').onclick = () => A.oeffnen(a, richtig => ansehen(code, `Eben getestet: Die Antwort wurde als ${richtig ? 'richtig' : 'falsch'} gewertet.`));
    $('#me-kop').onclick = async e => { const b = e.currentTarget, x = [`Fehlermeldung ${nr} aus dem Lernparcours`, ...zeilen.map(([k, v]) => `${k}: ${v}`), 'Adresse: ' + location.href].join('\n'); try { await navigator.clipboard.writeText(x); } catch (f) { const f2 = document.createElement('textarea'); f2.value = x; document.body.append(f2); f2.select(); document.execCommand('copy'); f2.remove(); } b.textContent = 'Kopiert'; setTimeout(() => { b.textContent = 'Meldung kopieren'; }, 1600); };
  }

  const knopf = () => `<button type="button" class="kaefer" aria-label="Fehler melden"><span>${KAEFER}</span></button>`;
  document.addEventListener('click', e => { if (e.target.closest && e.target.closest('.kaefer, [data-bug]')) { if (document.activeElement) document.activeElement.blur(); oeffnen(); } });
  window.MELDEN = { app: null, knopf, ansehen, lesbar, wert, bauen, packen, entpacken, sauber,
    aufgabe(a) { if (jetzt && jetzt.a === a) return; davor = jetzt; jetzt = { a, thema: this.app ? this.app.thema() : '' }; sichern(); },
    antwort(w) { if (jetzt) { jetzt.w = w; sichern(); } } };
})();
