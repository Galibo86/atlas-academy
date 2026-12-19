// Atlas Academy — sweets ("chuches") and clothes for Atlas (design D-20261203-ropa, approved 2026-12-04).
// Sweets are won in every language (lessons, stages, stars) and swapped for clothes in the wardrobe.
// Clothes go in slots (one thing per slot) and are drawn as see-through layers on top of the sitting Atlas.
window.ROPA = (function () {
  const HT = window.HATS;
  // How many sweets each thing gives (figures approved by Gabriel on 2026-12-04)
  const REWARD = { lesson: 2, perfect: 3, practice: 1, stage: 5, level: 10, frBag: 10, welcome: 40,
    // stage with no hat left to give: +5 more (bag); final with no hat or top hat left: +10 more (D-20261205-premios-etapa)
    bag: 5, bigBag: 10 };

  // Pictures that exist, per item: 'loose' = assets/ropa/<id>.png (wardrobe, cards),
  // 'sitting' = assets/ropa/atlas-sitting-<id>.png (layer over the sitting Atlas).
  // Add the name here when the artist's picture arrives (like the hat lists in hats.js): no 404s, no guessing.
  const CHUCHE_ART = true;                // true when assets/ui/galleta.png exists (until then: 🍪). The currency is shown as biscuits / galletas / galetes / biscuits
  const ART = {
    // fase 2 (P-20261204-03, aprobado 2026-12-13): layers of the other poses; pose names as in HATS (restStart = the rest-start photo)
    'scarf-xmas': ['loose', 'sitting', 'bone', 'celebrate', 'curious', 'happy', 'sad', 'verysad', 'worried', 'restStart', 'restEnd', 'celebStart', 'sadStart'],   // fase 1 2026-12-05; fase 2 completa (22/22, 2026-12-13)
    'santacoat': ['loose', 'sitting', 'bone', 'celebrate', 'curious', 'happy', 'sad', 'verysad', 'worried', 'restStart', 'restEnd', 'celebStart', 'sadStart'],   // fase 1 2026-12-05; fase 2 completa (22/22, 2026-12-13)
    'scarf-rock': ['loose', 'sitting'],       // P-20261205-01, revisado 2026-12-05
    'scarf-library': ['loose', 'sitting'],    // P-20261205-01, revisado 2026-12-05
    'scarf-spain': ['loose', 'sitting'],      // P-20261205-01, revisado 2026-12-05 (premio de castellano)
    'scarf-argentina': ['loose', 'sitting'],  // P-20261205-01 (premio de castellano)
    'scarf-catalonia': ['loose', 'sitting'],  // P-20261205-01 (premio de catalán)
    'scarf-france': ['loose', 'sitting'],     // P-20261205-01 (premio de francés)
    'sunglasses': ['loose', 'sitting', 'bone', 'celebrate', 'curious', 'happy', 'sad', 'verysad', 'worried', 'restStart', 'restEnd', 'celebStart', 'sadStart'],   // P-20261203-05 (gafas fase 1), revisado 2026-12-12: montura blanca; fase 2 completa (11 poses, P-20261204-04, OK de Gabriel 2026-12-19)
    'readglasses': ['loose', 'sitting', 'bone', 'celebrate', 'curious', 'happy', 'sad', 'verysad', 'worried', 'restStart', 'restEnd', 'celebStart', 'sadStart'],   // P-20261203-05 (gafas fase 1), revisado 2026-12-12; fase 2 completa (11 poses, P-20261204-04, OK de Gabriel 2026-12-19)
    'starglasses': ['loose', 'sitting', 'bone', 'celebrate', 'curious', 'happy', 'sad', 'verysad', 'worried', 'restStart', 'restEnd', 'celebStart', 'sadStart'],   // P-20261203-05 (gafas fase 1), revisado 2026-12-12: estrella rosa; fase 2 completa (11 poses, P-20261204-04, OK de Gabriel 2026-12-19)
    'scarf-italy': ['loose', 'sitting'],      // P-20261208-02 (premio del Italiano), revisado 2026-12-13
    'shirt-gondolier': ['loose', 'sitting'],  // P-20261208-02 (premio del Italiano), revisado 2026-12-13
    'flag-italy': ['loose'],                  // P-20261208-02 (premio del Italiano), revisado 2026-12-13: sin capa, Atlas no la lleva (Gabriel)
    'sunglasses-yellow': ['loose', 'sitting', 'bone', 'celebrate', 'curious', 'happy', 'sad', 'verysad', 'worried', 'restStart', 'restEnd', 'celebStart', 'sadStart'],   // P-20261212-04, revisado 2026-12-13 (tienda, 40); fase 2 completa (11 poses, P-20261204-04, OK de Gabriel 2026-12-19)
    'rockoutfit': ['loose', 'sitting'],       // P-20261212-02, revisado 2026-12-13 (premio del inglés, no se vende)
    'uniform-fr': ['loose', 'sitting'],       // P-20261212-03, revisado 2026-12-13 (premio de la final del nivel 4 de Francés)
    'duckring': ['loose', 'sitting'],         // P-20261212-05, aprobado 2026-12-13 (tienda, 50)
    'earmuffs': ['loose'],                    // P-20261214-01, suelto aprobado 2026-12-14 (designer): con candado y sin venderse hasta que haya capa (Gabriel, 2026-12-14)
    'rocketpack': ['loose'],                  // P-20261214-02, suelto aprobado 2026-12-14 (Gabriel + designer): con candado y sin venderse hasta que haya capa
    'scarf-stripes': ['loose', 'sitting'],    // P-20261205-01, bufanda de rayas aprobada 2026-12-14 10:08 (tienda, 40; conjunto Invierno)
    'guitar': ['loose'],                      // P-20261212-06, aprobado 2026-12-13 (tienda, 50): no layer, see WHOLE
  };
  // Items that are not a layer: with them on, the sitting Atlas is replaced by a whole picture (Gabriel, 2026-12-13:
  // with the bass on, his drawing of Atlas playing it is shown instead of the sitting Atlas; no hat, no other clothes).
  const WHOLE = { guitar: { src: 'assets/prizes/atlas-guitar.webp', w: 490, h: 640 } };
  // Shop (Gabriel, 2026-12-05): only what has a drawing is shown. Drawn and for sale → can be swapped;
  // drawn but not for sale yet ('soon') → "Coming soon"; no drawing at all → not shown (the shop must not look empty).
  // Test mode only (staging / ?dev / #dev): the PRUEBA panel has a "see everything" switch that shows every item,
  // drawn or not, and lets the undrawn ones be swapped with a placeholder. Off by default, also in staging.
  const PREVIEW_OK = !(/[?&]nino\b/.test(location.search) || location.hash === '#nino') && (/^staging--/.test(location.hostname) || /[?&]dev\b/.test(location.search) || location.hash === '#dev');
  const SEE_ALL_KEY = 'atlas-ver-todo';
  let seeAll = false; try { seeAll = PREVIEW_OK && localStorage.getItem(SEE_ALL_KEY) === '1'; } catch (e) { /* private mode */ }
  function setSeeAll(v) { seeAll = PREVIEW_OK && !!v; try { localStorage.setItem(SEE_ALL_KEY, seeAll ? '1' : '0'); } catch (e) { /* ignore */ } }
  // Just arrived: "New!" tag until NEW_DAYS days after the date (or until he has it).
  const NEW = { 'scarf-xmas': '2026-12-05', 'santacoat': '2026-12-05', 'scarf-rock': '2026-12-05', 'scarf-library': '2026-12-05',
    'sunglasses': '2026-12-13', 'readglasses': '2026-12-13', 'starglasses': '2026-12-13', 'sunglasses-yellow': '2026-12-13', 'duckring': '2026-12-14', 'guitar': '2026-12-14', 'scarf-stripes': '2026-12-14' };
  const NEW_DAYS = 21;
  // Seasonal item, shown big at the top of the shop during its season (month 12 = December; to = last day, month 1).
  const SEASONAL = [{ id: 'scarf-xmas', from: [12, 1], to: [1, 5] }];

  // slots: drawing order, back to front. 'scene' goes behind Atlas; the rest on top of him (and his hat).
  const SLOTS = ['scene', 'body', 'back', 'neck', 'ears', 'eyes', 'paw'];
  const n4 = (en, es, ca, fr) => ({ en, es, ca, fr });
  const ITEMS = [
    { id: 'scarf-xmas', slot: 'neck', price: 40, name: n4('Christmas scarf', 'Bufanda de Navidad', 'Bufanda de Nadal', 'Écharpe de Noël'), the: n4('the Christmas scarf', 'la bufanda de Navidad', 'la bufanda de Nadal', 'l’écharpe de Noël') },
    { id: 'santacoat', slot: 'body', price: 50, name: n4('Santa coat', 'Abrigo de Papá Noel', 'Abric de Pare Noel', 'Manteau du Père Noël'), the: n4('the Santa coat', 'el abrigo de Papá Noel', 'l’abric de Pare Noel', 'le manteau du Père Noël') },
    { id: 'sunglasses', slot: 'eyes', price: 40, name: n4('Sunglasses', 'Gafas de sol', 'Ulleres de sol', 'Lunettes de soleil'), the: n4('the sunglasses', 'las gafas de sol', 'les ulleres de sol', 'les lunettes de soleil') },
    { id: 'sunglasses-yellow', slot: 'eyes', price: 40, name: n4('Yellow sunglasses', 'Gafas de sol amarillas', 'Ulleres de sol grogues', 'Lunettes de soleil jaunes'), the: n4('the yellow sunglasses', 'las gafas de sol amarillas', 'les ulleres de sol grogues', 'les lunettes de soleil jaunes') },
    { id: 'duckring', slot: 'body', price: 50, name: n4('Duck rubber ring', 'Flotador de patito', 'Flotador d’aneguet', 'Bouée canard'), the: n4('the duck rubber ring', 'el flotador de patito', 'el flotador d’aneguet', 'la bouée canard') },
    { id: 'parasol', slot: 'scene', price: 50, name: n4('Beach parasol', 'Sombrilla', 'Para-sol', 'Parasol'), the: n4('the beach parasol', 'la sombrilla', 'el para-sol', 'le parasol') },
    { id: 'starglasses', slot: 'eyes', price: 40, name: n4('Rock star glasses', 'Gafas de estrella del rock', 'Ulleres d’estrella del rock', 'Lunettes de rock star'), the: n4('the rock star glasses', 'las gafas de estrella del rock', 'les ulleres d’estrella del rock', 'les lunettes de rock star') },
    { id: 'readglasses', slot: 'eyes', price: 40, name: n4('Reading glasses', 'Gafas de leer', 'Ulleres de llegir', 'Lunettes de lecture'), the: n4('the reading glasses', 'las gafas de leer', 'les ulleres de llegir', 'les lunettes de lecture') },
    { id: 'scarf-rock', slot: 'neck', price: 40, name: n4('Rock star scarf', 'Bufanda de estrella del rock', 'Bufanda d’estrella del rock', 'Écharpe de rock star'), the: n4('the rock star scarf', 'la bufanda de estrella del rock', 'la bufanda d’estrella del rock', 'l’écharpe de rock star') },
    { id: 'scarf-library', slot: 'neck', price: 40, name: n4('Library scarf', 'Bufanda de biblioteca', 'Bufanda de biblioteca', 'Écharpe de bibliothèque'), the: n4('the library scarf', 'la bufanda de biblioteca', 'la bufanda de biblioteca', 'l’écharpe de bibliothèque') },
    { id: 'scarf-stripes', slot: 'neck', price: 40, name: n4('Striped scarf', 'Bufanda de rayas', 'Bufanda de ratlles', 'Écharpe à rayures'), the: n4('the striped scarf', 'la bufanda de rayas', 'la bufanda de ratlles', 'l’écharpe à rayures') },
    // country scarves (D-20261205-premios-etapa, approved 2026-12-06): never sold, won by playing in their language
    // (prize = that language). They replace the red and blue scarves (2026-12-05).
    { id: 'scarf-spain', slot: 'neck', prize: 'es', name: n4('Spain scarf', 'Bufanda de España', 'Bufanda d’Espanya', 'Écharpe d’Espagne'), the: n4('the Spain scarf', 'la bufanda de España', 'la bufanda d’Espanya', 'l’écharpe d’Espagne') },
    { id: 'scarf-argentina', slot: 'neck', prize: 'es', name: n4('Argentina scarf', 'Bufanda de Argentina', 'Bufanda de l’Argentina', 'Écharpe d’Argentine'), the: n4('the Argentina scarf', 'la bufanda de Argentina', 'la bufanda de l’Argentina', 'l’écharpe d’Argentine') },
    { id: 'scarf-catalonia', slot: 'neck', prize: 'ca', name: n4('Catalonia scarf', 'Bufanda de Cataluña', 'Bufanda de Catalunya', 'Écharpe de Catalogne'), the: n4('the Catalonia scarf', 'la bufanda de Cataluña', 'la bufanda de Catalunya', 'l’écharpe de Catalogne') },
    { id: 'scarf-france', slot: 'neck', prize: 'fr', name: n4('France scarf', 'Bufanda de Francia', 'Bufanda de França', 'Écharpe de France'), the: n4('the France scarf', 'la bufanda de Francia', 'la bufanda de França', 'l’écharpe de France') },
    // Italian prizes (D-20261208-premios-italiano, approved by Gabriel 2026-12-09): never sold, won in Italian.
    // Drawn since 2026-12-13 (P-20261208-02): given at their moments (a moment closed before gives it at the next one).
    { id: 'scarf-italy', slot: 'neck', prize: 'it', name: n4('Italy scarf', 'Bufanda de Italia', 'Bufanda d’Itàlia', 'Écharpe d’Italie'), the: n4('the Italy scarf', 'la bufanda de Italia', 'la bufanda d’Itàlia', 'l’écharpe d’Italie') },
    { id: 'shirt-gondolier', slot: 'body', prize: 'it', name: n4('Gondolier shirt', 'Camiseta de gondolero', 'Samarreta de gondoler', 'Marinière de gondolier'), the: n4('the gondolier shirt', 'la camiseta de gondolero', 'la samarreta de gondoler', 'la marinière de gondolier') },
    // new clothes (Gabriel, 2026-12-12): never sold. Rock star outfit = a prize of English (23:41), won in the final
    // of «Present perfect» (decided by the team, 2026-12-13). Napoleonic uniform = prize of the final of French level 4.
    // Both in LEVEL_PRIZES.
    { id: 'rockoutfit', slot: 'body', prize: 'en', name: n4('Rock star outfit', 'Ropa de estrella del rock', 'Roba d’estrella del rock', 'Tenue de rock star'), the: n4('the rock star outfit', 'la ropa de estrella del rock', 'la roba d’estrella del rock', 'la tenue de rock star') },
    { id: 'uniform-fr', slot: 'body', prize: 'fr', name: n4('Napoleonic uniform', 'Uniforme napoleónico', 'Uniforme napoleònic', 'Uniforme napoléonien'), the: n4('the Napoleonic uniform', 'el uniforme napoleónico', 'l’uniforme napoleònic', 'l’uniforme napoléonien') },
    { id: 'flag-italy', slot: 'paw', prize: 'it', noWear: true, name: n4('Italian flag', 'Banderita de Italia', 'Banderola d’Itàlia', 'Drapeau italien'), the: n4('the Italian flag', 'la banderita de Italia', 'la banderola d’Itàlia', 'le drapeau italien') },
    // approved 2026-12-04: the guitar is drawn; book (no drawing yet) is not shown; earmuffs and rocket backpack have their
    // loose drawing but no layer yet: locked, not for sale, until the layer arrives (see ready(), Gabriel 2026-12-14)
    { id: 'guitar', slot: 'paw', price: 50, name: n4('Bass guitar', 'Bajo eléctrico', 'Baix elèctric', 'Guitare basse'), the: n4('the bass guitar', 'el bajo eléctrico', 'el baix elèctric', 'la guitare basse') },   // drawn as an electric bass (Gabriel, 2026-12-12)
    { id: 'book', slot: 'paw', price: 40, soon: true, name: n4('Book', 'Libro', 'Llibre', 'Livre'), the: n4('the book', 'el libro', 'el llibre', 'le livre') },
    { id: 'earmuffs', slot: 'ears', price: 40, name: n4('Earmuffs', 'Orejeras', 'Orelleres', 'Cache-oreilles'), the: n4('the earmuffs', 'las orejeras', 'les orelleres', 'les cache-oreilles') },
    { id: 'rocketpack', slot: 'back', price: 50, name: n4('Rocket backpack', 'Mochila cohete', 'Motxilla coet', 'Sac à dos fusée'), the: n4('the rocket backpack', 'la mochila cohete', 'la motxilla coet', 'le sac à dos fusée') }
  ];
  // Sets, one row each in the wardrobe. 'hat:<id>' = a hat (won as always, never bought); 'anyscarf' = any one-colour scarf.
  const SETS = [
    { id: 'xmas', name: n4('Christmas', 'Navidad', 'Nadal', 'Noël'), pieces: ['hat:santa', 'scarf-xmas', 'santacoat'] },
    { id: 'beach', name: n4('Beach', 'Playa', 'Platja', 'Plage'), pieces: ['sunglasses', 'sunglasses-yellow', 'duckring', 'parasol'] },   // yellow glasses moved here from the «Glasses» row (Gabriel, 2026-12-14)
    { id: 'rock', name: n4('Rock star', 'Estrella del rock', 'Estrella del rock', 'Star du rock'), pieces: ['starglasses', 'guitar', 'scarf-rock', 'rockoutfit'] },
    { id: 'library', name: n4('Library', 'Biblioteca', 'Biblioteca', 'Bibliothèque'), pieces: ['readglasses', 'scarf-library', 'book'] },
    { id: 'winter', name: n4('Winter', 'Invierno', 'Hivern', 'Hiver'), pieces: ['scarf-stripes', 'earmuffs'] },
    { id: 'space', name: n4('Space', 'Espacio', 'Espai', 'Espace'), pieces: ['rocketpack'] },   // the astronaut helmet was dropped (Gabriel, 2026-12-06)
    { id: 'napoleon', name: n4('Napoleon’s soldier', 'Soldado de Napoleón', 'Soldat de Napoleó', 'Soldat de Napoléon'), pieces: ['hat:bicorne', 'uniform-fr', 'scarf-france'] },   // Gabriel, 2026-12-12
    { id: 'gondolier', name: n4('Gondolier', 'Gondolero', 'Gondoler', 'Gondolier'), pieces: ['hat:gondolier', 'shirt-gondolier'] },   // Italian prizes (shown once drawn)
    { id: 'scarves', row: true, name: n4('Scarves', 'Bufandas', 'Bufandes', 'Écharpes'), pieces: ['scarf-spain', 'scarf-argentina', 'scarf-catalonia', 'scarf-france', 'scarf-italy'] },   // not a set: where the country scarves live
    { id: 'things', row: true, name: n4('Prizes', 'Premios', 'Premis', 'Prix'), pieces: ['flag-italy'] }   // not a set: prizes Atlas doesn't wear (the Italian flag); shown so every drawn item is in the wardrobe (Gabriel, 2026-12-14)
    // the «Glasses» row is gone (Gabriel, 2026-12-14: a set with only glasses makes no sense): the yellow glasses are in Beach
  ];
  // names in Italian (the wardrobe can be opened from the Italian map): [name, the]
  const IT = { 'scarf-xmas': ['Sciarpa di Natale', 'la sciarpa di Natale'], santacoat: ['Cappotto di Babbo Natale', 'il cappotto di Babbo Natale'],
    sunglasses: ['Occhiali da sole', 'gli occhiali da sole'], 'sunglasses-yellow': ['Occhiali da sole gialli', 'gli occhiali da sole gialli'],
    rockoutfit: ['Vestiti da rockstar', 'i vestiti da rockstar'], 'uniform-fr': ['Uniforme napoleonica', 'l’uniforme napoleonica'], duckring: ['Ciambella a paperella', 'la ciambella a paperella'], parasol: ['Ombrellone', 'l’ombrellone'],
    starglasses: ['Occhiali da rockstar', 'gli occhiali da rockstar'], readglasses: ['Occhiali da lettura', 'gli occhiali da lettura'],
    'scarf-rock': ['Sciarpa da rockstar', 'la sciarpa da rockstar'], 'scarf-library': ['Sciarpa da biblioteca', 'la sciarpa da biblioteca'], 'scarf-stripes': ['Sciarpa a righe', 'la sciarpa a righe'],
    'scarf-spain': ['Sciarpa della Spagna', 'la sciarpa della Spagna'], 'scarf-argentina': ['Sciarpa dell’Argentina', 'la sciarpa dell’Argentina'],
    'scarf-catalonia': ['Sciarpa della Catalogna', 'la sciarpa della Catalogna'], 'scarf-france': ['Sciarpa della Francia', 'la sciarpa della Francia'],
    'scarf-italy': ['Sciarpa dell’Italia', 'la sciarpa dell’Italia'], 'shirt-gondolier': ['Maglia da gondoliere', 'la maglia da gondoliere'], 'flag-italy': ['Bandierina italiana', 'la bandierina italiana'],
    guitar: ['Basso elettrico', 'il basso elettrico'], book: ['Libro', 'il libro'], earmuffs: ['Paraorecchie', 'i paraorecchie'], rocketpack: ['Zaino razzo', 'lo zaino razzo'] };
  ITEMS.forEach((it) => { if (IT[it.id]) { it.name.it = IT[it.id][0]; it.the.it = IT[it.id][1]; } });
  const IT_SETS = { xmas: 'Natale', beach: 'Spiaggia', rock: 'Rockstar', library: 'Biblioteca', winter: 'Inverno', space: 'Spazio', gondolier: 'Gondoliere', scarves: 'Sciarpe', napoleon: 'Soldato di Napoleone', glasses: 'Occhiali', things: 'Premi' };
  SETS.forEach((st) => { if (IT_SETS[st.id]) st.name.it = IT_SETS[st.id]; });
  // hats that cover other slots (none now: the astronaut helmet, which covered glasses and earmuffs, was dropped)
  const HIDDEN_BY = {};
  // country scarves: which ones each language gives, in order (one per stage / final; Spain first, then Argentina)
  const COUNTRY = { es: ['scarf-spain', 'scarf-argentina'], ca: ['scarf-catalonia'], fr: ['scarf-france'] };
  // what Atlas may wear in Italian: only the Italian pieces (premios del Italiano, D), with the gondolier hat
  const ITALIAN_OK = ['scarf-italy', 'shirt-gondolier', 'flag-italy'];
  // Italian prize moments (D-20261208-premios-italiano): level 1 = moments 0-3 (3 stages + final), level 2 = 4-7.
  // A piece without its drawing yet is not given: that moment gives a bag, and the piece comes at the next Italian
  // moment Feli closes once it exists (like the coloured top hats).
  const IT_PRIZES = [{ at: 0, hat: 'gondolier' }, { at: 3, item: 'scarf-italy' }, { at: 6, item: 'flag-italy' }, { at: 7, item: 'shirt-gondolier' },
    { at: 12, hat: 'gondolier-cockade' }];   // final of «Parole gemelle» (prizeBase 8 + 4 stages): the tricolour cockade (Gabriel, question 11, 2026-12-12)
  // what Atlas may wear in French (there he wears no clothes, design D-20261203-ropa): the France scarf, with his bicorne
  // and the Napoleonic uniform, the French prize (decisión de desarrollo, 2026-12-13)
  const FRENCH_OK = ['scarf-france', 'uniform-fr'];
  // prizes for the final of a topic level (its star): level id → item. Also for whoever already had that star when the
  // drawing arrived (checked when the app starts and after each session), like the bicorne of level 1.
  const LEVEL_PRIZES = { 'fr-time': { lang: 'fr', item: 'uniform-fr' },
    // rock star outfit: final of «Present perfect» (designer + desarrollo by Gabriel's delegation, 2026-12-13 21:00), as well as its usual prize
    'perfect': { lang: 'en', item: 'rockoutfit' } };
  // items taken out of the shop: whoever had one gets its biscuits back (red and blue scarves, 2026-12-05)
  const GONE = { 'scarf-red': 40, 'scarf-blue': 40 };

  const get = (id) => ITEMS.find((x) => x.id === id);
  const getSet = (id) => SETS.find((x) => x.id === id);
  const art = (it) => ART[it.id] || [];
  const drawn = (it) => art(it).includes('loose');
  const src = (it) => AV(`assets/ropa/${it.id}.webp`);
  // all its pictures: the loose drawing and the layer over the sitting Atlas (or the whole picture, or none needed: not worn).
  // Until then it is shown locked and cannot be bought (Gabriel, chat 2026-12-14); when the layer arrives the lock goes by itself.
  const ready = (it) => !!it && drawn(it) && (art(it).includes('sitting') || !!WHOLE[it.id] || !!it.noWear);
  const buyable = (it) => !!it && !it.soon && !it.prize && (ready(it) || seeAll);
  // shown in the shop: drawn, or already his (bought before), or everything with the test switch on
  const visible = (db, it) => !!it && (seeAll || drawn(it) || state(db).owned.includes(it.id));
  function isNew(it, now) { const d = it && NEW[it.id]; if (!d) return false; const t = (now || new Date()).getTime() - new Date(d + 'T00:00:00').getTime(); return t >= 0 && t < NEW_DAYS * 864e5; }
  // the seasonal item for this date (only if it can be shown); md = month * 100 + day, the season may cross New Year
  function seasonal(db, now) {
    const d = now || new Date(), md = (d.getMonth() + 1) * 100 + d.getDate();
    const s = SEASONAL.find((x) => { const a = x.from[0] * 100 + x.from[1], b = x.to[0] * 100 + x.to[1]; return a <= b ? md >= a && md <= b : md >= a || md <= b; });
    const it = s && get(s.id); return it && visible(db, it) ? it : null;
  }
  const isScarf = (id) => /^scarf-/.test(id) && !!(get(id) || {}).color;

  // ---------- per-player state (in the player's saved data) ----------
  function sweets(db) {
    const s = (db.chuches = db.chuches || { n: 0, total: 0, shown: 0, bag: null, bagCard: false });
    if (typeof s.shown !== 'number') s.shown = s.n;
    return s;
  }
  function state(db) {
    const s = (db.ropa = db.ropa || { owned: [], worn: {}, goal: null, told: [], sets: [] });
    (s.owned || []).filter((id) => GONE[id] && !get(id)).forEach((id) => { const c = sweets(db); c.n += GONE[id]; c.shown += GONE[id]; });
    s.won = s.won || [];
    s.owned = s.owned.filter((id) => get(id)); s.told = s.told || []; s.sets = s.sets || []; s.worn = s.worn || {};
    Object.keys(s.worn).forEach((k) => { const it = get(s.worn[k]); if (!it || it.slot !== k || !s.owned.includes(it.id)) delete s.worn[k]; });
    if (s.goal && (!get(s.goal) || s.owned.includes(s.goal))) s.goal = null;
    return s;
  }
  function add(db, n) { const s = sweets(db); n = Math.max(0, Math.round(n)); s.n += n; s.total += n; return n; }

  // Did this player have progress before sweets existed? (at least one stage finished, in any language)
  function hadProgress(db) {
    const langs = Object.values(db.langs || {}).some((l) => l && (l.stagesDone > 0 || l.finalDone));
    const topics = Object.values(db.topics || {}).some((t) => Object.values(t || {}).some((x) => x && (x.stage > 0 || x.finalDone)));
    return langs || topics;
  }
  // Welcome bag: once per player, only for players who already had progress. New players start at 0.
  function welcome(db) {
    const s = sweets(db); if (s.bag) return false;
    if (hadProgress(db)) { add(db, REWARD.welcome); s.bag = 'given'; s.bagCard = true; s.shown = s.n - REWARD.welcome; return true; }
    s.bag = 'no'; return false;
  }

  // Sweets for a finished session. res: { kind: 'lesson' | 'practice' | 'final', allPerfect, stageCompleted }
  function reward(db, res) {
    const out = { lesson: 0, stage: 0, level: 0, frBag: 0 };
    if (res.kind === 'practice') out.lesson = REWARD.practice;
    else if (res.kind === 'lesson') out.lesson = res.allPerfect ? REWARD.perfect : REWARD.lesson;
    if (res.stageCompleted) out.stage = REWARD.stage;
    if (res.kind === 'final') out.level = REWARD.level;
    if (res.frBag) out.frBag = REWARD.frBag;
    if (res.bag) out.bag = res.kind === 'final' ? REWARD.bigBag : REWARD.bag;
    out.total = add(db, out.lesson + out.stage + out.level + out.frBag + (out.bag || 0));
    return out;
  }

  // ---------- owning, wearing ----------
  const owns = (db, id) => state(db).owned.includes(id);
  function hatOwned(db, id) { return HT.state(db).owned.includes(id); }
  function give(db, id) { const s = state(db); if (!get(id) || s.owned.includes(id)) return false; s.owned.push(id); if (s.goal === id) s.goal = null; return true; }
  function take(db, id) { const s = state(db); s.owned = s.owned.filter((x) => x !== id); Object.keys(s.worn).forEach((k) => { if (s.worn[k] === id) delete s.worn[k]; }); s.told = s.told.filter((x) => x !== id); }
  function canBuy(db, id) { const it = get(id); return buyable(it) && !owns(db, id) && sweets(db).n >= it.price; }
  function buy(db, id) { if (!canBuy(db, id)) return false; sweets(db).n -= get(id).price; give(db, id); return true; }
  // one thing per slot: putting something on replaces what was in that slot
  function wear(db, id) { const s = state(db), it = get(id); if (!it || !s.owned.includes(id)) return; s.worn[it.slot] = id; }
  function takeOff(db, id) { const s = state(db), it = get(id); if (it && s.worn[it.slot] === id) delete s.worn[it.slot]; }
  const wearing = (db, id) => { const it = get(id); return !!it && state(db).worn[it.slot] === id; };

  // Country scarf for a stage or final finished in its language (also a whole Practise in Catalan: Gabriel,
  // 2026-12-06, so Catalan is not left without its prize once Numbers is finished). One per moment.
  // r: { stage, final, practice }. Returns the scarf given, or null. Its card waits for the map.
  function countryPrize(db, lang, r) {
    if (!r || !(r.stage || r.final || (r.practice && lang === 'ca'))) return null;
    const id = (COUNTRY[lang] || []).find((x) => !owns(db, x) && drawn(get(x)));
    if (!id || !give(db, id)) return null;
    state(db).won.push(id); return id;
  }

  // An Italian stage or final closed (at = its prize moment): the first prize due by now that exists and he doesn't have.
  // Returns the hat or item given, or null (→ the session gives a bag of biscuits). Item cards wait for the map.
  function italianPrize(db, at) {
    for (const p of IT_PRIZES) {
      if (p.at > at) continue;
      if (p.hat) { const h = HT.get(p.hat); if (h && HT.available(h) && HT.give(db, p.hat, false)) return p.hat; continue; }
      const it = get(p.item);
      if (it && !owns(db, p.item) && drawn(it) && give(db, p.item)) { state(db).won.push(p.item); return p.item; }
    }
    return null;
  }

  // finals already won (topicDone(lang, levelId) → true) whose prize exists and he doesn't have: give them. Cards wait for the map.
  function levelPrizes(db, topicDone) {
    const got = [];
    Object.entries(LEVEL_PRIZES).forEach(([lvl, p]) => { const it = get(p.item);
      if (it && drawn(it) && !owns(db, p.item) && topicDone(p.lang, lvl) && give(db, p.item)) { state(db).won.push(p.item); got.push(p.item); } });
    return got;
  }

  // ---------- sets ----------
  function pieceOwned(db, p) {
    if (p.startsWith('hat:')) return hatOwned(db, p.slice(4));
    if (p === 'anyscarf') return state(db).owned.some(isScarf);
    return owns(db, p);
  }
  // a piece of a set can be shown in the shop: hats with their picture, clothes that are visible, any scarf if one is
  function pieceVisible(db, p) {
    if (p.startsWith('hat:')) { const h = HT.get(p.slice(4)); return !!h && (seeAll || (!h.later && !!HT.src(h)) || hatOwned(db, h.id)); }
    if (p === 'anyscarf') return seeAll || ITEMS.some((it) => isScarf(it.id) && visible(db, it));
    return visible(db, get(p));
  }
  // Wardrobe order (Gabriel, chat 2026-12-14): sets with every piece ready on top, then the half-done ones, then the
  // rows (Scarves, Prizes), and sets with one ready piece or none at the end. Same order as SETS inside each group.
  function pieceReady(p) {
    if (p.startsWith('hat:')) { const h = HT.get(p.slice(4)); return !!h && !h.later && !!HT.src(h); }
    return ready(get(p));
  }
  function setRank(st) {
    if (st.row) return 2;
    const n = st.pieces.filter(pieceReady).length;
    return n === st.pieces.length ? 0 : n >= 2 ? 1 : 3;
  }
  function orderedSets() { return SETS.map((st, i) => ({ st, i, r: setRank(st) })).sort((a, b) => a.r - b.r || a.i - b.i).map((x) => x.st); }
  // "1 of 3": pieces he has of the set, out of all its pieces (also the ones not drawn yet)
  function setProgress(db, setId) { const st = getSet(setId); return st ? { have: st.pieces.filter((p) => pieceOwned(db, p)).length, of: st.pieces.length } : null; }
  function setComplete(db, setId) { const st = getSet(setId); return !!st && !st.row && st.pieces.every((p) => pieceOwned(db, p)); }
  // put on every piece of a set (the hat too); for "any scarf" the one he is wearing, or the first he owns
  function wearSet(db, setId) {
    const st = getSet(setId); if (!st) return; const s = state(db);
    st.pieces.forEach((p) => {
      if (p.startsWith('hat:')) { if (hatOwned(db, p.slice(4))) HT.wear(db, p.slice(4)); return; }
      if (p === 'anyscarf') { if (!isScarf(s.worn.neck)) { const sc = s.owned.find(isScarf); if (sc) wear(db, sc); } return; }
      // two pieces for the same slot (Beach: two pairs of sunglasses): keep the one he has on, otherwise the first of the set
      const it = get(p); if (it && s.worn[it.slot] && s.worn[it.slot] !== p && st.pieces.includes(s.worn[it.slot])) return;
      wear(db, p);
    });
  }
  function setsOf(id) { return SETS.filter((st) => !st.row && (st.pieces.includes(id) || (isScarf(id) && st.pieces.includes('anyscarf')) || st.pieces.includes('hat:' + id))); }
  // sets that are complete now and whose card has not been shown yet (marks them as shown)
  function newSets(db, onlyFor) {
    const s = state(db), out = [];
    (onlyFor ? setsOf(onlyFor) : SETS).forEach((st) => { if (!st.row && !s.sets.includes(st.id) && setComplete(db, st.id)) { s.sets.push(st.id); out.push(st.id); } });
    return out;
  }

  // ---------- goal ----------
  // the item shown in the map bar: the one he picked, otherwise the cheapest one he can get and doesn't have
  function goal(db) {
    const s = state(db);
    if (s.goal && buyable(get(s.goal)) && !s.owned.includes(s.goal)) return get(s.goal);
    return ITEMS.filter((it) => buyable(it) && !s.owned.includes(it.id)).sort((a, b) => a.price - b.price)[0] || null;
  }
  function setGoal(db, id) { const s = state(db); s.goal = s.goal === id ? null : id; }

  // ---------- cards waiting for the map (never over an exercise) ----------
  // order after hats: welcome bag → "you've got enough sweets for…" → set complete
  function takeCards(db) {
    const c = sweets(db), s = state(db), out = [];
    s.won.splice(0).forEach((id) => { if (get(id)) out.push({ card: 'prize', id }); });
    if (c.bagCard) { c.bagCard = false; out.push({ card: 'bag' }); }
    const g = goal(db);
    if (g && c.n >= g.price && !s.told.includes(g.id)) { s.told.push(g.id); out.push({ card: 'enough', id: g.id }); }
    newSets(db).forEach((id) => out.push({ card: 'set', id }));
    return out;
  }

  // ---------- drawing ----------
  // Layers use the same canvas as the sitting Atlas with a hat: 40 px wider, 160 px taller, Atlas at x=20, y=160.
  // worn: { slot: id }; hat: the hat on his head; opts.scene: draw the parasol (only wardrobe and front page).
  // opts.pose: another pose than the sitting one (fase 2: happy, bone, restStart…); opts.cls: class of each layer
  const POSE_FILE = { restStart: 'rest-start', restEnd: 'rest-end', celebStart: 'celebrate-start', sadStart: 'sad-start' };
  function layers(worn, hat, opts) {
    opts = opts || {}; const pose = opts.pose || 'sitting', file = POSE_FILE[pose] || pose;
    const box = HT.box(pose); const hide = HIDDEN_BY[hat] || [], lc = opts.cls || 'hd-layer';
    const img = (it, cls) => `<img class="${lc} ${cls}" src="${AV(`assets/ropa/atlas-${file}-${it.id}.webp`)}" alt="" draggable="false" onerror="if(/\.webp(\?|$)/.test(this.src))this.src=this.src.replace(/\.webp(\?.*)?$/,'.png');else this.remove()" style="left:${box.left}%;top:${box.top}%;width:${box.width}%">`;
    let back = '', front = '';
    SLOTS.forEach((slot) => {
      const it = get(worn[slot]); if (!it || hide.includes(slot) || !art(it).includes(pose)) return;   // no layer drawn yet: Atlas shows without it
      if (slot === 'scene') { if (opts.scene) back += img(it, 'hd-back'); } else front += img(it, 'hd-front');
    });
    return { back, front };
  }
  // the sitting Atlas with his hat and clothes. worn = null → no clothes
  function dog(hat, worn, cls, alt, opts) {
    const wid = worn && Object.values(worn).find((id) => WHOLE[id] && drawn(get(id)));
    if (wid) return `<div class="hatdog ${cls || ''}"><img class="hd-dog hd-whole" src="${AV(WHOLE[wid].src)}" alt="${alt || 'Atlas'}" draggable="false" onerror="if(/\.webp(\?|$)/.test(this.src))this.src=this.src.replace(/\.webp(\?.*)?$/,'.png')"></div>`;
    return HT.dog(hat, cls, alt, worn ? layers(worn, hat, opts) : null);
  }
  // the item on its own: its drawing, or a clean placeholder (its name in a dashed box) until the drawing exists
  function pic(it, lang, cls) {
    const nm = String(it.name[lang] || it.name.en).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
    if (drawn(it)) return `<span class="rpic ${cls || ''}"><img src="${src(it)}" alt="${nm}" draggable="false" onerror="if(/\.webp(\?|$)/.test(this.src))this.src=this.src.replace(/\.webp(\?.*)?$/,'.png');else{this.parentNode.classList.add('ph');this.remove()}"><em>${nm}</em></span>`;
    return `<span class="rpic ph ${cls || ''}"><em>${nm}</em></span>`;
  }

  return { REWARD, ART, WHOLE, COUNTRY, FRENCH_OK, ITALIAN_OK, IT_PRIZES, LEVEL_PRIZES, levelPrizes, italianPrize, countryPrize, CHUCHE_ART, PREVIEW_OK, get PREVIEW() { return seeAll; }, get seeAll() { return seeAll; }, setSeeAll, NEW, SEASONAL, visible, isNew, seasonal, pieceVisible, setProgress, SLOTS, ITEMS, SETS, HIDDEN_BY, get, getSet, drawn, ready, orderedSets, buyable, src, isScarf, sweets, state, add, hadProgress, welcome, reward,
    owns, give, take, canBuy, buy, wear, takeOff, wearing, pieceOwned, setComplete, wearSet, setsOf, newSets, goal, setGoal, takeCards, layers, dog, pic };
})();
