import type { InteractiveLesson } from "@/lib/lesson/types";
import { DT2_SUBTITLES } from "@/data/lessons/shared";
import { slide, diagrama } from "@/data/lessons/tec1-helpers";

export const planosMontajeDespieceDt2Lesson: InteractiveLesson = {
  slug: "planos-montaje-despiece-dt2",
  title: "6. Planos de montaje y listas de piezas",
  subtitle: DT2_SUBTITLES[17],
  stage: { theme: "board" },
  steps: [
    slide("montaje", "Plano de conjunto y lista de piezas", [], diagrama("d2-8-montaje"), "visual-top"),
  ],
};
