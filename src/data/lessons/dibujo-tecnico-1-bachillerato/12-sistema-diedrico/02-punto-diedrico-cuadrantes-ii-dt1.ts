import type { InteractiveLesson } from "@/lib/lesson/types";
import { DT1_SUBTITLES } from "@/data/lessons/shared";
import { slide, diagrama } from "@/data/lessons/tec1-helpers";
import { ejercicioDiedrico } from "@/data/lessons/dibujo-tecnico-1-bachillerato/12-sistema-diedrico/ejercicios";

export const puntoDiedricoCuadrantesIIDt1Lesson: InteractiveLesson = {
  slug: "punto-diedrico-cuadrantes-ii-dt1",
  title: "2. Representación del punto. Diedros, posiciones especiales y octantes",
  subtitle: DT1_SUBTITLES[12],
  stage: { theme: "board" },
  steps: [
    slide("punto-diedros", "El punto en los cuatro diedros", [], diagrama("d12-punto-diedros"), "visual-top"),
    slide("punto-metodo", "Del espacio a la épura", [], diagrama("d12-punto-metodo"), "visual-top"),
    ejercicioDiedrico("punto-cuatro-diedros-practica"),
    slide("alfabeto", "El alfabeto del punto: 17 posiciones", [], diagrama("d12-alfabeto")),
    slide("puntos-especiales", "Puntos en los planos de proyección y en la L.T.", [], diagrama("d12-especiales"), "visual-top"),
    slide("bisectores-punto", "Puntos de los bisectores: simetría y coincidencia", [], diagrama("d12-bisectores-punto")),
    ejercicioDiedrico("puntos-especiales-practica"),
    ejercicioDiedrico("puntos-octantes-practica"),
  ],
};
