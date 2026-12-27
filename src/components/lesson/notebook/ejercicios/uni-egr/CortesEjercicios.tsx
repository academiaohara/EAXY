"use client";

import { ExerciseNotebook, type ExerciseFigure, type ExerciseSpec } from "../ExerciseSheet";
import { PasosCorte, type PasoDibujo } from "../../uni-egr/figuras";
import { EJ, EJ_MALA_ERRONEA } from "../../uni-egr/tema5";
import { Traza, Vistas, type CotaDe } from "../../uni-egr/vistas";

type Ficha = Pick<ExerciseSpec, "title" | "level" | "lesson" | "kind" | "statement" | "answer"> & {
  /** Qué se ve en cada paso: `null`, la pieza todavía sin cortar. */
  pasos: readonly { say: string; tex?: string; dibujo: PasoDibujo | typeof PLANO | null }[];
};

const SIN_CORTAR = null;
/** La pieza aún sin cortar, con el plano ya puesto. */
const PLANO = "plano";
const LINEAS: PasoDibujo = { capas: { rayado: false } };
const FONDO: PasoDibujo = { capas: { rayado: false }, marca: "fondo" };
const FINAL: PasoDibujo = {};

/** En el mismo orden que `EJ`. */
const FICHAS: Ficha[] = [
  { title: "Brida con cilindro", level: "basico", lesson: 1, kind: "Corte total",
    statement: "Dibuja la pieza con el corte que mejor la defina e indica la escala. En la lámina, los ejes de los taladros distan 60 mm y su cota dice 120.",
    answer: "Escala 1:2; corte total A-A por los tres ejes, sin ocultas",
    pasos: [
      { say: "Comparamos lo que mide en el papel con la cota: 60 frente a 120. Dibujo entre realidad.", tex: String.raw`\dfrac{60}{120} = \dfrac{1}{2}`, dibujo: SIN_CORTAR },
      { say: "Pasamos el plano por los tres ejes de la planta: así cada agujero enseña su diámetro.", dibujo: PLANO },
      { say: "Trazamos en grueso las paredes de los agujeros y el escalón del central, que ahora se ven.", dibujo: FONDO },
      { say: "Rayamos a 45° solo el material cortado; los tres agujeros quedan en blanco.", dibujo: FINAL },
    ] },
  { title: "Biela de dos cubos", level: "medio", lesson: 1, kind: "Corte total",
    statement: "Representa la biela con los cortes necesarios e indica la escala. En la lámina, los centros de los agujeros distan 55 mm y su cota dice 110.",
    answer: "Escala 1:2; planta y alzado A-A por los dos ejes",
    pasos: [
      { say: "La cota es el doble de lo que mide en el papel, así que la escala es de reducción.", tex: String.raw`\dfrac{55}{110} = \dfrac{1}{2}`, dibujo: SIN_CORTAR },
      { say: "Los dos agujeros tienen el eje en la línea media: un solo plano los corta.", dibujo: PLANO },
      { say: "Trazamos en grueso el contorno cortado y las paredes de los agujeros. Los cambios de altura entre el brazo y el cubo grande salen en ese contorno.", dibujo: LINEAS },
      { say: "Rayamos todo lo que toca el plano, con la misma inclinación en los dos cubos porque es una sola pieza.", dibujo: FINAL },
    ] },
  { title: "Carrete de dos platos", level: "medio", lesson: 1, kind: "Corte total",
    statement: "El carrete es de revolución, con un agujero pasante y cuatro taladros en cada plato. Dibuja el alzado cortado y el perfil.",
    answer: "Alzado A-A por el eje y los taladros de arriba y abajo; perfil sin cortar",
    pasos: [
      { say: "En el perfil se ven cuatro taladros: uno arriba y otro abajo caen en el plano vertical del eje.", dibujo: SIN_CORTAR },
      { say: "Cortamos por ese plano, para ver a la vez el agujero central y dos taladros de cada plato.", dibujo: PLANO },
      { say: "Pasamos a grueso el agujero central y los taladros, y les ponemos eje a cada uno.", dibujo: LINEAS },
      { say: "Rayamos igual arriba y abajo: es una sola pieza.", dibujo: FINAL },
    ] },
  { title: "Racor en medio corte", level: "basico", lesson: 2, kind: "Medio corte",
    statement: "El racor es de revolución. Su agujero pasante, de 24 de diámetro, se ensancha a 44 en la base. Represéntalo en alzado aprovechando su simetría.",
    answer: "Medio corte: derecha cortada, izquierda vista y sin ocultas",
    pasos: [
      { say: "Es simétrico respecto al eje vertical, así que medio alzado basta para el interior y el otro medio para el exterior.", dibujo: SIN_CORTAR },
      { say: "A la derecha del eje dibujamos el interior en grueso: el agujero de 44 y el de 24.", dibujo: LINEAS },
      { say: "A la izquierda dejamos el exterior y borramos las ocultas, porque ya se ven a la derecha.", dibujo: LINEAS },
      { say: "Rayamos solo la mitad derecha. La separación es el eje, a trazo y punto.", dibujo: FINAL },
    ] },
  { title: "Barra con agujero ciego", level: "basico", lesson: 2, kind: "Corte parcial",
    statement: "La barra es maciza salvo un agujero ciego cerca de un extremo. Enséñalo sin cortar toda la pieza.",
    answer: "Corte parcial en la zona del agujero, con línea de rotura fina",
    pasos: [
      { say: "Cortar toda la barra solo añadiría rayado: basta con romper alrededor del agujero.", dibujo: SIN_CORTAR },
      { say: "Trazamos a mano la línea de rotura, fina e irregular, sin apoyarla en ninguna arista.", dibujo: LINEAS },
      { say: "Dentro, el agujero pasa a línea gruesa y termina en la punta de 120° de la broca.", dibujo: LINEAS },
      { say: "Rayamos el material que queda dentro de la rotura.", dibujo: FINAL },
    ] },
  { title: "Placa de tres agujeros", level: "medio", lesson: 3, kind: "Planos paralelos",
    statement: "La placa tiene tres agujeros y uno está desalineado. Enseña los tres en un solo corte.",
    answer: "Corte A-A por dos planos paralelos: el de delante y el de atrás",
    pasos: [
      { say: "En la planta, el agujero de la izquierda está más adelante que los otros dos: un plano recto no basta.", dibujo: SIN_CORTAR },
      { say: "Pasamos el plano por el primer eje y saltamos, por zona maciza, a la línea de los otros dos.", dibujo: PLANO },
      { say: "Dibujamos el alzado como si fuera un solo plano: el salto no deja ninguna línea.", dibujo: LINEAS },
      { say: "Rayamos todo igual y escribimos A-A en la traza y sobre el corte.", dibujo: FINAL },
    ] },
  { title: "Tapa de tres taladros", level: "reto", lesson: 3, kind: "Corte girado",
    statement: "La tapa tiene tres taladros iguales a 120°, con los centros en un círculo de 90 de diámetro. Dibuja un alzado que enseñe un taladro arriba y otro abajo, los dos a su distancia real del eje.",
    answer: "Corte girado: el segundo plano forma 60° con la vertical de abajo y se gira hasta ella",
    pasos: [
      { say: "Hay un taladro arriba, pero abajo no: un plano vertical corta solo uno.", dibujo: SIN_CORTAR },
      { say: "Llevamos el segundo plano desde el eje hasta un taladro inferior: con la vertical de abajo forma 60°.", tex: String.raw`180^\circ - 120^\circ = 60^\circ`, dibujo: PLANO },
      { say: "Giramos esa mitad hasta el plano del dibujo, así el taladro aparece abajo a 90 / 2 = 45 mm del eje, como el de arriba.", dibujo: LINEAS },
      { say: "Rayamos las dos mitades igual y nombramos el corte.", dibujo: FINAL },
    ] },
  { title: "Pie de columna con nervios", level: "medio", lesson: 4, kind: "Nervios",
    statement: "El pie tiene una columna hueca y dos nervios. Dibuja el alzado en corte.",
    answer: "Corte A-A: base y columna rayadas; nervios en blanco",
    pasos: [
      { say: "El plano que pasa por el eje del agujero recorre los dos nervios a lo largo.", dibujo: SIN_CORTAR },
      { say: "Trazamos el agujero escalonado en grueso.", dibujo: LINEAS },
      { say: "Cerramos los nervios con sus aristas, para separarlos de la base y de la columna.", dibujo: FONDO },
      { say: "Rayamos base y columna y dejamos los nervios en blanco, porque son paredes delgadas cortadas a lo largo.", dibujo: FINAL },
    ] },
  { title: "Árbol con chavetero", level: "medio", lesson: 5, kind: "Chavetero",
    statement: "Representa el árbol de modo que queden definidos el ancho y el fondo del chavetero. Va en el tramo de 36 de diámetro, tiene 10 de ancho y su fondo plano queda a 13 del eje.",
    answer: "Alzado con rotura local y perfil cortado A-A: ancho 10, fondo 5",
    pasos: [
      { say: "El árbol es macizo: cortarlo entero no enseñaría nada, así que se dibuja por fuera.", dibujo: SIN_CORTAR },
      { say: "Rompemos solo la zona del chavetero para ver dónde está su fondo.", dibujo: LINEAS },
      { say: "Cortamos con A-A por el chavetero: en el perfil salen su ancho y su profundidad, que es el radio menos 13.", tex: String.raw`\dfrac{36}{2} - 13 = 5 \text{ mm}`, dibujo: LINEAS },
      { say: "Rayamos la cara cortada y la rotura con la misma inclinación.", dibujo: FINAL },
    ] },
  { title: "Corregir el soporte", level: "reto", lesson: 6, kind: "Corregir",
    statement: "Este alzado en corte tiene errores. Localízalos y dibújalo bien.",
    answer: "Quitar ocultas, añadir la arista del escalón y dejar el nervio sin rayar",
    pasos: [
      { say: "Primer error: quedan líneas ocultas dentro del corte. Lo que tapaban ya está a la vista.", dibujo: { marca: "ocultas" } },
      { say: "Segundo error: falta el borde del escalón, que se ve de canto dentro del agujero.", dibujo: { marca: "fondo" } },
      { say: "Tercer error: el nervio estaba rayado. Se deja en blanco y se separa con su arista.", dibujo: FINAL },
    ] },
];

