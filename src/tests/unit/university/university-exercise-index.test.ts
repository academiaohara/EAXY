import { describe, expect, it } from "vitest";
import { EXERCISES as T1 } from "@/components/lesson/notebook/ejercicios/uni-me/TransformadoresEjercicios";
import { EXERCISES as T2 } from "@/components/lesson/notebook/ejercicios/uni-me/GeneradoresIEjercicios";
import { EXERCISES as T3 } from "@/components/lesson/notebook/ejercicios/uni-me/MotoresIEjercicios";
import { EXERCISES as T4 } from "@/components/lesson/notebook/ejercicios/uni-me/GeneradoresIIEjercicios";
import { EXERCISES as T5 } from "@/components/lesson/notebook/ejercicios/uni-me/MotoresIIEjercicios";
import { EXERCISES as PCP7 } from "@/components/lesson/notebook/ejercicios/uni-pcp/ModelosLinealesEjercicios";
import { EXERCISES as PCP8 } from "@/components/lesson/notebook/ejercicios/uni-pcp/HojaEjercicios";
import { EXERCISES as PCP1 } from "@/components/lesson/notebook/ejercicios/uni-pcp/PrevisionEjercicios";
import { EXERCISES as PCP2 } from "@/components/lesson/notebook/ejercicios/uni-pcp/AgregadoEjercicios";
import { EXERCISES as PCP3 } from "@/components/lesson/notebook/ejercicios/uni-pcp/MpsEjercicios";
import { EXERCISES as PCP4 } from "@/components/lesson/notebook/ejercicios/uni-pcp/MrpEjercicios";
import { EXERCISES as PCP5 } from "@/components/lesson/notebook/ejercicios/uni-pcp/CapacidadEjercicios";
import { EXERCISES as PCP6 } from "@/components/lesson/notebook/ejercicios/uni-pcp/SecuenciacionEjercicios";
import { EXERCISES as CAL1 } from "@/components/lesson/notebook/ejercicios/uni-calc/FuncionesEjercicios";
import { EXERCISES as CAL2 } from "@/components/lesson/notebook/ejercicios/uni-calc/IntegralEjercicios";
import { EXERCISES as CAL3 } from "@/components/lesson/notebook/ejercicios/uni-calc/SeriesEjercicios";
import { EXERCISES as CAL4 } from "@/components/lesson/notebook/ejercicios/uni-calc/VariasVariablesEjercicios";
import { universitySubject } from "@/content/university/catalog";
import { UNIVERSITY_EXERCISE_INDEX } from "@/content/university/exercise-index";

const BOOKS = {
  "calculo/tema-1": CAL1,
  "calculo/tema-2": CAL2,
  "calculo/tema-3": CAL3,
  "calculo/tema-4": CAL4,
  "maquinas-electricas/tema-1": T1,
  "maquinas-electricas/tema-2": T2,
  "maquinas-electricas/tema-3": T3,
  "maquinas-electricas/tema-4": T4,
  "maquinas-electricas/tema-5": T5,
  "planificacion-produccion/tema-2": PCP1,
  "planificacion-produccion/tema-3": PCP2,
  "planificacion-produccion/tema-4": PCP3,
  "planificacion-produccion/tema-6": PCP4,
  "planificacion-produccion/tema-5": PCP5,
  "planificacion-produccion/tema-7": PCP6,
  "planificacion-produccion/tema-1": PCP7,
  "planificacion-produccion/tema-8": PCP8,
};

describe("índice de ejercicios de illi university", () => {
  it.each(Object.entries(BOOKS))("%s coincide con su cuaderno y con el catálogo", (key, book) => {
    const [asignatura, tema] = key.split("/") as [string, string];
    const index = UNIVERSITY_EXERCISE_INDEX[key]!;
    expect(index).toEqual(book.map((e) => ({ title: e.title, level: e.level, ...(e.lesson ? { lesson: e.lesson } : {}), ...(e.source ? { source: e.source } : {}), ...(e.kind ? { kind: e.kind } : {}) })));
    const topic = universitySubject(asignatura)!.topics.find((t) => t.slug === tema)!;
    expect(topic.exercises).toBe(index.length);
    for (const entry of index) {
      if (entry.lesson) expect(entry.lesson).toBeLessThanOrEqual(topic.lessons.length);
    }
  });
});
