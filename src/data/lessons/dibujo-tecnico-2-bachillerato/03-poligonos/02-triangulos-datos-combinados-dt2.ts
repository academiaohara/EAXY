import type { InteractiveLesson } from "@/lib/lesson/types";
import { DT2_SUBTITLES } from "@/data/lessons/shared";
import { slide, diagrama } from "@/data/lessons/tec1-helpers";

export const triangulosDatosCombinadosDt2Lesson: InteractiveLesson = {
  slug: "triangulos-datos-combinados-dt2",
  title: "2. Triángulos con datos combinados",
  subtitle: DT2_SUBTITLES[3],
  stage: { theme: "board" },
  steps: [
    slide("triangulos", "Triángulos con datos combinados", [], diagrama("d2-t3-triangulos"), "visual-top"),
  ],
};
