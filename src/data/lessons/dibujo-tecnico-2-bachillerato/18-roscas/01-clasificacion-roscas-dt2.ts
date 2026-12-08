import type { InteractiveLesson } from "@/lib/lesson/types";
import { DT2_SUBTITLES } from "@/data/lessons/shared";
import { slide, diagrama } from "@/data/lessons/tec1-helpers";

export const clasificacionRoscasDt2Lesson: InteractiveLesson = {
  slug: "clasificacion-roscas-dt2",
  title: "1. Clasificación de las roscas",
  subtitle: DT2_SUBTITLES[18],
  stage: { theme: "board" },
  steps: [
    slide("perfiles", "Perfiles del filete", [], diagrama("d2-t18-perfiles"), "visual-top"),
    slide("entradas", "Una y varias entradas", [], diagrama("d2-t18-entradas"), "visual-top"),
  ],
};
