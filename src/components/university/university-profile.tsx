"use client";

import Link from "next/link";
import { useMemo, useSyncExternalStore, type ReactNode } from "react";
import { ArrowRightIcon, BookOpenIcon, LibraryIcon, ListChecksIcon, TargetIcon, UserRoundIcon } from "lucide-react";
import { UniversitySubjectIcon } from "@/components/layout/subject-icons";
import { notebookKey } from "@/components/lesson/notebook/state";
import { UNIVERSITY_SUBJECTS, universityCourseLabel, universityHref, type UniversitySubject } from "@/content/university/catalog";
import { useLocalProgress } from "@/lib/local-progress/use-local-progress";
import { cn } from "@/lib/utils";
import { useUniversityMySubjects } from "./my-subjects-storage";
import { questionStatus, readStoredQuizRound } from "./quiz-storage";
import { ProgressRing, UniversityPageHeader, pad, topicProgress } from "./university-ui";

/** Test de cada tema: su clave en el navegador y la respuesta correcta de cada pregunta. */
export type UniversityProfileTests = Record<
  string,
  Record<string, { testId: string; questions: { id: string; answer: number }[] }>
>;

type TestTally = { right: number; wrong: number; total: number };

/**
 * Lee de una vez lo guardado de todos los test. La instantánea es el texto crudo de todas las claves,
 * así `useSyncExternalStore` la compara por valor y no vuelve a pintar si nada cambia.
 */
function useQuizTallies(tests: UniversityProfileTests): Record<string, TestTally> {
  const ids = useMemo(
    () => Object.values(tests).flatMap((topics) => Object.values(topics).map((t) => t.testId)),
    [tests],
  );
  const raw = useSyncExternalStore(
    (notify) => {
      window.addEventListener("storage", notify);
      window.addEventListener("focus", notify);
      return () => {
        window.removeEventListener("storage", notify);
        window.removeEventListener("focus", notify);
      };
    },
    () => {
      try {
        return ids
          .map(
            (id) =>
              window.localStorage.getItem(notebookKey(`quiz:${id}`)) ??
              window.localStorage.getItem(notebookKey(`quiz:${id}:0`)) ??
              "",
          )
          .join("\u0000");
      } catch {
        return "";
      }
    },
    () => "",
  );

  return useMemo(() => {
    const out: Record<string, TestTally> = {};
    for (const topics of Object.values(tests)) {
      for (const { testId, questions } of Object.values(topics)) {
        const tally: TestTally = { right: 0, wrong: 0, total: questions.length };
        if (raw) {
          const round = readStoredQuizRound(testId, new Set(questions.map((q) => q.id)));
          for (const q of questions) {
            const status = questionStatus(round, q.id, q.answer);
            if (status === "right") tally.right += 1;
            else if (status === "wrong") tally.wrong += 1;
          }
        }
        out[testId] = tally;
      }
    }
    return out;
  }, [raw, tests]);
}

