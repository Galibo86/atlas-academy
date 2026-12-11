// Atlas Academy — English · Joining words (ficha D-20261211-because-so, nota C-20261211-01 del especialista educativo,
// contenido sin cambios). because (why?), so (what happens next?), before / after (the order 1 → 2 is always on the
// screen), and because spelt right. Engine of «a or an?»: Choose (two buttons) → Spell it (one box per letter) →
// Write it (free line, no boxes, so the number of boxes can't tell so from because). Final: 10 sentences, 5 bones.
(function () {
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const plain = (s) => String(s).normalize('NFD').replace(/[̀-ͯ]/g, '');
  const GAP = '<span class="gapw">___</span>';

  // ---- content of the note, unchanged: [sentence, answer] and, for before / after, [sentence, ①, ②, answer] ----
  const S1 = [['Atlas is wet ___ it is raining.', 'because'], ['Feli is wearing a scarf ___ it is cold.', 'because'],
    ['Atlas is tired ___ he ran in the park.', 'because'], ['The snowman is melting ___ the sun is hot.', 'because'],
    ['Mum opens the window ___ the room is hot.', 'because'], ['Atlas barks ___ he hears the door.', 'because'],
    ['Feli is happy ___ it is his birthday.', 'because'], ['We stay at home ___ it is Saturday.', 'because']];
  const S2 = [['It is raining, ___ Atlas is wet.', 'so'], ['It is cold, ___ Feli is wearing a scarf.', 'so'],
    ['Atlas ran in the park, ___ he is tired.', 'so'], ['The sun is hot, ___ the snowman is melting.', 'so'],
    ['The room is hot, ___ Mum opens the window.', 'so'], ['Atlas hears the door, ___ he barks.', 'so'],
    ['Feli is hungry, ___ he eats an apple.', 'so'], ['It is dark, ___ Dad turns on the light.', 'so']];
  // stage 3, in pairs: the same idea said both ways
  const S3 = [
    [['Feli puts on his boots ___ it is snowing.', 'because'], ['It is snowing, ___ Feli puts on his boots.', 'so']],
    [['Atlas drinks some water ___ he is thirsty.', 'because'], ['Atlas is thirsty, ___ he drinks some water.', 'so']],
    [['The shop is closed ___ it is Sunday.', 'because'], ['It is Sunday, ___ the shop is closed.', 'so']],
    [['We walk slowly ___ the ice is slippery.', 'because'], ['The ice is slippery, ___ we walk slowly.', 'so']]];
  const S4 = [['I eat breakfast ___ I go to school.', 'breakfast', 'school', 'before'], ['I go to school ___ I eat breakfast.', 'breakfast', 'school', 'after'],
    ['Feli brushes his teeth ___ he goes to bed.', 'teeth', 'bed', 'before'], ['Atlas has a bath ___ he plays in the mud.', 'mud', 'bath', 'after'],
    ['We wash our hands ___ we eat lunch.', 'wash hands', 'lunch', 'before'], ['Feli goes to sleep ___ he reads a story.', 'story', 'sleep', 'after'],
    ['We put on our coats ___ we go outside.', 'coats', 'outside', 'before'], ['Atlas goes for a walk ___ he has his dinner.', 'dinner', 'walk', 'after']];
  // final: 4 because, 3 so, 2 before, 1 after (the label ① song: especialista, 2026-12-11)
  const FINAL = [['Atlas is muddy ___ he played in the garden.', 'because'], ['It is very windy, ___ Feli holds his hat.', 'so'],
    ['Mum puts on her glasses ___ she wants to read.', 'because'], ['The biscuits are hot, ___ we wait.', 'so'],
    ['The road is icy, ___ the bus goes slowly.', 'so'], ['Feli laughs ___ Atlas does a funny trick.', 'because'],
    ['The baby is crying ___ she is hungry.', 'because'], ['Atlas sniffs the box ___ he opens it.', 'sniff', 'open', 'before'],
    ['Feli does his homework ___ he plays.', 'homework', 'play', 'before'], ['We clap ___ the song ends.', 'song', 'clap', 'after']];

  // ---- Atlas's tips (table of the note, unchanged), with the sentence of the screen ----
  // misspellings of the note → the word Feli meant
  const MEANT = { becos: 'because', becuase: 'because', becouse: 'because', beacuse: 'because', becaus: 'because',
    sow: 'so', soo: 'so', sou: 'so', befor: 'before', befour: 'before', bifore: 'before', afther: 'after', arfter: 'after', afta: 'after' };
  const SPELL = { because: 'Because: be + cause. b-e-c-a-u-s-e.', so: 'So has two letters: s-o.', before: 'Before ends with e: be-fore.', after: 'After: a-f-t-e-r.' };
  // Castilian: the tip translates what Feli wrote (especialista, 2026-12-11), not the answer
  const ES = { porque: ['porque', 'because'], antes: ['antes', 'before'], despues: ['después', 'after'], 'asi que': ['así que', 'so'] };
  // the meaning: Feli wrote «word» where «answer» goes
  function meaning(word, answer, ex) {
    const s = ex && ex.sent;
    if (!s) return null;
    if (answer === 'because' && word === 'so') return `The second part tells us why. ${s}`;
    if (answer === 'so' && word === 'because') return `The second part is what happens next. ${s}`;
    if ((answer === 'before' && word === 'after') || (answer === 'after' && word === 'before')) return ex.order ? `Look at 1 and 2: first ${ex.order[0]}, then ${ex.order[1]}. ${s}` : null;
    return null;
  }
  // typed: what Feli wrote; answer: the joining word; ex: the exercise (ex.sent: the whole sentence; ex.order: ① and ②)
  function tip(typed, answer, ex) {
    const t = String(typed).toLowerCase().replace(/\s+/g, ' ').trim(), p = plain(t);
    if (t === answer) return null;
    if (ES[p]) {
      const [w, en] = ES[p], m = en === answer ? null : meaning(en, answer, ex);
      return `That’s Spanish! ${w} = ${en}.` + (m ? `\n${m}` : '');
    }
    const word = MEANT[t] || t;
    if (word === answer) return SPELL[answer] || null;          // the right word, spelt wrong
    return meaning(word, answer, ex);                           // the other word (also spelt wrong): the meaning first
  }

  // ---- exercises ----
  const CHIP = ['Choose', 'Spell it', 'Write it'];
  const orderHtml = (o) => (o ? `<div class="jorder"><span class="j1"><b>1</b>${esc(o[0])}</span><span class="jarr">→</span><span class="j2"><b>2</b>${esc(o[1])}</span></div>` : '');
  // x: [sentence, answer] or [sentence, ①, ②, answer]; lesson 0 Choose, 1 Spell it, 2 Write it (and the final)
  function ex(x, lesson, chip) {
    const s = x[0], answer = x[x.length - 1], order = x.length === 4 ? [x[1], x[2]] : null;
    const sent = s.replace('___', answer), o = orderHtml(order);
    const base = { id: 'j' + s, answer, sent, order, explain: sent, tips: 'joining',
      prompt: `<div class="tsent">${esc(s).replace('___', GAP)}</div>${o}`,
      donePrompt: `<div class="tsent">${esc(s).replace('___', `<b class="vp">${esc(answer)}</b>`)}</div>${o}` };
    if (lesson === 0) {
      const opts = order ? ['before', 'after'] : ['because', 'so'], other = opts[0] === answer ? opts[1] : opts[0];
      const h = tip(other, answer, base);
      return Object.assign(base, { kind: 'choice', options: opts, optHints: h ? { [other]: h } : {}, chip: chip || CHIP[0] });
    }
    if (lesson === 1) return Object.assign(base, { kind: 'write', answerText: answer, chip: chip || CHIP[1] });
    return Object.assign(base, { kind: 'free', full: answer, chip: chip || CHIP[2] });
  }
  const BACK = 2;   // 8 per lesson in every stage (note)
  // 2 of the 8 come back from the stages before (note), from stage 3 on
  const back = (stage) => shuffle(stage === 2 ? S1.concat(S2) : S1.concat(S2, S3.flat())).slice(0, BACK);
  function plan(stage, lesson) {
    if (stage === 0) return shuffle(S1).map((x) => ex(x, lesson));
    if (stage === 1) return shuffle(S2).map((x) => ex(x, lesson));
    if (stage === 2) {
      // 3 pairs + 2 from before; lessons 1 and 2 leave out a different pair, so the 4 pairs come out; the pairs one
      // after the other in Choose and Spell it, all at random in Write it (especialista, 2026-12-11)
      const out = lesson === 0 ? 3 : lesson === 1 ? 0 : Math.floor(Math.random() * 4);
      const pairs = shuffle(S3.filter((_, i) => i !== out)).map((p) => shuffle(p).map((x) => ex(x, lesson))), old = back(2).map((x) => ex(x, lesson));
      if (lesson === 2) return shuffle(pairs.flat().concat(old));
      return shuffle(pairs.concat(old.map((e) => [e]))).flat();
    }
    // stage 4: 6 of the 8 (3 before + 3 after) + 2 from before; lessons 1 and 2 together show all 8
    const BEF = S4.filter((x) => x[3] === 'before'), AFT = S4.filter((x) => x[3] === 'after');
    const drop = lesson === 0 ? [3, 3] : lesson === 1 ? [0, 0] : [Math.floor(Math.random() * 4), Math.floor(Math.random() * 4)];
    const six = BEF.filter((_, i) => i !== drop[0]).concat(AFT.filter((_, i) => i !== drop[1]));
    return shuffle(six.concat(back(3)).map((x) => ex(x, lesson)));
  }
  const L13 = { lessons: CHIP.slice(), chip: CHIP,
    lessonDesc: ['Read the sentence and choose the joining word', 'Spell the joining word: one box for each letter', 'Write the joining word. No boxes this time!'] };
  const L4 = { lessons: CHIP.slice(), chip: CHIP,
    lessonDesc: ['Look at 1 and 2 and choose before or after', 'Look at 1 and 2 and spell before or after', 'Look at 1 and 2 and write the joining word. No boxes!'] };
  const JOIN = {
    id: 'joining', lang: 'en', title: 'Joining words', sub: 'because · so · before · after', color: '#1971C2',
    stages: [{ label: 'because (why?)' }, { label: 'so (what happens next?)' }, { label: 'because or so?' }, { label: 'before or after?' }],
    lessons: L13.lessons, lessonDesc: L13.lessonDesc, chip: CHIP,
    stageLessons: [L13, L13, L13, L4],
    plan,
    final() { return shuffle(FINAL).map((x) => ex(x, 2, 'Sentences')); },
    finalName: 'Sentences',
    finalDesc: '10 sentences. Write the joining word. Atlas has 5 bones for the whole challenge.'
  };

  window.LEVEL_TIPS = Object.assign(window.LEVEL_TIPS || {}, { joining: tip });
  // on the English map, right after «a or an?» (the other Year 3 grammar level)
  const en = window.LEVELS.en, at = en.findIndex((l) => l.id === 'aan');
  en.splice(at >= 0 ? at + 1 : en.length, 0, JOIN);
  window.JOIN_TEST = { S1, S2, S3, S4, FINAL, tip, plan, final: JOIN.final };   // for automated tests
})();
