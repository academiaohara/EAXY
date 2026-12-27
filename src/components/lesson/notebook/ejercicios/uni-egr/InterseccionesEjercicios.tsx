"use client";

import { FIGURAS_EGR } from "../../uni-extra/egr";
import { delLibro } from "../../uni-extra/ejercicios";
import { EJ_EGR } from "../../uni-extra/ej-egr";
import { ExerciseNotebook, type ExerciseFigure, type ExerciseSpec, type ExerciseStep } from "../ExerciseSheet";
import { Diedrico } from "../../uni-egr/diedrico";
import { fmt } from "../../uni-egr/tema1";
import { E1, E2, E3F, E3H, E3, E4, E5, E6, E7, E8, ETIQUETAS, LAMINAS, S7, X5E, X6I, X6J, X8 } from "./InterseccionesFiguras";

const r = String.raw;
const s = (tex: string, say: string): ExerciseStep => ({ tex, say });
const pasos = (lista: ExerciseStep[]): ExerciseStep[] => lista.map((p, k) => ({ ...p, fig: { from: k } }));
/** Número para una fórmula, con coma decimal. */
const n = (x: number) => fmt(x).replace(",", "{,}").replace("−", "-");
/** Puntos con sus tres medidas, tal como están en la lámina. */
const COORD = "Coordenadas en mm desde una referencia común (hacia la derecha; alejamiento; cota)";
const co = (puntos: Record<string, readonly number[]>) => `${COORD}: ${Object.entries(puntos).map(([k, p]) => `${k}(${p.join("; ")})`).join(", ")}.`;
const bc = Math.hypot(E1.C[0] - E1.B[0], E1.C[1] - E1.B[1]);

