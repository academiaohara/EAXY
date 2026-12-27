import type { InteractiveLesson } from "@/lib/lesson/types";
import { DT2_SUBTITLES } from "@/data/lessons/shared";
import { slide, diagrama } from "@/data/lessons/tec1-helpers";

export const acotacionFuncionalDt2Lesson: InteractiveLesson = {
  slug: "acotacion-funcional-dt2",
  title: "1. Acotación y acotación funcional",
  subtitle: DT2_SUBTITLES[17],
  stage: { theme: "board" },
  steps: [
    slide("elementos", "Elementos de la acotación", [], diagrama("d18-elementos"), "visual-top"),
    slide("sistemas", "Disposición de las cotas", [], diagrama("d18-sistemas"), "visual-top"),
    slide("funcional", "Acotación funcional", [], diagrama("d2-t17-acotacion-funcional"), "visual-top"),
  ],
};
