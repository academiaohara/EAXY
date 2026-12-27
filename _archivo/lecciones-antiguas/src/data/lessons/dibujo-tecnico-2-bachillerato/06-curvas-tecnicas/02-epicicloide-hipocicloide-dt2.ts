import type { InteractiveLesson } from "@/lib/lesson/types";
import { DT2_SUBTITLES } from "@/data/lessons/shared";
import { slide, diagrama } from "@/data/lessons/tec1-helpers";

export const epicicloideHipocicloideDt2Lesson: InteractiveLesson = {
  slug: "epicicloide-hipocicloide-dt2",
  title: "2. Epicicloide, hipocicloide y pericicloide",
  subtitle: DT2_SUBTITLES[6],
  stage: { theme: "board" },
  steps: [
    slide("epicicloide", "La epicicloide", [], diagrama("d2-t6-epicicloide"), "visual-top"),
    slide("hipocicloide", "La hipocicloide", [], diagrama("d2-t6-hipocicloide"), "visual-top"),
    slide("pericicloide", "La pericicloide", [], diagrama("d2-t6-pericicloide"), "visual-top"),
  ],
};
