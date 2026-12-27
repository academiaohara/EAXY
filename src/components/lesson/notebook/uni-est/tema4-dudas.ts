import type { NotebookDoubt } from "../tutor";

/** Estadística; Tema 4: dudas de las lecciones, una lista por hoja. */

type Pages = readonly (readonly NotebookDoubt[])[];
const d = (id: string, label: string, message: string, detail: string): NotebookDoubt => ({ id, label, message, detail: [detail] });

export const D01_DOUBTS: Pages = [
  [d("parametro", "¿Parámetro o estadístico?", "El parámetro es de la población; el estadístico, de la muestra.", "El primero es fijo y el segundo cambia con cada muestra.")],
  [d("insesgado", "¿Qué es un estimador sesgado?", "El que, en promedio, se queda por encima o por debajo del parámetro.", "Es la propiedad que no interesa en un estimador.")],
  [d("censo", "¿Y si mido a toda la población?", "Entonces no estimas: calculas el parámetro.", "Solo compensa con poblaciones muy pequeñas.")],
];
export const D02_DOUBTS: Pages = [
  [d("raiz", "¿Por qué raíz de n?", "La varianza de la media es la varianza dividida entre n.", "La desviación es su raíz, por eso divide entre la raíz de n."), d("normal", "¿Y si la población no es normal?", "Con n grande la media es aproximadamente normal.", "Es el teorema central del límite.")],
  [d("cual", "¿Cómo sé si la desviación es de la población?", "El enunciado dice que se conoce σ o que la varianza poblacional es un número.", "Si la calcula a partir de la muestra, es S.")],
  [d("tipico", "¿Es lo mismo σ que el error típico?", "No: σ mide cuánto cambian los datos; el error típico, cuánto cambia la media.", "El segundo es siempre menor si n es mayor que 1.")],
];
export const D03_DOUBTS: Pages = [
  [d("centro", "¿El intervalo siempre está centrado?", "Sí, en la media de la muestra.", "Restamos y sumamos la misma cantidad.")],
  [d("cola", "¿Por qué 0,975 y no 0,95?", "Porque quedan dos colas fuera, de 0,025 cada una.", "Por debajo del valor crítico están el centro y la cola izquierda.")],
  [d("alfa", "¿Qué pasa si subo α?", "Baja la confianza y el intervalo se acorta.", "α y la confianza suman 1.")],
  [d("sigma", "¿Qué hago si me dan la varianza?", "Saca la raíz antes de usarla.", "En la fórmula va la desviación, no la varianza.")],
  [d("pista", "¿Cuánto va en cada cola?", "Fuera del centro queda lo que falta hasta el total.", "Ese resto se reparte a partes iguales.")],
];
export const D04_DOUBTS: Pages = [
  [d("grande", "¿Con muestra grande puedo usar z?", "Los valores casi coinciden, pero si el enunciado da la t, usa la t.", "Con S, la t es la elección correcta para cualquier n.")],
  [d("gl", "¿Por qué n − 1?", "Porque S se calcula con las distancias a la media, y solo n − 1 son libres.", "La última queda fijada por las demás.")],
  [d("normalidad", "¿Cómo sé que es normal?", "Lo dice el enunciado o un test de Shapiro-Wilk.", "Un p-valor mayor que 0,05 permite suponer normalidad.")],
];
export const D05_DOUBTS: Pages = [
  [d("z", "¿Por qué aquí no hay t?", "Para proporciones se aproxima por la normal.", "La t es solo para medias con σ desconocida.")],
  [d("treinta", "¿Qué escribo si n es 20?", "Que no se cumplen las condiciones para este intervalo.", "Calcularlo igualmente se da por mal.")],
  [d("ancho", "¿Un intervalo más ancho tiene menos confianza?", "Al contrario: con la misma muestra, más ancho significa más confianza.", "Para asegurar más, se abarca más.")],
  [d("calculo", "¿Y si me dan el porcentaje?", "Pásalo a tanto por uno.", "67 % es 0,67.")],
  [d("pista", "¿Qué tiene que hacer un intervalo para acertar?", "Cruzar la línea discontinua.", "Da igual dónde esté su punto central.")],
];
export const D06_DOUBTS: Pages = [
  [d("arriba", "¿15,01 también sube a 16?", "Sí: con 15 el error todavía pasa del máximo.", "Nunca se redondea al más cercano.")],
  [d("medio", "¿Y si p sale muy distinta de 0,5?", "Habrás tomado más datos de los necesarios, nunca menos.", "p(1 − p) no pasa de 0,25.")],
  [d("anchura", "¿Y si me dan la anchura?", "El error es la mitad de la anchura.", "Divide entre 2 antes de despejar.")],
  [d("pista", "¿Por dónde empiezo?", "Sube n hasta que la barra quepa entre las líneas y luego afina.", "Comprueba qué pasa con un dato menos.")],
];
