import type { InteractiveLesson } from "@/lib/lesson/types";
import { DT2_SUBTITLES } from "@/data/lessons/shared";
import { slide, diagrama } from "@/data/lessons/tec1-helpers";

export const interseccionCasosDt2Lesson: InteractiveLesson = {
  slug: "interseccion-casos-dt2",
  title: "2. Casos particulares de intersección de planos",
  subtitle: DT2_SUBTITLES[8],
  stage: { theme: "board" },
  steps: [
    slide("proyectantes", "Proyectante horizontal y proyectante vertical", [], diagrama("d2-t8-proyectantes"), "visual-top"),
    slide("horizontal", "Oblicuo con horizontal", [], diagrama("d2-t8-horizontal"), "visual-top"),
    slide("perfil", "Oblicuo con plano de perfil", [], diagrama("d2-t8-perfil"), "visual-top"),
    slide("paralelos", "Dos planos paralelos a la L.T.", [], diagrama("d2-t8-paralelos-lt"), "visual-top"),
  ],
};
