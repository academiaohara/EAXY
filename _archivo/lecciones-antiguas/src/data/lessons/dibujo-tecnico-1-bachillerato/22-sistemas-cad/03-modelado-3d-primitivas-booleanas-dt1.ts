import type { InteractiveLesson } from "@/lib/lesson/types";
import { DT1_SUBTITLES } from "@/data/lessons/shared";
import { slide, diagrama } from "@/data/lessons/tec1-helpers";

export const modelado3dPrimitivasBooleanasDt1Lesson: InteractiveLesson = {
  slug: "modelado-3d-primitivas-booleanas-dt1",
  title: "3. Modelado 3D: primitivas y operaciones booleanas",
  subtitle: DT1_SUBTITLES[22],
  stage: { theme: "board" },
  steps: [
    slide("primitivas", "Primitivas, extrusión y revolución", [], diagrama("d22-primitivas"), "visual-top"),
    slide("booleanas", "Operaciones booleanas", [], diagrama("d22-booleanas"), "visual-top"),
  ],
};
