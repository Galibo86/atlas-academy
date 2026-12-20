// Atlas Academy — English · Prefixes un-, dis-, mis-, re- (ficha D-20261205-prefixes, note C-20261205-03).
// The prefix is added without changing the word: mis + spell = misspell. Reuses the topic engine
// (choice and write with one box per letter, like Comparatives); the hyphen key is there so «re-write» can be a mistake.
(function () {
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const GAP = '<span class="gapw">_____</span>';
  const Q = '<span class="gapw">?</span>';

  // ---- content of the note, unchanged: [prefix, what it means, roots] ----
  const ST = [
    ['un', 'not', ['happy', 'kind', 'lock', 'tidy', 'fair', 'well', 'pack', 'zip']],
    ['dis', 'not / the opposite', ['agree', 'appear', 'like', 'obey', 'honest', 'connect']],
    ['mis', 'wrongly', ['spell', 'behave', 'place', 'understand', 'lead']],
    ['re', 'again / back', ['do', 'write', 'play', 'build', 'fill', 'turn', 'appear']]
  ];
  // stage 5 · un- or dis-? [root, prefix]
  const UNDIS = [['happy', 'un'], ['agree', 'dis'], ['like', 'dis'], ['kind', 'un'], ['appear', 'dis'], ['obey', 'dis'], ['fair', 'un'], ['honest', 'dis'], ['lock', 'un'], ['tidy', 'un']];
  // final: [sentence, root, answer, prefix]
  const SENT = [
    ['Atlas likes bones, but he ___ baths.', 'like', 'dislikes', 'dis'],
    ['Feli’s bedroom is very ___ today.', 'tidy', 'untidy', 'un'],
    ['I always ___ “Wednesday”!', 'spell', 'misspell', 'mis'],
    ['The magician made the rabbit ___.', 'appear', 'disappear', 'dis'],
    ['Please ___ your name neatly.', 'write', 'rewrite', 're'],
    ['It is ___ when one team cheats.', 'fair', 'unfair', 'un'],
    ['Sometimes the puppy ___ at the park.', 'behave', 'misbehaves', 'mis'],
    ['Feli and Atlas ___ about bath time.', 'agree', 'disagree', 'dis'],
    ['Atlas is ___ today, so he stays in his bed.', 'well', 'unwell', 'un'],
    ['Can you ___ my glass with water, please?', 'fill', 'refill', 're']
  ];
  const PFX = ['un', 'dis', 'mis', 're'];
  const MEANS = { un: 'not', dis: 'not / the opposite', mis: 'wrongly', re: 'again / back' };

  // ---- Atlas's tips (table of the note, word for word, filled in with the word on the screen) ----
  // answer: the word to write; in the final it can carry the -s (dislikes): then the note's root is in SENT.
  function tip(typed, answer) {
    const s = String(typed).toLowerCase().replace(/\s+/g, '');
    if (s === answer) return null;
    if (s.indexOf('-') >= 0) return `No hyphen here: ${answer}.`;
    const sent = SENT.find((x) => x[2] === answer), word = sent ? sent[3] + sent[1] : answer;    // dislikes → dislike
    if (word !== answer && s.slice(0, word.length) === word) return `With he, she or it, add -s: ${answer === 'misbehaves' ? 'the puppy misbehaves' : 'he ' + answer}.`;
    const p = PFX.filter((x) => answer.indexOf(x) === 0).sort((a, b) => b.length - a.length)[0];
    if (!p) return null;
    const other = p === 'un' ? 'dis' : p === 'dis' ? 'un' : null;
    if (other && s.indexOf(other) === 0) return `We say ${word}. Un- and dis- both mean not, but each word has its own.`;
    // a letter of the word lost when the prefix went on (mispell, disapear); any other mistake: the usual red letters
    const head = s.slice(0, word.length - 1);
    for (let i = p.length; i < word.length; i++) if (word.slice(0, i) + word.slice(i + 1) === head) return `Keep the whole word and add the prefix: ${p} + ${word.slice(p.length)} = ${word}.`;
    return null;
  }

  // ---- exercises ----
  const base = (p, root) => ({ kind: 'write', id: p + root, answer: p + root, tips: 'prefix', typeHyphen: true, explain: `${p} + ${root} = ${p + root}` });
  function build(p, root) {                    // «Build it»: the formula and what the prefix means
    return Object.assign(base(p, root), { prompt: `<div class="tsent">${esc(p)} + ${esc(root)} = ${Q}</div><div class="tadj">${esc(p)}- = ${esc(MEANS[p])}</div>` });
  }
  function writeIt(p, root) {                  // «Write it»: only the word and the prefix of the stage
    return Object.assign(base(p, root), { prompt: `<div class="tsent">${esc(root)}</div><div class="tadj">${esc(p)}-</div>` });
  }
  function remember(p, root) {                 // «Remember it»: only the word; Feli puts the prefix (its meaning is there: appear → disappear or reappear)
    return Object.assign(base(p, root), { prompt: `<div class="tsent">${esc(root)}</div><div class="tadj">Add the prefix that means “${esc(MEANS[p])}”</div>` });
  }
  const unDisTip = (w) => `We say ${w}. Un- and dis- both mean not, but each word has its own.`;
  function choose([root, p]) {                 // stage 5, «Choose»: un- or dis-
    const w = p + root, wrong = p === 'un' ? 'dis-' : 'un-';
    return { kind: 'choice', id: 'c' + w, prompt: `<div class="tsent">${Q}${esc(root)}</div><div class="tadj">un- or dis-?</div>`,
      options: ['un-', 'dis-'], answer: p + '-', retoWord: w, optHints: { [wrong]: unDisTip(w) }, explain: `${p} + ${root} = ${w}` };
  }
  function chooseWrite([root, p]) {            // stage 5, «Choose and write»: the word, no buttons
    return Object.assign(base(p, root), { prompt: `<div class="tsent">${esc(root)}</div><div class="tadj">un- or dis-? Write the whole word</div>` });
  }
  function sentenceEx([s, root, answer]) {     // final: the sentence, the root in brackets underneath (as in Comparatives)
    return { kind: 'write', id: 'f' + answer, answer, tips: 'prefix', typeHyphen: true, chip: 'Write the word',
      prompt: `<div class="tsent">${esc(s).replace('___', GAP)}</div><div class="tadj">(${esc(root)})</div>`, explain: s.replace('___', answer) };
  }

  const PER_LESSON = 8;
  const L4 = { lessons: ['Build it', 'Write it', 'Remember it'],
    lessonDesc: ['Look at the prefix and the word, and build the new word', 'Add the prefix to the word and write it', 'Which prefix? Write the whole word. Some words from before come back!'],
    chip: ['Build the word', 'Write the word', 'Add the prefix'] };
  const L5 = { lessons: ['Choose', 'Choose and write'], lessonDesc: ['Un- or dis-? Choose the right one', 'Un- or dis-? Write the whole word'], chip: ['un- or dis-?', 'Write the word'] };
  const PREFIXES = {
    id: 'prefixes', lang: 'en', title: 'Prefixes', sub: 'unhappy · misspell', color: '#C2255C',
    stages: [{ label: 'un-' }, { label: 'dis-' }, { label: 'mis-' }, { label: 're-' }, { label: 'un- or dis-?' }],
    lessons: L4.lessons, lessonDesc: L4.lessonDesc, chip: L4.chip,
    stageLessons: [L4, L4, L4, L4, L5],
    plan(stage, lesson) {
      if (stage < 4) {
        const [p, , roots] = ST[stage];
        if (lesson === 0) return shuffle(roots).map((r) => build(p, r));
        if (lesson === 1) return shuffle(roots).map((r) => writeIt(p, r));
        const before = shuffle(ST.slice(0, stage).flatMap(([q, , rs]) => rs.map((r) => [q, r]))).slice(0, 2);   // 2 words of the stages before
        return shuffle(roots.map((r) => [p, r]).concat(before)).map(([q, r]) => remember(q, r));
      }
      const items = shuffle(UNDIS).slice(0, PER_LESSON);
      return lesson === 0 ? items.map(choose) : items.map(chooseWrite);
    },
    final() { return shuffle(SENT).map(sentenceEx); },
    finalDesc: '10 sentences: write the word with its prefix. Atlas has 5 bones for the whole challenge.'
  };

  window.LEVEL_TIPS = Object.assign(window.LEVEL_TIPS || {}, { prefix: tip });
  // on the English map, right after the times tables
  const en = window.LEVELS.en, at = en.findIndex((l) => l.id === 'timestables');
  en.splice(at >= 0 ? at + 1 : en.length, 0, PREFIXES);
  window.PREFIX_TEST = { ST, UNDIS, SENT, tip };   // for automated tests
})();
