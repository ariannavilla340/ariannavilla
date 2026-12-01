/*
 * El visor de la pochoclera, armado en 3D.
 * La forma de cada pieza sale del plano final (visor-geo.json) y su gráfica, de los recortes del
 * arte impreso. Las ranuras y lengüetas del plano definen dónde queda cada parte:
 *   · la banda (A–B–C–D–E) forma el cuerpo; B es la base (calado de la nariz) y D la parte de arriba
 *   · la pieza de las lentes se dobla al medio y queda a la altura de las ranuras horizontales
 *   · el separador entra en la base (1), en las lentes (2) y en la parte de arriba (3)
 *   · la solapa E entra en la ranura de A (4) y la tapa cierra el lado del celular
 */
import {
  Box3, BufferGeometry, DirectionalLight, DoubleSide, Float32BufferAttribute, FrontSide, BackSide, Group, HemisphereLight,
  LineBasicMaterial, LineLoop, MathUtils, Matrix4, Mesh, MeshLambertMaterial, PCFShadowMap, PerspectiveCamera, PlaneGeometry,
  Quaternion, Scene, ShadowMaterial, Shape, ShapeGeometry, Path, SRGBColorSpace, Texture, TextureLoader, Vector2, Vector3, WebGLRenderer,
} from 'three';
import geo from '../data/proyectos/visor-geo.json';

type Ring = [number, number][];
type Poly = { o: Ring; h: Ring[] };
const G = geo as unknown as Record<string, Poly[]>;
const HALF = Math.PI / 2;
const calm = matchMedia('(prefers-reduced-motion: reduce)');
/** inicio de cada paso (0–1); coincide con los textos de DieCut.astro */
export const PHASES = [0, 0.001, 0.13, 0.26, 0.4, 0.54, 0.74, 0.86, 1];
const DURATION = 12500;

/* de coordenadas del plano a posición en el recorte impreso (0–1, desde arriba a la izquierda) */
const UV: Record<string, [string, (x: number, y: number) => [number, number]]> = {
  strip: ['b', (x, y) => [(1541.2 - x) / 1541.2, (273.9 - y) / 273.4]],
  flap: ['d', (x, y) => [(680 - x) / 454, (556 - y) / 282]],
  lens: ['a', (x, y) => [1 - (y - 285.4) / 470.8, (x - 943.5) / 508]],
  divider: ['c', (x, y) => [(x - 749.5) / 148, (y - 302.5) / 271]],
};

const clamp = (v: number) => Math.max(0, Math.min(1, v));
const ease = (v: number) => { const t = clamp(v); return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; };
const span = (t: number, a: number, b: number) => ease((t - a) / (b - a));

