import type { InteractiveLesson } from "@/lib/lesson/types";
import { DT1_SUBTITLES } from "@/data/lessons/shared";
import { slide, diagrama } from "@/data/lessons/tec1-helpers";

export const normalizacionDt1Lesson: InteractiveLesson = {
  slug: "normalizacion-dt1",
  title: "1. La normalización",
  subtitle: DT1_SUBTITLES[16],
  stage: { theme: "board" },
  steps: [
    slide("normalizacion", "Qué es la normalización", [], diagrama("d16-normalizacion"), "visual-top"),
    slide("normas", "Normas UNE y organismos de normalización", [], diagrama("d16-normas"), "visual-top"),
  ],
};
