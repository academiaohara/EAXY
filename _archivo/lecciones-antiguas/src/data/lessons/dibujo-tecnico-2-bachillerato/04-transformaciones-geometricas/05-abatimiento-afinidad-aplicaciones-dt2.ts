import type { InteractiveLesson } from "@/lib/lesson/types";
import { DT2_SUBTITLES } from "@/data/lessons/shared";
import { slide, diagrama } from "@/data/lessons/tec1-helpers";

export const abatimientoAfinidadAplicacionesDt2Lesson: InteractiveLesson = {
  slug: "abatimiento-afinidad-aplicaciones-dt2",
  title: "5. Aplicaciones a los sistemas de representación",
  subtitle: DT2_SUBTITLES[4],
  stage: { theme: "board" },
  steps: [
    slide("abatimiento", "El abatimiento como afinidad", [], diagrama("d2-2-abatimiento"), "visual-top"),
    slide("secciones", "Secciones planas de prismas y pirámides", [], diagrama("d2-2-secciones"), "visual-top"),
  ],
};
