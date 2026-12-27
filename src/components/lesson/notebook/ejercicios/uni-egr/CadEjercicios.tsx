"use client";

import { ExerciseNotebook, type ExerciseFigure, type ExerciseSpec } from "../ExerciseSheet";
import { EJ } from "../../uni-egr/tema8";
import { Plano, cajaDe } from "../../uni-egr/tema8-piezas";

type Ficha = Pick<ExerciseSpec, "title" | "level" | "lesson" | "kind" | "statement" | "answer">;

/** Guion bajo literal: sin el espacio de ancho cero, la letra a mano lo lee como subíndice (ACAD_ISO04W100). */
const GUION = "_\u200b";

/** En el mismo orden que `EJ`. */
const FICHAS: Ficha[] = [
  { title: "Taco escalonado por capas", level: "basico", lesson: 1, kind: "Capas",
    statement: "Dibuja en Modelo el alzado y la planta del taco de la figura (100 × 60 × 36, escalón a 16 de altura desde x = 62 y taladro vertical pasante Ø18, con el centro a 28 del extremo izquierdo y a 30 del borde de delante). Usa las capas Aristas, Ejes, Ocultas y Cotas con su color, grosor y tipo de línea.",
    answer: "Contorno en Aristas; cruz y eje en Ejes; paredes del taladro en Ocultas; medidas en Cotas" },
  { title: "Brida ovalada con tangentes", level: "medio", lesson: 2, kind: "Construcción y edición",
    statement: "Construye el contorno de la brida: centro de radio 35 con agujero Ø36, dos orejas de radio 20 con agujeros Ø16, a 110 entre centros, unidas por rectas tangentes.",
    answer: "Ejes, círculos, 4 tangentes (LINEA con referencia Tangente y SIMETRIA) y RECORTA" },
  { title: "Placa con empalmes y taladros", level: "basico", lesson: 2, kind: "Construcción y edición",
    statement: "Dibuja la placa de 130 × 84 con las esquinas de radio 12, cuatro taladros Ø11 concéntricos con ellas y un agujero central Ø44.",
    answer: "RECTANG, EMPALME R12, CIRCULO y SIMETRIA; centros a 106 × 60 y agujero central en (65, 42)" },
  { title: "Casquillo con brida en corte", level: "reto", lesson: 2, kind: "Corte y rayado",
    statement: "Dibuja en corte el casquillo: brida Ø90 y 14 de ancho; cuello Ø56 hasta un largo total de 38; taladro pasante Ø26 y, por el lado de la brida, una caja Ø44 de 9 de fondo.",
    answer: "Medio perfil, SIMETRIA, tres aristas de fondo y SOMBREADO de las dos mitades" },
  { title: "Escala y ventana de una pletina", level: "medio", lesson: 3, kind: "Espacio papel",
    statement: "La pletina de la figura mide 280 de alto y 80 de ancho; su perfil tiene 40 de espesor y queda a 40 del alzado. Prepara el plano en un A4 vertical con márgenes de 20 a la izquierda y 10 en los demás lados y cajetín de 40. Elige la escala normalizada, abre la ventana y acota.",
    answer: "Escala 1:2 (80 × 140 en papel); las cotas dicen 280, 80, 200, 40, Ø36 y Ø30" },
  { title: "Plano de examen completo", level: "reto", lesson: 4, kind: "Examen completo",
    statement: "Haz el plano de la chapa de 120 × 70 × 10 con dos taladros Ø12 a 90 entre centros y un agujero central Ø32, los tres sobre el eje largo de la planta: alzado y planta, A4 vertical con cajetín, acotado en el papel, escala normalizada, DWG y PDF.",
    answer: "Escala 1:1; vistas de 120 × 110; DWG con el nombre pedido y PDF sin marcos" },
];

export const EXERCISES: ExerciseSpec[] = FICHAS.map((f, k) => ({
  ...f,
  datos: true,
  steps: EJ[k]!.pasos.map((p, i) => ({ say: p.say.replaceAll("_", GUION), fig: { from: i } })),
}));

export const FIGURES: (ExerciseFigure | null)[] = EXERCISES.map((e, k) => {
  const ej = EJ[k]!;
  const grupos = ej.pasos.map((p) => p.items);
  const todo = grupos.flat();
  function Figura({ beat }: { beat: number }) {
    if (beat === 0) return <Plano grupos={[ej.dado]} label={`Datos: ${e.title}`} />;
    // Un paso sin trazado nuevo conserva marcado el anterior.
    const hechos = ej.pasos.slice(0, beat);
    const fuera = new Set(hechos.map((p) => p.quita));
    return <Plano grupos={grupos.slice(0, beat).map((g, i) => (fuera.has(i) ? [] : g)).filter((g) => g.length > 0)} caja={cajaDe(todo)} label={`Lámina: ${e.title}`} />;
  }
  return Figura;
});

export default function CadEjercicios() {
  return <ExerciseNotebook id="egr8-ejercicios" title="Plano en CAD" level="Expresión Gráfica; Tema 8" exercises={EXERCISES} figures={FIGURES} />;
}
