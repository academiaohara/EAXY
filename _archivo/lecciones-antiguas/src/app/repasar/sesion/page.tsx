import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { InteractiveLessonEntryGate } from "@/components/lesson/InteractiveLessonEntryGate";
import { buildReviewSession } from "@/lib/review/review-session";

export const metadata: Metadata = { title: "Repaso" };

type ReviewSessionPageProps = {
  searchParams: Promise<{ curso?: string; temas?: string; n?: string; s?: string }>;
};

export default async function ReviewSessionPage({ searchParams }: ReviewSessionPageProps) {
  const params = await searchParams;
  const session = buildReviewSession({
    courseSlug: params.curso ?? "",
    topicSlugs: (params.temas ?? "").split(",").filter(Boolean),
    count: Number.parseInt(params.n ?? "15", 10) || 15,
    seed: Number.parseInt(params.s ?? "1", 10) || 1,
  });

  if (!session) {
    notFound();
  }

  const firstTopic = session.topics.length === 1 ? session.topics[0] : null;

  return (
    <main className="flex min-h-0 flex-1 flex-col overflow-hidden">
      <InteractiveLessonEntryGate
        lesson={session.lesson}
        navigation={{
          courseSlug: session.course.slug,
          courseTitle: session.course.title,
          moduleSlug: firstTopic?.slug,
          moduleTitle: firstTopic?.title ?? "Repaso",
        }}
        restartRequested
      />
    </main>
  );
}
