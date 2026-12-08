import type { InteractiveLesson } from "@/lib/lesson/types";
import { DT1_SUBTITLES } from "@/data/lessons/shared";
import { slide, diagrama } from "@/data/lessons/tec1-helpers";

export const fundamentosProyeccionesDiedricoIIDt1Lesson: InteractiveLesson = {
  slug: "fundamentos-proyecciones-diedrico-ii-dt1",
  title: "2. Geometría descriptiva y sistemas de representación II",
  subtitle: DT1_SUBTITLES[11],
  stage: { theme: "board" },
  steps: [
    slide("sistemas", "Los cinco sistemas de representación", [], diagrama("d11-sistemas"), "visual-top"),
    slide("diedrico", "Sistema diédrico: dibujos de taller", [], diagrama("d11-diedrico-taller")),
    slide("acotados", "Sistema de planos acotados", [], diagrama("d11-acotados"), "visual-top"),
    slide("axonometrico", "Sistemas axonométrico y de perspectiva caballera", [], diagrama("d11-axo-caballera")),
    slide("conico", "Sistema de perspectiva cónica", [], diagrama("d11-conica")),
  ],
};
