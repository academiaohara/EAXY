import type { InteractiveLesson } from "@/lib/lesson/types";
import { DT2_SUBTITLES } from "@/data/lessons/shared";
import { construccionPasos } from "@/data/lessons/construcciones-helpers";
import { slide, diagrama } from "@/data/lessons/tec1-helpers";

export const poligonosRegularesEstrelladosDt2Lesson: InteractiveLesson = {
  slug: "poligonos-regulares-estrellados-dt2",
  title: "5. Polígonos estrellados y regulares dado el lado",
  subtitle: DT2_SUBTITLES[3],
  stage: { theme: "board" },
  steps: [
    slide("estrellados", "Polígonos estrellados", [], diagrama("d2-t3-estrellados"), "visual-top"),
    ...construccionPasos("octogono-lado"),
    ...construccionPasos("eneagono-lado"),
    slide("metodo-general", "Método general dado el lado", [], diagrama("d2-t3-metodo-general"), "visual-top"),
  ],
};
