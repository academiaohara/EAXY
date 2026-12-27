import type { InteractiveLesson } from "@/lib/lesson/types";
import { DT1_SUBTITLES } from "@/data/lessons/shared";
import { slide, diagrama } from "@/data/lessons/tec1-helpers";

export const sistemaConicoFundamentosDt1Lesson: InteractiveLesson = {
  slug: "sistema-conico-fundamentos-dt1",
  title: "1. Fundamentos del sistema cónico",
  subtitle: DT1_SUBTITLES[21],
  stage: { theme: "board" },
  steps: [
    slide("elementos", "Elementos del sistema", [], diagrama("d21-elementos"), "visual-top"),
    slide("fugas", "Puntos de fuga y punto de distancia", [], diagrama("d21-fugas"), "visual-top"),
  ],
};
