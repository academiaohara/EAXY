import type { InteractiveLesson } from "@/lib/lesson/types";
import { DT2_SUBTITLES } from "@/data/lessons/shared";
import { slide, diagrama } from "@/data/lessons/tec1-helpers";

export const vistasSimplificadasDt2Lesson: InteractiveLesson = {
  slug: "vistas-simplificadas-dt2",
  title: "1. Piezas simétricas y símbolos Ø y □",
  subtitle: DT2_SUBTITLES[19],
  stage: { theme: "board" },
  steps: [
    slide("simetria", "Vistas de piezas simétricas", [], diagrama("d2-t19-simetria"), "visual-top"),
    slide("simbolos", "Símbolos de diámetro y de cuadrado", [], diagrama("d2-t19-simbolos"), "visual-top"),
  ],
};
