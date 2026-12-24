// Atlas Academy — Català · Muntanya, lluna, col·legi: ny, ll, l·l (ficha D-20261223-ny-ll-ca, nota C-20261223-02 de l'especialista
// educativo, contenido sin cambios). The engine of «Zero, cosí, dotze» («El so S», «Gel i jardí») with other words: one gap of the
// same width, whether it hides ny, ll or l·l, and the word written whole on the free line (one box per letter would give it away).
// Each stage has 8 words of one rule only, so «Tria» mixes with words of the stage before and stage 1 has no «Tria». Stage 4: «Tria»
// with the three, then the same 8 words with no gap (only the Castilian). Final: 10 sentences, 5 bones.
(function () {
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const cap = (w) => w.charAt(0).toUpperCase() + w.slice(1);
  // accents out; the ñ (U+0303) and the ç (U+0327) stay, and the punt volat is not a mark
  const strip = (s) => s.normalize('NFD').replace(/[\u0300-\u0302\u0304-\u0326\u0328-\u036f]/g, '').normalize('NFC');
  const GAPC = '<span class="gq" aria-label="buit"></span>';      // the one gap of fixed width
  const GAP = '<span class="gapw">_____</span>';

  // ---- content of the note, unchanged: [word with the letters of the rule in brackets, Castilian] ----
  const W = {};
  const parse = ([raw, es]) => {
    const i = raw.indexOf('['), j = raw.indexOf(']'), w = raw.replace(/[[\]]/g, '');
    const x = { w, es, pre: raw.slice(0, i), g: raw.slice(i + 1, j), suf: raw.slice(j + 1) };
    W[w] = x; return x;
  };
  const NY = [['a[ny]', 'año'], ['ba[ny]', 'baño'], ['munta[ny]a', 'montaña'], ['pi[ny]a', 'piña'], ['casta[ny]a', 'castaña'], ['ara[ny]a', 'araña'],
    ['ba[ny]era', 'bañera'], ['esta[ny]', 'lago']].map(parse);
  // fixed groups (ficha): A in «Tria», B in «Tot barrejat»; «Escriu-ho» has all 8
  const LL = { A: [['[ll]una', 'luna'], ['[ll]ibre', 'libro'], ['cava[ll]', 'caballo'], ['u[ll]', 'ojo']].map(parse),
    B: [['[ll]et', 'leche'], ['[ll]apis', 'lápiz'], ['caste[ll]', 'castillo'], ['ampo[ll]a', 'botella']].map(parse) };
  const LG = { A: [['co[l·l]egi', 'colegio'], ['pe[l·l]ícula', 'película'], ['i[l·l]usió', 'ilusión'], ['nove[l·l]a', 'novela']].map(parse),
    B: [['exce[l·l]ent', 'excelente'], ['co[l·l]ecció', 'colección'], ['i[l·l]ustració', 'ilustración'], ['a[l·l]èrgia', 'alergia']].map(parse) };
  const MIXED = [['[ll]um', 'luz'], ['ga[ll]', 'gallo'], ['pe[ll]', 'piel'], ['[ll]oro', 'loro'], ['se[ny]or', 'señor'], ['ga[ny]ota', 'mueca'],
    ['inte[l·l]igent', 'inteligente'], ['ca[l·l]igrafia', 'caligrafía']].map(parse);
  // the words of the stage before that go with each stage: in «Tria» and in «Tot barrejat»
  const MIX = { 1: { A: ['any', 'muntanya', 'pinya', 'aranya'], B: ['bany', 'castanya', 'banyera', 'estany'] },
    2: { A: ['cavall', 'castell', 'lluna', 'ampolla'], B: ['ull', 'llibre', 'llet', 'llapis'] } };
  const SENT = [['Aquest ___ faig tercer.', 'any'], ['A la nit surt la ___.', 'lluna'], ['Avui anem al ___ amb l’autobús.', 'col·legi'],
    ['El ___ corre pel prat.', 'cavall'], ['Mirem una ___ al cinema.', 'pel·lícula'], ['Pugem a la ___ amb la família.', 'muntanya'],
    ['M’he llegit un ___ molt divertit.', 'llibre'], ['Tinc molta ___ per anar d’excursió.', 'il·lusió'], ['Sota la pedra hi ha una ___.', 'aranya'],
    ['El rei viu en un ___.', 'castell']];

  // ---- Atlas's tips: the rows of the ficha, in its order; Catalan first and Castilian underneath ----
  const T = {
    es: (w) => `Això és castellà. En català: ${w}.\nEso es castellano.`,
    enye: (w) => `En català no hi ha ñ: aquest so s’escriu ny. ${cap(w)}.\nEn catalán no hay ñ: se escribe ny.`,
    ny: (w) => `Aquest so s’escriu ny: ${w}.\nEste sonido se escribe ny.`,
    llStart: (w) => `Comença amb ll: ${w}.\nEmpieza con ll.`,
    llHere: (w) => `Aquí va ll: ${w}.\nAquí va ll.`,
    lg: (w) => `Aquí sonen dues eles: l·l, amb el punt al mig. ${cap(w)}.\nAquí suenan dos eles.`,
    dot: (w) => `El punt de la l·l va a dalt: ${w}. Fes servir la tecla ·.\nEl punto va arriba.`,
    llOne: (w) => `Aquí és ll, un sol so: ${w}.\nAquí es ll, un solo sonido.`,
    accent: (w) => `Molt bé la l·l! Ara mira l’accent: ${w}.\nLa l·l está bien; mira el acento.`
  };
  const llTip = (x) => (x.pre ? T.llHere : T.llStart)(x.w);
  // «Tria»: the tip by the button he taps (question 2 of the ficha); never «Això és castellà»
  function choiceTip(x, o) {
    if (o === x.g) return null;
    if (x.g === 'ny') return T.ny(x.w);                          // ll, l (and l·l in stage 4)
    if (x.g === 'll') return o === 'l·l' ? T.llOne(x.w) : llTip(x);   // l or ny: by where the gap is
    return T.lg(x.w);                                            // l·l: ll, l or ny
  }
  // writing: what went in the place of the gap
  function writeTip(x, g) {
    if (x.g === 'ny') {
      if (g.indexOf('ñ') >= 0) return T.enye(x.w);
      return ['n', 'ni', 'nn', 'y'].includes(g) ? T.ny(x.w) : null;
    }
    if (x.g === 'll') {
      if (g === 'l') return llTip(x);
      return g === 'l·l' ? T.llOne(x.w) : null;
    }
    if (g === 'll' || g === 'l') return T.lg(x.w);
    return ['l.l', 'l-l', 'l l'].includes(g) ? T.dot(x.w) : null;
  }
  function tip(typed, answer) {
    const x = W[answer], t = String(typed).toLowerCase().normalize('NFC').replace(/\s+/g, ' ').trim();
    if (!x || t === x.w) return null;
    // 1. the Castilian word as it is or without its accent (not with another one: alèrgia is not Castilian)
    if (t === x.es || t === strip(x.es)) return T.es(x.w);
    const p = strip(t), pre = strip(x.pre), suf = strip(x.suf);    // a forgotten accent doesn't hide the tip of the letters
    if (p.length > pre.length + suf.length && p.startsWith(pre) && p.endsWith(suf)) {
      const g = writeTip(x, p.slice(pre.length, p.length - suf.length));
      if (g) return g;
    }
    // last row: the l·l right and the accent wrong (pel·licula, al·lérgia, cal·ligrafía)
    if (x.g === 'l·l' && t.indexOf('l·l') >= 0 && strip(t) === strip(x.w)) return T.accent(x.w);
    return null;
  }

  // ---- the line under «Molt bé!» (question 4, with the change of the especialista: ll = two letters, one sound) ----
  const WHY = { ny: 'Aquest so s’escriu ny.', ll: 'll: dues lletres, un sol so.', 'l·l': 'Dues eles: l·l, amb el punt al mig.' };
  const explain = (x) => `${x.w} · ${WHY[x.g]}`;

  // ---- the cheat sheet: only the rows of the stage; its examples are not words of the level ----
  const ROWS = [['ny', 'un so, dues lletres', 'canya', [0, 1, 3]], ['ll', 'un so, dues lletres; també al principi i al final', 'llop', [1, 2, 3]],
    ['l·l', 'dues eles que sonen separades, amb el punt volat', 'tranquil·la', [2, 3]]];
  const sheet = (stage) => `<table class="chul"><tr><th>lletres</th><th>com és</th><th>exemple</th></tr>${ROWS.filter((r) => r[3].includes(stage)).map(([l, how, ex]) =>
    `<tr class="on"><td>${l}</td><td>${esc(how)}</td><td>${esc(ex)}</td></tr>`).join('')}</table>`;

  // ---- exercises ----
  const gapped = (x) => esc(x.pre) + GAPC + esc(x.suf);
  const whole = (x) => esc(x.pre) + `<b class="vp">${esc(x.g)}</b>` + esc(x.suf);
  const size = (w) => (w.length > 8 ? ' sm' : '');
  // bones by length, with ny, ll and l·l counted as one letter (note): otherwise col·legi would have two more than a word of its sound
  const bones = (x) => window.CONTENT.config.livesFor(x.pre.length + 1 + x.suf.length);
  const CHIP = ['Escriu la paraula', 'Quines lletres hi van?'];
  const OPTIONS = { 1: ['ny', 'll', 'l'], 2: ['l·l', 'll', 'l'], 3: ['ny', 'll', 'l·l'] };
  function wordEx(x, stage, choose, cheat) {
    const show = (h) => `<div class="tword${size(x.w)}">${h}</div><div class="tadj big">${esc(x.es)}</div>`;
    const ex = { id: 'nyll-' + x.w, answerText: x.w, prompt: show(gapped(x)), donePrompt: show(whole(x)), explain: explain(x) };
    if (cheat) Object.assign(ex, { side: sheet(stage), sideCls: choose ? 'cheat essa' : 'cheat essa wfree' });   // writing: up on the right, the keyboard stays free
    if (!choose) return Object.assign(ex, { kind: 'free', answer: x.w, tips: 'canyll', bones: bones(x), chip: CHIP[0] });
    const options = OPTIONS[stage], optHints = {};
    options.forEach((o) => { if (o !== x.g) optHints[o] = choiceTip(x, o); });
    return Object.assign(ex, { kind: 'choice', options, answer: x.g, retoWord: x.w, optHints, chip: CHIP[1] });
  }
  // stage 4, lesson 2: no gap, only the Castilian (question 3)
  function bareEx(x) {
    return { kind: 'free', id: 'nyll-s-' + x.w, answer: x.w, answerText: x.w, tips: 'canyll', bones: bones(x), chip: CHIP[0], explain: explain(x),
      prompt: `<div class="tadj big">${esc(x.es)}</div>`, donePrompt: `<div class="tword${size(x.w)}">${whole(x)}</div><div class="tadj big">${esc(x.es)}</div>` };
  }
  function sentenceEx([s, w]) {
    const x = W[w];
    return { kind: 'free', id: 'nyll-f-' + w, answer: w, answerText: w, tips: 'canyll', chip: CHIP[0], explain: `${s.replace('___', w)} · ${WHY[x.g]}`,
      prompt: `<div class="tsent">${esc(s).replace('___', GAP)}</div><div class="tadj big">${esc(x.es)}</div>`,
      donePrompt: `<div class="tsent">${esc(s).replace('___', `<b class="vp">${esc(w)}</b>`)}</div><div class="tadj big">${esc(x.es)}</div>` };
  }
  // pairs that never go one right after the other when writing (ficha): bany / banyera, col·legi / col·lecció, il·lusió / il·lustració
  const APART = [['bany', 'banyera'], ['col·legi', 'col·lecció'], ['il·lusió', 'il·lustració']];
  const nextTo = (ws) => ws.some((w, i) => i && APART.some(([a, b]) => (ws[i - 1] === a && w === b) || (ws[i - 1] === b && w === a)));
  function ordered(list) {
    let out, n = 0; do out = shuffle(list); while (nextTo(out.map((x) => x.w)) && ++n < 500);
    return out;
  }
  const words = (ws) => ws.map((w) => W[w]);
  function plan(stage, lesson) {
    if (stage === 0) return ordered(NY).map((x) => wordEx(x, 0, false, lesson === 0));
    if (stage === 3) return lesson === 0 ? shuffle(MIXED).map((x) => wordEx(x, 3, true, true)) : shuffle(MIXED).map(bareEx);
    const G = stage === 1 ? LL : LG;
    if (lesson === 0) return shuffle(G.A.concat(words(MIX[stage].A))).map((x) => wordEx(x, stage, true, true));   // «Tria»
    if (lesson === 1) return ordered(G.A.concat(G.B)).map((x) => wordEx(x, stage, false));
    return ordered(G.B.concat(words(MIX[stage].B))).map((x) => wordEx(x, stage, false));
  }

  const STAGE_L = [
    { lessons: ['Escriu-ho', 'Un altre cop'], chip: [CHIP[0], CHIP[0]], lessonDesc: ['Escriu la paraula sencera. Mira la xuleta!', 'Les mateixes paraules, sense xuleta'] },
    { lessons: ['Tria', 'Escriu-ho', 'Tot barrejat'], chip: [CHIP[1], CHIP[0], CHIP[0]], lessonDesc: ['Mira la paraula i tria: ny, ll o l?', 'Escriu la paraula sencera', 'Paraules barrejades. Escriu-les senceres!'] },
    { lessons: ['Tria', 'Escriu-ho', 'Tot barrejat'], chip: [CHIP[1], CHIP[0], CHIP[0]], lessonDesc: ['Mira la paraula i tria: l·l, ll o l?', 'Escriu la paraula sencera', 'Paraules barrejades. Escriu-les senceres!'] },
    { lessons: ['Tria', 'Escriu-ho'], chip: [CHIP[1], CHIP[0]], lessonDesc: ['Mira la paraula i tria: ny, ll o l·l?', 'Ara sense buit: escriu la paraula sencera'] }
  ];
  const NYLL = {
    id: 'ca-nyll', lang: 'ca', title: 'Muntanya, lluna, col·legi: ny, ll, l·l', sub: 'any · lluna · col·legi', color: '#5C940D',
    stages: [{ label: 'ny' }, { label: 'll' }, { label: 'l·l' }, { label: 'Tot barrejat' }],
    lessons: STAGE_L[0].lessons, lessonDesc: STAGE_L[0].lessonDesc, chip: STAGE_L[0].chip, stageLessons: STAGE_L,
    plan,
    final() { return shuffle(SENT).map(sentenceEx); },
    finalName: 'Frases',
    finalDesc: '10 frases. Escriu la paraula que falta. L’Atlas té 5 ossos per a tot el repte.'
  };

  window.LEVEL_TIPS = Object.assign(window.LEVEL_TIPS || {}, { canyll: tip });
  window.LEVELS.ca.push(NYLL);                  // the last one of the Catalan map, after «Zero, cosí, dotze»
  window.CANYLL_TEST = { W, NY, LL, LG, MIXED, SENT, tip, choiceTip, explain, bones, plan, final: NYLL.final };   // for automated tests
})();
