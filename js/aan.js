// Atlas Academy — English · a or an? (ficha D-20261210-a-an, nota C-20261210-04 del especialista educativo, contenido sin cambios).
// a or an by the SOUND of the next word (an hour, a unicorn, an open box). Engine of «L’apòstrof»: Choose (a · an) →
// Write the article (a short free line, the word already written next to it, no boxes so the number of boxes can't give
// the answer away) → Write it (free line: article + word(s), with space and rub-out). Final: 10 sentences, 5 bones.
(function () {
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const GAP = '<span class="gapw">___</span>';
  const split = (full) => { const m = full.match(/^(an|a) (.+)$/); return { art: m[1], rest: m[2] }; };
  const cap = (w) => w.charAt(0).toUpperCase() + w.slice(1);

  // ---- content of the note, unchanged ----
  // stage 1: [what Feli writes, Castilian] — two halves of 4 + 4, so that lessons 1 and 2 show all 16 and lesson 3 mixes them
  const AN = [['an apple', 'una manzana'], ['an egg', 'un huevo'], ['an elf', 'un elfo'], ['an igloo', 'un iglú'],
    ['an orange', 'una naranja'], ['an umbrella', 'un paraguas'], ['an angel', 'un ángel'], ['an owl', 'un búho']];
  const A = [['a present', 'un regalo'], ['a star', 'una estrella'], ['a candle', 'una vela'], ['a reindeer', 'un reno'],
    ['a snowman', 'un muñeco de nieve'], ['a cracker', 'un cracker (sorpresa de Navidad)'], ['a bell', 'una campana'], ['a jumper', 'un jersey']];
  const S1 = AN.concat(A);
  // stage 2: [what she sees, the adjective, answer]
  const S2 = [['a box', 'open', 'an open box'], ['an apple', 'big', 'a big apple'], ['an elf', 'little', 'a little elf'], ['a present', 'amazing', 'an amazing present'],
    ['an egg', 'brown', 'a brown egg'], ['a tree', 'old', 'an old tree'], ['an orange', 'juicy', 'a juicy orange'], ['a cake', 'enormous', 'an enormous cake']];
  // stage 3, in pairs: [a …, an …] (the letter tricks you: listen to the sound)
  const S3 = [['a horse', 'an hour'], ['a house', 'an insect'], ['a unicorn', 'an umbrella'], ['a uniform', 'an uncle'], ['a ukulele', 'an envelope'], ['a holiday', 'an ice cream']];
  const ADJ = {}; S2.forEach((x) => { ADJ[x[1]] = true; });   // the adjectives (ice cream is one noun, not an adjective + noun)
  const WHY = { horse: 'you can hear the h', hour: 'the h is silent', unicorn: 'it starts with the sound "you"', uniform: 'it starts with the sound "you"', ukulele: 'it starts with the sound "you"' };
  // final: [sentence, the words underneath, answer]
  const FINAL = [['Atlas has got ___.', 'umbrella', 'an umbrella'], ['Feli opens ___.', 'present', 'a present'], ['There is ___ on top of the tree.', 'star', 'a star'],
    ['Mum gives Feli ___.', 'orange', 'an orange'], ['Atlas reads a book about ___.', 'unicorn', 'a unicorn'], ['The film is ___ long.', 'hour', 'an hour'],
    ['Feli sees ___ in the snow.', 'old reindeer', 'an old reindeer'], ['Atlas eats ___.', 'enormous biscuit', 'an enormous biscuit'],
    ['Grandad rides ___.', 'horse', 'a horse'], ['Feli wears ___ to school.', 'uniform', 'a uniform']];

  // ---- Atlas's tips (table of the note, unchanged), always about the SOUND of the next word, with the word on the screen ----
  // typed: what Feli wrote; ex.full: the right answer; in «Write the article» Feli writes only a/an and ex.after is the rest
  function tip(typed, answer, ex) {
    let t = String(typed).toLowerCase().replace(/\s+/g, ' ').trim();
    const full = ex && ex.full ? ex.full : String(answer);
    if (ex && ex.after != null) t = t + ' ' + ex.after.toLowerCase();
    const m = full.match(/^(an|a) (.+)$/);
    if (!m || t === full) return null;
    const art = m[1], rest = m[2], next = rest.split(' ')[0], other = art === 'a' ? 'an' : 'a';
    if (t === art + rest || t === other + rest || t === art + ' ' + rest + 's' || t === art + ' ' + rest + 'es') return `A and an are words on their own, for one thing: ${full}.`;
    if (t !== other + ' ' + rest) return null;
    if (ADJ[next]) {                                   // an adjective in front: the word next to a/an decides, not the noun
      return art === 'an' ? `Look at the next word: ${next} starts with a vowel sound. ${cap(full)}.` : `Look at the next word: ${next} starts with a consonant sound. ${cap(full)}.`;
    }
    if (next === 'hour') return `In hour the h is silent: it starts with a vowel sound. ${cap(full)}.`;
    if (art === 'a' && next.charAt(0) === 'h') return `In ${next} you can hear the h: ${full}.`;
    if (art === 'a' && next.charAt(0) === 'u') return `${cap(next)} starts with the sound "you", like yellow: ${full}.`;
    if (art === 'an' && next.charAt(0) === 'u') return `${cap(next)} starts with a vowel sound, u: ${full}.`;
    if (art === 'an') return `${cap(next)} starts with a vowel sound: ${full}.`;
    return `${cap(next)} starts with a consonant sound, ${next.charAt(0)}: ${full}.`;
  }

  // ---- exercises ----
  const CHIP = ['Choose', 'Write the article', 'Write it'];
  function make(lesson, id, full, rest, show, explain) {
    // show: { choose, art, it } — the prompt of each lesson; done: the whole thing once it's right
    const { art } = split(full);
    const done = show.done;
    if (lesson === 0) {
      const other = art === 'a' ? 'an' : 'a', h = tip(other + ' ' + rest, full);
      return { kind: 'choice', id, prompt: show.choose, donePrompt: done, options: ['a', 'an'], answer: art, optHints: h ? { [other]: h } : {}, explain, chip: CHIP[0] };
    }
    if (lesson === 1) return { kind: 'free', id, prompt: show.art, donePrompt: done, answer: art, after: rest, full, tips: 'aan', explain, chip: CHIP[1] };
    return { kind: 'free', id, prompt: show.it, donePrompt: done, answer: full, full, tips: 'aan', explain, chip: CHIP[2] };
  }
  // stage 1: the word and its Castilian underneath (small, stage 1 only: especialista, 2026-12-11)
  function nounEx([full, es], lesson) {
    const { rest } = split(full), gl = `<div class="tadj">${esc(es)}</div>`;
    return make(lesson, 'n' + full, full, rest, {
      choose: `<div class="tword sm">${GAP} ${esc(rest)}</div>${gl}`, art: `<div class="tadj big">${esc(es)}</div>`, it: `<div class="tword sm">${esc(rest)}</div>${gl}`,
      done: `<div class="tword sm">${esc(full)}</div>${gl}`
    }, `${full} = ${es}`);
  }
  // stage 2: «a box» + open → an open box (the word next to a/an decides)
  function adjEx([seen, adj, full], lesson) {
    const { rest } = split(full), was = `<div class="tsent">${esc(seen)} <span class="vp">+ ${esc(adj)}</span></div>`;
    return make(lesson, 'j' + full, full, rest, {
      choose: `${was}<div class="tword sm">${GAP} ${esc(rest)}</div>`, art: was, it: was,
      done: `<div class="tsent">${esc(seen)} → <b class="vp">${esc(full)}</b></div>`
    }, `${seen} → ${full}`);
  }
  // stage 3: listen to the sound (no Castilian: the sound decides, not the meaning)
  function soundEx(full, lesson) {
    const { rest } = split(full), w = WHY[rest], sub = '<div class="tadj">Listen to the sound!</div>';
    return make(lesson, 's' + full, full, rest, {
      choose: `<div class="tword sm">${GAP} ${esc(rest)}</div>${sub}`, art: sub, it: `<div class="tword sm">${esc(rest)}</div>${sub}`,
      done: `<div class="tword sm">${esc(full)}</div>${w ? `<div class="tadj">${esc(w)}</div>` : sub}`
    }, w ? `${full}: ${w}` : full);
  }
  const PER_LESSON = 8, BACK = 2;
  // 2 of the 8 come back from the stages before (note), from stage 2 on
  const back = (stage, lesson) => shuffle(stage === 1 ? S1.map((x) => nounEx(x, lesson))
    : S1.map((x) => nounEx(x, lesson)).concat(S2.map((x) => adjEx(x, lesson)))).slice(0, BACK);
  function plan(stage, lesson) {
    if (stage === 0) {
      // lessons 1 and 2: one half each (4 with an + 4 with a), so all 16 come out; lesson 3: 4 + 4 at random
      const pick = (list) => (lesson < 2 ? list.slice(lesson * 4, lesson * 4 + 4) : shuffle(list).slice(0, 4));
      return shuffle(pick(AN).concat(pick(A))).map((x) => nounEx(x, lesson));
    }
    if (stage === 1) return shuffle(shuffle(S2).slice(0, PER_LESSON - BACK).map((x) => adjEx(x, lesson)).concat(back(1, lesson)));
    // stage 3: 3 pairs; in Choose and Write the article each pair comes one after the other (a horse → an hour), to see the
    // difference; in Write it, all at random, so Feli decides by the sound (especialista, 2026-12-11)
    const pairs = shuffle(S3).slice(0, 3).map((p) => p.map((f) => soundEx(f, lesson))), old = back(2, lesson);
    if (lesson === 2) return shuffle(pairs.flat().concat(old));
    const blocks = shuffle(pairs.concat(old.map((e) => [e])));
    return blocks.flat();
  }
  function finalEx([s, shown, answer]) {
    return { kind: 'free', id: 'f' + answer, prompt: `<div class="tsent">${esc(s).replace('___', GAP)}</div><div class="tadj">(${esc(shown)})</div>`,
      donePrompt: `<div class="tsent">${esc(s).replace('___', `<b class="vp">${esc(answer)}</b>`)}</div><div class="tadj">(${esc(shown)})</div>`,
      answer, full: answer, tips: 'aan', explain: s.replace('___', answer), chip: 'Sentences' };
  }
  const AAN = {
    id: 'aan', lang: 'en', title: 'a or an?', sub: 'an apple · a unicorn · an hour', color: '#5F3DC4',
    stages: [{ label: 'a or an?' }, { label: 'The next word decides' }, { label: 'Listen to the sound' }],
    lessons: CHIP.slice(),
    lessonDesc: ['Look at the word and choose a or an', 'Write only a or an. Listen to the word next to it!', 'Write a or an and the word, with a space'],
    chip: CHIP,
    plan,
    final() { return shuffle(FINAL).map(finalEx); },
    finalName: 'Sentences',
    finalDesc: '10 sentences. Write a or an and the word. Atlas has 5 bones for the whole challenge.'
  };

  window.LEVEL_TIPS = Object.assign(window.LEVEL_TIPS || {}, { aan: tip });
  // on the English map, right after «Prefixes» (the other Year 3 grammar level)
  const en = window.LEVELS.en, at = en.findIndex((l) => l.id === 'prefixes');
  en.splice(at >= 0 ? at + 1 : en.length, 0, AAN);
  window.AAN_TEST = { AN, A, S1, S2, S3, FINAL, tip, plan, final: AAN.final };   // for automated tests
})();
