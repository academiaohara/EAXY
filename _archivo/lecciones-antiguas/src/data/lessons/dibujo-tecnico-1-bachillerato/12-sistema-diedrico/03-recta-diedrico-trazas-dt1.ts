import type { InteractiveLesson } from "@/lib/lesson/types";
import { DT1_SUBTITLES } from "@/data/lessons/shared";
import { slide, diagrama } from "@/data/lessons/tec1-helpers";
import { ejercicioDiedrico } from "@/data/lessons/dibujo-tecnico-1-bachillerato/12-sistema-diedrico/ejercicios";

export const rectaDiedricoTrazasDt1Lesson: InteractiveLesson = {
  slug: "recta-diedrico-trazas-dt1",
  title: "3. Representación de la recta. Trazas",
  subtitle: DT1_SUBTITLES[12],
  stage: { theme: "board" },
  steps: [
    slide("recta", "Proyecciones de una recta", [], diagrama("d12-recta"), "visual-top"),
    slide("trazas", "Trazas de una recta", [], diagrama("d12-trazas"), "visual-top"),
    ejercicioDiedrico("recta-trazas-practica"),
    ejercicioDiedrico("recta-trazas-2-practica"),
    slide("vistas", "Partes vistas y ocultas", [], diagrama("d12-vistas"), "visual-top"),
    slide("cortan", "Rectas que se cortan y rectas que se cruzan", [], diagrama("d12-cortan"), "visual-top"),
    ejercicioDiedrico("rectas-cortan-practica"),
    ejercicioDiedrico("rectas-cruzan-practica"),
  ],
};
