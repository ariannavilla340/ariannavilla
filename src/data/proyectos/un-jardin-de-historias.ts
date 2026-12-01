import { tx } from '../../i18n/tx';
import { img } from '../media';
import type { ProjectPage, Block } from './types';

/** las dos postales de cada flor: se muestran los frentes y cada una se da vuelta hacia su dorso */
const postal = (slug: string, [back, full, macro]: string[]) => [
  { label: tx('Vista completa', 'Full view'), front: img(`jardin/postal-${slug}-frente`, full), back: img(`jardin/postal-${slug}-dorso`, back) },
  { label: tx('Vista macro', 'Macro view'), front: img(`jardin/postal-${slug}-macro`, macro), back: img(`jardin/postal-${slug}-dorso`, back) },
];
const flower = (slug: string, name: string, subtitle: string, text: string, alts: string[], layout: 'side' | 'flip', extra: Partial<Block> = {}) => ({
  type: 'story' as const, layout, title: name, subtitle, text,
  flips: postal(slug, alts),
  ...extra,
});
const envelope = (slug: string, name: string, es: string, en: string) => ({
  name,
  flapIn: img(`jardin/sobre-${slug}-solapa`, ''),
  inside: img(`jardin/sobre-${slug}-interior`, ''),
  front: img(`jardin/postal-${slug}-frente`, tx(`Postal ${es}: la flor completa con su nombre`, `${en} postcard: the whole flower with its name`)),
  back: img(`jardin/postal-${slug}-dorso`, tx(`Dorso de la postal ${es}, con su historia y líneas para escribir`, `Back of the ${en} postcard, with its story and writing lines`)),
  stamp: img(`jardin/estampilla-${slug}`, tx(`Estampilla ${es}`, `${en} stamp`)),
});
const alts = (es: string, en: string) => [
  tx(`Dorso de la postal ${es}, con su historia y líneas para escribir`, `Back of the ${en} postcard, with its story and writing lines`),
  tx(`Postal ${es}: la flor completa con su nombre`, `${en} postcard: the whole flower with its name`),
  tx(`Postal ${es}: acercamiento macro de la flor`, `${en} postcard: macro close-up of the flower`),
];

