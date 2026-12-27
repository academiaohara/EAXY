"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  ArrowRightIcon,
  CheckIcon,
  ChevronDownIcon,
  ClipboardCheckIcon,
  FolderArchiveIcon,
  PlusIcon,
  SearchIcon,
  XIcon,
} from "lucide-react";
import { UniversitySubjectIcon } from "@/components/layout/subject-icons";
import {
  UNIVERSITY_SUBJECTS,
  universityCourseLabel,
  universityCourseOrder,
  universityHref,
  type UniversitySubject,
} from "@/content/university/catalog";
import { useLocalProgress } from "@/lib/local-progress/use-local-progress";
import type { LocalProgressStore } from "@/lib/local-progress/types";
import { cn } from "@/lib/utils";
import { toggleUniversitySubject, useUniversityMySubjects } from "./my-subjects-storage";
import { InlineStat, ProgressRing, UniversityPageHeader, pad, subjectCounts, topicProgress } from "./university-ui";

/** Preguntas de test por asignatura: total (simulacro) y por tema. */
export type UniversityTestCounts = Record<string, { total: number; topics: Record<string, number> }>;

/** Minúsculas y sin tildes, para que «maquinas» encuentre «Máquinas». */
const fold = (text: string) =>
  text
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase();

type Match = { subject: UniversitySubject; hits: string[] };

/** Busca en el título y la descripción de la asignatura y también en sus temas y lecciones. */
function searchSubjects(subjects: UniversitySubject[], query: string): Match[] {
  const q = fold(query.trim());
  if (!q) return subjects.map((subject) => ({ subject, hits: [] }));
  const out: Match[] = [];
  for (const subject of subjects) {
    const hits: string[] = [];
    for (const topic of subject.topics) {
      if (fold(topic.title).includes(q) || fold(topic.summary).includes(q)) {
        hits.push(`Tema ${topic.number}. ${topic.title}`);
      }
      for (const lesson of topic.lessons) {
        if (fold(lesson.title).includes(q)) hits.push(lesson.title);
      }
    }
    if (hits.length > 0 || fold(`${subject.title} ${subject.description}`).includes(q)) {
      out.push({ subject, hits });
    }
  }
  return out;
}

/**
 * Catálogo de illi university: buscador, filtro por curso y una fila por asignatura que se despliega
 * para ver la descripción y el índice de temas. Pensado para que siga siendo manejable con muchas asignaturas.
 */