export async function mountVisor(root: HTMLElement) {
  const stage = root.querySelector<HTMLElement>('[data-v3d-stage]')!;
  const renderer = new WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(2, devicePixelRatio));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = PCFShadowMap;
  const canvas = renderer.domElement;
  canvas.setAttribute('aria-hidden', 'true');
  stage.prepend(canvas);

  const loader = new TextureLoader();
  const textures: Record<string, Texture> = {};
  await Promise.all(['a', 'b', 'c', 'd'].map(async (id) => {
    const t = await loader.loadAsync(root.dataset[`tex${id.toUpperCase()}`]!);
    t.colorSpace = SRGBColorSpace;
    t.anisotropy = renderer.capabilities.getMaxAnisotropy();
    textures[id] = t;
  }));

  const kraft = new MeshLambertMaterial({ color: 0xf3f1ec, side: BackSide });
  const edge = new LineBasicMaterial({ color: 0xbfa37a });
  const print: Record<string, MeshLambertMaterial> = {};
  for (const [key, [tex]] of Object.entries(UV)) {
    // el borde del recorte es transparente: debajo va el blanco del cartón
    const m = new MeshLambertMaterial({ map: textures[tex], side: FrontSide });
    m.onBeforeCompile = (s) => {
      s.fragmentShader = s.fragmentShader.replace('#include <map_fragment>',
        'vec4 tx = texture2D(map, vMapUv); diffuseColor.rgb *= mix(vec3(0.93), tx.rgb, tx.a);');
    };
    print[key] = m;
  }

  /** una pieza plana: frente impreso, dorso liso y canto. (ox, oy) es su eje de plegado en el plano */
  const piece = (name: string, uv: string, ox: number, oy: number) => {
    const group = new Group();
    for (const poly of G[name]) {
      const pts = (r: Ring) => r.map(([x, y]) => new Vector2(x - ox, -(y - oy)));
      const shape = new Shape(pts(poly.o));
      shape.holes = poly.h.map((h) => new Path(pts(h)));
      const g: BufferGeometry = new ShapeGeometry(shape);
      const pos = g.getAttribute('position');
      const uvs: number[] = [];
      for (let i = 0; i < pos.count; i++) {
        const [u, v] = UV[uv][1](pos.getX(i) + ox, oy - pos.getY(i));
        uvs.push(u, 1 - v);
      }
      g.setAttribute('uv', new Float32BufferAttribute(uvs, 2));
      for (const [mat, z] of [[print[uv], 1.1], [kraft, -1.1]] as const) {
        const m = new Mesh(g, mat);
        m.position.z = z; m.castShadow = true; m.receiveShadow = true;
        group.add(m);
      }
      for (const ring of [poly.o, ...poly.h]) for (const z of [1.15, -1.15]) {
        const line = new LineLoop(new BufferGeometry().setFromPoints(pts(ring).map((p) => new Vector3(p.x, p.y, z))), edge);
        group.add(line);
      }
    }
    return group;
  };
  const hinge = (parent: Group, child: Group, x: number, y: number) => {
    const h = new Group(); h.position.set(x, y, 0); h.add(child); parent.add(h); return h;
  };

  /* cuerpo: B queda quieta y el resto pliega a partir de ella */
  const body = new Group();
  body.add(piece('B', 'strip', 0, 0));
  const C = hinge(body, piece('C', 'strip', 680, 0), 680, 0);
  const D = hinge(C, piece('D', 'strip', 913.5, 0), 233.5, 0);
  const Eart = piece('E', 'strip', 1367.5, 0);
  const E = hinge(D, Eart, 454, 0);
  const A = hinge(body, piece('A', 'strip', 226, 0), 226, 0);
  const floor = hinge(body, piece('floor', 'flap', 0, 273.9), 0, -273.9);
  const lipArt = piece('lip', 'flap', 0, 501);
  const lip = hinge(floor, lipArt, 0, -227.1);

  /* lentes: dos mitades que se doblan, y el separador */
  const lenses = new Group();
  lenses.add(piece('lensL', 'lens', 1197.5, 518.7));
  const lensR = hinge(lenses, piece('lensR', 'lens', 1197.5, 518.7), 0, 0);
  const divider = piece('divider', 'divider', 886.3, 311.7);

  const model = new Group();
  model.add(body, lenses, divider);

  /* posiciones: sobre el plano (inicio) y encastradas (final) */
  const pose = (x: number, y: number, z: number, X: number[], Y: number[], Z: number[], sx: number, sy: number) => ({
    p: new Vector3(x, y, z),
    q: new Quaternion().setFromRotationMatrix(new Matrix4().makeBasis(new Vector3(...X), new Vector3(...Y), new Vector3(...Z))),
    s: new Vector3(sx, sy, 1),
  });
  const flat = (x: number, y: number) => ({ p: new Vector3(x, -y, 0), q: new Quaternion(), s: new Vector3(1, 1, 1) });
  const lensFrom = flat(1197.5, 518.7), lensTo = pose(453, -145, -1.5, [0, 0, 1], [1, 0, 0], [0, 1, 0], 0.961, 1.004);
  const divFrom = flat(886.3, 311.7), divTo = pose(453, -147, 0, [0, 1, 0], [0, 0, 1], [1, 0, 0], 0.915, 0.924);
  const move = (o: Group, a: typeof lensTo, b: typeof lensTo, k: number, lift: number) => {
    o.position.lerpVectors(a.p, b.p, k);
    o.position.z -= Math.sin(Math.PI * k) * lift; // "arriba" una vez que el plano está apoyado
    o.quaternion.slerpQuaternions(a.q, b.q, k);
    o.scale.lerpVectors(a.s, b.s, k);
  };

  const scene = new Scene();
  const turn = new Group(); // da vuelta el plano: la cara impresa queda hacia afuera
  turn.add(model);
  scene.add(turn);
  scene.add(new HemisphereLight(0xffffff, 0x9db4bd, 2.2));
  const sun = new DirectionalLight(0xffffff, 1.15);
  sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024);
  sun.shadow.radius = 5;
  sun.shadow.bias = -0.0008;
  Object.assign(sun.shadow.camera, { left: -1100, right: 1100, top: 1100, bottom: -1100, near: 100, far: 4200 });
  scene.add(sun, sun.target);
  const fill = new DirectionalLight(0xffffff, 0.65); // acompaña a la cámara: la cara que se mira nunca queda apagada
  scene.add(fill, fill.target);
  const ground = new Mesh(new PlaneGeometry(6000, 6000), new ShadowMaterial({ opacity: 0.22, side: DoubleSide }));
  ground.rotation.x = -HALF; ground.receiveShadow = true;
  scene.add(ground);
  const camera = new PerspectiveCamera(30, 1, 20, 12000);

  let t = 0, open = 0, openGoal = 0, az = 0, el = 0, playing = false, last = 0, raf = 0, seen = true;
  let swing: { az: number; el: number } | null = null; // giro suave de cámara

  const setPose = () => {
    turn.rotation.x = HALF * span(t, 0, 0.13);
    const fold = span(t, 0.13, 0.26);
    lensR.rotation.y = Math.PI * fold;
    lensR.position.z = -2.6 * fold;
    move(lenses, lensFrom, lensTo, span(t, 0.26, 0.4), 330);
    move(divider, divFrom, divTo, span(t, 0.42, 0.54), 520);
    C.rotation.y = HALF * span(t, 0.54, 0.65);
    D.rotation.y = HALF * span(t, 0.63, 0.74);
    const a = span(t, 0.8, 0.86);
    E.rotation.y = HALF * span(t, 0.74, 0.8);
    Eart.position.z = -3.4 * E.rotation.y / HALF;
    A.rotation.y = -HALF * a;
    A.scale.x = 1 + 0.033 * a;
    const f = span(t, 0.86, 0.93), g = span(t, 0.91, 0.97);
    // la tapa abierta queda horizontal, como bandeja para apoyar el celular
    floor.rotation.x = HALF * f * (1 - open);
    floor.scale.y = 1 + 0.029 * f;
    lip.rotation.x = HALF * g * (1 - open * 0.35); // abierta, la pestaña queda levantada y sostiene el celular
    lipArt.position.z = 3 * g * (1 - open);
  };

  /* la cámara acompaña el armado y encuadra siempre todo lo que se está mostrando */
  const corners = Array.from({ length: 8 }, () => new Vector3());
  const bounds = new Box3(), centre = new Vector3(), dir = new Vector3(), right = new Vector3(), up = new Vector3(), rel = new Vector3();
  const view = () => {
    setPose();
    turn.updateMatrixWorld(true);
    bounds.setFromObject(model);
    bounds.getCenter(centre);
    const k1 = span(t, 0, 0.14), k2 = span(t, 0.86, 1);
    // al terminar, la cámara rodea el visor para presentarlo de frente (el lado con el logo)
    const k3 = span(t, 0.935, 1);
    const yaw = MathUtils.degToRad(-30 * k1 - 8 * k2 + 184 * k3) + az;
    const pitch = MathUtils.clamp(MathUtils.degToRad(36 * k1 - 15 * k2) + el, -0.2, 1.35);
    dir.set(Math.sin(yaw) * Math.cos(pitch), Math.sin(pitch), Math.cos(yaw) * Math.cos(pitch));
    right.crossVectors(new Vector3(0, 1, 0), dir).normalize();
    up.crossVectors(dir, right);
    const { min: a, max: b } = bounds;
    corners.forEach((c, i) => c.set(i & 1 ? b.x : a.x, i & 2 ? b.y : a.y, i & 4 ? b.z : a.z));
    const tv = Math.tan(MathUtils.degToRad(camera.fov / 2)), th = tv * camera.aspect;
    let dist = 0;
    for (const c of corners) {
      rel.subVectors(c, centre);
      dist = Math.max(dist, rel.dot(dir) + Math.abs(rel.dot(right)) / th, rel.dot(dir) + Math.abs(rel.dot(up)) / tv);
    }
    camera.position.copy(centre).addScaledVector(dir, dist * (1.1 + 0.08 * k2));
    camera.lookAt(centre);
    ground.position.y = a.y - 6;
    ground.visible = t > 0.06;
    sun.target.position.copy(centre);
    sun.position.copy(centre).add(new Vector3(-500, 1500, 800));
    fill.target.position.copy(centre);
    fill.position.copy(camera.position);
    renderer.render(scene, camera);
  };

  const range = root.querySelector<HTMLInputElement>('[data-v3d-range]')!;
  const main = root.querySelector<HTMLButtonElement>('[data-v3d-play]')!;
  const lid = root.querySelector<HTMLButtonElement>('[data-v3d-lid]')!;
  const caps = [...root.querySelectorAll<HTMLElement>('[data-v3d-cap]')];
  const ui = () => {
    range.value = String(Math.round(t * 1000));
    range.style.setProperty('--p', `${t * 100}%`);
    let n = 0;
    PHASES.forEach((p, i) => { if (t >= p - 1e-6) n = i; });
    caps.forEach((c, i) => c.classList.toggle('is-on', i === n));
    root.dataset.state = playing ? 'playing' : t >= 1 ? 'done' : t <= 0 ? 'start' : 'paused';
    lid.hidden = t < 1;
    if (t < 1) { open = openGoal = 0; lid.setAttribute('aria-pressed', 'false'); }
  };

  const frame = (now: number) => {
    const dt = Math.min(60, last ? now - last : 16); last = now;
    if (playing) {
      t = Math.min(1, t + dt / DURATION);
      if (t >= 1) playing = false;
      ui();
    }
    if (open !== openGoal) {
      open = calm.matches ? openGoal : open + Math.sign(openGoal - open) * Math.min(Math.abs(openGoal - open), dt / 700);
    }
    if (swing) {
      const k = calm.matches ? 1 : 1 - Math.pow(0.001, dt / 900);
      az += (swing.az - az) * k; el += (swing.el - el) * k;
      if (Math.abs(swing.az - az) + Math.abs(swing.el - el) < 0.004) swing = null;
    }
    view();
    raf = seen && (playing || swing || open !== openGoal) ? requestAnimationFrame(frame) : 0;
  };
  const wake = () => { if (!raf) { last = 0; raf = requestAnimationFrame(frame); } };

  const play = () => {
    if (calm.matches) { // sin movimiento: se avanza de a un paso
      t = PHASES.find((p) => p > t + 0.002) ?? 0; playing = false;
    } else {
      if (t >= 1) { t = 0; az = el = 0; }
      swing = null;
      playing = !playing;
    }
    ui(); wake();
  };
  main.addEventListener('click', play);
  root.querySelector('[data-v3d-reset]')!.addEventListener('click', () => { playing = false; swing = null; t = 0; az = el = 0; ui(); wake(); });
  range.addEventListener('input', () => { playing = false; swing = null; t = Number(range.value) / 1000; ui(); wake(); });
  lid.addEventListener('click', () => {
    openGoal = openGoal ? 0 : 1;
    lid.setAttribute('aria-pressed', String(!!openGoal));
    // abierta, se mira desde el lado donde va el celular; al cerrar vuelve a la vista de presentación
    swing = openGoal ? { az: 0.08, el: 0.24 } : { az: 0, el: 0 };
    wake();
  });

  /* girar el modelo: arrastre (en el celular, el gesto vertical sigue desplazando la página) */
  let drag: { x: number; y: number; az: number; el: number } | null = null;
  stage.addEventListener('pointerdown', (e) => {
    if (e.button !== 0) return;
    swing = null; drag = { x: e.clientX, y: e.clientY, az, el };
    stage.setPointerCapture(e.pointerId); stage.classList.add('is-drag');
  });
  stage.addEventListener('pointermove', (e) => {
    if (!drag) return;
    az = drag.az - (e.clientX - drag.x) * 0.0085;
    if (e.pointerType === 'mouse') el = MathUtils.clamp(drag.el + (e.clientY - drag.y) * 0.006, -0.7, 1);
    wake();
  });
  const end = () => { drag = null; stage.classList.remove('is-drag'); };
  stage.addEventListener('pointerup', end);
  stage.addEventListener('pointercancel', end);
  stage.addEventListener('keydown', (e) => {
    const k: Record<string, [number, number]> = { ArrowLeft: [0.26, 0], ArrowRight: [-0.26, 0], ArrowUp: [0, 0.16], ArrowDown: [0, -0.16] };
    if (e.key === 'Home') { az = el = 0; }
    else if (k[e.key]) { az += k[e.key][0]; el = MathUtils.clamp(el + k[e.key][1], -0.7, 1); }
    else return;
    e.preventDefault(); wake();
  });

  const resize = () => {
    const w = stage.clientWidth, h = stage.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h; camera.updateProjectionMatrix();
    wake();
  };
  new ResizeObserver(resize).observe(stage);
  new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (seen) wake(); }).observe(stage);
  resize(); ui();
  root.classList.add('is-ready');

  return {
    /** se llama al tocar «Armá»: muestra las piezas planas y arranca la transformación */
    start() {
      playing = false; t = 0; az = el = 0; ui(); resize();
      if (!calm.matches) setTimeout(() => { if (t === 0 && !playing && stage.clientWidth) play(); }, 900);
    },
    stop() { playing = false; ui(); },
  };
}
