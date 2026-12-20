// Atlas Academy — Castellano · ¿c, qu o z? ¿g, gu o gü? (ficha D-20261209-c-qu-z-g-gu, nota C-20261209-02 del especialista
// educativo, contenido sin cambios). Same sound, different letters depending on the vowel after it; plural pez → peces.
// Reuses the topic engine: choice (Elige, with the cheat sheet on the left), one box per letter (Escribe) and the free
// line of Numbers to 1000 (Sin casillas and the final), so the number of boxes doesn't give away c/qu or g/gu.
// The hard letters are always ONE gap of the same width, whether it hides one letter or two (specialist, 2026-12-10).
(function () {
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const pick = (a, n) => shuffle(a).slice(0, n);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const GAPC = '<span class="gq" aria-label="hueco"></span>';     // the one gap of fixed width
  const GAP = '<span class="gapw">_____</span>';

  // ---- every word: [word with the letters of the rule in brackets, English (only to know which word it is)] ----
  // kind: Kc (c with a, o, u) · Kqu (qu with e, i) · Zz (z with a, o, u or at the end) · Zc (c with e, i) · Zpl (plural z → c)
  //       Gg (g with a, o, u) · Ggu (gu with e, i, the u silent) · Ggü (gü, the u sounds)
  const W = {};
  function add(kind, list) {
    return list.map(([raw, en]) => {
      const i = raw.indexOf('['), j = raw.indexOf(']'), w = raw.replace(/[[\]]/g, '');
      const x = { w, en, kind, pre: raw.slice(0, i), g: raw.slice(i + 1, j), suf: raw.slice(j + 1) };
      x.next = x.suf.charAt(0);
      W[w] = x; return x;
    });
  }
  const KC = add('Kc', [['[c]asa', 'house'], ['[c]ama', 'bed'], ['[c]opa', 'glass'], ['[c]una', 'cot'], ['va[c]a', 'cow'], ['fo[c]a', 'a seal (animal)'], ['bo[c]a', 'mouth'], ['[c]ubo', 'bucket']]);
  const KQU = add('Kqu', [['[qu]eso', 'cheese'], ['[qu]ince', 'fifteen'], ['pa[qu]ete', 'parcel'], ['ra[qu]eta', 'racket'], ['mos[qu]ito', 'mosquito'], ['es[qu]ina', 'corner'], ['pe[qu]eño', 'small'], ['mante[qu]illa', 'butter']]);
  const ZZ = add('Zz', [['[z]apato', 'shoe'], ['[z]orro', 'fox'], ['[z]umo', 'juice'], ['ta[z]a', 'cup'], ['po[z]o', 'a well (for water)'], ['a[z]ul', 'blue'], ['nari[z]', 'nose'], ['feli[z]', 'happy']]);
  const ZC = add('Zc', [['[c]ena', 'dinner'], ['[c]ero', 'zero'], ['[c]ine', 'cinema'], ['[c]ereza', 'cherry'], ['co[c]ina', 'kitchen'], ['do[c]e', 'twelve'], ['on[c]e', 'eleven'], ['dul[c]e', 'sweet']]);
  const PL = add('Zpl', [['pe[c]es', 'fish'], ['lu[c]es', 'lights'], ['nari[c]es', 'noses'], ['vo[c]es', 'voices']]);
  const SING = { peces: 'pez', luces: 'luz', narices: 'nariz', voces: 'voz' };
  const GG = add('Gg', [['[g]ato', 'cat'], ['[g]ota', 'a drop (of water)'], ['[g]oma', 'rubber'], ['[g]usano', 'worm'], ['la[g]o', 'lake'], ['ami[g]o', 'friend'], ['tortu[g]a', 'tortoise'], ['[g]orro', 'hat']]);
  const GGU = add('Ggu', [['[gu]erra', 'war'], ['[gu]itarra', 'guitar'], ['ju[gu]ete', 'toy'], ['hambur[gu]esa', 'hamburger'], ['man[gu]era', 'hose'], ['[gu]isante', 'pea'], ['ho[gu]era', 'bonfire'], ['[gu]epardo', 'cheetah']]);
  const GGUE = add('Ggü', [['ci[gü]eña', 'stork'], ['pin[gü]ino', 'penguin'], ['bilin[gü]e', 'bilingual'], ['para[gü]ero', 'umbrella stand'], ['a[gü]ita', 'a little water'], ['ver[gü]enza', 'embarrassment']]);
  // stage 4 in pairs: u that doesn't sound (gu) · u that sounds (gü)
  const PAIRS = [['guerra', 'cigüeña'], ['guitarra', 'pingüino'], ['juguete', 'bilingüe'], ['manguera', 'paragüero'], ['guisante', 'agüita'], ['hamburguesa', 'vergüenza']].map((p) => p.map((w) => W[w]));
  // syllables (the hints of q and of the ü, and the words split in stage 4, lesson 1)
  const SYL = {};
  ('que-so quin-ce pa-que-te ra-que-ta mos-qui-to es-qui-na pe-que-ño man-te-qui-lla '
    + 'gue-rra gui-ta-rra ju-gue-te ham-bur-gue-sa man-gue-ra gui-san-te ho-gue-ra gue-par-do '
    + 'ci-güe-ña pin-güi-no bi-lin-güe pa-ra-güe-ro a-güi-ta ver-güen-za').split(' ').forEach((s) => { SYL[s.replace(/-/g, '')] = s; });
  const syl = (w) => SYL[w] || w;

  // ---- content of the note: the final, 10 sentences ----
  const SENT = [
    ['A Atlas le gusta mucho el ___.', 'queso'], ['Feli toca la ___.', 'guitarra'], ['El ___ vive en el hielo.', 'pingüino'],
    ['Mamá bebe té en una ___.', 'taza'], ['En la caja hay ___ lápices.', 'quince'], ['El ___ duerme en el sofá.', 'gato'],
    ['La ___ hace el nido en la torre.', 'cigüeña'], ['Atlas juega con su ___ nuevo.', 'juguete'], ['En el río hay muchos ___.', 'peces'],
    ['El ___ corre por el bosque.', 'zorro']
  ];

  // ---- how a word is shown ----
  const gapped = (x) => esc(x.pre) + GAPC + esc(x.suf);                                  // ＿eso
  const whole = (x) => esc(x.pre) + `<b class="vp">${esc(x.g)}</b>` + esc(x.suf);         // queso with qu in colour
  function gappedSyl(x) {                                                                 // ＿i-ta-rra · pin-＿i-no
    const s = syl(x.w); let out = '', k = 0; const a = x.pre.length, b = a + x.g.length;
    for (const ch of s) {
      if (ch === '-') { out += '-'; continue; }
      if (k === a) out += GAPC;
      if (k < a || k >= b) out += esc(ch);
      k++;
    }
    return out;
  }
  const size = (w) => (w.length > 8 ? ' sm' : '');

  // ---- Atlas's hints (table of the note, with the word on the screen) ----
  const T = {
    cEI: (x) => `Con e, i la c suena como en cena. Para el sonido K delante de e, i se escribe qu: ${x.w}.`,
    qNoU: (x) => `Después de q siempre va u, aunque no suene: ${syl(x.w)}.`,
    k: (x) => `En castellano el sonido K con e, i se escribe qu: ${x.w}.`,
    quAO: (x) => `Con a, o, u el sonido K se escribe c: ${x.w}.`,
    zEI: (x) => `Delante de e, i se escribe c: ${x.w}. La z va con a, o, u: zapato.`,
    cAOU: (x) => `Con a, o, u la c suena K. Para el sonido Z se escribe z: ${x.w}.`,
    zEnd: (x) => `Al final de la palabra, el sonido Z se escribe z: ${x.w}.`,   // naric, felic (specialist, 2026-12-10)
    plural: (x) => `${SING[x.w]} → ${x.w}: la z cambia a c delante de e.`,
    gEI: (x) => `ge, gi suenan como J (gente, gigante). Para el sonido G delante de e, i se escribe gu: ${x.w}.`,
    guAO: (x) => `Con a, o, u basta la g: ${x.w}.`,
    noDier: (x) => `Aquí la u suena: ${syl(x.w)}. Cuando la u suena, lleva dos puntitos: ü.`,
    dier: (x) => `Aquí la u no suena: ${syl(x.w)}. Sin puntitos.`
  };
  // what Feli wrote in place of the letters of the rule → which hint (null: the usual red letters)
  function tipKey(x, g) {
    switch (x.kind) {
      case 'Kqu': return g[0] === 'k' ? 'k' : g[0] === 'q' && g[1] !== 'u' ? 'qNoU' : g[0] === 'c' ? 'cEI' : null;
      case 'Kc': return g.slice(0, 2) === 'qu' ? 'quAO' : g === 'q' ? 'qNoU' : null;
      case 'Zz': return g !== 'c' ? null : /[aou]/.test(x.next) ? 'cAOU' : !x.next ? 'zEnd' : null;
      case 'Zc': return g === 'z' ? 'zEI' : null;
      case 'Zpl': return g === 'z' ? 'plural' : null;
      case 'Gg': return g === 'gu' || g === 'gü' ? 'guAO' : null;
      case 'Ggu': return g === 'g' || g === 'j' ? 'gEI' : g === 'gü' ? 'dier' : null;
      case 'Ggü': return g === 'gu' ? 'noDier' : null;
    }
    return null;
  }
  function tip(typed, answer) {
    const t = String(typed).toLowerCase().replace(/\s+/g, ''), x = W[answer];
    if (!x || t === answer) return null;
    if (t.length < x.pre.length + x.suf.length || t.slice(0, x.pre.length) !== x.pre || t.slice(t.length - x.suf.length) !== x.suf) return null;
    const g = t.slice(x.pre.length, t.length - x.suf.length), key = g === x.g ? null : tipKey(x, g);
    return key ? T[key](x) : null;
  }

  // ---- why it is written so (the line under «¡Muy bien!») ----
  const WHY = {
    Kc: 'sonido K con a, o, u → c', Kqu: 'sonido K con e, i → qu (la u no suena)', Zc: 'sonido Z con e, i → c', Zpl: 'la z cambia a c delante de e',
    Gg: 'sonido G con a, o, u → g', Ggu: 'sonido G con e, i → gu (la u no suena)', 'Ggü': 'la u suena → gü'
  };
  const why = (x) => (x.kind === 'Zpl' ? `${SING[x.w]} → ${x.w}: ${WHY.Zpl}` : `${x.w}: ${x.kind === 'Zz' ? (x.next ? 'sonido Z con a, o, u → z' : 'sonido Z al final → z') : WHY[x.kind]}`);

  // ---- the cheat sheet (lesson Elige of each stage), the row of the stage in colour ----
  const ROWS = [['K', 'c: casa', 'qu: queso'], ['Z', 'z: zapato', 'c: cena'], ['G', 'g: gato', 'gu: guitarra'], ['Gü', '—', 'gü: pingüino']];
  const sheet = (stage) => `<table class="chul"><tr><th>sonido</th><th>con a, o, u</th><th>con e, i</th></tr>${ROWS.map((r, i) =>
    `<tr class="${i === stage || (stage === 3 && i === 2) ? 'on' : ''}"><td>${r[0]}</td><td>${esc(r[1])}</td><td>${esc(r[2])}</td></tr>`).join('')}</table>`;

  // ---- exercises ----
  const OPTS = [['c', 'qu'], ['z', 'c'], ['g', 'gu'], ['gu', 'gü']];
  function chooseEx(x, stage) {
    const opts = OPTS[stage], hints = {};
    opts.forEach((o) => { if (o !== x.g) { const k = tipKey(x, o); if (k) hints[o] = T[k](x); } });
    const shown = stage === 3 ? gappedSyl(x) : gapped(x);
    return { kind: 'choice', id: 'e' + x.w, prompt: `<div class="tword${size(x.w)}">${shown}</div><div class="tadj">${esc(x.en)}</div>`,
      donePrompt: `<div class="tword${size(x.w)}">${whole(x)}</div><div class="tadj">${esc(x.en)}</div>`,
      options: opts.slice(), answer: x.g, retoWord: x.w, optHints: hints, explain: why(x), side: sheet(stage), chip: '¿Qué letras van?' };
  }
  function writeEx(x, free) {
    const top = x.kind === 'Zpl' ? `<div class="tword sm">${esc(SING[x.w])} → ${GAP}</div><div class="tadj">Escribe el plural</div>`
      : `<div class="tword${size(x.w)}">${gapped(x)}</div><div class="tadj">${esc(x.en)}</div>`;
    return { kind: free ? 'free' : 'write', id: (free ? 'f' : 'w') + x.w, answer: x.w, tips: 'cqz', explain: why(x), prompt: top,
      donePrompt: x.kind === 'Zpl' ? `<div class="tword sm">${esc(SING[x.w])} → ${whole(x)}</div><div class="tadj">Escribe el plural</div>` : `<div class="tword${size(x.w)}">${whole(x)}</div><div class="tadj">${esc(x.en)}</div>`,
      chip: x.kind === 'Zpl' ? 'Escribe el plural' : 'Escribe la palabra' };
  }
  function sentenceEx([s, w]) {
    const x = W[w];
    return { kind: 'free', id: 's' + w, answer: w, tips: 'cqz', chip: 'Escribe la palabra', explain: `${s.replace('___', w)} · ${why(x)}`,
      prompt: `<div class="tsent">${esc(s).replace('___', GAP)}</div><div class="tword sm">${gapped(x)}</div>`,
      donePrompt: `<div class="tsent">${esc(s).replace('___', `<b class="vp">${esc(w)}</b>`)}</div><div class="tword sm">${whole(x)}</div>` };
  }
  const mix = (a, b, n) => shuffle(pick(a, n).concat(pick(b, n)));
  const pairsOf = (n) => shuffle(pick(PAIRS, n).map((p) => shuffle(p))).flat();       // whole pairs, one after the other
  const before = (stage) => [KC, KQU, ZZ, ZC, GG, GGU].slice(0, stage * 2).flat();        // «2 palabras de antes» (no plurals)
  const LIST = [[KC, KQU], [ZZ, ZC], [GG, GGU]];

  const L = (lessonDesc) => ({ lessons: ['Elige', 'Escribe', 'Sin casillas'], lessonDesc, chip: ['¿Qué letras van?', 'Escribe la palabra', 'Escribe la palabra'] });
  const STAGE_L = [
    L(['¿c o qu? Mira la vocal que va detrás', 'Escribe la palabra en las casillas', 'Escribe la palabra sin casillas']),
    L(['¿z o c? Mira la vocal que va detrás', 'Escribe la palabra en las casillas', 'Plurales (pez → peces) y palabras de la etapa, sin casillas']),
    L(['¿g o gu? Mira la vocal que va detrás', 'Escribe la palabra en las casillas', 'Sin casillas, y vuelven 2 palabras de antes']),
    L(['¿gu o gü? ¿La u suena o no?', 'Escribe la palabra en las casillas, por parejas', 'Sin casillas, y vuelven 2 palabras de antes'])
  ];
  const CQZ = {
    id: 'cqz', lang: 'es', title: 'Letras que suenan igual', sub: '¿c, qu o z? · ¿g, gu o gü?', color: '#E8590C',
    stages: [{ label: 'c o qu' }, { label: 'z o c' }, { label: 'g o gu' }, { label: '¿gu o gü?' }],
    lessons: STAGE_L[0].lessons, lessonDesc: STAGE_L[0].lessonDesc, chip: STAGE_L[0].chip,
    stageLessons: STAGE_L,
    plan(stage, lesson) {
      if (stage === 3) {
        if (lesson === 0) return pairsOf(4).map((x) => chooseEx(x, 3));
        if (lesson === 1) return pairsOf(4).map((x) => writeEx(x, false));
        const six = pairsOf(3);                 // 3 pairs + 2 words of before (never one of the 3 pairs again)
        return six.concat(pick(before(3).filter((x) => !six.includes(x)), 2)).map((x) => writeEx(x, true));
      }
      const [a, b] = LIST[stage];
      if (lesson === 0) return mix(a, b, 4).map((x) => chooseEx(x, stage));
      if (lesson === 1) return mix(a, b, 4).map((x) => writeEx(x, false));
      if (stage === 0) {                        // «otras»: the 4 + 4 not in the boxes last time, when possible
        const seen = window.CQZ_SEEN || [], fresh = (l) => { const f = l.filter((x) => !seen.includes(x.w)); return f.length >= 4 ? f : l; };
        return mix(fresh(a), fresh(b), 4).map((x) => writeEx(x, true));
      }
      if (stage === 1) return shuffle(PL.concat(pick(a.concat(b), 4))).map((x) => writeEx(x, true));
      return shuffle(pick(a.concat(b), 6).concat(pick(before(2), 2))).map((x) => writeEx(x, true));
    },
    final() { return shuffle(SENT).map(sentenceEx); },
    finalDesc: '10 frases: escribe la palabra que falta. Atlas tiene 5 huesos para todo el reto.'
  };
  // stage 1, lesson 3 «otras»: remember the words of the boxes (lesson 2) of this session
  const plan0 = CQZ.plan;
  CQZ.plan = function (stage, lesson) {
    const p = plan0(stage, lesson);
    if (stage === 0 && lesson === 1) window.CQZ_SEEN = p.map((e) => e.answer);
    return p;
  };

  window.LEVEL_TIPS = Object.assign(window.LEVEL_TIPS || {}, { cqz: tip });
  // on the Spanish map, right after «¿Lleva tilde?»
  const es = window.LEVELS.es, at = es.findIndex((l) => l.id === 'acentuacion');
  es.splice(at >= 0 ? at + 1 : es.length, 0, CQZ);
  window.CQZ_TEST = { W, SENT, PAIRS, tip, why, KC, KQU, ZZ, ZC, PL, GG, GGU, GGUE };   // for automated tests
})();
