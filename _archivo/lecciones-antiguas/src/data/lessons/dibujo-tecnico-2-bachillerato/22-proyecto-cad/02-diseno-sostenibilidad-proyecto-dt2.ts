import type { InteractiveLesson } from "@/lib/lesson/types";
import { DT2_SUBTITLES } from "@/data/lessons/shared";
import { slide, diagrama } from "@/data/lessons/tec1-helpers";

export const disenoSostenibilidadProyectoDt2Lesson: InteractiveLesson = {
  slug: "diseno-sostenibilidad-proyecto-dt2",
  title: "2. Diseño, proyecto y sostenibilidad",
  subtitle: DT2_SUBTITLES[22],
  stage: { theme: "board" },
  steps: [
    slide("proyecto", "Fases del proyecto y ciclo de vida", [], diagrama("d2-8-proyecto"), "visual-top"),
  ],
};
