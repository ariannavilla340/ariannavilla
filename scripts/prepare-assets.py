"""Genera public/img/*.webp a partir de las exportaciones de Figma.
../originals  → exportaciones en alta (2x o más) y recursos originales
../raw        → renders 1x (referencia de coordenadas; se usan solo si no hay versión en alta)
Uso:  python3 scripts/restore-alpha.py && python3 scripts/prepare-assets.py
Las coordenadas de los recortes están en píxeles del lienzo 1x y se escalan solas."""
import os
from PIL import Image, ImageChops
Image.MAX_IMAGE_PIXELS = None
ROOT = os.path.join(os.path.dirname(__file__), '../..')
RAW, ORIG = f'{ROOT}/raw', f'{ROOT}/originals'
OUT = os.path.join(os.path.dirname(__file__), '../public/img')
ALIAS = {'page-gato': 'page-gato', 'page-tarot': 'page-tarot', 'page-raices': 'page-raices', 'page-proyectos': 'page-proyectos',
         'tarot-back': 't706', 'tarot-torre': 't705', 'tarot-luna': 't614', 'tarot-diablo': 't615', 'tarot-emperatriz': 't616',
         'card-pedaleando': 'c451', 'card-afrodita': 'c452', 'card-ladob': 'c453', 'card-animales': 'c486'}
cache, used_1x = {}, set()
def src(n):
    """(imagen, factor respecto del render 1x)"""
    if n not in cache:
        hi = next((p for p in (f'{ORIG}/cut/{n}.png', f'{ORIG}/pf-fg-{ALIAS.get(n, n)}.png') if os.path.exists(p)), None)
        im = Image.open(hi or f'{RAW}/{n}.png').convert('RGBA')
        k = 1
        if hi:
            base = Image.open(f'{RAW}/{n}.png').width if os.path.exists(f'{RAW}/{n}.png') else None
            k = im.width / base if base else 2
        else:
            used_1x.add(n)
        cache[n] = (im, k)
    return cache[n]
def save(im, name, q=86):
    p = f'{OUT}/{name}.webp'; os.makedirs(os.path.dirname(p), exist_ok=True)
    if im.getextrema()[3][0] == 255: im = im.convert('RGB')
    im.save(p, 'WEBP', quality=q, method=6, alpha_quality=95, use_sharp_yuv=True)
def cut(n, x, y, w, h):
    im, k = src(n)
    return im.crop((round(x * k), round(y * k), round((x + w) * k), round((y + h) * k)))
def crop(n, x, y, w, h, name, **kw): save(cut(n, x, y, w, h), name, **kw)
def full(n, name, **kw): save(src(n)[0], name, **kw)
def direct(f, name, **kw): save(Image.open(f'{ORIG}/{f}').convert('RGBA'), name, **kw)

# ---------- Home ----------
full('home-banner', 'home/banner', q=88); crop('page-home', 0, 702, 1440, 62, 'home/strip', q=92)
for a, b in [('home-doll','doll'),('home-stroke246','stroke-a'),('home-stroke247','stroke-b'),('home-stroke262','stroke-c')]: full(a, f'home/{b}')
# GIF "la frutilla del postre": WebP animado SIN pérdida (idéntico cuadro por cuadro al GIF original).
# Solo se recorta el margen transparente; no se deforma ni se recomprime.
GIF_BOX = (10, 145, 978, 493)
gif = Image.open(f'{ORIG}/pf-fg-hero.gif'); frames, durations = [], []
for i in range(gif.n_frames):
    gif.seek(i); durations.append(gif.info.get('duration', 80)); frames.append(gif.convert('RGBA').crop(GIF_BOX))
frames[0].save(f'{OUT}/home/hero-text.webp', save_all=True, append_images=frames[1:], duration=durations, loop=gif.info.get('loop', 0), lossless=True, quality=100, method=6)
frames[-1].save(f'{OUT}/home/hero-text-static.webp', lossless=True)
# composición del banner para celular: la mitad derecha del collage + franjas extendidas hacia arriba para el texto animado
b = src('home-banner')[0].convert('RGB'); EXT, P = 513, 64.125
m = Image.new('RGB', (960, EXT + 717))
tile = b.crop((240, 128, 560, 193))
for k in range(8):
    y = round(k * P)
    for x in range(0, 960, 320): m.paste(tile.crop((0, 0, 320, round((k + 1) * P) - y)), (x, y))
m.paste(b.crop((480, 0, 1440, 717)), (0, EXT))
m.save(f'{OUT}/home/banner-mobile.webp', 'WEBP', quality=90, method=6, use_sharp_yuv=True)

