"use client";

import { ExerciseNotebook, type ExerciseSpec } from "../ExerciseSheet";
import { APUNTES_EXERCISES, APUNTES_FIGURES } from "./MotoresIIApuntes";

/**
 * University; Máquinas Eléctricas; Tema 5 Motores II: ejercicios resueltos en pizarra. Son los problemas de los
 * apuntes de la asignatura (`MotoresIIApuntes.tsx`), ordenados por tipo de problema (`kind`).
 */
export const EXERCISES: ExerciseSpec[] = APUNTES_EXERCISES;

export default function MotoresIIEjercicios() {
  return (
    <ExerciseNotebook
      id="me5-ejercicios"
      title="Motores II"
      level="Máquinas Eléctricas; Tema 5"
      exercises={EXERCISES}
      figures={APUNTES_FIGURES}
    />
  );
}
