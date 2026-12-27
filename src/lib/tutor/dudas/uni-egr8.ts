import type { Doubt, DoubtStep, ExerciseDoubts } from "../doubts";

const COURSE = "Ingeniería; Expresión Gráfica";
/** [pregunta, explicación, conclusión] */
type D = [string, string, string];
const ejercicio = (index: number, slug: string, dudas: D[]): ExerciseDoubts => ({
  id: `uegr8-${slug}`, setId: "egr8-ejercicios", index, course: COURSE,
  sections: dudas.map(([question, say, result], k) => {
    const steps: DoubtStep[] = [{ say }];
    const doubt: Doubt = { id: `uegr8-${slug}-${k + 1}`, question, steps, result: { say: result } };
    return { at: k + 1, doubts: [doubt] };
  }),
});

export const DUDAS_UNI_EGR8: ExerciseDoubts[] = [
  ejercicio(0, "taco", [
    ["¿Por qué el agujero es arista gruesa en la planta?", "Allí miramos por la boca y la circunferencia es un borde visible.", "Va en Aristas."],
    ["¿Cuánto sobresale un eje?", "Los sacamos unos pocos milímetros fuera del contorno.", "Lo justo para que se vea que es un eje."],
    ["¿Por qué no veo los trazos?", "Puede que tengamos la escala del tipo de línea demasiado grande o pequeña: la ajustamos con ESCALATL.", "La capa sigue siendo Ocultas."],
    ["¿Puedo acotar el agujero en el alzado?", "No nos conviene: allí está en línea oculta.", "El diámetro va en la planta."],
  ]),
  ejercicio(1, "brida", [
    ["¿De dónde sale el 55?", "Tenemos los centros de las orejas a 110 y simétricos.", "110 ÷ 2 = 55."],
    ["¿Por qué dibujo círculos enteros si sobra parte?", "Ganamos exactitud si recortamos después, sin calcular dónde empieza cada arco.", "RECORTA lo resuelve al final."],
    ["¿Radio o diámetro?", "Leemos la cifra con R como radio y con Ø como diámetro.", "Ø36 es radio 18."],
    ["La línea no me sale tangente", "Pedimos la referencia Tangente con «tan» antes de pulsar cada circunferencia.", "Se pulsa cerca de donde va a tocar."],
    ["¿Qué eje uso en la simetría?", "Elegimos dos puntos cualesquiera del eje de la pieza.", "Primero el horizontal y luego el vertical."],
    ["¿Qué trozo pulso al recortar?", "Pulsamos el que queremos quitar.", "El arco que queda dentro del contorno."],
  ]),
  ejercicio(2, "placa", [
    ["¿Qué significa @130,84?", "Avanzamos 130 a la derecha y 84 hacia arriba desde el punto anterior.", "Coordenada relativa."],
    ["¿El empalme cambia el tamaño total?", "No: con esto solo redondeamos las esquinas.", "Sigue midiendo 130 × 84."],
    ["¿Por qué los centros están a 106 y 60?", "Colocamos cada centro a 12 de los dos bordes.", "130 − 24 = 106 y 84 − 24 = 60."],
    ["¿Puedo usar COPIA?", "Sí, pero con la simetría evitamos teclear distancias.", "Las dos dan el mismo resultado."],
    ["¿Cómo encuentro el centro?", "Usamos el rastreo de referencias desde dos puntos medios.", "Queda en (65, 42)."],
  ]),
  ejercicio(3, "casquillo", [
    ["¿Por qué empiezo por el eje?", "Medimos todos los radios desde él.", "Sin eje no hay simetría."],
    ["¿Por qué dibujo radios y acoto diámetros?", "Para construir subimos la mitad del diámetro; en el plano damos el diámetro.", "90 ÷ 2 = 45."],
    ["¿La simetría copia también el eje?", "No necesitamos seleccionarlo: solo el perfil.", "El eje queda como estaba."],
    ["¿Qué líneas cruzan el hueco?", "Son los bordes circulares que vemos detrás del plano de corte.", "En x = 0, 9 y 38."],
    ["¿Las dos mitades se rayan distinto?", "No: es la misma pieza y mantenemos patrón e inclinación.", "Mismo sombreado."],
  ]),
  ejercicio(4, "pletina", [
    ["¿Por qué resto 60 al alto?", "Reservamos 10 de margen arriba, 10 abajo y 40 de cajetín.", "Quedan 237."],
    ["¿Y si girase la hoja?", "Seguimos el enunciado, que pide A4 vertical.", "Se mantiene 1:2."],
    ["¿Qué significa 1/2xp?", "Tomamos la mitad respecto de las unidades del papel.", "Es la escala 1:2."],
    ["¿Por qué la cota dice 280 si mide 140?", "Con la cota asociada medimos la pieza en Modelo.", "Se acota la medida real."],
    ["¿Dónde escribo la escala?", "La escribimos en su casilla del cajetín.", "Debe coincidir con la ventana."],
  ]),
  ejercicio(5, "examen", [
    ["¿Por qué guardo al principio?", "Así, si algo falla, no lo perdemos todo.", "Y así el nombre ya es correcto."],
    ["¿Se acota el cajetín?", "No: seguimos el enunciado, que dice que no se consignen sus cotas.", "Solo se dibuja."],
    ["¿Por qué la planta va debajo?", "En el sistema europeo colocamos la planta bajo el alzado.", "Alineadas en vertical."],
    ["¿Por qué no 2:1, que se ve más?", "No lo ponemos así: no cabe en el ancho útil.", "La mayor que cabe es 1:1."],
    ["¿Repito Ø12 en los dos taladros?", "No: la ponemos una vez con el número de agujeros.", "2 × Ø12."],
    ["¿Qué reviso en el PDF?", "Revisamos líneas, cotas y escala, y que no salgan marcos ni rejilla.", "Luego se suben los dos archivos."],
  ]),
];
