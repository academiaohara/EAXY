import { notFound } from "next/navigation";
import { getModuleBySlug } from "@/content";
import { NotebookCourseProvider } from "@/components/lesson/notebook/course";
import { ExercisesView } from "@/components/lesson/notebook/ejercicios/ExercisesView";
import { exerciseSetFor } from "@/components/lesson/notebook/ejercicios/registry";
import { topicHref } from "@/lib/navigation/learning-trail";

type TopicExercisesPageProps = {
  params: Promise<{ courseId: string; moduleId: string }>;
};

/** Ejercicios resueltos de un tema: una hoja por ejercicio, con la solución animada paso a paso. */
export default async function TopicExercisesPage({ params }: TopicExercisesPageProps) {
  const { courseId, moduleId } = await params;
  const found = getModuleBySlug(courseId, moduleId);
  const set = exerciseSetFor(courseId, moduleId);
  if (!found || !set) {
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
      <ExercisesView set={set.id} />
    </NotebookCourseProvider>
  );
}
