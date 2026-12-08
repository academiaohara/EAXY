import type { InteractiveLesson } from "@/lib/lesson/types";
import { DT2_SUBTITLES } from "@/data/lessons/shared";
import { construccionPasos } from "@/data/lessons/construcciones-helpers";
import { slide, diagrama } from "@/data/lessons/tec1-helpers";

export const seccionesPoliedrosPlanoProyectanteDt2Lesson: InteractiveLesson = {
  slug: "secciones-poliedros-plano-proyectante-dt2",
  title: "3. Secciones planas de poliedros",
  subtitle: DT2_SUBTITLES[11],
  stage: { theme: "board" },
  steps: [
    slide("prisma", "Sección de un prisma y su verdadera forma", [], diagrama("d2-6-seccion-prisma"), "visual-top"),
    ...construccionPasos("piramide-seccion"),
  ],
};
