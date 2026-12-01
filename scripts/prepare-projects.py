"""Imágenes de los proyectos que vienen de Behance (recortes de las láminas originales, sin inventar nada).
../originals/pf-be-<proyecto>-NN.webp → public/img/p/<proyecto>/*.webp, public/img/cards/*.webp y src/data/media.json
Uso:  python3 scripts/prepare-projects.py"""
import os, json
from PIL import Image
HERE = os.path.dirname(__file__)
ORIG = f'{HERE}/../../originals'
OUT = f'{HERE}/../public/img'
media = {}

def be(p, n): return Image.open(f'{ORIG}/pf-be-{p}-{n:02d}.webp').convert('RGB')
def out(im, name, max_w=2000, q=86):
    if im.width > max_w: im = im.resize((max_w, round(im.height * max_w / im.width)), Image.LANCZOS)
    path = f'{OUT}/p/{name}.webp'; os.makedirs(os.path.dirname(path), exist_ok=True)
    im.save(path, 'WEBP', quality=q, method=6, use_sharp_yuv=True)
    media[name] = [im.width, im.height]
def crop(p, n, box, name, **kw): out(be(p, n).crop(box), name, **kw)
def cover(im, ratio, cx=.5, cy=.5):
    w, h = im.size
    if w / h > ratio: nw, nh = round(h * ratio), h
    else: nw, nh = w, round(w / ratio)
    x, y = round((w - nw) * cx), round((h - nh) * cy)
    return im.crop((x, y, x + nw, y + nh))

# ---- cabeceras (1440×609 en el diseño; se exportan a 2400 px de ancho como máximo)
HERO = 1440 / 609
for slug, n, cx, cy in [('jardin', 11, .5, .5), ('tecnicas', 8, .5, .45), ('ladob', 1, .5, 1), ('pedaleando', 3, 0, 0), ('afrodita', 1, .5, .45), ('animales', 1, .5, .9)]:
    out(cover(be(slug, n), HERO, cx, cy), f'{slug}/hero', max_w=2400, q=87)

# ---- tarjetas nuevas (las demás ya vienen del Figma)
for slug, n, cx, cy in [('jardin', 12, .5, .5), ('tecnicas', 8, .45, .5)]:
    im = cover(be(slug, n), 414 / 295, cx, cy).resize((828, 590), Image.LANCZOS)
    im.save(f'{OUT}/cards/{slug}.webp', 'WEBP', quality=88, method=6, use_sharp_yuv=True)

# ---- Un jardín de historias
crop('jardin', 3, (668, 770, 1310, 1090), 'jardin/postales')
for name, cx, cy in [('pensamientos', 385, 735), ('loto', 1043, 725), ('jacinto', 1735, 725), ('nomeolvides', 2415, 738)]:
    crop('jardin', 4, (cx - 250, cy - 315, cx + 250, cy + 305), f'jardin/flor-{name}')
for i, x in enumerate((1251, 1875)): crop('jardin', 5, (x, 255, x + 590, 1140), f'jardin/vista{i + 1}')
mood = be('jardin', 6); mood.paste(mood.crop((370, 1420, 850, 1530)), (370, 335))   # tapa solo el título de la lámina (va en texto)
out(mood.crop((370, 315, 2430, 1360)), 'jardin/universo')
for n, name in [(7, 'loto'), (8, 'jacinto'), (9, 'pensamientos'), (10, 'nomeolvides')]:
    for i, x in enumerate((1103, 1630, 2157)): crop('jardin', n, (x, 411, x + 495, 1158), f'jardin/{name}-{i + 1}')
crop('jardin', 14, (1172, 0, 2800, 1575), 'jardin/regalo')

# ---- Técnicas gráficas: un panel por técnica
names = ['collage', 'stencil', 'sello', 'frottage', 'transfer', 'grabado', 'humedas', 'secas', 'peeling', 'esgrafiado']
for i, name in enumerate(names):
    x = 90 if i % 2 == 0 else 1461
    crop('tecnicas', 2 + i // 2, (x, 307, x + 1252, 1132), f'tecnicas/{name}')

# ---- El lado b de la risa
crop('ladob', 3, (590, 195, 1400, 450), 'ladob/logos', q=92)
crop('ladob', 4, (59, 219, 564, 671), 'ladob/elementos', q=92)
crop('ladob', 4, (603, 257, 1110, 645), 'ladob/recursos', q=92)
crop('ladob', 5, (180, 203, 1260, 700), 'ladob/mapa', q=92)

# ---- Pedaleando
out(be('pedaleando', 1), 'pedaleando/enmarcada')
out(be('pedaleando', 3), 'pedaleando/infografia', max_w=2800, q=90)
crop('pedaleando', 2, (1672, 828, 2737, 1445), 'pedaleando/recursos')
crop('pedaleando', 2, (598, 1062, 1668, 1405), 'pedaleando/tipografias')

# ---- Afrodita
out(be('afrodita', 4), 'afrodita/tapa')
five = be('afrodita', 5); w, h = five.width // 2, round(five.height / 5)
out(five.crop((0, 0, w, h)), 'afrodita/guardas1'); out(five.crop((w, 0, 2 * w, h)), 'afrodita/guardas2')

# ---- Animales exóticos: los 10 paneles del desplegable
four = be('animales', 4)
for row, y in enumerate((5, 581)):
    for i in range(5):
        out(four.crop((4 + i * 560, y, 4 + i * 560 + 553, y + 553)), f'animales/panel{row * 5 + i + 1}', q=90)

json.dump(media, open(f'{HERE}/../src/data/media.json', 'w'), indent=1)

# paletas (muestreadas de las láminas, para transcribirlas a los datos)
def hexes(p, n, pts):
    im = be(p, n); return ['#%02x%02x%02x' % tuple(sorted(im.crop((x - 4, y - 4, x + 5, y + 5)).getdata())[40]) for x, y in pts]
sw = lambda xs, ox, y: [(round(ox + x * 1.05), y) for x in xs]
if __name__ == '__main__':
    print('ladob', hexes('ladob', 3, [(657, 613), (788, 613), (920, 613), (1050, 614)]))
    print('pedal', hexes('pedaleando', 2, [(1245, 560), (1465, 560)]))
    A = [('informativo', [341,386,431,476,521], 0, 675), ('literario', [848,893,938,983,1028], 0, 675), ('investigacion', [1356,1401,1446,1491,1536], 0, 675),
         ('infantil', [795,840,886,931,975], 1120, 675), ('canciones', [1300,1345,1391,1436,1481], 1120, 675),
         ('cientifico', [342,387,432,477,522], 0, 1227), ('concient', [852,897,942,987,1032], 0, 1227), ('cine', [1357,1402,1447,1492,1537], 0, 1227)]
    for name, xs, ox, y in A: print(name, hexes('animales', 6, sw(xs, ox, y)))
    print('media ok', len(media))
