// Zeitformen, Rechtschreibung, Simple Present, Simple Past: jede Aufgabe eindeutig, Lösung vorhanden, Wörter mit der Tastatur schreibbar. Aufruf: node pruefe_sprache.js [Beispiele je Schritt]
global.window = global; const fs = require('fs'), vm = require('vm');
for (const f of ['kern.js', 'themen2.js', 'verben.js', 'themen_deutsch.js', 'themen_sprache.js', 'themen_englisch.js', 'themen_englisch2.js', 'themen_englisch3.js', 'themen_englisch4.js', 'themen_englisch5.js']) { if (f === 'themen2.js') continue; vm.runInThisContext(fs.readFileSync(__dirname + '/' + f, 'utf8'), f); }
let fehler = 0, n = 0; const zeig = +process.argv[2] || 0, F = (k, t, a) => { if (fehler++ < 30) console.log('FEHLER', k, t, JSON.stringify(a).slice(0, 300)); };
for (const id of ['zf', 'rs', 'ep', 'ev', 'ei', 'ew', 'er', 'eq', 'eu', 'na', 'pn', 'mg', 'sv', 'pp', 'sb', 'fg', 'mv', 'bw', 'ic', 'rl', 'ir', 'pa', 'gi', 'ke', 'ek', 'wb', 'tf', 'vb', 'em', 'bb', 'be', 'bg', 'mk', 'zu']) for (const s of BT_THEMEN[id].SCHRITTE) { const viele = new Set(), pos = {}; if (zeig) console.log(`\n${s.k} ${s.name}`);
  for (let i = 0; i < 1500; i++) { n++; const a = BT_THEMEN[id].aufgabe(s.k, null, true), alles = JSON.stringify(a); viele.add(a.key);
    if (/undefined|null|NaN/.test(JSON.stringify({ ...a, key: 0 }))) F(s.k, 'leer', a); if (/  |\s[.,?!]/.test([a.text || '', ...(a.wahl || []).map(x => x.n)].join('|'))) F(s.k, 'Leerzeichen', a);
    if (a.wahl) { const ns = a.wahl.map(x => x.n); if (!a.satz && new Set(ns).size !== ns.length) F(s.k, 'doppelt', a); if (!a.satz && ns.length < 3) F(s.k, 'nur zwei Antworten', a); if (!(a.l >= 0 && a.l < ns.length)) F(s.k, 'Lösung', a); pos[a.l] = (pos[a.l] || 0) + 1; if (a.satz && a.loes && ns[a.l].replace(/[.,!?]/g, '') === a.loes) F(s.k, 'kein Fehler', a); }
    else if (a.ord) { if (a.ord.length > 5 || new Set(a.ord).size !== a.ord.length) F(s.k, 'Karten', a); }
    else if (!/^[A-Za-zÄÖÜäöüß]{2,14}$/.test(a.wort || '')) F(s.k, 'Wort', a);
    if (a.text && !a.text.includes('__') && !/Antwort|zuerst|Zeitform|dazu|drückt|Übersetzung|Satz|Frage|Englisch|Preis|Wann|Anrede|Schluss|Teil|Thema/.test(a.auf)) F(s.k, 'keine Lücke', a);
    if (zeig && i < zeig) console.log('  ', a.auf, '|', a.text || '', '|', a.ord ? a.l.split(' ').map(b => a.ord['ABCDE'.indexOf(b)]).join(' / ') : a.wahl ? a.satz ? a.wahl.map((x, j) => j === a.l ? `[${x.n}→${a.loes}]` : x.n).join(' ') : a.wahl.map((x, j) => j === a.l ? `[${x.n}]` : x.n).join(' · ') : a.wort); }
  if (viele.size < 14 && !/^pp[124]$/.test(s.k)) F(s.k, 'zu wenige verschiedene: ' + viele.size, {}); if (zeig) console.log('   verschieden:', viele.size); }
console.log(n, 'Aufgaben,', fehler, 'Fehler');
