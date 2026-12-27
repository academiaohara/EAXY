import type { NotebookDoubt } from "../tutor";

type Pages = readonly (readonly NotebookDoubt[])[];
const d = (id: string, label: string, message: string, detail: string): NotebookDoubt => ({ id, label, message, detail: [detail] });

export const E01_DOUBTS: Pages = [
  [d("h", "¿Qué es h?", "La distancia entre el punto y el que usas al lado.", "En una tabla equiespaciada es la diferencia entre dos x seguidas.")],
  [d("dos", "¿Por qué 2h?", "Entre c − h y c + h hay dos pasos.", "La pendiente es lo que sube f entre lo que avanza x, que es 2h.")],
  [d("signo", "¿Y si f″ sale negativa?", "La pendiente va bajando: la curva se dobla hacia abajo.", "No es un error; se deja con su signo.")],
  [d("extremo", "¿Y en el primer dato?", "No hay punto a la izquierda, así que se usa la progresiva.", "En el último dato se usa la regresiva, por la misma razón.")],
  [d("pista", "Dame una pista", "Piensa en qué puntos aparecen en la fórmula centrada.", "El propio punto donde derivas no entra en el cociente.")],
];
export const E02_DOUBTS: Pages = [
  [d("porque", "¿Por qué derivar una parábola?", "Porque sabemos derivarla y sigue a f cerca de los nodos.", "De f solo conocemos tres valores, y con ellos se construye la parábola.")],
  [d("tres", "¿De dónde sale 3h e?", "La derivada del último sumando en c vale (2c − x₀ − x₁) e.", "Con x₀ = c − 2h y x₁ = c − h, el paréntesis es 3h.")],
  [d("cero", "¿Puedo tomar c = 0 sin perder nada?", "Sí para comprobar: la fórmula solo depende de las distancias entre nodos.", "Trasladar los nodos no cambia ninguna pendiente.")],
  [d("orden", "¿Importa el orden de los nodos?", "No: el polinomio interpolador es el mismo.", "Elige el orden de menor a mayor y no te equivocarás en la tabla.")],
];
export const E03_DOUBTS: Pages = [
  [d("medio", "¿Por qué la altura del centro?", "Porque lo que sobra a un lado compensa casi lo que falta al otro.", "Con una recta la compensación es exacta.")],
  [d("sobra", "¿El trapecio se pasa o se queda corto?", "Si la curva se dobla hacia abajo, la cuerda queda por debajo.", "Si se dobla hacia arriba, el trapecio se pasa.")],
  [d("h", "¿Qué h va en Simpson?", "La distancia entre nodos, que es la mitad del intervalo.", "Por eso h/3 es lo mismo que (b − a)/6.")],
  [d("cual", "¿Cuál es más precisa?", "Simpson, casi siempre, porque usa una parábola.", "Trapecio y punto medio son exactas hasta grado 1; Simpson, hasta grado 3.")],
];
export const E04_DOUBTS: Pages = [
  [d("dos", "¿Por qué los de dentro llevan 2?", "Cada nodo interior es lado de dos trapecios.", "Los extremos solo pertenecen a uno.")],
  [d("par", "¿Y si n es impar?", "Simpson compuesto no se puede aplicar.", "Cada parábola necesita dos subintervalos enteros.")],
  [d("factor", "¿Se puede sacar factor común?", "Sí: todas las reglas simples comparten el mismo h/3.", "Los subintervalos miden todos lo mismo.")],
  [d("nodos", "Me dicen 5 nodos, ¿qué n es?", "n = 4: hay un subintervalo menos que nodos.", "Con 5 nodos caben dos parábolas.")],
  [d("pista", "Dame una pista", "Dibuja las tres parábolas y anota 1, 4, 1 en cada una.", "Después suma lo que cae en el mismo nodo.")],
];
export const E05_DOUBTS: Pages = [
  [d("cota", "¿La cota es el error real?", "No: es un techo. El error real suele ser menor.", "Se calcula sin conocer el valor exacto de la integral.")],
  [d("mayor", "¿Puedo usar un M más grande?", "Sí, la cota sigue siendo válida, pero pide más intervalos.", "Lo que no vale es un M menor que el máximo.")],
  [d("arriba", "¿Por qué no redondeo al más cercano?", "Con un n menor la cota supera la tolerancia.", "La desigualdad exige pasar del valor calculado.")],
  [d("h", "¿Puedo despejar h en vez de n?", "Sí, y después n = (b − a)/h redondeado hacia arriba.", "El h final es (b − a)/n, que puede ser algo menor que el despejado.")],
];
export const E06_DOUBTS: Pages = [
  [d("potencias", "¿Por qué probar solo potencias?", "Todo polinomio es una suma de potencias.", "Si la fórmula acierta con cada una, acierta con la suma.")],
  [d("siguiente", "¿Y si x³ sale bien sin imponerla?", "Entonces sigue con x⁴.", "Con nodos simétricos es normal ganar un grado gratis.")],
  [d("cerrada", "¿Qué significa cerrada?", "Que los extremos del intervalo son nodos.", "La del punto medio es abierta: no usa los extremos.")],
  [d("grado", "¿Grado máximo posible?", "Con dos nodos libres se llega a grado 3.", "En general, con n + 1 nodos bien elegidos, a 2n + 1.")],
];
export const E07_DOUBTS: Pages = [
  [d("factor", "¿De dónde sale (b − a)/2?", "Al derivar x respecto de t.", "Es lo que se estira el intervalo, que pasa de medir 2 a medir b − a.")],
  [d("raiz", "¿Qué pongo en 1/√3?", "Aproximadamente 0,57735.", "Guarda al menos cuatro cifras antes de elevar a potencias.")],
  [d("cero", "¿Y aquí el factor?", "Es b − a, porque el intervalo de partida mide 1.", "Siempre es la longitud nueva entre la antigua.")],
  [d("pesos", "¿Los pesos cambian?", "Se multiplican todos por el mismo factor.", "Los nodos se mueven con el cambio, los valores de f se calculan en los nuevos.")],
];
