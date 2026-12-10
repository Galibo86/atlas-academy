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

  // ---------------------------------------------------------------------------------------------------------------
  // Level 5 «Parole gemelle» (ficha D-20261209-parole-gemelle, note C-20261209-01, specialist's OK 2026-12-09).
  // Spanish endings that change in a fixed way in Italian. The clue is the Spanish word with the part that changes in
  // colour; in «Con aiuto» the Italian part of the rule is already in the boxes (grey, can't be erased).
  // Shown after level 2 while levels 3 and 4 don't exist, and opens with the star of level 2.
  // [spanish, italian]
  const GEMELLE = [
    [['canción', 'canzione'], ['estación', 'stazione'], ['lección', 'lezione'], ['atención', 'attenzione'], ['colección', 'collezione'], ['emoción', 'emozione'], ['nación', 'nazione'], ['asociación', 'associazione']],
    [['bondad', 'bontà'], ['unidad', 'unità'], ['edad', 'età'], ['universidad', 'università'], ['felicidad', 'felicità'], ['curiosidad', 'curiosità'], ['velocidad', 'velocità'], ['libertad', 'libertà']],
    [['posible', 'possibile'], ['imposible', 'impossibile'], ['terrible', 'terribile'], ['invisible', 'invisibile'], ['horrible', 'orribile'], ['visible', 'visibile'], ['amable', 'amabile']],
    [['doctor', 'dottore'], ['actor', 'attore'], ['tractor', 'trattore'], ['insecto', 'insetto'], ['perfecto', 'perfetto'], ['directo', 'diretto'], ['octubre', 'ottobre'], ['septiembre', 'settembre']]
  ];
  // final «Detective di parole»: 10 words he has never seen; some carry two rules
  const GEM_FINAL = [['información', 'informazione'], ['solución', 'soluzione'], ['situación', 'situazione'], ['protección', 'protezione'], ['comunidad', 'comunità'],
    ['actividad', 'attività'], ['electricidad', 'elettricità'], ['probable', 'probabile'], ['noble', 'nobile'], ['producto', 'prodotto']];
  const ES_OF = {};
  GEMELLE.flat().concat(GEM_FINAL).forEach((p) => { ES_OF[p[1]] = p[0]; });
  // the part of the Spanish word that changes: -cción / -ción, -dad / -tad, -ble, ct / pt (all the ones that apply)
  function marked(es) {
    const parts = [];
    const end = es.match(/c?ción$|[dt]ad$|ble$/);
    const mid = es.match(/ct|pt/);
    if (mid) parts.push([mid.index, mid.index + 2]);
    if (end) parts.push([end.index, es.length]);
    parts.sort((a, b) => a[0] - b[0]);
    let out = '', k = 0;
    parts.forEach(([a, b]) => { out += esc(es.slice(k, a)) + `<span class="vp">${esc(es.slice(a, b))}</span>`; k = b; });
    return out + esc(es.slice(k));
  }
  const gemClue = (es) => `<div class="tword${es.length > 8 ? ' sm' : ''} gem">${marked(es)}</div>`;
  // «Con aiuto»: which letters are already written. Stages 1–3: the new ending; stage 4: the «tt» in the middle.
  function givenMask(it, stage) {
    const g = Array.from(it).map(() => false);
    if (stage === 3) { const i = it.indexOf('tt'); if (i >= 0) { g[i] = true; g[i + 1] = true; } return g; }
    const tail = ['zione', 'tà', 'bile'][stage];
    if (tail && it.slice(-tail.length) === tail) for (let i = it.length - tail.length; i < it.length; i++) g[i] = true;
    return g;
  }
  const gWrite = (p, chip, given) => ({ kind: 'write', id: p[1], prompt: gemClue(p[0]), answer: p[1], answerText: p[1], explain: `${p[0]} → ${p[1]}`, chip, tips: 'itg', given });

  // Atlas's hints (table of the note, unchanged), in Spanish, with the word on the screen. Any other mistake: «Quasi!…».
  function gemTip(typed, answer) {
    const t = String(typed).toLowerCase(), a = String(answer), es = ES_OF[a] || '';
    if (t === a) return null;
    const dbl = (w) => { const m = w.match(/([a-z])\1/); return m ? m[0] : ''; };
    if (a === 'ottobre' && /u/.test(t)) return 'Octubre → ottobre: ct se convierte en tt, y la u se cambia por o.';
    if (a === 'settembre' && /ie/.test(t)) return 'Septiembre → settembre: pt se convierte en tt, y la ie se queda en e.';
    if (/ct|pt/.test(es) && (/ct|pt/.test(t) || !/tt/.test(t))) return `${es.indexOf('pt') >= 0 ? 'pt' : 'ct'} se convierte en tt: ${es} → ${a}.`;
    if (/ore$/.test(a) && /or$/.test(t)) return `En italiano la palabra acaba en vocal: -or se convierte en -ore. ${a}.`;
    if (/zione$/.test(a)) {
      if (a === 'stazione' && /^es/.test(t)) return 'En italiano, es- al principio pierde la e: estación → stazione (como escuela → scuola).';
      if (/czion/.test(t)) return `-cción se convierte en -zione: la c de antes desaparece. ${es} → ${a}.`;
      if (/zzion/.test(t)) return '-ción se escribe -zione, con una sola z.';
      if (a === 'collezione' && /^col[^l]/.test(t)) return 'Collezione lleva ll, como colección.';
      const d = dbl(a.replace(/zione$/, ''));
      if (d && t.indexOf(d) < 0) return `Esta palabra dobla una letra en italiano: ${a}.`;
      if (!/zione$/.test(t)) return 'En italiano, -ción se convierte en -zione.';
    }
    if (/tà$/.test(a) && /(tá|ta|tad|dad|da)$/.test(t)) return `-${/tad$/.test(es) ? 'tad' : 'dad'} se convierte en -tà, con el acento hacia abajo: ${a}.`;
    if (/bile$/.test(a)) {
      if (a === 'orribile' && t[0] === 'h') return 'En italiano no se escribe la h del principio: orribile.';
      if (/ble$/.test(t)) return `-ble se convierte en -bile: ${a}.`;
      if (/ss/.test(a) && !/ss/.test(t)) return `${a.charAt(0).toUpperCase() + a.slice(1)} lleva doble s. Algunas palabras doblan una letra en italiano: ${a}, associazione.`;
    }
    return null;
  }
  window.LEVEL_TIPS.itg = gemTip;

  const GEM_PER = 8;
  const gemelle = {
    id: 'it-gemelle', lang: 'it', title: 'Parole gemelle', sub: 'canción → canzione', color: '#0B7A75', prizeBase: 8,
    after: 'it-numcol', lockedMeta: 'Vinci la stella di «Numeri 0–20 e colori»',
    stages: GEMELLE.map((items, i) => ({ label: ['-ción → -zione', '-dad → -tà', '-ble → -bile', 'ct → tt'][i], items })),
    lessons: ['Con aiuto', 'Scrivi', 'A memoria'],
    lessonDesc: ['Scrivi la parola in italiano: la parte nuova c’è già', 'Scrivi la parola in italiano', 'Scrivi a memoria, insieme alle parole di prima'],
    chip: ['Con aiuto', 'Scrivi la parola', 'Scrivi a memoria'],
    plan(stage, lesson) {
      const items = shuffle(GEMELLE[stage]).slice(0, GEM_PER);
      let ex = items.map((p) => gWrite(p, null, lesson === 0 ? givenMask(p[1], stage) : null));
      if (lesson === 2 && stage > 0) ex = shuffle(ex.slice(0, GEM_PER - 2).concat(shuffle(GEMELLE.slice(0, stage).flat()).slice(0, 2).map((p) => gWrite(p))));
      if (stage > 0) ex = ex.concat(shuffle(GEMELLE.slice(0, stage).flat()).slice(0, BONUS).map((p) => gWrite(p, 'Bonus · ripasso')));
      return ex;
    },
    final() {
      const ex = shuffle(GEM_FINAL).map((p) => gWrite(p, 'Detective di parole'));
      ex[0].start = 'Parole nuove! Usa le regole, Feli.';
      return ex;
    },
    finalName: 'Detective di parole',
    finalDesc: '10 parole nuove. Atlas ha 5 ossi per tutta la sfida.',
    doneSay: 'L’hai scoperto tu, Feli!'
  };

  window.LEVELS.it = [
    make('it-ciao', 'Ciao!', 'ciao · grazie · mi chiamo', '#009246', ['ciao, grazie…', 'come stai?', 'mi chiamo…'], CIAO, 0),
    make('it-numcol', 'Numeri 0–20 e colori', 'uno, due… rosso', '#CE2B37', ['0 – 10', '11 – 20', 'colori'], NUMCOL, 4),
    gemelle
  ];
})();
