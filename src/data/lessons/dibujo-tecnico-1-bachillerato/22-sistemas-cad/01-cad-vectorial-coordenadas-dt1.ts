import type { InteractiveLesson } from "@/lib/lesson/types";
import { DT1_SUBTITLES } from "@/data/lessons/shared";
import { slide, diagrama } from "@/data/lessons/tec1-helpers";

export const cadVectorialCoordenadasDt1Lesson: InteractiveLesson = {
  slug: "cad-vectorial-coordenadas-dt1",
  title: "1. Dibujo vectorial 2D y coordenadas",
  subtitle: DT1_SUBTITLES[22],
  stage: { theme: "board" },
  steps: [
    slide("vectorial", "Vectorial y mapa de bits", [], diagrama("d22-vectorial"), "visual-top"),
    slide("coordenadas", "Coordenadas absolutas, relativas y polares", [], diagrama("d22-coordenadas"), "visual-top"),
    slide("referencias", "Referencias a objetos", [], diagrama("d22-referencias"), "visual-top"),
  ],
};
