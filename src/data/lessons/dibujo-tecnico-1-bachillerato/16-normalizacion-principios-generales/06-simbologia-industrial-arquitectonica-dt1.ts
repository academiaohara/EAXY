import type { InteractiveLesson } from "@/lib/lesson/types";
import { DT1_SUBTITLES } from "@/data/lessons/shared";
import { slide, diagrama } from "@/data/lessons/tec1-helpers";

export const simbologiaIndustrialArquitectonicaDt1Lesson: InteractiveLesson = {
  slug: "simbologia-industrial-arquitectonica-dt1",
  title: "6. Simbología industrial y arquitectónica",
  subtitle: DT1_SUBTITLES[16],
  stage: { theme: "board" },
  steps: [
    slide("electricos", "Símbolos eléctricos", [], diagrama("d16-simbolos-electricos"), "visual-top"),
    slide("arquitectura", "Símbolos arquitectónicos", [], diagrama("d16-simbolos-arquitectura"), "visual-top"),
    slide("mecanicos", "Símbolos mecánicos", [], diagrama("d16-simbolos-mecanicos"), "visual-top"),
  ],
};
