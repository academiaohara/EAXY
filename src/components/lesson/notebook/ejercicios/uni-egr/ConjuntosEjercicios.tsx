"use client";

import { FIGURAS_EGR } from "../../uni-extra/egr";
import { delLibro } from "../../uni-extra/ejercicios";
import { EJ_EGR } from "../../uni-extra/ej-egr";
import { ExerciseNotebook, type ExerciseFigure, type ExerciseSpec, type ExerciseStep } from "../ExerciseSheet";
import { ajuste20, base8, ciego, eje7, montaje, rueda6, tapa, tensor, union } from "./ConjuntosFiguras";

const r = String.raw;
const pasos = (...p: [say: string, tex?: string][]): ExerciseStep[] => p.map(([say, tex], i) => ({ say, ...(tex ? { tex } : {}), fig: { from: i } }));

export const EXERCISES: ExerciseSpec[] = [
  {
    title: "Piezas de una polea tensora", level: "basico", lesson: 1, kind: "Leer un conjunto", datos: true,
    statement: "Indica qué es cada marca del conjunto, cuáles van rayadas y en qué orden se monta.",
    steps: pasos(
      ["La marca 1 sostiene a las demás: es el soporte. Sus dos zonas llevan el mismo rayado."],
      ["La marca 2 atraviesa el soporte y no está rayada: es el eje, con cabeza a un lado y rosca al otro."],
      ["La marca 3 es un tubo fino entre el eje y la polea: el casquillo sobre el que gira."],
      ["La marca 4 tiene una garganta para la correa: es la polea, rayada en sus dos zonas."],
      ["Las marcas 5 y 6 son arandela y tuerca: cierran el montaje y van enteras."],
    ),
    answer: "Soporte, eje, casquillo, polea, arandela y tuerca, en ese orden; rayados el 1, el 3 y el 4",
  },
  {
    title: "Agujero ciego roscado M8", level: "basico", lesson: 2, kind: "Roscas", datos: true,
    statement: "Dibuja en corte un agujero ciego M8 (paso 1,25) con 16 mm de rosca útil y 20 mm de taladro, y acótalo.",
    steps: pasos(
      ["Empezamos por la broca, algo menor que la rosca, con su punta de 120°.", r`d_b = M - p = 8 - 1{,}25 = 6{,}75 \text{ mm}`],
      ["Añadimos la rosca: línea fina de diámetro 8 hasta 16 mm y raya gruesa donde termina.", r`20 - 16 = 4 \text{ mm sin rosca}`],
      ["Rayamos hasta la línea gruesa del taladro: el rayado cruza la línea fina."],
      ["Acotamos la rosca, la rosca útil y el taladro. La punta no se acota.", r`M8; \quad 16; \quad 20`],
    ),
    answer: "Taladro de 6,75 y 20 de fondo con punta a 120°; rosca M8 hasta 16",
  },
  {
    title: "Largo del tornillo de una unión", level: "medio", lesson: 2, kind: "Roscas", datos: true,
    statement: "Una chapa de 12 mm se sujeta a una base con un tornillo M10 y una arandela de 2 mm. El tornillo debe entrar 16 mm en la base, que tiene 20 mm de rosca. ¿Qué largo lleva?",
    steps: pasos(
      ["El largo se mide bajo la cabeza. Primero atraviesa la chapa.", r`e_{ch} = 12 \text{ mm}`],
      ["Después cuenta la arandela.", r`e_{ar} = 2 \text{ mm}`],
      ["Lo que entra en la base no puede pasar de su rosca.", r`a = 16 \le 20 \text{ mm}`],
      ["Sumamos los tres tramos.", r`L = e_{ch} + e_{ar} + a = 12 + 2 + 16 = 30 \text{ mm}`],
    ),
    answer: "M10 × 30",
  },
  {
    title: "Elementos de un eje sobre rodamiento", level: "medio", lesson: 3, kind: "Elementos normalizados", datos: true,
    statement: "El eje mide 20 mm de diámetro y el rodamiento 20 × 42 × 12. La tabla de lengüetas da, para ese eje, una de 6 × 6 que entra 3,5 en el eje y 2,8 en el cubo. Identifica las marcas 3, 4 y 6 y di qué deja cada una en las piezas que se despiezan.",
    steps: pasos(
      ["La marca 3, con dos aros y bolas, es el rodamiento. Deja un asiento en el eje y otro en el alojamiento.", r`d = 20; \quad D = 42; \quad B = 12`],
      ["La marca 4, fina y metida en una ranura, es el anillo elástico. En el eje queda la ranura."],
      ["La marca 6 es la lengüeta. Para un eje de 20 es de 6 por 6 y entra 3,5 en el eje.", r`b \times h = 6 \times 6; \quad t_1 = 3{,}5`],
      ["En el cubo queda el chavetero, que se acota desde el lado opuesto del agujero.", r`d + t_2 = 20 + 2{,}8 = 22{,}8 \text{ mm}`],
    ),
    answer: "3: rodamiento; 4: anillo elástico; 6: lengüeta de 6 × 6; chaveteros de 6 de ancho, 3,5 de fondo en el eje y a 22,8 en el cubo",
  },
  {
    title: "Despiece de la tapa de un cilindro", level: "reto", lesson: 4, kind: "Despiece de revolución", source: "Examen final", datos: true,
    statement: "Del extremo de un cilindro neumático, dibuja la tapa (la pieza de la izquierda, atravesada por el vástago): vistas, corte, cotas y ajustes. Su diámetro mayor es 96 y tiene 4 taladros de 7 en un círculo de 86; el resto se mide en el dibujo, que está a escala. El centrador entra en la camisa con h6 y el vástago pasa por un agujero H7.",
    steps: pasos(
      ["Seguimos su rayado: llega hasta donde empieza la camisa. El vástago no es suyo."],
      ["La aislamos y cerramos el agujero por donde pasaba el vástago."],
      ["Cortamos por el eje: se ven el alojamiento, el agujero y dos de los taladros."],
      ["Añadimos la vista de lado para repartir los cuatro taladros.", r`4 \times \text{Ø}7 \text{ en } \text{Ø}86`],
      ["Acotamos diámetros sobre el corte. El centrador lleva h6 y el agujero del vástago H7.", r`\text{Ø}76 \text{ h6}; \quad \text{Ø}22 \text{ H7}`],
    ),
    answer: "Alzado cortado y vista de lado; Ø96, Ø76 h6, Ø36 y Ø22 H7; largos 20, 14 y 8; 4 × Ø7 en Ø86",
  },
  {
    title: "Rueda dentada de 20 dientes", level: "medio", lesson: 4, kind: "Despiece de revolución", datos: true,
    statement: "Representa una rueda dentada de módulo 3 y 20 dientes. Mide 28 de largo: 18 de corona y, a un lado, un cubo de 34 de diámetro que sobresale 10. El agujero es Ø20 H7, con un chavetero de 6 de ancho que se acota a 22,8 desde el lado opuesto.",
    steps: pasos(
      ["El primitivo sale del módulo y del número de dientes.", r`d_p = m\,z = 3 \cdot 20 = 60 \text{ mm}`],
      ["El diente sobresale un módulo por encima del primitivo.", r`d_e = m\,(z+2) = 3 \cdot 22 = 66 \text{ mm}`],
      ["Por debajo baja un módulo y cuarto.", r`d_f = m\,(z - 2{,}5) = 3 \cdot 17{,}5 = 52{,}5 \text{ mm}`],
      ["En el corte rayamos el cuerpo y dejamos los dientes en blanco."],
      ["Añadimos la vista de lado para el chavetero y acotamos: diámetros, largos y, del chavetero, 6 y 22,8."],
    ),
    answer: "Primitivo 60, exterior 66, fondo 52,5; dientes sin rayar; chavetero de 6 a 22,8",
  },
  {
    title: "Despiece de un eje con entrecaras", level: "reto", lesson: 5, kind: "Despiece de un eje", source: "Examen final", datos: true,
    statement: "Un eje mide 182 mm de largo. De izquierda a derecha tiene: rosca M16 de 24 de largo; un tramo de Ø22 con dos caras planas a 17 (entrecaras); un tramo de Ø24 h6 y 92 de largo; otro de Ø18 h6 y 22 de largo, y rosca M14 de 28 de largo. Dibújalo y acótalo.",
    steps: pasos(
      ["Lo dibujamos entero y tumbado, de izquierda a derecha."],
      ["Ponemos el total y cuatro parciales. El tramo del entrecaras no se acota: sale de restar.", r`182 - (24+92+22+28) = 16 \text{ mm}`],
      ["Sacamos la sección A-A del entrecaras y acotamos su diámetro y la distancia entre caras.", r`\text{Ø}22; \quad s = 17 \text{ mm}`],
      ["Acotamos diámetros y roscas, con el ajuste donde encaja otra pieza.", r`M16; \quad \text{Ø}24 \text{ h6}; \quad \text{Ø}18 \text{ h6}; \quad M14`],
    ),
    answer: "Alzado entero y sección A-A (Ø22 y 17 entre caras); 182 = 24 + (16) + 92 + 22 + 28",
  },
  {
    title: "Despiece de la base de una mordaza", level: "reto", lesson: 6, kind: "Despiece prismático", source: "Examen final", datos: true,
    statement: "La base mide 80 × 44 y su suelo tiene 10 de grueso. A la izquierda, una mordaza fija de 16 de grueso llega a 34 de alto; en su cara derecha hay dos agujeros ciegos M5, a 24 de altura, con 10 de rosca y 13 de taladro. En el suelo hay dos taladros pasantes de 9, a 48 de la cara izquierda. Las dos roscas y los dos taladros están a 11 y a 33 de la cara de delante. Elige vistas y corte, y acota.",
    steps: pasos(
      ["Dibujamos alzado y planta con la forma ya sin las piezas vecinas."],
      ["Vemos que un plano a 11 de la cara de delante pasa por una rosca y un taladro a la vez: es el corte A-A."],
      ["En la planta quedan las dos posiciones, separadas 22.", r`33 - 11 = 22 \text{ mm}`],
      ["Acotamos tamaños y posiciones. Las roscas se anotan 2 × M5, con 10 de rosca y 13 de taladro.", r`2 \times M5; \quad 2 \times \text{Ø}9`],
    ),
    answer: "Alzado cortado por una rosca y un taladro, y planta; 80 × 44 × 34; 2 × M5 a 24 de alto; 2 × Ø9 a 48 y separados 22",
  },
  {
    title: "Ajuste del pistón en su eje", level: "medio", lesson: 7, kind: "Ajustes", source: "Examen final", datos: true,
    statement: "El agujero del pistón es Ø20 F8 y el eje, Ø20 h6. Las desviaciones de F8 son +53 y +20 µm; las de h6, 0 y −13 µm. Halla las holguras máxima y mínima y elige el acabado del agujero: Ra 0,8 o Ra 6,3.",
    steps: pasos(
      ["La mayúscula es el agujero: escribimos sus medidas límite.", r`D_{max} = 20{,}053; \quad D_{min} = 20{,}020`],
      ["La minúscula es el eje.", r`d_{max} = 20{,}000; \quad d_{min} = 19{,}987`],
      ["La holgura máxima junta el agujero mayor con el eje menor.", r`J_{max} = D_{max} - d_{min} = 20{,}053 - 19{,}987 = 0{,}066 \text{ mm}`],
      ["La mínima, lo contrario. Siempre hay holgura. El agujero ajusta con el eje, así que pide el acabado fino: Ra 0,8.", r`J_{min} = D_{min} - d_{max} = 20{,}020 - 20{,}000 = 0{,}020 \text{ mm}`],
    ),
    answer: "Holgura entre 0,020 y 0,066 mm; agujero con Ra 0,8",
  },
  ...delLibro(EJ_EGR, "egr7-ejercicios"),
];

const DIBUJOS: ExerciseFigure[] = [tensor, ciego, union, montaje, tapa, rueda6, eje7, base8, ajuste20];
export const FIGURES: (ExerciseFigure | null)[] = EXERCISES.map((e, k) => DIBUJOS[k] ?? FIGURAS_EGR[e.title] ?? null);

export default function ConjuntosEjercicios() {
  return <ExerciseNotebook id="egr7-ejercicios" title="Conjuntos y despiece" level="Expresión Gráfica; Tema 7" exercises={EXERCISES} figures={FIGURES} />;
}
