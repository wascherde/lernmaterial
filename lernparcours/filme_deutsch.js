// Lernfilme Deutsch: Lesestrategien. Abspieler und Regeln stehen in filme.js
(() => {
  const { AK, MARK, OR, HE, LI, T, G, t, r, l } = BT_KURZBAU, { neu } = BT_FILM, { zeile, zt, B3 } = BT_FILMBAU;
  // Textzeile aus Stücken, links bei x beginnend: liefert je Stück die Stelle; m markiert ein Stück gelb
  const satz = (xs, x, y, g = 17) => { const o = zeile(xs, 0, y, g), ab = x - (o[0].x - o[0].w / 2); return o.map(q => ({ ...q, x: q.x + ab })); };
  const m = (o, f = MARK) => r(o.x - o.w / 2 - 1.5, o.y - o.g - 1, o.w + 3, o.g * 1.42, f, 6), strich = o => l(o[0].x - o[0].w / 2, o[0].y - 6, o[o.length - 1].x + o[o.length - 1].w / 2, o[0].y - 6, '#D92D20', 3);
  const blatt = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" style="fill:#fff;stroke:${T}" stroke-width="2.4"/>`;
  // Vorhersagen
  neu('st:0', 320, 200, f => { f.da(blatt(44, 8, 232, 184)); const u = satz(['Die ', 'Nacht', ' im ', 'Kaufhaus'], 62, 40, 18), a = f.zu(m(u[1])), b = f.zu(m(u[3])); u.forEach(o => f.da(zt(o)));
    const ze = B3(i => f.zu(l(62, 66 + i * 16, i === 2 ? 180 : 258, 66 + i * 16, LI, 4)), 3), w = f.zu(r(62, 108, 196, 66, HE, 14) + t(160, 134, 'Vielleicht wird', 17, T, 600) + t(160, 158, 'jemand eingesperrt?', 17, T, 600)), ok = f.zu(r(62, 126, 196, 46, '#E6F6EA', 14) + t(160, 155, 'Stimmt!', 19, '#00702A', 800));
    f.takt('Lies zuerst nur die Überschrift.'); f.takt('„Nacht“ und „Kaufhaus“: Was könnte da passieren?', f.an(a), f.nach(.7, f.an(b))); f.takt('Überlege dir etwas. Falsch sein darf es auch.', f.an(w)); f.takt('Lies jetzt den Text.', ze.map((e, i) => f.nach(i * .4, f.an(e)))); f.takt('Prüfe beim Lesen: Stimmt deine Vermutung?', f.ab(w), f.nach(.3, f.an(ok))); });
  // Schwierige Wörter klären
  neu('st:1', 320, 190, f => { const a = satz(['Der Eintritt ist ', 'gratis', '.'], 24, 40, 19), b = satz(['Niemand muss ', 'etwas bezahlen', '.'], 24, 76, 19), ma = f.zu(m(a[1], '#FFD5B5')), mb = f.zu(m(b[1])); a.forEach(o => f.da(zt(o))); b.forEach(o => f.da(zt(o)));
    const fr = f.zu(t(a[1].x, 18, '?', 20, OR, 800)), g = f.zu(zt({ s: 'gratis = kostenlos', x: 160, y: 122, g: 21 }, AK)), p = satz(['Der Eintritt ist ', 'kostenlos', '.'], 24, 168, 19), pr = [f.zu(m(p[1])), ...p.map(o => f.zu(zt(o)))];
    f.takt('Du kennst ein Wort nicht: gratis', f.an(ma, fr)); f.takt('Lies den Satz davor und den Satz danach.', f.an(mb)); f.takt('Niemand bezahlt etwas. Also heißt gratis: kostenlos', f.ab(fr), f.an(g)); f.takt('Setze dein Wort in den Satz ein. Er ergibt Sinn.', f.an(pr)); });
  // Wichtiges finden
  neu('st:2', 320, 156, f => { const z = [satz(['Am Dienstagabend', ' brannte'], 24, 74), satz(['in Lauterbach', ' ', 'eine Scheune', '.'], 24, 104), satz(['Ein Radfahrer', ' rief die Feuerwehr.'], 24, 134)]; const W = [['Wann', z[0][0]], ['Wo', z[1][0]], ['Was', z[1][2]], ['Wer', z[2][0]]], mk = W.map(([, o]) => f.zu(m(o))); z.flat().forEach(o => f.da(zt(o)));
    const ch = W.map(([w], i) => [r(18 + i * 72, 10, 66, 32, HE, 16), t(51 + i * 72, 32, w + '?', 17, T, 700)].join('')); ch.forEach(c => f.da(c)); const an = W.map(([w], i) => f.zu(r(18 + i * 72, 10, 66, 32, MARK, 16) + t(51 + i * 72, 32, w + '?', 17, T, 700)));
    f.takt('Stelle dem Text W-Fragen.'); W.forEach(([w], i) => f.takt(`<b>${w}?</b> ${['Am Dienstagabend', 'In Lauterbach', 'Eine Scheune brannte.', 'Ein Radfahrer rief Hilfe.'][i]}`, f.an(an[i], mk[i]))); f.takt('Das Markierte ist das Wichtigste.'); });
  // Zusammenfassen
  neu('st:3', 320, 214, f => { const z = ['Lina will einen Kuchen backen.', 'Es ist Sonntag.', 'Sie nimmt aus Versehen Salz.', 'Die Schüssel ist blau.'].map((s, i) => satz([s], 20, 30 + i * 30)), e = z.map(o => f.da(zt(o[0]))), weg = [1, 3].map(i => f.strich(strich(z[i])));
    const k = f.zu(r(14, 148, 292, 50, MARK, 14) + t(160, 180, 'Lina backt mit Salz statt Zucker.', 17, T, 700));
    f.takt('Vier Sätze. Was ist wirklich wichtig?'); f.takt('Sonntag? Blaue Schüssel? Das kannst du weglassen.', weg.map((s, i) => f.nach(i * .9, f.mal(s)))); f.takt('Übrig bleibt das Wichtige.', f.blass(e[1], e[3]), f.ab(weg)); f.takt('Sage es in einem einzigen Satz.', f.an(k)); });
})();
