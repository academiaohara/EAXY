import type { Doubt, DoubtStep, ExerciseDoubts } from "../doubts";

const COURSE = "Ingeniería; Expresión Gráfica";
/** [pregunta, explicación, conclusión] */
type D = [string, string, string];
const ejercicio = (index: number, slug: string, dudas: D[]): ExerciseDoubts => ({
  id: `uegr5-${slug}`, setId: "egr5-ejercicios", index, course: COURSE,
  sections: dudas.map(([question, say, result], k) => {
    const steps: DoubtStep[] = [{ say }];
    const doubt: Doubt = { id: `uegr5-${slug}-${k + 1}`, question, steps, result: { say: result } };
    return { at: k + 1, doubts: [doubt] };
  }),
});

export const DUDAS_UNI_EGR5: ExerciseDoubts[] = [
  ejercicio(0, "brida", [
    ["¿Por qué divido papel entre real?", "Usamos la definición de escala, dibujo : realidad.", "60 : 120 es 1:2."],
    ["¿Por qué no corto por la mitad de la base?", "Nos guiamos por los ejes de los agujeros.", "El plano pasa por las cruces."],
    ["¿Qué es esa línea que cruza el agujero?", "Vemos de frente el borde del escalón.", "Se dibuja gruesa."],
    ["¿Por qué el rayado es fino?", "Así no lo confundimos con las aristas.", "Línea fina a 45°."],
  ]),
  ejercicio(1, "biela", [
    ["¿La cifra de la cota cambia con la escala?", "No: en la cota ponemos siempre la medida real.", "Se escribe 110."],
    ["¿Por qué basta un plano?", "Tenemos los dos ejes alineados en la planta.", "Un corte total."],
    ["¿No hay que añadir líneas del fondo?", "Lo que hay detrás del plano lo vemos tapado por el corte o coincidiendo con su contorno: los agujeros no tienen escalones.", "Aquí no se añade ninguna."],
    ["¿Cada cubo lleva un rayado distinto?", "No: cambiamos el rayado solo entre piezas distintas.", "Misma inclinación."],
  ]),
  ejercicio(2, "carrete", [
    ["¿Qué taladros se ven cortados?", "Cortamos solo los que caen en el plano del corte.", "El de arriba y el de abajo."],
    ["¿Por qué no giro el plano?", "Aquí ya tenemos un taladro arriba y otro abajo.", "Vale un plano."],
    ["¿Los taladros llevan eje?", "Sí, lo ponemos en todo agujero.", "Trazo y punto."],
    ["¿Se raya entre los platos?", "No: ahí no tenemos material, es el hueco entre ellos.", "Solo lo macizo."],
  ]),
  ejercicio(3, "racor", [
    ["¿Cuándo puedo usar medio corte?", "Lo usamos cuando la pieza es simétrica en esa vista.", "El racor lo es."],
    ["¿Qué mitad se corta?", "Con eje vertical, cortamos la mitad derecha.", "Es el convenio."],
    ["¿No pierdo información al borrar ocultas?", "No: el interior ya lo vemos en la otra mitad.", "Se borran."],
    ["¿Va una línea gruesa en el centro?", "No: ahí no tenemos ninguna arista.", "Solo el eje."],
  ]),
  ejercicio(4, "barra", [
    ["¿Por qué no un corte total?", "La barra es maciza: acabaríamos rayando casi todo.", "Basta un parcial."],
    ["¿Con qué línea va la rotura?", "La trazamos fina e irregular.", "A mano alzada."],
    ["¿Por qué el fondo acaba en punta?", "Dibujamos el cono de 120° en que termina la broca.", "Se dibuja."],
    ["¿Rayo fuera de la rotura?", "No: fuera del corte vemos la pieza por fuera.", "Solo dentro."],
  ]),
  ejercicio(5, "tres", [
    ["¿Cómo sé que necesito quebrar?", "Unimos los ejes en la planta y vemos que no quedan en una recta paralela.", "Dos planos."],
    ["¿Dónde pongo el salto?", "La llevamos a zona maciza, lejos de los agujeros.", "Así no corta medio agujero."],
    ["¿Por qué no se ve el salto?", "No la dibujamos: es un artificio del corte, no una arista.", "No se dibuja."],
    ["¿Cambio el rayado en el salto?", "No, seguimos en la misma pieza.", "Igual en todo."],
  ]),
  ejercicio(6, "tapa", [
    ["¿Por qué abajo no hay taladro?", "Con tres taladros a 120° no encontramos dos opuestos.", "Hay que girar."],
    ["¿De dónde salen los 60°?", "Lo medimos entre la vertical de abajo y el taladro.", "180 menos 120."],
    ["¿Por qué no proyecto sin girar?", "Daríamos a entender que el taladro está más cerca del eje.", "Se gira."],
    ["¿Y el perfil, se gira?", "No: dibujamos el perfil tal como es, con la traza.", "Solo gira el alzado."],
  ]),
  ejercicio(7, "pie", [
    ["¿Qué es cortar a lo largo?", "Ponemos el plano paralelo a la cara ancha del nervio.", "No se raya."],
    ["¿El agujero escalonado cambia algo?", "Vemos una arista donde cambia el diámetro.", "Dos diámetros."],
    ["¿Por qué dibujo esas aristas?", "Sin ellas confundiríamos el nervio con el cuerpo.", "Gruesas."],
    ["¿Y si lo rayara?", "Daríamos a entender que la pieza es maciza, y se considera error.", "En blanco."],
  ]),
  ejercicio(8, "arbol", [
    ["¿Por qué no corto el árbol entero?", "Las piezas macizas como los ejes las dibujamos enteras.", "Rotura local."],
    ["¿Basta con la rotura?", "Con ella sacamos el fondo, pero no el ancho.", "Falta la sección."],
    ["¿Cómo calculo el fondo?", "Restamos al radio del árbol la altura del fondo sobre el eje.", "18 - 13 = 5."],
    ["¿Qué inclinación lleva?", "Ponemos la misma en las dos vistas: es una pieza.", "45°."],
  ]),
  ejercicio(9, "corregir", [
    ["¿Por qué sobran las ocultas?", "En un corte las dibujamos solo si hacen falta.", "Aquí sobran."],
    ["¿Cómo detecto la arista que falta?", "Revisamos cada cambio de diámetro.", "Ahí va una línea."],
    ["¿Cómo reconozco un nervio?", "Es una pared delgada: la vemos estrecha en la planta y triangular en el alzado.", "No se raya."],
  ]),
];
