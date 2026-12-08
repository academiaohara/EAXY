import type { InteractiveLesson } from "@/lib/lesson/types";
import { DT1_SUBTITLES } from "@/data/lessons/shared";
import { construccionPasos } from "@/data/lessons/construcciones-helpers";
import { slide, diagrama } from "@/data/lessons/tec1-helpers";

export const sistemaConicoFrontalDt1Lesson: InteractiveLesson = {
  slug: "sistema-conico-frontal-dt1",
  title: "2. Perspectiva frontal",
  subtitle: DT1_SUBTITLES[21],
  stage: { theme: "board" },
  steps: [
    slide("frontal", "Perspectiva frontal de un cubo", [], diagrama("d21-frontal"), "visual-top"),
    ...construccionPasos("conico-cuadrado-frontal"),
  ],
};
