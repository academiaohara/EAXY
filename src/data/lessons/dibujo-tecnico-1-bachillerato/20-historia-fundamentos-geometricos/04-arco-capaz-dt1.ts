import type { InteractiveLesson } from "@/lib/lesson/types";
import { DT1_SUBTITLES } from "@/data/lessons/shared";
import { construccionPasos } from "@/data/lessons/construcciones-helpers";
import { slide, diagrama } from "@/data/lessons/tec1-helpers";

export const arcoCapazDt1Lesson: InteractiveLesson = {
  slug: "arco-capaz-dt1",
  title: "4. El arco capaz",
  subtitle: DT1_SUBTITLES[20],
  stage: { theme: "board" },
  steps: [
    slide("arco-capaz", "Ver un segmento bajo el mismo ángulo", [], diagrama("d20-arco-capaz"), "visual-top"),
    ...construccionPasos("arco-capaz-60"),
  ],
};
