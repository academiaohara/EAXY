"use client";

import { ExerciseNotebook, type ExerciseSpec } from "../ExerciseSheet";
import { APUNTES_EXERCISES, APUNTES_FIGURES } from "./GeneradoresApuntes";

/**
 * University; Máquinas Eléctricas; Tema 2 Generadores I: ejercicios resueltos en pizarra. Son los problemas de los
 * apuntes de la asignatura (`GeneradoresApuntes.tsx`), ordenados por tipo de problema (`kind`).
 */
export const EXERCISES: ExerciseSpec[] = APUNTES_EXERCISES;

export default function GeneradoresIEjercicios() {
  return (
    <ExerciseNotebook
      id="me2-ejercicios"
      title="Generadores I"
      level="Máquinas Eléctricas; Tema 2"
      exercises={EXERCISES}
      figures={APUNTES_FIGURES}
    />
  );
}
