import type { InteractiveLesson } from "@/lib/lesson/types";
import { DT2_SUBTITLES } from "@/data/lessons/shared";
import { slide, diagrama } from "@/data/lessons/tec1-helpers";

export const cilindroConoSeccionesDt2Lesson: InteractiveLesson = {
  slug: "cilindro-cono-secciones-dt2",
  title: "4. Cono, cilindro y esfera",
  subtitle: DT2_SUBTITLES[11],
  stage: { theme: "board" },
  steps: [
    slide("cono", "Sección de un cono por generatrices", [], diagrama("d2-6-seccion-cono"), "visual-top"),
    slide("esfera", "La esfera: punto y sección", [], diagrama("d2-t11-esfera"), "visual-top"),
  ],
};
