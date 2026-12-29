import { ACCOUNT_ACCESS_ENABLED } from "@/lib/auth/access";
import Link from "next/link";
import type { Metadata } from "next";
import { LogOutIcon } from "lucide-react";
import { UniversityProfile, type UniversityProfileTests } from "@/components/university/university-profile";
import { UNIVERSITY_SUBJECTS } from "@/content/university/catalog";
import { universityTopicTest } from "@/content/university/tests";
import { topicQuizId } from "@/content/university/tests/types";
import { signOut } from "@/lib/auth/adult-actions";
import { getSessionUser } from "@/lib/auth/session";

export const metadata: Metadata = {
  title: { absolute: "Perfil — illi university" },
  description: "Tu perfil en illi university: lecciones completadas y resultados de los test, tema a tema.",
};

export default async function UniversityProfilePage() {
  const user = await getSessionUser();

  const tests: UniversityProfileTests = Object.fromEntries(
    UNIVERSITY_SUBJECTS.map((subject) => [
      subject.slug,
      Object.fromEntries(
        subject.topics
          .map((topic) => [topic.slug, universityTopicTest(subject.slug, topic.slug)] as const)
          .filter(([, questions]) => questions.length > 0)
          .map(([topicSlug, questions]) => [
            topicSlug,
            {
              testId: topicQuizId(subject.slug, topicSlug),
              questions: questions.map((q) => ({ id: q.id, answer: q.answer })),
            },
          ]),
      ),
    ]),
  );

  const account = user ? (
    <form action={signOut}>
      <button
        type="submit"
        className="inline-flex h-10 items-center gap-2 rounded-full border border-ink/15 bg-white px-5 text-sm font-semibold text-ink transition hover:border-ink"
      >
        <LogOutIcon className="size-4" aria-hidden />
        Cerrar sesión
      </button>
    </form>
  ) : ACCOUNT_ACCESS_ENABLED ? (
    <div className="flex items-center gap-2">
      <Link
        href="/login"
        className="inline-flex h-10 items-center rounded-full border border-ink/15 bg-white px-5 text-sm font-semibold text-ink transition hover:border-ink"
      >
        Entrar
      </Link>
      <Link
        href="/registro"
        className="inline-flex h-10 items-center rounded-full bg-university px-5 text-sm font-semibold text-white transition hover:bg-university/90"
      >
        Crear cuenta
      </Link>
    </div>
  ) : null;

  return <UniversityProfile displayName={user?.displayName ?? null} account={account} tests={tests} />;
}
