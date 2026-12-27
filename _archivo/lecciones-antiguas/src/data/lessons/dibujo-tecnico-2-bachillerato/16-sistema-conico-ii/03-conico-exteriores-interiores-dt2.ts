import type { InteractiveLesson } from "@/lib/lesson/types";
import { DT2_SUBTITLES } from "@/data/lessons/shared";
import { slide, diagrama } from "@/data/lessons/tec1-helpers";

export const conicoExterioresInterioresDt2Lesson: InteractiveLesson = {
  slug: "conico-exteriores-interiores-dt2",
  title: "3. Exteriores e interiores",
  subtitle: DT2_SUBTITLES[16],
  stage: { theme: "board" },
  steps: [
    slide("exterior", "Exterior: una casa", [], diagrama("d2-7-conica"), "visual-top"),
    slide("interior", "Interior en perspectiva frontal", [], diagrama("d2-t16-interior"), "visual-top"),
  ],
};
