#!/usr/bin/env python3
"""Batería de QA de Atlas Academy.

Prueba el código de `staging` y de `main` (prod) tal como lo publica Netlify (la app no tiene build:
lo publicado es la carpeta de la rama). Cada entorno se saca con `git archive` a una carpeta temporal,
se sirve en local y se recorre con Playwright (Chromium, tableta 1280x800 y iPad 1024x768).

Uso (desde la raíz de un clon con las ramas remotas):
    python3 estudio/qa/run_qa.py                 # staging y prod, modo «muestra»
    python3 estudio/qa/run_qa.py --env staging   # solo staging
    python3 estudio/qa/run_qa.py --full          # todas las lecciones de todos los niveles (lento)
Escribe estudio/qa/informes/<fecha>/informe.md + hallazgos.json + capturas/.

Suites:
  U  unitarias / estáticas: sintaxis de cada JS, sintaxis vetada en Safari antiguo, scripts de index.html,
     rutas de assets citadas en el código, ortografía de los números 1–20 (en-GB, es, ca), lógica de LEARN
  C  contenido: genera todas las lecciones y finales de todos los niveles y valida cada ejercicio
  F  funcionales e2e: portada, alta de jugador, código de Feli, mapas, partidas completas con
     «Saltar ejercicio», respuestas mal (huesos, reinicio), armario, 404, errores de consola, desbordes
     compra de una prenda de punta a punta, premios al terminar etapa y nivel en todos los niveles (galletas, gorros,
     estrella, Francés solo bicornios, Italiano solo lo suyo), copia de seguridad (guardar, perderlo todo, cargar),
     pistas al fallar (datos de todos los ejercicios + fallar de verdad en cada etapa), regalos de temporada en su fecha, Italiano cerrado hasta Francés 4, salir a media lección y volver (también tras cerrar)
     errores típicos de las fichas con su pista (pruebas/errores-tipicos.json)
  B  una prueba por cada bug reportado (BUG_TESTS): si vuelve a fallar, sale «B-… sigue fallando»
  R  regresión: niveles de prod que faltan en staging, y progreso guardado con prod abierto con staging
     sin perder nada (lo que le pasará a la tableta de Feli el sábado)
"""
import argparse, datetime, functools, hashlib, http.server, json, os, random, re, shutil, socketserver, subprocess, sys, tempfile, threading, time
from pathlib import Path

ROOT = Path(subprocess.check_output(['git', 'rev-parse', '--show-toplevel'], text=True).strip())
QA = ROOT / 'estudio' / 'qa'
ENVS = {'staging': 'origin/staging', 'prod': 'origin/main'}
VIEWPORTS = {'tableta': (1280, 800), 'ipad': (1024, 768)}
IGNORE_CONSOLE = re.compile(r'fonts\.(googleapis|gstatic)|ERR_BLOCKED|net::ERR_FAILED|favicon', re.I)   # los fallos de carga propios se cuentan aparte (requestfailed/404)

NUM_OK = {
    'en': 'one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen twenty'.split(),
    'es': 'uno dos tres cuatro cinco seis siete ocho nueve diez once doce trece catorce quince dieciséis diecisiete dieciocho diecinueve veinte'.split(),
    'ca': 'u dos tres quatre cinc sis set vuit nou deu onze dotze tretze catorze quinze setze disset divuit dinou vint'.split(),
}

FINDINGS = []


def finding(env, suite, sev, titulo, detalle='', evidencia=None, donde=''):
    """sev: bloqueante | alta | media | baja | aviso (aviso = revisar a mano, puede no ser bug)."""
    firma = hashlib.sha1(f'{suite}|{titulo}|{donde}'.encode()).hexdigest()[:10]
    FINDINGS.append({'firma': firma, 'entorno': env, 'suite': suite, 'severidad': sev, 'titulo': titulo,
                     'detalle': str(detalle)[:4000], 'evidencia': evidencia or [], 'donde': donde})


# ---------------------------------------------------------------- entornos
def export_branch(ref, dest):
    dest.mkdir(parents=True)
    br = ref.split('/', 1)[1]          # trae siempre la última versión de la rama (vale también en un clon de una sola rama)
    subprocess.check_call(['git', '-C', str(ROOT), 'fetch', '-q', '--depth', '1', 'origin', f'+refs/heads/{br}:refs/remotes/origin/{br}'])
    p1 = subprocess.Popen(['git', '-C', str(ROOT), 'archive', ref], stdout=subprocess.PIPE)
    subprocess.check_call(['tar', '-x', '-C', str(dest)], stdin=p1.stdout)
    p1.wait()
    return subprocess.check_output(['git', '-C', str(ROOT), 'rev-parse', '--short', ref], text=True).strip()


class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a):
        pass


class Server(socketserver.ThreadingTCPServer):
    def handle_error(self, *a):          # el navegador corta descargas de vídeo al cambiar de pantalla: no es un fallo
        pass


def serve(folder):
    httpd = Server(('127.0.0.1', 0), functools.partial(Quiet, directory=str(folder)))
    httpd.daemon_threads = True
    threading.Thread(target=httpd.serve_forever, daemon=True).start()
    return httpd, f'http://127.0.0.1:{httpd.server_address[1]}'


# ---------------------------------------------------------------- U · estáticas
def suite_static(env, d):
    for js in sorted((d / 'js').glob('*.js')):
        r = subprocess.run(['node', '--check', str(js)], capture_output=True, text=True)
        if r.returncode:
            finding(env, 'U', 'bloqueante', f'Error de sintaxis en js/{js.name}', r.stderr.strip(), donde=f'js/{js.name}')
        src = js.read_text(encoding='utf-8')
        for m in re.finditer(r'\(\?<[=!]', src):
            line = src[:m.start()].count('\n') + 1
            ltxt = src.splitlines()[line - 1]
            if '//' in ltxt[:ltxt.find('(?<')]:      # en un comentario no cuenta
                continue
            finding(env, 'U', 'alta', f'Lookbehind en js/{js.name} (rompe el Safari de un iPad antiguo)', f'línea {line}', donde=f'js/{js.name}:{line}')
        for m in re.finditer(r"""['"`](assets/[A-Za-z0-9_\-/.]+\.(?:png|webp|jpg|mp4|svg))['"`]""", src):
            p = m.group(1)
            if not (d / p).exists() and not (d / re.sub(r'\.(png|jpg)$', '.webp', p)).exists():
                line = src[:m.start()].count('\n') + 1
                finding(env, 'U', 'media', f'Asset citado en el código que no existe: {p}', f'js/{js.name}:{line}', donde=p)
    html = (d / 'index.html').read_text(encoding='utf-8')
    for s in re.findall(r'<script src="([^"]+)"', html):
        if not (d / s).exists():
            finding(env, 'U', 'bloqueante', f'index.html carga {s}, que no existe', donde=s)
    listed = set(re.findall(r'src="js/([^"]+)"', html))
    for js in (d / 'js').glob('*.js'):
        if js.name not in listed:
            finding(env, 'U', 'aviso', f'js/{js.name} no se carga en index.html', 'Puede ser código muerto o un olvido.', donde=f'js/{js.name}')


# ---------------------------------------------------------------- utilidades de navegador
def new_page(browser, base, vp=VIEWPORTS['tableta'], storage=None, when=None):
    ctx = browser.new_context(viewport={'width': vp[0], 'height': vp[1]}, device_scale_factor=1, has_touch=True)
    ctx.route(re.compile(r'^https?://(?!127\.0\.0\.1).*'), lambda r: r.abort())   # sin red de fuera (fuentes de Google)
    page = ctx.new_page()
    log = {'console': [], 'pageerror': [], 'http': []}
    page.on('console', lambda m: m.type == 'error' and not IGNORE_CONSOLE.search(m.text) and log['console'].append(m.text))
    page.on('pageerror', lambda e: log['pageerror'].append((getattr(e, 'stack', None) or str(e)).replace(base, '')))
    page.on('requestfailed', lambda r: r.url.startswith(base) and 'ERR_ABORTED' not in (r.failure or '') and log['http'].append(f'falla {r.url[len(base):]} ({r.failure})'))
    page.on('response', lambda r: r.status >= 400 and r.url.startswith(base) and log['http'].append(f'{r.status} {r.url[len(base):]}'))
    page.clock.install(time=when) if when else page.clock.install()
    if storage is not None:
        page.goto(base + '/manifest.webmanifest')
        page.evaluate('s => { localStorage.clear(); for (const [k, v] of Object.entries(s)) localStorage.setItem(k, v); }', storage)
    return ctx, page, log


def go(page, base, q='?dev'):
    page.goto(base + '/' + q)
    page.wait_for_function('() => !!window.__atlas')
    page.clock.run_for(500)


def dismiss(page, n=8):
    """Toca el botón principal de las tarjetas que haya encima (gorros de regalo, bolsas, avisos), como haría Feli."""
    for _ in range(n):
        b = page.locator('#stage .overlay [data-a="p"], #stage .overlay .btn.primary, #stage .overlay #lread')
        if not b.count():
            return
        try:
            b.last.click(timeout=2000)
        except Exception:
            page.locator('#stage .overlay').evaluate_all('os => os.forEach((o) => o.remove())')
        page.clock.run_for(900)


def flush_log(env, log, where):
    for e in log['pageerror']:
        frames = [re.sub(r':\d+:\d+', '', l.strip()) for l in e.splitlines()[1:3]]   # sin números de línea: la firma aguanta aunque se mueva el código
        finding(env, 'F', 'alta', f'Error de JavaScript: {e.splitlines()[0][:140]}', f'(durante: {where})\n{e}', donde=e.splitlines()[0][:80] + '|' + '|'.join(frames))
    for e in log['console']:
        finding(env, 'F', 'media', f'Error de consola: {e[:140]}', e, donde=where + '|' + e[:80])
    for e in sorted(set(log['http'])):
        finding(env, 'F', 'media', f'Recurso que no carga: {e}', where, donde=e)
    for k in log:
        log[k].clear()


def shot(page, outdir, name):
    p = outdir / f'{name}.png'
    page.screenshot(path=str(p))
    return str(p)


QA_PLAYER = {'atlas-academy-players': json.dumps({'active': 'pqa', 'list': [{'id': 'pqa', 'name': 'Qa'}]})}

JS_OVERFLOW = """() => { const st = document.getElementById('stage').getBoundingClientRect(); const out = [];
  document.querySelectorAll('#view button, #view h1, #view .lname, #view .meta, #view .ovtitle, #view .ovsub, #view p').forEach((el) => {
    const r = el.getBoundingClientRect(); if (!r.width || getComputedStyle(el).visibility === 'hidden') return;
    for (let a = el.parentElement; a && a.id !== 'stage'; a = a.parentElement) { const cs = getComputedStyle(a); if (/auto|scroll/.test(cs.overflowX + cs.overflowY)) return; }   // dentro de algo que se desliza: se llega deslizando
    const cut = el.scrollWidth > el.clientWidth + 2 && getComputedStyle(el).overflow !== 'visible';
    if (r.right > st.right + 2 || r.left < st.left - 2 || r.bottom > st.bottom + 2 || cut) out.push((el.id ? '#' + el.id : el.className || el.tagName) + ': «' + (el.textContent || '').trim().slice(0, 50) + '»'); });
  return out.slice(0, 8); }"""
JS_BROKEN_IMG = """() => [...document.querySelectorAll('#stage img')].filter((i) => i.complete && i.naturalWidth === 0).map((i) => i.getAttribute('src'))"""


# ---------------------------------------------------------------- C · contenido
JS_CONTENT = r"""() => {
  const out = { errors: [], counts: {} }; const A = window.__atlas, LEVELS = window.LEVELS;
  const KINDS = ['write', 'free', 'choice', 'column', 'problem', 'sort', 'split', 'lesson', 'frac'];
  const bad = (v) => typeof v === 'string' && /undefined|NaN|\[object Object\]|null(?![a-z])/.test(v);
  const nl = (lv, s) => ((lv.stageLessons && lv.stageLessons[s]) || lv).lessons.length;
  const check = (lang, id, where, ex) => {
    const E = (m) => out.errors.push({ lang, id, where, msg: m, ex: JSON.stringify(ex).slice(0, 300) });
    if (!ex || typeof ex !== 'object') return E('ejercicio vacío');
    if (!KINDS.includes(ex.kind)) E('tipo de ejercicio desconocido: ' + ex.kind);
    Object.entries(ex).forEach(([k, v]) => { if (bad(v)) E(`texto roto en «${k}»: ${v}`); });
    if (ex.kind === 'problem') { if (!ex.steps || !ex.steps.length) E('problema sin pasos'); else ex.steps.forEach((s) => check(lang, id, where + ' › paso', s)); return; }
    if (['write', 'free'].includes(ex.kind)) { if (typeof ex.answer !== 'string' || !ex.answer.trim()) E('sin respuesta'); else if (/^\s|\s$/.test(ex.answer)) E('respuesta con espacios al principio o al final: «' + ex.answer + '»'); else if (/  /.test(ex.answer)) E('respuesta con doble espacio'); }
    if (ex.kind === 'choice') { const o = ex.options || ex.opts; if (!Array.isArray(o) || o.length < 2) E('elección con menos de 2 opciones');
      else { if (!o.map(String).includes(String(ex.answer))) E('la respuesta no está entre las opciones: ' + ex.answer); if (new Set(o.map(String)).size !== o.length) E('opciones repetidas: ' + o.join(' / ')); } }
    if (ex.kind === 'sort' && (!ex.words || !ex.words.length)) E('clasificar sin palabras');
    if (ex.kind === 'split' && (!ex.cuts)) E('separar sin cortes');
    if (ex.kind === 'frac') {   // «Fractions»: dos huecos, arriba y abajo
      if (!/^\d{1,2}$/.test(ex.top || '') || !/^\d{1,2}$/.test(ex.bot || '')) E('fracción sin cifras arriba o abajo');
      else if (ex.answer !== ex.top + '/' + ex.bot) E('la respuesta no es arriba/abajo: ' + ex.answer);
      if (!Array.isArray(ex.gaps) || !ex.gaps.length || ex.gaps.some((g) => g !== 'top' && g !== 'bot')) E('huecos que no son top/bot');
      Object.entries(ex.fixed || {}).forEach(([g, v]) => { if (v !== ex[g]) E('hueco ya puesto que no es el bueno: ' + g); if ((ex.gaps || []).includes(g)) E('hueco puesto y para escribir a la vez: ' + g); }); }
    if (ex.fr && ex.fr.k === 'group' && Number(ex.answer) !== ex.fr.n * ex.fr.T / ex.fr.d) E('cuenta mal: ' + ex.fr.n + '/' + ex.fr.d + ' of ' + ex.fr.T + ' ≠ ' + ex.answer);
  };
  Object.entries(LEVELS).forEach(([lang, list]) => list.forEach((lv) => {
    let n = 0; const ids = list.map((x) => x.id);
    if (ids.filter((x) => x === lv.id).length > 1) out.errors.push({ lang, id: lv.id, where: 'nivel', msg: 'id de nivel repetido' });
    if (!lv.title) out.errors.push({ lang, id: lv.id, where: 'nivel', msg: 'nivel sin título' });
    if (lv.after && !ids.includes(lv.after)) out.errors.push({ lang, id: lv.id, where: 'nivel', msg: 'se abre tras un nivel que no existe: ' + lv.after });
    for (let rep = 0; rep < 4; rep++) {
      for (let s = 0; s < lv.stages.length; s++) for (let l = 0; l < nl(lv, s); l++) {
        let plan; try { plan = lv.plan(s, l); } catch (e) { out.errors.push({ lang, id: lv.id, where: `etapa ${s + 1} lección ${l + 1}`, msg: 'plan() lanza: ' + e.message }); continue; }
        if (!Array.isArray(plan) || !plan.length) out.errors.push({ lang, id: lv.id, where: `etapa ${s + 1} lección ${l + 1}`, msg: 'lección vacía' });
        else plan.forEach((ex) => { n++; check(lang, lv.id, `etapa ${s + 1} lección ${l + 1}`, ex); });
      }
      let fin; try { fin = lv.final(); } catch (e) { out.errors.push({ lang, id: lv.id, where: 'final', msg: 'final() lanza: ' + e.message }); continue; }
      if (!Array.isArray(fin) || !fin.length) out.errors.push({ lang, id: lv.id, where: 'final', msg: 'final vacía' }); else fin.forEach((ex) => { n++; check(lang, lv.id, 'final', ex); });
    }
    out.counts[lang + '/' + lv.id] = n;
  }));
  const seen = new Set(); out.errors = out.errors.filter((e) => { const k = e.lang + e.id + e.where + e.msg; if (seen.has(k)) return false; seen.add(k); return true; });
  return out; }"""


