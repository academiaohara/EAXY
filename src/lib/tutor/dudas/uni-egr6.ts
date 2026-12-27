import { dudasExtra } from "@/components/lesson/notebook/uni-extra/ejercicios";
import { EJ_EGR } from "@/components/lesson/notebook/uni-extra/ej-egr";
import type { Doubt, DoubtStep, ExerciseDoubts } from "../doubts";

const COURSE = "Ingeniería; Expresión Gráfica";
/** [pregunta, explicación, conclusión] */
type D = [string, string, string];
const ejercicio = (index: number, slug: string, dudas: D[]): ExerciseDoubts => ({
  id: `uegr6-${slug}`, setId: "egr6-ejercicios", index, course: COURSE,
  sections: dudas.map(([question, say, result], k) => {
    const steps: DoubtStep[] = [{ say }];
    const doubt: Doubt = { id: `uegr6-${slug}-${k + 1}`, question, steps, result: { say: result } };
    return { at: k + 1, doubts: [doubt] };
  }),
});

export const DUDAS_UNI_EGR6: ExerciseDoubts[] = [
  ejercicio(0, "guia", [
    ["¿Por qué empiezo por los totales?", "Los ponemos primero para saber el tamaño del bloque y no olvidarlos.", "Uno por cada dirección."],
    ["¿Y la altura del resalte?", "Si ponemos 14 y 36, restando obtenemos 22: no hace falta escribirlo.", "Escribirlo cerraría la cadena."],
    ["¿El ancho del resalte es de forma o de situación?", "Con 36 decimos cuánto mide esa parte, así que es de forma.", "La situación viene después."],
    ["¿Por qué no pongo también el 24 de la derecha?", "Ya tenemos 80, 20 y 36: el hueco sale restando.", "Se deja un hueco sin acotar en cada cadena."],
  ]),
  ejercicio(1, "escuadra", [
    ["¿Qué medidas son las totales?", "Buscamos las más grandes en cada dirección: largo, alto y fondo.", "70, 50 y 40."],
    ["¿Por qué no acoto el hueco de la L?", "Acotamos los dos espesores; el hueco lo obtenemos restando de los totales.", "Se miden las paredes, que es lo que se fabrica."],
    ["¿Desde dónde mido el taladro?", "Tomamos la cara exterior de la pared como referencia y llegamos hasta el eje.", "Nunca hasta el borde del agujero."],
    ["¿Por qué Ø y no radio?", "Pedimos un agujero a la broca por su diámetro.", "Las circunferencias completas van por Ø."],
  ]),
  ejercicio(2, "tapa", [
    ["¿Por qué no pongo el largo del cuello?", "Con 30 y 12 ya lo calculamos restando.", "La cadena queda abierta por ahí."],
    ["Si en el alzado no se ven redondos, ¿cómo se sabe que lo son?", "Lo indicamos con el símbolo Ø delante de la cifra.", "El alzado basta para los diámetros."],
    ["¿Qué son esas tres cotas del agujero?", "Damos dos diámetros, la profundidad del mayor y nada más: el menor llega hasta el final.", "El resto del largo sale restando."],
    ["¿Por qué no acoto los seis taladros?", "Como son iguales, escribimos el número una vez y situamos sus centros con un solo diámetro.", "6 × Ø11 sobre Ø80."],
  ]),
  ejercicio(3, "taco", [
    ["¿El taco necesita dos vistas?", "Ponemos la planta para ver que el agujero es redondo; los símbolos los escribimos en el corte.", "Las cotas van en el alzado."],
    ["¿Por qué M16 y no Ø16?", "Con la M decimos que es una rosca métrica, no un agujero liso.", "Con Ø se taladraría y no se roscaría."],
    ["¿Hasta dónde llega la profundidad de rosca?", "Medimos desde la boca hasta la línea gruesa que marca su final.", "18 de rosca útil."],
    ["¿Por qué el agujero es más profundo que la rosca?", "Dejamos sitio para la salida del macho, que no rosca hasta el fondo.", "La punta de la broca no se cuenta."],
  ]),
  ejercicio(4, "brida", [
    ["¿Dónde pongo las alturas?", "Las ponemos en el corte, que es donde vemos la brida de perfil.", "34 y 12."],
    ["¿Por qué no en la planta los diámetros?", "En el corte vemos cilindro y agujero con línea gruesa y los leemos sin amontonar.", "Van encima del alzado."],
    ["¿Se acota cada taladro desde el centro?", "Como son simétricos, damos la distancia entre los dos ejes.", "El centro lo marca el eje de simetría."],
    ["¿Por qué una sola cota para los dos?", "Son iguales, así que escribimos 2 × Ø12 una vez.", "No se repiten cotas."],
    ["¿Cuándo uso R?", "Usamos radio en los arcos, que no dan la vuelta completa.", "Con 84 y R14 el largo total ya queda fijado."],
  ]),
  ejercicio(5, "soporte", [
    ["¿Qué es la base y qué la pared?", "Acotamos primero la base, que es la que apoya, con sus tres medidas.", "60, 50 y 12."],
    ["¿Por qué no acoto el ancho de la pared?", "Ese ancho coincide con el diámetro de la cabeza, que damos con su radio.", "Repetirlo sobra."],
    ["¿Por qué desde abajo y no desde la base de arriba?", "Medimos desde la cara de apoyo, que es la que fija la altura del eje en la máquina.", "50 hasta el centro."],
    ["¿La cabeza por R y el agujero por Ø?", "La cabeza es un arco abierto y le ponemos R; el agujero es un círculo completo y le ponemos Ø.", "R22 y Ø24."],
    ["¿Por qué en la planta?", "Allí vemos los taladros redondos y con línea vista; en las otras vistas solo salen a trazos.", "No acotamos sobre ocultas."],
  ]),
  ejercicio(6, "casquillo", [
    ["¿Cómo saco la escala?", "Dividimos la medida del dibujo entre la real y simplificamos.", "1:2."],
    ["A 1:2, ¿pongo 54 o 108?", "Escribimos siempre la medida real de la pieza.", "La escala no cambia las cotas."],
    ["¿Por qué multiplico por 2?", "A mitad de tamaño, recuperamos lo real doblando lo medido.", "38 pasa a 76."],
    ["¿No falta otra vista?", "Con el símbolo Ø ya sabemos que todo es redondo.", "Una vista cortada basta."],
  ]),
  ejercicio(7, "manivela", [
    ["¿Por qué esas dos vistas?", "Necesitamos ver los círculos y las alturas; cortando evitamos las ocultas.", "Planta y alzado A-A."],
    ["¿Cuál es la cota más importante?", "Empezamos por la distancia entre ejes, de la que depende el montaje.", "100 entre centros."],
    ["¿Por qué no R24?", "Los ojos son cilindros completos y los acotamos por diámetro.", "Ø48 y Ø24."],
    ["¿Por qué los agujeros en el corte?", "En el corte los vemos con línea gruesa y no los amontonamos con los ojos en la planta.", "Ø28 y Ø12."],
    ["¿Y los lados inclinados?", "Los trazamos tangentes a los dos ojos, así que no necesitamos acotarlos.", "Tampoco el largo total."],
  ]),
  ejercicio(8, "cuerpo", [
    ["¿Cómo sé qué corte hacer?", "Elegimos el plano que pasa por los ejes de los tres agujeros.", "Un corte total basta."],
    ["¿Dónde van los totales?", "Los repartimos entre planta y alzado, donde vemos cada dirección.", "90, 56 y 52, más la base."],
    ["¿Desde dónde se mide la profundidad?", "La medimos desde la cara de entrada, que es por donde empezamos a taladrar.", "18 desde arriba."],
    ["¿Por qué no sitúo el agujero central?", "Lo vemos en el cruce de los ejes de simetría y no le ponemos cota.", "Solo situamos los dos taladros."],
  ]),
  ...dudasExtra(EJ_EGR, "egr6-ejercicios", 9, "Ingeniería; Expresión Gráfica"),
];
