// Atlas Academy — Français · «Il y a un chat» (ficha D-20261220-fr-il-y-a, nota C-20261220-02 del especialista educativo,
// contenido sin cambios; OK educativo 2026-12-21). Level 6 of French, right after «J’aime, je n’aime pas».
// un / une, des and the plural, il y a, il n’y a pas de, sur / sous / dans. Découvre (buttons) → Écris → Sans aide, always
// on the free line (boxes would give away un / une, the -s and the three pieces of il y a), 5 bones for everything written.
// Stages 2 and 5 have two lessons. The beginning already on the screen (il y a ___): written again, it is rubbed out (no bone).
(function () {
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
  const bare = (s) => String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const GAP = '<span class="gapw">___</span>';
  const BONES = 5, BONUS = 2;

  // ---- the nouns: French gender, the definite article shown as support, and the Castilian (gender, singular, plural) ----
  const N = {
    chat: ['m', 'le chat', 'gato', 'm', 'gatos'], vélo: ['m', 'le vélo', 'bici', 'f', 'bicis'], ballon: ['m', 'le ballon', 'pelota', 'f', 'pelotas'],
    oiseau: ['m', 'l’oiseau', 'pájaro', 'm', 'pájaros'], avion: ['m', 'l’avion', 'avión', 'm', 'aviones'], pomme: ['f', 'la pomme', 'manzana', 'f', 'manzanas'],
    souris: ['f', 'la souris', 'ratón', 'm', 'ratones'], voiture: ['f', 'la voiture', 'coche', 'm', 'coches'], trousse: ['f', 'la trousse', 'estuche', 'm', 'estuches'],
    école: ['f', 'l’école', 'colegio', 'm', 'colegios'], livre: ['m', 'le livre', 'libro', 'm', 'libros'], crayon: ['m', 'le crayon', 'lápiz', 'm', 'lápices'],
    gâteau: ['m', 'le gâteau', 'pastel', 'm', 'pasteles'], chien: ['m', 'le chien', 'perro', 'm', 'perros'], vache: ['f', 'la vache', 'vaca', 'f', 'vacas'],
    lapin: ['m', 'le lapin', 'conejo', 'm', 'conejos'], table: ['f', 'la table', 'mesa', 'f', 'mesas']
  };
  const PLURAL = { chats: 'chat', livres: 'livre', crayons: 'crayon', ballons: 'ballon', pommes: 'pomme', voitures: 'voiture', avions: 'avion',
    oiseaux: 'oiseau', gâteaux: 'gâteau', souris: 'souris', chiens: 'chien', vaches: 'vache', lapins: 'lapin' };
  const sing = (w) => (N[w] ? w : PLURAL[w] || null);

  // ---- content of the note, unchanged ----
  const S1 = [['un gato', 'un chat'], ['una bici', 'un vélo'], ['una pelota', 'un ballon'], ['un pájaro', 'un oiseau'], ['un avión', 'un avion'],
    ['una manzana', 'une pomme'], ['un ratón', 'une souris'], ['un coche', 'une voiture'], ['un estuche', 'une trousse'], ['un colegio', 'une école']];
  const S2 = [['un chat', 'des chats'], ['un livre', 'des livres'], ['un crayon', 'des crayons'], ['un ballon', 'des ballons'], ['une pomme', 'des pommes'],
    ['une voiture', 'des voitures'], ['un avion', 'des avions'], ['un oiseau', 'des oiseaux'], ['un gâteau', 'des gâteaux'], ['une souris', 'des souris']];
  const S3 = [['hay un gato', 'il y a un chat'], ['hay una manzana', 'il y a une pomme'], ['hay un pastel', 'il y a un gâteau'], ['hay dos perros', 'il y a deux chiens'],
    ['hay tres libros', 'il y a trois livres'], ['hay cinco coches', 'il y a cinq voitures'], ['hay vacas', 'il y a des vaches'], ['hay aviones', 'il y a des avions']];
  const S4 = [['no hay leche', 'il n’y a pas de lait'], ['no hay pan', 'il n’y a pas de pain'], ['no hay queso', 'il n’y a pas de fromage'], ['no hay helado', 'il n’y a pas de glace'],
    ['no hay patatas fritas', 'il n’y a pas de frites'], ['no hay autobús', 'il n’y a pas de bus'], ['no hay agua', 'il n’y a pas d’eau'], ['no hay colegio', 'il n’y a pas d’école']];
  const S5 = [['Il y a une pomme ___ la table.', 'encima de', 'sur'], ['Il y a un chien ___ la table.', 'debajo de', 'sous'], ['Il y a un crayon ___ la trousse.', 'dentro de', 'dans'],
    ['Il y a un chat ___ la voiture.', 'debajo de', 'sous'], ['Il y a un stylo ___ le livre.', 'encima de', 'sur'], ['Il y a un poisson ___ l’eau.', 'dentro de', 'dans'],
    ['Il y a une souris ___ le chapeau.', 'debajo de', 'sous'], ['Il y a un bébé ___ la voiture.', 'dentro de', 'dans']];
  const FINAL = [['una bici', 'un vélo'], ['un ratón', 'une souris'], ['un gâteau →', 'des gâteaux'], ['hay un pájaro', 'il y a un oiseau'], ['hay manzanas', 'il y a des pommes'],
    ['hay cuatro conejos', 'il y a quatre lapins'], ['no hay leche', 'il n’y a pas de lait'], ['no hay agua', 'il n’y a pas d’eau'],
    ['hay un gato debajo de la mesa', 'il y a un chat sous la table'], ['hay un lápiz dentro del estuche', 'il y a un crayon dans la trousse']];
  // right too, not the one taught: no bone lost, he writes the other one (question 1, specialist 2026-12-21)
  const ALSO = { 'un vélo': ['une bicyclette'], 'une voiture': ['une auto'], 'un ballon': ['une balle'], 'il n’y a pas de glace': ['il n’y a pas de glaces'],
    'il n’y a pas de fromage': ['il n’y a pas de fromages'], 'il n’y a pas d’école': ['il n’y a pas d’écoles'], 'il n’y a pas de bus': ['il n’y a pas d’autobus'] };
  // buttons of «Découvre» (ficha): stages 3 and 4, the right one first (they are shuffled)
  const B3 = { 'il y a un chat': ['ilya un chat', 'il y a une chat'], 'il y a une pomme': ['il a une pomme', 'il y a un pomme'], 'il y a un gâteau': ['y a un gâteau', 'il y a une gâteau'],
    'il y a deux chiens': ['il y a deux chien', 'il a deux chiens'], 'il y a trois livres': ['il y a trois livre', 'ilya trois livres'], 'il y a cinq voitures': ['il y a cinq voiture', 'il a cinq voitures'],
    'il y a des vaches': ['il y a vaches', 'il y a des vache'], 'il y a des avions': ['il y a avions', 'il y a des avion'],
    'il n’y a pas de lait': ['il n’y a pas du lait', 'il y a pas de lait'], 'il n’y a pas de pain': ['il n’y a pas pain', 'il n’y a de pain'],
    'il n’y a pas de fromage': ['il n’y a pas du fromage', 'il y a pas de fromage'], 'il n’y a pas de glace': ['il n’y a pas glace', 'il n’y a de glace'],
    'il n’y a pas de frites': ['il n’y a pas des frites', 'il y a pas de frites'], 'il n’y a pas de bus': ['il n’y a pas bus', 'il n’y a de bus'],
    'il n’y a pas d’eau': ['il n’y a pas de eau', 'il n’y a pas de l’eau'], 'il n’y a pas d’école': ['il n’y a pas de école', 'il n’y a pas de l’école'] };
  function b2(one, many) {                                             // stage 2: des chats · des chat · un chats
    const [art, n] = one.split(' '), s = many.split(' ')[1];
    if (/x$/.test(s)) return [many, `des ${n}s`, `des ${n}`];
    if (n === 'souris') return [many, 'des sourises', 'des souri'];
    return [many, `des ${n}`, `${art} ${s}`];
  }

  // ---- Atlas's tips (table of the ficha, unchanged), French first and Castilian underneath ----
  // Read from left to right, the first mistake decides: il y a, then pas de, then un / une / des, then the noun, then the place
  const norm = (s) => String(s).toLowerCase().replace(/'/g, '’').replace(/\s+/g, ' ').trim();
  const PLACE = {
    'sur|sous': 'Sur, c’est en haut. Sous, c’est en bas.\nSur, encima. Sous, debajo.',
    dans: 'Dans : à l’intérieur.\nDans, dentro.',
    spell: 'Dans : d au début, s à la fin.',
    long: 'Avec un nom après : sur, sous, dans.\nSi detrás va un nombre, la corta.'
  };
  function placeTip(tw, aw, noun) {                                    // tw: what he wrote where the place goes; aw: sur, sous or dans
    if (tw === aw) return null;
    const m = /^(sur|sous|dans) (de la|de l’|de|du|d’)( |$)/.exec(tw + ' ');
    if (m) return `${cap(m[1])} ${noun || 'la table'}, sans de.\nEn francés, solo ${m[1]}.`;
    if (/^(dessus|dessous|dedans)\b/.test(tw)) return PLACE.long;
    if (aw === 'dans' && /^(sans|dan|dant|dens)\b/.test(tw)) return PLACE.spell;
    if ((aw === 'sur' && /^sous\b/.test(tw)) || (aw === 'sous' && /^sur\b/.test(tw))) return PLACE['sur|sous'];
    if ((aw === 'dans' && /^(sur|sous|en)\b/.test(tw)) || (aw !== 'dans' && /^dans\b/.test(tw))) return PLACE.dans;
    return null;
  }
  function nounTip(tn, an, art) {                                      // tn: the noun he wrote; an: the right one (singular or plural)
    if (!tn || tn === an) return null;
    const s = sing(an), plural = s !== an || art === 'des' || /^(deux|trois|quatre|cinq)$/.test(art);
    if (s === 'souris' && /^(sourises|souri)$/.test(tn)) return 'Une souris, des souris : toujours avec s.\nYa acaba en s: no cambia.';
    // accents first when they are the only difference up to there (vélo, école, gâteau)
    let k = 0; while (k < tn.length && k < an.length && tn[k] === an[k]) k++;
    if (k < an.length && k < tn.length && bare(tn[k]) === bare(an[k]) && tn[k] !== an[k]) {
      if (/gâteau/.test(an)) return 'Gâteau : â avec un petit chapeau.\nLleva acento circunflejo.';
      const w = an.replace(/[sx]$/, '');
      return `${cap(plural ? sing(an) : w)} : é.`;
    }
    if (plural && /x$/.test(an) && (tn === s || tn === s + 's')) return `${cap(s)} → ${an} : avec un x.\nAquí el plural va con x.`;
    if (plural && /s$/.test(an) && tn === s) return `Plusieurs → -s : ${art === 'des' ? 'des' : art} ${an}.\nLa s no suena, pero se escribe.`;
    if (/pomme/.test(an) && /^pomes?$/.test(tn)) return 'Pomme : deux m.';
    if (/fromage/.test(an) && /^fromaje/.test(tn)) return 'Fromage : avec un g.';
    return null;
  }
  function articleTip(t, a, isThere) {                                 // t, a: «un vélo», «des chats», «deux chiens»… (without il y a)
    const ta = t.split(' '), aa = a.split(' '), art = aa[0], noun = aa.slice(1).join(' '), s = sing(noun.split(' ')[0]);
    let tArt = ta[0], rest = ta.slice(1);
    if (/^l’/.test(tArt)) { rest = [tArt.slice(2)].concat(rest); tArt = 'l’'; }
    const tNoun = rest.join(' '), n = s && N[s];
    const many = art === 'des';
    if (tArt === 'una' || tArt === 'uno') return 'En français : un ou une.';
    if (['le', 'la', 'l’'].includes(tArt) && (art === 'un' || art === 'une')) {
      const def = n ? n[1] : `le ${s}`, esArt = n && n[3] === 'f' ? ['una', 'la'] : ['un', 'el'];
      return `${cap(art)} ${s} : ${esArt[0]} ${n ? n[2] : ''}. ${cap(def)} : ${esArt[1]} ${n ? n[2] : ''}.`.replace(/ +/g, ' ').replace(/ \./g, '.');
    }
    if (tArt === 'les' && many) { const esPl = n ? n[4] : noun, f = n && n[3] === 'f'; return `Des ${noun} : ${f ? 'unas' : 'unos'} ${esPl}. Les ${noun} : ${f ? 'las' : 'los'} ${esPl}.`; }
    if (many && (tArt === 'un' || tArt === 'une')) return 'Plusieurs → des.';
    if ((art === 'un' || art === 'une') && (tArt === 'un' || tArt === 'une') && tArt !== art && n) {
      if (/^l’/.test(n[1])) return n[0] === 'f' ? `${cap(s)}, c’est féminin : une ${s}.\nCon l’ no se ve el género: apréndelo con un o une.` : `${cap(s)}, c’est masculin : un ${s}.\nCon l’ no se ve el género: apréndelo con un o une.`;
      if (n[0] === n[3]) return `${cap(n[1])} → ${art} ${s}.\nApréndela siempre con un o une.`;
      return `${cap(n[1])} → ${art} ${s}.\n${cap(n[2])} es ${n[3] === 'm' ? 'masculino' : 'femenino'}; ${s}, ${n[0] === 'm' ? 'masculino' : 'femenino'}.`;
    }
    // no article: «chat», «il y a chat», «chats», «il y a vaches»
    const noArt = (bare(tArt) === bare(s || '') || bare(tArt) === bare(noun.split(' ')[0]) || sing(tArt));
    if (noArt && !['un', 'une', 'des', 'deux', 'trois', 'quatre', 'cinq'].includes(tArt)) {
      if (many) return isThere ? `Il y a des ${noun}.\nEn castellano no hace falta; en francés, sí: des.` : 'Plusieurs → des.';
      if (art === 'un' || art === 'une') return `Toujours avec un ou une : ${a}.`;
    }
    if (tArt !== art) return null;
    return nounTip(tNoun.split(' ')[0], noun.split(' ')[0], art);
  }
  function tip(typed, answer, x) {
    let t = norm(typed), a = norm(answer);
    if (x && x.pre) { t = x.pre + ' ' + t; a = x.full; }
    if (t === a || (ALSO[a] && ALSO[a].includes(t))) return null;
    if (x && x.place) return placeTip(t, a, x.noun);
    // 1 · il y a
    const neg = /^il n’y a pas /.test(a), there = neg || /^il y a /.test(a);
    if (there) {
      if (/^il y à( |$)/.test(t)) return 'A sans accent : il y a.';
      if (/^(il ya|ilya|il i a|ilia|il y a)\b/.test(t) && !/^il y a\b/.test(t)) return 'Trois mots : il y a.\nSon tres palabras.';
      if (/^(y a|hay)\b/.test(t)) return 'Il y a : avec il.';
      if (neg && /^il n’a pas\b/.test(t)) return 'Il n’a pas : no tiene. Il n’y a pas : no hay.';
      if (!neg && /^il a\b/.test(t)) return 'Il a : él tiene. Il y a : hay.';
      if (neg && /^il ne y a\b/.test(t)) return 'Ne + y → n’y.\nDelante de y, ne pierde la e.';
      if (neg && !/^il n’y a pas\b/.test(t) && /^il (n’)?y a\b/.test(t)) return 'Deux morceaux : il n’y a pas.\nLa negación va en dos trozos.';
      if (!neg && /^il n’y a pas\b/.test(t)) return null;
      const head = neg ? 'il n’y a pas ' : 'il y a ';
      if (!t.startsWith(head)) return null;
      t = t.slice(head.length); a = a.slice(head.length);
    }
    // 2 · pas de / pas d’
    if (neg) {
      const noun = a.replace(/^(de |d’)/, ''), vowel = /^d’/.test(a);
      if (vowel && (t === 'de ' + noun || t === 'de l’' + noun || t === 'de la ' + noun || t === 'de le ' + noun)) return `Devant une voyelle : d’. Pas d’${noun}.\nDelante de vocal: d’.`;
      if (/^(du|le|la|les|un|une|des|de la|de l’|l’)( |$)/.test(t) || /^(du|l’)/.test(t) || (t === noun) || (!vowel && /^d’/.test(t))) {
        return vowel ? `Devant une voyelle : d’. Pas d’${noun}.\nDelante de vocal: d’.` : `Après pas : de. Pas de ${noun}.\nDespués de pas, solo de.`;
      }
      const tn = t.replace(/^(de |d’)/, '');
      return nounTip(tn, noun, 'de');
    }
    // 3 · un / une / des and 4 · the noun, then 5 · the place (the two sentences of the final)
    const pm = /^(.+?) (sur|sous|dans) (.+)$/.exec(a);
    const aNp = pm ? pm[1] : a, tm = pm ? /^(.+?) (sur|sous|dans|dessus|dessous|dedans|sans|dan|en)( .+|$)/.exec(t) : null;
    const tNp = tm ? tm[1] : t;
    const r = articleTip(tNp, aNp, there);
    if (r || !pm) return r;
    if (tNp !== aNp) return null;
    const tPlace = t.slice(tNp.length + 1), aPlace = pm[2], aRest = pm[3];
    const p = placeTip(tPlace, aPlace, aRest);
    if (p) return p;
    if (tPlace.startsWith(aPlace + ' ')) {
      const tr = tPlace.slice(aPlace.length + 1);
      if (/^la /.test(aRest) && tr === aRest.replace(/^la /, 'le ')) return `C’est la : ${aRest}.\nEn francés es femenino.`;
    }
    return null;
  }
  // right too: «C’est juste aussi ! Ici : …» (no bone lost, he writes the one of the lesson)
  function near(s, x) {
    let t = norm(s); const a = x && x.pre ? x.full : norm(x.answerText || x.answer);
    if (x && x.pre) t = x.pre + ' ' + t;
    return ALSO[a] && ALSO[a].includes(t) ? `C’est juste aussi ! Ici : ${a}.` : null;
  }

  // ---- exercises ----
  const esLine = (es, more) => `<div class="tword sm">${esc(es)}</div>${more || ''}`;
  const hints = (opts, answer, x) => { const h = {}; opts.forEach((o) => { if (o !== answer) { const s = tip(o, answer, x); if (s) h[o] = s; } }); return h; };
  const free = (o) => Object.assign({ kind: 'free', tips: 'frilya', typeApos: true, bones: BONES }, o, { answerText: o.answerText || o.answer });
  // stage 1
  function s1(it, lesson, chip) {
    const [es, fr] = it, n = fr.split(' ')[1], art = fr.split(' ')[0];
    if (lesson === 0) {
      const line = (b) => `<div class="tsent">${b} ${esc(n)}</div><div class="tadj big">${esc(es)}</div>`, other = art === 'un' ? 'une' : 'un';
      return { kind: 'choice', id: 'ily1-' + fr, prompt: line(GAP), donePrompt: line(`<b class="vp">${art}</b>`), options: ['un', 'une'], answer: art, retoWord: fr,
        optHints: { [other]: tip(`${other} ${n}`, fr) }, explain: `${es} → ${fr}`, chip };
    }
    const support = lesson === 1 ? `<div class="tadj">${esc(N[n][1])}</div>` : '';
    return free({ id: 'ily1-' + fr, prompt: esLine(es, support), answer: fr, explain: `${es} → ${fr}`, chip });
  }
  // stage 2
  function s2(it, lesson, chip) {
    const [one, many] = it, line = (b) => `<div class="tsent">${esc(one)} → ${b}</div>`;
    const e = { id: 'ily2-' + many, prompt: line(GAP), donePrompt: line(`<b class="vp">${esc(many)}</b>`), answer: many, explain: `${one} → ${many}`, chip };
    if (lesson > 0) return free(e);
    const opts = b2(one, many);
    return Object.assign(e, { kind: 'choice', options: shuffle(opts), optHints: hints(opts, many) });
  }
  // stages 3 and 4: pre = the beginning already on the screen in «Écris»
  function s34(it, stage, lesson, chip) {
    const [es, fr] = it, pre = stage === 2 ? 'il y a' : 'il n’y a pas';
    const e = { id: `ily${stage + 1}-` + fr, prompt: esLine(es), answer: fr, explain: `${es} → ${fr}`, chip };
    if (lesson === 0) { const opts = [fr].concat(B3[fr]); return Object.assign(e, { kind: 'choice', options: shuffle(opts), optHints: hints(opts, fr) }); }
    if (lesson === 2) return free(e);
    const rest = fr.slice(pre.length + 1), line = (b) => `<div class="tsent">${esc(pre)} ${b}</div><div class="tadj big">${esc(es)}</div>`;
    return free(Object.assign(e, { prompt: line(GAP), donePrompt: line(`<b class="vp">${esc(rest)}</b>`), answer: rest, answerText: rest, pre, full: fr, extra: pre,
      extraSay: `« ${cap(pre)} », c’est déjà écrit.\nYa está puesto.` }));
  }
  // stage 5
  function s5(it, lesson, chip) {
    const [s, es, w] = it, noun = s.split('___ ')[1].replace(/\.$/, '');
    const line = (b) => `<div class="tsent">${esc(s).replace('___', b)}</div><div class="tadj big">${esc(es)}</div>`;
    const e = { id: 'ily5-' + s, prompt: line(GAP), donePrompt: line(`<b class="vp">${w}</b>`), answer: w, place: true, noun, explain: s.replace('___', w), chip, tips: 'frilya' };
    if (lesson > 0) return free(e);
    const opts = ['sur', 'sous', 'dans'];
    return Object.assign(e, { kind: 'choice', options: opts, optHints: hints(opts, w, e) });
  }
  function fin(it) {
    const [es, fr] = it, arrow = /→$/.test(es);
    const prompt = arrow ? `<div class="tsent">${esc(es)} ${GAP}</div>` : esLine(es);
    const e = { id: 'ilyf-' + fr, prompt, answer: fr, explain: `${es.replace(/ →$/, '')} → ${fr}`, chip: 'Étape finale' };
    if (arrow) e.donePrompt = `<div class="tsent">${esc(es)} <b class="vp">${esc(fr)}</b></div>`;
    return free(e);
  }
  // the hardest form of an item of an earlier stage (Bonus · révision)
  function hardest(stage, it, chip) {
    if (stage === 0) return s1(it, 2, chip);
    if (stage === 1) return s2(it, 1, chip);
    return s34(it, stage, 2, chip);
  }
  const DATA = [S1, S2, S3, S4, S5];
  // stage 2: des souris, des oiseaux and des gâteaux in both lessons, spread out (never two of them together)
  function spread(list) {
    const odd = (it) => /(souris|oiseaux|gâteaux)$/.test(it[1]);
    let out, tries = 0;
    do { out = shuffle(list); tries += 1; } while (tries < 200 && out.some((it, i) => i && odd(it) && odd(out[i - 1])));
    return out;
  }
  const CHIPS = [['Choisis : un ou une ?', 'Écris le mot avec un ou une', 'Écris de mémoire'], ['Choisis le pluriel', 'Écris le pluriel'],
    ['Choisis la phrase', 'Écris la fin de la phrase', 'Écris toute la phrase'], ['Choisis la phrase', 'Écris la fin de la phrase', 'Écris toute la phrase'],
    ['Choisis le mot', 'Écris le mot qui manque']];
  function plan(stage, lesson) {
    const chip = CHIPS[stage][lesson];
    let ex;
    if (stage === 0) ex = shuffle(S1).map((it) => s1(it, lesson, chip));
    else if (stage === 1) ex = spread(S2).map((it) => s2(it, lesson, chip));
    else if (stage < 4) ex = shuffle(DATA[stage]).map((it) => s34(it, stage, lesson, chip));
    else ex = shuffle(S5).map((it) => s5(it, lesson, chip));
    if (stage > 0) {
      const pool = shuffle([].concat(...DATA.slice(0, Math.min(stage, 4)).map((d, s) => d.map((it) => [s, it])))).slice(0, BONUS);
      ex = ex.concat(pool.map(([s, it]) => hardest(s, it, 'Bonus · révision')));
    }
    return ex;
  }
  const L3 = { lessons: ['Découvre', 'Écris', 'Sans aide'], chip: null, lessonDesc: null };
  const SL = [
    { lessons: ['Découvre', 'Écris', 'Sans aide'], chip: CHIPS[0], lessonDesc: ['Choisis : un ou une ?', 'Écris le mot avec un ou une', 'Écris de mémoire : un ou une ?'] },
    { lessons: ['Découvre', 'Écris'], chip: CHIPS[1], lessonDesc: ['Choisis le bon pluriel', 'Écris des et le pluriel'] },
    { lessons: L3.lessons, chip: CHIPS[2], lessonDesc: ['Choisis la bonne phrase', 'Il y a… est déjà écrit : écris la fin', 'Écris toute la phrase de mémoire'] },
    { lessons: L3.lessons, chip: CHIPS[3], lessonDesc: ['Choisis la bonne phrase', 'Il n’y a pas… est déjà écrit : écris la fin', 'Écris toute la phrase de mémoire'] },
    { lessons: ['Découvre', 'Écris'], chip: CHIPS[4], lessonDesc: ['Choisis : sur, sous ou dans ?', 'Écris le mot qui manque'] }
  ];
  const ILYA = {
    id: 'fr-ilya', lang: 'fr', title: 'Il y a un chat', sub: 'un chat · des chats · sous la table', color: '#0E9F8E',
    stages: [{ label: 'un ou une' }, { label: 'des' }, { label: 'il y a…' }, { label: 'il n’y a pas de…' }, { label: 'sur, sous, dans' }],
    lessons: SL[0].lessons, chip: SL[0].chip, lessonDesc: SL[0].lessonDesc, stageLessons: SL,
    plan,
    final() { return shuffle(FINAL).map(fin); },
    finalDesc: '10 mots et phrases de toutes les étapes. Atlas a 5 os pour tout le défi.'
  };

  window.LEVEL_TIPS = Object.assign(window.LEVEL_TIPS || {}, { frilya: tip });
  window.LEVEL_NEAR = Object.assign(window.LEVEL_NEAR || {}, { frilya: near });
  const fr = window.LEVELS.fr, at = fr.findIndex((l) => l.id === 'fr-jaime');   // on the French map, right after «J’aime, je n’aime pas»
  fr.splice(at >= 0 ? at + 1 : fr.length, 0, ILYA);
  window.FRILYA_TEST = { S1, S2, S3, S4, S5, FINAL, ALSO, B3, b2, tip, near, plan, final: ILYA.final };   // for automated tests
})();
