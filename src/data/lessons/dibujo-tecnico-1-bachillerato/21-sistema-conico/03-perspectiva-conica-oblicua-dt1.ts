import type { InteractiveLesson } from "@/lib/lesson/types";
import { DT1_SUBTITLES } from "@/data/lessons/shared";
import { slide, diagrama } from "@/data/lessons/tec1-helpers";

export const perspectivaConicaOblicuaDt1Lesson: InteractiveLesson = {
  slug: "perspectiva-conica-oblicua-dt1",
  title: "3. Perspectiva oblicua",
  subtitle: DT1_SUBTITLES[21],
  stage: { theme: "board" },
  steps: [
    slide("oblicua", "Método de las visuales", [], diagrama("d21-oblicua"), "visual-top"),
  ],
};
