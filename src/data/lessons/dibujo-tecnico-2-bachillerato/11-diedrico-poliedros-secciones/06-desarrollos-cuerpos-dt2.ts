import type { InteractiveLesson } from "@/lib/lesson/types";
import { DT2_SUBTITLES } from "@/data/lessons/shared";
import { construccionPasos } from "@/data/lessons/construcciones-helpers";
import { slide, diagrama } from "@/data/lessons/tec1-helpers";

export const desarrollosCuerposDt2Lesson: InteractiveLesson = {
  slug: "desarrollos-cuerpos-dt2",
  title: "6. Desarrollos de cuerpos",
  subtitle: DT2_SUBTITLES[11],
  stage: { theme: "board" },
  steps: [
    slide("desarrollos", "Prisma, cono y pirámide", [], diagrama("d2-6-desarrollos"), "visual-top"),
    ...construccionPasos("piramide-desarrollo"),
  ],
};
