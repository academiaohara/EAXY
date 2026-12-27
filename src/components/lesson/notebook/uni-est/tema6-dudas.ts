import type { NotebookDoubt } from "../tutor";

type Pages = readonly (readonly NotebookDoubt[])[];
const d = (id: string, label: string, message: string, detail: string): NotebookDoubt => ({ id, label, message, detail: [detail] });

export const F01_DOUBTS: Pages = [
  [d("que-casilla", "¿Qué cuenta cada casilla?", "Cuántos individuos tienen a la vez la categoría de su fila y la de su columna.", "Cada individuo está en una sola casilla, así que todas suman el total.")],
  [d("frecuencias", "¿Van porcentajes en la tabla?", "Para el contraste van recuentos, nunca porcentajes.", "Si te dan porcentajes, multiplícalos por el número de individuos.")],
  [d("decimales", "¿Puede una esperada tener decimales?", "Sí. Es una media teórica, no un recuento.", "No la redondees a entero: se arrastra con sus decimales.")],
  [d("totales", "¿Cambian los totales?", "No: las esperadas tienen los mismos totales que las observadas.", "Sirve para comprobar la tabla: suma cada fila.")],
  [d("pista", "Dame una pista", "La mañana fabrica 90 de las 150 piezas.", "Sin relación, se lleva esa misma parte de las defectuosas.")],
];
export const F02_DOUBTS: Pages = [
  [d("cuadrado", "¿Por qué se eleva al cuadrado?", "Para que las diferencias positivas y negativas no se anulen.", "La suma de observadas menos esperadas siempre da 0.")],
  [d("cero", "¿Qué significa χ² = 0?", "Que las observadas coinciden con las esperadas.", "No hay ningún rastro de relación en la muestra.")],
  [d("uno", "¿Puede C llegar a 1?", "No llega: en una tabla 2×2 no pasa de 0,707.", "Por eso se compara con su máximo, que depende del tamaño de la tabla.")],
  [d("orden", "¿Importa qué variable va en filas?", "No: sale el mismo χ² y el mismo C.", "Cambiar filas por columnas solo reordena los sumandos.")],
];
export const F03_DOUBTS: Pages = [
  [d("h0", "¿Qué va en H_0?", "Siempre la independencia: que no hay relación.", "La relación es lo que se quiere probar, y va en H_1.")],
  [d("cola", "¿Por qué solo la cola derecha?", "Porque solo un χ² grande contradice la independencia.", "Un χ² pequeño dice que los datos se parecen a lo esperado.")],
  [d("cinco", "¿Se miran las observadas o las esperadas?", "Las esperadas.", "Una observada puede ser 0 sin problema.")],
  [d("pasos", "¿Puedo decidir con el p-valor?", "Sí: si es menor que α, se rechaza.", "Es la misma decisión que comparar χ² con el valor crítico.")],
  [d("pista", "Dame una pista", "Busca la columna cuyas esperadas no llegan a 5.", "Las categorías con orden solo se unen con su vecina.")],
];
export const F04_DOUBTS: Pages = [
  [d("curva", "Si r = 0, ¿no hay relación?", "No hay relación lineal; puede haber una curva.", "Por eso se mira siempre el dibujo.")],
  [d("unidades", "¿Para qué dividir la covarianza?", "La covarianza depende de las unidades; r no.", "r queda siempre entre −1 y 1.")],
  [d("signo", "¿Es más fuerte 0,5 que −0,7?", "No: la fuerza es el valor absoluto, y gana −0,7.", "El signo solo dice si Y sube o baja al subir X.")],
  [d("diagonal", "¿Por qué hay unos en la diagonal?", "Cada variable está perfectamente correlacionada consigo misma.", "Esos unos no se comparan al elegir predictora.")],
];
export const F05_DOUBTS: Pages = [
  [d("rho", "¿Qué diferencia hay entre r y ρ?", "r sale de la muestra; ρ es el de toda la población.", "Las hipótesis hablan siempre de ρ.")],
  [d("grande", "r es grande y no se rechaza. ¿Puede ser?", "Sí, con muy pocos datos.", "Con pocos puntos, una nube alineada puede salir por azar.")],
  [d("causa", "Si se rechaza, ¿X causa Y?", "No se puede asegurar. Puede haber una tercera variable.", "Tampoco se puede afirmar que no la cause.")],
  [d("normal", "¿Y si no son normales?", "El test de Pearson no está justificado.", "Se comprueba antes, por ejemplo con Shapiro-Wilk.")],
];
export const F06_DOUBTS: Pages = [
  [d("vertical", "¿Por qué residuos verticales?", "Porque se quiere predecir Y a partir de X.", "El error que importa es el que se comete en Y.")],
  [d("cambio", "¿Vale la misma recta para predecir X?", "No: la de X sobre Y es otra recta.", "Se calculan minimizando errores distintos.")],
  [d("ajustado", "¿Para qué sirve R² ajustado?", "Para comparar modelos con distinto número de variables.", "R² nunca baja al añadir una variable; el ajustado sí puede.")],
  [d("fuera", "¿Puedo predecir con cualquier x?", "Solo cerca de los valores observados.", "Fuera de ese rango no se sabe si la relación sigue siendo recta.")],
  [d("pista", "Dame una pista", "La recta buena pasa por el punto de las medias, (3; 4).", "Primero ajusta la inclinación y vigila la suma de cuadrados.")],
];
export const F07_DOUBTS: Pages = [
  [d("signo", "¿Qué es un residuo negativo?", "Un punto por debajo de la recta.", "La recta ha predicho más de lo que se observó.")],
  [d("patron", "¿Qué se busca en ese gráfico?", "Que no haya ningún dibujo: una banda horizontal.", "Cualquier forma reconocible es algo que el modelo no recoge.")],
  [d("colas", "¿Importa un punto suelto?", "Uno solo no basta para negar la normalidad.", "Se menciona como posible atípico.")],
  [d("suma", "¿La suma de residuos puede no ser 0?", "Con término independiente, siempre es 0.", "Por eso esa suma no sirve para comprobar el modelo.")],
];
