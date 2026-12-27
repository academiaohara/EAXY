"use client";

import { ExerciseNotebook, type ExerciseSpec } from "../ExerciseSheet";
import { MODELOS_EXERCISES, MODELOS_FIGURES } from "./ModelosApuntes";

/**
 * University; Planificación y Control de la Producción; Tema 1 Modelos lineales: ejercicios resueltos en pizarra
 * (`ModelosApuntes.tsx`), ordenados por tipo de problema (`kind`).
 */
export const EXERCISES: ExerciseSpec[] = MODELOS_EXERCISES;

export default function ModelosLinealesEjercicios() {
  return (
    <ExerciseNotebook
      id="pcp7-ejercicios"
      title="Modelos lineales"
      level="Planificación de la Producción; Tema 1"
      exercises={EXERCISES}
      figures={MODELOS_FIGURES}
    />
  );
}
