"use client";

import { ExerciseNotebook, type ExerciseSpec } from "../ExerciseSheet";
import { SECUENCIACION_EXERCISES, SECUENCIACION_FIGURES } from "./SecuenciacionApuntes";

/**
 * University; Planificación y Control de la Producción; Tema 7 Secuenciación de tareas: ejercicios resueltos en pizarra
 * (`SecuenciacionApuntes.tsx`), ordenados por tipo de problema (`kind`).
 */
export const EXERCISES: ExerciseSpec[] = SECUENCIACION_EXERCISES;

export default function SecuenciacionEjercicios() {
  return (
    <ExerciseNotebook
      id="pcp6-ejercicios"
      title="Secuenciación de tareas"
      level="Planificación de la Producción; Tema 7"
      exercises={EXERCISES}
      figures={SECUENCIACION_FIGURES}
    />
  );
}
