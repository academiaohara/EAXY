"use client";

import type { NotebookTopicId } from "./catalog";
import { DerivativesLesson } from "./DerivativesLesson";
import { IntegralsLesson } from "./IntegralsLesson";
import { MatricesLesson } from "./MatricesLesson";
import { PythagorasLesson } from "./PythagorasLesson";

/**
 * Dibuja uno de los temas de `/aprender/cuaderno`. Las libretas por lección se registran en
 * `vistas/<carpeta>.tsx`, y cada curso o asignatura compone la suya para no compilarlas todas a la vez.
 */
export function NotebookTopicView({ topic }: { topic: NotebookTopicId }) {
  switch (topic) {
    case "pitagoras":
      return <PythagorasLesson />;
    case "matrices":
      return <MatricesLesson />;
    case "derivadas":
      return <DerivativesLesson />;
    case "integrales":
      return <IntegralsLesson />;
  }
}
