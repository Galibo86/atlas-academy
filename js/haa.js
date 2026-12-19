// Atlas Academy — Castellano · «ha o a · -aba o -ía» (ficha D-20261214-ha-a-aba, nota C-20261214-02 del especialista educativo,
// contenido sin cambios). Stages 1–3: ha (ha comido) or a (va a jugar) in a sentence: Elige (ha · a) → Escribe
// (short free line, the words after the gap already written). Stage 4: the verb in the past, -aba with b / -ía without b:
// Escribe with a small cheat sheet → without it. Never boxes: they would tell a from ha. Final «Mezcla»: 10 new sentences.
(function () {
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
  const GAP = '<span class="gapw">___</span>';

  // ---- content of the note, unchanged ----
  // ha / a: [sentence, answer, type, what comes after the gap in the hint]
  // types: part (-ado/-ido) · irr (hecho, visto…) · inf (a jugar) · lugar · persona · hora · juego
  const S1 = [['Mi hermana ___ comido pizza.', 'ha', 'part', 'comido'], ['Vamos ___ la playa.', 'a', 'lugar', 'la playa'],
    ['Lucas ___ ganado la carrera.', 'ha', 'part', 'ganado'], ['Le doy un regalo ___ mi madre.', 'a', 'persona', 'mi madre'],
    ['El perro ___ ladrado toda la noche.', 'ha', 'part', 'ladrado'], ['Mañana voy ___ casa de Pol.', 'a', 'lugar', 'casa de Pol'],
    ['¿Quién ___ cerrado la ventana?', 'ha', 'part', 'cerrado'], ['Subimos ___ la montaña.', 'a', 'lugar', 'la montaña']];
  // stage 2, in pairs (one after the other in Elige)
  const S2 = [[['Pol va ___ jugar al fútbol.', 'a', 'inf', 'jugar'], ['Pol ___ jugado al fútbol.', 'ha', 'part', 'jugado']],
    [['Voy ___ comer macarrones.', 'a', 'inf', 'comer'], ['Mi padre ___ cocinado macarrones.', 'ha', 'part', 'cocinado']],
    [['Empieza ___ llover.', 'a', 'inf', 'llover'], ['Hoy ___ llovido mucho.', 'ha', 'part', 'llovido']],
    [['Aprendo ___ nadar.', 'a', 'inf', 'nadar'], ['Mi hermano ___ aprendido a nadar.', 'ha', 'part', 'aprendido']]];
  const S3 = [['El gato ___ roto el jarrón.', 'ha', 'irr', 'roto'], ['La profe ___ escrito en la pizarra.', 'ha', 'irr', 'escrito'],
    ['¿Alguien ___ visto mi goma?', 'ha', 'irr', 'visto'], ['Mi abuelo ___ hecho un pastel.', 'ha', 'irr', 'hecho'],
    ['¿Qué te ___ dicho Laia?', 'ha', 'irr', 'dicho'], ['Mi madre ___ vuelto del trabajo.', 'ha', 'irr', 'vuelto'],
    ['Juego ___ las cartas con mi tía.', 'a', 'juego', 'las cartas'], ['El tren sale ___ las cinco.', 'a', 'hora', 'las cinco']];
  // -aba / -ía: [sentence, infinitive, answer, who (as it is in the sentence; null: nobody is named), the words that say it is the past]
  const S4 = [['De pequeño, siempre ___ (jugar) en el parque.', 'jugar', 'jugaba', null, 'de pequeño'],
    ['Antes, mi abuela siempre ___ (cantar) en la cocina.', 'cantar', 'cantaba', 'mi abuela', 'antes'],
    ['En mi antiguo cole, los niños ___ (saltar) a la comba cada día.', 'saltar', 'saltaban', 'los niños', 'en mi antiguo cole'],
    ['Cuando éramos pequeños, Pol y yo ___ (nadar) en el mar cada verano.', 'nadar', 'nadábamos', 'Pol y yo', 'cuando éramos pequeños'],
    ['Antes, en invierno, siempre ___ (llover) mucho.', 'llover', 'llovía', null, 'antes'],
    ['Antes, mi perro siempre ___ (dormir) en el sofá.', 'dormir', 'dormía', 'mi perro', 'antes'],
    ['De pequeña, Laia siempre ___ (escribir) cuentos.', 'escribir', 'escribía', 'Laia', 'de pequeña'],
    ['De pequeño, yo siempre ___ (comer) muchas fresas.', 'comer', 'comía', 'yo', 'de pequeño']];
  const FINAL_A = [['Mi tía ___ venido a verme.', 'ha', 'part', 'venido'], ['Vamos ___ jugar al escondite.', 'a', 'inf', 'jugar'],
    ['¿Quién ___ puesto la mesa?', 'ha', 'irr', 'puesto'], ['Mañana voy ___ la piscina.', 'a', 'lugar', 'la piscina'],
    ['Laia ___ terminado los deberes.', 'ha', 'part', 'terminado'], ['Empiezo ___ entender las fracciones.', 'a', 'inf', 'entender']];
  const FINAL_V = [['De pequeña, mi madre ___ (bailar) ballet cada sábado.', 'bailar', 'bailaba', 'mi madre', 'de pequeña'],
    ['Antes, los gatos siempre ___ (jugar) con la lana.', 'jugar', 'jugaban', 'los gatos', 'antes'],
    ['De pequeño, mi hermano siempre ___ (leer) cómics.', 'leer', 'leía', 'mi hermano', 'de pequeño'],
    ['Cuando yo era pequeño, mis primos ___ (vivir) en Madrid.', 'vivir', 'vivían', 'mis primos', 'cuando yo era pequeño']];

  // ---- verb forms, only to know which mistake it is (with jugé, dormió, leió, as a child may write them) ----
  const PRES = { jugar: 'juego juegas juega jugamos jugáis juegan', llover: 'llueve llueven', dormir: 'duermo duermes duerme dormimos dormís duermen', leer: 'leo lees lee leemos leéis leen' };
  const PRET = { jugar: 'jugué jugaste jugó jugamos jugasteis jugaron jugé', llover: 'llovió llovieron', dormir: 'dormí dormiste durmió dormimos dormisteis durmieron dormió dormieron', leer: 'leí leíste leyó leímos leísteis leyeron leió leieron' };
  const REG = { ar: ['o as a amos áis an', 'é aste ó amos asteis aron'], er: ['o es e emos éis en', 'í iste ió imos isteis ieron'], ir: ['o es e imos ís en', 'í iste ió imos isteis ieron'] };
  const forms = (inf, k) => { const own = (k ? PRET : PRES)[inf]; return own ? own.split(' ') : REG[inf.slice(-2)][k].split(' ').map((e) => inf.slice(0, -2) + e); };
  const bare = (s) => s.replace(/[áà]/g, 'a').replace(/[éè]/g, 'e').replace(/[íìï]/g, 'i').replace(/[óò]/g, 'o').replace(/[úù]/g, 'u');
  const SYL = { 'llovía': 'llo-ví-a', 'dormía': 'dor-mí-a', 'escribía': 'es-cri-bí-a', 'comía': 'co-mí-a', 'leía': 'le-í-a', 'vivían': 'vi-ví-an' };
  const pastPart = (inf) => inf.slice(0, -2) + (/ar$/.test(inf) ? 'ado' : 'ido');

  // ---- Atlas's hints (table of the note, unchanged, with the words of the sentence) ----
  function tipHaA(t, x) {
    const w = x.w;
    if (x.answer === 'ha') {
      if (['ah', 'há', 'hà'].includes(t)) return '«Ha» se escribe h + a, sin tilde.';
      if (!['a', 'á', 'à'].includes(t)) return null;
      if (w === 'llovido') return 'Delante de «llovido» va «ha», del verbo haber, con h: ha llovido, como ha comido.';   // llover has no plural (especialista, 2026-12-19)
      return x.type === 'irr' ? `«${cap(w)}» es como «comido»: dice lo que ya ha pasado. Va con «ha», con h.`
        : `Delante de «${w}» va «ha», del verbo haber, con h. Prueba: en plural cambia, «han ${w}».`;
    }
    if (t === 'á' || t === 'à') return '«A» se escribe sola, sin tilde.';
    if (!['ha', 'ah', 'há', 'hà'].includes(t)) return null;
    const A = `«A ${w}»`;
    if (x.type === 'inf') return `Detrás viene «${w}», no «${pastPart(w)}». Delante de «${w}» va «a», sin h: ${x.verb} a ${w}.`;
    if (x.type === 'lugar') return `${A} dice adónde. En plural no cambia: vamos a ${w}, van a ${w}. Es «a», sin h.`;
    const what = { persona: 'a quién', hora: 'a qué hora', juego: 'a qué juego' }[x.type];
    return `${A} dice ${what}. Detrás no hay «comido» ni «jugado»: es «a», sin h.`;
  }
  function tipVerb(t, x) {
    const inf = x.inf, stem = inf.slice(0, -2), ar = /ar$/.test(inf), b = bare(t), right = x.answer;
    const end = (list) => list.some((e) => b === stem + e), who = ['', 's', 'mos', 'is', 'n'];
    if (ar && end(who.map((e) => 'ava' + e))) return `Las terminaciones -aba, -abas, -ábamos, -aban van siempre con b: ${right}.`;
    if (!ar && end(who.map((e) => 'iba' + e).concat(who.map((e) => 'eba' + e)))) return `Los verbos en -er e -ir hacen -ía, sin b: ${right}.`;
    if (b === bare(right) && right !== bare(right)) {
      return ar ? '«Nadábamos» es esdrújula (na-dá-ba-mos): lleva tilde.' : `La í se oye fuerte y va separada de la a: ${SYL[right]}. Lleva tilde.`;
    }
    if (b !== bare(right) && end(who.map((e) => (ar ? 'aba' : 'ia') + e))) {
      if (x.who) return `¿Quién lo hacía? ${cap(x.who)} → ${right}.`;
      return inf === 'jugar' ? `¿Quién lo hacía? Uno solo, «de pequeño» → ${right}.` : null;   // llover has nobody: the usual red letters
    }
    // present and past by their accents first (nado · nadó), then without them
    const has = (k, f) => forms(inf, k).some((x) => f(x) === f(t)), same = (x) => x, pres = has(0, same), pret = !pres && has(1, same);
    if (pres || (!pret && has(0, bare))) return `Dice «${x.cue}»: es lo que pasaba, no lo que pasa ahora. ${cap(t)} → ${right}.`;
    if (pret || has(1, bare)) return `Dice «${x.cue}»: algo que pasaba muchas veces. Es «${right}».`;
    if (t === inf) return `Escríbelo en pasado: lo que pasaba antes. ${cap(inf)} → ${right}.`;
    return null;
  }
  function tip(typed, answer, ex) {
    const t = String(typed).toLowerCase().replace(/\s+/g, ' ').trim();
    if (!ex || !ex.haa || t === ex.haa.answer) return null;
    return ex.haa.inf ? tipVerb(t, ex.haa) : tipHaA(t, ex.haa);
  }

  // ---- exercises ----
  const shown = (s, what) => esc(s).replace('___', what).replace(/\((\w+)\)/, '<span class="inf">($1)</span>');
  const whole = (s, w) => s.replace('___', w).replace(/ \(\w+\)/, '');
  const base = (s, w) => ({ id: 'ha-' + s, answer: w, sent: whole(s, w), explain: whole(s, w), tips: 'haa',
    prompt: `<div class="tsent">${shown(s, GAP)}</div>`, donePrompt: `<div class="tsent">${esc(whole(s, '___')).replace('___', `<b class="vp">${esc(w)}</b>`)}</div>` });
  function haEx([s, w, type, after], choose, chip) {
    const haa = { answer: w, type, w: after, verb: s.split(' ___')[0].split(' ').pop().toLowerCase() }, e = Object.assign(base(s, w), { haa, chip });
    if (choose) { const o = w === 'a' ? 'ha' : 'a'; return Object.assign(e, { kind: 'choice', options: ['ha', 'a'], optHints: { [o]: tipHaA(o, haa) } }); }
    // answerText: «ha comido», not a bare «ha», when the bones run out · wipe: the line is always rubbed out whole (ah → a would be the answer)
    return Object.assign(e, { kind: 'free', after, answerText: `${w} ${after}`, wipeAll: true });
  }
  const SHEET = '<div class="tadj chul1">hablar → habl<b>aba</b> · correr, abrir → corr<b>ía</b>, abr<b>ía</b></div>';
  function verbEx([s, inf, w, who, cue], sheet, chip) {
    const e = Object.assign(base(s, w), { kind: 'free', haa: { answer: w, inf, who, cue }, chip });
    if (sheet) e.prompt += SHEET;
    return e;
  }
  const CH = ['¿ha o a?', 'Escribe ha o a'], CV = 'Escribe el verbo';
  function plan(stage, lesson) {
    if (stage === 3) return shuffle(S4).map((x) => verbEx(x, lesson === 0, CV));
    // stage 2, Elige: each pair one after the other, to see the difference (either one first); Escribe, all at random
    const list = stage !== 1 ? shuffle(stage === 0 ? S1 : S3) : lesson === 0 ? shuffle(S2).map((p) => shuffle(p)).flat() : shuffle(S2.flat());
    return list.map((x) => haEx(x, lesson === 0, CH[lesson]));
  }
  const LH = { lessons: ['Elige', 'Escribe'], chip: CH, lessonDesc: ['Lee la frase y elige: ¿ha o a?', 'Lee la frase y escribe ha o a'] };
  const LV = { lessons: ['Con chuleta', 'Escribe'], chip: [CV, CV], lessonDesc: ['Escribe el verbo en pasado. La chuleta te ayuda', 'Escribe el verbo en pasado, ahora sin chuleta'] };
  const HAA = {
    id: 'haa', lang: 'es', title: 'ha o a · -aba o -ía', sub: 'ha comido · va a jugar · jugaba', color: '#9C36B5',
    stages: [{ label: 'ha o a' }, { label: 'va a jugar · ha jugado' }, { label: 'hecho, escrito, visto' }, { label: '-aba o -ía' }],
    lessons: LH.lessons, lessonDesc: LH.lessonDesc, chip: CH, stageLessons: [LH, LH, LH, LV],
    plan,
    final() { return shuffle(FINAL_A.map((x) => haEx(x, false, 'Mezcla')).concat(FINAL_V.map((x) => verbEx(x, false, 'Mezcla')))); },
    finalName: 'Mezcla',
    finalDesc: '10 frases nuevas: escribe lo que falta. Atlas tiene 5 huesos para todo el reto.'
  };

  window.LEVEL_TIPS = Object.assign(window.LEVEL_TIPS || {}, { haa: tip });
  // on the Spanish map, right after «c, qu, z · g, gu, gü»
  const es = window.LEVELS.es, at = es.findIndex((l) => l.id === 'cqz');
  es.splice(at >= 0 ? at + 1 : es.length, 0, HAA);
  window.HAA_TEST = { S1, S2, S3, S4, FINAL_A, FINAL_V, tip, plan, final: HAA.final };   // for automated tests
})();
