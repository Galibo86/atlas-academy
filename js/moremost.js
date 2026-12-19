// Atlas Academy — English · «More, most and the best» (ficha D-20261219-more-most, nota C-20261219-02 del especialista
// educativo, contenido sin cambios). Long adjectives with more / most, good and bad, and when to use -er or more.
// Engine of «Present perfect»: Choose (buttons) → Spell it → Write it (free line, two words). Stage 3 never has boxes
// (how many there are would tell -er from more), and when he writes every word has 5 bones, so the bones don't tell either.
// Final «Sentences»: 5 with than (two of them with -er, from «Comparatives») and 5 with the, in a free line.
(function () {
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
  const GAP = '<span class="gapw">___</span>';

  // ---- content of the note, unchanged ----
  // adjective → [comparative, superlative, the comparative and superlative of the usual mistake, kind]
  const W = {
    beautiful: ['more beautiful', 'most beautiful', 'beautifuller', 'beautifullest', 'long'],
    dangerous: ['more dangerous', 'most dangerous', 'dangerouser', 'dangerousest', 'long'],
    expensive: ['more expensive', 'most expensive', 'expensiver', 'expensivest', 'long'],
    interesting: ['more interesting', 'most interesting', 'interestinger', 'interestingest', 'long'],
    responsible: ['more responsible', 'most responsible', 'responsibler', 'responsiblest', 'long'],
    careful: ['more careful', 'most careful', 'carefuller', 'carefullest', 'long'],
    famous: ['more famous', 'most famous', 'famouser', 'famousest', 'long'],
    exciting: ['more exciting', 'most exciting', 'excitinger', 'excitingest', 'long'],
    important: ['more important', 'most important', 'importanter', 'importantest', 'long'],
    good: ['better', 'best', 'gooder', 'goodest', 'good'], bad: ['worse', 'worst', 'badder', 'baddest', 'bad'],
    cold: ['colder', 'coldest', 'more cold', 'most cold', 'short'], small: ['smaller', 'smallest', 'more small', 'most small', 'short'],
    big: ['bigger', 'biggest', 'more big', 'most big', 'double'],
    happy: ['happier', 'happiest', 'more happy', 'most happy', 'y'], easy: ['easier', 'easiest', 'more easy', 'most easy', 'y']
  };
  // [adjective, sentence]: the ones with «___ than» take the comparative, the ones with «the ___» the superlative
  const THAN1 = [['beautiful', 'The rainbow is ___ than the cloud.'], ['dangerous', 'A shark is ___ than a dolphin.'], ['expensive', 'A car is ___ than a bike.'],
    ['interesting', 'This book is ___ than that one.'], ['responsible', 'My sister is ___ than me.']];
  const THE1 = [['beautiful', 'The peacock is the ___ bird in the park.'], ['dangerous', 'The lion is the ___ animal in the zoo.'], ['expensive', 'This is the ___ toy in the shop.'],
    ['interesting', 'This is the ___ museum in Barcelona.'], ['responsible', 'Mum is the ___ person in my family.']];
  const THAN2 = [['good', 'Atlas is ___ at catching balls than the cat.'], ['bad', 'The storm is ___ than the rain.']];
  const LIKE = 'Sweeping is the chore I like the ___.';
  const THE2 = [['good', 'This is the ___ day of my life!'], ['bad', 'That was the ___ film ever.'], ['good', LIKE]];
  const S3 = [['cold', 'careful', 'happy', 'important', 'good'], ['big', 'famous', 'exciting', 'small', 'easy']];
  // final: sentences with -er already published in «Comparatives» (especialista, 2026-12-19)
  const THAN_ER = [['big', 'The forest is ___ than the ant.'], ['small', 'A mouse is ___ than a cat.'], ['happy', 'Atlas is ___ than the cat.'], ['easy', 'This game is ___ than that one.']];

  // ---- Atlas's tips (table of the note, unchanged), with the word of the screen. Order: both forms at once, good and bad, the rest ----
  const endings = (a, kind) => {                                       // the adjective with -er / -est, right or wrong: big → biger, bigger, bigest…
    const l = a.slice(-1), stems = [a, a + l].concat(/e$/.test(a) ? [a.slice(0, -1)] : [], kind === 'y' ? [a.slice(0, -1) + 'i'] : []);
    return stems.map((s) => [s + 'er', s + 'est']).flat();
  };
  function tip(typed, answer, x) {
    const t = String(typed).toLowerCase().replace(/\s+/g, ' ').trim();
    if (!x || !x.adj || t === answer) return null;
    const a = x.adj, [cmp, sup, , , kind] = W[a], er = endings(a, kind), m = /^(more|most) (.+)$/.exec(t), other = x.sup ? cmp : sup;
    if (m && (er.includes(m[2]) || (kind !== 'long' && (m[2] === cmp || m[2] === sup)))) return `Use -er or more, never both: ${answer}.`;
    if (kind === 'good' && (er.includes(t) || (m && m[2] === a))) return 'Good is special: good, better, best.';
    if (kind === 'bad' && (er.includes(t) || (m && m[2] === a))) return 'Bad is special: bad, worse, worst.';
    if (t === other) return x.two ? `Write the word to compare two things: ${answer}.` : `Two things and ‘than’: ${cmp}. One thing out of many, with ‘the’: ${sup}.`;
    if (kind === 'long') return er.includes(t) ? `Long words take more and most: ${answer}.` : null;
    if (m && m[2] === a) return kind === 'y' ? yTip(a, cmp) : `${cap(a)} is short: just add -er${kind === 'double' ? '. Double the g' : ''}: ${cmp}.`;
    if (kind === 'double' && t === a + 'er') return `Double the g: ${cmp}.`;
    if (kind === 'y' && t === a + 'er') return yTip(a, cmp);
    return null;
  }
  const yTip = (a, cmp) => `${cap(a)} ends in y: change y to i and add -er: ${cmp}.`;

  // ---- exercises ----
  const CHIP = ['Choose', 'Spell it', 'Write it'];
  // k: Choose, Spell it (boxes) or Write it (free line)
  function make(o, k, chip, options) {
    const e = Object.assign(o, { tips: 'moremost', chip });
    if (k > 0) return Object.assign(e, { kind: k === 1 ? 'write' : 'free', answerText: e.answer, bones: 5 });   // 5 for every word: the bones must not tell which form it is
    const optHints = {};
    options.forEach((w) => { if (w !== e.answer) { const h = tip(w, e.answer, e); if (h) optHints[w] = h; } });
    return Object.assign(e, { kind: 'choice', options: shuffle(options), optHints });
  }
  function sentence([adj, s], k, chip) {
    const sup = !/ than /.test(s), f = W[adj], w = f[sup ? 1 : 0], under = `<div class="tadj">(${esc(adj)})</div>`;
    const e = { id: 'mm-' + s, adj, sup, answer: w, explain: s.replace('___', w),
      extra: sup ? 'the' : 'than',                                     // already in the sentence: writing it again costs no bone
      prompt: `<div class="tsent">${esc(s).replace('___', GAP)}</div>${under}`,
      donePrompt: `<div class="tsent">${esc(s).replace('___', `<b class="vp">${esc(w)}</b>`)}</div>${under}` };
    if (s === LIKE) e.near = { most: '‘The most’ is right too! Here, use ‘good’: the best.' };   // also good English (especialista, 2026-12-19)
    return make(e, k, chip || CHIP[k], [w, f[sup ? 0 : 1], f[sup ? 3 : 2]]);
  }
  function two(adj, k) {                                               // stage 3: the adjective on its own
    const f = W[adj], line = (b) => `<div class="tadj mmtop">Compare two things:</div><div class="tsent hob">${esc(adj)} → ${b}</div>`;
    return make({ id: 'mm3-' + adj, adj, sup: false, two: true, answer: f[0], explain: `${adj} → ${f[0]}`,
      prompt: line(GAP), donePrompt: line(`<b class="vp">${esc(f[0])}</b>`) }, k, CHIP[k], [f[0], f[2]]);
  }
  const some = (a, n) => shuffle(a).slice(0, n);
  function plan(stage, lesson) {
    if (stage === 0) {                                                 // 8 of the 10, 4 than + 4 the; lesson 2 has the two that lesson 1 left out
      const out = lesson === 0 ? [4, 3] : [0, 1];
      const pick = lesson === 2 ? [some(THAN1, 4), some(THE1, 4)] : [THAN1, THE1].map((g, i) => g.filter((_, j) => j !== out[i]));
      return shuffle(pick.flat()).map((x) => sentence(x, lesson));
    }
    if (stage === 1) return shuffle(THAN2.concat(THE2, some(THAN1.concat(THE1), 3))).map((x) => sentence(x, lesson));
    if (lesson === 0) return shuffle(S3.flat()).map((a) => two(a, 0));
    return (lesson === 1 ? shuffle(S3[0]) : shuffle(S3[1].concat(some(S3[0], 3)))).map((a) => Object.assign(two(a, 2), { chip: CHIP[lesson] }));
  }
  function final() {
    return shuffle([].concat(some(THAN1, 2), some(THAN2, 1), some(THAN_ER, 2), some(THE1, 3), some(THE2, 2))).map((x) => sentence(x, 2, 'Sentences'));
  }
  // the rule in four lines, before the first exercise of lesson 1 of each stage
  const RULE = [['Short words', 'add -er, -est', 'tall, taller, tallest'], ['Words ending in -y', 'change y to i, add -er, -est', 'happy, happier, happiest'],
    ['Other long words', 'use more, most', 'more beautiful, most beautiful'], ['Good and bad', 'they are special', 'good, better, best · bad, worse, worst']];
  const rule = (stage, lesson) => (lesson === 0 ? `<div class="mmrule">${RULE.map(([a, b, c]) => `<div><b>${esc(a)}:</b> ${esc(b)}<span>${esc(c)}</span></div>`).join('')}</div>` : '');

  const D = (a, b, c) => ({ lessons: CHIP.slice(), chip: CHIP, lessonDesc: [a, b, c] });
  const L = [D('Choose the right words', 'Spell the two words: one box for each letter', 'Write the two words. No boxes this time!'),
    D('Good and bad are special. Choose!', 'Spell it: one box for each letter', 'Write it. No boxes this time!'),
    D('Choose: -er or more?', 'Write it: -er or more?', 'Write it: -er or more?')];
  const MOREMOST = {
    id: 'moremost', lang: 'en', title: 'More, most and the best', sub: 'more beautiful · the best', color: '#D9480F',
    stages: [{ label: 'more and most' }, { label: 'good and bad' }, { label: '-er or more?' }],
    lessons: CHIP.slice(), chip: CHIP, lessonDesc: L[0].lessonDesc,
    stageLessons: L,
    plan, final, rule,
    finalName: 'Sentences',
    finalDesc: '10 sentences. Write the right form of the word. Atlas has 5 bones for the whole challenge.'
  };

  window.LEVEL_TIPS = Object.assign(window.LEVEL_TIPS || {}, { moremost: tip });
  const en = window.LEVELS.en, at = en.findIndex((l) => l.id === 'compare');   // on the English map, right after «Comparatives & superlatives»
  en.splice(at >= 0 ? at + 1 : en.length, 0, MOREMOST);
  window.MOREMOST_TEST = { W, THAN1, THE1, THAN2, THE2, THAN_ER, S3, LIKE, tip, plan, final };   // for automated tests
})();
