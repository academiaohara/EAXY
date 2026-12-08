import type { InteractiveLesson } from "@/lib/lesson/types";
import { DT1_SUBTITLES } from "@/data/lessons/shared";
import { slide, diagrama } from "@/data/lessons/tec1-helpers";
import { ejercicioDiedrico } from "@/data/lessons/dibujo-tecnico-1-bachillerato/12-sistema-diedrico/ejercicios";

export const pertenenciaPuntoRectaPlanoDt1Lesson: InteractiveLesson = {
  slug: "pertenencia-punto-recta-plano-dt1",
  title: "6. Pertenencia de punto y recta a un plano",
  subtitle: DT1_SUBTITLES[12],
  stage: { theme: "board" },
  steps: [
    slide("recta-plano", "Recta contenida en un plano", [], diagrama("d12-recta-plano"), "visual-top"),
    slide("punto-plano", "Punto contenido en un plano", [], diagrama("d12-punto-plano"), "visual-top"),
    slide("horizontal", "Recta horizontal de un plano", [], diagrama("d12-horizontal-plano"), "visual-top"),
    ejercicioDiedrico("plano-pertenencia-practica"),
    slide("frontal", "Recta frontal de un plano", [], diagrama("d12-frontal-plano"), "visual-top"),
    slide("lmp", "Línea de máxima pendiente", [], diagrama("d12-lmp"), "visual-top"),
    slide("lmi", "Línea de máxima inclinación", [], diagrama("d12-lmi"), "visual-top"),
    ejercicioDiedrico("plano-lineas-practica"),
  ],
};
