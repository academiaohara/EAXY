import type { InteractiveLesson } from "@/lib/lesson/types";
import { DT1_SUBTITLES } from "@/data/lessons/shared";
import { slide, diagrama } from "@/data/lessons/tec1-helpers";

export const normalizacionTiposLineaDt1Lesson: InteractiveLesson = {
  slug: "normalizacion-tipos-linea-dt1",
  title: "4. Clases de líneas",
  subtitle: DT1_SUBTITLES[16],
  stage: { theme: "board" },
  steps: [
    slide("tipos", "Clases de líneas (Tabla 1)", [], diagrama("d16-lineas-tipos"), "visual-top"),
    slide("aplicacion", "Las líneas en una pieza", [], diagrama("d16-lineas-pieza"), "visual-top"),
    slide("reglas", "Anchura, espaciamiento y prioridad", [], diagrama("d16-lineas-reglas"), "visual-top"),
    slide("referencia", "Líneas de referencia", [], diagrama("d16-lineas-referencia"), "visual-top"),
  ],
};
