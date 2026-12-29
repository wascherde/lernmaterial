// Antworten ohne KI, direkt im Browser: erkennt Rechnungen und Stichwörter, zeigt den geprüften Tipp und die passende Übung. Nichts verlässt das Gerät.
// Gleiche Regeln wie suche.py, pruefung.py und server.py; test/pruefe_gleich.py vergleicht beide. Die Daten kommen aus concierge_wissen.js.
(() => {
  const D = window.CONCIERGE_WISSEN, R = (m, f = 'iu') => new RegExp(m, f), S = D.schritte;
  const EXTRA = D.extra.map(([m, l]) => [R(m, 'u'), l]), ALGEBRA = R(D.algebra, 'u'), KUMMER = R(D.kummer), LOESUNG = R(D.loesung), GRUSS = R(D.gruss), DANKE = R(D.danke);
  const BST = '\\p{L}\\p{N}_', FREI = new Set([10, 100, 1000]);
  const alle = (t, r) => [...t.matchAll(r)], zahl = x => (x.match(/\d+/g) || []);
  const glatt = t => { t = t.replace(/[\u00a0\u202f]/g, ' ').replace(/[−–]/g, '-').replace(/×/g, '·').replace(/÷/g, ':'); for (const [z, b] of [['½', '1/2'], ['¼', '1/4'], ['¾', '3/4'], ['⅓', '1/3'], ['⅔', '2/3']]) t = t.split(z).join(' ' + b); return t.replace(/(?<=\d)[ .](?=\d{3}(?!\d))/g, ''); };
  const kurz = n => Math.round(n * 1e9) / 1e9;
  const zahlen = t => { t = glatt(t); const z = new Set(alle(t, /\d+(?:,\d+)?/g).map(m => kurz(+m[0].replace(',', '.')))); for (const [w] of alle(t.toLowerCase(), /[a-zäöüß]+/g)) if (Object.hasOwn(D.wortzahl, w)) z.add(D.wortzahl[w]); return z; };
  // Rechenausdruck auswerten, null wenn es keiner ist (eigener kleiner Leser, kein eval)
  const rechne = s => {
    s = glatt(s).replace(/^[ .,;:!?]+|[ .,;:!?]+$/g, '').replace(/(?<=\d)\s*[xX]\s*(?=[\d(])/g, '·').replace(/(?<=\d),(?=\d)/g, '.').replace(/(?<![\d/.])(\d+) +(\d+)\/(\d+)/g, '($1+$2/$3)').replace(/(\d+)\/(\d+)/g, '($1/$2)').replace(/·/g, '*').replace(/:/g, '/');
    if (s.length > 80 || !/^[\d.+\-*/() ]+$/.test(s)) return null;
    const T = s.match(/\d+(?:\.\d+)?|[+\-*/().]/g) || []; let i = 0, w; if (s.replace(/ /g, '') !== T.join('') || /[\d.] +[\d.]/.test(s) || /\*\*|\/\//.test(s)) return null;
    const faktor = () => { const t = T[i++]; if (t === '-') return -faktor(); if (t === '+') return faktor(); if (t === '(') { const x = summe(); if (T[i++] !== ')') throw 0; return x; } if (t === undefined || !/^\d/.test(t)) throw 0; return +t; };
    const produkt = () => { let x = faktor(); while (T[i] === '*' || T[i] === '/') { const o = T[i++], y = faktor(); if (o === '/' && !y) throw 0; x = o === '*' ? x * y : x / y; } return x; };
    const summe = () => { let x = produkt(); while (T[i] === '+' || T[i] === '-') { const o = T[i++], y = produkt(); x = o === '+' ? x + y : x - y; } return x; };
    try { w = summe(); return i === T.length ? kurz(w) : null; } catch (e) { return null; }
  };
  const VOR = `(?<![${BST}])`, NACH = `(?![${BST}])`;
  const rechenworte = t => { t = glatt(t).toLowerCase(); for (const [a, b] of [['geteilt durch|durch', ':'], [`${VOR}mal${NACH}`, '·'], [`${VOR}plus${NACH}`, '+'], [`${VOR}minus${NACH}`, '-']]) t = t.replace(R(`(?<=[\\d)])\\s*(?:${a})\\s*(?=[\\d(])`, 'gu'), ` ${b} `); return t; };
  const RUN = R(`(?:(?<![${BST})])-\\s?)?[(]?-?\\s?\\d[\\d\\s,.()/+\\-*·:xX]*\\d[)]?`, 'gu');
  const ausdruecke = t => { const out = [], n = (s, z) => s.split(z).length - 1;
    for (let [r] of alle(rechenworte(t), RUN)) { r = r.trim(); if (n(r, '(') > n(r, ')')) r = r.startsWith('(') && !r.includes(')') ? r.replace(/^\(+/, '') : r + ')'; if (n(r, ')') > n(r, '(')) r = r.replace(/\)+$/, '');
      if (/^\d{1,2}:\d{2}$/.test(r) || /^\d+(,\d+)?$/.test(r)) continue; if (/[+\-*·:/xX]/.test(r) && rechne(r) !== null) out.push(r); } return out; };
  const ergebnisse = ts => new Set(ts.flatMap(t => ausdruecke(t).filter(a => !/^\d+\/\d+$/.test(a)).map(a => Math.abs(rechne(a)))));
  const schnitt = (a, b) => [...a].some(x => b.has(x)), teil = (a, b) => [...a].every(x => b.has(x));
  const istAufgabe = t => [...zahlen(t)].some(x => x !== 0) || R(`wie ?viele?${NACH}`).test(t);
  const istJaNein = t => zahlen(t).size > 0 && (R(`${VOR}(richtig|stimmt|korrekt|falsch)${NACH}`).test(t) || R(`^\\s*(ist|sind|kann man|passt|gibt|hat|also|dann)${NACH}`).test(t));
  const tippVerraet = (tipp, ts) => { const zt = zahlen(tipp), gl = tipp.includes('='); if (gl && schnitt(zt, ergebnisse(ts))) return true;
    return ts.some(t => { const z = new Set([...zahlen(t)].filter(x => x > 1)); return z.size >= 2 ? teil(z, zt) : z.size === 1 && teil(z, zt) && gl && !teil(z, FREI); }); };

  const ziffern = x => x.split(',')[0].replace(/\D/g, '').length;
  const form = e => { const m = /^\s*(\d+)\s*([+\-·:])\s*(\d+)\s*$/.exec(e); if (!m) return null; const a = +m[1], op = m[2], b = +m[3], z = (n, i) => Math.floor(n / 10 ** i) % 10, st = [0, 1, 2, 3, 4, 5, 6];
    const ue = op === '+' ? st.some(i => z(a, i) + z(b, i) > 9) : op === '-' ? st.some(i => z(a, i) < z(b, i)) : op === ':' && b ? a % b > 0 : false; let la = m[1].length, lb = m[3].length; if ('+·'.includes(op) && la < lb) [la, lb] = [lb, la]; return { op, la, lb, ue, ga: a % 10 === 0, gb: b % 10 === 0, a, b, key: [op, la, lb, +ue, +(a % 10 === 0), +(b % 10 === 0)].join('|') }; };
  const ausRechnung = e => {
    e = e.replace(/[*x]/g, '·').trim();
    if (/\d\/\d/.test(e)) { const br = alle(e, /(\d+)\/(\d+)/g), op = (/(?<=[\d ])[+\-·:]/.exec(e) || [''])[0];
      if (br.length === 1) return !op ? ['br13', 'br15', 'br22'] : { '·': ['rb17'], ':': ['rb18', 'rb19'], '-': ['rb4', 'rb11'], '+': ['rb6', 'rb10'] }[op];
      const n = br.map(b => +b[2]), p = op === '+'; if (op === '·') return ['rb20']; if (op === ':') return ['rb22', 'rb21']; if (n[0] === n[1]) return [/\d +\d+\/\d/.test(e) ? (p ? 'rb6' : 'rb7') : (p ? 'rb1' : 'rb2')];
      return [Math.max(...n) % Math.min(...n) === 0 ? (p ? 'rb10' : 'rb11') : (p ? 'rb12' : 'rb13'), 'rb9']; }
    if (/(^|\()\s*-/.test(e)) { if (/-\s*\(\s*-/.test(e)) return ['gz13']; if (/\+\s*\(\s*-/.test(e)) return ['gz12']; if (e.includes(':')) return ['gz19']; if (e.includes('·')) return [alle(e, /(?:^|\()\s*-/g).length > 1 ? 'gz18' : 'gz17']; return [e.includes('+') ? 'gz9' : 'gz11']; }
    const ops = e.match(/[+\-·:]/g) || [], hat = o => ops.includes(o), nur = o => ops.every(x => x === o);
    if (e.includes('(')) return [e.split('(').length > 2 ? 'rr21' : ops.length > 2 ? 'rr15' : hat('·') ? 'rr5' : /:\s*\(/.test(e) ? 'rr7' : hat(':') ? 'rr6' : 'rr4'];
    if (ops.length > 1) { if ((hat('·') || hat(':')) && (hat('+') || hat('-'))) return ops.filter(o => o === '·').length > 1 ? ['rr13'] : hat(':') ? ['rr12'] : hat('+') ? ['rr9', 'rr10'] : ['rr11', 'rr10'];
      const g = Math.max(...zahl(e).map(ziffern)); if (nur('+')) return [g > 2 ? 'sa6' : g === 2 ? 'pm32' : 'pm14']; if (nur('-')) return [g > 2 ? 'sa15' : 'rr3']; return ['rr3']; }
    if (e.includes(',')) { const op = ops[0], g = e.split(/[+\-·:]/).map(x => x.trim()), nk = Math.max(...g.map(x => x.includes(',') ? x.split(',')[1].length : 0));
      if ('·:'.includes(op) && g.some(x => /^10{1,3}$/.test(x))) return [op === '·' ? 'dz12' : 'dz13']; if (op === '·') return [g.every(x => x.includes(',')) ? 'dz23' : 'dz14']; if (op === ':') return ['dz22'];
      return [nk > 1 || Math.max(...g.map(ziffern)) > 1 ? (op === '+' ? 'dz18' : 'dz19') : (op === '+' ? 'dz9' : 'dz10')]; }
    const f = form(e); if (!f) return []; const { op, la, lb, ue, ga, gb, a, b } = f, in2 = (...x) => x.includes(a) || x.includes(b);
    if (op === '-' && a < b) return ['gz10', 'gz14'];
    const th = '+-'.includes(op) ? ((la >= 3 && lb >= 2 && !(ga && gb && la < 4)) || la > 3 ? 'sa' : 'pm') : op === '·' ? (((la >= 2 && lb >= 2) || la >= 3) && !(ga || gb) ? 'sm' : 'md') : ((la >= 3 && !ga) || ue ? 'sm' : 'md');
    if (th === 'md' && op === '·' && Math.max(a, b) <= 10) return [in2(2, 10) ? 'md2' : in2(5) ? 'md3' : in2(9) ? 'md8' : in2(4, 8) ? 'md6' : in2(3, 6) ? 'md7' : 'md8', 'md10'];
    if (th === 'md' && op === ':' && b <= 10 && a <= 100) return [Math.floor(a / Math.max(1, b)) <= 10 ? 'md13' : 'md22', 'md13'];
    if (th === 'pm' && op === '-' && a > 20 && a <= 100) return a - b < 8 ? ['pm31', 'pm30'] : [ue ? 'pm30' : 'pm28', 'pm33'];
    let kand = Object.entries(D.formen).filter(([k]) => k.startsWith(th)).map(([k, c]) => { const n = (c.find(x => x[0] === f.key) || [0, 0])[1]; return n && [n / Math.max(1, c.reduce((s, x) => s + x[1], 0)) - (S[k][0].includes('Gemischt') ? .4 : 0), k]; }).filter(Boolean);
    if (th === 'pm' && kand.length) { const r = op === '+' ? a + b : a, raum = r <= 10 ? 10 : r <= 20 ? 20 : r <= 100 ? 100 : 1000, eng = kand.filter(x => S[x[1]][0].endsWith('bis ' + raum)); if (eng.length) kand = eng; }
    if (!kand.length) return [{ pm: op === '+' ? 'pm29' : 'pm30', md: op === '·' ? 'md10' : 'md13', sa: la > 4 ? (op === '+' ? 'sa8' : 'sa16') : (op === '+' ? 'sa4' : 'sa13'), sm: op === '·' ? 'sm11' : ue ? 'sm18' : 'sm16' }[th]];
    return kand.sort((x, y) => y[0] - x[0] || (x[1] < y[1] ? 1 : -1)).slice(0, 2).map(x => x[1]);
  };
  const suche = ts => {
    const P = new Map(), plus = (k, n) => P.set(k, (P.get(k) || 0) + n); let sicher = false;
    [...ts.slice(-3)].reverse().forEach((t, i) => { const g = [1, .35, .15][i], k = rechenworte(t), alg = ALGEBRA.test(k);
      if (alg) { const gl = k.includes('='), al = /x[^=]*=[^=]*x/.test(k) ? ['gl10', 'gl4'] : gl && k.includes('(') ? ['gl13', 'gl4'] : /^\D*\d+\s*[·*]?\s*[a-z]\s*=/.test(k) ? ['gl2', 'gl1'] : /(^|\s)[a-z]\s*[+\-]\s*\d+\s*=/.test(k) ? ['gl1', 'gl4'] : gl ? ['gl4', 'gl5'] : k.includes('(') ? ['te9', 'te10'] : ['te4', 'te6']; al.forEach((s, j) => plus(s, g * (30 - j * 6))); sicher = sicher || i === 0; }
      else for (const e of ausdruecke(t).slice(0, 2)) { if (/^\d+\/\d+$/.test(e) && R(`${VOR}vo[nm]${NACH}`).test(k)) continue; ausRechnung(e).forEach((s, j) => { plus(s, g * (30 - j * 6)); sicher = sicher || i === 0; }); }
      for (const [r, l] of EXTRA) if (r.test(k)) l.forEach((s, j) => plus(s, g * (9 - j)));
      for (const [th, ws] of Object.entries(D.worte)) { const n = ws.filter(w => R(VOR + w + (w.length > 3 ? '' : NACH), 'u').test(k)).length; if (n) for (const s in S) if (S[s][1] === th) plus(s, g * n * 1.5); }
      const lang = [...new Set(alle(k, /[a-zäöüß]{6,}/g).map(m => m[0]))]; for (const s in S) { const na = S[s][0].toLowerCase(), n = lang.filter(w => na.includes(w.slice(0, 7))).length; if (n) plus(s, g * n * 2.5); } });
    for (const s of P.keys()) if (S[s][0].includes('Gemischt')) plus(s, -2);
    const l = [...P].sort((a, b) => b[1] - a[1]); return { kand: l.slice(0, 8).filter(x => x[1] >= 1.5).map(x => x[0]), sicher, klar: l.length > 0 && l[0][1] >= 5 };
  };
  const zuletzt = {}, fest = k => { const l = D.fest[k].filter(x => x !== zuletzt[k] || D.fest[k].length === 1); return zuletzt[k] = l[Math.floor(Math.random() * l.length)]; };
  const antworte = ts => {
    const t = ts[ts.length - 1]; let { kand, klar } = suche(ts);
    const aus = (blasen, k, tipp, wahl) => ({ blasen, tipp: tipp || null, uebung: k ? { k, name: S[k][0], thema: S[k][1] } : null, wahl: wahl || [] });
    if (/ecke|kante/i.test(t) && /würfel|quader|pyramide|prisma|zylinder|körper/i.test(t) && !/fläche|volumen|netz/i.test(t)) { kand = ['gm18']; klar = true; }
    if (KUMMER.test(t)) return aus(D.kummerText); if (GRUSS.test(t)) return aus([fest('gruss')]); if (DANKE.test(t)) return aus([fest('danke')]);
    const tippVon = k => { const tipp = S[k][2]; if (!tippVerraet(tipp, ts)) return tipp; if (D.merksatz[k]) return D.merksatz[k]; const s = tipp.split(/(?<=[.!?:])\s+/).filter(x => !/\d/.test(x)).join(' ').replace(/[ :]+$/, ''); return s.length > 18 ? s + (/[.!?]$/.test(s) ? '' : '.') : null; };
    if (LOESUNG.test(t) && !istAufgabe(t)) return ts.length > 1 && kand.length ? aus([fest('nochmal')], kand[0]) : aus([fest('unklar')]);
    if (!klar) return /englisch|vokabel/i.test(t) ? aus([fest('englisch')], null, null, D.wahl.englisch) : /deutsch|geschichte|aufsatz|diktat|rechtschreib|grammatik|\bverb|\bnomen|adjektiv|gedicht/i.test(t) ? aus([fest('deutsch')], null, null, D.wahl.deutsch) : aus([fest('unklar')]);
    const k = kand[0], tipp = tippVon(k); if (!tipp) return aus(['Die Lösung verrate ich nicht, aber ich habe eine passende Übung. Dort rechnest du ähnliche Aufgaben und siehst sofort, ob es klappt.'], k);
    return aus([fest(istJaNein(t) ? 'janein' : istAufgabe(t) ? 'loesung' : 'los')], k, tipp);
  };
  window.CONCIERGE_OHNE_KI = { antworte, suche };
})();
