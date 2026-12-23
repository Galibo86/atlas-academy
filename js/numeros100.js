// Atlas Academy — Castellano · Números hasta 100 (ficha D-20261222-numeros-100-es, nota C-20261222-02 del especialista
// educativo, contenido sin cambios). The engine of «Nombres fins a 100» / «Nombres fins a 1000»:
// stage 1 Elige → Escribe con ayuda → Escribe; stage 2 Escribe con ayuda → Escribe → Escribe (the same 8, failed first);
// stages 3 and 4 Escribe con chuleta (free line, the sheet up on the right) → Escribe → Escribe (failed first).
// No boxes in stages 3 and 4: they would give away the «y». Stage 4: a sentence with the figure.
// Bones: 3 for one word, 4 for three words; final of 10 with 5 shared bones. Everything in Castilian.
(function () {
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const cap = (w) => w.charAt(0).toUpperCase() + w.slice(1);

  // ---- content of the note, unchanged ----
  const ST = [
    [[20, 'veinte'], [30, 'treinta'], [40, 'cuarenta'], [50, 'cincuenta'], [60, 'sesenta'], [70, 'setenta'], [80, 'ochenta'], [90, 'noventa'], [100, 'cien']],
    [[22, 'veintidós'], [23, 'veintitrés'], [24, 'veinticuatro'], [25, 'veinticinco'], [26, 'veintiséis'], [27, 'veintisiete'], [28, 'veintiocho'], [29, 'veintinueve']],
    [[32, 'treinta y dos'], [46, 'cuarenta y seis'], [53, 'cincuenta y tres'], [65, 'sesenta y cinco'], [74, 'setenta y cuatro'],
      [87, 'ochenta y siete'], [92, 'noventa y dos'], [99, 'noventa y nueve']],
    [[24, 'veinticuatro', 'En mi clase hay 24 niños.'], [72, 'setenta y dos', 'Mi abuelo tiene 72 años.'], [60, 'sesenta', 'Una hora tiene 60 minutos.'],
      [48, 'cuarenta y ocho', 'El álbum tiene 48 cromos.'], [26, 'veintiséis', 'El abecedario inglés tiene 26 letras.'],
      [55, 'cincuenta y cinco', 'En el autobús caben 55 personas.'], [100, 'cien', 'La bici cuesta 100 euros.'], [30, 'treinta', 'Abril tiene 30 días.']]
  ];
  const FINAL = [[40, 'cuarenta'], [22, 'veintidós'], [36, 'treinta y seis'], [100, 'cien'], [57, 'cincuenta y siete'], [23, 'veintitrés'],
    [68, 'sesenta y ocho'], [70, 'setenta'], [84, 'ochenta y cuatro'], [95, 'noventa y cinco']];

  // ---- the parts of an answer ----
  const ACC = { dos: 'dós', tres: 'trés', seis: 'séis' };          // dos, tres, seis: with a tilde only when stuck (veintidós)
  const plain = (w) => w.replace(/á/g, 'a').replace(/é/g, 'e').replace(/í/g, 'i').replace(/ó/g, 'o').replace(/ú/g, 'u');
  const parts = (a) => { const m = /^([a-z]+) y ([a-z]+)$/.exec(a); return m ? { T: m[1], U: m[2] } : null; };   // treinta y dos → treinta, dos
  // the form in one word from 31 to 99 (treintaidós, cuarentaiséis): right, not perfect, never asked
  const oneWord = (a) => { const p = parts(a); return p ? `${p.T}i${ACC[p.U] || p.U}` : null; };

  // ---- Atlas's tips: the table of the note, in its order, with the number on the screen ----
  const CAT = ['vint', 'trenta', 'quaranta', 'cinquanta', 'seixanta', 'setanta', 'vuitanta', 'noranta', 'cent'];
  const UNIT_TENS = { sietenta: 'setenta', nueventa: 'noventa', cincoenta: 'cincuenta', seisenta: 'sesenta', cuatrenta: 'cuarenta', ochoenta: 'ochenta' };
  function tip(typed, answer) {
    const s = String(typed).toLowerCase().replace(/\s+/g, ' ').trim(), a = String(answer);
    if (s === a || s === oneWord(a)) return null;
    const toks = s.split(/[- ]+/), p = parts(a), twenty = /^veinti/.test(a);
    // 1 · Catalan (trenta, quaranta… cent, vint-i-dos, trenta-dos)
    if (toks.some((w) => CAT.includes(w) || /^vint/.test(w))) return `Eso es catalán. En castellano: ${a}.`;
    // 2 · a hyphen (treinta-y-dos, treinta-dos, veinti-dos)
    if (s.indexOf('-') >= 0) return `En castellano los números no llevan guion: ${a}.`;
    // 3 · from 22 to 29 apart (veinte y dos, veinti dos, veinte dos)
    if (twenty && / /.test(s) && /^veint/.test(s)) return `Del 21 al 29 se escribe todo junto: ${a}.`;
    if (p) {
      const flat = plain(s.replace(/ /g, '')), T = p.T, U = p.U;
      // 4 · from 32 to 99 without the y, or stuck without the i (treinta dos, treintados, treintaydos)
      if (!/ y /.test(s) && (flat === T + U || flat === T + 'y' + U)) return `Entre la decena y la unidad va y, separado: ${a}.`;
      // 5 · i instead of y (treinta i dos)
      if (plain(s) === `${T} i ${U}`) return `En castellano es y: ${a}.`;
      // 7 · a tilde on the number alone (treinta y dós, cuarenta y séis, cincuenta y trés)
      if (ACC[U] && s === `${T} y ${ACC[U]}`) return `${cap(U)}, solo, no lleva tilde: ${a}. Pegado sí: veinti${ACC[U]}.`;
    }
    // 6 · the tilde missing (veintidos, veintitres, veintiseis)
    if (twenty && a !== plain(a) && s === plain(a)) return `${cap(a)} es aguda y acaba en s: lleva tilde.`;
    // 8 · the ten made with the unit (sietenta, nueventa, cincoenta, seisenta, cuatrenta, ochoenta)
    const bad = toks.find((w) => UNIT_TENS[w]);
    if (bad) return `Esta decena cambia: ${UNIT_TENS[bad]}, no ${bad}.`;
    // 9 · cien: ciento, cién, un cien
    if (a === 'cien' && /^(ciento|cién|un cien)$/.test(s)) return 'Cien, solo, es cien.';
    // 10 · b for v (beinte, bentidós, nobenta), with the word on the screen
    const aw = a.split(' '), sw = s.split(' ');
    if (aw.length === sw.length) {
      const bv = (w, x) => Array.from(w).some((c, j) => c === 'v' && x.charAt(j) === 'b');   // a b where the word has its v (bentidós)
      const i = aw.findIndex((w, k) => w !== sw[k] && bv(w, sw[k]));
      if (i >= 0 && aw.every((w, k) => k === i || w === sw[k])) return `${cap(aw[i])} se escribe con v.`;
    }
    // 11 · veinte in 22–29 (veinteidós, veinteycuatro)
    if (twenty && /^veinte/.test(s) && !/ /.test(s)) return `Del 21 al 29 se escribe con veinti-: ${a}.`;
    return null;
  }
  // the form in one word (treintaidós): no bone lost, not perfect; comes back at the end of the lesson
  function soft(answer) {
    const f = oneWord(answer);
    return f ? { [f]: `También es correcto, pero casi siempre se escribe separado: ${answer}.` } : null;
  }

  // ---- the wrong options of «Elige» (stage 1): only the mistakes of the table; 30 has only one (2 buttons, especialista) ----
  const WRONG = { 20: ['vint', 'beinte'], 30: ['trenta'], 40: ['quaranta', 'cuatrenta'], 50: ['cinquanta', 'cincoenta'], 60: ['seixanta', 'seisenta'],
    70: ['setanta', 'sietenta'], 80: ['vuitanta', 'ochoenta'], 90: ['noranta', 'nueventa', 'nobenta'], 100: ['cent', 'ciento', 'un cien'] };

  // ---- the cheat sheet (first lesson of stages 3 and 4): two numbers that are not in those stages ----
  const SHEET = '<table class="chul"><tr><th>número</th><th>se escribe</th></tr><tr class="on"><td>38</td><td>treinta y ocho</td></tr><tr class="on"><td>28</td><td>veintiocho</td></tr></table>';

  // ---- exercises ----
  const CHIP = { choice: 'Elige la buena', write: 'Escríbelo en letras', free: 'Escríbelo en letras' };
  const bones = (w) => (w.indexOf(' ') < 0 ? 3 : 4);
  function promptOf(n, sent) {
    if (!sent) return `<div class="tsent"><b class="cnum big">${n}</b></div>`;
    const i = sent.indexOf(String(n));
    return `<div class="tsent">${esc(sent.slice(0, i))}<b class="cnum">${n}</b>${esc(sent.slice(i + String(n).length))}</div>`;
  }
  function ex([n, w, sent], kind, cheat) {
    const base = { id: 'e' + n, prompt: promptOf(n, sent), answerText: w, explain: `${n} = ${w}` };
    if (kind === 'choice') {
      const wrong = shuffle(WRONG[n]).slice(0, 2), tips = {};
      wrong.forEach((o) => { const t = tip(o, w); if (t) tips[o] = t; });
      return Object.assign(base, { kind: 'choice', options: shuffle([w].concat(wrong)), answer: w, optHints: tips, chip: CHIP.choice });
    }
    if (kind === 'write') return Object.assign(base, { kind: 'write', answer: w, tips: 'es100', bones: bones(w), chip: CHIP.write });
    const sf = soft(w), e = Object.assign(base, { kind: 'free', answer: w, tips: 'es100', bones: bones(w), chip: CHIP.free }, sf ? { soft: sf, softMood: 'curious' } : null);
    if (cheat) Object.assign(e, { side: SHEET, sideCls: 'cheat essa wfree' });   // writing: up on the right, the keyboard stays free
    return e;
  }
  function plan(stage, lesson, st) {
    const list = ST[stage];
    if (stage === 0) return shuffle(list).slice(0, 8).map((x) => ex(x, ['choice', 'write', 'free'][lesson]));
    if (lesson === 0) return shuffle(list).map((x) => (stage === 1 ? ex(x, 'write') : ex(x, 'free', true)));
    // «Escribe»: what he has failed so far is noted down, so that the third lesson starts with what he failed in the second one
    const miss = (st && st.miss) || {}, n = (id) => (miss[id] ? miss[id].n : 0);
    if (lesson === 1) {
      if (st) { st.es100 = {}; list.forEach(([k]) => { st.es100['e' + k] = n('e' + k); }); }
      return shuffle(list).map((x) => ex(x, 'free'));
    }
    const before = (st && st.es100) || {}, failed = (x) => n('e' + x[0]) > (before['e' + x[0]] || 0);
    return shuffle(list.filter(failed)).concat(shuffle(list.filter((x) => !failed(x)))).map((x) => ex(x, 'free'));
  }

  const FIRST = { lessons: ['Elige', 'Escribe con ayuda', 'Escribe'], chip: [CHIP.choice, CHIP.write, CHIP.free],
    lessonDesc: ['Mira el número y elige cómo se escribe', 'Escríbelo en letras: una casilla para cada letra', 'Escribe el número en letras, sin ayuda'] };
  const S2 = { lessons: ['Escribe con ayuda', 'Escribe', 'Escribe'], chip: [CHIP.write, CHIP.free, CHIP.free],
    lessonDesc: ['Escríbelo en letras: una casilla para cada letra. ¡Cuidado con la tilde!', 'Escribe el número en letras, todo junto',
      'Los mismos números en otro orden. ¡Primero, los que te han costado!'] };
  const S3 = { lessons: ['Escribe con chuleta', 'Escribe', 'Escribe'], chip: [CHIP.free, CHIP.free, CHIP.free],
    lessonDesc: ['Escribe el número en letras. Mira la chuleta', 'Escribe el número en letras, sin chuleta',
      'Los mismos números en otro orden. ¡Primero, los que te han costado!'] };
  const S4 = Object.assign({}, S3, { lessonDesc: ['Lee la frase y escribe el número en letras. Mira la chuleta', 'Lee la frase y escribe el número en letras',
    'Las mismas frases en otro orden. ¡Primero, las que te han costado!'] });
  const NUMEROS100 = {
    id: 'es-numeros100', lang: 'es', title: 'Números hasta 100', sub: 'veintidós · treinta y dos', color: '#E8590C',
    stages: [{ label: 'Las decenas' }, { label: 'Del 22 al 29: todo junto' }, { label: 'Decena y unidad: «y»' }, { label: 'Números de verdad' }],
    lessons: FIRST.lessons, lessonDesc: FIRST.lessonDesc, chip: FIRST.chip, stageLessons: [FIRST, S2, S3, S4],
    plan,
    final() { return shuffle(FINAL).map((x) => ex(x, 'free')); },
    finalName: 'Mezcla',
    finalDesc: '10 números mezclados. Escríbelos en letras. Atlas tiene 5 huesos para todo el reto.'
  };

  window.LEVEL_TIPS = Object.assign(window.LEVEL_TIPS || {}, { es100: tip });
  window.LEVELS.es.unshift(NUMEROS100);        // level 2 of the Spanish map, right after «Números del 1 al 20» (the first topic level)
  window.ES100_TEST = { ST, FINAL, parts, oneWord, tip, soft, WRONG, bones, plan, final: NUMEROS100.final };   // for automated tests
})();
