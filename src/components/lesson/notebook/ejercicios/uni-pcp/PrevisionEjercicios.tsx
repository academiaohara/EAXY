"use client";

import { ExerciseNotebook, type ExerciseSpec } from "../ExerciseSheet";
import { PREVISION_EXERCISES, PREVISION_FIGURES } from "./PrevisionApuntes";

/**
 * University; Planificación y Control de la Producción; Tema 2 Previsión de la demanda: ejercicios resueltos en
 * pizarra (`PrevisionApuntes.tsx`), ordenados por tipo de problema (`kind`).
 */
export const EXERCISES: ExerciseSpec[] = PREVISION_EXERCISES;

export default function PrevisionEjercicios() {
  return <ExerciseNotebook id="pcp1-ejercicios" title="Previsión de la demanda" level="Planificación de la Producción; Tema 2" exercises={EXERCISES} figures={PREVISION_FIGURES} />;
}
