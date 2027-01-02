// Lernfilme Englisch: Zeitformen auf dem Zeitstrahl. Abspieler und Regeln stehen in filme.js
(() => {
  const { AK, MARK, OR, T, G, t, r, l, ci } = BT_KURZBAU, { neu } = BT_FILM, { zeile, zt } = BT_FILMBAU;
  // Satz aus Stücken, in der Mitte; m markiert ein Stück
  const satz = (xs, y, g = 21) => zeile(xs, 160, y, g), m = (o, f = MARK) => r(o.x - o.w / 2 - 2.5, o.y - o.g - 1, o.w + 5, o.g * 1.42, f, 6);
  const X = p => 16 + p * 286, achse = y => l(10, y, 308, y) + `<path d="M318 ${y}l-12 -6v12Z" style="fill:${T}"/>` + l(X(.62), y - 12, X(.62), y + 12, T, 3) + t(X(.62), y + 32, 'jetzt', 15, G, 700);
  const punkt = (p, y, f = AK) => ci(X(p), y, 9, f), strecke = (a, b, y, f = AK) => l(X(a), y, X(b), y, f, 11);
  // Satz bauen: erst die Person, dann die Teile nacheinander, zum Schluss alles markiert
  const teile = (k, xs, nach, texte) => neu(k, 320, 96, f => { const breit = g => { const q = satz(xs, 56, g), e = q[q.length - 1]; return e.x + e.w / 2 - q[0].x + q[0].w / 2; }, o = satz(xs, 56, Math.min(24, 24 * 296 / breit(24))), mk = nach.map(i => f.zu(m(o[i]))); o.forEach((q, i) => { if (!nach.includes(i) && xs[i].trim() && i === 0) f.da(zt(q)); });
    const z = o.map((q, i) => i && xs[i].trim() ? f.zu(zt(q)) : null), rest = z.map((e, i) => e && !nach.includes(i) ? e : null).filter(Boolean); f.takt(texte[0]); nach.forEach((i, n) => f.takt(texte[n + 1], f.an(mk[n]), f.nach(.2, f.an(z[i])))); f.takt(texte[texte.length - 1], rest.length ? f.an(...rest) : []); });
  teile('ei:0', ['Mia', ' ', 'is', ' ', 'reading', ' a book.'], [2, 4], ['Mia liest gerade. Wie sagst du das auf Englisch?', '<b>Erster Teil:</b> Mia ist „she“, also is', '<b>Zweiter Teil:</b> das Verb mit -ing', 'Mia is reading a book.']);
  teile('er:0', ['Tom', ' ', 'has', ' ', 'cleaned', ' the kitchen.'], [2, 4], ['Die Küche ist sauber. Was hat Tom gemacht?', '<b>Erster Teil:</b> Tom ist „he“, also has', '<b>Zweiter Teil:</b> die dritte Form', 'Tom has cleaned the kitchen.']);
  teile('eu:0', ['Tom', ' ', 'is', ' ', 'going to', ' ', 'play', ' football.'], [2, 4, 6], ['Tom hat für morgen etwas vor.', '<b>Erster Teil:</b> Tom ist „he“, also is', '<b>Zweiter Teil:</b> going to', '<b>Dritter Teil:</b> die Grundform', 'Tom is going to play football.']);
  // when: Eine Sache läuft, eine kommt dazu
  neu('ew:2', 320, 168, f => { const Y = 62; f.da(achse(Y)); const s = f.strich(strecke(.1, .5, Y)), a = f.zu(t(X(.3), Y - 20, 'I was sleeping', 17, AK, 700)), p = f.zu(punkt(.34, Y, OR)), b = f.zu(t(X(.34), Y + 32, 'ring!', 17, OR, 700)), o = satz(['I was sleeping', ' when ', 'the phone rang', '.'], 142, 17), mk = [f.zu(m(o[0])), f.zu(m(o[2], '#FFD5B5'))], z = o.map(q => f.zu(zt(q)));
    f.takt('Du schläfst. Das dauert eine Weile.', f.mal(s), f.nach(.6, f.an(a))); f.takt('Plötzlich klingelt das Telefon.', f.an(p), f.nach(.3, f.an(b))); f.takt('<b>Was schon lief:</b> past progressive', f.an(mk[0], z[0])); f.takt('<b>Was dazukam:</b> simple past', f.an(z[1], mk[1], z[2], z[3])); });
  // since und for
  neu('er:4', 320, 168, f => { const Y = 62; f.da(achse(Y)); const p = f.zu(punkt(.14, Y)), a = f.zu(t(X(.14), Y - 20, 'Monday', 18, AK, 700)), s = f.strich(strecke(.14, .62, Y, OR)), b = f.zu(t(X(.36), Y + 32, 'three days', 18, OR, 700)), u = satz(['Tom has been ill ', 'since Monday', '.'], 120, 18), v = satz(['Tom has been ill ', 'for three days', '.'], 154, 18), mu = f.zu(m(u[1])), mv = f.zu(m(v[1], '#FFD5B5')), zu = u.map(q => f.zu(zt(q))), zv = v.map(q => f.zu(zt(q)));
    f.takt('Am Montag wird Tom krank.', f.an(p, a)); f.takt('<b>Zeitpunkt:</b> Hier ging es los, also since.', f.an(mu, ...zu)); f.takt('Er ist immer noch krank, bis heute.', f.mal(s)); f.takt('<b>Dauer:</b> So lange schon, also for.', f.an(b), f.nach(.3, f.an(mv, ...zv))); });
  // Zeit genannt oder nicht
  neu('er:5', 320, 168, f => { const Y = 62; f.da(achse(Y)); const p = f.zu(punkt(.22, Y)), a = f.zu(t(X(.22), Y - 20, 'yesterday', 18, AK, 700)), j = f.zu(punkt(.62, Y, OR)), b = f.zu(t(X(.62), Y - 20, 'No key!', 18, OR, 700)), u = satz(['I ', 'lost', ' my key ', 'yesterday', '.'], 120, 18), v = satz(['I ', 'have lost', ' my key.'], 154, 18), mu = [f.zu(m(u[1])), f.zu(m(u[3]))], mv = f.zu(m(v[1], '#FFD5B5')), zu = u.map(q => f.zu(zt(q))), zv = v.map(q => f.zu(zt(q)));
    f.takt('Gestern hast du deinen Schlüssel verloren.', f.an(p, a)); f.takt('Du sagst, wann es war: simple past', f.an(...mu, ...zu)); f.takt('Jetzt stehst du vor der Tür und kommst nicht hinein.', f.an(j, b)); f.takt('Wichtig ist nur, was jetzt ist: present perfect', f.an(mv, ...zv)); });
  // Was war zuerst?
  neu('eq:2', 320, 168, f => { const Y = 62; f.da(achse(Y)); const p = f.zu(punkt(.1, Y)), a = f.zu(t(X(.13), Y - 20, 'eat', 18, AK, 700)), q = f.zu(punkt(.4, Y, OR)), b = f.zu(t(X(.4), Y - 20, 'go home', 18, OR, 700)), o = satz(['After Tom ', 'had eaten', ', he ', 'went', ' home.'], 138, 18), mk = [f.zu(m(o[1])), f.zu(m(o[3], '#FFD5B5'))], z = o.map(x => f.zu(zt(x)));
    f.takt('Zuerst isst Tom.', f.an(p, a)); f.takt('Danach geht er nach Hause.', f.an(q, b)); f.takt('<b>Zuerst:</b> had und die dritte Form', f.an(mk[0], z[0], z[1])); f.takt('<b>Danach:</b> simple past', f.an(z[2], mk[1], z[3], z[4])); });
})();
