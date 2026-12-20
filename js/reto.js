// Atlas Academy — «El reto de Atlas» (D-20261219-reto-atlas): the daily review between levels. Which exercises come back and when.
// Only from topic levels with their star (Numbers 1–20 has its own Practice). 10 exercises, always the hardest form of the level:
// the writing ones of the last lesson of each stage and of the final. Saved in the player's progress, db.reto:
//   in: { 'ca/ca-hora': day } levels already sampled · it: { 'ca/ca-hora/<key>': { s: step, d: due day, f: failed } }
//   cur: today's challenge, half played · done: day of the last one finished · old: day the last old level came in
// The screens are in ui.js.
window.RETO = (function () {
  const TOTAL = 10, BLOCK = 5, SAMPLE = 8, SAMPLE_MAX = 12, PER_LEVEL = 4, LONG_MAX = 2;
  const WAIT = [1, 3, 7, 14], LEARNED = WAIT.length, OLD_STEP = 2;         // 1 day → 3 days → 1 week → 2 weeks → learned
  const LANGS = ['en', 'es', 'ca', 'fr', 'it'];
  const SKIP = ['letter'];                                                 // its exercises need the letter in front
  const NEVER = ['comment tu t’appelles ?', 'quel âge as-tu ?'];            // not written by heart (D-20261212-ayudas-frances): they don't come back even if failed
  const KINDS = ['write', 'free', 'column', 'problem', 'frac'];            // no buttons, no baskets (frac: «Fractions», two gaps)
  const rand = (a) => a[Math.floor(Math.random() * a.length)];
  function shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }

  // ---------- days (the tablet's, as text: they can be compared) ----------
  const two = (n) => String(n).padStart(2, '0');
  const dayOf = (d) => `${d.getFullYear()}-${two(d.getMonth() + 1)}-${two(d.getDate())}`;
  const today = () => dayOf(new Date());
  function plus(day, n) { const [y, m, d] = day.split('-').map(Number); return dayOf(new Date(y, m - 1, d + n, 12)); }

  // ---------- the hardest exercises of a level ----------
  const isLong = (x) => x.kind === 'column' || x.kind === 'problem' || !!x.long;   // Maths in columns and word problems (long: «Fractions»): at most 2 in a challenge
  const fits = (x) => !!x.id && !x.bonus && !/^Bonus/.test(x.chip || '') && (KINDS.includes(x.kind) || (x.kind === 'split' && !!x.decide));
  const ansOf = (x) => String(x.answerText || x.answer || x.word || x.id).replace(/\|/g, ' ');
  const keyOf = (x) => (x.kind === 'split' ? x.id : `${x.id}=${String(x.answer == null ? '' : x.answer).replace(/\|/g, ' ')}`);
  const pools = {};
  // The plans are drawn at random, so the list of a level is made by drawing until nothing new comes out
  function pool(lang, id) {
    const lid = `${lang}/${id}`; if (pools[lid]) return pools[lid];
    const lv = (window.LEVELS[lang] || []).find((l) => l.id === id), map = {};
    if (!lv || SKIP.includes(id)) return (pools[lid] = map);
    const last = (s) => ((lv.stageLessons && lv.stageLessons[s]) || lv).lessons.length - 1;
    const eat = (list, stage) => { let n = 0; list.forEach((x) => { const k = keyOf(x); if (fits(x) && !map[k]) { map[k] = { key: k, stage, ex: x }; n += 1; } }); return n; };
    for (let s = 0; s <= lv.stages.length; s++) {
      for (let i = 0, quiet = 0; i < 80 && quiet < 12; i++) quiet = eat(s < lv.stages.length ? lv.plan(s, last(s)) : lv.final(), s) ? 0 : quiet + 1;
    }
    // the same word in two exercises (its stage and the final) counts once; «a», «ha» or «because», in many sentences, don't
    const many = {}; Object.values(map).forEach((e) => { const a = ansOf(e.ex); many[a] = (many[a] || 0) + 1; });
    Object.values(map).forEach((e) => { const a = ansOf(e.ex); e.word = many[a] <= 2 ? a : null; });
    // words that are only in the lessons before (group A of «El so S»): they come in if he fails them, never at random.
    // Each one with its hardest writing exercise: the one of the last lesson that has it
    const ids = new Set(Object.values(map).map((e) => e.ex.id)), words = new Set(Object.values(map).map((e) => ansOf(e.ex)));
    for (let s = 0; s < lv.stages.length; s++) for (let l = last(s) - 1; l >= 0; l--) {
      const here = [];
      for (let i = 0, quiet = 0; i < 80 && quiet < 12; i++) {
        quiet += 1;
        lv.plan(s, l).forEach((x) => {
          const a = ansOf(x), k = keyOf(x); if (!(x.kind === 'write' || x.kind === 'free') || !fits(x) || ids.has(x.id) || words.has(a) || NEVER.includes(a) || map[k]) return;
          map[k] = { key: k, stage: s, ex: x, word: a, extra: true }; here.push(a); quiet = 0;
        });
      }
      here.forEach((a) => words.add(a));
    }
    return (pools[lid] = map);
  }
  const tagOf = (e) => e.word || '#' + e.key;
  const listOf = (lang, id) => Object.values(pool(lang, id)).filter((e) => !e.extra);   // without the words that only come back if failed

  // ---------- saved state ----------
  function state(db) { const r = db.reto = db.reto || {}; r.in = r.in || {}; r.it = r.it || {}; return r; }
  const starOf = (db, lang, id) => { const t = db.topics && db.topics[lang] && db.topics[lang][id]; return !!(t && t.finalDone); };
  // levels with their star, the first ones of each map first (there is no date of the stars won before the challenge existed)
  function won(db) {
    const out = [];
    LANGS.forEach((lang, l) => (window.LEVELS[lang] || []).forEach((lv, i) => { if (!SKIP.includes(lv.id) && starOf(db, lang, lv.id)) out.push({ lang, id: lv.id, o: i * 10 + l }); }));
    return out.sort((a, b) => a.o - b.o);
  }
  const split = (full) => { const [lang, id] = full.split('/'); return { lang, id, key: full.slice(lang.length + id.length + 2) }; };

  // a bone lost in a lesson or final of a topic level: kept in the level until its star
  function miss(st, x) {
    if (!st || !x || !x.id || x.bonus) return;
    const m = st.miss = st.miss || {}, a = x.retoWord || (x.answer == null ? '' : String(x.answer).replace(/\|/g, ' '));   // retoWord: the whole word of a button of letters (qu → pequeño)
    if (!m[x.id] && Object.keys(m).length >= 80) return;
    m[x.id] = { n: ((m[x.id] || {}).n || 0) + 1, a };
  }
  // which exercises of the list he failed: the same one, or the same word in an easier lesson (not «a», «ha»: they are in many sentences)
  function missed(list, m) {
    if (!m) return [];
    const words = Object.values(m).map((x) => x.a).filter(Boolean);
    return list.map((e) => ({ e, n: m[e.ex.id] ? m[e.ex.id].n : e.word && words.includes(e.word) ? 1 : 0 })).filter((x) => x.n).sort((a, b) => b.n - a.n).map((x) => x.e);
  }
  // 8 exercises of the level: first the failed ones (up to 12), the rest shared out between its stages
  function sample(lang, id, m) {
    const list = shuffle(listOf(lang, id)), used = new Set(), out = [];
    const take = (e, f) => { const a = tagOf(e); if (used.has(a)) return false; used.add(a); out.push({ key: e.key, f }); return true; };
    missed(shuffle(Object.values(pool(lang, id))), m).some((e) => { take(e, true); return out.length >= SAMPLE_MAX; });
    const by = {}; list.forEach((e) => { (by[e.stage] = by[e.stage] || []).push(e); });
    const stages = shuffle(Object.keys(by));
    while (out.length < SAMPLE && stages.some((s) => by[s].length)) stages.forEach((s) => { while (out.length < SAMPLE && by[s].length) if (take(by[s].shift(), false)) break; });
    return out;
  }
  function enter(db, lang, id, old) {                                      // a level comes into the challenge
    const r = state(db), lid = `${lang}/${id}`, st = db.topics && db.topics[lang] && db.topics[lang][id], day = today();
    if (r.in[lid] || SKIP.includes(id)) return;
    sample(lang, id, st && st.miss).forEach(({ key, f }) => { r.it[`${lid}/${key}`] = old && !f ? { s: OLD_STEP, d: day } : Object.assign({ s: 0, d: old ? day : plus(day, 1) }, f ? { f: 1 } : null); });
    r.in[lid] = day; if (st) delete st.miss;
  }

  // ---------- today's challenge ----------
  function waiting(db) {
    const r = state(db), day = today();
    return shuffle(Object.keys(r.it)).filter((k) => { const i = split(k); return r.it[k].s < LEARNED && r.it[k].d <= day && starOf(db, i.lang, i.id) && pool(i.lang, i.id)[i.key]; })
      .sort((a, b) => (r.it[b].f || 0) - (r.it[a].f || 0) || (r.it[a].d < r.it[b].d ? -1 : r.it[a].d > r.it[b].d ? 1 : 0));
  }
  function build(db) {
    const r = state(db), day = today(), levels = won(db); if (!levels.length) return null;
    // the stars won before the challenge existed: one level a day, the oldest, and only while fewer than 10 exercises are waiting
    if (r.old !== day && waiting(db).length < TOTAL) { const l = levels.find((x) => !r.in[`${x.lang}/${x.id}`]); if (l) { enter(db, l.lang, l.id, true); r.old = day; } }
    const wait = waiting(db), langs = LANGS.filter((l) => levels.some((x) => x.lang === l));
    const first = wait.length ? split(wait[0]).lang : rand(langs);
    const next = wait.map((k) => split(k).lang).find((l) => l !== first) || rand(langs.filter((l) => l !== first));
    const plan = [], used = new Set(), perLevel = {}; let long = 0;
    const put = (lang, id, key, cap, longCap) => {
      const e = pool(lang, id)[key], lid = `${lang}/${id}`, tag = lid + '/' + tagOf(e);
      if (used.has(tag) || (perLevel[lid] || 0) >= cap || (isLong(e.ex) && long >= longCap)) return false;
      used.add(tag); perLevel[lid] = (perLevel[lid] || 0) + 1; if (isLong(e.ex)) long += 1;
      plan.push(ready(e.ex, lang, id, key)); return true;
    };
    const fill = (lang, upTo, longCap) => {
      const mine = levels.filter((x) => x.lang === lang), size = upTo - plan.length; if (size <= 0) return;
      const tryAll = (cap) => {
        wait.some((k) => { const i = split(k); if (i.lang === lang) put(lang, i.id, i.key, cap, longCap); return plan.length >= upTo; });
        // not enough: at random, one level after another; what is booked for another day, only if there is nothing else
        [false, true].forEach((booked) => {
          const left = shuffle(mine).map((x) => ({ id: x.id, keys: shuffle(listOf(lang, x.id).map((e) => e.key)).filter((k) => { const t = r.it[`${lang}/${x.id}/${k}`]; return booked === !!(t && t.s < LEARNED && t.d > day); }) }));
          while (plan.length < upTo && left.some((x) => x.keys.length)) left.forEach((x) => { while (plan.length < upTo && x.keys.length) if (put(lang, x.id, x.keys.shift(), cap, longCap)) break; });
        });
      };
      tryAll(Math.max(PER_LEVEL, Math.ceil(size / mine.length)));
      if (plan.length < upTo) tryAll(TOTAL);                                  // too few levels in this language: more than 4 of the same
    };
    if (!next) fill(first, TOTAL, LONG_MAX);
    else { fill(first, BLOCK, LONG_MAX); fill(next, plan.length + BLOCK, LONG_MAX); fill(first, TOTAL, LONG_MAX); fill(next, TOTAL, LONG_MAX); }
    if (plan.length < BLOCK) fill(first, BLOCK, BLOCK);                   // only columns won so far: 5 sums (10 would be too long)
    const order = [first, next].filter(Boolean).map((l) => shuffle(plan.filter((x) => x.reto.lang === l)));   // one whole language, then the other
    r.cur = { reto: true, day, final: false, plan: [].concat(...order), idx: 0, perfect: 0, again: [] };
    return r.cur;
  }
  // the exercise as it is played here: no free steps, no bought letters, no welcome line, and the bank of words with none crossed out
  function ready(ex, lang, id, key) {
    const x = JSON.parse(JSON.stringify(ex));
    ['start', 'helpSteps', 'helpLabel', 'helpSay', 'again'].forEach((k) => delete x[k]);
    if (x.side) x.side = x.side.replace(/ class="used"/g, '');
    return Object.assign(x, { noBuy: true, reto: { lang, id, key, stage: pool(lang, id)[key].stage } });
  }
  // today's: the one half played, or a new one. What was left from another day is dropped.
  function open(db) { const r = state(db); if (r.done === today()) return null; return r.cur && r.cur.day === today() && r.cur.plan.length ? r.cur : build(db); }
  function status(db) {                                                    // for the card: null = it doesn't show yet
    const levels = won(db); if (!levels.length) return null;
    const r = state(db), cur = r.cur && r.cur.day === today() ? r.cur : null;
    const only = levels.every((x) => listOf(x.lang, x.id).every((e) => isLong(e.ex)));
    return { done: r.done === today(), idx: cur ? cur.idx : 0, total: cur ? cur.plan.length : only ? BLOCK : TOTAL };
  }
  // the result of one exercise: right first time goes up a step; with a mistake or help, back to the first one
  function result(db, x, perfect) {
    const r = state(db), q = x.reto, k = `${q.lang}/${q.id}/${q.key}`, t = r.it[k], day = today();
    if (!perfect) { r.it[k] = { s: 0, d: plus(day, 1), f: 1 }; return; }
    if (!t || t.s >= LEARNED || t.d > day) return;                         // at random, or before its day: nothing to note
    const s = t.s + 1; r.it[k] = s >= LEARNED ? { s: LEARNED, d: day } : { s, d: plus(day, WAIT[s]) };
  }
  function finish(db) { const r = state(db), c = r.cur; r.cur = null; r.done = c.day; return c; }   // c.day: a challenge that ends after midnight is still yesterday's
  // test panel: as if one more day had gone by
  function nextDay(db) {
    const r = state(db); r.cur = null; if (r.done) r.done = plus(r.done, -1); if (r.old) r.old = plus(r.old, -1);
    Object.values(r.it).forEach((t) => { t.d = plus(t.d, -1); });
  }
  return { TOTAL, BLOCK, SAMPLE, SAMPLE_MAX, PER_LEVEL, LONG_MAX, WAIT, LEARNED, today, plus, pool, isLong, state, won, miss, sample, enter, waiting, open, status, result, finish, nextDay };
})();
