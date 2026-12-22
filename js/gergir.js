// Atlas Academy — Castellano · «Coger, cojo: -ger, -gir» (ficha D-20261221-ger-gir, nota C-20261221-02 del especialista educativo,
// contenido sin cambios, con los dos cambios del especialista del 2026-12-22). g before e, i; j before o; elegir / corregir change
// the vowel too; tejer and crujir always with j. A sentence with a gap and, in brackets, a hint of the verb that is never the answer.
// Stages 1 and 2: Escribe (cheat sheet) → Otra vez. Stages 3 and 4: Elige (buttons g · j over the word with a gap) → Escribe.
// Always the free line and 5 bones for every word when writing (boxes or bones would tell escogemos from escojo).
(function () {
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
  const GAP = '<span class="gapw">___</span>';
  const GAPC = '<span class="gq" aria-label="hueco"></span>';

  // ---- content of the note, unchanged: [sentence, what is shown in brackets, answer] ----
  const S1 = [['Voy a ___ la pelota.', 'coge', 'coger'], ['Hay que ___ los juguetes.', 'recoge', 'recoger'], ['Puedes ___ un color.', 'escoge', 'escoger'],
    ['El casco sirve para ___ la cabeza.', 'protege', 'proteger'], ['Hoy vamos a ___ delegado.', 'elige', 'elegir'], ['La maestra va a ___ los deberes.', 'corrige', 'corregir'],
    ['El león empieza a ___.', 'ruge', 'rugir'], ['La vaca empieza a ___.', 'muge', 'mugir']];
  const S2 = [['Yo ___ el autobús.', 'coger', 'cojo'], ['Yo ___ mi cuarto.', 'recoger', 'recojo'], ['Yo ___ el rojo.', 'escoger', 'escojo'],
    ['Yo ___ a mi hermana pequeña.', 'proteger', 'protejo'], ['Yo ___ el helado de fresa.', 'elegir', 'elijo'], ['Yo ___ mis errores.', 'corregir', 'corrijo'],
    ['Yo ___ el equipo.', 'dirigir', 'dirijo'], ['Yo ___ que duermo.', 'fingir', 'finjo']];
  const S3 = [['Tú ___ el balón.', 'coger', 'coges'], ['Yo ___ el balón.', 'coger', 'cojo'], ['Ella ___ la mesa.', 'recoger', 'recoge'],
    ['Nosotros ___ un libro.', 'escoger', 'escogemos'], ['Él ___ el postre.', 'elegir', 'elige'], ['Yo ___ el postre.', 'elegir', 'elijo'],
    ['El león ___ muy fuerte.', 'rugir', 'ruge'], ['La maestra ___ el examen.', 'corregir', 'corrige']];
  const S4 = [['La abuela va a ___ una bufanda.', 'tejo', 'tejer'], ['Las hojas secas empiezan a ___.', 'crujo', 'crujir'], ['La araña ___ su tela.', 'tejer', 'teje'],
    ['La nieve ___ bajo las botas.', 'crujir', 'cruje'], ['Nosotros ___ con lana.', 'tejer', 'tejemos'], ['Las galletas ___ al morderlas.', 'crujir', 'crujen'],
    ['El escudo ___ al caballero.', 'proteger', 'protege'], ['El tigre ___ en la selva.', 'rugir', 'ruge']];
  const FINAL = [['Yo siempre ___ el autobús de las ocho.', 'coger', 'cojo'], ['¿Me ayudas a ___ la habitación?', 'recojo', 'recoger'],
    ['Mi hermano ___ el cuento más largo.', 'elegir', 'elige'], ['Mi tía ___ calcetines de lana.', 'tejer', 'teje'], ['Yo ___ los dictados con boli verde.', 'corregir', 'corrijo'],
    ['La crema sirve para ___ la piel del sol.', 'protejo', 'proteger'], ['El suelo de madera ___.', 'crujir', 'cruje'], ['Yo ___ la camiseta azul.', 'escoger', 'escojo'],
    ['Los leones ___ por la noche.', 'rugir', 'rugen'], ['Tú ___ la pelota con las dos manos.', 'coger', 'coges']];
  const STAGES = [S1, S2, S3, S4];

  // ---- verb forms (five persons, without vosotros), only to know which mistake it is ----
  const ALWAYS_J = ['tejer', 'crujir'], VOWEL = ['elegir', 'corregir'];
  const soft = (stem) => stem.replace(/g$/, 'j');                       // cog → coj (only before o)
  function forms(inf, tense) {
    const er = /er$/.test(inf), root = inf.slice(0, -2), raised = VOWEL.includes(inf) ? root.replace(/e(?=[gj]$)/, 'i') : root;   // eleg → elig
    if (tense === 'pres') return [soft(raised) + 'o', raised + 'es', raised + 'e', root + (er ? 'emos' : 'imos'), raised + 'en'];
    if (tense === 'past') return [root + 'í', root + 'iste', raised + 'ió', root + 'imos', raised + 'ieron'];
    return ['ía', 'ías', 'ía', 'íamos', 'ían'].map((e) => root + e);   // imp
  }
  // the verb of an item: the answer if it is the infinitive, otherwise what is shown in brackets
  const isInf = (w) => /(er|ir)$/.test(w);
  const verbOf = ([, shown, w]) => (isInf(w) ? w : shown);
  const personOf = (inf, w) => forms(inf, 'pres').indexOf(w);            // 0 yo · 1 tú · 2 él, ella · 3 nosotros · 4 ellos

  // ---- right answers in another tense, of the person of the sentence: no bone lost (4 quater, especialista 2026-12-22) ----
  function nearOf(inf, w) {
    const near = {}, p = personOf(inf, w);
    if (p < 0) return near;
    [forms(inf, 'past')[p], forms(inf, 'imp')[p]].forEach((f) => { if (f !== w) near[f] = `Está bien escrito. Aquí, como se dice ahora: ${w}.`; });
    return near;
  }

  // ---- Atlas's tips, in the order of the ficha (rows 1–4, 4 bis, 4 ter; anything else: the general one) ----
  const gjAt = (w) => w.search(/[gj]/);
  const swap = (c) => (c === 'g' ? 'j' : 'g');
  // how t differs from the word f: 'gj' (only the g / j, maybe also the e / i before it in elegir / corregir), 'vowel' (only that e / i), or null
  function diffOf(t, f, inf) {
    if (t.length !== f.length) return null;
    const p = gjAt(f), d = []; for (let i = 0; i < f.length; i++) if (t[i] !== f[i]) d.push(i);
    const vowelOk = (i) => i === p - 1 && VOWEL.includes(inf) && 'ei'.includes(t[i]) && 'ei'.includes(f[i]);
    if (d.includes(p) && t[p] === swap(f[p]) && d.every((i) => i === p || vowelOk(i))) return 'gj';
    if (d.length === 1 && vowelOk(d[0])) return 'vowel';
    return null;
  }
  function tipVerb(t, inf, w) {
    // compared with the answer, and then with the right forms of another tense (cojió → cogió)
    for (const f of [w].concat(Object.keys(nearOf(inf, w)))) {
      const d = diffOf(t, f, inf), p = gjAt(f), next = f.charAt(p + 1);
      if (d === 'gj') {
        if (ALWAYS_J.includes(inf)) return `Tejer y crujir son las dos excepciones: siempre con j. ${cap(f)}.`;   // 1
        if ('eéií'.includes(next)) return `${cap(inf)} acaba en -${inf.slice(-3)}: delante de e, i, se escribe con g. ${cap(f)}.`;   // 2
        return `Con g, «go» suena como en gato. Para que suene como jota delante de o: j. ${cap(f)}.`;   // 3
      }
      if (d === 'vowel') {
        const [yo, el] = [forms(inf, 'pres')[0], forms(inf, 'pres')[2]], who = inf === 'elegir' ? 'él' : 'ella';
        if (f.charAt(p - 1) === 'i') return `${cap(inf)} cambia la e por i: yo ${yo}, ${who} ${el}.`;   // 4: elejo, elege
        return `${cap(inf)} se escribe con e. La e cambia a i en ${yo}, ${el}.`;                        // 4 bis: eligir, corrigir
      }
    }
    // 4 ter: the infinitive is the answer and Feli writes a form of that verb, well written (the one in brackets or another one)
    if (w === inf && ['pres', 'past', 'imp'].some((k) => forms(inf, k).includes(t))) return `Aquí va el nombre del verbo, como después de «voy a»: acaba en -er o -ir. ${cap(inf)}.`;
    return null;
  }
  function tip(typed, answer, ex) {
    const t = String(typed).toLowerCase().normalize('NFC').replace(/\s+/g, ' ').trim();
    if (!ex || !ex.gg || t === ex.gg.w) return null;
    return tipVerb(t, ex.gg.inf, ex.gg.w);
  }

  // ---- the line under «¡Muy bien!» ----
  const why = (inf, w) => (ALWAYS_J.includes(inf) ? 'Tejer y crujir: siempre j.' : /g/.test(w) ? 'Delante de e, i: g.' : 'Delante de o: j, para que suene jota.');

  // ---- the cheat sheet: only the rows of the stage, without verbs of the level ----
  const ROWS = [['g', 'verbos en -ger, -gir, delante de e, i', [0, 2, 3]], ['j', 'verbos en -ger, -gir, delante de o', [1, 2, 3]], ['j siempre', 'tejer, crujir', [3]]];
  const sheet = (stage) => `<table class="chul"><tr><th>se escribe</th><th>cuándo</th></tr>${ROWS.filter((r) => r[2].includes(stage)).map(([l, when]) =>
    `<tr class="on"><td>${esc(l)}</td><td>${esc(when)}</td></tr>`).join('')}</table>`;

  // ---- exercises ----
  const CHIP = { write: 'Escribe el verbo', choose: '¿g o j? Elige la letra' };
  const red = (s) => `<b class="vp">${esc(s)}</b>`;
  function ex(item, stage, choose, cheat) {
    const [s, shown, w] = item, inf = verbOf(item), p = gjAt(w);
    const line = (gap) => `<div class="tsent">${esc(s).replace('___', gap)} <span class="inf">(${esc(shown)})</span></div>`;
    const e = { id: 'gg-' + s, gg: { inf, w }, tips: 'gergir', explain: `${s.replace('___', w)} · ${why(inf, w)}`,
      donePrompt: `<div class="tsent">${esc(s).replace('___', red(w))}</div>` };
    if (cheat) Object.assign(e, { side: sheet(stage), sideCls: choose ? 'cheat essa' : 'cheat essa wfree' });   // writing: up on the right, the keyboard stays free
    if (choose) {
      const word = esc(w.slice(0, p)) + GAPC + esc(w.slice(p + 1)), optHints = {};
      ['g', 'j'].forEach((o) => { if (o !== w[p]) { const h = tip(w.slice(0, p) + o + w.slice(p + 1), w, e); if (h) optHints[o] = h; } });
      return Object.assign(e, { kind: 'choice', options: ['g', 'j'], answer: w[p], answerText: w, retoWord: w, optHints, chip: CHIP.choose,
        prompt: line(GAP) + `<div class="tword sm">${word}</div>`,
        donePrompt: e.donePrompt + `<div class="tword sm">${esc(w.slice(0, p))}${red(w[p])}${esc(w.slice(p + 1))}</div>` });
    }
    // «Escribe el verbo como se dice ahora.» under the sentences whose answer is a form (not under the infinitive: decisión de desarrollo)
    return Object.assign(e, { kind: 'free', answer: w, answerText: w, bones: 5, chip: CHIP.write, near: nearOf(inf, w),
      prompt: line(GAP) + (isInf(w) ? '' : '<div class="tadj">Escribe el verbo como se dice ahora.</div>') });
  }
  // never one right after the other: coges / cojo and elige / elijo (stage 3 writing, final), cruje → ruge (stage 4 writing)
  const PAIRS = [['coges', 'cojo'], ['elige', 'elijo']];
  const bad = (ws, stage) => ws.some((w, i) => i && (PAIRS.some(([a, b]) => (ws[i - 1] === a && w === b) || (ws[i - 1] === b && w === a))
    || (stage === 3 && ws[i - 1] === 'cruje' && w === 'ruge')));
  function ordered(list, stage) {
    let out, n = 0; do out = shuffle(list); while (bad(out.map((x) => x[2]), stage) && ++n < 500);
    return out;
  }
  function plan(stage, lesson) {
    const items = STAGES[stage];
    if (stage < 2) return shuffle(items).map((x) => ex(x, stage, false, lesson === 0));   // Escribe (cheat sheet) · Otra vez
    if (lesson === 0) return shuffle(items).map((x) => ex(x, stage, true, true));        // Elige: the pairs may go together
    return ordered(items, stage).map((x) => ex(x, stage, false, false));
  }

  const STAGE_L = [
    { lessons: ['Escribe', 'Otra vez'], chip: [CHIP.write, CHIP.write], lessonDesc: ['Escribe el nombre del verbo. Mira la chuleta', 'Las mismas frases, sin chuleta'] },
    { lessons: ['Escribe', 'Otra vez'], chip: [CHIP.write, CHIP.write], lessonDesc: ['Escribe el verbo con yo. Mira la chuleta', 'Las mismas frases, sin chuleta'] },
    { lessons: ['Elige', 'Escribe'], chip: [CHIP.choose, CHIP.write], lessonDesc: ['¿g o j? Mira la letra que va detrás', 'Escribe el verbo, sin chuleta'] },
    { lessons: ['Elige', 'Escribe'], chip: [CHIP.choose, CHIP.write], lessonDesc: ['¿g o j? Cuidado con tejer y crujir', 'Escribe el verbo, sin chuleta'] }
  ];
  const GERGIR = {
    id: 'gergir', lang: 'es', title: 'Coger, cojo: -ger, -gir', sub: 'coge · cojo · teje', color: '#2B8A3E',
    stages: [{ label: 'El infinitivo: -ger, -gir' }, { label: 'Yo: -jo' }, { label: '¿g o j?' }, { label: 'Tejer y crujir: siempre j' }],
    lessons: STAGE_L[0].lessons, lessonDesc: STAGE_L[0].lessonDesc, chip: STAGE_L[0].chip, stageLessons: STAGE_L,
    plan,
    final() { return ordered(FINAL, 4).map((x) => ex(x, 4, false, false)); },
    finalName: 'Mezcla',
    finalDesc: '10 frases: escribe el verbo con g o con j. Atlas tiene 5 huesos para todo el reto.'
  };

  window.LEVEL_TIPS = Object.assign(window.LEVEL_TIPS || {}, { gergir: tip });
  const es = window.LEVELS.es, at = es.findIndex((l) => l.id === 'ayer');   // the last one of the Spanish map, behind «Ayer, ahora y mañana»
  es.splice(at >= 0 ? at + 1 : es.length, 0, GERGIR);
  window.GERGIR_TEST = { S1, S2, S3, S4, FINAL, forms, tip, nearOf, why, plan, final: GERGIR.final, verbOf };   // for automated tests
})();
