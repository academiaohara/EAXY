import type { InteractiveLesson } from "@/lib/lesson/types";
import { DT2_SUBTITLES } from "@/data/lessons/shared";
import { construccionPasos } from "@/data/lessons/construcciones-helpers";
import { slide, diagrama } from "@/data/lessons/tec1-helpers";

/** Tema 12 del libro de 2.º (planos acotados): el contenido coincide con el tema 13 de 1.º, así que se reutilizan sus dibujos y prácticas. */
export const acotadosPuntoRectaPlanoDt2Lesson: InteractiveLesson = {
  slug: "acotados-punto-recta-plano-dt2",
  title: "1. Punto, recta y plano",
  subtitle: DT2_SUBTITLES[12],
  stage: { theme: "board" },
  steps: [
    slide("punto", "El punto y su cota", [], diagrama("d13-punto"), "visual-top"),
    slide("recta", "La recta: pendiente e intervalo", [], diagrama("d13-recta"), "visual-top"),
    slide("traza", "Traza y módulo", [], diagrama("d13-traza-modulo"), "visual-top"),
    ...construccionPasos("acotados-graduar-intervalo"),
    slide("plano", "El plano por su línea de máxima pendiente", [], diagrama("d13-lmp"), "visual-top"),
    ...construccionPasos("acotados-plano-lmp"),
    slide("angulo", "Ángulo del plano", [], diagrama("d13-angulo"), "visual-top"),
  ],
};
