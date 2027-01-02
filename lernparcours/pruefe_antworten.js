// Antworten zum Antippen und Karten zum Ordnen müssen am Handy in zwei Zeilen passen, damit überall alle Tasten gleich hoch sind.
// Aufruf: node pruefe_antworten.js   (in allen Fächern, höchstens 65 Zeichen je Antwort und 56 je Karte)
const fs = require('fs'), vm = require('vm'); global.window = global;
for (const m of fs.readFileSync('index.html', 'utf8').matchAll(/<script src="([a-z_0-9]+\.js)\?/g)) { try { vm.runInThisContext(fs.readFileSync(m[1], 'utf8'), m[1]); } catch (e) { /* Dateien, die eine Seite brauchen */ } }
const zuLang = new Map(); let n = 0;
for (const id of Object.keys(BT_THEMEN)) for (const s of BT_THEMEN[id].SCHRITTE || []) for (let i = 0; i < 1500; i++) {
  let a; try { a = BT_THEMEN[id].aufgabe(s.k, null, true); } catch (e) { break; }
  n++; const pruef = (t, max) => { if (!/^</.test(t) && t.length > max) zuLang.set(s.k + ': ' + t, t.length); };
  (a.wahl || []).forEach(x => { if (!/^</.test(x.h || '')) pruef(x.n, 65); }); (a.ord || []).forEach(t => pruef(t, 56)); }
console.log(`${n} Aufgaben, ${zuLang.size} Antworten zu lang`); for (const [t, l] of zuLang) console.log(l, t);
process.exit(zuLang.size ? 1 : 0);
