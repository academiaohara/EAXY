import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowDownIcon,
  ArrowRightIcon,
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
import { ProgramPlanet } from "@/components/marketing/program-planet";
import styles from "@/components/marketing/landing.module.css";
import {
  APUNTES_COMMUNITY,
  APUNTES_DEGREES,
  SUNE_ENGLISH_URL,
  type ApuntesDegree,
} from "@/content/comunidad/apuntes";
import { BRAND, BRAND_HOME } from "@/lib/brand/illi";

export const metadata: Metadata = {
  title: {
    absolute: "Comunidad illi — Banco de apuntes de ingeniería de la EPI Gijón",
  },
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

export default function ComunidadPage() {
  return (
    <div
      className="min-h-dvh bg-[#0b1129] text-white [--accent:#78e4c4]"
      data-testid="comunidad-page"
    >
      <section className={styles.sky}>
        <div className="mx-auto w-[90%] max-w-[1260px] pt-6 lg:w-[86%]">
          <header className="relative z-10 flex items-center justify-between">
            <BrandLogo tone="dark" section="general" height={48} />
            <nav className="flex items-center gap-1 text-sm font-semibold text-white/80">
              <Link
                href={BRAND_HOME.school}
                className="rounded-full px-4 py-2 hover:bg-white/10"
              >
                {BRAND.school}
              </Link>
              <Link
                href={BRAND_HOME.university}
                className="rounded-full px-4 py-2 hover:bg-white/10"
              >
                {BRAND.university}
              </Link>
              <AppSwitcher tone="dark" />
            </nav>
          </header>
          <div className="relative flex min-h-[clamp(380px,34vw,500px)] items-center pb-16 pt-8">
            <div className={styles.copy}>
              <p className={styles.label}>
                EPI Gijón <span /> Gratis y sin registro
              </p>
              <h1 className="font-brand">
                Banco de
                <br />
                <em>apuntes.</em>
              </h1>
              <p className={styles.description}>
                Descarga apuntes, exámenes y problemas de las{" "}
                {APUNTES_DEGREES.length} titulaciones de ingeniería de la EPI.
                También puedes subir los tuyos.
              </p>
              <div className="mt-6 flex items-center gap-5">
                <a
                  href="#grados"
                  className="inline-flex items-center gap-3 rounded-full bg-white px-5 py-3 text-sm font-semibold text-night transition hover:bg-[#78e4c4]"
                >
                  Buscar mi grado{" "}
                  <ArrowDownIcon className="size-4" aria-hidden />
                </a>
                <a
                  href={APUNTES_COMMUNITY.discordUrl}
                  {...external}
                  className="inline-flex items-center gap-2 text-sm font-medium hover:text-[#78e4c4]"
                >
                  <MessagesSquareIcon className="size-4" aria-hidden /> Discord
                </a>
              </div>
            </div>
            <div
              className={styles.art}
              style={{ width: "min(48%, 590px)" }}
              aria-hidden
            >
              <ProgramPlanet program="apuntes" />
            </div>
          </div>
        </div>
      </section>

      <main
        id="grados"
        className="relative mx-auto -mt-7 w-[90%] max-w-[1260px] scroll-mt-5 pb-12 lg:w-[86%]"
      >
        <aside
          aria-labelledby="preparar-title"
          className="flex items-center gap-5 rounded-3xl border border-[#ff9ba9]/50 bg-linear-to-r from-[#392039] to-[#201c39] p-6 lg:px-8"
        >
          <GraduationCapIcon
            className="size-10 shrink-0 text-[#ff9ba9]"
            strokeWidth={1.5}
            aria-hidden
          />
          <div className="flex-1">
            <h2
              id="preparar-title"
              className="font-brand text-[clamp(21px,2vw,30px)] leading-tight"
            >
              Prepara tus asignaturas en{" "}
              <em className="whitespace-nowrap text-[#ffacb7]">
                {BRAND.university}
              </em>
            </h2>
            <p className="mt-1.5 text-sm text-[#e2d9e8]">
              Complementa tus apuntes con lecciones animadas, ejercicios
              resueltos y simulacros de examen.
            </p>
          </div>
          <Link
            href="/universidad/catalogo"
            className="inline-flex shrink-0 items-center gap-3 rounded-full bg-[#ffacb7] px-5 py-3 text-sm font-semibold text-[#30152a] transition hover:bg-white"
          >
            Ver asignaturas <ArrowRightIcon className="size-4" aria-hidden />
          </Link>
        </aside>

        <section aria-labelledby="grados-title" className="mt-12">
          <header className="flex items-end justify-between gap-6">
            <h2
              id="grados-title"
              className="font-brand text-4xl tracking-tight"
            >
              Elige tu titulación
            </h2>
            <p className="max-w-xs text-right text-xs leading-relaxed text-slate-300">
              Las carpetas de OneDrive y Google Drive se abren en otra pestaña.
            </p>
          </header>
          <ul
            className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-2"
            data-testid="comunidad-grados"
          >
            {APUNTES_DEGREES.map((degree) => (
              <DegreeCard key={degree.slug} degree={degree} />
            ))}
          </ul>
          <p className="mt-5 text-sm text-slate-300">
            ¿Ha caducado el enlace de Discord de tu grado? Entra desde el{" "}
            <a
              href={APUNTES_COMMUNITY.discordUrl}
              {...external}
              className="text-[#78e4c4] underline underline-offset-2"
            >
              servidor general
            </a>
            .
          </p>
        </section>

        <a
          href={SUNE_ENGLISH_URL}
          {...external}
          data-testid="comunidad-sune"
          className="mt-12 flex items-center gap-5 rounded-3xl border border-[#ffb575]/30 bg-[#ffb575]/5 p-6 transition hover:bg-[#ffb575]/10"
        >
          <LanguagesIcon className="size-8 text-[#ffb575]" aria-hidden />
          <div className="flex-1">
            <p className="font-brand text-2xl text-[#ffb575]">Sune English</p>
            <p className="text-sm text-slate-300">
              Practica inglés para tu Erasmus o tu primer empleo.
            </p>
          </div>
          <span className="text-sm font-semibold">Ir a suneenglish.com</span>
          <ArrowUpRightIcon className="size-5" aria-hidden />
        </a>
      </main>
      <footer className="border-t border-white/10 py-6 text-center text-xs text-slate-300">
        © {new Date().getFullYear()} {BRAND.name}. Banco de apuntes creado por
        estudiantes de la EPI Gijón. Los apuntes pertenecen a sus autores.
      </footer>
    </div>
  );
}
function DegreeCard({ degree }: { degree: ApuntesDegree }) {
  const color = DEGREE_COLOR[degree.slug] ?? "#4f46e5";

  return (
    <li
      className="group relative flex flex-col overflow-hidden rounded-[1.5rem] border border-white/15 bg-white/[0.04] p-5 transition duration-300 hover:-translate-y-0.5 hover:bg-white/[0.07]"
      style={{ ["--accent" as string]: color }}
      data-testid={`comunidad-grado-${degree.slug}`}
    >
      <span
        className="absolute inset-y-0 left-0 w-1 bg-[var(--accent)] opacity-70"
        aria-hidden
      />
      <div className="flex items-start gap-4">
        <span
          className="flex size-12 shrink-0 items-center justify-center rounded-2xl text-white shadow-sm ring-1 ring-inset ring-white/20"
          style={{
            background: `linear-gradient(135deg, ${color}, color-mix(in oklab, ${color} 60%, black))`,
          }}
          aria-hidden
        >
          <DegreeLogo slug={degree.slug} className="size-6" />
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-[0.68rem] font-bold uppercase tracking-[0.16em] text-[#78e4c4]">
            {degree.kind === "master" ? "Máster" : "Grado"}
          </p>
          <h3 className="font-brand text-[1.3rem] font-medium leading-tight text-white">
            {degree.title}
          </h3>
        </div>
        <a
          href={degree.officialUrl}
          {...external}
          title="Ficha oficial en uniovi.es"
          aria-label={`Ficha oficial de ${degree.title} en uniovi.es`}
          className="flex size-8 shrink-0 items-center justify-center rounded-full text-slate-300 transition hover:bg-white/10 hover:text-white"
        >
          <ArrowUpRightIcon className="size-4" aria-hidden />
        </a>
      </div>

      <div className="mt-auto pt-5 grid grid-cols-[1fr_auto_auto] gap-2">
        <a
          href={degree.downloadUrl}
          {...external}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-semibold text-night transition outline-none hover:bg-[#78e4c4] focus-visible:ring-2 focus-visible:ring-[#78e4c4]"
        >
          <DownloadIcon className="size-4" aria-hidden />
          Descargar apuntes
        </a>
        <SecondaryAction
          href={degree.uploadUrl}
          icon={UploadIcon}
          label="Subir"
        />
        <SecondaryAction
          href={degree.discordUrl}
          icon={MessagesSquareIcon}
          label="Discord"
        />
      </div>
    </li>
  );
}

function SecondaryAction({
  href,
  icon: Icon,
  label,
}: {
  href: string;
  icon: LucideIcon;
  label: string;
}) {
  return (
    <a
      href={href}
      {...external}
      className="inline-flex items-center gap-1.5 rounded-xl border border-white/20 px-3 py-2.5 text-sm font-semibold text-white transition outline-none hover:border-[#78e4c4] hover:text-[#78e4c4] focus-visible:ring-2 focus-visible:ring-[#78e4c4]"
    >
      <Icon className="size-4" aria-hidden />
      {label}
    </a>
  );
}
