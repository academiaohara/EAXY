import { ACCOUNT_ACCESS_ENABLED } from "@/lib/auth/access";
import Link from "next/link";
import { UserRoundIcon } from "lucide-react";
import { PageHero } from "@/components/layout/page-hero";
import { ProgressOverview } from "@/components/progress/progress-overview";
import { getSessionUser } from "@/lib/auth/session";
import { getAuthenticatedUserIdOrNull } from "@/lib/classrooms/authorization";
import { getAccountLessonStatuses, getProgressCourses } from "@/lib/progress/progress-overview";
import { studyLevelLabel } from "@/lib/study-profile/profile";
import { getMyCourseSlugs } from "@/lib/study-profile/my-courses";
import { getStudyProfile } from "@/lib/study-profile/server";

export const metadata = { title: "Mi progreso" };

function initials(name: string): string {
  return (
    name
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase() ?? "")
      .join("") || "?"
  );
}

export default async function PerfilPage() {
  const [studentId, user, profile] = await Promise.all([
    getAuthenticatedUserIdOrNull(),
    getSessionUser(),
    getStudyProfile(),
  ]);
  const accountStatuses = await getAccountLessonStatuses(studentId);

  return (
    <div className="mx-auto w-full max-w-6xl space-y-10 px-6 py-10 lg:px-10 lg:py-12">
      <PageHero
        leading={
          <span
            className="flex size-14 items-center justify-center rounded-2xl bg-brand-gradient font-brand text-xl font-medium text-white"
            aria-hidden
          >
            {user ? initials(user.displayName) : <UserRoundIcon className="size-6" />}
          </span>
        }
        eyebrow={profile ? `Mi progreso; ${studyLevelLabel(profile.level)}` : "Mi progreso"}
        title={user ? user.displayName : "Tu progreso"}
        description={
          user ? (
            "Todo lo que has avanzado, asignatura a asignatura y tema a tema."
          ) : (
            <p data-testid="progreso-guest-notice">
              Tu progreso se guarda solo en este navegador.
              {ACCOUNT_ACCESS_ENABLED ? (
                <>
                  {" "}
                  <Link href="/registro" className="font-semibold text-indigo-brand underline-offset-4 hover:underline">
                    Crea una cuenta
                  </Link>{" "}
                  para no perderlo.
                </>
              ) : null}
            </p>
          )
        }
      />

      <ProgressOverview
        courses={getProgressCourses()}
        accountStatuses={accountStatuses}
        myCourseSlugs={[...getMyCourseSlugs(profile)]}
      />
    </div>
  );
}
