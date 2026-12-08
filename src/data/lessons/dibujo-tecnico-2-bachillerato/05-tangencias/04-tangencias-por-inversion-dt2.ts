import type { InteractiveLesson } from "@/lib/lesson/types";
import { DT2_SUBTITLES } from "@/data/lessons/shared";
import { slide, diagrama } from "@/data/lessons/tec1-helpers";

export const tangenciasPorInversionDt2Lesson: InteractiveLesson = {
  slug: "tangencias-por-inversion-dt2",
  title: "4. Tangencias por inversión",
  subtitle: DT2_SUBTITLES[5],
  stage: { theme: "board" },
  steps: [
    slide("inv-cr", "Recta y circunferencia, por inversión", [], diagrama("d2-t5-inv-cr"), "visual-top"),
    slide("inv-rrp", "Dos rectas y un punto, por inversión", [], diagrama("d2-t5-inv-rrp"), "visual-top"),
    slide("inv-cc", "Dos circunferencias con un punto de tangencia", [], diagrama("d2-t5-inv-cc"), "visual-top"),
  ],
};
