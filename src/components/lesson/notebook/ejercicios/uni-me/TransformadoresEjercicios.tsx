"use client";

import { ExerciseNotebook, type ExerciseSpec } from "../ExerciseSheet";
import { APUNTES_EXERCISES, APUNTES_FIGURES } from "./TransformadoresApuntes";

/**
 * University; Máquinas Eléctricas; Tema 1 Transformadores: ejercicios resueltos en pizarra. Son los problemas de los apuntes
 * de la asignatura (`TransformadoresApuntes.tsx`), ordenados por tipo de problema (`kind`).
 */
export const EXERCISES: ExerciseSpec[] = APUNTES_EXERCISES;

export default function TransformadoresEjercicios() {
  return (
    <ExerciseNotebook
      id="me1-ejercicios"
      title="Transformadores"
      level="Máquinas Eléctricas · Tema 1"
      exercises={EXERCISES}
      figures={APUNTES_FIGURES}
    />
  );
}
