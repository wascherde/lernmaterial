// Schreibt die Erklärungen als reinen Text in erklaerungen.json. Daraus antwortet die Concierge AI, wenn ein Kind während einer Erklärung eine eigene Frage stellt.
// Aufruf: node erklaerungen_ausgeben.js
const fs = require('fs'), vm = require('vm'), O = __dirname + '/'; global.window = global; global.addEventListener = () => {}; global.document = { addEventListener() {}, createElement: () => ({ style: {} }), querySelector: () => null, head: { append() {} } };
for (const f of ['../assets/formate.js', 'kern.js', 'figuren.js', 'themen2.js', 'themen3.js', 'themen4.js', 'themen5.js', 'themen6.js', 'themen_deutsch.js', 'themen_sprache.js', 'verben.js', 'themen_englisch.js', 'themen_englisch2.js', 'einheiten.js', 'erklaeren.js']) if (fs.existsSync(O + f)) vm.runInThisContext(fs.readFileSync(O + f, 'utf8'), f);
const klar = t => t.replace(/^~/, '').replace(/<svg[\s\S]*?<\/svg>/g, '').replace(/<[^>]+>/g, '').replace(/\|/g, '\n').replace(/\u00a0/g, ' '), o = {};
for (const [k, x] of Object.entries(BT_ERKLAEREN)) { const [id, n] = k.split(':'), B = BT_THEMEN[id]; o[k] = { name: n === undefined ? B.NAME : `${B.NAME}: ${B.EINHEITEN[+n].name}`, text: [...x.s.map(s => s.filter(Boolean).map(klar).join('\n')), ...x.q.map(q => klar(q.join(' ')))].join('\n\n') }; }
fs.writeFileSync(O + 'erklaerungen.json', JSON.stringify(o, null, 1)); console.log(Object.keys(o).length, 'Erklärungen');
