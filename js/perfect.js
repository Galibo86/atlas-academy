// Atlas Academy — English · Present perfect (ficha D-20261211-present-perfect, nota C-20261211-02 del especialista
// educativo, contenido sin cambios). has or have (who is it?), regular participles with -ed, 8 special verbs (eaten,
// gone, seen, done, written, made, found, broken) and the two words together. Engine of «Joining words»:
// Choose (buttons) → Spell it → Write it. Stage 1 never has boxes (has 3 letters, have 4); boxes only in «Spell it» of
// stages 2 and 3; stage 4 and the final: two words in a free line. Final: 10 sentences, 5 bones.
(function () {
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const GAP = '<span class="gapw">___</span>';

  // ---- content of the note, unchanged ----
  // stage 1: [sentence, has/have] (the participle is already written)
  const S1 = [['Atlas ___ barked at the cat.', 'has'], ['I ___ finished my picture.', 'have'], ['Mum ___ opened the door.', 'has'],
    ['We ___ painted the fence.', 'have'], ['Feli ___ washed his hands.', 'has'], ['They ___ played in the snow.', 'have'],
    ['It ___ started to rain.', 'has'], ['Feli and Atlas ___ jumped in the puddles.', 'have']];
  // stages 2 and 3: [sentence, verb shown underneath, participle] (has/have already written)
  const S2 = [['Feli has ___ football.', 'play', 'played'], ['Atlas has ___ over the gate.', 'jump', 'jumped'],
    ['We have ___ to the park.', 'walk', 'walked'], ['Mum has ___ the window.', 'open', 'opened'],
    ['I have ___ my homework.', 'finish', 'finished'], ['They have ___ a picture.', 'paint', 'painted'],
    ['Dad has ___ a cake.', 'bake', 'baked'], ['The shop has ___.', 'close', 'closed']];
  const S3 = [['Atlas has ___ his dinner.', 'eat', 'eaten'], ['Feli has ___ to school.', 'go', 'gone'],
    ['I have ___ a robin.', 'see', 'seen'], ['We have ___ our homework.', 'do', 'done'],
    ['Feli has ___ a letter to the zoo.', 'write', 'written'], ['Mum has ___ some biscuits.', 'make', 'made'],
    ['Atlas has ___ a ball.', 'find', 'found'], ['Oh no! Atlas has ___ the vase.', 'break', 'broken']];
  // stage 4 and the final: [sentence, verb shown underneath, has/have + participle]
  const S4 = [['Feli ___ his breakfast.', 'finish', 'has finished'], ['We ___ the snow.', 'see', 'have seen'],
    ['Atlas ___ the biscuits!', 'eat', 'has eaten'], ['I ___ my name.', 'write', 'have written'],
    ['Mum and Dad ___ to the shop.', 'go', 'have gone'], ['Feli ___ a puzzle.', 'do', 'has done'],
    ['They ___ a game.', 'play', 'have played'], ['The sun ___ the snowman.', 'melt', 'has melted']];
  // 5 has, 5 have; 3 regular and 7 special (especialista, 2026-12-12)
  const FINAL = [['Atlas ___ a sock.', 'find', 'has found'], ['I ___ a card for Grandma.', 'make', 'have made'],
    ['Feli ___ his pencil.', 'break', 'has broken'], ['We ___ some biscuits.', 'bake', 'have baked'],
    ['Look! It ___ to snow.', 'start', 'has started'], ['Feli ___ a story.', 'write', 'has written'],
    ['My friends ___ home.', 'go', 'have gone'], ['Dad ___ Atlas.', 'wash', 'has washed'],
    ['You ___ all the cake!', 'eat', 'have eaten'], ['Feli and Atlas ___ a rainbow.', 'see', 'have seen']];

  // the 8 special verbs: [participle, simple past]
  const IRR = { eat: ['eaten', 'ate'], go: ['gone', 'went'], see: ['seen', 'saw'], do: ['done', 'did'], write: ['written', 'wrote'],
    make: ['made', 'made'], find: ['found', 'found'], break: ['broken', 'broke'] };
  // buttons of «Choose» in stages 2 and 3 (ficha, OK del especialista 2026-12-12): the participle and these
  const OPTS = { played: ['play'], jumped: ['jump', 'jumpt'], walked: ['walk', 'walkt'], opened: ['open'], finished: ['finish', 'finisht'],
    painted: ['paint', 'paintid'], baked: ['bake', 'bakeed'], closed: ['close', 'closeed'],
    eaten: ['ate', 'eated'], gone: ['went', 'goed'], seen: ['saw', 'seed'], done: ['did', 'doed'], written: ['wrote', 'writed'],
    made: ['maked', 'make'], found: ['finded', 'find'], broken: ['broke', 'breaked'] };

  // ---- Atlas's tips (table of the note, unchanged), with the subject and the verb of the screen ----
  const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
  const low = (s) => (/^(The |My |It$|You$|We$|They$)/.test(s) ? s.charAt(0).toLowerCase() + s.slice(1) : s);   // in the middle of a sentence
  const ed = (v) => (/e$/.test(v) ? v + 'd' : v + 'ed');
  const EN = { eaten: 'eat', broken: 'brok' };                         // eatn, eatin, brokn → «Eaten ends in -en: eat-en.»
  // has / have: want is the right one for this subject
  function auxTip(subj, want) {
    if (want === 'has') return `${subj} is one: ${low(subj)} has. He, she, it → has. I, you, we, they → have.`;
    const p = subj.toLowerCase();
    if (['i', 'you', 'we', 'they'].includes(p)) { const w = p === 'i' ? 'I' : p; return `${cap(w)} → have: ${w} have. I, you, we, they → have.`; }   // especialista, 2026-12-12
    if (/ and /.test(subj)) return `${subj} are two: they have.`;
    return `${subj} are two or more: they have.`;                       // My friends
  }
  // the participle: w is what Feli wrote; x the exercise (x.subj, x.aux, x.v, x.p)
  function partTip(w, x) {
    const v = x.v, p = x.p, irr = IRR[v];
    if (w === p) return null;
    if (irr && w === irr[1] && irr[1] !== p) return `After has or have we use ${p}, not ${w}: ${low(x.subj)} ${x.aux} ${p}.`;
    if (irr && (w === ed(v) || w === v + 'ed')) return `${cap(v)} is a special verb: ${v} → ${p}. ${x.subj} ${x.aux} ${p}.`;
    if (p === 'written' && (w === 'writen' || w === 'writtin')) return 'Written has two t’s: writ-ten.';
    if (EN[p] && (w === EN[p] + 'n' || w === EN[p] + 'in')) return `${cap(p)} ends in -en: ${EN[p]}-en.`;
    if (!irr && /e$/.test(v) && (w === v + 'ed' || w === v + 't')) return `${cap(v)} ends in e: just add d. ${cap(p)}.`;   // also baket, closet (especialista, 2026-12-12)
    if (!irr && w === v + 't') return `It sounds like t, but we write -ed: ${p}.`;
    if (!irr && w === v + 'id') return `We write -ed: ${p}.`;
    if (w === v) return `After ${x.aux}, the verb changes: ${v} → ${p}.`;
    return null;
  }
  // typed: what Feli wrote; answer: what goes in the gap; x: the exercise (x.part: 'aux', 'p' or 'both')
  function tip(typed, answer, x) {
    const t = String(typed).toLowerCase().replace(/\s+/g, ' ').trim();
    if (!x || t === answer) return null;
    if (x.part === 'aux') return (t === 'has' || t === 'have') ? auxTip(x.subj, x.aux) : null;
    if (x.part === 'p') return partTip(t, x);
    const ws = t.split(' ');
    if (ws.length === 1) {                                              // also «Atlas ate»: it doesn't say ate is wrong English
      if ((t === 'has' || t === 'have') && t !== x.aux) return auxTip(x.subj, x.aux);   // the wrong one first (especialista, 2026-12-12)
      return `Write two words: ${x.aux} + ${x.p}.`;                      // only has / have, no verb: the same tip (especialista, 2026-12-12)
    }
    const a = ws[0], w = ws.slice(1).join(' ');
    if (a !== x.aux && (a === 'has' || a === 'have')) return auxTip(x.subj, x.aux);
    if (a === x.aux) return partTip(w, x);
    return null;
  }

  // ---- exercises ----
  const CHIP = ['Choose', 'Spell it', 'Write it'];
  // x: an item of S1 (stage 1), S2/S3 (participle) or S4/FINAL (both words); lesson 0 Choose, 1 Spell it, 2 Write it
  function ex(x, lesson, chip) {
    const s = x[0], before = s.split('___')[0].replace(/^(Oh no!|Look!)\s*/, '').trim(), after = s.split('___')[1].trim();
    let o;
    if (x.length === 2) o = { part: 'aux', subj: before, aux: x[1], p: after.split(' ')[0].replace(/[.!]$/, ''), v: null, answer: x[1] };
    else if (x[2].indexOf(' ') < 0) { const b = before.split(' '); o = { part: 'p', aux: b.pop(), subj: b.join(' '), v: x[1], p: x[2], answer: x[2] }; }
    else { const [aux, p] = x[2].split(' '); o = { part: 'both', subj: before, aux, v: x[1], p, answer: x[2] }; }
    const verb = o.v ? `<div class="tadj">(${esc(o.v)})</div>` : '', sent = s.replace('___', o.answer);
    const base = Object.assign(o, { id: 'pp' + s, sent, explain: sent, tips: 'perfect',
      prompt: `<div class="tsent">${esc(s).replace('___', GAP)}</div>${verb}`,
      donePrompt: `<div class="tsent">${esc(s).replace('___', `<b class="vp">${esc(o.answer)}</b>`)}</div>${verb}` });
    const c = chip || CHIP[lesson];
    if (lesson === 0) {
      const opts = o.part === 'aux' ? ['has', 'have'] : o.part === 'both' ? ['has ' + o.p, 'have ' + o.p] : shuffle([o.p].concat(OPTS[o.p] || []));
      const optHints = {};
      opts.forEach((w) => { if (w !== o.answer) { const h = tip(w, o.answer, base); if (h) optHints[w] = h; } });
      return Object.assign(base, { kind: 'choice', options: opts, optHints, chip: c });
    }
    // stage 1: a short free line in front of the participle, in Spell it and in Write it (no boxes: 3 against 4 letters)
    if (o.part === 'aux') return Object.assign(base, { kind: 'free', full: o.answer, after: o.p, chip: c });
    if (lesson === 1 && o.part === 'p') return Object.assign(base, { kind: 'write', answerText: o.answer, chip: c });
    return Object.assign(base, { kind: 'free', full: o.answer, chip: c });   // stage 4 and the final: two words, no boxes
  }
  // stages 3 and 4: 6 of the stage + 2 that come back from the stages before, with their own format (note); lessons 1 and 2
  // leave out a different 2, so the 8 of the stage come out
  function plan(stage, lesson) {
    if (stage === 0) return shuffle(S1).map((x) => ex(x, lesson));
    if (stage === 1) return shuffle(S2).map((x) => ex(x, lesson));
    const own = stage === 2 ? S3 : S4, before = stage === 2 ? S1.concat(S2) : S1.concat(S2, S3);
    const drop = lesson === 0 ? [6, 7] : lesson === 1 ? [0, 1] : shuffle([0, 1, 2, 3, 4, 5, 6, 7]).slice(0, 2);
    const six = own.filter((_, i) => !drop.includes(i));
    return shuffle(six.concat(shuffle(before).slice(0, 2))).map((x) => ex(x, lesson));
  }
  const L1 = { lessons: CHIP.slice(), chip: CHIP,
    lessonDesc: ['Who is it? Choose has or have', 'Write has or have', 'Write has or have. Who is it?'] };
  const L23 = { lessons: CHIP.slice(), chip: CHIP,
    lessonDesc: ['Choose the right verb', 'Spell the verb: one box for each letter', 'Write the verb. No boxes this time!'] };
  const L4 = { lessons: CHIP.slice(), chip: CHIP,
    lessonDesc: ['Choose has or have and the verb', 'Write two words: has or have + the verb', 'Write two words. Look at the verb!'] };
  const PERFECT = {
    id: 'perfect', lang: 'en', title: 'Present perfect', sub: 'has played · have eaten', color: '#0B7285',
    stages: [{ label: 'has or have?' }, { label: '-ed' }, { label: 'Special verbs' }, { label: 'Write it all' }],
    lessons: L1.lessons, lessonDesc: L1.lessonDesc, chip: CHIP,
    stageLessons: [L1, L23, L23, L4],
    plan,
    final() { return shuffle(FINAL).map((x) => ex(x, 2, 'Sentences')); },
    finalName: 'Sentences',
    finalDesc: '10 sentences. Write has or have and the verb. Atlas has 5 bones for the whole challenge.'
  };

  window.LEVEL_TIPS = Object.assign(window.LEVEL_TIPS || {}, { perfect: tip });
  // on the English map, right after «Joining words» (the Year 3 grammar levels, in the order of the queue)
  const en = window.LEVELS.en, at = en.findIndex((l) => l.id === 'joining');
  en.splice(at >= 0 ? at + 1 : en.length, 0, PERFECT);
  window.PERFECT_TEST = { S1, S2, S3, S4, FINAL, OPTS, tip, plan, final: PERFECT.final, ex };   // for automated tests
})();
