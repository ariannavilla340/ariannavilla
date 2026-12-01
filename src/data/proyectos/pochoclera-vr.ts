import { tx } from '../../i18n/tx';
import { img } from '../media';
import type { ProjectPage } from './types';

/* TP2 de Diseño de Packaging (Figma «PACKAGING», página «TP2 láminas»). */
const N = '/img/p/nemo/';
const n = (name: string, es: string, en: string) => img(`nemo/${name}`, tx(es, en));
const face = (side: string, es: string, en: string) => n(`caja-${side}`, es, en);
const piece = (id: string, x: number, y: number, dx: number, dy: number, es: string, en: string) => {
  const image = n(`pieza-${id}`, es, en);
  return { image, x, y, w: image.w, dx, dy };
};

export default {
  slug: 'pochoclera-vr',
  title: tx('Buscando a Nemo', 'Finding Nemo'),
  titleSize: 92,
  category: 'Packaging',
  subtitle: tx('Pochoclera que se transforma en visor VR · Cinemark × Disney·Pixar · Diseño de Packaging · UADE 2026', 'A popcorn box that becomes a VR viewer · Cinemark × Disney·Pixar · Packaging Design · UADE 2026'),
  team: 'Carolina García Villamayor, Catalina Larrosa, Arianna Villa Loret de Mola',
  note: tx('**Proyecto académico** universitario inspirado en la película «Buscando a Nemo» y en la marca Cinemark. No es un trabajo oficial ni una colaboración comercial con Cinemark o Disney·Pixar.', '**University academic project** inspired by the film “Finding Nemo” and the Cinemark brand. It is not official work or a commercial collaboration with Cinemark or Disney·Pixar.'),
  description: tx('Pochoclera de Buscando a Nemo para Cinemark que, con sus troqueles, se transforma en un visor de realidad virtual.', 'A Finding Nemo popcorn box for Cinemark whose die-cuts turn it into a virtual reality viewer.'),
  hero: n('portada', 'La pochoclera de Buscando a Nemo en el cine: una familia compartiendo pochoclos y un primer plano de la caja', 'The Finding Nemo popcorn box at the cinema: a family sharing popcorn and a close-up of the box'),
  heroWhole: true,
  anchors: [['concepto', 'concepto'], ['caja', 'la caja'], ['visor', 'el visor'], ['fotos', 'mockups']],
  more: ['suyu', 'my-type-of-summer'],
  blocks: [
    { type: 'story', id: 'concepto', layout: 'side', title: tx('Una función, dos experiencias', 'One show, two experiences'), subtitle: tx('La película termina, la experiencia no.', 'The film ends, the experience doesn’t.'), text: tx(
      'Una pochoclera familiar de **Cinemark** con **Disney·Pixar «Buscando a Nemo»**. Cuando se terminan los pochoclos, sus piezas troqueladas se convierten en un **visor de realidad virtual**.\n\nPensada para chicos de **6 a 12 años**, curiosos y aventureros, suma una segunda vida al envase: **menos descarte + experiencias**, con el océano de Nemo como un hogar que merece ser conocido, valorado y protegido.',
      'A family popcorn box by **Cinemark** with **Disney·Pixar’s “Finding Nemo”**. Once the popcorn is gone, its die-cut pieces become a **virtual reality viewer**.\n\nDesigned for curious, adventurous **6- to 12-year-olds**, it gives the package a second life: **less waste + experiences**, with Nemo’s ocean as a home worth knowing, valuing and protecting.'),
      media: [{ image: n('recorte', 'Maqueta de la pochoclera llena, sin fondo', 'Mock-up of the filled popcorn box, cut out') }] },
    { type: 'turn', id: 'caja', line: true, title: tx('La pochoclera', 'The popcorn box'), text: tx(
      'Un cardumen envuelve la caja; el rojo marca a Nemo y el instructivo ocupa un lateral. **Arrastrá para recorrer sus cuatro caras.**',
      'A shoal of fish wraps the box; red marks Nemo and the instructions take one side. **Drag to see all four faces.**'),
      items: [{ name: 'Pochoclera', color: '#c40f19', box: { w: 1048, h: 1965, d: 513,
        front: face('front', 'Frente: Disney·Pixar Buscando a Nemo, Menos descarte más experiencias', 'Front: Disney·Pixar Finding Nemo, less waste plus experiences'),
        right: face('right', 'Lateral con el instructivo: desprendé, armá, explorá', 'Side with instructions: punch out, build, explore'),
        back: face('back', 'Dorso: logo de Cinemark rodeado por el cardumen', 'Back: Cinemark logo surrounded by the shoal'),
        left: face('left', 'Lateral con el cardumen', 'Side with the shoal of fish') } }] },
    { type: 'diecut', id: 'visor', line: true, title: tx('De pochoclera a visor', 'From popcorn box to viewer'), text: tx(
      'Las piezas ya vienen en la caja, marcadas con el troquel. El objetivo: **sin pegamento, sin partes extra y sin desperdicio**.',
      'The pieces are already in the box, marked by the die. The goal: **no glue, no extra parts, no waste**.'),
      flat: n('plano', 'La pochoclera desplegada, con su arte completo', 'The popcorn box laid flat, with its full artwork'),
      holes: n('plano-calado', 'El plano de la pochoclera sin las piezas del visor', 'The flat box without the viewer pieces'),
      pieces: [
        piece('a', 331, 8, -4, -6, 'Pieza troquelada con los orificios de las lentes', 'Die-cut piece with the lens openings'),
        piece('d', 1371, 365, 0, -16, 'Pieza troquelada rectangular', 'Rectangular die-cut piece'),
        piece('c', 2108, 319, 26, -9, 'Pieza troquelada lateral', 'Side die-cut piece'),
        piece('b', 84, 794, 0, 21, 'Pieza troquelada que forma el cuerpo del visor', 'Die-cut piece that forms the body of the viewer'),
      ],
      guide: { src: `${N}armado.svg`, w: 1577, h: 970, alt: tx('Plano de armado con los encastres numerados del 1 al 4', 'Assembly drawing with joints numbered 1 to 4') },
      marks: [
        { n: 1, points: [[27.56, 28.45], [78.81, 4.27]] },
        { n: 2, points: [[69.94, 43.18], [70.69, 11.89]] },
        { n: 3, points: [[71.31, 24.89], [66.44, 7.62]] },
        { n: 4, points: [[4.75, 24.08], [96.75, 23.98]] },
      ],
      steps: [
        { name: tx('Desprendé', 'Punch out'), text: tx('Retirá las **piezas troqueladas** de la pochoclera.', 'Remove the **die-cut pieces** from the popcorn box.'), icon: n('paso-1', 'Ilustración: las piezas saliendo de la caja', 'Drawing: the pieces coming out of the box') },
        { name: tx('Armá', 'Build'), text: tx('**Plegá y encastrá** las piezas siguiendo las instrucciones que te brindamos en el QR.', '**Fold and slot** the pieces together following the instructions in the QR code.'), icon: n('paso-2', 'Ilustración: el plegado de las piezas', 'Drawing: folding the pieces') },
        { name: tx('Explorá', 'Explore'), text: tx('**Colocá tu celular**, ajustá y viví una nueva experiencia después de la película.', '**Slot in your phone**, adjust and enjoy a new experience after the film.'), icon: n('paso-3', 'Ilustración: el celular entrando en el visor', 'Drawing: the phone going into the viewer') },
      ],
      use: n('f-visor', 'El visor armado en las manos, con un celular colocado', 'The assembled viewer held in hands, with a phone in place'),
      note: tx('Necesitás un celular para la experiencia. Compatible con la mayoría de los modelos.', 'You need a phone for the experience. Compatible with most models.') },
    { type: 'gallery', id: 'fotos', line: true, loop: true, title: tx('Mockups', 'Mockups'), items: [
      { image: n('f-cine', 'Una familia comparte la pochoclera en la sala', 'A family sharing the popcorn box in the cinema') },
      { image: n('f-mano', 'La pochoclera en manos de una espectadora', 'The popcorn box held by a moviegoer') },
      { image: n('f-chicos', 'Chicos mirando a través del visor armado', 'Children looking through the assembled viewer'), pos: '55% center' },
      { image: n('f-butaca', 'La pochoclera sobre una butaca', 'The popcorn box on a cinema seat') },
      { image: n('f-sala', 'Una chica y una nena comparten pochoclos en la sala', 'A woman and a girl sharing popcorn in the cinema') },
    ] },
  ],
} satisfies ProjectPage;
