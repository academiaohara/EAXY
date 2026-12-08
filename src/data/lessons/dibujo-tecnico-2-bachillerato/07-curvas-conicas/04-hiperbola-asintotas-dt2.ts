import type { InteractiveLesson } from "@/lib/lesson/types";
import { DT2_SUBTITLES } from "@/data/lessons/shared";
import { construccionPasos } from "@/data/lessons/construcciones-helpers";
import { slide, diagrama } from "@/data/lessons/tec1-helpers";

export const hiperbolaAsintotasDt2Lesson: InteractiveLesson = {
  slug: "hiperbola-asintotas-dt2",
  title: "4. La hipérbola: tangentes, intersecciones y asíntotas",
  subtitle: DT2_SUBTITLES[7],
  stage: { theme: "board" },
  steps: [
    slide("elementos", "Asíntotas y circunferencias de la hipérbola", [], diagrama("d2-4-hiperbola"), "visual-top"),
    ...construccionPasos("hiperbola-tangente-punto"),
    slide("exterior", "Tangentes desde un punto exterior", [], diagrama("d2-t7-hiperbola-exterior"), "visual-top"),
    slide("paralelas", "Tangentes paralelas a una dirección", [], diagrama("d2-t7-hiperbola-paralelas"), "visual-top"),
    slide("recta", "Intersección con una recta", [], diagrama("d2-t7-hiperbola-recta"), "visual-top"),
    slide("asintotas", "Hipérbola dadas las asíntotas y un punto", [], diagrama("d2-t7-hiperbola-asintotas"), "visual-top"),
  ],
};
