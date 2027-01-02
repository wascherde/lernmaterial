// Prüft die Seite „Einstieg“: Zu jedem Thema gibt es Text, Bilder und Merksatz, die Anzahl passt, alles sind ganze Sätze, Rechnungen stimmen. Aufruf: node pruefe_einstieg.js
const fs = require('fs'), D = __dirname + '/'; global.window = global;
global.BT_FIG = { svg: () => '<svg viewBox="0 0 1 1"></svg>', einzel: x => x.xs.map(() => '<svg></svg>') }; global.BT_UHR = global.BT_ORT = global.BT_PLAN = () => '<svg></svg>';
['kurz_texte.js', 'kurz_bilder.js', 'kurz_bilder_mathe.js', 'konstruieren.js', 'kurz_bilder_neu.js', 'kurz_bilder_sprache.js', 'kurz.js'].forEach(f => (0, eval)(fs.readFileSync(D + f, 'utf8')));
let n = 0, fehler = 0, rechnungen = 0; const W = [], melde = (...x) => { fehler++; console.log(...x); };
const zahl = s => parseFloat(s.replace(/(\d) (?=\d{3}\b)/g, '$1').replace(',', '.').replace('−', '-'));
for (const k in BT_KURZ.alle) { n++; const X = BT_KURZTEXT[k], B = BT_KURZBILD[k]; if (!X || !B) { melde('fehlt', k, X ? '' : 'Text', B ? '' : 'Bild'); continue; }
  const S = typeof B.s === 'function' ? B.s() : B.s; if (S.length !== X.s.length) melde('Anzahl', k, 'Bilder', S.length, 'Texte', X.s.length); if (!X.merke) melde('kein Merksatz', k);
  const alle = [X.ein, ...X.s, X.merke]; W.push(alle.join(' ').split(/\s+/).length);
  alle.forEach(t => { if (!/[.!?“]$/.test(t.trim())) melde('kein Satzende', k, t.slice(-40)); if (/\b(wir|uns)\b/i.test(t) && !/^(gk|zf|ia|ep|ev|sb|ir|pj|wo|ky|bf)/.test(k)) melde('wir', k, t.slice(0, 60));
    // einfache Rechnungen „a ∘ b = c“ nachrechnen
    for (const m of t.replace(/<[^>]+>/g, '').replace(/(\d) ?(?:€|°|%|cm|mm|dm|km|kg|ct|min|m|g|l|h|s)[²³]?(?![a-zäöüß])/g, '$1').matchAll(/(?<![−\d,a-z²³)|]|[·:+−(] )(−?\d+(?:,\d+)?(?: [+−·:] \d+(?:,\d+)?)+) = (−?\d+(?:,\d+)?)(?![\d²³xy]| [·+:−])/g)) {
      const wert = eval(m[1].replace(/,/g, '.').replace(/−/g, '-').replace(/·/g, '*').replace(/:/g, '/')); rechnungen++; if (Math.abs(wert - zahl(m[2])) > 1e-9) melde('Rechnung', k, m[0]); } }); }
console.log(n, 'Themen,', rechnungen, 'Rechnungen geprüft,', fehler, 'Fehler. Wörter je Einstieg im Schnitt', Math.round(W.reduce((a, b) => a + b) / W.length), 'von', Math.min(...W), 'bis', Math.max(...W));
// Bilder (einstieg_bilder.js): jede Datei da, Anzahl passt zu den Schritten
{ const fs = require('fs'); global.window = global; eval(fs.readFileSync(__dirname + '/einstieg_bilder.js', 'utf8')); let f = 0, n = 0; const da = b => { n++; if (!fs.existsSync(`${__dirname}/bilder/${b.replace('!', '')}.webp`)) { f++; console.log('fehlt', b); } };
  for (const [k, x] of Object.entries(BT_EINBILD.SCHRITT)) { if (!BT_KURZTEXT[k] || BT_KURZTEXT[k].s.length !== x.length) { f++; console.log('Schritte', k, x.length); } x.join(' ').split(' ').filter(Boolean).forEach(da); }
  for (const [k, x] of Object.entries(BT_EINBILD.VORN)) { if (!BT_KURZTEXT[k]) { f++; console.log('Thema', k); } x.split(' ').forEach(da); } console.log(n, 'Bilder geprüft,', f, 'Fehler'); }
