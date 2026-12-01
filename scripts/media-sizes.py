#!/usr/bin/env python3
"""Actualiza src/data/media.json con el tamaño real de cada imagen de public/img/p.
Correrlo después de agregar o reemplazar imágenes."""
import json, pathlib
from PIL import Image

root = pathlib.Path(__file__).resolve().parent.parent
base = root / 'public' / 'img' / 'p'
sizes = {}
for f in sorted(base.rglob('*.webp')):
    with Image.open(f) as im:
        sizes[str(f.relative_to(base).with_suffix(''))] = list(im.size)
# vectores: se anotan con su extensión
import re
for f in sorted(base.rglob('*.svg')):
    m = re.search(r'<svg[^>]*?\swidth="([\d.]+)"[^>]*?\sheight="([\d.]+)"', f.read_text())
    if m:
        sizes[str(f.relative_to(base))] = [round(float(m[1])), round(float(m[2]))]
(root / 'src' / 'data' / 'media.json').write_text(json.dumps(sizes, indent=1) + '\n')
print(len(sizes), 'imágenes')
