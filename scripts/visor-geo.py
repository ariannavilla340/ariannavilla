"""
Genera src/data/proyectos/visor-geo.json: la geometría del visor de la pochoclera, tomada
trazo por trazo del plano final (Figma «PACKAGING», página «TP2 láminas», grupo 514:3).
Unidades: píxeles del plano (x a la derecha, y hacia abajo). Requiere: pip install shapely
"""
import json, math, re
from pathlib import Path
from shapely.geometry import Polygon, Point, box
from shapely.ops import unary_union

def path(d, ox=0, oy=0, steps=14):
    tok = re.findall(r'[MLCZ]|-?\d+(?:\.\d+)?', d)
    i, cur, pts, cmd = 0, (0, 0), [], None
    def num():
        nonlocal i
        v = float(tok[i]); i += 1; return v
    while i < len(tok):
        if tok[i] in 'MLCZ': cmd = tok[i]; i += 1
        if cmd == 'Z': continue
        if cmd in 'ML':
            cur = (num() + ox, num() + oy); pts.append(cur)
        else:
            c1 = (num() + ox, num() + oy); c2 = (num() + ox, num() + oy); e = (num() + ox, num() + oy)
            for k in range(1, steps + 1):
                t = k / steps; u = 1 - t
                pts.append(tuple(u**3*cur[j] + 3*u*u*t*c1[j] + 3*u*t*t*c2[j] + t**3*e[j] for j in (0, 1)))
            cur = e
    return pts

# banda: borde superior (ojos) con la curva de la nariz (B) y de la frente (D)
s1 = path("M 679.9 0 C 652.5 44.8 612.5 79.3 564.5 101.3 C 548 108.3 533.5 114.5 518.8 117.2 C 512.3 118.4 506.8 123 504.1 128.9 L 486.7 166.6 C 481.8 181.8 467.8 191.9 451.9 192 C 435.9 192 421.8 181.7 416.9 166.6 L 400.7 128.9 C 398 122.8 392.5 118.4 385.9 117.2 C 370.2 114.2 344.2 108.3 330.8 99.6 C 281.5 75.9 249 45.9 224.5 0 L 0 0 L 0 273.2 L 226.1 273.2", .5, .7)
s2 = path("M 0 0 L 235 0 C 256 46 309.5 95.3 376.2 112.9 C 442.8 130.4 484.5 130.4 544.9 112.9 C 605.3 95.3 663.5 46 689.6 0 L 704.3 0 L 719.4 90.7 L 862.7 90.7 L 862.7 201.5 L 765.5 237.5 L 765.5 273.4 L 2.5 273.4", 678.5, .5)
strip = Polygon(s1 + s2[::-1]).buffer(0)
slot = lambda x0, x1, y0=136.5, y1=153.5: box(x0, y0, x1, y1)
slits = unary_union([slot(97.5, 162.5), slot(273.5, 337.5), slot(574, 639), slot(744, 814.5), slot(955.5, 1020.5),
    slot(1258.5, 1325.5), slot(1467.5, 1532.5),
    box(451, 220.5, 454, 261), box(1139, 164.5, 1142, 239.5), box(74, 91.5, 77, 241.5)])
strip = strip.difference(slits)
cuts = {'A': (-5, 226), 'B': (226, 680), 'C': (680, 913.5), 'D': (913.5, 1367.5), 'E': (1367.5, 1545)}
shapes = {k: strip.intersection(box(a, -5, b, 280)) for k, (a, b) in cuts.items()}

shapes['floor'] = box(226, 273.9, 680, 501)
shapes['lip'] = box(226, 501, 680, 556)

plate = Polygon(path("M 252.6 419 L 239.9 422.6 L 239.9 459.4 L 180.3 459.4 L 176.7 470.8 L 111.9 470.8 L 108.3 459.4 L 12.7 459.4 L 12.7 422.6 L 0 419 L 0 354.2 L 10.9 350.6 L 10.9 122.1 L 0 118.5 L 0 53.7 L 12.7 50.1 L 12.7 7.2 L 108.3 7.2 L 111.9 0 L 176.7 0 L 180.3 7.2 L 239.9 7.2 L 239.9 50.1 L 252 53 L 265.3 50.1 L 265.3 7.2 L 324.9 7.2 L 328.5 0 L 393.3 0 L 396.9 7.2 L 493.5 7.2 L 493.5 50.1 L 508 53.7 L 508 118.5 L 493.5 122.1 L 493.5 350.6 L 508 354.2 L 508 419 L 493.5 422.6 L 493.5 459.4 L 396.9 459.4 L 393.3 470.8 L 328.5 470.8 L 324.9 459.4 L 265.3 459.4 L 265.3 422.6 Z", 943.5, 285.4))
nose = Polygon(path("M 96.2 178.9 C 98.4 179.6 99.9 181.7 99.9 184 L 99.9 232 L 112.6 235.6 L 125.3 232 L 125.3 176.3 L 192.2 154.5 C 200.3 152.6 207.7 148.4 213.6 142.4 C 219.2 135.5 222.1 127.7 221.6 118.7 C 222.1 109.7 219.2 99.9 213.6 93 C 207.7 87 200.3 82.8 192.2 80.9 L 125.3 59.1 L 125.3 3.5 L 112.4 0 L 99.9 3.5 L 99.9 51.4 C 99.9 53.8 98.4 55.8 96.2 56.6 L 32.1 77.5 C 23.3 79.6 15.3 84.1 9 90.6 C 2.7 98.2 -0.5 108.9 0.1 118.7 C -0.5 128.6 2.7 137.2 9 144.8 C 15.3 151.3 23.3 155.9 32.1 158 Z", 1083.1, 403)).buffer(0)
holes = [Point(x, y).buffer(45.7, 24) for x in (1067.6, 1323.9) for y in (406.3, 635.3)]
plate = plate.difference(unary_union([nose, *holes, box(1003, 516.3, 1065, 525.3), box(1324, 516.3, 1386, 525.3)]))
shapes['lensL'] = plate.intersection(box(900, 250, 1197.5, 800))
shapes['lensR'] = plate.intersection(box(1197.5, 250, 1500, 800))

shapes['divider'] = Polygon(path("M 0 261.8 L 0 9.2 L 15.8 9.2 L 15.8 0 L 54.5 0 L 54.5 9.2 L 76.6 9.2 C 77.5 32.5 83.6 55.3 94.4 75.9 C 104.5 91.5 119.4 103.2 136.8 109.3 L 136.8 144.1 L 148 144.1 L 148 215.9 L 136.8 215.9 L 136.8 261.8 L 110.6 261.8 L 110.6 271 L 36.9 271 L 36.9 261.8 Z", 749.5, 302.5))

def rings(g):
    polys = [g] if g.geom_type == 'Polygon' else [p for p in g.geoms if p.area > 20]
    r = lambda c: [[round(x, 1), round(y, 1)] for x, y in list(c.coords)[:-1]]
    return [{'o': r(p.simplify(.35).exterior), 'h': [r(i) for i in p.simplify(.35).interiors]} for p in polys]

out = Path(__file__).resolve().parent.parent / 'src/data/proyectos/visor-geo.json'
out.write_text(json.dumps({k: rings(v) for k, v in shapes.items()}, separators=(',', ':')))
print(out, out.stat().st_size, {k: len(rings(v)) for k, v in shapes.items()})
