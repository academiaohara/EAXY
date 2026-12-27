import type { InteractiveLesson } from "@/lib/lesson/types";
import { DT2_SUBTITLES } from "@/data/lessons/shared";
import { slide, diagrama } from "@/data/lessons/tec1-helpers";

export const modeladoParametricoRestriccionesDt2Lesson: InteractiveLesson = {
  slug: "modelado-parametrico-restricciones-dt2",
  title: "3. Modelado paramétrico: croquis y restricciones",
  subtitle: DT2_SUBTITLES[22],
  stage: { theme: "board" },
  steps: [
    slide("croquis", "Croquis y restricciones", [], diagrama("d2-9-croquis"), "visual-top"),
    slide("operaciones", "Extrusión, revolución y barrido", [], diagrama("d2-9-operaciones"), "visual-top"),
  ],
};
