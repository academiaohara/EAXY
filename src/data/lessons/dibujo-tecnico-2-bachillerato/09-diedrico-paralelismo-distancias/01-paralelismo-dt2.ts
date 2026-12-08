import type { InteractiveLesson } from "@/lib/lesson/types";
import { DT2_SUBTITLES } from "@/data/lessons/shared";
import { slide, diagrama } from "@/data/lessons/tec1-helpers";

export const paralelismoDt2Lesson: InteractiveLesson = {
  slug: "paralelismo-dt2",
  title: "1. Paralelismo",
  subtitle: DT2_SUBTITLES[9],
  stage: { theme: "board" },
  steps: [
    slide("rectas", "Rectas paralelas", [], diagrama("d2-t9-rectas-paralelas"), "visual-top"),
    slide("planos", "Plano paralelo a otro por un punto", [], diagrama("d2-t9-planos-paralelos"), "visual-top"),
    slide("recta-plano", "Recta paralela a un plano", [], diagrama("d2-t9-recta-paralela-plano"), "visual-top"),
  ],
};
