import type { InteractiveLesson } from "@/lib/lesson/types";
import { DT2_SUBTITLES } from "@/data/lessons/shared";
import { construccionPasos } from "@/data/lessons/construcciones-helpers";
import { slide, diagrama } from "@/data/lessons/tec1-helpers";

export const verdaderaFormaFiguraPlanaDt2Lesson: InteractiveLesson = {
  slug: "verdadera-forma-figura-plana-dt2",
  title: "2. Verdadera forma de una figura plana",
  subtitle: DT2_SUBTITLES[10],
  stage: { theme: "board" },
  steps: [
    slide("afinidad", "Proyección y abatimiento son afines", [], diagrama("d2-2-abatimiento"), "visual-top"),
    ...construccionPasos("verdadera-forma-triangulo"),
    slide("circunferencia", "Circunferencia en un plano oblicuo", [], diagrama("d2-t10-circunferencia"), "visual-top"),
  ],
};
