/* Übungen am Tablet (Mathe, Deutsch, Englisch): 20 Aufgaben je Runde (Wunsch Dennis, 25.10.) zum Antippen, nach jeder Antwort Rückmeldung mit kurzer Begründung, am Ende Auswertung.
   Der Typ steht in den Seitendaten: runden, zahlwort, wert, nachbar, zstrahl, vergl (Natürliche Zahlen);
   begriffe, kopf, luecke, add, sub, ueb, sach, klammern (Addition und Subtraktion);
   mdbegriffe, einmaleins, mdluecke, regeln, mdueb, halb, mul1, mul2, div, mdsach (Multiplikation und Division);
   linien, messen, senkpar, koord, symm, spiegeln, schatz (Grundlagen der Geometrie: auch Ziehen, Zuordnen, Verbinden und Antippen in der Zeichnung);
   ufrechteck, ufumfang, ufurechnen, ufflaeche, ufeinheiten, ufarechnen, ufunterschied, ufsach (Umfang und Flächeninhalt);
   grgeld, grlaengen, grlumrechnen, grlrechnen, grmassen, gruhr, grzeit, grsach (Größen);
   tvviel, tvteiler, tvregeln, tvprim, tvkgv, tvggt, tv1x1, tv1x1b (Teiler und Vielfache, 6. Schuljahr; auch Mehrfachauswahl im Zahlenfeld);
   brerkennen, brdarst, brzstrahl, brteile, brerw, brkurz (Brüche, 6. Schuljahr; Färben durch Antippen, Bruch mit zwei Eingabefeldern);
   empunkt, emkern, emverd, emnachbar, emluecke, emgross, emquadrat, emsach (Einmaleins; dazu tv1x1 für das kleine Einmaleins gemischt);
   zutab, zugraph, zuprop, zupfeil, zudrei, zupreis (Zuordnungen, 7. Schuljahr, ohne Silbenschrift);
   vinamen, viwinkel, virechteck, viparallelogramm, vidreieck, vitrapez (Vierecke, 8. Schuljahr, ohne Silbenschrift);
   drgeraden, drstufen, drarten, drwinkel, drkonstruieren, drkongruent, drhoehe, drkreise (Dreiecke, 7. Schuljahr, ohne Silbenschrift).
   Schreibweise wie im Heft. */
(function () {
  var D = JSON.parse(document.getElementById('data').textContent), L = D.labels;
  var app = document.getElementById('app');
  var CS = getComputedStyle(document.body);   // Fachfarben aus site.css (Concierge-Stil, 14.12.2026): Deutsch schwarz statt Gelb
  var AC = (CS.getPropertyValue('--ac-t') || '').trim() || '#1E6EF4', INK = '#1a1a1a', OKC = '#2e7d46', NOC = '#b3261e', NB = ' ';

  function R(a, b) { return a + Math.floor(Math.random() * (b - a + 1)); }
  function one(a) { return a[Math.floor(Math.random() * a.length)]; }
  function shuffle(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function fmt(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, NB); }
  function uniq(a) { var s = {}, o = []; a.forEach(function (x) { var k = String(x); if (!s[k]) { s[k] = 1; o.push(x); } }); return o; }
  function nums(list) { return list.map(function (v) { return { v: v, h: fmt(v) }; }); }
  // Silbenschrift wie auf den Erklärungen: jedes Wort beginnt schwarz, dann abwechselnd grau (Silben aus den Seitendaten);
  // Wörter mit „|“ (Zahlwörter) sind schon getrennt. Alles andere wird als Text ausgegeben.
  var SY = D.syl || {};
  function esc(t) { return t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  function S(t) {
    return String(t).split(/([A-Za-zÄÖÜäöüßé|]+)/).map(function (tok, k) {
      if (k % 2 === 0) return esc(tok);
      if (tok === '|') return '|';   // Koordinaten (3 | 2)
      var p = tok.indexOf('|') >= 0 ? tok.split('|') : (SY[tok] || [tok]);
      return '<span class="w">' + p.map(function (x, j) {
        return '<span>' + x + '</span>' + (/^(send|dert)$/.test(x) && j < p.length - 1 && p.length > 5 ? '<wbr>' : '');
      }).join('') + '</span>';
    }).join('');
  }
  // drei Antworten: richtige + zwei passende falsche (aus der Liste der typischen Fehler)
  function three(ans, wrong, sort) {
    var w = uniq(wrong.filter(function (x) { return x !== ans && x > 0 && x < 1000000; }));
    var c = [ans].concat(w.slice(0, 2));
    var k = 1;
    while (c.length < 3) { var z = ans + k * (ans >= 100 ? 100 : 10); if (c.indexOf(z) < 0) c.push(z); k++; }
    return sort === false ? shuffle(c) : c.sort(function (a, b) { return a - b; });
  }
  function digitHtml(n, opts) {   // opts: dot (Index von rechts), blue (Index von rechts)
    var s = String(n), out = '';
    for (var j = 0; j < s.length; j++) {
      var r = s.length - 1 - j;
      if (j && (s.length - j) % 3 === 0) out += '<span class="th"></span>';
      var c = s[j];
      if (opts.dot === r) c = '<span class="rs">' + c + '</span>';
      else if (opts.blue === r) c = '<span class="nx">' + c + '</span>';
      out += c;
    }
    return out;
  }

  // ------------------------------------------------------------ Zahlenstrahl (SVG)
  // o: lo, st (Schritt), n (Anzahl Schritte), lab (Indizes mit Zahl), dot (Wert), dotLab, arcTo, tap, res {v: 'ok'|'no'}, show (Werte mit Zahl, grün)
  function nline(o) {
    var n = o.n || 10, x0 = 70, x1 = 630, y = 78, hi = o.lo + o.st * n;
    function X(v) { return x0 + (v - o.lo) / (hi - o.lo) * (x1 - x0); }
    var s = '<svg class="rl" viewBox="0 0 700 140">';
    s += '<line x1="' + (x0 - 30) + '" y1="' + y + '" x2="' + (x1 + 38) + '" y2="' + y + '" stroke="' + INK + '" stroke-width="3"/>';
    s += '<path d="M' + (x1 + 50) + ' ' + y + ' l-18 -9 v18z" fill="' + INK + '"/>';
    var lab = o.lab || [0, n / 2, n];
    for (var k = 0; k <= n; k++) {
      var v = o.lo + k * o.st, x = X(v), big = lab.indexOf(k) >= 0;
      var tick = '<line x1="' + x + '" y1="' + (y - (big ? 15 : 10)) + '" x2="' + x + '" y2="' + (y + (big ? 15 : 10)) + '" stroke="' + INK + '" stroke-width="' + (big ? 3 : 2) + '"/>';
      if (o.tap) {
        var w = (x1 - x0) / n;
        s += '<g class="tp" data-v="' + v + '"><rect x="' + (x - w / 2) + '" y="0" width="' + w + '" height="140" fill="transparent"/>' + tick + '</g>';
      } else s += tick;
      if (big) s += '<text x="' + x + '" y="' + (y + 46) + '" font-size="24" fill="' + INK + '" text-anchor="middle">' + fmt(v) + '</text>';
    }
    if (o.res) Object.keys(o.res).forEach(function (v) {
      var c = o.res[v] === 'ok' ? OKC : NOC;
      s += '<circle cx="' + X(+v) + '" cy="' + y + '" r="12" fill="' + c + '"/>';
      var rw = fmt(+v).length * 15 + 8;
      if (o.res[v] === 'ok') s += '<rect x="' + (X(+v) - rw / 2) + '" y="' + (y + 22) + '" width="' + rw + '" height="32" fill="#fff"/><text x="' + X(+v) + '" y="' + (y + 46) + '" font-size="26" font-weight="700" fill="' + OKC + '" text-anchor="middle">' + fmt(+v) + '</text>';
    });
    if (o.dot !== undefined) {
      s += '<circle cx="' + X(o.dot) + '" cy="' + y + '" r="11" fill="' + AC + '"/>';
      var dw = fmt(o.dot).length * 15 + 8;
      if (o.dotLab) s += '<rect x="' + (X(o.dot) - dw / 2) + '" y="' + (y + 22) + '" width="' + dw + '" height="32" fill="#fff"/><text x="' + X(o.dot) + '" y="' + (y + 46) + '" font-size="26" font-weight="700" fill="' + (o.dotCol || AC) + '" text-anchor="middle">' + fmt(o.dot) + '</text>';
    }
    if (o.arcTo !== undefined) {
      var xa = X(o.dot), xb = X(o.arcTo), xc = (xa + xb) / 2, yc = y - 62, dx = xb - xc, dy = (y - 16) - yc, m = Math.sqrt(dx * dx + dy * dy);
      var ex = xb - dx / m * 12, ey = (y - 16) - dy / m * 12, ux = dx / m, uy = dy / m, bx = xb - ux * 16, by = (y - 16) - uy * 16;
      s += '<path d="M' + xa + ' ' + (y - 16) + ' Q' + xc + ' ' + yc + ' ' + ex + ' ' + ey + '" fill="none" stroke="' + AC + '" stroke-width="5" stroke-linecap="round"/>';
      s += '<polygon points="' + xb + ',' + (y - 16) + ' ' + (bx - uy * 8) + ',' + (by + ux * 8) + ' ' + (bx + uy * 8) + ',' + (by - ux * 8) + '" fill="' + AC + '"/>';
    }
    return s + '</svg>';
  }

  // ------------------------------------------------------------ Zahlwörter
  var U = ['', 'eins', 'zwei', 'drei', 'vier', 'fünf', 'sechs', 'sie|ben', 'acht', 'neun'];
  var UC = ['', 'ein', 'zwei', 'drei', 'vier', 'fünf', 'sechs', 'sie|ben', 'acht', 'neun'];
  var TEEN = ['zehn', 'elf', 'zwölf', 'drei|zehn', 'vier|zehn', 'fünf|zehn', 'sech|zehn', 'sieb|zehn', 'acht|zehn', 'neun|zehn'];
  var TEN = ['', '', 'zwan|zig', 'drei|ßig', 'vier|zig', 'fünf|zig', 'sech|zig', 'sieb|zig', 'acht|zig', 'neun|zig'];
  function u100(n, c) { if (n < 10) return (c ? UC : U)[n]; if (n < 20) return TEEN[n - 10]; var u = n % 10; return (u ? UC[u] + '|und|' : '') + TEN[Math.floor(n / 10)]; }
  function u1000(n, c) { var h = Math.floor(n / 100), r = n % 100, p = []; if (h) p.push(UC[h] + '|hun|dert'); if (r) p.push(u100(r, c)); return p.join('|'); }
  // Zahlwort in Silbenschrift; nach „tausend“ ein Trennstrich als Lesehilfe (z. B. siebenhunderttausend | dreihundertvierzig)
  function zwHtml(n) {
    var t = Math.floor(n / 1000), r = n % 1000, a = t ? u1000(t, true) + '|tau|send' : '', b = r ? u1000(r, false) : '';
    return (a ? S(a) : '') + (a && b ? '<span class="zdiv" aria-hidden="true">|</span><wbr>' : '') + (b ? S(b) : '');
  }

  // ------------------------------------------------------------ Aufgaben-Erzeuger
  var GEN = {};

  GEN.runden = function () {
    function pick(u, lo, hi, last) {
      for (var t = 0; t < 300; t++) {
        var n = R(lo, hi);
        if (n % u === 0) continue;
        var dd = Math.floor(n / (u / 10)) % 10;
        if (last !== undefined && dd !== last) continue;
        if (last === undefined && (dd === 0 || dd === 1 || dd === 9)) continue;   // nicht zu nah an den Nachbarzahlen
        return n;
      }
      return lo + 3 * u / 10;
    }
    var spec = [[10, 11, 99, true], [10, 11, 99, true, 5], [10, 101, 999, true], [100, 101, 999, true], [1000, 1001, 9999, true],
      [10, 11, 99, false, 4], [10, 1001, 9999, false], [100, 101, 999, false, 5], [100, 1001, 9999, false], [1000, 1001, 9999, false]];
    var NAME = { 10: 'Zehner', 100: 'Hunderter', 1000: 'Tausender' };
    return spec.map(function (x) {
      var u = x[0], n = pick(u, x[1], x[2], x[4]), lo = Math.floor(n / u) * u, hi = lo + u, ans = (n % u) >= u / 2 ? hi : lo, pos = { 10: 1, 100: 2, 1000: 3 }[u];
      var d = Math.floor(n / (u / 10)) % 10, up = d >= 5;
      var it = {
        head: S('Runde auf ' + NAME[u] + '.'),
        body: '<div class="card rnum">' + digitHtml(n, { dot: pos, blue: pos - 1 }) + '</div>' +
          (x[3] ? '<div class="rlw" id="lw">' + nline({ lo: lo, st: u / 10, dot: n, dotLab: true }) + '</div>' : ''),
        choices: nums([lo, hi]), ans: ans,
        why: S('Rechts neben dem Punkt steht ' + d + '. ' + (up ? '5, 6, 7, 8, 9: aufrunden.' : '0, 1, 2, 3, 4: abrunden.') + ' ' + fmt(n) + ' → ' + fmt(ans))
      };
      if (x[3]) it.after = function () { document.getElementById('lw').innerHTML = nline({ lo: lo, st: u / 10, dot: n, dotLab: true, arcTo: ans }); };
      return it;
    });
  };

  GEN.zahlwort = function () {
    function num(len, zero) {
      for (var t = 0; t < 300; t++) {
        var s = String(R(1, 9));
        for (var i = 1; i < len; i++) s += String(Math.random() < (zero ? .35 : .12) ? 0 : R(1, 9));
        var n = +s;
        if (zero && s.slice(1).indexOf('0') < 0) continue;
        if (n % 1000 === 0 && Math.random() < .7) continue;
        return n;
      }
      return 40508;
    }
    function wrongs(n) {
      var t = Math.floor(n / 1000), r = n % 1000, h = Math.floor(r / 100), z = Math.floor(r / 10) % 10, e = r % 10, c = [];
      if (z && e && z !== e) c.push(t * 1000 + h * 100 + e * 10 + z);                  // Zahlendreher bei Zehnern und Einern
      if (z === 0 && e) c.push(t * 1000 + h * 100 + e * 10);                           // Null an der falschen Stelle
      if (r < 100 && r > 0) c.push(t * Math.pow(10, String(r).length) + r);            // Nullen weggelassen
      if (t % 10 === 0) c.push(t / 10 * 1000 + r); else if (t < 100) c.push(t * 10000 + r);
      if (t >= 10 && t < 100 && t % 10 && Math.floor(t / 10) !== t % 10) c.push(((t % 10) * 10 + Math.floor(t / 10)) * 1000 + r);
      if (h && !z && !e) c.push(t * 1000 + h * 10);
      return shuffle(c);
    }
    var spec = [[4, false], [4, true], [4, true], [5, false], [5, true], [5, true], [5, false], [6, true], [6, false], [6, true]];
    return spec.map(function (x) {
      var n = num(x[0], x[1]), t = Math.floor(n / 1000), r = n % 1000;
      var rs = String(r); while (rs.length < 3) rs = '0' + rs;
      var why = S('Suche das Wort „tausend“. Davor steht ') + '<b>' + S(u1000(t, true)) + '</b>' + S(': ' + fmt(t) + '. Danach steht ') +
        (r ? '<b>' + S(u1000(r, false)) + '</b>' + S(': ' + rs + '.') : S('nichts: 000.')) + S(' Zusammen: ' + fmt(n));
      return { head: S('Welche Zahl ist das?'), body: '<div class="card zwd">' + zwHtml(n) + '</div>', choices: nums(three(n, wrongs(n))), ans: n, why: why, cols: 3 };
    });
  };

  var PL = ['Einern', 'Zehnern', 'Hundertern', 'Tausendern', 'Zehntausendern', 'Hunderttausendern'];
  var PK = ['E', 'Z', 'H', 'T', 'ZT', 'HT'];
  function swTable(n, blue) {
    var s = String(n), h = '', d = '';
    for (var j = 0; j < s.length; j++) {
      var r = s.length - 1 - j;
      h += '<th>' + PK[r] + '</th>';
      d += '<td' + (r === blue ? ' class="b"' : '') + '>' + s[j] + '</td>';
    }
    return '<table class="swf"><tr>' + h + '</tr><tr>' + d + '</tr></table>';
  }
  GEN.wert = function () {
    var lens = [4, 4, 4, 5, 5, 5, 6, 6, 5, 6];
    var used = {};
    return lens.map(function (len) {
      var n, pos, d;
      for (var t = 0; t < 300; t++) {
        n = R(Math.pow(10, len - 1), Math.pow(10, len) - 1); pos = R(0, len - 1);
        d = Math.floor(n / Math.pow(10, pos)) % 10;
        if (d === 0 || d === 1 || used[pos] > 1) continue;
        break;
      }
      used[pos] = (used[pos] || 0) + 1;
      var k0 = Math.max(0, Math.min(len - 3, pos - R(0, 2))), ch = [];
      for (var k = k0; k < k0 + 3; k++) ch.push(d * Math.pow(10, k));
      var ans = d * Math.pow(10, pos);
      return {
        head: S('Welchen Wert hat die blaue Ziffer?'), body: '<div class="card rnum">' + digitHtml(n, { blue: pos }) + '</div>',
        choices: nums(ch), ans: ans, cols: 3,
        why: S('Die ' + d + ' steht bei den ' + PL[pos] + '. Sie ist ' + fmt(ans) + ' wert.') + swTable(n, pos)
      };
    });
  };

  GEN.nachbar = function () {
    function n3() { return R(101, 9899); }
    function endNot(n, d) { return n % 10 !== d; }
    var types = ['nf', 'vg', 'nf9', 'vg0', 'nf99', 'vg00', 'nz', 'nz', 'nh', 'nh'];
    return types.map(function (ty) {
      var n, ans, w, head, why, pair = false;
      if (ty === 'nf') { do { n = n3(); } while (!endNot(n, 9)); ans = n + 1; w = [n - 1, n + 10]; }
      if (ty === 'vg') { do { n = n3(); } while (!endNot(n, 0)); ans = n - 1; w = [n + 1, n - 10]; }
      if (ty === 'nf9') { do { n = R(10, 989) * 10 + 9; } while (Math.floor(n / 10) % 10 === 9); ans = n + 1; w = [Math.floor(n / 10) * 100 + 10, n - 9]; }
      if (ty === 'vg0') { do { n = R(11, 989) * 10; } while (Math.floor(n / 10) % 10 === 0); ans = n - 1; w = [n + 9, n + 1]; }
      if (ty === 'nf99') { n = one([R(1, 8) * 100 + 99, R(10, 98) * 100 + 99, R(1, 8) * 1000 + 999]); ans = n + 1; w = [Math.floor(n / 10) * 100 + 10, n - 9]; }
      if (ty === 'vg00') { n = one([R(2, 9) * 100, R(1, 9) * 1000, R(11, 98) * 100]); ans = n - 1; w = [n + 9, n - 91]; }
      if (ty === 'nf' || ty === 'nf9' || ty === 'nf99') { head = S('Nachfolger (+' + NB + '1)'); why = S('Der Nachfolger ist 1 mehr: ' + fmt(n) + ' + 1 = ' + fmt(ans)); }
      if (ty === 'vg' || ty === 'vg0' || ty === 'vg00') { head = S('Vorgänger (–' + NB + '1)'); why = S('Der Vorgänger ist 1 weniger: ' + fmt(n) + ' – 1 = ' + fmt(ans)); }
      if (ty === 'nz' || ty === 'nh') {
        var u = ty === 'nz' ? 10 : 100;
        do { n = ty === 'nz' ? R(11, 9989) : R(101, 9989); } while (n % u === 0 || (ty === 'nh' && n % 10 === 0 && Math.random() < .5));
        var lo = Math.floor(n / u) * u, hi = lo + u, zlo = Math.floor(n / 10) * 10;
        var cand = [[lo, hi], [lo - u, lo], [hi, hi + u]];
        if (ty === 'nh' && zlo !== lo) cand[1] = [zlo, zlo + 10];
        if (cand[1][0] <= 0) cand[1] = [hi, hi + u];
        if (cand[1][0] === cand[2][0]) cand[2] = [lo - u > 0 ? lo - u : hi + u, lo - u > 0 ? lo : hi + 2 * u];
        head = S(ty === 'nz' ? 'Nachbarzehner' : 'Nachbarhunderter');
        why = S(fmt(n) + ' liegt zwischen ' + fmt(lo) + ' und ' + fmt(hi) + ': ' + fmt(lo) + ' < ' + fmt(n) + ' < ' + fmt(hi) + '. ' +
          (ty === 'nz' ? 'Nachbarzehner enden mit 0.' : 'Nachbarhunderter enden mit 00.'));
        return {
          head: head, body: '<div class="card rnum">' + fmt(n) + '</div>', cols: 1, ans: lo + '-' + hi, why: why,
          choices: shuffle(cand.map(function (p) { return { v: p[0] + '-' + p[1], h: S(fmt(p[0]) + ' und ' + fmt(p[1])) }; }))
        };
      }
      return { head: head, body: '<div class="card rnum">' + fmt(n) + '</div>', choices: nums(three(ans, w)), ans: ans, why: why, cols: 3 };
    });
  };

  GEN.zstrahl = function () {
    var SC = { a: [0, 1], b: [0, 10], c: [0, 5], d: [100, 10], e: [0, 100], f: [2000, 100], g: [0, 2], h: [500, 50] };
    var plan = [['read', 'a'], ['read', 'b'], ['read', 'c'], ['read', 'd'], ['read', 'e'], ['tap', 'b'], ['tap', 'g'], ['tap', 'd'], ['tap', 'h'], ['tap', 'f']];
    return plan.map(function (p) {
      var lo = SC[p[1]][0], st = SC[p[1]][1], k = one([1, 2, 3, 4, 6, 7, 8, 9]), v = lo + k * st, mid = lo + 5 * st;
      var from = k < 5 ? lo : mid, cnt = [];
      for (var x = from + st; x <= v; x += st) cnt.push(fmt(x));
      var why = S('Von ' + fmt(lo) + ' bis ' + fmt(mid) + ' sind es 5 Schritte. Ein Schritt ist ' + fmt(st) + '. Zähle: ' + fmt(from) + ', ' + cnt.join(', ') + '.');
      if (p[0] === 'read') {
        var hi = lo + 10 * st, side = Math.random() < .5 ? st : -st;
        var w = [lo + k, v + side, v - side, v + 2 * side, v - 2 * side].filter(function (z) { return z > lo && z < hi && z !== mid && z !== v; });
        var it = { head: S('Welche Zahl ist markiert?'), body: '<div class="rlw" id="lw">' + nline({ lo: lo, st: st, dot: v }) + '</div>', choices: nums(three(v, w)), ans: v, why: why, cols: 3 };
        it.after = function () { document.getElementById('lw').innerHTML = nline({ lo: lo, st: st, dot: v, dotLab: true, dotCol: OKC }); };
        return it;
      }
      var it2 = { kind: 'tap', head: S('Tippe auf die ' + fmt(v) + '.'), body: '<div class="rlw tap" id="lw">' + nline({ lo: lo, st: st, tap: true }) + '</div>', ans: v, why: why };
      it2.after = function (good, got) { var r = {}; r[v] = 'ok'; if (!good) r[got] = 'no'; document.getElementById('lw').innerHTML = nline({ lo: lo, st: st, res: r }); };
      return it2;
    });
  };

  GEN.vergl = function () {
    function pairOf(kind) {
      var a, b;
      if (kind === 1) { a = R(60, 99); b = R(100, 140); }
      if (kind === 2) { do { a = R(12, 98); } while (a % 10 === 0 || Math.floor(a / 10) === a % 10); b = (a % 10) * 10 + Math.floor(a / 10); }
      if (kind === 3) { var h = R(1, 9), x = R(0, 9), y; do { y = R(0, 9); } while (y === x); a = h * 100 + x * 10 + y; b = h * 100 + y * 10 + x; }
      if (kind === 4) { a = b = R(1001, 9999); }
      if (kind === 5) { a = R(1001, 1300); b = R(950, 999); }
      if (kind === 6) { var t = R(10, 99) * 100, p = R(1, 9), q; do { q = R(1, 9); } while (q === p); a = t + p * 10; b = t + q; }
      if (kind === 7) { var base = R(10, 99) * 1000, m = R(1, 9), o; do { o = R(1, 9); } while (o === m); a = base + m * 100; b = base + o * 10; }
      return Math.random() < .5 ? [a, b] : [b, a];
    }
    function why(a, b) {
      var sa = String(a), sb = String(b), sg = a < b ? '<' : (a > b ? '>' : '=');
      if (sa.length !== sb.length) return fmt(a) + ' hat ' + sa.length + ' Stellen, ' + fmt(b) + ' hat ' + sb.length + ' Stellen. Mehr Stellen heißt größer: ' + fmt(a) + ' ' + sg + ' ' + fmt(b);
      if (a === b) return 'Alle Ziffern sind gleich: ' + fmt(a) + ' = ' + fmt(b);
      for (var i = 0; i < sa.length && sa[i] === sb[i]; i++);
      return 'Vergleiche von links. Die erste andere Ziffer: ' + sa[i] + ' und ' + sb[i] + '. Also: ' + fmt(a) + ' ' + sg + ' ' + fmt(b);
    }
    var items = shuffle([1, 2, 3, 4, 5, 6, 7]).map(function (kind) {
      var p = pairOf(kind), a = p[0], b = p[1], sg = a < b ? '<' : (a > b ? '>' : '=');
      var it = {
        head: S('Setze das passende Zeichen ein.'), ans: sg, why: S(why(a, b)), cols: 3,
        body: '<div class="card cmpq"><span>' + fmt(a) + '</span><span class="cmq" id="cq">?</span><span>' + fmt(b) + '</span></div>',
        choices: [{ v: '<', h: '&lt;' }, { v: '>', h: '&gt;' }, { v: '=', h: '=' }]
      };
      it.after = function () { var q = document.getElementById('cq'); q.textContent = sg; q.classList.add('set'); };
      return it;
    });
    function ordSet(kind) {
      var s = [];
      if (kind === 0) { var d = shuffle([R(1, 3), R(4, 6), R(7, 9)]), P = [[0, 1, 2], [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]]; shuffle(P).slice(0, 4).forEach(function (q) { s.push(+(String(d[q[0]]) + d[q[1]] + d[q[2]])); }); }
      if (kind === 1) { var t = R(2, 9) * 1000; while (s.length < 4) s = uniq(s.concat([t + R(1, 9) * 100 + R(0, 99)])); }
      if (kind === 2) { s = uniq([R(90, 99), R(901, 999), R(1001, 1099), R(1100, 1999)]); }
      return s;
    }
    [0, 1, 2].forEach(function (kind) {
      var s = ordSet(kind), sorted = s.slice().sort(function (a, b) { return a - b; });
      items.push({ kind: 'order', head: S('Tippe die Zahlen der Reihe nach an. Beginne mit der kleinsten.'), nums: shuffle(s.slice()), ans: sorted,
        why: S('Richtig ist: ' + sorted.map(fmt).join(' < ')) });
    });
    return items;
  };

  // ============================================================ Addition und Subtraktion
  function eqCard(parts) { return '<div class="card cmpq eqc">' + parts.map(function (p) { return '<span>' + p + '</span>'; }).join('') + '</div>'; }
  function dig(n, p) { return Math.floor(n / Math.pow(10, p)) % 10; }
  var NAMES = [['Ben', 'er'], ['Mia', 'sie'], ['Lena', 'sie'], ['Tim', 'er'], ['Emma', 'sie'], ['Noah', 'er'], ['Lea', 'sie'], ['Emil', 'er'], ['Ayla', 'sie'], ['Jonas', 'er']];

  GEN.begriffe = function () {
    var plan = shuffle(['p0', 'p1', 'p2', 'm0', 'm1', 'm2', 'p2', 'm2']).concat(shuffle(['wa', 'ws']));
    return plan.map(function (t) {
      if (t === 'wa' || t === 'ws') {
        var pl = t === 'wa';
        return { head: S(pl ? 'Was heißt addieren?' : 'Was heißt subtrahieren?'), body: '', cols: 1, ans: pl ? 'p' : 'm',
          choices: [{ v: 'p', h: S('plus rechnen') }, { v: 'm', h: S('minus rechnen') }],
          why: S(pl ? 'Addieren heißt plus rechnen.' : 'Subtrahieren heißt minus rechnen.') };
      }
      var plus = t[0] === 'p', k = +t[1], a, b, c;
      if (plus) { a = R(12, 68); b = R(11, 99 - a); c = a + b; } else { a = R(40, 99); b = R(11, a - 10); c = a - b; }
      var nn = [a, b, c], parts = [String(a), plus ? '+' : '–', String(b), '=', String(c)];
      parts[k * 2] = '<b class="nx">' + nn[k] + '</b>';
      var names = plus ? ['Summand', 'Summand', 'Summe'] : ['Minuend', 'Subtrahend', 'Differenz'];
      var ans = names[k], pool = plus ? ['Summand', 'Summe', 'Differenz'] : ['Minuend', 'Subtrahend', 'Differenz'];
      if (!plus && k === 2) pool = ['Summe', 'Subtrahend', 'Differenz'];
      return { head: S('Wie heißt die blaue Zahl?'), body: eqCard(parts), cols: 3, ans: ans,
        choices: pool.map(function (w) { return { v: w, h: S(w) }; }),
        why: S(plus ? 'Bei der Plusaufgabe heißen die Zahlen vorne Summanden. Das Ergebnis heißt Summe.'
          : 'Bei der Minusaufgabe heißt die erste Zahl Minuend, die Zahl nach dem Minus Subtrahend. Das Ergebnis heißt Differenz.') };
    });
  };

  GEN.kopf = function () {
    var plan = ['uzp', 'uzm', 'uzp', 'uzm', 'zzp', 'zzm', 'zzp', 'zzm', 'hun', 'zeh'];
    return plan.map(function (t) {
      var a, b, ans, why, w;
      if (t === 'uzp') { do { a = R(12, 88); b = R(3, 9); } while (a % 10 + b <= 10 || a % 10 === 0); ans = a + b; var x = 10 - a % 10;
        why = a + ' + ' + x + ' = ' + (a + x) + '. ' + (a + x) + ' + ' + (b - x) + ' = ' + ans + '.'; }
      if (t === 'uzm') { do { a = R(21, 97); b = R(3, 9); } while (a % 10 >= b || a % 10 === 0); ans = a - b; var y = a % 10;
        why = a + ' – ' + y + ' = ' + (a - y) + '. ' + (a - y) + ' – ' + (b - y) + ' = ' + ans + '.'; }
      if (t === 'zzp') { do { a = R(14, 68); b = R(13, 39); } while (a + b > 99 || a % 10 + b % 10 < 10 || b % 10 === 0); ans = a + b;
        var bz = b - b % 10; why = a + ' + ' + bz + ' = ' + (a + bz) + '. ' + (a + bz) + ' + ' + (b % 10) + ' = ' + ans + '.'; }
      if (t === 'zzm') { do { a = R(41, 97); b = R(13, 39); } while (a % 10 >= b % 10 || b % 10 === 0 || a - b < 10); ans = a - b;
        var cz = b - b % 10; why = a + ' – ' + cz + ' = ' + (a - cz) + '. ' + (a - cz) + ' – ' + (b % 10) + ' = ' + ans + '.'; }
      if (t === 'hun') { var pl = Math.random() < .5; a = R(2, 7) * 100; b = R(1, pl ? (9 - a / 100) : (a / 100 - 1)) * 100; ans = pl ? a + b : a - b;
        why = (a / 100) + (pl ? ' + ' : ' – ') + (b / 100) + ' = ' + (ans / 100) + '. Bei Hundertern hängst du zwei Nullen an: ' + fmt(ans) + '.';
        return { head: S('Rechne im Kopf.'), body: eqCard([fmt(a), pl ? '+' : '–', fmt(b), '=', '?']), choices: nums(three(ans, [ans + 100, ans - 100])), ans: ans, why: S(why), cols: 3 }; }
      if (t === 'zeh') { a = R(5, 9) * 10; b = R(4, 9) * 10; while (a + b < 110) b += 10; ans = a + b;
        why = (a / 10) + ' + ' + (b / 10) + ' = ' + (ans / 10) + '. Bei Zehnern hängst du eine Null an: ' + fmt(ans) + '.';
        return { head: S('Rechne im Kopf.'), body: eqCard([a, '+', b, '=', '?']), choices: nums(three(ans, [ans - 10, ans + 10])), ans: ans, why: S(why), cols: 3 }; }
      var plus = t.slice(-1) === 'p';
      return { head: S('Rechne im Kopf.'), body: eqCard([a, plus ? '+' : '–', b, '=', '?']), ans: ans, cols: 3,
        choices: nums(three(ans, shuffle([ans - 10, ans + 10, ans - 1, ans + 1]))), why: S('In Schritten: ' + why) };
    });
  };

  GEN.luecke = function () {
    var plan = shuffle(['xb', 'ax', 'xm', 'am', 'xb', 'ax', 'xm', 'am', 'xb', 'am']);
    return plan.map(function (t) {
      var x, b, c, parts, ans, why, wr;
      var Q = '<b class="qb" id="qb">?</b>';
      if (t === 'xb') { x = R(12, 65); b = R(11, 99 - x); c = x + b; parts = [Q, '+', b, '=', c]; ans = x; wr = c + b;
        why = 'Umkehraufgabe: ' + c + ' – ' + b + ' = ' + x + '. Prüfe: ' + x + ' + ' + b + ' = ' + c + '.'; }
      if (t === 'ax') { b = R(12, 65); x = R(11, 99 - b); c = x + b; parts = [b, '+', Q, '=', c]; ans = x; wr = c + b;
        why = 'Umkehraufgabe: ' + c + ' – ' + b + ' = ' + x + '. Prüfe: ' + b + ' + ' + x + ' = ' + c + '.'; }
      if (t === 'xm') { b = R(11, 45); c = R(11, 99 - b); x = c + b; parts = [Q, '–', b, '=', c]; ans = x; wr = c - b > 0 ? c - b : x + 10;
        why = 'Umkehraufgabe: Aus minus wird plus. ' + c + ' + ' + b + ' = ' + x + '. Prüfe: ' + x + ' – ' + b + ' = ' + c + '.'; }
      if (t === 'am') { var a0 = R(50, 100); x = R(11, a0 - 11); c = a0 - x; parts = [a0, '–', Q, '=', c]; ans = x; wr = x > 20 ? x - 10 : x + 20;
        why = 'Rechne ' + a0 + ' – ' + c + ' = ' + x + '. Prüfe: ' + a0 + ' – ' + x + ' = ' + c + '.'; }
      var it = { head: S('Welche Zahl fehlt?'), body: eqCard(parts), choices: nums(three(ans, [wr, ans + 10, ans - 10])), ans: ans, why: S(why), cols: 3 };
      it.after = function () { var q = document.getElementById('qb'); q.textContent = ans; q.classList.add('set'); };
      return it;
    });
  };

  // ------------------------------------------------------------ schriftlich rechnen
  function carAdd(ns, nc) { var c = {}, cr = 0; for (var p = 0; p < nc; p++) { var s = cr; ns.forEach(function (n) { s += dig(n, p); }); cr = Math.floor(s / 10); if (cr && nc - 2 - p >= 0) c[nc - 2 - p] = String(cr); } return c; }
  function carSub(a, b, nc) { var c = {}, cr = 0; for (var p = 0; p < nc; p++) { var da = dig(a, p), db = dig(b, p) + cr; cr = db > da ? 1 : 0; if (cr && nc - 2 - p >= 0) c[nc - 2 - p] = '1'; } return c; }
  function gridHtml(ns, op, nc, fill) {
    var res = op === '+' ? ns.reduce(function (s, n) { return s + n; }, 0) : ns[0] - ns[1];
    var lab = ['T', 'H', 'Z', 'E'].slice(4 - nc), h = '<table class="sgr"><tr class="hd"><td class="o"></td>';
    lab.forEach(function (l) { h += '<td>' + l + '</td>'; }); h += '</tr>';
    ns.forEach(function (n, r) {
      var s = String(n); while (s.length < nc) s = ' ' + s;
      h += '<tr><td class="o">' + (r === ns.length - 1 ? (op === '+' ? '+' : '–') : '') + '</td>';
      for (var k = 0; k < nc; k++) h += '<td>' + (s[k] === ' ' ? '' : s[k]) + '</td>';
      h += '</tr>';
    });
    var car = fill ? (op === '+' ? carAdd(ns, nc) : carSub(ns[0], ns[1], nc)) : {};
    h += '<tr class="ue"><td class="o"></td>'; for (var k2 = 0; k2 < nc; k2++) h += '<td>' + (car[k2] || '') + '</td>'; h += '</tr>';
    var rs = String(res);
    h += '<tr class="rs"><td class="o"></td>';
    for (var k3 = 0; k3 < nc; k3++) { var j = k3 - (nc - rs.length); h += j < 0 ? '<td class="nb"></td>' : '<td>' + (fill ? rs[j] : '') + '</td>'; }
    return h + '</tr></table>';
  }
  function addWhy(ns) {
    var nc = String(ns.reduce(function (s, n) { return s + n; }, 0)).length, cr = 0, t = [], NAME = ['Einer', 'Zehner', 'Hunderter', 'Tausender'];
    var mx = Math.max.apply(null, ns.map(function (n) { return String(n).length; }));
    for (var p = 0; p < mx; p++) {
      var ds = ns.map(function (n) { return dig(n, p); }).filter(function (d, i) { return String(ns[i]).length > p; }), s = cr + ds.reduce(function (a, b) { return a + b; }, 0);
      t.push(NAME[p] + ': ' + (cr ? cr + ' + ' : '') + ds.join(' + ') + ' = ' + s + '.' + (s > 9 ? ' Schreibe ' + (s % 10) + ', Übertrag ' + Math.floor(s / 10) + '.' : ''));
      cr = Math.floor(s / 10);
    }
    if (cr) t.push('Der Übertrag ' + cr + ' kommt vorne zu den Tausendern.');
    return t.join(' ');
  }
  function subWhy(a, b) {
    var cr = 0, t = [], NAME = ['Einer', 'Zehner', 'Hunderter'];
    for (var p = 0; p < String(a).length; p++) {
      var da = dig(a, p), db = dig(b, p), u = db + cr, inc = cr, r, line;
      if (u <= da) { r = da - u; line = NAME[p] + ': ' + (cr ? cr + ' + ' + db + ' = ' + u + '. ' : '') + u + ' + ' + r + ' = ' + da + '.'; cr = 0; }
      else { r = da + 10 - u; line = NAME[p] + ': ' + (cr ? cr + ' + ' + db + ' = ' + u + '. ' : '') + u + ' + ' + r + ' = ' + (da + 10) + ', Übertrag 1.'; cr = 1; }
      if (p >= String(b).length) line = inc ? NAME[p] + ': ' + inc + ' + ' + r + ' = ' + da + '.' : NAME[p] + ': ' + da + ' bleibt.';
      t.push(line);
    }
    return 'Ergänze von unten nach oben. ' + t.join(' ');
  }
  function nCarry(ns) { var c = 0, cr = 0; for (var p = 0; p < 4; p++) { var s = cr; ns.forEach(function (n) { s += dig(n, p); }); cr = Math.floor(s / 10); if (cr) c++; } return c; }
  function noCarry(ns) { var r = 0; for (var p = 0; p < 4; p++) { var s = 0; ns.forEach(function (n) { s += dig(n, p); }); r += (s % 10) * Math.pow(10, p); } return r; }

  GEN.add = function () {
    var spec = ['c0', 'c1', 'c1', 'c2', 'c2', 'd2', 'c1', 'k4', 'k4', 'n3'];
    return spec.map(function (t) {
      var ns, tries = 0;
      do {
        tries++;
        if (t === 'd2') ns = [R(120, 899), R(12, 98)];
        else if (t === 'n3') ns = [R(101, 399), R(11, 99), R(101, 399)];
        else ns = [R(101, 899), R(101, 899)];
        var s = ns.reduce(function (a, b) { return a + b; }, 0), c = nCarry(ns);
        var ok = t === 'c0' ? c === 0 && s < 1000 : t === 'c1' ? c === 1 && s < 1000 : t === 'c2' ? c === 2 && s < 1000 :
          t === 'd2' ? c >= 1 && s < 1000 : t === 'k4' ? s >= 1000 && s < 2000 : s < 1000 && c >= 1;
      } while (!ok && tries < 500);
      var sum = ns.reduce(function (a, b) { return a + b; }, 0), nc = Math.max(3, String(sum).length);
      var nc0 = noCarry(ns), w = [nc0 !== sum ? nc0 : sum + 100, sum + (sum % 100 >= 10 ? -10 : 10), sum + 100];
      var it = { head: S('Rechne schriftlich. Was kommt heraus?'), body: '<div class="card sgw" id="sg">' + gridHtml(ns, '+', nc, false) + '</div>',
        choices: nums(three(sum, w)), ans: sum, cols: 3, why: S(addWhy(ns)), q: { ns: ns, nc: nc } };
      it.after = function () { document.getElementById('sg').innerHTML = gridHtml(ns, '+', nc, true); };
      return it;
    });
  };

  GEN.sub = function () {
    function carries(a, b) { var c = 0, cr = 0; for (var p = 0; p < 3; p++) { var u = dig(b, p) + cr; cr = u > dig(a, p) ? 1 : 0; c += cr; } return c; }
    function noCar(a, b) { var r = 0, cr = 0; for (var p = 0; p < 3; p++) { var da = dig(a, p), db = dig(b, p); r += ((da - db + 10) % 10) * Math.pow(10, p); } return r; }
    function absd(a, b) { var r = 0; for (var p = 0; p < 3; p++) r += Math.abs(dig(a, p) - dig(b, p)) * Math.pow(10, p); return r; }
    var spec = ['c0', 'c1', 'c1', 'c1z', 'c2', 'c2', 'd2', 'z0', 'z0', 'c1'];
    return spec.map(function (t) {
      var a, b, tries = 0, ok;
      do {
        tries++;
        if (t === 'd2') { a = R(201, 989); b = R(12, 98); }
        else if (t === 'z0') { a = R(2, 9) * 100 + one([0, R(1, 9) * 10]); b = R(101, a - 50); }
        else { a = R(300, 989); b = R(101, a - 60); }
        var c = carries(a, b);
        ok = t === 'c0' ? c === 0 : t === 'c1' ? c === 1 && dig(a, 0) < dig(b, 0) : t === 'c1z' ? c === 1 && dig(a, 0) >= dig(b, 0) :
          t === 'c2' ? c === 2 : t === 'd2' ? c >= 1 : c >= 1;
        if (a - b < 20) ok = false;
      } while (!ok && tries < 800);
      var r = a - b, w = [noCar(a, b), absd(a, b), r + 10, r - 10];
      var it = { q: { ns: [a, b] }, head: S('Rechne schriftlich. Was kommt heraus?'), body: '<div class="card sgw" id="sg">' + gridHtml([a, b], '–', 3, false) + '</div>',
        choices: nums(three(r, w.filter(function (x) { return x !== r; }))), ans: r, cols: 3, why: S(subWhy(a, b) + ' Probe: ' + r + ' + ' + b + ' = ' + a + '.') };
      it.after = function () { document.getElementById('sg').innerHTML = gridHtml([a, b], '–', 3, true); };
      return it;
    });
  };

  GEN.ueb = function () {
    function r100(n) { return Math.round(n / 100) * 100; }
    function clear(n) { var z = dig(n, 1); return z !== 4 && z !== 5; }
    var plan = shuffle(['rp', 'rp', 'rp', 'rm', 'rm', 'rm']).concat(shuffle(['ky', 'kn', 'ky', 'kn']));
    return plan.map(function (t) {
      var plus = t === 'rp' || (t[0] === 'k' && Math.random() < .5), a, b;
      do { a = R(150, 849); b = R(110, plus ? 949 - a : a - 120); } while (!clear(a) || !clear(b) || b < 110 || (!plus && r100(a) - r100(b) < 100) || (plus && r100(a) + r100(b) > 1000));
      var x = r100(a), y = r100(b), u = plus ? x + y : x - y, o = plus ? '+' : '–', ex = plus ? a + b : a - b;
      var why = fmt(a) + ' ≈ ' + fmt(x) + ', ' + fmt(b) + ' ≈ ' + fmt(y) + '. Ü: ' + fmt(x) + ' ' + o + ' ' + fmt(y) + ' = ' + fmt(u) + '.';
      if (t[0] === 'r') {
        var fl = plus ? Math.floor(a / 100) * 100 + Math.floor(b / 100) * 100 : Math.floor(a / 100) * 100 - Math.ceil(b / 100) * 100;
        var ce = plus ? Math.ceil(a / 100) * 100 + Math.ceil(b / 100) * 100 : Math.ceil(a / 100) * 100 - Math.floor(b / 100) * 100;
        return { head: S('Mache einen Überschlag.'), body: eqCard([fmt(a), o, fmt(b)]), choices: nums(three(u, [fl, ce, u + 100, u - 100].filter(function (z) { return z !== u && z > 0; }))), ans: u, cols: 3, why: S(why) };
      }
      var good = t === 'ky', shown = good ? ex : ex + one([-200, -100, 100, 200]);
      if (shown <= 0) shown = ex + 100;
      return { head: S('Kann das Ergebnis stimmen? Mache einen Überschlag.'), body: eqCard([fmt(a), o, fmt(b), '=', fmt(shown)]), cols: 2,
        ans: good ? 'j' : 'n', choices: [{ v: 'j', h: S('kann stimmen') }, { v: 'n', h: S('kann nicht stimmen') }],
        why: S(why + ' ' + fmt(shown) + (good ? ' ist nah an ' + fmt(u) + '. Es kann stimmen.' : ' ist weit weg von ' + fmt(u) + '. Richtig ist ' + fmt(ex) + '.')) };
    });
  };

  GEN.sach = function () {
    var T = [
      function (n) { var a = R(2, 5), b = R(1, 4); return { t: n[0] + ' kauft in der Bäckerei Happ ein Brot für ' + a + ' € und Brötchen für ' + b + ' €. Wie viel bezahlt ' + n[1] + ' zusammen?', x: a, y: b, op: '+', why: 'Zusammen bezahlen heißt: plus.' }; },
      function (n) { var g = one([20, 30, 50]), a = R(8, g - 4); return { t: n[0] + ' hat ' + g + ' €. ' + cap(n[1]) + ' kauft in der Buchhandlung ein Buch für ' + a + ' €. Wie viel Geld hat ' + n[1] + ' dann noch?', x: g, y: a, op: '–', why: 'Das Geld wird weniger. Du rechnest minus.' }; },
      function () { var g = R(35, 58), a = R(11, g - 15); return { t: 'Im Bus sitzen ' + g + ' Kinder. An der Schule an der Wascherde steigen ' + a + ' Kinder aus. Wie viele Kinder sitzen noch im Bus?', x: g, y: a, op: '–', why: 'Kinder steigen aus. Es werden weniger. Du rechnest minus.' }; },
      function () { var a = R(35, 80), b = R(25, 70); return { t: 'Am Samstag kommen ' + a + ' Gäste ins Eiscafé Forum. Am Sonntag kommen ' + b + ' Gäste. Wie viele Gäste sind es zusammen?', x: a, y: b, op: '+', why: 'Zusammen heißt: plus.' }; },
      function () { var a = R(12, 25), b = R(45, 79); return { t: 'Im Modegeschäft Kimpel kostet ein T-Shirt ' + a + ' €. Eine Jacke kostet ' + b + ' €. Wie viel teurer ist die Jacke?', x: b, y: a, op: '–', why: 'Wie viel teurer heißt: Du vergleichst. Rechne minus, die größere Zahl steht vorne.' }; },
      function () { var a = R(18, 26), b = R(17, 26); return { t: 'In der Klasse 5a sind ' + a + ' Kinder. In der Klasse 5b sind ' + b + ' Kinder. Wie viele Kinder sind es zusammen?', x: a, y: b, op: '+', why: 'Zusammen heißt: plus.' }; },
      function (n) { var g = R(60, 95), a = R(15, g - 20); return { t: n[0] + ' sammelt Kastanien. ' + cap(n[1]) + ' hat ' + g + ' Kastanien. ' + cap(n[1]) + ' verschenkt ' + a + ' Kastanien. Wie viele Kastanien hat ' + n[1] + ' noch?', x: g, y: a, op: '–', why: 'Verschenken heißt: Es werden weniger. Du rechnest minus.' }; },
      function (n) { var g = R(25, 60), a = R(10, 30); return { t: n[0] + ' spart. ' + cap(n[1]) + ' hat ' + g + ' €. Zum Geburtstag bekommt ' + n[1] + ' ' + a + ' € dazu. Wie viel Geld hat ' + n[1] + ' jetzt?', x: g, y: a, op: '+', why: 'Es kommt Geld dazu. Du rechnest plus.' }; },
      function () { var g = R(320, 680), a = R(110, 290); return { t: 'In der Bücherei stehen ' + g + ' Bücher. ' + a + ' Bücher sind ausgeliehen. Wie viele Bücher stehen noch im Regal?', x: g, y: a, op: '–', why: 'Ausgeliehene Bücher fehlen im Regal. Du rechnest minus.' }; },
      function () { var a = R(240, 480), b = R(150, 390); return { t: 'Beim Schulfest der Schule an der Wascherde verkaufen die Kinder am Vormittag ' + a + ' Waffeln und am Nachmittag ' + b + ' Waffeln. Wie viele Waffeln sind es zusammen?', x: a, y: b, op: '+', why: 'Zusammen heißt: plus.' }; }
    ];
    function cap(w) { return w[0].toUpperCase() + w.slice(1); }
    var names = shuffle(NAMES.slice());
    return shuffle(T.slice()).map(function (f, k) {
      var q = f(names[k % names.length]), x = q.x, y = q.y, r = q.op === '+' ? x + y : x - y;
      var good = x + ' ' + q.op + ' ' + y, alt = q.op === '+' ? [x + ' – ' + y, y + ' – ' + x] : [x + ' + ' + y, y + ' – ' + x];
      return { head: S('Welche Rechnung passt?'), body: '<div class="card story">' + S(q.t) + '</div>', cols: 1, ans: good,
        choices: shuffle([good].concat(alt)).map(function (c) { return { v: c, h: c }; }),
        why: S(q.why + ' ' + good + ' = ' + fmt(r) + '.') };
    });
  };

  // ============================================================ Multiplikation und Division
  var MP = '·';
  function td(c, k) { return '<td' + (k ? ' class="' + k + '"' : '') + '>' + (c === undefined || c === null ? '' : c) + '</td>'; }
  function sum(a) { return a.reduce(function (x, y) { return x + y; }, 0); }
  function rnd1(n) { var p = Math.pow(10, String(n).length - 1); return Math.round(n / p) * p; }
  function nxt(n) { var s = String(n); return s.length > 1 ? +s[1] : 0; }
  function mulCarries(a, d) { var A = String(a), c = 0, cin = {}; for (var p = 0; p < A.length; p++) { var s = +A[A.length - 1 - p] * d + c; c = Math.floor(s / 10); if (p < A.length - 1) cin[p + 1] = c; } return cin; }
  function hasCarry(a, d) { var A = String(a); for (var p = 0; p < A.length - 1; p++) if (+A[A.length - 1 - p] * d > 9) return true; var cin = mulCarries(a, d); return Object.keys(cin).some(function (k) { return cin[k] > 0; }); }
  // Karo-Feld wie im Heft: Aufgabe in der ersten Zeile, = und Ergebniskästchen rechts; fill: Rechnung eingetragen
  function kgMul(a, b, fill) {
    var A = String(a), B = String(b), task = [''].concat(A.split(''), [MP], B.split('')), W = task.length, Rs = String(a * b);
    var h = '<table class="kgr"><tr>' + task.map(function (c) { return td(c, 'k pr'); }).join('') + td('=', 'sy') +
      Rs.split('').map(function (c) { return td(fill ? c : '', 'rb' + (fill ? ' ac' : '')); }).join('') + '</tr>';
    if (B.length === 1) {
      // Zeile über der Aufgabe: Zahl im Sinn klein über dem nächsten Ergebniskästchen (wie im Heft)
      var cin = mulCarries(a, +B), lr = Rs.length, row = '';
      for (var k = 0; k <= W; k++) row += td('', 'x');
      for (var i = 0; i < lr; i++) { var p = lr - 1 - i; row += td(fill && p >= 1 && p <= A.length - 1 && cin[p] ? cin[p] : '', 'x ob'); }
      return h.replace('<table class="kgr"><tr>', '<table class="kgr"><tr class="obr">' + row + '</tr><tr>') + '</table>';
    }
    if (!fill) return h + '</table>';
    var rows = [[a * +B[0], W - 2], [a * +B[1], W - 1]], col = {};
    rows.forEach(function (r) { var s = String(r[0]); for (var i = 0; i < s.length; i++) { var c = r[1] - s.length + 1 + i; (col[c] = col[c] || []).push(+s[i]); } });
    var car = {}, cr = 0;
    for (var c = W - 1; c >= 0; c--) { var t = cr + sum(col[c] || []); cr = Math.floor(t / 10); if (cr && c > 0) car[c - 1] = cr; }
    rows.forEach(function (r) {
      var s = String(r[0]), m = {}; for (var i = 0; i < s.length; i++) m[r[1] - s.length + 1 + i] = s[i];
      h += '<tr>'; for (var c = 0; c < W; c++) h += td(m[c], 'k'); h += '<td class="x" colspan="9"></td></tr>';
    });
    h += '<tr class="uer">'; for (var c2 = 0; c2 < W; c2++) h += td(car[c2] ? '<small>' + car[c2] + '</small>' : '', 'k uw ac'); h += '<td class="x" colspan="9"></td></tr>';
    h += '<tr>'; for (var c3 = 0; c3 < W; c3++) { var j = c3 - (W - Rs.length); h += td(j >= 0 ? Rs[j] : '', 'k ac' + (c3 >= 1 ? ' ln' : '') + (j >= 0 ? ' dl' : '')); }
    return h + '<td class="x" colspan="9"></td></tr></table>';
  }
  function divRows(dd, dv) {
    var D = String(dd), n = D.length, rows = [], cur = +D[0], k = 0, txt = [];
    while (true) {
      var q = Math.floor(cur / dv), p = q * dv, end = k + 1, ps = String(p), st = end - ps.length + 1, r = { _: [] };
      r[st - 1] = '–'; for (var i = 0; i < ps.length; i++) r[st + i] = ps[i]; for (var c = st - 1; c <= end; c++) r._.push(c); rows.push(r);
      var rem = cur - p, rs = String(rem);
      txt.push(cur + ' : ' + dv + ' = ' + q + '. ' + q + ' · ' + dv + ' = ' + p + '. ' + cur + ' – ' + p + ' = ' + rem + '.');
      if (k + 1 < n) {
        var r2 = {}; for (var i2 = 0; i2 < rs.length; i2++) r2[end - rs.length + 1 + i2] = rs[i2]; r2[end + 1] = D[k + 1]; r2.dn = end + 1; rows.push(r2);
        cur = rem * 10 + (+D[k + 1]); k++; txt.push('Ziehe die ' + D[k] + ' herunter.');
      } else { var r3 = {}; for (var i3 = 0; i3 < rs.length; i3++) r3[end - rs.length + 1 + i3] = rs[i3]; rows.push(r3); break; }
    }
    return { rows: rows, txt: txt };
  }
  function kgDiv(dd, dv, fill) {
    var D = String(dd), n = D.length, W = n + 1, Q = String(Math.floor(dd / dv));
    var h = '<table class="kgr"><tr>' + td('', 'k') + D.split('').map(function (c) { return td(c, 'k pr'); }).join('') + td(':', 'sy') + td(dv, 'k pr') + td('=', 'sy') +
      Q.split('').map(function (c) { return td(fill ? c : '', 'rb' + (fill ? ' ac' : '')); }).join('') + '</tr>';
    if (!fill) return h + '</table>';
    divRows(dd, dv).rows.forEach(function (r) {
      h += '<tr>'; for (var c = 0; c < W; c++) h += td(r[c], 'k' + ((r._ || []).indexOf(c) >= 0 ? ' ul' : '') + (r.dn === c ? ' ac' : '')); h += '<td class="x" colspan="9"></td></tr>';
    });
    return h + '</table>';
  }

  GEN.mdbegriffe = function () {
    var plan = shuffle(['m0', 'm1', 'm2', 'd0', 'd1', 'd2', 'm2', 'd2']).concat(shuffle(['wm', 'wd']));
    return plan.map(function (t) {
      if (t === 'wm' || t === 'wd') {
        var m = t === 'wm';
        return { head: S(m ? 'Was heißt multiplizieren?' : 'Was heißt dividieren?'), body: '', cols: 1, ans: m ? 'm' : 'd',
          choices: [{ v: 'p', h: S('plus rechnen') }, { v: 'm', h: S('mal rechnen') }, { v: 'd', h: S('geteilt rechnen') }],
          why: S(m ? 'Multiplizieren heißt mal rechnen.' : 'Dividieren heißt geteilt rechnen.') };
      }
      var mul = t[0] === 'm', k = +t[1], a = R(2, 9), b = R(2, 9), c = a * b, nn, parts;
      if (mul) { nn = [a, b, c]; parts = [String(a), MP, String(b), '=', String(c)]; } else { nn = [c, b, a]; parts = [String(c), ':', String(b), '=', String(a)]; }
      parts[k * 2] = '<b class="nx">' + nn[k] + '</b>';
      var names = mul ? ['Faktor', 'Faktor', 'Produkt'] : ['Dividend', 'Divisor', 'Quotient'];
      var pool = mul ? ['Faktor', 'Produkt', 'Quotient'] : (k === 2 ? ['Produkt', 'Divisor', 'Quotient'] : ['Dividend', 'Divisor', 'Quotient']);
      return { head: S('Wie heißt die blaue Zahl?'), body: eqCard(parts), cols: 3, ans: names[k], choices: pool.map(function (w) { return { v: w, h: S(w) }; }),
        why: S(mul ? 'Bei der Malaufgabe heißen die Zahlen vorne Faktoren. Das Ergebnis heißt Produkt.'
          : 'Bei der Geteiltaufgabe heißt die erste Zahl Dividend, die Zahl nach dem Geteiltzeichen Divisor. Das Ergebnis heißt Quotient.') };
    });
  };

  GEN.einmaleins = function () {
    var plan = shuffle(['e', 'e', 'e', 'e', 'g', 'g', 'n0', 'n1', 'z10', 'zz']);
    return plan.map(function (t) {
      var a, b, ans, why, w, parts;
      if (t === 'e') {
        a = R(3, 9); b = R(3, 9); ans = a * b; parts = [a, MP, b, '=', '?']; w = [ans + b, ans - b, ans + 10];
        if (a > 5) why = '5 · ' + b + ' = ' + 5 * b + '. ' + (a - 5) + ' · ' + b + ' = ' + (a - 5) * b + '. ' + 5 * b + ' + ' + (a - 5) * b + ' = ' + ans + '.';
        else if (a === 5) why = '10 · ' + b + ' = ' + 10 * b + '. Die Hälfte ist ' + ans + '.';
        else why = a + ' · ' + b + ' = ' + Array(a + 1).join(b + ' + ').slice(0, -3) + ' = ' + ans + '.';
      }
      if (t === 'g') { a = R(3, 9); b = R(3, 9); ans = a; parts = [a * b, ':', b, '=', '?']; w = [a + 1, a - 1, b];
        why = 'Denke an die Malaufgabe: ' + a + ' · ' + b + ' = ' + a * b + '. Also ist ' + a * b + ' : ' + b + ' = ' + a + '.'; }
      if (t === 'n0') { b = R(3, 19); var f = one([0, 1, 2]); ans = 0; w = [b, 1];
        parts = f === 0 ? [0, MP, b, '=', '?'] : f === 1 ? [b, MP, 0, '=', '?'] : [0, ':', b, '=', '?'];
        why = f === 2 ? '0 geteilt durch eine Zahl ist 0.' : 'Mal 0 ist immer 0.'; }
      if (t === 'n1') { b = R(3, 19); var g = one([0, 1, 2]); ans = g === 2 ? 1 : b; w = g === 2 ? [b, 0, 2] : [b + 1, 1, b * 10];
        parts = g === 0 ? [b, MP, 1, '=', '?'] : g === 1 ? [b, ':', 1, '=', '?'] : [b, ':', b, '=', '?'];
        why = g === 0 ? 'Mal 1 bleibt die Zahl gleich.' : g === 1 ? 'Geteilt durch 1 bleibt die Zahl gleich.' : 'Eine Zahl geteilt durch sich selbst ist 1.'; }
      if (t === 'z10') { a = R(12, 99); var u = one([10, 100]); ans = a * u; parts = [a, MP, fmt(u), '=', '?']; w = [ans * 10, ans / 10, a + u];
        why = u === 10 ? 'Mal 10: Hänge eine 0 an.' : 'Mal 100: Hänge zwei Nullen an.'; why += ' ' + a + ' · ' + fmt(u) + ' = ' + fmt(ans) + '.'; }
      if (t === 'zz') { a = R(2, 9); var z = one([10, 100]); b = R(2, 9); ans = a * z * b; parts = [fmt(a * z), MP, b, '=', '?']; w = [ans / 10, ans * 10];
        why = a + ' · ' + b + ' = ' + a * b + '. Hänge ' + (z === 10 ? 'die 0' : 'die zwei Nullen') + ' an: ' + fmt(ans) + '.'; }
      return { head: S('Rechne im Kopf.'), body: eqCard(parts), choices: nums(three(ans, w)), ans: ans, why: S(why), cols: 3 };
    });
  };

  GEN.mdluecke = function () {
    var plan = shuffle(['xb', 'ax', 'xd', 'ad', 'xb', 'ax', 'xd', 'ad', 'xb', 'xd']);
    var Q = '<b class="qb" id="qb">?</b>';
    return plan.map(function (t) {
      var x, b, c, a, parts, ans, why, wr;
      if (t === 'xb' || t === 'ax') { x = R(2, 9); b = R(2, 9); c = x * b; ans = x; wr = [c - b, b, x + 1];
        parts = t === 'xb' ? [Q, MP, b, '=', c] : [b, MP, Q, '=', c];
        why = 'Umkehraufgabe: Aus mal wird geteilt. ' + c + ' : ' + b + ' = ' + x + '. Prüfe: ' + (t === 'xb' ? x + ' · ' + b : b + ' · ' + x) + ' = ' + c + '.'; }
      if (t === 'xd') { c = R(2, 9); b = R(2, 9); x = c * b; ans = x; parts = [Q, ':', b, '=', c]; wr = [x + b, x - b, c + b];
        why = 'Umkehraufgabe: Aus geteilt wird mal. ' + c + ' · ' + b + ' = ' + x + '. Prüfe: ' + x + ' : ' + b + ' = ' + c + '.'; }
      if (t === 'ad') { x = R(2, 9); c = R(2, 9); a = x * c; ans = x; parts = [a, ':', Q, '=', c]; wr = [x + 1, x - 1, c];
        why = 'Welche Zahl mal ' + c + ' ergibt ' + a + '? ' + a + ' : ' + c + ' = ' + x + '. Prüfe: ' + a + ' : ' + x + ' = ' + c + '.'; }
      var it = { head: S('Welche Zahl fehlt?'), body: eqCard(parts), choices: nums(three(ans, wr)), ans: ans, why: S(why), cols: 3 };
      it.after = function () { var q = document.getElementById('qb'); q.textContent = ans; q.classList.add('set'); };
      return it;
    });
  };

  // Farbig (blau) ist, was zuerst gerechnet wird, und sein Ergebnis: so sieht man, woher die Zahl kommt
  function pv(t) { return '<span class="pv">' + S(t) + '</span>'; }
  GEN.regeln = function () {
    var plan = shuffle(['pa', 'pm', 'pb', 'pd', 'ka', 'km', 'kd', 'lr', 'pa', 'ka']);
    return plan.map(function (t) {
      var a, b, c, ex, ans, wrong, why, f, r;   // ex = [vorne, zuerst, hinten]; f = erste Rechnung, r = ihr Ergebnis
      if (t === 'pa') { a = R(2, 9); b = R(2, 9); c = R(2, 9); r = b * c; ex = [a + ' + ', b + ' · ' + c, '']; ans = a + r; wrong = (a + b) * c;
        why = S('Punkt vor Strich: ') + pv(b + ' · ' + c + ' = ' + r) + S('. Dann ' + a + ' + ') + pv(r) + S(' = ' + ans + '.'); }
      if (t === 'pm') { b = R(2, 5); c = R(2, 6); a = b * c + R(3, 20); r = b * c; ex = [a + ' – ', b + ' · ' + c, '']; ans = a - r; wrong = (a - b) * c;
        why = S('Punkt vor Strich: ') + pv(b + ' · ' + c + ' = ' + r) + S('. Dann ' + a + ' – ') + pv(r) + S(' = ' + ans + '.'); }
      if (t === 'pb') { a = R(2, 9); b = R(2, 9); c = R(2, 15); r = a * b; ex = ['', a + ' · ' + b, ' + ' + c]; ans = r + c; wrong = a * (b + c);
        why = S('Punkt vor Strich: ') + pv(a + ' · ' + b + ' = ' + r) + S('. Dann ') + pv(r) + S(' + ' + c + ' = ' + ans + '.'); }
      if (t === 'pd') { c = R(2, 6); b = c * R(2, 6); a = R(2, 20); r = b / c; ex = [a + ' + ', b + ' : ' + c, '']; ans = a + r; wrong = (a + b) % c === 0 ? (a + b) / c : a + b;
        why = S('Punkt vor Strich: ') + pv(b + ' : ' + c + ' = ' + r) + S('. Dann ' + a + ' + ') + pv(r) + S(' = ' + ans + '.'); }
      if (t === 'ka') { a = R(2, 9); b = R(2, 9); c = R(2, 9); r = a + b; ex = ['', '(' + a + ' + ' + b + ')', ' · ' + c]; ans = r * c; wrong = a + b * c;
        why = S('Klammer zuerst: ') + pv(a + ' + ' + b + ' = ' + r) + S('. Dann ') + pv(r) + S(' · ' + c + ' = ' + ans + '.'); }
      if (t === 'km') { b = R(2, 7); a = b + R(2, 8); c = R(2, 9); r = a - b; ex = [c + ' · ', '(' + a + ' – ' + b + ')', '']; ans = c * r; wrong = c * a - b;
        why = S('Klammer zuerst: ') + pv(a + ' – ' + b + ' = ' + r) + S('. Dann ' + c + ' · ') + pv(r) + S(' = ' + ans + '.'); }
      if (t === 'kd') { c = R(2, 6); var s = c * R(3, 9); a = R(2, s - 2); b = s - a; r = s; ex = ['', '(' + a + ' + ' + b + ')', ' : ' + c]; ans = s / c; wrong = b % c === 0 ? a + b / c : ans + c;
        why = S('Klammer zuerst: ') + pv(a + ' + ' + b + ' = ' + s) + S('. Dann ') + pv(s) + S(' : ' + c + ' = ' + ans + '.'); }
      if (t === 'lr') { a = R(20, 40); b = R(3, 9); c = R(2, 9); r = a - b; ex = ['', a + ' – ' + b, ' + ' + c]; ans = r + c; wrong = a - (b + c);
        why = S('Nur Strich: Rechne von links nach rechts. ') + pv(a + ' – ' + b + ' = ' + r) + S('. Dann ') + pv(r) + S(' + ' + c + ' = ' + ans + '.'); }
      var it = { head: S('Rechne. Denke an die Rechenregeln.'), body: '<div class="card cmpq eqc" id="rq"><span>' + ex.join('') + ' = ?</span></div>', choices: nums(three(ans, [wrong, ans + 2, ans - 2])), ans: ans, why: why, cols: 3 };
      // nach der Antwort: in der Aufgabe wird farbig, was zuerst gerechnet wird
      it.after = function () { document.getElementById('rq').innerHTML = '<span>' + ex[0] + '<span class="pv">' + ex[1] + '</span>' + ex[2] + ' = ' + ans + '</span>'; };
      return it;
    });
  };

  GEN.mdueb = function () {
    function pick(len) { for (var t = 0; t < 400; t++) { var n = R(Math.pow(10, len - 1) + 1, Math.pow(10, len) - 1), d = nxt(n); if (d === 4 || d === 5 || n % Math.pow(10, len - 1) === 0) continue; return n; } return 38; }
    var plan = shuffle(['r2', 'r2', 'r3', 'r3', 'r3', 'r4']).concat(shuffle(['ky', 'kn', 'ky', 'kn']));
    return plan.map(function (t) {
      var a = pick(t === 'r2' ? 2 : t === 'r4' ? 4 : 3), b = R(2, 9), x = rnd1(a), u = x * b, ex = a * b, p = Math.pow(10, String(a).length - 1);
      var other = x === Math.floor(a / p) * p ? x + p : x - p;
      var why = fmt(a) + ' ≈ ' + fmt(x) + '. Die ' + b + ' bleibt. Ü: ' + fmt(x) + ' · ' + b + ' = ' + fmt(u) + '.';
      if (t[0] === 'r') return { head: S('Mache einen Überschlag.'), body: eqCard([fmt(a), MP, b]), choices: nums(three(u, [other * b, u * 10, u + p])), ans: u, cols: 3, why: S(why) };
      var good = t === 'ky', shown = good ? ex : (Math.random() < .5 || ex < 100 ? ex * 10 : Math.floor(ex / 10));
      return { head: S('Kann das Ergebnis stimmen? Mache einen Überschlag.'), body: eqCard([fmt(a), MP, b, '=', fmt(shown)]), cols: 2,
        ans: good ? 'j' : 'n', choices: [{ v: 'j', h: S('kann stimmen') }, { v: 'n', h: S('kann nicht stimmen') }],
        why: S(why + ' ' + fmt(shown) + (good ? ' ist nah an ' + fmt(u) + '. Es kann stimmen.' : ' ist weit weg von ' + fmt(u) + '. Richtig ist ' + fmt(ex) + '.')) };
    });
  };

  // Stellenfarben beim Zerlegen (wie in der Erklärung): Hunderter lila, Zehner blau, Einer orange
  function stc(len, k) { return ['ze', 'zz', 'zh'][len - 1 - k]; }
  function cs(t, c) { return '<span class="' + c + '">' + t + '</span>'; }
  GEN.halb = function () {
    var plan = shuffle(['2z', '2e', '2s', '2s', '2e', '3h', '3z', '3s', '3s', '2s']);
    return plan.map(function (t) {
      var a, b;
      do { a = t[0] === '2' ? R(21, 98) : R(112, 489); b = R(2, 9); } while (a % 10 === 0 || (t[0] === '3' && Math.floor(a / 10) % 10 === 0));
      var A = String(a), n = A.length, parts = A.split('').map(function (d, k) { return +d * Math.pow(10, n - 1 - k); });
      var prods = parts.map(function (p) { return p * b; }), total = a * b;
      var miss = t[1] === 's' ? n : t[1] === 'e' ? n - 1 : t[1] === 'z' ? n - 2 : 0;
      var aCol = A.split('').map(function (d, k) { return cs(d, stc(n, k)); }).join('');
      var lines = parts.map(function (p, k) { return [cs(fmt(p), stc(n, k)) + ' · ' + b + ' = ', fmt(prods[k]), stc(n, k)]; });
      lines.push([prods.map(function (q, k) { return cs(fmt(q), stc(n, k)); }).join(' + ') + ' = ', fmt(total), '']);
      var ans = miss === n ? total : prods[miss];
      function card(done) {
        return '<div class="card hlw"><div class="hlq">' + aCol + ' · ' + b + '</div>' + lines.map(function (l, k) {
          if (done || k < miss) return '<div class="hll">' + l[0] + '<b' + (l[2] ? ' class="' + l[2] + '"' : '') + '>' + l[1] + '</b></div>';
          if (k === miss) return '<div class="hll">' + l[0] + '<b class="qb' + (done ? ' set' : '') + '">?</b></div>';
          return '<div class="hll hid">…</div>';
        }).join('') + '</div>';
      }
      var w = miss === n ? [total + 10, total - 10, sum(parts.slice(0, -1).map(function (p) { return p * b; })) + parts[n - 1]] : [ans * 10, ans % 10 === 0 ? ans / 10 : ans + b, ans + b];
      var it = { head: S('Rechne halbschriftlich. Welche Zahl fehlt?'), body: '<div id="hw">' + card(false) + '</div>', choices: nums(three(ans, w)), ans: ans, cols: 3,
        why: S('Zerlege ' + a + ' in ') + parts.map(function (p, k) { return cs(S(fmt(p)), stc(n, k)); }).join(S(' und ')) +
          S('. Multipliziere jeden Teil mit ' + b + '. Addiere am Schluss: ') + prods.map(function (q, k) { return cs(S(fmt(q)), stc(n, k)); }).join(' + ') + S(' = ' + fmt(total) + '.') };
      it.after = function () { document.getElementById('hw').innerHTML = card(true); };
      return it;
    });
  };

  GEN.mul1 = function () {
    var spec = ['o3', 'o3', 'c2', 'c3', 'c3', 'c3', 'c3', 'k4', 'k4', 'c2'];
    return spec.map(function (t) {
      var a, b, tries = 0, ok;
      do {
        tries++; b = R(2, 9); a = t === 'c2' ? R(12, 98) : R(102, 989);
        var r = a * b, c = hasCarry(a, b);
        ok = t === 'o3' ? !c && r < 1000 : t === 'c2' ? c : t === 'c3' ? c && r < 1000 : c && r >= 1000;
      } while (!ok && tries < 800);
      var ans = a * b, A = String(a), forgot = 0, steps = [], cr = 0, NAME = ['Einer', 'Zehner', 'Hunderter'];
      for (var p = 0; p < A.length; p++) {
        var d = +A[A.length - 1 - p], s = d * b, s2 = s + cr, last = p === A.length - 1;
        forgot += (last ? s : s % 10) * Math.pow(10, p);
        steps.push(NAME[p] + ': ' + b + ' · ' + d + ' = ' + s + (cr ? '. Dazu die ' + cr + ' im Sinn: ' + s + ' + ' + cr + ' = ' + s2 : '') + '. ' + (last ? 'Schreibe ' + s2 + '.' : Math.floor(s2 / 10) ? (s2 % 10) + ' hin, ' + Math.floor(s2 / 10) + ' im Sinn.' : 'Schreibe ' + s2 + '.'));
        cr = Math.floor(s2 / 10);
      }
      var it = { q: { a: a, b: b }, head: S('Rechne schriftlich. Was kommt heraus?'), body: '<div class="card kgw" id="kg">' + kgMul(a, b, false) + '</div>',
        choices: nums(three(ans, [forgot !== ans ? forgot : ans + 10 * b, ans + 100, ans - 10])), ans: ans, cols: 3, why: S('Beginne hinten bei den Einern. ' + steps.join(' ')) };
      it.after = function () { document.getElementById('kg').innerHTML = kgMul(a, b, true); };
      return it;
    });
  };

  GEN.mul2 = function () {
    function addCarry(a, b) { var p1 = a * Math.floor(b / 10) * 10, p2 = a * (b % 10); for (var k = 0; k < 5; k++) if (dig(p1, k) + dig(p2, k) > 9) return true; return false; }
    var spec = ['o', 'o', 'c', 'c', 'c', 'c', 'c', 'k', 'k', 'c'];
    return spec.map(function (t) {
      var a, b, tries = 0, ok;
      do {
        tries++; a = R(12, 98); b = R(12, 98);
        var r = a * b, c = addCarry(a, b) || hasCarry(a, Math.floor(b / 10)) || hasCarry(a, b % 10);
        ok = b % 10 !== 0 && a % 10 !== 0 && (t === 'o' ? !c && r < 1000 : t === 'c' ? c && r < 10000 : r >= 2000);
      } while (!ok && tries < 800);
      var z = Math.floor(b / 10), e = b % 10, ans = a * b, noShift = a * z + a * e;
      var why = 'Zehner zuerst: ' + a + ' · ' + z + ' = ' + fmt(a * z) + '. Die letzte Ziffer steht unter der ' + z + '. Dann die Einer: ' + a + ' · ' + e + ' = ' + fmt(a * e) +
        '. Diese Zeile rückt eine Stelle nach rechts. Behalte die Zahl im Sinn bei jedem Schritt. Addiere die beiden Zeilen: ' + fmt(ans) + '.';
      var it = { q: { a: a, b: b }, head: S('Rechne schriftlich. Was kommt heraus?'), body: '<div class="card kgw" id="kg">' + kgMul(a, b, false) + '</div>',
        choices: nums(three(ans, [noShift, ans + 100, ans - 10])), ans: ans, cols: 3, why: S(why) };
      it.after = function () { document.getElementById('kg').innerHTML = kgMul(a, b, true); };
      return it;
    });
  };

  GEN.div = function () {
    function classify(dd, dv) { var D = String(dd), cur = +D[0], rem = false, zero = false;
      for (var k = 0; k < D.length; k++) { if (k) cur = cur * 10 + (+D[k]); var q = Math.floor(cur / dv); if (q === 0) zero = true; cur -= q * dv; if (cur && k < D.length - 1) rem = true; }
      return { rem: rem, zero: zero }; }
    var spec = ['3o', '3r', '3r', '3r', '30', '4r', '4r', '4r', '40', '3r'];
    return spec.map(function (t) {
      var dv, dd, tries = 0, ok;
      do {
        tries++; dv = R(2, 9); var len = +t[0];
        dd = dv * R(Math.ceil(Math.pow(10, len - 1) / dv), Math.floor((Math.pow(10, len) - 1) / dv));
        var f = +String(dd)[0], cl = classify(dd, dv);
        ok = String(dd).length === len && f % dv === 0 && (t[1] === 'o' ? !cl.rem && !cl.zero : t[1] === 'r' ? cl.rem && !cl.zero : cl.zero);
      } while (!ok && tries < 2000);
      var ans = dd / dv, A = String(ans), dropZero = +A.replace(/0/g, '') || ans + 1;
      var it = { q: { dd: dd, dv: dv }, head: S('Rechne schriftlich. Was kommt heraus?'), body: '<div class="card kgw" id="kg">' + kgDiv(dd, dv, false) + '</div>',
        choices: nums(three(ans, [dropZero !== ans ? dropZero : ans + 10, ans + 1, ans - 1])), ans: ans, cols: 3,
        why: S(divRows(dd, dv).txt.join(' ') + ' Probe: ' + fmt(ans) + ' · ' + dv + ' = ' + fmt(dd) + '.') };
      it.after = function () { document.getElementById('kg').innerHTML = kgDiv(dd, dv, true); };
      return it;
    });
  };

  GEN.mdsach = function () {
    var T = [
      function () { var a = R(5, 9), b = R(3, 4); return { t: 'Im Bus sitzen die Kinder in ' + a + ' Reihen. In jeder Reihe sitzen ' + b + ' Kinder. Wie viele Kinder sitzen im Bus?', x: a, y: b, op: MP, why: 'Gleich viele in jeder Reihe, und du suchst alle zusammen: Du rechnest mal.' }; },
      function (n) { var a = R(3, 6); return { t: 'Eine Fahrt mit der Sommerrodelbahn kostet 2 €. ' + n[0] + ' fährt ' + a + '-mal. Wie viel bezahlt ' + n[1] + ' zusammen?', x: a, y: 2, op: MP, why: 'Jede Fahrt kostet gleich viel. Du rechnest mal.' }; },
      function () { var g = R(3, 6), k = g * R(4, 6); return { t: k + ' Kinder werden auf ' + g + ' gleich große Gruppen verteilt. Wie viele Kinder sind in einer Gruppe?', x: k, y: g, op: ':', why: 'Die Kinder werden verteilt. Du rechnest geteilt.' }; },
      function () { var a = R(6, 12), b = R(3, 4); return { t: 'In der Jugendherberge gibt es ' + a + ' Zimmer. In jedem Zimmer stehen ' + b + ' Betten. Wie viele Betten sind es zusammen?', x: a, y: b, op: MP, why: 'In jedem Zimmer gleich viele Betten: Du rechnest mal.' }; },
      function (n) { var p = R(4, 6), k = p * R(3, 6); return { t: n[0] + ' verteilt ' + k + ' Kekse gerecht auf ' + p + ' Teller. Wie viele Kekse liegen auf einem Teller?', x: k, y: p, op: ':', why: 'Gerecht verteilen heißt: Du rechnest geteilt.' }; },
      function (n) { var a = R(2, 4); return { t: 'In einer Kiste sind 12 Flaschen Wasser. ' + n[0] + ' trägt ' + a + ' Kisten in den Bus. Wie viele Flaschen sind das?', x: a, y: 12, op: MP, why: 'In jeder Kiste gleich viele Flaschen: Du rechnest mal.' }; },
      function () { var k = R(4, 6), p = R(12, 18); return { t: 'Der Kletterwald kostet für ' + k + ' Kinder zusammen ' + k * p + ' €. Wie viel kostet er für ein Kind?', x: k * p, y: k, op: ':', why: 'Der Preis wird gerecht auf die Kinder verteilt. Du rechnest geteilt.' }; },
      function () { var d = R(2, 3), km = R(6, 9); return { t: 'Die Klasse wandert ' + d + ' Tage lang. Jeden Tag wandert sie ' + km + ' Kilometer. Wie viele Kilometer sind das zusammen?', x: d, y: km, op: MP, why: 'Jeden Tag gleich weit, und du suchst alles zusammen: Du rechnest mal.' }; },
      function () { var p = R(3, 4), k = p * R(6, 9); return { t: 'In ein Kanu passen ' + p + ' Kinder. Wie viele Kanus braucht man für ' + k + ' Kinder?', x: k, y: p, op: ':', why: 'Die Kinder werden auf die Kanus verteilt. Du rechnest geteilt.' }; },
      function (n) { var a = R(3, 6); return { t: n[0] + ' kauft ' + a + ' Postkarten. Eine Postkarte kostet 2 €. Wie viel bezahlt ' + n[1] + '?', x: a, y: 2, op: MP, why: 'Jede Postkarte kostet gleich viel. Du rechnest mal.' }; }
    ];
    var names = shuffle(NAMES.slice());
    return shuffle(T.slice()).map(function (f, k) {
      var q = f(names[k % names.length]), x = q.x, y = q.y, r = q.op === MP ? x * y : x / y;
      var good = x + ' ' + q.op + ' ' + y, alt = q.op === MP ? [x + ' + ' + y, x + ' : ' + y] : [x + ' · ' + y, x + ' – ' + y];
      return { head: S('Welche Rechnung passt?'), body: '<div class="card story">' + S(q.t) + '</div>', cols: 1, ans: good,
        choices: shuffle([good].concat(alt)).map(function (c) { return { v: c, h: c }; }),
        why: S(q.why + ' ' + good + ' = ' + fmt(r) + '.') };
    });
  };


  // ------------------------------------------------------------ Klammern und Rechenvorteile (Addition und Subtraktion, Kapitel 8)
  function kTrip() { var b = R(1, 4) * 10 + (Math.random() < .5 ? 5 : 0), c = R(2, 9), a = b + c + R(2, 5) * 10; return [a, b, c]; }
  function kPar(t) { return t[0] + ' – <span class="pv">(' + t[1] + ' + ' + t[2] + ')</span>'; }
  function kLin(t) { return t[0] + ' – ' + t[1] + ' + ' + t[2]; }
  GEN.klammern = function () {
    var set = [];
    [1, 1, 1, 0, 0].forEach(function (par) {
      var t = kTrip(), a = t[0], b = t[1], c = t[2], wp = a - (b + c), wl = a - b + c, ans = par ? wp : wl;
      set.push({ head: S('Rechne. Was kommt heraus?'), body: '<div class="card cmpq">' + (par ? kPar(t) : kLin(t)) + '</div>', cols: 3, ans: ans,
        choices: nums(three(ans, [par ? wl : wp, ans + 10, ans - 10])),
        why: S(par ? 'Zuerst die Klammer: ' + b + ' + ' + c + ' = ' + (b + c) + '. Dann ' + a + ' – ' + (b + c) + ' = ' + ans + '.'
          : 'Keine Klammer: Rechne von links nach rechts. ' + a + ' – ' + b + ' = ' + (a - b) + '. Dann ' + (a - b) + ' + ' + c + ' = ' + ans + '.') });
    });
    // Verbinden: Rechnung und Ergebnis
    var t1, t2, ok2 = false, n2 = 0;
    do { t1 = kTrip(); t2 = kTrip(); n2++; ok2 = [t1[0] - t1[1] - t1[2], t1[0] - t1[1] + t1[2], t2[0] - t2[1] - t2[2]].filter(function (v, i, A) { return A.indexOf(v) === i; }).length === 3; } while (!ok2 && n2 < 200);
    var L3 = [{ h: kPar(t1), k: t1[0] - t1[1] - t1[2] }, { h: kLin(t1), k: t1[0] - t1[1] + t1[2] }, { h: kPar(t2), k: t2[0] - t2[1] - t2[2] }];
    set.push({ kind: 'match', mcls: 'eq', head: S('Verbinde jede Rechnung mit ihrem Ergebnis.'), left: L3,
      right: shuffle(L3.map(function (x) { return { h: String(x.k), k: x.k }; })),
      why: S('Mit Klammer: die Klammer zuerst. Ohne Klammer: von links nach rechts.') });
    // Welche Rechnung ergibt …?
    [1, 0].forEach(function (par) {
      var t = kTrip(), a = t[0], b = t[1], c = t[2], r = par ? a - (b + c) : a - b + c;
      set.push({ head: S('Welche Rechnung ergibt ' + r + '?'), cols: 1, ans: par ? 'r' : 'l',
        choices: shuffle([{ v: 'r', h: kPar(t) }, { v: 'l', h: '<span class="pv">(' + a + ' – ' + b + ')</span> + ' + c }]),
        why: S(par ? a + ' – (' + b + ' + ' + c + ') = ' + a + ' – ' + (b + c) + ' = ' + r + '.' : '(' + a + ' – ' + b + ') + ' + c + ' = ' + (a - b) + ' + ' + c + ' = ' + r + '.') });
    });
    // Rechenvorteil: Welche zwei Zahlen zuerst?
    for (var k = 0; k < 2; k++) {
      var p, q, r2, e;
      do { p = R(11, 48); e = p % 10; r2 = (10 - e) + (Math.random() < .5 ? 0 : R(1, 3) * 10); q = R(12, 49); }
      while (e === 0 || q % 10 === 0 || (q % 10 + e) % 10 === 0 || (q % 10 + r2 % 10) % 10 === 0 || r2 === p);
      var ord = shuffle([p, q, r2]), lab = function (x, y) { return x + ' + ' + y; };
      var pairs = [[p, r2], [p, q], [q, r2]].map(function (x) { var s2 = x.slice().sort(function (u, w) { return ord.indexOf(u) - ord.indexOf(w); }); return lab(s2[0], s2[1]); });
      set.push({ head: S('Rechne geschickt: Welche zwei Zahlen rechnest du zuerst?'), body: '<div class="card cmpq">' + ord.join(' + ') + '</div>', cols: 3, ans: pairs[0],
        choices: shuffle(pairs.map(function (x) { return { v: x, h: x }; })),
        why: S('Die Einer ' + e + ' und ' + (r2 % 10) + ' ergeben zusammen 10. ' + pairs[0] + ' = ' + (p + r2) + '. Dann ' + (p + r2) + ' + ' + q + ' = ' + (p + q + r2) + '.') });
    }
    return set;
  };

  // ============================================================ Grundlagen der Geometrie
  // Zeichnungen exakt konstruiert wie im Heft: Punkte als ×, Anfang und Ende von Linien als ●, rechte Winkel mit Viertelkreis und Punkt.
  var GRY = '#777', KLC = '#d9d9d9', ACL = (CS.getPropertyValue('--ac-bg') || '').trim() || '#D1E3F6', IMGP = '../../assets/img/';
  function f1(v) { return Math.round(v * 10) / 10; }
  function sv(w, h, inner, cls, id) { return '<svg class="gsv ' + (cls || '') + '"' + (id ? ' id="' + id + '"' : '') + ' viewBox="0 0 ' + w + ' ' + h + '">' + inner + '</svg>'; }
  function ln(x1, y1, x2, y2, c, sw, dash) {
    return '<line x1="' + f1(x1) + '" y1="' + f1(y1) + '" x2="' + f1(x2) + '" y2="' + f1(y2) + '" stroke="' + (c || INK) + '" stroke-width="' + (sw || 4) +
      '" stroke-linecap="' + (dash ? 'butt' : 'round') + '"' + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>';
  }
  function cr(x, y, c, s, sw) { s = s || 9; return '<path d="M' + f1(x - s) + ' ' + f1(y - s) + 'L' + f1(x + s) + ' ' + f1(y + s) + 'M' + f1(x - s) + ' ' + f1(y + s) + 'L' + f1(x + s) + ' ' + f1(y - s) + '" stroke="' + (c || INK) + '" stroke-width="' + (sw || 4) + '" stroke-linecap="round"/>'; }
  function dt(x, y, r, c) { return '<circle cx="' + f1(x) + '" cy="' + f1(y) + '" r="' + (r || 8) + '" fill="' + (c || INK) + '"/>'; }
  function tx(x, y, t, size, c, w, anchor, it) {
    return '<text x="' + f1(x) + '" y="' + f1(y) + '" font-size="' + (size || 26) + '" font-weight="' + (w || 700) + '" fill="' + (c || INK) + '" text-anchor="' + (anchor || 'middle') + '"' + (it ? ' font-style="italic"' : '') + '>' + t + '</text>';
  }
  function pg(pts, c, sw, fill) { return '<polygon points="' + pts.map(function (p) { return f1(p[0]) + ',' + f1(p[1]); }).join(' ') + '" fill="' + (fill || 'none') + '" stroke="' + (c || INK) + '" stroke-width="' + (sw || 4) + '" stroke-linejoin="round"/>'; }
  function ax(x1, y1, x2, y2, c, sw) { return ln(x1, y1, x2, y2, c || AC, sw || 5, '14 9'); }
  function rwj(x, y, ux, uy, vx, vy, c, r) {
    r = r || 24; var n1 = Math.hypot(ux, uy), n2 = Math.hypot(vx, vy); ux /= n1; uy /= n1; vx /= n2; vy /= n2;
    var sw = ux * vy - uy * vx > 0 ? 1 : 0;
    return '<path d="M' + f1(x + ux * r) + ' ' + f1(y + uy * r) + ' A' + r + ' ' + r + ' 0 0 ' + sw + ' ' + f1(x + vx * r) + ' ' + f1(y + vy * r) + '" fill="none" stroke="' + (c || AC) + '" stroke-width="3"/>' +
      dt(x + (ux + vx) * r * .42, y + (uy + vy) * r * .42, 3.4, c || AC);
  }
  function karoJ(x0, y0, nx, ny, c) {
    var p = '';
    for (var i = 0; i <= nx; i++) p += 'M' + (x0 + i * c) + ' ' + y0 + 'v' + ny * c;
    for (var j = 0; j <= ny; j++) p += 'M' + x0 + ' ' + (y0 + j * c) + 'h' + nx * c;
    return '<rect x="' + x0 + '" y="' + y0 + '" width="' + nx * c + '" height="' + ny * c + '" fill="#fff"/><path d="' + p + '" stroke="' + KLC + '" stroke-width="1.5" fill="none"/>';
  }
  // Gerade durch (px, py) mit Richtung (dx, dy), abgeschnitten am Rechteck W × H (mit Rand m)
  function clip(px, py, dx, dy, W, H, m) {
    m = m || 0; var t0 = -1e9, t1 = 1e9;
    [[dx, px, m, W - m], [dy, py, m, H - m]].forEach(function (a) {
      if (Math.abs(a[0]) < 1e-9) return;
      var ta = (a[2] - a[1]) / a[0], tb = (a[3] - a[1]) / a[0];
      t0 = Math.max(t0, Math.min(ta, tb)); t1 = Math.min(t1, Math.max(ta, tb));
    });
    return [px + dx * t0, py + dy * t0, px + dx * t1, py + dy * t1];
  }
  function deg(a) { return a * Math.PI / 180; }
  // Abstand Punkt – Strecke
  function dSeg(px, py, l) {
    var dx = l[2] - l[0], dy = l[3] - l[1], q = dx * dx + dy * dy, t = q ? Math.max(0, Math.min(1, ((px - l[0]) * dx + (py - l[1]) * dy) / q)) : 0;
    return Math.hypot(px - l[0] - t * dx, py - l[1] - t * dy);
  }
  // Platz für den Namen einer Geraden: neben der eigenen Linie, möglichst weit weg von allen anderen Linien und Namen
  function labelSpot(l, all, spots, W, H) {
    var best = null, bs = -1, dx = l[2] - l[0], dy = l[3] - l[1], n = Math.hypot(dx, dy), nx = -dy / n, ny = dx / n;
    // nur nahe den Enden der eigenen Linie (wie im Schulbuch), dicht an der Linie
    var ts = []; for (var t = .05; t <= .25; t += .02) { ts.push(t); ts.push(1 - t); }
    ts.forEach(function (t) {
      for (var sd = -1; sd <= 1; sd += 2) {
        var x = l[0] + dx * t + nx * 20 * sd, y = l[1] + dy * t + ny * 20 * sd;
        if (x < 20 || x > W - 20 || y < 24 || y > H - 12) continue;
        var sc = 70;
        all.forEach(function (o) { if (o !== l) sc = Math.min(sc, dSeg(x, y, o)); });
        spots.forEach(function (p) { sc = Math.min(sc, Math.hypot(x - p[0], y - p[1]) * .7); });
        sc -= Math.min(t, 1 - t) * 40;          // lieber ganz am Ende
        if (sc > bs) { bs = sc; best = [x, y]; }
      }
    });
    return best || [l[0] + dx * .1 + 20, l[1] + dy * .1];
  }
  // Schrift mit weißem Rand (bleibt lesbar, auch nah an einer Linie)
  function htx(x, y, t, size) {
    return '<text x="' + f1(x) + '" y="' + f1(y) + '" font-size="' + size + '" font-weight="700" font-style="italic" text-anchor="middle" fill="' + INK +
      '" stroke="#fff" stroke-width="7" stroke-linejoin="round" paint-order="stroke">' + t + '</text>';
  }
  function cxy(x, y) { return '(' + x + NB + '|' + NB + y + ')'; }

  // ------------------------------------------------------------ Gerade, Strecke, Strahl
  var LKIND = { strecke: 'Stre|cke', strahl: 'Strahl', gerade: 'Ge|ra|de' };
  var LWHY = { strecke: 'Zwei Punkte an den Enden: Das ist eine Strecke. Sie hat einen Anfang und ein Ende.',
    strahl: 'Ein Punkt am Anfang, dann geht die Linie bis zum Rand: Das ist ein Strahl.',
    gerade: 'Kein Punkt, die Linie geht von Rand zu Rand: Das ist eine Gerade.' };
  function linePic(kind, W, H) {
    W = W || 700; H = H || 200;
    var a = deg(R(-22, 22)), dx = Math.cos(a), dy = -Math.sin(a), cx = W / 2 + R(-40, 40), cy = H / 2 + R(-15, 15), o = '';
    if (kind === 'strecke') {
      var hl = R(Math.round(W * .2), Math.round(W * .32));
      o = ln(cx - dx * hl, cy - dy * hl, cx + dx * hl, cy + dy * hl) + cr(cx - dx * hl, cy - dy * hl, INK, 11, 4.5) + cr(cx + dx * hl, cy + dy * hl, INK, 11, 4.5);
    } else if (kind === 'strahl') {
      var s = Math.random() < .5 ? 1 : -1, sx = cx - s * dx * W * .3, sy = cy - s * dy * W * .3, e = clip(sx, sy, s * dx, s * dy, W, H);
      o = ln(sx, sy, e[2], e[3]) + cr(sx, sy, INK, 11, 4.5);
    } else {
      var g = clip(cx, cy, dx, dy, W, H);
      o = ln(g[0], g[1], g[2], g[3]);
    }
    return sv(W, H, o);
  }
  var LCATS = [{ v: 'strecke', h: S(LKIND.strecke) }, { v: 'strahl', h: S(LKIND.strahl) }, { v: 'gerade', h: S(LKIND.gerade) }];
  GEN.linien = function () {
    var set = [];
    shuffle(['strecke', 'strahl', 'gerade', one(['strecke', 'strahl', 'gerade'])]).forEach(function (k) {
      set.push({ head: S('Was ist das?'), body: '<div class="card gsw">' + linePic(k) + '</div>', choices: LCATS, ans: k, cols: 3, why: S(LWHY[k]) });
    });
    for (var r = 0; r < 3; r++) {
      var ks = shuffle(['strecke', 'strahl', 'gerade', one(['strecke', 'strahl', 'gerade'])]);
      set.push({ kind: 'sort', head: S('Ziehe jede Linie in das richtige Feld.'), cats: LCATS,
        items: ks.map(function (k) { return { h: linePic(k, 420, 150), c: k }; }),
        why: S('Zähle die Punkte: zwei Punkte = Strecke, ein Punkt = Strahl, kein Punkt = Gerade.') });
    }
    var RF = [['Eine Strecke hat einen Anfang und ein Ende.', 'r'], ['Ein Strahl hat einen Anfang.', 'r'], ['Eine Gerade hat keinen Anfang und kein Ende.', 'r'],
      ['Eine Gerade hat ein Ende.', 'f'], ['Ein Strahl hat zwei Endpunkte.', 'f'], ['Eine Strecke geht immer weiter.', 'f'], ['Eine Strecke kann man messen.', 'r']];
    var RFW = { r: 'Das stimmt.', f: 'Das stimmt nicht.' };
    shuffle(RF).slice(0, 2).forEach(function (q) {
      set.push({ head: S('Richtig oder falsch?'), body: '<div class="card story">' + S(q[0]) + '</div>', cols: 2, ans: q[1],
        choices: [{ v: 'r', h: S('rich|tig') }, { v: 'f', h: S('falsch') }],
        why: S(RFW[q[1]] + ' Strecke: Anfang und Ende. Strahl: Anfang, kein Ende. Gerade: kein Anfang und kein Ende.') });
    });
    set.push({ kind: 'match', head: S('Verbinde den Namen mit dem Bild.'),
      left: LCATS.map(function (c) { return { h: c.h, k: c.v }; }),
      right: shuffle(['strecke', 'strahl', 'gerade'].map(function (k) { return { h: linePic(k, 360, 130), k: k }; })),
      why: S('Zwei Punkte = Strecke, ein Punkt = Strahl, kein Punkt = Gerade.') });
    return set;
  };

  // ------------------------------------------------------------ Strecken messen (Lineal zum Ziehen)
  function rulerSvg(n, u, hi) {
    var o = '<rect x="-14" y="0" width="' + (n * u + 28) + '" height="54" fill="#f4f7fb" stroke="' + INK + '" stroke-width="2.5"/>', p = '';
    for (var k = 0; k <= n * 10; k++) { var h = k % 10 === 0 ? 19 : (k % 5 === 0 ? 12 : 7); p += 'M' + f1(k * u / 10) + ' 0v' + h; }
    o += '<path d="' + p + '" stroke="' + INK + '" stroke-width="2" fill="none"/>';
    for (k = 0; k <= n; k++) o += tx(k * u, 44, String(k), hi === k ? 25 : 21, hi === k ? AC : INK, hi === k ? 800 : 400);
    return o + '<rect x="-14" y="0" width="' + (n * u + 28) + '" height="54" fill="transparent" class="rgrip"/>';
  }
  GEN.messen = function () {
    var U = 60, xa = 70, used = {};
    var names = [['A', 'B'], ['C', 'D'], ['E', 'F'], ['G', 'H'], ['K', 'L'], ['M', 'N'], ['P', 'Q'], ['R', 'S'], ['T', 'U'], ['V', 'W']];
    return names.map(function (nm, i) {
      var n; do { n = R(2, 9); } while (used[n] && Object.keys(used).length < 8); used[n] = 1;
      var y = 60, xb = xa + n * U, start = i < 5 ? R(5, 25) * U / 10 : -R(1, 2) * U;   // Lineal liegt verschoben
      var seg = ln(xa, y, xb, y) + cr(xa, y, INK, 9, 4) + cr(xb, y, INK, 9, 4) + tx(xa, y - 22, nm[0], 26) + tx(xb, y - 22, nm[1], 26);
      function pic(off, hi, fin) {
        return sv(760, 160, seg + (fin ? ln(xb, y + 6, xb, y + 22, AC, 4) : '') +
          '<g id="rul" class="rul" transform="translate(' + (xa + off) + ' ' + (y + 12) + ')">' + rulerSvg(11, U, hi) + '</g>', 'drag', 'rsv');
      }
      var ans = n, w = [n + 1, n - 1, n + 2];
      if (start < 0) w = [n - start / U, n + 1, n - 1];
      var it = { head: S('Ziehe das Lineal an die Strecke. Wie lang ist sie?'), body: '<div class="card gsw">' + pic(start) + '</div>',
        choices: three(ans, w).map(function (v) { return { v: v, h: v + NB + 'cm' }; }), ans: ans, cols: 3,
        why: S('Lege die 0 genau an den Punkt ' + nm[0] + '. Am Punkt ' + nm[1] + ' steht die ' + n + '. Die Strecke ist ' + n + ' cm lang.') };
      it.init = function () { dragRuler(document.getElementById('rsv'), U, xa); };
      it.after = function () {
        var g = document.getElementById('rul'); if (!g) return;
        g.style.transition = 'transform .6s ease'; g.setAttribute('transform', 'translate(' + xa + ' ' + (y + 12) + ')');
        g.innerHTML = rulerSvg(11, U, n);
        var s = document.getElementById('rsv'); s.insertAdjacentHTML('beforeend', ln(xb, y + 6, xb, y + 14, AC, 4));
      };
      return it;
    });
  };
  // Lineal mit Finger oder Maus waagerecht ziehen (rastet in Millimetern ein)
  function dragRuler(svg, U, xa) {
    if (!svg) return;
    var g = svg.querySelector('#rul'), m = /translate\(([-\d.]+) ([-\d.]+)\)/.exec(g.getAttribute('transform')), x = +m[1], y = +m[2], x0 = null, gx = 0;
    function sx(e) { var p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()).x; }
    g.addEventListener('pointerdown', function (e) { if (g.classList.contains('fix')) return; x0 = sx(e); gx = x; g.setPointerCapture(e.pointerId); g.classList.add('grab'); e.preventDefault(); });
    g.addEventListener('pointermove', function (e) {
      if (x0 === null) return;
      x = Math.max(-11 * U + 40, Math.min(720, xa + Math.round((gx + sx(e) - x0 - xa) / (U / 10)) * (U / 10)));   // Millimeter ab dem Punkt
      g.setAttribute('transform', 'translate(' + x + ' ' + y + ')');
    });
    function up() { x0 = null; g.classList.remove('grab'); }
    g.addEventListener('pointerup', up); g.addEventListener('pointercancel', up);
  }

  // ------------------------------------------------------------ Senkrecht und parallel
  function twoLines(kind, W, H) {
    var a = R(-35, 35), b, cx = W / 2 + R(-60, 60), cy = H / 2 + R(-25, 25), o = '', ex = '';
    var d1 = [Math.cos(deg(a)), -Math.sin(deg(a))], g1 = clip(cx, cy, d1[0], d1[1], W, H, 14), g2, n;
    if (kind === 'senk') {
      b = a + 90; var d2 = [Math.cos(deg(b)), -Math.sin(deg(b))]; g2 = clip(cx, cy, d2[0], d2[1], W, H, 14);
      ex = rwj(cx, cy, d1[0], d1[1], d2[0], d2[1], OKC, 28);
    } else if (kind === 'par') {
      n = [-d1[1], d1[0]]; var dd = R(70, 110) * (Math.random() < .5 ? 1 : -1), qx = cx + n[0] * dd / 2, qy = cy + n[1] * dd / 2;
      g1 = clip(cx - n[0] * dd / 2, cy - n[1] * dd / 2, d1[0], d1[1], W, H, 14); g2 = clip(qx, qy, d1[0], d1[1], W, H, 14);
      [-.3, 0, .3].forEach(function (t) {
        var px = cx - n[0] * dd / 2 + d1[0] * t * W, py = cy - n[1] * dd / 2 + d1[1] * t * W;
        ex += ln(px, py, px + n[0] * dd, py + n[1] * dd, OKC, 4, '9 7');
      });
    } else {
      var diff = Math.random() < .6 ? R(35, 60) : R(14, 20); b = a + diff * (Math.random() < .5 ? 1 : -1);
      var d3 = [Math.cos(deg(b)), -Math.sin(deg(b))];
      if (diff < 25) { n = [-d1[1], d1[0]]; var qx2 = cx + n[0] * 90, qy2 = cy + n[1] * 90; g2 = clip(qx2, qy2, d3[0], d3[1], W, H, 14); g1 = clip(cx - n[0] * 10, cy - n[1] * 10, d1[0], d1[1], W, H, 14); }
      else g2 = clip(cx, cy, d3[0], d3[1], W, H, 14);
    }
    o = ln(g1[0], g1[1], g1[2], g1[3]) + ln(g2[0], g2[1], g2[2], g2[3]);
    return { pic: function (sol) { return sv(W, H, o + (sol ? ex : '')); } };
  }
  GEN.senkpar = function () {
    var CH = [{ v: 'senk', h: S('senk|recht') }, { v: 'par', h: S('pa|ral|lel') }, { v: 'nix', h: S('nichts da|von') }];
    var WHY = { senk: 'Die Geraden bilden einen rechten Winkel. Sie sind senkrecht zueinander.',
      par: 'Die Geraden sind überall gleich weit voneinander entfernt. Sie sind parallel.',
      nix: 'Die Geraden kreuzen sich schief oder treffen sich irgendwann. Sie sind nicht senkrecht und nicht parallel.' };
    var set = shuffle(['senk', 'senk', 'par', 'par', 'nix', 'nix']).map(function (k) {
      var t = twoLines(k, 700, 300);
      var it = { head: S('Senkrecht, parallel oder nichts davon?'), body: '<div class="card gsw" id="lw2">' + t.pic(false) + '</div>', choices: CH, ans: k, cols: 3, why: S(WHY[k]) };
      it.after = function () { document.getElementById('lw2').innerHTML = t.pic(true); };
      return it;
    });
    ['senk', 'par', 'senk', 'par'].forEach(function (k) {
      var W = 700, H = 340, a = R(-30, 30), cx = 350 + R(-40, 40), cy = 170 + R(-20, 20), d = [Math.cos(deg(a)), -Math.sin(deg(a))], nrm = [-d[1], d[0]];
      var gg = clip(cx, cy, d[0], d[1], W, H, 16), cands = [], labs = shuffle(['a', 'b', 'c']);
      // richtige Gerade, die andere Art und eine schiefe
      var pp = [cx + d[0] * R(-160, -90), cy + d[1] * R(-160, -90)];
      var perp = clip(pp[0], pp[1], nrm[0], nrm[1], W, H, 16);
      var off = 110 * (Math.random() < .5 ? 1 : -1), par = clip(cx + nrm[0] * off, cy + nrm[1] * off, d[0], d[1], W, H, 16);
      var b = a + R(50, 65) * (Math.random() < .5 ? 1 : -1), ob = [Math.cos(deg(b)), -Math.sin(deg(b))], sp = [cx + d[0] * R(110, 170), cy + d[1] * R(110, 170)];
      var obl = clip(sp[0], sp[1], ob[0], ob[1], W, H, 16);
      cands = [{ l: perp, k: 'senk', at: pp, dir: nrm }, { l: par, k: 'par' }, { l: obl, k: 'nix' }];
      cands.forEach(function (c, i) { c.n = labs[i]; });
      var ans = cands.filter(function (c) { return c.k === k; })[0].n;
      var allL = [gg].concat(cands.map(function (c) { return c.l; })), spots = [];
      var gPos = labelSpot(gg, allL, spots, W, H); spots.push(gPos);
      cands.forEach(function (c) { c.p = labelSpot(c.l, allL, spots, W, H); spots.push(c.p); });
      function lab(c) { return htx(c.p[0], c.p[1] + 10, c.n, 30); }
      function pic(res) {
        var o = ln(gg[0], gg[1], gg[2], gg[3], INK, 6) + htx(gPos[0], gPos[1] + 10, 'g', 32);
        cands.forEach(function (c) {
          var col = res ? (c.n === ans ? OKC : (res === c.n ? NOC : '#9a9a9a')) : '#555';
          o += '<g class="tp" data-v="' + c.n + '"><line x1="' + f1(c.l[0]) + '" y1="' + f1(c.l[1]) + '" x2="' + f1(c.l[2]) + '" y2="' + f1(c.l[3]) + '" stroke="transparent" stroke-width="40"/>' +
            ln(c.l[0], c.l[1], c.l[2], c.l[3], col, 4) + lab(c) + '</g>';
        });
        if (res && k === 'senk') o += rwj(cands[0].at[0], cands[0].at[1], d[0], d[1], nrm[0], nrm[1], OKC, 28);
        return sv(W, H, o, 'tapl');
      }
      var it = { kind: 'tap', head: S(k === 'senk' ? 'Tippe auf die Gerade, die senkrecht zu g ist.' : 'Tippe auf die Gerade, die parallel zu g ist.'),
        body: '<div class="card gsw" id="lw3">' + pic(null) + '</div>', ans: ans,
        why: S(k === 'senk' ? 'Die Gerade ' + ans + ' bildet mit g einen rechten Winkel.' : 'Die Gerade ' + ans + ' ist überall gleich weit von g entfernt.') };
      it.after = function (good, got) { document.getElementById('lw3').innerHTML = pic(got || 'x'); };
      set.push(it);
    });
    return set;
  };

  // ------------------------------------------------------------ Koordinatensystem
  function kSys(nx, ny, c, ox, oy, inner, tap) {
    var o = '', k;
    o += karoJ(ox, oy - ny * c, nx, ny, c).replace(KLC, '#e4e4e4');
    o += ln(ox - 8, oy, ox + nx * c + 22, oy, INK, 3) + '<path d="M' + (ox + nx * c + 36) + ' ' + oy + ' l-18 -9 v18z" fill="' + INK + '"/>';
    o += ln(ox, oy + 8, ox, oy - ny * c - 22, INK, 3) + '<path d="M' + ox + ' ' + (oy - ny * c - 36) + ' l-9 18 h18z" fill="' + INK + '"/>';
    o += tx(ox + nx * c + 40, oy + 30, 'x', 26, INK, 700, 'middle', true) + tx(ox - 26, oy - ny * c - 26, 'y', 26, INK, 700, 'middle', true);
    for (k = 1; k <= nx; k++) o += ln(ox + k * c, oy - 7, ox + k * c, oy + 7, INK, 2.5) + tx(ox + k * c, oy + 32, String(k), 22, INK, 400);
    for (k = 1; k <= ny; k++) o += ln(ox - 7, oy - k * c, ox + 7, oy - k * c, INK, 2.5) + tx(ox - 22, oy - k * c + 8, String(k), 22, INK, 400);
    o += tx(ox - 18, oy + 28, '0', 22, INK, 400);
    if (tap) for (var i = 0; i <= nx; i++) for (var j = 0; j <= ny; j++)
      o += '<g class="tp" data-v="' + i + '|' + j + '"><circle cx="' + (ox + i * c) + '" cy="' + (oy - j * c) + '" r="' + (c * .45) + '" fill="transparent"/></g>';
    return o + (inner || '');
  }
  function kPath(ox, oy, c, x, y, col) {   // erst nach rechts, dann nach oben (Pfeile)
    var o = '';
    if (x) o += ln(ox, oy - 3, ox + x * c - 10, oy - 3, col, 6) + '<path d="M' + (ox + x * c) + ' ' + (oy - 3) + ' l-16 -9 v18z" fill="' + col + '"/>';
    if (y) o += ln(ox + x * c, oy, ox + x * c, oy - y * c + 22, col, 6) + '<path d="M' + (ox + x * c) + ' ' + (oy - y * c + 12) + ' l-9 16 h18z" fill="' + col + '"/>';
    return o;
  }
  GEN.koord = function () {
    var NX = 8, NY = 6, C = 58, OX = 60, OY = 410, W = 600, H = 450, set = [], seen = {};
    function pick() { var x, y; do { x = R(1, NY); y = R(1, NY); } while (x === y || seen[x + '|' + y]); seen[x + '|' + y] = 1; return [x, y]; }   // x ≤ 6: der vertauschte Punkt existiert auch
    var nm = shuffle(['A', 'B', 'C', 'D', 'E', 'F', 'K', 'M', 'P', 'R']);
    for (var t = 0; t < 5; t++) (function (t) {
      var p = pick(), x = p[0], y = p[1], n = nm[t];
      var w = [[y, x], [x + (x < NX ? 1 : -1), y], [x, y + (y < NY ? 1 : -1)]].filter(function (q) { return q[0] <= NX && q[1] <= NY; });
      var ch = shuffle([[x, y], w[0], one(w.slice(1))]).map(function (q) { return { v: q[0] + '|' + q[1], h: n + NB + cxy(q[0], q[1]) }; });
      function pic(sol) { return sv(W, H, kSys(NX, NY, C, OX, OY, (sol ? kPath(OX, OY, C, x, y, OKC) : '') + cr(OX + x * C, OY - y * C, AC, 11, 5) + tx(OX + x * C + 22, OY - y * C - 14, n, 28, AC))); }
      var it = { head: S('Wo liegt der Punkt ' + n + '?'), body: '<div class="card gsw" id="kw">' + pic(false) + '</div>', choices: ch, ans: x + '|' + y, cols: 3,
        why: S('Erst nach rechts: ' + x + '. Dann nach oben: ' + y + '. Also ' + n + NB + cxy(x, y) + '.') };
      it.after = function () { document.getElementById('kw').innerHTML = pic(true); };
      set.push(it);
    })(t);
    for (t = 0; t < 5; t++) (function () {
      var p = pick(), x = p[0], y = p[1];
      function pic(res) {
        var o = '';
        if (res) {
          o += kPath(OX, OY, C, x, y, OKC) + cr(OX + x * C, OY - y * C, OKC, 12, 6);
          if (res !== 'ok') { var q = res.split('|'); o += cr(OX + q[0] * C, OY - q[1] * C, NOC, 12, 6); }
        }
        return sv(W, H, kSys(NX, NY, C, OX, OY, o, !res), 'tapk');
      }
      var it = { kind: 'tap', head: S('Tippe auf den Punkt ' + cxy(x, y) + '.'), body: '<div class="card gsw" id="kw">' + pic(null) + '</div>', ans: x + '|' + y,
        why: S('Erst ' + x + ' nach rechts, dann ' + y + ' nach oben.') };
      it.after = function (good, got) { document.getElementById('kw').innerHTML = pic(good ? 'ok' : got); };
      set.push(it);
    })();
    return set;
  };

  // ------------------------------------------------------------ Achsensymmetrie
  // Figuren im Feld 300 × 300; ax: Symmetrieachsen [x1, y1, x2, y2]
  var FIG = {
    haus: { p: [[80, 270], [220, 270], [220, 140], [150, 50], [80, 140]], ax: [[150, 20, 150, 290]] },
    pfeil: { p: [[40, 120], [170, 120], [170, 70], [260, 150], [170, 230], [170, 180], [40, 180]], ax: [[20, 150, 280, 150]] },
    drachen: { p: [[150, 30], [230, 120], [150, 270], [70, 120]], ax: [[150, 10, 150, 290]] },
    trapez: { p: [[60, 220], [240, 220], [190, 90], [110, 90]], ax: [[150, 50, 150, 260]] },
    tanne: { p: [[150, 30], [230, 160], [180, 160], [180, 260], [120, 260], [120, 160], [70, 160]], ax: [[150, 10, 150, 285]] },
    winkel: { p: [[70, 70], [130, 70], [130, 170], [230, 170], [230, 230], [70, 230]], ax: [[40, 260, 260, 40]] },
    rechteck: { p: [[50, 90], [250, 90], [250, 210], [50, 210]], ax: [[150, 50, 150, 250], [20, 150, 280, 150]] },
    quadrat: { p: [[70, 70], [230, 70], [230, 230], [70, 230]], ax: [[150, 35, 150, 265], [35, 150, 265, 150], [45, 45, 255, 255], [255, 45, 45, 255]] },
    plus: { p: [[120, 50], [180, 50], [180, 120], [250, 120], [250, 180], [180, 180], [180, 250], [120, 250], [120, 180], [50, 180], [50, 120], [120, 120]],
      ax: [[150, 25, 150, 275], [25, 150, 275, 150], [40, 40, 260, 260], [260, 40, 40, 260]] },
    raute: { p: [[150, 40], [250, 150], [150, 260], [50, 150]], ax: [[150, 15, 150, 285], [20, 150, 280, 150]] },
    parallelo: { p: [[50, 210], [190, 210], [250, 90], [110, 90]], ax: [] },
    flagge: { p: [[90, 270], [90, 40], [230, 85], [110, 130], [110, 270]], ax: [] },
    zett: { p: [[60, 60], [240, 60], [240, 110], [130, 200], [240, 200], [240, 250], [60, 250], [60, 200], [170, 110], [60, 110]], ax: [] },
    stufe: { p: [[50, 250], [50, 170], [130, 170], [130, 100], [210, 100], [210, 40], [260, 40], [260, 250]], ax: [] },
    eff: { p: [[90, 40], [230, 40], [230, 90], [140, 90], [140, 140], [210, 140], [210, 185], [140, 185], [140, 270], [90, 270]], ax: [] }
  };
  function figSvg(f, axes, cls, extra) {
    var o = pg(FIG[f].p, INK, 5, ACL);
    (axes || []).forEach(function (a) { o += ax(a[0], a[1], a[2], a[3], OKC, 5); });
    return sv(300, 300, o + (extra || ''), cls);
  }
  GEN.symm = function () {
    var set = [];
    var yes = shuffle(['haus', 'pfeil', 'drachen', 'trapez', 'tanne', 'winkel']), no = shuffle(['parallelo', 'flagge', 'zett', 'stufe', 'eff']);
    shuffle([yes[0], yes[1], no[0], no[1]]).forEach(function (f) {
      var s = FIG[f].ax.length > 0;
      var it = { head: S('Ist die Figur achsensymmetrisch?'), body: '<div class="card gsw sq" id="sw">' + figSvg(f) + '</div>', cols: 2, ans: s ? 'j' : 'n',
        choices: [{ v: 'j', h: S('ja') }, { v: 'n', h: S('nein') }],
        why: S(s ? 'Die Figur hat eine Symmetrieachse. Beide Hälften passen genau aufeinander.' : 'Es gibt keine Faltlinie, bei der beide Hälften genau aufeinander passen.') };
      it.after = function () { document.getElementById('sw').innerHTML = figSvg(f, FIG[f].ax); };
      set.push(it);
    });
    // Achse antippen: drei Linien zur Auswahl
    ['haus', 'pfeil', 'winkel'].forEach(function (f) {
      var A = FIG[f].ax[0], cand = [[150, 15, 150, 285], [15, 150, 285, 150], [30, 30, 270, 270], [270, 30, 30, 270]];
      var good = cand.filter(function (c) { return c[0] === A[0] || Math.abs((c[2] - c[0]) * (A[3] - A[1]) - (c[3] - c[1]) * (A[2] - A[0])) < 1; })[0];
      var others = shuffle(cand.filter(function (c) { return c !== good; })).slice(0, 2), lines = shuffle([good].concat(others)), ans = String(lines.indexOf(good));
      function pic(res) {
        var o = pg(FIG[f].p, INK, 5, ACL);
        lines.forEach(function (c, i) {
          var col = res ? (String(i) === ans ? OKC : (res === String(i) ? NOC : '#b5b5b5')) : GRY;
          o += '<g class="tp" data-v="' + i + '"><line x1="' + c[0] + '" y1="' + c[1] + '" x2="' + c[2] + '" y2="' + c[3] + '" stroke="transparent" stroke-width="34"/>' + ax(c[0], c[1], c[2], c[3], col, 5) + '</g>';
        });
        return sv(300, 300, o, 'tapl');
      }
      var it = { kind: 'tap', head: S('Tippe auf die Symmetrieachse.'), body: '<div class="card gsw sq" id="sw">' + pic(null) + '</div>', ans: ans,
        why: S('An dieser Achse kannst du die Figur falten. Dann passen beide Hälften genau aufeinander.') };
      it.after = function (g, got) { document.getElementById('sw').innerHTML = pic(got || 'x'); };
      set.push(it);
    });
    shuffle(['rechteck', 'quadrat', 'plus', 'raute', 'drachen', 'parallelo']).slice(0, 3).forEach(function (f) {
      var n = FIG[f].ax.length;
      var it = { head: S('Wie viele Symmetrieachsen hat die Figur?'), body: '<div class="card gsw sq" id="sw">' + figSvg(f) + '</div>', cols: 4, ans: n,
        choices: nums([0, 1, 2, 4]),
        why: S(n === 0 ? 'Die Figur hat keine Symmetrieachse.' : 'Die Figur hat ' + n + (n === 1 ? ' Symmetrieachse.' : ' Symmetrieachsen.') + (n === 4 ? ' Denke auch an die schrägen Achsen.' : '')) };
      it.after = function () { document.getElementById('sw').innerHTML = figSvg(f, FIG[f].ax); };
      set.push(it);
    });
    return set;
  };

  // ------------------------------------------------------------ Spiegeln (Karo, Kästchen zählen)
  GEN.spiegeln = function () {
    var set = [], C = 40, NX = 12, NY = 8, X0 = 20, Y0 = 20, W = X0 * 2 + NX * C, H = Y0 * 2 + NY * C;
    [0, 0, 0, 1, 1, 1].forEach(function (hor, t) {
      var a = hor ? NY / 2 : NX / 2, d = R(1, hor ? 3 : 5) * (Math.random() < .5 ? 1 : -1), q = hor ? R(1, NX - 1) : R(1, NY - 1);
      // Punkt: Abstand d von der Achse; Spiegelpunkt: -d
      var P = hor ? [q, a - d] : [a + d, q], M = hor ? [q, a + d] : [a - d, q];
      function g2s(p) { return [X0 + p[0] * C, Y0 + p[1] * C]; }
      function pic(res) {
        var o = karoJ(X0, Y0, NX, NY, C);
        o += hor ? ax(X0 - 8, Y0 + a * C, X0 + NX * C + 8, Y0 + a * C, INK, 5) : ax(X0 + a * C, Y0 - 8, X0 + a * C, Y0 + NY * C + 8, INK, 5);
        var p = g2s(P); o += cr(p[0], p[1], INK, 11, 5);
        if (res) {
          var m = g2s(M), axp = hor ? [p[0], Y0 + a * C] : [X0 + a * C, p[1]], n = Math.abs(d), sh = hor ? [16, 0] : [0, -14];
          o += ln(p[0] + sh[0], p[1] + sh[1], axp[0] + sh[0], axp[1] + sh[1], OKC, 4) + ln(axp[0] + sh[0], axp[1] + sh[1], m[0] + sh[0], m[1] + sh[1], OKC, 4);
          o += tx((p[0] + axp[0]) / 2 + sh[0] * 1.8, (p[1] + axp[1]) / 2 + sh[1] * 1.6 + (hor ? 8 : 0), String(n), 26, OKC, 800) +
            tx((axp[0] + m[0]) / 2 + sh[0] * 1.8, (axp[1] + m[1]) / 2 + sh[1] * 1.6 + (hor ? 8 : 0), String(n), 26, OKC, 800);
          o += cr(m[0], m[1], OKC, 12, 6);
          if (res !== 'ok') { var r = res.split('|'), rp = g2s([+r[0], +r[1]]); o += cr(rp[0], rp[1], NOC, 12, 6); }
        } else {
          for (var i = 0; i <= NX; i++) for (var j = 0; j <= NY; j++) {
            if ((hor && j === a) || (!hor && i === a) || (i === P[0] && j === P[1])) continue;
            o += '<g class="tp" data-v="' + i + '|' + j + '"><circle cx="' + (X0 + i * C) + '" cy="' + (Y0 + j * C) + '" r="18" fill="transparent"/></g>';
          }
        }
        return sv(W, H, o, 'tapk');
      }
      var it = { kind: 'tap', head: S('Spiegele den Punkt an der Achse. Tippe auf den Spiegelpunkt.'), body: '<div class="card gsw" id="pw">' + pic(null) + '</div>', ans: M[0] + '|' + M[1],
        why: S('Der Punkt ist ' + Math.abs(d) + ' Kästchen von der Achse entfernt. Der Spiegelpunkt liegt auf der anderen Seite, auch ' + Math.abs(d) + ' Kästchen entfernt.') };
      it.after = function (good, got) { document.getElementById('pw').innerHTML = pic(good ? 'ok' : got); };
      set.push(it);
    });
    // Welches Bild ist richtig gespiegelt?
    var SH = [[[1, 1], [3, 1], [3, 4]], [[1, 1], [3, 1], [3, 2], [2, 2], [2, 4], [1, 4]], [[2, 1], [3, 3], [1, 4]], [[1, 1], [3, 2], [1, 3]]];   // nicht in sich senkrecht symmetrisch (sonst sähe Verschieben wie Spiegeln aus)
    shuffle(SH.slice()).forEach(function (sh) {
      var c = 22, ax0 = 4;   // Feld 8 × 5 Kästchen, Achse bei x = 4; Figur links
      function mini(pts, col) {
        var o = karoJ(4, 4, 8, 5, c) + ax(4 + ax0 * c, 0, 4 + ax0 * c, 4 + 5 * c + 4, INK, 3);
        o += pg(sh.map(function (p) { return [4 + p[0] * c, 4 + p[1] * c]; }), INK, 3, '#e6e6e6');
        o += pg(pts.map(function (p) { return [4 + p[0] * c, 4 + p[1] * c]; }), col || AC, 3.5, ACL);
        return sv(8 * c + 8, 5 * c + 8, o);
      }
      var mir = sh.map(function (p) { return [2 * ax0 - p[0], p[1]]; });
      var trans = sh.map(function (p) { return [p[0] + 4, p[1]]; });
      var far = mir.map(function (p) { return [p[0] + 1, p[1]]; });
      var opts = shuffle([{ k: 'ok', p: mir }, { k: 't', p: trans }, { k: 'f', p: far }]), ans;
      var ch = opts.map(function (o, i) { if (o.k === 'ok') ans = 'b' + i; return { v: 'b' + i, h: mini(o.p) }; });
      set.push({ head: S('Welches Bild ist richtig gespiegelt?'), choices: ch, ans: ans, cols: 3, imgc: true,
        why: S('Jede Ecke muss auf der anderen Seite genauso weit von der Achse entfernt sein. Die Figur wird umgeklappt, nicht nur verschoben.') });
    });
    return set.slice(0, 10);
  };

  // ------------------------------------------------------------ Schatzsuche in Lauterbach (Plan mit Koordinaten)
  var ORT = [['schule', 'die Schule', 'an der Schule'], ['baecker', 'die Bäckerei', 'an der Bäckerei'], ['turm', 'der Ankerturm', 'am Ankerturm'],
    ['kirche', 'die Stadtkirche', 'an der Stadtkirche'], ['hohhaus', 'das Hohhaus', 'am Hohhaus'], ['eis', 'das Eiscafé', 'am Eiscafé'], ['schloss', 'das Schloss Eisenbach', 'am Schloss Eisenbach']];
  var ONAME = { schule: 'Schu|le', baecker: 'Bä|cke|rei', turm: 'An|ker|turm', kirche: 'Stadt|kir|che', hohhaus: 'Hoh|haus', eis: 'Eis|ca|fé', schloss: 'Schloss Ei|sen|bach' };
  GEN.schatz = function () {
    var NX = 10, NY = 6, C = 64, OX = 54, OY = 452, W = OX + NX * C + 64, H = OY + 48, places = [], set = [];
    // Orte zufällig verteilen (jede Runde anders), nicht zu dicht beieinander
    shuffle(ORT.slice()).forEach(function (o) {
      for (var t = 0; t < 400; t++) {
        var x = R(1, NX), y = R(1, NY - 1), okp = places.every(function (p) { return Math.abs(p.x - x) + Math.abs(p.y - y) >= 3 && !(p.x === x && Math.abs(p.y - y) < 2); });
        if (okp && x !== y) { places.push({ k: o[0], art: o[1], am: o[2], x: x, y: y }); return; }
      }
    });
    function icon(p, hl) {
      return (hl ? '<circle cx="' + (OX + p.x * C) + '" cy="' + (OY - p.y * C - 36) + '" r="50" fill="' + hl + '" opacity=".22"/>' : '') +
        '<image href="' + IMGP + 's_' + p.k + '.png" x="' + (OX + p.x * C - 38) + '" y="' + (OY - p.y * C - 86) + '" width="76" height="78" preserveAspectRatio="xMidYMax meet"/>' +
        cr(OX + p.x * C, OY - p.y * C, INK, 8, 4);
    }
    function plan(inner, tapPlaces, tapGrid, hl) {
      var o = kSys(NX, NY, C, OX, OY, '', tapGrid);
      places.forEach(function (p) {
        var h = hl && hl[p.k];
        o += tapPlaces ? '<g class="tp" data-v="' + p.k + '"><rect x="' + (OX + p.x * C - 40) + '" y="' + (OY - p.y * C - 90) + '" width="80" height="104" fill="transparent"/>' + icon(p) + '</g>' : icon(p, h);
      });
      return sv(W, H, o + (inner || ''), tapPlaces || tapGrid ? 'tapk' : '');
    }
    // Legende: Bild und Name jedes Ortes
    var LEG = '<div class="olg">' + places.map(function (p) { return '<span class="oli"><img src="' + IMGP + 's_' + p.k + '.png" alt=""><span class="olt">' + S(ONAME[p.k]) + '</span></span>'; }).join('') + '</div>';
    var ps = shuffle(places.slice());
    ps.slice(0, 3).forEach(function (p) {
      var w = [[p.y, p.x], [p.x + (p.x < NX ? 1 : -1), p.y], [p.x, p.y + (p.y < NY ? 1 : -1)]].filter(function (q) { return q[0] <= NX && q[1] <= NY && q[0] >= 0 && q[1] >= 0; });
      var hlo = {}; hlo[p.k] = OKC;
      var it = { head: S('Wo liegt ' + p.art + '?'), body: '<div class="card gsw" id="sp">' + plan() + '</div>' + LEG, cols: 3, ans: p.x + '|' + p.y,
        choices: shuffle([[p.x, p.y], w[0], one(w.slice(1))]).map(function (q) { return { v: q[0] + '|' + q[1], h: cxy(q[0], q[1]) }; }),
        why: S('Das Kreuz unter dem Bild zeigt den Ort. Erst nach rechts: ' + p.x + '. Dann nach oben: ' + p.y + '.') };
      it.after = function () { document.getElementById('sp').innerHTML = plan(kPath(OX, OY, C, p.x, p.y, OKC), false, false, hlo); };
      set.push(it);
    });
    ps.slice(3, 6).forEach(function (p) {
      var it = { kind: 'tap', head: S('Was liegt bei ' + cxy(p.x, p.y) + '? Tippe auf den Ort.'), body: '<div class="card gsw" id="sp">' + plan('', true) + '</div>' + LEG, ans: p.k,
        why: S('Erst ' + p.x + ' nach rechts, dann ' + p.y + ' nach oben. Dort ist ' + p.art + '.') };
      it.after = function (good, got) { var h = {}; h[p.k] = OKC; if (!good) h[got] = NOC; document.getElementById('sp').innerHTML = plan(kPath(OX, OY, C, p.x, p.y, OKC), false, false, h); };
      set.push(it);
    });
    // Wege: Start an einem Ort, dann Schritte nach rechts/links und oben/unten
    for (var t = 0; t < 3; t++) (function () {
      var s, e, n = 0;
      do { s = one(places); e = one(places); n++; } while ((s === e || s.x === e.x || s.y === e.y || Math.abs(s.x - e.x) > 6) && n < 500);
      var dx = e.x - s.x, dy = e.y - s.y;
      var wx = Math.abs(dx) + ' nach ' + (dx > 0 ? 'rechts' : 'links'), wy = Math.abs(dy) + ' nach ' + (dy > 0 ? 'oben' : 'unten');
      function route(col) {
        var x1 = OX + s.x * C, y1 = OY - s.y * C, x2 = OX + e.x * C, y2 = OY - e.y * C, sx = dx > 0 ? 1 : -1, sy = dy > 0 ? -1 : 1;
        return ln(x1, y1, x2 - sx * 12, y1, col, 6) + '<path d="M' + x2 + ' ' + y1 + ' l' + (-sx * 16) + ' -9 v18z" fill="' + col + '"/>' +
          ln(x2, y1, x2, y2 - sy * 14, col, 6) + '<path d="M' + x2 + ' ' + (y2 - sy * 2) + ' l-9 ' + (-sy * 16) + ' h18z" fill="' + col + '"/>';
      }
      var it = { kind: 'tap', head: S('Du startest ' + s.am + '. Gehe ' + wx + ' und ' + wy + '. Wo kommst du an? Tippe auf den Ort.'),
        body: '<div class="card gsw" id="sp">' + plan('', true) + '</div>' + LEG, ans: e.k, why: S('Erst ' + wx + ', dann ' + wy + '. Du kommst ' + e.am + ' an.') };
      it.after = function (good, got) { var h = {}; h[e.k] = OKC; if (!good) h[got] = NOC; document.getElementById('sp').innerHTML = plan(route(OKC), false, false, h); };
      set.push(it);
    })();
    var free, k2 = 0; do { free = [R(1, NX), R(1, NY)]; k2++; } while (places.some(function (p) { return Math.abs(p.x - free[0]) + Math.abs(p.y - free[1]) < 2; }) && k2 < 300);
    var it = { kind: 'tap', head: S('Der Schatz liegt bei ' + cxy(free[0], free[1]) + '. Tippe auf die Stelle.'), body: '<div class="card gsw" id="sp">' + plan('', false, true) + '</div>' + LEG,
      ans: free[0] + '|' + free[1], why: S('Erst ' + free[0] + ' nach rechts, dann ' + free[1] + ' nach oben. Dort liegt der Schatz!') };
    it.after = function (good, got) {
      var o = kPath(OX, OY, C, free[0], free[1], OKC) + '<image href="' + IMGP + 's_schatz.png" x="' + (OX + free[0] * C - 36) + '" y="' + (OY - free[1] * C - 66) + '" width="72" height="58"/>' + cr(OX + free[0] * C, OY - free[1] * C, OKC, 12, 6);
      if (!good) { var r = got.split('|'); o += cr(OX + r[0] * C, OY - r[1] * C, NOC, 12, 6); }
      document.getElementById('sp').innerHTML = plan(o);
    };
    set.push(it);
    return set;
  };

  // ------------------------------------------------------------ Zuordnen (ziehen oder antippen) und Verbinden
  function sortTask(it) {
    var pos = it.items.map(function () { return null; }), sel = null, fin = false;
    function draw() {
      // Gezogene Karten lassen ihren Platz frei (unsichtbarer Platzhalter): So ändert sich die Höhe der Seite nicht.
      var pool = it.items.map(function (x, k) {
        return pos[k] === null ? '<button class="scd' + (sel === k ? ' sel' : '') + '" type="button" data-k="' + k + '">' + x.h + '</button>'
          : '<span class="scd ph" aria-hidden="true">' + x.h + '</span>';
      }).join('');
      app.innerHTML = head(it) + '<div class="srt' + (it.scls ? ' ' + it.scls : '') + '"><div class="spool">' + pool + '</div><div class="sbins c' + it.cats.length + '">' +
        it.cats.map(function (c) {
          return '<div class="sbin" data-c="' + c.v + '"><div class="sbt">' + c.h + '</div><div class="sbc">' +
            it.items.map(function (x, k) { return pos[k] === c.v ? '<button class="scd in' + (fin ? (x.c === c.v ? ' ok' : ' no') : '') + '" type="button" data-k="' + k + '"' + (fin ? ' disabled' : '') + '>' + x.h + '</button>' : ''; }).join('') +
            '</div></div>';
        }).join('') + '</div></div><div id="fb"></div>';
      if (fin) return;
      [].slice.call(app.querySelectorAll('button.scd')).forEach(function (b) {
        var k = +b.getAttribute('data-k');
        dragOrTap(b, function () {   // antippen
          if (pos[k] !== null) { pos[k] = null; sel = k; } else sel = sel === k ? null : k;
          draw();
        }, function (el) {           // losgelassen über …
          var bin = el && el.closest ? el.closest('.sbin') : null;
          if (bin) place(k, bin.getAttribute('data-c')); else { pos[k] = null; draw(); }
        });
      });
      [].slice.call(app.querySelectorAll('.sbin')).forEach(function (bn) {
        bn.addEventListener('click', function (e) { if (sel !== null && !e.target.closest('.scd')) place(sel, bn.getAttribute('data-c')); });
      });
    }
    function place(k, c) {
      pos[k] = c; sel = null;
      if (pos.every(function (p) { return p !== null; })) {
        fin = true; var good = it.items.every(function (x, j) { return x.c === pos[j]; });
        draw(); feedback(good, it.why);
      } else draw();
    }
    it.auto = function (good) {   // nur für Tests: alles einsortieren (good = false: erste Karte falsch)
      var n = it.items.length;
      for (var j = 0; j < n - 1; j++) pos[j] = it.items[j].c;
      if (!good) pos[0] = it.cats.filter(function (c) { return c.v !== it.items[0].c; })[0].v;
      place(n - 1, it.items[n - 1].c);
    };
    draw(); top();
  }
  // Ziehen mit Finger oder Maus; ohne Bewegung zählt es als Antippen
  function dragOrTap(el, onTap, onDrop) {
    var st = null, ghost = null;
    el.addEventListener('pointerdown', function (e) {
      if (e.button) return;
      st = { x: e.clientX, y: e.clientY, id: e.pointerId, moved: false };
      el.setPointerCapture(e.pointerId);
    });
    el.addEventListener('pointermove', function (e) {
      if (!st) return;
      var dx = e.clientX - st.x, dy = e.clientY - st.y;
      if (!st.moved && Math.hypot(dx, dy) > 10) {
        st.moved = true; var r = el.getBoundingClientRect();
        ghost = el.cloneNode(true); ghost.classList.add('ghost'); ghost.style.width = r.width + 'px'; ghost.style.left = r.left + 'px'; ghost.style.top = r.top + 'px';
        st.ox = e.clientX - r.left; st.oy = e.clientY - r.top; document.body.appendChild(ghost); el.classList.add('lift');
      }
      if (st.moved) { ghost.style.left = (e.clientX - st.ox) + 'px'; ghost.style.top = (e.clientY - st.oy) + 'px'; e.preventDefault(); }
    });
    function end(e, cancel) {
      if (!st) return;
      var moved = st.moved; st = null;
      if (ghost) { ghost.remove(); ghost = null; }
      el.classList.remove('lift');
      if (!moved) { if (!cancel) onTap(); return; }
      onDrop(cancel ? null : document.elementFromPoint(e.clientX, e.clientY));
    }
    el.addEventListener('pointerup', function (e) { end(e, false); });
    el.addEventListener('pointercancel', function (e) { end(e, true); });
  }
  function matchTask(it) {
    var pairs = {}, sel = null, fin = false;   // pairs: Index links -> Index rechts
    app.innerHTML = head(it) + '<div class="mtc' + (it.mcls ? ' ' + it.mcls : '') + '" id="mtc"><svg class="mtl" id="mtl"></svg><div class="mcol ml">' +
      it.left.map(function (x, k) { return '<button class="mi" type="button" data-s="l" data-k="' + k + '"><span class="mic">' + x.h + '</span><span class="mdot"></span></button>'; }).join('') +
      '</div><div class="mcol mr">' +
      it.right.map(function (x, k) { return '<button class="mi" type="button" data-s="r" data-k="' + k + '"><span class="mdot"></span><span class="mic">' + x.h + '</span></button>'; }).join('') +
      '</div></div><div id="fb"></div>';
    var box = document.getElementById('mtc'), svg = document.getElementById('mtl');
    function el(s, k) { return box.querySelector('.mi[data-s="' + s + '"][data-k="' + k + '"]'); }
    function pt(s, k) {
      var b = box.getBoundingClientRect(), d = el(s, k).querySelector('.mdot').getBoundingClientRect();
      return [(d.left + d.width / 2 - b.left) * mass(b), (d.top + d.height / 2 - b.top) * mass(b)];
    }
    function mass(b) { return b.width ? box.offsetWidth / b.width : 1; }   // die Aufgabe kann verkleinert sein (passen())
    function lines(extra) {
      var o = '';
      svg.setAttribute('viewBox', '0 0 ' + box.offsetWidth + ' ' + box.offsetHeight); svg.setAttribute('width', box.offsetWidth); svg.setAttribute('height', box.offsetHeight);
      Object.keys(pairs).forEach(function (l) {
        var a = pt('l', l), c = pt('r', pairs[l]), col = fin ? (it.left[l].k === it.right[pairs[l]].k ? OKC : NOC) : AC;
        o += '<line x1="' + a[0] + '" y1="' + a[1] + '" x2="' + c[0] + '" y2="' + c[1] + '" stroke="' + col + '" stroke-width="5" stroke-linecap="round"/>';
      });
      svg.innerHTML = o + (extra || '');
      [].slice.call(box.querySelectorAll('.mi')).forEach(function (m) {
        var s = m.getAttribute('data-s'), k = m.getAttribute('data-k');
        var used = s === 'l' ? pairs[k] !== undefined : Object.keys(pairs).some(function (l) { return String(pairs[l]) === k; });
        m.classList.toggle('pr', used); m.classList.toggle('sel', !!sel && sel.s === s && String(sel.k) === k);
      });
    }
    function link(a, b) {   // a, b: {s, k}
      if (a.s === b.s) { sel = b; lines(); return; }
      var l = a.s === 'l' ? a.k : b.k, r = a.s === 'l' ? b.k : a.k;
      Object.keys(pairs).forEach(function (x) { if (String(pairs[x]) === String(r)) delete pairs[x]; });
      pairs[l] = +r; sel = null;
      if (Object.keys(pairs).length === it.left.length) {
        fin = true; var good = Object.keys(pairs).every(function (x) { return it.left[x].k === it.right[pairs[x]].k; });
        [].slice.call(box.querySelectorAll('.mi')).forEach(function (m) { m.disabled = true; });
        lines(); feedback(good, it.why);
      } else lines();
    }
    [].slice.call(box.querySelectorAll('.mi')).forEach(function (m) {
      var me = { s: m.getAttribute('data-s'), k: +m.getAttribute('data-k') }, st = null;
      m.addEventListener('pointerdown', function (e) { if (fin || e.button) return; st = { x: e.clientX, y: e.clientY, moved: false }; m.setPointerCapture(e.pointerId); });
      m.addEventListener('pointermove', function (e) {
        if (!st) return;
        if (Math.hypot(e.clientX - st.x, e.clientY - st.y) > 10) st.moved = true;
        if (st.moved) { var b = box.getBoundingClientRect(), a = pt(me.s, me.k); lines('<line x1="' + a[0] + '" y1="' + a[1] + '" x2="' + (e.clientX - b.left) * mass(b) + '" y2="' + (e.clientY - b.top) * mass(b) + '" stroke="' + AC + '" stroke-width="5" stroke-dasharray="10 8" stroke-linecap="round"/>'); e.preventDefault(); }
      });
      m.addEventListener('pointerup', function (e) {
        if (!st) return; var moved = st.moved; st = null;
        if (!moved) {
          if (me.s === 'l' && pairs[me.k] !== undefined) delete pairs[me.k];
          if (me.s === 'r') Object.keys(pairs).forEach(function (x) { if (pairs[x] === me.k) delete pairs[x]; });
          if (sel && sel.s !== me.s) link(sel, me); else { sel = me; lines(); }
          return;
        }
        var t = document.elementFromPoint(e.clientX, e.clientY), o = t && t.closest ? t.closest('.mi') : null;
        if (o && o.getAttribute('data-s') !== me.s) link(me, { s: o.getAttribute('data-s'), k: +o.getAttribute('data-k') }); else lines();
      });
      m.addEventListener('pointercancel', function () { st = null; lines(); });
    });
    nachPassen = function () { if (document.getElementById('mtl') === svg) lines(); };
    it.auto = function (good) {
      it.left.forEach(function (x, l) { var r = it.right.map(function (y) { return y.k; }).indexOf(x.k); pairs[l] = r; });
      if (!good) { var a = pairs[0]; pairs[0] = pairs[1]; pairs[1] = a; }
      var last = it.left.length - 1, rr = pairs[last]; delete pairs[last]; link({ s: 'l', k: last }, { s: 'r', k: rr });
    };
    lines(); top();
  }

  // ============================================================ Umfang und Flächeninhalt
  // Raster: 1 Kästchen = 1 cm (Kästchenseite = 1 cm, Kästchen = 1 cm²), Ecken auf den Kästchenkreuzen, Schreibweise wie im Heft (u, A, a, b).
  var UCZ = 50, UFL = 'rgba(90,127,168,.22)', UTR = '#d0453a', UOR = '#d08a2e';
  function uRect(x, y, w, h) { return [[x, y], [x + w, y], [x + w, y + h], [x, y + h]]; }
  function uPer(p) { var s = 0; for (var k = 0; k < p.length; k++) { var a = p[k], b = p[(k + 1) % p.length]; s += Math.abs(b[0] - a[0]) + Math.abs(b[1] - a[1]); } return s; }
  function uAre(p) { var s = 0; for (var k = 0; k < p.length; k++) { var a = p[k], b = p[(k + 1) % p.length]; s += a[0] * b[1] - b[0] * a[1]; } return Math.abs(s) / 2; }
  function uIn(p, x, y) {
    var c = false;
    for (var k = 0, j = p.length - 1; k < p.length; j = k++) {
      if ((p[k][1] > y) !== (p[j][1] > y) && x < (p[j][0] - p[k][0]) * (y - p[k][1]) / (p[j][1] - p[k][1]) + p[k][0]) c = !c;
    }
    return c;
  }
  function uBox(p) { var xs = p.map(function (q) { return q[0]; }), ys = p.map(function (q) { return q[1]; }); return [Math.min.apply(0, xs), Math.min.apply(0, ys), Math.max.apply(0, xs), Math.max.apply(0, ys)]; }
  function uMove(p, dx, dy) { return p.map(function (q) { return [q[0] + dx, q[1] + dy]; }); }
  // feste Formen (Ecken auf Kästchenkreuzen)
  var USH = [
    [[0, 0], [1, 0], [1, 2], [3, 2], [3, 3], [0, 3]],                                  // L
    [[0, 0], [3, 0], [3, 1], [2, 1], [2, 3], [1, 3], [1, 1], [0, 1]],                  // T
    [[0, 0], [1, 0], [1, 1], [2, 1], [2, 0], [3, 0], [3, 2], [0, 2]],                  // U
    [[0, 0], [1, 0], [1, 1], [2, 1], [2, 2], [3, 2], [3, 3], [0, 3]],                  // Treppe
    [[0, 0], [4, 0], [4, 1], [1, 1], [1, 2], [0, 2]],                                  // flaches L
    [[1, 0], [2, 0], [2, 1], [3, 1], [3, 2], [2, 2], [2, 3], [1, 3], [1, 2], [0, 2], [0, 1], [1, 1]]   // Plus
  ];
  function uShape(kind) {
    if (kind === 'rect') { var w, h; do { w = R(2, 6); h = R(1, 4); } while (w === h); return uRect(0, 0, w, h); }
    if (kind === 'quad') { var s = R(2, 4); return uRect(0, 0, s, s); }
    var p = one(USH);
    if (Math.random() < .5) { var bx = uBox(p)[2]; p = p.map(function (q) { return [bx - q[0], q[1]]; }).reverse(); }   // gespiegelt
    return p;
  }
  // Figur auf dem Raster (Feld = Figur + 1 Kästchen Rand); o.tr: Rand nachfahren, o.ring: Zahlen an den Kästchenseiten, o.cells: Zahlen in den Kästchen
  function uGrid(p, o) {
    o = o || {}; var b = uBox(p), nx = b[2] - b[0] + 2, ny = b[3] - b[1] + 2, q = uMove(p, 1 - b[0], 1 - b[1]), c = o.c || UCZ, m = 6;
    var P = q.map(function (v) { return [m + v[0] * c, m + v[1] * c]; });
    var s = karoJ(m, m, nx, ny, c) + pg(P, o.tr || INK, o.tr ? 7 : 4, o.fill || UFL);
    if (o.cols) {   // Streifen: abwechselnd heller und dunkler, Zahlen Streifen für Streifen (passt zu a · b: a Streifen mit je b Kästchen)
      var kk = 1, fz = Math.min(24, Math.round(c * .44));
      for (var ii = 0; ii < nx; ii++) {
        var any = false;
        for (var jj = 0; jj < ny; jj++) if (uIn(q, ii + .5, jj + .5)) {
          any = true;
          s += '<rect x="' + (m + ii * c) + '" y="' + (m + jj * c) + '" width="' + c + '" height="' + c + '" fill="' + AC + '" fill-opacity="' + ((ii % 2) ? .14 : .34) + '"/>';
          s += tx(m + (ii + .5) * c, m + (jj + .5) * c + fz * .36, String(kk++), kk > 10 ? Math.round(fz * .85) : fz, o.cols, 700);
        }
      }
      s += pg(P, INK, 4, 'none');
    }
    if (o.cells) {
      var k = 1, fs = Math.min(24, Math.round(c * .44));
      for (var j = 0; j < ny; j++) for (var i = 0; i < nx; i++) if (uIn(q, i + .5, j + .5)) s += tx(m + (i + .5) * c, m + (j + .5) * c + fs * .36, String(k++), k > 10 ? Math.round(fs * .85) : fs, o.cells, 700);
    }
    if (o.ring) {
      var n = 1;
      for (var t = 0; t < q.length; t++) {
        var a = q[t], e = q[(t + 1) % q.length], L2 = Math.abs(e[0] - a[0]) + Math.abs(e[1] - a[1]), dx = (e[0] - a[0]) / L2, dy = (e[1] - a[1]) / L2;
        for (var u = 0; u < L2; u++) {
          var mx = a[0] + dx * (u + .5), my = a[1] + dy * (u + .5), nx2 = dy, ny2 = -dx;
          if (uIn(q, mx + nx2 * .1, my + ny2 * .1)) { nx2 = -nx2; ny2 = -ny2; }
          s += tx(m + (mx + nx2 * .34) * c, m + (my + ny2 * .34) * c + 6, String(n++), Math.min(18, Math.round(c * .36)), o.ring, 800);
        }
      }
    }
    var W = nx * c + 2 * m, H = ny * c + 2 * m;
    return { svg: '<svg class="gsv" viewBox="0 0 ' + W + ' ' + H + '" style="max-width:' + Math.round(W * .95) + 'px;margin:0 auto">' + s + '</svg>', u: uPer(p), A: uAre(p),
      at: function (x, y, w, h) { return '<svg x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" viewBox="0 0 ' + W + ' ' + H + '">' + s + '</svg>'; } };
  }
  // Rechteck mit Maßen (nicht in Originalgröße): Länge unten, Breite rechts
  function uLab(a, b, unit, cls) {
    var k = Math.min(56, 380 / a, 200 / b), w = a * k, h = b * k, m = 14;
    var s = '<rect x="' + m + '" y="' + m + '" width="' + f1(w) + '" height="' + f1(h) + '" fill="' + ACL + '" stroke="' + INK + '" stroke-width="4"/>' +
      tx(m + w / 2, m + h + 38, a + NB + unit, 28) + tx(m + w + 14, m + h / 2 + 10, b + NB + unit, 28, INK, 700, 'start');
    return '<svg class="gsv ' + (cls || '') + '" viewBox="0 0 ' + f1(w + m + 110) + ' ' + f1(h + m + 56) + '" style="max-width:' + Math.round(w + m + 110) + 'px;margin:0 auto">' + s + '</svg>';
  }
  function uCard(svg, id) { return '<div class="card gsw"' + (id ? ' id="' + id + '"' : '') + '>' + svg + '</div>'; }
  function uOpts(list, unit) { return uniq(list).map(function (v) { return { v: String(v), h: fmt(v) + (unit ? NB + unit : '') }; }); }
  function uThree(ans, wrong) {
    var w = uniq(wrong.filter(function (x) { return x !== ans && x > 0; })), c = [ans].concat(w.slice(0, 2)), k = 1;
    while (c.length < 3) { var z = ans + 2 * k; if (c.indexOf(z) < 0) c.push(z); k++; }
    return c.sort(function (x, y) { return x - y; });
  }
  function rfItem(q, a, why) {
    return { head: S('Richtig oder falsch?'), body: '<div class="card story">' + S(q) + '</div>', cols: 2, ans: a,
      choices: [{ v: 'r', h: S('rich|tig') }, { v: 'f', h: S('falsch') }], why: S((a === 'r' ? 'Das stimmt. ' : 'Das stimmt nicht. ') + why) };
  }

  // ------------------------------------------------------------ Rechteck und Quadrat
  var RQN = { q: 'Qua|drat', r: 'Recht|eck', n: 'nichts da|von' };
  var RQC = [{ v: 'q', h: S(RQN.q) }, { v: 'r', h: S(RQN.r) }, { v: 'n', h: S(RQN.n) }];
  function rqPic(kind, W, H) {
    W = W || 420; H = H || 220;
    var cx = W / 2 + R(-30, 30), cy = H / 2, p, a;
    if (kind === 'r') { var w = R(150, 230), h = R(60, 110); if (Math.random() < .3) { var t = w; w = h + 40; h = Math.min(t, H - 50); } p = [[-w / 2, -h / 2], [w / 2, -h / 2], [w / 2, h / 2], [-w / 2, h / 2]]; }
    else if (kind === 'q') { var s = R(90, 150); p = [[-s / 2, -s / 2], [s / 2, -s / 2], [s / 2, s / 2], [-s / 2, s / 2]]; }
    else {
      var f = one(['para', 'trapez', 'drei', 'raute', 'fuenf']);
      if (f === 'para') p = [[-120, 55], [70, 55], [120, -55], [-70, -55]];
      else if (f === 'trapez') p = [[-120, 60], [120, 60], [70, -60], [-70, -60]];
      else if (f === 'drei') p = [[-110, 65], [110, 65], [0, -75]];
      else if (f === 'raute') p = [[0, -85], [95, 0], [0, 85], [-95, 0]];
      else p = [[-90, 70], [90, 70], [100, -20], [0, -85], [-100, -20]];
    }
    a = (kind !== 'n' && Math.random() < .35) ? deg(R(-25, 25)) : 0;
    var P = p.map(function (v) { return [cx + v[0] * Math.cos(a) - v[1] * Math.sin(a), cy + v[0] * Math.sin(a) + v[1] * Math.cos(a)]; });
    return sv(W, H, pg(P, INK, 4, ACL));
  }
  var RQW = { q: 'Vier rechte Winkel und alle vier Seiten sind gleich lang: Das ist ein Quadrat.',
    r: 'Vier rechte Winkel, gegenüberliegende Seiten sind gleich lang: Das ist ein Rechteck.',
    n: 'Die Ecken sind keine rechten Winkel. Die Figur ist kein Rechteck und kein Quadrat.' };
  GEN.ufrechteck = function () {
    var set = [];
    shuffle(['q', 'r', 'n', one(['q', 'r', 'n'])]).forEach(function (k) {
      set.push({ head: S('Was ist das?'), body: '<div class="card gsw">' + rqPic(k) + '</div>', choices: RQC, ans: k, cols: 3, why: S(RQW[k]) });
    });
    for (var r = 0; r < 2; r++) {
      var ks = shuffle(['q', 'r', 'n', one(['q', 'r', 'n'])]);
      set.push({ kind: 'sort', head: S('Ziehe jede Figur in das richtige Feld.'), cats: RQC,
        items: ks.map(function (k) { return { h: rqPic(k, 360, 200), c: k }; }),
        why: S('Prüfe zuerst die Ecken: 4 rechte Winkel? Dann die Seiten: Sind alle 4 Seiten gleich lang, ist es ein Quadrat.') });
    }
    // Tippe auf das Quadrat
    (function () {
      var kinds = shuffle(['q', 'r', 'r', 'n']), ans = String(kinds.indexOf('q'));
      function pic(res) {
        var o = '';
        kinds.forEach(function (k, i) {
          var x = 10 + (i % 2) * 300, y = 10 + Math.floor(i / 2) * 200, inner = rqPic(k, 280, 180).replace(/^<svg[^>]*>|<\/svg>$/g, '');
          var col = res ? (String(i) === ans ? OKC : (res === String(i) ? NOC : '#d0d0d0')) : '#d0d0d0';
          o += '<g class="tp" data-v="' + i + '"><rect x="' + x + '" y="' + y + '" width="280" height="180" fill="#fff" stroke="' + col + '" stroke-width="' + (res && col !== '#d0d0d0' ? 6 : 2) + '"/>' +
            '<g transform="translate(' + x + ' ' + y + ')">' + inner + '</g></g>';
        });
        return sv(600, 400, o, 'tapl');
      }
      var it = { kind: 'tap', head: S('Tippe auf das Quadrat.'), body: '<div class="card gsw" id="rq">' + pic(null) + '</div>', ans: ans,
        why: S('Das Quadrat hat vier rechte Winkel und vier gleich lange Seiten.') };
      it.after = function (g, got) { document.getElementById('rq').innerHTML = pic(got || 'x'); };
      set.push(it);
    })();
    var RF = [['Ein Rechteck hat 4 rechte Winkel.', 'r'], ['Beim Quadrat sind alle 4 Seiten gleich lang.', 'r'], ['Beim Rechteck sind immer alle Seiten gleich lang.', 'f'],
      ['Gegenüberliegende Seiten im Rechteck sind gleich lang.', 'r'], ['Ein Dreieck ist ein Rechteck.', 'f'], ['Ein Quadrat hat 5 Ecken.', 'f']];
    shuffle(RF).slice(0, 2).forEach(function (q) { set.push(rfItem(q[0], q[1], 'Rechteck: 4 rechte Winkel, gegenüberliegende Seiten gleich lang. Quadrat: alle 4 Seiten gleich lang.')); });
    set.push({ kind: 'match', mcls: 'eq wd', head: S('Verbinde, was zusammengehört.'),
      left: [{ h: S(RQN.r), k: 'r' }, { h: S(RQN.q), k: 'q' }, { h: S('Drei|eck'), k: 'd' }],
      right: shuffle([{ h: S('Gegenüberliegende Seiten sind gleich lang.'), k: 'r' }, { h: S('Alle 4 Seiten sind gleich lang.'), k: 'q' }, { h: S('Es hat 3 Ecken.'), k: 'd' }]),
      why: S('Rechteck: gegenüberliegende Seiten gleich lang. Quadrat: alle Seiten gleich lang. Dreieck: 3 Ecken.') });
    return set;
  };

  // ------------------------------------------------------------ Umfang zeigen und zählen
  GEN.ufumfang = function () {
    var set = [], kinds = shuffle(['rect', 'rect', 'quad', 'form', 'form', 'form']);
    kinds.forEach(function (k) {
      var p = uShape(k === 'form' ? 'x' : k), g = uGrid(p), u = g.u, A = g.A;
      var it = { head: S('Wie groß ist der Umfang? Zähle die Kästchenseiten am Rand.'), body: uCard(g.svg, 'ug'), choices: uOpts(uThree(u, [A, u - 2, u + 2]), 'cm'), ans: String(u), cols: 3,
        why: S('Am Rand sind ' + u + ' Kästchenseiten. Jede ist 1 cm lang. Also u = ' + u + ' cm.') };
      it.after = function () { document.getElementById('ug').innerHTML = uGrid(p, { tr: UTR, ring: UTR }).svg; };
      set.push(it);
    });
    for (var t = 0; t < 2; t++) (function () {
      var p1, p2, g1, g2;
      do { p1 = uShape(one(['rect', 'x'])); p2 = uShape(one(['rect', 'quad', 'x'])); g1 = uGrid(p1, { c: 36 }); g2 = uGrid(p2, { c: 36 }); } while (g1.u === g2.u);
      var ans = g1.u > g2.u ? '0' : '1';
      function pic(res) {
        var o = '';
        [[p1, g1], [p2, g2]].forEach(function (pg2, i) {
          var gr = uGrid(pg2[0], res ? { c: 36, tr: String(i) === ans ? OKC : '#999', ring: String(i) === ans ? OKC : '#999' } : { c: 36 });
          var col = res ? (String(i) === ans ? OKC : (res === String(i) ? NOC : '#d0d0d0')) : '#d0d0d0';
          o += '<g class="tp" data-v="' + i + '"><rect x="' + (8 + i * 300) + '" y="8" width="284" height="284" fill="#fff" stroke="' + col + '" stroke-width="' + (res && col !== '#d0d0d0' ? 6 : 2) + '"/>' +
            gr.at(16 + i * 300, 16, 268, 268) + '</g>';
        });
        return sv(600, 300, o, 'tapl');
      }
      var it = { kind: 'tap', head: S('Welche Figur hat den größeren Umfang? Zähle und tippe sie an.'), body: '<div class="card gsw" id="uv">' + pic(null) + '</div>', ans: ans,
        why: S('Links: u = ' + g1.u + ' cm. Rechts: u = ' + g2.u + ' cm.') };
      it.after = function (g, got) { document.getElementById('uv').innerHTML = pic(got || 'x'); };
      set.push(it);
    })();
    var RF = [['Linien innen gehören zum Umfang.', 'f'], ['Der Umfang ist die Länge vom Rand rund um eine Fläche.', 'r'], ['Eine Kästchenseite ist 1 cm lang.', 'r'],
      ['Für den Umfang zählst du die Kästchen innen.', 'f'], ['u ist die Abkürzung für Umfang.', 'r']];
    shuffle(RF).slice(0, 2).forEach(function (q) { set.push(rfItem(q[0], q[1], 'Der Umfang ist der Rand rundherum. Du zählst die Kästchenseiten am Rand.')); });
    return set;
  };

  // ------------------------------------------------------------ Umfang berechnen
  function uPairs(n, sq) {
    var out = [], seen = {};
    while (out.length < n) {
      var a = R(3, 10), b = sq ? a : R(1, a - 1);
      if (seen[a + 'x' + b]) continue; seen[a + 'x' + b] = 1; out.push([a, b]);
    }
    return out;
  }
  GEN.ufurechnen = function () {
    var set = [], pr = shuffle(uPairs(4, false).concat(uPairs(2, true)));
    pr.forEach(function (ab) {
      var a = ab[0], b = ab[1], u = 2 * (a + b), q = a === b;
      set.push({ head: S(q ? 'Das Quadrat hat 4 gleich lange Seiten. Wie groß ist der Umfang?' : 'Wie groß ist der Umfang?'), body: uCard(uLab(a, b, 'cm')),
        choices: uOpts(uThree(u, [a + b, a * b, u + 2]), 'cm'), ans: String(u), cols: 3,
        why: S('u = ' + a + ' cm + ' + b + ' cm + ' + a + ' cm + ' + b + ' cm = ' + u + ' cm') });
    });
    uPairs(2, false).forEach(function (ab) {
      var a = ab[0], b = ab[1], c1 = a + ' cm + ' + b + ' cm + ' + a + ' cm + ' + b + ' cm', c2 = a + ' cm + ' + b + ' cm', c3 = a + ' cm · ' + b + ' cm';
      set.push({ head: S('Welche Rechnung passt zum Umfang?'), body: uCard(uLab(a, b, 'cm')), cols: 1, ans: 'a',
        choices: shuffle([{ v: 'a', h: 'u = ' + c1 }, { v: 'b', h: 'u = ' + c2 }, { v: 'c', h: 'u = ' + c3 }]),
        why: S('Für den Umfang addierst du alle vier Seiten: Länge, Breite, Länge, Breite.') });
    });
    var SA = [['Ein Beet ist ', ' m lang und ', ' m breit. Rund um das Beet kommt ein Zaun. Wie lang ist der Zaun?'],
      ['Ein Spielfeld ist ', ' m lang und ', ' m breit. Rund um das Spielfeld wird eine Linie gemalt. Wie lang ist die Linie?']];
    SA.forEach(function (s) {
      var a = R(5, 12), b = R(2, a - 1), u = 2 * (a + b);
      set.push({ head: S('Lies genau. Rechne.'), body: '<div class="card story">' + S(s[0] + a + s[1] + b + s[2]) + '</div>', cols: 3, ans: String(u),
        choices: uOpts(uThree(u, [a + b, a * b, u - 2]), 'm'), why: S('Rund um: Das ist der Umfang. u = ' + a + ' m + ' + b + ' m + ' + a + ' m + ' + b + ' m = ' + u + ' m') });
    });
    return set;
  };

  // ------------------------------------------------------------ Flächen vergleichen und Kästchen zählen
  GEN.ufflaeche = function () {
    var set = [];
    shuffle(['rect', 'rect', 'quad', 'x', 'x']).forEach(function (k) {
      var p = uShape(k), g = uGrid(p), A = g.A, u = g.u;
      var it = { head: S('Wie groß ist der Flächeninhalt? Zähle die Kästchen.'), body: uCard(g.svg, 'ag'), choices: uOpts(uThree(A, [u, A + 1, A - 1]), 'cm²'), ans: String(A), cols: 3,
        why: S('In der Figur sind ' + A + ' Kästchen. Jedes Kästchen ist 1 cm². Also A = ' + A + ' cm².') };
      it.after = function () { document.getElementById('ag').innerHTML = uGrid(p, { cells: OKC }).svg; };
      set.push(it);
    });
    for (var t = 0; t < 5; t++) (function (t) {
      var n = t < 3 ? 2 : 3, ps, gs;
      do {
        ps = []; gs = [];
        for (var j = 0; j < n; j++) {
          var p = j === 0 ? uRect(0, 0, R(4, 6), 1) : uShape(one(['rect', 'quad', 'x']));
          ps.push(p); gs.push(uGrid(p, { c: n === 2 ? 36 : 26 }));
        }
        var As = gs.map(function (g) { return g.A; }), mx = Math.max.apply(0, As);
      } while (As.filter(function (a) { return a === mx; }).length > 1 || As[0] === mx);
      var order = shuffle(ps.map(function (_, j) { return j; })), ans = String(order.indexOf(As.indexOf(mx))), bw = n === 2 ? 300 : 200;
      function pic(res) {
        var o = '';
        order.forEach(function (j, i) {
          var good = String(i) === ans, gr = uGrid(ps[j], res ? { c: n === 2 ? 36 : 26, cells: good ? OKC : '#999' } : { c: n === 2 ? 36 : 26 });
          var col = res ? (good ? OKC : (res === String(i) ? NOC : '#d0d0d0')) : '#d0d0d0';
          o += '<g class="tp" data-v="' + i + '"><rect x="' + (8 + i * bw) + '" y="8" width="' + (bw - 16) + '" height="' + (bw - 16) + '" fill="#fff" stroke="' + col + '" stroke-width="' + (res && col !== '#d0d0d0' ? 6 : 2) + '"/>' +
            gr.at(16 + i * bw, 16, bw - 32, bw - 32) + '</g>';
        });
        return sv(n * bw, bw, o, 'tapl');
      }
      var it = { kind: 'tap', head: S(n === 2 ? 'Welche Fläche ist größer? Zähle die Kästchen und tippe an.' : 'Welche Fläche ist am größten? Zähle die Kästchen und tippe an.'),
        body: '<div class="card gsw" id="av">' + pic(null) + '</div>', ans: ans,
        why: S('Die größte Fläche hat ' + mx + ' Kästchen. Die lange Fläche ist nicht immer die größte.') };
      it.after = function (g, got) { document.getElementById('av').innerHTML = pic(got || 'x'); };
      set.push(it);
    })(t);
    return set;
  };

  // ------------------------------------------------------------ cm² und m²
  var UK = [['eine Postkarte', 'cm²'], ['ein Fußballfeld', 'm²'], ['ein Radiergummi', 'cm²'], ['der Schulhof', 'm²'], ['eine Heftseite', 'cm²'], ['ein Zimmer', 'm²'],
    ['eine Briefmarke', 'cm²'], ['ein Garten', 'm²'], ['ein Handy', 'cm²'], ['der Sportplatz', 'm²'], ['ein Foto', 'cm²'], ['der Boden in der Turnhalle', 'm²']];
  GEN.ufeinheiten = function () {
    var set = [], CT = [{ v: 'cm²', h: 'cm²' }, { v: 'm²', h: 'm²' }];
    var pa = shuffle(UK.filter(function (x) { return x[1] === 'cm²'; })), pb = shuffle(UK.filter(function (x) { return x[1] === 'm²'; }));
    for (var r = 0; r < 3; r++) {
      var its = shuffle(pa.slice(r * 2, r * 2 + 2).concat(pb.slice(r * 2, r * 2 + 2)));
      set.push({ kind: 'sort', scls: 'txt', head: S('Misst du die Fläche in cm² oder in m²? Ziehe jede Karte in das richtige Feld.'), cats: CT,
        items: its.map(function (x) { return { h: '<span>' + S(x[0]) + '</span>', c: x[1] }; }), why: S('Kleine Flächen misst du in cm², große Flächen in m².') });
    }
    var EU = [['Länge von einem Bleistift: 17', 'cm'], ['Fläche von einer Tischplatte: 1', 'm²'], ['Länge vom Klassenraum: 9', 'm'], ['Fläche von einem Notizzettel: 49', 'cm²'],
      ['Breite von einem Heft: 21', 'cm'], ['Fläche von der Turnhalle: 400', 'm²'], ['Fläche von einer Spielkarte: 50', 'cm²'], ['Länge vom Schulbus: 12', 'm']];
    shuffle(EU).slice(0, 5).forEach(function (e) {
      set.push({ head: S('Welche Einheit passt?'), body: '<div class="card story">' + S(e[0]) + ' …</div>', cols: 4, ans: e[1],
        choices: ['cm', 'm', 'cm²', 'm²'].map(function (u) { return { v: u, h: u }; }),
        why: S(/^Fläche/.test(e[0]) ? 'Es geht um eine Fläche. Dann steht die kleine 2 an der Einheit: ' + e[1] + '.' : 'Es geht um eine Länge. Dann nimmst du cm oder m: ' + e[1] + '.') });
    });
    set.push({ kind: 'match', mcls: 'eq', head: S('Verbinde das Wort mit der Abkürzung.'),
      left: [{ h: S('Qua|drat|zen|ti|me|ter'), k: 'a' }, { h: S('Qua|drat|me|ter'), k: 'b' }, { h: S('Zen|ti|me|ter'), k: 'c' }, { h: S('Me|ter'), k: 'd' }],
      right: shuffle([{ h: 'cm²', k: 'a' }, { h: 'm²', k: 'b' }, { h: 'cm', k: 'c' }, { h: 'm', k: 'd' }]),
      why: S('Quadrat im Wort heißt: Es geht um eine Fläche. Dann steht die kleine 2 an der Einheit.') });
    set.push(rfItem('1 cm² ist ungefähr so groß wie ein Fingernagel.', 'r', 'Ein Quadrat mit 1 cm langen Seiten ist ungefähr so groß wie ein Fingernagel.'));
    return set;
  };

  // ------------------------------------------------------------ Flächeninhalt berechnen
  GEN.ufarechnen = function () {
    var set = [];
    for (var t = 0; t < 3; t++) (function () {
      var a = R(3, 6), b = R(2, 4), p = uRect(0, 0, a, b), g = uGrid(p, { c: 44 }), A = a * b;
      var it = { head: S('Rechne Länge mal Breite. Wie groß ist der Flächeninhalt?'), body: uCard(g.svg, 'ar'), choices: uOpts(uThree(A, [a + b, 2 * (a + b), A + a]), 'cm²'), ans: String(A), cols: 3,
        why: S(a + ' Streifen mit je ' + b + ' Kästchen: ' + a + ' · ' + b + ' = ' + A + '. Also A = ' + A + ' cm².') };
      it.after = function () { document.getElementById('ar').innerHTML = uGrid(p, { c: 44, cols: OKC }).svg; };
      set.push(it);
    })();
    shuffle(uPairs(3, false).concat(uPairs(1, true))).forEach(function (ab) {
      var a = ab[0], b = ab[1], A = a * b, q = a === b;
      set.push({ head: S(q ? 'Das Quadrat hat 4 gleich lange Seiten. Wie groß ist der Flächeninhalt?' : 'Wie groß ist der Flächeninhalt?'), body: uCard(uLab(a, b, 'cm')),
        choices: uOpts(uThree(A, [2 * (a + b), a + b, A + b]), 'cm²'), ans: String(A), cols: 3, why: S('A = ' + a + ' cm · ' + b + ' cm = ' + A + ' cm²') });
    });
    uPairs(2, false).forEach(function (ab) {
      var a = ab[0], b = ab[1];
      set.push({ head: S('Welche Rechnung passt zum Flächeninhalt?'), body: uCard(uLab(a, b, 'cm')), cols: 1, ans: 'a',
        choices: shuffle([{ v: 'a', h: 'A = ' + a + ' cm · ' + b + ' cm' }, { v: 'b', h: 'A = ' + a + ' cm + ' + b + ' cm' }, { v: 'c', h: 'A = ' + a + ' cm + ' + b + ' cm + ' + a + ' cm + ' + b + ' cm' }]),
        why: S('Flächeninhalt: Länge mal Breite. A = a · b') });
    });
    (function () {
      var a = R(4, 8), b = R(2, 5), A = a * b;
      set.push({ head: S('Lies genau. Rechne.'), body: '<div class="card story">' + S('Ein Teppich ist ' + a + ' m lang und ' + b + ' m breit. Wie groß ist der Teppich?') + '</div>', cols: 3,
        ans: String(A), choices: uOpts(uThree(A, [2 * (a + b), a + b, A + 2]), 'm²'), why: S('Es geht um die ganze Fläche. A = ' + a + ' m · ' + b + ' m = ' + A + ' m²') });
    })();
    return set;
  };

  // ------------------------------------------------------------ Umfang oder Flächeninhalt?
  var UQ = [['ein Zaun rund um den Garten', 'u'], ['Rasen für den Garten', 'A'], ['eine Linie rund um das Spielfeld', 'u'], ['ein Teppich für das Zimmer', 'A'],
    ['ein Rahmen rund um das Bild', 'u'], ['Matten unter dem Klettergerüst', 'A'], ['eine Lichterkette rund um das Fenster', 'u'], ['Farbe für die ganze Wand', 'A'],
    ['Klebeband rund um das Plakat', 'u'], ['Fliesen für den Boden', 'A'], ['einmal rund um den Schulhof laufen', 'u'], ['Stoff für eine Tischdecke', 'A']];
  GEN.ufunterschied = function () {
    var set = [], CT = [{ v: 'u', h: S('Um|fang') }, { v: 'A', h: S('Flä|chen|in|halt') }];
    var pa = shuffle(UQ.filter(function (x) { return x[1] === 'u'; })), pb = shuffle(UQ.filter(function (x) { return x[1] === 'A'; }));
    for (var r = 0; r < 3; r++) {
      var its = shuffle(pa.slice(r * 2, r * 2 + 2).concat(pb.slice(r * 2, r * 2 + 2)));
      set.push({ kind: 'sort', scls: 'txt', head: S('Geht es um den Umfang oder um den Flächeninhalt? Ziehe jede Karte in das richtige Feld.'), cats: CT,
        items: its.map(function (x) { return { h: '<span>' + S(x[0]) + '</span>', c: x[1] }; }), why: S('Rund um, Rand, Linie, Zaun: Umfang. Die ganze Fläche: Flächeninhalt.') });
    }
    shuffle(['u', 'A', 'u', 'A']).forEach(function (w) {
      var p = uShape(one(['rect', 'x'])), g = uGrid(p), u = g.u, A = g.A, ans = w === 'u' ? u + ' cm' : A + ' cm²';
      var ch = shuffle([ans].concat(uniq([u + ' cm', A + ' cm²', A + ' cm', u + ' cm²', (u + 2) + ' cm', (A + 2) + ' cm²']).filter(function (x) { return x !== ans; }).slice(0, 2)))
        .map(function (x) { return { v: x, h: x.replace(' ', NB) }; });
      var it = { head: S(w === 'u' ? 'Wie groß ist der Umfang?' : 'Wie groß ist der Flächeninhalt?'), body: uCard(g.svg, 'ua'), choices: ch, ans: ans, cols: 3,
        why: S(w === 'u' ? 'Umfang: Kästchenseiten am Rand zählen. u = ' + u + ' cm' : 'Flächeninhalt: Kästchen innen zählen. A = ' + A + ' cm²') };
      it.after = function () { document.getElementById('ua').innerHTML = uGrid(p, w === 'u' ? { tr: UTR, ring: UTR } : { cells: OKC }).svg; };
      set.push(it);
    });
    uPairs(3, false).forEach(function (ab, k) {
      var a = ab[0], b = ab[1], u = 2 * (a + b), A = a * b, w = k % 2 ? 'A' : 'u', ans = w === 'u' ? u + ' cm' : A + ' cm²';
      var ch = shuffle([ans].concat(uniq([u + ' cm', A + ' cm²', (a + b) + (w === 'u' ? ' cm' : ' cm²'), A + ' cm', u + ' cm²']).filter(function (x) { return x !== ans; }).slice(0, 2)))
        .map(function (x) { return { v: x, h: x.replace(' ', NB) }; });
      set.push({ head: S(w === 'u' ? 'Berechne den Umfang.' : 'Berechne den Flächeninhalt.'), body: uCard(uLab(a, b, 'cm')), choices: ch, ans: ans, cols: 3,
        why: S(w === 'u' ? 'u = ' + a + ' cm + ' + b + ' cm + ' + a + ' cm + ' + b + ' cm = ' + u + ' cm' : 'A = ' + a + ' cm · ' + b + ' cm = ' + A + ' cm²') });
    });
    return set;
  };

  // ------------------------------------------------------------ Sachaufgaben: Der Schulhof wird neu gestaltet
  var UST = [
    ['u', 'Das Hochbeet ist {a} m lang und {b} m breit. Rund um das Hochbeet kommt ein Zaun. Wie viele Meter Zaun braucht man?', 'Man braucht {r} m Zaun.'],
    ['u', 'Das Basketballfeld ist {a} m lang und {b} m breit. Rund um das Feld wird eine Linie gemalt. Wie lang ist die Linie?', 'Die Linie ist {r} m lang.'],
    ['q', 'Auf dem Schulhof gibt es ein Schachfeld. Es ist ein Quadrat. Jede Seite ist {a} m lang. Rund um das Schachfeld kommen Randsteine. Wie viele Meter Randsteine braucht man?', 'Man braucht {r} m Randsteine.'],
    ['u', 'Der Schulgarten ist {a} m lang und {b} m breit. Ben läuft einmal rund um den Garten. Wie weit läuft Ben?', 'Ben läuft {r} m.'],
    ['A', 'Unter dem Klettergerüst sollen Matten liegen. Die Fläche ist {a} m lang und {b} m breit. Eine Matte ist 1 m². Wie viele Matten braucht man?', 'Man braucht {r} Matten.'],
    ['A', 'Der Fahrradplatz ist {a} m lang und {b} m breit. Er bekommt ein neues Pflaster. Wie viele Quadratmeter Pflaster braucht man?', 'Man braucht {r} m² Pflaster.'],
    ['A', 'Die Wiese hinter der Schule ist {a} m lang und {b} m breit. Sie bekommt neuen Rasen. Wie viel Rasen braucht man?', 'Man braucht {r} m² Rasen.'],
    ['A', 'Die Leseecke ist {a} m lang und {b} m breit. Sie bekommt einen Teppich. Wie groß ist der Teppich?', 'Der Teppich ist {r} m² groß.']];
  GEN.ufsach = function () {
    var set = [];
    shuffle(UST.slice()).slice(0, 8).concat(shuffle(UST.slice()).slice(0, 2)).forEach(function (s, k) {
      var a = s[0] === 'A' ? R(3, 9) : (s[0] === 'q' ? R(3, 6) : R(4, 12)), b = s[0] === 'q' ? a : (s[0] === 'A' ? R(2, Math.min(a - 1, 6)) : R(2, a - 1));
      var u = 2 * (a + b), A = a * b, isA = s[0] === 'A', res = isA ? A : u;
      var txt = s[1].replace('{a}', a).replace('{b}', b);
      var unit = isA ? (/Matten/.test(s[2]) ? '' : 'm²') : 'm';
      var cU = s[0] === 'q' ? a + ' m + ' + a + ' m + ' + a + ' m + ' + a + ' m' : a + ' m + ' + b + ' m + ' + a + ' m + ' + b + ' m';
      var cA = s[0] === 'q' ? a + ' m · ' + a + ' m' : a + ' m · ' + b + ' m';
      if (k % 2 === 0) {
        set.push({ head: S('Lies genau. Welche Rechnung passt?'), body: '<div class="card story">' + S(txt) + '</div>', cols: 1, ans: 'a',
          choices: shuffle([{ v: 'a', h: isA ? cA : cU }, { v: 'b', h: isA ? cU : cA }, { v: 'c', h: a + ' m + ' + b + ' m' }]),
          why: S(isA ? 'Es geht um die ganze Fläche. Das ist der Flächeninhalt: Länge mal Breite.' : 'Es geht um den Rand rundherum. Das ist der Umfang: alle vier Seiten addieren.') });
      } else {
        var wr = isA ? [u, a + b, A + a] : [A, a + b, u + 2];
        set.push({ head: S('Lies genau. Rechne. Was ist die Antwort?'), body: '<div class="card story">' + S(txt) + '</div>', cols: 3, ans: String(res),
          choices: uOpts(uThree(res, wr), unit),
          why: S((isA ? 'Flächeninhalt: ' + cA + ' = ' + A + (unit ? ' m². ' : '. ') : 'Umfang: ' + cU + ' = ' + u + ' m. ') + s[2].replace('{r}', res)) });
      }
    });
    return set;
  };

  // ============================================================ Größen
  // Schreibweise wie im Heft: 3 € 50 ct (Kommaschreibweise 3,50 € nur lesen), mm, cm, m, km; g, kg, t; s, min, h, Tage.
  var GCU = '#c98a5a', GAU = '#dcb95e', GAG = '#c9c9c9', GRC = '#d0453a', GOR = '#d08a2e';
  var GCOIN = { 1: [16.25, 'cu'], 2: [18.75, 'cu'], 5: [21.25, 'cu'], 10: [19.75, 'au'], 20: [22.25, 'au'], 50: [24.25, 'au'], 100: [23.25, 'e1'], 200: [25.75, 'e2'] };
  var GNOTE = { 500: '#c9ccd0', 1000: '#e9b0a8', 2000: '#98bdfa', 5000: '#f2c08a' };
  function gEuro(ct) { var e = Math.floor(ct / 100), c = ct % 100; return e && c ? e + NB + '€ ' + c + NB + 'ct' : (e ? e + NB + '€' : c + NB + 'ct'); }
  function gKomma(ct) { var c = ct % 100; return Math.floor(ct / 100) + ',' + (c < 10 ? '0' : '') + c + NB + '€'; }
  function gCoin(v, cx, cy, k) {   // echtes Bild der Münze, Durchmesser im richtigen Verhältnis
    var r = GCOIN[v][0] * k / 2;
    return '<image href="' + IMGP + 'eur_c' + v + '.png" x="' + f1(cx - r) + '" y="' + f1(cy - r) + '" width="' + f1(2 * r) + '" height="' + f1(2 * r) + '"/>';
  }
  var GNWH = { 500: [120, 62], 1000: [127, 67], 2000: [133, 72], 5000: [140, 77] };
  function gNote(v, x, y) {   // echtes Bild des Scheins (Breite 118 · Größe wie beim 5-€-Schein, Seitenverhältnis echt)
    var w = 118 * GNWH[v][0] / 120, h = w * GNWH[v][1] / GNWH[v][0];
    return '<image href="' + IMGP + 'eur_n' + v + '.jpg" x="' + f1(x) + '" y="' + f1(y + 32 - h / 2) + '" width="' + f1(w) + '" height="' + f1(h) + '" preserveAspectRatio="none"/>';
  }
  function gMoney(vals) {   // Scheine und Münzen in einer Reihe (umbrechen nach Breite)
    var o = '', x = 10, y = 10, rowH = 70, k = 2.4, W = 720, mx = 0;
    vals.forEach(function (v) {
      var w = v >= 500 ? 118 * GNWH[v][0] / 120 : GCOIN[v][0] * k;
      if (x + w > W) { x = 10; y += rowH + 10; }
      o += v >= 500 ? gNote(v, x, y + 3) : gCoin(v, x + w / 2, y + 35, k);
      x += w + 12; mx = Math.max(mx, x);
    });
    return '<svg class="gsv" viewBox="0 0 ' + f1(mx) + ' ' + (y + rowH + 10) + '" style="max-width:' + Math.round(mx * 1.35) + 'px;margin:0 auto">' + o + '</svg>';
  }
  function gStr(ans, wr, unit) {   // drei verschiedene Zahlen als Antworten (mit Einheit)
    return three(ans, wr).map(function (v) { return { v: String(v), h: fmt(v) + (unit ? NB + unit : '') }; });
  }
  function gTxt(list) { return shuffle(uniq(list).slice(0, 3)).map(function (t) { return { v: t, h: S(t) }; }); }
  function story(t) { return '<div class="card story">' + S(t) + '</div>'; }
  function big(t, cls) { return '<div class="card cmpq' + (cls ? ' ' + cls : '') + '"><span>' + t + '</span></div>'; }

  // ------------------------------------------------------------ Geld
  GEN.grgeld = function () {
    var set = [], used = {};
    var SETS = [[1000, 200, 50, 20, 5], [500, 100, 100, 50, 10, 2], [2000, 500, 200, 20, 20, 1], [1000, 500, 100, 50, 50, 5, 2], [500, 200, 200, 10, 10, 10], [2000, 1000, 100, 20, 5, 5]];
    shuffle(SETS).slice(0, 3).forEach(function (vals) {
      var s = sum(vals), e = Math.floor(s / 100), c = s % 100;
      set.push({ head: S('Wie viel Geld ist das?'), body: '<div class="card gsw">' + gMoney(vals) + '</div>', cols: 3, ans: gEuro(s),
        choices: shuffle(uniq([gEuro(s), gEuro(s + 100), gEuro(s - 10), gEuro(e * 100 + (c + 5) % 100)]).slice(0, 3)).map(function (t) { return { v: t, h: t }; }),
        why: S('Zähle zuerst die Scheine und die Euro-Münzen: ' + e + ' €. Dann die Cent-Münzen: ' + c + ' ct. Zusammen: ' + gEuro(s) + '.') });
    });
    for (var k = 0; k < 2; k++) {
      var e = R(2, 9), c = one([5, 8, 15, 30, 45, 60, 75, 90]), ct = e * 100 + c;
      set.push({ head: S('Wandle um.'), body: big(gEuro(ct) + ' = ? ct'), cols: 3, ans: String(ct),
        choices: gStr(ct, [e * 10 + c, e * 1000 + c, c < 10 ? e * 10 + c : e * 100 + c + 10], 'ct'),
        why: S(e + ' € sind ' + e * 100 + ' ct. Dazu kommen ' + c + ' ct. Das sind ' + ct + ' ct.') });
    }
    var ct2 = R(3, 9) * 100 + one([6, 35, 47, 62, 85]);
    set.push({ head: S('Wandle um. Wie viel € und ct sind das?'), body: big(ct2 + ' ct'), cols: 3, ans: gEuro(ct2),
      choices: shuffle(uniq([gEuro(ct2), Math.floor(ct2 / 10) + NB + '€ ' + ct2 % 10 + NB + 'ct', gEuro((ct2 % 100) * 100 + Math.floor(ct2 / 100))])).map(function (t) { return { v: t, h: t }; }),
      why: S('100 ct sind 1 €. ' + ct2 + ' ct sind ' + gEuro(ct2) + '.') });
    var p = R(1, 8) * 100 + one([5, 49, 95, 65, 25]);
    set.push({ head: S('Auf dem Preisschild steht:'), body: big(gKomma(p)), cols: 3, ans: gEuro(p),
      choices: shuffle(uniq([gEuro(p), Math.floor(p / 100) * 10 + Math.floor((p % 100) / 10) + NB + '€ ' + p % 10 + NB + 'ct', p + NB + '€'])).map(function (t) { return { v: t, h: t }; }),
      why: S('Vor dem Komma stehen die Euro, nach dem Komma die Cent: ' + gKomma(p) + ' heißt ' + gEuro(p) + '.') });
    var M = shuffle([[120, 'a'], [305, 'b'], [850, 'c'], [200, 'd'], [99, 'e'], [410, 'f']]).slice(0, 4);
    set.push({ kind: 'match', mcls: 'eq', head: S('Was ist gleich viel? Verbinde.'),
      left: M.map(function (m, j) { return { h: j % 2 ? gKomma(m[0]) : gEuro(m[0]), k: m[1] }; }),
      right: shuffle(M.map(function (m) { return { h: m[0] + NB + 'ct', k: m[1] }; })),
      why: S('1 € = 100 ct. Schreibe alles in ct, dann siehst du, was gleich viel ist.') });
    var pr = R(1, 4) * 100 + one([20, 40, 50, 70, 80]), back = 500 - pr;
    set.push({ head: S('Lies genau. Rechne.'), body: story('Du kaufst ein Heft und Stifte für ' + gEuro(pr) + '. Du bezahlst mit einem 5-€-Schein. Wie viel Geld bekommst du zurück?'),
      cols: 3, ans: String(back), choices: three(back, [back + 100, 1000 - pr, back - 10]).map(function (v) { return { v: String(v), h: gEuro(v) }; }),
      why: S('5 € sind 500 ct. 500 ct – ' + pr + ' ct = ' + back + ' ct. Das sind ' + gEuro(back) + '.') });
    var a = R(1, 3) * 100 + one([30, 50, 80]), b = R(1, 2) * 100 + one([40, 60, 90]), z = a + b;
    set.push({ head: S('Lies genau. Rechne.'), body: story('Ein Kakao kostet ' + gEuro(a) + '. Ein Brötchen mit Käse kostet ' + gEuro(b) + '. Wie viel kostet beides zusammen?'),
      cols: 3, ans: String(z), choices: three(z, [z - 100, z + 10, Math.abs(a - b)]).map(function (v) { return { v: String(v), h: gEuro(v) }; }),
      why: S('Rechne in ct: ' + a + ' ct + ' + b + ' ct = ' + z + ' ct. Das sind ' + gEuro(z) + '.') });
    return set;
  };

  // ------------------------------------------------------------ Längen schätzen und messen
  GEN.grlaengen = function () {
    var set = [], U = 60, xa = 70;
    var lens = shuffle([23, 37, 45, 52, 68, 74, 81, 96]).slice(0, 2).concat(shuffle([3, 4, 6, 7, 8, 9]).slice(0, 2).map(function (n) { return n * 10; }));
    lens = [lens[2], lens[0], lens[3], lens[1]];
    lens.forEach(function (mm, j) {
      var inMM = mm % 10 !== 0, y = 60, xb = xa + mm * U / 10, start = R(8, 30) * U / 10;
      var nm = [['A', 'B'], ['C', 'D'], ['E', 'F'], ['G', 'H']][j];
      var seg = ln(xa, y, xb, y) + cr(xa, y, INK, 9, 4) + cr(xb, y, INK, 9, 4) + tx(xa, y - 22, nm[0], 26) + tx(xb, y - 22, nm[1], 26);
      function pic(off, hi) {
        return sv(760, 160, seg + '<g id="rul" class="rul" transform="translate(' + (xa + off) + ' ' + (y + 12) + ')">' + rulerSvg(11, U, hi) + '</g>', 'drag', 'rsv');
      }
      var it = inMM ? { head: S('Ziehe das Lineal an die Strecke. Wie lang ist sie in mm?'), cols: 3, ans: String(mm),
          choices: gStr(mm, [mm + 10, mm - 1, (mm % 10) * 10 + Math.floor(mm / 10)], 'mm'),
          why: S('Die Strecke endet nach der ' + Math.floor(mm / 10) + ', ' + mm % 10 + ' kleine Striche weiter. ' + Math.floor(mm / 10) * 10 + ' mm + ' + mm % 10 + ' mm = ' + mm + ' mm.') }
        : { head: S('Ziehe das Lineal an die Strecke. Wie lang ist sie in cm?'), cols: 3, ans: String(mm / 10),
          choices: gStr(mm / 10, [mm / 10 + 1, mm / 10 - 1, mm / 10 + 2], 'cm'),
          why: S('Lege die 0 genau an den Punkt ' + nm[0] + '. Am Punkt ' + nm[1] + ' steht die ' + mm / 10 + '. Die Strecke ist ' + mm / 10 + ' cm lang.') };
      it.body = '<div class="card gsw">' + pic(start) + '</div>';
      it.init = function () { dragRuler(document.getElementById('rsv'), U, xa); };
      it.after = function () {
        var g = document.getElementById('rul'); if (!g) return;
        g.style.transition = 'transform .6s ease'; g.setAttribute('transform', 'translate(' + xa + ' ' + (y + 12) + ')');
        g.innerHTML = rulerSvg(11, U, inMM ? null : mm / 10);
      };
      set.push(it);
    });
    var EU = [['Länge von einem Bleistift: 16', 'cm'], ['Dicke von einem Heft: 3', 'mm'], ['Höhe von einem Baum: 12', 'm'], ['Weg von Lauterbach nach Gießen: 70', 'km'],
      ['Länge von einem Marienkäfer: 6', 'mm'], ['Breite von einem Fenster: 1', 'm'], ['Länge von einer Wanderung: 8', 'km'], ['Länge von einem Smartphone: 15', 'cm'],
      ['Länge von einem Fußballfeld: 100', 'm'], ['Dicke von einem Fingernagel: 1', 'mm']];
    shuffle(EU).slice(0, 4).forEach(function (e) {
      set.push({ head: S('Welche Einheit passt?'), body: '<div class="card story">' + S(e[0]) + ' …</div>', cols: 4, ans: e[1],
        choices: ['mm', 'cm', 'm', 'km'].map(function (u) { return { v: u, h: u }; }),
        why: S('Ganz kleine Dinge misst du in mm, kleine in cm, große in m und weite Wege in km. Hier passt ' + e[1] + '.') });
    });
    var SM = shuffle([['Höhe vom Schulhaus', 'm'], ['Länge vom Schulflur', 'm'], ['Weg nach Fulda', 'km'], ['Strecke vom Stadtlauf', 'km'], ['Länge von einem Bus', 'm'], ['Weg zur Nordsee', 'km']]).slice(0, 4);
    set.push({ kind: 'sort', scls: 'txt', head: S('Misst du in m oder in km? Ziehe jede Karte in das richtige Feld.'), cats: [{ v: 'm', h: 'm' }, { v: 'km', h: 'km' }],
      items: SM.map(function (x) { return { h: '<span>' + S(x[0]) + '</span>', c: x[1] }; }), why: S('Weite Wege misst du in km. Für Häuser, Flure und Busse nimmst du m.') });
    set.push(one([rfItem('Eine Tür ist ungefähr 2 m hoch.', 'r', 'Eine Tür ist ein bisschen höher als ein Erwachsener, ungefähr 2 m.'),
      rfItem('Ein Radiergummi ist ungefähr 4 m lang.', 'f', 'Ein Radiergummi ist ungefähr 4 cm lang.'),
      rfItem('1 cm ist ungefähr so breit wie ein Finger.', 'r', 'Ein Finger ist ungefähr 1 cm breit.')]));
    return set;
  };

  // ------------------------------------------------------------ Längen umwandeln
  GEN.grlumrechnen = function () {
    var set = [];
    var T = [
      function () { var n = R(2, 9); return [n + ' m', 'cm', n * 100, [n * 10, n * 1000], 'Von m in cm: mal 100. Hänge zwei Nullen an.']; },
      function () { var n = R(2, 15); return [n + ' cm', 'mm', n * 10, [n * 100, n + 10], 'Von cm in mm: mal 10. Hänge eine Null an.']; },
      function () { var n = R(2, 9); return [n + ' km', 'm', n * 1000, [n * 100, n * 10], 'Von km in m: mal 1 000. Hänge drei Nullen an.']; },
      function () { var n = R(2, 9); return [fmt(n * 100) + ' cm', 'm', n, [n * 10, n * 100], 'Von cm in m: geteilt durch 100. Nimm zwei Nullen weg.']; },
      function () { var n = R(2, 30); return [n * 10 + ' mm', 'cm', n, [n * 100, n * 10 + 10], 'Von mm in cm: geteilt durch 10. Nimm eine Null weg.']; },
      function () { var n = R(2, 9); return [fmt(n * 1000) + ' m', 'km', n, [n * 10, n * 100], 'Von m in km: geteilt durch 1 000. Nimm drei Nullen weg.']; }];
    shuffle(T).forEach(function (f) {
      var t = f();
      set.push({ head: S('Wandle um.'), body: big(t[0] + ' = ? ' + t[1]), cols: 3, ans: String(t[2]), choices: gStr(t[2], t[3], t[1]), why: S(t[4] + ' ' + t[0] + ' = ' + fmt(t[2]) + ' ' + t[1] + '.') });
    });
    var a = R(2, 6), b = R(2, 9);
    set.push({ head: S('Achtung! Wandle um.'), body: big(a + ' m ' + b + ' cm = ? cm'), cols: 3, ans: String(a * 100 + b),
      choices: gStr(a * 100 + b, [a * 10 + b, a * 100 + b * 10], 'cm'), why: S(a + ' m sind ' + a * 100 + ' cm. Dazu kommen ' + b + ' cm. Das sind ' + (a * 100 + b) + ' cm, nicht ' + (a * 10 + b) + ' cm.') });
    var c = R(1, 4), d = one([150, 250, 400, 650, 800]);
    set.push({ head: S('Wandle um.'), body: big(c + ' km ' + d + ' m = ? m'), cols: 3, ans: String(c * 1000 + d),
      choices: gStr(c * 1000 + d, [c * 100 + d, c + d, c * 1000 + d + 100], 'm'), why: S(c + ' km sind ' + fmt(c * 1000) + ' m. Dazu kommen ' + d + ' m. Das sind ' + fmt(c * 1000 + d) + ' m.') });
    var e = R(1, 5) * 100 + R(11, 89);
    set.push({ head: S('Schreibe in m und cm.'), body: big(e + ' cm'), cols: 3, ans: Math.floor(e / 100) + ' m ' + e % 100 + ' cm',
      choices: shuffle([Math.floor(e / 100) + ' m ' + e % 100 + ' cm', Math.floor(e / 10) + ' m ' + e % 10 + ' cm', e % 100 + ' m ' + Math.floor(e / 100) + ' cm']).map(function (t) { return { v: t, h: t.replace(/ (?=[a-z])/g, NB) }; }),
      why: S('100 cm sind 1 m. ' + e + ' cm sind ' + Math.floor(e / 100) + ' m und ' + e % 100 + ' cm.') });
    var P = shuffle([['1 m', '100 cm', 'a'], ['1 km', '1 000 m', 'b'], ['1 cm', '10 mm', 'c'], ['30 cm', '300 mm', 'd'], ['2 m', '200 cm', 'e'], ['5 km', '5 000 m', 'f']]).slice(0, 4);
    set.push({ kind: 'match', mcls: 'eq', head: S('Was ist gleich lang? Verbinde.'),
      left: P.map(function (p) { return { h: p[0].replace(' ', NB), k: p[2] }; }), right: shuffle(P.map(function (p) { return { h: p[1].replace(/ (?=[a-z])/, NB), k: p[2] }; })),
      why: S('1 m = 100 cm, 1 km = 1 000 m und 1 cm = 10 mm.') });
    return set;
  };

  // ------------------------------------------------------------ Mit Längen rechnen
  GEN.grlrechnen = function () {
    var set = [];
    for (var k = 0; k < 2; k++) {
      var a = R(2, 7), b = one([15, 25, 40, 55, 60, 75, 80]), r = a * 100 + b;
      set.push({ head: S('Rechne.'), body: big(a + ' m + ' + b + ' cm = ? cm'), cols: 3, ans: String(r), choices: gStr(r, [a + b, a * 10 + b, r + 100], 'cm'),
        why: S('Wandle zuerst um: ' + a + ' m = ' + a * 100 + ' cm. Dann: ' + a * 100 + ' cm + ' + b + ' cm = ' + r + ' cm.') });
    }
    var c = one([5, 7, 9]), d = R(2, 9);
    set.push({ head: S('Rechne.'), body: big(c + ' cm + ' + d + ' mm = ? mm'), cols: 3, ans: String(c * 10 + d), choices: gStr(c * 10 + d, [c + d, c * 100 + d], 'mm'),
      why: S(c + ' cm sind ' + c * 10 + ' mm. ' + c * 10 + ' mm + ' + d + ' mm = ' + (c * 10 + d) + ' mm.') });
    var m = R(1, 3), s = one([20, 35, 40, 65, 70]), q = m * 100 - s;
    set.push({ head: S('Rechne.'), body: big(m + ' m – ' + s + ' cm = ? cm'), cols: 3, ans: String(q), choices: gStr(q, [m * 100 + s, s - m, q + 10], 'cm'),
      why: S(m + ' m sind ' + m * 100 + ' cm. ' + m * 100 + ' cm – ' + s + ' cm = ' + q + ' cm.') });
    var f = R(3, 9), g = R(3, 8);
    set.push({ head: S('Rechne.'), body: big(f + ' cm · ' + g + ' = ?'), cols: 3, ans: String(f * g), choices: gStr(f * g, [f * g + f, f + g, f * g - g], 'cm'),
      why: S('Bei mal bleibt die Einheit gleich: ' + f + ' · ' + g + ' = ' + f * g + '. Also ' + f * g + ' cm.') });
    var h = one([2, 3, 4, 5]), t = h * R(3, 9) * 5;
    set.push({ head: S('Rechne.'), body: big(t + ' m : ' + h + ' = ?'), cols: 3, ans: String(t / h), choices: gStr(t / h, [t - h, t / h + 5, t * h], 'm'),
      why: S('Bei geteilt bleibt die Einheit gleich: ' + t + ' : ' + h + ' = ' + t / h + '. Also ' + t / h + ' m.') });
    var CM = one([[2, 'm', 150, 'cm', '>'], [3, 'km', 3000, 'm', '='], [60, 'mm', 8, 'cm', '<'], [1, 'm', 120, 'cm', '<'], [4, 'cm', 40, 'mm', '=']]);
    var L1 = CM[0] + ' ' + CM[1], L2 = fmt(CM[2]) + ' ' + CM[3];
    set.push({ head: S('Vergleiche. Welches Zeichen passt?'), body: big(L1.replace(' ', NB) + ' &nbsp; ? &nbsp; ' + L2.replace(/ (?=[a-z])/, NB)), cols: 3, ans: CM[4],
      choices: [{ v: '<', h: '&lt;' }, { v: '>', h: '&gt;' }, { v: '=', h: '=' }],
      why: S('Wandle zuerst in die gleiche Einheit um. Dann kannst du vergleichen: ' + L1 + ' ' + CM[4] + ' ' + L2 + '.') });
    var se = R(2, 5), ab = one([30, 40, 60, 80]), rr = se * 100 - ab;
    set.push({ head: S('Lies genau. Rechne.'), body: story('Ayla hat ein Seil. Es ist ' + se + ' m lang. Sie schneidet ' + ab + ' cm ab. Wie lang ist das Seil jetzt?'), cols: 3, ans: String(rr),
      choices: gStr(rr, [se * 100 + ab, ab - se, rr - 100], 'cm'), why: S(se + ' m sind ' + se * 100 + ' cm. Abschneiden heißt minus: ' + se * 100 + ' cm – ' + ab + ' cm = ' + rr + ' cm.') });
    var st = R(3, 6), lg = one([20, 25, 30, 40]), ges = st * lg;
    set.push({ head: S('Lies genau. Rechne.'), body: story('Für eine Girlande braucht Ben ' + st + ' Bänder. Jedes Band ist ' + lg + ' cm lang. Wie viel Band braucht Ben zusammen?'), cols: 3, ans: String(ges),
      choices: gStr(ges, [st + lg, ges + lg, ges - lg], 'cm'), why: S(st + ' gleich lange Bänder: Du rechnest mal. ' + lg + ' cm · ' + st + ' = ' + ges + ' cm.') });
    var gw = one([300, 400, 650, 800]);
    set.push({ head: S('Lies genau. Rechne.'), body: story('Der Weg zum Sportplatz ist 1 km lang. Ben ist schon ' + gw + ' m gegangen. Wie viele Meter muss er noch gehen?'), cols: 3, ans: String(1000 - gw),
      choices: gStr(1000 - gw, [gw - 1, 1000 + gw, 100 - gw / 10], 'm'), why: S('1 km sind 1 000 m. 1 000 m – ' + gw + ' m = ' + (1000 - gw) + ' m.') });
    return set;
  };

  // ------------------------------------------------------------ Massen
  function gDial(v) {
    var cx = 150, cy = 150, r = 130, o = '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="#fff" stroke="' + INK + '" stroke-width="4"/>';
    for (var g = 0; g < 1000; g += 50) {
      var a = g * .36 * Math.PI / 180, bg = g % 100 === 0, r1 = r - (bg ? 18 : 10);
      o += ln(cx + r1 * Math.sin(a), cy - r1 * Math.cos(a), cx + r * Math.sin(a), cy - r * Math.cos(a), INK, bg ? 3 : 2);
      if (bg) o += tx(cx + (r - 38) * Math.sin(a), cy - (r - 38) * Math.cos(a) + 7, String(g), 19, INK, 700);
    }
    var b = v * .36 * Math.PI / 180;
    o += ln(cx, cy, cx + (r - 12) * Math.sin(b), cy - (r - 12) * Math.cos(b), GRC, 6) + dt(cx, cy, 7) + tx(cx, cy + 40, 'g', 26, INK, 800);
    return '<svg class="gsv" viewBox="0 0 300 300" style="max-width:300px;margin:0 auto">' + o + '</svg>';
  }
  GEN.grmassen = function () {
    var set = [];
    shuffle([150, 250, 350, 400, 550, 600, 750, 800, 900]).slice(0, 3).forEach(function (v) {
      var hund = v % 100 === 0;
      set.push({ head: S('Wie viel Gramm zeigt die Waage?'), body: '<div class="card gsw">' + gDial(v) + '</div>', cols: 3, ans: String(v),
        choices: gStr(v, hund ? [v + 50, v - 100, v + 100] : [v - 50, v + 50, v + 100], 'g'),
        why: S(hund ? 'Der Zeiger steht genau auf der ' + v + '. Es sind ' + v + ' g.' : 'Der Zeiger steht auf dem kleinen Strich nach der ' + (v - 50) + '. Das sind 50 g mehr: ' + v + ' g.') });
    });
    var EM = [['eine Tafel Schokolade: 100', 'g'], ['ein Fahrrad: 12', 'kg'], ['ein Lastwagen: 20', 't'], ['ein Ei: 60', 'g'], ['ein Hund: 25', 'kg'], ['ein Wal: 30', 't'], ['ein Radiergummi: 15', 'g'], ['ein Koffer: 18', 'kg']];
    shuffle(EM).slice(0, 2).forEach(function (e) {
      set.push({ head: S('Welche Einheit passt?'), body: '<div class="card story">' + S(e[0]) + ' …</div>', cols: 3, ans: e[1],
        choices: ['g', 'kg', 't'].map(function (u) { return { v: u, h: u }; }), why: S('Leichte Dinge wiegst du in g, schwere in kg, ganz schwere in t. Hier passt ' + e[1] + '.') });
    });
    var T = [
      function () { var n = R(2, 9); return [n + ' kg', 'g', n * 1000, [n * 100, n * 10], 'Von kg in g: mal 1 000. Hänge drei Nullen an.']; },
      function () { var n = R(2, 9); return [fmt(n * 1000) + ' g', 'kg', n, [n * 100, n * 10], 'Von g in kg: geteilt durch 1 000. Nimm drei Nullen weg.']; },
      function () { var n = R(2, 6); return [n + ' t', 'kg', n * 1000, [n * 100, n * 10], 'Von t in kg: mal 1 000. Hänge drei Nullen an.']; },
      function () { var n = R(1, 4), m = one([200, 250, 500, 750]); return [n + ' kg ' + m + ' g', 'g', n * 1000 + m, [n * 100 + m, n + m], n + ' kg sind ' + fmt(n * 1000) + ' g. Dazu kommen ' + m + ' g.']; }];
    shuffle(T).slice(0, 2).forEach(function (f) {
      var t = f();
      set.push({ head: S('Wandle um.'), body: big(t[0] + ' = ? ' + t[1]), cols: 3, ans: String(t[2]), choices: gStr(t[2], t[3], t[1]), why: S(t[4] + ' ' + t[0] + ' = ' + fmt(t[2]) + ' ' + t[1] + '.') });
    });
    var CM = one([[2, 'kg', 1500, 'g', '>'], [3000, 'g', 3, 'kg', '='], [1, 't', 1200, 'kg', '<'], [700, 'g', 1, 'kg', '<'], [5, 'kg', 5000, 'g', '=']]);
    var L1 = fmt(CM[0]) + ' ' + CM[1], L2 = fmt(CM[2]) + ' ' + CM[3];
    set.push({ head: S('Vergleiche. Welches Zeichen passt?'), body: big(L1 + ' &nbsp; ? &nbsp; ' + L2), cols: 3, ans: CM[4],
      choices: [{ v: '<', h: '&lt;' }, { v: '>', h: '&gt;' }, { v: '=', h: '=' }],
      why: S('Wandle zuerst in die gleiche Einheit um: 1 kg = 1 000 g, 1 t = 1 000 kg. Dann gilt: ' + L1 + ' ' + CM[4] + ' ' + L2 + '.') });
    var a = one([250, 300, 400]), b = one([450, 500, 550]), z = a + b, rest = 1000 - z;
    set.push({ head: S('Lies genau. Rechne.'), body: story('In eine Tüte passen 1 kg. Mia legt ' + a + ' g Kirschen und ' + b + ' g Pflaumen hinein. Wie viel Gramm passen noch hinein?'), cols: 3, ans: String(rest),
      choices: gStr(rest, [z, rest + 100, rest + 50], 'g'), why: S('Zusammen: ' + a + ' g + ' + b + ' g = ' + z + ' g. 1 kg sind 1 000 g. 1 000 g – ' + z + ' g = ' + rest + ' g.') });
    set.push(rfItem('Im Alltag sagt man für Masse oft Gewicht.', 'r', 'Man fragt zum Beispiel: Wie viel wiegt das? Wie schwer ist das?'));
    return set;
  };

  // ------------------------------------------------------------ Uhr
  function gClock(h, m) {
    var c = 140, r = 128, o = '<circle cx="' + c + '" cy="' + c + '" r="' + r + '" fill="#fff" stroke="' + INK + '" stroke-width="4"/>';
    for (var i = 0; i < 60; i++) {
      var a = i * 6 * Math.PI / 180, bg = i % 5 === 0, r1 = r - (bg ? 13 : 6);
      o += ln(c + r1 * Math.sin(a), c - r1 * Math.cos(a), c + r * Math.sin(a), c - r * Math.cos(a), INK, bg ? 3 : 1.5);
    }
    for (i = 1; i <= 12; i++) { var b = i * 30 * Math.PI / 180; o += tx(c + (r - 30) * Math.sin(b), c - (r - 30) * Math.cos(b) + 9, String(i), 25, INK, 700); }
    if (h === null) return o;
    var ah = ((h % 12) * 30 + m * .5) * Math.PI / 180, am = m * 6 * Math.PI / 180;
    o += ln(c, c, c + r * .5 * Math.sin(ah), c - r * .5 * Math.cos(ah), INK, 11) + ln(c, c, c + r * .8 * Math.sin(am), c - r * .8 * Math.cos(am), INK, 6) + dt(c, c, 8);
    return '<svg class="gsv" viewBox="0 0 280 280" style="max-width:280px;margin:0 auto">' + o + '</svg>';
  }
  function hm(h, m) { return h + ':' + (m < 10 ? '0' : '') + m + NB + 'Uhr'; }
  function msd(v) { var m = Math.floor(v / 60), s = v % 60; return (m ? m + NB + 'min' : '') + (m && s ? ' ' : '') + (s || !m ? s + NB + 's' : ''); }
  function dur(n) { var h = Math.floor(n / 60), m = n % 60; return (h ? h + NB + 'h' : '') + (h && m ? ' ' : '') + (m || !h ? m + NB + 'min' : ''); }
  GEN.gruhr = function () {
    var set = [], seen = {};
    for (var k = 0; k < 4; k++) {
      var h, m; do { h = R(1, 11); m = one([0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55]); } while (seen[h + ':' + m] || m / 5 === h); seen[h + ':' + m] = 1;
      var swap = m % 5 === 0 && m > 0 ? [m / 5 === 0 ? 12 : m / 5, h * 5 % 60] : [h + 1, m];
      var ch = uniq([hm(h, m), hm(swap[0], swap[1]), hm(h === 1 ? 12 : h - 1, m), hm(h + 1, m)]).slice(0, 3);
      set.push({ head: S('Wie spät ist es?'), body: '<div class="card gsw">' + gClock(h, m) + '</div>', cols: 3, ans: hm(h, m), choices: shuffle(ch).map(function (t) { return { v: t, h: t }; }),
        why: S('Der kleine Zeiger zeigt die Stunde: ' + h + '. Der große Zeiger zeigt die Minuten: ' + m + '. Es ist ' + hm(h, m) + '.') });
    }
    var h2 = R(1, 9), m2 = one([10, 15, 30, 45]);
    set.push({ head: S('Es ist Nachmittag. Wie sagst du?'), body: big(hm(h2, m2)), cols: 3, ans: hm(h2 + 12, m2),
      choices: shuffle([hm(h2 + 12, m2), hm(h2 + 10, m2), hm(h2 + 2, m2)]).map(function (t) { return { v: t, h: t }; }),
      why: S('Am Nachmittag zählst du 12 dazu: ' + h2 + ' + 12 = ' + (h2 + 12) + '. Es ist ' + hm(h2 + 12, m2) + '.') });
    var SP = shuffle([[8, 40, 9, 15], [10, 20, 11, 5], [13, 45, 14, 30], [7, 50, 8, 25], [15, 35, 16, 10], [11, 15, 12, 5]]).slice(0, 3);
    SP.forEach(function (p) {
      var a = 60 - p[1], b = p[3], d = a + b;
      set.push({ head: S('Wie lange dauert es?'), body: big(S('von') + ' ' + hm(p[0], p[1]) + ' ' + S('bis') + ' ' + hm(p[2], p[3]), 'sm'), cols: 3, ans: String(d),
        choices: three(d, [d + 10, Math.abs(p[3] - p[1]), d + 60]).map(function (v) { return { v: String(v), h: dur(v) }; }),
        why: S('Bis ' + p[2] + ':00 Uhr sind es ' + a + ' min. Dann noch ' + b + ' min. ' + a + ' min + ' + b + ' min = ' + dur(d) + '.') });
    });
    var bh = R(8, 15), bm = one([20, 30, 40, 45]), dd = one([30, 45, 50]), e = bh * 60 + bm + dd;
    set.push({ head: S('Wann ist es zu Ende?'), body: story('Das Training beginnt um ' + hm(bh, bm) + '. Es dauert ' + dd + ' min.'), cols: 3, ans: hm(Math.floor(e / 60), e % 60),
      choices: shuffle(uniq([hm(Math.floor(e / 60), e % 60), hm(bh, (bm + dd) % 60), hm(Math.floor(e / 60) + 1, e % 60), hm(Math.floor(e / 60), (e + 15) % 60)]).slice(0, 3)).map(function (t) { return { v: t, h: t }; }),
      why: S('Rechne bis zur vollen Stunde und dann weiter: ' + hm(bh, bm) + ' + ' + dd + ' min = ' + hm(Math.floor(e / 60), e % 60) + '.') });
    set.push(rfItem('Bei halb steht der große Zeiger auf der 6.', 'r', 'Eine halbe Stunde sind 30 Minuten. Dann steht der große Zeiger unten auf der 6.'));
    return set;
  };

  // ------------------------------------------------------------ Zeit umwandeln und rechnen
  GEN.grzeit = function () {
    var set = [];
    var EZ = [['einen Apfel essen: 5', 'min'], ['einmal in die Hände klatschen: 1', 's'], ['ein Schultag: 6', 'h'], ['die Sommerferien: 42', 'Tage'], ['ein Kinofilm: 2', 'h'],
      ['einen Satz sagen: 3', 's'], ['eine Schulstunde: 45', 'min'], ['eine Klassenfahrt: 5', 'Tage']];
    shuffle(EZ).slice(0, 2).forEach(function (e) {
      set.push({ head: S('Welche Einheit passt?'), body: '<div class="card story">' + S(e[0]) + ' …</div>', cols: 4, ans: e[1],
        choices: ['s', 'min', 'h', 'Tage'].map(function (u) { return { v: u, h: u }; }), why: S('Ganz kurz: s. Kurz: min. Lang: h. Ganz lang: Tage. Hier passt ' + e[1] + '.') });
    });
    var T = [
      function () { var n = R(2, 5); return [n + ' h', 'min', n * 60, [n * 100, n * 10], '1 h = 60 min. ' + n + ' h sind ' + n + ' · 60 min.']; },
      function () { var n = R(2, 5); return [n + ' min', 's', n * 60, [n * 100, n * 10], '1 min = 60 s. ' + n + ' min sind ' + n + ' · 60 s.']; },
      function () { var n = R(2, 3); return [n + ' Tage', 'h', n * 24, [n * 60, n * 12], '1 Tag = 24 h. ' + n + ' Tage sind ' + n + ' · 24 h.']; },
      function () { var n = R(2, 4); return [n * 60 + ' min', 'h', n, [n * 10, n * 6], '60 min sind 1 h. ' + n * 60 + ' min sind ' + n + ' h.']; }];
    shuffle(T).slice(0, 3).forEach(function (f) {
      var t = f();
      set.push({ head: S('Wandle um.'), body: big(t[0] + ' = ? ' + t[1]), cols: 3, ans: String(t[2]), choices: gStr(t[2], t[3], t[1]), why: S(t[4]) + ' ' + t[0] + ' = ' + t[2] + ' ' + t[1] + '.' });
    });
    shuffle([70, 85, 95, 110, 125, 140]).slice(0, 2).forEach(function (n) {
      set.push({ head: S('Wandle um. Wie viele h und min sind das?'), body: big(n + ' min'), cols: 3, ans: String(n),
        choices: three(n, [n - 10, n + 10, n + 60]).map(function (v) { return { v: String(v), h: dur(v) }; }),
        why: S('Nimm 60 min weg, so oft es geht: ' + n + ' min = 60 min + ' + (n - 60) + ' min = ' + dur(n) + '.') });
    });
    var V = one([['eine halbe Stunde', 30], ['eine Viertelstunde', 15], ['eine Dreiviertelstunde', 45]]);
    set.push({ head: S('Wie viele Minuten sind das?'), body: big(S(V[0])), cols: 3, ans: String(V[1]), choices: [15, 30, 45].map(function (v) { return { v: String(v), h: v + NB + 'min' }; }),
      why: S('1 h = 60 min. Die Hälfte sind 30 min, ein Viertel sind 15 min, drei Viertel sind 45 min.') });
    var a = one([35, 40, 45, 50]), b = one([30, 35, 40]), z = a + b;
    set.push({ head: S('Rechne.'), body: big(a + ' min + ' + b + ' min = ?'), cols: 3, ans: String(z),
      choices: three(z, [z + 10, z - 10, z + 60]).map(function (v) { return { v: String(v), h: dur(v) }; }),
      why: S(a + ' min + ' + b + ' min = ' + z + ' min. Das sind ' + dur(z) + '.') });
    var s = one([35, 50, 55]), n2 = R(3, 4), ss = s * n2;
    set.push({ head: S('Lies genau. Rechne.'), body: story('Leon braucht für eine Bahn im Schwimmbad ' + s + ' s. Er schwimmt ' + n2 + ' Bahnen. Wie lange schwimmt er?'), cols: 3, ans: String(ss),
      choices: three(ss, [ss + 60, ss - 10, ss + 10]).map(function (v) { return { v: String(v), h: msd(v) }; }),
      why: S(s + ' s · ' + n2 + ' = ' + ss + ' s. 60 s sind 1 min: ' + ss + ' s = ' + msd(ss).replace(/ /g, ' ') + '.') });
    return set;
  };

  // ------------------------------------------------------------ Sachaufgaben Wochenmarkt
  var GST = [
    function () { var p = one([120, 150, 180, 240]), n = R(2, 3); return { t: 'Auf dem Wochenmarkt am Löwendenkmal kostet 1 kg Äpfel ' + gKomma(p) + '. Ayla kauft ' + n + ' kg. Wie viel muss sie bezahlen?', ans: p * n, op: p + ' ct · ' + n,
      wr: [p + n, p * n + 100], rw: [p + ' ct + ' + n, p + ' ct – ' + n], u: 'ct', why: 'Jedes kg kostet gleich viel: Du rechnest mal. ' + p + ' ct · ' + n + ' = ' + p * n + ' ct = ' + gEuro(p * n) + '.', geld: true }; },
    function () { var p = one([230, 270, 340, 380, 460]); return { t: 'Ben kauft ein Brot für ' + gKomma(p) + '. Er bezahlt mit einem 5-€-Schein. Wie viel Geld bekommt er zurück?', ans: 500 - p, op: '500 ct – ' + p + ' ct',
      wr: [500 + p, 1000 - p], rw: ['500 ct + ' + p + ' ct', p + ' ct – 5 ct'], why: '5 € sind 500 ct. Zurück bekommt er: 500 ct – ' + p + ' ct = ' + (500 - p) + ' ct = ' + gEuro(500 - p) + '.', geld: true }; },
    function () { var a = one([180, 220, 260]), b = one([140, 190, 350]); return { t: 'Mia kauft Tomaten für ' + gKomma(a) + ' und Käse für ' + gKomma(b) + '. Wie viel bezahlt sie zusammen?', ans: a + b, op: a + ' ct + ' + b + ' ct',
      wr: [Math.abs(a - b), a + b + 100], rw: [Math.max(a, b) + ' ct – ' + Math.min(a, b) + ' ct', a + ' ct · ' + b], why: 'Zusammen heißt plus: ' + a + ' ct + ' + b + ' ct = ' + (a + b) + ' ct = ' + gEuro(a + b) + '.', geld: true }; },
    function () { var a = one([500, 750]), b = one([250, 500]); return { t: 'Der Händler legt ' + a + ' g Kirschen und dann noch ' + b + ' g Kirschen auf die Waage. Wie viel Gramm sind es zusammen?', ans: a + b, op: a + ' g + ' + b + ' g',
      wr: [a - b === 0 ? a + b + 250 : Math.abs(a - b), a + b + 100], rw: [a + ' g – ' + b + ' g', a + ' g · ' + b], u: 'g', why: 'Zusammen heißt plus: ' + a + ' g + ' + b + ' g = ' + (a + b) + ' g.' }; },
    function () { var h = one([7, 8]), e = one([12, 13]); return { t: 'Der Markt ist von ' + h + ':00 Uhr bis ' + e + ':00 Uhr geöffnet. Wie viele Stunden ist er geöffnet?', ans: e - h, op: e + ' h – ' + h + ' h',
      wr: [e + h, e - h + 1], rw: [e + ' h + ' + h + ' h', '24 h – ' + e + ' h'], u: 'h', why: 'Von ' + h + ' Uhr bis ' + e + ' Uhr sind es ' + e + ' – ' + h + ' = ' + (e - h) + ' Stunden.' }; },
    function () { var w = 1600; return { t: 'Jonas geht von der Schule an der Wascherde zum Markt. Der Weg ist ' + fmt(w) + ' m lang. Danach geht er denselben Weg zurück. Wie viele Meter geht er insgesamt?', ans: 2 * w, op: fmt(w) + ' m + ' + fmt(w) + ' m',
      wr: [w, 2 * w + 100], rw: [fmt(w) + ' m – ' + fmt(w) + ' m', fmt(w) + ' m : 2'], u: 'm', why: 'Hin und zurück: Du rechnest den Weg zweimal. ' + fmt(w) + ' m + ' + fmt(w) + ' m = ' + fmt(2 * w) + ' m. Das sind 3 km 200 m.' }; },
    function () { var n = one([4, 5, 6]), p = one([30, 40, 50]); return { t: 'Ein Bund Radieschen kostet ' + gKomma(p) + '. Die Klasse 5a kauft ' + n + ' Bund für das Schulfrühstück. Wie viel kostet das?', ans: n * p, op: p + ' ct · ' + n,
      wr: [n + p, n * p + p], rw: [p + ' ct + ' + n, p + ' ct : ' + n], why: 'Jedes Bund kostet gleich viel: Du rechnest mal. ' + p + ' ct · ' + n + ' = ' + n * p + ' ct = ' + gEuro(n * p) + '.', geld: true }; },
    function () { var g = one([2, 3]), w = one([400, 600, 750]); return { t: 'Ein Sack Kartoffeln wiegt ' + g + ' kg. Lea nimmt ' + w + ' g heraus. Wie viel Gramm sind noch im Sack?', ans: g * 1000 - w, op: fmt(g * 1000) + ' g – ' + w + ' g',
      wr: [g * 1000 + w, Math.abs(w - g)], rw: [fmt(g * 1000) + ' g + ' + w + ' g', w + ' g – ' + g + ' g'], u: 'g', why: g + ' kg sind ' + fmt(g * 1000) + ' g. Herausnehmen heißt minus: ' + fmt(g * 1000) + ' g – ' + w + ' g = ' + fmt(g * 1000 - w) + ' g.' }; },
    function () { var a = one([15, 20, 25]), b = one([35, 40]); return { t: 'Malik braucht ' + a + ' min zum Markt. Er kauft ' + b + ' min lang ein. Wie lange braucht er zusammen?', ans: a + b, op: a + ' min + ' + b + ' min',
      wr: [b - a, a + b + 10], rw: [b + ' min – ' + a + ' min', a + ' min · ' + b], u: 'min', why: 'Zusammen heißt plus: ' + a + ' min + ' + b + ' min = ' + (a + b) + ' min.' }; },
    function () { var p = one([80, 120, 160]), n = 2; return { t: 'Ein Glas Marmelade kostet ' + gKomma(p) + '. Emma kauft 2 Gläser. Sie bezahlt mit einem 5-€-Schein. Wie viel Geld bekommt sie zurück?', ans: 500 - 2 * p, op: '500 ct – ' + p + ' ct · 2',
      wr: [500 - p, 2 * p], rw: ['500 ct – ' + p + ' ct', p + ' ct · 2 + 500 ct'], why: 'Zwei Gläser: ' + p + ' ct · 2 = ' + 2 * p + ' ct. Zurück: 500 ct – ' + 2 * p + ' ct = ' + (500 - 2 * p) + ' ct = ' + gEuro(500 - 2 * p) + '.', geld: true }; }];
  GEN.grsach = function () {
    var set = [];
    shuffle(GST.slice()).forEach(function (f, k) {
      var s = f(), unit = s.u || 'ct';
      s.why = s.why.replace(/(\d+) ct = \1 ct\./, '$1 ct.');
      if (k % 2 === 0) {
        set.push({ head: S('Lies genau. Welche Rechnung passt?'), body: story(s.t), cols: 1, ans: 'a',
          choices: shuffle([{ v: 'a', h: s.op }, { v: 'b', h: s.rw[0] }, { v: 'c', h: s.rw[1] }]), why: S(s.why) });
      } else {
        set.push({ head: S('Lies genau. Rechne. Was ist die Antwort?'), body: story(s.t), cols: 3, ans: String(s.ans),
          choices: three(s.ans, s.wr.filter(function (x) { return x > 0; }).concat([s.ans + 10, s.ans + 20])).map(function (v) { return { v: String(v), h: s.geld ? gEuro(v) : fmt(v) + NB + unit }; }),
          why: S(s.why) });
      }
    });
    return set;
  };

  // ============================================================ Eintippen mit dem Ziffernblock (Zahl ins Feld, Ziffern ins Karo-Feld)
  // Felder im body: nin(Zahl) = Zahlenfeld; Karo: <td class="in" data-a="7" data-o="0"> (wird bewertet, data-o = Reihenfolge beim Schreiben),
  // <td class="fr"> = freies Kästchen zum Mitrechnen (wird nicht bewertet). Nur Ziffernblock, damit keine Tablet-Tastatur die Aufgabe verdeckt.
  function nin(a, cls) { return '<span class="nin' + (cls ? ' ' + cls : '') + '" data-a="' + a + '" role="button" tabindex="0"></span>'; }
  function tdIn(a, o, cls) { return '<td class="in' + (cls ? ' ' + cls : '') + '" data-a="' + a + '" data-o="' + o + '"></td>'; }
  function tdFr(cls) { return '<td class="fr' + (cls ? ' ' + cls : '') + '"></td>'; }
  function pad(neg) {   // neg: zusätzliche Taste für das Minus (ganze Zahlen, 28.12.2026)
    var k = ['1', '2', '3', '4', '5', '6', '7', '8', '9'].map(function (d) { return '<button class="kp" type="button" data-d="' + d + '">' + d + '</button>'; }).join('');
    return '<div class="kpw"><div class="kpad' + (neg ? ' neg' : '') + '">' + (neg ? '<button class="kp" type="button" data-d="-" aria-label="Minus">−</button>' : '') + k + '<button class="kp kdel" type="button" data-d="del" aria-label="Löschen">' + L.icDel + '</button>' +
      '<button class="kp" type="button" data-d="0">0</button><button class="kp kok" type="button" data-d="ok" aria-label="' + L.check.replace(/<[^>]+>/g, '') + '" disabled>' + L.icOk + '</button></div></div>';
  }
  var keyFn = null;
  document.addEventListener('keydown', function (e) {
    if (!keyFn) return;
    if (/^[0-9-]$/.test(e.key)) { keyFn(e.key); e.preventDefault(); }
    else if (e.key === 'Backspace') { keyFn('del'); e.preventDefault(); }
    else if (e.key === 'Enter') { keyFn('ok'); e.preventDefault(); }
  });
  function inpTask(it) {
    app.innerHTML = head(it) + '<div class="inpg"><div class="inpl">' + it.body + '</div><div class="inpr">' + pad(it.neg) + '</div></div><div id="sol"></div><div id="fb"></div>';
    var F = [].slice.call(app.querySelectorAll('.nin, td.in, td.fr')), cur = null, fin = false;
    var chk = F.filter(function (f) { return !f.classList.contains('fr'); });
    var okb = app.querySelector('.kok');
    function isCell(f) { return f.tagName === 'TD'; }
    function val(f) { return f.getAttribute('data-v') || ''; }
    function setv(f, v) {
      f.setAttribute('data-v', v);
      f.textContent = isCell(f) ? v : it.neg ? v.replace('-', '−') : fmt(v);
      [].slice.call(app.querySelectorAll('[data-mir="' + f.getAttribute('data-o') + '"]')).forEach(function (m) { if (isCell(f) && f.classList.contains('in')) m.textContent = v; });
    }
    function sel(f) { if (cur) cur.classList.remove('cur'); cur = f; if (f) f.classList.add('cur'); }
    function ready() { okb.disabled = fin || !chk.every(function (f) { return val(f) !== '' && val(f) !== '-' || f.hasAttribute('data-e'); }) || !chk.some(function (f) { return val(f) !== ''; }); }
    function nextOf(f) {
      if (f.classList.contains('in')) {
        var o = +f.getAttribute('data-o');
        return chk.filter(function (g) { return g.classList.contains('in') && +g.getAttribute('data-o') === o + 1; })[0] || null;
      }
      var row = f.parentNode, rtl = row.classList.contains('rtl'); if (!rtl && !row.classList.contains('ltr')) return null;
      var cells = [].slice.call(row.children), j = cells.indexOf(f), n = cells[rtl ? j - 1 : j + 1];
      return n && (n.classList.contains('fr') || n.classList.contains('in')) ? n : null;
    }
    function prevOf(f) {
      if (!f.classList.contains('in')) return null;
      var o = +f.getAttribute('data-o');
      return chk.filter(function (g) { return g.classList.contains('in') && +g.getAttribute('data-o') === o - 1; })[0] || null;
    }
    function key(d) {
      if (fin) return;
      if (d === 'ok') { if (!okb.disabled) check(); return; }
      if (!cur) return;
      if (d === '-') { if (it.neg && !isCell(cur)) { var m = val(cur); setv(cur, m.charAt(0) === '-' ? m.slice(1) : '-' + m); ready(); } return; }
      if (d === 'del') {
        if (isCell(cur)) { if (val(cur) === '' && prevOf(cur)) sel(prevOf(cur)); setv(cur, ''); }
        else setv(cur, val(cur).slice(0, -1));
      } else if (isCell(cur)) { setv(cur, d); var n = nextOf(cur); if (n) sel(n); }
      else { var v = val(cur); if (v.length < 7) setv(cur, v === '0' ? d : v === '-0' ? '-' + d : v + d); }
      ready();
    }
    function check() {
      fin = true; keyFn = null; sel(null);
      var fok = [];   // freie Brüche (.brx.kz): auch die gekürzte Form gilt als richtig
      [].slice.call(app.querySelectorAll('.brx.kz')).forEach(function (b) {
        var ff = b.querySelectorAll('.nin'); if (ff.length !== 2) return;
        var vz = val(ff[0]), vn = val(ff[1]), az = +ff[0].getAttribute('data-a'), an = +ff[1].getAttribute('data-a');
        if (vz !== '' && vn !== '' && +vn > 0 && +vz * an === az * +vn && an % +vn === 0) fok.push(ff[0], ff[1]);
      });
      function okf(f) { if (fok.indexOf(f) >= 0) return true; var a = f.getAttribute('data-a'), v = val(f); return isCell(f) ? v === a : v !== '' && String(+v) === String(+a); }
      var good = chk.every(okf);
      chk.forEach(function (f) {
        var a = f.getAttribute('data-a'), v = val(f), r = okf(f);
        f.classList.add(r ? 'iok' : 'ino');
        if (!r && !isCell(f)) f.insertAdjacentHTML('afterend', '<span class="nfix">' + (it.neg ? String(a).replace('-', '−') : fmt(a)) + '</span>');
      });
      [].slice.call(app.querySelectorAll('.kp')).forEach(function (b) { b.disabled = true; });
      if (!good) app.querySelector('.kpw').classList.add('off');   // richtig: Tasten bleiben stehen, damit nichts springt
      if (!good && it.sol) document.getElementById('sol').innerHTML = '<div class="card solc"><p class="solt">' + L.icEye + '<span>' + L.sol + '</span></p>' + it.sol + '</div>';
      if (it.after) it.after(good);
      feedback(good, it.why);
    }
    F.forEach(function (f) { f.addEventListener('click', function () { if (!fin) sel(f); }); });
    [].slice.call(app.querySelectorAll('.kp')).forEach(function (b) { b.addEventListener('click', function () { key(b.getAttribute('data-d')); }); });
    keyFn = key;
    var first = chk.filter(function (f) { return f.classList.contains('in') && f.getAttribute('data-o') === '0'; })[0] || chk[0];
    sel(first); ready();
    it.auto = function (good) {   // nur für Tests
      chk.forEach(function (f, j) { var a = f.getAttribute('data-a'); setv(f, !good && j === 0 ? String((+a + 1) % 10 + (isCell(f) ? 0 : 10)) : (f.hasAttribute('data-e') ? '' : a)); });
      ready(); check();
    };
    top();
  }

  // ------------------------------------------------------------ Geld legen: Münzen und Scheine antippen oder ziehen
  var GVALS = [5000, 2000, 1000, 500, 200, 100, 50, 20, 10, 5, 2, 1];
  function mIcon(v) {
    if (v >= 500) { var w = 118 * GNWH[v][0] / 120, h = w * GNWH[v][1] / GNWH[v][0]; return '<svg class="gmi gn" viewBox="0 0 ' + f1(w) + ' ' + f1(h) + '">' + gNote(v, 0, h / 2 - 32) + '</svg>'; }
    var d = GCOIN[v][0] * 2.4; return '<svg class="gmi gc" viewBox="0 0 ' + f1(d + 2) + ' ' + f1(d + 2) + '" style="width:' + f1(d * 1.25) + 'px">' + gCoin(v, d / 2 + 1, d / 2 + 1, 2.4) + '</svg>';
  }
  function greedy(ct) { var o = []; GVALS.forEach(function (v) { while (ct >= v) { o.push(v); ct -= v; } }); return o; }
  function geldTask(it) {
    var tray = [], fin = false;
    function draw() {
      app.innerHTML = head(it) + (it.body || '') +
        '<div class="gtray" id="gt"><p class="gtt">' + L.tray + '</p><div class="gtin">' + tray.map(function (v, k) {
          return '<button class="gtk" type="button" data-k="' + k + '"' + (fin ? ' disabled' : '') + '>' + mIcon(v) + '</button>'; }).join('') + '</div></div>' +
        '<div class="gbank">' + it.vals.map(function (v) { return '<button class="gbk" type="button" data-v="' + v + '"' + (fin ? ' disabled' : '') + '>' + mIcon(v) + '</button>'; }).join('') + '</div>' +
        '<button class="btn pri gok" id="gok" type="button"' + (fin || !tray.length ? ' disabled' : '') + '>' + L.icOk + '<span>' + L.check + '</span></button>' +
        '<div id="sol"></div><div id="fb"></div>';
        if (fin) return;
      [].slice.call(app.querySelectorAll('.gbk')).forEach(function (b) {
        var v = +b.getAttribute('data-v');
        dragOrTap(b, function () { add(v); }, function (el) { if (el && el.closest && el.closest('#gt')) add(v); });
      });
      [].slice.call(app.querySelectorAll('.gtk')).forEach(function (b) { b.onclick = function () { tray.splice(+b.getAttribute('data-k'), 1); draw(); }; });
      document.getElementById('gok').onclick = check;
    }
    function add(v) { if (tray.length < 16) { tray.push(v); tray.sort(function (a, b) { return b - a; }); draw(); } }
    function check() {
      fin = true; var s = sum(tray), good = s === it.ans; draw();
      document.getElementById('gt').classList.add(good ? 'iok' : 'ino');
      if (!good) document.getElementById('sol').innerHTML = '<div class="card solc"><p class="solt">' + L.icEye + '<span>' + L.sol + '</span></p><div class="gsw">' + gMoney(greedy(it.ans)) + '</div></div>';
      feedback(good, S('Du hast ' + gEuro(s) + ' gelegt. ') + it.why);
    }
    it.auto = function (good) { tray = greedy(it.ans + (good ? 0 : 10)); check(); };
    draw(); top();
  }

  // ------------------------------------------------------------ Tipp (Glühbirne) zu jeder Aufgabe
  var TIP = {};
  function tipOf(it) { return it.tip || TIP[it.tipk || D.type] || ''; }

  // ============================================================ Interaktiver: Zahlen eintippen statt antippen (gemischt), Karo-Feld, Stellenwerttafel, Geld legen, Verbinden, Ordnen
  function numAns(it) { var a = String(it.ans); return /^\d+$/.test(a) ? a : null; }
  // Zahlen und Einheiten der richtigen Antwort, z. B. „1 h 10 min“ → [[1, 'h'], [10, 'min']]
  function ansParts(it) {
    var c = (it.choices || []).filter(function (x) { return String(x.v) === String(it.ans); })[0];
    if (!c) return [[numAns(it), '']];
    var t = String(c.h).replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').trim(), out = [], re = /(\d(?:[\d\s  ]*\d)?)\s*([^\d\s  ]*)/g, m;
    while ((m = re.exec(t))) out.push([m[1].replace(/[\s  ]/g, ''), m[2]]);
    if (!out.length || t.replace(re, '').trim()) return null;
    return out;
  }
  // Antwort-Auswahl in ein Eingabefeld verwandeln: Feld an die Stelle von „?“ (in Rechnungen), sonst unter die Aufgabe
  function asInp(it, pre) {
    if (it.kind || !numAns(it)) return it;
    var P = ansParts(it); if (!P || P.length > 2) return it;
    var b = it.body || '';
    if (P.length === 1 && b.indexOf('<b class="qb" id="qb">?</b>') >= 0) { b = b.replace('<b class="qb" id="qb">?</b>', nin(P[0][0])); delete it.after; }
    else if (P.length === 1 && /<b class="qb[^"]*">\?<\/b>/.test(b)) { b = b.replace(/<b class="qb[^"]*">\?<\/b>/, nin(P[0][0])); delete it.after; }
    else if (P.length === 1 && /(=\s*|<span>)\?(\s|<|$)/.test(b)) { b = b.replace(/(=\s*|<span>)\?(\s|<|$)/, '$1' + nin(P[0][0]) + '$2'); delete it.after; }
    else b += '<div class="ninw">' + (pre ? '<span>' + pre + '</span>' : '') + P.map(function (x) { return nin(x[0], P.length > 1 ? 'sm' : '') + (x[1] ? '<span>' + x[1] + '</span>' : ''); }).join('') + '</div>';
    it.body = b; it.kind = 'inp'; delete it.choices;
    return it;
  }
  // jede zweite passende Aufgabe zum Eintippen (die erste bleibt zum Antippen)
  function mix(set, pre, start) {
    var n = 0;
    return set.map(function (it) {
      if (it.kind || !numAns(it)) return it;
      n++; return (n + (start || 0)) % 2 === 0 ? asInp(it, pre) : it;
    });
  }
  function wrapGen(name, fn) { var g = GEN[name]; GEN[name] = function () { return fn(g()); }; }

  // ------------------------------------------------------------ Karo-Feld zum Ausfüllen (schriftlich rechnen wie im Heft)
  function karoAdd(ns, op, nc) {
    var res = op === '+' ? sum(ns) : ns[0] - ns[1], lab = ['T', 'H', 'Z', 'E'].slice(4 - nc), h = '<table class="sgr"><tr class="hd"><td class="o"></td>';
    lab.forEach(function (l) { h += '<td>' + l + '</td>'; }); h += '</tr>';
    ns.forEach(function (n, r) {
      var s = String(n); while (s.length < nc) s = ' ' + s;
      h += '<tr><td class="o">' + (r === ns.length - 1 ? (op === '+' ? '+' : '–') : '') + '</td>';
      for (var k = 0; k < nc; k++) h += '<td>' + (s[k] === ' ' ? '' : s[k]) + '</td>';
      h += '</tr>';
    });
    h += '<tr class="ue"><td class="o"></td>'; for (var k2 = 0; k2 < nc; k2++) h += k2 < nc - 1 ? tdFr() : '<td></td>'; h += '</tr>';
    var rs = String(res);
    h += '<tr class="rs"><td class="o"></td>';
    for (var k3 = 0; k3 < nc; k3++) { var j = k3 - (nc - rs.length); h += j < 0 ? '<td class="nb"></td>' : tdIn(rs[j], rs.length - 1 - j); }
    return h + '</tr></table>';
  }
  function karoMul(a, b) {
    var A = String(a), B = String(b), task = [''].concat(A.split(''), [MP], B.split('')), W = task.length, Rs = String(a * b), lr = Rs.length;
    var top = task.map(function (c) { return td(c, 'k pr'); }).join('') + td('=', 'sy');
    if (B.length === 1) {
      var ob = ''; for (var k = 0; k <= W; k++) ob += td('', 'x');
      for (var i = 0; i < lr; i++) ob += i < lr - 1 ? tdFr('ob') : td('', 'x');
      return '<table class="kgr"><tr class="obr">' + ob + '</tr><tr>' + top + Rs.split('').map(function (c, j) { return tdIn(c, lr - 1 - j, 'rb'); }).join('') + '</tr></table>';
    }
    // zweistellig: Teilzeilen und Übertrag frei, Ergebnis unter dem Doppelstrich wird bewertet und oben hinter „=“ übernommen
    var h = '<table class="kgr"><tr>' + top + Rs.split('').map(function (c, j) { return '<td class="rb mir" data-mir="' + (lr - 1 - j) + '"></td>'; }).join('') + '</tr>';
    for (var r = 0; r < 2; r++) { h += '<tr class="rtl">'; for (var c = 0; c < W; c++) h += c ? tdFr('k') : td('', 'k'); h += '<td class="x" colspan="9"></td></tr>'; }
    h += '<tr class="uer">'; for (var c2 = 0; c2 < W; c2++) h += c2 ? tdFr('k uw ob') : td('', 'k uw'); h += '<td class="x" colspan="9"></td></tr>';
    h += '<tr>'; for (var c3 = 0; c3 < W; c3++) { var j3 = c3 - (W - lr); h += j3 >= 0 ? tdIn(Rs[j3], lr - 1 - j3, 'k ln dl') : td('', 'k' + (c3 >= 1 ? ' ln' : '')); }
    return h + '<td class="x" colspan="9"></td></tr></table>';
  }
  function karoDiv(dd, dv) {
    var D = String(dd), W = D.length + 1, Q = String(Math.floor(dd / dv));
    var h = '<table class="kgr"><tr>' + td('', 'k') + D.split('').map(function (c) { return td(c, 'k pr'); }).join('') + td(':', 'sy') + td(dv, 'k pr') + td('=', 'sy') +
      Q.split('').map(function (c, j) { return tdIn(c, j, 'rb'); }).join('') + '</tr>';
    divRows(dd, dv).rows.forEach(function (r) {
      h += '<tr class="ltr">'; for (var c = 0; c < W; c++) { var ul = (r._ || []).indexOf(c) >= 0 ? ' ul' : ''; h += r[c] === '–' ? td('–', 'k' + ul) : tdFr('k' + ul); }
      h += '<td class="x" colspan="9"></td></tr>';
    });
    return h + '</table>';
  }
  function karoItem(it, body, sol, tip) {
    it.kind = 'inp'; it.head = S('Rechne schriftlich im Karo-Feld.'); it.body = body; it.sol = sol; it.tip = tip;
    delete it.choices; delete it.after; return it;
  }
  var TADD = S('Beginne rechts bei den Einern. Ist eine Summe größer als 9, schreibe den Übertrag klein in die graue Zeile.');
  var TSUB = S('Ergänze von unten nach oben. Beginne rechts bei den Einern. Musst du über 10 ergänzen, schreibe den Übertrag 1 klein in die graue Zeile.');
  var TMUL = S('Beginne hinten bei den Einern. Die Zahl im Sinn kannst du klein darüber schreiben.');
  var TMUL2 = S('Zehner zuerst: Die erste Zeile endet unter der Zehnerziffer. Die zweite Zeile rückt eine Stelle nach rechts. Addiere am Schluss beide Zeilen.');
  var TDIV = S('Beginne vorne. Wie oft passt die Zahl hinein? Multipliziere, subtrahiere, ziehe die nächste Ziffer herunter.');

  // ------------------------------------------------------------ Natürliche Zahlen
  wrapGen('runden', function (set) { return set.map(function (it, k) { return k % 2 ? asInp(it, '≈') : it; }); });
  wrapGen('zahlwort', function (set) {
    return set.map(function (it, k) {
      if (k % 3 !== 1) return it;
      var s = String(it.ans), h = '<table class="stt"><tr>', d = '<tr class="ltr">';
      for (var r = 5; r >= 0; r--) { h += '<th>' + PK[r] + '</th>'; var j = s.length - 1 - r; d += j >= 0 ? tdIn(s[j], 5 - r) : '<td class="in" data-a="" data-e="1" data-o="' + (5 - r) + '"></td>'; }
      it.kind = 'inp'; it.head = S('Schreibe die Zahl in die Stellenwerttafel.');
      it.body = it.body + '<div class="stw">' + h + '</tr>' + d + '</tr></table></div>';
      it.tip = S('Suche zuerst das Wort „tausend“. Die Zahl davor gehört zu T, ZT und HT. Die Zahl danach gehört zu H, Z und E. Steht bei einer Stelle nichts, schreibe 0. Ganz vorne bleiben leere Felder frei.');
      delete it.choices; return it;
    });
  });
  wrapGen('wert', function (set) { return set.map(function (it, k) { return k % 3 === 2 ? asInp(it) : it; }); });
  wrapGen('nachbar', function (set) { return mix(set); });
  wrapGen('zstrahl', function (set) { var n = 0; return set.map(function (it) { if (it.kind) return it; n++; return n % 2 === 0 ? asInp(it) : it; }); });

  // ------------------------------------------------------------ Addition und Subtraktion
  function eqHtml(parts, blue) { return parts.map(function (p, j) { return j === blue ? '<b class="nx">' + p + '</b>' : p; }).join(' '); }
  wrapGen('begriffe', function (set) {
    var a = R(12, 68), b = R(11, 99 - a), c = R(40, 99), d = R(11, c - 10);
    var L4 = [[eqHtml([a, '+', b, '=', a + b], 4), 'Summe'], [eqHtml([c, '–', d, '=', c - d], 0), 'Minuend'], [eqHtml([c, '–', d, '=', c - d], 2), 'Subtrahend'], [eqHtml([c, '–', d, '=', c - d], 4), 'Differenz']];
    set.splice(4, 1, { kind: 'match', mcls: 'eq', head: S('Wie heißt die blaue Zahl? Verbinde.'),
      left: L4.map(function (x, k) { return { h: '<span class="eqc">' + x[0] + '</span>', k: x[1] }; }), right: shuffle(L4.map(function (x) { return { h: S(x[1]), k: x[1] }; })),
      why: S('Plus: Summand + Summand = Summe. Minus: Minuend – Subtrahend = Differenz.') });
    return set;
  });
  wrapGen('kopf', function (set) { return mix(set); });
  wrapGen('luecke', function (set) { return mix(set, '', 1); });
  wrapGen('add', function (set) {
    return [0, 1, 3, 5, 7, 9].map(function (k) { var it = set[k], q = it.q; return karoItem(it, '<div class="card sgw kin">' + karoAdd(q.ns, '+', q.nc) + '</div>', '<div class="sgw">' + gridHtml(q.ns, '+', q.nc, true) + '</div>', TADD); });
  });
  wrapGen('sub', function (set) {
    return [0, 1, 3, 4, 6, 7].map(function (k) { var it = set[k], q = it.q; return karoItem(it, '<div class="card sgw kin">' + karoAdd(q.ns, '–', 3) + '</div>', '<div class="sgw">' + gridHtml(q.ns, '–', 3, true) + '</div>', TSUB); });
  });
  wrapGen('ueb', function (set) { var n = 0; return set.map(function (it) { if (it.cols !== 3) return it; n++; return n % 2 === 0 ? asInp(it, 'Ü:') : it; }); });
  wrapGen('klammern', function (set) { return mix(set); });

  // ------------------------------------------------------------ Multiplikation und Division
  wrapGen('mdbegriffe', function (set) {
    var a = R(3, 9), b = R(3, 9), c = R(3, 9) * R(3, 9), dv = R(3, 9), dd = dv * R(3, 9);
    var L4 = [[eqHtml([a, MP, b, '=', a * b], 4), 'Produkt'], [eqHtml([dd, ':', dv, '=', dd / dv], 0), 'Dividend'], [eqHtml([dd, ':', dv, '=', dd / dv], 2), 'Divisor'], [eqHtml([dd, ':', dv, '=', dd / dv], 4), 'Quotient']];
    set.splice(4, 1, { kind: 'match', mcls: 'eq', head: S('Wie heißt die blaue Zahl? Verbinde.'),
      left: L4.map(function (x) { return { h: '<span class="eqc">' + x[0] + '</span>', k: x[1] }; }), right: shuffle(L4.map(function (x) { return { h: S(x[1]), k: x[1] }; })),
      why: S('Mal: Faktor · Faktor = Produkt. Geteilt: Dividend : Divisor = Quotient.') });
    return set;
  });
  wrapGen('einmaleins', function (set) {
    var used = {}, P = [];
    while (P.length < 4) { var x = R(3, 9), y = R(3, 9); if (!used[x * y]) { used[x * y] = 1; P.push([x, y]); } }
    set = mix(set);
    set.splice(5, 1, { kind: 'match', mcls: 'eq', head: S('Verbinde jede Aufgabe mit ihrem Ergebnis.'),
      left: P.map(function (p) { return { h: p[0] + ' ' + MP + ' ' + p[1], k: p[0] * p[1] }; }), right: shuffle(P.map(function (p) { return { h: String(p[0] * p[1]), k: p[0] * p[1] }; })),
      why: S(P.map(function (p) { return p[0] + ' · ' + p[1] + ' = ' + p[0] * p[1]; }).join('; ') + '.') });
    return set;
  });
  wrapGen('mdluecke', function (set) { return mix(set, '', 1); });
  wrapGen('regeln', function (set) { return mix(set); });
  wrapGen('mdueb', function (set) { var n = 0; return set.map(function (it) { if (it.cols !== 3) return it; n++; return n % 2 === 0 ? asInp(it, 'Ü:') : it; }); });
  wrapGen('halb', function (set) { return mix(set); });
  wrapGen('mul1', function (set) {
    return [0, 2, 3, 5, 7, 9].map(function (k) { var it = set[k], q = it.q; return karoItem(it, '<div class="card kgw kin">' + karoMul(q.a, q.b) + '</div>', '<div class="kgw">' + kgMul(q.a, q.b, true) + '</div>', TMUL); });
  });
  wrapGen('mul2', function (set) {
    return [0, 2, 3, 5, 7, 9].map(function (k) { var it = set[k], q = it.q; return karoItem(it, '<div class="card kgw kin">' + karoMul(q.a, q.b) + '</div>', '<div class="kgw">' + kgMul(q.a, q.b, true) + '</div>', TMUL2); });
  });
  wrapGen('div', function (set) {
    return [0, 1, 4, 5, 6, 8].map(function (k) { var it = set[k], q = it.q; return karoItem(it, '<div class="card kgw kin">' + karoDiv(q.dd, q.dv) + '</div>', '<div class="kgw">' + kgDiv(q.dd, q.dv, true) + '</div>', TDIV); });
  });
  wrapGen('mdsach', function (set) { return mix(set); });

  // ------------------------------------------------------------ Umfang und Flächeninhalt
  wrapGen('ufurechnen', function (set) { return mix(set); });
  wrapGen('ufarechnen', function (set) { return mix(set); });
  wrapGen('ufsach', function (set) { return mix(set); });

  // ------------------------------------------------------------ Größen
  function eurCt(it, ct) {   // Antwort in € und ct: zwei Felder
    it.kind = 'inp'; delete it.choices;
    var e = Math.floor(ct / 100), c = ct % 100;
    it.body += '<div class="ninw">' + nin(e, 'sm') + '<span>€</span>' + nin(c, 'sm') + '<span>ct</span></div>';
    return it;
  }
  function geldItem(ct, komma) {
    var lab = komma ? gKomma(ct) : gEuro(ct), g = greedy(ct);
    return { kind: 'geld', head: S('Lege ' + lab + '. Tippe die Münzen und Scheine an.'), body: komma ? big(lab) : '', ans: ct, vals: GVALS.slice(1),
      tip: S('Lege zuerst die Euro: Scheine und Euro-Münzen. Lege dann die Cent. Eine Münze nimmst du wieder weg, wenn du sie unten antippst.'),
      why: S('Zum Beispiel: ' + g.map(gEuro).join(' + ') + '.') };
  }
  wrapGen('grgeld', function (set) {
    set[1] = geldItem(R(2, 9) * 100 + one([15, 35, 45, 60, 85]), false);
    set[2] = geldItem(R(1, 8) * 100 + one([25, 49, 75, 90]) + one([0, 1000]), true);
    set = set.map(function (it) {
      if (it.kind) return it;
      if (/= \? ct/.test(it.body)) return asInp(it);
      return it;
    });
    var last = set[set.length - 1];
    if (last && !last.kind && /^\d+$/.test(String(last.ans))) eurCt(last, +last.ans);
    return set;
  });
  function ordItem(head, vals, lab, why) {   // vals in der kleinsten Einheit (verschieden)
    return { kind: 'order', head: S(head), nums: shuffle(vals.slice()), ans: vals.slice().sort(function (a, b) { return a - b; }), lab: lab, why: S(why) };
  }
  function lastHead(set, w) { for (var k = set.length - 1; k >= 0; k--) if (!set[k].kind && String(set[k].head).replace(/<[^>]+>/g, '').indexOf(w) >= 0) return k; return -1; }
  wrapGen('grlaengen', function (set) {
    var mm = R(31, 89), c1 = R(2, 9), c2 = R(12, 95), m1 = R(1, 3), c3 = R(1, 9) * 10;
    var v = [mm, c1 * 10, c2 * 10, m1 * 1000 + c3 * 10], lab = {};
    lab[v[0]] = v[0] + NB + 'mm'; lab[v[1]] = c1 + NB + 'cm'; lab[v[2]] = c2 + NB + 'cm'; lab[v[3]] = m1 + NB + 'm ' + c3 + NB + 'cm';
    var k = lastHead(set, 'Einheit');
    if (uniq(v).length === 4 && k >= 0) set.splice(k, 1, ordItem('Ordne die Längen. Beginne mit der kürzesten.', v, lab,
      'Wandle alles in mm um: ' + v.slice().sort(function (x, y) { return x - y; }).map(function (x) { return lab[x] + ' = ' + fmt(x) + ' mm'; }).join('; ') + '.'));
    return set;
  });
  wrapGen('grlumrechnen', function (set) { return mix(set); });
  wrapGen('grlrechnen', function (set) { return mix(set); });
  wrapGen('grmassen', function (set) {
    set = mix(set);
    var g1 = R(2, 9) * 100, k1 = R(2, 4), g2 = R(11, 99) * 10, k2 = k1 * 1000 + R(1, 9) * 100;
    var v = uniq([g1, k1 * 1000, g2, k2]);
    if (v.length === 4) {
      var lab = {}; lab[g1] = fmt(g1) + NB + 'g'; lab[k1 * 1000] = k1 + NB + 'kg'; lab[g2] = fmt(g2) + NB + 'g'; lab[k2] = k1 + NB + 'kg ' + (k2 - k1 * 1000) + NB + 'g';
      var kk = lastHead(set, 'Einheit'); if (kk >= 0) set.splice(kk, 1, ordItem('Ordne. Beginne mit dem leichtesten.', v, lab, 'Wandle alles in g um: 1 kg = 1 000 g. ' + v.slice().sort(function (a, b) { return a - b; }).map(function (x) { return fmt(x) + ' g'; }).join(' < ') + '.'));
    }
    return set;
  });
  wrapGen('grzeit', function (set) { return mix(set); });
  wrapGen('grsach', function (set) { return mix(set); });


  // ------------------------------------------------------------ Uhr stellen: Zeiger ziehen (großer Zeiger in 5-Minuten-Schritten)
  function uhrTask(it) {
    var h = 12, m = 0, fin = false, face = gClock(null, 0), drag = null, AC2 = AC;
    function hands(col) {
      var ah = ((h % 12) * 30 + m * .5) * Math.PI / 180, am = m * 6 * Math.PI / 180, c = 140, r = 128;
      return '<g class="uhh"><line x1="140" y1="140" x2="' + f1(c + r * .5 * Math.sin(ah)) + '" y2="' + f1(c - r * .5 * Math.cos(ah)) + '" stroke="' + (col || INK) + '" stroke-width="13" stroke-linecap="round"/></g>' +
        '<g class="uhm"><line x1="140" y1="140" x2="' + f1(c + r * .8 * Math.sin(am)) + '" y2="' + f1(c - r * .8 * Math.cos(am)) + '" stroke="' + (col || AC2) + '" stroke-width="7" stroke-linecap="round"/></g>' + dt(c, c, 9);
    }
    app.innerHTML = head(it) + '<div class="card gsw"><svg class="gsv uclk" id="uc" viewBox="0 0 280 280" style="max-width:320px;margin:0 auto">' + face + '<g id="uh">' + hands() + '</g></svg></div>' +
      '<button class="btn pri gok" id="gok" type="button">' + L.icOk + '<span>' + L.check + '</span></button><div id="sol"></div><div id="fb"></div>';
    var sv = document.getElementById('uc');
    function ang(e) { var b = sv.getBoundingClientRect(), x = (e.clientX - b.left) / b.width * 280 - 140, y = (e.clientY - b.top) / b.height * 280 - 140; return (Math.atan2(x, -y) * 180 / Math.PI + 360) % 360; }
    function setTo(e) {
      var a = ang(e);
      if (drag === 'm') m = Math.round(a / 30) * 5 % 60;
      else { var hh = Math.round((a - m * .5) / 30); h = ((hh % 12) + 12) % 12 || 12; }
      document.getElementById('uh').innerHTML = hands();
    }
    sv.addEventListener('pointerdown', function (e) {
      if (fin) return;
      var a = ang(e), am = m * 6, ah = ((h % 12) * 30 + m * .5), b = sv.getBoundingClientRect();
      var rr = Math.hypot((e.clientX - b.left) / b.width * 280 - 140, (e.clientY - b.top) / b.height * 280 - 140);
      function d(x, y) { var t = Math.abs(x - y) % 360; return Math.min(t, 360 - t); }
      var da = d(a, am), dh = d(a, ah);   // liegen die Zeiger übereinander, entscheidet der Abstand zur Mitte: innen der kleine, außen der große Zeiger
      drag = Math.abs(da - dh) < 25 ? (rr < 78 ? 'h' : 'm') : (da < dh ? 'm' : 'h');
      sv.setPointerCapture(e.pointerId); setTo(e); e.preventDefault();
    });
    sv.addEventListener('pointermove', function (e) { if (drag && !fin) { setTo(e); e.preventDefault(); } });
    sv.addEventListener('pointerup', function () { drag = null; });
    sv.addEventListener('pointercancel', function () { drag = null; });
    function check() {
      fin = true; var good = h % 12 === it.ans[0] % 12 && m === it.ans[1];
      document.getElementById('uh').innerHTML = hands(good ? OKC : NOC);
      document.getElementById('gok').disabled = true;
      if (!good) document.getElementById('sol').innerHTML = '<div class="card solc"><p class="solt">' + L.icEye + '<span>' + L.sol + '</span></p><div class="gsw">' + gClock(it.ans[0], it.ans[1]) + '</div></div>';
      feedback(good, it.why);
    }
    document.getElementById('gok').onclick = check;
    it.auto = function (good) { h = it.ans[0]; m = good ? it.ans[1] : (it.ans[1] + 5) % 60; check(); };
    top();
  }
  wrapGen('gruhr', function (set) {
    [1, 3].forEach(function (k) {
      var h = R(1, 11), mm = one([0, 15, 30, 45, 10, 20, 40, 50]);
      set[k] = { kind: 'uhr', head: S('Stelle die Uhr auf ' + hm(h, mm) + '. Ziehe die Zeiger.'), ans: [h, mm],
        tip: S('Ziehe zuerst den großen Zeiger auf die Minuten: Bei 30 Minuten steht er auf der 6. Dann den kleinen Zeiger auf die Stunde.'),
        why: S('Der große Zeiger zeigt ' + mm + ' Minuten' + (mm ? ': Er steht auf der ' + (mm / 5) + '.' : ': Er steht oben auf der 12.') + ' Der kleine Zeiger zeigt die ' + h + '.' + (mm >= 30 ? ' Nach halb steht er schon fast bei der ' + (h % 12 + 1) + '.' : '')) };
    });
    return set;
  });

  // ============================================================ Englisch: Wörter der Wörterliste hören und antippen (Daten aus der Seite)
  var AUD = null;
  function say(url) { try { if (AUD) AUD.pause(); AUD = new Audio(url); var pr = AUD.play(); if (pr && pr.catch) pr.catch(function () {}); } catch (e) {} }
  function vPlay(w) { return '<div class="vpl"><button class="btn vlb" type="button" data-a="' + D.base + w.id + '.mp3">' + L.icSpeaker + '<span>' + L.listen + '</span></button></div>'; }
  function vPic(w) {
    if (w.img) return '<img src="' + D.base + w.id + '.jpg" alt="">';
    if (w.num) return '<span class="vnum">' + w.num + '</span>';
    if (w.col) return '<span class="vcol" style="background:' + w.col + '"></span>';
    if (w.ic) return '<span class="vic">' + w.ic + '</span>';
    return '';
  }
  function vHas(w) { return !!(w.img || w.num || w.col || w.ic); }
  function wire(it) { it.init = function () { [].slice.call(app.querySelectorAll('.vlb')).forEach(function (b) { b.onclick = function () { say(b.getAttribute('data-a')); }; }); if (it.auto1) say(D.base + it.auto1 + '.mp3'); }; return it; }
  function EH(en, de) { return '<b class="ten">' + en + '</b> <span class="tde">' + de + '</span>'; }
  GEN.vok = function () {
    var W = D.words.slice(), set = [], pics = W.filter(vHas), N = W.length;
    function others(w, pool, k) { return shuffle(pool.filter(function (x) { return x.id !== w.id && x.de !== w.de && x.en !== w.en; })).slice(0, k); }
    // Wörter reihum (jede Aufgabenart nimmt alle Wörter einmal, bevor sich eins wiederholt; nie zweimal hintereinander dasselbe)
    function cyc() { var q = [], last = null; return function () { if (!q.length) { q = shuffle(W.slice()); if (q[q.length - 1] === last && q.length > 1) q.unshift(q.pop()); } last = q.pop(); return last; }; }
    var nA = cyc(), nB = cyc(), nC = cyc();
    function tA() {   // hören → Bild (oder deutsches Wort) antippen
      var w = nA(), usePic = vHas(w) && pics.length >= 3, pool = usePic ? pics : W, ch = [w].concat(others(w, pool, 2));
      var lng = ch.some(function (x) { return x.de.length > 12; });
      return wire({ head: EH('Listen and tap.', 'Höre zu. Tippe an.'), body: vPlay(w), auto1: w.id, cols: usePic ? 3 : (lng ? 1 : 3), imgc: usePic, ans: w.id,
        choices: shuffle(ch).map(function (x) { return { v: x.id, h: usePic ? vPic(x) : esc(x.de) }; }),
        why: '<b>' + esc(w.en) + '</b> – ' + esc(w.de) });
    }
    function tB() {   // hören → englisches Wort antippen
      var w = nB(), ch = [w].concat(others(w, W, 2));
      return wire({ head: EH('Listen. Which word is it?', 'Höre zu. Welches Wort ist es?'), body: vPlay(w), auto1: w.id, cols: 1, ans: w.id,
        choices: shuffle(ch).map(function (x) { return { v: x.id, h: '<span class="ven">' + esc(x.en) + '</span>' }; }),
        why: '<b>' + esc(w.en) + '</b> – ' + esc(w.de) });
    }
    function tC() {   // lesen → deutsches Wort antippen
      var r = nC(), rc = [r].concat(others(r, W, 2));
      return wire({ head: EH('Read and tap.', 'Lies. Tippe an.'), body: '<div class="card cmpq sm ven">' + esc(r.en) + '</div>' + vPlay(r), cols: 1, ans: r.id,
        choices: shuffle(rc).map(function (x) { return { v: x.id, h: esc(x.de) }; }), why: '<b>' + esc(r.en) + '</b> – ' + esc(r.de) });
    }
    function tM() {
      var M = []; shuffle(W.slice()).forEach(function (x) { if (M.length < 4 && !M.some(function (y) { return y.de === x.de || y.en === x.en; })) M.push(x); });
      return { kind: 'match', mcls: 'eq vk', head: EH('Match.', 'Verbinde Englisch und Deutsch.'),
        left: M.map(function (x) { return { h: esc(x.en), k: x.id }; }), right: shuffle(M.map(function (x) { return { h: esc(x.de), k: x.id }; })),
        why: M.map(function (x) { return '<b>' + esc(x.en) + '</b> – ' + esc(x.de); }).join('; ') };
    }
    [0, 1].forEach(function () {   // zweimal derselbe Aufbau wie früher: 5 × hören und antippen, 2 × Wort wählen, 2 × lesen, 1 × verbinden
      for (var k = 0; k < 5; k++) set.push(tA());
      set.push(tB(), tB(), tC(), tC(), tM());
    });
    return set;
  };

  // ============================================================ Deutsch: Aufgaben aus einer Sammlung (Seitendaten), Wörter oder Satzglieder antippen
  var MKP = { n: ['Nomen', 'Nomen'], v: ['Verb', 'Verben'], a: ['Adjektiv', 'Adjektive'], b: ['Subjekt', 'Subjekt'], r: ['Prädikat', 'Prädikat'], g: ['Akkusativobjekt', 'Akkusativobjekt'], o: ['Dativobjekt', 'Dativobjekt'] };
  function cap1(t) { return t.charAt(0).toUpperCase() + t.slice(1); }
  function low1(t) { return t.charAt(0).toLowerCase() + t.slice(1); }
  function parseMark(s) {
    var re = /(\*?)\{([^}]*)\}|(\*?)([A-Za-zÄÖÜäöüß\-]+)|([^A-Za-zÄÖÜäöüß*{]+)/g, m, out = [];
    while ((m = re.exec(s))) {
      if (m[5] !== undefined) out.push({ sep: m[5] });
      else if (m[2] !== undefined) out.push({ w: m[2], t: !!m[1] });
      else out.push({ w: m[4], t: !!m[3] });
    }
    return out;
  }
  function markTask(it) {
    var T = parseMark(it.s), sel = T.map(function () { return false; }), fin = false, gk = it.m === 'gk';
    function shown(x, k) { if (!gk) return esc(x.w); return esc(sel[k] ? cap1(x.w) : (x.t ? low1(x.w) : x.w)); }
    function draw() {
      app.innerHTML = head(it) + '<div class="card mkw m-' + it.m + '">' + T.map(function (x, k) {
        if (x.sep !== undefined) return '<span class="mks">' + esc(x.sep) + '</span>';
        var c = 'mk' + (sel[k] ? ' on' : '');
        if (fin) c += x.t && sel[k] ? ' mok' : x.t ? ' mmiss' : sel[k] ? ' mno' : '';
        return '<button class="' + c + '" type="button" data-k="' + k + '"' + (fin ? ' disabled' : '') + '>' + (fin && x.t && gk ? esc(cap1(x.w)) : shown(x, k)) + '</button>';
      }).join('') + '</div><button class="btn pri gok" id="gok" type="button"' + (fin || !sel.some(Boolean) ? ' disabled' : '') + '>' + L.icOk + '<span>' + L.check + '</span></button><div id="fb"></div>';
      if (fin) return;
      [].slice.call(app.querySelectorAll('.mk')).forEach(function (b) { b.onclick = function () { var k = +b.getAttribute('data-k'); sel[k] = !sel[k]; draw(); }; });
      document.getElementById('gok').onclick = check;
    }
    function check() {
      fin = true; var good = T.every(function (x, k) { return x.sep !== undefined || !!x.t === sel[k]; });
      var tg = T.filter(function (x) { return x.t; }).map(function (x) { return gk ? cap1(x.w) : x.w; });
      var nm = MKP[it.m] ? MKP[it.m][tg.length > 1 ? 1 : 0] + ': ' : 'Groß: ';
      draw(); feedback(good, (it.why ? it.why + ' ' : '') + nm + tg.map(esc).join(', ') + '.');
    }
    it.auto = function (good) { T.forEach(function (x, k) { sel[k] = !!x.t; }); if (!good) { for (var k = 0; k < T.length; k++) if (T[k].w && !T[k].t) { sel[k] = true; break; } } check(); };
    draw(); top();
  }
  // Sammlung → Aufgaben: zufällige Auswahl (bei „Neue Aufgaben“ eine andere Mischung)
  GEN.bank = function () {
    var B = shuffle(D.bank.slice()), n = Math.min(D.n || 10, B.length);
    var pick = B.slice(0, n);
    if (D.keep) pick.sort(function (a, b) { return D.bank.indexOf(a) - D.bank.indexOf(b); });
    return pick.map(function (x) {
      var h = x.h || D.h[x.k] || '', besser = x.k === 'mc' && window.Formate && passend(x, h); if (besser) return besser;
      if (x.k === 'mark') return { kind: 'mark', head: esc(h), m: x.m, s: x.s, why: x.why ? esc(x.why) : '', tip: x.tip ? esc(x.tip) : '' };
      if (x.k === 'mc') { var ch = x.o.map(function (o, j) { return { v: String(j), h: esc(o) }; }), a = x.a || 0;
        return { head: esc(h), body: x.q ? '<div class="card dq">' + x.q + '</div>' : '', cols: x.cols || (x.o.some(function (o) { return o.length > 9; }) ? 1 : x.o.length), ans: String(a),
          choices: x.fix ? ch : shuffle(ch), why: x.why ? esc(x.why) : '<b>' + esc(x.o[a]) + '</b>', tip: x.tip ? esc(x.tip) : '' }; }
      if (x.k === 'sort') return { kind: 'sort', scls: 'txt', head: esc(h), cats: x.cats.map(function (c) { return { v: c[0], h: esc(c[1]) }; }),
        items: shuffle(x.it.map(function (y) { return { h: '<span>' + esc(y[0]) + '</span>', c: y[1] }; })), why: esc(x.why || '') };
      if (x.k === 'match') return { kind: 'match', mcls: 'eq vk', head: esc(h), left: x.p.map(function (y, j) { return { h: esc(y[0]), k: j }; }),
        right: shuffle(x.p.map(function (y, j) { return { h: esc(y[1]), k: j }; })), why: esc(x.why || x.p.map(function (y) { return y[0] + ' – ' + y[1]; }).join('; ')) };
      if (x.k === 'order') { var lab = {}; x.w.forEach(function (w, j) { lab[j] = esc(w); });
        return { kind: 'order', head: esc(h), nums: shuffle(x.w.map(function (w, j) { return j; })), ans: x.w.map(function (w, j) { return j; }), lab: lab, sep: ' ', why: esc(x.why || x.w.join(' ')) }; }
      return null;
    }).filter(Boolean);
  };
  // ============================================================ Teiler und Vielfache (6. Schuljahr): Vielfache, Teiler, Teilbarkeitsregeln, Primzahlen, kgV, ggT
  // Mehrfachauswahl: Zahlenfeld, alle passenden Zahlen antippen, dann „Prüfen“
  function pickTask(it) {
    var sel = {}, fin = false;
    function any() { return Object.keys(sel).some(function (k) { return sel[k]; }); }
    function draw() {
      app.innerHTML = head(it) + (it.body || '') + '<div class="pkg c' + (it.cols || 5) + '">' + it.nums.map(function (n) {
        var c = 'pkb' + (sel[n] ? ' on' : '');
        if (fin) c += it.ans.indexOf(n) >= 0 ? (sel[n] ? ' pok' : ' pmiss') : (sel[n] ? ' pno' : '');
        return '<button class="' + c + '" type="button" data-n="' + n + '"' + (fin ? ' disabled' : '') + '>' + fmt(n) + '</button>';
      }).join('') + '</div><button class="btn pri gok" id="gok" type="button"' + (fin || !any() ? ' disabled' : '') + '>' + L.icOk + '<span>' + L.check + '</span></button><div id="fb"></div>';
      if (fin) return;
      [].slice.call(app.querySelectorAll('.pkb')).forEach(function (b) { b.onclick = function () { var n = +b.getAttribute('data-n'); sel[n] = !sel[n]; draw(); }; });
      document.getElementById('gok').onclick = check;
    }
    function check() {
      fin = true;
      var good = it.nums.every(function (n) { return !!sel[n] === (it.ans.indexOf(n) >= 0); });
      draw(); feedback(good, it.why);
    }
    it.auto = function (good) { sel = {}; it.ans.forEach(function (n) { sel[n] = true; }); if (!good) sel[it.ans[0]] = false; check(); };
    draw(); top();
  }
  function tvMul(n, k) { var o = []; for (var j = 1; j <= (k || 6); j++) o.push(n * j); return o; }
  function tvDiv(n) { var o = []; for (var d = 1; d <= n; d++) if (n % d === 0) o.push(d); return o; }
  function tvPrime(n) { return tvDiv(n).length === 2; }
  function tvKgv(a, b) { for (var m = Math.max(a, b); ; m++) if (m % a === 0 && m % b === 0) return m; }
  function tvGgt(a, b) { while (b) { var t = a % b; a = b; b = t; } return a; }
  function tvL(vals, dots) { return vals.map(fmt).join('; ') + (dots ? ' …' : ''); }
  function tvList(lab, vals, dots, ring) {
    return '<p class="tvr"><b>' + S(lab) + '</b> ' + vals.map(function (v) { return ring && ring.indexOf(v) >= 0 ? '<b class="tvg">' + fmt(v) + '</b>' : fmt(v); }).join('; ') + (dots ? ' …' : '') + '</p>';
  }
  var JN = [{ v: 'j', h: S('Ja') }, { v: 'n', h: S('Nein') }];
  function jn(head, body, yes, why) { return { head: S(head), body: body || '', choices: JN, cols: 2, ans: yes ? 'j' : 'n', why: S(why) }; }
  function ldig(n) { var s = String(n); return '<div class="card cmpq"><span>' + fmt(n).slice(0, -1) + '<span class="nx">' + s.slice(-1) + '</span></span></div>'; }

  GEN.tvviel = function () {
    var plan = shuffle(['p', 'f', 'q', 'l', 'p', 'f', 'q', 'l', 'f', 'l']), Q = '<b class="qb" id="qb">?</b>';
    function setq(it, ans) { it.after = function () { var q = document.getElementById('qb'); if (q) { q.textContent = ans; q.classList.add('set'); } }; return it; }
    return mix(plan.map(function (t) {
      var n = R(3, 9);
      if (t === 'p') {
        var m = shuffle(tvMul(n, Math.floor(60 / n))).slice(0, 4), pool = [];
        while (pool.length < 6) { var z = R(2, 60); if (z % n && pool.indexOf(z) < 0) pool.push(z); }
        var all = m.concat(pool).sort(function (a, b) { return a - b; });
        return { kind: 'pick', head: S('Tippe alle Vielfachen von ' + n + ' an.'), nums: all, ans: m, cols: 5,
          why: S('Vielfache von ' + n + ' hier: ' + tvL(m.sort(function (a, b) { return a - b; })) + '. Sie kommen in der Einmaleinsreihe von ' + n + ' vor.') };
      }
      if (t === 'f') {
        var g = R(2, 4), v = tvMul(n, g + 1), ans = v[g];
        return setq({ head: S('Wie geht die Reihe weiter?'), body: '<div class="card cmpq"><span>' + tvL(v.slice(0, g)) + '; ' + Q + ' …</span></div>', choices: nums(three(ans, [ans + 1, ans + n, ans - 1])), ans: ans, cols: 3,
          why: S('Du rechnest immer ' + n + ' dazu: ' + v[g - 1] + ' + ' + n + ' = ' + ans + '.') }, ans);
      }
      if (t === 'q') {
        var yes = Math.random() < .5, k = R(3, 9), a = yes ? n * k : n * k + R(1, n - 1);
        return jn('Ist ' + a + ' ein Vielfaches von ' + n + '?', '', yes, yes ? k + ' · ' + n + ' = ' + a + '. Also ist ' + a + ' ein Vielfaches von ' + n + '.'
          : a + ' kommt in der Einmaleinsreihe von ' + n + ' nicht vor: ' + Math.floor(a / n) * n + ' und ' + (Math.floor(a / n) + 1) * n + ' liegen daneben.');
      }
      // Lücke mitten in der Reihe (statt „das 5. Vielfache“: das verstehen die Kinder nicht)
      var len = R(5, 6), vv = tvMul(n, len), gi = R(1, len - 2), an = vv[gi];
      return setq({ head: S('Welche Zahl fehlt in der Reihe?'), body: '<div class="card cmpq"><span>' + vv.map(function (x, k) { return k === gi ? Q : fmt(x); }).join('; ') + ' …</span></div>',
        choices: nums(three(an, [an + 1, an - 1, an + n])), ans: an, cols: 3,
        why: S('Die Reihe geht immer ' + n + ' weiter: ' + vv[gi - 1] + ' + ' + n + ' = ' + an + '.') }, an);
    }));
  };

  GEN.tvteiler = function () {
    var plan = shuffle(['p', 'q', 'm', 'c', 'p', 'q', 'm', 'q', 'm', 'c']);
    return mix(plan.map(function (t) {
      var n = one([12, 15, 16, 18, 20, 24]), d = tvDiv(n);
      if (t === 'p') {
        var all = []; for (var k = 1; k <= n; k++) all.push(k);
        return { kind: 'pick', head: S('Tippe alle Teiler von ' + n + ' an.'), nums: all, ans: d, cols: 6, why: S('Teiler von ' + n + ': ' + tvL(d) + '.') };
      }
      if (t === 'q') {
        var b = R(2, 9), yes = n % b === 0;
        return jn('Ist ' + b + ' ein Teiler von ' + n + '?', '', yes, yes ? n + ' : ' + b + ' = ' + n / b + '. Das geht ohne Rest auf.'
          : n + ' : ' + b + ' geht nicht ohne Rest auf. ' + b + ' ist kein Teiler von ' + n + '.');
      }
      if (t === 'm') {
        var a = one(d.filter(function (x) { return x > 1 && x < n && x * x !== n; })), Q = '<b class="qb" id="qb">?</b>', ans = n / a;
        var it = { head: S('Welche Zahl fehlt?'), body: eqCard([a, '·', Q, '=', n]), choices: nums(three(ans, [ans + 1, ans - 1, n - a])), ans: ans, cols: 3,
          why: S(a + ' · ' + ans + ' = ' + n + '. Also sind ' + a + ' und ' + ans + ' Teiler von ' + n + '.') };
        it.after = function () { var q = document.getElementById('qb'); q.textContent = ans; q.classList.add('set'); };
        return it;
      }
      return { head: S('Wie viele Teiler hat ' + n + '?'), body: '', choices: nums(three(d.length, [d.length - 1, d.length + 1, d.length - 2])), ans: d.length, cols: 3,
        why: S('Teiler von ' + n + ': ' + tvL(d) + '. Das sind ' + d.length + ' Teiler.') };
    }));
  };

  GEN.tvregeln = function () {
    var plan = shuffle(['d2', 'd5', 'd10', 'w', 'p', 'g', 'd2', 'd5', 'd10', 'w']);
    return plan.map(function (t) {
      if (t[0] === 'd') {
        var dv = +t.slice(1), yes = Math.random() < .5, n;
        do { n = R(12, 999); } while ((n % dv === 0) !== yes);
        var e = n % 10, rule = dv === 2 ? '0, 2, 4, 6 oder 8' : dv === 5 ? '0 oder 5' : '0';
        return jn('Ist die Zahl durch ' + dv + ' teilbar?', ldig(n), yes, 'Die letzte Ziffer ist ' + e + '. Durch ' + dv + ' teilbar: letzte Ziffer ' + rule + '.');
      }
      if (t === 'w') {
        var dv2 = one([2, 5, 10]), good, bad = [];
        do { good = R(20, 999); } while (good % dv2);
        while (bad.length < 2) { var z = R(20, 999); if (z % dv2 && bad.indexOf(z) < 0) bad.push(z); }
        return { head: S('Welche Zahl ist durch ' + dv2 + ' teilbar?'), body: '', choices: nums(shuffle([good].concat(bad))), ans: good, cols: 3,
          why: S(good + ' endet mit ' + good % 10 + '. Durch ' + dv2 + ' teilbar: letzte Ziffer ' + (dv2 === 2 ? '0, 2, 4, 6 oder 8' : dv2 === 5 ? '0 oder 5' : '0') + '.') };
      }
      if (t === 'p') {
        var dv3 = one([2, 5]), all = [];
        while (all.length < 10) { var y = R(10, 199); if (all.indexOf(y) < 0) all.push(y); }
        var ans = all.filter(function (x) { return x % dv3 === 0; });
        if (!ans.length) { all[0] = dv3 * R(5, 30); ans = [all[0]]; }
        all.sort(function (a, b) { return a - b; });
        return { kind: 'pick', head: S('Tippe alle Zahlen an, die durch ' + dv3 + ' teilbar sind.'), nums: all, ans: ans, cols: 5,
          why: S(dv3 === 2 ? 'Durch 2 teilbar: Die letzte Ziffer ist 0, 2, 4, 6 oder 8.' : 'Durch 5 teilbar: Die letzte Ziffer ist 0 oder 5.') };
      }
      var e2 = one([0, 5, 4, 3]), n2 = R(2, 49) * 10 + e2;
      var lab = e2 === 0 ? 'a' : e2 === 5 ? 'b' : e2 === 4 ? 'c' : 'd';
      return { head: S('Durch welche Zahlen ist die Zahl teilbar?'), body: ldig(n2), cols: 1, ans: lab,
        choices: [{ v: 'a', h: S('durch 2, durch 5 und durch 10') }, { v: 'b', h: S('nur durch 5') }, { v: 'c', h: S('nur durch 2') }, { v: 'd', h: S('durch keine davon') }],
        why: S('Die letzte Ziffer ist ' + e2 + '.' + (e2 === 0 ? ' Bei 0 ist die Zahl durch 2, 5 und 10 teilbar.' : '')) };
    });
  };

  GEN.tvprim = function () {
    var plan = shuffle(['y', 'y', 'y', 'p', 'w', 'w', 'n', 'y', 'p', 'w']);
    // jede Zahl nur einmal (sonst kam z. B. „Ist 9 eine Primzahl?“ dreimal)
    var YN = shuffle([2, 3, 4, 5, 7, 9, 11, 13, 15, 17, 19, 21, 23, 25, 27, 29, 31, 33, 35, 37, 39, 41, 43, 45, 47, 49]),
        WP = shuffle([7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47]), NQ = shuffle([3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41]), PS = shuffle([1, 11, 21, 31, 41]);
    return mix(plan.map(function (t) {
      if (t === 'y') {
        var n = YN.pop(), d = tvDiv(n), yes = d.length === 2;
        return jn('Ist ' + n + ' eine Primzahl?', '', yes, 'Teiler von ' + n + ': ' + tvL(d) + '. ' + (yes ? 'Genau zwei Teiler: eine Primzahl.' : 'Mehr als zwei Teiler: keine Primzahl.'));
      }
      if (t === 'p') {
        var s = PS.pop(), all = []; for (var k = s; k < s + 10; k++) all.push(k);
        var ans = all.filter(tvPrime);
        return { kind: 'pick', head: S('Tippe alle Primzahlen an.'), nums: all, ans: ans, cols: 5, why: S('Primzahlen hier: ' + tvL(ans) + '.') };
      }
      if (t === 'w') {
        var p = WP.pop(), bad = [];
        while (bad.length < 2) { var z = R(4, 50); if (!tvPrime(z) && z > 1 && bad.indexOf(z) < 0) bad.push(z); }
        return { head: S('Welche Zahl ist eine Primzahl?'), body: '', choices: shuffle([p].concat(bad)).map(function (v) { return { v: 'x' + v, h: fmt(v) }; }), ans: 'x' + p, cols: 3,   // nicht zum Eintippen (mehrere Primzahlen möglich)
          why: S(p + ' hat nur die Teiler 1 und ' + p + '. ' + bad.map(function (b) { var d2 = tvDiv(b); return b + ' hat auch den Teiler ' + d2[1] + '.'; }).join(' ')) };
      }
      var q = NQ.pop(), nx = q + 1; while (!tvPrime(nx)) nx++;
      return { head: S('Welche Primzahl kommt nach ' + q + '?'), body: '', choices: nums(three(nx, [q + 1, q + 2, nx + 2].filter(function (x) { return x !== nx; }))), ans: nx, cols: 3,
        why: S('Nach ' + q + ' kommt die Primzahl ' + nx + '.') };
    }));
  };

  var KGP = [[2, 3], [2, 5], [3, 4], [4, 6], [3, 5], [4, 5], [6, 8], [5, 10], [6, 9], [2, 7], [3, 6], [4, 10]];
  GEN.tvkgv = function () {
    var plan = shuffle(['k', 'k', 'k', 'c', 'c', 's', 's', 'k', 'c', 's']);
    var SK = [
      function (a, b) { return 'Ein roter Bus fährt alle ' + a + ' Minuten ab, ein grüner Bus alle ' + b + ' Minuten. Gerade fahren beide zusammen ab. Nach wie vielen Minuten fahren sie wieder zusammen ab?'; },
      function (a, b) { return 'Zwei Lampen blinken: die eine alle ' + a + ' Sekunden, die andere alle ' + b + ' Sekunden. Jetzt blinken beide. Nach wie vielen Sekunden blinken sie wieder gleichzeitig?'; },
      function (a, b) { return 'Mia und Ben laufen auf dem Sportplatz Runden. Mia braucht für eine Runde ' + a + ' Minuten, Ben braucht ' + b + ' Minuten. Sie starten zusammen. Nach wie vielen Minuten sind beide wieder zusammen am Start?'; }];
    return mix(plan.map(function (t) {
      var pr = one(KGP), a = pr[0], b = pr[1], k = tvKgv(a, b), va = tvMul(a, Math.max(6, Math.ceil(k / a))), vb = tvMul(b, Math.max(6, Math.ceil(k / b)));
      if (t === 'k') {
        return { head: S('Was ist das kgV von ' + a + ' und ' + b + '?'), body: '<div class="card tvc">' + tvList('Vielfache von ' + a + ':', va, true) + tvList('Vielfache von ' + b + ':', vb, true) + '</div>',
          choices: nums(three(k, [a * b === k ? k + a : a * b, k + a * b, Math.max(a, b)])), ans: k, cols: 3,
          why: S('Die kleinste Zahl in beiden Reihen ist ' + k + '. Das kgV von ' + a + ' und ' + b + ' ist ' + k + '.') };
      }
      if (t === 'c') {
        var m = tvMul(a, 8), com = m.filter(function (x) { return x % b === 0; });
        return { kind: 'pick', head: S('Tippe die gemeinsamen Vielfachen von ' + a + ' und ' + b + ' an.'),
          body: '<div class="card tvc">' + tvList('Vielfache von ' + b + ':', tvMul(b, Math.ceil(8 * a / b)), true) + '</div>', nums: m, ans: com, cols: 4,
          why: S('Diese Zahlen kommen in beiden Reihen vor: ' + tvL(com) + '. Das kleinste gemeinsame Vielfache ist ' + com[0] + '.') };
      }
      return { head: S('Lies genau. Rechne. Was ist die Antwort?'), body: story(one(SK)(a, b)), choices: nums(three(k, [a * b === k ? k + Math.max(a, b) : a * b, a + b, Math.max(a, b)])), ans: k, cols: 3,
        why: S('Gesucht ist das kgV: Vielfache von ' + a + ': ' + tvL(va.slice(0, 6), true) + ' Vielfache von ' + b + ': ' + tvL(vb.slice(0, 6), true) + ' Das kgV ist ' + k + '.') };
    }));
  };

  var GGP = [[8, 12], [12, 18], [10, 15], [9, 12], [16, 24], [12, 16], [6, 9], [20, 30], [14, 21], [15, 20], [18, 24], [6, 15]];
  var GGK = [[12, 16], [10, 15], [12, 15], [9, 12], [8, 12], [12, 14], [10, 14], [14, 7], [12, 9], [15, 10]];   // Mädchen, Jungen: zusammen höchstens 28
  GEN.tvggt = function () {
    var plan = shuffle(['g', 'g', 'g', 'c', 'c', 's', 's', 'w', 'w', 'g']);
    var SG = [
      function (a, b) { return 'Ayla und Mia haben ' + a + ' Äpfel und ' + b + ' Birnen. In jede Tüte kommen gleich viele Äpfel und gleich viele Birnen. Nichts bleibt übrig. Wie viele Tüten können sie höchstens packen?'; },
      function (a, b) { return 'In einer Klasse sind ' + a + ' Mädchen und ' + b + ' Jungen. Die Lehrerin bildet gleich große Gruppen mit gleich vielen Mädchen und gleich vielen Jungen. Wie viele Gruppen kann sie höchstens bilden?'; }];
    var WK = [['Zwei Busse fahren zusammen ab. Wann fahren sie wieder zusammen ab?', 'kgV'], ['Äpfel und Birnen sollen gleich auf Tüten verteilt werden. Wie viele Tüten gibt es höchstens?', 'ggT'],
      ['Zwei Lampen blinken unterschiedlich schnell. Wann blinken sie wieder gleichzeitig?', 'kgV'], ['Zwei Bänder sollen in gleich lange Stücke geschnitten werden, so lang wie möglich. Wie lang ist ein Stück?', 'ggT'],
      ['Mia und Jonas gehen an verschiedenen Tagen schwimmen. Wann sind sie wieder zusammen im Schwimmbad?', 'kgV'], ['Mädchen und Jungen sollen in gleich große Gruppen. Wie viele Gruppen gibt es höchstens?', 'ggT']];
    var wks = shuffle(WK.slice());
    return mix(plan.map(function (t) {
      var pr = one(GGP), a = pr[0], b = pr[1], g = tvGgt(a, b), da = tvDiv(a), db = tvDiv(b);
      if (t === 'g') {
        return { head: S('Was ist der ggT von ' + a + ' und ' + b + '?'), body: '<div class="card tvc">' + tvList('Teiler von ' + a + ':', da) + tvList('Teiler von ' + b + ':', db) + '</div>',
          choices: nums(three(g, [1, g * 2 <= Math.min(a, b) && Math.min(a, b) % (g * 2) ? g * 2 : Math.min(a, b), da.filter(function (x) { return x < g && b % x === 0; }).pop() || g + 1])), ans: g, cols: 3,
          why: S('Gemeinsame Teiler: ' + tvL(da.filter(function (x) { return b % x === 0; })) + '. Der größte ist ' + g + '.') };
      }
      if (t === 'c') {
        var com = da.filter(function (x) { return b % x === 0; });
        return { kind: 'pick', head: S('Tippe die gemeinsamen Teiler von ' + a + ' und ' + b + ' an.'), body: '<div class="card tvc">' + tvList('Teiler von ' + b + ':', db) + '</div>',
          nums: da, ans: com, cols: Math.min(6, da.length), why: S('Diese Zahlen sind Teiler von ' + a + ' und von ' + b + ': ' + tvL(com) + '. Der ggT ist ' + g + '.') };
      }
      if (t === 's') {
        var si = R(0, SG.length - 1);
        if (si === 1) {   // Klasse: höchstens 28 Kinder (realistisch)
          pr = one(GGK); a = pr[0]; b = pr[1]; g = tvGgt(a, b); da = tvDiv(a); db = tvDiv(b);
        }
        return { head: S('Lies genau. Rechne. Was ist die Antwort?'), body: story(SG[si](a, b)), choices: nums(three(g, [1, Math.min(a, b), g + 1].filter(function (x) { return x !== g; }))), ans: g, cols: 3,
          why: S('Gesucht ist der ggT: Teiler von ' + a + ': ' + tvL(da) + '. Teiler von ' + b + ': ' + tvL(db) + '. Der ggT ist ' + g + '.') };
      }
      var w = wks.pop();
      return { head: S('Brauchst du das kgV oder den ggT?'), body: story(w[0]), choices: [{ v: 'kgV', h: 'kgV' }, { v: 'ggT', h: 'ggT' }], cols: 2, ans: w[1],
        why: S(w[1] === 'kgV' ? 'Etwas wiederholt sich: Du suchst das kgV.' : 'Etwas wird in gleiche Gruppen oder Stücke geteilt: Du suchst den ggT.') };
    }));
  };

  // ------------------------------------------------------------ Einmaleins (Kapitel 7): Kopfrechnen mit dem Ziffernblock
  function eqIn(parts, ans) { return '<div class="card cmpq eqc">' + parts.map(function (p) { return '<span>' + (p === '?' ? nin(ans) : p) + '</span>'; }).join('') + '</div>'; }
  // Aufgaben ohne Tauschdoppel in einer Runde
  function pairsOf(list) { var o = []; list.forEach(function (a) { [2, 3, 4, 5, 6, 7, 8, 9].forEach(function (b) { o.push([a, b]); }); }); return shuffle(o); }
  GEN.tv1x1 = function () {
    // einfach abfragen (Wiederholung): leichte und schwere Reihen gemischt, schwere etwas öfter
    var K = pairsOf([2, 5, 10]), H = pairsOf([3, 4, 6, 7, 8, 9]), out = [], used = {};
    function take(src) { while (src.length) { var p = src.pop(), k = Math.min(p[0], p[1]) + 'x' + Math.max(p[0], p[1]); if (!used[k]) { used[k] = 1; return p; } } return null; }
    var plan = shuffle(['k', 'k', 'k', 'h', 'h', 'h', 'h', 'h', 'h', 'h']);
    plan.forEach(function (t) {
      var p = take(t === 'k' ? K : H); if (!p) return;
      var a = p[0], b = p[1];
      out.push({ kind: 'inp', head: S('Rechne im Kopf.'), body: eqIn([a, MP, b, '=', '?'], a * b), ans: a * b, why: S(a + ' · ' + b + ' = ' + a * b + '.') });
    });
    return out;
  };
  GEN.tv1x1b = function () {
    var H = pairsOf([2, 3, 4, 5, 6, 7, 8, 9]), out = [], used = {};
    var plan = shuffle(['xb', 'ax', 'd', 'xb', 'ax', 'd', 'xb', 'd', 'ax', 'd']);
    plan.forEach(function (t) {
      var p; do { p = H.pop(); } while (p && used[p[0] + 'x' + p[1]]); if (!p) return; used[p[0] + 'x' + p[1]] = 1;
      var x = p[0], b = p[1], c = x * b, it;
      if (t === 'xb') it = { body: eqIn(['?', MP, b, '=', c], x), ans: x, why: x + ' · ' + b + ' = ' + c + '.' };
      else if (t === 'ax') it = { body: eqIn([b, MP, '?', '=', c], x), ans: x, why: b + ' · ' + x + ' = ' + c + '.' };
      else it = { body: eqIn([c, ':', b, '=', '?'], x), ans: x, why: c + ' : ' + b + ' = ' + x + ', denn ' + x + ' · ' + b + ' = ' + c + '.' };
      it.kind = 'inp'; it.head = S(t === 'd' ? 'Rechne im Kopf.' : 'Welche Zahl fehlt?'); it.why = S(it.why);
      out.push(it);
    });
    return out;
  };

  // ============================================================ Brüche (6. Schuljahr): erkennen, darstellen, Zahlenstrahl, Bruchteile, Erweitern, Kürzen
  // Schreibweise wie im Heft: Bruch mit Bruchstrich; Nenner bis 12, beim Erweitern bis 24; Erweiterungs- und Kürzungszahlen 2 bis 5;
  // gekürzt wird nur mit vorgegebener Zahl. Färben: Teile antippen (kind 'paint').
  var BFILL = '#96bbfa';
  function FR(z, n, cls) { return '<span class="bru' + (cls ? ' ' + cls : '') + '"><span>' + z + '</span><span>' + n + '</span></span>'; }
  function FX(z, n, show) {
    return '<span class="brx">' + (show === 'z' ? '<span class="brg">' + z + '</span>' : nin(z)) + '<span class="brl"></span>' +
      (show === 'n' ? '<span class="brg">' + n + '</span>' : nin(n)) + '</span>';
  }
  function FXK(z, n) { return FX(z, n).replace('<span class="brx">', '<span class="brx kz">'); }   // freier Bruch: gekürzte Form wird auch akzeptiert
  function FC(z, n) { return { v: z + '/' + n, h: FR(z, n) }; }
  function fracChoices(z, n, wrong) {
    var c = [[z, n]], seen = {}; seen[z + '/' + n] = 1;
    wrong.forEach(function (w) { var k = w[0] + '/' + w[1]; if (w[0] > 0 && w[0] < w[1] && w[1] <= 24 && !seen[k] && c.length < 3) { seen[k] = 1; c.push(w); } });
    var t = 1; while (c.length < 3) { var w2 = [z, n + t]; if (!seen[w2.join('/')]) { seen[w2.join('/')] = 1; c.push(w2); } t++; }
    return shuffle(c.map(function (p) { return FC(p[0], p[1]); }));
  }
  function inSel(sel, i) { return sel.indexOf(i) >= 0; }
  function bPart(d, i, sel, paint) {
    return '<path' + (paint ? ' class="bp" data-k="' + i + '"' : '') + ' d="' + d + '" fill="' + (inSel(sel, i) ? BFILL : '#fff') + '" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>';
  }
  function bPie(n, sel, o) {
    o = o || {}; var r = o.r || 80, c = r + 4, a = -90, s = '';
    if (n === 1) s = '<circle' + (o.paint ? ' class="bp" data-k="0"' : '') + ' cx="' + c + '" cy="' + c + '" r="' + r + '" fill="' + (inSel(sel, 0) ? BFILL : '#fff') + '" stroke="' + INK + '" stroke-width="3"/>';
    else for (var i = 0; i < n; i++) {
      var d = o.ang ? o.ang[i] : 360 / n, a0 = a * Math.PI / 180, a1 = (a + d) * Math.PI / 180;
      s += bPart('M' + c + ' ' + c + ' L' + f1(c + r * Math.cos(a0)) + ' ' + f1(c + r * Math.sin(a0)) + ' A' + r + ' ' + r + ' 0 ' + (d > 180 ? 1 : 0) + ' 1 ' +
        f1(c + r * Math.cos(a1)) + ' ' + f1(c + r * Math.sin(a1)) + ' Z', i, sel, o.paint);
      a += d;
    }
    return '<svg class="brf" viewBox="0 0 ' + 2 * c + ' ' + 2 * c + '" style="max-width:' + (o.mw || 2 * c) + 'px">' + s + '</svg>';
  }
  function bStrip(n, sel, o) {
    o = o || {}; var w = o.w || 360, h = o.h || 70, x = 3, s = '';
    for (var i = 0; i < n; i++) { var ww = (o.ws ? o.ws[i] : 1 / n) * w; s += bPart('M' + f1(x) + ' 3 h' + f1(ww) + ' v' + h + ' h' + f1(-ww) + ' Z', i, sel, o.paint); x += ww; }
    if (o.fine) for (var j = 1; j < n * o.fine; j++) if (j % o.fine) { var xx = 3 + w * j / (n * o.fine); s += '<line x1="' + f1(xx) + '" y1="3" x2="' + f1(xx) + '" y2="' + (h + 3) + '" stroke="' + INK + '" stroke-width="2.5" stroke-dasharray="8 6"/>'; }
    if (o.coarse) {
      for (var k = o.coarse; k < n; k += o.coarse) { var xc = 3 + w * k / n; s += '<line x1="' + f1(xc) + '" y1="2" x2="' + f1(xc) + '" y2="' + (h + 4) + '" stroke="' + INK + '" stroke-width="8"/>'; }
      s += '<rect x="3" y="3" width="' + w + '" height="' + h + '" fill="none" stroke="' + INK + '" stroke-width="7"/>';
    }
    return '<svg class="brf" viewBox="0 0 ' + (w + 6) + ' ' + (h + 6) + '" style="max-width:' + (o.mw || w + 6) + 'px">' + s + '</svg>';
  }
  function bGrid(r, c, sel, o) {
    o = o || {}; var q = o.s || 56, s = '';
    for (var y = 0; y < r; y++) for (var x = 0; x < c; x++) s += bPart('M' + (3 + x * q) + ' ' + (3 + y * q) + ' h' + q + ' v' + q + ' h' + (-q) + ' Z', y * c + x, sel, o.paint);
    return '<svg class="brf" viewBox="0 0 ' + (c * q + 6) + ' ' + (r * q + 6) + '" style="max-width:' + (o.mw || c * q + 6) + 'px">' + s + '</svg>';
  }
  var BGR = { 4: [2, 2], 6: [2, 3], 8: [2, 4], 9: [3, 3], 10: [2, 5], 12: [3, 4] };
  function bKind(n) { var k = ['p', 's']; if (BGR[n]) k.push('g'); if (n > 10) k = BGR[n] ? ['s', 'g'] : ['s']; return one(k); }
  function bFig(n, sel, kind, o) {
    o = o || {};
    if (kind === 'g' && BGR[n]) return bGrid(BGR[n][0], BGR[n][1], sel, o);
    if (kind === 's') return bStrip(n, sel, o);
    return bPie(n, sel, o);
  }
  function firstK(k) { var a = []; for (var i = 0; i < k; i++) a.push(i); return a; }
  function figCard(svg, cls) { return '<div class="card brfc' + (cls ? ' ' + cls : '') + '">' + svg + '</div>'; }
  var NAMEN = { 2: 'Halbe', 3: 'Drittel', 4: 'Viertel', 5: 'Fünftel', 6: 'Sechstel', 7: 'Siebtel', 8: 'Achtel', 9: 'Neuntel', 10: 'Zehntel', 11: 'Elftel', 12: 'Zwölftel' };
  var ZWB = ['', 'ein', 'zwei', 'drei', 'vier', 'fünf', 'sechs', 'sieben', 'acht', 'neun', 'zehn', 'elf', 'zwölf'];
  function bName(z, n) { return z === 1 ? (n === 2 ? 'ein Halb' : 'ein ' + NAMEN[n]) : ZWB[z] + ' ' + NAMEN[n]; }
  function bFrac(maxN, minN) { var n = R(minN || 2, maxN || 12), z = R(1, n - 1); return [z, n]; }
  // Bögen über und unter dem Gleichheitszeichen (Erweitern, Kürzen); lab: Zahl oder Eingabefeld
  var ARC_T = '<svg class="bga2" viewBox="0 0 64 20"><path d="M5 18 Q32 -6 55 13" fill="none" stroke="' + INK + '" stroke-width="2.6"/><path d="M60 17 l-11 -2.5 l6.5 -7z" fill="' + INK + '"/></svg>';
  var ARC_B = '<svg class="bga2" viewBox="0 0 64 20"><path d="M5 2 Q32 26 55 7" fill="none" stroke="' + INK + '" stroke-width="2.6"/><path d="M60 3 l-11 2.5 l6.5 7z" fill="' + INK + '"/></svg>';
  function BOG(op, f) {
    var l = '<span class="bgl2">' + op + ' ' + f + '</span>';
    return '<span class="bgm2"><span class="bgt2">' + l + ARC_T + '</span><span class="bge2">=</span><span class="bgb2">' + ARC_B + l + '</span></span>';
  }
  function ewCard(inner) { return '<div class="card ewq2">' + inner + '</div>'; }
  // Pfeilbild: Ganzes —: Nenner→ ein Teil —· Zähler→ Bruchteil
  function PA(lab) { return '<span class="pfa2"><span class="pfo2">' + lab + '</span><svg viewBox="0 0 70 14"><line x1="2" y1="7" x2="58" y2="7" stroke="' + INK + '" stroke-width="3"/><path d="M68 7 l-12 -6 v12z" fill="' + INK + '"/></svg></span>'; }
  function PFK(x, n, z, a, b, u) {
    u = u ? '<span class="pfu2">' + u + '</span>' : '';
    return '<div class="card pfk2"><span>' + fmt(x) + u + '</span>' + PA(': ' + n) + '<span>' + a + u + '</span>' + PA(MP + ' ' + z) + '<span>' + b + u + '</span></div>';
  }
  // Zahlenstrahl mit Brüchen (0 bis units, jede Einheit in n Teile)
  function sFr(x, y, z, n, sz, col) {
    col = col || INK;
    return '<text x="' + f1(x) + '" y="' + f1(y - 5) + '" font-size="' + sz + '" font-weight="700" fill="' + col + '" text-anchor="middle">' + z + '</text>' +
      '<line x1="' + f1(x - sz * .5) + '" y1="' + y + '" x2="' + f1(x + sz * .5) + '" y2="' + y + '" stroke="' + col + '" stroke-width="2.5"/>' +
      '<text x="' + f1(x) + '" y="' + f1(y + sz * .88) + '" font-size="' + sz + '" font-weight="700" fill="' + col + '" text-anchor="middle">' + n + '</text>';
  }
  function bAxis(n, o, y) {
    var u = o.units || 1, N = n * u, x0 = 60, x1 = 620, s = '';
    function X(k) { return x0 + (x1 - x0) * k / N; }
    s += '<line x1="' + (x0 - 30) + '" y1="' + y + '" x2="' + (x1 + 38) + '" y2="' + y + '" stroke="' + INK + '" stroke-width="3"/><path d="M' + (x1 + 50) + ' ' + y + ' l-18 -9 v18z" fill="' + INK + '"/>';
    for (var k = 0; k <= N; k++) {
      var wh = k % n === 0, e = wh ? 16 : 11;
      var tick = '<line x1="' + f1(X(k)) + '" y1="' + (y - e) + '" x2="' + f1(X(k)) + '" y2="' + (y + e) + '" stroke="' + INK + '" stroke-width="' + (wh ? 3 : 2.5) + '"/>';
      if (o.tap && !wh) { var w = (x1 - x0) / N; s += '<g class="tp" data-v="' + k + '"><rect x="' + f1(X(k) - w / 2) + '" y="' + (y - 60) + '" width="' + f1(w) + '" height="120" fill="transparent"/>' + tick + '</g>'; }
      else s += tick;
      if (wh) s += '<text x="' + f1(X(k)) + '" y="' + (y + 44) + '" font-size="26" font-weight="700" fill="' + INK + '" text-anchor="middle">' + (k / n) + '</text>';
    }
    (o.labs || []).forEach(function (k) { if (k % n) s += sFr(X(k), y + 40, k, n, 22, o.hl === k ? AC : INK); });
    if (o.arrow !== undefined) {
      var xa = f1(X(o.arrow));
      s += '<line x1="' + xa + '" y1="' + (y - 64) + '" x2="' + xa + '" y2="' + (y - 30) + '" stroke="' + AC + '" stroke-width="5" stroke-linecap="round"/><path d="M' + xa + ' ' + (y - 18) + ' l-10 -16 h20z" fill="' + AC + '"/>';
      s += '<text x="' + xa + '" y="' + (y - 72) + '" font-size="30" font-weight="800" fill="' + AC + '" text-anchor="middle">?</text>';
    }
    if (o.res) Object.keys(o.res).forEach(function (k) {
      var c = o.res[k] === 'ok' ? OKC : NOC; s += '<circle cx="' + f1(X(+k)) + '" cy="' + y + '" r="12" fill="' + c + '"/>';
      if (o.res[k] === 'ok') s += '<rect x="' + f1(X(+k) - 22) + '" y="' + (y + 18) + '" width="44" height="52" fill="#fff"/>' + sFr(X(+k), y + 40, k, n, 22, OKC);
    });
    if (o.dot !== undefined) s += '<circle cx="' + f1(X(o.dot)) + '" cy="' + y + '" r="12" fill="' + (o.dotCol || AC) + '"/>';
    return s;
  }
  function bLine(n, o) { o = o || {}; var y = o.arrow !== undefined ? 100 : 70, H = y + 80; return '<svg class="rl" viewBox="0 0 700 ' + H + '">' + bAxis(n, o, y) + '</svg>'; }
  function bStory(t) { return '<div class="card story">' + t + '</div>'; }
  function TF(t) {   // Text mit [z/n] in Silbenschrift, Brüche mit Bruchstrich
    return String(t).split(/(\[\d+\/\d+\])/).map(function (p) { var m = /^\[(\d+)\/(\d+)\]$/.exec(p); return m ? FR(m[1], m[2]) : S(p); }).join('');
  }

  // Kind „paint“: Teile einer Figur antippen (färben), dann prüfen; es zählt nur die Anzahl
  function paintTask(it) {
    var sel = [], fin = false;
    function draw() {
      app.innerHTML = head(it) + (it.body || '') + '<div class="card brpw' + (fin ? '' : ' tapk') + '" id="pw">' + it.fig(sel) + '</div>' +
        '<button class="btn pri gok" id="gok" type="button"' + (fin || !sel.length ? ' disabled' : '') + '>' + L.icOk + '<span>' + L.check + '</span></button><div id="fb"></div>';
      if (fin) return;
      [].slice.call(app.querySelectorAll('.bp')).forEach(function (p) {
        p.addEventListener('click', function () { var k = +p.getAttribute('data-k'), j = sel.indexOf(k); if (j >= 0) sel.splice(j, 1); else sel.push(k); draw(); });
      });
      document.getElementById('gok').onclick = check;
    }
    function check() {
      fin = true; var good = sel.length === it.need; draw();
      document.getElementById('pw').classList.add(good ? 'iok' : 'ino');
      feedback(good, (good ? '' : S('Du hast ' + sel.length + ' Teile gefärbt. ')) + it.why);
    }
    it.auto = function (good) { sel = firstK(good ? it.need : (it.need < it.n ? it.need + 1 : it.need - 1)); check(); };
    draw(); top();
  }

  GEN.brerkennen = function () {
    var plan = shuffle(['mc', 'in', 'mc', 'in', 'w', 'w2', 'g', 'mc', 'in', 'g']);
    return plan.map(function (t) {
      var f = bFrac(12), z = f[0], n = f[1], kind = bKind(n), sel = Math.random() < .3 && kind === 'g' ? shuffle(firstK(n)).slice(0, z) : firstK(z);
      var why = S(z + ' von ' + n + ' gleich großen Teilen sind gefärbt: ') + FR(z, n) + '.';
      if (t === 'mc') return { head: S('Welcher Anteil ist gefärbt?'), body: figCard(bFig(n, sel, kind)), choices: fracChoices(z, n, [[n - z, n], [z, n - z], [z, n + 1]]), ans: z + '/' + n, cols: 3, why: why };
      if (t === 'in') return { kind: 'inp', head: S('Welcher Anteil ist gefärbt? Trage Zähler und Nenner ein.'), body: figCard(bFig(n, sel, kind)) + '<div class="card cmpq">' + FXK(z, n) + '</div>', ans: z + '/' + n, why: why };
      if (t === 'w') return { head: S('Welcher Bruch ist das?'), body: '<div class="card cmpq sm">' + S(bName(z, n)) + '</div>', choices: fracChoices(z, n, [[n, z], [z, n + 1], [z + 1, n]]), ans: z + '/' + n, cols: 3,
        why: S(bName(z, n) + ': Das erste Wort ist der Zähler, das zweite der Nenner: ') + FR(z, n) + '.' };
      if (t === 'w2') {
        var ws = [bName(z, n)]; [[z, n + 1], [z + 1, n], [z - 1, n], [z, n - 1]].forEach(function (p) { if (p[0] >= 1 && p[0] < p[1] && p[1] <= 12) ws.push(bName(p[0], p[1])); });
        ws = uniq(ws).slice(0, 3);
        return { head: S('Wie liest man den Bruch?'), body: '<div class="card cmpq">' + FR(z, n) + '</div>', choices: shuffle(ws.map(function (w) { return { v: w, h: S(w) }; })), ans: bName(z, n), cols: 1,
          why: S('Zähler ' + z + ', Nenner ' + n + ': ' + bName(z, n) + '.') };
      }
      // gleich große Teile?
      var m = one([3, 4]), yes = Math.random() < .45, sp;
      if (yes) sp = Math.random() < .5 ? bPie(m, [0]) : bStrip(m, [0]);
      else if (m === 3) sp = Math.random() < .5 ? bPie(3, [one([0, 1])], { ang: [180, 90, 90] }) : bStrip(3, [one([0, 1, 2])], { ws: one([[.5, .25, .25], [.4, .35, .25]]) });
      else sp = Math.random() < .5 ? bPie(4, [one([0, 2])], { ang: one([[120, 120, 60, 60], [180, 60, 60, 60]]) }) : bStrip(4, [one([0, 1])], { ws: one([[.4, .2, .2, .2], [.3, .3, .25, .15]]) });
      return { head: S('Zeigt das Bild ') + FR(1, m) + S('?'), body: figCard(sp), choices: JN, cols: 2, ans: yes ? 'j' : 'n',
        why: yes ? S('Alle ' + m + ' Teile sind gleich groß. 1 Teil ist gefärbt: ') + FR(1, m) + '.' : S('Die Teile sind nicht gleich groß. Darum ist das kein ' + NAMEN[m] + '.') };
    });
  };

  GEN.brdarst = function () {
    var plan = shuffle(['p', 'p', 'p', 'b', 'p', 'b', 'k', 'p', 'b', 'k']);
    return plan.map(function (t) {
      var f = bFrac(12), z = f[0], n = f[1], kind = bKind(n);
      if (t === 'p') return { kind: 'paint', head: S('Färbe ') + FR(z, n) + S('. Tippe auf die Teile.'), n: n, need: z, ans: z + '/' + n + kind,
        fig: function (sel) { return bFig(n, sel, kind, { paint: true, w: 600, h: 110, r: 150, s: 96 }); }, why: S('Der Nenner ist ' + n + ': ' + n + ' gleich große Teile. Der Zähler ist ' + z + ': Du färbst ' + z + ' Teile.') };
      if (t === 'b') {
        var good = bFig(n, firstK(z), kind, { mw: 220 }), w1 = bFig(n, firstK(z < n - 1 ? z + 1 : z - 1), kind, { mw: 220 }), w2;
        if (n <= 5 && z < n) w2 = bStrip(n, firstK(z), { mw: 220, ws: n === 3 ? [.5, .25, .25] : n === 4 ? [.4, .2, .2, .2] : n === 2 ? [.65, .35] : [.3, .25, .15, .15, .15] });
        else w2 = bFig(n + 1 <= 12 ? n + 1 : n - 1, firstK(z), bKind(n + 1 <= 12 ? n + 1 : n - 1), { mw: 220 });
        return { head: S('Welches Bild zeigt ') + FR(z, n) + S('?'), choices: shuffle([{ v: 'a', h: good }, { v: 'b', h: w1 }, { v: 'c', h: w2 }]), ans: 'a', cols: 3, imgc: true,
          why: S('Richtig ist das Bild mit ' + n + ' gleich großen Teilen und ' + z + ' gefärbten Teilen.') };
      }
      var nn = one([2, 3, 4, 6]), zz = R(1, nn - 1), per = 12 / nn;
      return { kind: 'inp', head: S('Der Streifen hat 12 Kästchen. Wie viele Kästchen musst du für ') + FR(zz, nn) + S(' färben?'),
        body: figCard(bGrid(1, 12, [], { s: 50 })) + '<div class="ninw">' + nin(per * zz) + '<span>' + S('Kästchen') + '</span></div>', ans: per * zz + 'k' + nn,
        why: S('12 : ' + nn + ' = ' + per + '. Ein Teil sind ' + per + ' Kästchen. ' + per + ' · ' + zz + ' = ' + per * zz + '.') };
    });
  };

  GEN.brzstrahl = function () {
    var plan = shuffle(['r', 'r', 't', 't', 'c', 'c', 't', 'r', 'g', 'g']);
    return plan.map(function (t) {
      var n = one([2, 3, 4, 5, 6, 8, 10]), k = R(1, n - 1);
      var why = S('Die Strecke von 0 bis 1 hat ' + n + ' gleich große Teile. Bis zum Strich sind es ' + k + ' Teile: ') + FR(k, n) + '.';
      if (t === 'r') return { kind: 'inp', head: S('Welcher Bruch ist markiert? Trage Zähler und Nenner ein.'), body: '<div class="rlw">' + bLine(n, { arrow: k }) + '</div><div class="card cmpq">' + FXK(k, n) + '</div>', ans: k + '/' + n, why: why };
      if (t === 'c') {
        var it = { head: S('Welcher Bruch ist markiert?'), body: '<div class="rlw" id="lw">' + bLine(n, { arrow: k }) + '</div>', choices: fracChoices(k, n, [[k, n + 1], [k + 1, n], [n - k, n]]), ans: k + '/' + n, cols: 3, why: why };
        it.after = function () { var r = {}; r[k] = 'ok'; document.getElementById('lw').innerHTML = bLine(n, { res: r }); };
        return it;
      }
      if (t === 't') {
        var it2 = { kind: 'tap', head: S('Tippe auf ') + FR(k, n) + S('.'), body: '<div class="rlw tap" id="lw">' + bLine(n, { tap: true }) + '</div>', ans: k, why: why };
        it2.after = function (good, got) { var r = {}; r[k] = 'ok'; if (!good) r[got] = 'no'; document.getElementById('lw').innerHTML = bLine(n, { res: r }); };
        return it2;
      }
      // an derselben Stelle: oben ein Bruch, unten feinere Einteilung
      var P = one([[2, 4], [2, 6], [3, 6], [4, 8], [2, 8], [3, 12], [4, 12], [5, 10], [2, 10]]), a = P[0], b = P[1], m = b / a, ka = R(1, a - 1), kb = ka * m;
      var labsA = firstK(a + 1), labsB = firstK(b + 1);
      var xk = f1(60 + 560 * ka / a);
      var svg = '<svg class="rl" viewBox="0 0 700 260">' + bAxis(a, { labs: labsA, hl: ka }, 60) + bAxis(b, { labs: labsB.filter(function (x) { return x % b === 0; }) }, 180) +
        '<line x1="' + xk + '" y1="126" x2="' + xk + '" y2="164" stroke="' + AC + '" stroke-width="3" stroke-dasharray="6 5"/></svg>';
      return { head: S('Welcher Bruch auf dem unteren Zahlenstrahl liegt an derselben Stelle wie ') + FR(ka, a) + S('?'), body: '<div class="rlw">' + svg + '</div>',
        choices: fracChoices(kb, b, [[ka, b], [kb + 1, b], [kb - 1, b]]), ans: kb + '/' + b, cols: 3, why: FR(ka, a) + ' = ' + FR(kb, b) + S('. Beide liegen an derselben Stelle.') };
    });
  };

  var BUNITS = [['€', [20, 30, 40, 50, 60, 80, 100]], ['cm', [20, 30, 40, 60, 80, 100]], ['m', [12, 24, 36, 48, 60, 90]], ['kg', [10, 20, 30, 40, 50, 100]],
    ['min', [60]], ['g', [100, 50, 40, 80]], ['km', [12, 15, 20, 24, 30]]];
  function bPart2(xs) { var c = []; xs.forEach(function (x) { for (var n = 2; n <= 10; n++) if (x % n === 0 && x / n <= 50) c.push([x, n]); }); return one(c); }
  GEN.brteile = function () {
    var plan = shuffle(['pf', 'pf', 'mc', 'gr', 'pf', 'gr', 'mc', 's', 'pf', 's']);
    var NAMES = ['Mia', 'Ben', 'Ayla', 'Jonas'];
    return plan.map(function (t) {
      var n = R(2, 10), per = R(2, 10), x = n * per; while (x > 100) { per--; x = n * per; }
      var z = R(1, n - 1), res = per * z;
      var why = S(fmt(x) + ' : ' + n + ' = ' + per + '. ' + per + ' · ' + z + ' = ' + res + '.');
      if (t === 'pf') return { kind: 'inp', head: FR(z, n) + S(' von ' + fmt(x) + '. Rechne mit dem Pfeilbild.'), body: PFK(x, n, z, nin(per), nin(res)), ans: z + '/' + n + 'v' + x, why: why };
      if (t === 'mc') return { head: S('Wie viel sind ') + FR(z, n) + S(' von ' + fmt(x) + '?'), choices: nums(three(res, [per, res + per, x - res, res - per])), ans: res, cols: 3, why: why };
      if (t === 'gr') {
        var U = one(BUNITS), p = bPart2(U[1]), xx = p[0], nn = p[1], zz = R(1, nn - 1), pp = xx / nn;
        return { kind: 'inp', head: S('Wie viel sind ') + FR(zz, nn) + S(' von ' + fmt(xx) + ' ' + U[0] + '?'),
          body: PFK(xx, nn, zz, nin(pp), nin(pp * zz), U[0]), ans: zz + '/' + nn + 'v' + xx + U[0], why: S(xx + ' ' + U[0] + ' : ' + nn + ' = ' + pp + ' ' + U[0] + '. ' + pp + ' ' + U[0] + ' · ' + zz + ' = ' + pp * zz + ' ' + U[0] + '.') };
      }
      var ti = R(0, 3), lim = [[12, 30], [12, 60], [12, 100], [20, 100]][ti]; for (var g = 0; g < 200 && (x < lim[0] || x > lim[1]); g++) { n = R(2, 10); per = R(2, 10); x = n * per; }
      z = R(1, n - 1); res = per * z; why = S(fmt(x) + ' : ' + n + ' = ' + per + '. ' + per + ' · ' + z + ' = ' + res + '.');
      var nm = one(NAMES), T = [
        ['In der Klasse von ' + nm + ' sind ' + x + ' Kinder. [' + z + '/' + n + '] der Kinder spielen Fußball. Wie viele Kinder spielen Fußball?', 'Kinder'],
        [nm + ' hat ' + x + ' Murmeln. [' + z + '/' + n + '] davon sind blau. Wie viele Murmeln sind blau?', 'Murmeln'],
        ['Beim Schulfest gibt es ' + x + ' Becher Saft. [' + z + '/' + n + '] davon sind Apfelsaft. Wie viele Becher sind Apfelsaft?', 'Becher'],
        [nm + ' liest ein Buch mit ' + x + ' Seiten. ' + (nm === 'Ben' || nm === 'Jonas' ? 'Er' : 'Sie') + ' hat schon [' + z + '/' + n + '] gelesen. Wie viele Seiten sind das?', 'Seiten']][ti];
      return { kind: 'inp', head: S('Lies genau. Rechne.'), body: bStory(TF(T[0])) + '<div class="ninw">' + nin(res) + '<span>' + S(T[1]) + '</span></div>', ans: z + '/' + n + 'v' + x + T[1], why: why };
    });
  };

  function bEw() { for (;;) { var n = R(2, 12), z = R(1, n - 1), f = R(2, 5); if (n * f <= 24) return [z, n, f]; } }
  GEN.brerw = function () {
    var plan = shuffle(['ew', 'ew', 'mit', 'auf', 'ew', 'bild', 'auf', 'gl', 'mit', 'ew']);
    return plan.map(function (t) {
      var e = bEw(), z = e[0], n = e[1], f = e[2], Z = z * f, N = n * f;
      var why = S(z + ' · ' + f + ' = ' + Z + ' und ' + n + ' · ' + f + ' = ' + N + '. Also ') + FR(z, n) + ' = ' + FR(Z, N) + '.';
      if (t === 'ew') return { kind: 'inp', head: S('Erweitere mit ' + f + '.'), body: ewCard(FR(z, n) + BOG(MP, f) + FX(Z, N)), ans: z + '/' + n + 'e' + f, why: why };
      if (t === 'mit') return { head: S('Mit welcher Zahl wurde erweitert?'), body: ewCard(FR(z, n) + BOG(MP, '?') + FR(Z, N)), choices: nums(three(f, [f + 1, f - 1, N - n].filter(function (v) { return v >= 2; }))), ans: f, cols: 3,
        why: S(n + ' · ' + f + ' = ' + N + '. Es wurde mit ' + f + ' erweitert.') };
      if (t === 'auf') return { kind: 'inp', head: S('Erweitere auf den Nenner ' + N + '. Trage den Zähler ein.'), body: ewCard(FR(z, n) + BOG(MP, '?') + FX(Z, N, 'n')), ans: z + '/' + n + 'a' + N,
        why: S(n + ' · ' + f + ' = ' + N + '. Also auch ' + z + ' · ' + f + ' = ' + Z + '.') };
      if (t === 'bild') {
        var ee; do { ee = bEw(); } while (ee[1] > 6 || ee[2] > 3); z = ee[0]; n = ee[1]; f = ee[2]; Z = z * f; N = n * f;
        return { head: S('Jedes Teil wird in ' + f + ' Teile geteilt. Welcher Bruch ist gleich?'), body: figCard(bStrip(n, firstK(z), { fine: f, w: 420 })) + '<div class="card cmpq">' + FR(z, n) + ' = ?</div>',
          choices: fracChoices(Z, N, [[z, N], [Z, n * f + f], [Z + 1, N]]), ans: Z + '/' + N, cols: 3, why: S('Jetzt sind es ' + N + ' kleine Teile. ' + Z + ' davon sind gefärbt: ') + FR(Z, N) + '.' };
      }
      // gleichwertig?
      var yes = Math.random() < .5, c = yes ? [Z, N] : one([[z + f, n + f], [Z, N + 1], [Z, n]]);
      if (!yes && c[0] * n === z * c[1]) c = [Z + 1, N];
      return { head: S('Sind die Brüche gleichwertig?'), body: '<div class="card cmpq">' + FR(z, n) + ' = ' + FR(c[0], c[1]) + '</div>', choices: JN, cols: 2, ans: yes ? 'j' : 'n',
        why: yes ? why : S('Erweitern heißt: Zähler und Nenner mal dieselbe Zahl. Das passt hier nicht.') };
    });
  };

  function bKz() { for (;;) { var b = R(2, 12), a = R(1, b - 1), f = R(2, 5); if (b * f <= 24 && gcd2(a, b) === 1) return [a, b, f]; } }
  function gcd2(a, b) { while (b) { var t = a % b; a = b; b = t; } return a; }
  GEN.brkurz = function () {
    var plan = shuffle(['kz', 'kz', 'mia', 'eog', 'kz', 'bild', 'mia', 'eog', 'kz', 'bild']);
    return plan.map(function (t) {
      var k = bKz(), a = k[0], b = k[1], f = k[2], A = a * f, Bn = b * f;
      var why = S(A + ' : ' + f + ' = ' + a + ' und ' + Bn + ' : ' + f + ' = ' + b + '. Also ') + FR(A, Bn) + ' = ' + FR(a, b) + '.';
      if (t === 'kz') return { kind: 'inp', head: S('Kürze mit ' + f + '.'), body: ewCard(FR(A, Bn) + BOG(':', f) + FX(a, b)), ans: A + '/' + Bn + 'k' + f, why: why };
      if (t === 'mia') {
        var yes = Math.random() < .5, c = yes ? [a, b] : one([[a, Bn], [A, b], [a, b + 1], [a + 1, b]]);
        var who = one(['Mia', 'Ben', 'Ayla', 'Jonas']);
        return { head: S(who + ' hat gekürzt. Stimmt das?'), body: ewCard(FR(A, Bn) + BOG(':', f) + FR(c[0], c[1])), choices: JN, cols: 2, ans: yes ? 'j' : 'n', why: why };
      }
      if (t === 'eog') {
        var up = Math.random() < .5, L1 = up ? [a, b] : [A, Bn], L2 = up ? [A, Bn] : [a, b];
        return { head: S('Wurde erweitert oder gekürzt?'), body: '<div class="card cmpq">' + FR(L1[0], L1[1]) + ' = ' + FR(L2[0], L2[1]) + '</div>',
          choices: [{ v: 'e', h: S('erweitert') }, { v: 'k', h: S('gekürzt') }], cols: 2, ans: up ? 'e' : 'k',
          why: S(up ? 'Die Zahlen werden größer: Es wurde mit ' + f + ' erweitert.' : 'Die Zahlen werden kleiner: Es wurde mit ' + f + ' gekürzt.') };
      }
      var kk; do { kk = bKz(); } while (kk[1] * kk[2] > 12); a = kk[0]; b = kk[1]; f = kk[2]; A = a * f; Bn = b * f;
      return { head: S('Die dicken Linien fassen je ' + f + ' Teile zusammen. Welcher Bruch ist gleich?'), body: figCard(bStrip(Bn, firstK(A), { coarse: f, w: 420 })) + '<div class="card cmpq">' + FR(A, Bn) + ' = ?</div>',
        choices: fracChoices(a, b, [[A, b], [a, Bn], [a + 1, b]]), ans: a + '/' + b, cols: 3, why: S('Jetzt sind es ' + b + ' große Teile. ' + a + ' davon sind gefärbt: ') + FR(a, b) + '.' };
    });
  };

  // ============================================================ Dezimalzahlen (6. Schuljahr): Stellenwerte, Brüche, Zahlenstrahl, Vergleichen, Runden, Rechnen
  // Höchstens 2 Nachkommastellen (Wunsch Dennis: passt zu Preisen). Zahlen intern in Hundertsteln (ganze Zahlen, keine Rundungsfehler).
  // Eingabe wie im Heft: ein Kästchen je Ziffer, das Komma steht schon da (td.in, Reihenfolge von links).
  function dzS(h, nd) {
    var a = Math.floor(h / 100), b = h % 100;
    if (nd === undefined) nd = b === 0 ? 0 : (b % 10 === 0 ? 1 : 2);
    if (nd === 0) return fmt(a);
    return fmt(a) + ',' + (nd === 1 ? String(Math.floor(b / 10)) : (b < 10 ? '0' : '') + b);
  }
  function dzH(s) { var p = String(s).split(','), b = (p[1] || '') + '00'; return (+p[0]) * 100 + (+b.slice(0, 2)); }
  function dzR(maxE, nd) {   // zufällige Dezimalzahl (Hundertstel): Ganze 0 … maxE, nd Nachkommastellen, letzte Ziffer nicht 0
    var a = R(0, maxE), b = nd === 1 ? R(1, 9) * 10 : R(1, 99);
    if (nd === 2 && b % 10 === 0) b += R(1, 9);
    return a * 100 + b;
  }
  function DK(s, st) {
    var o = st || 0, h = '<table class="dkt"><tr>';
    String(s).replace(/[\s ]/g, '').split('').forEach(function (c) { h += c === ',' ? '<td class="dkk">,</td>' : tdIn(c, o++); });
    return h + '</tr></table>';
  }
  function dzQ(t, s, u) { return '<div class="card cmpq dzq">' + t + DK(s) + (u ? '<span class="dzu">' + u + '</span>' : '') + '</div>'; }
  function dzC(v) { return { v: v, h: dzS(v) }; }
  function dzThree(ans, wrong) {
    var c = [ans];
    wrong.forEach(function (w) { if (w >= 0 && c.indexOf(w) < 0 && c.length < 3) c.push(w); });
    var k = 1; while (c.length < 3) { var z = ans + k * 10; if (c.indexOf(z) < 0) c.push(z); k++; }
    return c.sort(function (a, b) { return a - b; }).map(dzC);
  }
  var DZW = ['null', 'eins', 'zwei', 'drei', 'vier', 'fünf', 'sechs', 'sieben', 'acht', 'neun', 'zehn', 'elf', 'zwölf'];
  function dzWort(s) { var p = s.split(','); return DZW[+p[0]] + (p[1] ? ' Komma ' + p[1].split('').map(function (d) { return DZW[+d]; }).join(' ') : ''); }
  function dzHi(s, idx) { var k = 0; return s.split('').map(function (c) { if (c === ',') return ','; var o = k === idx ? '<b class="dzh">' + c + '</b>' : c; k++; return o; }).join(''); }
  function dzTab(s) {
    var p = s.split(','), a = p[0], b = p[1] || '', cells = [a.length > 1 ? a[a.length - 2] : '', a[a.length - 1], b[0] || '', b[1] || ''];
    return '<table class="stt dzt"><tr>' + ['Z', 'E', 'z', 'h'].map(function (k, j) { return '<th' + (j === 2 ? ' class="kc"' : '') + '>' + k + '</th>'; }).join('') + '</tr><tr>' +
      cells.map(function (c, j) { return '<td' + (j === 2 ? ' class="kc"' : '') + '>' + c + '</td>'; }).join('') + '</tr></table>';
  }
  // Zahlenstrahl mit 10 Schritten ab lo (Hundertstel), Schritt st (10 = Zehntel, 1 = Hundertstel)
  function dzAxis(lo, st, o, y) {
    var x0 = 60, x1 = 620, s = '';
    function X(k) { return x0 + (x1 - x0) * k / 10; }
    s += '<line x1="' + (x0 - 30) + '" y1="' + y + '" x2="' + (x1 + 38) + '" y2="' + y + '" stroke="' + INK + '" stroke-width="3"/><path d="M' + (x1 + 50) + ' ' + y + ' l-18 -9 v18z" fill="' + INK + '"/>';
    for (var k = 0; k <= 10; k++) {
      var big = k % 5 === 0, e = big ? 16 : 11;
      var tick = '<line x1="' + f1(X(k)) + '" y1="' + (y - e) + '" x2="' + f1(X(k)) + '" y2="' + (y + e) + '" stroke="' + INK + '" stroke-width="' + (big ? 3 : 2.5) + '"/>';
      if (o.tap && k % 10) s += '<g class="tp" data-v="' + k + '"><rect x="' + f1(X(k) - 28) + '" y="' + (y - 60) + '" width="56" height="120" fill="transparent"/>' + tick + '</g>';
      else s += tick;
      if (big) s += '<text x="' + f1(X(k)) + '" y="' + (y + 44) + '" font-size="26" font-weight="700" fill="' + INK + '" text-anchor="middle">' + dzS(lo + k * st) + '</text>';
    }
    if (o.arrow !== undefined) {
      var xa = f1(X(o.arrow));
      s += '<line x1="' + xa + '" y1="' + (y - 64) + '" x2="' + xa + '" y2="' + (y - 30) + '" stroke="' + AC + '" stroke-width="5" stroke-linecap="round"/><path d="M' + xa + ' ' + (y - 18) + ' l-10 -16 h20z" fill="' + AC + '"/>';
      s += '<text x="' + xa + '" y="' + (y - 72) + '" font-size="30" font-weight="800" fill="' + AC + '" text-anchor="middle">?</text>';
    }
    if (o.res) Object.keys(o.res).forEach(function (k) {
      var c = o.res[k] === 'ok' ? OKC : NOC, xx = f1(X(+k));
      s += '<circle cx="' + xx + '" cy="' + y + '" r="12" fill="' + c + '"/>';
      if (o.res[k] === 'ok') s += '<text x="' + xx + '" y="' + (y - 26) + '" font-size="26" font-weight="800" fill="' + OKC + '" text-anchor="middle">' + dzS(lo + k * st) + '</text>';   // über dem Strahl: überdeckt keine Beschriftung (z. B. 3,64 neben 3,65)
    });
    return s;
  }
  function dzLine(lo, st, o) { o = o || {}; var y = o.arrow !== undefined ? 100 : 70, H = y + 80; return '<svg class="rl" viewBox="0 0 700 ' + H + '">' + dzAxis(lo, st, o, y) + '</svg>'; }
  // Karo-Feld mit Komma-Linie (Z E z h): Komma unter Komma, fehlende Endnullen grau gedruckt; Ergebnis von rechts eintragen
  function dzKaro(ns, op) {
    var H = ns.map(dzH), res = op === '+' ? H[0] + H[1] : H[0] - H[1];
    var h = '<table class="sgr dzk"><tr class="hd"><td class="o"></td>' + ['Z', 'E', 'z', 'h'].map(function (l, j) { return '<td' + (j === 2 ? ' class="kc"' : '') + '>' + l + '</td>'; }).join('') + '</tr>';
    ns.forEach(function (s, r) {
      var p = s.split(','), a = p[0], b = p[1] || '', cells = [a.length > 1 ? a[a.length - 2] : '', a[a.length - 1], b[0] || '0', b[1] || '0'], pad = [false, false, !b[0], !b[1]];
      h += '<tr><td class="o">' + (r === 1 ? (op === '+' ? '+' : '–') : '') + '</td>' +
        cells.map(function (c, j) { var cl = (j === 2 ? 'kc' : '') + (pad[j] ? ' pz' : ''); return '<td' + (cl ? ' class="' + cl.trim() + '"' : '') + '>' + c + '</td>'; }).join('') + '</tr>';
    });
    h += '<tr class="ue"><td class="o"></td>' + [0, 1, 2, 3].map(function (j) { return j < 3 ? tdFr(j === 2 ? 'kc' : '') : '<td></td>'; }).join('') + '</tr>';
    var rs = String(res); while (rs.length < 3) rs = '0' + rs;
    h += '<tr class="rs"><td class="o"></td>';
    for (var k = 0; k < 4; k++) { var j = k - (4 - rs.length); h += j < 0 ? '<td class="nb"></td>' : tdIn(rs[j], rs.length - 1 - j, k === 2 ? 'kc' : ''); }
    return h + '</tr></table>';
  }
  function dzKaroSol(ns, op) {   // Lösung: fertig ausgefüllt (ohne Eingabefelder)
    return dzKaro(ns, op).replace(/<td class="in( kc)?" data-a="(\d)" data-o="\d+"><\/td>/g, function (m, kc, d) { return '<td class="rv' + (kc || '') + '">' + d + '</td>'; }).replace(/<td class="fr( kc)?"><\/td>/g, '<td class="$1"></td>');
  }
  var DZN = ['Mia', 'Ben', 'Ayla', 'Jonas'];
  var TDZA = S('Komma unter Komma. Beginne rechts bei den Hundertsteln. Ist eine Summe größer als 9, schreibe den Übertrag klein in die graue Zeile.');
  var TDZS = S('Komma unter Komma. Beginne rechts bei den Hundertsteln. Ergänze von unten nach oben. Musst du über 10 ergänzen, schreibe den Übertrag 1 klein in die graue Zeile.');
  function dzSie(n) { return n === 'Ben' || n === 'Jonas' ? 'er' : 'sie'; }

  GEN.dzstw = function () {
    var plan = shuffle(['w', 'w', 't', 't', 'z', 'z', 'g', 'w', 't', 'z']);
    var NM = ['Zehner', 'Einer', 'Zehntel', 'Hundertstel'];
    return plan.map(function (t) {
      var nd = one([1, 2, 2]), h = dzR(t === 'z' ? 12 : 29, nd), s = dzS(h, nd);
      if (t === 'w') {
        var digs = s.replace(',', ''), ni = s.split(',')[0].length, idx = R(h < 100 ? 1 : 0, digs.length - 1), pos = idx - ni;
        var name = pos === -2 ? 'Zehner' : pos === -1 ? 'Einer' : pos === 0 ? 'Zehntel' : 'Hundertstel';
        return { head: S('Welchen Wert hat die blaue Ziffer?'), body: '<div class="card cmpq"><span>' + dzHi(s, idx) + '</span></div>', choices: NM.map(function (n) { return { v: n, h: S(n) }; }), ans: name, cols: 2,
          why: S(pos < 0 ? 'Die Ziffer steht vor dem Komma bei den ' + name + 'n.' : (pos === 0 ? 'Die erste Ziffer nach dem Komma sind die Zehntel.' : 'Die zweite Ziffer nach dem Komma sind die Hundertstel.')) };
      }
      if (t === 't') return { kind: 'inp', head: S('Welche Zahl steht in der Stellenwerttafel? Trage sie ein.'), body: '<div class="card dztw">' + dzTab(s) + '</div>' + dzQ('', s), ans: 't' + s,
        why: S('Das Komma steht zwischen E und z: ') + s + '.' };
      if (t === 'z') return { kind: 'inp', head: S('Schreibe die Zahl.'), body: '<div class="card cmpq sm">' + S(dzWort(s)) + '</div>' + dzQ('', s), ans: 'w' + s,
        why: S(dzWort(s) + ' ist ') + s + S('. Nach dem Komma liest man jede Ziffer einzeln.') };
      var a = R(0, 9), d = R(1, 9), yes = Math.random() < .5, x = a + ',' + d, y = yes ? a + ',' + d + '0' : a + ',0' + d;
      if (Math.random() < .5) { var tt = x; x = y; y = tt; }
      return { head: S('Sind die Zahlen gleich groß?'), body: '<div class="card cmpq">' + x + ' <span class="dzv">' + S('und') + '</span> ' + y + '</div>', choices: JN, cols: 2, ans: yes ? 'j' : 'n',
        why: yes ? S('Eine Null am Ende nach dem Komma ändert den Wert nicht.') : S('Eine Null direkt nach dem Komma ändert den Wert: Aus Zehnteln werden Hundertstel.') };
    });
  };

  GEN.dzbr = function () {
    var plan = shuffle(['bd', 'bd', 'db', 'db', 'hv', 'hv', 'fg', 'fg', 'bd', 'db']);
    var HV = [[1, 2, 50, 5, 10], [1, 4, 25, 25, 100], [3, 4, 75, 25, 100], [1, 5, 20, 2, 10], [2, 5, 40, 2, 10], [3, 5, 60, 2, 10], [4, 5, 80, 2, 10]];
    return plan.map(function (t) {
      var n = one([10, 100, 100]), z = n === 10 ? R(1, 9) : R(1, 99); if (n === 100 && z % 10 === 0) z += R(1, 9);
      var s = dzS(n === 10 ? z * 10 : z);
      var why = FR(z, n) + ' = ' + s + S(n === 10 ? '. Zehntel: 1 Stelle nach dem Komma.' : '. Hundertstel: 2 Stellen nach dem Komma.');
      if (t === 'bd') return { kind: 'inp', head: S('Schreibe als Dezimalzahl.'), body: dzQ(FR(z, n) + ' = ', s), ans: 'b' + z + '/' + n, why: why };
      if (t === 'db') return { kind: 'inp', head: S('Schreibe als Bruch. Trage Zähler und Nenner ein.'), body: '<div class="card cmpq">' + s + ' = ' + FXK(z, n) + '</div>', ans: 'd' + s, why: why };
      if (t === 'hv') {
        var q = one(HV);
        return { head: S('Welche Dezimalzahl ist ') + FR(q[0], q[1]) + S('?'), body: '<div class="card cmpq">' + FR(q[0], q[1]) + ' = ?</div>',
          choices: dzThree(q[2], [q[0] * 100 + q[1] * 10, q[0] * 10 + q[1]]), ans: q[2], cols: 3,
          why: S('Erweitere mit ' + q[3] + ': ') + FR(q[0], q[1]) + ' = ' + FR(q[0] * q[3], q[1] * q[3]) + ' = ' + dzS(q[2]) + '.' };
      }
      var hund = Math.random() < .6, k = hund ? R(11, 89) : R(1, 9); if (hund && k % 10 === 0) k += R(1, 9);
      var hs = hund ? k : k * 10;
      var fig = hund ? bGrid(10, 10, firstK(k), { s: 24, mw: 250 }) : bStrip(10, firstK(k), { w: 420 });
      return { kind: 'inp', head: S('Wie viel ist gefärbt? Schreibe als Dezimalzahl.'), body: figCard(fig) + dzQ('', dzS(hs)), ans: 'f' + hs + (hund ? 'g' : 's'),
        why: S(hund ? k + ' von 100 Kästchen sind gefärbt: ' : k + ' von 10 Teilen sind gefärbt: ') + FR(k, hund ? 100 : 10) + ' = ' + dzS(hs) + '.' };
    });
  };

  GEN.dzzs = function () {
    var plan = shuffle(['r', 'r', 't', 't', 'c', 'r', 't', 'c', 'r', 't']);
    return plan.map(function (t) {
      var fine = Math.random() < .4, st = fine ? 1 : 10, lo = fine ? R(0, 59) * 10 : R(0, 9) * 100, k = one([1, 2, 3, 4, 6, 7, 8, 9]), v = lo + k * st, s = dzS(v);
      var why = S('Ein Schritt ist ' + (fine ? '1 Hundertstel' : '1 Zehntel') + '. Von ' + dzS(lo) + ' aus sind es ' + k + ' Schritte: ') + s + '.';
      if (t === 'r') return { kind: 'inp', head: S('Welche Zahl zeigt der Pfeil? Trage sie ein.'), body: '<div class="rlw">' + dzLine(lo, st, { arrow: k }) + '</div>' + dzQ('', s), ans: 'r' + v + 's' + st, why: why };
      if (t === 'c') {
        var it = { head: S('Welche Zahl zeigt der Pfeil?'), body: '<div class="rlw" id="lw">' + dzLine(lo, st, { arrow: k }) + '</div>',
          choices: dzThree(v, [fine ? lo + k * 10 : lo + k, v + st, v - st]), ans: v, cols: 3, why: why };
        it.after = function () { var r = {}; r[k] = 'ok'; document.getElementById('lw').innerHTML = dzLine(lo, st, { res: r }); };
        return it;
      }
      var it2 = { kind: 'tap', head: S('Tippe auf ') + s + '.', body: '<div class="rlw tap" id="lw">' + dzLine(lo, st, { tap: true }) + '</div>', ans: k, why: why };
      it2.after = function (good, got) { var r = {}; r[k] = 'ok'; if (!good) r[got] = 'no'; document.getElementById('lw').innerHTML = dzLine(lo, st, { res: r }); };
      return it2;
    });
  };

  var DZCMP = [{ v: 'k', h: '&#60;' }, { v: 'g', h: '&#62;' }, { v: 'e', h: '=' }];
  function dzPair() {
    var I = R(0, 9) * 100, t = one(['len', 'len', 'z', 'h', 'eq']), a, b;
    if (t === 'len') { a = I + R(2, 9) * 10; do { b = I + R(11, 99); } while (b % 10 === 0 || Math.floor(b / 10) * 10 === a); }   // 0,8 und 0,75
    else if (t === 'z') { a = I + R(1, 9) * 10; do { b = I + R(1, 9) * 10; } while (b === a); }
    else if (t === 'h') { a = I + R(1, 9); b = I + R(1, 9) * 10; }                                                                  // 0,07 und 0,7
    else { a = I + R(1, 9) * 10; b = a; }
    if (Math.random() < .5) { var x = a; a = b; b = x; }
    var sa = dzS(a), sb = t === 'eq' ? dzS(b, 2) : dzS(b);
    return [a, b, sa, sb];
  }
  GEN.dzvgl = function () {
    var plan = shuffle(['s', 's', 's', 'b', 'b', 'o', 'o', 'z', 's', 'o']);
    return plan.map(function (t) {
      if (t === 's') {
        var p = dzPair(), a = p[0], b = p[1], sg = a < b ? 'k' : a > b ? 'g' : 'e';
        return { head: S('Setze das richtige Zeichen ein.'), body: '<div class="card cmpq">' + p[2] + ' <b class="qb">?</b> ' + p[3] + '</div>', choices: DZCMP, cols: 3, ans: sg,
          why: S('Hänge Nullen an: ') + dzS(a, 2) + S(' und ') + dzS(b, 2) + '. ' + dzS(a) + ' ' + (sg === 'k' ? '&#60;' : sg === 'g' ? '&#62;' : '=') + ' ' + dzS(b) + '.' };
      }
      if (t === 'b') {
        var q = dzPair(); while (q[0] === q[1]) q = dzPair();
        var big = Math.max(q[0], q[1]);
        return { head: S('Welche Zahl ist größer?'), choices: shuffle([dzC(q[0]), dzC(q[1])]), ans: big, cols: 2,
          why: S('Hänge Nullen an: ') + dzS(q[0], 2) + S(' und ') + dzS(q[1], 2) + S('. Größer ist ') + dzS(big) + '.' };
      }
      if (t === 'o') {
        var I = R(0, 5) * 100, d = R(1, 8), c = uniq([I + d * 10, I + d, I + d * 10 + d, I + (d + 1) * 10 + (d === 1 ? 2 : 1), I + d * 11 + 10]).slice(0, 4);
        c = shuffle(c); var lab = c.map(function (v) { return dzS(v); }), idx = [0, 1, 2, 3], ans = idx.slice().sort(function (x, y) { return c[x] - c[y]; });
        return { kind: 'order', head: S('Ordne die Zahlen. Beginne mit der kleinsten Zahl.'), nums: idx, lab: lab, ans: ans,
          why: S('Vergleiche zuerst die Ganzen, dann die Zehntel, dann die Hundertstel: ') + ans.map(function (k) { return lab[k]; }).join(' &#60; ') + '.' };
      }
      var lo = R(0, 9) * 100 + R(1, 8) * 10, hi = lo + 10, m = lo + R(1, 9);
      return { head: S('Welche Zahl liegt zwischen ') + dzS(lo) + S(' und ') + dzS(hi) + S('?'), choices: dzThree(m, [m - lo + Math.floor(lo / 100) * 100, hi + R(1, 9), lo - R(1, 9)]), ans: m, cols: 3,
        why: S('Hänge Nullen an: ') + dzS(lo, 2) + S(' und ') + dzS(hi, 2) + S('. Dazwischen liegen ') + dzS(lo + 1) + '; ' + dzS(lo + 2) + ' … ' + dzS(hi - 1) + '.' };
    });
  };

  GEN.dzrund = function () {
    var plan = shuffle(['g', 'g', 'z', 'z', 'e', 'mg', 'mz', 'g', 'z', 'e']);
    return plan.map(function (t) {
      if (t === 'g' || t === 'mg' || t === 'e') {
        var h = dzR(t === 'e' ? 19 : 29, t === 'e' ? 2 : one([1, 2])), d = Math.floor(h % 100 / 10), r = Math.floor((h + 50) / 100), s = dzS(h);
        var why = S('Die erste Ziffer nach dem Komma ist ' + d + ': ' + (d >= 5 ? 'aufrunden' : 'abrunden') + '. ') + s + (t === 'e' ? ' €' : '') + ' ≈ ' + r + (t === 'e' ? ' €' : '') + '.';
        if (t === 'e') return { kind: 'inp', head: S('Runde auf ganze Euro.'), body: dzQ(s + ' € ≈ ', String(r), '€'), ans: 'e' + h, why: why };
        if (t === 'g') return { kind: 'inp', head: S('Runde auf Ganze.'), body: dzQ(s + ' ≈ ', String(r)), ans: 'g' + h, why: why };
        return { head: S('Runde ') + s + S(' auf Ganze.'), choices: dzThree(r * 100, [(r - 1) * 100, (r + 1) * 100, Math.floor(h / 10) * 10]), ans: r * 100, cols: 3, why: why };
      }
      var h2 = dzR(19, 2), d2 = h2 % 10, r2 = Math.floor((h2 + 5) / 10) * 10, s2 = dzS(h2), rs = dzS(r2, 1);
      var why2 = S('Die zweite Ziffer nach dem Komma ist ' + d2 + ': ' + (d2 >= 5 ? 'aufrunden' : 'abrunden') + '. ') + s2 + ' ≈ ' + rs + '.';
      if (t === 'z') return { kind: 'inp', head: S('Runde auf Zehntel.'), body: dzQ(s2 + ' ≈ ', rs), ans: 'z' + h2, why: why2 };
      return { head: S('Runde ') + s2 + S(' auf Zehntel.'), choices: dzThree(r2, [Math.floor(h2 / 10) * 10 === r2 ? r2 + 10 : Math.floor(h2 / 10) * 10, Math.floor((h2 + 50) / 100) * 100]).map(function (c) { c.h = dzS(c.v, 1); return c; }),
        ans: r2, cols: 3, why: why2 };
    });
  };

  GEN.dzadd = function () {
    var plan = shuffle(['k', 'k', 'h', 's', 'u', 'k', 'g', 's', 'u', 'h']);
    return plan.map(function (t) {
      if (t === 'k') {
        var plus = Math.random() < .6, a = R(0, 4) * 100 + R(1, 9) * 10, b = R(1, 9) * 10;
        if (!plus && a <= b) a += 100;
        var r = plus ? a + b : a - b, task = dzS(a) + (plus ? ' + ' : ' – ') + dzS(b);
        return { kind: 'inp', head: S('Rechne im Kopf.'), body: dzQ(task + ' = ', dzS(r)), ans: 'k' + task,
          why: S('Rechne mit Zehnteln: ' + (a / 10) + (plus ? ' + ' : ' – ') + (b / 10) + ' = ' + (r / 10) + ' Zehntel. ') + task + ' = ' + dzS(r) + '.' };
      }
      if (t === 'h') {
        var a2 = R(0, 3) * 100 + R(1, 9) * 10, b2 = R(1, 9), task2 = dzS(a2) + ' + ' + dzS(b2);
        return { kind: 'inp', head: S('Rechne im Kopf. Achte auf die Stellen.'), body: dzQ(task2 + ' = ', dzS(a2 + b2)), ans: 'h' + task2,
          why: dzS(a2) + S(' hat Zehntel, ') + dzS(b2) + S(' hat Hundertstel: ') + task2 + ' = ' + dzS(a2 + b2) + '.' };
      }
      if (t === 's' || t === 'u') {
        var x1, x2, ns;
        if (t === 's') { x1 = dzR(19, 2); x2 = dzR(9, 1); ns = Math.random() < .5 ? [dzS(x1), dzS(x2)] : [dzS(x2), dzS(x1)]; }
        else { x1 = dzR(19, one([1, 2])); if (x1 < 300) x1 += 500; do { x2 = R(101, x1 - 50); } while (x2 % 100 === 0); ns = [dzS(x1), dzS(x2)]; }
        var op = t === 's' ? '+' : '–', res = t === 's' ? dzH(ns[0]) + dzH(ns[1]) : dzH(ns[0]) - dzH(ns[1]);
        return karoItem({ ans: 'kr' + ns.join(op), why: S('Komma unter Komma. Fehlende Stellen sind Nullen. ') + ns[0] + ' ' + op + ' ' + ns[1] + ' = ' + dzS(res, 2) + '.' },
          '<div class="card sgw kin">' + dzKaro(ns, op) + '</div>', '<div class="sgw">' + dzKaroSol(ns, op) + '</div>', t === 's' ? TDZA : TDZS);
      }
      var nm = one(DZN), p1 = R(10, 90) * 5, p2 = R(10, 90) * 5, sum = p1 + p2, back = Math.random() < .5, pay = sum <= 500 ? 500 : 1000;
      var T = one([['Brötchen', 'eine Brezel'], ['ein Heft', 'einen Stift'], ['einen Apfelsaft', 'ein Brot']]);
      var st = nm + ' kauft ' + T[0] + ' für ' + dzS(p1, 2) + ' € und ' + T[1] + ' für ' + dzS(p2, 2) + ' €. ' +
        (back ? dzSie(nm).replace(/^./, function (c) { return c.toUpperCase(); }) + ' bezahlt mit ' + pay / 100 + ' €. Wie viel Geld bekommt ' + dzSie(nm) + ' zurück?' : 'Wie viel muss ' + dzSie(nm) + ' bezahlen?');
      var rr = back ? pay - sum : sum;
      return { kind: 'inp', head: S('Lies genau. Rechne.'), body: bStory(S(st)) + dzQ('', dzS(rr, 2), '€'), ans: 'g' + st,
        why: S(dzS(p1, 2) + ' € + ' + dzS(p2, 2) + ' € = ' + dzS(sum, 2) + ' €.' + (back ? ' ' + pay / 100 + ',00 € – ' + dzS(sum, 2) + ' € = ' + dzS(rr, 2) + ' €.' : '')) };
    });
  };

  GEN.dzzehn = function () {
    var plan = shuffle(['m10', 'm100', 'd10', 'd100', 'f', 'e', 'm10', 'd10', 'm100', 'e']);
    var EIN = [['m', 'cm', 100], ['€', 'ct', 100], ['cm', 'mm', 10]];
    return plan.map(function (t) {
      var a, f, r, mul;
      if (t === 'm10') { a = dzR(9, one([1, 2])); f = 10; mul = true; }
      else if (t === 'm100') { a = dzR(5, one([1, 2])); f = 100; mul = true; }
      else if (t === 'd10') { a = R(1, 999) * 10; if (a % 100 === 0) a += 10; f = 10; mul = false; }
      else if (t === 'd100') { a = R(1, 99) * 100; if (a % 1000 === 0) a += 100; f = 100; mul = false; }
      if (t === 'f' || t === 'e') {
        if (t === 'f') {
          var ff = one([10, 100]), mm = Math.random() < .5, x = mm ? dzR(9, 2) : R(1, 99) * 100, y = mm ? x * ff : x / ff;
          return { head: S('Welche Zahl fehlt?'), body: '<div class="card cmpq">' + dzS(x) + ' ' + (mm ? MP : ':') + ' <b class="qb">?</b> = ' + dzS(y) + '</div>', choices: nums([10, 100]), ans: ff, cols: 2,
            why: S('Das Komma ist ' + (ff === 10 ? '1 Stelle' : '2 Stellen') + ' nach ' + (mm ? 'rechts' : 'links') + ' gewandert: ' + (mm ? 'mal ' : 'geteilt durch ') + ff + '.') };
        }
        var E = one(EIN), down = Math.random() < .5, big = E[2] === 100 ? dzR(9, 2) : dzR(19, 1), small = big * E[2] / 100;
        if (!down) return { kind: 'inp', head: S('Rechne in die kleinere Einheit um.'), body: dzQ(dzS(big) + ' ' + E[0] + ' = ', dzS(small * 100), E[1]), ans: 'e' + big + E[0],
          why: S('1 ' + E[0] + ' = ' + E[2] + ' ' + E[1] + '. Rechne mal ' + E[2] + ': ') + dzS(big) + ' ' + E[0] + ' = ' + dzS(small * 100) + ' ' + E[1] + '.' };
        return { kind: 'inp', head: S('Rechne in die größere Einheit um.'), body: dzQ(dzS(small * 100) + ' ' + E[1] + ' = ', dzS(big), E[0]), ans: 'u' + big + E[0],
          why: S('1 ' + E[0] + ' = ' + E[2] + ' ' + E[1] + '. Rechne geteilt durch ' + E[2] + ': ') + dzS(small * 100) + ' ' + E[1] + ' = ' + dzS(big) + ' ' + E[0] + '.' };
      }
      r = mul ? a * f : a / f;
      var task = dzS(a) + ' ' + (mul ? MP : ':') + ' ' + f;
      return { kind: 'inp', head: S('Rechne.'), body: dzQ(task + ' = ', dzS(r)), ans: t + task,
        why: S((mul ? 'Mal ' : 'Geteilt durch ') + f + ': Das Komma wandert ' + (f === 10 ? '1 Stelle' : '2 Stellen') + ' nach ' + (mul ? 'rechts' : 'links') + '. ') + task + ' = ' + dzS(r) + '.' };
    });
  };

  GEN.dzmal = function () {
    var plan = shuffle(['m', 'm', 'mh', 'd', 'd', 'o', 's', 'm', 'd', 'o']);
    return plan.map(function (t) {
      var b = R(2, 9);
      if (t === 'm' || t === 'mh') {
        var a = t === 'm' ? R(0, 2) * 100 + R(1, 9) * 10 : one([R(1, 9), one([125, 225, 105, 115, 135, 145, 215, 245])]);
        if (a > 100 && a % 10) b = R(2, 4);
        var r = a * b, task = dzS(a) + ' ' + MP + ' ' + b;
        var n0 = String(a % 100 === 0 ? a / 100 : a % 10 === 0 ? a / 10 : a);
        return { kind: 'inp', head: S('Rechne.'), body: dzQ(task + ' = ', dzS(r)), ans: t + task,
          why: S('Ohne Komma: ' + n0 + ' ' + MP + ' ' + b + ' = ' + (+n0 * b) + '. ') + dzS(a) + S(' hat ' + (a % 10 ? '2 Stellen' : '1 Stelle') + ' nach dem Komma: ') + task + ' = ' + dzS(r) + '.' };
      }
      if (t === 'd') {
        var q = R(0, 1) * 100 + R(1, 9) * 10, aa = q * b, task2 = dzS(aa) + ' : ' + b;
        return { kind: 'inp', head: S('Rechne.'), body: dzQ(task2 + ' = ', dzS(q)), ans: 'd' + task2,
          why: S('Ohne Komma: ' + (aa / 10) + ' : ' + b + ' = ' + (q / 10) + '. Mit Komma: ') + task2 + ' = ' + dzS(q) + S('. Probe: ') + dzS(q) + ' ' + MP + ' ' + b + ' = ' + dzS(aa) + '.' };
      }
      if (t === 'o') {
        var x, bb, p; do { x = R(1, 4) * 100 + R(1, 9) * 10 + R(1, 9); bb = R(2, 3); p = x * bb; } while (p % 10 === 0);
        return { head: S('Ohne Komma: ' + x + ' ' + MP + ' ' + bb + ' = ' + p + '. Wie viel ist ') + dzS(x) + ' ' + MP + ' ' + bb + '?', choices: [dzC(p), dzC(p * 10), { v: p * 100, h: fmt(p) }],
          ans: p, cols: 3, why: dzS(x) + S(' hat 2 Stellen nach dem Komma. Also hat auch das Ergebnis 2 Stellen: ') + dzS(p) + '.' };
      }
      var nm = one(DZN), pr = R(3, 19) * 5, k = R(2, 5), tot = pr * k;
      var st = one([nm + ' kauft ' + k + ' Brezeln. Eine Brezel kostet ' + dzS(pr, 2) + ' €. Wie viel muss ' + dzSie(nm) + ' bezahlen?',
        k + ' Kinder teilen sich ' + dzS(tot, 2) + ' € gerecht. Wie viel bekommt jedes Kind?']);
      var div = st.indexOf('teilen') >= 0, res = div ? pr : tot;
      return { kind: 'inp', head: S('Lies genau. Rechne.'), body: bStory(S(st)) + dzQ('', dzS(res, 2), '€'), ans: 's' + st,
        why: S(div ? dzS(tot, 2) + ' € : ' + k + ' = ' + dzS(pr, 2) + ' €.' : dzS(pr, 2) + ' € ' + MP + ' ' + k + ' = ' + dzS(tot, 2) + ' €.') };
    });
  };

  TIP.dzstw = S('Vor dem Komma stehen die Ganzen. Die erste Ziffer nach dem Komma sind die Zehntel, die zweite die Hundertstel.');
  TIP.dzbr = S('1 Stelle nach dem Komma: Zehntel, Nenner 10. 2 Stellen nach dem Komma: Hundertstel, Nenner 100.');
  TIP.dzzs = S('Schaue zuerst: Wie groß ist ein Schritt? Zähle dann die Striche ab der ersten Zahl.');
  TIP.dzvgl = S('Hänge Nullen an, bis beide Zahlen gleich viele Stellen nach dem Komma haben. Der erste Unterschied entscheidet.');
  TIP.dzrund = S('Die Ziffer rechts neben der Rundungsstelle entscheidet: bei 0, 1, 2, 3, 4 abrunden, bei 5, 6, 7, 8, 9 aufrunden.');
  TIP.dzadd = S('Rechne mit Zehnteln wie mit Einern. Schriftlich: Komma unter Komma, fehlende Stellen sind Nullen.');
  TIP.dzzehn = S('Mal 10 oder 100: Das Komma wandert 1 oder 2 Stellen nach rechts. Geteilt durch 10 oder 100: nach links.');
  TIP.dzmal = S('Rechne zuerst ohne Komma. Das Ergebnis hat so viele Stellen nach dem Komma wie die Dezimalzahl.');

  // ============================================================ Rechnen mit Brüchen (6. Schuljahr): addieren, subtrahieren, gemeinsamer Nenner, mal und geteilt durch eine Zahl, Bruchteil von einem Bruch
  // Zahlenräume wie im Heft: Nenner bis 12 (bei Bruch mal Bruch bis 24), Ergebnisse höchstens 1, nicht kürzen (das Ergebnis wird so eingetragen, wie es entsteht).
  var RB2 = '#f2c48d', RBD = '#1b65df';
  function rbFill(i, a, b) { return i < a ? BFILL : (i < a + b ? RB2 : '#fff'); }
  function rbX(cx, cy, s) { return '<path d="M' + f1(cx - s) + ' ' + f1(cy - s) + ' L' + f1(cx + s) + ' ' + f1(cy + s) + ' M' + f1(cx + s) + ' ' + f1(cy - s) + ' L' + f1(cx - s) + ' ' + f1(cy + s) + '" stroke="' + INK + '" stroke-width="4" stroke-linecap="round"/>'; }
  function rbPie(n, a, b, cross, mw) {
    var r = 80, c = r + 4, s = '', d = 360 / n, A = -90;
    for (var i = 0; i < n; i++) {
      var a0 = A * Math.PI / 180, a1 = (A + d) * Math.PI / 180;
      s += '<path d="M' + c + ' ' + c + ' L' + f1(c + r * Math.cos(a0)) + ' ' + f1(c + r * Math.sin(a0)) + ' A' + r + ' ' + r + ' 0 ' + (d > 180 ? 1 : 0) + ' 1 ' + f1(c + r * Math.cos(a1)) + ' ' + f1(c + r * Math.sin(a1)) + ' Z" fill="' + rbFill(i, a, b) + '" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>';
      A += d;
    }
    A = -90;
    for (var j = 0; j < n; j++) { if (cross && j >= a - cross && j < a) { var am = (A + d / 2) * Math.PI / 180; s += rbX(c + r * .6 * Math.cos(am), c + r * .6 * Math.sin(am), 12); } A += d; }
    return '<svg class="brf" viewBox="0 0 ' + 2 * c + ' ' + 2 * c + '" style="max-width:' + (mw || 2 * c) + 'px">' + s + '</svg>';
  }
  function rbStrip(n, a, b, cross, seps, mw) {
    var w = 420, h = 64, q = w / n, s = '';
    for (var i = 0; i < n; i++) s += '<rect x="' + f1(3 + i * q) + '" y="3" width="' + f1(q) + '" height="' + h + '" fill="' + rbFill(i, a, b) + '" stroke="' + INK + '" stroke-width="3"/>';
    for (var j = 0; j < n; j++) if (cross && j >= a - cross && j < a) s += rbX(3 + (j + .5) * q, 3 + h / 2, Math.min(q, h) * .24);
    (seps || []).forEach(function (k) { var x = f1(3 + k * q); s += '<line x1="' + x + '" y1="0" x2="' + x + '" y2="' + (h + 6) + '" stroke="' + INK + '" stroke-width="9"/>'; });
    return '<svg class="brf" viewBox="0 0 ' + (w + 6) + ' ' + (h + 6) + '" style="max-width:' + (mw || w + 6) + 'px">' + s + '</svg>';
  }
  function rbArea(cols, a, rows, b, mw) {   // Rechteck: cols Spalten (a hellblau), rows Zeilen (gestrichelt), b Zeilen der blauen Spalten dunkel
    var W = 360, H = 220, cw = W / cols, rh = H / rows, s = '';
    for (var x = 0; x < cols; x++) for (var y = 0; y < rows; y++) s += '<rect x="' + f1(3 + x * cw) + '" y="' + f1(3 + y * rh) + '" width="' + f1(cw) + '" height="' + f1(rh) + '" fill="' + (x < a ? (y < b ? RBD : BFILL) : '#fff') + '"/>';
    for (var i = 1; i < cols; i++) s += '<line x1="' + f1(3 + i * cw) + '" y1="3" x2="' + f1(3 + i * cw) + '" y2="' + (H + 3) + '" stroke="' + INK + '" stroke-width="3"/>';
    for (var k = 1; k < rows; k++) s += '<line x1="3" y1="' + f1(3 + k * rh) + '" x2="' + (W + 3) + '" y2="' + f1(3 + k * rh) + '" stroke="' + INK + '" stroke-width="3" stroke-dasharray="12 9"/>';
    s += '<rect x="3" y="3" width="' + W + '" height="' + H + '" fill="none" stroke="' + INK + '" stroke-width="5"/>';
    return '<svg class="brf" viewBox="0 0 ' + (W + 6) + ' ' + (H + 6) + '" style="max-width:' + (mw || 300) + 'px">' + s + '</svg>';
  }
  function rbQ(t) { return '<div class="card cmpq rbq2">' + t + '</div>'; }
  function rbO(o) { return '<span class="rbo">' + o + '</span>'; }
  function rbG(t) { return '<span class="rbg">' + t + '</span>'; }   // Rechenschritt, der nicht umbrochen wird (Umbruch nur vor „=“)
  function rbF(z, n) { return FR(z, n); }
  function rbWrong(z, n, extra) {   // typische Fehler als Auswahl (Nenner addiert, Zähler und Nenner vertauscht …)
    return fracChoices(z, n, extra);
  }
  function rbAB(maxN) { for (;;) { var n = R(3, maxN || 12), a = R(1, n - 2), b = R(1, n - a); if (a + b < n || Math.random() < .15) return [a, b, n]; } }
  var RBM = [[2, 4], [2, 6], [2, 8], [2, 10], [2, 12], [3, 6], [3, 9], [3, 12], [4, 8], [4, 12], [5, 10], [6, 12]];
  function rbPair(op) {   // a/n1 ± b/n2 mit n2 Vielfaches von n1, Ergebnis zwischen 0 und 1
    for (;;) {
      var P = one(RBM), n1 = P[0], m = P[1], f = m / n1, a = R(1, n1 - 1), b = R(1, m - 1), A = a * f;
      var r = op === '+' ? A + b : A - b;
      if (r > 0 && r <= m && (op === '–' || r < m || Math.random() < .2)) {
        if (op === '+' && Math.random() < .5) return { a: b, n1: m, b: a, n2: n1, A: b, B: A, m: m, r: r, f: f, swap: true };
        return { a: a, n1: n1, b: b, n2: m, A: A, B: b, m: m, r: r, f: f };
      }
    }
  }
  var RBNM = ['Mia', 'Ben', 'Ayla', 'Jonas'];

  GEN.rbadd = function () {
    var plan = shuffle(['bild', 'bild', 'in', 'in', 'in', 'fehlt', 'fehlt', 'mc', 'jn', 'in']);
    return plan.map(function (t) {
      var q = rbAB(12), a = q[0], b = q[1], n = q[2], r = a + b;
      var why = S('Zähler plus Zähler: ' + a + ' + ' + b + ' = ' + r + '. Der Nenner bleibt ' + n + ': ') + FR(a, n) + ' + ' + FR(b, n) + ' = ' + FR(r, n) + '.';
      if (t === 'bild') { if (n > 10) n = R(4, 10), a = R(1, n - 2), b = R(1, n - 1 - a), r = a + b;
        var fig = Math.random() < .5 ? rbPie(n, a, b, 0, 220) : rbStrip(n, a, b, 0, null, 420);
        return { kind: 'inp', head: S('Blau und orange zusammen: Welcher Bruch ist das? Trage Zähler und Nenner ein.'), body: figCard(fig) + rbQ(FR(a, n) + rbO('+') + FR(b, n) + rbO('=') + FXK(r, n)), ans: 'b' + a + '+' + b + '/' + n,
          why: S(a + ' blaue und ' + b + ' orange Teile sind ' + r + ' von ' + n + ' Teilen: ') + FR(r, n) + '.' }; }
      if (t === 'in') return { kind: 'inp', head: S('Addiere. Trage Zähler und Nenner ein.'), body: rbQ(FR(a, n) + rbO('+') + FR(b, n) + rbO('=') + FXK(r, n)), ans: 'i' + a + '+' + b + '/' + n, why: why };
      if (t === 'fehlt') return { kind: 'inp', head: S('Welcher Zähler fehlt?'), body: rbQ(FR(a, n) + rbO('+') + FX(b, n, 'n') + rbO('=') + FR(r, n)), ans: 'f' + a + '+' + b + '/' + n,
        why: S(a + ' plus ' + b + ' ist ' + r + '. Es fehlt ') + FR(b, n) + '.' };
      if (t === 'mc') return { head: S('Was ist ') + FR(a, n) + ' + ' + FR(b, n) + S('?'), choices: rbWrong(r, n, [[r, 2 * n], [a + b, n + 1], [r + 1, n]]), ans: r + '/' + n, cols: 3, why: why };
      var yes = Math.random() < .5, nm = one(RBNM);
      var shown = yes ? [r, n] : one([[r, 2 * n], [r + 1, n]]);
      if (!yes && shown[1] > 24) shown = [r + 1, n];
      return { head: S(nm + ' hat gerechnet. Stimmt das?'), body: rbQ(FR(a, n) + rbO('+') + FR(b, n) + rbO('=') + FR(shown[0], shown[1])), choices: JN, cols: 2, ans: yes ? 'j' : 'n',
        why: yes ? why : S('Der Nenner bleibt gleich. Richtig ist ') + FR(r, n) + '.' };
    });
  };

  GEN.rbsub = function () {
    var plan = shuffle(['bild', 'bild', 'in', 'in', 'ganz', 'ganz', 'fehlt', 'mc', 'in', 'zeichen']);
    return plan.map(function (t) {
      var n = R(3, 12), a = R(2, n), b = R(1, a - 1), r = a - b;
      var why = S('Zähler minus Zähler: ' + a + ' – ' + b + ' = ' + r + '. Der Nenner bleibt ' + n + ': ') + FR(a, n) + ' – ' + FR(b, n) + ' = ' + FR(r, n) + '.';
      if (t === 'bild') { if (n > 10) { n = R(4, 10); a = R(2, n); b = R(1, a - 1); r = a - b; }
        var fig = Math.random() < .5 ? rbPie(n, a, 0, b, 220) : rbStrip(n, a, 0, b, null, 420);
        return { kind: 'inp', head: S('Die durchgestrichenen Teile werden weggenommen. Welcher Bruch bleibt?'), body: figCard(fig) + rbQ(FR(a, n) + rbO('–') + FR(b, n) + rbO('=') + FXK(r, n)), ans: 'b' + a + '-' + b + '/' + n,
          why: S('Von ' + a + ' gefärbten Teilen werden ' + b + ' weggenommen. Es bleiben ' + r + ' Teile: ') + FR(r, n) + '.' }; }
      if (t === 'in') return { kind: 'inp', head: S('Subtrahiere. Trage Zähler und Nenner ein.'), body: rbQ(FR(a, n) + rbO('–') + FR(b, n) + rbO('=') + FXK(r, n)), ans: 'i' + a + '-' + b + '/' + n, why: why };
      if (t === 'ganz') { var g = R(1, n - 1);
        return { kind: 'inp', head: S('Wie viel fehlt bis zum Ganzen? Schreibe zuerst 1 als Bruch.'), body: rbQ(rbG('1' + rbO('–') + FR(g, n)) + rbG(rbO('=') + FX(n, n, 'n') + rbO('–') + FR(g, n)) + rbG(rbO('=') + FX(n - g, n, 'n'))), ans: 'g' + g + '/' + n,
          why: S('Ein Ganzes sind ') + FR(n, n) + '. ' + FR(n, n) + ' – ' + FR(g, n) + ' = ' + FR(n - g, n) + '.' }; }
      if (t === 'fehlt') return { kind: 'inp', head: S('Welcher Zähler fehlt?'), body: rbQ(FR(a, n) + rbO('–') + FX(b, n, 'n') + rbO('=') + FR(r, n)), ans: 'f' + a + '-' + b + '/' + n,
        why: S(a + ' minus ' + b + ' ist ' + r + '. Es fehlt ') + FR(b, n) + '.' };
      if (t === 'mc') return { head: S('Was ist ') + FR(a, n) + ' – ' + FR(b, n) + S('?'), choices: rbWrong(r, n, [[r, n + 1], [a + b <= n ? a + b : r + 1, n], [r + 1, n]]), ans: r + '/' + n, cols: 3, why: why };
      var plus = Math.random() < .5, x = plus ? R(1, n - 2) : R(2, n), y = plus ? R(1, n - 1 - x) : R(1, x - 1), z = plus ? x + y : x - y;
      return { head: S('Plus oder minus?'), body: rbQ(FR(x, n) + ' <b class="qb">?</b> ' + FR(y, n) + rbO('=') + FR(z, n)), choices: [{ v: 'p', h: '+' }, { v: 'm', h: '–' }], cols: 2, ans: plus ? 'p' : 'm',
        why: S(plus ? 'Das Ergebnis ist größer: plus. ' + x + ' + ' + y + ' = ' + z + '.' : 'Das Ergebnis ist kleiner: minus. ' + x + ' – ' + y + ' = ' + z + '.') };
    });
  };

  GEN.rbnenner = function () {
    var plan = shuffle(['erw', 'erw', 'add', 'add', 'add', 'sub', 'sub', 'mc', 'mc', 'sub']);
    return plan.map(function (t) {
      if (t === 'erw') { var P = one(RBM), n = P[0], m = P[1], f = m / n, z = R(1, n - 1);
        return { kind: 'inp', head: S('Erweitere auf den Nenner ' + m + '.'), body: ewCard(FR(z, n) + BOG(MP, f) + FX(z * f, m, 'n')), ans: 'e' + z + '/' + n + '>' + m,
          why: S(n + ' · ' + f + ' = ' + m + '. Also auch ' + z + ' · ' + f + ' = ' + z * f + ': ') + FR(z, n) + ' = ' + FR(z * f, m) + '.' }; }
      if (t === 'mc') { var Q = one(RBM), a1 = R(1, Q[0] - 1), b1 = R(1, Q[1] - 1), w = uniq([Q[0], Q[0] + Q[1], Q[1] * 2]).filter(function (v) { return v !== Q[1]; }).slice(0, 2);
        return { head: S('Welcher Nenner ist der gemeinsame Nenner von ') + FR(a1, Q[0]) + S(' und ') + FR(b1, Q[1]) + S('?'), choices: shuffle(nums([Q[1]].concat(w))), ans: Q[1], cols: 3,
          why: S(Q[1] + ' ist ein Vielfaches von ' + Q[0] + '. Darum ist ' + Q[1] + ' der gemeinsame Nenner.') }; }
      var op = t === 'add' ? '+' : '–', p = rbPair(op);
      var steps = FR(p.a, p.n1) + ' ' + op + ' ' + FR(p.b, p.n2) + ' = ' + FR(p.A, p.m) + ' ' + op + ' ' + FR(p.B, p.m) + ' = ' + FR(p.r, p.m) + '.';
      return { kind: 'inp', head: S('Bringe zuerst auf den gemeinsamen Nenner ' + p.m + '. Rechne dann.'), body: rbQ(rbG(FR(p.a, p.n1) + rbO(op) + FR(p.b, p.n2)) + rbG(rbO('=') + FX(p.A, p.m, 'n') + rbO(op) + FX(p.B, p.m, 'n')) + rbG(rbO('=') + FXK(p.r, p.m))), ans: t + p.a + '/' + p.n1 + op + p.b + '/' + p.n2,
        sol: '<div class="card cmpq sm">' + steps + '</div>', why: S('Der gemeinsame Nenner ist ' + p.m + '. ') + steps };
    });
  };

  function rbStory(kind) {
    var nm = one(RBNM), er = nm === 'Ben' || nm === 'Jonas' ? 'er' : 'sie';
    if (kind === 'plus') { var q = rbAB(12), a = q[0], b = q[1], n = q[2];
      var T = one([[nm + ' isst [' + a + '/' + n + '] einer Pizza. Danach isst ' + er + ' noch [' + b + '/' + n + ']. Wie viel isst ' + er + ' zusammen?', ''],
        [nm + ' trinkt [' + a + '/' + n + '] l Saft und dann noch [' + b + '/' + n + '] l. Wie viel trinkt ' + er + ' insgesamt?', 'l'],
        [nm + ' läuft [' + a + '/' + n + '] km und danach [' + b + '/' + n + '] km. Wie weit läuft ' + er + ' zusammen?', 'km']]);
      return { t: T[0], u: T[1], z: a + b, n: n, why: FR(a, n) + ' + ' + FR(b, n) + ' = ' + FR(a + b, n) + '.' }; }
    var n2 = R(3, 12), x = R(2, n2), y = R(1, x - 1);
    var T2 = one([['Im Krug sind [' + x + '/' + n2 + '] l Saft. ' + nm + ' gießt [' + y + '/' + n2 + '] l aus. Wie viel bleibt im Krug?', 'l'],
      ['Ein Band ist [' + x + '/' + n2 + '] m lang. ' + nm + ' schneidet [' + y + '/' + n2 + '] m ab. Wie lang ist der Rest?', 'm'],
      [nm + ' hat [' + x + '/' + n2 + '] einer Torte. ' + er.replace(/^./, function (c) { return c.toUpperCase(); }) + ' verschenkt [' + y + '/' + n2 + ']. Wie viel bleibt?', '']]);
    return { t: T2[0], u: T2[1], z: x - y, n: n2, why: FR(x, n2) + ' – ' + FR(y, n2) + ' = ' + FR(x - y, n2) + '.' };
  }
  GEN.rbsach = function () {
    var plan = shuffle(['p', 'p', 'm', 'm', 'w', 'w', 'p', 'm', 'w', 'g']);
    return plan.map(function (t) {
      if (t === 'w') { var k = Math.random() < .5 ? 'plus' : 'minus', st = rbStory(k);
        return { head: S('Plus oder minus? Du musst nicht rechnen.'), body: bStory(TF(st.t)), choices: [{ v: 'plus', h: S('plus') }, { v: 'minus', h: S('minus') }], cols: 2, ans: k,
          why: S(k === 'plus' ? 'Es kommt etwas dazu: plus. ' : 'Es geht etwas weg: minus. ') + st.why }; }
      if (t === 'g') { var p = rbPair('+'), nm = one(RBNM);
        var tx = nm + ' geht [' + p.a + '/' + p.n1 + '] km zum Bäcker und dann [' + p.b + '/' + p.n2 + '] km zur Schule. Wie weit geht ' + (nm === 'Ben' || nm === 'Jonas' ? 'er' : 'sie') + ' insgesamt?';
        return { kind: 'inp', head: S('Lies genau. Rechne. Trage das Ergebnis ein.'), body: bStory(TF(tx)) + '<div class="card cmpq">' + FXK(p.r, p.m) + '<span class="pfu2">km</span></div>', ans: 'g' + tx,
          why: FR(p.a, p.n1) + ' + ' + FR(p.b, p.n2) + ' = ' + FR(p.A, p.m) + ' + ' + FR(p.B, p.m) + ' = ' + FR(p.r, p.m) + S(' km.') }; }
      var s2 = rbStory(t === 'p' ? 'plus' : 'minus');
      return { kind: 'inp', head: S('Lies genau. Rechne. Trage das Ergebnis ein.'), body: bStory(TF(s2.t)) + '<div class="card cmpq">' + FXK(s2.z, s2.n) + (s2.u ? '<span class="pfu2">' + s2.u + '</span>' : '') + '</div>', ans: t + s2.t, why: s2.why };
    });
  };

  GEN.rbmal = function () {
    var plan = shuffle(['plus', 'plus', 'in', 'in', 'in', 'fehlt', 'fehlt', 'bild', 'jn', 'in']);
    return plan.map(function (t) {
      var n, z, k; do { n = R(3, 12); z = R(1, n - 1); k = R(2, 5); } while (k * z > n);
      var why = S('Zähler mal Zahl: ' + k + ' · ' + z + ' = ' + k * z + '. Der Nenner bleibt ' + n + ': ') + k + ' · ' + FR(z, n) + ' = ' + FR(k * z, n) + '.';
      if (t === 'plus') { var pl = []; for (var j = 0; j < k; j++) pl.push(FR(z, n));
        return { kind: 'inp', head: S('Rechne als Plusaufgabe.'), body: rbQ(k + rbO(MP) + FR(z, n) + rbO('=') + pl.join(rbO('+')) + rbO('=') + FXK(k * z, n)), ans: 'p' + k + '*' + z + '/' + n, why: why }; }
      if (t === 'in') return { kind: 'inp', head: S('Rechne. Trage Zähler und Nenner ein.'), body: rbQ(k + rbO(MP) + FR(z, n) + rbO('=') + FXK(k * z, n)), ans: 'i' + k + '*' + z + '/' + n, why: why };
      if (t === 'fehlt') return { kind: 'inp', head: S('Welche Zahl fehlt?'), body: rbQ(nin(k) + rbO(MP) + FR(z, n) + rbO('=') + FR(k * z, n)), ans: 'f' + k + '*' + z + '/' + n,
        why: S(k + ' · ' + z + ' = ' + k * z + '. Es fehlt die ' + k + '.') };
      if (t === 'bild') { var nn = one([3, 4, 5, 6, 8]), zz = R(1, Math.floor(nn / 2)), kk = Math.min(R(2, 4), Math.floor(nn / zz)), figs = '';
        for (var i = 0; i < kk; i++) figs += bPie(nn, firstK(zz), { mw: 110 });
        return { kind: 'inp', head: S('Jeder Kreis zeigt denselben Bruch. Wie viel ist es zusammen?'), body: '<div class="card brfc rbfs">' + figs + '</div>' + rbQ(kk + rbO(MP) + FR(zz, nn) + rbO('=') + FXK(kk * zz, nn)), ans: 'b' + kk + '*' + zz + '/' + nn,
          why: S(kk + ' · ' + zz + ' = ' + kk * zz + ': ') + FR(kk * zz, nn) + '.' }; }
      var yes = k * z === n || Math.random() < .4; if (yes && k * z !== n) { for (;;) { n = R(3, 12); k = one([2, 3, 4]); if (n % k === 0) { z = n / k; break; } } }
      return { head: S('Ist das Ergebnis ein Ganzes?'), body: rbQ(k + rbO(MP) + FR(z, n)), choices: JN, cols: 2, ans: k * z === n ? 'j' : 'n',
        why: S(k + ' · ' + z + ' = ' + k * z + '. ') + FR(k * z, n) + S(k * z === n ? ' ist ein Ganzes.' : ' ist kein Ganzes. Zähler und Nenner sind verschieden.') };
    });
  };

  GEN.rbteil = function () {
    var plan = shuffle(['in', 'in', 'in', 'bild', 'bild', 'fehlt', 'fehlt', 'jn', 'probe', 'in']);
    return plan.map(function (t) {
      var n, k, g; do { n = R(3, 12); k = R(2, 5); g = R(1, Math.floor((n - 1) / k)); } while (g * k >= n || g < 1);
      var z = g * k;
      var why = S('Zähler geteilt durch die Zahl: ' + z + ' : ' + k + ' = ' + g + '. Der Nenner bleibt ' + n + ': ') + FR(z, n) + ' : ' + k + ' = ' + FR(g, n) + '.';
      if (t === 'in') return { kind: 'inp', head: S('Teile. Trage Zähler und Nenner ein.'), body: rbQ(FR(z, n) + rbO(':') + k + rbO('=') + FXK(g, n)), ans: 'i' + z + '/' + n + ':' + k, why: why };
      if (t === 'bild') { var seps = []; for (var j = 1; j < k; j++) seps.push(j * g);
        return { kind: 'inp', head: S('Die dicken Striche teilen gerecht. Wie viel ist ein Teil?'), body: figCard(rbStrip(n, z, 0, 0, seps, 420)) + rbQ(FR(z, n) + rbO(':') + k + rbO('=') + FXK(g, n)), ans: 'b' + z + '/' + n + ':' + k, why: why }; }
      if (t === 'fehlt') return { kind: 'inp', head: S('Welche Zahl fehlt?'), body: rbQ(FR(z, n) + rbO(':') + nin(k) + rbO('=') + FR(g, n)), ans: 'f' + z + '/' + n + ':' + k,
        why: S(z + ' : ' + k + ' = ' + g + '. Es fehlt die ' + k + '.') };
      if (t === 'probe') return { head: S('Welche Malaufgabe passt als Probe zu ') + FR(z, n) + ' : ' + k + ' = ' + FR(g, n) + S('?'),
        choices: shuffle([{ v: 'r', h: FR(g, n) + ' · ' + k + ' = ' + FR(z, n) }, { v: 'w1', h: FR(z, n) + ' · ' + k + ' = ' + FR(z * k > 24 ? z + 1 : z * k, n) }, { v: 'w2', h: FR(g, n) + ' · ' + n + ' = ' + FR(g * n, n) }]), ans: 'r', cols: 1,
        why: S('Die Probe ist die Umkehraufgabe: ') + FR(g, n) + ' · ' + k + ' = ' + FR(z, n) + '.' };
      var yes = Math.random() < .5, shown = yes ? [g, n] : one([[g, n * k], [z, Math.min(24, n * k)]]);
      if (!yes && shown[0] * n === g * shown[1]) shown = [g + 1, n];
      return { head: S(one(RBNM) + ' hat geteilt. Stimmt das?'), body: rbQ(FR(z, n) + rbO(':') + k + rbO('=') + FR(shown[0], shown[1])), choices: JN, cols: 2, ans: yes ? 'j' : 'n',
        why: yes ? why : S('Nur der Zähler wird geteilt, der Nenner bleibt. Richtig ist ') + FR(g, n) + '.' };
    });
  };

  var RBV = [[2, 3], [2, 4], [2, 5], [2, 6], [3, 3], [3, 4], [2, 8], [4, 4], [3, 5], [4, 5], [2, 10], [3, 6], [3, 8], [4, 6]];
  GEN.rbvon = function () {
    var plan = shuffle(['bild', 'bild', 'bild', 'in', 'in', 'in', 'von', 'von', 'jn', 'in']);
    return plan.map(function (t) {
      var P = one(RBV), n = P[0], m = P[1], a = R(1, n - 1), b = R(1, m - 1);
      if (Math.random() < .5) { var s = n; n = m; m = s; s = a; a = b; b = s; }
      var why = S('Zähler mal Zähler: ' + a + ' · ' + b + ' = ' + a * b + '. Nenner mal Nenner: ' + n + ' · ' + m + ' = ' + n * m + '. ') + FR(a * b, n * m) + '.';
      if (t === 'bild') { var cols = one([3, 4, 5]), ca = R(1, cols - 1), rows = one([2, 3]), rb = R(1, rows - 1);
        return { kind: 'inp', head: S('Wie viel vom Ganzen ist dunkelblau? Trage Zähler und Nenner ein.'), body: figCard(rbArea(cols, ca, rows, rb, 300)) + rbQ(FR(rb, rows) + ' ' + S('von') + ' ' + FR(ca, cols) + rbO('=') + FXK(ca * rb, cols * rows)),
          ans: 'b' + cols + ca + rows + rb, why: S('Das Rechteck hat ' + cols * rows + ' kleine Teile. ' + ca * rb + ' davon sind dunkelblau: ') + FR(ca * rb, cols * rows) + '.' }; }
      if (t === 'in') return { kind: 'inp', head: S('Rechne: Zähler mal Zähler, Nenner mal Nenner.'), body: rbQ(FR(a, n) + rbO(MP) + FR(b, m) + rbO('=') + FXK(a * b, n * m)), ans: 'i' + a + '/' + n + '*' + b + '/' + m, why: why };
      if (t === 'von') return { kind: 'inp', head: S('„von“ heißt „mal“. Rechne.'), body: rbQ(FR(a, n) + ' ' + S('von') + ' ' + FR(b, m) + rbO('=') + FXK(a * b, n * m)), ans: 'v' + a + '/' + n + '*' + b + '/' + m, why: why };
      var yes = Math.random() < .5, shown = yes ? [a * b, n * m] : one([[a + b, n + m], [a * b, n + m]]);
      return { head: S(one(RBNM) + ' hat gerechnet. Stimmt das?'), body: rbQ(FR(a, n) + rbO(MP) + FR(b, m) + rbO('=') + FR(shown[0], shown[1])), choices: JN, cols: 2, ans: yes ? 'j' : 'n',
        why: yes ? why : S('Bei mal wird nicht addiert. ') + why };
    });
  };

  GEN.rbsach2 = function () {
    var plan = shuffle(['mal', 'mal', 'teil', 'teil', 'von', 'von', 'w', 'w', 'w', 'mal']);
    return plan.map(function (t) {
      var nm = one(RBNM), er = nm === 'Ben' || nm === 'Jonas' ? 'er' : 'sie';
      function mk(kind) {
        if (kind === 'mal') { var n, z, k; do { n = R(4, 12); z = R(1, 3); k = R(2, 5); } while (k * z > n);
          var T = one([['Für einen Pfannkuchen braucht ' + nm + ' [' + z + '/' + n + '] l Milch. ' + er.replace(/^./, function (c) { return c.toUpperCase(); }) + ' macht ' + k + ' Pfannkuchen. Wie viel Milch braucht ' + er + '?', 'l'],
            [nm + ' läuft jeden Tag [' + z + '/' + n + '] km. Wie weit läuft ' + er + ' in ' + k + ' Tagen?', 'km']]);
          return { t: T[0], u: T[1], z: k * z, n: n, why: k + ' · ' + FR(z, n) + ' = ' + FR(k * z, n) + '.' }; }
        if (kind === 'teil') { var n2, k2, g; do { n2 = R(4, 12); k2 = R(2, 4); g = R(1, 3); } while (g * k2 >= n2);
          var T2 = one([[nm + ' hat [' + g * k2 + '/' + n2 + '] m Band. ' + er.replace(/^./, function (c) { return c.toUpperCase(); }) + ' schneidet es in ' + k2 + ' gleich lange Stücke. Wie lang ist ein Stück?', 'm'],
            [k2 + ' Kinder teilen sich [' + g * k2 + '/' + n2 + '] einer Pizza gerecht. Wie viel bekommt jedes Kind?', '']]);
          return { t: T2[0], u: T2[1], z: g, n: n2, why: FR(g * k2, n2) + ' : ' + k2 + ' = ' + FR(g, n2) + '.' }; }
        var P = one([[2, 3], [2, 4], [2, 5], [3, 4], [2, 6]]), b = R(1, P[1] - 1);
        var T3 = one([['Vom Kuchen ist noch [' + b + '/' + P[1] + '] übrig. ' + nm + ' isst [1/' + P[0] + '] davon. Wie viel vom ganzen Kuchen ist das?', ''],
          ['[' + b + '/' + P[1] + '] des Beetes sind Blumen. Auf [1/' + P[0] + '] davon wachsen Rosen. Wie viel vom ganzen Beet ist das?', '']]);
        return { t: T3[0], u: T3[1], z: b, n: P[0] * P[1], why: FR(1, P[0]) + ' · ' + FR(b, P[1]) + ' = ' + FR(b, P[0] * P[1]) + '.' };
      }
      if (t === 'w') { var kind = one(['mal', 'teil', 'von']), st = mk(kind), op = kind === 'teil' ? 'geteilt' : 'mal';
        return { head: S('Mal oder geteilt? Du musst nicht rechnen.'), body: bStory(TF(st.t)), choices: [{ v: 'mal', h: S('mal') }, { v: 'geteilt', h: S('geteilt') }], cols: 2, ans: op,
          why: S(kind === 'teil' ? 'Gerecht teilen oder in gleiche Stücke schneiden: geteilt. ' : (kind === 'mal' ? 'Mehrmals gleich viel: mal. ' : 'Ein Teil von einem Teil: mal. ')) + st.why }; }
      var s2 = mk(t);
      return { kind: 'inp', head: S('Lies genau. Rechne. Trage das Ergebnis ein.'), body: bStory(TF(s2.t)) + '<div class="card cmpq">' + FXK(s2.z, s2.n) + (s2.u ? '<span class="pfu2">' + s2.u + '</span>' : '') + '</div>', ans: t + s2.t, why: s2.why };
    });
  };
  TIP.rbadd = S('Gleiche Nenner: Addiere die Zähler. Der Nenner bleibt gleich. Die Nenner werden nicht addiert.');
  TIP.rbsub = S('Gleiche Nenner: Subtrahiere die Zähler. Der Nenner bleibt gleich. Ein Ganzes kannst du als Bruch schreiben, zum Beispiel ') + FR(8, 8) + '.';
  TIP.rbnenner = S('Passt der kleinere Nenner in den größeren? Dann ist der größere Nenner der gemeinsame Nenner. Erweitere den anderen Bruch: ') + FR(1, 2) + ' = ' + FR(2, 4) + '.';
  TIP.rbsach = S('Kommt etwas dazu, rechnest du plus. Geht etwas weg oder bleibt etwas übrig, rechnest du minus.');
  TIP.rbmal = S('Bruch mal Zahl: Nimm den Zähler mal die Zahl. Der Nenner bleibt gleich.');
  TIP.rbteil = S('Bruch geteilt durch Zahl: Teile den Zähler durch die Zahl. Der Nenner bleibt gleich.');
  TIP.rbvon = S('„von“ heißt „mal“. Rechne Zähler mal Zähler und Nenner mal Nenner.');
  TIP.rbsach2 = S('Mehrmals gleich viel oder ein Teil von einem Teil: mal. Gerecht teilen: geteilt.');

  // ============================================================ Grundlagen der Geometrie II (6. Schuljahr): Kreis, Winkel, Winkelarten, Winkel messen und zeichnen, Achsen- und Punktsymmetrie
  // Wie im Heft: Punkte als ×, Winkel mit Bogen und griechischem Buchstaben, rechte Winkel mit Viertelkreis und Punkt; Geodreieck vereinfacht (außen 0° rechts, innen 0° links).
  var G2DF = '#e7f0fe', G2DL = '#508ef6';
  function g2P(S, a, r) { return [S[0] + r * Math.cos(a * Math.PI / 180), S[1] - r * Math.sin(a * Math.PI / 180)]; }
  function g2Arc(S, a1, a2, r, c, sw) {
    var d = ((a2 - a1) % 360 + 360) % 360, p1 = g2P(S, a1, r), p2 = g2P(S, a2, r);
    return '<path d="M' + f1(p1[0]) + ' ' + f1(p1[1]) + ' A' + r + ' ' + r + ' 0 ' + (d > 180 ? 1 : 0) + ' 0 ' + f1(p2[0]) + ' ' + f1(p2[1]) + '" fill="none" stroke="' + (c || INK) + '" stroke-width="' + (sw || 4) + '"/>';
  }
  function g2NameR(size, fs) {   // Winkelname im Bogen: [Abstand des Buchstabens vom Scheitelpunkt, Bogenradius]
    fs = fs || 32;
    if (Math.abs(size - 90) < .01) return [fs * 1.5, fs * 2.3];
    var d = Math.max(fs * 1.15, fs * .55 / Math.sin(Math.min(size, 180) / 2 * Math.PI / 180));
    return [d, d + fs * .88];
  }
  function g2WinkR(size, name, r) { return name ? Math.max(r || 40, g2NameR(size)[1]) : (r || 40); }
  function g2Wink(S, a1, size, L1, L2, c, name, r) {   // Winkel ab S: Schenkel in Richtung a1 und a1 + size; Name im Bogen
    c = c || INK; r = g2WinkR(size, name, r); L2 = L2 || L1;
    var p1 = g2P(S, a1, L1), p2 = g2P(S, a1 + size, L2);
    var o = ln(S[0], S[1], p1[0], p1[1], c, 5) + ln(S[0], S[1], p2[0], p2[1], c, 5);
    if (Math.abs(size - 90) < .01) { var m = g2P(S, a1 + 45, name ? 20 : r * .45); o += g2Arc(S, a1, a1 + 90, r, c, 4) + dt(m[0], m[1], 4, c); }
    else if (size) o += g2Arc(S, a1, a1 + size, r, c, 4);
    if (name) { var q = g2P(S, a1 + size / 2, g2NameR(size)[0]); o += tx(q[0], q[1] + 11, name, 32, c, 700, 'middle', true); }
    return o;
  }
  function g2AngSvg(a1, size, L1, L2, c, name, r, maxw) {   // Winkel als SVG, Größe passend
    var S = [0, 0], pts = [S, g2P(S, a1, L1), g2P(S, a1 + size, L2 || L1)];
    var rr = g2WinkR(size, name, r) + 8;
    for (var t = 0; t <= 360; t += 15) if ((((t - a1) % 360) + 360) % 360 <= size) pts.push(g2P(S, t, rr));
    var x0 = Math.min.apply(null, pts.map(function (p) { return p[0]; })) - 14, x1 = Math.max.apply(null, pts.map(function (p) { return p[0]; })) + 14;
    var y0 = Math.min.apply(null, pts.map(function (p) { return p[1]; })) - 14, y1 = Math.max.apply(null, pts.map(function (p) { return p[1]; })) + 14;
    return '<svg class="gsv" viewBox="' + f1(x0) + ' ' + f1(y0) + ' ' + f1(x1 - x0) + ' ' + f1(y1 - y0) + '" style="max-width:' + (maxw || 360) + 'px">' + g2Wink(S, a1, size, L1, L2, c, name, r) + '</svg>';
  }
  function g2Gd(cx, cy, H, read, rcol) {   // Geodreieck mit Nullpunkt (cx, cy)
    var R = H * .62, R2 = R - H * .1, fs = H * .066, o = '<polygon points="' + f1(cx - H) + ',' + cy + ' ' + f1(cx + H) + ',' + cy + ' ' + cx + ',' + f1(cy - H) + '" fill="' + G2DF + '" fill-opacity=".9" stroke="' + G2DL + '" stroke-width="3" stroke-linejoin="round"/>';
    o += '<path d="M' + f1(cx - R) + ' ' + cy + ' A' + f1(R) + ' ' + f1(R) + ' 0 0 1 ' + f1(cx + R) + ' ' + cy + '" fill="none" stroke="' + G2DL + '" stroke-width="2"/>';
    var t = '';
    for (var d = 0; d <= 180; d += 5) { var a = d * Math.PI / 180, tl = H * (d % 10 ? .045 : .075); t += 'M' + f1(cx + R * Math.cos(a)) + ' ' + f1(cy - R * Math.sin(a)) + 'L' + f1(cx + (R - tl) * Math.cos(a)) + ' ' + f1(cy - (R - tl) * Math.sin(a)); }
    o += '<path d="' + t + '" stroke="' + INK + '" stroke-width="1.8" fill="none"/>';
    for (var k = 0; k <= 180; k += 10) {
      var b = k * Math.PI / 180, ro = R + fs, ri = R2 - fs * .9;
      o += tx(cx + ro * Math.cos(b), cy - ro * Math.sin(b) + fs * .36, k, fs, INK, 700);
      o += tx(cx + ri * Math.cos(b), cy - ri * Math.sin(b) + fs * .36, 180 - k, fs * .88, '#444', 500);
    }
    o += ln(cx, cy, cx, cy - H * .9, G2DL, 2, '6 5') + '<circle cx="' + cx + '" cy="' + cy + '" r="5" fill="#fff" stroke="' + INK + '" stroke-width="2.5"/>';
    if (read != null) { var q = g2P([cx, cy], read, R); o += '<circle cx="' + f1(q[0]) + '" cy="' + f1(q[1]) + '" r="10" fill="none" stroke="' + (rcol || AC) + '" stroke-width="5"/>'; }
    return o;
  }
  function g2Lies(v, first, extra) {   // Winkel mit angelegtem Geodreieck; first: 'r' = erster Schenkel nach rechts, 'l' = nach links
    var W = 640, H = 330, S = [320, 300], G = 270, a2 = first === 'r' ? v : 180 - v;
    var o = g2Gd(S[0], S[1], G);
    o += ln(S[0], S[1], S[0] + (first === 'r' ? 300 : -300), S[1], AC, 6);
    var p = g2P(S, a2, 300); o += ln(S[0], S[1], p[0], p[1], AC, 6);
    o += g2Arc(S, Math.min(first === 'r' ? 0 : 180, a2), Math.max(first === 'r' ? 0 : 180, a2), 54, AC, 5);
    return sv(W, H, o + (extra || ''));
  }
  function g2Clock(h, r) {
    r = r || 90; var c = r + 6, o = '<circle cx="' + c + '" cy="' + c + '" r="' + r + '" fill="#fff" stroke="' + INK + '" stroke-width="4"/>';
    for (var k = 0; k < 60; k++) { var a = (90 - k * 6) * Math.PI / 180, tl = k % 5 ? 6 : 13; o += ln(c + (r - tl) * Math.cos(a), c - (r - tl) * Math.sin(a), c + r * Math.cos(a), c - r * Math.sin(a), INK, k % 5 ? 1.5 : 3); }
    for (var z = 1; z <= 12; z++) { var b = (90 - z * 30) * Math.PI / 180; o += tx(c + (r - 30) * Math.cos(b), c - (r - 30) * Math.sin(b) + 8, z, 22, INK, 700); }
    var ah = (90 - (h % 12) * 30) * Math.PI / 180;
    o += ln(c, c, c + r * .36 * Math.cos(ah), c - r * .36 * Math.sin(ah), INK, 9) + ln(c, c, c, c - r * .54, INK, 5) + dt(c, c, 7, INK);
    return sv(2 * c, 2 * c, o);
  }
  function g2Kreis(r, show, hi, ra, da) {   // Kreis im Feld 300 × 300; show: 'M', 'r', 'd'; hi: farbig
    var M = [150, 150], o = '<circle cx="150" cy="150" r="' + r + '" fill="#fff" stroke="' + INK + '" stroke-width="4"/>';
    function col(k) { return hi === k ? AC : INK; }
    if (show.indexOf('d') >= 0) { var d1 = g2P(M, da, r), d2 = g2P(M, da + 180, r); o += ln(d1[0], d1[1], d2[0], d2[1], col('d'), hi === 'd' ? 7 : 4); }
    if (show.indexOf('r') >= 0) { var r1 = g2P(M, ra, r); o += ln(150, 150, r1[0], r1[1], col('r'), hi === 'r' ? 7 : 4); }
    o += cr(150, 150, col('M'), hi === 'M' ? 13 : 9, hi === 'M' ? 6 : 4);
    return sv(300, 300, o);
  }
  var G2LP = { A: 'M1 16 L6 0 L11 16 M3.2 10 H8.8', E: 'M10.5 0 H1.5 V16 H10.5 M1.5 8 H10.5', H: 'M1.5 0 V16 M10.5 0 V16 M1.5 8 H10.5', N: 'M1.5 16 V0 L10.5 16 V0',
    T: 'M0.5 0 H11.5 M6 0 V16', U: 'M1.5 0 V10.5 Q1.5 16 6 16 Q10.5 16 10.5 10.5 V0', Z: 'M1 0 H11 L1 16 H11', M: 'M1 16 V0 L6 9 L11 0 V16', X: 'M1 0 L11 16 M11 0 L1 16',
    I: 'M6 0 V16', S: 'M9.06 1.43 A4 4 0 1 0 6 8 A4 4 0 1 1 2.94 14.57', V: 'M1 0 L6 16 L11 0', L: 'M1.5 0 V16 H10.5', F: 'M10.5 0 H1.5 V16 M1.5 8 H8.5', K: 'M1.5 0 V16 M10.5 0 L1.5 9 M4.6 6 L10.5 16' };
  var G2LS = { A: 'v', E: 'h', H: 'vhp', N: 'p', T: 'v', U: 'v', Z: 'p', M: 'v', X: 'vhp', I: 'vhp', S: 'p', V: 'v', L: '', F: '', K: '', O: 'vhp' };
  function g2Let(ch) {
    var g = ch === 'O' ? '<ellipse cx="6" cy="8" rx="5" ry="8" fill="none" stroke="' + INK + '" stroke-width="2.2"/>' : '<path d="' + G2LP[ch] + '" fill="none" stroke="' + INK + '" stroke-width="2.2" stroke-linejoin="round"/>';
    return '<svg class="gsv" viewBox="-3 -3 18 22" style="max-width:150px">' + g + '</svg>';
  }
  var G2FIG = {   // Figuren 300 × 300: punktsymmetrisch?
    parallelo: { p: [[40, 230], [180, 230], [260, 70], [120, 70]], ps: true }, rechteck: { p: [[40, 90], [260, 90], [260, 210], [40, 210]], ps: true },
    raute: { p: [[150, 30], [250, 150], [150, 270], [50, 150]], ps: true }, dreieck: { p: [[150, 40], [260, 250], [40, 250]], ps: false },
    pfeil: { p: [[30, 120], [160, 120], [160, 60], [270, 150], [160, 240], [160, 180], [30, 180]], ps: false },
    drachen: { p: [[150, 30], [230, 110], [150, 270], [70, 110]], ps: false }, trapez: { p: [[40, 230], [260, 230], [200, 80], [100, 80]], ps: false } };
  function g2Fig(k) { return sv(300, 300, pg(G2FIG[k].p, INK, 5, ACL)); }

  GEN.g2kreis = function () {
    var plan = shuffle(['was', 'was', 'was', 'd', 'd', 'r', 'r', 'sach', 'sach', 'jn']);
    var WAS = [{ v: 'M', h: S('Mittelpunkt') }, { v: 'r', h: S('Radius') }, { v: 'd', h: S('Durchmesser') }];
    return plan.map(function (t) {
      if (t === 'was') {
        var hi = one(['M', 'r', 'd']), ra = R(0, 11) * 30, da = R(0, 5) * 30 + 15;
        return { head: S('Was ist farbig markiert?'), body: '<div class="card gsw sq">' + g2Kreis(120, hi === 'M' ? '' : hi, hi, ra, da) + '</div>', choices: WAS, cols: 3, ans: hi,
          why: S(hi === 'M' ? 'Der Punkt in der Mitte ist der Mittelpunkt M.' : (hi === 'r' ? 'Die Strecke geht von M bis zur Kreislinie: Das ist ein Radius.' : 'Die Strecke geht durch M von Kreislinie zu Kreislinie: Das ist ein Durchmesser.')) };
      }
      if (t === 'd') { var r = R(2, 15);
        return { kind: 'inp', head: S('Der Radius ist r = ' + r + ' cm. Wie groß ist der Durchmesser?'), body: '<div class="card cmpq">d = ' + nin(2 * r) + ' cm</div>', ans: 'd' + r,
          why: S('d = 2 · r = 2 · ' + r + ' cm = ' + 2 * r + ' cm.') }; }
      if (t === 'r') { var d = 2 * R(2, 15);
        return { kind: 'inp', head: S('Der Durchmesser ist d = ' + d + ' cm. Wie lang ist der Radius?'), body: '<div class="card cmpq">r = ' + nin(d / 2) + ' cm</div>', ans: 'r' + d,
          why: S('r = d : 2 = ' + d + ' cm : 2 = ' + d / 2 + ' cm.') }; }
      if (t === 'sach') {
        var T = one([['Ein Fahrrad-Rad hat einen Radius von ', 30, 'cm', 'r'], ['Das Riesenrad hat einen Durchmesser von ', 40, 'm', 'd'], ['Eine Pizza hat einen Durchmesser von ', 28, 'cm', 'd'],
          ['Ein runder Tisch hat einen Radius von ', 60, 'cm', 'r'], ['Ein Teller hat einen Durchmesser von ', 24, 'cm', 'd'], ['Eine Uhr hat einen Radius von ', 15, 'cm', 'r']]);
        var g = T[3], v = T[1], res = g === 'r' ? 2 * v : v / 2, w = g === 'r' ? 'd' : 'r';
        return { kind: 'inp', head: S('Lies genau. Rechne.'), body: bStory(S(T[0] + v + ' ' + T[2] + '. Wie ' + (w === 'd' ? 'groß ist der Durchmesser?' : 'lang ist der Radius?'))) + '<div class="card cmpq">' + w + ' = ' + nin(res) + ' ' + T[2] + '</div>',
          ans: 's' + T[0] + v, why: S(w === 'd' ? 'd = 2 · ' + v + ' ' + T[2] + ' = ' + res + ' ' + T[2] + '.' : 'r = ' + v + ' ' + T[2] + ' : 2 = ' + res + ' ' + T[2] + '.') };
      }
      var st = one([['Der Durchmesser ist doppelt so lang wie der Radius.', 1], ['Der Radius ist doppelt so lang wie der Durchmesser.', 0], ['Alle Punkte auf der Kreislinie sind gleich weit von M entfernt.', 1],
        ['Der Durchmesser geht durch den Mittelpunkt.', 1], ['Ein Kreis mit r = 5 cm hat d = 10 cm.', 1], ['Ein Kreis mit d = 6 cm hat r = 12 cm.', 0]]);
      return { head: S('Stimmt das?'), body: '<div class="card g2st">' + S(st[0]) + '</div>', choices: JN, cols: 2, ans: st[1] ? 'j' : 'n',
        why: S(st[1] ? 'Das stimmt.' : 'Das stimmt nicht. Der Durchmesser ist doppelt so lang wie der Radius: d = 2 · r.') };
    });
  };

  GEN.g2winkel = function () {
    var plan = shuffle(['ist', 'ist', 'sch', 'sch', 'gr', 'gr', 'gr', 'zahl', 'zahl', 'buch']), istK = shuffle(['ja', one(['luecke', 'bogen', 'par'])]);
    return plan.map(function (t) {
      if (t === 'ist') {
        var k = istK.pop(), S0 = [60, 230], o;
        if (k === 'ja') { var a = R(0, 6) * 15, s = R(3, 10) * 10; o = g2Wink([150, 220], a, s, 130, 130, INK); }
        else if (k === 'luecke') o = ln(40, 240, 260, 240, INK, 5) + ln(70, 200, 230, 60, INK, 5);
        else if (k === 'bogen') o = ln(40, 240, 260, 240, INK, 5) + '<path d="M40 240 Q 80 80 250 60" fill="none" stroke="' + INK + '" stroke-width="5"/>';
        else o = ln(40, 100, 260, 100, INK, 5) + ln(40, 200, 260, 200, INK, 5);
        return { head: S('Ist das ein Winkel?'), body: '<div class="card gsw sq">' + sv(300, 300, o) + '</div>', choices: JN, cols: 2, ans: k === 'ja' ? 'j' : 'n', ansk: k + Math.random(),
          why: S(k === 'ja' ? 'Zwei gerade Schenkel beginnen im selben Punkt: Das ist ein Winkel.' : 'Ein Winkel hat zwei gerade Schenkel, die im selben Punkt beginnen. Das ist hier nicht so.') };
      }
      if (t === 'sch') {
        var a1 = R(0, 7) * 45, sz = R(4, 12) * 10, Sx = [300, 200], p1 = g2P(Sx, a1, 170), p2 = g2P(Sx, a1 + sz, 170);
        var cand = shuffle([['S', Sx], ['A', p1], ['B', p2]]), ans = String(cand.map(function (c) { return c[0]; }).indexOf('S'));
        function pic(res) {
          var o2 = ln(Sx[0], Sx[1], p1[0], p1[1], INK, 5) + ln(Sx[0], Sx[1], p2[0], p2[1], INK, 5) + g2Arc(Sx, a1, a1 + sz, 40, INK, 4);
          cand.forEach(function (c, i) { var col = res ? (String(i) === ans ? OKC : (res === String(i) ? NOC : '#9a9a9a')) : AC;
            o2 += '<g class="tp" data-v="' + i + '"><circle cx="' + f1(c[1][0]) + '" cy="' + f1(c[1][1]) + '" r="30" fill="transparent"/>' + cr(c[1][0], c[1][1], col, 13, 6) + '</g>'; });
          return sv(600, 400, o2, 'tapk');
        }
        var it = { kind: 'tap', head: S('Tippe auf den Scheitelpunkt.'), body: '<div class="card gsw" id="g2s">' + pic(null) + '</div>', ans: ans, ansk: a1 + '/' + sz,
          why: S('Der Scheitelpunkt ist der Punkt, an dem beide Schenkel beginnen. Dort ist auch der Bogen.') };
        it.after = function (good, got) { document.getElementById('g2s').innerHTML = pic(got || 'x'); };
        return it;
      }
      if (t === 'gr') {
        var s1 = R(3, 15) * 10, s2; do { s2 = R(3, 15) * 10; } while (Math.abs(s1 - s2) < 20);
        var l1 = s1 > s2 ? 120 : 200, l2 = s1 > s2 ? 200 : 120;   // der größere Winkel hat die kürzeren Schenkel
        var rg = Math.max(g2NameR(s1)[1], g2NameR(s2)[1]);   // beide Bögen gleich groß
        return { head: S('Welcher Winkel ist größer?'), body: '<div class="card g2two">' + g2AngSvg(R(0, 2) * 15, s1, l1, l1, INK, 'α', rg, 280) + g2AngSvg(R(0, 2) * 15, s2, l2, l2, INK, 'β', rg, 280) + '</div>',
          choices: [{ v: 'a', h: 'α' }, { v: 'b', h: 'β' }], cols: 2, ans: s1 > s2 ? 'a' : 'b', ansk: s1 + '/' + s2,
          why: S('Die Länge der Schenkel ist egal. ' + (s1 > s2 ? 'Bei α' : 'Bei β') + ' gehen die Schenkel weiter auseinander.') };
      }
      if (t === 'zahl') {
        var n = R(3, 6), C0 = [150, 155], rr = 110, ps = [];
        for (var j = 0; j < n; j++) ps.push(g2P(C0, 90 + 360 * j / n + R(-12, 12), rr * (.8 + Math.random() * .2)));
        return { head: S('Wie viele Winkel hat die Figur?'), body: '<div class="card gsw sq">' + sv(300, 300, pg(ps, INK, 5, ACL)) + '</div>', choices: nums([3, 4, 5, 6]), cols: 4, ans: n, ansk: n + 'z' + Math.random(),
          why: S('An jeder Ecke ist ein Winkel. Die Figur hat ' + n + ' Ecken, also ' + n + ' Winkel.') };
      }
      var L3 = one([['α', 'al|pha'], ['β', 'be|ta'], ['γ', 'gam|ma']]);
      return { head: S('Wie heißt dieser Buchstabe?'), body: '<div class="card cmpq"><span class="g2gr">' + L3[0] + '</span></div>',
        choices: [{ v: 'al|pha', h: S('al|pha') }, { v: 'be|ta', h: S('be|ta') }, { v: 'gam|ma', h: S('gam|ma') }], cols: 3, ans: L3[1], why: S(L3[0] + ' heißt ' + L3[1] + '.') };
    });
  };

  var G2ART = ['spitz', 'recht', 'stumpf', 'ge|streckt', 'über|stumpf'];
  function g2ArtOf(v) { return v < 90 ? 'spitz' : (v === 90 ? 'recht' : (v < 180 ? 'stumpf' : (v === 180 ? 'ge|streckt' : (v < 360 ? 'über|stumpf' : 'Voll|win|kel')))); }
  function g2ArtCh(list) { return list.map(function (w) { return { v: w, h: S(w) }; }); }
  GEN.g2arten = function () {
    var plan = shuffle(['bild', 'bild', 'bild', 'bild', 'grad', 'grad', 'grad', 'grad', 'uhr', 'uhr']);
    return plan.map(function (t) {
      if (t === 'bild') {
        var k = one(['spitz', 'spitz', 'recht', 'stumpf', 'stumpf', 'ge|streckt', 'über|stumpf']);
        var v = k === 'spitz' ? R(2, 8) * 10 : (k === 'recht' ? 90 : (k === 'stumpf' ? R(10, 17) * 10 : (k === 'ge|streckt' ? 180 : R(20, 33) * 10)));
        var a1 = v > 180 ? 0 : R(0, 3) * 15;
        return { head: S('Welche Winkelart ist das?'), body: '<div class="card gsw sq">' + g2AngSvg(a1, v, 160, 160, INK, 'α', 40, 340) + '</div>', choices: g2ArtCh(G2ART), cols: 3, ans: k, ansk: a1 + '/' + v,
          why: S('Der Winkel ist ' + (k === 'recht' ? 'genau 90° groß: ein rechter Winkel.' : (k === 'ge|streckt' ? 'eine gerade Linie, 180°: ein gestreckter Winkel.' : (k === 'spitz' ? 'kleiner als 90°: ein spitzer Winkel.' : (k === 'stumpf' ? 'größer als 90° und kleiner als 180°: ein stumpfer Winkel.' : 'größer als 180°: ein überstumpfer Winkel.'))))) };
      }
      if (t === 'grad') {
        var g = one([R(1, 17) * 5, R(1, 17) * 5, 90, 180, R(37, 71) * 5, 360]); if (g === 90 && Math.random() < .5) g = R(91, 179);
        var a = g2ArtOf(g), ch = G2ART.concat(['Voll|win|kel']);
        return { head: S('Welche Winkelart hat diese Größe?'), body: '<div class="card cmpq">α = ' + g + '°</div>', choices: g2ArtCh(ch), cols: 3, ans: a,
          why: S('Spitz: kleiner als 90°. Recht: 90°. Stumpf: zwischen 90° und 180°. Gestreckt: 180°. Überstumpf: zwischen 180° und 360°. Vollwinkel: 360°.') };
      }
      var h = R(1, 6), w = h * 30;
      return { head: S('Die Uhrzeiger bilden einen Winkel. Welche Winkelart ist es?'), body: '<div class="card gsw sq">' + g2Clock(h) + '</div>', choices: g2ArtCh(['spitz', 'recht', 'stumpf', 'ge|streckt']), cols: 2, ans: g2ArtOf(w),
        why: S('Um ' + h + ' Uhr sind es ' + h + ' · 30° = ' + w + '°: ' + (w < 90 ? 'spitz.' : (w === 90 ? 'ein rechter Winkel.' : (w < 180 ? 'stumpf.' : 'gestreckt.')))) };
    });
  };

  GEN.g2messen = function () {
    var plan = shuffle(['lies', 'lies', 'lies', 'lies', 'lies', 'lies', 'ben', 'ben', 'sch', 'sch']);
    return plan.map(function (t) {
      var v = R(2, 16) * 10, first = Math.random() < .3 ? 'l' : 'r';
      if (Math.random() < .3) v += 5;
      if (t === 'lies') return { kind: 'inp', head: S('Lies am Geodreieck ab. Wie groß ist der Winkel?'), body: '<div class="card gsw">' + g2Lies(v, first) + '</div><div class="card cmpq">α = ' + nin(v) + '°</div>', ans: 'l' + v + first,
        why: S('Der erste Schenkel zeigt nach ' + (first === 'r' ? 'rechts' : 'links') + '. Dort beginnt die Skala mit 0. Dort liest du ab: ' + v + '°.') };
      if (t === 'ben') {
        var ok = Math.random() < .4, said = ok ? v : 180 - v, nm = one(['Ben', 'Mia', 'Ayla', 'Jonas']);
        if (said === v) ok = true;
        return { head: S(nm + ' sagt: α = ' + said + '°. Stimmt das?'), body: '<div class="card gsw">' + g2Lies(v, first) + '</div>', choices: JN, cols: 2, ans: ok ? 'j' : 'n', ansk: v + first + said,
          why: S(ok ? 'Das stimmt.' : 'Das stimmt nicht. ' + nm + ' hat die falsche Skala benutzt. Richtig ist α = ' + v + '°.') };
      }
      var vv = R(2, 16) * 10, opts, pool = [];
      for (var q = 1; q <= 17; q++) pool.push(q * 10);
      do { opts = [vv]; shuffle(pool).forEach(function (c) { if (opts.length < 4 && opts.every(function (o) { return Math.abs(o - c) >= 40; })) opts.push(c); }); } while (opts.length < 4);
      return { head: S('Schätze: Wie groß ist der Winkel ungefähr?'), body: '<div class="card gsw sq">' + g2AngSvg(R(0, 2) * 15, vv, 170, 170, INK, 'α', 40, 320) + '</div>',
        choices: shuffle(opts).map(function (o) { return { v: o, h: o + '°' }; }), cols: 4, ans: vv,
        why: S('Vergleiche mit einem rechten Winkel (90°). Der Winkel ist etwa ' + vv + '° groß.') };
    });
  };

  GEN.g2zeichnen = function () {
    var plan = shuffle(['mark', 'mark', 'mark', 'mark', 'mark', 'uhr', 'uhr', 'uhr', 'uhr', 'pruef']);
    return plan.map(function (t) {
      if (t === 'mark') {
        var v = R(2, 16) * 10, first = Math.random() < .35 ? 'l' : 'r', S0 = [320, 300], G = 270, Rr = G * .62;
        var pos = first === 'r' ? v : 180 - v, wrong = 180 - pos, cand = pos === wrong ? [pos] : [pos, wrong];
        while (cand.length < 4) { var c = R(1, 17) * 10; if (cand.every(function (o) { return Math.abs(o - c) >= 20; })) cand.push(c); }
        cand = shuffle(cand); var ans = String(cand.indexOf(pos));
        function pic(res) {
          var o = g2Gd(S0[0], S0[1], G) + ln(S0[0], S0[1], S0[0] + (first === 'r' ? 300 : -300), S0[1], AC, 6);
          cand.forEach(function (a, i) { var q = g2P(S0, a, Rr), col = res ? (String(i) === ans ? OKC : (res === String(i) ? NOC : '#b5b5b5')) : AC;
            o += '<g class="tp" data-v="' + i + '"><circle cx="' + f1(q[0]) + '" cy="' + f1(q[1]) + '" r="24" fill="transparent"/><circle cx="' + f1(q[0]) + '" cy="' + f1(q[1]) + '" r="11" fill="' + col + '"/></g>'; });
          if (res) { var e = g2P(S0, pos, 300); o += ln(S0[0], S0[1], e[0], e[1], OKC, 5); }
          return sv(640, 330, o, 'tapk');
        }
        var it = { kind: 'tap', head: S('Du willst α = ' + v + '° zeichnen. Wo markierst du den Punkt? Tippe ihn an.'), body: '<div class="card gsw" id="g2m">' + pic(null) + '</div>', ans: ans, ansk: v + first,
          why: S('Der erste Schenkel zeigt nach ' + (first === 'r' ? 'rechts' : 'links') + '. Die Skala beginnt dort mit 0. Markiere bei ' + v + ' auf dieser Skala.') };
        it.after = function (good, got) { document.getElementById('g2m').innerHTML = pic(got || 'x'); };
        return it;
      }
      if (t === 'uhr') { var h = R(1, 6);
        return { kind: 'inp', head: S('Wie groß ist der Winkel zwischen den Uhrzeigern? Von einer Zahl zur nächsten sind es 30°.'), body: '<div class="card gsw sq">' + g2Clock(h) + '</div><div class="card cmpq">α = ' + nin(h * 30) + '°</div>',
          ans: 'u' + h, why: S(h + ' Schritte · 30° = ' + h * 30 + '°.') }; }
      var want = R(3, 15) * 10, drawn = Math.random() < .5 ? want : (Math.random() < .5 ? 180 - want : want + 20), nm = one(['Ben', 'Mia', 'Ayla', 'Jonas']);
      if (drawn === 90 && want !== 90) drawn = want + 20;
      return { head: S(nm + ' sollte α = ' + want + '° zeichnen. Stimmt die Zeichnung?'), body: '<div class="card gsw">' + g2Lies(drawn, 'r') + '</div>', choices: JN, cols: 2, ans: drawn === want ? 'j' : 'n', ansk: want + '/' + drawn,
        why: S(drawn === want ? 'Das stimmt: Der Winkel ist ' + want + '° groß.' : 'Das stimmt nicht. Der Winkel ist ' + drawn + '° groß, nicht ' + want + '°.') };
    });
  };

  GEN.g2achse = function () {
    var set = shuffle(GEN.symm()).slice(0, 4).concat(shuffle(GEN.spiegeln()).slice(0, 4));
    set.forEach(function (it) { if (it.choices && it.choices.length === 2 && it.choices[0].v === 'j') it.choices = JN; });
    shuffle(['A', 'E', 'H', 'N', 'T', 'U', 'Z', 'S', 'M', 'L', 'F', 'K', 'V']).slice(0, 2).forEach(function (ch) {
      var s = G2LS[ch].indexOf('v') >= 0 || G2LS[ch].indexOf('h') >= 0;
      set.push({ head: S('Ist der Buchstabe achsensymmetrisch?'), body: '<div class="card gsw sq">' + g2Let(ch) + '</div>', choices: JN, cols: 2, ans: s ? 'j' : 'n', ansk: ch,
        why: S(s ? 'Ja. Du kannst den Buchstaben so falten, dass beide Hälften genau aufeinanderpassen.' : 'Nein. Es gibt keine Faltlinie, bei der beide Hälften aufeinanderpassen.') });
    });
    return shuffle(set);
  };

  GEN.g2punkt = function () {
    var set = [], C = 40, NX = 12, NY = 8, X0 = 20, Y0 = 20, W = X0 * 2 + NX * C, H = Y0 * 2 + NY * C, Z = [6, 4];
    for (var t = 0; t < 5; t++) {
      (function () {
        var dx, dy; do { dx = R(-5, 5); dy = R(-3, 3); } while ((dx === 0 && dy === 0) || Math.abs(dx) + Math.abs(dy) < 2);
        var P = [Z[0] + dx, Z[1] + dy], M = [Z[0] - dx, Z[1] - dy];
        function g(p) { return [X0 + p[0] * C, Y0 + p[1] * C]; }
        function pic(res) {
          var o = karoJ(X0, Y0, NX, NY, C), z = g(Z), p = g(P);
          o += cr(z[0], z[1], INK, 13, 7) + tx(z[0] + 24, z[1] - 14, 'Z', 26, INK, 800) + cr(p[0], p[1], INK, 11, 5) + tx(p[0] - 22, p[1] - 14, 'A', 26, INK, 800);
          if (res) {
            var m = g(M); o += ln(p[0], p[1], m[0], m[1], OKC, 3, '9 7') + cr(m[0], m[1], OKC, 12, 6) + tx(m[0] + 26, m[1] - 14, 'A′', 26, OKC, 800);
            if (res !== 'ok') { var r = res.split('|'), rp = g([+r[0], +r[1]]); o += cr(rp[0], rp[1], NOC, 12, 6); }
          } else {
            for (var i = 0; i <= NX; i++) for (var j = 0; j <= NY; j++) {
              if ((i === Z[0] && j === Z[1]) || (i === P[0] && j === P[1])) continue;
              o += '<g class="tp" data-v="' + i + '|' + j + '"><circle cx="' + (X0 + i * C) + '" cy="' + (Y0 + j * C) + '" r="18" fill="transparent"/></g>';
            }
          }
          return sv(W, H, o, 'tapk');
        }
        var it = { kind: 'tap', head: S('Spiegele den Punkt A am Punkt Z. Tippe auf den Bildpunkt A′.'), body: '<div class="card gsw" id="g2p">' + pic(null) + '</div>', ans: M[0] + '|' + M[1], ansk: dx + '/' + dy,
          why: S('Von A bis Z: ' + Math.abs(dx) + ' Kästchen nach ' + (dx < 0 ? 'rechts' : 'links') + ' und ' + Math.abs(dy) + ' Kästchen nach ' + (dy < 0 ? 'unten' : 'oben') + '. Von Z gehst du genauso weiter.') };
        it.after = function (good, got) { document.getElementById('g2p').innerHTML = pic(good ? 'ok' : got); };
        set.push(it);
      })();
    }
    shuffle(Object.keys(G2FIG)).slice(0, 2).forEach(function (k) {
      var y = G2FIG[k].ps;
      set.push({ head: S('Ist die Figur punktsymmetrisch?'), body: '<div class="card gsw sq">' + g2Fig(k) + '</div>', choices: JN, cols: 2, ans: y ? 'j' : 'n', ansk: k,
        why: S(y ? 'Ja. Nach einer halben Drehung sieht die Figur genau gleich aus.' : 'Nein. Nach einer halben Drehung steht die Figur anders da.') });
    });
    shuffle(['H', 'N', 'S', 'Z', 'X', 'T', 'A', 'E', 'U', 'O', 'L', 'I']).slice(0, 3).forEach(function (ch) {
      var s = G2LS[ch], ac = s.indexOf('v') >= 0 || s.indexOf('h') >= 0, pc = s.indexOf('p') >= 0;
      var ans = ac && pc ? 'b' : (ac ? 'a' : (pc ? 'p' : 'k'));
      set.push({ head: S('Welche Symmetrie hat der Buchstabe?'), body: '<div class="card gsw sq">' + g2Let(ch) + '</div>',
        choices: [{ v: 'a', h: '<span class="g2lw">' + S('nur achsensymmetrisch') + '</span>' }, { v: 'p', h: '<span class="g2lw">' + S('nur punktsymmetrisch') + '</span>' }, { v: 'b', h: '<span class="g2lw">' + S('beides') + '</span>' }, { v: 'k', h: '<span class="g2lw">' + S('keins von beiden') + '</span>' }], cols: 1, ans: ans, ansk: ch,
        why: S('Achsensymmetrisch: falten. Punktsymmetrisch: halb herumdrehen. ' + ch + ' ist ' + (ans === 'b' ? 'beides.' : (ans === 'a' ? 'nur achsensymmetrisch.' : (ans === 'p' ? 'nur punktsymmetrisch.' : 'keins von beiden.')))) });
    });
    return shuffle(set);
  };
  TIP.g2kreis = S('Der Durchmesser ist doppelt so lang wie der Radius: d = 2 · r. Der Radius ist die Hälfte: r = d : 2.');
  TIP.g2winkel = S('Ein Winkel hat zwei Schenkel und einen Scheitelpunkt. Die Länge der Schenkel ist egal.');
  TIP.g2arten = S('Vergleiche mit 90° (rechter Winkel) und mit 180° (gerade Linie).');
  TIP.g2messen = S('Lies an der Skala ab, die beim ersten Schenkel mit 0 beginnt. Ein spitzer Winkel ist kleiner als 90°.');
  TIP.g2zeichnen = S('Die Skala muss beim ersten Schenkel mit 0 beginnen. Von einer Zahl zur nächsten auf der Uhr sind es 30°.');
  TIP.g2achse = S('Falte in Gedanken an der Achse. Zähle die Kästchen bis zur Achse und auf der anderen Seite genauso viele.');
  TIP.g2punkt = S('Zähle die Kästchen von A bis Z. Gehe von Z genauso weiter. Punktsymmetrisch: halb herumdrehen.');

  // ============================================================ Körper und ihre Eigenschaften (6. Schuljahr): Körper, Ecken/Kanten/Flächen, Würfel und Quader, Netze, Schrägbilder, Oberfläche, Volumen
  // Wie im Heft: Schrägbild mit Kanten nach hinten unter 45° und halber Länge, verdeckte Kanten gestrichelt.
  var KPF = '#c3d9fc', KPT = '#e6effe', KPS = '#9bbffa', KPH = '#f3c96b', KPD = '12 9';
  function kpP(o, x, y, z) { return [o[0] + x + z / 2, o[1] - y - z / 2]; }
  function kpPg(pts, fill, c, sw) { return '<polygon points="' + pts.map(function (p) { return f1(p[0]) + ',' + f1(p[1]); }).join(' ') + '" fill="' + fill + '" stroke="' + (c || 'none') + '" stroke-width="' + (sw || 0) + '" stroke-linejoin="round"/>'; }
  function kpQuader(o, a, b, c, opt) {   // a nach rechts, b nach hinten, c nach oben; o = vorne unten links
    opt = opt || {}; var sw = opt.sw || 4, col = opt.col || INK, V = {};
    [0, 1].forEach(function (i) { [0, 1].forEach(function (j) { [0, 1].forEach(function (k) { V['' + i + j + k] = kpP(o, i * a, k * c, j * b); }); }); });
    var s = '';
    if (opt.fill !== false) s += kpPg([V['000'], V['100'], V['101'], V['001']], opt.front || KPF) + kpPg([V['001'], V['101'], V['111'], V['011']], KPT) + kpPg([V['100'], V['110'], V['111'], V['101']], KPS);
    [['000', '100'], ['100', '101'], ['101', '001'], ['001', '000'], ['001', '011'], ['101', '111'], ['011', '111'], ['100', '110'], ['110', '111']].forEach(function (e) { s += ln(V[e[0]][0], V[e[0]][1], V[e[1]][0], V[e[1]][1], col, sw); });
    if (opt.hid !== false) [['010', '110'], ['010', '011'], ['010', '000']].forEach(function (e) { s += ln(V[e[0]][0], V[e[0]][1], V[e[1]][0], V[e[1]][1], col, sw * .8, opt.nodash ? null : KPD); });
    return { s: s, V: V };
  }
  function kpHalf(cx, cy, rx, ry, front, sw) {
    return '<path d="M' + f1(cx - rx) + ' ' + f1(cy) + ' A' + f1(rx) + ' ' + f1(ry) + ' 0 0 ' + (front ? 0 : 1) + ' ' + f1(cx + rx) + ' ' + f1(cy) + '" fill="none" stroke="' + INK + '" stroke-width="' + (front ? sw : sw * .8) + '"' + (front ? '' : ' stroke-dasharray="' + KPD + '"') + '/>';
  }
  function kpSolid(kind, cx, by, s) {   // Körper mittig über der Grundlinie by
    s = s || 1; var o, r, h, ry, a, w, t, F, B, G, S2, out = '';
    if (kind === 'wuerfel') { a = 100 * s; return kpQuader([cx - .75 * a, by], a, a, a).s; }
    if (kind === 'quader') { return kpQuader([cx - (150 * s + 35 * s) / 2, by], 150 * s, 70 * s, 70 * s).s; }
    if (kind === 'quaderh') { return kpQuader([cx - (70 * s + 30 * s) / 2, by], 70 * s, 60 * s, 140 * s).s; }
    if (kind === 'prisma') {
      w = 110 * s; t = 160 * s; h = 95 * s; o = [cx - (w + t / 2) / 2, by];   // Tiefe ≠ Breite: keine quadratische Fläche
      F = [kpP(o, 0, 0, 0), kpP(o, w, 0, 0), kpP(o, w / 2, h, 0)]; B = [kpP(o, 0, 0, t), kpP(o, w, 0, t), kpP(o, w / 2, h, t)];
      out = kpPg(F, KPF) + kpPg([F[1], B[1], B[2], F[2]], KPS);
      [[F[0], F[1]], [F[1], F[2]], [F[2], F[0]], [F[2], B[2]], [F[1], B[1]], [B[1], B[2]]].forEach(function (e) { out += ln(e[0][0], e[0][1], e[1][0], e[1][1], INK, 4); });
      [[F[0], B[0]], [B[0], B[1]], [B[0], B[2]]].forEach(function (e) { out += ln(e[0][0], e[0][1], e[1][0], e[1][1], INK, 3.2, KPD); });
      return out;
    }
    if (kind === 'pyramide') {
      a = 120 * s; h = 125 * s; o = [cx - .75 * a, by];
      G = [kpP(o, 0, 0, 0), kpP(o, a, 0, 0), kpP(o, a, 0, a), kpP(o, 0, 0, a)]; S2 = kpP(o, a / 2, h, a / 2);
      out = kpPg([G[0], G[1], S2], KPF) + kpPg([G[1], G[2], S2], KPS);
      [[G[0], G[1]], [G[1], G[2]], [G[0], S2], [G[1], S2], [G[2], S2]].forEach(function (e) { out += ln(e[0][0], e[0][1], e[1][0], e[1][1], INK, 4); });
      [[G[2], G[3]], [G[3], G[0]], [G[3], S2]].forEach(function (e) { out += ln(e[0][0], e[0][1], e[1][0], e[1][1], INK, 3.2, KPD); });
      return out;
    }
    if (kind === 'zylinder') {
      r = 55 * s; ry = r * .32; h = 120 * s; var cy = by - ry, ty = cy - h;
      out = '<path d="M' + f1(cx - r) + ' ' + f1(ty) + ' L' + f1(cx - r) + ' ' + f1(cy) + ' A' + f1(r) + ' ' + f1(ry) + ' 0 0 0 ' + f1(cx + r) + ' ' + f1(cy) + ' L' + f1(cx + r) + ' ' + f1(ty) + ' Z" fill="' + KPF + '"/>';
      out += '<ellipse cx="' + f1(cx) + '" cy="' + f1(ty) + '" rx="' + f1(r) + '" ry="' + f1(ry) + '" fill="' + KPT + '" stroke="' + INK + '" stroke-width="4"/>';
      return out + kpHalf(cx, cy, r, ry, true, 4) + kpHalf(cx, cy, r, ry, false, 4) + ln(cx - r, ty, cx - r, cy, INK, 4) + ln(cx + r, ty, cx + r, cy, INK, 4);
    }
    if (kind === 'kegel') {
      r = 60 * s; ry = r * .32; h = 130 * s; var cy2 = by - ry, tt = Math.asin(Math.min(1, ry / h)), px = r * Math.cos(tt), py = cy2 + ry * Math.sin(tt);
      out = '<path d="M' + f1(cx) + ' ' + f1(cy2 - h) + ' L' + f1(cx - px) + ' ' + f1(py) + ' A' + f1(r) + ' ' + f1(ry) + ' 0 0 0 ' + f1(cx + px) + ' ' + f1(py) + ' Z" fill="' + KPF + '"/>';
      out += '<path d="M' + f1(cx - px) + ' ' + f1(py) + ' A' + f1(r) + ' ' + f1(ry) + ' 0 0 0 ' + f1(cx + px) + ' ' + f1(py) + '" fill="none" stroke="' + INK + '" stroke-width="4"/>';
      out += '<path d="M' + f1(cx - px) + ' ' + f1(py) + ' A' + f1(r) + ' ' + f1(ry) + ' 0 1 1 ' + f1(cx + px) + ' ' + f1(py) + '" fill="none" stroke="' + INK + '" stroke-width="3.2" stroke-dasharray="' + KPD + '"/>';
      return out + ln(cx, cy2 - h, cx - px, py, INK, 4) + ln(cx, cy2 - h, cx + px, py, INK, 4);
    }
    if (kind === 'kugel') {
      r = 65 * s; ry = r * .32; var cy3 = by - r;
      out = '<circle cx="' + f1(cx) + '" cy="' + f1(cy3) + '" r="' + f1(r) + '" fill="' + KPF + '" stroke="' + INK + '" stroke-width="4"/>';
      return out + kpHalf(cx, cy3, r, ry, true, 3.2) + kpHalf(cx, cy3, r, ry, false, 3.2);
    }
    return '';
  }
  function kpCubes(o, cells, u) {
    var key = {}; cells.forEach(function (c) { key[c.join(',')] = 1; });
    var has = function (x, y, z) { return key[x + ',' + y + ',' + z]; }, s = '';
    cells.slice().sort(function (p, q) { return (q[2] - p[2]) || (p[1] - q[1]) || (p[0] - q[0]); }).forEach(function (c) {
      var x = c[0], y = c[1], z = c[2], P = function (i, j, k) { return kpP(o, (x + i) * u, (y + k) * u, (z + j) * u); };
      if (!has(x, y, z - 1)) s += kpPg([P(0, 0, 0), P(1, 0, 0), P(1, 0, 1), P(0, 0, 1)], KPF, INK, 3);
      if (!has(x, y + 1, z)) s += kpPg([P(0, 0, 1), P(1, 0, 1), P(1, 1, 1), P(0, 1, 1)], KPT, INK, 3);
      if (!has(x + 1, y, z)) s += kpPg([P(1, 0, 0), P(1, 1, 0), P(1, 1, 1), P(1, 0, 1)], KPS, INK, 3);
    });
    return s;
  }
  function kpCubesC(cells, u, W, H) {   // Würfelbau mittig in W × H
    var mx = 0, my = 0, mz = 0; cells.forEach(function (c) { mx = Math.max(mx, c[0]); my = Math.max(my, c[1]); mz = Math.max(mz, c[2]); });
    var w = (mx + 1) * u + (mz + 1) * u / 2, h = (my + 1) * u + (mz + 1) * u / 2;
    return kpCubes([W / 2 - w / 2, H / 2 + h / 2], cells, u);
  }
  function kpGridQ(o, a, b, c, u) {   // Quader aus a × b × c Würfeln (nur sichtbare Seiten mit Gitter)
    var s = kpQuader(o, a * u, b * u, c * u, { hid: false, sw: 4 }).s, g = '#195ccc', i, p, q;
    for (i = 1; i < a; i++) { p = kpP(o, i * u, 0, 0); q = kpP(o, i * u, c * u, 0); s += ln(p[0], p[1], q[0], q[1], g, 2); p = kpP(o, i * u, c * u, b * u); s += ln(q[0], q[1], p[0], p[1], g, 2); }
    for (i = 1; i < c; i++) { p = kpP(o, 0, i * u, 0); q = kpP(o, a * u, i * u, 0); s += ln(p[0], p[1], q[0], q[1], g, 2); p = kpP(o, a * u, i * u, b * u); s += ln(q[0], q[1], p[0], p[1], g, 2); }
    for (i = 1; i < b; i++) { p = kpP(o, 0, c * u, i * u); q = kpP(o, a * u, c * u, i * u); s += ln(p[0], p[1], q[0], q[1], g, 2); p = kpP(o, a * u, 0, i * u); s += ln(q[0], q[1], p[0], p[1], g, 2); }
    return s;
  }
  function kpNet(o, cells, u, fills) {
    fills = fills || {}; var s = '';
    cells.forEach(function (c) { var x = o[0] + c[0] * u, y = o[1] + c[1] * u; s += kpPg([[x, y], [x + u, y], [x + u, y + u], [x, y + u]], fills[c.join(',')] || KPF, INK, 4); });
    return s;
  }
  function kpFold(cells) {   // Würfel über das Netz abrollen: Quadrat -> Würfelseite (0..5) oder null
    var S = {}; cells.forEach(function (c) { S[c.join(',')] = c; });
    var st0 = { d: 0, u: 1, n: 2, s: 3, w: 4, e: 5 }, seen = {}, st = [[cells[0], st0]];
    seen[cells[0].join(',')] = 0;
    function roll(t, dir) {
      var r = { d: t.d, u: t.u, n: t.n, s: t.s, w: t.w, e: t.e };
      if (dir === 'e') { r.d = t.e; r.e = t.u; r.u = t.w; r.w = t.d; }
      if (dir === 'w') { r.d = t.w; r.w = t.u; r.u = t.e; r.e = t.d; }
      if (dir === 's') { r.d = t.s; r.s = t.u; r.u = t.n; r.n = t.d; }
      if (dir === 'n') { r.d = t.n; r.n = t.u; r.u = t.s; r.s = t.d; }
      return r;
    }
    while (st.length) {
      var cur = st.pop(), c = cur[0], t = cur[1];
      [['e', 1, 0], ['w', -1, 0], ['s', 0, 1], ['n', 0, -1]].forEach(function (m) {
        var k = (c[0] + m[1]) + ',' + (c[1] + m[2]);
        if (S[k] && seen[k] === undefined) { var ns = roll(t, m[0]); seen[k] = ns.d; st.push([S[k], ns]); }
      });
    }
    var vals = Object.keys(seen).map(function (k) { return seen[k]; });
    if (vals.length !== 6 || cells.length !== 6) return null;
    var u = {}; vals.forEach(function (v) { u[v] = 1; });
    return Object.keys(u).length === 6 ? seen : null;
  }
  function kpOpp(cells, c) {
    var m = kpFold(cells), op = { 0: 1, 1: 0, 2: 3, 3: 2, 4: 5, 5: 4 }; if (!m) return null;
    var t = op[m[c.join(',')]], r = null; Object.keys(m).forEach(function (k) { if (m[k] === t) r = k; }); return r;
  }
  function kpPips(x, y, u, n, c) {
    var q = .26, P = { c: [.5, .5], tl: [.5 - q, .5 - q], tr: [.5 + q, .5 - q], bl: [.5 - q, .5 + q], br: [.5 + q, .5 + q], ml: [.5 - q, .5], mr: [.5 + q, .5] };
    var Lk = { 1: ['c'], 2: ['tr', 'bl'], 3: ['tr', 'c', 'bl'], 4: ['tl', 'tr', 'bl', 'br'], 5: ['tl', 'tr', 'c', 'bl', 'br'], 6: ['tl', 'tr', 'ml', 'mr', 'bl', 'br'] }[n];
    return Lk.map(function (k) { return dt(x + P[k][0] * u, y + P[k][1] * u, u * .09, c || INK); }).join('');
  }
  function kpNorm(cells) { var mx = Math.min.apply(null, cells.map(function (c) { return c[0]; })), my = Math.min.apply(null, cells.map(function (c) { return c[1]; })); return cells.map(function (c) { return [c[0] - mx, c[1] - my]; }); }
  function kpVar(cells) {   // zufällig drehen / spiegeln
    var f = R(0, 7);
    return kpNorm(cells.map(function (c) { var x = c[0], y = c[1], t; if (f & 4) { t = x; x = y; y = t; } if (f & 1) x = -x; if (f & 2) y = -y; return [x, y]; })).sort(function (p, q) { return (p[1] - q[1]) || (p[0] - q[0]); });
  }
  function kpBox(cells) { return [Math.max.apply(null, cells.map(function (c) { return c[0]; })) + 1, Math.max.apply(null, cells.map(function (c) { return c[1]; })) + 1]; }
  var KP_NETS = [[[1, 0], [0, 1], [1, 1], [2, 1], [3, 1], [1, 2]], [[0, 0], [0, 1], [1, 1], [2, 1], [3, 1], [3, 2]], [[0, 0], [1, 0], [1, 1], [2, 1], [2, 2], [3, 2]],
    [[0, 0], [0, 1], [1, 1], [2, 1], [3, 1], [1, 2]], [[0, 0], [0, 1], [1, 1], [2, 1], [3, 1], [2, 2]], [[1, 0], [0, 1], [1, 1], [2, 1], [3, 1], [0, 2]],
    [[0, 0], [1, 0], [1, 1], [2, 1], [3, 1], [3, 2]].slice(0), [[0, 0], [1, 0], [1, 1], [2, 1], [3, 1], [2, 2]], [[0, 0], [1, 0], [2, 0], [2, 1], [3, 1], [4, 1]],
    [[1, 0], [0, 1], [1, 1], [2, 1], [3, 1], [2, 2]], [[1, 0], [2, 0], [0, 1], [1, 1], [1, 2], [1, 3]]];
  var KP_BAD = [[[0, 0], [1, 0], [2, 0], [3, 0], [4, 0], [2, 1]], [[0, 0], [1, 0], [0, 1], [1, 1], [2, 1], [3, 1]], [[0, 0], [1, 0], [2, 0], [0, 1], [1, 1], [2, 1]],
    [[1, 0], [0, 1], [1, 1], [2, 1], [1, 2], [2, 2]], [[0, 0], [1, 0], [2, 0], [3, 0], [0, 1], [3, 1]], [[0, 0], [1, 0], [1, 1], [2, 1], [1, 2], [2, 2]], [[0, 1], [1, 1], [2, 1], [3, 1], [4, 1], [5, 1]]];
  var KP_NM = { wuerfel: 'Würfel', quader: 'Quader', quaderh: 'Quader', prisma: 'Prisma', pyramide: 'Pyramide', zylinder: 'Zylinder', kegel: 'Kegel', kugel: 'Kugel' };
  var KP_EKF = { 'Würfel': [8, 12, 6], 'Quader': [8, 12, 6], 'Prisma': [6, 9, 5], 'Pyramide': [5, 8, 5], 'Zylinder': [0, 2, 3], 'Kegel': [0, 1, 2], 'Kugel': [0, 0, 1] };
  var KP_ALL7 = ['Würfel', 'Quader', 'Kugel', 'Zylinder', 'Kegel', 'Pyramide', 'Prisma'];
  var KP_ART = { 'Würfel': 'der', 'Quader': 'der', 'Kugel': 'die', 'Zylinder': 'der', 'Kegel': 'der', 'Pyramide': 'die', 'Prisma': 'das' };
  function kpDer(n, cap) { var a = KP_ART[n]; return (cap ? a.charAt(0).toUpperCase() + a.slice(1) : a) + ' ' + n; }
  function kpEin(n) { return (KP_ART[n] === 'die' ? 'eine ' : 'ein ') + n; }
  function kpPic(kind, s) { return sv(400, 300, kpSolid(kind, 200, 270, s || 1.25)); }
  var KP_DIS = { 'Würfel': ['Quader', 'Prisma'], 'Quader': ['Würfel', 'Zylinder'], 'Kugel': ['Zylinder', 'Kegel'], 'Zylinder': ['Kegel', 'Quader'], 'Kegel': ['Pyramide', 'Zylinder'], 'Pyramide': ['Prisma', 'Kegel'], 'Prisma': ['Pyramide', 'Quader'] };
  function kpNameCh(right) { return shuffle(KP_DIS[right].concat([right])).map(function (n) { return { v: n, h: S(n) }; }); }

  GEN.kpkoerper = function () {
    var kinds = ['wuerfel', 'quader', 'quaderh', 'prisma', 'pyramide', 'zylinder', 'kegel', 'kugel'];
    var ALLT = [['eine Dose', 'Zylinder'], ['ein Fußball', 'Kugel'], ['ein Spielwürfel', 'Würfel'], ['ein Schuhkarton', 'Quader'], ['ein Partyhut', 'Kegel'],
      ['ein Zelt', 'Prisma'], ['eine Eistüte', 'Kegel'], ['ein Baumstamm', 'Zylinder'], ['ein Ziegelstein', 'Quader'], ['eine Murmel', 'Kugel'],
      ['ein Zuckerwürfel', 'Würfel'], ['die Pyramiden in Ägypten', 'Pyramide'], ['eine Milchtüte', 'Quader'], ['ein Verkehrshütchen', 'Kegel'], ['eine Kerze', 'Zylinder']];
    var RAE = [['Ich habe keine Ecken und keine Kanten. Ich rolle in alle Richtungen.', 'Kugel'], ['Ich habe 6 Flächen. Alle sind gleich große Quadrate.', 'Würfel'],
      ['Ich habe eine Spitze und unten einen Kreis.', 'Kegel'], ['Unten habe ich ein Quadrat. Oben treffen sich 4 Dreiecke in einer Spitze.', 'Pyramide'],
      ['Oben und unten habe ich einen Kreis. Ich kann geradeaus rollen.', 'Zylinder'], ['Vorne und hinten habe ich ein Dreieck. Dazwischen sind 3 Rechtecke.', 'Prisma'],
      ['Ich habe 6 Rechtecke. Gegenüber liegen immer gleich große Rechtecke.', 'Quader']];
    var plan = shuffle(['name', 'name', 'name', 'name', 'allt', 'allt', 'allt', 'roll', 'roll', 'rae', 'rae']);
    return plan.map(function (t) {
      if (t === 'name') { var k = one(kinds), n = KP_NM[k]; return { head: S('Welcher Körper ist das?'), body: '<div class="card gsw">' + kpPic(k, one([1, 1.25])) + '</div>', choices: kpNameCh(n), cols: 3, ans: n, ansk: k + Math.random().toFixed(1),
        why: S('Das ist ' + kpEin(n) + '.') }; }
      if (t === 'allt') { var a = one(ALLT); return { head: S('Welchem Körper sieht der Gegenstand ähnlich?'), body: '<div class="card g2st">' + S(a[0].charAt(0).toUpperCase() + a[0].slice(1)) + '</div>', choices: kpNameCh(a[1]), cols: 3, ans: a[1], ansk: a[0],
        why: S(a[0].charAt(0).toUpperCase() + a[0].slice(1) + ' sieht aus wie ' + kpEin(a[1]) + '.') }; }
      if (t === 'roll') { var k2 = one(kinds), n2 = KP_NM[k2], ok = ['Kugel', 'Zylinder', 'Kegel'].indexOf(n2) >= 0;
        return { head: S('Kann dieser Körper rollen?'), body: '<div class="card gsw">' + kpPic(k2, 1.1) + '</div>', choices: JN, cols: 2, ans: ok ? 'j' : 'n', ansk: k2,
          why: S(ok ? 'Ja. ' + kpDer(n2, true) + ' hat eine gebogene Fläche.' : 'Nein. ' + kpDer(n2, true) + ' hat nur ebene Flächen.') }; }
      var r = one(RAE);
      return { head: S('Wer bin ich?'), body: '<div class="card g2st">' + S(r[0]) + '</div>', choices: kpNameCh(r[1]), cols: 3, ans: r[1], ansk: r[0], why: S('Das ist ' + kpDer(r[1]) + '.') };
    });
  };

  GEN.kpekf = function () {
    var kinds = ['wuerfel', 'quader', 'quaderh', 'prisma', 'pyramide', 'zylinder', 'kegel', 'kugel'], W = ['Ecken', 'Kanten', 'Flächen'];
    var plan = shuffle(['z', 'z', 'z', 'z', 'z', 'z', 'z', 'f', 'f', 's']);
    return plan.map(function (t) {
      var k = one(kinds), n = KP_NM[k], e = KP_EKF[n];
      if (t === 'z') { var w = R(0, 2), v = e[w];
        return { kind: 'inp', head: S('Wie viele ' + W[w] + ' hat ' + kpDer(n) + '?'), body: '<div class="card gsw">' + kpPic(k, 1.15) + '</div><div class="card cmpq">' + nin(v) + ' ' + S(W[w]) + '</div>', ans: k + w,
          why: S(kpDer(n, true) + ' hat ' + e[0] + (e[0] === 1 ? ' Ecke, ' : ' Ecken, ') + e[1] + (e[1] === 1 ? ' Kante und ' : ' Kanten und ') + e[2] + (e[2] === 1 ? ' Fläche.' : ' Flächen.')) }; }
      if (t === 'f') { var FF = { 'Würfel': 'Quadrate', 'Quader': 'Rechtecke', 'Prisma': 'Dreiecke und Rechtecke', 'Pyramide': 'ein Quadrat und Dreiecke', 'Zylinder': 'Kreise und eine gebogene Fläche', 'Kegel': 'ein Kreis und eine gebogene Fläche', 'Kugel': 'nur eine gebogene Fläche' };
        var right = FF[n], opts = shuffle(Object.keys(FF).filter(function (x) { return FF[x] !== right; }).map(function (x) { return FF[x]; })).filter(function (v, i, a) { return a.indexOf(v) === i; }).slice(0, 2).concat([right]);
        return { head: S('Welche Flächen hat ' + kpDer(n) + '?'), body: '<div class="card gsw">' + kpPic(k === 'quader' ? 'quaderh' : k, 1.1) + '</div>', choices: shuffle(opts).map(function (x) { return { v: x, h: S(x) }; }), cols: 1, ans: right, ansk: 'f' + n,
          why: S(kpDer(n, true) + ' hat ' + right + '.') }; }
      var st = one([['Ein Würfel hat 8 Ecken.', true], ['Eine Kugel hat eine Ecke.', false], ['Ein Quader hat 12 Kanten.', true], ['Die Spitze vom Kegel ist eine Ecke.', false],
        ['Ein Zylinder hat 3 Flächen.', true], ['Eine Pyramide hat 4 Flächen.', false], ['Ein Würfel hat 6 Flächen.', true], ['Ein Prisma hat 8 Ecken.', false]]);
      return { head: S('Stimmt das?'), body: '<div class="card g2st">' + S(st[0]) + '</div>', choices: JN, cols: 2, ans: st[1] ? 'j' : 'n', ansk: st[0], why: S(st[1] ? 'Das stimmt.' : 'Das stimmt nicht.') };
    });
  };

  function kpLab(V, la, lb, lc) {   // Kantenlängen an einen Quader schreiben
    var a0 = V['000'], a1 = V['100'], b1 = V['110'], c1 = V['001'];
    return tx((a0[0] + a1[0]) / 2, a0[1] + 40, la, 30, INK, 700) + tx((a1[0] + b1[0]) / 2 + 14, (a1[1] + b1[1]) / 2 + 26, lb, 30, INK, 700, 'start') + tx(a0[0] - 12, (a0[1] + c1[1]) / 2 + 10, lc, 30, INK, 700, 'end');
  }
  function kpWall() {   // Mauer: Spalten mit Höhen 1–3, Tiefe 1 (alle Würfel sichtbar)
    var n = R(2, 5), cells = [];
    for (var x = 0; x < n; x++) { var h = R(1, 3); for (var y = 0; y < h; y++) cells.push([x, y, 0]); }
    return cells;
  }
  GEN.kpwq = function () {
    var plan = shuffle(['w', 'w', 'w', 'k', 'k', 'n', 'n', 'b', 'b', 'b']);
    return plan.map(function (t) {
      if (t === 'w') {
        var cube = Math.random() < .45, a = R(2, 6), b = cube ? a : R(2, 6), c = cube ? a : R(2, 6);
        if (!cube && a === b && b === c) c = a + 1;
        var u = 30, q = kpQuader([120, 250], a * u * .9, b * u * .9, c * u * .9), ok = a === b && b === c;
        return { head: S('Ist dieser Quader ein Würfel?'), body: '<div class="card gsw">' + sv(460, 300, q.s + kpLab(q.V, a + ' cm', b + ' cm', c + ' cm')) + '</div>', choices: JN, cols: 2, ans: ok ? 'j' : 'n', ansk: a + '/' + b + '/' + c,
          why: S(ok ? 'Ja. Alle Kanten sind gleich lang.' : 'Nein. Beim Würfel sind alle Kanten gleich lang.') };
      }
      if (t === 'k') { var a2 = R(2, 10);
        return { kind: 'inp', head: S('Ben baut ein Kantenmodell von einem Würfel mit a = ' + a2 + ' cm. Wie viel Trinkhalm braucht er insgesamt?'), body: '<div class="card cmpq">12 · ' + a2 + ' cm = ' + nin(12 * a2) + ' cm</div>', ans: 'k' + a2,
          why: S('Ein Würfel hat 12 gleich lange Kanten: 12 · ' + a2 + ' = ' + 12 * a2 + '.') }; }
      if (t === 'n') { var dims = shuffle([R(2, 3), R(4, 5), R(6, 8)]), w = R(0, 2), L3 = ['a', 'b', 'c'];
        var q2 = kpQuader([110, 250], dims[0] * 22, dims[1] * 22, dims[2] * 22);
        return { kind: 'inp', head: S('Wie viele Kanten vom Quader sind ' + dims[w] + ' cm lang?'), body: '<div class="card gsw">' + sv(460, 300, q2.s + kpLab(q2.V, dims[0] + ' cm', dims[1] + ' cm', dims[2] + ' cm')) + '</div><div class="card cmpq">' + nin(4) + ' ' + S('Kanten') + '</div>', ans: 'n' + dims.join('') + w,
          why: S('Beim Quader sind immer 4 Kanten gleich lang.') }; }
      var cells = kpWall();
      return { kind: 'inp', head: S('Aus wie vielen Würfeln besteht die Mauer?'), body: '<div class="card gsw">' + sv(460, 300, kpCubesC(cells, 60, 460, 300)) + '</div><div class="card cmpq">' + nin(cells.length) + ' ' + S('Würfel') + '</div>', ans: 'b' + cells.join(';'),
        why: S('Zähle Spalte für Spalte. Es sind ' + cells.length + ' Würfel.') };
    });
  };

  GEN.kpwnetz = function () {
    var plan = shuffle(['ist', 'ist', 'ist', 'ist', 'geg', 'geg', 'geg', 'aug', 'aug', 'aug']);
    return plan.map(function (t) {
      if (t === 'ist') {
        var good = Math.random() < .5, cells = kpVar(good ? one(KP_NETS) : one(KP_BAD)), bx = kpBox(cells), u = Math.min(56, 400 / bx[0], 260 / bx[1]);
        var ok = !!kpFold(cells);
        return { head: S('Ist das ein Würfelnetz?'), body: '<div class="card gsw">' + sv(460, 300, kpNet([230 - bx[0] * u / 2, 150 - bx[1] * u / 2], cells, u)) + '</div>', choices: JN, cols: 2, ans: ok ? 'j' : 'n', ansk: JSON.stringify(cells),
          why: S(ok ? 'Ja. Beim Falten liegt jedes Quadrat auf einer anderen Seite.' : 'Nein. Beim Falten liegen zwei Quadrate übereinander.') };
      }
      var net = kpVar(one(KP_NETS)), b2 = kpBox(net), u2 = Math.min(60, 400 / b2[0], 260 / b2[1]), o = [230 - b2[0] * u2 / 2, 150 - b2[1] * u2 / 2];
      if (t === 'geg') {
        var g = one(net), opp = kpOpp(net, g), ans = String(net.map(function (c) { return c.join(','); }).indexOf(opp));
        function pic(res) {
          var f = {}; f[g.join(',')] = '#8a8a8a';
          if (res) { f[opp] = OKC; if (res !== ans && net[+res]) f[net[+res].join(',')] = NOC; }
          var s = kpNet(o, net, u2, f);
          net.forEach(function (c, i) { if (c.join(',') === g.join(',')) return; s += '<g class="tp" data-v="' + i + '"><rect x="' + f1(o[0] + c[0] * u2) + '" y="' + f1(o[1] + c[1] * u2) + '" width="' + f1(u2) + '" height="' + f1(u2) + '" fill="transparent"/></g>'; });
          return sv(460, 300, s, 'tapk');
        }
        var it = { kind: 'tap', head: S('Falte in Gedanken. Tippe auf das Quadrat, das beim Würfel gegenüber vom grauen Quadrat liegt.'), body: '<div class="card gsw" id="kpg">' + pic(null) + '</div>', ans: ans, ansk: JSON.stringify(net) + g,
          why: S('Gegenüberliegende Quadrate berühren sich im Netz nie. Das grüne Quadrat liegt gegenüber.') };
        it.after = function (good, got) { document.getElementById('kpg').innerHTML = pic(got || 'x'); };
        return it;
      }
      var vals = {}, fold = kpFold(net), facev = shuffle([1, 2, 3, 4, 5, 6]);   // Seiten 0/1, 2/3, 4/5 gegenüber
      var pairs = [[0, 1], [2, 3], [4, 5]], nums = shuffle([[1, 6], [2, 5], [3, 4]]);
      pairs.forEach(function (p, k) { var flip = Math.random() < .5; Object.keys(fold).forEach(function (key) { if (fold[key] === p[0]) vals[key] = nums[k][flip ? 1 : 0]; if (fold[key] === p[1]) vals[key] = nums[k][flip ? 0 : 1]; }); });
      var keys = net.map(function (c) { return c.join(','); }), q = one(keys), qv = vals[q], oq = kpOpp(net, net[keys.indexOf(q)]);
      var s2 = kpNet(o, net, u2, (function () { var f = {}; keys.forEach(function (k) { f[k] = '#fff'; }); f[q] = KPH; return f; })());
      keys.forEach(function (k, i) { if (k !== q && k !== oq) s2 += kpPips(o[0] + net[i][0] * u2, o[1] + net[i][1] * u2, u2, vals[k]); });
      s2 += kpPips(o[0] + net[keys.indexOf(oq)][0] * u2, o[1] + net[keys.indexOf(oq)][1] * u2, u2, vals[oq]);
      return { head: S('Spielwürfel: Gegenüberliegende Augen ergeben zusammen 7. Wie viele Augen gehören auf das gelbe Feld?'), body: '<div class="card gsw">' + sv(460, 300, s2) + '</div>',
        choices: [1, 2, 3, 4, 5, 6].map(function (v) { return { v: String(v), h: String(v) }; }), cols: 6, ans: String(qv), ansk: JSON.stringify(net) + q,
        why: S('Gegenüber vom gelben Feld liegen ' + vals[oq] + ' Augen. 7 – ' + vals[oq] + ' = ' + qv + '.') };
    });
  };

  function kpQRects(a, b, c) { var x0 = b; return [[x0, 0, a, b, 0], [x0, b, a, c, 1], [x0, b + c, a, b, 0], [x0, 2 * b + c, a, c, 1], [0, b, b, c, 2], [x0 + a, b, b, c, 2]]; }
  function kpRectSvg(rs, u, o, fills, skip) {
    var s = '';
    rs.forEach(function (r, k) { if (skip && skip.indexOf(k) >= 0) return; var x = o[0] + r[0] * u, y = o[1] + r[1] * u; s += kpPg([[x, y], [x + r[2] * u, y], [x + r[2] * u, y + r[3] * u], [x, y + r[3] * u]], (fills && fills[k]) || KPF, INK, 4); });
    return s;
  }
  GEN.kpqnetz = function () {
    var plan = shuffle(['ist', 'ist', 'ist', 'ist', 'paar', 'paar', 'paar', 'fehlt', 'fehlt', 'fehlt']);
    return plan.map(function (t) {
      var a = R(2, 4), b = R(1, 2), c = R(1, 3); if (a === b) a++;
      var rs = kpQRects(a, b, c), W = a + 2 * b, H = 2 * b + 2 * c, u = Math.min(50, 400 / W, 270 / H), o = [230 - W * u / 2, 150 - H * u / 2];
      if (t === 'ist') {
        var kind = one(['ok', 'ok', 'gross', 'lage', 'fuenf']), r2 = rs.map(function (r) { return r.slice(); });
        if (kind === 'gross') { r2[5][3] = c + 1; }
        if (kind === 'lage') { r2[4] = [b + a, b + c, b, c, 2]; }
        if (kind === 'fuenf') { r2 = r2.slice(0, 5); }
        var ok = kind === 'ok';
        return { head: S('Ist das ein Quadernetz?'), body: '<div class="card gsw">' + sv(460, 320, kpRectSvg(r2, u, [o[0], o[1] + 5])) + '</div>', choices: JN, cols: 2, ans: ok ? 'j' : 'n', ansk: kind + a + b + c,
          why: S(ok ? 'Ja. Es sind 6 Rechtecke, immer zwei sind gleich groß.' : (kind === 'fuenf' ? 'Nein. Es sind nur 5 Rechtecke.' : (kind === 'gross' ? 'Nein. Ein Rechteck ist zu groß.' : 'Nein. Beim Falten liegen zwei Rechtecke übereinander.'))) };
      }
      if (t === 'paar') {
        var g = R(0, 5), pr = rs[g][4], partner = rs.map(function (r, k) { return k; }).filter(function (k) { return k !== g && rs[k][4] === pr; })[0], ans = String(partner);
        function pic(res) {
          var f = {}; f[g] = '#8a8a8a';
          if (res) { f[partner] = OKC; if (res !== ans && rs[+res]) f[+res] = NOC; }
          var s = kpRectSvg(rs, u, o, f);
          rs.forEach(function (r, k) { if (k === g) return; s += '<g class="tp" data-v="' + k + '"><rect x="' + f1(o[0] + r[0] * u) + '" y="' + f1(o[1] + r[1] * u) + '" width="' + f1(r[2] * u) + '" height="' + f1(r[3] * u) + '" fill="transparent"/></g>'; });
          return sv(460, 300, s, 'tapk');
        }
        var it = { kind: 'tap', head: S('Tippe auf das Rechteck, das beim Quader gegenüber vom grauen Rechteck liegt.'), body: '<div class="card gsw" id="kpq">' + pic(null) + '</div>', ans: ans, ansk: 'p' + a + b + c + g,
          why: S('Gegenüberliegende Rechtecke sind gleich groß. Im Netz liegt eins dazwischen.') };
        it.after = function (good, got) { document.getElementById('kpq').innerHTML = pic(got || 'x'); };
        return it;
      }
      var miss = R(0, 5), mr = rs[miss], w0 = mr[2], h0 = mr[3], cand = [[w0, h0]];   // Ablenker mit deutlich anderer Form (nicht nur andere Größe)
      var far = function (p, q) { var r1 = p[0] / p[1], r2 = q[0] / q[1]; return Math.max(r1 / r2, r2 / r1) >= 1.4; };
      shuffle([[w0 * 2, h0], [w0, h0 * 2], [w0 + 1, h0], [w0, h0 + 1], [w0 + 2, h0], [w0, h0 + 2], [w0 * 3, h0], [w0, h0 * 3], [h0 + 1, h0 + 1], [w0 + 1, w0 + 1]]).forEach(function (p) {
        if (cand.length < 3 && p[0] <= 7 && p[1] <= 7 && cand.every(function (q) { return far(p, q); })) cand.push(p); });
      var VW = Math.max.apply(null, cand.map(function (r) { return r[0]; })) * 30 + 8, VH = Math.max.apply(null, cand.map(function (r) { return r[1]; })) * 30 + 8;
      var sh = shuffle([0, 1, 2]), chs = sh.map(function (k) { var r = cand[k], X = (VW - r[0] * 30) / 2, Y = (VH - r[1] * 30) / 2; return { v: String(k), h: '<svg class="gsv" viewBox="0 0 ' + VW + ' ' + VH + '" style="width:100%;max-width:' + VW + 'px;height:auto">' + kpPg([[X, Y], [X + r[0] * 30, Y], [X + r[0] * 30, Y + r[1] * 30], [X, Y + r[1] * 30]], KPF, INK, 3) + '</svg>' }; });
      return { head: S('Ein Rechteck fehlt im Quadernetz. Welches Rechteck passt?'), body: '<div class="card gsw">' + sv(460, 300, kpRectSvg(rs, u, o, null, [miss]) + '<rect x="' + f1(o[0] + mr[0] * u) + '" y="' + f1(o[1] + mr[1] * u) + '" width="' + f1(mr[2] * u) + '" height="' + f1(mr[3] * u) + '" fill="none" stroke="' + AC + '" stroke-width="3" stroke-dasharray="10 7"/>') + '</div>',
        choices: chs, cols: 3, ans: '0', ansk: 'f' + a + b + c + miss,
        why: S('Das fehlende Rechteck ist so groß wie das gegenüberliegende Rechteck.') };
    });
  };

  function kpKaro(x0, y0, nx, ny, c) {
    var p = ''; for (var i = 0; i <= nx; i++) p += 'M' + (x0 + i * c) + ' ' + y0 + 'v' + ny * c; for (var j = 0; j <= ny; j++) p += 'M' + x0 + ' ' + (y0 + j * c) + 'h' + nx * c;
    return '<rect x="' + x0 + '" y="' + y0 + '" width="' + nx * c + '" height="' + ny * c + '" fill="#fff"/><path d="' + p + '" stroke="#b7d1fb" stroke-width="1.5" fill="none"/>';
  }
  function kpSB(o, a, t, nodash, col) {   // Schrägbild Würfel: Kante a (px), Tiefe t (px)
    col = col || INK;
    var F = [[o[0], o[1]], [o[0] + a, o[1]], [o[0] + a, o[1] - a], [o[0], o[1] - a]], B = F.map(function (p) { return [p[0] + t, p[1] - t]; }), s = '';
    for (var k = 0; k < 4; k++) s += ln(F[k][0], F[k][1], F[(k + 1) % 4][0], F[(k + 1) % 4][1], col, 4);
    [1, 2, 3].forEach(function (k) { s += ln(F[k][0], F[k][1], B[k][0], B[k][1], col, 4); });
    s += ln(B[1][0], B[1][1], B[2][0], B[2][1], col, 4) + ln(B[2][0], B[2][1], B[3][0], B[3][1], col, 4);
    [[F[0], B[0]], [B[0], B[1]], [B[0], B[3]]].forEach(function (e) { s += ln(e[0][0], e[0][1], e[1][0], e[1][1], col, 3.2, nodash ? null : '10 8'); });
    return s;
  }
  GEN.kpschraeg = function () {
    var plan = shuffle(['rf', 'rf', 'rf', 'rf', 'rf', 'k', 'k', 'k', 'v', 'v']);
    return plan.map(function (t) {
      if (t === 'rf') {
        var kind = one(['ok', 'ok', 'lang', 'dash']), n = 2 * R(1, 3), c = 28, dx = R(0, 2);
        var depth = kind === 'lang' ? n * c : n * c / 2;
        if (kind === 'lang' && n === 6) { n = 4; depth = n * c; }
        var s = kpKaro(40, 20, 13, 10, c) + kpSB([40 + (1 + dx) * c, 20 + 9 * c], n * c, depth, kind === 'dash');
        var ok = kind === 'ok';
        return { head: S('Ist das Schrägbild vom Würfel richtig gezeichnet?'), body: '<div class="card gsw">' + sv(460, 320, s) + '</div>', choices: [{ v: 'r', h: S('richtig') }, { v: 'f', h: S('falsch') }], cols: 2, ans: ok ? 'r' : 'f', ansk: kind + n + dx,
          why: S(ok ? 'Richtig: schräge Kanten halb so lang, verdeckte Kanten gestrichelt.' : (kind === 'lang' ? 'Falsch: Die schrägen Kanten müssen halb so lang sein.' : 'Falsch: Die verdeckten Kanten müssen gestrichelt sein.')) };
      }
      if (t === 'k') { var cm = R(1, 6);
        return { kind: 'inp', head: S('Eine Kante nach hinten ist ' + cm + ' cm lang. Wie viele Kästchen zeichnest du im Schrägbild schräg?'), body: '<div class="card cmpq">' + nin(cm) + ' ' + S('Kästchen') + '</div>', ans: 'k' + cm,
          why: S(cm + ' cm sind ' + 2 * cm + ' Kästchen. Nach hinten nur halb so lang: ' + cm + ' Kästchen schräg.') }; }
      var w = one([['Wie viele Kanten zeichnest du beim Würfel gestrichelt?', 3, 'Es sind 3 verdeckte Kanten. Sie beginnen an der Ecke hinten unten links.', 'Kanten', 1],
        ['Wie viele Kanten siehst du im Schrägbild vom Würfel (durchgezogen)?', 9, '12 Kanten hat der Würfel. 3 sind verdeckt: 12 – 3 = 9.', 'Kanten', 1],
        ['Die Kanten von einem Würfel sind 2 cm lang. Wie viele Kästchen lang zeichnest du die vordere Kante?', 4, '1 cm sind 2 Kästchen. 2 cm sind 4 Kästchen.', 'Kästchen', 0],
        ['Ein Quader ist 3 cm lang. Wie viele Kästchen lang zeichnest du die vordere Kante?', 6, '1 cm sind 2 Kästchen. 3 cm sind 6 Kästchen.', 'Kästchen', 0]]);
      return { kind: 'inp', head: S(w[0]), body: (w[4] ? '<div class="card gsw">' + sv(460, 300, kpKaro(40, 15, 13, 10, 28) + kpSB([40 + 3 * 28, 15 + 9 * 28], 4 * 28, 2 * 28)) + '</div>' : '') + '<div class="card cmpq">' + nin(w[1]) + ' ' + S(w[3]) + '</div>', ans: w[0],
        why: S(w[2]) };
    });
  };

  GEN.kpober = function () {
    var plan = shuffle(['w', 'w', 'w', 'wf', 'wf', 'q', 'q', 'q', 'qn', 'qn']);
    return plan.map(function (t) {
      if (t === 'w') { var a = one([1, 2, 3, 4, 5, 6, 10]);
        return { kind: 'inp', head: S('Ein Würfel hat a = ' + a + ' cm. Wie groß ist seine Oberfläche?'), body: '<div class="card gsw">' + sv(460, 280, kpQuader([150, 250], 140, 140, 140).s) + '</div><div class="card cmpq">O = ' + nin(6 * a * a) + ' cm²</div>', ans: 'w' + a,
          why: S('Eine Fläche: ' + a + ' · ' + a + ' = ' + a * a + ' cm². O = 6 · ' + a * a + ' = ' + 6 * a * a + ' cm².') }; }
      if (t === 'wf') { var f = one([4, 9, 16, 25, 36]);
        return { kind: 'inp', head: S('Eine Fläche von einem Würfel ist ' + f + ' cm² groß. Wie groß ist die Oberfläche?'), body: '<div class="card cmpq">O = ' + nin(6 * f) + ' cm²</div>', ans: 'f' + f,
          why: S('Der Würfel hat 6 gleich große Flächen: 6 · ' + f + ' = ' + 6 * f + ' cm².') }; }
      var a2 = R(2, 5), b = R(1, 4), c = R(1, 3), O = 2 * (a2 * b + a2 * c + b * c);
      if (t === 'q') {
        var q = kpQuader([110, 250], a2 * 40, b * 40, c * 40);
        return { kind: 'inp', head: S('Rechne die Oberfläche vom Quader aus.'), body: '<div class="card gsw">' + sv(460, 300, q.s + kpLab(q.V, a2 + ' cm', b + ' cm', c + ' cm')) + '</div><div class="card cmpq">O = ' + nin(O) + ' cm²</div>', ans: 'q' + a2 + b + c,
          why: S('2 · ' + a2 + ' · ' + b + ' + 2 · ' + a2 + ' · ' + c + ' + 2 · ' + b + ' · ' + c + ' = ' + 2 * a2 * b + ' + ' + 2 * a2 * c + ' + ' + 2 * b * c + ' = ' + O + ' cm².') };
      }
      var rs = kpQRects(a2, b, c), W = a2 + 2 * b, H = 2 * b + 2 * c, u = Math.min(56, 400 / W, 280 / H), o = [230 - W * u / 2, 150 - H * u / 2];
      var s = kpRectSvg(rs, u, o);
      var fit = function (t, wd, ht) { var f = Math.min(22, ht * .7); while (f > 14 && t.length * f * .62 > wd - 8) f--; return t.length * f * .62 > wd - 8 ? 0 : f; };
      var unit = rs.every(function (r) { return fit(r[2] * r[3] + ' cm²', r[2] * u, r[3] * u) >= 17; });
      rs.forEach(function (r) { var cx = o[0] + (r[0] + r[2] / 2) * u, cy = o[1] + (r[1] + r[3] / 2) * u, lb = r[2] * r[3] + (unit ? ' cm²' : ''), fs = fit(lb, r[2] * u, r[3] * u) || 14; s += tx(cx, cy + fs * .36, lb, fs, INK, 700); });
      return { kind: 'inp', head: S(unit ? 'Die Flächen im Netz sind schon ausgerechnet. Wie groß ist die Oberfläche?' : 'Die Flächen im Netz sind schon ausgerechnet (in cm²). Wie groß ist die Oberfläche?'), body: '<div class="card gsw">' + sv(460, 300, s) + '</div><div class="card cmpq">O = ' + nin(O) + ' cm²</div>', ans: 'n' + a2 + b + c,
        why: S('Addiere alle 6 Flächen: O = ' + O + ' cm².') };
    });
  };

  GEN.kpvol = function () {
    var plan = shuffle(['z', 'z', 'z', 's', 's', 'v', 'v', 'v', 'w', 'w', 'g']);
    return plan.map(function (t) {
      if (t === 'z') { var cells = kpWall();
        return { kind: 'inp', head: S('Jeder Würfel ist 1 cm³ groß. Wie groß ist das Volumen?'), body: '<div class="card gsw">' + sv(460, 300, kpCubesC(cells, 60, 460, 300)) + '</div><div class="card cmpq" style="white-space:nowrap">V' + NB + '= ' + nin(cells.length) + ' cm³</div>', ans: 'z' + cells.join(';'),
          why: S('Zähle die Würfel: ' + cells.length + ' Würfel, also ' + cells.length + ' cm³.') }; }
      var a = R(2, 5), b = R(1, 3), c = R(1, 3);
      if (t === 's') {
        var u = Math.min(56, 300 / (a + b / 2), 230 / (c + b / 2));
        return { kind: 'inp', head: S('Der Quader besteht aus Würfeln mit 1 cm³. Rechne Schicht für Schicht. Wie groß ist das Volumen?'), body: '<div class="card gsw">' + sv(460, 300, kpGridQ([230 - (a * u + b * u / 2) / 2, 150 + (c * u + b * u / 2) / 2], a, b, c, u)) + '</div><div class="card cmpq" style="white-space:nowrap">V' + NB + '= ' + nin(a * b * c) + ' cm³</div>', ans: 's' + a + b + c,
          why: S('Eine Schicht: ' + a + ' · ' + b + ' = ' + a * b + ' Würfel. ' + c + ' Schichten: ' + a * b + ' · ' + c + ' = ' + a * b * c + '.') };
      }
      if (t === 'v') { var A = R(2, 10), Bq = R(2, 6), Cq = R(1, 5);
        return { kind: 'inp', head: S('Ein Quader ist ' + A + ' cm lang, ' + Bq + ' cm breit und ' + Cq + ' cm hoch. Wie groß ist das Volumen?'), body: '<div class="card cmpq" style="white-space:nowrap">V' + NB + '= ' + nin(A * Bq * Cq) + ' cm³</div>', ans: 'v' + A + Bq + Cq,
          why: S('V = a · b · c = ' + A + ' · ' + Bq + ' · ' + Cq + ' = ' + A * Bq * Cq + ' cm³.') }; }
      if (t === 'w') { var w = one([1, 2, 3, 4, 5, 10]);
        return { kind: 'inp', head: S('Ein Würfel hat a = ' + w + ' cm. Wie groß ist sein Volumen?'), body: '<div class="card cmpq" style="white-space:nowrap">V' + NB + '= ' + nin(w * w * w) + ' cm³</div>', ans: 'w' + w,
          why: S('V = a · a · a = ' + w + ' · ' + w + ' · ' + w + ' = ' + w * w * w + ' cm³.') }; }
      var P1 = [R(2, 6), R(2, 4), R(1, 3)], P2 = [R(2, 6), R(2, 4), R(1, 3)], v1 = P1[0] * P1[1] * P1[2], v2 = P2[0] * P2[1] * P2[2];
      return { head: S('Welche Schachtel hat das größere Volumen?'), body: '',
        choices: [{ v: 'A', h: 'A: ' + P1.join(' · ') + ' cm' }, { v: 'B', h: 'B: ' + P2.join(' · ') + ' cm' }, { v: 'g', h: S('beide gleich') }], cols: 1, ans: v1 > v2 ? 'A' : (v2 > v1 ? 'B' : 'g'), ansk: P1.join('') + P2.join(''),
        why: S('A: ' + v1 + ' cm³, B: ' + v2 + ' cm³.') };
    });
  };
  TIP.kpkoerper = S('Würfel und Quader haben Ecken. Kugel, Zylinder und Kegel haben eine gebogene Fläche und können rollen.');
  TIP.kpekf = S('Mache in Gedanken an jede Ecke einen Punkt. Zähle die gestrichelten Kanten hinten mit.');
  TIP.kpwq = S('Beim Würfel sind alle Kanten gleich lang. Beim Quader sind immer 4 Kanten gleich lang.');
  TIP.kpwnetz = S('Ein Würfelnetz hat 6 Quadrate. Gegenüberliegende Quadrate berühren sich nie. Gegenüberliegende Augen ergeben 7.');
  TIP.kpqnetz = S('Ein Quadernetz hat 6 Rechtecke. Immer zwei gegenüberliegende Rechtecke sind gleich groß.');
  TIP.kpschraeg = S('Kanten nach hinten: schräg durch die Kästchen und halb so lang. Verdeckte Kanten: gestrichelt.');
  TIP.kpober = S('Würfel: O = 6 · a · a. Quader: O = 2 · a · b + 2 · a · c + 2 · b · c.');
  TIP.kpvol = S('V = a · b · c (Länge mal Breite mal Höhe). Beim Würfel: V = a · a · a.');

  // ------------------------------------------------------------ Tipps (Glühbirne): für jede Übung ein Tipp, einzelne Aufgaben haben eigene
  TIP = Object.assign({
    runden: S('Schaue auf die Ziffer rechts neben dem Punkt. Bei 0, 1, 2, 3, 4 rundest du ab. Bei 5, 6, 7, 8, 9 rundest du auf.'),
    zahlwort: S('Suche zuerst das Wort „tausend“. Was davor steht, sind die Tausender. Was danach steht, sind H, Z und E.'),
    wert: S('Lege die Zahl in Gedanken in die Stellenwerttafel: E, Z, H, T, ZT, HT. Von rechts nach links.'),
    nachbar: S('Nachfolger: 1 mehr. Vorgänger: 1 weniger. Nachbarzehner enden mit 0, Nachbarhunderter mit 00.'),
    zstrahl: S('Wie groß ist ein Schritt? Schaue zwei Zahlen am Strahl an und zähle die Striche dazwischen.'),
    vergl: S('Vergleiche zuerst die Anzahl der Stellen. Sind sie gleich, vergleiche von vorne Ziffer für Ziffer.'),
    begriffe: S('Plus: Summand + Summand = Summe. Minus: Minuend – Subtrahend = Differenz.'),
    kopf: S('Rechne in Schritten: Zerlege die zweite Zahl, zum Beispiel erst bis zum nächsten Zehner.'),
    luecke: S('Nutze die Umkehraufgabe: Aus plus wird minus, aus minus wird plus.'),
    add: TADD, sub: TSUB,
    ueb: S('Runde beide Zahlen auf Hunderter. Rechne dann mit den gerundeten Zahlen.'),
    sach: S('Lies die Frage genau. Kommt etwas dazu (plus) oder geht etwas weg (minus)?'),
    klammern: S('Was in der Klammer steht, rechnest du zuerst. Suche Zahlen, die zusammen 10 oder 100 ergeben.'),
    mdbegriffe: S('Mal: Faktor · Faktor = Produkt. Geteilt: Dividend : Divisor = Quotient.'),
    einmaleins: S('Nutze eine leichte Aufgabe: 5 · 7 = 35, dann ist 6 · 7 = 35 + 7.'),
    mdluecke: S('Nutze die Umkehraufgabe: Aus mal wird geteilt, aus geteilt wird mal.'),
    regeln: S('Punkt vor Strich: Rechne mal und geteilt zuerst. Klammern immer ganz zuerst.'),
    mdueb: S('Runde die große Zahl auf ihre erste Stelle. Rechne dann im Kopf.'),
    halb: S('Zerlege die große Zahl in H, Z und E. Multipliziere jeden Teil. Addiere am Schluss.'),
    mul1: TMUL, mul2: TMUL2, div: TDIV,
    mdsach: S('Gleich viele mehrmals: mal. Gerecht verteilen: geteilt.'),
    linien: S('Gerade: kein Anfang, kein Ende. Strecke: Anfang und Ende. Strahl: ein Anfang, kein Ende.'),
    messen: S('Lege die 0 vom Lineal genau an den Anfang der Strecke.'),
    senkpar: S('Senkrecht: Die Linien bilden einen rechten Winkel. Parallel: Sie haben überall den gleichen Abstand.'),
    koord: S('Erst nach rechts, dann nach oben. Die erste Zahl sagt, wie weit nach rechts.'),
    symm: S('Stell dir vor, du faltest die Figur an der Achse. Liegen beide Hälften genau aufeinander?'),
    spiegeln: S('Zähle die Kästchen vom Punkt bis zur Achse. Auf der anderen Seite gehst du genauso viele Kästchen weiter.'),
    schatz: S('Erst nach rechts, dann nach oben. Zähle die Kästchen genau.'),
    ufrechteck: S('Rechteck: 4 rechte Winkel, gegenüberliegende Seiten gleich lang. Quadrat: alle 4 Seiten gleich lang.'),
    ufumfang: S('Fahre mit dem Finger einmal am Rand entlang und zähle jede Kästchenseite.'),
    ufurechnen: S('Umfang: Addiere alle vier Seiten. Beim Rechteck: Länge + Breite + Länge + Breite.'),
    ufflaeche: S('Zähle alle Kästchen in der Figur. Ein Kästchen ist 1 cm².'),
    ufeinheiten: S('Kleine Flächen wie ein Heft misst du in cm². Große Flächen wie ein Zimmer misst du in m².'),
    ufarechnen: S('Flächeninhalt: Länge mal Breite. A = a · b.'),
    ufunterschied: S('Umfang: einmal um den Rand herum. Flächeninhalt: die ganze Fläche innen.'),
    ufsach: S('Geht es um den Rand (Zaun, Band) oder um die Fläche (Rasen, Fliesen)?'),
    grgeld: S('1 € = 100 ct. Zähle erst die Euro, dann die Cent.'),
    grlaengen: S('1 cm = 10 mm. 1 m = 100 cm. 1 km = 1 000 m.'),
    grlumrechnen: S('Von der großen zur kleinen Einheit: Die Zahl wird größer. 1 m = 100 cm, 1 cm = 10 mm, 1 km = 1 000 m.'),
    grlrechnen: S('Wandle zuerst beide Längen in die gleiche Einheit um. Rechne dann.'),
    grmassen: S('1 kg = 1 000 g. 1 t = 1 000 kg.'),
    gruhr: S('Der kurze Zeiger zeigt die Stunden, der lange Zeiger die Minuten. Am Nachmittag zählst du 12 dazu.'),
    grzeit: S('1 h = 60 min. 1 min = 60 s. 1 Tag = 24 h.'),
    grsach: S('Lies genau: Was kostet alles zusammen? Wie viel Geld bekommst du zurück?'),
    vok: 'Tippe auf „Anhören“. Dann hörst du das Wort noch einmal.'
  }, TIP);
  if (D.tip) TIP.bank = D.tip;
  TIP.tvviel = S('Die Vielfachen einer Zahl sind die Ergebnisse ihrer Einmaleinsreihe: 1-mal, 2-mal, 3-mal … die Zahl.');
  TIP.tvteiler = S('Suche Malaufgaben mit dem Ergebnis. Jede Zahl aus einer Malaufgabe ist ein Teiler.');
  TIP.tvregeln = S('Schaue auf die letzte Ziffer. Durch 2: 0, 2, 4, 6 oder 8. Durch 5: 0 oder 5. Durch 10: 0.');
  TIP.tvprim = S('Eine Primzahl hat genau zwei Teiler: die 1 und sich selbst. Die 1 ist keine Primzahl.');
  TIP.tvkgv = S('Schreibe die Vielfachen beider Zahlen auf. Das kgV ist die kleinste Zahl, die in beiden Reihen vorkommt.');
  TIP.tvggt = S('Schreibe die Teiler beider Zahlen auf. Der ggT ist die größte Zahl, die in beiden Listen vorkommt.');
  TIP.tv1x1 = S('Sage die Einmaleinsreihe leise auf, bis du beim Ergebnis bist.');
  TIP.tv1x1b = S('Denke an die Malaufgabe: 42 : 7 = 6, denn 6 · 7 = 42.');
  TIP.brerkennen = S('Zähle die gefärbten Teile: Das ist der Zähler. Zähle alle gleich großen Teile: Das ist der Nenner.');
  TIP.brdarst = S('Der Nenner sagt, in wie viele gleich große Teile das Ganze geteilt ist. Der Zähler sagt, wie viele Teile du färbst.');
  TIP.brzstrahl = S('Zähle die Teile von 0 bis 1: Das ist der Nenner. Zähle dann ab der 0 bis zum Strich: Das ist der Zähler.');
  TIP.brteile = S('Erst durch den Nenner, dann mal den Zähler. ') + FR(3, 4) + S(' von 12: 12 : 4 = 3 und 3 · 3 = 9.');
  TIP.brerw = S('Erweitern: Nimm den Zähler und den Nenner mal dieselbe Zahl.');
  TIP.brkurz = S('Kürzen: Teile den Zähler und den Nenner durch dieselbe Zahl.');


  // ============================================================ Einmaleins (Heft „Einmaleins“, 17.11.2026): Punktfeld, Kernaufgaben, Verdoppeln, Nachbaraufgaben,
  // Lücken und Malmauern, großes Einmaleins (Zerlegen, Malkreuz), Quadratzahlen mit Hochzahl, Sachaufgaben. Schreibweise wie im Heft:
  // 3 Reihen zu je 5 = 3 · 5; Hochzahl als 5<sup>2</sup>; nur Multiplikation. Eingaben über den Ziffernblock (kind 'inp').
  function emPf(r, s) {   // Punktfeld als exakte Zeichnung: r Reihen zu je s Punkten
    var d = 26, w = s * d + 8, h = r * d + 8, c = '';
    for (var y = 0; y < r; y++) for (var x = 0; x < s; x++) c += '<circle cx="' + (4 + d / 2 + x * d) + '" cy="' + (4 + d / 2 + y * d) + '" r="9" fill="' + AC + '"/>';
    return '<div class="card" style="padding:16px"><svg width="' + w + '" height="' + h + '" viewBox="0 0 ' + w + ' ' + h + '" style="max-width:100%;height:auto">' + c + '</svg></div>';
  }
  function emRows(rows) {   // mehrere Rechenzeilen untereinander (je Zeile Teile wie bei eqIn, '?' = Eingabefeld mit Antwort)
    return '<div class="card cmpq eqc" style="flex-direction:column;align-items:flex-start;gap:14px;font-size:40px">' + rows.map(function (r) {
      return '<div style="display:flex;align-items:center;gap:.35em;flex-wrap:wrap">' + r.map(function (p) {
        return '<span>' + (p && p.q !== undefined ? nin(p.q) : p) + '</span>';
      }).join('') + '</div>';
    }).join('') + '</div>';
  }
  function Q(a) { return { q: a }; }
  function emHoch(n) { return n + '<sup style="font-size:.6em">2</sup>'; }

  GEN.empunkt = function () {
    var plan = shuffle(['bild', 'bild', 'bild', 'erg', 'erg', 'erg', 'plus', 'plus', 'tausch', 'erg']);
    return plan.map(function (t) {
      var r = R(2, 6), s = R(2, 8);
      if (r === s) s = r + 1;
      if (t === 'bild') {
        var good = r + ' · ' + s, alt = uniq([r + ' · ' + (s + 1), (r + 1) + ' · ' + s, r + ' + ' + s]).filter(function (x) { return x !== good; }).slice(0, 2);
        return { head: S('Welche Malaufgabe passt zum Punktfeld?'), body: emPf(r, s), cols: 3, ans: good,
          choices: shuffle([good].concat(alt)).map(function (c) { return { v: c, h: c }; }),
          why: S(r + ' Reihen zu je ' + s + ' Punkten: ' + r + ' · ' + s + ' = ' + r * s + '.') };
      }
      if (t === 'erg') return { kind: 'inp', head: S('Wie viele Punkte sind es? Rechne.'), body: emPf(r, s) + eqIn([r, MP, s, '=', '?'], r * s), ans: r * s,
        why: S(r + ' Reihen zu je ' + s + ' Punkten: ' + r + ' · ' + s + ' = ' + r * s + '.') };
      if (t === 'plus') {
        var plus = Array(r + 1).join(s + ' + ').slice(0, -3), g2 = r + ' · ' + s, a2 = uniq([s + ' · ' + s, r + ' + ' + s, (r + 1) + ' · ' + s]).filter(function (x) { return x !== g2; }).slice(0, 2);
        return { head: S('Welche Malaufgabe passt zur Plusaufgabe?'), body: big(plus), cols: 3, ans: g2,
          choices: shuffle([g2].concat(a2)).map(function (c) { return { v: c, h: c }; }),
          why: S('Die ' + s + ' kommt ' + r + '-mal vor. Also ' + r + ' · ' + s + ' = ' + r * s + '.') };
      }
      return { kind: 'inp', head: S('Schreibe die Tauschaufgabe.'), body: emRows([[r, MP, s, '=', r * s], [s, MP, Q(r), '=', r * s]]), ans: r,
        why: S('Tauschaufgabe: ' + s + ' · ' + r + ' = ' + r * s + '. Das Ergebnis bleibt gleich.') };
    });
  };

  GEN.emkern = function () {
    var plan = shuffle([1, 2, 2, 5, 5, 5, 10, 10, 10, 0]);
    return plan.map(function (k) {
      var b = R(2, 10), why;
      if (k === 1) why = 'Mal 1: Die Zahl bleibt gleich. 1 · ' + b + ' = ' + b + '.';
      if (k === 2) why = 'Mal 2 ist das Doppelte: ' + b + ' + ' + b + ' = ' + 2 * b + '.';
      if (k === 5) why = 'Mal 5 ist die Hälfte von mal 10: 10 · ' + b + ' = ' + 10 * b + ', die Hälfte ist ' + 5 * b + '.';
      if (k === 10) why = 'Mal 10: Hänge eine 0 an. 10 · ' + b + ' = ' + 10 * b + '.';
      if (k === 0) why = 'Mal 0 ist immer 0.';
      var parts = Math.random() < .5 || k === 0 ? [k, MP, b, '=', '?'] : [b, MP, k, '=', '?'];
      return { kind: 'inp', head: S('Rechne im Kopf.'), body: eqIn(parts, k * b), ans: k * b, why: S(why) };
    });
  };

  GEN.emverd = function () {
    var plan = shuffle(['24', '24', '48', '48', '36', '36', '36', '105', '105', '24']);
    return plan.map(function (t) {
      var b = R(3, 9), a1 = +t.slice(0, t.length === 3 ? 2 : 1), a2 = +t.slice(t.length === 3 ? 2 : 1), r1 = a1 * b, r2 = a2 * b, why;
      if (a2 > a1) why = a2 + ' · ' + b + ' ist das Doppelte von ' + a1 + ' · ' + b + ': ' + r1 + ' + ' + r1 + ' = ' + r2 + '.';
      else why = '5 · ' + b + ' ist die Hälfte von 10 · ' + b + ': Die Hälfte von ' + r1 + ' ist ' + r2 + '.';
      return { kind: 'inp', head: S(a2 > a1 ? 'Verdopple. Rechne.' : 'Halbiere. Rechne.'), body: emRows([[a1, MP, b, '=', r1], [a2, MP, b, '=', Q(r2)]]), ans: r2, why: S(why) };
    });
  };

  GEN.emnachbar = function () {
    var plan = shuffle(['6', '6', '6', '9', '9', '9', '4', '4', '6', '9']);
    return plan.map(function (t) {
      var a = +t, b = R(3, 9), n = a === 9 ? 10 : 5, z = n * b, plus = a === 6;
      return { kind: 'inp', head: S('Rechne mit der Nachbaraufgabe.'),
        body: emRows([['<span class="nx">' + a + ' · ' + b + '</span>'], [n, MP, b, '=', Q(z)], [Q(z), plus ? '+' : '–', b, '=', Q(a * b)]]),
        ans: a * b, why: S(a + ' · ' + b + ' ist eine Reihe ' + (plus ? 'mehr' : 'weniger') + ' als ' + n + ' · ' + b + ' = ' + z + '. ' + z + (plus ? ' + ' : ' – ') + b + ' = ' + a * b + '.') };
    });
  };

  function emMauer(u, sol) {   // Malmauer mit 3 Steinen unten; sol: Eingabefelder für die oberen Steine
    var m1 = [u[0] * u[1], u[1] * u[2]], top = m1[0] * m1[1];
    function st(x) { return '<span style="display:inline-flex;align-items:center;justify-content:center;width:2.6em;height:1.5em;border:3px solid var(--ink);margin:-1.5px">' + x + '</span>'; }
    var row = function (xs) { return '<div style="display:flex;justify-content:center">' + xs.map(st).join('') + '</div>'; };
    return { html: '<div class="card cmpq" style="flex-direction:column;gap:0;font-size:34px">' + row([nin(top, 'sm')]) + row([nin(m1[0], 'sm'), nin(m1[1], 'sm')]) + row(u) + '</div>', top: top, m1: m1 };
  }
  GEN.emluecke = function () {
    var plan = shuffle(['xb', 'ax', 'xb', 'ax', 'xb', 'ax', 'xb', 'ax', 'mauer', 'mauer']);
    return plan.map(function (t) {
      if (t === 'mauer') {
        var u; do { u = [R(1, 3), R(2, 4), R(1, 3)]; } while (u[0] * u[1] * u[1] * u[2] > 100);
        var m = emMauer(u);
        return { kind: 'inp', head: S('Rechne die Malmauer aus.'), body: m.html, ans: m.top, tip: S('Multipliziere die zwei Steine nebeneinander. Das Ergebnis steht im Stein darüber.'),
          why: S(u[0] + ' · ' + u[1] + ' = ' + m.m1[0] + '; ' + u[1] + ' · ' + u[2] + ' = ' + m.m1[1] + '; oben: ' + m.m1[0] + ' · ' + m.m1[1] + ' = ' + m.top + '.') };
      }
      var x = R(3, 9), b = R(3, 9), c = x * b;
      return { kind: 'inp', head: S('Welche Zahl fehlt?'), body: eqIn(t === 'xb' ? ['?', MP, b, '=', c] : [b, MP, '?', '=', c], x), ans: x,
        why: S((t === 'xb' ? x + ' · ' + b : b + ' · ' + x) + ' = ' + c + '. Sage die Reihe von ' + b + ' auf, bis du bei ' + c + ' bist.') };
    });
  };

  function emZer(n) { return n > 10 && n % 10 ? [10 * Math.floor(n / 10), n % 10] : [n]; }
  function emKreuz(a, b) {   // Malkreuz zum Zerlegen mit Eingabefeldern und Summe
    var za = emZer(a), zb = emZer(b), teile = [];
    var th = 'style="border:2px solid var(--line);background:var(--ac-bg);padding:6px 14px"', td = 'style="border:2px solid var(--line);padding:8px 10px"';
    var t = '<table style="border-collapse:collapse;font-size:32px;margin:0 auto 14px"><tr><th ' + th + '>·</th>' + zb.map(function (y) { return '<th ' + th + '>' + y + '</th>'; }).join('') + '</tr>' +
      za.map(function (x) { return '<tr><th ' + th + '>' + x + '</th>' + zb.map(function (y) { teile.push(x * y); return '<td ' + td + '>' + nin(x * y, 'sm') + '</td>'; }).join('') + '</tr>'; }).join('') + '</table>';
    var sum = '<div style="display:flex;align-items:center;justify-content:center;gap:.3em;flex-wrap:wrap;font-size:32px"><span>' + a + ' · ' + b + '</span>' +
      '<span>=</span>' + nin(a * b) + '</div>';   // die Teilprodukte stehen nicht da (sonst wäre das Malkreuz verraten)
    return { html: '<div class="card" style="padding:16px">' + t + sum + '</div>', teile: teile };
  }
  GEN.emgross = function () {
    var plan = shuffle(['z', 'z', 'z', 'z', 'k1', 'k1', 'k2', 'k2', 'k2', 'z']);
    return plan.map(function (t) {
      var a, b, why;
      if (t === 'z') {
        a = R(11, 19); if (a % 10 === 0) a = 12; b = R(2, 9);
        var e = a % 10;
        return { kind: 'inp', head: S('Zerlege und rechne.'), body: emRows([[10, MP, b, '=', Q(10 * b)], [e, MP, b, '=', Q(e * b)], [a, MP, b, '=', Q(a * b)]]), ans: a * b,
          why: S(a + ' = 10 + ' + e + '. 10 · ' + b + ' = ' + 10 * b + '; ' + e + ' · ' + b + ' = ' + e * b + '; ' + 10 * b + ' + ' + e * b + ' = ' + a * b + '.') };
      }
      if (t === 'k1') { a = R(11, 19); if (a % 10 === 0) a = 13; b = R(3, 9); }
      else { do { a = R(11, 16); b = R(11, 18); } while (a === b || a % 10 === 0 || b % 10 === 0); }
      var k = emKreuz(a, b);
      return { kind: 'inp', head: S('Fülle das Malkreuz aus. Addiere.'), body: k.html, ans: a * b,
        why: S(k.teile.join(' + ') + ' = ' + a * b + '. Also ' + a + ' · ' + b + ' = ' + a * b + '.') };
    });
  };

  GEN.emquadrat = function () {
    var plan = shuffle(['k', 'k', 'k', 'g', 'g', 'mal', 'falle', 'jn', 'jn', 'k']);
    return plan.map(function (t) {
      var n = t === 'k' ? R(2, 10) : R(3, 10), why = n + '² = ' + n + ' · ' + n + ' = ' + n * n + '.';
      if (t === 'k') return { kind: 'inp', head: S('Rechne die Quadratzahl aus.'), body: eqIn([emHoch(n), '=', '?'], n * n), ans: n * n, why: S(why) };
      if (t === 'g') {
        n = R(11, 20); var e = n % 10, w;
        if (n === 20) w = '20² = 20 · 20 = 400. Rechne 2 · 2 = 4 und hänge zwei Nullen an.';
        else w = n + '² = ' + n + ' · ' + n + ' = 100 + ' + 10 * e + ' + ' + 10 * e + ' + ' + e * e + ' = ' + n * n + '.';
        return { kind: 'inp', head: S('Rechne die Quadratzahl aus. Zerlege, wenn du willst.'), body: eqIn([emHoch(n), '=', '?'], n * n), ans: n * n, why: S(w) };
      }
      if (t === 'mal') {
        var c = [n + ' · ' + n, n + ' · 2', n + ' + ' + n];
        return { head: S('Was bedeutet die Hochzahl?'), body: big(emHoch(n)), cols: 3, ans: c[0], choices: shuffle(c.slice()).map(function (x) { return { v: x, h: x }; }),
          why: S('Die Hochzahl 2 heißt: Die Grundzahl ' + n + ' 2-mal als Faktor. ' + why) };
      }
      if (t === 'falle') {
        n = R(3, 9);
        var ch = uniq([n * n, 2 * n, n + 2]);
        return { head: S('Welches Ergebnis ist richtig?'), body: big(emHoch(n) + ' = ?'), cols: 3, ans: n * n, choices: shuffle(nums(ch)),
          why: S('Achtung: ' + n + '² ist nicht ' + n + ' · 2. ' + why) };
      }
      var q = Math.random() < .5, z;
      if (q) { n = R(2, 15); z = n * n; } else { do { z = R(10, 150); } while (Math.round(Math.sqrt(z)) * Math.round(Math.sqrt(z)) === z); }
      var rt = Math.round(Math.sqrt(z));
      return jn('Ist ' + fmt(z) + ' eine Quadratzahl?', big(fmt(z)), q,
        q ? z + ' = ' + rt + ' · ' + rt + '. Also ist ' + z + ' eine Quadratzahl.' : 'Keine Zahl mal sich selbst ergibt ' + z + '. ' + (Math.floor(Math.sqrt(z))) + ' · ' + Math.floor(Math.sqrt(z)) + ' = ' + Math.floor(Math.sqrt(z)) * Math.floor(Math.sqrt(z)) + ' und ' + (Math.floor(Math.sqrt(z)) + 1) + ' · ' + (Math.floor(Math.sqrt(z)) + 1) + ' = ' + (Math.floor(Math.sqrt(z)) + 1) * (Math.floor(Math.sqrt(z)) + 1) + '.');
    });
  };

  GEN.emsach = function () {
    var T = [
      function () { var a = R(4, 7), b = R(5, 8); return { t: 'In der Bäckerei in Lauterbach liegen Brötchen auf einem Blech: ' + a + ' Reihen zu je ' + b + ' Brötchen. Wie viele Brötchen sind es?', x: a, y: b }; },
      function () { var a = R(3, 9); return { t: 'Auf dem Ferienhof Zinn passen in einen Karton 6 Eier. Es werden ' + a + ' Kartons gefüllt. Wie viele Eier sind das?', x: a, y: 6 }; },
      function () { var a = R(3, 8); return { t: 'In eine Kiste passen 12 Flaschen Wasser. Die Klasse holt ' + a + ' Kisten. Wie viele Flaschen sind das?', x: a, y: 12 }; },
      function () { var a = R(11, 14), b = R(12, 15); return { t: 'Für das Schulfest stehen ' + a + ' Reihen zu je ' + b + ' Stühlen auf dem Schulhof. Wie viele Stühle sind das?', x: a, y: b }; },
      function () { var a = R(5, 12); return { t: 'Ein Platz auf dem Schulhof ist ein Quadrat aus Steinen: ' + a + ' Reihen zu je ' + a + ' Steinen. Wie viele Steine sind es?', x: a, y: a }; },
      function () { var a = R(11, 19); return { t: 'Im Eiscafé am Marktplatz kostet eine Kugel Eis 2 €. ' + a + ' Kinder kaufen je eine Kugel. Wie viel Euro bezahlen sie zusammen?', x: a, y: 2, e: ' €' }; },
      function (n) { var a = R(3, 8), b = R(4, 9); return { t: n[0] + ' liest jeden Tag ' + b + ' Seiten in einem neuen Buch. Wie viele Seiten liest ' + n[1] + ' in ' + a + ' Tagen?', x: a, y: b }; },
      function () { var a = R(3, 9), b = R(4, 8); return { t: 'Im Bus sitzen die Kinder in ' + a + ' Reihen. In jeder Reihe sitzen ' + b + ' Kinder. Wie viele Kinder sitzen im Bus?', x: a, y: b }; },
      function (n) { var a = R(2, 6); return { t: 'Ein Heft kostet 3 €. ' + n[0] + ' kauft ' + a + ' Hefte. Wie viel bezahlt ' + n[1] + '?', x: a, y: 3, e: ' €' }; },
      function () { var a = R(3, 7); return { t: 'Eine Packung hat 10 Stifte. Die Lehrerin kauft ' + a + ' Packungen. Wie viele Stifte sind das?', x: a, y: 10 }; }
    ];
    var names = shuffle(NAMES.slice());
    return shuffle(T.slice()).map(function (f, k) {
      var q = f(names[k % names.length]), r = q.x * q.y;
      if (k % 2 === 0) {
        var good = q.x + ' · ' + q.y, alt = [q.x + ' + ' + q.y, (q.x + 1) + ' · ' + q.y];
        return { head: S('Welche Rechnung passt?'), body: story(q.t), cols: 1, ans: good, choices: shuffle([good].concat(alt)).map(function (c) { return { v: c, h: c }; }),
          why: S('Gleich viele, und das mehrmals: Du rechnest mal. ' + good + ' = ' + fmt(r) + (q.e || '') + '.') };
      }
      return { kind: 'inp', head: S('Lies genau. Rechne.'), body: story(q.t) + eqIn([q.x, MP, q.y, '=', '?'], r), ans: r,
        why: S(q.x + ' · ' + q.y + ' = ' + fmt(r) + (q.e || '') + '.') };
    });
  };
  TIP.empunkt = S('Zähle zuerst die Reihen. Zähle dann die Punkte in einer Reihe. 3 Reihen zu je 5 Punkten sind 3 · 5.');
  TIP.emkern = S('Mal 10: Hänge eine 0 an. Mal 5: Rechne mal 10 und nimm die Hälfte. Mal 2: das Doppelte.');
  TIP.emverd = S('Verdoppeln: Rechne das Ergebnis plus sich selbst. Halbieren: Nimm die Hälfte.');
  TIP.emnachbar = S('Eine Reihe mehr: plus die Zahl. Eine Reihe weniger: minus die Zahl.');
  TIP.emluecke = S('Sage die Reihe der Zahl auf, bis du beim Ergebnis bist.');
  TIP.emgross = S('Zerlege die große Zahl in Zehner und Einer: 14 = 10 + 4. Rechne jedes Feld. Addiere dann.');
  TIP.emquadrat = S('Die Hochzahl 2 heißt: die Zahl mal sich selbst. 5² = 5 · 5 = 25.');
  TIP.emsach = S('Gleich viele, und das mehrmals? Dann rechnest du mal.');

  // ============================================================ Zuordnungen (Jahrgang 7, lernzieldifferent, 28.12.2026)
  function zuCell(x, hd, w) { return '<' + (hd ? 'th' : 'td') + ' style="border:2px solid var(--line);padding:8px 6px;text-align:' + (hd === 'l' ? 'left' : 'center') + ';' + (hd ? 'background:var(--ac-bg);font-weight:700;' : 'font-weight:400;') + (w ? 'min-width:' + w + ';' : '') + '">' + x + '</' + (hd ? 'th' : 'td') + '>'; }
  // waagerechte Wertetabelle: k = [Größe oben, Größe unten]; Werte sind Zahlen, Text oder Eingabefelder (nin)
  function zuTab(k, a, b, sm) {
    var row = function (h, v) { return '<tr>' + zuCell(S(h), 'l') + v.map(function (x) { return zuCell(typeof x === 'number' ? fmt(x) : x, '', '2em'); }).join('') + '</tr>'; };
    return '<table class="zut" style="border-collapse:collapse;margin:0 auto;line-height:1.2;letter-spacing:0;font-size:' + (sm ? 'clamp(14px,2.6vw,20px)' : 'clamp(15px,3.4vw,24px)') + ';font-variant-numeric:tabular-nums">' + row(k[0], a) + row(k[1], b) + '</table>';
  }
  function zuCard(h) { return '<div class="card" style="padding:14px 8px;overflow-x:auto">' + h + '</div>'; }
  function zuPf(l) {   // Bogen von einer Zeile zur nächsten
    var d = l ? 'M26 6C4 12 4 44 21 50' : 'M4 6C26 12 26 44 9 50', p = l ? '27,53 14,54 20,42' : '3,53 16,54 10,42';
    return '<svg width="30" height="58" viewBox="0 0 30 58" style="flex:none"><path d="' + d + '" fill="none" stroke="' + INK + '" stroke-width="3"/><polygon points="' + p + '" fill="' + INK + '"/></svg>';
  }
  // senkrechte Tabelle mit Pfeilen links und rechts: rows = [[links, rechts], …], ops = [HTML je Schritt]
  function zuDs(k, rows, ops, opsR) {
    var H = 58, td = function (x) { return '<td style="border:2px solid var(--line);height:' + H + 'px;box-sizing:border-box;min-width:4.4em;text-align:center;padding:0 6px">' + (typeof x === 'number' ? fmt(x) : x) + '</td>'; };
    var th = function (x) { return '<th style="border:2px solid var(--line);background:var(--ac-bg);height:44px;box-sizing:border-box;padding:0 8px;font-size:.8em">' + S(x) + '</th>'; };
    var side = function (o, l) { return '<div style="padding-top:' + (44 + H / 2) + 'px">' + o.map(function (x) { return '<div style="height:' + H + 'px;display:flex;align-items:center;gap:4px;justify-content:' + (l ? 'flex-end' : 'flex-start') + '">' + (l ? x + zuPf(1) : zuPf(0) + x) + '</div>'; }).join('') + '</div>'; };
    return zuCard('<div class="zuds" style="display:flex;justify-content:center;gap:4px;letter-spacing:0;font-size:clamp(18px,3.6vw,25px);line-height:1.15;white-space:nowrap">' + side(ops, 1) +
      '<table style="border-collapse:collapse;font-variant-numeric:tabular-nums"><tr>' + th(k[0]) + th(k[1]) + '</tr>' + rows.map(function (r) { return '<tr>' + td(r[0]) + td(r[1]) + '</tr>'; }).join('') + '</table>' + side(opsR || ops, 0) + '</div>');
  }
  function zuOp(t) { return '<b>' + t + '</b>'; }
  // Graph im Karo: xl, yl = Zahlen an den Strichen, p = [[i, j], …] in Strichen; o: line, hi [i, j] (Ablesehilfe), tap, res
  function zuGr(xl, yl, xt, yt, p, o) {
    o = o || {};
    var C = 30, xk = o.xk || 2, yk = o.yk || 2, nx = xl.length * xk + 1, ny = yl.length * yk + 1, X0 = 86, Y0 = 48 + ny * C, W = X0 + nx * C + 40, H = Y0 + 80;
    var X = function (i) { return X0 + i * xk * C; }, Y = function (j) { return Y0 - j * yk * C; };
    var s = karoJ(X0, Y0 - ny * C, nx, ny, C) + ln(X0, Y0, X0 + nx * C + 14, Y0, INK, 3.5) + ln(X0, Y0, X0, Y0 - ny * C - 8, INK, 3.5);
    s += '<path d="M' + (X0 + nx * C + 26) + ' ' + Y0 + 'l-16 -8v16zM' + X0 + ' ' + (Y0 - ny * C - 20) + 'l-8 16h16z" fill="' + INK + '"/>';
    xl.forEach(function (t, i) { s += ln(X(i + 1), Y0 - 7, X(i + 1), Y0 + 7, INK, 3) + tx(X(i + 1), Y0 + 32, t, 23, INK, 600); });
    yl.forEach(function (t, j) { s += ln(X0 - 7, Y(j + 1), X0 + 7, Y(j + 1), INK, 3) + tx(X0 - 14, Y(j + 1) + 8, t, 23, INK, 600, 'end'); });
    s += tx(X0 - 14, Y0 + 8, '0', 23, INK, 600, 'end') + tx(X0 + 22, 22, yt, 22, INK, 700, 'start') + tx(W - 6, Y0 + 66, xt, 22, INK, 700, 'end');
    if (o.hi) s += ln(X(o.hi[0]), Y0, X(o.hi[0]), Y(o.hi[1]), OKC, 4, '10 7') + ln(X(o.hi[0]), Y(o.hi[1]), X0, Y(o.hi[1]), OKC, 4, '10 7');
    if (o.line !== false && p.length > 1) s += '<polyline points="' + p.map(function (q) { return X(q[0]) + ',' + Y(q[1]); }).join(' ') + '" fill="none" stroke="' + AC + '" stroke-width="5" stroke-linejoin="round"/>';
    p.forEach(function (q) { s += cr(X(q[0]), Y(q[1]), INK, 8, 4); });
    if (o.tap) for (var i = 1; i <= xl.length; i++) for (var j = 1; j <= yl.length; j++) s += '<g class="tp" data-v="' + i + '-' + j + '"><circle cx="' + X(i) + '" cy="' + Y(j) + '" r="27" fill="transparent"/><circle cx="' + X(i) + '" cy="' + Y(j) + '" r="6" fill="#8aa"/></g>';
    if (o.res) o.res.forEach(function (r) { s += cr(X(r[0]), Y(r[1]), r[2], 12, 6); });
    return '<svg class="gsv' + (o.tap ? ' tapk' : '') + '" viewBox="0 0 ' + W + ' ' + H + '" style="max-width:' + (o.mw || 520) + 'px;margin:0 auto;letter-spacing:0">' + s + '</svg>';
  }
  function zuMini(kind) {   // nur die Form eines Graphen, ohne Zahlen
    var F = { gerade: [[0, 0], [6, 6]], flach: [[0, 0], [6, 3]], steil: [[0, 0], [3, 6]], fallend: [[0, 6], [6, 0]], start: [[0, 2], [6, 6]], zack: [[0, 0], [2, 4], [4, 2], [6, 6]], waag: [[0, 3], [6, 3]], knick: [[0, 0], [3, 1], [6, 6]] }[kind], C = 26;
    var s = karoJ(30, 24, 7, 7, C) + ln(30, 206, 226, 206, INK, 4) + ln(30, 206, 30, 14, INK, 4) + '<path d="M238 206l-15 -8v16zM30 2l-8 15h16z" fill="' + INK + '"/>';
    return '<svg class="gsv" viewBox="0 0 244 222" style="max-width:280px;margin:0 auto">' + s + '<polyline points="' + F.map(function (q) { return (30 + q[0] * C) + ',' + (206 - q[1] * C); }).join(' ') + '" fill="none" stroke="' + AC + '" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/></svg>';
  }
  function zuG(h) { return '<div class="card gsw">' + h + '</div>'; }
  function zuAsk(h, body, a, unit, why) { return { kind: 'inp', head: S(h), body: body + '<div class="ninw">' + nin(a) + (unit ? '<span>' + unit + '</span>' : '') + '</div>', ans: a, why: S(why) }; }
  // Waren mit Stückpreis: [Einzahl, Mehrzahl, von, bis]
  var ZW = [['Kugel Eis', 'Kugeln Eis', 2, 2], ['Brezel', 'Brezeln', 2, 3], ['Waffel', 'Waffeln', 2, 4], ['Eintrittskarte', 'Eintrittskarten', 5, 15], ['Fahrkarte', 'Fahrkarten', 3, 9], ['Pizza', 'Pizzen', 8, 12], ['Trikot', 'Trikots', 15, 25], ['Ball', 'Bälle', 10, 20], ['Heft', 'Hefte', 2, 3]];
  var EINE = { 'Trikot': 'ein', 'Ball': 'ein', 'Heft': 'ein' };
  function zuEin(w) { return (EINE[w[0]] || 'eine') + ' ' + w[0]; }
  var ZZ = ['null', 'eins', 'zwei', 'drei', 'vier', 'fünf', 'sechs', 'sieben', 'acht', 'neun', 'zehn', 'elf', 'zwölf'];
  function zz(n) { return ZZ[n] || String(n); }
  function capz(t) { return t.charAt(0).toUpperCase() + t.slice(1); }

  GEN.zutab = function () {
    return shuffle(['t', 't', 'z', 'z', 'e', 'e', 'e', 'e', 'k', 'b']).map(function (t) {
      var i, w, v, k;
      if (t === 't' || t === 'z') {
        var hs = [8, 10, 12, 14, 16], wet = Math.random() < .5;
        v = wet ? (function () { var a = R(6, 13), b = a + R(2, 4), c = b + R(2, 4), d = c + R(1, 4); return [a, b, c, d, d - 1 === c ? d + 1 : d - 1]; })() : shuffle([20, 35, 45, 60, 80, 95, 110, 130]).slice(0, 5);
        k = wet ? ['Uhrzeit', 'Temperatur in °C'] : ['Uhrzeit', 'Personen im Schwimmbad']; i = R(0, 4);
        var tab = zuCard(zuTab(k, hs.map(function (h) { return h + ' Uhr'; }), v, true));
        if (t === 't') return zuAsk(wet ? 'Wie warm ist es um ' + hs[i] + ' Uhr?' : 'Wie viele Personen sind es um ' + hs[i] + ' Uhr?', tab, v[i], wet ? '°C' : '', 'Suche oben ' + hs[i] + ' Uhr. Darunter steht ' + v[i] + '.');
        return zuAsk(wet ? 'Um wie viel Uhr sind es ' + v[i] + ' °C?' : 'Um wie viel Uhr sind es ' + v[i] + ' Personen?', tab, hs[i], 'Uhr', 'Suche unten die ' + v[i] + '. Darüber steht ' + hs[i] + ' Uhr.');
      }
      if (t === 'e') {
        w = one(ZW); var p = R(w[2], w[3]), last = one([5, 6, 10]);
        return { kind: 'inp', head: S('Ergänze die Tabelle.'), body: zuCard(zuTab([w[1], 'Preis in €'], [1, 2, 3, 4, last], [p, 2 * p, nin(3 * p, 'sm'), nin(4 * p, 'sm'), nin(last * p, 'sm')])), ans: 3 * p,
          why: S(capz(zuEin(w)) + ' kostet ' + p + ' €. 3 · ' + p + ' € = ' + 3 * p + ' €; 4 · ' + p + ' € = ' + 4 * p + ' €; ' + last + ' · ' + p + ' € = ' + last * p + ' €.') };
      }
      if (t === 'k') {
        var q = one([['Zu jeder Haltestelle gehört eine Abfahrtszeit.', 'Haltestelle → Abfahrtszeit', 'Abfahrtszeit → Haltestelle', 'Bus → Haltestelle'], ['Zu jeder Uhrzeit gehört eine Temperatur.', 'Uhrzeit → Temperatur', 'Temperatur → Uhrzeit', 'Uhrzeit → Datum'],
          ['Zu jeder Anzahl gehört ein Preis.', 'Anzahl → Preis', 'Preis → Anzahl', 'Anzahl → Gewicht'], ['Zu jedem Spieler gehört eine Trikotnummer.', 'Spieler → Trikotnummer', 'Trikotnummer → Spieler', 'Spieler → Tor'], ['Zu jeder Stunde gehört eine Strecke.', 'Zeit → Strecke', 'Strecke → Zeit', 'Zeit → Preis']]);
        return { head: S('Wie schreibt man das kurz?'), body: story(q[0]), cols: 1, ans: 'a', choices: shuffle([{ v: 'a', h: S(q[1]) }, { v: 'b', h: S(q[2]) }, { v: 'c', h: S(q[3]) }]), why: S('Links steht, was im Satz zuerst kommt: ' + q[1] + '.') };
      }
      var m = shuffle([5, 7, 9, 11, 13, 16, 18]), n0 = m[0], ab = one([5, 10, 12]), zeit = [ab, ab + n0, ab + n0 + m[1]], hst = ['Bahnhof', 'Marktplatz', 'Schule'];
      return zuAsk('Wie viele Minuten fährt der Bus vom Bahnhof bis zum Marktplatz?', zuCard(zuTab(['Haltestelle', 'Abfahrt'], hst.map(S), zeit.map(function (z) { return '9:' + (z < 10 ? '0' : '') + z; }), true)), n0, 'min', 'Von 9:' + (ab < 10 ? '0' : '') + ab + ' Uhr bis 9:' + zeit[1] + ' Uhr sind es ' + n0 + ' Minuten.');
    });
  };

  GEN.zugraph = function () {
    return shuffle(['y', 'y', 'y', 'x', 'x', 'p', 'tap', 'tap', 'pass', 'w']).map(function (t) {
      var st = one([5, 10, 20]), yl = [1, 2, 3, 4, 5].map(function (j) { return j * st; }), xl = [1, 2, 3, 4, 5], i, pts;
      if (t === 'y' || t === 'x') {
        pts = shuffle([1, 2, 3, 4, 5]).map(function (j, k) { return [k + 1, j]; }); i = R(0, 4);
        var a = pts[i], c = one([['Tag', 'Regen in mm', 'Wie viel Regen fällt am Tag ' + a[0] + '?', 'mm', 'An welchem Tag fallen ' + a[1] * st + ' mm Regen?', 'Tag'], ['Woche', 'Gespart in €', 'Wie viel Geld wird in Woche ' + a[0] + ' gespart?', '€', 'In welcher Woche werden ' + a[1] * st + ' € gespart?', 'Woche']]);
        var it = t === 'y' ? zuAsk(c[2], '<div class="card gsw" id="zg">' + zuGr(xl, yl, c[0], c[1], pts) + '</div>', a[1] * st, c[3], 'Suche unten die ' + a[0] + '. Gehe nach oben bis zum Kreuz. Gehe nach links: ' + a[1] * st + '.')
          : zuAsk(c[4], '<div class="card gsw" id="zg">' + zuGr(xl, yl, c[0], c[1], pts) + '</div>', a[0], '', 'Suche links die ' + a[1] * st + '. Gehe nach rechts bis zum Kreuz. Gehe nach unten: ' + a[0] + '.');
        it.after = function () { document.getElementById('zg').innerHTML = zuGr(xl, yl, c[0], c[1], pts, { hi: a }); };
        return it;
      }
      if (t === 'p') {
        var ps = R(1, 3), h = 0; pts = [[0, 0]];
        for (i = 1; i <= 5; i++) { if (i !== ps + 1) h++; pts.push([i, h]); }
        var good = ps + '. und ' + (ps + 1) + '. Stunde', al = shuffle([1, 2, 3, 4].filter(function (x) { return x !== ps; })).slice(0, 2);
        return { head: S('Eine Gruppe macht eine Radtour. Wann macht sie Pause?'), body: zuG(zuGr(xl, [10, 20, 30, 40, 50].slice(0, 4), 'Zeit in Stunden', 'Strecke in km', pts)), cols: 1, ans: ps,
          choices: [ps].concat(al).sort().map(function (x) { return { v: x, h: S('zwischen Stunde ' + x + ' und Stunde ' + (x + 1)) }; }), why: S('In der Pause wird die Strecke nicht länger. Zwischen Stunde ' + ps + ' und Stunde ' + (ps + 1) + ' ist die Linie waagerecht.') };
      }
      if (t === 'tap') {
        var x = R(1, 5), y = R(1, 5), ta = { kind: 'tap', head: S('Trage den Punkt ein: Nach ' + (x === 1 ? 'einer Stunde' : zz(x) + ' Stunden') + ' sind es ' + y * st + ' km.'), ans: x + '-' + y,
          body: '<div class="card gsw" id="zg">' + zuGr(xl, yl, 'Zeit in Stunden', 'Strecke in km', [], { tap: true }) + '</div>', why: S('Gehe nach rechts bis zur ' + x + '. Gehe dann nach oben bis zur ' + y * st + '.') };
        ta.after = function (g, got) { var r = g ? [] : [got.split('-').map(Number).concat(NOC)]; document.getElementById('zg').innerHTML = zuGr(xl, yl, 'Zeit in Stunden', 'Strecke in km', [], { hi: [x, y], res: r.concat([[x, y, OKC]]) }); };
        return ta;
      }
      if (t === 'pass') {
        var s0 = R(1, 2), v = [[1, 2, 3, 4], [4, 3, 2, 1], [2, 2, 2, 2], [1, 4, 2, 3]].map(function (r) { return r.map(function (z) { return z * s0 * 2; }); }), g = R(0, 3), o = shuffle([0, 1, 2, 3].filter(function (z) { return z !== g; })).slice(0, 2);
        return { head: S('Welche Tabelle passt zum Graphen?'), body: zuG(zuGr([1, 2, 3, 4], [1, 2, 3, 4].map(function (z) { return z * s0 * 2; }), 'Tag', 'Anzahl', v[g].map(function (z, k) { return [k + 1, z / s0 / 2]; }), { mw: 400 })), cols: 1, ans: g,
          choices: shuffle([g].concat(o)).map(function (z) { return { v: z, h: zuTab(['Tag', 'Anzahl'], [1, 2, 3, 4], v[z], true) }; }), why: S('Lies jedes Kreuz ab: ' + v[g].join('; ') + '.') };
      }
      var f = one([['steigt', 'Der Graph steigt. Die Werte werden größer.', [1, 2, 3, 4, 5]], ['fällt', 'Der Graph fällt. Die Werte werden kleiner.', [5, 4, 3, 2, 1]], ['bleibt gleich', 'Der Graph ist waagerecht. Die Werte bleiben gleich.', [3, 3, 3, 3, 3]]]);
      return { head: S('Was macht der Graph?'), body: zuG(zuGr(xl, yl, 'Zeit in Stunden', one(['Wasserhöhe in cm', 'Temperatur in °C', 'Höhe in cm']), f[2].map(function (z, k) { return [k + 1, z]; }))), cols: 3, ans: f[0], choices: ['steigt', 'fällt', 'bleibt gleich'].map(function (z) { return { v: z, h: S(z) }; }), why: S(f[1]) };
    });
  };

  GEN.zuprop = function () {
    var JE = shuffle([['Je mehr Eis ich kaufe, desto … bezahle ich.', 1], ['Je mehr Helfer aufbauen, desto … Zeit brauchen sie.', 0], ['Je mehr Runden Mia läuft, desto … Meter schafft sie.', 1], ['Je mehr Leute sich eine Pizza teilen, desto … bekommt jeder.', 0], ['Je länger das Wasser läuft, desto … Wasser ist im Becken.', 1], ['Je schneller Noah fährt, desto … Zeit braucht er.', 0], ['Je mehr Karten wir kaufen, desto … Geld brauchen wir.', 1], ['Je länger die Kerze brennt, desto … Wachs ist übrig.', 0]]);
    var JA = [['Ein Ball kostet 15 €.', 'Bälle → Preis'], ['Jede Runde ist 300 m lang.', 'Runden → Strecke'], ['Jede Kiste hat zwölf Flaschen.', 'Kisten → Flaschen'], ['Eine Karte kostet 8 €.', 'Karten → Preis'], ['Für jede Waffel braucht man 30 g Mehl.', 'Waffeln → Mehl']];
    var NE = [['Kinder wachsen.', 'Alter → Körpergröße'], ['Am Tag wird es warm und wieder kalt.', 'Uhrzeit → Temperatur'], ['Viele Helfer sind schneller fertig.', 'Helfer → Zeit'], ['Das Abo kostet jeden Monat gleich viel.', 'Monat → Preis im Monat'], ['Eine Kerze brennt ab.', 'Zeit → Höhe der Kerze']];
    var it2 = function (q, c) { return { h: '<span style="display:block;font-weight:400">' + S(q[0]) + '<br><b>' + S(q[1]) + '</b></span>', c: c }; };
    return shuffle(['je', 'je', 'je', 't', 't', 't', 't', 'g', 'g', 's']).map(function (t, k) {
      if (t === 'je') { var j = JE.pop(); return { head: S('Mehr oder weniger?'), body: story(j[0]), cols: 2, ans: j[1] ? 'm' : 'w', choices: [['m', 'mehr'], ['w', 'weniger']].map(function (x) { return { v: x[0], h: '<span style="font-size:clamp(26px,5vw,40px)">' + S(x[1]) + '</span>' }; }), why: S(j[0].replace('…', j[1] ? 'mehr' : 'weniger')) }; }
      if (t === 't') {
        var ja = Math.random() < .5, a = R(2, 12), n = one([[1, 2, 3], [1, 2, 4], [2, 4, 6]]), w = one(['Karten', 'Flaschen', 'Brezeln', 'Fahrten']), v = n.map(function (x) { return x * a; });
        if (!ja) { if (Math.random() < .4) v = [v[0], v[1], v[1] + (v[1] - v[0]) + one([1, 2, 3])]; else { var f = R(1, 5); v = v.map(function (x) { return x + f; }); } }
        if (!ja && v[1] === v[0] * n[1] / n[0] && v[2] === v[0] * n[2] / n[0]) v[2]++;
        var why = 'Von ' + n[0] + ' auf ' + n[1] + ': mal 2. ' + v[0] + ' · 2 = ' + 2 * v[0] + (v[1] === 2 * v[0] ? ' stimmt. ' : '. In der Tabelle steht aber ' + v[1] + '. '), m = n[2] / n[0];
        if (v[1] === 2 * v[0]) why += 'Von ' + n[0] + ' auf ' + n[2] + ': mal ' + m + '. ' + v[0] + ' · ' + m + ' = ' + m * v[0] + (v[2] === m * v[0] ? ' stimmt auch.' : '. In der Tabelle steht aber ' + v[2] + '.');
        return jn('Ist die Zuordnung proportional?', zuCard(zuTab([w, 'Preis in €'], n, v)), ja, why);
      }
      if (t === 'g') {
        var kd = one(['gerade', 'flach', 'steil', 'fallend', 'start', 'zack', 'waag', 'knick']), y = ['gerade', 'flach', 'steil'].indexOf(kd) >= 0;
        return jn('Gehört der Graph zu einer proportionalen Zuordnung?', zuG(zuMini(kd)), y, y ? 'Der Graph ist eine gerade Linie und beginnt bei 0.' : ({ fallend: 'Der Graph beginnt nicht bei 0 und fällt.', start: 'Die Linie ist gerade, aber sie beginnt nicht bei 0.', waag: 'Die Linie beginnt nicht bei 0. Die Werte bleiben gleich.' }[kd] || 'Der Graph ist keine gerade Linie.'));
      }
      return { kind: 'sort', scls: 'txt', head: S('Proportional oder nicht? Ziehe jede Karte in das richtige Feld.'), cats: [{ v: 'j', h: S('proportional') }, { v: 'n', h: S('nicht proportional') }],
        items: shuffle(shuffle(JA.slice()).slice(0, 2).map(function (q) { return it2(q, 'j'); }).concat(shuffle(NE.slice()).slice(0, 2).map(function (q) { return it2(q, 'n'); }))), why: S('Frage dich: Wird aus dem Doppelten immer genau das Doppelte?') };
    });
  };

  // Größenpaare für Pfeile und Dreisatz: [links, rechts, Wert für eins von, bis]
  var ZP = [['Waffeln', 'Preis in €', 2, 4], ['Karten', 'Preis in €', 5, 15], ['Kisten', 'Flaschen', 12, 12], ['Runden', 'Meter', 100, 100], ['Bälle', 'Preis in €', 10, 20], ['Stunden', 'Kilometer', 12, 20], ['Brezeln', 'Preis in €', 2, 3], ['Stunden', 'Lohn in €', 11, 15], ['Minuten', 'Liter', 8, 20]];
  GEN.zupfeil = function () {
    return shuffle(['b', 'b', 'b', 'b', 'op', 'op', 'r', 'r', 'tab', 'tab']).map(function (t) {
      var w = one(ZP), p = R(w[2], w[3]), mal = Math.random() < .55, f = one(mal ? [2, 3, 4, 5, 10] : [2, 3, 4, 5]), a, b;
      if (mal) { a = R(2, 5); b = a * f; } else { b = R(1, 5); a = b * f; }
      if (t === 'tab') {
        var n = one([[1, 2, 3, 5, 10], [2, 4, 6, 10, 20], [10, 20, 30, 50, 100]]), e = n[0] === 1 ? p : R(2, 9), fac = n.map(function (x) { return x / n[0]; });
        return { kind: 'inp', head: S('Die Zuordnung ist proportional. Berechne die fehlenden Zahlen.'), body: zuCard(zuTab([n[0] === 10 ? 'Becher' : w[0], n[0] === 10 ? 'Preis in €' : w[1]], n, [e, e * 2].concat(fac.slice(2).map(function (x) { return nin(x * e, 'sm'); })))), ans: 0,
          why: S(fac.slice(2).map(function (x) { return e + ' · ' + x + ' = ' + e * x; }).join('; ') + '.') };
      }
      var op = (mal ? MP : ':') + NB + f, wy = 'Rechne links und rechts das Gleiche. ' + a + ' ' + op + ' = ' + b + ' und ' + a * p + ' ' + op + ' = ' + b * p + '.';
      if (t === 'b') return { kind: 'inp', head: S('Rechne mit den Pfeilen.'), body: zuDs(w, [[a, a * p], [nin(b, 'sm'), nin(b * p, 'sm')]], [zuOp(op)]), ans: b, why: S(wy) };
      if (t === 'r') return { kind: 'inp', head: S('Rechne links und rechts das Gleiche.'), body: zuDs(w, [[a, a * p], [b, nin(b * p, 'sm')]], [zuOp('?')]), ans: b * p, why: S(wy) };
      var al = uniq([op, (mal ? ':' : MP) + NB + f, (mal ? MP : ':') + NB + (f + 1), '+' + NB + Math.abs(b - a)]).slice(0, 3);
      return { head: S('Welche Rechnung gehört an die Pfeile?'), body: zuDs(w, [[a, a * p], [b, b * p]], [zuOp('?')]), cols: 3, ans: op, choices: shuffle(al).map(function (x) { return { v: x, h: x }; }), why: S(wy) };
    });
  };

  GEN.zudrei = function () {
    var T = [
      function (n, a, b) { var p = R(5, 15); return { t: capz(zz(a)) + ' Karten für den Kletterwald kosten ' + a * p + ' €. Wie viel kosten ' + zz(b) + ' Karten?', k: ['Karten', 'Preis in €'], p: p, e: '€', eins: 'den Preis für eine Karte' }; },
      function (n, a, b) { var p = R(12, 18); return { t: n[0] + ' fährt in ' + zz(a) + ' Stunden ' + a * p + ' km mit dem Rad. Wie weit kommt ' + n[1] + ' in ' + zz(b) + ' Stunden?', k: ['Stunden', 'Kilometer'], p: p, e: 'km', eins: 'die Strecke in einer Stunde' }; },
      function (n, a, b) { return { t: capz(zz(a)) + ' Kugeln Eis kosten ' + a * 2 + ' €. Wie viel kosten ' + zz(b) + ' Kugeln?', k: ['Kugeln', 'Preis in €'], p: 2, e: '€', eins: 'den Preis für eine Kugel' }; },
      function (n, a, b) { return { t: 'In ' + zz(a) + ' Kisten sind ' + a * 12 + ' Flaschen. Wie viele Flaschen sind in ' + zz(b) + ' Kisten?', k: ['Kisten', 'Flaschen'], p: 12, e: 'Flaschen', eins: 'die Flaschen in einer Kiste' }; },
      function (n, a, b) { var p = R(11, 15); return { t: n[0] + ' hilft ' + zz(a) + ' Stunden im Garten und bekommt ' + a * p + ' €. Wie viel bekommt ' + n[1] + ' für ' + zz(b) + ' Stunden?', k: ['Stunden', 'Lohn in €'], p: p, e: '€', eins: 'den Lohn für eine Stunde' }; }];
    return shuffle(['d', 'd', 'd', 'o', 'o', 'e', 'e', 's', 's', 'w']).map(function (t) {
      var a = R(2, 6), b; do { b = R(2, 10); } while (b === a || b % a === 0);
      var w = one(ZP), p = R(w[2], w[3]), n = one(NAMES);
      var why = function (p) { return a * p + ' : ' + a + ' = ' + p + '; ' + p + ' · ' + b + ' = ' + p * b + '.'; };
      if (t === 'e') { var z = one(ZW), q = R(z[2], z[3]); return zuAsk('Wie viel kostet ' + zuEin(z) + '?', story(capz(zz(a)) + ' ' + z[1] + ' kosten ' + a * q + ' €.'), q, '€', a * q + ' : ' + a + ' = ' + q + '.'); }
      if (t === 'd') return { kind: 'inp', head: S('Rechne mit dem Dreisatz.'), body: zuDs(w, [[a, a * p], [1, nin(p, 'sm')], [b, nin(p * b, 'sm')]], [zuOp(':' + NB + a), zuOp(MP + NB + b)]), ans: p * b, why: S(why(p)) };
      if (t === 'o') return { kind: 'inp', head: S('Ergänze die Rechnung an den Pfeilen. Rechne dann.'), body: zuDs(w, [[a, a * p], [1, nin(p, 'sm')], [b, nin(p * b, 'sm')]], ['<b>:</b>' + nin(a, 'sm'), '<b>·</b>' + nin(b, 'sm')], [zuOp(':' + NB + '?'), zuOp(MP + NB + '?')]), ans: p * b, why: S('Zuerst geteilt durch ' + a + ', dann mal ' + b + ': ' + why(p)) };
      var s = one(T)(n, a, b);
      if (t === 'w') return { head: S('Was rechnest du zuerst aus?'), body: story(s.t), cols: 1, ans: 'a', choices: shuffle([{ v: 'a', h: S(s.eins) }, { v: 'b', h: a * s.p + ' · ' + b }, { v: 'c', h: a + ' + ' + b }]), why: S('Rechne zuerst auf eins: ' + a * s.p + ' : ' + a + ' = ' + s.p + '.') };
      return { kind: 'inp', head: S('Lies genau. Rechne mit dem Dreisatz.'), body: story(s.t) + zuDs(s.k, [[a, a * s.p], [1, nin(s.p, 'sm')], [b, nin(s.p * b, 'sm')]], [zuOp(':' + NB + a), zuOp(MP + NB + b)]), ans: s.p * b, why: S(why(s.p) + ' Die Antwort ist ' + s.p * b + ' ' + s.e + '.') };
    });
  };

  function zuEu(ct) { return '<span style="display:inline-flex;align-items:center;gap:.12em">' + nin(Math.floor(ct / 100), 'sm') + '<span>,</span>' + nin((ct % 100 < 10 ? '0' : '') + ct % 100, 'sm') + '</span><span>€</span>'; }
  GEN.zupreis = function () {
    var WA = [['Duschgel', 'Duschgels', 95, 195], ['Shampoo', 'Shampoos', 145, 295], ['Seife', 'Seifen', 55, 120], ['Deo', 'Deos', 125, 245], ['Zahnpasta', 'Zahnpasten', 75, 165], ['Zahnbürste', 'Zahnbürsten', 95, 225], ['Creme', 'Cremes', 145, 345]], F = ['Seife', 'Zahnpasta', 'Zahnbürste', 'Creme'];
    function pr(w) { var x; do { x = 5 * R(w[2] / 5, w[3] / 5); } while (x % 100 < 10); return x; }
    var ein = function (w) { return (F.indexOf(w[0]) >= 0 ? 'eine ' : 'ein ') + w[0]; };
    return shuffle(['s', 's', 's', 's', 'v', 'v', 'v', 'a', 'u', 'u']).map(function (t) {
      var w = one(WA), p = pr(w), n = R(2, 6);
      if (t === 's') return { kind: 'inp', head: S('Wie viel kostet ' + ein(w) + '? Rechne mit dem Taschenrechner.'), body: story(capz(zz(n)) + ' ' + w[1] + ' kosten ' + gKomma(n * p) + '.') + '<div class="ninw">' + zuEu(p) + '</div>', ans: p, why: S('Teile den Preis durch die Anzahl: ' + gKomma(n * p) + ' : ' + n + ' = ' + gKomma(p) + '.') };
      if (t === 'v') {
        var q; do { q = p + 5 * one([-4, -3, -2, -1, 1, 2, 3, 4]); } while (q % 100 < 10);
        var m; do { m = R(2, 8); } while (m === n);
        var A = p < q;
        return { head: S('Welche Packung ist günstiger? Rechne mit dem Taschenrechner.'), body: '', cols: 2, ans: A ? 'a' : 'b', choices: [['a', 'Packung A', n, p], ['b', 'Packung B', m, q]].map(function (x) { return { v: x[0], h: '<span style="display:block;font-size:.62em;line-height:1.4">' + S(x[1]) + '<br>' + x[2] + ' ' + S(w[1]) + '<br>' + gKomma(x[2] * x[3]) + '</span>' }; }),
          why: S('Packung A: ' + gKomma(n * p) + ' : ' + n + ' = ' + gKomma(p) + '. Packung B: ' + gKomma(m * q) + ' : ' + m + ' = ' + gKomma(q) + '. Packung ' + (A ? 'A' : 'B') + ' ist günstiger.') };
      }
      if (t === 'a') {
        var e = R(1, 9), g = R(0, 9), c = g * 100 + e * 10;
        return { head: S('Auf dem Taschenrechner steht ' + g + '.' + e + '. Wie viel Geld ist das?'), body: big(g + '.' + e), cols: 3, ans: c, choices: shuffle(uniq([c, g * 100 + e, g * 1000 + e * 100])).map(function (x) { return { v: x, h: gKomma(x) }; }), why: S('Bei Geld schreibst du zwei Stellen nach dem Komma: ' + g + '.' + e + ' sind ' + gKomma(c) + '.') };
      }
      var h = R(2, 8) * 100, d = one([-3, -2, 2, 3, 4]), k = R(2, Math.min(9, Math.floor(1000 / h))), r = h * k;
      return { head: S('Rechne einen Überschlag. Welches Ergebnis passt?'), body: big((h + d) + ' · ' + k), cols: 3, ans: (h + d) * k, choices: shuffle(nums(uniq([(h + d) * k, (h + d) * k * 10, Math.round((h + d) * k / 10)]))), why: S('Überschlag: ' + h + ' · ' + k + ' = ' + fmt(r) + '. ' + fmt((h + d) * k) + ' liegt nah dran.') };
    });
  };
  TIP.zutab = S('Lies zuerst links: Was steht oben, was steht unten? Beide Zahlen in einer Spalte gehören zusammen.');
  TIP.zugraph = S('Suche die Zahl unten. Gehe nach oben bis zum Kreuz. Gehe dann nach links.');
  TIP.zuprop = S('Proportional heißt: Aus dem Doppelten wird das Doppelte, aus dem Dreifachen das Dreifache.');
  TIP.zupfeil = S('Rechne links und rechts immer mit der gleichen Zahl.');
  TIP.zudrei = S('Rechne zuerst auf eins. Rechne dann auf die gesuchte Zahl. Nebenrechnungen auf einem Blatt sind erlaubt.');
  TIP.zupreis = S('Teile den Preis durch die Anzahl. Für das Komma drückst du auf vielen Taschenrechnern den Punkt.');

  // ============================================================ Vierecke (Jahrgang 8, lernzieldifferent, 28.12.2026)
  // Figur aus Punkten (y nach oben, gegen den Uhrzeigersinn): o.s = Text je Seite, o.w = Winkel je Ecke ('70°', 'α', 'R' = rechter Winkel),
  // o.h = [x, Text] Höhe gestrichelt, o.dk = [[Seite, Farbe], …], o.mw = größte Breite, o.f = Bogen bei spitzen Winkeln größer
  function viSvg(p, o) {
    o = o || {};
    var xs = p.map(function (q) { return q[0]; }), ys = p.map(function (q) { return q[1]; }), x0 = Math.min.apply(0, xs), x1 = Math.max.apply(0, xs), y0 = Math.min.apply(0, ys), y1 = Math.max.apply(0, ys);
    var k = Math.min((o.bw || 330) / (x1 - x0), (o.bh || 210) / (y1 - y0)), ml = o.s ? 104 : 16, mt = o.s ? 44 : 16, W = (x1 - x0) * k + 2 * ml, H = (y1 - y0) * k + 2 * mt, n = p.length;
    var X = function (q) { return [ml + (q[0] - x0) * k, H - mt - (q[1] - y0) * k]; }, P = p.map(X), s = pg(P, INK, 4, ACL);
    (o.dk || []).forEach(function (d) { var a = P[d[0]], b = P[(d[0] + 1) % n]; s += ln(a[0], a[1], b[0], b[1], d[1], 10); });
    (o.s || []).forEach(function (t, i) {
      if (!t) return;
      var a = p[i], b = p[(i + 1) % n], L = Math.hypot(b[0] - a[0], b[1] - a[1]), nx = (b[1] - a[1]) / L, ny = -(b[0] - a[0]) / L, m = X([(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]);
      var an = nx > .5 ? 'start' : nx < -.5 ? 'end' : 'middle';
      s += tx(m[0] + nx * 14, m[1] - ny * (an === 'middle' ? (ny < 0 ? 34 : 14) : 10) + (an === 'middle' ? 0 : 9), t, 26, INK, 700, an);
    });
    (o.w || []).forEach(function (t, i) {
      if (!t) return;
      var c = P[i], a = P[(i + 1) % n], b = P[(i + n - 1) % n], w1 = Math.atan2(c[1] - a[1], a[0] - c[0]), w2 = Math.atan2(c[1] - b[1], b[0] - c[0]);
      if (w2 < w1) w2 += 2 * Math.PI;
      var sp = o.f && t !== 'R' && w2 - w1 < 1.1, r = t === 'R' ? 26 : sp ? (w2 - w1 < .6 ? 104 : w2 - w1 < .85 ? 84 : 72) : (w2 - w1 < 1.1 ? 62 : 52), q = function (w, z) { return [c[0] + z * Math.cos(w), c[1] - z * Math.sin(w)]; }, u = q(w1, r), v = q(w2, r), m = q((w1 + w2) / 2, r * (t === 'R' ? .55 : sp ? .7 : .62));
      s += '<path d="M' + f1(u[0]) + ' ' + f1(u[1]) + 'A' + r + ' ' + r + ' 0 0 0 ' + f1(v[0]) + ' ' + f1(v[1]) + '" fill="none" stroke="' + INK + '" stroke-width="3"/>' + (t === 'R' ? dt(m[0], m[1], 3.5) : tx(m[0], m[1] + 8, t, 22, t === '?' ? AC : INK, t === '?' ? 800 : 600));
    });
    if (o.h) {
      var f = X([o.h[0], y0]), g = X([o.h[0], y1]);
      s += ln(f[0], f[1], g[0], g[1], '#d9480f', 4, '10 7') + '<path d="M' + f1(f[0] + 22) + ' ' + f1(f[1]) + 'A22 22 0 0 0 ' + f1(f[0]) + ' ' + f1(f[1] - 22) + '" fill="none" stroke="' + INK + '" stroke-width="3"/>' + dt(f[0] + 9, f[1] - 9, 3) +
        tx(f[0] + 8, f[1] + (g[1] - f[1]) * (n === 3 ? .34 : .62) + 9, o.h[1], 26, '#b83a08', 700, 'start');
    }
    return '<svg class="gsv" viewBox="0 0 ' + f1(W) + ' ' + f1(H) + '" style="max-width:' + Math.round(o.mw || W) + 'px;margin:0 auto;letter-spacing:0">' + s + '</svg>';
  }
  function viPara(g, d, h) { return [[0, 0], [g, 0], [g + d, h], [d, h]]; }
  function viTrap(a, c, d, h) { return [[0, 0], [a, 0], [d + c, h], [d, h]]; }
  function viDreh(p, w) { w *= Math.PI / 180; return p.map(function (q) { return [q[0] * Math.cos(w) - q[1] * Math.sin(w), q[0] * Math.sin(w) + q[1] * Math.cos(w)]; }); }
  // Viereck mit genauen Winkeln α, β, δ (AB = 5)
  function viWinkel(w, ad) {
    var r = Math.PI / 180, D = [ad * Math.cos(w[0] * r), ad * Math.sin(w[0] * r)], w1 = (180 - w[1]) * r, w2 = (w[0] + 180 + w[3]) * r, a = Math.cos(w1), b = -Math.cos(w2), c = Math.sin(w1), d = -Math.sin(w2), rx = D[0] - 5, t = (rx * d - b * D[1]) / (a * d - b * c);
    return [[0, 0], [5, 0], [5 + t * a, t * c], D];
  }
  var VIN = { q: 'Quadrat', r: 'Rechteck', a: 'Raute', p: 'Parallelogramm', t: 'Trapez', d: 'Drachen' };
  var VIE = { q: 'Vier rechte Winkel und vier gleich lange Seiten.', r: 'Vier rechte Winkel, die Seiten gegenüber sind gleich lang.', a: 'Vier gleich lange Seiten.', p: 'Die Seiten gegenüber sind parallel und gleich lang.', t: 'Zwei Seiten sind parallel.', d: 'Je zwei Nachbarseiten sind gleich lang.' };
  function viForm(k) {
    if (k === 'q') return [[0, 0], [3, 0], [3, 3], [0, 3]];
    if (k === 'r') { var a = one([4, 5, 6]); return [[0, 0], [a, 0], [a, 2.4], [0, 2.4]]; }
    if (k === 'a') { var e = one([2.6, 3.2]); return [[2.5, 0], [5, e / 2], [2.5, e], [0, e / 2]]; }
    if (k === 'p') return viPara(one([4, 5]), one([1.2, 1.8]), 2.4);
    if (k === 't') return one([viTrap(5.4, 2.8, 1.3, 2.6), viTrap(5, 3, 0, 2.6), viTrap(5.6, 2.6, .8, 2.4)]);
    return [[1.5, 0], [3, 2.8], [1.5, 4], [0, 2.8]];
  }
  function viMc(head, body, ans, wr, unit, why) { return { head: S(head), body: body, cols: 3, ans: String(ans), choices: uOpts(uThree(ans, wr), unit), why: S(why) }; }
  // [a, b, h] mit b² = h² + d²
  var VIP = [[8, 5, 4, 3], [10, 5, 3, 4], [9, 5, 4, 3], [12, 10, 8, 6], [15, 10, 6, 8], [14, 13, 12, 5], [20, 13, 12, 5], [7, 5, 4, 3], [16, 10, 8, 6], [11, 5, 4, 3]];
  var VID = [[6, 4, 5, 5, 3], [12, 8, 10, 10, 6], [14, 12, 13, 15, 5], [16, 6, 10, 10, 8], [8, 3, 5, 5, 4], [18, 12, 15, 15, 9], [21, 8, 10, 17, 6]];
  var VIR = [[8, 6, 10], [4, 3, 5], [12, 5, 13], [12, 9, 15], [15, 8, 17], [16, 12, 20]];
  var VIT = [[12, 6, 4, 3, 5, 5], [10, 4, 4, 3, 5, 5], [20, 10, 12, 5, 13, 13], [22, 10, 8, 6, 10, 10], [14, 8, 4, 3, 5, 5], [9, 6, 4, 0, 4, 5], [14, 8, 8, 0, 8, 10], [16, 6, 12, 5, 13, 13], [24, 12, 8, 6, 10, 10], [11, 5, 8, 0, 8, 10]];
  var CMQ = 'cm²';

  GEN.vinamen = function () {
    var ks = shuffle(['q', 'r', 'a', 'p', 't', 'd']), set = [];
    ks.slice(0, 4).forEach(function (k) {
      var f = viForm(k), nb = { q: ['r', 'a'], r: ['q', 'p'], a: ['q', 'd'], p: ['r', 't'], t: ['p', 'd'], d: ['a', 't'] }[k];
      if (Math.random() < .4) f = viDreh(f, one([-20, 15, 30, 90]));
      set.push({ head: S('Wie heißt das Viereck?'), body: zuG(viSvg(f, { bw: 260, bh: 190 })), cols: 1, ans: k, choices: shuffle([k].concat(nb)).map(function (z) { return { v: z, h: S(VIN[z]) }; }), why: S(VIN[k] + ': ' + VIE[k]) });
    });
    var RQ = [['Ich habe vier gleich lange Seiten, aber keine rechten Winkel.', 'a', ['q', 'p']], ['Ich habe vier rechte Winkel und vier gleich lange Seiten.', 'q', ['r', 'a']], ['Ich habe vier rechte Winkel. Nicht alle Seiten sind gleich lang.', 'r', ['q', 't']],
      ['Nur zwei von meinen Seiten sind parallel.', 't', ['p', 'd']], ['Keine von meinen Seiten sind parallel. Je zwei Nachbarseiten sind gleich lang.', 'd', ['a', 't']]];
    shuffle(RQ).slice(0, 2).forEach(function (q) { set.push({ head: S('Welches Viereck ist es?'), body: story(q[0]), cols: 1, ans: q[1], choices: shuffle([q[1]].concat(q[2])).map(function (z) { return { v: z, h: S(VIN[z]) }; }), why: S(VIN[q[1]] + ': ' + VIE[q[1]]) }); });
    var RF = [['Jedes Quadrat ist auch ein Rechteck.', 'r', 'Ein Quadrat hat auch vier rechte Winkel.'], ['Jedes Rechteck ist ein Quadrat.', 'f', 'Beim Rechteck müssen nicht alle Seiten gleich lang sein.'], ['Eine Raute hat vier gleich lange Seiten.', 'r', 'Das ist bei jeder Raute so.'],
      ['Beim Parallelogramm sind die Seiten gegenüber parallel.', 'r', 'Daher kommt der Name.'], ['Ein Drachen hat immer vier rechte Winkel.', 'f', 'Beim Drachen sind je zwei Nachbarseiten gleich lang.'], ['Jedes Viereck hat vier Ecken.', 'r', 'Es hat auch vier Seiten.']];
    shuffle(RF).slice(0, 2).forEach(function (q) { set.push(rfItem(q[0], q[1], q[2])); });
    var jp = Math.random() < .5, kk = jp ? one(['r', 'p', 't']) : 'd', F = viForm(kk);
    set.push(jn('Sind die beiden orangen Seiten parallel?', zuG(viSvg(F, { bw: 260, bh: 190, dk: [[0, '#e07b1f'], [2, '#e07b1f']] })), jp, jp ? 'Die Seiten haben überall den gleichen Abstand.' : 'Die Seiten haben nicht überall den gleichen Abstand. Verlängert treffen sie sich.'));
    set.push({ kind: 'match', mcls: 'eq wd', head: S('Verbinde, was zusammengehört.'), left: ['q', 'a', 't'].map(function (z) { return { h: S(VIN[z]), k: z }; }), right: shuffle([{ h: S('vier rechte Winkel, alle Seiten gleich lang'), k: 'q' }, { h: S('alle Seiten gleich lang, keine rechten Winkel nötig'), k: 'a' }, { h: S('zwei parallele Seiten'), k: 't' }]),
      why: S('Quadrat: rechte Winkel und gleiche Seiten. Raute: gleiche Seiten. Trapez: zwei parallele Seiten.') });
    return shuffle(set);
  };

  GEN.viwinkel = function () {
    var WW = [[80, 70, 120, 90], [90, 90, 65, 115], [60, 110, 80, 110], [100, 75, 85, 100], [70, 85, 95, 110], [110, 70, 85, 95], [75, 80, 95, 110], [95, 85, 70, 110], [85, 95, 75, 105], [65, 100, 95, 100], [90, 75, 105, 90]], G = ['α', 'β', 'γ', 'δ'];
    return shuffle(['f', 'f', 'f', 'f', 's', 's', 'p', 'p', 'k', 'k']).map(function (t) {
      if (t === 'f') {
        var w = one(WW), i = R(0, 3), r = w.filter(function (_, j) { return j !== i; }), s = r[0] + r[1] + r[2];
        return zuAsk('Wie groß ist der fehlende Winkel?', zuG(viSvg(viWinkel(w, 3.4), { bw: 330, bh: 250, w: w.map(function (x, j) { return j === i ? '?' : x === 90 ? 'R' : x + '°'; }) })), w[i], '°', (r.indexOf(90) >= 0 ? 'Der Viertelkreis mit Punkt bedeutet 90°. ' : '') + r.join('° + ') + '° = ' + s + '°. 360° − ' + s + '° = ' + w[i] + '°.');
      }
      if (t === 's') { var a = one(WW), q = a[0] + a[1] + a[2]; return zuAsk('Drei Winkel in einem Viereck sind gegeben. Wie groß ist der vierte?', big(a.slice(0, 3).map(function (x) { return x + '°'; }).join('; ')), a[3], '°', 'Addiere: ' + q + '°. Rechne dann bis 360°: 360° − ' + q + '° = ' + a[3] + '°.'); }
      if (t === 'p') {
        var al = one([50, 55, 60, 65, 70, 75, 80]), g = Math.random() < .5, x = 3 / Math.tan(al * Math.PI / 180), an = g ? al : 180 - al;
        return zuAsk('Das ist ein Parallelogramm. Wie groß ist der Winkel mit dem Fragezeichen?', zuG(viSvg(viPara(5, x, 3), { bw: 340, bh: 200, w: g ? [al + '°', '', '?', ''] : [al + '°', '?', '', ''] })), an, '°', g ? 'Winkel gegenüber sind im Parallelogramm gleich groß: ' + al + '°.' : 'Zwei Nachbarwinkel sind zusammen 180° groß: 180° − ' + al + '° = ' + an + '°.');
      }
      var v = one(WW).slice(), ja = Math.random() < .5; if (!ja) v[R(0, 3)] += one([-20, -10, 10, 20]); v = shuffle(v); var su = v[0] + v[1] + v[2] + v[3];
      return jn('Können das die vier Winkel von einem Viereck sein?', big(v.map(function (z) { return z + '°'; }).join('; ')), ja, 'Zusammen sind es ' + su + '°. ' + (ja ? 'Das passt.' : 'Es müssen genau 360° sein.'));
    });
  };

  GEN.virechteck = function () {
    var UF = [['Lea baut einen Zaun um den Garten.', 'u'], ['Herr Koch streicht eine Wand.', 'a'], ['Mila klebt eine Leiste rund um das Bild.', 'u'], ['Im Zimmer liegt ein neuer Teppich.', 'a'], ['Emre läuft eine Runde um den Schulhof.', 'u'], ['Auf den Sportplatz kommt neuer Rasen.', 'a']];
    return shuffle(['u', 'u', 'a', 'a', 'q', 'q', 'f', 'uf', 'uf', 'w']).map(function (t) {
      var b = R(3, 9), a = b + R(1, 8), F = [[0, 0], [a, 0], [a, b], [0, b]], L = { s: [a + NB + 'cm', b + NB + 'cm'], w: ['R', 'R', 'R', 'R'], bw: 300, bh: 170 };
      if (t === 'u') return zuAsk('Berechne den Umfang.', zuG(viSvg(F, L)), 2 * (a + b), 'cm', '2 · ' + a + ' + 2 · ' + b + ' = ' + 2 * a + ' + ' + 2 * b + ' = ' + 2 * (a + b) + '. Der Umfang ist ' + 2 * (a + b) + ' cm.');
      if (t === 'a') return zuAsk('Berechne den Flächeninhalt.', zuG(viSvg(F, L)), a * b, CMQ, a + ' · ' + b + ' = ' + a * b + '. Der Flächeninhalt ist ' + a * b + ' cm².');
      if (t === 'q') { var c = R(3, 12), um = Math.random() < .5; return zuAsk(um ? 'Berechne den Umfang vom Quadrat.' : 'Berechne den Flächeninhalt vom Quadrat.', zuG(viSvg([[0, 0], [c, 0], [c, c], [0, c]], { s: [c + NB + 'cm', c + NB + 'cm'], w: ['R', 'R', 'R', 'R'], bw: 170, bh: 170 })), um ? 4 * c : c * c, um ? 'cm' : CMQ, um ? '4 · ' + c + ' = ' + 4 * c + '.' : c + ' · ' + c + ' = ' + c * c + '.'); }
      if (t === 'f') return zuAsk('Der Flächeninhalt ist ' + a * b + ' cm². Wie lang ist die fehlende Seite?', zuG(viSvg(F, { s: [a + NB + 'cm', '?'], w: ['R', 'R', 'R', 'R'], bw: 300, bh: 170 })), b, 'cm', a * b + ' : ' + a + ' = ' + b + '.');
      if (t === 'uf') { var q = one(UF); return { head: S('Umfang oder Flächeninhalt?'), body: story(q[0]), cols: 2, ans: q[1], choices: [{ v: 'u', h: S('Umfang') }, { v: 'a', h: S('Flächeninhalt') }], why: S(q[1] === 'u' ? 'Es geht einmal außen herum: Umfang.' : 'Es geht um die ganze Fläche: Flächeninhalt.') }; }
      return { head: S('Welche Rechnung passt zum Flächeninhalt?'), body: zuG(viSvg(F, L)), cols: 1, ans: 'a', choices: shuffle([{ v: 'a', h: a + ' · ' + b }, { v: 'b', h: '2 · ' + a + ' + 2 · ' + b }, { v: 'c', h: a + ' + ' + b }]), why: S('Flächeninhalt: Länge mal Breite, also ' + a + ' · ' + b + '.') };
    });
  };

  GEN.viparallelogramm = function () {
    return shuffle(['a', 'a', 'a', 'w', 'w', 'u', 'u', 't', 't', 's']).map(function (t) {
      var q = one(VIP), g = q[0], b = q[1], h = q[2], F = viPara(g, q[3], h), L = { s: [g + NB + 'cm', b + NB + 'cm'], h: [q[3], h + NB + 'cm'], bw: 330, bh: 190 };
      if (t === 'a') return zuAsk('Berechne den Flächeninhalt.', zuG(viSvg(F, L)), g * h, CMQ, 'Grundseite mal Höhe: ' + g + ' · ' + h + ' = ' + g * h + '. Die schräge Seite brauchst du nicht.');
      if (t === 'w') return { head: S('Welche Rechnung passt zum Flächeninhalt?'), body: zuG(viSvg(F, L)), cols: 3, ans: 'a', choices: shuffle([{ v: 'a', h: g + ' · ' + h }, { v: 'b', h: g + ' · ' + b }, { v: 'c', h: g + ' + ' + b }]), why: S('Grundseite mal Höhe: ' + g + ' · ' + h + '. Die Höhe ist gestrichelt.') };
      if (t === 'u') return zuAsk('Berechne den Umfang.', zuG(viSvg(F, L)), 2 * (g + b), 'cm', '2 · ' + g + ' + 2 · ' + b + ' = ' + 2 * (g + b) + '. Die Höhe gehört nicht zum Umfang.');
      if (t === 't') { var x = R(4, 15), y = R(3, 9); return zuAsk('Ein Parallelogramm hat die Grundseite ' + x + ' cm und die Höhe ' + y + ' cm. Wie groß ist der Flächeninhalt?', '', x * y, CMQ, x + ' · ' + y + ' = ' + x * y + '.'); }
      var n = R(4, 12); return zuAsk('Ein schräger Parkplatz hat die Grundseite 3 m und die Höhe 5 m. Wie groß sind ' + zz(n) + ' Parkplätze zusammen?', zuG(viSvg(viPara(3, 2, 5), { s: ['3' + NB + 'm', ''], h: [2, '5' + NB + 'm'], bw: 200, bh: 190 })), 15 * n, 'm²', 'Ein Platz: 3 · 5 = 15. Alle Plätze: ' + n + ' · 15 = ' + 15 * n + '.');
    });
  };

  GEN.vidreieck = function () {
    return shuffle(['a', 'a', 'a', 'r', 'r', 'u', 'u', 'h', 'h', 'w']).map(function (t) {
      var q = one(VID), g = q[0], h = q[1], L = { s: [g + NB + 'cm', q[3] + NB + 'cm', q[2] + NB + 'cm'], h: [q[4], h + NB + 'cm'], bw: 300, bh: 230 }, F = [[0, 0], [g, 0], [q[4], h]];
      if (t === 'a') return zuAsk('Berechne den Flächeninhalt.', zuG(viSvg(F, L)), g * h / 2, CMQ, g + ' · ' + h + ' = ' + g * h + '. ' + g * h + ' : 2 = ' + g * h / 2 + '.');
      if (t === 'r') { var r = one(VIR); return zuAsk('Berechne den Flächeninhalt.', zuG(viSvg([[0, 0], [r[0], 0], [0, r[1]]], { s: [r[0] + NB + 'cm', r[2] + NB + 'cm', r[1] + NB + 'cm'], w: ['R'], bw: 280, bh: 210 })), r[0] * r[1] / 2, CMQ, 'Die beiden Seiten am rechten Winkel sind g und h: ' + r[0] + ' · ' + r[1] + ' : 2 = ' + r[0] * r[1] / 2 + '.'); }
      if (t === 'u') return zuAsk('Berechne den Umfang.', zuG(viSvg(F, L)), g + q[2] + q[3], 'cm', 'Addiere die drei Seiten: ' + g + ' + ' + q[3] + ' + ' + q[2] + ' = ' + (g + q[2] + q[3]) + '. Die Höhe gehört nicht dazu.');
      if (t === 'h') { var p = 2 * R(6, 50); return zuAsk('Ein Parallelogramm ist ' + p + ' cm² groß. Es wird in zwei gleiche Dreiecke geteilt. Wie groß ist ein Dreieck?', '', p / 2, CMQ, p + ' : 2 = ' + p / 2 + '.'); }
      return { head: S('Welche Rechnung passt zum Flächeninhalt?'), body: zuG(viSvg(F, L)), cols: 1, ans: 'a', choices: shuffle([{ v: 'a', h: g + ' · ' + h + ' : 2' }, { v: 'b', h: g + ' · ' + h }, { v: 'c', h: g + ' + ' + q[2] + ' + ' + q[3] }]), why: S('Grundseite mal Höhe, geteilt durch 2.') };
    });
  };

  GEN.vitrapez = function () {
    var fig = function (q) { var a = q[0], c = q[1], h = q[2], o = q[3] ? { s: [a + NB + 'cm', q[5] + NB + 'cm', c + NB + 'cm', q[4] + NB + 'cm'], h: [q[3] + c * .3, h + NB + 'cm'] } : { s: [a + NB + 'cm', q[5] + NB + 'cm', c + NB + 'cm', h + NB + 'cm'], w: ['R', '', '', 'R'] }; o.bw = 320; o.bh = 190; return zuG(viSvg(viTrap(a, c, q[3], h), o)); };
    return shuffle(['a', 'a', 'a', 'd', 'd', 'h', 'u', 'u', 'f', 'f']).map(function (t) {
      var q = one(VIT), a = q[0], c = q[1], h = q[2], m = (a + c) / 2, wy = a + ' + ' + c + ' = ' + (a + c) + '; ' + (a + c) + ' : 2 = ' + gzv(m) + '; ' + gzv(m) + ' · ' + h + ' = ' + m * h + '.';
      if (t === 'a') return zuAsk('Berechne den Flächeninhalt.', fig(q), m * h, CMQ, wy);
      if (t === 'd') { do { a = R(8, 20); c = R(3, a - 2); } while ((a + c) % 2); h = R(3, 9); m = (a + c) / 2; return { kind: 'inp', head: S('Trapez: a = ' + a + ' cm, c = ' + c + ' cm, h = ' + h + ' cm. Rechne in drei Schritten.'), body: '<div class="card" style="padding:16px 10px;font-size:clamp(20px,4vw,30px);line-height:2.1;letter-spacing:0;text-align:center">' + a + ' + ' + c + ' = ' + nin(a + c, 'sm') + '<br>' + nin(a + c, 'sm') + ' : 2 = ' + nin(m, 'sm') + '<br>' + nin(m, 'sm') + ' · ' + h + ' = ' + nin(m * h, 'sm') + ' ' + CMQ + '</div>', ans: m * h, why: S(a + ' + ' + c + ' = ' + (a + c) + '; ' + (a + c) + ' : 2 = ' + m + '; ' + m + ' · ' + h + ' = ' + m * h + '.') }; }
      if (t === 'h') return viMc('Wie lang ist die Höhe?', fig(q), h, [q[5], c, a], 'cm', q[3] ? 'Die Höhe ist gestrichelt und steht senkrecht auf der Grundseite: ' + h + ' cm.' : 'Am rechten Winkel ist die senkrechte Seite die Höhe: ' + h + ' cm.');
      if (t === 'u') return zuAsk('Berechne den Umfang.', fig(q), a + c + q[4] + q[5], 'cm', 'Addiere alle vier Seiten: ' + a + ' + ' + q[5] + ' + ' + c + ' + ' + q[4] + ' = ' + (a + c + q[4] + q[5]) + '.');
      var k = one([['r', 'a · b', 'Das ist ein Rechteck.'], ['p', 'g · h', 'Das ist ein Parallelogramm.'], ['x', 'g · h : 2', 'Das ist ein Dreieck.'], ['t', '(a + c) : 2 · h', 'Das ist ein Trapez.']]), F = k[0] === 'x' ? one([[[0, 0], [5, 0], [1.6, 3]], [[0, 0], [4.6, 0], [0, 3]]]) : viForm(k[0]);
      return { head: S('Welche Formel passt zum Flächeninhalt?'), body: zuG(viSvg(F, { bw: 230, bh: 160 })), cols: 2, ans: k[1], choices: ['a · b', 'g · h', 'g · h : 2', '(a + c) : 2 · h'].map(function (z) { return { v: z, h: z }; }), why: S(k[2] + ' Die Formel ist A = ' + k[1] + '.') };
    });
  };
  function gzv(x) { return String(x).replace('.', ','); }
  TIP.vinamen = S('Prüfe zuerst die Winkel: vier rechte Winkel? Prüfe dann die Seiten: gleich lang oder parallel?');
  TIP.viwinkel = S('Alle vier Winkel zusammen sind 360° groß. Addiere die Winkel, die du kennst.');
  TIP.virechteck = S('Umfang: einmal außen herum. Flächeninhalt: Länge mal Breite.');
  TIP.viparallelogramm = S('Flächeninhalt: Grundseite mal Höhe. Die Höhe ist gestrichelt.');
  TIP.vidreieck = S('Flächeninhalt: Grundseite mal Höhe, geteilt durch 2.');
  TIP.vitrapez = S('Addiere die parallelen Seiten. Teile durch 2. Multipliziere mit der Höhe.');

  // ============================================================ Ganze Zahlen (Jahrgang 7, lernzieldifferent, 28.12.2026)
  function gm(x) { return (x < 0 ? '−' : '') + Math.abs(x); }
  function gkl(x) { return x < 0 ? '(' + gm(x) + ')' : String(x); }
  function gzAsk(h, body, a, unit, why) { var it = zuAsk(h, body, a, unit, why); it.neg = true; return it; }
  function gzo(d) { return (d < 0 ? '− ' : '+ ') + Math.abs(d); }
  // Zahlengerade: o.z = beschriftete Zahlen, o.st = Abstand der Striche, o.pt = [[Wert, Text, Farbe]], o.pf = [[Wert, Text]], o.sp = [von, nach, Text]
  function gzl(a, b, o) {
    o = o || {};
    var W = 500, r = 24, X = function (v) { return r + (v - a) / (b - a) * (W - 2 * r - 16); }, y = o.pf || o.sp ? 92 : 40, s = ln(6, y, W - 14, y, INK, 3.5) + '<path d="M' + (W - 2) + ' ' + y + 'l-16 -8v16z" fill="' + INK + '"/>', v;
    for (v = a; v <= b; v += o.st || 1) s += ln(X(v), y - (v === 0 ? 13 : 9), X(v), y + (v === 0 ? 13 : 9), INK, v === 0 ? 5 : 2.5);
    (o.z || (function () { var q = []; for (v = a; v <= b; v++) q.push(v); return q; })()).forEach(function (z) { s += tx(X(z) - (z < 0 ? 5 : 0), y + 38, gm(z), 22, INK, z === 0 ? 800 : 600); });
    if (o.sp) { var p = X(o.sp[0]), q = X(o.sp[1]), d = q > p ? 1 : -1, h = Math.min(64, 26 + Math.abs(q - p) * .16); s += '<path d="M' + f1(p) + ' ' + (y - 14) + 'Q' + f1((p + q) / 2) + ' ' + f1(y - 14 - h) + ' ' + f1(q - d * 5) + ' ' + (y - 21) + '" fill="none" stroke="' + AC + '" stroke-width="5"/><path d="M' + f1(q) + ' ' + (y - 11) + 'l' + (-d * 17) + ' -5 l' + d * 9 + ' -13z" fill="' + AC + '"/>' + tx((p + q) / 2, y - 24 - h / 2, o.sp[2], 24, AC, 800); }
    (o.pf || []).forEach(function (k) { s += ln(X(k[0]), y - 46, X(k[0]), y - 24, INK, 4) + '<path d="M' + f1(X(k[0]) - 9) + ' ' + (y - 28) + 'h18l-9 15z" fill="' + INK + '"/>' + tx(X(k[0]), y - 54, k[1], 27, AC, 800); });
    (o.pt || []).forEach(function (k) { s += dt(X(k[0]), y, 9, k[2] || AC); });
    return zuG('<svg class="gsv" viewBox="0 0 ' + W + ' ' + (y + 48) + '" style="max-width:600px;margin:0 auto;letter-spacing:0">' + s + '</svg>');
  }
  function gzTh(t) {   // Thermometer von −10 bis 10
    var Y = function (v) { return 24 + (10 - v) * 14; }, s = '<rect x="78" y="8" width="26" height="320" rx="13" fill="#fff" stroke="' + INK + '" stroke-width="3"/><rect x="85" y="' + Y(t) + '" width="12" height="' + (322 - Y(t)) + '" fill="#d93a2b"/><circle cx="91" cy="340" r="23" fill="#d93a2b" stroke="' + INK + '" stroke-width="3"/>', v;
    for (v = -10; v <= 10; v++) { s += ln(108, Y(v), v % 5 ? 120 : 132, Y(v), INK, v % 5 ? 2 : 3.5); if (v % 5 === 0) s += tx(68, Y(v) + 8, gm(v), 24, INK, v ? 600 : 800, 'end'); }
    return zuG('<svg class="gsv" viewBox="0 0 170 368" style="max-width:170px;margin:0 auto;letter-spacing:0">' + s + '</svg>');
  }
  function gzHaus(n) {   // Stockwerke 4 bis −3, n = markiertes Stockwerk
    var s = '', i, h = 38;
    for (i = 4; i >= -3; i--) { var y = 6 + (4 - i) * h; s += '<rect x="60" y="' + y + '" width="170" height="' + h + '" fill="' + (i < 0 ? '#d3dff2' : '#fff') + '" stroke="' + INK + '" stroke-width="3"/>' + tx(48, y + 27, gm(i), 24, INK, 700, 'end'); if (i === n) s += dt(145, y + 19, 12, AC); }
    s += ln(6, 6 + 5 * h, 290, 6 + 5 * h, '#5f7f3a', 7);
    return zuG('<svg class="gsv" viewBox="0 0 296 318" style="max-width:270px;margin:0 auto;letter-spacing:0">' + s + '</svg>');
  }
  function gzK(p, o) {   // Koordinatensystem von −5 bis 5: p = [[x, y, Name]]
    o = o || {};
    var e = 36, r = 30, W = 10 * e + 2 * r, X = function (x) { return r + (x + 5) * e; }, Y = function (y) { return r + (5 - y) * e; }, s = '', i, w = 'paint-order:stroke;stroke:#fff;stroke-width:6;stroke-linejoin:round';
    var t = function (x, y, v, a, g) { return tx(x, y, v, g || 19, INK, g ? 800 : 600, a).replace('<text ', '<text style="' + w + '" '); };
    for (i = -5; i <= 5; i++) s += ln(X(i), Y(5), X(i), Y(-5), '#c4c4c4', 1.6) + ln(X(-5), Y(i), X(5), Y(i), '#c4c4c4', 1.6);
    s += ln(8, Y(0), W - 14, Y(0), INK, 3.5) + ln(X(0), W - 8, X(0), 14, INK, 3.5) + '<path d="M' + (W - 2) + ' ' + Y(0) + 'l-15 -8v16zM' + X(0) + ' 2l-8 15h16z" fill="' + INK + '"/>';
    for (i = -5; i <= 5; i++) if (i) s += t(X(i) - (i < 0 ? 5 : 0), Y(0) + 24, gm(i)) + t(X(0) - 9, Y(i) + 7, gm(i), 'end');
    s += t(W - 12, Y(0) - 14, 'x', 'middle', 22) + t(X(0) + 20, 18, 'y', 'middle', 22);
    p.forEach(function (q) { s += cr(X(q[0]), Y(q[1]), AC, 9, 5) + (q[2] ? t(X(q[0]) + 13, Y(q[1]) - 12, q[2], 'start', 26) : ''); });
    return zuG('<svg class="gsv" viewBox="0 0 ' + W + ' ' + W + '" style="max-width:' + (o.mw || 420) + 'px;margin:0 auto;letter-spacing:0">' + s + '</svg>');
  }
  function gzVn(a, d, u, c) { return big(gm(a) + NB + u + ' <span style="color:var(--ac)">→ ' + (c === undefined ? gzo(d) : '?') + ' →</span> ' + (c === undefined ? '?' : gm(c)) + NB + u); }
  function gzP(a) { return '(' + gm(a[0]) + NB + '|' + NB + gm(a[1]) + ')'; }
  function gzNz(a, b) { var x = R(a, b); return x || one([a, b]); }
  function gzSchritt(a, d) { return 'Starte bei ' + gm(a) + '. Gehe ' + Math.abs(d) + ' nach ' + (d < 0 ? 'links' : 'rechts') + '. Du kommst zu ' + gm(a + d) + '.'; }

  GEN.gzthermo = function () {
    return shuffle(['a', 'a', 'a', 'a', 'a', 'w', 'w', 'w', 'm', 'm']).map(function (t) {
      var x = R(-10, 10), y = R(-10, 10); if (x === y) y = x > 0 ? x - 3 : x + 3;
      if (t === 'a') { if (x > 0 && Math.random() < .6) x = -x; return gzAsk('Wie viel Grad zeigt das Thermometer?', gzTh(x), x, '°C', x < 0 ? 'Zähle von der Null nach unten: ' + gm(x) + ' °C.' : 'Zähle von der Null nach oben: ' + x + ' °C.'); }
      if (t === 'w') { var k = Math.random() < .5; return drMc(k ? 'Welche Temperatur ist kälter?' : 'Welche Temperatur ist wärmer?', '', gm(k ? Math.min(x, y) : Math.max(x, y)) + ' °C', [gm(x) + ' °C', gm(y) + ' °C'], 2, 'Auf dem Thermometer steht ' + gm(Math.max(x, y)) + ' °C weiter oben. Oben ist es wärmer.'); }
      var z = R(1, 10); return drMc('Es sind ' + z + ' Grad unter null. Wie schreibt man das?', '', '−' + z + ' °C', [z + ' °C', '−' + z + ' °C'], 2, 'Unter null: Du brauchst ein Minus.');
    });
  };

  GEN.gzalltag = function () {
    var A = [[function (n) { return 'Lea hat ' + n + ' € Schulden.'; }, -1, '€', 5, 40, 'Schulden schreibt man mit Minus.'], [function (n) { return 'Auf dem Konto sind ' + n + ' € Guthaben.'; }, 1, '€', 10, 90, 'Guthaben ist eine positive Zahl.'], [function (n) { return 'In der Nacht sind es ' + n + ' Grad unter null.'; }, -1, '°C', 2, 15, 'Unter null: Minus.'],
      [function (n) { return 'Am Mittag sind es ' + n + ' Grad über null.'; }, 1, '°C', 5, 30, 'Über null: Die Zahl ist positiv.'], [function (n) { return 'Ein Taucher ist ' + n + ' m unter dem Wasser.'; }, -1, 'm', 3, 25, 'Unter dem Wasser: Minus.'], [function (n) { return 'Der Fahrstuhl hält im Untergeschoss Nummer ' + n + '.'; }, -1, '', 1, 4, 'Unter dem Erdgeschoss: Minus.']];
    return shuffle(['z', 'z', 'z', 'z', 'h', 'h', 'h', 'k', 'k', 'k']).map(function (t) {
      if (t === 'h') { var a = R(-3, 4), b = R(-3, 4); if (a === b) b = a > 0 ? a - 2 : a + 2; return gzAsk('Der Punkt zeigt, wo du bist. Du fährst ' + Math.abs(b - a) + (Math.abs(b - a) === 1 ? ' Stockwerk' : ' Stockwerke') + ' nach ' + (b > a ? 'oben' : 'unten') + '. Wo kommst du an?', gzHaus(a), b, '', 'Von ' + gm(a) + ' kommst du zu ' + gm(b) + '.'); }
      var q = one(A), n = R(q[3], q[4]);
      if (t === 'z') return gzAsk('Schreibe als Zahl.', '<div class="card story">' + S(q[0](n)) + '</div>', q[1] * n, q[2], q[5]);
      return drMc(q[0](n) + ' Welche Zahl passt?', '', gm(q[1] * n), [String(n), '−' + n], 2, q[5]);
    });
  };

  GEN.gzgerade = function () {
    return shuffle(['a', 'a', 'a', 'z', 'z', 'g', 'g', 'g', 's', 's']).map(function (t) {
      if (t === 'a') { var x = gzNz(-9, 9); if (x > 0 && Math.random() < .5) x = -x; return gzAsk('Welche Zahl ist markiert?', gzl(-10, 10, { z: [-10, -5, 0, 5, 10], pf: [[x, '?']] }), x, '', 'Zähle von der Null aus nach ' + (x < 0 ? 'links' : 'rechts') + ': ' + gm(x) + '.'); }
      if (t === 'z') { var k = one([2, 5, 10]), v = k * gzNz(-4, 4); return gzAsk('Welche Zahl ist markiert? Ein Strich ist ' + k + '.', gzl(-5 * k, 5 * k, { st: k, z: [-5 * k, 0, 5 * k], pf: [[v, '?']] }), v, '', 'Ein Strich ist ' + k + '. Das sind ' + Math.abs(v / k) + (Math.abs(v / k) === 1 ? ' Schritt' : ' Schritte') + ' nach ' + (v < 0 ? 'links' : 'rechts') + ': ' + gm(v) + '.'); }
      if (t === 'g') { var g = gzNz(-20, 20); return gzAsk('Wie heißt die Gegenzahl von ' + gm(g) + '?', '', -g, '', gm(g) + ' und ' + gm(-g) + ' sind gleich weit von der Null entfernt.'); }
      var a = R(-6, 6), d = gzNz(-6, 6); return gzAsk('Starte bei ' + gm(a) + '. Gehe ' + Math.abs(d) + (Math.abs(d) === 1 ? ' Schritt' : ' Schritte') + ' nach ' + (d < 0 ? 'links' : 'rechts') + '.', gzl(-12, 12, { z: [-12, -6, 0, 6, 12], pt: [[a]] }), a + d, '', 'Von ' + gm(a) + ' kommst du zu ' + gm(a + d) + '.');
    });
  };

  GEN.gzvergl = function () {
    var W = [{ v: 'k', h: '&lt;' }, { v: 'g', h: '&gt;' }];
    return shuffle(['v', 'v', 'v', 'v', 'o', 'o', 'o', 'd', 'd', 'r']).map(function (t) {
      var a = R(-15, 10), b = R(-15, 10); if (a === b) b = a - 4;
      if (t === 'v') return { head: S('Welches Zeichen passt?'), body: big(gm(a) + ' <b style="color:var(--ac)">?</b> ' + gm(b)), choices: W, cols: 2, ans: a < b ? 'k' : 'g', why: S(gm(Math.min(a, b)) + ' steht weiter links. Also ist ' + gm(Math.min(a, b)) + ' kleiner.') };
      if (t === 'o') { var n = one([3, 4]), z = []; while (z.length < n) { var x = R(-12, 9); if (z.indexOf(x) < 0) z.push(x); } if (z.every(function (q) { return q >= 0; })) z[0] = -z[0] - 1; var l = {}; z.forEach(function (q) { l[q] = gm(q); }); return { kind: 'order', head: S('Ordne. Beginne mit der kleinsten Zahl.'), nums: z, lab: l, ans: z.slice().sort(function (p, q) { return p - q; }), why: S('Die kleinste Zahl steht ganz links auf der Zahlengeraden.') }; }
      if (t === 'd') { var u = R(-12, 5), m = u + R(1, 2), o = shuffle([u - 2, u + 5]); return drMc('Welche Zahl liegt zwischen ' + gm(u) + ' und ' + gm(u + 3) + '?', gzl(u - 4, u + 7, { pt: [[u], [u + 3]] }), gm(m), shuffle([m].concat(o)).map(gm), 3, gm(u) + ' < ' + gm(m) + ' < ' + gm(u + 3) + '.'); }
      var w = Math.random() < .5, c = Math.min(a, b), e = Math.max(a, b); return { head: S('Richtig oder falsch?'), body: big(w ? gm(c) + ' &lt; ' + gm(e) : gm(e) + ' &lt; ' + gm(c)), cols: 2, ans: w ? 'r' : 'f', choices: [{ v: 'r', h: S('richtig') }, { v: 'f', h: S('falsch') }], why: S(gm(c) + ' ist kleiner als ' + gm(e) + '.') };
    });
  };

  GEN.gzkoord = function () {
    return shuffle(['a', 'a', 'a', 'a', 'w', 'w', 'w', 'r', 'r', 'g']).map(function (t) {
      var x = R(-5, 5), y = R(-5, 5); if (x === y) y = y > 0 ? y - 2 : y + 2; var p = [x, y];
      if (t === 'a') return { kind: 'inp', neg: true, head: S('Welche Koordinaten hat der Punkt P?'), body: gzK([[x, y, 'P']]) + '<div class="ninw"><span>(</span>' + nin(x, 'sm') + '<span>|</span>' + nin(y, 'sm') + '<span>)</span></div>', ans: x + '/' + y, why: S('Zuerst links oder rechts: ' + gm(x) + '. Dann oben oder unten: ' + gm(y) + '.') };
      if (t === 'w') return { head: S('Welcher Punkt ist eingetragen?'), body: gzK([[x, y, '']]), cols: 1, ans: gzP(p), choices: shuffle(uniq([gzP(p), gzP([y, x]), gzP([x === 0 ? 1 : -x, y])])).map(function (z) { return { v: z, h: z }; }), why: S('Erste Zahl: ' + gm(x) + ' auf der x-Achse. Zweite Zahl: ' + gm(y) + ' auf der y-Achse.') };
      if (t === 'r') { var i = R(0, 1), v = gzNz(-5, 5), q = i ? [R(1, 5), v] : [v, R(1, 5)], D = i ? ['nach oben', 'nach unten'] : ['nach rechts', 'nach links']; return drMc('Du suchst den Punkt ' + gzP(q) + '. Wohin gehst du bei der ' + (i ? 'zweiten' : 'ersten') + ' Zahl?', '', v > 0 ? D[0] : D[1], D, 1, i ? 'Die zweite Zahl gehört zur y-Achse. Minus heißt nach unten.' : 'Die erste Zahl gehört zur x-Achse. Minus heißt nach links.'); }
      var dx = x > 0 ? -R(1, 4) : R(1, 4); return { kind: 'inp', neg: true, head: S('Starte bei P. Gehe ' + Math.abs(dx) + ' nach ' + (dx < 0 ? 'links' : 'rechts') + '. Wo bist du?'), body: gzK([[x, y, 'P']]) + '<div class="ninw"><span>(</span>' + nin(x + dx, 'sm') + '<span>|</span>' + nin(y, 'sm') + '<span>)</span></div>', ans: x + dx + '/' + y, why: S('Nur die erste Zahl ändert sich: ' + gm(x + dx) + '.') };
    });
  };

  GEN.gzaend = function () {
    return shuffle(['t', 't', 't', 't', 'k', 'k', 'k', 'o', 'o', 'w']).map(function (t) {
      var a = R(-9, 8), d = gzNz(-9, 9); if (Math.abs(a + d) > 12) d = -d;
      if (t === 't') return gzAsk('Wie ist die neue Temperatur?', gzVn(a, d, '°C') + gzl(-12, 12, { z: [-12, -6, 0, 6, 12], pt: [[a]] }), a + d, '°C', gzSchritt(a, d));
      if (t === 'k') { var b = 5 * R(-8, 8), c = 5 * gzNz(-8, 8); return gzAsk('Wie ist der neue Kontostand?', gzVn(b, c, '€'), b + c, '€', gm(b) + ' ' + gzo(c) + ' = ' + gm(b + c) + '.'); }
      if (t === 'o') return drMc('Wie hat sich die Temperatur geändert?', gzVn(a, d, '°C', a + d), gzo(d), shuffle([d, -d, d > 0 ? d + 2 : d - 2]).map(gzo), 3, 'Von ' + gm(a) + ' bis ' + gm(a + d) + ' sind es ' + Math.abs(d) + (Math.abs(d) === 1 ? ' Schritt' : ' Schritte') + ' nach ' + (d < 0 ? 'links' : 'rechts') + '.');
      var q = one([['Die Temperatur sinkt.', '−'], ['Ben hebt Geld ab.', '−'], ['Mila zahlt Geld ein.', '+'], ['Der Fahrstuhl fährt nach oben.', '+'], ['Die Temperatur steigt.', '+'], ['Lea gibt Geld aus.', '−']]); return drMc(q[0] + ' Plus oder Minus?', '', q[1], ['+', '−'], 2, q[1] === '+' ? 'Es wird mehr: Plus.' : 'Es wird weniger: Minus.');
    });
  };

  GEN.gzrech = function () {
    return shuffle(['o', 'o', 'o', 'u', 'u', 'u', 'm', 'm', 'm', 'p']).map(function (t) {
      var a, d;
      if (t === 'o') { a = R(0, 10); d = -R(a + 1, a + 8); } else if (t === 'u') { a = -R(1, 12); d = R(1, 14); } else if (t === 'm') { a = -R(1, 12); d = -R(1, 12); } else { a = R(-6, 6); d = gzNz(-6, 6); }
      if (t === 'p') return gzAsk('Welche Zahl trifft der Pfeil?', gzl(-12, 12, { z: [-12, -6, 0, 6, 12], sp: [a, a + d, gzo(d)] }), a + d, '', gm(a) + ' ' + gzo(d) + ' = ' + gm(a + d) + '.');
      return gzAsk('Rechne.', big(gm(a) + ' ' + gzo(d) + ' = ?') + (Math.abs(a) <= 12 && Math.abs(a + d) <= 12 ? gzl(-12, 12, { z: [-12, -6, 0, 6, 12], pt: [[a]] }) : ''), a + d, '', t === 'm' ? 'Es geht noch weiter nach links: ' + gm(a) + ' ' + gzo(d) + ' = ' + gm(a + d) + '.' : gzSchritt(a, d));
    });
  };

  GEN.gzklam = function () {
    return shuffle(['z', 'z', 'z', 'z', 'r', 'r', 'r', 'r', 'r', 'z']).map(function (t) {
      var a = R(-8, 10), b = R(1, 9), pl = Math.random() < .5, q = gm(a) + (pl ? ' + ' : ' − ') + '(−' + b + ')', o = gm(a) + (pl ? ' − ' : ' + ') + b, f = gm(a) + (pl ? ' + ' : ' − ') + b, e = pl ? a - b : a + b, w = pl ? 'Aus + und − wird −: ' : 'Aus − und − wird +: ';
      if (t === 'z') return drMc('Wie schreibt man die Aufgabe ohne Klammer?', big(q), o, shuffle([o, f]), 1, w + o + '.');
      return gzAsk('Schreibe im Kopf ohne Klammer. Rechne dann.', big(q + ' = ?'), e, '', w + o + ' = ' + gm(e) + '.');
    });
  };

  GEN.gzmal = function () {
    return shuffle(['m', 'm', 'm', 'm', 'd', 'd', 'd', 's', 's', 'v']).map(function (t) {
      var n = R(2, 10), b = R(2, 9), l = Math.random() < .5;
      if (t === 'm') return gzAsk('Rechne.', big((l ? n + ' · (−' + b + ')' : '−' + b + ' · ' + n) + ' = ?'), -n * b, '', n + ' · ' + b + ' = ' + n * b + '. Eine Zahl ist negativ: −' + n * b + '.');
      if (t === 'd') return gzAsk('Rechne.', big('−' + n * b + ' : ' + n + ' = ?'), -b, '', n * b + ' : ' + n + ' = ' + b + '. Die erste Zahl ist negativ: −' + b + '.');
      if (t === 's') { var k = R(2, 5); return gzAsk('Ben hat 0 €. Er leiht sich ' + k + '-mal ' + b + ' €. Schreibe seine Schulden mit einem Minus.', big(k + ' · (−' + b + ') = ?'), -k * b, '€', k + ' · ' + b + ' = ' + k * b + '. Es sind Schulden: −' + k * b + ' €.'); }
      var z = one([3, 4]), c = R(2, 6), L_ = []; for (var i = 0; i < z; i++) L_.push(c); return drMc('Welche Malaufgabe passt?', big('−' + L_.join(' − ')), z + ' · (−' + c + ')', shuffle([z + ' · (−' + c + ')', z + ' · ' + c, (z + 1) + ' · (−' + c + ')']), 1, '−' + c + ' kommt ' + z + '-mal vor.');
    });
  };

  GEN.gzgem = function () {
    return shuffle(['r', 'r', 'r', 'r', 'r', 'z', 'z', 'z', 'j', 'j']).map(function (t) {
      var n = R(2, 9), b = R(2, 9), ng = Math.random() < .65, a = ng ? -n * b : n * b, ml = Math.random() < .5, q = ml ? n + ' · ' + gkl(ng ? -b : b) : gm(a) + ' : ' + n, e = ml ? a : ng ? -b : b;
      if (t === 'r') return gzAsk('Rechne. Achte auf das Minus.', big(q + ' = ?'), e, '', q + ' = ' + gm(e) + '. ' + (ng ? 'Eine Zahl ist negativ: Das Ergebnis ist negativ.' : 'Keine Zahl ist negativ: Das Ergebnis ist positiv.'));
      if (t === 'z') return drMc('Ist das Ergebnis positiv oder negativ?', big(q), ng ? 'negativ' : 'positiv', ['positiv', 'negativ'], 1, q + ' = ' + gm(e) + '.');
      var ja = Math.random() < .5; return jn('Stimmt die Rechnung?', big(q + ' = ' + gm(ja ? e : -e)), ja, q + ' = ' + gm(e) + '.');
    });
  };
  TIP.gzthermo = S('Unter der Null steht ein Minus vor der Zahl. Jeder Strich ist ein Grad.');
  TIP.gzalltag = S('Schulden, unter null und unter dem Erdgeschoss: Tippe zuerst auf das Minus.');
  TIP.gzgerade = S('Links von der Null stehen die negativen Zahlen. Rechts stehen die positiven Zahlen.');
  TIP.gzvergl = S('Die Zahl, die auf der Zahlengeraden weiter rechts steht, ist größer.');
  TIP.gzkoord = S('Erste Zahl: rechts oder links. Zweite Zahl: oben oder unten.');
  TIP.gzaend = S('Plus: Gehe nach rechts. Minus: Gehe nach links.');
  TIP.gzrech = S('Starte bei der ersten Zahl. Plus: Gehe nach rechts. Minus: Gehe nach links.');
  TIP.gzklam = S('Aus + und − wird −. Aus − und − wird +.');
  TIP.gzmal = S('Rechne zuerst ohne Minus. Schreibe dann das Minus vor das Ergebnis.');
  TIP.gzgem = S('Eine negative Zahl in der Aufgabe: Das Ergebnis ist negativ.');

  // ============================================================ Dreiecke (Jahrgang 7, lernzieldifferent, 28.12.2026)
  // Winkel an Geraden: m = [[Gerade 0 oben | 1 unten, Lage 0–3 gegen den Uhrzeigersinn, Text, Farbe], …]; par = zwei parallele Geraden; fz = ['F'|'Z', Lage]
  var DRB = '#9dbdf5', DRO = '#f6bf86', DRC = '#e8590c';
  function drGer(w, m, par, fz, o) {
    o = o || {};
    var W = 400, ab = par ? 120 : 0, H = par ? 300 : 230, r0 = Math.PI / 180, y = par ? [90, 210] : [115], dx = ab / Math.tan(w * r0), P = par ? [[W / 2 + dx / 2, y[0]], [W / 2 - dx / 2, y[1]]] : [[W / 2, 115]], s = '', r = 68;
    var q = function (c, a, z) { return [c[0] + z * Math.cos(a * r0), c[1] - z * Math.sin(a * r0)]; };
    m.forEach(function (k) {
      var c = P[k[0]], a = [0, w, 180, 180 + w][k[1]], b = [w, 180, 180 + w, 360][k[1]], u = q(c, a, r), v = q(c, b, r), t = q(c, (a + b) / 2, b - a < 65 ? 47 : b - a < 85 ? 43 : 37);
      s += '<path d="M' + f1(c[0]) + ' ' + f1(c[1]) + 'L' + f1(u[0]) + ' ' + f1(u[1]) + 'A' + r + ' ' + r + ' 0 0 0 ' + f1(v[0]) + ' ' + f1(v[1]) + 'Z" fill="' + (k[3] || '#fff') + '" stroke="' + INK + '" stroke-width="2.5"/>';
      if (k[2]) s += tx(t[0], t[1] + 8, k[2], 23, k[2] === '?' ? AC : INK, 700);
    });
    var ob = q(P[0], w, (y[0] - 6) / Math.sin(w * r0)), un = q(P[P.length - 1], w + 180, (H - 6 - y[y.length - 1]) / Math.sin(w * r0));
    if (fz) {
      var L = 105, z = [];
      if (fz[0] === 'F') { var sd = fz[1] === 0 || fz[1] === 3 ? 0 : 180; z = [[P[0], q(P[0], sd, L)], [P[1], q(P[1], sd, L)], fz[1] < 2 ? [P[1], ob] : [P[0], un]]; }
      else { var g = fz[1] === 2 ? 180 : 0; z = [[q(P[0], g, L), P[0]], [P[0], P[1]], [P[1], q(P[1], 180 - g, L)]]; }
      z.forEach(function (e) { s += ln(e[0][0], e[0][1], e[1][0], e[1][1], DRC, 11); });
    }
    y.forEach(function (v) { s += ln(10, v, W - 10, v, INK, 4); });
    s += ln(ob[0], ob[1], un[0], un[1], INK, 4);
    return zuG('<svg class="gsv" viewBox="0 0 ' + W + ' ' + H + '" style="max-width:' + (o.mw || 400) + 'px;margin:0 auto;letter-spacing:0">' + s + '</svg>');
  }
  function drGr(w, p) { return p % 2 ? 180 - w : w; }
  function drSss(c, a, b) { var x = (c * c + b * b - a * a) / (2 * c); return [[0, 0], [c, 0], [x, Math.sqrt(b * b - x * x)]]; }
  function drWsw(c, al, be) { var r = Math.PI / 180, b = c * Math.sin(be * r) / Math.sin((al + be) * r); return [[0, 0], [c, 0], [b * Math.cos(al * r), b * Math.sin(al * r)]]; }
  function drMc(head, body, ans, opts, cols, why) { return { head: S(head), body: body, cols: cols, ans: ans, choices: opts.map(function (z) { return { v: z, h: S(z) }; }), why: S(why) }; }
  // Dreieck im Karo (Punkte in Kästchen, y nach unten); li = [[x, y, x, y, Farbe], …]
  function drKaro(b, h, pts, li, mw) {
    var e = 30, s = '', i;
    for (i = 0; i <= b; i++) s += ln(i * e + 4, 4, i * e + 4, h * e + 4, '#c9c9c9', 1.6);
    for (i = 0; i <= h; i++) s += ln(4, i * e + 4, b * e + 4, i * e + 4, '#c9c9c9', 1.6);
    pts.forEach(function (p) { s += pg(p.map(function (q) { return [q[0] * e + 4, q[1] * e + 4]; }), INK, 4, ACL); });
    (li || []).forEach(function (q) { s += ln(q[0] * e + 4, q[1] * e + 4, q[2] * e + 4, q[3] * e + 4, q[4], 5); });
    return zuG('<svg class="gsv" viewBox="0 0 ' + (b * e + 8) + ' ' + (h * e + 8) + '" style="max-width:' + (mw || b * e + 8) + 'px;margin:0 auto">' + s + '</svg>');
  }
  var DRW = [[70, 45, 65], [90, 35, 55], [50, 95, 35], [40, 80, 60], [60, 60, 60], [110, 30, 40], [75, 55, 50], [30, 90, 60], [65, 70, 45], [100, 45, 35], [80, 25, 75], [55, 90, 35]];
  var DRA = ['spitzwinklig', 'rechtwinklig', 'stumpfwinklig'], DRS = ['gleichseitig', 'gleichschenklig', 'allgemein'];
  function drArt(w) { var m = Math.max.apply(0, w); return DRA[m < 90 ? 0 : m === 90 ? 1 : 2]; }

  GEN.drgeraden = function () {
    return shuffle(['p', 'p', 'p', 'n', 'n', 's', 's', 'r', 'r', 't']).map(function (t) {
      var w = one([40, 50, 55, 60, 65, 70, 75, 110, 115, 120, 125, 130]), a = R(0, 3);
      if (t === 'p') { var sch = Math.random() < .5, b = sch ? (a + 2) % 4 : (a + 1) % 4; return drMc('Wie heißen die beiden gefärbten Winkel?', drGer(w, [[0, a, '', DRB], [0, b, '', sch ? DRB : DRO]]), sch ? 'Scheitelwinkel' : 'Nebenwinkel', ['Scheitelwinkel', 'Nebenwinkel'], 1, sch ? 'Sie liegen sich gegenüber: Scheitelwinkel.' : 'Sie liegen nebeneinander: Nebenwinkel.'); }
      if (t === 'n' || t === 's') { var c = t === 's' ? (a + 2) % 4 : (a + 1) % 4, g = drGr(w, a), x = drGr(w, c); return zuAsk('Wie groß ist der Winkel mit dem Fragezeichen?', drGer(w, [[0, a, g + '°', DRO], [0, c, '?', '#fff']]), x, '°', t === 's' ? 'Scheitelwinkel sind gleich groß: ' + x + '°.' : 'Nebenwinkel sind zusammen 180° groß: 180° − ' + g + '° = ' + x + '°.'); }
      if (t === 'r') { var v = 5 * R(4, 32); return zuAsk('Ein Winkel ist ' + v + '° groß. Wie groß ist sein Nebenwinkel?', big('180° − ' + v + '° = ?'), 180 - v, '°', '180° − ' + v + '° = ' + (180 - v) + '°.'); }
      var q = one([['Scheitelwinkel sind gleich groß.', 'r', 'Das ist immer so.'], ['Nebenwinkel sind zusammen 90° groß.', 'f', 'Sie sind zusammen 180° groß.'], ['Scheitelwinkel liegen sich gegenüber.', 'r', 'Nebenwinkel liegen nebeneinander.']]);
      return rfItem(q[0], q[1], q[2]);
    });
  };

  GEN.drstufen = function () {
    var paar = function () { return one([[0, 0], [1, 1], [2, 2], [3, 3], [2, 0], [3, 1], [2, 0], [3, 1]]); };
    return shuffle(['p', 'p', 'p', 'p', 'w', 'w', 'w', 'b', 'b', 't']).map(function (t) {
      var w = one([50, 55, 60, 65, 70, 75, 105, 110, 115, 120, 125]), k = paar(), st = k[0] === k[1], nm = st ? 'Stufenwinkel' : 'Wechselwinkel', fz = [st ? 'F' : 'Z', k[0]];
      if (t === 'p') return drMc('Die waagerechten Geraden sind parallel. Wie heißen die gefärbten Winkel?', drGer(w, [[0, k[0], '', DRB], [1, k[1], '', DRB]], true, Math.random() < .4 ? fz : null), nm, ['Stufenwinkel', 'Wechselwinkel'], 1, st ? 'Du siehst ein F: Stufenwinkel.' : 'Du siehst ein Z: Wechselwinkel.');
      var g = drGr(w, k[0]);
      if (t === 'w') return zuAsk('Die waagerechten Geraden sind parallel. Wie groß ist der Winkel mit dem Fragezeichen?', drGer(w, [[0, k[0], g + '°', DRO], [1, k[1], '?', '#fff']], true), g, '°', nm + ' an parallelen Geraden sind gleich groß: ' + g + '°.');
      if (t === 'b') return drMc('Welchen Buchstaben siehst du in der orangen Linie?', drGer(w, [[0, k[0], '', DRB], [1, k[1], '', DRB]], true, fz), fz[0], ['F', 'Z'], 2, (st ? 'Ein F gehört zu Stufenwinkeln.' : 'Ein Z gehört zu Wechselwinkeln.') + ' Der Buchstabe kann auch gedreht sein.');
      var q = one([['Stufenwinkel an parallelen Geraden sind gleich groß.', 'r', 'Such das F.'], ['Wechselwinkel an parallelen Geraden sind zusammen 180° groß.', 'f', 'Sie sind gleich groß.'], ['Bei Wechselwinkeln sieht man ein Z.', 'r', 'Bei Stufenwinkeln sieht man ein F.']]);
      return rfItem(q[0], q[1], q[2]);
    });
  };

  GEN.drarten = function () {
    var SE = [[5, 5, 5], [4, 6, 6], [6, 4, 4], [6, 4, 5], [7, 4, 5], [5, 3, 4], [3, 5, 5], [6, 6, 6]];
    return shuffle(['w', 'w', 'w', 'z', 'z', 'z', 's', 's', 's', 't']).map(function (t) {
      if (t === 'w') { var w = one(DRW), p = drWsw(5, w[0], w[1]); if (w.indexOf(90) < 0 && Math.random() < .5) p = viDreh(p, one([-20, 20, 40])); return drMc('Welche Dreiecksart ist es?', zuG(viSvg(p, { f: 1, bw: 280, bh: 210, w: w.map(function (x) { return x === 90 ? 'R' : x + '°'; }) })), drArt(w), DRA, 1, 'Der größte Winkel ist ' + Math.max.apply(0, w) + '° groß: ' + drArt(w) + '.'); }
      if (t === 'z') { var v = shuffle(one(DRW)); return drMc('Ein Dreieck hat diese Winkel. Welche Dreiecksart ist es?', big(v.map(function (x) { return x + '°'; }).join('; ')), drArt(v), DRA, 1, 'Schaue auf den größten Winkel: ' + Math.max.apply(0, v) + '°.'); }
      if (t === 's') { var e = one(SE), n = uniq(e).length; return drMc('Vergleiche die Seiten. Wie heißt das Dreieck?', zuG(viSvg(drSss(e[0], e[1], e[2]), { bw: 230, bh: 190, s: e.map(function (x) { return x + NB + 'cm'; }) })), DRS[n - 1], DRS, 1, n === 1 ? 'Alle drei Seiten sind gleich lang.' : n === 2 ? 'Zwei Seiten sind gleich lang.' : 'Alle drei Seiten sind verschieden lang.'); }
      var q = one([['Ein Dreieck kann zwei rechte Winkel haben.', 'f', 'Dann wären es schon 180°, der dritte Winkel hätte keinen Platz.'], ['Im gleichseitigen Dreieck ist jeder Winkel 60° groß.', 'r', '3 · 60° = 180°.'], ['Ein gleichschenkliges Dreieck hat zwei gleich lange Seiten.', 'r', 'Auch zwei Winkel sind gleich groß.']]);
      return rfItem(q[0], q[1], q[2]);
    });
  };

  GEN.drwinkel = function () {
    return shuffle(['f', 'f', 'f', 'f', 's', 's', 'g', 'g', 'k', 'k']).map(function (t) {
      var w = one(DRW), i = R(0, 2), r = w.filter(function (_, j) { return j !== i; }), s = r[0] + r[1];
      if (t === 'f') return zuAsk('Wie groß ist der fehlende Winkel?', zuG(viSvg(drWsw(5, w[0], w[1]), { f: 1, bw: 310, bh: 230, w: w.map(function (x, j) { return j === i ? '?' : x === 90 ? 'R' : x + '°'; }) })), w[i], '°', (r.indexOf(90) >= 0 ? 'Der Viertelkreis mit Punkt bedeutet 90°. ' : '') + r.join('° + ') + '° = ' + s + '°. 180° − ' + s + '° = ' + w[i] + '°.');
      if (t === 's') return zuAsk('Zwei Winkel in einem Dreieck sind gegeben. Wie groß ist der dritte?', big(r.map(function (x) { return x + '°'; }).join('; ')), w[i], '°', 'Addiere: ' + s + '°. Rechne dann bis 180°: 180° − ' + s + '° = ' + w[i] + '°.');
      if (t === 'g') { var a = one([40, 45, 50, 55, 65, 70, 75]), o = Math.random() < .6; return zuAsk('Die blauen Seiten sind gleich lang. Wie groß ist der Winkel mit dem Fragezeichen?', zuG(viSvg(drWsw(5, a, a), { f: 1, bw: 240, bh: 230, dk: [[1, '#2f6fd6'], [2, '#2f6fd6']], w: o ? [a + '°', a + '°', '?'] : [a + '°', '?', ''] })), o ? 180 - 2 * a : a, '°', o ? a + '° + ' + a + '° = ' + 2 * a + '°. 180° − ' + 2 * a + '° = ' + (180 - 2 * a) + '°.' : 'Die beiden unteren Winkel sind gleich groß: ' + a + '°.'); }
      var v = w.slice(), ja = Math.random() < .5; if (!ja) v[R(0, 2)] += one([-10, 10, 20]); var su = v[0] + v[1] + v[2];
      return jn('Können das die drei Winkel von einem Dreieck sein?', big(shuffle(v).map(function (z) { return z + '°'; }).join('; ')), ja, 'Zusammen sind es ' + su + '°. ' + (ja ? 'Das passt.' : 'Es müssen genau 180° sein.'));
    });
  };

  GEN.drkonstruieren = function () {
    var GG = ['drei Seiten', 'zwei Seiten und ein Winkel', 'eine Seite und zwei Winkel'], c1 = function (x) { return x + NB + 'cm'; };
    var SC = [['Du hast die Strecke AB gezeichnet. Drei Seiten sind gegeben. Was machst du jetzt?', 'einen Bogen um A mit dem Radius b zeichnen', ['einen Kreis um C zeichnen', 'den Winkel bei C messen'], 'Um A zeichnest du mit b, um B zeichnest du mit a.'], ['Die beiden Bögen schneiden sich. Wie heißt dieser Punkt?', 'C', ['A', 'M'], 'Der Schnittpunkt ist die dritte Ecke C.'],
      ['Die Seite c und die Winkel α und β sind gegeben. Wo zeichnest du den Winkel β ein?', 'bei B', ['bei A', 'bei C'], 'α liegt bei A, β liegt bei B, γ liegt bei C.'], ['Die Seite b und der Winkel α sind gegeben. Wo misst du die Seite b ab?', 'auf dem Schenkel bei A', ['auf der Strecke AB', 'bei B'], 'Die Seite b beginnt bei A und geht bis C.']];
    var sc = shuffle(SC);
    return shuffle(['r', 'r', 'g', 'g', 'j', 'j', 'j', 's', 's', 'n']).map(function (t) {
      if (t === 'r') { var b = R(3, 7), a = R(3, 8); if (a === b) a++; var c = R(Math.abs(a - b) + 2, a + b - 1), x = Math.random() < .5; return zuAsk('Ein Dreieck hat die Seiten a = ' + a + ' cm, b = ' + b + ' cm und c = ' + c + ' cm. Welchen Radius hat der Bogen um ' + (x ? 'A' : 'B') + '?', zuG(viSvg(drSss(5, 4, 4.6), { bw: 210, bh: 150, s: ['c', 'a', 'b'], w: ['A', 'B', 'C'] })), x ? b : a, 'cm', x ? 'Um A zeichnest du mit der Seite b: ' + b + ' cm.' : 'Um B zeichnest du mit der Seite a: ' + a + ' cm.'); }
      if (t === 'g') { var k = R(0, 2), z = k === 0 ? 'a = ' + c1(R(4, 6)) + ', b = ' + c1(5) + ', c = ' + c1(R(6, 8)) : k === 1 ? 'b = ' + c1(R(3, 6)) + ', c = ' + c1(R(5, 8)) + ', α = ' + 10 * R(4, 8) + '°' : 'c = ' + c1(R(4, 8)) + ', α = ' + 10 * R(3, 8) + '°, β = ' + 10 * R(3, 8) + '°'; return drMc('Was ist gegeben?', big(z.replace(/ = /g, NB + '=' + NB)), GG[k], GG, 1, 'a, b und c sind Seiten. α, β und γ sind Winkel.'); }
      if (t === 'j') { var ja = Math.random() < .5, p = R(3, 6), q = R(3, 6), l = ja ? Math.max(p, q) + R(0, Math.min(p, q) - 1) : p + q + R(1, 3); return jn('Gibt es ein Dreieck mit diesen Seiten?', big([p, q, l].map(c1).join('; ')), ja, 'Die kurzen Seiten: ' + p + ' + ' + q + ' = ' + (p + q) + '. Das ist ' + (ja ? 'mehr als ' : 'weniger als ') + l + '. ' + (ja ? 'Die Bögen treffen sich.' : 'Die Bögen treffen sich nicht.')); }
      if (t === 's') { var u = sc.pop(); return drMc(u[0], '', u[1], shuffle([u[1]].concat(u[2])), 1, u[3]); }
      var n = one([['a', 'BC'], ['b', 'AC'], ['c', 'AB']]); return drMc('Welche Seite ist die Strecke ' + n[1] + '?', zuG(viSvg(drSss(5, 4, 4.6), { bw: 210, bh: 150, w: ['A', 'B', 'C'] })), n[0], ['a', 'b', 'c'], 3, 'Die Seite ' + n[0] + ' liegt gegenüber von der Ecke ' + n[0].toUpperCase() + '.');
    });
  };

  GEN.drkongruent = function () {
    var T = [[[0, 0], [5, 0], [1, 3]], [[0, 0], [4, 0], [0, 3]], [[0, 0], [6, 0], [2, 3]], [[0, 0], [5, 0], [4, 2]]];
    var lage = function (p, d, sp, dx) { var q = p.map(function (z) { return [sp ? -z[0] : z[0], z[1]]; }), i; for (i = 0; i < d; i++) q = q.map(function (z) { return [-z[1], z[0]]; }); var x = Math.min(q[0][0], q[1][0], q[2][0]), y = Math.min(q[0][1], q[1][1], q[2][1]), h = Math.max(q[0][1], q[1][1], q[2][1]) - y; return q.map(function (z) { return [z[0] - x + dx, z[1] - y + Math.floor((8 - h) / 2)]; }); };
    var SZ = ['SSS', 'SWS', 'WSW'], c = NB + 'cm';
    return shuffle(['k', 'k', 'k', 'k', 's', 's', 's', 'v', 'v', 't']).map(function (t) {
      if (t === 'k') { var a = one(T), ja = Math.random() < .5, b = a; if (!ja) b = [[0, 0], [a[1][0] + one([-1, 1]), 0], a[2]]; return jn('Sind die beiden Dreiecke kongruent?', drKaro(16, 8, [lage(a, 0, false, 1), lage(b, R(1, 3), Math.random() < .5, 9)], null, 420), ja, ja ? 'Gleiche Form und gleiche Größe. Ein Dreieck ist nur gedreht oder gespiegelt.' : 'Zähle die Kästchen: Eine Seite ist verschieden lang.'); }
      if (t === 's') { var k = R(0, 2), o = k === 0 ? { p: drSss(6, 4, 5), s: ['6' + c, '4' + c, '5' + c], dk: [0, 1, 2] } : k === 1 ? { p: viDreh(drWsw(6, 50, 55), 0), s: ['6' + c, '', '5' + c], w: ['50°', '', ''], dk: [0, 2] } : { p: drWsw(6, 45, 65), s: ['6' + c, '', ''], w: ['45°', '65°', ''], dk: [0] }; return drMc('Welcher Kongruenzsatz passt?', zuG(viSvg(o.p, { f: 1, bw: 260, bh: 190, s: o.s, w: o.w, dk: o.dk.map(function (i) { return [i, '#2f6fd6']; }) })), SZ[k], SZ, 3, ['Drei Seiten sind gegeben: SSS.', 'Zwei Seiten und der Winkel dazwischen: SWS.', 'Eine Seite und die beiden Winkel daran: WSW.'][k]); }
      if (t === 'v') { var x = R(4, 8), y = R(3, 7), al = 10 * R(3, 9), gl = Math.random() < .5, tab = function (n, z) { return '<b>Dreieck ' + n + ':</b> b = ' + y + c + ', c = ' + z + c + ', α = ' + al + '°'; }; return jn('Sind die beiden Dreiecke kongruent?', '<div class="card" style="padding:16px 12px;font-size:clamp(18px,3.4vw,26px);line-height:1.8;letter-spacing:0;text-align:center">' + tab(1, x) + '<br>' + tab(2, gl ? x : x + 1) + '</div>', gl, gl ? 'Alle drei Angaben sind gleich: SWS.' : 'Die Seite c ist verschieden lang.'); }
      var q = one([['Kongruent heißt deckungsgleich.', 'r', 'Die Dreiecke passen genau aufeinander.'], ['Drei gleiche Winkel reichen, damit zwei Dreiecke kongruent sind.', 'f', 'Die Dreiecke können verschieden groß sein.'], ['Kongruente Dreiecke dürfen gespiegelt sein.', 'r', 'Form und Größe bleiben gleich.']]);
      return rfItem(q[0], q[1], q[2]);
    });
  };

  GEN.drhoehe = function () {
    return shuffle(['l', 'l', 'l', 'm', 'm', 'm', 'm', 'j', 'j', 't']).map(function (t) {
      var g = R(7, 10), x = R(2, g - 2), h = 2 * R(2, 3), b = 12, u = 7, o = u - h, P = [[1, u], [1 + g, u], [1 + x, o]], C = P[2];
      if (t === 'l') {
        var f = x <= g / 2 ? [x, x + 1.5, x + 3] : [x - 3, x - 1.5, x], e = 30, s = '', k = f.indexOf(x) + 1, X = function (q) { return [q[0] * e + 4, q[1] * e + 4]; }, c = X(C);
        s += pg(P.map(X), INK, 4, ACL); f.forEach(function (v, i) { var z = X([1 + v, u]); s += ln(c[0], c[1], z[0], z[1], INK, 3.5) + '<circle cx="' + f1(z[0]) + '" cy="' + f1(z[1] + 24) + '" r="16" fill="#fff" stroke="' + INK + '" stroke-width="2.5"/>' + tx(z[0], z[1] + 32, String(i + 1), 21, INK, 700); });
        return drMc('Welche Linie ist die Höhe?', zuG('<svg class="gsv" viewBox="0 ' + (o * e - 6) + ' 370 ' + (h * e + 64) + '" style="max-width:370px;margin:0 auto">' + s + '</svg>'), String(k), ['1', '2', '3'], 3, 'Linie ' + k + ' steht senkrecht auf der unteren Seite.');
      }
      if (t === 'm') return zuAsk('Zwei Kästchen sind 1 cm. Wie lang ist die orange Höhe?', drKaro(b, 8, [P], [[C[0], C[1], C[0], u, '#d9480f']], 380), h / 2, 'cm', h + ' Kästchen sind ' + h / 2 + ' cm.');
      if (t === 'j') { var ja = Math.random() < .5, z = ja ? C[0] : C[0] + (x > g / 2 ? -2 : 2); return jn('Ist die orange Linie eine Höhe?', drKaro(b, 8, [P], [[C[0], C[1], z, u, '#d9480f']], 380), ja, ja ? 'Sie steht senkrecht auf der unteren Seite.' : 'Sie steht nicht senkrecht auf der unteren Seite.'); }
      var q = one([['Die Höhe steht senkrecht auf der Seite.', 'r', 'Der Winkel ist 90° groß.'], ['Ein Dreieck hat nur eine Höhe.', 'f', 'Jedes Dreieck hat drei Höhen, von jeder Ecke eine.'], ['Die Höhe geht von einer Ecke zur Seite gegenüber.', 'r', 'Sie steht senkrecht auf dieser Seite.']]);
      return rfItem(q[0], q[1], q[2]);
    });
  };

  GEN.drkreise = function () {
    var UI = ['Umkreis', 'Inkreis'], c = NB + 'cm';
    var bild = function (p, um) {
      var d = function (a, b) { return Math.hypot(a[0] - b[0], a[1] - b[1]); }, A = p[0], B = p[1], C = p[2], a = d(B, C), b = d(C, A), e = d(A, B), F = Math.abs((B[0] - A[0]) * (C[1] - A[1]) - (C[0] - A[0]) * (B[1] - A[1])) / 2, M, r;
      if (um) { r = a * b * e / (4 * F); M = [e / 2, (C[0] * C[0] + C[1] * C[1] - e * C[0]) / (2 * C[1])]; } else { var s = a + b + e; r = 2 * F / s; M = [(a * A[0] + b * B[0] + e * C[0]) / s, (a * A[1] + b * B[1] + e * C[1]) / s]; }
      var x0 = um ? M[0] - r : Math.min(0, C[0]), x1 = um ? M[0] + r : Math.max(e, C[0]), y0 = um ? M[1] - r : 0, y1 = um ? M[1] + r : C[1], k = 230 / Math.max(x1 - x0, y1 - y0), X = function (q) { return [(q[0] - x0) * k + 12, (y1 - q[1]) * k + 12]; }, m = X(M);
      return zuG('<svg class="gsv" viewBox="0 0 ' + f1((x1 - x0) * k + 24) + ' ' + f1((y1 - y0) * k + 24) + '" style="max-width:' + Math.round((x1 - x0) * k + 24) + 'px;margin:0 auto">' + pg(p.map(X), INK, 4, ACL) + '<circle cx="' + f1(m[0]) + '" cy="' + f1(m[1]) + '" r="' + f1(r * k) + '" fill="none" stroke="#d9680f" stroke-width="5"/>' + ln(m[0] - 7, m[1] - 7, m[0] + 7, m[1] + 7, INK, 3) + ln(m[0] - 7, m[1] + 7, m[0] + 7, m[1] - 7, INK, 3) + tx(m[0] + 16, m[1] - 10, 'M', 22, INK, 700) + '</svg>');
    };
    var Q = shuffle([['Der Kreis geht durch alle drei Ecken.', 0], ['Der Kreis berührt alle drei Seiten.', 1], ['Der Mittelpunkt liegt auf den Winkelhalbierenden.', 1], ['Der Mittelpunkt liegt auf den Mittelsenkrechten.', 0], ['Der Kreis liegt innen im Dreieck.', 1], ['Der Kreis liegt außen um das Dreieck.', 0]]);
    return shuffle(['b', 'b', 'b', 'q', 'q', 'q', 'h', 'h', 'm', 's']).map(function (t) {
      if (t === 'b') { var um = Math.random() < .5, w = one([[60, 60, 0], [70, 50, 0], [55, 75, 0], [65, 65, 0], [50, 60, 0]]); return drMc('Umkreis oder Inkreis?', bild(drWsw(5, w[0], w[1]), um), UI[um ? 0 : 1], UI, 1, um ? 'Der Kreis geht durch alle drei Ecken: Umkreis.' : 'Der Kreis berührt alle drei Seiten: Inkreis.'); }
      if (t === 'q') { var q = Q.pop(); return drMc('Umkreis oder Inkreis?', story(q[0]), UI[q[1]], UI, 1, q[1] ? 'Inkreis: innen, Winkelhalbierende, berührt die Seiten.' : 'Umkreis: außen, Mittelsenkrechte, geht durch die Ecken.'); }
      if (t === 'h') { var v = 10 * R(3, 14); return zuAsk('Halbiere den Winkel.', big(v + '° : 2 = ?'), v / 2, '°', v + '° : 2 = ' + v / 2 + '°.'); }
      if (t === 'm') { var r = R(3, 9); return zuAsk('M ist der Mittelpunkt vom Umkreis. Von M bis A sind es ' + r + ' cm. Wie weit ist es von M bis B?', '', r, 'cm', 'M ist von allen drei Ecken gleich weit entfernt: ' + r + ' cm.'); }
      var l = 2 * R(2, 6); return zuAsk('Die Strecke AB ist ' + l + ' cm lang. Die Mittelsenkrechte teilt sie. Wie lang ist jeder Teil?', '', l / 2, 'cm', l + ' : 2 = ' + l / 2 + '. Beide Teile sind gleich lang.');
    });
  };
  TIP.drgeraden = S('Scheitelwinkel liegen sich gegenüber und sind gleich groß. Nebenwinkel sind zusammen 180° groß.');
  TIP.drstufen = S('Stufenwinkel: Suche ein F. Wechselwinkel: Suche ein Z. An parallelen Geraden sind sie gleich groß.');
  TIP.drarten = S('Bei den Winkeln schaust du nur auf den größten. Bei den Seiten zählst du, wie viele gleich lang sind.');
  TIP.drwinkel = S('Alle drei Winkel zusammen sind 180° groß. Addiere die Winkel, die du kennst.');
  TIP.drkonstruieren = S('Die Seite a liegt gegenüber von A, b gegenüber von B und c gegenüber von C.');
  TIP.drkongruent = S('Kongruent heißt: gleiche Form und gleiche Größe. Drehen und Spiegeln ist erlaubt.');
  TIP.drhoehe = S('Die Höhe steht senkrecht auf der Seite. Der Winkel ist 90° groß.');
  TIP.drkreise = S('Umkreis: außen herum durch die Ecken. Inkreis: innen, er berührt die Seiten.');

  // ============================================================ Terme und Gleichungen (Jahrgang 8, lernzieldifferent, 28.12.2026)
  // Alle Lösungen sind natürliche Zahlen, nie negativ.
  function tgL(a, b) { var s = a === 0 ? '' : a === 1 ? 'x' : a + 'x'; if (b) s = s ? s + (b > 0 ? ' + ' : ' − ') + Math.abs(b) : String(b); return s || '0'; }
  function tgK(n, b) { return n + ' · (x ' + (b > 0 ? '+ ' : '− ') + Math.abs(b) + ')'; }
  function tgC(zl) { return '<div class="card" style="padding:16px 10px;font-size:clamp(20px,4vw,32px);line-height:2;letter-spacing:0;text-align:center;font-weight:600">' + zl.map(function (z) { return '<span style="white-space:nowrap">' + z + '</span>'; }).join('<br>') + '</div>'; }
  function tgIn(head, zl, ans, why) { return { kind: 'inp', head: S(head), body: tgC(zl), ans: ans, why: S(why) }; }
  function tgM(head, body, ans, wr, why, cols) { return { head: S(head), body: body, cols: cols || 1, ans: ans, choices: shuffle(uniq([ans].concat(wr))).map(function (z) { return { v: z, h: z }; }), why: S(why) }; }
  // Balkenwaage im Gleichgewicht: l, r = [Kisten x, Gewichte 1 kg]
  function tgWaage(l, r) {
    var W = 460, s = 40, q = 17, sch = 196, yb = 138, o = '';
    [[l, 115], [r, 345]].forEach(function (z) {
      var nx = z[0][0], n = z[0][1], cx = z[1], nb = Math.min(n, nx ? Math.max(0, Math.floor((sch - 16 - nx * 44) / 38)) : 5), g = nx * 44 + nb * 38, x = cx - g / 2, i, y;
      for (i = 0; i < nx; i++) o += '<rect x="' + (x + i * 44) + '" y="' + (yb - s) + '" width="' + s + '" height="' + s + '" rx="5" fill="' + ACL + '" stroke="' + INK + '" stroke-width="3"/>' + tx(x + i * 44 + s / 2, yb - 12, 'x', 26, INK, 800);
      for (i = 0; i < nb; i++) o += tgG(x + nx * 44 + i * 38 + q, yb - q);
      n -= nb; y = yb - (nx ? s : 2 * q) - 4;
      while (n > 0) { var k = Math.min(5, n), w = k * 38; for (i = 0; i < k; i++) o += tgG(cx - w / 2 + i * 38 + 19, y - q); y -= 38; n -= k; }
      o += '<path d="M' + (cx - sch / 2) + ' ' + yb + 'h' + sch + 'l-16 14h-' + (sch - 32) + 'z" fill="#e9e9e9" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>' + ln(cx, yb + 14, cx, yb + 34, INK, 5);
    });
    o += ln(115, yb + 34, 345, yb + 34, INK, 8) + '<path d="M230 ' + (yb + 36) + 'l-24 34h48z" fill="#e9e9e9" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>';
    return '<svg class="gsv" viewBox="0 20 ' + W + ' 194" style="max-width:' + W + 'px;margin:0 auto;letter-spacing:0">' + o + '</svg>';
  }
  function tgG(x, y) { return '<circle cx="' + x + '" cy="' + y + '" r="17" fill="#f6d98a" stroke="' + INK + '" stroke-width="3"/>' + tx(x, y + 8, '1', 22, INK, 700); }
  // Zeilen einer Lösung ax + b = d
  function tgWeg(a, b, d) { var t = tgL(a, b) + ' = ' + d; if (b) t += '; ' + tgL(a, 0) + ' = ' + (d - b); if (a > 1) t += '; x = ' + (d - b) / a; else if (!b) t += ''; return t + '.'; }

  GEN.tgterme = function () {
    var MAL = { 2: 'das Doppelte', 3: 'das Dreifache', 4: 'das Vierfache', 5: 'das Fünffache' };
    return shuffle(['t', 't', 't', 'w', 'w', 'w', 'w', 'k', 'k', 'k']).map(function (t) {
      var a = R(2, 5), b = R(1, 9), x;
      if (t === 't') {
        var m = R(0, 3); if (a === b) b++;
        if (m === 0) return tgM('Welcher Term passt?', story('eine Zahl plus ' + zz(b)), 'x + ' + b, [b + 'x', 'x − ' + b], 'Plus bedeutet addieren: x + ' + b + '.');
        if (m === 1) return tgM('Welcher Term passt?', story(MAL[a] + ' einer Zahl'), a + 'x', ['x + ' + a, 'x − ' + a], MAL[a].charAt(0).toUpperCase() + MAL[a].slice(1) + ' bedeutet mal ' + a + ': ' + a + 'x.');
        if (m === 2) return tgM('Welcher Term passt?', story(MAL[a] + ' einer Zahl plus ' + zz(b)), a + 'x + ' + b, [a + 'x − ' + b, 'x + ' + (a + b)], 'Zuerst mal ' + a + ', dann plus ' + b + ': ' + a + 'x + ' + b + '.');
        return tgM('Welcher Term passt?', story(MAL[a] + ' einer Zahl minus ' + zz(b)), a + 'x − ' + b, [a + 'x + ' + b, 'x − ' + (a + b)], 'Zuerst mal ' + a + ', dann minus ' + b + ': ' + a + 'x − ' + b + '.');
      }
      if (t === 'w') {
        var mi = Math.random() < .4; do { a = R(2, 10); x = R(2, 10); b = R(1, 9); } while (mi && a * x - b < 1); var e = a * x + (mi ? -b : b);
        return tgIn('Setze x = ' + x + ' ein. Berechne den Wert.', [tgL(a, mi ? -b : b), '= ' + a + ' · ' + nin(x, 'sm') + (mi ? ' − ' : ' + ') + b, '= ' + nin(e, 'sm')], e, a + ' · ' + x + (mi ? ' − ' : ' + ') + b + ' = ' + a * x + (mi ? ' − ' : ' + ') + b + ' = ' + e + '.');
      }
      var n = R(2, 6), p = R(1, 2), w = R(1, 3), pr = n * p + 2 * w;
      return zuAsk('Ein Brötchen kostet x Euro, ein Wasser kostet 2 Euro. Wie viel kosten ' + zz(n) + ' Brötchen und ' + (w === 1 ? 'ein' : zz(w)) + ' Wasser für x = ' + p + '?', big(tgL(n, 2 * w), 'sm'), pr, '€', n + ' · ' + p + ' + ' + 2 * w + ' = ' + pr + '.');
    });
  };

  GEN.tgverein = function () {
    return shuffle(['e', 'e', 'e', 'z', 'z', 'z', 'z', 'r', 'r', 'u']).map(function (t) {
      var a = R(2, 9), b = R(2, 9), c = R(1, 9), d = R(1, 9);
      if (t === 'e') {
        if (Math.random() < .5) return tgIn('Vereinfache den Term.', [a + 'x + ' + b + 'x = ' + nin(a + b, 'sm') + ' x'], a + b, 'Rechne nur mit den Zahlen vor dem x: ' + a + ' + ' + b + ' = ' + (a + b) + '.');
        a = R(5, 12); b = R(1, 3); return tgIn('Vereinfache den Term.', [a + 'x − ' + tgL(b, 0) + ' = ' + nin(a - b, 'sm') + ' x'], a - b, (b === 1 ? 'x ist dasselbe wie 1x. ' : '') + a + ' − ' + b + ' = ' + (a - b) + '.');
      }
      if (t === 'z') return tgIn('Fasse zusammen: x mit x und Zahlen mit Zahlen.', [Math.random() < .5 ? a + 'x + ' + c + ' + ' + b + 'x + ' + d : a + 'x + ' + b + 'x + ' + c + ' + ' + d, '= ' + nin(a + b, 'sm') + ' x + ' + nin(c + d, 'sm')], a + b, 'Mit x: ' + a + ' + ' + b + ' = ' + (a + b) + '. Zahlen: ' + c + ' + ' + d + ' = ' + (c + d) + '.');
      if (t === 'r') {
        var q = one([[a + 'x + ' + c + ' = ' + (a + c) + 'x', 'f', a + 'x und ' + c + ' sind nicht gleichartig. Du kannst sie nicht zusammenfassen.'], ['x + x + x = 3x', 'r', 'Dreimal x sind 3x.'], [(a + 1) + 'x − x = ' + (a + 1), 'f', 'Richtig ist ' + a + 'x.'],
          [a + 'x + ' + b + 'x = ' + (a + b) + 'x', 'r', a + ' + ' + b + ' = ' + (a + b) + '.'], [a + 'x + ' + c + ' + ' + b + 'x = ' + (a + b) + 'x + ' + c, 'r', 'x mit x zusammengefasst, die Zahl bleibt.']]);
        return rfItem(q[0], q[1], q[2]);
      }
      b = R(2, 9); return tgIn('Ein Rechteck hat die Seiten x und ' + b + '. Wie heißt der Umfang als Term?', ['u = x + ' + b + ' + x + ' + b, 'u = ' + nin(2, 'sm') + ' x + ' + nin(2 * b, 'sm')], 2, 'x + x = 2x und ' + b + ' + ' + b + ' = ' + 2 * b + '. Also u = 2x + ' + 2 * b + '.');
    });
  };

  // Rechteck n hoch, x + b breit
  function tgRect(n, b, f) {
    var lb = Math.max(60, b * 22), W = 220 + lb;
    return '<svg class="gsv" viewBox="0 0 ' + (W + 10) + ' 156" style="max-width:' + (W + 10) + 'px;margin:0 auto;letter-spacing:0"><rect x="50" y="42" width="170" height="104" fill="' + ACL + '" stroke="' + INK + '" stroke-width="4"/><rect x="220" y="42" width="' + (lb - 5) + '" height="104" fill="#f9e6b4" stroke="' + INK + '" stroke-width="4"/>' +
      tx(135, 32, 'x', 28, INK, 700) + tx(220 + lb / 2 - 2, 32, String(b), 28, INK, 700) + tx(26, 104, String(n), 28, INK, 700) + (f ? tx(135, 104, n + 'x', 28, INK, 800) + tx(220 + lb / 2 - 2, 104, String(n * b), 28, INK, 800) : '') + '</svg>';
  }
  GEN.tgklammer = function () {
    return shuffle(['b', 'b', 'p', 'p', 'p', 'm', 'm', 'w', 'w', 'z']).map(function (t) {
      var n = R(2, 9), b = R(2, 9), c = R(1, 6), W = n + ' · x = ' + n + 'x und ' + n + ' · ' + b + ' = ' + n * b + '.';
      if (t === 'b') { n = R(2, 6); b = R(2, 6); return { kind: 'inp', head: S('Löse die Klammer auf. Das Bild hilft dir.'), body: zuG(tgRect(n, b)) + tgC([tgK(n, b) + ' = ' + nin(n, 'sm') + ' x + ' + nin(n * b, 'sm')]), ans: n, why: S(n + ' · x = ' + n + 'x und ' + n + ' · ' + b + ' = ' + n * b + '.') }; }
      if (t === 'p') return tgIn('Löse die Klammer auf.', [tgK(n, b) + ' = ' + nin(n, 'sm') + ' x + ' + nin(n * b, 'sm')], n, W);
      if (t === 'm') return tgIn('Löse die Klammer auf.', [tgK(n, -b) + ' = ' + nin(n, 'sm') + ' x − ' + nin(n * b, 'sm')], n, W + ' Das Minus bleibt.');
      if (t === 'w') return tgM('Welcher Term ist gleich?', big(tgK(n, b), 'sm'), n + 'x + ' + n * b, [n + 'x + ' + b, 'x + ' + n * b], W + ' Multipliziere beide Teile in der Klammer.');
      return tgIn('Löse die Klammer auf. Fasse dann zusammen.', [tgK(n, b) + ' + ' + tgL(c, 0), '= ' + nin(n, 'sm') + ' x + ' + nin(n * b, 'sm') + ' + ' + tgL(c, 0), '= ' + nin(n + c, 'sm') + ' x + ' + nin(n * b, 'sm')], n + c, tgK(n, b) + ' = ' + n + 'x + ' + n * b + '. Dann: ' + n + 'x + ' + tgL(c, 0) + ' = ' + (n + c) + 'x.');
    });
  };

  // Quadrat mit der Seite x + b
  function tgQuad(b, f) {
    var a = 130, c = Math.max(62, b * 15), T = 46, S1 = a + c;
    var r = function (x, y, w, h, k) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + k + '" stroke="' + INK + '" stroke-width="4"/>'; };
    return '<svg class="gsv" viewBox="0 0 ' + (T + S1 + 6) + ' ' + (T + S1 + 6) + '" style="max-width:' + (T + S1 + 6) + 'px;margin:0 auto;letter-spacing:0">' + r(T, T, a, a, ACL) + r(T + a, T, c, a, '#eef4fd') + r(T, T + a, a, c, '#eef4fd') + r(T + a, T + a, c, c, '#f9e6b4') +
      tx(T + a / 2, 34, 'x', 28, INK, 700) + tx(T + a + c / 2, 34, String(b), 28, INK, 700) + tx(22, T + a / 2 + 9, 'x', 28, INK, 700) + tx(22, T + a + c / 2 + 9, String(b), 28, INK, 700) +
      (f ? tx(T + a / 2, T + a / 2 + 9, 'x²', 28, INK, 800) + tx(T + a + c / 2, T + a / 2 + 9, b + 'x', 26, INK, 800) + tx(T + a / 2, T + a + c / 2 + 9, b + 'x', 26, INK, 800) + tx(T + a + c / 2, T + a + c / 2 + 9, String(b * b), 26, INK, 800) : '') + '</svg>';
  }
  GEN.tgbinom = function () {
    return shuffle(['b', 'b', '1', '1', '2', '2', '3', '3', 'f', 'f']).map(function (t) {
      var b = R(1, 10);
      if (t === 'b') { b = R(2, 5); return { kind: 'inp', head: S('Wende die erste Formel an. Das Bild hilft dir.'), body: zuG(tgQuad(b, true)) + tgC(['(x + ' + b + ')² = x² + ' + nin(2 * b, 'sm') + ' x + ' + nin(b * b, 'sm')]), ans: 2 * b, why: S(b + 'x + ' + b + 'x = ' + 2 * b + 'x und ' + b + ' · ' + b + ' = ' + b * b + '.') }; }
      if (t === '1') return tgIn('Erste binomische Formel: Ergänze.', ['(x + ' + b + ')²', '= x² + ' + nin(2 * b, 'sm') + ' x + ' + nin(b * b, 'sm')], 2 * b, '2 · ' + b + ' = ' + 2 * b + ' und ' + b + ' · ' + b + ' = ' + b * b + '.');
      if (t === '2') return tgIn('Zweite binomische Formel: Ergänze.', ['(x − ' + b + ')²', '= x² − ' + nin(2 * b, 'sm') + ' x + ' + nin(b * b, 'sm')], 2 * b, '2 · ' + b + ' = ' + 2 * b + ' und ' + b + ' · ' + b + ' = ' + b * b + '.');
      if (t === '3') return tgIn('Dritte binomische Formel: Ergänze.', ['(x + ' + b + ') · (x − ' + b + ')', '= x² − ' + nin(b * b, 'sm')], b * b, b + ' · ' + b + ' = ' + b * b + '. Einen mittleren Teil gibt es nicht.');
      var k = R(0, 2), T = ['(x + ' + b + ')²', '(x − ' + b + ')²', '(x + ' + b + ') · (x − ' + b + ')'][k], N = ['erste', 'zweite', 'dritte'];
      return { head: S('Welche binomische Formel passt?'), body: big(T, 'sm'), cols: 3, ans: N[k], choices: N.map(function (z) { return { v: z, h: S(z) }; }), why: S(['Plus in der Klammer und ein Quadrat: erste Formel.', 'Minus in der Klammer und ein Quadrat: zweite Formel.', 'Einmal Plus und einmal Minus: dritte Formel.'][k]) };
    });
  };

  GEN.tgwaage = function () {
    return shuffle(['g', 'g', 'g', 'p', 'p', 'm', 'm', 'k', 'k', 'u']).map(function (t) {
      var x = R(2, 15), b = R(2, 15), a;
      if (t === 'g') {
        var q = one([[1, 2, 6], [2, 0, 8], [1, 5, 9], [3, 0, 6], [2, 1, 7], [1, 3, 8], [2, 2, 8], [3, 1, 10], [1, 4, 6], [2, 0, 10]]), z = (q[2] - q[1]) / q[0];
        return { kind: 'inp', head: S('Wie schwer ist eine Kiste?'), body: zuG(tgWaage([q[0], q[1]], [0, q[2]])) + tgC([tgL(q[0], q[1]) + ' = ' + q[2], 'x = ' + nin(z, 'sm')]), ans: z, why: S(tgWeg(q[0], q[1], q[2]) + (q[0] === 1 ? ' Also x = ' + z + '.' : '')) };
      }
      if (t === 'p') return tgIn('Löse die Gleichung.', ['x + ' + b + ' = ' + (x + b), 'x = ' + nin(x, 'sm')], x, 'Rechne auf beiden Seiten − ' + b + ': ' + (x + b) + ' − ' + b + ' = ' + x + '.');
      if (t === 'm') return tgIn('Löse die Gleichung.', ['x − ' + b + ' = ' + x, 'x = ' + nin(x + b, 'sm')], x + b, 'Rechne auf beiden Seiten + ' + b + ': ' + x + ' + ' + b + ' = ' + (x + b) + '.');
      a = R(2, 10); x = R(2, 10);
      if (t === 'k') return tgIn('Löse die Gleichung.', [a + 'x = ' + a * x, 'x = ' + nin(x, 'sm')], x, 'Teile auf beiden Seiten durch ' + a + ': ' + a * x + ' : ' + a + ' = ' + x + '.');
      var w = one([['x + ' + b + ' = ' + (x + b), '− ' + b, ['+ ' + b, ': ' + b], 'Plus löst du mit Minus auf.'], [a + 'x = ' + a * x, ': ' + a, ['− ' + a, '· ' + a], 'Mal löst du mit Geteilt auf.'], ['x − ' + b + ' = ' + x, '+ ' + b, ['− ' + b, '· ' + b], 'Minus löst du mit Plus auf.']]);
      return tgM('Was rechnest du auf beiden Seiten?', big(w[0], 'sm'), w[1], w[2], w[3] + ' Rechne ' + w[1] + '.', 3);
    });
  };

  GEN.tgschritte = function () {
    return shuffle(['z', 'z', 'z', 'z', 'b', 'b', 'b', 'p', 'p', 'w']).map(function (t) {
      var a = R(2, 9), x = R(2, 10), b = R(1, 12), d, mi = Math.random() < .4;
      if (t === 'z') {
        while (mi && a * x - b < 1) { b = R(1, 12); } if (mi) b = -b; d = a * x + b;
        return tgIn('Löse die Gleichung in zwei Schritten.', [tgL(a, b) + ' = ' + d, a + 'x = ' + nin(d - b, 'sm'), 'x = ' + nin(x, 'sm')], x, (b > 0 ? 'Erst − ' + b : 'Erst + ' + -b) + ': ' + a + 'x = ' + (d - b) + '. Dann : ' + a + ': x = ' + x + '.');
      }
      if (t === 'b') {
        var c = R(1, 4), k = R(2, 5); a = c + k; b = R(1, 9); d = k * x + b;
        return tgIn('Löse die Gleichung. Bringe zuerst das x nach links.', [tgL(a, b) + ' = ' + tgL(c, d), k + 'x + ' + b + ' = ' + nin(d, 'sm'), k + 'x = ' + nin(d - b, 'sm'), 'x = ' + nin(x, 'sm')], x, 'Erst − ' + tgL(c, 0) + ', dann − ' + b + ', dann : ' + k + '. x = ' + x + '.');
      }
      if (t === 'p') {
        var ja = Math.random() < .5, y = ja ? x : x + one([1, 2]); d = a * x + b;
        return jn('Stimmt die Lösung x = ' + y + '?', big(tgL(a, b) + ' = ' + d, 'sm'), ja, 'Probe: ' + a + ' · ' + y + ' + ' + b + ' = ' + (a * y + b) + '. ' + (ja ? 'Das stimmt.' : 'Es muss aber ' + d + ' sein.'));
      }
      d = a * x + b; return tgM('Was rechnest du zuerst auf beiden Seiten?', big(tgL(a, b) + ' = ' + d, 'sm'), '− ' + b, ['+ ' + b, ': ' + a], 'Bringe zuerst die Zahl ohne x weg: − ' + b + '. Danach teilst du durch ' + a + '.', 3);
    });
  };

  GEN.tgklgl = function () {
    return shuffle(['l', 'l', 'l', 'l', 'm', 'm', 'a', 'a', 'u', 'u']).map(function (t) {
      var n = R(2, 6), b = R(1, 9), x = R(2, 10), d = n * (x + b);
      if (t === 'l') return tgIn('Löse zuerst die Klammer auf. Löse dann die Gleichung.', [tgK(n, b) + ' = ' + d, n + 'x + ' + nin(n * b, 'sm') + ' = ' + d, n + 'x = ' + nin(n * x, 'sm'), 'x = ' + nin(x, 'sm')], x, n + 'x + ' + n * b + ' = ' + d + '; ' + n + 'x = ' + n * x + '; x = ' + x + '.');
      if (t === 'm') { b = R(1, 5); x = b + R(1, 6); d = n * (x - b); return tgIn('Löse zuerst die Klammer auf. Löse dann die Gleichung.', [tgK(n, -b) + ' = ' + d, n + 'x − ' + nin(n * b, 'sm') + ' = ' + d, n + 'x = ' + nin(n * x, 'sm'), 'x = ' + nin(x, 'sm')], x, n + 'x − ' + n * b + ' = ' + d + '; ' + n + 'x = ' + n * x + '; x = ' + x + '.'); }
      if (t === 'a') { if (b === 1) b = 2; return tgM('Was ist die nächste Zeile?', big(tgK(n, b) + ' = ' + d, 'sm'), n + 'x + ' + n * b + ' = ' + d, [n + 'x + ' + b + ' = ' + d, 'x + ' + n * b + ' = ' + d], 'Multipliziere beide Teile in der Klammer mit ' + n + '.'); }
      x = b + R(1, 8); return zuAsk('Ein Rechteck hat den Umfang ' + 2 * (x + b) + ' cm. Eine Seite ist ' + b + ' cm lang. Wie lang ist die Seite x?', big('2 · (x + ' + b + ') = ' + 2 * (x + b), 'sm'), x, 'cm', '2x + ' + 2 * b + ' = ' + 2 * (x + b) + '; 2x = ' + 2 * x + '; x = ' + x + '.');
    });
  };

  GEN.tgraetsel = function () {
    var EK = [['Hefte', 'ein Heft', 'ein Stift', 2, 3], ['Karten fürs Kino', 'eine Karte', 'ein Popcorn', 6, 9], ['Fahrkarten', 'eine Fahrkarte', 'eine Karte vom Ort', 2, 5], ['Pizzen', 'eine Pizza', 'ein Wasser', 7, 11], ['T-Shirts', 'ein T-Shirt', 'eine Mütze', 9, 15, 8, 12]];
    return shuffle(['g', 'g', 'g', 'r', 'r', 'r', 'r', 'e', 'e', 's']).map(function (t) {
      var a = R(2, 6), x = R(2, 12), b = R(1, 9), mi = Math.random() < .4 && a * x > b, d = a * x + (mi ? -b : b), T = 'Ich multipliziere meine Zahl mit ' + a + (mi ? ' und subtrahiere ' : ' und addiere ') + b + '. Das Ergebnis ist ' + d + '.';
      if (t === 'g') { if (a === b) return tgM('Welche Gleichung passt?', story('Ich multipliziere meine Zahl mit ' + a + '. Das Ergebnis ist ' + a * x + '.'), a + 'x = ' + a * x, ['x + ' + a + ' = ' + a * x, 'x − ' + a + ' = ' + a * x], 'Mal ' + a + ' schreibst du als ' + a + 'x.'); return tgM('Welche Gleichung passt?', story(T), tgL(a, mi ? -b : b) + ' = ' + d, [tgL(a, mi ? b : -b) + ' = ' + d, tgL(1, a) + ' = ' + d], 'Mal ' + a + ' ist ' + a + 'x. Dann kommt ' + (mi ? '− ' : '+ ') + b + '.'); }
      if (t === 'r') return zuAsk(T + ' Wie heißt meine Zahl?', '', x, '', tgWeg(a, mi ? -b : b, d));
      if (t === 'e') { var q = one(EK), p = R(q[3], q[4]), e = R(q[5] || 2, q[6] || 6), n = R(2, 5); return zuAsk(capz(zz(n)) + ' ' + q[0] + ' und ' + q[2] + ' für ' + e + ' € kosten zusammen ' + (n * p + e) + ' €. Wie viel kostet ' + q[1] + '?', '', p, '€', tgWeg(n, e, n * p + e)); }
      var m = R(3, 8), s = 5 * R(2, 5), h = 10 * R(1, 5); return zuAsk('Emil hat schon ' + h + ' €. Er spart jeden Monat gleich viel. Nach ' + zz(m) + ' Monaten hat er ' + (h + m * s) + ' €. Wie viel spart er im Monat?', '', s, '€', tgWeg(m, h, h + m * s));
    });
  };
  TIP.tgterme = S('3x bedeutet 3 · x. Setze die Zahl für x ein und multipliziere zuerst.');
  TIP.tgverein = S('Fasse x mit x zusammen und Zahlen mit Zahlen.');
  TIP.tgklammer = S('Multipliziere die Zahl vor der Klammer mit jedem Teil in der Klammer.');
  TIP.tgbinom = S('In der Mitte steht das Doppelte der Zahl. Am Ende steht die Zahl mal sich selbst.');
  TIP.tgwaage = S('Mache auf beiden Seiten das Gleiche. Plus löst du mit Minus auf, mal mit geteilt.');
  TIP.tgschritte = S('Bringe zuerst die Zahl ohne x weg. Teile dann durch die Zahl vor dem x.');
  TIP.tgklgl = S('Löse zuerst die Klammer auf. Rechne dann Schritt für Schritt weiter.');
  TIP.tgraetsel = S('Die gesuchte Zahl heißt x. Schreibe zuerst die Gleichung auf ein Blatt.');

  // ============================================================ Prozent- und Zinsrechnung (Jahrgang 8, lernzieldifferent, 28.12.2026)
  // Alle Ergebnisse zum Eintippen sind ganze Zahlen (das Tastenfeld hat kein Komma).
  var PZP = '\u00a0%', PZE = '\u00a0€';
  function pzD(k, g, q, n, r) {   // Dreisatz: oben k, in der Mitte 1, unten n; g = Wert oben, q = Wert für 1, r = Wert unten
    return zuDs(k, [[g[0], g[1]], [1, nin(q, 'sm')], [n, nin(r, 'sm')]], [zuOp(': ' + fmt(g[0])), zuOp('· ' + n)]);
  }
  function pzHf(p) {   // Hunderterfeld, p Kästchen gefärbt
    var s = '', i; for (i = 0; i < 100; i++) s += '<rect x="' + (4 + (i % 10) * 26) + '" y="' + (4 + Math.floor(i / 10) * 26) + '" width="26" height="26" fill="' + (i < p ? AC : '#fff') + '" stroke="' + INK + '" stroke-width="1.6"/>';
    return '<svg class="gsv" viewBox="0 0 268 268" style="max-width:260px;margin:0 auto">' + s + '<rect x="4" y="4" width="260" height="260" fill="none" stroke="' + INK + '" stroke-width="4"/></svg>';
  }
  function pzKr(p) {   // Kreis, p % blau, Beginn oben
    var w = 2 * Math.PI * p / 100, x = 110 + 100 * Math.sin(w), y = 110 - 100 * Math.cos(w);
    return '<svg class="gsv" viewBox="0 0 220 220" style="max-width:220px;margin:0 auto"><circle cx="110" cy="110" r="100" fill="#fff" stroke="' + INK + '" stroke-width="4"/><path d="M110 110V10A100 100 0 ' + (p > 50 ? 1 : 0) + ' 1 ' + x.toFixed(1) + ' ' + y.toFixed(1) + 'Z" fill="' + AC + '" stroke="' + INK + '" stroke-width="4" stroke-linejoin="round"/></svg>';
  }
  function pzW(p) { return p + PZP; }
  function pzG(g) { return fmt(g) + PZE; }
  var PZT = { 50: 2, 25: 4, 10: 10, 1: 100 }, PZN = { 50: 'die Hälfte', 25: 'ein Viertel', 10: 'ein Zehntel', 1: 'ein Hundertstel', 75: 'drei Viertel', 100: 'das Ganze' };
  function pzK(p) { return p === 1 ? 100 * R(1, 9) : p === 10 ? 10 * R(2, 40) : p === 50 ? 2 * R(5, 60) : 4 * R(3, 30); }
  function pzWk(p, g) { return p === 75 ? 'Ein Viertel ist ' + fmt(g) + ' : 4 = ' + g / 4 + '. Drei Viertel sind 3 · ' + g / 4 + ' = ' + 3 * g / 4 + '.' : pzW(p) + (p === 1 ? ' ist ' : ' sind ') + PZN[p] + ': ' + fmt(g) + ' : ' + PZT[p] + ' = ' + g / PZT[p] + '.'; }

  GEN.pzkopf = function () {
    return shuffle(['h', 'h', 'h', 'f', 'f', 'k', 'k', 'w', 'a', 'a']).map(function (t) {
      var p = one([50, 25, 10, 1, 75]), g = pzK(p);
      if (t === 'h') return tgIn('Rechne im Kopf.', [pzW(p) + ' von ' + pzG(g) + ' = ' + nin(g * p / 100, 'sm') + ' €'], g * p / 100, pzWk(p, g));
      if (t === 'f') { p = Math.random() < .6 ? 10 * R(1, 9) : R(11, 98); return zuAsk('Wie viel Prozent sind gefärbt?', zuG(pzHf(p)), p, '%', p + ' von 100 Kästchen sind gefärbt. Das sind ' + pzW(p) + '.'); }
      if (t === 'k') { p = one([10, 25, 50, 75, 90]); var alle = shuffle([10, 25, 50, 75, 90].filter(function (z) { return z !== p; })).slice(0, 2); return tgM('Wie viel Prozent sind blau?', zuG(pzKr(p)), pzW(p), alle.map(pzW), { 10: 'Nur ein kleiner Teil ist blau: 10 %.', 25: 'Ein Viertel ist blau: 25 %.', 50: 'Die Hälfte ist blau: 50 %.', 75: 'Drei Viertel sind blau: 75 %.', 90: 'Nur ein kleiner Teil ist weiß: 90 % sind blau.' }[p], 3); }
      if (t === 'w') { p = one([50, 25, 10, 1, 75]); return tgM('Welcher Anteil ist gleich groß?', big(pzW(p), 'sm'), PZN[p], shuffle([50, 25, 10, 1, 75].filter(function (z) { return z !== p; })).slice(0, 2).map(function (z) { return PZN[z]; }), pzW(p) + (p === 1 ? ' ist ' : ' sind ') + PZN[p] + ' vom Ganzen.'); }
      p = one([50, 25, 10]); g = p === 10 ? 10 * R(1, 4) : p === 25 ? 4 * R(2, 10) : 2 * R(4, 20);
      return zuAsk('Ein voller Akku reicht ' + g + ' Stunden. Wie viele Stunden reicht er noch bei ' + pzW(p) + '?', '', g * p / 100, g * p / 100 === 1 ? 'Stunde' : 'Stunden', pzWk(p, g));
    });
  };

  GEN.pzwert = function () {
    var KP = [['Prozent', 'Personen'], ['Prozent', 'Preis in €'], ['Prozent', 'Karten'], ['Prozent', 'Meter']];
    return shuffle(['d', 'd', 'd', 'd', 'e', 'e', 'b', 'b', 's', 's']).map(function (t) {
      var g = 100 * R(2, 12), q = g / 100, p = one([5, 8, 12, 15, 20, 30, 35, 40, 45, 60, 70, 80]), w = q * p, W = '1 %: ' + fmt(g) + ' : 100 = ' + q + '. ' + pzW(p) + ': ' + q + ' · ' + p + ' = ' + fmt(w) + '.';
      if (t === 'd') { var k = one(KP); return { kind: 'inp', head: S('Rechne mit dem Dreisatz. Wie viel sind ' + pzW(p) + '?'), body: pzD(k, [100, g], q, p, w), ans: w, why: S(W) }; }
      if (t === 'e') { g = 100 * R(1, 60); return tgIn('Wie viel ist 1 %?', ['1' + PZP + ' von ' + pzG(g) + ' = ' + nin(g / 100, 'sm') + ' €'], g / 100, 'Teile durch 100: ' + fmt(g) + ' : 100 = ' + g / 100 + '.'); }
      if (t === 'b') {
        var i = R(0, 2), T = one(['Von ' + fmt(g) + ' Karten sind ' + pzW(p) + ' verkauft. Das sind ' + fmt(w) + ' Karten.', pzW(p) + ' von ' + fmt(g) + ' Gästen tanzen. Das sind ' + fmt(w) + ' Gäste.', 'Von ' + fmt(g) + ' Plätzen sind ' + pzW(p) + ' frei. Das sind ' + fmt(w) + ' Plätze.']), N = ['Grundwert', 'Prozentsatz', 'Prozentwert'];
        return tgM('Was ist ' + [fmt(g), pzW(p), fmt(w)][i] + '?', story(T), N[i], N, ['Das Ganze ist der Grundwert.', 'Die Zahl mit dem Zeichen % ist der Prozentsatz.', 'Der Teil vom Ganzen ist der Prozentwert.'][i]);
      }
      var s = one([['In der Aula sind ' + fmt(g) + ' Personen. ' + pzW(p) + ' davon tanzen. Wie viele Personen tanzen?', 'Personen'], ['Zum Spiel kommen ' + fmt(g) + ' Personen. ' + pzW(p) + ' davon sind Kinder. Wie viele Kinder sind es?', 'Kinder'], ['Eine Schule hat ' + fmt(g) + ' Jugendliche. ' + pzW(p) + ' davon kommen mit dem Bus. Wie viele sind das?', 'Jugendliche']]);
      return zuAsk(s[0], '', w, s[1], W);
    });
  };

  GEN.pzsatz = function () {
    var KS = [['Schüsse', 'Prozent'], ['Personen', 'Prozent'], ['Fragen', 'Prozent'], ['Spiele', 'Prozent']];
    return shuffle(['d', 'd', 'd', 'd', 'h', 'h', 'r', 'r', 's', 's']).map(function (t) {
      var g = one([4, 5, 10, 20, 25, 50]), a = R(2, g - 1), q = 100 / g, p = q * a, W = 'Eins: 100 : ' + g + ' = ' + q + '. Dann ' + q + ' · ' + a + ' = ' + p + '. Das sind ' + pzW(p) + '.';
      if (t === 'd') return { kind: 'inp', head: S('Rechne mit dem Dreisatz. Wie viel Prozent sind ' + a + ' von ' + g + '?'), body: pzD(one(KS), [g, 100], q, a, p), ans: p, why: S(W) };
      if (t === 'h') return tgIn('Wie viele sind es von 100? Wie viel Prozent sind das?', [a + ' von ' + g + ' = ' + nin(p, 'sm') + ' von 100', '= ' + nin(p, 'sm') + ' %'], p, 'Von ' + g + ' auf 100 rechnest du mal ' + q + ': ' + a + ' · ' + q + ' = ' + p + '.');
      if (t === 'r') { var f = Math.random() < .5 && a !== p, z = f ? (Math.random() < .5 ? a : (p + q <= 100 ? p + q : p - q)) : p; return rfItem(a + ' von ' + g + ' sind ' + pzW(z) + '.', f ? 'f' : 'r', a + ' : ' + g + ' · 100 = ' + p + '. Richtig sind ' + pzW(p) + '.'); }
      g = one([20, 25, 50]); a = R(4, g - 2); q = 100 / g; p = q * a; W = 'Eins: 100 : ' + g + ' = ' + q + '. Dann ' + q + ' · ' + a + ' = ' + p + '.';
      return zuAsk(one(['Lea schießt ' + g + ' Elfmeter und trifft ' + zz(a) + '. Wie viel Prozent sind das?', 'In einer Klasse sind ' + g + ' Jugendliche. ' + capz(zz(a)) + ' davon spielen ein Instrument. Wie viel Prozent sind das?', 'Von ' + g + ' Fragen sind ' + zz(a) + ' richtig beantwortet. Wie viel Prozent sind das?']), '', p, '%', W);
    });
  };

  GEN.pzrabatt = function () {
    var WA = ['Jacke', 'Hose', 'Tasche', 'Uhr'], RB = function () { var r = one([10, 20, 25, 30, 50]), g; do { g = 10 * R(2, 15); } while (g * r % 100); return [g, r, g * r / 100]; };
    return shuffle(['r', 'r', 'r', 'a', 'a', 'p', 'm', 'm', 's', 's']).map(function (t) {
      var x = RB(), g = x[0], r = x[1], w = x[2];
      if (t === 'r') return tgIn('Eine ' + one(WA) + ' kostet ' + pzG(g) + '. Es gibt ' + pzW(r) + ' Rabatt. Berechne den Rabatt und den neuen Preis.', ['Rabatt: ' + nin(w, 'sm') + ' €', 'neuer Preis: ' + nin(g - w, 'sm') + ' €'], g - w, 'Rabatt: ' + fmt(g) + ' : 100 · ' + r + ' = ' + w + '. Neuer Preis: ' + g + ' − ' + w + ' = ' + (g - w) + '.');
      if (t === 'a') {
        var y; do { y = RB(); } while (y[1] === r || y[0] - y[2] === g - w); var A = g - w, B = y[0] - y[2];
        return { head: S('Welcher Laden ist günstiger?'), body: zuCard(zuTab(['alter Preis', 'Rabatt'], [pzG(g), pzG(y[0])], [pzW(r), pzW(y[1])]).replace('<tr>', '<tr>' + zuCell('', 'l') + zuCell('Laden A', 'c') + zuCell('Laden B', 'c') + '</tr><tr>')), cols: 2, ans: A < B ? 'A' : 'B', choices: ['A', 'B'].map(function (z) { return { v: z, h: 'Laden ' + z }; }), why: S('Laden A: ' + g + ' − ' + w + ' = ' + A + PZE + '. Laden B: ' + y[0] + ' − ' + y[2] + ' = ' + B + PZE + '.') };
      }
      if (t === 'p') return zuAsk('Eine ' + one(WA) + ' kostet statt ' + pzG(g) + ' nur noch ' + pzG(g - w) + '. Wie viel Prozent Rabatt sind das?', '', r, '%', 'Rabatt: ' + g + ' − ' + (g - w) + ' = ' + w + PZE + '. Dann ' + w + ' : ' + g + ' · 100 = ' + r + '.');
      if (t === 'm') { r = one([19, 19, 7]); g = 100 * R(1, 6); w = g * r / 100; return tgIn('Ohne Steuer kostet ' + (r === 19 ? one(['ein Handy', 'ein Fahrrad', 'ein Fernseher']) : 'ein Paket Schulbücher') + ' ' + pzG(g) + '. Dazu kommen ' + pzW(r) + ' Mehrwertsteuer. Berechne die Steuer und den Endpreis.', ['Steuer: ' + nin(w, 'sm') + ' €', 'Endpreis: ' + nin(g + w, 'sm') + ' €'], g + w, 'Steuer: ' + g + ' : 100 · ' + r + ' = ' + w + '. Endpreis: ' + g + ' + ' + w + ' = ' + (g + w) + '.'); }
      var q = one([['Handy', 19], ['Brot', 7], ['T-Shirt', 19], ['Äpfel', 7], ['Roman', 7], ['Shampoo', 19], ['Fahrrad', 19], ['Nudeln', 7], ['Turnschuhe', 19], ['Milch', 7]]);
      return { head: S('Wie hoch ist die Mehrwertsteuer?'), body: big(S(q[0]), 'sm'), cols: 2, ans: pzW(q[1]), choices: [7, 19].map(function (z) { return { v: pzW(z), h: pzW(z) }; }), why: S(q[1] === 7 ? 'Bücher und die meisten Lebensmittel haben 7 %.' : 'Die meisten Waren haben 19 %.') };
    });
  };

  GEN.pzzins = function () {
    return shuffle(['d', 'd', 'd', 'd', 'b', 'b', 'w', 'w', 'g', 'g']).map(function (t) {
      var g = 100 * one([2, 3, 4, 5, 6, 8, 9, 10, 12, 15, 20, 30]), p = R(2, 6), q = g / 100, w = q * p;
      if (t === 'd') return { kind: 'inp', head: S('Berechne die Zinsen für ein Jahr. Der Zinssatz ist ' + pzW(p) + '.'), body: pzD(['Prozent', 'Geld in €'], [100, g], q, p, w), ans: w, why: S('1 %: ' + fmt(g) + ' : 100 = ' + q + '. ' + pzW(p) + ': ' + q + ' · ' + p + ' = ' + w + '.') };
      if (t === 'b') {
        var b = one([['Mila legt 200 € auf ihr Sparkonto.', 1], ['Herr Koch leiht sich Geld für ein Auto.', 0], ['Frau Yilmaz überzieht ihr Konto.', 0], ['Emre spart 500 € auf der Bank.', 1], ['Aylas Eltern leihen sich Geld für eine Küche.', 0], ['Ben lässt sein Geld ein Jahr auf dem Sparkonto.', 1]]);
        return tgM('Bekommt die Person Zinsen oder bezahlt sie Zinsen?', story(b[0]), b[1] ? 'bekommt Zinsen' : 'bezahlt Zinsen', ['bekommt Zinsen', 'bezahlt Zinsen'], b[1] ? 'Wer Geld spart, bekommt Zinsen.' : 'Wer sich Geld leiht, bezahlt Zinsen.', 2);
      }
      if (t === 'w') { var i = R(0, 2), N = ['Kapital', 'Zinssatz', 'Zinsen']; return tgM('Was ist ' + [pzG(g), pzW(p), pzG(w)][i] + '?', story('Lea spart ' + pzG(g) + '. Bei ' + pzW(p) + ' bekommt sie nach einem Jahr ' + pzG(w) + ' dazu.'), N[i], N, ['Das Geld auf dem Konto ist das Kapital.', 'Die Zahl mit dem Zeichen % ist der Zinssatz.', 'Das Geld, das dazukommt, sind die Zinsen.'][i]); }
      return tgIn('Ben spart ein Jahr lang ' + pzG(g) + '. Der Zinssatz ist ' + pzW(p) + '. Wie viel Geld hat er danach?', ['Zinsen: ' + nin(w, 'sm') + ' €', 'Geld nach einem Jahr: ' + nin(g + w, 'sm') + ' €'], g + w, 'Zinsen: ' + fmt(g) + ' : 100 · ' + p + ' = ' + w + '. Zusammen: ' + fmt(g) + ' + ' + w + ' = ' + (g + w) + '.');
    });
  };

  GEN.pzmonat = function () {
    return shuffle(['e', 'e', 'h', 'h', 'd', 'd', 'd', 'd', 's', 's']).map(function (t) {
      var m = R(1, 12), j = 12 * m, n = R(2, 11);
      if (t === 'e') return tgIn('Die Zinsen für ein Jahr sind bekannt. Wie viel ist es für einen Monat?', [pzG(j) + ' : 12 = ' + nin(m, 'sm') + ' €'], m, 'Ein Jahr hat zwölf Monate: ' + j + ' : 12 = ' + m + '.');
      if (t === 'h') { var v = Math.random() < .5; return zuAsk('In einem Jahr gibt es ' + pzG(j) + ' Zinsen. Wie viele Zinsen gibt es in einem ' + (v ? 'Vierteljahr' : 'halben Jahr') + '?', '', v ? j / 4 : j / 2, '€', v ? 'Ein Vierteljahr sind drei Monate. Teile durch 4: ' + j + ' : 4 = ' + j / 4 + '.' : 'Ein halbes Jahr sind sechs Monate. Teile durch 2: ' + j + ' : 2 = ' + j / 2 + '.'); }
      if (t === 'd') return { kind: 'inp', head: S('Berechne die Zinsen für ' + zz(n) + ' Monate.'), body: pzD(['Monate', 'Zinsen in €'], [12, j], m, n, m * n), ans: m * n, why: S('Ein Monat: ' + j + ' : 12 = ' + m + '. ' + capz(zz(n)) + ' Monate: ' + m + ' · ' + n + ' = ' + m * n + '.') };
      var q = one([[600, 4], [1200, 2], [1200, 3], [2400, 2], [900, 4], [1800, 4], [3000, 2], [2000, 6], [300, 4], [1200, 5]]), y = q[0] * q[1] / 100, k = y / 12;
      return tgIn('Mila spart ' + pzG(q[0]) + '. Der Zinssatz ist ' + pzW(q[1]) + '. Wie viele Zinsen bekommt sie nach ' + zz(n) + ' Monaten?', ['ein Jahr: ' + nin(y, 'sm') + ' €', 'ein Monat: ' + nin(k, 'sm') + ' €', S(zz(n) + ' Monate: ') + nin(k * n, 'sm') + ' €'], k * n, 'Jahr: ' + fmt(q[0]) + ' : 100 · ' + q[1] + ' = ' + y + '. Monat: ' + y + ' : 12 = ' + k + '. Dann ' + k + ' · ' + n + ' = ' + k * n + '.');
    });
  };
  TIP.pzkopf = S('50 % ist geteilt durch 2, 25 % ist geteilt durch 4, 10 % ist geteilt durch 10, 1 % ist geteilt durch 100.');
  TIP.pzwert = S('Das Ganze sind 100 %. Teile zuerst durch 100. Multipliziere dann mit dem Prozentsatz.');
  TIP.pzsatz = S('Das Ganze sind 100 %. Rechne zuerst auf eins, dann auf den Teil.');
  TIP.pzrabatt = S('Rabatt subtrahierst du vom Preis. Mehrwertsteuer addierst du zum Preis.');
  TIP.pzzins = S('Das Kapital sind 100 %. Teile durch 100. Multipliziere dann mit dem Zinssatz.');
  TIP.pzmonat = S('Teile die Zinsen für ein Jahr durch 12. Multipliziere dann mit der Zahl der Monate.');

  // ============================================================ Prozentrechnung (Jahrgang 7, lernzieldifferent, 28.12.2026)
  // Baut auf den Helfern aus „Prozent- und Zinsrechnung“ auf (pzHf, pzKr, pzD, pzW, pzG). Alle Ergebnisse sind ganze Zahlen bis 1 000.
  function prG(a, b) { return b ? prG(b, a % b) : a; }
  function prBr(z, n) { return '<span class="bru"><span>' + z + '</span><span>' + n + '</span></span>'; }
  function prKz(p) { var c = p < 10 ? '0' + p : String(p); return p === 100 ? '1' : '0,' + (p % 10 ? c : c.charAt(0)); }
  function prSt(L, nur) {   // Streifendiagramm: L = [[Name, Prozent], …]; nur = Prozentzahl, die als ? erscheint
    var x = 4, s = '', F = [ACL, '#fff', '#f6d98a', '#c9e3c0'];
    L.forEach(function (q, i) { var w = q[1] * 5; s += '<rect x="' + x + '" y="4" width="' + w + '" height="84" fill="' + F[i] + '" stroke="' + INK + '" stroke-width="3.5"/>' + tx(x + w / 2, 40, q[0], 22, INK, 700) + tx(x + w / 2, 70, i === nur ? '?' : pzW(q[1]), 21, INK, 600); x += w; });
    return '<svg class="gsv" viewBox="0 0 508 92" style="max-width:508px;margin:0 auto;letter-spacing:0">' + s + '</svg>';
  }
  function prAkku(p) {
    var s = '', i; for (i = 0; i < 10; i++) s += '<rect x="' + (12 + i * 25) + '" y="12" width="25" height="76" fill="' + (i < p / 10 ? AC : '#fff') + '" stroke="' + INK + '" stroke-width="1.6"/>';
    return '<svg class="gsv" viewBox="0 0 296 100" style="max-width:260px;margin:0 auto"><rect x="4" y="4" width="266" height="92" rx="14" fill="#fff" stroke="' + INK + '" stroke-width="4"/><rect x="272" y="32" width="18" height="36" rx="5" fill="' + INK + '"/>' + s + '</svg>';
  }
  function prMc(head, body, ans, wr, why, cols) { return tgM(head, body, ans, wr, why, cols); }
  function prAndere(p, L, n) { return shuffle(L.filter(function (z) { return z !== p; })).slice(0, n || 2); }
  var PRB = [[1, 2], [1, 4], [3, 4], [1, 5], [2, 5], [3, 5], [4, 5], [1, 10], [3, 10], [7, 10], [9, 10], [3, 20], [7, 20], [6, 25], [11, 25], [13, 50]];
  function prP(b) { return b[0] * 100 / b[1]; }
  function prHu(b) { var k = 100 / b[1]; return 'Mache Hundertstel: ' + b[0] + ' · ' + k + ' = ' + prP(b) + ' und ' + b[1] + ' · ' + k + ' = 100. Das sind ' + pzW(prP(b)) + '.'; }

  GEN.prfeld = function () {
    return shuffle(['f', 'f', 'f', 'a', 'a', 'e', 'e', 'e', 'r', 'r']).map(function (t) {
      var p = Math.random() < .5 ? 10 * R(1, 9) : R(2, 98);
      if (t === 'f') return zuAsk('Wie viel Prozent sind blau?', zuG(pzHf(p)), p, '%', p + ' von 100 Kästchen sind blau. Das sind ' + pzW(p) + '.');
      if (t === 'a') { p = 10 * R(1, 9); return zuAsk('Wie voll ist der Akku?', zuG(prAkku(p)), p, '%', 'Jedes Feld steht für 10' + PZP + '. ' + (p === 10 ? 'Ein Feld ist' : capz(zz(p / 10)) + ' Felder sind') + ' voll: ' + pzW(p) + '.'); }
      if (t === 'e') { var s = one([['Der Film ist zu ' + pzW(p) + ' geladen. Wie viel Prozent fehlen noch?'], [pzW(p) + ' der Karten sind verkauft. Wie viel Prozent sind noch frei?'], ['Lea hat ' + pzW(p) + ' der Seiten gelesen. Wie viel Prozent fehlen noch?']]); return zuAsk(s[0], '', 100 - p, '%', 'Das Ganze sind 100' + PZP + ': 100 − ' + p + ' = ' + (100 - p) + '.'); }
      var q = one([['50' + PZP + ' sind die Hälfte.', 'r', ''], ['100' + PZP + ' sind das Ganze.', 'r', ''], ['1' + PZP + ' ist das Ganze.', 'f', 'Das Ganze sind 100' + PZP + '.'], ['100' + PZP + ' sind die Hälfte.', 'f', 'Die Hälfte sind 50' + PZP + '.'], ['30 von 100 sind 30' + PZP + '.', 'r', ''], ['5 von 100 sind 50' + PZP + '.', 'f', '5 von 100 sind 5' + PZP + '.'], ['75' + PZP + ' sind mehr als die Hälfte.', 'r', 'Die Hälfte sind 50' + PZP + '.']]);
      return rfItem(q[0], q[1], q[2]);
    });
  };

  GEN.prbruch = function () {
    return shuffle(['b', 'b', 'b', 'k', 'k', 'g', 'g', 'm', 'm', 'v']).map(function (t) {
      var b = one(PRB), p = prP(b);
      if (t === 'b') return zuAsk('Wie viel Prozent sind das?', big(prBr(b[0], b[1])), p, '%', prHu(b));
      if (t === 'k') { p = Math.random() < .4 ? 10 * R(1, 9) : R(1, 99); return zuAsk('Schreibe die Kommazahl in Prozent.', big(prKz(p)), p, '%', prKz(p) + ' sind ' + p + ' Hundertstel. Das sind ' + pzW(p) + '.'); }
      if (t === 'g') { p = one([10, 25, 50, 75, 90]); return prMc('Wie viel Prozent sind blau?', zuG(pzKr(p)), pzW(p), prAndere(p, [10, 25, 50, 75, 90]).map(pzW), 'Ein halber Kreis sind 50' + PZP + ', ein Viertel sind 25' + PZP + '. Hier sind es ' + pzW(p) + '.', 3); }
      if (t === 'm') { b = one([[1, 2], [1, 4], [3, 4], [1, 5], [1, 10]]); p = prP(b); return { head: S('Welcher Bruch passt?'), body: big(pzW(p), 'sm'), cols: 3, ans: b.join('/'), choices: shuffle([b].concat(shuffle([[1, 2], [1, 4], [3, 4], [1, 5], [1, 10]].filter(function (z) { return prP(z) !== p; })).slice(0, 2))).map(function (z) { return { v: z.join('/'), h: prBr(z[0], z[1]) }; }), why: S(pzW(p) + ' sind ' + { 50: 'die Hälfte', 25: 'ein Viertel', 75: 'drei Viertel', 20: 'ein Fünftel', 10: 'ein Zehntel' }[p] + '.') }; }
      p = R(2, 9); return prMc('Welche Kommazahl passt?', big(pzW(p), 'sm'), prKz(p), [prKz(10 * p), p + ',0'], pzW(p) + ' sind ' + p + ' Hundertstel: ' + prKz(p) + '.', 3);
    });
  };

  GEN.prvergl = function () {
    return shuffle(['h', 'h', 'h', 'h', 'g', 'g', 'g', 'g', 'r', 'r']).map(function (t) {
      var X = function () { var g = one([5, 10, 20, 25, 50]), a = R(1, g - 1); return [a, g, a * 100 / g]; }, x = X(), y;
      if (t === 'h') { var k = 100 / x[1]; return tgIn('Rechne auf 100 um.', [x[0] + ' von ' + x[1] + ' = ' + nin(x[2], 'sm') + ' von 100', '= ' + nin(x[2], 'sm') + ' %'], x[2], 'Von ' + x[1] + ' auf 100 rechnest du mal ' + k + ': ' + x[0] + ' · ' + k + ' = ' + x[2] + '.'); }
      do { y = X(); } while (y[1] === x[1] || y[2] === x[2]);
      if (t === 'g') {
        var N = one([['Klasse 7a', 'Klasse 7b', 'kommen mit dem Bus'], ['Team Blau', 'Team Rot', 'treffen das Tor'], ['Montag', 'Freitag', 'sind pünktlich']]);
        return { head: S('Wo ist der Anteil größer?'), body: '<div class="card story">' + S(N[0] + ': ' + x[0] + ' von ' + x[1] + ' ' + N[2] + '.') + '<br>' + S(N[1] + ': ' + y[0] + ' von ' + y[1] + ' ' + N[2] + '.') + '</div>', cols: 1, ans: x[2] > y[2] ? 'A' : 'B', choices: [{ v: 'A', h: S(N[0]) }, { v: 'B', h: S(N[1]) }], why: S(x[0] + ' von ' + x[1] + ' sind ' + pzW(x[2]) + '. ' + y[0] + ' von ' + y[1] + ' sind ' + pzW(y[2]) + '.') };
      }
      var f = Math.random() < .5, g = x[2] > y[2] ? [x, y] : [y, x]; if (f) g.reverse();
      return rfItem(g[0][0] + ' von ' + g[0][1] + ' ist ein größerer Anteil als ' + g[1][0] + ' von ' + g[1][1] + '.', f ? 'f' : 'r', pzW(g[0][2]) + ' und ' + pzW(g[1][2]) + '.');
    });
  };

  GEN.prdiag = function () {
    var D = [[['Bus', 45], ['Rad', 25], ['zu Fuß', 30]], [['Fußball', 40], ['Tanzen', 35], ['Judo', 25]], [['Pizza', 35], ['Nudeln', 30], ['Döner', 20], ['Salat', 15]], [['Handy', 50], ['Radio', 30], ['Laptop', 20]], [['Rock', 40], ['Pop', 30], ['Rap', 30]], [['Kino', 45], ['Bad', 35], ['Zoo', 20]], [['ja', 60], ['nein', 25], ['egal', 15]]];
    return shuffle(['l', 'l', 'l', 's', 's', 's', 'f', 'f', 'f', 'k']).map(function (t) {
      var L = shuffle(one(D)), i = R(0, L.length - 1), j = (i + 1) % L.length;
      if (t === 'l') return zuAsk('Wie viel Prozent hat „' + L[i][0] + '“?', zuG(prSt(L)), L[i][1], '%', 'Im Feld „' + L[i][0] + '“ steht ' + pzW(L[i][1]) + '.');
      if (t === 's') return zuAsk('Wie viel Prozent haben „' + L[i][0] + '“ und „' + L[j][0] + '“ zusammen?', zuG(prSt(L)), L[i][1] + L[j][1], '%', L[i][1] + ' + ' + L[j][1] + ' = ' + (L[i][1] + L[j][1]) + '.');
      if (t === 'f') return zuAsk('Eine Prozentzahl fehlt. Berechne sie.', zuG(prSt(L, i)), L[i][1], '%', 'Alle Felder zusammen sind 100' + PZP + ': 100 − ' + (100 - L[i][1]) + ' = ' + L[i][1] + '.');
      var p = one([25, 50, 75, 90]);
      return prMc('Welcher Satz passt zum blauen Teil?', zuG(pzKr(p)), { 25: 'Ein Viertel ist da.', 50: 'Die Hälfte ist da.', 75: 'Drei Viertel sind da.', 90: 'Fast alle sind da.' }[p], prAndere(p, [25, 50, 75, 90]).map(function (z) { return { 25: 'Ein Viertel ist da.', 50: 'Die Hälfte ist da.', 75: 'Drei Viertel sind da.', 90: 'Fast alle sind da.' }[z]; }), 'Der blaue Teil sind ' + pzW(p) + '.');
    });
  };

  var PRT = { 50: 2, 25: 4, 20: 5, 10: 10, 1: 100 }, PRF = { 50: 2, 25: 4, 20: 5, 10: 10, 5: 20, 1: 100 };
  function prK(p) { return p === 1 ? 100 * R(1, 9) : p === 10 ? 10 * R(2, 30) : p === 50 ? 2 * R(5, 50) : p === 20 ? 5 * R(2, 20) : 4 * R(2, 25); }
  GEN.prkopf = function () {
    return shuffle(['h', 'h', 'h', 'h', 'z', 'z', 'z', 'd', 'd', 'm']).map(function (t) {
      var p = one([50, 25, 20, 10, 1]), g = prK(p), w = g / PRT[p], W = pzW(p) + ': geteilt durch ' + PRT[p] + '. ' + g + ' : ' + PRT[p] + ' = ' + w + '.';
      if (t === 'h') return tgIn('Rechne im Kopf.', [pzW(p) + ' von ' + pzG(g) + ' = ' + nin(w, 'sm') + ' €'], w, W);
      if (t === 'z') { var n = one([[30, 10], [40, 10], [60, 10], [70, 10], [90, 10], [75, 25]]); g = n[1] === 10 ? 10 * R(2, 20) : 4 * R(2, 20); w = g * n[1] / 100; return tgIn('Wie viel sind ' + pzW(n[0]) + ' von ' + pzG(g) + '? Rechne in zwei Schritten.', [pzW(n[1]) + ' = ' + nin(w, 'sm') + ' €', pzW(n[0]) + ' = ' + nin(g * n[0] / 100, 'sm') + ' €'], g * n[0] / 100, pzW(n[1]) + ' sind ' + pzG(w) + '. Dann mal ' + n[0] / n[1] + ': ' + g * n[0] / 100 + PZE + '.'); }
      if (t === 'd') { p = one([50, 25, 20, 10]); g = p === 50 ? 2 * R(2, 20) : p === 25 ? 4 * R(1, 15) : p === 20 ? 5 * R(1, 12) : 10 * R(1, 9); w = g / PRT[p]; return zuAsk(one(['Ein Parfüm', 'Ein Rucksack', 'Eine Kappe', 'Ein Duschset']) + ' kostet ' + pzG(g) + '. Es gibt ' + pzW(p) + ' Rabatt. Wie viel Euro sparst du?', '', w, '€', pzW(p) + ': geteilt durch ' + PRT[p] + '. ' + g + ' : ' + PRT[p] + ' = ' + w + '.'); }
      var q; do { q = one([50, 25, 20, 10, 1]); } while (q === p); var h; do { h = prK(q); } while (h / PRT[q] === w);
      var a = pzW(p) + ' von ' + pzG(g), b = pzW(q) + ' von ' + pzG(h), v = h / PRT[q];
      return prMc('Was ist mehr?', '', w > v ? a : b, [a, b], a + ' sind ' + pzG(w) + '. ' + b + ' sind ' + pzG(v) + '.');
    });
  };

  GEN.prwert = function () {
    var KP = [['Prozent', 'Personen'], ['Prozent', 'Euro'], ['Prozent', 'Meter']];
    return shuffle(['d', 'd', 'd', 'd', 'd', 'e', 'e', 'r', 's', 's']).map(function (t) {
      var g = 100 * R(1, 9), q = g / 100, p = one([4, 5, 7, 8, 12, 15, 20, 30, 35, 40, 45, 60, 70]), w = q * p, W = '1' + PZP + ': ' + g + ' : 100 = ' + q + '. ' + pzW(p) + ': ' + q + ' · ' + p + ' = ' + w + '.';
      if (t === 'd') return { kind: 'inp', head: S('Rechne mit dem Dreisatz. Wie viel sind ' + pzW(p) + '?'), body: pzD(one(KP), [100, g], q, p, w), ans: w, why: S(W) };
      if (t === 'e') { g = 100 * R(1, 10); return tgIn('Wie viel ist 1 %?', ['1' + PZP + ' von ' + pzG(g) + ' = ' + nin(g / 100, 'sm') + ' €'], g / 100, 'Teile durch 100: ' + fmt(g) + ' : 100 = ' + g / 100 + '.'); }
      if (t === 'r') { var f = Math.random() < .5; return rfItem(pzW(p) + ' von ' + pzG(g) + ' sind ' + pzG(f ? w + q : w) + '.', f ? 'f' : 'r', W); }
      var s = one([['Eine Jacke kostet ' + pzG(g) + '. Es gibt ' + pzW(p) + ' Rabatt. Wie viel Euro Rabatt sind das?', '€'], ['Zum Turnier kommen ' + g + ' Personen. ' + pzW(p) + ' davon sind Jugendliche. Wie viele Jugendliche sind es?', 'Jugendliche'], ['Im Regal stehen ' + g + ' Flaschen Shampoo. ' + pzW(p) + ' davon sind ohne Duftstoffe. Wie viele Flaschen sind das?', 'Flaschen']]);
      return zuAsk(s[0], '', w, s[1], W);
    });
  };

  GEN.prsatz = function () {
    var KS = [['Würfe', 'Prozent'], ['Personen', 'Prozent'], ['Fragen', 'Prozent']];
    return shuffle(['d', 'd', 'd', 'd', 'k', 'k', 'k', 'r', 's', 's']).map(function (t) {
      var g = one([5, 10, 20, 25, 50]), a = R(2, g - 1), q = 100 / g, p = q * a, W = 'Eins: 100 : ' + g + ' = ' + q + '. Dann ' + q + ' · ' + a + ' = ' + p + '. Das sind ' + pzW(p) + '.';
      if (t === 'd') return { kind: 'inp', head: S('Rechne mit dem Dreisatz. Wie viel Prozent sind ' + a + ' von ' + g + '?'), body: pzD(one(KS), [g, 100], q, a, p), ans: p, why: S(W) };
      if (t === 'k') { var z = one([[50, 2, 'die Hälfte'], [25, 4, 'ein Viertel'], [20, 5, 'ein Fünftel'], [10, 10, 'ein Zehntel']]), n = R(2, 9); return tgIn('Wie viel Prozent sind das? Rechne im Kopf.', [n + ' von ' + n * z[1] + ' = ' + nin(z[0], 'sm') + ' %'], z[0], n + ' ist ' + z[2] + ' von ' + n * z[1] + '. Das sind ' + pzW(z[0]) + '.'); }
      if (t === 'r') { var f = Math.random() < .5; return rfItem(a + ' von ' + g + ' sind ' + pzW(f ? p - q : p) + '.', f ? 'f' : 'r', W); }
      var kl = Math.random() < .5; g = kl ? one([20, 25]) : one([20, 25, 50]); a = R(4, g - 2); q = 100 / g; p = q * a;
      return zuAsk(kl ? 'In einer Klasse sind ' + g + ' Jugendliche. ' + capz(zz(a)) + ' davon spielen ein Instrument. Wie viel Prozent sind das?' : 'Amina wirft ' + g + '-mal auf den Korb und trifft ' + a + '-mal. Wie viel Prozent sind das?', '', p, '%', 'Eins: 100 : ' + g + ' = ' + q + '. Dann ' + q + ' · ' + a + ' = ' + p + '.');
    });
  };

  GEN.prgrund = function () {
    return shuffle(['k', 'k', 'k', 'p', 'p', 'p', 'b', 'b', 's', 's']).map(function (t) {
      var p = one([50, 25, 20, 10, 10, 1]), f = PRF[p], w = p === 1 ? R(2, 9) : p === 50 ? R(6, 90) : R(3, 24), g = w * f, W = 'Von ' + pzW(p) + ' auf 100' + PZP + ' rechnest du mal ' + f + ': ' + w + ' · ' + f + ' = ' + g + '.';
      if (t === 'k') return tgIn('Wie viel sind 100 %?', [pzW(p) + (p === 1 ? ' ist ' : ' sind ') + pzG(w) + '.', '100' + PZP + ' sind ' + nin(g, 'sm') + ' €.'], g, W);
      if (t === 'p') return { kind: 'inp', head: S('Rechne auf 100 %.'), body: zuDs(one([['Prozent', 'Euro'], ['Prozent', 'Personen'], ['Prozent', 'Meter']]), [[p, w], [100, nin(g, 'sm')]], [zuOp('· ' + f)]), ans: g, why: S(W) };
      if (t === 'b') { p = one([10, 20, 25, 50]); f = PRF[p]; w = R(3, 12); g = w * f; var i = R(0, 2), N = ['Grundwert', 'Prozentsatz', 'Prozentwert'], T = one([pzW(p) + ' von ' + pzG(g) + ' sind ' + pzG(w) + '.', 'Eine Hose kostet ' + pzG(g) + '. Es gibt ' + pzW(p) + ' Rabatt. Das sind ' + pzG(w) + '.']); return tgM('Was ist ' + [pzG(g), pzW(p), pzG(w)][i] + '?', story(T), N[i], N, ['Das Ganze ist der Grundwert.', 'Die Zahl mit dem Zeichen % ist der Prozentsatz.', 'Der Teil vom Ganzen ist der Prozentwert.'][i]); }
      p = one([50, 25, 20, 10]); f = PRF[p]; w = R(4, 25); g = w * f; W = 'Von ' + pzW(p) + ' auf 100' + PZP + ' rechnest du mal ' + f + ': ' + w + ' · ' + f + ' = ' + g + '.';
      return zuAsk(one(['Ben hat ' + pzG(w) + ' für ein Skateboard gespart. Das sind ' + pzW(p) + ' vom Preis. Wie viel kostet das Skateboard?', 'Mila hat ' + pzG(w) + ' für Kopfhörer gespart. Das sind ' + pzW(p) + ' vom Preis. Wie viel kosten die Kopfhörer?']), '', g, '€', W);
    });
  };
  TIP.prfeld = S('Eine volle Reihe sind 10 %. Das Ganze sind 100 %.');
  TIP.prbruch = S('Mache zuerst Hundertstel. Ein Hundertstel ist 1 %.');
  TIP.prvergl = S('Rechne beide Anteile auf 100 um. Dann kannst du sie vergleichen.');
  TIP.prdiag = S('Alle Felder zusammen sind 100 %.');
  TIP.prkopf = S('50 %: geteilt durch 2. 25 %: geteilt durch 4. 20 %: geteilt durch 5. 10 %: geteilt durch 10. 1 %: geteilt durch 100.');
  TIP.prwert = S('Das Ganze sind 100 %. Rechne zuerst auf 1 %, dann auf den Prozentsatz.');
  TIP.prsatz = S('Das Ganze sind 100 %. Rechne zuerst auf eins, dann auf den Teil.');
  TIP.prgrund = S('50 %: mal 2. 25 %: mal 4. 20 %: mal 5. 10 %: mal 10. 1 %: mal 100.');

  // ============================================================ Daten und Diagramme (Jahrgang 7, lernzieldifferent, 28.12.2026)
  // Strichlisten, Säulendiagramme (auch mit abgeschnittener Hochachse), Mittelwert und Spannweite. Alle Ergebnisse sind ganze Zahlen.
  function ddStr(n, h) {
    var s = '', x = 4, i;
    for (i = 1; i <= n; i++) { if (i % 5) { s += ln(x, 4, x, 46, INK, 4); x += 12; } else { s += ln(x - 52, 38, x - 4, 12, INK, 4); x += 10; } }
    return '<svg class="gsv" viewBox="0 0 ' + Math.max(x, 12) + ' 50" style="height:' + (h || 46) + 'px;width:auto;max-width:100%;margin:0 auto;letter-spacing:0">' + s + '</svg>';
  }
  function ddSa(L, st, n, ab, mw) {   // L = [[Name, Wert], …], st = Wert je Strich, n = Zahl der Striche, ab = Anfang der Hochachse, mw = größte Breite
    var U = 200 / n, x0 = 62, y0 = 222, B = L.length > 3 ? 76 : 84, W = x0 + L.length * B + 24, s = '', j, y;
    ab = ab || 0;
    for (j = 0; j <= n; j++) { y = y0 - j * U; s += ln(x0, y, W - 12, y, '#cfcfcf', 1.6) + ln(x0 - 7, y, x0, y, INK, 3) + tx(x0 - 13, y + 7, fmt(ab + j * st), 19, INK, 600, 'end'); }
    L.forEach(function (q, i) { var hh = (q[1] - ab) / st * U; s += '<rect x="' + (x0 + 16 + i * B) + '" y="' + (y0 - hh).toFixed(1) + '" width="' + (B - 28) + '" height="' + hh.toFixed(1) + '" fill="' + AC + '" stroke="' + INK + '" stroke-width="3"/>' + tx(x0 + 2 + i * B + B / 2, y0 + 25, q[0], 18, INK, 600); });
    s += ln(x0, y0, W - 8, y0, INK, 3.5) + ln(x0, y0, x0, 6, INK, 3.5) + pg([[x0 - 6, 14], [x0 + 6, 14], [x0, 2]], INK, 1, INK);
    return '<svg class="gsv" viewBox="0 0 ' + W + ' 256" style="max-width:' + (mw || 440) + 'px;margin:0 auto;letter-spacing:0">' + s + '</svg>';
  }
  function ddTab(k, L) { return zuCard('<table style="border-collapse:collapse;margin:0 auto;font-size:1.05rem">' + '<tr>' + zuCell(k[0], 'l') + zuCell(k[1], true, '80px') + '</tr>' + L.map(function (q) { return '<tr>' + zuCell(q[0], 'l') + zuCell(q[1]) + '</tr>'; }).join('') + '</table>'); }
  function ddSum(a) { return a.reduce(function (x, y) { return x + y; }, 0); }
  function ddW(L) { return L.map(function (q) { return q[1]; }); }
  var DDN = [['Pop', 'Rap', 'Rock', 'Metal'], ['Bus', 'Rad', 'zu Fuß', 'Auto'], ['Kino', 'Bad', 'Zoo', 'Sport'], ['Pizza', 'Nudeln', 'Döner', 'Salat'], ['Mo', 'Di', 'Mi', 'Do']];
  function ddL(st, n, k) {   // k verschiedene Werte auf den Strichen (oder bei geradem Strichwert in der Mitte)
    var N = one(DDN).slice(0, k || 4), V = shuffle(Array.from({ length: n }, function (_, i) { return (i + 1) * st; })).slice(0, N.length);
    return N.map(function (x, i) { return [x, V[i]]; });
  }

  GEN.ddstrich = function () {
    return shuffle(['z', 'z', 'z', 'w', 'w', 'w', 's', 's', 'u', 'u']).map(function (t) {
      var n = R(6, 24), b = Math.floor(n / 5), r = n % 5, W = (b === 1 ? 'Ein' : capz(zz(b))) + (b === 1 ? ' Bündel ist ' : ' Bündel sind ') + 5 * b + (r ? '. Dazu ' + (r === 1 ? 'kommt ein Strich' : 'kommen ' + zz(r) + ' Striche') + ': ' + n + '.' : '.');
      if (t === 'z') return zuAsk('Wie viele Striche sind es?', zuG(ddStr(n)), n, '', W);
      if (t === 'w') { var L = shuffle(uniq([n - 1, n + 1, n + 5, n - 5].filter(function (x) { return x > 2; }))).slice(0, 2); return { head: S('Welche Strichliste zeigt ' + n + '?'), body: '', cols: 1, ans: n, choices: shuffle([n].concat(L)).map(function (x) { return { v: x, h: ddStr(x, 34) }; }), why: S(W) }; }
      var N = one(DDN).slice(0, 3), V = [R(5, 12), R(4, 9), R(2, 6)], T = N.map(function (x, i) { return [x, ddStr(V[i], 28)]; });
      if (t === 's') return zuAsk('Wie viele Antworten sind es zusammen?', ddTab(['Antwort', 'Striche'], T), ddSum(V), '', V.join(' + ') + ' = ' + ddSum(V) + '.');
      var i = R(0, 2); return zuAsk('Wie oft wurde „' + N[i] + '“ genannt?', ddTab(['Antwort', 'Striche'], T), V[i], '-mal', 'Zähle zuerst die Bündel mit fünf Strichen. Es sind ' + V[i] + '.');
    });
  };

  GEN.ddlesen = function () {
    return shuffle(['l', 'l', 'l', 'l', 'd', 'd', 'm', 'm', 's', 's']).map(function (t) {
      var st = one([1, 2, 2, 5, 10]), n = st === 1 ? 8 : R(5, 6), L = ddL(st, n), G = zuG(ddSa(L, st, n)), i = R(0, 3), j = (i + 1) % 4, a = L[i], b = L[j];
      if (t === 'l') { if (st % 2 === 0 && a[1] > st && Math.random() < .5) { a[1] -= st / 2; G = zuG(ddSa(L, st, n)); return zuAsk('Welche Zahl gehört zu „' + a[0] + '“?', G, a[1], '', 'Die Säule endet in der Mitte zwischen ' + (a[1] - st / 2) + ' und ' + (a[1] + st / 2) + ': ' + a[1] + '.'); } return zuAsk('Welche Zahl gehört zu „' + a[0] + '“?', G, a[1], '', 'Gehe vom oberen Rand der Säule nach links. Dort steht ' + a[1] + '.'); }
      if (t === 'd') { if (a[1] < b[1]) { var c = a; a = b; b = c; } return zuAsk('Wie groß ist der Unterschied zwischen „' + a[0] + '“ und „' + b[0] + '“?', G, a[1] - b[1], '', a[1] + ' − ' + b[1] + ' = ' + (a[1] - b[1]) + '.'); }
      if (t === 'm') { var f = Math.random() < .5, X = L.slice().sort(function (x, y) { return f ? y[1] - x[1] : x[1] - y[1]; }); return { head: S(f ? 'Welche Säule zeigt den größten Wert?' : 'Welche Säule zeigt den kleinsten Wert?'), body: G, cols: 2, ans: X[0][0], choices: L.map(function (q) { return { v: q[0], h: q[0] }; }), why: S('„' + X[0][0] + '“ hat die ' + (f ? 'höchste' : 'niedrigste') + ' Säule: ' + X[0][1] + '.') }; }
      return zuAsk('Wie viel sind „' + a[0] + '“ und „' + b[0] + '“ zusammen?', G, a[1] + b[1], '', a[1] + ' + ' + b[1] + ' = ' + (a[1] + b[1]) + '.');
    });
  };

  GEN.ddzeichnen = function () {
    return shuffle(['k', 'k', 'k', 'e', 'e', 'e', 'f', 'f', 'p', 'p']).map(function (t) {
      if (t === 'k') { var w = one([2, 5, 10]), q = R(2, 9); return zuAsk('Ein Kästchen ist ' + w + ' wert. Wie viele Kästchen hoch ist die Säule für ' + w * q + '?', '', q, 'Kästchen', w * q + ' : ' + w + ' = ' + q + '.'); }
      if (t === 'e') {
        var s = one([1, 2, 10]), V = s === 1 ? [R(7, 10), R(1, 6), R(2, 6), R(1, 5)] : s === 2 ? [R(14, 20), R(4, 12), R(6, 12), R(3, 9)] : [10 * R(7, 10), 5 * R(3, 12), 5 * R(4, 12), 5 * R(3, 9)], mx = V[0];
        return tgM('Die Hochachse hat zehn Striche. Wie viel soll jeder Strich wert sein?', big(shuffle(V.slice()).join('; '), 'sm'), String(s), ['1', '2', '10'], 'Die größte Zahl ist ' + mx + '. Mit ' + (s === 1 ? 'eins' : zz(s)) + ' je Strich geht die Achse bis ' + 10 * s + '. Das passt gut.', 3);
      }
      var st = one([1, 2, 5]), n = 6, L = ddL(st, n, 3), i = R(0, 2), alt = L[i][1], neu;
      if (t === 'f') {
        do { neu = st * R(1, 6); } while (neu === alt); var D = L.map(function (x, k) { return [x[0], k === i ? neu : x[1]]; });
        return { head: S('Eine Säule ist falsch gezeichnet. Welche?'), body: ddTab(['Antwort', 'Anzahl'], L) + zuG(ddSa(D, st, n, 0, 330)), cols: 3, ans: L[i][0], choices: L.map(function (x) { return { v: x[0], h: x[0] }; }), why: S('In der Tabelle steht bei „' + L[i][0] + '“ ' + alt + '. Die Säule zeigt aber ' + neu + '.') };
      }
      var P = L.map(function (x, k) { return [x[0], L[(k + 1) % 3][1]]; }), A = [['r', L], ['f', P]];
      return { head: S('Welches Diagramm passt zur Tabelle?'), body: ddTab(['Antwort', 'Anzahl'], L), cols: 1, ans: 'r', choices: shuffle(A).map(function (x) { return { v: x[0], h: ddSa(x[1], st, n, 0, 250) }; }), why: S('Die Säulen enden bei ' + ddW(L).join(', ') + '.') };
    });
  };

  GEN.ddprozent = function () {
    return shuffle(['r', 'r', 'r', 'r', 's', 's', 'k', 'k', 'v', 'v']).map(function (t) {
      var X = function () { var g = one([10, 20, 25, 40, 50, 200]), k = g === 40 ? 2 : g === 200 ? 10 : 1, a = k * R(1, g / k - 1); return g === 40 && a * 100 % 40 ? X() : [a, g, a * 100 / g]; }, x = X(), y;
      if (t === 'r') return tgIn('Berechne den Anteil in Prozent. Du darfst den Taschenrechner nehmen.', [x[0] + ' von ' + x[1] + ' = ' + nin(x[2], 'sm') + ' %'], x[2], x[0] + ' : ' + x[1] + ' · 100 = ' + x[2] + '.');
      if (t === 's') { var q = one([['Jugendliche wurden gefragt.', 'hören gern Rap'], ['Jugendliche wurden gefragt.', 'kommen mit dem Bus'], ['Jugendliche wurden gefragt.', 'sind in einem Sportverein']]); return zuAsk(x[1] + ' ' + q[0] + ' Davon ' + q[1] + ': ' + x[0] + '. Wie viel Prozent sind das?', '', x[2], '%', x[0] + ' : ' + x[1] + ' · 100 = ' + x[2] + '.'); }
      if (t === 'k') { var D = shuffle(one([[['Bus', 45], ['Rad', 25], ['zu Fuß', 30]], [['Rap', 40], ['Pop', 35], ['Rock', 25]], [['ja', 60], ['nein', 25], ['egal', 15]]])), i = R(0, 2); return zuAsk('Eine Prozentzahl fehlt. Berechne sie.', zuG(prSt(D, i)), D[i][1], '%', 'Alle Anteile zusammen sind 100' + PZP + ': 100 − ' + (100 - D[i][1]) + ' = ' + D[i][1] + '.'); }
      do { y = X(); } while (y[1] === x[1] || y[2] === x[2]);
      return { head: S('Wer trifft sicherer?'), body: '<div class="card story">' + S('Lea trifft ' + x[0] + ' von ' + x[1] + ' Würfen.') + '<br>' + S('Noah trifft ' + y[0] + ' von ' + y[1] + ' Würfen.') + '</div>', cols: 2, ans: x[2] > y[2] ? 'Lea' : 'Noah', choices: [{ v: 'Lea', h: 'Lea' }, { v: 'Noah', h: 'Noah' }], why: S('Lea: ' + pzW(x[2]) + '. Noah: ' + pzW(y[2]) + '.') };
    });
  };

  function ddM(k, lo, hi, f) { var a, s; f = f || 1; do { a = Array.from({ length: k }, function () { return f * R(lo, hi); }); s = ddSum(a); } while (s % (k * f) || uniq(a).length < k); return a; }
  GEN.ddmittel = function () {
    return shuffle(['s', 's', 's', 'm', 'm', 'm', 'm', 'r', 't', 't']).map(function (t) {
      var k = one([3, 4, 5]), a = ddM(k, 2, 15), s = ddSum(a), m = s / k, mx = Math.max.apply(null, a), mn = Math.min.apply(null, a), W = 'Summe: ' + a.join(' + ') + ' = ' + s + '. Es sind ' + zz(k) + ' Werte: ' + s + ' : ' + k + ' = ' + m + '.';
      if (t === 's') { a = ddM(4, 5, 40); mx = Math.max.apply(null, a); mn = Math.min.apply(null, a); return zuAsk('Berechne die Spannweite.', big(a.join('; '), 'sm'), mx - mn, '', 'Größter Wert − kleinster Wert: ' + mx + ' − ' + mn + ' = ' + (mx - mn) + '.'); }
      if (t === 'm') return tgIn('Berechne den Mittelwert von ' + a.slice(0, -1).join(', ') + ' und ' + a[k - 1] + '.', ['Summe: ' + nin(s, 'sm'), 'Mittelwert: ' + nin(s, 'sm') + ' : ' + nin(k, 'sm') + ' = ' + nin(m, 'sm')], m, W);
      if (t === 'r') { var q = one([['Der Mittelwert ist immer der größte Wert.', 'f', 'Der Mittelwert liegt zwischen dem kleinsten und dem größten Wert.'], ['Spannweite heißt: größter Wert − kleinster Wert.', 'r', ''], ['Sind alle Werte gleich, ist die Spannweite 0.', 'r', ''], ['Bei vier Werten teilst du die Summe durch drei.', 'f', 'Teile durch die Anzahl der Werte, also durch vier.'], ['Der Mittelwert heißt auch Durchschnitt.', 'r', '']]); return rfItem(q[0], q[1], q[2]); }
      a = ddM(4, 3, 14, 10); s = ddSum(a); var Z = a.slice(0, 3).join(', ') + ' und ' + a[3];
      return zuAsk(one(['Ben war an vier Tagen am Handy: ' + Z + ' Minuten.', 'Mila trainiert an vier Tagen: ' + Z + ' Minuten.']) + ' Wie viele Minuten sind das im Mittel?', '', s / 4, 'min', 'Summe: ' + s + '. Dann ' + s + ' : 4 = ' + s / 4 + '.');
    });
  };

  GEN.ddpruef = function () {
    return shuffle(['n', 'n', 'n', 'u', 'u', 'u', 't', 't', 't', 'w']).map(function (t) {
      var ab = one([50, 80, 100, 200]), st = 2, a = ab + 2 * R(1, 2), b = a + 2 * R(1, 2), N = one([['Mai', 'Juni'], ['2024', '2025'], ['7a', '7b']]), L = [[N[0], a], [N[1], b]], G = zuG(ddSa(L, st, 5, ab, 300));
      if (t === 'n') { var f = Math.random() < .5; if (!f) { a = 10 * R(1, 5); b = 10 * R(1, 5); G = zuG(ddSa([[N[0], a], [N[1], b]], 10, 5, 0, 300)); } return { head: S('Beginnt die Hochachse bei 0?'), body: G, cols: 2, ans: f ? 'n' : 'j', choices: [{ v: 'j', h: 'ja' }, { v: 'n', h: 'nein' }], why: S(f ? 'Die unterste Zahl ist ' + ab + '. Das Diagramm täuscht.' : 'Die unterste Zahl ist 0. So siehst du den Unterschied richtig.') }; }
      if (t === 'u') return zuAsk('Wie groß ist der Unterschied wirklich?', G, b - a, '', b + ' − ' + a + ' = ' + (b - a) + '. Die Hochachse beginnt bei ' + ab + '. Darum sieht der Unterschied größer aus.');
      if (t === 't') { var q = one([['Die Hochachse beginnt bei 100.', 't', 'Kleine Unterschiede sehen dann groß aus.'], ['Alle Säulen sind gleich breit und beginnen bei 0.', 'o', 'So kannst du die Säulen fair vergleichen.'], ['An der Hochachse fehlen die Zahlen.', 't', 'Du kannst die Werte nicht ablesen.'], ['Doppelt so viele Handys: Das Bild ist doppelt so hoch und doppelt so breit.', 't', 'Das Bild wirkt viermal so groß.'], ['Doppelt so viele Handys: Es sind zwei gleich große Bilder statt einem.', 'o', 'Zwei gleiche Bilder zeigen genau das Doppelte.'], ['Eine Säule ist viel breiter als die anderen.', 't', 'Die breite Säule wirkt wichtiger.']]); return { head: S('In Ordnung oder täuscht das Diagramm?'), body: story(q[0]), cols: 1, ans: q[1], choices: [{ v: 'o', h: 'in Ordnung' }, { v: 't', h: 'täuscht' }], why: S(q[2]) }; }
      return tgM('Eine Firma wirbt: „Doppelt so viel verkauft!“ Was stimmt?', zuG(ddSa([['Mai', ab + 4], ['Juni', ab + 8]], 2, 5, ab, 300)), 'Es sind nur vier mehr.', ['Es ist doppelt so viel.', 'Es ist weniger geworden.'], 'Die Hochachse beginnt bei ' + ab + '. Im Mai sind es ' + (ab + 4) + ', im Juni ' + (ab + 8) + '.');
    });
  };
  TIP.ddstrich = S('Zähle zuerst die Bündel: fünf, zehn, 15 …');
  TIP.ddlesen = S('Gehe vom oberen Rand der Säule nach links. Schaue, wie viel ein Strich wert ist.');
  TIP.ddzeichnen = S('Suche zuerst die größte Zahl. Sie muss auf die Hochachse passen.');
  TIP.ddprozent = S('Teile die Anzahl durch alle. Multipliziere dann mit 100.');
  TIP.ddmittel = S('Mittelwert: Summe durch Anzahl der Werte. Spannweite: größter Wert − kleinster Wert.');
  TIP.ddpruef = S('Schaue auf die unterste Zahl an der Hochachse.');

  
  // ============================================================ Umfang und Flächeninhalt (Jahrgang 7, lernzieldifferent, 28.12.2026)
  // Rechteck, Quadrat, Dreieck, L-Form, Flächeneinheiten bis km². Eigene Namen sf…, damit nichts mit dem Heft für Jahrgang 5 (uf…) zusammenstößt.
  var SFC = '#dbe8fc', SFO = '#d9480f';
  function sfP(p, seiten, o) {   // Vieleck: Punkte in Einheiten (y nach oben, gegen den Uhrzeigersinn), seiten = Text je Seite; o: linien, namen, hoehe
    o = o || {}; var X = p.map(function (q) { return q[0]; }), Y = p.map(function (q) { return q[1]; }), W = Math.max.apply(null, X), H = Math.max.apply(null, Y), e = Math.min(250 / W, 170 / H), l = 74, u = 34, t = 30, B = W * e + 2 * l, C = H * e + u + t;
    function K(q) { return [l + q[0] * e, C - u - q[1] * e]; }
    var s = pg(p.map(K), INK, 3.5, o.fuell || SFC), n = p.length;
    (o.linien || []).forEach(function (z) { var a = K(z[0]), b = K(z[1]); s += ln(a[0], a[1], b[0], b[1], SFO, 3.5, '9 6'); });
    seiten.forEach(function (x, i) { if (!x) return; var a = K(p[i]), b = K(p[(i + 1) % n]), L = Math.hypot(b[0] - a[0], b[1] - a[1]), nx = -(b[1] - a[1]) / L, ny = (b[0] - a[0]) / L, w = x.length * 5.2, d = Math.abs(nx) * w + Math.abs(ny) * 11 + 5; s += tx((a[0] + b[0]) / 2 + nx * d, (a[1] + b[1]) / 2 + ny * d + 7, x, 20, INK, 600); });
    (o.namen || []).forEach(function (z) { var a = K(z); s += tx(a[0], a[1] + 8, z[2], z[3] || 24, INK, 700); });
    if (o.hoehe) { var g = K([o.hoehe[0], 0]), v = K([o.hoehe[0], H]); s += ln(g[0], g[1], v[0], v[1], SFO, 3.5, '9 6') + tx(g[0] + (o.links ? -8 : 8), (g[1] + v[1]) / 2 + 22, o.hoehe[1], 20, INK, 600, o.links ? 'end' : 'start'); }
    return '<svg class="gsv" viewBox="0 0 ' + B.toFixed(0) + ' ' + C.toFixed(0) + '" style="max-width:' + Math.min(B, 400).toFixed(0) + 'px;margin:0 auto;letter-spacing:0">' + s + '</svg>';
  }
  function sfR(a, b, eh) { return zuG(sfP([[0, 0], [a, 0], [a, b], [0, b]], [a + NB + eh, b + NB + eh])); }
  function sfL(W, H, w, h, q, alle) {   // L-Form; q: Trennlinie waagerecht
    var M = function (x) { return x + NB + 'm'; }, st = alle ? [M(W), M(h), M(W - w), M(H - h), M(w), M(H)] : q ? [M(W), M(h), '', M(H - h), M(w), ''] : ['', M(h), M(W - w), '', M(w), M(H)];
    return zuG(sfP([[0, 0], [W, 0], [W, h], [w, h], [w, H], [0, H]], st, { linien: [q ? [[0, h], [w, h]] : [[w, 0], [w, h]]], namen: q ? [[w / 2, (h + H) / 2, 'I'], [W / 2, h / 2, 'II']] : [[w / 2, H / 2, 'I'], [(w + W) / 2, h / 2, 'II']] }));
  }
  function sfD(g, h, x) { return zuG(sfP([[0, 0], [g, 0], [x, h]], [g + NB + 'cm'], { hoehe: [x, h + NB + 'cm'], links: x > g / 2 })); }
  function sfE(eh) { return eh === 'm' ? 'm' : 'cm'; }
  function sfAB() { var a = R(5, 20), b = R(3, 12); if (b > a) b = a - 1; if (a > 3 * b) a = 3 * b; if (a === b) a++; return [a, b]; }

  GEN.sfumfang = function () {
    return shuffle(['r', 'r', 'r', 'r', 'q', 'q', 'q', 'v', 'v', 's']).map(function (t) {
      var x = sfAB(), a = x[0], b = x[1], e = one(['cm', 'm']);
      if (t === 'r') return zuAsk('Berechne den Umfang.', sfR(a, b, e), 2 * (a + b), e, '2 · ' + a + ' + 2 · ' + b + ' = ' + 2 * (a + b) + '. Der Umfang ist ' + 2 * (a + b) + NB + e + '.');
      if (t === 'q') { a = R(3, 25); return zuAsk('Ein Quadrat hat die Seite a = ' + a + NB + e + '. Wie groß ist der Umfang?', '', 4 * a, e, 'Alle vier Seiten sind gleich lang: 4 · ' + a + ' = ' + 4 * a + '.'); }
      if (t === 'v') { var F = one([[[[0, 0], [6, 0], [3, 4]], [6, 5, 5]], [[[0, 0], [8, 0], [0, 6]], [8, 10, 6]], [[[0, 0], [10, 0], [7, 4], [0, 4]], [10, 5, 7, 4]], [[[0, 0], [7, 0], [7, 2], [3, 2], [3, 5], [0, 5]], [7, 2, 4, 3, 3, 5]], [[[0, 0], [12, 0], [0, 5]], [12, 13, 5]]]), S1 = ddSum(F[1]); return zuAsk('Berechne den Umfang. Addiere alle Seiten.', zuG(sfP(F[0], F[1].map(function (z) { return z + NB + 'm'; }))), S1, 'm', F[1].join(' + ') + ' = ' + S1 + '.'); }
      a = 5 * R(5, 9); b = 5 * R(2, 4); return zuAsk('Ein Garten ist ' + a + NB + 'm lang und ' + b + NB + 'm breit. Wie lang ist der Zaun außen herum?', '', 2 * (a + b), 'm', '2 · ' + a + ' + 2 · ' + b + ' = ' + 2 * (a + b) + '.');
    });
  };

  GEN.sfflaeche = function () {
    return shuffle(['r', 'r', 'r', 'r', 'q', 'q', 'q', 'w', 'w', 'w']).map(function (t) {
      var x = sfAB(), a = x[0], b = x[1], e = one(['cm', 'm']);
      if (t === 'r') return zuAsk('Berechne den Flächeninhalt.', sfR(a, b, e), a * b, e + '²', 'Länge mal Breite: ' + a + ' · ' + b + ' = ' + a * b + '.');
      if (t === 'q') { a = one([3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 20]); return zuAsk('Ein Quadrat hat die Seite a = ' + a + NB + e + '. Wie groß ist der Flächeninhalt?', '', a * a, e + '²', 'Seite mal Seite: ' + a + ' · ' + a + ' = ' + a * a + '.'); }
      var q = one([['Ben streicht eine Wand.', 'A'], ['Um die Weide kommt ein Zaun.', 'u'], ['Im Zimmer liegt ein Teppich.', 'A'], ['Mila klebt eine Leiste um den Spiegel.', 'u'], ['Der Platz bekommt neuen Rasen.', 'A'], ['Lea läuft einmal um den Sportplatz.', 'u'], ['Das Bad bekommt neue Fliesen.', 'A'], ['Ein Absperrband kommt um die Baustelle.', 'u']]);
      return { head: S('Umfang oder Flächeninhalt?'), body: story(q[0]), cols: 1, ans: q[1], choices: [{ v: 'u', h: 'Umfang' }, { v: 'A', h: 'Flächeninhalt' }], why: S(q[1] === 'u' ? 'Es geht um den Rand außen herum.' : 'Es geht um die ganze Fläche.') };
    });
  };

  GEN.sfeinheit = function () {
    var K1 = [['cm²', 'mm²'], ['dm²', 'cm²'], ['m²', 'dm²'], ['a', 'm²'], ['ha', 'a'], ['km²', 'ha']];
    return shuffle(['k', 'k', 'k', 'k', 'g', 'g', 'g', 'e', 'e', 'r']).map(function (t) {
      var n = one([R(2, 9), R(2, 9), R(11, 30)]), z = one(K1);
      if (t === 'k') return tgIn('Rechne um.', [n + NB + z[0] + ' = ' + nin(100 * n, 'sm') + NB + z[1]], 100 * n, z[1] + ' ist die kleinere Einheit. Rechne mal 100: ' + n + ' · 100 = ' + fmt(100 * n) + '.');
      if (t === 'g') return tgIn('Rechne um.', [fmt(100 * n) + NB + z[1] + ' = ' + nin(n, 'sm') + NB + z[0]], n, z[0] + ' ist die größere Einheit. Teile durch 100: ' + fmt(100 * n) + ' : 100 = ' + n + '.');
      if (t === 'e') { var q = one([['ein Fingernagel', '1 cm²', ['1 m²', '1 ha']], ['eine Tür', '2 m²', ['2 cm²', '2 km²']], ['eine Heftseite', '6 dm²', ['6 mm²', '6 a']], ['ein Handybildschirm', '90 cm²', ['90 m²', '90 mm²']], ['ein Waldstück', '3 ha', ['3 dm²', '3 cm²']], ['eine Kleinstadt', '100 km²', ['100 m²', '100 a']], ['ein Klassenzimmer', '60 m²', ['60 cm²', '60 ha']]]); return tgM('Wie groß ist das ungefähr?', story(capz(q[0])), q[1], q[2], 'Etwa ' + q[1] + ' passt.', 3); }
      var r = one([['1 ha hat 100 a.', 'r', ''], ['1 cm² hat 10 mm².', 'f', '1 cm² hat 100 mm².'], ['1 a ist so groß wie 10 m · 10 m.', 'r', '10 · 10 = 100. Das sind 100 m².'], ['1 dm² ist größer als 1 m².', 'f', '1 m² hat 100 dm².'], ['Ein Hektar ist etwas größer als ein Fußballfeld.', 'r', '']]); return rfItem(r[0], r[1], r[2]);
    });
  };

  GEN.sfdreieck = function () {
    return shuffle(['d', 'd', 'd', 'd', 'f', 'f', 'f', 'h', 'h', 'w']).map(function (t) {
      var g = R(7, 16), h = R(4, Math.floor(g * 0.7)); if (g * h % 2) g++; var x = one([0.3, 0.4, 0.5, 0.65]) * g, W = g + ' · ' + h + ' = ' + g * h + '. Dann ' + g * h + ' : 2 = ' + g * h / 2 + '.';
      if (t === 'd') return zuAsk('Berechne den Flächeninhalt vom Dreieck.', sfD(g, h, x), g * h / 2, 'cm²', W);
      if (t === 'f') return tgIn('g = ' + g + NB + 'cm, h = ' + h + NB + 'cm. Berechne den Flächeninhalt vom Dreieck.', ['g · h = ' + nin(g * h, 'sm'), 'A = ' + nin(g * h, 'sm') + ' : 2 = ' + nin(g * h / 2, 'sm') + ' cm²'], g * h / 2, W);
      if (t === 'h') { var n = 2 * R(6, 50); return zuAsk('Ein Rechteck ist ' + n + NB + 'cm² groß. Es wird in zwei gleiche Dreiecke geteilt. Wie groß ist ein Dreieck?', '', n / 2, 'cm²', n + ' : 2 = ' + n / 2 + '.'); }
      return tgM('Welche Rechnung passt?', sfD(g, h, x), g + ' · ' + h + ' : 2', [g + ' · ' + h, g + ' + ' + h + ' : 2'], 'Grundseite mal Höhe, dann geteilt durch 2.');
    });
  };

  GEN.sfzusammen = function () {
    return shuffle(['l', 'l', 'l', 'l', 'l', 'a', 'a', 'a', 'r', 's']).map(function (t) {
      var w = R(2, 5), W = w + R(3, 6), h = R(2, 4), H = h + R(2, 4), q = Math.random() < .5, A1 = q ? w * (H - h) : w * H, A2 = q ? W * h : (W - w) * h, Z = A1 + A2;
      if (t === 'l') return { kind: 'inp', head: S('Berechne die Flächen I und II. Addiere sie.'), body: sfL(W, H, w, h, q) + tgC(['I: ' + nin(A1, 'sm') + ' m²', 'II: ' + nin(A2, 'sm') + ' m²', 'zusammen: ' + nin(Z, 'sm') + ' m²']), ans: Z, why: S('I: ' + (q ? w + ' · ' + (H - h) : w + ' · ' + H) + ' = ' + A1 + '. II: ' + (q ? W + ' · ' + h : (W - w) + ' · ' + h) + ' = ' + A2 + '. Zusammen: ' + Z + '.') };
      if (t === 'a') { var a = R(5, 9), b = R(3, 5), c = R(1, 3), d = R(1, 2); return zuAsk('Eine Wand ist ' + a + NB + 'm lang und ' + b + NB + 'm hoch. Das Fenster ist ' + c * d + NB + 'm² groß. Wie viel wird gestrichen?', '', a * b - c * d, 'm²', a + ' · ' + b + ' = ' + a * b + '. Dann ' + a * b + ' − ' + c * d + ' = ' + (a * b - c * d) + '.'); }
      if (t === 's') { var g = 2 * R(3, 5), k = R(3, 5), v = R(2, 4); return zuAsk('Eine Hauswand besteht aus einem Rechteck mit ' + g * k + NB + 'm² und einem Dreieck mit ' + g * v / 2 + NB + 'm². Wie groß ist sie?', '', g * k + g * v / 2, 'm²', g * k + ' + ' + g * v / 2 + ' = ' + (g * k + g * v / 2) + '.'); }
      var r = one([['Du addierst die Teilflächen.', 'r', ''], ['Du multiplizierst die Teilflächen.', 'f', 'Teilflächen werden addiert.'], ['Ein Fenster ziehst du von der Wand ab.', 'r', ''], ['Oft gibt es zwei Arten zu zerlegen.', 'r', 'Das Ergebnis ist gleich.'], ['Beide Teilflächen müssen gleich groß sein.', 'f', 'Sie dürfen verschieden groß sein.']]); return rfItem(r[0], r[1], r[2]);
    });
  };

  GEN.sfsach = function () {
    return shuffle(['b', 'b', 'b', 'l', 'l', 'l', 'p', 'p', 'w', 'w']).map(function (t) {
      var a = R(4, 9), b = R(2, a - 1), N = one(['Emre', 'Mila', 'Lea', 'Noah']), A = a * b, U = 2 * (a + b);
      if (t === 'b') return zuAsk('Das Zimmer von ' + N + ' ist ' + a + NB + 'm lang und ' + b + NB + 'm breit. Wie groß ist der Boden?', '', A, 'm²', 'Boden: Das ist der Flächeninhalt. ' + a + ' · ' + b + ' = ' + A + '.');
      if (t === 'l') return zuAsk(one(['Ein Beet ist ' + a + NB + 'm lang und ' + b + NB + 'm breit. Wie viel Meter Bretter kommen um den Rand?', 'Ein Zimmer ist ' + a + NB + 'm lang und ' + b + NB + 'm breit. Wie lang ist der Rand für die Fußleiste?']), '', U, 'm', 'Rand: Das ist der Umfang. 2 · ' + a + ' + 2 · ' + b + ' = ' + U + '.');
      if (t === 'p') { var p = one([10, 20, 30]); return tgIn('Ein Boden ist ' + a + NB + 'm lang und ' + b + NB + 'm breit. 1 m² kostet ' + p + NB + '€. Rechne in zwei Schritten.', ['Fläche: ' + nin(A, 'sm') + ' m²', 'Preis: ' + nin(A * p, 'sm') + ' €'], A * p, a + ' · ' + b + ' = ' + A + '. Dann ' + A + ' · ' + p + ' = ' + fmt(A * p) + '.'); }
      var q = one([['Wie viel Farbe braucht man für die Wand?', 'A'], ['Wie lang ist die Leiste am Rand?', 'u'], ['Wie viel Rollrasen braucht der Garten?', 'A'], ['Wie lang ist der Zaun um das Beet?', 'u'], ['Wie viele Fliesen braucht das Bad?', 'A']]);
      return { head: S('Was musst du berechnen?'), body: story(q[0]), cols: 1, ans: q[1], choices: [{ v: 'u', h: 'Umfang' }, { v: 'A', h: 'Flächeninhalt' }], why: S(q[1] === 'u' ? 'Es geht um den Rand.' : 'Die ganze Fläche wird bedeckt.') };
    });
  };
  TIP.sfumfang = S('Gehe einmal außen herum. Addiere alle Seiten.');
  TIP.sfflaeche = S('Rechteck: Länge mal Breite. Quadrat: Seite mal Seite.');
  TIP.sfeinheit = S('Zur kleineren Einheit: mal 100. Zur größeren Einheit: geteilt durch 100.');
  TIP.sfdreieck = S('Rechne Grundseite mal Höhe. Teile dann durch 2.');
  TIP.sfzusammen = S('Berechne jede Teilfläche. Addiere dann.');
  TIP.sfsach = S('Rand außen herum: Umfang. Ganze Fläche: Flächeninhalt.');

  
  // ============================================================ Terme und Gleichungen – Einstieg (Jahrgang 7, lernzieldifferent, 29.12.2026)
  // Rechenregeln, Terme, einfache Gleichungen. Eigene Namen tt…; nutzt Helfer aus dem Heft für Jahrgang 8 (tgIn, tgM, tgC, tgL, tgWaage, tgWeg).
  var TTN = ['Emre', 'Mila', 'Lea', 'Noah', 'Ayla'], TTV = { 2: 'das Doppelte', 3: 'das Dreifache', 4: 'das Vierfache', 5: 'das Fünffache', 6: 'das Sechsfache' };
  function ttRe(x, y, w, h, f) { return pg([[x, y], [x + w, y], [x + w, y + h], [x, y + h]], INK, 3, f); }
  function ttPl(g) {   // Plättchen: g = Gruppen [x-Plättchen, Einser]; dazwischen Plus
    var x = 4, s = '';
    g.forEach(function (z, k) {
      var i; if (k) { s += tx(x + 14, 40, '+', 32, INK, 800); x += 36; }
      for (i = 0; i < z[0]; i++) { s += ttRe(x, 6, 58, 46, '#8fb4f3') + tx(x + 29, 38, 'x', 26, INK, 800); x += 64; }
      for (i = 0; i < z[1]; i++) { s += ttRe(x, 13, 32, 32, '#f6d98a') + tx(x + 16, 37, '1', 22, INK, 800); x += 38; }
    });
    return zuG('<svg class="gsv" viewBox="0 0 ' + (x + 2) + ' 58" style="max-width:' + Math.min(x + 2, 480) + 'px;margin:0 auto;letter-spacing:0">' + s + '</svg>');
  }
  function ttKe(a, b, d) {   // Rechenpfeile vorwärts, Rückweg mit Umkehrzeichen
    var s = '', K = function (x, t) { return '<rect x="' + x + '" y="24" width="84" height="44" rx="22" fill="#dfe9fb" stroke="' + INK + '" stroke-width="3"/>' + tx(x + 42, 54, t, 24, INK, 700); };
    s += K(3, 'x') + K(190, a + 'x') + K(377, String(d));
    [[92, '· ' + a, ': ' + a], [279, (b > 0 ? '+ ' : '− ') + Math.abs(b), (b > 0 ? '− ' : '+ ') + Math.abs(b)]].forEach(function (z) {
      s += ln(z[0], 46, z[0] + 80, 46, INK, 4) + '<path d="M' + (z[0] + 92) + ' 46l-15 -8v16z" fill="' + INK + '"/>' + tx(z[0] + 44, 32, z[1], 23, INK, 700);
      s += ln(z[0] + 14, 96, z[0] + 92, 96, '#d9480f', 4) + '<path d="M' + z[0] + ' 96l15 -8v16z" fill="#d9480f"/>' + tx(z[0] + 48, 126, z[2], 23, '#d9480f', 700);
    });
    return zuG('<svg class="gsv" viewBox="0 0 464 134" style="max-width:464px;margin:0 auto;letter-spacing:0">' + s + '</svg>');
  }

  GEN.ttregeln = function () {
    return shuffle(['p', 'p', 'p', 'k', 'k', 'k', 'z', 'z', 't', 't']).map(function (t) {
      var a = R(2, 9), b = R(2, 9), c = R(2, 9), P = b * c, m;
      if (t === 'p') {
        if (Math.random() < .35) { a = P + R(2, 20); return tgIn('Rechne. Beachte: Punkt vor Strich.', [a + ' − ' + b + ' · ' + c, '= ' + a + ' − ' + nin(P, 'sm'), '= ' + nin(a - P, 'sm')], a - P, 'Zuerst ' + b + ' · ' + c + ' = ' + P + '. Dann ' + a + ' − ' + P + ' = ' + (a - P) + '.'); }
        return tgIn('Rechne. Beachte: Punkt vor Strich.', [a + ' + ' + b + ' · ' + c, '= ' + a + ' + ' + nin(P, 'sm'), '= ' + nin(a + P, 'sm')], a + P, 'Zuerst ' + b + ' · ' + c + ' = ' + P + '. Dann ' + a + ' + ' + P + ' = ' + (a + P) + '.');
      }
      if (t === 'k') {
        m = Math.random() < .4 && a > b; var k = m ? a - b : a + b, o = m ? ' − ' : ' + ';
        return tgIn('Rechne. Beachte: Klammer zuerst.', ['(' + a + o + b + ') · ' + c, '= ' + nin(k, 'sm') + ' · ' + c, '= ' + nin(k * c, 'sm')], k * c, 'Zuerst die Klammer: ' + a + o + b + ' = ' + k + '. Dann ' + k + ' · ' + c + ' = ' + k * c + '.');
      }
      if (t === 'z') {
        if (Math.random() < .5) return tgM('Was rechnest du zuerst?', big(a + ' + ' + b + ' · ' + c, 'sm'), b + ' · ' + c, [a + ' + ' + b], 'Punkt vor Strich: zuerst ' + b + ' · ' + c + '.', 2);
        return tgM('Was rechnest du zuerst?', big('(' + a + ' + ' + b + ') · ' + c, 'sm'), a + ' + ' + b, [b + ' · ' + c], 'Die Klammer kommt zuerst: ' + a + ' + ' + b + '.', 2);
      }
      var n = R(3, 6), p = R(7, 12), g = R(3, 6);
      if (Math.random() < .5) return tgM('Welche Rechnung passt?', story(capz(zz(n)) + ' Kinokarten für je ' + p + ' € und eine Tüte Popcorn für ' + g + ' €'), n + ' · ' + p + ' + ' + g, [n + ' · (' + p + ' + ' + g + ')'], 'Nur die Karten zahlst du ' + n + '-mal. Das Popcorn kommt einmal dazu.');
      return tgM('Welche Rechnung passt?', story(capz(zz(n)) + ' Personen kaufen jeweils eine Karte für ' + p + ' € und ein Getränk für ' + g + ' €.'), n + ' · (' + p + ' + ' + g + ')', [n + ' · ' + p + ' + ' + g], 'Karte und Getränk gehören zusammen. Beides kauft jede Person.');
    });
  };

  GEN.ttterme = function () {
    return shuffle(['w', 'w', 'w', 'w', 'k', 'k', 'd', 'd', 'l', 'l']).map(function (t) {
      var a = R(3, 6), b = R(2, 9), m = R(0, 3); if (a === b) b++;
      if (t === 'w') {
        if (m === 0) return tgM('Welcher Term passt?', story('eine Zahl plus ' + zz(b)), 'x + ' + b, [b + 'x', 'x − ' + b], 'Plus bedeutet addieren: x + ' + b + '.');
        if (m === 1) return tgM('Welcher Term passt?', story(capz(TTV[a]) + ' einer Zahl'), a + 'x', ['x + ' + a, 'x : ' + a], capz(TTV[a]) + ' bedeutet mal ' + a + ': ' + a + 'x.');
        if (m === 2) return tgM('Welcher Term passt?', story('die Hälfte einer Zahl'), 'x : 2', ['2x', 'x − 2'], 'Die Hälfte bedeutet: geteilt durch 2.');
        return tgM('Welcher Term passt?', story(capz(TTV[a]) + ' einer Zahl plus ' + zz(b)), a + 'x + ' + b, [a + 'x − ' + b, b + 'x + ' + a], 'Zuerst mal ' + a + ', dann plus ' + b + ': ' + a + 'x + ' + b + '.');
      }
      if (t === 'k') return Math.random() < .5 ? tgIn('Schreibe den Term kürzer.', [a + ' · x = ' + nin(a, 'sm') + 'x'], a, a + ' · x schreibst du kurz als ' + a + 'x.') : tgIn('Schreibe den Term kürzer.', ['x · ' + a + ' + ' + b, '= ' + nin(a, 'sm') + 'x + ' + nin(b, 'sm')], b, 'Die Zahl steht vor dem x: ' + a + 'x + ' + b + '.');
      if (t === 'd') return tgM('Eine Kinokarte kostet x Euro. Welcher Term passt?', story(capz(zz(a)) + ' Karten und ' + b + ' € für Popcorn'), a + 'x + ' + b, [b + 'x + ' + a, 'x + ' + (a + b)], a + ' Karten kosten ' + a + 'x. Dazu kommen ' + b + ' €.');
      var N = one(['Emre', 'Noah', 'Ben']), q = one([[5 * R(1, 4) + ' Minuten länger', '+'], [5 * R(1, 4) + ' Minuten kürzer', '−'], ['doppelt so lange', '2'], ['dreimal so lange', '3']]), z = parseInt(q[0], 10);
      var A = q[1] === '+' ? 'x + ' + z : q[1] === '−' ? 'x − ' + z : q[1] + 'x', F = z ? [q[1] === '+' ? 'x − ' + z : 'x + ' + z, z + 'x'] : ['x + ' + q[1], 'x : ' + q[1]];
      return tgM(N + ' läuft am Montag x Minuten. Welcher Term passt?', story('Am Dienstag läuft er ' + q[0] + (z ? ' als am Montag.' : ' wie am Montag.')), A, F, 'Der Term ist ' + A + '.');
    });
  };

  GEN.ttwert = function () {
    return shuffle(['e', 'e', 'e', 'e', 't', 't', 'p', 'p', 'v', 's']).map(function (t) {
      var a = R(2, 9), x = R(2, 10), b = R(1, 9), mi = Math.random() < .35 && a * x > b, e = a * x + (mi ? -b : b), o = mi ? ' − ' : ' + ';
      if (t === 'e') return tgIn('Setze x = ' + x + ' ein. Berechne den Wert.', [tgL(a, mi ? -b : b), '= ' + a + ' · ' + nin(x, 'sm') + o + b, '= ' + nin(e, 'sm')], e, a + ' · ' + x + ' = ' + a * x + '. Dann ' + a * x + o + b + ' = ' + e + '.');
      if (t === 't') { var g = R(3, 5), k = R(2, 3); x = R(4, 15); return tgIn('Taxi: ' + g + NB + '€ Grundgebühr und ' + k + NB + '€ je Kilometer. Was kosten ' + x + NB + 'km?', [tgL(k, g), '= ' + k + ' · ' + nin(x, 'sm') + ' + ' + g, '= ' + nin(k * x + g, 'sm') + ' €'], k * x + g, k + ' · ' + x + ' = ' + k * x + '. Dann ' + k * x + ' + ' + g + ' = ' + (k * x + g) + '.'); }
      if (t === 's') { x = 5 * R(2, 8); return tgIn('Ein E-Scooter kostet 20x + 100 Cent. x sind die Minuten. Was kosten ' + x + ' Minuten?', ['20 · ' + nin(x, 'sm') + ' + 100', '= ' + nin(20 * x + 100, 'sm') + ' Cent'], 20 * x + 100, '20 · ' + x + ' = ' + 20 * x + '. Dann plus 100: ' + (20 * x + 100) + ' Cent.'); }
      if (t === 'p') { x = R(3, 9); return tgM('Welche Zahl passt für x?', big(tgL(a, b) + ' = ' + (a * x + b), 'sm'), 'x = ' + x, ['x = ' + (x - 1), 'x = ' + (x + 1)], a + ' · ' + x + ' + ' + b + ' = ' + (a * x + b) + '.', 3); }
      x = one([2, 3, 7, 8]); var A = 2 * x + 10, B = 4 * x; return tgM('Welcher Tarif ist bei ' + x + NB + 'GB günstiger?', tgC(['Tarif A: 2x + 10', 'Tarif B: 4x']), A < B ? 'Tarif A' : 'Tarif B', [A < B ? 'Tarif B' : 'Tarif A'], 'Tarif A kostet ' + A + ' €. Tarif B kostet ' + B + ' €.', 2);
    });
  };

  GEN.ttverein = function () {
    return shuffle(['p', 'p', 'e', 'e', 'z', 'z', 'z', 'l', 'r', 'u']).map(function (t) {
      var a = R(2, 9), b = R(2, 9), c = R(1, 9), d = R(1, 9);
      if (t === 'p') { a = R(1, 2); b = R(1, 2); c = R(1, 3); d = R(1, 2); return { kind: 'inp', head: S('Zähle die Plättchen. Schreibe den Term auf.'), body: ttPl([[a, c], [b, d]]) + tgC([nin(a + b, 'sm') + 'x + ' + nin(c + d, 'sm')]), ans: c + d, why: S('Es sind ' + zz(a + b) + ' x und ' + zz(c + d) + ' Einser: ' + tgL(a + b, c + d) + '.') }; }
      if (t === 'e') { if (Math.random() < .5) return tgIn('Fasse zusammen.', [a + 'x + ' + b + 'x = ' + nin(a + b, 'sm') + 'x'], a + b, a + ' + ' + b + ' = ' + (a + b) + '. Das x bleibt stehen.'); a += b; return tgIn('Fasse zusammen.', [a + 'x − ' + b + 'x = ' + nin(a - b, 'sm') + 'x'], a - b, a + ' − ' + b + ' = ' + (a - b) + '. Das x bleibt stehen.'); }
      if (t === 'z') return tgIn('Fasse zusammen: x mit x und Zahlen mit Zahlen.', [a + 'x + ' + c + ' + ' + b + 'x + ' + d, '= ' + nin(a + b, 'sm') + 'x + ' + nin(c + d, 'sm')], c + d, a + 'x + ' + b + 'x = ' + (a + b) + 'x und ' + c + ' + ' + d + ' = ' + (c + d) + '.');
      if (t === 'l') return tgIn('Ergänze die fehlende Zahl.', [a + 'x + ' + nin(b, 'sm') + 'x = ' + (a + b) + 'x'], b, a + ' + ' + b + ' = ' + (a + b) + '.');
      if (t === 'r') { var q = one([['x + x + x = 3x', 'r', ''], ['4x + 1 = 5x', 'f', '4x und 1 kannst du nicht zusammenfassen.'], ['5x − x = 5', 'f', '5x − x = 4x.'], ['2x + 3 + 4 = 2x + 7', 'r', ''], ['x + 6x = 7x', 'r', 'x ist dasselbe wie 1x.']]); return rfItem(q[0], q[1], q[2]); }
      b = R(2, 9); return tgIn('Ein Rechteck hat die Seiten x und ' + b + '. Schreibe den Umfang als Term.', ['u = x + ' + b + ' + x + ' + b, 'u = ' + nin(2, 'sm') + 'x + ' + nin(2 * b, 'sm')], 2 * b, 'x + x = 2x und ' + b + ' + ' + b + ' = ' + 2 * b + '.');
    });
  };

  GEN.ttwaage = function () {
    return shuffle(['g', 'g', 'g', 'p', 'm', 'k', 'k', 'z', 'z', 'x']).map(function (t) {
      var x = R(2, 20), b = R(2, 20), a = R(2, 10);
      if (t === 'g') { var q = one([[1, 2, 6], [2, 0, 8], [1, 5, 9], [3, 0, 6], [1, 3, 8], [1, 4, 6], [2, 0, 10], [3, 0, 9], [1, 6, 10]]), z = (q[2] - q[1]) / q[0]; return { kind: 'inp', head: S('Wie schwer ist eine Kiste?'), body: zuG(tgWaage([q[0], q[1]], [0, q[2]])) + tgC([tgL(q[0], q[1]) + ' = ' + q[2], 'x = ' + nin(z, 'sm')]), ans: z, why: S(q[1] ? 'Nimm auf beiden Seiten ' + q[1] + ' weg. Dann ist x = ' + z + '.' : 'Teile ' + q[2] + ' durch ' + q[0] + '. Dann ist x = ' + z + '.') }; }
      if (t === 'p') return tgIn('Löse mit der Umkehraufgabe.', ['x + ' + b + ' = ' + (x + b), 'x = ' + (x + b) + ' − ' + nin(b, 'sm'), 'x = ' + nin(x, 'sm')], x, 'Aus plus wird minus: ' + (x + b) + ' − ' + b + ' = ' + x + '.');
      if (t === 'm') return tgIn('Löse mit der Umkehraufgabe.', ['x − ' + b + ' = ' + x, 'x = ' + x + ' + ' + nin(b, 'sm'), 'x = ' + nin(x + b, 'sm')], x + b, 'Aus minus wird plus: ' + x + ' + ' + b + ' = ' + (x + b) + '.');
      if (t === 'k') { x = R(2, 10); return tgIn('Löse mit der Umkehraufgabe.', [a + 'x = ' + a * x, 'x = ' + a * x + ' : ' + nin(a, 'sm'), 'x = ' + nin(x, 'sm')], x, 'Aus mal wird geteilt: ' + a * x + ' : ' + a + ' = ' + x + '.'); }
      if (t === 'x') { x = R(3, 9); return tgM('Welche Zahl passt für x?', big(a + 'x = ' + a * x, 'sm'), 'x = ' + x, ['x = ' + (x + 1), 'x = ' + (a * x - a === x ? x + 2 : a * x - a)], a + ' · ' + x + ' = ' + a * x + '.', 3); }
      var w = one([['x + ' + b + ' = ' + (x + b), '− ' + b, ['+ ' + b, ': ' + b], 'Plus kehrst du mit minus um.'], [a + 'x = ' + a * 6, ': ' + a, ['− ' + a, '· ' + a], 'Mal kehrst du mit geteilt um.'], ['x − ' + b + ' = ' + x, '+ ' + b, ['− ' + b, '· ' + b], 'Minus kehrst du mit plus um.']]);
      return tgM('Wie löst du die Gleichung?', big(w[0], 'sm'), w[1], w[2], w[3] + ' Rechne ' + w[1] + '.', 3);
    });
  };

  GEN.ttschritte = function () {
    return shuffle(['k', 'k', 'k', 'z', 'z', 'z', 'p', 'p', 'w', 'w']).map(function (t) {
      var a = R(2, 9), x = R(2, 10), b = R(1, 12); if (Math.random() < .4 && a * x > b + 1) b = -b; if (Math.abs(b) === a) b += b > 0 ? 1 : -1; var d = a * x + b, u = (b > 0 ? '− ' : '+ ') + Math.abs(b);
      if (d < 1) { b = Math.abs(b); d = a * x + b; u = '− ' + b; }
      if (t === 'k') return { kind: 'inp', head: S('Rechne rückwärts. Wie heißt x?'), body: ttKe(a, b, d) + tgC([d + ' ' + u + ' = ' + nin(d - b, 'sm'), d - b + ' : ' + a + ' = ' + nin(x, 'sm')]), ans: x, why: S('Erst ' + u + ', dann : ' + a + '. Also x = ' + x + '.') };
      if (t === 'z') return tgIn('Löse die Gleichung in zwei Schritten.', [tgL(a, b) + ' = ' + d, a + 'x = ' + nin(d - b, 'sm'), 'x = ' + nin(x, 'sm')], x, 'Erst ' + u + ': ' + a + 'x = ' + (d - b) + '. Dann : ' + a + ': x = ' + x + '.');
      if (t === 'p') { var ja = Math.random() < .5, y = ja ? x : x + 1; return jn('Stimmt die Lösung x = ' + y + '?', big(tgL(a, b) + ' = ' + d, 'sm'), ja, 'Probe: ' + a + ' · ' + y + (b > 0 ? ' + ' : ' − ') + Math.abs(b) + ' = ' + (a * y + b) + '. ' + (ja ? 'Das stimmt.' : 'Es muss aber ' + d + ' sein.')); }
      return tgM('Welcher Rechenschritt kommt zuerst?', big(tgL(a, b) + ' = ' + d, 'sm'), u, [(b > 0 ? '+ ' : '− ') + Math.abs(b), ': ' + a], 'Zuerst ' + u + '. Danach teilst du durch ' + a + '.', 3);
    });
  };

  GEN.ttsach = function () {
    var EK = [['Kinokarten', 'eine Karte', 'Popcorn', 7, 11, 4, 8], ['Pizzen', 'eine Pizza', 'ein Salat', 8, 12, 5, 7], ['T-Shirts', 'ein T-Shirt', 'eine Mütze', 9, 15, 6, 12], ['Burger', 'ein Burger', 'ein Getränk', 6, 9, 2, 4], ['Fahrkarten', 'eine Fahrkarte', 'ein Eis', 3, 6, 2, 3]];
    return shuffle(['g', 'g', 'g', 'r', 'r', 'r', 'e', 'e', 'e', 's']).map(function (t) {
      var a = R(2, 6), x = R(3, 12), b = R(2, 9); if (b === a) b++; var d = a * x + b;
      if (t === 'g') {
        var m = R(0, 2);
        if (m === 0) return tgM('Welche Gleichung passt?', story('Eine Zahl plus ' + b + ' ist ' + (x + b) + '.'), 'x + ' + b + ' = ' + (x + b), [b + 'x = ' + (x + b), 'x − ' + b + ' = ' + (x + b)], 'Plus bedeutet addieren.');
        if (m === 1) return tgM('Welche Gleichung passt?', story(capz(TTV[a]) + ' einer Zahl ist ' + a * x + '.'), a + 'x = ' + a * x, ['x + ' + a + ' = ' + a * x, 'x − ' + a + ' = ' + a * x], capz(TTV[a]) + ' bedeutet mal ' + a + '.');
        return tgM('Welche Gleichung passt?', story(capz(TTV[a]) + ' einer Zahl plus ' + b + ' ist ' + d + '.'), a + 'x + ' + b + ' = ' + d, [b + 'x + ' + a + ' = ' + d, a + 'x − ' + b + ' = ' + d], 'Zuerst mal ' + a + ', dann plus ' + b + '.');
      }
      if (t === 'r') { if (Math.random() < .4) return zuAsk('Ich addiere ' + b + ' zu meiner Zahl. Das Ergebnis ist ' + (x + b) + '. Wie heißt meine Zahl?', '', x, '', (x + b) + ' − ' + b + ' = ' + x + '.'); return zuAsk('Ich multipliziere meine Zahl mit ' + a + ' und addiere ' + b + '. Das Ergebnis ist ' + d + '. Wie heißt meine Zahl?', '', x, '', tgWeg(a, b, d)); }
      if (t === 'e') { var q = one(EK), p = R(q[3], q[4]), e = R(q[5], q[6]), n = R(2, 5); return tgIn(capz(zz(n)) + ' ' + q[0] + ' und ' + q[2] + ' für ' + e + NB + '€ kosten zusammen ' + (n * p + e) + NB + '€. Wie viel kostet ' + q[1] + '?', [tgL(n, e) + ' = ' + (n * p + e), n + 'x = ' + nin(n * p, 'sm'), 'x = ' + nin(p, 'sm') + ' €'], p, 'Erst − ' + e + ', dann : ' + n + '. ' + capz(q[1]) + ' kostet ' + p + ' €.'); }
      var k = R(3, 6), s = 5 * R(2, 5), h = 10 * R(1, 5), N = one(TTN); return tgIn(N + ' hat schon ' + h + NB + '€ und spart jeden Monat gleich viel. Nach ' + zz(k) + ' Monaten sind es ' + (h + k * s) + NB + '€. Wie viel spart ' + N + ' im Monat?', [tgL(k, h) + ' = ' + (h + k * s), k + 'x = ' + nin(k * s, 'sm'), 'x = ' + nin(s, 'sm') + ' €'], s, 'Erst − ' + h + ', dann : ' + k + '. Also ' + s + ' €.');
    });
  };
  TIP.ttregeln = S('Klammer zuerst. Dann Punkt vor Strich. Dann von links nach rechts.');
  TIP.ttterme = S('4x bedeutet 4 · x. Das Doppelte: mal 2. Die Hälfte: geteilt durch 2.');
  TIP.ttwert = S('Setze die Zahl für x ein. Rechne zuerst mal, dann plus oder minus.');
  TIP.ttverein = S('Fasse x mit x zusammen und Zahlen mit Zahlen. x ist dasselbe wie 1x.');
  TIP.ttwaage = S('Aus plus wird minus. Aus minus wird plus. Aus mal wird geteilt.');
  TIP.ttschritte = S('Erst plus oder minus umkehren. Dann teilen.');
  TIP.ttsach = S('Die gesuchte Zahl heißt x. Schreibe zuerst die Gleichung auf.');

  // ============================================================ Rechnen in Alltag und Beruf (Jahrgang 9, lernzieldifferent, 29.12.2026)
  // Überschlag, schriftlich (vorhandene Karos), Dezimalzahlen, Brüche, Dreisatz, Maßstab, Beruf. Eigene Namen bt…
  // btK: Kommazahl in Hundertsteln als zwei Felder mit Komma (wie krN)
  function btK(h) { var g = Math.floor(h / 100), c = h % 100; return nin(g, 'sm') + (c ? '<b>,</b>' + (c < 10 ? '<b>0</b>' : '') + nin(c % 10 ? c : c / 10, 'sm') : ''); }
  function btS(h, st) { var g = Math.floor(h / 100), c = h % 100; return fmt(g) + (c || st ? ',' + (c % 10 || st ? (c < 10 ? '0' : '') + c : c / 10) : ''); }   // 1250 -> 12,5 oder 12,50
  function btN(v, h) { return h % 100 ? (h % 100 % 10 ? h % 100 : h % 100 / 10) : h / 100; }
  function btIn(head, vor, h, nach, why) { return { kind: 'inp', head: S(head), body: tgC([vor + btK(h) + (nach ? NB + nach : '')]), ans: btN(0, h), why: S(why) }; }
  var BTN = ['Emre', 'Lina', 'Noah', 'Aylin', 'Ben', 'Mila'];

  GEN.btkopf = function () {
    return shuffle(['u', 'u', 'u', 'k', 'k', 'k', 'r', 'r', 'w', 's']).map(function (t) {
      var a, b, c, n;
      if (t === 'u') {
        n = R(3, 9); a = 100 * R(2, 9); c = one([-3, -2, -1, 2, 3, 4]);
        if (Math.random() < .5) return tgM('Welcher Überschlag passt?', big(n + ' · ' + (a + c), 'sm'), fmt(n * a), [fmt(n * a / 10), fmt((n + 2) * a)], (a + c) + ' ist fast ' + a + '. ' + n + ' · ' + a + ' = ' + fmt(n * a) + '.');
        b = 100 * R(2, 9); return tgM('Welcher Überschlag passt?', big((a + c) + ' + ' + (b - c), 'sm'), fmt(a + b), [fmt(a + b + 200), fmt(a + b - 200)], 'Runde: ' + a + ' + ' + b + ' = ' + fmt(a + b) + '.');
      }
      if (t === 'k') {
        if (Math.random() < .5) { a = R(11, 69); b = R(12, 29); c = 10 - a % 10; if (c === 10) { a++; c = 9; } return tgIn('Rechne geschickt.', [a + ' + ' + b + ' + ' + c + ' = ' + nin(a + b + c, 'sm')], a + b + c, 'Zuerst ' + a + ' + ' + c + ' = ' + (a + c) + '. Dann ' + (a + c) + ' + ' + b + ' = ' + (a + b + c) + '.'); }
        n = R(3, 8); a = one([19, 29, 39, 49, 59, 99]); return tgIn('Rechne geschickt.', [n + ' · ' + a + ' = ' + nin(n * a, 'sm')], n * a, n + ' · ' + (a + 1) + ' = ' + n * (a + 1) + '. Dann − ' + n + ': ' + n * a + '.');
      }
      if (t === 'r') { a = R(1012, 9987); if (a % 100 === 50) a++; var h = Math.random() < .5, st = h ? 100 : 10, r = Math.round(a / st) * st; return tgIn('Runde auf ' + (h ? 'Hunderter.' : 'Zehner.'), [fmt(a) + ' ≈ ' + nin(r, 'sm')], r, 'Schaue auf die ' + (h ? 'Zehner' : 'Einer') + '. Ab 5 rundest du auf.'); }
      if (t === 'w') { var q = one([['das Ergebnis beim Addieren', 'Summe', ['Differenz', 'Produkt']], ['das Ergebnis beim Subtrahieren', 'Differenz', ['Summe', 'Quotient']], ['das Ergebnis beim Multiplizieren', 'Produkt', ['Summe', 'Quotient']], ['das Ergebnis beim Dividieren', 'Quotient', ['Produkt', 'Differenz']]]); return tgM('Wie heißt das?', story(capz(q[0])), q[1], q[2], capz(q[0]) + ' heißt ' + q[1] + '.'); }
      n = R(3, 8); a = 10 * R(3, 9) - 1; return zuAsk('Ein Hemd kostet ' + a + NB + '€. Wie viel kosten ' + zz(n) + ' Hemden?', '', n * a, '€', n + ' · ' + (a + 1) + ' = ' + n * (a + 1) + '. Dann − ' + n + ': ' + n * a + '.');
    });
  };

  GEN.btschrift = function () {
    var L = [];
    [['add', 3], ['sub', 3], ['mul2', 2], ['div', 2]].forEach(function (z) { L = L.concat(shuffle(GEN[z[0]]()).slice(0, z[1])); });
    return shuffle(L);
  };

  GEN.btdezimal = function () {
    return shuffle(['p', 'p', 'm', 'm', 'z', 'z', 'z', 'e', 'e', 'l']).map(function (t) {
      var a, b, n;
      if (t === 'p') { a = 10 * R(12, 95); b = 10 * R(3, 60); if (Math.random() < .5) return btIn('Berechne.', btS(a) + ' + ' + btS(b) + ' = ', a + b, '', 'Zehntel plus Zehntel: ' + btS(a) + ' + ' + btS(b) + ' = ' + btS(a + b) + '.'); if (b > a) { n = a; a = b; b = n; } if (a === b) a += 10; return btIn('Berechne.', btS(a) + ' − ' + btS(b) + ' = ', a - b, '', btS(a) + ' − ' + btS(b) + ' = ' + btS(a - b) + '.'); }
      if (t === 'm') { a = 10 * R(2, 45); n = R(2, 9); return btIn('Berechne.', btS(a) + ' · ' + n + ' = ', a * n, '', 'Ohne Komma: ' + a / 10 + ' · ' + n + ' = ' + a / 10 * n + '. Mit Komma: ' + btS(a * n) + '.'); }
      if (t === 'z') { a = R(12, 995); n = one([10, 100]); if (a % 10 === 0) a++; if (Math.random() < .6) return btIn('Verschiebe das Komma.', btS(a) + ' · ' + n + ' = ', a * n, '', 'Das Komma rückt ' + (n === 10 ? 'eine Stelle' : 'zwei Stellen') + ' nach rechts.'); a = 10 * R(12, 99); return btIn('Verschiebe das Komma.', btS(a) + ' : 10 = ', a / 10, '', 'Das Komma rückt eine Stelle nach links.'); }
      if (t === 'e') { var q = one([['km', 'm', 1000], ['kg', 'g', 1000], ['l', 'ml', 1000], ['m', 'cm', 100], ['€', 'Cent', 100]]); a = 10 * R(11, 95); return tgIn('Rechne um.', [btS(a) + NB + q[0] + ' = ' + nin(a * q[2] / 100, 'sm') + NB + q[1]], a * q[2] / 100, '1 ' + q[0] + ' = ' + fmt(q[2]) + ' ' + q[1] + '.'); }
      a = one([950, 1050, 1150, 1250, 1180, 1220]); n = R(3, 8); return btIn(one(BTN) + ' verdient ' + btS(a, 1) + NB + '€ pro Stunde. Wie viel gibt es für ' + zz(n) + ' Stunden?', '', a * n, '€', n + ' · ' + btS(a, 1) + ' = ' + btS(a * n, 1) + '.');
    });
  };

  GEN.btbruch = function () {
    return shuffle(['v', 'v', 'v', 'g', 'g', 'n', 'n', 'm', 'm', 'z']).map(function (t) {
      var n, a, b, g, u;
      if (t === 'v') { n = one([2, 3, 4, 5, 6, 8, 10]); a = R(1, n - 1); g = n * R(3, 12); u = one(['€', 'kg', 'm', 'l']); return { kind: 'inp', head: S('Berechne den Bruchteil.'), body: '<div class="card" style="padding:14px 10px;font-size:clamp(20px,4vw,32px);text-align:center;font-weight:600;letter-spacing:0"><div style="margin-bottom:14px">' + FR(a, n) + ' ' + S('von') + ' ' + g + NB + u + '</div><div style="line-height:2">' + g + ' : ' + n + ' = ' + nin(g / n, 'sm') + '<br>' + g / n + ' · ' + a + ' = ' + nin(g / n * a, 'sm') + NB + u + '</div></div>', ans: g / n * a, why: S('Teile zuerst durch ' + n + ': ' + g / n + '. Rechne dann mal ' + a + ': ' + g / n * a + ' ' + u + '.') }; }
      if (t === 'g') { n = R(5, 12); a = R(1, n - 2); b = R(1, n - 1 - a); return { kind: 'inp', head: S('Addiere die Brüche.'), body: rbQ(FR(a, n) + rbO('+') + FR(b, n) + rbO('=') + FXK(a + b, n)), ans: 'g' + a + '+' + b + '/' + n, why: S('Der Nenner bleibt gleich: ') + FR(a + b, n) + '.' }; }
      if (t === 'n') { var q = one([[2, 4], [2, 8], [3, 6], [5, 10], [4, 8], [4, 12], [6, 12], [2, 6]]), k = q[1] / q[0]; b = one([1, 3, 5]); if (k + b >= q[1]) b = 1; return { kind: 'inp', head: S('Bringe auf den gleichen Nenner. Addiere dann.'), body: rbQ(FR(1, q[0]) + rbO('+') + FR(b, q[1]) + rbO('=') + FX(k, q[1], 'n') + rbO('+') + FR(b, q[1]) + rbO('=') + FXK(k + b, q[1])), ans: 'n' + q + b, why: FR(1, q[0]) + ' = ' + FR(k, q[1]) + '. ' + S('Dann ' + k + ' + ' + b + ' = ' + (k + b) + '.') }; }
      if (t === 'm') { n = R(5, 12); a = R(1, 3); b = R(2, 4); if (a * b >= n) { a = 1; b = 2; } return { kind: 'inp', head: S('Multipliziere.'), body: rbQ('<span>' + b + '</span>' + rbO(MP) + FR(a, n) + rbO('=') + FXK(a * b, n)), ans: 'm' + b + '*' + a + '/' + n, why: S(b + ' · ' + a + ' = ' + a * b + '. Der Nenner bleibt gleich.') }; }
      var z = one([['eine halbe Stunde', 30, [15, 50]], ['eine Viertelstunde', 15, [25, 30]], ['eine Dreiviertelstunde', 45, [34, 75]], ['ein Drittel von einer Stunde', 20, [30, 33]]]); return tgM('Wie viele Minuten sind das?', story(capz(z[0])), z[1] + ' min', [z[2][0] + ' min', z[2][1] + ' min'], 'Eine Stunde hat 60 Minuten.', 3);
    });
  };

  GEN.btdrei = function () {
    var P = [['Stunden', 'Lohn in €', 10, 15], ['Karten', 'Preis in €', 6, 12], ['Kisten', 'Gewicht in kg', 5, 20], ['Liter', 'Preis in €', 2, 9], ['Stunden', 'Kilometer', 12, 80]];
    var A = [[['Personen', 'Stunden'], 2, 6, 3], [['Personen', 'Stunden'], 3, 8, 4], [['Personen', 'Tage'], 4, 5, 2], [['Pumpen', 'Stunden'], 2, 9, 6], [['Lkw', 'Fahrten'], 6, 4, 8], [['Maschinen', 'Stunden'], 3, 10, 5], [['Personen', 'Tage'], 5, 6, 3], [['Helfer', 'Stunden'], 4, 9, 6]];
    return shuffle(['d', 'd', 'd', 'a', 'a', 'a', 'j', 'j', 'v', 'v']).map(function (t) {
      var a = R(2, 6), b, p, w, x; do { b = R(2, 9); } while (b === a);
      if (t === 'd') { w = one(P); p = R(w[2], w[3]); return { kind: 'inp', head: S('Je mehr, desto mehr. Rechne mit dem Dreisatz.'), body: zuDs(w, [[a, a * p], [1, nin(p, 'sm')], [b, nin(p * b, 'sm')]], [zuOp(':' + NB + a), zuOp(MP + NB + b)]), ans: p * b, why: S(a * p + ' : ' + a + ' = ' + p + '. Dann ' + p + ' · ' + b + ' = ' + p * b + '.') }; }
      if (t === 'a') { x = one(A); a = x[1]; p = x[2]; b = x[3]; return { kind: 'inp', head: S('Je mehr, desto weniger. Rechne mit dem Dreisatz.'), body: zuDs(x[0], [[a, p], [1, nin(a * p, 'sm')], [b, nin(a * p / b, 'sm')]], [zuOp(':' + NB + a), zuOp(MP + NB + b)], [zuOp(MP + NB + a), zuOp(':' + NB + b)]), ans: a * p / b, why: S('Rechts rechnest du die Umkehrung: ' + p + ' · ' + a + ' = ' + a * p + '. Dann ' + a * p + ' : ' + b + ' = ' + a * p / b + '.') }; }
      if (t === 'j') { x = one([['Mehr Stunden arbeiten: Der Lohn wird', 1], ['Mehr Personen helfen beim Umzug: Die Zeit wird', 0], ['Mehr Äpfel kaufen: Der Preis wird', 1], ['Schneller fahren: Die Fahrzeit wird', 0], ['Mehr Maschinen laufen: Die Zeit für den Auftrag wird', 0], ['Mehr Fliesen legen: Die Fläche wird', 1]]); return { head: S('Mehr oder weniger?'), body: story(x[0] + ' …'), cols: 1, ans: x[1] ? 'm' : 'w', choices: [{ v: 'm', h: 'mehr' }, { v: 'w', h: 'weniger' }], why: S(x[1] ? 'Beides wächst.' : 'Das eine wächst, das andere wird kleiner.') }; }
      var u = one([['Öl', 'l'], ['Farbe', 'l'], ['Dünger', 'kg'], ['Kabel', 'm']]), p1 = R(3, 9), p2 = p1 + one([-1, 1, 2]), n1 = R(2, 5), n2 = n1 + R(1, 4), A1 = n1 + ' ' + u[1] + ' für ' + n1 * p1 + ' €', A2 = n2 + ' ' + u[1] + ' für ' + n2 * p2 + ' €';
      return tgM(u[0] + ': Welches Angebot ist günstiger?', '', p1 < p2 ? A1 : A2, [p1 < p2 ? A2 : A1], '1 ' + u[1] + ' kostet ' + p1 + ' € oder ' + p2 + ' €.');
    });
  };

  GEN.btmass = function () {
    var M = [['Blau', 'Weiß', 4], ['Sirup', 'Wasser', 7], ['Zement', 'Sand', 4], ['Reiniger', 'Wasser', 10], ['Essig', 'Öl', 3], ['Dünger', 'Wasser', 20]];
    return shuffle(['m', 'm', 'm', 't', 't', 'w', 'w', 'w', 'p', 'k']).map(function (t) {
      var q = one(M), n = R(2, 6), c, m;
      if (t === 'm') return zuAsk(q[0] + ' und ' + q[1] + ' im Verhältnis 1 : ' + q[2] + '. Wie viel ' + q[1] + ' kommt zu ' + n + NB + 'l ' + q[0] + '?', '', n * q[2], 'l', n + ' · ' + q[2] + ' = ' + n * q[2] + '.');
      if (t === 't') { m = R(2, 5); c = m + 1; return tgIn('Eine Mischung 1 : ' + m + ' ist zusammen ' + n * c + NB + 'l groß. Teile sie auf.', ['erster Teil: ' + nin(n, 'sm') + ' l', 'zweiter Teil: ' + nin(n * m, 'sm') + ' l'], n * m, 'Es sind ' + zz(c) + ' Teile: ' + n * c + ' : ' + c + ' = ' + n + '. Der zweite Teil: ' + n + ' · ' + m + ' = ' + n * m + '.'); }
      if (t === 'w') { m = one([100, 200, 50, 1000]); c = R(2, 9); if (m === 50) c = 2 * R(1, 5); return tgIn('Maßstab 1 : ' + fmt(m) + '. Wie lang ist die Strecke in Wirklichkeit?', [c + ' cm im Plan', c + ' · ' + fmt(m) + ' = ' + nin(c * m, 'sm') + ' cm', '= ' + nin(c * m / 100, 'sm') + ' m'], c * m / 100, c + ' · ' + fmt(m) + ' = ' + fmt(c * m) + ' cm. Teile durch 100: ' + c * m / 100 + ' m.'); }
      if (t === 'p') { c = R(2, 12); return zuAsk('Maßstab 1 : 100. Eine Wand ist ' + c + NB + 'm lang. Wie lang ist sie im Plan?', '', c, 'cm', '1 m ist im Plan 1 cm.'); }
      c = R(2, 9); return zuAsk('Auf der Wanderkarte ist 1 cm so lang wie 250 m. Wie lang sind ' + c + NB + 'cm?', '', 250 * c, 'm', c + ' · 250 = ' + fmt(250 * c) + '.');
    });
  };

  GEN.btberuf = function () {
    return shuffle(['u', 'u', 'r', 'r', 'z', 'z', 'z', 's', 's', 's']).map(function (t) {
      var N = one(BTN), a = R(3, 9), b = R(5, 12), c = R(4, 15), x;
      if (t === 'u') {
        x = one([[N + ' kauft ' + zz(a) + ' Säcke Zement für je ' + b + ' €. Ein Sack wiegt 25 kg. Wie viel kostet das?', '25 kg', [zz(a) + ' Säcke', b + ' €']], [N + ' ist 16 Jahre alt und arbeitet ' + zz(a) + ' Stunden für je 12 €. Wie hoch ist der Lohn?', '16 Jahre', [zz(a) + ' Stunden', '12 €']], ['Der Salon öffnet um 9 Uhr. ' + capz(zz(a)) + ' Kunden zahlen je 24 €. Wie viel nimmt der Salon ein?', '9 Uhr', [zz(a) + ' Kunden', '24 €']]]);
        return tgM('Welche Angabe brauchst du nicht?', story(x[0]), x[1], x[2], x[1] + ' ist für die Frage unwichtig.');
      }
      if (t === 'r') {
        x = one([[capz(zz(a)) + ' Hosen für je 39 € und ein Gürtel für ' + c + ' €', a + ' · 39 + ' + c, [a + ' + 39 + ' + c, a + ' · (39 + ' + c + ')']], ['Ein Brett ist ' + 60 * a + ' cm lang. Es wird in ' + zz(a) + ' gleiche Teile gesägt.', 60 * a + ' : ' + a, [60 * a + ' · ' + a, 60 * a + ' − ' + a]], [capz(zz(a)) + ' Kisten zu je ' + 12 + ' Flaschen', a + ' · 12', [a + ' + 12', '12 : ' + a]]]);
        return tgM('Welche Rechnung passt?', story(x[0]), x[1], x[2], 'Die passende Rechnung ist ' + x[1].replace(/ /g, NB) + '.');
      }
      if (t === 'z') {
        var k = R(0, 3), s = R(2, 9), d = R(3, 9), L = k === 0 ? [s, s + d, s + 2 * d, s + 3 * d, s + 4 * d] : k === 1 ? [s, 2 * s, 4 * s, 8 * s, 16 * s] : k === 2 ? [90 + s, 90 + s - d, 90 + s - 2 * d, 90 + s - 3 * d, 90 + s - 4 * d] : [s, s + 1, s + 3, s + 6, s + 10];
        return tgIn('Setze die Zahlenreihe fort.', [L.slice(0, 4).join('; ') + '; ' + nin(L[4], 'sm')], L[4], k === 0 ? 'Es kommt immer ' + d + ' dazu.' : k === 1 ? 'Jede Zahl ist doppelt so groß.' : k === 2 ? 'Es wird immer ' + d + ' weniger.' : 'Es kommt 1, 2, 3 und dann 4 dazu.');
      }
      if (Math.random() < .5) { x = R(2, 5); return tgIn(N + ' streicht ' + 15 * x + NB + 'm² Wand. Ein Eimer reicht für 15 m² und kostet ' + (20 + c) + NB + '€. Was kostet die Farbe?', ['Eimer: ' + nin(x, 'sm'), 'Preis: ' + nin(x * (20 + c), 'sm') + ' €'], x * (20 + c), 15 * x + ' : 15 = ' + x + '. Dann ' + x + ' · ' + (20 + c) + ' = ' + x * (20 + c) + '.'); }
      return tgIn(N + ' kauft ' + zz(a) + ' Schrauben-Sets für je ' + b + NB + '€ und bezahlt mit 120 €. Wie viel Geld gibt es zurück?', ['Preis: ' + nin(a * b, 'sm') + ' €', 'zurück: ' + nin(120 - a * b, 'sm') + ' €'], 120 - a * b, a + ' · ' + b + ' = ' + a * b + '. Dann 120 − ' + a * b + ' = ' + (120 - a * b) + '.');
    });
  };
  TIP.btkopf = S('Runde zuerst. 49 ist fast 50, 198 ist fast 200.');
  TIP.btschrift = S('Beginne rechts. Nur beim Dividieren beginnst du links.');
  TIP.btdezimal = S('Rechne zuerst ohne Komma. Setze das Komma dann im Ergebnis.');
  TIP.btbruch = S('Teile durch den Nenner. Rechne dann mal den Zähler.');
  TIP.btdrei = S('Rechne zuerst auf eins. Rechne dann auf die gesuchte Zahl.');
  TIP.btmass = S('Maßstab 1 : 100: 1 cm im Plan ist 1 m in Wirklichkeit.');
  TIP.btberuf = S('Lies zuerst die Frage. Welche Zahlen brauchst du dafür?');

  // ============================================================ Prozente und Geld (Jahrgang 9, lernzieldifferent, 29.12.2026)
  // Prozente im Kopf, Prozentwert, Prozentsatz/Grundwert, Rabatt und Steuer, Brutto/Netto, Zinsen, Raten und Verträge. Eigene Namen gd…
  var GDN = ['Emre', 'Lina', 'Noah', 'Aylin', 'Ben', 'Lea'];
  function gdE(h) { return btS(h, h % 100 ? 1 : 0); }   // Cent -> 12 oder 12,50
  function gdF(vor, h, e) { return vor + btK(h) + NB + (e || '€'); }
  function gdIn(head, zeilen, letzte, why) { return { kind: 'inp', head: S(head), body: tgC(zeilen), ans: btN(0, letzte), why: S(why) }; }
  function gdSt(kopf, zeilen) { return '<table style="border-collapse:collapse;margin:0 auto;font-size:clamp(14px,3.6vw,22px);letter-spacing:0"><tr><th colspan="2" style="border:2px solid var(--line);background:var(--ac-bg);padding:6px 8px">' + S(kopf) + '</th></tr>' + zeilen.map(function (z) { return '<tr><td style="border:2px solid var(--line);padding:4px 5px;text-align:left">' + S(z[0]) + '</td><td style="border:2px solid var(--line);padding:4px 5px;text-align:right;white-space:' + (/data-a|<input|<button|class=/.test(z[1]) ? 'normal' : 'nowrap') + '">' + z[1] + '</td></tr>'; }).join('') + '</table>'; }

  GEN.gdkopf = function () {
    return shuffle(['k', 'k', 'k', 'k', 'z', 'z', 'b', 'b', 'u', 'u']).map(function (t) {
      var p, g, w;
      if (t === 'k') { p = one([50, 25, 20, 10, 1]); w = R(2, 24); g = w * 100 / p; if (g > 5000) { w = R(2, 40); g = w * 100; p = 1; } return tgIn('Rechne im Kopf.', [p + NB + '% von ' + fmt(g) + NB + '€ = ' + nin(w, 'sm') + NB + '€'], w, p + ' % heißt: geteilt durch ' + 100 / p + '. ' + fmt(g) + ' : ' + 100 / p + ' = ' + w + '.'); }
      if (t === 'z') { p = one([30, 40, 60, 70, 90]); g = 10 * R(2, 30); w = g / 10; return tgIn('Rechne zuerst 10 %.', ['10' + NB + '% von ' + g + NB + '€ = ' + nin(w, 'sm') + NB + '€', p + NB + '% von ' + g + NB + '€ = ' + nin(w * p / 10, 'sm') + NB + '€'], w * p / 10, p + ' % sind ' + zz(p / 10) + 'mal 10 %: ' + p / 10 + ' · ' + w + ' = ' + w * p / 10 + '.'); }
      if (t === 'b') { var q = one([[50, 'die Hälfte'], [25, 'ein Viertel'], [20, 'ein Fünftel'], [10, 'ein Zehntel'], [75, 'drei Viertel'], [1, 'ein Hundertstel']]), o = shuffle([50, 25, 20, 10, 75, 1].filter(function (x) { return x !== q[0]; })); return tgM('Wie viel Prozent sind das?', story(capz(q[1])), q[0] + ' %', [o[0] + ' %', o[1] + ' %'], capz(q[1]) + ' sind ' + q[0] + ' %.', 3); }
      p = one([[19, 20], [49, 50], [26, 25], [9, 10], [11, 10], [51, 50]]); g = 100 * R(1, 9); w = g * p[1] / 100; return tgM('Welcher Betrag passt ungefähr?', big(p[0] + NB + '% von ' + g + NB + '€', 'sm'), fmt(w) + ' €', [fmt(w * 3 > g ? w / 5 : w * 3) + ' €', fmt(g) + ' €'], p[0] + ' % sind fast ' + p[1] + ' %.');
    });
  };

  GEN.gdwert = function () {
    var W = [['Prozent', 'Preis in €', '€'], ['Prozent', 'Lohn in €', '€'], ['Prozent', 'Personen', 'Personen'], ['Prozent', 'Karten', 'Karten']];
    return shuffle(['d', 'd', 'd', 'd', 'e', 'e', 't', 't', 'l', 'w']).map(function (t) {
      var w = one(W), g = 100 * R(2, 12), p = one([4, 6, 8, 12, 15, 18, 24, 30, 35, 45, 60]), e = g / 100, r = e * p;
      if (t === 'd') return { kind: 'inp', head: S('Berechne den Prozentwert mit dem Dreisatz.'), body: zuDs(w, [[100, g], [1, nin(e, 'sm')], [p, nin(r, 'sm')]], [zuOp(':' + NB + 100), zuOp(MP + NB + p)]), ans: r, why: S(fmt(g) + ' : 100 = ' + e + '. Dann ' + e + ' · ' + p + ' = ' + r + '.') };
      if (t === 'e') { g = 10 * R(4, 95); return gdIn('Wie viel ist 1 %?', [gdF('1' + NB + '% von ' + g + NB + '€ = ', g)], g, 'Teile durch 100. Das Komma rückt zwei Stellen nach links: ' + gdE(g) + ' €.'); }
      if (t === 't') { g = 50 * R(3, 30); p = 2 * R(1, 40); r = g * p / 100; return tgIn('Rechne. Du darfst den Taschenrechner benutzen.', [p + NB + '% von ' + fmt(g) + NB + '€', fmt(g) + ' : 100 · ' + p + ' = ' + nin(r, 'sm') + NB + '€'], r, fmt(g) + ' : 100 · ' + p + ' = ' + fmt(r) + '.'); }
      if (t === 'l') { p = R(2, 6); return tgIn(one(GDN) + ' bekommt ' + fmt(g) + NB + '€ Lohn. Der Lohn steigt um ' + p + NB + '%.', ['Erhöhung: ' + nin(e * p, 'sm') + NB + '€', 'neuer Lohn: ' + nin(g + e * p, 'sm') + NB + '€'], g + e * p, fmt(g) + ' : 100 · ' + p + ' = ' + e * p + '. Dann ' + fmt(g) + ' + ' + e * p + ' = ' + fmt(g + e * p) + '.'); }
      var q = one([['Grundwert', 'das Ganze'], ['Prozentsatz', 'der Anteil in %'], ['Prozentwert', 'der Teil vom Ganzen']]), o = ['Grundwert', 'Prozentsatz', 'Prozentwert'].filter(function (x) { return x !== q[0]; }); return tgM('Wie heißt das?', story(capz(q[1])), q[0], o, capz(q[1]) + ' heißt ' + q[0] + '.');
    });
  };

  GEN.gdsatz = function () {
    var K = [['Fragen', 'Prozent'], ['Schüsse', 'Prozent'], ['Personen', 'Prozent']];
    return shuffle(['s', 's', 's', 't', 't', 'g', 'g', 'h', 'w', 'w']).map(function (t) {
      var n = one([10, 20, 25, 50]), a = R(2, n - 1), e = 100 / n, k = one(K), p, x;
      if (t === 's') return { kind: 'inp', head: S(a + ' von ' + n + ': Wie viel Prozent sind das?'), body: zuDs(k, [[n, 100], [1, nin(e, 'sm')], [a, nin(e * a, 'sm')]], [zuOp(':' + NB + n), zuOp(MP + NB + a)]), ans: e * a, why: S('100 : ' + n + ' = ' + e + '. Dann ' + e + ' · ' + a + ' = ' + e * a + ' %.') };
      if (t === 't') { n = 4 * R(5, 22); p = one([25, 50, 75]); a = n * p / 100; return tgIn('Rechne. Du darfst den Taschenrechner benutzen.', [a + ' von ' + n + ' Personen', a + ' : ' + n + ' · 100 = ' + nin(p, 'sm') + NB + '%'], p, 'Teil : Ganzes · 100. ' + a + ' : ' + n + ' · 100 = ' + p + '.'); }
      if (t === 'g') { p = one([5, 10, 15, 20, 25, 30, 40]); x = R(2, 9); return { kind: 'inp', head: S(p + ' % sind ' + p * x + ' €. Wie viel ist das Ganze?'), body: zuDs(['Prozent', 'Preis in €'], [[p, p * x], [1, nin(x, 'sm')], [100, nin(100 * x, 'sm')]], [zuOp(':' + NB + p), zuOp(MP + NB + 100)]), ans: 100 * x, why: S(p * x + ' : ' + p + ' = ' + x + '. Dann ' + x + ' · 100 = ' + 100 * x + '.') }; }
      if (t === 'h') { n = one([10, 20, 25, 50]); a = R(1, n - 1); return tgIn('Wie viele sind es von 100?', [a + ' von ' + n + ' = ' + nin(a * 100 / n, 'sm') + ' von 100', 'Das sind ' + nin(a * 100 / n, 'sm') + NB + '%.'], a * 100 / n, 'Von ' + n + ' auf 100 rechnest du mal ' + 100 / n + '.'); }
      var q = one([['Von 60 Autos sind 20 % rot. Wie viele sind das?', 2], ['Neun von 30 Jugendlichen fehlen. Wie viel Prozent sind das?', 1], ['40 % sind 80 €. Wie viel ist das Ganze?', 0], ['Eine Jacke kostet 70 €. Du sparst 10 %. Wie viel Euro sind das?', 2], ['Acht Karten sind 25 % aller Karten. Wie viele Karten gibt es?', 0], ['Lea trifft sechs von acht Schüssen. Wie viel Prozent sind das?', 1]]), G = ['Grundwert', 'Prozentsatz', 'Prozentwert']; return tgM('Was ist gesucht?', story(q[0]), G[q[1]], G.filter(function (_, i) { return i !== q[1]; }), 'Gesucht ist der ' + G[q[1]] + '.');
    });
  };

  GEN.gdrabatt = function () {
    var W = [['Eine Hose', 40, 90], ['Ein Rucksack', 50, 120], ['Schuhe', 60, 140], ['Ein Fahrrad', 300, 900], ['Eine Uhr', 50, 200]];
    return shuffle(['r', 'r', 'r', 'r', 'm', 'm', 'v', 'v', 's', 's']).map(function (t) {
      var w = one(W), g = 10 * R(w[1] / 10, w[2] / 10), p = one([10, 20, 30, 40, 50]), r = g * p / 100;
      if (t === 'r') return tgIn(w[0] + (w[0] === 'Schuhe' ? ' kosten ' : ' kostet ') + g + NB + '€. Es gibt ' + p + NB + '% Rabatt.', ['Rabatt: ' + nin(r, 'sm') + NB + '€', 'neuer Preis: ' + nin(g - r, 'sm') + NB + '€'], g - r, g + ' : 100 · ' + p + ' = ' + r + '. Dann ' + g + ' − ' + r + ' = ' + (g - r) + '.');
      if (t === 'm') { g = 100 * R(1, 9); p = one([19, 19, 7]); r = g * p / 100; return tgIn((p === 7 ? 'Bücher kosten ' : 'Eine Reparatur kostet ') + g + NB + '€ ohne Steuer. Dazu kommen ' + p + NB + '% Mehrwertsteuer.', ['Steuer: ' + nin(r, 'sm') + NB + '€', 'mit Steuer: ' + nin(g + r, 'sm') + NB + '€'], g + r, g + ' : 100 · ' + p + ' = ' + r + '. Dann ' + g + ' + ' + r + ' = ' + (g + r) + '.'); }
      if (t === 'v') { var a, b, pa, pb, na, nb_; do { a = 10 * R(5, 15); b = a + 10 * R(1, 4); pa = one([10, 20]); pb = one([20, 30, 40]); na = a - a * pa / 100; nb_ = b - b * pb / 100; } while (na === nb_ || pa === pb); var A = a + ' € mit ' + pa + ' % Rabatt', B = b + ' € mit ' + pb + ' % Rabatt'; return tgM('Was ist günstiger?', '', na < nb_ ? A : B, [na < nb_ ? B : A], 'Die neuen Preise sind ' + na + ' € und ' + nb_ + ' €.'); }
      var q = one([['ein Brot', 7], ['ein Handy', 19], ['ein Buch', 7], ['eine Jeans', 19], ['Äpfel', 7], ['ein Haarschnitt', 19], ['ein Tisch', 19], ['Mehl', 7]]); return tgM('Wie viel Mehrwertsteuer gibt es?', story(capz(q[0])), q[1] + ' %', [(q[1] === 7 ? 19 : 7) + ' %'], q[1] === 7 ? '7 % gibt es für viele Lebensmittel und für Bücher.' : 'Für die meisten Waren und Arbeiten sind es 19 %.');
    });
  };

  GEN.gdlohn = function () {
    return shuffle(['b', 'b', 'a', 'a', 'p', 'p', 'z', 'z', 'h', 'h']).map(function (t) {
      var N = one(GDN), g, p, r;
      if (t === 'b') { var q = one([['Das ist der ganze Lohn vor den Abzügen.', 'Bruttolohn', ['Nettolohn', 'Lohnsteuer']], ['Dieses Geld kommt auf dem Konto an.', 'Nettolohn', ['Bruttolohn', 'Lohnsteuer']], ['Sie bezahlt Arzt und Krankenhaus.', 'Krankenversicherung', ['Rentenversicherung', 'Lohnsteuer']], ['Sie zahlt Geld, wenn man alt ist und nicht mehr arbeitet.', 'Rentenversicherung', ['Krankenversicherung', 'Pflegeversicherung']], ['Dieses Geld bekommt der Staat.', 'Lohnsteuer', ['Nettolohn', 'Krankenversicherung']], ['Sie hilft, wenn man keine Arbeit hat.', 'Arbeitslosen\u00adversicherung', ['Rentenversicherung', 'Pflegeversicherung']]]); return tgM('Welches Wort passt?', story(q[0]), q[1], q[2], 'Richtig ist: ' + q[1] + '.'); }
      if (t === 'a') { g = 100 * R(9, 14); var k = R(80, 120), rv = R(84, 130), pf = R(16, 25), al = R(12, 18), s = k + rv + pf + al; return { kind: 'inp', head: S('Lies die Lohnabrechnung. Berechne die Abzüge und den Nettolohn.'), body: '<div class="card" style="padding:12px 8px;font-weight:600">' + gdSt('Lohnabrechnung von ' + N, [['Bruttolohn', fmt(g) + NB + '€'], ['Krankenversicherung', '− ' + k + NB + '€'], ['Rentenversicherung', '− ' + rv + NB + '€'], ['Pflegeversicherung', '− ' + pf + NB + '€'], ['Arbeitslosenversicherung', '− ' + al + NB + '€'], ['Abzüge zusammen', nin(s, 'sm') + NB + '€'], ['Nettolohn', nin(g - s, 'sm') + NB + '€']]) + '</div>', ans: g - s, why: S('Abzüge: ' + k + ' + ' + rv + ' + ' + pf + ' + ' + al + ' = ' + s + '. Dann ' + fmt(g) + ' − ' + s + ' = ' + fmt(g - s) + '.') }; }
      if (t === 'p') { g = 100 * R(8, 30); p = one([20, 25, 30]); r = g * p / 100; return tgIn('Der Bruttolohn ist ' + fmt(g) + NB + '€. Die Abzüge sind ' + p + NB + '%.', ['Abzüge: ' + nin(r, 'sm') + NB + '€', 'Nettolohn: ' + nin(g - r, 'sm') + NB + '€'], g - r, fmt(g) + ' : 100 · ' + p + ' = ' + r + '. Dann ' + fmt(g) + ' − ' + r + ' = ' + fmt(g - r) + '.'); }
      if (t === 'z') { g = one([16, 20, 24]); p = one([25, 50, 100]); r = g * p / 100; return tgIn(N + ' verdient ' + g + NB + '€ pro Stunde. ' + one(['Am Sonntag', 'In der Nacht', 'Am Feiertag']) + ' gibt es ' + p + NB + '% Zuschlag.', ['Zuschlag: ' + nin(r, 'sm') + NB + '€', 'neuer Stundenlohn: ' + nin(g + r, 'sm') + NB + '€'], g + r, p + ' % von ' + g + ' € sind ' + r + ' €. Dann ' + g + ' + ' + r + ' = ' + (g + r) + '.'); }
      g = R(15, 22); p = 10 * R(2, 16); return zuAsk(N + ' arbeitet im Monat ' + p + ' Stunden für ' + g + NB + '€ pro Stunde. Wie hoch ist der Bruttolohn?', '', p * g, '€', p + ' · ' + g + ' = ' + fmt(p * g) + '.');
    });
  };

  GEN.gdzinsen = function () {
    return shuffle(['j', 'j', 'j', 'm', 'm', 'm', 'k', 'k', 'b', 'w']).map(function (t) {
      var k = 100 * R(3, 40), p = R(2, 6), z = k * p / 100, m;
      if (t === 'j') return tgIn('Berechne die Zinsen für ein Jahr.', ['Kapital: ' + fmt(k) + NB + '€; Zinssatz: ' + p + NB + '%', 'Zinsen: ' + nin(z, 'sm') + NB + '€'], z, fmt(k) + ' : 100 · ' + p + ' = ' + z + '.');
      if (t === 'm') { k = 600 * R(1, 6); p = one([2, 4, 6]); z = k * p / 100; m = R(2, 11); return tgIn('Berechne die Zinsen für ' + zz(m) + ' Monate.', ['Kapital: ' + fmt(k) + NB + '€; Zinssatz: ' + p + NB + '%', 'im Jahr: ' + nin(z, 'sm') + NB + '€', 'im Monat: ' + nin(z / 12, 'sm') + NB + '€', 'in ' + zz(m) + ' Monaten: ' + nin(z / 12 * m, 'sm') + NB + '€'], z / 12 * m, fmt(k) + ' : 100 · ' + p + ' = ' + z + '. ' + z + ' : 12 = ' + z / 12 + '. ' + z / 12 + ' · ' + m + ' = ' + z / 12 * m + '.'); }
      if (t === 'k') return tgIn(one(GDN) + ' spart ' + fmt(k) + NB + '€ bei ' + p + NB + '% Zinsen. Wie viel Geld ist nach einem Jahr auf dem Konto?', ['Zinsen: ' + nin(z, 'sm') + NB + '€', 'zusammen: ' + nin(k + z, 'sm') + NB + '€'], k + z, 'Zinsen: ' + z + ' €. Dann ' + fmt(k) + ' + ' + z + ' = ' + fmt(k + z) + '.');
      if (t === 'b') { var q = one([['Aylin hat Geld auf dem Sparkonto.', 1], ['Ben leiht sich Geld für einen Roller.', 0], ['Frau Koch nimmt einen Kredit auf.', 0], ['Emre legt 200 € bei der Bank an.', 1], ['Herr Yilmaz überzieht sein Konto.', 0]]); return tgM('Was stimmt?', story(q[0]), q[1] ? 'bekommt Zinsen' : 'bezahlt Zinsen', [q[1] ? 'bezahlt Zinsen' : 'bekommt Zinsen'], q[1] ? 'Wer Geld spart, bekommt Zinsen.' : 'Wer Geld leiht, bezahlt Zinsen.'); }
      var w = one([['Das Geld, das man spart oder leiht', 'Kapital', ['Zinssatz', 'Zinsen']], ['Die Prozentzahl', 'Zinssatz', ['Kapital', 'Zinsen']], ['Das Geld, das dazukommt', 'Zinsen', ['Kapital', 'Zinssatz']]]); return tgM('Wie heißt das?', story(w[0]), w[1], w[2], w[0] + ' heißt ' + w[1] + '.');
    });
  };

  GEN.gdvertrag = function () {
    var W = [['Ein Handy', 'sofort', 240, 600], ['Ein Laptop', 'sofort', 480, 960], ['Ein Fernseher', 'sofort', 360, 840], ['Ein Sofa', 'sofort', 600, 1200]];
    return shuffle(['r', 'r', 'r', 'h', 'h', 'j', 'j', 'p', 'p', 's']).map(function (t) {
      var w = one(W), m = one([10, 12]), g = 120 * R(w[2] / 120, w[3] / 120), r = g / m + R(2, 6), a, b, c;
      if (t === 'r') return tgIn(w[0] + ' kostet sofort ' + fmt(g) + NB + '€. In Raten: ' + zz(m) + ' Monate je ' + r + NB + '€.', ['mit Raten: ' + nin(m * r, 'sm') + NB + '€', 'mehr: ' + nin(m * r - g, 'sm') + NB + '€'], m * r - g, m + ' · ' + r + ' = ' + fmt(m * r) + '. Dann ' + fmt(m * r) + ' − ' + fmt(g) + ' = ' + (m * r - g) + '.');
      if (t === 'h') { a = R(8, 25); b = 10 * R(1, 4); c = one([12, 24]); return tgIn('Ein Handytarif kostet ' + a + NB + '€ im Monat und einmalig ' + b + NB + '€. Der Vertrag läuft ' + (c === 12 ? 'zwölf' : c) + ' Monate.', ['Monate: ' + c + ' · ' + a + ' = ' + nin(c * a, 'sm') + NB + '€', 'alles zusammen: ' + nin(c * a + b, 'sm') + NB + '€'], c * a + b, c + ' · ' + a + ' = ' + c * a + '. Dann ' + c * a + ' + ' + b + ' = ' + (c * a + b) + '.'); }
      if (t === 'j') { a = R(5, 30); return zuAsk(one(['Ein Musik-Abo', 'Ein Fitnessstudio', 'Ein Sportverein', 'Eine Versicherung']) + ' kostet ' + a + NB + '€ im Monat. Wie viel ist das im Jahr?', '', 12 * a, '€', '12 · ' + a + ' = ' + 12 * a + '.'); }
      if (t === 'p') { a = 100 * R(11, 18); b = 10 * R(45, 65); c = 10 * R(20, 40); return tgIn(one(GDN) + ' hat ' + fmt(a) + NB + '€ netto. Die Miete kostet ' + b + NB + '€. Alles andere kostet ' + c + NB + '€.', ['Ausgaben: ' + nin(b + c, 'sm') + NB + '€', 'übrig: ' + nin(a - b - c, 'sm') + NB + '€'], a - b - c, b + ' + ' + c + ' = ' + fmt(b + c) + '. Dann ' + fmt(a) + ' − ' + fmt(b + c) + ' = ' + (a - b - c) + '.'); }
      a = R(9, 14); b = a + R(2, 5); c = 10 * R(4, 9); var A = 12 * a + c, B = 12 * b; while (A === B) { b++; B = 12 * b; } var TA = a + ' € im Monat und einmalig ' + c + ' €', TB = b + ' € im Monat'; return tgM('Welcher Vertrag ist in einem Jahr günstiger?', '', A < B ? TA : TB, [A < B ? TB : TA], 'Im Jahr kosten sie ' + A + ' € und ' + B + ' €.');
    });
  };
  TIP.gdkopf = S('10 % ist geteilt durch 10. 20 % ist geteilt durch 5.');
  TIP.gdwert = S('Teile durch 100. Rechne dann mal den Prozentsatz.');
  TIP.gdsatz = S('Das Ganze sind immer 100 %.');
  TIP.gdrabatt = S('Rabatt abziehen. Steuer dazurechnen.');
  TIP.gdlohn = S('Brutto − Abzüge = Netto');
  TIP.gdzinsen = S('Berechne zuerst die Zinsen für ein Jahr. Ein Jahr hat zwölf Monate.');
  TIP.gdvertrag = S('Rechne immer aus, was alles zusammen kostet.');

  // ============================================================ Flächen (Jahrgang 9, lernzieldifferent, 29.12.2026)
  // Rechteck/Quadrat/Dreieck, Parallelogramm/Trapez, Kreis, Kreisteile/Ring, zusammengesetzte Flächen, Material und Kosten. Eigene Namen fn… (h = Hundertstel)
  function fnIn(head, bild, zl, h, why) { return { kind: 'inp', head: S(head), body: (bild ? zuG(bild) : '') + tgC(zl), ans: btN(0, h), why: S(why) }; }
  function fnE(t, h, e) { return '<span style="white-space:nowrap">' + t + ' ' + btK(h) + NB + e + '</span>'; }
  function fnZ(h) { return btS(h, 0); }
  function fnSv(W, H, s, mw) { return '<svg class="gsv" viewBox="0 0 ' + W + ' ' + H + '" style="max-width:' + (mw || W) + 'px;margin:0 auto;letter-spacing:0">' + s + '</svg>'; }
  function fnP(d) { return '<path d="' + d + '" fill="' + ACL + '" stroke="' + INK + '" stroke-width="4" stroke-linejoin="round"/>'; }
  function fnKr(x, y, r, f) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + f + '" stroke="' + INK + '" stroke-width="4"/>'; }
  function fnHalb(t) { return fnSv(260, 172, fnP('M10 128A120 120 0 0 1 250 128Z') + ln(10, 128, 250, 128, '#d9480f', 6) + tx(130, 162, t, 26, INK, 700), 230); }
  function fnViertel(t) { return fnSv(190, 194, fnP('M20 150V10A140 140 0 0 1 160 150Z') + ln(20, 150, 160, 150, '#d9480f', 6) + tx(90, 184, t, 26, INK, 700), 165); }
  function fnRing(R_, r_, e) { var a = 80, b = 80 * r_ / R_; return fnSv(320, 236, fnKr(160, 85, a, ACL) + fnKr(160, 85, b, '#fff') + ln(160, 85, 240, 85, '#d9480f', 6) + ln(160, 85, 160 - b * .707, 85 - b * .707, '#d9480f', 6) + tx(160, 196, 'großer Radius: ' + R_ + ' ' + e, 24, INK, 700) + tx(160, 228, 'kleiner Radius: ' + r_ + ' ' + e, 24, INK, 700), 270); }
  function fnRe(a, b, e) { return viSvg([[0, 0], [a, 0], [a, b], [0, b]], { s: [a + ' ' + e, b + ' ' + e], bw: 230, bh: 130, mw: 330 }); }
  function fnDr(g, h, e) { return viSvg([[0, 0], [g, 0], [g * .4, h]], { s: [g + ' ' + e], h: [g * .4, h + ' ' + e], bw: 230, bh: 140, mw: 330 }); }
  function fnL(a, b, c, d) {   // L: I = a × b (links, hoch), II = c × d (rechts)
    var k = Math.min(250 / (a + c), 170 / b), x = 70, y = 36, u = y + b * k, q = x + a * k, w = q + c * k, v = u - d * k;
    return fnSv(Math.round(w + 74), Math.round(u + 14), fnP('M' + x + ' ' + u + 'V' + y + 'H' + q + 'V' + v + 'H' + w + 'V' + u + 'Z') + ln(q, v, q, u, '#d9480f', 4, '9 7') + tx((x + q) / 2, y - 10, a + ' m', 24, INK, 700) + tx(x - 8, (y + u) / 2 + 8, b + ' m', 24, INK, 700, 'end') + tx((q + w) / 2, v - 10, c + ' m', 24, INK, 700) + tx(w + 8, (u + v) / 2 + 8, d + ' m', 24, INK, 700, 'start') + tx((x + q) / 2, (y + u) / 2 + 10, 'I', 28, INK, 800) + tx((q + w) / 2, (u + v) / 2 + 10, 'II', 28, INK, 800), 330);
  }
  function fnNb(o) { ['head', 'why'].forEach(function (k) { o[k] = o[k].replace(/(\d) (<span class="w"><span>(?:cm|dm|m|km|kg|kW|kWh|h)<|€|%)/g, '$1' + NB + '$2'); }); return o; }
  var FNN = ['Emre', 'Lina', 'Noah', 'Aylin', 'Ben', 'Lea'];

  GEN.fndreieck = function () {
    return shuffle(['r', 'r', 'd', 'd', 'd', 'q', 'f', 'f', 'e', 's']).map(function (t) {
      var e = one(['cm', 'm']), a, b, x;
      if (t === 'r') { do { a = R(4, 12); b = R(3, 9); } while (b >= a); return tgIn2(a, b, e); }
      if (t === 'd') { do { a = R(4, 14); b = R(3, 10); } while (a * b % 2 || b > a * 1.2 || a > 4 * b); return fnIn('Berechne den Flächeninhalt vom Dreieck.', fnDr(a, b, e), ['A = ' + a + ' · ' + b + ' : 2', fnE('A =', a * b * 50, e + '²')], a * b * 50, 'Grundseite mal Höhe, geteilt durch 2: ' + a + ' · ' + b + ' = ' + a * b + '. Dann ' + a * b + ' : 2 = ' + a * b / 2 + '.'); }
      if (t === 'q') { a = R(4, 15); return fnIn('Ein Quadrat hat die Seite a = ' + a + ' ' + e + '. Berechne Umfang und Flächeninhalt.', '', [fnE('u =', 400 * a, e), fnE('A =', 100 * a * a, e + '²')], 100 * a * a, 'u = 4 · ' + a + ' = ' + 4 * a + '. A = ' + a + ' · ' + a + ' = ' + a * a + '.'); }
      if (t === 'f') { x = one([['Ein Zimmer ist ' + R(4, 7) + ' m lang und 3 m breit.', 0], ['Ein Segel ist unten ' + R(2, 4) + ' m breit und 6 m hoch.', 2], ['Eine Fliese ist an jeder Seite ' + one([10, 20, 30]) + ' cm lang.', 1], ['Ein Giebel ist unten ' + R(7, 10) + ' m breit und 4 m hoch.', 2], ['Ein Garten ist ' + R(12, 20) + ' m lang und 8 m breit.', 0]]); var F = ['a · b', 'a · a', 'g · h : 2']; return tgM('Welche Formel passt zum Flächeninhalt?', story(x[0]), F[x[1]], F.filter(function (_, i) { return i !== x[1]; }), ['Das ist ein Rechteck.', 'Das ist ein Quadrat.', 'Das ist ein Dreieck.'][x[1]] + ' Die Formel ist ' + F[x[1]] + '.'); }
      if (t === 'e') { a = R(2, 9); x = one([['m²', 'dm²'], ['dm²', 'cm²']]); return Math.random() < .5 ? fnIn('Rechne in die andere Einheit um.', '', [fnE(a + NB + x[0] + ' =', a * 10000, x[1])], a * 10000, '1 ' + x[0] + ' sind 100 ' + x[1] + '. Rechne mal 100.') : fnIn('Rechne in die andere Einheit um.', '', [fnE(a * 100 + NB + x[1] + ' =', a * 100, x[0])], a * 100, '100 ' + x[1] + ' sind 1 ' + x[0] + '. Teile durch 100.'); }
      a = R(3, 9); b = R(3, 9); return fnIn('Ein Rechteck ist ' + a * b + ' m² groß. Eine Seite ist ' + a + ' m lang. Wie lang ist die andere Seite?', '', [fnE(a * b + ' : ' + a + ' =', 100 * b, 'm')], 100 * b, 'Teile die Fläche durch die bekannte Seite: ' + a * b + ' : ' + a + ' = ' + b + '.');
    }).map(fnNb);
    function tgIn2(a, b, e) { return fnIn('Berechne Umfang und Flächeninhalt.', fnRe(a, b, e), [fnE('u =', 200 * (a + b), e), fnE('A =', 100 * a * b, e + '²')], 100 * a * b, 'u = 2 · ' + a + ' + 2 · ' + b + ' = ' + 2 * (a + b) + '. A = ' + a + ' · ' + b + ' = ' + a * b + '.'); }
  };

  GEN.fntrapez = function () {
    return shuffle(['p', 'p', 'p', 't', 't', 't', 't', 'f', 'f', 'w']).map(function (t) {
      var e = one(['cm', 'm']), a, c, h, s;
      if (t === 'p') { do { a = R(5, 14); h = R(3, 9); } while (h > a); return fnIn('Berechne den Flächeninhalt vom Parallelogramm.', viSvg(viPara(a, h * .45, h), { s: [a + ' ' + e], h: [h * .45, h + ' ' + e], bw: 240, bh: 140, mw: 340 }), ['A = ' + a + ' · ' + h, fnE('A =', 100 * a * h, e + '²')], 100 * a * h, 'Grundseite mal Höhe: ' + a + ' · ' + h + ' = ' + a * h + '.'); }
      if (t === 't') { do { a = R(7, 15); c = R(3, a - 2); h = R(3, 9); } while ((a + c) * h % 2 || h > a * .8); s = a + c; return fnIn('Berechne den Flächeninhalt vom Trapez.', viSvg(viTrap(a, c, (a - c) * .4, h), { s: [a + ' ' + e, null, c + ' ' + e], h: [(a - c) * .4 + c * .25, h + ' ' + e], bw: 240, bh: 140, mw: 340 }), [fnE(a + ' + ' + c + ' =', 100 * s, e), fnE(s + ' · ' + h + ' : 2 =', 50 * s * h, e + '²')], 50 * s * h, 'Addiere die parallelen Seiten: ' + s + '. Dann ' + s + ' · ' + h + ' : 2 = ' + s * h / 2 + '.'); }
      if (t === 'f') { a = R(5, 9); c = R(2, 4); h = R(3, 6); var T = Math.random() < .5; return tgM('Welche Rechnung passt?', zuG(T ? viSvg(viTrap(a, c, (a - c) * .4, h), { s: [a + ' cm', null, c + ' cm'], h: [(a - c) * .4 + c * .25, h + ' cm'], bw: 220, bh: 120, mw: 320 }) : viSvg(viPara(a, h * .4, h), { s: [a + ' cm'], h: [h * .4, h + ' cm'], bw: 220, bh: 120, mw: 320 })), T ? '(' + a + ' + ' + c + ') · ' + h + ' : 2' : a + ' · ' + h, T ? [a + ' · ' + c + ' : 2', a + ' · ' + h] : [a + ' · ' + h + ' : 2', a + ' + ' + h], T ? 'Beim Trapez addierst du a und c. Rechne dann mal h und geteilt durch 2.' : 'Beim Parallelogramm rechnest du Grundseite mal Höhe.'); }
      s = one([['Beim Parallelogramm rechnest du g · h.', 1], ['Beim Parallelogramm teilst du durch 2.', 0], ['Beim Trapez teilst du durch 2.', 1], ['Ein Trapez hat zwei parallele Seiten.', 1], ['Beim Trapez multiplizierst du a und c.', 0], ['Die Höhe steht im rechten Winkel.', 1]]); return tgM('Stimmt das?', story(s[0]), s[1] ? 'richtig' : 'falsch', [s[1] ? 'falsch' : 'richtig'], 'Parallelogramm: g · h. Trapez: (a + c) · h : 2.');
    }).map(fnNb);
  };

  GEN.fnkreis = function () {
    var W = [['Emre legt einen Zaun um ein rundes Beet.', 'U'], ['Aylin streicht eine runde Tischplatte.', 'F'], ['Noah sät Rasen in ein rundes Beet.', 'F'], ['Lea klebt ein Band um den Rand vom Tisch.', 'U'], ['Ben läuft einmal um einen runden Teich.', 'U'], ['Eine runde Terrasse bekommt Fliesen.', 'F']];
    return shuffle(['u', 'u', 'u', 'f', 'f', 'f', 'r', 'b', 'w', 'w']).map(function (t) {
      var a, d, r, e, h;
      if (t === 'u') { a = krD(); d = a[0]; e = a[1]; h = krU(d); return fnIn('Berechne den Umfang.', krBild('d', 'd = ' + d + ' ' + e), ['u = 3,14 · ' + d, fnE('u =', h, e)], h, 'Umfang = 3,14 · Durchmesser: 3,14 · ' + d + ' = ' + fnZ(h) + '.'); }
      if (t === 'f') { a = krR(); r = a[0]; e = a[1]; h = krA(r); return fnIn('Berechne den Flächeninhalt.', krBild('r', 'r = ' + r + ' ' + e), ['A = 3,14 · ' + r + ' · ' + r, fnE('A =', h, e + '²')], h, 'Flächeninhalt = 3,14 · Radius · Radius: 3,14 · ' + r + ' · ' + r + ' = ' + fnZ(h) + '.'); }
      if (t === 'r') { r = R(2, 15); return Math.random() < .5 ? fnIn('Berechne den Durchmesser.', '', ['r = ' + r + NB + 'cm', fnE('d =', 200 * r, 'cm')], 200 * r, 'Der Durchmesser ist doppelt so lang wie der Radius.') : fnIn('Berechne den Radius.', '', ['d = ' + r + NB + 'cm', fnE('r =', 50 * r, 'cm')], 50 * r, 'Der Radius ist halb so lang wie der Durchmesser: ' + r + ' : 2 = ' + fnZ(50 * r) + '.'); }
      if (t === 'b') { a = krR(); r = a[0]; e = a[1]; h = krA(r); return fnIn('Berechne zuerst den Radius, dann den Flächeninhalt.', '', ['d = ' + 2 * r + NB + e, fnE('r =', 100 * r, e), fnE('A =', h, e + '²')], h, 'r = ' + r + '. Dann 3,14 · ' + r + ' · ' + r + ' = ' + fnZ(h) + '.'); }
      a = one(W); return tgM('Was musst du berechnen?', story(a[0]), a[1] === 'U' ? 'Umfang' : 'Flächeninhalt', [a[1] === 'U' ? 'Flächeninhalt' : 'Umfang'], a[1] === 'U' ? 'Der Umfang ist der Weg außen herum.' : 'Der Flächeninhalt sagt, wie groß die Fläche innen ist.');
    }).map(fnNb);
  };

  GEN.fnteile = function () {
    return shuffle(['h', 'h', 'h', 'v', 'v', 'v', 'r', 'r', 'r', 'w']).map(function (t) {
      var e = one(['cm', 'm']), r, q, A, B;
      if (t === 'h') { r = one([1, 2, 3, 4, 5, 6, 10, 20]); A = krA(r); return fnIn('Berechne den Flächeninhalt vom Halbkreis.', fnHalb('d = ' + 2 * r + ' ' + e), ['r = ' + nin(r, 'sm') + NB + e, fnE('ganzer Kreis:', A, e + '²'), fnE('Halbkreis:', A / 2, e + '²')], A / 2, 'Der Radius ist ' + r + '. Ganzer Kreis: 3,14 · ' + r + ' · ' + r + ' = ' + fnZ(A) + '. Teile durch 2.'); }
      if (t === 'v') { r = one([2, 4, 6, 8, 10, 20]); A = krA(r); return fnIn('Berechne den Flächeninhalt vom Viertelkreis.', fnViertel('r = ' + r + ' ' + e), [fnE('ganzer Kreis:', A, e + '²'), fnE('Viertelkreis:', A / 4, e + '²')], A / 4, 'Ganzer Kreis: 3,14 · ' + r + ' · ' + r + ' = ' + fnZ(A) + '. Teile durch 4.'); }
      if (t === 'r') { q = one([[3, 1], [3, 2], [4, 2], [4, 3], [5, 3], [5, 4], [6, 4], [10, 5], [10, 6], [20, 10]]); A = krA(q[0]); B = krA(q[1]); return fnIn('Berechne den Flächeninhalt vom Kreisring.', fnRing(q[0], q[1], e), [fnE('großer Kreis:', A, e + '²'), fnE('kleiner Kreis:', B, e + '²'), fnE('Ring:', A - B, e + '²')], A - B, 'Rechne großer Kreis minus kleiner Kreis: ' + fnZ(A) + ' − ' + fnZ(B) + ' = ' + fnZ(A - B) + '.'); }
      q = one([['eine halbe Pizza', 'Halbkreis'], ['ein Viertel von einer Torte', 'Viertelkreis'], ['eine Unterlegscheibe', 'Kreisring'], ['ein runder Weg um einen Teich', 'Kreisring']]); return tgM('Welche Form ist das?', story(capz(q[0])), q[1], ['Halbkreis', 'Viertelkreis', 'Kreisring'].filter(function (x) { return x !== q[1]; }), 'Ein Ring hat in der Mitte ein rundes Loch.');
    }).map(fnNb);
  };

  GEN.fnzus = function () {
    return shuffle(['l', 'l', 'l', 'k', 'k', 'f', 'f', 'p', 'w', 'w']).map(function (t) {
      var a, b, c, d, A, B, r;
      if (t === 'l') { a = R(2, 5); b = R(5, 9); c = R(3, 7); d = R(2, b - 2); A = a * b; B = c * d; return fnIn('Berechne die ganze Fläche.', fnL(a, b, c, d), [fnE('I:', 100 * A, 'm²'), fnE('II:', 100 * B, 'm²'), fnE('zusammen:', 100 * (A + B), 'm²')], 100 * (A + B), 'I: ' + a + ' · ' + b + ' = ' + A + '. II: ' + c + ' · ' + d + ' = ' + B + '. Zusammen: ' + (A + B) + '.'); }
      if (t === 'k') { r = one([1, 2, 3]); b = R(2, 6); A = 200 * r * b; B = 157 * r * r; var k = Math.min(200 / (2 * r), 190 / (b + r)), w = 2 * r * k, y = 8 + r * k, u = y + b * k; return fnIn('Teil I ist ein Rechteck. Teil II ist ein Halbkreis. Berechne die ganze Fläche.', fnSv(Math.round(w + 150), Math.round(u + 38), fnP('M75 ' + u + 'V' + y + 'A' + w / 2 + ' ' + w / 2 + ' 0 0 1 ' + (75 + w) + ' ' + y + 'V' + u + 'Z') + ln(75, y, 75 + w, y, '#d9480f', 4, '9 7') + tx(75 + w / 2, u + 30, 2 * r + ' m', 24, INK, 700) + tx(83 + w, (u + y) / 2 + 8, b + ' m', 24, INK, 700, 'start') + tx(75 + w / 2, (u + y) / 2 + 10, 'I', 26, INK, 800) + tx(75 + w / 2, y - r * k * .32, 'II', 26, INK, 800), 300), [fnE('I:', A, 'm²'), fnE('II:', B, 'm²'), fnE('zusammen:', A + B, 'm²')], A + B, 'I: ' + 2 * r + ' · ' + b + ' = ' + fnZ(A) + '. II: Der Radius ist ' + r + '. 3,14 · ' + r + ' · ' + r + ' : 2 = ' + fnZ(B) + '. Zusammen: ' + fnZ(A + B) + '.'); }
      if (t === 'f') { a = R(4, 9); b = one([3, 4]); c = one([1, 2]); d = one([1, 2]); A = a * b; B = c * d; return fnIn('Eine Wand ist ' + a + ' m lang und ' + b + ' m hoch. ' + (d === 2 ? 'Die Tür' : 'Das Fenster') + ' ist ' + c + ' m breit und ' + d + ' m hoch. Wie viel wird gestrichen?', '', [fnE('Wand:', 100 * A, 'm²'), fnE(d === 2 ? 'Tür:' : 'Fenster:', 100 * B, 'm²'), fnE('streichen:', 100 * (A - B), 'm²')], 100 * (A - B), 'Rechne Wand minus ' + (d === 2 ? 'Tür' : 'Fenster') + ': ' + A + ' − ' + B + ' = ' + (A - B) + '.'); }
      if (t === 'p') { r = one([1, 2, 3]); a = R(2 * r + 2, 12); b = R(2 * r + 1, a); A = 100 * a * b; B = krA(r); return fnIn('Eine Metallplatte ist ' + a + ' cm lang und ' + b + ' cm breit. In der Mitte ist ein rundes Loch mit dem Radius ' + r + ' cm.', '', [fnE('Platte:', A, 'cm²'), fnE('Loch:', B, 'cm²'), fnE('Rest:', A - B, 'cm²')], A - B, 'Platte: ' + a + ' · ' + b + '. Loch: 3,14 · ' + r + ' · ' + r + '. Rest: ' + fnZ(A) + ' − ' + fnZ(B) + ' = ' + fnZ(A - B) + '.'); }
      a = one([['Eine Wand hat zwei Fenster. Wie viel Farbe brauchst du?', 0], ['Ein Hof hat die Form von einem L.', 1], ['Ein Haus hat vorne ein Rechteck und oben ein Dreieck.', 1], ['Eine Terrasse hat ein rundes Loch für einen Baum.', 0], ['Eine Platte aus Metall hat vier Löcher.', 0]]); return tgM('Musst du die Teile addieren oder subtrahieren?', story(a[0]), a[1] ? 'addieren' : 'subtrahieren', [a[1] ? 'subtrahieren' : 'addieren'], a[1] ? 'Die Teile gehören zusammen. Addiere sie.' : 'Löcher und Fenster gehören nicht zur Fläche. Subtrahiere sie.');
    }).map(fnNb);
  };

  GEN.fnmaterial = function () {
    return shuffle(['p', 'p', 'p', 'k', 'k', 'v', 'v', 's', 's', 'w']).map(function (t) {
      var N = one(FNN), a, b, c, A, n, M;
      if (t === 'p') { M = one([['Ein Eimer Farbe', 'Eimer', [10, 12, 8]], ['Ein Karton Fliesen', 'Kartons', [2, 3, 4]], ['Eine Palette Rollrasen', 'Paletten', [20, 25, 40]]]); c = one(M[2]); do { n = R(2, 6); A = c * n - R(1, Math.min(5, c - 1)); } while (A < 3); return tgIn(N + ' braucht Material für ' + A + ' m². ' + M[0] + ' reicht für ' + c + ' m².', ['Wie viele ' + M[1] + '?', nin(n, 'sm') + NB + M[1]], n, A + ' : ' + c + ' ist mehr als ' + (n - 1) + '. Runde auf: ' + n + ' ' + M[1] + '.'); }
      if (t === 'k') { a = R(3, 9); b = R(2, 6); c = one([5, 8, 12, 15, 20, 25, 30]); A = a * b; M = one(['Laminat', 'Teppich', 'Pflaster', 'Rollrasen']); return tgIn(N + ' legt ' + M + '. Die Fläche ist ' + a + ' m lang und ' + b + ' m breit. Ein Quadratmeter kostet ' + c + NB + '€.', ['Fläche: ' + nin(A, 'sm') + NB + 'm²', 'Kosten: ' + nin(A * c, 'sm') + NB + '€'], A * c, a + ' · ' + b + ' = ' + A + '. Dann ' + A + ' · ' + c + ' = ' + A * c + '.'); }
      if (t === 'v') { a = one([20, 30, 40, 50, 60, 80, 25, 35, 45, 90, 120]); return fnIn('Die Fläche ist ' + a + ' m². Dazu kommen 10 % Verschnitt.', '', [fnE('Verschnitt:', 10 * a, 'm²'), fnE('bestellen:', 110 * a, 'm²')], 110 * a, '10 % sind ' + a + ' : 10 = ' + fnZ(10 * a) + '. Dann ' + a + ' + ' + fnZ(10 * a) + ' = ' + fnZ(110 * a) + '.'); }
      if (t === 's') { n = 100 * R(2, 9); return tgIn('Ein Angebot kostet ' + n + NB + '€ ohne Steuer. Dazu kommen 19' + NB + '% Mehrwertsteuer.', ['Steuer: ' + nin(n / 100 * 19, 'sm') + NB + '€', 'mit Steuer: ' + nin(n / 100 * 119, 'sm') + NB + '€'], n / 100 * 119, n + ' : 100 · 19 = ' + n / 100 * 19 + '. Dann ' + n + ' + ' + n / 100 * 19 + ' = ' + n / 100 * 119 + '.'); }
      a = one([['Fußleisten für ein Zimmer', 'U'], ['Teppichboden für ein Zimmer', 'F'], ['ein Zaun um den Garten', 'U'], ['Rollrasen für den Garten', 'F'], ['Fliesen für eine Wand', 'F']]); return tgM('Brauchst du den Umfang oder den Flächeninhalt?', story(capz(a[0])), a[1] === 'U' ? 'Umfang' : 'Flächeninhalt', [a[1] === 'U' ? 'Flächeninhalt' : 'Umfang'], a[1] === 'U' ? 'Es geht um den Rand.' : 'Es geht um die Fläche innen.');
    }).map(fnNb);
  };
  TIP.fndreieck = S('Rechteck: a · b. Quadrat: a · a. Dreieck: g · h : 2.');
  TIP.fntrapez = S('Parallelogramm: g · h. Trapez: (a + c) · h : 2.');
  TIP.fnkreis = S('Umfang: 3,14 · d. Flächeninhalt: 3,14 · r · r. Der Taschenrechner ist erlaubt.');
  TIP.fnteile = S('Berechne zuerst den ganzen Kreis. Beim Ring rechnest du großer Kreis minus kleiner Kreis.');
  TIP.fnzus = S('Berechne jeden Teil einzeln. Addiere die Teile. Löcher subtrahierst du.');
  TIP.fnmaterial = S('Berechne zuerst die Fläche. Runde bei Packungen immer auf.');

  // ============================================================ Gleichungen und Formeln (Jahrgang 9, lernzieldifferent, 29.12.2026)
  // Terme, Gleichungen, Klammern, Texte, Formeln, Formeln im Beruf. Eigene Namen gf…; benutzt tgL, tgK, tgIn, tgM (Jahrgang 8) und fnIn, fnE, fnNb (Flächen)
  var GFN = ['Emre', 'Lina', 'Noah', 'Aylin', 'Ben', 'Lea', 'Amira'];
  function gfW(n) { return n + ' ' + (n === 1 ? 'Stunde' : 'Stunden'); }

  GEN.gfterme = function () {
    return shuffle(['z', 'z', 'z', 'v', 'v', 'k', 'k', 'm', 'r', 'r']).map(function (t) {
      var a = R(2, 9), b = R(1, 9), c = R(1, 8), d = R(1, 9);
      if (t === 'z') { if (Math.random() < .5) return tgIn('Fasse zusammen.', [tgL(a, b) + ' + ' + tgL(c, d), '= ' + nin(a + c, 'sm') + ' x + ' + nin(b + d, 'sm')], b + d, 'Mit x: ' + a + ' + ' + c + ' = ' + (a + c) + '. Zahlen: ' + b + ' + ' + d + ' = ' + (b + d) + '.'); a = c + R(2, 6); return tgIn('Fasse zusammen.', [tgL(a, b) + ' − ' + tgL(c, 0), '= ' + nin(a - c, 'sm') + ' x + ' + nin(b, 'sm')], b, 'Mit x: ' + a + ' − ' + c + ' = ' + (a - c) + '. Die Zahl ' + b + ' bleibt.'); }
      if (t === 'v') return tgIn('Fasse zusammen: a mit a und b mit b.', [a + 'a + ' + (b + 1) + 'b + ' + (c + 1) + 'a + ' + (d + 1) + 'b', '= ' + nin(a + c + 1, 'sm') + ' a + ' + nin(b + d + 2, 'sm') + ' b'], b + d + 2, 'a: ' + a + ' + ' + (c + 1) + ' = ' + (a + c + 1) + '. b: ' + (b + 1) + ' + ' + (d + 1) + ' = ' + (b + d + 2) + '.');
      if (t === 'k') { b = Math.random() < .4 ? -(b + 1) : b + 1; return tgIn('Löse die Klammer auf.', [tgK(a, b) + ' =', nin(a, 'sm') + ' x ' + (b > 0 ? '+ ' : '− ') + nin(a * Math.abs(b), 'sm')], a * Math.abs(b), a + ' · x = ' + a + 'x und ' + a + ' · ' + Math.abs(b) + ' = ' + a * Math.abs(b) + '.' + (b < 0 ? ' Das Minus bleibt.' : '')); }
      if (t === 'm') return tgIn('Löse die Klammer auf. Fasse dann zusammen.', [tgK(a, b) + ' + ' + tgL(c, 0), '= ' + nin(a, 'sm') + ' x + ' + nin(a * b, 'sm') + ' + ' + tgL(c, 0), '= ' + nin(a + c, 'sm') + ' x + ' + nin(a * b, 'sm')], a * b, 'Erst die Klammer: ' + tgL(a, a * b) + '. Dann ' + a + ' + ' + c + ' = ' + (a + c) + '.');
      b++; var q = one([[a + 'x + ' + b + ' = ' + (a + b) + 'x', 0, 'x und Zahlen darfst du nicht zusammenfassen.'], [tgK(a, b) + ' = ' + a + 'x + ' + b, 0, 'Richtig ist ' + a + 'x + ' + a * b + '.'], [tgK(a, b) + ' = ' + a + 'x + ' + a * b, 1, 'Beide Teile sind mit ' + a + ' multipliziert.'], [a + 'x + ' + b + 'x = ' + (a + b) + 'x', 1, a + ' + ' + b + ' = ' + (a + b) + '.'], ['x + x = 2x', 1, 'Zweimal x sind 2x.']]);
      return tgM('Stimmt das?', big(q[0], 'sm'), q[1] ? 'richtig' : 'falsch', [q[1] ? 'falsch' : 'richtig'], q[2], 2);
    });
  };

  GEN.gfgleichung = function () {
    return shuffle(['z', 'z', 'z', 'z', 'b', 'b', 'b', 'd', 'p', 'w']).map(function (t) {
      var a = R(2, 9), x = R(2, 12), b = R(1, 15), d, c, k;
      if (t === 'z') { if (Math.random() < .4 && a * x > b) b = -b; d = a * x + b; return tgIn('Löse die Gleichung.', [tgL(a, b) + ' = ' + d, a + 'x = ' + nin(d - b, 'sm'), 'x = ' + nin(x, 'sm')], x, (b > 0 ? 'Rechne − ' + b : 'Rechne + ' + -b) + ': ' + a + 'x = ' + (d - b) + '. Teile durch ' + a + ': x = ' + x + '.'); }
      if (t === 'b') { c = R(1, 5); k = R(2, 5); b = R(1, 9); d = k * x + b; return tgIn('Löse die Gleichung. Bringe zuerst das x von rechts weg.', [tgL(c + k, b) + ' = ' + tgL(c, d), k + 'x + ' + b + ' = ' + nin(d, 'sm'), k + 'x = ' + nin(d - b, 'sm'), 'x = ' + nin(x, 'sm')], x, 'Rechne − ' + tgL(c, 0) + ', dann − ' + b + ', dann : ' + k + '. x = ' + x + '.'); }
      if (t === 'd') { a = one([2, 4, 5, 8]); k = 50 * (2 * R(2, 9) + 1); return fnIn('Löse mit dem Taschenrechner.', '', [a + 'x = ' + fnZ(a * k), 'x = ' + btK(k)], k, 'Teile durch ' + a + ': ' + fnZ(a * k) + ' : ' + a + ' = ' + fnZ(k) + '.'); }
      if (t === 'p') { d = a * x + b; k = Math.random() < .5 ? x : x + one([1, 2]); return tgM('Stimmt die Lösung x = ' + k + '?', big(tgL(a, b) + ' = ' + d, 'sm'), k === x ? 'ja' : 'nein', [k === x ? 'nein' : 'ja'], 'Probe: ' + a + ' · ' + k + ' + ' + b + ' = ' + (a * k + b) + '. ' + (k === x ? 'Das stimmt.' : 'Es muss aber ' + d + ' sein.'), 2); }
      c = R(1, 4); return tgM('Was rechnest du zuerst auf beiden Seiten?', big(tgL(c + 3, b) + ' = ' + tgL(c, b + 3 * x), 'sm'), '− ' + tgL(c, 0), ['+ ' + tgL(c, 0), ': ' + (c + 3)], 'Bringe zuerst das x von rechts weg: − ' + tgL(c, 0) + '.', 3);
    });
  };

  GEN.gfklammer = function () {
    return shuffle(['l', 'l', 'l', 'm', 'm', 'x', 'x', 'a', 'a', 'u']).map(function (t) {
      var n = R(2, 7), b = R(2, 9), x = R(2, 10), d = n * (x + b), c, e;
      if (t === 'l') return tgIn('Löse zuerst die Klammer auf. Löse dann die Gleichung.', [tgK(n, b) + ' = ' + d, n + 'x + ' + nin(n * b, 'sm') + ' = ' + d, n + 'x = ' + nin(n * x, 'sm'), 'x = ' + nin(x, 'sm')], x, n + 'x + ' + n * b + ' = ' + d + '; ' + n + 'x = ' + n * x + '; x = ' + x + '.');
      if (t === 'm') { b = R(1, 6); x = b + R(1, 7); d = n * (x - b); return tgIn('Löse zuerst die Klammer auf. Löse dann die Gleichung.', [tgK(n, -b) + ' = ' + d, n + 'x − ' + nin(n * b, 'sm') + ' = ' + d, n + 'x = ' + nin(n * x, 'sm'), 'x = ' + nin(x, 'sm')], x, n + 'x − ' + n * b + ' = ' + d + '; ' + n + 'x = ' + n * x + '; x = ' + x + '.'); }
      if (t === 'x') { n = R(3, 6); b = R(1, 5); c = R(1, n - 2); e = n - c; d = e * x + n * b; return tgIn('Löse zuerst die Klammer auf. Bringe dann das x von rechts weg.', [tgK(n, b) + ' = ' + tgL(c, d), n + 'x + ' + nin(n * b, 'sm') + ' = ' + tgL(c, d), e + 'x + ' + n * b + ' = ' + d, e + 'x = ' + nin(d - n * b, 'sm'), 'x = ' + nin(x, 'sm')], x, tgL(n, n * b) + ' = ' + tgL(c, d) + '. Dann − ' + tgL(c, 0) + ', − ' + n * b + ' und : ' + e + '. x = ' + x + '.'); }
      if (t === 'a') return tgM('Welche Zeile kommt als Nächstes?', big(tgK(n, b) + ' = ' + d, 'sm'), n + 'x + ' + n * b + ' = ' + d, [n + 'x + ' + b + ' = ' + d, 'x + ' + n * b + ' = ' + d], 'Multipliziere beide Teile in der Klammer mit ' + n + '.');
      return tgIn('Ein Rechteck hat den Umfang ' + 2 * (x + b) + ' cm. Eine Seite ist ' + b + ' cm lang. Wie lang ist die Seite x?', ['2 · (x + ' + b + ') = ' + 2 * (x + b), 'x = ' + nin(x, 'sm') + NB + 'cm'], x, '2x + ' + 2 * b + ' = ' + 2 * (x + b) + '; 2x = ' + 2 * x + '; x = ' + x + '.');
    }).map(fnNb);
  };

  GEN.gftext = function () {
    return shuffle(['r', 'r', 'g', 'g', 'g', 's', 's', 's', 's', 'd']).map(function (t) {
      var a = R(2, 6), x = R(3, 12), b = R(1, 9), d, mi, q, N = one(GFN), M;
      if (t === 'r') { mi = Math.random() < .4 && a * x > b; if (mi) b = -b; d = a * x + b; return tgIn('Ich multipliziere meine Zahl mit ' + a + (mi ? ' und subtrahiere ' : ' und addiere ') + Math.abs(b) + '. Das Ergebnis ist ' + d + '.', [nin(a, 'sm') + ' x ' + (mi ? '− ' : '+ ') + nin(Math.abs(b), 'sm') + ' = ' + d, 'x = ' + nin(x, 'sm')], x, tgWeg(a, b, d)); }
      if (t === 'g') { if (a === b) b++; q = one([[capz(zz(a)) + ' Karten zu je x € und ' + (b === 1 ? 'ein Euro' : b + ' €') + ' Gebühr kosten ' + (a * x + b) + ' €.', a + 'x + ' + b + ' = ' + (a * x + b), [b + 'x + ' + a + ' = ' + (a * x + b), a + 'x − ' + b + ' = ' + (a * x + b)], 'Die Karten kosten ' + a + 'x. Die Gebühr kommt dazu.'], [N + ' hat x € und gibt ' + (b + 10) + ' € aus. Jetzt sind es noch ' + x + ' €.', 'x − ' + (b + 10) + ' = ' + x, ['x + ' + (b + 10) + ' = ' + x, (b + 10) + 'x = ' + x], 'Ausgeben bedeutet minus.'], [N + ' arbeitet ' + zz(a) + ' Stunden für je x € und bekommt ' + a * (x + 9) + ' €.', a + 'x = ' + a * (x + 9), ['x + ' + a + ' = ' + a * (x + 9), a * (x + 9) + 'x = ' + a], a + ' Stunden mal x € sind ' + a + 'x.']]); return tgM('Welche Gleichung passt?', story(q[0]), q[1], q[2], q[3]); }
      if (t === 's') { M = one([['Ein Transporter kostet einmal ', [20, 25, 30], ' € und ', [12, 15, 18], ' € für jede Stunde. Sie bezahlen ', [2, 7], 'Stunden'], ['Ein Handwerker berechnet ', [25, 30, 40], ' € Anfahrt und ', [45, 50, 60], ' € für jede Stunde. Die Rechnung beträgt ', [2, 8], 'Stunden'], ['Das Fitnessstudio kostet einmal ', [20, 30, 40], ' € und ', [18, 22, 25], ' € im Monat. ' + N + ' hat bezahlt: ', [3, 9], 'Monate']]); b = one(M[1]); a = one(M[3]); x = R(M[5][0], M[5][1]); d = a * x + b; return tgIn(M[0] + b + M[2] + a + M[4] + d + ' €.', [a + 'x + ' + b + ' = ' + d, 'x = ' + nin(x, 'sm') + NB + M[6]], x, d + ' − ' + b + ' = ' + a * x + '. Dann ' + a * x + ' : ' + a + ' = ' + x + '.'); }
      b = R(3, 12); x = b + R(1, 9); return tgIn('Ein Dreieck hat zwei gleich lange Seiten x. Die dritte Seite ist ' + b + ' cm lang. Der Umfang ist ' + (2 * x + b) + ' cm.', ['2x + ' + b + ' = ' + (2 * x + b), 'x = ' + nin(x, 'sm') + NB + 'cm'], x, (2 * x + b) + ' − ' + b + ' = ' + 2 * x + '. Dann ' + 2 * x + ' : 2 = ' + x + '.');
    }).map(fnNb);
  };

  GEN.gfformel = function () {
    var U = [['A = a · b', 'a', 'a = A : b', ['a = A · b', 'a = b : A']], ['s = v · t', 't', 't = s : v', ['t = s · v', 't = v : s']], ['s = v · t', 'v', 'v = s : t', ['v = s · t', 'v = t : s']], ['u = 4 · a', 'a', 'a = u : 4', ['a = u · 4', 'a = 4 : u']], ['L = p · t', 'p', 'p = L : t', ['p = L · t', 'p = t : L']], ['y = x + 7', 'x', 'x = y − 7', ['x = y + 7', 'x = 7 − y']]];
    return shuffle(['s', 's', 's', 'v', 't', 'r', 'r', 'e', 'u', 'u']).map(function (t) {
      var rad = Math.random() < .5, v = rad ? R(12, 20) : 10 * R(5, 12), h = R(2, 6), q, a, b;
      if (t === 's') return tgIn((rad ? one(GFN) + ' fährt Rad. ' : 'Ein Auto fährt. ') + 'Die Geschwindigkeit ist ' + v + ' km/h. Die Fahrt dauert ' + h + ' Stunden.', ['s = v · t', 's = ' + nin(v, 'sm') + ' · ' + nin(h, 'sm'), 's = ' + nin(v * h, 'sm') + NB + 'km'], v * h, 's = ' + v + ' · ' + h + ' = ' + v * h + '.');
      if (t === 'v') return tgIn('Ein Zug fährt ' + v * h + ' km in ' + h + ' Stunden. Wie schnell ist er im Durchschnitt?', ['v = s : t', 'v = ' + nin(v * h, 'sm') + ' : ' + nin(h, 'sm'), 'v = ' + nin(v, 'sm') + NB + 'km/h'], v, 'v = ' + v * h + ' : ' + h + ' = ' + v + '.');
      if (t === 't') return tgIn('Die Strecke ist ' + v * h + ' km lang. Die Geschwindigkeit ist ' + v + ' km/h. Wie lange dauert die Fahrt?', ['t = s : v', 't = ' + nin(v * h, 'sm') + ' : ' + nin(v, 'sm'), 't = ' + nin(h, 'sm') + NB + 'h'], h, 't = ' + v * h + ' : ' + v + ' = ' + h + '.');
      if (t === 'r') { a = R(3, 15); b = R(3, 12); return tgIn('Ein Rechteck ist ' + a * b + ' m² groß. Die Seite a ist ' + a + ' m lang. Berechne die Seite b.', ['b = A : a', 'b = ' + nin(b, 'sm') + NB + 'm'], b, 'b = ' + a * b + ' : ' + a + ' = ' + b + '.'); }
      if (t === 'e') { a = R(3, 12); b = R(2, 9); q = one([['u = 2 · a + 2 · b', 2 * a + 2 * b, '2 · ' + a + ' + 2 · ' + b], ['A = a · b', a * b, a + ' · ' + b]]); return tgIn('Setze a = ' + a + ' und b = ' + b + ' ein.', [q[0], '= ' + nin(q[1], 'sm')], q[1], q[2] + ' = ' + q[1] + '.'); }
      q = one(U); return tgM('Stelle die Formel um. Gesucht ist ' + q[1] + '.', big(q[0], 'sm'), q[2], q[3], q[0].indexOf('+') > 0 ? 'Die Umkehrung von plus ist minus.' : 'Die Umkehrung von mal ist geteilt.');
    }).map(fnNb);
  };

  GEN.gfberuf = function () {
    var W = [['Wie viel Geld bekommt Emre für seine Arbeit?', 'L = p · t'], ['Wie weit fährt der Zug?', 's = v · t'], ['Wie viel Strom braucht die Säge?', 'E = P · t'], ['Wie schwer ist die Stahlplatte?', 'm = D · V']], F = W.map(function (x) { return x[1]; });
    var G = [['Ein Backofen', 3], ['Ein Heizlüfter', 2], ['Eine Säge', 2], ['Ein Föhn', 1], ['Eine Ladestation', 11]], D = [['Beton', 240], ['Holz', 70], ['Stahl', 780], ['Glas', 250], ['Eis', 90]];
    return shuffle(['k', 'k', 'z', 'l', 'l', 'e', 'e', 'b', 'm', 'w']).map(function (t) {
      var N = one(GFN), h = R(2, 8), q, l, km;
      if (t === 'k') return tgIn('Die Anfahrt kostet 30 €. Jede Stunde kostet 50 €. Die Arbeit dauert ' + h + ' Stunden.', ['K = 50 · t + 30', 'K = 50 · ' + nin(h, 'sm') + ' + 30', 'K = ' + nin(50 * h + 30, 'sm') + NB + '€'], 50 * h + 30, '50 · ' + h + ' = ' + 50 * h + '. Dann ' + 50 * h + ' + 30 = ' + (50 * h + 30) + '.');
      if (t === 'z') return tgIn('Die Rechnung beträgt ' + (50 * h + 30) + ' €. Wie viele Stunden dauerte die Arbeit?', ['50 · t + 30 = ' + (50 * h + 30), '50 · t = ' + nin(50 * h, 'sm'), 't = ' + nin(h, 'sm') + NB + 'h'], h, (50 * h + 30) + ' − 30 = ' + 50 * h + '. Dann ' + 50 * h + ' : 50 = ' + h + '.');
      if (t === 'l') { l = R(14, 20); h = R(4, 38); return Math.random() < .5 ? tgIn(N + ' bekommt ' + l + ' € in der Stunde und arbeitet ' + h + ' Stunden.', ['L = p · t', 'L = ' + nin(l * h, 'sm') + NB + '€'], l * h, 'L = ' + l + ' · ' + h + ' = ' + l * h + '.') : tgIn(N + ' bekommt ' + l * h + ' € für ' + h + ' Stunden Arbeit. Wie viel ist das in der Stunde?', ['p = L : t', 'p = ' + nin(l, 'sm') + NB + '€'], l, 'p = ' + l * h + ' : ' + h + ' = ' + l + '.'); }
      if (t === 'e') { q = one(G); h = R(2, 6); return fnIn(q[0] + ' hat ' + q[1] + ' kW und läuft ' + h + ' Stunden. Eine kWh Strom kostet 0,40 €.', '', [fnE('E = P · t =', 100 * q[1] * h, 'kWh'), fnE('Kosten:', 40 * q[1] * h, '€')], 40 * q[1] * h, 'E = ' + q[1] + ' · ' + h + ' = ' + q[1] * h + '. Kosten: ' + q[1] * h + ' · 0,40 = ' + btS(40 * q[1] * h, 1) + ' €.'); }
      if (t === 'b') { l = R(5, 9); km = 100 * R(3, 8); return tgIn('Ein Auto braucht ' + l * km / 100 + ' Liter für ' + km + ' km. Wie viele Liter sind das auf 100 km?', [l * km / 100 + ' : ' + km + ' · 100', '= ' + nin(l, 'sm') + NB + 'Liter'], l, l * km / 100 + ' : ' + km + ' · 100 = ' + l + '.'); }
      if (t === 'm') { q = one(D); h = 10 * R(1, 8); return fnIn('1 dm³ ' + q[0] + ' wiegt ' + fnZ(q[1]) + ' kg. Wie schwer sind ' + h + ' dm³?', '', ['m = D · V', fnE('m =', q[1] * h, 'kg')], q[1] * h, 'm = ' + fnZ(q[1]) + ' · ' + h + ' = ' + fnZ(q[1] * h) + '.'); }
      q = one(W); return tgM('Welche Formel passt?', story(q[0]), q[1], shuffle(F.filter(function (x) { return x !== q[1]; })).slice(0, 2), 'L: Lohn, s: Strecke, E: Strom, m: Masse.');
    }).map(fnNb);
  };
  TIP.gfterme = S('Fasse nur Gleiches zusammen. Bei Klammern multiplizierst du jeden Teil.');
  TIP.gfgleichung = S('Rechne auf beiden Seiten das Gleiche. Erst plus oder minus, dann teilen.');
  TIP.gfklammer = S('Löse zuerst die Klammer auf. Rechne dann Schritt für Schritt weiter.');
  TIP.gftext = S('Überlege zuerst: Was bedeutet x? Der einmalige Preis steht ohne x.');
  TIP.gfformel = S('s = v · t; v = s : t; t = s : v. Der Taschenrechner ist erlaubt.');
  TIP.gfberuf = S('Suche zuerst die passende Formel. Setze dann die Zahlen ein. Der Taschenrechner ist erlaubt.');

  // ============================================================ Prüfungsvorbereitung (Jahrgang 9, lernzieldifferent, 29.12.2026)
  // Wiederholung aller Themen: mischt Aufgaben aus vorhandenen Übungen (pvMix) und ergänzt eigene (Formel finden, Lösungsweg, Gegenereignis). Eigene Namen pv…
  var PVN = ['Leyla', 'Jonas', 'Emre', 'Lina', 'Noah', 'Aylin'];
  function pvMix(l, eig) {   // l = [[Übung, Anzahl], …]; jede Aufgabe behält den Tipp ihrer Übung
    var o = [];
    l.forEach(function (x) { shuffle(GEN[x[0]]()).slice(0, x[1]).forEach(function (it) { it.tipk = it.tipk || x[0]; o.push(it); }); });
    return shuffle(o.concat(eig || []));
  }
  function pvF(b) { var F = [['Wie viel Wasser passt in das runde Fass?', 'V = 3,14 · r · r · h', 'Das Fass ist ein Zylinder. Gesucht ist das Volumen.'], ['Wie lang ist der Zaun um das runde Beet?', 'u = 3,14 · d', 'Außen herum: Gesucht ist der Umfang vom Kreis.'], ['Wie groß ist die runde Tischplatte?', 'A = 3,14 · r · r', 'Gesucht ist die Fläche vom Kreis.'], ['Wie groß ist die dreieckige Wand?', 'A = g · h : 2', 'Gesucht ist die Fläche vom Dreieck.'], ['Wie viel Sand passt in die Kiste?', 'V = a · b · c', 'Die Kiste ist ein Quader. Gesucht ist das Volumen.'], ['Wie schwer ist der Block aus Beton?', 'm = D · V', 'Masse ist Dichte mal Volumen.'], ['Wie hoch reicht die Leiter an der Wand?', 'b² = c² − a²', 'Leiter, Wand und Boden bilden ein rechtwinkliges Dreieck.'], ['Wie viel sind 20 Prozent von 80 €?', 'W = G : 100 · p', 'Gesucht ist der Prozentwert.']], A = F.map(function (x) { return x[1]; });
    return shuffle(F).slice(0, b).map(function (q) { return tgM('Welche Formel passt?', story(q[0]), q[1], shuffle(A.filter(function (v) { return v !== q[1]; })).slice(0, 2), q[2]); }); }

  GEN.pvgrundwissen = function () { return pvMix([['btkopf', 3], ['btdezimal', 2], ['btbruch', 2], ['gzvergl', 1], ['gdkopf', 2]]); };
  GEN.pvformel = function () { return pvMix([['gfformel', 2], ['fndreieck', 2], ['fnkreis', 2]], pvF(4)); };
  GEN.pvdreisatz = function () { return pvMix([['btdrei', 6], ['zuprop', 2], ['zudrei', 2]]); };
  GEN.pvprozente = function () { return pvMix([['gdwert', 3], ['gdsatz', 3], ['gdrabatt', 4]]); };
  GEN.pvdiagramm = function () { return pvMix([['ddlesen', 6], ['ddmittel', 4]]); };
  GEN.pvflaechen = function () { return pvMix([['fndreieck', 2], ['fntrapez', 3], ['fnkreis', 2], ['fnzus', 3]]); };
  GEN.pvwinkel = function () { return pvMix([['drgeraden', 5], ['drwinkel', 5]]); };
  GEN.pvkoerper = function () { return pvMix([['kpvol', 4], ['pyvzyl', 4], ['spyhypotenuse', 2]]); };
  GEN.pvkoordinaten = function () { return pvMix([['gzkoord', 8], ['koord', 2]]); };
  GEN.pvspiegeln = function () { return pvMix([['spiegeln', 6], ['symm', 4]]); };
  GEN.pvkonstruieren = function () { return pvMix([['drkonstruieren', 10]]); };
  GEN.pvzufall = function () {
    var e = shuffle([[1, 5], [3, 10], [7, 8], [1, 6], [2, 7], [9, 10], [3, 4]]).slice(0, 3).map(function (q) { var a = one(['rot', 'einen Gewinn', 'eine Sechs']); if (a === 'eine Sechs') q = [1, 6]; var it = zwIn('Die Wahrscheinlichkeit für ' + a + ' steht unten. Wie groß ist die Wahrscheinlichkeit für das Gegenereignis?', '', ['1 − ' + FR(q[0], q[1]) + ' = ' + FXK(q[1] - q[0], q[1])], 'g' + q[0] + '/' + q[1], S('Beide Wahrscheinlichkeiten sind zusammen 1. ') + '1 − ' + FR(q[0], q[1]) + ' = ' + FR(q[1] - q[0], q[1]) + '.'); it.tip = S('Beide Wahrscheinlichkeiten sind zusammen 1.'); return it; });
    return pvMix([['zwbruch', 7]], e);
  };
  GEN.pvbaum = function () {
    var e = shuffle([[2, 3], [3, 4], [2, 5], [3, 5], [1, 4], [1, 5]]).slice(0, 3).map(function (q) { var a = q[0], n = q[1], b = n - a, m = n * n, it = zwIn('Du ziehst zweimal eine Kugel und legst sie immer zurück. Wie groß ist die Wahrscheinlichkeit für zweimal die gleiche Farbe?', zwB(a, n, ['R', 'B']), [FR(a * a, m) + ' + ' + FR(b * b, m) + ' = ' + FXK(a * a + b * b, m)], 's' + a + '/' + n, S('Zweimal Rot oder zweimal Blau: Addiere beide Wege. ') + FR(a * a, m) + ' + ' + FR(b * b, m) + ' = ' + FR(a * a + b * b, m) + '.'); it.tip = S('Verschiedene Wege addierst du. Der Nenner bleibt gleich.'); return it; });
    return pvMix([['zwbaum', 7]], e);
  };
  GEN.pvweg = function () {
    var E = [['die Fläche einer Wand', 'm²', ['m', 'm³']], ['das Volumen einer Dose', 'cm³', ['cm', 'cm²']], ['die Länge von einem Zaun', 'm', ['m²', 'm³']], ['die Masse von einem Paket', 'kg', ['km', 'l']], ['die Geschwindigkeit von einem Auto', 'km/h', ['km', 'h']]];
    return shuffle(['r', 'r', 'r', 's', 's', 's', 'e', 'e', 'f', 'f']).map(function (t) {
      var a = R(3, 8), b = R(6, 15), N = one(PVN), q, p, x;
      if (t === 'r') { q = one([['Ein Ticket kostet ' + b + ' €. ' + N + ' kauft ' + zz(a) + ' Tickets und bezahlt mit 200 €. Wie viel Geld kommt zurück?', '200 − ' + a + ' · ' + b, ['200 + ' + a + ' · ' + b, '200 : ' + a + ' − ' + b], 'Berechne zuerst den Preis für alle Tickets. Ziehe ihn dann von 200 ab.'], [capz(zz(a)) + ' Freunde teilen sich ' + a * b + ' €. Wie viel bekommt jeder?', a * b + ' : ' + a, [a * b + ' · ' + a, a * b + ' − ' + a], 'Teilen bedeutet dividieren.'], ['Ein Zug fährt ' + zz(a) + ' Stunden mit 90 km/h. Wie weit fährt er?', '90 · ' + a, ['90 : ' + a, '90 + ' + a], 'Strecke ist Geschwindigkeit mal Zeit.'], ['Die Miete von 600 € steigt um ' + a + ' Prozent. Wie hoch ist die neue Miete?', '600 + 600 : 100 · ' + a, ['600 + ' + a, '600 : ' + a], 'Berechne zuerst die Erhöhung. Addiere sie dann.']]); return tgM('Welche Rechnung passt?', story(q[0]), q[1], q[2], q[3]); }
      if (t === 's') { p = one([10, 20, 25, 50]); x = 4 * R(5, 30); q = one([['Ein Mensch ist 1' + a + ' m groß.', 0, 'Menschen sind meistens unter zwei Meter groß.'], ['Ein Fahrrad fährt ' + (12 + a) + ' km in einer Stunde.', 1, 'Das ist eine normale Geschwindigkeit.'], ['Eine Hose für ' + x + ' € kostet mit ' + p + ' Prozent Rabatt mehr als ' + x + ' €.', 0, 'Mit Rabatt wird der Preis kleiner.'], ['Eine Wahrscheinlichkeit ist ' + (100 + 10 * a) + ' Prozent.', 0, 'Mehr als 100 Prozent geht nicht.'], ['Der Mittelwert von ' + b + ' und ' + (b + 4) + ' ist ' + (b + 2) + '.', 1, (2 * b + 4) + ' : 2 = ' + (b + 2) + '.'], ['Ein Winkel im Dreieck ist ' + (180 + 5 * a) + '° groß.', 0, 'Alle drei Winkel sind zusammen nur 180°.'], ['Ein Klassenraum ist ' + (50 + a) + ' m² groß.', 1, 'Das ist eine normale Größe.']]); return tgM('Kann das stimmen?', story(q[0]), q[1] ? 'ja' : 'nein', [q[1] ? 'nein' : 'ja'], q[2], 2); }
      if (t === 'e') { q = one(E); return tgM('Welche Einheit passt?', story(capz(q[0])), q[1], q[2], 'Längen: m; Flächen: m²; Volumen: m³.', 3); }
      x = R(2, 9); q = one([[a + ' + ' + b + ' · 2 = ' + (a + b) * 2, a + 2 * b, 'Punkt vor Strich: ' + b + ' · 2 = ' + 2 * b + '. Dann ' + a + ' + ' + 2 * b + ' = ' + (a + 2 * b) + '.'], [a + 'x = ' + a * x + ', also x = ' + (a * x - a), x, 'Teile durch ' + a + ': ' + a * x + ' : ' + a + ' = ' + x + '.'], ['2 h 30 min = 230 min', 150, '2 · 60 = 120. Dann 120 + 30 = 150.'], [(10 * a) + ' % von 200 € sind ' + 10 * a + ' €', 20 * a, '200 : 100 = 2. Dann 2 · ' + 10 * a + ' = ' + 20 * a + '.']]);
      return tgIn('In der Rechnung ist ein Fehler. Schreibe das richtige Ergebnis.', ['<s style="text-decoration-thickness:2px;text-decoration-color:#d9480f">' + q[0].replace(/ /g, NB) + '</s>', nin(q[1], 'sm')], q[1], q[2]);
    }).map(fnNb);
  };
  TIP.pvformel = S('Überlege zuerst: Welche Form oder welche Größe ist gesucht?');
  TIP.pvweg = S('Lies genau. Überlege: Wird das Ergebnis größer oder kleiner?');

  // ============================================================ Kreis (Jahrgang 8, lernzieldifferent, 28.12.2026)
  // Gerechnet wird mit 3,14 in Hundertsteln (ganze Zahlen). Kommazahlen: ein Feld vor und eins nach dem Komma, nie mit einer Null direkt nach dem Komma.
  function krZ(h) { var g = Math.floor(h / 100), c = h % 100; return fmt(g) + (c ? ',' + (c % 10 ? (c < 10 ? '0' : '') + c : c / 10) : ''); }
  function krOk(h) { return h % 100 === 0 || h % 100 >= 10; }
  function krN(h) { var g = Math.floor(h / 100), c = h % 100; return nin(g, 'sm') + (c ? '<b>,</b>' + nin(c % 10 ? c : c / 10, 'sm') : ''); }
  function krU(d) { return 314 * d; }
  function krA(r) { return 314 * r * r; }
  function krBild(m, t, w) {   // Kreis mit eingezeichnetem Radius (r) oder Durchmesser (d), w = Drehung in Grad, t = Beschriftung
    var c = 115, r = 100, a = (w || 0) * Math.PI / 180, x = c + r * Math.cos(a), y = c - r * Math.sin(a);
    return '<svg class="gsv" viewBox="0 0 230 ' + (t ? 262 : 230) + '" style="max-width:165px;margin:0 auto;letter-spacing:0"><circle cx="115" cy="115" r="100" fill="' + ACL + '" stroke="' + INK + '" stroke-width="4"/>' + ln(m === 'd' ? 2 * c - x : c, m === 'd' ? 2 * c - y : c, x, y, '#d9480f', 6) +
      ln(c - 8, c - 8, c + 8, c + 8, INK, 4) + ln(c - 8, c + 8, c + 8, c - 8, INK, 4) + (t ? tx(c, 252, t, 28, INK, 700) : '') + '</svg>';
  }
  function krIn(head, bild, zl, ans, why) { return { kind: 'inp', head: S(head), body: (bild ? zuG(bild) : '') + tgC(bild && zl.length > 2 ? zl.slice(1) : zl), ans: ans, why: S(why) }; }
  function krD() { var d, e; do { d = one([2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 15, 20, 25, 30, 40, 50, 100]); } while (!krOk(krU(d))); e = d > 25 ? 'cm' : one(['cm', 'm']); return [d, e]; }
  function krR() { var r; do { r = one([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 20]); } while (!krOk(krA(r)) || !krOk(krU(2 * r))); return [r, r > 9 ? 'cm' : one(['cm', 'm'])]; }

  GEN.krkreis = function () {
    return shuffle(['u', 'u', 'u', 'l', 'l', 'f', 'f', 'f', 's', 's']).map(function (t) {
      var r = R(2, 25), e = one(['cm', 'm']), rd = Math.random() < .5;
      var W = function (g, x) { return g ? 'd = 2 · r: 2 · ' + x + ' = ' + 2 * x + '.' : 'r = d : 2: ' + 2 * x + ' : 2 = ' + x + '.'; };
      if (t === 'u') return rd ? krIn('Der Radius ist gegeben. Berechne den Durchmesser.', '', ['r = ' + r + ' ' + e, 'd = ' + nin(2 * r, 'sm') + ' ' + e], 2 * r, W(1, r)) : krIn('Der Durchmesser ist gegeben. Berechne den Radius.', '', ['d = ' + 2 * r + ' ' + e, 'r = ' + nin(r, 'sm') + ' ' + e], r, W(0, r));
      if (t === 'l') return rd ? krIn('Wie groß ist der Durchmesser?', krBild('r', 'r = ' + r + ' cm'), ['d = ' + nin(2 * r, 'sm') + ' cm'], 2 * r, W(1, r)) : krIn('Wie groß ist der Radius?', krBild('d', 'd = ' + 2 * r + ' cm'), ['r = ' + nin(r, 'sm') + ' cm'], r, W(0, r));
      if (t === 'f') { var m = rd ? 'r' : 'd'; return { head: S('Was ist eingezeichnet?'), body: zuG(krBild(m, '', 15 * R(0, 23))), cols: 1, ans: rd ? 'Radius' : 'Durchmesser', choices: ['Radius', 'Durchmesser'].map(function (z) { return { v: z, h: S(z) }; }), why: S(rd ? 'Die Linie geht vom Mittelpunkt bis zum Rand. Das ist der Radius.' : 'Die Linie geht von Rand zu Rand durch den Mittelpunkt. Das ist der Durchmesser.') }; }
      var q = one([['Eine Uhr', 10, 20], ['Ein Teller', 9, 15], ['Eine Pizza', 12, 20], ['Ein Rad', 25, 36], ['Ein Eimer', 10, 16]]); r = R(q[1], q[2]);
      return rd ? zuAsk(q[0] + ' hat einen Radius von ' + r + ' cm. Wie groß ist der Durchmesser?', '', 2 * r, 'cm', W(1, r)) : zuAsk(q[0] + ' hat einen Durchmesser von ' + 2 * r + ' cm. Wie groß ist der Radius?', '', r, 'cm', W(0, r));
    });
  };

  function krWahl(h) {   // drei Ergebnisse, zwei davon um eine Zehnerstelle falsch
    var k = function (x) { return String(x / 100).replace('.', ','); }; return [k(h), k(h * 10), k(h / 10)];
  }
  GEN.krpi = function () {
    return shuffle(['m', 'm', 'm', 'r', 'r', 'r', 'q', 'q', 'w', 'w']).map(function (t) {
      var d = one([4, 5, 6, 7, 8, 9, 10, 11, 12, 15, 20, 30, 40, 50, 100]), e = d > 30 ? 'cm' : one(['cm', 'm']);
      if (t === 'm') return krIn('Überschlage den Umfang. Rechne mal 3.', '', ['d = ' + d + ' ' + e, 'u ≈ ' + nin(3 * d, 'sm') + ' ' + e], 3 * d, '3 · ' + d + ' = ' + 3 * d + '.');
      if (t === 'r') { var q = one([['Pi ist etwa 3,14.', 'r', 'Pi ist ungefähr 3,14.'], ['Pi ist bei großen Kreisen größer als bei kleinen Kreisen.', 'f', 'Pi ist bei allen Kreisen gleich.'], ['Der Umfang ist etwas mehr als dreimal so lang wie der Durchmesser.', 'r', 'Umfang geteilt durch Durchmesser ist etwa 3,14.'], ['Pi hat genau zwei Stellen nach dem Komma.', 'f', 'Pi hat unendlich viele Stellen nach dem Komma. Wir rechnen mit 3,14.'], ['Das Zeichen für Pi ist π.', 'r', 'π ist ein griechischer Buchstabe.'], ['Der Umfang ist genau doppelt so lang wie der Durchmesser.', 'f', 'Der Umfang ist etwa 3,14-mal so lang wie der Durchmesser.']]); return rfItem(q[0], q[1], q[2]); }
      if (t === 'q') return tgM('Was kommt ungefähr heraus?', story('Ein Kreis hat den Umfang ' + krZ(krU(d)) + ' ' + e + ' und den Durchmesser ' + d + ' ' + e + '. Rechne Umfang geteilt durch Durchmesser.'), '3,14', ['2', '31,4'], 'Umfang geteilt durch Durchmesser ist bei jedem Kreis etwa 3,14.', 3);
      var w = krWahl(krU(d)); return tgM('Welcher Umfang passt? Überschlage zuerst.', big('d = ' + d + ' cm', 'sm'), w[0] + ' cm', [w[1] + ' cm', w[2] + ' cm'], '3 · ' + d + ' = ' + 3 * d + '. Der Umfang ist etwas größer: ' + w[0] + ' cm.', 3);
    });
  };

  GEN.krumfang = function () {
    return shuffle(['d', 'd', 'd', 'd', 'r', 'r', 'r', 'w', 'w', 's']).map(function (t) {
      var a = krD(), d = a[0], e = a[1], u = krU(d);
      if (t === 'd') return krIn('Berechne den Umfang.', Math.random() < .5 ? krBild('d', 'd = ' + d + ' ' + e) : '', ['d = ' + d + ' ' + e, 'u = 3,14 · ' + nin(d, 'sm'), 'u = ' + krN(u) + ' ' + e], krZ(u), 'u = 3,14 · ' + d + ' = ' + krZ(u) + ' ' + e + '.');
      a = krR(); var r = a[0]; u = krU(2 * r); if (t !== 's') e = a[1];
      if (t === 'r') return krIn('Berechne zuerst den Durchmesser, dann den Umfang.', Math.random() < .5 ? krBild('r', 'r = ' + r + ' ' + e) : '', ['r = ' + r + ' ' + e, 'd = ' + nin(2 * r, 'sm') + ' ' + e, 'u = ' + krN(u) + ' ' + e], krZ(u), 'd = 2 · ' + r + ' = ' + 2 * r + '. u = 3,14 · ' + 2 * r + ' = ' + krZ(u) + ' ' + e + '.');
      if (t === 'w') return Math.random() < .5 ? tgM('Welche Rechnung passt zum Umfang?', big('d = ' + d + ' cm', 'sm'), '3,14 · ' + d, ['3,14 + ' + d, '3,14 · ' + 2 * d], 'Umfang = 3,14 · Durchmesser.') : tgM('Welche Rechnung passt zum Umfang?', big('r = ' + (r + 1) + ' cm', 'sm'), '3,14 · ' + 2 * (r + 1), ['3,14 · ' + (r + 1), '3,14 + ' + 2 * (r + 1)], 'Der Durchmesser ist 2 · ' + (r + 1) + ' = ' + 2 * (r + 1) + '. Umfang = 3,14 · Durchmesser.');
      d = one([50, 60, 70]); return krIn('Ein Rad hat einen Durchmesser von ' + d + ' cm. Wie weit rollt es bei einer Umdrehung?', '', ['u = 3,14 · ' + nin(d, 'sm'), 'u = ' + krN(krU(d)) + ' cm'], krZ(krU(d)), 'Es rollt einen Umfang weit: 3,14 · ' + d + ' = ' + krZ(krU(d)) + ' cm.');
    });
  };

  GEN.krflaeche = function () {
    return shuffle(['r', 'r', 'r', 'r', 'd', 'd', 'd', 'q', 'q', 'w']).map(function (t) {
      var a = krR(), r = a[0], e = a[1], A = krA(r);
      if (t === 'r') return krIn('Berechne den Flächeninhalt.', Math.random() < .5 ? krBild('r', 'r = ' + r + ' ' + e) : '', ['r = ' + r + ' ' + e, 'A = 3,14 · ' + nin(r, 'sm') + ' · ' + nin(r, 'sm'), 'A = ' + krN(A) + ' ' + e + '²'], krZ(A), 'A = 3,14 · ' + r + ' · ' + r + ' = ' + krZ(A) + ' ' + e + '².');
      if (t === 'd') return krIn('Berechne zuerst den Radius, dann den Flächeninhalt.', Math.random() < .5 ? krBild('d', 'd = ' + 2 * r + ' ' + e) : '', ['d = ' + 2 * r + ' ' + e, 'r = ' + nin(r, 'sm') + ' ' + e, 'A = ' + krN(A) + ' ' + e + '²'], krZ(A), 'r = ' + 2 * r + ' : 2 = ' + r + '. A = 3,14 · ' + r + ' · ' + r + ' = ' + krZ(A) + ' ' + e + '².');
      r = R(3, 12);
      if (t === 'q') return krIn('Berechne r · r.', '', ['r = ' + r, r + ' · ' + r + ' = ' + nin(r * r, 'sm')], r * r, 'Multipliziere den Radius mit sich selbst: ' + r + ' · ' + r + ' = ' + r * r + '.');
      return Math.random() < .5 ? tgM('Welche Rechnung passt zum Flächeninhalt?', big('r = ' + r + ' cm', 'sm'), '3,14 · ' + r + ' · ' + r, ['3,14 · ' + 2 * r, '3,14 · ' + r], 'Flächeninhalt = 3,14 · Radius · Radius.') : tgM('Welche Rechnung passt zum Flächeninhalt?', big('d = ' + 2 * r + ' cm', 'sm'), '3,14 · ' + r + ' · ' + r, ['3,14 · ' + 2 * r + ' · ' + 2 * r, '3,14 · ' + 2 * r], 'Der Radius ist ' + 2 * r + ' : 2 = ' + r + '. Flächeninhalt = 3,14 · Radius · Radius.');
    });
  };

  GEN.krsach = function () {
    var UF = [['Um einen runden Teich kommt ein Zaun.', 'U'], ['Eine runde Tischplatte wird bemalt.', 'F'], ['Lea läuft einmal um das runde Beet.', 'U'], ['Auf einer runden Wiese wird Rasen gesät.', 'F'], ['Eine runde Decke bekommt einen Rand aus Spitze.', 'U'], ['Ein runder Platz wird gepflastert.', 'F'], ['Um einen runden Tisch kommt eine Lichterkette.', 'U'], ['Ein rundes Fenster bekommt neues Glas.', 'F']];
    var SU = [['Um ein rundes Beet kommt ein Rand aus Steinen. Der Durchmesser ist ', ' m. Wie lang ist der Rand?', 'm', [3, 4, 5, 6, 8]], ['Um einen runden Teich kommt ein Zaun. Der Durchmesser ist ', ' m. Wie lang ist der Zaun?', 'm', [6, 8, 9, 10, 12, 20]], ['Ein Rad hat einen Durchmesser von ', ' cm. Wie weit rollt es bei einer Umdrehung?', 'cm', [50, 60, 70]]];
    var SF = [['Eine runde Tischplatte wird bemalt. Der Radius ist ', ' cm. Wie groß ist die Fläche?', 'cm', [30, 40, 50, 60]], ['Auf einer runden Wiese wird Rasen gesät. Der Radius ist ', ' m. Wie groß ist die Fläche?', 'm', [3, 4, 5, 10, 20]], ['Eine Pizza hat einen Radius von ', ' cm. Wie groß ist die Fläche?', 'cm', [10, 15, 20]]];
    return shuffle(['e', 'e', 'e', 'e', 'u', 'u', 'u', 'f', 'f', 'h']).map(function (t) {
      var q, x;
      if (t === 'e') { q = one(UF); return { head: S('Brauchst du den Umfang oder die Fläche?'), body: story(q[0]), cols: 2, ans: q[1], choices: [{ v: 'U', h: S('Umfang') }, { v: 'F', h: S('Fläche') }], why: S(q[1] === 'U' ? 'Es geht einmal außen herum. Das ist der Umfang.' : 'Innen wird alles bedeckt. Das ist die Fläche.') }; }
      if (t === 'u') { q = one(SU); do { x = one(q[3]); } while (!krOk(krU(x))); return krIn(q[0] + x + q[1], '', ['3,14 · ' + nin(x, 'sm') + ' = ' + krN(krU(x)) + ' ' + q[2]], krZ(krU(x)), 'Du brauchst den Umfang: 3,14 · ' + x + ' = ' + krZ(krU(x)) + ' ' + q[2] + '.'); }
      if (t === 'f') { q = one(SF); do { x = one(q[3]); } while (!krOk(krA(x))); return krIn(q[0] + x + q[1], '', ['3,14 · ' + nin(x, 'sm') + ' · ' + nin(x, 'sm'), '= ' + krN(krA(x)) + ' ' + q[2] + '²'], krZ(krA(x)), 'Du brauchst die Fläche: 3,14 · ' + x + ' · ' + x + ' = ' + krZ(krA(x)) + ' ' + q[2] + '².'); }
      return Math.random() < .5 ? tgM('Welche Einheit passt zum Flächeninhalt?', story('Der Radius ist in m gegeben.'), 'm²', ['m', 'cm'], 'Der Flächeninhalt hat eine kleine 2 bei der Einheit: m².', 3) : tgM('Welche Einheit passt zum Umfang?', story('Der Durchmesser ist in cm gegeben.'), 'cm', ['cm²', 'm²'], 'Der Umfang ist eine Länge. Die Einheit ist cm.', 3);
    });
  };
  TIP.krkreis = S('Der Durchmesser ist doppelt so lang wie der Radius. d = 2 · r und r = d : 2.');
  TIP.krpi = S('Der Umfang ist bei jedem Kreis etwa 3,14-mal so lang wie der Durchmesser.');
  TIP.krumfang = S('u = 3,14 · d. Ist der Radius gegeben? Rechne zuerst mal 2.');
  TIP.krflaeche = S('A = 3,14 · r · r. Ist der Durchmesser gegeben? Teile zuerst durch 2.');
  TIP.krsach = S('Außen herum: Umfang, 3,14 · d. Innen alles bedeckt: Fläche, 3,14 · r · r.');

  // ============================================================ Zuordnungen und Funktionen (Jahrgang 8, lernzieldifferent, 28.12.2026)
  // Nur der Bereich ab null; m und b sind natürliche Zahlen. Gleichungen mit tgL(m, b) → „2x + 1“.
  // Koordinatensystem mit Geraden: L = [[m, b, Farbe, Name], …]; o: d = [x0, dx, m, b] Steigungsdreieck, p = [[x, y, Name]], tap, res
  function fuK(X, Y, L, o) {
    o = o || {};
    var C = 21, U = 2 * C, nx = 2 * X + 2, ny = 2 * Y + 1, X0 = 52, Y0 = 34 + ny * C, W = X0 + nx * C + 22, H = Y0 + 42;
    var px = function (x) { return X0 + x * U; }, py = function (y) { return Y0 - y * U; }, i, j;
    var s = karoJ(X0, Y0 - ny * C, nx, ny, C) + ln(X0, Y0, X0 + nx * C + 4, Y0, INK, 3.5) + ln(X0, Y0, X0, Y0 - ny * C - 4, INK, 3.5);
    s += '<path d="M' + (X0 + nx * C + 16) + ' ' + Y0 + 'l-15 -7v14zM' + X0 + ' ' + (Y0 - ny * C - 16) + 'l-7 15h14z" fill="' + INK + '"/>';
    for (i = 1; i <= X; i++) s += ln(px(i), Y0 - 6, px(i), Y0 + 6, INK, 3) + tx(px(i), Y0 + 30, i, 22, INK, 600);
    for (j = 1; j <= Y; j++) s += ln(X0 - 6, py(j), X0 + 6, py(j), INK, 3) + tx(X0 - 13, py(j) + 8, j, 22, INK, 600, 'end');
    s += tx(X0 - 13, Y0 + 22, '0', 22, INK, 600, 'end') + tx(W - 14, Y0 + 32, 'x', 24, INK, 800) + tx(X0 - 16, 26, 'y', 24, INK, 800, 'end');
    if (o.d) { var d = o.d, ya = d[2] * d[0] + d[3], yb = ya + d[2] * d[1]; s += '<path d="M' + px(d[0]) + ' ' + py(ya) + 'L' + px(d[0] + d[1]) + ' ' + py(ya) + 'L' + px(d[0] + d[1]) + ' ' + py(yb) + 'z" fill="#fbe0d2"/>' + ln(px(d[0]), py(ya), px(d[0] + d[1]), py(ya), '#d9480f', 5) + ln(px(d[0] + d[1]), py(ya), px(d[0] + d[1]), py(yb), '#d9480f', 5); }
    L.forEach(function (g) {
      var xe = Math.min(X, (Y - g[1]) / g[0]), ye = g[0] * xe + g[1], c = g[2] || AC;
      s += ln(px(0), py(g[1]), px(xe), py(ye), c, 5) + (g[3] ? (ye >= Y ? tx(px(xe), py(Y) - 10, g[3], 26, c, 800) : tx(px(xe) + 18, py(ye) + 8, g[3], 26, c, 800)) : '');
    });
    (o.p || []).forEach(function (q) { s += cr(px(q[0]), py(q[1]), INK, 9, 5) + (q[2] ? tx(px(q[0]) + 14, py(q[1]) + 26, q[2], 24, INK, 800, 'start') : ''); });
    if (o.tap) for (i = 0; i <= X; i++) for (j = 0; j <= Y; j++) s += '<g class="tp" data-v="' + i + '-' + j + '"><circle cx="' + px(i) + '" cy="' + py(j) + '" r="20" fill="transparent"/><circle cx="' + px(i) + '" cy="' + py(j) + '" r="5" fill="#8aa"/></g>';
    (o.res || []).forEach(function (r) { s += cr(px(r[0]), py(r[1]), r[2], 12, 6); });
    return '<svg class="gsv' + (o.tap ? ' tapk' : '') + '" viewBox="0 0 ' + W + ' ' + H + '" style="max-width:' + (o.mw || Math.round(W * 1.05)) + 'px;margin:0 auto;letter-spacing:0">' + s + '</svg>';
  }
  function fuG(m, b) { return 'y = ' + tgL(m, b); }
  function fuJn(head, body, ja, why) { return { head: S(head), body: body, cols: 2, ans: ja ? 'j' : 'n', choices: [{ v: 'j', h: 'ja' }, { v: 'n', h: 'nein' }], why: S(why) }; }
  function fuXy(P, sm) { return zuCard(zuTab(['x', 'y'], P.map(function (p) { return p[0]; }), P.map(function (p) { return p[1]; }), sm)); }
  // Tabelle mit einer Lücke bei y
  function fuLu(head, k, xs, ys, i, unit, why) { var it = zuAsk(head, zuCard(zuTab(k, xs, ys.map(function (y, n) { return n === i ? '?' : y; }))), ys[i], unit, why); return it; }
  function fuM(x, m, b, y) {   // Funktionsmaschine
    var P = ' <span style="color:var(--ac)">→</span> ', k = function (t) { return '<span style="border:3px solid var(--ink);border-radius:12px;padding:.1em .4em;font-weight:800;white-space:nowrap">' + t + '</span>'; };
    return '<div class="card" style="padding:26px 8px;text-align:center;font-size:clamp(20px,4.4vw,32px);line-height:1.8;letter-spacing:0;font-weight:600;white-space:nowrap">' + x + P + (m > 1 ? k('· ' + m) + P : '') + (b ? k('+ ' + b) + P : '') + y + '</div>';
  }
  function fuRe(m, b, x) { return m === 1 ? x + ' + ' + b + ' = ' + (x + b) : m + ' · ' + x + (b ? ' + ' + b : '') + ' = ' + (m * x + b); }
  function fuZu(m, b, x) { var y = m * x + b; return (b ? y + ' − ' + b + ' = ' + m * x + (m > 1 ? '. ' : '') : '') + (m > 1 ? m * x + ' : ' + m + ' = ' + x : ''); }

  GEN.fuzuord = function () {
    var PR = [
      function () { var a = R(2, 5), p = R(2, 6); return ['1 Heft kostet ' + p + ' €. ' + a + ' Hefte kosten ' + a * p + ' €.', 1, a + ' · ' + p + ' = ' + a * p + '. Der Preis wächst gleichmäßig mit.']; },
      function () { var a = R(2, 4), p = R(6, 9); return ['Eine Stunde Bowling kostet ' + p + ' €. ' + capz(zz(a)) + ' Stunden kosten ' + (a * p - R(1, 4)) + ' €.', 0, a + ' · ' + p + ' = ' + a * p + '. Der Preis ist aber kleiner.']; },
      function () { var a = R(2, 5), p = R(2, 9); return ['Eine Runde dauert ' + p + ' Minuten. ' + capz(zz(a)) + ' Runden dauern ' + a * p + ' Minuten.', 1, a + ' · ' + p + ' = ' + a * p + '. Das passt.']; },
      function () { var j = R(5, 7), c = R(108, 124); return ['Mit ' + j + ' Jahren ist Ben ' + c + ' cm groß. Mit ' + 2 * j + ' Jahren ist er ' + (c + R(28, 40)) + ' cm groß.', 0, 'Er ist doppelt so alt, aber nicht doppelt so groß.']; },
      function () { var a = R(2, 5), p = R(3, 8); return ['Eine Kiste wiegt ' + p + ' kg. ' + capz(zz(a)) + ' Kisten wiegen ' + a * p + ' kg.', 1, a + ' · ' + p + ' = ' + a * p + '. Das passt.']; }];
    var FO = [['Wasser läuft gleichmäßig in ein leeres Becken.', 'gerade', ['fallend', 'waag']], ['Eine Kerze brennt ab und wird kürzer.', 'fallend', ['gerade', 'waag']], ['Die Tageskarte kostet immer gleich viel.', 'waag', ['gerade', 'fallend']], ['Mila hat schon Geld und spart jede Woche gleich viel dazu.', 'start', ['fallend', 'waag']]];
    return shuffle(['p', 'p', 'p', 't', 't', 't', 'g', 'g', 'g', 'f']).map(function (t) {
      var q, x, m;
      if (t === 'p') { q = one(PR)(); return fuJn('Ist die Zuordnung proportional?', story(q[0]), q[1], q[2]); }
      if (t === 't') {
        q = one([[['Kugeln Eis', 'Preis in €'], 2, 3, '€'], [['Stunden', 'Weg in km'], 12, 18, 'km'], [['Packungen', 'Stifte'], 6, 12, 'Stifte'], [['Karten', 'Preis in €'], 5, 9, '€']]); m = R(q[1], q[2]); x = [1, 2, 3, 5, 10]; var i = R(1, 4);
        return fuLu('Die Zuordnung ist proportional. Welche Zahl fehlt?', q[0], x, x.map(function (z) { return z * m; }), i, q[3], x[i] + ' · ' + m + ' = ' + x[i] * m + '.');
      }
      if (t === 'f') { q = one(FO); return { head: S(q[0] + ' Welcher Graph passt?'), body: '', cols: 3, imgc: 1, ans: q[1], choices: shuffle([q[1]].concat(q[2])).map(function (z) { return { v: z, h: zuMini(z) }; }), why: S({ gerade: 'Der Wert beginnt bei null und wird gleichmäßig größer.', fallend: 'Der Wert wird immer kleiner. Die Linie fällt.', waag: 'Der Wert bleibt gleich. Die Linie ist waagerecht.', start: 'Der Wert beginnt nicht bei null und wird größer.' }[q[1]]) }; }
      var a = R(1, 2), p = R(1, 2), v = [0, a, a + p, a + p, a + p + R(1, 2)]; v.push(v[4] + 1); if (v[5] > 6) v[5] = 6; if (v[5] === v[4]) v[4]--;
      var k = one([1, 2, 4, 5]), P = v.map(function (y, n) { return [n, y]; }), G = zuGr([1, 2, 3, 4, 5], [10, 20, 30, 40, 50, 60], 'Zeit in Stunden', 'Strecke in km', P, { mw: 430 });
      if (Math.random() < .5) return zuAsk('Emre macht eine Radtour. Wie weit ist er nach ' + (k === 1 ? 'einer Stunde' : zz(k) + ' Stunden') + '?', zuG(G), 10 * v[k], 'km', 'Gehe bei ' + k + ' nach oben bis zum Graphen und dann nach links. Dort stehen ' + 10 * v[k] + ' km.');
      return zuAsk('Emre macht eine Radtour. Nach wie vielen Stunden hat er ' + 10 * v[5] + ' km geschafft?', zuG(G), 5, 'Stunden', 'Gehe bei ' + 10 * v[5] + ' km nach rechts bis zum Graphen und dann nach unten. Dort steht die 5.');
    });
  };

  GEN.fufunkt = function () {
    return shuffle(['v', 'v', 'v', 'r', 'r', 'f', 'f', 'f', 'g', 'g']).map(function (t) {
      var m = R(1, 6), b = m === 1 ? R(2, 9) : one([0, R(1, 9)]), x = R(2, 10), y = m * x + b;
      if (t === 'v') return { kind: 'inp', head: S('Was kommt aus der Maschine heraus?'), body: fuM(x, m, b, nin(y, 'sm')), ans: y, why: S(fuRe(m, b, x) + '.') };
      if (t === 'r') return { kind: 'inp', head: S('Welche Zahl wurde eingegeben? Rechne rückwärts.'), body: fuM(nin(x, 'sm'), m, b, y), ans: x, why: S(fuZu(m, b, x) + '.') };
      if (t === 'g') return tgIn('Setze x = ' + x + ' ein. Berechne y.', [fuG(m, b), 'y = ' + nin(y, 'sm')], y, 'y = ' + fuRe(m, b, x) + '.');
      var ja = Math.random() < .5, s = R(1, 4), P = [0, 1, 2, 3].map(function (i) { return [s + i, m * (s + i) + b]; }), j = R(0, 2);
      if (Math.random() < .3) P = P.map(function (p) { return [p[0], b + 3]; });
      if (!ja) { P[j + 1] = [P[j][0], P[j][1] + R(1, 4)]; }
      return fuJn('Gehört die Tabelle zu einer Funktion?', fuXy(P), ja, ja ? 'Zu jedem x gehört genau ein y.' : 'Zu x = ' + P[j][0] + ' gehören zwei verschiedene y: ' + P[j][1] + ' und ' + P[j + 1][1] + '.');
    });
  };

  GEN.fumx = function () {
    return shuffle(['y', 'y', 'y', 'm', 'm', 'm', 'p', 'p', 'l', 's']).map(function (t) {
      var m = R(2, 9), x = R(2, 10), y = m * x, xs, i;
      if (t === 'y') { xs = [1, 2, 3, 5, 10]; i = R(1, 4); return fuLu('Welche Zahl fehlt? ' + fuG(m, 0), ['x', 'y'], xs, xs.map(function (z) { return m * z; }), i, '', 'y = ' + m + ' · ' + xs[i] + ' = ' + m * xs[i] + '.'); }
      if (t === 'm') return tgIn('Die Funktion hat die Form y = mx. Berechne m.', ['x = ' + x + '; y = ' + y, 'm = ' + nin(m, 'sm')], m, 'm = y : x = ' + y + ' : ' + x + ' = ' + m + '.');
      if (t === 'p') { var ja = Math.random() < .5, z = ja ? y : y + one([-1, 1, 2, m]); return fuJn('Liegt der Punkt P auf der Geraden?', big(fuG(m, 0) + '<br>P(' + x + '|' + z + ')', 'sm'), ja, 'Setze x = ' + x + ' ein: ' + m + ' · ' + x + ' = ' + y + '. ' + (ja ? 'Das passt zu P.' : 'P hat aber y = ' + z + '.')); }
      if (t === 'l') { m = R(1, 3); return tgM('Welche Gleichung gehört zur Geraden?', zuG(fuK(4, 6, [[m, 0]])), fuG(m, 0), [1, 2, 3, 4].filter(function (k) { return k !== m; }).slice(0, 2).map(function (k) { return fuG(k, 0); }), 'Bei x = 1 ist y = ' + m + '. Also ist m = ' + m + '.', 3); }
      var q = one([['Eine Kinokarte kostet ', ' €. Wie viel kosten ', ' Karten?', '€', 7, 11], ['Ein Heft kostet ', ' €. Wie viel kosten ', ' Hefte?', '€', 2, 4], ['Emre fährt in einer Stunde ', ' km. Wie weit fährt er in ', ' Stunden?', 'km', 12, 18]]); m = R(q[4], q[5]); x = R(2, 6);
      return krIn(q[0] + m + q[1] + zz(x) + q[2], '', ['y = ' + nin(m, 'sm') + ' x', 'y = ' + nin(m * x, 'sm') + ' ' + q[3]], m * x, fuG(m, 0) + '. ' + m + ' · ' + x + ' = ' + m * x + ' ' + q[3] + '.');
    });
  };

  GEN.fusteig = function () {
    return shuffle(['d', 'd', 'd', 'g', 'g', 'r', 'r', 'r', 's', 's']).map(function (t) {
      var m = R(1, 4), b = m > 2 ? R(0, 1) : R(0, 2), dx, x0;
      if (t === 'd') { x0 = m < 3 ? R(0, 1) : 0; return krIn('Lies die Steigung am Dreieck ab.', fuK(4, 6, [[m, b]], { d: [x0, 1, m, b] }), ['m = ' + nin(m, 'sm')], m, 'Es geht 1 nach rechts und ' + m + ' nach oben. Also ist m = ' + m + '.'); }
      if (t === 'g') { m = R(1, 2); b = R(0, 1); dx = m === 1 ? R(2, 3) : 2; return { kind: 'inp', head: S('Das Dreieck ist größer. Wie groß ist die Steigung?'), body: zuG(fuK(4, 6, [[m, b]], { d: [0, dx, m, b] })) + tgC([nin(m * dx, 'sm') + ' : ' + nin(dx, 'sm') + ' = ' + nin(m, 'sm')]), ans: 'g' + m + b + dx, why: S('Teile: ' + m * dx + ' nach oben geteilt durch ' + dx + ' nach rechts. ' + m * dx + ' : ' + dx + ' = ' + m + '.') }; }
      if (t === 'r') { m = R(1, 9); dx = R(2, 9); return tgIn('Berechne die Steigung.', [dx + ' nach rechts', m * dx + ' nach oben', 'm = ' + nin(m, 'sm')], m, m * dx + ' : ' + dx + ' = ' + m + '.'); }
      var a = R(1, 8), c; do { c = R(1, 9); } while (c === a); var p = [fuG(a, one([0, R(1, 9)])), fuG(c, one([0, R(1, 9)]))];
      return tgM('Welche Gerade ist steiler?', '', p[a > c ? 0 : 1], [p[a > c ? 1 : 0]], 'Vergleiche die Zahlen vor dem x: ' + Math.max(a, c) + ' ist größer als ' + Math.min(a, c) + '.', 2);
    });
  };

  GEN.fumxb = function () {
    var PS = [['Kanu fahren: Die Schwimmweste kostet einmal ', ' €. Jede Stunde kostet ', ' €.'], ['Bowling: Die Schuhe kosten einmal ', ' €. Jede Stunde kostet ', ' €.'], ['Taxi: Der Start kostet ', ' €. Jeder Kilometer kostet ', ' €.'], ['Skatehalle: Der Helm kostet einmal ', ' €. Jede Stunde kostet ', ' €.']];
    return shuffle(['m', 'm', 'y', 'y', 'y', 'b', 'e', 'e', 'n', 'n']).map(function (t) {
      var m = R(1, 9), b = R(1, 9), x = R(0, 10), q;
      if (t === 'm') { if (Math.random() < .2) b = 0; if (m === 1 && !b) b = 4; return tgIn('Schreibe m und b auf.', [fuG(m, b), 'm = ' + nin(m, 'sm') + ' &nbsp; b = ' + nin(b, 'sm')], 'm' + m + 'b' + b, 'Vor dem x steht m = ' + m + '. ' + (b ? 'Hinten steht b = ' + b + '.' : 'Hinten steht keine Zahl. Also ist b = 0.')); }
      if (t === 'y') { m = R(2, 6); var xs = [0, 1, 2, 5, 10], i = R(0, 4); return fuLu('Welche Zahl fehlt? ' + fuG(m, b), ['x', 'y'], xs, xs.map(function (z) { return m * z + b; }), i, '', 'y = ' + fuRe(m, b, xs[i]) + '.'); }
      if (t === 'b') { m = R(1, 2); b = R(1, 4); return krIn('Lies b an der y-Achse ab.', fuK(4, 6, [[m, b]]), ['b = ' + nin(b, 'sm')], b, 'Die Gerade beginnt auf der y-Achse bei ' + b + '.'); }
      if (t === 'e') { q = one(PS); m = R(2, 9); b = R(2, 9); if (m === b) b++; return krIn(q[0] + b + q[1] + m + q[2] + ' Schreibe die Gleichung auf.', '', ['y = ' + nin(m, 'sm') + ' x + ' + nin(b, 'sm')], fuG(m, b), 'Der Preis pro Stunde oder Kilometer ist m = ' + m + '. Was du einmal zahlst, ist b = ' + b + '.'); }
      var ja = Math.random() < .5; if (ja) b = 0;
      return fuJn('Geht die Gerade durch den Nullpunkt?', big(fuG(m, b), 'sm'), ja, ja ? 'b ist 0. Die Gerade geht durch (0|0).' : 'b ist ' + b + '. Die Gerade beginnt bei (0|' + b + ').');
    });
  };

  GEN.fugraph = function () {
    return shuffle(['a', 'a', 'a', 'b', 'b', 'w', 'w', 'p', 'p', 'a']).map(function (t) {
      var m = R(1, 3), b = R(0, 3), G = fuG(m, b), it;
      if (t === 'a') return krIn('Lies b und m ab. Schreibe die Gleichung auf.', fuK(4, 6, [[m, b]]), ['y = ' + nin(m, 'sm') + ' x + ' + nin(b, 'sm')], G, 'Die Gerade beginnt bei ' + b + ': b = ' + b + '. Sie geht 1 nach rechts und ' + m + ' nach oben: m = ' + m + '.');
      if (t === 'b') {
        var st = Math.random() < .5, X = st ? 0 : 1, Y = st ? b : m + b, h = function (r) { return fuK(4, 6, [], { tap: !r, p: st ? [] : [[0, b]], res: r }); };
        it = { kind: 'tap', head: S(st ? 'Du zeichnest ' + G + '. Tippe auf den Startpunkt auf der y-Achse.' : 'Du zeichnest ' + G + '. Gehe vom × 1 nach rechts und m nach oben. Tippe auf den Punkt.'), body: '<div class="card gsw" id="fuk">' + h(null) + '</div>', ans: X + '-' + Y, why: S(st ? 'b ist ' + b + '. Der Startpunkt ist (0|' + b + ').' : 'm ist ' + m + '. Du kommst zu (1|' + Y + ').') };
        it.after = function (good, v) { var r = [[X, Y, OKC]]; if (!good) { v = v.split('-'); r.push([+v[0], +v[1], NOC]); } document.getElementById('fuk').innerHTML = h(r); };
        return it;
      }
      if (t === 'w') { b = R(1, 3); do { var o = R(1, 3); } while (o === m); var o2 = b === 3 ? 1 : b + 1; return tgM('Welche Gleichung gehört zur Geraden?', zuG(fuK(4, 6, [[m, b]])), fuG(m, b), [fuG(o, b), fuG(m, o2)], 'b = ' + b + ' liest du an der y-Achse ab. 1 nach rechts, ' + m + ' nach oben: m = ' + m + '.', 3); }
      m = R(2, 6); b = R(1, 9); var x = R(2, 8), y = m * x + b, ja = Math.random() < .5, z = ja ? y : y + one([-2, -1, 1, 2, b]);
      return fuJn('Liegt der Punkt P auf der Geraden?', big(fuG(m, b) + '<br>P(' + x + '|' + z + ')', 'sm'), ja, 'Setze x = ' + x + ' ein: ' + fuRe(m, b, x) + '. ' + (ja ? 'Das passt zu P.' : 'P hat aber y = ' + z + '.'));
    });
  };

  GEN.fusach = function () {
    var A = [
      function (m, b) { return ['Mila hat ' + 10 * b + ' € gespart. Jede Woche kommen ' + m + ' € dazu.', m, 10 * b, 'Wie viel Geld hat sie nach ', ' Wochen?', '€', 'Nach wie vielen Wochen hat sie ', ' €?', 'Wochen']; },
      function (m, b) { return ['Eine Pflanze ist ' + b + ' cm hoch. Jede Woche wächst sie ' + m + ' cm.', m, b, 'Wie hoch ist sie nach ', ' Wochen?', 'cm', 'Nach wie vielen Wochen ist sie ', ' cm hoch?', 'Wochen']; },
      function (m, b) { return ['Im Aquarium steht das Wasser ' + b + ' cm hoch. Jede Minute steigt es um ' + m + ' cm.', m, b, 'Wie hoch steht es nach ', ' Minuten?', 'cm', 'Nach wie vielen Minuten steht es ', ' cm hoch?', 'Minuten']; },
      function (m, b) { return ['Ein Taxi kostet beim Start ' + b + ' €. Jeder Kilometer kostet ' + m + ' €.', m, b, 'Wie viel kosten ', ' Kilometer?', '€', 'Wie viele Kilometer fährt man für ', ' €?', 'km']; }];
    return shuffle(['g', 'g', 'g', 'y', 'y', 'y', 'x', 'x', 'x', 'v']).map(function (t) {
      var m = R(2, 5), b = R(3, 9), q = one(A)(m, b), x = R(2, 9), y; b = q[2]; y = m * x + b;
      if (t === 'g') return { kind: 'inp', head: S('Schreibe die Gleichung auf.'), body: story(q[0]) + tgC(['y = ' + nin(m, 'sm') + ' x + ' + nin(b, 'sm')]), ans: fuG(m, b), why: S('Am Anfang oder einmal: b = ' + b + '. Jedes Mal dazu: m = ' + m + '.') };
      if (t === 'y') return zuAsk(q[3] + zz(x) + q[4], story(q[0]), y, q[5], fuG(m, b) + '. ' + fuRe(m, b, x) + '.');
      if (t === 'x') return zuAsk(q[6] + y + q[7], story(q[0]), x, q[8], 'Rechne rückwärts: ' + fuZu(m, b, x) + '.');
      var h = one([2, 8]), p = R(2, 3), f = p + 2, bb = R(1, 2), aa = bb + 2 * (f - p) + R(2, 5), ka = p * h + aa, kb = f * h + bb;
      if (ka === kb) { aa--; ka--; }
      return { head: S('Sie fahren ' + zz(h) + ' Stunden. Welcher Radverleih ist günstiger?'), body: '', cols: 1, ans: ka < kb ? 'A' : 'B', choices: [{ v: 'A', h: S('A: Helm ' + aa + ' €, jede Stunde ' + p + ' €') }, { v: 'B', h: S('B: Helm ' + bb + ' €, jede Stunde ' + f + ' €') }], why: S('A kostet ' + p + ' · ' + h + ' + ' + aa + ' = ' + ka + ' €. B kostet ' + f + ' · ' + h + ' + ' + bb + ' = ' + kb + ' €.') };
    });
  };
  TIP.fuzuord = S('Proportional: Aus doppelt wird doppelt, aus dreimal wird dreimal.');
  TIP.fufunkt = S('Zu jedem x gehört genau ein y. 2x bedeutet 2 · x.');
  TIP.fumx = S('m ist die Zahl vor dem x. Du findest m mit y geteilt durch x.');
  TIP.fusteig = S('Gehe 1 nach rechts und zähle, wie viel es nach oben geht. Größeres Dreieck: nach oben geteilt durch nach rechts.');
  TIP.fumxb = S('y = mx + b: m steht vor dem x, b steht hinten. b ist der Startwert auf der y-Achse.');
  TIP.fugraph = S('Beginne bei b auf der y-Achse. Gehe dann 1 nach rechts und m nach oben.');
  TIP.fusach = S('Was einmal vorkommt oder am Anfang da ist, ist b. Was jedes Mal dazukommt, ist m.');

  // ============================================================ Prismen und Zylinder (Jahrgang 8, lernzieldifferent, 28.12.2026)
  // Gerechnet wird mit 3,14 in Hundertsteln (krN, krZ, krOk aus dem Abschnitt „Kreis“). Bilder: pyP = Prisma im Schrägbild, pyZ = Zylinder, pyN/pyNz = Netze.
  var PYG = '#f9dc87', PYR = '#d9480f';
  function pyEck(n, a) { var r = a / 2 / Math.sin(Math.PI / n), p = [], i, w; for (i = 0; i < n; i++) { w = -Math.PI / 2 - Math.PI / n + i * 2 * Math.PI / n; p.push([r * Math.cos(w), r * Math.sin(w)]); } var x = p[0][0], y = p[0][1]; return p.map(function (q) { return [q[0] - x, q[1] - y]; }); }
  var PYV = { dreieck: [[0, 0], [6, 0], [3, 4]], rechteck: [[0, 0], [6, 0], [6, 4], [0, 4]], trapez: [[0, 0], [6, 0], [4.2, 3.2], [1.8, 3.2]], fuenfeck: pyEck(5, 3), sechseck: pyEck(6, 2.7) };
  var PYF = { dreieck: 'Dreieck', rechteck: 'Rechteck', trapez: 'Trapez', fuenfeck: 'Fünfeck', sechseck: 'Sechseck', kreis: 'Kreis' };
  function pySv(P, s, mw) {   // Rahmen um alle Punkte P = [[x, y], …]
    var xs = P.map(function (p) { return p[0]; }), ys = P.map(function (p) { return p[1]; }), x = Math.min.apply(0, xs) - 6, y = Math.min.apply(0, ys) - 6, w = Math.max.apply(0, xs) + 6 - x, h = Math.max.apply(0, ys) + 6 - y;
    return '<svg class="gsv" viewBox="' + f1(x) + ' ' + f1(y) + ' ' + f1(w) + ' ' + f1(h) + '" style="max-width:' + (mw || Math.round(w)) + 'px;margin:0 auto;letter-spacing:0">' + s + '</svg>';
  }
  function pyPg(q, f) { return '<polygon points="' + q.map(function (p) { return f1(p[0]) + ',' + f1(p[1]); }).join(' ') + '" fill="' + f + '"/>'; }
  // liegendes Prisma: p = Grundfläche (y nach oben), t = Höhe nach hinten, e = Pixel je Einheit; o: s = Texte an den Seiten, h = Text an der Höhe, hg = Text der Dreieckshöhe, g = Grundfläche gelb
  function pyP(p, t, e, o) {
    o = o || {}; var n = p.length, d = t * e * .46, dy = t * e * .3, A = p.map(function (q) { return [q[0] * e, -q[1] * e]; }), B = A.map(function (q) { return [q[0] + d, q[1] - dy]; }), v = [], s = '', a = '', T = A.concat(B), i, j;
    for (i = 0; i < n; i++) { j = (i + 1) % n; v.push((p[j][1] - p[i][1]) * d - (p[j][0] - p[i][0]) * dy > 1e-6); }
    for (i = 0; i < n; i++) if (v[i]) { j = (i + 1) % n; s += pyPg([A[i], A[j], B[j], B[i]], Math.abs(p[j][1] - p[i][1]) > 1.2 * Math.abs(p[j][0] - p[i][0]) ? KPS : KPT); }
    s += pyPg(A, o.g ? PYG : KPF);
    for (i = 0; i < n; i++) { j = (i + 1) % n; s += ln(B[i][0], B[i][1], B[j][0], B[j][1], INK, v[i] ? 4 : 3, v[i] ? '' : KPD); var k = v[i] || v[(i + n - 1) % n]; s += ln(A[i][0], A[i][1], B[i][0], B[i][1], INK, k ? 4 : 3, k ? '' : KPD); }
    for (i = 0; i < n; i++) { j = (i + 1) % n; s += ln(A[i][0], A[i][1], A[j][0], A[j][1], INK, 4); }
    var tt = function (x, y, z, an) { var b = z.length * 12.5; a += tx(x, y, z, 24, INK, 700, an); T.push([x - (an === 'end' ? b : an === 'start' ? 0 : b / 2), y - 22], [x + (an === 'start' ? b : an === 'end' ? 0 : b / 2), y + 7]); };
    (o.s || []).forEach(function (z, i) { if (!z) return; var j = (i + 1) % n, x = (A[i][0] + A[j][0]) / 2, y = (A[i][1] + A[j][1]) / 2; if (!i) tt(x, y + 30, z, 'middle'); else tt(x - 12, y + 4, z, 'end'); });
    if (o.h) tt(A[1][0] + d / 2 + 12, A[1][1] - dy / 2 + 24, o.h, 'start');
    if (o.hg) { var x = A[2][0]; s += ln(x, 0, x, A[2][1], PYR, 4, '8 6'); a += tx(x + 7, -9, o.hg, 21, INK, 700, 'start'); }
    return pySv(T, s + a, o.mw);
  }
  function pyZ(m, t, h, w, ho, g) {   // Zylinder; m = r oder d (eingezeichnet), t und h = Texte
    var r = (w || 130) / 2, q = r * .3, H = ho || 120, T = [[-r, -q], [r, H + q]], s;
    s = '<path d="M' + -r + ' 0V' + H + 'A' + r + ' ' + q + ' 0 0 0 ' + r + ' ' + H + 'V0z" fill="' + KPF + '" stroke="' + INK + '" stroke-width="4"/><path d="M' + -r + ' ' + H + 'A' + r + ' ' + q + ' 0 0 1 ' + r + ' ' + H + '" fill="none" stroke="' + INK + '" stroke-width="3" stroke-dasharray="' + KPD + '"/><ellipse cx="0" cy="0" rx="' + r + '" ry="' + q + '" fill="' + (g ? PYG : KPT) + '" stroke="' + INK + '" stroke-width="4"/>';
    if (m) { s += ln(m === 'd' ? -r : 0, 0, r, 0, PYR, 5) + (m === 'r' ? ln(-6, -6, 6, 6, INK, 3) + ln(-6, 6, 6, -6, INK, 3) : '') + tx(0, -q - 13, t, 24, INK, 700); T.push([-t.length * 6.5, -q - 38], [t.length * 6.5, 0]); }
    if (h) { s += ln(r + 16, 0, r + 16, H, PYR, 4) + ln(r + 9, 0, r + 23, 0, PYR, 4) + ln(r + 9, H, r + 23, H, PYR, 4) + tx(r + 32, H / 2 + 8, h, 24, INK, 700, 'start'); T.push([r + 34 + h.length * 12.5, 0]); }
    return pySv(T, s);
  }
  function pyRe(x, y, w, h, f) { return '<rect x="' + f1(x) + '" y="' + f1(y) + '" width="' + f1(w) + '" height="' + f1(h) + '" fill="' + f + '" stroke="' + INK + '" stroke-width="4"/>'; }
  function pyN(p, h, e, ohne, extra) {   // Netz eines Prismas; ohne = eine Grundfläche fehlt, extra = ein Rechteck zu viel
    var n = p.length, L = p.map(function (q, i) { var r = p[(i + 1) % n]; return Math.sqrt(Math.pow(r[0] - q[0], 2) + Math.pow(r[1] - q[1], 2)); }), k = Math.floor((n - 1) / 2), x = 0, s = '', T = [], H = h * e, i, x0 = 0, w;
    for (i = 0; i < n + (extra ? 1 : 0); i++) { w = L[(i - k + 2 * n) % n] * e; if (i === k) x0 = x; s += pyRe(x, 0, w, H, KPF); x += w; }
    var g = function (d) { return p.map(function (q) { return d ? [x0 + q[0] * e, H + q[1] * e] : [x0 + q[0] * e, -q[1] * e]; }); };
    (ohne ? [g(1)] : [g(0), g(1)]).forEach(function (q) { T = T.concat(q); s += pyPg(q, PYG).replace('/>', ' stroke="' + INK + '" stroke-width="4" stroke-linejoin="round"/>'); });
    return pySv(T.concat([[0, 0], [x, H]]), s);
  }
  function pyNz(r, h, f, ohne) { var u = 2 * Math.PI * r * (f || 1), s = pyRe(0, 0, u, h, KPF), c = function (y) { return '<circle cx="' + f1(u / 2) + '" cy="' + f1(y) + '" r="' + r + '" fill="' + PYG + '" stroke="' + INK + '" stroke-width="4"/>'; }; s += c(h + r) + (ohne ? '' : c(-r)); return pySv([[0, ohne ? 0 : -2 * r], [u, h + 2 * r]], s); }
  function pyT(t) { return t.replace(/ = /g, '\u00a0=\u00a0').replace(/(\d) (cm|dm|m)(?![a-zäöü])/g, '$1\u00a0$2'); }
  function pyIn(head, bild, zl, ans, why) { return { kind: 'inp', head: S(head), body: (bild ? zuG(bild) : '') + tgC(zl), ans: ans, why: S(why) }; }
  function pyF(x) { return nin(x, 'sm'); }
  function pyKo(k) { return k === 'zylinder' ? pyZ('', '', '', 100, 115) : k === 'flach' ? pyZ('', '', '', 170, 45) : PYV[k] ? pyP(PYV[k], one([6, 8, 10]), 21) : '<svg class="gsv" viewBox="0 0 220 200" style="max-width:200px;margin:0 auto">' + kpSolid(k, 110, 185, 1.1) + '</svg>'; }
  var PYD = [[6, 4, 5], [8, 3, 5], [12, 8, 10], [10, 12, 13], [16, 6, 10]];   // Grundseite, Höhe, Schenkel
  function pyDr(q, h, e, sch) { return pyP([[0, 0], [q[0], 0], [q[0] / 2, q[1]]], Math.min(h, 1.3 * q[0]), 130 / q[0], { s: [q[0] + ' ' + e, '', sch ? q[2] + ' ' + e : ''], h: 'h = ' + h + ' ' + e, hg: q[1] + ' ' + e, mw: 330 }); }
  function pyQu(a, b, h, e) { return pyP([[0, 0], [a, 0], [a, b], [0, b]], Math.min(h, 1.6 * a), 120 / Math.max(a, b), { s: [a + ' ' + e, '', '', b + ' ' + e], h: 'h = ' + h + ' ' + e, mw: 330 }); }
  function pyRh() { var r, h, e; do { r = one([1, 2, 3, 4, 5, 6, 10]); h = one([2, 3, 4, 5, 6, 8, 10, 12, 20]); } while (!krOk(krA(r)) || !krOk(krU(2 * r) * h) || !krOk(2 * krA(r) + krU(2 * r) * h) || !krOk(krA(r) * h) || krOk(krU(2 * r)) === false); e = r > 4 || h > 8 ? 'cm' : one(['cm', 'm']); return [r, h, e]; }

  GEN.pykoerper = function () {
    var K = { dreieck: 0, rechteck: 0, trapez: 0, fuenfeck: 0, sechseck: 0, zylinder: 1, flach: 1, pyramide: 2, kegel: 2, kugel: 2 }, W = ['Prisma', 'Zylinder', 'keins'];
    var WH = ['Oben und unten liegen zwei gleiche Vielecke. Die Seiten sind Rechtecke.', 'Oben und unten liegen zwei gleiche Kreise.', 'Es gibt keine zwei gleichen Flächen, die sich gegenüberliegen.'];
    var AL = [['eine Konservendose', 1], ['ein Schuhkarton', 0], ['ein Fußball', 2], ['eine Litfaßsäule', 1], ['eine Eistüte', 2], ['ein Zelt mit einem Dreieck vorn', 0], ['ein Ziegelstein', 0], ['ein Verkehrshütchen', 2], ['ein rundes Rohr', 1]];
    var RF = [['Ein Quader ist ein Prisma.', 'r', 'Grundfläche und Deckfläche sind gleiche Rechtecke.'], ['Ein Zylinder hat acht Ecken.', 'f', 'Ein Zylinder hat keine Ecken.'], ['Grundfläche und Deckfläche sind immer gleich groß.', 'r', 'Sie haben die gleiche Form und Größe.'], ['Die Seitenflächen eines Prismas sind Dreiecke.', 'f', 'Die Seitenflächen sind Rechtecke.'], ['Ein Prisma kann auch liegen.', 'r', 'Die Grundfläche ist dann vorn und hinten.']];
    var last = '';
    return shuffle(['k', 'k', 'k', 'k', 'g', 'g', 'z', 'z', 'a', 'r']).map(function (t) {
      var k, q;
      if (t === 'k') { do { k = one(Object.keys(K)); } while (k === last); last = k; return { head: S('Prisma oder Zylinder?'), body: zuG(pyKo(k)), cols: 3, ans: W[K[k]], choices: W.map(function (z) { return { v: z, h: z }; }), why: S(WH[K[k]]) }; }
      if (t === 'g') { k = one(['dreieck', 'rechteck', 'trapez', 'fuenfeck', 'sechseck', 'kreis']); var w = shuffle(Object.keys(PYF).filter(function (z) { return z !== k; })).slice(0, 2).map(function (z) { return PYF[z]; }); return tgM('Welche Form hat die gelbe Grundfläche?', zuG(k === 'kreis' ? pyZ('', '', '', 110, 110, 1) : pyP(PYV[k], 8, 21, { g: 1 })), PYF[k], w, 'Die Grundfläche ist ein ' + PYF[k] + '.', 3); }
      if (t === 'z') { q = one([['dreieck', 3], ['rechteck', 4], ['fuenfeck', 5], ['sechseck', 6]]); var n = q[1], b = one([['Ecken', 2 * n, 'Vorn ' + n + ' und hinten ' + n + ': 2 · ' + n + ' = ' + 2 * n + '.'], ['Kanten', 3 * n, 'Vorn ' + n + ', hinten ' + n + ' und dazwischen ' + n + ': 3 · ' + n + ' = ' + 3 * n + '.'], ['Flächen', n + 2, n + ' Seitenflächen, eine Grundfläche und eine Deckfläche: ' + n + ' + 2 = ' + (n + 2) + '.']]); return zuAsk('Wie viele ' + b[0] + ' hat dieses Prisma?', zuG(pyKo(q[0])), b[1], b[0], b[2]); }
      if (t === 'a') { q = one(AL); return { head: S('Welcher Körper ist das?'), body: big(q[0], 'sm'), cols: 3, ans: W[q[1]], choices: W.map(function (z) { return { v: z, h: z }; }), why: S(WH[q[1]]) }; }
      q = one(RF); return rfItem(q[0], q[1], q[2]);
    });
  };

  GEN.pynetze = function () {
    var N = { dreieck: 'Dreiecksprisma', rechteck: 'Quader', sechseck: 'Sechsecksprisma', fuenfeck: 'Fünfecksprisma', zylinder: 'Zylinder' };
    var nz = function (k, o, x) { return k === 'zylinder' ? pyNz(30, 70, x || 1, o) : pyN(PYV[k], 4.5, k === 'dreieck' ? 17 : 15, o, x); };
    return shuffle(['w', 'w', 'w', 'j', 'j', 'j', 'p', 'p', 'c', 'c']).map(function (t) {
      var k = one(Object.keys(N)), q, h = R(3, 20);
      if (t === 'w') return tgM('Zu welchem Körper gehört das Netz?', zuG(nz(k)), N[k], shuffle(Object.keys(N).filter(function (z) { return z !== k; })).slice(0, 2).map(function (z) { return N[z]; }), k === 'zylinder' ? 'Zwei Kreise und ein Rechteck: Das ist ein Zylinder.' : 'Die gelbe Grundfläche ist ein ' + PYF[k] + '.', 1);
      if (t === 'j') { var f = one([0, 0, 1, 2]), wh = ['Es gibt zwei gleiche Grundflächen und einen passenden Mantel.', 'Eine Grundfläche fehlt.', k === 'zylinder' ? 'Der Mantel ist zu kurz. Er muss so lang sein wie der Umfang.' : 'Ein Rechteck ist zu viel. Es gibt nur so viele Rechtecke, wie die Grundfläche Seiten hat.']; return { head: S('Kann man daraus einen Körper falten?'), body: zuG(nz(k, f === 1, f === 2 ? (k === 'zylinder' ? .5 : 1) : 0)), cols: 2, ans: f ? 'n' : 'j', choices: [{ v: 'j', h: 'ja' }, { v: 'n', h: 'nein' }], why: S(wh[f]) }; }
      if (t === 'p') { q = one([[3, 4, 5], [6, 5, 5], [8, 5, 5], [5, 3, 5, 3], [4, 4, 4, 4], [6, 2, 6, 2], [7, 4, 7, 4]]); var u = q.reduce(function (a, b) { return a + b; }); return pyIn('Wie lang und wie breit ist der Mantel?', '', ['Seiten der Grundfläche:', q.join(' cm, ') + ' cm', 'Höhe h = ' + h + ' cm', pyF(u) + ' cm lang', pyF(h) + ' cm breit'], u + 'x' + h, 'Länge: ' + q.join(' + ') + ' = ' + u + '. Breite: die Höhe h = ' + h + '.'); }
      var d; do { d = one([2, 3, 4, 5, 6, 8, 10, 20]); } while (!krOk(krU(d))); return pyIn('Wie lang ist der Mantel des Zylinders?', pyZ('d', 'd = ' + d + ' cm', 'h = ' + h + ' cm'), ['3,14 · ' + pyF(d) + ' = ' + krN(krU(d)) + ' cm'], d + 'u' + h, 'Der Mantel ist so lang wie der Umfang: 3,14 · ' + d + ' = ' + krZ(krU(d)) + ' cm.');
    });
  };

  function pyMf(x, e, z) { return ' = ' + pyF(x) + ' ' + e + (z || ''); }
  GEN.pyoprisma = function () {
    return shuffle(['q', 'q', 'q', 'd', 'd', 'o', 'o', 'o', 'w', 'w']).map(function (t) {
      var a = R(2, 10), b = R(2, 6), h = one([3, 4, 5, 6, 8, 10, 12, 20]), e = one(['cm', 'cm', 'm']), G, u, M, O, q;
      if (t === 'q') { if (e === 'm') h = R(2, 6); G = a * b; u = 2 * a + 2 * b; M = u * h; O = 2 * G + M; return pyIn('Berechne die Oberfläche.', pyQu(a, b, h, e), ['G' + pyMf(G, e, '²'), 'u' + pyMf(u, e), 'M' + pyMf(M, e, '²'), 'O' + pyMf(O, e, '²')], a + 'q' + b + 'q' + h, 'G = ' + a + ' · ' + b + ' = ' + G + '. u = ' + a + ' + ' + b + ' + ' + a + ' + ' + b + ' = ' + u + '. M = ' + u + ' · ' + h + ' = ' + M + '. O = 2 · ' + G + ' + ' + M + ' = ' + O + '.'); }
      if (t === 'd') { q = one(PYD); G = q[0] * q[1] / 2; u = q[0] + 2 * q[2]; M = u * h; O = 2 * G + M; return pyIn('Berechne die Oberfläche.', pyDr(q, h, 'cm', 1), ['G' + pyMf(G, 'cm²'), 'u' + pyMf(u, 'cm'), 'M' + pyMf(M, 'cm²'), 'O' + pyMf(O, 'cm²')], q[0] + 'd' + h, 'G = ' + q[0] + ' · ' + q[1] + ' : 2 = ' + G + '. u = ' + q[0] + ' + ' + q[2] + ' + ' + q[2] + ' = ' + u + '. M = ' + u + ' · ' + h + ' = ' + M + '. O = 2 · ' + G + ' + ' + M + ' = ' + O + '.'); }
      G = R(4, 40); M = 10 * R(3, 20); O = 2 * G + M;
      if (t === 'o') return pyIn('Berechne die Oberfläche.', '', ['G = ' + G + ' ' + e + '²', 'M = ' + M + ' ' + e + '²', 'O' + pyMf(O, e, '²')], G + 'o' + M, 'O = 2 · ' + G + ' + ' + M + ' = ' + O + ' ' + e + '².');
      if (Math.random() < .5) return tgM('Welche Rechnung passt zur Oberfläche?', big('G = ' + G + ' cm²<br>M = ' + M + ' cm²', 'sm'), '2 · ' + G + ' + ' + M, [G + ' + ' + M, G + ' · ' + M], 'Oberfläche: zweimal die Grundfläche plus Mantel.');
      u = R(8, 30); return tgM('Welche Rechnung passt zum Mantel?', big('u = ' + u + ' cm<br>h = ' + h + ' cm', 'sm'), u + ' · ' + h, [u + ' + ' + h, '2 · ' + u], 'Mantel: Umfang mal Höhe.');
    });
  };

  GEN.pyvprisma = function () {
    return shuffle(['g', 'g', 'g', 'q', 'q', 'd', 'd', 'l', 'l', 'h']).map(function (t) {
      var e = one(['cm', 'm']), G = R(5, 40), h = R(2, 10), q, V = G * h;
      if (t === 'g') return pyIn('Berechne das Volumen.', '', ['G = ' + G + ' ' + e + '²', 'h = ' + h + ' ' + e, 'V' + pyMf(V, e, '³')], G + 'v' + h, 'V = G · h = ' + G + ' · ' + h + ' = ' + V + ' ' + e + '³.');
      if (t === 'h') return pyIn('Berechne die Höhe h.', '', ['V = ' + V + ' ' + e + '³', 'G = ' + G + ' ' + e + '²', 'h' + pyMf(h, e)], V + 'h' + G, 'h = V : G = ' + V + ' : ' + G + ' = ' + h + ' ' + e + '.');
      if (t === 'q') { var a = R(2, 10), b = R(2, 6); G = a * b; V = G * h; return pyIn('Berechne das Volumen.', pyQu(a, b, h, e), ['G' + pyMf(G, e, '²'), 'V' + pyMf(V, e, '³')], a + 'v' + b + 'v' + h, 'G = ' + a + ' · ' + b + ' = ' + G + '. V = ' + G + ' · ' + h + ' = ' + V + ' ' + e + '³.'); }
      if (t === 'd') { q = one(PYD); h = one([5, 6, 8, 10, 12, 20]); G = q[0] * q[1] / 2; V = G * h; return pyIn('Berechne das Volumen.', pyDr(q, h, 'cm'), ['G' + pyMf(G, 'cm²'), 'V' + pyMf(V, 'cm³')], q[0] + 'w' + h, 'G = ' + q[0] + ' · ' + q[1] + ' : 2 = ' + G + '. V = ' + G + ' · ' + h + ' = ' + V + ' cm³.'); }
      var n = R(2, 12); q = one([[fmt(1000 * n) + ' cm³', n, 'Liter', fmt(1000 * n) + ' : 1 000 = ' + n + '.'], [n + ' Liter', 1000 * n, 'cm³', n + ' · 1 000 = ' + fmt(1000 * n) + '.'], [n + ' m³', 1000 * n, 'Liter', '1 m³ sind 1 000 Liter. ' + n + ' · 1 000 = ' + fmt(1000 * n) + '.'], [fmt(1000 * n) + ' Liter', n, 'm³', '1 000 Liter sind 1 m³. ' + fmt(1000 * n) + ' : 1 000 = ' + n + '.']]);
      return pyIn('Wandle um.', '', [q[0] + ' = ' + pyF(q[1]) + ' ' + q[2]], q[0] + q[2], q[3]);
    });
  };

  GEN.pyozyl = function () {
    var MO = [['Eine Dose wird rundherum mit Papier beklebt.', 0], ['Eine geschlossene Dose wird aus Blech gebaut.', 1], ['Eine Litfaßsäule wird mit Plakaten beklebt.', 0], ['Ein Rohr wird außen gestrichen.', 0], ['Ein runder Hocker wird von allen Seiten lackiert.', 1], ['Um eine Kerze kommt ein Band.', 0], ['Eine runde Schachtel mit Deckel wird ganz beklebt.', 1]];
    return shuffle(['m', 'm', 'm', 'o', 'o', 'o', 'w', 'w', 'w', 's']).map(function (t) {
      var q = pyRh(), r = q[0], h = q[1], e = q[2], d = 2 * r, G = krA(r), M = krU(d) * h, O = 2 * G + M;
      if (t === 'm') return pyIn('Berechne den Umfang und den Mantel.', pyZ('d', 'd = ' + d + ' ' + e, 'h = ' + h + ' ' + e), ['u = ' + krN(krU(d)) + ' ' + e, 'M = ' + krN(M) + ' ' + e + '²'], d + 'm' + h, 'u = 3,14 · ' + d + ' = ' + krZ(krU(d)) + '. M = ' + krZ(krU(d)) + ' · ' + h + ' = ' + krZ(M) + ' ' + e + '².');
      if (t === 'o') return pyIn('Berechne die Oberfläche.', pyZ('r', 'r = ' + r + ' ' + e, 'h = ' + h + ' ' + e), ['G = ' + krN(G) + ' ' + e + '²', 'M = ' + krN(M) + ' ' + e + '²', 'O = ' + krN(O) + ' ' + e + '²'], r + 'o' + h, 'G = 3,14 · ' + r + ' · ' + r + ' = ' + krZ(G) + '. M = 3,14 · ' + d + ' · ' + h + ' = ' + krZ(M) + '. O = 2 · ' + krZ(G) + ' + ' + krZ(M) + ' = ' + krZ(O) + ' ' + e + '².');
      if (t === 'w') { q = one(MO); return { head: S('Mantel oder ganze Oberfläche?'), body: story(q[0]), cols: 1, ans: q[1] ? 'O' : 'M', choices: [{ v: 'M', h: 'Mantel' }, { v: 'O', h: 'ganze Oberfläche' }], why: S(q[1] ? 'Auch oben und unten: Das ist die ganze Oberfläche.' : 'Nur rundherum: Das ist der Mantel.') }; }
      d = one([10, 20, 50]); h = one([10, 12, 20, 30]); M = krU(d) * h; return pyIn(pyT('Ein Papier kommt rundherum um eine Dose: d = ' + d + ' cm, h = ' + h + ' cm. Wie groß ist das Papier?'), '', ['M = ' + krN(M) + ' cm²'], d + 's' + h, 'M = 3,14 · ' + d + ' · ' + h + ' = ' + krZ(M) + ' cm².');
    });
  };

  GEN.pyvzyl = function () {
    return shuffle(['r', 'r', 'r', 'r', 'd', 'd', 'd', 'w', 'w', 'l']).map(function (t) {
      var q = pyRh(), r = q[0], h = q[1], e = q[2], d = 2 * r, G = krA(r), V = G * h, W = 'G = 3,14 · ' + r + ' · ' + r + ' = ' + krZ(G) + '. V = ' + krZ(G) + ' · ' + h + ' = ' + krZ(V) + ' ' + e + '³.';
      if (t === 'r') return pyIn('Berechne das Volumen.', pyZ('r', 'r = ' + r + ' ' + e, 'h = ' + h + ' ' + e), ['G = ' + krN(G) + ' ' + e + '²', 'V = ' + krN(V) + ' ' + e + '³'], r + 'v' + h, W);
      if (t === 'd') return pyIn('Berechne zuerst den Radius, dann das Volumen.', pyZ('d', 'd = ' + d + ' ' + e, 'h = ' + h + ' ' + e), ['r = ' + pyF(r) + ' ' + e, 'G = ' + krN(G) + ' ' + e + '²', 'V = ' + krN(V) + ' ' + e + '³'], d + 'd' + h, 'r = ' + d + ' : 2 = ' + r + '. ' + W);
      if (t === 'w') { r = R(3, 9); d = 2 * r; h = one([2, 5, 10, 12]); var p = r + ' · ' + r + ' · ' + h; return Math.random() < .5 ? tgM('Welche Rechnung passt zum Volumen?', big('r = ' + r + ' cm<br>h = ' + h + ' cm', 'sm'), '3,14 · ' + p, ['3,14 · ' + r + ' · ' + h, '3,14 · ' + d + ' · ' + h], 'Volumen: 3,14 · Radius · Radius · Höhe.') : tgM('Welche Rechnung passt zum Volumen?', big('d = ' + d + ' cm<br>h = ' + h + ' cm', 'sm'), '3,14 · ' + p, ['3,14 · ' + d + ' · ' + d + ' · ' + h, '3,14 · ' + d + ' · ' + h], 'Der Radius ist ' + d + ' : 2 = ' + r + '. Volumen: 3,14 · Radius · Radius · Höhe.'); }
      q = one([['Kochtopf', 10, 15], ['Trinkglas', 3, 10], ['Eimer', 15, 20], ['Tasse', 4, 10], ['Vase', 5, 30], ['Dose', 5, 10]]); V = krA(q[1]) * q[2]; var ja = V >= 100000;
      return { head: S('Passt ein Liter hinein?'), body: story(q[0] + ': r = ' + q[1] + ' cm, h = ' + q[2] + ' cm. Ein Liter sind 1 000 cm³.'), cols: 2, ans: ja ? 'j' : 'n', choices: [{ v: 'j', h: 'ja' }, { v: 'n', h: 'nein' }], why: S('V = 3,14 · ' + q[1] + ' · ' + q[1] + ' · ' + q[2] + ' = ' + krZ(V) + ' cm³. Das ist ' + (ja ? 'mehr' : 'weniger') + ' als 1 000 cm³.') };
    });
  };

  GEN.pysach = function () {
    var OV = [['Ein Geschenk wird in Papier eingepackt.', 'O'], ['Ein Becken wird mit Wasser gefüllt.', 'V'], ['Eine Säule wird angestrichen.', 'O'], ['In einen Sandkasten kommt Sand.', 'V'], ['Ein Zelt wird aus Stoff genäht.', 'O'], ['Eine Kerze wird aus Wachs gegossen.', 'V'], ['Eine Kiste wird bemalt.', 'O'], ['In eine Tonne läuft Regenwasser.', 'V'], ['Eine Schachtel wird aus Pappe gebaut.', 'O'], ['In ein Hochbeet kommt Erde.', 'V']];
    var FO = [['Volumen eines Prismas', 'G · h', ['u · h', '2 · G + M']], ['Mantel eines Prismas', 'u · h', ['G · h', '2 · G + M']], ['Oberfläche eines Prismas', '2 · G + M', ['G · h', 'u · h']], ['Grundfläche eines Zylinders', 'π · r · r', ['π · d', 'π · d · h']], ['Mantel eines Zylinders', 'π · d · h', ['π · r · r', 'π · d']], ['Volumen eines Zylinders', 'π · r · r · h', ['π · d · h', 'π · r · r']]];
    var P = [
      function () { var a = R(2, 9), b = R(1, 2), h = 1; return ['Ein Hochbeet ist ' + a + ' m lang, ' + b + ' m breit und ' + h + ' m hoch. Wie viel Erde passt hinein?', a * b * h, 'm³', 'Volumen: ' + a + ' · ' + b + ' · ' + h + ' = ' + a * b * h + ' m³.']; },
      function () { var a = 10 * R(3, 8), b = 10 * R(2, 4), h = 10 * R(2, 4), v = a * b * h / 1000; return ['Ein Aquarium ist ' + a + ' cm lang, ' + b + ' cm breit und ' + h + ' cm hoch. Wie viele Liter passen hinein?', v, 'Liter', a + ' · ' + b + ' · ' + h + ' = ' + fmt(1000 * v) + ' cm³. 1 000 cm³ sind ein Liter. Also ' + v + ' Liter.']; },
      function () { var g = R(20, 90), m = 10 * R(10, 50); return ['Ein Karton hat G = ' + g + ' cm² und M = ' + m + ' cm². Wie viel Pappe braucht man?', 2 * g + m, 'cm²', 'Oberfläche: 2 · ' + g + ' + ' + m + ' = ' + (2 * g + m) + ' cm².']; },
      function () { var b = 2 * R(1, 2), h = R(1, 2), l = R(2, 5); return ['Ein Zelt ist vorn ein Dreieck: ' + b + ' m breit und ' + h + ' m hoch. Es ist ' + l + ' m lang. Wie viel Luft ist im Zelt?', b * h / 2 * l, 'm³', 'G = ' + b + ' · ' + h + ' : 2 = ' + b * h / 2 + '. V = ' + b * h / 2 + ' · ' + l + ' = ' + b * h / 2 * l + ' m³.']; }];
    var Z = [
      function () { var r = one([3, 4, 5]), h = 10; return ['Eine Regentonne hat r = ' + r + ' dm und h = ' + h + ' dm. Wie viele Liter passen hinein? 1 dm³ ist ein Liter.', 'V', krA(r) * h, 'Liter', '3,14 · ' + r + ' · ' + r + ' · ' + h + ' = ' + krZ(krA(r) * h) + '.']; },
      function () { var d = one([6, 8, 10]), h = one([10, 20]); return ['Mila beklebt eine Dose rundherum mit Papier: d = ' + d + ' cm, h = ' + h + ' cm. Wie viel Papier braucht sie?', 'M', krU(d) * h, 'cm²', 'Mantel: 3,14 · ' + d + ' · ' + h + ' = ' + krZ(krU(d) * h) + '.']; },
      function () { var r = one([2, 4, 5, 10]), h = one([1, 2]); if (r === 5) h = 2; return ['Ein rundes Becken hat r = ' + r + ' m und ist ' + h + ' m tief. Wie viel Wasser passt hinein?', 'V', krA(r) * h, 'm³', '3,14 · ' + r + ' · ' + r + ' · ' + h + ' = ' + krZ(krA(r) * h) + '.']; }];
    return shuffle(['e', 'e', 'e', 'f', 'f', 'p', 'p', 'p', 'z', 'z']).map(function (t) {
      var q;
      if (t === 'e') { q = one(OV); return { head: S('Brauchst du die Oberfläche oder das Volumen?'), body: story(q[0]), cols: 1, ans: q[1], choices: [{ v: 'O', h: 'Oberfläche' }, { v: 'V', h: 'Volumen' }], why: S(q[1] === 'V' ? 'Etwas kommt hinein. Das ist das Volumen.' : 'Etwas kommt außen drauf oder herum. Das ist die Oberfläche.') }; }
      if (t === 'f') { q = one(FO); return tgM('Welche Formel passt?', big(q[0], 'sm'), q[1], q[2], q[0] + ': ' + q[1] + '.'); }
      if (t === 'p') { q = one(P)(); return zuAsk(pyT(q[0]), '', q[1], q[2], q[3]); }
      q = one(Z)(); return pyIn(pyT(q[0]), '', [q[1] + ' = ' + krN(q[2]) + ' ' + q[3]], q[0], q[4]);
    });
  };
  TIP.pykoerper = S('Suche zwei gleiche Flächen, die sich gegenüberliegen. Vielecke: Prisma. Kreise: Zylinder.');
  TIP.pynetze = S('Der Mantel ist so lang wie der Umfang der Grundfläche und so breit wie die Höhe h.');
  TIP.pyoprisma = S('G ist die Grundfläche. M = u · h. O = 2 · G + M.');
  TIP.pyvprisma = S('V = G · h. 1 Liter = 1 000 cm³ und 1 m³ = 1 000 Liter.');
  TIP.pyozyl = S('G = 3,14 · r · r. M = 3,14 · d · h. O = 2 · G + M.');
  TIP.pyvzyl = S('V = 3,14 · r · r · h. Ist der Durchmesser gegeben? Teile zuerst durch 2.');
  TIP.pysach = S('Etwas kommt hinein: Volumen. Etwas kommt außen drauf: Oberfläche.');

  // ============================================================ Zufall und Wahrscheinlichkeit (Jahrgang 8, lernzieldifferent, 29.12.2026)
  // Bilder: zwR = Glücksrad, zwG = Glas mit Kugeln, zwW = Würfel, zwM = Münze, zwS = Strichliste, zwB = Baumdiagramm mit zwei Stufen. Farben: r rot, b blau, g gelb, n grün, w weiß.
  var ZWF = { r: '#e8998d', b: '#8fb4f3', g: '#f9dc87', n: '#a9cf9f', w: '#ffffff' }, ZWN = { r: 'rot', b: 'blau', g: 'gelb', n: 'grün' }, ZWE = { r: 'rote', b: 'blaue', g: 'gelbe', n: 'grüne' };
  function zwSv(w, h, s, mw) { return '<svg class="gsv" viewBox="0 0 ' + f1(w) + ' ' + f1(h) + '" style="max-width:' + (mw || Math.round(w)) + 'px;margin:0 auto;letter-spacing:0">' + s + '</svg>'; }
  function zwRep(o) { return Object.keys(o).map(function (k) { return new Array(o[k] + 1).join(k); }).join(''); }   // {r: 2, b: 1} → 'rrb'
  function zwRi(f, z, cx, cy, r) {   // Glücksrad als SVG-Inhalt
    var n = f.length, s = '', i, P = function (w, q) { return [cx + q * Math.sin(w), cy - q * Math.cos(w)]; };
    for (i = 0; i < n; i++) {
      var a = 2 * Math.PI * i / n, b = 2 * Math.PI * (i + 1) / n, p = P(a, r), q = P(b, r), m = P((a + b) / 2, r * .7);
      s += '<path class="zwf-' + f[i] + '" d="M' + f1(cx) + ' ' + f1(cy) + 'L' + f1(p[0]) + ' ' + f1(p[1]) + 'A' + r + ' ' + r + ' 0 ' + (b - a > Math.PI + .001 ? 1 : 0) + ' 1 ' + f1(q[0]) + ' ' + f1(q[1]) + 'z" fill="' + ZWF[f[i]] + '" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>';
      if (z) s += tx(m[0], m[1] + 8, String(z[i]), n > 8 ? 20 : 24, INK, 700);
    }
    return s + '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="none" stroke="' + INK + '" stroke-width="4"/><circle cx="' + cx + '" cy="' + cy + '" r="7" fill="' + INK + '"/><path d="M' + (cx - 12) + ' ' + (cy - r - 24) + 'h24l-12 30z" fill="' + INK + '"/>';
  }
  function zwR(f, z) { return zwSv(210, 232, zwRi(f, z, 105, 126, 100)); }
  function zwG(k, z) {
    var n = k.length, d = 42, je = n > 9 ? 5 : n > 4 ? Math.max(3, Math.ceil(n / 2)) : 3, B = je * d + 16, H = Math.ceil(n / je) * d + 40, s = '<path d="M4 6V' + (H - 18) + 'q0 16 16 16h' + (B - 32) + 'q16 0 16 -16V6" fill="#f7f7f7" stroke="' + INK + '" stroke-width="4"/>' + ln(0, 6, B + 8, 6, INK, 6);
    for (var i = 0; i < n; i++) { var q = Math.floor(i / je), m = Math.min(je, n - q * je), x = 4 + B / 2 + (i % je - (m - 1) / 2) * d, y = H - 8 - d / 2 - q * d; s += '<circle class="zwf-' + k[i] + '" cx="' + f1(x) + '" cy="' + f1(y) + '" r="' + (d / 2 - 2) + '" fill="' + ZWF[k[i]] + '" stroke="' + INK + '" stroke-width="3"/>' + (z ? tx(x, y + 7, String(z[i]), 19, INK, 700) : ''); }
    return zwSv(B + 8, H, s);
  }
  function zwW(z) {
    var A = { 1: [[1, 1]], 2: [[0, 0], [2, 2]], 3: [[0, 0], [1, 1], [2, 2]], 4: [[0, 0], [0, 2], [2, 0], [2, 2]], 5: [[0, 0], [0, 2], [2, 0], [2, 2], [1, 1]], 6: [[0, 0], [0, 1], [0, 2], [2, 0], [2, 1], [2, 2]] };
    return zwSv(124, 124, '<rect x="3" y="3" width="118" height="118" rx="20" fill="#fff" stroke="' + INK + '" stroke-width="5"/>' + A[z].map(function (p) { return '<circle cx="' + (32 + 30 * p[0]) + '" cy="' + (32 + 30 * p[1]) + '" r="10.5" fill="' + INK + '"/>'; }).join(''));
  }
  function zwM(t) { return zwSv(130, 130, '<circle cx="65" cy="65" r="61" fill="#ececec" stroke="' + INK + '" stroke-width="4"/><circle cx="65" cy="65" r="51" fill="none" stroke="' + INK + '" stroke-width="2"/>' + tx(65, 74, t, 27, INK, 700)); }
  function zwS(n) {
    var s = '', x = 6, i; for (i = 1; i <= n; i++) if (i % 5) { s += ln(x, 6, x, 62, INK, 5); x += 14; } else { s += ln(x - 61, 53, x - 5, 15, INK, 5); x += 12; }
    return zwSv(x + 4, 68, s);
  }
  function zwFs(x, y, z, n) { return z === '?' ? '<rect x="' + (x - 18) + '" y="' + (y - 25) + '" width="36" height="50" rx="8" fill="#fff" stroke="#d9480f" stroke-width="3"/>' + tx(x, y + 10, '?', 28, '#d9480f', 800) : tx(x, y - 6, String(z), 23, INK, 700) + ln(x - 14, y, x + 14, y, INK, 2.5) + tx(x, y + 22, String(n), 23, INK, 700); }
  function zwB(z, n, L, weg, fr) {   // z von n für den linken Ast; L = zwei Buchstaben; weg = [erste, zweite] markiert; fr = gefragter Ast ('0', '1', '00' …)
    var X = [120, 340], Y = [16, 118, 226], s = '', a = '', w = [z, n - z];
    var ast = function (x0, y0, x1, y1, i, id, an) {
      var l = Math.sqrt((x1 - x0) * (x1 - x0) + (y1 - y0) * (y1 - y0)), xe = x1 - (x1 - x0) / l * 20, ye = y1 - (y1 - y0) / l * 20, mx = (x0 + xe) / 2, my = (y0 + ye) / 2, t = y0 < 50;
      s += ln(x0, y0, xe, ye, an ? '#d9480f' : INK, an ? 7 : 3.5); a += zwFs(mx + (x1 < x0 ? -1 : 1) * (t ? 36 : 32), my - (t ? 10 : 4), fr === id ? '?' : w[i], n);
    };
    var kn = function (x, y, t, an) { return '<circle cx="' + x + '" cy="' + y + '" r="20" fill="' + (an ? '#fde3d3' : '#fff') + '" stroke="' + INK + '" stroke-width="3.5"/>' + tx(x, y + 8, t, 23, INK, 700); }, k = '';
    for (var i = 0; i < 2; i++) {
      var on = weg && weg[0] === i; ast(230, Y[0], X[i], Y[1], i, String(i), on); k += kn(X[i], Y[1], L[i], on);
      for (var j = 0; j < 2; j++) { var x = X[i] + (j ? 52 : -52), o2 = on && weg[1] === j; ast(X[i] + (j ? 9 : -9), Y[1] + 18, x, Y[2], j, '' + i + j, o2); k += kn(x, Y[2], L[j], o2); }
    }
    return zwSv(460, 250, s + a + k + '<circle cx="230" cy="16" r="6" fill="' + INK + '"/>');
  }
  function zwIn(head, bild, zl, ans, why) { return { kind: 'inp', head: S(head), body: (bild ? zuG(bild) : '') + tgC(zl), ans: ans, why: why }; }
  function zwC(head, body, ans, ch, why, cols) { return { head: S(head), body: body, cols: cols || 1, ans: ans, choices: ch.map(function (c) { return { v: c[0], h: c[1] }; }), why: why }; }
  function zwSmu(head, body, a, why) { return zwC(head, body, a, ['sicher', 'möglich', 'unmöglich'].map(function (z) { return [z, '<span style="font-size:min(1em,4.3vw)">' + z + '</span>']; }), why, 3); }
  function zwK(max) { var c = shuffle(['r', 'b', 'g', 'n']).slice(0, 2), n = one([4, 5, 6, 7, 8, 10].filter(function (v) { return v <= (max || 10); })), a = R(1, n - 1), o = {}; o[c[0]] = a; o[c[1]] = n - a; return { c: c, n: n, a: a, f: zwRep(o) }; }
  // Bedingungen für Zahlen: [Text, Prüfung]
  function zwBed(n) {
    var k = R(2, n - 1), g = R(1, n - 1);
    return one([['eine gerade Zahl', function (x) { return x % 2 === 0; }], ['eine ungerade Zahl', function (x) { return x % 2 === 1; }], ['kleiner als ' + k, function (x) { return x < k; }], ['größer als ' + g, function (x) { return x > g; }], ['höchstens ' + g, function (x) { return x <= g; }], ['mindestens ' + k, function (x) { return x >= k; }], ['eine ' + k, function (x) { return x === k; }]]);
  }
  function zwL(n, p) { var o = [], i; for (i = 1; i <= n; i++) if (p(i)) o.push(i); return o; }
  function zwU(n) { var o = []; for (var i = 1; i <= n; i++) o.push(i); return o; }
  function zwUnd(o) { return o.length < 2 ? o.join('') : o.slice(0, -1).join(', ') + ' und ' + o[o.length - 1]; }

  GEN.zwzufall = function () {
    var W = [['Du würfelst eine 7.', 'unmöglich', 'Auf dem Würfel stehen nur die Zahlen 1 bis 6.'], ['Du würfelst eine Zahl kleiner als 7.', 'sicher', 'Alle Zahlen auf dem Würfel sind kleiner als 7.'], ['Du würfelst eine 3.', 'möglich', 'Die 3 kann kommen, sie muss aber nicht.'], ['Du würfelst eine gerade Zahl.', 'möglich', '2, 4 und 6 können kommen, aber auch 1, 3 und 5.'], ['Du würfelst eine 0.', 'unmöglich', 'Auf dem Würfel steht keine 0.'], ['Beim Münzwurf kommt Kopf.', 'möglich', 'Es kann auch Zahl kommen.'], ['Beim Münzwurf kommt Kopf oder Zahl.', 'sicher', 'Andere Ergebnisse gibt es nicht.'], ['Nach Freitag kommt Samstag.', 'sicher', 'Das ist immer so.'], ['Morgen scheint in Lauterbach die Sonne.', 'möglich', 'Das kann passieren, muss aber nicht.'], ['Der Februar hat 31 Tage.', 'unmöglich', 'Der Februar hat 28 oder 29 Tage.']];
    var Z = [['Du ziehst ein Los.', 'ja'], ['Du schaltest das Licht ein.', 'nein'], ['Du wirfst eine Münze.', 'ja'], ['Du drehst ein Glücksrad.', 'ja'], ['Du rechnest 3 + 4.', 'nein'], ['Du ziehst eine Karte aus einem gemischten Stapel.', 'ja'], ['Du liest die Uhr ab.', 'nein'], ['Du würfelst.', 'ja'], ['Du lässt einen Stein los. Er fällt nach unten.', 'nein']];
    W = shuffle(W); Z = shuffle(Z);
    return shuffle(['w', 'w', 'w', 'z', 'z', 'g', 'g', 'g', 'r', 'r']).map(function (t) {
      var q;
      if (t === 'w') { q = W.pop(); return zwSmu('Sicher, möglich oder unmöglich?', story(q[0]), q[1], S(q[2])); }
      if (t === 'z') { q = Z.pop(); return zwC('Ist das ein Zufallsversuch?', story(q[0]), q[1], [['ja', 'ja'], ['nein', 'nein']], S(q[1] === 'ja' ? 'Du kennst alle Ergebnisse. Aber du weißt vorher nicht, welches kommt.' : 'Du weißt das Ergebnis vorher. Das ist kein Zufall.'), 2); }
      if (t === 'g') { var a = one(['sicher', 'möglich', 'unmöglich']), k = zwK(8), c = k.c[0]; if (a === 'sicher') k.f = k.f.replace(/./g, c); if (a === 'unmöglich') c = one(['r', 'b', 'g', 'n'].filter(function (v) { return k.c.indexOf(v) < 0; })); return zwSmu('Du ziehst eine ' + ZWE[c] + ' Kugel. Sicher, möglich oder unmöglich?', zuG(zwG(k.f)), a, S(a === 'sicher' ? 'Alle Kugeln sind ' + ZWN[c] + '.' : a === 'möglich' ? 'Es gibt ' + ZWE[c] + ' Kugeln, aber auch andere.' : 'Im Glas ist keine ' + ZWE[c] + ' Kugel.')); }
      var n = one([4, 5, 6, 8]), r = n % 2 === 0 && Math.random() < .35 ? n / 2 : R(1, n - 1), b = n - r;
      return zwC('Welche Farbe ist wahrscheinlicher?', zuG(zwR(zwRep({ r: r, b: b }))), r > b ? 'rot' : b > r ? 'blau' : 'gleich', [['rot', 'Rot'], ['blau', 'Blau'], ['gleich', 'beide gleich']], S('Rot: ' + r + ', Blau: ' + b + '. ' + (r === b ? 'Beide Farben haben gleich viele Felder.' : 'Mehr Felder heißt: wahrscheinlicher.')), 3);
    });
  };

  GEN.zwergebnisse = function () {
    var RF = [['Beim Münzwurf gibt es zwei mögliche Ergebnisse.', 'r', 'Kopf und Zahl.'], ['Beim Würfeln gibt es fünf mögliche Ergebnisse.', 'f', 'Es sind sechs: 1, 2, 3, 4, 5 und 6.'], ['Beim Würfeln passen zu „gerade Zahl“ drei Ergebnisse.', 'r', '2, 4 und 6 passen.'], ['Höchstens 3 heißt: 1, 2 oder 3.', 'r', 'Höchstens 3 heißt: 3 oder weniger.'], ['Mindestens 5 heißt beim Würfel: nur die 6.', 'f', 'Mindestens 5 heißt: 5 oder mehr. Also 5 und 6.'], ['Zu „größer als 4“ gehört beim Würfel auch die 4.', 'f', '4 ist nicht größer als 4. Es passen 5 und 6.']];
    RF = shuffle(RF);
    return shuffle(['m', 'm', 'm', 'p', 'p', 'p', 'l', 'l', 'l', 'r']).map(function (t) {
      var n, b, L, q;
      if (t === 'm') {
        q = one(['m', 'w', 'r', 'r', 'g']); var an, bild, wh;
        if (q === 'm') { an = 2; bild = zwM(one(['Kopf', 'Zahl'])); wh = 'Eine Münze hat zwei Seiten: Kopf und Zahl.'; }
        else if (q === 'w') { an = 6; bild = zwW(6); wh = 'Es gibt sechs Ergebnisse: 1, 2, 3, 4, 5 und 6.'; }
        else if (q === 'r') { an = one([3, 4, 5, 6, 8, 10, 12]); var bu = an <= 8 && Math.random() < .5; bild = zwR(new Array(an + 1).join('w'), bu ? 'ABCDEFGH'.slice(0, an).split('') : zwU(an)); wh = 'Auf dem Glücksrad sind ' + an + ' verschiedene Felder.'; }
        else { an = one([4, 5, 6, 8, 10]); bild = zwG(new Array(an + 1).join('w'), zwU(an)); wh = 'Im Glas sind ' + an + ' verschiedene Kugeln.'; }
        return zuAsk('Wie viele Ergebnisse sind möglich?', zuG(bild), an, an === 1 ? 'Ergebnis' : 'Ergebnisse', wh);
      }
      if (t === 'r') { q = RF.pop(); return rfItem(q[0], q[1], q[2]); }
      n = Math.random() < .5 ? 6 : one([8, 10]); do { b = zwBed(n); L = zwL(n, b[1]); } while (!L.length || t === 'l' && (L.length < 2 || L.length > n - 1));
      var B = n === 6 ? zwW(6) : zwR(new Array(n + 1).join('w'), zwU(n)), V = n === 6 ? 'Du würfelst einmal' : 'Du drehst einmal';
      if (t === 'p') return zuAsk(V + '. Wie viele Ergebnisse passen zu „' + b[0] + '“?', zuG(B), L.length, '', 'Es ' + (L.length === 1 ? 'passt nur ' + L[0] : 'passen ' + zwUnd(L)) + '. Anzahl: ' + L.length + '.');
      var F = [zwU(n).filter(function (x) { return !b[1](x); }), L.slice(1), L.slice(0, -1), L.concat(L[L.length - 1] < n ? [L[L.length - 1] + 1] : [])].filter(function (o) { return o.length && o.join() !== L.join(); }).map(function (o) { return o.join(', '); });
      F = shuffle(uniq(F)).slice(0, 2);
      return tgM(V + '. Welche Ergebnisse passen zu „' + b[0] + '“?', zuG(B), L.join(', '), F, 'Es passen ' + zwUnd(L) + '.');
    });
  };

  function zwP(k) { return 'P(' + k + ') = '; }
  GEN.zwbruch = function () {
    var ggt = function (a, b) { return b ? ggt(b, a % b) : a; };
    return shuffle(['r', 'r', 'g', 'g', 'g', 'w', 'w', 'k', 'k', 't']).map(function (t) {
      var k = zwK(), i = one([0, 1]), a = i ? k.n - k.a : k.a, c = k.c[i], b, L;
      if (t === 'r' || t === 'g') return zwIn('Wie groß ist die Wahrscheinlichkeit für ' + ZWN[c].charAt(0).toUpperCase() + ZWN[c].slice(1) + '?', t === 'r' ? zwR(k.f) : zwG(k.f), [zwP(ZWN[c]) + FXK(a, k.n)], k.f + t + c, S((t === 'r' ? 'Felder' : 'Kugeln') + ' insgesamt: ' + k.n + '. Davon ' + ZWN[c] + ': ' + a + '. ') + zwP(ZWN[c]) + FR(a, k.n) + '.');
      if (t === 'w') { do { b = zwBed(6); L = zwL(6, b[1]); } while (!L.length || L.length > 5); return zwIn('Du würfelst einmal. Wie groß ist die Wahrscheinlichkeit?', zwW(6), [b[0].charAt(0).toUpperCase() + b[0].slice(1), 'P = ' + FXK(L.length, 6)], b[0], S((L.length === 1 ? 'Es passt nur ' + L[0] : 'Es passen ' + zwUnd(L)) + '. ') + 'P = ' + FR(L.length, 6) + '.'); }
      if (t === 'k') { var z, n, f; do { n = one([2, 3, 4, 5]); z = R(1, n - 1); f = R(2, 5); } while (ggt(z, n) > 1 || n * f > 20); return zwIn('Kürze den Bruch so weit wie möglich.', '', [FR(z * f, n * f) + ' = ' + FX(z, n)], z * f + '/' + n * f, S('Teile Zähler und Nenner durch ' + f + '. ') + FR(z * f, n * f) + ' = ' + FR(z, n) + '.'); }
      var m = one([10, 20, 25, 50]), g = R(1, 9), q = one([['In einer Trommel sind ' + m + ' Lose. ' + (g === 1 ? 'Ein Los gewinnt.' : ZWB[g].charAt(0).toUpperCase() + ZWB[g].slice(1) + ' Lose gewinnen.') + ' Wie groß ist die Wahrscheinlichkeit für einen Gewinn?', g, m], ['In einem Kartenspiel sind 32 Karten. Vier davon sind Asse. Wie groß ist die Wahrscheinlichkeit für ein Ass?', 4, 32], ['In der Lerngruppe sind 14 Mädchen und 16 Jungen. Ein Name wird gezogen. Wie groß ist die Wahrscheinlichkeit für ein Mädchen?', 14, 30]]);
      return zwIn(q[0], '', ['P = ' + FXK(q[1], q[2])], q[0], S('Passende: ' + q[1] + '. Insgesamt: ' + q[2] + '. ') + 'P = ' + FR(q[1], q[2]) + '.');
    });
  };

  var ZWD = [[1, 2], [1, 4], [3, 4], [1, 5], [2, 5], [3, 5], [4, 5], [1, 10], [3, 10], [7, 10], [9, 10], [3, 20], [7, 20], [11, 20], [3, 25], [6, 25], [12, 25]];   // alle ab 0,1
  function zwH(b) { return b[0] * 100 / b[1]; }   // Hundertstel
  GEN.zwprozent = function () {
    return shuffle(['d', 'd', 'p', 'p', 'b', 'b', 'v', 'v', 'v', 'r']).map(function (t) {
      var b = one(ZWD), h = zwH(b), x, y;
      if (t === 'd') return zwIn('Schreibe den Bruch als Dezimalzahl.', '', [FR(b[0], b[1]) + ' = ' + krN(h)], b.join('/'), b[0] + ' : ' + b[1] + ' = ' + krZ(h));
      if (t === 'p') { if (Math.random() < .3) h = R(1, 9); return zwIn('Schreibe die Dezimalzahl in Prozent.', '', [krZ(h) + ' = ' + nin(h, 'sm') + ' %'], 'p' + h, krZ(h) + ' · 100 = ' + h); }
      if (t === 'b') return zwIn('Schreibe den Bruch als Dezimalzahl und in Prozent.', '', [FR(b[0], b[1]) + ' = ' + krN(h), krZ(h).replace(/.*/, '= ') + nin(h, 'sm') + ' %'], 'b' + b.join('/'), b[0] + ' : ' + b[1] + ' = ' + krZ(h) + '. ' + krZ(h) + ' · 100 = ' + h + '.');
      if (t === 'r') { do { x = one([[1, 2], [1, 4], [3, 4], [1, 5], [2, 5], [3, 5], [3, 10], [7, 10], [4, 10], [6, 10]]); y = one([[1, 2], [1, 4], [3, 4], [1, 5], [2, 5], [3, 5], [3, 10], [7, 10], [4, 10], [6, 10]]); } while (zwH(x) === zwH(y)); var g = function (q) { return zwRep({ r: q[0], b: q[1] - q[0] }); }; return zwC('Rot gewinnt. Welches Glücksrad ist besser für dich?', zuG(zwSv(470, 268, zwRi(g(x), 0, 110, 162, 98) + zwRi(g(y), 0, 360, 162, 98) + tx(16, 60, 'A', 34, INK, 800) + tx(266, 60, 'B', 34, INK, 800))), zwH(x) > zwH(y) ? 'A' : 'B', [['A', 'A'], ['B', 'B']], S('A: ' + zwH(x) + ' %, B: ' + zwH(y) + ' %.'), 2); }
      var F = [function (q) { return FR(q[0], q[1]); }, function (q) { return krZ(zwH(q)); }, function (q) { return zwH(q) + ' %'; }], i = R(0, 2), j = (i + R(1, 2)) % 3; y = Math.random() < .3 ? b : one(ZWD); var k = zwH(y);
      return zwC('Vergleiche. Welches Zeichen passt?', big(F[i](b) + ' <span style="display:inline-block;min-width:1.4em;text-align:center">?</span> ' + F[j](y), 'sm'), h < k ? 'k' : h > k ? 'g' : 'e', [['k', '&lt;'], ['e', '='], ['g', '&gt;']], S('Wandle beide in Prozent um: ' + h + ' % und ' + k + ' %.'), 3);
    });
  };

  GEN.zwhaeufigkeit = function () {
    var RF = shuffle([['Bei 1 000 Würfen kommt genau 500-mal Kopf.', 'f', 'Es sind nur ungefähr 500.'], ['Nach fünfmal Kopf kommt sicher Zahl.', 'f', 'Die Münze hat kein Gedächtnis.'], ['Bei wenigen Versuchen kann die relative Häufigkeit stark abweichen.', 'r', 'Je mehr Versuche, desto näher liegt sie meistens an der Wahrscheinlichkeit.'], ['Die relative Häufigkeit kennst du erst nach dem Ausprobieren.', 'r', 'Die Wahrscheinlichkeit kannst du vorher berechnen.']]);
    return shuffle(['s', 's', 'r', 'r', 'r', 'k', 'v', 'v', 'v', 'f']).map(function (t) {
      var n, a, q;
      if (t === 's') { n = R(6, 24); return zuAsk('Wie viele Striche sind es?', zuG(zwS(n)), n, '', 'Bündel mit fünf Strichen: ' + Math.floor(n / 5) + (n % 5 ? '. Dazu ' + n % 5 : '') + '. Zusammen: ' + n + '.'); }
      if (t === 'f') { q = RF.pop(); return rfItem(q[0], q[1], q[2]); }
      if (t === 'r' || t === 'k') {
        if (t === 'k') { n = one([10, 20]); a = R(3, n === 10 ? 8 : 15); } else { n = one([10, 20, 25, 50, 100, 200]); a = n === 200 ? 2 * R(20, 90) : R(Math.ceil(n / 10), n - 1); }
        var h = a * 100 / n, w = a + ' : ' + n + ' = ' + krZ(h) + '. ' + krZ(h) + ' · 100 = ' + h + '.';
        return zwIn(t === 'k' ? 'Du wirfst eine Münze ' + n + '-mal. So oft kam Kopf. Berechne die relative Häufigkeit.' : 'Berechne die relative Häufigkeit.', t === 'k' ? zwS(a) : '', t === 'k' ? [nin(a, 'sm') + ' : ' + n + ' = ' + krN(h), '= ' + nin(h, 'sm') + ' %'] : ['Versuche: ' + n, 'Anzahl: ' + a, a + ' : ' + n + ' = ' + krN(h), '= ' + nin(h, 'sm') + ' %'], a + 'h' + n + t, w);
      }
      q = one([function () { n = one([20, 40, 60, 100, 200]); return ['Du wirfst eine Münze ' + n + '-mal. Wie oft kommt ungefähr Kopf?', n / 2, 'Die Wahrscheinlichkeit ist ein Halb. ' + n + ' : 2 = ' + n / 2 + '.']; },
        function () { n = one([12, 30, 60, 120, 300]); return ['Du würfelst ' + n + '-mal. Wie oft kommt ungefähr die Sechs?', n / 6, 'Die Wahrscheinlichkeit ist ein Sechstel. ' + n + ' : 6 = ' + n / 6 + '.']; },
        function () { var p = one([10, 20, 25, 30, 50]); n = one([20, 40, 100, 200]); return ['Bei einem Glücksrad gilt: P(rot) = ' + p + ' %. Du drehst ' + n + '-mal. Wie oft kommt ungefähr Rot?', p * n / 100, krZ(p) + ' · ' + n + ' = ' + p * n / 100 + '.']; }])();
      return zuAsk(q[0], '', q[1], '-mal', q[2]);
    });
  };

  GEN.zwbaum = function () {
    var P = [[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [2, 5], [3, 5], [1, 5], [4, 5], [1, 6], [5, 6], [3, 10], [7, 10]], N = ['R', 'B'];
    return shuffle(['a', 'a', 'e', 'e', 'm', 'm', 'p', 'p', 'p', 't']).map(function (t) {
      var p = one(P), z = p[0], n = p[1], w = [z, n - z], i = R(0, 1), j = R(0, 1), pf = 'P(' + N[i] + ', ' + N[j] + ') = ', erg = FR(w[i], n) + ' · ' + FR(w[j], n) + ' = ' + FR(w[i] * w[j], n * n);
      if (t === 'a') { var id = one(['0', '1', '00', '01', '10', '11']), k = +id.slice(-1); return zwIn('Welche Wahrscheinlichkeit fehlt?', zwB(z, n, N, null, id), ['? = ' + FXK(w[k], n)], n + 'a' + z + id, S(id.length > 1 ? 'Beide Stufen sind gleich. ' : 'Die Brüche an zwei Ästen ergeben zusammen 1. ') + 'P(' + N[k] + ') = ' + FR(w[k], n) + '.'); }
      if (t === 'e') return tgM('Welches Ergebnis gehört zum markierten Pfad?', zuG(zwB(z, n, N, [i, j])), N[i] + ', ' + N[j], shuffle(['R, R', 'R, B', 'B, R', 'B, B'].filter(function (v) { return v !== N[i] + ', ' + N[j]; })).slice(0, 2), 'Lies von oben nach unten: erst ' + N[i] + ', dann ' + N[j] + '.', 3);
      if (t === 'm') return zwIn('Multipliziere die Brüche.', '', [FR(w[i], n) + ' · ' + FR(w[j], n) + ' = ' + FXK(w[i] * w[j], n * n)], 'm' + z + n + i + j, S('Zähler mal Zähler und Nenner mal Nenner. ') + erg + '.');
      if (t === 'p') return zwIn('Berechne die Wahrscheinlichkeit für den markierten Pfad.', zwB(z, n, N, [i, j]), [pf + FXK(w[i] * w[j], n * n)], 'p' + z + n + i + j, pf + erg + '.');
      var q = one([['Du wirfst eine Münze zweimal. Wie groß ist die Wahrscheinlichkeit für zweimal Kopf?', 1, 2], ['Du würfelst zweimal. Wie groß ist die Wahrscheinlichkeit für zweimal Sechs?', 1, 6], ['Im Glas sind drei rote und zwei blaue Kugeln. Du ziehst eine Kugel, legst sie zurück und ziehst noch einmal. Wie groß ist die Wahrscheinlichkeit für zweimal Rot?', 3, 5], ['Bei einem Glücksrad sind drei von zehn Feldern rot. Du drehst zweimal. Wie groß ist die Wahrscheinlichkeit für zweimal Rot?', 3, 10]]);
      return zwIn(q[0], '', ['P = ' + FXK(q[1], q[2]) + ' · ' + FXK(q[1], q[2]) + ' = ' + FXK(q[1] * q[1], q[2] * q[2])], q[0], 'P = ' + FR(q[1], q[2]) + ' · ' + FR(q[1], q[2]) + ' = ' + FR(q[1] * q[1], q[2] * q[2]) + '.');
    });
  };
  TIP.zwzufall = S('Sicher: Es passiert immer. Unmöglich: Es passiert nie. Möglich: Es kann passieren.');
  TIP.zwergebnisse = S('Höchstens 4 heißt: 4 oder weniger. Mindestens 4 heißt: 4 oder mehr.');
  TIP.zwbruch = S('Unten steht die Anzahl aller Ergebnisse. Oben steht die Anzahl der passenden Ergebnisse.');
  TIP.zwprozent = S('Rechne Zähler geteilt durch Nenner. Das ist die Dezimalzahl. Mal 100 sind es Prozent.');
  TIP.zwhaeufigkeit = S('Relative Häufigkeit: Anzahl geteilt durch Versuche. Vorhersage: Wahrscheinlichkeit mal Versuche.');
  TIP.zwbaum = S('Multipliziere die Brüche auf dem Pfad: Zähler mal Zähler, Nenner mal Nenner.');

  // ============================================================ Potenzen und Wurzeln (Jahrgang 10, lernzieldifferent, 29.12.2026)
  // pwH = Potenz (10⁵), pwX = Potenz mit Feld im Exponenten, pwW = Wurzel, pwQ = Quadrat aus Kästchen, pwF = Quadrat mit Fläche, pwZ = kleine Zahl ausgeschrieben, pwG = 4,5 · 10⁶
  function pwH(a, e) { return '<span style="white-space:nowrap">' + (typeof a === 'number' ? fmt(a) : a) + '<sup style="font-size:.64em;line-height:0;margin-left:.06em">' + String(e).replace('-', '−') + '</sup></span>'; }
  function pwX(a, e) { return '<span style="white-space:nowrap">' + a + '<sup style="font-size:.72em;line-height:1.1;vertical-align:.62em;margin-left:.14em">' + nin(e, 'sm') + '</sup></span>'; }
  function pwW(x) { return '<span class="pww" style="display:inline-block;position:relative;padding-left:.62em;line-height:1.15;white-space:nowrap"><svg viewBox="0 0 6.2 13" preserveAspectRatio="none" style="position:absolute;left:0;top:0;height:100%;width:.65em"><path d="M.4 7.6L1.6 6.8L3.6 12.2L6.2 .45" fill="none" stroke="currentColor" stroke-width=".95" stroke-linejoin="round" stroke-linecap="round"/></svg><span style="display:inline-block;border-top:.075em solid currentColor;padding:.1em .12em 0 .08em">' + fmt(x) + '</span></span>'; }
  function pwQ(n) { var k = 26, s = n * k, h = '<rect x="3" y="3" width="' + s + '" height="' + s + '" fill="#cfe0fb"/>', i; for (i = 1; i < n; i++) h += ln(3 + i * k, 3, 3 + i * k, 3 + s, '#666', 1.6) + ln(3, 3 + i * k, 3 + s, 3 + i * k, '#666', 1.6); return zwSv(s + 6, s + 6, h + '<rect class="pwq" x="3" y="3" width="' + s + '" height="' + s + '" fill="none" stroke="' + INK + '" stroke-width="4"/>'); }
  function pwF(t, u) { return zwSv(196, 214, '<rect x="18" y="3" width="160" height="160" fill="#cfe0fb" stroke="' + INK + '" stroke-width="4"/>' + tx(98, 92, t, 28, INK, 700) + tx(98, 198, u, 28, INK, 700)); }
  function pwZ(a, e) { var s = String(a); while (s.length < e) s = '0' + s; return '0,' + s.replace(/(\d{3})(?=\d)/g, '$1' + NB); }   // a · 10^(−e)
  function pwK(c) { return c % 10 ? Math.floor(c / 10) + ',' + c % 10 : String(c / 10); }   // Zehntel als Zahl: 45 → 4,5
  function pwG(c, e) { return pwK(c) + ' · ' + pwH(10, e); }
  function pwA(c, e) { return '<div class="card" style="padding:16px 10px;text-align:center"><span style="display:inline-block;min-width:7.2em;padding:.35em .6em;border:4px solid ' + INK + ';border-radius:14px;background:#eef2ea;color:' + INK + ';text-align:right;font-size:clamp(24px,5vw,38px);font-weight:700;white-space:nowrap">' + pwK(c) + '×' + pwH(10, e) + '</span></div>'; }
  function pwM(head, body, r, f, why, cols) { var c = shuffle(uniq([r].concat(f))); return { head: S(head), body: body, cols: cols || 1, ans: c.indexOf(r), choices: c.map(function (h, i) { return { v: i, h: '<span style="white-space:nowrap">' + h + '</span>' }; }), why: why }; }
  function pwIn(h, bild, zl, ans, why, neg) { var it = zwIn(h, bild, zl, ans, why); if (neg) it.neg = true; return it; }
  function pwV(a, b, x, y, why) { return zwC('Vergleiche. Welches Zeichen passt?', big(a + ' <span style="display:inline-block;min-width:1.4em;text-align:center">?</span> ' + b, 'sm'), x < y ? 'k' : x > y ? 'g' : 'e', [['k', '&lt;'], ['e', '='], ['g', '&gt;']], why, 3); }
  function pwMal(a, e) { return new Array(e + 1).join('x').split('').map(function () { return a; }).join(' · '); }
  function pwT(l) { l = shuffle(l.slice()); return function () { return l.length > 1 ? l.pop() : l[0]; }; }   // zieht ohne Wiederholung

  GEN.pwquadrat = function () {
    var zK = pwT([2, 3, 4, 5, 6, 7, 8]), zM = pwT([3, 4, 6, 7, 8, 9, 10, 12]), zB = pwT([1, 2, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 20, 30]), zF = pwT([[6, 'm', 'Eine quadratische Terrasse'], [20, 'cm', 'Eine quadratische Fliese'], [9, 'm', 'Ein quadratischer Raum'], [4, 'm', 'Ein quadratisches Beet'], [30, 'cm', 'Ein quadratisches Bild'], [8, 'm', 'Ein quadratischer Garten'], [50, 'cm', 'Eine quadratische Tischplatte']]);
    return shuffle(['k', 'k', 'm', 'm', 'b', 'b', 'q', 'q', 'r', 'f']).map(function (t) {
      var n, w;
      if (t === 'k') { n = zK(); return pwIn('Wie viele Kästchen hat das Quadrat?', pwQ(n), [pwH(n, 2) + ' = ' + nin(n * n)], 'k' + n, S('An jeder Seite sind ' + ZWB[n] + ' Kästchen. ') + n + ' · ' + n + ' = ' + n * n + '.'); }
      if (t === 'm') { n = zM(); return pwIn('Schreibe als Multiplikation und berechne.', '', [pwH(n, 2) + ' = ' + nin(n, 'sm') + ' · ' + nin(n, 'sm') + ' = ' + nin(n * n)], 'm' + n, S('Hoch 2 heißt: Multipliziere die Zahl mit sich selbst. ') + n + ' · ' + n + ' = ' + n * n + '.'); }
      if (t === 'b') { n = zB(); return pwIn('Berechne die Quadratzahl.', '', [pwH(n, 2) + ' = ' + nin(n * n)], 'b' + n, n + ' · ' + n + ' = ' + n * n + '.'); }
      if (t === 'q') { n = R(3, 12); w = shuffle([n * n + 1, n * n - 1, n * n + 2, n * n - 4, 2 * n, n * (n + 1)].filter(function (v) { var q = Math.round(Math.sqrt(v)); return v > 4 && q * q !== v; })).slice(0, 2); return pwM('Welche Zahl ist eine Quadratzahl?', '', fmt(n * n), uniq(w).map(fmt), n * n + ' = ' + n + ' · ' + n + '.', 3); }
      if (t === 'r') { n = R(3, 12); var ok = Math.random() < .5; return rfItem(n + '² = ' + (ok ? n * n : 2 * n), ok ? 'r' : 'f', n + ' · ' + n + ' = ' + n * n + '.' + (ok ? '' : ' Hoch 2 ist nicht das Gleiche wie mal 2.')); }
      w = zF(); return zuAsk(w[2] + ' ist an jeder Seite ' + w[0] + NB + w[1] + ' lang. Wie groß ist die Fläche?', '', w[0] * w[0], w[1] + '²', 'Seite mal Seite: ' + w[0] + ' · ' + w[0] + ' = ' + w[0] * w[0] + '.');
    });
  };

  GEN.pwwurzel = function () {
    var zW = pwT([2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]), zU = pwT([3, 4, 5, 6, 7, 8, 9, 10, 12]), zF = pwT([[4, 'cm'], [5, 'cm'], [6, 'm'], [7, 'cm'], [8, 'm'], [9, 'm'], [10, 'cm'], [12, 'm'], [20, 'm']]);
    var zZ = pwT([5, 7, 10, 12, 20, 30, 40, 50, 60, 70, 90, 110].filter(function (n) { return n; }));
    var zT = pwT([2, 3, 5, 6, 7, 8, 10, 13, 14, 15, 18, 20, 22, 30, 40, 50, 55, 60, 75, 80, 90, 150, 200, 300].filter(function (n) { var h = Math.round(Math.sqrt(n) * 100) % 100; return h >= 10 && h % 10; }));
    return shuffle(['w', 'w', 'u', 'u', 'f', 'f', 'z', 'z', 't', 't']).map(function (t) {
      var n, k, q;
      if (t === 'w') { n = zW(); return pwIn('Bestimme die Wurzel im Kopf.', '', [pwW(n * n) + ' = ' + nin(n)], 'w' + n, n + ' · ' + n + ' = ' + n * n + S('. Also ist die Wurzel ' + n + '.')); }
      if (t === 'u') { n = zU(); return pwIn('Quadriere. Ziehe dann die Wurzel.', '', [pwH(n, 2) + ' = ' + nin(n * n), pwW(n * n) + ' = ' + nin(n)], 'u' + n, S('Die Wurzel macht das Quadrieren rückgängig. ') + pwH(n, 2) + ' = ' + n * n + S(' und ') + pwW(n * n) + ' = ' + n + '.'); }
      if (t === 'f') { q = zF(); n = q[0]; return zuAsk('Du kennst die Fläche. Wie lang ist eine Seite vom Quadrat?', zuG(pwF(n * n + ' ' + q[1] + '²', '? ' + q[1])), n, q[1], 'Ziehe die Wurzel aus ' + n * n + '. ' + n + ' · ' + n + ' = ' + n * n + '.'); }
      if (t === 'z') { n = zZ(); k = Math.floor(Math.sqrt(n)); return pwIn('Zwischen welchen zwei ganzen Zahlen liegt die Wurzel?', '', [nin(k, 'sm') + ' &lt; ' + pwW(n) + ' &lt; ' + nin(k + 1, 'sm')], 'z' + n, n + S(' liegt zwischen den Quadratzahlen ' + k * k + ' und ' + (k + 1) * (k + 1) + '.')); }
      n = zT(); q = Math.round(Math.sqrt(n) * 100); return pwIn('Berechne mit dem Taschenrechner. Runde auf zwei Stellen nach dem Komma.', '', [pwW(n) + ' ≈ ' + krN(q)], 't' + n, S('Der Taschenrechner zeigt ' + Math.sqrt(n).toFixed(5).replace('.', ',') + '… Gerundet: ' + krZ(q) + '.'));
    });
  };

  GEN.pwpotenz = function () {
    var P = [[2, 3], [2, 4], [2, 5], [2, 6], [3, 3], [3, 4], [4, 3], [5, 3], [5, 4], [6, 3], [7, 3], [8, 3], [9, 3], [10, 3], [10, 4]], zP = pwT(P), zE = pwT(P), zB = pwT(P.concat([[2, 7], [2, 8], [2, 10], [3, 5], [1, 6], [4, 4]])), zM = pwT(P), zV = pwT([2, 3, 4, 5, 6, 7, 10]);
    return shuffle(['p', 'p', 'e', 'b', 'b', 'b', 'm', 'r', 'v', 's']).map(function (t) {
      var a, e, q, x;
      if (t === 'p') { q = zP(); a = q[0]; e = q[1]; return pwIn('Schreibe als Potenz.', '', [pwMal(a, e) + ' = ' + pwX(nin(a, 'sm'), e)], 'p' + a + e, S('Die ' + a + ' steht ' + ZWB[e] + 'mal in der Multiplikation. ') + S('Der Exponent ist ' + e + '.')); }
      if (t === 'e') { q = zE(); a = q[0]; e = q[1]; x = Math.random() < .5; return zuAsk(x ? 'Wie heißt der Exponent?' : 'Wie heißt die Basis?', big(pwH(a, e)), x ? e : a, '', x ? 'Der Exponent steht oben: ' + e + '.' : 'Die Basis steht unten: ' + a + '.'); }
      if (t === 'b') { q = zB(); a = q[0]; e = q[1]; return pwIn('Berechne. Du darfst den Taschenrechner benutzen.', '', [pwH(a, e) + ' = ' + nin(Math.pow(a, e))], 'b' + a + e, pwMal(a, e) + ' = ' + fmt(Math.pow(a, e)) + '.'); }
      if (t === 'm') { do { q = zM(); a = q[0]; e = q[1]; } while (a === e || a === 2 && e === 4); return pwM('Welche Multiplikation passt?', big(pwH(a, e)), pwMal(a, e), [a + ' · ' + e, pwMal(e, Math.min(a, 6)), pwMal(a, e + 1)].slice(0, a > 5 || a === e ? 1 : 2).concat([pwMal(a, e + 1)]).slice(0, 2), S('Die Basis ist ' + a + '. Sie steht ' + ZWB[e] + 'mal in der Multiplikation.')); }
      if (t === 'r') { do { q = one(P); a = q[0]; e = q[1]; } while (a === 10); x = Math.random() < .5; return rfItem(a + '⁰¹²³⁴⁵⁶⁷⁸⁹'.charAt(e) + ' = ' + fmt(x ? Math.pow(a, e) : a * e), x ? 'r' : 'f', pwMal(a, e) + ' = ' + fmt(Math.pow(a, e)) + '.'); }
      if (t === 'v') { a = zV(); return pwIn('Ein Würfel hat ' + a + '\u00a0cm lange Kanten. Berechne das Volumen.', '', ['V = ' + pwX(a, 3) + ' cm' + '<sup style="font-size:.64em;line-height:0">3</sup>', 'V = ' + nin(a * a * a) + ' cm<sup style="font-size:.64em;line-height:0">3</sup>'], 'v' + a, S('Kante mal Kante mal Kante: ') + pwMal(a, 3) + ' = ' + fmt(a * a * a) + '.'); }
      e = R(3, 9); return zuAsk('Ein Video geht in Runde 1 an zwei Personen. In jeder Runde schickt es jede neue Person an zwei weitere Personen. Wie viele neue Personen sind es in Runde ' + e + '?', '', Math.pow(2, e), 'Personen', 'Die Anzahl verdoppelt sich in jeder Runde. ' + pwMal(2, e) + ' = ' + Math.pow(2, e) + '.');
    });
  };

  GEN.pwzehner = function () {
    var W = { 1: 'zehn', 2: 'hundert', 3: 'tausend', 4: 'zehntausend', 5: 'hunderttausend', 6: 'eine Million', 9: 'eine Milliarde' }, zA = pwT([1, 2, 3, 4, 5, 6, 7, 8, 9]), zB = pwT([1, 2, 3, 4, 5, 6]), zC = pwT([2, 3, 4, 5, 6, 9]), zM = pwT([[450, 1], [70, 3], [35, 1], [24, 2], [6, 3], [120, 4], [32, 2], [18, 3], [57, 1], [90, 2], [46, 3], [250, 2]]);
    return shuffle(['a', 'a', 'a', 'b', 'b', 'c', 'c', 'm', 'm', 'v']).map(function (t) {
      var e, f, q, x;
      if (t === 'a') { e = zA(); return pwIn('Schreibe als Zehnerpotenz.', '', [fmt(Math.pow(10, e)) + ' = ' + pwX(10, e)], 'a' + e, S('Die Zahl hat ' + (e === 1 ? 'eine Null' : ZWB[e] + ' Nullen') + '. Der Exponent ist ' + e + '.')); }
      if (t === 'b') { e = zB(); return pwIn('Schreibe die Zahl aus.', '', [pwH(10, e) + ' = ' + nin(Math.pow(10, e))], 'b' + e, S('Eine 1 und dann ' + (e === 1 ? 'eine Null' : ZWB[e] + ' Nullen') + ': ') + fmt(Math.pow(10, e)) + '.'); }
      if (t === 'c') { e = zC(); f = shuffle([e - 1, e + 1, e + 2, e - 2].filter(function (v) { return v > 0 && v < 11; })).slice(0, 2); return pwM('Welche Zehnerpotenz ist ' + W[e] + '?', '', pwH(10, e), f.map(function (v) { return pwH(10, v); }), S(W[e].charAt(0).toUpperCase() + W[e].slice(1) + ' ist ') + fmt(Math.pow(10, e)) + S('. Das sind ' + ZWB[e] + ' Nullen.'), 3); }
      if (t === 'm') { q = zM(); x = Math.pow(10, q[1]); return pwIn('Multipliziere.', '', [pwK(q[0]) + ' · ' + fmt(x) + ' = ' + nin(q[0] * x / 10)], 'm' + q, S('Das Komma rückt um ' + (q[1] === 1 ? 'eine Stelle' : ZWB[q[1]] + ' Stellen') + ' nach rechts: ') + fmt(q[0] * x / 10) + '.'); }
      e = R(2, 7); f = Math.max(1, Math.min(8, e + one([-1, 0, 1]))); x = Math.random() < .5; var l = pwH(10, e), r = fmt(Math.pow(10, f)); return x ? pwV(l, r, e, f, l + ' = ' + fmt(Math.pow(10, e)) + '.') : pwV(r, l, f, e, l + ' = ' + fmt(Math.pow(10, e)) + '.');
    });
  };

  GEN.pwgross = function () {
    var gz = function (c, e) { return fmt(c * Math.pow(10, e - 1)); }, zS = pwT([['Der Mond ist ungefähr 380\u00a0000\u00a0km von der Erde entfernt.', 38, 5], ['Der Umfang der Erde beträgt ungefähr 40\u00a0000\u00a0km.', 40, 4], ['Deutschland hat ungefähr 84\u00a0000\u00a0000 Einwohner.', 84, 7], ['Frankfurt hat ungefähr 770\u00a0000 Einwohner.', 77, 5], ['Die Erde ist ungefähr 4\u00a0600\u00a0000\u00a0000 Jahre alt.', 46, 9], ['Die Sonne ist ungefähr 150\u00a0000\u00a0000\u00a0km von der Erde entfernt.', 15, 8]]);
    var kf = function (c, e) { return c % 10 ? krN(c * 10) : nin(c / 10, 'sm'); }, K = function () { var c; do { c = R(11, 98); } while (c % 10 === 0); return c; };
    return shuffle(['k', 'k', 'd', 'd', 'a', 'a', 't', 't', 'v', 's']).map(function (t) {
      var c, e, f;
      if (t === 'k') { c = 10 * R(2, 9); e = R(2, 9); return pwIn('Schreibe die Zahl kurz.', '', [gz(c, e), '= ' + nin(c / 10, 'sm') + ' · ' + pwX(10, e)], 'k' + c + e, S('Hinter der ' + c / 10 + ' stehen ' + ZWB[e] + ' Nullen: ') + pwG(c, e) + '.'); }
      if (t === 'd') { c = K(); e = R(3, 9); return pwIn('Schreibe die Zahl kurz. Du brauchst ein Komma.', '', [gz(c, e), '= ' + kf(c) + ' · ' + pwX(10, e)], 'd' + c + e, S('Das Komma kommt nach der ersten Ziffer. Dahinter sind ' + ZWB[e] + ' Stellen: ') + pwG(c, e) + '.'); }
      if (t === 'a') { c = Math.random() < .4 ? 10 * R(2, 9) : K(); e = R(2, 6); return pwIn('Schreibe die Zahl aus.', '', [pwG(c, e), '= ' + nin(c * Math.pow(10, e - 1))], 'a' + c + e, S('Das Komma rückt ' + ZWB[e] + ' Stellen nach rechts: ') + gz(c, e) + '.'); }
      if (t === 't') { c = K(); e = R(4, 9); f = shuffle([e - 1, e + 1, e - 2]).slice(0, 2); return pwM('Das zeigt der Taschenrechner. Welche Zahl ist das?', pwA(c, e), gz(c, e), f.map(function (v) { return gz(c, v); }), S('Lies: ' + pwK(c) + ' mal 10 hoch ' + e + '. ') + gz(c, e) + '.'); }
      if (t === 'v') { c = K(); e = R(3, 8); f = K(); var g = Math.random() < .5 ? e : e + one([-1, 1]); if (g === e && f === c) f = c === 98 ? 97 : c + 1; if (f % 10 === 0) f++; return pwV(pwG(c, e), pwG(f, g), c * Math.pow(10, e), f * Math.pow(10, g), S(e === g ? 'Die Exponenten sind gleich. Vergleiche die Zahlen vorn.' : 'Der größere Exponent gehört zur größeren Zahl.')); }
      t = zS(); return pwIn(t[0] + ' Schreibe die Zahl kurz.', '', [gz(t[1], t[2]), '= ' + kf(t[1]) + ' · ' + pwX(10, t[2])], t[0], S('Das Komma kommt nach der ersten Ziffer: ') + pwG(t[1], t[2]) + '.');
    });
  };

  GEN.pwklein = function () {
    var zD = pwT([['Ein Haar ist 0,07\u00a0mm dick.', 70], ['Eine rote Blutzelle ist 0,007\u00a0mm groß.', 7], ['Ein Sandkorn ist 0,5\u00a0mm groß.', 500], ['Eine Bakterie ist 0,002\u00a0mm lang.', 2], ['Ein Pollenkorn ist 0,03\u00a0mm groß.', 30], ['Ein Blatt Papier ist 0,1\u00a0mm dick.', 100]]), zA = pwT([1, 2, 3, 4, 5, 6]), zB = pwT([1, 2, 3, 4, 5, 6]);
    var fe = function (e) { return shuffle([e - 1, e + 1, e + 2].filter(function (v) { return v > 0; })).slice(0, 2); }, st = ['', 'ersten', 'zweiten', 'dritten', 'vierten', 'fünften', 'sechsten'];
    return shuffle(['a', 'a', 'b', 'b', 'c', 'c', 'd', 'd', 'v', 'r']).map(function (t) {
      var a, e, f, q;
      if (t === 'a') { e = zA(); return pwIn('Schreibe als Zehnerpotenz. Denke an das Minus.', '', [pwZ(1, e) + ' = ' + pwX(10, -e)], 'a' + e, S('Die 1 steht an der ' + st[e] + ' Stelle nach dem Komma: ') + pwH(10, -e) + '.', true); }
      if (t === 'b') { e = zB(); a = Math.random() < .4 ? 1 : R(2, 9); q = a > 1 ? a + ' · ' : ''; return pwM('Welche Zahl ist das?', big(q + pwH(10, -e)), pwZ(a, e), fe(e).map(function (v) { return pwZ(a, v); }), S('Die ' + a + ' steht an der ' + st[e] + ' Stelle nach dem Komma: ') + pwZ(a, e) + '.'); }
      if (t === 'c') { a = R(2, 9); e = R(1, 6); return pwIn('Schreibe die Zahl kurz. Denke an das Minus.', '', [pwZ(a, e) + ' = ' + nin(a, 'sm') + ' · ' + pwX(10, -e)], 'c' + a + e, S('Die ' + a + ' steht an der ' + st[e] + ' Stelle nach dem Komma: ') + a + ' · ' + pwH(10, -e) + '.', true); }
      if (t === 'd') { q = zD(); return zuAsk(q[0] + ' Wie viele Mikrometer (µm) sind das?', '', q[1], 'µm', 'Multipliziere mit 1 000. Das Komma rückt drei Stellen nach rechts: ' + q[1] + ' µm.'); }
      if (t === 'v') { e = R(1, 5); f = R(0, 3) ? e + 1 : e; if (Math.random() < .5) { q = e; e = f; f = q; } return pwV(pwH(10, -e), pwZ(1, f), -e, -f, pwH(10, -e) + ' = ' + pwZ(1, e) + '.'); }
      q = one([['10⁻³ ist eine negative Zahl.', 'f', 'Das Minus im Exponenten heißt: Die Zahl ist sehr klein. 10⁻³ = 0,001.'], ['10⁻² = 0,01', 'r', 'Die 1 steht an der zweiten Stelle nach dem Komma.'], ['10⁻⁶ ist kleiner als 10⁻³.', 'r', '0,000001 ist kleiner als 0,001.'], ['10⁻¹ = 0,01', 'f', '10⁻¹ = 0,1.'], ['1\u00a0mm sind 1\u00a0000\u00a0µm.', 'r', 'Ein Mikrometer ist ein tausendstel Millimeter.'], ['10⁻⁴ ist größer als 1.', 'f', '10⁻⁴ = 0,0001. Das ist viel kleiner als 1.']]); return rfItem(q[0], q[1], q[2]);
    });
  };
  TIP.pwquadrat = S('Hoch 2 heißt: Multipliziere die Zahl mit sich selbst.');
  TIP.pwwurzel = S('Welche Zahl musst du mit sich selbst multiplizieren?');
  TIP.pwpotenz = S('Die Basis steht unten. Der Exponent steht oben und sagt, wie oft du sie schreibst.');
  TIP.pwzehner = S('Der Exponent sagt, wie viele Nullen die Zahl hat.');
  TIP.pwgross = S('Vorn steht eine Zahl von 1 bis unter 10. Der Exponent sagt, um wie viele Stellen das Komma rückt.');
  TIP.pwklein = S('Der Exponent sagt, an welcher Stelle nach dem Komma die Ziffer steht. Für kleine Zahlen hat er ein Minus.');

  // ============================================================ Satz des Pythagoras (Jahrgang 9 und 10, lernzieldifferent, 29.12.2026)
  // spyD = rechtwinkliges Dreieck (Katheten p, q; rechter Winkel zwischen ihnen; w = Drehung), t = Texte [an p, an der Hypotenuse, an q]; spyQ = Quadrate über den Seiten; spyR = Rechteck mit Diagonale; spyG = gleichschenkliges Dreieck mit Höhe
  var SPYT = [[3, 4, 5], [6, 8, 10], [5, 12, 13], [9, 12, 15], [8, 15, 17], [12, 16, 20], [10, 24, 26], [15, 20, 25], [20, 21, 29], [7, 24, 25]];
  function spyZ(pts, t, o) {   // Vieleck mit Text außen an jeder Seite; o.r = Ecke mit rechtem Winkel, o.max = Größe
    var xs = pts.map(function (p) { return p[0]; }), ys = pts.map(function (p) { return p[1]; }), x0 = Math.min.apply(0, xs), y0 = Math.min.apply(0, ys), e = Math.min((o.b || 230) / (Math.max.apply(0, xs) - x0), (o.h || 170) / (Math.max.apply(0, ys) - y0));
    var P = pts.map(function (p) { return [(p[0] - x0) * e, (p[1] - y0) * e]; }), n = P.length, cx = 0, cy = 0, B = [0, 0, 0, 0], T = '', g = o.g || 25;
    P.forEach(function (p) { cx += p[0] / n; cy += p[1] / n; B[2] = Math.max(B[2], p[0]); B[3] = Math.max(B[3], p[1]); });
    var s = pg(P, INK, 4, o.f || '#cfe0fb');
    P.forEach(function (p, i) {
      if (!t || !t[i]) return; var q = P[(i + 1) % n], L = Math.sqrt((q[0] - p[0]) * (q[0] - p[0]) + (q[1] - p[1]) * (q[1] - p[1])), nx = (q[1] - p[1]) / L, ny = -(q[0] - p[0]) / L, mx = (p[0] + q[0]) / 2, my = (p[1] + q[1]) / 2;
      if ((mx - cx) * nx + (my - cy) * ny < 0) { nx = -nx; ny = -ny; }
      var w = String(t[i]).length * g * .56, d = Math.abs(nx) * w / 2 + Math.abs(ny) * g * .42 + 9, x = mx + nx * d, y = my + ny * d;
      T += tx(x, y + g * .35, t[i], g, INK, 700); B = [Math.min(B[0], x - w / 2), Math.min(B[1], y - g * .6), Math.max(B[2], x + w / 2), Math.max(B[3], y + g * .6)];
    });
    if (o.r != null) s += spyW(P[o.r], P[(o.r + 1) % n], P[(o.r + n - 1) % n], 24);
    if (o.plus) s += o.plus(P);
    var W = B[2] - B[0] + 8, H = B[3] - B[1] + 8;
    return zwSv(W, H, '<g class="spyd" data-l="' + (t || []).join('|') + '" transform="translate(' + f1(4 - B[0]) + ' ' + f1(4 - B[1]) + ')">' + s + T + '</g>');
  }
  function spyW(c, a, b, r) {   // Viertelkreis mit Punkt
    var u = function (p) { var l = Math.sqrt((p[0] - c[0]) * (p[0] - c[0]) + (p[1] - c[1]) * (p[1] - c[1])); return [(p[0] - c[0]) / l, (p[1] - c[1]) / l]; }, A = u(a), Z = u(b), sw = A[0] * Z[1] - A[1] * Z[0] > 0 ? 1 : 0;
    return '<path d="M' + f1(c[0] + A[0] * r) + ' ' + f1(c[1] + A[1] * r) + 'A' + r + ' ' + r + ' 0 0 ' + sw + ' ' + f1(c[0] + Z[0] * r) + ' ' + f1(c[1] + Z[1] * r) + '" fill="none" stroke="' + INK + '" stroke-width="3"/><circle cx="' + f1(c[0] + (A[0] + Z[0]) * r * .4) + '" cy="' + f1(c[1] + (A[1] + Z[1]) * r * .4) + '" r="3.2" fill="' + INK + '"/>';
  }
  function spyD(p, q, t, w, o) { var a = (w || 0) * Math.PI / 180, c = Math.cos(a), s = Math.sin(a); return spyZ([[0, 0], [p, 0], [0, -q]].map(function (v) { return [v[0] * c - v[1] * s, v[0] * s + v[1] * c]; }), t, Object.assign({ r: 0 }, o)); }
  function spyQ(p, q, t) {   // Flächen: t = [über p, Hypotenuse, über q]
    var k = Math.min(210 / (p + 2 * q), 220 / (2 * p + q)), X = function (x, y) { return [(x + q) * k + 4, (p + q - y) * k + 4]; }, s = '';
    [[[0, 0], [p, 0], [p, -p], [0, -p]], [[p, 0], [p + q, p], [q, q + p], [0, q]], [[0, 0], [0, q], [-q, q], [-q, 0]]].forEach(function (v, i) { var P = v.map(function (z) { return X(z[0], z[1]); }); s += pg(P, INK, 3, ['#cfe0fb', '#ffe0b3', '#d6efd3'][i]) + tx((P[0][0] + P[2][0]) / 2, (P[0][1] + P[2][1]) / 2 + 9, t[i], 25, INK, 800); });
    return zwSv((p + 2 * q) * k + 8, (2 * p + q) * k + 8, '<g class="spyq" data-l="' + t.join('|') + '">' + s + pg([X(0, 0), X(p, 0), X(0, q)], INK, 4, '#fff') + spyW(X(0, 0), X(p, 0), X(0, q), 14) + '</g>');
  }
  function spyR(a, b, ta, tb) { return spyZ([[0, 0], [a, 0], [a, -b], [0, -b]], [ta, tb, '', ''], { r: 1, b: 220, h: 130, plus: function (P) { return ln(P[0][0], P[0][1], P[2][0], P[2][1], '#d9480f', 5) + tx((P[0][0] + P[2][0]) / 2 - 16, (P[0][1] + P[2][1]) / 2 - 10, 'd', 27, '#d9480f', 800); } }); }
  function spyG(g, s, tg, ts, th) { var h = Math.sqrt(s * s - g * g / 4); return spyZ([[0, 0], [g, 0], [g / 2, -h]], [tg, ts, ''], { b: 210, h: 160, plus: function (P) { var m = [(P[0][0] + P[1][0]) / 2, P[0][1]]; return ln(m[0], m[1], P[2][0], P[2][1], '#d9480f', 4, '9 7') + spyW(m, P[1], P[2], 20) + tx(m[0] - 9, (m[1] + P[2][1]) / 2 + 22, th, 25, '#d9480f', 800, 'end'); } }); }
  function spyF(x) { return pwW('§').replace('§', x); }                                  // Wurzel mit beliebigem Inhalt
  function spy1(v) { return Math.round(v * 10) * 10; }                                     // auf eine Stelle, in Hundertsteln
  function spyE(v) { return Math.abs(v - Math.round(v)) < 1e-9; }
  // Rechenzeilen: art '+' (Hypotenuse) oder '-' (Kathete), n = Name der gesuchten Seite
  function spyZl(art, n, x, y, eh) { var s = art === '+' ? x * x + y * y : x * x - y * y, w = Math.sqrt(s); return [pwH(n, 2) + ' = ' + nin(x * x, 'sm') + (art === '+' ? ' + ' : ' − ') + nin(y * y, 'sm') + ' = ' + nin(s, 'sm'), n + ' = ' + spyF(nin(s, 'sm')) + (spyE(w) ? ' = ' : ' ≈ ') + krN(spy1(w)) + ' ' + eh]; }
  function spyL(art, n, x, y, eh) { var s = art === '+' ? x * x + y * y : x * x - y * y, w = Math.sqrt(s); return pwH(n, 2) + ' = ' + pwH(x, 2) + (art === '+' ? ' + ' : ' − ') + pwH(y, 2) + ' = ' + fmt(s) + '. ' + n + (spyE(w) ? ' = ' : ' ≈ ') + krZ(spy1(w)) + NB + eh + '.'; }
  function spyRund(art) { var a, b, v, d; do { a = R(3, 12); b = R(2, 11); v = Math.sqrt(art === '+' ? a * a + b * b : a * a - b * b); d = Math.round(v * 10) % 10; } while (!(v > 1.5) || spyE(v) || d === 0); return [a, b]; }
  function spyAb(c) { var t = c.slice(0, 2); return Math.random() < .5 ? t : [t[1], t[0]]; }

  GEN.spyseiten = function () {
    var N = shuffle([['a', 'b', 'c'], ['k', 'l', 'm'], ['x', 'y', 'z'], ['r', 's', 't'], ['d', 'e', 'f'], ['u', 'v', 'w'], ['g', 'h', 'i']]), zT = pwT(SPYT), zW = pwT([['90°, 40°, 50°', 'ja'], ['60°, 60°, 60°', 'nein'], ['30°, 60°, 90°', 'ja'], ['100°, 50°, 30°', 'nein'], ['45°, 90°, 45°', 'ja'], ['80°, 70°, 30°', 'nein']]);
    var RF = pwT([['Die Hypotenuse ist die längste Seite.', 'r', 'Sie liegt gegenüber vom rechten Winkel.'], ['Die Hypotenuse liegt immer unten.', 'f', 'Man kann das Dreieck drehen. Sie liegt gegenüber vom rechten Winkel.'], ['Die beiden Katheten bilden den rechten Winkel.', 'r', 'Sie liegen direkt am rechten Winkel.'], ['Jedes Dreieck hat eine Hypotenuse.', 'f', 'Nur rechtwinklige Dreiecke haben eine Hypotenuse.'], ['Ein rechtwinkliges Dreieck hat drei Katheten.', 'f', 'Es sind zwei Katheten und eine Hypotenuse.']]);
    return shuffle(['h', 'h', 'h', 'k', 'k', 'w', 'l', 'l', 'r', 'r']).map(function (t) {
      var n, q, f;
      if (t === 'h' || t === 'k') {
        n = shuffle(N.pop() || ['a', 'b', 'c']); f = zuG(spyD(R(24, 34), R(20, 30), n, R(0, 11) * 30 + R(0, 20), { b: 210, h: 170, g: 30 })); var kt = [n[0], n[2]].sort();
        if (t === 'h') return pwM('Welche Seite ist die Hypotenuse?', f, n[1], [n[0], n[2]], S('Die Hypotenuse liegt gegenüber vom rechten Winkel: ' + n[1] + '.'), 3);
        return pwM('Welche Seiten sind die Katheten?', f, kt.join(' und '), [[n[1], n[0]].sort().join(' und '), [n[1], n[2]].sort().join(' und ')], S('Die Katheten liegen am rechten Winkel: ' + kt.join(' und ') + '.'), 3);
      }
      if (t === 'w') { q = zW(); return zwC('Ein Dreieck hat diese Winkel. Ist es rechtwinklig?', big(q[0], 'sm'), q[1], [['ja', 'ja'], ['nein', 'nein']], S(q[1] === 'ja' ? 'Ein Winkel ist 90° groß.' : 'Kein Winkel ist 90° groß.'), 2); }
      if (t === 'l') { q = zT(); n = shuffle(q.slice()); return zuAsk('Ein rechtwinkliges Dreieck hat diese Seiten. Wie lang ist die Hypotenuse?', big(n.map(function (v) { return v + NB + 'cm'; }).join('; '), 'sm'), q[2], 'cm', 'Die Hypotenuse ist die längste Seite: ' + q[2] + NB + 'cm.'); }
      q = RF(); return rfItem(q[0], q[1], q[2]);
    });
  };

  GEN.spysatz = function () {
    var zQ = pwT([[4, 3], [5, 4], [6, 5], [5, 5], [6, 4], [7, 5], [7, 6], [8, 6]]), zT = pwT(SPYT.slice(0, 8)), zG = pwT(SPYT.slice(0, 7));
    var RF = pwT([['Der Satz des Pythagoras gilt für alle Dreiecke.', 'f', 'Er gilt nur für rechtwinklige Dreiecke.'], ['Das größte Quadrat liegt über der Hypotenuse.', 'r', 'Es ist so groß wie die beiden anderen zusammen.'], ['Ist a²\u00a0=\u00a09 und b²\u00a0=\u00a016, dann ist c²\u00a0=\u00a025.', 'r', '9 + 16 = 25.'], ['Ist c²\u00a0=\u00a0100, dann ist c\u00a0=\u00a050.', 'f', 'Ziehe die Wurzel: c = 10.'], ['a² + b² = c² heißt auch: a + b = c.', 'f', 'Bei 3, 4 und 5 siehst du es: 3 + 4 ist nicht 5.']]);
    return shuffle(['f', 'f', 'f', 'e', 'e', 'g', 'g', 'c', 'c', 'r']).map(function (t) {
      var q, a, b, i, F, x;
      if (t === 'f') { q = zQ(); F = [q[0] * q[0], q[0] * q[0] + q[1] * q[1], q[1] * q[1]]; i = one([1, 1, 0, 2]); x = F.slice(); x[i] = '?'; return zuAsk('Alle Zahlen sind Flächen in cm². Welche Fläche fehlt?', zuG(spyQ(q[0], q[1], x)), F[i], 'cm²', i === 1 ? 'Addiere die beiden kleineren Quadrate: ' + F[0] + ' + ' + F[2] + ' = ' + F[1] + '.' : 'Subtrahiere vom größten Quadrat: ' + F[1] + ' − ' + F[2 - i] + ' = ' + F[i] + '.'); }
      if (t === 'e') { q = zT(); x = spyAb(q); a = x[0]; b = x[1]; return pwIn('Setze in den Satz ein: a²\u00a0+\u00a0b²\u00a0=\u00a0c². Rechne nach.', spyD(b, a, ['b = ' + b, 'c = ' + q[2], 'a = ' + a], 0, { b: 200, h: 130 }), [nin(a, 'sm') + '² + ' + nin(b, 'sm') + '² = ' + nin(q[2], 'sm') + '²', nin(a * a, 'sm') + ' + ' + nin(b * b, 'sm') + ' = ' + nin(q[2] * q[2], 'sm')], 'e' + a, a + '² + ' + b + '² = ' + q[2] + '². ' + a * a + ' + ' + b * b + ' = ' + q[2] * q[2] + '.'); }
      if (t === 'g') { q = zG(); x = spyAb(q); return pwM('Welche Gleichung passt zum Dreieck?', zuG(spyD(x[1], x[0], [x[1] + ' cm', q[2] + ' cm', x[0] + ' cm'], R(0, 11) * 30, { b: 200, h: 160 })), x[0] + '² + ' + x[1] + '² = ' + q[2] + '²', [x[0] + '² + ' + q[2] + '² = ' + x[1] + '²', x[0] + ' + ' + x[1] + ' = ' + q[2]], S('Vor dem Gleichheitszeichen stehen die Katheten. Nach dem Gleichheitszeichen steht die Hypotenuse.')); }
      if (t === 'c') { a = R(2, 9); b = R(2, 9); return pwIn('a = ' + a + ' und b = ' + b + '. Berechne c².', '', [pwH('c', 2) + ' = ' + nin(a * a, 'sm') + ' + ' + nin(b * b, 'sm') + ' = ' + nin(a * a + b * b, 'sm')], 'c' + a + b, a + '² = ' + a * a + S(' und ') + b + '² = ' + b * b + S('. Zusammen: ') + (a * a + b * b) + '.'); }
      q = RF(); return rfItem(q[0], q[1], q[2]);
    });
  };

  function spyWahl(art) {   // „Welche Rechnung stimmt?“
    var a, b, m = art === '+' ? ' + ' : ' − ', q;
    if (Math.random() < .5) { do { a = R(4, 10); b = R(2, 9); } while (a <= b || a * a === 2 * a || b === 2); return pwM('Welche Rechnung stimmt?', big(a + '²' + m + b + '²', 'sm'), a * a + m + b * b, [2 * a + m + 2 * b, art === '+' ? pwH(a + b, 2) : pwH(a - b, 2)], S('Quadriere jede Zahl einzeln: ') + a + '² = ' + a * a + S(' und ') + b + '² = ' + b * b + '.'); }
    q = one(SPYT.slice(0, 6)); a = art === '+' ? q[0] : q[2]; b = art === '+' ? q[1] : q[0]; var s = art === '+' ? a * a + b * b : a * a - b * b, w = Math.sqrt(s);
    return pwM('Welche Rechnung stimmt?', big(spyF(a * a + m + b * b), 'sm'), spyF(s) + ' = ' + w, [a + m + b + ' = ' + (art === '+' ? a + b : a - b), spyF(s) + ' = ' + String(s / 2).replace('.', ',')], S('Erst ' + (art === '+' ? 'addieren' : 'subtrahieren') + ', dann die Wurzel ziehen: ') + spyF(s) + ' = ' + w + '.');
  }
  GEN.spyhypotenuse = function () {
    var zT = pwT(SPYT), zS = pwT([[10, 24, 'cm'], [7, 7, 'm'], [6, 9, 'cm'], [8, 6, 'm'], [5, 5, 'cm'], [9, 12, 'm']]);
    return shuffle(['g', 'g', 'g', 'g', 'r', 'r', 'r', 'w', 'w', 's']).map(function (t) {
      var x, q;
      if (t === 'g') { x = spyAb(zT()); return pwIn('Berechne die Hypotenuse.', spyD(x[1], x[0], ['b = ' + x[1] + ' cm', 'c = ?', 'a = ' + x[0] + ' cm'], 0, { b: 200, h: 130 }), spyZl('+', 'c', x[0], x[1], 'cm'), 'g' + x, spyL('+', 'c', x[0], x[1], 'cm')); }
      if (t === 'r') { x = spyRund('+'); return pwIn('Berechne die Hypotenuse. Runde auf eine Stelle nach dem Komma.', '', ['a = ' + x[0] + ' cm; b = ' + x[1] + ' cm'].concat(spyZl('+', 'c', x[0], x[1], 'cm')), 'r' + x, spyL('+', 'c', x[0], x[1], 'cm')); }
      if (t === 'w') return spyWahl('+');
      q = zS(); x = Math.sqrt(q[0] * q[0] + q[1] * q[1]); return pwIn((q[0] === q[1] ? 'Beide Katheten sind ' + q[0] + NB + q[2] : 'Die Katheten sind ' + q[0] + NB + q[2] + ' und ' + q[1] + NB + q[2]) + ' lang. Wie lang ist die Hypotenuse?' + (spyE(x) ? '' : ' Runde auf eine Stelle.'), '', ['c ' + (spyE(x) ? '= ' : '≈ ') + krN(spy1(x)) + ' ' + q[2]], 's' + q, spyL('+', 'c', q[0], q[1], q[2]));
    });
  };

  GEN.spykathete = function () {
    var zT = pwT(SPYT);
    return shuffle(['g', 'g', 'g', 'g', 'r', 'r', 'w', 'e', 'e', 'e']).map(function (t) {
      var x, q, n, i;
      if (t === 'g') { q = zT(); x = spyAb(q); n = one(['a', 'b']); return pwIn('Berechne die Kathete ' + n + '.', spyD(x[1], x[0], [n === 'b' ? 'b = ?' : 'b = ' + x[1] + ' cm', 'c = ' + q[2] + ' cm', n === 'a' ? 'a = ?' : 'a = ' + x[0] + ' cm'], 0, { b: 200, h: 130 }), spyZl('-', n, q[2], n === 'b' ? x[0] : x[1], 'cm'), 'g' + x + n, spyL('-', n, q[2], n === 'b' ? x[0] : x[1], 'cm')); }
      if (t === 'r') { x = spyRund('-'); return pwIn('Berechne die Kathete b. Runde auf eine Stelle nach dem Komma.', '', ['c = ' + x[0] + ' cm; a = ' + x[1] + ' cm'].concat(spyZl('-', 'b', x[0], x[1], 'cm')), 'r' + x, spyL('-', 'b', x[0], x[1], 'cm')); }
      if (t === 'w') return spyWahl('-');
      q = zT(); x = spyAb(q); i = one([0, 1, 1, 2]); n = [x[1] + ' cm', q[2] + ' cm', x[0] + ' cm']; n[i] = '?';
      return zwC('Das Fragezeichen ist gesucht. Addieren oder subtrahieren?', zuG(spyD(x[1], x[0], n, R(0, 11) * 30, { b: 200, h: 160 })), i === 1 ? 'a' : 's', [['a', 'addieren'], ['s', 'subtrahieren']], S(i === 1 ? 'Gesucht ist die Hypotenuse. Also addierst du.' : 'Gesucht ist eine Kathete. Also subtrahierst du.'), 1);
    });
  };

  GEN.spyprobe = function () {
    var NE = [[4, 5, 7], [6, 7, 9], [5, 6, 8], [7, 8, 11], [8, 9, 12], [5, 8, 10], [6, 9, 11], [10, 11, 15]], zJ = pwT(SPYT), zN = pwT(NE), zL = pwT(SPYT.slice(0, 8)), zM = pwT([2, 3, 4, 5, 6, 10, 20, 30]);
    return shuffle(['p', 'p', 'p', 'j', 'j', 'j', 'l', 'm', 'm', 'k']).map(function (t, i) {
      var q, ja = Math.random() < .5, a, c, z;
      if (t === 'p') { q = ja ? zJ() : zN(); a = q[0] * q[0] + q[1] * q[1]; c = q[2] * q[2]; return pwIn('a = ' + q[0] + NB + 'cm, b = ' + q[1] + NB + 'cm, c = ' + q[2] + NB + 'cm. Berechne a²\u00a0+\u00a0b² und c².', '', ['a² + b² = ' + nin(q[0] * q[0], 'sm') + ' + ' + nin(q[1] * q[1], 'sm') + ' = ' + nin(a, 'sm'), 'c² = ' + nin(c, 'sm')], 'p' + q, S(a === c ? 'Beide Ergebnisse sind gleich. Das Dreieck ist rechtwinklig.' : a + ' ist nicht ' + c + '. Das Dreieck ist nicht rechtwinklig.')); }
      if (t === 'j') { q = ja ? zJ() : zN(); a = q[0] * q[0] + q[1] * q[1]; c = q[2] * q[2]; return zwC('Ist das Dreieck rechtwinklig? Rechne nach.', big(q.map(function (v) { return v + NB + 'cm'; }).join('; '), 'sm'), a === c ? 'ja' : 'nein', [['ja', 'ja'], ['nein', 'nein']], q[0] + '² + ' + q[1] + '² = ' + a + S(' und ') + q[2] + '² = ' + c + S(a === c ? '. Das ist gleich: rechtwinklig.' : '. Das ist nicht gleich: nicht rechtwinklig.'), 2); }
      if (t === 'l') { q = zL(); return pwM('Welche Seite ist c?', '', q[2] + NB + 'cm', [q[0] + NB + 'cm', q[1] + NB + 'cm'], S('c ist die längste Seite.'), 3); }
      if (t === 'm') { z = zM(); return pwIn('Der 3-4-5-Trick: Multipliziere 3, 4 und 5 mit ' + (ZWB[z] || z) + '.', '', [nin(3 * z, 'sm') + ' cm; ' + nin(4 * z, 'sm') + ' cm; ' + nin(5 * z, 'sm') + ' cm'], 'm' + z, '3 · ' + z + ' = ' + 3 * z + '; 4 · ' + z + ' = ' + 4 * z + '; 5 · ' + z + ' = ' + 5 * z + '.'); }
      z = one([2, 3, 10, 20]); q = ja ? [3 * z, 4 * z, 5 * z] : [3 * z, 4 * z, 6 * z]; return zwC('Gehört das Dreieck zum 3-4-5-Trick?', big(q.map(function (v) { return v + NB + 'cm'; }).join('; '), 'sm'), ja ? 'ja' : 'nein', [['ja', 'ja'], ['nein', 'nein']], S('Teile alle Zahlen durch ' + z + '. ') + q.map(function (v) { return v / z; }).join(', ') + S(ja ? ' passt.' : ' passt nicht.'), 2);
    });
  };

  GEN.spyfiguren = function () {
    var zR = pwT(SPYT), zG = pwT([[6, 5], [10, 13], [16, 10], [12, 10], [16, 17], [24, 13], [18, 15], [24, 20]]);
    var RF = pwT([['Die Diagonale teilt ein Rechteck in zwei rechtwinklige Dreiecke.', 'r', 'Der rechte Winkel ist in der Ecke vom Rechteck.'], ['Die Diagonale im Rechteck ist eine Kathete.', 'f', 'Sie liegt gegenüber vom rechten Winkel. Sie ist die Hypotenuse.'], ['Die Höhe im gleichschenkligen Dreieck teilt die Grundseite in zwei Hälften.', 'r', 'So entstehen zwei gleiche rechtwinklige Dreiecke.'], ['Die Höhe im gleichschenkligen Dreieck ist die Hypotenuse.', 'f', 'Die Höhe liegt am rechten Winkel. Sie ist eine Kathete.']]);
    return shuffle(['d', 'd', 'd', 'r', 'h', 'h', 'h', 'q', 'f', 'f']).map(function (t) {
      var q, x, g, s, h, eh = one(['cm', 'm']);
      if (t === 'd' || t === 'r') {
        if (t === 'd') { q = zR(); x = [q[1], q[0]]; } else { do x = spyRund('+'); while (x[0] === x[1]); if (x[0] < x[1]) x = [x[1], x[0]]; }
        return pwIn('Berechne die Diagonale d.' + (t === 'r' ? ' Runde auf eine Stelle nach dem Komma.' : ''), spyR(x[0], x[1], 'a = ' + x[0] + ' ' + eh, 'b = ' + x[1] + ' ' + eh), spyZl('+', 'd', x[0], x[1], eh), t + x, spyL('+', 'd', x[0], x[1], eh));
      }
      if (t === 'h') { q = zG(); g = q[0]; s = q[1]; h = Math.sqrt(s * s - g * g / 4); return pwIn('Berechne die Höhe h.', spyG(g, s, g + ' cm', s + ' cm', 'h'), [S('Hälfte') + ': ' + g + ' : 2 = ' + nin(g / 2, 'sm') + ' cm'].concat(spyZl('-', 'h', s, g / 2, 'cm')), 'h' + q, S('Die Hälfte der Grundseite ist ' + g / 2 + NB + 'cm. ') + spyL('-', 'h', s, g / 2, 'cm')); }
      if (t === 'q') { x = one([4, 5, 6, 8, 10, 30]); h = Math.sqrt(2 * x * x); return pwIn('Ein Quadrat hat ' + x + NB + 'cm lange Seiten. Wie lang ist die Diagonale? Runde auf eine Stelle.', '', ['d ≈ ' + krN(spy1(h)) + ' cm'], 'q' + x, spyL('+', 'd', x, x, 'cm')); }
      q = RF(); return rfItem(q[0], q[1], q[2]);
    });
  };

  GEN.spysachaufgaben = function () {
    // [Text, Zeichnung, art, x, y, Einheit, Antwort in Hundertsteln, Erklärung]
    var L = pwT([[5, 3], [13, 5], [10, 6], [6, 2], [4, 1], [7, 2]]), P = pwT([[12, 5], [4, 3], [8, 6], [24, 7], [6, 3]]), W = pwT([[120, 50], [80, 60], [40, 30], [90, 120], [60, 25]]), D = pwT([[8, 3], [6, 4], [12, 8], [10, 4], [16, 6]]), B = pwT([[80, 45], [40, 30], [64, 36], [120, 90]]);
    var HK = pwT([['Eine Leiter steht schräg an der Wand. Gesucht ist die Länge der Leiter.', 'h'], ['Eine Leiter steht schräg an der Wand. Gesucht ist die Höhe an der Wand.', 'k'], ['Gesucht ist die Diagonale von einem Bildschirm.', 'h'], ['Gesucht ist der Abstand der Leiter von der Wand.', 'k'], ['Gesucht ist der direkte Weg quer über eine rechteckige Wiese.', 'h'], ['Gesucht ist die Länge einer schrägen Rampe.', 'h'], ['Die Länge der Rampe ist bekannt. Gesucht ist ihre Höhe.', 'k']]);
    var it = function (text, bild, art, x, y, eh, n, vor) { var s = art === '+' ? x * x + y * y : x * x - y * y, w = Math.sqrt(s); return pwIn(text + (spyE(w) ? '' : ' Runde auf eine Stelle.'), bild, [(n === 'd' ? 'd ' : '? ') + (spyE(w) ? '= ' : '≈ ') + krN(spy1(w)) + ' ' + eh], text, (vor || '') + spyL(art, n, x, y, eh)); };
    return shuffle(['l', 'l', 'p', 'p', 'w', 'd', 'd', 'b', 'k', 'k']).map(function (t) {
      var q, x;
      if (t === 'l') { q = L(); x = Math.sqrt(q[0] * q[0] - q[1] * q[1]); return it('Eine ' + q[0] + NB + 'm lange Leiter steht ' + q[1] + NB + 'm von der Wand entfernt. Wie hoch reicht sie?', spyD(q[1], x, [q[1] + ' m', q[0] + ' m', '?'], 0, { b: 200, h: 180 }), '-', q[0], q[1], 'm', 'b', S('Die Leiter ist die Hypotenuse. ')); }
      if (t === 'p') { q = P(); return it('Eine Rampe beginnt ' + q[0] + NB + 'm vor einer ' + q[1] + NB + 'm hohen Mauer. Wie lang ist die Rampe?', spyD(q[0], q[1], [q[0] + ' m', '?', q[1] + ' m'], 0, { b: 230, h: 130 }), '+', q[0], q[1], 'm', 'c', S('Die Rampe ist die Hypotenuse. ')); }
      if (t === 'w') { q = W(); return it('Der Fußweg führt ' + q[0] + NB + 'm und dann ' + q[1] + NB + 'm um eine Wiese. Wie lang ist der direkte Weg quer über die Wiese?', spyD(q[0], q[1], [q[0] + ' m', '?', q[1] + ' m'], 0, { b: 220, h: 130 }), '+', q[0], q[1], 'm', 'c', S('Der direkte Weg ist die Hypotenuse. ')); }
      if (t === 'd') { q = D(); return it('Ein Haus ist ' + q[0] + NB + 'm breit. Das Dach ist in der Mitte ' + q[1] + NB + 'm hoch. Wie lang ist eine Dachseite?', spyG(q[0], Math.sqrt(q[0] * q[0] / 4 + q[1] * q[1]), q[0] + ' m', '?', q[1] + ' m'), '+', q[0] / 2, q[1], 'm', 's', S('Die Hälfte der Breite ist ' + q[0] / 2 + NB + 'm. ')); }
      if (t === 'b') { q = B(); return it('Ein Bildschirm ist ' + q[0] + NB + 'cm breit und ' + q[1] + NB + 'cm hoch. Wie lang ist die Diagonale?', spyR(q[0], q[1], q[0] + ' cm', q[1] + ' cm'), '+', q[0], q[1], 'cm', 'd'); }
      q = HK(); return zwC('Hypotenuse oder Kathete?', story(q[0]), q[1], [['h', 'Hypotenuse'], ['k', 'Kathete']], S(q[1] === 'h' ? 'Die gesuchte Seite liegt gegenüber vom rechten Winkel.' : 'Die gesuchte Seite liegt am rechten Winkel.'), 1);
    });
  };
  TIP.spyseiten = S('Suche zuerst den rechten Winkel. Die Hypotenuse liegt gegenüber.');
  TIP.spysatz = S('Die beiden Quadrate über den Katheten sind zusammen so groß wie das Quadrat über der Hypotenuse.');
  TIP.spyhypotenuse = S('Quadriere beide Katheten. Addiere. Ziehe die Wurzel.');
  TIP.spykathete = S('Die Hypotenuse steht vorn. Quadriere, subtrahiere, ziehe die Wurzel.');
  TIP.spyprobe = S('Rechtwinklig heißt: a² + b² ist genauso groß wie c². c ist die längste Seite.');
  TIP.spyfiguren = S('Diagonale im Rechteck: addieren. Höhe im gleichschenkligen Dreieck: erst die Grundseite halbieren, dann subtrahieren.');
  TIP.spysachaufgaben = S('Hypotenuse gesucht: addieren. Kathete gesucht: subtrahieren. Du darfst den Taschenrechner benutzen.');

  // ============================================================ Pyramide, Kegel und Kugel (Jahrgang 9 und 10, lernzieldifferent, 29.12.2026)
  // Gerechnet wird mit 3,14 in Hundertsteln (krN, krZ, krOk). Bilder: spkP = Pyramide im Schrägbild, spkK = Kegel, spkB = Kugel, spkNp/spkNk = Netze.
  var SPKG = { quadrat: [[0, 0], [6, 0], [6, 6], [0, 6]], rechteck: [[0, 0], [7, 0], [7, 4], [0, 4]], dreieck: [[0, 0], [6, 0], [2.2, 6]], sechseck: [[1.5, 0], [4.5, 0], [6, 2.6], [4.5, 5.2], [1.5, 5.2], [0, 2.6]] };
  function spkTx(T, x, y, z, an, c) { var b = z.length * 12.5; T.push([x - (an === 'end' ? b : an === 'start' ? 0 : b / 2), y - 22], [x + (an === 'start' ? b : an === 'end' ? 0 : b / 2), y + 7]); return tx(x, y, z, 24, c || INK, 700, an); }
  function spkMa(T, x, y1, y2, z) { return ln(x, y1, x, y2, PYR, 4) + ln(x - 7, y1, x + 7, y1, PYR, 4) + ln(x - 7, y2, x + 7, y2, PYR, 4) + spkTx(T, x + 14, (y1 + y2) / 2 + 8, z, 'start'); }
  // Pyramide: art = Grundfläche, W = Breite, H = Höhe; o: a, b = Texte an den Kanten, h = Text der Höhe, hs = Text der Seitenhöhe, l = Daten zum Nachrechnen
  function spkP(art, W, H, o) {
    o = o || {}; var p = SPKG[art], n = p.length, e = W / Math.max.apply(0, p.map(function (q) { return q[0]; })), kx = .331, ky = .2586, mx = 0, my = 0, s = '', T, i, j;
    p.forEach(function (q) { mx += q[0] / n; my += q[1] / n; });
    var X = function (x, y, z) { return [x * e + y * e * kx, -(z || 0) - y * e * ky]; }, G = p.map(function (q) { return X(q[0], q[1]); }), S0 = X(mx, my, H), M = X(mx, my), v = [];
    for (i = 0; i < n; i++) { j = (i + 1) % n; var u = [p[j][0] - p[i][0], p[j][1] - p[i][1]], w = [mx - p[i][0], my - p[i][1], H / e], N = [u[1] * w[2], -u[0] * w[2], u[0] * w[1] - u[1] * w[0]]; v.push(N[0] * kx - N[1] + N[2] * ky > 0); }
    T = G.concat([S0]);
    for (i = 0; i < n; i++) if (v[i]) { j = (i + 1) % n; s += pyPg([G[i], G[j], S0], p[j][1] !== p[i][1] && i !== v.indexOf(true) ? KPS : KPF); }
    for (i = 0; i < n; i++) { j = (i + 1) % n; var k = v[i] || v[(i + n - 1) % n]; s += ln(G[i][0], G[i][1], G[j][0], G[j][1], INK, v[i] ? 4 : 3, v[i] ? '' : KPD) + ln(G[i][0], G[i][1], S0[0], S0[1], INK, k ? 4 : 3, k ? '' : KPD); }
    if (o.h) s += ln(M[0], M[1], S0[0], S0[1], PYR, 4, '8 6');
    if (o.hs) { var f = [(G[0][0] + G[1][0]) / 2, 0], hx = S0[0] + (f[0] - S0[0]) * .42, hy = S0[1] * .58, x2 = hx - W * .42; s += ln(f[0], f[1], S0[0], S0[1], PYR, 5) + ln(hx, hy, x2, hy, PYR, 2.5) + spkTx(T, x2 - 6, hy + 8, o.hs, 'end'); }
    if (o.a) s += spkTx(T, (G[0][0] + G[1][0]) / 2, 30, o.a, 'middle');
    var r = Math.max.apply(0, T.map(function (q) { return q[0]; }));
    if (o.b) { s += spkTx(T, (G[1][0] + G[2][0]) / 2 + 10, (G[1][1] + G[2][1]) / 2 + 18, o.b, 'start'); r = Math.max(r, T[T.length - 1][0]); }
    if (o.h) s += spkMa(T, r + 16, S0[1], M[1], o.h);
    return pySv(T, '<g class="spk" data-l="' + (o.l || '') + '">' + s + '</g>', o.mw);
  }
  function spkK(W, H, o) {   // Kegel; o: m = r oder d, t = Text unten, h = Text der Höhe, um = Spitze unten
    o = o || {}; var r = W / 2, q = r * .3, T = [[-r, 0], [r, H + q]], s;
    if (o.um) return pySv([[-r, -q], [r, H]], '<path d="M' + -r + ' 0L0 ' + H + 'L' + r + ' 0z" fill="' + KPF + '" stroke="' + INK + '" stroke-width="4" stroke-linejoin="round"/><ellipse cx="0" cy="0" rx="' + r + '" ry="' + q + '" fill="' + KPT + '" stroke="' + INK + '" stroke-width="4"/>');
    s = '<path d="M' + -r + ' ' + H + 'A' + r + ' ' + q + ' 0 0 0 ' + r + ' ' + H + 'L0 0z" fill="' + KPF + '" stroke="' + INK + '" stroke-width="4" stroke-linejoin="round"/><path d="M' + -r + ' ' + H + 'A' + r + ' ' + q + ' 0 0 1 ' + r + ' ' + H + '" fill="none" stroke="' + INK + '" stroke-width="3" stroke-dasharray="' + KPD + '"/>';
    if (o.h) s += ln(0, 0, 0, H, PYR, 4, '8 6');
    if (o.m) s += ln(o.m === 'd' ? -r : 0, H, r, H, PYR, 5) + '<circle cx="0" cy="' + H + '" r="5" fill="' + INK + '"/>' + spkTx(T, 0, H + q + 30, o.t, 'middle');
    if (o.h) s += spkMa(T, r + 16, 0, H, o.h);
    return pySv(T, '<g class="spk" data-l="' + (o.l || '') + '">' + s + '</g>', o.mw);
  }
  function spkB(W, m, t, l) {   // Kugel
    var r = W / 2, q = r * .3, T = [[-r, -r], [r, r]], s = '<circle cx="0" cy="0" r="' + r + '" fill="' + KPF + '" stroke="' + INK + '" stroke-width="4"/><path d="M' + -r + ' 0A' + r + ' ' + q + ' 0 0 0 ' + r + ' 0" fill="none" stroke="' + INK + '" stroke-width="3"/><path d="M' + -r + ' 0A' + r + ' ' + q + ' 0 0 1 ' + r + ' 0" fill="none" stroke="' + INK + '" stroke-width="3" stroke-dasharray="' + KPD + '"/>';
    if (m) s += ln(m === 'd' ? -r : 0, 0, r, 0, PYR, 5) + '<circle cx="0" cy="0" r="5" fill="' + INK + '"/>' + spkTx(T, 0, r + 30, t, 'middle');
    return pySv(T, '<g class="spk" data-l="' + (l || '') + '">' + s + '</g>');
  }
  function spkSt(q, f) { return pyPg(q, f).replace('/>', ' stroke="' + INK + '" stroke-width="4" stroke-linejoin="round"/>'); }
  function spkNp(n, a, h) {   // Netz der Pyramide mit n Ecken
    var R0 = a / 2 / Math.sin(Math.PI / n), d = a / 2 / Math.tan(Math.PI / n) + h, w0 = -Math.PI / 2 - Math.PI / n, E = [], D = [], i, w, s;
    for (i = 0; i < n; i++) { w = w0 + 2 * Math.PI * i / n; E.push([R0 * Math.cos(w), R0 * Math.sin(w)]); w += Math.PI / n; D.push([d * Math.cos(w), d * Math.sin(w)]); }
    s = spkSt(E, PYG); for (i = 0; i < n; i++) s += spkSt([E[i], E[(i + 1) % n], D[i]], KPF);
    return pySv(E.concat(D), s);
  }
  function spkNk(r, l) { var a = Math.PI * r / l, x = l * Math.sin(a), y = l * Math.cos(a); return pySv([[-Math.max(x, r), 0], [Math.max(x, r), l + 2 * r]], '<path d="M0 0L' + f1(-x) + ' ' + f1(y) + 'A' + l + ' ' + l + ' 0 0 0 ' + f1(x) + ' ' + f1(y) + 'z" fill="' + KPF + '" stroke="' + INK + '" stroke-width="4" stroke-linejoin="round"/><circle cx="0" cy="' + (l + r) + '" r="' + r + '" fill="' + PYG + '" stroke="' + INK + '" stroke-width="4"/>'); }
  // Werte in Hundertsteln: glatt oder auf eine Stelle gerundet
  function spkE(x) { return Math.abs(x - Math.round(x)) < 1e-6; }
  function spkR(x) { return spkE(x) ? Math.round(x) : Math.round(x / 10 + 1e-9) * 10; }
  function spkOk(x) { return spkE(x) ? krOk(Math.round(x)) : spkR(x) % 100 !== 0; }
  function spkZ(x) { return spkE(x) ? ' = ' : ' ≈ '; }
  function spkRu(x) { return spkE(x) ? '' : ' Runde auf eine Stelle nach dem Komma.'; }
  function spkEr(n, x, e) { return n + spkZ(x) + krN(spkR(x)) + ' ' + e; }
  function spkEz(n, x, e) { return n + spkZ(x) + krZ(spkR(x)) + ' ' + e; }
  function spkVk(r, h) { return 314 * r * r * h / 3; }
  function spkVb(r) { return 4 * 314 * r * r * r / 3; }
  function spkZieh(f, ok) { var x; do x = f(); while (!ok(x)); return x; }
  function spkOhne(f) { var L = {}; return function () { var x, k = 0; do { x = f(); } while (L[x] && ++k < 40); L[x] = 1; return x; }; }   // gleiche Zahlen möglichst nicht zweimal

  function spkKl(z) { return '<span style="font-size:.86em">' + z + '</span>'; }

  GEN.spkerkennen = function () {
    var W = ['Pyramide', 'Kegel', 'Kugel', 'keins'], WH = ['Die Grundfläche ist ein Vieleck. Die Seiten sind Dreiecke mit einer gemeinsamen Spitze.', 'Die Grundfläche ist ein Kreis. Der Körper läuft zu einer Spitze.', 'Der Körper ist überall rund und hat keine Ecken.', 'Der Körper hat keine Spitze und ist keine Kugel.'];
    var K = pwT([[spkP('quadrat', 120, 110), 0], [spkP('sechseck', 120, 130), 0], [spkP('dreieck', 130, 130), 0], [spkP('quadrat', 160, 70), 0], [spkK(110, 130), 1], [spkK(150, 65), 1], [spkK(110, 130, { um: 1 }), 1], [spkB(140), 2], [spkB(90), 2], [pyZ('', '', '', 100, 100), 3], [pyP(PYV.dreieck, 7, 20), 3], [pyP(PYV.rechteck, 7, 20), 3]]);
    var A = pwT([['ein Fußball', 2], ['eine Eiswaffel, unten spitz', 1], ['ein Kirchturmdach mit vier Seiten', 0], ['eine Murmel', 2], ['eine Pylone auf der Straße', 1], ['eine Konservendose', 3], ['ein Zelt mit Spitze und viereckigem Boden', 0], ['ein Schuhkarton', 3], ['ein Globus', 2]]);
    var N = pwT([[spkNp(4, 60, 75), 'Pyramide mit Quadrat', 'Ein Quadrat und vier Dreiecke.'], [spkNp(6, 40, 70), 'Pyramide mit Sechseck', 'Ein Sechseck und sechs Dreiecke.'], [spkNp(3, 80, 80), 'Pyramide mit Dreieck', 'Ein Dreieck in der Mitte und drei weitere Dreiecke.'], [spkNk(38, 115), 'Kegel', 'Ein Kreis und ein Teil von einem großen Kreis.'], [pyNz(30, 70, 1), 'Zylinder', 'Zwei Kreise und ein Rechteck.']]), NN = ['Pyramide mit Quadrat', 'Pyramide mit Sechseck', 'Pyramide mit Dreieck', 'Kegel', 'Zylinder'];
    var RF = pwT([['Eine Pyramide hat eine Spitze.', 'r', 'Dort treffen sich alle Seitenflächen.'], ['Die Grundfläche eines Kegels ist ein Dreieck.', 'f', 'Die Grundfläche ist ein Kreis.'], ['Eine Kugel hat keine Ecken und keine Kanten.', 'r', 'Sie ist überall rund.'], ['Die Seitenflächen einer Pyramide sind Rechtecke.', 'f', 'Die Seitenflächen sind Dreiecke.'], ['Die Höhe geht von der Spitze gerade nach unten.', 'r', 'Sie endet auf der Grundfläche.'], ['Ein Kegel hat zwei Spitzen.', 'f', 'Ein Kegel hat nur eine Spitze.']]);
    var Z = pwT([['dreieck', 3, 0], ['quadrat', 4, 1], ['sechseck', 6, 2], ['quadrat', 4, 2], ['sechseck', 6, 0], ['dreieck', 3, 1]]);
    return shuffle(['k', 'k', 'k', 'k', 'a', 'a', 'n', 'n', 'z', 'r']).map(function (t) {
      var q, n;
      if (t === 'k' || t === 'a') { q = t === 'k' ? K() : A(); return zwC('Welcher Körper ist das?', t === 'k' ? zuG(q[0]) : big(q[0], 'sm'), W[q[1]], W.map(function (z) { return [z, '<span style="font-size:.8em">' + z + '</span>']; }), S(WH[q[1]]), 2); }
      if (t === 'n') { q = N(); return pwM('Zu welchem Körper gehört das Netz?', zuG(q[0]), spkKl(q[1]), shuffle(NN.filter(function (z) { return z !== q[1]; })).slice(0, 2).map(spkKl), S(q[2])); }
      if (t === 'z') { q = Z(); n = q[1]; return zuAsk('Wie viele ' + ['Ecken', 'Kanten', 'Flächen'][q[2]] + ' hat diese Pyramide?', zuG(spkP(q[0], 130, 120, { l: n })), [n + 1, 2 * n, n + 1][q[2]], ['Ecken', 'Kanten', 'Flächen'][q[2]], [n + ' Ecken unten und die Spitze: ' + n + ' + 1 = ' + (n + 1) + '.', n + ' Kanten unten und ' + n + ' zur Spitze: 2 · ' + n + ' = ' + 2 * n + '.', n + ' Dreiecke und die Grundfläche: ' + n + ' + 1 = ' + (n + 1) + '.'][q[2]]); }
      q = RF(); return rfItem(q[0], q[1], q[2]);
    });
  };

  GEN.spkopyramide = function () {
    var zz = spkOhne(function () { return spkZieh(function () { return [R(2, 12), R(3, 15)]; }, function (x) { return x[1] > x[0] / 2 && x[0] * x[1] % 2 === 0; }); });
    var F = pwT([['Ein Zelt ohne Boden hat vier Dreiecke. Jedes Dreieck hat 3 m². Wie viel Stoff braucht man?', 12, 'm²', '4 · 3 = 12.'], ['Ein Glasdach hat vier Dreiecke. Jedes Dreieck hat 6 m². Wie viel Glas braucht man?', 24, 'm²', '4 · 6 = 24.'], ['Eine Schachtel ist eine Pyramide: G = 50 cm², M = 120 cm². Wie viel Pappe braucht man?', 170, 'cm²', '50 + 120 = 170.'], ['Eine Pyramide hat G = 36 cm² und M = 84 cm². Wie groß ist die Oberfläche?', 120, 'cm²', '36 + 84 = 120.'], ['Ein Turmdach hat vier Dreiecke. Jedes Dreieck hat 15 m². Wie groß ist die Dachfläche?', 60, 'm²', '4 · 15 = 60.']]);
    return shuffle(['d', 'd', 'd', 'o', 'o', 'o', 'w', 'w', 'f', 'f']).map(function (t) {
      var q, a, h, d, e;
      if (t === 'd' || t === 'o') {
        q = zz(); a = q[0]; h = q[1]; d = a * h / 2; e = a < 6 && h < 8 ? one(['cm', 'm']) : 'cm'; var b = zuG(spkP('quadrat', 130, 115, { a: 'a = ' + a + ' ' + e, hs: h + ' ' + e, l: 'O|' + a + '|' + h }));
        if (t === 'd') return { kind: 'inp', head: S('Berechne ein Dreieck und den Mantel. Die rote Linie ist die Seitenhöhe.'), body: b + tgC([S('Dreieck') + ' = ' + pyF(d) + ' ' + e + '²', 'M = 4 · ' + pyF(d) + ' = ' + pyF(4 * d) + ' ' + e + '²']), ans: 'd' + q, why: S(pyT('Dreieck: ' + a + ' · ' + h + ' : 2 = ' + d + '. Mantel: 4 · ' + d + ' = ' + 4 * d + '.')) };
        return { kind: 'inp', head: S('Berechne die Oberfläche. Die rote Linie ist die Seitenhöhe.'), body: b + tgC(['G = ' + pyF(a * a) + ' ' + e + '²', 'M = 4 · ' + pyF(d) + ' = ' + pyF(4 * d) + ' ' + e + '²', 'O = ' + pyF(a * a + 4 * d) + ' ' + e + '²']), ans: 'o' + q, why: S(pyT('G = ' + a + ' · ' + a + ' = ' + a * a + '. Ein Dreieck: ' + a + ' · ' + h + ' : 2 = ' + d + '. M = ' + 4 * d + '. O = ' + a * a + ' + ' + 4 * d + ' = ' + (a * a + 4 * d) + '.')) };
      }
      if (t === 'w') {
        a = R(3, 9); h = R(5, 12); d = R(5, 30); q = one([['Grundfläche: a = ' + a + ' cm', a + ' · ' + a, [a + ' · 4', a + ' · ' + a + ' : 2'], 'Die Grundfläche ist ein Quadrat: a · a.'], ['Ein Dreieck: a = ' + a + ' cm, Seitenhöhe ' + (h + 5) + ' cm', a + ' · ' + (h + 5) + ' : 2', [a + ' · ' + (h + 5), a + ' + ' + (h + 5)], 'Dreieck: a mal Seitenhöhe geteilt durch 2.'], ['Mantel: Ein Dreieck hat ' + d + ' cm².', '4 · ' + d, [d + ' : 4', d + ' · ' + d], 'Der Mantel besteht aus vier gleichen Dreiecken.'], ['Oberfläche: G = ' + a * a + ' cm², M = ' + 4 * d + ' cm²', a * a + ' + ' + 4 * d, ['2 · ' + a * a + ' + ' + 4 * d, a * a + ' · ' + 4 * d], 'Eine Pyramide hat nur eine Grundfläche: O = G + M.']]);
        return pwM('Welche Rechnung passt?', big(pyT(q[0]), 'sm'), q[1], q[2], S(q[3]));
      }
      q = F(); return zuAsk(pyT(q[0]), '', q[1], q[2], q[3]);
    });
  };

  GEN.spkvpyramide = function () {
    var ex = function (x) { return spkOk(100 * x); }, zg = spkOhne(function () { return spkZieh(function () { return [R(4, 60), R(2, 12)]; }, function (x) { return x[0] * x[1] % 3 === 0; }); });
    var zp = spkOhne(function () { return spkZieh(function () { return [R(2, 10), R(3, 12)]; }, function (x) { return ex(x[0] * x[0] * x[1] / 3); }); }), zr = spkOhne(function () { return spkZieh(function () { return [R(4, 12), R(2, 8), R(3, 12)]; }, function (x) { return x[0] > x[1] && x[0] * x[1] * x[2] % 3 === 0; }); });
    var zq = pwT([30, 45, 60, 90, 120, 150, 240, 600, 36, 75]);
    return shuffle(['q', 'q', 'g', 'g', 'g', 'p', 'p', 'p', 'r', 'r']).map(function (t) {
      var q, V, e = 'cm', G;
      if (t === 'q') { q = zq(); return zuAsk('Ein Quader hat das Volumen ' + fmt(q) + NB + 'cm³. Eine Pyramide hat die gleiche Grundfläche und die gleiche Höhe. Wie groß ist ihr Volumen?', '', q / 3, 'cm³', 'Die Pyramide passt dreimal in den Quader: ' + q + ' : 3 = ' + q / 3 + '.'); }
      if (t === 'g') { q = zg(); e = q[0] < 25 ? one(['cm', 'm']) : e; V = q[0] * q[1] / 3; return zuAsk(pyT('Berechne das Volumen der Pyramide mit V = G · h : 3.'), big(pyT('G = ' + q[0] + ' ' + e + '²; h = ' + q[1] + ' ' + e), 'sm'), V, e + '³', q[0] + ' · ' + q[1] + ' : 3 = ' + V + '.'); }
      if (t === 'p') { q = zp(); G = q[0] * q[0]; V = 100 * G * q[1] / 3; return pyIn('Die Grundfläche ist ein Quadrat. Berechne das Volumen.' + spkRu(V), spkP('quadrat', 130, 115, { a: 'a = ' + q[0] + ' cm', h: 'h = ' + q[1] + ' cm', l: 'V|' + q[0] + '|' + q[0] + '|' + q[1] }), ['G = ' + pyF(G) + ' cm²', spkEr('V', V, 'cm³')], 'p' + q, pyT('G = ' + q[0] + ' · ' + q[0] + ' = ' + G + '. ' + G + ' · ' + q[1] + ' : 3' + spkEz('', V, '').trimEnd() + '.')); }
      q = zr(); G = q[0] * q[1]; V = G * q[2] / 3; return pyIn('Die Grundfläche ist ein Rechteck. Berechne das Volumen.', spkP('rechteck', 140, 110, { a: q[0] + ' cm', b: q[1] + ' cm', h: 'h = ' + q[2] + ' cm', l: 'V|' + q[0] + '|' + q[1] + '|' + q[2] }), ['G = ' + pyF(G) + ' cm²', 'V = ' + pyF(V) + ' cm³'], 'r' + q, pyT('G = ' + q[0] + ' · ' + q[1] + ' = ' + G + '. ' + G + ' · ' + q[2] + ' : 3 = ' + V + '.'));
    });
  };

  GEN.spkvkegel = function () {
    var z = spkOhne(function () { return spkZieh(function () { return [R(1, 10), R(2, 15)]; }, function (x) { return krOk(krA(x[0])) && spkOk(spkVk(x[0], x[1])); }); }), zq = pwT([30, 45, 60, 90, 120, 150, 240, 600, 36, 75]), zr = pwT([4, 6, 8, 10, 12, 14, 18, 20]);
    var F = pwT([['Eine Eiswaffel ist oben 6' + NB + 'cm breit und 10' + NB + 'cm tief. Wie viel Eis passt hinein?', 3, 10], ['Ein Trichter hat r = 6 cm und h = 9 cm. Wie groß ist sein Volumen?', 6, 9], ['Eine Kerze ist ein Kegel mit r = 5 cm und h = 12 cm. Wie viel Wachs steckt darin?', 5, 12], ['Ein Haufen Kies ist ein Kegel. Er ist 4 m breit und 2 m hoch. Wie viel Kies ist das?', 2, 2, 'm'], ['Ein Papierkegel hat d = 8 cm und h = 9 cm. Wie groß ist sein Volumen?', 4, 9]]);
    return shuffle(['q', 'q', 'r', 'r', 'r', 'd', 'd', 'h', 'f', 'f']).map(function (t) {
      var q, V, G, d, e;
      if (t === 'q') { q = zq(); return zuAsk('Ein Zylinder hat das Volumen ' + fmt(q) + NB + 'cm³. Ein Kegel hat die gleiche Grundfläche und die gleiche Höhe. Wie groß ist sein Volumen?', '', q / 3, 'cm³', 'Der Kegel passt dreimal in den Zylinder: ' + q + ' : 3 = ' + q / 3 + '.'); }
      if (t === 'h') { q = zr(); return zuAsk('Ein Kegel hat den Durchmesser d = ' + q + NB + 'cm. Wie groß ist der Radius?', '', q / 2, 'cm', q + ' : 2 = ' + q / 2 + '.'); }
      if (t === 'f') { q = F(); e = q[3] || 'cm'; V = spkVk(q[1], q[2]); return pyIn(pyT(q[0]) + spkRu(V), '', [spkEr('V', V, e + '³')], q[0], pyT('Radius: ' + q[1] + ' ' + e + '. G = 3,14 · ' + q[1] + ' · ' + q[1] + ' = ' + krZ(krA(q[1])) + '. ' + krZ(krA(q[1])) + ' · ' + q[2] + ' : 3' + spkEz('', V, '').trimEnd() + '.')); }
      q = z(); d = t === 'd'; G = krA(q[0]); V = spkVk(q[0], q[1]);
      return pyIn('Berechne das Volumen vom Kegel.' + spkRu(V), spkK(120, 115, { m: t, t: (d ? 'd = ' + 2 * q[0] : 'r = ' + q[0]) + ' cm', h: 'h = ' + q[1] + ' cm', l: 'K|' + (d ? 'd|' + 2 * q[0] : 'r|' + q[0]) + '|' + q[1] }), (d ? ['r = ' + pyF(q[0]) + ' cm'] : []).concat(['G = ' + krN(G) + ' cm²', spkEr('V', V, 'cm³')]), t + q, pyT((d ? 'r = ' + 2 * q[0] + ' : 2 = ' + q[0] + '. ' : '') + 'G = 3,14 · ' + q[0] + ' · ' + q[0] + ' = ' + krZ(G) + '. ' + krZ(G) + ' · ' + q[1] + ' : 3' + spkEz('', V, '').trimEnd() + '.'));
    });
  };

  GEN.spkokugel = function () {
    var ok = function (r) { return krOk(4 * krA(r)); }, L = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 15, 20, 30].filter(ok), zr = pwT(L), zd = pwT(L), zk = pwT([10, 20, 25, 7, 50, 12, 100, 40]), zw = pwT([2, 3, 4, 5, 6, 7, 8, 9, 10]);
    var F = pwT([['Ein Fußball hat einen Durchmesser von 22 cm. Wie groß ist seine Oberfläche?', 11], ['Ein Basketball hat einen Radius von 12 cm. Wie groß ist seine Oberfläche?', 12], ['Eine Lampe ist eine Kugel mit d = 30 cm. Wie viel Glas braucht man?', 15], ['Ein Sitzball hat einen Durchmesser von 60 cm. Wie viel Stoff braucht man für den Bezug?', 30], ['Eine Holzkugel mit r = 5 cm wird bemalt. Wie groß ist die Fläche?', 5]]);
    return shuffle(['k', 'k', 'r', 'r', 'r', 'd', 'd', 'w', 'w', 'f']).map(function (t) {
      var q, O, d, u;
      if (t === 'k') { q = zk(); return zuAsk('Ein Kreis hat den Flächeninhalt ' + q + NB + 'cm². Eine Kugel hat den gleichen Radius. Wie groß ist ihre Oberfläche?', '', 4 * q, 'cm²', 'Die Oberfläche ist so groß wie vier Kreise: 4 · ' + q + ' = ' + 4 * q + '.'); }
      if (t === 'w') { q = zw(); d = Math.random() < .5; u = function (x) { return '4 · 3,14 · ' + x + ' · ' + x; }; return pwM('Welche Rechnung passt zur Oberfläche der Kugel?', big(pyT(d ? 'd = ' + 2 * q + ' cm' : 'r = ' + q + ' cm'), 'sm'), u(q), [u(d ? 2 * q : 2 * q), '3,14 · ' + q + ' · ' + q], S(d ? 'Der Radius ist die Hälfte: ' + q + NB + 'cm. Dann rechnest du 4 · 3,14 · r · r.' : 'Setze den Radius zweimal ein: 4 · 3,14 · r · r.')); }
      if (t === 'f') { q = F(); O = 4 * krA(q[1]); return pyIn(pyT(q[0]), '', [spkEr('O', O, 'cm²')], q[0], pyT('Radius: ' + q[1] + ' cm. 4 · 3,14 · ' + q[1] + ' · ' + q[1] + ' = ' + krZ(O) + '.')); }
      d = t === 'd'; q = d ? zd() : zr(); O = 4 * krA(q);
      return pyIn('Berechne die Oberfläche der Kugel.', spkB(140, t, (d ? 'd = ' + 2 * q : 'r = ' + q) + ' cm', 'B|' + (d ? 'd|' + 2 * q : 'r|' + q)), (d ? ['r = ' + pyF(q) + ' cm'] : []).concat([spkEr('O', O, 'cm²')]), t + q, pyT((d ? 'r = ' + 2 * q + ' : 2 = ' + q + '. ' : '') + '4 · 3,14 · ' + q + ' · ' + q + ' = ' + krZ(O) + '.'));
    });
  };

  var SPKOV = [['Ein Ball wird mit Luft gefüllt.', 'v'], ['Ein Globus wird mit Papier beklebt.', 'o'], ['Ein Turmdach wird mit Ziegeln gedeckt.', 'o'], ['Eine Kerze wird aus Wachs gegossen.', 'v'], ['Ein runder Tank wird mit Wasser gefüllt.', 'v'], ['Ein Zelt wird aus Stoff genäht.', 'o'], ['Eine Waffel wird mit Eis gefüllt.', 'v'], ['Eine Holzkugel wird bemalt.', 'o'], ['Ein Ball wird mit Leder überzogen.', 'o'], ['Sand wird zu einem Kegel aufgeschüttet.', 'v']];
  function spkOv(q) { return zwC('Oberfläche oder Volumen?', story(q[0]), q[1], [['o', 'Oberfläche'], ['v', 'Volumen']], S(q[1] === 'o' ? 'Etwas kommt außen drauf: Oberfläche.' : 'Etwas füllt den Körper: Volumen.'), 1); }
  GEN.spkvkugel = function () {
    var L = [1, 2, 3, 4, 5, 6, 8, 9, 10, 11, 12, 15].filter(function (r) { return spkOk(spkVb(r)); }), zr = pwT(L), zd = pwT(L), zh = pwT([2, 3, 4, 5, 6, 7, 8, 9, 10, 20]), zo = pwT(SPKOV);
    var F = pwT([['Eine Kugel Eis hat einen Radius von 2 cm. Wie viel Eis ist das?', 2], ['Eine Murmel hat r = 1 cm. Wie viel Glas steckt darin?', 1], ['Eine Bowlingkugel hat einen Durchmesser von 22 cm. Wie groß ist ihr Volumen?', 11], ['Ein Gastank ist eine Kugel mit r = 6 m. Wie viel Gas passt hinein?', 6, 'm'], ['Ein Ball hat einen Durchmesser von 20 cm. Wie groß ist sein Volumen?', 10]]);
    return shuffle(['h', 'h', 'h', 'r', 'r', 'r', 'd', 'o', 'o', 'f']).map(function (t) {
      var q, V, d, e, c;
      if (t === 'h') { q = zh(); if (Math.random() < .35 && q > 2 && q < 10) return pwM('Was bedeutet das?', big(pwH(q, 3), 'sm'), q + ' · ' + q + ' · ' + q, [q + ' · 3', q + ' + ' + q + ' + ' + q], S('„Hoch drei“ heißt: dreimal der gleiche Faktor. ') + q + ' · ' + q + ' · ' + q + ' = ' + q * q * q + '.'); return pyIn('Berechne.', '', [pwH(q, 3) + ' = ' + pyF(q * q * q)], 'h' + q, q + ' · ' + q + ' · ' + q + ' = ' + fmt(q * q * q) + '.'); }
      if (t === 'o') return spkOv(zo());
      if (t === 'f') { q = F(); e = q[2] || 'cm'; V = spkVb(q[1]); return pyIn(pyT(q[0]) + spkRu(V), '', [spkEr('V', V, e + '³')], q[0], pyT('Radius: ' + q[1] + ' ' + e + '. ' + q[1] + ' · ' + q[1] + ' · ' + q[1] + ' = ' + fmt(q[1] * q[1] * q[1]) + '. 4 · 3,14 · ' + fmt(q[1] * q[1] * q[1]) + ' : 3' + spkEz('', V, '').trimEnd() + '.')); }
      d = t === 'd'; q = d ? zd() : zr(); V = spkVb(q); c = q * q * q;
      return pyIn('Berechne das Volumen der Kugel.' + spkRu(V), spkB(140, t, (d ? 'd = ' + 2 * q : 'r = ' + q) + ' cm', 'B|' + (d ? 'd|' + 2 * q : 'r|' + q)), (d ? ['r = ' + pyF(q) + ' cm'] : []).concat([pwH('r', 3) + ' = ' + pyF(c), spkEr('V', V, 'cm³')]), t + q, pyT((d ? 'r = ' + 2 * q + ' : 2 = ' + q + '. ' : '') + q + ' · ' + q + ' · ' + q + ' = ' + fmt(c) + '. 4 · 3,14 · ' + fmt(c) + ' : 3' + spkEz('', V, '').trimEnd() + '.'));
    });
  };

  GEN.spksachaufgaben = function () {
    var zo = pwT(SPKOV), f3 = '4 · π · ' + pwH('r', 3) + ' : 3', f2 = '4 · π · r · r';
    var FO = pwT([['Volumen', spkP('quadrat', 120, 110), 'G · h : 3', ['G + M', 'G · h'], 'Der Körper hat eine Spitze. Darum teilst du durch 3.'], ['Oberfläche', spkP('quadrat', 120, 110), 'G + M', ['G · h : 3', '2 · G + M'], 'Eine Pyramide hat eine Grundfläche und einen Mantel.'], ['Volumen', spkK(110, 120), 'G · h : 3', ['G · h', f2], 'Der Körper hat eine Spitze. Darum teilst du durch 3.'], ['Oberfläche', spkB(130, 'r', 'r'), f2, [f3, 'π · r · r'], 'Die Oberfläche ist so groß wie vier Kreise.'], ['Volumen', spkB(130, 'r', 'r'), f3, [f2, 'G · h : 3'], 'Beim Volumen steht der Radius hoch drei.'], ['Volumen', pyZ('', '', '', 100, 100), 'G · h', ['G · h : 3', 'G + M'], 'Ein Zylinder hat keine Spitze. Du teilst nicht durch 3.']]);
    // [Text, Zeichnung, Name, Wert in Hundertsteln, Einheit, Erklärung]
    var P = function (a, h, e) { return spkP('quadrat', 130, 115, { a: a + ' ' + e, h: h + ' ' + e }); }, K = function (r, h, e) { return spkK(120, 110, { m: 'd', t: 2 * r + ' ' + e, h: h + ' ' + e }); };
    var A = pwT([[3, 2], [4, 3], [6, 4], [5, 3], [3, 4]].map(function (q) { var V = q[0] * q[0] * q[1] / 3; return ['Ein Zelt ist eine Pyramide. Der Boden ist ein Quadrat mit ' + q[0] + ' m langen Seiten. Das Zelt ist ' + q[1] + ' m hoch. Wie viel Luft ist darin?', P(q[0], q[1], 'm'), 'V', 100 * V, 'm³', 'Volumen: ' + q[0] + ' · ' + q[0] + ' = ' + q[0] * q[0] + '. ' + q[0] * q[0] + ' · ' + q[1] + ' : 3 = ' + V + '.']; }));
    var D = pwT([[6, 4], [5, 8], [4, 7], [8, 5], [3, 6]].map(function (q) { return ['Ein Turmdach hat vier gleiche Dreiecke. Jedes ist unten ' + q[0] + ' m breit. Die Seitenhöhe ist ' + q[1] + ' m. Wie groß ist die Dachfläche?', spkP('quadrat', 120, 120, { a: q[0] + ' m', hs: q[1] + ' m' }), 'M', 200 * q[0] * q[1], 'm²', 'Ein Dreieck: ' + q[0] + ' · ' + q[1] + ' : 2 = ' + q[0] * q[1] / 2 + '. Vier Dreiecke: ' + 2 * q[0] * q[1] + '.']; }));
    var S1 = pwT([[2, 3, 'm'], [3, 2, 'm'], [5, 6, 'cm'], [4, 9, 'cm'], [3, 5, 'm']].map(function (q) { var V = spkVk(q[0], q[1]), w = q[2] === 'm' ? 'Ein Haufen Sand' : 'Eine Kerze'; return [w + ' ist ein Kegel. ' + (q[2] === 'm' ? 'Er' : 'Sie') + ' ist unten ' + 2 * q[0] + ' ' + q[2] + ' breit und ' + q[1] + ' ' + q[2] + ' hoch. Wie viel ' + (q[2] === 'm' ? 'Sand' : 'Wachs') + ' ist das?', K(q[0], q[1], q[2]), 'V', V, q[2] + '³', 'Radius: ' + q[0] + ' ' + q[2] + '. G = 3,14 · ' + q[0] + ' · ' + q[0] + ' = ' + krZ(krA(q[0])) + '. ' + krZ(krA(q[0])) + ' · ' + q[1] + ' : 3 = ' + krZ(Math.round(V)) + '.']; }));
    var B = pwT([[20, 'o'], [15, 'o'], [2, 'v'], [6, 'v'], [10, 'o']].map(function (q) { var r = q[0], x = q[1] === 'o' ? 4 * krA(r) : spkVb(r); return q[1] === 'o' ? ['Ein Wasserball hat einen Durchmesser von ' + 2 * r + ' cm. Wie viel Folie braucht man?', spkB(130, 'd', 2 * r + ' cm'), 'O', x, 'cm²', 'Oberfläche: 4 · 3,14 · ' + r + ' · ' + r + ' = ' + krZ(x) + '.'] : ['Ein Tank ist eine Kugel mit ' + r + ' m Radius. Wie viel Wasser passt hinein?', spkB(130, 'r', r + ' m'), 'V', x, 'm³', 'Volumen: ' + r + ' · ' + r + ' · ' + r + ' = ' + r * r * r + '. 4 · 3,14 · ' + r * r * r + ' : 3' + spkEz('', x, '').trimEnd() + '.']; }));
    return shuffle(['o', 'o', 'm', 'm', 'm', 'a', 'a', 'd', 's', 'b']).map(function (t) {
      var q;
      if (t === 'o') return spkOv(zo());
      if (t === 'm') { q = FO(); return pwM('Welche Formel passt? Gesucht ist: ' + q[0], zuG(q[1]), q[2], q[3], S(q[4])); }
      q = { a: A, d: D, s: S1, b: B }[t](); return pyIn(pyT(q[0]) + spkRu(q[3]), q[1].replace(/(\d) (cm|m)</g, '$1\u00a0$2<'), [spkEr(q[2], q[3], q[4])], q[0], pyT(q[5]));
    });
  };
  TIP.spkerkennen = S('Vieleck unten und Spitze oben: Pyramide. Kreis unten und Spitze oben: Kegel. Überall rund: Kugel.');
  TIP.spkopyramide = S('Dreieck: a mal Seitenhöhe geteilt durch 2. Der Mantel besteht aus vier Dreiecken. O = G + M.');
  TIP.spkvpyramide = S('Berechne zuerst die Grundfläche. Dann rechnest du G mal h geteilt durch 3.');
  TIP.spkvkegel = S('G = 3,14 · r · r. Dann V = G · h : 3. Du darfst den Taschenrechner benutzen.');
  TIP.spkokugel = S('O = 4 · 3,14 · r · r. Ist der Durchmesser gegeben, teile zuerst durch 2.');
  TIP.spkvkugel = S('Berechne zuerst r · r · r. Dann V = 4 · 3,14 · r³ : 3.');
  TIP.spksachaufgaben = S('Außen drauf: Oberfläche. Etwas füllt den Körper: Volumen. Du darfst den Taschenrechner benutzen.');

  // ============================================================ Lineare Gleichungssysteme (Jahrgang 9 und 10, lernzieldifferent, 29.12.2026)
  // Eine Gerade ist [m, b]; m darf negativ sein. Schnittpunkte und Lösungen sind immer natürliche Zahlen.
  var LGF = ['#1E6EF4', '#d9480f'];
  function lgL(m, b) { return m < 0 ? '−' + tgL(-m, b) : tgL(m, b); }
  function lgG(g) { return 'y = ' + lgL(g[0], g[1]); }
  function lgY(g, x) { return g[0] * x + g[1]; }
  function lgR(g, x) { var m = g[0], b = g[1], y = lgY(g, x); return m < 0 ? b + ' − ' + (m === -1 ? '' : -m + ' · ') + x + ' = ' + y : m === 1 ? (b ? x + ' + ' + b + ' = ' + y : String(x)) : m + ' · ' + x + (b ? ' + ' + b : '') + ' = ' + y; }
  // Gleichungssystem als zwei Zeilen; z = Texte statt der Gleichungen, n = Namen statt I und II
  function lgZ(z, n) { n = n || ['I', 'II']; return '<span style="display:inline-grid;grid-template-columns:auto auto;gap:0 .7em;text-align:left;line-height:1.75;white-space:nowrap;letter-spacing:0"><b>' + n[0] + '</b><span>' + z[0] + '</span><b>' + n[1] + '</b><span>' + z[1] + '</span></span>'; }
  function lgS(a, b, n) { return lgZ([lgG(a), lgG(b)], n); }
  // Koordinatensystem mit bis zu zwei Geraden; o: s = Schnittpunkt zeigen, sonst wie fuK
  function lgK(X, Y, L, o) {
    o = o || {}; var X0 = 52, Y0 = 34 + (2 * Y + 1) * 21, px = function (x) { return X0 + x * 42; }, py = function (y) { return Y0 - y * 42; }, s = '', gl = L.length > 1 && L[0][0] === L[1][0] && L[0][1] === L[1][1];
    L.forEach(function (g, i) {
      var m = g[0], b = g[1], xe = Math.min(X, m > 0 ? (Y - b) / m : m < 0 ? b / -m : X), ye = m * xe + b, t = gl ? (i ? 'I, II' : '') : L.length > 1 ? ['I', 'II'][i] : '', c = L.length > 1 ? LGF[i] : AC;
      s += ln(px(0), py(b), px(xe), py(ye), c, gl && !i ? 10 : 5, gl && i ? '16 12' : '');
      if (t) s += ye >= Y - .01 ? tx(px(xe), py(Y) - 8, t, 24, gl ? INK : c, 800) : tx(px(xe) + 9, py(ye) + (ye < .3 ? -8 : 8), t, 24, gl ? INK : c, 800, 'start');
    });
    if (o.s) s += '<circle cx="' + px(o.s[0]) + '" cy="' + py(o.s[1]) + '" r="9" fill="' + INK + '"/>';
    return fuK(X, Y, [], o).replace('<svg ', '<svg data-l="' + L.map(function (g) { return g.join(','); }).join('|') + '" ').replace(/<\/svg>$/, '<g pointer-events="none">' + s + '</g></svg>');
  }
  function lgE(t) { return t.replace(/(\d) (€|cm|Liter|GB)/g, '$1' + NB + '$2'); }   // Zahl und Einheit bleiben in einer Zeile
  function lgNeu(f) { var L = {}; return function () { var q, k = 0; do { q = f(); } while (L[q] && ++k < 40); L[q] = 1; return q; }; }   // möglichst nichts doppelt
  // Zwei Geraden mit gut sichtbarem Schnittpunkt im Bereich 0–4 und 0–7: [I, II, x, y]
  function lgBild() {
    for (;;) {
      var x = R(1, 3), a = [one([1, 1, 2, 2, 3, -1, -2]), 0], b = [one([1, 1, 2, -1, -1]), 0], y = R(1, 6); if (a[0] === b[0]) continue;
      a[1] = y - a[0] * x; b[1] = y - b[0] * x; if (a[1] < 0 || b[1] < 0 || a[1] > 7 || b[1] > 7) continue;
      var e = [a, b].map(function (g) { return Math.min(4, g[0] > 0 ? (7 - g[1]) / g[0] : g[1] / -g[0]); });
      if (e[0] - x < .5 || e[1] - x < .5) continue;
      if (Math.hypot(e[0] - e[1], lgY(a, e[0]) - lgY(b, e[1])) < .9) continue;
      return [a, b, x, y];
    }
  }
  // System zum Gleichsetzen: größere Steigung oben, kein Minus: [I, II, x, y]
  function lgSy(xm, d1) { var d = d1 || R(1, 4), x = R(2, xm || 9), m = R(1, 5), b = R(0, 9); return [[m + d, b], [m, b + d * x], x, (m + d) * x + b]; }
  function lgXY(x, y) { return '<span style="white-space:nowrap">( ' + nin(x, 'sm') + ' | ' + nin(y, 'sm') + ' )</span>'; }
  function lgTab(a, b, xs) { var td = function (z, h) { return '<td style="border:2px solid var(--ink);padding:.2em .5em;min-width:1.6em;text-align:center' + (h ? ';font-weight:800;background:#d2e3fb' : '') + '">' + z + '</td>'; }, r = function (n, f) { return '<tr>' + td(n, 1) + xs.map(function (x) { return td(f(x)); }).join('') + '</tr>'; }; return zuCard('<table data-l="' + a + '|' + b + '" style="border-collapse:collapse;margin:0 auto;font-size:clamp(18px,3.6vw,28px);font-weight:600;letter-spacing:0">' + r('x', function (x) { return x; }) + r('I', function (x) { return lgY(a, x); }) + r('II', function (x) { return lgY(b, x); }) + '</table>'); }
  function lgAnz(a, b) { return a[0] !== b[0] ? 'e' : a[1] !== b[1] ? 'k' : 'u'; }
  function lgAz(body, a, b, why) { return zwC('Wie viele Lösungen gibt es?', body, lgAnz(a, b), [['e', 'eine'], ['k', 'keine'], ['u', 'unendlich viele']], S(why), 1); }

  GEN.lggeraden = function () {
    var z = lgNeu(function () { return [one([1, 2, 3, 4, 5, 6]), R(0, 9)]; }), n = lgNeu(function () { var m = -R(1, 3); return [m, -m * 4 + R(0, 4)]; }), g = lgNeu(function () { return [R(1, 3), R(0, 3)]; }), v = lgNeu(function () { return [R(1, 9), R(1, 20)]; });
    return shuffle(['m', 'm', 's', 's', 't', 't', 'n', 'g', 'z', 'z']).map(function (t) {
      var q, x, i, it;
      if (t === 'm') { q = z(); return tgIn('Schreibe m und b auf.', [lgG(q), 'm = ' + nin(q[0], 'sm') + ' &nbsp; b = ' + nin(q[1], 'sm')], 'm' + q, 'm steht vor dem x: ' + q[0] + '. ' + (q[1] ? 'b steht hinten: ' + q[1] + '.' : 'Hinten steht keine Zahl. Also ist b = 0.') + (q[0] === 1 ? ' x bedeutet 1x.' : '')); }
      if (t === 's') { q = v(); if (Math.random() < .5) q = [-q[0], q[1]]; return zwC('Steigt oder fällt die Gerade?', big(lgG(q), 'sm'), q[0] > 0 ? 's' : 'f', [['s', 'steigt'], ['f', 'fällt']], S(q[0] > 0 ? 'Die Steigung ist positiv. Die Gerade steigt.' : 'Vor dem x steht ein Minus. Die Gerade fällt.'), 2); }
      if (t === 't' || t === 'n') { q = t === 't' ? z() : n(); x = [0, 1, 2, 3, 4]; i = R(1, 4); return fuLu('Welche Zahl fehlt? ' + lgG(q), ['x', 'y'], x, x.map(function (k) { return lgY(q, k); }), i, '', lgR(q, x[i]).indexOf('=') < 0 ? 'y ist so groß wie x.' : 'y = ' + lgR(q, x[i]) + '.'); }
      if (t === 'g') { q = g(); return krIn('Lies m und b ab. Schreibe die Gleichung auf.', lgK(4, 6, [q]), ['y = ' + nin(q[0], 'sm') + ' x + ' + nin(q[1], 'sm')], 'g' + q, 'Die Gerade beginnt bei ' + q[1] + ': b = ' + q[1] + '. Sie geht 1 nach rechts und ' + q[0] + ' nach oben: m = ' + q[0] + '.'); }
      var f = Math.random() < .5; q = f ? [-R(1, 2), R(3, 6)] : [R(1, 3), R(0, 3)];
      var st = Math.random() < .4, X = st ? 0 : 1, Y = lgY(q, X), h = function (r) { return lgK(4, 6, r && !st ? [q] : [], { tap: !r, p: st ? [] : [[0, q[1]]], res: r }); };
      it = { kind: 'tap', head: S('Du zeichnest ' + lgG(q) + '. ' + (st ? 'Tippe auf den Startwert auf der y‑Achse.' : 'Gehe vom × 1 nach rechts und ' + Math.abs(q[0]) + ' nach ' + (f ? 'unten' : 'oben') + '. Tippe auf den Punkt.')), body: '<div class="card gsw" id="lgk">' + h(null) + '</div>', ans: X + '-' + Y, why: S(st ? 'b ist ' + q[1] + '. Der Startwert liegt bei (0|' + Y + ').' : 'Du kommst zum Punkt (1|' + Y + ').') };
      it.after = function (good, a) { var r = [[X, Y, OKC]]; if (!good) { a = a.split('-'); r.push([+a[0], +a[1], NOC]); } document.getElementById('lgk').innerHTML = h(r); };
      return it;
    });
  };

  GEN.lgpaare = function () {
    var sy = lgNeu(function () { return lgSy(5, R(1, 3)); }), RF = pwT([['Die Lösung muss in beide Gleichungen passen.', 'r', 'Beide Gleichungen müssen stimmen.'], ['Bei (3|8) ist y = 3.', 'f', 'Die erste Zahl ist x, die zweite Zahl ist y. Also ist y = 8.'], ['Bei (4|9) ist x = 4.', 'r', 'Die erste Zahl ist x.'], ['Es reicht, wenn Gleichung I stimmt.', 'f', 'Auch Gleichung II muss stimmen.'], ['(2|5) und (5|2) sind das gleiche Zahlenpaar.', 'f', 'Die Reihenfolge ist wichtig: zuerst x, dann y.']]);
    return shuffle(['e', 'e', 'j', 'j', 'j', 'w', 'w', 't', 't', 'r']).map(function (t) {
      var q = sy(), a = q[0], b = q[1], x = q[2], y = q[3], F;
      if (t === 'r') { q = RF(); return rfItem(q[0], q[1], q[2]); }
      if (t === 'e') { F = function (g) { return g[0] === 1 ? nin(x, 'sm') + (g[1] ? ' + ' + g[1] + ' = ' + nin(lgY(g, x), 'sm') : '') : g[0] + ' · ' + nin(x, 'sm') + (g[1] ? ' + ' + g[1] : '') + ' = ' + nin(lgY(g, x), 'sm'); }; return { kind: 'inp', head: S('Setze x = ' + x + ' in beide Gleichungen ein. Rechne.'), body: tgC([lgS(a, b)]) + tgC([lgZ([F(a), F(b)])]), ans: 'e' + q, why: S('I: ' + lgR(a, x) + '. II: ' + lgR(b, x) + '. Beide Male kommt ' + y + ' heraus. Die Lösung ist (' + x + '|' + y + ').') }; }
      if (t === 'j') {
        var ja = Math.random() < .5, X = x, Y = y; if (!ja) { X = x + one([-1, 1]); Y = lgY(Math.random() < .7 ? a : b, X); }
        return fuJn('Ist (' + X + '|' + Y + ') die Lösung?', tgC([lgS(a, b)]), ja, 'I: ' + lgR(a, X) + '. II: ' + lgR(b, X) + '. ' + (ja ? 'Beide Gleichungen passen.' : 'Nur eine Gleichung passt.'));
      }
      if (t === 'w') { F = function (k) { return '(' + k + '|' + lgY(k > x ? b : a, k) + ')'; }; return pwM('Welches Zahlenpaar ist die Lösung?', tgC([lgS(a, b)]), '(' + x + '|' + y + ')', [F(x - 1), F(x + 1)], S('I: ' + lgR(a, x) + '. II: ' + lgR(b, x) + '. Nur dieses Paar passt in beide Gleichungen.'), 3); }
      return { kind: 'inp', head: S('Bei welchem x sind beide Werte gleich? Schreibe die Lösung auf.'), body: lgTab(a, b, [0, 1, 2, 3, 4, 5]) + tgC(['Lösung: ' + lgXY(x, y)]), ans: 't' + q, why: S('In der Spalte x = ' + x + ' steht zweimal die ' + y + '. Die Lösung ist (' + x + '|' + y + ').') };
    });
  };

  GEN.lgablesen = function () {
    var bi = lgNeu(lgBild);
    return shuffle(['s', 's', 's', 's', 't', 't', 'w', 'w', 'p', 'p']).map(function (t) {
      var q = bi(), a = q[0], b = q[1], x = q[2], y = q[3], K = function (o) { return lgK(4, 7, [a, b], o); }, W = 'Vom Schnittpunkt nach unten: x = ' + x + '. Nach links: y = ' + y + '.', it;
      if (t === 's') return { kind: 'inp', head: S('Lies den Schnittpunkt ab.'), body: zuG(K()) + tgC(['S ' + lgXY(x, y)]), ans: 's' + q, why: S(W) };
      if (t === 't') { var h = function (r) { return K({ tap: !r, res: r }); }; it = { kind: 'tap', head: S('Tippe auf den Schnittpunkt.'), body: '<div class="card gsw" id="lgk">' + h(null) + '</div>', ans: x + '-' + y, why: S('Dort treffen sich beide Geraden: S(' + x + '|' + y + ').') }; it.after = function (good, v) { var r = [[x, y, OKC]]; if (!good) { v = v.split('-'); r.push([+v[0], +v[1], NOC]); } document.getElementById('lgk').innerHTML = h(r); }; return it; }
      if (t === 'p') return { kind: 'inp', head: S('Der Schnittpunkt ist S(' + x + '|' + y + '). Mache die Probe: Setze x ein.'), body: zuG(K({ s: [x, y] })) + tgC([lgZ([a, b].map(function (g) { return (g[0] < 0 ? g[1] + ' − ' + (g[0] === -1 ? '' : -g[0] + ' · ') + x : (g[0] === 1 ? '' : g[0] + ' · ') + x + (g[1] ? ' + ' + g[1] : '')) + ' = ' + nin(y, 'sm'); }))]), ans: 'p' + q, why: S('In beiden Gleichungen kommt y = ' + y + ' heraus. Der Schnittpunkt stimmt.') };
      var f = [[x + 1, y], [x, y > 1 ? y - 1 : y + 1], [y, x]].filter(function (p) { return p[0] !== x || p[1] !== y; }).map(function (p) { return '(' + p[0] + '|' + p[1] + ')'; }), r = '(' + x + '|' + y + ')';
      return pwM('Welche Lösung hat das Gleichungssystem?', zuG(K()), r, uniq(f).reverse().slice(0, 2), S(W + ' Zuerst steht x, dann y.'), 3);
    });
  };

  GEN.lganzahl = function () {
    var art = function () { return ['e', 'k', 'u']; }, B = pwT(art().concat('e')), G = pwT(art().concat('k')), bi = lgNeu(lgBild), pa = lgNeu(function () { return [R(1, 9), R(0, 9)]; });
    var RF = pwT([['Parallele Geraden schneiden sich nie.', 'r', 'Darum gibt es dann keine Lösung.'], ['Gleiche Steigung und anderer Startwert: Es gibt eine Lösung.', 'f', 'Die Geraden sind parallel. Es gibt keine Lösung.'], ['Sind beide Gleichungen gleich, gibt es unendlich viele Lösungen.', 'r', 'Die Geraden liegen aufeinander.'], ['Verschiedene Steigungen: Es gibt genau eine Lösung.', 'r', 'Die Geraden schneiden sich in einem Punkt.']]);
    var W = { e: 'Die Geraden schneiden sich. Es gibt eine Lösung.', k: 'Die Geraden sind parallel. Es gibt keine Lösung.', u: 'Die Geraden liegen aufeinander. Jeder Punkt passt. Es gibt unendlich viele Lösungen.' };
    return shuffle(['b', 'b', 'b', 'g', 'g', 'g', 'g', 'p', 'p', 'r']).map(function (t) {
      var a, b, z, q, d;
      if (t === 'r') { q = RF(); return rfItem(q[0], q[1], q[2]); }
      if (t === 'p') { a = pa(); if (a[0] === 1) a = [2, a[1]]; do { d = R(1, 12); } while (d === a[1]); return tgIn('Die Geraden sollen parallel sein. Ergänze die Steigung.', [lgZ([lgG(a), 'y = ' + nin(a[0], 'sm') + ' x + ' + d])], 'p' + a, 'Parallele Geraden haben die gleiche Steigung: m = ' + a[0] + '.'); }
      if (t === 'b') { z = B(); if (z === 'e') { q = bi(); a = q[0]; b = q[1]; } else { a = one([[1, 1], [1, 0], [2, 0], [1, 2], [-1, 4]]); b = z === 'u' ? a : [a[0], a[1] + R(2, 3)]; } return lgAz(zuG(lgK(4, 7, [a, b])), a, b, W[z]); }
      z = G(); a = pa(); b = z === 'u' ? a.slice() : z === 'k' ? [a[0], a[1] + R(1, 6)] : [a[0] + R(1, 3), Math.random() < .3 ? a[1] : R(0, 9)];
      return lgAz(tgC([lgS(a, b)]), a, b, (z === 'e' ? 'Die Steigungen ' + a[0] + ' und ' + b[0] + ' sind verschieden. ' : z === 'k' ? 'Gleiche Steigung, anderer Startwert. ' : 'Beide Gleichungen sind gleich. ') + W[z]);
    });
  };

  GEN.lggleich = function () {
    var sy = lgNeu(function () { return lgSy(9, R(2, 4)); });
    return shuffle(['s', 's', 'u', 'u', 'x', 'x', 'y', 'g', 'g', 'g']).map(function (t) {
      var q = sy(), a = q[0], b = q[1], x = q[2], y = q[3], d = a[0] - b[0], c = b[1] - a[1], G = lgL(a[0], a[1]) + ' = ' + lgL(b[0], b[1]), mx = tgL(b[0], 0), D = lgL(d, a[1]) + ' = ' + b[1];
      if (t === 's') return pwM('Setze die rechten Seiten gleich. Welche Gleichung stimmt?', tgC([lgS(a, b)]), G, [lgL(a[0], b[1]) + ' = ' + lgL(b[0], a[1]), lgL(a[0] + b[0], 0) + ' = ' + (a[1] + b[1])], S('Schreibe ab, was hinter y = steht: ' + G + '.'));
      if (t === 'u') { if (!a[1] || Math.random() < .5) return pwM('Bringe x auf eine Seite. Was machst du zuerst?', big(G, 'sm'), '− ' + mx, ['+ ' + mx, ': ' + (b[0] > 1 ? b[0] : a[0])], S('Ziehe auf beiden Seiten ' + mx + ' ab. Dann heißt es ' + D + '.'), 3); return pwM('Was machst du jetzt?', big(D, 'sm'), '− ' + a[1], ['+ ' + a[1], ': ' + d], S('Ziehe auf beiden Seiten ' + a[1] + ' ab. Dann heißt es ' + d + 'x = ' + c + '.'), 3); }
      if (t === 'x') return { kind: 'inp', head: S('Löse die Gleichung nach x auf.'), body: tgC([G, D].concat(a[1] ? [d + 'x = ' + nin(c, 'sm')] : [], ['x = ' + nin(x, 'sm')])), ans: 'x' + q, why: S((a[1] ? b[1] + ' − ' + a[1] + ' = ' + c + '. ' : '') + c + ' : ' + d + ' = ' + x + '.') };
      if (t === 'y') return tgIn('Du weißt schon: x = ' + x + '. Berechne y.', [lgG(b), 'y = ' + nin(y, 'sm')], 'y' + q, 'y = ' + lgR(b, x) + '.');
      return { kind: 'inp', head: S('Löse das Gleichungssystem.'), body: tgC([lgS(a, b), 'x = ' + nin(x, 'sm') + ' &nbsp; y = ' + nin(y, 'sm')]), ans: 'g' + q, why: S('Gleichsetzen: ' + G + '. Dann ist ' + d + 'x = ' + c + ', also x = ' + x + '. Einsetzen: y = ' + lgR(b, x) + '.') };
    });
  };

  // Tarife: [Text fest, Text je Stück, Einheit von x (Mehrzahl), kleinste und größte Werte m, Beispiel für Tarif ohne festen Preis]
  var LGT = [['Handy', ' € fest, dann ', ' € für jedes GB', 'GB'], ['E-Scooter', ' € zum Start, dann ', ' € für jede Stunde', 'Stunden'], ['Taxi', ' € Grundpreis, dann ', ' € für jeden Kilometer', 'Kilometer'], ['Kletterhalle', ' € für die Ausrüstung, dann ', ' € für jede Stunde', 'Stunden'], ['Fitnessstudio', ' € Anmeldung, dann ', ' € für jeden Monat', 'Monate', 15, 25]];
  function lgTx(T, g) { return lgE((g[1] ? g[1] + T[1] : 'kein fester Preis, ') + g[0] + T[2]); }
  function lgTt(T, a, b) { return '<div class="card story"><b>' + T[0] + '</b><br>A: ' + lgTx(T, a) + '<br>B: ' + lgTx(T, b) + '</div>'; }
  function lgAz1(n, T) { return n === 1 ? { GB: 'ein GB', Stunden: 'eine Stunde', Kilometer: 'einen Kilometer', Monate: 'einen Monat' }[T[3]] : (T[3] === 'GB' ? n : zz(n)) + ' ' + T[3]; }
  // A: höherer fester Preis, B: höherer Preis je Stück; gleich teuer bei x: [A, B, x, y]
  function lgTa(x) { var d = R(1, 3), m = R(2, 4), b = R(1, 6); x = x || R(2, 6); return [[m, b + d * x], [m + d, b], x, (m + d) * x + b]; }
  GEN.lgtarife = function () {
    var tz = pwT(LGT), tg = pwT(LGT.slice(0, 4)), ta = lgNeu(function () { return lgTa(); }), tk = lgNeu(function () { var x = R(1, 2), c = R(0, 2); return [[1, c + x], [2, c], x, c + 2 * x]; });
    return shuffle(['g', 'g', 'g', 'b', 'b', 'p', 'p', 'k', 'k', 'l']).map(function (t) {
      var T, q, n, a, b, A, B;
      if (t === 'g') { T = tz(); a = [T[4] ? R(T[4], T[5]) : R(2, 9), Math.random() < .25 && !T[4] ? 0 : T[4] ? 10 * R(2, 5) : R(2, 15)]; if (a[0] === a[1]) a[1]++; return { kind: 'inp', head: S('Schreibe die Gleichung zum Tarif auf.'), body: story(T[0] + ': ' + lgTx(T, a)) + tgC(['y = ' + nin(a[0], 'sm') + ' x + ' + nin(a[1], 'sm')]), ans: 'g' + a, why: S('Der Preis für jedes Stück ist m = ' + a[0] + '. ' + (a[1] ? 'Einmal zahlst du ' + a[1] + ' €: b = ' + a[1] + '.' : 'Es gibt keinen festen Preis: b = 0.')) }; }
      if (t === 'k' || t === 'l') {
        q = tk(); a = q[0]; b = q[1]; var K = zuG(lgK(5, 7, [a, b]).replace(/>I</, '>A<').replace(/>II</, '>B<'));
        if (t === 'l') return { kind: 'inp', head: S('Wann kosten beide Tarife gleich viel? x sind Stunden, y ist der Preis in €.'), body: K + tgC(['bei ' + nin(q[2], 'sm') + ' h und ' + nin(q[3], 'sm') + ' €']), ans: 'l' + q, why: S('Lies den Schnittpunkt ab: (' + q[2] + '|' + q[3] + ').') };
        do { n = R(b[1] ? 0 : 1, 4); } while (n === q[2] || lgY(b, n) > 7); return zwC(n ? 'x sind Stunden, y ist der Preis in €. Was ist für ' + (n === 1 ? 'eine Stunde' : zz(n) + ' Stunden') + ' günstiger?' : 'x sind Stunden, y ist der Preis in €. Welcher Tarif hat den kleineren festen Preis?', K, n > q[2] ? 'A' : 'B', [['A', 'Tarif A'], ['B', 'Tarif B']], S(n ? 'Die Gerade ' + (n > q[2] ? 'A' : 'B') + ' liegt bei x = ' + n + ' weiter unten.' : 'B beginnt auf der y‑Achse weiter unten.'), 2);
      }
      q = ta(); T = tg(); a = q[0]; b = q[1];
      if (t === 'b') return { kind: 'inp', head: S('Wann kosten beide Tarife gleich viel?'), body: lgTt(T, a, b) + tgC(['x = ' + nin(q[2], 'sm') + ' ' + T[3]]), ans: 'b' + q, why: S('Gleichsetzen: ' + lgL(b[0], b[1]) + ' = ' + lgL(a[0], a[1]) + '. ' + tgL(b[0] - a[0], 0) + ' = ' + (a[1] - b[1]) + ', also x = ' + q[2] + '. Beide kosten dann ' + q[3] + ' €.') };
      do { n = R(1, 10); } while (n === q[2]); A = lgY(a, n); B = lgY(b, n);
      return zwC('Was ist für ' + lgAz1(n, T) + ' günstiger?', lgTt(T, a, b), A < B ? 'A' : 'B', [['A', 'Tarif A'], ['B', 'Tarif B']], S('A: ' + lgR(a, n) + ' €. B: ' + lgR(b, n) + ' €.'), 2);
    });
  };

  GEN.lgsach = function () {
    // f(I, II) → [Text, Frage, was ist x, was ist y, Einheit x, Einheit y]; I hat die größere Steigung und den kleineren Anfang
    var F = [
      function (a, b) { return ['Mila hat ' + a[1] + ' € gespart. Jede Woche kommen ' + a[0] + ' € dazu. Can hat ' + b[1] + ' € gespart. Jede Woche kommen ' + b[0] + ' € dazu.', 'Wann haben beide gleich viel Geld?', 'Anzahl der Wochen', 'Geld in €', 'Wochen', '€']; },
      function (a, b) { return ['Pflanze I ist ' + a[1] + ' cm hoch und wächst jede Woche ' + a[0] + ' cm. Pflanze II ist ' + b[1] + ' cm hoch und wächst jede Woche ' + b[0] + ' cm.', 'Wann sind beide gleich hoch?', 'Anzahl der Wochen', 'Höhe in cm', 'Wochen', 'cm']; },
      function (a, b) { return ['In Becken I stehen ' + a[1] + ' Liter. Jede Minute kommen ' + a[0] + ' Liter dazu. In Becken II stehen ' + b[1] + ' Liter. Jede Minute kommen ' + b[0] + ' Liter dazu.', 'Wann ist in beiden gleich viel Wasser?', 'Anzahl der Minuten', 'Wasser in Litern', 'Minuten', 'Liter']; },
      function (a, b) { return ['Lieferdienst I nimmt ' + a[1] + ' € fest und ' + a[0] + ' € pro Gast. Lieferdienst II nimmt ' + b[1] + ' € fest und ' + b[0] + ' € pro Gast.', 'Bei wie vielen Gästen kosten beide gleich viel?', 'Anzahl der Gäste', 'Preis in €', 'Gäste', '€']; }];
    var fz = pwT(F.concat(F, F)), sy = lgNeu(function () { var d = R(1, 4), x = R(2, 10), m = R(2, 5), b = R(2, 9); return [[m + d, b], [m, b + d * x], x, (m + d) * x + b]; });
    return shuffle(['w', 'w', 'w', 'v', 'v', 'g', 'g', 'l', 'l', 'l']).map(function (t) {
      var q = sy(), a = q[0], b = q[1], x = q[2], y = q[3], f = fz()(a, b), d = a[0] - b[0], c = b[1] - a[1], st = story(lgE(f[0]));
      if (t === 'w') return pwM('Welches Gleichungssystem passt?', st, lgS(a, b), [lgS([a[1], a[0]], [b[1], b[0]]), lgS([a[0], b[1]], [b[0], a[1]])], S('Der Anfangswert ist b. Was jedes Mal dazukommt, ist m.'));
      if (t === 'v') { var ix = Math.random() < .6; return pwM('Wofür steht ' + (ix ? 'x' : 'y') + '?', story(lgE(f[0] + ' ' + f[1])), f[ix ? 2 : 3], [f[ix ? 3 : 2]], S('x ist die ' + f[2] + '. y ist: ' + f[3] + '.'), 1); }
      if (t === 'g') return { kind: 'inp', head: S('Ergänze die beiden Gleichungen.'), body: st + tgC([lgZ([a, b].map(function (g) { return 'y = ' + nin(g[0], 'sm') + ' x + ' + nin(g[1], 'sm'); }))]), ans: 'g' + q, why: S('I: ' + lgG(a) + '. II: ' + lgG(b) + '.') };
      return { kind: 'inp', head: S(f[1]), body: st + tgC([lgS(a, b), 'x = ' + nin(x, 'sm') + ' ' + f[4], 'y = ' + nin(y, 'sm') + ' ' + f[5]]), ans: 'l' + q, why: S('Gleichsetzen: ' + lgL(a[0], a[1]) + ' = ' + lgL(b[0], b[1]) + '. ' + tgL(d, 0) + ' = ' + c + ', also x = ' + x + '. y = ' + lgR(b, x) + '.') };
    });
  };
  TIP.lggeraden = S('y = mx + b: Bei b beginnt die Gerade auf der y‑Achse. m ist die Steigung.');
  TIP.lgpaare = S('Die erste Zahl ist x, die zweite ist y. Setze x in beide Gleichungen ein.');
  TIP.lgablesen = S('Gehe vom Schnittpunkt nach unten zu x. Dann nach links zu y.');
  TIP.lganzahl = S('Verschiedene Steigungen: eine Lösung. Gleiche Steigung und anderer Startwert: keine Lösung.');
  TIP.lggleich = S('Setze die rechten Seiten gleich. Bringe x auf eine Seite. Setze x ein und berechne y.');
  TIP.lgtarife = S('Was du einmal zahlst, ist b. Was jedes Mal dazukommt, ist m. Beim Graphen ist günstiger, was weiter unten liegt.');
  TIP.lgsach = S('Schreibe zuerst auf, was x und y sind. Stelle dann zwei Gleichungen auf und setze sie gleich.');

  // ============================================================ Quadratische Funktionen (Jahrgang 10, lernzieldifferent, 29.12.2026)
  // Eine Parabel ist [a, d, e] und steht für y = a(x − d)² + e. Negative Zahlen werden mit der Minus-Taste eingegeben (neg: true).
  function qpZ(x) { return (x < 0 ? '−' : '') + String(Math.abs(x)).replace('.', ','); }
  function qpY(p, x) { return p[0] * (x - p[1]) * (x - p[1]) + p[2]; }
  function qpT(p) { var a = p[0], d = p[1], e = p[2]; return '<span style="white-space:nowrap">y = ' + (a === 1 ? '' : a === -1 ? '−' : qpZ(a)) + (d ? '(x ' + (d > 0 ? '−' : '+') + ' ' + Math.abs(d) + ')²' : 'x²') + (e ? (e > 0 ? ' + ' : ' − ') + Math.abs(e) : '') + '</span>'; }
  function qpS(p) { return 'S(' + qpZ(p[1]) + '|' + qpZ(p[2]) + ')'; }
  // Koordinatensystem mit Parabeln; o: p = Punkte ●, tap, res, von/bis = Bereich der Kurve, xt/yt = Achsentexte
  function qpK(x0, x1, y0, y1, L, o) {
    o = o || {}; var U = 32, lx = o.yt ? 46 : 26, X0 = lx + (-x0 + .5) * U, Y0 = 22 + (y1 + .5) * U + (o.yt ? 20 : 0), W = lx + (x1 - x0 + 1) * U + 26, H = Y0 + (-y0 + .5) * U + (y0 ? 6 : 30) + (o.xt ? 26 : 0), s = '', i, j;
    var px = function (x) { return X0 + x * U; }, py = function (y) { return Y0 - y * U; }, l = px(x0 - .5), r = px(x1 + .5), t = py(y1 + .5), b = py(y0 ? y0 - .5 : 0);
    for (i = x0; i <= x1; i++) s += ln(px(i), t, px(i), b, '#d5d5d5', 1.5);
    for (j = y0; j <= y1; j++) s += ln(l, py(j), r, py(j), '#d5d5d5', 1.5);
    s += ln(x0 ? l : X0, Y0, r + 4, Y0, INK, 3.5) + ln(X0, b, X0, t - 4, INK, 3.5) + '<path d="M' + (r + 16) + ' ' + Y0 + 'l-14 -7v14zM' + X0 + ' ' + (t - 16) + 'l-7 14h14z" fill="' + INK + '"/>';
    for (i = x0; i <= x1; i++) if (i) s += ln(px(i), Y0 - 5, px(i), Y0 + 5, INK, 3) + tx(px(i), Y0 + 24, qpZ(i), 18, INK, 600);
    for (j = y0; j <= y1; j++) if (j) s += ln(X0 - 5, py(j), X0 + 5, py(j), INK, 3) + tx(X0 - 9, py(j) + 6, qpZ(j), 18, INK, 600, 'end');
    s += o.xt ? tx(r + 16, Y0 + 48, o.xt, 18, INK, 800, 'end') + tx(X0 - 30, t - 20, o.yt, 18, INK, 800, 'start') : tx(r + 12, Y0 - 13, 'x', 20, INK, 800) + tx(X0 + 16, t - 2, 'y', 20, INK, 800);
    if (!o.xt && x0 >= 0) s += tx(X0 - 9, Y0 + 22, '0', 18, INK, 600, 'end');
    L.forEach(function (p, k) {
      var q = [], x, y, v = o.von === undefined ? x0 - .5 : o.von, w = o.bis === undefined ? x1 + .5 : o.bis;
      for (i = 0; i <= 200; i++) { x = v + (w - v) * i / 200; y = qpY(p, x); if (y <= y1 + .45 && y >= y0 - (y0 ? .45 : .001)) q.push(f1(px(x)) + ' ' + f1(py(y))); }
      s += '<path d="M' + q.join('L') + '" fill="none" stroke="' + (k ? '#d9480f' : AC) + '" stroke-width="5" stroke-linejoin="round" stroke-linecap="round" pointer-events="none"/>';
    });
    (o.p || []).forEach(function (q) { s += '<circle cx="' + px(q[0]) + '" cy="' + py(q[1]) + '" r="8" fill="' + INK + '" pointer-events="none"/>'; });
    if (o.tap) for (i = x0; i <= x1; i++) for (j = y0; j <= y1; j++) s += '<g class="tp" data-v="' + i + '/' + j + '"><circle cx="' + px(i) + '" cy="' + py(j) + '" r="15" fill="transparent"/><circle cx="' + px(i) + '" cy="' + py(j) + '" r="4" fill="#8aa"/></g>';
    (o.res || []).forEach(function (q) { s += cr(px(q[0]), py(q[1]), q[2], 11, 6); });
    return '<svg class="gsv' + (o.tap ? ' tapk' : '') + '" data-l="' + L.map(function (p) { return p.join(','); }).join('|') + '" viewBox="0 0 ' + W + ' ' + H + '" style="max-width:' + (o.mw || Math.round(W * 1.05)) + 'px;margin:0 auto;letter-spacing:0">' + s + '</svg>';
  }
  function qpB(t) { return t.replace(/ = /g, NB + '=' + NB).replace(/(\d) (m|cm)(?![a-zäöü])/g, '$1' + NB + '$2'); }   // „x = 3“ und „6 m“ bleiben in einer Zeile
  function qpIn(head, bild, zl, ans, why, neg) { return { kind: 'inp', neg: !!neg, head: S(qpB(head)), body: (bild ? zuG(bild) : '') + tgC(zl), ans: ans, why: S(qpB(why)) }; }
  function qpP(n, x, y) { return '<span style="white-space:nowrap">' + n + '( ' + nin(x, 'sm') + ' | ' + nin(y, 'sm') + ' )</span>'; }
  function qpTap(head, h, X, Y, why) {   // h(o) zeichnet das Bild
    var it = { kind: 'tap', head: S(qpB(head)), body: '<div class="card gsw" id="qpk">' + h({ tap: 1 }) + '</div>', ans: X + '/' + Y, why: S(why) };
    it.after = function (good, a) { var r = [[X, Y, OKC]]; if (!good) { a = a.split('/'); r.push([+a[0], +a[1], NOC]); } document.getElementById('qpk').innerHTML = h({ res: r }); };
    return it;
  }
  function qpM(head, body, r, f, why, cols) { return pwM(head, body, r, uniq(f).filter(function (z) { return z !== r; }).slice(0, 2), S(why), cols); }
  function qpQ(x) { var k = x < 0 ? '(' + qpZ(x) + ')' : String(x); return k + ' · ' + k + ' = ' + x * x; }

  GEN.qpquadrat = function () {
    var zp = lgNeu(function () { return R(1, 12); }), zn = lgNeu(function () { return -R(1, 12); }), zq = lgNeu(function () { return R(1, 12); });
    var RF = pwT([['Das Quadrat einer Zahl ist nie negativ.', 'r', 'Minus mal Minus ergibt Plus.'], ['(−3)² ist −9.', 'f', '(−3) · (−3) = 9.'], ['4 und −4 haben das gleiche Quadrat.', 'r', 'Beide Male ergibt sich 16.'], ['5² ist 10.', 'f', '5 · 5 = 25.'], ['0² ist 0.', 'r', '0 · 0 = 0.']]);
    return shuffle(['p', 'p', 'n', 'n', 'n', 'z', 'z', 'w', 't', 'r']).map(function (t) {
      var x, q;
      if (t === 'r') { q = RF(); return rfItem(q[0], q[1], q[2]); }
      if (t === 'p') { x = zp(); return qpIn('Quadriere die Zahl.', '', [pwH(x, 2) + ' = ' + nin(x * x, 'sm')], 'p' + x, qpQ(x) + '.'); }
      if (t === 'n') { x = zn(); return qpIn('Quadriere die negative Zahl.', '', [pwH('(' + qpZ(x) + ')', 2) + ' = ' + nin(x * x, 'sm')], 'n' + x, qpQ(x) + '. Minus mal Minus ergibt Plus.'); }
      if (t === 'z') { x = zq(); return qpIn('Welche zwei Zahlen haben das Quadrat ' + x * x + '?', '', [nin(x, 'sm') + ' und − ' + nin(x, 'sm')], 'z' + x, qpQ(x) + ' und ' + qpQ(-x) + '.'); }
      if (t === 'w') { x = R(3, 12); return qpM('Welche Rechnung passt?', big(pwH(x, 2), 'sm'), x + ' · ' + x, [x + ' · 2', x + ' + ' + x], 'Quadrieren heißt: Du multiplizierst die Zahl mit sich selbst.', 3); }
      var a = one([-3, -2, 0]), xs = [0, 1, 2, 3, 4].map(function (k) { return a + k; }), i = R(0, 4); return fuLu('Welche Zahl fehlt? y = x²', ['x', 'y'], xs.map(qpZ), xs.map(function (k) { return k * k; }), i, '', qpQ(xs[i]) + '.');
    });
  };

  GEN.qpnormal = function () {
    var N = [1, 0, 0], K = function (o) { return qpK(-3, 3, 0, 9, [N], o); }, zx = pwT([-3, -2, -1, 0, 1, 2, 3]), zt = pwT([-3, -2, -1, 1, 2, 3]), zy = pwT([1, 4, 9]), zs = lgNeu(function () { return R(1, 9) * one([-1, 1]); }), zj = lgNeu(function () { return R(2, 10) * one([-1, 1, 1]); });
    var RF = pwT([['Der Scheitelpunkt der Normalparabel ist S(0|0).', 'r', 'Das ist der tiefste Punkt.'], ['Die Normalparabel zeichnest du mit dem Lineal.', 'f', 'Sie ist eine runde Kurve.'], ['Links und rechts von der y‑Achse sieht die Normalparabel gleich aus.', 'r', 'Sie ist symmetrisch.'], ['Die Normalparabel geht durch den Punkt (2|2).', 'f', 'Bei x = 2 ist y = 4.']]);
    return shuffle(['l', 'l', 'l', 'x', 't', 't', 'j', 'j', 's', 'r']).map(function (t) {
      var x, y, q;
      if (t === 'r') { q = RF(); return rfItem(q[0], q[1], q[2]); }
      if (t === 'l') { x = zx(); return qpIn('Lies ab: Wie groß ist y bei x = ' + qpZ(x) + '?', K(), ['y = ' + nin(x * x, 'sm')], 'l' + x, 'Gehe von ' + qpZ(x) + ' nach oben zur Kurve und dann zur y‑Achse: y = ' + x * x + '.'); }
      if (t === 'x') { y = zy(); x = Math.sqrt(y); return qpIn('Bei welchen zwei x ist y = ' + y + '?', K(), ['x = ' + nin(x, 'sm') + ' und x = − ' + nin(x, 'sm')], 'x' + y, 'Rechts bei ' + x + ' und links bei −' + x + ' ist die Kurve gleich hoch.'); }
      if (t === 't') { x = zt(); return qpTap('Du zeichnest y = x². Tippe auf den Punkt bei x = ' + qpZ(x) + '.', function (o) { return qpK(-3, 3, 0, 9, o.res ? [N] : [], o); }, x, x * x, qpQ(x) + '. Der Punkt ist (' + qpZ(x) + '|' + x * x + ').'); }
      if (t === 's') { x = zs(); return qpIn('Welcher Punkt Q liegt auf der anderen Seite der Normalparabel gleich hoch?', '', ['P(' + qpZ(x) + '|' + x * x + ')', qpP('Q', -x, x * x)], 's' + x, 'y bleibt gleich. Bei x ändert sich das Vorzeichen: Q(' + qpZ(-x) + '|' + x * x + ').', true); }
      x = zj(); var ja = Math.random() < .5; y = ja ? x * x : one([2 * Math.abs(x), x * x + 1, x * x - 1, -x * x]); if (y === x * x) ja = true;
      return fuJn('Liegt der Punkt P auf der Normalparabel?', big('P(' + qpZ(x) + '|' + qpZ(y) + ')', 'sm'), ja, qpQ(x) + '. ' + (ja ? 'Das passt zu P.' : 'P hat aber y = ' + qpZ(y) + '.'));
    });
  };

  GEN.qpver = function () {
    var ze = lgNeu(function () { return [1, 0, R(1, 9) * one([-1, 1])]; }), zg = pwT([-4, -3, -2, -1, 1, 2, 3, 4]), zy = lgNeu(function () { return [R(-4, 4), R(1, 9) * one([-1, 1])]; });
    return shuffle(['s', 's', 's', 'w', 'g', 'g', 't', 'y', 'y', 'b']).map(function (t) {
      var p = ze(), e = p[2], q, W = 'Die Zahl hinter x² zeigt den Scheitelpunkt: ' + qpS(p) + '.';
      if (t === 's') return qpIn('Schreibe den Scheitelpunkt auf.', '', [qpT(p), 'S( 0 | ' + nin(e, 'sm') + ' )'], 's' + e, W, true);
      if (t === 'w') return zwC('Wohin ist die Normalparabel verschoben?', big(qpT(p), 'sm'), e > 0 ? 'o' : 'u', [['o', 'nach oben'], ['u', 'nach unten']], S((e > 0 ? 'Plus heißt nach oben. ' : 'Minus heißt nach unten. ') + W), 2);
      if (t === 'b') return qpM('Die Normalparabel wird ' + Math.abs(e) + ' nach ' + (e > 0 ? 'oben' : 'unten') + ' verschoben. Welche Gleichung passt?', '', qpT(p), [qpT([1, 0, -e]), qpT([Math.abs(e) + 1, 0, 0])], (e > 0 ? 'Nach oben heißt Plus.' : 'Nach unten heißt Minus.') + ' Die Zahl steht hinter x².');
      if (t === 'g' || t === 't') {
        e = zg(); p = [1, 0, e]; q = function (o) { return qpK(-3, 3, e < 0 ? -4 : 0, e < 0 ? 5 : 8, [p], o); };
        if (t === 't') return qpTap('Tippe auf den Scheitelpunkt.', q, 0, e, 'Der tiefste Punkt ist ' + qpS(p) + '.');
        return qpM('Welche Gleichung gehört zur Parabel?', zuG(q()), qpT(p), [qpT([1, 0, -e]), qpT([1, 0, e > 0 ? e + 1 : e - 1])], 'Der Scheitelpunkt ist ' + qpS(p) + '. Darum heißt die Gleichung ' + qpT(p) + '.');
      }
      q = zy(); p = [1, 0, q[1]]; var x = q[0], y = qpY(p, x); return qpIn('Setze x = ' + qpZ(x) + ' ein. Berechne y.', '', [qpT(p), 'y = ' + nin(y, 'sm')], 'y' + q, qpQ(x) + '. Dann ' + x * x + (q[1] > 0 ? ' + ' : ' − ') + Math.abs(q[1]) + ' = ' + qpZ(y) + '.', true);
    });
  };

  GEN.qpform = function () {
    var za = pwT([2, 3, 4, 5, 6, 1.5, 2.5, .5, .2, .3, .1, .8, .25]), zo = lgNeu(function () { return one([1, 2, 3, 4, 5, .5, .2]) * one([-1, 1]); }), zg = pwT([2, .5, -1, -.5, 3, -2]), zy = lgNeu(function () { return [one([2, 3, 4, -1, -2, -3]), R(-5, 5)]; });
    return shuffle(['a', 'a', 'a', 'o', 'o', 'g', 'g', 'y', 'y', 'v']).map(function (t) {
      var a, q, y;
      if (t === 'a') { a = za(); return zwC('Ist die Parabel schmaler oder breiter als die Normalparabel?', big(qpT([a, 0, 0]), 'sm'), a > 1 ? 's' : 'b', [['s', '<span style="font-size:.84em">schmaler</span>'], ['b', '<span style="font-size:.84em">breiter</span>']], S(qpZ(a) + (a > 1 ? ' ist größer als 1: schmaler.' : ' liegt zwischen 0 und 1: breiter.')), 2); }
      if (t === 'o') { a = zo(); return zwC('Wohin ist die Parabel geöffnet?', big(qpT([a, 0, 0]), 'sm'), a > 0 ? 'o' : 'u', [['o', 'nach oben'], ['u', 'nach unten']], S(a > 0 ? 'Vor x² steht kein Minus: nach oben.' : 'Vor x² steht ein Minus: nach unten.'), 2); }
      if (t === 'g') { a = zg(); q = Math.abs(a) > 1 ? .5 : Math.abs(a) < 1 ? 2 : 3; return qpM('Welche Gleichung gehört zur Parabel?', zuG(a > 0 ? qpK(-4, 4, 0, 8, [[a, 0, 0]]) : qpK(-4, 4, -8, 0, [[a, 0, 0]])), qpT([a, 0, 0]), [qpT([-a, 0, 0]), qpT([a > 0 ? q : -q, 0, 0])], 'Sie ist nach ' + (a > 0 ? 'oben' : 'unten') + ' geöffnet. Bei x = 1 ist y = ' + qpZ(a) + '. Das ist die Zahl vor x².'); }
      if (t === 'v') { var L = shuffle([.2, .5, 2, 3, 5]).slice(0, 2); a = Math.max(L[0], L[1]); return qpM('Welche Parabel ist schmaler?', '', qpT([a, 0, 0]), [qpT([Math.min(L[0], L[1]), 0, 0])], 'Vergleiche die Zahlen vor x²: Die größere Zahl macht die Parabel schmaler.', 1); }
      q = zy(); a = q[0]; y = a * q[1] * q[1]; return qpIn('Setze x = ' + qpZ(q[1]) + ' ein. Berechne y.', '', [qpT([a, 0, 0]), 'y = ' + nin(y, 'sm')], 'y' + q, 'Zuerst quadrieren: ' + qpQ(q[1]) + '. Dann ' + (a < 0 ? '(' + qpZ(a) + ')' : a) + ' · ' + q[1] * q[1] + ' = ' + qpZ(y) + '.', true);
    });
  };

  GEN.qpscheitel = function () {
    var zg = lgNeu(function () { return [1, R(-3, 3), R(-4, 3)]; }), ze = lgNeu(function () { return [1, R(1, 9) * one([-1, 1]), R(0, 9) * one([-1, 1]) || 0]; });
    return shuffle(['g', 'g', 't', 't', 'e', 'e', 'e', 'w', 'r', 'r']).map(function (t) {
      var p, K, d, e, q;
      if (t === 'g' || t === 't') { p = zg(); K = function (o) { return qpK(-4, 4, -4, 5, [p], o); }; return t === 't' ? qpTap('Tippe auf den Scheitelpunkt.', K, p[1], p[2], 'Der tiefste Punkt ist ' + qpS(p) + '.') : qpIn('Lies den Scheitelpunkt ab.', K(), [qpP('S', p[1], p[2])], 'g' + p, 'Der tiefste Punkt ist ' + qpS(p) + '. Zuerst steht x, dann y.', true); }
      p = ze(); d = p[1]; e = p[2]; q = 'In der Klammer drehst du das Vorzeichen um: ' + qpZ(d) + '. Hinten liest du ' + qpZ(e) + ' ab.';
      if (t === 'e') return qpIn('Lies den Scheitelpunkt an der Gleichung ab.', '', [qpT(p), qpP('S', d, e)], 'e' + p, q, true);
      if (t === 'w') return qpM('Der Scheitelpunkt ist ' + qpS(p) + '. Welche Gleichung passt?', '', qpT(p), [qpT([1, -d, e]), qpT([1, d, e ? -e : 2])], 'In der Klammer steht das umgekehrte Vorzeichen von ' + qpZ(d) + '.');
      return zwC('Ist die Normalparabel nach links oder nach rechts verschoben?', big(qpT(p), 'sm'), d > 0 ? 'r' : 'l', [['l', 'links'], ['r', 'rechts']], S((d > 0 ? 'Minus in der Klammer heißt nach rechts.' : 'Plus in der Klammer heißt nach links.') + ' Der Scheitelpunkt liegt bei x = ' + qpZ(d) + '.'), 2);
    });
  };

  GEN.qpnull = function () {
    var zg = pwT([[1, 0, -4], [1, 0, -1], [1, 1, -4], [1, 2, -1], [1, -1, -4], [1, -2, -1], [1, 1, -1], [-1, 0, 4], [-1, 1, 4], [-1, 2, 1], [-1, -1, 4]]), zx = lgNeu(function () { return R(1, 12); }), zn = lgNeu(function () { return [1, one([0, 0, R(-5, 5)]), one([-1, 0, 1]) * R(1, 9)]; });
    return shuffle(['g', 'g', 'g', 'n', 'n', 'x', 'x', 'y', 'y', 'y']).map(function (t) {
      var p, w, x;
      if (t === 'g') { p = zg(); w = Math.sqrt(Math.abs(p[2])); return qpIn('Lies die beiden Nullstellen ab. Beginne links.', qpK(-4, 4, -4, 4, [p]), ['x = ' + nin(p[1] - w, 'sm') + ' und x = ' + nin(p[1] + w, 'sm')], 'g' + p, 'Die Parabel trifft die x‑Achse bei ' + qpZ(p[1] - w) + ' und bei ' + qpZ(p[1] + w) + '.', true); }
      if (t === 'n') { p = zn(); return zwC('Wie viele Nullstellen hat die Parabel?', big(qpT(p), 'sm'), p[2] < 0 ? 2 : p[2] ? 0 : 1, [[2, 'zwei'], [1, 'eine'], [0, 'keine']], S('Der Scheitelpunkt ist ' + qpS(p) + '. ' + (p[2] < 0 ? 'Er liegt unter der x‑Achse. Es gibt zwei Nullstellen.' : p[2] ? 'Er liegt über der x‑Achse. Es gibt keine Nullstelle.' : 'Er liegt auf der x‑Achse. Es gibt eine Nullstelle.')), 3); }
      x = zx(); w = 'x = ' + nin(x, 'sm') + ' oder x = − ' + nin(x, 'sm');
      if (t === 'x') return qpIn('Welche zwei Zahlen passen für x?', '', ['x² = ' + x * x, w], 'x' + x, qpQ(x) + ' und ' + qpQ(-x) + '.');
      return qpIn('Berechne die Nullstellen.', '', ['x² − ' + x * x + ' = 0', 'x² = ' + nin(x * x, 'sm'), w], 'y' + x, 'Addiere auf beiden Seiten ' + x * x + '. Dann suchst du die Zahlen mit dem Quadrat ' + x * x + ': ' + x + ' und −' + x + '.');
    });
  };

  GEN.qpalltag = function () {
    // [a, d, e, Ende, Text]; alle Werte an den gefragten Stellen sind ganze Zahlen
    var B = pwT([[-1, 2, 4, 4, 'Mila schießt einen Fußball.', 1], [-1, 3, 9, 6, 'Emre schießt einen Fußball.', 1], [-.25, 4, 4, 8, 'Can wirft einen Ball vom Boden weg.', 2], [-1, 2, 5, 4.236, 'Lina wirft einen Ball. Sie lässt ihn bei 1 m Höhe los.', 1], [-.5, 2, 4, 4.828, 'Jonas wirft einen Basketball. Er lässt ihn bei 2 m Höhe los.', 2]]);
    var zv = pwT([10, 20, 30, 40, 50, 60, 70, 80, 90, 100, 120]), zr = pwT([3, 4, 5, 6, 7, 8, 9]), zs = lgNeu(function () { return R(3, 12); });
    var F = pwT([['Ein quadratischer Raum ist ', 'm'], ['Eine quadratische Terrasse ist ', 'm'], ['Ein quadratisches Beet ist ', 'm'], ['Eine quadratische Fliese ist ', 'cm']]);
    return shuffle(['h', 'h', 'w', 'n', 'n', 'v', 'v', 'r', 's', 's']).map(function (t) {
      var q, K, v, x, f;
      if (t === 'h' || t === 'w' || t === 'n') {
        q = B(); K = qpK(0, Math.ceil(q[3]) + 1, 0, q[2] + 1, [q.slice(0, 3)], { von: 0, bis: q[3], xt: 'Weite in m', yt: 'Höhe in m' });
        if (t === 'w' && q[3] % 1) t = 'h';
        if (t === 'h') return qpIn(q[4] + ' Wie hoch ist der höchste Punkt?', K, [nin(q[2], 'sm') + ' m'], 'h' + q, 'Der höchste Punkt ist der Scheitelpunkt: ' + q[2] + ' m hoch.');
        if (t === 'w') return qpIn(q[4] + ' Nach wie vielen Metern landet der Ball?', K, [nin(q[3], 'sm') + ' m'], 'w' + q, 'Dort trifft die Parabel wieder die waagerechte Achse: ' + q[3] + ' m.');
        do { x = q[1] + one([-1, 1]) * q[5] * R(0, 1); } while (x <= 0); if (x === q[1]) x = q[1] + q[5] > q[3] ? q[1] - q[5] : q[1] + q[5];
        return qpIn(q[4] + ' Wie hoch ist der Ball nach ' + x + ' m?', K, [nin(qpY(q, x), 'sm') + ' m'], 'n' + q + x, 'Gehe unten bei ' + x + ' nach oben zur Kurve und dann nach links: ' + qpY(q, x) + ' m.');
      }
      if (t === 'v') { v = zv(); return qpIn('Bremsweg: Teile die Geschwindigkeit durch 10 und quadriere das Ergebnis. Wie lang ist der Bremsweg bei ' + v + NB + 'km/h?', '', [nin(v * v / 100, 'sm') + ' m'], 'v' + v, v + ' : 10 = ' + v / 10 + '. ' + qpQ(v / 10) + '. Der Bremsweg ist ' + v * v / 100 + ' m lang.'); }
      if (t === 'r') { v = zr(); return qpIn('Der Bremsweg ist ' + v * v + ' m lang. Wie schnell war das Auto? (Bremsweg: Geschwindigkeit durch 10, dann quadrieren)', '', [nin(10 * v, 'sm') + ' km/h'], 'r' + v, 'Rechne rückwärts: ' + qpQ(v) + '. Dann ' + v + ' · 10 = ' + 10 * v + '.'); }
      x = zs(); f = F(); return qpIn(f[0] + x * x + NB + f[1] + '² groß. Wie lang ist eine Seite?', '', ['x² = ' + nin(x * x, 'sm'), 'x = ' + nin(x, 'sm') + ' ' + f[1]], 's' + x, qpQ(x) + '. Eine Seite ist ' + x + ' ' + f[1] + ' lang. Eine Länge ist nie negativ.');
    });
  };
  TIP.qpquadrat = S('Quadrieren heißt: Die Zahl mal sich selbst. Minus mal Minus ergibt Plus.');
  TIP.qpnormal = S('Bei y = x² gehört zu jedem x sein Quadrat. Links und rechts ist die Kurve gleich hoch.');
  TIP.qpver = S('Die Zahl hinter x² verschiebt die Parabel. Plus: nach oben. Minus: nach unten.');
  TIP.qpform = S('Zahl vor x² größer als 1: schmaler. Zwischen 0 und 1: breiter. Minus: nach unten geöffnet.');
  TIP.qpscheitel = S('In der Klammer drehst du das Vorzeichen um. Die Zahl dahinter liest du genau so ab.');
  TIP.qpnull = S('Eine Nullstelle liegt auf der x‑Achse. Beim Rechnen suchst du zwei Zahlen: eine positive und eine negative.');
  TIP.qpalltag = S('Die Weite liest du unten ab, die Höhe links. Der höchste Punkt ist der Scheitelpunkt.');

  // ============================================================ Wachstum (Jahrgang 10, lernzieldifferent, 29.12.2026)
  // Faktoren stehen als ganze Prozentzahl (105 = 1,05). Faktoren werden angetippt, nie getippt: Im Zahlenfeld wäre 1,05 von 1,5 nicht zu unterscheiden.
  function waF(p) { return p % 100 ? Math.floor(p / 100) + ',' + ('0' + p % 100).slice(-2).replace(/0$/, '') : String(p / 100); }
  function waW(g, p, n) { return Math.round(g * Math.pow(p / 100, n) * 100 + 1e-6); }   // Endwert in Hundertsteln
  function waOk(h) { return h % 100 === 0 || h % 100 >= 10; }   // keine führende Null bei den Cent
  function waG(h) { return fmt(Math.floor(h / 100)) + (h % 100 ? ',' + ('0' + h % 100).slice(-2) : ''); }
  function waC(h) { return nin(Math.floor(h / 100), 'sm') + (h % 100 ? '<b>,</b>' + nin(h % 100, 'sm') : ''); }
  function waN(t) { return t.replace(/(\d) (€|%|mg|g)(?![a-zäöü])/g, '$1' + NB + '$2').replace(/ = (?=\d)/g, NB + '=' + NB); }
  function waZ(t, b) { return '<span style="display:inline-block;min-width:' + (b || 5) + 'em;text-align:left">' + t + '</span>'; }
  function waIn(head, zl, id, why, story) { return { kind: 'inp', head: S(waN(head)), body: (story ? '<div class="card story">' + S(waN(story)) + '</div>' : '') + tgC(zl.map(waN)), ans: id, why: S(waN(why)) }; }
  function waM(head, body, r, f, why, cols) { return pwM(waN(head), body, r, uniq(f).filter(function (z) { return z !== r; }).slice(0, 2), S(waN(why)), cols); }
  function waQf(p) { var a = Math.abs(p), r = 100 + p; return [waF(r), (a < 10 ? [100 + (p > 0 ? 10 : -10) * a, a] : p > 0 ? [a, a % 10 ? 100 - a : 100 + a / 10] : [a, 100 + a, a / 10].filter(function (x) { return x % 1 === 0; })).map(waF)]; }   // richtiger und falsche Faktoren
  function waQt(p) { return '100 % ' + (p > 0 ? '+' : '−') + ' ' + Math.abs(p) + ' % = ' + (100 + p) + ' %. Der Faktor ist ' + waF(100 + p) + '.'; }
  // Kurven: ['e', g, q, sch, bis] = g · q^(x : sch); ['l', b, m, 1, bis] = b + m · x
  function waY(c, x) { return c[0] === 'e' ? c[1] * Math.pow(c[2], x / c[3]) : c[1] + c[2] * x; }
  function waK(X, Y, sx, sy, C, xt, yt, o) {
    o = o || {}; var U = o.u || 40, lx = 62, X0 = lx, Y0 = 48 + (Y + .5) * U, W = lx + (X + .5) * U + 34, H = Y0 + 62, s = '', i, j;
    var px = function (x) { return X0 + x / sx * U; }, py = function (y) { return Y0 - y / sy * U; }, r = X0 + (X + .5) * U, t = Y0 - (Y + .5) * U;
    for (i = 0; i <= X; i++) s += ln(X0 + i * U, t, X0 + i * U, Y0, '#d5d5d5', 1.5);
    for (j = 0; j <= Y; j++) s += ln(X0, Y0 - j * U, r, Y0 - j * U, '#d5d5d5', 1.5);
    s += ln(X0, Y0, r + 4, Y0, INK, 3.5) + ln(X0, Y0, X0, t - 4, INK, 3.5) + '<path d="M' + (r + 16) + ' ' + Y0 + 'l-14 -7v14zM' + X0 + ' ' + (t - 16) + 'l-7 14h14z" fill="' + INK + '"/>';
    for (i = 1; i <= X; i++) s += ln(X0 + i * U, Y0 - 5, X0 + i * U, Y0 + 5, INK, 3) + tx(X0 + i * U, Y0 + 26, i * sx, 20, INK, 600);
    for (j = 1; j <= Y; j++) s += ln(X0 - 5, Y0 - j * U, X0 + 5, Y0 - j * U, INK, 3) + tx(X0 - 10, Y0 - j * U + 7, j * sy, 20, INK, 600, 'end');
    s += tx(X0 - 10, Y0 + 22, '0', 20, INK, 600, 'end') + tx(r + 16, Y0 + 52, xt, 20, INK, 800, 'end') + tx(X0 + 16, t - 12, yt, 20, INK, 800, 'start');
    C.forEach(function (c, k) {
      var q = [], x; for (i = 0; i <= 120; i++) { x = c[4] * i / 120; q.push(f1(px(x)) + ' ' + f1(py(waY(c, x)))); }
      s += '<path d="M' + q.join('L') + '" fill="none" stroke="' + (k ? '#d9480f' : AC) + '" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>' + (c[5] ? tx(px(c[4]) + 9, py(waY(c, c[4])) + (k ? -6 : 8), c[5], 24, k ? '#d9480f' : AC, 800, 'start') : '');
      if (o.p && !k) for (x = 0; x <= c[4]; x += sx) s += '<circle cx="' + f1(px(x)) + '" cy="' + f1(py(waY(c, x))) + '" r="6.5" fill="' + INK + '"/>';
    });
    return '<svg class="gsv" data-l="' + C.map(function (c) { return c.join(','); }).join('|') + '" viewBox="0 0 ' + W + ' ' + H + '" style="max-width:' + (o.mw || Math.round(W * 1.1)) + 'px;margin:0 auto;letter-spacing:0">' + s + '</svg>';
  }

  GEN.waarten = function () {
    var zf = lgNeu(function () { var m = Math.random() < .5; return m ? ['m', R(1, 6), one([2, 2, 3, 10])] : ['p', R(1, 30), R(3, 20)]; }), zm = lgNeu(function () { return [R(1, 9), one([2, 3, 4, 5, 10])]; });
    var K = pwT([['Emma spart jede Woche 15 €.', 0], ['Die Klicks verdoppeln sich jeden Tag.', 1], ['Ein Baum wächst jedes Jahr um 30 cm.', 0], ['Bakterien verdreifachen sich jede Stunde.', 1], ['In einen Eimer laufen jede Minute zwei Liter.', 0], ['Die Zahl der Follower wächst jeden Monat auf das 1,2-Fache.', 1], ['Jonas lernt jeden Tag zehn Wörter.', 0]]);
    var RF = pwT([['Beim exponentiellen Wachstum wird immer die gleiche Zahl addiert.', 'f', 'Es wird immer mit der gleichen Zahl multipliziert.'], ['Exponentielles Wachstum wird immer schneller.', 'r', 'Jedes Mal kommt mehr dazu als vorher.'], ['10; 20; 30; 40 ist gleichmäßiges Wachstum.', 'r', 'Es kommen immer 10 dazu.'], ['5; 10; 20; 40 ist gleichmäßiges Wachstum.', 'f', 'Es wird immer mit 2 multipliziert. Das ist exponentiell.']]);
    var zv = pwT([1, 2, 3, 4, 5, 6]);
    return shuffle(['f', 'f', 'f', 'm', 'm', 'k', 'k', 't', 'v', 'r']).map(function (t) {
      var q, w, i, g = function (q, n) { return q[0] === 'm' ? q[1] * Math.pow(q[2], n) : q[1] + n * q[2]; };
      if (t === 'r') { q = RF(); return rfItem(q[0], q[1], q[2]); }
      if (t === 'f' || t === 't') {
        q = zf(); w = [0, 1, 2, 3, 4].map(function (n) { return g(q, n); });
        var y = q[0] === 'm' ? 'Es wird immer mit ' + q[2] + ' multipliziert: ' : 'Es werden immer ' + q[2] + ' addiert: ';
        if (t === 'f') return waIn('Setze die Reihe fort.', [w.slice(0, 3).map(fmt).join('; ') + ';', nin(w[3], 'sm') + ' ; ' + nin(w[4], 'sm')], 'f' + q, y + fmt(w[3]) + ' und ' + fmt(w[4]) + '.');
        i = R(3, 4); return fuLu('Wie viele Klicks fehlen in der Tabelle?', ['Tag', 'Klicks'], [0, 1, 2, 3, 4], w.map(fmt).map(function (z, n) { return n === i ? w[n] : z; }), i, '', y + fmt(w[i - 1]) + (q[0] === 'm' ? ' · ' : ' + ') + q[2] + ' = ' + fmt(w[i]) + '.');
      }
      if (t === 'm') { q = zm(); w = [q[0], q[0] * q[1], q[0] * q[1] * q[1]]; return waIn('Mit welcher Zahl wird immer multipliziert?', [w.map(fmt).join('; '), '· ' + nin(q[1], 'sm')], 'm' + q, 'Teile die zweite Zahl durch die erste: ' + w[1] + ' : ' + w[0] + ' = ' + q[1] + '.'); }
      if (t === 'k') { q = K(); return zwC('Immer plus oder immer mal?', '<div class="card story">' + S(waN(q[0])) + '</div>', q[1], [[0, 'immer plus'], [1, 'immer mal']], S(q[1] ? 'Es wird jedes Mal mit der gleichen Zahl multipliziert.' : 'Es kommt jedes Mal gleich viel dazu.'), 2); }
      i = zv(); var a = 500 + 500 * i, b = 100 * Math.pow(2, i);
      return zwC('Welches Video hat nach ' + ['', 'einem Tag', 'zwei Tagen', 'drei Tagen', 'vier Tagen', 'fünf Tagen', 'sechs Tagen'][i] + ' mehr Klicks?', '<div class="card story">' + S('Video A hat am Anfang 500 Klicks. Jeden Tag kommen 500 dazu. Video B hat am Anfang 100 Klicks. Sie verdoppeln sich jeden Tag.') + '</div>', a > b ? 'a' : 'b', [['a', 'Video A'], ['b', 'Video B']], S('Video A: ' + fmt(a) + ' Klicks. Video B: ' + fmt(b) + ' Klicks.'), 2);
    });
  };

  GEN.wafaktor = function () {
    var L = [5, 20, 3, 50, 8, 35, 1, 10, 25, 4, 30, 15, 2, -20, -5, -50, -30, -12, -3, -10, -25, -40, -2, -8], zp = pwT(L), zq = pwT(L), zb = pwT(L.filter(function (x) { return x !== 50 && x !== -50; })), zw = pwT(L), zn = lgNeu(function () { var g, p; do { g = one([40, 60, 80, 100, 200, 300, 400, 500, 1000]); p = one([5, 10, 15, 20, 25, 30, 40, 50]) * one([-1, 1]); } while (g * p % 100); return [g, p]; });
    var RF = pwT([['Bei q = 0,9 wird der Wert kleiner.', 'r', '0,9 sind 90 %. Das ist weniger als 100 %.'], ['Plus 5 % heißt q = 1,5.', 'f', '105 % sind 1,05.'], ['Verdoppeln heißt q = 2.', 'r', 'Du multiplizierst mit 2.'], ['Minus 10 % heißt q = 0,1.', 'f', '100 % − 10 % = 90 %. Das ist q = 0,9.']]);
    var tt = function (p) { return (p > 0 ? 'plus ' : 'minus ') + Math.abs(p) + ' %'; };
    return shuffle(['p', 'p', 'q', 'q', 'q', 'w', 'b', 'n', 'n', 'r']).map(function (t) {
      var p, q;
      if (t === 'r') { q = RF(); return rfItem(q[0], q[1], q[2]); }
      if (t === 'p') { p = zp(); return waIn('Wie viel Prozent sind es dann?', [tt(p), '100 % ' + (p > 0 ? '+' : '−') + ' ' + Math.abs(p) + ' % = ' + nin(100 + p, 'sm') + ' %'], 'p' + p, '100 ' + (p > 0 ? '+ ' : '− ') + Math.abs(p) + ' = ' + (100 + p) + '.'); }
      if (t === 'q') { p = zq(); q = waQf(p); return waM('Wie heißt der Wachstumsfaktor?', big(waN(tt(p)), 'sm'), 'q = ' + q[0], q[1].map(function (x) { return 'q = ' + x; }), waQt(p), 3); }
      if (t === 'w') { p = zw(); return zwC('Wird der Wert größer oder kleiner?', big('q = ' + waF(100 + p), 'sm'), p > 0 ? 'g' : 'k', [['g', 'größer'], ['k', 'kleiner']], S('Der Faktor ' + waF(100 + p) + ' ist ' + (p > 0 ? 'größer' : 'kleiner') + ' als 1. Darum wird der Wert ' + (p > 0 ? 'größer.' : 'kleiner.')), 2); }
      if (t === 'b') { p = zb(); return waM('Was bedeutet der Faktor?', big('q = ' + waF(100 + p), 'sm'), waN(tt(p)), [waN(tt(-p)), waN(tt(p < 0 ? -(100 + p) : p < 10 ? 10 * p : 100 - p))], waF(100 + p) + ' sind ' + (100 + p) + ' %. Bis 100 % ' + (p > 0 ? 'sind es ' + p + ' % mehr.' : 'fehlen ' + -p + ' %.'), 1); }
      q = zn(); p = q[0] * (100 + q[1]) / 100; return waIn('Berechne den neuen Preis.', [fmt(q[0]) + ' € ' + tt(q[1]), fmt(q[0]) + ' · ' + waF(100 + q[1]) + ' = ' + nin(p, 'sm') + ' €'], 'n' + q, waQt(q[1]) + ' ' + fmt(q[0]) + ' · ' + waF(100 + q[1]) + ' = ' + fmt(p) + '.');
    });
  };

  GEN.waberechnen = function () {
    var zs = pwT([[50, 200], [400, 150], [1000, 110], [80, 150], [60, 300], [200, 200], [20, 300], [500, 120], [2000, 110], [1000, 120], [30, 200], [5, 1000]]), zh = lgNeu(function () { return [one([50, 200, 300, 800, 1000]), one([200, 110, 105, 120, 103, 150]), R(2, 6)]; });
    var zt = lgNeu(function () { return [one([100, 200, 250, 300, 500, 800, 1000, 1500]), one([104, 110, 120, 105, 150, 200, 103, 130]), R(3, 5)]; }), zu = pwT([['In einer Schale sind 50 Bakterien. Sie verdoppeln sich jede Stunde.', 50, 200, 'Stunden', 'Bakterien'], ['Lina hat 500 Follower. Jede Woche werden es 20 % mehr.', 500, 120, 'Wochen', 'Follower'], ['In einem Ort leben 4' + NB + '000 Menschen. Jedes Jahr werden es 2 % mehr.', 4000, 102, 'Jahren', 'Menschen'], ['Ein Video hat 100 Klicks. Die Klicks verdreifachen sich jeden Tag.', 100, 300, 'Tagen', 'Klicks']]);
    var RF = pwT([['1,1³ heißt 1,1 · 1,1 · 1,1.', 'r', 'Die Hochzahl sagt, wie oft die Zahl in der Rechnung steht.'], ['1,1³ heißt 1,1 · 3.', 'f', 'Es heißt 1,1 · 1,1 · 1,1.'], ['Der Endwert ist der Startwert mal qⁿ.', 'r', 'Du multiplizierst den Startwert n-mal mit q.'], ['Bei q = 2 kommen jedes Mal zwei dazu.', 'f', 'Der Wert verdoppelt sich jedes Mal.']]);
    var ZW = ['', '', 'zwei', 'drei', 'vier', 'fünf', 'sechs'];
    return shuffle(['s', 's', 's', 'h', 'h', 't', 't', 't', 'u', 'r']).map(function (t) {
      var q, w, r, n;
      if (t === 'r') { q = RF(); return rfItem(q[0], q[1], q[2]); }
      if (t === 's') { q = zs(); w = [0, 1, 2, 3].map(function (n) { return waW(q[0], q[1], n) / 100; }); return waIn('Rechne Schritt für Schritt. Der Faktor ist q = ' + waF(q[1]) + '.', ['Start: ' + fmt(w[0])].concat([1, 2, 3].map(function (n) { return n + '. &nbsp;' + nin(w[n], 'sm'); })), 's' + q, fmt(w[0]) + ' · ' + waF(q[1]) + ' = ' + fmt(w[1]) + '. Dann ' + fmt(w[1]) + ' · ' + waF(q[1]) + ' = ' + fmt(w[2]) + '. Dann ' + fmt(w[2]) + ' · ' + waF(q[1]) + ' = ' + fmt(w[3]) + '.'); }
      if (t === 'h') { q = zh(); w = []; for (n = 0; n < q[2]; n++) w.push('· ' + waF(q[1])); return waIn('Schreibe kürzer. Wie heißt die Hochzahl n?', [fmt(q[0]) + (w.length > 4 ? '' : ' ' + w.join(' '))].concat(w.length > 4 ? [w.join(' ')] : []).concat(['= ' + fmt(q[0]) + ' · ' + pwH(waF(q[1]), 'n'), 'n = ' + nin(q[2], 'sm')]), 'h' + q, 'Die Zahl ' + waF(q[1]) + ' steht ' + q[2] + '-mal da. Die Hochzahl ist ' + q[2] + '.'); }
      if (t === 't') { q = zt(); r = q[0] * Math.pow(q[1], q[2]) / Math.pow(100, q[2]); w = Math.round(r + 1e-9); return waIn('Rechne mit dem Taschenrechner. Runde auf eine ganze Zahl.', [fmt(q[0]) + ' · ' + pwH(waF(q[1]), q[2]) + (Math.abs(r - w) < 1e-7 ? ' = ' : ' ≈ ') + nin(w, 'sm')], 't' + q, 'Tippe ' + q[0] + ' · ' + waF(q[1]) + ' ^ ' + q[2] + ' ein. Das Ergebnis ist gerundet ' + fmt(w) + '.'); }
      q = zu(); n = R(2, 5); w = Math.round(waW(q[1], q[2], n) / 100); return waIn('Wie viele ' + q[4] + ' sind es nach ' + ZW[n] + ' ' + q[3] + '? Runde auf eine ganze Zahl.', [nin(w, 'sm')], 'u' + q[1] + n, 'Der Faktor ist ' + waF(q[2]) + '. Tippe ' + q[1] + ' · ' + waF(q[2]) + ' ^ ' + n + ' ein: ' + fmt(w) + '.', q[0]);
    });
  };

  GEN.wazins = function () {
    var J = ['', 'einem Jahr', 'zwei Jahren', 'drei Jahren', 'vier Jahren', 'fünf Jahren'], P = [2, 3, 4, 5], G = [400, 500, 600, 800, 1000, 1500, 2000, 2500, 3000, 5000];
    var zq = pwT([1, 2, 3, 4, 5, 6]), zj = lgNeu(function () { var g, p; do { g = one(G); p = one(P); } while (!waOk(waW(g, 100 + p, 2))); return [g, p]; }), zf = lgNeu(function () { var g, p, n; do { g = one(G); p = one(P); n = R(3, 5); } while (!waOk(waW(g, 100 + p, n)) || !(waW(g, 100 + p, n) % 100)); return [g, p, n]; }), zz = lgNeu(function () { return [one(G), one(P)]; }), zd = pwT([[1000, 5], [2000, 5], [1000, 4], [2000, 3], [3000, 3], [1000, 6], [4000, 2], [3000, 5], [2000, 4]]);
    var RF = pwT([['Beim Zinseszins bekommt man auch Zinsen auf die Zinsen.', 'r', 'Die Zinsen bleiben auf dem Konto. Darum wächst das Guthaben immer schneller.'], ['Bei 3 % Zinsen ist q = 1,3.', 'f', '103 % sind 1,03.'], ['Beim Zinseszins sind die Zinsen jedes Jahr gleich hoch.', 'f', 'Sie werden jedes Jahr höher.'], ['Je länger das Geld liegt, desto mehr bringt der Zinseszins.', 'r', 'Das Guthaben wächst jedes Jahr schneller.']]);
    return shuffle(['q', 'j', 'j', 'f', 'f', 'f', 'h', 'z', 'd', 'r']).map(function (t) {
      var q, a, b, f, k;
      if (t === 'r') { q = RF(); return rfItem(q[0], q[1], q[2]); }
      if (t === 'q') { a = zq(); q = waQf(a); return waM('Die Bank zahlt ' + a + ' % Zinsen im Jahr. Wie heißt der Faktor?', '', 'q = ' + q[0], q[1].map(function (x) { return 'q = ' + x; }), waQt(a), 3); }
      if (t === 'j') { q = zj(); f = waF(100 + q[1]); a = waW(q[0], 100 + q[1], 1); b = waW(q[0], 100 + q[1], 2); return waIn('Berechne das Guthaben mit Zinseszins. Start: ' + fmt(q[0]) + ' €; ' + q[1] + ' % Zinsen', ['1. Jahr: ' + waC(a) + ' €', '2. Jahr: ' + waC(b) + ' €'], 'j' + q, fmt(q[0]) + ' · ' + f + ' = ' + waG(a) + '. Dann ' + waG(a) + ' · ' + f + ' = ' + waG(b) + '.'); }
      if (t === 'f') { q = zf(); f = waF(100 + q[1]); a = waW(q[0], 100 + q[1], q[2]); return waIn('Wie hoch ist das Guthaben nach ' + J[q[2]] + '? Runde auf Cent.', [fmt(q[0]) + ' €; ' + q[1] + ' % Zinsen', fmt(q[0]) + ' · ' + pwH(f, q[2]) + ' ≈ ' + waC(a) + ' €'], 'f' + q, 'Tippe ' + q[0] + ' · ' + f + ' ^ ' + q[2] + ' ein. Gerundet sind es ' + waG(a) + ' €.'); }
      if (t === 'h') { q = zz(); k = R(2, 5); f = waQf(q[1]); return waM(fmt(q[0]) + ' € liegen ' + ['', '', 'zwei', 'drei', 'vier', 'fünf'][k] + ' Jahre auf dem Konto. Es gibt ' + q[1] + ' % Zinsen mit Zinseszins. Welche Rechnung passt?', '', fmt(q[0]) + ' · ' + pwH(f[0], k), [fmt(q[0]) + ' · ' + pwH(f[1][0], k), fmt(q[0]) + ' · ' + f[0] + ' · ' + k], 'Der Faktor ist ' + f[0] + '. Die Hochzahl ist die Zahl der Jahre: ' + k + '.'); }
      if (t === 'z') { q = zz(); a = q[0] * q[1] / 100; return waIn('Wie viel Zinsen gibt es im ersten Jahr?', [fmt(q[0]) + ' €; ' + q[1] + ' % Zinsen', nin(a, 'sm') + ' €'], 'z' + q, '1 % von ' + fmt(q[0]) + ' € sind ' + q[0] / 100 + ' €. Dann ' + q[0] / 100 + ' · ' + q[1] + ' = ' + a + '.'); }
      q = zd(); a = waW(q[0], 100 + q[1], 2); b = q[0] * (100 + 2 * q[1]); return waIn('Wie viel mehr bringt der Zinseszins nach zwei Jahren?', ['mit: ' + waG(a) + ' €', 'ohne: ' + waG(b) + ' €', waC(a - b) + ' €'], 'd' + q, waG(a) + ' − ' + waG(b) + ' = ' + waG(a - b) + '.');
    });
  };

  GEN.waabnahme = function () {
    var zq = pwT([10, 20, 30, 40, 50, 5, 15, 25]), zj = pwT([[1000, 30], [3000, 10], [2000, 20], [400, 50], [1500, 20], [5000, 10], [1000, 10], [1000, 20], [2000, 30], [600, 50]]), zf = lgNeu(function () { var g, p, n, o; do { g = one([['Handy', 500], ['Handy', 700], ['Handy', 900], ['Laptop', 900], ['Laptop', 1200], ['Fahrrad', 700], ['Fahrrad', 1200], ['Roller', 2000], ['Roller', 2500], ['Auto', 8000], ['Auto', 12000]]); o = g[0]; g = g[1]; p = one([10, 15, 20, 30]); n = R(3, 5); } while (!waOk(waW(g, 100 - p, n))); return [o, g, p, n]; });
    var zh = lgNeu(function () { var n = R(2, 4); return [one([5, 10, 15, 20, 25, 3, 6]) * Math.pow(2, n), one([2, 3, 4, 5, 6, 8]), n]; }), zt = lgNeu(function () { return [one([80, 160, 240, 320, 400]), one([2, 3, 4, 5, 6])]; });
    var RF = pwT([['Nach zwei Halbwertszeiten ist nichts mehr da.', 'f', 'Es ist noch ein Viertel da.'], ['Bei einer Abnahme ist der Faktor kleiner als 1.', 'r', 'Der Wert wird kleiner.'], ['Minus 30 % heißt q = 0,3.', 'f', '100 % − 30 % = 70 %. Das ist q = 0,7.'], ['Nach einer Halbwertszeit ist noch die Hälfte da.', 'r', 'Darum heißt sie Halbwertszeit.']]);
    return shuffle(['q', 'j', 'j', 'f', 'f', 'h', 'h', 't', 'z', 'r']).map(function (t) {
      var q, w, f, a, i;
      if (t === 'r') { q = RF(); return rfItem(q[0], q[1], q[2]); }
      if (t === 'q') { a = zq(); q = waQf(-a); return waM('Ein Roller verliert jedes Jahr ' + a + ' % an Wert. Wie heißt der Faktor?', '', 'q = ' + q[0], q[1].map(function (x) { return 'q = ' + x; }), waQt(-a), 3); }
      if (t === 'j') { q = zj(); f = waF(100 - q[1]); w = [0, 1, 2].map(function (n) { return waW(q[0], 100 - q[1], n) / 100; }); return waIn('Ein Gerät kostet ' + fmt(q[0]) + ' €. Jedes Jahr verliert es ' + q[1] + ' % an Wert. Was ist es noch wert?', ['1. Jahr: ' + nin(w[1], 'sm') + ' €', '2. Jahr: ' + nin(w[2], 'sm') + ' €'], 'j' + q, 'Der Faktor ist ' + f + '. ' + fmt(w[0]) + ' · ' + f + ' = ' + fmt(w[1]) + '. Dann ' + fmt(w[1]) + ' · ' + f + ' = ' + fmt(w[2]) + '.'); }
      if (t === 'f') { q = zf(); f = waF(100 - q[2]); a = waW(q[1], 100 - q[2], q[3]); i = Math.abs(q[1] * Math.pow((100 - q[2]) / 100, q[3]) * 100 - a) < 1e-5; return waIn(q[0] + ': Wie viel ist es nach ' + ['drei', 'vier', 'fünf'][q[3] - 3] + ' Jahren noch wert? Runde auf Cent.', [fmt(q[1]) + ' €; jedes Jahr − ' + q[2] + ' %', fmt(q[1]) + ' · ' + pwH(f, q[3]) + (i ? ' = ' : ' ≈ ') + waC(a) + ' €'], 'f' + q, 'Tippe ' + q[1] + ' · ' + f + ' ^ ' + q[3] + ' ein. Es sind ' + (i ? '' : 'gerundet ') + waG(a) + ' €.'); }
      if (t === 'h') { q = zh(); a = q[0] / Math.pow(2, q[2]); w = [q[0]]; for (i = 0; i < q[2]; i++) w.push(w[i] / 2); return waIn(q[0] + ' mg; Halbwertszeit ' + q[1] + ' Stunden. Was ist nach ' + q[1] * q[2] + ' Stunden noch da?', [q[1] * q[2] + ' : ' + q[1] + ' = ' + nin(q[2], 'sm') + ' mal halbieren', 'Rest: ' + nin(a, 'sm') + ' mg'], 'h' + q, 'Du halbierst ' + q[2] + '-mal: ' + w.join('; ') + '.'); }
      if (t === 't') { q = zt(); w = [0, 1, 2, 3, 4].map(function (n) { return q[0] / Math.pow(2, n); }); i = R(1, 3); return fuLu('Die Halbwertszeit ist ' + q[1] + ' Stunden. Welcher Wert fehlt?', ['Std.', 'mg'], [0, 1, 2, 3, 4].map(function (n) { return n * q[1]; }), w, i, 'mg', 'Halbiere den Wert davor: ' + w[i - 1] + ' : 2 = ' + w[i] + '.'); }
      q = zh(); a = q[0] / Math.pow(2, q[2]); return waIn('Nach wie vielen Stunden sind noch ' + a + ' mg da?', ['Anfang: ' + q[0] + ' mg', 'Halbwertszeit: ' + q[1] + ' Stunden', nin(q[1] * q[2], 'sm') + ' Stunden'], 'z' + q, 'Du halbierst ' + q[2] + '-mal bis ' + a + ' mg. Dann ' + q[2] + ' · ' + q[1] + ' = ' + q[1] * q[2] + ' Stunden.');
    });
  };

  GEN.wagraph = function () {
    var A = pwT([['l', 1, 1.5, 1, 4], ['l', 2, 1, 1, 4], ['l', 0, 2, 1, 4], ['e', 1, 2, 1, 3], ['e', .5, 2, 1, 4], ['e', 1, 1.7, 1, 3.9], ['e', 8, .5, 1, 4], ['e', 7, .6, 1, 4]]), N = ['gleichmäßig', 'exponentielles Wachstum', 'Abnahme'];
    // [Kurve, X, Y, sx, sy, xt, yt, Frage davor, Einheit, Zeitwort]
    var B = [[['e', 100, 2, 1, 3], 4, 8, 1, 100, 'Tag', 'Klicks', 'Klicks', '', 'Tag'], [['e', 80, .5, 5, 20], 4, 8, 5, 10, 'Stunden', 'Koffein in mg', 'mg', 'mg', 'Stunden'], [['l', 100, 200, 1, 3], 4, 8, 1, 100, 'Tag', 'Klicks', 'Klicks', '', 'Tag'], [['e', 10, 2, 1, 3], 4, 8, 1, 10, 'Stunden', 'Bakterien', 'Bakterien', '', 'Stunden']];
    var pk = function (l) { return pwT(l); }, zl = pk(B.reduce(function (o, b, k) { return o.concat([0, 1, 2, 3].filter(function (i) { return waY(b[0], i * b[3]) % b[4] === 0; }).map(function (i) { return [k, i]; })); }, [])), zx = pk([[0, 1], [0, 2], [0, 3], [1, 1], [1, 2], [2, 1], [2, 2], [2, 3], [3, 1], [3, 2], [3, 3]]);
    var V = [['l', 200, 100, 1, 4, 'A'], ['e', 50, 2, 1, 4, 'B']], zv = pk([0, 1, 2, 3, 4]), zt = pk([0, 1, 2, 3]);
    var RF = pwT([['Der Graph von gleichmäßigem Wachstum ist eine gerade Linie.', 'r', 'Es kommt immer gleich viel dazu.'], ['Der Graph von exponentiellem Wachstum wird immer flacher.', 'f', 'Er wird immer steiler.'], ['Bei einer Abnahme fällt die Kurve.', 'r', 'Die Werte werden kleiner.']]);
    return shuffle(['a', 'a', 'a', 'l', 'l', 'x', 'v', 'e', 't', 'r']).map(function (t) {
      var q, c, b, i, x, y;
      if (t === 'r') { q = RF(); return rfItem(q[0], q[1], q[2]); }
      if (t === 'a') { c = A(); i = c[0] === 'l' ? 0 : c[2] > 1 ? 1 : 2; return zwC('Was zeigt der Graph?', zuG(waK(4, 8, 1, 1, [c], 'x', 'y', { u: 30 })), i, N.map(function (n, k) { return [k, '<span style="font-size:.9em">' + n + '</span>']; }), S(['Der Graph ist eine gerade Linie. Es kommt immer gleich viel dazu.', 'Die Kurve wird immer steiler. Das ist exponentielles Wachstum.', 'Die Kurve fällt und wird immer flacher. Das ist eine Abnahme.'][i])); }
      if (t === 'l' || t === 'x') {
        q = t === 'l' ? zl() : zx(); b = B[q[0]]; x = q[1] * b[3]; y = waY(b[0], x); c = zuG(waK(b[1], b[2], b[3], b[4], [b[0]], b[5], b[6], { p: 1, u: 34 }));
        var z = b[9] === 'Tag' ? (x ? 'am Tag ' + x : 'am Anfang') : x ? 'nach ' + ({ 1: 'einer Stunde', 2: 'zwei Stunden', 3: 'drei Stunden', 5: 'fünf Stunden', 10: 'zehn Stunden' }[x] || x + ' Stunden') : 'am Anfang';
        if (t === 'l') return { kind: 'inp', head: S('Lies ab: Wie viel' + (b[7] === 'mg' ? ' ' : 'e ') + b[7] + (b[7] === 'mg' ? ' Koffein' : '') + ' sind es ' + z + '?'), body: c + tgC([nin(y, 'sm') + (b[8] ? NB + b[8] : '')]), ans: 'l' + q, why: S('Gehe unten bei ' + x + ' nach oben zur Kurve und dann nach links: ' + y + '.') };
        return { kind: 'inp', head: S(b[9] === 'Tag' ? 'An welchem Tag sind es ' + y + NB + b[7] + '?' : 'Nach wie vielen Stunden sind es ' + y + NB + b[7] + '?'), body: c + tgC([(b[9] === 'Tag' ? 'Tag ' : '') + nin(x, 'sm') + (b[9] === 'Tag' ? '' : ' ' + 'Stunden')]), ans: 'x' + q, why: S('Gehe links bei ' + y + ' nach rechts zur Kurve und dann nach unten: ' + x + '.') };
      }
      if (t === 'v' || t === 'e') {
        c = zuG(waK(4, 8, 1, 100, V, 'Tag', 'Klicks', { u: 34 }));
        if (t === 'e') return zwC('Welches Video wächst exponentiell?', c, 'B', [['A', 'Video A'], ['B', 'Video B']], S('Die Kurve B wird immer steiler. Der Graph A ist eine gerade Linie.'), 2);
        i = zv(); x = waY(V[0], i); y = waY(V[1], i); return zwC('Welches Video hat ' + (i ? 'am Tag ' + i : 'am Anfang') + ' mehr Klicks?', c, x > y ? 'A' : 'B', [['A', 'Video A'], ['B', 'Video B']], S('Dort liegt der Graph ' + (x > y ? 'A' : 'B') + ' weiter oben.'), 2);
      }
      x = zt(); y = Math.pow(2, x); return qpTap('Du zeichnest den Graphen zu y = 2ˣ. Tippe auf den Punkt bei x = ' + x + '.', function (o) { return qpK(0, 4, 0, 8, [], o); }, x, y, (x ? (x > 1 ? new Array(x).fill(2).join(' · ') + ' = ' : '') + (x > 1 ? y : '2 hoch 1 ist 2') : '2 hoch 0 ist 1') + '. Der Punkt ist (' + x + '|' + y + ').');
    });
  };
  TIP.waarten = S('Kommt immer gleich viel dazu? Dann heißt es: immer plus. Verdoppeln und verdreifachen heißt: immer mal.');
  TIP.wafaktor = S('Rechne 100 % plus oder minus die Prozentzahl. Teile durch 100: 105 % sind 1,05.');
  TIP.waberechnen = S('Nimm immer das letzte Ergebnis mal den Faktor. Mit dem Taschenrechner: Startwert · q ^ n.');
  TIP.wazins = S('Der Faktor bei 3 % Zinsen ist 1,03. Die Hochzahl ist die Zahl der Jahre.');
  TIP.waabnahme = S('Minus 20 % heißt: Es bleiben 80 %. Halbwertszeit heißt: Der Wert wird halbiert.');
  TIP.wagraph = S('Gerade Linie: gleichmäßig. Kurve wird steiler: exponentiell. Kurve fällt: Abnahme.');

  // ============================================================ Sinus, Kosinus und Tangens (Jahrgang 10, lernzieldifferent, 29.12.2026)
  // Alle Ergebnisse werden gerechnet; skOk lässt nur Zahlen zu, bei denen das Runden eindeutig ist und am Ende keine Null steht.
  var skF = ['sin', 'cos', 'tan'], skL = ['Sinus', 'Kosinus', 'Tangens'], skS = ['Gegenkathete', 'Ankathete', 'Hypotenuse'], skB = [[0, 2], [1, 2], [0, 1]];   // Bruch der Formel: oben, unten (0 = Gegenkathete, 1 = Ankathete, 2 = Hypotenuse)
  function skR(f, w) { return Math[skF[f]](w * Math.PI / 180); }
  function skW(f, v) { return Math['a' + skF[f]](v) * 180 / Math.PI; }
  function skOk(x, n) { var s = x * Math.pow(10, n), r = Math.round(s); return Math.abs(s - Math.floor(s) - .5) > .03 && (!n || r % 10 > 0); }
  function skZ(x, n) { return String(Math.round(x * Math.pow(10, n)) / Math.pow(10, n)).replace('.', ','); }
  function skN(x) { var h = Math.round(x * 10); return nin(Math.floor(h / 10), 'sm') + '<b>,</b>' + nin(h % 10, 'sm'); }
  function skQ(a, b) { return '<span style="display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;line-height:1.45;margin:0 .15em"><span style="padding:0 .25em .12em">' + a + '</span><span style="border-top:3px solid var(--ink);padding:.16em .25em 0;align-self:stretch;text-align:center">' + b + '</span></span>'; }
  // Rechtwinkliges Dreieck mit dem Winkel al bei A; t = [Gegenkathete, Ankathete, Hypotenuse] (Texte); o: w = Drehung, sp = gespiegelt, name, be = anderer Winkel, col = {0: Farbe}, tap
  function skT(al, t, o) {
    o = o || {}; var r = Math.PI / 180, L = o.l || 230, P = [[0, 0], [Math.cos(al * r), 0], [Math.cos(al * r), Math.sin(al * r)]].map(function (p) {   // A, C (rechter Winkel), B
      var x = o.sp ? -p[0] : p[0], y = p[1], c = Math.cos((o.w || 0) * r), s = Math.sin((o.w || 0) * r); return [L * (x * c - y * s), -L * (x * s + y * c)];
    }), M = [(P[0][0] + P[1][0] + P[2][0]) / 3, (P[0][1] + P[1][1] + P[2][1]) / 3], E = [[1, 2], [0, 1], [0, 2]], s = '', x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9;
    var box = function (a, b, c, d) { x0 = Math.min(x0, a); y0 = Math.min(y0, b); x1 = Math.max(x1, c); y1 = Math.max(y1, d); };
    P.forEach(function (p) { box(p[0] - 8, p[1] - 8, p[0] + 8, p[1] + 8); });
    s += '<path d="M' + P.map(function (p) { return f1(p[0]) + ' ' + f1(p[1]); }).join('L') + 'z" fill="#cfe0fb" stroke="' + INK + '" stroke-width="4" stroke-linejoin="round"/>';
    var bog = function (i, a, b, R, txt) {   // Winkelbogen bei P[i] zwischen den Ecken a und b
      var u = Math.atan2(P[a][1] - P[i][1], P[a][0] - P[i][0]), v = Math.atan2(P[b][1] - P[i][1], P[b][0] - P[i][0]), d = v - u; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI;
      var T = Math.max(R * .66, (txt && txt.length > 1 ? 16 : 13) / Math.sin(Math.abs(d) / 2)); if (txt) R = Math.max(R, T + (txt.length > 1 ? 20 : 15));
      var q = function (w, z) { return [P[i][0] + z * Math.cos(w), P[i][1] + z * Math.sin(w)]; }, e = q(u, R), g = q(u + d, R), m = q(u + d / 2, txt ? T : R * .55);
      return '<path d="M' + f1(e[0]) + ' ' + f1(e[1]) + 'A' + R + ' ' + R + ' 0 0 ' + (d > 0 ? 1 : 0) + ' ' + f1(g[0]) + ' ' + f1(g[1]) + '" fill="none" stroke="' + INK + '" stroke-width="3"/>' + (txt ? tx(m[0], m[1] + 6, txt, txt.length > 1 ? 17 : 21, INK, 700) : '<circle cx="' + f1(m[0]) + '" cy="' + f1(m[1]) + '" r="3.5" fill="' + INK + '"/>');
    };
    s += bog(1, 0, 2, al > 64 ? 20 : 25) + bog(0, 1, 2, al > 64 ? 46 : 56, o.name || 'α') + (o.be ? bog(2, 0, 1, 50, o.be) : '');
    E.forEach(function (e, k) {
      var a = P[e[0]], b = P[e[1]], mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2, l = Math.hypot(b[0] - a[0], b[1] - a[1]), nx = (b[1] - a[1]) / l, ny = -(b[0] - a[0]) / l; if (nx * (M[0] - mx) + ny * (M[1] - my) > 0) { nx = -nx; ny = -ny; }
      if (o.col && o.col[k]) s += ln(a[0], a[1], b[0], b[1], o.col[k], 9);
      if (t && t[k]) { var w = t[k].length * 12.5, d = Math.abs(nx) * w / 2 + Math.abs(ny) * 11 + 11, X = mx + nx * d, Y = my + ny * d; s += tx(X, Y + 8, t[k], 23, INK, 800); box(X - w / 2 - 4, Y - 15, X + w / 2 + 4, Y + 15); }
    });
    if (o.tap) E.forEach(function (e, k) { var a = P[e[0]], b = P[e[1]]; s += '<g class="tp" data-v="' + k + '"><path d="M' + f1(a[0] + (b[0] - a[0]) * .14) + ' ' + f1(a[1] + (b[1] - a[1]) * .14) + 'L' + f1(a[0] + (b[0] - a[0]) * .86) + ' ' + f1(a[1] + (b[1] - a[1]) * .86) + '" stroke="#000" stroke-opacity="0" stroke-width="44" fill="none"/></g>'; });
    return '<svg class="gsv' + (o.tap ? ' tapk' : '') + '" data-l="' + [al].concat([0, 1, 2].map(function (k) { return t && t[k] || ''; })).join('|') + '" viewBox="' + f1(x0) + ' ' + f1(y0) + ' ' + f1(x1 - x0) + ' ' + f1(y1 - y0) + '" style="max-width:' + Math.round((x1 - x0) * 1.12) + 'px;margin:0 auto;letter-spacing:0">' + s + '</svg>';
  }
  function skD() { return { w: one([0, 0, 0, 90, 180, 270]), sp: Math.random() < .5 }; }   // Lage
  function skNb(t) { return t.replace(/(sin|cos|tan) (?=[α\d])/g, '$1' + NB).replace(/(α|x) ([=≈]) /g, '$1' + NB + '$2' + NB).replace(/ ([·:]) (?=[\dsct])/g, NB + '$1' + NB).replace(/(\d) (cm|m|%|€)(?![a-zäöü])/g, '$1' + NB + '$2'); }
  function skIn(head, story, bild, zl, id, why) { return { kind: 'inp', head: S(skNb(head)), body: (story ? '<div class="card story">' + S(skNb(story)) + '</div>' : '') + (bild ? zuG(bild) : '') + tgC(zl), ans: id, why: S(skNb(why)) }; }
  function skM(head, body, r, f, why, cols) { return pwM(skNb(head), body, r, uniq(f).filter(function (z) { return z !== r; }).slice(0, 2), S(skNb(why)), cols); }
  function skC(head, body, i, why) { return zwC(skNb(head), body, i, skF.map(function (f, k) { return [k, f]; }), S(skNb(why)), 3); }
  var skP = [[3, 4, 5], [6, 8, 10], [8, 6, 10], [4, 3, 5], [5, 12, 13], [12, 5, 13], [15, 8, 17], [8, 15, 17], [9, 12, 15], [12, 16, 20], [20, 15, 25], [10, 24, 26]];   // Gegenkathete, Ankathete, Hypotenuse
  function skAl(g, a) { return Math.round(Math.atan2(g, a) * 1800 / Math.PI) / 10; }
  function skLab(f, v, x, eh, unt) { var t = ['', '', '']; t[skB[f][unt ? 1 : 0]] = 'x'; t[skB[f][unt ? 0 : 1]] = v + ' ' + eh; return t; }   // x und die Zahl an die Seiten schreiben

  GEN.skseiten = function () {
    var za = lgNeu(function () { return [R(28, 60), one([0, 40, 90, 150, 180, 220, 270, 310]), R(0, 1)]; }), zp = pwT(skP), zk = pwT([0, 1, 2, 0]), zn = pwT([0, 1, 2]);
    var RF = pwT([['Die Hypotenuse ist die längste Seite.', 'r', 'Sie liegt gegenüber vom rechten Winkel.'], ['Die Ankathete liegt immer unten.', 'f', 'Das Dreieck kann auch gedreht sein. Die Ankathete liegt am Winkel α.'], ['Die Gegenkathete berührt den Winkel α nicht.', 'r', 'Sie liegt gegenüber.'], ['Jedes Dreieck hat eine Hypotenuse.', 'f', 'Nur rechtwinklige Dreiecke haben eine Hypotenuse.']]);
    var W = ['Die Gegenkathete liegt gegenüber vom Winkel α. Sie berührt ihn nicht.', 'Die Ankathete liegt am Winkel α und am rechten Winkel.', 'Die Hypotenuse liegt gegenüber vom rechten Winkel.'];
    return shuffle(['t', 't', 't', 't', 'm', 'm', 'm', 'n', 'n', 'r']).map(function (t) {
      var q, k, it, p;
      if (t === 'r') { q = RF(); return rfItem(q[0], q[1], q[2]); }
      if (t === 't') {
        q = za(); k = zk(); it = { kind: 'tap', head: S('Tippe auf die ' + skS[k] + '.'), body: '<div class="card gsw" id="skk">' + skT(q[0], null, { w: q[1], sp: q[2], tap: 1 }) + '</div>', ans: k, why: S(W[k]) };
        it.after = function (good, a) { var c = {}; if (!good) c[a] = NOC; c[k] = OKC; document.getElementById('skk').innerHTML = skT(q[0], null, { w: q[1], sp: q[2], col: c }); }; return it;
      }
      if (t === 'm') { q = za(); k = R(0, 2); p = ['', '', '']; p[k] = 'x'; var c = {}; c[k] = '#d9480f'; return zwC('Wie heißt die Seite x?', zuG(skT(q[0], p, { w: q[1], sp: q[2], col: c })), k, skS.map(function (n, i) { return [i, '<span style="font-size:.8em">' + n + '</span>']; }), S(W[k])); }
      p = zp(); k = zn(); return skIn('Wie lang ist die ' + skS[k] + '?', '', skT(skAl(p[0], p[1]), p.map(function (v) { return v + ' cm'; }), skD()), [nin(p[k], 'sm') + ' cm'], 'n' + k + p, W[k] + ' Sie ist ' + p[k] + ' cm lang.');
    });
  };

  GEN.skformeln = function () {
    var zp = lgNeu(function () { return [R(0, 2), one(skP)]; }), zf = pwT([0, 1, 2]), zw = lgNeu(function () { return [R(0, 2), R(0, 1), R(28, 60)]; });
    var RF = pwT([['Der Tangens braucht keine Hypotenuse.', 'r', 'Tangens ist Gegenkathete durch Ankathete.'], ['Die drei Formeln gelten in jedem Dreieck.', 'f', 'Sie gelten nur im rechtwinkligen Dreieck.'], ['Beim Kosinus steht die Ankathete oben im Bruch.', 'r', 'Kosinus ist Ankathete durch Hypotenuse.'], ['Beim Sinus steht die Hypotenuse oben im Bruch.', 'f', 'Sinus ist Gegenkathete durch Hypotenuse.']]);
    var F = function (f) { return skL[f] + ' ist ' + skS[skB[f][0]] + ' durch ' + skS[skB[f][1]] + '.'; };
    return shuffle(['f', 'f', 'f', 'b', 'b', 'b', 'b', 'w', 'w', 'r']).map(function (t) {
      var q, f, p, a, l;
      if (t === 'r') { q = RF(); return rfItem(q[0], q[1], q[2]); }
      if (t === 'f') { f = zf(); return skC('Welche Formel ist es?', '<div class="card story" style="text-align:center">' + S(skS[skB[f][0]] + ' durch ' + skS[skB[f][1]]) + '</div>', f, F(f)); }
      if (t === 'b') { q = zp(); f = q[0]; p = q[1]; a = p[skB[f][0]]; l = p[skB[f][1]]; return skIn('Stelle den Bruch auf.', '', skT(skAl(p[0], p[1]), p.map(function (v) { return v + ' cm'; }), skD()), [skF[f] + ' α = ' + skQ(nin(a, 'sm'), nin(l, 'sm'))], 'b' + q, F(f) + ' Also ' + a + ' durch ' + l + '.'); }
      q = zw(); f = q[0]; p = R(4, 15); return skC('Welche Formel passt?', zuG(skT(q[2], skLab(f, p, 0, 'cm', q[1]), Object.assign(skD(), { name: q[2] + '°' }))), f, 'Du brauchst die ' + skS[skB[f][0]] + ' und die ' + skS[skB[f][1]] + '. ' + F(f));
    });
  };

  GEN.sktasche = function () {
    var zv = lgNeu(function () { var f, w, v; do { f = R(0, 2); w = R(10, 75); v = skR(f, w); } while (!skOk(v, 2) || Math.round(v * 100) % 100 < 10 || v > 3); return [f, w]; });
    var za = lgNeu(function () { var f, v, w; do { f = R(0, 2); v = f === 2 ? R(2, 40) / 10 : R(15, 97) / 100; w = skW(f, v); } while (!skOk(w, 0) || v * 100 % 10 === 0 && f < 2 && Math.random() < .5); return [f, v]; });
    var zb = pwT([[0, 90, 1], [0, 0, 0], [1, 0, 1], [1, 90, 0], [2, 45, 1], [0, 30, .5], [1, 60, .5]]), zg = pwT([0, 1, 2]);
    var zr = lgNeu(function () { var f, w, k, x; do { f = R(0, 2); w = R(20, 65); k = R(3, 20); x = k * skR(f, w); } while (!skOk(x, 1)); return [f, w, k]; });
    var RF = pwT([['Für Winkel in Grad muss der Taschenrechner auf DEG stehen.', 'r', 'DEG oder D heißt: Der Taschenrechner rechnet in Grad.'], ['sin 30° ist 0,5.', 'r', 'Damit prüfst du, ob der Taschenrechner richtig eingestellt ist.'], ['Mit der Umkehrtaste bekommst du den Winkel.', 'r', 'Sie macht aus dem Wert wieder den Winkel.'], ['Der Sinus kann 1,5 sein.', 'f', 'Der Sinus ist nie größer als 1.']]);
    return shuffle(['v', 'v', 'v', 'a', 'a', 'a', 'z', 'b', 'g', 'r']).map(function (t) {
      var q, v, h;
      if (t === 'r') { q = RF(); return rfItem(q[0], q[1], q[2]); }
      if (t === 'v') { q = zv(); v = skR(q[0], q[1]); h = Math.round(v * 100); return skIn('Bestimme den Wert. Runde auf zwei Stellen nach dem Komma.', '', '', [skF[q[0]] + ' ' + q[1] + '° ≈ ' + nin(Math.floor(h / 100), 'sm') + '<b>,</b>' + nin(h % 100, 'sm')], 'v' + q, 'Tippe ' + skF[q[0]] + ' ' + q[1] + ' ein. Gerundet sind es ' + skZ(v, 2) + '.'); }
      if (t === 'a') { q = za(); v = Math.round(skW(q[0], q[1])); return skIn('Bestimme den Winkel. Runde auf ganze Grad.', '', '', [skF[q[0]] + ' α = ' + skZ(q[1], 2), 'α ≈ ' + nin(v, 'sm') + '°'], 'a' + q, 'Nimm die Umkehrtaste und tippe ' + skZ(q[1], 2) + ' ein. Der Winkel ist ungefähr ' + v + '° groß.'); }
      if (t === 'z') { q = zr(); v = q[2] * skR(q[0], q[1]); return skIn('Rechne in einer Zeile. Runde auf eine Stelle nach dem Komma.', '', '', [q[2] + ' · ' + skF[q[0]] + ' ' + q[1] + '° ≈ ' + skN(v)], 'z' + q, 'Gerundet sind es ' + skZ(v, 1) + '.'); }
      if (t === 'b') { q = zb(); return skM('Wie groß ist ' + skF[q[0]] + ' ' + q[1] + '°?', '', String(q[2]).replace('.', ','), ['0', '1', '0,5'], 'Das ist ein besonderer Wert: ' + skF[q[0]] + ' ' + q[1] + '° = ' + skZ(q[2], 1) + '.', 3); }
      v = zg(); return zwC('Der Winkel α wird größer. Was passiert mit ' + skF[v] + ' α?', '', v === 1 ? 'k' : 'g', [['g', 'wird größer'], ['k', 'wird kleiner']], S(skNb(skF[v] + ' 20° ist ungefähr ' + skZ(skR(v, 20), 2) + ', ' + skF[v] + ' 60° ist ungefähr ' + skZ(skR(v, 60), 2) + '.')), 2);
    });
  };

  function skZs(unt) { return lgNeu(function () { var f, w, k, x; do { f = R(0, 2); w = R(27, 62); k = R(4, 20); x = unt ? k / skR(f, w) : k * skR(f, w); } while (!skOk(x, 1)); return [f, w, k]; }); }
  GEN.skseite = function () {
    var zo = skZs(0), zu = skZs(1), zm = lgNeu(function () { var w; do { w = R(27, 62); } while (w === 45); return [R(0, 2), w, R(4, 20), R(0, 1)]; });
    var RF = pwT([['Steht x oben im Bruch, multiplizierst du.', 'r', 'Zum Beispiel sin 35° = x durch 10. Dann ist x = 10 · sin 35°.'], ['Steht x unten im Bruch, multiplizierst du.', 'f', 'Dann teilst du die Zahl durch den Sinus, Kosinus oder Tangens.'], ['Eine Kathete ist immer kürzer als die Hypotenuse.', 'r', 'Damit kannst du dein Ergebnis prüfen.']]);
    return shuffle(['o', 'o', 'o', 'o', 'u', 'u', 'm', 'm', 'f', 'r']).map(function (t) {
      var q, x, F, u;
      if (t === 'r') { q = RF(); return rfItem(q[0], q[1], q[2]); }
      if (t === 'm' || t === 'f') {
        q = zm(); F = skF[q[0]] + ' ' + q[1] + '°'; u = q[3]; var b = zuG(skT(q[1], skLab(q[0], q[2], 0, 'cm', u), Object.assign(skD(), { name: q[1] + '°' })));
        if (t === 'f') return skC('Welche Formel passt?', b, q[0], 'x und die Zahl stehen an der ' + skS[skB[q[0]][0]] + ' und der ' + skS[skB[q[0]][1]] + '. Das gehört zum ' + skL[q[0]] + '.');
        return skM('Welche Rechnung passt?', b, 'x = ' + q[2] + (u ? ' : ' : ' · ') + F, ['x = ' + q[2] + (u ? ' · ' : ' : ') + F, 'x = ' + q[2] + (u ? ' : ' : ' · ') + skF[(q[0] + 1) % 3] + ' ' + q[1] + '°'], 'Es ist der ' + skL[q[0]] + '. x steht ' + (u ? 'unten im Bruch. Also teilst du.' : 'oben im Bruch. Also multiplizierst du.'));
      }
      u = t === 'u'; q = u ? zu() : zo(); F = skF[q[0]] + ' ' + q[1] + '°'; x = u ? q[2] / skR(q[0], q[1]) : q[2] * skR(q[0], q[1]);
      return skIn('Berechne x. Runde auf eine Stelle nach dem Komma.', '', skT(q[1], skLab(q[0], q[2], 0, 'cm', u), Object.assign(skD(), { name: q[1] + '°' })), [F + ' = ' + (u ? skQ(q[2], 'x') : skQ('x', q[2])), 'x ≈ ' + skN(x) + ' cm'], t + q, 'x = ' + q[2] + (u ? ' : ' : ' · ') + F + '. Gerundet sind es ' + skZ(x, 1) + ' cm.');
    });
  };

  GEN.skwinkel = function () {
    var zw = lgNeu(function () { var f, a, b, w; do { f = R(0, 2); a = R(3, 15); b = R(4, 18); w = f < 2 && a >= b ? 0 : skW(f, a / b); } while (w < 27 || w > 63 || !skOk(w, 0)); return [f, a, b]; }), zb = lgNeu(function () { return R(12, 78); });
    var D = function (q) { var t = ['', '', '']; t[skB[q[0]][0]] = q[1] + ' cm'; t[skB[q[0]][1]] = q[2] + ' cm'; return skT(Math.round(skW(q[0], q[1] / q[2]) * 10) / 10, t, skD()); };
    var RF = pwT([['Die beiden spitzen Winkel sind zusammen 90°.', 'r', 'Alle drei Winkel sind 180°. Der rechte Winkel hat 90°.'], ['Für den Winkel brauchst du die Umkehrtaste.', 'r', 'Sie macht aus dem Bruch den Winkel.'], ['Kennst du beide Katheten, nimmst du den Sinus.', 'f', 'Dann nimmst du den Tangens.']]);
    return shuffle(['w', 'w', 'w', 'w', 'b', 'b', 'f', 'f', 'u', 'r']).map(function (t) {
      var q, w, f;
      if (t === 'r') { q = RF(); return rfItem(q[0], q[1], q[2]); }
      if (t === 'b') { q = zb(); return skIn('Berechne den anderen spitzen Winkel β im rechtwinkligen Dreieck.', '', '', ['α = ' + q + '°', 'β = ' + nin(90 - q, 'sm') + '°'], 'b' + q, '90° − ' + q + '° = ' + (90 - q) + '°.'); }
      q = zw(); f = q[0]; w = Math.round(skW(f, q[1] / q[2]));
      if (t === 'f') return skC('Der Winkel α ist gesucht. Welche Formel passt?', zuG(D(q)), f, 'Du kennst die ' + skS[skB[f][0]] + ' und die ' + skS[skB[f][1]] + '. Das gehört zum ' + skL[f] + '.');
      if (t === 'u') return skM('Welcher Bruch passt?', zuG(D(q)), skF[f] + ' α = ' + q[1] + ' : ' + q[2], [skF[f] + ' α = ' + q[2] + ' : ' + q[1], skF[(f + 1) % 3] + ' α = ' + q[1] + ' : ' + q[2]], skL[f] + ' ist ' + skS[skB[f][0]] + ' durch ' + skS[skB[f][1]] + '.');
      return skIn('Berechne den Winkel α. Runde auf ganze Grad.', '', D(q), [skF[f] + ' α = ' + skQ(q[1], q[2]), 'α ≈ ' + nin(w, 'sm') + '°'], 'w' + q, 'Tippe die Umkehrtaste und dann ' + q[1] + ' : ' + q[2] + ' in Klammern. Der Winkel ist ungefähr ' + w + '° groß.');
    });
  };

  GEN.sksteigung = function () {
    var zh = lgNeu(function () { var p, l; do { p = R(3, 25); l = one([50, 100, 100, 200, 300, 400, 500]); } while (p * l % 100); return [p, l]; }), zp = lgNeu(function () { var p, l; do { p = R(3, 25); l = one([20, 25, 50, 100, 200, 400, 500]); } while (p * l % 100); return [p, l]; });
    var zw = lgNeu(function () { var p; do { p = one([5, 8, 10, 12, 15, 18, 20, 25, 30, 40, 50, 100]); } while (!skOk(skW(2, p / 100), 0) && p !== 100); return p; }), zr = pwT([[30, 5], [40, 5], [60, 12], [90, 10], [20, 4], [50, 10], [24, 4], [80, 10]]);
    var RF = pwT([['12 % Steigung heißt: Auf 100 m waagerecht geht es 12 m nach oben.', 'r', 'So liest du das Straßenschild.'], ['100 % Steigung ist eine senkrechte Wand.', 'f', 'Bei 100 % geht es auf 100 m genau 100 m nach oben. Der Winkel ist 45°.'], ['Die Steigung ist der Tangens vom Winkel.', 'r', 'Höhe durch waagerechte Länge.']]);
    return shuffle(['h', 'h', 'h', 'p', 'p', 'p', 'w', 'w', 'j', 'r']).map(function (t) {
      var q, h, w;
      if (t === 'r') { q = RF(); return rfItem(q[0], q[1], q[2]); }
      if (t === 'h') { q = zh(); h = q[0] * q[1] / 100; return skIn('Wie viele Meter geht es nach oben?', '', '', [q[0] + ' % Steigung', q[1] + ' m waagerecht', nin(h, 'sm') + ' m'], 'h' + q, 'Auf 100 m sind es ' + q[0] + ' m. Auf ' + q[1] + ' m sind es ' + h + ' m.'); }
      if (t === 'p') { q = zp(); h = q[0] * q[1] / 100; return skIn('Berechne die Steigung in Prozent.', '', '', ['Höhe: ' + h + ' m', 'waagerechte Länge: ' + q[1] + ' m', nin(q[0], 'sm') + ' %'], 'p' + q, h + ' : ' + q[1] + ' = ' + skZ(q[0] / 100, 2) + '. Das sind ' + q[0] + ' %.'); }
      if (t === 'w') { q = zw(); w = Math.round(skW(2, q / 100)); return skIn('Wie groß ist der Winkel bei ' + q + ' % Steigung? Runde auf ganze Grad.', '', '', ['tan α = ' + skQ(q, 100), 'α ≈ '.replace('≈', q === 100 ? '=' : '≈') + nin(w, 'sm') + '°'], 'w' + q, 'Nimm die Umkehrtaste vom Tangens und tippe ' + skZ(q / 100, 2) + ' ein. Der Winkel ist ' + (q === 100 ? '' : 'ungefähr ') + w + '° groß.'); }
      q = zr(); w = q[0] / q[1]; return fuJn('Eine Rampe für Rollstühle darf höchstens 6 % Steigung haben. Ist diese Rampe erlaubt?', tgC(['Höhe: ' + skZ(q[0] / 100, 1 + (q[0] % 10 ? 1 : 0)) + ' m', 'waagerechte Länge: ' + q[1] + ' m']), w <= 6, skNb(skZ(q[0] / 100, 2) + ' : ' + q[1] + ' = ' + skZ(w / 100, 3) + '. Das sind ' + skZ(w, 1) + ' %.'));
    });
  };

  GEN.skalltag = function () {
    // [Formel, Text mit # (Länge) und ~ (Winkel), Frage, Längen, Winkel]
    var V = [[2, 'Du stehst # m von einem Baum entfernt. Vom Boden aus siehst du die Spitze unter einem Winkel von ~°.', 'Wie hoch ist der Baum?', [12, 30], [30, 50]], [2, 'Du stehst # m von einem Turm entfernt. Vom Boden aus siehst du die Spitze unter einem Winkel von ~°.', 'Wie hoch ist der Turm?', [30, 80], [28, 48]], [0, 'Eine Leiter ist # m lang. Sie bildet mit dem Boden einen Winkel von ~°.', 'Wie hoch reicht die Leiter?', [4, 9], [65, 74]], [1, 'Eine Leiter ist # m lang. Sie bildet mit dem Boden einen Winkel von ~°.', 'Wie weit steht die Leiter unten von der Wand weg?', [4, 9], [65, 74]], [0, 'Eine Drachenschnur ist # m lang und gespannt. Sie bildet mit dem Boden einen Winkel von ~°.', 'Wie hoch fliegt der Drachen?', [30, 80], [35, 62]], [0, 'Die Feuerwehr fährt eine Drehleiter # m weit aus. Der Winkel ist ~°.', 'Wie viele Meter reicht die Leiter nach oben?', [15, 30], [45, 65]]];
    var U = [[0, 'Eine Skaterampe ist # m hoch. Die Fahrfläche ist ~ m lang.', 'Wie groß ist der Winkel am Boden?', [2, 3], [3, 6], [28, 62]], [2, 'Ein Mast ist # m hoch. Sein Schatten ist ~ m lang.', 'Unter welchem Winkel treffen die Sonnenstrahlen auf den Boden?', [3, 9], [3, 12], [28, 62]], [1, 'Eine Leiter ist ~ m lang. Unten steht sie # m von der Wand weg.', 'Wie groß ist der Winkel am Boden?', [1, 3], [4, 9], [62, 76]]];
    var zv = pwT(V), zf = pwT(V), zu = pwT(U), zd = lgNeu(function () { return R(1, 1e6); });
    return shuffle(['v', 'v', 'v', 'v', 'v', 'f', 'f', 'f', 'u', 'u']).map(function (t) {
      var q, k, w, x, s;
      if (t === 'u') {
        q = zu(); var a, b; do { a = R(q[3][0], q[3][1]); b = R(q[4][0], q[4][1]); w = q[0] < 2 && a >= b ? 0 : skW(q[0], a / b); } while (w < q[5][0] || w > q[5][1] || !skOk(w, 0)); w = Math.round(w); s = ['', '', '']; s[skB[q[0]][0]] = a + ' m'; s[skB[q[0]][1]] = b + ' m';
        return skIn(q[2] + ' Runde auf ganze Grad.', q[1].replace('#', a).replace('~', b), skT(skW(q[0], a / b), s, {}), [skF[q[0]] + ' α = ' + skQ(a, b), 'α ≈ ' + nin(w, 'sm') + '°'], 'u' + q[0] + a + '-' + b, 'Nimm die Umkehrtaste und tippe ' + a + ' : ' + b + ' in Klammern. Der Winkel ist ungefähr ' + w + '° groß.');
      }
      q = t === 'v' ? zv() : zf(); do { k = R(q[3][0], q[3][1]); w = R(q[4][0], q[4][1]); x = k * skR(q[0], w); } while (!skOk(x, 1)); s = q[1].replace('#', k).replace('~', w);
      if (t === 'f') return skC(q[2] + ' Welche Formel passt?', '<div class="card story">' + S(skNb(s)) + '</div>', q[0], 'Bekannt ist die ' + skS[skB[q[0]][1]] + '. Gesucht ist die ' + skS[skB[q[0]][0]] + '.');
      return skIn(q[2] + ' Runde auf eine Stelle nach dem Komma.', s, skT(w, skLab(q[0], k, 0, 'm', 0), { name: w + '°' }), ['x ≈ ' + skN(x) + ' m'], 'v' + q[0] + k + '-' + w, 'x = ' + k + ' · ' + skF[q[0]] + ' ' + w + '°. Gerundet sind es ' + skZ(x, 1) + ' m.');
    });
  };
  TIP.skseiten = S('Suche zuerst den rechten Winkel. Gegenüber liegt die Hypotenuse. Die Gegenkathete berührt den Winkel α nicht.');
  TIP.skformeln = S('Sinus: Gegenkathete durch Hypotenuse. Kosinus: Ankathete durch Hypotenuse. Tangens: Gegenkathete durch Ankathete.');
  TIP.sktasche = S('Prüfe zuerst: sin 30° muss 0,5 ergeben. Für den Winkel nimmst du die Umkehrtaste.');
  TIP.skseite = S('x oben im Bruch: multiplizieren. x unten im Bruch: dividieren.');
  TIP.skwinkel = S('Stelle den Bruch auf und nimm die Umkehrtaste. Beide spitzen Winkel sind zusammen 90°.');
  TIP.sksteigung = S('Steigung heißt Höhe durch waagerechte Länge. 0,08 sind 8 %.');
  TIP.skalltag = S('Leiter und Schnur sind die Hypotenuse. Eine Höhe liegt gegenüber vom Winkel am Boden.');

  // ============================================================ Statistik (Jahrgang 10, lernzieldifferent, 29.12.2026)
  function stSo(a) { return a.slice().sort(function (x, y) { return x - y; }); }
  function stMed(a) { var s = stSo(a), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; }
  function stZ(k, lo, hi, f) { var o = []; while (o.length < k) { var x = R(lo, hi) * (f || 1); if (o.indexOf(x) < 0) o.push(x); } return o; }   // k verschiedene Zahlen
  function stM(k, lo, hi, f) { var a; do { a = stZ(k, lo, hi, f); } while (ddSum(a) % k); return a; }   // ganzer Mittelwert
  function stJ(a) { return a.map(fmt).join('; '); }
  function stAb(a) { var m = ddSum(a) / a.length; return a.map(function (x) { return Math.abs(x - m); }); }
  function stP(A) {   // Punktdiagramme untereinander: A = [[Name, Werte], …], Achse 0 bis 10
    var s = '', H = 0;
    A.forEach(function (q) {
      var c = {}, m = 1, i, y; q[1].forEach(function (x) { c[x] = (c[x] || 0) + 1; m = Math.max(m, c[x]); }); y = H + m * 24 + 14;
      s += tx(16, y, q[0], 28, INK, 800) + ln(44, y, 476, y, INK, 3.5);
      for (i = 0; i <= 10; i++) s += ln(60 + i * 40, y - 5, 60 + i * 40, y + 5, INK, 3) + tx(60 + i * 40, y + 27, i, 19, INK, 600);
      c = {}; q[1].forEach(function (x) { c[x] = (c[x] || 0) + 1; s += '<circle cx="' + (60 + x * 40) + '" cy="' + (y + 6 - c[x] * 24) + '" r="10" fill="' + AC + '" stroke="' + INK + '" stroke-width="2"/>'; });
      H = y + 46;
    });
    return '<svg class="gsv" data-l="' + A.map(function (q) { return q[1].join(','); }).join('|') + '" viewBox="0 0 490 ' + H + '" style="max-width:520px;margin:0 auto;letter-spacing:0">' + s + '</svg>';
  }

  GEN.strangliste = function () {
    var zo = lgNeu(function () { return Math.random() < .3 ? stZ(5, 130, 190) : stZ(5, 2, 40); }), zk = lgNeu(function () { return Math.random() < .4 ? stZ(6, 20, 120, 5) : stZ(R(5, 7), 3, 60); }), zd = lgNeu(function () { var a = stZ(4, 2, 30); return shuffle(a.concat([one(a)])); }), zz_ = lgNeu(function () { return stSo(stZ(8, 1, 20)); }), ze = lgNeu(function () { return stZ(6, 5, 60); });
    var E = pwT(['€', 'min', 'cm']);
    var RF = pwT([['Die Rangliste beginnt mit dem kleinsten Wert.', 'r', 'Danach werden die Werte immer größer.'], ['Kommt ein Wert zweimal vor, schreibst du ihn nur einmal auf.', 'f', 'Du schreibst ihn auch zweimal auf.'], ['Urliste und Rangliste haben gleich viele Werte.', 'r', 'Du ordnest die Werte nur. Es fällt keiner weg.'], ['In der Urliste sind die Werte schon geordnet.', 'f', 'In der Urliste stehen sie so, wie sie genannt wurden.']]);
    return shuffle(['o', 'o', 'o', 'k', 'k', 'w', 'w', 'z', 'e', 'r']).map(function (t) {
      var q, s, i, x;
      if (t === 'r') { q = RF(); return rfItem(q[0], q[1], q[2]); }
      if (t === 'o') { q = zo(); s = stSo(q); return { kind: 'order', head: S('Tippe die Werte der Reihe nach an. Beginne mit dem kleinsten Wert.'), nums: q, ans: s, sep: ';', why: S('Rangliste: ' + stJ(s) + '.') }; }
      if (t === 'k') { q = zk(); s = stSo(q); i = E(); return waIn('Wie groß ist der kleinste und der größte Wert?', [stJ(q) + ' ' + i, 'kleinster: ' + nin(s[0], 'sm') + ' ' + i, 'größter: ' + nin(s[s.length - 1], 'sm') + ' ' + i], 'k' + q, 'Der kleinste Wert ist ' + s[0] + ' und der größte ist ' + s[s.length - 1] + '.'); }
      if (t === 'w') { q = zd(); s = stSo(q); x = s.slice(); i = x[1] === x[2] ? 2 : 1; x[i] = s[i + 1]; x[i + 1] = s[i]; if (String(x) === String(s)) { x = s.slice(); i = x[3] === x[4] ? 0 : 3; x[i] = s[i + 1]; x[i + 1] = s[i]; } return waM('Welche Rangliste passt?', big(stJ(q), 'sm'), stJ(s), [stJ(uniq(s)), stJ(x)], 'Es sind fünf Werte. Ein Wert kommt zweimal vor. Geordnet: ' + stJ(s) + '.', 1); }
      if (t === 'z') { q = zz_(); i = R(2, 6); return waIn('Wie viele Werte sind größer als ' + q[i] + '?', [stJ(q), nin(7 - i, 'sm') + ' Werte'], 'z' + q, 'Größer als ' + q[i] + ': ' + stJ(q.slice(i + 1)) + '.'); }
      q = ze(); s = stSo(q); i = R(1, 4); return waIn('Welcher Wert fehlt in der Rangliste?', ['Urliste: ' + stJ(q), s.slice(0, i).join('; ') + '; ' + nin(s[i], 'sm') + ' ; ' + s.slice(i + 1).join('; ')], 'e' + q, 'Vergleiche die Listen. In der Rangliste fehlt ' + s[i] + '.');
    });
  };

  GEN.sthaeufigkeit = function () {
    var X = function () { var g, a; do { g = one([10, 20, 25, 40, 50, 60, 80, 200]); a = R(2, g - 1); } while (a * 100 % g || a * 100 / g % 5 && g > 50); return [a, g, a * 100 / g]; }, zp = lgNeu(X), zb = lgNeu(function () { var x; do { x = X(); } while (x[0] * 2 === x[1] || x[1] < 20); return x; }), zu = lgNeu(function () { return [one([10, 20, 25, 30, 40, 50, 60, 75]), one([20, 40, 60, 80, 200, 400])]; });
    var K = pwT([['Jugendliche haben einen Nebenjob.', 'arbeiten im Café'], ['Jugendliche wurden gefragt.', 'hören am liebsten Rap'], ['Jugendliche wurden gefragt.', 'kommen mit dem Rad'], ['Jugendliche wurden gefragt.', 'schauen am Handy meist Videos']]);
    var D = pwT([[7, 8, 3, 2], [6, 9, 1, 4], [5, 10, 2, 3], [4, 7, 8, 1], [9, 5, 4, 2], [3, 6, 10, 1]]), N = pwT([['Pop', 'Rap', 'Rock', 'Metal'], ['Bus', 'Rad', 'zu Fuß', 'Auto'], ['Pizza', 'Döner', 'Salat', 'Wrap']]);
    var RF = pwT([['Die absolute Häufigkeit ist eine Anzahl.', 'r', 'Sie sagt, wie oft etwas vorkommt.'], ['Die relative Häufigkeit ist ein Anteil.', 'r', 'Du gibst sie als Bruch oder in Prozent an.'], ['Alle relativen Häufigkeiten zusammen sind 100 %.', 'r', 'Alle Antworten zusammen sind das Ganze.'], ['5 von 20 sind 5 %.', 'f', '5 : 20 · 100 = 25. Das sind 25 %.']]);
    return shuffle(['p', 'p', 'p', 'b', 's', 'u', 'u', 'd', 'g', 'v', 'r']).slice(0, 10).map(function (t) {
      var q, y, n, i;
      if (t === 'r') { q = RF(); return rfItem(waN(q[0]), q[1], waN(q[2])); }
      if (t === 'p') { q = zp(); return waIn('Berechne die relative Häufigkeit in Prozent.', [q[0] + ' von ' + q[1] + ' = ' + nin(q[2], 'sm') + ' %'], 'p' + q, 'Tippe ein: ' + q[0] + ' : ' + q[1] + ' · 100 = ' + q[2] + '.'); }
      if (t === 'b') { q = zb(); return waM(q[0] + ' von ' + q[1] + ' Jugendlichen sagen Ja. Welcher Bruch passt?', '', q[0] + '/' + q[1], [q[1] + '/' + q[0], q[0] + '/' + (q[1] - q[0])], 'Oben steht die Anzahl, unten stehen alle: ' + q[0] + '/' + q[1] + '.', 3); }
      if (t === 's') { q = zp(); y = K(); return waIn('Wie viel Prozent sind das?', [nin(q[2], 'sm') + ' %'], 's' + q, q[0] + ' : ' + q[1] + ' · 100 = ' + q[2] + '.', q[1] + ' ' + y[0] + ' Davon ' + y[1] + ': ' + q[0] + '.'); }
      if (t === 'u') { q = zu(); return waIn('Wie viele Jugendliche sind es?', [q[0] + ' % von ' + q[1] + ' = ' + nin(q[0] * q[1] / 100, 'sm')], 'u' + q, q[1] + ' : 100 · ' + q[0] + ' = ' + q[0] * q[1] / 100 + '.'); }
      if (t === 'd' || t === 'g') {
        q = D(); n = N(); i = R(0, 3); y = '<div data-l="' + q.join(',') + '">' + zuG(ddSa(q.map(function (w, j) { return [n[j], w]; }), 2, 5)) + '</div>';
        if (t === 'g') return { kind: 'inp', head: S('Wie viele Jugendliche wurden gefragt?'), body: y + tgC([nin(ddSum(q), 'sm')]), ans: 'g' + q, why: S('Addiere alle Säulen: ' + q.join(' + ') + ' = ' + ddSum(q) + '.') };
        return { kind: 'inp', head: S(waN('20 Jugendliche wurden gefragt. Wie viel Prozent sagen „' + n[i] + '“?')), body: y + tgC([nin(q[i] * 5, 'sm') + NB + '%']), ans: 'd' + i + q, why: S('Die Säule zeigt ' + q[i] + '. ' + q[i] + ' : 20 · 100 = ' + q[i] * 5 + '.') };
      }
      do { q = zp(); y = zp(); } while (q[2] === y[2]);
      return zwC('Wer schießt sicherer?', '<div class="card story">' + S('Lina trifft ' + q[0] + ' von ' + q[1] + ' Elfmetern.') + '<br>' + S('Yusuf trifft ' + y[0] + ' von ' + y[1] + ' Elfmetern.') + '</div>', q[2] > y[2] ? 'L' : 'Y', [['L', 'Lina'], ['Y', 'Yusuf']], S(waN('Lina: ' + q[2] + ' %. Yusuf: ' + y[2] + ' %.')), 2);
    });
  };

  GEN.stmittelwerte = function () {
    var zm = lgNeu(function () { return stM(one([3, 4, 5]), 2, 20); }), zo = lgNeu(function () { return stZ(one([3, 5, 5]), 1, 30); }), zg = lgNeu(function () { var a; do { a = stSo(stZ(4, 1, 24)); } while ((a[1] + a[2]) % 2); return a; }), zx = lgNeu(function () { var a = stZ(4, 2, 20); return shuffle(a.concat([a[0]])); });
    var W = pwT([['blau', 'rot', 'grün'], ['Bus', 'Rad', 'Auto'], ['Pizza', 'Döner', 'Salat'], ['Rap', 'Pop', 'Rock']]);
    var C = pwT([['Der Wert in der Mitte der Rangliste', 1], ['Der Wert, der am häufigsten vorkommt', 2], ['Summe aller Werte geteilt durch die Anzahl', 0], ['Ein anderes Wort für Durchschnitt', 0]]), CN = ['Mittelwert', 'Median', 'Modalwert'];
    var RF = pwT([['Für den Median musst du die Werte zuerst ordnen.', 'r', 'Der Median steht in der Mitte der Rangliste.'], ['Der Median ist immer der größte Wert.', 'f', 'Er steht in der Mitte.'], ['Der Modalwert kann auch ein Wort sein.', 'r', 'Zum Beispiel die beliebteste Farbe.'], ['Bei fünf Werten teilst du die Summe durch vier.', 'f', 'Du teilst durch die Anzahl, also durch fünf.']]);
    return shuffle(['m', 'm', 'm', 'o', 'o', 'g', 'x', 'y', 'c', 'r']).map(function (t) {
      var q, s, n;
      if (t === 'r') { q = RF(); return rfItem(q[0], q[1], q[2]); }
      if (t === 'm') { q = zm(); s = ddSum(q); n = q.length; return waIn('Berechne den Mittelwert.', [stJ(q), 'Summe: ' + nin(s, 'sm'), nin(s, 'sm') + ' : ' + nin(n, 'sm') + ' = ' + nin(s / n, 'sm')], 'm' + q, q.join(' + ') + ' = ' + s + '. Dann ' + s + ' : ' + n + ' = ' + s / n + '.'); }
      if (t === 'o') { q = zo(); return waIn('Bestimme den Median.', [stJ(q), 'Median: ' + nin(stMed(q), 'sm')], 'o' + q, 'Geordnet: ' + stJ(stSo(q)) + '. In der Mitte steht ' + stMed(q) + '.'); }
      if (t === 'g') { q = zg(); return waIn('Bestimme den Median. Die Werte sind schon geordnet.', [stJ(q), 'Median: ' + nin(stMed(q), 'sm')], 'g' + q, 'In der Mitte stehen ' + q[1] + ' und ' + q[2] + '. (' + q[1] + ' + ' + q[2] + ') : 2 = ' + stMed(q) + '.'); }
      if (t === 'x') { q = zx(); s = q.filter(function (x, i) { return q.indexOf(x) !== i; })[0]; return waIn('Bestimme den Modalwert.', [stJ(q), 'Modalwert: ' + nin(s, 'sm')], 'x' + q, 'Die Zahl ' + s + ' kommt zweimal vor.'); }
      if (t === 'y') { s = shuffle(W().slice()); q = shuffle([s[0], s[0], s[0], s[1], s[1], s[2]]); return zwC('Wie heißt der Modalwert?', big(q.join('; '), 'sm'), s[0], shuffle(s.slice()).map(function (x) { return [x, x]; }), S('Dieses Wort kommt am häufigsten vor: ' + s[0] + '.'), 3); }
      q = C(); return zwC('Welcher Wert ist gemeint?', '<div class="card story">' + S(q[0]) + '</div>', q[1], CN.map(function (x, i) { return [i, x]; }), S('Das ist der ' + CN[q[1]] + '.'), 1);
    });
  };

  GEN.stausreisser = function () {
    var za = lgNeu(function () { var b = R(4, 30), a = stZ(4, b, b + 5); return shuffle(a.concat([Math.random() < .75 || b < 20 ? (b + 5) * R(3, 5) : R(1, 4)])); }), zb = lgNeu(function () { var a, x; do { a = stSo(stZ(3, 4, 16)); x = R(40, 90); } while ((ddSum(a) + x) % 4 || (a[1] + a[2]) % 2); return a.concat([x]); });
    var W = pwT([['Ein Schuhgeschäft will wissen, welche Größe am häufigsten gekauft wird.', 2], ['Welches Fach nennen die meisten als Lieblingsfach?', 2], ['Welche Farbe wird am häufigsten gewählt?', 2], ['Neun Mieten sind ähnlich, eine Miete ist extrem hoch. Welche Miete ist typisch?', 1], ['Die Chefin verdient viel mehr als alle anderen. Welches Gehalt ist typisch?', 1], ['Eine Person ist 80 Jahre alt, alle anderen sind 16. Welches Alter ist typisch?', 1], ['Fünf Noten liegen nah beieinander. Wie gut bist du im Schnitt?', 0], ['Vier Sprünge sind fast gleich weit. Wie weit springst du im Schnitt?', 0]]), N = ['Mittelwert', 'Median', 'Modalwert'], Y = ['Die Werte liegen nah beieinander. Der Mittelwert passt.', 'Es gibt einen Ausreißer. Der Median passt besser.', 'Gesucht ist, was am häufigsten vorkommt. Das ist der Modalwert.'];
    var RF = pwT([['Ein Ausreißer liegt weit weg von den anderen Werten.', 'r', 'Er ist viel größer oder viel kleiner.'], ['Ein Ausreißer verändert den Mittelwert stark.', 'r', 'Darum passt dann der Median besser.'], ['Ein Ausreißer ist immer der größte Wert.', 'f', 'Er kann auch sehr klein sein.'], ['Der Median ändert sich durch einen Ausreißer stark.', 'f', 'Er ändert sich kaum.']]);
    return shuffle(['a', 'a', 'a', 'w', 'w', 'w', 'b', 'b', 'r', 'r']).map(function (t) {
      var q, s, m;
      if (t === 'r') { q = RF(); return rfItem(q[0], q[1], q[2]); }
      if (t === 'a') { q = za(); s = stSo(q); m = s[4] - s[3] > s[1] - s[0] ? s[4] : s[0]; return zwC('Tippe den Ausreißer an.', '', m, q.map(function (x) { return [x, fmt(x)]; }), S('Die Zahl ' + m + ' liegt weit weg von den anderen Werten.'), 5); }
      if (t === 'w') { q = W(); return zwC('Welcher Wert passt?', '<div class="card story">' + S(q[0]) + '</div>', q[1], N.map(function (x, i) { return [i, x]; }), S(Y[q[1]]), 1); }
      q = zb(); s = ddSum(q); return waIn('Berechne Mittelwert und Median. Der Ausreißer ist ' + q[3] + '.', [stJ(q), 'Mittelwert: ' + nin(s / 4, 'sm'), 'Median: ' + nin(stMed(q), 'sm')], 'b' + q, 'Mittelwert: ' + s + ' : 4 = ' + s / 4 + '. Median: (' + q[1] + ' + ' + q[2] + ') : 2 = ' + stMed(q) + '.');
    });
  };

  GEN.ststreuung = function () {
    var zs = lgNeu(function () { return Math.random() < .3 ? stZ(4, 150, 190) : stZ(R(4, 5), 3, 60); }), za = lgNeu(function () { return stM(4, 3, 30); }), zm = lgNeu(function () { var a; do { a = stM(4, 2, 20); } while (ddSum(stAb(a)) % 4); return a; });
    var P = pwT([[[4, 5, 5, 5, 6], [1, 3, 5, 7, 9]], [[3, 4, 5, 6, 7], [1, 1, 5, 9, 9]], [[5, 6, 6, 7], [2, 4, 8, 10]], [[4, 4, 5, 5], [0, 3, 6, 9]], [[2, 3, 3, 4], [0, 1, 5, 6]]]);
    var RF = pwT([['Sind alle Werte gleich, ist die Spannweite 0.', 'r', 'Größter und kleinster Wert sind gleich.'], ['Eine große Spannweite heißt: Die Werte liegen nah beieinander.', 'f', 'Sie liegen weit auseinander.'], ['Die mittlere Abweichung schaut auf alle Werte.', 'r', 'Du nimmst von jedem Wert den Abstand zum Mittelwert.'], ['Ein Abstand zum Mittelwert kann negativ sein.', 'f', 'Ein Abstand ist nie negativ.']]);
    return shuffle(['s', 's', 's', 'p', 'p', 'a', 'a', 'm', 'm', 'r']).map(function (t) {
      var q, s, m, d;
      if (t === 'r') { q = RF(); return rfItem(q[0], q[1], q[2]); }
      if (t === 's') { q = zs(); s = stSo(q); m = s[s.length - 1]; return waIn('Berechne die Spannweite.', [stJ(q), nin(m, 'sm') + ' − ' + nin(s[0], 'sm') + ' = ' + nin(m - s[0], 'sm')], 's' + q, 'Größter Wert − kleinster Wert: ' + m + ' − ' + s[0] + ' = ' + (m - s[0]) + '.'); }
      if (t === 'p') { q = P(); d = Math.random() < .5; s = d ? [q[1], q[0]] : q; return zwC('Welche Daten streuen stärker?', zuG(stP([['A', s[0]], ['B', s[1]]])), d ? 'A' : 'B', [['A', 'A'], ['B', 'B']], S('Bei ' + (d ? 'A' : 'B') + ' liegen die Punkte weiter auseinander.'), 2); }
      if (t === 'a') { q = za(); m = ddSum(q) / 4; d = stAb(q); return waIn('Der Mittelwert ist ' + m + '. Wie groß sind die Abstände zum Mittelwert?', [stJ(q), d.map(function (x) { return nin(x, 'sm'); }).join(' ; ')], 'a' + q, 'Rechne größere Zahl minus kleinere Zahl. Die Abstände sind ' + stJ(d) + '.'); }
      q = zm(); m = ddSum(q) / 4; d = stAb(q); s = ddSum(d); return waIn('Berechne die mittlere Abweichung.', ['Werte: ' + stJ(q), 'Abstände zu ' + m + ': ' + stJ(d), 'Summe: ' + nin(s, 'sm'), nin(s, 'sm') + ' : 4 = ' + nin(s / 4, 'sm')], 'm' + q, d.join(' + ') + ' = ' + s + '. Dann ' + s + ' : 4 = ' + s / 4 + '.');
    });
  };

  GEN.stumfragen = function () {
    var G = pwT([['Wie viel Sport machen Jugendliche? Befragt wird die Fußballmannschaft.', 0, 'Diese Gruppe macht besonders viel Sport.'], ['Schmeckt das Essen in der Mensa? Aus jeder Klasse werden fünf ausgelost.', 1, 'Die Gruppe ist gemischt und der Zufall entscheidet.'], ['Welches Handy ist beliebt? Lina fragt ihre zwei besten Freundinnen.', 0, 'Zwei Personen sind zu wenige.'], ['Wie zufrieden sind alle mit dem Schulhof? 80 Jugendliche aus allen Klassen werden ausgelost.', 1, 'Es sind genug Personen und der Zufall entscheidet.'], ['Soll es mehr Radwege geben? Befragt werden nur Autofahrer.', 0, 'Es wird nur eine Gruppe gefragt.'], ['Was lesen Jugendliche gern? Aus jedem Jahrgang werden 20 ausgelost.', 1, 'Alle Jahrgänge sind dabei und der Zufall entscheidet.']]);
    var P = pwT([['„Bist du auch gegen die unfairen Hausaufgaben?“', 2], ['Drei Personen wurden gefragt.', 0], ['Alle Befragten kommen aus der Klasse 10a.', 1], ['„Du magst doch sicher Musik im Unterricht, oder?“', 2], ['Nur Mitglieder im Fitnessstudio wurden gefragt.', 1], ['Von 2' + NB + '000 Beschäftigten wurden vier gefragt.', 0]]), PN = ['zu wenige', 'nur eine Gruppe', 'Frage beeinflusst'], PY = ['Es wurden zu wenige Personen gefragt.', 'Es wurde nur eine Gruppe gefragt.', 'Die Frage gibt schon eine Antwort vor.'];
    var zh = lgNeu(function () { var n = one([20, 40, 50, 60, 100]), p, g; do { p = R(2, 18) * 5; g = one([200, 300, 400, 500, 600, 800, 1000, 1200]); } while (n * p % 100 || g * p % 100 || g < 4 * n); return [n * p / 100, n, p, g]; }), zt = lgNeu(function () { return one([[80, 800, 10], [50, 250, 20], [20, 400, 5], [250, 5000, 5], [30, 120, 25], [60, 300, 20], [45, 900, 5], [70, 700, 10], [36, 120, 30], [100, 2000, 5]]); });
    var RF = pwT([['Die Stichprobe ist kleiner als die Gesamtheit.', 'r', 'Du fragst nur einen Teil von allen.'], ['Eine gute Stichprobe ist gemischt.', 'r', 'So sind viele verschiedene Gruppen dabei.'], ['Es reicht, zwei Freunde zu fragen.', 'f', 'Das sind zu wenige Personen.'], ['Eine Hochrechnung ist immer ganz genau.', 'f', 'Sie ist nur eine Schätzung.']]);
    return shuffle(['g', 'g', 'g', 'p', 'p', 'h', 'h', 't', 't', 'r']).map(function (t) {
      var q;
      if (t === 'r') { q = RF(); return rfItem(q[0], q[1], q[2]); }
      if (t === 'g') { q = G(); return zwC('Ist die Stichprobe geeignet?', '<div class="card story">' + S(q[0]) + '</div>', q[1], [[1, 'geeignet'], [0, 'nicht geeignet']], S(q[2]), 1); }
      if (t === 'p') { q = P(); return zwC('Was ist das Problem?', '<div class="card story">' + S(q[0]) + '</div>', q[1], PN.map(function (x, i) { return [i, x]; }), S(PY[q[1]]), 1); }
      if (t === 'h') { q = zh(); return waIn('Rechne auf alle hoch.', [q[0] + ' : ' + q[1] + ' · 100 = ' + nin(q[2], 'sm') + ' %', fmt(q[3]) + ' : 100 · ' + '…' + ' = ' + nin(q[3] * q[2] / 100, 'sm')], 'h' + q, q[0] + ' : ' + q[1] + ' · 100 = ' + q[2] + '. Dann ' + fmt(q[3]) + ' : 100 · ' + q[2] + ' = ' + q[3] * q[2] / 100 + '.', q[0] + ' von ' + q[1] + ' Befragten sagen Ja. Insgesamt sind es ' + fmt(q[3]) + ' Personen.'); }
      q = zt(); return waIn('Wie viel Prozent werden gefragt?', [nin(q[2], 'sm') + ' %'], 't' + q, q[0] + ' : ' + fmt(q[1]) + ' · 100 = ' + q[2] + '.', 'Von ' + fmt(q[1]) + ' Personen werden ' + q[0] + ' gefragt.');
    });
  };
  TIP.strangliste = S('Beginne mit dem kleinsten Wert. Kommt ein Wert zweimal vor, schreibst du ihn auch zweimal auf.');
  TIP.sthaeufigkeit = S('Anzahl geteilt durch alle, dann mal 100. So bekommst du Prozent.');
  TIP.stmittelwerte = S('Mittelwert: Summe geteilt durch die Anzahl. Median: Mitte der Rangliste. Modalwert: am häufigsten.');
  TIP.stausreisser = S('Ausreißer: weit weg von den anderen. Dann passt der Median besser als der Mittelwert.');
  TIP.ststreuung = S('Spannweite: größter Wert minus kleinster Wert. Mittlere Abweichung: Durchschnitt der Abstände zum Mittelwert.');
  TIP.stumfragen = S('Gute Stichprobe: genug Personen, gemischt, zufällig ausgewählt.');

  // ============================================================ Mathe im Beruf (Jahrgang 10, lernzieldifferent, 29.12.2026)
  function beD(x) { var p = String(Math.round(x * 100) / 100).split('.'); return fmt(p[0]) + (p[1] ? ',' + p[1] : ''); }   // Dezimalzahl mit Komma
  function beU(m) { return Math.floor(m / 60) + ':' + (m % 60 < 10 ? '0' : '') + m % 60; }   // Minuten → Uhrzeit
  function beH(m) { return Math.floor(m / 60) + NB + 'h' + (m % 60 ? ' ' + m % 60 + NB + 'min' : ''); }
  function beF(m) { return nin(Math.floor(m / 60), 'sm') + ' h ' + nin(m % 60, 'sm') + ' min'; }
  function beT(kopf, z) { return '<div class="card" style="padding:14px 8px">' + gdSt(kopf, z.map(function (q) { return [waN(q[0]), waN(q[1])]; })) + '</div>'; }
  function beTI(head, kopf, z, zl, id, why) { return { kind: 'inp', head: S(waN(head)), body: beT(kopf, z) + tgC(zl.map(waN)), ans: id, why: S(waN(why)) }; }

  GEN.belohn = function () {
    var zb = lgNeu(function () { return [one([5, 8, 10, 12, 20, 25, 30, 35, 40]), R(13, 19)]; }), zz_ = lgNeu(function () { return Math.random() < .5 ? [R(3, 7) * 4, 25] : [R(6, 11) * 2, 50]; }), zn = lgNeu(function () { return [R(100, 320) * 10, R(21, 60) * 10]; }), zp = lgNeu(function () { return [one([1000, 1200, 1500, 2000, 2400, 3000]), one([20, 25, 30, 35])]; });
    var zl = lgNeu(function () { return [R(20, 32) * 100, R(12, 30) * 10, R(17, 26) * 10, R(18, 29) * 10, R(5, 9) * 10]; }), N = pwT(['Frau Weber', 'Herr Yilmaz', 'Lina', 'Can', 'Sofia', 'Herr Braun']);
    var C = pwT([['Lohn vor den Abzügen', 0], ['Betrag, der auf dein Konto kommt', 1], ['Versicherungen und Lohnsteuer', 2], ['Stunden mal Stundenlohn', 0], ['Brutto minus Abzüge', 1]]), CN = ['brutto', 'netto', 'Abzüge'];
    var RF = pwT([['Netto ist weniger als brutto.', 'r', 'Vom Brutto gehen die Abzüge ab.'], ['Brutto ist der Betrag, der auf dein Konto kommt.', 'f', 'Auf dein Konto kommt das Netto.'], ['Die Rentenversicherung gehört zu den Abzügen.', 'r', 'Sie wird vom Brutto abgezogen.'], ['Ein Zuschlag macht den Lohn kleiner.', 'f', 'Der Zuschlag kommt dazu.']]);
    return shuffle(['b', 'b', 'z', 'z', 'n', 'n', 'l', 'p', 'c', 'r']).map(function (t) {
      var q, s, n;
      if (t === 'r') { q = RF(); return rfItem(q[0], q[1], q[2]); }
      if (t === 'c') { q = C(); return zwC('Was ist gemeint?', '<div class="card story">' + S(q[0]) + '</div>', q[1], CN.map(function (x, i) { return [i, x]; }), S('Das ist: ' + CN[q[1]] + '.'), 1); }
      if (t === 'b') { q = zb(); s = q[0] * q[1]; return waIn('Berechne den Bruttolohn.', [q[0] + ' · ' + q[1] + ' = ' + nin(s, 'sm') + ' €'], 'b' + q, 'Stunden mal Stundenlohn: ' + q[0] + ' · ' + q[1] + ' = ' + s + '.', q[0] + ' Stunden; ' + q[1] + ' € pro Stunde'); }
      if (t === 'z') { q = zz_(); s = q[0] * q[1] / 100; return waIn('Berechne den Zuschlag und den neuen Stundenlohn.', ['Zuschlag: ' + nin(s, 'sm') + ' €', 'neu: ' + nin(q[0] + s, 'sm') + ' €'], 'z' + q, (q[1] === 25 ? '25 % ist ein Viertel: ' + q[0] + ' : 4 = ' : '50 % ist die Hälfte: ' + q[0] + ' : 2 = ') + s + '. Dann ' + q[0] + ' + ' + s + ' = ' + (q[0] + s) + '.', 'Stundenlohn: ' + q[0] + ' €; Zuschlag: ' + q[1] + ' %'); }
      if (t === 'n') { q = zn(); return waIn('Berechne das Netto.', [fmt(q[0]) + ' € − ' + q[1] + ' € = ' + nin(q[0] - q[1], 'sm') + ' €'], 'n' + q, 'Brutto minus Abzüge: ' + fmt(q[0]) + ' − ' + q[1] + ' = ' + fmt(q[0] - q[1]) + '.', 'Brutto: ' + fmt(q[0]) + ' €; Abzüge: ' + q[1] + ' €'); }
      if (t === 'l') { q = zl(); s = q[1] + q[2] + q[3] + q[4]; n = N(); return beTI('Berechne die Summe der Abzüge und das Netto.', 'Lohnabrechnung ' + n, [['Brutto', fmt(q[0]) + ' €'], ['Lohnsteuer', q[1] + ' €'], ['Krankenversicherung', q[2] + ' €'], ['Rentenversicherung', q[3] + ' €'], ['Pflegeversicherung', q[4] + ' €']], ['Abzüge: ' + nin(s, 'sm') + ' €', 'Netto: ' + nin(q[0] - s, 'sm') + ' €'], 'l' + q, 'Abzüge: ' + q.slice(1).join(' + ') + ' = ' + s + '. Netto: ' + fmt(q[0]) + ' − ' + s + ' = ' + fmt(q[0] - s) + '.'); }
      q = zp(); s = q[0] * q[1] / 100; return waIn('Wie viel Prozent vom Brutto werden abgezogen?', [nin(q[1], 'sm') + ' %'], 'p' + q, s + ' : ' + fmt(q[0]) + ' · 100 = ' + q[1] + '.', 'Brutto: ' + fmt(q[0]) + ' €; Abzüge: ' + s + ' €');
    });
  };

  GEN.berechnung = function () {
    var zm = lgNeu(function () { return [R(1, 12) * 100, one([19, 19, 7])]; }), za = lgNeu(function () { return one([[one([5, 10, 15, 20]), 'Rabatt'], [one([2, 3]), 'Skonto']]).concat([R(2, 12) * 100]); }), zg = lgNeu(function () { return [R(2, 9), one([15, 18, 24, 25, 35, 40, 45, 50])]; });
    var P = pwT([['Arbeitszeit', 'Farbe', 'Folie'], ['Arbeitszeit', 'Fliesen', 'Kleber'], ['Arbeitszeit', 'Lampen', 'Kabel'], ['Arbeitszeit', 'Reifen', 'Öl'], ['Arbeitszeit', 'Holz', 'Schrauben']]);
    var zr = lgNeu(function () { return [R(2, 8), one([40, 45, 50, 60]), R(2, 9), one([12, 15, 20, 30]), R(2, 6), one([5, 8, 10])]; }), zs = lgNeu(function () { var q; do { q = [R(2, 8) * 10, R(5, 30) * 10, R(2, 9) * 10]; } while ((q[0] + q[1] + q[2]) % 100); return q; }), zv = lgNeu(function () { var a, b; do { a = [R(5, 12) * 100, one([5, 10, 20])]; b = [R(5, 12) * 100, one([2, 3])]; } while (Math.abs(a[0] * (100 - a[1]) - b[0] * (100 - b[1])) < 1000 || a[0] <= b[0]); return a.concat(b); });
    var RF = pwT([['Die Mehrwertsteuer kommt zum Netto dazu.', 'r', 'So entsteht der Rechnungsbetrag.'], ['Skonto bekommst du, wenn du schnell zahlst.', 'r', 'Dann darfst du zum Beispiel 2 % abziehen.'], ['Durch Rabatt wird der Preis höher.', 'f', 'Rabatt macht den Preis kleiner.'], ['Der Rechnungsbetrag ist kleiner als die Summe netto.', 'f', 'Die Mehrwertsteuer kommt noch dazu.']]);
    return shuffle(['m', 'm', 'a', 'a', 'g', 'f', 'f', 's', 'v', 'r']).map(function (t) {
      var q, s, n, w, i, x;
      if (t === 'r') { q = RF(); return rfItem(waN(q[0]), q[1], waN(q[2])); }
      if (t === 'm') { q = zm(); s = q[0] * q[1] / 100; return waIn('Berechne die Mehrwertsteuer und den Preis mit Steuer.', ['Steuer: ' + nin(s, 'sm') + ' €', 'Preis: ' + nin(q[0] + s, 'sm') + ' €'], 'm' + q, fmt(q[0]) + ' : 100 · ' + q[1] + ' = ' + s + '. Dann ' + fmt(q[0]) + ' + ' + s + ' = ' + fmt(q[0] + s) + '.', 'Netto: ' + fmt(q[0]) + ' €; Mehrwertsteuer: ' + q[1] + ' %'); }
      if (t === 'a') { q = za(); s = q[2] * q[0] / 100; return waIn('Berechne den Abzug und den neuen Preis.', ['Abzug: ' + nin(s, 'sm') + ' €', 'neu: ' + nin(q[2] - s, 'sm') + ' €'], 'a' + q, fmt(q[2]) + ' : 100 · ' + q[0] + ' = ' + s + '. Dann ' + fmt(q[2]) + ' − ' + s + ' = ' + fmt(q[2] - s) + '.', 'Preis: ' + fmt(q[2]) + ' €; ' + q[1] + ': ' + q[0] + ' %'); }
      if (t === 'g') { q = zg(); return waIn('Wie hoch ist der Gesamtpreis?', [q[0] + ' · ' + q[1] + ' € = ' + nin(q[0] * q[1], 'sm') + ' €'], 'g' + q, 'Menge mal Einzelpreis: ' + q[0] + ' · ' + q[1] + ' = ' + q[0] * q[1] + '.', q[0] + ' Lampen; eine Lampe kostet ' + q[1] + ' €.'); }
      if (t === 'f') { q = zr(); n = P(); w = [q[0] * q[1], q[2] * q[3], q[4] * q[5]]; i = R(0, 2); x = w[i]; w[i] = x + one([10, 20, -5]); return zwC('Tippe die Zeile mit dem Fehler an.', '', i, n.map(function (y, j) { return [j, S(waN(y + ': ' + q[2 * j] + ' · ' + q[2 * j + 1] + ' € = ' + w[j] + ' €'))]; }), S(waN(q[2 * i] + ' · ' + q[2 * i + 1] + ' = ' + x + '. In der Rechnung steht ' + w[i] + ' €.')), 1); }
      if (t === 's') { q = zs(); n = P(); s = q[0] + q[1] + q[2]; x = s * 19 / 100; return beTI('Fülle die Rechnung aus.', 'Rechnung', n.map(function (y, j) { return [y, q[j] + ' €']; }), ['Summe netto: ' + nin(s, 'sm') + ' €', '19 % Steuer: ' + nin(x, 'sm') + ' €', 'Betrag: ' + nin(s + x, 'sm') + ' €'], 's' + q, q.join(' + ') + ' = ' + s + '. Steuer: ' + s + ' : 100 · 19 = ' + x + '. Betrag: ' + s + ' + ' + x + ' = ' + (s + x) + '.'); }
      q = zv(); s = q[0] * (100 - q[1]) / 100; x = q[2] * (100 - q[3]) / 100; return zwC('Welches Angebot ist günstiger?', '', s < x ? 'A' : 'B', [['A', S(waN('A: ' + fmt(q[0]) + ' €; ' + q[1] + ' % Rabatt'))], ['B', S(waN('B: ' + fmt(q[2]) + ' €; ' + q[3] + ' % Skonto'))]], S(waN('A kostet am Ende ' + fmt(s) + ' €. B kostet am Ende ' + fmt(x) + ' €.')), 1);
    });
  };

  GEN.bematerial = function () {
    var zw = lgNeu(function () { return [R(3, 12), one([2, 3, 3, 4]), one([2, 3, 4])]; }), zf = lgNeu(function () { return [R(2, 9), one([5, 6, 7, 8])]; }), zv = lgNeu(function () { return R(2, 15) * 10; }), zp = lgNeu(function () { var a, b; do { a = R(11, 70); b = R(2, 9); } while (a % b === 0); return [a, b]; }), zq = lgNeu(function () { return [R(2, 6), R(2, 6), one([4, 9, 10, 16])]; }), zl = lgNeu(function () { var a = R(5, 9), b = R(4, 7), c = R(1, 3); return [a, b, c, R(1, 3)]; });
    var W = pwT([['Eimer Farbe', 'Eimer'], ['Pakete Laminat', 'Pakete'], ['Säcke Kleber', 'Säcke'], ['Rollen Tapete', 'Rollen']]);
    var RF = pwT([['Türen und Fenster ziehst du von der Wandfläche ab.', 'r', 'Dort brauchst du keine Farbe.'], ['Verschnitt ist Material, das beim Zuschneiden übrig bleibt.', 'r', 'Darum kaufst du etwas mehr.'], ['Pakete rundest du immer ab.', 'f', 'Dann reicht das Material nicht. Runde immer auf.'], ['Eine Fläche gibst du in Metern an.', 'f', 'Eine Fläche gibst du in Quadratmetern an.']]);
    return shuffle(['w', 'w', 'f', 'v', 'v', 'p', 'p', 'q', 'l', 'r']).map(function (t) {
      var q, s, n, x;
      if (t === 'r') { q = RF(); return rfItem(q[0], q[1], q[2]); }
      if (t === 'w') { q = zw(); s = q[0] * q[1]; return waIn('Wie groß ist die Wandfläche ohne Tür?', [q[0] + ' · ' + q[1] + ' = ' + nin(s, 'sm'), nin(s, 'sm') + ' − ' + q[2] + ' = ' + nin(s - q[2], 'sm') + ' m²'], 'w' + q, q[0] + ' · ' + q[1] + ' = ' + s + '. Dann ' + s + ' − ' + q[2] + ' = ' + (s - q[2]) + '.', 'Wand: ' + q[0] + ' m lang und ' + q[1] + ' m hoch; Tür: ' + q[2] + ' m²'); }
      if (t === 'f') { q = zf(); s = q[0] * q[1]; return waIn('Wie viele Liter Farbe brauchst du?', [s + ' : ' + q[1] + ' = ' + nin(q[0], 'sm') + ' Liter'], 'f' + q, 'Teile die Fläche durch die Reichweite: ' + s + ' : ' + q[1] + ' = ' + q[0] + '.', 'Fläche: ' + s + ' m²; ein Liter reicht für ' + q[1] + ' m².'); }
      if (t === 'v') { q = zv(); return waIn('Rechne 10 % Verschnitt dazu.', ['10 % von ' + q + ' = ' + nin(q / 10, 'sm'), 'zusammen: ' + nin(q * 11 / 10, 'sm') + ' m²'], 'v' + q, q + ' : 10 = ' + q / 10 + '. Dann ' + q + ' + ' + q / 10 + ' = ' + q * 11 / 10 + '.', 'Boden: ' + q + ' m²'); }
      if (t === 'p') { q = zp(); if (Math.random() < .4) { n = W(); s = Math.floor(q[0] / q[1]); x = s + '' + ',' + R(1, 4); return zwC('Wie viele ' + n[1] + ' kaufst du?', '<div class="card story">' + S('Du brauchst ' + x + ' ' + n[0] + '.') + '</div>', s + 1, [[s, String(s)], [s + 1, String(s + 1)], [s + 5, String(s + 5)]], S('Es gibt nur ganze ' + n[1] + '. Runde auf: ' + (s + 1) + '.'), 3); }
        s = Math.ceil(q[0] / q[1]); return waIn('Wie viele Pakete brauchst du?', [nin(s, 'sm') + ' Pakete'], 'p' + q, q[0] + ' : ' + q[1] + ' liegt zwischen ' + (s - 1) + ' und ' + s + '. Runde auf: ' + s + ' Pakete.', 'Boden: ' + q[0] + ' m²; ein Paket reicht für ' + q[1] + ' m².'); }
      if (t === 'q') { q = zq(); s = q[0] * q[1]; return waIn('Wie viele Fliesen brauchst du?', ['Boden: ' + nin(s, 'sm') + ' m²', 'Fliesen: ' + nin(s * q[2], 'sm')], 'q' + q, q[0] + ' · ' + q[1] + ' = ' + s + '. Dann ' + s + ' · ' + q[2] + ' = ' + s * q[2] + '.', 'Boden: ' + q[0] + ' m lang und ' + q[1] + ' m breit; ' + q[2] + ' Fliesen pro m²'); }
      q = zl(); s = q[0] * q[1]; x = q[2] * q[3]; return waIn('Wie groß ist der Boden?', ['ganzes Rechteck: ' + nin(s, 'sm') + ' m²', 'Ecke: ' + nin(x, 'sm') + ' m²', 'Boden: ' + nin(s - x, 'sm') + ' m²'], 'l' + q, q[0] + ' · ' + q[1] + ' = ' + s + '. ' + q[2] + ' · ' + q[3] + ' = ' + x + '. Dann ' + s + ' − ' + x + ' = ' + (s - x) + '.', 'Ein Büro ist ' + q[0] + ' m lang und ' + q[1] + ' m breit. Es fehlt eine Ecke: ' + q[2] + ' m lang und ' + q[3] + ' m breit.');
    });
  };

  GEN.bemengen = function () {
    var ze = lgNeu(function () { return [one([.25, .5, .75, 1.2, 1.5, 2, 2.4, 2.5, 3, 3.5, 4.2]), one([['kg', 'g'], ['Liter', 'ml']])]; }), zr = lgNeu(function () { return [one([[300, 'g', 'Nudeln'], [400, 'g', 'Reis'], [250, 'ml', 'Sahne'], [600, 'g', 'Tomaten'], [150, 'g', 'Käse'], [500, 'ml', 'Brühe'], [2, '', 'Zwiebeln'], [3, '', 'Paprika']]), one([3, 5, 6, 8, 10])]; });
    var zm = lgNeu(function () { var a = one([[1, 9], [1, 4], [1, 3], [2, 3], [3, 1], [5, 1]]); return a.concat([R(2, 9)]); }), M = pwT([['Reiniger', 'Wasser'], ['Zement', 'Sand'], ['Saft', 'Wasser'], ['Farbe', 'Wasser']]), zd = lgNeu(function () { return [one([5, 10, 15, 20, 25, 30, 50]), R(3, 12)]; }), zp = lgNeu(function () { return [R(2, 6), one([10, 15, 20, 30, 40]), one(['Pizza', 'Suppe', 'Lasagne', 'Salat'])]; }), zs = lgNeu(function () { var a, b; do { a = R(2, 12); b = one([25, 50, 100, 200]); } while (a * b % 100); return [a, b]; });
    var RF = pwT([['1 kg sind 1' + NB + '000 g.', 'r', 'Kilo heißt tausend.'], ['1 Liter sind 100 ml.', 'f', '1 Liter sind 1' + NB + '000 ml.'], ['Von vier auf 20 Personen: Du multiplizierst jede Menge mit fünf.', 'r', '20 : 4 = 5.'], ['Bei 1 : 100 ist 1 cm im Plan in Wirklichkeit 1 m.', 'r', '100 cm sind 1 m.'], ['Bei einem Teil und neun Teilen sind es zusammen neun Teile.', 'f', '1 + 9 = 10.']]);
    return shuffle(['e', 'e', 'r', 'r', 'm', 'm', 'd', 'p', 's', 'x']).map(function (t) {
      var q, s, n, x;
      if (t === 'x') { q = RF(); return rfItem(waN(q[0]), q[1], waN(q[2])); }
      if (t === 'e') { q = ze(); s = q[0] * 1000; if (Math.random() < .4) return zwC('Wie viel ist das?', big(fmt(s) + NB + q[1][1], 'sm'), 1, shuffle([[1, beD(q[0])], [2, beD(q[0] * 10)], [3, beD(q[0] * 100)]]).map(function (c) { return [c[0], c[1] + NB + q[1][0]]; }), S(fmt(s) + ' : 1' + NB + '000 = ' + beD(q[0]) + '.'), 1); return waIn('Rechne in die andere Einheit um.', [beD(q[0]) + ' ' + q[1][0] + ' = ' + nin(s, 'sm') + ' ' + q[1][1]], 'e' + q, beD(q[0]) + ' · 1' + NB + '000 = ' + fmt(s) + '.'); }
      if (t === 'r') { q = zr(); n = q[0]; return waIn('Rechne das Rezept um.', [q[1] * 4 + ' Personen: ' + nin(n[0] * q[1], 'sm') + ' ' + n[1]], 'r' + q, q[1] * 4 + ' : 4 = ' + q[1] + '. Dann ' + n[0] + ' · ' + q[1] + ' = ' + fmt(n[0] * q[1]) + '.', n[2] + ' für 4 Personen: ' + (n[0] + ' ' + n[1]).trim()); }
      if (t === 'm') { q = zm(); n = M(); s = q[0] + q[1]; x = q[2]; return waIn('Wie viele Liter brauchst du von jedem?', ['ein Teil: ' + s * x + ' : ' + s + ' = ' + nin(x, 'sm'), n[0] + ': ' + nin(q[0] * x, 'sm') + ' Liter', n[1] + ': ' + nin(q[1] * x, 'sm') + ' Liter'], 'm' + q, 'Ein Teil: ' + s * x + ' : ' + s + ' = ' + x + '. ' + n[0] + ': ' + q[0] + ' · ' + x + ' = ' + q[0] * x + '. ' + n[1] + ': ' + q[1] + ' · ' + x + ' = ' + q[1] * x + '.', n[0] + ' und ' + n[1] + ': ' + q[0] + (q[0] === 1 ? ' Teil' : ' Teile') + ' und ' + q[1] + (q[1] === 1 ? ' Teil' : ' Teile') + '; zusammen ' + s * x + ' Liter'); }
      if (t === 'd') { q = zd(); return waIn('Wie viele Milliliter Reiniger brauchst du?', [q[0] + ' · ' + q[1] + ' = ' + nin(q[0] * q[1], 'sm') + ' ml'], 'd' + q, q[0] + ' · ' + q[1] + ' = ' + q[0] * q[1] + '.', q[0] + ' ml Reiniger pro Liter; ' + q[1] + ' Liter Wasser'); }
      if (t === 'p') { q = zp(); s = q[0] * q[1]; return waIn('Was kostet eine Portion?', [s + ' € : ' + q[1] + ' = ' + nin(q[0], 'sm') + ' €'], 'p' + q, s + ' : ' + q[1] + ' = ' + q[0] + '.', q[2] + ': ' + q[1] + ' Portionen kosten zusammen ' + s + ' €.'); }
      q = zs(); s = q[0] * q[1]; return waIn('Wie lang ist die Strecke in Wirklichkeit?', [q[0] + ' · ' + q[1] + ' = ' + nin(s, 'sm') + ' cm', nin(s, 'sm') + ' cm = ' + nin(s / 100, 'sm') + ' m'], 's' + q, q[0] + ' · ' + q[1] + ' = ' + fmt(s) + '. Dann ' + fmt(s) + ' : 100 = ' + s / 100 + '.', 'Maßstab 1 : ' + q[1] + '; im Plan ' + q[0] + ' cm');
    });
  };

  GEN.bezeit = function () {
    var zd = lgNeu(function () { return [R(24, 40) * 15, R(24, 38) * 15]; }), zp = lgNeu(function () { return [R(12, 20) * 30, R(14, 18) * 30, one([30, 45, 60])]; }), za = lgNeu(function () { return [R(32, 68) * 15, R(3, 12) * 15]; }), zu = lgNeu(function () { return [R(4, 9), one([15, 30, 45])]; }), zo = lgNeu(function () { return [one([35, 36, 38, 40]), R(2, 8), R(15, 24)]; });
    var P = pwT([['Frau Weber', 'Herr Kaya', 'Frau Schulz'], ['Herr Braun', 'Frau Yilmaz', 'Herr Weiß'], ['Frau Koch', 'Herr Demir', 'Frau Wolf']]);
    var RF = pwT([['Die Pause zählt nicht zur Arbeitszeit.', 'r', 'Du ziehst die Pause ab.'], ['7,5 Stunden sind 7 h 50 min.', 'f', '0,5 Stunden sind 30 min.'], ['45 Minuten sind 0,75 Stunden.', 'r', '45 : 60 = 0,75.'], ['Überstunden sind Stunden, die du mehr arbeitest als im Vertrag steht.', 'r', 'Du rechnest: gearbeitete Stunden minus Stunden im Vertrag.']]);
    return shuffle(['d', 'd', 'p', 'p', 'a', 'a', 'u', 'u', 'o', 's', 'r']).slice(0, 10).map(function (t) {
      var q, s, n, x, i;
      if (t === 'r') { q = RF(); return rfItem(q[0], q[1], q[2]); }
      if (t === 'd') { q = zd(); return waIn('Wie lang ist die Zeit von Anfang bis Ende?', [beF(q[1])], 'd' + q, 'Von ' + beU(q[0]) + ' bis ' + beU(q[0] + q[1]) + ' Uhr sind es ' + beH(q[1]) + '.', 'von ' + beU(q[0]) + ' bis ' + beU(q[0] + q[1]) + ' Uhr'); }
      if (t === 'p') { q = zp(); s = q[1] - q[2]; return waIn('Wie lang ist die Arbeitszeit ohne Pause?', [beF(s)], 'p' + q, 'Von Anfang bis Ende: ' + beH(q[1]) + '. Minus ' + q[2] + ' min Pause: ' + beH(s) + '.', 'von ' + beU(q[0]) + ' bis ' + beU(q[0] + q[1]) + ' Uhr; Pause ' + q[2] + ' min'); }
      if (t === 'a') { q = za(); s = q[0] - q[1]; return waIn('Wann musst du anfangen?', [nin(Math.floor(s / 60), 'sm') + ' : ' + nin(s % 60, 'sm') + ' Uhr'], 'a' + q, 'Rechne von ' + beU(q[0]) + ' Uhr zurück: ' + beH(q[1]) + '. Das ist ' + beU(s) + ' Uhr.', 'fertig um ' + beU(q[0]) + ' Uhr; Dauer ' + (q[1] < 60 ? q[1] + ' min' : beH(q[1]))); }
      if (t === 'u') { q = zu(); s = q[0] + q[1] / 60; if (Math.random() < .5) return waIn('Schreibe in Stunden und Minuten.', [beD(s) + ' h = ' + beF(q[0] * 60 + q[1])], 'u' + q, '0,' + String(q[1] / 60).slice(2) + ' h sind ' + q[1] + ' min.'); return zwC('Welche Dezimalzahl passt?', big(q[0] + NB + 'h ' + q[1] + NB + 'min', 'sm'), 1, shuffle([[1, beD(s) + NB + 'h'], [2, q[0] + ',' + q[1] + NB + 'h'], [3, beD(q[0] + (q[1] === 15 ? .5 : .25)) + NB + 'h']]), S(q[1] + ' min sind ' + beD(q[1] / 60) + ' h.'), 1); }
      if (t === 'o') { q = zo(); return waIn('Berechne die Überstunden und das Geld dafür.', ['Überstunden: ' + nin(q[1], 'sm'), 'Geld: ' + nin(q[1] * q[2], 'sm') + ' €'], 'o' + q, q[0] + q[1] + ' − ' + q[0] + ' = ' + q[1] + '. Dann ' + q[1] + ' · ' + q[2] + ' = ' + q[1] * q[2] + '.', 'Vertrag: ' + q[0] + ' Stunden; gearbeitet: ' + (q[0] + q[1]) + ' Stunden; ' + q[2] + ' € pro Überstunde'); }
      n = P(); s = shuffle(['Früh', 'Spät', 'Nacht']); i = R(0, 2); x = { 'Früh': '6:00', 'Spät': '14:00', 'Nacht': '22:00' }; return zwC('Wer fängt um ' + x[s[i]] + ' Uhr an?', beT('Schichtplan', n.map(function (y, j) { return [y, s[j]]; })) + '<div class="card story">' + S('Früh: 6 bis 14 Uhr; Spät: 14 bis 22 Uhr; Nacht: 22 bis 6 Uhr') + '</div>', i, n.map(function (y, j) { return [j, y]; }), S('Um ' + x[s[i]] + ' Uhr beginnt die Schicht „' + s[i] + '“. Dort steht ' + n[i] + '.'), 1);
    });
  };

  GEN.betest = function () {
    var zz_ = lgNeu(function () { var a = R(2, 30), d = R(3, 12), t = R(0, 3), o = [], i; if (t === 0) for (i = 0; i < 6; i++) o.push(a + i * d); else if (t === 1) for (i = 0; i < 6; i++) o.push(a + (5 - i) * d); else if (t === 2) { a = R(1, 6); for (i = 0; i < 6; i++) o.push(a * Math.pow(2, i)); } else for (i = 0, d = a; i < 6; d += ++i) o.push(d); return [t, o]; });
    var zu = lgNeu(function () { var a = R(2, 9), b = R(1, 9), e = one([-3, -2, -1, 1, 2, 3]); return one([[a * 100 + e, '+', b * 100 - one([-2, 1, 2]), (a + b) * 100, 100], [(a + b) * 100 + e, '−', b * 100 + 1, a * 100, 100], [a * 10 + (e > 0 ? 1 : -1), '·', b * 10 + 1, a * b * 100, 0]]); });
    var zd = lgNeu(function () { return [R(3, 9), R(2, 9), R(2, 10)]; }), zi = lgNeu(function () { return one([[2, 6, 4], [3, 8, 6], [4, 6, 3], [2, 12, 3], [6, 4, 3], [3, 12, 4], [5, 6, 3], [4, 9, 6], [2, 10, 5]]); }), zk = lgNeu(function () { var p = one([1, 10, 20, 25, 50, 75]), g; do { g = R(2, 40) * 10; } while (p * g % 100); return [p, g]; });
    var D = pwT([['Kisten', 'wiegen', 'kg', 'Wie viel wiegen'], ['Karten', 'kosten', '€', 'Wie viel kosten'], ['Bretter', 'kosten', '€', 'Wie viel kosten'], ['Säcke', 'wiegen', 'kg', 'Wie viel wiegen']]), I = pwT([['Maler', 'brauchen für ein Haus', 'Tage'], ['Pumpen', 'leeren ein Becken in', 'Stunden'], ['Maschinen', 'packen die Ware in', 'Stunden']]);
    var G = pwT([['Welche Zahl ist am größten?', '0,8', ['0,75', '0,09'], '0,8 = 0,80. Das ist mehr als 0,75.'], ['Welche Strecke ist am längsten?', '1,5 m', ['120 cm', '1' + NB + '300 mm'], '1,5 m = 150 cm. Das ist am längsten.'], ['Welcher Bruch ist gleich 0,5?', '4/8', ['1/5', '5/8'], '4 ist die Hälfte von 8.'], ['Welche Zahl passt nicht dazu?', '25', ['12', '18'], '12 und 18 sind gerade Zahlen, 25 ist ungerade.'], ['Welches Gewicht ist am größten?', '2 kg', ['1' + NB + '500 g', '0,9 kg'], '2 kg = 2' + NB + '000 g. Das ist am meisten.'], ['Wie viele Ecken hat ein Würfel?', '8', ['6', '12'], 'Ein Würfel hat 8 Ecken, 6 Flächen und 12 Kanten.']]);
    var RF = pwT([['Im Test löst du zuerst die leichten Aufgaben.', 'r', 'So sammelst du schnell Punkte.'], ['Bei einer schweren Aufgabe wartest du, bis du sie lösen kannst.', 'f', 'Mache weiter und komme später zurück.'], ['Ein Überschlag zeigt dir, ob ein Ergebnis stimmen kann.', 'r', 'Du rechnest mit gerundeten Zahlen.']]);
    return shuffle(['z', 'z', 'z', 'u', 'u', 'd', 'i', 'k', 'k', 'g', 'r']).slice(0, 10).map(function (t) {
      var q, s, n, x;
      if (t === 'r') { q = RF(); return rfItem(q[0], q[1], q[2]); }
      if (t === 'g') { q = G(); return zwC(q[0], '', 1, shuffle([[1, q[1]], [2, q[2][0]], [3, q[2][1]]]), S(waN(q[3])), 1); }
      if (t === 'z') { q = zz_(); s = q[1]; n = Math.abs(s[1] - s[0]); return waIn('Setze die Zahlenreihe fort.', [s.slice(0, 4).join('; ') + '; ' + nin(s[4], 'sm') + ' ; ' + nin(s[5], 'sm')], 'z' + s, q[0] === 0 ? 'Es geht immer + ' + n + ' weiter.' : q[0] === 1 ? 'Es geht immer − ' + n + ' weiter.' : q[0] === 2 ? 'Jede Zahl ist doppelt so groß wie die Zahl davor.' : 'Der Schritt wird immer um eins größer: + 1, + 2, + 3, + 4, + 5.'); }
      if (t === 'u') { q = zu(); s = q[3]; x = q[4] ? [s + 100, s > 100 ? s - 100 : s + 200] : [s / 10, s * 10]; return zwC('Welches Ergebnis passt ungefähr?', big(q[0] + ' ' + q[1] + ' ' + q[2], 'sm'), s, shuffle([s].concat(x)).map(function (y) { return [y, fmt(y)]; }), S('Runde: ' + (q[4] ? Math.round(q[0] / 100) * 100 : Math.round(q[0] / 10) * 10) + ' ' + q[1] + ' ' + (q[4] ? Math.round(q[2] / 100) * 100 : Math.round(q[2] / 10) * 10) + ' = ' + fmt(s) + '.'), 3); }
      if (t === 'd') { q = zd(); n = D(); while (q[2] === q[0]) q = zd(); s = q[0] * q[1]; return waIn(n[3] + ' ' + q[2] + ' ' + n[0] + '?', [nin(q[1] * q[2], 'sm') + ' ' + n[2]], 'd' + q, 'Eins: ' + s + ' : ' + q[0] + ' = ' + q[1] + '. Dann ' + q[1] + ' · ' + q[2] + ' = ' + q[1] * q[2] + '.', q[0] + ' ' + n[0] + ' ' + n[1] + ' ' + s + ' ' + n[2] + '.'); }
      if (t === 'i') { q = zi(); n = I(); s = q[0] * q[1]; return waIn('Wie lange brauchen ' + q[2] + ' ' + n[0] + '?', [nin(s / q[2], 'sm') + ' ' + n[2]], 'i' + q, 'Eins allein: ' + q[0] + ' · ' + q[1] + ' = ' + s + '. Dann ' + s + ' : ' + q[2] + ' = ' + s / q[2] + '.', q[0] + ' ' + n[0] + ' ' + n[1] + ' ' + q[1] + ' ' + n[2] + '.'); }
      q = zk(); return waIn('Rechne im Kopf.', [q[0] + ' % von ' + q[1] + ' = ' + nin(q[0] * q[1] / 100, 'sm')], 'k' + q, q[1] + ' : 100 · ' + q[0] + ' = ' + q[0] * q[1] / 100 + '.');
    });
  };
  TIP.belohn = S('Brutto ist der Lohn vor den Abzügen. Netto ist brutto minus alle Abzüge.');
  TIP.berechnung = S('Prozent: Preis geteilt durch 100, dann mal Prozentzahl. Steuer kommt dazu, Rabatt und Skonto gehen weg.');
  TIP.bematerial = S('Rechne zuerst die Fläche aus. Ganze Pakete und Eimer rundest du immer auf.');
  TIP.bemengen = S('Rechne zuerst einen Teil oder den Faktor aus. Dann multiplizierst du.');
  TIP.bezeit = S('Rechne bis zur vollen Stunde. 15 min = 0,25 h; 30 min = 0,5 h; 45 min = 0,75 h.');
  TIP.betest = S('Schreibe auf, was von Zahl zu Zahl passiert. Beim Dreisatz rechnest du zuerst auf eins.');

  // ------------------------------------------------------------ Gemeinsame Formate mit dem Basistraining (assets/formate.js): Bild beschriften,
  // Lückentext, Gruppenpuzzle, Fehler finden, Stelle antippen. it = { kind: 'form', head, fo: {art: …}, l: 'Lösung', why }
  function formTask(it) {
    app.innerHTML = head(it) + (it.body || '') + '<div id="fo"></div><div id="fb"></div>';
    var w = document.getElementById('fo');
    Formate.text = it.html ? function (t) { return t; } : esc;
    function fertig(v) {
      var good = v === it.l; w.dataset.fest = 1;
      if (good) { w.paareFarbe(); w.classList.add('richtig'); } else w.paareLoesung();
      feedback(good, it.why || '');
    }
    Formate.zeigen({ paare: it.fo, l: it.l }, w, fertig);
    it.auto = function (good) { if (w.dataset.fest) return; if (good) w.paareLoesung(); fertig(good ? it.l : 'x'); };   // nur für Tests
  }
  // Bilder beschriften: Vokabeln mit Bild, vier Bilder und vier Wörter
  function vokBilder() {
    var W = shuffle((D.words || []).filter(function (w) { return w.img; })).slice(0, 4); if (W.length < 4) return null;
    var f = Formate.legen(W.map(function (w) { return w.en; }), []);
    return { kind: 'form', head: EH('Label the pictures.', 'Beschrifte die Bilder.'), fo: { art: 'bilder', bilder: W.map(function (w) { return '<div><img src="' + D.base + w.id + '.jpg" alt=""></div>'; }), karten: f.karten }, l: f.l, why: W.map(function (w) { return esc(w.en) + (w.de ? ' – ' + esc(w.de) : ''); }).join('; ') };
  }
  // Vokabel aus Buchstaben legen, mit Bild oder deutschem Wort
  function vokLegen() {
    var w = shuffle((D.words || []).filter(function (w) { return /^[a-z]{3,9}$/.test(w.en); }))[0]; if (!w) return null;
    return { kind: 'form', head: EH('Spell the word.', 'Lege das Wort.'), body: '<div class="card cmpq sm" style="flex-direction:column">' + (w.img ? '<img src="' + D.base + w.id + '.jpg" alt="" style="height:clamp(80px,17dvh,150px);border-radius:12px;display:block;margin:0 auto 6px">' : '') + '<span>' + esc(w.de) + '</span></div>', fo: { art: 'buchstaben', wort: w.en }, l: w.en, why: '<b>' + esc(w.en) + '</b> – ' + esc(w.de) };
  }
  function figur(fig, head, namen) { return function () { var f = Formate.legen(namen, []); return { kind: 'form', head: SB(head), fo: { art: 'bild', fig: fig, karten: f.karten }, l: f.l, why: SB('Schau|e dir die Zeich|nung noch ein|mal an.') }; }; }
  function SB(t) { return S(Object.keys(SY).length ? t : t.replace(/\|/g, '')); }   // Silben von Hand, ab Jahrgang 7 ohne
  // Mehrere Zahlen am Zahlenstrahl einordnen. s = {lo, hi, st, lab}; xs = [[HTML der Karte, Nummer des Strichs], …]
  function einordnen(kopf, f) { return function () { var q = f(); return { kind: 'form', html: true, head: SB(kopf), fo: { art: 'einordnen', strahl: q[0], karten: q[1].map(function (x) { return x[0]; }) }, l: q[1].map(function (x) { return x[1]; }).join(' '), why: q[2] }; }; }
  function weit(xs, d) { var o; do o = shuffle(xs.slice()).slice(0, 3); while (o.some(function (x, i) { return o.some(function (y, j) { return i !== j && Math.abs(x[1] - y[1]) < d; }); })); return o; }
  function striche(a, b, ohne, text) { var o = []; for (var k = a; k <= b; k++) if (ohne.indexOf(k) < 0) o.push([text(k), k]); return o; }
  var EIZ = 'Ord|ne die Zah|len ein.', EIB = 'Ord|ne die Brü|che ein.', BR_ = { 1: [1, 10], 2: [1, 5], 3: [3, 10], 4: [2, 5], 5: [1, 2], 6: [3, 5], 7: [7, 10], 8: [4, 5], 9: [9, 10] };
  function eiGross() { var g = one([10, 100, 1000]), lo = R(0, 8) * g; return [{ lo: lo, hi: lo + g, st: g / 10, lab: [0, 5, 10] }, weit(striche(1, 9, [5], function (k) { return fmt(lo + k * g / 10); }), 2), SB('Ein Schritt ist ' + fmt(g / 10) + '. Zäh|le von ' + fmt(lo) + ' aus.')]; }
  function eiDez() { var lo = R(0, 9); return [{ lo: lo, hi: lo + 1, st: .1, lab: [0, 5, 10] }, weit(striche(1, 9, [5], function (k) { return lo + ',' + k; }), 2), SB('Ein Schritt ist 0,1. Zäh|le von ' + lo + ' aus.')]; }
  function eiNeg() { var s = one([1, 2, 5]), xs; do xs = weit(striche(1, 11, [6], function (k) { return k < 6 ? '−' + (6 - k) * s : String((k - 6) * s); }), 2); while (xs.filter(function (x) { return x[1] < 6; }).length !== 2); return [{ lo: -6 * s, hi: 6 * s, st: s, lab: [0, 6, 12] }, xs, SB('Ein Schritt ist ' + s + '. Ne|ga|ti|ve Zah|len ste|hen links von der 0.')]; }
  function eiBruch() { var n = one([6, 8, 10]); return [{ lo: 0, hi: 1, st: 1 / n, lab: [0, n] }, weit(striche(1, n - 1, [], function (k) { return FR(k, n); }), 2), SB('Das Gan|ze ist in ' + n + ' Tei|le ge|teilt. Zäh|le von 0 aus.')]; }
  function eiMisch(proz) { return function () { var xs = weit(striche(1, 9, [], function (k) { return k; }), 2); xs = xs.map(function (x, i) { return [i === 0 ? FR(BR_[x[0]][0], BR_[x[0]][1]) : i === 1 || !proz ? '0,' + x[0] : x[0] * 10 + NB + '%', x[1]]; }); return [{ lo: 0, hi: 1, st: .1, lab: [0, 10] }, shuffle(xs), SB('Ein Schritt ist 0,1. Das sind ' + (proz ? '10 % o|der ' : '')) + FR(1, 10) + '.']; }; }
  var DAZU = {   // Zeichnungen zum Beschriften: einmal je Runde, an zufälliger Stelle
    zstrahl: einordnen(EIZ, eiGross), vergl: einordnen(EIZ, eiGross), dzzs: einordnen(EIZ, eiDez), dzvgl: einordnen(EIZ, eiDez), btdezimal: einordnen(EIZ, eiDez), gzgerade: einordnen(EIZ, eiNeg), gzvergl: einordnen(EIZ, eiNeg), brzstrahl: einordnen(EIB, eiBruch),
    dzbr: einordnen(EIZ, eiMisch(false)), zwbruch: einordnen(EIZ, eiMisch(true)), zwprozent: einordnen(EIZ, eiMisch(true)), prbruch: einordnen(EIZ, eiMisch(true)),
    g2kreis: figur('kreis', 'Be|schrif|te den Kreis.', ['Radius', 'Mittelpunkt', 'Durchmesser', 'Kreislinie']), krkreis: figur('kreis', 'Be|schrif|te den Kreis.', ['Radius', 'Mittelpunkt', 'Durchmesser', 'Kreislinie']),
    skseiten: figur('rechtwinklig', 'Be|schrif|te das Dreieck. Es geht um den Winkel α.', ['Hypotenuse', 'Gegenkathete', 'Ankathete']), skformeln: figur('rechtwinklig', 'Be|schrif|te das Dreieck. Es geht um den Winkel α.', ['Hypotenuse', 'Gegenkathete', 'Ankathete']),
    fumxb: figur('gerade', 'Be|schrif|te die Gerade.', ['Achsenabschnitt', 'Nullstelle', 'Steigung']), qpscheitel: figur('parabel', 'Be|schrif|te die Parabel.', ['Scheitelpunkt', 'Nullstelle', 'Symmetrieachse']),
    brerkennen: figur('bruch', 'Be|schrif|te den Bruch.', ['Zähler', 'Bruchstrich', 'Nenner']), kpekf: figur('quader', 'Be|schrif|te den Qua|der.', ['Ecke', 'Kante', 'Fläche']), koord: figur('achsen', 'Be|schrif|te das Ko|or|di|na|ten|sys|tem.', ['y-Achse', 'x-Achse', 'Ursprung']),
    drhoehe: figur('dreieckhoehe', 'Be|schrif|te das Dreieck.', ['Spitze', 'Grundseite', 'Höhe']), sfdreieck: figur('dreieckhoehe', 'Be|schrif|te das Dreieck.', ['Spitze', 'Grundseite', 'Höhe']),
    pyozyl: figur('zylinder', 'Be|schrif|te den Zylinder.', ['Grundfläche', 'Mantel', 'Höhe', 'Radius']), pyvzyl: figur('zylinder', 'Be|schrif|te den Zylinder.', ['Grundfläche', 'Mantel', 'Höhe', 'Radius'])
  };
  function dazuFormate(set) {
    if (!window.Formate) return set;
    var neu = [].concat(DAZU[D.type] ? DAZU[D.type]() : [], D.type === 'vok' ? [vokBilder(), vokLegen(), vokBilder(), vokLegen()] : [],
      (D.luecken || []).map(function (x) {   // Lückentexte: s = Text mit {0}, w = Wörter der Reihe nach
        var f = Formate.legen(x.w, []), en = document.body.classList.contains('f-en');
        return { kind: 'form', head: en ? EH('Fill in the gaps.', 'Setze die Wörter ein.') : 'Setze die Wörter ein.', fo: { art: 'luecke', text: x.s, karten: f.karten }, l: f.l, why: esc(x.s.replace(/\{(\d)\}/g, function (m, k) { return x.w[k]; })) };
      })).filter(Boolean);
    neu.forEach(function (it, k) { var i = Math.min(set.length - 1, R(3, 8) + k * 8); set.splice(i, 1, it); });
    return set;
  }

  // Zur Aufgabe passendes Format statt Auswahl (30.12.2026). Kommt nichts Passendes heraus, bleibt es bei der Auswahl.
  function form(kopf, fo, l, why, body) { return { kind: 'form', head: esc(kopf), body: body || '', fo: fo, l: l, why: why }; }
  // Unterschied zwischen den Schreibungen: [Anfang, Teile, Ende], damit nie ein falsch geschriebenes Wort zu sehen ist
  function luecke(o) {
    var w = o.slice(), v = 0, e = 0, n = Math.min.apply(null, w.map(function (x) { return x.length; })), gl = function (f) { return w.every(function (x) { return f(x) === f(w[0]); }); };
    while (v < n && gl(function (x) { return x[v]; })) v++;
    while (e < n - v && gl(function (x) { return x[x.length - 1 - e]; })) e++;
    if (w.some(function (x) { return x.length === v + e; })) { if (v && w.every(function (x) { return x.slice(v, x.length - e).split('').every(function (c) { return c === x[v - 1]; }); })) v--; else if (v && w[0].length === v + e) v--; else if (e) e--; else if (v) v--; else return null; }
    var t = w.map(function (x) { return x.slice(v, x.length - e); });
    return t.every(function (x) { return x.length && x.length < 4 && x.indexOf(' ') < 0; }) ? [w[0].slice(0, v), t, w[0].slice(w[0].length - e)] : null;
  }
  function nackt(t) { var d = document.createElement('div'); d.innerHTML = t || ''; return d.textContent; }
  function passend(x, h) {
    var a = x.a || 0, r = x.o[a], why = x.why ? esc(x.why) : '<b>' + esc(r) + '</b>', q = nackt(x.q).trim(), kopf = esc(h), t, i, s, L;
    // 1. Rechtschreibung: Lücke mit Buchstaben statt richtiger und falscher Wörter
    if (/^(d oder t|g oder k|b oder p|ä oder e|äu oder eu)\?$|^Wie (schreibt man|schreibst du) das Wort/.test(h)) {
      if (x.o.some(function (z) { return z.length < 3; })) return null;
      L = null; t = x.o.filter(function (z, j) { return j !== a; }).map(function (z) { return luecke([r, z]); }).filter(Boolean);   // jede falsche Schreibung einzeln gegen die richtige
      if (t.length > 1 && t.every(function (z) { return z[0] === t[0][0] && z[2] === t[0][2]; })) L = [t[0][0], [t[0][1][0]].concat(t.map(function (z) { return z[1][1]; })), t[0][2]];   // alle an derselben Stelle
      else if (t.length) L = t[0];
      if (!L) return null; if (/^äu/.test(h) && L[2][0] === 'u') { L[1] = L[1].map(function (z) { return z + 'u'; }); L[2] = L[2].slice(1); }
      t = L[1].map(function (z, j) { return { v: String(j), h: esc(z) }; }); s = 0;   // die richtige steht vorn
      return { head: /^Wie/.test(h) ? 'Was fehlt?' : kopf, body: '<div class="card dq">' + (/_/.test(q) ? x.q.replace(/(<span[^>]*>)?_+(<\/span>)?/, '<b>' + esc(L[0]) + '<span style="letter-spacing:.06em">__</span>' + esc(L[2]) + '</b>') : (q ? x.q + '<br>' : '') + '<b>' + esc(L[0]) + '<span style="letter-spacing:.06em">__</span>' + esc(L[2]) + '</b>') + '</div>', cols: t.length, ans: String(s), choices: shuffle(t), why: x.why && x.why.indexOf(r) >= 0 ? esc(x.why) : '<b>' + esc(r) + '</b>' + (x.why ? ' – ' + esc(x.why) : '') };
    }
    // 2. Silbentrennung: Striche selbst setzen
    if (h === 'Wie trennst du richtig?') {
      if (!/^[A-Za-zÄÖÜäöüß-]+$/.test(r) || r.indexOf('-') < 0) return null; t = r.split('-'); s = 0; L = t.slice(0, -1).map(function (z) { s += z.length; return s - 1; });
      return form(L.length > 1 ? 'Setze ' + ['', '', 'zwei', 'drei', 'vier', 'fünf'][L.length] + ' Trennstriche.' : 'Setze den Trennstrich.', { art: 'setzen', wort: true, zeichen: '-', teile: t.join('').split('') }, L.join(' '), why);
    }
    // 3. Kommas selbst setzen
    if (h === 'Welcher Satz ist richtig?' || h === 'Wie viele Kommas fehlen?') {
      if (h === 'Welcher Satz ist richtig?') { t = r; if (x.o.some(function (z) { return z.replace(/,/g, '') !== r.replace(/,/g, ''); }) || r.indexOf(',') < 0) return null; }
      else { s = (x.why || '').replace(/[.]$/, ''); if (s.indexOf(',') < 0 || q.replace(/,/g, '').indexOf(s.replace(/,/g, '')) < 0) return null; t = q.replace(s.replace(/,/g, ''), s); if ((t.match(/,/g) || []).length !== +r) return null; }
      t = t.split(' '); L = []; t.forEach(function (z, j) { if (/,$/.test(z)) L.push(j); }); if (!L.length || L.length > 4) return null;
      return form(L.length > 1 ? 'Setze ' + ['', '', 'zwei', 'drei', 'vier'][L.length] + ' Kommas.' : 'Setze das Komma.', { art: 'setzen', zeichen: ',', teile: t.map(function (z) { return z.replace(/,$/, ''); }) }, L.join(' '), why);
    }
    // 4. Fehler im Satz antippen
    if (h === 'Welches Wort ist falsch geschrieben?') {
      t = q.split(' '); L = []; t.forEach(function (z, j) { if (z.replace(/[.,!?:„“]/g, '') === r) L.push(j); }); return L.length === 1 && t.length > 2 ? form('Tippe das falsch geschriebene Wort an.', { art: 'fehler', woerter: t }, String(L[0]), why) : null;
    }
    // 5. Selbst schreiben: Wörter aus Buchstaben, Sätze aus Wörtern (jede zweite Aufgabe, sonst Auswahl)
    if (Math.random() < .5 && /^(Wie heißt das auf Englisch|Wie heißt das Verb (in der Vergangenheit|im Präteritum|im Perfekt)|Wie heißt die Mehrzahl|Wie schreibt man die ing-Form|Wie heißt die Form mit|Wie heißt die höchste Form|Welche Form steht nach have)/.test(h)) {
      t = r.split(' '); s = t[t.length - 1]; if (t.length === 1 || !/auf Englisch/.test(h)) return t.length < 4 && /^[A-Za-zÄÖÜäöüß’]{3,11}$/.test(s) ? form(h, { art: 'buchstaben', wort: s, vor: t.slice(0, -1).join(' ') }, s, why, '<div class="card dq">' + x.q + '</div>') : null;
      if (t.length < 3 || t.length > 6 || /…/.test(r) || t.some(function (z, j) { return t.indexOf(z) !== j; })) return null;
      L = {}; t.forEach(function (w, j) { L[j] = esc(w); }); return { kind: 'order', head: 'Wie heißt das auf Englisch? Setze die Wörter zusammen.', body: '<div class="card dq">' + x.q + '</div>', nums: shuffle(t.map(function (w, j) { return j; })), ans: t.map(function (w, j) { return j; }), lab: L, sep: ' ', why: why };
    }
    return null;
  }
  // Rechnen: jede zweite Rechenaufgabe zum Eintippen statt zum Auswählen
  function rechnen(it) {
    if (it.kind || !it.choices || /<svg|<img|<table/.test(it.body || '') || Math.random() < .5) return it;
    if (!/^(Rechne im Kopf\.|Rechne\.|Rechne\. Denke an die Rechenregeln\.|Welche Zahl fehlt\?|Wandle um\.|Achtung! Wandle um\.)$/.test(nackt(it.head).replace(/\u00ad/g, ''))) return it;
    var c = it.choices.filter(function (z) { return String(z.v) === String(it.ans); })[0], m = c && /^([\d\s\u00a0\u202f\u2009]+)( ?[a-zA-Z²³€%]+)?$/.exec(nackt(c.h).trim()), b = it.body || '', p = b.indexOf('?'); if (!m || p < 0 || b.indexOf('?', p + 1) >= 0) return it;
    var u = (m[2] || '').trim(), n = m[1].replace(/\D/g, ''), rest = nackt(b.slice(p + 1)).trim(); if (!n || n.length > 7 || (u && rest && rest !== u)) return it;
    return { kind: 'inp', head: it.head, body: b.slice(0, p) + nin(n, 'sm') + (u && !rest ? NB + u : '') + b.slice(p + 1), ans: 'r' + n + nackt(b), why: it.why };
  }

  // ------------------------------------------------------------ Ablauf
  var set, i, ok, rep = false, wrongs = [], tipOpen = false, balkenAlt = 0, nachPassen = null, TIPIC = L.icTip.replace(/^<span[^>]*>|<\/span>$/g, '');
  var groesse = window.ResizeObserver ? new ResizeObserver(function () { passen(); }) : null;
  window.addEventListener('resize', function () { passen(); });
  function head(it) {
    var tp = tipOf(it);
    // Kopf wie im Basistraining (assets/training.css): Ladebalken, rechts der Tipp, darunter die Frage
    return '<div class="qh"><div class="ladebalken sofort" role="progressbar" aria-valuemin="0" aria-valuemax="' + set.length + '" aria-valuenow="' + i + '" aria-label="' + (rep ? 'Wiederholung' : 'Fortschritt') + '"><div class="spur"><div class="gefahren" style="transform:translateX(' + (balkenAlt * 100 - 100).toFixed(1) + '%)"></div></div></div>' +
      (tp ? '<button class="tipk" type="button" aria-expanded="' + tipOpen + '">' + TIPIC + '<span>Tipp</span></button><div class="tipt"' + (tipOpen ? '' : ' hidden') + '>' + TIPIC + '<span>' + tp + '</span></div>' : '') + '</div>' +
      '<p class="rq">' + it.head + '</p>';
  }
  app.addEventListener('click', function (e) {
    var b = e.target.closest ? e.target.closest('.tipk') : null; if (!b && !tipOpen) return;   // der Tipp schwebt über der Frage, das nächste Antippen schließt ihn
    b = b || app.querySelector('.tipk'); if (!b) return;
    tipOpen = !tipOpen; var t = app.querySelector('.tipt'); if (t) t.hidden = !tipOpen; b.setAttribute('aria-expanded', tipOpen);
  });
  // Alles passt ohne Scrollen auf den Bildschirm: Die Übungsarten schreiben ihre Aufgabe wie bisher in #app. Danach kommt sie in .mid/.inh
  // (wird so weit verkleinert, bis sie passt), Tasten, Prüfen-Knopf und Rückmeldung kommen nach unten in .unt.
  function ordnen() {
    var qh = app.firstElementChild; app.classList.toggle('fertig', !qh || !qh.classList.contains('qh'));
    if (!qh || !qh.classList.contains('qh') || app.querySelector('.mid')) return;
    app.classList.remove('quer');
    var mid = document.createElement('div'), inh = document.createElement('div'), unt = document.createElement('div'); mid.className = 'mid'; inh.className = 'inh'; unt.className = 'unt';
    [].slice.call(app.children).forEach(function (x) { if (!/^(qh|rq)$/.test(x.className)) (x.id === 'fb' || x.id === 'gok' ? unt : inh).appendChild(x); });
    var kp = inh.querySelector('.kpw'); if (kp) { var alt = kp.parentNode; unt.insertBefore(kp, unt.firstChild); if (!alt.children.length) alt.remove(); }
    mid.appendChild(inh); app.appendChild(mid); app.appendChild(unt);
    var g = qh.querySelector('.gefahren'), ziel = i / set.length;
    if (g && ziel !== balkenAlt) { g.getBoundingClientRect(); g.parentNode.parentNode.classList.remove('sofort'); g.style.transform = 'translateX(' + (ziel * 100 - 100).toFixed(1) + '%)'; balkenAlt = ziel; }
    if (groesse) { groesse.disconnect(); groesse.observe(mid); groesse.observe(inh); }
    passen();
  }
  function passen() {
    var inh = app.querySelector('.inh'), mid = inh && inh.parentNode; if (!inh) return;
    // 1. zu breit: Kasten so breit wie sein Inhalt; 2. zu hoch: zuerst die Zeichnungen verkleinern, Text und Felder bleiben groß; 3. alles zusammen verkleinern
    inh.style.width = inh.style.marginLeft = '';
    var B = [].slice.call(inh.querySelectorAll('svg')).filter(function (x) { x.style.maxHeight = ''; return !x.classList.contains('mtl') && !x.closest('button') && !x.parentNode.closest('svg'); });
    var W = inh.clientWidth, b = Math.max(W, inh.scrollWidth), H = mid.clientHeight, h = inh.offsetHeight;
    for (var v = 0; v < 4 && b > W + 1; v++) { inh.style.width = b + 'px'; inh.style.marginLeft = (W - b) / 2 + 'px'; h = inh.offsetHeight; if (inh.scrollWidth <= b + 1) break; b = inh.scrollWidth + 2; }
    if (h > H) {
      B = B.map(function (x) { return [x, x.getBoundingClientRect().height / (+(/scale\(([\d.]+)/.exec(inh.style.transform) || [0, 1])[1])]; }).filter(function (x) { return x[1] > 80; });
      var P = B.reduce(function (t, x) { return t + x[1]; }, 0), f = P ? Math.max(.5, (P - (h - H) - 1) / P) : 1;
      if (f < 1) { B.forEach(function (x) { x[0].style.maxHeight = Math.max(80, x[1] * f) + 'px'; }); h = inh.offsetHeight; }
    }
    var s = Math.min(1, W / b, Math.max(.55, H / h));
    inh.style.transform = s < 1 ? 'scale(' + s.toFixed(4) + ')' : ''; inh.style.marginTop = Math.max(0, (H - h * s) / 2) + 'px'; inh.style.marginBottom = s < 1 ? -Math.floor((1 - s) * h) + 'px' : '0';
    // iPad quer: Der Zahlenblock steht immer rechts wie im Basistraining, die übrigen Knöpfe nur, wenn die Höhe nicht reicht
    if ((s < .8 || app.querySelector('.kpw')) && innerWidth >= 900 && innerWidth > innerHeight && innerHeight > 500 && !app.classList.contains('quer')) { app.classList.add('quer'); return passen(); }
    if (nachPassen) nachPassen();
  }
  if (window.MutationObserver) new MutationObserver(ordnen).observe(app, { childList: true });
  function show() {
    var it = set[i]; tipOpen = false; keyFn = null; nachPassen = null; app.classList.remove('gut', 'tipp-bild');
    if (it.kind === 'inp') return inpTask(it);
    if (it.kind === 'form') return formTask(it);
    if (it.kind === 'geld') return geldTask(it);
    if (it.kind === 'uhr') return uhrTask(it);
    if (it.kind === 'mark') return markTask(it);
    if (it.kind === 'order') return order(it);
    if (it.kind === 'sort') return sortTask(it);
    if (it.kind === 'match') return matchTask(it);
    if (it.kind === 'pick') return pickTask(it);
    if (it.kind === 'paint') return paintTask(it);
    app.innerHTML = head(it) + (it.body || '') +
      (it.kind === 'tap' ? '' : '<div class="rch c' + (it.cols || it.choices.length) + (it.imgc ? ' imgc' : '') + '">' + it.choices.map(function (c) {
        return '<button class="ch rc" type="button" data-v="' + c.v + '">' + c.h + '</button>';
      }).join('') + '</div>') + '<div id="fb"></div>';
    var bs = [].slice.call(app.querySelectorAll('.rc, .tp')), fin = false;
    bs.forEach(function (b) {
      b.addEventListener('click', function () {
        if (fin) return; fin = true;
        var v = b.getAttribute('data-v'), good = v === String(it.ans);
        bs.forEach(function (x) { if (x.tagName === 'BUTTON') x.disabled = true; if (x.getAttribute('data-v') === String(it.ans)) x.classList.add('ok'); });
        if (!good) b.classList.add('no');
        if (it.after) it.after(good, v);
        feedback(good, it.why);
      });
    });
    if (it.init) it.init();
    top();
  }
  function order(it) {
    var placed = [], fin = false;
    function draw() {
      var slots = '';
      for (var k = 0; k < it.nums.length; k++) {
        if (k) slots += '<span class="olt">' + (it.sep || '&lt;') + '</span>';
        var v = placed[k];
        slots += '<button class="os' + (v !== undefined ? ' f' : '') + '" type="button" data-k="' + k + '"' + (fin ? ' disabled' : '') + '>' + (v !== undefined ? (it.lab ? it.lab[v] : fmt(v)) : '') + '</button>';
      }
      app.innerHTML = head(it) + (it.body || '') + '<div class="osl">' + slots + '</div><div class="rch c2 opool">' + it.nums.map(function (v) {
        return '<button class="ch rc" type="button" data-v="' + v + '"' + (placed.indexOf(v) >= 0 || fin ? ' disabled' : '') + '>' + (it.lab ? it.lab[v] : fmt(v)) + '</button>';
      }).join('') + '</div><div id="fb"></div>';
      [].slice.call(app.querySelectorAll('.opool .rc')).forEach(function (b) {
        b.onclick = function () {
          if (fin) return;
          placed.push(+b.getAttribute('data-v'));
          if (placed.length === it.nums.length) {
            fin = true;
            var good = placed.every(function (v, k) { return v === it.ans[k]; });
                draw();
            [].slice.call(app.querySelectorAll('.os')).forEach(function (s, k) { s.classList.add(placed[k] === it.ans[k] ? 'ok' : 'no'); });
            feedback(good, it.why);
          } else draw();
        };
      });
      [].slice.call(app.querySelectorAll('.os.f')).forEach(function (s) {
        s.onclick = function () { if (fin) return; placed.splice(+s.getAttribute('data-k'), 1); draw(); };
      });
    }
    draw(); top();
  }
  function feedback(good, why) {
    if (good) ok++; else wrongs.push(set[i]);
    // Richtig: kurz grün aufleuchten, dann von selbst weiter (überall gleich, wie im Vokabeltrainer). Falsch: Erklärung bleibt stehen bis „Weiter“
    if (good) {
      var s0 = set, i0 = i; app.classList.add('gut'); if (set[i].kind === 'tap') app.classList.add('tipp-bild'); document.getElementById('fb').innerHTML = '<p class="vb-sag" role="status">Richtig!</p>';
      setTimeout(function () { if (set === s0 && i === i0) weiter(); }, 950); return;
    }
    document.getElementById('fb').innerHTML =
      '<div class="fbx nob">' + L.icNo + '<b>' + L.wrong + '</b>' +
      ' <span>' + why + '</span></div>' +
      '<button class="btn pri nxt" id="nx" type="button">' + L.icNext + '<span>' + L.next + '</span></button>';
    var nx = document.getElementById('nx');
    nx.onclick = weiter;
    if (app.querySelector('.qh')) { ordnen(); passen(); }
  }
  function weiter() { i++; if (i < set.length) show(); else end(); }
  function top() {}   // die Seite scrollt nicht mehr (training.css)
  // Am Ende: falsch gelöste Aufgaben noch einmal üben (so oft, bis alle richtig sind) oder neue Aufgaben
  function end() {
    var w = wrongs.slice(); keyFn = null; app.classList.remove('gut');
    app.innerHTML = '<div class="done"><strong>' + L.done + '</strong>' + L.first + '<b>' + ok + ' ' + L.of + ' ' + set.length + '</b></div><div class="endb">' +
      (w.length ? '<button class="btn pri" id="rp" type="button">' + L.icRep + '<span>' + L.rep + '</span></button>' : '') +
      '<button class="btn' + (w.length ? '' : ' pri') + '" id="ag" type="button">' + L.icAgain + '<span>' + L.again + '</span></button></div>';
    document.getElementById('ag').onclick = start;
    if (w.length) document.getElementById('rp').onclick = function () { run(w, true); };
    top();
  }
  function run(s, r) { set = s; rep = r; i = 0; balkenAlt = 0; ok = 0; wrongs = []; show(); }
  var NSET = 20;
  function ikey(it) {
    var ch = (it.choices || []).map(function (c) { return String(c.v) + ':' + String(c.h); }).sort().join(',');
    var ex = JSON.stringify([it.nums || '', it.left || '', it.lab || '', it.cats || '', it.vals || '',
      (it.items || []).map(function (x) { return String(x.h) + '>' + x.c; }).sort()]);
    return [it.kind || '', it.head || '', it.body || '', it.s || '', String(it.ans), ch, ex, it.fo ? it.l : ''].join('|');
  }
  function build() {
    var out = [], seen = {}, t = 0;
    while (out.length < NSET && t < 12) {
      (GEN[D.type]() || []).forEach(function (it) { var k = ikey(it); if (out.length < NSET && !seen[k]) { seen[k] = 1; out.push(it); } });
      t++;
    }
    return out;
  }
  function start() { run(dazuFormate(build().map(rechnen)), false); }
  start();
  window.__mt = { set: function () { return set; }, i: function () { return i; }, rep: function () { return rep; }, go: function (k) { i = k; show(); }, auto: function (g) { var it = set[i]; if (it.auto) it.auto(g); } };
})();
