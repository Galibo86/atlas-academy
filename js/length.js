// Atlas Academy — English · Maths: «Length and perimeter» (ficha D-20261215-length-perimeter, note C-20261215-01).
// m, cm and mm, adding and taking away lengths, perimeter, and their words in British English. Reuses the digit keypad
// with one answer line (the unit is already written after it), the optional help steps of «Multiply: split it»
// (here «Same unit») and the sentence with a gap of «Tricky words». New: figures drawn in SVG (no assets) and, in
// «All the way around», touching the sides one by one to build the sum (ex.walk, handled in ui.js with window.FIGS).
// A wrong number is always rubbed out whole (wipeAll): what stays would give the answer away (3 cm = 300 → 30).
(function () {
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const gap = '<span class="gapw">?</span>', GAP = '<span class="gapw">___</span>';

  // ---- content of the note, unchanged ----
  // conversions: [big, small] → the small unit (2 m 35 cm = 235 cm); [n] with down: the other way (300 cm = 3 m)
  const UNITS = { m: { big: 'm', small: 'cm', f: 100, ten: 'hundreds' }, cm: { big: 'cm', small: 'mm', f: 10, ten: 'tens' } };
  const S1 = [['m', 2, 0], ['m', 5, 0], ['m', 300], ['m', 700], ['m', 1, 50], ['m', 2, 35], ['m', 3, 8], ['m', 6, 4]];
  const S2 = [['cm', 3, 0], ['cm', 8, 0], ['cm', 10, 0], ['cm', 60], ['cm', 90], ['cm', 2, 5], ['cm', 6, 4], ['cm', 7, 1]];
  // problems: op with both lengths in the same unit; same: the one to change first ([unit, big, small]); raw: what comes out
  // when the numbers are taken as they are read; act: the tip when he adds instead of taking away, or the other way round
  const PROBS = [
    { id: 'ribbon', x: 45, op: '+', y: 38, u: 'cm', t: 'A red ribbon is 45 cm long. A blue ribbon is 38 cm long. How long are they altogether?', act: 'Put the two ribbons end to end. Is that longer or shorter than the red one?' },
    { id: 'rope', x: 120, op: '−', y: 35, u: 'cm', t: 'Atlas has a rope 120 cm long. He chews off 35 cm. How long is the rope now?', act: 'He chews off 35 cm. Is the rope longer or shorter now?' },
    { id: 'mum', x: 165, op: '−', y: 55, u: 'cm', t: 'Mum is 165 cm tall. Atlas is 55 cm tall. How much taller is Mum?', act: 'Mum and Atlas stand side by side. How much of Mum is above Atlas’s head?' },
    { id: 'snail', x: 48, op: '+', y: 27, u: 'cm', t: 'A snail crawls 48 cm. Then it crawls 27 cm more. How far does it crawl altogether?', act: 'The snail keeps going. Has it crawled more than 48 cm or less?' },
    { id: 'desk', x: 120, op: '+', y: 50, u: 'cm', same: ['m', 1, 20], raw: [71], t: 'A desk is 1 m 20 cm wide. A shelf is 50 cm wide. How wide are they altogether, in centimetres?', act: 'Put the desk and the shelf side by side. Is that wider or narrower than the desk?' },
    { id: 'plank', x: 200, op: '−', y: 60, u: 'cm', same: ['m', 2, 0], raw: [58, 62], t: 'A plank is 2 m long. Dad cuts off 60 cm. How many centimetres are left?', act: 'Dad cuts off 60 cm. Is the plank longer or shorter now?' },
    { id: 'worm', x: 75, op: '−', y: 40, u: 'mm', same: ['cm', 4, 0], raw: [71, 79], t: 'A caterpillar is 4 cm long. A worm is 75 mm long. How many millimetres longer is the worm?', act: 'Put them side by side. How much of the worm sticks out?' },
    { id: 'book', x: 20, op: '+', y: 6, u: 'mm', same: ['cm', 2, 0], raw: [8, 4], t: 'A book is 2 cm thick. A notebook is 6 mm thick. How thick are they altogether, in millimetres?', act: 'Put the notebook on top of the book. Is the pile thicker or thinner than the book?' }
  ];
  // figures: the corners (real proportions) and the sides in order around; show: the sides with their length written; sum: the sum of the note
  const FIGURES = [
    { id: 'tri345', v: [[0, 0], [4, 0], [0, 3]], s: [4, 5, 3], show: [0, 1, 2], sum: [3, 4, 5], c: '#FFE08A' },
    { id: 'tri664', v: [[0, 0], [4, 0], [2, 5.657]], s: [4, 6, 6], show: [0, 1, 2], sum: [6, 6, 4], c: '#B8E6C4' },
    { id: 'quad', v: [[0, 0], [8, 0], [6.78, 6.89], [1.93, 5.68]], s: [8, 7, 5, 6], show: [0, 1, 2, 3], sum: [7, 5, 6, 8], c: '#D9C8FF' },
    rect(6, 4, [0, 1, 2, 3], '#BFDDFF'), rect(9, 3, [0, 1], '#FFC9D6'), rect(10, 7, [0, 1], '#FFD3A8'),
    { id: 'square8', v: [[0, 0], [8, 0], [8, 8], [0, 8]], s: [8, 8, 8, 8], show: [0], sum: [8, 8, 8, 8], c: '#B5EBE6', sign: 'square', one: true },
    { id: 'penta4', v: penta(4), s: [4, 4, 4, 4, 4], show: [0], sum: [4, 4, 4, 4, 4], c: '#FFE08A', sign: 'All the sides are the same.', one: true }
  ];
  function rect(w, h, show, c) { return { id: `rect${w}x${h}`, v: [[0, 0], [w, 0], [w, h], [0, h]], s: [w, h, w, h], show, sum: [w, h, w, h], c, lw: [w, h] }; }
  function penta(a) {                          // regular, with a flat side at the bottom
    const R = a / (2 * Math.sin(Math.PI / 5));
    return [0, 1, 2, 3, 4].map((i) => { const t = (-126 + 72 * i) * Math.PI / 180; return [R * Math.cos(t), R * Math.sin(t)].map((x) => Math.round(x * 1000) / 1000); });
  }
  const WORDS = {                              // [sentence, Spanish, word, the word with its trap marked]
    1: [['A door is about 2 ___ tall.', 'metros', 'metres', 'met[re]s'], ['My ruler is 30 ___ long.', 'centímetros', 'centimetres', 'centimet[re]s']],
    2: [['An ant is about 5 ___ long.', 'milímetros', 'millimetres', 'mi[ll]imet[re]s']],
    4: [['The ___ is the distance all the way around a shape.', 'perímetro', 'perimeter', 'perimet[er]'], ['The ___ of the rope is 3 metres.', 'el largo', 'length', 'le[ng]th'],
      ['The ___ of the road is 6 metres.', 'el ancho', 'width', 'wi[dth]']]
  };
  const FCONV = [['m', 6, 0], ['m', 800], ['m', 4, 5], ['cm', 5, 3], ['cm', 70]];
  const FPROBS = [
    { id: 'snake', x: 100, op: '−', y: 35, u: 'cm', same: ['m', 1, 0], raw: [34, 36], t: 'A snake is 1 m long. A lizard is 35 cm long. How many centimetres longer is the snake?', act: 'Put them side by side. How much of the snake sticks out?' },
    { id: 'string', x: 64, op: '+', y: 28, u: 'cm', t: 'Feli uses 64 cm of string. Then he uses 28 cm more. How much string does he use altogether?', act: 'He uses 64 cm, then some more. Is that more than 64 cm or less?' }
  ];
  const FFIGS = [rect(8, 5, [0, 1], '#BFDDFF'), { id: 'tri779', v: [[0, 0], [9, 0], [4.5, 5.362]], s: [9, 7, 7], show: [0, 1, 2], sum: [7, 7, 9], c: '#B8E6C4' }];
  const GARDEN = { id: 'garden', t: 'A garden is a rectangle. It is 12 m long and 6 m wide. How long is the fence all the way around it?', s: [12, 6, 12, 6], sum: [12, 6, 12, 6], lw: [12, 6], u: 'm' };

  // ---- Atlas's tips (tables of the ficha, in their order), with the numbers on the screen ----
  function convTip(c, typed, v) {
    const U = UNITS[c[0]], F = U.f, B = U.big, S = U.small;
    if (c.length === 2) {                      // 300 cm = ? m
      const n = c[1]; return v === n || v === n * 10 || v === n / 10 ? `${F} ${S} make 1 ${B}. How many ${U.ten} are in ${n}?` : null;
    }
    const [, a, b] = c, A = a * F;
    if (b && typed === `${a}${b}`) return `${a} ${B} is ${A} ${S}. Then add the ${b} ${S}: ${A} + ${b}.`;
    if (v === a * (F === 100 ? 10 : 100) + b) return a === 1 ? `1 ${B} is ${F} ${S}. Then add the ${b} ${S}: ${A} + ${b}.` : `1 ${B} is ${F} ${S}, so ${a} ${B} is ${a} ${U.ten}.`;
    if (b && v === A) return `That’s the ${a} ${B}. Now add the ${b} ${S}.`;
    return null;
  }
  const named = (c) => `${c[1]} ${UNITS[c[0]].big}${c[2] ? ` ${c[2]} ${UNITS[c[0]].small}` : ''}`;       // 1 m 20 cm
  const small = (c) => `${c[1] * UNITS[c[0]].f + c[2]} ${UNITS[c[0]].small}`;                              // 120 cm
  const AMER = { metres: 'meters', centimetres: 'centimeters', millimetres: 'millimeters' };
  function wordTip(t, w) {
    if (AMER[w]) {
      if (t === AMER[w] || t + 's' === AMER[w]) return `In British English it’s ${w}: r-e, then s.`;
      if (t + 's' === w) return 'More than one: add an s.';
    }
    if (w === 'perimeter' && t === 'perimetre') return 'Perimeter ends in -er: pe-rim-e-ter.';
    if (w === 'length' && (t === 'lenght' || t === 'lenth')) return 'Length: l-e-n-g-t-h. It comes from long: you can see the n-g.';
    if (w === 'width' && (t === 'widht' || t === 'wideth')) return 'Width: w-i-d-t-h. It comes from wide.';
    return null;
  }
  const PROB = {}; PROBS.concat(FPROBS).forEach((p) => { PROB[p.id] = p; });
  function tip(typed, answer, ex) {
    const L = ex && ex.len; if (!L) return null;
    const t = String(typed).trim().toLowerCase();
    if (L.word) return wordTip(t, L.word);
    if (!/^\d+$/.test(t)) return null;
    const v = Number(t);
    if (L.conv) return convTip(L.conv, t, v);
    if (L.prob) {
      const p = PROB[L.prob];
      if (p.raw && p.raw.includes(v)) return `Use the same unit first: ${named(p.same)} = ${small(p.same)}.`;
      return v === (p.op === '+' ? Math.abs(p.x - p.y) : p.x + p.y) ? p.act : null;
    }
    const add = L.sum.join(' + ');             // perimeter
    if (L.lw && v === L.lw[0] + L.lw[1]) return 'That’s only two sides. A rectangle has four: the opposite sides are the same length.';
    if ((L.lw && v === L.lw[0] * L.lw[1]) || (L.sum.length === 4 && L.one && v === L.sum[0] * L.sum[0])) return `Perimeter is the distance around. Add all the sides: ${add}.`;
    if (L.one && v === L.sum[0]) return 'That’s one side. Walk all the way around: how many sides are there?';
    return null;
  }

  // ---- the figure: light fill, thick black outline, each length outside its side, always horizontal ----
  // walked: the sides already touched (null when there is nothing to touch); done: every length can be read
  const W = 410, H = 400;
  function svg(f, walked, done) {
    const xs = f.v.map((p) => p[0]), ys = f.v.map((p) => p[1]), x0 = Math.min(...xs), y0 = Math.min(...ys), w = Math.max(...xs) - x0, h = Math.max(...ys) - y0;
    const k = Math.min((W - 176) / w, (H - 110) / h), ox = (W - w * k) / 2, oy = (H + h * k) / 2, r1 = (n) => Math.round(n * 10) / 10;
    const P = f.v.map(([x, y]) => [r1(ox + (x - x0) * k), r1(oy - (y - y0) * k)]), n = P.length;
    const cx = P.reduce((a, p) => a + p[0], 0) / n, cy = P.reduce((a, p) => a + p[1], 0) / n;
    let g = `<polygon points="${P.map((p) => p.join(',')).join(' ')}" fill="${f.c}" stroke="#1B2540" stroke-width="8" stroke-linejoin="round"/>`, labels = '', taps = '';
    P.forEach((a, i) => {
      const b = P[(i + 1) % n], len = Math.hypot(b[0] - a[0], b[1] - a[1]), mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2;
      let nx = (b[1] - a[1]) / len, ny = -(b[0] - a[0]) / len; if (nx * (mx - cx) + ny * (my - cy) < 0) { nx = -nx; ny = -ny; }
      const on = !!walked && walked.includes(i), text = `${f.s[i]} cm`, hw = text.length * 7.5, d = 14 + Math.abs(nx) * hw + Math.abs(ny) * 13, tx = r1(mx + nx * d), ty = r1(my + ny * d);
      if (on) g += `<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="#2F6FED" stroke-width="12" stroke-linecap="round"/>`;
      if (f.show.includes(i) || on || done) labels += `<text x="${tx}" y="${ty}" text-anchor="middle" dominant-baseline="central" font-family="'Baloo 2',sans-serif" font-weight="800" font-size="28" fill="${on ? '#1D4FBF' : '#1B2540'}">${text}</text>`;
      if (walked && !done) {                   // wider than the line, for a finger: from well outside to a little inside
        taps += `<line class="fside" data-side="${i}" role="button" aria-label="Side ${i + 1}" x1="${r1(a[0] + nx * 12)}" y1="${r1(a[1] + ny * 12)}" x2="${r1(b[0] + nx * 12)}" y2="${r1(b[1] + ny * 12)}" stroke="#000" stroke-opacity="0" stroke-width="68" pointer-events="stroke"/>`;
      }
    });
    return `<svg class="lfig" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="Shape with ${n} sides">${g}${labels}${taps}</svg>${f.sign ? `<div class="lsign">${esc(f.sign)}</div>` : ''}`;
  }
  // the sum that grows while he walks around: 9 + … → 9 + 3 + 9 + 3 = ?
  const walkSum = (f, walked, done) => { const all = walked.length === f.s.length; return `<div class="tsent lsum">${walked.map((i) => f.s[i]).join(' + ')}${all ? ` = ${done ? f.s.reduce((a, b) => a + b, 0) : gap}` : `${walked.length ? ' + ' : ''}<span class="gapw">…</span>`}</div>`; };
  window.FIGS = { svg, walkSum };

  // ---- exercises ----
  const num = (id, R, unit, o) => Object.assign({ kind: 'free', numeric: true, wipeAll: true, id: 'len-' + id, answer: String(R), answerText: `${R} ${unit}`, after: unit, tips: 'len',
    hint: 'Almost! Try again.' }, o);          // no tip for that mistake: the usual «fix the red ones» makes no sense, the line is rubbed out
  function convLine(c) {                       // the question, the unit of the answer and the answer
    const U = UNITS[c[0]]; return c.length === 2 ? { q: `${c[1]} ${U.small}`, u: U.big, r: c[1] / U.f } : { q: named(c), u: U.small, r: c[1] * U.f + c[2] };
  }
  function convEx(c, fact) {
    const { q, u, r } = convLine(c), U = UNITS[c[0]];
    return num(c.join('-'), r, u, { bones: 2, len: { conv: c }, explain: `${q} = ${r} ${u}`,
      prompt: (fact ? `<div class="mfact lfact">1 ${U.big} = ${U.f} ${U.small}</div>` : '') + `<div class="tsent csum">${q} = ${gap} ${u}</div>` });
  }
  function probEx(p, help) {
    const R = p.op === '+' ? p.x + p.y : p.x - p.y, text = `<div class="tprob">${esc(p.t)}</div>`;
    const base = (extra) => num('p-' + p.id, R, p.u, Object.assign({ bones: 3, len: { prob: p.id }, prompt: text, explain: `${p.x} ${p.op} ${p.y} = ${R} ${p.u}` }, extra));
    const e = base({ read: true });
    if (help && p.same) {                      // «Same unit»: only the changing step; it stays on the screen, and it never says + or −
      const c = convLine(p.same);
      e.helpLabel = 'Same unit'; e.helpSay = 'Use the same unit first.';
      e.helpSteps = [num('u-' + p.id, c.r, c.u, { chip: 'Same unit', len: { conv: p.same }, explain: `${c.q} = ${c.r} ${c.u}`, prompt: `${text}<div class="mhead sm lsame">${c.q} = ${gap} ${c.u}</div>` }),
        base({ prompt: `${text}<div class="mhead sm lsame ok">${c.q} = ${c.r} ${c.u}</div>` })];
    }
    return e;
  }
  function figEx(f, walk) {
    const R = f.sum.reduce((a, b) => a + b, 0), sum = f.sum.join(' + ');
    const e = num('f-' + f.id, R, 'cm', { bones: 2, len: { sum: f.sum, lw: f.lw, one: f.one }, explain: `${sum} = ${R} cm`,
      fig: { v: f.v, s: f.s, show: f.show, c: f.c, sign: f.sign }, prompt: `<div class="tsent lsum">Perimeter = ${gap}</div>`, donePrompt: `<div class="tsent lsum">${sum} = ${R}</div>` });
    if (walk) { e.walk = true; delete e.donePrompt; }
    return e;
  }
  function gardenEx() {
    const g = GARDEN, R = g.sum.reduce((a, b) => a + b, 0);
    return num('p-garden', R, g.u, { bones: 3, read: true, len: { sum: g.sum, lw: g.lw }, prompt: `<div class="tprob">${esc(g.t)}</div>`, explain: `${g.sum.join(' + ')} = ${R} m` });
  }
  function wordEx([s, es, w, mark]) {          // as in «Tricky words», lesson 2: free «Look, cover, write» after 2 failed Checks
    const tail = `<div class="tadj">(${esc(es)})</div>`;
    return { kind: 'free', id: 'len-w-' + w, answer: w, answerText: w, tips: 'len', len: { word: w }, lookHelp: true, chip: 'Words', es,
      mark: esc(mark).replace(/\[/g, '<b class="hd">').replace(/\]/g, '</b>'), explain: s.replace('___', w),
      prompt: `<div class="tsent">${esc(s).replace('___', GAP)}</div>${tail}`,
      donePrompt: `<div class="tsent">${esc(s).replace('___', `<b class="vp">${esc(w)}</b>`)}</div>${tail}` };
  }

  const two = (a, b, da, db, ca, cb) => ({ lessons: [a, b], lessonDesc: [da, db], chip: [ca || a, cb || b] });
  const STAGE_LESSONS = [
    two('Metres and centimetres with Atlas', 'Metres and centimetres', 'Write the same length in metres or in centimetres. Atlas helps you', 'Write the same length, without help. Then write the words', 'Metres and centimetres'),
    two('Centimetres and millimetres with Atlas', 'Centimetres and millimetres', 'Write the same length in centimetres or in millimetres. Atlas helps you', 'Write the same length, without help. Then write the word', 'Centimetres and millimetres'),
    two('Solve it with help', 'Solve it', 'Read the problem and write the answer. Press «Same unit» if you want help', 'Read the problem and write the answer', 'Solve it'),
    two('All the way around', 'Perimeter', 'Touch every side of the shape, then add them all', 'How long is it all the way around? Then write the words')];
  const LENGTH = {
    id: 'length', lang: 'en', title: 'Length and perimeter', sub: '2 m 35 cm = 235 cm', color: '#0B7285',
    stages: [{ label: 'Metres and centimetres' }, { label: 'Centimetres and millimetres' }, { label: 'Add and subtract lengths' }, { label: 'Perimeter' }],
    lessons: STAGE_LESSONS[0].lessons, lessonDesc: STAGE_LESSONS[0].lessonDesc, chip: STAGE_LESSONS[0].chip,
    stageLessons: STAGE_LESSONS,
    plan(stage, lesson) {
      let list;
      if (stage < 2) list = shuffle([S1, S2][stage]).map((c) => convEx(c, lesson === 0));
      else if (stage === 2) {                  // with help: first the 4 with one unit, then the 4 with two
        const ps = lesson === 0 ? shuffle(PROBS.filter((p) => !p.same)).concat(shuffle(PROBS.filter((p) => p.same))) : shuffle(PROBS);
        list = ps.map((p) => probEx(p, lesson === 0));
      } else list = shuffle(FIGURES).map((f) => figEx(f, lesson === 0));
      if (lesson === 0 && stage === 2) list[0].start = 'Check the units first. Are they the same?';
      if (lesson === 0 && stage === 3) list[0].start = 'Perimeter: all the way around!';
      return lesson === 1 && WORDS[stage + 1] ? list.concat(WORDS[stage + 1].map(wordEx)) : list;
    },
    final() {
      return shuffle(FCONV.map((c) => convEx(c, false)).concat(FPROBS.map((p) => probEx(p, false)), FFIGS.map((f) => figEx(f, false)), [gardenEx()]))
        .map((e) => Object.assign(e, { chip: 'Mixed' }));
    },
    finalName: 'Mixed',
    finalDesc: '10 at random: metres, centimetres, millimetres, problems and perimeter. Atlas has 5 bones for the whole challenge.'
  };

  window.LEVEL_TIPS = Object.assign(window.LEVEL_TIPS || {}, { len: tip });
  // on the English map, right after «Multiply: split it»
  const en = window.LEVELS.en, at = en.findIndex((l) => l.id === 'multiply');
  en.splice(at >= 0 ? at + 1 : en.length, 0, LENGTH);
  window.LENGTH_TEST = { S1, S2, PROBS, FIGURES, WORDS, FCONV, FPROBS, FFIGS, GARDEN, tip, plan: LENGTH.plan, final: LENGTH.final };   // for automated tests
})();
