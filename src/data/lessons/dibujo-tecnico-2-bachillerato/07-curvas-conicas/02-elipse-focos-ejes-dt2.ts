import type { InteractiveLesson } from "@/lib/lesson/types";
import { DT2_SUBTITLES } from "@/data/lessons/shared";
import { construccionPasos } from "@/data/lessons/construcciones-helpers";
import { slide, diagrama } from "@/data/lessons/tec1-helpers";

export const elipseFocosEjesDt2Lesson: InteractiveLesson = {
  slug: "elipse-focos-ejes-dt2",
  title: "2. La elipse: tangentes e intersección con una recta",
  subtitle: DT2_SUBTITLES[7],
  stage: { theme: "board" },
  steps: [
    slide("circunferencias", "Circunferencia principal y focal", [], diagrama("d2-4-elipse-circunferencias"), "visual-top"),
    ...construccionPasos("elipse-tangente-punto"),
    ...construccionPasos("elipse-tangentes-exterior"),
    slide("paralelas", "Tangentes paralelas a una dirección", [], diagrama("d2-t7-elipse-paralelas"), "visual-top"),
    slide("recta", "Intersección con una recta", [], diagrama("d2-t7-elipse-recta"), "visual-top"),
  ],
};
