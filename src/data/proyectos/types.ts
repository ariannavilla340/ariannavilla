/**
 * Una página de proyecto = una cabecera + una lista de bloques, en orden.
 * "y" es la posición vertical en el Figma (marco de 1440 px): define el espacio de cada bloque
 * en computadora. En un proyecto nuevo podés omitirla: el bloque ocupa lo que necesite.
 */
import type { BookId } from '../books';

export interface Decor { src: string; x: number; y: number; w: number; side?: 'left' | 'right'; blend?: 'multiply' | 'color-burn'; opacity?: number }
interface Base { y?: number; line?: boolean; decor?: Decor[]; id?: string }
export interface Img { src: string; alt: string; w: number; h: number }

export type Block = Base & (
  | { type: 'pitch'; text: string; stickers?: Sticker[] }
  | { type: 'concept'; word: string; text: string; aside?: { title: string; text: string } }
  | { type: 'heading'; text: string; textY?: number }
  | { type: 'system'; text: string; fonts: { label: string; family?: string; href?: string; image?: Img }[]; colors: string[]; dot?: number; banner: string; bannerAlt: string }
  | { type: 'feature'; title: string; text: string; image: Img; imageSide: 'left' | 'right'; textX: number; imageX: number; textY?: number }
  | { type: 'panel'; title: string; text?: string; image: Img }
  | { type: 'fronts'; title: string; text: string; cards: Img[] }
  | { type: 'textures'; title: string; textures: Img[]; names: Img; text: string }
  | { type: 'mirror'; title: string; text: string }
  | { type: 'action'; title: string; text: string; hover?: { name: string; count: number; alt: string }[]; grid?: { title: string; name: string; alt: string }; cards?: string[]; book?: BookId }
  | { type: 'book'; title: string; book: BookId; kicker?: string; text?: string }
  /** título grande que abre un capítulo (trabajo grupal / propuesta individual) */
  | { type: 'chapter'; kicker: string; title: string; text: string }
  /** perfil de marca: presentación, atributos y categorías con sus fotos */
  | { type: 'profile'; title: string; text: string; image: Img; asks: string; traits: { name: string; text: string }[]; products: string; productsText: string; categories: Figure[] }
  /** ficha técnica de envases: producto acotado, con sus materiales y detalles */
  | { type: 'anatomy'; title: string; text: string; items: Anatomy[]; turn?: Turn[] }
  /** carrusel de fotos oficiales: se desliza con el dedo, el mouse o las flechas */
  | { type: 'gallery'; title: string; text?: string; items: Figure[]; loop?: boolean }
  | { type: 'editorial'; title: string; text: string; images: Img[] }
  | { type: 'techniques'; title: string; text: string; frames: number }
  | { type: 'character'; title: string; text: string; image: Img }
  | { type: 'extras'; title: string; text: string; images: Img[]; row: Img }
  | { type: 'mockups'; set: string; name: string }
  /** texto + imágenes. layout: 'side' (texto a la izquierda), 'flip' (imágenes a la izquierda), 'center' (en columna) */
  | { type: 'story'; title: string; subtitle?: string; text?: string; list?: string[]; media?: Figure[]; cols?: number; layout?: 'side' | 'flip' | 'center' | 'under'; colors?: string[]; flips?: FlipCardData[]; flipKind?: 'card';
      links?: { label: string; href: string }[];
      /** vector propio del proyecto, repetido muy tenue a los costados; el texto queda alineado a la izquierda en un bloque centrado */
      texture?: string;
      /** la lista numerada corre en fila (procesos) */
      row?: boolean;
      /** proporción común de las fotos que van lado a lado (ej. '3/4'): mismas alturas, sin deformar */
      even?: string;
      /** la primera foto va a todo el ancho, arriba de las demás */
      lead?: boolean }
  /** sobres que se abren: cada uno guarda su postal (frente y dorso) y su estampilla */
  | { type: 'envelopes'; title: string; text: string; pocket: Img; flapOut: Img; items: Envelope[] }
  /** tarjetas sin fondo, apiladas: se pasan de a una (clic, flechas o deslizando) */
  | { type: 'deck'; title: string; text: string; cards: (Figure & { glow?: boolean })[]; paper?: boolean; glow?: boolean; flip?: boolean }
  /** isologo que se construye y se transforma en isotipo */
  | { type: 'brand'; title: string; text: string; alt: string }
  /** prototipo navegable dentro de una computadora */
  | { type: 'prototype'; title: string; text: string; embed: string; embedMobile: string; desktop: string; mobile: string; poster: Img }
  /** paleta y tipografías en una sola composición; las muestras son imágenes y los nombres, texto real */
  | { type: 'typo'; title: string; text: string; colors: Colour[]; fonts: FontCard[] }
  /** faja o estuche en 3D armado con las caras de su troquel */
  | { type: 'sleeve'; title: string; text: string; faces: { top: Img; front: Img; bottom: Img; back: Img }; placed?: { image: Img; text: string } }
  /** tarjeta que se saca de la composición y se gira como una pieza física */
  | { type: 'gift'; title: string; text: string; base: Img; front: Img; back: Img; place: { x: number; y: number; w: number; h: number } }
  /** botella giratoria: la etiqueta plana (360°) envuelta sobre la foto del envase */
  | { type: 'bottle'; title: string; text: string; bottle: Img; front: number; fit: { radius: number; bottom: number }; flavors: Flavor[] }
  /** caja (o cajas) en 3D, para girar */
  | { type: 'turn'; title: string; text: string; items: Turn[] }
  /** pieza troquelada que se desprende, se arma y se usa: paso a paso */
  | { type: 'diecut'; title: string; text: string; flat: Img; holes: Img; pieces: { image: Img; x: number; y: number; w: number; dx: number; dy: number }[]; guide: Img; marks: { n: number; points: [number, number][] }[]; steps: { name: string; text: string; icon: Img }[]; use: Img; note: string }
  /** antes / después de una misma pieza */
  | { type: 'reveal'; title: string; text: string; before: Img; after: Img; on: string; off: string }
  /** grilla de piezas con nombre y texto opcional; se amplían al tocarlas */
  | { type: 'showcase'; title: string; text?: string; items: Figure[]; cols: 1 | 2 | 3 | 4 }
  /** desplegable interactivo: paneles que se abren como un acordeón */
  | { type: 'foldout'; title: string; text: string; sides: { label: string; panels: Panel[] }[] }
);
/** pieza de dos caras que se da vuelta */
export interface FlipCardData { front: Img; back: Img; label: string }
export interface Envelope { name: string; flapIn: Img; inside: Img; front: Img; back: Img; stamp: Img }
/** pegatina flotante: x, y y ancho en % de su zona */
export interface Sticker { src: string; x: number; y: number; w: number; rot?: number }
export interface Colour { hex: string; name: string; cmyk: string }
export interface FontCard { name: string; specimen: Img[]; href: string; link: string }
/** producto para el visor giratorio: caja armada con las caras de su troquel + envase (frente y dorso) */
export interface Turn {
  id: string; name: string; color: string;
  /** medidas en píxeles del troquel (los tres a la misma escala) */
  /** sin "top" la caja queda abierta y se ve su interior */
  box: { w: number; h: number; d: number; front: Img; back: Img; left: Img; right: Img; top?: Img; bottom?: Img };
  pack?: { h: number; front: Img; back: Img };
  /** carpeta dentro de public/ con las vistas reales de un giro completo (01.webp, 02.webp…); el visor 360° aparece solo si están */
  spin?: string;
}
export interface Flavor { name: string; mood: string; blend: string; text: string; color: string; label: Img }
export interface Spec { label: string; text: string; image?: Img }
export interface Anatomy {
  name: string; kind: string; color: string; image: Img;
  /** alto real total en cm (los tres envases se dibujan a la misma escala) y parte que ocupa la tapa */
  height: number; split: number;
  capHeight: string; bodyHeight: string; capSize: string; bodySize: string;
  left: Spec[]; right: Spec[];
}
export interface Figure {
  image: Img; title?: string; text?: string;
  /** punto focal (object-position) cuando la foto se recorta para igualar alturas */
  pos?: string;
}
export interface Panel { image: Img; name: string; facts?: { label: string; value: string }[]; colors?: string[] }

export interface ProjectPage {
  slug: string;
  title: string;
  titleSize: number;
  category: string;
  subtitle: string;
  description: string;
  hero: Img;
  /** cabecera animada: desplegable 3D (frente y dorso, de izquierda a derecha) en lugar de la imagen */
  heroFold?: { front: Img[]; back: Img[] };
  /** encuadre de la cabecera en celular (object-position) */
  heroPos?: string;
  /** la cabecera se muestra entera, sin recortes ni esfumado (composiciones panorámicas) */
  heroWhole?: boolean;
  /** todo el contenido alineado a la izquierda, sobre el mismo margen que el título */
  align?: 'left';
  /** aclaración breve bajo la cabecera (ej. proyecto académico) */
  note?: string;
  /** equipo, cuando el trabajo es grupal */
  team?: string;
  /** posición final del contenido en el Figma (donde empieza "Más proyectos") */
  end?: number;
  /** botones de la cabecera: [id del bloque, nombre]; si falta, se arman solos */
  anchors?: [string, string][];
  more: string[];
  blocks: Block[];
}
