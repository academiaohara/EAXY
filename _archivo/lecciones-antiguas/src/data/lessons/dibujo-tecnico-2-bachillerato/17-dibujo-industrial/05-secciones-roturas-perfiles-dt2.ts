import type { InteractiveLesson } from "@/lib/lesson/types";
import { DT2_SUBTITLES } from "@/data/lessons/shared";
import { slide, diagrama } from "@/data/lessons/tec1-helpers";

export const seccionesRoturasPerfilesDt2Lesson: InteractiveLesson = {
  slug: "secciones-roturas-perfiles-dt2",
  title: "5. Secciones, roturas y perfiles",
  subtitle: DT2_SUBTITLES[17],
  stage: { theme: "board" },
  steps: [
    slide("secciones", "Secciones y roturas", [], diagrama("d2-8-secciones"), "visual-top"),
  ],
};
