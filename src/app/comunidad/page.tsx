import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowDownIcon,
  ArrowUpRightIcon,
  DownloadIcon,
  GraduationCapIcon,
  LanguagesIcon,
  MessagesSquareIcon,
  UploadIcon,
  type LucideIcon,
} from "lucide-react";
import { DegreeLogo } from "@/components/comunidad/degree-logos";
import { BrandLogo } from "@/components/layout/brand-logo";
import { AppSwitcher } from "@/components/layout/app-switcher";
import { OrbitMark } from "@/components/marketing/orbit-mark";
import {
  APUNTES_COMMUNITY,
  APUNTES_DEGREES,
  SUNE_ENGLISH_URL,
  type ApuntesDegree,
} from "@/content/comunidad/apuntes";
import { BRAND, BRAND_HOME } from "@/lib/brand/illi";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: { absolute: "Comunidad illi — Banco de apuntes de ingeniería de la EPI Gijón" },
  description:
    "Banco de apuntes gratuito de la EPI Gijón: descarga y sube apuntes y exámenes de cada grado de ingeniería y habla con tus compañeros en Discord.",
};

const external = { target: "_blank", rel: "noopener noreferrer" } as const;

/** Color de acento de cada titulación (solo presentación). */
const DEGREE_COLOR: Record<string, string> = {
  mecanica: "#2563eb",
  "tecnologias-industriales": "#4f46e5",
  "master-industrial": "#7c3aed",
  electronica: "#0891b2",
  electrica: "#d97706",
  quimica: "#059669",
  datos: "#0d9488",
  organizacion: "#db2777",
  informatica: "#475569",
  telecomunicaciones: "#e11d48",
};

const STEPS = [
  { icon: DownloadIcon, title: "Descarga", text: "Apuntes, exámenes y problemas de cada asignatura." },
  { icon: UploadIcon, title: "Sube", text: "Comparte los tuyos con los que vienen detrás." },
  { icon: MessagesSquareIcon, title: "Pregunta", text: "Resuelve dudas en el Discord de tu grado." },
] as const;

