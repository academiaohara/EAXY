import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRightIcon,
  BookOpenCheckIcon,
  CheckIcon,
  ChevronDownIcon,
  CompassIcon,
  GraduationCapIcon,
  RouteIcon,
  SparkleIcon,
} from "lucide-react";
import { BrandLogo } from "@/components/layout/brand-logo";
import { SiteHeader } from "@/components/layout/site-header";
import { DemoExercise } from "@/components/marketing/demo-exercise";
import { HeroEquation } from "@/components/marketing/hero-equation";
import { HomeContinueCard } from "@/components/marketing/home-continue-card";
import { HomeCourseExplorer } from "@/components/marketing/home-course-explorer";
import { OrbitMark } from "@/components/marketing/orbit-mark";
import { SchoolCard } from "@/components/marketing/school-card";
import { Button } from "@/components/ui/button";
import { curriculum } from "@/content";
import { BRAND_HOME } from "@/lib/brand/illi";
import { getAuthenticatedUserIdOrNull } from "@/lib/classrooms/authorization";
import { getAprenderContinueStudying } from "@/lib/curriculum/aprender-home";
import { SUBJECTS } from "@/lib/navigation/subjects";

const steps = [
  {
    icon: CompassIcon,
    number: "I",
    title: "Elige tu curso",
    description: "Entra en una materia y abre tu año. Si hay itinerarios, aparecen después.",
  },
  {
    icon: BookOpenCheckIcon,
    number: "II",
    title: "Aprende haciendo",
    description: "Explicaciones visuales, preguntas concretas y feedback en cada paso.",
  },
  {
    icon: RouteIcon,
    number: "III",
    title: "Sigue tu ruta",
    description: "Tu progreso queda a la vista e illi te lleva siempre al siguiente paso útil.",
  },
];

const faqs = [
  {
    q: "¿Para quién es illi school?",
    a: "Para estudiantes de ESO y Bachillerato que quieren entender, practicar y avanzar en ciencias a su ritmo.",
  },
  {
    q: "¿Qué relación tiene con illi university?",
    a: "Son dos escuelas de la misma casa. illi school cubre ESO y Bachillerato; illi university acompaña después, en la universidad.",
  },
  {
    q: "¿Puedo empezar sin registrarme?",
    a: "Sí. Abre una materia y empieza de inmediato. El progreso se guarda en este navegador.",
  },
  {
    q: "¿Qué gano con una cuenta?",
    a: "Tu progreso se sincroniza para que puedas continuar en otro momento o en otro ordenador.",
  },
  {
    q: "¿Cómo decide illi qué hacer después?",
    a: "Con reglas claras basadas en las lecciones completadas, tus intentos y el dominio de cada concepto.",
  },
];

function countCatalog() {
  let lessons = 0;
  let courses = 0;
  for (const course of curriculum.courses) {
    const courseLessons = course.modules.reduce((total, m) => total + m.lessons.length, 0);
    lessons += courseLessons;
    if (courseLessons > 0) courses += 1;
  }
  return { lessons, courses, subjects: SUBJECTS.length };
}

const eyebrow =
  "text-[0.72rem] font-bold uppercase tracking-[0.2em] text-indigo-brand";
const sectionTitle =
  "font-brand text-[2.6rem] font-medium leading-[1.05] tracking-[-0.02em] text-ink lg:text-5xl";

export const metadata: Metadata = {
  title: { absolute: "illi school — Matemáticas, física y tecnología para ESO y Bachillerato" },
};

