// Atlas Academy — Castellano · «Ayer, ahora y mañana» (ficha D-20261219-ayer-ahora-manana, nota C-20261219-07 del especialista
// educativo, contenido sin cambios). The verb and its accent: canté, canto, cantaré. Stage 1: the name of the verb (pinto → pintar).
// Stages 2–4 and final: a sentence with a gap and the infinitive; Feli writes only the verb, always in a free line and with 5 bones
// for every word (boxes or bones would tell the tense). Elige (buttons) → Escribe con ayuda (small cheat sheet) → Escribe.
(function () {
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
  const bare = (s) => s.replace(/[áàä]/g, 'a').replace(/[éèë]/g, 'e').replace(/[íìï]/g, 'i').replace(/[óòö]/g, 'o').replace(/[úùü]/g, 'u');   // the ñ stays
  const GAP = '<span class="gapw">___</span>';

  // ---- content of the note, unchanged ----
  // stage 1: form → infinitive, and the two wrong buttons of the ficha
  const S1 = [['pinto', 'pintar', 'pintando', 'pintó'], ['cantáis', 'cantar', 'cantando', 'canto'], ['ayudan', 'ayudar', 'ayudando', 'ayudó'], ['saltas', 'saltar', 'saltando', 'saltó'],
    ['bebes', 'beber', 'bebiendo', 'bebí'], ['corremos', 'correr', 'corriendo', 'corrí'], ['lee', 'leer', 'leyendo', 'leí'], ['subo', 'subir', 'subiendo', 'subí'],
    ['escriben', 'escribir', 'escribiendo', 'escribió'], ['abre', 'abrir', 'abriendo', 'abrió']];
  // sentences: [sentence, infinitive, person (0 yo · 1 tú · 2 él, ella · 3 nosotros · 4 ellos), answer, the wrong buttons]
  const S2A = [['Ayer yo ___ en la cama.', 'saltar', 0, 'salté', ['saltó', 'salto']], ['Ayer yo ___ paella.', 'comer', 0, 'comí', ['comió', 'como']],
    ['Ayer yo ___ la ventana.', 'abrir', 0, 'abrí', ['abrió', 'abro']], ['Ayer el abuelo ___ una canción.', 'cantar', 2, 'cantó', ['canté', 'canto']],
    ['Ayer Atlas ___ por la playa.', 'correr', 2, 'corrió', ['corrí', 'corro']]];
  const S2B = [['Ayer yo ___ un barco.', 'pintar', 0, 'pinté', ['pintó', 'pinto']], ['Ayer yo ___ en la fiesta.', 'bailar', 0, 'bailé', ['bailó', 'bailo']],
    ['Ayer mi equipo ___ el partido.', 'ganar', 2, 'ganó', ['gané', 'gano']], ['Ayer Marta ___ una pera.', 'comer', 2, 'comió', ['comí', 'como']],
    ['Ayer mamá ___ una carta.', 'escribir', 2, 'escribió', ['escribí', 'escribo']]];
  const S3A = [['Mañana yo ___ un cuento.', 'leer', 0, 'leeré', ['leerá', 'leí']], ['Mañana tú ___ la carrera.', 'ganar', 1, 'ganarás', ['ganará', 'ganaste']],
    ['Mañana Atlas ___ con la pelota.', 'jugar', 2, 'jugará', ['jugaré', 'jugó']], ['Mañana nosotros ___ en la piscina.', 'nadar', 3, 'nadaremos', ['nadarán', 'nadé']],
    ['Mañana mis amigos ___ en tren.', 'viajar', 4, 'viajarán', ['viajará', 'viajaron']]];
  const S3B = [['Mañana yo ___ en casa de mi primo.', 'dormir', 0, 'dormiré', ['dormirá', 'dormí']], ['Mañana tú ___ una carta.', 'escribir', 1, 'escribirás', ['escribirá', 'escribiste']],
    ['Mañana papá ___ pescado.', 'cocinar', 2, 'cocinará', ['cocinaré', 'cocinó']], ['Mañana nosotros ___ pizza.', 'comer', 3, 'comeremos', ['comerán', 'comí']],
    ['Mañana mis abuelos ___ una película.', 'ver', 4, 'verán', ['verá', 'veremos']]];
  // stage 4, five pairs [the one of group A, the one of group B]; the two buttons are always the same and in the same order
  const S4 = [[['Ahora yo ___ a la comba.', 'saltar', 0, 'salto'], ['Ayer Atlas ___ la valla.', 'saltar', 2, 'saltó']],
    [['Ayer Marta ___ en el coro.', 'cantar', 2, 'cantó'], ['Ahora yo ___ en el coro.', 'cantar', 0, 'canto']],
    [['Ahora yo ___ con mi hermana.', 'bailar', 0, 'bailo'], ['Ayer el abuelo ___ con la abuela.', 'bailar', 2, 'bailó']],
    [['Ayer papá ___ la puerta.', 'pintar', 2, 'pintó'], ['Ahora yo ___ una casa.', 'pintar', 0, 'pinto']],
    [['Ayer Leo ___ la carrera.', 'ganar', 2, 'ganó'], ['Ahora yo ___ la partida.', 'ganar', 0, 'gano']]];
  const FINAL = [['Ayer yo ___ a mamá.', 'ayudar', 0, 'ayudé'], ['Ayer yo ___ leche.', 'beber', 0, 'bebí'], ['Ayer mi prima ___ en el teatro.', 'bailar', 2, 'bailó'],
    ['Ayer Leo ___ el regalo.', 'abrir', 2, 'abrió'], ['Ahora yo ___ una manzana.', 'comer', 0, 'como'], ['Ahora Atlas ___ en el sofá.', 'saltar', 2, 'salta'],
    ['Ahora los niños ___ en el patio.', 'correr', 4, 'corren'], ['Mañana yo ___ un cohete.', 'pintar', 0, 'pintaré'], ['Mañana nosotros ___ en el parque.', 'correr', 3, 'correremos'],
    ['Mañana mis primos ___ en el coro.', 'cantar', 4, 'cantarán']];

  // ---- verb forms (five persons, without vosotros), only to know which mistake it is ----
  const END = {
    pres: { ar: 'o as a amos an', er: 'o es e emos en', ir: 'o es e imos en' },
    past: { ar: 'é aste ó amos aron', er: 'í iste ió imos ieron', ir: 'í iste ió imos ieron' },
    imp: { ar: 'aba abas aba ábamos aban', er: 'ía ías ía íamos ían', ir: 'ía ías ía íamos ían' }
  };
  const OWN = {
    pres: { dormir: 'duermo duermes duerme dormimos duermen', jugar: 'juego juegas juega jugamos juegan', ver: 'veo ves ve vemos ven' },
    past: { leer: 'leí leíste leyó leímos leyeron', dormir: 'dormí dormiste durmió dormimos durmieron', jugar: 'jugué jugaste jugó jugamos jugaron', ver: 'vi viste vio vimos vieron' },
    imp: { ver: 'veía veías veía veíamos veían' }
  };
  function forms(inf, tense) {
    if (tense === 'fut') return ['é', 'ás', 'á', 'emos', 'án'].map((e) => inf + e);
    const own = OWN[tense][inf]; if (own) return own.split(' ');
    return END[tense][inf.slice(-2)].split(' ').map((e) => inf.slice(0, -2) + e);
  }
  const GER = { leer: 'leyendo', dormir: 'durmiendo', ver: 'viendo' }, PART = { escribir: 'escrito', abrir: 'abierto', ver: 'visto', leer: 'leído' };
  const gerund = (inf) => GER[inf] || inf.slice(0, -2) + (/ar$/.test(inf) ? 'ando' : 'iendo');
  const part = (inf) => PART[inf] || inf.slice(0, -2) + (/ar$/.test(inf) ? 'ado' : 'ido');
  const IR = ['voy', 'vas', 'va', 'vamos', 'van'], ESTAR = ['estoy', 'estás', 'está', 'estamos', 'están'], HABER = ['he', 'has', 'ha', 'hemos', 'han'];
  const goingTo = (inf) => IR.map((v) => `${v} a ${inf}`), doing = (inf) => ESTAR.map((v) => `${v} ${gerund(inf)}`), done = (inf) => HABER.map((v) => `${v} ${part(inf)}`);
  const RIGHT = { ayer: 'past', ahora: 'pres', 'mañana': 'fut' };        // the tense of each sentence

  // ---- right answers that are not the one of the sentence: no bone lost (table of the ficha, rows 5, 6, 7 and 7 bis) ----
  function nearOf(x) {
    const near = {}, w = x.w, put = (f, say) => { if (f !== w) near[f] = say; };
    if (x.when === 'ayer') put(forms(x.inf, 'imp')[x.p], `También se puede decir. Aquí lo hizo y terminó: ${w}.`);
    if (x.when === 'mañana') [forms(x.inf, 'pres')[x.p], goingTo(x.inf)[x.p]].forEach((f) => put(f, `También se dice. Escríbelo en futuro y en una palabra: ${w}.`));
    if (x.when === 'ahora') {
      put(doing(x.inf)[x.p], `También se dice. Escríbelo en una palabra: ${w}.`);
      [forms(x.inf, 'fut')[x.p], goingTo(x.inf)[x.p]].forEach((f) => put(f, `También se dice, para dentro de un momento. Aquí ya lo está haciendo: ${w}.`));
    }
    return near;
  }

  // ---- Atlas's tips (table of the note) in the order of the ficha, which was tried with 1,188 wrong answers ----
  const ONE_R = /^cor(?!r)/;
  function tipVerb(t, x) {
    const w = x.w, inf = x.inf, b = bare(t), B = bare(w), right = RIGHT[x.when];
    if (b === B) {                                                     // 1–3: only the accent is wrong
      if (B !== w) return `Se dice fuerte al final y acaba en ${/s$/.test(w) ? 's' : /n$/.test(w) ? 'n' : 'vocal'}: lleva tilde. ${cap(w)}.`;
      if (/emos$/.test(w) && x.when === 'mañana') return `La fuerza está en -re-, no al final: ${w}, sin tilde.`;
      if (x.when === 'ahora' && x.p === 0 && /ar$/.test(inf) && t === forms(inf, 'past')[2]) return `${cap(t)} es de ayer y de otra persona. Ahora yo: ${w}.`;
      return null;
    }
    if (t === inf) return `${cap(inf)} es el nombre del verbo. ¿Quién lo hace y cuándo?`;
    if (x.when === 'ayer') { const i = forms(inf, 'imp')[x.p]; if (t !== i && b === bare(i)) return `${cap(i)} lleva tilde. Y aquí lo hizo y terminó: ${w}.`; }   // comia
    if (x.when === 'ahora' && b === bare(doing(inf)[x.p])) return null;   // esta saltando: right person and time, only the accent is missing
    // 8 and 9: another person, or another time. With the accents first (canto: I, now), then without them (comio: he)
    const who = [forms(inf, right)].concat(x.when === 'ayer' ? [forms(inf, 'imp')] : x.when === 'mañana' ? [forms(inf, 'pres'), goingTo(inf)] : [doing(inf)]).map((l) => l.filter((_, i) => i !== x.p)).flat();
    const all = ['pres', 'past', 'imp', 'fut'].map((k) => forms(inf, k)).concat(goingTo(inf), doing(inf), done(inf)).flat();
    for (const f of [(s) => s, bare]) {
      const is = (list) => list.some((s) => f(s) === f(t));
      if (is(who)) return `Mira quién lo hace: ${x.who} → ${w}.`;
      if (is(all)) return `Mira cuándo pasa: ${x.when} → ${w}.`;
    }
    const any = (s) => s === inf || all.some((y) => bare(y) === bare(s));
    if (inf === 'correr' && ONE_R.test(t) && any(t.replace(ONE_R, 'corr'))) return 'Correr lleva rr en medio.';
    if (inf === 'leer' && /^ler/.test(t) && any(t.replace(/^ler/, 'leer'))) return `Leer lleva dos e: ${w}.`;
    if (/v/.test(t) && /b/.test(B) && b.length === B.length && Array.from(b).every((c, i) => c === B[i] || (c === 'v' && B[i] === 'b'))) return `${cap(inf)} se escribe con b.`;
    return null;
  }
  function tipName(t, inf) {                                           // stage 1
    if (inf === 'correr' && ONE_R.test(t)) return 'Correr lleva rr en medio.';
    const e = bare(t).slice(-2);
    if (!['ar', 'er', 'ir'].includes(e)) return `El nombre del verbo acaba en -ar, -er o -ir: ${inf}.`;
    return e !== inf.slice(-2) || t === 'leyer' ? `Di: «me gusta…». Me gusta ${inf}.` : null;
  }
  function tip(typed, answer, ex) {
    const t = String(typed).toLowerCase().normalize('NFC').replace(/\s+/g, ' ').trim();
    if (!ex || !ex.ayer || t === ex.answer) return null;
    return ex.ayer.name ? tipName(t, ex.answer) : tipVerb(t, ex.ayer);
  }

  // ---- exercises ----
  const red = (w) => `<b class="vp">${esc(w)}</b>`;
  function make(e, options) {                                          // with buttons, or the free line
    Object.assign(e, { tips: 'ayer', answerText: e.answer });
    if (!options) return Object.assign(e, { kind: 'free', bones: 5 });   // 5 for every word: they must not tell if it is long or short
    const optHints = {};
    options.forEach((w) => { if (w !== e.answer) { const h = tip(w, e.answer, e); if (h) optHints[w] = h; } });
    return Object.assign(e, { kind: 'choice', options, optHints });
  }
  function nameEx([f, inf, a, b], choose) {
    const line = (w) => `<div class="tsent hob">${esc(f)} → ${w}</div>`;
    return make({ id: 'ay1-' + f, answer: inf, ayer: { name: true }, explain: `${f} → ${inf}`, prompt: line(GAP), donePrompt: line(red(inf)) }, choose ? shuffle([inf, a, b]) : null);
  }
  const SHEET = { 1: 'yo habl<b>é</b>, ella habl<b>ó</b> · yo viv<b>í</b>, ella viv<b>ió</b>',
    2: 'yo hablar<b>é</b>, tú hablar<b>ás</b>, ella hablar<b>á</b>,<br>nosotros hablar<b>emos</b>, ellos hablar<b>án</b>' };
  // mode: 'choose' · 'sheet' (the cheat sheet under the sentence) · nothing
  function sentEx([s, inf, p, w, wrong], mode, stage) {
    const [, when, who] = /^(\S+) (.+) ___/.exec(s), x = { inf, p, who, when: when.toLowerCase(), w };
    const e = { id: 'ay-' + s, answer: w, ayer: x, near: nearOf(x), explain: s.replace('___', w),
      prompt: `<div class="tsent">${esc(s).replace('___', GAP)} <span class="inf">(${esc(inf)})</span></div>${mode === 'sheet' ? `<div class="tadj chul1">${SHEET[stage]}</div>` : ''}`,
      donePrompt: `<div class="tsent">${esc(s).replace('___', red(w))}</div>` };
    const pair = stage === 3 && [forms(inf, 'pres')[0], forms(inf, 'past')[2]];   // salto · saltó, always in this order
    return make(e, mode === 'choose' ? pair || shuffle([w].concat(wrong)) : null);
  }
  function plan(stage, lesson) {
    if (stage === 0) return shuffle(S1).map((x) => nameEx(x, lesson === 0));
    if (stage < 3) {
      const A = stage === 1 ? S2A : S3A, B = stage === 1 ? S2B : S3B;
      const list = lesson === 0 ? A.concat(B) : lesson === 1 ? A : B.concat(shuffle(A).slice(0, 3));
      return shuffle(list).map((x) => sentEx(x, ['choose', 'sheet'][lesson], stage));
    }
    if (lesson === 0) return shuffle(S4).map((p) => shuffle(p)).flat().map((x) => sentEx(x, 'choose', 3));   // each pair one after the other
    const A = S4.map((p) => p[0]), B = S4.map((p) => p[1]);
    if (lesson === 1) return shuffle(A).map((x) => sentEx(x, '', 3));
    const list = B.concat(shuffle(A).slice(0, 3)); let out;             // never the two of a pair together
    do out = shuffle(list); while (out.some((x, i) => i && x[1] === out[i - 1][1]));
    return out.map((x) => sentEx(x, '', 3));
  }
  // the card before the first exercise of «Elige», stages 2 and 3
  const RULE = { 1: ['Ayer', ['yo habl<b>é</b>, ella habl<b>ó</b>', 'yo viv<b>í</b>, ella viv<b>ió</b>']],
    2: ['Mañana', ['yo hablar<b>é</b>, tú hablar<b>ás</b>, ella hablar<b>á</b>', 'nosotros hablar<b>emos</b>, ellos hablar<b>án</b>']] };
  const rule = (stage, lesson) => (lesson === 0 && RULE[stage] ? `<div class="mmrule ayrule"><div><b>${RULE[stage][0]}</b>${RULE[stage][1].map((l) => `<span>${l}</span>`).join('')}</div></div>` : '');

  const L = (lessons, chip, lessonDesc) => ({ lessons, chip, lessonDesc });
  const CV = 'Escribe el verbo', CE = 'Elige el verbo', CN = 'El nombre del verbo';
  const STAGE_L = [
    L(['Elige', 'Escribe'], [CN, CN], ['¿Cómo se llama el verbo? Elige', 'Escribe el nombre del verbo']),
    L(['Elige', 'Escribe con ayuda', 'Escribe'], [CE, CV, CV], ['¿Quién lo hizo ayer? Elige el verbo', 'Escribe el verbo. La chuleta te ayuda', 'Escribe el verbo, ahora sin chuleta']),
    L(['Elige', 'Escribe con ayuda', 'Escribe'], [CE, CV, CV], ['¿Quién lo hará mañana? Elige el verbo', 'Escribe el verbo. La chuleta te ayuda', 'Escribe el verbo, ahora sin chuleta']),
    L(['Elige', 'Escribe', 'Escribe más'], [CE, CV, CV], ['¿Ahora o ayer? Mira bien la tilde', '¿Ahora o ayer? Escribe el verbo', 'Más frases: ¿ahora o ayer?'])
  ];
  const AYER = {
    id: 'ayer', lang: 'es', title: 'Ayer, ahora y mañana', sub: 'canté · canto · cantaré', color: '#0B7285',
    stages: [{ label: 'El nombre del verbo' }, { label: 'Ayer' }, { label: 'Mañana' }, { label: 'Una tilde lo cambia todo' }],
    lessons: STAGE_L[1].lessons, lessonDesc: STAGE_L[1].lessonDesc, chip: STAGE_L[1].chip, stageLessons: STAGE_L,
    plan, rule, ruleSay: '¡Primero, mira esto!',
    final() { return shuffle(FINAL).map((x) => Object.assign(sentEx(x, '', 4), { chip: CV })); },
    finalName: 'Ayer, ahora y mañana',
    finalDesc: '10 frases: mira quién lo hace y cuándo. Atlas tiene 5 huesos para todo el reto.'
  };

  window.LEVEL_TIPS = Object.assign(window.LEVEL_TIPS || {}, { ayer: tip });
  const es = window.LEVELS.es, at = es.findIndex((l) => l.id === 'comoes');   // the last one of the Spanish map, behind «¿Cómo es?»
  es.splice(at >= 0 ? at + 1 : es.length, 0, AYER);
  window.AYER_TEST = { S1, S2A, S2B, S3A, S3B, S4, FINAL, forms, tip, nearOf, plan, final: AYER.final };   // for automated tests
})();
