import type { InteractiveLesson } from "@/lib/lesson/types";
import { DT2_SUBTITLES } from "@/data/lessons/shared";
import { construccionPasos } from "@/data/lessons/construcciones-helpers";
import { slide, diagrama } from "@/data/lessons/tec1-helpers";

export const prismasPiramidesDiedricoDt2Lesson: InteractiveLesson = {
  slug: "prismas-piramides-diedrico-dt2",
  title: "2. Prismas y pirámides en diédrico",
  subtitle: DT2_SUBTITLES[11],
  stage: { theme: "board" },
  steps: [
    slide("solidos", "Prisma y pirámide rectos", [], diagrama("d2-6-solidos"), "visual-top"),
    ...construccionPasos("piramide-alzado"),
  ],
};
