import type { InteractiveLesson } from "@/lib/lesson/types";
import { DT2_SUBTITLES } from "@/data/lessons/shared";
import { construccionPasos } from "@/data/lessons/construcciones-helpers";
import { slide, diagrama } from "@/data/lessons/tec1-helpers";

export const verdaderaMagnitudAngulosDt2Lesson: InteractiveLesson = {
  slug: "verdadera-magnitud-angulos-dt2",
  title: "5. Ángulos",
  subtitle: DT2_SUBTITLES[10],
  stage: { theme: "board" },
  steps: [
    slide("triangulo", "El triángulo de abatimiento", [], diagrama("d2-5-triangulo"), "visual-top"),
    ...construccionPasos("triangulo-abatimiento"),
    slide("rectas", "Ángulo de dos rectas", [], diagrama("d2-t10-angulo-rectas"), "visual-top"),
    slide("plano", "Ángulo de un plano con el horizontal", [], diagrama("d2-t10-angulo-plano-h"), "visual-top"),
    ...construccionPasos("angulo-plano-horizontal"),
  ],
};
