import type { InteractiveLesson } from "@/lib/lesson/types";
import { DT2_SUBTITLES } from "@/data/lessons/shared";
import { construccionPasos } from "@/data/lessons/construcciones-helpers";
import { slide, diagrama } from "@/data/lessons/tec1-helpers";

export const maximosMinimosEquivalenciasDt2Lesson: InteractiveLesson = {
  slug: "maximos-minimos-equivalencias-dt2",
  title: "5. Problemas de máximos y mínimos y figuras equivalentes",
  subtitle: DT2_SUBTITLES[1],
  stage: { theme: "board" },
  steps: [
    slide("minimos", "Máximos y mínimos con simetrías", [], diagrama("d2-t1-minimos"), "visual-top"),
    ...construccionPasos("camino-minimo"),
    slide("equivalencias", "Figuras equivalentes", [], diagrama("d2-t1-equivalencias"), "visual-top"),
  ],
};
