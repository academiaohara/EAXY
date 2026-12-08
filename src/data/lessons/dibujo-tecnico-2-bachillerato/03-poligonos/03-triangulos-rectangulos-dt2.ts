import type { InteractiveLesson } from "@/lib/lesson/types";
import { DT2_SUBTITLES } from "@/data/lessons/shared";
import { construccionPasos } from "@/data/lessons/construcciones-helpers";
import { slide, diagrama } from "@/data/lessons/tec1-helpers";

export const triangulosRectangulosDt2Lesson: InteractiveLesson = {
  slug: "triangulos-rectangulos-dt2",
  title: "3. Triángulos rectángulos con sumas y diferencias",
  subtitle: DT2_SUBTITLES[3],
  stage: { theme: "board" },
  steps: [
    slide("rectangulos", "Sumas y diferencias de lados", [], diagrama("d2-t3-rectangulos"), "visual-top"),
    ...construccionPasos("rectangulo-hipotenusa-diferencia"),
    ...construccionPasos("rectangulo-hipotenusa-suma"),
  ],
};
