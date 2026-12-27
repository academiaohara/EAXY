import type { NotebookDoubt } from "../tutor";

type Pages = readonly (readonly NotebookDoubt[])[];
const d = (id: string, label: string, message: string, detail: string): NotebookDoubt => ({ id, label, message, detail: [detail] });

export const C01_DOUBTS: Pages = [
  [d("cota", "¿Qué es el número entre paréntesis?", "Es la cota: la altura del punto sobre el plano horizontal de referencia.", "Sustituye al alzado del diédrico: con la planta y la cota basta.")],
  [d("vertical", "¿Por qué la cota no se ve en la planta?", "Porque miramos desde arriba y la altura va hacia el ojo.", "Por eso se escribe junto al punto.")],
  [d("intervalo", "¿Intervalo y pendiente son lo mismo?", "No: uno es el inverso del otro.", "La pendiente es metros de altura por metro de planta; el intervalo, metros de planta por metro de altura.")],
  [d("pista1", "No sé cuánto avanzar", "Halla primero la pendiente con A y B.", "Después mira cuántos metros de cota faltan desde A y cuánta planta pide cada uno.")],
];
export const C02_DOUBTS: Pages = [
  [d("tres", "¿Por qué bastan tres puntos?", "Tres puntos que no están en línea fijan un único plano.", "Con dos solo tendrías una recta, y por ella pasan infinitos planos.")],
  [d("horizontal", "¿Qué es una horizontal del plano?", "Una recta del plano en la que todos los puntos tienen la misma cota.", "Todas las horizontales de un plano son paralelas entre sí.")],
  [d("maxima", "¿Por qué la máxima pendiente es perpendicular?", "Porque es el camino más corto en planta entre dos horizontales.", "Con menos planta para la misma altura, la pendiente es la mayor posible.")],
  [d("pista2", "¿Por dónde empiezo?", "Busca cuál de los tres puntos tiene la cota de en medio.", "Su horizontal corta al lado que une los otros dos.")],
];
export const C03_DOUBTS: Pages = [
  [d("contenida", "¿Qué es una recta contenida en el plano?", "Una recta cuyos puntos están todos en el plano.", "Por eso, al cruzar cada horizontal, toma la cota de esa horizontal.")],
  [d("dos", "¿Por qué salen dos rectas?", "Porque la circunferencia corta a la horizontal en dos puntos.", "Las dos suben igual, una hacia cada lado.")],
  [d("imposible", "¿Y si el arco no llega a la horizontal?", "Entonces no hay solución.", "Ninguna recta de un plano puede tener más pendiente que el propio plano.")],
  [d("pista3", "¿Cuánto mide el radio?", "Es la planta que necesita la recta para subir de una horizontal a la siguiente.", "Se obtiene dividiendo el desnivel entre la pendiente pedida.")],
];
export const C04_DOUBTS: Pages = [
  [d("vertiente", "¿Qué es cada faldón?", "Un plano inclinado que arranca en un alero.", "El alero es su horizontal de cota cero.")],
  [d("bisectriz", "¿Cuándo vale la bisectriz?", "Solo cuando los dos faldones que se juntan tienen la misma pendiente.", "Si no, hay que cortar horizontales de la misma cota.")],
  [d("cumbrera", "¿Cómo reconozco la cumbrera?", "Es una arista horizontal: sus dos extremos tienen la misma cota.", "Aparece entre dos aleros paralelos.")],
  [d("pista4", "Los extremos no me salen", "Calcula el intervalo de cada faldón y dibuja mentalmente sus horizontales.", "La cumbrera está a la misma cota por los dos aleros largos.")],
];
export const C05_DOUBTS: Pages = [
  [d("familias", "¿Qué son las dos familias de faldones?", "Los que bajan a la calle y los que bajan al patio.", "Se encuentran en cumbreras, limatesas y limahoyas.")],
  [d("limahoya", "¿En qué se diferencian limatesa y limahoya?", "La limatesa es una arista saliente y reparte el agua; la limahoya es entrante y la recoge.", "En las esquinas del patio salen limahoyas.")],
  [d("abatir", "¿Qué hago al abatir un faldón?", "Lo giras alrededor de su alero hasta dejarlo horizontal.", "Así se ve sin deformar y se puede medir.")],
  [d("pista5", "No sé dónde cae P", "Dibuja el triángulo rectángulo: un cateto es la distancia en planta y el otro la cota.", "La hipotenusa es la distancia sobre el faldón.")],
];
export const C06_DOUBTS: Pages = [
  [d("curvas", "¿Qué es una curva de nivel?", "La línea del terreno que une los puntos de la misma cota.", "La equidistancia es el desnivel entre dos curvas seguidas.")],
  [d("cual", "¿Cómo sé si toca desmonte o terraplén?", "Compara la cota del terreno con la de la calzada.", "Terreno más alto: se excava. Terreno más bajo: se rellena.")],
  [d("curvo", "¿Qué cambia si la carretera hace una curva?", "Las horizontales del talud son arcos concéntricos con el eje.", "La separación entre ellas sigue siendo el intervalo.")],
  [d("pista6", "¿Hasta dónde llevo el punto?", "Hasta la curva de nivel que tiene la misma cota que la horizontal.", "En los dos lados pasa lo mismo.")],
];
