import type { InteractiveLesson } from "@/lib/lesson/types";
import { DT2_SUBTITLES } from "@/data/lessons/shared";
import { construccionPasos } from "@/data/lessons/construcciones-helpers";
import { slide, diagrama } from "@/data/lessons/tec1-helpers";

export const cuadradosDt2Lesson: InteractiveLesson = {
  slug: "cuadrados-dt2",
  title: "4. Cuadrados con datos combinados",
  subtitle: DT2_SUBTITLES[3],
  stage: { theme: "board" },
  steps: [
    slide("cuadrados", "Cuadrados con datos combinados", [], diagrama("d2-t3-cuadrados"), "visual-top"),
    ...construccionPasos("cuadrado-diagonal-mas-lado"),
  ],
};