def suite_content(env, browser, base):
    ctx, page, log = new_page(browser, base, storage=QA_PLAYER)
    go(page, base)
    r = page.evaluate(JS_CONTENT)
    nums = page.evaluate('() => window.CONTENT.numbers')
    for lang, ok in NUM_OK.items():
        got = nums.get(lang, [])
        for i, w in enumerate(ok):
            g = got[i] if i < len(got) else None
            if g != w:
                finding(env, 'U', 'alta', f'Número {i + 1} en {lang} mal escrito: «{g}» (debe ser «{w}»)', donde=f'numbers/{lang}/{i + 1}')
    for e in r['errors']:
        finding(env, 'C', 'alta' if 'lanza' in e['msg'] or 'vac' in e['msg'] or 'respuesta' in e['msg'] else 'media',
                f"{e['lang']}/{e['id']} · {e['where']}: {e['msg']}", e.get('ex', ''), donde=f"{e['lang']}/{e['id']}/{e['where']}/{e['msg'][:40]}")
    # LEARN: el plan de números no repite el mismo número seguido y la lección 1 empieza por el modelo
    lr = page.evaluate("""() => { const LE = window.__atlas.LE, errs = []; const st = LE.L('en');
      for (let s = 0; s < 4; s++) for (let l = 0; l < 5; l++) { st.stagesDone = s; st.lesson = l; st.current = null;
        const c = LE.startCurrent('en', 'lesson'); const p = c.plan;
        p.forEach((e, i) => { if (i && e.n === p[i - 1].n && e.type !== 'BONUS') errs.push(`etapa ${s + 1} lección ${l + 1}: ${e.n} dos veces seguidas`);
          if (e.type !== 'BONUS' && (e.n < 1 || e.n > (s + 1) * 5)) errs.push(`etapa ${s + 1} lección ${l + 1}: sale el ${e.n}, que aún no se ha aprendido`); });
        if (s === 0 && l === 0 && p[0].type !== 'A') errs.push('la primera lección no empieza por el modelo de copiar');
        st.current = null; }
      st.stagesDone = 0; st.lesson = 0; LE.save(); return [...new Set(errs)]; }""")
    for e in lr:
        finding(env, 'U', 'media', f'Números 1–20: {e}', donde='learn|' + e[:60])
    flush_log(env, log, 'contenido')
    ctx.close()
    return r['counts']


# ---------------------------------------------------------------- F · partidas
JS_STATE = """() => { const v = document.querySelector('#view .screen'); return { screen: v ? v.className : '', overlay: !!document.querySelector('#stage .overlay'),
  idx: window.__atlas.G && window.__atlas.G.cur ? window.__atlas.G.cur.idx : null }; }"""


def play_session(env, page, label, outdir, max_steps=400):
    """Juega la sesión abierta con «Saltar ejercicio» hasta la pantalla de fin. Devuelve la pantalla final o None."""
    last, still = None, 0
    for _ in range(max_steps):
        s = page.evaluate(JS_STATE)
        if 'game' not in s['screen']:
            return s['screen']
        if s['overlay']:
            page.evaluate("""() => { const o = [...document.querySelectorAll('#stage .overlay')].pop();
              const b = o.querySelector('[data-a="p"]') || o.querySelector('#lread') || o.querySelector('button'); if (b) b.click(); }""")
        else:
            page.evaluate('() => window.__atlas.devSkip()')
        page.clock.run_for(1600)
        key = (s['screen'], s['overlay'], s['idx'])
        still = still + 1 if key == last else 0
        last = key
        if still >= 12:
            ev = shot(page, outdir, 'atasco-' + re.sub(r'\W+', '-', label))
            finding(env, 'F', 'alta', f'Partida atascada: {label}', f'Tras 12 intentos la pantalla no avanza (ejercicio {s["idx"]}).', [ev], donde='atasco|' + label)
            return None
    finding(env, 'F', 'alta', f'Partida que no termina: {label}', f'Más de {max_steps} pasos.', donde='largo|' + label)
    return None


def suite_play(env, browser, base, outdir, full, seed):
    ctx, page, log = new_page(browser, base, storage=QA_PLAYER)
    go(page, base)
    levels = page.evaluate("""() => { const nl = (lv, s) => ((lv.stageLessons && lv.stageLessons[s]) || lv).lessons.length;
      return Object.entries(window.LEVELS).flatMap(([lang, list]) => list.map((lv) => ({ lang, id: lv.id, title: lv.title,
        per: lv.stages.map((_, s) => nl(lv, s)) }))); }""")
    rnd = random.Random(seed)
    played = 0
    # Números 1–20 (en, ca, es): lección 1 de cada etapa y final (todas con --full)
    for lang in ['en', 'ca', 'es']:
        plan = [(s, l) for s in range(4) for l in range(4)] if full else [(0, 0), (rnd.randrange(4), rnd.randrange(1, 4))]
        for s, l in plan + [(4, 0)]:
            page.evaluate("""([lang, s, l]) => { const A = window.__atlas, LE = A.LE, st = LE.L(lang); st.stagesDone = s; st.lesson = s >= 4 ? 0 : l;
              st.finalDone = false; st.current = null; LE.save(); document.querySelectorAll('.overlay').forEach((o) => o.remove()); A.game(lang); }""", [lang, s, l])
            page.clock.run_for(800)
            lab = f'{lang}/números · ' + ('final' if s >= 4 else f'etapa {s + 1} lección {l + 1}')
            end = play_session(env, page, lab, outdir)
            played += 1
            if end and not re.search(r'lend|sdone|ldone|done', end):
                finding(env, 'F', 'media', f'{lab}: al terminar no sale la pantalla de fin', end, donde='fin|' + lab)
    # Niveles de temas: lección 1 de cada etapa + una lección al azar + final (todas con --full)
    for lv in levels:
        combos = [(s, l) for s, n in enumerate(lv['per']) for l in range(n)] if full else \
            [(s, 0) for s in range(len(lv['per']))] + [(lambda s: (s, rnd.randrange(lv['per'][s])))(rnd.randrange(len(lv['per'])))]
        for s, l in combos + [(len(lv['per']), 0)]:
            fin = s >= len(lv['per'])
            before = page.evaluate("""([lang, id, s, l]) => { const A = window.__atlas, LE = A.LE; const db = LE.db; db.topics = db.topics || {}; db.topics[lang] = db.topics[lang] || {};
              db.topics[lang][id] = { stage: s, lesson: l, finalDone: false, current: null }; LE.save(); document.querySelectorAll('.overlay').forEach((o) => o.remove());
              A.tgame(lang, id, true); return JSON.stringify(db.topics[lang][id].stage) + '/' + db.topics[lang][id].lesson; }""", [lv['lang'], lv['id'], s, l])
            page.clock.run_for(800)
            lab = f"{lv['lang']}/{lv['id']} · " + ('final' if fin else f'etapa {s + 1} lección {l + 1}')
            end = play_session(env, page, lab, outdir)
            played += 1
            if end is None:
                continue
            after = page.evaluate("([lang, id]) => window.__atlas.LE.db.topics[lang][id]", [lv['lang'], lv['id']])
            if fin and not after.get('finalDone'):
                finding(env, 'F', 'alta', f'{lab}: terminada la final, el nivel no queda con estrella', json.dumps(after), donde='estrella|' + lab)
            if not fin and (after['stage'], after['lesson']) == (s, l):
                finding(env, 'F', 'alta', f'{lab}: terminada la lección, el progreso no avanza', json.dumps(after), donde='avance|' + lab)
            dismiss(page)
            if page.locator('#go').count():
                page.click('#go')
                page.clock.run_for(2500)
        flush_log(env, log, f"{lv['lang']}/{lv['id']}")
    flush_log(env, log, 'partidas')
    ctx.close()
    return played, len(levels)


def suite_flows(env, browser, base, outdir, vpname):
    """Recorrido de un niño de verdad: portada, alta, idiomas, niveles, mapas y armario; capturas para mirar."""
    vp = VIEWPORTS[vpname]
    shots = []
    ctx, page, log = new_page(browser, base, vp=vp, storage={})
    go(page, base, '')                                     # prod tal cual la ve Feli: sin modo prueba
    shots.append(shot(page, outdir, f'{vpname}-01-portada'))
    page.click('#play'); page.clock.run_for(300)
    if not page.locator('#pname').count():
        finding(env, 'F', 'bloqueante', 'Primera vez: «Let’s play!» no pide el nombre', donde='alta')
        ctx.close(); return shots
    page.fill('#pname', 'qa'); page.clock.run_for(100)
    if page.is_disabled('#ok'):
        finding(env, 'F', 'alta', 'Alta de jugador: el botón «Let’s go!» sigue desactivado con un nombre escrito', donde='alta-btn')
    page.click('#ok'); page.clock.run_for(2500)
    dismiss(page)                                          # bolsas/gorros de bienvenida
    shots.append(shot(page, outdir, f'{vpname}-02-idiomas'))
    name = page.evaluate('() => window.__atlas.LE.player() && window.__atlas.LE.player().name')
    if name != 'Qa':
        finding(env, 'F', 'media', f'El nombre del jugador se guarda como «{name}» (se escribió «qa», se espera «Qa»)', donde='nombre')
    ov = page.evaluate(JS_OVERFLOW)
    if ov:
        finding(env, 'F', 'aviso', f'[{vpname}] Elementos fuera de pantalla o cortados en Idiomas', '\n'.join(ov), [shots[-1]], donde=f'overflow|{vpname}|idiomas')
    for lang in ['en', 'ca', 'es', 'fr', 'it']:
        page.evaluate('l => window.__atlas.levels(l)', lang); page.clock.run_for(1500)
        dismiss(page)
        shots.append(shot(page, outdir, f'{vpname}-03-niveles-{lang}'))
        ov = page.evaluate(JS_OVERFLOW)
        if ov:
            finding(env, 'F', 'aviso', f'[{vpname}] Elementos fuera de pantalla o cortados en Niveles ({lang})', '\n'.join(ov), [shots[-1]], donde=f'overflow|{vpname}|niveles|{lang}')
        broken = page.evaluate(JS_BROKEN_IMG)
        for b in broken:
            finding(env, 'F', 'media', f'Imagen rota en Niveles ({lang}): {b}', donde='img|' + b)
        # entrar en cada tarjeta de nivel (como un dedo) y volver
        n = page.locator('#view .lv').count()
        for i in range(n):
            page.evaluate('l => window.__atlas.levels(l)', lang); page.clock.run_for(900)
            page.locator('#stage .overlay').evaluate_all('os => os.forEach((o) => o.remove())')
            card = page.locator('#view .lv').nth(i)
            cid = card.get_attribute('data-id')
            card.click(); page.clock.run_for(900)
            scr = page.evaluate(JS_STATE)['screen']
            locked = card.get_attribute('data-locked') if card.count() else None
            if 'map' not in scr and not page.locator('#stage .overlay').count() and not locked:
                finding(env, 'F', 'alta', f'Tarjeta de nivel {lang}/{cid}: al tocarla no se abre su mapa', scr, donde=f'tarjeta|{lang}|{cid}')
            if i == 0 or vpname == 'tableta':
                bi = page.evaluate(JS_BROKEN_IMG)
                for b in bi:
                    finding(env, 'F', 'media', f'Imagen rota en el mapa {lang}/{cid}: {b}', donde='img|' + b)
        if lang == 'en' and vpname == 'tableta':
            page.evaluate("() => window.__atlas.tmap('en', window.LEVELS.en[0].id)"); page.clock.run_for(1200)
            shots.append(shot(page, outdir, f'{vpname}-04-mapa-tema'))
    # armario: las dos pestañas, con galletas para que haya algo que comprar
    page.evaluate("() => { const A = window.__atlas; A.RO.add(A.LE.db, 200); A.LE.save(); A.levels('en'); }"); page.clock.run_for(1500)
    for _ in range(3):                                     # las tarjetas de galletas pueden llevar al armario: volver a Niveles
        dismiss(page)
        if page.locator('#ward').count():
            break
        page.evaluate("() => window.__atlas.levels('en')"); page.clock.run_for(1500)
    if page.locator('#ward').count():
        page.click('#ward'); page.clock.run_for(1200)
        shots.append(shot(page, outdir, f'{vpname}-05-armario-gorros'))
        for b in page.evaluate(JS_BROKEN_IMG):
            finding(env, 'F', 'media', f'Imagen rota en el armario (gorros): {b}', donde='img|' + b)
        dismiss(page)
        page.click('.wtab[data-tab="ropa"]'); page.clock.run_for(1200)
        dismiss(page)
        shots.append(shot(page, outdir, f'{vpname}-06-armario-ropa'))
        for b in page.evaluate(JS_BROKEN_IMG):
            finding(env, 'F', 'media', f'Imagen rota en el armario (ropa): {b}', donde='img|' + b)
        ov = page.evaluate(JS_OVERFLOW)
        if ov:
            finding(env, 'F', 'aviso', f'[{vpname}] Elementos fuera de pantalla o cortados en el armario', '\n'.join(ov), [shots[-1]], donde=f'overflow|{vpname}|armario')
        before = page.evaluate('() => window.__atlas.RO.sweets(window.__atlas.LE.db).n')
        if page.locator('[data-try]').count():
            page.locator('[data-try]').first.click(); page.clock.run_for(1200)
            shots.append(shot(page, outdir, f'{vpname}-07-probar-prenda'))
            for _ in range(3):
                btn = page.locator('#stage .overlay [data-a="p"], #stage .overlay .btn.primary, #stage .overlay button.green')
                if btn.count():
                    btn.first.click(); page.clock.run_for(1200)
            after = page.evaluate('() => window.__atlas.RO.sweets(window.__atlas.LE.db).n')
            if after < 0:
                finding(env, 'F', 'alta', 'Galletas en negativo tras comprar', f'{before} → {after}', donde='galletas-neg')
        dismiss(page)
        page.click('#back'); page.clock.run_for(800)
    else:
        finding(env, 'F', 'alta', 'No aparece el botón del armario en Niveles', donde='armario-btn')
    # recarga: el progreso sigue ahí
    st1 = page.evaluate('() => localStorage.getItem("atlas-academy-players")')
    go(page, base, '')
    st2 = page.evaluate('() => localStorage.getItem("atlas-academy-players")')
    if st1 != st2:
        finding(env, 'F', 'alta', 'Al recargar la app cambian los jugadores guardados', f'{st1}\n→\n{st2}', donde='recarga')
    flush_log(env, log, f'flujos-{vpname}')
    ctx.close()
    return shots


