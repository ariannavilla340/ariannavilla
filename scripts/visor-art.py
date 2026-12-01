"""
Gráfica del visor armado (public/img/p/nemo/visor/), compuesta con el arte original de la pochoclera
(Figma «PACKAGING», nodo 507:138) siguiendo las fotos de la maqueta impresa: logo de Nemo en el
frente, Cinemark en el lateral izquierdo y el texto del lado de las lentes que mira al celular.
No se dibuja nada nuevo: son recortes del arte, reubicados.
Uso: python3 scripts/visor-art.py ../originals/nemo-v7/arte-caja.png   (requiere Pillow y numpy)
"""
import sys
from pathlib import Path
import numpy as np
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / 'public/img/p/nemo/visor'
art = Image.open(sys.argv[1]).convert('RGB')
K = art.width / 2000  # las cajas de recorte están medidas sobre una vista de 2000 px de ancho

def crop(x0, y0, x1, y1, red=True):
    """recorte sin el blanco ni las líneas de plegado: quedan solo el negro (y el rojo) del arte"""
    c = np.asarray(art.crop(tuple(round(v * K) for v in (x0, y0, x1, y1)))).astype(float)
    r, g, b = c[..., 0], c[..., 1], c[..., 2]
    dark = np.clip((150 - c.max(axis=2)) / 90, 0, 1)
    alpha = dark
    if red:
        isred = np.clip((r - g - 60) / 100, 0, 1) * (b < 160 + (255 - r))
        alpha = np.maximum(dark, isred)
    rgb = c.copy()
    rgb[dark > 0] = 0
    if red:
        m = (isred > 0) & (dark == 0)
        rgb[m] = (228, 16, 28)
    return Image.fromarray(np.dstack([rgb, alpha * 255]).astype(np.uint8), 'RGBA')

def trim(im):
    return im.crop(im.getchannel('A').point(lambda v: 255 if v > 90 else 0).getbbox())

def put(canvas, im, x0, y0, x1, y1):
    canvas.alpha_composite(im.resize((round(x1 - x0), round(y1 - y0)), Image.LANCZOS), (round(x0), round(y0))) if x0 >= 0 and y0 >= 0 else canvas.paste(im.resize((round(x1 - x0), round(y1 - y0)), Image.LANCZOS), (round(x0), round(y0)), im.resize((round(x1 - x0), round(y1 - y0)), Image.LANCZOS))

def cover(box, w, h):
    """llena w×h con una zona del cardumen, sin deformarla"""
    c = crop(*box, red=False)
    s = max(w / c.width, h / c.height)
    c = c.resize((round(c.width * s), round(c.height * s)), Image.LANCZOS)
    x, y = (c.width - w) // 2, (c.height - h) // 2
    out = Image.new('RGBA', (w, h), 'white'); out.alpha_composite(c.crop((x, y, x + w, y + h)))
    return out

white = lambda w, h: Image.new('RGBA', (w, h), 'white')
logo = trim(crop(1195, 105, 1685, 335))
cine = trim(crop(490, 355, 655, 550))

# frente (tapa): 454 × 282 del plano, a 2×; arriba la pestaña (55) y debajo la cara de 227
frente = white(908, 564)
face = white(908, 454)
put(face, logo, 85, 35, 832, 374)
alga = trim(crop(1644, 643, 1692, 740, red=False))
face.paste(alga.resize((50, round(50 * alga.height / alga.width))), (774, 352), alga.resize((50, round(50 * alga.height / alga.width))))
pez = trim(crop(1192, 645, 1255, 748, red=False))
p = pez.resize((74, round(74 * pez.height / pez.width)), Image.LANCZOS).rotate(-14, expand=True, resample=Image.BICUBIC)
face.paste(p, (34, 352), p)
frente.paste(face, (0, 110))

# lateral izquierdo: cardumen con el logo de Cinemark hacia el lado de los ojos (546 = profundidad)
izq = cover((850, 170, 1190, 452), 546, 452)
d = 196; h = round(d * cine.height / cine.width)
put(izq, cine, 44, 112, 44 + d, 112 + h)
# lateral derecho: casi blanco, con unos peces abajo hacia el frente
der = white(546, 452)
f = crop(1150, 590, 1300, 760, red=False); f = f.resize((190, round(190 * f.height / f.width)), Image.LANCZOS)
der.paste(f, (14, 452 - f.height + 20), f)
arriba = cover((805, 150, 1190, 380), 908, 546)
base = cover((300, 790, 850, 1070), 908, 546)
solapa = cover((0, 150, 150, 450), 347, 452)

def strip(rot):
    """acomoda cada cara en las coordenadas del plano (E · D · C · B · A de izquierda a derecha)"""
    im = white(3082, 547)
    X = lambda die: round((1541.2 - die) * 2)
    for art_, a, b, r in ((solapa, 1367.5, 1541.2, rot['E']), (arriba, 913.5, 1367.5, rot['D']), (izq, 680, 913.5, rot['C']), (base, 226, 680, rot['B']), (der, 0, 226, rot['A'])):
        w = X(a) - X(b)
        t = art_.rotate(r, expand=True)
        im.paste(t.resize((w, 547), Image.LANCZOS), (X(b), 0))
    return im

# lentes: la capa que mira a los ojos queda igual (peces); la que mira al celular lleva el texto
lentes = Image.open(ROOT / 'public/img/p/nemo/pieza-a.webp').convert('RGBA')
half = lentes.height // 2
cel = white(lentes.width, lentes.height - half)
txt = trim(crop(1185, 905, 1505, 1030, red=False))
# la textura va girada 180° respecto de cómo se ve armada: acá se compone derecha y en la maqueta se lee invertida
tw = round(lentes.width * .62); txt = txt.resize((tw, round(tw * txt.height / txt.width)), Image.LANCZOS)
view = white(cel.width, cel.height)
view.paste(txt, (round(view.width * .09), round(view.height * .80) - txt.height), txt)
c2 = cine.resize((150, round(150 * cine.height / cine.width)), Image.LANCZOS)
view.paste(c2, ((view.width - 150) // 2, -round(c2.height * .30)), c2)
ROT = {'A': 90, 'B': 0, 'C': 90, 'D': 0, 'E': 90, 'lens': 0, 'frente': 0}
if len(sys.argv) > 2:
    import json; ROT.update(json.loads(sys.argv[2]))
lentes.paste(view.rotate(ROT['lens']), (0, half))

for name, im in (('frente', frente.rotate(ROT['frente'])), ('banda', strip(ROT)), ('lentes', lentes), ('separador', white(227, 420))):
    im.save(OUT / f'{name}.webp', quality=90, method=6)
    print(name, im.size, (OUT / f'{name}.webp').stat().st_size)
