import Link from "next/link";
import type { ReactNode } from "react";
import { universityProgressId, type UniversitySubject, type UniversityTopic } from "@/content/university/catalog";
import type { LocalProgressStore } from "@/lib/local-progress/types";
import { cn } from "@/lib/utils";

export const pad = (n: number) => String(n).padStart(2, "0");

export function subjectCounts(subject: UniversitySubject) {
  const lessons = subject.topics.reduce((n, t) => n + t.lessons.length, 0);
  const exercises = subject.topics.reduce((n, t) => n + (t.exercises ?? 0), 0);
  return { topics: subject.topics.length, lessons, exercises };
}

/** Lecciones completadas y empezadas de un tema según el progreso guardado en el navegador. */
export function topicProgress(topic: UniversityTopic, lessons: LocalProgressStore["lessons"]) {
  let completed = 0;
  let started = 0;
  for (const lesson of topic.lessons) {
    const status = lessons[universityProgressId(lesson.notebook)];
    if (status === "completed") completed += 1;
    else if (status === "started" || status === "incomplete") started += 1;
  }
  const total = topic.lessons.length;
  return { total, completed, started, ratio: total > 0 ? completed / total : 0 };
}

/**
 * Cabecera de las secciones interiores de illi university: clara y compacta, sobre el mismo papel que el resto
 * de la página (la placa nocturna queda solo para la portada).
 */
export function UniversityPageHeader({
  kicker,
  title,
  description,
  leading,
  aside,
  className,
  testId,
}: {
  kicker: ReactNode;
  title: ReactNode;
  description?: ReactNode;
  leading?: ReactNode;
  aside?: ReactNode;
  className?: string;
  testId?: string;
}) {
  return (
    <header
      data-testid={testId}
      className={cn("flex items-end justify-between gap-8 border-b border-ink/[0.08] pb-6", className)}
    >
      <div className="flex min-w-0 items-center gap-5">
        {leading}
        <div className="min-w-0">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-university">{kicker}</p>
          <h1 className="mt-1.5 font-brand text-[2.5rem] font-medium leading-[1.02] tracking-[-0.025em] text-ink">
            {title}
          </h1>
          {description ? (
            <div className="mt-2 max-w-2xl text-[15px] leading-relaxed text-ink-muted">{description}</div>
          ) : null}
        </div>
      </div>
      {aside ? <div className="shrink-0">{aside}</div> : null}
    </header>
  );
}

/** Cifra pequeña en línea para las cabeceras claras. */
export function InlineStat({ value, label }: { value: ReactNode; label: string }) {
  return (
    <div className="flex flex-col-reverse text-right">
      <span className="text-[11px] font-medium text-ink-muted">{label}</span>
      <span className="font-brand text-[1.6rem] font-medium leading-none tabular-nums text-ink">{value}</span>
    </div>
  );
}

/** Anillo de progreso en SVG: sirve tanto en claro (tono `light`) como sobre el cielo oscuro (`dark`). */
export function ProgressRing({
  value,
  size = 44,
  stroke = 4,
  tone = "light",
  children,
  className,
  label,
}: {
  /** De 0 a 1. */
  value: number;
  size?: number;
  stroke?: number;
  tone?: "light" | "dark";
  children?: ReactNode;
  className?: string;
  label?: string;
}) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const v = Math.max(0, Math.min(1, value));
  const dark = tone === "dark";

  return (
    <span
      className={cn("relative inline-flex shrink-0 items-center justify-center", className)}
      style={{ width: size, height: size }}
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    >
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="-rotate-90">
        <defs>
          <linearGradient id={`uni-ring-${tone}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor={dark ? "#ffd6cc" : "#ff7a5c"} />
            <stop offset="1" stopColor={dark ? "#ff5247" : "#a3001f"} />
          </linearGradient>
        </defs>
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          strokeWidth={stroke}
          className={dark ? "stroke-white/12" : "stroke-ink/[0.08]"}
        />
        {v > 0 ? (
          <circle
            cx={size / 2}
            cy={size / 2}
            r={r}
            fill="none"
            strokeWidth={stroke}
            strokeLinecap="round"
            stroke={`url(#uni-ring-${tone})`}
            strokeDasharray={c}
            strokeDashoffset={c * (1 - v)}
            className="transition-[stroke-dashoffset] duration-700"
          />
        ) : null}
      </svg>
      {children ? <span className="absolute inset-0 flex items-center justify-center">{children}</span> : null}
    </span>
  );
}

/** Barra segmentada por temas: cada tramo mide lo que pesa el tema y se rellena con sus lecciones hechas. */
export function TopicSegments({
  subject,
  lessons,
  hrefFor,
}: {
  subject: UniversitySubject;
  lessons: LocalProgressStore["lessons"];
  hrefFor?: (topic: UniversityTopic) => string;
}) {
  return (
    <div className="flex w-full gap-3">
      {subject.topics.map((topic) => {
        const p = topicProgress(topic, lessons);
        const bar = (
          <>
            <span className="block h-1.5 overflow-hidden rounded-full bg-ink/[0.07]">
              <span
                className="block h-full rounded-full bg-university-gradient transition-[width] duration-700"
                style={{ width: `${Math.round(p.ratio * 100)}%` }}
              />
            </span>
            <span className="mt-1.5 flex items-baseline justify-between gap-2 text-[11px] tabular-nums text-ink-muted">
              <span className="truncate font-medium text-ink/70 group-hover:text-university">{`${topic.number}. ${topic.title}`}</span>
              <span className="shrink-0">{`${p.completed}/${p.total}`}</span>
            </span>
          </>
        );
        const title = `Tema ${topic.number}. ${topic.title}; ${p.completed} de ${p.total} lecciones`;
        return hrefFor ? (
          <Link key={topic.slug} href={hrefFor(topic)} title={title} className="group min-w-0" style={{ flex: topic.lessons.length }}>
            {bar}
          </Link>
        ) : (
          <span key={topic.slug} title={title} className="min-w-0" style={{ flex: topic.lessons.length }}>
            {bar}
          </span>
        );
      })}
    </div>
  );
}
