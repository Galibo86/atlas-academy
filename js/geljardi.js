// Atlas Academy — Català · Gel i jardí: g, j, tg, tj (ficha D-20261219-gel-jardi, nota C-20261219-06 de l'especialista educativo,
// contenido sin cambios). The same steps as «El so S» (essa.js) with other words: one gap of the same width, whether it hides one
// letter or two: Tria (2 buttons and the cheat sheet) → Escriu-ho → Paraules noves (the other 8 words), always on the free line:
// one box per letter would give tg and tj away. Stage 4: plurals. Final: 10 sentences, 5 bones.
(function () {
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const cap = (w) => w.charAt(0).toUpperCase() + w.slice(1);
  const strip = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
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
    { A: [['[g]el', 'hielo'], ['[g]ermà', 'hermano'], ['[g]egant', 'gigante'], ['[g]irafa', 'jirafa'], ['[j]ardí', 'jardín'], ['[j]ugar', 'jugar'], ['[j]oc', 'juego'], ['[j]uliol', 'julio']],
      B: [['[g]ent', 'gente'], ['[g]imnàs', 'gimnasio'], ['[g]enoll', 'rodilla'], ['[g]ener', 'enero'], ['[j]oguina', 'juguete'], ['[j]uny', 'junio'], ['[j]ove', 'joven'], ['[j]aqueta', 'chaqueta']] },
    { A: [['pà[g]ina', 'página'], ['àn[g]el', 'ángel'], ['diumen[g]e', 'domingo'], ['ima[g]inar', 'imaginar'], ['plu[j]a', 'lluvia'], ['taron[j]a', 'naranja'], ['men[j]ar', 'comer'], ['a[j]udar', 'ayudar']],
      B: [['mà[g]ia', 'magia'], ['ener[g]ia', 'energía'], ['a[g]enda', 'agenda'], ['ve[g]etal', 'vegetal'], ['pi[j]ama', 'pijama'], ['pen[j]ar', 'colgar'], ['gran[j]a', 'granja'], ['espon[j]a', 'esponja']] },
    { A: [['me[tg]e', 'médico'], ['forma[tg]e', 'queso'], ['via[tg]e', 'viaje'], ['rello[tg]e', 'reloj'], ['pla[tj]a', 'playa'], ['mi[tj]ó', 'calcetín'], ['via[tj]ar', 'viajar'], ['lle[tj]a', 'fea']],
      B: [['missa[tg]e', 'mensaje'], ['paisa[tg]e', 'paisaje'], ['ima[tg]e', 'imagen'], ['pa[tg]e', 'paje'], ['pi[tj]or', 'peor'], ['corre[tj]a', 'correa'], ['desi[tj]ar', 'desear'], ['mi[tj]anit', 'medianoche']] }
  ].map((s) => ({ A: s.A.map(parse), B: s.B.map(parse) }));
  // stage 4: plurals. one: the singular with its article · art: the article of the plural · es, ess: the Castilian of the singular and of the plural
  const PL_A = [['plu[g]es', 'lluvia', { one: 'la pluja', art: 'les', ess: 'lluvias' }], ['taron[g]es', 'naranja', { one: 'la taronja', art: 'les', ess: 'naranjas' }],
    ['gran[g]es', 'granja', { one: 'la granja', art: 'les', ess: 'granjas' }], ['espon[g]es', 'esponja', { one: 'l’esponja', art: 'les', ess: 'esponjas' }],
    ['pla[tg]es', 'playa', { one: 'la platja', art: 'les', ess: 'playas' }], ['corre[tg]es', 'correa', { one: 'la corretja', art: 'les', ess: 'correas' }]].map(parse);
  const PL_B = [['me[tg]es', 'médico', { one: 'el metge', art: 'els', ess: 'médicos' }], ['via[tg]es', 'viaje', { one: 'el viatge', art: 'els', ess: 'viajes' }],
    ['forma[tg]es', 'queso', { one: 'el formatge', art: 'els', ess: 'quesos' }], ['rello[tg]es', 'reloj', { one: 'el rellotge', art: 'els', ess: 'relojes' }],
    ['missa[tg]es', 'mensaje', { one: 'el missatge', art: 'els', ess: 'mensajes' }], ['pà[g]ines', 'página', { one: 'la pàgina', art: 'les', ess: 'páginas' }]].map(parse);
  const singular = (x) => x.one.replace(/^(el |la |l’)/, '');
  const changes = (x) => !!x.one && PL_A.includes(x);
  const SENT = [['La ___ té el coll molt llarg.', 'girafa'], ['El meu ___ es diu Pau.', 'germà'], ['M’agrada ___ a futbol.', 'jugar'], ['El mes de ___ fa molta calor.', 'juliol'],
    ['Agafa el paraigua, que cau molta ___.', 'pluja'], ['Compro tres ___ per fer suc.', 'taronges'], ['Menjo pa amb ___.', 'formatge'], ['El ___ em mira la gola.', 'metge'],
    ['A l’estiu ens banyem a la ___.', 'platja'], ['Miro l’hora al ___.', 'rellotge']];

  // ---- Atlas's tips (table of the ficha, in its order), Catalan first and Castilian underneath ----
  function tipFor(x, g) {                       // g: what Feli wrote in the place of the gap (g, j, tg, tj)
    const w = x.w, two = x.g.length === 2;
    if (two && g.length === 1) return `Aquí hi ha una t: ${w}.\nAquí hay una t.`;
    if (!two && g.length === 2) return `${cap(w)} no porta t.\nNo lleva t.`;
    if (changes(x)) return two ? `Davant de e, la tj es torna tg: ${w}.\nDelante de e, tj pasa a tg.` : `Davant de e, la j es torna g: ${w}.\nDelante de e, la j pasa a g.`;
    if (x.g === 'g') return `Davant de e, i, gairebé sempre va g: ${w}.\nDelante de e, i, casi siempre va g.`;
    if (x.g === 'tg') return `Davant de e, i, tg: ${w}.\nDelante de e, i va tg.`;
    if (x.g === 'j') return `Davant de a, o, u la g sona com a la paraula gat. Aquí, j: ${w}.\nDelante de a, o, u la g suena como en gato.`;
    return `Davant de a, o, u, tj: ${w}.\nDelante de a, o, u va tj.`;
  }
  // jirafa, granjas and esponjas are Castilian too, but there the rule teaches more (especialista, 2026-12-19)
  const RULE_FIRST = ['jirafa', 'granjas', 'esponjas'];
  function castilian(x, t) {
    if (RULE_FIRST.includes(t) || (x.one && t === singular(x))) return false;
    // without its accent it counts too (medico, jardin), unless the accent is the only difference with the Catalan word (angel, pagina)
    return [x.es, x.ess].some((e) => e && (t === e || (t === strip(e) && strip(e) !== strip(x.w) && !(x.one && strip(x.es) === strip(singular(x))))));
  }
  function tip(typed, answer) {
    const x = W[answer]; let t = String(typed).toLowerCase().normalize('NFC').replace(/\s+/g, ' ').trim();
    if (!x) return null;
    if (x.one) t = t.replace(/^(els|les) /, '');
    if (t === x.w) return null;
    if (castilian(x, t)) return `Això és castellà. En català: ${x.w}.\nEso es castellano. En catalán: ${x.w}.`;
    const p = strip(t), pre = strip(x.pre), suf = strip(x.suf);   // a forgotten accent doesn't hide the tip of the letter
    if (x.one) {
      const one = singular(x);
      if (t === one) return `Ara n’hi ha més d’un${x.art === 'les' ? 'a' : ''}: ${x.art}…\nEn plural.`;       // decisión de desarrollo (the same as «El so S»)
      const asSuf = suf.replace(/es$/, 'as');
      if (p.startsWith(pre) && p.endsWith(asSuf) && /^t?[gj]$/.test(p.slice(pre.length, p.length - asSuf.length))) return one.endsWith('a')
        ? `En plural, la -a del final passa a -es: ${x.w}.\nEn plural, -a pasa a -es.`
        : `El singular és ${one}: només hi afegim una s. ${cap(x.w)}.\nEl singular es ${one}: solo se añade una s.`;
    }
    if (p.length <= pre.length + suf.length || !p.startsWith(pre) || !p.endsWith(suf)) return null;
    const g = p.slice(pre.length, p.length - suf.length);
    return /^t?[gj]$/.test(g) && g !== x.g ? tipFor(x, g) : null;
  }

  // ---- the line under «Molt bé!» ----
  function why(x) {
    if (x.one) return `${cap(x.one)}, ${x.art} ${x.w}: ${!changes(x) ? 'no canvia' : x.g === 'tg' ? 'la tj es torna tg' : 'la j es torna g'}.`;
    return { g: 'Davant de e, i, gairebé sempre va g.', j: 'Davant de a, o, u, j.', tg: 'Davant de e, i, tg.', tj: 'Davant de a, o, u, tj.' }[x.g];
  }

  // ---- the cheat sheet (only in «Tria»); its examples are not words of the level ----
  const ROWS = [['g', 'davant de e, i (gairebé sempre)', 'gelat', [0, 1]], ['j', 'davant de a, o, u', 'jaguar', [0, 1]],
    ['tg', 'davant de e, i', 'garatge', [2]], ['tj', 'davant de a, o, u', 'trepitjar', [2]]];
  const sheet = (stage) => `<table class="chul"><tr><th>lletres</th><th>quan</th><th>exemple</th></tr>${ROWS.map(([l, when, ex, on]) =>
    `<tr class="${on.includes(stage) ? 'on' : ''}"><td>${l}</td><td>${esc(when)}</td><td>${esc(ex)}</td></tr>`).join('')}</table>`;

  // ---- exercises ----
  const gapped = (x) => esc(x.pre) + GAPC + esc(x.suf);
  const whole = (x) => esc(x.pre) + `<b class="vp">${esc(x.g)}</b>` + esc(x.suf);
  const size = (w) => (w.length > 8 ? ' sm' : '');
  // bones by length, with tg and tj counted as one letter: otherwise they would tell the answer
  const bones = (x) => window.CONTENT.config.livesFor(x.pre.length + 1 + x.suf.length);
  const CHIP = ['Quines lletres hi van?', 'Escriu la paraula', 'Escriu la paraula'], CHIP_PL = 'Escriu el plural';
  function wordEx(x, stage, choose) {
    const show = (h) => `<div class="tword${size(x.w)}">${h}</div><div class="tadj big">${esc(x.es)}</div>`;
    const ex = { id: 'gj-' + x.w, answerText: x.w, prompt: show(gapped(x)), donePrompt: show(whole(x)), explain: `${x.w} · ${why(x)}` };
    if (!choose) return Object.assign(ex, { kind: 'free', answer: x.w, tips: 'cagel', bones: bones(x), chip: CHIP[1] });
    const options = stage === 2 ? ['tg', 'tj'] : ['g', 'j'], optHints = {};
    options.forEach((o) => { if (o !== x.g) optHints[o] = tipFor(x, o); });
    return Object.assign(ex, { kind: 'choice', options, answer: x.g, retoWord: x.w, optHints, side: sheet(stage), sideCls: 'cheat essa', chip: CHIP[0] });
  }
  function pluralEx(x) {
    const line = (b) => `<div class="tsent">${esc(x.one)} → ${x.art} ${b}</div><div class="tadj big">${esc(x.es)}</div>`;
    return { kind: 'free', id: 'gj-' + x.w, answer: x.w, answerText: x.w, alts: [`${x.art} ${x.w}`], tips: 'cagel', bones: bones(x), chip: CHIP_PL,
      prompt: line(GAP), donePrompt: line(whole(x)), explain: why(x) };
  }
  function sentenceEx([s, w]) {
    const x = W[w];
    return { kind: 'free', id: 'gj-f-' + w, answer: w, answerText: w, tips: 'cagel', chip: CHIP[1], explain: `${s.replace('___', w)} · ${why(x)}`,
      prompt: `<div class="tsent">${esc(s).replace('___', GAP)}</div><div class="tword sm">${gapped(x)}</div>`,
      donePrompt: `<div class="tsent">${esc(s).replace('___', `<b class="vp">${esc(w)}</b>`)}</div><div class="tword sm">${whole(x)}</div>` };
  }
  // viatge and viatjar: one right after the other in «Tria» (only the vowel behind changes), never together when he writes them
  function ordered(list, together) {
    const pair = list.filter((x) => x.w === 'viatge' || x.w === 'viatjar');
    if (pair.length < 2) return shuffle(list);
    if (together) return shuffle(list.filter((x) => !pair.includes(x)).concat([shuffle(pair)])).flat();
    let out; do out = shuffle(list); while (Math.abs(out.indexOf(pair[0]) - out.indexOf(pair[1])) === 1);
    return out;
  }
  function plan(stage, lesson) {
    if (stage < 3) return ordered(STAGES[stage][lesson === 2 ? 'B' : 'A'], lesson === 0).map((x) => wordEx(x, stage, lesson === 0));
    if (lesson < 2) return shuffle(lesson ? PL_B : PL_A).map(pluralEx);
    const always = [W.metges, W['pàgines']], rest = shuffle(PL_B.filter((x) => !always.includes(x))).slice(0, 2);   // these two always: it doesn't always change
    return shuffle(shuffle(PL_A).slice(0, 4).concat(always, rest)).map(pluralEx);
  }

  const LW = (what) => ({ lessons: ['Tria', 'Escriu-ho', 'Paraules noves'], chip: CHIP,
    lessonDesc: [`Mira la paraula i tria: ${what}?`, 'Escriu la paraula sencera', 'Vuit paraules noves. Escriu-les senceres!'] });
  const LPL = { lessons: ['Canvien', 'No canvien', 'Tot barrejat'], chip: [CHIP_PL, CHIP_PL, CHIP_PL],
    lessonDesc: ['N’hi ha més d’un: escriu el plural', 'Més plurals: aquestes lletres no canvien', 'Vuit plurals barrejats'] };
  const STAGE_L = [LW('g o j'), LW('g o j'), LW('tg o tj'), LPL];
  const GEL = {
    id: 'ca-gel', lang: 'ca', title: 'Gel i jardí: g, j, tg, tj', sub: 'girafa · jardí · platja', color: '#2B8A3E',
    stages: [{ label: 'Al principi: g o j' }, { label: 'Al mig: g o j' }, { label: 'tg o tj' }, { label: 'Un i molts' }],
    lessons: STAGE_L[0].lessons, lessonDesc: STAGE_L[0].lessonDesc, chip: CHIP, stageLessons: STAGE_L,
    plan,
    final() { return shuffle(SENT).map(sentenceEx); },
    finalName: 'Frases',
    finalDesc: '10 frases. Escriu la paraula que falta. L’Atlas té 5 ossos per a tot el repte.'
  };

  window.LEVEL_TIPS = Object.assign(window.LEVEL_TIPS || {}, { cagel: tip });
  window.LEVELS.ca.push(GEL);                   // the last one of the Catalan map, after «El so S» and «Cap al pol Sud»
  window.CAGEL_TEST = { W, STAGES, PL_A, PL_B, SENT, tip, tipFor, why, bones, plan, final: GEL.final };   // for automated tests
})();
