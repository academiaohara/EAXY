"use client";

import { FIGURAS_EGR } from "../../uni-extra/egr";
import { delLibro } from "../../uni-extra/ejercicios";
import { EJ_EGR } from "../../uni-extra/ej-egr";
import { ExerciseNotebook, type ExerciseFigure, type ExerciseSpec, type ExerciseStep } from "../ExerciseSheet";
import { DIBUJOS } from "./PerspectivaFiguras";

const r = String.raw;
const s = (tex: string, say: string, from: number): ExerciseStep => ({ tex, say, fig: { from } });

export const EXERCISES: ExerciseSpec[] = [
  {
    title: "Las tres vistas de un soporte", level: "basico", lesson: 1, kind: "Vistas: colocación",
    statement: "El soporte tiene una base de 80 × 50 × 12 mm con un agujero vertical de Ø16 (a 22 mm del borde derecho y a media profundidad), y una pared de 25 mm de grueso, al fondo y a la izquierda, con una cara inclinada: mide 30 mm de ancho abajo, 15 arriba, y llega a 45 mm de altura. Dibuja alzado, planta y perfil izquierdo en primer diedro.",
    datos: true,
    steps: [
      s(r`\text{alzado}: \; 80 \times 45`, "Miramos de frente: se ve el ancho y la altura, y la forma de la pared inclinada.", 0),
      s(r`\text{planta}: \; 80 \times 50`, "Colocamos la planta debajo, con los mismos anchos. El agujero sale como un círculo.", 1),
      s(r`\text{perfil}: \; 50 \times 45`, "Ponemos el perfil a la derecha, con las mismas alturas. La pared, que está al fondo, queda a la izquierda.", 2),
      s(r`d = 16 \Rightarrow \text{ejes y ocultas}`, "Trazamos las dos generatrices ocultas del agujero en alzado y perfil, y sus ejes.", 3),
    ],
    answer: "Alzado; planta debajo; perfil izquierdo a la derecha",
  },
  {
    title: "Croquis de una peana con muñón", level: "medio", lesson: 2, kind: "Croquis desde el isométrico",
    statement: "Croquiza alzado, planta y perfil, con todas las ocultas, de la pieza de la figura. Base de 100 × 50 × 12 mm con los dos bordes laterales achaflanados (arriba mide 80 de ancho). Sobre ella, una pared trapecial de 14 mm de grueso (50 de ancho abajo y 32 a la altura del eje del cilindro; a 6 mm de la cara de atrás) sostiene un cilindro horizontal de Ø36, de 36 mm de largo, que sobresale 2 mm de la pared por detrás, con el eje a 45 mm del suelo y un agujero pasante de Ø16.",
    datos: true,
    steps: [
      s(r`\text{base} + \text{pared} + \text{cilindro} - \text{agujero}`, "Partimos la pieza en cuatro volúmenes y miramos qué forma tiene cada uno.", 0),
      s(r`d_1 = 36 ; \quad d_2 = 16 ; \quad h = 45`, "Elegimos de alzado la vista en la que el cilindro sale redondo: dibujamos los dos círculos y los dos trapecios.", 1),
      s(r`\text{planta}: \; 100 \times 50`, "Bajamos los anchos. El cilindro se ve como un rectángulo que tapa la pared.", 2),
      s(r`h = 45 + \dfrac{36}{2} = 63; \quad \text{perfil}: \; 50 \times 63`, "Pasamos las alturas: la total es 45 más el radio, 18.", 3),
      s(r`d_2 = 16 \Rightarrow \text{ocultas y ejes}`, "Añadimos las ocultas: el agujero en planta y perfil y lo que queda bajo el cilindro. Después, los ejes.", 4),
    ],
    answer: "Alzado con dos círculos; planta y perfil con el agujero a trazos",
  },
  {
    title: "Croquis de una pared con ventana", level: "reto", lesson: 2, kind: "Croquis desde el isométrico",
    statement: "Croquiza las tres vistas con todas las ocultas. Base de 90 × 50 × 10 mm. A la izquierda, una pared de todo el fondo que llega a 50 mm de altura, con la cara exterior inclinada (30 mm de grueso abajo y 12 arriba) y una ventana rectangular pasante, centrada, de 20 mm de fondo y 15 de alto, desde la altura 20. En el borde derecho, centrado, un taco de 30 × 30 × 15 mm con un agujero vertical de Ø14 que atraviesa también la base.",
    datos: true,
    steps: [
      s(r`\text{base} + \text{pared} + \text{taco}`, "Separamos los tres macizos y después los dos huecos.", 0),
      s(r`30 - 12 = 18`, "En el alzado la cara inclinada se ve de canto: entra 18 mm al subir. La ventana queda detrás de la pared, a trazos.", 1),
      s(r`\text{planta}: \; 90 \times 50`, "Desde arriba vemos la base, la coronación de la pared, su cara inclinada con la boca de la ventana y el taco con su círculo.", 2),
      s(r`\text{perfil}: \; 50 \times 50`, "Desde la izquierda miramos la cara inclinada de frente: la ventana se ve entera.", 3),
      s(r`h = 15 ; \quad d = 14`, "Completamos con las ocultas de la ventana y del agujero, y el eje del agujero.", 4),
    ],
    answer: "Ventana entera en el perfil; en planta se ve su boca y el resto a trazos",
  },
  {
    title: "El perfil que falta", level: "medio", lesson: 3, kind: "Tercera vista",
    statement: "De un bloque de 70 × 55 × 45 mm se conocen el alzado y la planta. Por delante tiene un escalón de 12 mm de alto y 15 de fondo, seguido de una rampa hasta 25 mm de altura a 35 mm del frente; detrás sube hasta 45 mm. En la parte alta hay una ranura de 20 mm de ancho con el suelo a 30 mm. Dibuja el perfil izquierdo.",
    datos: true,
    steps: [
      s(r`z = 0, \; 12, \; 25, \; 30, \; 45`, "Sacamos del alzado las alturas y las pasamos en horizontal.", 0),
      s(r`y = 0, \; 15, \; 35, \; 55`, "Llevamos los fondos de la planta por la recta a 45°. El frente queda a la derecha.", 1),
      s(r`\text{rampa}: \; (15, \; 12) \to (35, \; 25)`, "Unimos los vértices del contorno: escalón, rampa, subida y parte alta.", 2),
      s(r`45 - 30 = 15`, "La ranura tiene 15 de profundidad y desde un lado no se ve: su suelo va a trazos.", 3),
    ],
    answer: "Perfil con escalón y rampa a la derecha; suelo de la ranura a trazos",
  },
  {
    title: "Isométrica de una escuadra taladrada", level: "medio", lesson: 4, kind: "Perspectivas",
    statement: "A partir de las vistas acotadas, dibuja el isométrico de la pieza a escala 1:1, sin coeficiente de reducción. Elige la disposición más favorable.",
    datos: true,
    steps: [
      s(r`\text{caja}: \; 70 \times 45 \times 48`, "Trazamos los ejes a 30° y la caja envolvente. Miramos de modo que la cara del agujero quede a la vista.", 0),
      s(r`\text{base}: \; 70 \times 45 \times 12`, "Dibujamos la base midiendo en paralelo a los ejes.", 1),
      s(r`48 - 12 = 36 ; \quad 45 - 18 = 27`, "Levantamos la pared al fondo. El chaflán se sitúa con sus dos extremos: 18 en horizontal y 12 en vertical.", 2),
      s(r`D = 1{,}22 \cdot 20 \approx 24{,}4 ; \quad d = 0{,}71 \cdot 20 \approx 14{,}2`, "Situamos el centro a 22 y 30 y dibujamos la elipse: eje mayor y eje menor para un diámetro 20.", 3),
      s(r`e = 45 - 33 = 12`, "La elipse de atrás está desplazada el grueso de la pared: dibujamos solo lo que asoma y repasamos.", 4),
    ],
    answer: "Elipse en la cara frontal de la pared, con parte de la de atrás visible",
  },
  {
    title: "Caballera de la misma escuadra", level: "medio", lesson: 4, kind: "Perspectivas",
    statement: "Dibuja la escuadra de las vistas en perspectiva caballera a escala 1:1. El eje de fondos forma 135° con el eje X (baja hacia la izquierda, a 45° de la horizontal) y su coeficiente de reducción es 0,6. Elige la posición más favorable.",
    datos: true,
    steps: [
      s(r`\text{frente} \parallel XOZ`, "Ponemos de frente la cara del agujero: el círculo seguirá siendo un círculo.", 0),
      s(r`f = 0{,}6 \cdot 45 = 27`, "Los fondos se reducen: la base de 45 se dibuja de 27 sobre el eje inclinado.", 1),
      s(r`0{,}6 \cdot 33 = 19{,}8 ; \quad 0{,}6 \cdot 12 = 7{,}2`, "La pared arranca a 19,8 sobre el eje inclinado y tiene 7,2 de grueso dibujado.", 2),
      s(r`d = 20`, "Dibujamos el círculo con el compás, con su diámetro real, en la cara delantera de la pared.", 3),
      s(r`e = 0{,}6 \cdot 12 = 7{,}2`, "Desplazamos el centro 7,2 hacia el fondo y trazamos la parte del segundo círculo que se ve.", 4),
    ],
    answer: "Frente en verdadera forma; fondos multiplicados por 0,6",
  },
  {
    title: "¿A qué escala está la palanca?", level: "basico", lesson: 5, kind: "Escala y formato", source: "Examen final",
    statement: "En una lámina, la distancia entre ejes de una palanca está acotada con 180 y al medirla con la regla da 60 mm. a) ¿A qué escala está? b) Si la palanca mide 240 mm de largo, ¿cuánto mide en la lámina? c) Hay que redibujarla en una zona de 180 mm de ancho: ¿qué escala normalizada eliges?",
    datos: true,
    steps: [
      { ...s(r`E = \dfrac{d}{R} = \dfrac{60}{180} = \dfrac{1}{3}`, "Dividimos lo que mide en el papel entre lo que dice la cota.", 0), part: "a) Escala" },
      { ...s(r`d = E \cdot R = \dfrac{240}{3} = 80 \text{ mm}`, "Multiplicamos la medida real por la escala.", 1), part: "b) Largo en la lámina" },
      { ...s(r`\dfrac{240}{2} = 120 \le 180`, "Probamos las normalizadas: a 1:1 no cabe y a 1:2 sí. La escala 1:3 no es normalizada.", 2), part: "c) Para redibujar" },
    ],
    answer: "a) 1:3; b) 80 mm; c) 1:2",
  },
  {
    title: "Biela con brazo: escala y vistas", level: "reto", lesson: 5, kind: "Escala y formato", source: "Examen final",
    statement: "Te dan una biela en alzado y planta, con 140 entre los ejes de sus dos taladros; en la lámina esa distancia mide 70 mm. Indica la escala, elige las vistas y prepara el dibujo para un A4 vertical (180 mm de ancho útil). Medidas totales: 193 × 70 × 60 mm.",
    datos: true,
    steps: [
      s(r`E = \dfrac{70}{140} = \dfrac{1}{2}`, "Calculamos la escala con la cota y la medida en el papel.", 0),
      s(r`\text{planta} + \text{alzado}`, "Elegimos dos vistas: la planta enseña la forma del brazo y los círculos, y el alzado las alturas. El perfil no añade nada.", 1),
      s(r`18 + 140 + 35 = 193 > 180`, "A 1:1 no cabe a lo ancho. En el alzado, los taladros van a trazos; para acotarlos habrá que cortar.", 2),
      s(r`\dfrac{193}{2} = 96{,}5 \le 180`, "Dibujamos a 1:2, ponemos los ejes de los cilindros y escribimos la escala en el cajetín.", 3),
    ],
    answer: "Escala 1:2; alzado y planta; taladros a trazos en el alzado",
  },
  ...delLibro(EJ_EGR, "egr4-ejercicios"),
];

export const FIGURES: (ExerciseFigure | null)[] = EXERCISES.map((e) => DIBUJOS[e.title] ?? FIGURAS_EGR[e.title] ?? null);

export default function PerspectivaEjercicios() {
  return <ExerciseNotebook id="egr4-ejercicios" title="Vistas y perspectiva" level="Expresión Gráfica; Tema 4" exercises={EXERCISES} figures={FIGURES} />;
}
