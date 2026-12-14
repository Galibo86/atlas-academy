// Atlas Academy — French (Français): five vocabulary levels. Uses the same topic engine as
// comparatives and hiato. The clue is the word in Spanish (and English underneath).
(function () {
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const PER_LESSON = 8;                       // a lesson never has more than 8 words
  const BONUS = 2;                            // from stage 2: 2 words from earlier stages at the end

  // [french, spanish, english, extra] — extra: 'n' = show a digit, '#hex' = show a colour
  const GREET = [
    [['bonjour', 'hola · buenos días', 'hello'], ['salut', '¡hola! (con amigos)', 'hi'], ['au revoir', 'adiós', 'goodbye'], ['merci', 'gracias', 'thank you'], ['s’il te plaît', 'por favor', 'please']],
    [['comment ça va ?', '¿qué tal?', 'how are you?'], ['ça va bien', 'estoy bien', 'I’m fine'], ['bonsoir', 'buenas tardes · buenas noches', 'good evening'], ['à bientôt', 'hasta pronto', 'see you soon'], ['bonne nuit', 'buenas noches (al dormir)', 'good night']],
    [['je m’appelle', 'me llamo', 'my name is'], ['comment tu t’appelles ?', '¿cómo te llamas?', 'what’s your name?'], ['j’ai huit ans', 'tengo ocho años', 'I’m eight'], ['quel âge as-tu ?', '¿cuántos años tienes?', 'how old are you?'], ['enchanté', 'encantado', 'nice to meet you']]
  ];
  const NUMW = { 0: 'zéro', 1: 'un', 2: 'deux', 3: 'trois', 4: 'quatre', 5: 'cinq', 6: 'six', 7: 'sept', 8: 'huit', 9: 'neuf', 10: 'dix', 11: 'onze', 12: 'douze', 13: 'treize', 14: 'quatorze', 15: 'quinze', 16: 'seize', 17: 'dix-sept', 18: 'dix-huit', 19: 'dix-neuf', 20: 'vingt', 30: 'trente', 40: 'quarante', 50: 'cinquante' };
  const numFr = (n) => NUMW[n] || (() => { const t = Math.floor(n / 10) * 10, u = n % 10; return NUMW[t] + (u === 1 ? ' et un' : '-' + NUMW[u]); })();
  const nums = (list) => list.map((n) => [numFr(n), String(n), String(n), 'n']);
  const NUMCOL = [
    nums([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10]),
    nums([11, 12, 13, 14, 15, 16, 17, 18, 19, 20]),
    nums([21, 22, 23, 24, 25, 26, 27, 28, 29, 30]),
    nums([31, 32, 35, 38, 40, 41, 44, 47, 49, 50]),
    [['rouge', 'rojo', 'red', '#E5484D'], ['bleu', 'azul', 'blue', '#2F6FED'], ['vert', 'verde', 'green', '#22A86B'], ['jaune', 'amarillo', 'yellow', '#FFC83D'], ['noir', 'negro', 'black', '#1B2A4A'],
     ['blanc', 'blanco', 'white', '#FFFFFF'], ['rose', 'rosa', 'pink', '#F472B6'], ['orange', 'naranja', 'orange', '#FF9F1C'], ['gris', 'gris', 'grey', '#9CA3AF'], ['marron', 'marrón', 'brown', '#8B5A2B']]
  ];
  const AROUND = [
    [['la mère', 'la madre', 'mother'], ['le père', 'el padre', 'father'], ['le frère', 'el hermano', 'brother'], ['la sœur', 'la hermana', 'sister'], ['le bébé', 'el bebé', 'baby'], ['la grand-mère', 'la abuela', 'grandmother'], ['le grand-père', 'el abuelo', 'grandfather']],
    [['le chien', 'el perro', 'dog'], ['le chat', 'el gato', 'cat'], ['l’oiseau', 'el pájaro', 'bird'], ['le poisson', 'el pez', 'fish'], ['le lapin', 'el conejo', 'rabbit'], ['le cheval', 'el caballo', 'horse'], ['la souris', 'el ratón', 'mouse'], ['la vache', 'la vaca', 'cow']],
    [['l’école', 'el colegio', 'school'], ['le crayon', 'el lápiz', 'pencil'], ['le stylo', 'el bolígrafo', 'pen'], ['la gomme', 'la goma', 'rubber'], ['la règle', 'la regla', 'ruler'], ['le livre', 'el libro', 'book'], ['le cahier', 'el cuaderno', 'exercise book'], ['la trousse', 'el estuche', 'pencil case']],
    [['le pantalon', 'el pantalón', 'trousers'], ['la robe', 'el vestido', 'dress'], ['la jupe', 'la falda', 'skirt'], ['le pull', 'el jersey', 'jumper'], ['la chemise', 'la camisa', 'shirt'], ['les chaussures', 'los zapatos', 'shoes'], ['le chapeau', 'el sombrero', 'hat'], ['les chaussettes', 'los calcetines', 'socks']]
  ];
  const TIME = [
    [['lundi', 'lunes', 'Monday'], ['mardi', 'martes', 'Tuesday'], ['mercredi', 'miércoles', 'Wednesday'], ['jeudi', 'jueves', 'Thursday'], ['vendredi', 'viernes', 'Friday'], ['samedi', 'sábado', 'Saturday'], ['dimanche', 'domingo', 'Sunday']],
    [['janvier', 'enero', 'January'], ['février', 'febrero', 'February'], ['mars', 'marzo', 'March'], ['avril', 'abril', 'April'], ['mai', 'mayo', 'May'], ['juin', 'junio', 'June'],
     ['juillet', 'julio', 'July'], ['août', 'agosto', 'August'], ['septembre', 'septiembre', 'September'], ['octobre', 'octubre', 'October'], ['novembre', 'noviembre', 'November'], ['décembre', 'diciembre', 'December']],
    [['le printemps', 'la primavera', 'spring'], ['l’été', 'el verano', 'summer'], ['l’automne', 'el otoño', 'autumn'], ['l’hiver', 'el invierno', 'winter'], ['il fait beau', 'hace buen tiempo', 'it’s sunny'], ['il pleut', 'llueve', 'it’s raining'], ['il neige', 'nieva', 'it’s snowing'], ['il fait froid', 'hace frío', 'it’s cold']],
    [['je me lève', 'me levanto', 'I get up'], ['je mange', 'como', 'I eat'], ['je bois', 'bebo', 'I drink'], ['je joue', 'juego', 'I play'], ['je lis', 'leo', 'I read'], ['je dors', 'duermo', 'I sleep'], ['je vais à l’école', 'voy al cole', 'I go to school'], ['je me lave', 'me lavo', 'I wash']]
  ];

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
  const write = (it, chip) => ({ kind: 'write', id: it[0], prompt: clue(it), answer: rows(it[0]), answerText: it[0], explain: `${it[1]} → ${it[0]}`, chip });
  // 3 options in stage 1; 4 from stage 2, so with 3 bones he can't get it right just by ruling out
  function choose(it, pool, n) {
    const others = shuffle(pool.filter((x) => x[0] !== it[0])).slice(0, n - 1).map((x) => x[0]);
    return { kind: 'choice', id: it[0], prompt: clue(it), options: shuffle([it[0], ...others]), answer: it[0], explain: `${it[1]} → ${it[0]}` };
  }

  // D-20261212-ayudas-frances (specialist, point 6): two long phrases of «Salutations» stay to recognise and to write
  // in «Écris» (with the helps), but not from memory: not in «Sans aide», in the Bonus of other stages or in the final
  const NOT_MEMO = ['comment tu t’appelles ?', 'quel âge as-tu ?'];
  const memo = (it) => !NOT_MEMO.includes(it[0]);

  // Same order as the numbers: meet (choose) → write → write without help, and a Bonus from stage 2
  function make(id, title, sub, color, labels, data) {
    return {
      id, lang: 'fr', title, sub, color,
      stages: data.map((items, i) => ({ label: labels[i], items })),
      lessons: ['Découvre', 'Écris', 'Sans aide'],
      lessonDesc: ['Choisis le bon mot en français', 'Écris le mot en français', 'Écris de mémoire, mélangé avec les étapes d’avant'],
      chip: ['Choisis le mot', 'Écris le mot', 'Écris de mémoire'],
      plan(stage, lesson) {
        const items = shuffle(lesson === 2 ? data[stage].filter(memo) : data[stage]).slice(0, PER_LESSON);
        let ex = lesson === 0 ? items.map((it) => choose(it, data[stage], stage === 0 ? 3 : 4)) : items.map((it) => write(it));
        if (lesson === 2 && stage > 0) ex = shuffle(ex.slice(0, PER_LESSON - 2).concat(shuffle(data.slice(0, stage).flat().filter(memo)).slice(0, 2).map((it) => write(it))));
        if (stage > 0) ex = ex.concat(shuffle(data.slice(0, stage).flat().filter(memo)).slice(0, BONUS).map((it) => write(it, 'Bonus · révision')));
        return ex;
      },
      final() { return shuffle(data.flat().filter(memo)).slice(0, 10).map((it) => write(it, 'Étape finale')); },
      finalDesc: '10 mots de toutes les étapes. Atlas a 5 os pour tout le défi.'
    };
  }

  // ---------------------------------------------------------------------------------------------------------------
  // Level 5 «J’aime, je n’aime pas» (ficha D-20261209-fr-j-aime, note C-20261209-03, specialist's OK 2026-12-10).
  // Content copied from the note. New here: in stage 4 the apostrophe (j’, n’) is a box Feli fills (key ’), its
  // «Sans aide» and its phrases in the final are free writing (one line, space and ’), the final has at least 3
  // phrases of stage 4, and Atlas has hints for the typical mistakes (table of the note).
  const JAIME = [
    [['le ballon', 'la pelota', 'ball'], ['la poupée', 'la muñeca', 'doll'], ['le vélo', 'la bici', 'bike'], ['la peluche', 'el peluche', 'cuddly toy'],
     ['le robot', 'el robot', 'robot'], ['le jeu vidéo', 'el videojuego', 'video game'], ['la trottinette', 'el patinete', 'scooter'], ['le puzzle', 'el puzle', 'jigsaw']],
    [['la pomme', 'la manzana', 'apple'], ['le pain', 'el pan', 'bread'], ['le fromage', 'el queso', 'cheese'], ['le lait', 'la leche', 'milk'],
     ['l’eau', 'el agua', 'water'], ['la glace', 'el helado', 'ice cream'], ['les frites', 'las patatas fritas', 'chips'], ['le gâteau', 'el pastel', 'cake']],
    [['le bus', 'el autobús', 'bus'], ['la voiture', 'el coche', 'car'], ['le train', 'el tren', 'train'], ['l’avion', 'el avión', 'plane'],
     ['le bateau', 'el barco', 'boat'], ['le métro', 'el metro', 'underground'], ['la moto', 'la moto', 'motorbike'], ['le tram', 'el tranvía', 'tram']],
    [['j’aime', 'me gusta', 'I like'], ['je n’aime pas', 'no me gusta', 'I don’t like'], ['j’adore', 'me encanta', 'I love'], ['je déteste', 'odio', 'I hate'],
     ['j’aime la pizza', 'me gusta la pizza', 'I like pizza'], ['je n’aime pas le lait', 'no me gusta la leche', 'I don’t like milk'],
     ['j’adore les frites', 'me encantan las patatas fritas', 'I love chips'], ['je déteste le fromage', 'odio el queso', 'I hate cheese']],
    [['en bus', 'en autobús', 'by bus'], ['en voiture', 'en coche', 'by car'], ['en train', 'en tren', 'by train'], ['en métro', 'en metro', 'by underground'],
     ['en avion', 'en avión', 'by plane'], ['à pied', 'a pie / andando', 'on foot'], ['je prends le bus', 'cojo el autobús', 'I take the bus'], ['je vais à l’école', 'voy al cole', 'I go to school']]
  ];
  const LIKES = JAIME[3].map((x) => x[0]);
  const isLike = (it) => LIKES.includes(it[0]);
  const ES_JA = {}; JAIME.flat().forEach((x) => { ES_JA[x[0]] = x[1]; });

  // Atlas's hints (table of the note, unchanged, plus «je ne aime pas» from the specialist), French first and Spanish
  // underneath. typed = what Feli wrote (boxes or free line), answer = the right word or phrase. Otherwise null.
  function jTip(typed, answer) {
    const t = String(typed).toLowerCase().replace(/'/g, '’').replace(/\s+/g, ' ').trim(), a = String(answer);
    if (t === a) return null;
    const has = (re) => re.test(t);
    // 1 · elision and negation (stage 4)
    if (/aime|adore/.test(a) && has(/\bne ?aime/)) return 'Ne + aime → n’aime : je n’aime pas.\nDelante de vocal, ne también pierde la e.';
    if (/n’aime pas/.test(a) && has(/aime/) && (!has(/n’aime/) || !has(/\bpas\b/))) return 'Ne… pas : deux morceaux. Je n’aime pas.\nLa negación va en dos trozos.';
    const jv = a.match(/^j’(aime|adore)/);   // the verb on the screen: «Je + adore → j’adore.» (specialist, 2026-12-10)
    if (jv && has(/^je ?(aime|adore)/)) return `Je + ${jv[1]} → j’${jv[1]}.\nDelante de vocal, je pierde la e y pone apóstrofo.`;
    if (/déteste/.test(a) && has(/detest/)) return 'Déteste : é, avec l’accent.';
    // 2 · the article after aimer: «j’aime pizza»
    const m = a.match(/^(j’aime|je n’aime pas|j’adore|je déteste) (les|le|la) (.+)$/);
    if (m && has(new RegExp(' ' + m[3] + '$')) && !has(new RegExp('\\b(le|la|les|l’) ?' + m[3] + '$'))) return `En français, on garde l’article : ${a}.\nComo en castellano: ${ES_JA[a] || a}.`;
    // 3 · gender and l’
    if (/la voiture/.test(a) && has(/le voiture/)) return 'Voiture, c’est la : la voiture.\nCoche es masculino; voiture, femenino.';
    if (/le lait/.test(a) && has(/la lait/)) return 'Lait, c’est le : le lait.\nLeche es femenino; lait, masculino.';
    const fem = a.match(/la (glace|peluche)/);
    if (fem && has(new RegExp('le ' + fem[1]))) return `C’est la : la ${fem[1]}.\nEn francés es femenino.`;
    if (/l’(eau|avion)/.test(a) && has(/\b(le|la) ?(eau|avion)/)) return 'Devant une voyelle : l’eau, l’avion.\nDelante de vocal: l’.';
    if (/les frites/.test(a) && has(/\b(la|le) frites/)) return 'Plusieurs frites → les frites.';
    // 4 · spelling
    if (/gâteau/.test(a) && has(/gateau/)) return 'Gâteau : â avec un petit chapeau.\nLleva acento circunflejo.';
    if (/bateau/.test(a) && has(/bâteau/)) return 'Bateau : pas d’accent. (Le gâteau, lui, en a un.)';
    const acc = a.match(/poupée|métro|vidéo/);
    if (acc && has(new RegExp(acc[0].replace('é', 'e')))) return `${acc[0].charAt(0).toUpperCase() + acc[0].slice(1)} : é.`;
    if (/trottinette/.test(a) && !has(/trottinette/)) return 'Trottinette : tt au début, tt à la fin.';
    if (/pomme/.test(a) && has(/\bpome\b/)) return 'Pomme : deux m.';
    if (/fromage/.test(a) && has(/fromaje/)) return 'Fromage : avec un g.';
    // 5 · en / à
    if ((a === 'à pied' && has(/^en /)) || (/^en /.test(a) && has(/^[àa] /))) return 'Dans le bus, la voiture, le train → en. Avec les pieds → à pied.\nSi vas dentro: en. Andando: à pied.';
    return null;
  }
  window.LEVEL_TIPS = Object.assign(window.LEVEL_TIPS || {}, { frj: jTip });

  // stage 4 phrases: the ’ is a box Feli fills; free = one free line (Sans aide of stage 4 and the final)
  const jWrite = (it, chip, free) => (free
    ? { kind: 'free', id: it[0], prompt: clue(it), answer: it[0], answerText: it[0], explain: `${it[1]} → ${it[0]}`, chip, tips: 'frj', typeApos: true }
    : Object.assign(write(it, chip), { tips: 'frj' }, isLike(it) ? { typeApos: true } : {}));
  const jaime = {
    id: 'fr-jaime', lang: 'fr', title: 'J’aime, je n’aime pas', sub: 'le ballon · la glace · à pied', color: '#E5484D',
    stages: JAIME.map((items, i) => ({ label: ['les jouets', 'à table', 'les transports', 'j’aime…', 'je vais à l’école…'][i], items })),
    lessons: ['Découvre', 'Écris', 'Sans aide'],
    lessonDesc: ['Choisis le bon mot en français', 'Écris le mot en français', 'Écris de mémoire, mélangé avec les étapes d’avant'],
    chip: ['Choisis le mot', 'Écris le mot', 'Écris de mémoire'],
    plan(stage, lesson) {
      const items = shuffle(JAIME[stage]).slice(0, PER_LESSON), freeHere = lesson === 2 && stage === 3;
      let ex = lesson === 0 ? items.map((it) => choose(it, JAIME[stage], stage === 0 ? 3 : 4)) : items.map((it) => jWrite(it, null, freeHere));
      if (lesson === 2 && stage > 0) ex = shuffle(ex.slice(0, PER_LESSON - 2).concat(shuffle(JAIME.slice(0, stage).flat()).slice(0, 2).map((it) => jWrite(it))));
      if (stage > 0) ex = ex.concat(shuffle(JAIME.slice(0, stage).flat()).slice(0, BONUS).map((it) => jWrite(it, 'Bonus · révision')));
      return ex;
    },
    final() {
      const likes = shuffle(JAIME[3]).slice(0, 3);
      const rest = shuffle(JAIME.flat().filter((it) => !likes.includes(it))).slice(0, 7);
      return shuffle(likes.concat(rest)).map((it) => jWrite(it, 'Étape finale', isLike(it)));
    },
    finalDesc: '10 mots et phrases de toutes les étapes. Atlas a 5 os pour tout le défi.'
  };

  window.LEVELS.fr = [
    make('fr-greet', 'Bonjour ! Salutations', 'bonjour · je m’appelle', '#2F6FED', ['bonjour, merci…', 'comment ça va ?', 'je m’appelle…'], GREET),
    make('fr-numcol', 'Nombres 0–50 et couleurs', 'un, deux… rouge', '#22A86B', ['0 – 10', '11 – 20', '21 – 30', '31 – 50', 'couleurs'], NUMCOL),
    make('fr-around', 'Ma famille et mon école', 'la mère · le chien · le crayon', '#FF9F1C', ['la famille', 'les animaux', 'l’école', 'les vêtements'], AROUND),
    make('fr-time', 'Le temps et ma journée', 'lundi · l’été · je mange', '#8B5CF6', ['les jours', 'les mois', 'saisons et météo', 'ma journée'], TIME),
    jaime
  ];
})();
