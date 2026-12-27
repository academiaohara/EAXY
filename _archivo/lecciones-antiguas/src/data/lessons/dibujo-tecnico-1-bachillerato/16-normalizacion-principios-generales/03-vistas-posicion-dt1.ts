import type { InteractiveLesson } from "@/lib/lesson/types";
import { DT1_SUBTITLES } from "@/data/lessons/shared";
import { slide, diagrama } from "@/data/lessons/tec1-helpers";

export const vistasPosicionDt1Lesson: InteractiveLesson = {
  slug: "vistas-posicion-dt1",
  title: "3. Denominación y posición de las vistas",
  subtitle: DT1_SUBTITLES[16],
  stage: { theme: "board" },
  steps: [
    slide("denominacion", "Las seis vistas", [], diagrama("d16-denominacion"), "visual-top"),
    slide("primer-diedro", "Método del primer diedro", [], diagrama("d16-primer-diedro"), "visual-top"),
    slide("tercer-diedro", "Método del tercer diedro", [], diagrama("d16-tercer-diedro"), "visual-top"),
    slide("eleccion", "Elección de las vistas y vistas particulares", [], diagrama("d16-eleccion"), "visual-top"),
  ],
};
