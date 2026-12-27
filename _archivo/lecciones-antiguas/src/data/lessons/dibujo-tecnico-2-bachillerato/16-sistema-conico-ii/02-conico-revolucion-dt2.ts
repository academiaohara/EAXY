import type { InteractiveLesson } from "@/lib/lesson/types";
import { DT2_SUBTITLES } from "@/data/lessons/shared";
import { slide, diagrama } from "@/data/lessons/tec1-helpers";

export const conicoRevolucionDt2Lesson: InteractiveLesson = {
  slug: "conico-revolucion-dt2",
  title: "2. Cuerpos de revolución",
  subtitle: DT2_SUBTITLES[16],
  stage: { theme: "board" },
  steps: [
    slide("cilindro", "Cilindro de eje vertical", [], diagrama("d2-t16-cilindro"), "visual-top"),
  ],
};
