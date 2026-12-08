import type { InteractiveLesson } from "@/lib/lesson/types";
import { DT2_SUBTITLES } from "@/data/lessons/shared";
import { construccionPasos } from "@/data/lessons/construcciones-helpers";
import { slide, diagrama } from "@/data/lessons/tec1-helpers";

/** Lo que el libro de 2.º repite del tema 21 de 1.º se enseña con sus dibujos (`d21-*`) y su práctica. */
export const conicoFrontalOblicuaDt2Lesson: InteractiveLesson = {
  slug: "conico-frontal-oblicua-dt2",
  title: "3. Perspectiva frontal y oblicua",
  subtitle: DT2_SUBTITLES[15],
  stage: { theme: "board" },
  steps: [
    slide("frontal", "Perspectiva frontal", [], diagrama("d21-frontal"), "visual-top"),
    ...construccionPasos("conico-cuadrado-frontal"),
    slide("embaldosado", "Embaldosado", [], diagrama("d2-t15-embaldosado"), "visual-top"),
    slide("oblicua", "Perspectiva oblicua", [], diagrama("d21-oblicua"), "visual-top"),
  ],
};
