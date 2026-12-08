import type { ReactNode } from "react";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { OrbitMark } from "@/components/marketing/orbit-mark";
import type { BreadcrumbItem } from "@/lib/navigation/learning-trail";
import { cn } from "@/lib/utils";

type PageHeroProps = {
  breadcrumbs?: BreadcrumbItem[];
  eyebrow?: ReactNode;
  /** Elemento a la izquierda del título (icono de materia, número de tema…). */
  leading?: ReactNode;
  title: ReactNode;
  description?: ReactNode;
  /** Columna derecha: estadísticas, progreso o la siguiente acción. */
  aside?: ReactNode;
  /** Fila inferior: pestañas o acciones. */
  footer?: ReactNode;
  className?: string;
  testId?: string;
  /** Escuela: azul (school) o roja (university). */
  variant?: "school" | "university";
};

/**
 * Cabecera nocturna compartida por las páginas del campus (Aprender, materias,
 * cursos, temas, práctica, perfil). Misma estética que la portada de illi.
 */
export function PageHero({
  breadcrumbs,
  eyebrow,
  leading,
  title,
  description,
  aside,
  footer,
  className,
  testId,
  variant = "school",
}: PageHeroProps) {
  const university = variant === "university";
  return (
    <section
      className={cn(
        university ? "bg-night-university" : "bg-night-sky",
        "relative isolate overflow-hidden rounded-[2rem] text-white shadow-[0_30px_70px_-45px_rgb(10_15_46/0.9)]",
        className,
      )}
      data-testid={testId}
    >
      <div className="ohara-stars pointer-events-none absolute inset-0 -z-10 opacity-70" aria-hidden />
      <OrbitMark className="pointer-events-none absolute -right-32 -top-48 -z-10 w-[28rem] opacity-40" />

      <div className="flex flex-col gap-4 px-8 py-6">
        {breadcrumbs && breadcrumbs.length > 0 ? (
          <Breadcrumbs items={breadcrumbs} tone="dark" className="-ml-1.5 text-[13px]" />
        ) : null}

        <div
          className={cn(
            "grid items-center gap-6",
            aside ? "lg:grid-cols-[minmax(0,1fr)_auto]" : undefined,
          )}
        >
          <div className="flex min-w-0 items-center gap-4">
            {leading ? <div className="shrink-0">{leading}</div> : null}
            <div className="min-w-0 space-y-1.5">
              {eyebrow ? (
                <div
                  className={cn(
                    "text-[0.72rem] font-bold uppercase tracking-[0.2em]",
                    university ? "text-[#ff9a8a]" : "text-sky",
                  )}
                >
                  {eyebrow}
                </div>
              ) : null}
              <h1 className="font-brand text-[2.1rem] font-medium leading-[1.1] tracking-[-0.02em] lg:text-[2.4rem]">
                {title}
              </h1>
              {description ? (
                <div className="max-w-2xl text-[0.95rem] leading-relaxed text-white/65">
                  {description}
                </div>
              ) : null}
            </div>
          </div>
          {aside ? <div className="min-w-0">{aside}</div> : null}
        </div>

        {footer ? <div>{footer}</div> : null}
      </div>
    </section>
  );
}

type HeroStatProps = {
  value: ReactNode;
  label: string;
};

/** Cifra grande en serif para la columna derecha de PageHero. */
export function HeroStat({ value, label }: HeroStatProps) {
  return (
    <div className="min-w-0">
      <p className="font-brand text-3xl font-medium tabular-nums leading-none text-white">{value}</p>
      <p className="mt-1.5 text-xs font-medium text-white/50">{label}</p>
    </div>
  );
}

type HeroPanelProps = {
  children: ReactNode;
  className?: string;
  testId?: string;
};

/** Panel de cristal para la columna derecha de PageHero. */
export function HeroPanel({ children, className, testId }: HeroPanelProps) {
  return (
    <div
      className={cn(
        "rounded-[1.25rem] border border-white/12 bg-white/[0.06] p-4 backdrop-blur-xl",
        className,
      )}
      data-testid={testId}
    >
      {children}
    </div>
  );
}

type SectionHeadingProps = {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  action?: ReactNode;
  id?: string;
};

/** Cabecera de sección clara: antetítulo, título en serif y acción opcional. */
export function SectionHeading({ eyebrow, title, description, action, id }: SectionHeadingProps) {
  return (
    <header className="flex items-end justify-between gap-6">
      <div className="min-w-0 space-y-2">
        {eyebrow ? (
          <p className="text-[0.7rem] font-bold uppercase tracking-[0.2em] text-indigo-brand">
            {eyebrow}
          </p>
        ) : null}
        <h2
          id={id}
          className="font-brand text-3xl font-medium tracking-[-0.015em] text-ink"
        >
          {title}
        </h2>
        {description ? <p className="max-w-2xl text-ink-muted">{description}</p> : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </header>
  );
}

/** Datos breves en línea («9 cursos · 927 lecciones») para la cabecera. */
export function HeroChips({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2 pt-1 text-xs font-medium text-white/70">
      {items.map((item) => (
        <li key={item} className="rounded-full border border-white/12 bg-white/[0.06] px-3 py-1">
          {item}
        </li>
      ))}
    </ul>
  );
}
