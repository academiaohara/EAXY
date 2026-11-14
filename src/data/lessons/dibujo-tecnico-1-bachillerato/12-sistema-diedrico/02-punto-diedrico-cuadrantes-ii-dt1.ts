import type { InteractiveLesson } from "@/lib/lesson/types";
import { DT1_SUBTITLES } from "@/data/lessons/shared";
import { construccionPasos } from "@/data/lessons/construcciones-helpers";
import { slide, diagrama, benchTask } from "@/data/lessons/tec1-helpers";

export const puntoDiedricoCuadrantesIIDt1Lesson: InteractiveLesson = {
  slug: "punto-diedrico-cuadrantes-ii-dt1",
  title: "2. Fundamentos, notación y representación del punto II",
  subtitle: DT1_SUBTITLES[12],
  stage: { theme: "board" },
  steps: [
    slide("punto-diedros", "El punto en los cuatro diedros", [], diagrama("d12-punto-diedros"), "visual-top"),
    // La toma de medidas con el compás se practica una sola vez, con el punto del primer diedro.
    ...construccionPasos("punto-primer-diedro"),
    benchTask(
      "punto-cuatro-diedros-practica",
      "Coloca las proyecciones de los cuatro puntos",
      "punto-diedros-practica",
      [
        { title: "Punto A", text: "Mira A en el espacio y pulsa «Mirar de perfil»: los planos se ven como líneas. A queda sobre el plano horizontal y delante del vertical." },
        { title: "Punto B", text: "B está detrás del plano vertical y sobre el horizontal. Fíjate en de qué lado de cada plano queda antes de colocar B'' y B'." },
        { title: "Punto C", text: "C queda detrás del vertical y bajo el horizontal: las dos distancias son negativas y las proyecciones salen invertidas.", fact: "En el tercer diedro la horizontal queda encima de la L.T." },
        { title: "Punto D", text: "D está delante del vertical y bajo el horizontal. Con él se completa la épura de los cuatro diedros." },
      ],
      {
        question: "Mira cada punto de perfil y arrastra su proyección vertical (con dos comillas) y su proyección horizontal (con una) a la línea de referencia de la épura.",
        hint: "La cota se mide desde el plano horizontal y va en la proyección vertical. El alejamiento se mide desde el plano vertical y va en la proyección horizontal. Positivo: cota arriba de la L.T., alejamiento abajo.",
        explanation: "La proyección vertical está a la altura de la cota (arriba si es positiva) y la horizontal a la distancia del alejamiento (abajo si es positivo, porque al abatir el plano horizontal lo de delante queda debajo de la L.T.).",
      },
    ),
  ],
};
