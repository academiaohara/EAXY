import type { Doubt, ExerciseDoubts } from "@/lib/tutor/doubts";

/** Ejercicios de las lecciones descritas con datos: cada paso lleva su cuenta, su frase y la duda que despierta. */
export type EjExtra = {
  set: string;
  title: string;
  level: "basico" | "medio" | "reto";
  lesson: number;
  kind: string;
  statement: string;
  /** [cuenta, frase, pregunta, respuesta, conclusión] */
  steps: [string, string, string, string, string][];
  answer: string;
  answerTex: string;
};

export const delLibro = (datos: readonly EjExtra[], set: string) =>
  datos.filter((e) => e.set === set).map(({ title, level, lesson, kind, statement, steps, answer, answerTex }) => ({
    title, level, lesson, kind, statement, answer, answerTex, steps: steps.map(([tex, say]) => ({ tex, say })),
  }));

export const delIndice = (datos: readonly EjExtra[], set: string) =>
  datos.filter((e) => e.set === set).map(({ title, level, lesson, kind }) => ({ title, level, lesson, kind }));

export function dudasExtra(datos: readonly EjExtra[], set: string, desde: number, course: string): ExerciseDoubts[] {
  return datos.filter((e) => e.set === set).map((e, i) => ({
    id: `${set}-x${i}`,
    setId: set,
    index: desde + i,
    course,
    sections: e.steps.map(([, , question, say, result], k) => {
      const doubt: Doubt = { id: `${set}-x${i}-${k}`, question, steps: [{ say }], result: { say: result } };
      return { at: k + 1, doubts: [doubt] };
    }),
  }));
}
