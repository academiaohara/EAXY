import type { InteractiveLesson } from "@/lib/lesson/types";
import { DT1_SUBTITLES } from "@/data/lessons/shared";
import { slide, diagrama } from "@/data/lessons/tec1-helpers";
import { ejercicioDiedrico } from "@/data/lessons/dibujo-tecnico-1-bachillerato/12-sistema-diedrico/ejercicios";

export const posicionesRectaDiedricoDt1Lesson: InteractiveLesson = {
  slug: "posiciones-recta-diedrico-dt1",
  title: "4. Posiciones particulares de la recta",
  subtitle: DT1_SUBTITLES[12],
  stage: { theme: "board" },
  steps: [
    slide("perpendiculares", "Rectas perpendiculares a los planos de proyección", [], diagrama("d12-perpendiculares"), "visual-top"),
    slide("paralela-lt", "Recta paralela a la línea de tierra", [], diagrama("d12-paralela-lt"), "visual-top"),
    slide("horizontal", "Recta paralela al plano horizontal", [], diagrama("d12-horizontal"), "visual-top"),
    ejercicioDiedrico("recta-perpendicular-ph-practica"),
    ejercicioDiedrico("recta-perpendicular-pv-practica"),
    ejercicioDiedrico("recta-paralela-lt-practica"),
    ejercicioDiedrico("recta-horizontal-practica"),
    slide("frontal", "Recta paralela al plano vertical (frontal)", [], diagrama("d12-frontal"), "visual-top"),
    slide("oblicuas", "Rectas oblicuas que cortan a la L.T.", [], diagrama("d12-oblicuas"), "visual-top"),
    slide("perfil", "Rectas de perfil", [], diagrama("d12-perfil"), "visual-top"),
    ejercicioDiedrico("recta-frontal-practica"),
    ejercicioDiedrico("recta-corta-lt-practica"),
    ejercicioDiedrico("recta-perfil-practica"),
  ],
};
