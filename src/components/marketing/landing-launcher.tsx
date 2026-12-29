"use client";

import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  GraduationCap,
  Languages,
  Files,
} from "lucide-react";
import Link from "next/link";
import { useState, type CSSProperties } from "react";
import { AppSwitcher } from "@/components/layout/app-switcher";
import { BrandLogo } from "@/components/layout/brand-logo";
import { SUNE_ENGLISH_URL } from "@/content/comunidad/apuntes";
import { ACCOUNT_ACCESS_ENABLED } from "@/lib/auth/access";
import { BRAND_HOME, BRAND_LABELS } from "@/lib/brand/illi";
import { ProgramPlanet } from "./program-planet";
import styles from "./landing.module.css";

const programs = [
  {
    id: "school",
    name: BRAND_LABELS.school,
    level: "ESO y Bachillerato",
    icon: BookOpen,
    color: "#87caff",
    title: "Las ciencias,",
    emphasis: "por fin",
    ending: " claras.",
    text: "Aprende matemáticas, física, tecnología y dibujo técnico con explicaciones animadas y ejercicios guiados paso a paso.",
    href: BRAND_HOME.school,
    action: "Entrar en illi school",
  },
  {
    id: "university",
    name: BRAND_LABELS.university,
    level: "Ingeniería",
    icon: GraduationCap,
    color: "#ff9ba9",
    title: "La ingeniería,",
    emphasis: "paso a paso.",
    ending: "",
    text: "Entiende la teoría de cada asignatura, practica con ejercicios resueltos y prepara tus exámenes con test y simulacros.",
    href: BRAND_HOME.university,
    action: "Entrar en illi university",
  },
  {
    id: "apuntes",
    name: "Banco de apuntes",
    level: "EPI Gijón",
    icon: Files,
    color: "#78e4c4",
    title: "Apuntes de",
    emphasis: "la EPI",
    ending: " Gijón.",
    text: "Encuentra apuntes, exámenes y problemas que comparten estudiantes de tu grado. Descárgalos gratis y sin registro.",
    href: "/comunidad",
    action: "Buscar mi grado",
  },
  {
    id: "sune",
    name: "Sune English",
    level: "Inglés",
    icon: Languages,
    color: "#ffb575",
    title: "Habla inglés",
    emphasis: "con confianza.",
    ending: "",
    text: "Practica inglés con lecciones breves y sencillas. El zorro de Sune te guía en cada paso.",
    href: SUNE_ENGLISH_URL,
    action: "Ir a Sune English",
  },
] as const;

export function LandingLauncher() {
  const [active, select] = useState<(typeof programs)[number]>(programs[0]);
  const external = active.id === "sune";
  const Arrow = external ? ArrowUpRight : ArrowRight;

  return (
    <div
      className={styles.sky}
      style={{ "--accent": active.color } as CSSProperties}
    >
      <div className={styles.frame}>
        <header className="flex items-center justify-between">
          <BrandLogo tone="dark" section="general" height={48} />
          <div className="flex items-center gap-4">
            {ACCOUNT_ACCESS_ENABLED ? (
              <Link
                href="/login"
                className="rounded-full border border-white/25 px-6 py-2.5 text-sm font-medium transition hover:bg-white/10"
              >
                Entrar
              </Link>
            ) : null}
            <AppSwitcher tone="dark" />
          </div>
        </header>

        <main className={styles.hero} aria-live="polite">
          <article
            key={active.id}
            data-testid={`landing-slide-${active.id}`}
            aria-label={active.name}
            className={styles.copy}
          >
            <p className={styles.label}>
              {active.name} <span /> {active.level}
            </p>
            <h1 className="font-brand">
              {active.title}
              <br />
              <em>{active.emphasis}</em>
              {active.ending}
            </h1>
            <p className={styles.description}>{active.text}</p>
            <Link
              href={active.href}
              className={styles.action}
              {...(external
                ? { target: "_blank", rel: "noopener noreferrer" }
                : {})}
            >
              {active.action} <Arrow size={19} aria-hidden />
            </Link>
          </article>
          <div className={styles.art} aria-hidden>
            <ProgramPlanet program={active.id} />
          </div>
        </main>

        <nav aria-label="Nuestros programas" className={styles.programs}>
          {programs.map((program) => (
            <button
              type="button"
              key={program.id}
              onClick={() => select(program)}
              aria-current={active === program ? "true" : undefined}
              data-testid={`landing-tab-${program.id}`}
              style={{ "--accent": program.color } as CSSProperties}
            >
              <program.icon strokeWidth={1.6} aria-hidden />
              <span>
                {program.name}
                <small>{program.level}</small>
              </span>
            </button>
          ))}
        </nav>
      </div>
    </div>
  );
}
