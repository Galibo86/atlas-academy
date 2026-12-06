// Atlas Academy — English · A letter to the zoo (ficha D-20261205-carta).
// Read a letter, learn its parts, answer questions and fill in the reply. Reuses the topic engine
// (choice, write, sort); the letter itself is only HTML/CSS. Feli writes lower-case words only.
(function () {
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const GAP = '<span class="gapw">_____</span>';
  const PER_LESSON = 8;
  const LOOK = 'Look at the letter again.';

  // ---- the letter from Year 3 to the zookeeper ----
  const A = {
    addr: ['Hillside Primary School', 'Oak Lane', 'Bristol'], date: '1st December 2026', greet: 'Dear Mrs Patel,',
    paras: [
      'We are the children in Year 3 at Hillside Primary School. Last month we visited City Zoo on our school trip. You are the zookeeper who showed us the penguins, and they were our favourite part of the day!',
      'On Friday we had a Christmas Jumper Day. Everybody in Year 3 wore a woolly jumper to school and gave £2. We raised £56 altogether. Our teacher, Miss Green, says we can use the money to adopt a penguin.',
      'We would like to adopt Pebble, the smallest penguin. We chose her because she was very brave and swam right up to the glass to see us.',
      'We have got some questions. What does Pebble eat? Does she like the snow? Penguins live in very cold places, so we think she does!',
      'We hope you will write back soon.'
    ],
    end: ['Best wishes,', 'Amira, on behalf of Year 3'],
    ps: 'P.S. We have made a Christmas card for Pebble. It is in the envelope.'
  };
  // ---- the reply (stage 4): {word} = a gap Feli fills in ----
  const R = {
    addr: ['City Zoo', 'Park Road', 'Bristol'], date: '8th December 2026', greet: 'Dear Year 3,',
    paras: [
      'Thank you for your lovely {letter} and for the Christmas card. Pebble is very happy that you want to {adopt} her!',
      'Pebble eats {fish} every day. She does not get {cold}, because her thick {feathers} keep her warm. She loves to {swim} in the cold water, and she is very fast.',
      'Please come and {visit} Pebble again in the spring.'
    ],
    end: ['Best {wishes},', 'Mrs Patel'],
    ps: 'P.S. Pebble has got a new friend, a baby {penguin} called Pip!'
  };
  const BANK = ['letter', 'adopt', 'fish', 'cold', 'feathers', 'swim', 'visit', 'wishes', 'penguin'];
  // where each gap of the reply lives: [block, index] — block 'p' = paragraph, 'e' = ending, 's' = P.S.
  const GAPAT = { letter: ['p', 0], adopt: ['p', 0], fish: ['p', 1], cold: ['p', 1], feathers: ['p', 1], swim: ['p', 1], visit: ['p', 2], wishes: ['e', 0], penguin: ['s', 0] };

  // ---- drawing the letter ----
  const lines = (a) => a.map(esc).join('<br>');
  function fullLetter() {            // the whole letter on paper (the «Letter» button)
    return `<div class="paper full"><div class="ltop"><div>${lines(A.addr)}<div class="ldate">${esc(A.date)}</div></div></div>
      <p>${esc(A.greet)}</p>${A.paras.map((p) => `<p>${esc(p)}</p>`).join('')}
      <p>${lines(A.end)}</p><p class="lps">${esc(A.ps)}</p></div>`;
  }
  // a small letter: the short parts in words, the paragraphs as lines; one part lit up (stage 1)
  const PARA_BARS = [2, 2, 2, 2, 1];
  function miniLetter(hl) {
    const on = (k) => (hl === k ? ' hl' : '');
    const bars = (n) => Array.from({ length: n }, (_, i) => `<i style="width:${i === n - 1 ? 55 + (n * 7) % 30 : 100}%"></i>`).join('');
    return `<div class="paper mini" role="img" aria-label="A letter">
      <div class="ltop"><div class="mtr"><div class="mp${on('address')}">${lines(A.addr)}</div><div class="mp${on('date')}">${esc(A.date)}</div></div></div>
      <div class="mp${on('greeting')}">${esc(A.greet)}</div>
      ${A.paras.map((p, k) => `<div class="mp bars${on('p' + k)}">${bars(PARA_BARS[k])}</div>`).join('')}
      <div class="mp${on('ending')}">${lines(A.end)}</div>
      <div class="mp${on('ps')}">P.S. We have made a Christmas card…</div></div>`;
  }
  const snip = (text) => `<div class="paper snip"><p>${esc(text)}</p></div>`;
  const para = (k) => (k === 'ps' ? A.ps : A.paras[k]);
  // a piece of the reply with one gap to fill: earlier gaps are filled in (green), later ones are blank
  function replyPiece(word, upto) {
    const [b, i] = GAPAT[word], src = b === 'p' ? R.paras[i] : b === 'e' ? R.end.join('\n') : R.ps;
    const done = upto === 'all' ? BANK : BANK.slice(0, BANK.indexOf(word));
    const html = esc(src).replace(/\{(\w+)\}/g, (m, w) => (w === word ? `<span class="gapw cur">_____</span>` : done.includes(w) ? `<b class="fill">${w}</b>` : '<span class="gapw dim">____</span>')).replace(/\n/g, '<br>');
    return `<div class="paper snip reply">${b === 'p' && i === 0 ? `<p class="rg">${esc(R.greet)}</p>` : ''}<p>${html}</p></div>`;
  }
  // split into sentences without a regex lookbehind: older iPad Safari can't parse (?<=…) and the whole file fails
  const replySentence = (word) => { const [b, i] = GAPAT[word]; const src = b === 'p' ? R.paras[i] : b === 'e' ? R.end[0] : R.ps;
    const s = (src.match(/[^.!?]+(?:[.!?]+|$)/g) || [src]).map((x) => x.trim()).find((x) => x.includes('{' + word + '}')) || src; return s.replace(/\{(\w+)\}/g, '$1'); };
  const bankChips = (first) => `<div class="wbank">${BANKORDER.map((w) => `<span>${esc(first ? w[0] + '___' : w)}</span>`).join('')}</div>`;
  let BANKORDER = BANK.slice();

  // ---- stage 1 · parts of a letter ----
  const PARTS = ['address', 'date', 'greeting', 'paragraph', 'ending', 'P.S.'];
  const partEx = (hl, name, kind) => {
    const prompt = miniLetter(hl), explain = `This part is the ${name === 'P.S.' ? 'P.S.' : name}.`;
    return kind === 'choice' ? { kind: 'choice', id: hl, tall: true, prompt, options: shuffle(PARTS), answer: name, hint: LOOK, explain }
      : { kind: 'write', id: hl, tall: true, prompt, answer: name, explain };
  };
  const PARTQ = [['Which part tells you where the letter comes from?', 'address'], ['Which part tells you when the letter was written?', 'date'],
    ['Which part starts with “Dear”?', 'greeting'], ['Which part says “Best wishes”?', 'ending'], ['What do we call a group of sentences about one idea?', 'paragraph']];
  const TOPBOT = [['Hillside Primary School, Bristol', 1], ['1st December 2026', 1], ['Dear Mrs Patel,', 1], ['Best wishes,', 2], ['Amira, on behalf of Year 3', 2], ['P.S. We have made a Christmas card…', 2]];

  // ---- stage 2 · read and choose: [sentence, options (first = right), paragraph, can be written] ----
  const READ = [
    ['Year 3 visited the ___ on their school trip.', ['zoo', 'farm', 'museum', 'beach'], 0, true],
    ['Mrs Patel is a ___.', ['zookeeper', 'teacher', 'cook', 'doctor'], 0, true],
    ['The children’s favourite part of the day was the ___.', ['penguins', 'lions', 'monkeys', 'giraffes'], 0, true],
    ['On Christmas Jumper Day, everybody wore a woolly ___.', ['jumper', 'hat', 'scarf', 'coat'], 1, true],
    ['Each child gave ___.', ['£2', '£1', '£5', '£56'], 1, false],
    ['Year 3 raised ___ altogether.', ['£56', '£65', '£2', '£100'], 1, false],
    ['Their teacher is called ___.', ['Miss Green', 'Mrs Patel', 'Amira', 'Pebble'], 1, false],
    ['They want to adopt the ___ penguin.', ['smallest', 'biggest', 'oldest', 'noisiest'], 2, true],
    ['Pebble swam right up to the ___.', ['glass', 'boat', 'door', 'tree'], 2, true],
    ['In the envelope there is a ___.', ['Christmas card', 'woolly jumper', 'photo', 'book'], 'ps', false]
  ];
  const fillIn = (s, w) => s.replace('___', w);
  function readEx(it, kind, withPara) {
    const [s, opts, p] = it, ans = opts[0];
    const prompt = (withPara ? snip(para(p)) : '') + `<div class="tsent">${esc(s).replace('___', GAP)}</div>`;
    const base = { id: 'r' + ans, tall: withPara, prompt, answer: ans, explain: fillIn(s, ans) };
    return kind === 'choice' ? Object.assign(base, { kind: 'choice', options: shuffle(opts), hint: LOOK }) : Object.assign(base, { kind: 'write' });
  }

  // ---- stage 3 · answer the questions: [question, answer sentence, word, paragraph] ----
  const ASK = [
    ['Where did Year 3 go on their school trip?', 'They went to the ___.', 'zoo', 0],
    ['What does Mrs Patel look after?', 'She looks after the ___.', 'penguins', 0],
    ['What did everybody wear on Friday?', 'Everybody wore a woolly ___.', 'jumper', 1],
    ['What do the children want to do with the money?', 'They want to ___ a penguin.', 'adopt', 1],
    ['Why did they choose Pebble?', 'Because she was very ___.', 'brave', 2],
    ['Where do penguins live?', 'They live in very ___ places.', 'cold', 3],
    ['What have the children made for Pebble?', 'They have made a Christmas ___.', 'card', 'ps'],
    ['Who is Pebble?', 'Pebble is the smallest ___.', 'penguin', 2]
  ];
  const askEx = ([q, s, w, p], withPara) => ({ kind: 'write', id: 'a' + w, tall: withPara,
    prompt: `<div class="lq">${esc(q)}</div>${withPara ? snip(para(p)) : ''}<div class="tsent">${esc(s).replace('___', GAP)}</div>`, answer: w, explain: fillIn(s, w) });

  // ---- stage 4 · write back ----
  function backEx(w, mode, upto) {   // mode: 'choice' (bank as buttons), 'bank' (bank shown), 'first' (first letters), 'none'
    const prompt = replyPiece(w, upto) + (mode === 'bank' ? bankChips(false) : mode === 'first' ? bankChips(true) : '');
    const ex = { id: 'b' + w, tall: true, prompt, answer: w, explain: replySentence(w) };
    return mode === 'choice' ? Object.assign(ex, { kind: 'choice', options: BANKORDER.slice(), hint: LOOK }) : Object.assign(ex, { kind: 'write' });
  }

  const ST = [
    { lessons: ['Choose', 'Write', 'Top or bottom?'], lessonDesc: ['Look at the part that is lit up and choose its name', 'Look at the part that is lit up and write its name', 'Put the pieces at the top or the bottom, then answer'], chip: ['Choose the part', 'Write the part', 'Top or bottom?'] },
    { lessons: ['With the letter', 'Without the letter', 'Write it'], lessonDesc: ['Read the paragraph and choose the missing word', 'Choose the missing word (the letter is under «Letter»)', 'Read the paragraph and write the missing word'], chip: ['Choose the word', 'Choose the word', 'Write the word'] },
    { lessons: ['With the letter', 'Without the letter', 'Mixed'], lessonDesc: ['Read the question and the paragraph, write the missing word', 'Read the question and write the missing word', 'Questions from the letter, all mixed up'], chip: ['Answer the question', 'Answer the question', 'Answer the question'] },
    { lessons: ['Word bank', 'Write with the word bank', 'First letters only'], lessonDesc: ['Help Mrs Patel write back: choose the word', 'Write the word: the word bank helps you', 'Only the first letters help you now'], chip: ['Choose from the word bank', 'Write the word', 'Write the word'] }
  ];
  const LETTER = {
    id: 'letter', lang: 'en', title: 'A letter to the zoo', sub: 'Dear Mrs Patel, … Best wishes', color: '#0EA5B7', letter: fullLetter,
    stages: [{ label: 'Parts of a letter' }, { label: 'Read and choose' }, { label: 'Questions' }, { label: 'Write back' }],
    lessons: ST[0].lessons, lessonDesc: ST[0].lessonDesc, chip: ST[0].chip, stageLessons: ST,
    plan(stage, lesson) {
      if (stage === 0) {
        const paras = shuffle([0, 1, 2, 3]);
        if (lesson === 0) return shuffle([['address', 'address'], ['date', 'date'], ['greeting', 'greeting'], ['p' + paras[0], 'paragraph'], ['ending', 'ending'], ['ps', 'P.S.'], ['p' + paras[1], 'paragraph']]).map(([h, n]) => partEx(h, n, 'choice'));
        if (lesson === 1) return shuffle([['address', 'address'], ['date', 'date'], ['greeting', 'greeting'], ['p' + paras[0], 'paragraph'], ['ending', 'ending'], ['p' + paras[1], 'paragraph']]).map(([h, n]) => partEx(h, n, 'write'));
        const sort = { kind: 'sort', id: 'topbot', small: true, words: shuffle(TOPBOT.map(([w, bin]) => ({ w, bin }))), bins: ['Top of the letter', 'Bottom of the letter'],
          prompt: '<div class="tadj big">Top or bottom of the letter? Tap a piece, then its basket</div>', explain: 'Top: address, date, greeting · Bottom: ending, P.S.' };
        return [sort].concat(shuffle(PARTQ).map(([q, a]) => ({ kind: 'write', id: 'q' + a, prompt: `<div class="lq big">${esc(q)}</div>`, answer: a, explain: `${q} → ${a}` })));
      }
      if (stage === 1) {
        if (lesson < 2) return shuffle(READ).slice(0, PER_LESSON).map((it) => readEx(it, 'choice', lesson === 0));
        return shuffle(READ.filter((x) => x[3])).map((it) => readEx(it, 'write', true));
      }
      if (stage === 2) {
        if (lesson < 2) return shuffle(ASK).map((it) => askEx(it, lesson === 0));
        return shuffle(shuffle(ASK).slice(0, 6).map((it) => askEx(it, false)).concat(shuffle(READ.filter((x) => x[3])).slice(0, 2).map((it) => readEx(it, 'write', false))));
      }
      BANKORDER = shuffle(BANK);                // one order for the whole lesson, so the buttons stay put
      const list = BANK.map((w) => backEx(w, ['choice', 'bank', 'first'][lesson], 'order'));
      list[list.length - 1].doneSay = 'Pebble says thank you!';
      return list;
    },
    // Final: 10 at random from stages 2, 3 and 4, all written, no word twice
    final() {
      const seen = new Set(), pick = (list, n) => list.filter((e) => { if (seen.has(e.answer) || n <= 0) return false; seen.add(e.answer); n -= 1; return true; });
      const back = pick(shuffle(BANK).map((w) => backEx(w, 'none', 'all')), 4);
      const ask = pick(shuffle(ASK).map((it) => askEx(it, false)), 3);
      const read = pick(shuffle(READ.filter((x) => x[3])).map((it) => readEx(it, 'write', false)), 3);
      return shuffle(back.concat(ask, read)).map((e) => Object.assign(e, { chip: 'Final stage · write it' }));
    },
    finalDesc: '10 at random from the letter and the reply, all written. Atlas has 5 bones for the whole challenge.'
  };

  window.LEVELS.en.push(LETTER);
  window.LETTER_TEST = { A, R, BANK, READ, ASK, PARTQ, replySentence };   // for automated tests
})();