/** Comunidad de illi: el banco de apuntes de la EPI Gijón (antes en Blogspot), gratis y sin cuenta. */
export default function ComunidadPage() {
  const year = new Date().getFullYear();

  return (
    <div className="flex min-h-dvh flex-col bg-paper text-ink" data-testid="comunidad-page">
      <section className="bg-night-sky relative isolate overflow-hidden text-white">
        <div className="ohara-stars pointer-events-none absolute inset-0 -z-10" aria-hidden />
        <OrbitMark className="pointer-events-none absolute -left-64 -top-56 -z-10 w-[46rem] opacity-30" />

        <header className="mx-auto flex h-[4.25rem] w-full max-w-6xl items-center justify-between px-8">
          <BrandLogo tone="dark" section="general" />
          <nav className="flex items-center gap-1 text-sm font-semibold text-white/70">
            <Link href={BRAND_HOME.school} className="rounded-full px-4 py-2 transition hover:bg-white/10 hover:text-white">
              {BRAND.school}
            </Link>
            <Link href={BRAND_HOME.university} className="rounded-full px-4 py-2 transition hover:bg-white/10 hover:text-white">
              {BRAND.university}
            </Link>
            <AppSwitcher tone="dark" />
          </nav>
        </header>

        <div className="mx-auto grid w-full max-w-6xl grid-cols-[1.25fr_1fr] items-center gap-14 px-8 pb-24 pt-12">
          <div className="ohara-rise">
            <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-3 py-1 text-xs font-semibold text-white/75">
              <span className="size-1.5 rounded-full bg-emerald-400" aria-hidden />
              Gratis; sin registro; EPI Gijón
            </p>
            <h1 className="mt-6 font-brand text-[3.4rem] font-medium leading-[1] tracking-[-0.03em]">
              El banco de apuntes <em className="text-brand-gradient pr-1 font-normal">de la EPI</em>
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/70">
              Apuntes, exámenes y problemas de las {APUNTES_DEGREES.length} titulaciones de ingeniería, compartidos
              por estudiantes. Entra en la carpeta de tu grado, descarga lo que necesites y sube lo tuyo.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#grados"
                className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-night transition hover:bg-white/90"
              >
                Buscar mi grado
                <ArrowDownIcon className="size-4" aria-hidden />
              </a>
              <a
                href={APUNTES_COMMUNITY.discordUrl}
                {...external}
                className="inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                <MessagesSquareIcon className="size-4" aria-hidden />
                Discord de la comunidad
              </a>
            </div>
          </div>

          <ol className="ohara-rise relative space-y-3 [animation-delay:150ms]" aria-label="Cómo funciona">
            {STEPS.map(({ icon: Icon, title, text }, i) => (
              <li
                key={title}
                className={cn(
                  "flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.06] p-5 backdrop-blur",
                  i === 1 && "translate-x-6",
                )}
              >
                <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-white text-night" aria-hidden>
                  <Icon className="size-5" />
                </span>
                <div>
                  <p className="font-brand text-lg font-medium">
                    <span className="mr-2 text-white/40">{`0${i + 1}`}</span>
                    {title}
                  </p>
                  <p className="text-sm text-white/65">{text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-20 px-8 pb-20">
        <section id="grados" aria-labelledby="grados-title" className="-mt-10 scroll-mt-6 space-y-6">
          <div className="relative rounded-[2rem] border border-border bg-white p-8 shadow-[0_40px_80px_-60px_rgb(18_26_61/0.6)]">
            <header className="flex items-end justify-between gap-6">
              <div className="space-y-2">
                <p className="text-[0.7rem] font-bold uppercase tracking-[0.2em] text-indigo-brand">
                  Universidad de Oviedo; EPI Gijón
                </p>
                <h2 id="grados-title" className="font-brand text-3xl font-medium tracking-[-0.015em]">
                  Elige tu titulación
                </h2>
              </div>
              <p className="max-w-xs text-right text-xs leading-relaxed text-ink-muted">
                Carpetas en OneDrive de la Universidad (el máster, en Google Drive). Se abren en otra pestaña.
              </p>
            </header>

            <ul className="mt-7 grid grid-cols-2 gap-4" data-testid="comunidad-grados">
              {APUNTES_DEGREES.map((degree) => (
                <DegreeCard key={degree.slug} degree={degree} />
              ))}
            </ul>

            <p className="mt-5 text-xs text-ink-muted">
              ¿Un enlace de Discord ha caducado? Entra por el{" "}
              <a href={APUNTES_COMMUNITY.discordUrl} {...external} className="font-semibold text-ink underline underline-offset-2">
                servidor general
              </a>{" "}
              y desde allí llegas al de tu grado.
            </p>
          </div>
        </section>

        <section aria-labelledby="mas-title" className="space-y-6">
          <h2 id="mas-title" className="font-brand text-3xl font-medium tracking-[-0.015em]">
            Más para tu carrera
          </h2>
          <div className="grid grid-cols-2 gap-5">
            <PromoCard
              href={BRAND_HOME.university}
              eyebrow={BRAND.university}
              title="Que te lo expliquen paso a paso"
              text="Asignaturas de ingeniería con libretas animadas, ejercicios resueltos, test por tema y simulacros."
              cta={`Entrar en ${BRAND.university}`}
              icon={GraduationCapIcon}
              className="bg-[#14040a] bg-[radial-gradient(36rem_20rem_at_100%_0%,rgb(224_41_26/0.45),transparent_70%)]"
              accent="text-[#ff8a6a]"
            />
            <PromoCard
              href={SUNE_ENGLISH_URL}
              eyebrow="Sune English; del mismo equipo"
              title="Inglés para el Erasmus y para trabajar"
              text="¿Necesitas acreditar nivel o soltarte hablando? Sune English es nuestra web para aprender inglés a tu ritmo."
              cta="Ir a suneenglish.com"
              icon={LanguagesIcon}
              className="bg-[#06201f] bg-[radial-gradient(36rem_20rem_at_100%_0%,rgb(45_212_191/0.35),transparent_70%)]"
              accent="text-teal-200"
              external
              testId="comunidad-sune"
            />
          </div>
        </section>
      </main>

      <footer className="border-t border-border bg-white">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-6 px-8 py-6 text-xs text-ink-muted">
          <p>
            © {year} {BRAND.name}; banco de apuntes creado por estudiantes de la EPI Gijón. Los apuntes son de sus
            autores.
          </p>
          <div className="flex gap-4 font-semibold">
            <a href={APUNTES_COMMUNITY.discordUrl} {...external} className="hover:text-ink">
              Discord
            </a>
            <a href={SUNE_ENGLISH_URL} {...external} className="hover:text-ink">
              Sune English
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

function DegreeCard({ degree }: { degree: ApuntesDegree }) {
  const color = DEGREE_COLOR[degree.slug] ?? "#4f46e5";

  return (
    <li
      className="group relative flex flex-col overflow-hidden rounded-[1.5rem] border border-border bg-paper/60 p-5 transition duration-300 hover:-translate-y-0.5 hover:bg-white hover:shadow-[0_24px_50px_-36px_rgb(18_26_61/0.55)]"
      style={{ ["--accent" as string]: color }}
      data-testid={`comunidad-grado-${degree.slug}`}
    >
      <span className="absolute inset-y-0 left-0 w-1 bg-[var(--accent)] opacity-70" aria-hidden />
      <div className="flex items-start gap-4">
        <span
          className="flex size-12 shrink-0 items-center justify-center rounded-2xl text-white shadow-sm ring-1 ring-inset ring-white/20"
          style={{ background: `linear-gradient(135deg, ${color}, color-mix(in oklab, ${color} 60%, black))` }}
          aria-hidden
        >
          <DegreeLogo slug={degree.slug} className="size-6" />
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-[0.68rem] font-bold uppercase tracking-[0.16em] text-[var(--accent)]">
            {degree.kind === "master" ? "Máster" : "Grado"}
          </p>
          <h3 className="font-brand text-[1.3rem] font-medium leading-tight text-ink">{degree.title}</h3>
        </div>
        <a
          href={degree.officialUrl}
          {...external}
          title="Ficha oficial en uniovi.es"
          aria-label={`Ficha oficial de ${degree.title} en uniovi.es`}
          className="flex size-8 shrink-0 items-center justify-center rounded-full text-ink-muted transition hover:bg-ink hover:text-white"
        >
          <ArrowUpRightIcon className="size-4" aria-hidden />
        </a>
      </div>

      <div className="mt-5 grid grid-cols-[1fr_auto_auto] gap-2">
        <a
          href={degree.downloadUrl}
          {...external}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-ink px-4 py-2.5 text-sm font-semibold text-white transition outline-none hover:bg-[var(--accent)] focus-visible:ring-2 focus-visible:ring-indigo-brand/40"
        >
          <DownloadIcon className="size-4" aria-hidden />
          Descargar apuntes
        </a>
        <SecondaryAction href={degree.uploadUrl} icon={UploadIcon} label="Subir" />
        <SecondaryAction href={degree.discordUrl} icon={MessagesSquareIcon} label="Discord" />
      </div>
    </li>
  );
}

function SecondaryAction({ href, icon: Icon, label }: { href: string; icon: LucideIcon; label: string }) {
  return (
    <a
      href={href}
      {...external}
      className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-white px-3.5 py-2.5 text-sm font-semibold text-ink transition outline-none hover:border-[var(--accent)] hover:text-[var(--accent)] focus-visible:ring-2 focus-visible:ring-indigo-brand/40"
    >
      <Icon className="size-4" aria-hidden />
      {label}
    </a>
  );
}

function PromoCard({
  href,
  eyebrow,
  title,
  text,
  cta,
  icon: Icon,
  className,
  accent,
  external: isExternal = false,
  testId,
}: {
  href: string;
  eyebrow: string;
  title: string;
  text: string;
  cta: string;
  icon: LucideIcon;
  className: string;
  accent: string;
  external?: boolean;
  testId?: string;
}) {
  const content = (
    <>
      <div className="ohara-stars pointer-events-none absolute inset-0 -z-10 opacity-40" aria-hidden />
      <div className="flex items-start justify-between gap-4">
        <span className={cn("flex size-12 items-center justify-center rounded-2xl bg-white/10", accent)} aria-hidden>
          <Icon className="size-5" />
        </span>
        <span
          className="flex size-10 items-center justify-center rounded-full border border-white/15 text-white/70 transition group-hover:rotate-45 group-hover:border-transparent group-hover:bg-white group-hover:text-night"
          aria-hidden
        >
          <ArrowUpRightIcon className="size-4" />
        </span>
      </div>
      <p className={cn("mt-8 text-[0.7rem] font-bold uppercase tracking-[0.2em]", accent)}>{eyebrow}</p>
      <h3 className="mt-2 font-brand text-[1.7rem] font-medium leading-tight">{title}</h3>
      <p className="mt-3 max-w-md text-[0.95rem] leading-relaxed text-white/70">{text}</p>
      <p className="mt-6 text-sm font-semibold text-white">{cta} →</p>
    </>
  );

  const classes = cn(
    "group relative isolate flex flex-col overflow-hidden rounded-[1.75rem] p-8 text-white outline-none transition duration-300 hover:-translate-y-1 focus-visible:ring-2 focus-visible:ring-white/60",
    className,
  );

  return isExternal ? (
    <a href={href} {...external} className={classes} data-testid={testId}>
      {content}
    </a>
  ) : (
    <Link href={href} className={classes} data-testid={testId}>
      {content}
    </Link>
  );
}
