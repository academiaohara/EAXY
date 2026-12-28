"use client";

import {
  ArrowRightIcon,
  BookOpenIcon,
  DownloadIcon,
  LayoutGridIcon,
  MessagesSquareIcon,
  UploadIcon,
  type LucideIcon,
} from "lucide-react";
import { Nunito } from "next/font/google";
import Link from "next/link";
import { useEffect, useState, type ReactNode } from "react";
import { AppSwitcher } from "@/components/layout/app-switcher";
import { BrandLogo } from "@/components/layout/brand-logo";
import { OrbitMark } from "@/components/marketing/orbit-mark";
import { SUNE_ENGLISH_URL } from "@/content/comunidad/apuntes";
import { BRAND, BRAND_HOME, BRAND_LABELS } from "@/lib/brand/illi";
import { cn } from "@/lib/utils";

/** La tipografía de Sune English. */
const nunito = Nunito({ subsets: ["latin"], weight: ["400", "700", "800"] });

/** El zorro de Sune English, servido por su propia web. */
const SUNE_FOX_URL = "https://www.suneenglish.com/Assets/images/SunePanther.svg";

const SLIDE_MS = 7000;

const PILL =
  "mt-8 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold transition hover:bg-white/90";

/** Texto de las tres webs de illi: antetítulo, titular serif, entradilla y botón. */
function IlliCopy({ eyebrow, title, text, children }: { eyebrow: string; title: ReactNode; text: string; children: ReactNode }) {
  return (
    <div>
      <p className="font-brand text-sm font-medium uppercase italic tracking-[0.24em] text-white/55">{eyebrow}</p>
      <h2 className="mt-5 font-brand text-[3.2rem] font-medium leading-[1] tracking-[-0.03em] lg:text-[4.2rem]">{title}</h2>
      <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/70">{text}</p>
      {children}
    </div>
  );
}

/** Las tarjetas de cristal de las portadas de illi. */
function GlassCards({ cards }: { cards: { Icon: LucideIcon; title: string; text: string }[] }) {
  return (
    <ul className="grid gap-4" aria-hidden>
      {cards.map(({ Icon, title, text }) => (
        <li key={title} className="flex items-center gap-4 rounded-3xl border border-white/10 bg-white/[0.06] p-5">
          <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-white/10">
            <Icon className="size-5" />
          </span>
          <span>
            <span className="block font-brand text-xl font-medium">{title}</span>
            <span className="mt-0.5 block text-sm text-white/65">{text}</span>
          </span>
        </li>
      ))}
    </ul>
  );
}

type Slide = {
  id: "school" | "university" | "apuntes" | "sune";
  name: string;
  /** Fondo claro: la cabecera y la línea de nombres pasan a tinta oscura. */
  light?: boolean;
  background: string;
  content: ReactNode;
};

