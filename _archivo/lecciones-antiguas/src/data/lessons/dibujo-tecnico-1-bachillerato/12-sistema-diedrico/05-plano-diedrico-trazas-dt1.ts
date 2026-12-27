import type { InteractiveLesson } from "@/lib/lesson/types";
import { DT1_SUBTITLES } from "@/data/lessons/shared";
import { slide, diagrama } from "@/data/lessons/tec1-helpers";
import { ejercicioDiedrico } from "@/data/lessons/dibujo-tecnico-1-bachillerato/12-sistema-diedrico/ejercicios";

export const planoDiedricoTrazasDt1Lesson: InteractiveLesson = {
  slug: "plano-diedrico-trazas-dt1",
  title: "5. Representación del plano. Trazas y tipos",
  subtitle: DT1_SUBTITLES[12],
  stage: { theme: "board" },
  steps: [
    slide("trazas", "Trazas de un plano", [], diagrama("d12-plano-trazas"), "visual-top"),
    slide("definir", "Formas de definir un plano", [], diagrama("d12-definir"), "visual-top"),
    slide("proyectante-horizontal", "Plano proyectante horizontal", [], diagrama("d12-proyectante-h"), "visual-top"),
    slide("proyectante-vertical", "Plano proyectante vertical", [], diagrama("d12-proyectante-v"), "visual-top"),
    slide("paralelos", "Planos paralelos a los de proyección y de perfil", [], diagrama("d12-planos-paralelos"), "visual-top"),
    ejercicioDiedrico("plano-trazas-practica"),
    slide("bisectores", "Planos perpendiculares a los bisectores", [], diagrama("d12-bisectores"), "visual-top"),
    slide("paralelos-lt", "Planos paralelos a la línea de tierra", [], diagrama("d12-paralelos-lt"), "visual-top"),
    ejercicioDiedrico("plano-especiales-practica"),
  ],
};
