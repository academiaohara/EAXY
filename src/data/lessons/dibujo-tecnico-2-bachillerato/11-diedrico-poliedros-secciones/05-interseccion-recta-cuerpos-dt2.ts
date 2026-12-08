import type { InteractiveLesson } from "@/lib/lesson/types";
import { DT2_SUBTITLES } from "@/data/lessons/shared";
import { slide, diagrama } from "@/data/lessons/tec1-helpers";

export const interseccionRectaCuerposDt2Lesson: InteractiveLesson = {
  slug: "interseccion-recta-cuerpos-dt2",
  title: "5. Intersección de una recta con un cuerpo",
  subtitle: DT2_SUBTITLES[11],
  stage: { theme: "board" },
  steps: [
    slide("piramide", "Recta y pirámide", [], diagrama("d2-t11-recta-piramide"), "visual-top"),
  ],
};
