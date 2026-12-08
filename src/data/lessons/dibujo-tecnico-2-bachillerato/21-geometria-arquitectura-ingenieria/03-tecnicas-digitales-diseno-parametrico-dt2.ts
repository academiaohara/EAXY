import type { InteractiveLesson } from "@/lib/lesson/types";
import { DT2_SUBTITLES } from "@/data/lessons/shared";
import { slide, diagrama } from "@/data/lessons/tec1-helpers";

export const tecnicasDigitalesDisenoParametricoDt2Lesson: InteractiveLesson = {
  slug: "tecnicas-digitales-diseno-parametrico-dt2",
  title: "3. Técnicas digitales: diseño paramétrico y fabricación",
  subtitle: DT2_SUBTITLES[21],
  stage: { theme: "board" },
  steps: [
    slide("parametrico", "Diseño paramétrico", [], diagrama("d2-1-parametrico"), "visual-top"),
    slide("fabricacion", "Del modelo a la pieza", [], diagrama("d2-1-fabricacion"), "visual-top"),
  ],
};
