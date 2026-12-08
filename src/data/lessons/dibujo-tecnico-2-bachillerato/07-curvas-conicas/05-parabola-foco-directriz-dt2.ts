import type { InteractiveLesson } from "@/lib/lesson/types";
import { DT2_SUBTITLES } from "@/data/lessons/shared";
import { construccionPasos } from "@/data/lessons/construcciones-helpers";
import { slide, diagrama } from "@/data/lessons/tec1-helpers";

export const parabolaFocoDirectrizDt2Lesson: InteractiveLesson = {
  slug: "parabola-foco-directriz-dt2",
  title: "5. La parábola: tangentes e intersección con una recta",
  subtitle: DT2_SUBTITLES[7],
  stage: { theme: "board" },
  steps: [
    slide("elementos", "Directriz y tangente en el vértice", [], diagrama("d2-4-parabola"), "visual-top"),
    slide("tangente", "Tangente y normal en un punto", [], diagrama("d2-t7-parabola-tangente"), "visual-top"),
    ...construccionPasos("parabola-tangentes-exterior"),
    slide("paralela", "Tangente paralela a una dirección", [], diagrama("d2-t7-parabola-paralela"), "visual-top"),
    ...construccionPasos("parabola-tangente-paralela"),
    slide("recta", "Intersección con una recta", [], diagrama("d2-t7-parabola-recta"), "visual-top"),
  ],
};
