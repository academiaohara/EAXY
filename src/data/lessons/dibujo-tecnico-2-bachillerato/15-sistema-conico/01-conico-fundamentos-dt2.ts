import type { InteractiveLesson } from "@/lib/lesson/types";
import { DT2_SUBTITLES } from "@/data/lessons/shared";
import { slide, diagrama } from "@/data/lessons/tec1-helpers";

/** Lo que el libro de 2.º repite del tema 21 de 1.º se enseña con sus dibujos (`d21-*`) y su práctica. */
export const conicoFundamentosDt2Lesson: InteractiveLesson = {
  slug: "conico-fundamentos-dt2",
  title: "1. Fundamentos y elementos del sistema",
  subtitle: DT2_SUBTITLES[15],
  stage: { theme: "board" },
  steps: [
    slide("elementos", "Elementos del sistema cónico", [], diagrama("d21-elementos"), "visual-top"),
    slide("fugas", "Puntos de fuga", [], diagrama("d21-fugas"), "visual-top"),
    slide("recta", "Traza y punto de fuga de una recta", [], diagrama("d2-t15-recta-fuga"), "visual-top"),
  ],
};
