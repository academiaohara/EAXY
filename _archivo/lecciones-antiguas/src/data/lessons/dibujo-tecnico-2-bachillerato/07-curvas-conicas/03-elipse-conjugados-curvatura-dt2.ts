import type { InteractiveLesson } from "@/lib/lesson/types";
import { DT2_SUBTITLES } from "@/data/lessons/shared";
import { slide, diagrama } from "@/data/lessons/tec1-helpers";

export const elipseConjugadosCurvaturaDt2Lesson: InteractiveLesson = {
  slug: "elipse-conjugados-curvatura-dt2",
  title: "3. La elipse: diámetros conjugados y curvatura",
  subtitle: DT2_SUBTITLES[7],
  stage: { theme: "board" },
  steps: [
    slide("conjugados", "Ejes a partir de diámetros conjugados", [], diagrama("d2-t7-elipse-conjugados"), "visual-top"),
    slide("curvatura", "Radios de curvatura y trazado por arcos", [], diagrama("d2-t7-elipse-curvatura"), "visual-top"),
  ],
};
