import type { InteractiveLesson } from "@/lib/lesson/types";
import { DT2_SUBTITLES } from "@/data/lessons/shared";
import { slide, diagrama } from "@/data/lessons/tec1-helpers";

export const figurasInversasDt2Lesson: InteractiveLesson = {
  slug: "figuras-inversas-dt2",
  title: "7. Figuras inversas: rectas y circunferencias",
  subtitle: DT2_SUBTITLES[4],
  stage: { theme: "board" },
  steps: [
    slide("figuras", "Inversa de una recta y de una circunferencia", [], diagrama("d2-t4-inversion-figuras"), "visual-top"),
  ],
};
