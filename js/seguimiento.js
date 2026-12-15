// Atlas Academy — «Quién juega» (D-20261212-quien-juega, B24 fase 1): one summary per finished lesson, for Gabriel.
// What leaves the tablet: a random id, the alias a grown-up typed, the lesson and how it went. Never the player's name.
// Packets wait in a queue on the tablet (works offline) and go to the Netlify form «atlas-progreso» when there is network.
window.SEGUE = (function () {
  const QKEY = 'atlas-academy-envios', MAX = 200, FORM = 'atlas-progreso';
  const CAP = 5 * 60000;                                           // a tablet left on the table doesn't count as playing: 5 min per exercise at most
  const now = () => Date.now();
  const rnd = (n) => { let s = ''; while (s.length < n) s += Math.random().toString(36).slice(2); return s.slice(0, n); };
  function queue() { try { const q = JSON.parse(localStorage.getItem(QKEY)); return Array.isArray(q) ? q : []; } catch (e) { return []; } }
  function store(q) { try { localStorage.setItem(QKEY, JSON.stringify(q.slice(-MAX))); } catch (e) { /* storage full: play on */ } }

  // ---------- during the lesson: notes inside the saved lesson (leaving and coming back keeps them) ----------
  function log(cur) { if (!cur.log) cur.log = { bones: 0, help: 0, ms: 0, miss: [] }; return cur.log; }
  function bone(cur, word, wrote) {                                // a bone lost: the word and the first thing written
    const l = log(cur); l.bones += 1;
    const w = String(word || '').replace(/\|/g, ' ').slice(0, 60);
    if (w && l.miss.length < 5 && !l.miss.some((m) => m[0] === w)) l.miss.push([w, String(wrote == null ? '' : wrote).replace(/\|/g, ' ').slice(0, 40)]);
  }
  function done(cur, t0, helped) { const l = log(cur); l.ms += Math.min(CAP, Math.max(0, now() - (t0 || now()))); if (helped) l.help += 1; }

  // ---------- the packet ----------
  // A child may type a name in a free line: the names of the players on this tablet are rubbed out
  function clean(text, names) {
    const set = names.map((n) => String(n).toLowerCase());
    return String(text).split(/([^a-zà-öø-ÿœ]+)/i).map((p) => (p && set.includes(p.toLowerCase()) ? '***' : p)).join('');
  }
  const two = (n) => String(n).padStart(2, '0');
  const stamp = (d) => `${d.getFullYear()}-${two(d.getMonth() + 1)}-${two(d.getDate())} ${two(d.getHours())}:${two(d.getMinutes())}`;
  function push(player, info, cur, LE, test) {
    const l = log(cur); cur.log = null;
    if (!player) return;
    if (!player.tid) LE.setTrack(player.id, { tid: 'p-' + rnd(6) });
    const names = LE.players.list.map((x) => x.name).concat(LE.players.list.map((x) => x.name.split(' ')).reduce((a, b) => a.concat(b), [])).filter(Boolean).concat('Feli');   // «Feli» also in the sentences of the levels
    const q = queue();
    q.push({ envio: rnd(10), jugador: player.tid, alias: player.alias || '', fecha: stamp(new Date()), idioma: info.lang, nivel: info.level, etapa: String(info.stage), leccion: info.lesson, tipo: info.kind,
      palabras: String(info.total), perfectas: String(info.perfect), con_ayuda: String(l.help), huesos: String(l.bones),
      falladas: l.miss.map((m) => clean(m[0], names) + (m[1] ? ' ← ' + clean(m[1], names) : '')).join(' · '),
      minutos: String(Math.max(1, Math.round(l.ms / 60000))), resultado: info.result || '', sitio: test ? 'prueba' : 'feli' });
    store(q); send();
  }
  function forget(player) { if (player && player.tid) store(queue().filter((p) => p.jugador !== player.tid)); }   // profile deleted: what was waiting goes too

  // ---------- sending ----------
  // When form detection is on, Netlify rewrites the form at deploy time (takes data-netlify away and adds form-name).
  // While it is off, a POST could look fine and be lost: so nothing is sent, and nothing leaves the queue.
  function active() { const f = document.querySelector(`form[name="${FORM}"]`); return !!f && (!f.hasAttribute('data-netlify') || !!f.querySelector('input[name="form-name"]')); }
  const online = () => location.protocol === 'https:' && /\.netlify\.app$/.test(location.hostname) && navigator.onLine !== false;
  let busy = false;
  function send() {
    if (busy || !online() || !active()) return;
    const p = queue()[0]; if (!p) return;
    busy = true;
    const body = ['form-name=' + FORM].concat(Object.keys(p).map((k) => encodeURIComponent(k) + '=' + encodeURIComponent(p[k]))).join('&');
    fetch('/', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body }).then((r) => {
      busy = false; if (!r.ok) return;                             // it stays in the queue: next lesson, next start or when the network is back
      store(queue().filter((x) => x.envio !== p.envio)); send();
    }).catch(() => { busy = false; });
  }
  window.addEventListener('online', send);
  setTimeout(send, 4000);                                          // after the start, without getting in the way
  return { log, bone, done, push, forget, queue, active, send };
})();
