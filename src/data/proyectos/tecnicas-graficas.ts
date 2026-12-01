import { tx } from '../../i18n/tx';
import { img } from '../media';
import type { ProjectPage } from './types';

const tech = (slug: string, es: string, en: string, textEs: string, textEn: string) => ({
  image: img(`tecnicas/${slug}`, tx(`Seis piezas de animales hechas con la técnica: ${es.toLowerCase()}`, `Six animal pieces made with this technique: ${en.toLowerCase()}`)),
  title: tx(es, en),
  text: tx(textEs, textEn),
});

export default {
  slug: 'tecnicas-graficas',
  title: 'Técnicas gráficas',
  titleSize: 112,
  category: 'Ilustración',
  subtitle: tx('Taller de lenguaje visual I · 1c 2024', 'Visual Language Workshop I · 1st term 2024'),
  description: tx('Exploración de diez técnicas gráficas: collage, stencil, sello, frottage, transfer, grabado, técnicas húmedas y secas, peeling y esgrafiado.', 'An exploration of ten graphic techniques: collage, stencil, stamp, frottage, transfer, printmaking, wet and dry media, peeling and sgraffito.'),
  hero: img('tecnicas/hero', tx('Impresiones cuadradas de ballenas y elefantes sobre fondo gris', 'Square prints of whales and elephants on a grey background')),
  heroPos: 'center',
  more: ['animales-exoticos', 'raices-profundas', 'arcanos-del-tarot'],
  blocks: [
    { type: 'story', id: 'concepto', layout: 'center', title: tx('Un tema, muchas miradas', 'One theme, many views'), text: tx(
      'El ejercicio consistía en elegir un tema y explorar formas de representarlo con distintas técnicas gráficas, para investigar cómo **un mismo concepto da soluciones visuales diferentes** según los recursos, los materiales y los procedimientos.',
      'The brief was to choose a theme and explore ways of representing it with different graphic techniques, investigating how **a single concept leads to different visual solutions** depending on resources, materials and processes.') },
    { type: 'showcase', id: 'desarrollo', cols: 2, title: tx('Diez técnicas', 'Ten techniques'), items: [
      tech('collage', 'Collage', 'Collage', 'Recortes de distintos orígenes que, combinados y superpuestos, arman una imagen nueva.', 'Cut-outs from different sources, combined and layered into a new image.'),
      tech('stencil', 'Stencil', 'Stencil', 'La tinta pasa por una plantilla calada: formas nítidas que se pueden repetir y superponer.', 'Paint goes through a cut-out template: crisp shapes that can be repeated and layered.'),
      tech('sello', 'Sello', 'Stamp', 'Una matriz con relieve se entinta y se estampa, con pequeñas variaciones en cada repetición.', 'A raised block is inked and stamped, with small variations on every repeat.'),
      tech('frottage', 'Frottage', 'Frottage', 'Al frotar sobre el papel apoyado en una superficie, su textura aparece en la imagen.', 'Rubbing paper laid over a surface brings its texture into the image.'),
      tech('transfer', 'Transfer', 'Transfer', 'Una imagen impresa se traspasa a otro soporte y suma desgaste y huellas propias.', 'A printed image is transferred to another surface, picking up its own wear and traces.'),
      tech('grabado', 'Grabado', 'Printmaking', 'Se talla o marca una matriz que, entintada, se imprime sobre el papel.', 'A plate is carved or marked, inked and printed onto paper.'),
      tech('humedas', 'Técnicas húmedas', 'Wet media', 'Pigmentos diluidos que se mezclan sobre el papel y dejan manchas, transparencias y degradados.', 'Diluted pigments that blend on the paper, leaving washes, transparency and gradients.'),
      tech('secas', 'Técnicas secas', 'Dry media', 'Lápices, pasteles o crayones: trazo directo, control y textura del soporte a la vista.', 'Pencils, pastels or crayons: direct strokes, control and the grain of the paper showing.'),
      tech('peeling', 'Peeling', 'Peeling', 'Capas que se levantan o desprenden y dejan ver parte de lo que hay debajo.', 'Layers that are lifted or peeled away, revealing part of what lies beneath.'),
      tech('esgrafiado', 'Esgrafiado', 'Sgraffito', 'Se raspa una capa de color para descubrir, en líneas, la que quedó debajo.', 'A layer of colour is scratched away to reveal, in lines, the one underneath.'),
    ] },
    { type: 'mockups', id: 'mockups', line: true, set: 'tecnicas', name: 'Técnicas gráficas' },
  ],
} satisfies ProjectPage;
