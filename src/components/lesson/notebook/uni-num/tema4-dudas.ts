import type { NotebookDoubt } from "../tutor";

/** Métodos Numéricos; Tema 4: dudas de las lecciones, una lista por hoja. */
type Pages = readonly (readonly NotebookDoubt[])[];
const d = (id: string, label: string, message: string, detail: string): NotebookDoubt => ({ id, label, message, detail: [detail] });

export const D01_DOUBTS: Pages = [
  [d("unico", "¿No hay más curvas que pasen por ahí?", "Curvas, infinitas; parábolas, solo una.", "Lo único es el polinomio de grado n como mucho.")],
  [d("uno", "¿Por qué el denominador es así?", "Es el numerador evaluado en el propio nodo.", "Así el cociente vale 1 justo ahí.")],
  [d("peso", "¿Por qué no se estorban?", "En cada nodo solo una pieza es distinta de 0.", "Las otras dos se anulan, sea cual sea su peso.")],
  [d("orden", "¿Importa el orden de los nodos?", "No: cambia el nombre de cada pieza, no el polinomio.", "La suma es la misma.")],
  [d("pista", "Pista", "Piensa cuánto vale la pieza de x = 1 en cada uno de los tres nodos.", "Solo en uno de ellos no se anula.")],
];
export const D02_DOUBTS: Pages = [
  [d("divide", "¿Entre qué se divide en el orden 2?", "Entre la resta de los nodos extremos que intervienen.", "Sigue hacia atrás las dos diagonales hasta la columna x.")],
  [d("grado", "¿Sale el mismo polinomio que con Lagrange?", "Sí, el polinomio es único.", "Solo está escrito de otra forma.")],
  [d("sitio", "¿El nodo nuevo tiene que ir en orden?", "No. Se añade al final, aunque sea menor que los anteriores.", "Lo que importa es dividir entre los nodos correctos.")],
  [d("abajo", "¿Puedo usar la diagonal de abajo?", "Sí, recorriendo los nodos en orden inverso.", "Los factores serían los de los últimos nodos.")],
];
export const D03_DOUBTS: Pages = [
  [d("cero", "¿Por qué el error es 0 en los nodos?", "Porque el polinomio pasa por esos puntos.", "Allí f y p coinciden.")],
  [d("xi", "¿Qué es ξ?", "Un punto del intervalo que no conocemos.", "Por eso se sustituye la derivada por su cota M.")],
  [d("h", "¿Qué es h?", "La separación entre dos nodos seguidos.", "Con nodos equiespaciados es (b − a)/n.")],
  [d("m", "¿Y si no encuentro el máximo exacto de la derivada?", "Vale cualquier número que seguro sea mayor.", "Para senos y cosenos, 1 siempre sirve.")],
];
export const D04_DOUBTS: Pages = [
  [d("tramo", "¿Qué pasa en un nodo?", "Los dos tramos dan el mismo valor.", "Por eso la función es continua, aunque tenga esquinas.")],
  [d("cuarta", "¿Por qué entre 4 y no entre 2?", "Porque h va al cuadrado.", "La mitad de h al cuadrado es la cuarta parte.")],
  [d("m2", "¿En qué intervalo acoto f″?", "En todo el que cubren los nodos.", "Así la cota vale para todos los tramos.")],
  [d("pista", "Pista", "Busca primero los dos nodos que rodean a 1,25.", "Después avanza por la recta que los une.")],
];
export const D05_DOUBTS: Pages = [
  [d("cuadrado", "¿Por qué al cuadrado?", "Para que los residuos no se compensen entre sí.", "Además, así se puede derivar.")],
  [d("unos", "¿De dónde salen los unos?", "Del término a₀, que multiplica siempre a 1.", "Cada columna es lo que acompaña a una incógnita.")],
  [d("perp", "¿Por qué perpendicular?", "Es el camino más corto de un punto a un plano.", "De esa condición sale Xᵀ(y − X a) = 0.")],
  [d("interp", "¿Y si tengo tantos datos como coeficientes?", "Entonces el ajuste pasa por todos: es el interpolador.", "El error cuadrático vale 0.")],
  [d("pista", "Pista", "Fíjate en la suma: mueve un extremo hasta que deje de bajar y pasa al otro.", "Repite con los dos hasta que ningún movimiento mejore.")],
];
export const D06_DOUBTS: Pages = [
  [d("lineal", "¿Lineal no quiere decir recta?", "Lineal en los coeficientes: la curva puede ser cualquiera.", "A + B sen x es lineal en A y en B.")],
  [d("rad", "¿Grados o radianes?", "Radianes, salvo que el enunciado diga otra cosa.", "Revisa el modo de la calculadora.")],
  [d("una", "¿De dónde sale ese cociente?", "Es XᵀX a = Xᵀy con una sola columna.", "Las dos matrices se quedan en un número.")],
  [d("fuera", "¿Y si el coeficiente va dentro del seno?", "Entonces el modelo ya no es lineal.", "Hay que linealizar o plantear el sistema no lineal.")],
];
export const D07_DOUBTS: Pages = [
  [d("x2", "¿Por qué no sirve la matriz X?", "Porque b no multiplica a una función conocida.", "Está metida en la exponencial.")],
  [d("neg", "¿Y si algún dato es negativo?", "Entonces no se puede tomar ese logaritmo.", "Habría que buscar otro cambio.")],
  [d("dos", "¿Los dos cambios de a/(x + b) dan lo mismo?", "Solo si los datos son exactos.", "Usa el que pida el enunciado.")],
  [d("medias", "¿Qué son las barras sobre X e Y?", "Las medias de los datos transformados.", "Se suman y se divide entre m.")],
];
export const D08_DOUBTS: Pages = [
  [d("libre", "¿Siempre se pueden usar?", "Solo si tú eliges dónde medir f.", "Con datos ya tomados, no.")],
  [d("orden", "¿Por qué salen de mayor a menor?", "Porque el coseno decrece al aumentar el ángulo.", "El orden no cambia el polinomio.")],
  [d("n", "¿Qué pongo en n?", "El grado del polinomio.", "Para una parábola, n = 2: tres nodos.")],
];
export const D09_DOUBTS: Pages = [
  [d("periodo", "¿Qué quiere decir periódico?", "Que la función se repite cada 2π.", "Si el periodo es otro, primero se cambia la variable.")],
  [d("ortogonal", "¿Qué es ortogonal aquí?", "La suma de los productos de dos columnas vale 0.", "Solo pasa con nodos equiespaciados.")],
  [d("media", "¿Por qué a₀/2?", "Así la misma fórmula con 2/m sirve para todos los coeficientes.", "a₀/2 es la media de los datos.")],
  [d("tabla", "¿Qué pongo en la tabla?", "Una fila por dato y una columna por función.", "Cada coeficiente es una suma de productos.")],
  [d("pista", "Dame una pista", "La media de 3, 3, −1 y −1 es el término constante.", "Las amplitudes salen de restar datos opuestos.")],
];
export const D10_DOUBTS: Pages = [
  [d("integral", "¿Por qué al cuadrado?", "Para que los errores de distinto signo no se compensen.", "Es la versión continua de mínimos cuadrados.")],
  [d("base", "¿Por qué no uso 1, x, x²?", "Sirven, pero obligan a resolver un sistema.", "Con Legendre cada coeficiente sale solo.")],
  [d("factor", "¿De dónde sale (2j + 1)/2?", "La integral de P_j al cuadrado vale 2/(2j + 1).", "Se divide entre ella.")],
  [d("intervalo", "¿Y en [0, 1]?", "Se cambia a t = 2x − 1.", "Al final se vuelve a x.")],
  [d("pista", "Dame una pista", "Busca el k en el que el error deja de bajar.", "También sale de la fórmula de a₁.")],
];
