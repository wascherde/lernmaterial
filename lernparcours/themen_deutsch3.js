/* Lernparcours – Deutsch, Rechtschreibung (Ergänzung): das oder dass (dd), Fremdwörter (fw), Getrennt oder zusammen (gg), Silbentrennung und Wörterbuch (sn).
 * Umfang nach den hessischen Lehrplänen Haupt- und Realschule. Alle Sätze neu geschrieben. *richtig|falsch|falsch im Satz, _ steht für ein Leerzeichen im Wort. Bausteine aus themen_sprache.js. Prüfen: pruefe_sprache.js
 */
(function (global) {
  'use strict';
  const { R, Z, halb, mix, topf, on, W, T, bau } = global.BT_SPRACHE;
  const zeilen = z => z.split('\n').map(x => x.trim()).filter(Boolean), teile = z => zeilen(z).map(x => x.split('|'));
  const RICHTIG = 'Welches Wort ist richtig geschrieben?', WIE = 'Wie schreibst du es richtig?', FEHLER = 'Ein Wort ist falsch geschrieben. Tippe es an.';
  // Lückensatz mit drei Schreibungen; tipp: Anteil der Aufgaben, in denen das falsche Wort im Satz gesucht wird
  const lese = s => { const m = /^(.*?)\*([^|]+)\|([^|]+)\|([^ .,!?|]+)(.*)$/.exec(s); if (!m) throw new Error('Satz: ' + s); const l = x => x.replace(/_/g, ' '); return { v: m[1], r: l(m[2]), f: [l(m[3]), l(m[4])], n: m[5] }; };
  const luecke = (z, auf = RICHTIG, tipp = 0) => { const t = topf(zeilen(z).map(lese)); return () => { const S = t(); if (!halb(tipp)) return W(auf, [S.r, ...S.f], S.v + '__' + S.n);
    const k = S.v.split(' ').length - 1, z = /^[.,!?]*/.exec(S.n)[0], ws = (S.v + S.f[0] + S.n).split(' '); return on(FEHLER, { satz: true, wahl: ws.map(n => ({ n })), l: k, loes: S.r, key: 'f' + ws.join(' ') + z }); }; };

  // ============================================================ das oder dass
  // # das als Artikel (d), Pronomen (p), Relativpronomen (r), dass als Bindewort (s)
  const DD = teile(`d|Ich suche # Buch von gestern.
    d|# Wetter ist heute schön.
    d|Hast du # Licht ausgemacht?
    d|Mia streichelt # Pferd.
    d|# Spiel beginnt um drei.
    d|Wir essen # Brot auf.
    d|Der Hund frisst # Futter nicht.
    d|# Mädchen dort heißt Selin.
    d|Tom repariert # alte Fahrrad.
    d|Ben öffnet # Fenster.
    d|# Auto steht im Hof.
    d|Oma bringt # Paket zur Post.
    p|# glaube ich dir nicht.
    p|Kannst du # noch einmal sagen?
    p|# war ein toller Tag.
    p|Wer hat # gemacht?
    p|# schmeckt mir gut.
    p|Ich habe # nicht gewusst.
    p|# ist mir egal.
    p|Woher weißt du #?
    p|# macht nichts.
    p|Warum tust du #?
    p|# kann doch jeder.
    p|Lena will # auch lernen.
    r|Das Haus, # am Ende der Straße steht, ist leer.
    r|Ich mag das Lied, # gerade läuft.
    r|Das Rad, # du suchst, steht im Keller.
    r|Wir nehmen das Zelt, # Papa gekauft hat.
    r|Das ist das Foto, # ich dir zeigen wollte.
    r|Das Kind, # dort weint, sucht seine Mutter.
    r|Das Buch, # auf dem Tisch liegt, gehört mir.
    r|Er trägt das Hemd, # er geschenkt bekam.
    r|Das Tier, # wir sahen, war ein Dachs.
    r|Gib mir das Messer, # am schärfsten ist.
    r|Das Spiel, # wir verloren haben, war spannend.
    r|Kennst du das Café, # neu geöffnet hat?
    s|Ich glaube, # es morgen regnet.
    s|Mia hofft, # sie gewinnt.
    s|Er sagt, # er keine Zeit hat.
    s|Wir wissen, # du recht hast.
    s|Ich freue mich, # du da bist.
    s|Tom merkt, # sein Handy fehlt.
    s|Es ist schade, # ihr schon geht.
    s|Denk daran, # morgen Schule ist.
    s|Sie war so müde, # sie sofort einschlief.
    s|Ich finde, # der Film zu lang war.
    s|Hast du gehört, # Ben umzieht?
    s|Papa verspricht, # er pünktlich kommt.
    s|Es kann sein, # der Bus schon weg ist.
    s|Ich habe Angst, # ich den Zug verpasse.
    s|Der Arzt meint, # ich zu Hause bleiben soll.
    s|Pass auf, # du nicht fällst.`);
  const VORNE = teile(`s|# du gewonnen hast, freut mich.
    s|# er lügt, sieht man sofort.
    s|# es so spät ist, wusste ich nicht.
    s|# sie krank war, hat niemand gemerkt.
    s|# wir uns hier treffen, ist Zufall.
    s|# ihr gekommen seid, ist toll.
    s|# Emre so gut singt, überrascht alle.
    s|# du mir hilfst, ist nett von dir.
    s|# der Zug ausfällt, steht auf der Tafel.
    s|# ich dich mag, weißt du genau.
    d|# Essen steht schon auf dem Tisch.
    d|# Handy klingelt seit fünf Minuten.
    d|# Training fällt heute aus.
    d|# Wasser im See ist noch kalt.
    d|# Geld reicht nicht für zwei Karten.
    p|# finde ich richtig gut.
    p|# hat mir niemand gesagt.
    p|# dauert mir zu lange.
    p|# sieht man doch sofort.
    p|# hätte ich nicht gedacht.
    s|# es heute schneit, steht in der Zeitung.
    s|# Mia nicht kommt, ist sehr schade.
    s|# du Angst hast, verstehe ich gut.
    s|# wir verloren haben, ist nicht schlimm.
    s|# er so spät anruft, wundert mich.
    d|# Fenster klemmt schon seit Tagen.
    d|# Konzert war leider ausverkauft.
    d|# Gewitter kam ohne Warnung.
    p|# machen wir jedes Jahr so.
    p|# kostet mich nur fünf Minuten.`);
  const setz = (s, w) => s.replace('#', s[0] === '#' ? w[0].toUpperCase() + w.slice(1) : w), wort = a => a === 's' ? 'dass' : 'das';
  const dass = xs => { const s = topf(xs.filter(x => x[0] === 's')), d = topf(xs.filter(x => x[0] !== 's')); return () => { const [a, S] = halb() ? s() : d(), r = wort(a), f = r === 'das' ? 'dass' : 'das', gross = S[0] === '#', gr = x => gross ? x[0].toUpperCase() + x.slice(1) : x;
    if (!gross && halb(.4)) { const ws = setz(S, f).split(' '), l = S.split(' ').findIndex(w => w.includes('#')); return on(FEHLER, { satz: true, wahl: ws.map(n => ({ n })), l, loes: r, key: 'f' + S }); }
    return !gross && halb(.4) ? T('Schreibe „das“ oder „dass“.', S.replace('#', '__'), r) : { ...W('Was passt in die Lücke?', [gr(r), gr(f)], S.replace('#', '__')), zwei: true }; }; };
  const PROBE = topf(DD), ART = topf(DD), PROBEN = ['dieses', 'welches', 'Keins von beiden'], ARTEN = ['Artikel: Es steht vor einem Nomen.', 'Demonstrativpronomen: Du kannst „dieses“ sagen.', 'Relativpronomen: Du kannst „welches“ sagen.', 'Bindewort: Es leitet einen Nebensatz ein.'];
  const DDS = [
    ['Die Probe', 0, 'Setze „dieses“ oder „welches“ ein. Passt eins davon, schreibst du „das“. Passt keins, schreibst du „dass“.', 'Ich suche dieses Buch. Also: das Buch', () => { const [a, S] = PROBE(), i = a === 'r' ? 1 : a === 's' ? 2 : 0; return W('Welches Wort passt in die Lücke?', [PROBEN[i], ...PROBEN.filter((x, k) => k !== i)], S.replace('#', '__')); }],
    ['das oder dass?', 0, 'Mache zuerst die Probe mit „dieses“ und „welches“.', 'Ich glaube, dass es regnet.', dass(DD)],
    ['Am Satzanfang', 1, 'Auch am Satzanfang hilft die Probe: Dieses Essen ist fertig. Also „Das“.', 'Dass du gewonnen hast, freut mich.', dass(VORNE)],
    ['Warum so?', 1, 'Steht ein Nomen dahinter? Passt „dieses“ oder „welches“? Oder beginnt ein Nebensatz?', 'Ich glaube, dass es regnet. Hier ist „dass“ ein Bindewort.', () => { const [a, S] = ART(), i = 'dprs'.indexOf(a); return W(`Was ist „${wort(a)}“ in diesem Satz?`, [ARTEN[i], ...mix(ARTEN.filter((x, k) => k !== i && !(i === 0 && k === 1) && !(i === 1 && k === 0))).slice(0, 2)], setz(S, wort(a))); }],
  ];

  // ============================================================ Fremdwörter
  const BEDEUT = teile(`der Dialog|ein Gespräch|ein Gedicht|ein Gerät
    die Distanz|der Abstand|der Tanz|die Pause
    aktuell|ganz neu|sehr alt|ziemlich laut
    die Saison|die Jahreszeit für etwas|ein Salat|ein Zimmer
    kontrollieren|prüfen|bezahlen|rennen
    die Reaktion|die Antwort auf etwas|ein Fahrzeug|eine Zahl
    das Experiment|der Versuch|der Fachmann|das Geschenk
    tolerant|offen für andere|sehr sparsam|immer müde
    das Interview|ein Gespräch mit Fragen|ein Brief|ein Wettkampf
    transportieren|an einen anderen Ort bringen|reparieren|verkaufen
    die Diskussion|ein Austausch von Meinungen|ein Sportgerät|ein Film
    das Zentrum|die Mitte|der Rand|das Ende
    produzieren|herstellen|wegwerfen|suchen
    der Konflikt|der Streit|das Fest|der Vertrag
    die Alternative|eine andere Möglichkeit|das Alter|eine Lösung
    maximal|höchstens|mindestens|niemals
    minimal|sehr wenig|sehr viel|sehr schnell
    das Symbol|ein Zeichen|ein Instrument|ein Gebäude
    die Energie|die Kraft|die Ruhe|die Kälte
    funktionieren|richtig arbeiten|laut reden|aufräumen
    der Experte|ein Fachmann|ein Anfänger|ein Nachbar
    akzeptieren|annehmen|ablehnen|übersetzen
    die Biografie|eine Lebensgeschichte|ein Naturfilm|eine Landkarte
    diskutieren|über etwas reden|etwas verstecken|schlafen
    das Original|das echte Stück|die Kopie|das Ergebnis
    spontan|ohne lange zu planen|nach langem Warten|sehr traurig
    die Garantie|ein Versprechen vom Hersteller|ein Abstellplatz|eine Strafe
    präsentieren|vorstellen|verschenken|verlieren
    der Kompromiss|eine Lösung, bei der beide nachgeben|ein Gerät für die Himmelsrichtung|ein Sieg
    relevant|wichtig für eine Sache|ganz egal|sehr teuer`);
  const SCHWER = `Der *Rhythmus|Rytmus|Rhytmus der Musik ist schnell.
    Wir spielen *Theater|Teater|Theather in der Schule.
    Im *Physikunterricht|Fysikunterricht|Phisikunterricht machen wir Versuche.
    Die *Strophe|Strofe|Strohpe hat vier Verse.
    Das *Thema|Tema|Thehma der Stunde ist Wasser.
    Opa geht in die *Apotheke|Apoteke|Abotheke.
    Der *Triumph|Triumf|Triump war riesig.
    Das *Thermometer|Termometer|Thermomether zeigt zwei Grad.
    Diese *Phase|Fase|Phahse dauert lange.
    Der *Phosphor|Fosfor|Phosfor leuchtet im Dunkeln.
    In der *Bibliothek|Bibliotek|Biebliothek ist es ruhig.
    Der *Charakter|Karakter|Charackter der Figur ist stark.
    Wir singen im *Chor|Kor|Chohr.
    Das *Chaos|Kaos|Chaoß in meinem Zimmer ist groß.
    Der *Typ|Tüp|Tipp da vorne ist mein Onkel.
    Das Auto hat ein neues *System|Sistem|Süstem.
    Ihre *Methode|Metode|Mehtode ist einfach.
    Die *Katastrophe|Katastrofe|Kathastrophe kam ohne Warnung.
    Ein *Physiker|Füsiker|Physicker erklärt das Licht.
    Der *Orthopäde|Ortopäde|Orthopede untersucht mein Knie.
    Es war eine gute *Atmosphäre|Atmosfäre|Athmosphäre.
    Das *Symbol|Simbol|Sümbol steht für Frieden.
    Die *Hypothese|Hipothese|Hypotese war falsch.
    Ein *Alphabet|Alfabet|Alpabet hat 26 Buchstaben.
    Die *Philosophie|Filosofie|Philosofie stellt große Fragen.
    Wir machen *Gymnastik|Gimnastik|Gymnasstik.
    Der *Zylinder|Zilinder|Zülinder ist ein Körper.
    Mein *Rhabarber|Rabarber|Rharbarber wächst gut.
    Der *Theologe|Teologe|Theolohge hält eine Rede.`;
  const ENDE = `Die *Information|Informazion|Informatzion ist wichtig.
    Wir *diskutieren|diskutiren|diskutihren über Handys.
    Der Film hat eine tolle *Aktion|Akzion|Ackzion am Ende.
    Ich muss das Rad *reparieren|repariren|reparihren.
    Die *Maschine|Maschiene|Maschihne ist laut.
    Die *Operation|Operazion|Operration dauert eine Stunde.
    Kannst du das *kopieren|kopiren|kopihren?
    Der *Tourist|Tourißt|Touriest sucht das Museum.
    Unsere *Station|Stazion|Stattion ist die nächste.
    Meine *Gardine|Gardiene|Gardihne ist blau.
    Er will uns nur *informieren|informiren|informihren.
    Sie ist sehr *kreativ|kreatief|kreatif.
    Wir müssen *telefonieren|telefoniren|telefonihren.
    Die *Tradition|Tradizion|Traditzion ist alt.
    Im Winter esse ich gern *Mandarinen|Mandarienen|Mandarihnen.
    Der *Polizist|Polizißt|Poliziest regelt den Verkehr.
    Bleib bitte *positiv|positief|positif!
    Auf dem Brot ist *Margarine|Margariene|Margarihne.
    Die *Reaktion|Reakzion|Reacktion kam schnell.
    Ihr dürft die Bücher *sortieren|sortiren|sortihren.
    Deine *Präsentation|Präsentazion|Presentation war super.
    Papa will mir *gratulieren|gratuliren|gratulihren.
    In der *Kantine|Kantiene|Kantihne gibt es Nudeln.
    Die *Nation|Nazion|Nattion feiert.
    Sie ist immer *aktiv|aktief|aktif.
    Wir *trainieren|trainiren|träinieren jeden Dienstag.
    Die *Situation|Situazion|Sittuation ist schwierig.
    Der *Journalist|Jurnalist|Journalißt stellt Fragen.`;
  const ENGL = `Mein *Computer|Komputer|Compjuter ist langsam.
    Ich trage am liebsten *Jeans|Jiens|Jeens.
    Unser *Team|Tiem|Teem hat gewonnen.
    Das *T-Shirt|T-Schört|Tischert ist zu klein.
    Der *Trainer|Träner|Treiner pfeift.
    Wir fahren mit den *Skateboards|Skäitboards|Skateborts.
    Das *Baby|Bäbi|Beby schläft.
    Ich schreibe dir eine *E-Mail|Ihmehl|I-Mail.
    Der *Cowboy|Kauboi|Cowboi reitet los.
    Das *Training|Träning|Traning war hart.
    Sie ist ein großer *Fan|Fän|Fen der Band.
    Am Wochenende bin ich *online|onlein|ohnline.
    Das *Interview|Interwju|Interviev ist im Radio.
    Wir essen *Chips|Tschips|Schips vor dem Fernseher.
    Der *Clown|Klaun|Clawn bringt alle zum Lachen.
    Die *Ketchup-Flasche|Ketschap-Flasche|Kätchup-Flasche ist leer.
    Er spielt *Keyboard|Kiebord|Kyboard.
    Wir gehen *joggen|dschoggen|jogen.
    Im *Supermarkt|Suppermarkt|Zupermarkt ist viel los.
    Ich esse einen *Hamburger|Hämburger|Hambörger.
    Der *Airbag|Ärbäg|Airbäg hat ihn geschützt.
    Die *Show|Schou|Shov beginnt gleich.
    Ihr *Hobby|Hobbi|Hobi ist Klettern.
    Auf der *Website|Webseit|Websaite steht alles.
    Das war ein *fairer|färer|feirer Wettkampf.
    Der *Jazz|Dschess|Jatz klingt gut.`;
  const art = w => /^(der|die|das) /.test(w) ? 'n' : /ieren$/.test(w) ? 'v' : 'a', REDEN = /Gespräch|Austausch|reden|Lösung|Möglichkeit/;   // falsche Wörter: dieselbe Wortart, nicht dieselbe Bedeutung
  const bed = (() => { const t = topf(BEDEUT); let n = 0; return () => { const [w, r, ...f] = t(); return ++n % 2 ? W('Was bedeutet das Wort?', [r, ...f], w) : W('Welches Fremdwort passt dazu?', [w, ...mix(BEDEUT.filter(x => x[0] !== w && art(x[0]) === art(w) && !(REDEN.test(r) && REDEN.test(x[1]))).map(x => x[0])).slice(0, 2)], r); }; })();
  const FW = [
    ['Was bedeutet das?', 0, 'Fremdwörter kommen aus anderen Sprachen. Oft hilft dir ein verwandtes Wort, das du schon kennst.', 'kontrollieren: prüfen', bed],
    ['ph, th, rh und y', 1, 'Viele Wörter aus dem Griechischen haben ph, th, rh oder y. Diese Wörter musst du dir merken.', 'Theater, Physik, Rhythmus', luecke(SCHWER, RICHTIG, .25)],
    ['-ieren, -tion, -ine, -iv', 0, 'Verben enden auf -ieren. Man hört „zion“ und schreibt -tion. Bei -ine und -iv steht ein einfaches i.', 'reparieren, Information, Maschine, aktiv', luecke(ENDE, RICHTIG, .25)],
    ['Wörter aus dem Englischen', 0, 'Wörter aus dem Englischen behalten ihre Schreibung. Nomen schreibst du trotzdem groß.', 'das Team, der Computer', luecke(ENGL, RICHTIG, .15)],
  ];

  // ============================================================ Getrennt oder zusammen
  const NOMEN = `Wir treffen uns am *Fußballplatz|Fußball_Platz|Fuß_Ballplatz.
    Im *Schwimmbad|Schwimm_Bad|Schwim-Bad ist es voll.
    Der *Busfahrer|Bus_Fahrer|Bus_fahrer wartet.
    Ich suche meine *Winterjacke|Winter_Jacke|Winter_jacke.
    Der *Apfelkuchen|Apfel_Kuchen|Apfel_kuchen ist fertig.
    Mama trinkt ein Glas *Orangensaft|Orangen_Saft|Orangen_saft.
    Das *Klassenzimmer|Klassen_Zimmer|Klassen_zimmer ist leer.
    Wo ist mein *Haustürschlüssel|Haustür_Schlüssel|Haus_Türschlüssel?
    Auf dem *Marktplatz|Markt_Platz|Markt_platz spielt eine Band.
    Die *Geburtstagsfeier|Geburtstags_Feier|Geburtstag_Feier war schön.
    Mein *Sportlehrer|Sport_Lehrer|Sport_lehrer ist nett.
    Wir essen *Tomatensuppe|Tomaten_Suppe|Tomaten_suppe.
    Das *Hausaufgabenheft|Hausaufgaben_Heft|Haus_Aufgabenheft liegt zu Hause.
    Die *Straßenbahn|Straßen_Bahn|Straßen_bahn hält hier.
    Ein *Feuerwehrauto|Feuerwehr_Auto|Feuer_Wehrauto fährt vorbei.
    Die *Regentonne|Regen_Tonne|Regen_tonne läuft über.
    Opa liest die *Tageszeitung|Tages_Zeitung|Tages_zeitung.
    Der *Handyvertrag|Handy_Vertrag|Handy_vertrag endet im Mai.
    Im *Kühlschrank|Kühl_Schrank|Kühl_schrank steht Milch.
    Das *Schulfest|Schul_Fest|Schul_fest beginnt um zwei.
    Ich nehme das *Käsebrot|Käse_Brot|Käse_brot.
    Die *Taschenlampe|Taschen_Lampe|Taschen_lampe geht nicht.
    Am *Wochenende|Wochen_Ende|Wochen_ende schlafe ich aus.
    Der *Weihnachtsmarkt|Weihnachts_Markt|Weihnacht_Markt ist eröffnet.
    Das *Kinderzimmer|Kinder_Zimmer|Kinder_zimmer ist hell.
    Wir kaufen eine *Kinokarte|Kino_Karte|Kino_karte.`;
  const KLEIN = `Das ist *gar_nicht|garnicht|gar-nicht schlimm.
    Hast du *irgendetwas|irgend_etwas|irgent_etwas gehört?
    *Irgendjemand|Irgend_jemand|Irgend-jemand hat geklingelt.
    Ich war *dreimal|drei_mal|drei_Mal dort.
    Er kommt *jedes_Mal|jedesmal|jedes_mal zu spät.
    Das ist mir *zu_viel|zuviel|zu-viel.
    *Auf_einmal|Aufeinmal|Auf_ein_mal war es dunkel.
    Ich mag Obst, *vor_allem|vorallem|vor_Allem Kirschen.
    *Wie_viele|Wieviele|Wie-viele Karten brauchst du?
    Ich habe *gar_kein|garkein|gar-kein Geld dabei.
    *Zum_Beispiel|Zumbeispiel|Zum_beispiel Hunde sind Säugetiere.
    Wir kommen *auf_jeden_Fall|aufjedenfall|auf_jedenfall mit.
    *Manchmal|Manch_mal|Manch_Mal regnet es tagelang.
    *Trotzdem|Trotz_dem|Trotz-dem gehen wir raus.
    Ich finde *nirgendwo|nirgend_wo|nirgends_wo meine Brille.
    Das hast du *überhaupt|über_haupt|über-haupt nicht verstanden.
    Er war *noch_nie|nochnie|noch-nie in Berlin.
    *Diesmal|Dies_mal|Dies_Mal gewinnen wir.
    Mir ist *ein_bisschen|einbisschen|ein_Bisschen kalt.
    Sie ist *immer_noch|immernoch|immer-noch krank.
    Ich sehe ihn *heute_Abend|heuteabend|heut_Abend.
    *Vielleicht|Viel_leicht|Viel-leicht schneit es morgen.
    Dort sind *so_viele|soviele|so-viele Leute.
    Das ist *irgendwie|irgend_wie|irgent_wie komisch.
    Wir warten *schon_lange|schonlange|schon-lange auf dich.
    *Hoffentlich|Hoffent_lich|Hoffend_lich klappt das.`;
  const VERB = `Wir wollen *spazieren_gehen|spazierengehen|spazieren-gehen.
    Kannst du *Rad_fahren|radfahren|Radfahren?
    Ich kann gut *Klavier_spielen|klavierspielen|Klavierspielen.
    Du sollst pünktlich *da_sein|dasein|da-sein.
    Wir wollen heute *schwimmen_gehen|schwimmengehen|Schwimmen_gehen.
    Im Winter kann man *Ski_fahren|skifahren|Skifahren.
    Ich will *einkaufen_gehen|einkaufengehen|Einkaufen_gehen.
    Mia muss noch *Hausaufgaben_machen|hausaufgabenmachen|Hausaufgabenmachen.
    Der Laden wird bald *fertig_sein|fertigsein|fertig-sein.
    Wir möchten *tanzen_gehen|tanzengehen|Tanzen_gehen.
    Er soll *Gitarre_üben|gitarreüben|Gitarreüben.
    Wir können nicht *Auto_fahren|autofahren|Autofahren.
    Ich muss jetzt *schlafen_gehen|schlafengehen|Schlafen_gehen.
    Lasst uns *zusammen_sein|zusammensein|zusammen-sein!
    Du darfst *Fußball_spielen|fußballspielen|Fußballspielen.
    Sie will früh *zurück_sein|zurücksein|zurück-sein.
    Nele will *reiten_lernen|reitenlernen|reiten-lernen.
    Ben möchte *Kuchen_essen|kuchenessen|Kuchenessen.
    Wir wollen *Karten_spielen|kartenspielen|Kartenspielen.
    Ich muss noch *Wäsche_waschen|wäschewaschen|Wäschewaschen.
    Sie will lieber *baden_gehen|badengehen|baden-gehen.
    Ihr sollt jetzt *still_sein|stillsein|still-sein.
    Papa will *Zeitung_lesen|zeitunglesen|Zeitunglesen.
    Der Hund muss *draußen_sein|draußensein|draußen-sein.
    Ich darf mit Opa *angeln_gehen|angelngehen|angeln-gehen.
    Wir wollen *Musik_hören|musikhören|Musikhören.`;
  const TEIL = `Ich muss morgen früh *aufstehen|auf_stehen|auf-stehen.
    Kannst du das Licht *ausmachen|aus_machen|aus-machen?
    Wir wollen gleich *losgehen|los_gehen|los-gehen.
    Du sollst die Tür *zumachen|zu_machen|zu-machen.
    Er will nicht *mitkommen|mit_kommen|mit-kommen.
    Lena möchte alles *aufschreiben|auf_schreiben|auf-schreiben.
    Der Zug wird gleich *abfahren|ab_fahren|ab-fahren.
    Ich muss das Zimmer *aufräumen|auf_räumen|auf-räumen.
    Darf ich dich *anrufen|an_rufen|an-rufen?
    Wir müssen hier *umsteigen|um_steigen|um-steigen.
    Ihr dürft jetzt *hereinkommen|herein_kommen|her_einkommen.
    Tom will das Geld *zurückgeben|zurück_geben|zurück-geben.
    Sie muss den Text *vorlesen|vor_lesen|vor-lesen.
    Ich werde bald *einschlafen|ein_schlafen|ein-schlafen.
    Wir können die Kisten *wegtragen|weg_tragen|weg-tragen.
    Kannst du kurz *nachschauen|nach_schauen|nach-schauen?
    Der Film muss bald *anfangen|an_fangen|an-fangen.
    Du kannst dich dort *hinsetzen|hin_setzen|hin-setzen.
    Papa will die Lampe *festhalten|fest_halten|fest-halten.
    Ich möchte das Spiel *weiterspielen|weiter_spielen|weiter-spielen.
    Alle sollen *teilnehmen|teil_nehmen|Teil_nehmen.
    Er wird das Paket *abholen|ab_holen|ab-holen.
    Wir müssen die Wand *abwaschen|ab_waschen|ab-waschen.
    Der Hund will *weglaufen|weg_laufen|weg-laufen.`;
  const STRICH = `Meine Schwester ist *16-jährig|16jährig|16_jährig.
    Wir fahren mit der *S-Bahn|SBahn|S_Bahn.
    Zieh ein *T-Shirt|TShirt|T_Shirt an!
    Ich war *5-mal|5mal|5_mal in Hamburg.
    Der Arzt macht ein *Röntgenbild|Röntgen-bild|Röntgen_Bild.
    Wir brauchen eine *9-Volt-Batterie|9Volt-Batterie|9_Volt_Batterie.
    Im *A-Team|ATeam|A_Team spielen die Besten.
    Die *Lkw-Fahrerin|LkwFahrerin|Lkw_Fahrerin macht Pause.
    Das ist ein *x-beliebiger|xbeliebiger|x_beliebiger Tag.
    Die *U-Bahn|UBahn|U_Bahn kommt gleich.
    Hast du meine *E-Mail|EMail|E_Mail gelesen?
    Er hat eine *1-Zimmer-Wohnung|1Zimmerwohnung|1_Zimmer_Wohnung.
    Der *100-Meter-Lauf|100_Meter_Lauf|100-Meterlauf beginnt.
    Ich lerne an der *Brüder-Grimm-Schule|Brüder_Grimm_Schule|Brüder-Grimm_Schule.
    Sie trägt eine *O-förmige|Oförmige|O_förmige Kette.
    Der *17-Jährige|17Jährige|17_Jährige fährt Roller.
    Die *TÜV-Plakette|TÜVPlakette|TÜV_Plakette ist abgelaufen.
    Wir brauchen ein *USB-Kabel|USBKabel|USB_Kabel.
    Die *DVD-Hülle|DVDHülle|DVD_Hülle ist kaputt.
    Ein *8-Zylinder-Motor|8Zylindermotor|8_Zylinder_Motor ist laut.
    Der *ICE-Bahnhof|ICEBahnhof|ICE_Bahnhof ist neu.
    Das *WM-Finale|WMFinale|WM_Finale war spannend.
    Die *Pkw-Tür|PkwTür|Pkw_Tür klemmt.
    Er macht ein *30-minütiges|30minütiges|30_minütiges Training.
    Das ist die *Konrad-Adenauer-Straße|Konrad_Adenauer_Straße|Konrad-Adenauerstraße.`;
  const GG = [
    ['Zusammengesetzte Nomen', 0, 'Werden aus zwei Wörtern ein neues Nomen, schreibst du es zusammen. Das letzte Wort bestimmt den Artikel.', 'der Fußball + der Platz: der Fußballplatz', luecke(NOMEN, WIE)],
    ['Verben zusammen', 0, 'Kleine Wörter wie auf, an, mit, los und zurück gehören zum Verb. In der Grundform schreibst du sie zusammen.', 'Ich muss aufstehen.', luecke(TEIL, WIE)],
    ['Verben getrennt', 1, 'Zwei Verben schreibst du getrennt, auch Nomen und Verb. Mit „sein“ schreibst du immer getrennt.', 'spazieren gehen, Rad fahren, da sein', luecke(VERB, WIE)],
    ['Kleine Wörter', 1, 'Wörter mit irgend- schreibst du zusammen, „gar nicht“ immer getrennt.', 'irgendetwas, gar nicht', luecke(KLEIN, WIE)],
    ['Mit Bindestrich', 1, 'Nach einzelnen Buchstaben, Abkürzungen und Ziffern steht ein Bindestrich.', 'E-Mail, USB-Kabel, 16-jährig', luecke(STRICH, WIE)],
  ];

  // ============================================================ Silbentrennung und Wörterbuch
  const TRENN = teile(`Lam-pe|La-mpe|Lamp-e
    Gar-ten|Ga-rten|Gart-en
    Na-se|Nas-e|N-ase
    Hun-de|Hu-nde|Hund-e
    Som-mer|So-mmer|Somm-er
    Blu-me|Blum-e|Bl-ume
    Win-ter|Wi-nter|Wint-er
    Ton-ne|To-nne|Tonn-e
    Wol-ke|Wo-lke|Wolk-e
    Re-gen|Reg-en|R-egen
    Kar-te|Ka-rte|Kart-e
    Schu-le|Schul-e|Sc-hule
    Mut-ter|Mu-tter|Mutt-er
    Brü-cke|Brüc-ke|Brück-e
    Vo-gel|Vog-el|V-ogel
    Birn-baum|Bir-nbaum|Birnb-aum
    Haus-tür|Hau-stür|Haust-ür
    Ker-ze|Ke-rze|Kerz-e
    Spin-ne|Spi-nne|Spinn-e
    Mor-gen|Mo-rgen|Morg-en
    Ho-se|Hos-e|H-ose
    Wech-sel|We-chsel|Wechs-el
    Fin-ger|Fi-nger|Fing-er
    Schrift-rolle|Schri-ftrolle|Schriftr-olle`);
  const TRENN2 = teile(`Zu-cker|Zuc-ker|Zuk-ker
    Fens-ter|Fen-ster|Fenst-er
    Kis-te|Ki-ste|Kist-e
    We-cker|Wec-ker|Weck-er
    Kü-che|Küc-he|Küch-e
    Ta-sche|Tas-che|Tasc-he
    Bä-cker|Bäc-ker|Bäck-er
    Meis-ter|Mei-ster|Meist-er
    Kat-ze|Ka-tze|Katz-e
    Ap-fel|A-pfel|Apf-el
    Ja-cke|Jac-ke|Jack-e
    Schwes-ter|Schwe-ster|Schwest-er
    Müt-ze|Mü-tze|Mütz-e
    Di-cke|Dic-ke|Dick-e
    Fla-sche|Flas-che|Flasc-he
    Abend|A-bend|Aben-d
    Pflas-ter|Pfla-ster|Pflast-er
    Ofen|O-fen|Of-en
    Spit-ze|Spi-tze|Spitz-e
    Igel|I-gel|Ig-el
    La-chen|Lac-hen|Lach-en
    Esel|E-sel|Es-el
    Stra-ße|Straß-e|St-raße
    Da-ckel|Dac-kel|Dack-el
    Kas-ten|Ka-sten|Kast-en
    De-cke|Dec-ke|Deck-e
    Über|Ü-ber|Üb-er
    Wa-schen|Was-chen|Wasc-hen
    Pos-ter|Po-ster|Post-er`).filter(x => x[0] !== 'Über' && x[0] !== 'Di-cke').map(x => /^(La-chen|Wa-schen)$/.test(x[0]) ? x.map(w => w.toLowerCase()) : x);
  const ABC = zeilen(`Haus Hand Hund Hose Himmel Herz
    Brot Baum Bild Buch Blume Berg
    Schule Salz Sonne Stadt Sessel Silber
    Mutter Maus Milch Mond Messer Markt
    Katze Kind Koffer Kuchen Kreis Kerze
    Tasche Tisch Tor Tür Teller Traum
    Farbe Fisch Form Fuß Fest Flasche
    Garten Gold Gras Gurke Gesicht Gift
    Wagen Wind Wolke Wurst Wetter Woche
    Nacht Nebel Nudel Nichte Norden Name
    Lampe Licht Loch Luft Leiter Liebe
    Radio Ring Rose Ruhe Regen Reise
    Papier Pilz Post Punkt Pferd Preis`).map(z => z.split(' '));
  const ABC2 = zeilen(`Schaf Schere Schiff Schule
    Stadt Stern Stift Stuhl
    Kamel Kanne Karte Katze
    Blatt Blech Blitz Blume
    Brand Brett Brief Brot
    Handel Hase Hals Haut
    Mantel Markt Maus Mauer
    Tafel Tanne Tasche Taxi
    Gabel Gans Garage Gast
    Flamme Fleck Fliege Floh
    Wagen Wald Wand Wasser
    Lager Lampe Land Laub
    Spange Speck Spiel Sport
    Traktor Treppe Trick Trommel
    Bahn Balken Bank Bart
    Kragen Krebs Krimi Krone
    Rabe Radio Rand Rasen`).map(z => z.split(' '));
  const abc = (a, b) => a.localeCompare(b, 'de'), GA = topf(ABC), GB = topf(ABC2), DREI = topf([...ABC, ...ABC2]);
  const ordne = () => { const xs = mix(halb() ? GA() : GB()).slice(0, 4).sort(abc); return ordnen('Ordne nach dem Alphabet. Das erste Wort steht oben.', xs); };
  const ordnen = (auf, xs) => { let o; do o = mix(xs); while (o.join() === xs.join()); return on(auf, { ord: o, l: xs.map(x => 'ABCDE'[o.indexOf(x)]).join(' '), key: auf + xs.join('|') }); };
  const NACH = teile(`er ging|gehen|gingen|Gang
    die Häuser|Haus|häuslich|Häuser
    sie aß|essen|aßen|As
    am schönsten|schön|schöner|Schönheit
    er lief|laufen|liefern|tief
    die Bäume|Baum|bäumen|Bäume
    wir waren|sein|Ware|warnen
    größer|groß|Größe|grüßen
    sie fuhr|fahren|Fuhre|fuhren
    die Äpfel|Apfel|Äpfel|äffen
    er nahm|nehmen|nahmen|Name
    besser|gut|bessern|am besten
    sie sprach|sprechen|Sprache|sprachen
    die Kälber|Kalb|kalt|Kälber
    er wusste|wissen|wussten|wüst
    sie hat gefunden|finden|gefunden|Fund
    er trug|tragen|trugen|trügen
    die Füße|Fuß|füßeln|Füße
    am ältesten|alt|älter|Älteste
    er liest|lesen|liest|List
    die Männer|Mann|männlich|Männer
    sie schlief|schlafen|schliefen|schleifen
    er isst|essen|ist|isst
    die Wälder|Wald|Wälder|walten
    sie bringt|bringen|brachte|gebracht
    er blieb|bleiben|blieben|lieb`);
  const trenne = z => { const t = topf(z); return () => { const [r, ...f] = t(); return W('Wie trennst du das Wort?', /-/.test(r) ? [r, ...f] : ['gar nicht', ...f], r.replace(/-/g, '')); }; };
  const SN = [
    ['Nach Silben trennen', 0, 'Sprich das Wort langsam in Silben. Stehen mehrere Konsonanten zwischen zwei Vokalen, kommt nur der letzte in die neue Zeile.', 'Gar-ten, Som-mer, Blu-me', trenne(TRENN)],
    ['Besondere Trennungen', 1, 'ck, ch und sch bleiben zusammen, st darfst du trennen. Ein einzelner Buchstabe steht nie allein.', 'Zu-cker, Fens-ter, Ta-sche', trenne(TRENN2)],
    ['Nach dem Alphabet', 0, 'Ist der erste Buchstabe gleich, schaust du auf den zweiten. Ist auch der gleich, auf den dritten.', 'Hand, Haus, Hund', () => halb() ? ordne() : (() => { const xs = mix(DREI()).slice(0, 3).sort(abc); return W('Welches Wort steht im Wörterbuch zuerst?', xs); })()],
    ['Das richtige Stichwort', 1, 'Im Wörterbuch stehen Verben in der Grundform, Nomen in der Einzahl und Adjektive ohne Steigerung.', 'er ging: Schlage unter „gehen“ nach.', (() => { const t = topf(NACH); return () => { const [w, ...xs] = t(); return W('Unter welchem Wort schlägst du nach?', xs, w); }; })()],
  ];

  Object.assign(global.BT_THEMEN, { dd: bau('dd', 'das oder dass', ['das oder', 'dass'], DDS), fw: bau('fw', 'Fremdwörter', ['Fremd-', 'wörter'], FW), gg: bau('gg', 'Getrennt oder zusammen', ['Getrennt', ''], GG), sn: bau('sn', 'Silbentrennung und Wörterbuch', ['Silben', ''], SN) });
})(typeof window !== 'undefined' ? window : globalThis);
