// Atlas Academy — Castellano · Números hasta 1000 (ficha D-20261223-numeros-1000-es, nota C-20261223-01 del especialista
// educativo, contenido sin cambios). The engine of «Números hasta 100»:
// stage 1 Elige → Escribe con ayuda (boxes, all one word) → Escribe;
// stages 2–4 Escribe con chuleta (free line, the sheet up on the right) → Escribe → Escribe (the same 8, failed first).
// No boxes in stages 2–4: they would give away «cien / ciento» and how many words there are. Stage 4: a sentence with the figure.
// Bones: 3 for one word, 4 for more; final of 10 with 5 shared bones. Everything in Castilian.
(function () {
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const cap = (w) => w.charAt(0).toUpperCase() + w.slice(1);

  // ---- content of the note, unchanged ----
  const ST = [
    [[100, 'cien'], [200, 'doscientos'], [300, 'trescientos'], [400, 'cuatrocientos'], [500, 'quinientos'], [600, 'seiscientos'],
      [700, 'setecientos'], [800, 'ochocientos'], [900, 'novecientos'], [1000, 'mil']],
    [[100, 'cien'], [105, 'ciento cinco'], [112, 'ciento doce'], [116, 'ciento dieciséis'], [120, 'ciento veinte'], [125, 'ciento veinticinco'],
      [150, 'ciento cincuenta'], [199, 'ciento noventa y nueve']],
    [[230, 'doscientos treinta'], [307, 'trescientos siete'], [345, 'trescientos cuarenta y cinco'], [422, 'cuatrocientos veintidós'],
      [568, 'quinientos sesenta y ocho'], [713, 'setecientos trece'], [876, 'ochocientos setenta y seis'], [999, 'novecientos noventa y nueve']],
    [[365, 'trescientos sesenta y cinco', 'Un año tiene 365 días.'], [450, 'cuatrocientos cincuenta', 'En mi colegio hay 450 alumnos.'],
      [150, 'ciento cincuenta', 'La torre mide 150 metros.'], [1000, 'mil', 'Un kilo son 1000 gramos.'],
      [600, 'seiscientos', 'El camión lleva 600 huevos.'], [280, 'doscientos ochenta', 'El avión lleva 280 pasajeros.'],
      [735, 'setecientos treinta y cinco', 'Mi primo tiene 735 cromos.'], [916, 'novecientos dieciséis', 'En el teatro hay 916 asientos.']]
  ];
  const FINAL = [[100, 'cien'], [500, 'quinientos'], [109, 'ciento nueve'], [223, 'doscientos veintitrés'], [706, 'setecientos seis'],
    [900, 'novecientos'], [1000, 'mil'], [444, 'cuatrocientos cuarenta y cuatro'], [818, 'ochocientos dieciocho'], [590, 'quinientos noventa']];

  // ---- the parts of an answer: the hundreds (head) and the rest ----
  const UNIT = { 2: 'dos', 3: 'tres', 4: 'cuatro', 5: 'cinco', 6: 'seis', 7: 'siete', 8: 'ocho', 9: 'nueve' };
  const CAT = { 2: 'dos-cents', 3: 'tres-cents', 4: 'quatre-cents', 5: 'cinc-cents', 6: 'sis-cents', 7: 'set-cents', 8: 'vuit-cents', 9: 'nou-cents' };
  const SPECIAL = { cincocientos: 'quinientos', sietecientos: 'setecientos', nuevecientos: 'novecientos' };
  function parts(answer) {
    const i = answer.indexOf(' ');
    return { head: i < 0 ? answer : answer.slice(0, i), rest: i < 0 ? '' : answer.slice(i + 1) };
  }
  // the feminine (doscientas, quinientas…; cien, ciento and mil do not change): right, not perfect, never asked
  const femOf = (answer) => { const p = parts(answer); return /ientos$/.test(p.head) ? p.head.replace(/os$/, 'as') + (p.rest ? ' ' + p.rest : '') : null; };
  // the form in one word from 31 to 99 behind the hundreds (trescientos cuarentaicinco): as in «Números hasta 100»
  const T100 = () => window.ES100_TEST || null;
  const oneWordOf = (answer) => { const p = parts(answer), t = T100(), o = p.rest && t ? t.oneWord(p.rest) : null; return o ? `${p.head} ${o}` : null; };

  // ---- Atlas's tips: the table of the note, in its order, with the number on the screen ----
  function tip(typed, answer, ex) {
    const s = String(typed).toLowerCase().replace(/\s+/g, ' ').trim(), a = String(answer), p = parts(a), H = p.head;
    const masc = ex && ex.noun;                                        // stage 4: the sentence says what is counted (all masculine)
    if (s === a || s === oneWordOf(a) || (!masc && s === femOf(a))) return null;
    const toks = s.split(/[- ]+/), t0 = s.split(' ')[0], flat = s.replace(/[- ]/g, '');
    // 1 · Catalan (cent, dos-cents, cinc-cents, set-cents, nou-cents; trenta, vint-i-…)
    if (toks.some((w) => /^cents?$/.test(w)) || /^[a-z]+-cents?\b/.test(s) || toks.some((w) => /^(vint|trenta|quaranta|cinquanta|seixanta|setanta|vuitanta|noranta)$/.test(w)))
      return `Eso es catalán. En castellano: ${a}.`;
    // 2 · English (hundred, one hundred, thousand)
    if (/hundred|thousand/.test(s)) return `Eso es inglés. En castellano: ${a}.`;
    // 3 · the three special ones (cincocientos, sietecientos, nuevecientos; also apart or with a hyphen)
    const sp = Object.keys(SPECIAL).find((k) => flat.indexOf(k) === 0 && SPECIAL[k] === H);
    if (sp === 'cincocientos') return 'Quinientos es especial: no se dice cincocientos.';
    if (sp === 'sietecientos') return 'Setecientos es especial: sete-, sin i.';
    if (sp === 'nuevecientos') return 'Novecientos es especial: nove-, sin u.';
    // 4 · the hundreds apart or with a hyphen (dos cientos, dos-cientos, cuatro cientos)
    if (/ientos$/.test(H) && /^(dos|tres|cuatro|cinco|seis|siete|ocho|nueve|quinien|sete|nove)[ -](c|s)?ient/.test(s)) return `Las centenas se escriben en una palabra: ${H}.`;
    // 5 · s for c (dosientos, tresientos, ochosientos)
    if (/cientos$/.test(H) && /sient/.test(t0) && (t0.replace('sient', 'cient') === H || t0.replace('sient', 'scient') === H ||
      t0.replace('sient', 'cient') === H.slice(0, -1) || t0.replace('sient', 'scient') === H.slice(0, -1))) return `Cientos se escribe con c: ${H}.`;
    // 6 · without the final s (dosciento, setecienta)
    if (/ientos$/.test(H) && (t0 === H.slice(0, -1) || t0 === H.replace(/os$/, 'a'))) return `Son más de cien: ${H}, con s.`;
    // 7 · ciento for 100 alone (ciento, un ciento, un cien)
    if (a === 'cien' && /^(ciento|un ciento|un cien|cién|cientos)$/.test(s)) return 'Cien, solo, es cien.';
    // 8 · cien with something behind (cien cinco, cien veinte)
    if (H === 'ciento' && t0 === 'cien' && s.length > 4) return `Si detrás va otro número, es ciento: ${a}.`;
    // 9 · cientos in 101–199 (cientos doce)
    if (H === 'ciento' && t0 === 'cientos') return `Solo un cien: ciento, sin s. ${cap(a)}.`;
    // 10 · un mil, mil cientos, diez cientos
    if (a === 'mil' && /^(un mil|mil cientos?|diez cientos|un millar)$/.test(s)) return 'Mil va solo: mil.';
    if (p.rest) {
      // 11 · y behind the hundreds (ciento y cinco, trescientos y siete)
      if (s.indexOf(H + ' y ') === 0 || s.indexOf(H + '-y') === 0) return `Detrás de la centena no va y: ${a}. La y va solo entre la decena y la unidad.`;
      // 12 · a hyphen behind the hundreds (doscientos-treinta)
      if (s.indexOf(H + '-') === 0) return `En castellano los números no llevan guion: ${a}.`;
      // 13 · all stuck (doscientostreinta, cientocinco)
      if (s.indexOf(H) === 0 && /[a-z]/.test(s.charAt(H.length))) return `Detrás de la centena, un espacio: ${a}.`;
    }
    // 14 · dieciséis without its tilde (ciento dieciseis, novecientos dieciseis)
    if (/dieciséis/.test(a) && s === a.replace('dieciséis', 'dieciseis')) return 'Dieciséis es aguda y acaba en s: lleva tilde.';
    // 15 · stage 4 only: the feminine with a masculine noun (setecientas treinta y cinco cromos)
    if (masc && femOf(a) && (s === femOf(a) || s.split(' ')[0] === femOf(a).split(' ')[0])) return `${cap(ex.noun)} es masculino: ${a}.`;
    // 16 · the tens and units: the tips of «Números hasta 100», as they are
    if (p.rest && s.indexOf(H + ' ') === 0) {
      const T = window.LEVEL_TIPS || {}, t = T.es100 && T.es100(s.slice(H.length + 1), p.rest);
      if (t) return t;
    }
    return null;
  }
  // accepted without losing a bone, not perfect; come back at the end of the lesson. Stage 4 (masc): the feminine is a mistake
  function soft(answer, masc) {
    const out = {}, f = masc ? null : femOf(answer), o = oneWordOf(answer), p = parts(answer);
    if (f) out[f] = `También es correcto delante de una palabra femenina: ${p.head.replace(/os$/, 'as')} niñas. Para contar: ${p.head}.`;
    if (o) out[o] = `También es correcto, pero casi siempre se escribe separado: ${answer}.`;
    return Object.keys(out).length ? out : null;
  }

  // ---- the wrong options of «Elige» (stage 1): only the mistakes of the table, never the feminine ----
  function wrongOf(n, w) {
    if (n === 100) return ['ciento', 'un cien', 'cent', 'one hundred'];
    if (n === 1000) return ['un mil', 'mil cientos', 'diez cientos'];
    const h = n / 100, u = UNIT[h];
    if (h === 5) return [CAT[h], 'cincocientos', 'quiniento'];
    if (h === 7) return [CAT[h], 'sietecientos', 'setesientos', 'seteciento'];
    if (h === 9) return [CAT[h], 'nuevecientos', 'novesientos', 'noveciento'];
    const sc = h === 4 || h === 8 ? w.replace('cient', 'sient') : w.replace('scient', 'sient');   // cuatrosientos, ochosientos · dosientos, seisientos
    return [CAT[h], `${u} cientos`, `${u}-cientos`, sc, w.slice(0, -1)];
  }

  // ---- the cheat sheets (first lesson of stages 2–4): numbers that are not answers in that stage ----
  const row = (n, w) => `<tr class="on"><td>${n}</td><td>${w}</td></tr>`;
  const SHEET2 = `<table class="chul"><tr><th>número</th><th>se escribe</th></tr>${row(140, 'ciento cuarenta')}</table>`;
  const SHEET34 = `<table class="chul"><tr><th>número</th><th>se escribe</th></tr>${row(500, 'quinientos')}${row(700, 'setecientos')}${row(900, 'novecientos')}${row(140, 'ciento cuarenta')}</table>`;

  // ---- exercises ----
  const CHIP = { choice: 'Elige la buena', write: 'Escríbelo en letras', free: 'Escríbelo en letras' };
  const bones = (w) => (w.indexOf(' ') < 0 ? 3 : 4);
  const nounOf = (n, sent) => (sent ? sent.slice(sent.indexOf(String(n)) + String(n).length).trim().split(/[ .]/)[0] : null);
  function promptOf(n, sent) {
    if (!sent) return `<div class="tsent"><b class="cnum big">${n}</b></div>`;
    const i = sent.indexOf(String(n));
    return `<div class="tsent">${esc(sent.slice(0, i))}<b class="cnum">${n}</b>${esc(sent.slice(i + String(n).length))}</div>`;
  }
  function ex([n, w, sent], kind, sheet) {
    const base = { id: 'c' + n, prompt: promptOf(n, sent), answerText: w, explain: `${n} = ${w}` };
    if (kind === 'choice') {
      const wrong = shuffle(wrongOf(n, w)).slice(0, 2), tips = {};
      wrong.forEach((o) => { const t = tip(o, w); if (t) tips[o] = t; });
      return Object.assign(base, { kind: 'choice', options: shuffle([w].concat(wrong)), answer: w, optHints: tips, chip: CHIP.choice });
    }
    // B-20261224-01: in the boxes the feminine (quinientas) fits too and is right: no bone lost, not perfect, as in the free line
    if (kind === 'write') { const sw = soft(w, false); return Object.assign(base, { kind: 'write', answer: w, tips: 'es1000', bones: bones(w), chip: CHIP.write }, sw ? { soft: sw, softMood: 'curious' } : null); }
    const noun = nounOf(n, sent), sf = soft(w, !!noun);
    const e = Object.assign(base, { kind: 'free', answer: w, tips: 'es1000', bones: bones(w), chip: CHIP.free }, w.length > 26 ? { small: true } : null, noun ? { noun } : null, sf ? { soft: sf, softMood: 'curious' } : null);
    if (sheet) Object.assign(e, { side: sheet, sideCls: 'cheat essa wfree' });   // writing: up on the right, the keyboard stays free
    return e;
  }
  function plan(stage, lesson, st) {
    const list = ST[stage];
    if (stage === 0) return shuffle(list).slice(0, 8).map((x) => ex(x, ['choice', 'write', 'free'][lesson]));
    if (lesson === 0) return shuffle(list).map((x) => ex(x, 'free', stage === 1 ? SHEET2 : SHEET34));
    // «Escribe»: what he has failed so far is noted down, so that the third lesson starts with what he failed in the second one
    const miss = (st && st.miss) || {}, n = (id) => (miss[id] ? miss[id].n : 0);
    if (lesson === 1) {
      if (st) { st.es1000 = {}; list.forEach(([k]) => { st.es1000['c' + k] = n('c' + k); }); }
      return shuffle(list).map((x) => ex(x, 'free'));
    }
    const before = (st && st.es1000) || {}, failed = (x) => n('c' + x[0]) > (before['c' + x[0]] || 0);
    return shuffle(list.filter(failed)).concat(shuffle(list.filter((x) => !failed(x)))).map((x) => ex(x, 'free'));
  }

  const FIRST = { lessons: ['Elige', 'Escribe con ayuda', 'Escribe'], chip: [CHIP.choice, CHIP.write, CHIP.free],
    lessonDesc: ['Mira el número y elige cómo se escribe', 'Escríbelo en letras: una casilla para cada letra', 'Escribe el número en letras, sin ayuda'] };
  const LATER = { lessons: ['Escribe con chuleta', 'Escribe', 'Escribe'], chip: [CHIP.free, CHIP.free, CHIP.free],
    lessonDesc: ['Escribe el número en letras. Mira la chuleta', 'Escribe el número en letras, sin chuleta',
      'Los mismos números en otro orden. ¡Primero, los que te han costado!'] };
  const LATER4 = Object.assign({}, LATER, { lessonDesc: ['Lee la frase y escribe el número en letras. Mira la chuleta', 'Lee la frase y escribe el número en letras',
    'Las mismas frases en otro orden. ¡Primero, las que te han costado!'] });
  const NUMEROS1000 = {
    id: 'es-numeros1000', lang: 'es', title: 'Números hasta 1000', sub: 'quinientos · ciento cinco', color: '#C2255C',
    stages: [{ label: 'Las centenas' }, { label: '¿Cien o ciento?' }, { label: 'El número entero' }, { label: 'Números de verdad' }],
    lessons: FIRST.lessons, lessonDesc: FIRST.lessonDesc, chip: FIRST.chip, stageLessons: [FIRST, LATER, LATER, LATER4],
    plan,
    final() { return shuffle(FINAL).map((x) => ex(x, 'free')); },
    finalName: 'Mezcla',
    finalDesc: '10 números mezclados. Escríbelos en letras. Atlas tiene 5 huesos para todo el reto.'
  };

  window.LEVEL_TIPS = Object.assign(window.LEVEL_TIPS || {}, { es1000: tip });
  const es = window.LEVELS.es, at = es.findIndex((l) => l.id === 'es-numeros100');   // level 3 of the Spanish map, right behind «Números hasta 100»
  es.splice(at < 0 ? 0 : at + 1, 0, NUMEROS1000);
  window.ES1000_TEST = { ST, FINAL, parts, femOf, oneWordOf, tip, soft, wrongOf, bones, nounOf, plan, final: NUMEROS1000.final };   // for automated tests
})();
