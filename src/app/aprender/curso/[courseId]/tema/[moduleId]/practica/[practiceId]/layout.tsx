import { cn } from "@/lib/utils";
import { lessonCourseUsesNotebookFrame } from "@/lib/lesson/frame-look";
import "@/components/lesson/lesson-libreta.css";

// Mismo marco que una lección: el `data-testid` hace que el AppShell oculte la cabecera del sitio.
export default async function TopicPracticeLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ courseId: string }>;
}) {
  const { courseId } = await params;
  // Física y Dibujo Técnico usan el marco de libreta (ver `lesson-libreta.css`).
  const libreta = lessonCourseUsesNotebookFrame(courseId);

  return (
    <div
      className={cn(
        "lesson-legacy-palette lesson-stage-theme-board fixed inset-0 z-20 flex flex-col overflow-hidden",
        libreta
          ? "lesson-look-libreta"
          : "bg-[color:var(--stage-surface,#1a2332)] text-[color:var(--stage-ink,#e8edf5)]",
      )}
      data-testid="interactive-lesson-layout"
    >
      {children}
    </div>
  );
}
