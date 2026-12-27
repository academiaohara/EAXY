"use client";

import { FIGURAS_EGR } from "../../uni-extra/egr";
import { delLibro } from "../../uni-extra/ejercicios";
import { EJ_EGR } from "../../uni-extra/ej-egr";
import { ExerciseNotebook, type ExerciseFigure, type ExerciseSpec } from "../ExerciseSheet";
import { LAMINAS } from "../../uni-egr/tema6";
import { TINTA } from "../../uni-egr/linea";
import { PorPasos } from "../../uni-egr/tema6-piezas";
import { Pieza3D } from "../../uni-egr/visor";

type Ficha = Pick<ExerciseSpec, "title" | "level" | "lesson" | "kind" | "statement" | "answer"> & { tex?: Record<number, string> };

/** En el mismo orden que `LAMINAS`. */
const FICHAS: Ficha[] = [
  { title: "Guía con resalte", level: "basico", lesson: 1, kind: "Cotas necesarias",
    statement: "Las vistas de la guía están sin cotas. Acótala según normas, con las medidas necesarias y ninguna más. El largo total es 80; el resto se mide en el dibujo, que está a escala.",
    answer: "Totales 80, 36 y 44; base 14; resalte de 36 a 20 de la izquierda" },
  { title: "Escuadra taladrada", level: "basico", lesson: 1, kind: "Cotas necesarias",
    statement: "Acota la escuadra en L. Debe quedar claro el tamaño de cada ala y dónde va el taladro. El largo total es 70; el resto se mide en el dibujo, que está a escala.",
    answer: "70, 50 y 40; espesores 12 y 14; taladro Ø12 a 48" },
  { title: "Tapa con seis taladros", level: "medio", lesson: 2, kind: "Símbolos",
    statement: "Acota la tapa de revolución, que tiene un agujero escalonado y seis taladros iguales repartidos en un círculo. El plato mide 100 de diámetro; el resto se mide en el dibujo, que está a escala.",
    answer: "Ø100, Ø60, Ø36 y Ø24; largos 30, 12 y 10; 6 × Ø11 en Ø80" },
  { title: "Taco con agujero roscado", level: "medio", lesson: 2, kind: "Símbolos",
    statement: "El taco cilíndrico tiene un agujero ciego roscado. Acota la pieza y la rosca. El taco mide 46 de diámetro; el resto se mide en el dibujo, que está a escala.",
    answer: "Ø46 × 40; M16 con 18 de rosca y 30 de agujero" },
  { title: "Brida ovalada", level: "medio", lesson: 3, kind: "Colocación",
    statement: "Acota la brida ovalada sobre el alzado cortado y la planta, poniendo cada cota donde mejor se lea. Entre los dos taladros hay 84; el resto se mide en el dibujo, que está a escala.",
    answer: "34 y 12; Ø40 y Ø22; 84 entre taladros 2 × Ø12; R14 y R28" },
  { title: "Soporte de un eje", level: "reto", lesson: 3, kind: "Colocación",
    statement: "Acota el soporte: una base con dos taladros y una pared con cabeza redonda donde apoya el eje. La base mide 60 de ancho; el resto se mide en el dibujo, que está a escala.",
    answer: "Base 60 × 50 × 12; pared 16; eje a 50; R22 y Ø24; taladros 2 × Ø10" },
  { title: "Escala y cotas de un casquillo", level: "basico", lesson: 4, kind: "Escala",
    statement: "En la lámina, el largo del casquillo mide 54 mm y su medida real es 108 mm. Indica la escala y acota la pieza. En el papel, el plato mide 38 mm de diámetro y 8 mm de grueso; el cuerpo, 26 mm de diámetro, y el agujero, 16 mm.",
    tex: { 0: String.raw`\dfrac{54}{108} = \dfrac{1}{2}` },
    answer: "Escala 1:2; 108 y 16; Ø76, Ø52 y Ø32" },
  { title: "Manivela de dos ojos", level: "reto", lesson: 4, kind: "Lámina completa",
    statement: "Dibuja las vistas de la manivela, con los cortes necesarios, y acótala según normas. Los dos ojos y el brazo apoyan en la misma cara. El ojo grande tiene 48 de diámetro, 36 de alto y un agujero pasante de 28; el pequeño, 24 de diámetro, 20 de alto y un agujero pasante de 12. Hay 100 entre centros. El brazo, de 12 de espesor, es tangente a los dos ojos.",
    answer: "Alzado cortado y planta; 100 entre centros; Ø48, Ø24, Ø28 y Ø12; alturas 36, 20 y 12" },
  { title: "Cuerpo con agujero escalonado", level: "reto", lesson: 4, kind: "Lámina completa",
    statement: "Representa el cuerpo con las vistas y el corte que mejor lo definan y acótalo. La base es de 90 × 56 × 16, con dos taladros pasantes de 11 de diámetro a 66 entre centros. Encima, centrado, hay un cilindro de 48 de diámetro; la altura total es 52. El agujero central, pasante, tiene 18 de diámetro y se ensancha a 32 en los 18 de arriba.",
    answer: "90 × 56 × 52, base 16; Ø48, Ø32 (18) y Ø18; 66 entre taladros 2 × Ø11" },
];

export const EXERCISES: ExerciseSpec[] = [
  ...FICHAS.map(({ tex, ...f }, k) => ({
  ...f,
  datos: true,
  steps: LAMINAS[k]!.pasos.map((p, i) => ({ say: p.say, ...(tex?.[i] ? { tex: tex[i] } : {}), fig: { from: i } })),
  } satisfies ExerciseSpec)),
  ...delLibro(EJ_EGR, "egr6-ejercicios"),
];

export const FIGURES: (ExerciseFigure | null)[] = EXERCISES.map((e, k) => {
  const l = LAMINAS[k];
  if (!l) return FIGURAS_EGR[e.title] ?? null;
  const grupos = [[], ...l.pasos.map((p) => p.cotas ?? [])];
  function Figura({ beat }: { beat: number }) {
    // Si se piden las vistas, el enunciado enseña la pieza en 3D y no la lámina resuelta.
    if (e.kind === "Lámina completa" && beat === 0)
      return (
        <svg viewBox="0 0 480 320" role="img" aria-label={`Pieza en 3D: ${e.title}`} className="nb-graph" style={{ background: TINTA.papel, borderRadius: 14 }}>
          <Pieza3D modelo={l.modelo} az={32} el={32} w={480} h={320} />
        </svg>
      );
    return <PorPasos d={l} beat={beat} label={`Lámina: ${e.title}`} grupos={grupos} />;
  }
  return Figura;
});

export default function AcotacionEjercicios() {
  return <ExerciseNotebook id="egr6-ejercicios" title="Acotación" level="Expresión Gráfica; Tema 6" exercises={EXERCISES} figures={FIGURES} />;
}
