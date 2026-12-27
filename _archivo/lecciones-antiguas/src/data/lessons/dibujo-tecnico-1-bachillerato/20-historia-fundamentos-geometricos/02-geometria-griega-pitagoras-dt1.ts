import type { InteractiveLesson } from "@/lib/lesson/types";
import { DT1_SUBTITLES } from "@/data/lessons/shared";
import { construccionPasos } from "@/data/lessons/construcciones-helpers";
import { slide, diagrama } from "@/data/lessons/tec1-helpers";

export const geometriaGriegaPitagorasDt1Lesson: InteractiveLesson = {
  slug: "geometria-griega-pitagoras-dt1",
  title: "2. Arte y geometría",
  subtitle: DT1_SUBTITLES[20],
  stage: { theme: "board" },
  steps: [
    slide("proporciones", "Proporciones del arte y la arquitectura", [], diagrama("d20-proporciones"), "visual-top"),
    slide("pitagoras", "El teorema de Pitágoras", [], diagrama("d20-pitagoras"), "visual-top"),
    ...construccionPasos("terna-pitagorica"),
  ],
};
