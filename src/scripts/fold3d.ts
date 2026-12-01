/**
 * Desplegable de cinco paneles cuadrados, impreso de los dos lados, con plegado en rollo.
 * Posiciones vistas de frente, de izquierda a derecha: 0 1 2 3 4 (la 4 es la tapa y queda quieta).
 * Se pliega primero la 0 sobre la 1, después ese paquete sobre la 2, y así hasta que la 3
 * (contratapa) pasa por detrás de la tapa. Cerrado: tapa adelante, contratapa atrás.
 */
export const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const ease = (k: number) => (k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2);
const smooth = (k: number) => k * k * (3 - 2 * k);

export class Fold3D {
  p = 0;        // 0 abierto · 1 cerrado
  turn = 0;     // 0 se ve el frente · 1 se ve el dorso
  w = 100;
  private zoom = 2;
  private raf = 0;
  private panels: HTMLElement[];
  private model: HTMLElement;
  private floor: HTMLElement;
  onchange?: () => void;

  constructor(public root: HTMLElement) {
    this.model = root.querySelector('.f3d__model')!;
    this.floor = root.querySelector('.f3d__floor')!;
    this.panels = [0, 1, 2, 3, 4].map((i) => root.querySelector<HTMLElement>(`[data-p="${i}"]`)!);
    new ResizeObserver(() => this.measure()).observe(root);
    this.measure();
  }

  private measure() {
    const { width, height } = this.root.getBoundingClientRect();
    if (!width) return;
    this.w = Math.min((width * 0.95) / 5, height * 0.62);
    /* data-fill: cuánto del alto ocupa el cuadrado cerrado */
    this.zoom = Math.min((height * Number(this.root.parentElement?.dataset.fill ?? 0.74)) / this.w, (width * 0.7) / this.w, 2.5);
    this.root.style.setProperty('--w', `${this.w}px`);
    this.draw();
  }

  draw() {
    const { w, p, turn } = this;
    const xs = [0, w];
    let cum = 0, x = 0;
    /* cada pliegue ocupa su tramo, apenas superpuesto con el siguiente */
    const angle = [0, 1, 2, 3].map((i) => 180 * smooth(Math.min(1, Math.max(0, (p - i * 0.22) / 0.34))));
    for (let i = 3; i >= 0; i--) {
      const a = angle[i];
      cum += a;
      x -= w * Math.cos((cum * Math.PI) / 180);
      xs.push(x);
      /* el pequeño desplazamiento en profundidad es el espesor del papel */
      this.panels[i].style.transform = `translateZ(${(-(i + 1) * 1.4 * a) / 180}px) rotateY(${-a}deg)`;
      this.panels[i].style.setProperty('--sh', String(Math.abs(Math.sin((cum * Math.PI) / 180)) * 0.5));
    }
    const min = Math.min(...xs), max = Math.max(...xs);
    const closed = Math.min(1, Math.max(0, (5 * w - (max - min)) / (4 * w)));
    const scale = 1 + (this.zoom - 1) * Math.pow(closed, 1.6);
    const depth = Math.sin(Math.PI * Math.min(1, p));
    const side = Math.cos(Math.PI * turn);
    const rx = -16 * depth, ry = 180 * turn + 17 * depth * side;
    this.model.style.transform = `scale(${scale}) rotateX(${rx}deg) rotateY(${ry}deg) translateX(${-(min + max) / 2}px)`;
    const spread = (max - min) * scale * Math.max(0.25, Math.abs(Math.cos(Math.PI * turn)));
    this.floor.style.width = `${spread * 1.04}px`;
    this.floor.style.translate = `-50% ${(w * scale) / 2 - 6}px`;
    this.onchange?.();
  }

  stop() { cancelAnimationFrame(this.raf); }

  to(target: { p?: number; turn?: number }, ms: number): Promise<void> {
    this.stop();
    const p0 = this.p, t0 = this.turn, p1 = target.p ?? p0, t1 = target.turn ?? t0;
    if (calm || ms <= 0 || (p0 === p1 && t0 === t1)) { this.p = p1; this.turn = t1; this.draw(); return Promise.resolve(); }
    return new Promise((done) => {
      const start = performance.now();
      const step = (now: number) => {
        const k = Math.min(1, (now - start) / ms);
        /* el plegado ya tiene su propio suavizado por tramo: acá avanza casi parejo */
        this.p = p0 + (p1 - p0) * (k * 0.6 + ease(k) * 0.4);
        this.turn = t0 + (t1 - t0) * ease(k);
        this.draw();
        if (k < 1) this.raf = requestAnimationFrame(step); else done();
      };
      this.raf = requestAnimationFrame(step);
    });
  }
}
