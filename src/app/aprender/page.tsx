import { StudyBackground } from "@/components/study/study-background";
import Link from "next/link";
import { CompassIcon } from "lucide-react";
import { RecommendationCard } from "@/components/learning/recommendation-card";
import { SearchLauncher } from "@/components/search/search-command";
import {
  LevelOnboarding,
  LevelSwitcher,
} from "@/components/study/level-picker";
import { StudySignals } from "@/components/study/study-signals";
import { MySubjects, type MySubjectRow } from "@/components/study/my-subjects";
import { getSessionUser } from "@/lib/auth/session";
import { getAuthenticatedUserIdOrNull } from "@/lib/classrooms/authorization";
import { getCourseCatalog, getCourseOutline } from "@/lib/curriculum/queries";
import {
  getCourseLevel,
  getCourseVariantLabel,
} from "@/lib/navigation/course-levels";
import { SUBJECTS, subjectOfCourse } from "@/lib/navigation/subjects";
import { resolveRecommendationHref } from "@/lib/recommendations/resolve-href";
import { getStudentRecommendation } from "@/lib/recommendations/queries";
import { studyLevelLabel } from "@/lib/study-profile/profile";
import { getStudyProfile } from "@/lib/study-profile/server";

export default async function AprenderPage() {
  const [profile, studentId, user] = await Promise.all([
    getStudyProfile(),
    getAuthenticatedUserIdOrNull(),
    getSessionUser(),
  ]);

  if (!profile) {
    return (
      <div className="flex w-full flex-1 flex-col items-center justify-center gap-6 px-6 py-14 lg:px-10">
        <LevelOnboarding />
      </div>
    );
  }

  const [catalog, recommendation] = await Promise.all([
    getCourseCatalog(),
    studentId ? getStudentRecommendation(studentId) : Promise.resolve(null),
  ]);

  const rows: MySubjectRow[] = [];
  for (const subject of SUBJECTS) {
    const atLevel = catalog
      .filter((course) => subjectOfCourse(course) === subject.key)
      .filter((course) => getCourseLevel(course.title)?.key === profile.level)
      .sort((left, right) => left.orderIndex - right.orderIndex);
    if (atLevel.length === 0) {
      continue;
    }
    const options = atLevel
      .filter((course) => course.lessonCount > 0)
      .map((course) => ({
        slug: course.slug,
        label: getCourseVariantLabel(course.title),
      }));
    const picked =
      options.find((option) => option.slug === profile.picks[subject.key]) ??
      options[0];
    const outline = picked
      ? await getCourseOutline(picked.slug, studentId)
      : null;

    rows.push({
      subject: subject.key,
      options,
      // Los ejercicios del tema no hacen falta en el inicio: se aligera lo que viaja al cliente.
      outline: outline
        ? {
            course: outline.course,
            modules: outline.modules.map((courseModule) => ({
              ...courseModule,
              topicExercises: [],
              topicPractices: [],
            })),
          }
        : null,
    });
  }

  const firstName = user?.displayName.split(/\s+/)[0];
  const recommendationHref = recommendation
    ? resolveRecommendationHref(recommendation)
    : null;

  return (
    <StudyBackground>
      <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-7 px-6 py-8 lg:px-10 lg:py-10">
        <header className="flex items-end justify-between gap-6">
          <div>
            <p className="text-[0.72rem] font-bold uppercase tracking-[0.2em] text-indigo-brand">
              Mi curso · {studyLevelLabel(profile.level)}
            </p>
            <h1 className="mt-2 font-brand text-[clamp(2rem,4vw,3.55rem)] font-medium leading-[1.1] tracking-[-0.035em] text-ink">
              {firstName ? "Hola, " : "¿Qué estudiamos "}
              <em className="font-normal text-indigo-brand">{firstName || "hoy?"}</em>
            </h1>
          </div>
          <div className="flex items-center gap-2">
            <Link
              href="/aprender/explorar"
              className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold text-ink-muted transition hover:bg-cobalt-tint hover:text-indigo-brand"
            >
              <CompassIcon className="size-4" aria-hidden />
              Otros cursos
            </Link>
            <LevelSwitcher profile={profile} />
          </div>
        </header>

        <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_29rem]">
          <SearchLauncher />
          <StudySignals />
        </div>

        {rows.length > 0 ? (
          <MySubjects
            profile={profile}
            rows={rows}
            mergeLocalProgress={!studentId}
          />
        ) : (
          <p className="rounded-[1.75rem] border border-dashed border-border p-10 text-center text-ink-muted">
            Todavía no hay asignaturas para {studyLevelLabel(profile.level)}.{" "}
            <Link
              href="/aprender/explorar"
              className="font-semibold text-indigo-brand hover:underline"
            >
              Explora otros cursos
            </Link>
            .
          </p>
        )}

        {recommendation ? (
          <RecommendationCard
            recommendation={recommendation}
            actionHref={recommendationHref}
          />
        ) : null}
      </div>
    </StudyBackground>
  );
}
