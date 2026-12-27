import type { InteractiveLesson } from "@/lib/lesson/types";
import { DT2_SUBTITLES } from "@/data/lessons/shared";
import { slide, diagrama } from "@/data/lessons/tec1-helpers";

export const modeloPlanosFabricacionDt2Lesson: InteractiveLesson = {
  slug: "modelo-planos-fabricacion-dt2",
  title: "4. Del modelo 3D a los planos y a la fabricación",
  subtitle: DT2_SUBTITLES[22],
  stage: { theme: "board" },
  steps: [
    slide("vistas", "Del modelo a las vistas", [], diagrama("d2-9-vistas"), "visual-top"),
    slide("fabricacion", "Del modelo a la fabricación", [], diagrama("d2-9-fabricacion"), "visual-top"),
  ],
};
