// Atlas Academy — Català · Cap al pol Sud (ficha D-20261219-pol-sud, nota C-20261219-04 de l'especialista educativo,
// contenido sin cambios). Words of the cold with the traps of Catalan spelling (ü, ix, tx, ç, ll) and the plurals that
// change. Engine of «Dies, mesos i estacions»: Tria la bona (buttons) → Escriu (boxes) → Escriu-ho (free line, with 2
// plurals at the end). Final «Molts!»: 10 plurals with the article already written, 5 bones.
(function () {
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const GAP = '<span class="gapw">___</span>';
  const cap = (w) => w.charAt(0).toUpperCase() + w.slice(1);
  const plain = (s) => String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '');

  // ---- content of the note, unchanged: [Catalan, Castilian] ----
  const STAGES = [
    [['pingüí', 'pingüino'], ['foca', 'foca'], ['balena', 'ballena'], ['os polar', 'oso polar'], ['gavina', 'gaviota'], ['gos', 'perro']],
    [['gel', 'hielo'], ['glaç', 'hielo'], ['neu', 'nieve'], ['fred', 'frío'], ['vent', 'viento'], ['tempesta', 'tormenta'], ['mar', 'mar']],
    [['motxilla', 'mochila'], ['bufanda', 'bufanda'], ['guants', 'guantes'], ['gorro', 'gorro'], ['brúixola', 'brújula'], ['mapa', 'mapa'], ['vaixell', 'barco'], ['trineu', 'trineo']]
  ];
  // plurals: [singular with its article, article of the plural, answer, Castilian singular, Castilian plural]
  const PLURALS = [['el pingüí', 'els', 'pingüins', 'pingüino', 'pingüinos'], ['l’os', 'els', 'ossos', 'oso', 'osos'], ['el gos', 'els', 'gossos', 'perro', 'perros'],
    ['el glaç', 'els', 'glaços', 'hielo', 'hielos'], ['el vaixell', 'els', 'vaixells', 'barco', 'barcos'], ['la foca', 'les', 'foques', 'foca', 'focas'],
    ['la balena', 'les', 'balenes', 'ballena', 'ballenas'], ['el trineu', 'els', 'trineus', 'trineo', 'trineos'], ['la gavina', 'les', 'gavines', 'gaviota', 'gaviotas'],
    ['el guant', 'els', 'guants', 'guante', 'guantes']];
  const LESSON3 = [['foques', 'gossos'], ['glaços', 'pingüins'], ['vaixells', 'ossos']];       // the 2 plurals of lesson 3 of each stage
  const ES = {};                                // Catalan → Castilian (the wrong button «gavina» for «foca» says what it means)
  STAGES.flat().forEach(([w, es]) => { ES[w] = es; });
  const singular = (p) => p[0].replace(/^(el|la) |^l’/, '');

  // ---- the wrong buttons of «Tria» (ficha) ----
  const WRONG = {
    'pingüí': ['pingui', 'pinguí'], vaixell: ['vaxell', 'baixell'], motxilla: ['mochilla', 'motxila'], 'brúixola': ['bruixola', 'brúxola'], 'glaç': ['glas', 'glass'],
    foca: ['gavina', 'balena'], mar: ['neu', 'vent'], bufanda: ['guants', 'gorro'], gorro: ['mapa', 'bufanda'], mapa: ['trineu', 'brúixola']   // the same word in both languages
  };
  const wrongs = (w) => WRONG[w] || [ES[w]];    // no mistake in the table: the Castilian word

  // ---- Atlas's tips (table of the note, unchanged), Catalan first and Castilian underneath ----
  const castilian = (a) => `Això és castellà. En català: ${a}.`;
  const SPELL = [                               // [answers, wrong forms, tip]
    [/^pingüins$/, /^pingüíns$/, 'En plural, pingüins ja no porta accent.\nEn plural pierde el acento.'],
    [/^pingüins$/, /^pingü[ií]s$/, 'Pingüí → pingüins: en plural surt una n.\nEn plural aparece una n.'],
    [/^pingü(í|ins)$/, /^pingu[ií]n?s?$/, 'Pingüí porta dièresi: la u sona.\nLa ü se pronuncia.'],
    [/^pingüí$/, /^pingüi$/, 'Pingüí porta accent a la i del final.\nLleva tilde en la i.'],
    [/^vaixells?$/, /^(vaxell|baixell|baxell)s?$/, 'Vaixell: v i ix.\nCon v y con ix.'],
    [/^motxilla$/, /^(mochilla|motxila)$/, 'Motxilla: tx i ll.'],
    [/^brúixola$/, /^(bruixola|brúxola|bruxola)$/, 'Brúixola porta accent a la u i s’escriu amb ix.'],
    [/^(glaç|gel)$/, /^(glas|glass|glac)$/, 'Glaç acaba amb ç.'],
    [/^glaços$/, /^(glaçs|glacos)$/, 'Glaç → glaços: s’hi afegeix -os i la ç es queda.\nSe añade -os y la ç se queda.'],
    [/^(ossos|gossos)$/, /^(osos|gosos)$/, 'Plural amb doble s: ossos, gossos.'],
    [/^(os polar|ossos)$/, /^(ós|óssos|ósos|ós polar)$/, 'Os i ossos s’escriuen sense accent.\nSin tilde.'],   // decisión de desarrollo, a confirmar
    [/^foques$/, /^(focas|foces|focs|focques)$/, 'Foca → foques: la c canvia a qu.\nLa c cambia a qu.'],
    [/^balenes$/, /^balenas$/, 'Balena → balenes: en plural, la -a del final passa a -es.\nEn plural, -a pasa a -es.'],
    [/^gavines$/, /^gavinas$/, 'Gavina → gavines: en plural, la -a del final passa a -es.\nEn plural, -a pasa a -es.']
  ];
  const norm = (s) => String(s).toLowerCase().replace(/'/g, '’').replace(/\s+/g, ' ').trim();
  function tip(typed, answer, ex) {
    let t = norm(typed); const A = norm(answer);
    if (ex && ex.plural) t = t.replace(/^(els|les) /, '');
    if (t === A) return null;
    for (const [right, bad, say] of SPELL) if (right.test(A) && bad.test(t)) return say;
    const es = ex && ex.plural ? [ex.plural[3], ex.plural[4]] : [ES[A]];
    if (es.some((w) => w && plain(w) !== plain(A) && plain(w) === plain(t)) && !(ex && ex.plural && t === singular(ex.plural))) return castilian(A);
    if (ex && ex.plural && t === singular(ex.plural)) return `Ara n’hi ha més d’un${ex.plural[1] === 'les' ? 'a' : ''}: ${ex.plural[1]}…\nEn plural.`;   // decisión de desarrollo, a confirmar
    return null;
  }

  // hielo is gel and also glaç; tempesta is also tempestat: right words, no bone lost, and he writes the other one
  const NEAR = {
    'glaç': { gel: 'Gel també vol dir hielo. Ara escriu l’altra: acaba amb ç.\nTambién es hielo. Escribe la otra.' },
    gel: { 'glaç': 'Glaç també vol dir hielo. Ara escriu l’altra: té tres lletres.\nTambién es hielo. Escribe la otra.' },
    tempesta: { tempestat: 'Tempestat també és correcte. Ara escriu l’altra: acaba en -esta.\nTambién vale. Escribe la otra.' }
  };

  const CHIP = ['Tria la bona', 'Escriu', 'Escriu-ho'];
  function wordEx([w, es], lesson) {
    const ex = { id: 'ps-' + w, answer: w, answerText: w, tips: 'capol', chip: CHIP[lesson], explain: `${w} = ${es}`,
      prompt: `<div class="tadj big">${esc(es)}</div>`, donePrompt: `<div class="tword sm">${esc(w)}</div><div class="tadj">${esc(es)}</div>` };
    if (lesson === 0) {
      const optHints = {};
      wrongs(w).forEach((o) => { const h = tip(o, w, ex) || (ES[o] && (o === ES[o] ? `${cap(o)} és una altra paraula. Mira bé què diu a dalt.\nEs otra palabra. Mira bien lo que pone arriba.` : `${cap(o)} vol dir ${ES[o]}.`)); if (h) optHints[o] = h; });
      return Object.assign(ex, { kind: 'choice', options: shuffle([w].concat(wrongs(w))), optHints });
    }
    if (lesson === 1) return Object.assign(ex, { kind: 'write' });
    return Object.assign(ex, { kind: 'free', typeApos: true, near: NEAR[w] });
  }
  // la foca → les ___ (foca): the Castilian word is always on the screen (ossos are also bones: especialista, 2026-12-19)
  function pluralEx(p, chip) {
    const [one, art, w, es] = p, line = (b) => `<div class="tsent">${esc(one)} → ${art} ${b}</div><div class="tadj">(${esc(es)})</div>`;
    return { kind: 'free', id: 'ps-' + w, plural: p, answer: w, answerText: w, alts: [`${art} ${w}`], typeApos: true, tips: 'capol', chip,
      prompt: line(GAP), donePrompt: line(`<b class="vp">${esc(w)}</b>`), explain: `${one} → ${art} ${w}` };
  }
  function plan(stage, lesson) {
    const out = shuffle(STAGES[stage]).map((x) => wordEx(x, lesson));
    // the plurals go last: they show the singular written, and it would give away the word that is still to come
    return lesson < 2 ? out : out.concat(shuffle(LESSON3[stage]).map((w) => pluralEx(PLURALS.find((p) => p[2] === w), CHIP[2])));
  }

  const POLSUD = {
    id: 'ca-polsud', lang: 'ca', title: 'Cap al pol Sud', sub: 'pingüí · vaixell · glaç', color: '#1971C2',
    stages: [{ label: 'Animals del fred' }, { label: 'El paisatge' }, { label: 'La motxilla de l’exploradora' }],
    lessons: CHIP.slice(), chip: CHIP,
    lessonDesc: ['Mira i tria la que està ben escrita en català', 'Escriu-la en català: una casella per a cada lletra', 'Escriu-la sencera, sense caselles. Al final, dos plurals!'],
    plan,
    final() { return shuffle(PLURALS).map((p) => pluralEx(p, 'Molts!')); },
    finalName: 'Molts!',
    finalDesc: '10 plurals. Escriu la paraula que falta. L’Atlas té 5 ossos per a tot el repte.'
  };

  window.LEVEL_TIPS = Object.assign(window.LEVEL_TIPS || {}, { capol: tip });
  window.LEVELS.ca.push(POLSUD);                // the last one of the Catalan map, after «Quina hora és?»
  window.CAPOL_TEST = { STAGES, PLURALS, LESSON3, NEAR, wrongs, tip, plan, final: POLSUD.final };   // for automated tests
})();
