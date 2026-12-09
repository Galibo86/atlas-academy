// Atlas Academy — Català · Nombres fins a 100 (ficha D-20261208-nombres-100-ca, nota C-20261208-02 de l'especialista
// educativo, contenido sin cambios). Same engine as «Numbers to 1000»: Tria (choose) → Escriu amb ajuda (one box per
// letter, Feli types the guionet) → Escriu-ho (free line with guionet, space and rub out). Everything in Catalan.
(function () {
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

  // ---- content of the note, unchanged ----
  const TENS = { 20: 'vint', 30: 'trenta', 40: 'quaranta', 50: 'cinquanta', 60: 'seixanta', 70: 'setanta', 80: 'vuitanta', 90: 'noranta', 100: 'cent' };
  const UNITS = ['', 'u', 'dos', 'tres', 'quatre', 'cinc', 'sis', 'set', 'vuit', 'nou'];
  const word = (n) => { if (TENS[n]) return TENS[n]; const d = TENS[n - (n % 10)], u = UNITS[n % 10]; return d === 'vint' ? `vint-i-${u}` : `${d}-${u}`; };
  const CA100 = [
    [20, 30, 40, 50, 60, 70, 80, 90, 100],
    [21, 22, 23, 24, 25, 26, 27, 28, 29],
    [31, 32, 35, 38, 41, 43, 46, 49, 52, 54, 57, 59],
    [61, 64, 67, 72, 75, 78, 83, 86, 88, 91, 95, 99]
  ];
  const N_OF = {};                             // words → number
  CA100.forEach((row) => row.forEach((n) => { N_OF[word(n)] = n; }));
  // the 1 in the tens: «vint-i-u» is taught (and is the only one in «Tria»); «vint-i-un» is also right (note)
  const alts = (w) => (/-u$/.test(w) ? [w + 'n'] : []);

  // ---- Atlas's tips (table of the note, unchanged), with the number on the screen as the example ----
  const TIP = {
    qu: 'En català és amb qu: quaranta, cinquanta.',
    ix: 'Seixanta s’escriu amb ix: sei-xan-ta.',
    vuit: 'Vuit + anta: vuitanta.',
    nor: 'En català, el 90 és noranta.',
    quatre: 'Quatre: qu-a-t-r-e.'
  };
  function tipKey(s, a) {
    if (/quaranta/.test(a) && /cuaranta|cuarenta/.test(s)) return 'qu';
    if (/cinquanta/.test(a) && /cincuanta|cincuenta/.test(s)) return 'qu';
    if (/seixanta/.test(a) && /sesanta|sesenta|xixanta|seixenta|sexanta/.test(s)) return 'ix';
    if (/vuitanta/.test(a) && /vuitenta|ochanta|ochenta/.test(s)) return 'vuit';
    if (/noranta/.test(a) && /noventa|nouanta/.test(s)) return 'nor';
    if (/quatre/.test(a) && /quatra|cuatre|cuatro/.test(s)) return 'quatre';
    if (!/^vint/.test(a) && /-/.test(a) && /(^|[a-z])[- ]i[- ]/.test(s)) return 'i';   // trenta-i-dos, quaranta i cinc
    if (/^vint-i-/.test(a)) {
      const flat = s.replace(/[- ]/g, '').replace(/ó/g, 'o');
      if (flat === a.replace(/-/g, '') && !/ /.test(s) && s !== a) return 'two';   // vintidós, vint-idos
    }
    if (/-/.test(a) && s.replace(/[- ]/g, '') === a.replace(/-/g, '') && s !== a) return 'hyphen';   // trenta dos, trentados, vint i dos
    if (s.length === a.length) {                // «Escriu amb ajuda»: something else in a guionet box
      for (let i = 0; i < a.length; i++) if (a[i] === '-' && s[i] !== '-') return 'hyphen';
    }
    return null;
  }
  function tip(typed, answer) {
    const s = String(typed).toLowerCase().replace(/\s+/g, ' ').trim(), a = String(answer);
    if (s === a || alts(a).includes(s)) return null;
    const k = tipKey(s, a);
    if (!k) return null;
    const n = N_OF[a];
    if (k === 'i') return `Només el vint porta \u2011i\u2011: vint-i-${UNITS[n % 10]}, però ${a}.`;   // non-breaking hyphens: «-i-» never split in the bubble
    if (k === 'two') return `${a[0].toUpperCase() + a.slice(1)} porta dos guionets: ${a}.`;
    if (k === 'hyphen') return `Les desenes i les unitats van amb guionet: ${a}.`;
    return TIP[k];
  }

  // ---- the wrong options of «Tria»: only the typical mistakes of the table ----
  // 20, 30, 70 and 100 have none in the table: they get their Castilian form (decisión de desarrollo, Hilo de la ficha)
  const SPELL = [['quaranta', ['cuaranta']], ['cinquanta', ['cincuanta']], ['seixanta', ['sesanta', 'xixanta', 'seixenta']],
    ['vuitanta', ['vuitenta', 'ochanta']], ['noranta', ['noventa', 'nouanta']]];
  const CAST = { 20: ['veinte'], 30: ['treinta'], 70: ['setenta'], 100: ['cien'] };
  function wrongOf(n) {
    const w = word(n), out = new Set(), add = (x) => { if (x && x !== w) out.add(x); };
    if (TENS[n]) {
      (CAST[n] || []).forEach(add);
      SPELL.forEach(([ok, bad]) => { if (w === ok) bad.forEach(add); });
      return Array.from(out);
    }
    add(w.replace(/-/g, ' '));                  // no guionet
    if (/^vint-i-/.test(w)) { add(w.replace(/-/g, '')); add(w.replace(/-i-/, '-i')); }   // vintidos, vint-idos
    else { add(w.replace('-', '-i-')); add(w.replace('-', '')); }                        // trenta-i-dos, trentados
    SPELL.forEach(([ok, bad]) => { if (w.indexOf(ok) === 0) bad.forEach((b) => add(w.replace(ok, b))); });
    if (/quatre$/.test(w)) { add(w.replace(/quatre$/, 'quatra')); add(w.replace(/quatre$/, 'cuatre')); }
    return Array.from(out);
  }

  const PER_LESSON = 8;
  const CHIP = ['Tria la bona', 'Escriu-lo en lletres', 'Escriu-lo en lletres'];
  function ex(n, lesson) {
    const w = word(n), digit = `<div class="tsent"><b class="cnum big">${n}</b></div>`, explain = `${n} = ${w}`, chip = CHIP[lesson];   // own chip: the final is «Escriu-ho» too
    if (lesson === 0) {
      const wrong = shuffle(wrongOf(n)).slice(0, 3), tips = {};
      wrong.forEach((o) => { const t = tip(o, w); if (t) tips[o] = t; });
      return { kind: 'choice', id: 'c' + n, prompt: digit, options: shuffle([w].concat(wrong)), answer: w, optHints: tips, explain, chip };
    }
    if (lesson === 1) return { kind: 'write', id: 'c' + n, prompt: digit, answer: w, answerText: w, typeHyphen: true, tips: 'ca100', explain, chip };
    return { kind: 'free', id: 'c' + n, prompt: digit, answer: w, alts: alts(w), tips: 'ca100', explain, chip };
  }
  // Final: 10 from stages 2–4, at least 2 of the twenties and 1 each of quaranta/cinquanta, seixanta, vuitanta and noranta
  function finalNums() {
    const pick = (list, k) => shuffle(list).slice(0, k), dec = (a, b) => CA100[2].concat(CA100[3]).filter((n) => n > a && n < b);
    const must = pick(CA100[1], 2).concat(pick(dec(40, 60), 1), pick(dec(60, 70), 1), pick(dec(80, 90), 1), pick(dec(90, 100), 1));
    const rest = shuffle(CA100.slice(1).flat().filter((n) => !must.includes(n))).slice(0, 10 - must.length);
    return shuffle(must.concat(rest));
  }
  const NOMBRES100 = {
    id: 'nombres100', lang: 'ca', title: 'Nombres fins a 100', sub: 'vint-i-dos · quaranta-cinc', color: '#7048E8',
    stages: [{ label: 'Les desenes' }, { label: 'Del 21 al 29' }, { label: 'Del 31 al 59' }, { label: 'Del 61 al 99' }],
    lessons: ['Tria', 'Escriu amb ajuda', 'Escriu-ho'],
    lessonDesc: ['Mira el número i tria com s’escriu', 'Escriu-lo en lletres: una casella per a cada lletra. El guionet el poses tu!', 'Escriu el número sencer en lletres, amb el guionet i l’espai'],
    chip: CHIP,
    plan(stage, lesson) { return shuffle(CA100[stage]).slice(0, PER_LESSON).map((n) => ex(n, lesson)); },
    final() { return finalNums().map((n) => ex(n, 2)); },
    finalDesc: '10 números a l’atzar de les etapes 2–4. Escriu-los en lletres. L’Atlas té 5 ossos per a tot el repte.'
  };

  window.LEVEL_TIPS = Object.assign(window.LEVEL_TIPS || {}, { ca100: tip });
  window.LEVELS.ca.push(NOMBRES100);           // level 2 of the Catalan map, after «Nivell 1 · Nombres» (1–20)
  window.CA100_TEST = { CA100, word, tip, wrongOf, finalNums, alts };   // for automated tests
})();
