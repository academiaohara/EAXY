import type { InteractiveLesson } from "@/lib/lesson/types";
import { DT1_SUBTITLES } from "@/data/lessons/shared";
import { slide, diagrama } from "@/data/lessons/tec1-helpers";

export const acotacionDisposicionDt1Lesson: InteractiveLesson = {
  slug: "acotacion-disposicion-dt1",
  title: "4. Disposición de las cotas",
  subtitle: DT1_SUBTITLES[18],
  stage: { theme: "board" },
  steps: [
    slide("sistemas", "En serie, en paralelo y combinada", [], diagrama("d18-sistemas"), "visual-top"),
    slide("coordenadas", "Acotación por coordenadas", [], diagrama("d18-coordenadas"), "visual-top"),
  ],
};
