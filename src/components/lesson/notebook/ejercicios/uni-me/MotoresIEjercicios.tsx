"use client";

import { ExerciseNotebook, type ExerciseSpec } from "../ExerciseSheet";
import { APUNTES_EXERCISES, APUNTES_FIGURES } from "./MotoresApuntes";

/**
 * University; Máquinas Eléctricas; Tema 3 Motores I: ejercicios resueltos en pizarra. Son los problemas de los
 * apuntes de la asignatura (`MotoresApuntes.tsx`), ordenados por tipo de problema (`kind`).
 */
export const EXERCISES: ExerciseSpec[] = APUNTES_EXERCISES;

export default function MotoresIEjercicios() {
  return (
    <ExerciseNotebook
      id="me3-ejercicios"
      title="Motores I"
      level="Máquinas Eléctricas; Tema 3"
      exercises={EXERCISES}
      figures={APUNTES_FIGURES}
    />
  );
}
