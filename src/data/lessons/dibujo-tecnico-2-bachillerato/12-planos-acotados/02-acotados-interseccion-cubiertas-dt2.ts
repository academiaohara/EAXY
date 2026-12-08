import type { InteractiveLesson } from "@/lib/lesson/types";
import { DT2_SUBTITLES } from "@/data/lessons/shared";
import { construccionPasos } from "@/data/lessons/construcciones-helpers";
import { slide, diagrama } from "@/data/lessons/tec1-helpers";

/** Tema 12 del libro de 2.º (planos acotados): el contenido coincide con el tema 13 de 1.º, así que se reutilizan sus dibujos y prácticas. */
export const acotadosInterseccionCubiertasDt2Lesson: InteractiveLesson = {
  slug: "acotados-interseccion-cubiertas-dt2",
  title: "2. Intersección de planos y cubiertas",
  subtitle: DT2_SUBTITLES[12],
  stage: { theme: "board" },
  steps: [
    slide("interseccion", "Intersección de dos planos", [], diagrama("d13-interseccion"), "visual-top"),
    ...construccionPasos("acotados-interseccion"),
    slide("paralelas", "Planos de l.m.p. paralelas", [], diagrama("d13-paralelas"), "visual-top"),
    slide("arista", "Arista y gotera", [], diagrama("d13-arista-gotera"), "visual-top"),
    slide("cubiertas", "Cubiertas", [], diagrama("d13-cubiertas"), "visual-top"),
    ...construccionPasos("acotados-cubierta"),
  ],
};
