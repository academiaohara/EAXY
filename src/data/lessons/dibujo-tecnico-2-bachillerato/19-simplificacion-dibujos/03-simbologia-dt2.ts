import type { InteractiveLesson } from "@/lib/lesson/types";
import { DT2_SUBTITLES } from "@/data/lessons/shared";
import { slide, diagrama } from "@/data/lessons/tec1-helpers";

export const simbologiaDt2Lesson: InteractiveLesson = {
  slug: "simbologia-dt2",
  title: "3. Simbología",
  subtitle: DT2_SUBTITLES[19],
  stage: { theme: "board" },
  steps: [
    slide("simbologia", "Simbología para planos industriales", [], diagrama("d2-t19-simbologia"), "visual-top"),
  ],
};
