// Atlas Academy — English · «Homophones» (ficha D-20261214-homophones, nota C-20261214-01 del especialista educativo,
// contenido sin cambios). The word is chosen by the MEANING of the sentence, so every exercise is a sentence with a gap.
// Choose (the word and its homophone, two or three buttons) → Write it (one free line: boxes would tell to from too).
// After 2 failed Checks in «Write it» the buttons of the pair come back: Feli picks the word and then writes it.
// Final «Mixed up!»: 10 new sentences, no help, 5 bones.
(function () {
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const GAP = '<span class="gapw">___</span>';

  // ---- content of the note, unchanged ---- [sentence, answer]
  const STAGES = [
    [['I can ___ the birds singing.', 'hear'], ['Come and sit ___, next to me.', 'here'], ['We swam in the ___ on holiday.', 'sea'],
      ['We walk ___ school every day.', 'to'], ['This soup is ___ hot to eat!', 'too'], ['I have ___ sisters.', 'two'],
      ['Our team ___ the match.', 'won'], ['A ___ rode a horse to the castle.', 'knight']],
    [['The children took off ___ coats.', 'their'], ['Put the box over ___.', 'there'], ['I think ___ going to the park.', 'they’re'],
      ['I think ___ is a cat in the garden.', 'there'], ['My cousins love ___ new puppy.', 'their'], ['Ask the twins if ___ coming to my party.', 'they’re'],
      ['We left our bikes ___, by the gate.', 'there'], ['The teachers have ___ lunch at one o’clock.', 'their']],
    [['I will ___ you at the park at four.', 'meet'], ['Lions eat ___.', 'meat'], ['Can I have a ___ of cake?', 'piece'],
      ['Pull the ___ to stop your bike.', 'brake'], ['Be careful not to ___ the glass.', 'break'], ['The ___ landed at the airport.', 'plane'],
      ['She wore a ___ T-shirt with no pictures on it.', 'plain'], ['Tie a ___ in the rope.', 'knot']],
    [['The ___ was sunny all week.', 'weather'], ['I don’t know ___ it will rain.', 'whether'], ['The lion shook its long ___.', 'mane'],
      ['I ___ the bus, so I walked.', 'missed'], ['We couldn’t see the hills in the ___.', 'mist'], ['We had a ___ time at the party!', 'great'],
      ['My little brother has ___ so much this year.', 'grown'], ['I hurt the ___ of my foot.', 'heel']]
  ];
  // two sentences that come back at the end of «Write it», stages 2–4 (especialista, 2026-12-14)
  const BACK = [[], [['Can you ___ the music?', 'hear'], ['We went ___ the beach after lunch.', 'to']],
    [['Our grandparents love ___ garden.', 'their'], ['I ate ___ many sweets and felt sick.', 'too']],
    [['My shoelace has a ___ in it.', 'knot'], ['We flew to Paris on a big ___.', 'plane']]];
  const FINAL = [['Shh! I can’t ___ the teacher.', 'hear'], ['My friends forgot ___ lunch boxes.', 'their'], ['Is it ___ cold to go outside?', 'too'],
    ['Would you like a ___ of my chocolate?', 'piece'], ['We’ll ___ at the school gate.', 'meet'], ['I hope I don’t ___ my arm!', 'break'],
    ['Let’s check the ___ before we go to the beach.', 'weather'], ['We can sit over ___, in the shade.', 'there'],
    ['The pilot flew the ___ over the sea.', 'plane'], ['My plants have ___ really tall.', 'grown']];
  const SETS = [['hear', 'here'], ['sea', 'see'], ['to', 'too', 'two'], ['won', 'one'], ['knight', 'night'], ['there', 'their', 'they’re'],
    ['meet', 'meat'], ['piece', 'peace'], ['brake', 'break'], ['plane', 'plain'], ['knot', 'not'],
    ['weather', 'whether'], ['mane', 'main'], ['missed', 'mist'], ['great', 'grate'], ['grown', 'groan'], ['heel', 'heal']];
  const setOf = (w) => SETS.find((s) => s.includes(w));
  // the same bones for every word of a set, those of the longest (missed and mist: 4): the bones must not tell which one it is
  const BONES = (w) => Math.max(...setOf(w).map((x) => window.CONTENT.config.livesFor(x.replace('’', '').length)));

  // Atlas's hints: answer → [[what Feli wrote], what he says]
  const TIPS = {
    hear: [[['here'], 'You hear with your ear — hear has ear in it.']],
    here: [[['hear'], 'Here is a place, like there and where: h-e-r-e.']],
    sea: [[['see'], 'The sea is the salty water at the beach: s-e-a. You see with your eyes.']],
    to: [[['too', 'two'], 'To goes before a place or a doing word: to school, to eat.']],
    too: [[['to', 'two'], 'Too means ‘more than enough’ or ‘also’: it has an extra o.']],
    two: [[['to', 'too', '2'], 'Two is the number 2. Write it in words: t-w-o, like twin and twelve.']],
    won: [[['one'], 'Won comes from win: we win, we won.']],
    knight: [[['night'], 'A knight wears armour. Knight starts with a silent k.']],
    their: [[['there', 'they’re'], 'Their means it belongs to them: their coats.']],
    there: [[['their', 'they’re'], 'There is for a place (over there) and for ‘there is’. It has here inside it.']],
    'they’re': [[['their', 'there'], 'They’re is short for they are: the apostrophe takes the place of the a.'], [['theyre', 'they’r'], 'They are → they’re: they + ’ + re.']],
    meet: [[['meat'], 'Meet is to see someone: meet has two e’s, like see.']],
    meat: [[['meet'], 'Meat is food you eat — meat has eat in it.']],
    piece: [[['peace'], 'A piece of pie: piece starts with pie.'], [['peice'], 'A piece of pie: p-i-e, then ce.']],
    brake: [[['break'], 'A brake makes a bike or car stop.']],
    break: [[['brake'], 'Break is to smash something, or a rest — break time.']],
    plane: [[['plain'], 'A plane flies — it’s short for aeroplane.']],
    plain: [[['plane'], 'Plain means simple, with nothing added.']],
    knot: [[['not'], 'A knot in string has a silent k, like knee and knit.']],
    weather: [[['whether'], 'Weather is sun, rain and wind.'], [['wether', 'wheather'], 'Weather: w-e-a-t-h-e-r.']],
    whether: [[['weather'], 'Whether means ‘if’. It starts with wh, like which.']],
    mane: [[['main'], 'A mane is the long hair on a lion or a horse.']],
    missed: [[['mist'], 'Missed is miss in the past: miss + ed.']],
    mist: [[['missed'], 'Mist is a thin cloud near the ground.']],
    great: [[['grate'], 'Great means very good or very big.']],
    grown: [[['groan'], 'Grown comes from grow: grow → has grown.']],
    heel: [[['heal'], 'Your heel is part of your foot.']]
  };
  function tip(typed, answer) {
    const t = String(typed).toLowerCase().replace(/'/g, '’').trim(); if (t === answer) return null;
    const hit = (TIPS[answer] || []).find((x) => x[0].includes(t));
    return hit ? hit[1] : null;
  }

  // ---- exercises ----
  const CHIP = ['Choose', 'Write it'];
  function make([s, w], lesson, chip) {
    const others = setOf(w).filter((x) => x !== w), hints = {};
    others.forEach((o) => { hints[o] = tip(o, w); });
    const base = { id: 'hp-' + s, answer: w, sent: s.replace('___', w), explain: s.replace('___', w), chip,
      prompt: `<div class="tsent">${esc(s).replace('___', GAP)}</div>`,
      donePrompt: `<div class="tsent">${esc(s).replace('___', `<b class="vp">${esc(w)}</b>`)}</div>` };
    if (lesson === 0) return Object.assign(base, { kind: 'choice', options: shuffle([w].concat(others)), optHints: hints });
    // wipe: the other word is rubbed out whole (too → «to» left on the line would be the answer, there → «the» almost)
    return Object.assign(base, { kind: 'free', answerText: w, tips: 'homophones', typeApos: true, wipe: others, bones: BONES(w) });
  }
  // «Write it», not the final: after 2 failed Checks the buttons of the pair (ex.pick); the sentence comes back at the end
  const write = (x) => { const e = make(x, 1, CHIP[1]); return Object.assign(e, { pick: shuffle(setOf(x[1])) }); };
  // the two sentences of a pair never one after the other (the second would be too easy); in stage 2, where they are all
  // there / their / they're, never the same word twice in a row
  function apart(list, same) {
    for (let k = 0; k < 300; k++) { const a = shuffle(list); if (a.every((x, i) => !i || !same(x[1], a[i - 1][1]))) return a; }
    return shuffle(list);
  }
  const samePair = (a, b) => setOf(a) === setOf(b), sameWord = (a, b) => a === b;
  function plan(stage, lesson) {
    const list = apart(STAGES[stage], stage === 1 ? sameWord : samePair);
    if (lesson === 0) return list.map((x) => make(x, 0, CHIP[0]));
    return list.concat(shuffle(BACK[stage])).map(write);
  }
  const HOMO = {
    id: 'homophones', lang: 'en', title: 'Homophones', sub: 'hear · their · piece', color: '#0B7285',
    stages: [{ label: 'Year 2 review' }, { label: 'there, their, they’re' }, { label: 'Year 3/4 (1)' }, { label: 'Year 3/4 (2)' }],
    lessons: CHIP.slice(), chip: CHIP,
    lessonDesc: ['Read the sentence. Which word is it?', 'Read the sentence and write the right word'],
    plan,
    final() { return apart(FINAL, samePair).map((x) => make(x, 1, 'Mixed up!')); },
    finalName: 'Mixed up!',
    finalDesc: '10 new sentences. Write the right word. Atlas has 5 bones for the whole challenge.'
  };

  window.LEVEL_TIPS = Object.assign(window.LEVEL_TIPS || {}, { homophones: tip });
  window.LEVELS.en.push(HOMO);                                     // on the English map, right after «Tricky words»
  window.HOMO_TEST = { STAGES, BACK, FINAL, SETS, TIPS, tip, plan, final: HOMO.final };   // for automated tests
})();
