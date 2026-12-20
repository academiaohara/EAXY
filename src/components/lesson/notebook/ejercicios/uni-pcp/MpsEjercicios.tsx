"use client";

import { ExerciseNotebook, type ExerciseSpec } from "../ExerciseSheet";
import { MPS_EXERCISES, MPS_FIGURES } from "./MpsApuntes";

/**
 * University; Planificación y Control de la Producción; Tema 4 MPS y ATP: ejercicios resueltos en pizarra
 * (`MpsApuntes.tsx`), ordenados por tipo de problema (`kind`).
 */
export const EXERCISES: ExerciseSpec[] = MPS_EXERCISES;

export default function MpsEjercicios() {
  return <ExerciseNotebook id="pcp3-ejercicios" title="MPS y ATP" level="Planificación de la Producción; Tema 4" exercises={EXERCISES} figures={MPS_FIGURES} />;
}
