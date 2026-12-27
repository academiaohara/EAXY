import type { InteractiveLesson } from "@/lib/lesson/types";
import { DT2_SUBTITLES } from "@/data/lessons/shared";
import { construccionPasos } from "@/data/lessons/construcciones-helpers";
import { slide, diagrama } from "@/data/lessons/tec1-helpers";

export const afinidadEjeDireccionRazonDt2Lesson: InteractiveLesson = {
  slug: "afinidad-eje-direccion-razon-dt2",
  title: "3. Afinidad: eje, dirección y razón",
  subtitle: DT2_SUBTITLES[4],
  stage: { theme: "board" },
  steps: [
    slide("elementos", "Elementos de una afinidad", [], diagrama("d2-2-afinidad-elementos"), "visual-top"),
    ...construccionPasos("afinidad-triangulo"),
    slide("tipos", "Afinidad ortogonal, oblicua y simetría", [], diagrama("d2-2-afinidad-tipos"), "visual-top"),
  ],
};
