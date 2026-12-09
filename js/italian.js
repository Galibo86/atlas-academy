// Atlas Academy — Italian (Italiano): levels 1 «Ciao!» and 2 «Numeri 0–20 e colori» (ficha D-20261208-italiano,
// content from the note C-20261208-03, education specialist, unchanged). Same engine as French: the clue is the word in
// Spanish (English underneath), the number as a digit, or just the colour. Locked until French level 4 has its star
// (Gabriel, 2026-12-08); the lock lives in ui.js (language screen).
(function () {
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const PER_LESSON = 8;                       // a lesson never has more than 8 words
  const BONUS = 2;                            // from stage 2: 2 words from earlier stages at the end

  // [italian, spanish, english, extra] — extra: 'n' = show a digit, '#hex' = show a colour
  const CIAO = [
    [['ciao', 'hola / adiós (con amigos)', 'hi / bye'], ['buongiorno', 'buenos días', 'good morning'], ['arrivederci', 'adiós', 'goodbye'], ['grazie', 'gracias', 'thank you'], ['per favore', 'por favor', 'please']],
    [['come stai?', '¿qué tal?', 'how are you?'], ['sto bene', 'estoy bien', 'I’m fine'], ['buonasera', 'buenas tardes · buenas noches', 'good evening'], ['a presto', 'hasta pronto', 'see you soon'], ['buonanotte', 'buenas noches (al dormir)', 'good night']],
    [['mi chiamo', 'me llamo', 'my name is'], ['come ti chiami?', '¿cómo te llamas?', 'what’s your name?'], ['ho otto anni', 'tengo ocho años', 'I’m eight'], ['quanti anni hai?', '¿cuántos años tienes?', 'how old are you?'], ['piacere', 'encantado', 'nice to meet you']]
  ];
  const NUMW = ['zero', 'uno', 'due', 'tre', 'quattro', 'cinque', 'sei', 'sette', 'otto', 'nove', 'dieci',
    'undici', 'dodici', 'tredici', 'quattordici', 'quindici', 'sedici', 'diciassette', 'diciotto', 'diciannove', 'venti'];
  const nums = (a, b) => NUMW.slice(a, b + 1).map((w, i) => [w, String(a + i), String(a + i), 'n']);
  const NUMCOL = [
    nums(0, 10),
    nums(11, 20),
    // colours in the masculine, like French; «blu» without an accent; «azzurro» is not taught here
    [['rosso', 'rojo', 'red', '#E5484D'], ['blu', 'azul', 'blue', '#2F6FED'], ['verde', 'verde', 'green', '#22A86B'], ['giallo', 'amarillo', 'yellow', '#FFC83D'], ['nero', 'negro', 'black', '#1B2A4A'],
     ['bianco', 'blanco', 'white', '#FFFFFF'], ['rosa', 'rosa', 'pink', '#F472B6'], ['arancione', 'naranja', 'orange', '#FF9F1C'], ['grigio', 'gris', 'grey', '#9CA3AF'], ['marrone', 'marrón', 'brown', '#8B5A2B']]
  ];

  // Atlas's hints for the typical mistakes (table of the note, unchanged), with the word on the screen.
  // Italian first, Spanish underneath (the bubble keeps the line break). Any other mistake: the usual «Quasi!…».
  // typed = what Feli wrote (spaces where the boxes have them), answer = the right word or phrase.
  function tip(typed, answer) {
    const t = String(typed).toLowerCase(), a = String(answer);
    if (t === a) return null;
    if (/^ho /.test(a) && t[0] !== 'h') return 'Ho (tengo) si scrive con h, ma non si sente.\nHo lleva h, aunque no suena.';
    if (a === 'diciassette') return 'Dici + a + ssette: diciassette.\nDos s y dos t.';
    if (a === 'arrivederci') return 'Arrivederci: doppia r, una c.\nDos r y una c.';
    if (/chi/.test(a) && !/chi/.test(t)) return `Ki si scrive chi: ${a === 'mi chiamo' ? a : a.split(' ').find((x) => /chi/.test(x)).replace(/\?$/, '')}.\nEl sonido «ki» se escribe chi.`;
    if (/tt/.test(a) && !/tt/.test(t)) { const w = a.split(' ').find((x) => /tt/.test(x)); return `Doppia t: ${w}.\nCon dos t.`; }
    if (a === 'dieci') return 'Dieci: d-i-e-c-i.';
    if (a === 'grazie' && (/zz/.test(t) || /c/.test(t))) return 'Grazie: una z.\nCon una z.';
    if (a === 'piacere' && /cc/.test(t)) return 'Piacere: una sola c.\nCon una c.';
    if (a === 'arancione') return 'In italiano: arancione.';
    if (/^buon/.test(a) && / /.test(t)) return `Tutto attaccato: ${a}.\nTodo junto.`;
    return null;
  }
  window.LEVEL_TIPS = Object.assign(window.LEVEL_TIPS || {}, { it: tip });

  // the clue shown above the boxes
  function clue(it) {
    const [, es, en, x] = it;
    if (x === 'n') return `<div class="tword">${esc(es)}</div>`;
    if (x && x[0] === '#') return `<div class="swatch big" style="background:${x}" role="img" aria-label="${esc(en)}"></div>`;   // colours: only the colour, no words
    return `<div class="tword sm">${esc(es)}</div><div class="tadj">${esc(en)}</div>`;
  }
  // long answers go on two rows, split at the space nearest the middle
  function rows(w) {
    if (w.length <= 13 || !w.includes(' ')) return w;
    const mid = w.length / 2; let best = -1;
    for (let i = 0; i < w.length; i++) if (w[i] === ' ' && (best < 0 || Math.abs(i - mid) < Math.abs(best - mid))) best = i;
    return w.slice(0, best) + '|' + w.slice(best + 1);
  }
  const write = (it, chip) => ({ kind: 'write', id: it[0], prompt: clue(it), answer: rows(it[0]), answerText: it[0], explain: `${it[1]} → ${it[0]}`, chip, tips: 'it' });
  // 3 options in stage 1; 4 from stage 2, so with 3 bones he can't get it right just by ruling out
  function choose(it, pool, n) {
    const others = shuffle(pool.filter((x) => x[0] !== it[0])).slice(0, n - 1).map((x) => x[0]);
    return { kind: 'choice', id: it[0], prompt: clue(it), options: shuffle([it[0], ...others]), answer: it[0], explain: `${it[1]} → ${it[0]}` };
  }

  // Same order as French: Scopri (choose) → Scrivi → A memoria, and a Bonus from stage 2.
  // prizeBase: where this level's prize moments start (premios del Italiano: 3 stages + final per level → 0–3, 4–7)
  function make(id, title, sub, color, labels, data, prizeBase) {
    return {
      id, lang: 'it', title, sub, color, prizeBase,
      stages: data.map((items, i) => ({ label: labels[i], items })),
      lessons: ['Scopri', 'Scrivi', 'A memoria'],
      lessonDesc: ['Scegli la parola giusta in italiano', 'Scrivi la parola in italiano', 'Scrivi a memoria, insieme alle tappe di prima'],
      chip: ['Scegli la parola', 'Scrivi la parola', 'Scrivi a memoria'],
      plan(stage, lesson) {
        const items = shuffle(data[stage]).slice(0, PER_LESSON);
        let ex = lesson === 0 ? items.map((it) => choose(it, data[stage], stage === 0 ? 3 : 4)) : items.map((it) => write(it));
        if (lesson === 2 && stage > 0) ex = shuffle(ex.slice(0, PER_LESSON - 2).concat(shuffle(data.slice(0, stage).flat()).slice(0, 2).map((it) => write(it))));
        if (stage > 0) ex = ex.concat(shuffle(data.slice(0, stage).flat()).slice(0, BONUS).map((it) => write(it, 'Bonus · ripasso')));
        return ex;
      },
      final() { return shuffle(data.flat()).slice(0, 10).map((it) => write(it, 'Tappa finale')); },
      finalDesc: '10 parole di tutte le tappe. Atlas ha 5 ossi per tutta la sfida.'
    };
  }

  window.LEVELS.it = [
    make('it-ciao', 'Ciao!', 'ciao · grazie · mi chiamo', '#009246', ['ciao, grazie…', 'come stai?', 'mi chiamo…'], CIAO, 0),
    make('it-numcol', 'Numeri 0–20 e colori', 'uno, due… rosso', '#CE2B37', ['0 – 10', '11 – 20', 'colori'], NUMCOL, 4)
  ];
})();
