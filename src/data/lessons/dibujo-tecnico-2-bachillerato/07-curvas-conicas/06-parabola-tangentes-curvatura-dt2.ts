import type { InteractiveLesson } from "@/lib/lesson/types";
import { DT2_SUBTITLES } from "@/data/lessons/shared";
import { slide, diagrama } from "@/data/lessons/tec1-helpers";

export const parabolaTangentesCurvaturaDt2Lesson: InteractiveLesson = {
  slug: "parabola-tangentes-curvatura-dt2",
  title: "6. La parábola: dos tangentes y curvatura",
  subtitle: DT2_SUBTITLES[7],
  stage: { theme: "board" },
  steps: [
    slide("dos-tangentes", "Parábola dadas dos tangentes y sus puntos de contacto", [], diagrama("d2-t7-parabola-dos-tangentes"), "visual-top"),
    slide("curvatura", "Centros de curvatura", [], diagrama("d2-t7-parabola-curvatura"), "visual-top"),
  ],
};