export default async function SchoolHomePage() {
  const studentId = await getAuthenticatedUserIdOrNull();
  const continueStudying = await getAprenderContinueStudying(studentId);
  const courses = [...curriculum.courses].sort((a, b) => a.orderIndex - b.orderIndex);
  const stats = countCatalog();

  return (
    <div className="campus-motion flex flex-1 flex-col bg-paper">
      {/* ── Hero nocturno ─────────────────────────────────────────── */}
      <div className="bg-night-sky relative isolate overflow-hidden text-white">
        <div className="ohara-stars pointer-events-none absolute inset-0 -z-10" aria-hidden />
        <OrbitMark className="pointer-events-none absolute -right-48 top-1/2 -z-10 w-[56rem] -translate-y-1/2 opacity-60" />

        <SiteHeader tone="dark" section="school" />

        <section className="mx-auto grid w-full max-w-7xl items-center gap-14 px-6 pb-24 pt-16 lg:grid-cols-[minmax(0,1.1fr)_minmax(24rem,0.9fr)] lg:px-8 lg:pb-28 lg:pt-20">
          <div className="ohara-rise max-w-2xl">
            <p className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.06] py-1 pl-1 pr-3.5 text-xs font-semibold text-white/80 backdrop-blur">
              <span className="rounded-full bg-brand-gradient px-2 py-0.5 text-[0.65rem] font-bold uppercase tracking-wider text-white">
                School
              </span>
              ESO y Bachillerato · Ciencias
            </p>
            <h1 className="mt-7 font-brand text-[3.4rem] font-medium leading-[0.98] tracking-[-0.03em] lg:text-[4.75rem]">
              Las ciencias, <em className="text-brand-gradient pr-1 font-normal">por fin</em>{" "}
              claras.
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-white/70">
              Matemáticas, física, tecnología y dibujo técnico explicados paso a paso, con
              práctica que te responde al momento y una ruta que siempre sabe qué viene después.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Button
                size="lg"
                variant="brand"
                className="h-12 rounded-full px-7 text-base"
                nativeButton={false}
                render={<Link href="#materias" />}
              >
                Elegir mi curso
                <ArrowRightIcon data-icon="inline-end" aria-hidden />
              </Button>
              <Button
                size="lg"
                variant="glass"
                className="h-12 rounded-full px-7 text-base"
                nativeButton={false}
                render={<Link href="#como-funciona" />}
              >
                Ver cómo funciona
              </Button>
            </div>
            <ul className="mt-9 flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium text-white/60">
              {["Sin registro para empezar", "Feedback inmediato", "Progreso claro"].map((item) => (
                <li key={item} className="inline-flex items-center gap-2">
                  <span className="flex size-4 items-center justify-center rounded-full bg-sky/20 text-sky">
                    <CheckIcon className="size-3" strokeWidth={3} aria-hidden />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="ohara-rise relative [animation-delay:150ms]">
            <div
              className="pointer-events-none absolute -inset-6 rounded-[2.5rem] bg-[radial-gradient(closest-side,rgb(90_200_250/0.35),transparent)] blur-2xl"
              aria-hidden
            />
            {continueStudying ? (
              <HomeContinueCard entry={continueStudying.primary} />
            ) : (
              <LessonPreviewCard />
            )}
          </div>
        </section>

        <dl className="mx-auto grid w-full max-w-7xl grid-cols-3 border-t border-white/[0.08] px-6 lg:px-8">
          {[
            { value: stats.subjects, label: "materias" },
            { value: stats.courses, label: "cursos con lecciones" },
            { value: stats.lessons, label: "lecciones" },
          ].map((stat, index) => (
            <div
              key={stat.label}
              className={`flex items-baseline gap-3 py-7 ${index > 0 ? "border-l border-white/[0.08] pl-8" : ""}`}
            >
              <dt className="sr-only">{stat.label}</dt>
              <dd className="font-brand text-4xl font-medium tabular-nums text-white">{stat.value}</dd>
              <dd className="text-sm text-white/55">{stat.label}</dd>
            </div>
          ))}
        </dl>
      </div>

      <main className="flex-1">
        {/* ── Materias ──────────────────────────────────────────────── */}
        <section
          id="materias"
          aria-labelledby="materias-title"
          className="relative scroll-mt-20 px-6 py-24 lg:px-8 lg:py-28"
        >
          <div className="ohara-grid pointer-events-none absolute inset-x-0 top-0 h-80" aria-hidden />
          <div className="relative mx-auto w-full max-w-7xl">
            <div className="flex items-end justify-between gap-6">
              <div className="max-w-2xl">
                <p className={eyebrow}>Materias</p>
                <h2 id="materias-title" className={`mt-4 ${sectionTitle}`}>
                  ¿Qué quieres aprender?
                </h2>
                <p className="mt-4 text-lg text-ink-muted">
                  Elige una materia. Dentro verás tus años y, solo cuando haga falta, el itinerario.
                </p>
              </div>
              <Link
                href="/aprender/explorar"
                className="group inline-flex items-center gap-1.5 rounded-full border border-border bg-white px-4 py-2 text-sm font-semibold text-ink shadow-sm transition hover:border-indigo-brand/30 hover:text-indigo-brand"
              >
                Ver todos los cursos
                <ArrowRightIcon className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
              </Link>
            </div>
            <div className="mt-12">
              <HomeCourseExplorer courses={courses} />
            </div>
          </div>
        </section>

        {/* ── Cómo funciona ────────────────────────────────────────── */}
        <section
          id="como-funciona"
          aria-labelledby="como-funciona-title"
          className="scroll-mt-20 border-y border-border bg-white px-6 py-24 lg:px-8 lg:py-28"
        >
          <div className="mx-auto w-full max-w-7xl">
            <div className="grid gap-6 lg:grid-cols-[1fr_1fr] lg:items-end">
              <div>
                <p className={eyebrow}>Cómo funciona</p>
                <h2 id="como-funciona-title" className={`mt-4 ${sectionTitle}`}>
                  Menos dudas. Más avanzar.
                </h2>
              </div>
              <p className="max-w-md text-lg leading-relaxed text-ink-muted lg:justify-self-end">
                La estructura siempre te orienta: dónde estás, qué estás aprendiendo y qué viene
                después.
              </p>
            </div>
            <ol className="relative mt-16 grid gap-6 md:grid-cols-3">
              <span
                className="pointer-events-none absolute left-[16%] right-[16%] top-8 hidden h-px bg-gradient-to-r from-sky/0 via-indigo-brand/30 to-sky/0 md:block"
                aria-hidden
              />
              {steps.map((step) => {
                const Icon = step.icon;
                return (
                  <li
                    key={step.number}
                    className="group relative rounded-[1.75rem] border border-border bg-paper p-7 transition hover:-translate-y-1 hover:border-indigo-brand/25 hover:bg-white hover:shadow-[0_30px_60px_-40px_rgb(88_86_214/0.55)]"
                  >
                    <div className="flex items-center justify-between">
                      <span className="flex size-16 items-center justify-center rounded-2xl bg-night text-sky shadow-[0_12px_30px_-14px_rgb(10_15_46/0.8)] transition group-hover:bg-brand-gradient group-hover:text-white">
                        <Icon className="size-6" aria-hidden />
                      </span>
                      <span className="font-brand text-5xl font-light italic text-ink/10">
                        {step.number}
                      </span>
                    </div>
                    <h3 className="mt-7 font-brand text-2xl font-medium tracking-tight text-ink">
                      {step.title}
                    </h3>
                    <p className="mt-2.5 leading-relaxed text-ink-muted">{step.description}</p>
                  </li>
                );
              })}
            </ol>
          </div>
        </section>

        {/* ── Demo ──────────────────────────────────────────────────── */}
        <section aria-labelledby="demo-title" className="px-6 py-24 lg:px-8 lg:py-28">
          <div className="mx-auto grid w-full max-w-7xl gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
            <div className="max-w-xl">
              <p className={eyebrow}>Dentro de una lección</p>
              <h2 id="demo-title" className={`mt-4 ${sectionTitle}`}>
                Las ideas se entienden cuando puedes{" "}
                <em className="text-brand-gradient-strong font-normal">probarlas</em>.
              </h2>
              <p className="mt-5 text-lg leading-relaxed text-ink-muted">
                Una explicación visual y una pregunta concreta convierten la teoría en algo que
                puedes comprobar por ti mismo.
              </p>
              <ul className="mt-8 grid gap-3 text-ink">
                {[
                  "Diapositivas animadas, no muros de texto",
                  "Herramientas para manipular valores y ver el resultado",
                  "Corrección al instante con la explicación",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3 font-medium">
                    <SparkleIcon className="size-4 shrink-0 text-indigo-brand" aria-hidden />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-night-sky relative overflow-hidden rounded-[2.25rem] p-8 shadow-[0_40px_80px_-50px_rgb(10_15_46/0.9)] lg:p-10">
              <div className="ohara-stars pointer-events-none absolute inset-0" aria-hidden />
              <div className="relative grid gap-5">
                <HeroEquation />
                <DemoExercise />
              </div>
            </div>
          </div>
        </section>

        {/* ── Una casa, dos escuelas ───────────────────────────────── */}
        <section
          aria-labelledby="escuelas-title"
          className="border-t border-border bg-white px-6 py-24 lg:px-8 lg:py-28"
        >
          <div className="mx-auto w-full max-w-7xl">
            <div className="mx-auto max-w-2xl text-center">
              <p className={eyebrow}>illi education</p>
              <h2 id="escuelas-title" className={`mt-4 ${sectionTitle}`}>
                Una casa, dos escuelas.
              </h2>
              <p className="mt-5 text-lg leading-relaxed text-ink-muted">
                La misma forma de aprender, desde el instituto hasta la universidad.
              </p>
            </div>
            <div className="mt-14 grid gap-6 md:grid-cols-2">
              <SchoolCard
                school="school"
                tag="Estás aquí"
                level="ESO y Bachillerato"
                description="Matemáticas, física, tecnología y dibujo técnico con lecciones interactivas y práctica guiada."
                href="/aprender"
                cta="Entrar en illi school"
              />
              <SchoolCard
                school="university"
                tag="Escuela hermana"
                level="Universidad"
                description="Cuando des el salto, illi university continúa contigo con el mismo cuidado por las explicaciones."
                href={BRAND_HOME.university}
                cta="Visitar illi university"
              />
            </div>
          </div>
        </section>

        {/* ── Preguntas frecuentes ─────────────────────────────────── */}
        <section aria-labelledby="preguntas-title" className="px-6 py-24 lg:px-8 lg:py-28">
          <div className="mx-auto grid w-full max-w-7xl gap-12 lg:grid-cols-[0.7fr_1.3fr]">
            <div>
              <p className={eyebrow}>Antes de empezar</p>
              <h2 id="preguntas-title" className={`mt-4 ${sectionTitle}`}>
                Preguntas frecuentes
              </h2>
              <p className="mt-5 max-w-sm text-ink-muted">
                Lo que suele preguntarse antes de abrir la primera lección.
              </p>
            </div>
            <div className="divide-y divide-border overflow-hidden rounded-[1.75rem] border border-border bg-white">
              {faqs.map((faq) => (
                <details key={faq.q} className="group px-7 py-5 open:bg-sky-tint/40">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-semibold text-ink [&::-webkit-details-marker]:hidden">
                    {faq.q}
                    <span className="flex size-8 shrink-0 items-center justify-center rounded-full border border-border bg-paper transition group-open:rotate-180 group-open:border-indigo-brand/30 group-open:text-indigo-brand">
                      <ChevronDownIcon className="size-4" aria-hidden />
                    </span>
                  </summary>
                  <p className="mt-3 max-w-2xl leading-relaxed text-ink-muted">{faq.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* ── Llamada final ────────────────────────────────────────── */}
        <section className="px-6 pb-24 lg:px-8 lg:pb-28">
          <div className="bg-night-sky relative mx-auto max-w-7xl overflow-hidden rounded-[2.5rem] px-14 py-16 text-white">
            <div className="ohara-stars pointer-events-none absolute inset-0" aria-hidden />
            <OrbitMark className="pointer-events-none absolute -right-24 -top-80 w-[38rem] opacity-70" />
            <div className="relative flex items-center justify-between gap-12">
              <div className="max-w-2xl">
                <p className="inline-flex items-center gap-2 text-[0.72rem] font-bold uppercase tracking-[0.2em] text-sky">
                  <GraduationCapIcon className="size-4" aria-hidden />
                  Tu ruta empieza aquí
                </p>
                <h2 className="mt-4 font-brand text-4xl font-medium leading-tight tracking-[-0.02em] lg:text-5xl">
                  Elige tu curso y abre la primera lección.
                </h2>
              </div>
              <Button
                variant="brand"
                size="lg"
                className="relative h-12 shrink-0 rounded-full px-7 text-base"
                nativeButton={false}
                render={<Link href="/aprender" />}
              >
                Ir a Mi curso
                <ArrowRightIcon data-icon="inline-end" aria-hidden />
              </Button>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}

function LessonPreviewCard() {
  return (
    <div className="ohara-float relative overflow-hidden rounded-[1.75rem] border border-white/12 bg-white/[0.06] p-2 shadow-[0_40px_80px_-40px_rgb(0_0_0/0.8)] backdrop-blur-xl">
      <div className="flex items-center justify-between px-4 py-3">
        <div className="flex gap-1.5" aria-hidden>
          <span className="size-2.5 rounded-full bg-white/20" />
          <span className="size-2.5 rounded-full bg-white/20" />
          <span className="size-2.5 rounded-full bg-white/20" />
        </div>
        <p className="text-xs font-medium text-white/55">Matemáticas · 2 ESO</p>
      </div>
      <div className="rounded-[1.35rem] bg-white p-6 text-ink">
        <p className="text-[0.7rem] font-bold uppercase tracking-[0.18em] text-indigo-brand">
          Ecuaciones de primer grado
        </p>
        <p className="mt-2 font-brand text-2xl font-medium tracking-tight">
          Despeja la incógnita paso a paso
        </p>
        <div className="mt-5">
          <HeroEquation />
        </div>
        <div className="mt-6 flex items-center gap-3">
          <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-cobalt-tint">
            <div className="h-full w-2/3 rounded-full bg-brand-gradient" />
          </div>
          <span className="text-xs font-semibold tabular-nums text-ink-muted">4 / 6</span>
        </div>
      </div>
    </div>
  );
}

function SiteFooter() {
  const year = new Date().getFullYear();
  const columns = [
    {
      title: "Estudiar",
      links: [
        { label: "Mi curso", href: "/aprender" },
        { label: "Explorar", href: "/aprender/explorar" },
        { label: "Repasar", href: "/repasar" },
        { label: "Mi progreso", href: "/perfil" },
      ],
    },
    {
      title: "Cuenta",
      links: [
        { label: "Entrar", href: "/login" },
        { label: "Crear cuenta", href: "/registro" },
      ],
    },
  ];

  return (
    <footer className="bg-night text-white">
      <div className="mx-auto grid w-full max-w-7xl grid-cols-[1.4fr_1fr_1fr] gap-12 px-6 pb-10 pt-16 lg:px-8">
        <div className="space-y-5">
          <BrandLogo tone="dark" section="school" height={56} />
          <p className="max-w-xs text-sm leading-relaxed text-white/55">
            Ciencias para ESO y Bachillerato. Parte de illi education, junto a illi university.
          </p>
        </div>
        {columns.map((column) => (
          <nav key={column.title} aria-label={column.title} className="space-y-4">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-white/40">
              {column.title}
            </p>
            <ul className="space-y-2.5 text-sm">
              {column.links.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-white/70 transition hover:text-white">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between border-t border-white/[0.08] px-6 py-6 text-xs text-white/40 lg:px-8">
        <p>© {year} illi school</p>
        <p className="font-brand italic">Matemáticas · Física · Tecnología · Dibujo técnico</p>
      </div>
    </footer>
  );
}
