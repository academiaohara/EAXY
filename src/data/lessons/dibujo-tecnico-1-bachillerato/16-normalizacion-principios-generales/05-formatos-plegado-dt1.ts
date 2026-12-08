import type { InteractiveLesson } from "@/lib/lesson/types";
import { DT1_SUBTITLES } from "@/data/lessons/shared";
import { slide, diagrama } from "@/data/lessons/tec1-helpers";

export const formatosPlegadoDt1Lesson: InteractiveLesson = {
  slug: "formatos-plegado-dt1",
  title: "5. Formatos y doblado de planos",
  subtitle: DT1_SUBTITLES[16],
  stage: { theme: "board" },
  steps: [
    slide("formatos", "La serie A", [], diagrama("d16-formatos"), "visual-top"),
    slide("recuadro", "Recuadro y cuadro de rotulación", [], diagrama("d16-recuadro"), "visual-top"),
    slide("plegado", "Doblado de planos", [], diagrama("d16-plegado"), "visual-top"),
  ],
};
