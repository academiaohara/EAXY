"use client";

import { ExerciseNotebook, type ExerciseFigure, type ExerciseSpec, type ExerciseStep } from "../ExerciseSheet";
import { Diedrico } from "../../uni-egr/diedrico";
import { LAMINAS } from "./DiedricoFiguras";

const r = String.raw;
const s = (tex: string, say: string): ExerciseStep => ({ tex, say });
const pasos = (lista: ExerciseStep[]): ExerciseStep[] => lista.map((p, k) => ({ ...p, fig: { from: k } }));

export const EXERCISES: ExerciseSpec[] = [
  {
    title: "Los vientos de un mástil", level: "basico", lesson: 1, kind: "Longitud real de un segmento", datos: true,
    statement: "Un mástil vertical de 60 mm de alto, con su extremo M(40, 30, 60), se sujeta con dos vientos anclados al suelo en P(20, 45, 0) y Q(67, 66, 0). Las coordenadas son (x, alejamiento, cota), en mm. Determina por giro la longitud de cada viento y el ángulo que forma con el suelo.",
    steps: pasos([
      s(r`e \perp H, \quad M \in e`, "Ponemos un eje vertical por M: así M no se mueve y sirve para los dos vientos."),
      s(r`M'P'_1 = M'P' = \sqrt{20^2 + 15^2} = 25; \quad M'Q'_1 = M'Q' = \sqrt{27^2 + 36^2} = 45`, "Giramos en planta cada anclaje hasta que quede paralelo a la línea de tierra."),
      s(r`z(P''_1) = z(Q''_1) = 0`, "Subimos las referencias: los anclajes siguen en el suelo, porque el giro no cambia las cotas."),
      s(r`MP = \sqrt{25^2 + 60^2} = 65; \quad MQ = \sqrt{45^2 + 60^2} = 75`, "Medimos en el alzado, donde ahora los dos vientos están en verdadera magnitud."),
      s(r`\tan \alpha_P = \dfrac{60}{25} \Rightarrow \alpha_P \approx 67{,}4^\circ; \quad \tan \alpha_Q = \dfrac{60}{45} \Rightarrow \alpha_Q \approx 53{,}1^\circ`, "Leemos el ángulo de cada viento con la horizontal en la misma vista."),
    ]),
    answer: "MP = 65 mm (67,4°); MQ = 75 mm (53,1°)",
  },
  {
    title: "Ramal a 90 grados sobre una tubería", level: "basico", lesson: 2, kind: "Distancia de un punto a una recta", datos: true,
    statement: "La tubería horizontal AB, con A(0, 70, 30) y B(80, 10, 30), debe alimentar un equipo situado en P(58, 64, 46). Dibuja el ramal más corto, que entra a 90°, y halla su longitud. Coordenadas (x, alejamiento, cota) en mm.",
    steps: pasos([
      s(r`P'Q' \perp A'B'`, "Trazamos la perpendicular en planta: como AB es horizontal, ahí nos sale recto el ángulo recto."),
      s(r`Q'' \in A''B'', \quad z(Q) = 30`, "Subimos el pie Q al alzado y unimos P″ con Q″."),
      s(r`Q'P'_1 = Q'P' = \sqrt{18^2 + 24^2} = 30`, "Giramos el ramal con eje vertical por Q hasta que quede frontal."),
      s(r`d = Q''P''_1 = \sqrt{30^2 + (46 - 30)^2} = 34`, "Medimos la verdadera magnitud en el alzado."),
    ]),
    answer: "Ramal de 34 mm, con Q(40, 40, 30)",
  },
  {
    title: "Una rampa vista por cambios de plano", level: "medio", lesson: 3, kind: "Cambio de plano", datos: true,
    statement: "El eje de una rampa es el segmento AB, con A(10, 40, 10) y B(42, 16, 40). Mediante cambios de plano, halla su longitud real y su ángulo con el suelo, y después represéntalo de punta. Coordenadas (x, alejamiento, cota) en mm.",
    steps: pasos([
      s(r`LT_1 \parallel A'B'`, "Trazamos una línea de tierra nueva paralela a la planta de la rampa."),
      s(r`A_1B_1 = \sqrt{40^2 + (40 - 10)^2} = 50`, "Llevamos desde LT₁ las cotas 10 y 40 y medimos el segmento."),
      s(r`\tan \alpha = \dfrac{30}{40} = 0{,}75 \Rightarrow \alpha \approx 36{,}9^\circ`, "Medimos el ángulo con LT₁: es la pendiente respecto al suelo, del 75 %."),
      s(r`LT_2 \perp A_1B_1, \quad d(A_2, LT_2) = d(A', LT_1) = 15`, "Hacemos el segundo cambio, perpendicular a la recta: A y B nos quedan en el mismo punto."),
    ]),
    answer: "50 mm; 36,9° con el suelo; de punta, A2 = B2",
  },
  {
    title: "Inclinación de una placa", level: "medio", lesson: 4, kind: "Ángulo de un plano por giro", datos: true,
    statement: "Una placa plana es el paralelogramo ABCD, con A(72, 44, 50), B(40, 20, 50), C(14, 38, 10) y D(46, 62, 10). Determina mediante un giro el ángulo que forma con el plano horizontal. Coordenadas (x, alejamiento, cota) en mm.",
    steps: pasos([
      s(r`z(A) = z(B) = 50 \Rightarrow A'B' \text{ es horizontal}`, "Vemos que el lado AB ya es una horizontal del plano: no hace falta trazar otra."),
      s(r`B'F' \perp A'B', \quad F \in CD`, "Trazamos en planta la línea de máxima pendiente y subimos F al alzado."),
      s(r`B'F'_1 = B'F' = 30`, "Giramos con eje vertical por B hasta que la recta quede frontal."),
      s(r`\tan \alpha = \dfrac{50 - 10}{30} \Rightarrow \alpha \approx 53{,}1^\circ`, "Medimos en el alzado el ángulo con la horizontal."),
    ]),
    answer: "53,1° con el plano horizontal",
  },
  {
    title: "Codo de una tubería", level: "reto", lesson: 5, kind: "Ángulo entre dos rectas por abatimiento", datos: true,
    statement: "Una tubería acodada tiene los tramos BA y BC, con A(10, 20, 10), B(34, 44, 42) y C(76, 26, 18). Determina el ángulo real que forman los dos tramos. Coordenadas (x, alejamiento, cota) en mm.",
    steps: pasos([
      s(r`H \in BC, \quad z(H) = z(A) = 10`, "No hay dos puntos a la misma cota: trazamos por A″ una horizontal que corta a BC en H."),
      s(r`c' = A'H', \quad B'O \perp c'`, "Tomamos AH como charnela y nos vamos desde B′ en perpendicular hasta O."),
      s(r`R = \sqrt{24^2 + (42 - 10)^2} = 40`, "Construimos el triángulo de distancia en planta y diferencia de cotas."),
      s(r`O(B) = 40, \quad (C) \in (B)H'`, "Marcamos (B) y sacamos (C) uniendo con H, que no se mueve."),
      s(r`\widehat{A'(B)(C)} \approx 85{,}4^\circ`, "Medimos el ángulo sobre la figura abatida."),
    ]),
    answer: "85,4°",
  },
  {
    title: "Verdadera forma de una cara", level: "medio", lesson: 5, kind: "Verdadera forma por abatimiento", datos: true,
    statement: "La cara plana ABDC de una chapa tiene A(20, 50, 10), B(60, 50, 10), C(32, 26, 42) y D(72, 26, 42). Determina su verdadera forma y magnitud. Coordenadas (x, alejamiento, cota) en mm.",
    steps: pasos([
      s(r`c' = A'B'`, "Elegimos como charnela el lado AB, que es horizontal."),
      s(r`R = \sqrt{24^2 + 32^2} = 40`, "Calculamos con el triángulo cuánto dista de verdad C de la charnela."),
      s(r`O(C) = O(D) = 40`, "Llevamos (C) y (D) sobre las perpendiculares a la charnela."),
      s(r`AB = 40, \quad AC = \sqrt{12^2 + 40^2} \approx 41{,}8, \quad \widehat{A} \approx 73{,}3^\circ`, "Unimos los puntos y medimos la cara: es un paralelogramo de área 40 × 40 = 1600 mm²."),
    ]),
    answer: "Paralelogramo de 40 × 41,8 mm, con 73,3° en A",
  },
  {
    title: "Ángulo de plegado de una chapa", level: "reto", lesson: 6, kind: "Ángulo de plegado", datos: true,
    statement: "Una chapa tiene dos caras triangulares ABC y ABD unidas por el pliegue AB, con A(0, 70, 20), B(32, 46, 20), C(17,6; 26,8; 52) y D(53,6; 74,8; 35). Para fabricarla, halla el ángulo entre las dos caras. Coordenadas (x, alejamiento, cota) en mm.",
    steps: pasos([
      s(r`LT_1 \perp A'B'`, "Comprobamos que AB es horizontal y ponemos la línea nueva perpendicular a ella."),
      s(r`A_1 = B_1, \quad z = 20`, "Llevamos la cota de la arista: A y B nos caen en el mismo punto."),
      s(r`z(C_1) = 52, \quad z(D_1) = 35`, "Llevamos las cotas de C y D y unimos: cada cara queda reducida a una línea."),
      s(r`\varphi = 180^\circ - \arctan \dfrac{32}{24} - \arctan \dfrac{15}{36} \approx 104{,}25^\circ`, "Medimos el ángulo entre las dos líneas, que es el ángulo entre las caras."),
      s(r`180^\circ - 104{,}25^\circ = 75{,}75^\circ`, "Indicamos también lo que hay que doblar partiendo de la chapa plana."),
    ]),
    answer: "104,25° entre caras (se dobla 75,75°)",
  },
  {
    title: "Agujero en una chapa plegada", level: "medio", lesson: 7, kind: "Ejes y puntos de la elipse", datos: true,
    statement: "Una chapa de 36 mm de ancho se pliega formando 120° entre sus caras, y una de ellas queda horizontal. En la otra, la inclinada, hay un agujero de Ø28, centrado en el ancho y con el centro a 18 mm del pliegue. Dibuja el agujero en planta: ejes de la elipse y 8 puntos. Se desprecia el grosor.",
    steps: pasos([
      s(r`\alpha = 180^\circ - 120^\circ = 60^\circ`, "Dibujamos el agujero en alzado: la cara está de canto y lo vemos como un segmento de 28."),
      s(r`\text{eje mayor} = 28`, "Tomamos el diámetro paralelo al pliegue: es horizontal y no se acorta."),
      s(r`\text{eje menor} = 28 \cos 60^\circ = 14`, "Bajamos desde el alzado los extremos del diámetro de máxima pendiente."),
      s(r`x = 7 \cos \theta, \quad y = 14 \sin \theta, \quad \theta = 0^\circ, 45^\circ, \ldots`, "Dividimos el círculo abatido en 8 partes y llevamos cada punto a la planta y al alzado."),
      s(r`\dfrac{x^2}{7^2} + \dfrac{y^2}{14^2} = 1`, "Unimos los 8 puntos con una curva suave."),
    ]),
    answer: "Elipse de ejes 28 mm y 14 mm",
  },
  {
    title: "Desarrollo de un conducto rectangular", level: "medio", lesson: 8, kind: "Desarrollo de un prisma", datos: true,
    statement: "Un tramo de conducto tiene sección recta rectangular, de 24 mm de alto y 36 mm de fondo. Sus aristas son paralelas al alzado y los extremos están cortados en inglete: las dos aristas inferiores miden 80 mm y las superiores, centradas sobre ellas, 48 mm. Dibuja su desarrollo abriendo por la arista inferior delantera.",
    steps: pasos([
      s(r`\text{sección recta} \perp \text{aristas}`, "Cortamos a 36 mm del extremo izquierdo, medido en las aristas inferiores."),
      s(r`p = 24 + 36 + 24 + 36 = 120`, "Estiramos el contorno de la sección en una recta y trazamos las perpendiculares."),
      s(r`80 - 36 = 44; \quad 64 - 36 = 28`, "Llevamos a un lado lo que queda de cada arista a la derecha de la sección."),
      s(r`36 - 0 = 36; \quad 36 - 16 = 20`, "Llevamos al otro lado lo que queda a la izquierda."),
      s(r`A = 120 \cdot \dfrac{80 + 48}{2} = 7680`, "Unimos los extremos y comprobamos el área de chapa en mm²."),
    ]),
    answer: "Perímetro 120 mm; aristas de 80 y 48 mm; 7680 mm²",
  },
  {
    title: "Desarrollo de un adaptador cónico", level: "medio", lesson: 8, kind: "Desarrollo de un tronco de cono", datos: true,
    statement: "Un adaptador entre dos tubos es un tronco de cono de revolución con diámetros de 36 mm y 24 mm y generatriz de 24 mm. Calcula y dibuja su desarrollo.",
    steps: pasos([
      s(r`\dfrac{g}{g - 24} = \dfrac{18}{12} \Rightarrow g = 72`, "Prolongamos las generatrices hasta el vértice y sacamos g por semejanza."),
      s(r`\theta = 360^\circ \cdot \dfrac{18}{72} = 90^\circ`, "Calculamos el ángulo del sector y lo abrimos desde V."),
      s(r`R = 72, \quad R' = 72 - 24 = 48`, "Trazamos los dos arcos con centro en V y repasamos la corona."),
      s(r`c = 72\sqrt{2} \approx 101{,}8`, "Comprobamos la abertura midiendo la cuerda del arco grande."),
    ]),
    answer: "Sector de 90° entre radios de 72 y 48 mm",
  },
];

export const FIGURES: (ExerciseFigure | null)[] = LAMINAS.map((l) =>
  function Lamina({ beat }: { beat: number }) {
    return <Diedrico els={l.els} beat={beat} label={l.label} />;
  });

export default function DiedricoEjercicios() {
  return <ExerciseNotebook id="egr2-ejercicios" title="Diédrico: medir y desarrollar" level="Expresión Gráfica; Tema 2" exercises={EXERCISES} figures={FIGURES} />;
}
