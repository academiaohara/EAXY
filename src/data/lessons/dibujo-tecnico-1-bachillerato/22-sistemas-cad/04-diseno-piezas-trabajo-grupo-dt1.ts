import type { InteractiveLesson } from "@/lib/lesson/types";
import { DT1_SUBTITLES } from "@/data/lessons/shared";
import { slide, diagrama } from "@/data/lessons/tec1-helpers";

export const disenoPiezasTrabajoGrupoDt1Lesson: InteractiveLesson = {
  slug: "diseno-piezas-trabajo-grupo-dt1",
  title: "4. Diseño paramétrico y trabajo en grupo",
  subtitle: DT1_SUBTITLES[22],
  stage: { theme: "board" },
  steps: [
    slide("parametrico", "Piezas paramétricas", [], diagrama("d22-parametrico"), "visual-top"),
    slide("colaboracion", "Trabajo en grupo", [], diagrama("d22-colaboracion"), "visual-top"),
  ],
};
