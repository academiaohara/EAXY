import type { InteractiveLesson } from "@/lib/lesson/types";
import { DT2_SUBTITLES } from "@/data/lessons/shared";
import { slide, diagrama } from "@/data/lessons/tec1-helpers";

export const angulosCompasDt2Lesson: InteractiveLesson = {
  slug: "angulos-compas-dt2",
  title: "2. Construcción de ángulos con el compás",
  subtitle: DT2_SUBTITLES[1],
  stage: { theme: "board" },
  steps: [
    slide("angulos", "Ángulos con el compás", [], diagrama("d2-t1-angulos"), "visual-top"),
  ],
};
