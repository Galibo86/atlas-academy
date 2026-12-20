// Atlas Academy — English · Maths: «Fractions» (ficha D-20261220-fractions, note C-20261220-01).
// A fraction in words (three quarters) and in figures (3/4), what is missing to make one whole, and a fraction of a group
// (3/4 of 20 = 15). Reuses the free line with space and hyphen (stage 1), the digit keypad with one answer line and the
// steps of «Multiply: split it» (stage 4), free «Look, cover, write» (stage 1) and the card of «More, most and the best».
// New, all in code (no assets): the bar (SVG, always the same length, equal parts, the blue ones striped) and the fraction
// with two gaps, top and bottom (kind 'frac', handled in ui.js): same width always, the bottom one first, no jumping.
(function () {
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const gap = '<span class="gapw">?</span>';

  // ---- content of the note, unchanged ----
  const NUM = ['', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'];
  const PART = { 2: ['half', 'halves'], 3: ['third', 'thirds'], 4: ['quarter', 'quarters'], 5: ['fifth', 'fifths'], 6: ['sixth', 'sixths'], 8: ['eighth', 'eighths'], 10: ['tenth', 'tenths'] };
  const S1 = [[1, 2], [1, 3], [1, 4], [1, 5], [1, 8], [1, 10], [2, 3], [3, 4], [2, 5], [3, 5], [5, 8], [7, 10]];   // say it in words
  const S2 = [[1, 3], [1, 4], [1, 6], [2, 3], [3, 4], [2, 5], [5, 6], [3, 8], [7, 8], [9, 10]];                   // write the fraction
  const S3 = [[1, 4], [2, 3], [2, 5], [5, 6], [3, 8], [7, 10], [1, 8], [4, 5]];                                     // blue → white
  const ONE = [[2, 18], [3, 12], [4, 20], [8, 24], [3, 27], [4, 32], [8, 40], [5, 30]];                             // 1/d of T
  const MORE = [[2, 3, 12], [3, 4, 20], [3, 8, 24], [2, 3, 27], [3, 4, 32], [5, 8, 40], [2, 5, 30], [3, 4, 36]];   // n/d of T (3/4 of 36: specialist, 2026-12-20)
  // final: [the words], the three problems with a fraction, two sums and three problems of a group
  const FWORDS = [[4, 5], [3, 8]];
  const FFRAC = [
    { id: 'pizza', n: 3, d: 8, t: 'A pizza is cut into 8 equal slices. Feli eats 3 slices. What fraction of the pizza does he eat?',
      rev: 'All the equal slices go at the bottom: 8. The ones he eats go at the top: 3.', all: 'The bottom number is all the equal slices: eaten and left. Count them all: 8.',
      other: 'Read the question again: what fraction of the pizza does he eat?' },
    { id: 'cake', n: 1, d: 6, t: 'A cake is cut into 6 equal pieces. 5 pieces are gone. What fraction is left?',
      rev: 'All the equal pieces go at the bottom: 6. The one that is left goes at the top: 1.', all: 'The bottom number is all the equal pieces: gone and left. Count them all: 6.',
      other: 'Read the question again: what fraction is left?' },
    { id: 'ribbon', n: 7, d: 10, t: '3/10 of a ribbon is red. The rest is blue. What fraction is blue?',
      rev: 'All the equal parts go at the bottom: 10. The blue ones go at the top: 7.', all: 'The bottom number is all the equal parts: red and blue. Count them all: 10.',
      other: 'Read the question again: what fraction is blue?' }];
  const FSUMS = [[1, 4, 28], [2, 3, 15]];
  const FGROUP = [
    { id: 'biscuits', n: 1, d: 3, T: 18, unit: 'biscuits', t: 'Atlas has got 18 dog biscuits. He eats one third of them. How many does he eat?', q: 'how many does he eat?' },
    { id: 'children', n: 3, d: 4, T: 24, unit: 'children', t: 'There are 24 children in the class. Three quarters of them walk to school. How many children walk to school?', q: 'how many children walk to school?' },
    { id: 'crayons', n: 3, d: 8, T: 40, unit: 'crayons', t: 'There are 40 crayons in a box. Three eighths of them are blue. How many blue crayons are there?', q: 'how many blue crayons are there?' }];

  const words = (n, d) => `${NUM[n]} ${PART[d][n === 1 ? 0 : 1]}`;
  const article = (d) => (d === 8 ? 'an' : 'a');
  // the fraction with one figure above the other (in Atlas's bubble it goes on one line: 3/4)
  const vf = (n, d, cls) => `<span class="vf${cls ? ' ' + cls : ''}"><span>${n}</span><span>${d}</span></span>`;
  const vfText = (s) => esc(s).replace(/(\d+)\/(\d+)/g, (_, a, b) => vf(a, b, 'sm'));

  // ---- the bar: always the same length, equal parts, the blue ones together from the left, striped (seen without colour too)
  // b: { d, n, T (the total above, with a brace), each (the value written in every part) }
  let uid = 0;
  function bar(b, opt) {
    opt = opt || {};
    const W = opt.w || 480, H = opt.h || 84, sw = opt.small ? 4 : 6, top = b.T != null ? 64 : 0, id = 'fstr' + (++uid);
    const x0 = sw / 2, y0 = top + sw / 2, w = W - sw, h = H - sw, pw = w / b.d, r = (v) => Math.round(v * 10) / 10;
    let g = `<defs><pattern id="${id}" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="14" height="14" fill="#7DB0FF"/><rect width="6" height="14" fill="#2F6FED"/></pattern></defs>`;
    for (let i = 0; i < b.d; i++) g += `<rect x="${r(x0 + i * pw)}" y="${y0}" width="${r(pw)}" height="${h}" fill="${i < b.n ? `url(#${id})` : '#fff'}"/>`;
    for (let i = 1; i < b.d; i++) g += `<line x1="${r(x0 + i * pw)}" y1="${y0}" x2="${r(x0 + i * pw)}" y2="${y0 + h}" stroke="#1B2540" stroke-width="${sw - 2}"/>`;
    g += `<rect x="${x0}" y="${y0}" width="${w}" height="${h}" fill="none" stroke="#1B2540" stroke-width="${sw}" rx="4"/>`;
    if (b.each != null) for (let i = 0; i < b.d; i++) {
      g += `<text x="${r(x0 + (i + 0.5) * pw)}" y="${y0 + h / 2}" text-anchor="middle" dominant-baseline="central" font-family="'Baloo 2',sans-serif" font-weight="800" font-size="${b.d > 6 ? 26 : 32}" fill="#1B2540" stroke="#fff" stroke-width="6" paint-order="stroke">${b.each}</text>`;
    }
    if (top) {                                  // the brace with the total: the whole bar is 20
      const m = W / 2, yb = top - 8;
      g += `<path d="M${x0 + 2} ${yb} q0 -12 12 -12 H${m - 14} q12 0 14 -14 q2 14 14 14 H${W - x0 - 14} q12 0 12 12" fill="none" stroke="#1B2540" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`;
      g += `<text x="${m}" y="${yb - 36}" text-anchor="middle" dominant-baseline="central" font-family="'Baloo 2',sans-serif" font-weight="800" font-size="34" fill="#1B2540">${b.T}</text>`;
    }
    return `<svg class="fbar${opt.small ? ' sm' : ''}" viewBox="0 0 ${W} ${H + top}" width="${W}" height="${H + top}" role="img" aria-label="A bar cut into ${b.d} equal parts, ${b.n} blue">${g}</svg>`;
  }
  window.FRAC = { bar };

  // ---- Atlas's tips (tables of the ficha, in their order), with the numbers on the screen ----
  const FIFTH = 'Five changes: fifth.', EIGHTH = 'Eighth: eight + h.', QUARTER = 'Quarter has got an r in the middle too: quar-ter.';
  const MISSPELT = { fith: [5, FIFTH], fiveth: [5, FIFTH], eigth: [8, EIGHTH], eightth: [8, EIGHTH], quater: [4, QUARTER], quarta: [4, QUARTER] };
  const clean = (s) => String(s).toLowerCase().replace(/[-‐]/g, ' ').replace(/\s+/g, ' ').trim();
  // the typed words as [number word, part word]; in «Say it with Atlas» the number word is already written
  function parse(s, fr) { const w = clean(s).split(' '); return fr.given ? [NUM[fr.n], w.join(' ')] : w.length === 1 ? [null, w[0]] : [w[0], w.slice(1).join(' ')]; }
  const okNum = (a, n) => a === NUM[n] || (n === 1 && (a === 'a' || a === 'an'));
  // no bone lost: «fourth» (American English) and the part word alone
  function near(s, ex) {
    const fr = ex.fr; if (!fr || fr.k !== 'words') return null;
    const [a, w] = parse(s, fr);
    if (fr.d === 4 && (w === 'fourth' || w === 'fourths') && (fr.given || okNum(a, fr.n))) return 'That is American English. In British English we say quarter.';
    if (!fr.given && a === null && (w === PART[fr.d][0] || w === PART[fr.d][1])) return `How many ${PART[fr.d][1]}? Say the number too.`;
    return null;
  }
  function wordTip(s, fr) {
    const [a, w] = parse(s, fr), sing = PART[fr.d][0], plur = PART[fr.d][1], want = fr.n === 1 ? sing : plur;
    const base = w.replace(/s$/, '');
    const m = MISSPELT[base] || MISSPELT[w]; if (m && m[0] === fr.d) return m[1];
    if (fr.d === 10 && (w === 'ten' || w === 'tens')) return 'Tens are 10, 20, 30. This part is a tenth: ten + th.';
    if (fr.d === 8 && (w === 'eight' || w === 'eights')) return EIGHTH;
    if (fr.given || okNum(a, fr.n)) {
      if (w === sing && want === plur) return `There are ${fr.n} of them: ${words(fr.n, fr.d)}.`;
      if (w === plur && want === sing) return `There is only 1: ${words(1, fr.d)}.`;
    }
    if (NUM.indexOf(base) > 0 || NUM.indexOf(w) > 0) return `One of ${fr.d} equal parts is ${article(fr.d)} ${sing}.`;   // two three, one five
    return null;
  }
  // two gaps: typed is «n/d» («?» for a gap that was not typed); fr.ctx: 'blue' (stage 2), 'white' (stage 3) or a problem
  function fracTip(typed, ex) {
    const fr = ex.fr, [ts, bs] = typed.split('/'), t = Number(ts), b = Number(bs), N = fr.n, D = fr.d;
    const P = fr.prob ? FFRAC.find((p) => p.id === fr.prob) : null;
    const allTip = P ? P.all : `The bottom number is all the equal parts: blue and white. Count them all: ${D}.`;
    const againTip = fr.ctx === 'white' ? 'Count the white parts again.' : P ? null : 'Count the blue parts again.';
    const otherTip = fr.ctx === 'white' ? `That is the blue part. How many ${PART[D][1]} are white?` : P ? P.other : 'Those are the white parts. Count the blue ones.';
    if (ex.gaps.length === 1) {                // «Count the parts», «Make one whole with Atlas»: the tip comes from that gap
      if (ex.gaps[0] === 'bot') return b !== D ? allTip : null;
      return t === D - N ? otherTip : againTip;
    }
    if (t === D && b === N && N !== D) {        // upside down
      if (P) return P.rev;
      return `All the equal parts go at the bottom: ${D}. The ${fr.ctx === 'white' ? 'white' : 'blue'} ones go at the top: ${N}.`;
    }
    if (b !== D && ((t === N && b === D - N) || (t === D - N && b === N))) return allTip;      // one part over the other
    if (b === D && t === D - N) return otherTip;                                                // the other part
    if (b !== D) return allTip;                                                                 // the bottom one, counted wrong
    return againTip;                                                                            // bottom right, top wrong
  }
  // one line of figures: n/d of T
  function groupTip(v, fr) {
    const { n, d, T } = fr, one = T / d, R = one * n;
    const shareOne = `Share ${T} into ${d} equal groups. How many are in one group?`;
    const shareMore = `Share ${T} into ${d} equal groups. You need ${n} of those groups.`;
    if (n > 1 && v === one) return `${one} is ${words(1, d)}. You need ${words(n, d)}: ${n} lots of ${one}.`;
    const P = fr.prob ? FGROUP.find((p) => p.id === fr.prob) : null;
    if (P && v === T - R) return `Read the question again: ${P.q}`;
    if (v === T - d || v === T - n) return n > 1 ? shareMore : shareOne;
    if (!P && v === T - R) return n > 1 ? shareMore : shareOne;                                // 1/3 of 12 = 8
    if (n > 1 && v === T / n) return shareMore;                                                  // 2/3 of 12 = 6
    return null;
  }
  function tip(typed, answer, ex) {
    const fr = ex && ex.fr; if (!fr) return null;
    if (fr.k === 'words') return wordTip(typed, fr);
    if (ex.kind === 'frac') return fracTip(typed, ex);
    const v = Number(String(typed).trim()); if (!/^\d+$/.test(String(typed).trim())) return null;
    return groupTip(v, fr);
  }

  // ---- exercises ----
  function wordsEx(n, d, given, fin) {         // the bar and the fraction; Feli writes the words (in lesson 1 the number word is there)
    const w = words(n, d), alts = [w.replace(' ', '-')];
    if (n === 1) ['a', 'an'].forEach((a) => { alts.push(`${a} ${PART[d][0]}`, `${a}-${PART[d][0]}`); });
    const e = { kind: 'free', id: `fw-${n}-${d}`, bones: fin ? undefined : 5, tips: 'frac', answer: given ? PART[d][n === 1 ? 0 : 1] : w, answerText: w, retoWord: w,
      alts: given ? [] : alts, lookHelp: !fin, fr: { k: 'words', n, d, given },
      prompt: `<div class="frow">${bar({ d, n }, { h: 72 })}<span class="feq">${vf(n, d)}</span></div>`,
      explain: `${n}/${d} = ${w}` };
    if (given) e.before = NUM[n];
    return e;
  }
  const fracBase = (id, n, d, o) => Object.assign({ kind: 'frac', numeric: true, id, top: String(n), bot: String(d), answer: `${n}/${d}`, answerText: `${n}/${d}`, tips: 'frac', bones: 3, gaps: ['bot', 'top'], hint: 'Almost! Try again.' }, o);
  function writeEx(n, d) {                     // stage 2, lesson 2: the bar, both gaps
    return fracBase(`fb-${n}-${d}`, n, d, { fr: { k: 'frac', n, d, ctx: 'blue' }, fbar: { d, n }, prompt: '<div class="tsent">What fraction is blue?</div>', explain: `${n} of ${d} equal parts are blue: ${n}/${d}` });
  }
  function countEx(n, d) {                     // stage 2, lesson 1: «How many equal parts?» → bottom; «How many are blue?» → top
    const fr = { k: 'frac', n, d, ctx: 'blue' }, explain = `${n} of ${d} equal parts are blue: ${n}/${d}`;
    return { kind: 'problem', id: `fc-${n}-${d}`, bones: 3, explain, steps: [
      fracBase(`fc-${n}-${d}`, n, d, { gaps: ['bot'], fr, fbar: { d, n }, chip: 'Count the parts', prompt: '<div class="tsent">How many equal parts?</div>', explain }),
      fracBase(`fc-${n}-${d}`, n, d, { gaps: ['top'], fixed: { bot: String(d) }, fr, fbar: { d, n }, chip: 'Count the parts', prompt: '<div class="tsent">How many are blue?</div>', explain })] };
  }
  function wholeEx(b, d, help) {               // stage 3: b/d is blue; the white part makes one whole
    const n = d - b;
    return fracBase(`fh-${b}-${d}`, n, d, { gaps: help ? ['top'] : ['bot', 'top'], fixed: help ? { bot: String(d) } : undefined, fr: { k: 'frac', n, d, ctx: 'white' }, fbar: { d, n: b },
      prompt: `<div class="tsent">${vf(b, d, 'sm')} is blue. What fraction is white?</div>`, explain: `${b}/${d} blue and ${n}/${d} white make one whole` });
  }
  const num = (id, R, o) => Object.assign({ kind: 'free', numeric: true, wipeAll: true, id, answer: String(R), answerText: String(R), tips: 'frac', hint: 'Almost! Try again.' }, o);
  const ofLine = (n, d, T) => `<div class="tsent csum fsum">${vf(n, d)} of ${T} = ${gap}</div>`;
  const groupExplain = (n, d, T) => (n === 1 ? `${T} ÷ ${d} = ${T / d}` : `${T} ÷ ${d} = ${T / d}, so ${n}/${d} of ${T} = ${n} × ${T / d} = ${n * T / d}`);
  function oneEx(d, T, withBar) {              // stage 4: one part (with the bar: the total above, one part blue)
    return num(`fg-1-${d}-${T}`, T / d, { bones: 3, fr: { k: 'group', n: 1, d, T }, fbar: withBar ? { d, n: 1, T } : undefined, prompt: ofLine(1, d, T), explain: groupExplain(1, d, T) });
  }
  function moreEx(n, d, T) {                   // stage 4, lesson 3 (and the final): only the sum and the line
    return num(`fg-${n}-${d}-${T}`, n * T / d, { bones: 3, fr: { k: 'group', n, d, T }, prompt: ofLine(n, d, T), explain: groupExplain(n, d, T) });
  }
  function stepsEx(n, d, T) {                  // stage 4, lesson 2: first one part, then all of them; the bar shows its 5s
    const one = T / d, explain = groupExplain(n, d, T);
    return { kind: 'problem', id: `fs-${n}-${d}-${T}`, bones: 3, explain, result: n * one, steps: [
      num(`fs-${n}-${d}-${T}`, one, { chip: 'One part', fr: { k: 'group', n: 1, d, T }, fbar: { d, n: 1, T }, prompt: ofLine(1, d, T) + `<div class="mfact">then ${vf(n, d, 'sm')} of ${T}</div>`, explain }),
      num(`fs-${n}-${d}-${T}`, n * one, { chip: 'All the parts', fr: { k: 'group', n, d, T }, fbar: { d, n, T, each: one }, prompt: `<div class="mfact fdone">${vf(1, d, 'sm')} of ${T} = <b class="mok">${one}</b></div>` + ofLine(n, d, T), explain })] };
  }
  function fracProbEx(p) {
    return fracBase(`fp-${p.id}`, p.n, p.d, { long: true, read: true, readSay: 'Read it twice. What does the question ask?', fr: { k: 'frac', n: p.n, d: p.d, prob: p.id },
      prompt: `<div class="tprob">${vfText(p.t)}</div>`, explain: `${p.n}/${p.d}` });
  }
  function groupProbEx(p) {
    const R = p.n * p.T / p.d;
    return num(`fp-${p.id}`, R, { bones: 3, long: true, read: true, readSay: 'Read it twice. What does the question ask?', after: p.unit, answerText: `${R} ${p.unit}`,
      fr: { k: 'group', n: p.n, d: p.d, T: p.T, prob: p.id }, prompt: `<div class="tprob">${esc(p.t)}</div>`, explain: `${groupExplain(p.n, p.d, p.T)} · ${R} ${p.unit}` });
  }

  // the card of stage 1 (only when entering lesson 1): six bars with one part blue and their words
  const rule = (stage, lesson) => (stage === 0 && lesson === 0 ? `<div class="frule">${[2, 3, 4, 5, 8, 10].map((d) => `<div class="fr1">${bar({ d, n: 1 }, { w: 300, h: 44, small: true })}<span>${words(1, d)}</span></div>`).join('')}</div>` : '');

  const L = (lessons, lessonDesc, chip) => ({ lessons, lessonDesc, chip: chip || lessons });
  const STAGE_L = [
    L(['Say it with Atlas', 'Say it in words'], ['Look at the bar and the fraction. The number word is there: write the other word', 'Look at the bar and the fraction. Write it in words'], ['Say it in words', 'Say it in words']),
    L(['Count the parts', 'Write the fraction'], ['How many equal parts? How many are blue? Write the fraction', 'Look at the bar and write the fraction'], ['Count the parts', 'Write the fraction']),
    L(['Make one whole with Atlas', 'Make one whole'], ['What fraction is white? The bottom number is there', 'What fraction is white? Write both numbers'], ['Make one whole', 'Make one whole']),
    L(['One part', 'More parts', 'Fractions of a group'], ['Share the total into equal parts: how many in one part?', 'First one part, then all the parts you need', 'Write the answer'], ['One part', 'More parts', 'Fractions of a group'])];
  function plan(stage, lesson) {
    if (stage === 0) {                         // first the six of one part, then the six of more, at random inside each group
      const unit = shuffle(S1.filter(([n]) => n === 1)), many = shuffle(S1.filter(([n]) => n > 1));
      return unit.concat(many).map(([n, d]) => wordsEx(n, d, lesson === 0));
    }
    if (stage === 1) return shuffle(S2).map(([n, d]) => (lesson === 0 ? countEx(n, d) : writeEx(n, d)));
    if (stage === 2) return shuffle(S3).map(([b, d]) => wholeEx(b, d, lesson === 0));
    if (lesson === 0) return shuffle(ONE).map(([d, T]) => oneEx(d, T, true));
    if (lesson === 1) return shuffle(MORE).map(([n, d, T]) => stepsEx(n, d, T));
    return shuffle(MORE.map(([n, d, T]) => moreEx(n, d, T)).concat(shuffle(ONE).slice(0, 2).map(([d, T]) => oneEx(d, T, false))));
  }
  function final() {
    return shuffle(FWORDS.map(([n, d]) => wordsEx(n, d, false, true)).concat(FFRAC.map(fracProbEx), FSUMS.map(([n, d, T]) => moreEx(n, d, T)), FGROUP.map(groupProbEx)))
      .map((e) => Object.assign(e, { chip: 'Mixed' }));
  }
  const FRACTIONS = {
    id: 'fractions', lang: 'en', title: 'Fractions', sub: '3/4 of 20 = 15', color: '#C2255C',
    stages: [{ label: 'Say it in words' }, { label: 'Write the fraction' }, { label: 'Make one whole' }, { label: 'Fractions of a group' }],
    lessons: STAGE_L[0].lessons, lessonDesc: STAGE_L[0].lessonDesc, chip: STAGE_L[0].chip, stageLessons: STAGE_L,
    plan, final, rule, ruleSay: 'Equal parts! Read the words, then start.',
    finalName: 'Mixed',
    finalDesc: '10 at random: fractions in words and in figures, problems and fractions of a group. Atlas has 5 bones for the whole challenge.'
  };

  window.LEVEL_TIPS = Object.assign(window.LEVEL_TIPS || {}, { frac: tip });
  window.LEVEL_NEAR = Object.assign(window.LEVEL_NEAR || {}, { frac: near });
  // last on the English map, behind «Length and perimeter»: it waits in staging until March (specialist, 2026-12-20)
  window.LEVELS.en.push(FRACTIONS);
  window.FRACTIONS_TEST = { S1, S2, S3, ONE, MORE, FWORDS, FFRAC, FSUMS, FGROUP, words, tip, near, plan, final };   // for automated tests
})();
