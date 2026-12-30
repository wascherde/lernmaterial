// „Thema suchen“ im Chat: findet Themen, Unterthemen und Vokabeln über Namen und Suchwörter. Keine KI, nichts wird verschickt; alles läuft auf dem Gerät.
// BT_SUCHE.finde(text, ziele): ziele = [{ name, worte (Suchwörter), schwach (Oberbegriffe, Namen der Schritte), genau (Vokabeln, nur ganze Wörter) }], die besten Treffer zuerst (höchstens: Anzahl)
(() => {
  // Suchwörter der Themen, so wie Jugendliche sie sagen
  const WORTE = {
    pm: 'plus minus addieren subtrahieren zusammenrechnen abziehen addition subtraktion kopfrechnen', md: 'mal geteilt malnehmen teilen multiplizieren dividieren einmaleins 1x1 kopfrechnen multiplikation division',
    sw: 'stellenwerttafel einer zehner hunderter tausender runden große zahlen ordnen vergleichen', ge: 'euro cent wechselgeld einkaufen bezahlen preis kaufen', gr: 'einheiten umwandeln meter zentimeter kilometer kilogramm gramm liter längen gewicht maßeinheiten',
    zt: 'uhr uhrzeit stunden minuten fahrplan dauer zeitspanne', sa: 'untereinander übertrag schriftlich addieren subtrahieren plus minus', sm: 'schriftlich multiplizieren dividieren malnehmen teilen mal geteilt rest',
    dz: 'kommazahlen komma dezimalbruch zehntel hundertstel', br: 'bruch hälfte viertel drittel kürzen erweitern zähler nenner pizza', rb: 'brüche addieren subtrahieren multiplizieren dividieren bruchrechnung bruchrechnen', rr: 'klammern punkt vor strich reihenfolge vorrang',
    tv: 'teilbar teilbarkeit primzahlen ggt kgv vielfache', uf: 'umfang fläche flächeninhalt rechteck quadrat', gm: 'winkel figuren körper würfel spiegeln symmetrie parallel senkrecht geodreieck', gz: 'negative zahlen minuszahlen temperatur schulden unter null',
    pr: 'prozent rabatt mehrwertsteuer grundwert prozentwert prozentsatz angebot', zo: 'dreisatz proportional antiproportional zuordnung', te: 'variable x zusammenfassen ausklammern binomische formeln', gl: 'gleichung x ausrechnen lösen umstellen äquivalenz waage',
    dv: 'dreieck viereck kreis pi radius durchmesser winkelsumme trapez parallelogramm raute kreisumfang kreisfläche', ko: 'volumen oberfläche quader würfel zylinder kegel pyramide kugel prisma rauminhalt', da: 'diagramm säulendiagramm kreisdiagramm mittelwert durchschnitt median tabelle strichliste statistik',
    wk: 'zufall würfeln chance glücksrad baumdiagramm lose münze', po: 'hochzahl quadratzahl wurzel zehnerpotenz exponent hoch', zi: 'zinsen kapital zinssatz sparen kredit bank', ls: 'zwei gleichungen x und y einsetzungsverfahren additionsverfahren gleichsetzungsverfahren',
    lf: 'gerade steigung graph koordinatensystem y-achsenabschnitt', qf: 'parabel scheitelpunkt pq-formel nullstellen quadratische gleichungen', wa: 'exponentiell zinseszins verdopplung wachstumsfaktor abnahme', py: 'pythagoras hypotenuse kathete rechtwinklig a2 b2 c2',
    ah: 'maßstab vergrößern verkleinern strahlensatz', tg: 'sinus kosinus cosinus tangens trigonometrie sin cos tan', gk: 'großschreibung kleinschreibung rechtschreibung groß klein', ia: 'zusammenfassung text zusammenfassen inhalt geschichte',
    zf: 'zeiten zeitform tempus verben gegenwart vergangenheit zukunft', rs: 'rechtschreiben schreibweise fehler richtig schreiben diktat orthografie', ep: 'simple present present tense gegenwart grammatik grammar englische zeiten', ev: 'simple past past tense vergangenheit grammatik grammar englische zeiten',
    schnell: 'lesetempo flüssig lesen geschwindigkeit wörter', text: 'leseverständnis texte verstehen lesen fragen', schreiben: 'aufsatz text schreiben zusammenfassung', gs: 'grundschule grundlagen test anfang wiederholen', verben: 'unregelmäßige verben irregular verbs vergangenheit simple past go went gone', liste: 'eigene vokabeln wörter eingeben',
  };
  // Englische Wörter und Alltagswörter für die Vokabelthemen
  const VOKABELN = { 'Schule': 'school', 'Familie und Freunde': 'family friends', 'Zuhause': 'home house haus wohnung', 'Alltag und Freizeit': 'hobbies freetime sport', 'Zeit und Wetter': 'weather time', 'Natur und Umwelt': 'nature animals tiere', 'Körper, Kleidung, Gefühle': 'body clothes feelings', 'Essen und Trinken': 'food drinks lebensmittel', 'Stadt und Verkehr': 'city town traffic', 'Reisen': 'travel holidays urlaub ferien', 'Großbritannien': 'england london uk', 'USA': 'amerika america', 'Die Welt': 'world countries länder', 'Geschichte und Politik': 'history politics', 'Technik und Wissenschaft': 'science technology', 'Medien': 'media internet', 'Arbeit und Geld': 'jobs work money', 'Beschreiben': 'adjektive adjectives', 'Obst und Gemüse': 'fruit vegetables', 'Haustiere und Bauernhof': 'pets farm', 'Farben': 'colours colors', 'Zahlen': 'numbers', 'Kleidung': 'clothes', 'Das Wetter': 'weather', 'Meine Familie': 'family' };
  const LEER = new Set('ich du wir will möchte mochte moechte bitte üben ueben lernen das der die den dem ein eine einen und oder mit von im in am an zu zum für fuer was wie wo ist sind kann nicht man mir mich etwas thema themen aufgaben mal'.split(' '));
  const glatt = t => String(t).toLowerCase().replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss').replace(/²/g, '2').replace(/[^a-z0-9]+/g, ' ').trim();
  const teile = t => glatt(t).split(' ').filter(Boolean), stamm = w => w.length > 5 ? w.replace(/(ungen|ung|en|er|es|e|n|s)$/, '') : w;
  const leer = new Set([...LEER].map(glatt));
  // Tippfehler: fehlender, falscher, überzähliger oder vertauschter Buchstabe
  function abstand(a, b, max) { if (Math.abs(a.length - b.length) > max) return 9; let vv = [], v = Array.from({ length: b.length + 1 }, (_, j) => j);
    for (let i = 1; i <= a.length; i++) { const z = [i]; for (let j = 1; j <= b.length; j++) { z[j] = Math.min(v[j] + 1, z[j - 1] + 1, v[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) z[j] = Math.min(z[j], vv[j - 2] + 1); } vv = v; v = z; }
    return v[b.length]; }
  function passt(q, w) { if (q === w) return 1; if (stamm(q) === stamm(w)) return .92; if (q.length >= 3 && w.startsWith(q)) return q.length >= .6 * w.length ? .85 : .7; if (q.length >= 5 && w.length >= q.length + 3 && w.endsWith(q)) return .7; if (w.length >= 5 && q.length >= w.length + 3 && q.startsWith(w)) return .5;   // zusammengesetzte Wörter
    if (q.length < 4 || w.length < 4) return 0; const max = q.length >= 8 ? 2 : 1, d = abstand(q, w, max); return d <= max ? .8 - .12 * d : 0; }
  const bestes = (q, ws) => { let m = 0; for (const w of ws) { const p = passt(q, w); if (p > m) m = p; if (m === 1) break; } return m; };
  const vorbereiten = z => z._ || (z._ = { name: teile(z.name), worte: teile(z.worte || ''), schwach: teile(z.schwach || ''), genau: new Set((z.genau || []).flatMap(teile).filter(w => w.length > 2)) });
  window.BT_SUCHE = { WORTE, VOKABELN,
    finde(text, ziele, hoechstens = 3) { let q = teile(text); const ohne = q.filter(w => !leer.has(w)); if (ohne.length) q = ohne; q = q.slice(0, 6); if (!q.length) return [];
      const xs = ziele.map((z, i) => { const v = vorbereiten(z), p = q.map(w => Math.max(10 * bestes(w, v.name), 8.5 * bestes(w, v.worte), 5 * bestes(w, v.schwach), v.genau.has(w) ? 8 : 0)); return { z, i, p: p.reduce((a, b) => a + b, 0) / q.length }; }).filter(x => x.p >= 3).sort((a, b) => b.p - a.p || a.i - b.i);
      return xs.filter(x => x.p >= .75 * xs[0].p).slice(0, hoechstens).map(x => x.z); } };
})();
