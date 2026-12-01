import t from './figma-texts.json';

/** Textos del inicio (copiados tal cual del Figma). */
export const universe = {
  title: 'Mi universo creativo',
  subtitle: 'Mucho diseño, ideas y mate',
  body: t['2005:270'],
  cards: [0, 2, 4, 6].map((i) => ({ title: t.cards[i], text: t.cards[i + 1] })),
};

export const carousel = {
  title: 'Un recorrido por mis ideas',
  subtitle: 'Deslizá para explorar algunos de los proyectos que más representan mi forma de diseñar.',
  // El orden define el carrusel: el primero arranca en el centro.
  slides: [
    { slug: 'el-gato-negro', image: 'gato', title: t['171:126'][1], text: t['171:126'][0] },
    { slug: 'raices-profundas', image: 'raices', title: t['171:128'][1], text: t['171:128'][0] },
    { slug: 'arcanos-del-tarot', image: 'tarot', title: t['171:127'][1], text: t['171:127'][0] },
  ],
};

export const kit = {
  title: 'Mini kit creativo',
  subtitle: 'Un par de cosas que siempre sirven cuando hay que crear.',
  body: 'Una colección de pequeñas cosas que forman parte de mi manera de crear y mirar el mundo.\nIdeas, impulsos y detalles para que te lleves un pedacito de este universo visual.',
  tabs: ['referencias de Pinterest', 'una playlist para crear', 'mi paleta de color ideal', 'un proyecto favorito'],
  pinterest: t['222:681'][0],
  playlist: { title: t['222:682'][0], text: t['222:682'][1] },
  palette: { title: t['222:683'][0], text: t['222:683'][1] },
  project: { title: t['222:684'][0], name: t['222:684'][1], text: t['222:684'][2], button: t['222:684'][3] },
};
