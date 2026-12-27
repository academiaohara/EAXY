import type { NotebookDoubt } from "../tutor";

type Pages = readonly (readonly NotebookDoubt[])[];
const d = (id: string, label: string, message: string, detail: string): NotebookDoubt => ({ id, label, message, detail: [detail] });

export const B01_DOUBTS: Pages = [
  [d("omega", "¿Qué es Ω?", "Es el conjunto de todo lo que puede pasar. Su probabilidad es 1.", "Cada suceso es un trozo de ese rectángulo.")],
  [d("o", "¿La «o» incluye los dos a la vez?", "Sí. A ∪ B significa que ocurre al menos uno, quizá ambos.", "Si el enunciado dice «solo uno», hay que quitar el trozo común.")],
  [d("ninguno", "¿«Ni uno ni otro» y «no los dos» es lo mismo?", "No. «Ni uno ni otro» es lo de fuera; «no los dos» es todo menos el trozo común.", "El segundo incluye también los trozos de solo A y solo B.")],
  [d("orden", "¿Por dónde empiezo un enunciado?", "Pon una letra a cada característica y traduce cada porcentaje a un suceso.", "Con «y» sale una intersección; con «de los que», una condicionada.")],
  [d("pista", "Dame una pista", "Piensa en cada trozo por separado y pregúntate cuántos sucesos ocurren en él.", "Se pintan los trozos donde la cuenta es exactamente una.")],
];

export const B02_DOUBTS: Pages = [
  [d("universo", "¿Por qué cambia el denominador?", "Porque ya sabes que ha pasado B: solo quedan sus casos.", "El resto de la tabla deja de contar.")],
  [d("lee", "¿Cómo distingo «y» de «sabiendo que»?", "«Qué porcentaje del total es A y B» es intersección; «de los B, cuántos son A» es condicionada.", "Mira sobre qué grupo está calculado el porcentaje.")],
  [d("orden", "¿Puedo usar P(A) · P(B | A)?", "Sí: la intersección se puede abrir por cualquiera de los dos.", "Se usa la que tengas en el enunciado.")],
  [d("cero", "¿Y si P(B) es cero?", "Entonces no se puede condicionar a B.", "La fórmula dividiría entre cero.")],
  [d("pista", "Dame una pista", "Lee primero qué se sabe que ha pasado: eso va abajo.", "Arriba van los casos que además cumplen lo que preguntan.")],
];

export const B03_DOUBTS: Pages = [
  [d("cual", "¿Basta con que me lo parezca?", "No: se comprueba con números, salvo que el enunciado diga que son independientes.", "Compara la condicionada con la probabilidad sin condición.")],
  [d("menos", "¿Por qué «al menos uno» se hace por el contrario?", "Porque el contrario es un solo camino: que fallen todos.", "Así evitas sumar muchos casos.")],
  [d("incomp", "¿Dos sucesos incompatibles pueden ser independientes?", "Solo si alguno tiene probabilidad cero.", "Si no, saber que ocurre uno descarta el otro.")],
  [d("tres", "¿Y con tres sucesos?", "Si el enunciado dice que son independientes, se multiplican los tres.", "Comprobarlo solo de dos en dos no basta.")],
];

export const B04_DOUBTS: Pages = [
  [d("suma", "¿Cuánto suman las ramas de un nudo?", "Siempre 1: son todo lo que puede pasar desde ahí.", "Si falta una probabilidad, se saca restando a 1.")],
  [d("media", "¿No vale hacer la media de 0,02 y 0,05?", "No, porque una máquina fabrica más que la otra.", "Cada rama pesa según la probabilidad de la primera.")],
  [d("cuando", "¿Cómo sé que es Bayes?", "Porque se conoce el resultado y preguntan por la causa.", "El enunciado dice «si salió…, probabilidad de que viniera de…».")],
  [d("check", "¿Cómo compruebo el resultado?", "Las probabilidades de todas las causas, ya sabido el resultado, suman 1.", "Calcula la otra y súmalas.")],
  [d("pista", "Dame una pista", "La pieza ya es correcta: mira solo los caminos que acaban así.", "Arriba, el de la máquina que preguntan.")],
];
