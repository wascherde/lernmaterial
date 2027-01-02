/* Basistraining – Deutsch: Zeitformen (zf) und Rechtschreibung (rs).
 * Umfang nach den hessischen Lehrplänen Deutsch Haupt- und Realschule: Tempusformen und ihr Gebrauch (Präsens und Perfekt ab 5, Präteritum und Plusquamperfekt 6, Futur 6/7),
 * Dehnung und Schärfung, Wörter verlängern und ableiten (5), Vorsilben und Anlaute v/f (7). das/dass wird ein eigenes Thema.
 * Alle Sätze sind neu geschrieben. Zeitformen: aus VERB entstehen Sätze in jeder Zeitform. Rechtschreibung: *richtig|falsch|falsch* im Satz.
 * Prüfen: pruefe_sprache.js
 */
(function (global) {
  'use strict';
  const { bauThema } = global.BT_BAU;
  const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1)), Z = xs => xs[R(0, xs.length - 1)], halb = (p = .5) => Math.random() < p;
  const mix = xs => { const a = xs.slice(); for (let i = a.length - 1; i > 0; i--) { const j = R(0, i); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const topf = xs => { let rest = []; return () => { if (!rest.length) rest = mix(xs); return rest.pop(); }; };
  const on = (auf, x) => ({ op: 'on', t: '?', a: 0, b: 0, auf, ...x });
  const W = (auf, xs, text) => { const u = [...new Set(xs)], o = mix(u); return on(auf, { wahl: o.map(n => ({ n })), l: o.indexOf(xs[0]), ...(text ? { text } : {}), key: JSON.stringify([auf, u, text]) }); };   // die erste Antwort ist richtig
  const T = (auf, text, wort) => on(auf, { text, wort, l: wort, key: text });
  const gr = s => s[0].toUpperCase() + s.slice(1);

  // ============================================================ Zeitformen
  // Grundform|er im Präsens|er im Präteritum|Partizip|haben oder sein|Rest|regelmäßig (r) oder nicht|du im Präsens
  const VERB = `spielen|spielt|spielte|gespielt|h|Fußball|r|spielst
kochen|kocht|kochte|gekocht|h|eine Suppe|r|kochst
putzen|putzt|putzte|geputzt|h|das Fahrrad|r|putzt
kaufen|kauft|kaufte|gekauft|h|ein Geschenk|r|kaufst
lernen|lernt|lernte|gelernt|h|neue Wörter|r|lernst
reparieren|repariert|reparierte|repariert|h|die Lampe|r|reparierst
suchen|sucht|suchte|gesucht|h|den Schlüssel|r|suchst
malen|malt|malte|gemalt|h|ein Bild|r|malst
hören|hört|hörte|gehört|h|laute Musik|r|hörst
öffnen|öffnet|öffnete|geöffnet|h|das Fenster|r|öffnest
besuchen|besucht|besuchte|besucht|h|die Großeltern|r|besuchst
bezahlen|bezahlt|bezahlte|bezahlt|h|die Rechnung|r|bezahlst
warten|wartet|wartete|gewartet|h|auf den Bus|r|wartest
wandern|wandert|wanderte|gewandert|s|auf den Hoherodskopf|r|wanderst
klettern|klettert|kletterte|geklettert|s|auf den Baum|r|kletterst
gehen|geht|ging|gegangen|s|ins Kino|u|gehst
fahren|fährt|fuhr|gefahren|s|mit dem Bus nach Fulda|u|fährst
kommen|kommt|kam|gekommen|s|zu spät|u|kommst
laufen|läuft|lief|gelaufen|s|zum Bahnhof|u|läufst
fliegen|fliegt|flog|geflogen|s|nach Spanien|u|fliegst
fallen|fällt|fiel|gefallen|s|in den Schnee|u|fällst
bleiben|bleibt|blieb|geblieben|s|zu Hause|u|bleibst
lesen|liest|las|gelesen|h|ein Buch|u|liest
schreiben|schreibt|schrieb|geschrieben|h|einen Brief|u|schreibst
essen|isst|aß|gegessen|h|einen Apfel|u|isst
trinken|trinkt|trank|getrunken|h|ein Glas Wasser|u|trinkst
finden|findet|fand|gefunden|h|eine Münze|u|findest
nehmen|nimmt|nahm|genommen|h|den ersten Zug|u|nimmst
sehen|sieht|sah|gesehen|h|einen Fuchs|u|siehst
helfen|hilft|half|geholfen|h|der Nachbarin|u|hilfst
singen|singt|sang|gesungen|h|ein Lied|u|singst
werfen|wirft|warf|geworfen|h|den Ball ins Tor|u|wirfst
schlafen|schläft|schlief|geschlafen|h|bis zehn Uhr|u|schläfst
tragen|trägt|trug|getragen|h|den schweren Koffer|u|trägst
sprechen|spricht|sprach|gesprochen|h|mit der Lehrerin|u|sprichst
treffen|trifft|traf|getroffen|h|alte Freunde|u|triffst
vergessen|vergisst|vergaß|vergessen|h|den Rucksack|u|vergisst
gewinnen|gewinnt|gewann|gewonnen|h|das Spiel|u|gewinnst
schwimmen|schwimmt|schwamm|geschwommen|s|ans andere Ufer|u|schwimmst
bringen|bringt|brachte|gebracht|h|das Paket zur Post|u|bringst
denken|denkt|dachte|gedacht|h|an den Urlaub|u|denkst`.split('\n').map(z => { const [inf, er, prt, part, hs, rest, art, du] = z.split('|'); return { inf, er, prt, part, sein: hs === 's', rest, reg: art === 'r', du }; });
  const REG = VERB.filter(v => v.reg), UNR = VERB.filter(v => !v.reg);
  // Personen: [Name, Form 1 = ich, 2 = du, 3 = er/sie, 6 = Mehrzahl, Fürwort im Nebensatz]
  const WER = [['ich', 1, 'ich'], ['du', 2, 'du'], ['wir', 6, 'wir'], ['Tom', 3, 'er'], ['Mia', 3, 'sie'], ['mein Bruder', 3, 'er'], ['meine Schwester', 3, 'sie'], ['Can', 3, 'er'], ['Elif', 3, 'sie'], ['die Kinder', 6, 'sie'], ['meine Freunde', 6, 'sie'], ['Tom und Mia', 6, 'sie'], ['unsere Nachbarin', 3, 'sie']];
  const OHNEDU = WER.filter(w => w[1] !== 2);
  const wie = (w, a) => a[{ 1: 0, 2: 1, 3: 2, 6: 3 }[w[1]]];
  const praes = (v, w) => wie(w, [v.inf.replace(/e?n$/, 'e'), v.du, v.er, v.inf]);
  const praet = (v, w) => { const e = v.prt.endsWith('e'); return wie(w, [v.prt, null, v.prt, e ? v.prt + 'n' : v.prt + 'en']); };
  const hat = w => wie(w, ['habe', 'hast', 'hat', 'haben']), ist = w => wie(w, ['bin', 'bist', 'ist', 'sind']), hatte = w => wie(w, ['hatte', 'hattest', 'hatte', 'hatten']), war = w => wie(w, ['war', 'warst', 'war', 'waren']), wird = w => wie(w, ['werde', 'wirst', 'wird', 'werden']), wurde = w => wie(w, ['wurde', 'wurdest', 'wurde', 'wurden']);
  const F = {   // ganzer Satz in jeder Zeitform
    'Präsens': (v, w) => `${gr(w[0])} ${praes(v, w)} ${v.rest}.`, 'Präteritum': (v, w) => `${gr(w[0])} ${praet(v, w)} ${v.rest}.`, 'Perfekt': (v, w) => `${gr(w[0])} ${v.sein ? ist(w) : hat(w)} ${v.rest} ${v.part}.`,
    'Plusquamperfekt': (v, w) => `${gr(w[0])} ${v.sein ? war(w) : hatte(w)} ${v.rest} ${v.part}.`, 'Futur': (v, w) => `${gr(w[0])} ${wird(w)} ${v.rest} ${v.inf}.` };
  const ALLE = Object.keys(F);
  const welcher = zeit => { const w = Z(OHNEDU), v = Z(VERB), naehe = { 'Präteritum': ['Präsens', 'Perfekt', 'Plusquamperfekt'], 'Präsens': ['Präteritum', 'Perfekt', 'Futur'], 'Perfekt': ['Präteritum', 'Plusquamperfekt', 'Präsens'], 'Plusquamperfekt': ['Perfekt', 'Präteritum'], 'Futur': ['Präsens', 'Perfekt', 'Präteritum'] }[zeit]; return W(`Welcher Satz steht im ${zeit}?`, [zeit, ...mix(naehe).slice(0, 2)].map(z => F[z](v, w))); };
  const falschPrt = v => v.er.replace(/e?t$/, '') + (/[td]et$/.test(v.er) ? 'ete' : 'te');   // „leste“, „gehte“
  const vs = t => t.split(' ').map(g => VERB.find(v => v.inf === g)), ERST = vs('essen trinken lernen kochen putzen reparieren bezahlen schreiben lesen öffnen kaufen'), DANN = vs('gehen fahren laufen spielen treffen singen schlafen besuchen hören sprechen wandern');
  const DAUER = topf(['Tom öffnete die Tür, sah den Hund und *rennt|rannte weg.', 'Mia nahm den Ball, *läuft|lief los und warf ihn ins Tor.', 'Der Zug *hält|hielt an, alle stiegen aus und liefen zum Ausgang.', 'Wir packten die Taschen, gingen zum Bus und *fahren|fuhren los.', 'Es donnerte, der Strom fiel aus und alle *lachen|lachten laut.', 'Can *sucht|suchte sein Handy, fand es im Rucksack und rief seine Mutter an.', 'Die Katze sprang auf den Tisch und *trinkt|trank die Milch, dann schlief sie ein.', 'Der Mann stand auf, *nimmt|nahm seinen Hut und verließ das Haus.', 'Elif las den Brief, faltete ihn und *steckt|steckte ihn in die Tasche.', 'Ich *höre|hörte ein Geräusch, machte das Licht an und sah eine Maus.', 'Die Kinder bauten ein Zelt, aßen Brote und *erzählen|erzählten Geschichten.', 'Der Koch *schneidet|schnitt das Gemüse, kochte die Suppe und deckte den Tisch.', 'Sie kam zu spät, entschuldigte sich und *setzt|setzte sich leise hin.', 'Der Hund bellte, die Tür ging auf und ein Paketbote *steht|stand davor.', 'Wir warteten lange, dann *kommt|kam der Bus und wir stiegen ein.', 'Jonas fiel vom Rad, stand wieder auf und *fährt|fuhr weiter.'].map(z => { const ws = z.split(' '), i = ws.findIndex(w => w[0] === '*'), [f, r] = ws[i].slice(1).split('|'); ws[i] = f; return { ws, i, r }; }));
  const ZF = [
    ['Präsens bilden', 0, 'Präsens ist die Gegenwart. Die Endung richtet sich nach der Person. Manche Verben ändern den Vokal: ich fahre, du fährst.', 'ich spiele, du spielst, sie spielt, wir spielen', () => { const v = Z(VERB), w = Z(WER); return T('Setze das Verb ins Präsens.', `${gr(w[0])} __ ${v.rest}. (${v.inf})`, praes(v, w)); }],
    ['Präsens erkennen', 0, 'So benutzt du das Präsens: für das, was jetzt passiert, was immer so ist und oft auch für morgen.', 'Ich lese. Die Erde ist rund. Morgen fahren wir los.', () => welcher('Präsens')],
    ['Regelmäßige Verben im Präteritum', 0, 'Im Präteritum schreibst du Geschichten und Berichte. Regelmäßige Verben bekommen ‑te: spielte, kochte.', 'Tom kaufte ein Geschenk. Wir warteten.', () => { const v = Z(REG), w = Z(OHNEDU); return T('Setze das Verb ins Präteritum.', `${gr(w[0])} __ ${v.rest}. (${v.inf})`, praet(v, w)); }],
    ['Unregelmäßige Verben im Präteritum', 1, 'Unregelmäßige Verben ändern ihren Vokal und bekommen in der Einzahl keine Endung: gehen – ging.', 'Mia las ein Buch. Die Kinder liefen zum Bus.', () => { const v = Z(UNR), w = Z(OHNEDU), n = w[1] === 6 ? 'n' : ''; return halb(.35) ? W('Was ist das richtige Präteritum?', [praet(v, w), falschPrt({ er: v.inf.replace(/en$/, 't').replace(/([td])t$/, '$1et') }) + n, praes(v, w)], `${gr(w[0])} __ ${v.rest}. (${v.inf})`) : T('Setze das Verb ins Präteritum.', `${gr(w[0])} __ ${v.rest}. (${v.inf})`, praet(v, w)); }],
    ['Perfekt mit haben oder sein', 0, 'Das Perfekt benutzt du beim Erzählen. Bei einer Bewegung von A nach B nimmst du sein, sonst meistens haben.', 'Ich bin gelaufen. Ich habe gelesen.', () => { const v = halb() ? Z(VERB.filter(x => x.sein)) : Z(VERB.filter(x => !x.sein)), w = Z(WER), r = v.sein ? ist(w) : hat(w), f = v.sein ? hat(w) : ist(w); return W('Setze den Satz ins Perfekt. Was passt in die Lücke?', [r, f, wird(w)], `${gr(w[0])} __ ${v.rest} ${v.part}.`); }],
    ['Partizip im Perfekt', 1, 'Zum Perfekt gehört das Partizip: ge- und am Ende ‑t oder ‑en. Verben mit be-, ver- und auf ‑ieren haben kein ge-.', 'gespielt, geschrieben, besucht, repariert', () => { const v = Z(VERB), w = Z(WER); return T('Setze das Verb ins Perfekt.', `${gr(w[0])} ${v.sein ? ist(w) : hat(w)} ${v.rest} __. (${v.inf})`, v.part); }],
    ['Plusquamperfekt bilden', 1, 'Plusquamperfekt heißt: Es war schon vorher passiert. Du bildest es mit hatte oder war und dem Partizip.', 'Ich hatte gegessen. Er war gegangen.', () => { const v = halb() ? Z(VERB.filter(x => x.sein)) : Z(VERB.filter(x => !x.sein)), w = Z(WER); return halb(.7) ? W('Setze den Satz ins Plusquamperfekt. Was passt in die Lücke?', [v.sein ? war(w) : hatte(w), v.sein ? hatte(w) : war(w), v.sein ? ist(w) : hat(w)], `${gr(w[0])} __ ${v.rest} ${v.part}.`) : welcher('Plusquamperfekt'); }],
    ['Was war zuerst?', 1, 'Von zwei Dingen in der Vergangenheit steht das frühere im Plusquamperfekt, das spätere im Präteritum.', 'Nachdem sie gegessen hatte, ging sie ins Kino.', () => { const a = Z(ERST), b = Z(DANN), w = Z(WER.filter(x => x[1] === 3 || x[1] === 6)), hw = a.sein ? war(w) : hatte(w), vorn = halb(); return W('Was passierte zuerst?', [F['Präteritum'](a, w), F['Präteritum'](b, w), 'Beides passierte gleichzeitig.'], vorn ? `Nachdem ${w[0]} ${a.rest} ${a.part} ${hw}, ${praet(b, w)} ${w[2]} ${b.rest}.` : `${gr(w[0])} ${praet(b, w)} ${b.rest}, nachdem ${w[2]} ${a.rest} ${a.part} ${hw}.`); }],
    ['Futur bilden', 0, 'Futur heißt Zukunft. Du bildest es mit werden und der Grundform.', 'Ich werde lernen. Du wirst staunen.', () => { const v = Z(VERB), w = Z(WER), r = wird(w), x = Z(['Morgen', 'Bald', 'Nächste Woche', 'Im Sommer']); return W('Setze den Satz ins Futur. Was passt in die Lücke?', [r, wurde(w), Z(['werde', 'wirst', 'wird', 'werden'].filter(y => y !== r))], `${x} __ ${w[0]} ${v.rest} ${v.inf}.`); }],
    ['Futur erkennen', 0, 'Nur werden mit einer Grundform ist Futur: Tom wird lesen. Ohne Grundform nicht: Tom wird müde.', 'Tom wird ein Buch lesen.', () => welcher('Futur')],
    ['Zeitform bestimmen', 1, 'Schau auf das Hilfsverb: hat/ist = Perfekt, hatte/war = Plusquamperfekt, wird = Futur. Ohne Hilfsverb: Präsens oder Präteritum.', 'Sie hatte gewonnen. (Plusquamperfekt)', () => { const z = Z(ALLE), v = Z(VERB), w = Z(OHNEDU); return W('In welcher Zeitform steht der Satz?', [z, ...mix(ALLE.filter(x => x !== z)).slice(0, 3)], F[z](v, w)); }],
    ['In einer Zeitform bleiben', 1, 'Eine Geschichte bleibt in einer Zeitform, meistens im Präteritum. Springe nicht ins Präsens.', 'Er stand auf, nahm die Jacke und ging.', () => { const s = DAUER(); return on('Ein Verb steht in der falschen Zeitform. Tippe es an.', { satz: true, wahl: s.ws.map(n => ({ n })), l: s.i, loes: s.r, key: s.ws.join(' ') }); }],
  ];

  // ============================================================ Rechtschreibung
  const RSS = [
    ['Doppelte Konsonanten', 0, 'Nach einem kurzen Vokal verdoppelst du den Konsonanten: Himmel, Bett. Nach einem langen nicht: Hose, Hut.', 'der Himmel, das Wasser, schnell', `Am *Himmel|Himel|Hiemel sind heute keine Wolken.
Im Glas ist nur kaltes *Wasser|Waser|Wahser drin.
Der Hund kann sehr *schnell|schnel|schnehl rennen.
Leg bitte den *Löffel|Löfel|Löhfel neben den Teller.
Im *Sommer|Somer|Sohmer gehen wir oft ins Freibad.
Wir *treffen|trefen|trehfen uns um drei am Bahnhof.
Er hat den *Schlüssel|Schlüsel|Schlühsel im Schloss vergessen.
Die *Sonne|Sone|Sohne geht im Osten auf.
Sie setzt heute ihren neuen *Hut|Hutt|Huht auf.
Das *Zimmer|Zimer|Ziemer ist hell und groß.
Kannst du mir morgen *bitte|bite|biete helfen?
Die Suppe schmeckt heute *besonders|besonnders|besohnders gut.
Meine *Mutter|Muter|Muhter arbeitet im Krankenhaus.
Der *Koffer|Kofer|Kohfer ist viel zu schwer.
Im Keller *brennt|brent|brehnt noch Licht.
Der *Roller|Roler|Rohler steht vor der Schule.`],
    ['ck und tz', 0, 'Statt kk schreibst du ck, statt zz schreibst du tz. Das gilt nur nach kurzem Vokal. Nach l, n, r steht nie ck oder tz.', 'die Jacke, die Katze, aber: das Herz, die Bank', `Zieh deine *Jacke|Jake|Jakke an, es ist kalt.
Die *Katze|Kaze|Kazze schläft auf dem Sofa.
Vor Freude klopfte mein *Herz|Hertz|Herzz ganz laut.
Der *Rucksack|Ruksack|Rukksack liegt noch im Bus.
Setz dich bitte auf deinen *Platz|Plaz|Plazz zurück.
Wir warten auf der *Bank|Banck|Bannk vor der Schule.
Beim Backen brauchen wir viel *Zucker|Zuker|Zukker und Mehl.
Nach dem Regen ist der Weg voller *Pfützen|Pfüzen|Pfüzzen und Matsch.
Der Hund ist ganz *schwarz|schwartz|schwarzz und sehr groß.
Sie ist *glücklich|glüklich|glükklich über ihre gute Note.
Der *Blitz|Bliz|Blizz schlug in einen Baum ein.
Ich möchte dir für die Hilfe *danken|dancken|dannken und dich einladen.
Am Morgen hörte ich den *Wecker|Weker|Wekker nicht.
Das ist wirklich ein guter *Witz|Wiz|Wizz von dir.
Der Fuß tut mir seit dem *Sturz|Sturtz|Sturzz weh.
Das Paket lag direkt vor der *Brücke|Brüke|Brükke am Fluss.`],
    ['ie oder i', 0, 'Ein lang gesprochenes i schreibst du meistens ie: Liebe, Spiel. Ein kurzes i bleibt i: Bild. Merke: mir, dir, wir und Tiger.', 'das Spiel, viele, der Brief, aber: der Tiger', `Das *Spiel|Spil|Spihl beginnt um drei Uhr.
Sie schreibt einen langen *Brief|Brif|Brihf an ihre Oma.
Der *Tiger|Tieger|Tihger im Zoo hat zwei Junge.
Heute sind *viele|vile|vihle Leute in der Stadt.
Kannst du *mir|mier|mihr bitte das Salz geben?
Auf der *Wiese|Wise|Wihse stehen drei Pferde.
Das *Bild|Bield|Bihld hängt schief an der Wand.
Wir *verlieren|verliren|verlihren nur sehr selten ein Spiel.
Der *Riese|Rise|Rihse im Märchen ist sehr freundlich.
Meine Schwester kann gut *telefonieren|telefoniren|telefonihren und dabei kochen.
Im Winter tragen wir dicke *Stiefel|Stifel|Stihfel und Handschuhe.
Er hat *sieben|siben|sihben Punkte im Spiel geholt.
In der *Maschine|Maschiene|Maschihne steckt noch Papier.
Im *Kino|Kieno|Kihno läuft ein neuer Film.
Die *Zwiebel|Zwibel|Zwihbel brennt beim Schneiden in den Augen.`],
    ['Dehnungs-h', 1, 'Vor l, m, n, r steht nach langem Vokal oft ein h: Zahl, nehmen, Uhr. Diese Wörter musst du dir merken.', 'die Zahl, das Jahr, aber: der Name, holen', `In diesem *Jahr|Jar|Jaar fahren wir ans Meer.
Die *Uhr|Ur|Uur an der Wand steht still.
Kannst du bis zehn *zählen|zälen|zäälen und dann suchen?
Wir *fahren|faren|faaren morgen mit dem Zug nach Kassel.
Mein *Name|Nahme|Naame steht auf der ersten Seite.
Er soll die Post *holen|hohlen|hoolen und den Müll rausbringen.
Meine *Lehrerin|Lererin|Leererin erklärt die Aufgabe noch einmal.
Der *Stuhl|Stul|Stuul wackelt beim Sitzen.
Sie *wohnen|wonen|woonen seit März in Lauterbach.
Ich *nehme|neme|neeme lieber den kleinen Kuchen.
Auf dem *Schulhof|Schuhlhof|Schuulhof spielen viele Kinder.
Die *Zahl|Zal|Zaal an der Tafel ist falsch.
Das *Fahrrad|Farrad|Faarrad hat hinten einen Platten.
Der Weg führt durch eine *Höhle|Höle|Hööle im Berg.
Sie *fühlt|fült|füült sich heute viel besser.
Wir *hören|höhren|höören leise Musik beim Lernen.`],
    ['s oder ß', 0, 'Nach langem Vokal und nach au, ei, eu: Klingt es weich wie eine Biene, schreibst du s. Klingt es scharf, schreibst du ß.', 'die Hose, die Reise, aber: der Fuß, heiß, draußen', `Der Tee ist noch viel zu *heiß|heis|heiss zum Trinken.
Seine neue *Hose|Hoße|Hosse hat schon ein Loch.
Ich habe mir den *Fuß|Fus|Fuss am Tisch gestoßen.
Wir spielen bei Sonne immer *draußen|drausen|draussen im Hof.
Die *Reise|Reiße|Reisse nach Berlin dauert vier Stunden.
Unser Hund ist *groß|gros|gross und sehr lieb.
Auf der *Wiese|Wieße|Wiesse blühen gelbe Blumen.
Diese Schokolade ist mir zu *süß|süs|süss und zu klebrig.
Der *Hase|Haße|Hasse läuft über das Feld.
Im Winter ist der Garten ganz *weiß|weis|weiss vom Schnee.
Die *Straße|Strase|Strasse ist heute gesperrt.
Die Musik ist mir heute viel zu *leise|leiße|leisse eingestellt.
Mir macht Schwimmen großen *Spaß|Spas|Spass im Sommer.
Er putzt sich die *Nase|Naße|Nasse mit einem Tuch.
Vor dem Essen *gießen|giesen|giessen wir noch die Blumen.
Der Ball flog *außen|ausen|aussen am Tor vorbei.`],
    ['ss oder ß', 1, 'Nach kurzem Vokal schreibst du ss: Fluss, essen. Nach langem Vokal und nach au, ei, eu schreibst du ß: Fuß, heißen.', 'der Fluss, müssen, aber: der Fuß, heißen', `Der *Fluss|Fluß|Flus ist nach dem Regen sehr breit.
Wir *müssen|müßen|müsen morgen früh aufstehen.
Wie *heißen|heissen|heisen deine neuen Nachbarn?
Zum Frühstück *essen|eßen|esen wir oft Brötchen.
Er hat mir einen lieben *Gruß|Gruss|Grus geschickt.
Der *Pass|Paß|Pas kam genau zum Stürmer.
Mein Vater ist *größer|grösser|gröser als mein Onkel.
Ich *wusste|wußte|wuste die Antwort sofort.
Sie *vergisst|vergißt|vergist ständig ihren Schlüssel.
Im *Schloss|Schloß|Schlos wohnte früher ein Graf.
Nach dem Training sind alle Trikots *nass|naß|nas und schmutzig.
Die *Füße|Füsse|Füse tun mir vom Wandern weh.
Du darfst den Hund nicht *stoßen|stossen|stosen oder ärgern.
Das Kissen ist weich und *lässt|läßt|läst sich waschen.
Am Samstag *schließen|schliessen|schliesen die Läden schon um eins.
Der Schlüssel *passt|paßt|past nicht in das Schloss.`],
    ['ä oder e', 0, 'Suche ein verwandtes Wort mit a: Wälder kommt von Wald, also ä. Gibt es keins, schreibst du e: Felder.', 'die Hände (Hand), er fällt (fallen), aber: das Geld', `Wasch dir vor dem Essen die *Hände|Hende|Hähnde gründlich.
Im Herbst sind die *Wälder|Welder|Wehlder hier bunt.
Für das Eis fehlt mir das *Geld|Gäld|Gehld heute.
Der Bus *fährt|fehrt|färt um halb acht ab.
Die *Äpfel|Epfel|Ehpfel sind schon reif.
Im Zug sind noch viele *Plätze|Pletze|Plehtze frei.
Der Vogel hat sein *Nest|Näst|Nehst im Baum gebaut.
Die Nächte werden im Herbst wieder *länger|lenger|lehnger und kälter.
Pass auf, dass die Vase nicht *fällt|fellt|fehlt und zerbricht.
Er *erklärt|erklehrt|erkleert uns die Regeln noch einmal.
Das neue *Fenster|Fänster|Fehnster lässt sich nicht öffnen.
Alle *Gäste|Geste|Gehste haben etwas mitgebracht.
Oma *schläft|schleft|schlehft mittags immer eine Stunde.
Bei *Kälte|Kelte|Kehlte trage ich eine Mütze.
Vor dem Haus stehen drei alte *Männer|Menner|Mehner und reden.
Zu Hause habe ich ein eigenes *Bett|Bätt|Beht und einen Schrank.`],
    ['äu oder eu', 1, 'Suche ein verwandtes Wort mit au: Häuser kommt von Haus, also äu. Gibt es keins, schreibst du eu: Freund.', 'die Bäume (Baum), er läuft (laufen), aber: heute', `Vor der Schule stehen drei große *Bäume|Beume|Boime im Hof.
Mein bester *Freund|Fräund|Froind heißt Can.
Die alten *Häuser|Heuser|Hoiser in Lauterbach sind sehr schön.
Schon *heute|häute|hoite beginnt das Turnier.
Der Hund *läuft|leuft|loift immer zu weit weg.
Dieses Fahrrad war ziemlich *teuer|täuer|toier und schwer.
In der Nacht hatte ich seltsame *Träume|Treume|Troime von Fischen.
Wir sitzen am Abend um das *Feuer|Fäuer|Foier und singen.
In der Scheune fanden wir zwei kleine *Mäuse|Meuse|Moise im Stroh.
Er hat sich *neue|näue|noie Schuhe gekauft.
Am Samstag muss ich mein Zimmer *aufräumen|aufreumen|aufroimen und putzen.
Der *Verkäufer|Verkeufer|Verkoifer gibt mir das Geld zurück.
Zum Glück sind das nur ein paar *Kräuter|Kreuter|Kroiter für die Suppe.
Das kleine *Kreuz|Kräuz|Kroiz auf der Karte zeigt den Weg.
Die *Eule|Äule|Oile fliegt nur in der Nacht.
Drei *Räuber|Reuber|Roiber überfallen im Film einen Zug.`],
    ['b/p, d/t, g/k', 0, 'Verlängere das Wort, dann hörst du den Buchstaben: der Hund – die Hunde, also d. Das Brot – die Brote, also t.', 'der Berg (Berge), gelb (gelbe), das Kind (Kinder)', `Der *Hund|Hunt|Hundt wartet vor dem Laden.
Auf dem *Berg|Berk|Bergk liegt schon Schnee.
Die Banane ist noch nicht *gelb|gelp|gelpp und schmeckt nicht.
Zum Frühstück gibt es frisches *Brot|Brod|Brodt mit Honig.
Im Garten steht ein alter *Korb|Korp|Korbp mit Äpfeln.
Das *Kind|Kint|Kindt spielt allein im Sand.
Der *Zug|Zuk|Zugk hat zehn Minuten Verspätung.
Das Wasser im See ist zu *kalt|kald|kaldt zum Baden.
Er *schreibt|schreipt|schreibpt jeden Abend in sein Tagebuch.
Im dunklen *Wald|Walt|Waldt haben wir uns verlaufen.
Sie *fragt|frakt|fragkt den Busfahrer nach dem Weg.
Heute ist ein schöner *Tag|Tak|Tagk zum Wandern.
Ohne Brille sehe ich das *Bild|Bilt|Bildt nur unscharf.
Der *Dieb|Diep|Diebp ist durch das Fenster geflohen.
Das Kleid ist *bunt|bund|bundt und hat zwei Taschen.
Der *Weg|Wek|Wegk zum Bahnhof ist nicht weit.`],
    ['-ig oder ‑lich', 1, 'Verlängere das Wort: ruhig – ruhige, also g. Freundlich – freundliche, also ch.', 'lustig (lustige), endlich (endliche)', `Bitte seid *ruhig|ruhich|ruhigch, das Baby schläft.
Der Film war sehr *lustig|lustich|lustik und kurz.
Unsere Nachbarin ist immer *freundlich|freundlig|freundlik zu uns.
Der Rucksack ist *wichtig|wichtich|wichtik für die Wanderung.
Zum Glück ist die Wunde nicht *gefährlich|gefährlig|gefährlik und heilt schnell.
Mach das bitte *richtig|richtich|richtik und nicht so schnell.
Er wartet *täglich|täglig|täglik am selben Ort.
Nach dem Spiel waren alle *durstig|durstich|durstik und müde.
Das Rätsel ist *schwierig|schwierich|schwierik für kleine Kinder.
Wir haben *endlich|endlig|endlik Ferien und fahren weg.
Die Straße ist *sonnig|sonnich|sonnik und voller Leute.
Das war wirklich *ehrlich|ehrlig|ehrlik von dir.
Der Hund ist ganz *schmutzig|schmutzich|schmutzik vom Matsch.
Sie war *plötzlich|plötzlig|plötzlik weg und keiner wusste, wohin.
Nach dem Regen ist es *windig|windich|windik und kühl.
Er hat die Vase nicht *absichtlich|absichtlig|absichtlik zerbrochen.`],
    ['v oder f', 0, 'Die Vorsilben ver- und vor- schreibst du mit v. Merke auch: Vater, Vogel, Volk, vier, viel, voll, vom, vorn.', 'verkaufen, vorlesen, der Vogel, aber: fertig, die Fahrt', `Der *Vogel|Fogel|Phogel baut ein Nest im Baum.
Mein *Vater|Fater|Phater kocht heute Nudeln für uns.
Ich bin mit den Aufgaben schon *fertig|vertig|phertig und lese.
Kannst du den Zettel nicht *verlieren|ferlieren|pherlieren wie gestern?
Die *Ferien|Verien|Pherien beginnen in zwei Wochen.
Sie will der Klasse etwas *vorlesen|forlesen|phorlesen und dann Fragen stellen.
Der Eimer ist schon ganz *voll|foll|pholl mit Wasser.
Er steht ganz *vorn|forn|phorn in der Schlange.
Die *Fahrt|Vahrt|Phahrt nach Fulda dauert eine halbe Stunde.
Oma will ihr altes Auto *verkaufen|ferkaufen|pherkaufen und Bus fahren.
Der Tisch hat nur noch *vier|fier|phier Beine.
In diesem *Fall|Vall|Phall brauchen wir Hilfe.
Hast du den *Vertrag|Fertrag|Phertrag schon gelesen?
Der *Verkehr|Ferkehr|Pherkehr in der Stadt ist heute schlimm.
Wir gehen am *Freitag|Vreitag|Phreitag ins Schwimmbad.
Das ist mir *vielleicht|fielleicht|phielleicht zu schwer.`],
    ['ent- oder end-, wider oder wieder', 1, 'end- hat mit Ende zu tun: endlich, Endspiel. Sonst ent-: entdecken. wieder heißt „noch einmal“, wider heißt „gegen“.', 'das Endspiel, entkommen, wiederholen, widersprechen', `Im *Endspiel|Entspiel|Ennspiel steht es zwei zu eins.
Der Dieb konnte der Polizei *entkommen|endkommen|entkomen und fliehen.
Kannst du den Satz bitte *wiederholen|widerholen|wiederhohlen und langsamer sprechen?
Ich möchte dir in diesem Punkt *widersprechen|wiedersprechen|widdersprechen und dir erklären, warum.
Der Zug fährt nur bis zur *Endstation|Entstation|Ennstation und nicht weiter.
Die Forscher *entdecken|enddecken|entdeken im Wald eine neue Pflanze.
Mein Rad ist weg, aber ich will es *wiederfinden|widerfinden|widderfinden und fahren.
Die Festung leistete lange *Widerstand|Wiederstand|Widderstand gegen die Angreifer.
Du musst dich jetzt *entscheiden|endscheiden|entscheidden und losgehen.
Das *Endergebnis|Entergebnis|Ennergebnis steht erst am Sonntag fest.
Auf *Wiedersehen|Widersehen|Widdersehen und eine gute Reise!
Das ist ja *widerlich|wiederlich|widderlich und stinkt!
Er wollte sich für den Fehler *entschuldigen|endschuldigen|entschulldigen und half mir.
Der Weg schien *endlos|entlos|ennlos zu sein.
Der Hund ist gestern *entlaufen|endlaufen|entlauffen und noch nicht zurück.
Wir können das Glas *wiederverwenden|widerverwenden|widderverwenden und sparen Müll.`],
  ];
  const lese = z => { const ws = z.trim().split(' '), i = ws.findIndex(w => w[0] === '*'), m = /^\*([^|]+)\|([^|]+)\|([^|.,!?]+)([.,!?]*)$/.exec(ws[i]); if (!m) throw new Error('Satz: ' + z); return { ws, i, r: m[1], f: [m[2], m[3]], z: m[4] }; };
  RSS.forEach(s => { const xs = s[4] = s[4].split('\n').map(lese), t = topf(xs); s[5] = () => { const S = t(), mit = w => S.ws.map((x, i) => i === S.i ? w + S.z : x); return halb(.6) ? W('Welches Wort ist richtig geschrieben?', [S.r, ...S.f], mit('__').join(' '))
    : on('Ein Wort ist falsch geschrieben. Tippe es an.', { satz: true, wahl: mit(S.f[0]).map(n => ({ n })), l: S.i, loes: S.r, key: 'f' + S.ws.join(' ') }); }; });
  const RS = RSS.map(s => [s[0], s[1], s[2], s[3], s[5]]);
  // Verwandte Wörter zuordnen und verlängern: selbst schreiben
  const viele = topf('der Hund|Hunde,der Berg|Berge,der Korb|Körbe,das Kind|Kinder,der Wald|Wälder,der Zug|Züge,das Bild|Bilder,der Dieb|Diebe,der Tag|Tage,das Rad|Räder,der Freund|Freunde,das Pferd|Pferde,der Weg|Wege,der Stab|Stäbe,das Brot|Brote,das Zelt|Zelte,der Punkt|Punkte,das Boot|Boote'.split(',').map(x => x.split('|')));
  const mehr = topf('der Baum|Bäume,das Haus|Häuser,die Maus|Mäuse,der Zaun|Zäune,der Traum|Träume,der Raum|Räume,die Haut|Häute,der Strauß|Sträuße,das Kraut|Kräuter,die Faust|Fäuste,der Schlauch|Schläuche,der Bauch|Bäuche,die Braut|Bräute,der Brauch|Bräuche'.split(',').map(x => x.split('|')));
  const auchA = topf('die Hand|Hände,der Apfel|Äpfel,der Ball|Bälle,der Gast|Gäste,die Stadt|Städte,der Platz|Plätze,der Mann|Männer,die Wand|Wände,der Schrank|Schränke,die Nacht|Nächte,das Glas|Gläser,das Blatt|Blätter,der Garten|Gärten,der Vater|Väter,das Land|Länder,der Zahn|Zähne'.split(',').map(x => x.split('|')));
  const mehrzahl = t => () => { const [e, m] = t(); return T('Schreibe die Mehrzahl.', `${e}, viele __`, m); };
  const dazu = (nr, f, p) => { const alt = RS[nr - 1][4]; RS[nr - 1][4] = () => halb(p) ? f() : alt(); };
  dazu(7, mehrzahl(auchA), .3); dazu(8, mehrzahl(mehr), .3); dazu(9, mehrzahl(viele), .3);

  const regel = xs => k => { const s = xs[+k.slice(2) - 1] || xs[0]; return { p: [s[2]], b: s[3] }; };
  const bau = (id, name, kurz, xs) => { const nr = st => xs.map((s, i) => s[1] === st ? i + 1 : 0).filter(Boolean), stufen = ['Grundlagen', 'Vertiefung'].map(n => ({ name: n, bereich: n, grenze: 20000 }));
    const B = bauThema({ id, lkey: id + 'l', neu: true, name, kurz, erste: 4, fehlerMuster: () => [], stufen, liste: () => xs.map(s => [s[0], s[1], s[2], s[4]]), levels: stufen.map((s, i) => ({ nr: i + 1, name: s.name, schritte: nr(i), text: '', tipp: '' })) });
    return Object.assign(B, { FACH: 'deutsch', WISSEN: regel(xs) }); };
  Object.assign(global.BT_THEMEN, { zf: bau('zf', 'Zeitformen', ['Zeitformen', 'der Verben'], ZF), rs: bau('rs', 'Rechtschreibung', ['Recht-', 'schreibung'], RS) });
  global.BT_SPRACHE = { VERB, WER, RSS, R, Z, halb, mix, topf, on, W, T, gr, bau };   // auch für themen_deutsch2.js
})(typeof window !== 'undefined' ? window : globalThis);
