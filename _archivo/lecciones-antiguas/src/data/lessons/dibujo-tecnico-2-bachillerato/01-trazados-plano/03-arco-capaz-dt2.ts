import type { InteractiveLesson } from "@/lib/lesson/types";
import { DT2_SUBTITLES } from "@/data/lessons/shared";
import { construccionPasos } from "@/data/lessons/construcciones-helpers";
import { slide, diagrama } from "@/data/lessons/tec1-helpers";

export const arcoCapazDt2Lesson: InteractiveLesson = {
  slug: "arco-capaz-dt2",
  title: "3. Arco capaz y cuadrilátero inscriptible",
  subtitle: DT2_SUBTITLES[1],
  stage: { theme: "board" },
  steps: [
    slide("arco-capaz", "Arco capaz y cuadrilátero inscriptible", [], diagrama("d2-t1-arco-capaz"), "visual-top"),
    ...construccionPasos("arco-capaz-60"),
    ...construccionPasos("triangulo-arco-capaz"),
  ],
};
