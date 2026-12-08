import type { InteractiveLesson } from "@/lib/lesson/types";
import { DT1_SUBTITLES } from "@/data/lessons/shared";
import { slide, diagrama } from "@/data/lessons/tec1-helpers";

export const rotulacionManoPlantillaDt1Lesson: InteractiveLesson = {
  slug: "rotulacion-mano-plantilla-dt1",
  title: "3. Rotulación a mano y con plantilla",
  subtitle: DT1_SUBTITLES[17],
  stage: { theme: "board" },
  steps: [
    slide("mano", "Rotulación a mano", [], diagrama("d17-mano"), "visual-top"),
    slide("plantilla", "Rotulación con plantilla", [], diagrama("d17-plantilla"), "visual-top"),
  ],
};
