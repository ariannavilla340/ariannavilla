"""Los exportados 2x de Figma vienen compuestos sobre el color de fondo de la página.
Este paso recupera la transparencia usando el canal alfa del render 1x (../raw)
y escribe originals/cut/<nombre-raw>.png."""
import os, numpy as np
from PIL import Image, ImageFilter
ROOT = os.path.join(os.path.dirname(__file__), '../..')
O, R, OUT = f'{ROOT}/originals', f'{ROOT}/raw', f'{ROOT}/originals/cut'
Image.MAX_IMAGE_PIXELS = None
os.makedirs(OUT, exist_ok=True)
# nombre raw -> exportado 2x
M = {'home-stroke246':'s246','home-stroke247':'s247','home-stroke262':'s262','pr-429':'s429','pr-431':'s431',
     'sm-336':'n336','sm-411':'n411','sm-420':'n420','sm-422':'n422',
     'tarot-arcanos':'t707','raices-745':'r745',
     'raices-746':'r746','gato-rope':'g491','gato-face':'g492','foot-bouquet':'f280','foot-cup':'f284','foot-thermos':'f287',
     'home-doll':'home-doll','set-cv':'cvset',
     'set-banner-gato':'banner-439','set-banner-tarot':'banner-546','set-banner-raices':'banner-558'}
for n in ['335','337','408','410','412','413','414','415','416','417','418','419','421']: M[f'sm-{n}'] = f'sm-{n}'
for n in ['carousel','espejo-fraccion','espejo-resultado','grilla','libro','sistema1','sistema2','sistema3','tecnicas']: M[f'set-{n}'] = f'set-{n}'
for raw, hi in M.items():
    h = Image.open(f'{O}/pf-fg-{hi}.png').convert('RGB')
    r = Image.open(f'{R}/{raw}.png').convert('RGBA')
    C = np.asarray(h, np.float32)
    A = np.asarray(r.getchannel('A').resize(h.size, Image.BICUBIC), np.float32) / 255
    empty = A < 0.004
    B = np.median(C[empty][::7], axis=0) if empty.sum() > 50 else C[0, 0]
    # control: ¿el render 1x compuesto sobre ese fondo coincide con el exportado?
    ra = np.asarray(r, np.float32); a1 = ra[..., 3:] / 255
    comp = ra[..., :3] * a1 + B * (1 - a1)
    small = np.asarray(h.resize(r.size, Image.BOX), np.float32)
    err = float(np.abs(comp - small).mean())
    if err < 7:
        a = np.clip(A, 0, 1)[..., None]
        F = np.where(a > 0.06, (C - (1 - a) * B) / np.maximum(a, 0.06), C)
        out = np.dstack([np.clip(F, 0, 255), a[..., 0] * 255])
        mode = 'recorte'
    else:
        # capas decorativas con opacidad/mezcla: el detalle 2x sale de la diferencia con el fondo,
        # el color se toma del render 1x (transparente)
        diff = np.linalg.norm(small - B, axis=2); sel = a1[..., 0] > 0.04
        k = float((a1[..., 0][sel] * diff[sel]).sum() / max((diff[sel] ** 2).sum(), 1))
        al = np.clip(np.linalg.norm(C - B, axis=2) * k, 0, 1)
        gate = np.asarray(r.getchannel('A').point(lambda v: 255 if v > 2 else 0).filter(ImageFilter.MaxFilter(3)).resize(h.size, Image.BILINEAR), np.float32) / 255
        al *= gate
        # color premultiplicado para que los bordes no se oscurezcan
        pm = np.dstack([ra[..., :3] * a1, ra[..., 3]])
        pm = Image.fromarray(pm.astype(np.uint8), 'RGBA').filter(ImageFilter.GaussianBlur(.6))
        pa = np.asarray(pm.resize(h.size, Image.BICUBIC), np.float32)
        col = np.clip(pa[..., :3] / np.maximum(pa[..., 3:] / 255, 1e-3), 0, 255)
        out = np.dstack([col, al * 255])
        mode = 'mezcla'
    Image.fromarray(out.round().astype(np.uint8), 'RGBA').save(f'{OUT}/{raw}.png', compress_level=4)
    # verificación final contra el render 1x
    o = Image.open(f'{OUT}/{raw}.png').resize(r.size, Image.BOX)
    oa = np.asarray(o, np.float32)
    g = lambda x: x[..., :3] * x[..., 3:] / 255 + 128 * (1 - x[..., 3:] / 255)
    print(f'{raw:20s} {mode:8s} err={err:5.1f} final={np.abs(g(oa)-g(ra)).mean():5.2f} B={B.astype(int)}')

# ---------- Texturas decorativas: se renderizan desde el SVG de Figma sin los fondos ----------
# (la mezcla multiply / color-burn la aplica el sitio por CSS)
import re, subprocess, tempfile
V = {'tarot-612':'612','tarot-613':'613','tarot-617':'617','tarot-720':'720','tarot-721':'721','raices-743':'743','raices-744':'744'}
jobs = []
for raw, k in V.items():
    s = open(f'{O}/pf-fg-v{k}.svg').read()
    s = re.sub(r'<rect width="\d+" height="\d+" fill="#F5F5F5"/>', '', s)
    s = re.sub(r'<rect width="1440" height="\d+" transform="translate\([^)]*\)" fill="#046C95"/>', '', s)
    s = s.replace(' style="mix-blend-mode:multiply"', '').replace(' style="mix-blend-mode:color-burn"', '')
    t = tempfile.NamedTemporaryFile('w', suffix='.svg', delete=False); t.write(s); t.close()
    jobs.append([t.name, f'{OUT}/{raw}.png'])
js = """const {chromium}=require('playwright');const fs=require('fs');(async()=>{const b=await chromium.launch();
const p=await b.newPage({deviceScaleFactor:2});for(const [s,o] of JSON.parse(process.argv[1])){const svg=fs.readFileSync(s,'utf8');
const m=svg.match(/ width="([\\d.]+)" height="([\\d.]+)"/);await p.setViewportSize({width:Math.ceil(+m[1]),height:Math.ceil(+m[2])});
await p.setContent('<body style="margin:0">'+svg);await p.evaluate(()=>new Promise(r=>setTimeout(r,500)));await p.screenshot({path:o,omitBackground:true});}await b.close();})();"""
import json
subprocess.run(['node', '-e', js, json.dumps(jobs)], check=True, cwd=ROOT + '/web')
for raw in V:
    r = np.asarray(Image.open(f'{R}/{raw}.png').convert('RGBA'), np.float32)
    o = np.asarray(Image.open(f'{OUT}/{raw}.png').resize((r.shape[1], r.shape[0]), Image.BOX), np.float32)
    g = lambda x: x[..., :3] * x[..., 3:] / 255 + 128 * (1 - x[..., 3:] / 255)
    print(f'{raw:20s} svg  final={np.abs(g(o)-g(r)).mean():5.2f}  alfa 1x={r[...,3].mean():.0f} 2x={o[...,3].mean():.0f}')
