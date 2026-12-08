import type { InteractiveLesson } from "@/lib/lesson/types";
import { DT1_SUBTITLES } from "@/data/lessons/shared";
import { slide, diagrama } from "@/data/lessons/tec1-helpers";

export const acotacionElementosDt1Lesson: InteractiveLesson = {
  slug: "acotacion-elementos-dt1",
  title: "2. Elementos de la acotación",
  subtitle: DT1_SUBTITLES[18],
  stage: { theme: "board" },
  steps: [
    slide("elementos", "Los elementos de una cota", [], diagrama("d18-elementos"), "visual-top"),
    slide("extremos", "Extremos e indicación de origen", [], diagrama("d18-extremos"), "visual-top"),
    slide("lineas", "Reglas de las líneas de cota", [], diagrama("d18-lineas"), "visual-top"),
  ],
};