/** Perfil de illi university: quién eres, tu avance global y, por asignatura, lecciones y test tema a tema. */
export function UniversityProfile({
  displayName,
  account,
  tests,
}: {
  displayName: string | null;
  account: ReactNode;
  tests: UniversityProfileTests;
}) {
  const progress = useLocalProgress();
  const savedSlugs = useUniversityMySubjects();
  const tallies = useQuizTallies(tests);

  const subjectStats = UNIVERSITY_SUBJECTS.map((subject) => {
    let lessons = 0;
    let completed = 0;
    let right = 0;
    let wrong = 0;
    let questions = 0;
    for (const topic of subject.topics) {
      const p = topicProgress(topic, progress.lessons);
      lessons += p.total;
      completed += p.completed;
      const t = tests[subject.slug]?.[topic.slug];
      const tally = t ? tallies[t.testId] : undefined;
      if (tally) {
        right += tally.right;
        wrong += tally.wrong;
        questions += tally.total;
      }
    }
    return { subject, lessons, completed, right, wrong, questions };
  });

  const total = subjectStats.reduce(
    (acc, s) => ({
      lessons: acc.lessons + s.lessons,
      completed: acc.completed + s.completed,
      right: acc.right + s.right,
      answered: acc.answered + s.right + s.wrong,
    }),
    { lessons: 0, completed: 0, right: 0, answered: 0 },
  );
  const accuracy = total.answered > 0 ? Math.round((total.right / total.answered) * 100) : null;

  const shown = subjectStats
    .filter((s) => savedSlugs.includes(s.subject.slug) || s.completed > 0 || s.right + s.wrong > 0)
    .sort((a, b) => Number(savedSlugs.includes(b.subject.slug)) - Number(savedSlugs.includes(a.subject.slug)));

  const initials =
    displayName
      ?.split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase() ?? "")
      .join("") ?? "";

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-8 px-6 py-10 lg:px-10">
      <UniversityPageHeader
        testId="university-profile-hero"
        kicker="illi university; Perfil"
        title={displayName ?? "Tu perfil"}
        leading={
          <span
            className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-university-gradient font-brand text-xl font-medium text-white"
            aria-hidden
          >
            {initials || <UserRoundIcon className="size-6" />}
          </span>
        }
        description={
          displayName
            ? "Tu avance en illi university, asignatura a asignatura y tema a tema."
            : "Estudias sin cuenta: tu avance se guarda solo en este navegador."
        }
        aside={account}
      />

      <section aria-label="Resumen" className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <StatTile
          icon={BookOpenIcon}
          value={`${total.completed}/${total.lessons}`}
          label="lecciones completadas"
          ratio={total.lessons > 0 ? total.completed / total.lessons : 0}
        />
        <StatTile icon={LibraryIcon} value={savedSlugs.length} label="en Mis asignaturas" />
        <StatTile icon={ListChecksIcon} value={total.answered} label="preguntas de test respondidas" />
        <StatTile
          icon={TargetIcon}
          value={accuracy === null ? "—" : `${accuracy} %`}
          label="de acierto en los test"
          ratio={accuracy === null ? undefined : accuracy / 100}
        />
      </section>

      <section aria-labelledby="perfil-asignaturas" className="space-y-4">
        <h2 id="perfil-asignaturas" className="font-brand text-[1.4rem] font-medium tracking-[-0.02em] text-ink">
          Tu avance por asignatura
        </h2>

        {shown.length > 0 ? (
          shown.map((s) => <SubjectProgressCard key={s.subject.slug} subject={s.subject} tests={tests} tallies={tallies} />)
        ) : (
          <div className="rounded-2xl border border-dashed border-ink/15 bg-white px-8 py-10 text-center">
            <p className="font-brand text-xl font-medium text-ink">Aún no has empezado ninguna asignatura.</p>
            <p className="mt-1 text-sm text-ink-muted">Añade las que estés cursando y aquí verás tu avance tema a tema.</p>
            <Link
              href="/universidad/catalogo"
              className="mt-5 inline-flex h-10 items-center gap-2 rounded-full bg-ink px-5 text-sm font-semibold text-white transition hover:bg-university"
            >
              Ir al catálogo
              <ArrowRightIcon className="size-4" aria-hidden />
            </Link>
          </div>
        )}
      </section>
    </div>
  );
}

function StatTile({
  icon: Icon,
  value,
  label,
  ratio,
}: {
  icon: typeof BookOpenIcon;
  value: ReactNode;
  label: string;
  ratio?: number;
}) {
  return (
    <div className="flex items-center gap-4 rounded-2xl border border-ink/[0.08] bg-white px-5 py-4">
      {ratio === undefined ? (
        <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-university/[0.08] text-university" aria-hidden>
          <Icon className="size-5" />
        </span>
      ) : (
        <ProgressRing value={ratio} size={44} stroke={4}>
          <Icon className="size-4 text-university" aria-hidden />
        </ProgressRing>
      )}
      <div className="min-w-0">
        <p className="font-brand text-[1.6rem] font-medium leading-none tabular-nums text-ink">{value}</p>
        <p className="mt-1 text-xs text-ink-muted">{label}</p>
      </div>
    </div>
  );
}

