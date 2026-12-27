import type { NotebookDoubt } from "../tutor";

type Pages = readonly (readonly NotebookDoubt[])[];
const d = (id: string, label: string, message: string, detail: string): NotebookDoubt => ({ id, label, message, detail: [detail] });

export const G01_DOUBTS: Pages = [
  [d("marca", "¿Qué es la marca?", "El número del globo.", "Cada marca es una pieza distinta y tiene su fila en la lista de piezas.")],
  [d("mismo", "¿Y si dos zonas están separadas?", "Si el rayado es idéntico, son la misma pieza.", "Una pieza de revolución aparece cortada arriba y abajo del eje, con un hueco en medio.")],
  [d("eje", "¿Por qué el eje no está rayado?", "Por norma no se corta a lo largo.", "Ejes, tornillos, tuercas, arandelas, chavetas y bolas se dibujan enteros.")],
  [d("orden", "¿Por dónde empiezo?", "Por la pieza fija que sostiene a las demás.", "Desde ella se van metiendo las piezas en el orden en que entran en el eje.")],
  [d("pista", "No sé qué es la polea", "Busca la pieza con la garganta para la correa.", "Sus dos zonas llevan el mismo rayado.")],
];
export const G02_DOUBTS: Pages = [
  [d("m10", "¿Qué significa M10?", "Rosca métrica de 10 mm de diámetro exterior.", "Es el diámetro nominal del tornillo, no el de la broca.")],
  [d("fina", "¿Cuál es la línea fina?", "La del fondo de la rosca en el macho y la de fuera en el agujero.", "La gruesa es siempre la que se toca con el dedo: la cresta.")],
  [d("punta", "¿De dónde sale la punta?", "De la broca, que acaba en cono.", "Se dibuja a 120°.")],
  [d("rayar", "¿Hasta dónde se raya?", "En el agujero vacío, hasta la línea gruesa.", "El rayado cruza la línea fina. Donde está el tornillo, manda el tornillo.")],
  [d("ar", "¿Se raya la arandela?", "No.", "Arandelas y tornillos se dibujan enteros aunque el plano pase por ellos.")],
];
export const G03_DOUBTS: Pages = [
  [d("norma", "¿Se despieza un rodamiento?", "No: se compra.", "En la lista de piezas figura con su designación y no se dibuja en el despiece.")],
  [d("bola", "¿Por qué la bola no se raya?", "Los elementos rodantes no se cortan.", "Los dos aros sí van rayados.")],
  [d("cha", "¿Lengüeta o chaveta?", "La lengüeta ajusta por los lados; la chaveta es una cuña.", "En los dos casos hay un chavetero en el eje y otro en el cubo.")],
  [d("rec", "¿Cómo sé cuál es cuál?", "Mira dónde está y qué impide.", "Girar, deslizar, aflojarse o perder grasa.")],
  [d("pista", "Dudo entre anillo y arandela", "El anillo va en una ranura del eje.", "La arandela va bajo una tuerca o una cabeza.")],
];
export const G04_DOUBTS: Pages = [
  [d("vistas", "¿Cuántas vistas hacen falta?", "Dos: el alzado cortado y la de lado.", "La de lado sirve para situar los taladros.")],
  [d("dientes", "¿Por qué no se rayan los dientes?", "Por norma, el diente se trata como si no se cortara.", "Así se distingue la corona dentada del cuerpo de la rueda."),
  d("mod", "¿Qué es el módulo?", "El tamaño del diente.", "El diámetro primitivo es el módulo por el número de dientes.")],
  [d("raiz", "¿Dibujo cada diente?", "No.", "Bastan el diámetro exterior, el primitivo y, en el corte, el de fondo.")],
  [d("pista", "¿Qué líneas cambian?", "Las de los agujeros que antes no se veían.", "En el corte quedan a la vista: pasan a gruesas.")],
  [d("escala", "¿Qué acoto primero?", "Los diámetros en el alzado.", "Los taladros y su círculo, en la vista de lado.")],
];
export const G05_DOUBTS: Pages = [
  [d("corte", "¿Se corta el eje a lo largo?", "No.", "Se dibuja entero; para ver el chavetero se hace una sección de través.")],
  [d("sec", "¿Sección o corte?", "La sección es solo la rodaja por donde pasa el plano.", "Se raya lo que toca el plano.")],
  [d("det", "¿Cuándo hago un detalle?", "Cuando algo es tan pequeño que la cota no cabe.", "Se rodea, se nombra con una letra y se repite ampliado con su escala.")],
  [d("orient", "¿Cómo coloco el eje?", "Tumbado y con el chavetero de frente.", "Así se tornea y así se lee su contorno.")],
  [d("pista", "¿Dónde pongo el plano?", "Donde el alzado enseña la ranura.", "Arrástralo hasta que cruce el chavetero.")],
];
export const G06_DOUBTS: Pages = [
  [d("vistas", "¿Dos vistas o tres?", "Las que hagan falta para que no quede nada sin definir.", "Con alzado y planta suele bastar; el perfil, si hay algo que solo se ve de lado.")],
  [d("plano", "¿Por qué ese plano?", "Pasa por el eje del agujero roscado.", "Así enseña diámetro, rosca y fondo.")],
  [d("antes", "¿Qué pasa con las ocultas?", "En el corte se quitan.", "Lo que aún falte por definir se ve en otra vista.")],
  [d("orden", "¿Cómo coloco el alzado?", "En la posición de trabajo, con la forma más característica de frente.", "La planta va justo debajo.")],
  [d("pista", "¿Qué plano elijo?", "Mira qué agujero es el difícil de explicar.", "El plano tiene que pasar por su eje.")],
];
export const G07_DOUBTS: Pages = [
  [d("letras", "¿Mayúscula o minúscula?", "Mayúscula, agujero; minúscula, eje.", "H7/g6 es un agujero H7 con un eje g6.")],
  [d("h", "¿Por qué casi siempre H?", "La zona H empieza en la medida nominal.", "Se fija el agujero y se elige el eje según se quiera holgura o apriete.")],
  [d("ra", "¿Cuanto mayor Ra, mejor?", "Al revés: Ra pequeño es más fino.", "Un acabado fino es más caro, así que solo se pide donde hay roce o ajuste.")],
  [d("lista", "¿Dónde va la lista?", "Encima del cajetín.", "Se rellena de abajo arriba, en el orden de las marcas.")],
  [d("pista", "¿Por dónde empiezo?", "Pregúntate si las piezas deben moverse.", "Si se mueven, holgura; si no deben moverse, apriete.")],
];
