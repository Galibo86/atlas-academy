#!/usr/bin/env python3
"""Crea/actualiza la versión .webp de cada PNG de assets/ (la app sirve WebP: ~15 % del peso, mismo aspecto).

Uso (desarrollo, al integrar assets nuevos):  python3 tools/webp.py
Solo convierte los PNG nuevos o cambiados (si el .webp falta o es más viejo que el PNG). Los PNG se quedan:
son el original del artista y el respaldo si falta un .webp.
"""
import os, sys
from PIL import Image

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'assets')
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
print(f'{done} .webp creados o actualizados')
