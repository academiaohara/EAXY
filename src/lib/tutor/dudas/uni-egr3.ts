import type { Doubt, DoubtStep, ExerciseDoubts } from "../doubts";

const COURSE = "Ingeniería; Expresión Gráfica";
const r = String.raw;
/** [pregunta, [frase, cuenta?][], conclusión] */
type D = [string, [string, string?][], string];
const ejercicio = (index: number, slug: string, dudas: D[]): ExerciseDoubts => ({
  id: `uegr3-${slug}`, setId: "egr3-ejercicios", index, course: COURSE,
  sections: dudas.map(([question, pasos, result], k) => {
    const steps = pasos.map(([say, tex]): DoubtStep => ({ say, ...(tex ? { tex } : {}) }));
    const doubt: Doubt = { id: `uegr3-${slug}-${k + 1}`, question, steps, result: { say: result } };
    return { at: k + 1, doubts: [doubt] };
  }),
});

export const DUDAS_UNI_EGR3: ExerciseDoubts[] = [
  ejercicio(0, "graduar", [
    ["¿Por qué el desnivel se dibuja en perpendicular?", [["Giramos el triángulo vertical hasta tumbarlo sobre el papel."], ["Conservamos así sus dos catetos.", r`d = 14 ; \quad \Delta c = 7`]], "Porque en la planta la altura no se ve: hay que abatirla."],
    ["¿Un 50 % no son 45 grados?", [["Con 45° subimos tanto como avanzamos.", r`\tan 45^\circ = 1 = 100\,\%`], ["Aquí subimos la mitad.", r`\tan\alpha = 0{,}5`]], "No: 45° es el 100 %."],
    ["¿De dónde sale el 2 del intervalo?", [["Nos preguntamos cuánta planta cuesta subir 1 m.", r`\dfrac{14}{7} = 2`]], "Es la pendiente puesta del revés."],
    ["¿Por qué no sumamos 5 a la cota de A?", [["Vemos que los 5 m son de planta, no de altura.", r`0{,}5 \cdot 5 = 2{,}5`]], "De altura solo ganamos 2,5 m."],
    ["¿No bastaba con medir AB en la planta?", [["En la planta medimos la sombra de la recta.", r`14 < 15{,}65`]], "La recta inclinada siempre es más larga que su proyección."],
  ]),
  ejercicio(1, "tres-puntos", [
    ["¿Por qué buscamos D en AC?", [["Unimos el punto más bajo con el más alto."], ["Así encontramos entre ellos la cota de B.", r`20 < 50 < 60`]], "Porque la cota 50 solo puede estar entre esos dos."],
    ["¿Qué tiene de especial BD?", [["Unimos dos puntos que tienen 50 m."]], "Es la dirección en la que no subimos ni bajamos."],
    ["¿Por qué no vale la distancia AB?", [["Si vamos hacia B no tomamos el camino más corto."], ["Medimos en perpendicular a la horizontal.", r`60 < 100`]], "La pendiente del plano es la del camino más empinado."],
    ["¿Por qué 20 m entre horizontales?", [["Dividimos el desnivel entre la pendiente.", r`\dfrac{10}{0{,}5} = 20`]], "Con un 50 % subimos 10 m cada 20 m de planta."],
    ["¿Cómo sabemos si sumar o restar?", [["Miramos a qué lado de la horizontal 50 cae P."], ["Vemos que está hacia C, ladera arriba.", r`50 + 1 = 51`]], "Sumamos porque P está más alto."],
  ]),
  ejercicio(2, "camino", [
    ["¿Y si me pidieran un 40 %?", [["Calculamos el radio que saldría.", r`r = \dfrac{1}{0{,}4} = 2{,}5 < 3`]], "El arco no llegaría a la horizontal: no habría solución."],
    ["¿Por qué se usa un arco?", [["Buscamos todos los puntos a 5 m de P en planta.", r`r = 5\ \text{m}`]], "Esos puntos forman una circunferencia."],
    ["¿Las dos soluciones valen?", [["Comprobamos que las dos suben 1 m en 5 m."]], "Sí: elegimos la que convenga a la obra."],
    ["¿Por qué basta con prolongar?", [["Ganamos un metro cada 5 m, siempre igual.", r`3 \cdot 5 = 15`]], "Una recta tiene la misma pendiente en todo su recorrido."],
    ["¿Qué diferencia hay entre 15 y 15,30?", [["Medimos 15 m en planta y subimos 3 m.", r`\sqrt{225 + 9} \approx 15{,}30`]], "15 es la planta y 15,30 la recta de verdad."],
  ]),
  ejercicio(3, "cota", [
    ["¿Por qué una circunferencia en B?", [["Sabemos a qué distancia pasa la horizontal 6, pero no en qué dirección.", r`r = 5\ \text{m}`]], "Todas las direcciones posibles a 5 m son tangentes a ese círculo."],
    ["¿Por qué tangente y no secante?", [["Si la recta cortara el círculo, mediríamos menos de 5 m desde B."]], "La distancia de 5 m se mide en perpendicular: eso es la tangencia."],
    ["¿Cómo descartamos la otra tangente?", [["Con la otra, veríamos D del mismo lado que B."], ["Tendríamos una cota mayor que 6."]], "No cumple que D sea el más bajo."],
    ["¿Por qué restamos?", [["Bajamos ladera abajo desde la cota 6.", r`0{,}8 \cdot 4 = 3{,}2`]], "D está por debajo de la horizontal de C."],
    ["¿Para qué las demás horizontales?", [["Representamos el plano entero, no solo un punto."]], "En el examen piden el plano dibujado y graduado."],
  ]),
  ejercicio(4, "cuatro-aguas", [
    ["¿Por qué salen a 45°?", [["Avanzamos lo mismo desde los dos aleros para subir lo mismo."]], "Con igual pendiente, la limatesa es la bisectriz."],
    ["¿Por qué se usa 5 y no 10?", [["Repartimos la anchura entre dos faldones iguales.", r`\dfrac{10}{2} = 5`]], "Cada faldón cubre la mitad."],
    ["¿Por qué hay tres cuadrados?", [["Recorremos dos direcciones en planta y una en altura.", r`25 + 25 + 14{,}06 = 64{,}06`]], "Es la diagonal de una caja."],
    ["¿Cambia el alero al abatir?", [["Giramos el faldón alrededor de él."]], "No: es la charnela y se queda en su sitio."],
    ["¿Puedo comprobar la superficie?", [["Dividimos la planta entre el coseno.", r`\dfrac{160}{0{,}8} = 200`]], "Sale lo mismo: 200 m²."],
  ]),
  ejercicio(5, "medianera", [
    ["¿La medianera no tiene faldón?", [["No podemos verter agua sobre el vecino."]], "Los faldones largos llegan hasta esa pared."],
    ["¿Por qué todas a cota 1?", [["Solo podemos cortar horizontales de la misma cota."]], "Dos faldones se encuentran donde tienen igual altura."],
    ["¿Por qué no es la bisectriz?", [["Avanzamos 2 m por un lado y 1 m por el otro."]], "Con pendientes distintas la lima se inclina hacia el faldón más empinado."],
    ["¿Por qué llega la cumbrera a la pared?", [["No tenemos ningún faldón que la corte por la izquierda."]], "Termina en la medianera, a cota 2,5."],
    ["¿De dónde salen 2,5 y 5?", [["Medimos en planta lo que recorre la lima.", r`14 - 11{,}5 = 2{,}5 ; \quad \dfrac{10}{2} = 5`]], "Son los dos lados del triángulo en planta."],
  ]),
  ejercicio(6, "patio", [
    ["¿Qué pendiente son 45°?", [["Calculamos su tangente.", r`\tan 45^\circ = 1`]], "Subimos 1 m por cada metro."],
    ["¿Por qué no está en el centro de la crujía?", [["Igualamos cotas, no distancias.", r`1{,}25 \cdot 3 = 1 \cdot 3{,}75`]], "El faldón más empinado llega antes a la altura común."],
    ["¿Por qué hay dos cumbreras distintas?", [["Comparamos las anchuras 6,75 y 9."]], "A más anchura, más altura."],
    ["¿Qué línea une 3,75 con 5?", [["Cortamos el faldón de la fachada larga con el faldón lateral del patio."]], "Una limatesa inclinada."],
    ["¿Se abaten también las limas?", [["Movemos cada vértice y después los unimos."]], "Sí: el faldón entero gira alrededor del alero."],
  ]),
  ejercicio(7, "recta", [
    ["¿Por qué son distintos los intervalos?", [["Dividimos la misma equidistancia entre pendientes distintas."]], "El terraplén es más tendido y ocupa más."],
    ["¿Por qué se suman 5 m?", [["Medimos desde el eje y la calzada tiene 5 m a cada lado."]], "El talud empieza en el borde, no en el eje."],
    ["¿Por qué salen a los dos lados?", [["Comparamos el terreno con los dos bordes: hacia la curva 410, los dos quedan por encima de él."]], "Hay terraplén a los dos lados hasta el punto de paso; después, desmonte a los dos."],
    ["¿Y la horizontal 425 con la curva 415?", [["Tendríamos dos alturas distintas en ese punto."]], "No se tocan: solo valen cortes de la misma cota."],
    ["¿Cómo sé dónde empieza cada línea?", [["Buscamos dónde el terreno tiene la cota de la calzada.", r`c = 420`]], "En los puntos de paso de los bordes."],
    ["¿Qué pongo en vertical en el perfil?", [["Llevamos la cota de cada curva que cruza el eje."]], "La altura; en horizontal, la distancia recorrida."],
  ]),
  ejercicio(8, "curva", [
    ["¿Cambia el intervalo en la curva?", [["Medimos el intervalo en la dirección del radio."]], "No: depende solo de la pendiente."],
    ["¿Por qué 45 y 35?", [["Sumamos y restamos media calzada.", r`40 \pm 5`]], "El eje va por el centro de la carretera."],
    ["¿Por qué crecen los radios fuera?", [["Nos alejamos del borde hacia fuera al subir."]], "El talud exterior se abre."],
    ["¿Y si dentro el radio saliera negativo?", [["Veríamos que todos los taludes llegan antes a O."]], "Ya no habría más horizontales que trazar."],
    ["¿Cómo dibujo el pie del talud?", [["Unimos los cortes con una línea suave."]], "Curva a curva, sin saltarte ninguna cota."],
  ]),
];
