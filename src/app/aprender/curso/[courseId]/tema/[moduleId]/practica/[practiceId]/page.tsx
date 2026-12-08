import { notFound } from "next/navigation";
import { getModuleBySlug } from "@/content";
import { InteractiveLessonEntryGate } from "@/components/lesson/InteractiveLessonEntryGate";
import { topicPracticeLesson } from "@/data/lessons/topic-practices";

type TopicPracticePageProps = {
  params: Promise<{ courseId: string; moduleId: string; practiceId: string }>;
  searchParams: Promise<{ reiniciar?: string }>;
};

/** Un ejercicio suelto del tema, sin pasar por ninguna lección. Al terminarlo se vuelve a la página del tema. */
export default async function TopicPracticePage({ params, searchParams }: TopicPracticePageProps) {
  const { courseId, moduleId, practiceId } = await params;
  const { reiniciar } = await searchParams;
  const found = getModuleBySlug(courseId, moduleId);
  const lesson = topicPracticeLesson(courseId, moduleId, practiceId);
  if (!found || !lesson) {
    notFound();
  }

  return (
    <main className="flex min-h-0 flex-1 flex-col overflow-hidden">
      <InteractiveLessonEntryGate
        lesson={lesson}
        navigation={{
          courseSlug: found.course.slug,
          courseTitle: found.course.title,
          moduleSlug: found.module.slug,
          moduleTitle: found.module.title,
        }}
        restartRequested={reiniciar === "1" || reiniciar === "true"}
        standalone
      />
    </main>
  );
}
