"use client";

import { createContext, useContext, type ReactNode } from "react";

/** Datos de la lección del curso desde la que se abre la libreta. */
export type NotebookCourse = {
  /** Vuelve al tema del curso. */
  backHref: string;
  backLabel: string;
  /** Rótulo pequeño sobre el título (curso · tema). */
  kicker: string;
  /** Id de la lección en el currículo: se marca empezada y completada. */
  curriculumLessonId?: string;
  /** Las fórmulas de la teoría se escriben a mano, como en la pizarra de los problemas (University). */
  handFormulas?: boolean;
};

const NotebookCourseContext = createContext<NotebookCourse | null>(null);

export function NotebookCourseProvider({
  value,
  children,
}: {
  value: NotebookCourse;
  children: ReactNode;
}) {
  return (
    <NotebookCourseContext.Provider value={value}>
      {children}
    </NotebookCourseContext.Provider>
  );
}

export const useNotebookCourse = () => useContext(NotebookCourseContext);
