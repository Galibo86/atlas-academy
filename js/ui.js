// Atlas Academy — screens and game interaction
(function () {
  const C = window.CONTENT, CFG = C.config, LE = window.LEARN, HT = window.HATS, RO = window.ROPA, SG = window.SEGUE, RT = window.RETO;
  const $ = (id) => document.getElementById(id);
  const stage = $('stage'), view = $('view');
  // Pictures are served as WebP (~15 % of the PNG weight, same look). If a .webp is missing (a new delivery not converted yet),
  // fall back to the .png the artist delivered. Images with their own onerror handle it themselves.
  document.addEventListener('error', (e) => { const t = e.target;
    if (t && t.tagName === 'IMG' && !t.hasAttribute('onerror') && /\.webp(\?|$)/.test(t.src)) t.src = t.src.replace(/\.webp(\?.*)?$/, '.png'); }, true);
  const IMG = { happy: 'assets/atlas-happy.webp', curious: 'assets/atlas-curious.webp', worried: 'assets/atlas-worried.webp', sad: 'assets/atlas-sad.webp',
    verysad: 'assets/atlas-verysad.webp', celebrate: 'assets/atlas-celebrate.webp', sitting: 'assets/atlas-sitting.webp', bone: 'assets/atlas-bone.webp',
    restStart: 'assets/atlas-rest-start.jpg', restEnd: 'assets/atlas-rest-end.jpg', celebStart: 'assets/atlas-celebrate-start.jpg', sadStart: 'assets/atlas-sad-start.jpg' };
  Object.keys(IMG).forEach((k) => { IMG[k] = AV(IMG[k]); });
  // stills cut from the first/last frame of each clip, so photo <-> video swaps don't jump (value = shown width)
  const FRAME = { restStart: 340, restEnd: 340, celebStart: 300, sadStart: 340 };
  Object.values(IMG).forEach((s) => { const i = new Image(); i.src = s; });
  // Spanish QWERTY, like a real keyboard in Spain (Gabriel, 2026-12-05). Ñ next to L only in Spanish; other accents in their own row.
  const QWERTY = (lang) => ['qwertyuiop', lang === 'es' ? 'asdfghjklñ' : 'asdfghjkl', 'zxcvbnm'].map((r) => r.split(''));
  const BONE = (cls) => `<svg class="${cls || ''}" viewBox="-1 -1 26 18" aria-hidden="true"><path d="M5 2a3 3 0 0 1 3 2.5h8A3 3 0 1 1 19 9a3 3 0 1 1-3 2.5H8A3 3 0 1 1 5 9a3 3 0 1 1 0-7z" fill="#FF9F1C" stroke="#D97A00" stroke-width="1"/></svg>`;
  const PAW = (c) => `<svg viewBox="0 0 22 22" aria-hidden="true"><g fill="${c}"><ellipse cx="11" cy="14.5" rx="5.6" ry="5"/><circle cx="4.3" cy="8.3" r="2.5"/><circle cx="8.8" cy="4.2" r="2.5"/><circle cx="13.2" cy="4.2" r="2.5"/><circle cx="17.7" cy="8.3" r="2.5"/></g></svg>`;
  const HANGER = '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 7a2 2 0 1 1 2-2c0 1-2 1.5-2 3l9 6.5a1.4 1.4 0 0 1-.8 2.5H3.8a1.4 1.4 0 0 1-.8-2.5L12 8"/></svg>';
  const BACK = '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#1B2A4A" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>';
  // keep short endings together: no lonely "…" or last word on its own line
  const tidy = (s) => String(s).replace(/ (…|»|”|\?|!)/g, '\u00A0$1').replace(/ (\S{1,8})$/, '\u00A0$1');
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  // the player's name replaces "Feli" in every text
  const NAME = () => (LE.player() ? LE.player().name : '');
  const swapName = (v) => (typeof v === 'string' ? (NAME() ? v.replace(/Feli/g, NAME()) : v.replace(/,? ?Feli/g, '').replace(/ ([!?])/g, '\u00A0$1'))
    : typeof v === 'function' ? (...a) => swapName(v(...a)) : Array.isArray(v) ? v.map(swapName) : v);
  const T = (lang) => new Proxy(C.ui[lang], { get: (o, k) => swapName(o[k]) });

  function fit() {
    const s = Math.min(window.innerWidth / 1280, window.innerHeight / 800);
    stage.style.transform = `translate(-50%,-50%) scale(${s})`;
  }

  // ---------- hats ----------
  const HX = {
    en: { wardrobe: 'Atlas’s wardrobe', newHat: 'New hat!', earned: 'You finished a stage — this is for Atlas.', wearIt: 'Put it on Atlas', later: 'Later', great: 'Great!',
      christmas: 'Merry Christmas! A present for Atlas.', reyes: 'The Three Kings brought Atlas a present!', none: 'No hat', locked: 'Finish a stage to win it', dec: 'Comes in December', jan: 'Comes on 6 January', bday: (n) => `Happy birthday${n ? ', ' + n : ''}! A present from Atlas.`, french: 'Bravo! You finished French level 1.', frStage: 'Bravo! You finished a French stage.', finalHat: 'You won the star — a new top hat for Atlas!', bdayHint: 'Comes on your birthday', frHint: 'Finish French level 1', itHint: 'Win it in Italian', frColorHint: 'Win it in French', starHint: 'Win a final with all the hats', italian: 'Bravo! You finished an Italian stage.', soon: 'Coming soon', looks: 'Looking good, Atlas!', seeWard: 'Open the wardrobe',
      count: (a, b) => `${a} of ${b} hats`, open: 'Wardrobe' },
    es: { wardrobe: 'El armario de Atlas', newHat: '¡Nuevo gorro!', earned: 'Has terminado una etapa: esto es para Atlas.', wearIt: 'Pónselo a Atlas', later: 'Luego', great: '¡Genial!',
      christmas: '¡Feliz Navidad! Un regalo para Atlas.', reyes: '¡Los Reyes le han traído un regalo a Atlas!', none: 'Sin gorro', locked: 'Termina una etapa para ganarlo', dec: 'Llega en diciembre', jan: 'Llega el 6 de enero', bday: (n) => `¡Feliz cumpleaños${n ? ', ' + n : ''}! Un regalo de Atlas.`, french: '¡Bravo! Has terminado el nivel 1 de Francés.', frStage: '¡Bravo! Has terminado una etapa de Francés.', finalHat: '¡Has ganado la estrella: una chistera nueva para Atlas!', bdayHint: 'Llega en tu cumpleaños', frHint: 'Termina el nivel 1 de Francés', itHint: 'Se gana en italiano', frColorHint: 'Se gana en francés', starHint: 'Gana una final con todos los gorros', italian: '¡Bravo! Has terminado una etapa de Italiano.', soon: 'Próximamente', looks: '¡Qué guapo está Atlas!', seeWard: 'Ver el armario',
      count: (a, b) => `${a} de ${b} gorros`, open: 'Armario' },
    ca: { wardrobe: 'L’armari de l’Atlas', newHat: 'Barret nou!', earned: 'Has acabat una etapa: això és per a l’Atlas.', wearIt: 'Posa-li a l’Atlas', later: 'Després', great: 'Genial!',
      christmas: 'Bon Nadal! Un regal per a l’Atlas.', reyes: 'Els Reis li han portat un regal a l’Atlas!', none: 'Sense barret', locked: 'Acaba una etapa per guanyar-lo', dec: 'Arriba al desembre', jan: 'Arriba el 6 de gener', bday: (n) => `Per molts anys${n ? ', ' + n : ''}! Un regal de l’Atlas.`, french: 'Bravo! Has acabat el nivell 1 de Francès.', frStage: 'Bravo! Has acabat una etapa de Francès.', finalHat: 'Has guanyat l’estrella: un barret de copa nou per a l’Atlas!', bdayHint: 'Arriba pel teu aniversari', frHint: 'Acaba el nivell 1 de Francès', itHint: 'Es guanya en italià', frColorHint: 'Es guanya en francès', starHint: 'Guanya una final amb tots els barrets', italian: 'Bravo! Has acabat una etapa d’Italià.', soon: 'Properament', looks: 'Que guapo que està l’Atlas!', seeWard: 'Veure l’armari',
      count: (a, b) => `${a} de ${b} barrets`, open: 'Armari' } };
  HX.fr = { wardrobe: 'L’armoire d’Atlas', newHat: 'Nouveau chapeau !', earned: 'Tu as fini une étape : c’est pour Atlas.', wearIt: 'Mets-le à Atlas', later: 'Plus tard', great: 'Super !',
    christmas: 'Joyeux Noël ! Un cadeau pour Atlas.', reyes: 'Les Rois mages ont apporté un cadeau à Atlas !', none: 'Sans chapeau', locked: 'Finis une étape pour le gagner', dec: 'Arrive en décembre', jan: 'Arrive le 6 janvier', bday: (n) => `Joyeux anniversaire${n ? ', ' + n : ''} ! Un cadeau d’Atlas.`, french: 'Bravo ! Tu as fini le niveau 1 de français.', frStage: 'Bravo ! Tu as fini une étape de français.', finalHat: 'Tu as gagné l’étoile : un nouveau haut-de-forme pour Atlas !', bdayHint: 'Arrive pour ton anniversaire', frHint: 'Finis le niveau 1 de français', itHint: 'À gagner en italien', frColorHint: 'À gagner en français', starHint: 'Gagne une finale avec tous les chapeaux', italian: 'Bravo ! Tu as fini une étape d’italien.', soon: 'Bientôt', looks: 'Qu’il est beau, Atlas !', seeWard: 'Voir l’armoire',
    count: (a, b) => `${a} chapeaux sur ${b}`, open: 'Armoire' };
  HX.it = { wardrobe: 'L’armadio di Atlas', newHat: 'Cappello nuovo!', earned: 'Hai finito una tappa: è per Atlas.', wearIt: 'Mettilo ad Atlas', later: 'Dopo', great: 'Che bello!',
    christmas: 'Buon Natale! Un regalo per Atlas.', reyes: 'I Re Magi hanno portato un regalo ad Atlas!', none: 'Senza cappello', locked: 'Finisci una tappa per vincerlo', dec: 'Arriva a dicembre', jan: 'Arriva il 6 gennaio', bday: (n) => `Buon compleanno${n ? ', ' + n : ''}! Un regalo di Atlas.`, french: 'Bravo! Hai finito il livello 1 di francese.', frStage: 'Bravo! Hai finito una tappa di francese.', finalHat: 'Hai vinto la stella: un cilindro nuovo per Atlas!', bdayHint: 'Arriva per il tuo compleanno', frHint: 'Finisci il livello 1 di francese', itHint: 'Si vince in italiano', frColorHint: 'Si vince in francese', starHint: 'Vinci una finale con tutti i cappelli', italian: 'Bravo! Hai finito una tappa di italiano.', soon: 'Presto', looks: 'Che bello, Atlas!', seeWard: 'Vedi l’armadio',
    count: (a, b) => `${a} cappelli su ${b}`, open: 'Armadio' };
  const HL = () => HX[['en', 'es', 'ca', 'fr', 'it'].includes(document.documentElement.lang) ? document.documentElement.lang : 'en'];
  // ---------- sweets and clothes (design D-20261203-ropa) ----------
  const SX = {
    en: { sweets: 'Biscuits', got: (n) => `+${n} ${n === 1 ? 'biscuit' : 'biscuits'}`, more: (n) => `${n} more to go`, goal: 'My goal', enough: (the) => `You’ve got enough biscuits for ${the}!`,
      bag: 'A bag of biscuits for you, Feli!', swap: 'Swap', confirm: (n, the) => `Swap ${n} biscuits for ${the}?`, yes: 'Yes!', no: 'Not now', newClothes: 'New clothes!', wearIt: 'Put it on Atlas',
      set: (nm) => `${nm} set complete!`, all: 'Put it all on', off: 'Take off', soon: 'Coming soon', hats: 'Hats', clothes: 'Clothes', anyScarf: 'One-colour scarf', anyHint: 'Any one from Scarves', bigBag: 'Big bag of biscuits', stageBag: 'Stage complete', levelBag: 'Level complete', newTag: 'New!', season: 'This season', of: (a, b) => `${a} of ${b}`, tryOn: 'Try it on', back: 'Back', langs: { en: 'English', es: 'Spanish', ca: 'Catalan', fr: 'French', it: 'Italian' }, prizeFrom: (l) => `A prize for playing in ${l}!`, earnIn: (l) => `Win it in ${l}`, },
    es: { sweets: 'Galletas', got: (n) => `+${n} ${n === 1 ? 'galleta' : 'galletas'}`, more: (n) => `Te faltan ${n}`, goal: 'Mi objetivo', enough: (the) => `¡Ya tienes galletas para ${the}!`,
      bag: '¡Una bolsa de galletas para ti, Feli!', swap: 'Cambiar', confirm: (n, the) => `¿Cambias ${n} galletas por ${the}?`, yes: '¡Sí!', no: 'Ahora no', newClothes: '¡Ropa nueva!', wearIt: 'Pónselo a Atlas',
      set: (nm) => `¡Conjunto de ${nm} completo!`, all: 'Ponérselo todo', off: 'Quitar', soon: 'Próximamente', hats: 'Gorros', clothes: 'Ropa', anyScarf: 'Bufanda de un color', anyHint: 'Cualquiera de Bufandas', bigBag: 'Bolsa grande de galletas', stageBag: 'Etapa completada', levelBag: 'Nivel completado', newTag: '¡Nuevo!', season: 'De temporada', of: (a, b) => `${a} de ${b}`, tryOn: 'Probar', back: 'Volver', langs: { en: 'inglés', es: 'castellano', ca: 'catalán', fr: 'francés', it: 'italiano' }, prizeFrom: (l) => `¡Un premio por jugar en ${l}!`, earnIn: (l) => `Se gana en ${l}`, },
    ca: { sweets: 'Galetes', got: (n) => `+${n} ${n === 1 ? 'galeta' : 'galetes'}`, more: (n) => `Te’n falten ${n}`, goal: 'El meu objectiu', enough: (the) => `Ja tens prou galetes per a ${the}!`,
      bag: 'Una bossa de galetes per a tu, Feli!', swap: 'Canviar', confirm: (n, the) => `Canvies ${n} galetes per ${the}?`, yes: 'Sí!', no: 'Ara no', newClothes: 'Roba nova!', wearIt: 'Posa-li a l’Atlas',
      set: (nm) => `Conjunt de ${nm} complet!`, all: 'Posar-li-ho tot', off: 'Treure', soon: 'Properament', hats: 'Barrets', clothes: 'Roba', anyScarf: 'Bufanda d’un color', anyHint: 'Qualsevol de Bufandes', bigBag: 'Bossa gran de galetes', stageBag: 'Etapa completada', levelBag: 'Nivell completat', newTag: 'Nou!', season: 'De temporada', of: (a, b) => `${a} de ${b}`, tryOn: 'Provar', back: 'Tornar', langs: { en: 'anglès', es: 'castellà', ca: 'català', fr: 'francès', it: 'italià' }, prizeFrom: (l) => `Un premi per jugar en ${l}!`, earnIn: (l) => `Es guanya en ${l}`, },
    fr: { sweets: 'Biscuits', got: (n) => `+${n} ${n === 1 ? 'biscuit' : 'biscuits'}`, more: (n) => `Il t’en manque ${n}`, goal: 'Mon objectif', enough: (the) => `Tu as assez de biscuits pour ${the} !`,
      bag: 'Un sac de biscuits pour toi, Feli !', swap: 'Échanger', confirm: (n, the) => `Tu échanges ${n} biscuits contre ${the} ?`, yes: 'Oui !', no: 'Pas maintenant', newClothes: 'De nouveaux vêtements !', wearIt: 'Mets-le à Atlas',
      set: (nm) => `Tenue de ${nm} complète !`, all: 'Tout lui mettre', off: 'Enlever', soon: 'Bientôt', hats: 'Chapeaux', clothes: 'Vêtements', anyScarf: 'Écharpe d’une couleur', anyHint: 'N’importe laquelle des Écharpes', bigBag: 'Grand sac de biscuits', stageBag: 'Étape terminée', levelBag: 'Niveau terminé', newTag: 'Nouveau !', season: 'De saison', of: (a, b) => `${a} sur ${b}`, tryOn: 'Essayer', back: 'Retour', langs: { en: 'anglais', es: 'espagnol', ca: 'catalan', fr: 'français', it: 'italien' }, prizeFrom: (l) => `Un cadeau pour avoir joué en ${l} !`, earnIn: (l) => `À gagner en ${l}`, } };
  SX.it = { sweets: 'Biscotti', got: (n) => `+${n} ${n === 1 ? 'biscotto' : 'biscotti'}`, more: (n) => `Te ne mancano ${n}`, goal: 'Il mio obiettivo', enough: (the) => `Hai abbastanza biscotti per ${the}!`,
    bag: 'Un sacchetto di biscotti per te, Feli!', swap: 'Scambia', confirm: (n, the) => `Scambi ${n} biscotti con ${the}?`, yes: 'Sì!', no: 'Non ora', newClothes: 'Vestiti nuovi!', wearIt: 'Mettilo ad Atlas',
    set: (nm) => `Completo da ${nm} finito!`, all: 'Mettigli tutto', off: 'Togli', soon: 'Presto', hats: 'Cappelli', clothes: 'Vestiti', anyScarf: 'Sciarpa di un colore', anyHint: 'Una qualsiasi delle Sciarpe', bigBag: 'Sacchetto grande di biscotti', stageBag: 'Tappa finita', levelBag: 'Livello finito', newTag: 'Nuovo!', season: 'Di stagione', of: (a, b) => `${a} su ${b}`, tryOn: 'Prova', back: 'Indietro', langs: { en: 'inglese', es: 'spagnolo', ca: 'catalano', fr: 'francese', it: 'italiano' }, prizeFrom: (l) => `Un premio per aver giocato in ${l}!`, earnIn: (l) => `Si vince in ${l}` };
  const LG = () => (['en', 'es', 'ca', 'fr', 'it'].includes(document.documentElement.lang) ? document.documentElement.lang : 'en');
  const SL = () => new Proxy(SX[LG()], { get: (o, k) => swapName(o[k]) });
  // the sweet: its drawing when it exists (assets/ui/chuche.png), otherwise an emoji
  const CHU = (cls) => (RO.CHUCHE_ART ? `<img class="chu ${cls || ''}" src="${AV('assets/ui/galleta.webp')}" alt="" draggable="false">` : `<span class="chu ${cls || ''}" aria-hidden="true">🍪</span>`);
  const nameOf = (it) => it.name[LG()] || it.name.en;
  const theOf = (it) => it.the[LG()] || it.the.en;
  // the hat Atlas shows: in French only bicornes (none if not won yet); real = the player's own choice (wardrobe)
  const worn = (real) => { if (!LE.player()) return null; const s = HT.state(LE.db);
    const lang = document.documentElement.lang;
    return real ? s.worn : lang === 'fr' ? HT.frenchHat(s) : lang === 'it' ? HT.italianHat(s) : s.worn; };
  // shows the "New hat!" card for every hat waiting to be shown, one after another
  // One card at a time: hats won while a card is open wait in the same queue (no cards stacked on top of each other).
  let hatQueue = null;
  let backHome = null;                         // the last map / levels screen: where the wardrobe goes back to
  function showNewHats(after) {
    if (!LE.player()) return after && after();
    if (document.querySelector('.screen.game')) return after && after();   // never over an exercise: they wait for the map / levels screen
    // order: seasonal or birthday gift → stage hat or bicorne → welcome bag → "enough sweets for…" → set complete
    const gift = (id) => { const h = HT.get(id) || {}; return h.season || h.gift ? 0 : 1; };
    const fresh = HT.takePending(LE.db).sort((a, b) => gift(a) - gift(b)).concat(RO.takeCards(LE.db)); LE.save();
    if (hatQueue) { hatQueue.list.push(...fresh); if (after) hatQueue.after.push(after); return; }
    hatQueue = { list: fresh, after: after ? [after] : [] };
    const finish = () => { const a = hatQueue.after; hatQueue = null; a.forEach((f) => f()); };
    const next = () => { const id = hatQueue.list.shift(); if (!id) return finish();
      const el = document.createElement('div'); el.className = 'overlay hatnew';
      hatQueue.redraw = null;
      if (typeof id === 'object') {                // a sweets / clothes card
        sweetCard(id, el, () => { hatQueue.el = null; el.remove(); refreshDogs(); next(); },
          () => { hatQueue.el = null; el.remove(); const l = LE.db.lastLang; wardrobe(backHome || (() => (l ? levels(l) : language())), 'ropa'); next(); });
        stage.appendChild(el); hatQueue.el = el;
        const w = setInterval(() => { if (!el.isConnected) { clearInterval(w); if (hatQueue && hatQueue.el === el) hatQueue = null; } }, 1000);
        return;
      }
      const h = HT.get(id);
      // texts in the language on screen now (if the screen changes language with the card open, it is redrawn: see the MutationObserver below)
      const txt = () => { const lang = document.documentElement.lang; return { x: HL(), nm: esc(h.name[lang] || h.name.en) }; };
      // first: the hat on its own. After "Put it on Atlas" (or for a gift he already wears): Atlas wearing it.
      const showHat = () => { const on = HT.state(LE.db).worn === id, { x, nm } = txt(); hatQueue.redraw = showHat;
        el.innerHTML = `<div class="card" role="dialog" aria-modal="true"><div class="ovtitle">${esc(x.newHat)}</div>
        <div class="ovsub">${esc(h.season === 'christmas' ? x.christmas : h.season === 'reyes' ? x.reyes : h.gift === 'birthday' ? x.bday(NAME()) : h.prize === 'final' ? x.finalHat : h.prize === 'it' ? x.italian : h.color ? x.frStage : h.prize === 'fr' ? x.french : x.earned)}</div>
        <div class="hatshow"><img class="spin" src="${HT.src(h)}" alt="${nm}"><b>${nm}</b></div>
        <button class="btn primary green" data-a="p">${esc(on ? x.great : x.wearIt)}</button>${on ? '' : `<button class="btn secondary" data-a="s">${esc(x.later)}</button>`}</div>`; };
      const showWorn = () => { const { x, nm } = txt(); hatQueue.redraw = showWorn; el.innerHTML = `<div class="card" role="dialog" aria-modal="true"><div class="ovtitle">${esc(x.looks)}</div>
        <div class="hatshow worn">${RO.dog(id, clothes(), 'cdog', 'Atlas')}<b>${nm}</b></div>
        <button class="btn primary green" data-a="ok">${esc(x.great)}</button><button class="btn secondary" data-a="w">${esc(x.seeWard)}</button></div>`; };
      const close = () => { hatQueue.el = null; el.remove(); refreshDogs(); next(); };
      el.addEventListener('click', (e) => { const a = e.target.closest('[data-a]'); if (!a) return;
        if (a.dataset.a === 'p') { HT.wear(LE.db, id); LE.save(); refreshDogs(); return showWorn(); }
        if (a.dataset.a === 'w') { hatQueue.el = null; el.remove(); const l = LE.db.lastLang; wardrobe(backHome || (() => (l ? levels(l) : language()))); return next(); }
        close(); });
      showHat(); stage.appendChild(el);
      const watch = setInterval(() => { if (!el.isConnected) { clearInterval(watch); if (hatQueue && hatQueue.el === el) { hatQueue = null; } } }, 1000);
      hatQueue.el = el; };
    next();
  }
  // a "New hat!" card open while the screen changes language (e.g. opened on the language screen, in English, and then
  // the Italian map): its texts follow the new language («Buon Natale!», not «Merry Christmas!»)
  new MutationObserver((ms) => { if (!ms.some((m) => m.oldValue !== document.documentElement.lang)) return;
    if (hatQueue && hatQueue.redraw && hatQueue.el && hatQueue.el.isConnected) hatQueue.redraw(); })
    .observe(document.documentElement, { attributes: true, attributeFilter: ['lang'], attributeOldValue: true });
  function refreshDogs() { document.querySelectorAll('[data-dog]').forEach((d) => { d.outerHTML = dogHTML(d.dataset.dog, d.dataset.real === '1', d.dataset.scene === '1'); }); }
  // clothes Atlas has on: none in French (only bicornes there, design D-20261203-ropa), except in the wardrobe (real)
  // (D-20261205-premios-etapa: the France scarf is the exception, Atlas wears it in French with his bicorne)
  const clothes = (real) => { if (!LE.player()) return null; const w = RO.state(LE.db).worn;
    const lang = document.documentElement.lang;
    if (real || (lang !== 'fr' && lang !== 'it')) return w;
    // Italian: only the Italian pieces
    const ok = lang === 'it' ? RO.ITALIAN_OK : RO.FRENCH_OK;   // French: the France scarf and the Napoleonic uniform
    const o = {}; Object.keys(w).forEach((k) => { if (ok.includes(w[k])) o[k] = w[k]; }); return Object.keys(o).length ? o : null; };
  // the sitting Atlas with hat and clothes; scene = also the parasol behind him (only wardrobe and front page)
  const dogHTML = (cls, real, scene) => RO.dog(worn(real), clothes(real), cls, undefined, { scene }).replace('<div class="hatdog', `<div data-dog="${cls}"${real ? ' data-real="1"' : ''}${scene ? ' data-scene="1"' : ''} class="hatdog`);
  // Atlas in any pose, with his hat on when there is a picture of that pose with that hat (otherwise without hat)
  // and with the clothes he has on, where that pose has a layer drawn (fase 2 of the clothes, D-20261203-ropa; none in the videos)
  const poseLayers = (pose) => { const c = clothes(false); return c && HT.SIZE[pose] ? RO.layers(c, worn(), { pose, cls: 'hp-layer' }).front : ''; };
  function atlasHTML(pose, cls, alt) {
    const p = HT.posed(pose, worn()), lay = poseLayers(pose);
    if (!p && !lay) return `<img class="${cls}" src="${IMG[pose]}" alt="${alt || ''}" draggable="false">`;
    return `<div class="hatpose ${cls}"><img class="hp-base${p ? '' : ' hp-show'}" src="${IMG[pose]}" alt="${alt || ''}" draggable="false">${p ? `<img class="hp-full" src="${p.src}" alt="" draggable="false" style="left:${p.left}%;top:${p.top}%;width:${p.width}%">` : ''}${lay}</div>`;
  }
  // a stage (or a final) was completed: the next hat in the order; when none is left, a final gives a coloured top hat
  // (D-20261205-premios-etapa). Returns true when nothing was given: then the session gives a bag of biscuits.
  function earnHat(final) { if (!LE.player()) return false; const got = HT.stageCompleted(LE.db, !!final); LE.save(); return !got; }
  // country scarf of this language (Spain, Argentina, Catalonia, France): its card waits for the map
  function earnScarf(lang, r) { if (LE.player() && RO.countryPrize(LE.db, lang, r)) LE.save(); }
  // prize of a level's final (Napoleonic uniform for French level 4), also for a star won before the drawing arrived
  const topicDone = (lang, id) => { const t = LE.db.topics && LE.db.topics[lang] && LE.db.topics[lang][id]; return !!(t && t.finalDone); };
  function earnLevelPrizes() { if (LE.player() && RO.levelPrizes(LE.db, topicDone).length) LE.save(); }
  // sweets for a finished session (every language): lesson 2 (3 if all perfect), practice 1, stage +5, star +10
  // «¡Nuevo!» on the Ropa tab and on the wardrobe buttons while a new item is in the shop and not bought yet
  // (Gabriel, 2026-12-05: to catch Feli's eye). It goes away by itself after NEW_DAYS or once he buys it.
  const ropaNew = () => !!LE.player() && RO.ITEMS.some((it) => RO.visible(LE.db, it) && RO.isNew(it) && !RO.owns(LE.db, it.id));
  const newBadge = () => (ropaNew() ? `<span class="rnew tabnew">${esc(SL().newTag)}</span>` : '');
  function earnSweets(r) { if (!LE.player()) return null; const out = RO.reward(LE.db, r); LE.save(); return out; }
  // "+3 sweets" tile next to Exercises / Perfect, and the extra rows for stage / level / French big bag
  const sweetTile = (n) => (n ? `<div class="tile stile"><span class="lbl">${esc(SL().sweets)}</span><span class="big orange">${CHU()}+${n}</span></div>` : '');
  const sweetRow = (n, label) => (n ? `<div class="tile bossrow srow">${CHU('mid')}<span class="bw">${esc(SL().got(n))}</span><span class="lbl">${esc(label)}</span></div>` : '');

  let wardTab = 'hats', redraw = null;            // redraw: the screen on show now (used by the test panel)
  function wardrobe(back, tab) {
    tab = wardTab = tab || wardTab; redraw = () => wardrobe(back, tab);
    const x = HL(), sx = SL(), s = HT.state(LE.db), lang = document.documentElement.lang;
    const c = RO.sweets(LE.db); c.shown = c.n; LE.save();          // spent or not: in the wardrobe the counter is just the number
    const tabs = `<div class="wtabs" role="tablist"><button class="wtab${tab === 'hats' ? ' on' : ''}" data-tab="hats" role="tab">${esc(sx.hats)}</button><button class="wtab${tab === 'ropa' ? ' on' : ''}" data-tab="ropa" role="tab">${esc(sx.clothes)}${newBadge()}</button></div>`;
    const head = `<div class="head"><button class="back" id="back" aria-label="Back">${BACK}</button><h1>${esc(x.wardrobe)}</h1></div>${tabs}
      <div class="pill sweets wsweets">${CHU()}<b>${c.n}</b></div>${dogHTML('wdog', true, true)}`;
    if (tab === 'ropa') {
      // only what has a drawing (Gabriel, 2026-12-05): rows with nothing to show are left out
      // complete sets on top, sets with one piece or none at the end (Gabriel, 2026-12-14): RO.orderedSets()
      const rows = RO.orderedSets().filter((st) => st.pieces.some((p) => RO.pieceVisible(LE.db, p))).map((st) => setRow(st)).join('');
      const feat = featured();
      view.innerHTML = `<section class="screen lang wardrobe ropa">${head}<div class="rpanel" id="rpanel">${feat}${rows || (feat ? '' : `<p class="rempty">${esc(sx.soon)}</p>`)}</div></section>`;
    } else {
      const won = HT.ORDER.filter((id) => s.owned.includes(id)).length;
      const bday = HT.birthdayOf(LE.player());
      // every hat with a drawing is shown, won or not: locked ones in colour with a lock (Gabriel, chat 2026-12-14), coloured
      // bicornes and top hats included (before: hidden until won). The birthday hat stays only for the player whose present it is.
      const shown = HT.LIST.filter((h) => (!h.gift && (!h.color || HT.src(h))) || s.owned.includes(h.id) || (bday && bday.hat === h.id));
      const slots = shown.map((h) => { const has = s.owned.includes(h.id), img = HT.src(h);
        return `<button class="hslot${has ? '' : ' lock'}${s.worn === h.id ? ' on' : ''}" data-h="${h.id}" aria-label="${esc(h.name[lang] || h.name.en)}">
          ${img ? `<img src="${img}" alt="">` : '<span class="q">?</span>'}${has ? '' : `<span class="lk">🔒</span><small>${esc(hatHint(h))}</small>`}</button>`; }).join('');
      view.innerHTML = `<section class="screen lang wardrobe">${head}
        <p class="sub">${esc(x.count(won, HT.ORDER.length))}</p>
        <div class="hgrid${shown.length > 21 ? ' many lots tons' : shown.length > 15 ? ' many lots' : shown.length > 10 ? ' many' : ''}">${slots}</div>
        <button class="pill nohat${s.worn ? '' : ' on'}" id="nohat">${esc(x.none)}</button></section>`;
      view.querySelectorAll('.hslot:not(.lock)').forEach((b) => (b.onclick = () => { HT.wear(LE.db, b.dataset.h); LE.save(); wardrobe(back); }));
      // a hat he hasn't won: Atlas tries it on, with the lock (Gabriel, chat 2026-12-14)
      view.querySelectorAll('.hslot.lock').forEach((b) => (b.onclick = () => peek({ hat: b.dataset.h })));
      $('nohat').onclick = () => { HT.wear(LE.db, null); LE.save(); wardrobe(back); };
    }
    $('back').onclick = back;
    view.querySelectorAll('.wtab').forEach((b) => (b.onclick = () => wardrobe(back, b.dataset.tab)));
    if (tab !== 'ropa') return;
    const keep = () => { const y = $('rpanel').scrollTop; wardrobe(back, 'ropa'); $('rpanel').scrollTop = y; };   // redraw without jumping back to the top
    view.querySelectorAll('[data-item]').forEach((b) => (b.onclick = () => { const id = b.dataset.item;
      if (RO.wearing(LE.db, id)) RO.takeOff(LE.db, id); else RO.wear(LE.db, id); LE.save(); keep(); }));
    view.querySelectorAll('[data-hat]').forEach((b) => (b.onclick = () => { const id = b.dataset.hat; HT.wear(LE.db, s.worn === id ? null : id); LE.save(); keep(); }));
    view.querySelectorAll('[data-goal]').forEach((b) => (b.onclick = (e) => { e.stopPropagation(); RO.setGoal(LE.db, b.dataset.goal); LE.save(); keep(); }));
    view.querySelectorAll('[data-swap]').forEach((b) => (b.onclick = (e) => { e.stopPropagation(); swapFlow(b.dataset.swap, keep); }));
    view.querySelectorAll('[data-try]').forEach((b) => (b.onclick = () => tryOn(b.dataset.try, keep)));
    view.querySelectorAll('[data-set]').forEach((b) => (b.onclick = () => { RO.wearSet(LE.db, b.dataset.set); LE.save(); keep(); }));
    view.querySelectorAll('[data-peek]').forEach((b) => (b.onclick = () => peek({ item: b.dataset.peek })));
    view.querySelectorAll('[data-peekhat]').forEach((b) => (b.onclick = () => peek({ hat: b.dataset.peekhat })));
  }
  // Preview of a prize he hasn't won yet (Gabriel, chat 2026-12-14): Atlas tries it on, big, with a lock and where it is won.
  // Nothing is bought or put on; "Back" closes. o: { hat } or { item }.
  function peek(o) {
    const sx = SL(), lang = LG(), db = LE.db, h = o.hat && HT.get(o.hat), it = o.item && RO.get(o.item); if (!h && !it) return;
    const look = Object.assign({}, RO.state(db).worn); if (it) look[it.slot] = it.id;
    Object.keys(look).forEach((k) => { if (RO.WHOLE[look[k]]) delete look[k]; });   // the bass picture would hide what he is trying on
    const nm = esc(h ? h.name[lang] || h.name.en : nameOf(it)), hint = h ? hatHint(h) : sx.earnIn(sx.langs[it.prize]);
    const img = h ? (HT.src(h) ? `<span class="rpic mid"><img src="${HT.src(h)}" alt="" draggable="false"></span>` : '') : RO.pic(it, lang, 'mid');
    const el = document.createElement('div'); el.className = 'overlay hatnew';
    el.innerHTML = `<div class="card tryon peek" role="dialog" aria-modal="true">
      <div class="tleft">${RO.dog(h ? h.id : worn(true), look, 'tdog', 'Atlas')}</div>
      <div class="tright"><div class="ovtitle sm">${nm}</div>${img}
        <div class="peeklock"><span aria-hidden="true">🔒</span> ${esc(hint)}</div>
        <button class="btn secondary" data-a="back">${esc(sx.back)}</button></div></div>`;
    el.addEventListener('click', (e) => { const a = e.target.closest('[data-a]'); if (!a && e.target !== el) return; el.remove(); });
    stage.appendChild(el);
  }
  function hatHint(h) { const x = HL();
    return h.season === 'christmas' ? x.dec : h.season === 'reyes' ? x.jan : h.gift === 'birthday' ? x.bdayHint : h.prize === 'fr' ? (h.color ? x.frColorHint : x.frHint) : h.prize === 'it' ? x.itHint : h.prize === 'final' ? x.starHint : h.later ? x.soon : x.locked; }
  // one row per set: its name (★ when complete) and its pieces
  function setRow(st) {
    const sx = SL(), lang = LG(), done = RO.setComplete(LE.db, st.id), pr = RO.setProgress(LE.db, st.id);
    const count = st.row ? '' : `<span class="rprog${done ? ' done' : ''}">${esc(sx.of(pr.have, pr.of))}</span>`;
    return `<div class="rrow" data-row="${st.id}"><div class="rhead"><b>${esc(st.name[lang] || st.name.en)}</b>${count}${done ? `<span class="rstar" aria-hidden="true">★</span><button class="rall" data-set="${st.id}">${esc(sx.all)}</button>` : ''}</div>
      <div class="rtiles">${st.pieces.filter((p) => RO.pieceVisible(LE.db, p)).map(pieceTile).join('')}</div></div>`;
  }
  // the seasonal item, big at the top of the shop (in colour, so it is easy to want); tap = Atlas tries it on
  function featured() {
    const it = RO.seasonal(LE.db); if (!it) return '';
    const sx = SL(), lang = LG(), db = LE.db, nm = esc(nameOf(it)), own = RO.owns(db, it.id), on = own && RO.wearing(db, it.id);
    const n = RO.sweets(db).n, ok = n >= it.price;
    const look = Object.assign({}, RO.state(db).worn, { [it.slot]: it.id });
    const right = own ? `<span class="rfown${on ? ' on' : ''}">${esc(on ? sx.off : sx.wearIt)}</span>`
      : `<span class="rprice">${CHU()}${it.price}</span><span class="rbar${ok ? ' ok' : ''}"><i style="width:${Math.min(100, Math.round(n / it.price * 100))}%"></i></span>
        <small class="rcount">${Math.min(n, it.price)} / ${it.price}</small><span class="rftry${ok ? ' ready' : ''}">${esc(sx.tryOn)}</span>`;
    return `<button class="rfeat${on ? ' on' : ''}" ${own ? `data-item="${it.id}"` : `data-try="${it.id}"`} aria-label="${nm}">
      <span class="rftag">${esc(sx.season)}</span>${RO.isNew(it) && !own ? `<span class="rnew">${esc(sx.newTag)}</span>` : ''}
      ${RO.dog(worn(true), look, 'fdog', '')}${RO.pic(it, lang, 'mid')}<span class="rfinfo"><b class="rfname">${nm}</b>${right}</span></button>`;
  }
  function pieceTile(p) {
    const sx = SL(), lang = LG(), db = LE.db, r = RO.state(db);
    if (p.startsWith('hat:')) {                 // hats of a set: won as always (never bought), shown with their usual hint
      const h = HT.get(p.slice(4)), hs = HT.state(db), has = hs.owned.includes(h.id), img = HT.src(h), nm = esc(h.name[lang] || h.name.en);
      return `<button class="rslot rhat${has ? '' : ' lock'}${hs.worn === h.id ? ' on' : ''}" ${has ? `data-hat="${h.id}"` : `data-peekhat="${h.id}"`} aria-label="${nm}">
        ${img && !h.later ? `<span class="rpic"><img src="${img}" alt="" draggable="false"></span>` : '<span class="q">?</span>'}<b class="rname">${nm}</b>${has ? (hs.worn === h.id ? `<small class="roff">${esc(sx.off)}</small>` : '') : `<span class="lk">🔒</span><small>${esc(hatHint(h))}</small>`}</button>`;
    }
    if (p === 'anyscarf') {                     // any one-colour scarf: the one he wears or owns, otherwise a hint
      const sc = RO.isScarf(r.worn.neck) ? r.worn.neck : r.owned.find(RO.isScarf);
      if (sc) return itemTile(RO.get(sc));
      return `<div class="rslot lock any"><span class="rpic ph"><em>${esc(sx.anyScarf)}</em></span><small>${esc(sx.anyHint)}</small></div>`;
    }
    return itemTile(RO.get(p));
  }
  function itemTile(it) {
    const sx = SL(), lang = LG(), db = LE.db, nm = esc(nameOf(it));
    // country scarf not won yet: never sold; in colour (Gabriel, 2026-12-08: he must see what he can win), a lock and where it is won
    // tap = preview on Atlas, still locked (Gabriel, chat 2026-12-14); a prize he wouldn't wear (the flag) has nothing to try on
    if (it.prize && !RO.owns(db, it.id)) return `<${it.noWear ? 'div' : `button data-peek="${it.id}"`} class="rslot lock prize">${RO.pic(it, lang)}<span class="lk">🔒</span><b class="rname">${nm}</b><small>${esc(sx.earnIn(sx.langs[it.prize]))}</small></${it.noWear ? 'div' : 'button'}>`;
    // drawn but not for sale yet (no layer over Atlas yet, or not approved): in colour with a lock and "Coming soon" (Gabriel, chat 2026-12-14: no grey, no silhouette);
    // undrawn ones only appear with the test switch on
    if (!RO.buyable(it) && !RO.owns(db, it.id)) return `<div class="rslot lock soon">${RO.drawn(it) ? RO.pic(it, lang) : '<span class="q">?</span>'}<span class="lk">🔒</span><b class="rname">${nm}</b><small>${esc(sx.soon)}</small></div>`;
    const label = RO.drawn(it) ? `<b class="rname">${nm}</b>` : '';
    const fresh = RO.isNew(it) && !RO.owns(db, it.id) ? `<span class="rnew">${esc(sx.newTag)}</span>` : '';
    // a prize Atlas doesn't wear (the Italian flag, Gabriel 2026-12-12): shown as his, not a button
    if (it.noWear && RO.owns(db, it.id)) return `<div class="rslot own">${RO.pic(it, lang)}${label}</div>`;
    if (RO.owns(db, it.id)) { const on = RO.wearing(db, it.id);
      return `<button class="rslot own${on ? ' on' : ''}" data-item="${it.id}" aria-label="${nm}">${RO.pic(it, lang)}${label}${on ? `<small class="roff">${esc(sx.off)}</small>` : ''}</button>`; }
    const n = RO.sweets(db).n, ok = n >= it.price, g = RO.goal(db), isGoal = g && g.id === it.id;
    return `<div class="rslot buy${ok ? ' ready' : ''}${isGoal ? ' goal' : ''}" data-try="${it.id}" role="button" tabindex="0" aria-label="${nm}">${isGoal ? `<span class="rgoaltag">${esc(sx.goal)}</span>` : ''}${fresh}
      <button class="rgoal${RO.state(db).goal === it.id ? ' on' : ''}" data-goal="${it.id}" aria-label="${esc(sx.goal)}">🎯</button>
      ${RO.pic(it, lang)}${label}<span class="rprice">${CHU()}${it.price}</span>
      <span class="rbar"><i style="width:${Math.min(100, Math.round(n / it.price * 100))}%"></i></span><small class="rcount">${Math.min(n, it.price)} / ${it.price}</small>
      ${ok ? `<button class="rswap" data-swap="${it.id}">${esc(sx.swap)}</button>` : `<small class="rmore">${esc(sx.more(it.price - n))}</small>`}</div>`;
  }
  // Atlas tries an item on, big, without buying it (Gabriel, 2026-12-05): his outfit now + this item in its slot.
  // "Swap" goes on to the usual confirmation; "Back" closes. Its drawing (or name box) is shown too, in case
  // there is no layer for the sitting Atlas yet.
  function tryOn(id, after) {
    const it = RO.get(id), sx = SL(), lang = LG(), db = LE.db; if (!it) return;
    const n = RO.sweets(db).n, ok = RO.canBuy(db, id), nm = esc(nameOf(it));
    const look = Object.assign({}, RO.state(db).worn, { [it.slot]: id });
    const el = document.createElement('div'); el.className = 'overlay hatnew';
    el.innerHTML = `<div class="card tryon" role="dialog" aria-modal="true">
      <div class="tleft">${RO.dog(worn(true), look, 'tdog', 'Atlas', { scene: true })}</div>
      <div class="tright"><div class="ovtitle sm">${nm}</div>${RO.isNew(it) ? `<span class="rnew inline">${esc(sx.newTag)}</span>` : ''}
        ${RO.pic(it, lang, 'mid')}
        <div class="rprice big">${CHU()}${it.price}</div>
        <span class="rbar tbar${ok ? ' ok' : ''}"><i style="width:${Math.min(100, Math.round(n / it.price * 100))}%"></i></span>
        <small class="rcount">${Math.min(n, it.price)} / ${it.price}${ok ? '' : ` · ${esc(sx.more(it.price - n))}`}</small>
        ${ok ? `<button class="btn primary green" data-a="swap">${esc(sx.swap)}</button>` : ''}
        <button class="btn secondary" data-a="back">${esc(sx.back)}</button></div></div>`;
    el.addEventListener('click', (e) => { const a = e.target.closest('[data-a]'); if (!a && e.target !== el) return; el.remove();
      if (a && a.dataset.a === 'swap') swapFlow(id, after); });
    stage.appendChild(el);
  }
  // Swap sweets for a clothes item: confirm (a tap by mistake must not spend them) → "New clothes!" → Atlas wearing it → set complete
  function swapFlow(id, after) {
    const it = RO.get(id), sx = SL(), lang = LG(); if (!it || !RO.canBuy(LE.db, id)) return;
    const el = document.createElement('div'); el.className = 'overlay hatnew';
    el.innerHTML = `<div class="card" role="dialog" aria-modal="true"><div class="ovtitle sm">${esc(tidy(sx.confirm(it.price, theOf(it))))}</div>
      <div class="hatshow">${RO.pic(it, lang, 'big')}</div><div class="rprice big">${CHU()}${it.price}</div>
      <button class="btn primary green" data-a="yes">${esc(sx.yes)}</button><button class="btn secondary" data-a="no">${esc(sx.no)}</button></div>`;
    el.addEventListener('click', (e) => { const a = e.target.closest('[data-a]'); if (!a) return; el.remove();
      if (a.dataset.a !== 'yes') return;
      RO.buy(LE.db, id); LE.save(); after();
      newClothes(id, after); });
    stage.appendChild(el);
  }
  // "New clothes!" card (also used by the test panel), then the set card if this item completes a set
  function newClothes(id, after) {
    const it = RO.get(id), sx = SL(), x = HL(), lang = LG(), nm = esc(nameOf(it));
    const el = document.createElement('div'); el.className = 'overlay hatnew';
    const sets = () => { const done = RO.newSets(LE.db, id); LE.save(); const step = () => { const sid = done.shift(); if (!sid) return after && after();
      const e2 = document.createElement('div'); e2.className = 'overlay hatnew'; setCard(sid, e2, () => { e2.remove(); step(); }); stage.appendChild(e2); }; step(); };
    el.innerHTML = `<div class="card" role="dialog" aria-modal="true"><div class="ovtitle">${esc(sx.newClothes)}</div>
      <div class="hatshow">${RO.pic(it, lang, 'big spin')}${RO.drawn(it) ? `<b>${nm}</b>` : ''}</div>
      <button class="btn primary green" data-a="p">${esc(sx.wearIt)}</button><button class="btn secondary" data-a="s">${esc(x.later)}</button></div>`;
    el.addEventListener('click', (e) => { const a = e.target.closest('[data-a]'); if (!a) return;
      if (a.dataset.a === 'p') { RO.wear(LE.db, id); LE.save(); if (after) after(); refreshDogs();
        el.innerHTML = `<div class="card" role="dialog" aria-modal="true"><div class="ovtitle">${esc(x.looks)}</div>
          <div class="hatshow worn">${RO.dog(worn(true), clothes(true), 'cdog', 'Atlas', { scene: true })}<b>${nm}</b></div>
          <button class="btn primary green" data-a="ok">${esc(x.great)}</button><button class="btn secondary" data-a="w">${esc(x.seeWard)}</button></div>`;
        return; }
      el.remove();
      if (a.dataset.a === 'w' && !document.querySelector('.screen.wardrobe')) { const l = LE.db.lastLang; wardrobe(backHome || (() => (l ? levels(l) : language())), 'ropa'); }
      sets(); });
    stage.appendChild(el);
  }
  // "Christmas set complete!": Atlas wearing every piece of the set (built from the layers) and a star
  function setCard(sid, el, done) {
    const st = RO.getSet(sid), sx = SL(), x = HL(), lang = LG(), r = RO.state(LE.db);
    const look = Object.assign({}, r.worn); let hat = worn(true);
    st.pieces.forEach((p) => { if (p.startsWith('hat:')) hat = p.slice(4); else if (p === 'anyscarf') { const sc = RO.isScarf(look.neck) ? look.neck : r.owned.find(RO.isScarf); if (sc) look.neck = sc; }
      else { const it = RO.get(p); if (it) look[it.slot] = p; } });
    el.innerHTML = `<div class="card" role="dialog" aria-modal="true"><div class="ovtitle">${esc(sx.set(st.name[lang] || st.name.en))}</div>
      <div class="hatshow worn setshow">${RO.dog(hat, look, 'cdog', 'Atlas', { scene: true })}<span class="setstar" aria-hidden="true">★</span></div>
      <button class="btn primary green" data-a="all">${esc(sx.all)}</button><button class="btn secondary" data-a="s">${esc(x.later)}</button></div>`;
    el.addEventListener('click', (e) => { const a = e.target.closest('[data-a]'); if (!a) return;
      if (a.dataset.a === 'all') { RO.wearSet(LE.db, sid); LE.save(); refreshDogs(); if (document.querySelector('.screen.wardrobe') && redraw) redraw(); }
      done(); });
  }
  // cards from the queue (map / levels / celebration screens only): welcome bag, "enough sweets for…", set complete
  function sweetCard(it, el, close, toWard) {
    const sx = SL(), x = HL();
    if (it.card === 'set') return setCard(it.id, el, close);
    if (it.card === 'prize') {                   // a country scarf won by playing in its language
      const item = RO.get(it.id), nm = esc(nameOf(item));
      el.innerHTML = `<div class="card" role="dialog" aria-modal="true"><div class="ovtitle">${esc(sx.newClothes)}</div>
        <div class="ovsub">${esc(sx.prizeFrom(sx.langs[item.prize]))}</div>
        <div class="hatshow">${RO.pic(item, LG(), 'big spin')}<b>${nm}</b></div>
        <button class="btn primary green" data-a="p">${esc(sx.wearIt)}</button><button class="btn secondary" data-a="ok">${esc(x.later)}</button></div>`;
      el.addEventListener('click', (e) => { const a = e.target.closest('[data-a]'); if (!a) return;
        if (a.dataset.a === 'p') { RO.wear(LE.db, it.id); LE.save(); refreshDogs();
          el.innerHTML = `<div class="card" role="dialog" aria-modal="true"><div class="ovtitle">${esc(x.looks)}</div>
            <div class="hatshow worn">${RO.dog(worn(), clothes(), 'cdog', 'Atlas')}<b>${nm}</b></div>
            <button class="btn primary green" data-a="ok">${esc(x.great)}</button><button class="btn secondary" data-a="w">${esc(x.seeWard)}</button></div>`;
          return; }
        a.dataset.a === 'w' ? toWard() : close(); });
      return;
    }
    if (it.card === 'bag') {
      el.innerHTML = `<div class="card" role="dialog" aria-modal="true"><div class="ovtitle">${esc(tidy(sx.bag))}</div>
        <div class="bagshow">${CHU('big')}<b>${esc(sx.got(RO.REWARD.welcome))}</b></div>
        <button class="btn primary green" data-a="ok">${esc(x.great)}</button><button class="btn secondary" data-a="w">${esc(x.seeWard)}</button></div>`;
    } else {
      const item = RO.get(it.id);
      el.innerHTML = `<div class="card enough" role="dialog" aria-modal="true"><div class="ehead">${atlasHTML('curious', 'edog', 'Atlas')}<div class="ebubble">${esc(tidy(sx.enough(theOf(item))))}</div></div>
        <div class="hatshow">${RO.pic(item, LG(), 'mid')}</div>
        <button class="btn primary green" data-a="w">${esc(x.seeWard)}</button><button class="btn secondary" data-a="ok">${esc(x.later)}</button></div>`;
    }
    el.addEventListener('click', (e) => { const a = e.target.closest('[data-a]'); if (!a) return; a.dataset.a === 'w' ? toWard() : close(); });
  }
  // sweets counter for the top of the map and the levels screen: number, and the goal bar ("23 / 40" + the item)
  function sweetsPill(n) {
    const g = RO.goal(LE.db), sx = SL();
    return `<button class="pill sweets" id="sweets" aria-label="${esc(sx.sweets)}">${CHU()}<b id="swn">${n}</b>${g ? `<span class="sgoal"><small>${esc(sx.goal)}</small>
      <span class="sbar"><i style="width:${Math.min(100, Math.round(n / g.price * 100))}%"></i></span><em>${Math.min(n, g.price)} / ${g.price}</em></span>${RO.pic(g, LG(), 'tiny')}` : ''}</button>`;
  }
  // sweets won since the last visit fly into the counter and the number goes up (under 1 s)
  function flySweets() {
    const pill = $('sweets'); if (!pill || !LE.player()) return;
    pill.onclick = () => wardrobe(backHome, 'ropa');
    const c = RO.sweets(LE.db); if (c.shown === c.n) return;
    const from = c.shown, to = c.n; c.shown = c.n; LE.save();
    if (to < from) { pill.outerHTML = sweetsPill(to); return flySweets(); }
    const r = stage.getBoundingClientRect(), k = r.width / 1280, pr = pill.getBoundingClientRect();
    const tx = (pr.left - r.left) / k + 30, ty = (pr.top - r.top) / k + 24;
    for (let i = 0; i < 5; i++) { const f = document.createElement('div'); f.className = 'flych'; f.innerHTML = CHU(); f.style.left = 560 + i * 40 + 'px'; f.style.top = 520 - (i % 2) * 40 + 'px';
      stage.appendChild(f); setTimeout(() => { f.style.left = tx + 'px'; f.style.top = ty + 'px'; f.style.opacity = '0.2'; }, 30 + i * 70); setTimeout(() => f.remove(), 900 + i * 70); }
    const t0 = performance.now();
    const tick = (t) => { const p = Math.min(1, (t - t0) / 800), v = Math.round(from + (to - from) * p);
      const el = $('sweets'); if (!el) return; if (p < 1) { $('swn').textContent = v; requestAnimationFrame(tick); } else { const keep = ['lsweets', 'wsweets'].filter((c) => el.classList.contains(c)); el.outerHTML = sweetsPill(to); $('sweets').classList.add('bump', ...keep); $('sweets').onclick = () => wardrobe(backHome, 'ropa'); } };
    requestAnimationFrame(tick);
  }

  // ---------- overlay ----------
  function overlay(o) {
    const el = document.createElement('div'); el.className = 'overlay' + (o.side ? ' side' : '');
    el.innerHTML = `<div class="card" role="dialog" aria-modal="true"><div class="ovtitle">${esc(o.title)}</div>${o.sub ? `<div class="ovsub">${esc(o.sub)}</div>` : ''}
      <button class="btn primary${o.green ? ' green' : ''}" data-a="p">${esc(o.primary)}</button>${o.secondary ? `<button class="btn secondary" data-a="s">${esc(o.secondary)}</button>` : ''}</div>`;
    el.addEventListener('click', (e) => { const a = e.target.closest('[data-a]'); if (!a) return; el.remove(); (a.dataset.a === 'p' ? o.onPrimary : o.onSecondary)(); });
    stage.appendChild(el);
  }

  // ---------- 1 · welcome ----------
  function welcome() {
    document.documentElement.lang = 'en'; redraw = welcome;
    view.innerHTML = `<section class="screen welcome">
      <div class="blob b1"></div><div class="blob b2"></div><div class="hill h1"></div><div class="hill h2"></div>
      <div class="wtext"><div class="eyebrow">${PAW('#2F6FED')}<span>NUMBERS · 1 TO 20</span></div>
        <h1>Atlas<br><span>Academy</span></h1><p>Learn to spell in English, Català, Español and Français — with Atlas by your side.</p>
        <button class="bigbtn orange" id="play">Let’s play!</button></div>
      ${LE.player() ? dogHTML('whero', false, true) : `${atlasHTML('sitting', 'whero', 'Atlas, a black and white border collie')}`}
      <div class="wbubble">${LE.player() ? `Hi ${esc(NAME())}! Ready?` : 'Hi! Ready?'}</div>
      ${LE.players.list.length ? `<button class="pill whopill" id="who">${LE.player() ? `Not ${esc(NAME())}? ` : ''}Change player</button>` : ''}</section>`;
    $('play').onclick = () => (!LE.players.list.length ? askName(true) : !LE.player() || LE.players.list.length > 1 ? who() : enter(LE.player().id));   // several players: always ask who is playing
    if ($('who')) $('who').onclick = who;
  }
  // a player with a secret code must type it (once per session); admin mode skips it
  let unlocked = null;
  function enter(id) {
    const x = LE.players.list.find((p) => p.id === id);
    if (!x.pin || DEV || unlocked === id) { unlocked = id; LE.usePlayer(id); return start(); }
    pinPad(x, () => { unlocked = id; LE.usePlayer(id); start(); });
  }
  function pinPad(x, ok) {
    let code = '';
    const el = document.createElement('div'); el.className = 'overlay pinov';
    const draw = (bad) => { el.innerHTML = `<div class="card pincard${bad ? ' bad' : ''}" role="dialog" aria-modal="true">
        <div class="ovtitle">${esc(x.name)}, what’s your code?</div>
        <div class="pindots">${[0, 1, 2, 3].map((i) => `<i class="${i < code.length ? 'on' : ''}"></i>`).join('')}</div>
        <div class="pinkeys">${['1', '2', '3', '4', '5', '6', '7', '8', '9', '×', '0', '⌫'].map((k) => `<button class="pk${k === '×' ? ' esc' : ''}" data-k="${k}" aria-label="${k === '×' ? 'Cancel' : k === '⌫' ? 'Delete' : k}">${k}</button>`).join('')}</div></div>`;
      el.querySelectorAll('.pk').forEach((b) => (b.onclick = () => press(b.dataset.k))); };
    const press = (k) => {
      if (k === '×') return el.remove();
      if (k === '⌫') { code = code.slice(0, -1); return draw(); }
      if (code.length >= 4) return; code += k; draw();
      if (code.length === 4) setTimeout(() => { if (code === x.pin) { el.remove(); ok(); } else { code = ''; draw(true); } }, 200);
    };
    draw(); stage.appendChild(el);
  }
  // warm the cache: Atlas's poses with the hat he wears, quietly in the background, so screens open at once
  const preloadLook = () => { const id = worn(true); if (!id) return;
    Object.keys(IMG).forEach((pose) => { const p = HT.posed(pose, id); if (p) { const i = new Image(); i.src = p.src; } }); };
  // «El reto de Atlas»: while today's is not done, «Let’s play!» goes to the languages, where its card is
  const retoWaiting = () => { const s = LE.player() ? RT.status(LE.db) : null; return !!s && !s.done; };
  const start = () => { HT.checkSeason(LE.db, null, LE.player()); HT.frenchPrizes(LE.db); RO.welcome(LE.db); earnLevelPrizes(); LE.save(); LE.db.lastLang && !retoWaiting() ? levels(LE.db.lastLang) : language(); showNewHats(); setTimeout(preloadLook, 1500); };

  // ---------- 1b · who is playing / what's your name ----------
  const PCOL = ['#2F6FED', '#22A86B', '#FF9F1C', '#E5484D', '#8B5CF6', '#0EA5B7'];
  function who() {
    document.documentElement.lang = 'en';
    const list = LE.players.list;
    view.innerHTML = `<section class="screen lang who">
      <div class="head"><button class="back" id="back" aria-label="Back">${BACK}</button><h1>Who is playing?</h1></div>
      <div class="cards">${list.map((x, i) => `<div class="pwrap"><button class="lcard pcard" data-id="${x.id}">${HT.dog((LE.peek(x.id).hats || {}).worn, 'pdog')}<span class="lname">${esc(x.name)}</span>${x.pin ? '<span class="plock" aria-label="Has a code">🔒</span>' : ''}</button>
</div>`).join('')}
        ${list.length < 6 ? `<button class="lcard pcard padd" id="add"><span class="pav plus">+</span><span class="lname">New player</span></button>` : ''}</div></section>`;
    $('back').onclick = welcome;
    // tap = play; hold 1.5 s = delete (hidden on purpose so a child can't wipe a profile by accident)
    view.querySelectorAll('.pcard[data-id]').forEach((b) => { let t = null, held = false;
      b.addEventListener('pointerdown', () => { held = false; t = setTimeout(() => { held = true; askDel(b.dataset.id); }, 1500); });
      ['pointerup', 'pointerleave', 'pointercancel'].forEach((ev) => b.addEventListener(ev, () => clearTimeout(t)));
      b.onclick = () => { if (held) return; enter(b.dataset.id); }; });
    const askDel = (id) => { const x = list.find((p) => p.id === id);
      if (x.locked && !DEV) return overlay({ title: `${x.name} is protected`, sub: 'Only a grown-up can delete this player.', primary: 'OK', onPrimary: () => {} });
      overlay({ title: `Delete ${x.name}?`, sub: `All of ${x.name}’s progress on this tablet will be deleted.`, primary: 'Keep', secondary: 'Delete',
        onPrimary: () => {}, onSecondary: () => { SG.forget(x); LE.removePlayer(x.id); LE.players.list.length ? who() : welcome(); } }); };
    if ($('add')) $('add').onclick = () => askName(false);
  }
  function askName(first) {
    document.documentElement.lang = 'en';
    view.innerHTML = `<section class="screen lang askname">
      <div class="head">${first ? '' : `<button class="back" id="back" aria-label="Back">${BACK}</button>`}<h1>What’s your name?</h1></div>
      <p class="sub">Atlas wants to know who he’s playing with.</p>
      <div class="namerow"><input id="pname" maxlength="12" autocomplete="off" autocapitalize="words" spellcheck="false" placeholder="Your name" aria-label="Your name">
        <button class="bigbtn green" id="ok" disabled>Let’s go!</button></div>
      <p class="sub small" id="nmsg"></p>
      ${atlasHTML('curious', 'askdog', '')}</section>`;
    if ($('back')) $('back').onclick = who;
    const inp = $('pname'), ok = $('ok');
    const clean = () => inp.value.trim().replace(/\s+/g, ' ');
    const taken = (n) => LE.players.list.some((x) => x.name.toLowerCase() === n.toLowerCase());
    inp.oninput = () => { const n = clean(); ok.disabled = !n || taken(n); $('nmsg').textContent = n && taken(n) ? 'That name is already here — tap it on the list.' : ''; };
    const go = () => { const n = clean(); if (!n || taken(n)) return; unlocked = LE.addPlayer(n.charAt(0).toUpperCase() + n.slice(1)); inp.blur(); start(); };
    ok.onclick = go; inp.onkeydown = (e) => { if (e.key === 'Enter') go(); };
    setTimeout(() => inp.focus(), 50);
  }

  // ---------- 2 · language ----------
  function progressOf(st) { return st.finalDone ? 1 : (st.stagesDone * 4 + Math.min(st.lesson, 4)) / 17; }
  function language() {
    document.documentElement.lang = 'en'; redraw = language;
    const fresh = LE.LANGS.every((l) => progressOf(LE.L(l)) === 0 && !LE.L(l).current);
    const colors = { en: '#2F6FED', ca: '#E2A400', es: '#E5484D', fr: '#8B5CF6', it: '#009246' };
    const order = ['en', 'ca', 'es', 'fr', 'it'];
    // Italian (D-20261208-italiano): locked until French level 4 has its star (Gabriel, 2026-12-08). The first visit
    // after it opens: «New!» on the card and Atlas says so. In test mode (PRUEBA) it can be played while locked.
    const itOpen = italianOpen(), itNew = itOpen && !!LE.player() && !LE.db.itSeen;
    if (itNew) { LE.db.itSeen = true; LE.save(); }
    const card = retoCard();                                       // with the challenge card Atlas is already there: the one in the corner only comes to speak
    view.innerHTML = `<section class="screen lang${card && !itNew ? ' hush' : ''}">
      <div class="head"><button class="back" id="back" aria-label="Back">${BACK}</button><h1>Which language today?</h1></div>
      ${card || '<p class="sub">Each language has its own map and progress.</p>'}
      <div class="cards five">${order.map((l) => { const st = LE.L(l), topicOnly = l === 'fr' || l === 'it', locked = l === 'it' && !itOpen;
        const tl = (window.LEVELS[l] || []).map((lv) => tProgress(lv, tState(l, lv.id)));
        const p = topicOnly ? tl.reduce((a, b) => a + b, 0) / (tl.length || 1) : progressOf(st);
        const meta = locked ? 'Finish French level 4 to open' : topicOnly ? (p === 0 ? 'Not started yet' : `${tl.filter((x) => x === 1).length} ★ · ${tl.length} levels`) : st.finalDone ? '★ Level 1' : p === 0 && !st.current ? 'Not started yet' : st.stagesDone >= 4 ? T(l).finalStage : `${T(l).stage} ${st.stagesDone + 1} · ${st.lesson >= 4 ? T(l).review : T(l).lessons[st.lesson]}`;
        return `<button class="lcard${fresh && l === 'en' ? ' starthere' : ''}${locked ? ' locked' : ''}" data-l="${l}"${locked ? ' data-locked="1"' : ''}>${fresh && l === 'en' ? '<span class="ribbon">Start here</span>' : ''}${l === 'it' && itNew ? '<span class="ribbon">New!</span>' : ''}${locked ? '<span class="llock" aria-label="Locked">🔒</span>' : ''}
          <span class="code" style="background:${colors[l]}">${l.toUpperCase()}</span><span class="lname">${T(l).langName}</span><span class="meta">${esc(meta)}</span>
          <span class="bar"><span style="width:${Math.round(p * 100)}%;background:${colors[l]}"></span></span></button>`; }).join('')}</div>
      ${DEV ? '<button class="parent" id="reset">Reset progress</button>' : ''}
      <div class="itbubble" id="lbub"${itNew ? '' : ' hidden'}>${esc(swapName('Italian is open! Ciao, Feli!'))}</div>
      ${atlasHTML('curious', 'corner', 'Atlas lying down, curious')}</section>`;
    $('back').onclick = welcome; if ($('reto')) $('reto').onclick = reto;
    view.querySelectorAll('.lcard').forEach((b) => (b.onclick = () => {
      if (b.dataset.locked && !DEV) { const lb = $('lbub'); view.querySelector('.screen').classList.remove('hush'); lb.textContent = 'Italian opens when you finish French level 4!'; lb.hidden = false; lb.classList.remove('pop'); void lb.offsetWidth; lb.classList.add('pop'); return; }
      LE.db.lastLang = b.dataset.l; LE.save(); levels(b.dataset.l); }));
    if ($('reset')) $('reset').onclick = () => overlay({ title: 'Reset all progress?', sub: `This deletes ${NAME() || 'the'}${NAME() ? '’s' : ''} progress in the three languages.`, primary: 'Keep progress', secondary: 'Delete progress',
      onPrimary: () => {}, onSecondary: () => { LE.resetAll(); language(); } });
  }

  // ---------- 3 · map ----------
  const MAP_PTS = (() => { const p = []; for (let i = 0; i < 8; i++) p.push({ x: 130 + i * 136, y: 250 + (i % 2 ? 40 : 0) });
    for (let i = 0; i < 8; i++) p.push({ x: 1082 - i * 124, y: 590 + (i % 2 ? -40 : 0) }); p.push({ x: 110, y: 390 }); return p; })();
  function starSvg(q) { // q = quarters filled 0..4
    const h = 20 * (q / 4);
    return `<svg width="34" height="34" viewBox="0 0 24 24" aria-hidden="true"><defs><clipPath id="sq"><rect x="0" y="${22 - h}" width="24" height="${h}"/></clipPath></defs>
      <path d="M12 2.5l2.9 6 6.6.8-4.9 4.6 1.3 6.5L12 17.2 6.1 20.4l1.3-6.5L2.5 9.3l6.6-.8z" fill="#FFC83D" clip-path="url(#sq)"/>
      <path d="M12 2.5l2.9 6 6.6.8-4.9 4.6 1.3 6.5L12 17.2 6.1 20.4l1.3-6.5L2.5 9.3l6.6-.8z" fill="none" stroke="#E2A400" stroke-width="1.8" stroke-linejoin="round"/></svg>`;
  }
  // mini Atlas walks to the paw you are on (Gabriel 2026-12-13): the same pictures as always (with his hat and clothes),
  // only smaller, lying right beside the current paw like a game piece, and hopping in from the previous paw.
  // Level finished: back to his corner.
  function mapAtlas(pts, i) {
    if (i < 0) return atlasHTML('curious', 'corner left', 'Atlas lying down');
    const p = pts[i], prev = pts[Math.max(0, i - 1)], fin = i === pts.length - 1;
    const dx = fin ? 0 : prev.x - p.x, dy = fin ? 0 : prev.y - p.y;
    return `<div class="mapwalk" style="left:${p.x + 8}px;top:${p.y - 43}px;--dx:${dx}px;--dy:${dy}px">${atlasHTML('curious', 'mini', 'Atlas')}</div>`;
  }
  // the lesson card must not cover mini Atlas nor his paw (designer, 2026-12-20): on the bottom row it ends 10 px above him
  // (above his hat, when he wears one); it only goes up by what it needs. Measured, so once more when the fonts arrive.
  function placeCard(p) {
    const el = $('mcard'); if (!el || !p || p.y < 400) return;
    const hat = HT.posed('curious', worn()) ? 14 : 0;      // the tallest hat (tophat) sticks out 13 px above mini Atlas
    const place = () => { if (el.isConnected && el.offsetHeight) el.style.top = `${Math.min(334, Math.floor(p.y - 43 - hat - 10 - el.offsetHeight))}px`; };
    place(); if (document.fonts && document.fonts.ready) document.fonts.ready.then(place);
  }
  function map(lang) {
    setTimeout(() => showNewHats(), 600);
    document.documentElement.lang = lang;
    const t = T(lang), st = LE.L(lang);
    const curIdx = st.stagesDone >= 4 ? (st.finalDone ? -1 : 16) : st.stagesDone * 4 + Math.min(st.lesson, 3);
    const nodes = MAP_PTS.map((p, i) => {
      const fin = i === 16;
      const status = fin ? (st.finalDone ? 'done' : curIdx === 16 ? 'cur' : 'lock') : i < curIdx || curIdx === -1 ? 'done' : i === curIdx ? 'cur' : 'lock';
      const size = status === 'cur' || fin ? 96 : 76;
      const cls = `node ${status}${fin ? ' fin' : ''}`;
      const inner = fin ? `<span>${starSvg(st.finalDone ? 4 : 0)}</span>` : PAW(status === 'lock' ? '#A9B8D0' : '#fff');
      const label = fin ? t.finalStage : `${t.stage} ${Math.floor(i / 4) + 1} · ${t.lessons[i % 4]}`;
      return `<button class="${cls}" style="left:${p.x}px;top:${p.y}px;width:${size}px;height:${size}px;margin:-${size / 2}px 0 0 -${size / 2}px" ${status === 'cur' ? 'data-toggle="1"' : 'disabled'} aria-label="${esc(label)}">${inner}</button>`;
    }).join('');
    let paws = '';
    for (let i = 0; i < 16; i++) { const a = MAP_PTS[i], b = MAP_PTS[i + 1];
      [0.36, 0.64].forEach((k) => { paws += `<span class="mpaw" style="left:${a.x + (b.x - a.x) * k - 11}px;top:${a.y + (b.y - a.y) * k - 11}px;opacity:${i < curIdx || curIdx === -1 ? 1 : 0.4}">${PAW('#7FBF8C')}</span>`; }); }
    const stages = [0, 1, 2, 3].map((s) => { const pos = [[96, 150], [650, 150], [830, 662], [330, 662]][s]; const [a, b] = CFG.stages[s];
      const cls = s < st.stagesDone ? 'done' : s === st.stagesDone ? 'cur' : 'lock';
      return `<span class="stg ${cls}" style="left:${pos[0]}px;top:${pos[1]}px">${t.stage} ${s + 1} · ${a}–${b}${s < st.stagesDone ? ' ✓' : ''}</span>`; }).join('');
    // current lesson card
    let card = '';
    if (curIdx < 0) {
      card = `<div class="lcardmap" id="mcard" style="left:200px;top:334px"><button class="mclose" aria-label="Close">×</button><div class="eb">★ ${esc(t.starDone)}</div><div class="tt">${esc(t.practise)}</div><div class="ds">${esc(tidy(t.reviewDesc))}</div>
        <button class="bigbtn blue sm" data-practice="1">${esc(t.practise)}</button></div>`;
    } else {
      const p = MAP_PTS[curIdx]; const isFinal = curIdx === 16; const isRev = !isFinal && st.lesson >= 4;
      const title = isFinal ? t.finalStage : isRev ? t.review : t.lessons[st.lesson];
      const desc = isFinal ? t.finalDesc : isRev ? t.reviewDesc : t.lessonDesc[st.lesson];
      const left = Math.max(isFinal ? 236 : 200, Math.min(1010, p.x - 115)); const top = 334;   // final: room for mini Atlas
      const eyebrow = isFinal ? t.finalSub : `${t.stage} ${st.stagesDone + 1}${isRev ? '' : ` · ${st.lesson + 1}/4`}`;
      const resume = st.current && st.current.idx > 0 ? `<div class="rs">${esc(t.paw)} ${st.current.idx + 1} / ${st.current.plan.length}</div>` : '';
      card = `<div class="lcardmap" id="mcard" style="left:${left}px;top:${top}px"><button class="mclose" aria-label="Close">×</button><div class="eb">${esc(eyebrow)}</div><div class="tt">${esc(title)}</div><div class="ds">${esc(tidy(desc))}</div>${resume}
        <button class="bigbtn blue sm" data-go="1">${esc(t.start)}</button></div>`;
    }
    view.innerHTML = `<section class="screen map">
      <div class="topbar"><button class="back" id="back" aria-label="Back">${BACK}</button>
        <div class="mtitle"><div>${esc(t.level)}</div><small>${esc(t.numbers)}</small></div>
        ${LE.player() ? sweetsPill(RO.sweets(LE.db).shown) : ''}
        ${LE.player() ? `<button class="pill wardpill" id="ward">${HANGER}${esc(HX[lang].open)}${newBadge()}</button>` : ''}
        <button class="pill" id="change"><span class="lc">${lang.toUpperCase()}</span>${esc(t.change)}</button>
        <div class="pill star" role="img" aria-label="${esc(st.finalDone ? t.starDone : t.starTodo)}">${starSvg(st.finalDone ? 4 : st.stagesDone)}<span>${esc(st.finalDone ? t.starDone : t.starTodo)}</span></div></div>
      ${paws}${stages}${nodes}
      <span class="stg final" style="left:46px;top:450px">${esc(t.finalStage)}</span>
      ${card}
      ${mapAtlas(MAP_PTS, curIdx)}</section>`;
    placeCard(curIdx < 16 ? MAP_PTS[curIdx] : null);
    $('back').onclick = () => levels(lang); $('change').onclick = language;
    backHome = () => map(lang); redraw = backHome; if ($('ward')) $('ward').onclick = () => wardrobe(backHome); flySweets();
    view.querySelectorAll('[data-go]').forEach((b) => (b.onclick = () => game(lang)));
    const mcard = $('mcard');
    if (mcard) {
      const setOpen = (o) => mcard.classList.toggle('closed', !o);
      mcard.querySelector('.mclose').onclick = (e) => { e.stopPropagation(); setOpen(false); };
      view.querySelectorAll('[data-toggle]').forEach((b) => (b.onclick = (e) => { e.stopPropagation(); setOpen(mcard.classList.contains('closed')); }));
      view.querySelector('.screen.map').addEventListener('click', (e) => { if (!e.target.closest('#mcard, [data-toggle], .topbar')) setOpen(false); });
    } else view.querySelectorAll('[data-toggle]').forEach((b) => (b.onclick = () => game(lang)));
    view.querySelectorAll('[data-practice]').forEach((b) => (b.onclick = () => game(lang, 'practice')));
  }

  // ---------- 4–10 · game ----------
  let G = null, drag = null, floating = null;
  function game(lang, kind) {
    document.documentElement.lang = lang;        // before preloading: in French the clips are the bicorne ones
    preloadHatClips();
    const cur = LE.startCurrent(lang, kind);
    G = { lang, cur, t: T(lang) };
    view.innerHTML = gameMarkup();
    buildKeyboard();
    $('btnCheck').onclick = check; $('btnCheckB').onclick = check;
    $('btnClose').onclick = () => overlay({ title: G.t.leaveTitle, sub: G.cur.kind === 'final' ? '' : G.t.leaveSub(G.cur.idx + 1), primary: G.t.keep, secondary: G.t.toMap,
      onPrimary: () => {}, onSecondary: () => { if (G.cur.kind === 'final') LE.abandonFinal(lang); map(lang); } });
    loadExercise();
  }
  function gameMarkup() { return `<section class="screen game">
      <header class="topbar"><button id="btnClose" class="iconbtn" aria-label="Leave lesson"><svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#8FA3C7" stroke-width="3" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button>
        <div id="progress" class="progress"></div></header>
      <section class="prompt"><span id="chip" class="chip"></span><div id="question" class="question"></div></section>
      <section class="row"><div id="slots" class="slots"></div><button id="btnCheck" class="check" disabled></button><button id="btnAyuda" class="ayuda" hidden></button></section>
      <section id="bonus" class="bonus" hidden><span class="chip bonuschip" id="bchip"></span><div class="bwrap"><div id="brows" class="brows"></div><button id="btnCheckB" class="check" disabled></button></div></section>
      <section id="keyboard" class="keyboard"></section>
      <section id="choices" class="choices" hidden></section>
      <section id="tool" class="tool" hidden></section>
      <aside class="atlas"><div id="bubble" class="bubble"></div><div id="lives" class="lives" role="img"></div><img id="atlasImg" alt="Atlas" draggable="false"><div id="atlasWear" class="awear" hidden></div><video id="atlasVid" muted playsinline preload="auto" aria-hidden="true" hidden></video></aside>
      <div id="hint" class="hint" hidden></div><div id="lcw" class="hint lcw" hidden></div></section>`; }
  function buildKeyboard() {
    const kb = $('keyboard'); const qw = QWERTY(G.lang); const acc = C.keyboard[G.lang].accents.filter((c) => !qw.flat().includes(c))
      .concat(G.ex && G.ex.typeApos && G.ex.kind !== 'free' ? ['’'] : []);   // «J’aime» stage 4: Feli types the apostrophe
    const row = (chars, accent) => `<div class="krow${accent ? ' accents' : ''}${accent && chars.length > 11 ? ' many' : ''}">${chars.map((ch) => `<button class="key${accent ? ' accent' : ''}" data-ch="${esc(ch)}" aria-label="Letter ${esc(ch)}">${esc(ch)}</button>`).join('')}</div>`;
    const extra = G.ex && G.ex.kind === 'free' ? [G.ex.typeApos ? '’' : '-', '⌫'] : G.ex && G.ex.typeHyphen ? ['-'] : [];   // numbers to 1000: Feli types the hyphen (and the spaces)
    const rows = qw.map((r, i) => (i === qw.length - 1 ? (G.ex && G.ex.shift ? ['⇧'] : []).concat(r, extra) : r));   // ⇧: «Tricky words» (February)
    kb.innerHTML = (G.ex && G.ex.digits ? row('1234567890'.split('')) : '') + rows.map((r) => row(r)).join('') + (acc.length ? row(acc, true) : '')
      + (G.ex && G.ex.kind === 'free' ? `<div class="krow"><button class="key space" data-ch=" " aria-label="Space">${({ ca: 'espai', es: 'espacio', fr: 'espace', it: 'spazio' })[G.lang] || 'space'}</button></div>` : '');
    kb.classList.toggle('tall', !!(G.ex && G.ex.kind === 'free' && acc.length));   // B-20261214-02: letters + accents + space must fit
    kb.querySelectorAll('.key[data-ch="⌫"]').forEach((k) => { k.classList.add('del'); k.setAttribute('aria-label', 'Delete'); });
    kb.querySelectorAll('.key[data-ch="⇧"]').forEach((k) => { k.classList.add('shift'); k.setAttribute('aria-label', 'Capital letter'); });
    kb.querySelectorAll('.key[data-ch="-"]').forEach((k) => { k.classList.add('hyph'); k.setAttribute('aria-label', 'Hyphen'); });
    kb.querySelectorAll('.key[data-ch="’"]').forEach((k) => { k.classList.add('hyph'); k.setAttribute('aria-label', 'Apostrophe'); });
    kb.querySelectorAll('.key').forEach((k) => k.addEventListener('pointerdown', (e) => startDrag(e, { ch: k.dataset.ch, from: 'key' })));
  }
  // B-20261215-02: leaving a lesson and coming back gives the bones back, but a word that already failed or had help is not
  // perfect. The note lives in the saved lesson, with the number of the exercise, and is forgotten with the next one.
  function markTry() { G.cur.tried = { i: G.cur.idx, failed: !!G.failed, helped: !!G.helped, help: !!(G.lcw || G.hadHelp) }; LE.save(); }
  const triedNow = () => (G.cur.tried && G.cur.tried.i === G.cur.idx ? G.cur.tried : {});
  function loadExercise() {
    const ex = G.cur.plan[G.cur.idx];
    G.t0 = Date.now();
    if (ex.type === 'BONUS') {
      const BX = CFG.bonusBoxes; const rows = ex.nums.map((n) => Array.from(LE.word(G.lang, n)));
      Object.assign(G, { ex, isBonus: true, rows, letters: rows.flat(), max: CFG.bonusBones, lives: CFG.bonusBones,
        typed: Array(BX * 3).fill(null), locked: Array(BX * 3).fill(false), bad: [], rowBad: [], resets: 0, failed: false, hinted: false, ghost: false, cursor: 0, done: false, phase: 'play' });
      return render();
    }
    G.isBonus = false;
    const letters = Array.from(LE.word(G.lang, ex.n));
    const max = G.cur.kind === 'final' ? CFG.finalBones : CFG.livesFor(letters.length);
    Object.assign(G, { ex, letters, max, lives: G.cur.kind === 'final' ? G.cur.bonesLeft : max, typed: letters.map(() => null), locked: letters.map(() => false), bad: [],
      resets: 0, failed: !!triedNow().failed, hinted: false, ghost: ex.type === 'A', cursor: null, done: false, phase: 'play' });
    render();
  }
  function render() {
    if (G.topic) return tRender();
    const t = G.t, ex = G.ex, cur = G.cur;
    $('bonus').hidden = !G.isBonus; document.querySelector('.game .prompt').hidden = !!G.isBonus; document.querySelector('.game .row').hidden = !!G.isBonus;
    if (G.isBonus) return renderBonus();
    $('progress').innerHTML = cur.kind === 'final' ? `${esc(t.finalStage)} · <b>${cur.idx + 1} / ${cur.plan.length}</b>` : cur.kind === 'practice' ? `${esc(t.practise)} · <b>${t.paw} ${cur.idx + 1}</b>`
      : `${esc(t.stage)} ${cur.stage + 1} · <b>${esc(t.paw)} ${cur.idx + 1}</b>`;
    $('chip').textContent = ex.type === 'A' ? t.newNum : ex.text ? t.clue : t.write;
    $('chip').classList.toggle('new', ex.type === 'A');
    const q = $('question');
    if (ex.text) { q.className = 'question'; q.textContent = ex.text; }
    else { q.className = 'question digit'; q.innerHTML = `${ex.n}${ex.type === 'A' ? `<span class="eq"> = ${esc(G.letters.join(''))}</span>` : ''}`; }
    const n = G.letters.length; const size = n <= 5 ? [88, 12, 60] : n <= 7 ? [76, 10, 52] : [64, 8, 44];
    const slots = $('slots'); slots.style.gap = size[1] + 'px';
    slots.innerHTML = G.letters.map((c, i) => { const has = G.typed[i] != null;
      const cls = 'slot' + (G.locked[i] ? ' ok' : G.bad.includes(i) ? ' bad' : has ? ' filled' : '') + (!has && G.ghost ? ' ghost' : '') + (G.cursor === i && !has ? ' target' : '');
      return `<div class="${cls}" data-i="${i}" style="width:${size[0]}px;font-size:${size[2]}px" aria-label="Box ${i + 1}">${esc(has ? G.typed[i] : G.ghost ? c : '')}</div>`; }).join('');
    slots.querySelectorAll('.slot').forEach((d) => d.addEventListener('pointerdown', (e) => onSlotDown(e, Number(d.dataset.i))));
    const full = G.typed.every((x) => x != null);
    atlasFor(full);
    const btn = $('btnCheck'); btn.textContent = t.check; btn.disabled = !full || G.bad.length > 0 || G.done;
  }
  function renderBonus() {
    const t = G.t, BX = CFG.bonusBoxes;
    $('progress').innerHTML = `${esc(t.stage)} ${G.cur.stage + 1} · <b>★ ${esc(t.bonus)}</b>`;
    $('bchip').textContent = t.bonusChip;
    $('brows').innerHTML = G.rows.map((w, r) => `<div class="brow${G.rowBad.includes(r) ? ' rowbad' : ''}"><span class="bnum">${G.ex.nums[r]}</span>${Array.from({ length: BX }, (_, c) => {
      const i = r * BX + c, has = G.typed[i] != null;
      const cls = 'slot bs' + (G.locked[i] ? ' ok' : G.bad.includes(i) ? ' bad' : has ? ' filled' : '') + (G.cursor === i && !has ? ' target' : '');
      return `<div class="${cls}" data-i="${i}" aria-label="Number ${r + 1}, box ${c + 1}">${esc(has ? G.typed[i] : '')}</div>`; }).join('')}</div>`).join('');
    $('brows').querySelectorAll('.slot').forEach((d) => d.addEventListener('pointerdown', (e) => onSlotDown(e, Number(d.dataset.i))));
    const full = G.rows.every((w, r) => G.typed.slice(r * BX, r * BX + BX).some((x) => x != null));
    const btn = $('btnCheckB'); btn.textContent = t.check; btn.disabled = !full || G.bad.length > 0 || G.done;
    atlasFor(full);
  }
  function atlasFor(full) {
    const t = G.t, ex = G.ex;
    $('lives').innerHTML = Array.from({ length: G.max }, (_, i) => BONE(i >= G.lives ? 'lost' : '')).join('');
    $('lives').setAttribute('aria-label', t.bonesLeft(G.lives, G.max));
    let mood = 'happy', say = t.idle, warn = false;
    if (G.done) { mood = 'celebrate'; say = t.wellDone; }
    else if (G.phase === 'reset') { mood = 'verysad'; say = t.resetTitle; warn = true; }
    else if (drag && drag.moved) { mood = 'curious'; say = t.drag; }
    else if (G.lives === 1 && G.max > 1) { mood = 'sad'; say = t.last; warn = true; }
    else if (G.lives < G.max) { mood = 'worried'; say = t.lost1; warn = true; }
    else if (full) { mood = 'curious'; say = t.ready; }
    else if (ex.type === 'A') { mood = 'sitting'; say = t.intro; }
    setAtlas(mood, say, warn);
  }
  // Animated clips (from the Gemini video). Each clip plays once and stays on its last frame.
  // Before it starts we show its own first frame, so there is no jump between photo and video.
  // The calm clip plays only once per session (not on every word), then Atlas keeps resting.
  // bh = height / width of the clip without hat: the hat clips are taller (room for the hat on top), so the bones and bubble go up
  const VID = { happy: { name: 'rest', src: AV('assets/video/atlas-rest.mp4'), w: 340, bh: 400 / 540, still: 'restStart', end: 'restEnd', perSession: true },
    celebrate: { name: 'celebrate', src: AV('assets/video/atlas-celebrate.mp4'), w: 300, bh: 520 / 490, still: 'celebStart' },
    verysad: { name: 'sad', src: AV('assets/video/atlas-sad.mp4'), w: 340, bh: 400 / 494, still: 'sadStart' } };
  const ATLAS_H = 290;                         // bubble and bones stay at a fixed height: no jumping around
  Object.values(VID).forEach((v) => { try { fetch(v.src).catch(() => {}); } catch (e) {} });
  const preloadHatClips = () => { const id = worn(); Object.values(VID).forEach((v) => { const s = HT.video(v.name, id); if (s) { try { fetch(s).catch(() => {}); } catch (e) {} } }); };
  let atlasGen = 0;                            // every change bumps this; old timers check it and do nothing
  function showImage(key) {
    const img = $('atlasImg'), vid = $('atlasVid'); atlasGen++;
    img.className = FRAME[key] ? 'vframe' : key === 'celebrate' ? 'celebrate' : key === 'sitting' ? 'sitting' : '';
    img.style.width = FRAME[key] ? FRAME[key] + 'px' : ''; img.style.right = '';
    const p = HT.posed(key, worn());                          // a picture of this pose with his hat on: same Atlas, bigger canvas
    let lift = 0;
    const cs = getComputedStyle(img), w = parseFloat(cs.width), r = parseFloat(cs.right) || 0;
    if (p) { img.style.width = w * p.kw + 'px'; img.style.right = r - w * p.kx + 'px';
      lift = Math.round(w * p.ky * 0.9); }                    // the hat makes Atlas taller: lift the bones and the bubble for this picture
    wearAt(key, w, r);
    placeTop(lift);
    const want = p ? p.src : IMG[key];
    if (!img.src.endsWith(want)) img.src = want;
    img.hidden = false; img.style.opacity = 1; vid.hidden = true; vid.pause();
  }
  // the clothes over the exercise Atlas: a box exactly over the plain pose (w px wide, r px from the right), with the layers inside
  function wearAt(key, w, r) {
    const el = $('atlasWear'); if (!el) return;
    const sz = HT.SIZE[key], lay = sz ? poseLayers(key) : '';
    if (el.dataset.k !== lay) { el.innerHTML = lay; el.dataset.k = lay; }
    el.hidden = !lay;
    if (lay) { el.style.width = w + 'px'; el.style.right = r + 'px'; el.style.height = w * sz[1] / sz[0] + 'px'; }
  }
  const wearShow = (on) => { const el = $('atlasWear'); if (el) el.hidden = !on || !el.innerHTML; };
  // bones and bubble sit above Atlas; with a hat picture/clip they go up (lift). Kept in atlasLift so a re-render
  // while a hat clip is playing or resting on its last frame keeps them up (they used to drop behind the clip)
  let atlasLift = 0;
  function placeTop(lift) { atlasLift = lift; const l = $('lives'), b = $('bubble'); if (!l || !b) return;   // B-20261213-01: the exercise may be gone when a late clip starts
    l.style.bottom = ATLAS_H + 40 + lift + 'px'; b.style.bottom = ATLAS_H + 40 + 64 + lift + 'px'; }
  function setAtlas(mood, say, warn) {
    const img = $('atlasImg'), vid = $('atlasVid');
    const b = $('bubble'); b.innerHTML = esc(say == null ? '' : say).replace(/[a-zà-ÿ]*(?:-[a-zà-ÿ]+)+/gi, '<span class="nw">$&</span>');   // «-ing», «TÍ-mi-da»: never split at the hyphen
    b.classList.toggle('warn', !!warn);
    const v = VID[mood];
    const key = v && v.perSession ? mood : mood + ':' + G.ex.n + ':' + G.cur.idx + ':' + G.resets;
    if (v && G.clipKey === key) return placeTop(atlasLift);   // this clip is running or resting on its last frame: same height as before
    const done = (G.clipsDone = G.clipsDone || new Set());
    if (G.clipKey && G.clipKey !== key && VID[G.clipKey] && VID[G.clipKey].perSession) done.add(G.clipKey);   // calm clip interrupted: don't replay it this session
    if (v && !done.has(key)) {
      showImage(v.still); const gen = atlasGen;               // its first frame, until the video really plays
      G.clipKey = key;
      const hv = HT.video(v.name, worn());                     // same clip with his hat on, if we have it (its first frame is the still above)
      vid.style.width = v.w + 'px'; vid.loop = false; vid.style.opacity = 1; vid.src = hv || v.src;
      const fallback = () => { if (gen === atlasGen) { vid.pause(); vid.hidden = true; img.hidden = false; wearShow(true); done.add(key); } };
      vid.onplaying = () => { if (gen !== atlasGen || !vid.isConnected) return; vid.hidden = false; img.hidden = true; wearShow(false);   // videos: no clothes (decided 2026-12-04)
        if (hv && vid.videoWidth) { const extra = v.w * (vid.videoHeight / vid.videoWidth - v.bh);   // the hat clip is taller: lift the bones and the bubble above it
          placeTop(Math.max(atlasLift, Math.round(extra * 0.9))); } };
      vid.onended = () => { if (gen !== atlasGen) return; done.add(key); };
      vid.onerror = fallback;
      const pr = vid.play(); if (pr && pr.catch) pr.catch(fallback);
      setTimeout(() => { if (gen === atlasGen && vid.paused && vid.currentTime === 0) fallback(); }, 2500);
      return;
    }
    G.clipKey = null;
    showImage(v && v.end ? v.end : mood);                     // after the calm clip, keep its resting frame
  }

  // drag & tap
  function toStage(e) { const r = stage.getBoundingClientRect(), s = r.width / 1280; return { x: (e.clientX - r.left) / s, y: (e.clientY - r.top) / s }; }
  function slotAt(e) { if (floating) floating.style.display = 'none'; const el = document.elementFromPoint(e.clientX, e.clientY); if (floating) floating.style.display = '';
    const s = el && el.closest('.slot'); return s ? Number(s.dataset.i) : -1; }
  function onSlotDown(e, i) {
    if (G.done || G.locked[i] || G.phase !== 'play') return;
    startDrag(e, G.typed[i] != null ? { ch: G.typed[i], from: 'slot', idx: i } : { ch: null, from: 'empty', idx: i });
  }
  function startDrag(e, info) {
    if (!G || G.done || G.phase !== 'play' || drag) return;
    e.preventDefault(); const p = toStage(e);
    drag = Object.assign({ id: e.pointerId, x0: p.x, y0: p.y, moved: false, target: -1 }, info);
    window.addEventListener('pointermove', onMove); window.addEventListener('pointerup', onUp); window.addEventListener('pointercancel', onCancel);
  }
  function onMove(e) {
    if (!drag || e.pointerId !== drag.id) return; const p = toStage(e);
    if (!drag.moved) {
      if (!drag.ch || G.free || Math.hypot(p.x - drag.x0, p.y - drag.y0) < 10) return;
      drag.moved = true; floating = document.createElement('div'); floating.className = 'floating'; floating.textContent = drag.ch; stage.appendChild(floating);
      if (drag.from === 'slot') G.typed[drag.idx] = null;
      render();
    }
    floating.style.left = p.x + 'px'; floating.style.top = p.y + 'px';
    const ti = slotAt(e);
    if (ti !== drag.target) { document.querySelectorAll('.slot.target').forEach((s) => s.classList.remove('target'));
      if (ti >= 0 && !G.locked[ti]) document.querySelector(`.slot[data-i="${ti}"]`).classList.add('target'); drag.target = ti; }
  }
  function onUp(e) {
    if (!drag || e.pointerId !== drag.id) return; const d = drag; endDrag();
    if (d.moved) { const ti = slotAt(e); if (ti >= 0 && !G.locked[ti]) { G.typed[ti] = d.ch; G.cursor = null; } }
    else if (d.from === 'key') typeKey(d.ch);
    else if (d.from === 'empty' && G.isBonus) G.cursor = d.idx;
    else if (d.from === 'empty') G.cursor = G.cursor === d.idx ? null : d.idx;   // tap an empty box: next letter goes there
    else if (d.from === 'slot') { G.typed[d.idx] = null; G.cursor = d.idx; }      // tap a filled box: remove the letter
    render();
  }
  // put a letter in a box (on-screen key tap or real keyboard)
  function typeKey(ch) {
    if (G.phase === 'look') return;                                // «Look, cover, write»: the keyboard waits while the word is shown
    if (G.col) return colType(ch);
    if (ch === '⇧') { G.shift = !G.shift; return; }                // capital letter for the next letter only
    if (G.shift) { G.shift = false; if (/^[a-z]$/.test(ch)) ch = ch.toUpperCase(); }
    if (walking()) return;                                         // «All the way around»: first all the sides, then the keypad
    if (G.fr) return fracType(ch);                                 // «Fractions»: the gap chosen, top or bottom
    if (G.free) { if (ch === '⌫') G.typed.pop(); else if (G.typed.length < (G.ex.numeric ? 3 : 40) && !(ch === ' ' && (!G.typed.length || G.typed[G.typed.length - 1] === ' '))) G.typed.push(ch); return; }
    if (G.isBonus) {                                               // Bonus: type at the cursor and move right along the same word
      const BX = CFG.bonusBoxes; let i = G.cursor;
      if (i != null) { const end = Math.floor(i / BX) * BX + BX; while (i < end && (G.typed[i] != null || G.locked[i])) i++;
        if (i < end) { G.typed[i] = ch; G.cursor = i + 1 < end ? i + 1 : null; } }
      return;
    }
    const c = G.cursor;                                            // it goes to the chosen box, or the first empty one
    const i = c != null && G.typed[c] == null && !G.locked[c] ? c : G.typed.findIndex((x, k) => x == null && !G.locked[k]);
    if (i >= 0) { G.typed[i] = ch; G.cursor = null; }
  }
  // real keyboard (tablet/computer keyboard): letters on the screen keyboard, Backspace removes, Enter = Check
  document.addEventListener('keydown', (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey || drag) return;
    if (e.target.closest && e.target.closest('input, textarea')) return;
    const kb = $('keyboard');
    if (!kb || kb.hidden || !kb.querySelector('.key') || stage.querySelector('.overlay')) return;
    if (!G || !G.typed || G.done || G.phase !== 'play' || (G.bad && G.bad.length)) return;
    if (e.key === 'Enter') {
      const b = G.col ? $('btnCol') : G.isBonus ? $('btnCheckB') : $('btnCheck');
      if (b && !b.disabled) { e.preventDefault(); b.click(); }
      return;
    }
    if (e.key === 'Backspace') {
      e.preventDefault();
      if (G.col) { colBack(); return render(); }
      if (G.free) { G.typed.pop(); return render(); }
      if (G.fr) { fracType('⌫'); return render(); }
      const from = G.cursor != null ? G.cursor - 1 : G.typed.length - 1;
      for (let i = from; i >= 0; i--) if (G.typed[i] != null && !G.locked[i]) { G.typed[i] = null; G.cursor = i; break; }
      return render();
    }
    if (e.key.length !== 1) return;
    const keys = [...kb.querySelectorAll('.key')].map((k) => k.dataset.ch);
    const ch = keys.includes(e.key) ? e.key : keys.includes(e.key.toLowerCase()) ? e.key.toLowerCase() : (e.key === "'" || e.key === '’') && keys.includes('’') ? '’' : null;
    if (!ch || ch === '⇧') return;
    if (G.ex && G.ex.shift && /^[A-Z]$/.test(e.key)) G.shift = true;   // Shift or Caps Lock on a real keyboard
    e.preventDefault();
    if (G.isBonus && G.cursor == null) G.cursor = G.typed.findIndex((x, k) => x == null && !G.locked[k]);
    typeKey(ch); render();
  });
  function onCancel() { if (drag && drag.from === 'slot' && drag.moved) G.typed[drag.idx] = drag.ch; endDrag(); render(); }
  function endDrag() { window.removeEventListener('pointermove', onMove); window.removeEventListener('pointerup', onUp); window.removeEventListener('pointercancel', onCancel);
    if (floating) floating.remove(); floating = null; drag = null; }

  // check
  function check() {
    if (G.topic) return tCheckWrite();
    if (G.done) return;
    if (G.isBonus) return checkBonus();
    const bad = [];
    G.letters.forEach((c, i) => { if (G.locked[i]) return; if (G.typed[i] === c) G.locked[i] = true; else bad.push(i); });
    if (!bad.length) return complete();
    G.failed = true; G.lives -= 1; G.bad = bad; SG.bone(G.cur, G.letters.join(''), G.typed.join(''));
    if (G.cur.kind === 'final') G.cur.bonesLeft = G.lives;
    G.helped = false; markTry();
    render();
    setTimeout(() => { bad.forEach((i) => { G.typed[i] = null; }); G.bad = [];
      if (G.lives <= 0) { G.phase = 'reset'; render(); outOfBones(); } else render(); }, 750);
  }
  function checkBonus() {
    const BX = CFG.bonusBoxes; const bad = [], rowBad = [];
    G.rows.forEach((w, r) => {
      const t = G.typed.slice(r * BX, r * BX + BX);
      const right = w.every((c, i) => t[i] === c) && t.slice(w.length).every((x) => x == null);
      t.forEach((x, i) => { if (x == null) return; if (i < w.length && x === w[i]) G.locked[r * BX + i] = true; else bad.push(r * BX + i); });
      if (!right) rowBad.push(r);
    });
    if (!rowBad.length) {
      G.done = true; render(); SG.done(G.cur, G.t0); LE.record(G.lang, G.ex, true);
      return setTimeout(() => overlay({ side: true, title: G.t.bonusWon, sub: G.t.bonusWonSub, primary: G.t.next, green: true, onPrimary: () => sessionEnd(LE.finishSession(G.lang)) }), 900);
    }
    rowBad.forEach((r, k) => { SG.bone(G.cur, G.rows[r].join(''), G.typed.slice(r * BX, r * BX + BX).map((x) => x || '').join('')); if (k) SG.log(G.cur).bones -= 1; });   // one bone for the whole Bonus
    G.failed = true; G.lives -= 1; G.bad = bad; G.rowBad = rowBad; render();
    setTimeout(() => {
      bad.forEach((i) => { G.typed[i] = null; }); G.bad = []; G.rowBad = [];
      const r0 = rowBad[0]; let c = r0 * BX; while (G.locked[c] || G.typed[c] != null) c++; G.cursor = c;
      if (G.lives <= 0) {
        G.phase = 'reset'; render(); SG.done(G.cur, G.t0); LE.record(G.lang, G.ex, false);
        overlay({ side: true, title: G.t.bonusLost, sub: G.t.bonusLostSub, primary: G.t.next, onPrimary: () => sessionEnd(LE.finishSession(G.lang)) });
      } else render();
    }, 750);
  }
  function outOfBones() {
    const t = G.t;
    if (G.cur.kind === 'final') {
      SG.done(G.cur, G.t0); track({ kind: 'final', total: G.cur.plan.length, perfect: G.cur.perfect, stage: 4 }, 'no superada'); LE.save();
      return overlay({ side: true, title: t.finalOutTitle, sub: t.finalOutSub, primary: t.finalRetry, onPrimary: () => { LE.abandonFinal(G.lang); game(G.lang, 'final'); } });
    }
    overlay({ side: true, title: t.resetTitle, sub: t.resetSub, primary: t.tryAgain, onPrimary: () => {
      G.resets += 1; G.typed = G.letters.map(() => null); G.locked = G.letters.map(() => false); G.lives = G.max; G.phase = 'play';
      if (G.resets >= 3) G.ghost = true;                       // 3rd reset: step back to the model
      render();
      if (G.resets === 2) { G.hinted = true; const h = $('hint'); h.textContent = G.letters.join(''); h.hidden = false; setTimeout(() => { h.hidden = true; }, CFG.hintMs); }
    } });
  }
  function complete() {
    G.done = true; render();
    const perfect = !G.failed && G.resets === 0 && !G.hinted && (G.ex.type === 'A' || !G.ghost);
    SG.done(G.cur, G.t0, G.hinted || (G.ghost && G.ex.type !== 'A'));
    LE.record(G.lang, G.ex, perfect);
    const t = G.t; const last = G.cur.idx >= G.cur.plan.length;
    setTimeout(() => overlay({ side: true, title: t.wellDone, sub: G.ex.type === 'A' ? `${G.ex.n} = ${G.letters.join('')}` : perfect ? t.perfect : t.done, primary: t.next, green: true,
      onPrimary: () => { if (!last) loadExercise(); else sessionEnd(LE.finishSession(G.lang)); } }), 900);
  }
  // «Quién juega» (B24): one summary per finished lesson, practice or final (also a final that runs out of bones)
  function track(res, result) {
    const t = G.t, fin = G.topic ? G.cur.final : res.kind === 'final';
    SG.push(LE.player(), { lang: G.lang, level: G.topic ? `${G.lv.title} (${G.id})` : `Números 1–20 (numbers)`,
      stage: fin ? 'final' : res.kind === 'practice' ? '–' : res.stage + 1, kind: fin ? 'final' : res.kind === 'practice' ? 'práctica' : 'lección',
      lesson: fin ? '' : G.topic ? lessonInfo(G.lv, res.stage, res.lesson).name : res.kind === 'practice' ? t.practise : res.lesson >= 4 ? t.review : t.lessons[res.lesson],
      total: res.counted || res.total, perfect: res.perfect, result: fin ? result || `superada · huesos: ${G.cur.bonesLeft}` : '' }, G.cur, LE, KID || DEV || /^staging--/.test(location.hostname));
  }
  function sessionEnd(res) {
    track(res);
    const bag = res.stageCompleted || res.levelCompleted ? earnHat(res.levelCompleted) : false;
    earnScarf(G.lang, { stage: res.stageCompleted, final: res.levelCompleted, practice: res.kind === 'practice' });
    res.sweets = earnSweets({ kind: res.kind, allPerfect: res.perfect >= res.counted && res.bonus !== 'lost', stageCompleted: res.stageCompleted, bag });
    if (res.levelCompleted) return levelDone(G.lang, res);
    lessonDone(G.lang, res);
  }

  // ---------- 10b · lesson complete ----------
  function dots(p) { const k = Math.min(3, p.B + p.C1 + p.C2); return '●'.repeat(k) + `<span class="off">${'●'.repeat(3 - k)}</span>`; }
  function lessonDone(lang, res) {
    const t = T(lang), st = LE.L(lang); const s = Math.min(res.stage, 3);
    const title = res.kind === 'practice' ? t.practise : res.lesson >= 4 ? t.review : t.lessons[res.lesson];
    view.innerHTML = `<section class="screen lend">
      <div class="disc"></div>${atlasHTML('bone', 'bone', 'Atlas with his bone')}
      <div class="col"><div class="eb">${res.kind === 'practice' ? '' : `${esc(t.stage)} ${s + 1} · `}${esc(title)}</div><h1>${esc(t.lessonDone)}</h1>
        <div class="tiles"><div class="tile"><span class="lbl">${esc(t.exercises)}</span><span class="big">${res.total}/${res.total}</span></div>
          <div class="tile"><span class="lbl">${esc(t.perfectN)}</span><span class="big green">${res.perfect}</span></div>${sweetTile(res.sweets && res.sweets.lesson)}</div>
        ${res.bonus ? `<div class="tile bossrow"><span class="tag">★ ${esc(t.bonus)}</span><span class="bw">${res.bonus === 'won' ? '✓ ' + esc(t.bonusWon) : esc(t.bonusLost)}</span></div>` : ''}
        ${res.kind === 'practice' ? '' : `<div class="lbl">${esc(t.mastery)}</div><div class="nums">${LE.stageNums(s).map((n) => `<div class="num"><b>${esc(LE.word(lang, n))}</b><span class="dots">${dots(st.perf[n])}</span></div>`).join('')}</div>`}
        <button class="bigbtn green" id="go">${esc(res.stageCompleted ? t.next : t.backMap)}</button></div></section>`;
    $('go').onclick = () => (res.stageCompleted ? stageDone(lang, res) : map(lang));
  }

  // ---------- 11 · stage complete ----------
  function stageDone(lang, res) {
    const t = T(lang); const s = res.stage; const next = s + 1;
    const confetti = Array.from({ length: 24 }, (_, i) => `<i style="left:${(i * 173) % 1240 + 10}px;top:${(i * 97) % 150 + (i % 3 ? 10 : 640)}px;width:${14 + (i % 3) * 6}px;background:${['#2F6FED', '#FF9F1C', '#22A86B', '#E5484D', '#FFC83D'][i % 5]};transform:rotate(${(i * 37) % 90 - 45}deg)"></i>`).join('');
    view.innerHTML = `<section class="screen sdone"><div class="confetti">${confetti}</div>
      <div class="col"><div class="eb">${esc(t.level)}</div><h1>${esc(t.stageDone(s + 1))}</h1><div class="badge">${PAW('#fff')}</div>
        <div class="sub">${esc(t.stageSub)}</div>
        ${res.sweets && res.sweets.stage ? `<div class="sgot">${CHU('mid')}<b>${esc(SL().got(res.sweets.stage + (res.sweets.bag || 0)))}</b>${res.sweets.bag ? `<small>${esc(SL().bigBag)}</small>` : ''}</div>` : ''}
        <div class="chips">${LE.stageNums(s).map((n) => `<span class="chip2"><span class="ok">✓</span>${esc(LE.word(lang, n))}</span>`).join('')}</div>
        <div class="unlock">${PAW('#fff')}<div><small>${esc(t.unlocked)}</small><b>${next < 4 ? `${esc(t.stage)} ${next + 1} · ${CFG.stages[next][0]}–${CFG.stages[next][1]}` : esc(t.unlockedFinal)}</b></div></div>
        <button class="bigbtn orange" id="go">${esc(t.next)}</button></div>
      ${atlasHTML('celebrate', 'hero', 'Atlas celebrating')}</section>`;
    $('go').onclick = () => map(lang);
    setTimeout(() => showNewHats(), 1200);
  }

  // ---------- 12 · level complete ----------
  function levelDone(lang, res) {
    const t = T(lang), st = LE.L(lang);
    const weak = Array.from({ length: 20 }, (_, i) => i + 1).filter((n) => st.perf[n].fails > 0).sort((a, b) => st.perf[b].fails - st.perf[a].fails).slice(0, 3);
    const confetti = Array.from({ length: 30 }, (_, i) => `<i style="left:${(i * 211) % 1260}px;top:${(i * 131) % 780}px;width:${12 + (i % 3) * 6}px;background:${['#FFC83D', '#FF9F1C', '#22A86B', '#E5484D', '#7FA8FF'][i % 5]};transform:rotate(${(i * 41) % 90 - 45}deg)"></i>`).join('');
    view.innerHTML = `<section class="screen ldone"><div class="confetti">${confetti}</div>
      <div class="col"><div class="head">${starSvg(4).replace('width="34" height="34"', 'width="110" height="110"')}<div><div class="eb">${esc(t.numbers)}</div><h1>${esc(t.levelDone)}</h1></div></div>
        <div class="tiles"><div class="tile"><span class="lbl">${esc(t.finalStage)}</span><span class="big">${esc(t.finalResult(res.bonesLeft))}</span></div>
          <div class="tile"><span class="big gold">★ ${esc(t.youWon)}</span></div>${sweetTile(res.sweets && res.sweets.level + (res.sweets.bag || 0))}</div>
        <div class="lbl">${esc(t.canSpell)}</div>
        <div class="grid">${Array.from({ length: 20 }, (_, i) => i + 1).map((n) => `<div class="cell${weak.includes(n) ? ' weak' : ''}"><b>${esc(LE.word(lang, n))}</b><span>${n}</span></div>`).join('')}</div>
        <div class="btns"><button class="bigbtn white" id="prac">${esc(t.practise)}</button><button class="bigbtn orange" id="go">${esc(t.backMap)}</button></div></div>
      ${dogHTML('hero')}<div class="lbubble">${esc(t.star)}</div></section>`;
    $('go').onclick = () => map(lang); $('prac').onclick = () => game(lang, 'practice');
    setTimeout(() => showNewHats(), 1200);
  }

  // =====================================================================
  // Topic levels (comparatives, hiato/diptongo…): levels menu, map, game
  // =====================================================================
  const FIXED = /^[ |\-’'?!]$/;
  const isFixed = (ex, c) => FIXED.test(c) && !(ex && ex.typeHyphen && c === '-') && !(ex && ex.typeApos && c === '’');   // «J’aime» stage 4: the ’ too   // numbers to 1000: the hyphen is a box Feli fills
  // letters already written in the boxes: the fixed ones, and the ones a level gives (ex.given, «Parole gemelle» Con aiuto)
  const preset = (ex, c, i) => isFixed(ex, c) || !!(ex && ex.given && ex.given[i]);
  const tipFor = (ex, typed) => (ex && ex.tips && window.LEVEL_TIPS && window.LEVEL_TIPS[ex.tips] ? window.LEVEL_TIPS[ex.tips](typed, ex.answerText || ex.answer, ex) : null);   // ex: «L’apòstrof» needs the word after the article
  const LX = {
    fr: { choose: 'Choisis un niveau', newTag: 'Nouveau', soon: 'D’autres niveaux arrivent bientôt', lvl: 'Niveau', stageDone: (n) => `Étape ${n} terminée !`, levelDone: 'Niveau terminé !', star: 'Tu as gagné l’étoile !', allStages: 'Toutes les étapes', finalTitle: 'Étape finale', rightAnswer: 'Bonne réponse', notThat: 'Pas celui-là — essaie un autre !', missCut: 'Il manque une coupure !', nowDecide: 'Maintenant, lequel ?' },
    en: { choose: 'Choose a level', newTag: 'New', soon: 'More levels coming soon', lvl: 'Level', stageDone: (n) => `Stage ${n} complete!`, levelDone: 'Level complete!', star: 'You won the star!', allStages: 'All stages', finalTitle: 'Final stage', rightAnswer: 'Right answer', notThat: 'Not that one — try another!', missCut: 'A cut is missing!', nowDecide: 'Now: which one is it?' },
    es: { choose: 'Elige un nivel', newTag: 'Nuevo', soon: 'Pronto habrá más niveles', lvl: 'Nivel', stageDone: (n) => `¡Etapa ${n} completada!`, levelDone: '¡Nivel completado!', star: '¡Has ganado la estrella!', allStages: 'Todas las etapas', finalTitle: 'Etapa final', rightAnswer: 'Respuesta correcta', notThat: '¡Esa no! Prueba otra.', missCut: '¡Falta algún corte!', nowDecide: 'Ahora: ¿hiato o diptongo?' },
    it: { choose: 'Scegli un livello', newTag: 'Nuovo', soon: 'Presto arriveranno altri livelli', lvl: 'Livello', stageDone: (n) => `Tappa ${n} finita!`, levelDone: 'Livello finito!', star: 'Hai vinto la stella!', allStages: 'Tutte le tappe', finalTitle: 'Tappa finale', rightAnswer: 'Risposta giusta', notThat: 'Non questa: provane un’altra!', missCut: 'Manca un taglio!', nowDecide: 'Adesso: quale?' },
    ca: { choose: 'Tria un nivell', newTag: 'Nou', soon: 'Aviat hi haurà més nivells', lvl: 'Nivell', stageDone: (n) => `Etapa ${n} completada!`, levelDone: 'Nivell completat!', star: 'Has guanyat l’estrella!', allStages: 'Totes les etapes', finalTitle: 'Etapa final', rightAnswer: 'Resposta correcta', notThat: 'Aquesta no! Prova’n una altra.', missCut: 'Falta algun tall!', nowDecide: 'Ara: quin és?' }
  };
  const getLevel = (lang, id) => (window.LEVELS[lang] || []).find((l) => l.id === id);
  function tState(lang, id) {
    const db = LE.db; db.topics = db.topics || {}; db.topics[lang] = db.topics[lang] || {};
    if (!db.topics[lang][id]) db.topics[lang][id] = { stage: 0, lesson: 0, finalDone: false, current: null };
    return db.topics[lang][id];
  }
  // Italian opens when French level 4 («Le temps et ma journée») has its star (Gabriel, 2026-12-08)
  const italianOpen = () => !!LE.player() && !!tState('fr', 'fr-time').finalDone;
  const lessonInfo = (lv, s, l) => { const o = (lv.stageLessons && lv.stageLessons[s]) || lv; return { name: o.lessons[l], desc: o.lessonDesc[l], chip: o.chip[l] }; };
  // a stage can have its own number of lessons (stageLessons); otherwise all stages have lv.lessons
  const nLessons = (lv, s) => ((lv.stageLessons && lv.stageLessons[s]) || lv).lessons.length;
  const lessonBase = (lv, s) => { let k = 0; for (let i = 0; i < Math.min(s, lv.stages.length); i++) k += nLessons(lv, i); return k; };
  const nodeAt = (lv, i) => { let s = 0; while (s < lv.stages.length - 1 && i >= lessonBase(lv, s + 1)) s++; return { s, l: i - lessonBase(lv, s) }; };
  function tProgress(lv, st) { const total = lessonBase(lv, lv.stages.length) + 1; return st.finalDone ? 1 : (lessonBase(lv, st.stage) + (st.stage < lv.stages.length ? st.lesson : 0)) / total; }

  // ---------- levels menu ----------
  // the levels screen says which language it is and lets you change it right there (Gabriel, 2026-12-06: "Let's play" goes
  // straight to the last language and it wasn't clear how to pick another one)
  const CHLANG = { en: 'Change language', es: 'Cambiar idioma', ca: 'Canviar d’idioma', fr: 'Changer de langue', it: 'Cambia lingua' };
  function levels(lang) {
    setTimeout(() => showNewHats(), 600);
    document.documentElement.lang = lang;
    const t = T(lang), x = LX[lang], num = LE.L(lang);
    const numP = num.finalDone ? 1 : (num.stagesDone * 4 + Math.min(num.lesson, 4)) / 17;
    const hasNum = lang !== 'fr' && lang !== 'it', first = hasNum ? 2 : 1;
    const cards = (hasNum ? [`<button class="lcard lv" data-id="numbers"><span class="code" style="background:#22A86B">1–20</span><span class="lname">${esc(t.level)}</span><span class="meta">${esc(t.numbers)}</span><span class="bar"><span style="width:${Math.round(numP * 100)}%;background:#22A86B"></span></span></button>`] : []).concat((window.LEVELS[lang] || []).map((lv, i) => { const st = tState(lang, lv.id), p = tProgress(lv, st);
        // a level can open with the star of another one (lv.after: «Parole gemelle» after «Numeri 0–20 e colori»); PRUEBA can play it
        const shut = lv.after && !tState(lang, lv.after).finalDone;
        return `<button class="lcard lv${shut ? ' locked' : ''}" data-id="${lv.id}"${shut ? ' data-locked="1"' : ''}>${shut ? '<span class="llock" aria-label="Locked">🔒</span>' : p === 0 ? `<span class="ribbon">${esc(x.newTag)}</span>` : ''}<span class="code" style="background:${lv.color}">${i + first}</span><span class="lname sm">${esc(lv.title)}</span><span class="meta">${esc(shut ? lv.lockedMeta || '' : lv.sub)}</span><span class="bar"><span style="width:${Math.round(p * 100)}%;background:${lv.color}"></span></span></button>`; }));
    view.innerHTML = `<section class="screen lang">
      <div class="head"><button class="back" id="back" aria-label="Back">${BACK}</button><h1>${esc(x.choose)}</h1></div>
      <button class="langchip" id="chlang">${esc(t.langName)} · <u>${esc(CHLANG[lang] || CHLANG.en)}</u></button>
      <div class="cards lvls">${cards.join('')}</div>
      <p class="sub soon">${esc(x.soon)}</p>
      ${LE.player() ? `<button class="pill wardbtn" id="ward">${HANGER}${esc(HX[lang].open)}${newBadge()}</button>${sweetsPill(RO.sweets(LE.db).shown).replace('pill sweets', 'pill sweets lsweets')}` : ''}
      ${atlasHTML('curious', 'corner', 'Atlas lying down, curious')}</section>`;
    $('back').onclick = language; $('chlang').onclick = language; backHome = () => levels(lang); redraw = backHome; if ($('ward')) $('ward').onclick = () => wardrobe(backHome); flySweets();
    view.querySelectorAll('.lv').forEach((b) => (b.onclick = () => {
      if (b.dataset.locked && !DEV) { const lv = getLevel(lang, b.dataset.id); return overlay({ title: lv.title, sub: lv.lockedMeta || '', primary: 'OK', onPrimary: () => {} }); }
      return b.dataset.id === 'numbers' ? map(lang) : tmap(lang, b.dataset.id); }));
  }

  // ---------- topic map ----------
  function snakePts(n) {           // n lesson nodes along two rows, then the final node
    const top = Math.ceil(n / 2), bot = n - top, p = [];
    for (let i = 0; i < top; i++) p.push({ x: top > 1 ? 130 + i * (952 / (top - 1)) : 600, y: 250 + (i % 2 ? 40 : 0) });
    for (let i = 0; i < bot; i++) p.push({ x: bot > 1 ? 1082 - i * (868 / (bot - 1)) : 600, y: 590 + (i % 2 ? -40 : 0) });
    p.push({ x: 110, y: 390 }); return p;
  }
  function tmap(lang, id) {
    document.documentElement.lang = lang;        // first: Atlas's hat depends on the language (French: bicornes only)
    setTimeout(() => showNewHats(), 600);
    const lv = getLevel(lang, id), st = tState(lang, id), t = T(lang), x = LX[lang];
    const n = lessonBase(lv, lv.stages.length), pts = snakePts(n);
    const curIdx = st.finalDone ? -1 : st.stage >= lv.stages.length ? n : lessonBase(lv, st.stage) + st.lesson;
    const nodes = pts.map((p, i) => { const fin = i === n;
      const status = curIdx === -1 || i < curIdx ? 'done' : i === curIdx ? 'cur' : 'lock';
      const size = status === 'cur' || fin ? 96 : 76;
      const inner = fin ? `<span>${starSvg(st.finalDone ? 4 : Math.round((Math.min(st.stage, lv.stages.length) / lv.stages.length) * 4))}</span>` : PAW(status === 'lock' ? '#A9B8D0' : '#fff');
      return `<button class="node ${status}${fin ? ' fin' : ''}" style="left:${p.x}px;top:${p.y}px;width:${size}px;height:${size}px;margin:-${size / 2}px 0 0 -${size / 2}px" ${status === 'cur' ? 'data-toggle="1"' : 'disabled'} aria-label="${esc(fin ? x.finalTitle : lessonInfo(lv, nodeAt(lv, i).s, nodeAt(lv, i).l).name)}">${inner}</button>`; }).join('');
    let paws = '';
    for (let i = 0; i < n; i++) { const a = pts[i], b = pts[i + 1]; [0.36, 0.64].forEach((k) => { paws += `<span class="mpaw" style="left:${a.x + (b.x - a.x) * k - 11}px;top:${a.y + (b.y - a.y) * k - 11}px;opacity:${curIdx === -1 || i < curIdx ? 1 : 0.4}">${PAW('#7FBF8C')}</span>`; }); }
    const stages = lv.stages.map((sg, s) => { const p = pts[lessonBase(lv, s)]; const cls = s < st.stage || curIdx === -1 ? 'done' : s === st.stage ? 'cur' : 'lock';
      return `<span class="stg ${cls}" style="left:${Math.max(20, Math.min(980, 1240 - 11 * `${t.stage} ${s + 1} · ${sg.label}`.length, p.x - 40))}px;top:${p.y < 400 ? 150 : 662}px">${esc(t.stage)} ${s + 1} · ${esc(sg.label)}</span>`; }).join('');
    let card = '';
    if (curIdx >= 0) { const p = pts[curIdx], fin = curIdx === n;
      const li = lessonInfo(lv, st.stage, st.lesson), title = fin ? lv.finalName || x.finalTitle : li.name, desc = fin ? lv.finalDesc : li.desc;
      const eyebrow = fin ? x.allStages : `${t.stage} ${st.stage + 1} · ${st.lesson + 1}/${nLessons(lv, st.stage)}`;
      const resume = st.current && st.current.idx > 0 ? `<div class="rs">${esc(t.paw)} ${st.current.idx + 1} / ${st.current.plan.length}</div>` : '';
      card = `<div class="lcardmap" id="mcard" style="left:${Math.max(fin ? 236 : 200, Math.min(1010, p.x - 115))}px;top:334px"><button class="mclose" aria-label="Close">×</button><div class="eb">${esc(eyebrow)}</div><div class="tt">${esc(title)}</div><div class="ds">${esc(tidy(desc))}</div>${resume}<button class="bigbtn blue sm" data-go="1">${esc(t.start)}</button></div>`; }
    view.innerHTML = `<section class="screen map">
      <div class="topbar"><button class="back" id="back" aria-label="Back">${BACK}</button>
        <div class="mtitle"><div>${esc(lv.title)}</div><small>${esc(lv.sub)}</small></div>
        ${LE.player() ? sweetsPill(RO.sweets(LE.db).shown) : ''}
        ${LE.player() ? `<button class="pill wardpill" id="ward">${HANGER}${esc(HX[lang].open)}${newBadge()}</button>` : ''}
        <button class="pill" id="change"><span class="lc">${lang.toUpperCase()}</span>${esc(t.change)}</button>
        <div class="pill star" role="img">${starSvg(st.finalDone ? 4 : 0)}<span>${esc(st.finalDone ? x.star : x.finalTitle)}</span></div></div>
      ${paws}${stages}${nodes}<span class="stg final" style="left:46px;top:450px">${esc(lv.finalName || x.finalTitle)}</span>${card}
      ${mapAtlas(pts, curIdx)}</section>`;
    placeCard(curIdx < n ? pts[curIdx] : null);             // not in the final: the card is beside him
    $('back').onclick = () => levels(lang); $('change').onclick = language;
    backHome = () => tmap(lang, id); redraw = backHome; if ($('ward')) $('ward').onclick = () => wardrobe(backHome); flySweets();
    view.querySelectorAll('[data-go]').forEach((b) => (b.onclick = () => tgame(lang, id)));
    const mcard = $('mcard');
    if (mcard) { const setOpen = (o) => mcard.classList.toggle('closed', !o);
      mcard.querySelector('.mclose').onclick = (e) => { e.stopPropagation(); setOpen(false); };
      view.querySelectorAll('[data-toggle]').forEach((b) => (b.onclick = (e) => { e.stopPropagation(); setOpen(mcard.classList.contains('closed')); }));
      view.querySelector('.screen.map').addEventListener('click', (e) => { if (!e.target.closest('#mcard, [data-toggle], .topbar')) setOpen(false); }); }
  }

  // ---------- topic game ----------
  function tgame(lang, id, fresh) {
    document.documentElement.lang = lang;        // before preloading: in French the clips are the bicorne ones
    preloadHatClips();
    const lv = getLevel(lang, id), st = tState(lang, id);
    if (!st.current || fresh) {
      const final = st.stage >= lv.stages.length;
      st.current = { final, stage: st.stage, lesson: st.lesson, plan: final ? lv.final() : lv.plan(st.stage, st.lesson, st), idx: 0, perfect: 0, bonesLeft: CFG.finalBones };
      if (!final) helpedToBonus(lang, st);
      LE.save();
    }
    G = { lang, id, lv, st, cur: st.current, t: T(lang), topic: true };
    view.innerHTML = gameMarkup();
    $('btnCheck').onclick = check;
    $('btnClose').onclick = () => overlay({ title: G.t.leaveTitle, sub: G.cur.final ? '' : G.t.leaveSub(G.cur.idx + 1), primary: G.t.keep, secondary: G.t.toMap,
      onPrimary: () => {}, onSecondary: () => { if (G.cur.final) { st.current = null; LE.save(); } tmap(lang, id); } });
    tLoad();
    if (lv.letter) {                             // the letter level (D-20261205-carta): a «Letter» button, and the letter first thing in each lesson
      const b = document.createElement('button'); b.id = 'btnLetter'; b.className = 'pill letterbtn'; b.innerHTML = '<span aria-hidden="true">📄</span> Letter';
      b.onclick = showLetter; view.querySelector('.game .topbar').appendChild(b);
      if (G.cur.idx === 0) showLetter();
    }
    // «More, most and the best»: the rule on a card before the first exercise (lv.rule gives it, or '' when the lesson has none)
    const rule = lv.rule && !G.cur.final && G.cur.idx === 0 ? lv.rule(G.cur.stage, G.cur.lesson) : '';
    if (rule) showRule(rule);
  }
  function showLetter() {
    if (stage.querySelector('.overlay')) return;
    const el = document.createElement('div'); el.className = 'overlay letterov';
    el.innerHTML = `<div class="lpanel">${G.lv.letter()}<button class="bigbtn blue" id="lread">I’ve read it!</button></div>`;
    stage.appendChild(el);
    setAtlas('curious', swapName('A letter! Let’s read it together, Feli.'));
    el.querySelector('#lread').onclick = () => { el.remove(); render(); };
  }
  function showRule(html) {
    const el = document.createElement('div'); el.className = 'overlay letterov';
    el.innerHTML = `<div class="lpanel">${html}<button class="bigbtn blue" id="lread">${esc(G.t.start)}</button></div>`;
    stage.appendChild(el);
    setAtlas('curious', G.lv.ruleSay || 'Look at the rule first!');
    el.querySelector('#lread').onclick = () => { el.remove(); G.t0 = Date.now(); render(); };
  }
  function tLoad() {
    G.t0 = Date.now();
    if (G.reto) retoEnter(G.cur.plan[G.cur.idx].reto);              // each exercise brings its own language and level
    const item = G.cur.plan[G.cur.idx], fin = G.cur.final, prob = item.kind === 'problem' ? item : null, first = prob ? prob.steps[0] : item;
    const max = fin ? CFG.finalBones : prob ? prob.bones : first.bones ? first.bones : first.kind === 'write' || first.kind === 'free' ? CFG.livesFor(Array.from(first.answer).filter((c, i) => !FIXED.test(c) && !(first.given && first.given[i])).length) : 3;
    Object.assign(G, { prob, pstep: 0, max, lives: fin ? G.cur.bonesLeft : max, resets: 0, failed: !!triedNow().failed, hinted: false, ghost: false, isBonus: false, nfail: 0, lcw: false, bought: 0, helped: !!triedNow().helped, hadHelp: !!triedNow().help, softSay: null, flash: null });
    tSetup(first);
    if (G.reto && G.cur.idx && G.cur.plan[G.cur.idx - 1].reto.lang !== G.lang) retoTurn();
  }
  function tSetup(ex) {                                           // one exercise, or one step of a word problem (the bones carry on)
    const letters = ex.kind === 'write' ? Array.from(ex.answer) : [];
    const fixed = (c, i) => preset(ex, c, i);                     // spaces, row breaks, hyphens, apostrophes and ? ! are shown, not typed
    Object.assign(G, { ex, letters, free: ex.kind === 'free', typed: letters.map((c, i) => (fixed(c, i) ? c : null)), locked: letters.map(fixed),
      bad: [], wrongOpts: [], cursor: null, done: false, phase: 'play',
      cuts: new Set(), cutsOk: new Set(), cutsBad: [], miss: false, splitDone: false, place: {}, sel: null, sortOk: new Set(), sortBad: [],
      walk: ex.walk ? [] : null,                                   // «Length and perimeter»: the sides already touched
      col: ex.kind === 'column' ? colInit(ex) : null,
      fr: ex.kind === 'frac' ? fracInit(ex) : null,                // «Fractions»: the two gaps, top and bottom
      hint: ex.start && G.cur.idx === 0 ? { mood: 'curious', say: ex.start } : ex.read ? { mood: 'curious', say: ex.readSay || 'Read it twice. What happens to the number?' } : null });
    const kb = $('keyboard'); kb.innerHTML = ''; kb.className = 'keyboard' + (G.col ? ' digits' : ex.numeric ? ' digits numpad' : '');
    if (ex.kind === 'free') G.typed = [];
    G.shift = false; clearTimeout(lookT); $('lcw').hidden = true;
    if (ex.numeric) buildDigits(true); else if (ex.kind === 'write' || ex.kind === 'free') buildKeyboard(); else if (G.col) buildDigits();
    if (ex.look) return showWord();                                // «Tricky words», lesson 1: the word first
    render();
  }
  // «Length and perimeter», «All the way around»: Feli touches every side and the sum is built; then the keypad wakes up
  const walking = () => !!(G && G.walk && G.walk.length < G.ex.fig.s.length);
  function walkSide(i) {
    if (!G || !G.walk || G.done || G.phase !== 'play' || G.walk.includes(i)) return;
    G.walk.push(i); G.hint = null; render();
  }
  function tRender() {
    const t = G.t, ex = G.ex, lv = G.lv, cur = G.cur;
    $('progress').innerHTML = cur.final && ex.kind === 'sort' ? `${esc(LX[G.lang].finalTitle)} · <b>${ex.words.filter((x) => G.place[x.w]).length} / ${ex.words.length}</b>`
      : G.reto ? `${esc(RX[G.lang].name)} · <b class="rcount">${PAW('#2F6FED')} ${Math.min(cur.idx + 1, cur.plan.length)} / ${cur.plan.length}</b>`
      : cur.final ? `${esc(LX[G.lang].finalTitle)} · <b>${cur.idx + 1} / ${cur.plan.length}</b>` : ex.bonus ? `${esc(t.stage)} ${cur.stage + 1} · <b>★ ${esc(t.bonus)}</b>`
      : `${esc(t.stage)} ${cur.stage + 1} · <b>${esc(t.paw)} ${cur.idx + 1}</b>`;
    $('chip').textContent = G.reto ? retoChip() : ex.chip || lessonInfo(lv, cur.stage, cur.lesson).chip || ''; $('chip').classList.remove('new');
    const q = $('question'); q.className = 'question topic'; q.innerHTML = (G.walk ? window.FIGS.walkSum(ex.fig, G.walk, G.done) : G.done && ex.donePrompt ? ex.donePrompt : ex.prompt).replace(/Feli/g, esc(NAME()));   // donePrompt: the whole word once it's right (c/qu/z)
    const write = ex.kind === 'write', free = ex.kind === 'free', split = ex.kind === 'split', sort = ex.kind === 'sort', col = ex.kind === 'column', tab = !!(ex.table && ex.table.length), side = !!ex.side, frac = ex.kind === 'frac';
    q.classList.toggle('prob', /tprob/.test(ex.prompt));
    // «Multiply: split it», stage 4 lesson 1: an optional help button that shows the steps (no bones, no biscuits lost)
    if (ex.helpSteps && !G.prob && !G.done) { q.insertAdjacentHTML('beforeend', `<button class="bigbtn sm mhelp" id="btnHelp">${esc(ex.helpLabel || 'Help')}</button>`); $('btnHelp').onclick = tUseHelp; }
    view.querySelector('.screen.game').classList.toggle('figs', !!ex.fig);    // a figure on the left, the sum and the keypad on the right
    view.querySelector('.screen.game').classList.toggle('fracs', frac || !!ex.fbar);   // «Fractions»: the bar and the answer on the left, the keypad on the right
    view.querySelector('.screen.game').classList.toggle('nobar', frac && !ex.fbar);
    view.querySelector('.screen.game').classList.toggle('banked', ex.sideCls === 'bank');   // «¿Cómo es?», final: the bank of words on the left
    view.querySelector('.screen.game').classList.toggle('lt', !!ex.tall);     // a piece of the letter in the question: more room above
    if ($('btnLetter')) $('btnLetter').classList.toggle('blink', ex.kind === 'choice' && G.wrongOpts.length > 0 && !G.done);
    const picking = G.phase === 'pick';                            // «Homophones»: the buttons of the pair, in the place of the keyboard
    const showChoices = ex.kind === 'choice' || (split && G.splitDone && ex.decide) || picking;
    document.querySelector('.game .row').hidden = !(write || free || frac); $('keyboard').hidden = !(write || col || free || frac) || picking; $('choices').hidden = !showChoices; $('bonus').hidden = true;
    $('choices').classList.toggle('low', split); $('tool').hidden = !(split || sort || col || tab || side || ex.fig || ex.fbar); $('tool').className = 'tool' + (split ? ' split' + (ex.decide ? ' decide' : '') : sort ? ' sort' + (ex.small ? ' small' : '') : col ? ' col' : tab ? ' ttab' : side ? ' ttab ' + (ex.sideCls || 'cheat') : ex.fig ? ' figt' : ex.fbar ? ' fbart' : '');
    if (ex.fbar) $('tool').innerHTML = window.FRAC.bar(ex.fbar);
    if (ex.fig) {
      $('tool').innerHTML = window.FIGS.svg(ex.fig, G.walk, G.done);
      $('tool').querySelectorAll('.fside').forEach((l) => { l.onclick = () => walkSide(Number(l.dataset.side)); });
    }
    if (side) $('tool').innerHTML = ex.side;                       // c/qu/z: the cheat sheet on the left (lesson Elige)
    if (tab) $('tool').innerHTML = `<div class="ttl">${ex.table.map((l) => `<div>${esc(l)}</div>`).join('')}</div>`;   // times tables: the ones already done / the table to help
    let full = false;
    if (split) full = renderSplit();
    if (sort) full = renderSort();
    if (col) full = renderCol();
    if (write) {
      const rows = G.letters.join('').split('|'), n = Math.max(...rows.map((r) => r.length)), size = ex.bonus ? [34, 3, 28] : rows.length > 1 ? [42, 4, 32] : n <= 7 ? [76, 10, 52] : n <= 10 ? [60, 7, 42] : n <= 12 ? [50, 5, 36] : [38, 3, 30];   // 13 boxes or more: the row and «Check» clear Atlas's bubble (B-20261219-03)
      const slots = $('slots'); slots.style.gap = size[1] + 'px'; slots.classList.toggle('two', rows.length > 1); slots.classList.toggle('wide', !!ex.bonus);
      let row = 1; const tag = () => (rows.length > 1 && /gapn/.test(G.ex.prompt) ? `<span class="gapn">${row}</span>` : '');
      slots.innerHTML = tag() + G.letters.map((c, i) => { if (c === '|') { row++; return `<div class="brk"></div>${tag()}`; } if (c === ' ') return `<div class="slot gap" style="width:${Math.round(size[0] / 2)}px"></div>`;
        if (isFixed(ex, c)) return `<div class="slot gap punct" style="font-size:${size[2]}px">${esc(c)}</div>`;
        const has = G.typed[i] != null;
        const cls = 'slot' + (ex.given && ex.given[i] ? ' given' : G.locked[i] ? ' ok' : G.bad.includes(i) ? ' bad' : has ? ' filled' : '') + (G.cursor === i && !has ? ' target' : '') + (G.flash === i ? ' glow' : '');
        return `<div class="${cls}" data-i="${i}" style="width:${size[0]}px;font-size:${size[2]}px">${esc(has ? G.typed[i] : '')}</div>`; }).join('');
      slots.querySelectorAll('.slot:not(.gap)').forEach((d) => d.addEventListener('pointerdown', (e) => onSlotDown(e, Number(d.dataset.i))));
      full = G.typed.every((x) => x != null);
      const btn = $('btnCheck'); btn.textContent = t.check; btn.disabled = !full || G.bad.length > 0 || G.done;
    }
    if (free) {                                                   // numbers to 1000, «Write it»: one free line (letters, - and spaces)
      const slots = $('slots'); slots.style.gap = ''; slots.classList.remove('two', 'wide');
      // «L’apòstrof», «Escriu l’article»: the words before and after the article are already written in the line (ex.before / ex.after)
      const glue = /’$/.test(G.typed.join('')) ? ' glue' : '', nm = (w) => esc(w).replace(/Feli/g, esc(NAME()));
      slots.innerHTML = `<div class="freeline${ex.numeric ? ' num' : ''}${ex.small ? ' small' : ''}${ex.after != null ? ' art' : ''}${G.done ? ' ok' : ''}">${ex.before ? `<span class="fgiven pre">${nm(ex.before)}</span>` : ''}${G.typed.map((c, i) => `<span class="${G.bad.includes(i) ? 'fbad' : G.flash === i ? 'fglow' : ''}">${c === ' ' ? '&nbsp;' : esc(c)}</span>`).join('')}${G.done ? '' : '<span class="caret"></span>'}${ex.after != null ? `<span class="fgiven${glue}">${nm(ex.after)}</span>` : ''}</div>`;
      full = G.typed.join('').trim().length > 0 || walking();      // walking: «Check» answers «Walk all the way around!»
      $('keyboard').classList.toggle('asleep', walking()); $('btnCheck').classList.toggle('dim', walking());
      const btn = $('btnCheck'); btn.textContent = t.check; btn.disabled = !full || G.bad.length > 0 || G.done;
    }
    if (frac) full = renderFrac();
    $('keyboard').classList.toggle('caps', !!G.shift);
    renderAyuda();
    if (showChoices) {
      const c = $('choices'), opts = picking ? ex.pick : ex.options;
      c.innerHTML = opts.map((o, i) => { const cls = G.done && o === ex.answer ? ' right' : G.wrongOpts.includes(o) ? ' wrong' : '';
        return `<button class="opt${cls}" data-o="${i}" ${G.done || G.wrongOpts.includes(o) ? 'disabled' : ''}>${esc(o)}</button>`; }).join('');
      c.querySelectorAll('.opt').forEach((b) => (b.onclick = () => (picking ? tPick : tChoose)(opts[Number(b.dataset.o)])));
    }
    $('lives').innerHTML = Array.from({ length: G.max }, (_, i) => BONE(i >= G.lives ? 'lost' : '')).join('');
    $('lives').setAttribute('aria-label', t.bonesLeft(G.lives, G.max));
    let mood = 'happy', say = t.idle, warn = false;
    if (G.done) { mood = G.softSay && ex.softMood ? ex.softMood : 'celebrate'; say = G.softSay || ex.doneSay || t.wellDone; }   // softMood: «Nombres fins a 1000», the feminine is curious
    else if (G.phase === 'reset') { mood = 'verysad'; say = t.resetTitle; warn = true; }
    else if (drag && drag.moved) { mood = 'curious'; say = t.drag; }
    else if (G.hint) { mood = G.hint.warn && G.lives === 1 ? 'sad' : G.hint.mood || 'worried'; say = swapName(G.hint.say); warn = !!G.hint.warn; }
    else if (walking()) { mood = 'curious'; say = 'Walk all the way around!'; }
    else if (G.lives === 1 && G.max > 1) { mood = 'sad'; say = t.last; warn = true; }
    else if (split && G.splitDone && !G.wrongOpts.length) { mood = 'curious'; say = LX[G.lang].nowDecide; }
    else if (G.lives < G.max) { mood = 'worried'; say = G.miss ? LX[G.lang].missCut : write || free || frac || sort || (split && !G.splitDone) ? t.lost1 : LX[G.lang].notThat; warn = true; }
    else if (full) { mood = 'curious'; say = t.ready; }
    setAtlas(mood, say, warn);
  }
  // ---- cut the word into syllables: tap the gaps between letters ----
  function renderSplit() {
    const ex = G.ex, L = Array.from(ex.word), lock = G.splitDone || G.done || G.cutsBad.length > 0;
    let h = '<div class="sword">';
    L.forEach((ch, i) => {
      h += `<span class="sl">${esc(ch)}</span>`;
      if (i < L.length - 1) { const cls = (G.cuts.has(i) ? ' on' : '') + (G.cutsOk.has(i) ? ' ok' : '') + (G.cutsBad.includes(i) ? ' bad' : '');
        h += `<button class="sg${cls}" data-g="${i}" aria-label="Cortar después de ${esc(ch)}" ${lock ? 'disabled' : ''}><i></i></button>`; }
    });
    h += '</div>';
    if (!G.splitDone) h += `<button id="btnSplit" class="check" ${G.cuts.size && !lock ? '' : 'disabled'}>${esc(G.t.check)}</button>`;
    $('tool').innerHTML = h;
    $('tool').querySelectorAll('.sg').forEach((b) => (b.onclick = () => { const i = Number(b.dataset.g); if (G.cutsOk.has(i)) return;
      G.miss = false; if (G.cuts.has(i)) G.cuts.delete(i); else G.cuts.add(i); render(); }));
    const bs = $('btnSplit'); if (bs) bs.onclick = checkSplit;
    return G.cuts.size > 0 && !G.splitDone;
  }
  function checkSplit() {
    if (G.done || G.splitDone) return;
    const right = new Set(G.ex.cuts), bad = [...G.cuts].filter((i) => !right.has(i)), missing = G.ex.cuts.filter((i) => !G.cuts.has(i));
    [...G.cuts].filter((i) => right.has(i)).forEach((i) => G.cutsOk.add(i));
    if (!bad.length && !missing.length) { G.splitDone = true; return G.ex.decide ? render() : tComplete(); }
    G.cutsBad = bad; G.miss = !bad.length; const out = tLoseBone(); render();
    setTimeout(() => { bad.forEach((i) => G.cuts.delete(i)); G.cutsBad = []; if (out) { G.phase = 'reset'; render(); tOut(); } else render(); }, 750);
  }
  // ---- baskets: tap a word, then its basket ----
  function renderSort() {
    const ex = G.ex, lock = G.done || G.sortBad.length > 0;
    const chip = (x) => `<button class="sw${G.sel === x.w ? ' sel' : ''}${G.sortOk.has(x.w) ? ' ok' : ''}${G.sortBad.includes(x.w) ? ' bad' : ''}" data-w="${esc(x.w)}" ${lock ? 'disabled' : ''}>${esc(x.w)}</button>`;
    const pool = ex.words.filter((x) => !G.place[x.w]);
    $('tool').innerHTML = `<div class="spool">${pool.map(chip).join('')}</div>
      <div class="bins">${ex.bins.map((b, k) => `<div class="bin${G.sel ? ' ready' : ''}" data-b="${k + 1}"><div class="bt">${esc(b)}</div><div class="bw">${ex.words.filter((x) => G.place[x.w] === k + 1).map(chip).join('')}</div></div>`).join('')}</div>
      <button id="btnSort" class="check" ${pool.length || lock ? 'disabled' : ''}>${esc(G.t.check)}</button>`;
    $('tool').querySelectorAll('.sw').forEach((b) => (b.onclick = (e) => { e.stopPropagation(); const w = b.dataset.w; if (G.sortOk.has(w)) return;
      const inBin = G.place[w];
      if (inBin && G.sel && G.sel !== w) { G.place[G.sel] = inBin; G.sel = null; }   // a word is picked: tapping inside a basket drops it there
      else if (inBin) { G.place[w] = 0; G.sel = null; }                               // nothing picked: send this word back up
      else G.sel = G.sel === w ? null : w;
      render(); }));
    $('tool').querySelectorAll('.bin').forEach((b) => (b.onclick = () => { if (!G.sel || lock) return; G.place[G.sel] = Number(b.dataset.b); G.sel = null; render(); }));
    $('btnSort').onclick = checkSort;
    return !pool.length;
  }
  function checkSort() {
    if (G.done) return;
    const bad = [];
    G.ex.words.forEach((x) => { if (G.sortOk.has(x.w)) return; if (G.place[x.w] === x.bin) G.sortOk.add(x.w); else bad.push(x.w); });
    if (!bad.length) return tComplete();
    G.sortBad = bad; const out = tLoseBone(G.ex.bins[G.place[bad[0]] - 1], bad[0]); render();
    setTimeout(() => { bad.forEach((w) => { G.place[w] = 0; }); G.sortBad = []; if (out) { G.phase = 'reset'; render(); tOut(); } else render(); }, 900);
  }
  // ---- Maths in columns (ficha D-20261205-columnas): a 100 | 10 | 1 grid, a digit keypad, exchanges by tapping ----
  // Columns are 0 = hundreds, 1 = tens, 2 = ones. Addition: carry[k] is the small box above column k (what comes from k+1).
  // Take away: xc[k] = a ten (or hundred) exchanged from column k into column k+1, done by tapping the top digit of column k.
  const PV = ['hundred', 'ten', 'one'];
  const digitsOf = (n) => { const s = String(n); return [0, 1, 2].map((c) => { const k = s.length - 3 + c; return k >= 0 ? Number(s[k]) : null; }); };
  function colPlan(op, nums) {                                   // what the right answer looks like: digits, carries, exchanges
    const D = nums.map(digitsOf), res = op === '+' ? nums.reduce((a, b) => a + b, 0) : nums[0] - nums[1];
    const P = { op, nums, D, res: digitsOf(res), carry: [0, 0], xc: [false, false], cin: [0, 0, 0] };
    let c = 0;
    for (let k = 2; k >= 0; k--) {
      if (op === '+') { P.cin[k] = c; const sum = D.reduce((a, d) => a + (d[k] || 0), 0) + c; c = Math.floor(sum / 10); if (k > 0) P.carry[k - 1] = c; }
      else { const v = (D[0][k] || 0) - c; if (v < (D[1][k] || 0)) { P.xc[k - 1] = true; c = 1; } else c = 0; }
    }
    P.cols = [0, 1, 2].filter((k) => k > 0 || D.some((d) => d[k] != null) || P.res[k] != null);   // columns that take part
    return P;
  }
  function colInit(ex) {
    const place = ex.mode === 'place', P = colPlan(ex.op, ex.nums);
    return { P, phase: place ? 'place' : 'solve', pl: ex.nums.map(() => [null, null, null]), res: [null, null, null], carry: [null, null], xc: [false, false],
      act: ex.mode === 'step' ? 2 : null, ok: new Set(), bad: [], focus: place ? 'pl-0-0' : 'res-2' };
  }
  const colZ = (S, k) => S.P.op === '-' && k === 1 && S.P.D[0][1] === 0 && S.xc[0];   // the 0 tens that got 10 from the hundreds
  const colTop = (S, k) => { const d = S.P.D[0][k]; return d == null ? null : d - (k < 2 && S.xc[k] ? 1 : 0) + (k > 0 && S.xc[k - 1] ? 10 : 0); };
  function colOrder(S) {                                          // the order the cursor goes through the boxes
    if (S.phase === 'place') return S.pl.flatMap((r, i) => [0, 1, 2].map((c) => `pl-${i}-${c}`));
    const step = S.act != null, out = [];
    [2, 1, 0].forEach((k) => { if (step && k !== S.act) return; out.push(`res-${k}`); if (S.P.op === '+' && k > 0) out.push(`car-${k - 1}`); });
    return out.filter((key) => !S.ok.has(key));
  }
  const colGet = (S, key) => { const [r, a, b] = key.split('-'); return r === 'pl' ? S.pl[a][b] : r === 'res' ? S.res[a] : S.carry[a]; };
  const colSet = (S, key, v) => { const [r, a, b] = key.split('-'); if (r === 'pl') S.pl[a][b] = v; else if (r === 'res') S.res[a] = v; else S.carry[a] = v; };
  function colType(ch) {
    const S = G.col; if (!S || G.done || S.bad.length) return;
    if (ch === '⌫') return colBack();
    const order = colOrder(S); let key = S.focus && order.includes(S.focus) ? S.focus : order.find((k) => colGet(S, k) == null);
    if (!key) return;
    colSet(S, key, ch); if (G.hint && !G.hint.warn) G.hint = null;
    const i = order.indexOf(key); S.focus = order.slice(i + 1).find((k) => colGet(S, k) == null) || null;
  }
  function colBack() {
    const S = G.col; if (!S || G.done || S.bad.length) return;
    const order = colOrder(S), i = S.focus && order.includes(S.focus) ? order.indexOf(S.focus) : order.length;
    if (S.focus && colGet(S, S.focus) != null) { colSet(S, S.focus, null); return; }
    for (let j = i - 1; j >= 0; j--) if (colGet(S, order[j]) != null) { colSet(S, order[j], null); S.focus = order[j]; return; }
  }
  function buildDigits(free) {                                   // free: the times tables, one answer line (not the column grid)
    const kb = $('keyboard');
    kb.innerHTML = ['789', '456', '123', '0⌫'].map((r) => `<div class="krow">${Array.from(r).map((ch) => `<button class="key${ch === '⌫' ? ' del' : ''}" data-ch="${ch}" aria-label="${ch === '⌫' ? 'Delete' : 'Number ' + ch}">${ch}</button>`).join('')}</div>`).join('');
    kb.querySelectorAll('.key').forEach((k) => k.addEventListener('pointerdown', (e) => { e.preventDefault(); if (free) { if (!G.done && G.phase === 'play' && !G.bad.length) typeKey(k.dataset.ch); } else colType(k.dataset.ch); render(); }));
  }
  function renderCol() {
    const S = G.col, P = S.P, ex = G.ex, sub = P.op === '-', solve = S.phase === 'solve', step = S.act != null && solve;
    const dim = (k) => (step && !P.cols.includes(k) ? ' off' : step && k === S.act ? ' act' : '');
    const box = (key, cls, k) => { const v = colGet(S, key), on = S.focus === key && !G.done;
      return `<button class="cc in ${cls}${S.ok.has(key) ? ' ok' : S.bad.includes(key) ? ' bad' : v != null ? ' filled' : ''}${on ? ' focus' : ''}${dim(k)}" data-k="${key}" aria-label="Box">${v != null ? esc(v) : ''}</button>`; };
    const sign = sub ? '−' : '+';
    let h = '<div class="cgrid"><span></span>' + ['100', '10', '1'].map((x, k) => `<span class="ch${dim(k)}">${x}</span>`).join('');
    // the small row: carry boxes (adding) or the new top digits after an exchange (taking away)
    h += '<span></span>' + [0, 1, 2].map((k) => {
      if (!solve) return '<span class="cs"></span>';
      if (!sub) return k < 2 ? box(`car-${k}`, 'sm', k + 1) : '<span class="cs"></span>';
      if (colZ(S, k)) return `<span class="cs nt${dim(k)}">${S.xc[k] ? '<s>10</s>9' : '10'}</span>`;   // a 0 that got 10: 0 → 10 → 9 (D-20261210-zero-exchange)
      return `<span class="cs nt${dim(k)}">${k < 2 && S.xc[k] ? `${k > 0 && S.xc[k - 1] ? '<sup>1</sup>' : ''}${P.D[0][k] - 1}` : ''}</span>`; }).join('');
    // the numbers
    S.pl.forEach((row, i) => {
      h += `<span class="csg">${i === S.pl.length - 1 ? sign : ''}</span>`;
      h += [0, 1, 2].map((k) => {
        if (!solve) return box(`pl-${i}-${k}`, 'big', k);
        const d = P.D[i][k]; if (d == null) return `<span class="cd${dim(k)}"></span>`;
        if (!sub || i > 0) return `<span class="cd${dim(k)}">${d}</span>`;
        // crossing a 0 step by step: while the 0 has got nothing, the hundreds blink, not the 0
        const zwait = (j) => j === 1 && P.D[0][1] === 0 && !S.xc[0];
        const lost = k < 2 && S.xc[k] || colZ(S, k), got = k > 0 && S.xc[k - 1] && !colZ(S, k);
        const blink = (step && S.act === k + 1 && P.xc[k] && !S.xc[k] && !zwait(k)) || (step && k === 0 && S.act === 2 && P.xc[1] && !S.xc[1] && zwait(1))
          || S.bad.includes(`need${k}`) || S.bad.includes(`x${k}`);
        return `<button class="cd top${lost ? ' x' : ''}${blink ? ' blink' : ''}${dim(k)}" data-x="${k}" ${k < 2 ? '' : 'disabled'} aria-label="Exchange">${got && !lost ? '<sup>1</sup>' : ''}<span>${d}</span></button>`;
      }).join('');
    });
    h += '<span></span><span class="rule"></span>';
    h += '<span></span>' + [0, 1, 2].map((k) => (solve ? box(`res-${k}`, 'big res', k) : '<span class="cd ghost"></span>')).join('') + '</div>';
    const full = S.phase === 'place' ? S.pl.every((r) => r.some((x) => x != null)) : step ? S.res[S.act] != null || S.act === 0 : S.res[2] != null && S.res[1] != null;
    h += `<button id="btnCol" class="check" ${full && !S.bad.length && !G.done ? '' : 'disabled'}>${esc(G.t.check)}</button>`;
    $('tool').innerHTML = h;
    $('tool').querySelectorAll('.cc.in').forEach((b) => b.addEventListener('pointerdown', (e) => { e.preventDefault(); if (G.done || S.bad.length || S.ok.has(b.dataset.k)) return;
      const k = b.dataset.k; if (!colOrder(S).includes(k)) return;
      if (colGet(S, k) != null) colSet(S, k, null); S.focus = k; render(); }));
    $('tool').querySelectorAll('.cd.top').forEach((b) => (b.onclick = () => colExchange(Number(b.dataset.x))));
    $('btnCol').onclick = colCheck;
    return full;
  }
  function colExchange(k) {                                        // tap the top digit of column k: exchange one of it into the column on its right
    const S = G.col; if (G.done || S.bad.length || k > 1 || S.P.D[0][k] == null) return;
    if (S.act != null && S.act < k + 1) return;                    // that column is already done
    if (S.xc[k] && k === 0 && colZ(S, 1) && S.xc[1]) return;       // undo in reverse order: first the 10 tens back to 10
    if (!S.xc[k] && colTop(S, k) < 1) {                              // a 0 can't give: go to the hundreds first
      if (S.P.op === '-' && k === 1 && S.P.D[0][1] === 0) { G.hint = { mood: 'worried', say: 'There are 0 tens. Go to the hundreds: exchange 1 hundred for 10 tens.' }; render(); }
      return;
    }
    S.xc[k] = !S.xc[k]; if (G.hint && !G.hint.warn) G.hint = null; render();
  }
  function colFail(bad, say) {
    const S = G.col; S.bad = bad; G.hint = { say: say || G.t.lost1, warn: true };
    const out = tLoseBone(S.phase === 'place' ? S.pl.map((r) => r.map((x) => (x == null ? ' ' : x)).join('').trim()).join(' / ') : S.res.map((x) => (x == null ? '_' : x)).join('')); render();
    setTimeout(() => { bad.forEach((key) => { if (key[0] === 'x') { S.xc[Number(key.slice(1))] = false; if (key === 'x0' && S.P.D[0][1] === 0) S.xc[1] = false; } else if (!key.startsWith('need')) colSet(S, key, null); });
      S.bad = []; S.focus = colOrder(S).find((key) => colGet(S, key) == null) || null;
      if (out) { G.phase = 'reset'; render(); tOut(); } else render(); }, 900);
  }
  function zeroTip(P, k, v) {                                       // the tips of D-20261210-zero-exchange, with the numbers on the screen
    const top = P.D[0][k] || 0, bot = P.D[1][k] || 0;
    if (k === 0 && v === '0' && P.res[0] == null) return `We don’t write a 0 at the start: ${P.nums[0] - P.nums[1]}.`;
    if (k > 0 && P.xc[k - 1] && v === String(Math.abs(top - bot))) return top === 0 ? `0 take away ${bot}: you need to exchange. Start with the hundreds.` : `You can’t take ${bot} from ${top}. Exchange first.`;
    if (k === 1 && top === 0 && P.xc[0] && P.xc[1] && v === String(10 - bot)) return 'The 10 tens gave 1 ten to the ones. Now there are 9 tens.';
    if (k === 0 && P.xc[0] && P.res[0] != null && v === String(P.res[0] + 1)) return `You exchanged 1 hundred. ${top} hundreds are now ${top - 1}.`;
    return null;
  }
  function zeroWhole(P, res) {
    const top = (k) => P.D[0][k] || 0, bot = (k) => P.D[1][k] || 0, rev = [0, 1, 2].map((k) => Math.abs(top(k) - bot(k)));
    const v = res.map((x) => (x == null ? 0 : Number(x))), right = [0, 1, 2].every((k) => v[k] === (P.res[k] || 0));
    if (right || [0, 1, 2].some((k) => v[k] !== rev[k])) return null;
    if (top(2) !== 0 && P.xc[1]) return `You can’t take ${bot(2)} from ${top(2)}. Exchange first.`;
    const k = [2, 1].find((j) => top(j) === 0 && P.xc[j - 1]);
    return k != null ? `0 take away ${bot(k)}: you need to exchange. Start with the hundreds.` : null;
  }
  function colCheck() {
    const S = G.col; if (!S || G.done || S.bad.length) return;
    if (S.phase === 'place') return colCheckPlace();
    const P = S.P, sub = P.op === '-', want = (k) => (P.res[k] == null ? null : String(P.res[k]));
    const cols = S.act != null ? [S.act] : [2, 1, 0];
    const bad = []; let say = null;
    const hintFor = (k) => {                                       // Atlas's tip for the typical mistake in column k
      const v = S.res[k];
      if (G.ex.zero) return zeroTip(P, k, v);
      if (k === 0 && v === '0' && P.res[0] == null) return 'We don’t write 0 at the front.';
      if (!sub && P.cin[k] > 0 && v === String((P.D.reduce((a, d) => a + (d[k] || 0), 0)) % 10)) return `10 ${PV[k + 1]}s make 1 ${PV[k]}. Don’t forget to exchange!`;
      if (sub && k < 2 && P.xc[k] && v === String(Number(want(k)) + 1)) return `You exchanged a ${PV[k]}. Is there one ${PV[k]} less now?`;
      if (sub && k > 0 && P.xc[k - 1]) { const top = (P.D[0][k] || 0) - (k < 2 && P.xc[k] ? 1 : 0), bot = P.D[1][k] || 0;
        if (v === String(Math.abs(top - bot))) return `${top} take away ${bot}? Not enough! Exchange a ${PV[k - 1]} first.`; }
      return null;
    };
    if (G.ex.zero && S.act == null) say = zeroWhole(P, S.res);       // the whole sum taken away the wrong way round (465 for 503 − 168)
    cols.forEach((k) => {
      if (S.act != null && sub && k > 0 && S.xc[k - 1] !== P.xc[k - 1]) {   // step by step: the exchange is checked too
        const top = (P.D[0][k] || 0) - (k < 2 && S.xc[k] ? 1 : 0), bot = P.D[1][k] || 0;
        if (P.xc[k - 1] && G.ex.zero) {                                // «Exchange across zero»: the hundreds blink while the 0 has nothing to give
          const z = k === 2 && P.D[0][1] === 0 && !S.xc[0];
          say = say || (top === 0 && !S.xc[0] ? `0 take away ${bot}: you need to exchange. Start with the hundreds.` : `You can’t take ${bot} from ${top}. Exchange first.`);
          bad.push(z ? 'need0' : `need${k - 1}`);
        } else if (P.xc[k - 1]) { say = say || `${top} take away ${bot}? Not enough! Exchange a ${PV[k - 1]} first.`; bad.push(`need${k - 1}`); }
        else { say = say || `${top} take away ${bot}? You don’t need to exchange.`; bad.push(`x${k - 1}`); }
        if (S.res[k] !== want(k)) bad.push(`res-${k}`);
        return;
      }
      if ((S.res[k] == null ? null : S.res[k]) !== want(k)) { bad.push(`res-${k}`); say = say || hintFor(k); }
      if (S.act != null && !sub && k > 0) {                           // step by step: the carry box above the next column
        const c = S.carry[k - 1], need = P.carry[k - 1];
        if (!(c === String(need) || (need === 0 && (c == null || c === '0')))) { bad.push(`car-${k - 1}`); say = say || `10 ${PV[k]}s make 1 ${PV[k - 1]}. Don’t forget to exchange!`; }
      }
    });
    if (bad.length) {
      if (S.act == null) cols.forEach((k) => { if (!bad.includes(`res-${k}`) && want(k) != null) S.ok.add(`res-${k}`); });
      return colFail(bad, say);
    }
    if (S.act != null) {                                            // this column is right: on to the next one
      S.ok.add(`res-${S.act}`); if (!sub && S.act > 0) S.ok.add(`car-${S.act - 1}`);
      const next = P.cols.filter((k) => k < S.act).pop();
      if (next != null) { S.act = next; S.focus = colOrder(S)[0] || null; G.hint = { mood: 'happy', say: G.t.wellDone }; return render(); }
    }
    [0, 1, 2].forEach((k) => { if (want(k) != null) S.ok.add(`res-${k}`); });
    tComplete();
  }
  function colCheckPlace() {                                         // first the numbers in their columns, then the sum
    const S = G.col, ex = G.ex, bad = []; let say = null;
    const read = S.pl.map((r) => { const f = [0, 1, 2].filter((c) => r[c] != null), s = f.map((c) => r[c]).join('');
      const tight = f.length && f[f.length - 1] - f[0] === f.length - 1;
      return { s, n: Number(s), right: tight && f[f.length - 1] === 2, tight, zero: s.length > 1 && s[0] === '0' }; });
    const pool = ex.nums.slice(), nums = [];
    read.forEach((x, i) => {
      let ok = x.right && !x.zero;
      if (ok && ex.op === '-') ok = x.n === ex.nums[i];
      else if (ok) { const j = pool.indexOf(x.n); ok = j >= 0; if (ok) pool.splice(j, 1); }
      if (ok) { nums.push(x.n); return; }
      [0, 1, 2].forEach((c) => bad.push(`pl-${i}-${c}`));
      if (x.zero) say = say || 'We don’t write 0 at the front.';
      else if (x.tight && !x.right && ex.nums.includes(x.n)) say = say || 'Ones go under ones. Start from the right!';
      else if (ex.op === '-' && x.right && ex.nums.includes(x.n)) say = say || 'The bigger number goes on top.';
    });
    if (bad.length) return colFail(bad, say);
    S.P = colPlan(ex.op, nums); S.phase = 'solve'; S.focus = 'res-2';
    G.hint = { mood: 'happy', say: 'Good! Now work it out.' }; render();
  }

  // ---- Ayudas al escribir en Francés e Italiano (D-20261212-ayudas-frances, B25) ----
  // A) «Look, cover, write»: free and automatic at the 2nd failed Check of a word (if bones are left), once per word:
  //    the whole word 3 s with the tricky part marked, the keyboard waits, then it is covered and Feli writes it.
  // B) «Una letra»: 1 biscuit, the first empty letter from the left; at most 2 per word and never the last one.
  // C) A helped word is not perfect and comes back first in the Bonus of the next lesson, without the letter button.
  // D) No help in the final.
  const AYUDA = {
    fr: { look: 'Regarde !', cover: 'À toi !', none: 'Plus de biscuits — essaie !', label: 'Une lettre · 1 biscuit' },
    it: { look: 'Guarda!', cover: 'Tocca a te!', none: 'Niente biscotti — prova tu!', label: 'Una lettera · 1 biscotto' }
  };
  const ayudaOn = () => !!(G && G.topic && AYUDA[G.lang] && !G.cur.final && !G.prob && G.ex && (G.ex.kind === 'write' || G.ex.kind === 'free'));
  // the tricky part: an automatic rule per language, word by word (specialist's OK 2026-12-13, with the 2 additions)
  function markHard(text, lang) {
    const w = String(text).replace(/\|/g, ' '), m = Array.from(w).map(() => false), L = Array.from(w);
    const isL = (c) => /[a-zàâäçéèêëîïôöùûüÿœæì]/i.test(c);
    if (lang === 'fr') {
      L.forEach((c, i) => { if (/[éèêàâùûîïôëçœ’-]/.test(c)) m[i] = true; });
      // pieces between spaces, hyphens and apostrophes: initial h, and the silent last letter (-s -t -d -x, -e after a consonant)
      let i = 0;
      while (i < L.length) {
        if (!isL(L[i])) { i++; continue; }
        let j = i; while (j < L.length && isL(L[j])) j++;
        if (L[i] === 'h') m[i] = true;
        const last = L[j - 1], prev = L[j - 2];
        if (j - i > 1 && (/[stdx]/.test(last) || (last === 'e' && j - i > 2 && !/[aeiouyéèêàâùûîïôë]/.test(prev)))) m[j - 1] = true;   // not je, le, te, de
        i = j;
      }
    } else {
      const s = w.toLowerCase();
      L.forEach((c, i) => { if (/[àèéìòù]/.test(c)) m[i] = true; if (i > 0 && isL(c) && c === L[i - 1]) { m[i] = true; m[i - 1] = true; } });
      [/gli/g, /gn/g, /sc/g, /ch/g, /gh/g].forEach((re) => { let r; while ((r = re.exec(s))) for (let k = r.index; k < r.index + r[0].length; k++) m[k] = true; });
      let r; const re = /(^|[^a-z])(h)(o|ai|a|anno)(?![a-z])/g; while ((r = re.exec(s))) m[r.index + r[1].length] = true;
    }
    return L.map((c, i) => (c === ' ' ? '<span class="sp"> </span>' : m[i] ? `<b class="hd">${esc(c)}</b>` : esc(c))).join('');
  }
  function lookCover() {
    const en = G.ex && G.ex.lookHelp && !G.cur.final && !G.ex.again;   // «Tricky words», lesson 2: the same free help (a word that comes back has none)
    if (!(ayudaOn() || en) || G.lcw || G.nfail !== 2 || G.lives <= 0 || G.done) return false;
    G.lcw = true; G.helped = true; G.cursor = null; markTry();
    if (!G.free) G.letters.forEach((c, i) => { if (!G.locked[i]) G.typed[i] = null; });   // what he had right stays; the rest is empty
    showWord(); return true;
  }
  // «Homophones», «Write it»: what is hard is which word, not its letters, so after 2 failed Checks the buttons of the pair
  // come up (ex.pick). Feli picks the word and then writes it; a wrong button gives its hint and takes no bone. Not perfect.
  function pickHelp() {
    if (!G.ex || !G.ex.pick || G.cur.final || G.ex.again || G.lcw || G.nfail < 2 || G.lives <= 0 || G.done) return false;
    G.lcw = true; G.helped = true; G.typed = []; G.wrongOpts = []; G.phase = 'pick'; markTry();
    G.hint = { mood: 'curious', say: 'Which word is it? Choose, then write it!' }; render(); return true;
  }
  function tPick(o) {
    if (G.done || G.phase !== 'pick') return;
    if (o !== G.ex.answer) { G.wrongOpts.push(o); const h = tipFor(G.ex, o); G.hint = { say: h || LX[G.lang].notThat, warn: true }; return render(); }
    G.wrongOpts = []; G.phase = 'play'; G.hint = { mood: 'curious', say: 'Yes, that one! Now write it.' }; render();
  }
  // the whole word 3 s with the tricky part marked, then it is covered. It is also the exercise of «Tricky words», lesson 1
  let lookT = null;
  const LOOK_EN = { look: 'Look carefully!', cover: 'Your turn! Write it.' };
  function showWord() {
    const ex = G.ex, g = G, a = AYUDA[G.lang] || LOOK_EN, el = $('lcw'), word = ex.answerText || ex.answer, base = 'hint lcw' + (ex.look ? ' big' : '');
    clearTimeout(lookT); G.phase = 'look';
    el.innerHTML = `<div class="lwcard"><span class="lword${word.length > 16 ? ' long' : ''}">${ex.mark || markHard(word, G.lang)}</span>${ex.look ? `<span class="lwes">${esc(ex.es)}</span>` : ''}</div>`; el.className = base; el.hidden = false;
    G.hint = { mood: 'curious', say: a.look }; render();
    const here = () => G === g && G.ex === ex && $('lcw') === el && !G.done;   // left the lesson or skipped it: nothing to do
    lookT = setTimeout(() => {
      if (!here()) return;
      el.className = base + ' cover';
      lookT = setTimeout(() => { if (!here()) return; el.hidden = true; el.className = base; G.phase = 'play'; G.hint = { mood: 'curious', say: a.cover }; render(); }, 450);
    }, 3000);
  }
  function lookAgain() {                                         // «Tricky words», lesson 1: see it once more; the word is not perfect
    if (!G || !G.ex.look || G.done || G.phase !== 'play' || G.bad.length) return;
    G.helped = true; markTry(); showWord();
  }
  // what the letter button would write: [index or chars, remaining letters]
  function ayudaNext() {
    const ex = G.ex;
    if (G.free) {
      const want = ex.answer, s = G.typed.join('').toLowerCase().replace(/'/g, '’');
      let k = 0; while (k < s.length && s[k] === want[k]) k++;
      let add = ''; let j = k; while (j < want.length && want[j] === ' ') add += want[j++];
      if (j >= want.length) return null;
      add += want[j];
      const left = Array.from(want.slice(j)).filter((c) => c !== ' ').length;
      return { k, add, left };
    }
    const free = G.letters.map((c, i) => (!G.locked[i] && !preset(ex, c, i) && c !== '|' ? i : -1)).filter((i) => i >= 0);
    return free.length ? { i: free[0], left: free.length } : null;
  }
  function renderAyuda() {
    const b = $('btnAyuda'); if (!b) return;
    b.classList.toggle('again', !!G.ex.look);
    if (G.ex.look) { b.hidden = G.done || G.phase === 'look'; b.disabled = G.phase !== 'play' || G.bad.length > 0; b.textContent = 'Look again'; b.setAttribute('aria-label', 'Look again'); b.onclick = lookAgain; return; }
    const show = ayudaOn() && !G.ex.noBuy && !G.done;
    b.hidden = !show; if (!show) return;
    const nx = ayudaNext(), have = RO.sweets(LE.db).n;
    const can = G.phase === 'play' && !G.bad.length && G.bought < 2 && nx && nx.left > 1;
    b.innerHTML = `<span aria-hidden="true">💡</span> 1 ${CHU('sm')}`; b.setAttribute('aria-label', AYUDA[G.lang].label);
    b.disabled = !can; b.classList.toggle('poor', have < 1);
    b.onclick = buyLetter;
  }
  function buyLetter() {
    if (!ayudaOn() || G.ex.noBuy || G.done || G.phase !== 'play' || G.bad.length || G.bought >= 2) return;
    const nx = ayudaNext(); if (!nx || nx.left <= 1) return;
    const c = RO.sweets(LE.db);
    if (c.n < 1) { G.hint = { mood: 'curious', say: AYUDA[G.lang].none }; return render(); }
    c.n -= 1; c.shown = Math.max(0, c.shown - 1);                  // same counter as the wardrobe: the map shows what is left
    G.bought += 1; G.helped = true; G.cursor = null;
    if (G.free) { G.typed = Array.from(G.ex.answer.slice(0, nx.k) + nx.add); G.flash = G.typed.length - 1; }
    else { G.typed[nx.i] = G.letters[nx.i]; G.locked[nx.i] = true; G.flash = nx.i; }
    markTry(); render();
    const f = G.flash, ex = G.ex; setTimeout(() => { if (G.ex === ex && G.flash === f) { G.flash = null; render(); } }, 900);
  }
  function rememberHelped() {
    const st = G.st, ex = G.ex; if (!st || G.reto || !AYUDA[G.lang]) return;
    st.helped = (st.helped || []).filter((x) => x.id !== ex.id);
    const keep = Object.assign({}, ex); delete keep.chip; delete keep.noBuy; delete keep.start; delete keep.given;
    st.helped.push(keep); if (st.helped.length > 8) st.helped = st.helped.slice(-8);
  }
  function helpedToBonus(lang, st) {
    if (!AYUDA[lang] || !st.helped || !st.helped.length) return;
    const plan = st.current.plan, slots = plan.map((x, i) => (/^Bonus/.test(x.chip || '') ? i : -1)).filter((i) => i >= 0);
    const n = Math.min(2, slots.length, st.helped.length);
    for (let k = 0; k < n; k++) { const h = st.helped.shift(); plan[slots[k]] = Object.assign({}, h, { chip: plan[slots[k]].chip, noBuy: true }); }
  }

  function tUseHelp() {                                          // the help becomes the steps of a word problem; the bones carry on
    const ex = G.ex; if (!ex.helpSteps || G.prob || G.done) return;
    G.prob = { kind: 'problem', steps: ex.helpSteps, explain: ex.explain, help: true }; G.pstep = 0; tSetup(ex.helpSteps[0]);
    G.hint = { mood: 'curious', say: ex.helpSay || 'Tens first, then ones!' }; render();
  }
  function tLoseBone(wrote, word) {
    if (!G.failed && !G.reto && G.st) RT.miss(G.st, G.cur.plan[G.cur.idx]);   // «El reto de Atlas»: what he fails comes back there first
    const x = G.ex, say = (G.prob || x).explain;                  // «a», «has» or «69» alone say nothing: then the whole line (an apple → a big apple)
    SG.bone(G.cur, word || (say && (G.prob || x.numeric || x.kind !== 'write' && x.kind !== 'free') ? say.split(' · ')[0] : x.answerText || x.answer || say), wrote);
    G.failed = true; G.lives -= 1; if (G.cur.final) G.cur.bonesLeft = G.lives;
    markTry();
    return G.lives <= 0;
  }
  function tChoose(o) {
    if (G.done) return;
    if (o === G.ex.answer) return tComplete();
    G.wrongOpts.push(o); const h = (G.ex.optHints && G.ex.optHints[o]) || G.ex.hint; G.hint = h ? { say: h, warn: true } : null;
    const out = tLoseBone(o); render();
    if (out) tOut();
  }
  function tCheckWrite() {
    if (G.done) return; if (G.free) return tCheckFree(); if (G.fr) return tCheckFrac(); const bad = [];
    const near = G.ex.near && G.ex.near[G.typed.join('')];          // the same in boxes («the chore I like the most»): no bone lost
    if (near) { G.typed = G.letters.map((c, i) => (G.locked[i] ? c : null)); G.hint = { mood: 'curious', say: near }; return render(); }
    // soft in boxes (B-20261224-01, «Números hasta 1000»: quinientas): right but not perfect, comes back at the end of the lesson, as in the free line
    const sw = G.ex.soft && G.typed.every((c) => c != null) && G.ex.soft[G.typed.join('').replace(/\|/g, ' ')];
    if (sw) { G.softSay = sw; G.helped = true; return tComplete(); }
    if (G.ex.tips) { const tip = tipFor(G.ex, G.letters.map((c, i) => (G.typed[i] == null ? '?' : G.typed[i])).join('').replace(/\|/g, ' ')); G.hint = tip ? { say: tip, warn: true } : null; }
    G.letters.forEach((c, i) => { if (G.locked[i]) return; if (G.typed[i] === c) G.locked[i] = true; else bad.push(i); });
    if (!bad.length) return tComplete();
    G.bad = bad; G.nfail += 1; const out = tLoseBone(G.typed.map((c) => (c == null ? '_' : c)).join('')); render();
    setTimeout(() => { bad.forEach((i) => { G.typed[i] = null; }); G.bad = []; if (out) { G.phase = 'reset'; render(); tOut(); } else if (!lookCover() && !pickHelp()) render(); }, 750);
  }
  // ---- «Fractions» (D-20261220-fractions): a fraction with two gaps, top and bottom ----
  // ex.gaps: the gaps Feli writes; ex.fixed: the ones already written. Both always as wide as two figures; the bottom one starts
  // active and Feli moves by touching the other one: it never jumps by itself (that would tell when a number has two figures)
  function fracInit(ex) {
    const f = ex.fixed || {};
    return { v: { top: f.top || '', bot: f.bot || '' }, ok: { top: !!f.top, bot: !!f.bot }, act: ex.gaps.includes('bot') ? 'bot' : 'top' };
  }
  function fracType(ch) {
    const F = G.fr, g = F.act; if (G.done || G.phase !== 'play' || G.bad.length || !G.ex.gaps.includes(g) || F.ok[g]) return;
    if (ch === '⌫') F.v[g] = F.v[g].slice(0, -1); else if (/^\d$/.test(ch) && F.v[g].length < 2 && !(ch === '0' && !F.v[g])) F.v[g] += ch;   // B-20261221-01: a gap never starts with 0 (no answer of the level does)
  }
  function renderFrac() {
    const F = G.fr, ex = G.ex;
    const box = (g) => { const on = ex.gaps.includes(g) && !F.ok[g] && !G.done;
      const cls = 'fbox' + (F.ok[g] || G.done ? ' ok' : G.bad.includes(g) ? ' bad' : F.v[g] ? ' filled' : '') + (on && F.act === g ? ' act' : '') + (!ex.gaps.includes(g) && !F.ok[g] ? ' off' : '');
      return `<button class="${cls}" data-g="${g}" aria-label="${g === 'top' ? 'Top number' : 'Bottom number'}" ${on ? '' : 'disabled'}>${esc(F.v[g])}</button>`; };
    const slots = $('slots'); slots.style.gap = ''; slots.classList.remove('two', 'wide');
    slots.innerHTML = `<div class="fans">${box('top')}<i class="fline"></i>${box('bot')}</div>`;
    slots.querySelectorAll('.fbox').forEach((b) => b.addEventListener('pointerdown', (e) => { e.preventDefault(); if (b.disabled) return; F.act = b.dataset.g; render(); }));
    const full = ex.gaps.some((g) => F.v[g] && !F.ok[g]);
    const btn = $('btnCheck'); btn.textContent = G.t.check; btn.disabled = !full || G.bad.length > 0 || G.done;
    return full;
  }
  function tCheckFrac() {
    const F = G.fr, ex = G.ex; if (G.done || G.bad.length) return;
    const empty = ex.gaps.find((g) => !F.v[g]);
    if (empty) { F.act = empty; G.hint = null; return render(); }    // «Check» with an empty gap: it goes there, no bone
    const t = F.v.top, b = F.v.bot;
    if (ex.gaps.every((g) => F.v[g] === ex[g])) { ex.gaps.forEach((g) => { F.ok[g] = true; }); return tComplete(); }
    // another fraction with the same value (2/6 for 1/3): no bone lost, both rubbed out
    if (ex.gaps.length === 2 && Number(b) > 0 && Number(t) * Number(ex.bot) === Number(ex.top) * Number(b)) {
      F.v = { top: '', bot: '' }; F.act = 'bot';
      G.hint = { mood: 'curious', say: ex.fbar ? 'That is the same amount. Now count the parts you can see.' : 'That is the same amount. Now use the numbers in the question.' }; return render();
    }
    const tip = tipFor(ex, `${t || '?'}/${b || '?'}`) || ex.hint; G.hint = tip ? { say: tip, warn: true } : null;
    const bad = ex.gaps.filter((g) => F.v[g] !== ex[g]); ex.gaps.forEach((g) => { if (!bad.includes(g)) F.ok[g] = true; });
    G.bad = bad; G.nfail += 1; const out = tLoseBone(`${t}/${b}`); render();   // one bone, even if both are wrong
    setTimeout(() => { bad.forEach((g) => { F.v[g] = ''; }); F.act = bad.includes('bot') ? 'bot' : bad[0]; G.bad = []; if (out) { G.phase = 'reset'; render(); tOut(); } else render(); }, 750);
  }
  function tCheckFree() {
    if (walking()) { G.hint = { mood: 'curious', say: 'Walk all the way around!' }; return render(); }   // no bone lost
    // the whole line: the right start stays, the rest goes red and is rubbed out
    const raw = G.typed.join('').replace(/'/g, '’').replace(/\s+/g, ' ').trim(), want = G.ex.answer;   // ' and ’ both count; capital letters too
    const s = (G.ex.caps ? raw.charAt(0) : '') + raw.slice(G.ex.caps ? 1 : 0).toLowerCase();   // caps: only the first letter has to be right (February)
    G.typed = Array.from(s);
    if (s === want || (G.ex.alts && G.ex.alts.includes(s))) return tComplete();   // alts: other right forms (Catalan vint-i-un)
    // soft: another right form that is not the one taught («Quina hora és?»: les tres i quart): no bone lost, not perfect,
    // and the exercise comes back at the end of the lesson; Atlas says why (ex.soft[typed] = what he says)
    if (G.ex.soft && G.ex.soft[s]) { G.softSay = G.ex.soft[s]; G.helped = true; return tComplete(); }
    // extra: than / the, already in the sentence, written again in the gap: it is rubbed out and no bone is lost
    if (G.ex.extra) { const e = G.ex.extra, cut = s.endsWith(' ' + e) ? s.slice(0, -e.length - 1) : s.startsWith(e + ' ') ? s.slice(e.length + 1) : null;
      if (cut) { G.typed = Array.from(cut); G.hint = { mood: 'curious', say: G.ex.extraSay || `‘${e.charAt(0).toUpperCase() + e.slice(1)}’ is already there.` }; return render(); } }   // extraSay: in the language of the level («Il y a un chat»)
    // near: a right word that is not the one of the lesson (hard for difficult): no bone lost, still perfect, and he writes the other one
    if (G.ex.near && G.ex.near[s]) { G.typed = []; G.hint = { mood: 'curious', say: G.ex.near[s] }; return render(); }
    // the same, worked out by the level («Fractions»: one fourth, or the word alone): no bone lost, he writes it again
    const nearSay = G.ex.tips && window.LEVEL_NEAR && window.LEVEL_NEAR[G.ex.tips] ? window.LEVEL_NEAR[G.ex.tips](s, G.ex) : null;
    if (nearSay) { G.typed = []; G.hint = { mood: 'curious', say: nearSay }; return render(); }
    let k = 0; while (k < s.length && s[k] === want[k]) k++;
    if (G.ex.wipeAll || (G.ex.wipe && G.ex.wipe.includes(s))) k = 0;               // a wrong start that must not stay (Multiply: 12 for 4 × 30, not «add a 0»)
    const tip = tipFor(G.ex, s) || G.ex.hint; G.hint = tip ? { say: tip, warn: true } : null;
    G.bad = Array.from({ length: s.length - k }, (_, i) => k + i); G.nfail += 1; const out = tLoseBone(s); render();
    setTimeout(() => { G.typed = G.typed.slice(0, k); G.bad = []; if (out) { G.phase = 'reset'; render(); tOut(); } else if (!lookCover() && !pickHelp()) render(); }, 750);
  }
  function tOut() {
    const t = G.t;
    if (G.cur.final || G.ex.bonus) SG.done(G.cur, G.t0, G.helped && !G.softSay);
    if (G.cur.final) { track({ total: G.cur.plan.length, perfect: G.cur.perfect, stage: G.cur.stage }, 'no superada'); LE.save(); }
    if (G.cur.final) return overlay({ side: true, title: t.finalOutTitle, sub: t.finalOutTopic || t.finalOutSub, primary: t.finalRetry, onPrimary: () => tgame(G.lang, G.id, true) });
    if (G.ex.bonus) return overlay({ side: true, title: t.bonusLost, sub: `${LX[G.lang].rightAnswer}: ${G.ex.answerText}`, primary: t.next,   // the Bonus is a challenge: no retry, the lesson still counts
      onPrimary: () => { G.cur.idx += 1; LE.save(); if (G.cur.idx >= G.cur.plan.length) tFinish(); else tLoad(); } });
    overlay({ side: true, title: t.resetTitle, sub: `${LX[G.lang].rightAnswer}: ${(G.ex.answerText || G.ex.answer).replace('|', ' … ')}`, primary: t.tryAgain, onPrimary: () => {
      G.resets += 1; G.typed = G.free ? [] : G.letters.map((c, i) => (preset(G.ex, c, i) ? c : null)); G.locked = G.letters.map((c, i) => preset(G.ex, c, i));
      Object.assign(G, { cuts: new Set(), cutsOk: new Set(), cutsBad: [], miss: false, splitDone: false, place: {}, sel: null, sortOk: new Set(), sortBad: [] });
      if (G.walk) G.walk = [];
      if (G.fr) G.fr = fracInit(G.ex);
      G.wrongOpts = []; G.lives = G.max; G.phase = 'play'; G.hint = null; if (G.col) G.col = colInit(G.ex); render(); } });
  }
  function tComplete() {
    if (G.prob && G.pstep < G.prob.steps.length - 1) {
      G.done = true; G.hint = null; render();
      return setTimeout(() => { if (!G.prob) return; G.pstep += 1; tSetup(G.prob.steps[G.pstep]); G.hint = { mood: 'happy', say: G.t.wellDone }; render(); }, 800);
    }
    G.done = true; render();
    const perfect = !G.failed && G.resets === 0 && !G.helped;
    if (G.helped) rememberHelped();
    SG.done(G.cur, G.t0, G.helped && !G.softSay);
    if (G.softSay && !G.cur.final && !G.ex.again && !G.reto) G.cur.plan.push(Object.assign({}, G.ex, { again: true }));   // «Quina hora és?»: once more, with quarts
    // «Tricky words»: a word that needed «Look, cover, write» comes back at the end of the lesson without help (2 per lesson at most, like in French)
    // and so does a sentence of «Homophones» that needed the buttons
    if ((G.ex.lookHelp || G.ex.pick) && (G.lcw || G.hadHelp) && !G.reto && !G.cur.final && !G.ex.again && G.cur.plan.filter((x) => x.again).length < 2) G.cur.plan.push(Object.assign({}, G.ex, { again: true }));
    if (G.reto) retoNote(perfect);
    if (perfect) G.cur.perfect += 1; G.cur.idx += 1; LE.save();
    const last = G.cur.idx >= G.cur.plan.length, t = G.t;
    setTimeout(() => overlay({ side: true, title: G.ex.bonus ? t.bonusWon : t.wellDone, sub: `${perfect ? t.perfect : t.done} · ${(G.prob || G.ex).explain}`, primary: t.next, green: true,
      onPrimary: () => (last ? (G.reto ? retoDone() : tFinish()) : tLoad()) }), 700);
  }
  function tFinish() {
    const { st, lv, cur, lang, id } = G; const res = { perfect: cur.perfect, total: cur.plan.length, stage: cur.stage, lesson: cur.lesson, final: cur.final, bonesLeft: cur.bonesLeft };
    track(res);
    st.current = null;
    if (cur.final) { st.finalDone = true; if (LE.player()) RT.enter(LE.db, lang, id); }   // with its star, the level comes into the challenge from tomorrow
    else { st.lesson += 1; if (st.lesson >= nLessons(lv, st.stage)) { st.stage += 1; st.lesson = 0; res.stageCompleted = true; } }
    let bag = false, itBag = false;
    if (lang === 'fr') HT.frenchPrizes(LE.db);   // French gives only its own hats: level 1 → bicorne, stages 1-3 → coloured bicornes, then one yes one no
    // Italian gives only its own prizes (D-20261208-premios-italiano): gondolier hat, Italy scarf, flag, gondolier shirt;
    // a moment without its prize (or while the drawing doesn't exist) gives a bag of biscuits
    else if (lang === 'it') { if (res.stageCompleted || cur.final) itBag = !RO.italianPrize(LE.db, (lv.prizeBase || 0) + (cur.final ? lv.stages.length : res.stage)); }
    else if (res.stageCompleted || cur.final) bag = earnHat(cur.final);
    earnScarf(lang, { stage: res.stageCompleted, final: cur.final });
    if (cur.final) earnLevelPrizes();
    // French, from the 4th stage (level 2 on): the stages without a bicorne give a big bag of +10 sweets
    const frBag = lang === 'fr' && res.stageCompleted && !HT.FRENCH[id] && HT.frenchSweetStage(HT.frenchStages(LE.db));
    res.sweets = earnSweets({ kind: cur.final ? 'final' : 'lesson', allPerfect: cur.perfect >= cur.plan.length, stageCompleted: res.stageCompleted,
      frBag: frBag || (itBag && !cur.final), bag: bag || (itBag && cur.final) });
    LE.save(); tEnd(lang, id, res);
  }
  function tEnd(lang, id, res) {
    const t = T(lang), x = LX[lang], lv = getLevel(lang, id);
    const big = res.final || res.stageCompleted;
    const title = res.final ? (lv.doneSay ? swapName(lv.doneSay) : x.levelDone) : res.stageCompleted ? x.stageDone(res.stage + 1) : t.lessonDone;
    const eyebrow = res.final ? lv.title : `${t.stage} ${res.stage + 1} · ${lessonInfo(lv, res.stage, res.lesson).name}`;
    const confetti = big ? Array.from({ length: 24 }, (_, i) => `<i style="left:${(i * 173) % 1240 + 10}px;top:${(i * 97) % 150 + (i % 3 ? 10 : 640)}px;width:${14 + (i % 3) * 6}px;background:${['#2F6FED', '#FF9F1C', '#22A86B', '#E5484D', '#FFC83D'][i % 5]};transform:rotate(${(i * 37) % 90 - 45}deg)"></i>`).join('') : '';
    view.innerHTML = `<section class="screen ${big ? 'sdone' : 'lend'}"><div class="confetti">${confetti}</div>${big ? '' : '<div class="disc"></div>'}
      ${atlasHTML(big ? 'celebrate' : 'bone', big ? 'hero' : 'bone', 'Atlas')}
      <div class="col tcol"><div class="eb">${esc(eyebrow)}</div><h1>${esc(title)}</h1>
        <div class="tiles"><div class="tile"><span class="lbl">${esc(t.exercises)}</span><span class="big">${res.total}/${res.total}</span></div>
          <div class="tile"><span class="lbl">${esc(t.perfectN)}</span><span class="big green">${res.perfect}</span></div>${sweetTile(res.sweets && res.sweets.lesson)}</div>
        ${res.final ? `<div class="tile bossrow"><span class="big gold">★ ${esc(x.star)}</span></div>` : ''}
        ${res.sweets ? sweetRow(res.sweets.stage, SL().stageBag) + sweetRow(res.sweets.frBag, SL().bigBag) + sweetRow(res.sweets.level, SL().levelBag) + sweetRow(res.sweets.bag, SL().bigBag) : ''}
        <button class="bigbtn ${big ? 'orange' : 'green'}" id="go">${esc(t.backMap)}</button></div></section>`;
    $('go').onclick = () => tmap(lang, id);
    if (big) setTimeout(() => showNewHats(), 1200);
  }


  // =====================================================================
  // «El reto de Atlas» (D-20261219-reto-atlas): 10 exercises a day from levels with their star, 5 in one language and 5 in another.
  // What comes back and when is in reto.js; here, the card on the languages screen, the game (the engine of the topic levels,
  // with the language and level of each exercise) and the end screen.
  // =====================================================================
  const RX = {
    en: { name: 'Atlas’s challenge', turn: 'Now, in English!', leave: 'Leave the challenge?', sub: (p) => `You can carry on later today, at question ${p}.`, out: 'Leave' },
    es: { name: 'El reto de Atlas', turn: '¡Ahora, en castellano!', leave: '¿Salir del reto?', sub: (p) => `Puedes seguir hoy más tarde, en la pregunta ${p}.`, out: 'Salir' },
    ca: { name: 'El repte de l’Atlas', turn: 'Ara, en català!', leave: 'Sortir del repte?', sub: (p) => `Pots continuar avui més tard, a la pregunta ${p}.`, out: 'Sortir' },
    fr: { name: 'Le défi d’Atlas', turn: 'Maintenant, en français\u00a0!', leave: 'Quitter le défi\u00a0?', sub: (p) => `Tu peux continuer plus tard aujourd’hui, à la question ${p}.`, out: 'Quitter' },
    it: { name: 'La sfida di Atlas', turn: 'Adesso, in italiano!', leave: 'Vuoi uscire dalla sfida?', sub: (p) => `Puoi continuare più tardi oggi, dalla domanda ${p}.`, out: 'Esci' }
  };
  function retoCard() {
    const s = LE.player() ? RT.status(LE.db) : null; if (!s) return '';
    const sub = s.done ? 'Done! See you tomorrow.' : s.idx ? `Question ${Math.min(s.idx + 1, s.total)} of ${s.total}` : `${s.total} questions · 5 minutes`;
    return `<div class="reto${s.done ? ' done' : ''}">${atlasHTML('curious', 'rdog', '')}<div class="rtxt"><b>Atlas’s challenge</b><span>${s.done ? '✓ ' : ''}${esc(sub)}</span></div>${s.done ? '' : `<button class="bigbtn orange" id="reto">${s.idx ? 'Keep going' : 'Let’s go!'}</button>`}</div>`;
  }
  function reto() {
    if (!LE.player()) return;
    const cur = RT.open(LE.db); LE.save(); if (!cur) return language();
    if (cur.idx >= cur.plan.length) { G = { reto: true, cur }; return retoDone(); }   // closed on the last «Next»: straight to the end screen
    G = { cur, topic: true, reto: true, st: {} };
    retoEnter(cur.plan[cur.idx].reto);
    view.innerHTML = gameMarkup();
    $('btnCheck').onclick = check;
    $('btnClose').onclick = () => { const x = RX[G.lang]; overlay({ title: x.leave, sub: x.sub(Math.min(G.cur.idx + 1, G.cur.plan.length)), primary: G.t.keep, secondary: x.out, onPrimary: () => {}, onSecondary: language }); };
    tLoad();
  }
  function retoEnter(r) {
    if (G.lang !== r.lang) { document.documentElement.lang = r.lang; preloadHatClips(); }   // first: hat, clothes and clips depend on the language
    Object.assign(G, { lang: r.lang, id: r.id, lv: getLevel(r.lang, r.id), t: T(r.lang) });
  }
  // the level it comes from and, if the lesson has it, what to do («Escribe ha o a»). Those of the finals only say «Sentences», «Mixed»…
  function retoChip() {
    const r = G.cur.plan[Math.min(G.cur.idx, G.cur.plan.length - 1)].reto, lv = G.lv, inLesson = r.stage < lv.stages.length;
    const todo = G.prob ? G.ex.chip : inLesson ? G.ex.chip || lessonInfo(lv, r.stage, nLessons(lv, r.stage) - 1).chip : '';
    return todo && !lv.title.includes(todo) ? `${lv.title} · ${todo}` : lv.title;
  }
  function retoTurn() {                                          // from one language to the other: Atlas says so, never word by word
    const el = document.createElement('div'); el.className = 'overlay retoturn';
    el.innerHTML = `<div class="card" role="dialog" aria-modal="true">${atlasHTML('curious', 'tdog', 'Atlas')}<div class="ovtitle">${esc(RX[G.lang].turn)}</div><button class="btn primary green" data-a="p">${esc(G.t.next)}</button></div>`;
    el.querySelector('[data-a]').onclick = () => { el.remove(); G.t0 = Date.now(); render(); };
    stage.appendChild(el);
  }
  function retoNote(perfect) {
    const x = G.cur.plan[G.cur.idx]; RT.result(LE.db, x, perfect); if (perfect) return;
    // the word; «a», «ha» or «69» alone say nothing: then the whole line
    const w = x.kind === 'problem' || x.numeric ? '' : (RT.pool(x.reto.lang, x.reto.id)[x.reto.key] || {}).word;   // an update may have taken the exercise away
    const two = !x.answerText && /\|/.test(x.answer || '') ? x.answer.replace('|', ' … ') : '';   // two gaps: wider than … the widest
    G.cur.again.push(two || w || String(x.explain || x.id).split(' · ')[0].replace(/\|/g, ' '));
  }
  function retoDone() {
    const c = RT.finish(LE.db);
    SG.push(LE.player(), { lang: [...new Set(c.plan.map((x) => x.reto.lang))].join('+'), level: 'El reto de Atlas (reto)', stage: '–', lesson: '', kind: 'reto', total: c.plan.length, perfect: c.perfect, result: '' }, c, LE, KID || DEV || /^staging--/.test(location.hostname));
    document.documentElement.lang = 'en';
    const won = earnSweets({ kind: 'practice' }); LE.save();       // 1 biscuit, once a day (Gabriel, 2026-12-19)
    const back = c.again.slice(0, 3);
    view.innerHTML = `<section class="screen lend rend"><div class="disc"></div>${atlasHTML('bone', 'bone', 'Atlas with his bone')}
      <div class="col tcol"><div class="eb">Atlas’s challenge</div><h1>Challenge complete!</h1>
        <div class="tiles"><div class="tile"><span class="lbl">Right first time</span><span class="big green">${c.perfect} / ${c.plan.length}</span></div>${sweetTile(won && won.lesson)}</div>
        ${back.length ? `<div class="lbl">These come back tomorrow</div><div class="rback">${back.map((w) => `<span>${esc(w).replace(/Feli/g, esc(NAME()))}</span>`).join('')}</div>` : ''}
        <button class="bigbtn green" id="go">See you tomorrow!</button></div></section>`;
    $('go').onclick = language;
  }

  // =====================================================================
  // Test mode (only on the staging site, or with #dev / ?dev in the address):
  // jump to any language, level, stage and lesson; skip exercises.
  // =====================================================================
  // ?nino (or #nino) on the test site = see it exactly as the child does, without admin powers
  const KID = /[?&]nino\b/.test(location.search) || location.hash === '#nino';
  const DEV = !KID && (/^staging--/.test(location.hostname) || /[?&]dev\b/.test(location.search) || location.hash === '#dev');
  function devPanel() {
    const langs = LE.LANGS; const old = document.getElementById('devpanel'); if (old) { old.remove(); return; }
    const el = document.createElement('div'); el.id = 'devpanel'; el.className = 'devpanel';
    const levelsOf = (l) => (l === 'fr' || l === 'it' ? [] : [{ id: 'numbers', title: 'Nivel 1 · Números', stages: 4, lessons: 4 }]).concat((window.LEVELS[l] || []).map((lv) => ({ id: lv.id, title: lv.title, stages: lv.stages.length, lessons: lv.lessons.length, per: lv.stages.map((_, s) => nLessons(lv, s)) })));
    el.innerHTML = `<div class="devcard"><b>Modo prueba</b>
      <label>Idioma <select id="dvL">${langs.map((l) => `<option value="${l}">${({ en: 'English', es: 'Español', ca: 'Català', fr: 'Français', it: 'Italiano' })[l]}</option>`).join('')}</select></label>
      <label>Nivel <select id="dvV"></select></label>
      <label>Etapa <select id="dvS"></select></label>
      <label>Lección <select id="dvN"></select></label>
      <div class="devrow"><button id="dvGo" class="dvb main">Ir al mapa</button><button id="dvPlay" class="dvb">Jugar ya</button></div>
      <div class="devrow"><button id="dvSkip" class="dvb">Saltar ejercicio</button><button id="dvReset" class="dvb warn">Borrar progreso</button></div>
      <div class="devrow devsw"><span>Reto de Atlas</span><button id="dvStar" class="dvb">Dar estrella a este nivel</button><button id="dvDay" class="dvb">Pasar un día</button><button id="dvReto" class="dvb">Ver el reto</button></div>
      <div class="devrow">Jugador ahora: <b>${LE.player() ? esc(NAME()) : 'ninguno'}</b></div>
      <div class="devrow"><button id="dvHat" class="dvb">Dar gorro</button><button id="dvXmas" class="dvb">Regalo de temporada</button><button id="dvBday" class="dvb">Cumpleaños</button><button id="dvReyes" class="dvb">Reyes (6 ene)</button></div>
      <div class="devrow devsw"><span>Galletas: <strong>${LE.player() ? RO.sweets(LE.db).n : '–'}</strong></span><button id="dvC10" class="dvb">+10 galletas</button><button id="dvC50" class="dvb">+50 galletas</button><button id="dvC0" class="dvb">A 0</button></div>
      <div class="devrow"><select id="dvItem" class="dvsel">${RO.ITEMS.filter((it) => !it.soon).map((it) => `<option value="${it.id}">${esc(it.name.es)}${LE.player() && RO.owns(LE.db, it.id) ? ' ✓' : ''}</option>`).join('')}</select>
        <button id="dvGive" class="dvb">Dar prenda</button><button id="dvTake" class="dvb">Quitar prenda</button></div>
      <div class="devrow devsw"><span>Tienda: ${RO.seeAll ? 'se ve <strong>todo</strong> (también sin dibujo)' : 'solo lo que tiene dibujo (como Feli)'}</span><button id="dvAll" class="dvb">${RO.seeAll ? 'Ver como Feli' : 'Ver todo'}</button></div>
      <div class="devrow"><button id="dvBag" class="dvb">Repetir bolsa de bienvenida</button><button id="dvTold" class="dvb">Repetir avisos y conjuntos</button></div>
      <div class="devrow"><button id="dvSave" class="dvb">Guardar copia</button><button id="dvLoad" class="dvb">Cargar copia</button></div>
      <input type="file" id="dvFile" accept=".json,application/json" hidden>
      <div class="devcodes"><b>Códigos</b>${LE.players.list.map((x) => `<div class="devrow dcode"><span>${esc(x.name)}</span>
        <input class="dvpin" data-id="${x.id}" inputmode="numeric" maxlength="4" pattern="[0-9]*" value="${esc(x.pin || '')}" placeholder="––––">
        <input class="dvalias" data-id="${x.id}" maxlength="16" value="${esc(x.alias || '')}" placeholder="Alias" aria-label="Alias para los envíos">
        <button class="dvb dvpinok" data-id="${x.id}">Guardar</button></div>`).join('') || '<div class="devrow">Aún no hay jugadores</div>'}
        <small class="dvsend">Seguimiento: ${SG.queue().length} ${SG.queue().length === 1 ? 'lección' : 'lecciones'} por enviar · ${SG.active() ? 'formularios activados' : 'formularios sin activar en Netlify: se guardan aquí'}</small></div>
      <button id="dvClose" class="dvb">Cerrar</button></div>`;
    stage.appendChild(el);
    // changing one menu keeps what was already picked in the others whenever it still exists
    const keep = (id, v) => { const o = $(id).querySelector(`option[value="${v}"]`); if (o) $(id).value = v; };
    const fill = () => { const l = $('dvL').value, lv = levelsOf(l), prev = $('dvV').value;
      $('dvV').innerHTML = lv.map((v) => `<option value="${v.id}">${esc(v.title)}</option>`).join(''); if (prev) keep('dvV', prev); fillS(); };
    const fillS = () => { const v = levelsOf($('dvL').value).find((x) => x.id === $('dvV').value);
      const ps = $('dvS').value, pn = $('dvN').value;
      $('dvS').innerHTML = Array.from({ length: v.stages }, (_, i) => `<option value="${i}">Etapa ${i + 1}</option>`).join('') + `<option value="${v.stages}">Etapa final</option>`;
      if (ps) keep('dvS', ps);
      const nl = v.per && v.per[Number($('dvS').value)] ? v.per[Number($('dvS').value)] : v.lessons;
      $('dvN').innerHTML = Array.from({ length: nl }, (_, i) => `<option value="${i}">Lección ${i + 1}</option>`).join('') + (v.id === 'numbers' ? '<option value="4">Repaso</option>' : '');
      if (pn) keep('dvN', pn); };
    $('dvL').onchange = fill; $('dvV').onchange = fillS; $('dvS').onchange = fillS;
    // start from where you are now (language and level on screen), not always English
    const here = document.documentElement.lang; $('dvL').value = LE.LANGS.includes(here) ? here : (LE.db.lastLang || 'en');
    fill(); if (G && G.id && G.lang === $('dvL').value) keep('dvV', G.id); fillS();
    const jump = () => { const l = $('dvL').value, id = $('dvV').value, s = Number($('dvS').value), n = Number($('dvN').value);
      LE.db.lastLang = l;
      if (id === 'numbers') { const st = LE.L(l); st.stagesDone = s; st.lesson = s >= 4 ? 0 : n; st.finalDone = false; st.current = null; }
      else { const st = tState(l, id); st.stage = s; st.lesson = n; st.finalDone = false; st.current = null; }
      LE.save(); el.remove(); document.querySelectorAll('.overlay').forEach((o) => o.remove()); return { l, id }; };
    $('dvGo').onclick = () => { const { l, id } = jump(); id === 'numbers' ? map(l) : tmap(l, id); };
    $('dvPlay').onclick = () => { const { l, id } = jump(); id === 'numbers' ? game(l) : tgame(l, id); };
    $('dvSkip').onclick = () => { el.remove(); devSkip(); };
    $('dvStar').onclick = () => { if (!LE.player()) return needPlayer(); const l = $('dvL').value, id = $('dvV').value;
      if (id === 'numbers') { el.remove(); return overlay({ title: 'Ese nivel no entra', sub: '«Números 1–20» tiene su propia práctica. Elige otro nivel.', primary: 'Vale', onPrimary: () => {} }); }
      const st = tState(l, id); Object.assign(st, { stage: getLevel(l, id).stages.length, lesson: 0, finalDone: true, current: null }); RT.enter(LE.db, l, id); LE.save(); $('dvStar').textContent = 'Dada ✓'; setTimeout(() => { if ($('dvStar')) $('dvStar').textContent = 'Dar estrella a este nivel'; }, 1200); };
    $('dvDay').onclick = () => { if (!LE.player()) return needPlayer(); RT.nextDay(LE.db); LE.save(); el.remove(); language(); };
    $('dvReto').onclick = () => { if (!LE.player()) return needPlayer(); el.remove(); document.querySelectorAll('.overlay').forEach((o) => o.remove()); language(); };
    $('dvReset').onclick = () => { el.remove(); overlay({ title: `Borrar el progreso de ${NAME() || 'este jugador'}?`, sub: 'No se puede deshacer (salvo con una copia).', primary: 'No', secondary: 'Borrar',
      onPrimary: () => {}, onSecondary: () => { LE.resetAll(); welcome(); } }); };
    $('dvClose').onclick = () => el.remove();
    const needPlayer = () => { el.remove(); overlay({ title: 'Primero elige un jugador', sub: 'Los gorros son de cada jugador. Ve a la portada, pulsa «Let’s play!» y crea o elige uno; luego vuelve a PRUEBA.', primary: 'Ir a la portada', onPrimary: welcome }); };
    $('dvHat').onclick = () => { if (!LE.player()) return needPlayer(); el.remove();
      if (document.documentElement.lang === 'it') {             // in Italian only the gondolier hat, once it has its picture
        const g = HT.ITALIAN_HATS.find((id) => HT.get(id) && !HT.state(LE.db).owned.includes(id));   // gondolier hat, then the one with the cockade
        if (!g) return overlay({ title: 'Ya los tiene', sub: 'Ya tiene el sombrero de gondolero y el de la escarapela.', primary: 'Vale', onPrimary: () => {} });
        HT.give(LE.db, g, false);
        LE.save();
      } else if (document.documentElement.lang === 'fr') {             // in French only bicornes
        const next = HT.FRENCH_ALL.find((id) => !HT.state(LE.db).owned.includes(id));
        if (!next) return overlay({ title: 'No quedan bicornios', sub: 'Ya tiene todos los bicornios que se pueden ganar.', primary: 'Vale', onPrimary: () => {} });
        HT.give(LE.db, next, false); LE.save();
      } else earnHat(true);
      document.querySelectorAll('.screen.game').length ? overlay({ title: 'Gorro dado', sub: 'Saldrá al volver al mapa (nunca en medio de un ejercicio).', primary: 'Vale', onPrimary: () => {} }) : showNewHats(); };
    $('dvBday').onclick = () => { if (!LE.player()) return needPlayer(); el.remove(); HT.give(LE.db, 'party-blue', true); LE.save(); showNewHats(refreshDogs); };
    $('dvReyes').onclick = () => { if (!LE.player()) return needPlayer(); el.remove(); HT.checkSeason(LE.db, new Date(new Date().getFullYear() + 1, 0, 6)); LE.save(); showNewHats(refreshDogs); };
    $('dvXmas').onclick = () => { if (!LE.player()) return needPlayer(); el.remove(); HT.checkSeason(LE.db, new Date(new Date().getFullYear(), 11, 1)); LE.save(); showNewHats(refreshDogs); };
    // sweets and clothes: try everything without playing (cards wait for the map, never over an exercise)
    const inGame = () => !!document.querySelector('.screen.game');
    const after = (title) => { if (inGame()) return overlay({ title, sub: 'Lo verás al volver al mapa (nunca en medio de un ejercicio).', primary: 'Vale', onPrimary: () => {} });
      if (redraw) redraw(); if (!document.querySelector('.screen.wardrobe')) showNewHats(); };
    const sweetsBy = (n) => () => { if (!LE.player()) return needPlayer(); el.remove(); RO.add(LE.db, n); LE.save(); after(`+${n} galletas`); };
    $('dvC10').onclick = sweetsBy(10); $('dvC50').onclick = sweetsBy(50);
    $('dvC0').onclick = () => { if (!LE.player()) return needPlayer(); el.remove(); const c = RO.sweets(LE.db); c.n = 0; c.shown = 0; LE.save(); after('Galletas a 0'); };
    $('dvGive').onclick = () => { if (!LE.player()) return needPlayer(); const id = $('dvItem').value; el.remove();
      if (!RO.give(LE.db, id)) return overlay({ title: 'Ya la tiene', sub: 'Quítasela primero si quieres volver a dársela.', primary: 'Vale', onPrimary: () => {} });
      LE.save(); if (inGame()) return after('Prenda dada'); newClothes(id, () => { if (redraw) redraw(); }); };
    $('dvTake').onclick = () => { if (!LE.player()) return needPlayer(); const id = $('dvItem').value; el.remove(); RO.take(LE.db, id);
      const r = RO.state(LE.db); r.sets = r.sets.filter((sid) => RO.setComplete(LE.db, sid)); LE.save(); if (redraw && !inGame()) redraw(); };
    $('dvAll').onclick = () => { el.remove(); RO.setSeeAll(!RO.seeAll); if (redraw && !inGame()) redraw(); };
    $('dvBag').onclick = () => { if (!LE.player()) return needPlayer(); el.remove(); RO.sweets(LE.db).bag = null; RO.welcome(LE.db); LE.save();
      after(RO.sweets(LE.db).bag === 'given' ? 'Bolsa de bienvenida' : 'Sin bolsa: este jugador no tiene ninguna etapa terminada'); };
    $('dvTold').onclick = () => { if (!LE.player()) return needPlayer(); el.remove(); const r = RO.state(LE.db); r.told = []; r.sets = []; LE.save(); after('Avisos repetidos'); };
    el.querySelectorAll('.dvpinok').forEach((b) => (b.onclick = () => { const inp = el.querySelector(`.dvpin[data-id="${b.dataset.id}"]`), v = inp.value.trim();
      if (v && !/^\d{4}$/.test(v)) { inp.classList.add('err'); return; }
      const al = el.querySelector(`.dvalias[data-id="${b.dataset.id}"]`), a = al.value.trim().replace(/\s+/g, ' ');
      if (a && LE.players.list.some((x) => x.name.toLowerCase() === a.toLowerCase())) { al.classList.add('err'); al.value = ''; al.placeholder = 'Sin el nombre real'; return; }   // the name never leaves the tablet
      inp.classList.remove('err'); al.classList.remove('err'); LE.setPin(b.dataset.id, v || null); LE.setTrack(b.dataset.id, { alias: a }); b.textContent = v || a ? 'Guardado ✓' : 'Quitado ✓'; setTimeout(() => (b.textContent = 'Guardar'), 1500); }));
    // backup of every player on this tablet, as a file you can keep (Downloads, Drive, email…)
    $('dvSave').onclick = () => { const b = LE.backup(), d = b.when.slice(0, 10);
      const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify(b, null, 1)], { type: 'application/json' }));
      a.download = `atlas-academy-copia-${d}.json`; document.body.appendChild(a); a.click(); a.remove(); };
    $('dvLoad').onclick = () => $('dvFile').click();
    $('dvFile').onchange = () => { const f = $('dvFile').files[0]; if (!f) return; f.text().then((txt) => {
      let b; try { b = JSON.parse(txt); } catch (e) { b = null; }
      const names = b && b.players && b.players.list ? b.players.list.map((x) => x.name).join(', ') : '';
      el.remove();
      if (!names) return overlay({ title: 'Ese archivo no es una copia', sub: 'Elige un archivo atlas-academy-copia-….json', primary: 'OK', onPrimary: () => {} });
      overlay({ title: 'Cargar esta copia?', sub: `Jugadores: ${names}. Sustituye lo que hay ahora en esta tableta.`, primary: 'No', secondary: 'Cargar',
        onPrimary: () => {}, onSecondary: () => { LE.restore(b); welcome(); } }); }); };
  }
  function devSkip() {                 // answer the current exercise correctly
    if (!G || !document.querySelector('.screen.game')) return;
    if (G.topic && G.ex.kind === 'column') return tComplete();
    if (G.topic && G.ex.kind === 'choice') return tChoose(G.ex.answer);
    if (G.topic && G.ex.kind === 'split') { if (!G.splitDone) { G.cuts = new Set(G.ex.cuts); checkSplit(); } if (G.ex.decide && !G.done) tChoose(G.ex.answer); return; }
    if (G.topic && G.walk) G.walk = G.ex.fig.s.map((_, i) => i);
    if (G.topic && G.fr) { G.fr.v = { top: G.ex.top, bot: G.ex.bot }; return check(); }
    if (G.topic && G.ex.kind === 'free') { if (G.phase === 'pick') tPick(G.ex.answer); G.typed = Array.from(G.ex.answer); return check(); }
    if (G.topic && G.ex.kind === 'sort') { G.ex.words.forEach((x) => { G.place[x.w] = x.bin; }); return checkSort(); }
    if (G.isBonus) { G.rows.forEach((w, r) => w.forEach((c, i) => { G.typed[r * CFG.bonusBoxes + i] = c; })); return check(); }
    G.typed = G.letters.slice(); check();
  }
  // typing #dev / #nino on an open tab does not reload the page by itself: reload so the mode applies
  window.addEventListener('hashchange', () => { if (/^#(dev|nino)$/.test(location.hash) || (!location.hash && (DEV || KID))) location.reload(); });
  if (DEV) {
    const b = document.createElement('button'); b.className = 'devbtn'; b.textContent = 'PRUEBA'; b.setAttribute('aria-label', 'Modo prueba');
    b.onclick = devPanel; document.body.appendChild(b);
  }

  // ---------- boot ----------
  document.addEventListener('contextmenu', (e) => e.preventDefault());
  window.addEventListener('resize', fit);
  LE.loadPlayers(); LE.load(); fit(); welcome();
  window.__atlas = { get G() { return G; }, map, language, welcome, game, levels, tmap, tgame, reto, LE, HT, RO, wardrobe, showNewHats, devSkip, enter, tryOn };   // used by automated tests
})();
