import type { InteractiveLesson } from "@/lib/lesson/types";
import { DT2_SUBTITLES } from "@/data/lessons/shared";
import { slide, diagrama } from "@/data/lessons/tec1-helpers";

export const perpendicularidadDt2Lesson: InteractiveLesson = {
  slug: "perpendicularidad-dt2",
  title: "2. Perpendicularidad",
  subtitle: DT2_SUBTITLES[9],
  stage: { theme: "board" },
  steps: [
    slide("recta", "Recta perpendicular a un plano", [], diagrama("d2-t9-recta-perpendicular"), "visual-top"),
    slide("plano", "Plano perpendicular a una recta", [], diagrama("d2-t9-plano-perpendicular-recta"), "visual-top"),
    slide("planos", "Planos perpendiculares", [], diagrama("d2-t9-planos-perpendiculares"), "visual-top"),
  ],
};
