import type { InteractiveLesson } from "@/lib/lesson/types";
import { DT1_SUBTITLES } from "@/data/lessons/shared";
import { slide, diagrama } from "@/data/lessons/tec1-helpers";

export const lugaresGeometricosDt1Lesson: InteractiveLesson = {
  slug: "lugares-geometricos-dt1",
  title: "3. Lugares geométricos",
  subtitle: DT1_SUBTITLES[20],
  stage: { theme: "board" },
  steps: [
    slide("lugares", "Los lugares geométricos básicos", [], diagrama("d20-lugares"), "visual-top"),
    slide("interseccion", "Dos condiciones a la vez", [], diagrama("d20-interseccion"), "visual-top"),
  ],
};
