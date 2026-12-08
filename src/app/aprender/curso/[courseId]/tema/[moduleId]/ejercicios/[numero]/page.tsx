import { notFound } from "next/navigation";
import { getModuleBySlug } from "@/content";
import { NotebookCourseProvider } from "@/components/lesson/notebook/course";
import { ExercisesView } from "@/components/lesson/notebook/ejercicios/ExercisesView";
import { exerciseSetFor } from "@/components/lesson/notebook/ejercicios/registry";
import { topicHref } from "@/lib/navigation/learning-trail";

type TopicExercisePageProps = {
  params: Promise<{ courseId: string; moduleId: string; numero: string }>;
};

/** Un ejercicio resuelto suelto: se abre directamente desde la página del tema, sin pasar por los anteriores. */
export default async function TopicExercisePage({ params }: TopicExercisePageProps) {
  const { courseId, moduleId, numero } = await params;
  const found = getModuleBySlug(courseId, moduleId);
  const set = exerciseSetFor(courseId, moduleId);
  const n = /^\d+$/.test(numero) ? Number(numero) : NaN;
  if (!found || !set || !(n >= 1 && n <= set.count)) {
    notFound();
  }

  return (
    <NotebookCourseProvider
      value={{
        // Se llega desde el modo «Ejercicios» del curso: se vuelve a él.
        backHref: `${topicHref(found.course.slug, found.module.slug)}?modo=ejercicios`,
        backLabel: found.module.title,
        kicker: found.course.title,
      }}
    >
      <ExercisesView set={set.id} only={n - 1} />
    </NotebookCourseProvider>
  );
}
