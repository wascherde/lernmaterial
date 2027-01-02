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

  // ================ Satzzeichen: Die Zeichen springen nacheinander an ihre Stelle
  const da = (f, os) => os.map(o => f.da(zt(o))), zk = (f, o, farbe = AK) => f.zu(zt(o, farbe));
  neu('wr:1', 320, 170, f => { const a = satz(['Mia fragt', ':', '  „', 'Hast du Zeit', '?', '“'], 16, 104, 22), dabei = [0, 3].map(i => zt(a[i])); f.da(dabei[0]); const rede = f.da(dabei[1]), mb = f.zu(m(a[0], HE)), d = zk(f, a[1]), u = zk(f, a[2]), fr = zk(f, a[4]), o = zk(f, a[5]);
    const wer = f.zu(t(a[0].x, 60, 'Begleitsatz', 15, AK, 700)), was = f.zu(t(a[3].x, 60, 'wörtliche Rede', 15, AK, 700));
    f.takt('Wer spricht? Mia. Das ist der Begleitsatz.', f.an(wer)); f.takt('Nach dem Begleitsatz kommt ein Doppelpunkt.', f.an(d)); f.takt('Dann beginnt die wörtliche Rede. Die Zeichen stehen unten.', f.an(was), f.nach(.5, f.an(u))); f.takt('Mia fragt etwas. Also steht ein Fragezeichen.', f.an(fr)); f.takt('Ganz am Ende stehen die Zeichen oben.', f.an(o)); });
  neu('ka:0', 320, 150, f => { const a = satz(['Brot', ',', ' Käse', ',', ' Eier', ' und', ' Milch'], 18, 84, 22); [0, 2, 4, 5, 6].forEach(i => f.da(zt(a[i]))); const k1 = zk(f, a[1]), k2 = zk(f, a[3]), mu = f.zu(r(a[5].x - a[5].w / 2 + 2, 60, a[5].w, 34, 'none', 6) + l(a[5].x - a[5].w / 2 + 6, 96, a[5].x + a[5].w / 2, 96, AK, 4));
    f.takt('Vier Dinge werden aufgezählt.'); f.takt('Nach „Brot“ geht es weiter: Komma', f.an(k1)); f.takt('Nach „Käse“ geht es weiter: Komma', f.an(k2)); f.takt('Vor „und“ steht kein Komma.', f.an(mu)); });
  neu('kn:2', 320, 170, f => { const a = satz(['Wenn', ' es ', 'regnet', ',', ' ', 'bleibe', ' ich hier.'], 12, 96, 19), w = f.zu(m(a[0])), v = f.zu(m(a[2], '#FFD5B5')), v2 = f.zu(m(a[5], '#FFD5B5')); [0, 1, 2, 4, 5, 6].forEach(i => f.da(zt(a[i]))); const k = zk(f, a[3], '#D92D20'), t1 = f.zu(t(a[2].x, 54, 'Verb', 15, OR, 700)), t2 = f.zu(t(a[5].x, 54, 'Verb', 15, OR, 700));
    f.takt('Der Satz beginnt mit „Wenn“. Der Nebensatz steht vorn.', f.an(w)); f.takt('Der Nebensatz endet mit seinem Verb: regnet', f.an(v, t1)); f.takt('Direkt danach kommt noch ein Verb: bleibe', f.an(v2, t2)); f.takt('Zwischen den beiden Verben steht das Komma.', f.an(k)); });
  neu('kj:0', 320, 190, f => { const a = satz(['Der Hund', ',', ' der laut bellt', ',', ' gehört Tom.'], 10, 120, 17), h = f.da(zt(a[0]) + zt(a[4])), mr = f.zu(m(a[2])), re = f.zu(zt(a[2])), k1 = zk(f, a[1], '#D92D20'), k2 = zk(f, a[3], '#D92D20'), fr = f.zu(t(a[2].x, 74, 'Welcher Hund?', 18, AK, 700));
    f.takt('Der Hund gehört Tom. Aber welcher Hund?', f.an(fr)); f.takt('Der Relativsatz erklärt es: der laut bellt', f.an(mr), f.nach(.3, f.an(re))); f.takt('Vor dem Relativsatz steht ein Komma.', f.an(k1)); f.takt('Der Satz geht weiter. Also steht danach noch ein Komma.', f.an(k2)); });
})();
