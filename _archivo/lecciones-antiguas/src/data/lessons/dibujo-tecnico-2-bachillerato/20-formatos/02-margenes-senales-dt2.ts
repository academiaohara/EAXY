import type { InteractiveLesson } from "@/lib/lesson/types";
import { DT2_SUBTITLES } from "@/data/lessons/shared";
import { slide, diagrama } from "@/data/lessons/tec1-helpers";

export const margenesSenalesDt2Lesson: InteractiveLesson = {
  slug: "margenes-senales-dt2",
  title: "2. Márgenes, señales y coordenadas",
  subtitle: DT2_SUBTITLES[20],
  stage: { theme: "board" },
  steps: [
    slide("recuadro", "Márgenes y recuadro", [], diagrama("d16-recuadro"), "visual-top"),
    slide("senales", "Señales y graduación métrica", [], diagrama("d2-t20-senales"), "visual-top"),
    slide("coordenadas", "Sistema de coordenadas", [], diagrama("d2-t20-coordenadas"), "visual-top"),
  ],
};
