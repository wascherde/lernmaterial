// Lernfilme für die Seite „Einstieg“: kurze gezeichnete Abläufe in Endlosschleife, darunter ein mitlaufender Satz. Keine Videodateien, alles aus Formen und Zahlen berechnet, deshalb überall scharf.
// Ein Film: BT_FILM.neu(Schlüssel, Breite, Höhe, f => { … }). Schlüssel wie in kurz_bilder.js (Thema:Nummer des Unterthemas). Die Filme stehen in filme_mathe.js.
//   f.da(svg) von Anfang an zu sehen, f.zu(svg) erst verborgen, f.dyn(v => svg, v0, verborgen?) zeichnet sich mit dem Wert v selbst
//   f.takt(Satz, …Bewegungen): an, ab, hin(e, x, y), dreh(e, Grad, x, y), wert(e, v), mal(e) Linie zeichnen; nach(Sekunden, …) später, lang(Sekunden, …) langsamer
// Das Bild hängt nur von der Zeit ab (bild(film, t)), deshalb lässt es sich anhalten und an jeder Stelle ansehen (zum Prüfen: figure.__zu(Sekunden))
window.BT_FILM = (() => {
  const FILME = {}, fertig = {}, weich = u => u < 0 ? 0 : u > 1 ? 1 : u * u * (3 - 2 * u), flach = xs => xs.flat(9).filter(Boolean);
  const neu = (k, w, h, bau) => { FILME[k] = { w, h, bau }; };
  const act = (e, p, z, l = .6) => ({ e, p, z, d: 0, l });
  const A = {
    an: (...es) => flach(es).map(e => act(e, 'o', 1, .35)), ab: (...es) => flach(es).map(e => act(e, 'o', 0, .35)), blass: (...es) => flach(es).map(e => act(e, 'o', .25, .35)),
    hin: (e, x, y) => flach([e]).flatMap(q => [act(q, 'x', x, .8), act(q, 'y', y, .8)]), dreh: (e, w, x, y) => { if (x != null) { e.cx = x; e.cy = y; } return [act(e, 'r', w, 1)]; },
    gross: (e, s, x, y) => { e.cx = x; e.cy = y; return [act(e, 's', s, .8)]; }, wert: (e, v) => [act(e, 'v', v, 1)], mal: (...es) => flach(es).flatMap(e => [act(e, 'o', 1, .01), act(e, 'm', 1, .8)]),
    nach: (s, ...xs) => flach(xs).map(a => ({ ...a, d: a.d + s })), lang: (s, ...xs) => flach(xs).map(a => ({ ...a, l: s })) };
  A.flieg = (...es) => flach(es).flatMap(e => [...A.an(e), ...A.nach(.25, A.hin(e, 0, 0))]);   // Kopie erscheint an ihrem Ursprung und fliegt an ihren Platz
  function holen(k) { if (fertig[k]) return fertig[k]; const q = FILME[k]; if (!q) return null; const el = [], ta = []; let t = .5;
    const el_ = (s, o) => { const e = { s, o, x: 0, y: 0, r: 0, g: 1, v: 0, m: 1, cx: 0, cy: 0, sp: [] }; el.push(e); return e; };
    const f = { ...A, da: s => el_(s, 1), zu: s => el_(s, 0), strich: s => { const e = el_(s.replace(/<(line|path|polyline|polygon|circle)/g, '<$1 pathLength="1" stroke-dasharray="1.02"'), 0); e.m = 0; return e; },
      dyn: (fn, v = 0, zu) => { const e = el_('', zu ? 0 : 1); e.fn = fn; e.v = v; return e; }, flug: (s, dx, dy) => { const e = el_(s, 0); e.x = dx; e.y = dy; return e; }, auf: (e, mit) => { flach([e]).forEach(q => { q.mit = mit; }); return e; },
      takt: (text, ...xs) => { const as = flach(xs); let ende = 0; as.forEach(a => { a.e.sp.push({ p: a.p === 's' ? 'g' : a.p, z: a.z, a: t + a.d, l: a.l }); ende = Math.max(ende, a.d + a.l); });
        const wo = text.replace(/<[^>]+>/g, '').split(/\s+/).filter(Boolean).length, L = Math.max(ende + 1, .9 + wo * .36, 1.8); ta.push({ text, a: t, e: t + L }); t += L; } };
    q.bau(f); el.sort((a, b) => (b.unten || 0) - (a.unten || 0)); el.forEach(e => e.sp.sort((a, b) => a.a - b.a)); return fertig[k] = { k, w: q.w, h: q.h, el, ta, ende: t + 1.6 }; }
  const stand = (e, p, t) => { let v = p === 'o' ? e.o : e[p]; for (const s of e.sp) if (s.p === p) { if (t < s.a) break; v += (s.z - v) * weich((t - s.a) / s.l); } return v; };
  const z2 = v => Math.round(v * 100) / 100;
  function bild(F, t, ks) { F.el.forEach((e, i) => { const n = ks[i], o = stand(e, 'o', t); let x = stand(e, 'x', t), y = stand(e, 'y', t); if (e.mit) { x += stand(e.mit, 'x', t); y += stand(e.mit, 'y', t); }
      const r = stand(e, 'r', t), g = stand(e, 'g', t), tr = `translate(${z2(x)} ${z2(y)})` + (r || g !== 1 ? ` translate(${e.cx} ${e.cy}) rotate(${z2(r)}) scale(${z2(g)}) translate(${-e.cx} ${-e.cy})` : '');
      if (n.__t !== tr) n.setAttribute('transform', n.__t = tr); const os = o < .01 ? '0' : String(z2(o)); if (n.__o !== os) { n.setAttribute('opacity', n.__o = os); n.style.display = os === '0' ? 'none' : ''; }
      if (e.fn && os !== '0') { const v = Math.round(stand(e, 'v', t) * 1000) / 1000; if (n.__v !== v) { n.__v = v; n.innerHTML = e.fn(v); } }
      const m = stand(e, 'm', t); if (n.__m !== m) { n.__m = m; n.setAttribute('stroke-dashoffset', z2(1.02 * (1 - m))); } }); }
  const P1 = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8.5 6v12M15.5 6v12" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round"/></svg>', P2 = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.6v12.8a.8.8 0 0 0 1.2.7l10-6.4a.8.8 0 0 0 0-1.4l-10-6.4A.8.8 0 0 0 8 5.6z" fill="currentColor"/></svg>';
  const html = k => { const F = holen(k); return F ? `<figure class="film" data-film="${k}"><div class="film-b"><svg viewBox="0 0 ${F.w} ${F.h}" font-family="Inter, sans-serif" aria-hidden="true">${F.el.map(e => `<g opacity="0">${e.fn ? '' : e.s}</g>`).join('')}</svg></div><figcaption>${F.ta.map(x => `<span>${BT_KURZBAU.text(x.text)}</span>`).join('')}</figcaption><button class="film-p" aria-label="Film anhalten">${P1}</button></figure>` : ''; };
  function start(wo) { wo.querySelectorAll('.film:not([data-an])').forEach(n => { n.dataset.an = 1; const F = holen(n.dataset.film), ks = [...n.querySelector('svg').children], ts = [...n.querySelectorAll('figcaption > span')], b = n.querySelector('.film-p'); let t = 0, alt = 0, laeuft = !matchMedia('(prefers-reduced-motion: reduce)').matches, sicht = true, nr = -2;
      const zeig = () => { bild(F, t, ks); const i = t >= F.ende - .5 ? F.ta.length - 1 : Math.max(0, F.ta.findLastIndex ? F.ta.findLastIndex(x => t >= x.a) : F.ta.filter(x => t >= x.a).length - 1); if (i !== nr) { nr = i; ts.forEach((s, j) => s.classList.toggle('an', j === i)); } n.querySelector('.film-b').style.opacity = t > F.ende - .4 ? Math.max(0, (F.ende - t) / .4) : t < .3 && laeuft ? t / .3 : 1; };
      const knopf = () => { b.innerHTML = laeuft ? P1 : P2; b.setAttribute('aria-label', laeuft ? 'Film anhalten' : 'Film abspielen'); };
      const lauf = j => { if (!n.isConnected) return; if (laeuft && sicht) { t += Math.min(.1, (j - alt) / 1000); if (t >= F.ende) t = 0; zeig(); } alt = j; requestAnimationFrame(lauf); };
      b.onclick = () => { laeuft = !laeuft; if (laeuft && t >= F.ende - .5) t = 0; knopf(); b.blur(); }; if (!laeuft) t = F.ende - .5; n.__zu = x => { laeuft = false; t = x; zeig(); knopf(); };
      if (window.IntersectionObserver) new IntersectionObserver(e => { sicht = e[e.length - 1].isIntersecting; }).observe(n);   // außerhalb des Bildschirms steht er still
      knopf(); zeig(); requestAnimationFrame(j => { alt = j; lauf(j); }); }); }
  return { neu, html, start, holen, bild, FILME };
})();
