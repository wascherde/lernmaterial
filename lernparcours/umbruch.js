// Keine Umbrüche an Stellen, die das Lesen stören: 493 000 bleibt zusammen, ebenso 12 cm, 3 + 4 = 7, (2 | 3) und 1. Mai.
// BT_KLEBEN(text) gibt den Text mit geschützten Leerzeichen zurück. index.html nutzt es überall, wo Aufgaben gezeichnet werden (nbsp); das Netz unten fängt alle übrigen Texte ab.
(() => {
  const N = '\u00a0', S = '\u2009\u2060';   // geschütztes Leerzeichen; für Tausender das schmale mit Umbruchsperre (U+202F fehlt in unserer Schrift)
  const EINHEIT = /(\d) (?=(?:€|%|‰|°C|°|ct|cm|mm|dm|km|kg|mg|ml|min|ha|MB|GB|Uhr|Euro|Cent|Grad|g|m|t|l|h|s|a)(?:[²³]|\/\w+)?(?![\wäöüß]))/g;
  const ZEICHEN = /^[·:+\u2212=<>|×±≈]$/;
  // Teil einer Rechnung: Zahl, Variable, Klammer, π, √ …, aber kein normales Wort
  const TEIL = t => !/[a-zäöüß]{4}/i.test(t.replace(new RegExp(`${N}(?:min|Uhr|Euro|Cent|Grad).*$`), '')) && (/\d/.test(t) || /^[("„\[|\u2212√]*(?:[a-zA-Zαβγδπ]{1,2}[²³⁴ⁿˣ₁₂′]*|sin|cos|tan|\?|__|□|…)[)"“\].,;:?!²³|]*$/.test(t));
  const rechnung = t => { const w = t.split(' '); if (w.length < 3) return t; const aus = [w[0]]; let i = 1;
    const leer = Array(w.length).fill(' ');   // leer[i]: Zeichen vor w[i]
    for (; i < w.length; i++) if (ZEICHEN.test(w[i]) && i + 1 < w.length && TEIL(w[i + 1])) { leer[i + 1] = N; if (TEIL(w[i - 1]) && !/[.;!?]$/.test(w[i - 1])) leer[i] = N; } else if (/^[·:]$/.test(w[i]) && i + 1 < w.length) leer[i + 1] = N;
    // Lange Rechnungen dürfen umbrechen, aber nur vor einem Gleichheitszeichen, sehr lange auch vor Plus und Minus
    for (let a = 1; a < w.length; a++) { if (leer[a] !== N) continue; let b = a; while (b + 1 < w.length && leer[b + 1] === N) b++;
      const lang = (x, y) => w.slice(x, y + 1).join(' ').length; if (lang(a - 1, b) > 20) { let von = a - 1; const auf = re => { for (let k = a; k <= b; k++) if (re.test(w[k]) && leer[k] === N && lang(von, k - 1) > 1) { leer[k] = ' '; von = k; } }; auf(/^[=<>≈]$/); von = a - 1; for (let k = a; k <= b + 1; k++) if (k > b || leer[k] === ' ') { if (lang(von, k - 1) > 24) for (let q = von + 1; q < k; q++) if (/^[+\u2212]$/.test(w[q])) leer[q] = ' '; von = k; } }
      a = b; }
    for (let k = 1; k < w.length; k++) aus.push(leer[k] + w[k]); return aus.join(''); };
  window.BT_KLEBEN = t => { t = String(t); if (!/[ \u2009]|\|\u00a0/.test(t)) return t;
    t = t.replace(/(\bz\.|\bd\.|\bu\.|\bo\.) (?=[a-zA-ZÄÖ]\.)/g, '$1' + N); if (!/\d|[=|·:]/.test(t)) return t;
    t = t.replace(/(\d)\u2009(?=\d)/g, '$1' + S).replace(/(?<![\d,.\u2060] ?)([1-9]\d{0,2}(?: \d{3})+)(?![\d,]| \d)/g, z => z.replace(/ /g, S));
    t = t.replace(EINHEIT, '$1' + N).replace(/(\d\.) (?=(?:Januar|Februar|März|April|Mai|Juni|Juli|August|September|Oktober|November|Dezember|Zug|Platz|Klasse|Jahrgang|Schritt)\b)/g, '$1' + N).replace(/ zu (?=\d)/g, ' zu' + N).replace(/(\b(?:um|von|auf|durch|mit|Seite|Aufgabe|Klasse|Nummer|Faktor|Jahrgang)) (?=\d{1,3}[.?!]?$)/gm, '$1' + N);
    return rechnung(t).replace(/\|\u00a0/g, '|\u2060' + N); };   // nach dem senkrechten Strich darf der Browser sonst trotzdem umbrechen
  const NICHT = 'svg, script, style, textarea, .eing, .rf, .ft, [contenteditable]', knoten = n => { const p = n.parentElement; if (!p || p.closest(NICHT)) return; const t = window.BT_KLEBEN(n.data); if (t !== n.data) n.data = t; };
  const netz = w => { if (w.nodeType === 3) return knoten(w); if (w.nodeType !== 1 || w.matches(NICHT)) return; const g = document.createTreeWalker(w, NodeFilter.SHOW_TEXT); let n; while (n = g.nextNode()) knoten(n); };
  const los = () => { netz(document.body); new MutationObserver(ms => ms.forEach(m => m.type === 'characterData' ? netz(m.target) : m.addedNodes.forEach(netz))).observe(document.body, { childList: true, characterData: true, subtree: true }); };
  if (document.body) los(); else document.addEventListener('DOMContentLoaded', los);
})();
