import type { InteractiveLesson } from "@/lib/lesson/types";
import { DT2_SUBTITLES } from "@/data/lessons/shared";
import { slide, diagrama } from "@/data/lessons/tec1-helpers";

export const conicaSolidosDt2Lesson: InteractiveLesson = {
  slug: "conica-solidos-dt2",
  title: "4. Cónica de sólidos: una casa",
  subtitle: DT2_SUBTITLES[15],
  stage: { theme: "board" },
  steps: [
    slide("conica", "Una casa en cónica oblicua", [], diagrama("d2-7-conica"), "visual-top"),
  ],
};
