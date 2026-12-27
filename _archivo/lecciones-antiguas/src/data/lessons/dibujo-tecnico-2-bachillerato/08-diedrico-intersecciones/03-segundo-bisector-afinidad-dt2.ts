import type { InteractiveLesson } from "@/lib/lesson/types";
import { DT2_SUBTITLES } from "@/data/lessons/shared";
import { slide, diagrama } from "@/data/lessons/tec1-helpers";

export const segundoBisectorAfinidadDt2Lesson: InteractiveLesson = {
  slug: "segundo-bisector-afinidad-dt2",
  title: "3. Segundo bisector y figuras planas",
  subtitle: DT2_SUBTITLES[8],
  stage: { theme: "board" },
  steps: [
    slide("segundo", "Intersección con el segundo bisector", [], diagrama("d2-t8-segundo-bisector"), "visual-top"),
    slide("afinidad", "Proyecciones de una figura plana por afinidad", [], diagrama("d2-t8-figura-afinidad"), "visual-top"),
  ],
};
