import type { InteractiveLesson } from "@/lib/lesson/types";
import { DT1_SUBTITLES } from "@/data/lessons/shared";
import { slide, diagrama } from "@/data/lessons/tec1-helpers";

export const acotacionCifrasDt1Lesson: InteractiveLesson = {
  slug: "acotacion-cifras-dt1",
  title: "3. Cifras de cota y símbolos",
  subtitle: DT1_SUBTITLES[18],
  stage: { theme: "board" },
  steps: [
    slide("cifras", "Inscripción de las cifras", [], diagrama("d18-cifras"), "visual-top"),
    slide("casos", "Cuando falta espacio", [], diagrama("d18-cifras-casos"), "visual-top"),
    slide("simbolos", "Símbolos de las cotas", [], diagrama("d18-simbolos"), "visual-top"),
  ],
};
