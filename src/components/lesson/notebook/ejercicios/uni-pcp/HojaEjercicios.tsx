"use client";

import { ExerciseNotebook, type ExerciseSpec } from "../ExerciseSheet";
import { HOJA_EXERCISES, HOJA_FIGURES } from "./HojaApuntes";

/**
 * University; Planificación y Control de la Producción; Tema 8 Excel y bases de datos: ejercicios resueltos en
 * pizarra (`HojaApuntes.tsx`), ordenados por tipo de problema (`kind`).
 */
export const EXERCISES: ExerciseSpec[] = HOJA_EXERCISES;

export default function HojaEjercicios() {
  return (
    <ExerciseNotebook
      id="pcp8-ejercicios"
      title="Excel y bases de datos"
      level="Planificación de la Producción; Tema 8"
      exercises={EXERCISES}
      figures={HOJA_FIGURES}
    />
  );
}
