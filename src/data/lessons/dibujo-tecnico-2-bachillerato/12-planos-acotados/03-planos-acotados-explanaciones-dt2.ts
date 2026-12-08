import type { InteractiveLesson } from "@/lib/lesson/types";
import { DT2_SUBTITLES } from "@/data/lessons/shared";
import { construccionPasos } from "@/data/lessons/construcciones-helpers";
import { slide, diagrama } from "@/data/lessons/tec1-helpers";

/** Tema 12 del libro de 2.º (planos acotados): el contenido coincide con el tema 13 de 1.º, así que se reutilizan sus dibujos y prácticas. */
export const planosAcotadosExplanacionesDt2Lesson: InteractiveLesson = {
  slug: "planos-acotados-explanaciones-dt2",
  title: "3. Superficies topográficas, perfiles y explanaciones",
  subtitle: DT2_SUBTITLES[12],
  stage: { theme: "board" },
  steps: [
    slide("curvas", "Curvas de nivel", [], diagrama("d13-curvas-nivel-teoria"), "visual-top"),
    slide("perfiles", "Perfiles", [], diagrama("d13-perfiles"), "visual-top"),
    ...construccionPasos("acotados-perfil"),
    slide("desmonte", "Desmonte y terraplén de un camino", [], diagrama("d13-desmonte"), "visual-top"),
    ...construccionPasos("acotados-perfil-camino"),
    slide("explanacion", "Talud y línea de ceros", [], diagrama("d2-7-explanacion"), "visual-top"),
    ...construccionPasos("explanacion-desmonte"),
    slide("simbolos", "Signos convencionales", [], diagrama("d13-simbolos"), "visual-top"),
  ],
};
