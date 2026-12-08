import type { InteractiveLesson } from "@/lib/lesson/types";
import { DT2_SUBTITLES } from "@/data/lessons/shared";
import { slide, diagrama } from "@/data/lessons/tec1-helpers";

export const dibujoArquitecturaDt2Lesson: InteractiveLesson = {
  slug: "dibujo-arquitectura-dt2",
  title: "3. Dibujo de arquitectura",
  subtitle: DT2_SUBTITLES[17],
  stage: { theme: "board" },
  steps: [
    slide("planta", "Planta acotada", [], diagrama("d2-t17-arquitectura"), "visual-top"),
    slide("simbolos", "Símbolos de arquitectura", [], diagrama("d16-simbolos-arquitectura"), "visual-top"),
  ],
};
