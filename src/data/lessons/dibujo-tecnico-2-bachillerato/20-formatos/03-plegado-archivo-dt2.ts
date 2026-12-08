import type { InteractiveLesson } from "@/lib/lesson/types";
import { DT2_SUBTITLES } from "@/data/lessons/shared";
import { slide, diagrama } from "@/data/lessons/tec1-helpers";

export const plegadoArchivoDt2Lesson: InteractiveLesson = {
  slug: "plegado-archivo-dt2",
  title: "3. Plegado, reproducción y archivo",
  subtitle: DT2_SUBTITLES[20],
  stage: { theme: "board" },
  steps: [
    slide("plegado", "Plegado a formato A4", [], diagrama("d16-plegado"), "visual-top"),
    slide("archivo", "Archivo de planos", [], diagrama("d2-t20-archivo"), "visual-top"),
  ],
};
