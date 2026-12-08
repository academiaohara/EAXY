import type { InteractiveLesson } from "@/lib/lesson/types";
import { DT2_SUBTITLES } from "@/data/lessons/shared";
import { construccionPasos } from "@/data/lessons/construcciones-helpers";
import { slide, diagrama } from "@/data/lessons/tec1-helpers";

export const geometriaRevolucionIndustrialDt2Lesson: InteractiveLesson = {
  slug: "geometria-revolucion-industrial-dt2",
  title: "1. La geometría desde la Revolución Industrial",
  subtitle: DT2_SUBTITLES[21],
  stage: { theme: "board" },
  steps: [
    slide("revolucion", "Nuevos materiales, nuevas formas", [], diagrama("d2-1-revolucion"), "visual-top"),
    slide("autores", "Catenaria, parábola y doble curvatura", [], diagrama("d2-1-autores"), "visual-top"),
    ...construccionPasos("arco-parabolico"),
  ],
};
