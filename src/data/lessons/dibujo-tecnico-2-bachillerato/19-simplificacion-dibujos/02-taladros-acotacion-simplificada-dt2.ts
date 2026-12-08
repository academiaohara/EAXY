import type { InteractiveLesson } from "@/lib/lesson/types";
import { DT2_SUBTITLES } from "@/data/lessons/shared";
import { slide, diagrama } from "@/data/lessons/tec1-helpers";

export const taladrosAcotacionSimplificadaDt2Lesson: InteractiveLesson = {
  slug: "taladros-acotacion-simplificada-dt2",
  title: "2. Taladros y acotación simplificada",
  subtitle: DT2_SUBTITLES[19],
  stage: { theme: "board" },
  steps: [
    slide("taladros", "Taladros simplificados", [], diagrama("d2-t19-taladros"), "visual-top"),
    slide("acotado", "Acotación simplificada", [], diagrama("d2-t19-acotado"), "visual-top"),
  ],
};
