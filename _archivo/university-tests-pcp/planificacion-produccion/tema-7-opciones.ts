import type { OptionWhy } from "../types";
import { TEMA_7_RAW, TEMA_7_TARGET, reorder } from "./tema-7";

/**
 * «¿por qué no?» de las opciones que no valen del test del tema 7 (secuenciación), escritos en el orden original de
 * `options` (la correcta, con null) y recolocados igual que las opciones.
 */
const WHY: Record<string, OptionWhy> = {
  "p6-notacion": [
    null,
    "Eso es un job shop, que se escribe con G.",
    "Las máquinas en paralelo se escriben con otra letra; F es un taller en línea.",
    "El objetivo va en el cuarto hueco, no en el tercero.",
  ],
  "p6-tardanza": [
    null,
    "El retraso es fin menos entrega, 9 − 12, que sale negativo: se ha adelantado.",
    "La tardanza nunca es negativa: se queda en 0 cuando el trabajo se adelanta.",
    "El trabajo no acaba justo en su fecha: acaba 3 antes.",
  ],
  "p6-spt": [
    null,
    "EDD minimiza el retraso máximo, no el flujo medio.",
    "Poner primero los largos hace esperar a todos los demás: es lo peor para el flujo.",
    "El orden de llegada es justo, pero no minimiza el flujo medio.",
  ],
  "p6-makespan-una": [
    null,
    "SPT cambia cuándo acaba cada trabajo, pero el último acaba siempre en la suma de tiempos.",
    "EDD tampoco cambia el fin del último: la máquina no para en ningún orden.",
    "Con cualquier orden el último trabajo acaba en la suma de todas las duraciones.",
  ],
  "p6-wspt": [
    null,
    "Al revés: así irían primero los que más tiempo ocupan por cada unidad de peso.",
    "Mirar solo el peso olvida lo que tarda cada trabajo.",
    "El producto premia a la vez el tiempo largo y el peso pequeño: no es la regla.",
  ],
  "p6-edd": [
    null,
    "EDD no minimiza el número de retrasados; para eso está Moore-Hodgson.",
    "La suma de fines la minimiza SPT, no EDD.",
    "La tardanza total no tiene una regla exacta sencilla; EDD no la garantiza.",
  ],
  "p6-moore": [
    null,
    "Solo si él es el más largo de los programados hasta ese punto.",
    "Sacar el más corto apenas adelanta a los demás.",
    "La fecha más lejana no se mira: el criterio es la duración.",
  ],
  "p6-rc": [
    "4 son los días que aguanta el stock, el ROT; falta dividir entre los días del lote.",
    null,
    "Se divide entre los días del lote, no se multiplica.",
    "Se dividen los días de stock entre los del lote, no al revés.",
  ],
  "p6-rc-menor": [
    null,
    "Un ratio menor que 1 significa que falta tiempo, no que sobra.",
    "El ratio compara tiempos que faltan, no mide lo ya fabricado.",
    "Es el más urgente: con un ratio menor que 1 va el primero.",
  ],
  "p6-kauffman": [
    null,
    "Kauffman es una heurística: suele dar buenas secuencias, no siempre la óptima.",
    "Si los trabajos se hacen una sola vez, no se vuelve al primero.",
    "La matriz no tiene por qué ser simétrica: pasar de claro a oscuro no cuesta lo mismo que al revés.",
  ],
  "p6-johnson": [
    null,
    "Va detrás solo si su menor tiempo está en M₂; aquí está en M₁.",
    "Johnson coloca cada trabajo delante o detrás, nunca en el medio a propósito.",
    "Va delante, porque su menor tiempo está en M₁.",
  ],
  "p6-johnson-calc": [
    null,
    "J₁ tiene su menor tiempo en M₂: debe ir al final, no al principio.",
    "J₁ va al final: los de delante son J₂ y J₃.",
    "Delante van por tiempo en M₁ creciente: J₂ (1) antes que J₃ (3).",
  ],
  "p6-dominada": [
    null,
    "Si M₂ fuera la más lenta sería el cuello de botella, justo lo contrario de estar dominada.",
    "Que los tiempos en M₂ sean iguales no basta: tienen que ser pequeños frente a M₁ o a M₃.",
    "La carga total de M₁ y M₃ no interviene en la condición.",
  ],
  "p6-cds": [
    null,
    "Con k = 5 no quedaría ninguna máquina para la segunda ficticia: k llega hasta m − 1.",
    "Hay un problema ficticio por cada k desde 1 hasta m − 1, no solo dos.",
    "No se prueban todas las parejas de máquinas: solo las k primeras frente a las k últimas.",
  ],
  "p6-neh": [
    null,
    "Al revés: los más largos van primero.",
    "Se suma el tiempo en todas las máquinas, no solo en la primera.",
    "NEH no usa fechas de entrega: busca el menor makespan.",
  ],
  "p6-jackson": [
    null,
    "Ese es el orden de M₂, no el de M₁.",
    "Los de una sola máquina van entre los dos grupos, no al principio.",
    "Los que vienen de M₂ deben ir al final de M₁, después de los de una sola máquina.",
  ],
  "p6-indice": [
    null,
    "0,8 es 120 entre 150: se divide al revés.",
    "Vale 1 en su máquina más barata, que es M₂.",
    "Se divide entre el menor coste, 120, no entre 100.",
  ],
  "p6-indice-optimo": [
    null,
    "El método es aproximado: puede quedarse en una carga que cabe sin ser la más barata.",
    "Eso pasa solo si nada se ha movido; para que quepa, algunos cambian de máquina.",
    "Que todo quepa no dice nada de las horas que sobran.",
  ],
};

export const OPCIONES_TEMA_7: Record<string, OptionWhy> = Object.fromEntries(
  TEMA_7_RAW.map((q, i) => [q.id, reorder(WHY[q.id]!, q.answer, TEMA_7_TARGET[i]!)]),
);
