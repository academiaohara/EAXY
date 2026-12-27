import type { InteractiveLesson } from "@/lib/lesson/types";
import { DT2_SUBTITLES } from "@/data/lessons/shared";
import { construccionPasos } from "@/data/lessons/construcciones-helpers";
import { slide, diagrama } from "@/data/lessons/tec1-helpers";

export const trazadosFundamentalesDt2Lesson: InteractiveLesson = {
  slug: "trazados-fundamentales-dt2",
  title: "1. Trazados fundamentales en el plano",
  subtitle: DT2_SUBTITLES[1],
  stage: { theme: "board" },
  steps: [
    ...construccionPasos("terna-pitagorica"),
    ...construccionPasos("recta-concurrente-inaccesible"),
    ...construccionPasos("bisectriz-vertice-inaccesible"),
    slide("mixtilineo", "Bisectriz de un ángulo mixtilíneo", [], diagrama("d2-t1-mixtilineo"), "visual-top"),
  ],
};