def suite_wrong(env, browser, base, outdir):
    """Respuestas mal: quita huesos, al quedarse sin huesos sale «otra vez», y no cuenta como perfecta."""
    ctx, page, log = new_page(browser, base, storage=QA_PLAYER)
    go(page, base)
    page.evaluate("() => { const A = window.__atlas, st = A.LE.L('en'); st.stagesDone = 0; st.lesson = 1; st.current = null; A.LE.save(); A.game('en'); }")
    page.clock.run_for(800)
    g = page.evaluate('() => { const G = window.__atlas.G; return { lives: G.lives, n: G.letters.length, letters: G.letters }; }')
    def type_wrong():
        empty = page.evaluate('() => window.__atlas.G.typed.filter((c, i) => c == null && !window.__atlas.G.locked[i]).length')
        for _ in range(empty):
            page.locator('#keyboard .key[data-ch="z"]').click()
        page.clock.run_for(200)
    if not all(c == 'z' for c in g['letters']):
        type_wrong()
    if page.is_disabled('#btnCheck'):
        finding(env, 'F', 'alta', 'Números: con todas las casillas llenas tocando el teclado, «Check» sigue desactivado',
                [shot(page, outdir, 'check-desactivado')], donde='check-off')
        ctx.close(); return
    page.click('#btnCheck'); page.clock.run_for(1200)
    g2 = page.evaluate('() => window.__atlas.G.lives')
    if g2 != g['lives'] - 1:
        finding(env, 'F', 'alta', 'Números: una respuesta mal no quita un hueso', f"huesos {g['lives']} → {g2}", donde='hueso')
    for _ in range(g2):
        type_wrong()
        page.click('#btnCheck'); page.clock.run_for(1200)
    if not page.locator('#stage .overlay').count():
        finding(env, 'F', 'alta', 'Números: sin huesos no sale el aviso de volver a empezar', [shot(page, outdir, 'sin-huesos')], donde='sin-huesos')
    else:
        page.locator('#stage .overlay [data-a="p"]').click(); page.clock.run_for(600)
        g3 = page.evaluate('() => window.__atlas.G.lives')
        if g3 != g['lives']:
            finding(env, 'F', 'media', 'Números: tras «Try again» Atlas no recupera todos los huesos', f'{g3} de {g["lives"]}', donde='recupera')
        page.evaluate('() => window.__atlas.devSkip()'); page.clock.run_for(1600)
        perf = page.evaluate("() => { const G = window.__atlas.G; return window.__atlas.LE.L('en').perf[G.ex.n]; }")
        if perf and perf.get('fails', 0) < 1:
            finding(env, 'F', 'media', 'Números: un ejercicio fallado no se apunta como fallo (no volverá a salir más)', json.dumps(perf), donde='fails')
    flush_log(env, log, 'respuestas-mal')
    ctx.close()


def suite_profiles(env, browser, base, outdir):
    """Perfil de Feli: protegido y con código; los demás jugadores no lo pueden usar."""
    store = {'atlas-academy-players': json.dumps({'active': None, 'list': [{'id': 'p1', 'name': 'Feli', 'locked': True, 'pin': '2468'}, {'id': 'p2', 'name': 'Leo'}]}),
             'atlas-academy-v1:p1': json.dumps({'lastLang': 'en', 'langs': {}})}
    ctx, page, log = new_page(browser, base, storage=store)
    go(page, base, '')
    page.click('#play'); page.clock.run_for(400)
    if not page.locator('.pcard[data-id="p1"]').count():
        finding(env, 'F', 'bloqueante', '«Who is playing?» no enseña el perfil de Feli', donde='who')
        ctx.close(); return
    page.click('.pcard[data-id="p1"]'); page.clock.run_for(300)
    if not page.locator('.pinov').count():
        finding(env, 'F', 'bloqueante', 'El perfil de Feli entra sin pedir su código', donde='pin-falta')
    else:
        for k in '1111':
            page.click(f'.pk[data-k="{k}"]')
        page.clock.run_for(500)
        if page.evaluate('() => window.__atlas.LE.player() && window.__atlas.LE.player().id') == 'p1':
            finding(env, 'F', 'bloqueante', 'El perfil de Feli entra con un código equivocado', donde='pin-malo')
        for k in '2468':
            page.click(f'.pk[data-k="{k}"]')
        page.clock.run_for(800)
        if page.evaluate('() => window.__atlas.LE.player() && window.__atlas.LE.player().id') != 'p1':
            finding(env, 'F', 'bloqueante', 'El perfil de Feli no entra con su código correcto', [shot(page, outdir, 'pin-bueno')], donde='pin-bueno')
    # borrar a Feli manteniendo pulsado: no se puede sin modo admin
    dismiss(page)
    page.evaluate('() => window.__atlas.welcome()'); page.clock.run_for(300)
    page.click('#play'); page.clock.run_for(300)
    card = page.locator('.pcard[data-id="p1"]')
    if card.count():
        card.dispatch_event('pointerdown'); page.clock.run_for(1700)
        ov = page.locator('#stage .overlay .ovtitle').all_inner_texts()
        if not any('protected' in t for t in ov):
            finding(env, 'F', 'bloqueante', 'Mantener pulsado el perfil de Feli ofrece borrarlo (debería estar protegido)', ' / '.join(ov), [shot(page, outdir, 'borrar-feli')], donde='borrar-feli')
        page.locator('#stage .overlay').evaluate_all('os => os.forEach((o) => o.remove())')
        card.dispatch_event('pointerup')
    flush_log(env, log, 'perfiles')
    ctx.close()



# ---------------------------------------------------------------- F · compra, premios, Italiano, salir y volver
JS_SNAP = """() => { const A = window.__atlas, db = A.LE.db; return { sweets: A.RO.sweets(db).n, hats: A.HT.state(db).owned.slice(),
  ropa: A.RO.state(db).owned.slice(), topics: JSON.parse(JSON.stringify(db.topics || {})), langs: JSON.parse(JSON.stringify(db.langs || {})) }; }"""


def click_overlay(page, action):
    b = page.locator(f'#stage .overlay [data-a="{action}"]')
    if not b.count():
        return False
    b.last.click(); page.clock.run_for(900)
    return True


def wait_overlay(page, action, tries=40):
    """Espera de verdad (el archivo se lee fuera del reloj falso de la página) a que salga la tarjeta con ese botón."""
    for _ in range(tries):
        if page.locator(f'#stage .overlay [data-a="{action}"]').count():
            return True
        time.sleep(0.1)
        page.clock.run_for(100)
    return False


def suite_buy(env, browser, base, outdir):
    """Comprar una prenda de principio a fin desde el armario, como Feli: probar → cambiar → confirmar → ponérsela."""
    ctx, page, log = new_page(browser, base, storage=QA_PLAYER)
    go(page, base, '')
    item = page.evaluate("""() => { const A = window.__atlas, RO = A.RO, db = A.LE.db;
      const it = RO.ITEMS.filter((i) => !i.soon && !i.prize && RO.drawn(i)).sort((a, b) => a.price - b.price)[0]; if (!it) return null;
      RO.sweets(db).n = it.price - 1; RO.sweets(db).shown = it.price - 1; A.LE.save(); A.wardrobe(() => A.levels('en'), 'ropa'); return { id: it.id, price: it.price }; }""")
    page.clock.run_for(1200); dismiss(page)
    if not item:
        finding(env, 'F', 'aviso', 'Compra: no hay ninguna prenda a la venta con dibujo', donde='compra-nada'); ctx.close(); return
    iid, price = item['id'], item['price']
    # 1) con una galleta de menos: se puede probar, pero no comprar
    if not page.locator(f'[data-try="{iid}"]').count():
        finding(env, 'F', 'alta', f'Compra: «{iid}» está a la venta pero no tiene botón para probarla en el armario',
                [shot(page, outdir, 'compra-sin-boton')], donde='compra-try|' + iid); ctx.close(); return
    page.locator(f'[data-try="{iid}"]').first.click(); page.clock.run_for(900)
    if page.locator('#stage .overlay [data-a="swap"]').count():
        finding(env, 'F', 'bloqueante', f'Compra: con {price - 1} galletas deja cambiar «{iid}», que cuesta {price}',
                [shot(page, outdir, 'compra-sin-galletas')], donde='compra-sin-galletas')
    click_overlay(page, 'back')
    # 2) con galletas justas: probar → cambiar → «no» no gasta nada
    page.evaluate('p => { const A = window.__atlas; A.RO.sweets(A.LE.db).n = p; A.LE.save(); A.wardrobe(() => A.levels("en"), "ropa"); }', price)
    page.clock.run_for(900); dismiss(page)
    page.locator(f'[data-try="{iid}"]').first.click(); page.clock.run_for(900)
    if not click_overlay(page, 'swap'):
        finding(env, 'F', 'bloqueante', f'Compra: con {price} galletas no aparece el botón para cambiar «{iid}» ({price})',
                [shot(page, outdir, 'compra-sin-swap')], donde='compra-swap'); ctx.close(); return
    click_overlay(page, 'no')
    s = page.evaluate(JS_SNAP)
    if s['sweets'] != price or iid in s['ropa']:
        finding(env, 'F', 'bloqueante', 'Compra: decir «no» en la confirmación gasta las galletas o da la prenda',
                f"galletas {price} → {s['sweets']}, tiene la prenda: {iid in s['ropa']}", donde='compra-no')
    # 3) ahora sí: cambiar → sí → ponérsela
    page.locator(f'[data-try="{iid}"]').first.click(); page.clock.run_for(900)
    click_overlay(page, 'swap'); click_overlay(page, 'yes')
    s = page.evaluate(JS_SNAP)
    if s['sweets'] != 0:
        finding(env, 'F', 'bloqueante', f'Compra: las galletas no bajan lo que cuesta la prenda', f"{price} → {s['sweets']} (debía quedar 0)", donde='compra-precio')
    if iid not in s['ropa']:
        finding(env, 'F', 'bloqueante', f'Compra: tras confirmar, «{iid}» no queda en el armario de Atlas', donde='compra-tener')
    evid = shot(page, outdir, 'compra-nueva')
    click_overlay(page, 'p')                                 # «Ponérsela»
    worn = page.evaluate(f'() => window.__atlas.RO.wearing(window.__atlas.LE.db, "{iid}")')
    if not worn:
        finding(env, 'F', 'alta', f'Compra: «Wear it» no le pone «{iid}» a Atlas', [evid], donde='compra-poner')
    click_overlay(page, 'ok'); dismiss(page)
    # 4) no se puede volver a comprar, y sigue ahí al recargar
    page.evaluate('p => { const A = window.__atlas; A.RO.sweets(A.LE.db).n = p * 3; A.LE.save(); }', price)
    go(page, base, '')
    again = page.evaluate(f'() => window.__atlas.RO.canBuy(window.__atlas.LE.db, "{iid}")')
    s = page.evaluate(JS_SNAP)
    if again:
        finding(env, 'F', 'alta', f'Compra: «{iid}» se puede volver a comprar teniéndola', donde='compra-doble')
    if iid not in s['ropa']:
        finding(env, 'F', 'bloqueante', f'Compra: al recargar la app, «{iid}» desaparece del armario', donde='compra-recarga')
    flush_log(env, log, 'compra')
    ctx.close()


def finish_stage(page, lang, lid, stage=0):
    """Pone al jugador en la última lección de la etapa `stage` (o en la final con lid='…:final') y la juega. Devuelve (antes, después, fin)."""
    fin = lid.endswith(':final'); lid = lid.replace(':final', '')
    page.evaluate('l => window.__atlas.levels(l)', lang); page.clock.run_for(3000); dismiss(page)   # que acaben las tarjetas de la partida anterior
    page.evaluate('l => window.__atlas.levels(l)', lang); page.clock.run_for(300)
    if lid == 'numbers':
        page.evaluate("""([lang, fin, s]) => { const A = window.__atlas, LE = A.LE, st = LE.L(lang);
          if (fin) { st.stagesDone = 4; st.lesson = 0; } else { st.stagesDone = s; st.lesson = 3;
            for (let n = 1; n <= (s + 1) * 5; n++) st.perf[n] = { B: 2, C1: 1, C2: 1, fails: 0 }; }
          st.finalDone = false; st.current = null; LE.save(); A.game(lang); }""", [lang, fin, stage])
    else:
        page.evaluate("""([lang, id, fin, s]) => { const A = window.__atlas, LE = A.LE, db = LE.db, lv = window.LEVELS[lang].find((l) => l.id === id);
          const nl = ((lv.stageLessons && lv.stageLessons[s]) || lv).lessons.length; db.topics = db.topics || {}; db.topics[lang] = db.topics[lang] || {};
          db.topics[lang][id] = fin ? { stage: lv.stages.length, lesson: 0, finalDone: false, current: null } : { stage: s, lesson: nl - 1, finalDone: false, current: null };
          LE.save(); A.tgame(lang, id, true); }""", [lang, lid, fin, stage])
    before = page.evaluate(JS_SNAP)
    page.clock.run_for(800)
    if 'game' not in page.evaluate(JS_STATE)['screen']:
        return before, before, None
    end = play_session('?', page, f'{lang}/{lid}', Path(tempfile.mkdtemp()))
    page.clock.run_for(1500)
    return before, page.evaluate(JS_SNAP), end


