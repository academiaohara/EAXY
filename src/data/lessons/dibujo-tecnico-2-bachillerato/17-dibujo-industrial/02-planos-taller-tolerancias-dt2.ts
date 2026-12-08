import type { InteractiveLesson } from "@/lib/lesson/types";
import { DT2_SUBTITLES } from "@/data/lessons/shared";
import { slide, diagrama } from "@/data/lessons/tec1-helpers";

export const planosTallerToleranciasDt2Lesson: InteractiveLesson = {
  slug: "planos-taller-tolerancias-dt2",
  title: "2. Planos de taller: tolerancias y ajustes",
  subtitle: DT2_SUBTITLES[17],
  stage: { theme: "board" },
  steps: [
    slide("tolerancias", "Tolerancias, ajustes y acabados", [], diagrama("d2-8-tolerancias"), "visual-top"),
  ],
};
