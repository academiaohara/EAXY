import type { NotebookDoubt } from "../tutor";

type Pages = readonly (readonly NotebookDoubt[])[];
const d = (id: string, label: string, message: string, detail: string): NotebookDoubt => ({ id, label, message, detail: [detail] });

export const E01_DOUBTS: Pages = [
  [d("igual", "¿Por qué el igual va en H0?", "Para calcular necesitamos un valor concreto del parámetro.", "H0 fija ese valor, por ejemplo μ = 4, y con él se conoce la distribución del estadístico.")],
  [d("cual", "¿Cuál de los dos errores controlo?", "El de tipo I: tú eliges α.", "El de tipo II depende de la muestra y del valor real, y no se calcula en este tema.")],
  [d("pvalor", "¿El p-valor es la probabilidad de H0?", "No. Se calcula suponiendo que H0 es cierta.", "Dice lo raro que sería ver una muestra así si H0 fuera verdad.")],
  [d("ig", "¿Y si p sale igual que α?", "Es un caso límite; aquí no se rechaza.", "En los exámenes casi nunca ocurre: fíjate en los decimales.")],
  [d("pista", "¿Por dónde empiezo?", "Por H1: qué quieren demostrar.", "Después escribe lo contrario en H0 y compara el p-valor con α.")],
];
export const E02_DOUBTS: Pages = [
  [d("forma", "¿Basta con mirar el dibujo?", "Orienta, pero se decide con un test.", "Una caja muy asimétrica o con atípicos ya hace sospechar que no es normal.")],
  [d("alreves", "¿Por qué aquí quiero p grande?", "Porque la normalidad está en H0.", "No rechazar H0 significa que los datos son compatibles con una normal.")],
  [d("w", "¿Para qué sirve W?", "Es el estadístico; cerca de 1 los datos se parecen a una normal.", "No hace falta compararlo con nada: el p-value ya lo resume.")],
  [d("varios", "¿Y si un grupo sí y otro no?", "No se puede suponer normalidad en la comparación.", "Se usa el contraste que no la pide.")],
];
export const E03_DOUBTS: Pages = [
  [d("mediana", "¿Por qué la mediana?", "Wilcoxon trabaja con el orden de los datos.", "Con asimetría o atípicos la mediana representa mejor el centro.")],
  [d("less", "¿Qué significa «less than 4»?", "Que la alternativa es menor que 4.", "Si pusiera «greater», H1 sería mayor; «not equal», distinta.")],
  [d("location", "¿Qué es V?", "La suma de rangos que calcula Wilcoxon.", "No hace falta calcularla: se decide con el p-value.")],
  [d("cual", "¿Qué escribo si no rechazo?", "Que no hay evidencia suficiente de que sea menor.", "No escribas que la mediana es 4 ni que es mayor.")],
];
export const E04_DOUBTS: Pages = [
  [d("raiz", "¿Por qué se divide entre √n?", "Las medias varían menos que los datos.", "La desviación de la media muestral es S entre la raíz de n.")],
  [d("medio", "¿Cuándo uso α/2?", "Solo con «distinto», que tiene dos colas.", "Con α = 0,05 cada cola se lleva 0,025.")],
  [d("sigma", "¿Cómo sé si me dan σ o S?", "σ es de la población; S sale de la muestra.", "Si dicen «la desviación de la muestra» o la calculas tú, es S.")],
  [d("signo", "¿La tabla no trae negativos?", "La t es simétrica: se cambia el signo.", "Si P(t < 1,725) = 0,95, a la izquierda de −1,725 queda 0,05.")],
  [d("pista", "¿Dónde va la región?", "Mira el signo de H1.", "Elige la cola y ve moviendo el límite mientras lees el área.")],
];
export const E05_DOUBTS: Pages = [
  [d("sombrero", "¿Qué diferencia hay entre p y p̂?", "p es de la población y no se conoce; p̂ es de la muestra.", "Las hipótesis son sobre p.")],
  [d("p0", "¿Por qué p0 en el denominador?", "Porque se calcula suponiendo H0 cierta.", "En los intervalos se usa p̂; en el contraste, p0.")],
  [d("dos", "¿Cómo sé que son dos proporciones?", "Hay dos muestras de poblaciones distintas.", "Si se compara con un número fijo, es una.")],
  [d("lado", "¿Y si p̂ es menor que p0 con H1 de mayor?", "Z sale negativo y no se rechaza.", "La muestra va en contra de lo que se quería probar.")],
];
export const E06_DOUBTS: Pages = [
  [d("s", "Si S1 y S2 ya son distintas, ¿para qué el test?", "Dos muestras siempre difieren algo.", "El test dice si la diferencia es mayor que la que cabe esperar por azar.")],
  [d("uno", "¿Por qué se compara con 1?", "Si las varianzas son iguales, su cociente es 1.", "En R se llama «ratio of variances».")],
  [d("cual", "¿Puedo usar siempre Levene?", "Sirve sin normalidad, por eso es la opción segura si falla.", "Con normalidad, la respuesta esperada es la F.")],
  [d("lado", "¿Es de una cola?", "«Distinta» es de dos colas.", "El p-value de R ya lo tiene en cuenta.")],
];
export const E07_DOUBTS: Pages = [
  [d("tam", "¿Con el mismo n son relacionadas?", "No. Hace falta que cada dato tenga su pareja.", "Dos máquinas con 250 piezas cada una son independientes.")],
  [d("dif", "¿Miro la normalidad de cada grupo?", "En relacionadas, no: la de la diferencia.", "Puede que los grupos no sean normales y la diferencia sí, o al revés.")],
  [d("welch", "¿Qué pasa si uso Welch siempre?", "Es lo que hace R por defecto.", "En el examen se espera la t común cuando la F no rechaza la igualdad.")],
  [d("orden", "¿En qué orden miro las cosas?", "Parejas, normalidad y varianzas.", "Cada respuesta decide la pregunta siguiente.")],
  [d("pista", "¿Cómo lo distingo?", "Pregúntate si puedes unir cada dato de un grupo con uno concreto del otro.", "Mismo individuo o mismo elemento medido dos veces: hay pareja.")],
];
export const E08_DOUBTS: Pages = [
  [d("tipico", "¿Y si dice «tiempo típico»?", "Es un promedio.", "Será media o mediana según la normalidad.")],
  [d("prop", "¿Cómo reconozco una proporción?", "El dato es un porcentaje o «cuántos de n».", "Cada individuo contesta sí o no.")],
  [d("var", "¿Qué palabras piden varianzas?", "Dispersión, variabilidad, homogeneidad.", "«Más regular» también.")],
  [d("orden", "¿Hay que escribir las cuatro partes?", "Sí, aunque pregunten solo la conclusión.", "Las respuestas sin justificar no sirven.")],
  [d("pista", "Me he perdido en el árbol", "Empieza por lo que se compara.", "Después mira si hay parejas y lo que dice Shapiro-Wilk.")],
];