def suite_prizes(env, browser, base, outdir, full=False, seed=0):
    """Premios al terminar etapa y nivel, con las reglas de decisiones.md, en TODOS los niveles:
    - fin de etapa: galletas de lección + etapa, y en inglés/catalán/castellano un gorro nuevo o la bolsa (si no quedan gorros);
    - final: +10 (REWARD.level) y la estrella;
    - en Francés solo bicornios; en Italiano solo premios del Italiano.
    Modo muestra: una etapa al azar + la final de cada nivel (etapa 1 en los números). --full: todas las etapas."""
    ctx, page, log = new_page(browser, base, storage=QA_PLAYER)
    go(page, base)
    R = page.evaluate('() => window.__atlas.RO.REWARD')
    fr_ok = set(page.evaluate("() => [...(window.__atlas.HT.FRENCH_ALL || [])]"))
    lv = page.evaluate("() => Object.entries(window.LEVELS).flatMap(([l, v]) => v.map((x) => [l, x.id, x.stages.length]))")
    rnd = random.Random(seed)
    cases = []
    for lang in ('en', 'ca', 'es'):
        for st in (range(4) if full else [rnd.randrange(4)]):
            cases.append((lang, 'numbers', st, False))
        cases.append((lang, 'numbers', 0, True))
    for lang, lid, n in lv:
        for st in (range(n) if full else [rnd.randrange(n)]):
            cases.append((lang, lid, st, False))
        cases.append((lang, lid, 0, True))
    for i, (lang, lid, st, fin) in enumerate(cases):
        if i and i % 12 == 0:                                 # jugador nuevo cada 12 partidas, para que no se acaben los gorros
            page.evaluate("() => { localStorage.removeItem('atlas-academy-v1:pqa'); }"); go(page, base)
        lab = f"{lang}/{lid} · {'final' if fin else f'fin de la etapa {st + 1}'}"
        b, a, end = finish_stage(page, lang, lid + (':final' if fin else ''), st)
        if end is None:
            finding(env, 'F', 'aviso', f'Premios: {lab} no se pudo jugar entera', donde='premio-nojugada|' + lab)
            continue
        got = a['sweets'] - b['sweets']
        new_hats = [h for h in a['hats'] if h not in b['hats']]
        need = R['level'] if fin else R['stage'] + R['lesson']   # la final no es lección: da solo lo del nivel
        if got < need:
            finding(env, 'F', 'alta', f'Premios: {lab} da solo {got} galletas (mínimo {need}: {"nivel" if fin else "lección + etapa"})',
                    json.dumps({'antes': b['sweets'], 'después': a['sweets']}), [shot(page, outdir, 'premio-' + re.sub(r'\W+', '-', lab))], donde='galletas|' + lab)
        if lang == 'fr':
            bad = [h for h in new_hats if h not in fr_ok]
            if bad:
                finding(env, 'F', 'alta', f'Premios: {lab} da gorros que no son bicornios: {bad}', 'Decisión de Gabriel: en Francés solo bicornios.', donde='fr-hats|' + lab)
        elif lang == 'it':
            bad = [h for h in new_hats if not h.startswith('gondolier')]
            if bad:
                finding(env, 'F', 'alta', f'Premios: {lab} da gorros que no son del Italiano: {bad}', donde='it-hats|' + lab)
        elif not new_hats and got < need + R.get('bag', 5):
            finding(env, 'F', 'alta', f'Premios: {lab} no da gorro ni bolsa', f'gorros nuevos: {new_hats}, galletas +{got}', donde='hat|' + lab)
        if fin:
            done = a['langs'][lang]['finalDone'] if lid == 'numbers' else a['topics'][lang][lid]['finalDone']
            if not done:
                finding(env, 'F', 'bloqueante', f'Premios: {lab} terminada y el nivel no queda con estrella', donde='star|' + lab)
        elif lid != 'numbers':
            t = a['topics'][lang][lid]
            if (t['stage'], t['lesson']) != (st + 1, 0):
                finding(env, 'F', 'alta', f'Premios: {lab}: tras la última lección no pasa a la etapa {st + 2}', json.dumps(t), donde='etapa|' + lab)
        dismiss(page)
    flush_log(env, log, 'premios')
    ctx.close()
    return len(cases)


def suite_italian_lock(env, browser, base, outdir):
    """Italiano cerrado hasta la estrella de Francés nivel 4 («Le temps et ma journée», fr-time); en la versión de Feli no se puede abrir antes."""
    ctx, page, log = new_page(browser, base, storage=QA_PLAYER)
    go(page, base, '')                                       # sin modo prueba: como Feli
    if not page.evaluate("() => (window.LEVELS.fr || []).some((l) => l.id === 'fr-time')"):
        finding(env, 'F', 'bloqueante', 'Italiano: ya no existe el nivel de Francés «fr-time», que es el que lo abre', donde='it-llave'); ctx.close(); return
    page.evaluate('() => window.__atlas.language()'); page.clock.run_for(800); dismiss(page)
    card = page.locator('#view .lcard[data-l="it"], #view .lcard[data-lang="it"], #view button:has-text("Italiano")').first
    if not card.count():
        finding(env, 'F', 'alta', 'Italiano: no aparece la tarjeta en Idiomas', [shot(page, outdir, 'it-sin-tarjeta')], donde='it-card'); ctx.close(); return
    card.click(); page.clock.run_for(900)
    if page.evaluate('() => document.documentElement.lang') == 'it':
        finding(env, 'F', 'bloqueante', 'Italiano: se puede entrar sin haber terminado Francés nivel 4', [shot(page, outdir, 'it-abierto')], donde='it-abierto')
    page.evaluate("""() => { const A = window.__atlas, db = A.LE.db; db.topics = db.topics || {}; db.topics.fr = db.topics.fr || {};
      db.topics.fr['fr-time'] = { stage: 99, lesson: 0, finalDone: true, current: null }; A.LE.save(); A.language(); }""")
    page.clock.run_for(900); dismiss(page)
    card = page.locator('#view .lcard[data-l="it"], #view .lcard[data-lang="it"], #view button:has-text("Italiano")').first
    card.click(); page.clock.run_for(1200); dismiss(page)
    if page.evaluate('() => document.documentElement.lang') != 'it':
        finding(env, 'F', 'bloqueante', 'Italiano: con la estrella de Francés nivel 4 sigue cerrado', [shot(page, outdir, 'it-cerrado')], donde='it-cerrado')
    flush_log(env, log, 'italiano')
    ctx.close()


def suite_resume(env, browser, base, outdir):
    """Salir a media lección (botón ✕ → «al mapa») y volver, también tras cerrar la app: sigue en el mismo ejercicio."""
    ctx, page, log = new_page(browser, base, storage=QA_PLAYER)
    go(page, base)
    lvs = page.evaluate("() => [['en', 'numbers'], ...Object.entries(window.LEVELS).map(([l, v]) => [l, v[0] && v[0].id]).filter((x) => x[1])]")
    for lang, lid in lvs:
        lab = f'{lang}/{lid}'
        if lid == 'numbers':
            page.evaluate("l => { const A = window.__atlas, st = A.LE.L(l); st.stagesDone = 0; st.lesson = 1; st.current = null; A.LE.save(); A.game(l); }", lang)
        else:
            page.evaluate("([l, id]) => { const A = window.__atlas, db = A.LE.db; db.topics = db.topics || {}; db.topics[l] = db.topics[l] || {}; db.topics[l][id] = { stage: 0, lesson: 1, finalDone: false, current: null }; A.LE.save(); A.tgame(l, id, true); }", [lang, lid])
        page.clock.run_for(800)
        for _ in range(2):                                    # dos ejercicios hechos
            if page.locator('#stage .overlay').count():
                dismiss(page)
            page.evaluate('() => window.__atlas.devSkip()'); page.clock.run_for(1600)
            click_overlay(page, 'p')
        page.locator('#stage .overlay').evaluate_all('os => os.forEach((o) => o.remove())')
        st0 = page.evaluate("() => { const G = window.__atlas.G; return { idx: G.cur.idx, plan: JSON.stringify(G.cur.plan).slice(0, 400) }; }")
        page.click('#btnClose'); page.clock.run_for(400)
        if not click_overlay(page, 's'):
            finding(env, 'F', 'alta', f'Salir a media lección ({lab}): el ✕ no ofrece volver al mapa', [shot(page, outdir, 'salir-' + lab.replace('/', '-'))], donde='salir|' + lab); continue
        if 'game' in page.evaluate(JS_STATE)['screen']:
            finding(env, 'F', 'alta', f'Salir a media lección ({lab}): sigue en el ejercicio', donde='salir2|' + lab); continue
        go(page, base)                                        # cerrar y abrir la app
        if lid == 'numbers':
            page.evaluate('l => window.__atlas.game(l)', lang)
        else:
            page.evaluate('([l, id]) => window.__atlas.tgame(l, id)', [lang, lid])
        page.clock.run_for(800)
        st1 = page.evaluate("() => { const G = window.__atlas.G; return { idx: G.cur.idx, plan: JSON.stringify(G.cur.plan).slice(0, 400) }; }")
        if st1['idx'] != st0['idx'] or st1['plan'] != st0['plan']:
            finding(env, 'F', 'alta', f'Salir y volver ({lab}): no sigue donde lo dejó', f"ejercicio {st0['idx'] + 1} → {st1['idx'] + 1}; misma lección: {st1['plan'] == st0['plan']}",
                    [shot(page, outdir, 'volver-' + lab.replace('/', '-'))], donde='volver|' + lab)
        end = play_session(env, page, f'{lab} · tras volver', outdir)
        if end is None:
            continue
    flush_log(env, log, 'salir-volver')
    ctx.close()



def open_panel(page):
    """Abre el panel PRUEBA (si no está ya abierto) quitando lo que haya encima."""
    if page.locator('#dvFile').count():
        return True
    dismiss(page)
    page.locator('.devbtn').click(); page.clock.run_for(400)
    return page.locator('#dvFile').count() > 0


def suite_backup(env, browser, base, outdir):
    """Copia de seguridad (panel PRUEBA, ?dev): guardar → la tableta pierde todo → cargar la copia → vuelve todo, de todos los jugadores.
    Un archivo que no es copia no toca nada."""
    ctx, page, log = new_page(browser, base, storage={})
    go(page, base, '?dev')
    page.evaluate("""() => { const A = window.__atlas, LE = A.LE; LE.addPlayer('Feli'); const f = LE.players.list[LE.players.list.length - 1]; LE.usePlayer(f.id);
      const st = LE.L('en'); st.stagesDone = 3; st.lesson = 2; A.RO.add(LE.db, 77); A.HT.give(LE.db, 'chef', true);
      LE.db.topics = { fr: { 'fr-greet': { stage: 2, lesson: 1, finalDone: true, current: null } } }; LE.save(); LE.setPin(f.id, '1357');
      LE.addPlayer('Leo'); const l = LE.players.list[LE.players.list.length - 1]; LE.usePlayer(l.id); LE.L('ca').stagesDone = 1; A.RO.add(LE.db, 5); LE.save(); }""")
    snap = "() => Object.fromEntries(Object.keys(localStorage).filter((k) => k.startsWith('atlas-academy')).sort().map((k) => [k, localStorage.getItem(k)]))"
    before = page.evaluate(snap)
    if not page.locator('.devbtn').count():
        finding(env, 'F', 'alta', 'Copia de seguridad: con ?dev no aparece el botón PRUEBA', donde='copia-boton'); ctx.close(); return
    open_panel(page)
    if not page.locator('#dvSave').count():
        finding(env, 'F', 'alta', 'Copia de seguridad: el panel PRUEBA no tiene «Guardar copia»', [shot(page, outdir, 'copia-panel')], donde='copia-save'); ctx.close(); return
    with page.expect_download() as dl:
        page.click('#dvSave')
    path = Path(tempfile.mkdtemp()) / dl.value.suggested_filename
    dl.value.save_as(str(path))
    if not re.match(r'atlas-academy-copia-\d{4}-\d{2}-\d{2}\.json$', path.name):
        finding(env, 'F', 'baja', f'Copia de seguridad: el archivo se llama «{path.name}»', donde='copia-nombre')
    # un archivo que no es copia: aviso y no cambia nada
    junk = path.with_name('no-es-copia.json'); junk.write_text('{"hola": 1}')
    page.evaluate('() => window.__atlas.welcome()'); page.clock.run_for(300)
    open_panel(page)
    page.set_input_files('#dvFile', str(junk)); time.sleep(0.5); page.clock.run_for(800)
    if page.evaluate(snap) != before:
        finding(env, 'F', 'bloqueante', 'Copia de seguridad: cargar un archivo que no es copia cambia los datos de la tableta', donde='copia-basura')
    dismiss(page)
    # la tableta lo pierde todo, y se carga la copia
    page.evaluate("() => { Object.keys(localStorage).forEach((k) => localStorage.removeItem(k)); }")
    go(page, base, '?dev')
    open_panel(page)
    page.set_input_files('#dvFile', str(path)); wait_overlay(page, 's')
    if not click_overlay(page, 's'):                          # «Cargar» (el «No» es el botón principal, para que no se cargue sin querer)
        finding(env, 'F', 'bloqueante', 'Copia de seguridad: al elegir la copia no sale «Cargar»', [shot(page, outdir, 'copia-cargar')], donde='copia-cargar'); ctx.close(); return
    after = page.evaluate(snap)
    for k, v in before.items():
        if k not in after:
            finding(env, 'F', 'bloqueante', f'Copia de seguridad: tras cargarla falta «{k}»', donde='copia-falta|' + k.split(':')[0])
            continue
        try:
            o, n = json.loads(v), json.loads(after[k])
        except Exception:
            continue
        for msg in lost(o, n, k):
            finding(env, 'F', 'bloqueante', 'Copia de seguridad: al cargarla se pierde progreso', msg, donde='copia-pierde|' + msg[:60])
    if 'game' in page.evaluate(JS_STATE)['screen'] or not page.locator('#play').count():
        finding(env, 'F', 'media', 'Copia de seguridad: tras cargarla no vuelve a la portada', donde='copia-portada')
    flush_log(env, log, 'copia')
    ctx.close()


JS_TIPS = r"""() => { const errs = [], seen = new Set(); const T = window.LEVEL_TIPS || {};
  const bad = (v) => typeof v === 'string' && (!v.trim() || /undefined|NaN|\[object|null(?![a-z])/.test(v));
  const wrongs = (a) => { a = String(a); return ['', 'z', a.slice(0, -1), a + 'z', 'z' + a.slice(1), a.split('').reverse().join(''), a.replace(/[aeiouàèéíòóú]/, 'x'), a.toUpperCase()]; };
  const E = (lang, id, where, msg) => { const k = lang + id + msg; if (!seen.has(k)) { seen.add(k); errs.push({ lang, id, where, msg }); } };
  const check = (lang, id, where, ex) => {
    if (ex.kind === 'problem') return (ex.steps || []).forEach((st) => check(lang, id, where, st));
    if (bad(ex.hint)) E(lang, id, where, 'pista vacía o rota: «' + ex.hint + '»');
    if (ex.optHints) { const o = (ex.options || []).map(String);
      Object.entries(ex.optHints).forEach(([k, v]) => { if (!o.includes(String(k))) E(lang, id, where, 'pista para una opción que no existe: «' + k + '»'); if (bad(v)) E(lang, id, where, 'pista de opción vacía o rota: «' + v + '»'); });
      if (String(ex.answer) in ex.optHints) E(lang, id, where, 'hay pista de «fallo» para la respuesta correcta «' + ex.answer + '»'); }
    if (ex.tips) { const f = T[ex.tips]; if (typeof f !== 'function') return E(lang, id, where, 'usa pistas «' + ex.tips + '», que no existen');
      wrongs(ex.answerText || ex.answer).forEach((w) => { let r; try { r = f(w, ex.answerText || ex.answer, ex); } catch (e) { return E(lang, id, where, `las pistas «${ex.tips}» revientan con «${w}»: ${e.message}`); }
        if (r != null && (typeof r !== 'string' || bad(r))) E(lang, id, where, `las pistas «${ex.tips}» devuelven algo roto con «${w}»: ${r}`); }); }
  };
  Object.entries(window.LEVELS).forEach(([lang, list]) => list.forEach((lv) => {
    for (let rep = 0; rep < 3; rep++) { lv.stages.forEach((_, s) => { const n = ((lv.stageLessons && lv.stageLessons[s]) || lv).lessons.length;
      for (let l = 0; l < n; l++) { try { lv.plan(s, l).forEach((ex) => check(lang, lv.id, `etapa ${s + 1} lección ${l + 1}`, ex)); } catch (e) {} } });
      try { lv.final().forEach((ex) => check(lang, lv.id, 'final', ex)); } catch (e) {} } }));
  return errs; }"""


