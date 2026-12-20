"use client";

import { ExerciseNotebook, type ExerciseSpec } from "../ExerciseSheet";
import { CAPACIDAD_EXERCISES, CAPACIDAD_FIGURES } from "./CapacidadApuntes";

/**
 * University; Planificación y Control de la Producción; Tema 5 Capacidad: ejercicios resueltos en pizarra
 * (`CapacidadApuntes.tsx`), ordenados por tipo de problema (`kind`).
 */
export const EXERCISES: ExerciseSpec[] = CAPACIDAD_EXERCISES;

export default function CapacidadEjercicios() {
  return (
    <ExerciseNotebook
      id="pcp5-ejercicios"
      title="Capacidad"
      level="Planificación de la Producción; Tema 5"
      exercises={EXERCISES}
      figures={CAPACIDAD_FIGURES}
    />
  );
}