const SLIDES: Slide[] = [
  {
    id: "school",
    name: BRAND_LABELS.school,
    background: "bg-night-sky",
    content: (
      <>
        <IlliCopy
          eyebrow={`${BRAND_LABELS.school}; ESO y Bachillerato`}
          title={<>Las ciencias, <em className="text-brand-gradient pr-1 font-normal">por fin</em> claras.</>}
          text="Matemáticas, física, tecnología y dibujo técnico explicados sobre dibujos que se animan paso a paso y práctica guiada."
        >
          <Link href={BRAND_HOME.school} className={cn(PILL, "text-night")}>
            Entrar en {BRAND_LABELS.school}
            <ArrowRightIcon className="size-4" aria-hidden />
          </Link>
        </IlliCopy>
        <GlassCards
          cards={[
            { Icon: BookOpenIcon, title: "Mi curso", text: "Tus materias, con el siguiente paso siempre a mano." },
            { Icon: LayoutGridIcon, title: "Explorar", text: "De 1.º de ESO a 2.º de Bachillerato." },
          ]}
        />
      </>
    ),
  },
  {
    id: "university",
    name: BRAND_LABELS.university,
    background: "bg-night-university",
    content: (
      <>
        <IlliCopy
          eyebrow={`${BRAND_LABELS.university}; Grado`}
          title={<>La ingeniería, <em className="text-university-gradient pr-1 font-normal">entendida</em> de verdad.</>}
          text="Asignaturas de la carrera explicadas paso a paso, con ejercicios resueltos y, donde el examen lo pide, test y simulacros."
        >
          <Link href={BRAND_HOME.university} className={cn(PILL, "text-[#7a0020]")}>
            Entrar en {BRAND_LABELS.university}
            <ArrowRightIcon className="size-4" aria-hidden />
          </Link>
        </IlliCopy>
        <GlassCards
          cards={[
            { Icon: BookOpenIcon, title: "Mis asignaturas", text: "Retoma tu última lección y sigue tu avance." },
            { Icon: LayoutGridIcon, title: "Catálogo", text: "Temas, libretas, ejercicios y test." },
          ]}
        />
      </>
    ),
  },
  {
    id: "apuntes",
    name: "Banco de apuntes",
    background: "bg-night-sky",
    content: (
      <>
        <IlliCopy
          eyebrow="Gratis; sin registro; EPI Gijón"
          title={<>El banco de apuntes <em className="text-brand-gradient pr-1 font-normal">de la EPI</em></>}
          text="Apuntes, exámenes y problemas de las titulaciones de ingeniería, compartidos por estudiantes."
        >
          <Link href="/comunidad" className={cn(PILL, "text-night")}>
            Buscar mi grado
            <ArrowRightIcon className="size-4" aria-hidden />
          </Link>
        </IlliCopy>
        <GlassCards
          cards={[
            { Icon: DownloadIcon, title: "Descarga", text: "Apuntes y exámenes de cada asignatura." },
            { Icon: UploadIcon, title: "Sube", text: "Comparte los tuyos con los que vienen detrás." },
            { Icon: MessagesSquareIcon, title: "Pregunta", text: "Resuelve dudas en el Discord de tu grado." },
          ]}
        />
      </>
    ),
  },
  {
    id: "sune",
    name: "Sune English",
    light: true,
    background: "bg-white",
    content: (
      <>
        <div className="flex justify-center" aria-hidden>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={SUNE_FOX_URL} alt="" className="h-[26rem] w-auto" />
        </div>
        <div className={cn(nunito.className, "max-w-md")}>
          <h2 className="text-[3rem] font-extrabold leading-[1.15] text-[#3c3c3c]">
            Learn English
            <br />
            with <span className="text-[#f47417]">confidence</span>
          </h2>
          <p className="mt-4 text-lg text-[#777]">Fun, simple lessons with your smart fox guide.</p>
          <a
            href={SUNE_ENGLISH_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 flex h-14 items-center justify-center rounded-2xl bg-[#f47417] font-bold uppercase tracking-wide text-white shadow-[0_4px_0_#d45f0a] transition hover:brightness-105 active:translate-y-1 active:shadow-none"
          >
            Get started
          </a>
        </div>
      </>
    ),
  },
];

/** Portada como lanzadera: una pantalla por programa, con su estilo, y sus nombres en una línea abajo. */
export function LandingLauncher() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const autoplay = !paused && !reducedMotion;
  const light = SLIDES[active].light ?? false;
  const tone = light ? "light" : "dark";

  useEffect(() => {
    const query = window.matchMedia?.("(prefers-reduced-motion: reduce)");
    if (!query) return;
    const update = () => setReducedMotion(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (!autoplay) return;
    const timer = window.setTimeout(() => setActive((index) => (index + 1) % SLIDES.length), SLIDE_MS);
    return () => window.clearTimeout(timer);
  }, [active, autoplay]);

  return (
    <div
      className={cn(
        "bg-night relative isolate flex min-h-dvh flex-col overflow-hidden transition-colors duration-700",
        light ? "text-[#3c3c3c]" : "text-white",
      )}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      {SLIDES.map((slide, index) => (
        <div
          key={slide.id}
          aria-hidden
          className={cn(
            "pointer-events-none absolute inset-0 -z-20 transition-opacity duration-700",
            slide.background,
            index === active ? "opacity-100" : "opacity-0",
          )}
        />
      ))}
      {light ? null : (
        <>
          <div className="ohara-stars pointer-events-none absolute inset-0 -z-10" aria-hidden />
          <OrbitMark className="pointer-events-none absolute -right-56 top-24 -z-10 w-[52rem] opacity-40" />
        </>
      )}

      <header className="mx-auto flex h-[4.25rem] w-full max-w-7xl items-center justify-between px-6 lg:px-8">
        <BrandLogo tone={tone} section="general" />
        <div className="flex items-center gap-1">
          <Link
            href="/login"
            className={cn(
              "rounded-full px-4 py-2 text-sm font-semibold transition",
              light ? "text-[#555] hover:bg-black/5" : "text-white/75 hover:bg-white/10 hover:text-white",
            )}
          >
            Entrar
          </Link>
          <AppSwitcher tone={tone} />
        </div>
      </header>

      <main className="mx-auto grid w-full max-w-7xl flex-1 content-center px-6 py-6 lg:px-8">
        <h1 className="sr-only">{BRAND.name}: nuestros programas</h1>
        {SLIDES.map((slide, index) => (
          <article
            key={slide.id}
            inert={index !== active}
            aria-label={slide.name}
            data-testid={`landing-slide-${slide.id}`}
            className={cn(
              "grid grid-cols-[1.35fr_1fr] items-center gap-12 transition duration-700 [grid-area:1/1]",
              slide.light && "grid-cols-[1fr_1fr]",
              index === active ? "translate-x-0 opacity-100" : "pointer-events-none translate-x-6 opacity-0",
            )}
          >
            {slide.content}
          </article>
        ))}
      </main>

      <nav aria-label="Nuestros programas" className="mx-auto grid w-full max-w-7xl grid-cols-4 gap-3 px-6 pb-8 lg:px-8">
        {SLIDES.map((slide, index) => (
          <button
            key={slide.id}
            type="button"
            onClick={() => setActive(index)}
            aria-current={index === active ? "true" : undefined}
            data-testid={`landing-tab-${slide.id}`}
            className={cn(
              "cursor-pointer border-t-2 pt-4 text-center text-base font-semibold transition-colors",
              index === active
                ? light ? "border-[#f47417] text-[#f47417]" : "border-white text-white"
                : light ? "border-black/10 text-[#888] hover:text-[#333]" : "border-white/20 text-white/55 hover:text-white",
            )}
          >
            {slide.name}
          </button>
        ))}
      </nav>
    </div>
  );
}