export const EXERCISES: ExerciseSpec[] = FICHAS.map(({ pasos, ...f }) => ({
  ...f,
  datos: true,
  steps: pasos.map((p, i) => ({ say: p.say, ...(p.tex ? { tex: p.tex } : {}), fig: { from: i } })),
}));

export const FIGURES: (ExerciseFigure | null)[] = FICHAS.map((f, k) => {
  const l = EJ[k]!;
  const cotas: CotaDe[] = l.escala ? [{ vista: l.escala.vista, t: "h", de: l.escala.de, a: l.escala.a, lado: "abajo" }] : [];
  const comun = { modelo: l.modelo, vistas: l.vistas, label: `Lámina: ${f.title}`, w: 480, h: 330, cotas, ...(f.title === "Tapa de tres taladros" ? { margen: [48, 44] as const } : {}) };
  function Figura({ beat }: { beat: number }) {
    const paso = beat > 0 ? f.pasos[Math.min(beat, f.pasos.length) - 1]!.dibujo : null;
    if (f.kind === "Corregir" && beat === 0) {
      // El dibujo que se entrega: con ocultas, sin el borde del escalón y con el nervio rayado.
      return (
        <Vistas {...comun} modelo={EJ_MALA_ERRONEA} cortes={l.cortes} ocultas
          resaltar={(t) => (t.geo.k === "seg" && t.geo.a[1] === 32 && t.geo.b[1] === 32 && t.tipo === "vista" ? "#ffffff" : undefined)} />
      );
    }
    if (paso === PLANO) {
      const corte = l.cortes[0]!;
      return <Vistas {...comun}>{(m) => <Traza modelo={l.modelo} corte={corte} montaje={m} en={l.vistas.find((v) => v !== corte.vista)} />}</Vistas>;
    }
    return paso ? <PasosCorte {...comun} cortes={l.cortes} beat={0} pasos={[paso]} /> : <Vistas {...comun} />;
  }
  return Figura;
});

export default function CortesEjercicios() {
  return <ExerciseNotebook id="egr5-ejercicios" title="Cortes y secciones" level="Expresión Gráfica; Tema 5" exercises={EXERCISES} figures={FIGURES} />;
}
