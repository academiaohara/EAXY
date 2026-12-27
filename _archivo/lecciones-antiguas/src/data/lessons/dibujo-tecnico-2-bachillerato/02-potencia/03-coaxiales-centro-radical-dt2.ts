import type { InteractiveLesson } from "@/lib/lesson/types";
import { DT2_SUBTITLES } from "@/data/lessons/shared";
import { slide, diagrama } from "@/data/lessons/tec1-helpers";

export const coaxialesCentroRadicalDt2Lesson: InteractiveLesson = {
  slug: "coaxiales-centro-radical-dt2",
  title: "3. Circunferencias coaxiales y centro radical",
  subtitle: DT2_SUBTITLES[2],
  stage: { theme: "board" },
  steps: [
    slide("coaxiales", "Circunferencias coaxiales", [], diagrama("d2-t2-coaxiales"), "visual-top"),
    slide("centro", "Centro radical de tres circunferencias", [], diagrama("d2-3-centro-radical"), "visual-top"),
  ],
};
