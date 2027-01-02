/* Lernparcours – Mathematik, Prüfungsvorbereitung (bt212): Hauptschulabschluss (ha) und Realschulabschluss (ra). Auswahl nach den Fachinformationen des hessischen Kultusministeriums zu den zentralen Abschlussarbeiten, keine Originalaufgaben.
 * Jeder Schritt holt seine Aufgaben aus einer vorhandenen Übung (QUELLE, Kürzel wie dort) und übernimmt Name und Tipp. Die Reihenfolge passt zu einheiten.js. a.quelle: damit mitVz (index.html) das Vorzeichen der Quelle kennt.
 */
(global => {
  'use strict';
  const QUELLE = { ha: 'sw14 dz14 rb12 gz13 rr15 te4 te9 gl4 gl10 gl19 pr10 pr12 zo14 pr18 zo20 gr9 da6 zt15 gm6 da13 dv4 uf15 dv10 dv11 dv18 dv19 gm23 ko4 ko5 ko12 ko15 py1 py4 py5 py11 py22 wk2 wk4 wk9 wk15 wk17 ks15 ks16 ks17 ks20', ra: 'rb13 gz22 dz23 po14 po17 pr10 pr14 zo22 pr21 zi18 te14 gl13 gl23 ls9 ls11 ls17 qf4 qf9 qf13 qf18 qf20 lf1 lf10 lf14 lf15 lf23 dv4 py5 tg9 tg14 tg17 ko12 ko14 ko17 ko21 ko27 da12 da13 wk18 wk20 wk23 wa4 wa5 wa9 wa12 wa23 ks16 ks17 ks21 ks19' }, name = { ha: 'Hauptschulabschluss', ra: 'Realschulabschluss' };
  for (const id in QUELLE) { const nr = {};
    global.BT_THEMEN[id] = global.BT_NEUBAU(id, name[id], [name[id]], QUELLE[id].split(' ').map(k => { const T = global.btThemaVon(k), s = T.schritt(k); nr[s.name] = (nr[s.name] || 0) + 1;
      return [s.name, s.stufe ? 1 : 0, s.tipp, () => { const a = T.aufgabe(k, null, true); return { ...a, auf: a.auf || global.BT_AUFTRAG(a).lang, online: true, quelle: k }; }]; }), { minus: true });
  }
  global.BT_PRUEFUNG = QUELLE;
})(typeof window !== 'undefined' ? window : globalThis);
