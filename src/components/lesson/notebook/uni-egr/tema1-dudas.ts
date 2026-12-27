import type { NotebookDoubt } from "../tutor";

type Pages = readonly (readonly NotebookDoubt[])[];
const d = (id: string, label: string, message: string, detail: string): NotebookDoubt => ({ id, label, message, detail: [detail] });

export const A01_DOUBTS: Pages = [
  [d("ref", "¿Por qué van en vertical?", "A″ y A′ son el mismo punto visto de frente y desde arriba: comparten la posición de izquierda a derecha.", "Por eso se unen con una línea de referencia vertical.")],
  [d("lt", "¿Y la línea de tierra?", "No hace falta. Solo cambia desde dónde mides, no las diferencias entre puntos.", "Si vienes de Bachillerato: ponerla o quitarla no altera ninguna construcción de este tema.")],
  [d("vm", "¿Qué es verdadera magnitud?", "Que la vista enseña la longitud real, sin acortarla.", "Pasa cuando el segmento es paralelo al plano donde se proyecta.")],
  [d("calc", "¿Cómo sé quién está delante?", "Mira la planta: el punto que está más abajo tiene más alejamiento, está más cerca de ti.", "La cota, en cambio, se mira siempre en el alzado.")],
  [d("pista", "Dame una pista", "Primero la referencia: B′ va justo debajo de B″. Después decide si baja o sube respecto de A′.", "Más alejado significa más abajo en la planta.")],
];
export const A02_DOUBTS: Pages = [
  [d("aux", "¿Por qué esa recta auxiliar?", "Porque pasa por P y vive en el plano: une dos puntos del triángulo, A y un punto 1 del lado BC.", "Si P está en la recta y la recta en el plano, P está en el plano.")],
  [d("hf", "¿Por qué empiezo por el alzado?", "Una horizontal tiene la misma cota en todos sus puntos, así que su alzado se dibuja sin calcular nada.", "La frontal es al revés: se empieza por la planta.")],
  [d("elige", "¿Puedo usar otra recta?", "Sí. Cualquier recta del plano que pase por el punto da el mismo resultado.", "Elige la que corte a los lados sin salirse de la lámina.")],
  [d("pista", "Dame una pista", "El punto 1 es del lado BC. Tiene dos proyecciones alineadas en vertical.", "Baja desde 1″ hasta el lado B′C′.")],
];
export const A03_DOUBTS: Pages = [
  [d("cruce", "¿Y si las rectas se cortan?", "Entonces el cruce de la planta y el del alzado están en la misma línea de referencia.", "Si no coinciden en vertical, las rectas solo se cruzan.")],
  [d("frente", "¿Por qué ahora miro la planta?", "En el alzado se mira de frente: tapa el que está delante, y eso solo lo dice el alejamiento.", "El alejamiento se ve en la planta.")],
  [d("calc", "¿Me vale lo de una vista para la otra?", "No. Cada vista se decide por separado.", "Una recta puede pasar por encima y a la vez por detrás.")],
  [d("pista", "Dame una pista", "En el cruce de la planta hay dos puntos, uno en m y otro en n. Búscalos en el alzado.", "Desde arriba se ve el que está más alto.")],
];
export const A04_DOUBTS: Pages = [
  [d("canto", "¿Qué es un plano de canto?", "Un plano que en el alzado se ve como una recta, porque lo miras de perfil.", "Si contiene a r, su alzado es r″. Todo lo que corta en el alzado se lee sobre r″.")],
  [d("dos", "¿Qué rectas elijo?", "Dos lados de un triángulo que atraviesen al otro de verdad.", "Si el punto sale fuera del triángulo, prueba con otro lado.")],
  [d("ocultas", "¿Dónde cambia la visibilidad?", "Solo en el punto de intersección y en los bordes del triángulo.", "En I la recta pasa de delante a detrás.")],
  [d("pista", "Dame una pista", "Une 1′ con 2′. Esa recta es la que el plano auxiliar saca del triángulo.", "I′ está donde se cruza con r′.")],
];
export const A05_DOUBTS: Pages = [
  [d("canto", "¿Por qué se lee en el alzado?", "Porque el plano de canto es una sola recta en el alzado: todo punto de la sección está sobre ella.", "Donde esa recta corta una arista, ahí corta el plano.")],
  [d("caras", "¿Por qué aquí no hace falta plano auxiliar?", "Las caras del prisma recto son verticales: en planta se ven como segmentos.", "El corte se lee directamente donde m′ cruza esos segmentos.")],
  [d("pir", "¿Y en la pirámide?", "Sus caras son oblicuas: en ninguna vista se ven como una línea. Por eso cortamos antes con un plano de canto.", "La sección es un triángulo, y la recta lo cruza en dos puntos.")],
  [d("calc", "¿Cuándo va a trazos?", "Lo que queda dentro del cuerpo o detrás de una cara.", "La entrada y la salida separan lo que se ve de lo que no.")],
  [d("pista", "Dame una pista", "Busca en el alzado el punto donde el plano corta a V″C″ y baja.", "El punto en planta está sobre V′C′.")],
];
