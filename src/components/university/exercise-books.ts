import type { ComponentType } from "react";
import TransformadoresEjercicios from "@/components/lesson/notebook/ejercicios/uni-me/TransformadoresEjercicios";
import GeneradoresIEjercicios from "@/components/lesson/notebook/ejercicios/uni-me/GeneradoresIEjercicios";
import MotoresIEjercicios from "@/components/lesson/notebook/ejercicios/uni-me/MotoresIEjercicios";
import GeneradoresIIEjercicios from "@/components/lesson/notebook/ejercicios/uni-me/GeneradoresIIEjercicios";
import MotoresIIEjercicios from "@/components/lesson/notebook/ejercicios/uni-me/MotoresIIEjercicios";
import PrevisionEjercicios from "@/components/lesson/notebook/ejercicios/uni-pcp/PrevisionEjercicios";
import AgregadoEjercicios from "@/components/lesson/notebook/ejercicios/uni-pcp/AgregadoEjercicios";
import MpsEjercicios from "@/components/lesson/notebook/ejercicios/uni-pcp/MpsEjercicios";
import MrpEjercicios from "@/components/lesson/notebook/ejercicios/uni-pcp/MrpEjercicios";
import CapacidadEjercicios from "@/components/lesson/notebook/ejercicios/uni-pcp/CapacidadEjercicios";
import SecuenciacionEjercicios from "@/components/lesson/notebook/ejercicios/uni-pcp/SecuenciacionEjercicios";
import ModelosLinealesEjercicios from "@/components/lesson/notebook/ejercicios/uni-pcp/ModelosLinealesEjercicios";
import HojaEjercicios from "@/components/lesson/notebook/ejercicios/uni-pcp/HojaEjercicios";
import FuncionesEjercicios from "@/components/lesson/notebook/ejercicios/uni-calc/FuncionesEjercicios";
import IntegralEjercicios from "@/components/lesson/notebook/ejercicios/uni-calc/IntegralEjercicios";
import SeriesEjercicios from "@/components/lesson/notebook/ejercicios/uni-calc/SeriesEjercicios";
import VariasVariablesEjercicios from "@/components/lesson/notebook/ejercicios/uni-calc/VariasVariablesEjercicios";
import { universitySubject } from "@/content/university/catalog";

/** Cuaderno de ejercicios resueltos de cada tema, por `asignatura/tema`. */
export const EXERCISE_BOOKS: Record<string, ComponentType> = {
  "calculo/tema-1": FuncionesEjercicios,
  "calculo/tema-2": IntegralEjercicios,
  "calculo/tema-3": SeriesEjercicios,
  "calculo/tema-4": VariasVariablesEjercicios,
  "maquinas-electricas/tema-1": TransformadoresEjercicios,
  "maquinas-electricas/tema-2": GeneradoresIEjercicios,
  "maquinas-electricas/tema-3": MotoresIEjercicios,
  "maquinas-electricas/tema-4": GeneradoresIIEjercicios,
  "maquinas-electricas/tema-5": MotoresIIEjercicios,
  "planificacion-produccion/tema-2": PrevisionEjercicios,
  "planificacion-produccion/tema-3": AgregadoEjercicios,
  "planificacion-produccion/tema-4": MpsEjercicios,
  "planificacion-produccion/tema-6": MrpEjercicios,
  "planificacion-produccion/tema-5": CapacidadEjercicios,
  "planificacion-produccion/tema-7": SecuenciacionEjercicios,
  "planificacion-produccion/tema-1": ModelosLinealesEjercicios,
  "planificacion-produccion/tema-8": HojaEjercicios,
};

export const findExerciseBook = (asignatura: string, tema: string) => {
  const subject = universitySubject(asignatura);
  const topic = subject?.topics.find((t) => t.slug === tema);
  const Book = EXERCISE_BOOKS[`${asignatura}/${tema}`];
  return subject && topic && Book ? { subject, topic, Book } : null;
};