function SubjectProgressCard({
  subject,
  tests,
  tallies,
}: {
  subject: UniversitySubject;
  tests: UniversityProfileTests;
  tallies: Record<string, TestTally>;
}) {
  const progress = useLocalProgress();
  const rows = subject.topics.map((topic) => {
    const p = topicProgress(topic, progress.lessons);
    const t = tests[subject.slug]?.[topic.slug];
    return { topic, p, test: t ? tallies[t.testId] : undefined };
  });
  const lessons = rows.reduce((n, r) => n + r.p.total, 0);
  const completed = rows.reduce((n, r) => n + r.p.completed, 0);
  const base = universityHref(subject.slug);

  return (
    <article
      className="overflow-hidden rounded-2xl border border-ink/[0.1] bg-white"
      data-testid={`university-profile-${subject.slug}`}
    >
      <div className="flex items-center gap-4 px-6 py-4">
        <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-university-gradient text-white" aria-hidden>
          <UniversitySubjectIcon slug={subject.slug} className="size-[22px]" />
        </span>
        <div className="min-w-0 flex-1">
          <h3 className="font-brand text-[1.4rem] font-medium leading-tight text-ink">
            <Link href={base} className="transition hover:text-university">
              {subject.title}
            </Link>
          </h3>
          <p className="text-xs text-ink-muted">{`${universityCourseLabel(subject)}; ${completed} de ${lessons} lecciones`}</p>
        </div>
        <ProgressRing value={lessons > 0 ? completed / lessons : 0} size={40} stroke={4} />
      </div>

      <table className="w-full border-t border-ink/[0.07] text-sm">
        <thead className="bg-[#faf9f7] text-left text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-muted">
          <tr>
            <th className="px-6 py-2.5 font-semibold">Tema</th>
            <th className="w-[26%] px-4 py-2.5 font-semibold">Lecciones</th>
            <th className="w-[30%] px-4 py-2.5 font-semibold">Test</th>
            <th className="w-28 px-6 py-2.5" />
          </tr>
        </thead>
        <tbody className="divide-y divide-ink/[0.06]">
          {rows.map(({ topic, p, test }) => {
            const answered = test ? test.right + test.wrong : 0;
            return (
              <tr key={topic.slug} className="transition hover:bg-[#faf9f7]">
                <td className="px-6 py-3">
                  <Link href={`${base}?tema=${topic.slug}`} className="group flex items-center gap-3">
                    <span className="w-6 font-brand text-base font-medium tabular-nums text-ink/30 group-hover:text-university">
                      {pad(topic.number)}
                    </span>
                    <span className="font-semibold text-ink group-hover:text-university">{topic.title}</span>
                  </Link>
                </td>
                <td className="px-4 py-3">
                  <Bar
                    segments={[{ value: p.completed, className: "bg-university-gradient" }]}
                    total={p.total}
                    label={`${p.completed}/${p.total}`}
                  />
                </td>
                <td className="px-4 py-3">
                  {test ? (
                    <Bar
                      segments={[
                        { value: test.right, className: "bg-emerald-500" },
                        { value: test.wrong, className: "bg-university/70" },
                      ]}
                      total={test.total}
                      label={answered > 0 ? `${test.right} bien; ${test.wrong} mal; de ${test.total}` : `${test.total} sin hacer`}
                    />
                  ) : (
                    <span className="text-xs text-ink-muted">Sin test</span>
                  )}
                </td>
                <td className="px-6 py-3 text-right">
                  {test ? (
                    <Link
                      href={universityHref(subject.slug, topic.slug, "test")}
                      className="inline-flex items-center gap-1 whitespace-nowrap text-[13px] font-semibold text-ink-muted transition hover:text-university"
                    >
                      {answered > 0 ? "Repasar" : "Hacer test"}
                      <ArrowRightIcon className="size-3.5" aria-hidden />
                    </Link>
                  ) : null}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </article>
  );
}

function Bar({
  segments,
  total,
  label,
}: {
  segments: { value: number; className: string }[];
  total: number;
  label: string;
}) {
  return (
    <div>
      <div className="flex h-1.5 overflow-hidden rounded-full bg-ink/[0.07]">
        {segments.map((seg, k) => (
          <span
            key={k}
            className={cn("h-full", seg.className)}
            style={{ width: `${total > 0 ? (seg.value / total) * 100 : 0}%` }}
          />
        ))}
      </div>
      <p className="mt-1 text-[11px] tabular-nums text-ink-muted">{label}</p>
    </div>
  );
}
