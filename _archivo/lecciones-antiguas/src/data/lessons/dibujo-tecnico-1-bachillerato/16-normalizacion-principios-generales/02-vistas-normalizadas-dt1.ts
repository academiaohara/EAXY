import type { InteractiveLesson } from "@/lib/lesson/types";
import { DT1_SUBTITLES } from "@/data/lessons/shared";
import { construccionPasos } from "@/data/lessons/construcciones-helpers";
import { slide, diagrama } from "@/data/lessons/tec1-helpers";

export const vistasNormalizadasDt1Lesson: InteractiveLesson = {
  slug: "vistas-normalizadas-dt1",
  title: "2. Las vistas de una pieza",
  subtitle: DT1_SUBTITLES[16],
  stage: { theme: "board" },
  steps: [
    slide("planos", "Alzado, planta y perfil", [], diagrama("d16-vistas-planos"), "visual-top"),
    slide("abatimiento", "Las vistas en el papel", [], diagrama("d16-vistas-abatimiento"), "visual-top"),
    ...construccionPasos("vistas-perfil-45"),
  ],
};
