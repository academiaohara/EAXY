import { describe, expect, it } from "vitest";
import { render } from "@testing-library/react";
import { renderToStaticMarkup } from "react-dom/server";
import { SlideTool } from "@/components/lesson/slide/SlideTool";
import { SLIDE_ANIM_REGISTRY, buildSlideAnim } from "@/components/lesson/anim/registry";
import { fullCurriculum as curriculum } from "@/content/curriculum";
import { interactiveLessons } from "@/data/lessons";
import type { LessonStep, SlideBlock, SlideStep } from "@/lib/lesson/types";

const course = curriculum.courses.find((c) => c.slug === "dibujo-tecnico-2-bachillerato")!;
const lessons = course.modules.flatMap((m) => m.lessons.map((l) => ({ module: m.slug, lesson: l, data: interactiveLessons[l.interactiveSlug as keyof typeof interactiveLessons] })));

function visuals(step: LessonStep): Extract<SlideBlock, { kind: "anim" | "tool" | "bench" }>[] {
  if (step.type !== "slide") {
    return [];
  }
  const slide = step as SlideStep;
  return [...slide.blocks, ...(slide.visual ? [slide.visual] : [])].filter((b): b is Extract<SlideBlock, { kind: "anim" | "tool" | "bench" }> => b.kind === "anim" || b.kind === "tool" || b.kind === "bench");
}

/** Formato de la mesa de dibujo: diapositivas con diagramas animados y prácticas de construcción, sin ejercicios mezclados. */
function enFormatoMesa(steps: LessonStep[]): boolean {
  return steps.some((s) => s.type === "bench_task" || visuals(s).some((v) => v.kind === "bench" || (v.kind === "anim" && v.scene === "dt1-diagrama")));
}
const esEjercicios = (slug: string) => slug.startsWith("ejercicios-");

/** Temas del libro (Editorial Donostiarra) ya pasados a la mesa de dibujo, y dos de ampliación (LOMLOE) al final. */
const TEMAS: [slug: string, lecciones: number][] = [
  ["trazados-plano", 6],
  ["potencia", 6],
  ["poligonos", 6],
  ["transformaciones-geometricas", 8],
  ["tangencias", 5],
  ["curvas-tecnicas", 4],
  ["curvas-conicas", 8],
  ["diedrico-intersecciones", 5],
  ["diedrico-paralelismo-distancias", 4],
  ["diedrico-abatimientos-giros", 6],
  ["diedrico-poliedros-secciones", 7],
  ["planos-acotados", 4],
  ["axonometrico-ortogonal", 5],
  ["perspectiva-caballera", 5],
  ["sistema-conico", 5],
  ["sistema-conico-ii", 4],
  ["dibujo-industrial", 7],
  ["roscas", 4],
  ["simplificacion-dibujos", 4],
  ["formatos", 4],
  ["geometria-arquitectura-ingenieria", 4],
  ["proyecto-cad", 5],
];

describe("curso Dibujo Técnico II", () => {
  it("tiene los temas del currículo con todas sus lecciones, ficheros y registro", () => {
    expect(course.modules.map((m) => m.slug)).toEqual(TEMAS.map(([slug]) => slug));
    for (const [slug, n] of TEMAS) {
      expect(course.modules.find((m) => m.slug === slug)!.lessons, slug).toHaveLength(n);
    }
    for (const { lesson, data } of lessons) {
      expect(data?.slug, lesson.interactiveSlug).toBe(lesson.interactiveSlug);
    }
  });

  it.each(lessons.map((l) => [l.lesson.interactiveSlug!, l] as const))("%s: pasos bien formados", (_slug, { data }) => {
    const mesa = enFormatoMesa(data.steps);
    expect(data.steps.length).toBeGreaterThanOrEqual(mesa ? 1 : esEjercicios(data.slug) ? 4 : 5);
    const ids = data.steps.map((s) => s.id);
    expect(new Set(ids).size).toBe(ids.length);
    let practice = 0;
    for (const step of data.steps) {
      expect(step.title.length).toBeGreaterThan(2);
      if (step.type === "predict") {
        practice += 1;
        if (step.mode === "numeric") {
          expect(step.correctAnswers?.length, step.id).toBeGreaterThan(0);
        } else {
          expect(step.choices?.map((c) => c.id), step.id).toContain(step.correctChoiceId);
          expect(step.choices!.length, step.id).toBeGreaterThanOrEqual(3);
        }
        expect(step.explanation?.length ?? 0, step.id).toBeGreaterThan(10);
      }
      if (step.type === "classify") {
        practice += 1;
        const groups = new Set(step.groups.map((g) => g.id));
        expect(step.items.every((i) => groups.has(i.group)), step.id).toBe(true);
        expect(step.items.length, step.id).toBeGreaterThanOrEqual(4);
      }
      if (step.type === "bench_task") practice += 1;
    }
    // En el formato de la mesa, las lecciones de teoría solo explican; los ejercicios van en su lección propia.
    expect(practice).toBeGreaterThanOrEqual(mesa ? 0 : 2);
    if (esEjercicios(data.slug)) expect(practice).toBeGreaterThanOrEqual(4);
  });

  it.each(lessons.map((l) => [l.lesson.interactiveSlug!, l] as const))("%s: tiene animaciones o herramientas interactivas", (_slug, { data }) => {
    const n = data.steps.flatMap((s) => visuals(s)).length;
    expect(n).toBeGreaterThanOrEqual(esEjercicios(data.slug) ? 0 : 1);
  });

  it("el curso da prioridad a lo visual: casi todas las lecciones llevan animación o herramienta", () => {
    const n = lessons.flatMap(({ data }) => data.steps.flatMap((s) => visuals(s))).length;
    expect(n).toBeGreaterThanOrEqual(lessons.length);
  });

  it("todas las animaciones citadas existen y se dibujan en todos sus pasos", () => {
    for (const { data } of lessons) {
      for (const step of data.steps) {
        for (const v of visuals(step)) {
          if (v.kind === "anim") {
            expect(SLIDE_ANIM_REGISTRY[v.scene], `${data.slug}/${step.id}`).toBeDefined();
            const built = buildSlideAnim(v.scene, v.params, v.captions);
            for (let beat = 0; beat < built.captions.length; beat += 1) {
              expect(() => renderToStaticMarkup(<>{built.render(beat)}</>), `${data.slug}/${step.id}#${beat}`).not.toThrow();
            }
          }
        }
      }
    }
  });

  it("todas las herramientas citadas se montan con sus parámetros", () => {
    for (const { data } of lessons) {
      for (const step of data.steps) {
        for (const v of visuals(step)) {
          if (v.kind === "tool") {
            expect(() => render(<SlideTool block={v} />), `${data.slug}/${step.id}`).not.toThrow();
          }
        }
      }
    }
  });
});
