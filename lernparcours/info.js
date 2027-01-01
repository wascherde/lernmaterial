// „Info“: rundes i neben der Zeit, nur im Chat; überall sonst steht dort der Käfer. Ganz oben im Fenster: „Fehler melden“ (melden.js). Öffnet dasselbe Fenster wie „Dein Lernparcours“ (STAND.flaeche) mit vier Abschnitten untereinander zum Scrollen.
// Die Texte gehen davon aus, dass die Seite auf dem Server der Schule läuft. Solange sie bei GitHub liegt, stimmt der Datenschutztext nicht: Auf github.io bleibt der Knopf deshalb unsichtbar.
// <mark> = Angabe fehlt noch (rot), zurzeit keine. Vor dem Veröffentlichen von Schulleitung und Datenschutzbeauftragtem prüfen lassen.
(() => {
  const da = !/(^|\.)github\.io$/.test(location.hostname);
  const TEILE = [
    ['ki', 'So funktioniert die Concierge AI', `
      <p>Concierge AI ist die Künstliche Intelligenz des Lerncampus Wascherde. Sie läuft auf einem eigenen Server in der Schule. Deshalb kannst du sie nur am Lerncampus benutzen.</p>
      <h4>So entsteht eine Antwort</h4>
      <ol><li>Du schreibst eine Frage.</li><li>Sie sucht zuerst in den Unterlagen der Schule. Findet sie dort nichts, schaut sie im Klexikon, in Wikipedia und im Wiktionary nach.</li><li>Aus dem, was sie findet, schreibt sie eine kurze Erklärung. Wenn es passt, schlägt sie dir eine Übung vor.</li><li>Findet sie nichts, sagt sie dir das. Frag dann am besten deine Lehrkraft.</li></ol>
      <h4>Woher sie ihr Wissen hat</h4>
      <p>Sie greift nur auf Wissen zurück, das auf dem Server der Schule liegt. Dazu gehören rund 1.700 eigene Artikel zu den Themen aus Lehrplan und Unterricht. Auch die komplette deutsche Wikipedia (ohne Bilder), das Klexikon und das Wiktionary wurden dafür heruntergeladen. Ins Internet geht sie nicht.</p>
      <h4>Was du wissen solltest</h4>
      <ul><li>Sie löst keine Hausaufgaben für dich, sondern hilft dir beim Verstehen.</li><li>Wie jede andere KI kann sie Fehler machen. Prüfe wichtige Antworten nach.</li><li>Deine Fragen und ihre Antworten werden nicht gespeichert. Die KI wird damit auch nicht trainiert. Schreibe trotzdem keine Namen und nichts Privates hinein.</li><li>Sie ist kein Mensch. Wenn dich etwas bedrückt, sprich mit jemandem, dem du vertraust.</li></ul>`],
    ['daten', 'Datenschutz', `
      <p>Der Lernparcours läuft auf einem Server der Schule. Es gibt keine Anmeldung, keine Werbung und keine Cookies. Es werden keine Daten an andere Firmen weitergegeben.</p>
      <h4>Beim Aufrufen der Seite</h4><p>Damit die Seite auf dem Gerät ankommt, verarbeitet der Server kurz die IP-Adresse. Er speichert sie nicht und führt keine Protokolle.</p>
      <h4>Beim Üben</h4><p>Übungszeit und Ergebnisse bleiben im Browser auf dem Gerät. Sie werden gelöscht, sobald der Tab geschlossen wird. Dauerhaft merkt sich der Browser nur Einstellungen wie das Tempo beim Lesetraining.</p>
      <h4>QR-Codes</h4><p>Ein QR-Code enthält Lernzeit und Ergebnisse oder eine Fehlermeldung, aber keinen Namen. Weitergegeben wird er nur, wenn du ihn jemandem zeigst oder schickst.</p>
      <h4>Concierge AI</h4><p>Die Frage geht an den Server der Schule und wird dort beantwortet, ohne Verbindung ins Internet. Fragen und Antworten werden nicht gespeichert und nicht zum Training der KI verwendet.</p>
      <h4>Verantwortlich und Rechte</h4><p>Verantwortlich ist die Schule, siehe Impressum. Die Schule darf diese Daten verarbeiten, weil das für ihren Bildungs- und Erziehungsauftrag nötig ist (Artikel 6 Absatz 1 Buchstabe e DSGVO und § 83 Hessisches Schulgesetz).</p><p>Fragen beantwortet die datenschutzbeauftragte Person der Schule an der Wascherde. Anschrift und E-Mail stehen im Impressum.</p><p>Jede Person darf erfahren, welche Daten über sie verarbeitet werden, und sie berichtigen oder löschen lassen. Beschwerden nimmt der Hessische Beauftragte für Datenschutz und Informationsfreiheit entgegen.</p>`],
    ['quellen', 'Quellen', `
      <p>Einiges hier stammt ursprünglich von Google. Beim Benutzen wird trotzdem nichts an Google gesendet: Alles liegt fertig auf dem Server der Schule.</p>
      <dl><dt>Texte und Aufgaben</dt><dd>Eigene Inhalte, zum Teil mit Hilfe von KI erstellt.</dd><dt>Bilder</dt><dd>Vorab mit Google Gemini erstellt und nachbearbeitet. Zeichnungen zu den Aufgaben sind eigene.</dd><dt>Stimmen</dt><dd>Vorab mit Google Gemini erzeugt, es sind keine echten Personen.</dd><dt>Symbole</dt><dd>Zum Teil Material Symbols von Google, Lizenz Apache 2.0, die übrigen sind eigene.</dd><dt>Schrift</dt><dd>Inter von Rasmus Andersson, SIL Open Font License.</dd><dt>Programme</dt><dd>jsPDF für PDFs und QR Code Generator von Kazuhiko Arase, beide MIT-Lizenz.</dd><dt>Concierge AI</dt><dd>Sprachmodell Gemma 4, von Google entwickelt und frei verfügbar (Lizenz Apache 2.0). Es läuft mit dem Programm Ollama vollständig auf dem Server der Schule, ohne Internet.</dd><dt>Lexika der Concierge AI</dt><dd>Klexikon, Wikipedia und Wiktionary, Lizenz Creative Commons BY-SA. Unter der Antwort steht, welches Lexikon benutzt wurde.</dd></dl>`],
    ['impressum', 'Impressum', `
      <p>Schule an der Wascherde<br>An der Wascherde 26<br>36341 Lauterbach</p>
      <p>Vertreten durch: Andreas Wellstein, Schulleiter<br>Telefon: <a href="tel:+49664196690">06641 96690</a><br>E-Mail: <a href="mailto:poststelle@schuleanderwascherde.eu">poststelle@schuleanderwascherde.eu</a></p>
      <p>Verantwortlich für den Inhalt: Andreas Wellstein, Anschrift wie oben</p>
      <p>Schulträger: Vogelsbergkreis, Der Kreisausschuss, Goldhelg 20, 36341 Lauterbach</p>
      <p>Aufsichtsbehörde: Staatliches Schulamt für den Landkreis Gießen und den Vogelsbergkreis, Schubertstraße 60, 35392 Gießen</p>`]];
  function oeffnen(teil) { const d = STAND.flaeche('Info', `<div class="info"><button type="button" class="info-b" data-bug>${document.querySelector('header [data-bug] svg').outerHTML}<span>Fehler melden</span></button>${TEILE.map(([k, n, t]) => `<section id="info-${k}"><h3>${n}</h3>${t}</section>`).join('')}</div>`), e = d && teil && d.querySelector('#info-' + teil); if (d) d.querySelector('.info-b').onclick = () => d.close();   // schließt zuerst, dann öffnet melden.js sein Fenster
    if (e && e.previousElementSibling.id) e.scrollIntoView(); }
  document.addEventListener('click', e => { const b = e.target.closest && e.target.closest('[data-info]'); if (b) { b.blur(); oeffnen(b.dataset.info); } });
  const k = document.querySelector('header .info-k'); if (k) k.hidden = !da;
  window.INFO = { da };
})();
