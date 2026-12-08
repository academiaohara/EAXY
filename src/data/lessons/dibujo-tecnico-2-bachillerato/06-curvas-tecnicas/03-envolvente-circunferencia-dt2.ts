import type { InteractiveLesson } from "@/lib/lesson/types";
import { DT2_SUBTITLES } from "@/data/lessons/shared";
import { construccionPasos } from "@/data/lessons/construcciones-helpers";
import { slide, diagrama } from "@/data/lessons/tec1-helpers";

export const envolventeCircunferenciaDt2Lesson: InteractiveLesson = {
  slug: "envolvente-circunferencia-dt2",
  title: "3. Envolvente de la circunferencia",
  subtitle: DT2_SUBTITLES[6],
  stage: { theme: "board" },
  steps: [
    slide("envolvente", "Envolvente de la circunferencia", [], diagrama("d2-t6-envolvente"), "visual-top"),
    ...construccionPasos("envolvente-circunferencia"),
  ],
};
