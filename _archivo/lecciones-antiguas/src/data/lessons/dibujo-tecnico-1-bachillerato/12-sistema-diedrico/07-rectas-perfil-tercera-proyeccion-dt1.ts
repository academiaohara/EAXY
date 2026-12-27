import type { InteractiveLesson } from "@/lib/lesson/types";
import { DT1_SUBTITLES } from "@/data/lessons/shared";
import { slide, diagrama } from "@/data/lessons/tec1-helpers";
import { ejercicioDiedrico } from "@/data/lessons/dibujo-tecnico-1-bachillerato/12-sistema-diedrico/ejercicios";

export const rectasPerfilTerceraProyeccionDt1Lesson: InteractiveLesson = {
  slug: "rectas-perfil-tercera-proyeccion-dt1",
  title: "7. Rectas de perfil y tercera proyección",
  subtitle: DT1_SUBTITLES[12],
  stage: { theme: "board" },
  steps: [
    slide("perfil", "Rectas de perfil y planos bisectores", [], diagrama("d12-perfil-bisectores"), "visual-top"),
    slide("tercera", "Tercera proyección de una recta de perfil", [], diagrama("d12-tercera"), "visual-top"),
    ejercicioDiedrico("perfil-tercera-practica"),
    slide("p12", "Problema: punto de una recta de perfil", [], diagrama("d12-p12"), "visual-top"),
    slide("p13", "Problema: trazas de una recta de perfil", [], diagrama("d12-p13"), "visual-top"),
    slide("p14", "Problema: ¿se cortan o se cruzan?", [], diagrama("d12-p14"), "visual-top"),
    ejercicioDiedrico("perfil-trazas-practica"),
  ],
};
