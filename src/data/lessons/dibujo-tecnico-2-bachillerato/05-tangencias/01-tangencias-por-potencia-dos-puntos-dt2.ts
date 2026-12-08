import type { InteractiveLesson } from "@/lib/lesson/types";
import { DT2_SUBTITLES } from "@/data/lessons/shared";
import { construccionPasos } from "@/data/lessons/construcciones-helpers";
import { slide, diagrama } from "@/data/lessons/tec1-helpers";

export const tangenciasPorPotenciaDosPuntosDt2Lesson: InteractiveLesson = {
  slug: "tangencias-por-potencia-dos-puntos-dt2",
  title: "1. Tangencias por potencia: dos puntos",
  subtitle: DT2_SUBTITLES[5],
  stage: { theme: "board" },
  steps: [
    slide("apolonio", "El problema de Apolonio", [], diagrama("d2-3-apolonio"), "visual-top"),
    slide("idea", "Por dos puntos y tangente a una recta", [], diagrama("d2-3-ppr"), "visual-top"),
    ...construccionPasos("tangentes-dos-puntos-recta"),
    slide("ppc", "Por dos puntos y tangente a una circunferencia", [], diagrama("d2-t5-ppc"), "visual-top"),
  ],
};
