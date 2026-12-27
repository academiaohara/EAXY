import type { InteractiveLesson } from "@/lib/lesson/types";
import { DT2_SUBTITLES } from "@/data/lessons/shared";
import { slide, diagrama } from "@/data/lessons/tec1-helpers";

export const tangentesPropiedadReflexivaDt2Lesson: InteractiveLesson = {
  slug: "tangentes-propiedad-reflexiva-dt2",
  title: "7. Propiedad reflexiva de las cónicas",
  subtitle: DT2_SUBTITLES[7],
  stage: { theme: "board" },
  steps: [
    slide("reflexiva", "Propiedad reflexiva", [], diagrama("d2-4-reflexiva"), "visual-top"),
  ],
};
