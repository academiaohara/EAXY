type LessonFrameLookInput = {
  courseSlug?: string;
  lessonSlug: string;
};

/** Cursos cuyo marco de presentación comparte el lenguaje visual de la libreta. */
export function lessonCourseUsesNotebookFrame(courseSlug: string | undefined) {
  return Boolean(courseSlug?.startsWith("dibujo-tecnico") || courseSlug?.startsWith("fisica") || courseSlug?.startsWith("quimica"));
}

/** Selecciona la libreta también cuando una lección antigua se abre sin curso asociado. */
export function getLessonFrameLook({ courseSlug, lessonSlug }: LessonFrameLookInput) {
  const isTechnicalDrawing = /-dt\d$/.test(lessonSlug);
  const isPhysics = /-(fq2|fq3|fq4|fb1|f2b|q2b)$/.test(lessonSlug);

  return lessonCourseUsesNotebookFrame(courseSlug) || isTechnicalDrawing || isPhysics
    ? ("libreta" as const)
    : ("board" as const);
}
