// Atlas Academy — Català · Nombres fins a 1000 (ficha D-20261222-nombres-1000-ca, nota C-20261222-01 de l'especialista
// educativo, contenido sin cambios). The engine of «Nombres fins a 100»: stage 1 Tria → Escriu amb ajuda → Escriu-ho;
// stages 2–4 Escriu amb ajuda → Escriu-ho → Escriu-ho (the same 8, the ones failed in the lesson before first).
// In the boxes the space is given and the guionet is not; on the free line Feli writes both. Stage 4: a sentence with
// the figure. Bones: 3 for one word, 4 with a space; final of 10 with 5 shared bones. Everything in Catalan.
(function () {
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const cap = (w) => w.charAt(0).toUpperCase() + w.slice(1);

  // ---- content of the note, unchanged ----
  const ST = [
    [[100, 'cent'], [200, 'dos-cents'], [300, 'tres-cents'], [400, 'quatre-cents'], [500, 'cinc-cents'], [600, 'sis-cents'],
      [700, 'set-cents'], [800, 'vuit-cents'], [900, 'nou-cents'], [1000, 'mil']],
    [[105, 'cent cinc'], [230, 'dos-cents trenta'], [307, 'tres-cents set'], [450, 'quatre-cents cinquanta'], [512, 'cinc-cents dotze'],
      [608, 'sis-cents vuit'], [790, 'set-cents noranta'], [915, 'nou-cents quinze']],
    [[125, 'cent vint-i-cinc'], [248, 'dos-cents quaranta-vuit'], [364, 'tres-cents seixanta-quatre'], [427, 'quatre-cents vint-i-set'],
      [536, 'cinc-cents trenta-sis'], [682, 'sis-cents vuitanta-dos'], [753, 'set-cents cinquanta-tres'], [999, 'nou-cents noranta-nou']],
    [[365, 'tres-cents seixanta-cinc', 'Un any té 365 dies.'], [240, 'dos-cents quaranta', 'El meu àlbum té 240 cromos.'],
      [600, 'sis-cents', 'A la granja hi ha 600 ous.'], [180, 'cent vuitanta', 'L’avió porta 180 passatgers.'],
      [875, 'vuit-cents setanta-cinc', 'La muntanya fa 875 metres.'], [316, 'tres-cents setze', 'Al teatre hi ha 316 seients.'],
      [1000, 'mil', 'Un quilo són 1000 grams.'], [532, 'cinc-cents trenta-dos', 'El meu avi té 532 segells.']]
  ];
  const FINAL = [[100, 'cent'], [700, 'set-cents'], [509, 'cinc-cents nou'], [990, 'nou-cents noranta'], [222, 'dos-cents vint-i-dos'],
    [817, 'vuit-cents disset'], [1000, 'mil'], [444, 'quatre-cents quaranta-quatre'], [670, 'sis-cents setanta'], [113, 'cent tretze']];

  // ---- the parts of an answer: the hundreds (head) and the rest ----
  const UNIT = { 2: 'dos', 3: 'tres', 4: 'quatre', 5: 'cinc', 6: 'sis', 7: 'set', 8: 'vuit', 9: 'nou' };
  const FEM = { dos: 'dues' };                                     // dues-centes, tres-centes… (accepted, never asked)
  const CAST = { 2: 'doscientos', 3: 'trescientos', 4: 'cuatrocientos', 5: 'quinientos', 6: 'seiscientos', 7: 'setecientos', 8: 'ochocientos', 9: 'novecientos' };
  const CAST_U = { 2: 'dos', 3: 'tres', 4: 'cuatro', 5: 'cinco', 6: 'seis', 7: 'siete', 8: 'ocho', 9: 'nueve' };
  function parts(answer) {
    const i = answer.indexOf(' '), head = i < 0 ? answer : answer.slice(0, i), rest = i < 0 ? '' : answer.slice(i + 1);
    const m = /^([a-z]+)-cents$/.exec(head), u = m ? m[1] : null;
    const h = u ? Number(Object.keys(UNIT).find((k) => UNIT[k] === u)) : head === 'mil' ? 10 : 1;
    return { head, rest, u, h };
  }
  const femOf = (answer) => { const p = parts(answer); if (!p.u) return null; return `${FEM[p.u] || p.u}-centes${p.rest ? ' ' + p.rest : ''}`; };

  // ---- Atlas's tips: the table of the note, in its order, with the number on the screen; Castilian underneath ----
  function tip(typed, answer, ex) {
    const s = String(typed).toLowerCase().replace(/\s+/g, ' ').trim(), a = String(answer);
    const masc = ex && ex.noun;                                        // stage 4: the sentence says what is counted (all masculine)
    if (s === a || (!masc && s === femOf(a))) return null;
    // 8 bis · stage 4 only: the feminine with a masculine noun (especialista, 2026-12-23 19:17)
    if (masc && femOf(a) && (s === femOf(a) || s.split(' ')[0] === femOf(a).split(' ')[0])) return `${cap(ex.noun)} és masculí: ${a}.\n${cap(ex.noun)} es masculino.`;
    const p = parts(a), H = p.head;
    // 1 · the Castilian hundreds (doscientos, ciento veinticinco, cien)
    if (/cient|nient|^cien( |$)/.test(s)) return `Això és castellà. En català: ${a}.\n` + (p.u ? `En catalán las centenas son regulares: ${CAST_U[p.h]} + cents.` : 'Eso es castellano.');
    // 2 · un cent, cents alone, un mil, mil cents
    if (/^un (cent|mil)\b/.test(s) || (H === 'cent' && /^cents( |$)/.test(s) && !p.rest) || (H === 'mil' && /^mil cents?$/.test(s))) return `Cent i mil van sols: ${H}.\nCien y mil van solos.`;
    if (p.u) {
      const u = p.u, rx = (x) => new RegExp('^' + x + '(?=$| |-)');
      // 3 · no guionet between the number and cents (doscents, dos cents; also without the s)
      if (rx(u + ' ?cents?').test(s)) return `Entre el número i cents hi va un guionet: ${H}.\nEntre el número y cents, un guion.`;
      if (s.length === a.length && a.charAt(u.length) === '-' && s.charAt(u.length) !== '-' && s.slice(0, u.length) === u) return `Entre el número i cents hi va un guionet: ${H}.\nEntre el número y cents, un guion.`;   // «Escriu amb ajuda»: something else in the guionet box
      // 4 · cent without s from 200 to 900 (dos-cent)
      if (rx(u + '-cent').test(s)) return `Són més d’un cent: cents, amb s. ${cap(H)}.\nMás de cien: cents, con s.`;
    } else if (H === 'cent' && p.rest && /^cents[ -]/.test(s)) {
      // 5 · an s in the 100 (cents vint)
      return `Només un cent: cent, sense s. ${cap(a)}.\nSolo uno: cent, sin s.`;
    }
    if (p.rest) {
      // 6 · a guionet between the hundreds and the rest (tres-cents-quaranta-cinc, cent-cinc)
      if (s.indexOf(H + '-') === 0 && !/^i[- ]/.test(s.slice(H.length + 1))) return `Després de les centenes, un espai: ${a}.\nDespués de las centenas, un espacio.`;
      // 7 · an i after the hundreds (cent i vint, dos-cents i cinc)
      if (/^[- ]i[- ]/.test(s.slice(H.length)) && s.indexOf(H) === 0) return `En català no hi ha i després de les centenes: ${a}.\nEn catalán no hay «i» después de las centenas.`;
      // 9 and 10 · the tens and units: the tips of «Nombres fins a 100» and, for doze, quinse, diset, those of «Zero, cosí, dotze»
      // when that level is in the app (if not, the general tip)
      if (s.indexOf(H + ' ') === 0) {
        const r = s.slice(H.length + 1), T = window.LEVEL_TIPS || {};
        const t = (T.ca100 && T.ca100(r, p.rest)) || (window.CAZTZ_TEST && window.CAZTZ_TEST.W[p.rest] && T.caztz && T.caztz(r, p.rest));
        if (t) return t;
      }
    }
    return null;
  }
  // 8 · the feminine (dues-centes, tres-centes…): right, no bone lost, not perfect; comes back at the end of the lesson
  function soft(answer) {
    const f = femOf(answer), p = parts(answer);
    if (!f) return null;
    return { [f]: `També és correcte davant d’una paraula femenina: ${FEM[p.u] || p.u}-centes nenes. Per comptar: ${p.head}.` };
  }

  // ---- the wrong options of «Tria» (stage 1): only the typical mistakes of the table, never the feminine ----
  function wrongOf(n, w) {
    if (n === 100) return ['un cent', 'cents'];
    if (n === 1000) return ['un mil', 'mil cents'];
    const u = parts(w).u, h = n / 100;
    return [`${u} cents`, `${u}cents`, `${u}-cent`, CAST[h]];
  }

  // ---- exercises ----
  const CHIP = ['Tria la bona', 'Escriu-lo en lletres', 'Escriu-lo en lletres'];
  const bones = (w) => (w.indexOf(' ') < 0 ? 3 : 4);
  const boxes = (w) => (w.length > 15 ? w.replace(' ', '|') : w);   // long answers in two rows, cut at the space
  function promptOf(n, sent) {
    if (!sent) return `<div class="tsent"><b class="cnum big">${n}</b></div>`;
    const i = sent.indexOf(String(n));
    return `<div class="tsent">${esc(sent.slice(0, i))}<b class="cnum">${n}</b>${esc(sent.slice(i + String(n).length))}</div>`;
  }
  function ex([n, w, sent], kind) {
    const base = { id: 'm' + n, prompt: promptOf(n, sent), answerText: w, explain: `${n} = ${w}` };
    if (kind === 'choice') {
      const wrong = shuffle(wrongOf(n, w)).slice(0, 2), tips = {};
      wrong.forEach((o) => { const t = tip(o, w); if (t) tips[o] = t; });
      return Object.assign(base, { kind: 'choice', options: shuffle([w].concat(wrong)), answer: w, optHints: tips, chip: CHIP[0] });
    }
    if (kind === 'write') return Object.assign(base, { kind: 'write', answer: boxes(w), typeHyphen: true, tips: 'ca1000', bones: bones(w), chip: CHIP[1] });
    const noun = sent ? sent.slice(sent.indexOf(String(n)) + String(n).length).trim().split(/[ .]/)[0] : null, sf = noun ? null : soft(w);   // stage 4: no feminine
    return Object.assign(base, { kind: 'free', answer: w, tips: 'ca1000', bones: bones(w), chip: CHIP[2] }, noun ? { noun } : null, sf ? { soft: sf, softMood: 'curious' } : null);
  }
  function plan(stage, lesson, st) {
    const list = ST[stage];
    if (stage === 0) return shuffle(list).slice(0, 8).map((x) => ex(x, ['choice', 'write', 'free'][lesson]));
    if (lesson === 0) return shuffle(list).map((x) => ex(x, 'write'));
    // «Escriu-ho»: what he has failed so far is noted down, so that the next «Escriu-ho» starts with what he failed in this one
    const miss = (st && st.miss) || {}, n = (id) => (miss[id] ? miss[id].n : 0);
    if (lesson === 1) {
      if (st) { st.ca1000 = {}; list.forEach(([k]) => { st.ca1000['m' + k] = n('m' + k); }); }
      return shuffle(list).map((x) => ex(x, 'free'));
    }
    const before = (st && st.ca1000) || {}, failed = (x) => n('m' + x[0]) > (before['m' + x[0]] || 0);
    return shuffle(list.filter(failed)).concat(shuffle(list.filter((x) => !failed(x)))).map((x) => ex(x, 'free'));
  }

  const LATER = { lessons: ['Escriu amb ajuda', 'Escriu-ho', 'Escriu-ho'], chip: [CHIP[1], CHIP[2], CHIP[2]],
    lessonDesc: ['Escriu-lo en lletres: una casella per a cada lletra. El guionet el poses tu!', 'Escriu el número sencer en lletres, amb el guionet i l’espai',
      'Els mateixos números en un altre ordre. Primer, els que t’han costat!'] };
  const LATER4 = Object.assign({}, LATER, { lessonDesc: ['Llegeix la frase i escriu el número en lletres. El guionet el poses tu!', 'Llegeix la frase i escriu el número sencer en lletres',
    'Les mateixes frases en un altre ordre. Primer, les que t’han costat!'] });
  const FIRST = { lessons: ['Tria', 'Escriu amb ajuda', 'Escriu-ho'], chip: CHIP,
    lessonDesc: ['Mira el número i tria com s’escriu', 'Escriu-lo en lletres: una casella per a cada lletra. El guionet el poses tu!', 'Escriu el número sencer en lletres, amb el guionet'] };
  const NOMBRES1000 = {
    id: 'ca-nombres1000', lang: 'ca', title: 'Nombres fins a 1000', sub: 'dos-cents · tres-cents quaranta-cinc', color: '#9C36B5',
    stages: [{ label: 'Les centenes' }, { label: 'Centena i un número' }, { label: 'El número sencer' }, { label: 'Números de veritat' }],
    lessons: FIRST.lessons, lessonDesc: FIRST.lessonDesc, chip: FIRST.chip, stageLessons: [FIRST, LATER, LATER, LATER4],
    plan,
    final() { return shuffle(FINAL).map((x) => ex(x, 'free')); },
    finalName: 'Barrejat',
    finalDesc: '10 números barrejats. Escriu-los en lletres. L’Atlas té 5 ossos per a tot el repte.'
  };

  window.LEVEL_TIPS = Object.assign(window.LEVEL_TIPS || {}, { ca1000: tip });
  window.LEVELS.ca.push(NOMBRES1000);          // level 3 of the Catalan map, right after «Nombres fins a 100» (loaded right after catalan.js)
  window.CA1000_TEST = { ST, FINAL, parts, femOf, tip, soft, wrongOf, bones, boxes, plan, final: NOMBRES1000.final };   // for automated tests
})();
