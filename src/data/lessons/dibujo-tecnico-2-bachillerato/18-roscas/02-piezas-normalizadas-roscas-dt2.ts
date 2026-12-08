import type { InteractiveLesson } from "@/lib/lesson/types";
import { DT2_SUBTITLES } from "@/data/lessons/shared";
import { slide, diagrama } from "@/data/lessons/tec1-helpers";

export const piezasNormalizadasRoscasDt2Lesson: InteractiveLesson = {
  slug: "piezas-normalizadas-roscas-dt2",
  title: "2. Representación de roscas y uniones",
  subtitle: DT2_SUBTITLES[18],
  stage: { theme: "board" },
  steps: [
    slide("roscas", "Representación de roscas", [], diagrama("d2-8-roscas"), "visual-top"),
    slide("union", "Unión de piezas roscadas en corte", [], diagrama("d2-t18-union"), "visual-top"),
  ],
};