def suite_hints(env, browser, base, outdir):
    """Pistas al fallar. 1) Datos: todas las pistas de todos los ejercicios de todos los niveles existen, no están vacías y
    las funciones de pistas no revientan con respuestas mal típicas. 2) Juego: en la primera lección de cada etapa de cada nivel,
    se falla cada ejercicio una vez como lo haría Feli: quita un hueso y Atlas dice algo con sentido (la pista, si la hay)."""
    ctx, page, log = new_page(browser, base, storage=QA_PLAYER)
    go(page, base)
    for e in page.evaluate(JS_TIPS):
        finding(env, 'C', 'alta' if 'revientan' in e['msg'] or 'no existen' in e['msg'] else 'media',
                f"Pistas {e['lang']}/{e['id']} · {e['where']}: {e['msg']}", donde=f"pista|{e['lang']}/{e['id']}|{e['msg'][:50]}")
    lv = page.evaluate("() => Object.entries(window.LEVELS).flatMap(([l, v]) => v.map((x) => [l, x.id, x.stages.length]))")
    for lang, lid, n in lv:
        for st in range(n):
            lab = f'{lang}/{lid} · etapa {st + 1}'
            page.evaluate("""([l, id, s]) => { const A = window.__atlas, db = A.LE.db; db.topics = db.topics || {}; db.topics[l] = db.topics[l] || {};
              db.topics[l][id] = { stage: s, lesson: 0, finalDone: false, current: null }; A.LE.save(); document.querySelectorAll('.overlay').forEach((o) => o.remove()); A.tgame(l, id, true); }""", [lang, lid, st])
            page.clock.run_for(800)
            for _ in range(40):
                if 'game' not in page.evaluate(JS_STATE)['screen']:
                    break
                dismiss(page)
                page.clock.run_for(3500)                      # «mira, tapa, escribe»: que pase la parte de mirar
                ex = page.evaluate("() => { const G = window.__atlas.G; return G.ex ? { kind: G.ex.kind, answer: G.ex.answer, free: !!G.free, hint: G.ex.hint || null, opt: G.ex.optHints || null, tips: G.ex.tips || null, lives: G.lives, idx: G.cur.idx, bonus: !!G.ex.bonus } : null; }")
                if not ex:
                    break
                said = page.evaluate("() => (document.getElementById('bubble') || {}).textContent || ''")
                acted = False
                if ex['kind'] == 'choice':
                    opts = page.locator('#choices .opt:not([disabled])')
                    for i in range(opts.count()):
                        if opts.nth(i).inner_text().strip() != str(ex['answer']).strip():
                            wrong = opts.nth(i).inner_text().strip(); opts.nth(i).click(); acted = True; break
                elif ex['kind'] in ('write', 'free') and page.locator('#keyboard .key[data-ch="z"]').count():
                    k = 3 if ex['free'] else page.evaluate('() => window.__atlas.G.typed.filter((c, i) => c == null && !window.__atlas.G.locked[i]).length')
                    if 'z' * max(k, 1) != str(ex['answer']).replace(' ', '')[:k]:
                        for _ in range(max(k, 1)):
                            page.locator('#keyboard .key[data-ch="z"]').click()
                        page.click('#btnCheck'); acted = True; wrong = 'z' * k
                if acted:
                    page.clock.run_for(300)
                    g = page.evaluate("() => ({ lives: window.__atlas.G.lives, hint: window.__atlas.G.hint, say: (document.getElementById('bubble') || {}).textContent || '' })")
                    where = f"{lab}, ejercicio {ex['idx'] + 1} ({ex['kind']})"
                    if g['lives'] != ex['lives'] - 1 and not page.locator('#stage .overlay').count():
                        finding(env, 'F', 'alta', f'Pistas: fallar no quita un hueso en {where}', f"huesos {ex['lives']} → {g['lives']}", donde='pista-hueso|' + lab + ex['kind'])
                    if re.search(r'undefined|NaN|\[object|null(?![a-z])', g['say']):
                        finding(env, 'F', 'alta', f'Pistas: Atlas dice un texto roto en {where}', g['say'], [shot(page, outdir, 'pista-rota')], donde='pista-rota|' + lab)
                    wanted = (ex['opt'] or {}).get(wrong) if ex['kind'] == 'choice' else None
                    wanted = wanted or (ex['hint'] if ex['kind'] in ('choice', 'free') else None)
                    if wanted and not g['hint']:
                        finding(env, 'F', 'media', f'Pistas: el ejercicio tiene pista para ese fallo y Atlas no la dice, en {where}', f'pista: {wanted}\\nAtlas dice: {g["say"]}', donde='pista-muda|' + lab + ex['kind'])
                    page.clock.run_for(1200)
                    dismiss(page)
                    if 'game' not in page.evaluate(JS_STATE)['screen']:
                        break
                page.evaluate('() => window.__atlas.devSkip()'); page.clock.run_for(1600)
                click_overlay(page, 'p')
        flush_log(env, log, f'pistas {lang}/{lid}')
    ctx.close()


def suite_seasons(env, browser, base, outdir):
    """Regalos de temporada en su fecha (reloj simulado), entrando como lo hace Feli («Let's play!» → su perfil):
    gorro de Papá Noel en diciembre (puesto), Corona de Reyes desde el 6 de enero, gorro de cumpleaños azul solo para Feli desde el
    3 de diciembre, nada fuera de temporada, y cada regalo una sola vez."""
    import datetime as dt
    def enter_at(when, name, pid):
        store = {'atlas-academy-players': json.dumps({'active': None, 'list': [{'id': pid, 'name': name}]}), f'atlas-academy-v1:{pid}': json.dumps({'lastLang': 'en', 'langs': {}})}
        ctx, page, log = new_page(browser, base, storage=store, when=when)
        go(page, base, '')
        page.click('#play'); page.clock.run_for(400)
        if page.locator(f'.pcard[data-id="{pid}"]').count():
            page.click(f'.pcard[data-id="{pid}"]')
        page.clock.run_for(2500)
        h = page.evaluate('() => { const s = window.__atlas.HT.state(window.__atlas.LE.db); return { owned: s.owned.slice(), worn: s.worn }; }')
        return ctx, page, log, h
    avail = None
    cases = [  # fecha, jugador, debe tener, no debe tener, lleva puesto uno de estos
        (dt.datetime(2026, 12, 1, 17), 'Feli', 'p1', ['santa'], ['party-blue', 'reyes'], ['santa']),
        (dt.datetime(2026, 12, 3, 17), 'Feli', 'p1', ['santa', 'party-blue'], ['reyes'], ['santa', 'party-blue']),
        (dt.datetime(2026, 12, 3, 17), 'Leo', 'p7', ['santa'], ['party-blue', 'reyes'], ['santa']),
        (dt.datetime(2027, 1, 6, 17), 'Leo', 'p7', ['santa', 'reyes'], ['party-blue'], ['santa', 'reyes']),
        (dt.datetime(2027, 7, 15, 17), 'Leo', 'p7', [], ['santa', 'reyes', 'party-blue'], [None]),
    ]
    for when, name, pid, must, mustnt, worn in cases:
        lab = f"{name} el {when:%d/%m/%Y}"
        ctx, page, log, h = enter_at(when, name, pid)
        if avail is None:
            avail = set(page.evaluate("() => window.__atlas.HT.LIST.filter((h) => window.__atlas.HT.available(h)).map((h) => h.id)"))
        for x in must:
            if x not in avail:
                finding(env, 'F', 'aviso', f'Temporada: «{x}» aún no se puede dar (le falta el dibujo); {lab} no lo recibirá', donde='temp-sin-dibujo|' + x)
            elif x not in h['owned']:
                finding(env, 'F', 'alta', f'Temporada: {lab} no recibe «{x}»', json.dumps(h), [shot(page, outdir, 'temporada-' + re.sub(r'\W+', '-', lab))], donde=f'temp-falta|{x}|{name}|{when:%m%d}')
        for x in mustnt:
            if x in h['owned']:
                finding(env, 'F', 'alta', f'Temporada: {lab} recibe «{x}», que no le toca', json.dumps(h), donde=f'temp-sobra|{x}|{name}|{when:%m%d}')
        wv = [w for w in worn if w is None or w in avail]
        if wv and h['worn'] not in wv:
            finding(env, 'F', 'media', f'Temporada: {lab} Atlas lleva «{h["worn"]}» (debería llevar puesto uno de {wv})', donde=f'temp-puesto|{name}|{when:%m%d}')
        # una sola vez: volver a entrar el mismo día no repite el regalo
        dismiss(page)
        st1 = page.evaluate('() => localStorage.getItem("atlas-academy-v1:' + pid + '")')
        go(page, base, ''); page.click('#play'); page.clock.run_for(400)
        if page.locator(f'.pcard[data-id="{pid}"]').count():
            page.click(f'.pcard[data-id="{pid}"]')
        page.clock.run_for(2500)
        again = page.evaluate("() => [...document.querySelectorAll('#stage .overlay')].length")
        h2 = page.evaluate('() => window.__atlas.HT.state(window.__atlas.LE.db).owned.slice()')
        if len(h2) != len(set(h2)):
            finding(env, 'F', 'alta', f'Temporada: {lab} tiene gorros repetidos al volver a entrar', json.dumps(h2), donde=f'temp-dup|{name}|{when:%m%d}')
        if must and again:
            finding(env, 'F', 'media', f'Temporada: {lab} vuelve a ver la tarjeta del regalo al entrar otra vez', [shot(page, outdir, 'temporada-repite')], donde=f'temp-repite|{name}|{when:%m%d}')
        flush_log(env, log, f'temporada {lab}')
        ctx.close()


# ---------------------------------------------------------------- B · pruebas de regresión de bugs reportados
# Cada bug confirmado deja aquí su prueba: falla con el bug y pasa sin él. Nombre = id del bug.
def bug_B_20261213_01(env, page, base):
    """Clip de Atlas con gorro que empieza a sonar cuando ya se ha salido del ejercicio → TypeError en placeTop."""
    page.evaluate("""() => { const A = window.__atlas; const id = A.HT.LIST.find((h) => A.HT.video('celebrate', h.id)).id;
      A.HT.give(A.LE.db, id, false); A.HT.wear(A.LE.db, id); const st = A.LE.L('en'); st.stagesDone = 0; st.lesson = 1; st.current = null; A.LE.save(); A.game('en'); }""")
    page.clock.run_for(500); page.evaluate('() => window.__atlas.devSkip()'); page.clock.run_for(100)
    has = page.evaluate("() => { window.__qaVid = document.getElementById('atlasVid'); return !!(window.__qaVid && window.__qaVid.onplaying); }")
    if not has:
        return 'no se pudo preparar (el clip no arrancó)'
    try:                                                     # que el vídeo tenga ya sus medidas, como cuando arranca de verdad
        page.wait_for_function('() => window.__qaVid.videoWidth > 0', timeout=8000)
    except Exception:
        return 'no se pudo preparar (el vídeo no cargó)'
    page.evaluate("() => window.__atlas.levels('en')"); page.clock.run_for(100)
    err = page.evaluate("() => { try { window.__qaVid.onplaying(); return null; } catch (e) { return String(e); } }")
    return err and f'Al salir del ejercicio, el clip con gorro sigue y lanza: {err}'


def bug_B_20261214_01(env, page, base):
    """«Quina hora és?»: «la hora de antes» con *de una* / *de onze* (dos quarts de una a la 1:30) debe dar la pista de los
    quarts, no la del apóstrofo; y a las 12:30, donde *una* es la hora buena, *dos quarts de una* sí da la del apóstrofo."""
    if not page.evaluate('() => !!window.CAHORA_TEST'):
        return None                                          # el nivel aún no está en este entorno
    bad = page.evaluate("""() => { const T = window.CAHORA_TEST, out = [];
      const times = T.S2.concat(T.S3, T.S4, T.FINAL.map((f) => [f[1], f[2]])).filter(([, m]) => m);
      times.forEach(([h, m]) => { const w = T.exprBefore(h, m).replace(/d’(una|onze)/, 'de $1'); if (w === T.exprBefore(h, m)) return;
        const r = T.tip(w, T.expr(h, m), { time: [h, m] }) || ''; if (!/^Els quarts/.test(r)) out.push(`${h}:${m} «${w}» → «${r}»`); });
      const r12 = T.tip('dos quarts de una', T.expr(12, 30), { time: [12, 30] }) || '';
      if (!/d’una/.test(r12)) out.push(`12:30 «dos quarts de una» → «${r12}» (debía ser la del apóstrofo)`);
      return out; }""")
    return bad and 'Pista equivocada para la hora de antes: ' + '; '.join(bad)


def bug_B_20261214_02(env, page, base):
    """Teclado libre con fila de acentos (ca, es, fr): la tecla «espai» no debe salirse por abajo de la pantalla (1280×800 y 1024×768)."""
    out = []
    for vp in VIEWPORTS.values():
        page.set_viewport_size({'width': vp[0], 'height': vp[1]})
        page.evaluate("""() => { const A = window.__atlas, db = A.LE.db; db.topics = db.topics || {}; db.topics.ca = db.topics.ca || {};
          db.topics.ca['ca-apostrof'] = { stage: 0, lesson: 2, finalDone: false, current: null }; A.LE.save();
          document.querySelectorAll('.overlay').forEach((o) => o.remove()); A.tgame('ca', 'ca-apostrof', true); }""")
        page.clock.run_for(1200); dismiss(page); page.clock.run_for(3500)
        r = page.evaluate("""() => { const k = document.querySelector('#keyboard .key[data-ch=" "]'); if (!k) return null;
          return Math.round(k.getBoundingClientRect().bottom - document.getElementById('stage').getBoundingClientRect().bottom); }""")
        if r is None:
            return 'no se pudo preparar (no hay tecla de espacio en «L’apòstrof», Escriu-ho)'
        if r > 1:
            out.append(f'{vp[0]}×{vp[1]}: {r} px por debajo')
    return out and 'La tecla «espai» se sale de la pantalla: ' + ', '.join(out)


