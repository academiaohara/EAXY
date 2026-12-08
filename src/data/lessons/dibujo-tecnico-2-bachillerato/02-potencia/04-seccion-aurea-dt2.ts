import type { InteractiveLesson } from "@/lib/lesson/types";
import { DT2_SUBTITLES } from "@/data/lessons/shared";
import { construccionPasos } from "@/data/lessons/construcciones-helpers";
import { slide, diagrama } from "@/data/lessons/tec1-helpers";

export const seccionAureaDt2Lesson: InteractiveLesson = {
  slug: "seccion-aurea-dt2",
  title: "4. Sección áurea de un segmento",
  subtitle: DT2_SUBTITLES[2],
  stage: { theme: "board" },
  steps: [
    slide("aurea", "Sección áurea", [], diagrama("d2-t2-seccion-aurea"), "visual-top"),
    ...construccionPasos("seccion-aurea"),
  ],
};
