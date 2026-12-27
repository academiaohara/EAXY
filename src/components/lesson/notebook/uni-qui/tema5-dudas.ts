import type { NotebookDoubt } from "../tutor";

type Pages = readonly (readonly NotebookDoubt[])[];
const d = (id: string, label: string, message: string, detail: string): NotebookDoubt => ({ id, label, message, detail: [detail] });

export const E01_DOUBTS: Pages = [
  [d("sistema", "¿Qué es el sistema?", "Es la parte que estudiamos, por ejemplo el gas.", "Todo lo demás son los alrededores.")],
  [d("menos", "¿Por qué lleva un menos?", "Porque al expandirse el gas gasta energía.", "Con ΔV positivo sale W negativo.")],
  [d("fisica", "En física era Q − W", "Allí W es el trabajo que hace el sistema.", "En química W es el que recibe: por eso se suma.")],
  [d("orden", "¿Qué hago primero?", "Pon el signo de q y de W antes de sumar.", "El enunciado dice quién da y quién recibe.")],
  [d("pista1", "Dame una pista", "Sigue la energía: ¿quién se la da a quién?", "Lo que entra al gas es positivo.")],
];
export const E02_DOUBTS: Pages = [
  [d("c", "¿c y C son lo mismo?", "No: c es por gramo y C es de todo el aparato.", "Con C no se multiplica por la masa.")],
  [d("signo", "¿Y el signo del que se enfría?", "Su calor es negativo.", "Por eso se iguala el ganado con el cedido cambiado de signo.")],
  [d("bomba", "¿Es ΔH o ΔU?", "A volumen constante se mide ΔU.", "En muchos problemas se toma como ΔH; dilo al escribirlo.")],
  [d("mol", "¿Por qué divido entre moles?", "Porque piden el calor de un mol.", "El termómetro mide el de la muestra que has quemado.")],
  [d("pista2", "Dame una pista", "Compara las dos barras.", "Han de medir lo mismo.")],
];
export const E03_DOUBTS: Pages = [
  [d("cero", "¿Por qué algunos valen cero?", "Un elemento en su forma estable ya está formado.", "O₂(g), C grafito o Na(s) tienen entalpía de formación cero.")],
  [d("coef", "¿Y los coeficientes?", "Cada entalpía se multiplica por el suyo.", "La tabla la da por mol.")],
  [d("medio", "¿Puedo usar medios moles?", "Sí, en termoquímica es habitual.", "Así la reacción forma justo 1 mol.")],
  [d("cual", "¿Sumo o resto?", "Productos menos reactivos.", "El paréntesis de los reactivos cambia todos sus signos.")],
  [d("pista3", "Dame una pista", "Mira dónde debe quedar cada sustancia.", "El C a la izquierda y el CO a la derecha.")],
];
export const E04_DOUBTS: Pages = [
  [d("que", "¿Qué es la entropía?", "Mide de cuántas formas se puede repartir la materia y la energía.", "Un gas tiene muchísimas más que un sólido.")],
  [d("gas", "¿Y si hay gases a los dos lados?", "Gana el lado con más moles de gas.", "Sólidos y líquidos casi no cuentan frente a ellos.")],
  [d("elem", "¿S° del O₂ es cero?", "No: a 298 K todo tiene entropía.", "Lo que es cero en el O₂ es su entalpía de formación.")],
  [d("unid", "¿En qué unidades sale?", "En J/K, no en kJ.", "Cuidado al juntarla con ΔH.")],
  [d("pista4", "Dame una pista", "Cuenta solo los gases.", "Sin gases, piensa en sólido, líquido y gas.")],
];
export const E05_DOUBTS: Pages = [
  [d("esp", "¿Espontánea es rápida?", "No. Dice si puede ocurrir, no cuánto tarda.", "La velocidad es cosa de la cinética.")],
  [d("cuatro", "¿Me los tengo que aprender?", "Basta con mirar ΔG = ΔH − TΔS.", "T es positiva, así que el signo de ΔS decide qué hace al calentar.")],
  [d("kj", "¿Por qué me sale 0,4 K?", "Porque has dividido kJ entre J.", "Pasa ΔH a julios o ΔS a kilojulios.")],
  [d("lado", "¿Por encima o por debajo?", "Prueba con una T muy alta: manda −TΔS.", "Si ΔS es positiva, es espontánea por encima.")],
  [d("pista5", "Dame una pista", "Busca dónde la recta cruza el cero.", "Ahí cambia el sentido.")],
];
export const E06_DOUBTS: Pages = [
  [d("tabla", "¿Qué dato uso de la tabla?", "ΔHf para la entalpía y S° para la entropía.", "Cada una con su coeficiente.")],
  [d("t", "¿Puedo usar ΔH de 298 a otra T?", "Sí, suponemos que ΔH y ΔS no cambian con T.", "ΔG sí cambia, por el término TΔS.")],
  [d("k", "¿Kp o Kc?", "De ΔG° sale la K con presiones, Kp.", "Kc se obtiene con Δn de gases.")],
  [d("fallo", "¿Qué fallo es más típico?", "Mezclar J y kJ.", "Antes de restar TΔS, pon las dos en la misma unidad.")],
];