def bug_B_20261215_01(env, page, base):
    """Sin huesos en la final de un nivel por tema: la tarjeta no puede decir «10 new numbers» / «10 números nuevos» / «10 nombres nous»."""
    out = []
    for lang, lid in (('en', 'aan'), ('es', 'cqz'), ('ca', 'ca-apostrof')):
        if not page.evaluate('([l, i]) => (window.LEVELS[l] || []).some((x) => x.id === i)', [lang, lid]):
            return f'no se pudo preparar (no existe {lang}/{lid})'
        page.evaluate("""([l, i]) => { const A = window.__atlas, db = A.LE.db; db.topics = db.topics || {}; db.topics[l] = db.topics[l] || {};
          db.topics[l][i] = { stage: window.LEVELS[l].find((x) => x.id === i).stages.length, lesson: 0, finalDone: false, current: null }; A.LE.save();
          document.querySelectorAll('.overlay').forEach((o) => o.remove()); A.tgame(l, i, true); }""", [lang, lid])
        page.clock.run_for(600); dismiss(page)
        for _ in range(5):
            page.keyboard.press('z'); page.keyboard.press('z'); page.keyboard.press('Enter'); page.clock.run_for(1200)
        txt = page.evaluate("() => [...document.querySelectorAll('#stage .overlay')].map((o) => o.innerText).join(' ')").replace('\n', ' ')
        if not txt:
            return f'no se pudo preparar (no sale la tarjeta de «sin huesos» en {lang}/{lid})'
        if re.search(r'\bnumbers\b|\bnúmeros\b|\bnombres\b', txt, re.I):
            out.append(f'{lang}/{lid}: «{txt}»')
    return out and 'La final de un nivel de palabras habla de números: ' + '; '.join(out)


def bug_B_20261215_02(env, page, base):
    """Fallar, salir y volver (cerrando la app): huesos llenos, pero la palabra no es perfecta. Sin haber fallado, sí lo es."""
    out = []
    for lang, lid in (('ca', 'ca-apostrof'), ('en', 'numbers')):
        for fail in (True, False):
            if lid == 'numbers':
                page.evaluate("l => { const A = window.__atlas, st = A.LE.L(l); st.stagesDone = 0; st.lesson = 1; st.current = null; A.LE.save(); A.game(l); }", lang)
            else:
                if not page.evaluate('([l, i]) => (window.LEVELS[l] || []).some((x) => x.id === i)', [lang, lid]):
                    return f'no se pudo preparar (no existe {lang}/{lid})'
                page.evaluate("""([l, i]) => { const A = window.__atlas, db = A.LE.db; db.topics = db.topics || {}; db.topics[l] = db.topics[l] || {};
                  db.topics[l][i] = { stage: 0, lesson: window.LEVELS[l].find((x) => x.id === i).lessons.length - 1, finalDone: false, current: null }; A.LE.save(); A.tgame(l, i, true); }""", [lang, lid])
            page.clock.run_for(800); dismiss(page)
            get = "() => { const G = window.__atlas.G; return { idx: G.cur.idx, lives: G.lives, max: G.max, perfect: G.cur.perfect, n: (G.letters || []).length }; }"
            g0 = page.evaluate(get)
            if fail:
                for _ in range(1 if lid != 'numbers' else g0['n']):
                    page.keyboard.press('z')
                page.keyboard.press('Enter'); page.clock.run_for(1200)
                if page.evaluate(get)['lives'] != g0['max'] - 1:
                    return f'no se pudo preparar (el fallo no gasta hueso en {lang}/{lid})'
            page.click('#btnClose'); page.clock.run_for(400)
            if not click_overlay(page, 's'):
                return f'no se pudo preparar (el ✕ no ofrece salir en {lang}/{lid})'
            go(page, base)
            page.evaluate("([l, i]) => { const A = window.__atlas; i === 'numbers' ? A.game(l) : A.tgame(l, i); }", [lang, lid]); page.clock.run_for(800); dismiss(page)
            g1 = page.evaluate(get)
            page.evaluate('() => window.__atlas.devSkip()'); page.clock.run_for(1600)
            g2 = page.evaluate(get)
            if g1['idx'] != g0['idx'] or g1['lives'] != g1['max']:
                out.append(f"{lang}/{lid}: al volver, ejercicio {g1['idx'] + 1} con {g1['lives']}/{g1['max']} huesos")
            won = g2['perfect'] - g1['perfect']
            if won != (0 if fail else 1):
                out.append(f"{lang}/{lid}: {'tras fallar' if fail else 'sin fallar'}, salir y volver, la palabra {'sí' if won else 'no'} cuenta como perfecta")
            page.evaluate("() => document.querySelectorAll('#stage .overlay').forEach((o) => o.remove())")
    return '; '.join(out)


def bug_B_20261219_01(env, page, base):
    """Al sumarse galletas en la pantalla de niveles, el contador se queda en su sitio (arriba a la derecha) en 1280×800 y 1024×768."""
    out = []
    pos = """() => { const e = document.getElementById('sweets'); if (!e) return null; const r = e.getBoundingClientRect(), s = document.getElementById('stage').getBoundingClientRect();
      return [Math.round(r.left - s.left), Math.round(r.top - s.top)]; }"""
    for vp in VIEWPORTS.values():
        page.set_viewport_size({'width': vp[0], 'height': vp[1]}); page.wait_for_timeout(300); page.clock.run_for(500)   # que la pantalla se reescale antes de medir
        page.evaluate("() => { const A = window.__atlas; document.querySelectorAll('.overlay').forEach((o) => o.remove()); A.RO.add(A.LE.db, 7); A.LE.save(); A.levels('en'); }")
        page.clock.run_for(60); a = page.evaluate(pos); page.clock.run_for(3000); z = page.evaluate(pos)
        n = page.evaluate("() => { const c = window.__atlas.RO.sweets(window.__atlas.LE.db); return [c.shown, c.n]; }")
        if not a or not z or n[0] != n[1]:
            return f'no se pudo preparar (contador {a} → {z}, galletas enseñadas {n})'
        if abs(a[1] - z[1]) > 3 or z[0] < a[0] - 60:
            out.append(f'{vp[0]}×{vp[1]}: de {a} a {z}')
    return out and 'El contador de galletas cambia de sitio al sumar: ' + '; '.join(out)


JS_WIDE = """(n) => { const o = []; for (const [l, v] of Object.entries(window.LEVELS)) for (const x of v) { const by = {};
  for (let r = 0; r < 12; r++) x.stages.forEach((_, s) => { const m = ((x.stageLessons && x.stageLessons[s]) || x).lessons.length;
    for (let k = 0; k < m; k++) x.plan(s, k).forEach((e) => { if (e.kind === 'write' && !e.answer.includes('|') && e.answer.length >= n && !by[e.answer.length]) by[e.answer.length] = { l, id: x.id, s, k, e }; }); });
  o.push(...Object.values(by)); } return o; }"""
JS_WIDE_OPEN = """(c) => { const A = window.__atlas, db = A.LE.db; document.querySelectorAll('#stage .overlay').forEach((o) => o.remove());
  db.topics = db.topics || {}; db.topics[c.l] = db.topics[c.l] || {};
  db.topics[c.l][c.id] = { stage: c.s, lesson: c.k, finalDone: false, current: { final: false, stage: c.s, lesson: c.k, plan: [c.e, c.e], idx: 0, perfect: 0, bonesLeft: 5 } };
  A.tgame(c.l, c.id); document.querySelectorAll('#stage .overlay').forEach((o) => o.remove()); }"""


def wide_words(page, n, vp, measure):
    """Abre en cada nivel una palabra con casillas de cada largo (de n casillas en adelante) y la mide; devuelve lo que falla."""
    out, cases = [], page.evaluate(JS_WIDE, n)
    if not cases:
        return 'no se pudo preparar (ninguna palabra larga con casillas)'
    page.set_viewport_size({'width': vp[0], 'height': vp[1]}); page.wait_for_timeout(300); page.clock.run_for(500)
    for c in cases:
        page.evaluate(JS_WIDE_OPEN, c); page.clock.run_for(600)
        if page.evaluate("() => !document.getElementById('btnCheck')"):
            return f"no se pudo preparar ({c['l']}/{c['id']} «{c['e']['answer']}» no abre)"
        r = measure(c)
        if r:
            out.append(f"{c['l']}/{c['id']} «{c['e']['answer']}» {r}")
    return '; '.join(out)


def bug_B_20261219_02(env, page, base):
    """La fila de casillas de las palabras más largas cabe en la pantalla (la primera casilla no se corta por la izquierda)."""
    def measure(c):
        x = page.evaluate("""() => { const s = document.getElementById('stage').getBoundingClientRect(); let l = 1e9;
          document.getElementById('btnCheck').parentElement.querySelectorAll('*').forEach((e) => { const r = e.getBoundingClientRect(); if (r.width) l = Math.min(l, r.left - s.left); }); return Math.round(l); }""")
        return x < -1 and f'se sale {-x} px por la izquierda'
    return wide_words(page, 13, VIEWPORTS['tableta'], measure)


def bug_B_20261219_03(env, page, base):
    """Al fallar una palabra larga, el globo con la pista no tapa el botón «Check» (se admiten 8 px de roce)."""
    def measure(c):
        x = page.evaluate("""() => { const a = document.getElementById('btnCheck').getBoundingClientRect(), s = document.getElementById('stage').getBoundingClientRect();
          return Math.round(a.right - s.left); }""")
        return x > 926 + 8 and f'«Check» llega a {x} px y el globo empieza en 926'   # 926: borde izquierdo del globo a todo su ancho
    return wide_words(page, 13, VIEWPORTS['tableta'], measure)


# ---- «El reto de Atlas» (D-20261219-reto-atlas) ----
def reto_open(page, stars, day=None):
    """Da la estrella a los niveles `stars` y abre el reto de hoy. Devuelve False si esta versión aún no tiene el reto (prod hasta que salga)."""
    if not page.evaluate('() => !!window.RETO'):
        return False
    page.evaluate("""(l) => { const A = window.__atlas, db = A.LE.db; db.topics = {}; delete db.reto; document.querySelectorAll('#stage .overlay').forEach((o) => o.remove());
      l.forEach(([g, i]) => { db.topics[g] = db.topics[g] || {}; db.topics[g][i] = { stage: window.LEVELS[g].find((x) => x.id === i).stages.length, lesson: 0, finalDone: true, current: null }; });
      A.LE.save(); A.reto(); }""", stars)
    page.clock.run_for(800)
    return True


def reto_fail(page):
    """Falla una vez el ejercicio abierto (casillas o línea libre). Devuelve si ha gastado hueso."""
    n = page.evaluate("() => { const G = window.__atlas.G; return G.ex.kind === 'free' ? 3 : G.ex.kind === 'write' ? G.typed.filter((c, i) => c == null && !G.locked[i]).length : 0; }")
    a = page.evaluate('() => window.__atlas.G.lives')
    for _ in range(n):
        page.keyboard.press('z')
    page.keyboard.press('Enter'); page.clock.run_for(1400)
    return page.evaluate('() => window.__atlas.G.lives') == a - 1


def reto_next(page):
    if not click_overlay(page, 'p'):
        page.evaluate('() => window.__atlas.devSkip()')
    page.clock.run_for(1700)


RETO_CA_ES = [['ca', 'ca-essa'], ['es', 'comoes']]


def bug_B_20261220_01(env, page, base):
    """Cerrar la app con la tarjeta del último acierto del reto delante: la tarjeta de idiomas no dice «Question 11 of 10»."""
    if not reto_open(page, RETO_CA_ES):
        return ''
    for _ in range(60):
        if page.evaluate('() => window.__atlas.G.cur.idx >= window.__atlas.G.cur.plan.length'):
            break
        reto_next(page)
    else:
        return 'no se pudo preparar (el reto no llega al último ejercicio)'
    go(page, base); page.evaluate('() => window.__atlas.language()'); page.clock.run_for(500)
    t = page.locator('.reto').inner_text()
    m = re.search(r'(\d+) of (\d+)', t)
    return m and int(m[1]) > int(m[2]) and f'la tarjeta dice «{m[0]}»'


def bug_B_20261220_02(env, page, base):
    """Un reto a medias con un ejercicio que la versión nueva ya no tiene: fallarlo y acertarlo no deja la partida parada."""
    if not reto_open(page, RETO_CA_ES):
        return ''
    page.evaluate("() => { const r = window.__atlas.G.cur.plan[0].reto; delete window.RETO.pool(r.lang, r.id)[r.key]; }")   # como si la versión nueva no lo tuviera
    if not reto_fail(page):
        return 'no se pudo preparar (el fallo no gasta hueso)'
    err = page.evaluate("() => { try { window.__atlas.devSkip(); return ''; } catch (e) { return String(e); } }"); page.clock.run_for(1700)
    idx = page.evaluate('() => window.__atlas.G.cur.idx')
    return (err or idx != 1) and f'al acertar, el reto no avanza (ejercicio {idx + 1}): {err}'


def bug_B_20261220_03(env, page, base):
    """Pantalla final del reto: una respuesta de dos huecos no sale pegada («wider than the widest»)."""
    if not reto_open(page, [['en', 'compare']]):
        return ''
    page.evaluate("""() => { const A = window.__atlas, c = A.G.cur, p = window.RETO.pool('en', 'compare'), e = Object.values(p).find((x) => String(x.ex.answer).includes('|'));
      c.plan = [Object.assign({}, e.ex, { noBuy: true, reto: { lang: 'en', id: 'compare', key: e.key, stage: e.stage } })]; c.idx = 0; A.LE.save(); A.reto(); }"""); page.clock.run_for(800)
    ans = page.evaluate('() => window.__atlas.G.ex.answer')
    if not reto_fail(page):
        return 'no se pudo preparar (el fallo no gasta hueso)'
    for _ in range(4):
        if page.locator('.rback').count():
            break
        reto_next(page)
    got = page.locator('.rback').inner_text() if page.locator('.rback').count() else None
    if got is None:
        return 'no se pudo preparar (no sale la pantalla final con lo fallado)'
    return ans.replace('|', ' ') in got and f'«These come back tomorrow» dice «{got.strip()}»'