export const EXERCISES: ExerciseSpec[] = [
  {
    title: "Un tramo inclinado y otro a nivel", level: "basico", lesson: 1, kind: "Cotas, alejamientos y tipo de recta", datos: true,
    statement: "Sin línea de tierra, se conocen las dos proyecciones de A y solo B″. B está 45 mm a la derecha de A, 30 mm más alto y con 22 mm menos de alejamiento. De B sale un tramo horizontal hasta C, que está 30 mm a la derecha de B y tiene el alejamiento de A. Completa las dos vistas y di qué vista mide de verdad el tramo BC y cuánto mide.",
    steps: pasos([
      s(r`y(B') = y(A') - 22`, "Bajamos la referencia desde B'' y colocamos B' 22 mm por encima del nivel de A': menos alejamiento (y) es subir en la planta."),
      s(r`z(C'') = z(B'')`, "Como BC es horizontal, C'' está a la misma altura que B'', 30 mm a la derecha."),
      s(r`y(C') = y(A')`, "C tiene el alejamiento de A: lo bajamos hasta la altura de A' y unimos B' con C'."),
      s(r`B'C' = \sqrt{30^2 + 22^2} \approx ${"37{,}2"}`, "La planta es la vista que mide una horizontal. AB es oblicua y ninguna vista la mide."),
    ]),
    answer: `La planta mide BC: ≈ ${fmt(bc)} mm. BC es horizontal y AB es oblicua.`,
  },
  {
    title: "Completar el alzado de una chapa", level: "medio", lesson: 2, kind: "Completar un plano", datos: true,
    statement: `Una chapa plana tiene cuatro vértices A, B, C y D. Se conoce su planta completa y, del alzado, A″, B″ y C″. ${COORD}: ${["A", "B", "C"].map((k) => `${k}(${E2[k as "A" | "B" | "C"].join("; ")})`).join(", ")} y D(${E2.D[0]}; ${E2.D[1]}; sin conocer). Completa el alzado y di a qué altura queda D sobre A.`,
    steps: pasos([
      s(r`O' = A'C' \cap B'D'`, "Trazamos en la planta las dos diagonales: se cortan en O'."),
      s(r`O'' \in A''C''`, "O está en la diagonal AC, así que subimos su referencia hasta A''C''."),
      s(r`B''O'' \to D''`, "O también está en la diagonal BD: unimos B'' con O'' y prolongamos."),
      s(r`D'' \in B''O''`, "Subimos la referencia de D' hasta cortar esa recta."),
      s(r`z(D) - z(A) = ${n(E2.D[2] - E2.A[2])}`, "Cerramos el alzado con C''D'' y D''A'' y leemos la altura."),
    ]),
    answer: `D está ${fmt(E2.D[2] - E2.A[2])} mm por encima de A.`,
  },
  {
    title: "Las dos rectas útiles de una cara", level: "basico", lesson: 2, kind: "Horizontal y frontal de un plano", datos: true,
    statement: `Del triángulo ABC se conocen las dos vistas. ${co(E3)} Traza la horizontal que pasa por C, hasta H en el lado AB, y la frontal que pasa por A, hasta F en el lado BC. Di a qué altura sobre A quedan H y F.`,
    steps: pasos([
      s(r`z(H'') = z(C'')`, "Trazamos por C'' una recta plana hasta el lado A''B'': es el alzado de la horizontal."),
      s(r`H' \in A'B'`, "Bajamos H a su lado en la planta y unimos con C'. Esa línea mide de verdad."),
      s(r`y(F') = y(A')`, "Para la frontal empezamos en la planta: recta plana desde A' hasta el lado B'C'."),
      s(r`F'' \in B''C''`, "Subimos F a su lado y unimos con A'', que queda en verdadera magnitud."),
    ]),
    answer: `H queda ${fmt((E3H[2] - E3.A[2]))} mm por encima de A; F, ${fmt(E3F[2] - E3.A[2])} mm por encima de A.`,
  },
  {
    title: "Aristas ocultas de un tetraedro", level: "medio", lesson: 3, kind: "Visibilidad", datos: true,
    statement: `Dibuja la visibilidad del tetraedro ABCD en las dos vistas. ${co(E4)}`,
    steps: pasos([
      s(r`AB,\; BD,\; DC,\; CA`, "Repasamos el contorno de cada vista: un borde exterior siempre se ve."),
      s(r`z_1 \approx 56 > z_2 \approx 45`, "En el cruce de la planta subimos la referencia: 1 es de AD y 2 es de BC."),
      s(r`AD \text{ vista},\; BC \text{ oculta}`, "Desde arriba se ve la más alta. Dibujamos B'C' a trazos."),
      s(r`y_4 \approx 59 > y_3 \approx 48`, "En el cruce del alzado bajamos la referencia: 3 es de AD y 4 es de BC."),
      s(r`BC \text{ vista},\; AD \text{ oculta}`, "De frente se ve la de más alejamiento. Dibujamos A''D'' a trazos."),
    ]),
    answer: "En planta, BC oculta; en alzado, AD oculta.",
  },
  {
    title: "Un cable que atraviesa una placa", level: "medio", lesson: 4, kind: "Intersección de recta y plano", datos: true,
    statement: `La recta r, que va de R a S, atraviesa la placa triangular ABC. Halla el punto de paso I y dibuja la recta con sus partes ocultas. ${co(E5)} Da la cota y el alejamiento de I respecto de A.`,
    steps: pasos([
      s(r`\alpha'' \equiv r'' \Rightarrow 1'',\, 2''`, "Metemos r en un plano de canto: en el alzado corta a AB en 1'' y a BC en 2''."),
      s(r`1' \in A'B', \quad 2' \in B'C'`, "Bajamos los dos puntos a sus lados y unimos 1'2'."),
      s(r`I' = r' \cap 1'2', \quad I'' \in r''`, "Donde r' corta esa recta está I'. Lo subimos hasta r''."),
      s(r`\text{en } 1'': \; y_r < y_{AB}`, "En alzado, en 1'' la recta pasa por detrás del borde AB: desde ahí hasta I'' va a trazos."),
      s(r`r' \cap B'C': \; z_r < z_{BC}`, "En planta, donde r' cruza B'C' la recta pasa por debajo del borde: desde I' hasta ese cruce va a trazos."),
    ]),
    answer: `I está ${fmt(X5E.I[2] - E5.A[2])} mm por encima de A y con ${fmt(X5E.I[1] - E5.A[1])} mm más de alejamiento.`,
  },
  {
    title: "Dos chapas que se cruzan", level: "reto", lesson: 4, kind: "Intersección de dos planos", datos: true,
    statement: `Halla la recta de intersección IJ de las chapas triangulares ABC y DEF, con la altura de sus extremos sobre A. ${co(E6)}`,
    steps: pasos([
      s(r`\alpha'' \equiv D''E'' \Rightarrow 12`, "Tomamos el lado DE y lo metemos en un plano de canto: prolongado, corta a ABC según la recta 12."),
      s(r`I' = D'E' \cap 1'2'`, "Donde D'E' corta a 1'2' está I', y lo subimos a D''E''."),
      s(r`J = DF \cap ABC`, "Repetimos todo con el lado DF y obtenemos J."),
      s(r`i = IJ`, "Unimos I con J en las dos vistas: es la recta común."),
    ]),
    answer: `Recta IJ, con I ${fmt(X6I.I[2] - E6.A[2])} mm y J ${fmt(X6J.I[2] - E6.A[2])} mm por encima de A.`,
  },
  {
    title: "Tolva piramidal cortada en bisel", level: "medio", lesson: 5, kind: "Sección de un cuerpo", datos: true,
    statement: `Una pirámide de base ABCD apoyada en horizontal tiene 70 mm de altura. La corta un plano de canto que en el alzado sube ${"35"} mm por cada 100 mm y pasa ${fmt(E7.z0 + E7.m * E7.base[0]![0] - 10)} mm por encima de A″, en su vertical. ${co({ A: E7.base[0]!, B: E7.base[1]!, C: E7.base[2]!, D: E7.base[3]!, V: E7.V })} Dibuja la sección en la planta y di entre qué alturas queda sobre la base.`,
    steps: pasos([
      s(r`1'',\, 2'',\, 3'',\, 4''`, "Marcamos en el alzado dónde la recta del plano corta a las cuatro aristas que van a V."),
      s(r`1' \in A'V', \quad 2' \in B'V'`, "Bajamos 1 y 2, cada uno a su propia arista."),
      s(r`3' \in C'V', \quad 4' \in D'V'`, "Hacemos lo mismo con 3 y 4."),
      s(r`z_1 - z_A = ${n(S7[0]![2] - 10)}; \quad z_3 - z_A = ${n(S7[2]![2] - 10)}`, "Unimos en orden 1, 2, 3 y 4. Mirando desde arriba la sección se ve entera."),
    ]),
    answer: `Cuadrilátero 1234; sus puntos quedan entre ${fmt(S7[0]![2] - 10)} y ${fmt(S7[2]![2] - 10)} mm sobre la base.`,
  },
  {
    title: "Una tubería a través de un prisma", level: "medio", lesson: 5, kind: "Recta que atraviesa un cuerpo", datos: true,
    statement: `La recta r, que va de M a N, atraviesa un prisma recto de base triangular ABC y 60 mm de altura. ${co({ A: E8.base[0]!, B: E8.base[1]!, C: E8.base[2]!, M: E8.M, N: E8.N })} Halla los puntos de entrada y salida, su altura sobre la base y la visibilidad.`,
    steps: pasos([
      s(r`I',\, J' = r' \cap \text{base}'`, "Las caras son verticales: en planta son lados, así que leemos I' y J' directamente."),
      s(r`I'',\, J'' \in r''`, "Subimos las referencias hasta r''."),
      s(r`I'J' \text{ oculto}`, "Entre I y J vamos por dentro del cuerpo: en planta, a trazos."),
      s(r`z_I - z_{\text{base}} = ${n(X8[0].I[2] - 10)}; \quad z_J - z_{\text{base}} = ${n(X8[1].I[2] - 10)}`, "En alzado, también a trazos de I'' a J''. Las caras de entrada y salida miran al frente y se ven."),
    ]),
    answer: `I a ${fmt(X8[0].I[2] - E8.base[0]![2])} mm y J a ${fmt(X8[1].I[2] - E8.base[0]![2])} mm de la base; el tramo IJ va oculto.`,
  },
  ...delLibro(EJ_EGR, "egr1-ejercicios"),
];

const LAMINADAS: ExerciseFigure[] = LAMINAS.map((els, k) => {
  function Lamina({ beat }: { beat: number }) {
    return <Diedrico els={els} beat={beat} label={ETIQUETAS[k]!} />;
  }
  return Lamina;
});

export const FIGURES: (ExerciseFigure | null)[] = [...LAMINADAS, ...EXERCISES.slice(LAMINADAS.length).map((e) => FIGURAS_EGR[e.title] ?? null)];

export default function InterseccionesEjercicios() {
  return <ExerciseNotebook id="egr1-ejercicios" title="Diédrico: puntos, rectas, planos e intersecciones" level="Expresión Gráfica; Tema 1" exercises={EXERCISES} figures={FIGURES} />;
}
