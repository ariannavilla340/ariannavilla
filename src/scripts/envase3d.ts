/*
 * Envases de «My type of Summer» en 3D.
 * La silueta sale del diseño plano de cada envase (envases-perfil.json: ancho de la pieza en cada altura,
 * medido sobre el propio diseño) y se revoluciona alrededor de su eje. La gráfica es el frente y el dorso
 * de ese mismo diseño plano, proyectados de frente y de atrás, como se ve en los mockups. El relieve
 * de la tapa sale del contorno de la onda que ya dibuja el diseño. No se agrega ningún texto ni detalle.
 */
import {
  AmbientLight, BufferAttribute, DirectionalLight, LatheGeometry, MathUtils, Mesh, MeshPhysicalMaterial, PerspectiveCamera,
  Scene, SRGBColorSpace, TextureLoader, Vector2, WebGLRenderer, PMREMGenerator,
} from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import perfil from '../data/proyectos/envases-perfil.json';

type Perfil = { w: number; h: number; pts: [number, number][] };
const P = perfil as unknown as Record<string, Perfil>;
const STAGE_H = 1790; // alto del visor en «px de diseño» (igual que --px en el CSS)

export type Envase3D = { set: (deg: number) => void; resize: () => void; dispose: () => void };

export async function mountEnvase(host: HTMLElement, id: string, ph: number): Promise<Envase3D> {
  const pf = P[id];
  const renderer = new WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(2, devicePixelRatio));
  renderer.outputColorSpace = SRGBColorSpace;
  const canvas = renderer.domElement;
  canvas.setAttribute('aria-hidden', 'true');
  host.prepend(canvas);

  const loader = new TextureLoader();
  const dir = '/img/p/koreia/env3d/';
  const [map, bump] = await Promise.all([loader.loadAsync(`${dir}${id}.webp`), loader.loadAsync(`${dir}${id}-relieve.webp`)]);
  map.colorSpace = SRGBColorSpace;
  map.anisotropy = renderer.capabilities.getMaxAnisotropy();

  /* perfil: del pie a la corona; escala = alto real del envase en el visor */
  const k = ph / pf.h;
  const pts = [...pf.pts].reverse().map(([hw, y]) => new Vector2(Math.max(0.001, hw * k), (pf.h - y) * k));
  pts.unshift(new Vector2(0, pts[0].y));
  pts.push(new Vector2(0, pts[pts.length - 1].y));
  const g = new LatheGeometry(pts, 112).toNonIndexed();

  /* frente: proyección de frente; dorso: de atrás (el texto se lee normal mirándolo desde atrás) */
  const pos = g.getAttribute('position');
  const uv = new Float32Array(pos.count * 2);
  const width = pf.w * k;
  for (let i = 0; i < pos.count; i += 3) {
    const back = (pos.getZ(i) + pos.getZ(i + 1) + pos.getZ(i + 2)) / 3 < 0;
    for (let j = 0; j < 3; j++) {
      const u = pos.getX(i + j) / width + 0.5;
      uv[(i + j) * 2] = back ? 0.5 + (1 - u) * 0.5 : u * 0.5; // el atlas es «frente | dorso»
      uv[(i + j) * 2 + 1] = pos.getY(i + j) / ph;
    }
  }
  g.setAttribute('uv', new BufferAttribute(uv, 2));

  const mat = new MeshPhysicalMaterial({ map, bumpMap: bump, bumpScale: 2.2, roughness: 0.46, metalness: 0, clearcoat: 0.28, clearcoatRoughness: 0.32 });
  const mesh = new Mesh(g, mat);
  const scene = new Scene();
  const pivot = new Mesh();
  pivot.add(mesh);
  mesh.position.y = -ph / 2;
  scene.add(pivot);

  const pm = new PMREMGenerator(renderer);
  scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environmentIntensity = 0.32;
  scene.add(new AmbientLight(0xffffff, 0.95));
  const key = new DirectionalLight(0xffffff, 1.0); key.position.set(-420, 760, 900); scene.add(key);
  const fill = new DirectionalLight(0xfff1e6, 0.28); fill.position.set(600, -120, 500); scene.add(fill);

  const FOV = 9;
  const cam = new PerspectiveCamera(FOV, 1, 100, 60000);
  const dist = STAGE_H / 2 / Math.tan(MathUtils.degToRad(FOV / 2));
  cam.position.set(0, 0, dist);

  /* el envase se apoya a 52 «px» del borde de abajo, como el resto del visor */
  const place = () => { pivot.position.y = -STAGE_H / 2 + 52 + ph / 2 + 4; };
  place();

  const resize = () => {
    const w = host.clientWidth, h = host.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    canvas.style.cssText = 'position:absolute;inset:0;width:100%;height:100%';
    cam.aspect = w / h;
    /* si el visor es más angosto que alto, se ajusta el campo para que entre el alto completo */
    cam.fov = FOV; cam.zoom = 1; cam.updateProjectionMatrix();
    draw();
  };
  let ang = 0;
  const draw = () => { pivot.rotation.y = MathUtils.degToRad(ang); renderer.render(scene, cam); };
  resize();
  return {
    set: (deg) => { ang = deg; draw(); },
    resize,
    dispose: () => { renderer.dispose(); g.dispose(); mat.dispose(); canvas.remove(); },
  };
}