def bug_B_20261221_01(env, page, base):
    """«Fractions»: un cero delante de la cifra buena (03 sobre 8 en 3/8) no es «la misma cantidad» ni borra lo escrito."""
    ok = page.evaluate("""() => { const A = window.__atlas, db = A.LE.db, lv = window.LEVELS.en.find((x) => x.id === 'fractions'); if (!lv) return false;
      let ex; for (let r = 0; r < 12 && !ex; r++) ex = lv.plan(1, 1).find((x) => x.id === 'fb-3-8');
      if (!ex) return false; document.querySelectorAll('#stage .overlay').forEach((o) => o.remove());
      db.topics = db.topics || {}; db.topics.en = db.topics.en || {}; db.topics.en.fractions = { stage: 1, lesson: 1, finalDone: false, current: null };
      A.tgame('en', 'fractions', true); A.G.cur.plan = [ex]; A.G.cur.idx = 0; A.LE.save(); A.tgame('en', 'fractions'); return A.G.ex.id === 'fb-3-8'; }""")
    if not ok:
        return ''                                  # el nivel no está en esta versión
    page.clock.run_for(600)
    key = "(k) => document.dispatchEvent(new KeyboardEvent('keydown', { key: k, bubbles: true, cancelable: true }))"
    for g, v in (('top', '03'), ('bot', '8')):
        page.evaluate("(g) => { window.__atlas.G.fr.act = g; }", g)
        for ch in v:
            page.evaluate(key, ch)
    page.evaluate(key, 'Enter'); page.clock.run_for(100)
    say = page.evaluate("() => ((document.getElementById('bubble') || {}).innerText || '').replace(/\\s+/g, ' ')")
    return 'same amount' in say and f'03 sobre 8 (la buena, 3/8, con un cero delante): Atlas dice «{say}» y borra los dos huecos'


def bug_B_20261220_04(env, page, base):
    """Tarjeta de cambio de idioma del reto en francés: el «!» no se queda solo en la segunda línea (espacio que no se parte, ancho real de la tarjeta)."""
    if not reto_open(page, [['en', 'compare'], ['fr', 'fr-greet']]):
        return ''
    for _ in range(40):
        if page.locator('.retoturn').count():
            break
        reto_next(page)
    else:
        return 'no se pudo preparar (no sale la tarjeta de cambio de idioma)'
    # sin las fuentes reales la línea puede caber: se mira que no haya un espacio normal delante del signo
    if page.evaluate("() => window.__atlas.G.lang") != 'fr':          # ha tocado primero francés: se abre la otra
        page.evaluate("""() => { const c = window.__atlas.LE.db.reto.cur, f = c.plan.filter((x) => x.reto.lang === 'fr'), o = c.plan.filter((x) => x.reto.lang !== 'fr');
          c.plan = [...o, ...f]; c.idx = o.length - 1; window.__atlas.LE.save(); document.querySelectorAll('#stage .overlay').forEach((x) => x.remove()); window.__atlas.reto(); }"""); page.clock.run_for(800)
        for _ in range(4):
            if page.locator('.retoturn').count():
                break
            reto_next(page)
    if not page.locator('.retoturn').count() or page.evaluate("() => window.__atlas.G.lang") != 'fr':
        return 'no se pudo preparar (no sale la tarjeta en francés)'
    t = page.evaluate("() => document.querySelector('.retoturn .ovtitle').textContent")
    nowrap = page.evaluate("() => /nowrap/.test(getComputedStyle(document.querySelector('.retoturn .ovtitle')).whiteSpace) || !!document.querySelector('.retoturn .ovtitle .nw')")
    return ' !' in t and not nowrap and f'«{t}»: el signo puede quedarse solo en otra línea'


JS_RETO_SIM = r"""() => { const R = window.RETO, errs = new Set(), db = { topics: {} }; let max = 0;
  for (const [l, v] of Object.entries(window.LEVELS)) { db.topics[l] = {}; for (const x of v) db.topics[l][x.id] = { finalDone: true }; }
  for (let d = 1; d <= 40; d++) {
    const c = R.open(db); if (!c) { errs.add(`día ${d}: no hay reto`); break; }
    const P = c.plan, L = P.map((x) => x.reto.lang), by = {}; P.forEach((x) => { const k = x.reto.lang + '/' + x.reto.id; by[k] = (by[k] || 0) + 1; });
    if (P.length !== 10) errs.add(`${P.length} ejercicios en vez de 10`);
    if (new Set(L).size !== 2 || L.slice(0, 5).some((x) => x !== L[0]) || L.slice(5).some((x) => x !== L[5])) errs.add('no son 5 de un idioma y 5 de otro');
    if (P.filter(R.isLong).length > 2) errs.add('más de 2 cuentas largas');
    if (new Set(P.map((x) => x.reto.lang + x.reto.id + x.reto.key)).size !== P.length) errs.add('un ejercicio repetido');
    if (Math.max(...Object.values(by)) > 4 && window.LEVELS[L[0]].length > 2 && window.LEVELS[L[5]].length > 2) errs.add('más de 4 del mismo nivel');
    if (P.some((x) => x.reto.id === 'letter' || !['write', 'free', 'column', 'problem', 'split', 'frac'].includes(x.kind))) errs.add('un ejercicio que no puede entrar');
    const bad = P[(d * 3) % 10], k = `${bad.reto.lang}/${bad.reto.id}/${bad.reto.key}`;
    P.forEach((x) => R.result(db, x, x !== bad)); R.finish(db);
    if (R.open(db)) errs.add('se puede repetir el mismo día');
    const t = db.reto.it[k]; if (!t || t.s !== 0 || t.d !== R.plus(R.today(), 1) || !t.f) errs.add('lo fallado no queda para mañana');
    R.nextDay(db); if (R.waiting(db)[0] === undefined) errs.add('al día siguiente no espera nada');
    max = Math.max(max, R.waiting(db).length);
  }
  return [...errs]; }"""


def suite_reto(env, browser, base, outdir):
    """«El reto de Atlas»: 40 días simulados con todos los niveles ganados (reglas de la ficha) y un reto jugado entero:
    tarjeta, cambio de idioma, fallar, salir y volver, 1 galleta una sola vez y tarjeta en verde."""
    ctx, page, log = new_page(browser, base, storage=QA_PLAYER)
    go(page, base)
    if page.evaluate('() => !!window.RETO'):
        bad = lambda t, d='': finding(env, 'F', 'alta', f'El reto de Atlas: {t}', d, [shot(page, outdir, 'reto')], donde='reto|' + t[:60])
        page.evaluate('() => window.__atlas.language()'); page.clock.run_for(400)
        if page.locator('.reto').count():
            bad('la tarjeta sale sin ningún nivel ganado')
        for e in page.evaluate(JS_RETO_SIM):
            bad(e, '40 días simulados')
        sweets = '() => window.__atlas.RO.sweets(window.__atlas.LE.db).n'
        reto_open(page, RETO_CA_ES); n0 = page.evaluate(sweets)
        if not reto_fail(page):
            bad('fallar no gasta un hueso')
        page.click('#btnClose'); page.clock.run_for(400); click_overlay(page, 's'); page.clock.run_for(400)
        go(page, base); page.evaluate('() => window.__atlas.reto()'); page.clock.run_for(800)
        turns = 0
        for _ in range(80):
            if 'game' not in page.evaluate(JS_STATE)['screen']:
                break
            turns += page.locator('.retoturn').count(); reto_next(page)
        if not page.locator('.rend').count():
            bad('no llega a la pantalla final')
        else:
            txt = page.locator('#view').inner_text()
            if '9 / 10' not in txt:
                bad('fallar uno, salir y volver no deja 9 de 10 a la primera', txt)
            if turns != 1:
                bad(f'la tarjeta de cambio de idioma sale {turns} veces')
            page.click('#go'); page.clock.run_for(2500)
            page.evaluate('() => window.__atlas.reto()'); page.clock.run_for(800)
            if page.evaluate(sweets) != n0 + 1:
                bad('no da exactamente 1 galleta', f'{n0} → {page.evaluate(sweets)}')
            if not page.locator('.reto.done').count():
                bad('terminado, la tarjeta no sale hecha o se puede repetir hoy')
    flush_log(env, log, 'reto')
    ctx.close()


def suite_typical(env, browser, base, outdir):
    """Errores típicos de las fichas (pruebas/errores-tipicos.json: [id del ejercicio, lo que escribe Feli, ¿pierde hueso?, trozo de la pista]).
    Se teclean en el juego y se mira el hueso y lo que dice Atlas; después, la respuesta buena se acepta. Los niveles que no están en esta versión se saltan."""
    ctx, page, log = new_page(browser, base, storage=QA_PLAYER)
    go(page, base)
    key = "(k) => document.dispatchEvent(new KeyboardEvent('keydown', { key: k, bubbles: true, cancelable: true }))"   # también las letras con tilde
    for level, cases in json.loads((QA / 'pruebas' / 'errores-tipicos.json').read_text(encoding='utf-8')).items():
        lang, lid = level.split('/')
        if not page.evaluate("([l, i]) => window.LEVELS[l].some((x) => x.id === i)", [lang, lid]):
            continue
        for eid, typed, loses, says in cases:
            where = f'{level} «{eid}», escribe «{typed}»'
            ok = page.evaluate("""([l, id, eid0]) => { const A = window.__atlas, db = A.LE.db, lv = window.LEVELS[l].find((x) => x.id === id);
              const [eid, at] = eid0.split('@'), only = at ? at.split('.').map((x) => Number(x) - 1) : null;   // «id@2.2»: solo en la etapa 2, lección 2
              let ex = only ? null : lv.final().find((x) => x.id === eid);
              for (let r = 0; r < 12 && !ex; r++) lv.stages.forEach((_, s) => ((lv.stageLessons && lv.stageLessons[s]) || lv).lessons.forEach((_, n) => { if (!only || (only[0] === s && only[1] === n)) ex = ex || lv.plan(s, n).find((x) => x.id === eid && x.kind !== 'choice' && x.kind !== 'problem'); }));
              if (!ex) return false;
              document.querySelectorAll('#stage .overlay').forEach((o) => o.remove());
              db.topics = db.topics || {}; db.topics[l] = db.topics[l] || {}; db.topics[l][id] = { stage: 0, lesson: 1, finalDone: false, current: null };
              A.tgame(l, id, true); A.G.cur.plan = [ex]; A.G.cur.idx = 0; A.LE.save(); A.tgame(l, id); return A.G.ex.id === eid; }""", [lang, lid, eid])
            frac = page.evaluate('() => !!window.__atlas.G.fr')   # «Fractions»: «arriba/abajo», cada hueco tocándolo y con el teclado de cifras
            fgap = "(g) => { const G = window.__atlas.G; if (G.ex.gaps.includes(g) && !G.fr.ok[g]) { G.fr.act = g; return true; } return false; }"
            if not ok:
                finding(env, 'F', 'aviso', f'Errores típicos: no se pudo abrir {where}', donde='tipico|' + where); continue
            page.clock.run_for(600)
            write = page.evaluate("() => { const G = window.__atlas.G; return G.free ? 0 : G.locked.filter(Boolean).length; }")   # en casillas, las letras dadas no se escriben
            lives = page.evaluate('() => window.__atlas.G.lives')
            if frac:
                for g, v in zip(('top', 'bot'), typed.split('/')):
                    if page.evaluate(fgap, g):
                        for ch in v:
                            page.evaluate(key, ch)
            else:
                for ch in typed[write:]:
                    page.evaluate(key, ch)
            page.evaluate(key, 'Enter'); page.clock.run_for(60)
            g = page.evaluate("() => ({ lives: window.__atlas.G.lives, done: window.__atlas.G.done, say: ((document.getElementById('bubble') || {}).innerText || '').replace(/\\s+/g, ' ') })")
            if g['done'] or (g['lives'] == lives - 1) != loses or says.lower() not in g['say'].lower():
                finding(env, 'F', 'alta', f'Errores típicos: {where} y no sale lo de la ficha', f"esperado: {'pierde' if loses else 'no pierde'} hueso, «{says}»\nhuesos {lives} → {g['lives']}, Atlas dice «{g['say']}»",
                        [shot(page, outdir, 'tipico')], donde='tipico|' + where)
            page.clock.run_for(1000)
            page.evaluate("() => { const G = window.__atlas.G; if (G.free) G.typed = []; }")
            if frac:
                for g in ('top', 'bot'):
                    if page.evaluate(fgap, g):
                        for ch in page.evaluate('(g) => window.__atlas.G.ex[g]', g):
                            page.evaluate(key, ch)
            else:
                left = page.evaluate("() => { const G = window.__atlas.G; return G.free ? [...G.ex.answer] : G.letters.filter((c, i) => !G.locked[i]); }")
                for ch in left:
                    page.evaluate(key, ch)
            page.evaluate(key, 'Enter'); page.clock.run_for(60)
            if not page.evaluate('() => window.__atlas.G.done'):
                finding(env, 'F', 'alta', f'Errores típicos: la respuesta buena no se acepta en {level} «{eid}»', donde='tipico-buena|' + level + eid)
            page.clock.run_for(1200)
    flush_log(env, log, 'errores típicos')
    ctx.close()


def bug_B_20261224_01(env, page, base):
    """«Números hasta 1000»: el femenino (quinientas) en «Escribe con ayuda» (casillas, etapa 1) no quita hueso, como en «Escribe»."""
    ok = page.evaluate("""() => { const A = window.__atlas, db = A.LE.db, lv = window.LEVELS.es.find((x) => x.id === 'es-numeros1000'); if (!lv) return false;
      let ex; for (let r = 0; r < 12 && !ex; r++) ex = lv.plan(0, 1).find((x) => x.id === 'c500');
      if (!ex) return false; document.querySelectorAll('#stage .overlay').forEach((o) => o.remove());
      db.topics = db.topics || {}; db.topics.es = db.topics.es || {}; db.topics.es['es-numeros1000'] = { stage: 0, lesson: 1, finalDone: false, current: null };
      A.tgame('es', 'es-numeros1000', true); A.G.cur.plan = [ex]; A.G.cur.idx = 0; A.LE.save(); A.tgame('es', 'es-numeros1000'); return A.G.ex.id === 'c500'; }""")
    if not ok:
        return ''                                  # el nivel no está en esta versión
    page.clock.run_for(600)
    key = "(k) => document.dispatchEvent(new KeyboardEvent('keydown', { key: k, bubbles: true, cancelable: true }))"
    lives = page.evaluate('() => window.__atlas.G.lives')
    for ch in 'quinientas':
        page.evaluate(key, ch)
    page.evaluate(key, 'Enter'); page.clock.run_for(100)
    g = page.evaluate("() => ({ lives: window.__atlas.G.lives, say: ((document.getElementById('bubble') || {}).innerText || '').replace(/\\s+/g, ' ') })")
    return g['lives'] < lives and f'500 en casillas, «quinientas»: huesos {lives} → {g["lives"]}, Atlas dice «{g["say"]}»'


