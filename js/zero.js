// Atlas Academy — English · Maths: «Exchange across zero» (ficha D-20261210-zero-exchange, note C-20261210-02).
// Take aways in columns where the exchange has to cross a 0 (503 − 168, 400 − 156). Reuses the grid of
// «Add & subtract in columns» (kind 'column'); what is new lives in ui.js: tapping a 0 gives the tip, the 0 becomes 10,
// and the 10 can be tapped again (→ 9). Exercises carry `zero: true` so the grid uses this level's tips.
(function () {
  const K = window.COLS_KIT;
  const rand = (a) => a[Math.floor(Math.random() * a.length)];
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  // ---- content of the note, unchanged ----
  const Z = [
    [[507, 243], [608, 152], [409, 235], [806, 354], [705, 421], [309, 127]],   // 1 · zero in the tens, one exchange
    [[503, 168], [402, 175], [604, 237], [701, 346], [305, 128], [806, 459]],   // 2 · across the zero
    [[400, 156], [300, 128], [500, 273], [600, 345], [700, 482], [900, 564]]    // 3 · round hundreds
  ];
  const ZPROBS = [
    { n: [402, 167], t: 'The Christmas Fayre has 402 biscuits. Year 3 sell 167. How many biscuits are left?', sent: 'There are ___ biscuits left.' },
    { n: [300, 145], t: 'Atlas has 300 stickers. He gives 145 to Feli. How many stickers does Atlas have now?', sent: 'Atlas has ___ stickers now.' },
    { n: [605, 238], t: 'A train has 605 seats. 238 seats are taken. How many seats are empty?', sent: 'There are ___ empty seats.' },
    { n: [700, 264], t: 'There are 700 lights on the Christmas tree. 264 lights are broken. How many lights work?', sent: '___ lights work.' },
    { n: [504, 279], t: 'Feli’s book has 504 pages. He has read 279 pages. How many pages are left?', sent: 'There are ___ pages left.' },
    { n: [800, 356], t: 'The school hall has 800 chairs. 356 chairs are used for the concert. How many chairs are not used?', sent: '___ chairs are not used.' }
  ];
  const ZFINAL = [[702, 356], [401, 183], [900, 437], [608, 259], [306, 149], [500, 126], [804, 567], [205, 118]];
  const ZFINAL_PROBS = [402, 700];             // the biscuits (235) and the lights (436)

  const check = (n) => ` · Check: ${n[0] - n[1]} + ${n[1]} = ${n[0]}.`;   // the inverse, shown after the sum (stage 2 and final)
  function zex(n, mode, chip, withCheck) {
    const e = K.colEx('-', n, mode, chip);
    return Object.assign(e, { zero: true, explain: e.explain + (withCheck ? check(n) : '') });
  }
  function zprob(p, mode, withCheck) {         // a word problem: the take away on the grid → the number in the solution sentence
    const r = p.n[0] - p.n[1], answerText = p.sent.replace('___', r);
    const sum = Object.assign(zex(p.n, mode, mode === 'step' ? 'Step by step' : 'Numbers in the columns'),
      { prompt: `<div class="tprob">${esc(p.t)}</div><div class="tadj"><b class="cop">${K.MINUS}</b> take away</div>` });
    const sent = { kind: 'free', numeric: true, answer: String(r), chip: 'Write the answer sentence',
      prompt: `<div class="tsent">${esc(p.sent).replace('___', '<span class="gapw">___</span>')}</div>` };
    return { kind: 'problem', id: 'z' + p.n[0], steps: [sum, sent], bones: 3, result: r, answerText,
      explain: answerText + (withCheck ? check(p.n) : '') };
  }

  const ZLESSONS = ['Step by step', 'The whole sum', 'Write the numbers in the columns'];
  const ZERO = {
    id: 'zero', lang: 'en', title: 'Exchange across zero', sub: `503 ${K.MINUS} 168 · 400 ${K.MINUS} 156`, color: '#B5457A',
    stages: [{ label: 'Zero in the tens' }, { label: 'Across the zero' }, { label: 'Round hundreds' }, { label: 'Problems' }],
    lessons: ZLESSONS,
    lessonDesc: ['One column at a time, starting with the ones', 'Do the whole sum, then press Check', 'Put each number in its columns, then solve'],
    chip: ZLESSONS,
    stageLessons: [null, null, null, {
      lessons: ['Solve it · step by step', 'Solve it'],
      lessonDesc: ['Read the problem, solve it column by column and write the answer', 'Read the problem, put the numbers in the columns, solve and write the answer'],
      chip: ['Solve it · step by step', 'Solve it'] }],
    plan(stage, lesson) {
      let list;
      if (stage < 3) {
        // 6 sums; from stage 2 on, 4 of this stage and 2 from the stages before (the first one is always new)
        const now = shuffle(Z[stage]).slice(0, stage ? 4 : 6), old = stage ? shuffle(Z.slice(0, stage).flat()).slice(0, 2) : [];
        const items = [now[0]].concat(shuffle(now.slice(1).concat(old)));
        list = items.map((n) => zex(n, ['step', 'whole', 'place'][lesson], ZLESSONS[lesson], stage === 1));
        if (lesson === 0 && stage === 1) list[0].start = 'A zero in the tens! Go to the hundreds first.';
        if (lesson === 0 && stage === 2) list[0].start = 'Two zeros! Exchange twice, step by step.';
      } else list = shuffle(ZPROBS).map((p) => zprob(p, lesson === 0 ? 'step' : 'place', false));
      const results = list.map((e) => (e.kind === 'problem' ? e.result : e.nums[0] - e.nums[1])).filter((n) => n >= 100);
      return list.concat(K.bonusEx(rand(results)));
    },
    final() {
      const sums = ZFINAL.map((n) => zex(n, 'place', 'Numbers in the columns', true));
      const probs = ZPROBS.filter((p) => ZFINAL_PROBS.includes(p.n[0])).map((p) => zprob(p, 'place', true));
      return shuffle(sums.concat(probs));
    },
    finalDesc: '10 take aways across zero, 2 of them word problems. Atlas has 5 bones for the whole challenge.'
  };

  // on the English map, right after «Add & subtract in columns»
  const en = window.LEVELS.en, at = en.findIndex((l) => l.id === 'columns');
  en.splice(at >= 0 ? at + 1 : en.length, 0, ZERO);
  window.ZERO_TEST = { Z, ZPROBS, ZFINAL, ZFINAL_PROBS };   // for automated tests
})();
