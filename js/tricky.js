// Atlas Academy — English · «Tricky words» (ficha D-20261213-tricky-words, nota C-20261213-01 del especialista educativo,
// contenido sin cambios). 32 words of the official Year 3/4 spelling list, by their trap: double letters, silent letters,
// ough/augh/eigh/ear, British spelling. Lesson 1 «Look, cover, write» (the word 3 s with the trap marked, then covered),
// lesson 2 «In a sentence» (the gap with the Spanish word underneath). Always one free line: boxes would tell how many
// letters there are and give the trap away. Final: 10 new sentences, no help, 5 bones.
(function () {
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const GAP = '<span class="gapw">___</span>';

  // ---- content of the note, unchanged ---- [word with its trap in brackets, Spanish, sentence of lesson 2]
  const STAGES = [
    [['a[dd]re[ss]', 'dirección', 'What is your ___?'], ['a[rr]ive', 'llegar', 'The train will ___ at six o’clock.'],
      ['a[pp]ear', 'aparecer', 'The rabbit will ___ from the hat.'], ['di[ff][e]rent', 'diferente', 'My cat is ___ from Atlas.'],
      ['di[ff]icult', 'difícil', 'This puzzle is very ___.'], ['po[ss][ible]', 'posible', 'Is it ___ to fly to the moon?'],
      ['pre[ss][ure]', 'presión', 'Check the ___ in your bike tyres.'], ['o[pp]osite', 'enfrente de', 'The bakery is ___ the park.']],
    [['ans[w]er', 'contestar', 'Put up your hand to ___ the question.'], ['i[s]land', 'isla', 'We swam to a small ___ in the sea.'],
      ['g[u]ard', 'guardia', 'A ___ stands at the castle door.'], ['g[u]id[e]', 'guía', 'Our ___ showed us the museum.'],
      ['b[u]ild', 'construir', 'Let’s ___ a sandcastle.'], ['fr[ui]t', 'fruta', 'An apple is a ___.'],
      ['b[u]sy', 'ocupada', 'Mum is ___ today: she has lots of work.'], ['str[aigh]t', 'recta', 'Draw a ___ line with your ruler.']],
    [['c[augh]t', 'atrapó', 'Atlas ___ the ball!'], ['th[ough]t', 'pensé', 'I ___ it was Monday.'],
      ['thr[ough]', 'a través de', 'We walked ___ the forest.'], ['en[ough]', 'suficientes', 'Have we got ___ chairs for everyone?'],
      ['[eigh]t', 'ocho', 'A spider has ___ legs.'], ['w[eigh]t', 'peso', 'What is the ___ of this bag of apples?'],
      ['h[ear]d', 'oí', 'I ___ a strange noise last night.'], ['[ear]ly', 'temprano', 'We got up ___ for the trip.']],
    [['fav[our]ite', 'favorito', 'Blue is my ___ colour.'], ['cent[re]', 'centro', 'Our flat is in the ___ of town.'],
      ['[F]eb[r]uary', 'febrero', '___ is the shortest month.'], ['lib[r]ary', 'biblioteca', 'We borrow books from the ___.'],
      ['calend[ar]', 'calendario', 'Look at the ___ to find the date.'], ['min[ute]', 'minuto', 'Wait a ___, please!'],
      ['su[r]prise', 'sorpresa', 'Mum made a cake as a ___.'], ['re[mem]ber', 'recordar', 'Did you ___ your PE kit?']]
  ];
  const FINAL = [['It is ___ to swim in a cold sea.', 'difícil', 'difficult'], ['Atlas ___ the frisbee in his mouth.', 'atrapó', 'caught'],
    ['My ___ animal is the elephant.', 'favorito', 'favourite'], ['Can you ___ my question?', 'contestar', 'answer'],
    ['The bus goes ___ the tunnel.', 'a través de', 'through'], ['My birthday is in ___.', 'febrero', 'February'],
    ['Please write your ___ on the letter.', 'dirección', 'address'], ['The tower is tall and ___.', 'recta', 'straight'],
    ['Atlas ___ the doorbell and barked.', 'oyó', 'heard'], ['We had a big ___ at the party!', 'sorpresa', 'surprise']];

  // Atlas's hints: word → [[typical mistakes], what he says]
  const TIPS = {
    address: [[['adress', 'addres'], 'Address has two d’s and two s’s: a-dd-re-ss.']],
    arrive: [[['arive'], 'Double r: ar-rive.']],
    appear: [[['apear'], 'Double p: ap-pear.']],
    different: [[['diferent', 'diffrent'], 'Say it slowly: dif-fer-ent. Double f, and an e in the middle.']],
    difficult: [[['dificult'], 'Double f: dif-fi-cult.']],
    possible: [[['posible', 'possable'], 'Double s, and it ends in -ible: pos-si-ble.']],
    pressure: [[['presure'], 'Pressure keeps the double s of press: press-ure.']],
    opposite: [[['oposite'], 'Double p: op-po-site.']],
    answer: [[['anser'], 'There’s a silent w: ans-w-er.']],
    island: [[['iland'], 'Island has a silent s: is-land.']],
    guard: [[['gard', 'gaurd'], 'Guard: g-u-ard. The u is silent.']],
    guide: [[['gide', 'guid'], 'Guide: g-u-i-d-e.']],
    build: [[['bild'], 'Build: b-u-i-l-d. The u is silent.']],
    fruit: [[['frut', 'froot'], 'Fruit: fr-ui-t.']],
    busy: [[['bizzy', 'bisy'], 'It sounds like ‘bizzy’, but it’s spelt b-u-s-y.']],
    straight: [[['strait', 'strate'], 'Straight has a silent gh: str-aigh-t.']],
    caught: [[['cort', 'cought'], 'Caught: c-augh-t, like taught.'], [['catched'], 'Catch is irregular: catch → caught, c-augh-t.']],
    thought: [[['thort', 'thougt'], 'Thought: th-ough-t, like bought.'], [['thinked'], 'Think is irregular: think → thought, th-ough-t.']],
    through: [[['thru', 'threw'], 'Through: thr-ough. (Threw is the past of throw.)']],
    enough: [[['enuf', 'enouf'], 'Here ough sounds ‘uff’: en-ough.']],
    eight: [[['ate', 'eigt'], 'Eight: eigh-t, like weigh.']],
    weight: [[['wait'], 'Wait means ‘esperar’. Weight is how heavy something is: w-eigh-t.'], [['weigth'], 'Weight: w-eigh-t. The h comes before the t.']],
    heard: [[['herd'], 'Heard has hear inside: h-ear-d. You hear with your ears.'], [['heared'], 'Hear is irregular: hear → heard, h-ear-d.']],
    early: [[['erly'], 'Early: ear-ly.']],
    favourite: [[['favorite'], 'In British English: favourite, with o-u.']],
    centre: [[['center'], 'In British English: centre, with r-e at the end.']],
    February: [[['febuary'], 'Say it slowly: Feb-ru-ar-y. There’s an r after the b.'], [['february'], 'Months start with a capital letter: February.']],
    library: [[['libary'], 'Say it slowly: li-brar-y. There’s an r after the b.']],
    calendar: [[['calender'], 'Calendar ends in -ar: cal-en-dar.']],
    minute: [[['minit'], 'Min-ute: it ends in -ute.']],
    surprise: [[['suprise'], 'There’s an r after su: sur-prise.']],
    remember: [[['rember', 'remeber'], 'Say it slowly: re-mem-ber.']]
  };
  function tip(typed, answer) {
    const t = String(typed).trim(); if (t === answer) return null;
    const hit = (TIPS[answer] || []).find((x) => x[0].includes(t.toLowerCase()));
    return hit ? hit[1] : null;
  }
  // Right words that are not the tricky one: no mistake, no bone; Atlas asks for the tricky word with its first letter
  const ALSO = { difficult: ['hard', 'difícil'], build: ['make', 'construir'], centre: ['middle', 'centro'], through: ['across', 'a través de'], answer: ['reply', 'contestar'] };

  // ---- exercises ----
  const CHIP = ['Look, cover, write', 'In a sentence'];
  const plain = (w) => w.replace(/[[\]]/g, '');
  const marked = (w) => esc(w).replace(/\[/g, '<b class="hd">').replace(/\]/g, '</b>');
  const MARK = {}; STAGES.flat().forEach((x) => { MARK[plain(x[0])] = marked(x[0]); });
  function base(answer, es) {
    const also = ALSO[answer];
    // shift: the keyboard has ⇧ in the whole level (only on «February» it would give the capital away); caps: the capital counts
    const o = { kind: 'free', answer, answerText: answer, tips: 'tricky', shift: true, es, mark: MARK[answer] };
    if (answer === 'February') o.caps = true;
    if (also) o.near = { [also[0]]: `Yes, ${also[0]} means ${also[1]} too! Now write the tricky word: it starts with ${answer[0]}.` };
    return o;
  }
  function look(x) {                                              // lesson 1: the word is shown, covered, and Feli writes it
    const w = plain(x[0]), es = `<div class="tsent twes">${esc(x[1])}</div>`;
    return Object.assign(base(w, x[1]), { id: 'twl-' + w, look: true, prompt: es, explain: `${w} = ${x[1]}`, chip: CHIP[0],
      donePrompt: `<div class="tsent">${MARK[w]}</div><div class="tadj">(${esc(x[1])})</div>` });
  }
  function sentence(s, es, w, id, chip) {
    const tail = `<div class="tadj">(${esc(es)})</div>`;
    return Object.assign(base(w, es), { id, sent: s.replace('___', w), explain: s.replace('___', w), chip,
      prompt: `<div class="tsent">${esc(s).replace('___', GAP)}</div>${tail}`,
      donePrompt: `<div class="tsent">${esc(s).replace('___', `<b class="vp">${esc(w)}</b>`)}</div>${tail}` });
  }
  // lookHelp: «Look, cover, write» for free after 2 failed Checks; the helped word comes back at the end of the lesson
  const gap = (x) => Object.assign(sentence(x[2], x[1], plain(x[0]), 'tws-' + plain(x[0]), CHIP[1]), { lookHelp: true });
  function plan(stage, lesson) {
    if (lesson === 0) return shuffle(STAGES[stage]).map(look);
    // stage 4: its 8 sentences + 2 that come back, from two different stages (especialista, 2026-12-13)
    const old = stage === 3 ? shuffle([0, 1, 2]).slice(0, 2).map((s) => shuffle(STAGES[s])[0]) : [];
    return shuffle(STAGES[stage].concat(old)).map(gap);
  }
  const TRICKY = {
    id: 'tricky', lang: 'en', title: 'Tricky words', sub: 'address · caught · favourite', color: '#C2255C',
    stages: [{ label: 'Double letters' }, { label: 'Silent letters' }, { label: 'ough, augh, eigh, ear' }, { label: 'British spelling' }],
    lessons: CHIP.slice(), chip: CHIP,
    lessonDesc: ['Look at the word. Atlas covers it. Then write it!', 'Read the sentence and write the tricky word'],
    plan,
    final() { return shuffle(FINAL).map((x) => sentence(x[0], x[1], x[2], 'twf-' + x[2], 'Sentences')); },
    finalName: 'Sentences',
    finalDesc: '10 new sentences. Write the tricky word. Atlas has 5 bones for the whole challenge.'
  };

  window.LEVEL_TIPS = Object.assign(window.LEVEL_TIPS || {}, { tricky: tip });
  window.LEVELS.en.push(TRICKY);                                   // last on the English map (loaded after multiply.js)
  window.TRICKY_TEST = { STAGES, FINAL, TIPS, ALSO, tip, plan, final: TRICKY.final, plain };   // for automated tests
})();
