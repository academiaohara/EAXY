/** Química; Tema 7: dudas de las lecciones (una lista por hoja). */
import type { NotebookDoubt } from "../tutor";

type Pages = readonly (readonly NotebookDoubt[])[];
const d = (id: string, label: string, message: string, detail: string): NotebookDoubt => ({ id, label, message, detail: [detail] });

export const G01_DOUBTS: Pages = [
  [d("para", "¿Se para la reacción?", "No: las dos reacciones siguen a la vez.", "Como van igual de rápido, lo que una gasta la otra lo repone.")],
  [d("solido", "¿Por qué no salen los sólidos?", "Su concentración no cambia, así que ya está metida en K.", "Lo mismo pasa con un líquido puro, como el disolvente."), d("iguales", "¿En el equilibrio hay lo mismo de todo?", "No. Lo constante es la expresión entera.", "Con K grande dominan los productos; con K pequeña, los reactivos.")],
  [d("dn", "¿Los sólidos cuentan en Δn?", "No: Δn solo cuenta moles de gas.", "Se restan los coeficientes gaseosos de reactivos a los de productos.")],
  [d("r", "¿Qué R uso?", "0,082 atm·L/(mol·K), porque las presiones van en atm y las concentraciones en mol/L.", "La R de 8,314 se deja para las energías.")],
];

export const G02_DOUBTS: Pages = [
  [d("q-k", "¿En qué se diferencian Q y K?", "Se escriben igual. K usa valores de equilibrio y Q, los de cualquier momento.", "Por eso K es fija a cada temperatura y Q va cambiando.")],
  [d("menor", "¿Por qué con Q pequeña avanza a la derecha?", "Falta producto arriba de la fracción.", "Al formarse producto, Q crece hasta valer K.")],
  [d("intervalo", "¿Y si no me dan K exacta?", "Basta con saber de qué lado queda Q.", "Si Q cae fuera del intervalo, el sentido ya está decidido.")],
  [d("moles", "¿Puedo meter moles en Q?", "Solo si Δn = 0. Si no, divide entre el volumen.", "Con presiones se compara contra Kp.")],
  [d("pista", "Dame una pista", "Escribe Q con los datos y mira cuánto debe valer arriba.", "El HI lleva coeficiente 2.")],
];

export const G03_DOUBTS: Pages = [
  [d("x", "¿Qué es exactamente x?", "Lo que avanza la reacción: cada especie cambia su coeficiente por x.", "La columna del cambio tiene siempre las proporciones de la reacción.")],
  [d("raiz", "¿Con qué raíz me quedo?", "Con la que no deja ninguna cantidad negativa.", "La otra es matemáticamente válida pero no tiene sentido químico."), d("litros", "¿Cuándo divido entre V?", "Al meter las cantidades en Kc, si la tabla está en moles.", "Si Δn = 0, el volumen se cancela.")],
  [d("pres", "¿Puedo hacer la tabla en atm?", "Sí, a V y T constantes la presión de cada gas es proporcional a sus moles.", "La presión total no va en la tabla: es la suma de la última fila.")],
  [d("sin", "¿Y si algún producto ya estaba al principio?", "Se escribe en la fila de inicio y se le suma su cambio.", "Antes conviene calcular Q para saber los signos.")],
  [d("pista", "Dame una pista", "Los reactivos llevan un signo y el producto el otro.", "Mira el coeficiente de cada uno.")],
];

export const G04_DOUBTS: Pages = [
  [d("todo", "Si añado reactivo, ¿vuelve a haber lo de antes?", "No: se gasta parte de lo añadido, no todo.", "La nueva composición es distinta, pero cumple la misma K.")],
  [d("inerte", "¿Y si meto un gas inerte?", "A volumen constante no cambia ninguna presión parcial: no hay desplazamiento.", "Sube la presión total, pero Q solo mira las parciales.")],
  [d("cambiaK", "¿Qué cambios modifican K?", "Solo la temperatura.", "Concentración, presión y catalizador dejan K igual.")],
  [d("frase", "¿Qué escribo en el examen?", "Qué le pasa a Q o a K, y por eso hacia dónde va.", "Decir solo «por Le Châtelier» no razona nada.")],
];

export const G05_DOUBTS: Pages = [
  [d("cero", "¿ΔG° = 0 significa equilibrio?", "No: significa K = 1. En equilibrio lo que vale cero es ΔG, sin el grado.", "ΔG° es la variación en condiciones estándar; ΔG, la de la mezcla que tienes.")],
  [d("unid", "¿Por qué sale un número tan raro?", "ΔG° está en el exponente: poco cambio de energía mueve mucho K.", "Pasa ΔG° a julios antes de dividir entre RT.")],
  [d("signo", "¿Cómo sé si el signo está bien?", "En una exotérmica, al calentar K baja; en una endotérmica, sube.", "Si tu K₂ va al revés, has cambiado el orden de las temperaturas.")],
  [d("dh", "¿ΔH° cambia con T?", "Aquí se toma constante en el intervalo.", "Es la suposición habitual de van 't Hoff.")],
];

export const G06_DOUBTS: Pages = [
  [d("iguales", "¿Las presiones son siempre iguales?", "Solo si los gases salen todos del sólido y en la proporción 1 a 1.", "Con proporción 2 a 1, una presión es el doble de la otra.")],
  [d("masa", "¿Qué masa de sólido queda?", "La que no se ha descompuesto más la del sólido nuevo.", "Los gases no cuentan como sólido.")],
  [d("poco", "¿Y si hay muy poco sólido?", "Se gasta entero y no se llega al equilibrio.", "Entonces las presiones salen de los moles, no de Kp.")],
  [d("v", "¿Y si aumento el volumen?", "Se descompone más sólido hasta recuperar las mismas presiones.", "Mientras quede sólido, Kp manda.")],
];
