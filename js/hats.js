// Atlas Academy — hats for Atlas: list, how they are won, and where they sit on his head.
// Positions are for the sitting Atlas (assets/atlas-sitting.png): x/y = centre of the hat's base,
// in % of the picture; w = hat width in % of the picture; r = tilt in degrees.
window.HATS = (function () {
  const LIST = [
    // won one per completed stage, in this order (5 hats: the astronaut helmet and the cap were dropped by Gabriel,
    // 2026-12-06; when they are all won, finals give a coloured top hat and stages a bag of biscuits)
    { id: 'party', name: { en: 'Party hat', es: 'Gorro de fiesta', ca: 'Barret de festa' }, x: 58, y: 14.5, w: 30, r: 14 },
    { id: 'chef', name: { en: 'Chef’s hat', es: 'Gorro de chef', ca: 'Barret de xef' }, x: 56, y: 17.5, w: 48, r: 12 },
    { id: 'pirate', name: { en: 'Pirate hat', es: 'Sombrero pirata', ca: 'Barret pirata' }, x: 55, y: 16, w: 70, r: 12 },
    { id: 'viking', name: { en: 'Viking helmet', es: 'Casco vikingo', ca: 'Casc víking' }, x: 55, y: 18, w: 62, r: 12 },
    { id: 'tophat', name: { en: 'Top hat', es: 'Chistera', ca: 'Barret de copa' }, x: 56, y: 15.5, w: 48, r: 12 },
    // seasonal gifts: given on the date, kept forever
    { id: 'santa', season: 'christmas', name: { en: 'Santa hat', es: 'Gorro de Papá Noel', ca: 'Barret de Pare Noel' }, x: 55, y: 17.5, w: 64, r: 12 },
    { id: 'reyes', season: 'reyes', name: { en: 'Three Kings crown', es: 'Corona de Reyes', ca: 'Corona de Reis', fr: 'Couronne des Rois' }, x: 56, y: 15, w: 44, r: 12 },
    // prize for finishing French level 1 (only French gives bicornes)
    { id: 'bicorne', prize: 'fr', name: { en: 'Bicorne', es: 'Bicornio', ca: 'Bicorn', fr: 'Bicorne' }, x: 55, y: 17, w: 68, r: 12 },
    // birthday present: only for the player whose birthday it is (see BIRTHDAYS)
    { id: 'party-blue', gift: 'birthday', name: { en: 'Birthday hat', es: 'Gorro de cumpleaños', ca: 'Barret d’aniversari', fr: 'Chapeau d’anniversaire' }, x: 58, y: 14.5, w: 30, r: 14 },
    // Italian prizes (D-20261208-premios-italiano): gondolier hat (1st stage of Italian level 1) and the same hat with the
    // tricolour cockade (final of «Parole gemelle», like the bicorne with its cockade). Only Italian gives them.
    { id: 'gondolier', prize: 'it', name: { en: 'Gondolier hat', es: 'Sombrero de gondolero', ca: 'Barret de gondoler', fr: 'Chapeau de gondolier', it: 'Cappello da gondoliere' }, x: 55, y: 17, w: 62, r: 12 },
    { id: 'gondolier-cockade', prize: 'it', name: { en: 'Gondolier hat with cockade', es: 'Sombrero de gondolero con escarapela', ca: 'Barret de gondoler amb escarapel·la', fr: 'Chapeau de gondolier à cocarde', it: 'Cappello da gondoliere con coccarda' }, x: 55, y: 17, w: 62, r: 12 }
  ];
  // coloured bicornes (French only). Not won yet: they stay hidden in the wardrobe until a player owns one.
  const COLORS = { red: ['Red', 'rojo', 'vermell', 'rouge'], blue: ['Blue', 'azul', 'blau', 'bleu'], yellow: ['Yellow', 'amarillo', 'groc', 'jaune'],
    green: ['Green', 'verde', 'verd', 'vert'], orange: ['Orange', 'naranja', 'taronja', 'orange'], purple: ['Purple', 'morado', 'lila', 'violet'],
    pink: ['Pink', 'rosa', 'rosa', 'rose'], lightblue: ['Light blue', 'celeste', 'blau cel', 'bleu clair'] };
  Object.entries(COLORS).forEach(([c, [en, es, ca, fr]]) => LIST.push({ id: `bicorne-${c}`, prize: 'fr', color: c,
    name: { en: `${en} bicorne`, es: `Bicornio ${es}`, ca: `Bicorn ${ca}`, fr: `Bicorne ${fr}` }, x: 55, y: 17, w: 68, r: 12 }));
  // coloured top hats (D-20261205-premios-etapa, approved 2026-12-06): when every stage hat is won, each final
  // passed (star) gives the next one, in this order. Only the sitting Atlas has them (other poses: no hat).
  const TOPHAT = { red: ['Red', 'roja', 'vermell'], orange: ['Orange', 'naranja', 'taronja'], yellow: ['Yellow', 'amarilla', 'groc'],
    green: ['Green', 'verde', 'verd'], lightblue: ['Light blue', 'celeste', 'blau cel'], blue: ['Blue', 'azul', 'blau'],
    purple: ['Purple', 'lila', 'lila'], pink: ['Pink', 'rosa', 'rosa'] };
  Object.entries(TOPHAT).forEach(([c, [en, es, ca]]) => LIST.push({ id: `tophat-${c}`, prize: 'final', color: c,
    name: { en: `${en} top hat`, es: `Chistera ${es}`, ca: `Barret de copa ${ca}`, fr: `Haut-de-forme ${COLORS[c][3]}` }, x: 56, y: 15.5, w: 48, r: 12 }));
  const TOPHAT_COLORS = Object.keys(TOPHAT).map((c) => `tophat-${c}`);
  // names in Italian (the wardrobe can be opened from the Italian map, ficha D-20261208-italiano)
  const IT = { party: 'Cappello da festa', chef: 'Cappello da chef', pirate: 'Cappello da pirata', viking: 'Elmo vichingo', tophat: 'Cilindro',
    santa: 'Cappello di Babbo Natale', reyes: 'Corona dei Re Magi', bicorne: 'Bicorno', 'party-blue': 'Cappello di compleanno' };
  const ITC = { red: 'rosso', blue: 'blu', yellow: 'giallo', green: 'verde', orange: 'arancione', purple: 'viola', pink: 'rosa', lightblue: 'azzurro' };
  LIST.forEach((h) => { if (h.name.it) return; if (IT[h.id]) h.name.it = IT[h.id];
    else if (h.color) h.name.it = (h.prize === 'fr' ? 'Bicorno ' : 'Cilindro ') + ITC[h.color]; });
  // later: hat put aside until its pictures are ready. Shown locked; players who had it get it back when it returns.
  const ORDER = LIST.filter((h) => !h.season && !h.prize && !h.gift && !h.later).map((h) => h.id);
  // French levels: finishing the level (its final stage) gives this hat. Stages of French give nothing else.
  const FRENCH = { 'fr-greet': 'bicorne' };
  // French stages (design D-20261203-ropa, approved 2026-12-04): count the French stages completed in any level
  // from level 2 on. Stages 1, 2 and 3 give a coloured bicorne; from the 4th, one yes and one no (the even ones
  // give +10 sweets instead, see ROPA). Colours always in this order. Bicornes already won are kept.
  const FRENCH_COLORS = ['bicorne-red', 'bicorne-blue', 'bicorne-yellow', 'bicorne-green', 'bicorne-orange', 'bicorne-purple', 'bicorne-pink', 'bicorne-lightblue'];
  const FRENCH_ALL = Object.values(FRENCH).concat(FRENCH_COLORS);
  const frenchStages = (db) => Object.entries((db.topics && db.topics.fr) || {}).reduce((a, [lvl, st]) => a + (FRENCH[lvl] || !st ? 0 : st.stage || 0), 0);
  const bicornesFor = (n) => (n <= 3 ? n : 3 + Math.floor((n - 3) / 2));     // coloured bicornes earned after n stages
  const frenchSweetStage = (n) => n >= 4 && n % 2 === 0;                      // this stage gives sweets instead of a bicorne
  // Birthdays: from this date on, the player gets the hat once (kept forever).
  const BIRTHDAYS = [{ who: (p) => p.id === 'p1' || p.name.toLowerCase() === 'feli', from: new Date(2026, 11, 3), hat: 'party-blue' }];
  const birthdayOf = (p) => (p ? BIRTHDAYS.find((b) => b.who(p)) : null);

  // Atlas pictures with the hat already on (drawn by the image agent). Each one is the plain pose
  // (assets/atlas-<pose>.png, size in SIZE) on a bigger canvas: MX px more on each side and MY px more on top,
  // with Atlas in exactly the same place. Video stills and videos only grow on top (no side margin).
  // When a pose/hat pair is missing, Atlas is shown without the hat.
  const ALL = ['santa', 'reyes', 'bicorne', 'chef', 'party', 'pirate', 'tophat', 'viking', 'party-blue'].concat(Object.keys(COLORS).map((c) => `bicorne-${c}`));
  const POSED = { sitting: ALL.concat(TOPHAT_COLORS), happy: ALL, curious: ALL, worried: ALL, sad: ALL, verysad: ALL, celebrate: ALL, bone: ALL,
    restStart: ALL, restEnd: ALL, celebStart: ALL, sadStart: ALL };
  // Italian hats (P-20261208-01, P-20261212-01; approved pieces only, 2026-12-13): no sad clip yet, so no sad-start photo either
  // (the photo would lose the hat when the clip starts); the gondolier hat has no curious or happy pose yet (Atlas without hat there).
  const GOND = ['gondolier', 'gondolier-cockade'], GC = ['gondolier-cockade'];
  ['sitting', 'bone', 'celebrate', 'sad', 'verysad', 'worried', 'restStart', 'restEnd', 'celebStart'].forEach((k) => { POSED[k] = POSED[k].concat(GOND); });
  ['curious', 'happy'].forEach((k) => { POSED[k] = POSED[k].concat(GC); });
  const VIDEOS = { rest: ALL.concat(GOND), celebrate: ALL.concat(GOND), sad: ALL };
  const SIZE = { sitting: [365, 640], happy: [640, 344], curious: [640, 516], worried: [640, 357], sad: [640, 415],
    verysad: [640, 560], celebrate: [539, 640], bone: [596, 640],
    restStart: [540, 400], restEnd: [540, 400], celebStart: [490, 520], sadStart: [494, 400] };
  const STILL = { restStart: 'rest-start', restEnd: 'rest-end', celebStart: 'celebrate-start', sadStart: 'sad-start' };
  const MX = 20, MY = 160;
  // where the bigger canvas sits over the plain pose (also used by the clothes layers, same canvas)
  function box(pose) {
    const [w, h] = SIZE[pose], mx = STILL[pose] ? 0 : MX;
    return { left: -mx / w * 100, top: -MY / h * 100, width: (w + 2 * mx) / w * 100, kx: mx / w, ky: MY / w, kw: (w + 2 * mx) / w };
  }
  function posed(pose, id) {
    if (!id || !POSED[pose] || !POSED[pose].includes(id) || !SIZE[pose]) return null;
    const src = STILL[pose] ? `assets/atlas-${STILL[pose]}-${id}.jpg` : `assets/atlas-${pose}-${id}.webp`;
    return Object.assign({ src: AV(src) }, box(pose));
  }
  // videos with the hat on: same width as the plain one, MY px taller on top
  function video(name, id) { return id && VIDEOS[name] && VIDEOS[name].includes(id) ? AV(`assets/video/atlas-${name}-${id}.mp4`) : null; }
  const get = (id) => LIST.find((h) => h.id === id);
  const src = (h) => (h.img === null ? null : AV(`assets/hats/${h.img || h.id}.webp`));
  const available = (h) => !!src(h) && !h.later;                      // Reyes needs its picture before it can be given

  // Which seasonal gifts are due on this date (month is 1-12).
  function seasonDue(d) {
    const m = d.getMonth() + 1, day = d.getDate(), due = [];
    if (m === 12 || (m === 1 && day <= 5)) due.push('santa');
    if (m === 1 && day >= 6) due.push('santa', 'reyes');   // a player who missed December still gets both
    return due;
  }

  // Per-player state lives in the player's saved data: db.hats
  function state(db) {
    const s = (db.hats = db.hats || { owned: [], worn: null, earned: 0, pending: [] });
    s.parked = s.parked || [];
    s.owned.filter((id) => (get(id) || {}).later).forEach((id) => { if (!s.parked.includes(id)) s.parked.push(id); });
    s.owned = s.owned.filter((id) => !(get(id) || {}).later); s.pending = s.pending.filter((id) => s.owned.includes(id));
    if (s.worn && !s.owned.includes(s.worn)) s.worn = null;
    s.parked.filter((id) => get(id) && !get(id).later).forEach((id) => { s.owned.push(id); s.pending.push(id); });   // it is back: return it
    s.parked = s.parked.filter((id) => get(id) && get(id).later);
    return s;
  }
  function give(db, id, wear) {
    const s = state(db); if (s.owned.includes(id)) return false;
    s.owned.push(id); s.pending.push(id); if (wear) s.worn = id; return true;
  }
  // Call when a stage is completed (final = the level's final stage, passed): gives the next hat in the order;
  // when they are all won, a final gives the next coloured top hat. Returns the hat given, or null (→ bag of biscuits).
  function stageCompleted(db, final) {
    const s = state(db); s.earned += 1;
    let next = ORDER.find((id) => !s.owned.includes(id));
    if (!next && final) next = TOPHAT_COLORS.find((id) => !s.owned.includes(id) && available(get(id)));
    return next ? give(db, next, false) && next : null;
  }
  // Call when the player starts playing: seasonal gifts; they are put on Atlas straight away.
  function checkSeason(db, now, player) {
    const got = [], d = now || new Date(), b = birthdayOf(player);
    seasonDue(d).forEach((id) => { const h = get(id); if (h && available(h) && give(db, id, true)) got.push(id); });
    if (b && d >= b.from && give(db, b.hat, true)) got.push(b.hat);
    return got;
  }
  // French level finished: its hat. Also catches up levels finished before this prize existed.
  function frenchPrizes(db) {
    const got = [], fr = (db.topics && db.topics.fr) || {};
    Object.entries(FRENCH).forEach(([lvl, id]) => { const h = get(id); if (fr[lvl] && fr[lvl].finalDone && h && available(h) && give(db, id, false)) got.push(id); });
    const s = state(db), due = bicornesFor(frenchStages(db));
    while (FRENCH_COLORS.filter((id) => s.owned.includes(id)).length < due) {
      const id = FRENCH_COLORS.find((c) => !s.owned.includes(c)); if (!id || !give(db, id, false)) break; got.push(id); }
    return got;
  }
  // In French Atlas only wears bicornes (Gabriel, 2026-12-03): the one he has on if it is a bicorne,
  // otherwise the last bicorne won; with no bicorne won yet, no hat. His real choice is not changed.
  const isBicorne = (id) => id === 'bicorne' || /^bicorne-/.test(id || '');
  function frenchHat(s) { if (isBicorne(s.worn)) return s.worn; const b = s.owned.filter(isBicorne); return b.length ? b[b.length - 1] : null; }
  // In Italian Atlas only wears the gondolier hat (premios del Italiano, Gabriel 2026-12-09, D), like the bicornes in French:
  // the one he has on if it is a gondolier hat, otherwise the last one won (the cockade one comes later); none won, no hat.
  const ITALIAN_HAT = 'gondolier', ITALIAN_HATS = ['gondolier', 'gondolier-cockade'];
  const isItalianHat = (id) => ITALIAN_HATS.includes(id);
  function italianHat(s) { if (isItalianHat(s.worn) && get(s.worn)) return s.worn; const g = s.owned.filter((id) => isItalianHat(id) && get(id)); return g.length ? g[g.length - 1] : null; }
  function wear(db, id) { const s = state(db); s.worn = id && s.owned.includes(id) ? id : null; }
  function takePending(db) { const s = state(db); const p = s.pending.slice(); s.pending = []; return p; }

  // HTML: the sitting Atlas with a hat on (or none). cls sizes it.
  // extra (optional): clothes layers from ROPA.layers, { back, front } (back = behind Atlas, front = on top of him and his hat)
  function dog(id, cls, alt, extra) {
    if (id && (!get(id) || get(id).later)) id = null;
    const b = (extra && extra.back) || '', f = (extra && extra.front) || '';
    const p = posed('sitting', id);
    if (p) return `<div class="hatdog ${cls || ''}">${b}<img class="hd-dog" src="${AV('assets/atlas-sitting.webp')}" alt="${alt || 'Atlas'}" draggable="false" style="visibility:hidden"><img class="hd-full" src="${p.src}" alt="" draggable="false" style="left:${p.left}%;top:${p.top}%;width:${p.width}%">${f}</div>`;
    const h = id && get(id); const hs = h && src(h);
    return `<div class="hatdog ${cls || ''}">${b}<img class="hd-dog" src="${AV('assets/atlas-sitting.webp')}" alt="${alt || 'Atlas'}" draggable="false">${hs ? `<img class="hd-hat" src="${hs}" alt="" draggable="false" style="left:${h.x}%;top:${h.y}%;width:${h.w}%;transform:translate(-50%,-75%) rotate(${h.r}deg)">` : ''}${f}</div>`;
  }
  return { SIZE, LIST, ORDER, TOPHAT_COLORS, FRENCH, FRENCH_ALL, FRENCH_COLORS, frenchStages, bicornesFor, frenchSweetStage, box, get, src, available, seasonDue, birthdayOf, state, give, stageCompleted, checkSeason, frenchPrizes, isBicorne, frenchHat, ITALIAN_HAT, ITALIAN_HATS, isItalianHat, italianHat, wear, takePending, dog, posed, video };
})();
