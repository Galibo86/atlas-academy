// Atlas Academy — English · «My hobbies» (ficha D-20261219-hobbies-ing, nota C-20261219-01 del especialista educativo,
// contenido sin cambios). Words and sentences for Feli's poster: the verb with -ing (dancing, swimming, skiing),
// play / do / go, like + -ing and always … never. Engine of «Present perfect»: Choose (buttons) → Spell it → Write it.
// Stage 2 never has boxes (they would tell play from go): the whole expression in a free line.
// Final «My poster»: 7 at random from the four stages + but / both / too (buttons).
(function () {
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
  const GAP = '<span class="gapw">___</span>';

  // ---- content of the note, unchanged ----
  // stage 1: the verbs by their rule: add (just -ing), e (drop the e), dbl (double the last letter), ski
  const RULES = { add: ['read', 'play', 'sing', 'draw'], e: ['dance', 'ride', 'skate', 'write'], dbl: ['swim', 'run', 'shop', 'jog'], ski: ['ski'] };
  const RULE = { listen: 'add', cycle: 'e' };                        // listen only in stage 3; cycle only in stage 2 (go cycling)
  Object.keys(RULES).forEach((r) => RULES[r].forEach((v) => { RULE[v] = r; }));
  const ing = (v) => (RULE[v] === 'e' ? v.slice(0, -1) : RULE[v] === 'dbl' ? v + v.slice(-1) : v) + 'ing';
  // the usual mistake of each rule: the other button of «Choose»
  const slip = (v) => (RULE[v] === 'add' ? v + v.slice(-1) + 'ing' : v === 'ski' ? 'sking' : v + 'ing');
  const S2 = { play: ['football', 'tennis', 'basketball', 'chess'], do: ['karate', 'gymnastics', 'exercises'], go: ['swimming', 'skiing', 'cycling', 'skating'] };
  const BALL = ['football', 'tennis', 'basketball'];
  const VERB = { swimming: 'swim', skiing: 'ski', cycling: 'cycle', skating: 'skate' };
  const S3 = [['I love ___ adventure books.', 'read'], ['My sister hates ___.', 'run'], ['We really like ___.', 'dance'], ['Atlas loves ___ in the sea.', 'swim'],
    ['I enjoy ___ to music.', 'listen'], ['Feli likes ___ in the Pyrenees.', 'ski'], ['Mum hates ___ on Saturdays.', 'shop'], ['Do you like ___?', 'draw']];
  const PCT = { always: 100, usually: 90, often: 70, sometimes: 50, never: 0 }, ADV = Object.keys(PCT);
  const S4 = [['Feli ___ goes to school on Mondays.', 'always'], ['Atlas ___ eats broccoli.', 'never'], ['We ___ go skiing at Christmas.', 'usually'],
    ['I ___ play football in the playground.', 'often'], ['At the weekend I ___ play a match.', 'sometimes'], ['My cat ___ swims.', 'never'],
    ['Dad ___ reads before bed.', 'usually'], ['I ___ brush my teeth at night.', 'always']];
  const LINK = [['Mum likes pizza and Dad likes pizza, ___.', 'too'], ['Mum and Dad ___ like hiking.', 'both'], ['I like pasta, ___ my sister likes pizza.', 'but']];

  // ---- Atlas's tips (table of the note, unchanged), with the word of the screen ----
  const LINKTIP = 'Too goes at the end. Both goes before the verb with two people. But joins two different ideas.';
  function ingTip(t, v) {
    const p = ing(v);
    if (t === p) return null;
    if (v === 'ski' && t === 'sking') return 'Ski + ing = skiing, with two i’s.';
    if (RULE[v] === 'e' && t === v + 'ing') return `Words ending in e: drop the e and add -ing: ${p}.`;
    if (RULE[v] === 'dbl' && t === v + 'ing') return `Short word, one vowel, one consonant: double it! ${v} → ${p}.`;
    if (v === 'read' && t === slip(v)) return `Two vowels together: just add -ing: ${p}.`;
    if (RULE[v] === 'add' && t === slip(v)) return `No double letter here: just add -ing: ${p}.`;
    return null;
  }
  function pdgTip(t, x) {                                             // x.use: play, do or go; x.what: football, skiing…
    const i = t.indexOf(' '), a = i < 0 ? t : t.slice(0, i), w = i < 0 ? '' : t.slice(i + 1);
    if (a !== x.use && ['play', 'do', 'go'].includes(a)) {
      if (x.use === 'go') return a === 'do' ? `${cap(x.what)} ends in -ing, so we say go ${x.what}.` : `Ball games use play. Words with -ing use go: go ${x.what}.`;
      if (a === 'go' && BALL.includes(x.what)) return 'Ball games use play. Words with -ing use go: go skiing.';
      if (x.what === 'chess') return 'Chess is a game: we play chess.';
      if (x.what === 'karate' || x.what === 'gymnastics') return `${cap(x.what)} is a sport you do: do ${x.what}.`;
      return null;                                                    // exercises: no tip in the note, the usual red letters
    }
    return a === x.use && VERB[x.what] ? ingTip(w, VERB[x.what]) : null;
  }
  // typed: what Feli wrote; answer: the right one; ex: the exercise
  function tip(typed, answer, ex) {
    const t = String(typed).toLowerCase().replace(/\s+/g, ' ').trim(), x = ex && ex.hob;
    if (!x || t === answer) return null;
    if (x.v) return ingTip(t, x.v);
    if (x.use) return pdgTip(t, x);
    if (x.adv) return ADV.includes(t) ? `Look at the number: ${PCT[answer]} % is ${answer}.` : null;
    return ['but', 'both', 'too'].includes(t) ? LINKTIP : null;
  }

  // ---- exercises ----
  const CHIP = ['Choose', 'Spell it', 'Write it'];
  // k: Choose, Spell it or Write it (0, 1, 2); boxes: false → Spell it in a free line (stage 2)
  function make(o, k, chip, options, boxes) {
    const e = Object.assign(o, { tips: 'hobbies', chip: chip || CHIP[k] });
    if (k === 0) {
      const optHints = {};
      options.forEach((w) => { if (w !== e.answer) { const h = tip(e.hob.use ? `${w} ${e.hob.what}` : w, e.full || e.answer, e); if (h) optHints[w] = h; } });
      return Object.assign(e, { kind: 'choice', options, optHints });
    }
    return Object.assign(e, { kind: k === 1 && boxes !== false ? 'write' : 'free', answerText: e.answer });
  }
  const sentence = (s, w, top, under) => ({ id: 'ho-' + s, answer: w, sent: s.replace('___', w), explain: s.replace('___', w),
    prompt: `${top}<div class="tsent">${esc(s).replace('___', GAP)}</div>${under}`,
    donePrompt: `${top}<div class="tsent">${esc(s).replace('___', `<b class="vp">${esc(w)}</b>`)}</div>${under}` });
  function ingEx(v, k, chip) {
    const w = ing(v), line = (b) => `<div class="tsent hob">${esc(v)} → ${b}</div>`;
    return make({ id: 'ho1-' + v, answer: w, explain: `${v} → ${w}`, hob: { v }, prompt: line(GAP), donePrompt: line(`<b class="vp">${esc(w)}</b>`) }, k, chip, shuffle([w, slip(v)]));
  }
  function pdgEx([use, what], k, chip) {
    const full = `${use} ${what}`, done = `<div class="tsent hob"><b class="vp">${use}</b> ${esc(what)}</div>`, hob = { use, what };
    // Choose: only the verb; afterwards the whole expression, from the word on its own
    if (k === 0) return make({ id: 'ho2-' + what, answer: use, full, explain: full, hob, prompt: `<div class="tsent hob">${GAP} ${esc(what)}</div>`, donePrompt: done }, 0, chip, ['play', 'do', 'go']);
    return make({ id: 'ho2-' + what, answer: full, explain: full, hob, prompt: `<div class="tsent hob">${esc(what)}</div><div class="tadj">play, do or go?</div>`, donePrompt: done }, k, chip, null, false);
  }
  const likeEx = ([s, v], k, chip) => make(Object.assign(sentence(s, ing(v), '', `<div class="tadj">(${esc(v)})</div>`), { hob: { v } }), k, chip, shuffle([ing(v), slip(v)]));
  const SCALE = `<div class="tadj hscale">${ADV.map((a) => `<span class="nw">${a} ${PCT[a]} %</span>`).join(' · ')}</div>`;
  const advEx = ([s, a], k, chip) => make(Object.assign(sentence(s, a, SCALE, `<div class="tadj">(${PCT[a]} %)</div>`), { hob: { adv: true } }), k, chip, ADV.slice());
  const linkEx = ([s, w], chip) => make(Object.assign(sentence(s, w, '', ''), { hob: { link: true } }), 0, chip, ['but', 'both', 'too']);

  const PAIRS = Object.keys(S2).map((use) => S2[use].map((what) => [use, what]));
  // stage 1: 8 of the 13, at least 2 of each rule and ski always; stage 2: 8 of the 11, at least 2 of each verb.
  // Lessons 1 and 2 leave out different ones, so between the three lessons they all come out.
  function plan(stage, lesson) {
    if (stage === 0) {
      const groups = ['add', 'e', 'dbl'].map((r) => (lesson === 0 ? RULES[r] : lesson === 1 ? RULES[r].slice(2).concat(RULES[r].slice(0, 2)) : shuffle(RULES[r])));
      const extra = Math.floor(Math.random() * 3);
      return shuffle(groups.map((g, i) => g.slice(0, i === extra ? 3 : 2)).flat().concat('ski')).map((v) => ingEx(v, lesson));
    }
    if (stage === 1) return shuffle(PAIRS.map((g) => { const out = lesson < 2 ? lesson : Math.floor(Math.random() * g.length); return g.filter((_, i) => i !== out); }).flat()).map((x) => pdgEx(x, lesson));
    return shuffle(stage === 2 ? S3 : S4).map((x) => (stage === 2 ? likeEx : advEx)(x, lesson));
  }
  // 7 of the stages (one of each at least, never the same answer twice: swimming · go swimming · Atlas loves ___ in the sea) + the 3 of but / both / too
  function final() {
    const F = 'My poster', all = [Object.keys(RULE).filter((v) => !['listen', 'cycle'].includes(v)).map((v) => ingEx(v, 2, F)), PAIRS.flat().map((x) => pdgEx(x, 2, F)), S3.map((x) => likeEx(x, 2, F)), S4.map((x) => advEx(x, 2, F))].map(shuffle);
    const used = [], out = [], key = (e) => e.answer.split(' ').pop();
    const take = (list) => { const i = list.findIndex((e) => !used.includes(key(e))); if (i < 0) return; const e = list.splice(i, 1)[0]; used.push(key(e)); out.push(e); };
    all.forEach(take);
    let k = 0; while (out.length < 7) { take(shuffle(all)[0]); if (++k > 200) break; }
    return shuffle(out.concat(LINK.map((x) => linkEx(x, F))));
  }
  const D = (a, b, c) => ({ lessons: CHIP.slice(), chip: CHIP, lessonDesc: [a, b, c] });
  const L = [D('Choose the right -ing word', 'Add -ing: one box for each letter', 'Add -ing. No boxes this time!'),
    D('Choose play, do or go', 'Write two words: play, do or go + the hobby', 'Write two words: play, do or go + the hobby'),
    D('Choose the right -ing word', 'Read and spell the -ing word', 'Read and write the -ing word'),
    D('Look at the number and choose', 'Look at the number and spell the word', 'Look at the number and write the word')];
  const HOBBIES = {
    id: 'hobbies', lang: 'en', title: 'My hobbies', sub: 'skiing · go swimming · usually', color: '#2F9E44',
    stages: [{ label: 'Add -ing' }, { label: 'play, do or go?' }, { label: 'like, love, hate + -ing' }, { label: 'How often?' }],
    lessons: CHIP.slice(), chip: CHIP, lessonDesc: L[0].lessonDesc,
    stageLessons: L,
    plan, final,
    finalName: 'My poster',
    finalDesc: '10 words and sentences for your poster. Atlas has 5 bones for the whole challenge.'
  };

  window.LEVEL_TIPS = Object.assign(window.LEVEL_TIPS || {}, { hobbies: tip });
  window.LEVELS.en.push(HOBBIES);                                  // on the English map, right after «Homophones»
  window.HOBBIES_TEST = { RULES, RULE, S2, S3, S4, LINK, PCT, ing, slip, tip, plan, final };   // for automated tests
})();