export default {
  slug: 'un-jardin-de-historias',
  title: 'Un jardín de historias',
  titleSize: 96,
  category: 'Ilustración',
  subtitle: tx('Postales ilustradas', 'Illustrated postcards'),
  description: tx('Un jardín de historias: cuatro postales ilustradas inspiradas en el lenguaje de las flores.', 'A garden of stories: four illustrated postcards inspired by the language of flowers.'),
  hero: img('jardin/hero', tx('Postales ilustradas de flores dispuestas en diagonal', 'Illustrated flower postcards arranged diagonally')),
  heroPos: 'center',
  more: ['raices-profundas', 'arcanos-del-tarot', 'tecnicas-graficas', 'animales-exoticos'],
  blocks: [
    { type: 'pitch', id: 'concepto', text: tx(
      '“Un jardín de historias” es una colección de cuatro postales ilustradas inspiradas en el lenguaje de las flores. A través de sus mitos, leyendas y significados, cada pieza recupera una historia para transformarla en una pequeña experiencia visual y editorial. Una invitación a descubrir, coleccionar y regalar flores que tienen algo para contar.',
      '“A garden of stories” is a collection of four illustrated postcards inspired by the language of flowers. Through their myths, legends and meanings, each piece recovers a story and turns it into a small visual and editorial experience. An invitation to discover, collect and give away flowers that have something to tell.') },
    { type: 'story', line: true, layout: 'side', title: tx('Cada flor tiene algo que contar', 'Every flower has something to tell'),
      text: tx(
        'Esta colección de cuatro postales ilustradas **nace de mi curiosidad por el lenguaje de las flores.** Desde hace tiempo me fascina la idea de que cada flor pueda guardar un significado y que, detrás de algunas de ellas, existan mitos, leyendas y creencias populares que han atravesado generaciones.\n\nA partir de esta curiosidad, decidí investigar y seleccionar cuatro flores cuyas historias y significados despertaron especialmente mi interés. Mi intención fue recuperar esos relatos, reinterpretarlos a través de la ilustración y transformarlos en pequeñas piezas editoriales que inviten a descubrir, leer y coleccionar.\n\nAsí nace “Un jardín de historias”, una colección que **busca revelar todo aquello que puede esconderse detrás de un pétalo.**',
        'This collection of four illustrated postcards **was born from my curiosity about the language of flowers.** I have long been fascinated by the idea that each flower can hold a meaning and that, behind some of them, there are myths, legends and popular beliefs that have lasted for generations.\n\nFrom that curiosity, I researched and selected four flowers whose stories and meanings particularly caught my interest. My aim was to recover those tales, reinterpret them through illustration and turn them into small editorial pieces that invite you to discover, read and collect them.\n\nThat is how “A garden of stories” was born: a collection that **seeks to reveal everything that can hide behind a petal.**',
        '**Nace de mi curiosidad por el lenguaje de las flores.** Elegí cuatro flores, reinterpreté sus relatos a través de la ilustración y los transformé en pequeñas piezas para descubrir, leer y coleccionar.',
        '**Born from my curiosity about the language of flowers.** I chose four flowers, reinterpreted their tales through illustration and turned them into small pieces to discover, read and collect.'),
      media: [{ image: img('jardin/postales', tx('Las cuatro postales: jacinto, no me olvides, loto azul y pensamiento', 'The four postcards: hyacinth, forget-me-not, blue lotus and pansy')) }] },
    { type: 'showcase', line: true, cols: 4, title: tx('Las protagonistas', 'The protagonists'), items: [
      { image: img('jardin/flor-pensamientos', tx('Ilustración de un pensamiento', 'Pansy illustration')), title: tx('Pensamientos', 'Pansies'), text: tx(
        'El amor, los anhelos y los sueños.\n\nLa antigua creencia popular europea de que colocar un pensamiento cubierto de rocío bajo la almohada permitía soñar con el verdadero amor.',
        'Love, longing and dreams.\n\nThe old European folk belief that placing a dew-covered pansy under your pillow would let you dream of true love.') },
      { image: img('jardin/flor-loto', tx('Ilustración de un loto azul', 'Blue lotus illustration')), title: tx('Loto azul', 'Blue lotus'), text: tx(
        'El renacimiento y la eternidad.\n\nLa relación de esta flor con el ciclo solar en el Antiguo Egipto y su capacidad de abrirse cada mañana hacia la luz.',
        'Rebirth and eternity.\n\nThis flower’s link with the solar cycle in Ancient Egypt and its ability to open towards the light every morning.') },
      { image: img('jardin/flor-jacinto', tx('Ilustración de un jacinto', 'Hyacinth illustration')), title: tx('Jacinto', 'Hyacinth'), text: tx(
        'El amor que sobrevive a la pérdida.\n\nLa historia de Apolo y Jacinto, y cómo del dolor del dios nació una flor para preservar su recuerdo.',
        'Love that survives loss.\n\nThe story of Apollo and Hyacinthus, and how a flower was born from the god’s grief to preserve his memory.') },
      { image: img('jardin/flor-nomeolvides', tx('Ilustración de una flor no me olvides', 'Forget-me-not illustration')), title: tx('No me olvides', 'Forget-me-not'), text: tx(
        'El amor, la memoria y los vínculos que perduran.\n\nCuenta la leyenda del caballero que, antes de desaparecer en el agua, arrojó las flores a su amada pidiéndole que no lo olvidara.',
        'Love, memory and bonds that endure.\n\nIt tells the legend of the knight who, before vanishing into the water, threw the flowers to his beloved and asked her not to forget him.') },
    ] },
    { type: 'story', id: 'desarrollo', line: true, layout: 'side', cols: 2, title: tx('Dos formas de mirar', 'Two ways of looking'),
      text: tx(
        'El sistema de postales contempla dos variantes de frente que exploran **dos formas distintas de representar cada una de las flores.**\n\nLa primera presenta **la flor en su totalidad, acompañada por su nombre**, permitiendo reconocerla y apreciar sus características botánicas. La segunda propone un **acercamiento macro** que pone el foco en sus detalles, colores y formas, transformando la imagen en una composición visual con carácter.\n\nAmbas versiones funcionan de manera complementaria, **una invita a descubrir la flor y la otra a detenerse en los pequeños detalles que la componen.**',
        'The postcard system has two front variants that explore **two different ways of representing each flower.**\n\nThe first shows **the whole flower, with its name**, so you can recognise it and appreciate its botanical features. The second offers a **macro close-up** that focuses on its details, colours and shapes, turning the image into a composition with character.\n\nBoth versions complement each other: **one invites you to discover the flower and the other to linger on the small details that make it up.**',
        'Dos variantes de frente: **la flor completa con su nombre** y un **acercamiento macro** que la convierte en una composición con carácter.',
        'Two front variants: **the whole flower with its name** and a **macro close-up** that turns it into a composition with character.'),
      media: [
        { image: img('jardin/vista1', tx('Postal Pensamientos en vista completa', 'Pansy postcard, full view')), title: tx('01. Vista completa', '01. Full view'), text: tx('La flor se presenta en su totalidad, acompañada por su nombre común y científico. Permite reconocer la especie y apreciar su morfología por completo.', 'The whole flower, with its common and scientific names. It lets you recognise the species and appreciate its full shape.') },
        { image: img('jardin/vista2', tx('Postal Pensamientos en vista macro', 'Pansy postcard, macro view')), title: tx('02. Vista macro', '02. Macro view'), text: tx('Un acercamiento más bien macro, que transforma la flor en una composición casi abstracta, donde sus formas y colores funcionan como una textura visual.', 'A macro close-up that turns the flower into an almost abstract composition, where shapes and colours work as a visual texture.') },
      ] },
    { type: 'panel', title: tx('El universo visual', 'The visual universe'), image: img('jardin/universo', tx('Tablero de referencias visuales: flores, sobres e ilustración botánica', 'Mood board: flowers, envelopes and botanical illustration')) },
    flower('loto', tx('Loto azul egipcio', 'Egyptian blue lotus'), tx('El renacer de cada amanecer', 'Reborn with every dawn'), tx(
      'En el Antiguo Egipto, el loto azul ocupaba un lugar destacado en el arte y las creencias religiosas. Su particular ciclo de floración, al abrirse durante el día y cerrarse durante la noche, fue relacionado con el recorrido del sol y el renacimiento de la vida. En algunas versiones de los relatos egipcios sobre la creación, el dios solar nacía de una flor de loto que emergía de las aguas primordiales. **Esta asociación convirtió a la planta en una representación de la creación, la renovación y la vida eterna.**\n\nSu presencia en objetos funerarios y representaciones religiosas **da cuenta de la importancia que tuvo en la cultura egipcia.**',
      'In Ancient Egypt, the blue lotus held a prominent place in art and religious belief. Its flowering cycle, opening by day and closing at night, was linked to the path of the sun and the rebirth of life. In some versions of the Egyptian creation stories, the sun god was born from a lotus flower rising from the primordial waters. **This association made the plant a symbol of creation, renewal and eternal life.**\n\nIts presence on funerary objects and religious depictions **shows how important it was in Egyptian culture.**',
      'En el Antiguo Egipto se abría de día y se cerraba de noche: un símbolo de **creación, renovación y vida eterna.**',
      'In Ancient Egypt it opened by day and closed at night: a symbol of **creation, renewal and eternal life.**'), alts('Loto azul egipcio', 'Egyptian blue lotus'), 'side', { line: true, id: 'sistema' }),
    flower('jacinto', 'Jacinto', tx('Una flor nacida del duelo', 'A flower born from mourning'), tx(
      'En la mitología griega, Jacinto era un joven de gran belleza, amado por el dios Apolo. Durante una competencia de lanzamiento de disco, el joven recibió un golpe mortal. Según el relato de Ovidio, **Apolo**, incapaz de aceptar su pérdida, **hizo nacer una flor de la sangre derramada sobre la tierra.** Sus pétalos conservarían las marcas «AI AI», expresión griega de lamento. En honor al joven también se celebraban las Jacintias, antiguas festividades en la ciudad de Amiclas, cerca de Esparta. **La historia convirtió a esta flor en un símbolo del amor, el duelo y la memoria.**',
      'In Greek mythology, Hyacinthus was a very beautiful young man, loved by the god Apollo. During a discus-throwing contest, he was struck a fatal blow. In Ovid’s account, **Apollo**, unable to accept his loss, **made a flower grow from the blood spilled on the earth.** Its petals were said to keep the marks “AI AI”, a Greek cry of lament. The Hyacinthia, ancient festivals in the city of Amyclae near Sparta, were also held in his honour. **The story turned this flower into a symbol of love, mourning and memory.**',
      'Apolo, incapaz de aceptar la pérdida de Jacinto, **hizo nacer una flor.** Un símbolo del amor, el duelo y la memoria.',
      'Unable to accept the loss of Hyacinthus, Apollo **made a flower grow.** A symbol of love, mourning and memory.'), alts('Jacinto', 'Hyacinth'), 'flip'),
    flower('pensamientos', 'Pensamientos', tx('Un sueño bajo la almohada', 'A dream under the pillow'), tx(
      'Esta flor debe parte de su simbolismo a su nombre, derivado del francés pensée, que significa «pensamiento». Durante la **época victoriana, regalar esta flor era una manera de expresar que alguien permanecía presente en la memoria.** También aparece en la literatura de Shakespeare, donde se relaciona con los recuerdos y los encantamientos amorosos.\n\nSegún una tradición popular europea recogida en relatos sobre su folclore, colocar bajo la almohada un pensamiento todavía cubierto de rocío permitía soñar con el verdadero amor. Así, **la flor quedó asociada a los anhelos del corazón y a la esperanza de encontrar a alguien especial.**',
      'Part of this flower’s symbolism comes from its name, from the French pensée, meaning “thought”. In the **Victorian era, giving this flower was a way of saying that someone remained in your memory.** It also appears in Shakespeare, linked to remembrance and love enchantments.\n\nAccording to a European folk tradition, placing a pansy still covered in dew under your pillow would let you dream of true love. So **the flower became associated with the heart’s longings and the hope of finding someone special.**',
      'Su nombre viene de pensée, «pensamiento». **La flor quedó asociada a los anhelos del corazón y a la esperanza de encontrar a alguien especial.**',
      'Its name comes from pensée, “thought”. **It became associated with the heart’s longings and the hope of finding someone special.**'), alts('Pensamientos', 'Pansy'), 'side'),
    flower('nomeolvides', 'No me olvides', tx('Una promesa que atraviesa el tiempo', 'A promise across time'), tx(
      'El nombre «no me olvides» tiene una larga historia en la cultura europea. Sus equivalentes en distintas lenguas, como el alemán Vergissmeinnicht, aparecen documentados desde el siglo XIV.\n\nDurante la Edad Media, la pequeña flor azul fue **evocada en poemas como símbolo de amor y recuerdo**, y **hacia el siglo XV ya representaba la promesa de no olvidar a una persona amada.** Más tarde, su imagen también apareció en joyas y objetos personales, como una forma de conservar simbólicamente el vínculo con alguien querido.',
      'The name “forget-me-not” has a long history in European culture. Its equivalents in other languages, such as the German Vergissmeinnicht, are recorded from the 14th century.\n\nIn the Middle Ages, the little blue flower was **evoked in poems as a symbol of love and remembrance**, and **by the 15th century it already stood for the promise not to forget a loved one.** Later its image also appeared on jewellery and personal objects, as a way of symbolically keeping the bond with someone dear.',
      'Desde la Edad Media, esta pequeña flor azul representa **la promesa de no olvidar a una persona amada.**',
      'Since the Middle Ages, this little blue flower has stood for **the promise not to forget a loved one.**'), alts('No me olvides', 'Forget-me-not'), 'flip'),
    { type: 'story', line: true, layout: 'flip', title: tx('Un jardín para regalar', 'A garden to give away'),
      text: tx(
        'La colección fue pensada para convertirse también en una **forma de regalar**. Cada postal se guarda en un sobre personalizado, acompañada por una estampilla, y llevar en su dorso un mensaje escrito a mano para alguien especial.\n\n**La propuesta invita a recuperar el gesto de enviar una postal,** elegir una flor, dedicar unas palabras y hacer llegar una pequeña historia a alguien querido. Porque, así como cada flor guarda un significado particular, **cada postal puede convertirse en una manera de expresar algo que a veces cuesta poner en palabras.**',
        'The collection was also conceived as **a way of giving**. Each postcard comes in its own envelope, with a stamp, and can carry a handwritten message on the back for someone special.\n\n**It invites you to recover the gesture of sending a postcard:** choose a flower, write a few words and send a small story to someone dear. Just as each flower holds its own meaning, **each postcard can become a way of expressing something that is sometimes hard to put into words.**',
        'Cada postal tiene su sobre y su estampilla. **La propuesta invita a recuperar el gesto de enviar una postal.**',
        'Each postcard has its envelope and stamp. **It invites you to recover the gesture of sending a postcard.**'),
      media: [{ image: img('jardin/regalo', tx('Sobre, estampilla y postal No me olvides', 'Envelope, stamp and Forget-me-not postcard')) }] },
    { type: 'envelopes', title: tx('Abrí un sobre', 'Open an envelope'),
      text: tx('Cada flor viaja con su sobre, su postal y su estampilla.', 'Each flower travels with its own envelope, postcard and stamp.'),
      pocket: img('jardin/sobre-bolsillo', ''), flapOut: img('jardin/sobre-solapa-exterior', ''),
      items: [
        envelope('pensamientos', tx('Pensamientos', 'Pansies'), 'Pensamientos', 'Pansy'),
        envelope('loto', tx('Loto azul', 'Blue lotus'), 'Loto azul egipcio', 'Egyptian blue lotus'),
        envelope('jacinto', tx('Jacinto', 'Hyacinth'), 'Jacinto', 'Hyacinth'),
        envelope('nomeolvides', tx('No me olvides', 'Forget-me-not'), 'No me olvides', 'Forget-me-not'),
      ] },
    { type: 'mockups', id: 'mockups', line: true, set: 'jardin', name: 'Un jardín de historias' },
  ],
} satisfies ProjectPage;
