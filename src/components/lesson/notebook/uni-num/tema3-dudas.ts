import type { NotebookDoubt } from "../tutor";

type Pages = readonly (readonly NotebookDoubt[])[];
const d = (id: string, label: string, message: string, detail: string): NotebookDoubt => ({ id, label, message, detail: [detail] });

export const C01_DOUBTS: Pages = [
  [
    d("signo", "¿Con qué signo va el multiplicador en L?", "Con el que usas al restar: F₂ − m·F₁ guarda m.", "Si por comodidad sumas 3 veces la fila 1, estás restando −3 veces: en L va −3."),
    d("unos", "¿Por qué L tiene unos en la diagonal?", "Porque cada fila se queda con una vez ella misma.", "Así la factorización es única: es la forma que sale de Gauss."),
  ],
  [d("ultimo", "¿Por qué no importa Δₙ?", "Porque el último pivote no divide a nadie.", "Puede quedar un cero en la esquina de U y la factorización sigue siendo válida.")],
  [d("inv", "¿Entonces cómo sé si es invertible?", "Mirando la diagonal de U.", "El determinante de L es 1, así que det A es el producto de los pivotes.")],
  [d("comprobar", "¿Hace falta multiplicar todo L·U?", "Con la última fila suele bastar.", "Es la fila que usa todos los multiplicadores y donde antes aparecen los errores.")],
  [d("pista", "Dame una pista", "Mira el primer número de cada fila: tiene que quedar en cero.", "¿Cuántas veces cabe el pivote en él, y con qué signo?")],
];
export const C02_DOUBTS: Pages = [
  [d("abs", "¿El mayor o el mayor en valor absoluto?", "En valor absoluto: un −6 gana a un 4.", "Lo que importa es dividir entre un número grande en tamaño.")],
  [d("lcambia", "¿Por qué también se cambian filas en L?", "Porque cada multiplicador pertenece a su fila.", "Si la fila baja, se lleva consigo lo que ya se le había restado. Los unos de la diagonal no se mueven.")],
  [d("det", "¿Para qué sirve c?", "Para el signo del determinante.", "Con un número impar de cambios, el producto de los pivotes cambia de signo.")],
  [d("empate", "¿Y si dos filas empatan?", "Se puede tomar cualquiera; lo habitual es no cambiar.", "Las dos dan multiplicadores de valor absoluto 1.")],
  [d("pista", "Dame una pista", "Mira solo la columna teñida, de la diagonal hacia abajo.", "Quita los signos y compara.")],
];
export const C03_DOUBTS: Pages = [
  [d("orden", "¿Por qué no se invierte A?", "Porque cuesta mucho más y acumula más error.", "Con dos sistemas triangulares basta con ir sustituyendo.")],
  [d("pb", "¿Qué es Pb exactamente?", "El vector b con sus componentes en el orden final de las filas.", "Si las filas quedaron en el orden 1, 3, 2, b se escribe en ese mismo orden.")],
  [d("abajo", "¿Por qué ahora de abajo arriba?", "Porque en U la ecuación con una sola incógnita es la última.", "Cada ecuación de encima añade una incógnita nueva.")],
  [d("comp", "¿Con qué b compruebo?", "Con el original y la A original.", "Así detectas también un fallo al permutar.")],
];
export const C04_DOUBTS: Pages = [
  [d("positiva", "¿Qué significa definida positiva?", "Que xᵀAx es positivo para todo vector x no nulo.", "En el examen se comprueba con los menores principales, que es equivalente si A es simétrica.")],
  [d("todos", "¿Basta con que el determinante sea positivo?", "No: tienen que serlo todos los menores principales.", "Dos valores propios negativos dan determinante positivo y la matriz no es definida positiva.")],
  [d("negativa", "¿Puedo tomar la raíz negativa?", "Por convenio se toma la positiva en la diagonal.", "Con esa condición la factorización es única.")],
  [d("lu", "¿Qué diferencia hay con LU?", "En LU los unos están en la diagonal de L; en Cholesky la diagonal son raíces.", "No mezcles las dos: comprueba cuál te piden.")],
];
export const C05_DOUBTS: Pages = [
  [d("signos", "¿Los signos cuentan?", "No: siempre valores absolutos.", "Una norma mide tamaño, así que nunca es negativa.")],
  [d("cual", "¿Qué norma uso si no lo dicen?", "La infinito suele ser cómoda, pero dilo por escrito.", "Lo importante es usar la misma en todas las cantidades.")],
  [d("singular", "¿Y si A casi no se puede invertir?", "Entonces la inversa tiene números enormes y cond es muy grande.", "Es la señal de un sistema mal condicionado.")],
  [d("det", "¿Un determinante pequeño significa mal condicionado?", "No necesariamente.", "0,001 por la identidad tiene determinante diminuto y cond igual a 1.")],
  [d("pista", "Dame una pista", "Suma cada columna y cada fila sin signos.", "Después quédate con la mayor de cada grupo.")],
];
export const C06_DOUBTS: Pages = [
  [d("cero", "¿Y si el residuo es cero?", "Entonces x̂ es la solución exacta.", "El problema aparece cuando es pequeño pero no nulo.")],
  [d("conocer", "¿Para qué acotar el error y no calcularlo?", "Porque para calcularlo haría falta la solución exacta.", "El residuo sí se puede calcular siempre.")],
  [d("abajo", "¿Por qué se redondea hacia abajo?", "Porque es un máximo permitido.", "Si redondeas hacia arriba admites errores que ya no garantizan la tolerancia.")],
  [d("que", "¿Divido el residuo entre b o entre x̂?", "Entre b: el residuo vive en el mismo lado que b.", "La norma de x̂ no aparece en la fórmula.")],
];
export const C07_DOUBTS: Pages = [
  [d("cero", "¿Y si un elemento de la diagonal es cero?", "Reordena las ecuaciones antes de despejar.", "No se puede dividir entre cero.")],
  [d("signo", "¿Por qué B lleva los signos cambiados?", "Porque al despejar los términos pasan al otro lado.", "De 4x + y = 6 sale x = 6/4 − y/4.")],
  [d("siempre", "¿Gauss-Seidel es siempre mejor?", "No. Suele ir más rápido, pero hay matrices en las que Jacobi converge y Gauss-Seidel no.", "Por eso se estudia cada uno.")],
  [d("parar", "¿Cuándo paro?", "Cuando lo diga el enunciado: un número de iteraciones o un salto menor que la tolerancia.", "El salto es la norma de la diferencia entre dos iteraciones seguidas.")],
];
export const C08_DOUBTS: Pages = [
  [d("columnas", "¿Vale dominante por columnas?", "Sí, también garantiza la convergencia.", "Compruébalo cuando por filas falle por poco.")],
  [d("propios", "¿Y si los valores propios son complejos?", "Se usa su módulo.", "El radio espectral es el mayor módulo.")],
  [d("jacobi", "¿Simétrica definida positiva no basta para Jacobi?", "No.", "Hay matrices así en las que Jacobi diverge. Hace falta otro criterio, como el de tridiagonal.")],
  [d("saltar", "¿Puedo ir directo al radio espectral?", "Sí, siempre decide, pero cuesta más.", "Si la diagonal domina, una línea de justificación es suficiente.")],
  [d("pista", "Dame una pista", "La diagonal deja de dominar antes de que el método diverja.", "Sigue subiendo mientras la línea baje.")],
];
