import { notFound, permanentRedirect } from "next/navigation";
import { getInteractiveLessonAtPath, getInteractiveLessonContext } from "@/content";
import { InteractiveLessonEntryGate } from "@/components/lesson/InteractiveLessonEntryGate";
import { getAuthenticatedUserIdOrNull } from "@/lib/classrooms/authorization";
import { interactiveLessons } from "@/data/lessons";
import { resolveInteractiveLessonSlug } from "@/data/lessons/interactive-lesson-slug-redirects";
import { interactiveLessonHref, topicHref } from "@/lib/navigation/learning-trail";
import { notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { NotebookCourseProvider } from "@/components/lesson/notebook/course";
import { NotebookTopicView } from "@/components/lesson/notebook/NotebookTopicView";

type InteractiveLessonPageBodyProps = {
  lessonSlug: string;
  courseSlug?: string;
  moduleSlug?: string;
  restartRequested: boolean;
};

export async function InteractiveLessonPageBody({
  lessonSlug,
  courseSlug,
  moduleSlug,
  restartRequested,
}: InteractiveLessonPageBodyProps) {
  const resolvedSlug = resolveInteractiveLessonSlug(lessonSlug);
  if (resolvedSlug !== lessonSlug) {
    const query = restartRequested ? "?reiniciar=1" : "";
    if (courseSlug && moduleSlug) {
      permanentRedirect(`${interactiveLessonHref(courseSlug, moduleSlug, resolvedSlug)}${query}`);
    }
    permanentRedirect(`/aprender/leccion-interactiva/${resolvedSlug}${query}`);
  }

  const lesson = interactiveLessons[resolvedSlug as keyof typeof interactiveLessons];
  // Lecciones en formato libreta (migradas o escritas ya en libreta, sin versión antigua).
  const notebookTopic = notebookTopicForLesson(resolvedSlug);

  if (!lesson && !notebookTopic) {
    notFound();
  }

  const context =
    courseSlug && moduleSlug
      ? getInteractiveLessonAtPath(courseSlug, moduleSlug, resolvedSlug)
      : getInteractiveLessonContext(resolvedSlug);

  if (courseSlug && moduleSlug && !context) {
    notFound();
  }

  if (notebookTopic && context) {
    return (
      <NotebookCourseProvider
        value={{
          backHref: topicHref(context.course.slug, context.module.slug),
          backLabel: context.module.title,
          kicker: context.course.title,
          curriculumLessonId: context.lesson.id,
        }}
      >
        <NotebookTopicView topic={notebookTopic} />
      </NotebookCourseProvider>
    );
  }

  if (!lesson) {
    notFound();
  }

  const studentId = await getAuthenticatedUserIdOrNull();
  const navigation = context
    ? {
        courseSlug: context.course.slug,
        courseTitle: context.course.title,
        moduleSlug: context.module.slug,
        moduleTitle: context.module.title,
      }
    : undefined;

  return (
    <main className="flex min-h-0 flex-1 flex-col overflow-hidden">
      <InteractiveLessonEntryGate
        lesson={lesson}
        navigation={navigation}
        curriculumLessonId={context?.lesson.id}
        trackLocalProgress={Boolean(context?.lesson.id)}
        restartRequested={restartRequested}
      />
    </main>
  );
}
