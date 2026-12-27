import { dudasExtra } from "@/components/lesson/notebook/uni-extra/ejercicios";
import { EJ_EGR } from "@/components/lesson/notebook/uni-extra/ej-egr";
import type { Doubt, DoubtStep, ExerciseDoubts } from "../doubts";

const COURSE = "Ingeniería; Expresión Gráfica";
const r = String.raw;
/** [pregunta, [frase, cuenta?][], conclusión] */
type D = [string, [string, string?][], string];
const ejercicio = (index: number, slug: string, dudas: D[]): ExerciseDoubts => ({
  id: `uegr4-${slug}`, setId: "egr4-ejercicios", index, course: COURSE,
  sections: dudas.map(([question, pasos, result], k) => {
    const steps = pasos.map(([say, tex]): DoubtStep => ({ say, ...(tex ? { tex } : {}) }));
    const doubt: Doubt = { id: `uegr4-${slug}-${k + 1}`, question, steps, result: { say: result } };
    return { at: k + 1, doubts: [doubt] };
  }),
});

export const DUDAS_UNI_EGR4: ExerciseDoubts[] = [
  ejercicio(0, "soporte", [
    ["¿Por qué ese es el alzado?", [["Buscamos la vista con más forma."], ["De frente vemos a la vez la base y la pared inclinada."]], "Si miráramos de lado, la inclinación no se apreciaría."],
    ["¿Por qué la planta va debajo si se mira desde arriba?", [["En primer diedro proyectamos la pieza sobre el plano que tiene detrás."], ["Si miramos desde arriba, ese plano está debajo de ella."]], "Cada vista cae al lado contrario de donde nos ponemos."],
    ["¿Por qué la pared sale a la izquierda en el perfil?", [["Miramos desde la izquierda: el frente nos queda a la derecha."], ["La pared está al fondo, así que la vemos a la izquierda."]], "En el perfil izquierdo, el frente de la pieza mira hacia fuera del alzado."],
    ["¿Dónde dibujamos las ocultas del agujero?", [["Las dibujamos donde miramos el agujero de costado."], ["Separamos las dos líneas un diámetro.", r`d = 16`]], "En alzado y perfil, dos trazos y un eje; en planta, el círculo con sus dos ejes."],
  ]),
  ejercicio(1, "munon", [
    ["¿Por dónde empezamos?", [["Separamos la pieza en volúmenes simples."], ["Dejamos los huecos para el final."]], "Así no olvidamos ninguno al pasar de una vista a otra."],
    ["¿Por qué de alzado la vista de los círculos?", [["Buscamos la que define más: ahí vemos los dos diámetros y los dos trapecios."]], "En las otras vistas el cilindro es un simple rectángulo."],
    ["¿La pared se ve entera en planta?", [["Tenemos el cilindro encima, que la tapa en parte."], ["Dibujamos a trazos lo que queda debajo."]], "Solo se ve lo que sobresale del cilindro."],
    ["¿De dónde sale 63?", [["Sumamos al eje el radio del cilindro.", r`45 + 18 = 63`]], "Es la altura total de la pieza."],
    ["¿El agujero se ve en alguna vista?", [["Lo vemos como círculo en el alzado."], ["En planta y perfil lo tapa el material: lo dibujamos a trazos."]], "Dos líneas ocultas y un eje en cada una de esas dos vistas."],
  ]),
  ejercicio(2, "ventana", [
    ["¿Qué son macizos y qué huecos?", [["Sumamos base, pared y taco."], ["Quitamos la ventana y el agujero."]], "Tres que suman y dos que quitan."],
    ["¿Por qué la ventana va a trazos en el alzado?", [["Miramos de frente y delante está la pared."], ["Vemos que la ventana atraviesa de izquierda a derecha, no hacia el fondo."]], "Vemos su techo y su suelo como líneas ocultas."],
    ["¿Qué líneas da la pared en planta?", [["Vemos las dos aristas de su coronación, separadas 12."], ["Sumamos el borde de abajo de la cara inclinada, que cierra el contorno."]], "La cara inclinada se ve como un rectángulo de 18 de ancho."],
    ["¿La ventana se ve rectangular aunque la cara esté inclinada?", [["Miramos en horizontal, no perpendicular a la cara."], ["Proyectamos su altura, no la longitud sobre la pendiente.", r`h = 15`]], "Sí: se ve un rectángulo de 20 por 15."],
    ["¿Hace falta el eje del agujero en las tres?", [["Ponemos ejes en toda forma redonda."]], "En planta, dos cruzados; en las otras, uno vertical."],
  ]),
  ejercicio(3, "perfil", [
    ["¿De dónde saco las alturas?", [["Las leemos en el alzado, que tiene las mismas que el perfil."]], "Pasamos cada una con una horizontal."],
    ["¿Por qué el frente queda a la derecha?", [["Miramos desde la izquierda."], ["Así, la parte delantera de la pieza nos queda a la derecha."]], "La recta a 45° lo hace sola si la trazamos bajando hacia la derecha."],
    ["¿Cómo sé qué puntos unir?", [["Seguimos en planta el orden de delante hacia atrás."], ["Unimos cada fondo con su altura.", r`(0, \; 12), \; (15, \; 12), \; (35, \; 25), \; (35, \; 45)`]], "Salen el escalón, la rampa y la subida."],
    ["¿Por qué el suelo de la ranura es oculto?", [["A los lados de la ranura nos queda material."], ["Si miramos desde la izquierda, ese material la tapa."]], "Se dibuja a trazos desde donde empieza la parte alta."],
  ]),
  ejercicio(4, "isometrica", [
    ["¿Cómo elijo hacia dónde mirar?", [["Buscamos que la cara con el agujero y el chaflán quede a la vista."]], "Miramos desde delante, a la izquierda y arriba."],
    ["¿Puedo medir en cualquier dirección?", [["Solo medimos en paralelo a los tres ejes."]], "Una línea inclinada se dibuja uniendo sus extremos."],
    ["¿Por qué no llevo el ángulo del chaflán?", [["En isométrica vemos los ángulos deformados."], ["Marcamos 18 en horizontal y 12 en vertical y unimos."]], "El ángulo dibujado no es el real."],
    ["¿De dónde salen 1,22 y 0,71?", [["Los obtenemos al no aplicar la reducción isométrica."], ["Multiplicamos el diámetro por cada factor.", r`D \approx 1{,}22 \, d`]], "Valen para cualquier círculo en isométrica sin reducción."],
    ["¿Por qué se ve parte de la elipse de atrás?", [["Comparamos: la elipse de atrás se desplaza 12, menos que el eje menor, 14,2."], ["Por eso vemos que las dos elipses se solapan y asoma un arco."]], "Dibujamos solo el arco que queda dentro de la elipse de delante."],
  ]),
  ejercicio(5, "caballera", [
    ["¿Por qué esa cara de frente?", [["Así dibujamos el círculo con compás."]], "En otra cara sería una elipse, mucho más lenta."],
    ["¿Qué medidas reducimos?", [["Reducimos solo las que van sobre el eje de fondos."], ["Dejamos anchos y alturas como están.", r`0{,}6 \cdot 45 = 27`]], "Solo los fondos."],
    ["¿Por qué la pared empieza en 19,8?", [["Situamos su cara delantera a 33 del frente."], ["Reducimos también esa distancia.", r`0{,}6 \cdot 33 = 19{,}8`]], "Toda medida de fondo se reduce, también las de posición."],
    ["¿El diámetro también se multiplica por 0,6?", [["El círculo está en un plano frontal y no lo reducimos."]], "Se dibuja de 20."],
    ["¿Hacia dónde muevo el segundo centro?", [["Lo movemos hacia el fondo: arriba y a la derecha."], ["Avanzamos 7,2 sobre el eje inclinado."]], "El eje sale hacia abajo a la izquierda; el fondo, al contrario."],
  ]),
  ejercicio(6, "escala", [
    ["¿Qué va arriba en la división?", [["Ponemos arriba el dibujo y abajo la realidad."]], "Si sale menor que 1, es una reducción."],
    ["¿Se puede dejar 1:3?", [["Si la lámina ya está así, la indicamos tal cual."]], "Para leer medidas es correcta, aunque no sea normalizada."],
    ["¿Por qué no 1:5?", [["A 1:5 la tendríamos de solo 48 mm.", r`240 : 5 = 48`]], "Elegimos la mayor normalizada que quepa."],
  ]),
  ejercicio(7, "biela", [
    ["¿Qué cota uso?", [["Usamos la que va de eje a eje."]], "Medimos justo entre los dos ejes, no entre los contornos."],
    ["¿Por qué no hace falta el perfil?", [["Comprobamos que todo queda definido con dos vistas."], ["Con el símbolo de diámetro sabemos que algo es redondo."]], "Una vista que no añade información sobra."],
    ["¿De dónde sale 193?", [["Sumamos el radio del cubo pequeño, la distancia y el radio del grande.", r`18 + 140 + 35`]], "Es el largo total."],
    ["¿Las cotas cambian al dibujar a 1:2?", [["Escribimos siempre la medida real."]], "Entre ejes seguirá poniendo 140."],
  ]),
  ...dudasExtra(EJ_EGR, "egr4-ejercicios", 8, "Ingeniería; Expresión Gráfica"),
];
