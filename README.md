# Portfolio · Arianna Villa Loret de Mola

Sitio web del portfolio, construido a partir del diseño de Figma (página "PARA FIGMA SITES") y de los
proyectos publicados en Behance.

## Tecnología

- **Astro** (sitio estático) + TypeScript sin frameworks de interfaz. Cada página se genera como HTML
  real: carga rápido, se indexa bien en buscadores y el JavaScript es mínimo.
- Textos y proyectos separados del diseño, en `src/data/`, para actualizar sin tocar componentes.
- Tipografías incluidas en el proyecto (Inter, Montserrat, Source Serif 4).
- Imágenes en WebP.

## Verlo en tu computadora

Necesitás [Node.js](https://nodejs.org) 22.23.4 o superior.

```bash
npm install
npm run dev       # desarrollo: http://localhost:4321
npm run build     # versión final en la carpeta dist/
npm run preview   # prueba la versión final
```

## Publicarlo

1. Creá un repositorio en GitHub y subí **el contenido de esta carpeta**.
2. En [Vercel](https://vercel.com) o [Netlify](https://www.netlify.com), elegí "importar proyecto" y
   seleccioná el repositorio. La configuración ya está incluida (`vercel.json` / `netlify.toml`).
3. Cada servicio te da una dirección propia (algo como `tu-nombre.vercel.app`). Revisá las condiciones
   vigentes del plan gratuito antes de crear la cuenta.
4. Cuando tengas la dirección definitiva, agregá la variable de entorno `SITE_URL`
   (por ejemplo `https://tudominio.com`) y volvé a publicar. Con eso se completan las URL de SEO,
   la imagen para compartir y `sitemap.xml`.

Un dominio propio (`.com`, `.com.ar`, etc.) es pago y se conecta después desde el mismo panel.

Sin GitHub: ejecutá `npm run build` y arrastrá la carpeta `dist/` a Netlify.

## Dónde se cambia cada cosa

| Qué | Dónde |
|---|---|
| Mail, teléfono, WhatsApp, Instagram, Behance, CV, playlist | `src/data/site.ts` |
| CV en PDF | Copiar a `public/cv.pdf` y poner `cvUrl: '/cv.pdf'` en `site.ts` |
| Lista, orden, categorías y visibilidad de proyectos | `src/data/projects.ts` |
| Nombres de las categorías (filtros) | `src/data/categories.ts` |
| Contenido de cada proyecto | `src/data/proyectos/<slug>.ts` |
| Textos largos tomados de Figma | `src/data/figma-texts.json` (`**negrita**`) |
| Traducciones al inglés y textos cortos de celular | `src/i18n/` (o `tx()` junto al contenido) |
| Carrusel y mini kit del inicio | `src/data/home.ts` |
| Páginas de los libros interactivos | `src/data/books.ts` y `public/img/books/` |
| Carruseles de mockups | `src/data/mockups.json` y `public/img/mockups/` |
| Animación de entrada | `src/components/Intro.astro` |
| Transiciones y efectos de scroll | `src/styles/motion.css` y `src/scripts/transitions.ts` |
| Colores y estilos generales | `src/styles/global.css` |
| Estilos de las páginas de proyecto | `src/styles/project.css`, `project-more.css`, `book.css` |

## Idiomas

El sitio genera español e inglés en el mismo HTML y el botón ES/EN cambia al instante, sin recargar.
`?lang=en` abre directamente en inglés. **Todo texto nuevo necesita su traducción**; si falta, la
compilación se detiene y dice cuál es. La forma más simple es escribir los dos juntos:

```ts
import { tx } from '../../i18n/tx';
tx('Texto en español', 'English text', 'Versión corta para celular', 'Short mobile version')
```

Las dos versiones cortas son opcionales. Los textos originales completos se conservan.

## Agregar un proyecto nuevo

1. Guardá la tarjeta en `public/img/cards/<nombre>.webp` (828 × 590) y las imágenes en
   `public/img/p/<proyecto>/`, y ejecutá `python3 scripts/media-sizes.py` (necesita Pillow) para
   anotar sus medidas en `src/data/media.json`.
2. Creá `src/data/proyectos/<slug>.ts` tomando como modelo `un-jardin-de-historias.ts`.
   La página se arma con **bloques** (ver `types.ts`): `story` (texto e imágenes), `showcase` (galería),
   `foldout` (desplegable), `deck` (tarjetas apiladas), `typo` (paleta y tipografías), `book` (libro
   hojeable), `brand` (isologo a isotipo), `prototype` (prototipo de Figma), `sleeve` (faja en 3D),
   `reveal` (antes / después), `gallery` (fotos y mockups en carrusel), `chapter`, `profile` y `anatomy`
   (Koreia), `gift` (tarjeta que se saca y se gira), `turn` (caja en 3D armada con sus seis caras),
   `bottle` (etiqueta plana envuelta sobre la botella, en Suyu) y `diecut` (troquel que se desprende,
   se arma en 3D y se usa, en Buscando a Nemo), entre otros.
3. Agregalo en `src/data/projects.ts` con sus categorías (`tags`). Los filtros se arman solos y una
   categoría aparece cuando al menos un proyecto la usa. `hidden: true` oculta un proyecto sin borrarlo.

## Piezas con comportamiento propio

- **Carrusel infinito:** agregá `loop: true` a un bloque `gallery`. Avanza solo, se arrastra con mouse
  o dedo, tiene botón de pausa y no se mueve solo si el dispositivo pide reducir el movimiento
  (`components/project/Loop.astro`, `scripts/loop.ts`).
- **Aclaración al comienzo de un proyecto:** campo `note` (My type of Summer e Inti Zen – Suyu).
- **Fotos de detalle debajo del texto:** bloque `story` con `layout: 'under'`.
- **Envases de Koreia en 3D:** `scripts/envase3d.ts` (three.js, se carga al elegir «Envase»). Revoluciona la
  silueta medida sobre cada diseño plano (`data/proyectos/envases-perfil.json`) y proyecta el frente y el
  dorso de ese diseño (`public/img/p/koreia/env3d/<id>.webp`, atlas frente | dorso); el relieve de la tapa
  (`<id>-relieve.webp`) sale del contorno de la onda del propio diseño. Se regenera con
  `python3 scripts/envases-3d.py` (desde la carpeta web). Sección circular supuesta; sin WebGL queda el
  frente y dorso fijos.
- **Trama de Suyu:** `public/img/p/suyu/trama-par.svg` son los vectores originales del relieve de la botella
  (Figma TP1, «Group 8»); el bloque «Una nueva forma de tomar té» los usa a 7 % de opacidad (`texture`).
- **Visor 3D de Buscando a Nemo:** `scripts/visor3d.ts` (usa three.js y se descarga recién al tocar
  «Armá»). La geometría sale del troquel final de Figma con `python3 scripts/visor-geo.py`
  (necesita `shapely`) y queda en `src/data/proyectos/visor-geo.json`.
- **Giro 360° de los productos de Koreia:** está preparado pero **inactivo** porque faltan las vistas.
  Para activarlo, guardá por producto las imágenes de un giro completo (24 a 36, misma cámara, luz y
  tamaño, numeradas `01.webp`, `02.webp`…) en `public/img/p/koreia/giro/gotas/`, `…/tinta/` y
  `…/mascara/`, y volvé a compilar. Con 12 o más imágenes aparece la vista «360°».

## Imágenes

Los originales no están en este paquete (pesan cientos de MB). Para cambiar una imagen, reemplazá el
archivo en `public/img/` por tu original, con el mismo nombre y proporción, en WebP.

**No vuelvas a ejecutar `prepare-assets.py` ni `prepare-projects.py` sobre la versión actual:** son de
una versión anterior y pisarían imágenes nuevas.

Los scripts que generaron las imágenes (no hacen falta para publicar) esperan las carpetas
`../originals` y `../raw` junto al proyecto:

- `scripts/restore-alpha.py` y `scripts/prepare-assets.py`: exportaciones de Figma, GIF, libros y carruseles.
- `scripts/prepare-projects.py`: imágenes de los proyectos tomadas de Behance.

## Para probar

- El botón **Ver intro** del banner de inicio vuelve a mostrar la animación.
- `/?intro=1` repite la animación de entrada (normalmente se ve solo en la primera visita). Se saltea
  con clic, tecla o scroll, y no aparece si el dispositivo pide reducir el movimiento.
- Las transiciones entre páginas usan una función de navegadores recientes; en los que no la tienen,
  la navegación es normal.

## Pendientes

- [ ] Probar en Safari, Firefox y un celular real (se probó en Chromium).
- [ ] Después de publicar, probar el prototipo de El lado B en una ventana de incógnito (depende de que
      el Figma siga compartido con "cualquiera con el enlace").
- [ ] CV en PDF y enlace de la playlist.
- [ ] El gato negro: PDF para mejorar la nitidez del libro.
- [ ] Originales en mayor calidad: foto del banner de inicio, decoración del árbol, paneles de Animales
      exóticos, elementos gráficos de El lado B y recortes de Pedaleando.
- [ ] Koreia: confirmar la posición de la gift card sobre el dorso del cartón; enviar una foto en buena
      calidad de la faja puesta en el neceser (hoy es un recorte de un mockup); revisar errores de texto
      dentro de algunos mockups ("verrano", "Frutilla & candia", "Gotites") y las medidas del neceser
      (se usó 20 × 15 × 6 cm; una mesa de trabajo anterior dice 19,5 × 5,5).
- [ ] Koreia: el visor «Envase» es 3D, pero asume sección circular y la tapa/cuerpo con el mismo material;
      si tenés el modelo real (`.glb`, `.obj`, `.blend`) o las medidas de profundidad, se ajusta.
      El giro por fotos de los mockups (`public/img/p/koreia/giro/…`) sigue inactivo sin las vistas.
- [ ] Buscando a Nemo: confirmar el orden de armado del visor 3D (se dedujo de los encastres 1 a 4), qué
      cara de las lentes mira a los ojos y si el plano numerado («Ver el plano de encastres») es el
      vigente: difiere del troquel final en la solapa, el separador y los calados de las lentes. El
      visor no incluye lentes ni celular.
- [ ] Buscando a Nemo: al quitar «Una segunda vida» se fueron los enlaces de descarga de Thunderhouse
      Pro y Pacaembu.
- [ ] Koreia: la caja de la máscara dice 7 ml en el frente y las fotos, y "Contenido neto: 30 ml" en
      el dorso (el envase plano también dice 30 ml). Confirmar cuál va. Los envases se giran en 3D con
      frente y dorso de los diseños planos; los laterales repiten el borde de esos diseños.
- [ ] Suyu: las etiquetas dicen 350 ml en el frente y 330 ml aparece en la lámina de presentación y en
      el dorso plano; esa lámina además cruza los blends Cuyo y Patagonia; las tres etiquetas tienen el
      mismo lote (L0826-PAT).
- [ ] Buscando a Nemo: las fotos y mockups muestran "Menos descarte, más experiencias." y el arte final
      dice "Menos descarte + Experiencias"; el arte tiene "las instrucciónes" y "Necesitas"; la
      presentación habla de público de 6 a 12 años y el brief de la marca de 18 a 35.
- [ ] City Sounds está oculto (`hidden: true`).
- [ ] Confirmar Behance (`dariogvilla`), mail y WhatsApp.
- [ ] Revisar textos (abajo), categorías, textos cortos y traducción al inglés.

## Textos a revisar

Se copiaron como están en el material original.

- Figma: "a travéz", "prubas", "platean", "dabido", "cuendo", "imágen", "debído", "necesitabamos",
  "felchas", "hicieramos", "reintrepretación", "se uso", "¿Estas", "¿Que es" y "Raices".
- Behance: Afrodita ("publico", "parecio", "publio", "jovenes"), El lado B de la risa ("Reetome tambíen"),
  Animales exóticos ("quizo", "mas", "bamboo") "Entrevsitas" dentro de una imagen y "Distiguen" en la pieza de Koreia (en el texto de la web quedó "Distinguen").
- Se corrigieron solo: "varientes", "contemopránea" y "frotagge".

Además:

- El subtítulo de Raíces Profundas es el mismo que el de Tarot.
- Las tipografías que requieren licencia no están incluidas: se muestran con muestras tomadas de tu
  material y enlaces a las fuentes oficiales.
- Las definiciones generales de las técnicas gráficas son texto nuevo.
- Las descripciones para buscadores y los textos alternativos son nuevos.

## Publicación (Netlify)

- Plataforma: Netlify (el sitio es estático: `npm run build` genera `dist/`; `netlify.toml` ya lo indica).
  Floot no sirve para este sitio: solo admite archivos estáticos sueltos en la raíz (sin carpetas) y exigiría rehacerlo en React.
- URL: se define con la variable `SITE_URL` al compilar (canonical, Open Graph, sitemap y robots la usan).
  Compilar con la URL final: `SITE_URL=https://TU-NOMBRE.netlify.app npm run build`.
- Favicon: `public/favicon.svg` (la A de `originals/vector/footer-a.svg`, sin tocar su geometría, trazo apenas
  engrosado para tamaños chicos), `favicon-16/32/48/96/192/512.png`, `favicon.ico`, `apple-touch-icon.png` (180),
  `icon-maskable-*.png` y `site.webmanifest`. Las referencias están en `src/layouts/Base.astro`.
- Actualizar: cambiar contenido en `src/data/…`, `npm run build` y subir `dist/` (arrastrándola a Netlify > Deploys),
  o conectar el repositorio de GitHub para que Netlify publique solo con cada cambio.
