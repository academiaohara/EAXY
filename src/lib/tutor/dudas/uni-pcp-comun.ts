import type { Doubt, DoubtAnchor, DoubtNote, DoubtStep, ExerciseDoubts } from "../doubts";

/** Piezas comunes de las dudas de los ejercicios de Planificación y Control de la Producción (`uni-pcp1.ts` … `uni-pcp8.ts`). */

export const PCP_COURSE = "Ingeniería Industrial; Planificación y Control de la Producción";

export function paso(say: string, tex?: string, note?: DoubtNote): DoubtStep {
  return { say, ...(tex ? { tex } : {}), ...(note ? { note } : {}) };
}

/** `ejercicio` y `duda` con el prefijo del tema (`pcp1`, `pcp2`…) en los ids y el `setId` de su cuaderno. */
export function pcpDoubts(tema: string) {
  const duda = (id: string, question: string, steps: DoubtStep[], result: string, resultTex?: string): Doubt => ({
    id: `${tema}-${id}`,
    question,
    steps,
    result: { say: result, ...(resultTex ? { tex: resultTex } : {}) },
  });
  const ejercicio = (index: number, slug: string, sections: [DoubtAnchor, Doubt][]): ExerciseDoubts => ({
    id: `${tema}-${slug}`,
    setId: `${tema}-ejercicios`,
    index,
    course: PCP_COURSE,
    // Varias dudas en el mismo paso (los pasos con tabla, que hacen varias cuentas) van juntas en su sección.
    sections: sections.reduce<{ at: DoubtAnchor; doubts: Doubt[] }[]>((acc, [at, doubt]) => {
      const same = acc.find((section) => section.at === at);
      if (same) same.doubts.push(doubt);
      else acc.push({ at, doubts: [doubt] });
      return acc;
    }, []),
  });
  return { duda, ejercicio };
}
