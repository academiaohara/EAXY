import type { InteractiveLesson } from "@/lib/lesson/types";
import { DT2_SUBTITLES } from "@/data/lessons/shared";
import { slide, diagrama } from "@/data/lessons/tec1-helpers";

export const transformacionesGeometricasClasificacionDt2Lesson: InteractiveLesson = {
  slug: "transformaciones-geometricas-clasificacion-dt2",
  title: "1. Proyectividad y homografía",
  subtitle: DT2_SUBTITLES[4],
  stage: { theme: "board" },
  steps: [
    slide("proyectividad", "Formas proyectivas y razón doble", [], diagrama("d2-t4-proyectividad"), "visual-top"),
    slide("clasificacion", "Isometría, semejanza, afinidad y homología", [], diagrama("d2-2-clasificacion"), "visual-top"),
    slide("invariantes", "Qué conserva cada transformación", [], diagrama("d2-2-invariantes"), "visual-top"),
  ],
};
