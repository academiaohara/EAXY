import type { InteractiveLesson } from "@/lib/lesson/types";
import { DT2_SUBTITLES } from "@/data/lessons/shared";
import { slide, diagrama } from "@/data/lessons/tec1-helpers";

export const superficiesRegladasHiperboloideDt2Lesson: InteractiveLesson = {
  slug: "superficies-regladas-hiperboloide-dt2",
  title: "2. Superficies regladas y formas curvas con rectas",
  subtitle: DT2_SUBTITLES[21],
  stage: { theme: "board" },
  steps: [
    slide("regladas", "Superficies regladas", [], diagrama("d2-1-regladas"), "visual-top"),
    slide("hiperboloide", "El hiperboloide de una hoja", [], diagrama("d2-1-hiperboloide"), "visual-top"),
  ],
};
