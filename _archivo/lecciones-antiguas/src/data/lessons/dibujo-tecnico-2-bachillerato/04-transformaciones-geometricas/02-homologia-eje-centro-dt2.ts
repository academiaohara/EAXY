import type { InteractiveLesson } from "@/lib/lesson/types";
import { DT2_SUBTITLES } from "@/data/lessons/shared";
import { construccionPasos } from "@/data/lessons/construcciones-helpers";
import { slide, diagrama } from "@/data/lessons/tec1-helpers";

export const homologiaEjeCentroDt2Lesson: InteractiveLesson = {
  slug: "homologia-eje-centro-dt2",
  title: "2. Homología: eje, centro y rectas límite",
  subtitle: DT2_SUBTITLES[4],
  stage: { theme: "board" },
  steps: [
    slide("elementos", "Elementos de una homología", [], diagrama("d2-2-homologia-elementos"), "visual-top"),
    ...construccionPasos("homologia-triangulo"),
    slide("datos", "Homología definida por otros datos", [], diagrama("d2-t4-homologia-datos"), "visual-top"),
    slide("limite", "Rectas límite", [], diagrama("d2-2-rectas-limite"), "visual-top"),
  ],
};
