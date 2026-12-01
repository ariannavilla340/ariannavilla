/** Motor de la firma: convierte los cortes de data/signature.ts en la máscara que avanza cuadro a cuadro. */
import type { Stroke } from '../data/signature';

interface Sample { c: number[]; at: number }

const spline = (p0: number, p1: number, p2: number, p3: number, u: number) =>
  0.5 * (2 * p1 + (p2 - p0) * u + (2 * p0 - 5 * p1 + 4 * p2 - p3) * u * u + (3 * p1 - p0 - 3 * p2 + p3) * u * u * u);

/** Suaviza la cinta y reparte el "tiempo de pluma": un poco más lento en las curvas cerradas. */
function prepare(cuts: number[][]) {
  const pts: number[][] = [];
  const STEPS = 10;
  for (let i = 0; i < cuts.length - 1; i++) {
    const [a, b, c, d] = [cuts[Math.max(0, i - 1)], cuts[i], cuts[i + 1], cuts[Math.min(cuts.length - 1, i + 2)]];
    for (let s = i ? 1 : 0; s <= STEPS; s++) pts.push(b.map((_, k) => spline(a[k], b[k], c[k], d[k], s / STEPS)));
  }
  const mid = pts.map((p) => [(p[0] + p[2]) / 2, (p[1] + p[3]) / 2]);
  const steps = mid.map((m, i) => (i ? Math.hypot(m[0] - mid[i - 1][0], m[1] - mid[i - 1][1]) : 0));
  const angle = mid.map((m, i) => (i ? Math.atan2(m[1] - mid[i - 1][1], m[0] - mid[i - 1][0]) : 0));
  const turn = angle.map((a, i) => (i > 1 ? Math.abs(Math.atan2(Math.sin(a - angle[i - 1]), Math.cos(a - angle[i - 1]))) : 0));
  /* promedio local para que la velocidad cambie de a poco, sin tirones */
  const soft = turn.map((_, i) => { let s = 0, n = 0; for (let j = i - 8; j <= i + 8; j++) if (j >= 0 && j < turn.length) { s += turn[j]; n++; } return s / n; });
  let total = 0;
  const samples: Sample[] = pts.map((c, i) => { total += steps[i] + soft[i] * 4.2; return { c, at: total }; });
  samples.forEach((s) => (s.at /= total));
  return samples;
}

/* curva de Hermite: "ease" frena la entrada y la salida sin llegar nunca a detener la pluma */
const eased = (u: number, [i, o]: [number, number]) => {
  const m0 = 1 - i * 0.85, m1 = 1 - o * 0.85;
  return (u * u * u - 2 * u * u + u) * m0 + (-2 * u * u * u + 3 * u * u) + (u * u * u - u * u) * m1;
};

const f = (n: number) => n.toFixed(2);
/* todos los tramos giran en el mismo sentido: así, donde se superponen, se suman y no se restan */
function quad(a: number[], b: number[]) {
  const q = [[a[0], a[1]], [b[0], b[1]], [b[2], b[3]], [a[2], a[3]]];
  let area = 0;
  for (let i = 0; i < 4; i++) area += q[i][0] * q[(i + 1) % 4][1] - q[(i + 1) % 4][0] * q[i][1];
  if (area < 0) q.reverse();
  return 'M' + q.map((p) => f(p[0]) + ' ' + f(p[1])).join('L') + 'Z';
}

export function createInk(strokes: Stroke[]) {
  const list = strokes.map((s) => ({ ...s, samples: prepare(s.cuts) }));
  const end = Math.max(...list.map((s) => s.t0 + s.dur));
  /** máscara de una letra en el segundo t */
  const frame = (part: Stroke['part'], t: number) => {
    let d = '';
    for (const s of list) {
      if (s.part !== part || t <= s.t0) continue;
      const u = Math.min(1, (t - s.t0) / s.dur);
      const p = Math.min(1, Math.max(0, eased(u, s.ease)));
      const q = s.samples;
      let i = 1;
      for (; i < q.length && q[i].at <= p; i++) d += quad(q[i - 1].c, q[i].c);
      if (i < q.length && p > q[i - 1].at) {
        const k = (p - q[i - 1].at) / (q[i].at - q[i - 1].at);
        d += quad(q[i - 1].c, q[i].c.map((v, n) => q[i - 1].c[n] + (v - q[i - 1].c[n]) * k));
      }
    }
    return d;
  };
  /** reproduce la firma; devuelve una función para cortarla */
  const play = (draw: (t: number) => void, done?: () => void, speed = 1, from = 0) => {
    let raf = 0, start = 0;
    const tick = (now: number) => {
      start ||= now;
      const t = from + ((now - start) / 1000) * speed;
      draw(Math.min(t, end));
      if (t < end) raf = requestAnimationFrame(tick);
      else done?.();
    };
    draw(from);
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  };
  return { frame, play, end };
}