export function UniversityCatalog({ tests = {} }: { tests?: UniversityTestCounts }) {
  const savedSlugs = useUniversityMySubjects();
  const progress = useLocalProgress();
  const [query, setQuery] = useState("");
  const [year, setYear] = useState<string | null>(null);
  const [onlyMine, setOnlyMine] = useState(false);
  const [open, setOpen] = useState<Set<string>>(
    () => new Set(UNIVERSITY_SUBJECTS.length === 1 ? [UNIVERSITY_SUBJECTS[0]!.slug] : []),
  );

  const years = useMemo(
    () =>
      [...UNIVERSITY_SUBJECTS]
        .sort((a, b) => universityCourseOrder(a) - universityCourseOrder(b))
        .map(universityCourseLabel)
        .filter((label, k, all) => all.indexOf(label) === k),
    [],
  );
  const totals = UNIVERSITY_SUBJECTS.reduce(
    (acc, s) => {
      const c = subjectCounts(s);
      return { lessons: acc.lessons + c.lessons, exercises: acc.exercises + c.exercises };
    },
    { lessons: 0, exercises: 0 },
  );

  const filtered = UNIVERSITY_SUBJECTS.filter(
    (s) => (year === null || universityCourseLabel(s) === year) && (!onlyMine || savedSlugs.includes(s.slug)),
  );
  const searching = query.trim() !== "";
  const matches = searchSubjects(filtered, query);
  const groups = years
    .map((y) => ({ year: y, items: matches.filter((m) => universityCourseLabel(m.subject) === y) }))
    .filter((g) => g.items.length > 0);

  const toggleOpen = (slug: string) =>
    setOpen((prev) => {
      const next = new Set(prev);
      if (next.has(slug)) next.delete(slug);
      else next.add(slug);
      return next;
    });

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-7 px-6 py-10 lg:px-10">
      <UniversityPageHeader
        testId="university-catalog-hero"
        kicker="illi university; Grado en Ingeniería"
        title="Catálogo de asignaturas"
        description="Teoría animada sobre el dibujo, problemas resueltos a mano y, si la asignatura lo pide, test por tema."
        aside={
          <div className="flex gap-7">
            <InlineStat
              value={UNIVERSITY_SUBJECTS.length}
              label={UNIVERSITY_SUBJECTS.length === 1 ? "asignatura" : "asignaturas"}
            />
            <InlineStat value={totals.lessons} label="lecciones" />
            <InlineStat value={totals.exercises} label="ejercicios" />
          </div>
        }
      />

      <div className="flex flex-wrap items-center gap-3" role="search">
        <label className="relative min-w-[18rem] flex-1">
          <span className="sr-only">Buscar asignatura, tema o lección</span>
          <SearchIcon
            className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-ink-muted"
            aria-hidden
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Busca una asignatura, un tema o una lección…"
            data-testid="university-catalog-search"
            className="h-11 w-full rounded-full border border-ink/[0.12] bg-white pl-11 pr-10 text-sm text-ink outline-none transition placeholder:text-ink-muted/70 focus:border-university/50 focus:ring-2 focus:ring-university/15 [&::-webkit-search-cancel-button]:hidden"
          />
          {query ? (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Borrar búsqueda"
              className="absolute right-2.5 top-1/2 flex size-7 -translate-y-1/2 items-center justify-center rounded-full text-ink-muted transition hover:bg-ink/[0.06] hover:text-ink"
            >
              <XIcon className="size-3.5" aria-hidden />
            </button>
          ) : null}
        </label>

        <div
          className="flex items-center gap-1 rounded-full border border-ink/[0.1] bg-white p-1"
          role="group"
          aria-label="Filtrar por curso"
        >
          <FilterChip active={year === null} onClick={() => setYear(null)}>
            Todos
          </FilterChip>
          {years.map((y) => (
            <FilterChip key={y} active={year === y} onClick={() => setYear(year === y ? null : y)}>
              {y}
            </FilterChip>
          ))}
        </div>

        <button
          type="button"
          onClick={() => setOnlyMine((v) => !v)}
          aria-pressed={onlyMine}
          className={cn(
            "inline-flex h-11 items-center gap-1.5 rounded-full border px-4 text-sm font-semibold transition",
            onlyMine
              ? "border-university/30 bg-university/[0.06] text-university"
              : "border-ink/[0.1] bg-white text-ink-muted hover:text-ink",
          )}
        >
          {onlyMine ? <CheckIcon className="size-4" aria-hidden /> : null}
          Solo las mías
        </button>
      </div>

      <section aria-label="Asignaturas" className="space-y-6">
        {groups.length > 0 ? (
          groups.map((group) => (
            <div key={group.year} className="space-y-2.5">
              <p className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-muted">
                {group.year}
                <span className="h-px flex-1 bg-ink/[0.08]" aria-hidden />
                <span className="tabular-nums">{group.items.length}</span>
              </p>
              <ul className="divide-y divide-ink/[0.07] overflow-hidden rounded-2xl border border-ink/[0.1] bg-white">
                {group.items.map(({ subject, hits }) => (
                  <SubjectRow
                    key={subject.slug}
                    subject={subject}
                    hits={searching ? hits : []}
                    tests={tests[subject.slug]}
                    saved={savedSlugs.includes(subject.slug)}
                    lessons={progress.lessons}
                    expanded={open.has(subject.slug) || (searching && hits.length > 0)}
                    onToggle={() => toggleOpen(subject.slug)}
                  />
                ))}
              </ul>
            </div>
          ))
        ) : (
          <div
            className="rounded-2xl border border-dashed border-ink/15 bg-white px-8 py-10 text-center"
            data-testid="university-catalog-empty"
          >
            <p className="font-brand text-xl font-medium text-ink">
              {searching ? `Ninguna asignatura coincide con «${query.trim()}».` : "No hay asignaturas con este filtro."}
            </p>
            <p className="mt-1 text-sm text-ink-muted">Prueba con otro término o búscala en el banco de apuntes.</p>
          </div>
        )}
      </section>

      <ApuntesBanner />
    </div>
  );
}

