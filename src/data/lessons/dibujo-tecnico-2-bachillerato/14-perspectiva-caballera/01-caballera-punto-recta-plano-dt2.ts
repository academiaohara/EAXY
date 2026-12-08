import type { InteractiveLesson } from "@/lib/lesson/types";
import { DT2_SUBTITLES } from "@/data/lessons/shared";
import { construccionPasos } from "@/data/lessons/construcciones-helpers";
import { slide, diagrama } from "@/data/lessons/tec1-helpers";

/** Lo que el libro de 2.º repite del tema 15 de 1.º se enseña con sus dibujos (`d15-*`) y prácticas (`cab-*`). */
export const caballeraPuntoRectaPlanoDt2Lesson: InteractiveLesson = {
  slug: "caballera-punto-recta-plano-dt2",
  title: "1. Punto, recta y plano",
  subtitle: DT2_SUBTITLES[14],
  stage: { theme: "board" },
  steps: [
    slide("datos", "Datos del sistema: φ y μ", [], diagrama("d15-datos"), "visual-top"),
    slide("coeficiente", "Coeficiente de reducción", [], diagrama("d15-coeficiente"), "visual-top"),
    slide("punto", "El punto", [], diagrama("d15-punto-cab"), "visual-top"),
    ...construccionPasos("cab-punto"),
    slide("recta", "La recta y sus trazas", [], diagrama("d2-t14-recta"), "visual-top"),
    slide("planos", "Planos e intersección de planos", [], diagrama("d2-t14-planos"), "visual-top"),
  ],
};
