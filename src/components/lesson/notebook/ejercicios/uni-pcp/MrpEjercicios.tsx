"use client";

import { ExerciseNotebook, type ExerciseSpec } from "../ExerciseSheet";
import { MRP_EXERCISES, MRP_FIGURES } from "./MrpApuntes";

/**
 * University; Planificación y Control de la Producción; Tema 6 MRP: ejercicios resueltos en pizarra
 * (`MrpApuntes.tsx`), ordenados por tipo de problema (`kind`).
 */
export const EXERCISES: ExerciseSpec[] = MRP_EXERCISES;

export default function MrpEjercicios() {
  return <ExerciseNotebook id="pcp4-ejercicios" title="MRP" level="Planificación de la Producción; Tema 6" exercises={EXERCISES} figures={MRP_FIGURES} />;
}
