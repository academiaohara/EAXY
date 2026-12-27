import type { InteractiveLesson } from "@/lib/lesson/types";
import { DT2_SUBTITLES } from "@/data/lessons/shared";
import { construccionPasos } from "@/data/lessons/construcciones-helpers";
import { slide, diagrama } from "@/data/lessons/tec1-helpers";

export const poliedrosRegularesDt2Lesson: InteractiveLesson = {
  slug: "poliedros-regulares-dt2",
  title: "1. Poliedros regulares",
  subtitle: DT2_SUBTITLES[11],
  stage: { theme: "board" },
  steps: [
    slide("poliedros", "Los cinco poliedros regulares", [], diagrama("d2-6-poliedros"), "visual-top"),
    slide("tetraedro", "El tetraedro", [], diagrama("d2-t11-tetraedro"), "visual-top"),
    ...construccionPasos("tetraedro-altura"),
    slide("octaedro", "El octaedro", [], diagrama("d2-t11-octaedro"), "visual-top"),
  ],
};
