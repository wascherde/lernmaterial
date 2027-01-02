// Gemini-Bilder auf der Seite „Einstieg“. Rechnungen, Uhren, Brüche und andere Schemen bleiben gezeichnet (kurz_bilder*.js).
// SCHRITT: je Schritt ein Bild über dem Wort oder Satz (Deutsch, Englisch); mehrere Bilder mit Leerzeichen, '' = keins, ! davor = rot durchgestrichen
// VORN: Alltagsbild neben der Einleitung (Mathematik), nur wo die Einleitung wirklich davon erzählt. Ordner: bilder/
(() => {
  const SCHRITT = {
    'gk:0': ['en/table', 'einstieg/lacht', 'einstieg/sprinterin'], 'gk:1': ['einstieg/hund_rennt', 'en/dog', ''], 'gk:2': ['einstieg/liest', 'menue/m_schnell_lesen', 'einstieg/geschenk'],
    'gk:3': ['einstieg/fragen', 'einstieg/abend', 'menue/v_kalender'], 'gk:4': ['einstieg/rotes_meer', 'menue/v_dorf', 'menue/v_topf'], 'gk:5': ['einstieg/erschrocken', 'einstieg/erschrocken', 'menue/v_podest'],
    'ia:1': ['menue/book', 'menue/motiv_haende', 'menue/m_schreiben', 'einstieg/allein'], 'ia:2': ['einstieg/nachbar', 'einstieg/winternacht'], 'ia:3': ['einstieg/rad_gefunden', 'einstieg/rad_gefunden', ''], 'ia:4': ['einstieg/unter_bett', 'en/lc_lupe'],
    'st:0': ['menue/m_st_vorhersagen', 'einstieg/nachdenken', 'einstieg/junge_liest'], 'st:1': ['einstieg/fragen', 'einstieg/text_lupe', 'menue/v_daumen'], 'st:2': ['menue/m_st_wichtig', '', ''], 'st:3': ['', 'einstieg/backen', 'menue/m_st_zusammen'],
    'zf:0': ['einstieg/fussballer', ''], 'zf:1': ['', 'einstieg/fussballer', 'einstieg/schulweg'], 'zf:2': ['einstieg/liest', 'menue/book', 'menue/m_zuhause'], 'zf:3': ['', 'einstieg/fruehstueck', 'menue/v_film'], 'zf:4': ['', 'einstieg/junge_liest', 'einstieg/muede'], 'zf:5': ['menue/v_medaille', 'menue/v_podest', 'einstieg/sprinterin', ''],
    'rs:0': ['einstieg/himmel', 'en/trousers', 'menue/v_jacke menue/cat'], 'rs:1': ['schreiben/spiele menue/v_brief', 'menue/m_zahlen menue/v_kalender', ''], 'rs:2': ['einstieg/fluss', 'en/foot', 'en/trousers'], 'rs:3': ['en/hand', 'en/tree', 'menue/m_geld'], 'rs:4': ['en/dog', 'en/dog en/dog', 'einstieg/berge en/lc_korb'], 'rs:5': ['menue/v_laden', 'menue/v_podest', 'menue/v_kompass'],
    'ep:0': ['einstieg/winken', 'einstieg/junge einstieg/lacht menue/cat', 'einstieg/freunde'], 'ep:1': ['einstieg/winken', 'einstieg/junge einstieg/lacht menue/cat', 'einstieg/fussballer'], 'ep:2': ['en/tea', '!en/tea', '!en/tea'], 'ep:3': ['en/football', 'menue/motiv_ball', 'menue/m_zuhause'], 'ep:4': ['einstieg/rad_gefunden', 'en/cat en/cat', 'en/dog'], 'ep:5': ['', 'en/tennis', 'menue/m_zeit'],
    'ev:0': ['einstieg/winken einstieg/lacht menue/cat', 'einstieg/freunde'], 'ev:1': ['einstieg/fussballer', 'menue/v_hantel', 'schreiben/fussgaengerampel'], 'ev:2': ['einstieg/schulweg', 'en/eye menue/v_tasche'], 'ev:3': ['menue/m_zuhause', '!menue/m_zuhause'], 'ev:4': ['menue/v_film', 'menue/v_wegweiser'], 'ev:5': ['menue/v_schule', 'en/bus'],
  };
  const VORN = {
    'ge:0': 'menue/m_geld', 'ge:1': 'en/lc_korb', 'ge:2': 'einstieg/kasse', 'gr:0': 'menue/v_massband', 'gr:1': 'menue/v_stoppuhr', 'gr:2': 'en/car', 'gr:3': 'en/lc_milch', 'zt:2': 'en/watch_tv', 'zt:3': 'einstieg/meldet_sich', 'zt:4': 'en/bus',
    'sm:3': 'schreiben/spiele', 'dz:0': 'menue/m_dezimal', 'br:0': 'menue/m_brueche', 'br:2': 'einstieg/torte', 'uf:0': 'en/lc_zaun', 'uf:2': 'einstieg/teppich', 'gm:4': 'menue/m_koerper', 'gm:5': 'menue/v_kiste', 'gz:0': 'einstieg/winternacht',
    'pr:0': 'menue/motiv_handy', 'pr:2': 'einstieg/rad_gefunden', 'pr:4': 'einstieg/sparglas', 'pr:5': 'menue/m_prozent', 'zo:0': 'en/exercise_book', 'zo:1': 'en/apple', 'zo:2': 'einstieg/zaun_streichen', 'zo:3': 'einstieg/packungen', 'zo:4': 'menue/v_landkarte',
    'te:2': 'en/apple en/pear', 'gl:0': 'einstieg/waage_birnen', 'dv:6': 'einstieg/torte', 'ko:1': 'menue/v_kiste', 'ko:2': 'einstieg/geschenk', 'ko:5': 'einstieg/turm', 'da:0': 'menue/book en/lc_kopfhoerer', 'da:3': 'en/hamster',
    'wk:1': 'en/trousers en/tshirt', 'wk:2': 'einstieg/basketball', 'wk:3': 'en/rainy', 'wk:4': 'einstieg/muenze', 'zi:0': 'menue/m_zinsen', 'zi:4': 'menue/motiv_handy', 'lf:1': 'menue/v_zahnrad', 'lf:5': 'einstieg/taxi', 'qf:3': 'einstieg/basketball',
    'md:0': 'einstieg/eierkarton', 'zt:5': 'menue/v_kalender', 'zo:5': 'einstieg/radfahrerin', 'lf:0': 'einstieg/getraenkeautomat', 'ko:6': 'einstieg/blumentopf', 'ko:7': 'einstieg/wasserglas',
    'ab:0': 'einstieg/schmetterling', 'ab:1': 'einstieg/schachfigur', 'ab:2': 'einstieg/riesenrad', 'ab:3': 'einstieg/windrad', 'ab:4': 'einstieg/honigwabe', 'ks:0': 'einstieg/lineal_bleistift', 'ks:1': 'einstieg/rampe', 'ks:2': 'einstieg/zirkel', 'ks:3': 'einstieg/fachwerkhaus', 'ks:4': 'einstieg/bruecke', 'ks:5': 'menue/v_kiste',
    'zs:0': 'einstieg/socken', 'zs:1': 'einstieg/roemerhelm', 'zs:2': 'einstieg/computerchip', 'zs:5': 'einstieg/schildkroete', 'bd:0': 'einstieg/umfrage', 'bd:2': 'menue/v_massband', 'bd:3': 'en/dog en/cat', 'bd:4': 'einstieg/laptop',
    'ks:6': 'einstieg/zirkel', 'ha:8': 'einstieg/zirkel', 'ra:9': 'einstieg/zirkel',
    'ha:0': 'einstieg/pruefung', 'ra:0': 'einstieg/pruefung', 'ha:2': 'menue/v_jacke', 'ha:3': 'menue/v_massband', 'ha:6': 'einstieg/leiter_junge', 'ha:7': 'menue/m_wahrscheinlichkeit', 'ra:3': 'einstieg/basketball', 'ra:4': 'einstieg/taxi', 'ra:8': 'einstieg/nachricht', 'tg:5': 'einstieg/riesenrad',
    'sg:0': 'einstieg/reisebus', 'sg:1': 'einstieg/text_lupe', 'sg:2': 'menue/v_zelt', 'sg:3': 'einstieg/backen', 'sg:4': 'einstieg/wand_streichen', 'sg:5': 'einstieg/stau', 'sg:6': 'einstieg/holzzaun', 'rr:5': 'einstieg/nachdenken', 'dv:2': 'einstieg/radfahrerin',
    'wa:0': 'menue/m_wachstum', 'wa:6': 'einstieg/nachricht', 'wa:2': 'einstieg/kaninchen', 'wa:3': 'menue/motiv_mikroskop', 'py:3': 'einstieg/handwerker', 'py:4': 'einstieg/leiter_junge', 'ah:0': 'einstieg/foto', 'ah:1': 'menue/m_aehnlichkeit', 'ah:2': 'einstieg/baumhoehe',
  };
  const html = (s, kl) => s ? `<span class="${kl}">${s.split(' ').map(b => `<span${b[0] === '!' ? ' class="nein"' : ''}><img src="bilder/${b.replace('!', '')}.webp" alt="" decoding="async"></span>`).join('')}</span>` : '';
  window.BT_EINBILD = { SCHRITT, VORN, schritt: (k, i) => html((SCHRITT[k] || [])[i], 'ein-p'), vorn: k => html(VORN[k], 'ein-v') };
})();
