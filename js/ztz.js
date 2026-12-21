// Atlas Academy — Català · Zero, cosí, dotze: z, s, tz (ficha D-20261221-z-tz-ca, nota C-20261221-01 de l'especialista educativo,
// contenido sin cambios). The engine of «El so S» and «Gel i jardí» with other words: one gap of the same width, whether it hides
// one letter or two, and the word written whole on the free line (one box per letter would give tz away). Here each stage has 8
// words of one letter only, so «Tria» always mixes with words of stage 1, and stage 1 has no «Tria». Stage 4: the numbers 0, 11–17
// from the figure. Final: 10 sentences, 5 bones.
(function () {
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const cap = (w) => w.charAt(0).toUpperCase() + w.slice(1);
  const strip = (s) => s.normalize('NFD').replace(/[\u0300-\u0326\u0328-\u036f]/g, '').normalize('NFC');   // accents out, the ç stays
  const GAPC = '<span class="gq" aria-label="buit"></span>';      // the one gap of fixed width
  const GAP = '<span class="gapw">_____</span>';

  // ---- content of the note, unchanged: [word with the letters of the rule in brackets, Castilian] ----
  const W = {};
  const parse = ([raw, es, more]) => {
    const i = raw.indexOf('['), j = raw.indexOf(']'), w = raw.replace(/[[\]]/g, '');
    const x = Object.assign({ w, es, pre: raw.slice(0, i), g: raw.slice(i + 1, j), suf: raw.slice(j + 1) }, more);
    W[w] = x; return x;
  };
  const Z = [['[z]ero', 'cero'], ['[z]ebra', 'cebra'], ['on[z]e', 'once'], ['quin[z]e', 'quince'], ['cator[z]e', 'catorce'], ['esmor[z]ar', 'desayunar'],
    ['pin[z]ell', 'pincel'], ['sen[z]ill', 'sencillo']].map(parse);
  // fixed groups (ficha): A in «Tria», B in «Tot barrejat»; «Escriu-ho» has all 8
  const S = { A: [['co[s]í', 'primo'], ['mú[s]ica', 'música'], ['de[s]embre', 'diciembre'], ['po[s]ar', 'poner']].map(parse),
    B: [['co[s]ir', 'coser'], ['bru[s]a', 'blusa'], ['pè[s]ol', 'guisante'], ['ga[s]olina', 'gasolina']].map(parse) };
  const TZ = { A: [['do[tz]e', 'doce'], ['tre[tz]e', 'trece'], ['do[tz]ena', 'docena'], ['hori[tz]ó', 'horizonte']].map(parse),
    B: [['se[tz]e', 'dieciséis'], ['maga[tz]em', 'almacén'], ['organi[tz]ar', 'organizar'], ['utili[tz]ar', 'utilizar']].map(parse) };
  parse(['di[ss]et', 'diecisiete']);
  // the words of stage 1 that go with each stage
  const MIX = { s: { A: ['zero', 'onze', 'esmorzar', 'pinzell'], B: ['zebra', 'quinze', 'catorze', 'senzill'] },
    tz: ['zero', 'onze', 'quinze', 'catorze'] };
  const NUMS = [[0, 'zero'], [11, 'onze'], [12, 'dotze'], [13, 'tretze'], [14, 'catorze'], [15, 'quinze'], [16, 'setze'], [17, 'disset']];
  const SENT = [['Al zoo hi ha una ___ amb ratlles.', 'zebra'], ['A l’hora d’___ menjo una poma.', 'esmorzar'], ['Pinto el cel amb un ___ blau.', 'pinzell'],
    ['Una ___ són dotze ous.', 'dotzena'], ['El meu ___ és fill de la meva tia.', 'cosí'], ['Al mes de ___ fa fred.', 'desembre'],
    ['El sol s’amaga a l’___.', 'horitzó'], ['L’any té ___ mesos.', 'dotze'], ['Escolto ___ amb els auriculars.', 'música'],
    ['Si tens deu i en treus deu, et queda ___.', 'zero']];

  // ---- Atlas's tips: the 10 rows of the ficha (question 2, OK of the especialista), Catalan first and Castilian underneath ----
  const GRAPH = ['z', 's', 'ss', 'c', 'ç', 'tz', 'ts', 'dz', 't'];   // what can go in the gap and still get the tip of its letter
  const NOT = ['onze', 'quinze', 'catorze'];
  function tipFor(x, g) {                       // g: what Feli wrote (or tapped) in the place of the gap
    const w = x.w, next = strip(x.suf.charAt(0));
    if (x.g === 'ss') return g === 's' ? `Entre vocals, una sola s sona suau, com a la paraula casa. Aquí sona forta: ${w}.\nEntre vocales, una sola s suena suave. Aquí suena fuerte: ss.` : null;
    if (g.indexOf('ç') >= 0 && (next === 'e' || next === 'i')) return `La ç no va mai davant de e, i. Aquí: ${w}.\nLa ç nunca va delante de e, i.`;
    if (x.g === 'z') {
      if (g === 'c' || g === 'ç') return `Aquest so suau s’escriu amb z: ${w}.\nSuena como una abeja, zzz: z.`;
      if (g === 's' || g === 'ss') return `Sona suau, com una abella. Al principi o darrere de consonant: z. ${cap(w)}.\nAl principio o detrás de consonante: z.`;
      if (g.indexOf('t') >= 0) return `${cap(w)} no porta t.\n${NOT.includes(w) ? 'No lleva t: onze, quinze, catorze.' : 'No lleva t.'}`;
      return null;
    }
    if (x.g === 's') return g === 'ss' ? `Sona suau: una sola s. ${cap(w)}.\nSuena suave: una sola s.` : `Entre vocals, aquest so suau s’escriu gairebé sempre amb una s: ${w}.\nEntre vocales, una s.`;
    if (g === 'ts') return `Sona suau: tz. ${cap(w)}.\nSuave: tz.`;
    return g.indexOf('t') < 0 ? `Aquí hi ha una t: ${w}.\nSuena dz: tz.` : null;
  }
  function tip(typed, answer) {
    const x = W[answer], t = String(typed).toLowerCase().normalize('NFC').replace(/\s+/g, ' ').trim();
    if (!x || t === x.w) return null;
    // the Castilian word, also without its accent (almacen), unless it is the Catalan word too (musica, gasolina)
    if (t === x.es || (t === strip(x.es) && strip(x.es) !== strip(x.w))) return `Això és castellà. En català: ${x.w}.\nEso es castellano. En catalán: ${x.w}.`;
    const p = strip(t), pre = strip(x.pre), suf = strip(x.suf);   // a forgotten accent doesn't hide the tip of the letter
    if (p.length <= pre.length + suf.length || !p.startsWith(pre) || !p.endsWith(suf)) return null;
    const g = p.slice(pre.length, p.length - suf.length);
    return GRAPH.includes(g) && g !== x.g ? tipFor(x, g) : null;
  }

  // ---- the line under «Molt bé!» ----
  const why = (x) => ({ z: 'Al principi o darrere de consonant: z.', s: 'Entre vocals, una sola s.', tz: 'Sona dz: tz.' }[x.g]);
  const explain = (x) => (why(x) ? `${x.w} · ${why(x)}` : x.w);    // disset: no line (ficha)

  // ---- the cheat sheet: only the rows of the stage; its examples are not words of the level ----
  const ROWS = [['z', 'suau, al principi o darrere de consonant', 'bronze', [0, 1, 2]], ['s', 'suau, entre vocals', 'rosa', [1]], ['tz', 'sona dz', 'atzar', [2]]];
  const sheet = (stage) => `<table class="chul"><tr><th>lletres</th><th>com sona i on va</th><th>exemple</th></tr>${ROWS.filter((r) => r[3].includes(stage)).map(([l, how, ex]) =>
    `<tr class="on"><td>${l}</td><td>${esc(how)}</td><td>${esc(ex)}</td></tr>`).join('')}</table>`;

  // ---- exercises ----
  const gapped = (x) => esc(x.pre) + GAPC + esc(x.suf);
  const whole = (x) => esc(x.pre) + `<b class="vp">${esc(x.g)}</b>` + esc(x.suf);
  const size = (w) => (w.length > 8 ? ' sm' : '');
  // bones by length, with tz (and ss) counted as one letter: otherwise dotze would have more bones than onze
  const bones = (x) => window.CONTENT.config.livesFor(x.pre.length + 1 + x.suf.length);
  const CHIP = ['Escriu la paraula', 'Quina lletra hi va?', 'Escriu el número'];
  function wordEx(x, stage, choose, cheat) {
    const show = (h) => `<div class="tword${size(x.w)}">${h}</div><div class="tadj big">${esc(x.es)}</div>`;
    const ex = { id: 'ztz-' + x.w, answerText: x.w, prompt: show(gapped(x)), donePrompt: show(whole(x)), explain: explain(x) };
    if (cheat) Object.assign(ex, { side: sheet(stage), sideCls: choose ? 'cheat essa' : 'cheat essa wfree' });   // writing: up on the right, the keyboard stays free
    if (!choose) return Object.assign(ex, { kind: 'free', answer: x.w, tips: 'caztz', bones: bones(x), chip: CHIP[0] });
    const options = stage === 1 ? ['z', 's'] : ['z', 'tz'], optHints = {};
    options.forEach((o) => { if (o !== x.g) optHints[o] = tipFor(x, o); });
    return Object.assign(ex, { kind: 'choice', options, answer: x.g, retoWord: x.w, optHints, chip: CHIP[1] });
  }
  function numberEx([n, w]) {
    const x = W[w];
    return { kind: 'free', id: 'ztz-n-' + n, answer: w, answerText: w, tips: 'caztz', bones: bones(x), chip: CHIP[2], explain: explain(x),
      prompt: `<div class="tsent"><b class="cnum big">${n}</b></div>` };
  }
  function sentenceEx([s, w]) {
    const x = W[w];
    return { kind: 'free', id: 'ztz-f-' + w, answer: w, answerText: w, tips: 'caztz', chip: CHIP[0], explain: `${s.replace('___', w)} · ${why(x)}`,
      prompt: `<div class="tsent">${esc(s).replace('___', GAP)}</div><div class="tword sm">${gapped(x)}</div>`,
      donePrompt: `<div class="tsent">${esc(s).replace('___', `<b class="vp">${esc(w)}</b>`)}</div><div class="tword sm">${whole(x)}</div>` };
  }
  // pairs that never go one right after the other (cosí / cosir in «Escriu-ho»; onze / dotze, quinze / setze in «Tot barrejat» and the numbers)
  const APART = [['cosí', 'cosir'], ['onze', 'dotze'], ['quinze', 'setze']];
  const nextTo = (ws) => ws.some((w, i) => i && APART.some(([a, b]) => (ws[i - 1] === a && w === b) || (ws[i - 1] === b && w === a)));
  function ordered(list, key) {
    let out, n = 0; do out = shuffle(list); while (nextTo(out.map(key)) && ++n < 500);
    return out;
  }
  const word = (x) => x.w;
  const words = (ws) => ws.map((w) => W[w]);
  function plan(stage, lesson) {
    if (stage === 0) return shuffle(Z).map((x) => wordEx(x, 0, false, lesson === 0));
    if (stage === 3) return ordered(NUMS, (n) => n[1]).map(numberEx);
    const G = stage === 1 ? S : TZ, mixA = words(stage === 1 ? MIX.s.A : MIX.tz), mixB = words(stage === 1 ? MIX.s.B : MIX.tz);
    if (lesson === 0) return shuffle(G.A.concat(mixA)).map((x) => wordEx(x, stage, true, true));   // «Tria»: here onze / dotze may go together
    if (lesson === 1) return ordered(G.A.concat(G.B), word).map((x) => wordEx(x, stage, false));
    return ordered(G.B.concat(mixB), word).map((x) => wordEx(x, stage, false));
  }

  const STAGE_L = [
    { lessons: ['Escriu-ho', 'Un altre cop'], chip: [CHIP[0], CHIP[0]], lessonDesc: ['Escriu la paraula sencera. Mira la xuleta!', 'Les mateixes paraules, sense xuleta'] },
    { lessons: ['Tria', 'Escriu-ho', 'Tot barrejat'], chip: [CHIP[1], CHIP[0], CHIP[0]], lessonDesc: ['Mira la paraula i tria: z o s?', 'Escriu la paraula sencera', 'Paraules barrejades. Escriu-les senceres!'] },
    { lessons: ['Tria', 'Escriu-ho', 'Tot barrejat'], chip: [CHIP[1], CHIP[0], CHIP[0]], lessonDesc: ['Mira la paraula i tria: z o tz?', 'Escriu la paraula sencera', 'Paraules barrejades. Escriu-les senceres!'] },
    { lessons: ['Els números'], chip: [CHIP[2]], lessonDesc: ['Mira el número i escriu-lo en lletres'] }
  ];
  const ZTZ = {
    id: 'ca-ztz', lang: 'ca', title: 'Zero, cosí, dotze: z, s, tz', sub: 'zero · cosí · dotze', color: '#1971C2',
    stages: [{ label: 'La z' }, { label: 'Entre vocals: s' }, { label: 'tz' }, { label: 'Els números' }],
    lessons: STAGE_L[0].lessons, lessonDesc: STAGE_L[0].lessonDesc, chip: STAGE_L[0].chip, stageLessons: STAGE_L,
    plan,
    final() { return shuffle(SENT).map(sentenceEx); },
    finalName: 'Frases',
    finalDesc: '10 frases. Escriu la paraula que falta. L’Atlas té 5 ossos per a tot el repte.'
  };

  window.LEVEL_TIPS = Object.assign(window.LEVEL_TIPS || {}, { caztz: tip });
  window.LEVELS.ca.push(ZTZ);                   // the last one of the Catalan map, after «Gel i jardí»
  window.CAZTZ_TEST = { W, Z, S, TZ, NUMS, SENT, GRAPH, tip, tipFor, why, bones, plan, final: ZTZ.final };   // for automated tests
})();
