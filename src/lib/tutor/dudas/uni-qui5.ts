import type { Doubt, DoubtStep, ExerciseDoubts } from "../doubts";

const COURSE = "Ingeniería; Química";
const r = String.raw;
/** [pregunta, frase, conclusión, cuenta?] */
type D = [string, string, string, string?];

const ejercicio = (index: number, slug: string, dudas: D[]): ExerciseDoubts => ({
  id: `uqca5-${slug}`, setId: "qca5-ejercicios", index, course: COURSE,
  sections: dudas.map(([question, say, result, tex], k) => {
    const step: DoubtStep = { say, ...(tex ? { tex } : {}) };
    const doubt: Doubt = { id: `uqca5-${slug}-${k + 1}`, question, steps: [step], result: { say: result } };
    return { at: k + 1, doubts: [doubt] };
  }),
});

export const DUDAS_UNI_QUI5: ExerciseDoubts[] = [
  ejercicio(0, "hervir", [
    ["¿Por qué es positivo?", "Miramos quién recibe: es el agua.", "Calor que entra, signo más."],
    ["¿De dónde sale el trabajo?", "Usamos que el vapor ocupa mucho más que el líquido.", "Al empujar el émbolo, el agua gasta energía.", r`p \Delta V = \Delta n RT`],
    ["¿Puedo sumar 40,7 y −3101?", "Antes pasamos los julios a kilojulios.", "Misma unidad antes de sumar.", r`-3101 \ \text{J} \approx -3{,}10 \ \text{kJ}`],
  ]),
  ejercicio(1, "oxalico", [
    ["¿Por qué no multiplico por la masa?", "Tenemos la capacidad de todo el aparato.", "C ya incluye las masas."],
    ["¿De dónde sale 90?", "Sumamos las masas atómicas de C₂H₂O₄.", "Son 90 g por mol.", r`24 + 2 + 64 = 90`],
    ["¿Por qué menos?", "Nos fijamos en que el calorímetro se calienta porque la reacción cede.", "Exotérmica, signo negativo."],
  ]),
  ejercicio(2, "hierro", [
    ["¿Por qué 87 − 26?", "Restamos la temperatura inicial a la final del agua.", "Son 61 °C de subida."],
    ["¿Por qué 87 para el hierro?", "Suponemos que acaban los dos a la misma temperatura.", "El equilibrio térmico es 87 °C."],
    ["¿No es demasiado caliente?", "Comprobamos que el hierro tiene un c muy pequeño.", "Por eso se enfría mucho al ceder ese calor."],
    ["¿Por qué el trabajo es negativo?", "Miramos quién lo hace: el agua.", "Lo que sale resta."],
    ["¿El calor es 95,6 y no 95 618?", "Pasamos julios a kilojulios.", "Es la misma cantidad."],
  ]),
  ejercicio(3, "azucar", [
    ["¿Por dónde empiezo a ajustar?", "Contamos primero los carbonos y luego los hidrógenos.", "El oxígeno queda para el final.", r`24 + 11 = 35 = 11 + 24`],
    ["¿K o °C?", "Usamos la diferencia, que vale igual en las dos.", "Un salto de 3,41."],
    ["¿Por qué tan pocos moles?", "Dividimos un gramo entre 342.", "La molécula es grande."],
    ["¿No sería ΔU?", "Sabemos que la bomba mide a volumen constante.", "Aquí lo tomamos como ΔH, como pide el problema."],
    ["¿Por qué restamos 12 veces 205?", "Contamos el O₂, que también tiene entropía.", "Solo su formación vale cero."],
    ["¿No hay temperatura de cambio?", "Nos fijamos en los signos de los dos términos.", "No cambia nunca: siempre es negativa."],
    ["¿Por qué uso 5658?", "Tomamos el calor por mol y lo repartimos.", "Los moles de la cucharadita mandan."],
    ["¿Qué es una kilocaloría?", "Dividimos los kJ entre 4,18.", "Es la caloría de las etiquetas."],
  ]),
  ejercicio(4, "monoxido", [
    ["¿Por qué medio mol de O₂?", "Ajustamos para formar un solo mol de CO.", "La formación es por mol."],
    ["¿Por qué se invierte la segunda?", "Necesitamos el CO a la derecha.", "Al invertirla, su ΔH pasa a +283,0."],
  ]),
  ejercicio(5, "propano", [
    ["¿Por qué 5 de O₂?", "Contamos los oxígenos de los productos: diez.", "Son cinco moléculas."],
    ["¿Dónde está el O₂?", "Le ponemos cero porque es un elemento.", "No cambia la cuenta."],
    ["¿De dónde sale 44?", "Sumamos tres carbonos y ocho hidrógenos.", "36 + 8 = 44."],
    ["¿Por qué ya no es por mol?", "Multiplicamos por los moles que de verdad arden.", "Queda un calor en kJ."],
  ]),
  ejercicio(6, "amoniaco", [
    ["¿Por qué 4?", "Sumamos 1 de N₂ y 3 de H₂.", "Cuatro moles de gas de partida."],
    ["¿Por qué no uso ΔHf?", "Para la entropía tomamos S°.", "Cada magnitud tiene su columna."],
    ["¿Puede ser negativa?", "Vemos que las moléculas quedan agrupadas en menos partículas.", "Sí: la entropía del sistema baja."],
  ]),
  ejercicio(7, "so3", [
    ["¿Por qué −(−296,8)?", "Restamos los reactivos, que ya son negativos.", "Menos por menos es más."],
    ["¿Ahora el O₂ no es cero?", "Usamos S°, que no es cero a 298 K.", "Solo su ΔHf es cero."],
    ["¿Por qué −197 800?", "Pasamos ΔH a julios, como ΔS.", "Así las unidades se cancelan."],
    ["¿Cómo sé que es por debajo?", "Probamos con T pequeña: manda ΔH, que es negativa.", "Espontánea a temperatura baja."],
  ]),
  ejercicio(8, "caliza", [
    ["¿Por qué + 1206,9?", "Restamos la formación del reactivo, que es negativa.", "Cambia de signo."],
    ["¿Qué pesa más aquí?", "Vemos que solo el CO₂ es gas.", "Él da casi toda la entropía."],
    ["¿Por qué 0,1605?", "Pasamos de J/K a kJ/K.", "Dividimos entre 1000."],
    ["¿Es exacto?", "Suponemos que ΔH y ΔS no cambian con T.", "Es una buena aproximación."],
  ]),
  ejercicio(9, "bicarbonato", [
    ["¿Por qué 2 en el bicarbonato?", "Usamos el coeficiente de la reacción.", "Su dato es por mol."],
    ["¿Por qué es tan grande?", "Contamos dos gases que no estaban.", "La entropía sube mucho."],
    ["¿Y por debajo?", "Nos sale ΔG positiva.", "Allí no es espontánea."],
    ["¿Es coherente con 386 K?", "Comprobamos que 298 está por debajo.", "Por eso ΔG° es positiva."],
    ["¿Qué entra en Kp?", "Ponemos solo los gases.", "Los sólidos no aparecen.", r`K_p = p_{CO_2} \cdot p_{H_2O}`],
    ["¿Qué R uso ahora?", "Usamos 0,082 para pasar de presiones a molaridades.", "La de 8,314 es para energías."],
  ]),
  ejercicio(10, "estano", [
    ["¿Puedo despejar así?", "Escribimos la suma entera con la incógnita.", "Es una ecuación de primer grado."],
    ["¿Es razonable que sea negativa?", "Sabemos que los óxidos suelen formarse desprendiendo calor.", "Sí."],
    ["¿Por qué tan pequeña?", "Tenemos dos moles de gas a cada lado.", "Los gases casi se compensan."],
    ["¿Entonces no pasa nada?", "Decimos que en estándar no avanza hacia los productos.", "K es menor que 1, pero no cero."],
    ["¿Por qué 14 740?", "Pasamos ΔH a julios.", "Para dividir entre J/K."],
    ["¿De dónde sale 5386?", "Usamos ΔG° en julios.", "Son 5,39 kJ."],
    ["¿Qué signo tiene el paréntesis?", "Restamos una fracción menor menos una mayor.", "Sale negativo y el producto positivo."],
    ["¿Cuadra que crezca?", "Comprobamos que la reacción es endotérmica.", "Al calentar, K sube."],
  ]),
];
