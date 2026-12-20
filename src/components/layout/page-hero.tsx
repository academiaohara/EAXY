import type { ReactNode } from "react";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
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
 * Cabecera clara y compacta compartida por las páginas interiores (Explorar, materias, Repasar, práctica,
 * perfil): título en serif con una línea fina debajo. La barra superior ya es oscura, así que aquí no se repite
 * el cielo nocturno (queda solo en las portadas).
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
    <section className={cn("flex flex-col gap-4 border-b border-ink/[0.08] pb-6", className)} data-testid={testId}>
      {breadcrumbs && breadcrumbs.length > 0 ? (
        <Breadcrumbs items={breadcrumbs} className="-ml-1.5 text-[13px]" />
      ) : null}

      <div className={cn("grid items-end gap-6", aside ? "lg:grid-cols-[minmax(0,1fr)_auto]" : undefined)}>
        <div className="flex min-w-0 items-center gap-4">
          {leading ? <div className="shrink-0">{leading}</div> : null}
          <div className="min-w-0 space-y-1.5">
            {eyebrow ? (
              <div
                className={cn(
                  "text-[0.7rem] font-bold uppercase tracking-[0.18em]",
                  university ? "text-university" : "text-indigo-brand",
                )}
              >
                {eyebrow}
              </div>
            ) : null}
            <h1 className="font-brand text-[2.1rem] font-medium leading-[1.08] tracking-[-0.02em] text-ink lg:text-[2.4rem]">
              {title}
            </h1>
            {description ? (
              <div className="max-w-2xl text-[0.95rem] leading-relaxed text-ink-muted">{description}</div>
            ) : null}
          </div>
        </div>
        {aside ? <div className="min-w-0">{aside}</div> : null}
      </div>

      {footer ? <div>{footer}</div> : null}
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
      <p className="font-brand text-3xl font-medium tabular-nums leading-none text-ink">{value}</p>
      <p className="mt-1.5 text-xs font-medium text-ink-muted">{label}</p>
    </div>
  );
}

type HeroPanelProps = {
  children: ReactNode;
  className?: string;
  testId?: string;
};

/** Panel blanco para la columna derecha de PageHero. */
export function HeroPanel({ children, className, testId }: HeroPanelProps) {
  return (
    <div
      className={cn(
        "rounded-[1.25rem] border border-ink/[0.08] bg-white p-4",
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
  variant?: "school" | "university";
};

/** Cabecera de sección clara: antetítulo, título en serif y acción opcional. */
export function SectionHeading({
  eyebrow,
  title,
  description,
  action,
  id,
  variant = "school",
}: SectionHeadingProps) {
  return (
    <header className="flex items-end justify-between gap-6">
      <div className="min-w-0 space-y-2">
        {eyebrow ? (
          <p
            className={cn(
              "text-[0.7rem] font-bold uppercase tracking-[0.2em]",
              variant === "university" ? "text-university" : "text-indigo-brand",
            )}
          >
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
    <ul className="flex flex-wrap gap-2 pt-1 text-xs font-medium text-ink-muted">
      {items.map((item) => (
        <li key={item} className="rounded-full border border-ink/[0.1] bg-white px-3 py-1">
          {item}
        </li>
      ))}
    </ul>
  );
}
