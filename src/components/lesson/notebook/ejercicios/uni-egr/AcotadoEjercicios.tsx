"use client";

import { ExerciseNotebook, type ExerciseFigure, type ExerciseSpec, type ExerciseStep } from "../ExerciseSheet";
import { LAMINAS } from "./AcotadoFiguras";

const r = String.raw;
/** El paso k (desde 1) añade su trazado a la lámina. */
const pasos = (lista: [string, string, string?][]): ExerciseStep[] => lista.map(([tex, say, part], k) => ({ tex, say, fig: { from: k }, ...(part ? { part } : {}) }));

export const EXERCISES: ExerciseSpec[] = [
  {
    title: "Graduar una recta", level: "basico", lesson: 1, kind: "Recta: pendiente e intervalo",
    statement: "La recta AB va de A, con cota 12 m, a B, con cota 19 m. Entre ellos hay 14 m en planta. Halla: a) la pendiente y el ángulo con el horizontal; b) el intervalo y la cota del punto P, a 5 m de A en planta; c) la longitud real de AB.",
    datos: true,
    steps: pasos([
      [r`\Delta c = c_B - c_A = 19 - 12 = 7\ \text{m}`, "Sacamos el desnivel y lo llevamos en perpendicular a la planta, desde B.", "a) Pendiente"],
      [r`p = \dfrac{\Delta c}{d} = \dfrac{7}{14} = 0{,}5 = 50\,\% ; \quad \tan\alpha = p \Rightarrow \alpha \approx 26{,}57^\circ`, "Abatida, la recta forma con la planta su ángulo real."],
      [r`i = \dfrac{1}{p} = \dfrac{1}{0{,}5} = 2\ \text{m}`, "Cada 2 m de planta la recta sube 1 m: marcamos las cotas enteras.", "b) Intervalo y cota"],
      [r`c_P = c_A + p \cdot d_P = 12 + 0{,}5 \cdot 5 = 14{,}5\ \text{m}`, "P sube desde A en proporción a lo que avanza en planta."],
      [r`L = \sqrt{d^2 + \Delta c^2} = \sqrt{14^2 + 7^2} \approx 15{,}65\ \text{m}`, "La recta abatida es la hipotenusa del triángulo.", "c) Longitud real"],
    ]),
    answer: "50 %; 26,57°; i = 2 m; cota de P 14,5 m; 15,65 m",
    answerTex: r`p = 50\,\% ; \quad \alpha \approx 26{,}57^\circ ; \quad i = 2\ \text{m} ; \quad c_P = 14{,}5\ \text{m} ; \quad L \approx 15{,}65\ \text{m}`,
  },
  {
    title: "Terreno plano por tres puntos", level: "medio", lesson: 2, kind: "Plano: horizontales y máxima pendiente",
    statement: "Un terreno plano pasa por A (cota 20 m), B (cota 50 m) y C (cota 60 m). En planta AB mide 100 m, AC mide 80,62 m y A queda a 60 m de la horizontal que pasa por B. Representa el plano, halla su pendiente, el intervalo para curvas cada 10 m y la cota del punto P, que está ladera arriba de la horizontal de B, a 2 m de ella medidos en planta y en perpendicular.",
    datos: true,
    steps: pasos([
      [r`AD = AC \cdot \dfrac{c_B - c_A}{c_C - c_A} = 80{,}62 \cdot \dfrac{30}{40} \approx 60{,}47\ \text{m}`, "Buscamos en AC el punto D que tiene la misma cota que B."],
      [r`c_D = c_B = 50\ \text{m}`, "La recta BD une dos puntos de igual cota: es una horizontal del plano."],
      [r`p = \dfrac{c_B - c_A}{d_A} = \dfrac{50 - 20}{60} = 0{,}5 = 50\,\%`, "La distancia de A a esa horizontal se mide en perpendicular: es la máxima pendiente."],
      [r`i_{10} = \dfrac{10}{p} = \dfrac{10}{0{,}5} = 20\ \text{m}`, "Trazamos las demás horizontales paralelas, cada 20 m de planta."],
      [r`c_P = c_B + p \cdot d = 50 + 0{,}5 \cdot 2 = 51\ \text{m}`, "P está ladera arriba de la horizontal 50."],
    ]),
    answer: "pendiente 50 %; intervalo 20 m; cota de P 51 m",
  },
  {
    title: "Camino con una pendiente dada", level: "medio", lesson: 3, kind: "Recta de pendiente dada en un plano",
    statement: "En un plano, las horizontales de cada metro de cota están separadas 3 m en planta. Desde P, de cota 4 m, traza una recta del 20 % contenida en el plano que suba hasta la cota 7 m y halla su longitud real.",
    datos: true,
    steps: pasos([
      [r`p_{\text{plano}} = \dfrac{1}{3} \approx 33{,}3\,\% \ge 20\,\%`, "Antes de dibujar comprobamos que el plano admite esa pendiente."],
      [r`r = \dfrac{\Delta c}{p} = \dfrac{1}{0{,}2} = 5\ \text{m}`, "Con centro en P trazamos un arco: es la planta que hace falta para subir 1 m."],
      [r`x = \sqrt{r^2 - i^2} = \sqrt{5^2 - 3^2} = 4\ \text{m}`, "El arco corta a la horizontal 5 en dos puntos, a 4 m a cada lado del pie de la perpendicular."],
      [r`d = r \cdot (c_F - c_P) = 5 \cdot (7 - 4) = 15\ \text{m}`, "Prolongamos PQ hasta la horizontal 7."],
      [r`L = \sqrt{d^2 + \Delta c^2} = \sqrt{15^2 + 3^2} \approx 15{,}30\ \text{m}`, "La longitud real suma el desnivel de 3 m."],
    ]),
    answer: "15,30 m; hay otra solución simétrica hacia el otro lado",
    answerTex: r`L \approx 15{,}30\ \text{m} ; \quad d = 15\ \text{m}`,
  },
  {
    title: "La cota que falta", level: "reto", lesson: 3, kind: "Recta de pendiente dada en un plano",
    statement: "B tiene cota 10 m y C cota 6 m, a 10 m en planta. El plano BCD tiene una pendiente del 80 % y D está más bajo que B y que C. Representa el plano y halla la cota de D, sabiendo que en la lámina D queda a 4 m de la horizontal que pasa por C.",
    datos: true,
    steps: pasos([
      [r`r = \dfrac{c_B - c_C}{p} = \dfrac{10 - 6}{0{,}8} = 5\ \text{m}`, "La horizontal de cota 6 tiene que quedar a 5 m de B: dibujamos esa circunferencia."],
      [r`\sin\theta = \dfrac{r}{BC} = \dfrac{5}{10} \Rightarrow \theta = 30^\circ`, "Desde C trazamos la tangente. Hay dos posibles horizontales."],
      [r`c_D < c_C = 6\ \text{m}`, "D es más bajo: tiene que quedar al otro lado de la horizontal que B. Solo vale una tangente."],
      [r`c_D = c_C - p \cdot d_D = 6 - 0{,}8 \cdot 4 = 2{,}8\ \text{m}`, "Medimos en perpendicular a la horizontal y bajamos desde la cota 6."],
      [r`i = \dfrac{1}{p} = \dfrac{1}{0{,}8} = 1{,}25\ \text{m}`, "Completamos el plano con una horizontal por cada metro de cota."],
    ]),
    answer: "cota de D: 2,8 m",
  },
  {
    title: "Cubierta a cuatro aguas", level: "basico", lesson: 4, kind: "Cubiertas",
    statement: "Una planta rectangular de 16 m por 10 m, con los aleros a cota 0, se cubre con cuatro faldones de pendiente 0,75. Dibuja la cubierta y halla la cota y la longitud de la cumbrera, la longitud real de una limatesa, la verdadera forma de un faldón largo y la superficie total.",
    datos: true,
    steps: pasos([
      [r`l_{\text{cumbrera}} = 16 - 10 = 6\ \text{m}`, "Con pendientes iguales las limatesas son bisectrices: salen a 45° y dan la cumbrera."],
      [r`c = p \cdot \dfrac{a}{2} = 0{,}75 \cdot 5 = 3{,}75\ \text{m}`, "La cumbrera está a media anchura de los aleros largos."],
      [r`L = \sqrt{5^2 + 5^2 + 3{,}75^2} \approx 8{,}00\ \text{m}`, "La limatesa avanza 5 m en cada dirección y sube 3,75 m."],
      [r`h = \sqrt{5^2 + 3{,}75^2} = 6{,}25\ \text{m}`, "Abatimos el faldón largo sobre su alero: la cumbrera se aleja su distancia real."],
      [r`S = 2 \cdot \dfrac{16 + 6}{2} \cdot 6{,}25 + 2 \cdot \dfrac{10 \cdot 6{,}25}{2} = 200\ \text{m}^2`, "Sumamos dos trapecios y dos triángulos."],
    ]),
    answer: "cumbrera: 6 m a cota 3,75 m; limatesa 8,00 m; 200 m²",
    answerTex: r`c = 3{,}75\ \text{m} ; \quad l = 6\ \text{m} ; \quad L \approx 8{,}00\ \text{m} ; \quad S = 200\ \text{m}^2`,
  },
  {
    title: "Medianera y dos pendientes", level: "medio", lesson: 4, kind: "Cubiertas",
    statement: "Planta de 14 m por 10 m con una pared medianera en el lado izquierdo de 10 m. Todos los aleros están a cota 0; los dos largos tienen pendiente 0,5 y el de la derecha, 1. Dibuja la cubierta, acota sus nudos y halla la longitud real de una limatesa.",
    datos: true,
    steps: pasos([
      [r`i_1 = \dfrac{1}{0{,}5} = 2\ \text{m} ; \quad i_2 = \dfrac{1}{1} = 1\ \text{m}`, "Calculamos cuánto avanza en planta cada faldón por metro de altura. La medianera no lleva faldón."],
      [r`d_1 = i_1 = 2\ \text{m} ; \quad d_2 = i_2 = 1\ \text{m}`, "Trazamos la horizontal de cota 1 de cada faldón."],
      [r`\tan\beta = \dfrac{i_1}{i_2} = 2 \Rightarrow \beta \approx 63{,}43^\circ`, "La limatesa pasa por la esquina y por el cruce de las horizontales. Con el alero largo no forma 45°."],
      [r`c = 0{,}5 \cdot 5 = 2{,}5\ \text{m} ; \quad x = 14 - c \cdot i_2 = 11{,}5\ \text{m}`, "La cumbrera sale de la medianera y termina donde llegan las limatesas."],
      [r`L = \sqrt{2{,}5^2 + 5^2 + 2{,}5^2} \approx 6{,}12\ \text{m}`, "La limatesa avanza 2,5 m y 5 m en planta y sube 2,5 m."],
    ]),
    answer: "nudos a cota 2,5 m; cumbrera de 11,5 m; limatesa de 6,12 m",
    answerTex: r`c = 2{,}5\ \text{m} ; \quad x = 11{,}5\ \text{m} ; \quad L \approx 6{,}12\ \text{m}`,
  },
  {
    title: "Patio con dos pendientes", level: "reto", lesson: 5, kind: "Cubiertas con patio",
    statement: "Un edificio de 30 m por 22 m tiene un patio de 12 m por 8,5 m en el centro, con 9 m hasta las fachadas laterales y 6,75 m hasta las otras dos. Todos los aleros están a cota 0. Los faldones de fachada tienen pendiente 1,25 y los del patio 45°. Resuelve la cubierta y halla la verdadera forma del faldón de una fachada larga.",
    datos: true,
    steps: pasos([
      [r`i_e = \dfrac{1}{1{,}25} = 0{,}8\ \text{m} ; \quad i_p = \dfrac{1}{\tan 45^\circ} = 1\ \text{m}`, "Sacamos los dos intervalos."],
      [r`1{,}25\,a = 1 \cdot (6{,}75 - a) \Rightarrow a = 3\ \text{m} ; \quad c = 3{,}75\ \text{m}`, "En las crujías largas la cumbrera está donde los dos faldones tienen la misma cota."],
      [r`1{,}25\,a = 1 \cdot (9 - a) \Rightarrow a = 4\ \text{m} ; \quad c = 5\ \text{m}`, "Las crujías laterales son más anchas y su cumbrera sube más."],
      [r`(5{,}25 ; 3) \to c = 3{,}75 ; \quad (4 ; 4) \to c = 5`, "Unimos las esquinas: a 45° la limatesa de fuera y la limahoya del patio. Cada esquina deja dos nudos."],
      [r`D_1 = \sqrt{3^2 + 3{,}75^2} \approx 4{,}80\ \text{m} ; \quad D_2 = \sqrt{4^2 + 5^2} \approx 6{,}40\ \text{m}`, "Abatimos el faldón: cada punto se separa del alero su distancia real. La cumbrera queda a D₁ y los dos nudos de cota 5, a D₂."],
    ]),
    answer: "cumbreras a 3,75 m y 5 m; en el faldón abatido, la cumbrera a 4,80 m del alero y los nudos de cota 5 a 6,40 m",
    answerTex: r`c_1 = 3{,}75\ \text{m} ; \quad c_2 = 5\ \text{m} ; \quad D_1 \approx 4{,}80\ \text{m} ; \quad D_2 \approx 6{,}40\ \text{m}`,
  },
  {
    title: "Desmonte y terraplén en tramo recto", level: "medio", lesson: 6, kind: "Carreteras",
    statement: "Por un terreno con curvas de nivel cada 5 m pasa una carretera recta y horizontal de 10 m de ancho, a cota 420 m. El desmonte tiene pendiente 1 y el terraplén 2/3. Dibuja los taludes y el perfil del terreno y de la rasante por el eje.",
    datos: true,
    steps: pasos([
      [r`i_d = \dfrac{e}{p_d} = \dfrac{5}{1} = 5\ \text{m} ; \quad i_t = \dfrac{5}{2/3} = 7{,}5\ \text{m}`, "Calculamos cada cuánto va una horizontal de talud."],
      [r`5 + 5 = 10\ \text{m} ; \quad 5 + 10 = 15\ \text{m}`, "Desmonte: horizontales 425 y 430 a los dos lados, contadas desde el eje, donde el terreno pasa de 420."],
      [r`5 + 7{,}5 = 12{,}5\ \text{m} ; \quad 5 + 15 = 20\ \text{m}`, "Terraplén: horizontales 415 y 410, también a los dos lados, donde el terreno no llega a 420."],
      [r`c_{\text{talud}} = c_{\text{terreno}}`, "Marcamos cada horizontal donde corta a la curva de su cota, y la curva 420 en los bordes."],
      [r`c_{\text{terreno}} > 420 \Rightarrow \text{desmonte} ; \quad c_{\text{terreno}} < 420 \Rightarrow \text{terraplén}`, "Unimos los puntos de cada lado, empezando en el punto de paso."],
      [r`h = c_{\text{terreno}} - 420`, "Dibujamos el perfil: cada cruce del eje con una curva, a su distancia y a su altura."],
    ]),
    answer: "horizontales a 5 y 10 m del borde en desmonte, y a 7,5 y 15 m en terraplén",
  },
  {
    title: "Taludes en un tramo curvo", level: "reto", lesson: 6, kind: "Carreteras",
    statement: "La misma carretera (10 m de ancho, cota 420 m, desmonte 1 y terraplén 2/3) hace una curva de centro O con un radio de 40 m en el eje. Por fuera pasan las curvas de nivel 425 y 430, y por dentro las 415 y 410. Dibuja los taludes.",
    datos: true,
    steps: pasos([
      [r`i_d = 5\ \text{m} ; \quad i_t = 7{,}5\ \text{m}`, "Los intervalos no cambian por ser curva."],
      [r`R_e = 40 + 5 = 45\ \text{m} ; \quad R_i = 40 - 5 = 35\ \text{m}`, "Los bordes son arcos con centro O."],
      [r`R_{425} = 45 + 5 = 50\ \text{m} ; \quad R_{430} = 55\ \text{m}`, "Fuera hay desmonte: las horizontales son arcos que crecen."],
      [r`R_{415} = 35 - 7{,}5 = 27{,}5\ \text{m} ; \quad R_{410} = 20\ \text{m}`, "Dentro hay terraplén: las horizontales son arcos que menguan."],
      [r`c_{\text{talud}} = c_{\text{terreno}}`, "Marcamos cada arco donde corta a la curva de nivel de su cota y unimos los puntos de cada lado."],
    ]),
    answer: "radios 50 y 55 m en desmonte; 27,5 y 20 m en terraplén",
  },
];

export const FIGURES: (ExerciseFigure | null)[] = EXERCISES.map((e) => LAMINAS[e.title] ?? null);

export default function AcotadoEjercicios() {
  return <ExerciseNotebook id="egr3-ejercicios" title="Sistema acotado" level="Expresión Gráfica; Tema 3" exercises={EXERCISES} figures={FIGURES} />;
}
