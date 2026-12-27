import type { NotebookDoubt } from "../tutor";

type Pages = readonly (readonly NotebookDoubt[])[];
const d = (id: string, label: string, message: string, detail: string): NotebookDoubt => ({ id, label, message, detail: [detail] });

export const A01_DOUBTS: Pages = [
  [d("numeros", "¿Un número es siempre cuantitativa?", "No. Un código postal o un dorsal son nombres escritos con cifras.", "La prueba: si hacer la media no significa nada, no es cuantitativa.")],
  [d("barras-histo", "¿Barras e histograma son lo mismo?", "No. Las barras van separadas: cada una es un valor suelto.", "En el histograma van pegadas porque cada barra es un intervalo de una variable continua.")],
  [d("ordinal-media", "¿Por qué no hago la media de una ordinal?", "Porque las distancias entre categorías no están medidas.", "Entre suficiente y bien no se sabe si hay lo mismo que entre bien y notable.")],
  [d("posicion", "¿Un puesto de llegada es cantidad?", "Es un orden: se trata como cualitativa ordinal.", "También se admite como cuantitativa discreta si se justifica.")],
  [d("pista", "Dame una pista", "Pregúntate primero si es un número con el que tenga sentido hacer cuentas.", "Si lo es, mira si se cuenta o se mide. Si no, mira si las categorías van en orden.")],
];
export const A02_DOUBTS: Pages = [
  [d("suma", "¿Cómo sé si me he equivocado?", "Las frecuencias absolutas suman n y las relativas suman 1.", "Si redondeas, la suma puede quedar en 0,9999 o 1,0001: es normal.")],
  [d("nominal", "¿Siempre puedo acumular?", "Solo si los valores tienen orden.", "Con colores, por ejemplo, «hasta el verde» no significa nada.")],
  [d("al-menos", "¿«Al menos 2» incluye el 2?", "Sí. Al menos 2 es 2 o más.", "Como mucho 2 es 2 o menos. Más de 2 y menos de 2 no incluyen el 2.")],
  [d("huecos", "¿Por qué hueco empiezo?", "Por el que puedas despejar con un solo dato.", "Después las frases sobre sumas de varias frecuencias dan las demás.")],
];
export const A03_DOUBTS: Pages = [
  [d("media-dato", "¿La media tiene que ser un dato?", "No. Es el punto de equilibrio y puede caer donde no hay ningún dato.", "Por eso tiene sentido decir 1,43 averías de media.")],
  [d("ordenar", "¿Tengo que ordenar antes?", "Sí. La mediana es el central de los datos ordenados.", "En una tabla ya vienen ordenados: basta mirar las frecuencias acumuladas.")],
  [d("cual", "¿Cuál de las tres uso?", "Con atípicos o mucha asimetría, la mediana representa mejor.", "Con categorías sin orden, solo la moda.")],
  [d("exacta", "¿Y si una acumulada vale justo la mitad?", "La mediana es el promedio de ese valor y el siguiente.", "Ahí los dos datos centrales caen en valores distintos.")],
  [d("pista", "Dame una pista", "La media depende de la suma de los datos; la mediana, solo del orden.", "Calcula cuánto deben sumar los cinco y resta lo que ya suman los cuatro fijos.")],
];
export const A04_DOUBTS: Pages = [
  [d("nota", "¿Percentil 36 es un 36 sobre 100?", "No. Es una posición, no una nota.", "Dice qué parte de los datos queda en ese valor o por debajo.")],
  [d("q2", "¿Qué es el segundo cuartil?", "Es la mediana y es el percentil 50.", "Los cuartiles son los percentiles 25, 50 y 75.")],
  [d("mano", "¿Por qué a mano me sale otro cuartil?", "Hay varias formas de calcularlos y el programa interpola.", "En el examen se dan en la salida: úsalos tal cual.")],
  [d("cien", "¿Qué son 0% y 100%?", "El mínimo y el máximo de la muestra.", "Su resta es el rango.")],
];
export const A05_DOUBTS: Pages = [
  [d("rango", "¿Basta con el rango?", "Solo mira los dos datos extremos.", "Un único dato raro lo dispara aunque el resto esté junto.")],
  [d("n1", "¿Por qué se divide entre n − 1?", "Porque los datos son una muestra y así la estimación no se queda corta.", "Es la S que escribe R en la columna sd.")],
  [d("menor", "¿Menor desviación es siempre menos dispersión?", "Solo si las medias son parecidas y las unidades iguales.", "Si no, se compara el coeficiente de variación.")],
  [d("tipico", "¿Varianza o desviación típica?", "La desviación tiene las unidades de los datos; la varianza, al cuadrado.", "Para el CV se usa siempre la desviación.")],
];
export const A06_DOUBTS: Pages = [
  [d("media-caja", "¿La línea de dentro es la media?", "No, es la mediana.", "El diagrama de caja no muestra la media.")],
  [d("valla", "¿La valla se dibuja?", "No. Solo sirve para decidir qué datos son atípicos.", "El bigote acaba en un dato real.")],
  [d("sin-bigote", "¿Puede faltar un bigote?", "Sí, si el menor dato no atípico coincide con el primer cuartil.", "Pasa con muchos datos repetidos.")],
  [d("orden", "¿Qué calculo primero?", "El RIC, después las dos vallas y al final los bigotes.", "Cada dato se compara con las vallas.")],
  [d("pista", "Dame una pista", "El bigote nunca acaba en la valla: acaba en un dato.", "Busca el menor y el mayor dato que quedan entre las vallas.")],
];
