import type { InteractiveLesson } from "@/lib/lesson/types";
import { DT2_SUBTITLES } from "@/data/lessons/shared";
import { construccionPasos } from "@/data/lessons/construcciones-helpers";
import { slide, diagrama } from "@/data/lessons/tec1-helpers";

export const caballeraCircunferenciasDt2Lesson: InteractiveLesson = {
  slug: "caballera-circunferencias-dt2",
  title: "3. Circunferencia y cuerpos",
  subtitle: DT2_SUBTITLES[14],
  stage: { theme: "board" },
  steps: [
    slide("caballera", "Circunferencias y cilindros en caballera", [], diagrama("d2-7-caballera"), "visual-top"),
    slide("circunferencia", "La circunferencia en caballera", [], diagrama("d15-circunferencia"), "visual-top"),
    ...construccionPasos("cab-circunferencia-xoy"),
    slide("cuerpos", "Pirámide y cilindro", [], diagrama("d2-t14-cuerpos"), "visual-top"),
  ],
};