function FilterChip({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        "h-9 rounded-full px-3.5 text-sm font-semibold transition",
        active ? "bg-ink text-white" : "text-ink-muted hover:bg-ink/[0.05] hover:text-ink",
      )}
    >
      {children}
    </button>
  );
}

function SubjectRow({
  subject,
  hits,
  tests,
  saved,
  lessons,
  expanded,
  onToggle,
}: {
  subject: UniversitySubject;
  hits: string[];
  tests: UniversityTestCounts[string] | undefined;
  saved: boolean;
  lessons: LocalProgressStore["lessons"];
  expanded: boolean;
  onToggle: () => void;
}) {
  const counts = subjectCounts(subject);
  const testTotal = tests?.total ?? 0;
  const completed = subject.topics.reduce((n, t) => n + topicProgress(t, lessons).completed, 0);
  const percent = counts.lessons > 0 ? Math.round((completed / counts.lessons) * 100) : 0;
  const panelId = `catalogo-${subject.slug}`;

  return (
    <li data-testid={`university-catalog-${subject.slug}`}>
      <div className="flex items-center gap-4 px-5 py-4">
        <button
          type="button"
          onClick={onToggle}
          aria-expanded={expanded}
          aria-controls={panelId}
          className="group flex min-w-0 flex-1 items-center gap-4 text-left outline-none"
        >
          <span
            className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-university-gradient text-white"
            aria-hidden
          >
            <UniversitySubjectIcon slug={subject.slug} className="size-[22px]" />
          </span>
          <span className="min-w-0">
            <span className="block truncate font-brand text-[1.35rem] font-medium leading-tight text-ink transition group-hover:text-university group-focus-visible:text-university">
              {subject.title}
            </span>
            <span className="mt-0.5 block truncate text-xs text-ink-muted">
              {`${universityCourseLabel(subject)}; ${counts.topics} temas; ${counts.lessons} lecciones; ${counts.exercises} ejercicios${testTotal > 0 ? `; ${testTotal} preguntas de test` : ""}`}
            </span>
          </span>
          <ChevronDownIcon
            className={cn("ml-1 size-4 shrink-0 text-ink-muted transition-transform", expanded && "rotate-180")}
            aria-hidden
          />
        </button>

        <span
          className="flex shrink-0 items-center gap-2 text-xs tabular-nums text-ink-muted"
          title={`${completed} de ${counts.lessons} lecciones`}
        >
          <ProgressRing value={percent / 100} size={28} stroke={3} />
          {`${percent} %`}
        </span>

        <button
          type="button"
          onClick={() => toggleUniversitySubject(subject.slug)}
          aria-pressed={saved}
          data-testid={`university-toggle-${subject.slug}`}
          className={cn(
            "inline-flex h-9 shrink-0 items-center gap-1.5 rounded-full border px-3.5 text-[13px] font-semibold transition outline-none focus-visible:ring-2 focus-visible:ring-university/40",
            saved
              ? "border-university/30 bg-university/[0.06] text-university hover:bg-university/[0.1]"
              : "border-ink/15 bg-white text-ink hover:border-ink",
          )}
        >
          {saved ? <CheckIcon className="size-3.5" aria-hidden /> : <PlusIcon className="size-3.5" aria-hidden />}
          {saved ? "En Mis asignaturas" : "Añadir a Mis asignaturas"}
        </button>

        <Link
          href={universityHref(subject.slug)}
          data-testid={`university-subject-${subject.slug}`}
          className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-full bg-ink px-4 text-[13px] font-semibold text-white transition hover:bg-university focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-university/40"
        >
          Abrir
          <ArrowRightIcon className="size-3.5" aria-hidden />
        </Link>
      </div>

      {expanded ? (
        <div id={panelId} className="border-t border-ink/[0.06] bg-[#faf9f7] px-5 pb-5 pt-4">
          <div className="flex items-start justify-between gap-6">
            <p className="max-w-2xl text-sm leading-relaxed text-ink-muted">{subject.description}</p>
            {testTotal > 0 ? (
              <Link
                href={universityHref(subject.slug, "simulacro")}
                className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-ink-muted transition hover:text-university"
              >
                <ClipboardCheckIcon className="size-4" aria-hidden />
                Simulacro
              </Link>
            ) : null}
          </div>

          {hits.length > 0 ? (
            <p className="mt-3 text-xs text-ink-muted">
              <span className="font-semibold text-university">Coincide en: </span>
              {hits.slice(0, 4).join("; ")}
              {hits.length > 4 ? `; y ${hits.length - 4} más` : ""}
            </p>
          ) : null}

          <ol className="mt-4 grid grid-cols-2 gap-2 lg:grid-cols-3">
            {subject.topics.map((topic) => {
              const p = topicProgress(topic, lessons);
              const topicTests = tests?.topics[topic.slug] ?? 0;
              return (
                <li key={topic.slug}>
                  <Link
                    href={`${universityHref(subject.slug)}?tema=${topic.slug}`}
                    className="group flex h-full items-center gap-3 rounded-xl border border-ink/[0.08] bg-white px-3.5 py-3 transition hover:border-university/30"
                  >
                    <span className="w-6 shrink-0 font-brand text-lg font-medium tabular-nums text-ink/30 transition group-hover:text-university">
                      {pad(topic.number)}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-semibold text-ink transition group-hover:text-university">
                        {topic.title}
                      </span>
                      <span className="mt-0.5 block truncate text-[11px] text-ink-muted">
                        {`${topic.term ? `${topic.term}.er parcial; ` : ""}${p.total} lecciones${topic.exercises ? `; ${topic.exercises} ejercicios` : ""}${topicTests > 0 ? `; ${topicTests} test` : ""}`}
                      </span>
                      <span className="mt-2 block h-1 overflow-hidden rounded-full bg-ink/[0.07]">
                        <span
                          className="block h-full rounded-full bg-university-gradient"
                          style={{ width: `${Math.round(p.ratio * 100)}%` }}
                        />
                      </span>
                    </span>
                  </Link>
                </li>
              );
            })}
          </ol>
        </div>
      ) : null}
    </li>
  );
}

/** Remate: lo que no está en illi university, en el banco de apuntes de la EPI. */
export function ApuntesBanner() {
  return (
    <section className="flex items-center gap-4 rounded-2xl border border-ink/[0.08] bg-white px-5 py-4">
      <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-ink/[0.05] text-ink" aria-hidden>
        <FolderArchiveIcon className="size-[18px]" />
      </span>
      <p className="min-w-0 flex-1 text-sm text-ink-muted">
        <span className="font-semibold text-ink">¿Tu asignatura aún no está aquí? </span>
        En el banco de apuntes hay apuntes, exámenes y problemas de otras asignaturas de la EPI.
      </p>
      <Link
        href="/comunidad"
        className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-full border border-ink/15 px-4 text-[13px] font-semibold text-ink transition hover:border-ink"
      >
        Banco de apuntes
        <ArrowRightIcon className="size-3.5" aria-hidden />
      </Link>
    </section>
  );
}
