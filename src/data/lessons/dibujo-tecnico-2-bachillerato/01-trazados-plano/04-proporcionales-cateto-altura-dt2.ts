import type { InteractiveLesson } from "@/lib/lesson/types";
import { DT2_SUBTITLES } from "@/data/lessons/shared";
import { construccionPasos } from "@/data/lessons/construcciones-helpers";
import { slide, diagrama } from "@/data/lessons/tec1-helpers";

export const proporcionalesCatetoAlturaDt2Lesson: InteractiveLesson = {
  slug: "proporcionales-cateto-altura-dt2",
  title: "4. Proporcionales y teoremas del cateto y de la altura",
  subtitle: DT2_SUBTITLES[1],
  stage: { theme: "board" },
  steps: [
    slide("proporcionales", "Cuarta, tercera y media proporcional", [], diagrama("d2-t1-proporcionales"), "visual-top"),
    ...construccionPasos("cuarto-proporcional"),
    ...construccionPasos("tercero-proporcional"),
    ...construccionPasos("medio-proporcional"),
    ...construccionPasos("medio-proporcional-suma"),
    slide("cateto-altura", "Teoremas del cateto y de la altura", [], diagrama("d2-t1-cateto-altura"), "visual-top"),
  ],
};
