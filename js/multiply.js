// Atlas Academy — English · Maths: «Multiply: split it» (ficha D-20261212-multiply-2x1, note C-20261212-01).
// 2-digit × 1-digit by splitting the number into tens and ones (23 × 3 = 60 + 9). Reuses the digit keypad with one
// answer line (kind 'free', numeric) and the word problems' steps (kind 'problem': one «Check» per step, bones for
// the whole sum). New on screen only: a step that is right goes down to the adding line (60 + 9 = ?).
// Stage 4, lesson 1: the optional «Split it» button (ex.helpSteps, handled in ui.js) shows the three steps.
(function () {
  const K = window.COLS_KIT;
  const X = '×';
  const rand = (a) => a[Math.floor(Math.random() * a.length)];
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  // ---- content of the note, unchanged ----
  const TENS = [[4, 20], [3, 30], [2, 40], [5, 30], [8, 20], [4, 30], [3, 40], [2, 50]];          // stage 1: d × T
  const SPLIT = [[23, 3], [32, 3], [21, 4], [12, 4], [34, 2], [41, 2], [11, 8], [13, 3]];          // stage 2: N × m, ones × m < 10
  const BIGGER = [[16, 3], [25, 4], [14, 5], [27, 3], [18, 4], [36, 2], [15, 8], [24, 4]];         // stage 3: ones × m ≥ 10
  // stage 4: N × m from the sentence; unit: the word after the answer line (or £ before it); key: the tip when Feli adds the two numbers
  const PROBS = [
    { n: [24, 3], unit: 'pencils', t: 'A box has 24 pencils. How many pencils are in 3 boxes?', key: '3 boxes, 24 in each box: 24 × 3.' },
    { n: [12, 4], unit: 'biscuits', t: 'Atlas eats 12 biscuits every week. How many biscuits does he eat in 4 weeks?', key: '4 weeks, 12 biscuits every week: 12 × 4.' },
    { n: [32, 3], unit: 'children', t: 'There are 32 children in each class. How many children are in 3 classes?', key: '3 classes, 32 in each class: 32 × 3.' },
    { n: [45, 2], unit: 'seats', t: 'A bus has 45 seats. How many seats are there on 2 buses?', key: '2 buses, 45 seats on each bus: 45 × 2.' },
    { n: [15, 5], unit: 'pages', t: 'Feli reads 15 pages every day. How many pages does he read in 5 days?', key: '5 days, 15 pages every day: 15 × 5.' },
    { n: [18, 3], unit: 'sweets', t: 'One bag has 18 sweets. How many sweets are in 3 bags?', key: '3 bags, 18 in each bag: 18 × 3.' },
    { n: [13, 8], unit: 'legs', t: 'A spider has 8 legs. How many legs do 13 spiders have?', key: '13 spiders, 8 legs on each spider: 13 × 8.' },
    { n: [23, 3], pound: true, t: 'A ticket costs £23. How much do 3 tickets cost?', key: '3 tickets, £23 for each ticket: 23 × 3.' }
  ];
  // final: 1 tens, 2 without exchange, 5 with, 2 problems (only the total)
  const FINAL = [[4, 30, 'tens'], [22, 4], [43, 2], [12, 8], [17, 3], [26, 4], [19, 5], [35, 3]];
  const FPROBS = [
    { n: [14, 4], unit: 'cakes', t: 'There are 14 cakes on each plate. How many cakes are on 4 plates?', key: '4 plates, 14 cakes on each plate: 14 × 4.' },
    { n: [25, 3], unit: 'stickers', t: 'Mum buys 3 packs of stickers. Each pack has 25 stickers. How many stickers does she buy?', key: '3 packs, 25 stickers in each pack: 25 × 3.' }
  ];

  const parts = (N, m) => { const t = Math.floor(N / 10) * 10, u = N % 10; return { t, u, A: t * m, B: u * m, R: N * m }; };
  const gap = '<span class="gapw">?</span>', box = '<span class="mbox"></span>';
  const ok = (n) => `<b class="mok">${n}</b>`;

  // Atlas's tips (table of the ficha), with the numbers on the screen. ex.mt: { f: 'tens'|'tstep'|'ustep'|'sum'|'one', ... }
  function tensTip(d, T, v) {                  // d × T (T a number of tens): the fact without the tens, or a 0 too many
    const f = d * (T / 10), r = d * T;
    if (v === f) return `${d} × ${T / 10} = ${f}, so ${d} × ${T} = ${f} tens. ${f} tens = ${r}.`;
    if (v === r * 10) return `${d} × ${T / 10} = ${f}, so ${d} × ${T} = ${f} tens = ${r}.`;
    return null;
  }
  const tensWord = (k) => `${k} ten${k === 1 ? '' : 's'}`;
  function onesTip(u, m) {                     // count in the bigger number, as many times as the smaller one says
    const big = Math.max(u, m), small = Math.min(u, m);
    if (small < 2) return `${u} × ${m} = ${u * m}.`;
    return `${u} × ${m} = ${u * m}. Count in ${big}s, ${small} times: ${Array.from({ length: small }, (_, i) => big * (i + 1)).join(', ')}.`;
  }
  function carryTip(A, B) {                    // 60 + 12 written 62: the ten of the ones is lost
    const a = A / 10, b = Math.floor(B / 10);
    return `${A} + ${B}: ${tensWord(a)} and ${tensWord(b)} is ${a + b} tens. ${A + B}.`;
  }
  // the two parts written side by side: 30 and 18 → 3018, or 318 (3 tens next to the 18 ones); only with ones of 10 or more the short one
  const glued = (s, P) => s === `${P.A}${P.B}` || (P.B >= 10 && s === `${P.A / 10}${P.B}`);
  function tip(typed, answer, ex) {
    const mt = ex.mt; if (!mt) return null;
    const v = Number(String(typed).replace(/\D/g, ''));
    if (!String(typed).trim() || isNaN(v)) return null;
    if (mt.f === 'tens') return tensTip(mt.d, mt.T, v);
    const [N, m] = mt.n, P = parts(N, m);
    if (mt.f === 'tstep') {                    // 20 × 3 = ?
      const f = (P.t / 10) * m;
      if (v === f) return `${P.t / 10} × ${m} = ${f}, so ${P.t} × ${m} = ${f} tens. ${f} tens = ${P.A}.`;
      if (v === P.A * 10) return `${P.t / 10} × ${m} = ${f}, so ${P.t} × ${m} = ${f} tens = ${P.A}.`;
      return `${P.t} × ${m}: ${P.t / 10} × ${m} = ${f}, so ${f} tens = ${P.A}.`;
    }
    if (mt.f === 'ustep') return onesTip(P.u, m);
    if (mt.f === 'sum') {                      // 60 + 9 = ? (both parts already right)
      if (glued(String(typed).trim(), P)) return `Add the two parts: ${P.A} + ${P.B} = ${P.R}.`;
      if (P.B >= 10 && v === P.A + (P.B % 10)) return carryTip(P.A, P.B);
      return null;
    }
    // one line, only the total (the final, the problems)
    if (v === N + m) return mt.key || `× means groups of: ${m} groups of ${N}. Split it: ${P.t} × ${m} and ${P.u} × ${m}.`;
    if (glued(String(typed).trim(), P)) return `Add the two parts: ${P.A} + ${P.B} = ${P.R}.`;
    if (v === P.t + P.B) return `Multiply the tens too: ${P.t} × ${m} = ${P.A}. Then ${P.A} + ${P.B}.`;
    // «only the tens»; in the final 35 × 3 = 95 is also «added without the ten»: this tip goes (specialist, 2026-12-12)
    if (v === P.A + P.u) return `Multiply the ones too: ${P.u} × ${m} = ${P.B}. Then ${P.A} + ${P.B}.`;
    if (P.B >= 10 && v === P.A + (P.B % 10)) return carryTip(P.A, P.B);
    return null;
  }

  // ---- exercises ----
  function tensEx(d, T, withFact) {            // stage 1 (and the final): one line, 2 bones
    const f = d * (T / 10);
    // wipe: the table fact without the tens (4 × 30 → 12) is rubbed out whole, not kept to add a 0 (specialist, 2026-12-13)
    return { kind: 'free', numeric: true, id: `t${d}x${T}`, bones: 2, answer: String(d * T), tips: 'mul', mt: { f: 'tens', d, T }, wipe: [String(f)],
      prompt: `<div class="tsent csum">${d} ${X} ${T} = ${gap}</div>` + (withFact ? `<div class="mfact">${d} ${X} ${T / 10} = ${f}</div>` : ''),
      explain: `${d} × ${T / 10} = ${f}, so ${d} × ${T} = ${f} tens = ${d * T}` };
  }
  // the three lines of «Split it»; step 0, 1, 2 is the one being done (the ones before are right and have gone down to the sum)
  function splitLines(N, m, step, arrows, head) {
    const P = parts(N, m), cls = (i) => (i === step ? ' act' : i > step ? ' wait' : ' done');
    return head(arrows ? `<span class="marrow">${N} → ${P.t} and ${P.u}</span>` : '')
      + `<div class="msplit"><div class="mrow">`
      + `<div class="ml${cls(0)}">${P.t} ${X} ${m} = ${step > 0 ? ok(P.A) : step === 0 ? gap : box}</div>`
      + `<div class="ml${cls(1)}">${P.u} ${X} ${m} = ${step > 1 ? ok(P.B) : step === 1 ? gap : box}</div></div>`
      + `<div class="ml sum${cls(2)}">${step > 0 ? ok(P.A) : box} + ${step > 1 ? ok(P.B) : box} = ${step === 2 ? gap : box}</div>`
      + `</div>`;
  }
  function splitSteps(N, m, arrows, head, last) {    // last: the answer line of the third step (word problems: the unit)
    const P = parts(N, m), chips = ['Tens', 'Ones', 'Add the two parts'];
    return [P.A, P.B, P.R].map((ans, i) => Object.assign({ kind: 'free', numeric: true, answer: String(ans), tips: 'mul', chip: chips[i],
      mt: { f: ['tstep', 'ustep', 'sum'][i], n: [N, m] }, prompt: splitLines(N, m, i, arrows, head) },
      i === 0 ? { wipe: [String((P.t / 10) * m)] } : {},    // 20 × 3 → 6: rubbed out whole (specialist, 2026-12-13)
      i === 2 ? last || {} : {}));
  }
  const head = (N, m) => (arrow) => `<div class="mhead">${N} ${X} ${m}${arrow}</div>`;
  const splitExplain = (N, m) => { const P = parts(N, m); return `${N} × ${m} = ${P.A} + ${P.B} = ${P.R}`; };
  function splitEx(N, m, arrows) {             // stages 2–3: 3 steps, 3 bones for the whole sum
    return { kind: 'problem', id: `s${N}x${m}`, steps: splitSteps(N, m, arrows, head(N, m)), bones: 3, result: N * m, explain: splitExplain(N, m) };
  }
  function lineEx(N, m) {                      // the final: only the total, in one line
    return { kind: 'free', numeric: true, id: `l${N}x${m}`, answer: String(N * m), tips: 'mul', mt: { f: 'one', n: [N, m] },
      prompt: `<div class="tsent csum">${N} ${X} ${m} = ${gap}</div>`, explain: splitExplain(N, m) };
  }
  function probEx(p, help) {                   // a word problem: only the answer; lesson 1 has the «Split it» help button
    const [N, m] = p.n, R = N * m, unit = p.pound ? { before: '£', after: '' } : { after: p.unit };
    const ans = p.pound ? `£${R}` : `${R} ${p.unit}`;
    const e = Object.assign({ kind: 'free', numeric: true, id: `p${N}x${m}`, bones: 3, answer: String(R), answerText: ans, tips: 'mul', read: true,
      mt: { f: 'one', n: [N, m], key: p.key }, prompt: `<div class="tprob">${esc(p.t)}</div>`, explain: `${splitExplain(N, m)} · ${ans}` }, unit);
    if (help) {
      e.helpSteps = splitSteps(N, m, true, (arrow) => `<div class="tprob">${esc(p.t)}</div><div class="mhead sm">${N} ${X} ${m}${arrow}</div>`, unit);
      e.helpLabel = 'Split it';
    }
    return e;
  }
  function bonus(list) {                       // the Bonus: one result of the lesson bigger than 20, in words (as in «Times tables»)
    const res = list.map((e) => (e.kind === 'problem' ? e.result : Number(e.answer))).filter((n) => n > 20);
    return Object.assign(K.bonusEx(rand(res)), { typeHyphen: true, tips: 'n1000' });
  }

  const PER = 8;
  const MULTIPLY = {
    id: 'multiply', lang: 'en', title: 'Multiply: split it', sub: `23 ${X} 3 = 60 + 9`, color: '#7048E8',
    stages: [{ label: 'Tens' }, { label: 'Split it' }, { label: 'Bigger ones' }, { label: 'Problems' }],
    lessons: ['Tens with the table', 'Tens'], lessonDesc: ['Tens: the times table fact is there to help you', 'Tens, without the fact'], chip: ['Tens', 'Tens'],
    stageLessons: [
      { lessons: ['Tens with the table', 'Tens'], lessonDesc: ['Tens: the times table fact is there to help you', 'Tens, without the fact'], chip: ['Tens', 'Tens'] },
      { lessons: ['Split it with Atlas', 'Split it'], lessonDesc: ['Split the number into tens and ones, multiply both and add', 'Tens, then ones, then add the two parts'], chip: ['Split it', 'Split it'] },
      { lessons: ['Bigger ones with Atlas', 'Bigger ones'], lessonDesc: ['The ones make 10 or more: split, multiply and add', 'The ones make 10 or more, without the arrows'], chip: ['Bigger ones', 'Bigger ones'] },
      { lessons: ['Solve it with help', 'Solve it'], lessonDesc: ['Read the problem and write the answer. Press «Split it» if you want help', 'Read the problem and write the answer'], chip: ['Solve it', 'Solve it'] }],
    plan(stage, lesson) {
      let list;
      if (stage === 0) list = shuffle(TENS).map(([d, T]) => tensEx(d, T, lesson === 0));
      else if (stage === 1) list = shuffle(SPLIT).map(([N, m]) => splitEx(N, m, lesson === 0));
      else if (stage === 2) {                  // 6 of this stage (the first one always new) and 2 from stages 1–2
        const now = shuffle(BIGGER).slice(0, 6), olds = shuffle(TENS.map((x) => ['t', x]).concat(SPLIT.map((x) => ['s', x]))).slice(0, 2);
        const rest = shuffle(now.slice(1).map((x) => ['b', x]).concat(olds));
        list = [['b', now[0]]].concat(rest).map(([k, [a, b]]) => (k === 't' ? tensEx(a, b, false) : splitEx(a, b, lesson === 0)));
      } else list = shuffle(PROBS).map((p) => probEx(p, lesson === 0));
      const first = list[0].kind === 'problem' ? list[0].steps[0] : list[0];
      if (lesson === 0 && stage === 1) first.start = 'Split it: tens first, then ones!';
      if (lesson === 0 && stage === 2) first.start = 'Now the ones make 10 or more. Add the two parts!';
      return lesson === 1 ? list.concat(bonus(list)) : list;
    },
    final() {
      const sums = FINAL.map(([a, b, k]) => (k === 'tens' ? tensEx(a, b, false) : lineEx(a, b)));
      return shuffle(sums.concat(FPROBS.map((p) => probEx(p, false))));
    },
    finalDesc: '10 at random: tens, split it, bigger ones and 2 word problems. Write only the answer. Atlas has 5 bones for the whole challenge.'
  };

  window.LEVEL_TIPS = Object.assign(window.LEVEL_TIPS || {}, { mul: tip });
  // on the English map, right after «Times tables: 3, 4 and 8»
  const en = window.LEVELS.en, at = en.findIndex((l) => l.id === 'timestables');
  en.splice(at >= 0 ? at + 1 : en.length, 0, MULTIPLY);
  window.MULTIPLY_TEST = { TENS, SPLIT, BIGGER, PROBS, FINAL, FPROBS, tip, parts };   // for automated tests
})();
