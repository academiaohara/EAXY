import type { ComponentType } from "react";
import TransformadoresEjercicios from "@/components/lesson/notebook/ejercicios/uni-me/TransformadoresEjercicios";
import GeneradoresIEjercicios from "@/components/lesson/notebook/ejercicios/uni-me/GeneradoresIEjercicios";
import MotoresIEjercicios from "@/components/lesson/notebook/ejercicios/uni-me/MotoresIEjercicios";
import GeneradoresIIEjercicios from "@/components/lesson/notebook/ejercicios/uni-me/GeneradoresIIEjercicios";
import MotoresIIEjercicios from "@/components/lesson/notebook/ejercicios/uni-me/MotoresIIEjercicios";
import { universitySubject } from "@/content/university/catalog";

/** Cuaderno de ejercicios resueltos de cada tema, por `asignatura/tema`. */
export const EXERCISE_BOOKS: Record<string, ComponentType> = {
  "maquinas-electricas/tema-1": TransformadoresEjercicios,
  "maquinas-electricas/tema-2": GeneradoresIEjercicios,
  "maquinas-electricas/tema-3": MotoresIEjercicios,
  "maquinas-electricas/tema-4": GeneradoresIIEjercicios,
  "maquinas-electricas/tema-5": MotoresIIEjercicios,
};

export const findExerciseBook = (asignatura: string, tema: string) => {
  const subject = universitySubject(asignatura);
  const topic = subject?.topics.find((t) => t.slug === tema);
  const Book = EXERCISE_BOOKS[`${asignatura}/${tema}`];
  return subject && topic && Book ? { subject, topic, Book } : null;
};

