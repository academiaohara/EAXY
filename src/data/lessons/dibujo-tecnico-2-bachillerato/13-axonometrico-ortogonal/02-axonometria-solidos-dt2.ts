import type { InteractiveLesson } from "@/lib/lesson/types";
import { DT2_SUBTITLES } from "@/data/lessons/shared";
import { slide, diagrama } from "@/data/lessons/tec1-helpers";

export const axonometriaSolidosDt2Lesson: InteractiveLesson = {
  slug: "axonometria-solidos-dt2",
  title: "2. Perspectiva de cuerpos",
  subtitle: DT2_SUBTITLES[13],
  stage: { theme: "board" },
  steps: [
    slide("isometrica", "Un sólido en isométrica", [], diagrama("d2-7-isometrica"), "visual-top"),
    slide("cuerpos", "Pirámide, cono y cilindro", [], diagrama("d2-t13-cuerpos"), "visual-top"),
    slide("tetraedro", "El tetraedro", [], diagrama("d2-t13-tetraedro"), "visual-top"),
  ],
};
