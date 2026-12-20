// Atlas Academy — Castellano · «¿Cómo es?» (ficha D-20261219-como-es, nota C-20261219-03 del especialista educativo,
// contenido sin cambios). Adjectives to say what a character is like, with their accents and agreeing with the character.
// Engine of the other topics: Elige (buttons) → Con ayuda (boxes) → Sin ayuda. Stage 1 always has boxes and stage 3 always
// shows the first letter: the definition and the opposite alone would also fit other words (cobarde for miedoso).
// Final «Mi ficha de lectura»: 10 sentences in a free line, with the bank of words on the left (the used ones crossed out).
(function () {
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
  const bare = (s) => s.replace(/[áàä]/g, 'a').replace(/[éèë]/g, 'e').replace(/[íìï]/g, 'i').replace(/[óòö]/g, 'o').replace(/[úùü]/g, 'u');   // the ñ stays
  const GAP = '<span class="gapw">___</span>';

  // ---- content of the note, unchanged ----
  const DEF = { valiente: 'no tiene miedo', divertido: 'te hace reír', 'gruñón': 'protesta por todo', despistado: 'se olvida de las cosas', 'simpático': 'es agradable con todos',
    'tímido': 'le da vergüenza hablar', generoso: 'comparte sus cosas', curioso: 'quiere saberlo todo', travieso: 'hace trastadas', miedoso: 'tiene miedo de muchas cosas' };
  const WORDS = Object.keys(DEF);
  const FEM = [['divertido', 'divertida'], ['gruñón', 'gruñona'], ['despistado', 'despistada'], ['simpático', 'simpática'], ['tímido', 'tímida'], ['travieso', 'traviesa'], ['curioso', 'curiosa'], ['generoso', 'generosa']];
  const SAME = ['valiente', 'alegre', 'amable'];                      // the ones that don't change
  const OPP = [['valiente', 'miedoso'], ['alegre', 'triste'], ['simpático', 'antipático'], ['generoso', 'egoísta'], ['tranquilo', 'nervioso'], ['ordenado', 'desordenado']];
  const BANK = ['valiente', 'generoso', 'despistado', 'divertido', 'gruñón', 'tímido', 'curioso', 'travieso', 'miedoso', 'simpático'];
  // [sentence, answer, word of the bank, character, m / f / p (several)]
  const SENT = [
    ['Atlas no tiene miedo de nada: es muy ___.', 'valiente', 'valiente', 'Atlas', 'm'],
    ['La abuela siempre comparte sus galletas: es muy ___.', 'generosa', 'generoso', 'La abuela', 'f'],
    ['El capitán siempre se olvida del mapa: es muy ___.', 'despistado', 'despistado', 'El capitán', 'm'],
    ['Mi prima cuenta chistes y todos se ríen: es muy ___.', 'divertida', 'divertido', 'Mi prima', 'f'],
    ['El ogro protesta por todo: es muy ___.', 'gruñón', 'gruñón', 'El ogro', 'm'],
    ['La niña nueva habla bajito y se pone roja: es muy ___.', 'tímida', 'tímido', 'La niña nueva', 'f'],
    ['El gato quiere saber qué hay en cada caja: es muy ___.', 'curioso', 'curioso', 'El gato', 'm'],
    ['Los monos esconden los zapatos del guarda: son muy ___.', 'traviesos', 'travieso', 'monos', 'p'],
    ['La princesa tiene miedo de la oscuridad: es muy ___.', 'miedosa', 'miedoso', 'La princesa', 'f'],
    ['El cartero saluda a todo el mundo con una sonrisa: es muy ___.', 'simpático', 'simpático', 'El cartero', 'm']
  ];

  // ---- the buttons of the ficha ----
  const OPT1 = { valiente: ['miedoso', 'despistado'], divertido: ['gruñón', 'tímido'], 'gruñón': ['generoso', 'curioso'], despistado: ['valiente', 'generoso'], 'simpático': ['gruñón', 'travieso'],
    'tímido': ['curioso', 'divertido'], generoso: ['despistado', 'miedoso'], curioso: ['tímido', 'gruñón'], travieso: ['generoso', 'tímido'], miedoso: ['valiente', 'divertido'] };
  const OPT2 = { gruñona: 'gruñóna', 'simpática': 'simpatica', 'tímida': 'timida', valiente: 'valienta', alegre: 'alegra', amable: 'amabla' };   // the others: their own masculine
  const OPT3 = { valiente: ['ordenado', 'egoísta'], alegre: ['generoso', 'ordenado'], 'simpático': ['miedoso', 'desordenado'], generoso: ['triste', 'nervioso'], tranquilo: ['egoísta', 'antipático'], ordenado: ['triste', 'miedoso'] };

  // ---- forms: masculine, feminine and their plurals ----
  const femOf = (m) => (m === 'gruñón' ? 'gruñona' : /o$/.test(m) ? m.slice(0, -1) + 'a' : m);
  const plOf = (w) => (w === 'gruñón' ? 'gruñones' : w + 's');
  const formsOf = (m) => ({ m, f: femOf(m), p: plOf(m), fp: plOf(femOf(m)) });
  const ALL = Array.from(new Set(WORDS.concat(FEM.map((p) => p[0]), SAME, OPP.flat())));
  // which adjective (and form) he wrote, accents aside: [masculine, 'm' | 'f' | 'p' | 'fp'] or null
  function which(t) {
    const b = bare(t);
    for (const m of ALL) { const f = formsOf(m); for (const k of ['m', 'f', 'p', 'fp']) if (bare(f[k]) === b) return [m, k]; }
    return null;
  }

  // ---- Atlas's tips (table of the note, unchanged), with the word on the screen ----
  const SYL = { 'simpático': 'sim-PÁ-ti-co', 'simpática': 'sim-PÁ-ti-ca', 'tímido': 'TÍ-mi-do', 'tímida': 'TÍ-mi-da', 'antipático': 'an-ti-PÁ-ti-co' };
  function spell(t, a) {                                              // accents first, then letters
    if (bare(t) === bare(a)) {
      if (a === 'gruñona') return 'Gruñona ya no lleva tilde: ahora es llana y acaba en vocal (gru-ÑO-na).';
      if (a === 'gruñón') return 'Gruñón lleva tilde: es aguda y acaba en n (gru-ÑÓN).';
      if (a === 'egoísta') return 'Egoísta lleva tilde en la í: la o y la í van en sílabas distintas (e-go-ÍS-ta).';
      return SYL[a] ? `Lleva tilde: es esdrújula, ${SYL[a]}.` : null;
    }
    if (/v/.test(a) && (bare(t).replace(/b/g, 'v') === bare(a) || t === 'balliente')) return `${cap(a)} se escribe con v.`;   // also divertido, travieso, nervioso
    if (SAME.includes(a) && bare(t) === a.slice(0, -1) + 'a') return `${cap(a)} no cambia: él es ${a} y ella es ${a}.`;
    return null;
  }
  function tip(typed, answer, ex) {
    const t = String(typed).toLowerCase().replace(/\s+/g, ' ').trim(), x = ex && ex.como;
    if (!x || t === answer) return null;
    const w = which(t), say = spell(t, answer);
    if (x.who) {                                                       // the final: gender and number go first
      if (!w || bare(t) === bare(answer)) return say;
      if (w[0] !== x.m) return BANK.includes(w[0]) ? 'Lee otra vez la frase: ¿qué hace? Busca la palabra en la lista.' : null;
      if (x.g === 'p') return /p$/.test(w[1]) ? `Los monos son ellos: ${answer}.` : `Son varios ${x.who}: ${answer}.`;
      if (/p$/.test(w[1])) return x.g === 'f' ? `${x.who} es una sola: ${answer}.` : `${x.who} es uno solo: ${answer}.`;
      return `${x.who} es ${x.g === 'f' ? 'ella' : 'él'}: ${answer}.`;
    }
    if (say) return say;
    if (!w) return null;
    if (x.fem) return w[0] === x.m && w[1] === 'm' ? `${cap(x.m)} es para él. Para ella: ${answer}.` : null;
    if (w[0] === answer) return w[1] === 'f' ? `Aquí es para él: ${answer}.` : null;
    if (w[0] === x.from) return null;                                   // the word he is looking at
    if (x.opp) { const p = OPP.find((q) => q.includes(w[0])); return p ? `${cap(w[0])} es lo contrario de ${p[0] === w[0] ? p[1] : p[0]}.` : null; }
    return DEF[w[0]] ? `${cap(w[0])}: ${DEF[w[0]]}.` : null;            // another word of the stage: what it means
  }

  // other words that are right too: no bone lost, and Atlas gives a clue of the one he wants (ficha)
  const ALSO = { despistado: ['olvidadizo'], miedoso: ['cobarde', 'miedica'], valiente: ['atrevido', 'valeroso'], curioso: ['cotilla'] };
  function nearOf(a, noGender) {
    const near = {};
    (ALSO[a] || []).forEach((o) => {
      // the first letter; when both words start the same, what makes them different
      const clue = o === 'cotilla' ? 'empieza por cu' : o === 'miedica' ? 'acaba en -oso' : o === 'valeroso' ? 'acaba en -iente' : `empieza por ${a.charAt(0)}`;
      near[o] = `Esa también vale. Ahora busca la otra: ${clue}.`;
    });
    // nothing on the screen says «él»: the feminine is right too
    if (noGender && femOf(a) !== a) near[femOf(a)] = 'Esa también vale, para ella. Ahora escríbela para él.';
    return near;
  }

  // the same in the final, with the gender of the sentence (especialista, 2026-12-20)
  const ALSO_F = { valiente: ['atrevido', 'valeroso'], despistado: ['olvidadizo'], curioso: ['cotilla'], miedosa: ['cobarde', 'miedica'] };
  function nearFinal(a) {
    const near = {};
    (ALSO_F[a] || []).forEach((o) => { near[o] = 'Esa también vale. Ahora usa una palabra de la lista.'; });
    if (a === 'divertida') near['simpática'] = 'También vale. Ahora busca la otra: te hace reír.';
    return near;
  }

  // ---- exercises ----
  const first = (w) => Array.from(w).map((_, i) => i === 0);           // the first letter is already written
  const red = (w) => `<b class="vp">${esc(w)}</b>`;
  function make(o, k, options) {                                       // k: 0 buttons · 1 boxes · 2 free line
    Object.assign(o, { tips: 'comoes', answerText: o.answer });
    if (k > 0) return Object.assign(o, { kind: k === 1 ? 'write' : 'free' });
    const optHints = {};
    options.forEach((w) => { if (w !== o.answer) { const h = tip(w, o.answer, o); if (h) optHints[w] = h; } });
    return Object.assign(o, { kind: 'choice', options: shuffle(options), optHints });
  }
  function defEx(w, lesson) {
    const e = { id: 'co1-' + w, answer: w, como: {}, explain: `${DEF[w]} → ${w}`, near: nearOf(w, true),
      prompt: `<div class="tsent">${esc(DEF[w])}</div>` };
    if (lesson === 1) e.given = first(w);
    return make(e, lesson === 0 ? 0 : 1, [w].concat(OPT1[w]));
  }
  function femEx([m, f], lesson) {
    const line = (b) => `<div class="tsent">él es ${esc(m)} · ella es ${b}</div>`;
    return make({ id: 'co2-' + m, answer: f, como: { fem: true, m }, explain: `él es ${m}, ella es ${f}`, prompt: line(GAP), donePrompt: line(red(f)) }, lesson, [f, OPT2[f] || m]);
  }
  function oppEx([from, w], lesson) {
    const line = (b) => `<div class="tadj mmtop">Lo contrario de…</div><div class="tsent hob">${esc(from)} ↔ ${b}</div>`;
    return make({ id: 'co3-' + from, answer: w, como: { opp: true, from }, explain: `${from} ↔ ${w}`, near: nearOf(w, !/o$/.test(from)), given: lesson === 0 ? null : first(w),
      prompt: line(GAP), donePrompt: line(red(w)) }, lesson === 0 ? 0 : 1, [w].concat(OPT3[from] || []));
  }
  const bank = (used) => `<div class="cobank"><small>Banco de palabras</small>${BANK.map((w) => `<div${used.includes(w) ? ' class="used"' : ''}>${esc(w)}</div>`).join('')}</div>`;
  const tied = (s, b) => esc(s).replace(/(es|son) muy ___\./, `<span class="nw">$1 muy ${b}.</span>`);   // the gap never goes alone to the next line
  function sentEx([s, a, m, who, g], used) {
    return make({ id: 'co4-' + a, answer: a, como: { who, m, g }, near: nearFinal(a), chip: 'Mi ficha de lectura', explain: s.replace('___', a), side: bank(used), sideCls: 'bank',
      prompt: `<div class="tsent cofin">${tied(s, GAP)}</div>`, donePrompt: `<div class="tsent cofin">${tied(s, red(a))}</div>` }, 2);
  }

  // between the three lessons of a stage every word comes out: lessons 1 and 2 leave out different ones
  function plan(stage, lesson) {
    if (stage === 2) return shuffle(OPP).map((p) => oppEx(lesson === 2 ? [p[1], p[0]] : p, lesson));
    const rest = (a, n) => (lesson === 0 ? a.slice(n) : lesson === 1 ? a.slice(0, -n) : shuffle(a).slice(n));
    if (stage === 0) return shuffle(rest(WORDS, 2)).map((w) => defEx(w, lesson));
    return shuffle(rest(FEM, 2).concat(rest(SAME, 1).map((w) => [w, w]))).map((p) => femEx(p, lesson));   // 6 + 2 that don't change
  }
  function final() { const used = []; return shuffle(SENT).map((x) => { const e = sentEx(x, used); used.push(x[2]); return e; }); }

  const LES = ['Elige', 'Con ayuda', 'Sin ayuda'];
  const D = (chip, a, b, c) => ({ lessons: LES.slice(), chip: [chip, chip, chip], lessonDesc: [a, b, c] });
  const L = [D('¿Cómo es?', 'Lee cómo es y elige la palabra', 'Escribe la palabra: la primera letra ya está', 'Escribe la palabra: una casilla para cada letra'),
    D('Chico o chica', 'Él es… y ella es… Elige la buena', 'Escribe la palabra para ella', 'Escribe la palabra para ella, sin casillas'),
    D('Al revés', 'Elige lo contrario', 'Escribe lo contrario: la primera letra ya está', 'Ahora al revés: la primera letra ya está')];
  const COMOES = {
    id: 'comoes', lang: 'es', title: '¿Cómo es?', sub: 'valiente · gruñona · traviesos', color: '#C2255C',
    stages: [{ label: '¿Cómo es?' }, { label: 'Chico o chica' }, { label: 'Al revés' }],
    lessons: LES.slice(), lessonDesc: L[0].lessonDesc, chip: L[0].chip, stageLessons: L,
    plan, final,
    finalName: 'Mi ficha de lectura',
    finalDesc: '10 frases: busca la palabra en la lista y cámbiala si hace falta. Atlas tiene 5 huesos para todo el reto.'
  };

  window.LEVEL_TIPS = Object.assign(window.LEVEL_TIPS || {}, { comoes: tip });
  window.LEVELS.es.push(COMOES);                                       // the last one of the Spanish map, after «ha o a · -aba o -ía»
  window.COMOES_TEST = { DEF, FEM, SAME, OPP, BANK, SENT, OPT1, OPT2, OPT3, tip, plan, final, nearOf };   // for automated tests
})();
