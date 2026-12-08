import type { InteractiveLesson } from "@/lib/lesson/types";
import { DT2_SUBTITLES } from "@/data/lessons/shared";
import { slide, diagrama } from "@/data/lessons/tec1-helpers";

/** Lo que el libro de 2.º repite del tema 15 de 1.º se enseña con sus dibujos (`d15-*`) y prácticas (`cab-*`). */
export const caballeraInterseccionRectaDt2Lesson: InteractiveLesson = {
  slug: "caballera-interseccion-recta-dt2",
  title: "4. Intersección de una recta con un cuerpo",
  subtitle: DT2_SUBTITLES[14],
  stage: { theme: "board" },
  steps: [
    slide("piramide", "Recta y pirámide", [], diagrama("d2-t14-recta-piramide"), "visual-top"),
  ],
};
