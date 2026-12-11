// Atlas Academy — topic levels (content + lesson plans). The numbers level lives in content.js / learning.js.
(function () {
  const rand = (a) => a[Math.floor(Math.random() * a.length)];
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const GAP = '<span class="gapw">_____</span>';

  // ---------------- English · comparatives & superlatives ----------------
  // [adjective, comparative, superlative, comparative sentence (___ than), superlative sentence (the ___)]
  const ADJ = [
    [['tall', 'taller', 'tallest', 'A giraffe is ___ than a horse.', 'The giraffe is the ___ animal.'],
     ['small', 'smaller', 'smallest', 'A mouse is ___ than a cat.', 'The ant is the ___ animal here.'],
     ['fast', 'faster', 'fastest', 'Atlas is ___ than a cat.', 'The cheetah is the ___ animal.'],
     ['long', 'longer', 'longest', 'A snake is ___ than a worm.', 'The snake is the ___ of all.'],
     ['old', 'older', 'oldest', 'Grandpa is ___ than Dad.', 'Grandma is the ___ in my family.']],
    [['large', 'larger', 'largest', 'A whale is ___ than a shark.', 'The whale is the ___ animal in the sea.'],
     ['nice', 'nicer', 'nicest', 'This cake is ___ than that one.', 'This is the ___ cake in the shop.'],
     ['safe', 'safer', 'safest', 'The park is ___ than the road.', 'Home is the ___ place.'],
     ['wide', 'wider', 'widest', 'The river is ___ than the road.', 'This is the ___ street in town.'],
     ['cute', 'cuter', 'cutest', 'The puppy is ___ than the cat.', 'Atlas is the ___ dog in the world.']],
    [['big', 'bigger', 'biggest', 'The forest is ___ than the ant.', 'The elephant is the ___ animal in the zoo.'],
     ['hot', 'hotter', 'hottest', 'Summer is ___ than spring.', 'August is the ___ month.'],
     ['sad', 'sadder', 'saddest', 'The rainy day is ___ than the sunny day.', 'That was the ___ film.'],
     ['thin', 'thinner', 'thinnest', 'A pencil is ___ than a book.', 'This is the ___ book on the shelf.'],
     ['wet', 'wetter', 'wettest', 'My boots are ___ than my coat.', 'Atlas is the ___ dog in the park.']],
    [['happy', 'happier', 'happiest', 'Atlas is ___ than the cat.', 'Feli is the ___ kid in the class.'],
     ['funny', 'funnier', 'funniest', 'The clown is ___ than the teacher.', 'This is the ___ joke.'],
     ['easy', 'easier', 'easiest', 'This game is ___ than that one.', 'This is the ___ game.'],
     ['heavy', 'heavier', 'heaviest', 'An elephant is ___ than a horse.', 'The elephant is the ___ animal.'],
     ['tiny', 'tinier', 'tiniest', 'An ant is ___ than a bee.', 'The ant is the ___ animal.']]
  ];
  // final stage: comparative + superlative of the same adjective in one sentence
  const DOUBLE = [
    ['tall', 'A horse is ___ than a dog, but the giraffe is the ___ of all.'],
    ['small', 'A cat is ___ than a dog, but the mouse is the ___ of all.'],
    ['fast', 'Atlas is ___ than the cat, but the cheetah is the ___ animal.'],
    ['long', 'A snake is ___ than a worm, but the train is the ___ of all.'],
    ['old', 'Dad is ___ than me, but Grandpa is the ___ in my family.'],
    ['large', 'A shark is ___ than a fish, but the whale is the ___ animal in the sea.'],
    ['nice', 'This cake is ___ than that one, but Grandma\'s cake is the ___ of all.'],
    ['safe', 'The park is ___ than the road, but home is the ___ place.'],
    ['wide', 'The street is ___ than the path, but the river is the ___ of all.'],
    ['cute', 'The kitten is ___ than the cat, but Atlas is the ___ dog in the world.'],
    ['big', 'A dog is ___ than a cat, but the elephant is the ___ animal in the zoo.'],
    ['hot', 'Spring is ___ than winter, but August is the ___ month.'],
    ['sad', 'This film is ___ than that one, but the last film is the ___ of all.'],
    ['thin', 'A pencil is ___ than a book, but a hair is the ___ of all.'],
    ['wet', 'My coat is ___ than my hat, but my boots are the ___ of all.'],
    ['happy', 'The cat is ___ than the fish, but Atlas is the ___ dog in the park.'],
    ['funny', 'Dad is ___ than Mum, but the clown is the ___ of all.'],
    ['easy', 'Maths is ___ than English today, but art is the ___ lesson.'],
    ['heavy', 'A horse is ___ than a dog, but the elephant is the ___ animal.'],
    ['tiny', 'A bee is ___ than a bird, but the ant is the ___ of all.']
  ];
  const RULES = ['tall → taller', 'nice → nicer', 'big → bigger', 'happy → happier'];
  function wrongForm(stage, a, sup) {        // a believable spelling mistake for each rule
    if (stage === 0) return (sup ? 'most ' : 'more ') + a;
    if (stage === 1) return a + (sup ? 'est' : 'er');
    if (stage === 2) return a + (sup ? 'est' : 'er');
    return a + (sup ? 'est' : 'er');
  }
  function sentence(s, mode) {               // mode: 'one' (write/choose one word) or 'two' (write the word + than / the + word)
    let html = esc(s);
    if (mode === 'two') html = html.replace('___ than', `${GAP} ${GAP}`).replace('the ___', `${GAP} ${GAP}`);
    else html = html.replace('___', GAP);
    return html;
  }
  function cmpExercise(stage, item, sup, kind) {
    const [a, c, su, sc, ss] = item; const ans = sup ? su : c; const s = sup ? ss : sc;
    const prompt = `<div class="tsent">${sentence(s, kind === 'write2' ? 'two' : 'one')}</div><div class="tadj">(${esc(a)})</div>`;
    if (kind === 'choice') return { kind: 'choice', id: a, prompt, options: shuffle([ans, sup ? c : su, wrongForm(stage, a, sup), (sup ? 'most ' : 'more ') + ans]), answer: ans,   // 4th: the double-form mistake (more taller)
      explain: `${a} → ${c} → the ${su}` };
    const answer = kind === 'write2' ? (sup ? `the ${su}` : `${c} than`) : ans;
    return { kind: 'write', id: a, prompt, answer, explain: `${a} → ${c} → the ${su}` };
  }
  const COMPARE = {
    id: 'compare', lang: 'en', title: 'Comparatives & superlatives', sub: 'bigger · the biggest', color: '#2F6FED',
    stages: ADJ.map((items, i) => ({ label: RULES[i], items })),
    lessons: ['Choose: comparative', 'Choose: superlative', 'Write the word', 'Write two words'],
    lessonDesc: ['Pick the right word for “… than …”', 'Pick the right word for “the …”', 'Write the missing word', 'Write the word and “than” or “the”'],
    chip: ['Choose the word', 'Choose the word', 'Write the word', 'Write the two words'],
    plan(stage, lesson) {
      const items = shuffle(ADJ[stage]);
      if (lesson === 0) return items.map((it) => cmpExercise(stage, it, false, 'choice'));
      if (lesson === 1) return items.map((it) => cmpExercise(stage, it, true, 'choice'));
      if (lesson === 2) return items.map((it) => cmpExercise(stage, it, Math.random() < 0.5, 'write'));
      return items.map((it) => cmpExercise(stage, it, Math.random() < 0.5, 'write2'));
    },
    // Final stage: one sentence with both forms, he writes "… than" and "the …" (two rows of boxes)
    final() { return shuffle(DOUBLE).slice(0, 10).map(([a, s]) => { const [, c, su] = ADJ.flat().find((x) => x[0] === a);
      let k = 0; const html = esc(s).replace(/___ than|the ___/g, () => `<span class="nw"><span class="gapn">${++k}</span>${GAP} ${GAP}</span>`);
      return { kind: 'write', id: a, prompt: `<div class="tsent">${html}</div><div class="tadj">(${esc(a)})</div>`, answer: `${c} than|the ${su}`,
        explain: `${a} → ${c} → the ${su}`, chip: 'Write both' }; }); },
    finalDesc: '10 sentences with both forms: “… than” and “the …”. Atlas has 5 bones for the whole challenge.'
  };

  // ---------------- Castellano · hiato o diptongo ----------------
  // [palabra, sílabas correctas, separación incorrecta, par de vocales, 'D' | 'H']
  const HD = [
    [['aire', 'ai-re', 'a-i-re', 'ai', 'D'], ['agua', 'a-gua', 'a-gu-a', 'ua', 'D'], ['nieve', 'nie-ve', 'ni-e-ve', 'ie', 'D'], ['cielo', 'cie-lo', 'ci-e-lo', 'ie', 'D'], ['piano', 'pia-no', 'pi-a-no', 'ia', 'D'],
     ['león', 'le-ón', 'león', 'eó', 'H'], ['río', 'rí-o', 'río', 'ío', 'H'], ['día', 'dí-a', 'día', 'ía', 'H'], ['tía', 'tí-a', 'tía', 'ía', 'H'], ['frío', 'frí-o', 'frío', 'ío', 'H']],
    [['ciudad', 'ciu-dad', 'ci-u-dad', 'iu', 'D'], ['cuerpo', 'cuer-po', 'cu-er-po', 'ue', 'D'], ['causa', 'cau-sa', 'ca-u-sa', 'au', 'D'], ['peine', 'pei-ne', 'pe-i-ne', 'ei', 'D'], ['huevo', 'hue-vo', 'hu-e-vo', 'ue', 'D'],
     ['país', 'pa-ís', 'país', 'aí', 'H'], ['maíz', 'ma-íz', 'maíz', 'aí', 'H'], ['poeta', 'po-e-ta', 'poe-ta', 'oe', 'H'], ['teatro', 'te-a-tro', 'tea-tro', 'ea', 'H'], ['búho', 'bú-ho', 'búho', 'úo', 'H']],
    [['bueno', 'bue-no', 'bu-e-no', 'ue', 'D'], ['reina', 'rei-na', 're-i-na', 'ei', 'D'], ['jaula', 'jau-la', 'ja-u-la', 'au', 'D'], ['fuego', 'fue-go', 'fu-e-go', 'ue', 'D'], ['puerta', 'puer-ta', 'pu-er-ta', 'ue', 'D'],
     ['leer', 'le-er', 'leer', 'ee', 'H'], ['cacao', 'ca-ca-o', 'ca-cao', 'ao', 'H'], ['canoa', 'ca-no-a', 'ca-noa', 'oa', 'H'], ['océano', 'o-cé-a-no', 'o-céa-no', 'éa', 'H'], ['héroe', 'hé-ro-e', 'hé-roe', 'oe', 'H']]
  ];
  function markPair(w, pair) {               // highlight the two vowels (also across a silent h: bú-h-o)
    const i = w.indexOf(pair); if (i >= 0) return esc(w.slice(0, i)) + `<b class="vp">${esc(pair)}</b>` + esc(w.slice(i + pair.length));
    const m = w.match(new RegExp(pair[0] + 'h' + pair[1]));
    if (m) { const j = m.index; return esc(w.slice(0, j)) + `<b class="vp">${esc(pair[0])}</b>h<b class="vp">${esc(pair[1])}</b>` + esc(w.slice(j + 3)); }
    return esc(w);
  }
  const whyOf = (syl, t) => (t === 'D' ? `${syl}: las dos vocales van en la misma sílaba → diptongo` : `${syl}: las vocales van en sílabas distintas → hiato`);
  const typeOf = (t) => (t === 'D' ? 'Diptongo' : 'Hiato');
  function cutsOf(syl) {                       // 'pa-ís' → [1]: a cut after letter 1
    const c = []; let k = 0; Array.from(syl).forEach((ch) => { if (ch === '-') c.push(k - 1); else k++; }); return c;
  }
  function hdHelp(item) {                      // lesson 1: vowel pair in colour, choose
    const [w, syl, , pair, t] = item;
    return { kind: 'choice', id: w, prompt: `<div class="tword">${markPair(w, pair)}</div><div class="tadj">Diptongo: misma sílaba · Hiato: sílabas distintas</div>`,
      options: ['Diptongo', 'Hiato'], answer: typeOf(t), explain: whyOf(syl, t) };
  }
  function hdSplit(item, decide) {             // lessons 2 and 3: tap between letters to cut; lesson 3 then decides
    const [w, syl, , , t] = item;
    return { kind: 'split', id: w, word: w, cuts: cutsOf(syl), decide, options: decide ? ['Diptongo', 'Hiato'] : null,
      answer: decide ? typeOf(t) : syl, answerText: decide ? `${syl} · ${typeOf(t)}` : syl,
      prompt: `<div class="tadj big">${decide ? 'Primero corta la palabra en sílabas. Después: ¿hiato o diptongo?' : 'Toca entre las letras para cortar la palabra en sílabas'}</div>`,
      explain: whyOf(syl, t) };
  }
  function hdSort(items) {                     // final stage: put each word in its basket
    return { kind: 'sort', id: 'sort', words: shuffle(items.map(([w, syl, , , t]) => ({ w, syl, bin: t === 'D' ? 1 : 2 }))), bins: ['Diptongo', 'Hiato'],
      prompt: '<div class="tadj big">Toca una palabra y después su cesta</div>', explain: 'Diptongo: vocales en la misma sílaba · Hiato: en sílabas distintas' };
  }
  const HIATO = {
    id: 'hiato', lang: 'es', title: '¿Hiato o diptongo?', sub: 'ca-mión · le-ón', color: '#E5484D',
    stages: HD.map((items, i) => ({ label: ['aire, río…', 'ciudad, país…', 'bueno, leer…'][i], items })),
    lessons: ['Con pista', 'Corta la palabra', 'Corta y decide'],
    lessonDesc: ['Las dos vocales vienen marcadas en color', 'Toca entre las letras para separar las sílabas', 'Corta la palabra y di si es hiato o diptongo'],
    chip: ['¿Hiato o diptongo?', 'Separa en sílabas', 'Separa y decide'],
    plan(stage, lesson) { const items = shuffle(HD[stage]); return lesson === 0 ? items.map(hdHelp) : items.map((it) => hdSplit(it, lesson === 2)); },
    final() { const all = HD.flat(); return [hdSort(shuffle(all.filter((x) => x[4] === 'D')).slice(0, 5).concat(shuffle(all.filter((x) => x[4] === 'H')).slice(0, 5)))]; },
    finalDesc: 'Clasifica 10 palabras en dos cestas: Diptongo e Hiato. Atlas tiene 5 huesos para todo el reto.'
  };

  // ---------------- English · Maths: add & subtract in columns (ficha D-20261205-columnas) ----------------
  // Feli does them on a 100 | 10 | 1 grid (kind 'column'); stage 4 are word problems (kind 'problem': steps that share the bones).
  const SUMS = [
    [[58, 37], [245, 138], [362, 175], [86, 47], [458, 276], [167, 285], [589, 243], [125, 64, 93], [236, 48, 57], [348, 217, 156]],
    [[87, 54], [468, 235], [74, 38], [92, 57], [453, 127], [381, 145], [562, 238], [528, 164], [715, 342], [634, 281]],
    [[532, 187], [621, 358], [743, 469], [815, 537], [342, 176], [924, 678], [761, 395], [530, 274], [470, 185], [650, 283]]
  ];
  const MINUS = '−';
  const calc = (op, n) => (op === '+' ? n.reduce((a, b) => a + b, 0) : n[0] - n[1]);
  const shown = (op, n) => n.join(` ${op === '-' ? MINUS : op} `);
  const ONES = ['', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'];
  const TENS = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];
  function inWords(n) {                        // British English: 324 → three hundred and twenty-four
    const h = Math.floor(n / 100), r = n % 100;
    const low = r < 20 ? ONES[r] : TENS[Math.floor(r / 10)] + (r % 10 ? '-' + ONES[r % 10] : '');
    return [h ? ONES[h] + ' hundred' : '', h && r ? 'and' : '', low].filter(Boolean).join(' ');
  }
  function wordRows(s, max) {                  // break a long answer into rows of whole words ('|' = new row)
    const rows = []; s.split(' ').forEach((w) => { const k = rows.length - 1;
      if (k >= 0 && (rows[k] + ' ' + w).length <= max) rows[k] += ' ' + w; else rows.push(w); });
    return rows.join('|');
  }
  function colEx(op, nums, mode, chip) {       // one sum on the grid
    const res = calc(op, nums);
    return { kind: 'column', id: shown(op, nums), op, nums, mode, chip,
      prompt: `<div class="tsent csum">${esc(shown(op, nums))}</div>`,
      answerText: `${shown(op, nums)} = ${res}`, explain: `${shown(op, nums)} = ${res}` };
  }
  function bonusEx(n) {                        // the number in words, like the Bonus of the numbers level
    const w = inWords(n);
    return { kind: 'write', bonus: true, id: 'w' + n, answer: wordRows(w, 17), answerText: w, chip: '★ Bonus · write it in words',
      prompt: `<div class="tsent">Write <b class="cnum">${n}</b> in words</div>`, explain: `${n} = ${w}` };
  }
  // Word problems. op: '+', '-', or two of them ('-+' = take away, then add). sent: the solution sentence, ___ = number, ### = noun.
  const PROBS = [
    { op: '+', n: [146, 38], noun: 'biscuits', t: 'Atlas has got 146 dog biscuits in his tin. Feli gives him 38 more. How many dog biscuits has Atlas got now?', sent: 'Atlas has got ___ dog ###.', key: 'Feli gives Atlas 38 more: Atlas has got more now. Add!' },
    { op: '+', n: [275, 158], noun: 'cards', t: 'The school choir sells 275 Christmas cards on Monday and 158 on Tuesday. How many cards do they sell altogether?', sent: 'They sell ___ ### altogether.', key: 'They sell cards on Monday and on Tuesday: put them together. Add!' },
    { op: '-', n: [324, 147], noun: 'children', t: 'There are 324 children in the hall for the Christmas show. After the show, 147 children go back to their classrooms. How many children are still in the hall?', sent: 'There are ___ ### in the hall.', key: '147 children go back to class: there are fewer in the hall now. Take away!' },
    { op: '-', n: [512, 286], noun: 'bears', t: 'A toy shop has got 512 teddy bears. It sells 286 before Christmas. How many teddy bears are left?', sent: 'There are ___ teddy ### left.', key: 'The shop sells 286 teddy bears: it has got fewer now. Take away!' },
    { op: '+', n: [63, 89], noun: 'tins', t: 'Year 3 collects 63 tins of food on Monday and 89 tins on Tuesday for the food bank. How many tins do they collect altogether?', sent: 'They collect ___ ### altogether.', key: 'Year 3 collects tins on Monday and on Tuesday: put them together. Add!' },
    { op: '-', n: [250, 76], noun: 'lights', t: 'A Christmas tree has got 250 lights. 76 lights stop working. How many lights are still working?', sent: '___ ### are still working.', key: '76 lights stop working: fewer lights are working now. Take away!' },
    { op: '-+', n: [438, 165, 247], noun: 'people', t: 'At 5 pm there are 438 people at the Christmas market. Then 165 people go home and 247 more people arrive. How many people are at the market now?', sent: 'There are ___ ### at the market now.', key: 'Some people go home: there are fewer now. Then more people arrive: there are more. Take away, then add!' },
    { op: '--', n: [360, 185, 97], noun: 'pies', t: 'A baker makes 360 mince pies. She sells 185 in the morning and 97 in the afternoon. How many mince pies are left?', sent: 'There are ___ mince ### left.', key: 'She sells pies in the morning and in the afternoon: there are fewer and fewer. Take away, then take away!' },
    { op: '+-', n: [125, 48, 36], noun: 'stickers', t: 'Feli has got 125 stickers. He gets 48 more for Christmas. Then he gives 36 to his friend. How many stickers has Feli got now?', sent: 'Feli has got ___ ###.', key: 'Feli gets 48 more: he has got more now. Then he gives 36 to his friend: he has got fewer. Add, then take away!' },
    { op: '-+', n: [284, 96, 135], noun: 'passengers', t: 'There are 284 passengers on a train. At the station, 96 people get off and 135 people get on. How many passengers are on the train now?', sent: 'There are ___ ### on the train now.', key: 'Some people get off: there are fewer on the train. Then some people get on: there are more. Take away, then add!' },
    { op: '++', n: [156, 218, 95], noun: 'people', t: 'On Saturday, 156 people visit the Christmas lights in the park. On Sunday, 218 people visit, and on Monday, 95 more. How many people visit the lights altogether?', sent: '___ ### visit the lights altogether.', key: 'People visit on Saturday, on Sunday and on Monday: put them all together. Add, then add!' }
  ];
  const OPNAME = { '+': '+', '-': MINUS, '++': '+ then +', '+-': '+ then ' + MINUS, '-+': MINUS + ' then +', '--': MINUS + ' then ' + MINUS };
  const pid = (p) => p.noun + p.n[0];
  const probText = (p) => `<div class="tprob">${esc(p.t)}</div>`;
  function probSums(p) {                       // the sums of a problem: [op, numbers] (the 2nd starts with the 1st result)
    if (p.op.length === 1) return [[p.op, p.n]];
    const a = calc(p.op[0], [p.n[0], p.n[1]]); return [[p.op[0], [p.n[0], p.n[1]]], [p.op[1], [a, p.n[2]]]];
  }
  function probResult(p) { const s = probSums(p); const [op, n] = s[s.length - 1]; return calc(op, n); }
  function probChoice(p) {                     // stage 4 lesson 1 (and the first step of a problem): only choose the operation
    const two = p.op.length === 2;
    return { kind: 'choice', id: pid(p), prompt: probText(p), options: two ? ['++', '+-', '-+', '--'].map((o) => OPNAME[o]) : ['+', MINUS],
      answer: OPNAME[p.op], hint: p.key, read: true, explain: `${OPNAME[p.op]} · ${p.key}`, chip: two ? 'Two steps: + or −?' : '+ or −?' };
  }
  function sentenceEx(p) {                     // the solution sentence: the number (digits) and the noun (letters)
    const r = probResult(p), gap = (k, w) => `<span class="nw"><span class="gapn">${k}</span><span class="gapw">${w}</span></span>`;
    return { kind: 'write', digits: true, answer: `${r}|${p.noun}`, answerText: p.sent.replace('___', r).replace('###', p.noun), chip: 'Write the answer sentence',
      prompt: `<div class="tsent">${esc(p.sent).replace('___', gap(1, '___')).replace('###', gap(2, '_____'))}</div>` };
  }
  function probEx(p, choose) {                 // choose (lesson 2 and final) → put the numbers in the columns and solve each sum → sentence
    const sums = probSums(p), steps = choose ? [probChoice(p)] : [];
    sums.forEach(([op, n], i) => steps.push(Object.assign(colEx(op, n, 'place', sums.length > 1 ? `Step ${i + 1}: numbers in the columns` : 'Numbers in the columns'),
      { prompt: probText(p) + `<div class="tadj">${sums.length > 1 ? `Step ${i + 1} · ` : ''}<b class="cop">${OPNAME[op]}</b> ${op === '+' ? 'add' : 'take away'}</div>` })));
    steps.push(sentenceEx(p));
    const answerText = steps[steps.length - 1].answerText;
    return { kind: 'problem', id: pid(p), steps, bones: sums.length > 1 ? 4 : 3, result: probResult(p), answerText, explain: answerText };
  }
  const MLESSONS = ['Step by step', 'The whole sum', 'Write the numbers in the columns'];
  const MATHS = {
    id: 'columns', lang: 'en', title: 'Add & subtract in columns', sub: `245 + 138 · 532 ${MINUS} 187`, color: '#7A4FD8',
    stages: [{ label: 'Adding' }, { label: 'One exchange' }, { label: 'Two exchanges' }, { label: 'Problems' }],   // short: they sit on the map
    lessons: MLESSONS,
    lessonDesc: ['One column at a time, starting with the ones', 'Do the whole sum, then press Check', 'Put each number in its columns, then solve'],
    chip: MLESSONS,
    stageLessons: [null, null, null, {          // stage 4 has its own three lessons
      lessons: ['+ or −?', 'Solve it', 'Two steps'],
      lessonDesc: ['Read the problem and choose + or −', 'Choose, put the numbers in the columns, solve and write the answer', 'Two sums, one after the other, and the answer'],
      chip: ['+ or −?', 'Solve it', 'Two steps'] }],
    plan(stage, lesson) {
      let list;
      if (stage < 3) {
        const op = stage === 0 ? '+' : '-', noEx = (n) => n[0] % 10 >= n[1] % 10 && Math.floor(n[0] / 10) % 10 >= Math.floor(n[1] / 10) % 10;
        const items = shuffle(SUMS[stage]).slice(0, 6);
        if (stage === 1 && !items.some(noEx)) items[5] = rand(SUMS[1].filter(noEx));   // Feli has to decide when an exchange is not needed
        list = items.map((n) => colEx(op, n, ['step', 'whole', 'place'][lesson], MLESSONS[lesson]));
        if (stage === 2 && lesson === 0) list[0].start = 'Two exchanges in a row! Let’s go slowly.';
      } else if (lesson === 0) list = shuffle(PROBS).slice(0, 6).map(probChoice);
      else if (lesson === 1) list = shuffle(PROBS.filter((p) => p.op.length === 1)).map((p) => probEx(p, true));
      else list = shuffle(PROBS.filter((p) => p.op.length === 2)).map((p) => probEx(p, false));
      const results = list.map((e) => (e.kind === 'column' ? calc(e.op, e.nums) : e.kind === 'problem' ? e.result : probResult(PROBS.find((p) => pid(p) === e.id)))).filter((n) => n >= 100);
      return list.concat(bonusEx(rand(results)));
    },
    // Final: 3 sums, 4 take aways (at least 2 with two exchanges) and 3 problems (1 with one step, 2 with two); sums given in a line
    final() {
      const sub2 = shuffle(SUMS[2]).slice(0, 2), sub = sub2.concat(shuffle(SUMS[1].concat(SUMS[2]).filter((n) => !sub2.includes(n))).slice(0, 2));
      const sums = shuffle(SUMS[0]).slice(0, 3).map((n) => colEx('+', n, 'place', 'Numbers in the columns')).concat(sub.map((n) => colEx('-', n, 'place', 'Numbers in the columns')));
      const probs = [rand(PROBS.filter((p) => p.op.length === 1))].concat(shuffle(PROBS.filter((p) => p.op.length === 2)).slice(0, 2)).map((p) => probEx(p, true));
      return shuffle(sums.concat(probs));
    },
    finalDesc: '10 at random: sums, take aways and word problems. Atlas has 5 bones for the whole challenge.'
  };

  // ---------------- English · numbers to 1000 in words (ficha D-20261205-numbers-1000) ----------------
  // Content from the note C-20261205-01 (education specialist), unchanged. inWords() above already gives the British form.
  const N1000 = [
    [20, 30, 40, 50, 60, 70, 80, 90, 14, 15, 18, 19],
    [21, 34, 45, 58, 62, 77, 83, 99, 44, 91],
    [100, 300, 600, 900, 105, 207, 310, 412, 513, 815],
    [146, 258, 384, 415, 529, 671, 793, 940, 862, 1000]
  ];
  const nWord = (n) => (n === 1000 ? 'one thousand' : inWords(n));
  // Atlas's tips for the typical mistakes (table of the note). The examples use the number Feli is writing,
  // not the table's (specialist, 2026-12-08): writing 40 as fourteen → «… forty = 40.»
  const NTIP = {
    four: 'Four has a u, but forty does not: f-o-r-t-y.',
    five: 'Five changes to fif-: fifty, fifteen.',
    eight: 'Eight + y: e-i-g-h-t-y. Only one t.',
    teen: '-teen is 13 to 19. -ty is the tens: ninety = 90.',
    hyphen: 'Tens and ones are joined with a hyphen: twenty-one.',
    hundreds: 'Hundred stays the same: three hundred.',
    and: 'In British English we say and after hundred: two hundred and five.'
  };
  const TY_TEEN = [['twenty', 'twelve'], ['thirty', 'thirteen'], ['forty', 'fourteen'], ['fifty', 'fifteen'], ['sixty', 'sixteen'], ['seventy', 'seventeen'], ['eighty', 'eighteen'], ['ninety', 'nineteen']];
  const hasW = (s, w) => new RegExp(`(^|[ -])${w}($|[ -])`).test(s);
  const N_OF = {};                             // words → number, for the examples in the tips
  N1000.forEach((row) => row.forEach((n) => { N_OF[nWord(n)] = n; }));
  function n1000TipText(key, answer) {         // the tip with the number on the screen as its example
    const n = N_OF[answer];
    if (n === undefined) return NTIP[key];
    const r = n % 100, part = r ? inWords(r) : '';
    if (key === 'teen') {
      if (r >= 13 && r <= 19) return `-teen is 13 to 19: ${part} = ${r}. -ty is the tens.`;
      if (r >= 20) return `-teen is 13 to 19. -ty is the tens: ${part} = ${r}.`;
    }
    if (key === 'hyphen' && /-/.test(part)) return `Tens and ones are joined with a hyphen: ${part}.`;
    if (key === 'hundreds') {
      if (n === 1000) return 'Thousand stays the same: one thousand.';
      const h = answer.match(/^[a-z]+ hundred/);
      if (h) return `Hundred stays the same: ${h[0]}.`;
    }
    if (key === 'and' && /hundred and/.test(answer)) return `In British English we say and after hundred: ${answer}.`;
    return NTIP[key];
  }
  function n1000Tip(typed, answer) {          // which typical mistake is in what Feli wrote (null = none of the table)
    const k = n1000TipKey(typed, answer);
    return k ? n1000TipText(k, answer) : null;
  }
  function n1000TipKey(typed, answer) {
    const s = String(typed).toLowerCase().replace(/\s+/g, ' ').trim();
    if (/fourty/.test(s)) return 'four';
    if (/fivety|fivteen|fiveteen/.test(s)) return 'five';
    if (/eigth|eightt/.test(s)) return 'eight';
    if (TY_TEEN.some(([ty, teen]) => (hasW(answer, ty) && hasW(s, teen)) || (hasW(answer, teen) && hasW(s, ty)))) return 'teen';
    if (/hundreds|thousands/.test(s)) return 'hundreds';
    if (/hundred and/.test(answer) && /hundred(?! and)/.test(s) && /hundred ./.test(s)) return 'and';
    if (/[a-z]-[a-z]/.test(answer) && answer.replace(/-/g, ' ') === s.replace(/-/g, ' ') && s !== answer) return 'hyphen';
    if (TY_TEEN.some(([ty]) => answer.includes(ty + '-') && s.includes(ty + ' '))) return 'hyphen';
    const hy = answer.indexOf('-');            // «Write with help»: something else in the hyphen box
    if (hy > 0 && s.length === answer.length && s[hy] !== '-') return 'hyphen';
    return null;
  }
  // The wrong options of «Choose»: only the typical mistakes of the table, never made up
  function n1000Wrong(n) {
    const w = nWord(n), out = new Set(), add = (x) => { if (x && x !== w) out.add(x); };
    add(w.replace('forty', 'fourty')); add(w.replace('fifty', 'fivety')); add(w.replace('fifteen', 'fivteen'));
    add(w.replace('eighty', 'eigthy')); add(w.replace('eighty', 'eightty'));
    if (/^[a-z]+$/.test(w)) TY_TEEN.forEach(([ty, teen]) => { if (w === ty) add(teen); if (w === teen) add(ty); });   // whole tens ↔ teens
    if (/-/.test(w)) {                         // no hyphen, and no hyphen + the tens misspelt (fourty five)
      add(w.replace('-', ' '));
      const sp = w.replace('forty', 'fourty').replace('fifty', 'fivety').replace('eighty', 'eigthy');
      if (sp !== w) add(sp.replace('-', ' '));
    }
    if (/hundred/.test(w) && !/^one hundred/.test(w)) add(w.replace('hundred', 'hundreds'));
    if (/^one hundred/.test(w)) add(w.replace(/^one hundred/, 'a hundred'));
    if (n === 1000) { add('a thousand'); add('one thousands'); }
    if (/hundred and/.test(w)) add(w.replace('hundred and', 'hundred'));
    return Array.from(out);
  }
  const NUMS_PER_LESSON = 8;
  function n1000Ex(n, lesson) {
    const w = nWord(n), digit = `<div class="tsent"><b class="cnum big">${n}</b></div>`;
    if (lesson === 0) {
      const wrong = shuffle(n1000Wrong(n)).slice(0, 3), tips = {};
      wrong.forEach((o) => { const t = n1000Tip(o, w); if (t) tips[o] = t; });
      return { kind: 'choice', id: 'n' + n, prompt: digit, options: shuffle([w].concat(wrong)), answer: w, optHints: tips, explain: `${n} = ${w}` };
    }
    if (lesson === 1) return { kind: 'write', id: 'n' + n, prompt: digit, answer: w.length > 18 ? wordRows(w, 16) : w, answerText: w, typeHyphen: true, tips: 'n1000', explain: `${n} = ${w}` };
    return { kind: 'free', id: 'n' + n, prompt: digit, answer: w, tips: 'n1000', explain: `${n} = ${w}` };
  }
  const NLESSONS = ['Choose', 'Write with help', 'Write it'];
  const NUMBERS1000 = {
    id: 'numbers1000', lang: 'en', title: 'Numbers to 1000', sub: 'forty-six · one hundred and five', color: '#E8590C',
    stages: [{ label: 'Tens' }, { label: 'Tens and ones' }, { label: 'Hundreds' }, { label: 'Any number to 1000' }],
    lessons: NLESSONS,
    lessonDesc: ['Look at the number and choose the right words', 'Write the words: one box for each letter. You put the hyphen!', 'Write the whole number in words, with - and space'],
    chip: ['Choose the right words', 'Write it in words', 'Write it in words'],
    plan(stage, lesson) { return shuffle(N1000[stage]).slice(0, NUMS_PER_LESSON).map((n) => n1000Ex(n, lesson)); },
    final() { return shuffle(N1000.slice(1).flat()).slice(0, 10).map((n) => n1000Ex(n, 2)); },
    finalDesc: '10 numbers at random from stages 2–4. Write them in words. Atlas has 5 bones for the whole challenge.'
  };
  window.LEVEL_TIPS = { n1000: n1000Tip };

  // ---------------- English · Maths: the 3, 4 and 8 times tables (ficha D-20261205-times-tables) ----------------
  // Content from the note C-20261205-02 (education specialist), unchanged. One answer line typed on the digit keypad (kind 'free', numeric).
  const TIMES = '×', DIV = '÷', TABLES = [3, 4, 8], ROW12 = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];
  const DIVS = [[21, 3], [27, 3], [36, 3], [28, 4], [32, 4], [44, 4], [24, 8], [56, 8], [72, 8], [96, 8]];
  // Problems: [a, op, b] is the sum of the note's «Cuenta» column; sent: the solution sentence (___ = the number); key: Atlas's tip for choosing wrong
  const TPROBS = [
    { a: 3, op: TIMES, b: 7, t: 'Atlas eats 3 dog biscuits every day. How many biscuits does he eat in 7 days?', sent: 'Atlas eats ___ biscuits.', key: 'Atlas eats 3 biscuits on each of 7 days: that is lots of 3. Multiply!' },
    { a: 8, op: TIMES, b: 4, t: 'A spider has got 8 legs. How many legs have 4 spiders got?', sent: '4 spiders have got ___ legs.', key: '4 spiders with 8 legs each: that is lots of 8. Multiply!' },
    { a: 4, op: TIMES, b: 9, t: 'A car has got 4 wheels. How many wheels have 9 cars got?', sent: '9 cars have got ___ wheels.', key: '9 cars with 4 wheels each: that is lots of 4. Multiply!' },
    { a: 24, op: DIV, b: 3, t: 'Feli shares 24 sweets equally between 3 friends. How many sweets does each friend get?', sent: 'Each friend gets ___ sweets.', key: 'The sweets are shared out, so each friend gets fewer. Divide!' },
    { a: 32, op: DIV, b: 8, t: 'Feli puts 32 stickers in rows of 8. How many rows are there?', sent: 'There are ___ rows.', key: '32 stickers go into rows of 8: you are making groups. Divide!' },
    { a: 4, op: TIMES, b: 6, t: 'There are 4 players in each team. How many players are there in 6 teams?', sent: 'There are ___ players.', key: '6 teams of 4 players: that is lots of 4. Multiply!' },
    { a: 8, op: TIMES, b: 5, t: 'There are 8 crayons in a pack. How many crayons are there in 5 packs?', sent: 'There are ___ crayons.', key: '5 packs of 8 crayons: that is lots of 8. Multiply!' },
    { a: 36, op: DIV, b: 4, t: '36 children get into groups of 4. How many groups are there?', sent: 'There are ___ groups.', key: '36 children get into groups of 4: you are making groups. Divide!' },
    { a: 3, op: TIMES, b: 12, t: 'There are 3 rows of 12 chairs in the hall. How many chairs are there?', sent: 'There are ___ chairs.', key: '3 rows of 12 chairs: that is lots of 12. Multiply!' },
    { a: 40, op: DIV, b: 8, t: 'Mum puts 40 biscuits into bags of 8. How many bags does she fill?', sent: 'She fills ___ bags.', key: '40 biscuits go into bags of 8: you are making groups. Divide!' }
  ];
  const ttRes = (a, op, b) => (op === TIMES ? a * b : a / b);
  const ttLine = (a, op, b) => `${a} ${op} ${b} = ${ttRes(a, op, b)}`;
  // Atlas's tips (table of the note), filled in with the numbers of the sum on the screen. t = the table, k = the other number.
  function ttTip(t, k, swapped) {
    if (swapped) return `${k} × ${t} is the same as ${t} × ${k}.`;
    if (t === 4) return `4 times is double 2 times. 2 × ${k} = ${2 * k}, double it: ${4 * k}.`;
    if (t === 8) return `8 times is double 4 times. 4 × ${k} = ${4 * k}, double it: ${8 * k}.`;
    return null;                               // the 3 times table: no tip in the note (Atlas says the usual)
  }
  const ttGap = '<span class="gapw">?</span>';
  function ttMul(t, k, swapped, table) {      // one multiplication: t × k (or k × t when swapped round)
    const [a, b] = swapped ? [k, t] : [t, k];
    return { kind: 'free', numeric: true, id: `${a}x${b}`, bones: 2, answer: String(t * k), table, hint: ttTip(t, k, swapped),
      prompt: `<div class="tsent csum">${a} ${TIMES} ${b} = ${ttGap}</div>`, explain: ttLine(a, TIMES, b) };
  }
  function ttDiv([n, d], table) {
    return { kind: 'free', numeric: true, id: `${n}d${d}`, bones: 2, answer: String(n / d), hint: `Think: ${d} times what makes ${n}?`,
      table: table ? ROW12.map((k) => ttLine(d, TIMES, k)) : null, prompt: `<div class="tsent csum">${n} ${DIV} ${d} = ${ttGap}</div>`, explain: ttLine(n, DIV, d) };
  }
  const tpText = (p) => `<div class="tprob">${esc(p.t)}</div>`;
  const tpOp = (p) => (p.op === TIMES ? '× multiply' : '÷ divide');
  function tpChoice(p) {                       // «× or ÷?»: only choose the operation
    return { kind: 'choice', id: 'p' + p.a + p.b, prompt: tpText(p), options: [TIMES, DIV], answer: p.op, hint: p.key, read: true,
      explain: `${tpOp(p)} · ${p.key}`, chip: '× or ÷?' };
  }
  function tpSolve(p) {                        // «Solve it»: choose → the sum → the answer sentence (3 bones for the whole problem)
    const r = ttRes(p.a, p.op, p.b), answerText = p.sent.replace('___', r);
    const sum = { kind: 'free', numeric: true, answer: String(r), chip: 'Work it out',
      prompt: tpText(p) + `<div class="tadj tsum">${p.a} ${p.op} ${p.b} = ${ttGap}</div>` };
    const sent = { kind: 'free', numeric: true, answer: String(r), chip: 'Write the answer sentence',
      prompt: `<div class="tsent">${esc(p.sent).replace('___', '<span class="gapw">___</span>')}</div>` };
    return { kind: 'problem', id: 'p' + p.a + p.b, steps: [tpChoice(p), sum, sent], bones: 3, result: r, answerText,
      explain: `${ttLine(p.a, p.op, p.b)} · ${answerText}` };
  }
  function ttBonus(list) {                     // the Bonus: one result of the lesson in words, with the hyphen key (as in Numbers to 1000)
    const res = list.map((e) => Number(e.answer)), big = res.filter((n) => n > 12);
    const n = rand(big.length ? big : res);
    return Object.assign(bonusEx(n), { typeHyphen: true, tips: 'n1000' });
  }
  const TT_PER_LESSON = 6;
  const TLESSONS = ['In order: × 1 to × 6', 'In order: × 7 to × 12', 'Mixed up', 'Swap it round'];
  const tableLessons = {
    lessons: TLESSONS,
    lessonDesc: ['The table from the top, one by one. Look at the pattern!', 'The rest of the table, one by one', 'The table all mixed up', 'Mixed up, and the other way round too: 7 × 3'],
    chip: ['In order', 'In order', 'Mixed up', 'Swap it round'] };
  const TIMESTABLES = {
    id: 'timestables', lang: 'en', title: 'Times tables: 3, 4 and 8', sub: `3 ${TIMES} 7 · 56 ${DIV} 8`, color: '#0E9384',
    stages: [{ label: '3 times table' }, { label: '4 times table' }, { label: '8 times table' }, { label: 'Divide' }, { label: 'Problems' }],
    lessons: TLESSONS, lessonDesc: tableLessons.lessonDesc, chip: tableLessons.chip,
    stageLessons: [tableLessons, tableLessons, tableLessons,
      { lessons: ['Divide with the table', 'Divide'], lessonDesc: ['Divide: the times table is there to help you', 'Divide, without the table'], chip: ['Divide', 'Divide'] },
      { lessons: ['× or ÷?', 'Solve it'], lessonDesc: ['Read the problem and choose × or ÷', 'Choose × or ÷, work it out and write the answer'], chip: ['× or ÷?', 'Solve it'] }],
    plan(stage, lesson) {
      if (stage < 3) {
        const t = TABLES[stage];
        if (lesson < 2) {                      // in order; the ones already done stay in a column on the left
          const ks = ROW12.slice(lesson * 6, lesson * 6 + 6);
          return ks.map((k) => ttMul(t, k, false, ROW12.filter((j) => j < k).map((j) => ttLine(t, TIMES, j))));
        }
        const ks = shuffle(ROW12).slice(0, TT_PER_LESSON);
        let list;
        if (lesson === 2) list = ks.map((k) => ttMul(t, k, false));
        else {                                 // swap it round: half of them the other way (never 3 × 3: it looks the same)
          const sw = shuffle(ks.filter((k) => k !== t)).slice(0, TT_PER_LESSON / 2);
          list = ks.map((k) => ttMul(t, k, sw.includes(k)));
          list[0].start = 'Same answer, new order!';
        }
        return list.concat(ttBonus(list));
      }
      if (stage === 3) {
        const list = shuffle(DIVS).slice(0, TT_PER_LESSON).map((x) => ttDiv(x, lesson === 0));
        return lesson === 0 ? list : list.concat(ttBonus(list));
      }
      return lesson === 0 ? shuffle(TPROBS).slice(0, TT_PER_LESSON).map(tpChoice) : shuffle(TPROBS).slice(0, TT_PER_LESSON).map(tpSolve);
    },
    // Final: 6 sums from stages 1–4 (4 multiplications, half of them swapped round, and 2 divisions) and 4 problems «Solve it»
    final() {
      const muls = shuffle(TABLES.flatMap((t) => ROW12.map((k) => [t, k]))).slice(0, 4).map(([t, k], i) => ttMul(t, k, i % 2 === 1 && k !== t));
      const divs = shuffle(DIVS).slice(0, 2).map((x) => ttDiv(x, false));
      return shuffle(muls.concat(divs, shuffle(TPROBS).slice(0, 4).map(tpSolve)));
    },
    finalDesc: '10 at random: times tables, divisions and word problems. Atlas has 5 bones for the whole challenge.'
  };

  window.LEVELS = { en: [COMPARE, MATHS, NUMBERS1000, TIMESTABLES], es: [HIATO], ca: [] };
  window.TIMES_TEST = { TABLES, DIVS, TPROBS, ttTip, ttRes };
  window.MATHS_TEST = { inWords, SUMS, PROBS, calc, probResult };   // for automated tests
  window.COLS_KIT = { colEx, bonusEx, calc, shown, MINUS };          // the columns engine, reused by «Exchange across zero» (zero.js)
  window.N1000_TEST = { N1000, nWord, n1000Tip, n1000Wrong, NTIP };
})();
