// Verbindung zur Concierge AI (eigene KI der Schule auf dem Mac mini). Der Schalter dazu sitzt im Chat (index.html, startseite).
// Sie schlägt nur in den Unterlagen der Schule nach, gibt geprüfte Tipps und schlägt Übungen vor. Fragen werden nicht gespeichert.
// ADRESSE: https-Adresse des Dienstes im Schulnetz, z. B. 'https://ki.schuleanderwascherde.de'. Solange sie leer ist, bleibt der Schalter auf der Website
// unsichtbar und erscheint nur, wenn der Dienst die Seite selbst ausliefert (Test am Mac: http://localhost:8765/parcours/).
(() => {
  const ADRESSE = '', lokal = /^(localhost|127\.0\.0\.1|10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.)|\.local$/.test(location.hostname);
  const rufe = (weg, extra) => fetch(ADRESSE + '/concierge-ai/' + weg, { cache: 'no-store', credentials: 'omit', ...extra });
  const merken = x => { try { if (x !== undefined) sessionStorage.setItem('concierge-ai', x ? '1' : ''); return sessionStorage.getItem('concierge-ai') === '1'; } catch (e) { return false; } };
  // Wird die Seite aufgerufen oder neu geladen, ist die KI immer aus. An bleibt sie nur, solange man sich in ihr bewegt (z. B. zurück aus einer Übung)
  { const n = performance.getEntriesByType('navigation')[0], art = n ? n.type : 'navigate'; if (art === 'reload' || (art !== 'back_forward' && !document.referrer.startsWith(location.origin + location.pathname))) merken(false); }
  window.CONCIERGE = {
    sichtbar: !!ADRESSE || lokal, an: false, merken,
    // Ist sie bereit? lage sagt danach, warum nicht: 'fern' = keine Antwort (nicht im Schulnetz), 'pause' = der Dienst antwortet, aber sie ist ausgeschaltet (server.py --pause oder Modell läuft nicht). text: Meldung des Dienstes dazu
    lage: 'fern', text: '',
    async bereit() { const c = new AbortController(), uhr = setTimeout(() => c.abort(), 3000); try { const a = await rufe('bereit', { signal: c.signal }), x = a.ok ? await a.json() : null; if (!x) { this.lage = a.status >= 500 ? 'pause' : 'fern'; this.text = ''; return false; } this.lage = x.bereit ? 'da' : 'pause'; this.text = x.text || ''; return !!x.bereit; } catch (e) { this.lage = 'fern'; this.text = ''; return false; } finally { clearTimeout(uhr); } },
    // thema: Schlüssel der Erklärung, die gerade läuft (erklaeren.js), dann antwortet die Concierge AI vor allem daraus
    // verlauf = [{ von: 'kind' | 'ki', text }]. teil(x) bekommt nacheinander { voll } oder { kopf }, { satz } …, { ende }; gibt teil false zurück, wird abgebrochen
    async frage(verlauf, teil, thema) {
      const c = new AbortController(); let uhr = 0; const warte = () => { clearTimeout(uhr); uhr = setTimeout(() => c.abort(), 45000); }; warte();
      try {
        const a = await rufe('frage', { method: 'POST', signal: c.signal, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ strom: true, ...(thema ? { thema } : {}), texte: verlauf.filter(x => x.von === 'kind').slice(-4).map(x => x.text), verlauf: verlauf.slice(-19) }) });
        if (!a.ok) throw new Error(a.status); const l = a.body.getReader(), d = new TextDecoder(); let rest = '', fertig = false;
        for (;;) { const { done, value } = await l.read(); if (done) break; warte(); rest += d.decode(value, { stream: true }); const zs = rest.split('\n'); rest = zs.pop();
          for (const z of zs) if (z.trim()) { const x = JSON.parse(z); if (x.voll || x.ende) fertig = true; if (teil(x) === false) { c.abort(); return; } } }
        if (!fertig) throw new Error('abgebrochen');
      } finally { clearTimeout(uhr); } },
  };
})();
