import { tx } from '../../i18n/tx';
import { img } from '../media';
import type { ProjectPage, Panel } from './types';

// textos tomados de la "Memoria conceptual" del proyecto (sin las citas textuales de libros, películas y canciones)
const L = {
  ref: tx('Punto de partida', 'Starting point'),
  tec: tx('Técnicas', 'Techniques'),
  pal: tx('Palabras clave', 'Keywords'),
  est: tx('Estructura', 'Structure'),
  col: tx('Elección cromática', 'Colour choice'),
};

const caraA: Panel[] = [
  { image: img('animales/panel1', tx('Gato egipcio dorado y violeta entre plantas', 'Golden and purple Egyptian cat among plants')), name: tx('Mundo informativo', 'The news world'), colors: ['#9082bb', '#edcb11', '#69225a', '#dac5ac', '#cb6017'], facts: [
    { label: L.ref, value: tx('Noticia: animales exóticos como mascotas', 'News story: exotic animals as pets') },
    { label: L.tec, value: tx('Esténcil y técnicas digitales.', 'Stencil and digital techniques.') },
    { label: L.pal, value: tx('Papiro · Lujo · Egipcio', 'Papyrus · Luxury · Egyptian') },
    { label: L.est, value: tx('Se utilizó una estructura central y simétrica para que el foco principal de atención sea el felino.', 'A central, symmetrical structure makes the feline the main focus.') },
    { label: L.col, value: tx('Se decidió utilizar una paleta de colores análogos. Se quizo utilizar algunos de los colores mas destacados en la cultura egipcia y se optó por estos que contrastan muy bien entre sí.', 'An analogous palette, using some of the most prominent colours of Egyptian culture that also contrast well with each other.') },
  ] },
  { image: img('animales/panel2', tx('Cola de ballena sobre olas azules y texto manuscrito', 'Whale tail over blue waves and handwriting')), name: tx('Mundo literario', 'The literary world'), colors: ['#2e3374', '#35332f', '#5797bf', '#0e5174', '#f3efec'], facts: [
    { label: L.ref, value: tx('Libro: Moby-Dick', 'Book: Moby-Dick') },
    { label: L.tec, value: tx('Esténcil y técnicas secas.', 'Stencil and dry media.') },
    { label: L.pal, value: tx('Venganza · Tensión · Ilustraciones viejas', 'Revenge · Tension · Old illustrations') },
    { label: L.est, value: tx('Se utilizó una estructura diagonal, que genera tensión hacia el lado derecho, dando protagonismo a la cola de la ballena, y a partir de ahí nos permite descubrir el resto de la composición.', 'A diagonal structure builds tension to the right, giving the whale’s tail the leading role and from there revealing the rest of the composition.') },
    { label: L.col, value: tx('Se decidió utilizar una paleta de colores fríos, con colores azulados para aludir al mar, y con tonos beige y blancos para hacer alusión a las ilustraciones de los libros.', 'A cool palette: blues for the sea, beiges and whites to evoke book illustrations.') },
  ] },
  { image: img('animales/panel3', tx('Boceto fucsia de un elefante en una bitácora', 'Fuchsia elephant sketch in a logbook')), name: tx('Mundo de investigación', 'The research world'), colors: ['#c7a796', '#8c234b', '#8b4031', '#edeae2', '#6e413c'], facts: [
    { label: L.ref, value: tx('Bitácora de safari', 'Safari logbook') },
    { label: L.tec, value: tx('Técnicas secas, transfer y digitales.', 'Dry media, transfer and digital techniques.') },
    { label: L.pal, value: tx('Investigación · Scrapbook · Boceto', 'Research · Scrapbook · Sketch') },
    { label: L.est, value: tx('Se utilizó una estructura con fuerza horizontal, en donde el elemento principal es el elefante y a partir de este vamos descubriendo las otras partes de la composición.', 'A strongly horizontal structure: the elephant leads and from it we discover the other parts of the composition.') },
    { label: L.col, value: tx('Se decidió utilizar una paleta de colores tierra y cálidos, ya que juntos crean un equilibrio visual interesante, con el fucsia atrayendo el foco principal y los colores neutros proporcionando contraste y claridad.', 'Warm earth tones create an interesting balance, with fuchsia drawing the focus and neutrals adding contrast and clarity.') },
  ] },
  { image: img('animales/panel4', tx('Dos guacamayos azules enfrentados', 'Two blue macaws facing each other')), name: tx('Mundo infantil', 'The children’s world'), colors: ['#9e2184', '#353673', '#3ca7a7', '#d99e57', '#b95834'], facts: [
    { label: L.ref, value: tx('Película: Río', 'Film: Rio') },
    { label: L.tec, value: tx('Peeling, técnicas húmedas y esténcil.', 'Peeling, wet media and stencil.') },
    { label: L.pal, value: tx('Amor · Aventura · Guacamayos', 'Love · Adventure · Macaws') },
    { label: L.est, value: tx('Se utilizó una estructura más diagonal, con fuerza horizontal, en donde se pueden ver dos guacamayos enfrentados, para poder transmitir una sensación de encuentro.', 'A more diagonal structure with horizontal force: two macaws face each other to convey a sense of meeting.') },
    { label: L.col, value: tx('Se decidió utilizar una paleta de colores cálidos y complementarios, para transmitir un ambiente vibrante y tropical.', 'Warm, complementary colours convey a vibrant, tropical mood.') },
  ] },
  { image: img('animales/panel5', tx('Oso en una jaula naranja rodeado de manos que señalan', 'Bear in an orange cage surrounded by pointing hands')), name: tx('Mundo de canciones', 'The song world'), colors: ['#0c4023', '#046168', '#e6441d', '#a0a0a0', '#b6a584'], facts: [
    { label: L.ref, value: tx('Canción: “El oso”, de Antonio Birabent', 'Song: “El oso”, by Antonio Birabent') },
    { label: L.tec, value: tx('Técnicas húmedas, secas y digitales.', 'Wet, dry and digital techniques.') },
    { label: L.pal, value: tx('Encierro · Captura · Tristeza', 'Confinement · Capture · Sadness') },
    { label: L.est, value: tx('Se utilizó una estructura central, para que el espectador comience a analizar desde el centro al oso encerrado en la jaula y a partir de este empiece a descubrir todos los demás elementos que son parte de la composición. También, se puede decir que es radial, ya que las manos que apuntan al oso nos guían siempre la mirada a ese punto central.', 'A central structure: the viewer starts at the caged bear and then discovers the rest. It is also radial, since the pointing hands keep guiding the eye to that centre.') },
    { label: L.col, value: tx('Se decidió utilizar una combinación de colores cálidos y fríos. Los naranjas, rojos y amarillos para la situación del circo y el verde más profundo para el bosque, acompañado del blanco y negro del oso, para aludir a una situación mas triste y transmitir esa separación de la naturaleza que sufre el mismo.', 'Warm and cool colours: oranges, reds and yellows for the circus, deep green for the forest, with the black-and-white bear to convey sadness and its separation from nature.') },
  ] },
];
const caraB: Panel[] = [
  { image: img('animales/panel6', tx('Medusa celeste con sus partes señaladas', 'Light blue jellyfish with labelled parts')), name: tx('Mundo científico', 'The scientific world'), colors: ['#db8999', '#86569d', '#95abbd', '#63abd9', '#c2e2ee'], facts: [
    { label: L.ref, value: tx('Anatomía de las medusas', 'Jellyfish anatomy') },
    { label: L.tec, value: tx('Técnicas húmedas, secas y marmolado.', 'Wet and dry media and marbling.') },
    { label: L.pal, value: tx('Anatomía · Libro de naturales · Llamativo', 'Anatomy · Science book · Eye-catching') },
    { label: L.est, value: tx('Se utilizó una estructura central, para guiar la atención del espectador al objeto principal que sería la medusa.', 'A central structure guides the eye to the main subject, the jellyfish.') },
    { label: L.col, value: tx('Se decidió utilizar una paleta de colores fríos, para representar el ambiente marino, que también fueron utilizados para la medusa generando transparencias.', 'A cool palette for the marine setting, also used on the jellyfish to create transparency.') },
  ] },
  { image: img('animales/panel7', tx('Panda sobre un fondo rojo y verde de bambú', 'Panda on a red and green bamboo background')), name: tx('Mundo de concientización', 'The awareness world'), colors: ['#d5d6d1', '#6ba645', '#077341', '#be4517', '#8d201e'], facts: [
    { label: L.ref, value: tx('Noticia: ¿por qué el oso panda está en peligro de extinción?', 'News story: why is the giant panda endangered?') },
    { label: L.tec, value: tx('Esténcil, técnicas húmedas y secas.', 'Stencil, wet and dry media.') },
    { label: L.pal, value: tx('Alerta · Bosque de bamboo · Conservación', 'Alert · Bamboo forest · Conservation') },
    { label: L.est, value: tx('Se utilizó una estructura radial, que centra la atención principalmente en el panda, y a partir de este vamos descubriendo las demás partes de esta composición.', 'A radial structure centres attention on the panda and from there reveals the rest of the composition.') },
    { label: L.col, value: tx('Se decidió utilizar una mezcla de colores fríos y cálidos. Por un lado, los colores mas fríos como el verde para aludir a un ambiente natural, como lo sería un bosque de bamboo; y el panda principal en un fondo rojo para representar el peligro de extinción.', 'A mix of cool and warm colours: greens for a natural bamboo forest, and the panda on a red background to represent the danger of extinction.') },
  ] },
  { image: img('animales/panel8', tx('Aleta de tiburón en un mar rojo al atardecer', 'Shark fin in a red sea at sunset')), name: tx('Mundo cinematográfico', 'The film world'), colors: ['#c11622', '#96b5b8', '#ee750a', '#f4b278', '#ee8f6d'], facts: [
    { label: L.ref, value: tx('Película: Tiburón', 'Film: Jaws') },
    { label: L.tec, value: tx('Marmolado, frottage y técnicas digitales.', 'Marbling, frottage and digital techniques.') },
    { label: L.pal, value: tx('Asesinato · Sangre · Playa', 'Murder · Blood · Beach') },
    { label: L.est, value: tx('Se utilizó una estructura diagonal con tensión a la derecha, generada por la aleta del tiburón; convirtiéndose esta, en un foco de atención para una lectura de izquierda a derecha de la composición.', 'A diagonal structure with tension to the right, created by the shark fin, which becomes the focal point for a left-to-right reading.') },
    { label: L.col, value: tx('Se decidió utilizar una paleta de colores cálidos y análogos. Un rojo fuerte para representar la sangre, los anaranjados para representar el atardecer y el celeste para el mar. Destacando la aleta del tiburón con un color mucho mas oscuro que los demás.', 'Warm, analogous colours: strong red for blood, oranges for the sunset and light blue for the sea, with the fin much darker to stand out.') },
  ] },
  { image: img('animales/panel9', tx('Contratapa con la frase del proyecto', 'Back cover with the project’s motto')), name: tx('Contratapa', 'Back cover'), facts: [{ label: L.ref, value: tx('“La belleza del mundo animal radica en su diversidad y complejidad.”', '“The beauty of the animal world lies in its diversity and complexity.”') }] },
  { image: img('animales/panel10', tx('Tapa Mundo animales exóticos con un tigre verde', 'Exotic animal world cover with a green tiger')), name: tx('Tapa', 'Front cover') },
];

