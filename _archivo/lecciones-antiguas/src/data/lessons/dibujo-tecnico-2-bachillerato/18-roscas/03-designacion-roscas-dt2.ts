import type { InteractiveLesson } from "@/lib/lesson/types";
import { DT2_SUBTITLES } from "@/data/lessons/shared";
import { slide, diagrama } from "@/data/lessons/tec1-helpers";

export const designacionRoscasDt2Lesson: InteractiveLesson = {
  slug: "designacion-roscas-dt2",
  title: "3. Designación abreviada",
  subtitle: DT2_SUBTITLES[18],
  stage: { theme: "board" },
  steps: [
    slide("designacion", "Cómo se designa una rosca", [], diagrama("d2-t18-designacion"), "visual-top"),
  ],
};
