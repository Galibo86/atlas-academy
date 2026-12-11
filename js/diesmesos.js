// Atlas Academy — Català · Dies, mesos i estacions (ficha D-20261210-dies-mesos-ca, nota C-20261210-03 de l'especialista
// educativo, contenido sin cambios). The 7 days, the 12 months and the 4 seasons, in lower case, with ss, ç, g, ny, h;
// dates with de / d’. Engine of «L’apòstrof»: stages 1–3 Tria (3 buttons + «Quina està ben escrita?») → Escriu (boxes)
// → Escriu-ho (free line); stage 4 Tria (la · l’ / de · d’) → Escriu l’article → Escriu-ho. Final: 10 sentences, 5 bones.
(function () {
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const GAP = '<span class="gapw">___</span>';
  const cap = (w) => w.charAt(0).toUpperCase() + w.slice(1);
  const plain = (s) => String(s).normalize('NFD').replace(/[̀-ͯ]/g, '');
  const join = (art, noun) => (/’$/.test(art) ? art + noun : art + ' ' + noun);

  // ---- content of the note, unchanged: [what Feli writes, Castilian, English] ----
  const DAYS = [['dilluns', 'lunes', 'Monday'], ['dimarts', 'martes', 'Tuesday'], ['dimecres', 'miércoles', 'Wednesday'], ['dijous', 'jueves', 'Thursday'],
    ['divendres', 'viernes', 'Friday'], ['dissabte', 'sábado', 'Saturday'], ['diumenge', 'domingo', 'Sunday']];
  const MONTHS1 = [['gener', 'enero', 'January'], ['febrer', 'febrero', 'February'], ['març', 'marzo', 'March'], ['abril', 'abril', 'April'],
    ['maig', 'mayo', 'May'], ['juny', 'junio', 'June']];
  const MONTHS2 = [['juliol', 'julio', 'July'], ['agost', 'agosto', 'August'], ['setembre', 'septiembre', 'September'], ['octubre', 'octubre', 'October'],
    ['novembre', 'noviembre', 'November'], ['desembre', 'diciembre', 'December']];
  // stage 4: seasons [article, noun, Castilian, English] and dates [day, de or d’, month, English]
  const SEASONS = [['la', 'primavera', 'la primavera', 'spring'], ['l’', 'estiu', 'el verano', 'summer'], ['la', 'tardor', 'el otoño', 'autumn'], ['l’', 'hivern', 'el invierno', 'winter']];
  const DATES = [[6, 'de', 'gener', 'January'], [23, 'd’', 'abril', 'April'], [1, 'de', 'maig', 'May'], [15, 'd’', 'agost', 'August'],
    [12, 'd’', 'octubre', 'October'], [25, 'de', 'desembre', 'December']];
  // final: [sentence, shown underneath, answer]
  const FINAL = [['Després de dilluns ve ___.', 'Tuesday', 'dimarts'], ['Després de divendres ve ___.', 'Saturday', 'dissabte'],
    ['L’últim dia de la setmana és ___.', 'Sunday', 'diumenge'], ['El dia abans de dijous és ___.', 'Wednesday', 'dimecres'],
    ['Els Reis arriben el 6 ___.', 'January', 'de gener'], ['Sant Jordi és el 23 ___.', 'April', 'd’abril'], ['Després de febrer ve ___.', 'March', 'març'],
    ['El 25 ___ és Nadal.', 'December', 'de desembre'], ['Les fulles cauen a ___.', 'autumn', 'la tardor'], ['Després de la tardor ve ___.', 'winter', 'l’hivern']];

  const WORD = {};                              // every word → [ca, es, en]
  DAYS.concat(MONTHS1, MONTHS2).forEach((x) => { WORD[x[0]] = x; });
  SEASONS.forEach(([a, n, es, en]) => { WORD[n] = [n, es, en]; });

  // ---- Atlas's tips (table of the note, unchanged), Catalan first and Castilian underneath, with the word on the screen ----
  const lowerTip = (w) => { const x = WORD[w] || [w, w, w]; return `En català els dies i els mesos van en minúscula: ${w}. En anglès, no: ${x[2]}.\nComo en castellano: ${x[1]}.`; };
  // spelling of the word itself: [right word, wrong forms, tip]
  const SPELL = [
    ['dissabte', /^disabte$/, 'Dissabte porta dues s: dis-sab-te.'],
    ['diumenge', /^diumenje$/, 'Diumenge s’escriu amb g: diumenge.'],
    ['dimecres', /^(dimercres|dimecre)$/, 'Di-me-cres: dimecres.'],
    ['divendres', /^divenres$/, 'Di-ven-dres: divendres, amb d abans de la r.'],
    ['dijous', /^dijeus$/, 'Di-jous: dijous.'],
    ['gener', /^jener$/, 'Gener s’escriu amb g: gener.'],
    ['març', /^(marc|mars)$/, 'Març acaba amb ç: març.'],
    ['maig', /^(mai|maij)$/, 'Maig acaba amb g: maig.'],
    ['juny', /^(juni|juñ)$/, 'Juny acaba amb ny: juny.'],
    ['setembre', /^(septembre|setiembre)$/, 'En català no hi ha p: setembre.\nEn castellano sí: septiembre.'],
    ['desembre', /^(decembre|dicembre)$/, 'Desembre, amb s: de-sem-bre.'],
    ['hivern', /^invern$/, 'Hivern porta h, però no sona: l’hivern.'],
    ['tardor', /^tardó$/, 'Tardor acaba amb r: tar-dor.']
  ];
  // article and word: «la tardor», «de gener», «l’hivern», «d’abril» (also «l’ hivern»); «desembre» has no article
  const splitArt = (s) => { const m = s.match(/^(la|el|de) (.+)$/) || s.match(/^(l’|d’) ?(.+)$/); return m ? [m[1], m[2]] : ['', s]; };
  // typed: what Feli wrote; answer: the right answer; ex: the exercise (in «Escriu l’article» Feli writes only the article
  // and the noun is ex.after: the tip looks at the whole thing)
  function tip(typed, answer, ex) {
    let t = String(typed).toLowerCase().replace(/'/g, '’').replace(/\s+/g, ' ').trim();
    const A = ex && ex.full ? ex.full : String(answer);
    if (ex && ex.after != null) t = join(t, ex.after);
    if (/^\d+ /.test(t) && !/^\d/.test(A)) t = t.replace(/^\d+ /, '');      // «23 d’abril» where «d’abril» is asked
    if (t === A) return null;
    const [art, noun] = splitArt(A), [tArt, tNoun] = splitArt(t);
    // l’ hivern, d’ abril: a space after the apostrophe (the tip of «L’apòstrof»)
    if (/’$/.test(art) && t === art + ' ' + noun) return `L’apòstrof enganxa les dues paraules, sense espai: ${A}.`;
    // l’primavera, l’tardor (also with a space): l’ where «la» goes, before a consonant (especialista, 2026-12-11)
    if (art === 'la' && tArt === 'l’' && tNoun === noun) {
      const x0 = WORD[noun], same = x0 && plain(x0[1]) === plain(A);
      return `${cap(noun)} comença amb consonant: ${A}.` + (same ? `\nEn castellano también: ${x0[1]}.` : '');
    }
    // Castilian instead of Catalan (also a Castilian button in «Tria»); not when the noun written is the Catalan one
    // (primavera is the same word in both: «l’primavera» is not Castilian)
    const x = WORD[noun];
    if (x && plain(x[1]) !== plain(x[0]) && (plain(t) === plain(x[1]) || (tNoun !== noun && plain(tNoun) === plain(x[1]).replace(/^(el|la) /, '')))) return `Això és castellà. En català: ${A}.`;
    // spelling of the word (hivern: also l’invern)
    for (const [w, bad, say] of SPELL) if (w === noun && (bad.test(tNoun) || bad.test(t))) return say;
    // the article of the season, de / d’ of the date
    if (tNoun === noun && tArt && tArt !== art) {
      if (art === 'l’' && (tArt === 'el' || tArt === 'la')) return `Davant de vocal o h: ${A}.`;
      if (art === 'd’' && tArt === 'de') return `Davant de vocal, de es torna d’: ${A}.`;
      if (art === 'de' && tArt === 'd’') return `${cap(noun)} comença amb consonant: ${A}.`;
    }
    if (art === 'de' && t === 'd’' + noun) return `${cap(noun)} comença amb consonant: ${A}.`;
    return null;
  }

  // ---- the wrong buttons of «Tria»: typical mistakes of the table (the Castilian form, a capital letter) ----
  // abril and octubre are the same in Castilian and have no mistake in the table but the capital: 2 buttons (decisión de desarrollo)
  const WRONG = {
    dilluns: ['lunes', 'Dilluns'], dimarts: ['martes', 'Dimarts'], dimecres: ['dimercres', 'dimecre'], dijous: ['dijeus', 'jueves'],
    divendres: ['divenres', 'viernes'], dissabte: ['disabte', 'sábado'], diumenge: ['diumenje', 'domingo'],
    gener: ['jener', 'enero'], febrer: ['febrero', 'Febrer'], 'març': ['marc', 'marzo'], abril: ['Abril'], maig: ['mai', 'maij'], juny: ['juni', 'juñ'],
    juliol: ['julio', 'Juliol'], agost: ['agosto', 'Agost'], setembre: ['septembre', 'setiembre'], octubre: ['Octubre'],
    novembre: ['noviembre', 'Novembre'], desembre: ['decembre', 'dicembre']
  };
  const optTip = (o, w) => (/^[A-Z]/.test(o) ? lowerTip(w) : tip(o, w));

  const CHIP = ['Tria la bona', 'Escriu-ho', 'Escriu-ho'], CHIP4 = ['Tria l’article', 'Escriu l’article', 'Escriu-ho'];
  // stages 1–3: a word with its Castilian and English
  function wordEx([w, es, en], lesson) {
    const gl = `<div class="tadj">${esc(es)} · ${esc(en)}</div>`, done = `<div class="tword sm">${esc(w)}</div>${gl}`, explain = `${w} = ${es} · ${en}`, id = 'w' + w;
    const prompt = `<div class="tadj big">${esc(es)} · ${esc(en)}</div>`;
    if (lesson === 0) {
      const hints = {}; WRONG[w].forEach((o) => { const h = optTip(o, w); if (h) hints[o] = h; });
      return { kind: 'choice', id, prompt, donePrompt: done, options: shuffle([w].concat(WRONG[w])), answer: w, optHints: hints, explain, chip: CHIP[0] };
    }
    if (lesson === 1) return { kind: 'write', id, prompt, donePrompt: done, answer: w, answerText: w, tips: 'cadies', explain, chip: CHIP[1] };
    return { kind: 'free', id, prompt, donePrompt: done, answer: w, full: w, typeApos: true, tips: 'cadies', explain, chip: CHIP[2] };
  }
  // «Quina està ben escrita?» · Dilluns · dilluns (only by choosing: the keyboard has no capitals)
  function lowerEx([w, es, en]) {
    return { kind: 'choice', id: 'm' + w, prompt: `<div class="tword sm">Quina està ben escrita?</div><div class="tadj">${esc(es)} · ${esc(en)}</div>`,
      donePrompt: `<div class="tword sm">${esc(w)}</div><div class="tadj">${esc(es)} · ${esc(en)}</div>`,
      options: shuffle([cap(w), w]), answer: w, optHints: { [cap(w)]: lowerTip(w) }, explain: `${w}, en minúscula`, chip: 'En minúscula' };
  }
  // stage 4: a season with its article
  function seasonEx([art, noun, es, en], lesson) {
    const full = join(art, noun), gl = `<div class="tadj">${esc(es)} · ${esc(en)}</div>`, done = `<div class="tword sm">${esc(full)}</div>${gl}`;
    const explain = `${full} = ${es} · ${en}`, id = 's' + noun;
    if (lesson === 0) {
      const hints = {}; ['la', 'l’'].forEach((o) => { if (o !== art) { const h = tip(join(o, noun), full); if (h) hints[o] = h; } });
      return { kind: 'choice', id, prompt: `<div class="tword sm">${GAP} ${esc(noun)}</div>${gl}`, donePrompt: done, options: ['la', 'l’'], answer: art, optHints: hints, explain, chip: CHIP4[0] };
    }
    if (lesson === 1) return { kind: 'free', id, prompt: `<div class="tadj big">${esc(es)} · ${esc(en)}</div>`, donePrompt: done, answer: art, after: noun, full, typeApos: true, tips: 'cadies', explain, chip: CHIP4[1] };
    return { kind: 'free', id, prompt: `<div class="tadj big">${esc(en)} · ${esc(es)}</div>`, donePrompt: done, answer: full, full, typeApos: true, tips: 'cadies', explain, chip: CHIP4[2] };
  }
  // stage 4: a date (the number is already written: Feli writes de / d’ + the month)
  function dateEx([n, art, month, en], lesson) {
    const full = join(art, month), shown = `<div class="tadj big">${n} · ${esc(en)}</div>`, done = `<div class="tword sm">${n} ${esc(full)}</div><div class="tadj">${n} · ${esc(en)}</div>`;
    const explain = `${n} ${full} = ${n} · ${en}`, id = 'd' + month;
    if (lesson === 0) {
      const hints = {}; ['de', 'd’'].forEach((o) => { if (o !== art) { const h = tip(join(o, month), full); if (h) hints[o] = h; } });
      return { kind: 'choice', id, prompt: `<div class="tword sm">${n} ${GAP} ${esc(month)}</div><div class="tadj">${n} · ${esc(en)}</div>`, donePrompt: done, options: ['de', 'd’'], answer: art, optHints: hints, explain, chip: CHIP4[0] };
    }
    if (lesson === 1) return { kind: 'free', id, prompt: shown, donePrompt: done, answer: art, before: String(n), after: month, full, typeApos: true, tips: 'cadies', explain, chip: CHIP4[1] };
    return { kind: 'free', id, prompt: shown, donePrompt: done, answer: full, alts: [`${n} ${full}`], full, typeApos: true, tips: 'cadies', explain, chip: CHIP4[2] };
  }

  // the «Quina està ben escrita?» questions use words whose own 3 buttons have no capital (no word twice with the same question)
  const noCap = (list) => shuffle(list.filter((x) => !WRONG[x[0]].some((o) => /^[A-Z]/.test(o))));
  // stage 4: 6 of the 10 in each lesson, at least 2 seasons and 2 dates, and the three lessons together show all 10
  const S4_MUST = [[[0, 1], [0, 1]], [[2, 3], [2, 3]], [[], [4, 5]]];
  function stage4(lesson) {
    const [ms, md] = S4_MUST[lesson];
    let seas = ms.map((i) => SEASONS[i]), dates = md.map((i) => DATES[i]);
    if (seas.length < 2) seas = seas.concat(shuffle(SEASONS.filter((s) => !seas.includes(s))).slice(0, 2 - seas.length));
    const rest = shuffle(SEASONS.filter((s) => !seas.includes(s)).map((s) => ['s', s]).concat(DATES.filter((d) => !dates.includes(d)).map((d) => ['d', d]))).slice(0, 6 - seas.length - dates.length);
    rest.forEach(([k, it]) => { if (k === 's') seas.push(it); else dates.push(it); });
    return seas.map((s) => seasonEx(s, lesson)).concat(dates.map((d) => dateEx(d, lesson)));
  }
  function plan(stage, lesson) {
    if (stage === 0) return shuffle(DAYS.map((x) => wordEx(x, lesson)).concat(lesson === 0 ? [lowerEx(noCap(DAYS)[0])] : []));
    if (stage === 1) return shuffle(MONTHS1.map((x) => wordEx(x, lesson)).concat(lesson === 0 ? noCap(MONTHS1).slice(0, 2).map(lowerEx) : []));
    if (stage === 2) {                          // 6 months + 2 of stage 2 (note)
      const back = shuffle(MONTHS1).slice(0, 2).map((x) => wordEx(x, lesson));
      return shuffle(MONTHS2.map((x) => wordEx(x, lesson)).concat(back, lesson === 0 ? [lowerEx(noCap(MONTHS2)[0])] : []));
    }
    // stage 4: 6 + 2 words of the stages before; those are written on their own (in «Tria» with their 3 buttons)
    const back = shuffle(DAYS.concat(MONTHS1, MONTHS2)).slice(0, 2).map((x) => wordEx(x, lesson === 0 ? 0 : 2));
    return shuffle(stage4(lesson).concat(back));
  }
  function finalEx([s, shown, answer]) {
    const n = (s.match(/(\d+) ___/) || [])[1];
    return { kind: 'free', id: 'f' + answer, prompt: `<div class="tsent">${esc(s).replace('___', GAP)}</div><div class="tadj">(${esc(shown)})</div>`,
      donePrompt: `<div class="tsent">${esc(s).replace('___', `<b class="vp">${esc(answer)}</b>`)}</div><div class="tadj">(${esc(shown)})</div>`,
      answer, alts: n ? [`${n} ${answer}`] : [], full: answer, typeApos: true, tips: 'cadies', explain: s.replace('___', answer), chip: 'Frases' };
  }
  const L13 = { lessons: ['Tria', 'Escriu', 'Escriu-ho'], chip: CHIP,
    lessonDesc: ['Mira i tria la que està ben escrita', 'Escriu-la en català: una casella per a cada lletra', 'Escriu-la sencera, sense caselles. En minúscula!'] };
  const L4 = { lessons: ['Tria', 'Escriu l’article', 'Escriu-ho'], chip: CHIP4,
    lessonDesc: ['Tria la o l’, de o d’', 'Escriu només la, l’, de o d’. L’apòstrof el poses tu!', 'Escriu l’estació amb l’article, o de / d’ i el mes'] };
  const DIES = {
    id: 'ca-dies', lang: 'ca', title: 'Dies, mesos i estacions', sub: 'dilluns · març · d’abril', color: '#C2410C',
    stages: [{ label: 'Els dies' }, { label: 'De gener a juny' }, { label: 'De juliol a desembre' }, { label: 'Estacions i dates' }],
    lessons: L13.lessons, lessonDesc: L13.lessonDesc, chip: CHIP,
    stageLessons: [L13, L13, L13, L4],
    plan,
    final() { return shuffle(FINAL).map(finalEx); },
    finalName: 'Frases',
    finalDesc: '10 frases. Escriu el que falta, en minúscula. L’Atlas té 5 ossos per a tot el repte.'
  };

  window.LEVEL_TIPS = Object.assign(window.LEVEL_TIPS || {}, { cadies: tip });
  window.LEVELS.ca.push(DIES);                  // level 4 of the Catalan map, after «L’apòstrof»
  window.CADIES_TEST = { DAYS, MONTHS1, MONTHS2, SEASONS, DATES, FINAL, WRONG, tip, lowerTip, plan, final: DIES.final, stage4 };   // for automated tests
})();
