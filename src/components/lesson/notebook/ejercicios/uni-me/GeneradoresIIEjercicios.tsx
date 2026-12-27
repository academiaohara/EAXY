"use client";

import { ExerciseNotebook, type ExerciseSpec } from "../ExerciseSheet";
import { APUNTES_EXERCISES, APUNTES_FIGURES } from "./GeneradoresIIApuntes";

/**
 * University; Máquinas Eléctricas; Tema 4 Generadores II: ejercicios resueltos en pizarra. Son los problemas de los
 * apuntes de la asignatura (`GeneradoresIIApuntes.tsx`), ordenados por tipo de problema (`kind`).
 */
export const EXERCISES: ExerciseSpec[] = APUNTES_EXERCISES;

export default function GeneradoresIIEjercicios() {
  return (
    <ExerciseNotebook
      id="me4-ejercicios"
      title="Generadores II"
      level="Máquinas Eléctricas; Tema 4"
      exercises={EXERCISES}
      figures={APUNTES_FIGURES}
    />
  );
}
