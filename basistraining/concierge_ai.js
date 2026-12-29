// Schalter „Concierge AI“ mit Textfeld für die Chat-Startseite des Basistrainings.
// Das Textfeld ist nur zu sehen, wenn die Concierge AI an ist. An geht sie nur in der Schule: Die Fragen gehen an den Mac mini, in der Concierge-App über
// webkit.messageHandlers.conciergeAI, im Browser an den Server, der die Seite ausliefert. Fällt sie mitten im Gespräch aus, beantwortet
// concierge_ohne_ki.js die Frage noch mit einem geprüften Tipp und der Schalter springt zurück.
(() => {
  const app = document.getElementById('app'), verlauf = [];
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const bruch = s => esc(s).replace(/(^|[^\d,/])(\d{1,3})\/(\d{1,3})(?![\d/])/g, '$1<span class="ki-bruch"><i>$2</i><i>$3</i></span>');
  const BIRNE = '<svg viewBox="0 -960 960 960" aria-hidden="true"><path fill="currentColor" d="M480-80q-33 0-56.5-23.5T400-160h160q0 33-23.5 56.5T480-80ZM320-200v-80h320v80H320Zm10-120q-69-41-109.5-110T180-580q0-125 87.5-212.500T480-880q125 0 212.5 87.500T780-580q0 81-40.5 150T630-320H330Z"/></svg>';
  const PFEIL = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19V5M5.5 11.5 12 5l6.5 6.5" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const STERNE = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M10 4.5c.9 4.6 2.4 6.1 7 7-4.6.9-6.1 2.4-7 7-.9-4.6-2.4-6.1-7-7 4.6-.9 6.1-2.4 7-7ZM18.5 2c.4 2.1 1.1 2.800 3.200 3.200-2.1.4-2.800 1.1-3.200 3.200-.4-2.1-1.1-2.800-3.200-3.200 2.1-.4 2.800-1.1 3.200-3.200ZM18.5 15.5c.4 2.1 1.1 2.800 3.200 3.200-2.1.4-2.800 1.1-3.200 3.200-.4-2.1-1.1-2.800-3.200-3.200 2.1-.4 2.800-1.1 3.200-3.200Z"/></svg>';
  const APP = window.webkit && webkit.messageHandlers && webkit.messageHandlers.conciergeAI;
  const senden = async (weg, daten) => {
    if (APP) return JSON.parse(await APP.postMessage(JSON.stringify({ weg, daten })));
    const a = await fetch('/concierge-ai/' + weg, daten ? { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(daten) } : {}); if (!a.ok) throw new Error(a.status); return a.json();
  };
  const OHNE = window.CONCIERGE_OHNE_KI, warte = ms => new Promise(r => setTimeout(r, ms));
  const TEXT = {
    an: 'Concierge AI ist eingeschaltet. Denk dran: Sie ist eine KI und kann Fehler machen, beantwortet dir deine Fragen aber bestmöglich.',
    aus: 'Concierge AI ist ausgeschaltet. Ich bin aber weiter für dich da: Wähle einfach aus, was du üben möchtest.',
    weg: 'Unsere Concierge AI ist gerade nicht erreichbar. Du kannst aber trotzdem üben: Wähle einfach ein Thema aus.',
    abbruch: 'Unsere Concierge AI ist gerade nicht erreichbar. Deine letzte Frage beantworte ich dir noch.',
  };
  const merken = x => { try { x === undefined ? 0 : sessionStorage.setItem('concierge-ai', x ? '1' : ''); return sessionStorage.getItem('concierge-ai') === '1'; } catch (e) { return false; } };
  const bereit = async () => { try { return !!(await Promise.race([senden('bereit'), warte(3500).then(() => ({}))])).bereit; } catch (e) { return false; } };
  // Bildschirmtastatur (iPhone, iPad): Die Seite wird so hoch wie der freie Teil, damit Gespräch und Textfeld darüber sichtbar bleiben
  const vv = window.visualViewport, tastatur = () => { const offen = !!vv && vv.scale < 1.05 && innerHeight - vv.height > 140 && document.activeElement && document.activeElement.id === 'ki-text';
    document.body.classList.toggle('ki-tippt', offen); document.body.style.height = offen ? vv.height + 'px' : ''; if (offen) { scrollTo(0, 0); const c = document.getElementById('chat'); if (c) c.scrollTop = c.scrollHeight; } };
  if (vv) vv.addEventListener('resize', tastatur); addEventListener('focusout', () => setTimeout(tastatur, 60));
  let ava = '', beschaeftigt = false, an = false;

  function einbauen() {
    const chat = document.getElementById('chat');
    if (!chat || document.getElementById('ki-form')) return;
    verlauf.length = 0; beschaeftigt = false;
    const f = document.createElement('form'); f.id = 'ki-form'; f.className = 'ki-form'; f.autocomplete = 'off';
    f.innerHTML = `<div class="ki-feld" hidden><input id="ki-text" type="text" maxlength="400" enterkeyhint="send" autocapitalize="sentences" placeholder="Frag mich etwas" aria-label="Deine Frage"><button aria-label="Senden" disabled>${PFEIL}</button></div><div class="ki-fuss"><button type="button" class="ki-schalter" role="switch" aria-checked="false"><span>Concierge AI ${STERNE}</span><i></i></button><p class="leer">Concierge AI ist nur am Lerncampus Wascherde verfügbar.</p></div>`;
    app.appendChild(f);
    const feld = f.querySelector('input'), knopf = f.querySelector('.ki-feld button'), schalter = f.querySelector('.ki-schalter');
    const unten = () => chat.scrollTo({ top: chat.scrollHeight, behavior: 'smooth' });
    const blase = (wer, html, kl = '') => {
      const v = chat.lastElementChild, m = document.createElement('div');
      if (wer === 'bot' && v && v.classList.contains('bot')) v.classList.add('vor');
      m.className = `msg ${wer}`; m.innerHTML = (wer === 'bot' ? `<div class="ava">${ava}</div>` : '') + `<div class="blase ${kl}">${html}</div>`;
      chat.appendChild(m); unten(); return m;
    };
    const holeAva = () => { ava = (chat.querySelector('.ava') || {}).innerHTML || ava; };
    const hinweis = f.querySelector('p');                                 // grau unter dem Schalter, nur wenn sich die Concierge AI nicht einschalten lässt
    const stellen = x => { an = x; merken(x); schalter.setAttribute('aria-checked', x); f.querySelector('.ki-feld').hidden = !x; if (!x) feld.blur(); };
    // Auswahl und Textfeld gleiten an ihren neuen Platz, statt zu springen
    const ruhig = tun => { const teile = () => [...app.querySelectorAll(':scope > .chips.wahl-k')], vorher = new Map(teile().map(e => [e, e.getBoundingClientRect().top])); tun(); chat.scrollTop = chat.scrollHeight;
      if (!matchMedia('(prefers-reduced-motion: reduce)').matches) teile().forEach(e => { const d = vorher.get(e) - e.getBoundingClientRect().top; if (d && e.animate) e.animate([{ transform: `translateY(${d}px)` }, { transform: 'none' }], { duration: 280, easing: 'ease-out' }); }); };
    const melden = k => { holeAva(); const v = chat.lastElementChild;     // mehrmals hin und her: dieselbe Blase wechselt nur ihren Text
      if (v && v.classList.contains('ki-meldung')) v.querySelector('.blase').textContent = TEXT[k]; else blase('bot', TEXT[k]).classList.add('ki-meldung'); };
    const wahlDa = () => !!app.querySelector(':scope > .chips.wahl-k');
    schalter.onclick = async () => {
      if (beschaeftigt || schalter.classList.contains('prueft') || !wahlDa()) return;
      if (an) return ruhig(() => { stellen(false); melden('aus'); });
      schalter.classList.add('prueft'); const ja = await bereit(); schalter.classList.remove('prueft'); if (!chat.isConnected) return;
      hinweis.classList.toggle('leer', ja); ruhig(() => { stellen(ja); melden(ja ? 'an' : 'weg'); });
    };
    // beim Öffnen: Ist sie da? War sie vor der Übung an, bleibt sie an und erinnert noch einmal daran, dass sie eine KI ist
    bereit().then(async ja => { if (!chat.isConnected || schalter.classList.contains('prueft')) return; hinweis.classList.toggle('leer', ja); if (!merken() || an) return; stellen(ja); while (chat.isConnected && !wahlDa()) await warte(200); if (chat.isConnected && an && !beschaeftigt) ruhig(() => melden('an')); });
    feld.oninput = () => { knopf.disabled = !feld.value.trim() || beschaeftigt; };
    f.onsubmit = async ev => {
      ev.preventDefault();
      const t = feld.value.trim(), auswahl = [...app.querySelectorAll(':scope > .chips.wahl-k')];
      if (!an || !t || beschaeftigt || !auswahl.length) return;      // solange der Begleiter noch schreibt, bleibt der Text im Feld stehen
      holeAva();
      const alt = auswahl.find(c => !c.classList.contains('ki-wahl')) || f.alt; auswahl.forEach(c => c.remove()); f.alt = alt;
      beschaeftigt = true; if (matchMedia('(pointer: coarse)').matches) feld.blur(); feld.value = ''; knopf.disabled = true; blase('ich', esc(t)); verlauf.push(t);
      const warten = blase('bot', '<i></i><i></i><i></i>'); warten.classList.add('tippt');
      let r;
      try { r = await senden('frage', { texte: verlauf.slice(-4) }); if (!r || !r.blasen) throw 0; }
      catch (e) { stellen(false); hinweis.classList.remove('leer'); r = OHNE.antworte(verlauf.slice(-4)); r.blasen = [TEXT.abbruch, ...r.blasen]; }
      if (!chat.isConnected) return;
      warten.remove(); const v = chat.lastElementChild; if (v) v.classList.remove('vor');
      r.blasen.forEach(b => blase('bot', bruch(b)));
      if (r.tipp) blase('bot', `${BIRNE}<span><b>Tipp</b>${bruch(r.tipp)}</span>`, 'ki-tipp');
      const w = document.createElement('div'); w.className = 'chips wahl-k ki-wahl';
      const k = [];
      if (r.uebung) k.push([`Übung: ${r.uebung.name}`, 'thema', () => { location.href = '?ueben=' + r.uebung.k; }], ['Übungspaket holen', '', () => { location.href = `?t=${r.uebung.thema}&checkin`; }]);
      (r.wahl || []).forEach(x => k.push([x.text, 'thema', () => { location.href = x.ziel; }]));
      k.push(['Thema auswählen', '', () => { w.remove(); if (alt) app.appendChild(alt); unten(); }]);
      k.forEach(([text, kl, tun]) => { const b = document.createElement('button'); b.className = 'chip ' + kl; b.textContent = text; b.onclick = tun; w.appendChild(b); });
      app.appendChild(w); beschaeftigt = false; knopf.disabled = !feld.value.trim(); unten(); requestAnimationFrame(unten);
    };
  }
  new MutationObserver(einbauen).observe(app, { childList: true }); einbauen();
})();
