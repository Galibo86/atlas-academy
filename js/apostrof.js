// Atlas Academy — Català · L’apòstrof (ficha D-20261210-apostrof-ca, nota C-20261210-01 de l'especialista educativo,
// contenido sin cambios). el / la → l’ before a vowel or h; no apostrophe in the plural (els, les); de → d’.
// Engine of «Nombres fins a 100»: Tria (buttons el · la · l’ / els · les / de · d’) → Escriu l’article (a short free line
// for the article only, the noun already written next to it, no boxes so the ’ box can't give the answer away) →
// Escriu-ho (free line: article + noun, with the ’, space and rub-out keys). Final: 10 sentences, 5 bones.
(function () {
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const GAP = '<span class="gapw">___</span>';
  const ART = /^(els|les|el|la|l’|de|d’) ?(.+)$/;
  const split = (full) => { const m = full.match(ART); return { art: m[1], noun: m[2] }; };
  const join = (art, noun) => (/’$/.test(art) ? art + noun : art + ' ' + noun);
  const cap = (w) => w.charAt(0).toUpperCase() + w.slice(1);

  // ---- content of the note, unchanged: [what Feli writes, Castilian, English] ----
  const S1 = [['l’arbre', 'el árbol', 'tree'], ['l’àngel', 'el ángel', 'angel'], ['l’esquirol', 'la ardilla', 'squirrel'], ['l’avi', 'el abuelo', 'grandad'],
    ['l’ós', 'el oso', 'bear'], ['l’any', 'el año', 'year'], ['l’hivern', 'el invierno', 'winter'], ['l’home', 'el hombre', 'man'],
    ['el tió', 'el tió', 'Christmas log'], ['el pessebre', 'el belén', 'nativity scene'], ['el torró', 'el turrón', 'nougat'], ['el regal', 'el regalo', 'present'],
    ['el caganer', 'el caganer', 'caganer'], ['el fred', 'el frío', 'cold'], ['el bastó', 'el palo', 'stick (el del tió)'], ['el pastor', 'el pastor', 'shepherd']];
  const S2 = [['l’estrella', 'la estrella', 'star'], ['l’àvia', 'la abuela', 'grandma'], ['l’escola', 'la escuela', 'school'], ['l’hora', 'la hora', 'hour'],
    ['l’ovella', 'la oveja', 'sheep'], ['l’aigua', 'el agua', 'water'], ['l’escudella', 'la escudella (sopa de Navidad)', 'Christmas soup'], ['l’espelma', 'la vela', 'candle'],
    ['la neu', 'la nieve', 'snow'], ['la neula', 'el barquillo', 'wafer roll'], ['la nit', 'la noche', 'night'], ['la bufanda', 'la bufanda', 'scarf'],
    ['la carta', 'la carta', 'letter'], ['la campana', 'la campana', 'bell'], ['la castanya', 'la castaña', 'chestnut'], ['la llum', 'la luz', 'light']];
  // stage 3: [plural Feli writes, the singular she sees]
  const S3 = [['els arbres', 'l’arbre'], ['els àngels', 'l’àngel'], ['els estels', 'l’estel'], ['els avis', 'l’avi'], ['les estrelles', 'l’estrella'],
    ['les ovelles', 'l’ovella'], ['les espelmes', 'l’espelma'], ['les hores', 'l’hora'], ['els regals', 'el regal'], ['les neules', 'la neula']];
  // stage 4, in pairs: [words before, de or d’, the word after, Castilian] (Any, Nadal, Atlas and Feli come already written)
  const S4 = [['un got', 'd’', 'aigua', 'un vaso de agua'], ['un got', 'de', 'llet', 'un vaso de leche'],
    ['un plat', 'd’', 'escudella', 'un plato de escudella'], ['un plat', 'de', 'sopa', 'un plato de sopa'],
    ['Cap', 'd’', 'Any', 'Nochevieja'], ['la nit', 'de', 'Nadal', 'la noche de Navidad'],
    ['el barret', 'd’', 'Atlas', 'el sombrero de Atlas'], ['la bufanda', 'de', 'Feli', 'la bufanda de Feli']];
  // final: [sentence, the noun underneath, answer]
  const FINAL = [['Atlas mira ___ de Nadal.', 'arbre', 'l’arbre'], ['Feli pica ___ amb un bastó.', 'tió', 'el tió'],
    ['A dalt del pessebre brilla ___.', 'estel', 'l’estel'], ['Atlas juga amb ___.', 'neu', 'la neu'], ['Mengem torró a ___ de berenar.', 'hora', 'l’hora'],
    ['Al pessebre dormen ___.', 'ovelles', 'les ovelles'], ['Feli beu un got ___.', 'aigua', 'd’aigua'], ['Atlas beu un got ___.', 'llet', 'de llet'],
    ['Atlas obre ___.', 'regals', 'els regals'], ['L’avi encén ___.', 'espelma', 'l’espelma']];

  // masculine nouns (stage 1, and l’estel); the rest are feminine
  const MASC = {}; S1.forEach((x) => { MASC[split(x[0]).noun] = true; }); MASC.estel = true;
  const SING = {}; S3.forEach(([pl, sg]) => { SING[pl] = sg; });

  // ---- Atlas's tips (table of the note, unchanged), Catalan first and Castilian underneath, with the word on the screen ----
  // typed: what Feli wrote; answer: the right answer; ex: the exercise (in «Escriu l’article» Feli writes only the article,
  // and the noun is ex.after: the tip looks at the whole thing, article + noun)
  function tip(typed, answer, ex) {
    let t = String(typed).toLowerCase().replace(/'/g, '’').replace(/\s+/g, ' ').trim();
    const A = ex && ex.full ? ex.full : String(answer);
    if (ex && ex.after != null) t = join(t, ex.after.toLowerCase());
    const a = A.toLowerCase(), m = A.match(ART);
    if (t === a || !m) return null;
    const art = m[1], noun = m[2].toLowerCase(), N = cap(m[2]);
    const apos = /’$/.test(art), vowel = /^[aeiouàèéíòóúh]/.test(noun);
    if (apos && t === art + ' ' + noun) return `L’apòstrof enganxa les dues paraules, sense espai: ${A}.\nSin espacio después del apóstrofo.`;
    if (apos && (t === art.charAt(0) + noun || t === art.charAt(0) + ' ' + noun)) return `Falta l’apòstrof: ${A}.`;
    if (/^(el|la|l’|els|les)$/.test(art) && /^(un|una|uns|unes) /.test(t)) return `Aquí escrivim el, la, l’, els o les: ${A}.`;
    if (art === 'els' || art === 'les') {
      if (t === 'l’' + noun || t === 'l’ ' + noun) return `En plural no hi ha apòstrof: ${A}.`;
      const other = art === 'els' ? 'les' : 'els', sg = SING[a];
      if (t === other + ' ' + noun && sg) { const s = split(sg).noun; return `${cap(s)} és ${art === 'els' ? 'masculí' : 'femení'}: ${sg} → ${A}.`; }
      return null;
    }
    if (art === 'l’') {
      if (noun === 'aigua' && t === 'el aigua') return 'Aigua és femení: l’aigua. En castellano decimos el agua, en català no.';
      if (noun === 'hora' && /^(l’? ?|la |el )ora$/.test(t)) return 'Hora porta h, però no sona: l’hora.';   // also la ora / el ora (especialista, 2026-12-11)
      if (MASC[noun] && t === 'la ' + noun) return `${N} és masculí, però també fa l’: ${A}.\nMasculino o femenino, delante de vocal siempre l’.`;
      if (t === 'el ' + noun || t === 'la ' + noun) return `Davant de vocal o h, el i la es tornen l’: ${A}.\nDelante de vocal o h: l’.`;
      return null;
    }
    if ((art === 'el' || art === 'la') && !vowel && (t === 'l’' + noun || t === 'l’ ' + noun)) {
      return `${N} comença amb ${/^ll/.test(noun) ? 'll' : noun.charAt(0)}: ${A}. L’ només va davant de vocal o h.`;
    }
    if (art === 'd’' && t === 'de ' + noun) return `Davant de vocal, de es torna d’: ${A}.`;
    if (art === 'de' && (t === 'd’' + noun || t === 'd’ ' + noun)) return `${N} comença amb consonant: ${A}.`;
    return null;
  }

  // ---- exercises ----
  const CHIP = ['Tria l’article', 'Escriu l’article', 'Escriu-ho'];
  const OPTS = [['el', 'la', 'l’'], ['el', 'la', 'l’'], ['els', 'les'], ['de', 'd’']];
  function choice(id, prompt, donePrompt, opts, art, noun, full, explain) {
    const hints = {};
    opts.forEach((o) => { if (o !== art) { const h = tip(join(o, noun), full); if (h) hints[o] = h; } });
    return { kind: 'choice', id, prompt, donePrompt, options: opts.slice(), answer: art, optHints: hints, explain, chip: CHIP[0] };
  }
  // stages 1–2: a noun with its Castilian and English
  function nounEx([full, es, en], stage, lesson) {
    const { art, noun } = split(full), gl = `<div class="tadj">${esc(es)} · ${esc(en)}</div>`, explain = `${full} = ${es}`, id = 'a' + full;
    const done = `<div class="tword sm">${esc(full)}</div>${gl}`;
    if (lesson === 0) return choice(id, `<div class="tword sm">${GAP} ${esc(noun)}</div>${gl}`, done, OPTS[stage], art, noun, full, explain);
    if (lesson === 1) return { kind: 'free', id, prompt: `<div class="tadj big">${esc(es)} · ${esc(en)}</div>`, donePrompt: done, answer: art, after: noun, full, typeApos: true, tips: 'caapo', explain, chip: CHIP[1] };
    return { kind: 'free', id, prompt: `<div class="tword sm">${esc(noun)}</div>${gl}`, donePrompt: done, answer: full, full, typeApos: true, tips: 'caapo', explain, chip: CHIP[2] };
  }
  // stage 3: the singular is written, Feli writes the plural
  function pluralEx([pl, sg], lesson) {
    const { art, noun } = split(pl), sub = '<div class="tadj">En plural</div>', explain = `${sg} → ${pl}`, id = 'p' + pl;
    const done = `<div class="tword sm">${esc(sg)} → ${esc(pl)}</div>${sub}`;
    if (lesson === 0) return choice(id, `<div class="tword sm">${esc(sg)} → ${GAP} ${esc(noun)}</div>${sub}`, done, OPTS[2], art, noun, pl, explain);
    if (lesson === 1) return { kind: 'free', id, prompt: `<div class="tword sm">${esc(sg)} →</div>${sub}`, donePrompt: done, answer: art, after: noun, full: pl, typeApos: true, tips: 'caapo', explain, chip: CHIP[1] };
    return { kind: 'free', id, prompt: `<div class="tword sm">${esc(sg)} → ${GAP}</div>${sub}`, donePrompt: done, answer: pl, full: pl, typeApos: true, tips: 'caapo', explain, chip: CHIP[2] };
  }
  // stage 4: de or d’ (Any, Nadal, Atlas, Feli are already written: Feli writes only d’ or de, also in «Escriu-ho»)
  function deEx([before, art, noun, es], lesson) {
    const full = join(art, noun), whole = `${before} ${full}`, gl = `<div class="tadj">${esc(es)}</div>`, explain = `${whole} = ${es}`, id = 'd' + noun;
    const done = `<div class="tsent">${esc(whole)}</div>${gl}`, proper = /^[A-Z]/.test(noun);
    if (lesson === 0) return choice(id, `<div class="tsent">${esc(before)} ${GAP} ${esc(noun)}</div>${gl}`, done, OPTS[3], art, noun, full, explain);
    if (lesson === 1 || proper) return { kind: 'free', id, prompt: `<div class="tadj big">${esc(es)}</div>`, donePrompt: done, answer: art, before, after: noun, full, typeApos: true, tips: 'caapo', explain, chip: CHIP[lesson] };
    return { kind: 'free', id, prompt: `<div class="tsent">${esc(before)} ${GAP}</div><div class="tadj">(${esc(noun)}) · ${esc(es)}</div>`, donePrompt: done, answer: full, full, typeApos: true, tips: 'caapo', explain, chip: CHIP[2] };
  }
  const ITEMS = [S1, S2, S3, S4];
  const make = (stage, item, lesson) => (stage < 2 ? nounEx(item, stage, lesson) : stage === 2 ? pluralEx(item, lesson) : deEx(item, lesson));
  const PER_LESSON = 8, BACK = 2;
  function plan(stage, lesson) {
    if (stage < 2) return shuffle(ITEMS[stage]).slice(0, PER_LESSON).map((it) => make(stage, it, lesson));
    // from stage 3 on, 2 of the 8 come back from the stages before (note)
    const now = shuffle(ITEMS[stage]).slice(0, PER_LESSON - BACK).map((it) => make(stage, it, lesson));
    const back = shuffle(ITEMS.slice(0, stage).flatMap((list, s) => list.map((it) => [s, it]))).slice(0, BACK).map(([s, it]) => make(s, it, lesson));
    return shuffle(now.concat(back));
  }
  function finalEx([s, shown, answer]) {
    return { kind: 'free', id: 'f' + answer, prompt: `<div class="tsent">${esc(s).replace('___', GAP)}</div><div class="tadj">(${esc(shown)})</div>`,
      donePrompt: `<div class="tsent">${esc(s).replace('___', `<b class="vp">${esc(answer)}</b>`)}</div><div class="tadj">(${esc(shown)})</div>`,
      answer, full: answer, typeApos: true, tips: 'caapo', explain: s.replace('___', answer), chip: 'Frases de Nadal' };
  }
  const APOSTROF = {
    id: 'ca-apostrof', lang: 'ca', title: 'L’apòstrof', sub: 'l’arbre · els arbres · d’aigua', color: '#0B7A75',
    stages: [{ label: 'el o l’' }, { label: 'la o l’' }, { label: 'els, les' }, { label: 'de o d’' }],
    lessons: ['Tria', 'Escriu l’article', 'Escriu-ho'],
    lessonDesc: ['Mira la paraula i tria l’article', 'Escriu només l’article. L’apòstrof el poses tu!', 'Escriu l’article i la paraula, amb l’apòstrof i l’espai'],
    chip: CHIP,
    plan,
    final() { return shuffle(FINAL).map(finalEx); },
    finalName: 'Frases de Nadal',
    finalDesc: '10 frases de Nadal. Escriu el que falta: l’article i la paraula. L’Atlas té 5 ossos per a tot el repte.'
  };

  window.LEVEL_TIPS = Object.assign(window.LEVEL_TIPS || {}, { caapo: tip });
  window.LEVELS.ca.push(APOSTROF);             // level 3 of the Catalan map, after «Nombres fins a 100»
  window.CAAPO_TEST = { S1, S2, S3, S4, FINAL, tip, plan, final: APOSTROF.final, split, join };   // for automated tests
})();
