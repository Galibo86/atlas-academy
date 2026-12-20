// Atlas Academy — Català · El so S: s, ss, c, ç (ficha D-20261218-essa-ca, nota C-20261218-01 de l'especialista educativo,
// contenido sin cambios). The gapped word of «Letras que suenan igual» (one gap of the same width, whether it hides one
// letter or two) with its Castilian: Tria (2 buttons and the cheat sheet) → Escriu-ho → Paraules noves (the other 8 words),
// always on the free line: one box per letter would give ss away. Stage 4: plurals. Final: 10 sentences, 5 bones.
(function () {
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const cap = (w) => w.charAt(0).toUpperCase() + w.slice(1);
  const GAPC = '<span class="gq" aria-label="buit"></span>';      // the one gap of fixed width
  const GAP = '<span class="gapw">_____</span>';

  // ---- content of the note, unchanged: [word with the letters of the rule in brackets, Castilian] ----
  const W = {};
  const parse = ([raw, es, more]) => {
    const i = raw.indexOf('['), j = raw.indexOf(']'), w = raw.replace(/[[\]]/g, '');
    const x = Object.assign({ w, es, pre: raw.slice(0, i), g: raw.slice(i + 1, j), suf: raw.slice(j + 1) }, more);
    W[w] = x; return x;
  };
  // fixed groups (ficha): A in lessons 1 and 2, B in lesson 3, so that all 16 words of a stage are written
  const STAGES = [
    { A: [['[s]ol', 'sol'], ['[s]opa', 'sopa'], ['per[s]ona', 'persona'], ['pen[s]ar', 'pensar'], ['cla[ss]e', 'clase'], ['ta[ss]a', 'taza'], ['pi[ss]arra', 'pizarra'], ['mi[ss]atge', 'mensaje']],
      B: [['[s]abata', 'zapato'], ['[s]etmana', 'semana'], ['[s]ucre', 'azúcar'], ['can[s]at', 'cansado'], ['bo[ss]a', 'bolsa'], ['profe[ss]ora', 'profesora'], ['ca[ss]ola', 'cazuela'], ['di[ss]abte', 'sábado']] },
    { A: [['ca[s]a', 'casa'], ['ro[s]a', 'rosa'], ['cami[s]a', 'camisa'], ['mu[s]eu', 'museo'], ['go[ss]a', 'perra'], ['ro[ss]a', 'rubia'], ['pa[ss]ar', 'pasar'], ['di[ss]et', 'diecisiete']],
      B: [['co[s]a', 'cosa'], ['ti[s]ores', 'tijeras'], ['vi[s]ita', 'visita'], ['prince[s]a', 'princesa'], ['ma[ss]a', 'demasiado'], ['mo[ss]egar', 'morder'], ['po[ss]ible', 'posible'], ['a[ss]egut', 'sentado']] },
    { A: [['[c]el', 'cielo'], ['[c]inc', 'cinco'], ['[c]irera', 'cereza'], ['bi[c]icleta', 'bicicleta'], ['pla[ç]a', 'plaza', { z: 'plaza' }], ['pe[ç]a', 'pieza', { z: 'pieza' }], ['bra[ç]', 'brazo', { z: 'brazo' }], ['feli[ç]', 'feliz', { z: 'feliz' }]],
      B: [['[c]ent', 'cien'], ['[c]eba', 'cebolla'], ['[c]inema', 'cine'], ['[c]istella', 'cesta'], ['for[ç]a', 'fuerza', { z: 'fuerza' }], ['comen[ç]ar', 'empezar', { z: 'comenzar' }], ['lla[ç]', 'lazo', { z: 'lazo' }], ['dol[ç]', 'dulce']] }
  ].map((s) => ({ A: s.A.map(parse), B: s.B.map(parse) }));
  // stage 4: plurals. one: the singular with its article · art: the article of the plural · es: the Castilian of the singular
  const PL_A = [['pla[c]es', 'plaza', { one: 'la plaça', art: 'les', z: 'plazas' }], ['pe[c]es', 'pieza', { one: 'la peça', art: 'les', z: 'piezas' }], ['for[c]es', 'fuerza', { one: 'la força', art: 'les', z: 'fuerzas' }],
    ['bra[ç]os', 'brazo', { one: 'el braç', art: 'els', z: 'brazos' }], ['lla[ç]os', 'lazo', { one: 'el llaç', art: 'els', z: 'lazos' }], ['dol[ç]os', 'dulce', { one: 'el dolç', art: 'els' }]].map(parse);
  const PL_B = [['go[ss]os', 'perro', { one: 'el gos', art: 'els' }], ['na[ss]os', 'nariz', { one: 'el nas', art: 'els' }], ['pa[ss]os', 'paso', { one: 'el pas', art: 'els' }],
    ['tro[ss]os', 'trozo', { one: 'el tros', art: 'els' }], ['pi[s]os', 'piso', { one: 'el pis', art: 'els' }], ['me[s]os', 'mes', { one: 'el mes', art: 'els' }]].map(parse);
  const singular = (x) => x.one.replace(/^(el|la) /, '');
  const SENT = [['Atlas és un gos molt ___.', 'feliç'], ['Fem la festa a la ___ del poble.', 'plaça'], ['La mestra escriu a la ___.', 'pissarra'], ['Feli posa ___ a la llet.', 'sucre'],
    ['Avui no plou i el ___ és blau.', 'cel'], ['La ___ és una flor del jardí.', 'rosa'], ['Avui porto una ___ blanca.', 'camisa'], ['Al parc hi ha dos ___ que corren.', 'gossos'],
    ['Tinc ___ llapis de colors.', 'cinc'], ['Bec la llet en una ___.', 'tassa']];

  // where the letters of the rule are: ini (sol) · cons (persona) · voc (casa, classe) · end (braç)
  const VOWEL = /[aeiou]/;
  const place = (x) => (!x.pre ? 'ini' : !x.suf ? 'end' : VOWEL.test(x.pre.slice(-1)) ? 'voc' : 'cons');

  // ---- Atlas's tips (tables of the note and of the ficha, unchanged), Catalan first and Castilian underneath ----
  const learn = (w, g) => `${cap(w)} s’escriu amb ${g}. Aquesta s’ha de recordar!\nVa con ${g}. ¡Esta hay que recordarla!`;
  const dolc = 'Dolç s’escriu amb ç. Aquesta s’ha de recordar!\nVa con ç.';
  const inCastilian = (x) => `En castellà, ${x.z}; en català, ${x.w}, amb ç.\nEn castellano va con z; en catalán, con ç.`;
  function tipFor(x, g) {                       // g: what Feli wrote in the place of the gap (s, ss, c, ç, z)
    const w = x.w;
    if (x.g === 'ss') return g === 's' ? `Entre vocals, una sola s sona suau, com a la paraula casa. Aquí sona forta: ${w}.\nEntre vocales, una sola s suena suave. Aquí suena fuerte: ss.` : learn(w, 'ss');
    if (x.g === 's') {
      if (g !== 'ss') return learn(w, 's');
      if (place(x) === 'ini') return `Cap paraula comença amb ss: ${w}.\nNinguna palabra empieza por ss.`;
      if (place(x) === 'cons') return `La ss va entre vocals. Aquí, després de la ${x.pre.slice(-1)}, només una s: ${w}.\nLa ss va entre vocales.`;
      return `Aquí la s sona suau, com una abella: ${w}. Només una s.\nAquí la s suena suave, como una abeja: una sola s.`;
    }
    if (g === 's' || g === 'ss') return `Sona igual, però ${w} s’escriu amb ${x.g}. Aquesta s’ha de recordar!\nSuena igual, pero va con ${x.g}. ¡Esta hay que recordarla!`;
    if (x.g === 'c') {
      if (g === 'ç') return `Davant de e, i no escrivim mai ç: ${w}.\nDelante de e, i nunca va ç: se escribe c.`;
      return x.one ? `En castellà, ${x.z}; en català, ${w}: davant de e, la ç es torna c.\nDelante de e, la ç pasa a c.` : learn(w, 'c');
    }
    if (g === 'c') return x.suf ? `Davant de a, o, u la c sona K, com a la paraula casa. Per al so S, aquí posem ç: ${w}.\nDelante de a, o, u la c suena K.`
      : `Al final, la c sona K, com a la paraula sac. Aquí, ç: ${w}.\nAl final la c suena K.`;
    return x.z ? inCastilian(x) : dolc;
  }
  const ROSA = 'Rosa és la flor o el color. Rossa, amb ss, vol dir rubia.\nRosa es la flor o el color. Rossa, con ss, quiere decir rubia.';
  function tip(typed, answer) {
    const x = W[answer]; let t = String(typed).toLowerCase().normalize('NFC').replace(/\s+/g, ' ').trim();
    if (!x) return null;
    if (x.one) t = t.replace(/^(els|les) /, '');
    if (t === x.w) return null;
    if (/^ross?a$/.test(t) && /^ross?a$/.test(x.w)) return ROSA;
    if (x.one) {
      const one = singular(x);
      if (x.g === 'c' && t === x.pre + 'zas') return tipFor(x, 'z');            // plazas
      if (x.g === 'c' && t.startsWith(x.pre) && /^(s|ss|c|ç)as$/.test(t.slice(x.pre.length))) return `En català, el plural de ${one} acaba en -es: ${x.w}.\nEn catalán, el plural de ${one} acaba en -es.`;
      if (t === one) return `Ara n’hi ha més d’un${x.art === 'les' ? 'a' : ''}: ${x.art}…\nEn plural.`;       // decisión de desarrollo (the same as «Cap al pol Sud»)
      if (x.g === 'ç' && t === one + 's') return `${cap(one)} → ${x.w}: s’hi afegeix -os i la ç es queda.\nSe añade -os y la ç se queda.`;   // braçs: the same
    }
    if (x.z && t === x.z) return x.g === 'c' ? tipFor(x, 'z') : inCastilian(x);  // the whole Castilian word: fuerza, lazo, piezas
    if (x.w === 'sabata' && /^[zcç]apat[ao]$/.test(t)) return tipFor(x, 'z');    // zapata (table of the note)
    if (t.length < x.pre.length + x.suf.length || !t.startsWith(x.pre) || !t.endsWith(x.suf)) return null;
    const g = t.slice(x.pre.length, t.length - x.suf.length);
    return ['s', 'ss', 'c', 'ç', 'z'].includes(g) && g !== x.g ? tipFor(x, g) : null;
  }

  // ---- the line under «Molt bé!»: what the letter does, true for every word of the level ----
  function why(x) {
    const p = place(x);
    if (x.g === 'ss') return 'Entre vocals, ss sona forta.';
    if (x.g === 's') return p === 'ini' ? 'Al principi, una sola s.' : p === 'cons' ? 'Després de consonant, una sola s.' : 'Entre vocals, una s sona suau.';
    if (x.g === 'c') return 'Davant de e, i, la c sona S.';
    return p === 'end' ? 'Al final, la ç sona S.' : 'Davant de a, o, u, la ç sona S.';
  }

  // ---- the cheat sheet (only in «Tria»): how each letter sounds; its examples are not words of the level ----
  const ROWS = [['s', 'al principi o després de consonant, forta', 'sal, dansa', [0]], ['ss', 'entre vocals, forta', 'pressa', [0, 1]], ['s', 'entre vocals, suau', 'posar', [0, 1]],
    ['c', 'davant de e, i, sona S', 'cera', [2]], ['ç', 'davant de a, o, u, o al final, sona S', 'balança, març', [2]]];
  const sheet = (stage) => `<table class="chul"><tr><th>lletra</th><th>com sona</th><th>exemple</th></tr>${ROWS.map(([l, how, ex, on]) =>
    `<tr class="${on.includes(stage) ? 'on' : ''}"><td>${l}</td><td>${esc(how)}</td><td>${esc(ex)}</td></tr>`).join('')}</table>`;

  // ---- exercises ----
  const gapped = (x) => esc(x.pre) + GAPC + esc(x.suf);
  const whole = (x) => esc(x.pre) + `<b class="vp">${esc(x.g)}</b>` + esc(x.suf);
  const size = (w) => (w.length > 8 ? ' sm' : '');
  // bones by length, with ss counted as one letter: otherwise rossa would have more bones than rosa and tell the answer
  const bones = (x) => window.CONTENT.config.livesFor(x.w.replace('ss', 's').length);
  const CHIP = ['Quines lletres hi van?', 'Escriu la paraula', 'Escriu la paraula'], CHIP_PL = 'Escriu el plural';
  function wordEx(x, stage, choose) {
    const show = (h) => `<div class="tword${size(x.w)}">${h}</div><div class="tadj big">${esc(x.es)}</div>`;
    const ex = { id: 'es-' + x.w, answerText: x.w, prompt: show(gapped(x)), donePrompt: show(whole(x)), explain: `${x.w} · ${why(x)}` };
    if (!choose) return Object.assign(ex, { kind: 'free', answer: x.w, tips: 'caessa', bones: bones(x), chip: CHIP[1] });
    const options = stage === 2 ? ['c', 'ç'] : ['s', 'ss'], optHints = {};
    options.forEach((o) => { if (o !== x.g) optHints[o] = tip(x.pre + o + x.suf, x.w); });
    return Object.assign(ex, { kind: 'choice', options, answer: x.g, retoWord: x.w, optHints, side: sheet(stage), sideCls: 'cheat essa', chip: CHIP[0] });
  }
  function pluralEx(x) {
    const line = (b) => `<div class="tsent">${esc(x.one)} → ${x.art} ${b}</div><div class="tadj big">${esc(x.es)}</div>`;
    return { kind: 'free', id: 'es-' + x.w, answer: x.w, answerText: x.w, alts: [`${x.art} ${x.w}`], tips: 'caessa', bones: bones(x), chip: CHIP_PL,
      prompt: line(GAP), donePrompt: line(whole(x)), explain: `${x.one} → ${x.art} ${x.w} · ${why(x)}` };
  }
  function sentenceEx([s, w]) {
    const x = W[w];
    return { kind: 'free', id: 'es-f-' + w, answer: w, answerText: w, tips: 'caessa', chip: CHIP[1], explain: `${s.replace('___', w)} · ${why(x)}`,
      prompt: `<div class="tsent">${esc(s).replace('___', GAP)}</div><div class="tword sm">${gapped(x)}</div>`,
      donePrompt: `<div class="tsent">${esc(s).replace('___', `<b class="vp">${esc(w)}</b>`)}</div><div class="tword sm">${whole(x)}</div>` };
  }
  // rosa and rossa: one right after the other in «Tria» (only the Castilian changes), never together when he writes them
  function ordered(list, together) {
    const pair = list.filter((x) => /^ross?a$/.test(x.w));
    if (pair.length < 2) return shuffle(list);
    if (together) return shuffle(list.filter((x) => !pair.includes(x)).concat([shuffle(pair)])).flat();
    let out; do out = shuffle(list); while (Math.abs(out.indexOf(pair[0]) - out.indexOf(pair[1])) === 1);
    return out;
  }
  function plan(stage, lesson) {
    if (stage < 3) return ordered(STAGES[stage][lesson === 2 ? 'B' : 'A'], lesson === 0).map((x) => wordEx(x, stage, lesson === 0));
    if (lesson < 2) return shuffle(lesson ? PL_B : PL_A).map(pluralEx);
    const soft = PL_B.filter((x) => x.g === 's'), strong = PL_B.filter((x) => x.g === 'ss');   // pisos and mesos always
    return shuffle(shuffle(PL_A).slice(0, 4).concat(soft, shuffle(strong).slice(0, 2))).map(pluralEx);
  }

  const LW = (what) => ({ lessons: ['Tria', 'Escriu-ho', 'Paraules noves'], chip: CHIP,
    lessonDesc: [`Mira la paraula i tria: ${what}?`, 'Escriu la paraula sencera', 'Vuit paraules noves. Escriu-les senceres!'] });
  const LPL = { lessons: ['Places i braços', 'Gossos i pisos', 'Tot barrejat'], chip: [CHIP_PL, CHIP_PL, CHIP_PL],
    lessonDesc: ['N’hi ha més d’un: escriu el plural', 'Més plurals: s o ss?', 'Vuit plurals barrejats'] };
  const STAGE_L = [LW('s o ss'), LW('s o ss'), LW('c o ç'), LPL];
  const ESSA = {
    id: 'ca-essa', lang: 'ca', title: 'El so S: s, ss, c, ç', sub: 'classe · casa · plaça', color: '#C2255C',
    stages: [{ label: 's o ss' }, { label: 'Entre vocals: s o ss?' }, { label: 'c o ç' }, { label: 'Un i molts' }],
    lessons: STAGE_L[0].lessons, lessonDesc: STAGE_L[0].lessonDesc, chip: CHIP, stageLessons: STAGE_L,
    plan,
    final() { return shuffle(SENT).map(sentenceEx); },
    finalName: 'Frases',
    finalDesc: '10 frases. Escriu la paraula que falta. L’Atlas té 5 ossos per a tot el repte.'
  };

  window.LEVEL_TIPS = Object.assign(window.LEVEL_TIPS || {}, { caessa: tip });
  // on the Catalan map, right after «Quina hora és?» («Cap al pol Sud» goes behind it: its ficha)
  const ca = window.LEVELS.ca, at = ca.findIndex((l) => l.id === 'ca-hora');
  ca.splice(at >= 0 ? at + 1 : ca.length, 0, ESSA);
  window.CAESSA_TEST = { W, STAGES, PL_A, PL_B, SENT, tip, why, bones, plan, final: ESSA.final };   // for automated tests
})();
