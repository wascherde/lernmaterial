// Gemini-Bilder auf der Seite „Einstieg“. Rechnungen, Uhren, Brüche und andere Schemen bleiben gezeichnet (kurz_bilder*.js).
// SCHRITT: je Schritt ein Bild über dem Wort oder Satz (Deutsch, Englisch); mehrere Bilder mit Leerzeichen, '' = keins, ! davor = rot durchgestrichen
// VORN: Alltagsbild neben der Einleitung (Mathematik), nur wo die Einleitung wirklich davon erzählt. Ordner: bilder/
(() => {
  const SCHRITT = {
    'gk:0': ['en/table', 'menue/happy', 'menue/v_rennen'], 'gk:1': ['einstieg/hund_rennt', 'en/dog', ''], 'gk:2': ['en/reading', 'menue/m_schnell_lesen', 'einstieg/geschenk'],
    'gk:3': ['einstieg/fragen', 'einstieg/abend', 'menue/v_kalender'], 'gk:4': ['einstieg/rotes_meer', 'menue/v_dorf', 'menue/v_topf'], 'gk:5': ['en/scared', 'en/scared', 'menue/v_podest'],
    'ia:1': ['menue/book', 'menue/motiv_haende', 'menue/m_schreiben', 'menue/v_allein'], 'ia:2': ['einstieg/nachbar', 'einstieg/winternacht'], 'ia:3': ['einstieg/rad_gefunden', 'einstieg/rad_gefunden', ''], 'ia:4': ['einstieg/unter_bett', 'en/lc_lupe'],
    'zf:0': ['schreiben/spieler', ''], 'zf:1': ['', 'schreiben/spieler', 'en/go_to_school'], 'zf:2': ['en/reading', 'menue/book', 'menue/m_zuhause'], 'zf:3': ['', 'en/have_breakfast', 'menue/v_film'], 'zf:4': ['', 'einstieg/junge_liest', 'en/tired'], 'zf:5': ['menue/v_medaille', 'menue/v_podest', 'menue/v_rennen', ''],
    'rs:0': ['einstieg/himmel', 'en/trousers', 'menue/v_jacke menue/cat'], 'rs:1': ['schreiben/spiele menue/v_brief', 'menue/m_zahlen menue/v_kalender', ''], 'rs:2': ['einstieg/fluss', 'en/foot', 'en/trousers'], 'rs:3': ['en/hand', 'en/tree', 'menue/m_geld'], 'rs:4': ['en/dog', 'en/dog en/dog', 'einstieg/berge en/lc_korb'], 'rs:5': ['menue/v_laden', 'menue/v_podest', 'menue/v_kompass'],
    'ep:0': ['menue/v_winken', 'menue/head menue/happy menue/cat', 'menue/v_freunde'], 'ep:1': ['menue/v_winken', 'menue/head menue/happy menue/cat', 'schreiben/spieler'], 'ep:2': ['en/tea', '!en/tea', '!en/tea'], 'ep:3': ['en/football', 'menue/motiv_ball', 'menue/m_zuhause'], 'ep:4': ['einstieg/rad_gefunden', 'en/cat en/cat', 'en/dog'], 'ep:5': ['', 'en/tennis', 'menue/m_zeit'],
    'ev:0': ['menue/v_winken menue/happy menue/cat', 'menue/v_freunde'], 'ev:1': ['schreiben/spieler', 'menue/v_hantel', 'schreiben/fussgaengerampel'], 'ev:2': ['en/go_to_school', 'en/eye menue/v_tasche'], 'ev:3': ['menue/m_zuhause', '!menue/m_zuhause'], 'ev:4': ['menue/v_film', 'menue/v_wegweiser'], 'ev:5': ['menue/v_schule', 'en/bus'],
  };
  const VORN = {
    'ge:0': 'menue/m_geld', 'ge:1': 'en/lc_korb', 'ge:2': 'einstieg/kasse', 'gr:0': 'menue/v_massband', 'gr:1': 'menue/v_stoppuhr', 'gr:2': 'en/car', 'gr:3': 'en/lc_milch', 'zt:2': 'en/watch_tv', 'zt:3': 'en/hand_up', 'zt:4': 'en/bus',
    'sm:3': 'schreiben/spiele', 'dz:0': 'menue/m_dezimal', 'br:0': 'menue/m_brueche', 'br:2': 'einstieg/torte', 'uf:0': 'en/lc_zaun', 'uf:2': 'einstieg/teppich', 'gm:4': 'menue/m_koerper', 'gm:5': 'menue/v_kiste', 'gz:0': 'einstieg/winternacht',
    'pr:0': 'menue/motiv_handy', 'pr:2': 'einstieg/rad_gefunden', 'pr:4': 'menue/m_zinsen', 'pr:5': 'menue/m_prozent', 'zo:0': 'en/exercise_book', 'zo:1': 'en/apple', 'zo:2': 'einstieg/zaun_streichen', 'zo:3': 'einstieg/packungen', 'zo:4': 'menue/v_landkarte',
    'te:2': 'en/apple en/pear', 'gl:0': 'einstieg/waage_birnen', 'dv:5': 'einstieg/torte', 'ko:1': 'menue/v_kiste', 'ko:2': 'einstieg/geschenk', 'ko:5': 'einstieg/turm', 'da:0': 'menue/book en/lc_kopfhoerer', 'da:3': 'en/hamster',
    'wk:1': 'en/trousers en/tshirt', 'wk:2': 'en/basketball', 'wk:3': 'en/rainy', 'wk:4': 'schreiben/muenze_200', 'zi:0': 'menue/m_zinsen', 'zi:4': 'menue/motiv_handy', 'lf:0': 'menue/v_zahnrad', 'lf:4': 'einstieg/taxi', 'qf:3': 'en/basketball',
    'md:0': 'einstieg/eierkarton', 'zt:5': 'menue/v_kalender', 'zo:5': 'einstieg/radfahrerin', 'lf:5': 'einstieg/getraenkeautomat', 'ko:6': 'einstieg/blumentopf', 'ko:7': 'einstieg/wasserglas',
    'ab:0': 'einstieg/schmetterling', 'ab:1': 'einstieg/schachfigur', 'ab:2': 'einstieg/riesenrad', 'ab:3': 'einstieg/windrad', 'ab:4': 'einstieg/honigwabe', 'ks:0': 'einstieg/lineal_bleistift', 'ks:1': 'einstieg/rampe', 'ks:2': 'einstieg/zirkel', 'ks:3': 'einstieg/fachwerkhaus', 'ks:4': 'einstieg/bruecke', 'ks:5': 'menue/v_kiste',
    'zs:0': 'einstieg/socken', 'zs:1': 'einstieg/roemerhelm', 'zs:2': 'einstieg/computerchip', 'zs:5': 'einstieg/schildkroete', 'bd:0': 'einstieg/umfrage', 'bd:2': 'menue/v_massband', 'bd:3': 'en/dog en/cat', 'bd:4': 'einstieg/laptop',
    'wa:0': 'menue/m_wachstum', 'wa:2': 'einstieg/kaninchen', 'wa:3': 'menue/motiv_mikroskop', 'py:3': 'menue/v_werkzeug', 'py:4': 'einstieg/leiter', 'ah:0': 'menue/v_kamera', 'ah:1': 'menue/m_aehnlichkeit', 'ah:2': 'en/tree',
  };
  const html = (s, kl) => s ? `<span class="${kl}">${s.split(' ').map(b => `<span${b[0] === '!' ? ' class="nein"' : ''}><img src="bilder/${b.replace('!', '')}.webp" alt="" decoding="async"></span>`).join('')}</span>` : '';
  window.BT_EINBILD = { SCHRITT, VORN, schritt: (k, i) => html((SCHRITT[k] || [])[i], 'ein-p'), vorn: k => html(VORN[k], 'ein-v') };
})();
