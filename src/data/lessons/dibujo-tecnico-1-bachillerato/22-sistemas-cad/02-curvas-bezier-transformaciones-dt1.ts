import type { InteractiveLesson } from "@/lib/lesson/types";
import { DT1_SUBTITLES } from "@/data/lessons/shared";
import { construccionPasos } from "@/data/lessons/construcciones-helpers";
import { slide, diagrama } from "@/data/lessons/tec1-helpers";

export const curvasBezierTransformacionesDt1Lesson: InteractiveLesson = {
  slug: "curvas-bezier-transformaciones-dt1",
  title: "2. Curvas de Bézier y transformaciones",
  subtitle: DT1_SUBTITLES[22],
  stage: { theme: "board" },
  steps: [
    slide("bezier", "Curvas de Bézier", [], diagrama("d22-bezier"), "visual-top"),
    ...construccionPasos("bezier-punto-medio"),
    slide("transformaciones", "Transformaciones en 2D", [], diagrama("d22-transformaciones"), "visual-top"),
  ],
};
