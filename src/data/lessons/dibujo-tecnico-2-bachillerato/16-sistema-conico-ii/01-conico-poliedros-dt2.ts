import type { InteractiveLesson } from "@/lib/lesson/types";
import { DT2_SUBTITLES } from "@/data/lessons/shared";
import { slide, diagrama } from "@/data/lessons/tec1-helpers";

export const conicoPoliedrosDt2Lesson: InteractiveLesson = {
  slug: "conico-poliedros-dt2",
  title: "1. Perspectiva de poliedros",
  subtitle: DT2_SUBTITLES[16],
  stage: { theme: "board" },
  steps: [
    slide("piramide", "Pirámide por el método de las visuales", [], diagrama("d2-t16-piramide"), "visual-top"),
    slide("caja", "Caja en perspectiva oblicua", [], diagrama("d2-t16-caja-oblicua"), "visual-top"),
  ],
};
