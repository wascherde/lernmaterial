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
})();
