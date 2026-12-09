// Atlas Academy — Castellano · ¿Lleva tilde? Sílaba tónica; agudas, llanas y esdrújulas (ficha D-20261208-acentuacion,
// nota C-20261208-01 del especialista educativo, contenido sin cambios). Reuses the topic engine: choice (stages 1–2),
// write with one box per letter (stages 3–5) and a final of 10 sentences with the word in brackets (as in Prefixes).
// New here: the syllable buttons in their order (stage 1) and the stressed syllable underlined (lesson 1 of stages 3–5).
(function () {
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const GAP = '<span class="gapw">_____</span>';

  // ---- every word of the note, split into syllables (only simple syllables: no diphthongs or hiatus) ----
  const SYL = ('me-sa pe-rro za-pa-to ven-ta-na pe-lo-ta pa-pel co-llar tam-bor ca-fé ra-tón ár-bol lá-piz pá-ja-ro mú-si-ca '
    + 'so-fá ba-lón re-loj fá-cil sá-ba-do plá-ta-no mé-di-co nú-me-ro '
    + 'ma-má be-bé me-nú ja-bón li-món ca-jón sar-tén al-go-dón com-pás co-lor pa-red na-riz fe-liz ver-dad se-ñor '
    + 'lám-pa-ra te-lé-fo-no brú-ju-la cá-ma-ra sí-la-ba pi-rá-mi-de rá-pi-do fan-tás-ti-co '
    + 'di-fí-cil a-zú-car cés-ped mó-vil án-gel tú-nel dé-bil ca-sa li-bro e-xa-men lu-nes mar-tes').split(' ');
  const ACC = { á: 'a', é: 'e', í: 'i', ó: 'o', ú: 'u' };
  const plain = (s) => String(s).replace(/[áéíóú]/g, (c) => ACC[c]);
  const hasTilde = (s) => /[áéíóú]/.test(s);
  const endsVNS = (w) => /[aeiouáéíóúns]$/.test(w);
  const W = {};                                // word → { w, syl: [..], tonic: index, type: 'aguda' | 'llana' | 'esdrújula' }
  SYL.forEach((s) => {
    const syl = s.split('-'), w = syl.join('');
    let tonic = syl.findIndex(hasTilde);
    if (tonic < 0) tonic = endsVNS(w) ? syl.length - 2 : syl.length - 1;      // no tilde: the general rule says where the stress is
    const from = syl.length - 1 - tonic;
    W[w] = { w, syl, tonic, type: from === 0 ? 'aguda' : from === 1 ? 'llana' : 'esdrújula' };
  });
  const words = (s) => s.split(' ').map((w) => W[w]);

  // ---- content of the note, unchanged ----
  const S1_PLAIN = words('mesa perro zapato ventana pelota papel collar tambor');
  const S1_TILDE = words('café ratón árbol lápiz pájaro música');
  const S2 = words('café sofá ratón balón papel reloj collar tambor mesa perro zapato pelota árbol lápiz fácil pájaro música sábado plátano médico número');
  const AG_T = words('café sofá mamá bebé menú ratón jabón balón limón cajón sartén algodón compás');
  const AG_N = words('papel reloj collar tambor color pared nariz feliz verdad señor');
  const ESD = words('pájaro música sábado plátano médico número lámpara teléfono brújula cámara sílaba pirámide rápido fantástico');
  const LL_T = words('árbol lápiz fácil difícil azúcar césped móvil ángel túnel débil');
  const LL_N = words('mesa casa perro libro zapato ventana pelota examen lunes martes');
  const SENT = [
    ['Atlas duerme en el ___.', 'sofá'], ['El ___ vamos al parque.', 'sábado'], ['Feli toma un ___ de merienda.', 'plátano'],
    ['Atlas persigue el ___.', 'balón'], ['El ___ del patio es muy alto.', 'árbol'], ['Mi ___ tiene la punta rota.', 'lápiz'],
    ['El ___ escucha el corazón de Atlas.', 'médico'], ['Me gusta la ___ de la radio.', 'música'], ['Atlas tiene un ___ rojo.', 'collar'],
    ['La ___ de Atlas es azul.', 'pelota']
  ];
  const TYPES = ['Aguda', 'Llana', 'Esdrújula'];          // always the three, always in this order
  const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);

  // ---- how the word is said and why it has (or hasn't) a tilde ----
  const loud = (x) => x.syl.map((s, i) => (i === x.tonic ? s.toUpperCase() : s)).join('-');      // ra-TÓN, PÁ-ja-ro
  const ending = (w) => (/[aeiouáéíóú]$/.test(w) ? 'vocal' : w.slice(-1));                        // «acaba en vocal» (not «en a»): the rule is vowel, n or s
  function why(x) {
    if (x.type === 'esdrújula') return `${loud(x)}: esdrújula → tilde siempre`;
    const t = hasTilde(x.w);
    return `${loud(x)}: ${x.type} que acaba en ${ending(x.w)} → ${t ? 'lleva tilde' : 'sin tilde'}`;
  }

  // ---- Atlas's tips (table of the note, filled in with the word on the screen) ----
  function tip(typed, answer) {
    const t = String(typed).toLowerCase().replace(/\s+/g, ''), x = W[answer];
    if (!x || t === answer) return null;
    if (/[àèìòù]/.test(t)) return 'En castellano la tilde siempre va así: é.';
    if (plain(t) !== plain(answer)) return null;                 // a letter changed: the usual red letters
    const tt = (t.match(/[áéíóú]/g) || []).length, end = ending(x.w);
    if (hasTilde(answer) && !tt) {                               // the tilde is missing
      if (x.type === 'esdrújula') return `Las esdrújulas llevan tilde siempre: ${loud(x)} → ${answer}.`;
      return `Es ${x.type} y acaba en ${end}: lleva tilde. ${loud(x)} → ${answer}.`;
    }
    if (!hasTilde(answer)) return x.type === 'aguda' ? `Es aguda, pero acaba en ${end}: no lleva tilde. ${answer}.` : `Es llana y acaba en ${end}: no lleva tilde. ${answer}.`;
    return `La tilde va en la sílaba que suena más fuerte: ${loud(x)}.`;   // a tilde on another syllable (or two tildes)
  }

  // ---- exercises ----
  function tonicEx(x) {                        // stage 1: the word split, each syllable a button in its order
    return { kind: 'choice', id: 't' + x.w, prompt: `<div class="tword">${esc(x.syl.join(' · '))}</div><div class="tadj big">¿Qué sílaba suena más fuerte?</div>`,
      options: x.syl.slice(), answer: x.syl[x.tonic], explain: why(x) };
  }
  const TYPE_HINT = 'Mira la sílaba fuerte: si es la última, aguda; la penúltima, llana; la antepenúltima, esdrújula.';
  function typeEx(x, lesson) {                 // stage 2: split with the stressed syllable in colour → split → the whole word
    const shown = lesson === 2 ? esc(x.w) : x.syl.map((s, i) => (lesson === 0 && i === x.tonic ? `<b class="vp">${esc(s)}</b>` : esc(s))).join(' · ');
    return { kind: 'choice', id: 'y' + x.w, prompt: `<div class="tword">${shown}</div><div class="tadj big">¿Aguda, llana o esdrújula?</div>`,
      options: TYPES, answer: cap(x.type), hint: TYPE_HINT, explain: why(x) };
  }
  function writeEx(x, help) {                  // stages 3–5: the word without its tilde on top; Feli writes the whole word
    const top = help ? x.syl.map((s, i) => (i === x.tonic ? `<u class="ton"><b>${esc(plain(s))}</b></u>` : esc(plain(s)))).join('-') : esc(plain(x.w));
    return { kind: 'write', id: 'w' + x.w, answer: x.w, tips: 'tilde', explain: why(x),
      prompt: `<div class="tword sm">${top}</div><div class="tadj">¿Lleva tilde? Escribe la palabra</div>` };
  }
  function sentenceEx([s, w]) {                // final: the sentence with its gap, the word without tilde in brackets
    return { kind: 'write', id: 'f' + w, answer: w, tips: 'tilde', chip: 'Escribe la palabra',
      prompt: `<div class="tsent">${esc(s).replace('___', GAP)}</div><div class="tadj">(${esc(plain(w))})</div>`, explain: `${s.replace('___', w)} · ${why(W[w])}` };
  }
  const pick = (a, n) => shuffle(a).slice(0, n);
  const half = (withT, without, n) => shuffle(pick(withT, n).concat(pick(without, n)));    // half with tilde, half without
  // stage 3, lessons 2 and 3 use different words («otras palabras»): two fixed groups of each list
  const AG_T_A = AG_T.slice(0, 7), AG_T_B = AG_T.slice(7), AG_N_A = AG_N.slice(0, 5), AG_N_B = AG_N.slice(5);

  const L = (lessons, lessonDesc, chip) => ({ lessons, lessonDesc, chip });
  const STAGE_L = [
    L(['Toca la fuerte', 'Toca la fuerte', 'Toca la fuerte'],
      ['Palabras sin tilde: toca la sílaba que suena más fuerte', 'Ahora con tilde: la tilde marca la sílaba fuerte', 'Todas mezcladas'],
      ['Toca la sílaba fuerte', 'Toca la sílaba fuerte', 'Toca la sílaba fuerte']),
    L(['Con pista', 'Separada', 'Entera'],
      ['La sílaba fuerte viene en color. ¿Aguda, llana o esdrújula?', 'La palabra separada en sílabas, sin color', 'La palabra entera'],
      ['¿Qué tipo es?', '¿Qué tipo es?', '¿Qué tipo es?']),
    L(['Con ayuda', 'Sin ayuda', 'Sin ayuda'],
      ['Agudas: la sílaba fuerte viene subrayada. ¿Lleva tilde?', 'Agudas sin ayuda: unas llevan tilde y otras no', 'Más agudas, otras palabras'],
      ['¿Lleva tilde?', '¿Lleva tilde?', '¿Lleva tilde?']),
    L(['Con ayuda', 'Sin ayuda', 'Sin ayuda'],
      ['Esdrújulas: la sílaba fuerte viene subrayada', 'Esdrújulas sin ayuda', 'Esdrújulas y vuelven 2 agudas de antes'],
      ['Tilde siempre', 'Tilde siempre', '¿Lleva tilde?']),
    L(['Con ayuda', 'Sin ayuda', 'Sin ayuda'],
      ['Llanas: la sílaba fuerte viene subrayada. ¿Lleva tilde?', 'Llanas sin ayuda: unas llevan tilde y otras no', 'Llanas y vuelven una aguda y una esdrújula'],
      ['¿Lleva tilde?', '¿Lleva tilde?', '¿Lleva tilde?'])
  ];
  const ACENTUACION = {
    id: 'acentuacion', lang: 'es', title: '¿Lleva tilde?', sub: 'ra-tón · pá-ja-ro · ár-bol', color: '#D6336C',
    stages: [{ label: 'Sílaba fuerte' }, { label: '¿Qué tipo es?' }, { label: 'Agudas' }, { label: 'Esdrújulas' }, { label: 'Llanas' }],
    lessons: STAGE_L[0].lessons, lessonDesc: STAGE_L[0].lessonDesc, chip: STAGE_L[0].chip,
    stageLessons: STAGE_L,
    plan(stage, lesson) {
      if (stage === 0) {
        const list = lesson === 0 ? shuffle(S1_PLAIN) : lesson === 1 ? shuffle(S1_TILDE.concat(pick(S1_PLAIN, 2))) : pick(S1_PLAIN.concat(S1_TILDE), 8);
        return list.map(tonicEx);
      }
      if (stage === 1) {                       // 8 of the 21: 3 + 3 + 2, so all three types come up
        const ag = S2.filter((x) => x.type === 'aguda'), ll = S2.filter((x) => x.type === 'llana'), es = S2.filter((x) => x.type === 'esdrújula');
        const two = Math.floor(Math.random() * 3), n = (k) => (k === two ? 2 : 3);
        return shuffle(pick(ag, n(0)).concat(pick(ll, n(1)), pick(es, n(2)))).map((x) => typeEx(x, lesson));
      }
      if (stage === 2) {
        const list = lesson === 0 ? half(AG_T, AG_N, 4) : lesson === 1 ? half(AG_T_A, AG_N_A, 4) : half(AG_T_B, AG_N_B, 4);
        return list.map((x) => writeEx(x, lesson === 0));
      }
      if (stage === 3) {
        if (lesson < 2) return pick(ESD, 8).map((x) => writeEx(x, lesson === 0));
        return shuffle(pick(ESD, 6).concat(pick(AG_T, 1), pick(AG_N, 1))).map((x) => writeEx(x, false));   // of the 2 agudas, one with tilde and one without
      }
      if (lesson < 2) return half(LL_T, LL_N, 4).map((x) => writeEx(x, lesson === 0));
      return shuffle(half(LL_T, LL_N, 3).concat(pick(AG_T.concat(AG_N), 1), pick(ESD, 1))).map((x) => writeEx(x, false));
    },
    final() { return shuffle(SENT).map(sentenceEx); },
    finalDesc: '10 frases: escribe la palabra con tilde si la lleva. Atlas tiene 5 huesos para todo el reto.'
  };

  window.LEVEL_TIPS = Object.assign(window.LEVEL_TIPS || {}, { tilde: tip });
  // on the Spanish map, right after «¿Hiato o diptongo?»
  const es = window.LEVELS.es, at = es.findIndex((l) => l.id === 'hiato');
  es.splice(at >= 0 ? at + 1 : es.length, 0, ACENTUACION);
  window.TILDE_TEST = { W, SENT, tip, why, S1_PLAIN, S1_TILDE, S2, AG_T, AG_N, ESD, LL_T, LL_N };   // for automated tests
})();