# carrusel: imagen central y de detalle de cada proyecto
def trimmed(x, y, w, h):
    c = cut('set-carousel', x, y, w, h); bb = c.getchannel('A').point(lambda a: 255 if a > 250 else 0).getbbox(); return c.crop(bb)
for i, p in enumerate(['gato', 'tarot', 'raices']):
    x = [20, 1793, 3726][i]
    save(trimmed(x + (491 if i else 489), 150, 632, 495), f'home/car-{p}', q=90)
    save(trimmed(x + 483, 860, 289, 495), f'home/det-{p}', q=90)
# popups del mini kit
for i in (1, 2, 3): direct(f'pf-fg-pin{i}.png', f'kit/pin{i}', q=90)
direct('pf-fg-speakers.png', 'kit/speakers', q=90); direct('pf-fg-spotify.png', 'kit/spotify', q=94); direct('pf-fg-kitanim.png', 'kit/animales', q=90)

# ---------- Comunes ----------
# logo, monograma e íconos de contacto: vectores en public/img/ui/*.svg
for n in ['bouquet','cup','thermos']: full(f'foot-{n}', f'ui/sticker-{n}')
full('brush-line', 'ui/brush', q=95)

# ---------- Sobre mí ----------
for n in [335,336,337,408,410,411,412,413,414,415,416,417,418,419,420,421,422]: full(f'sm-{n}', f'sobre/l{n}', q=84)
# íconos de "intereses": vectores de Figma, colocados en la misma caja que ocupaban en el lienzo
for i, (n, x, w) in enumerate([('383', 112, 76), ('388', 244, 66), ('394', 374, 68), ('391', 484, 80)]):
    old = Image.open(f'{RAW}/page-sobre.png').convert('RGB').crop((x, 1145, x + w, 1195))
    bb = ImageChops.difference(old, Image.new('RGB', old.size, old.getpixel((0, 0)))).convert('L').point(lambda v: 255 if v > 14 else 0).getbbox()
    icon = Image.open(f'{ORIG}/pf-fg-int{n}.png').convert('RGBA'); icon = icon.crop(icon.getbbox())
    k = 4; box = ((bb[2] - bb[0]) * k, (bb[3] - bb[1]) * k); r = min(box[0] / icon.width, box[1] / icon.height)
    icon = icon.resize((round(icon.width * r), round(icon.height * r)), Image.LANCZOS)
    canvas = Image.new('RGBA', (w * k, 50 * k), (0, 0, 0, 0))
    canvas.alpha_composite(icon, (bb[0] * k + (box[0] - icon.width) // 2, bb[1] * k + (box[1] - icon.height) // 2))
    save(canvas, f'sobre/int{i+1}', q=92)
# iconos de las pestañas CV (recortados como máscara blanca)
def whitemask(c, bg_min):
    r, g, b, a = c.split(); m = r.point(lambda v: max(0, min(255, int((v - bg_min) * 255 / (255 - bg_min)))))
    o = Image.new('RGBA', c.size, (255,255,255,0)); o.putalpha(ImageChops.multiply(m, a)); return o
for i, (y, m) in enumerate([(6, 40), (63, 70), (120, 70), (178, 110)]):
    save(whitemask(cut('set-cv', 20 + 727, 20 + y, 51, 46), m), f'sobre/tab{i+1}', q=95)
save(whitemask(cut('set-cv', 1974 + 150, 24 + 148, 350, 62), 60), 'sobre/tools', q=95)

# ---------- Galería ----------
full('pr-429', 'proyectos/stroke-a'); full('pr-431', 'proyectos/stroke-b')
crop('page-proyectos', 73, 326, 414, 295, 'cards/gato', q=92); crop('page-proyectos', 513, 326, 414, 295, 'cards/tarot', q=92); crop('page-proyectos', 953, 326, 414, 295, 'cards/raices', q=92)
for n in ['pedaleando','afrodita','ladob','citysounds','animales']: full(f'card-{n}', f'cards/{n}', q=88)

# ---------- Banners animados del sistema gráfico ----------
order = [20, 975, 1929, 2885, 3895, 4876, 5830, 6786, 7796]
sizes = {20:(24,785,555),975:(24,785,555),1929:(24,787,568),2885:(24,787,568),3895:(24,771,562),4876:(38,785,555),5830:(38,787,568),6786:(38,787,568),7796:(33,771,562)}
for p in ['gato','tarot','raices']:
    for i, x in enumerate(order):
        y, w, h = sizes[x]; c = cut(f'set-banner-{p}', x, y, w, h); k = src(f'set-banner-{p}')[1]
        canvas = Image.new('RGBA', (round(787 * k), round(568 * k)), (0,0,0,0)); canvas.paste(c, ((canvas.width - c.width)//2, (canvas.height - c.height)//2)); save(canvas, f'{p}/banner{i+1}', q=84)

# ---------- El gato negro ----------
crop('page-gato', 0, 171, 1440, 609, 'gato/hero', q=90)
full('gato-face', 'gato/face'); full('gato-rope', 'gato/rope')
crop('page-gato', 623, 3033, 744, 372, 'gato/infografia', q=92); crop('page-gato', 183, 3461, 524, 524, 'gato/diagrama', q=92)
crop('page-gato', 73, 4171, 1296, 715, 'gato/dobles', q=92)
for name, srcn, xs in [('s1','set-sistema1',[20,1222,2424,3645]),('s2','set-sistema2',[20,1221,2422,3623]),('s3','set-sistema3',[20,1222,2424]),('grilla','set-grilla',[20,1248])]:
    for i, x in enumerate(xs): crop(srcn, x, 20, 1074, 537, f'gato/{name}-{i}', q=88)
crop('page-gato', 0, 7811, 1440, 692, 'gato/mockups', q=88)

# ---------- Tarot ----------
crop('page-tarot', 0, 171, 1440, 609, 'tarot/hero', q=90)
for a in ['617','612','613','720','721','arcanos','luna','diablo','emperatriz','torre','back']: full(f'tarot-{a}', f'tarot/{a}', q=88)
crop('page-tarot', 293, 3521, 304, 456, 'tarot/dorso-torre', q=92)
crop('page-tarot', 76, 4143, 301, 715, 'tarot/textura1'); crop('page-tarot', 403, 4143, 304, 715, 'tarot/textura2')
crop('page-tarot', 716, 4269, 560, 380, 'tarot/nombres', q=92)
# 8 cartas (frente) desde el render de la página
i = 0
for y in [6180, 6595]:
    for x in [183, 453, 723, 993]:
        crop('page-tarot', x, y, 263, 394, f'tarot/carta{i+1}', q=90); i += 1
for i, x in enumerate([20, 639]): crop('set-espejo-fraccion', x, 20, 529, 750, f'tarot/espejo-{i}', q=88)
for i, x in enumerate([20, 690]): crop('set-espejo-resultado', x, 20 + 66, 540, 679, f'tarot/resultado-{i}', q=90)
crop('page-tarot', 0, 7215, 1440, 726, 'tarot/mockups', q=88)

# ---------- Raíces profundas ----------
crop('page-raices', 0, 171, 1440, 609, 'raices/hero', q=90)
for a in ['743','744','745','746']: full(f'raices-{a}', f'raices/{a}')
crop('page-raices', 73, 2829, 852, 288, 'raices/editorial1', q=92); crop('page-raices', 73, 3190, 854, 288, 'raices/editorial2', q=92)
crop('page-raices', 73, 3702, 1296, 715, 'raices/dobles', q=92)
book = [(20,605),(932,1151),(2376,1151),(3807,1151),(5238,1151),(6669,1151),(8100,1151),(9531,1151),(10963,1151),(12394,1151),(13838,1151),(15296,605)]
# se recortan las flechas dibujadas: el sitio usa botones reales
for i, (x, w) in enumerate(book):
    dx, cw = (0, 527) if i == 0 else (39, 527) if i == 11 else (39, 1073)
    crop('set-libro', x + dx, 20, cw, 353, f'raices/libro{i}', q=90)
for i, y in enumerate([20,833,1645,2458,3270,4083,4896]): crop('set-tecnicas', 20, y, 1186, 793, f'raices/tecnicas{i+1}', q=84)
crop('page-raices', 623, 6997, 426, 320, 'raices/extra1', q=90); crop('page-raices', 1037, 6997, 403, 320, 'raices/extra2', q=90)
crop('page-raices', 0, 7317, 1440, 450, 'raices/extras-row', q=88)
crop('page-raices', 0, 8036, 1440, 714, 'raices/mockups', q=88)
for i, x in enumerate([156, 379]): crop('set-cv', 2964 + x, 24 + 173, 158, 34, f'sobre/dots{i+1}', q=95)

# ---------- Libros interactivos (páginas sueltas + dobles para ampliar) ----------
def paper(im):
    bg = Image.new('RGBA', im.size, (255, 255, 255, 255)); bg.alpha_composite(im.convert('RGBA')); return bg
def book_pages(slug, spreads, page_size=None):
    pages = []
    for i, s in enumerate(spreads):
        save(s, f'books/{slug}/s{i}', q=90)
        if i in (0, len(spreads) - 1): pages.append(s)
        else:
            m = s.width // 2; pages += [s.crop((0, 0, m, s.height)), s.crop((m, 0, s.width, s.height))]
    for i, pg in enumerate(pages):
        if page_size and pg.size != page_size:   # ajuste mínimo sin deformar (recorte de pocos px)
            k = max(page_size[0] / pg.width, page_size[1] / pg.height)
            pg = pg.resize((round(pg.width * k), round(pg.height * k)), Image.LANCZOS)
            x, y = (pg.width - page_size[0]) // 2, (pg.height - page_size[1]) // 2
            pg = pg.crop((x, y, x + page_size[0], y + page_size[1]))
        save(pg, f'books/{slug}/p{i:02d}', q=90)

# El gato negro: aperturas en alta de los sistemas; tapa, contratapa, "soga" y "gato" salen de la
# imagen con todas las dobles (3047×1614), que es la mejor versión disponible de esas páginas.
raw = Image.open(f'{ORIG}/pf-fg-gato-dobles-raw.png').convert('RGBA')
cell = lambda x, y, w=981: paper(raw.crop((x, y, x + w, y + 491)))
hi = lambda n: paper(cut(n, 20, 20, 1074, 537))
diag = paper(cut('page-gato', 183, 3461, 524, 524))
red = cell(1536, 1123, 490).resize(diag.size, Image.LANCZOS)
last = Image.new('RGBA', (diag.width * 2, diag.height)); last.paste(diag, (0, 0)); last.paste(red, (diag.width, 0))
book_pages('gato', [cell(0, 1, 491), hi('set-sistema1'), cell(2064, 1), hi('set-sistema2'), hi('set-grilla'),
                    cell(2064, 556), hi('set-sistema3'), last, cell(491, 1, 491)])
# Raíces profundas
rz = [paper(Image.open(f'{OUT}/raices/libro{i}.webp')) for i in range(12)]
book_pages('raices', rz, page_size=(rz[1].width // 2, rz[1].height))

print('ok · recursos que siguen en 1x:', sorted(used_1x))

# ---------- Carruseles de mockups (fotos originales sueltas) ----------
import json
def be(p, n): return Image.open(f'{ORIG}/pf-be-{p}-{n:02d}.webp').convert('RGB')
caja = Image.open(f'{ORIG}/pf-fg-tarot-mock-caja.png').convert('RGB')
manos = Image.open(f'{ORIG}/pf-fg-tarot-mock-manos.png').convert('RGB')
def tiles(p, n, cols, rows):
    im = be(p, n); w, h = im.width / cols, im.height / rows
    return [im.crop((round(c * w), round(r * h), round((c + 1) * w), round((r + 1) * h))) for r in range(rows) for c in range(cols)]
afro = tiles('afrodita', 5, 2, 5)
MOCKS = {
  'gato': [be('gato', 4), be('gato', 5), be('gato', 6), be('gato', 7)],
  'tarot': [caja, be('tarot', 4), manos.crop((0, 0, 857, 1024)), be('tarot', 8), manos.crop((869, 0, 1536, 503)), be('tarot', 6),
            be('tarot', 5), manos.crop((869, 516, 1536, 1024)), be('tarot', 7)],
  'raices': [be('raices', n) for n in (3, 8, 6, 11, 4, 9, 14, 7, 13, 5)],
  'jardin': [be('jardin', n) for n in (15, 11, 12, 13)],
  'afrodita': [afro[2], afro[3], be('afrodita', 6), afro[4], afro[5], afro[6], be('afrodita', 3), afro[7], afro[8]],
  'animales': [be('animales', n) for n in (2, 3, 5)],
  'tecnicas': [be('tecnicas', 8), be('tecnicas', 7).crop((0, 0, 1356, 1439)), be('tecnicas', 7).crop((1404, 0, 2800, 1439))],
}
manifest = {}
for slug, ims in MOCKS.items():
    manifest[slug] = []
    for i, im in enumerate(ims):
        for h, suffix, q in ((920, '', 85), (520, '-s', 84)):
            k = min(1, h / im.height)
            out = im if k == 1 else im.resize((round(im.width * k), round(im.height * k)), Image.LANCZOS)
            save(out.convert('RGBA'), f'mockups/{slug}-{i}{suffix}', q=q)
            if not suffix: big = out.size
            else: small = out.size
        manifest[slug].append({'src': f'/img/mockups/{slug}-{i}.webp', 'w': big[0], 'h': big[1], 'small': f'/img/mockups/{slug}-{i}-s.webp', 'sw': small[0]})
json.dump(manifest, open(os.path.join(os.path.dirname(__file__), '../src/data/mockups.json'), 'w'), indent=1)
print('mockups ok')
