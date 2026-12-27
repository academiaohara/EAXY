import type { InteractiveLesson } from "@/lib/lesson/types";
import { DT1_SUBTITLES } from "@/data/lessons/shared";
import { slide, diagrama } from "@/data/lessons/tec1-helpers";

export const historiaDibujoTecnicoCamposDt1Lesson: InteractiveLesson = {
  slug: "historia-dibujo-tecnico-campos-dt1",
  title: "1. El dibujo técnico a lo largo de la historia",
  subtitle: DT1_SUBTITLES[20],
  stage: { theme: "board" },
  steps: [
    slide("historia", "De las primeras herramientas al CAD", [], diagrama("d20-historia"), "visual-top"),
    slide("campos", "Campos del dibujo técnico", [], diagrama("d20-campos"), "visual-top"),
  ],
};
