import type { InteractiveLesson } from "@/lib/lesson/types";
import { DT1_SUBTITLES } from "@/data/lessons/shared";
import { slide, diagrama } from "@/data/lessons/tec1-helpers";

export const escrituraNormalizadaDt1Lesson: InteractiveLesson = {
  slug: "escritura-normalizada-dt1",
  title: "2. Escritura estrecha y corriente",
  subtitle: DT1_SUBTITLES[17],
  stage: { theme: "board" },
  steps: [
    slide("escrituras", "Escritura A y escritura B", [], diagrama("d17-escrituras"), "visual-top"),
  ],
};