export default {
  slug: 'animales-exoticos',
  title: 'Animales exóticos',
  titleSize: 112,
  category: 'Ilustración',
  subtitle: tx('Mundo animales exóticos · Desplegable · Taller de lenguaje visual I, 2024', 'Exotic animal world · Foldout · Visual Language Workshop I, 2024'),
  description: tx('Mundo animales exóticos: un desplegable ilustrado con ocho mundos, cada uno con sus técnicas, estructura y paleta.', 'Exotic animal world: an illustrated foldout with eight worlds, each with its own techniques, structure and palette.'),
  hero: img('animales/hero', tx('Maqueta del desplegable Mundo animales exóticos, tapa y contratapa', 'Mockup of the Exotic animal world fold-out, front and back covers')),
  heroFold: { front: caraB.map((p) => p.image), back: caraA.map((p) => p.image) },
  more: ['raices-profundas', 'tecnicas-graficas', 'arcanos-del-tarot'],
  blocks: [
    { type: 'foldout', id: 'desarrollo', title: tx('El desplegable', 'The foldout'),
      text: tx('Plegalo, dalo vuelta y elegí una cara para conocer cómo se construyó cada mundo.', 'Fold it, flip it and pick a face to see how each world was built.'),
      sides: [{ label: tx('Frente', 'Front'), panels: caraB }, { label: tx('Dorso', 'Back'), panels: caraA }] },
    { type: 'mockups', id: 'mockups', line: true, set: 'animales', name: 'Animales exóticos' },
  ],
} satisfies ProjectPage;