def bug_B_20261224_02(env, page, base):
    """Salir al mapa (✕ → «al mapa») antes de 0,75 s tras un fallo: el temporizador del fallo no debe pintar en una pantalla que ya no está.
    Línea libre (`tCheckFree`) y casillas (`tCheckWrite`) de «Els dies» (ca-dies), que está en prod y en staging."""
    errs = []
    page.on('pageerror', lambda e: errs.append(str(e)))
    key = "(k) => document.dispatchEvent(new KeyboardEvent('keydown', { key: k, bubbles: true, cancelable: true }))"
    out = []
    for kind in ('free', 'write'):
        ex = page.evaluate("""(kind) => { const A = window.__atlas, db = A.LE.db, lv = window.LEVELS.ca.find((x) => x.id === 'ca-dies'); if (!lv) return null;
          let ex; for (let s = 0; s < lv.stages.length && !ex; s++) for (let n = 0; n < 4 && !ex; n++) { try { ex = (lv.plan(s, n) || []).find((x) => x.kind === kind && /^[a-z]{3,}$/.test(String(x.answer))); } catch (e) {} }
          if (!ex) return null; document.querySelectorAll('#stage .overlay').forEach((o) => o.remove());
          db.topics = db.topics || {}; db.topics.ca = db.topics.ca || {}; db.topics.ca['ca-dies'] = { stage: 0, lesson: 1, finalDone: false, current: null };
          A.tgame('ca', 'ca-dies', true); A.G.cur.plan = [ex]; A.G.cur.idx = 0; A.LE.save(); A.tgame('ca', 'ca-dies'); return ex.answer; }""", kind)
        if not ex:
            continue
        page.clock.run_for(800)
        lives = page.evaluate('() => window.__atlas.G.lives')
        for ch in ex[0] * 3:                   # empieza bien y luego mal: pierde hueso
            page.evaluate(key, ch)
        page.evaluate(key, 'Enter'); page.clock.run_for(100)
        if page.evaluate('() => window.__atlas.G.lives') != lives - 1:
            continue
        n0 = len(errs)
        try:
            page.click('#btnClose'); page.clock.run_for(100)
            page.locator('#stage .overlay [data-a="s"]').last.click()
            page.clock.run_for(2000)
        except Exception as e:
            errs.append(str(e))
        if len(errs) > n0:
            out.append(f'{kind}: {errs[n0].splitlines()[0][:160]}')
    return '; '.join(out)


BUG_TESTS = {'B-20261213-01': bug_B_20261213_01, 'B-20261214-01': bug_B_20261214_01, 'B-20261214-02': bug_B_20261214_02,
             'B-20261215-01': bug_B_20261215_01, 'B-20261215-02': bug_B_20261215_02,
             'B-20261219-01': bug_B_20261219_01,
             'B-20261219-02': bug_B_20261219_02, 'B-20261219-03': bug_B_20261219_03,
             'B-20261220-01': bug_B_20261220_01, 'B-20261220-02': bug_B_20261220_02, 'B-20261220-03': bug_B_20261220_03, 'B-20261220-04': bug_B_20261220_04,
             'B-20261221-01': bug_B_20261221_01, 'B-20261224-01': bug_B_20261224_01,
             'B-20261224-02': bug_B_20261224_02}


def suite_bugs(env, browser, base):
    for bid, fn in BUG_TESTS.items():
        ctx, page, log = new_page(browser, base, storage=QA_PLAYER)
        go(page, base)
        try:
            res = fn(env, page, base)
        except Exception as e:
            res = f'la prueba revienta: {e}'
        if res:
            finding(env, 'B', 'aviso' if res.startswith('no se pudo') else 'alta', f'{bid} sigue fallando', res, donde='bug|' + bid)
        ctx.close()


# ---------------------------------------------------------------- R · regresión
def make_prod_save(browser, base):
    """Juega en prod como lo haría Feli (una lección de números y una de un tema, galletas, un gorro) y devuelve el localStorage."""
    ctx, page, log = new_page(browser, base, storage={'atlas-academy-players': json.dumps({'active': 'p1', 'list': [{'id': 'p1', 'name': 'Feli', 'locked': True}]})})
    go(page, base, '?dev')
    page.evaluate("() => { const A = window.__atlas; A.LE.usePlayer('p1'); A.game('en'); }"); page.clock.run_for(800)
    play_session('prod', page, 'regresión: lección en prod', Path(tempfile.mkdtemp()))
    page.evaluate("""() => { const A = window.__atlas, LE = A.LE; A.RO.add(LE.db, 37); A.HT.give(LE.db, A.HT.FRENCH_ALL[0], false);
      const lv = window.LEVELS.en[0]; LE.db.topics = LE.db.topics || {}; LE.db.topics.en = LE.db.topics.en || {}; LE.db.topics.en[lv.id] = { stage: 1, lesson: 1, finalDone: false, current: null };
      const st = LE.L('ca'); st.stagesDone = 2; st.lesson = 3; LE.save(); }""")
    data = page.evaluate('() => Object.fromEntries(Object.keys(localStorage).map((k) => [k, localStorage.getItem(k)]))')
    ctx.close()
    return data


def lost(old, new, path=''):
    """Lo que había en `old` y ya no está, o ha bajado, en `new`."""
    out = []
    if isinstance(old, dict):
        if not isinstance(new, dict):
            return [f'{path}: era un objeto y ahora es {new!r}'[:200]]
        for k, v in old.items():
            if k in ('current', 'shown', 'told', 'when', 'pending', 'cards') or k.startswith('_'):   # colas de avisos: se vacían al enseñarlos
                continue
            if k not in new:
                out.append(f'{path}.{k}: desaparece (era {json.dumps(v)[:80]})')
            else:
                out += lost(v, new[k], f'{path}.{k}')
    elif isinstance(old, list):
        if isinstance(new, list):
            miss = [x for x in old if x not in new and not isinstance(x, (dict, list))]
            if miss:
                out.append(f'{path}: se pierden {miss}')
    elif isinstance(old, bool):
        if old and new is not True:
            out.append(f'{path}: era true y ahora es {new!r}')
    elif isinstance(old, (int, float)):
        if not isinstance(new, (int, float)) or new < old:
            out.append(f'{path}: baja de {old} a {new!r}')
    return out


def suite_regression(browser, bases, dirs, outdir):
    if 'prod' not in bases or 'staging' not in bases:
        return
    # 1) niveles que hay en prod y faltan en staging
    ids = {}
    for env in ('prod', 'staging'):
        ctx, page, log = new_page(browser, bases[env], storage=QA_PLAYER)
        go(page, bases[env])
        ids[env] = set(page.evaluate("() => Object.entries(window.LEVELS).flatMap(([l, v]) => v.map((x) => l + '/' + x.id))"))
        ids[env + '-hats'] = set(page.evaluate('() => window.__atlas.HT.LIST.map((h) => h.id)'))
        ids[env + '-ropa'] = set(page.evaluate('() => window.__atlas.RO.ITEMS.map((i) => i.id)'))
        ctx.close()
    for k, what in (('', 'Nivel'), ('-hats', 'Gorro'), ('-ropa', 'Prenda')):
        for x in sorted(ids['prod' + k] - ids['staging' + k]):
            finding('staging', 'R', 'bloqueante', f'{what} que está en prod y ha desaparecido en staging: {x}',
                    'Si sale así el sábado, Feli lo pierde (y con él su progreso o su premio).', donde=f'falta{k}|{x}')
    # 2) progreso guardado con prod, abierto con staging
    save = make_prod_save(browser, bases['prod'])
    ctx, page, log = new_page(browser, bases['staging'], storage=save)
    go(page, bases['staging'], '')
    page.click('#play'); page.clock.run_for(500)
    if page.locator('.pcard[data-id="p1"]').count():
        page.click('.pcard[data-id="p1"]')
    page.clock.run_for(2500)
    after = page.evaluate('() => Object.fromEntries(Object.keys(localStorage).map((k) => [k, localStorage.getItem(k)]))')
    for k, v in save.items():
        try:
            o, n = json.loads(v), json.loads(after.get(k, 'null'))
        except Exception:
            continue
        for msg in lost(o, n, k):
            finding('staging', 'R', 'bloqueante', 'Progreso de prod que se pierde al abrirlo con staging', msg,
                    [shot(page, outdir, 'regresion-progreso')], donde='save|' + msg[:80])
    flush_log('staging', log, 'regresión-progreso')
    ctx.close()


def guarded(env, name, fn, *args):
    """Si una suite revienta, se apunta (para que QA lo mire) y se sigue con las demás."""
    try:
        return fn(*args)
    except Exception as e:
        import traceback
        finding(env, 'QA', 'aviso', f'La suite «{name}» no pudo terminar (puede ser un fallo de la app o del test)',
                traceback.format_exc()[-1500:], donde='suite|' + name + '|' + str(e).splitlines()[0][:60])


# ---------------------------------------------------------------- informe
SEV_ORDER = ['bloqueante', 'alta', 'media', 'baja', 'aviso']


def write_report(outdir, meta):
    ev = outdir / 'evidencia'
    for f in FINDINGS:                                      # copia al informe solo las capturas de los hallazgos
        keep = []
        for e in f['evidencia']:
            if Path(e).exists():
                ev.mkdir(exist_ok=True)
                dst = ev / (Path(e).parent.name + '-' + Path(e).name)
                shutil.copy(e, dst); keep.append(str(dst))
        f['evidencia'] = keep
    uniq = {}
    for f in FINDINGS:
        k = (f['firma'], f['entorno'])
        uniq.setdefault(k, f)
    items = sorted(uniq.values(), key=lambda f: (SEV_ORDER.index(f['severidad']), f['entorno'], f['suite']))
    (outdir / 'hallazgos.json').write_text(json.dumps({'meta': meta, 'hallazgos': items}, ensure_ascii=False, indent=1), encoding='utf-8')
    lines = [f"# Informe de QA · {meta['fecha']}", '',
             '| entorno | commit | estáticas+contenido | partidas jugadas | niveles |', '|---|---|---|---|---|']
    for env, m in meta['entornos'].items():
        lines.append(f"| {env} | `{m['commit']}` | {m.get('ejercicios', '–')} ejercicios generados | {m.get('partidas', '–')} | {m.get('niveles', '–')} |")
    lines += ['', f"Modo: **{'completo' if meta['full'] else 'muestra'}** · semilla {meta['semilla']} · {meta['segundos']} s", '']
    if not items:
        lines.append('**Sin hallazgos.**')
    for sev in SEV_ORDER:
        group = [f for f in items if f['severidad'] == sev]
        if not group:
            continue
        lines += [f'## {sev.capitalize()} ({len(group)})', '']
        for f in group:
            lines.append(f"- **[{f['entorno']} · {f['suite']}]** {f['titulo']}  `firma {f['firma']}`")
            if f['detalle']:
                lines.append('  <details><summary>detalle</summary>\n\n  ```\n  ' + f['detalle'].replace('\n', '\n  ')[:1500] + '\n  ```\n  </details>')
            for e in f['evidencia']:
                lines.append(f"  - captura: [{Path(e).name}]({os.path.relpath(e, outdir)})")
    lines += ['', f"Capturas de las pantallas principales (no se suben al repo): `{meta['carpeta_capturas']}`"]
    (outdir / 'informe.md').write_text('\n'.join(lines) + '\n', encoding='utf-8')
    return items


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--env', choices=['staging', 'prod', 'both'], default='both')
    ap.add_argument('--full', action='store_true', help='todas las lecciones de todos los niveles')
    ap.add_argument('--seed', type=int, default=None)
    ap.add_argument('--out', default=None)
    ap.add_argument('--dir', default=None, help='probar una carpeta (p. ej. tu copia de staging antes de subir) en vez de las ramas')
    a = ap.parse_args()
    t0 = time.time()
    seed = a.seed if a.seed is not None else int(time.time()) % 100000
    stamp = datetime.datetime.now().strftime('%Y-%m-%d-%H%M')
    outdir = Path(a.out) if a.out else QA / 'informes' / stamp
    tmp = Path(tempfile.mkdtemp(prefix='atlas-qa-'))
    caps = Path(tempfile.mkdtemp(prefix='atlas-qa-capturas-'))   # las capturas para mirar no van al repo; solo las de los hallazgos
    outdir.mkdir(parents=True, exist_ok=True)
    envs = ['local'] if a.dir else ['staging', 'prod'] if a.env == 'both' else [a.env]
    meta = {'fecha': stamp, 'full': a.full, 'semilla': seed, 'entornos': {}, 'capturas': [], 'carpeta_capturas': str(caps)}
    from playwright.sync_api import sync_playwright
    servers, bases, dirs = [], {}, {}
    try:
        for env in envs:
            d = tmp / env
            if a.dir:
                shutil.copytree(a.dir, d, ignore=shutil.ignore_patterns('.git'))
                commit = subprocess.run(['git', '-C', a.dir, 'rev-parse', '--short', 'HEAD'], capture_output=True, text=True).stdout.strip() or 'carpeta'
            else:
                commit = export_branch(ENVS[env], d)
            meta['entornos'][env] = {'commit': commit}
            suite_static(env, d)
            httpd, base = serve(d)
            servers.append(httpd); bases[env] = base; dirs[env] = d
        with sync_playwright() as p:
            browser = p.chromium.launch()
            for env in envs:
                print(f'· {env}: contenido', flush=True)
                counts = guarded(env, 'contenido', suite_content, env, browser, bases[env]) or {}
                meta['entornos'][env]['ejercicios'] = sum(counts.values())
                print(f'· {env}: perfiles, respuestas mal, recorridos', flush=True)
                ce = caps / env; ce.mkdir(exist_ok=True)
                guarded(env, 'perfiles', suite_profiles, env, browser, bases[env], ce)
                guarded(env, 'respuestas mal', suite_wrong, env, browser, bases[env], ce)
                for vp in VIEWPORTS:
                    meta['capturas'] += guarded(env, 'recorrido ' + vp, suite_flows, env, browser, bases[env], ce, vp) or []
                print(f'· {env}: compra, premios, Italiano, salir y volver', flush=True)
                guarded(env, 'compra', suite_buy, env, browser, bases[env], ce)
                guarded(env, 'premios', suite_prizes, env, browser, bases[env], ce, a.full, seed)
                guarded(env, 'Italiano cerrado', suite_italian_lock, env, browser, bases[env], ce)
                guarded(env, 'salir y volver', suite_resume, env, browser, bases[env], ce)
                print(f'· {env}: copia de seguridad, pistas, regalos de temporada', flush=True)
                guarded(env, 'copia de seguridad', suite_backup, env, browser, bases[env], ce)
                guarded(env, 'pistas', suite_hints, env, browser, bases[env], ce)
                guarded(env, 'regalos de temporada', suite_seasons, env, browser, bases[env], ce)
                guarded(env, 'reto de Atlas', suite_reto, env, browser, bases[env], ce)
                guarded(env, 'errores típicos', suite_typical, env, browser, bases[env], ce)
                guarded(env, 'bugs', suite_bugs, env, browser, bases[env])
                print(f'· {env}: partidas', flush=True)
                played, nlv = guarded(env, 'partidas', suite_play, env, browser, bases[env], ce, a.full, seed) or (0, 0)
                meta['entornos'][env].update(partidas=played, niveles=nlv)
            print('· regresión prod → staging', flush=True)
            (caps / 'regresion').mkdir(exist_ok=True)
            guarded('staging', 'regresión', suite_regression, browser, bases, dirs, caps / 'regresion')
            browser.close()
    finally:
        for s in servers:
            s.shutdown()
        shutil.rmtree(tmp, ignore_errors=True)
    meta['segundos'] = int(time.time() - t0)
    items = write_report(outdir, meta)
    print(f'\n{len(items)} hallazgos → {outdir}/informe.md\ncapturas para mirar: {caps}')
    for f in items:
        print(f"  [{f['severidad']}] [{f['entorno']}·{f['suite']}] {f['titulo']}  ({f['firma']})")


if __name__ == '__main__':
    main()
