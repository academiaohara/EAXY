"use client";

import { ExerciseNotebook, type ExerciseSpec } from "../ExerciseSheet";
import { AGREGADO_EXERCISES, AGREGADO_FIGURES } from "./AgregadoApuntes";

/**
 * University; Planificación y Control de la Producción; Tema 3 Planificación agregada: ejercicios resueltos en
 * pizarra (`AgregadoApuntes.tsx`), ordenados por tipo de problema (`kind`).
 */
export const EXERCISES: ExerciseSpec[] = AGREGADO_EXERCISES;

export default function AgregadoEjercicios() {
  return <ExerciseNotebook id="pcp2-ejercicios" title="Planificación agregada" level="Planificación de la Producción; Tema 3" exercises={EXERCISES} figures={AGREGADO_FIGURES} />;
}
