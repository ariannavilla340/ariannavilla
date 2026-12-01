import { tx } from '../../i18n/tx';
import { img } from '../media';
import type { ProjectPage } from './types';

/* TP1 de Diseño de Packaging (Figma «PACKAGING», página «TP1 laminas packaging»). */
const s = (name: string, es: string, en: string) => img(`suyu/${name}`, tx(es, en));

export default {
  slug: 'suyu',
  title: tx('Suyu', 'Suyu'),
  titleSize: 104,
  category: 'Packaging',
  subtitle: tx('Té frío por regiones para Inti Zen · Diseño de Packaging · UADE 2026', 'Iced tea by region for Inti Zen · Packaging Design · UADE 2026'),
  team: 'Carolina García Villamayor, Catalina Larrosa, Arianna Villa Loret de Mola',
  description: tx('Suyu, extensión de línea de té frío para Inti Zen: tres blends inspirados en regiones argentinas, con etiqueta y botella propias.', 'Suyu, an iced tea line extension for Inti Zen: three blends inspired by Argentine regions, with their own label and bottle.'),
  hero: s('portada', 'Las botellas Suyu en tres momentos de verano: una ronda de cartas, un brindis en el agua y una tarde de playa', 'Suyu bottles in three summer moments: a card game, a toast in the water and an afternoon at the beach'),
  heroWhole: true,
  note: tx('**Proyecto académico** inspirado en Inti Zen, una marca existente. No es un trabajo oficial de la marca ni una colaboración comercial.', '**Academic project** inspired by Inti Zen, an existing brand. It is not official brand work or a commercial collaboration.'),
  anchors: [['concepto', 'concepto'], ['sabores', 'sabores'], ['envase', 'el envase'], ['fotos', 'mockups']],
  more: ['pochoclera-vr', 'my-type-of-summer'],
  blocks: [
    { type: 'story', id: 'concepto', layout: 'center', texture: '/img/p/suyu/trama-par.svg', title: tx('Una nueva forma de tomar té', 'A new way to drink tea'), subtitle: tx('Para refrescar el día y alargar el encuentro.', 'To refresh the day and make the get-together last.'), text: tx(
      '**Suyu**, que significa **“región” en quechua**, toma el ritual de la infusión y lo lleva a recorrer Argentina a través de sus plantas, paisajes y saberes.\n\nEs una extensión de **Inti Zen** hacia el **té frío sin gas, listo para tomar**: una línea pensada para jóvenes adultos de estilo de vida urbano, activo y relajado, que disfrutan el aire libre, los encuentros y el verano.',
      '**Suyu**, which means **“region” in Quechua**, takes the ritual of the infusion on a journey across Argentina through its plants, landscapes and knowledge.\n\nIt extends **Inti Zen** into **still, ready-to-drink iced tea**: a line for young adults with an urban, active and easy-going lifestyle who enjoy the outdoors, get-togethers and summer.') },
    { type: 'showcase', line: true, title: tx('Tres regiones, tres blends', 'Three regions, three blends'), cols: 1, items: [
      { image: s('trio-frente', 'Las tres botellas Suyu de frente: Patagónica en celeste, Cuyana en naranja y Pampeana en verde', 'The three Suyu bottles from the front: Patagónica in blue, Cuyana in orange and Pampeana in green') },
    ] },
    { type: 'bottle', id: 'sabores', line: true, title: tx('Elegí tu región', 'Pick your region'), text: tx(
      'Cada sabor tiene su color y sus hierbas, dibujadas como **ilustraciones vectoriales irregulares**. Girá la botella para recorrer la etiqueta completa.',
      'Each flavour has its own colour and herbs, drawn as **irregular vector illustrations**. Turn the bottle to see the whole label.'),
      bottle: s('botella', 'Botella de vidrio Suyu con tapa metálica y relieve en la base', 'Suyu glass bottle with a metal cap and relief around the base'),
      front: 0.548, fit: { radius: 0.311, bottom: 0.764 },
      flavors: [
        { name: 'Patagónica', mood: 'aire de montaña', blend: tx('Té de calafate y paramela', 'Calafate and paramela tea'), color: '#00b2c4', label: s('et-patagonica', 'Etiqueta Patagónica', 'Patagónica label'),
          text: tx('Una infusión refrescante inspirada en los paisajes silvestres de la Patagonia argentina. El carácter frutal del calafate se encuentra con las notas herbales de la paramela en un blend fresco y aromático.', 'A refreshing infusion inspired by the wild landscapes of Argentine Patagonia. The fruity character of calafate meets the herbal notes of paramela in a fresh, aromatic blend.') },
        { name: 'Cuyana', mood: 'brisa del valle', blend: tx('Té de poleo y menta', 'Pennyroyal and mint tea'), color: '#f26000', label: s('et-cuyana', 'Etiqueta Cuyana', 'Cuyana label'),
          text: tx('Una infusión refrescante inspirada en los paisajes cálidos y soleados de Cuyo. La frescura de la menta se encuentra con las notas herbales del poleo en un blend vibrante, aromático y revitalizante.', 'A refreshing infusion inspired by the warm, sunny landscapes of Cuyo. The freshness of mint meets the herbal notes of pennyroyal in a vibrant, aromatic, revitalising blend.') },
        { name: 'Pampeana', mood: 'calma de campo', blend: tx('Té de manzanilla y cedrón', 'Chamomile and lemon verbena tea'), color: '#c8d000', label: s('et-pampeana', 'Etiqueta Pampeana', 'Pampeana label'),
          text: tx('Una infusión refrescante inspirada en los paisajes abiertos y naturales de la región Pampeana. La suavidad de la manzanilla se encuentra con las notas cítricas y herbales del cedrón en un blend delicado, fresco y aromático.', 'A refreshing infusion inspired by the open, natural landscapes of the Pampas. The softness of chamomile meets the citrus and herbal notes of lemon verbena in a delicate, fresh, aromatic blend.') },
      ] },
    { type: 'showcase', line: true, title: tx('El país en la etiqueta', 'The country on the label'), cols: 1, text: tx(
      'Los dos bordes de la etiqueta están recortados: cuando se encuentran en el **dorso, dibujan la silueta de la Argentina** y el té se ve a través de ella.',
      'Both edges of the label are die-cut: where they meet on the **back, they draw the outline of Argentina**, with the tea showing through it.'), items: [
      { image: s('dorso-mapa', 'El dorso de las tres etiquetas, donde los dos bordes recortados forman el mapa de la Argentina', 'The back of the three labels, where the two die-cut edges form the map of Argentina') },
    ] },
    { type: 'showcase', line: true, title: tx('Las tres etiquetas', 'The three labels'), cols: 1, items: [
      { image: s('et-patagonica', 'Etiqueta desplegada de Suyu Patagónica: dorso, frente y relato', 'Flat Suyu Patagónica label: back, front and story') },
      { image: s('et-cuyana', 'Etiqueta desplegada de Suyu Cuyana', 'Flat Suyu Cuyana label') },
      { image: s('et-pampeana', 'Etiqueta desplegada de Suyu Pampeana', 'Flat Suyu Pampeana label') },
    ] },
    { type: 'story', id: 'envase', line: true, layout: 'side', title: tx('Una botella con relieve', 'A bottle with relief'), subtitle: tx('Compacta, fresca y amigable', 'Compact, fresh and friendly'), text: tx(
      'En la base, un **sobrerrelieve moldeado** combina patrones frecuentes en distintas regiones argentinas.\n\n**Envase:** vidrio, con boca de rosca continua corta.\n**Tapa:** a rosca, de hojalata, con liner.\n**Etiqueta:** papel autoadhesivo resistente al agua.\n**Medidas:** 16,12 cm de alto y 6,5 cm de diámetro.',
      'Around the base, a **moulded raised relief** combines patterns common to different Argentine regions.\n\n**Container:** glass, with a short continuous-thread neck.\n**Cap:** tinplate screw cap with liner.\n**Label:** water-resistant self-adhesive paper.\n**Size:** 16.12 cm tall, 6.5 cm in diameter.'),
      media: [{ image: s('relieve', 'Detalle del relieve en la base de la botella', 'Close-up of the relief around the base of the bottle') }] },
    { type: 'gallery', id: 'fotos', line: true, loop: true, title: tx('Mockups', 'Mockups'), items: [
      { image: s('f-brindis', 'Brindis con Suyu Patagónica y Cuyana dentro del agua', 'A toast with Suyu Patagónica and Cuyana in the water') },
      { image: s('f-cartas', 'Las tres botellas en una mesa, durante una partida de cartas', 'The three bottles on a table during a card game') },
      { image: s('f-agua', 'Suyu Cuyana flotando en una pileta', 'Suyu Cuyana floating in a pool') },
      { image: s('f-playa', 'Dos botellas en la arena mientras un grupo juega al vóley', 'Two bottles on the sand while a group plays volleyball') },
      { image: s('f-lona-cuyana', 'Suyu Cuyana sobre una lona junto a la pileta', 'Suyu Cuyana on a towel by the pool') },
      { image: s('f-lona-pampeana', 'Suyu Pampeana sobre una lona junto a la pileta', 'Suyu Pampeana on a towel by the pool') },
    ] },
  ],
} satisfies ProjectPage;
