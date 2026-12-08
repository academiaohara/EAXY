import type { InteractiveLesson } from "@/lib/lesson/types";
import { DT2_SUBTITLES } from "@/data/lessons/shared";
import { slide, diagrama } from "@/data/lessons/tec1-helpers";

/** Lo que el libro de 2.º repite del tema 21 de 1.º se enseña con sus dibujos (`d21-*`) y su práctica. */
export const conicoPlanosEscalasDt2Lesson: InteractiveLesson = {
  slug: "conico-planos-escalas-dt2",
  title: "2. Planos y escalas",
  subtitle: DT2_SUBTITLES[15],
  stage: { theme: "board" },
  steps: [
    slide("planos", "Traza y línea de fuga de un plano", [], diagrama("d2-t15-plano-fuga"), "visual-top"),
    slide("escalas", "Escalas de anchuras, profundidades y alturas", [], diagrama("d2-t15-escalas"), "visual-top"),
  ],
};
