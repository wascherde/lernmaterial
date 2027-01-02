// Gezeichnete Erklärungen Deutsch und Englisch (Seite „Einstieg“). Bausteine: kurz_bilder.js. In der Grammatik sind Nomen blau und Verben rot unterstrichen
(() => {
  const { E, AK, MARK, OR, HE, LI, T, G, svg, t, r, l, ci, w, N, V, zeit, wort, woerter, person, figur } = BT_KURZBAU;

  // ================ Deutsch ================
  // ---------------- Groß- und Kleinschreibung
  E('gk:0', 'Nomen schreibst du groß. Mach die Probe mit „der“, „die“ oder „das“.', '', () => [[w(`[der] ${N('Tisch')}`), '„Der Tisch“ passt. Also ist es ein Nomen.'], [w(`[die] ${N('Freude')}`, `[das] ${N('Glück')}`), 'Auch Gefühle und Ideen sind Nomen.'], [w('<s>das schnell</s>'), 'Das passt nicht. „Schnell“ schreibst du klein.']]);
  E('gk:1', 'Verben und Adjektive schreibst du klein.', '', () => [[w(`Der Hund ${V('rennt')}.`), '<b>Verb:</b> Was tut der Hund? Er rennt.'], [w('der [schnelle] Hund'), '<b>Adjektiv:</b> Wie ist der Hund? Er ist schnell.'], [w('die Frei[heit]', 'die Üb[ung]'), '<b>Immer Nomen:</b> Wörter auf -heit, -keit, -ung und -schaft']]);
  E('gk:2', 'Auch Verben und Adjektive können zu Nomen werden.', '', () => [[w(`Ich ${V('lese')} gern.`), 'Hier ist „lesen“ ein Verb: klein.'], [w(`beim ${N('Lesen')}`), 'Nach „beim“, „zum“ und „das“ wird daraus ein Nomen: groß.'], [w(`etwas ${N('Neues')}`), 'Auch nach „etwas“ und „nichts“ schreibst du groß.']]);
  E('gk:3', 'Anrede und Tageszeiten haben eigene Regeln.', '', () => [[w('Können [Sie]', 'mir helfen?'), '<b>Höfliche Anrede:</b> Sie, Ihnen und Ihr schreibst du groß.'], [w('heute [A]bend', 'am [M]ontag'), '<b>Nach „heute“ oder „am“:</b> groß'], [w('abend[s]', 'montag[s]'), '<b>Mit s am Ende:</b> klein']]);
  E('gk:4', 'Gehört ein Adjektiv fest zu einem Namen, schreibst du es groß.', '', () => [[w('das [R]ote Meer'), 'So heißt dieses Meer. „Rot“ gehört zum Namen.'], [w('der Lauterbach[er]', 'Strolch'), '<b>Ortswörter auf -er:</b> groß'], [w('die hess[isch]e', 'Küche'), '<b>Ortswörter auf -isch:</b> klein']]);
  E('gk:5', 'Bei manchen Wörtern kommt es auf den Satz an.', '', () => [[w('Ich habe [A]ngst.'), 'Was habe ich? Angst. Hier ist es ein Nomen: groß.'], [w('Mir ist [a]ngst.'), 'Wie ist mir? Angst. Hier ist es kein Nomen: klein.'], [w('am [b]esten', 'das [B]este'), 'Wie? Am besten. Was? Das Beste.']]);
  // ---------------- Inhaltsangabe
  const blatt = an => { const f = (y, h, z, i, s) => r(8, y, 124, h, an === i ? MARK : '#F2F2F7', 8) + t(70, y + 19, s, 14, an === i ? AK : T, 700) + Array.from({ length: z }, (_, k) => l(20, y + 30 + k * 10, k === z - 1 ? 84 : 120, y + 30 + k * 10, an === i ? AK : LI, 2.6)).join(''); return svg(140, 166, `<rect x="2" y="2" width="136" height="162" rx="8" style="fill:#fff;stroke:${T}" stroke-width="2"/>` + f(8, 36, 1, 0, 'Einleitung') + f(49, 68, 4, 1, 'Hauptteil') + f(122, 36, 1, 2, 'Schluss')); };
  E('ia:0', 'Eine Inhaltsangabe sagt kurz, worum es in einem Text geht. Sie hat drei Teile.', '', () => [[blatt(0), '<b>Einleitung:</b> Titel, Autor, Textsorte und Thema. Ein Satz reicht.'], [blatt(1), '<b>Hauptteil:</b> das Wichtigste der Reihe nach'], [blatt(2), '<b>Schluss:</b> wie es ausgeht oder was der Text zeigt']]);
  E('ia:1', 'Die Einleitung nennt vier Dinge in einem Satz.', 'breit', () => [[w('In der [Kurzgeschichte]'), '<b>Textsorte:</b> Was für ein Text ist es?'], [w('[„Die Wette“]'), '<b>Titel:</b> Er steht in Anführungszeichen.'], [w('von [Malte Ohlenberg]'), '<b>Autor:</b> Wer hat den Text geschrieben?'], [w('geht es um [einen Jungen]', '[ohne Handy].'), '<b>Thema:</b> Worum geht es?']]);
  E('ia:2', 'In den Hauptteil kommt nur, was die Handlung weiterbringt.', 'breit', () => [[w('Tim findet', 'seinen Nachbarn.'), '<b>Wichtig:</b> Ohne diesen Satz versteht man die Geschichte nicht.'], [w('<s>Die Nacht ist kalt.</s>'), '<b>Unwichtig:</b> Lass den Satz weg. Man versteht trotzdem alles.']]);
  E('ia:3', 'Schreibe im Präsens und bleibe sachlich.', 'breit', () => [[w('Lina [fand]', 'ein altes Rad.'), '<b>So steht es in der Geschichte:</b> Präteritum'], [w('Lina [findet]', 'ein altes Rad.'), '<b>So schreibst du es:</b> Präsens'], [w('<s>Das fand ich spannend.</s>'), 'Deine Meinung und wörtliche Rede gehören nicht hinein.']]);
  E('ia:4', 'Schreibe nicht ab. Sage es mit deinen eigenen Worten.', 'breit', () => [[w('[unter dem Bett],', '[im Schrank] und', '[hinter der Tür]'), '<b>Im Text:</b> Dort sucht Emma. Das sind viele einzelne Orte.'], [w('Emma sucht [überall].'), '<b>Deine Worte:</b> Ein Wort fasst alles zusammen.']]);
  E('ia:5', '', '', () => [[blatt(2), ''], [w('Präsens? ✓', 'Eigene Worte? ✓', 'Alles Wichtige? ✓'), '']]);
  // ---------------- Lesestrategien
  E('st:0', 'Überlege vor dem Lesen, worum es geht.', 'breit', () => [[w('„Die [Nacht]', 'im [Kaufhaus]“'), '<b>Überschrift:</b> Welche Wörter verraten etwas?'], [w('Wird jemand', 'eingesperrt?'), '<b>Vermutung:</b> Was könnte passieren?'], [w('Stimmt das?'), '<b>Beim Lesen:</b> Prüfe deine Vermutung.']]);
  E('st:1', 'Der Text selbst hilft dir bei schwierigen Wörtern.', 'breit', () => [[w('Der Eintritt ist [gratis].'), 'Dieses Wort kennst du nicht.'], [w('Niemand muss', '[etwas bezahlen].'), 'Der nächste Satz erklärt es.'], [w('Der Eintritt ist [kostenlos].'), 'Setze dein Wort ein. Passt es?']]);
  E('st:2', 'W-Fragen führen dich zum Wichtigen.', 'breit', () => [[w('[Wer?] [Was?]', '[Wann?] [Wo?]'), 'Stelle dem Text W-Fragen.'], [w('[In Lauterbach] brannte', '[eine Scheune].'), 'Markiere die Antworten.'], [w('<s>Der Rauch war grau.</s>'), 'Was keine Frage beantwortet, ist meistens unwichtig.']]);
  E('st:3', 'Sage das Wichtigste in einem Satz.', 'breit', () => [[w('<s>Es ist Sonntag.</s>'), 'Lass weg, was man nicht braucht.'], [w('[Lina] will backen', 'und nimmt [Salz].'), 'Was bleibt übrig?'], [w('Lina backt mit [Salz]', 'statt [Zucker].'), 'Verbinde es zu einem Satz.']]);
  // ---------------- Zeitformen
  E('zf:0', 'Das Präsens ist die Gegenwart.', 'breit', () => [[zeit([[.5, null, 'ich spiele']]), 'Es passiert jetzt, oder es ist immer so: Die Erde ist rund.'], [w('ich spiel[e]', 'du spiel[st]', 'sie spiel[t]'), 'Die Endung richtet sich nach der Person.']]);
  E('zf:1', 'Im Präteritum schreibst du Geschichten und Berichte.', 'breit', () => [[zeit([[.16, null, 'ich spielte']]), 'Es ist vorbei.'], [w('spielen → ich spiel[te]'), '<b>Regelmäßig:</b> Du hängst -te an.'], [w('gehen → ich g[i]ng'), '<b>Unregelmäßig:</b> Der Vokal ändert sich. Diese Formen lernst du auswendig.']]);
  E('zf:2', 'Mit dem Perfekt erzählst du mündlich, was passiert ist.', 'breit', () => [[zeit([[.2, null, 'ich habe gelesen']]), 'Es ist vorbei. So sagst du es, wenn du mit jemandem sprichst.'], [w('Ich [habe]', 'ein Buch [gelesen].'), 'Du brauchst zwei Teile: haben und das Partizip.'], [w('Ich [bin] nach', 'Hause [gelaufen].'), 'Bei Bewegungen nimmst du meistens sein.']]);
  E('zf:3', 'Das Plusquamperfekt sagt, was noch früher war.', 'breit', () => [[zeit([[.1, null, 'zuerst'], [.34, null, 'danach', 0]]), 'Zwei Dinge sind vorbei. Eins war früher.'], [w('Nachdem er', '[gegessen hatte],'), '<b>Zuerst:</b> Das ist Plusquamperfekt, mit hatte oder war.'], [w('[ging] er ins Kino.'), '<b>Danach:</b> Das ist Präteritum.']]);
  E('zf:4', 'Das Futur ist die Zukunft.', 'breit', () => [[zeit([[.82, null, 'er wird lesen']]), 'Es passiert erst noch.'], [w('Tom [wird] ein Buch [lesen].'), 'Du brauchst zwei Teile: werden und die Grundform.'], [w('Tom wird müde.'), '<b>Kein Futur:</b> Hier steht keine Grundform.']]);
  E('zf:5', 'Schau auf das Hilfsverb.', 'breit', () => [[w('Sie [hat] gewonnen.'), '<b>hat oder ist:</b> Perfekt'], [w('Sie [hatte] gewonnen.'), '<b>hatte oder war:</b> Plusquamperfekt'], [w('Sie [wird] gewinnen.'), '<b>wird mit Grundform:</b> Futur'], [w('Sie gewinnt. Sie gewann.'), '<b>Nur ein Verb:</b> Präsens oder Präteritum']]);
  // ---------------- Rechtschreibung
  E('rs:1', 'Ein langes i schreibst du meistens ie.', '', () => [[woerter(wort('Sp[ie]l', 2, true), wort('Br[ie]f', 2, true)), 'Das i klingt lang. Aber Vorsicht: Tiger schreibst du nur mit i.'], [woerter(wort('Za[h]l', 1, true), wort('Ja[h]r', 1, true)), 'Vor l, m, n und r steht oft ein h. Du hörst es nicht.'], [woerter(wort('Name', 1, true)), 'Nicht immer steht ein h. Diese Wörter musst du dir merken.']]);
  E('rs:2', 'Ob s, ss oder ß: Höre auf den Vokal und auf das s.', '', () => [[woerter(wort('Flu[ss]', 2)), '<b>Kurzer Vokal:</b> ss'], [woerter(wort('Fu[ß]', 1, true)), '<b>Langer Vokal, scharfes s:</b> ß. Auch nach au, ei und eu.'], [woerter(wort('Ho[s]e', 1, true)), '<b>Langer Vokal, weiches s:</b> s']]);
  E('rs:3', 'Suche ein verwandtes Wort mit a oder au.', '', () => [[w('H[a]nd', '→ H[ä]nde'), 'Hände kommt von Hand. Also schreibst du ä.'], [w('B[au]m', '→ B[äu]me'), 'Bäume kommt von Baum. Also schreibst du äu.'], [w('G[e]ld', 'h[eu]te'), 'Hier gibt es kein Wort mit a oder au. Also e und eu.']]);
  E('rs:4', 'Verlängere das Wort. Dann hörst du den richtigen Buchstaben.', '', () => [[w('Hun[?]'), 'Am Ende klingen d und t gleich.'], [w('Hun[d]e', '→ Hun[d]'), 'Viele Hunde: Jetzt hörst du das d.'], [w('Ber[g]e, Ber[g]', 'Kör[b]e, Kor[b]'), 'Genauso geht es bei g und k und bei b und p.']]);
  E('rs:5', 'Achte auf den Anfang des Wortes.', '', () => [[w('[ver]kaufen', '[vor]lesen'), 'Die Vorsilben ver- und vor- schreibst du immer mit v.'], [w('das [End]spiel'), 'Hat das Wort mit „Ende“ zu tun? Dann schreibst du end-.'], [w('[ent]decken'), 'Sonst schreibst du ent-.']]);

  // ================ Englisch ================
  E('ep:1', 'Bei he, she und it bekommt das Verb ein s.', '', () => [[person([0], 'I', 'play'), 'Bei I, you, we und they bleibt das Verb, wie es ist.'], [person([1], 'he, she, it', 'plays'), 'He, she, it: Das s muss mit.'], [w('Tom play[s]', 'football.'), 'Tom ist „he“. Also kommt ein s an das Verb.']]);
  const S = (k, kopf, x) => E(k, kopf, 'breit', () => x.map(([b, y]) => [w(...[].concat(b)), y]));
  S('ep:2', 'Für Nein nimmst du don’t oder doesn’t.', [['I | like | tea.', 'So heißt der Satz ohne Nein.'], ['I | [don’t] | like | tea.', 'Don’t steht vor dem Verb.'], ['Ben | [doesn’t] | like | tea.', 'Bei he, she und it nimmst du doesn’t. Das Verb hat dann kein s mehr.']]);
  S('ep:3', 'Fragen beginnen mit Do oder Does.', [['[Do] | you | play | football?', 'Do steht ganz vorn.'], ['[Does] | Mia | play | football?', 'Bei he, she und it nimmst du Does. Das Verb hat dann kein s.'], ['[Where] | does | Mia | live?', 'Ein Fragewort steht noch davor.']]);
  S('ep:4', '„have got“ heißt „haben“ oder „besitzen“.', [['I | [have got] | a bike.', 'So sagst du es bei I, you, we und they.'], ['Mia | [has got] | two cats.', 'Bei he, she und it nimmst du has got.'], ['[Has] | Tom | [got] | a dog?', 'In der Frage kommt has oder have nach vorn.']]);
  const haeuf = () => svg(360, 92, [['never', 0], ['sometimes', .35], ['often', .7], ['always', 1]].map(([s, v], i) => `<rect x="${12 + i * 88}" y="${60 - v * 50}" width="72" height="${v * 50 + 3}" rx="3" style="fill:${AK}"/>` + t(48 + i * 88, 82, s, 15, T, 700)).join('') + l(4, 63, 356, 63));
  E('ep:5', 'Diese Wörter sagen, wie oft etwas passiert.', 'breit', () => [[haeuf(), 'Von nie bis immer: never, sometimes, often, always'], [w('I | [often] | play | tennis.'), 'Das Wort steht vor dem Verb.'], [w('Tom | is | [never] | late.'), 'Bei am, is und are steht es dahinter.']]);
  E('ev:0', 'Was und were sind die Vergangenheit von am, is und are.', '', () => [[person([0], 'I, he, she, it', 'was'), 'I <b>was</b> at home. Eine Person: was'], [person([0, 1, 2], 'you, we, they', 'were'), 'We <b>were</b> late. Auch bei you nimmst du were, selbst wenn es nur eine Person ist.']]);
  E('ev:1', 'Bei regelmäßigen Verben hängst du -ed an.', 'breit', () => [[w('play → play[ed]'), 'Das ist bei allen Personen gleich: I played, he played, they played.'], [w('try → tr[ied]'), 'Nach einem Konsonanten wird aus y ein i.'], [w('stop → sto[pp]ed'), 'Nach einem kurzen Vokal wird der letzte Buchstabe oft verdoppelt.']]);
  E('ev:2', 'Viele wichtige Verben haben eine eigene Form.', 'breit', () => [[w('go → [went]'), 'Hier gibt es kein -ed. He went home.'], [w('see → [saw]&emsp;buy → [bought]'), 'Diese Formen lernst du auswendig.']]);
  S('ev:3', 'Für Nein nimmst du didn’t, bei allen Personen.', [['She | [went] | home.', 'So heißt der Satz ohne Nein.'], ['She | [didn’t] | go | home.', 'Die Vergangenheit steckt in didn’t. Deshalb steht das Verb in der Grundform.']]);
  S('ev:4', 'Fragen beginnen mit Did.', [['[Did] | you | see | the film?', 'Did steht vorn. Das Verb steht in der Grundform.'], ['[Where] | did | you | go?', 'Ein Fragewort steht noch davor.']]);
  E('ev:5', 'Achte auf die Signalwörter.', 'breit', () => [[zeit([[.02, .98, 'every day, usually']]), '<b>Simple present:</b> Es passiert immer wieder. Mia usually walks to school.'], [zeit([[.29, null, 'yesterday, last week, ago']]), '<b>Simple past:</b> Es ist vorbei. Yesterday she took the bus.']]);
  // ---------------- Present Progressive
  S('ei:0', 'Du brauchst am, is oder are und das Verb mit -ing.', [['Mia | [is] | …', 'Erster Teil: am, is oder are'], ['Mia | is | [reading.]', 'Zweiter Teil: das Verb mit -ing'], ['Mia | [is] | [reading.]', 'Beide Teile zusammen: Mia liest gerade.']]);
  S('ei:1', 'Vor -ing ändert sich manchmal etwas.', [['writ<s>e</s> → writ[ing]', 'Das stumme e fällt weg.'], ['swim → swi[mm]ing', 'Nach einem kurzen Vokal verdoppelst du.'], ['lie → l[y]ing', 'Aus ie wird y.']]);
  S('ei:2', 'not steht hinter am, is oder are.', [['Tom | is | playing.', 'So heißt der Satz ohne Nein.'], ['Tom | is | [not] | playing.', 'not steht direkt hinter is.'], ['Tom | [isn’t] | playing.', 'Die Kurzform benutzt man am häufigsten.']]);
  S('ei:3', 'Am, Is oder Are steht vorn.', [['You | [are] | reading.', 'Aussagesatz'], ['[Are] | you | reading?', 'Frage'], ['[What] | are | you | reading?', 'Ein Fragewort steht davor.'], ['Yes, I [am].', 'Kurzantwort']]);
  E('ei:4', 'Immer wieder oder gerade jetzt?', 'breit', () => [[zeit([[.06, null, ''], [.2, null, ''], [.35, null, 'every day'], [.65, null, ''], [.8, null, '']]), 'Simple present'], [zeit([[.5, null, 'now']]), 'Present progressive'], [w('I [know] the answer.'), 'Gedanken und Gefühle']]);
  // ---------------- Past Progressive
  S('ew:1', 'Auch hier hilft dir was oder were.', [['Ben | was | sleeping.', 'Aussagesatz'], ['Ben | [wasn’t] | sleeping.', 'Verneinung'], ['[Was] | Ben | sleeping?', 'Frage']]);
  E('ew:2', 'Die lange Handlung läuft, die kurze kommt dazu.', 'breit', () => [[zeit([[.06, .42, 'I was sleeping']]), 'past progressive'], [zeit([[.06, .42, '', 0], [.27, null, 'The phone rang']]), 'simple past'], [w('I [was sleeping]', 'when the phone [rang].'), 'zusammen']]);
  // ---------------- Present Perfect
  S('er:0', 'Du brauchst have oder has und die dritte Form.', [['Tom | [has] | …', 'Erster Teil'], ['Tom | has | [cleaned] | …', 'Zweiter Teil'], ['Tom | [has cleaned] | the kitchen.', 'Zusammen']]);
  S('er:1', 'Jedes Verb hat drei Formen.', [['play – played – [played]', 'regelmäßig'], ['see – saw – [seen]', 'drei verschiedene'], ['buy – bought – [bought]', 'zwei gleiche']]);
  S('er:2', 'Have und has helfen dir bei Nein und Fragen.', [['Tom | [has] | eaten.', 'Aussagesatz'], ['Tom | [hasn’t] | eaten | [yet.]', 'Verneinung'], ['[Has] | Tom | eaten | [yet?]', 'Frage']]);
  E('er:3', 'Diese Wörter gehören zum present perfect.', 'breit', () => [[w('Have you [ever] been', 'to London?', 'No, [never].'), 'ever, never'], [w('The bus has [just] left.', 'I have [already] eaten.'), 'just, already'], [w('I haven’t eaten [yet].'), 'yet']]);
  E('er:4', 'since: ab wann? for: wie lange?', 'breit', () => [[zeit([[.16, null, 'since Monday']]), 'Zeitpunkt'], [zeit([[.16, .5, 'for three days']]), 'Dauer'], [w('I [have lived] here', '[since] 2019.'), 'present perfect']]);
  E('er:5', 'Nennst du eine Zeit?', 'breit', () => [[zeit([[.25, null, 'yesterday']]), 'simple past'], [zeit([[.25, null, '?', 0], [.5, null, 'my key!']]), 'present perfect'], [zeit([[.1, .5, 'for years']]), 'present perfect']]);
  // ---------------- Past Perfect
  S('eq:1', 'Auch hier hilft dir had.', [['Tom | had | eaten.', 'Aussagesatz'], ['Tom | [hadn’t] | eaten.', 'Verneinung'], ['[Had] | Tom | eaten?', 'Frage']]);
  E('eq:2', 'Was war zuerst?', 'breit', () => [[zeit([[.1, null, 'had eaten']]), 'past perfect'], [zeit([[.1, null, '', 0], [.34, null, 'went home']]), 'simple past'], [w('[After] Tom had eaten,', 'he went home.'), 'after']]);
  // ---------------- Future
  S('eu:0', 'Du brauchst drei Teile.', [['Tom | [is] | …', 'am, is oder are'], ['Tom | is | [going to] | …', 'going to'], ['Tom | is | going to | [play.]', 'Grundform']]);
  S('eu:1', 'Verneinung und Frage gehen mit am, is oder are.', [['Tom | is | going to | play.', 'Aussagesatz'], ['Tom | [isn’t] | going to | play.', 'Verneinung'], ['[Is] | Tom | going to | play?', 'Frage']]);
  S('eu:2', 'will und Grundform, für alle Personen gleich', [['Mia | [will] | win.', 'Aussagesatz'], ['Ben | [won’t] | be late.', 'Verneinung'], ['[Will] | you | help me?', 'Frage']]);
  E('eu:3', 'Geplant, vermutet oder spontan?', 'breit', () => [[w('I [am going to]', 'visit my aunt.'), 'Plan'], [w('I think it [will] rain.'), 'Vermutung'], [w('Wait, I [will] help you.'), 'spontan']]);
  // Zeitpunkt mit „gestern um acht“: mitten in der Handlung
  E('ew:0', 'Du brauchst was oder were und das Verb mit -ing.', 'breit', () => [[w('Mia | [was] | …'), ''], [w('Mia | was | [reading.]'), ''], [zeit([[.1, .42, 'was reading'], [.26, null, '', 0]]), '']]);
  E('eq:0', 'Du brauchst had und die dritte Form.', 'breit', () => [[w('Tom | [had] | …'), ''], [w('Tom | had | [eaten.]'), ''], [zeit([[.1, null, 'eaten'], [.37, null, 'came home', 0]]), '']]);
  // ================ Englisch: Wortarten ================
  const saeulen = xs => svg(300, 132, xs.map(([h, s], i) => `<rect x="${18 + i * 94}" y="${104 - h}" width="76" height="${h}" rx="6" style="fill:${i === xs.length - 1 ? AK : 'var(--ak-mark)'}"/>` + t(56 + i * 94, 125, s, 16, T, 700)).join('') + l(8, 105, 292, 105)), ort = n => BT_ORT(n);
  const paar = (k, kopf, x) => E(k, kopf, 'breit', () => x.map(b => [Array.isArray(b) ? w(...b) : b.startsWith('@') ? ort(b.slice(1)) + w(`[${b.slice(1)}]` + ({ into: ' the box', through: ' the tunnel', across: ' the street', past: ' the box', under: ' the table', between: ' the boxes' }[b.slice(1)] || ' the box')) : w(b), '']));
  paar('na:0', 'Meistens hängst du ein s an.', ['box → box[es]', 'baby → bab[ies]', 'toy → toy[s]']);
  paar('na:1', 'Manche Wörter haben eine eigene Form.', ['foot → [feet]', 'knife → kni[ves]', ['sheep → [sheep]', 'child → [children]']]);
  paar('na:2', 'Es zählt, was du hörst.', ['[a] banana', '[an] apple', ['[an] hour', '[a] uniform']]);
  paar('na:3', 'Wann brauchst du einen Artikel?', ['Close [the] door.', 'I like films.', 'My mum is [a] nurse.']);
  paar('na:4', 'Wem gehört das?', ['Tom[’s] bag', 'my parents[’] room', 'a cup [of] tea']);
  paar('pn:0', 'Ein Pronomen steht für ein Nomen.', [['Tom → [he]', 'Mia → [she]'], 'the ball → [it]', ['Tom and Mia → [they]', 'Mia and I → [we]']]);
  paar('pn:1', 'Es gibt zwei Formen.', ['[He] helps.', 'I help [him].', 'Wait for [me]!']);
  paar('pn:2', 'Wem gehört das?', ['This is [my] bag.', ['Tom: [his] bag', 'Mia: [her] bag'], 'This bag is [mine].']);
  paar('pn:3', 'Nah oder weit weg? Eins oder mehrere?', [['[this] book', '[these] books'], ['[that] book', '[those] books']]);
  paar('pn:4', 'Sich selbst oder gegenseitig?', ['I hurt my[self].', 'They hurt them[selves].', ['They help', '[each other].']]);
  paar('mg:0', 'Kannst du es zählen?', ['one egg, [two eggs]', 'milk, <s>two milks</s>', 'homework, <s>homeworks</s>']);
  paar('mg:1', 'Viel oder viele?', ['How [many] eggs?', 'How [much] milk?', [ '[a lot of] eggs', '[a lot of] milk']]);
  paar('mg:2', 'Aussage, Nein oder Frage?', ['We have got [some] milk.', ['We haven’t got [any] milk.', 'Have you got [any] eggs?'], ['Would you like', '[some] tea?']]);
  paar('mg:3', 'Ein paar oder ein bisschen?', ['[a few] eggs', '[a little] milk']);
  paar('mg:4', 'Zwei Teile, ein Wort', [['some[body]', 'some[thing]', 'some[where]'], ['[Some]body is here.', 'I can’t see [any]body.'], ['[No]body knows.', '[Every]body knows.']]);
  paar('mg:5', 'Ein Ding oder mehrere?', ['The red [one].', 'The blue [ones].']);
  E('sv:0', 'Kurze Adjektive bekommen -er und -est.', 'breit', () => [[saeulen([[34, 'old'], [60, 'older'], [90, 'oldest']]), ''], [w('big → bi[gg]er'), ''], [w('easy → eas[i]er'), '']]);
  paar('sv:1', 'Lange Adjektive bleiben gleich.', [['[more]', 'interesting'], ['the [most]', 'interesting'], ['fa-mous, bor-ing,', 'in-ter-est-ing']]);
  paar('sv:2', 'Eigene Formen', [['good → [better]', '→ the [best]'], ['bad → [worse]', '→ the [worst]'], ['much → [more]', '→ the [most]']]);
  paar('sv:3', 'Verschieden oder gleich?', ['tall[er than] Mia', '[as] tall [as] Tom', ['[not] as tall', 'as Tom']]);
  paar('sv:4', 'Wie ist es? Wie tut es jemand?', ['a [slow] bus', 'He walks slow[ly].', ['good → [well]', 'fast → [fast]']]);
  paar('pp:0', 'Wo ist es?', ['@in', '@on', '@under', '[at] the bus stop']);
  paar('pp:1', 'Wo genau?', ['@behind', '@in front of', '@between']);
  paar('pp:2', 'Wohin geht es?', ['@into', '@through', '@across', '@past']);
  paar('pp:3', 'Uhrzeit, Tag oder Monat?', ['[at] six o’clock', '[on] Monday', ['[in] May', '[in] summer']]);
  paar('pp:4', 'Vorher, nachher, bis', [['[before] dinner', '[after] dinner'], '[until] eight', '[during] the film']);
  paar('pp:5', 'Immer zusammen', [['listen [to]', 'look [at]', 'wait [for]'], ['good [at]', 'afraid [of]', 'interested [in]']]);
  // ================ Englisch: Sätze ================
  paar('sb:0', 'Die Reihenfolge ist fest.', ['[Tom] plays football.', ['football', '[in the park]', '[on Sundays]'], ['Yesterday', '[I] went home.']]);
  paar('sb:1', 'Eins oder mehrere?', ['[There is] a dog.', '[There are] two cats.', ['[Is there] a bank?', 'There [isn’t] a bank.']]);
  paar('sb:2', 'Ohne Person, gleich mit dem Verb', ['[Close] the door.', '[Don’t] run!', '[Let’s] play a game!']);
  paar('fg:0', 'Womit beginnt die Frage?', ['[Do] you like pizza?', '[Are] you tired?', '[Have] you got a dog?']);
  paar('fg:1', 'Das zweite Wort macht es genau.', [['How [many] books?', 'How [much] money?'], ['How [long]?', 'How [often]?'], '[Whose] bag is this?']);
  paar('fg:2', 'Was kommt nach who?', ['Who [called] Tom?', 'Who [did] Tom call?']);
  paar('fg:3', 'Der Bauplan für Fragen', ['[When] …?', 'When [does Tom] …?', ['When does Tom', '[play tennis]?']]);
  paar('fg:4', 'Der Anhang dreht sich um.', ['It [is] cold, [isn’t it]?', ['You like pizza,', '[don’t you]?'], ['Tom can swim,', 'can’t [he]?']]);
  paar('mv:0', 'Nie mit s, nie mit to', [['I [can], she [can]', '<s>she cans</s>'], 'A fish [can’t] walk.', 'She can [swim].']);
  paar('mv:1', 'Drei Wörter, drei Bedeutungen', ['You [must] stop.', 'You [mustn’t] smoke.', 'You [needn’t] pay.']);
  paar('mv:2', 'Guter Rat', [['You [should] go to', 'bed earlier.'], ['You [shouldn’t]', 'drink coffee.']]);
  paar('mv:3', 'Wie sicher bist du?', ['He [might] be ill.', 'She [must] be rich.', 'That [can’t] be Ben.']);
  paar('mv:4', 'Im Alltag statt must', ['I [have to] go.', 'Tom [has to] help.', ['He [doesn’t have to]', 'cook.']]);
  paar('mv:5', 'Früher und später', [['can → [be able to]', 'must → [have to]', 'may → [be allowed to]'], ['I will [be able to]', 'swim soon.'], ['I [could] swim.', 'I [had to] help.']]);
  paar('bw:0', 'Drei kleine Wörter', ['bread [and] milk', 'small, [but] strong', 'tea [or] coffee']);
  paar('bw:1', 'Grund oder Folge?', [['I went to bed', '[because] I was tired.'], ['I was tired,', '[so] I went to bed.']]);
  paar('bw:2', 'Trotzdem!', ['[although] it was raining', 'We played outside.', ['[Although] it was raining,', 'we played outside.']]);
  paar('bw:3', 'Wann passiert es?', ['[while] I was reading', ['[until] I come back', '[since] we were five'], ['[when] I came home', '[as soon as] I know']]);
  paar('bw:4', 'So hängt dein Text zusammen.', [['[First] …', '[Then] …', '[Finally] …'], ['[However], …', '[Therefore], …'], ['[for example]', '[Besides], …']]);
  paar('ic:0', 'Es kann passieren.', ['If it [rains], …', '… we [will stay] at home.', ['If it rains[,]', 'we will stay at home.']]);
  paar('ic:1', 'Es ist nur vorgestellt.', ['If I [had] more time, …', '… I [would visit] you.', ['I would', '→ [I’d] visit you.']]);
  paar('ic:2', 'Es ist vorbei.', ['If I [had studied], …', ['… I [would have got]', 'a good mark.']]);
  paar('ic:3', 'Schau auf die Folge.', ['I [will] help.', 'I [would] help.', 'I [would have] helped.']);
  paar('rl:0', 'Mensch oder Ding?', [['the girl', '[who] lives next door'], ['the book', '[which] is on the table'], ['The girl [who lives here]', 'is my friend.']]);
  paar('rl:1', 'Dessen oder wo?', ['the boy [whose] bike is red', 'the shop [where] I work']);
  paar('rl:2', 'Aus zwei wird eins.', [['This is the boy.', '[He] helped me.'], ['This is the boy', '[who] helped me.'], '<s>who he helped me</s>']);
  paar('rl:3', 'Was steht danach?', [['the film [that I] saw', '→ the film I saw'], 'the man [who helped] us']);
  paar('ir:0', 'Wer ist mit I gemeint?', ['I → [he], [she]', ['Tom: my → [his]', 'Mia: my → [her]'], 'I like → he like[s]']);
  paar('ir:1', 'Alles einen Schritt zurück', ['need → [needed]', ['am → [was]', 'will → [would]', 'can → [could]'], ['saw → [had seen]', 'have seen → [had seen]']]);
  paar('ir:2', 'Später stimmt es nicht mehr.', [['today → [that day]', 'tonight → [that night]'], ['tomorrow → [the next day]', 'yesterday → [the day before]'], ['here → [there]', 'now → [then]']]);
  paar('ir:3', 'Steht eine Person dahinter?', ['He [told me] that …', 'He [said] that …']);
  paar('ir:4', 'Aus der Frage wird ein Satz.', [['She asked me', '[where I lived].'], ['<s>where did I live</s>'], ['He asked me', '[if] I was tired.']]);
  paar('ir:5', 'Tu es oder tu es nicht', [['She told me', '[to close] the door.'], ['He told me', '[not to run].']]);
  paar('pa:0', 'Was wird gemacht?', ['English [is spoken] here.', 'The windows [are cleaned].']);
  paar('pa:1', 'Was wurde gemacht?', [['The house [was built]', 'in 1990.'], ['The eggs', '[were collected].'], ['collect → [collected]', 'build → [built]']]);
  paar('pa:2', 'Wer steht vorn?', ['[Mia] fed the dog.', '[The dog] was fed.', 'The dog was fed [by Mia].']);
  paar('pa:3', 'Was muss gemacht werden?', ['must [be] …', ['The bike must', '[be repaired].']]);
  paar('gi:0', 'Das erste Verb entscheidet.', ['I [enjoy] read[ing].', ['He has [stopped]', 'smok[ing].']]);
  paar('gi:1', 'Wünsche und Pläne', ['I [want to] go home.', 'She [plans to] travel.', ['I [would like to]', 'play chess.']]);
  paar('gi:2', 'Nach der Präposition', ['good [at] draw[ing]', ['tired [of] wait[ing]', 'interested [in] cook[ing]']]);
  paar('gi:3', 'Aus dem Verb wird ein Nomen.', ['[Swimming] is fun.', ['[Swimming] in the sea', 'is fun.'], ['Cooking [takes] time.']]);
  paar('gi:4', 'Zuerst kommt die Person.', ['I want [you] …', '… [to help] me.', ['Mum would like', '[him to cook].']]);
  // ================ Englisch: Gespräche und Schreiben ================
  paar('ke:0', 'Frage und Antwort gehören zusammen.', [['How are you?', '[I’m fine, thanks.]'], ['Thank you!', '[You’re welcome.]'], ['Nice to meet you.', '[Nice to meet you, too.]']]);
  paar('ke:1', 'Fragen und antworten', [['[Where] are you from?', 'I’m from Germany.'], ['[How old] are you?', 'I’m eleven.'], 'And [you]?']);
  paar('ke:2', 'Höfliche Wörter', ['[Excuse me], please.', 'I’m [sorry].', ['[Could you] help me,', '[please]?']]);
  paar('ek:0', 'So kaufst du ein.', [['I’m [looking for]', 'a jacket.'], ['[How much] is it?', '[How much] are they?'], 'I’ll [take] it.']);
  paar('ek:1', 'Erst Pfund, dann Pence', ['£3 → three [pounds]', ['£3.50', '→ three pounds [fifty]'], ['13 → thir[teen]', '30 → thir[ty]']]);
  paar('ek:2', 'So läuft es ab.', ['Are you ready to [order]?', ['[I’d like] the soup,', 'please.'], ['Can I have', '[the bill], please?']]);
  paar('wb:0', 'Wohin?', [['Turn [left].', 'Turn [right].'], 'Go [straight on].', 'It’s [on the right].']);
  E('wb:1', 'Du bist der rote Punkt.', 'breit', () => [[BT_PLAN(), ''], [w('[first] left → bank'), ''], [w('[second] right → hotel'), '']]);
  paar('wb:2', 'So fragst du.', ['[Excuse me], …', ['How do I [get to]', 'the station?'], ['[Thank you]', 'for your help!']]);
  paar('tf:0', 'Am Telefon', ['Hello, [this is] Mia.', ['Can I [speak to] Tom,', 'please?'], ['Can I leave', 'a [message]?']]);
  paar('tf:1', 'Ruhig und kurz antworten', [['[Police]', '[Fire brigade]', '[Ambulance]'], ['There has been', 'an [accident].'], ['I’m [in Park Street],', 'near the school.']]);
  paar('tf:2', 'Was fehlt dir?', ['[I’ve got] a headache.', 'My knee [hurts].', ['How long?', '[For] two days.']]);
  paar('vb:0', 'Vorschlagen und antworten', [['[Shall we] go', 'to the cinema?'], '[Good idea!]', '[Sorry, I can’t.]']);
  E('vb:1', 'Vor oder nach der vollen Stunde?', 'breit', () => [[BT_UHR({ h: 3, m: 10 }) + w('ten [past] three'), ''], [BT_UHR({ h: 3, m: 30 }) + w('[half past] three'), ''], [BT_UHR({ h: 3, m: 50 }) + w('ten [to] four'), '']]);
  paar('vb:2', 'Der Ablauf', [['Are you [free]', 'on Saturday?'], ['[Let’s] go', 'to the cinema!'], ['[What time]', 'shall we meet?']]);
  paar('em:0', 'An wen schreibst du?', [['[Hi] Tom, …', '[Love], Mia'], ['[Dear] Mrs Hill, …', '[Yours sincerely],'], 'Dear [Sir or Madam],']);
  paar('em:1', 'Der richtige Ton', [['What’s up?', 'Write back soon!'], ['I [look forward to]', 'hearing from you.'], '[Could you please] …']);
  paar('em:2', 'Fünf Teile', [['Hi Tom,', '[Thanks for your email!]'], ['[Last week I went]', '[to London.] …'], ['[Write back soon!]', '[Love, Mia]']]);
  paar('bb:0', 'Wo siehst du etwas?', [['at the [top]', 'at the [bottom]'], ['on the [left], on the [right]', 'in the [middle]'], ['in the top left', '[corner]']]);
  paar('bb:1', 'Es passiert gerade.', ['A boy [is reading].', ['Two people [are painting]', 'a wall.'], '[There is] a tree.']);
  paar('bb:2', 'Dein Eindruck', ['She [looks] happy.', '[Maybe] they are friends.', ['in the [foreground]', 'in the [background]']]);
  paar('be:0', 'Fünf Fragen', [['[Who]? a young man', '[What]? an accident'], ['[When]? last night', '[Where]? in Park Street'], '[Why]? because …']);
  paar('be:1', 'Sachlich und der Reihe nach', [['[Yesterday] there was', 'an accident.'], ['[First] …, [Then] …,', '[Finally] …'], 'A car [crashed] into a wall.']);
  paar('bg:0', 'Die Teile eines CV', ['[Personal details]', ['[Education]', '[Work experience]'], ['[Skills]', '[Interests]']]);
  paar('bg:1', 'Drei wichtige Sätze', [['I would like to', '[apply for] the job.'], 'I am [reliable].', ['I [look forward to]', 'hearing from you.']]);
  paar('bg:2', 'Gut vorbereitet', [['What are your', '[strengths]?'], ['I’m reliable', 'and friendly.'], ['What are', 'the [working hours]?']]);
  paar('mk:0', 'Was denkst du?', [['[I think that] …', '[In my opinion] …'], 'I [agree] with you.', ['I [don’t agree].', '<s>I’m not agree.</s>']]);
  paar('mk:1', 'Zwei Seiten', ['[On the one hand], …', '[On the other hand], …', '[In my opinion], …']);
  paar('zu:0', 'Nur das Wichtigste', [['Tom finds a dog', 'and takes it home.'], '<s>The dog is brown.</s>', '<s>I like the dog.</s>']);
  paar('zu:1', 'Immer im simple present', [['The text [is about]', 'a boy.'], 'Tom [finds] a dog.', 'he find[s], she take[s]']);
  // Lesen, Hören, Bus und Bahn, weitere Zeitformen, Partizipien
  paar('sk:0', 'Wenige Wörter', ['[NO] ENTRY', 'STAFF [ONLY]', '[PLEASE] RING']);
  paar('sk:1', 'Erst die Frage, dann der Text', ['[When] …?', ['[When]', '→ at six, on Monday'], ['[Why]', '→ because …']]);
  paar('sk:2', 'Gezielt suchen', [['[How much]', '→ £3'], ['6 [pm]', '→ 18 Uhr'], '[only], [until], [free]']);
  paar('tx:0', 'Erst alles lesen', ['[Who?] [Where?]', 'She took her <s>…</s> bag.', '[Why] did she …?']);
  paar('tx:1', 'Andere Worte, gleiche Bedeutung', [['[How old]', 'is the castle?'], ['The castle is', '[900 years old].'], ['[expensive] →', 'It costs [a lot].']]);
  paar('tx:2', 'Was nicht dasteht', ['She [smiled].', ['His hands', 'were [shaking].'], '[Why] did he do that?']);
  paar('tx:3', 'Gründe und Folgen', ['[because] they were safe', '[so] it was dark', '[but] it is wrong']);
  paar('lt:0', 'Mit Plan lesen', [['Lesen,', 'ohne anzuhalten'], ['[Who?] [Where?]', '[What happened?]'], ['Frage 1 → oben', 'Frage 4 → unten']]);
  paar('lt:1', 'Überfliegen und suchen', [['[skimming]', '→ Worum geht es?'], ['[scanning]', '→ 1954'], ['Die Stelle', '[genau] lesen']]);
  paar('lt:2', 'Passt das zum Text?', [['[True]', 'Der Text sagt es.'], ['[False]', 'Er sagt es anders.'], ['[Not in the text]', 'Er sagt dazu nichts.']]);
  paar('du:0', 'Das Wichtige heraushören', ['[Which] platform?', 'Platform [six]', ['platform six,', '[not] platform four']]);
  paar('du:1', 'Name, Grund, Bitte', ['Hi Tom, it’s [Mia].', ['I’m calling', '[because] …'], 'Please [call me back].']);
  paar('hg:0', 'Wer will was?', [['[menu]', '→ restaurant'], ['[I’d like]', 'a cup of tea.'], 'OK, [let’s] do that.']);
  paar('hg:1', 'Nach but wird es wichtig', [['[Worum]', 'geht es?'], ['I’d love to,', '[but] I can’t.'], ['Noch einmal hören', 'und prüfen']]);
  paar('hb:0', 'Der Reihe nach', ['[First] … [Then] …', '[But] …', '[In the end] …']);
  paar('hb:1', 'Daran hältst du dich fest', ['in [1904], in [Germany]', ['[because] …', '[so] …'], ['Wort verpasst?', 'Weiter zuhören!']]);
  paar('bz:0', 'Ein Wort macht den Unterschied', [['[single] →', '[return] ⇄'], ['get [on]: einsteigen', 'get [off]: aussteigen'], ['[platform] 3', '10 minutes [delay]']]);
  paar('bz:1', 'Departures', ['10:15 [Leeds]', ['[10:15] Leeds', '[platform 3]'], ['10 minutes [late]', '→ 10:25']]);
  paar('bz:2', 'So läuft das Gespräch', [['A ticket [to] York,', 'please.'], '[Single] or [return]?', ['Do I have', 'to [change]?']]);
  paar('wf:0', 'Es dauert noch an', ['I [have been] wait[ing].', ['I have been reading', '[for two hours].'], ['I [have read]', 'fifty pages.']]);
  paar('wf:1', 'Mitten in der Zukunft', ['I [will be] ly[ing]', ['[This time tomorrow]', 'I will be lying …'], 'he / she [will be]']);
  paar('wf:2', 'Bis dahin fertig', ['I [will have] finish[ed].', '[By] Friday', 'he / she [will have]']);
  paar('wf:3', 'Früher war es anders', [['I [used to] live', 'in Fulda.'], ['I didn’t [use to]', 'like cheese.'], ['[Did] you [use to]', 'play football?']]);
  paar('pz:0', 'Selbst tun oder gemacht werden?', [['the girl', 'stand[ing] there'], ['the car', '[stolen] yesterday'], ['tut es: [-ing]', 'geschieht: [3. Form]']]);
  paar('pz:1', 'Ein Satzteil wird kürzer', [['<s>While she was</s>', '[Walking] home, …'], ['<s>After he had</s>', '[Having eaten], …'], ['[Walking] home,', '[she] met Tom.']]);
  paar('pz:2', 'Die Reihenfolge entscheidet', [['I have [my hair] cut.', '→ beim Friseur'], ['I have cut [my hair].', '→ selbst'], ['He [had] his bike', 'repaired.']]);
})();
