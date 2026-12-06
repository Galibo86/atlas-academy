#!/usr/bin/env python3
"""Prepara los dibujos y videos para la app. Ejecútalo SIEMPRE después de integrar o rehacer assets:

    python3 tools/webp.py

1. Crea/actualiza el .webp de cada PNG de assets/ (la app sirve WebP: ~15 % del peso, mismo aspecto).
   Los PNG se quedan: son el original del artista y el respaldo si falta un .webp.
2. Escribe js/assets-ver.js con una huella de cada archivo. La app pide cada archivo con su huella
   (atlas-happy.webp?v=1a2b3c4d), así que un dibujo rehecho se ve en el siguiente arranque de la app,
   aunque la tableta guarde los dibujos en caché un día.
"""
import hashlib, json, os
from PIL import Image

HERE = os.path.dirname(os.path.abspath(__file__))
REPO = os.path.normpath(os.path.join(HERE, '..'))
ROOT = os.path.join(REPO, 'assets')
SKIP = {'icon-192.png', 'icon-512.png'}

done = 0
for d, _, files in os.walk(ROOT):
    for f in files:
        if not f.endswith('.png') or f in SKIP:
            continue
        src = os.path.join(d, f)
        dst = src[:-4] + '.webp'
        if os.path.exists(dst) and os.path.getmtime(dst) >= os.path.getmtime(src):
            continue
        Image.open(src).save(dst, 'WEBP', quality=88, method=6, alpha_quality=100)
        done += 1

ver = {}
for d, _, files in os.walk(ROOT):
    for f in sorted(files):
        if f.endswith(('.webp', '.png', '.jpg', '.mp4')) and f not in SKIP:
            p = os.path.join(d, f)
            with open(p, 'rb') as fh:
                ver[os.path.relpath(p, REPO).replace(os.sep, '/')] = hashlib.sha1(fh.read()).hexdigest()[:8]
with open(os.path.join(REPO, 'js', 'assets-ver.js'), 'w') as out:
    out.write('// Generado por tools/webp.py: huella de cada dibujo y video. No editar a mano.\n')
    out.write('window.ASSET_V = ' + json.dumps(dict(sorted(ver.items())), separators=(',', ':')) + ';\n')
    out.write("window.AV = (u) => { const v = window.ASSET_V[u]; return v ? `${u}?v=${v}` : u; };\n")
print(f'{done} .webp creados o actualizados · {len(ver)} huellas en js/assets-ver.js')
