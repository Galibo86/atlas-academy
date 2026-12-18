// Atlas Academy — Català · Quina hora és? (ficha D-20261213-hora-ca, nota C-20261213-02 de l'especialista educativo,
// contenido sin cambios). The time with quarts (IEC): «les tres en punt», «un quart / dos quarts / tres quarts de quatre»,
// feminine hours («la una», «les dues»), «d’una», «d’onze», and the verb («és un quart», «són dos quarts»).
// Engine of the Catalan topic levels: Tria (3 buttons) → Completa (the part with the trap, free line, the rest in grey)
// → Escriu-ho (the whole expression, free line). Final: 10 sentences with a gap and the clock, 5 bones.
// New: an analogue clock drawn in SVG (no assets), the hour hand where it really is (3:45 → almost on the 4).
(function () {
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const GAP = '<span class="gapw">___</span>';
  const cap = (w) => w.charAt(0).toUpperCase() + w.slice(1);

  // ---- hours and expressions (IEC: the quarts count towards the next hour; «la una» never with an apostrophe) ----
  const NAME = ['', 'una', 'dues', 'tres', 'quatre', 'cinc', 'sis', 'set', 'vuit', 'nou', 'deu', 'onze', 'dotze'];
  const next = (h) => (h % 12) + 1;
  const art = (h) => (h === 1 ? 'la una' : 'les ' + NAME[h]);                          // la una, les dues
  const deH = (h) => (h === 1 || h === 11 ? 'd’' + NAME[h] : 'de ' + NAME[h]);         // d’una, d’onze, de quatre
  const Q = { 15: 'un quart', 30: 'dos quarts', 45: 'tres quarts' };
  // the expression for h:m (m = 0, 15, 30, 45), with «en punt»
  const expr = (h, m) => (m === 0 ? art(h) + ' en punt' : Q[m] + ' ' + deH(next(h)));
  // the same with the hour of before (the typical mistake: «dos quarts de tres» for 3:30), written right in all the rest
  const exprBefore = (h, m) => Q[m] + ' ' + deH(h);
  const verb = (h, m) => ((m === 0 && h === 1) || m === 15 ? 'és' : 'són');            // la una, un quart → és; les…, dos/tres quarts → són
  const sentence = (h, m) => verb(h, m) + ' ' + expr(h, m);
  const show = (s) => cap(s) + '.';                                                     // «És un quart d’una.»
  const digital = (h, m) => `${h}:${m < 10 ? '0' + m : m}`;                             // 12-hour: 3:15, never 15:15
  // the «sistema de rellotge» (IEC: valid; accepted, never taught): les tres i quart, les tres i mitja, les quatre menys quart
  const clockForm = (h, m) => (m === 15 ? art(h) + ' i quart' : m === 30 ? art(h) + ' i mitja' : m === 45 ? art(next(h)) + ' menys quart' : null);
  const clockVerb = (h, m) => { const f = clockForm(h, m); return f && (/^la una/.test(f) ? 'és ' : 'són ') + f; };

  // ---- content of the note, unchanged: [hour, minutes] ----
  const S1 = [[1, 0], [2, 0], [3, 0], [5, 0], [7, 0], [9, 0], [11, 0], [12, 0]];
  const S2 = [[1, 30], [2, 30], [3, 30], [4, 30], [6, 30], [7, 30], [8, 30], [9, 30]];
  const S3 = [[2, 15], [3, 15], [5, 15], [8, 15], [1, 45], [4, 45], [6, 45], [11, 45]];
  const S4 = [[1, 0], [12, 15], [12, 30], [12, 45], [10, 15], [10, 30], [10, 45], [11, 0]];
  // final: [sentence, hour, minutes] (Feli writes what goes in the gap, without the «a», already in the sentence)
  const FINAL = [['Em llevo a ___.', 7, 30], ['Esmorzo a ___.', 7, 45], ['Entro a l’escola a ___.', 9, 0], ['Sortim al pati a ___.', 10, 30],
    ['Dinem a ___.', 12, 45], ['Surto de l’escola a ___.', 4, 30], ['L’Atlas surt a passejar a ___.', 5, 15], ['Fem els deures a ___.', 6, 0],
    ['Sopem a ___.', 8, 15], ['A ___ me’n vaig a dormir.', 9, 30]];

  // ---- the clock: round, white, thick black outline, numbers 1–12, short thick hour hand (blue), long thin minute hand (red) ----
  function clock(h, m, size) {
    const s = size || 200, c = 110, ang = (deg) => (deg - 90) * Math.PI / 180;
    const pt = (deg, r) => [Math.round((c + r * Math.cos(ang(deg))) * 10) / 10, Math.round((c + r * Math.sin(ang(deg))) * 10) / 10];
    let g = `<circle cx="${c}" cy="${c}" r="100" fill="#fff" stroke="#1B2540" stroke-width="8"/>`;
    for (let i = 0; i < 60; i++) { if (i % 5) { const [x1, y1] = pt(i * 6, 90), [x2, y2] = pt(i * 6, 94); g += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#B8C2D9" stroke-width="2"/>`; } }
    for (let n = 1; n <= 12; n++) { const [x, y] = pt(n * 30, 74); g += `<text x="${x}" y="${y}" text-anchor="middle" dominant-baseline="central" font-family="'Baloo 2',sans-serif" font-weight="800" font-size="26" fill="#1B2540">${n}</text>`; }
    const hd = ((h % 12) + m / 60) * 30, md = m * 6, [hx, hy] = pt(hd, 50), [mx, my] = pt(md, 82);
    g += `<line x1="${c}" y1="${c}" x2="${hx}" y2="${hy}" stroke="#2F6FED" stroke-width="11" stroke-linecap="round"/>`;
    g += `<line x1="${c}" y1="${c}" x2="${mx}" y2="${my}" stroke="#E5484D" stroke-width="6" stroke-linecap="round"/>`;
    g += `<circle cx="${c}" cy="${c}" r="8" fill="#1B2540"/>`;
    return `<svg class="hclock" viewBox="0 0 220 220" width="${s}" height="${s}" role="img" aria-label="${digital(h, m)}">${g}</svg>`;
  }
  // the clock with the 12-hour digital time underneath (stages 1–4; in the final, only the clock: especialista, 2026-12-14)
  // with the keyboard on the screen (Completa, Escriu-ho, final) the clock is smaller and the digital time goes beside it
  const face = (h, m, dig, size) => `<div class="hface${size ? ' side' : ''}">${clock(h, m, size)}${dig ? `<div class="hdig">${digital(h, m)}</div>` : ''}</div>`;
  const SMALL = 156;

  // ---- Atlas's tips (table of the note, unchanged), with the hour of the screen ----
  const norm = (s) => String(s).toLowerCase().replace(/'/g, '’').replace(/\s+/g, ' ').replace(/\.$/, '').trim();
  // «Ja han passat les tres: anem cap a les quatre.» — with «la una» the verb and the article change (especialista, 2026-12-14, a)
  const passed = (h) => (h === 1 ? 'Ja ha passat la una' : 'Ja han passat ' + art(h));
  const towards = (h) => 'anem cap a ' + art(h);
  // typed: what Feli wrote; answer: the right answer; ex: the exercise (ex.time = [h, m]; in «Completa» ex.before / ex.after
  // are already written: the tip looks at the whole thing)
  function tip(typed, answer, ex) {
    const [h, m] = (ex && ex.time) || [0, 0];
    let t = norm(typed);
    if (ex && ex.before) t = norm(ex.before + ' ' + t);
    if (ex && ex.after) t = norm(t + ' ' + ex.after);
    const A = norm(ex && ex.full ? ex.full : answer), withVerb = /^(és|són) /.test(A);
    if (t === A) return null;
    const qx = m ? expr(h, m) : art(h) + ' en punt', rest = A.replace(/^(és|són) /, '');
    const tv = (t.match(/^(és|es|són|son) /) || [])[1], tr = t.replace(/^(és|es|són|son) /, '');
    // Castilian instead of Catalan: «las tres y media», «les tres i cuart», «en punto»
    if (/\b(las|y|media|cuarto|punto|menos)\b/.test(t) || / i cuart\b/.test(t)) return `En català: ${qx}.`;
    // the hour of before: «dos quarts de tres» for 3:30 (also with the verb)
    // (B-20261214-01) also when written «de una» / «de onze»: the mistake is the hour, not the apostrophe
    if (m && (tr === exprBefore(h, m) || tr.replace(/\bde (una|onze)\b/, 'd’$1') === exprBefore(h, m))) return `Els quarts compten cap a l’hora que ve. ${passed(h)}: ${towards(next(h))}. ${show(qx)}`;
    if (/\bl’ ?una\b/.test(t)) return 'Davant de l’hora, la no s’apostrofa: la una.';
    if (/\bles una\b|\bla un\b/.test(t)) return 'Només n’hi ha una, i és femenina: la una.';
    if (/\b(les|de) dos\b/.test(t)) return 'Les hores són femenines: les dues, de dues.';
    const ms = t.match(/^(?:són )?els (\S+)/); if (ms && NAME.indexOf(ms[1]) > 1) return `Les hores són femenines: les ${ms[1]}.`;
    const ap = t.match(/\bd’ (una|onze)\b/); if (ap) return `L’apòstrof enganxa les dues paraules, sense espai: d’${ap[1]}.`;
    if (/\bde (una|onze)\b/.test(t)) return 'Davant de vocal, de fa d’: d’una, d’onze.';
    // stage 4: the verb
    if (withVerb && tv && norm(tv.replace(/^es$/, 'és').replace(/^son$/, 'són')) !== A.split(' ')[0]) {
      if (/^un quart/.test(rest)) return `Un quart és un de sol: és ${rest}.`;
      if (/^la una/.test(rest)) return 'La una és una de sola: és la una.';
      if (/^(dos|tres) quarts/.test(rest)) return `${cap(rest.split(' ')[0])} quarts són més d’un: són ${rest}.`;
      if (/^les /.test(rest)) return `${cap(rest.replace(/ en punt$/, ''))}: són ${rest.replace(/ en punt$/, '')}.`;
    }
    // the right verb without its accent (retoque del especialista, 2026-12-15)
    if (withVerb && tv === 'son' && 'són ' + tr === A) return 'Són, del verb ser, porta accent: són.';
    // the wrong number of quarts (retoque del especialista, 2026-12-14): reading the clock, not the trap of the level
    const qn = tr.match(/^(un quart|dos quarts|tres quarts)\b/);
    if (m && qn && qn[1] !== Q[m]) return 'Mira la busca llarga: al 3 és un quart; al 6, dos quarts; al 9, tres quarts.';
    if (/\b(tres|dos) quart\b/.test(t)) return 'N’hi ha més d’un: quarts, amb s.';
    if (/\bun quarts\b/.test(t)) return 'Només n’hi ha un: un quart, sense s.';
    if (/\bcuarts?\b|\bquatr\b/.test(t)) return 'Quart s’escriu amb qu: quart.';
    if (/\b(onse|dotse|dotce)\b/.test(t)) return 'Onze i dotze s’escriuen amb z.';
    if (/\b(cinq|sinc)\b/.test(t)) return 'Cinc: c al principi i c al final.';
    if (/\b(vuyt|buit)\b/.test(t)) return 'Vuit: v-u-i-t.';
    return null;
  }

  // ---- the wrong buttons of «Tria»: from stage 2 one is always the hour of before (written right in all the rest);
  // the others, from the table of tips: the feminine, the plural, the verb, «de una», a misspelt number, the Castilian ----
  function wrongs(h, m, stage) {
    const n = next(h), out = [];
    if (stage === 3) {                                                // the whole sentence with «és / són»
      if (m === 0) return h === 1 ? ['són la una en punt', 'és l’una en punt'] : ['és les onze en punt', 'són les onse en punt'];
      out.push(verb(h, m) + ' ' + exprBefore(h, m));
      out.push(m === 15 ? 'són ' + expr(h, m) : verb(h, m) + ' ' + Q[m] + ' de ' + NAME[n]);   // the verb, or «de una / de onze»
      return out;
    }
    if (m === 0) {                                                    // stage 1: the feminine hour, a misspelt number, the Castilian
      // 3, 7 and 9 have no misspelling in the table: the masculine «els» (decisión de desarrollo, a confirmar)
      const sp = { 1: ['les una en punt', 'l’una en punt'], 2: ['les dos en punt'], 3: ['els tres en punt'], 5: ['les cinq en punt'], 7: ['els set en punt'],
        9: ['els nou en punt'], 11: ['les onse en punt'], 12: ['les dotse en punt'] };
      const es = ['', 'la una', 'las dos', 'las tres', '', 'las cinco', '', 'las siete', '', 'las nueve', '', 'las once', 'las doce'];
      return (sp[h] || []).concat([es[h] + ' en punto']).slice(0, 2);
    }
    out.push(exprBefore(h, m));
    const num = n === 2 ? 'dos' : n === 5 ? 'cinq' : n === 8 ? 'vuyt' : n === 12 ? 'dotse' : null;
    if (num && m !== 15) out.push(Q[m] + ' de ' + num);
    else out.push(m === 15 ? 'un quarts ' + deH(n) : m === 30 ? 'dos quart ' + deH(n) : 'tres quart ' + deH(n));
    return out;
  }

  const CHIP = ['Tria', 'Completa', 'Escriu-ho'];
  // one exercise of stages 1–4: [h, m], the stage (0–3) and the lesson (0–2)
  function timeEx([h, m], stage, lesson) {
    const s4 = stage === 3, full = s4 ? sentence(h, m) : expr(h, m), shown = s4 ? show(full) : full, id = `h${h}-${m}`;
    const done = `<div class="hrow">${face(h, m, true, lesson ? SMALL : 0)}<div class="tsent hans">${esc(shown)}</div></div>`;
    const explain = `${digital(h, m)} = ${shown}`;
    const doneSay = m === 0 ? `Molt bé! ${show(full)}` : null;          // right without «en punt»: Atlas shows the form with «en punt»
    const base = { id, time: [h, m], donePrompt: done, explain, doneSay, tips: 'cahora' };
    if (lesson === 0) {
      const opts = [full].concat(wrongs(h, m, stage)), disp = (o) => (s4 ? show(o) : o), hints = {};
      opts.slice(1).forEach((o) => { const t = tip(o, full, { time: [h, m], full }); if (t) hints[disp(o)] = t; });
      return Object.assign(base, { kind: 'choice', prompt: `<div class="hrow">${face(h, m, true)}<div class="tsent hq">Quina hora és?</div></div>`,
        options: shuffle(opts.map(disp)), answer: disp(full), optHints: hints, chip: CHIP[0] });
    }
    // alternative right forms: without «en punt», with a full stop; the «sistema de rellotge» is right but not taught (soft)
    const alts = [], soft = {};
    const addAlts = (f) => { alts.push(f + '.'); if (m === 0) alts.push(f.replace(/ en punt$/, ''), f.replace(/ en punt$/, '') + '.'); };
    if (lesson === 1) {
      // «Completa»: the part with the trap of each stage (ficha): 1 → article and hour (___ en punt), 2 → the next hour
      // (dos quarts de ___), 3 → how many quarts (___ de quatre), 4 → the verb (___ un quart d’una.)
      let before = '', after = '', answer;
      if (stage === 0) { answer = art(h); after = 'en punt'; }
      else if (stage === 1) { answer = NAME[next(h)]; before = 'dos quarts de'; }
      else if (stage === 2) { answer = Q[m]; after = deH(next(h)); }
      else { answer = verb(h, m); after = expr(h, m) + '.'; }
      return Object.assign(base, { kind: 'free', prompt: face(h, m, true, SMALL), answer, answerText: before ? before + ' ' + answer : after ? answer + ' ' + after : answer,
        before: before || undefined, after: after || undefined, full, typeApos: true, chip: CHIP[1] });
    }
    addAlts(full);
    const cf = s4 ? clockVerb(h, m) : clockForm(h, m);
    if (cf) { const say = `Molt bé, també es diu així! A l’escola ho diem amb quarts: ${expr(h, m)}.`; soft[cf] = say; soft[cf + '.'] = say; }
    return Object.assign(base, { kind: 'free', prompt: face(h, m, true, SMALL), answer: full, alts, soft, full, typeApos: true, chip: CHIP[2] });
  }
  function plan(stage, lesson) {
    return shuffle([S1, S2, S3, S4][stage].map((x) => timeEx(x, stage, lesson)));     // lessons of 8, the 8 of the stage, no review (especialista, 2026-12-14)
  }
  function finalEx([s, h, m]) {
    const full = expr(h, m), soft = {}, alts = [];
    if (m === 0) alts.push(full.replace(/ en punt$/, ''));
    const cf = clockForm(h, m); if (cf) soft[cf] = `Molt bé, també es diu així! A l’escola ho diem amb quarts: ${full}.`;
    return { kind: 'free', id: `f${h}-${m}`, time: [h, m], prompt: `<div class="hrow">${face(h, m, false, SMALL)}<div class="tsent">${esc(s).replace('___', GAP)}</div></div>`,
      donePrompt: `<div class="hrow">${face(h, m, false, SMALL)}<div class="tsent">${esc(s).replace('___', `<b class="vp">${esc(full)}</b>`)}</div></div>`,
      answer: full, alts, soft, full, typeApos: true, tips: 'cahora', doneSay: m === 0 ? `Molt bé! ${cap(full)}.` : null, explain: s.replace('___', full), chip: 'El dia de l’Atlas' };
  }

  const HORA = {
    id: 'ca-hora', lang: 'ca', title: 'Quina hora és?', sub: 'les tres en punt · un quart de quatre', color: '#7C3AED',
    stages: [{ label: 'En punt' }, { label: 'Dos quarts' }, { label: 'Un quart i tres quarts' }, { label: 'És o són?' }],
    lessons: ['Tria', 'Completa', 'Escriu-ho'],
    lessonDesc: ['Mira el rellotge i tria l’hora ben escrita', 'Escriu només el que falta. La resta ja hi és!', 'Escriu l’hora sencera, sense ajuda'],
    chip: CHIP,
    plan,
    final() { return shuffle(FINAL).map(finalEx); },
    finalName: 'El dia de l’Atlas',
    finalDesc: '10 frases del dia de l’Atlas i la Feli. Mira el rellotge i escriu l’hora que falta. L’Atlas té 5 ossos per a tot el repte.'
  };

  window.LEVEL_TIPS = Object.assign(window.LEVEL_TIPS || {}, { cahora: tip });
  window.LEVELS.ca.push(HORA);                  // level 5 of the Catalan map, after «Dies, mesos i estacions»
  window.CAHORA_TEST = { S1, S2, S3, S4, FINAL, expr, sentence, exprBefore, verb, clockForm, clockVerb, wrongs, tip, plan, final: HORA.final, clock };   // for automated tests
})();
