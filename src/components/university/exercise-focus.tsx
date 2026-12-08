"use client";

import { ExerciseFocus } from "@/components/lesson/notebook/ejercicios/ExerciseSheet";

/** Muestra solo un ejercicio (desde 0) del cuaderno que va dentro. */
export function FocusedExercise({ only, children }: { only: number; children: React.ReactNode }) {
  return <ExerciseFocus.Provider value={only}>{children}</ExerciseFocus.Provider>;
}
