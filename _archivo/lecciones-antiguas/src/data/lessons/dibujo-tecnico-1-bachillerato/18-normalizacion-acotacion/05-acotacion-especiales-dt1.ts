import type { InteractiveLesson } from "@/lib/lesson/types";
import { DT1_SUBTITLES } from "@/data/lessons/shared";
import { slide, diagrama } from "@/data/lessons/tec1-helpers";

export const acotacionEspecialesDt1Lesson: InteractiveLesson = {
  slug: "acotacion-especiales-dt1",
  title: "5. Indicaciones especiales",
  subtitle: DT1_SUBTITLES[18],
  stage: { theme: "board" },
  steps: [
    slide("arcos", "Cuerdas, arcos y ángulos", [], diagrama("d18-arcos"), "visual-top"),
    slide("repetidos", "Elementos equidistantes y repetitivos", [], diagrama("d18-repetidos"), "visual-top"),
    slide("chaflanes", "Chaflanes y avellanados", [], diagrama("d18-chaflanes"), "visual-top"),
    slide("otras", "Otras indicaciones", [], diagrama("d18-otras"), "visual-top"),
  ],
};
