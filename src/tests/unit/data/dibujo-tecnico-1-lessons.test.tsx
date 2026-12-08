import { describe, expect, it } from "vitest";
import { render } from "@testing-library/react";
import { renderToStaticMarkup } from "react-dom/server";
import { LessonStepControlProvider } from "@/components/lesson/LessonStepControlContext";
import { BENCH_STEPS } from "@/components/lesson/bench/scenes";
import { SlideBench } from "@/components/lesson/bench/SlideBench";
import { SlideTool } from "@/components/lesson/slide/SlideTool";
import { SLIDE_ANIM_REGISTRY, buildSlideAnim } from "@/components/lesson/anim/registry";
import { fullCurriculum as curriculum } from "@/content/curriculum";
import { interactiveLessons } from "@/data/lessons";
import { allTopicPractices, topicPracticeCount, topicPracticeLesson } from "@/data/lessons/topic-practices";
import type { LessonStep, SlideBlock, SlideStep } from "@/lib/lesson/types";

const course = curriculum.courses.find((c) => c.slug === "dibujo-tecnico-1-bachillerato")!;
const lessons = course.modules.flatMap((m) => m.lessons.map((l) => ({ module: m.slug, lesson: l, data: interactiveLessons[l.interactiveSlug as keyof typeof interactiveLessons] })));

function visuals(step: LessonStep): Extract<SlideBlock, { kind: "anim" | "tool" | "bench" }>[] {
  if (step.type === "bench_task") {
    return [{ kind: "bench", scene: step.scene, params: step.params, notes: step.notes }];
  }
  if (step.type !== "slide") {
    return [];
  }
  const slide = step as SlideStep;
  return [...slide.blocks, ...(slide.visual ? [slide.visual] : [])].filter((b): b is Extract<SlideBlock, { kind: "anim" | "tool" | "bench" }> => b.kind === "anim" || b.kind === "tool" || b.kind === "bench");
}

/** Lecciones que son solo explicación (sin ejercicio propio). */
const SOLO_EXPLICACION = new Set(["elementos-signos-geometricos-dt1", "lugar-geometrico-concepto-dt1", "angulos-tipos-relaciones-dt1", "suma-diferencia-angulos-dt1", "division-angulo-bisectriz-dt1", "escalas-numericas-graficas-dt1", "escala-grafica-contraescala-dt1", "triangulo-universal-escalas-dt1", "escala-transversales-escalimetro-dt1", "clases-escalas-normalizadas-dt1", "cuadrilateros-dt1", "triangulos-clases-lineas-dt1", "angulos-circunferencia-dt1", "punto-diedrico-cuadrantes-dt1", "fundamentos-proyecciones-diedrico-ii-dt1", "normalizacion-dt1", "vistas-posicion-dt1", "normalizacion-tipos-linea-dt1", "formatos-plegado-dt1", "simbologia-industrial-arquitectonica-dt1", "acotacion-normalizada-dt1", "acotacion-elementos-dt1", "acotacion-cifras-dt1", "acotacion-disposicion-dt1", "acotacion-especiales-dt1", "rotulacion-normalizada-dt1", "escritura-normalizada-dt1", "rotulacion-mano-plantilla-dt1", "sistema-conico-fundamentos-dt1", "perspectiva-conica-oblicua-dt1", "historia-dibujo-tecnico-campos-dt1", "lugares-geometricos-dt1", "cad-vectorial-coordenadas-dt1", "modelado-3d-primitivas-booleanas-dt1", "diseno-piezas-trabajo-grupo-dt1"]);

/** Lecciones que son solo una colección de ejercicios del libro (sin diapositivas). */
const SOLO_EJERCICIOS = new Set(["ejercicios-escalas-dt1", "ejercicios-normalizacion-dt1", "ejercicios-acotacion-dt1", "ejercicios-rotulacion-dt1", "ejercicios-conico-dt1", "ejercicios-historia-dt1", "ejercicios-cad-dt1"]);

const TEMAS: [slug: string, lecciones: number][] = [
  ["instrumentos-de-dibujo", 2],
  ["trazados-fundamentales-plano", 12],
  ["escalas", 6],
  ["formas-poligonales-1-triangulos", 7],
  ["formas-poligonales-2-cuadrilateros-poligonos", 12],
  ["relaciones-geometricas", 7],
  ["transformaciones-geometricas", 3],
  ["tangencias", 8],
  ["curvas-tecnicas", 5],
  ["curvas-conicas-dt1", 3],
  ["sistemas-de-representacion", 2],
  ["sistema-diedrico", 8],
  ["sistema-planos-acotados", 4],
  ["sistema-axonometrico", 6],
  ["sistema-perspectiva-caballera", 6],
  ["normalizacion-principios-generales", 7],
  ["rotulacion-normalizada", 4],
  ["normalizacion-acotacion", 6],
  ["historia-fundamentos-geometricos", 5],
  ["sistema-conico", 4],
  ["sistemas-cad", 5],
];

describe("curso Dibujo Técnico I", () => {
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
    const conMesa = data.steps.some((st) => st.type === "bench_task" || (st.type === "slide" && st.visual?.kind === "bench"));
    expect(data.steps.length).toBeGreaterThanOrEqual(SOLO_EJERCICIOS.has(data.slug) ? 5 : SOLO_EXPLICACION.has(data.slug) ? 1 : conMesa ? 2 : 5);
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
      if (step.type === "interactive_tool" && step.tool === "dt1-workshop") practice += 1;
      if (step.type === "bench_task") {
        practice += 1;
        expect(step.question.length, step.id).toBeGreaterThan(10);
        expect(step.explanation?.length ?? 0, step.id).toBeGreaterThan(10);
      }
    }
    // La lección de semejanza y escalas es solo explicación (sin ejercicio propio).
    expect(practice).toBeGreaterThanOrEqual(SOLO_EXPLICACION.has(data.slug) ? 0 : conMesa ? 1 : 2);
  });

  it.each(lessons.map((l) => [l.lesson.interactiveSlug!, l] as const))("%s: tiene animaciones o herramientas interactivas", (_slug, { data }) => {
    const n = data.steps.flatMap((s) => visuals(s)).length + data.steps.filter((s) => s.type === "storyboard").length;
    expect(n).toBeGreaterThanOrEqual(SOLO_EJERCICIOS.has(data.slug) ? 0 : 1);
  });

  it("el curso da prioridad a lo visual: casi todas las lecciones llevan animación o herramienta", () => {
    const n = lessons.flatMap(({ data }) => data.steps.flatMap((s) => visuals(s))).length
      + lessons.flatMap(({ data }) => data.steps.filter((s) => s.type === "storyboard")).length;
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
          if (v.kind === "bench") {
            if (v.desde === undefined) expect(v.notes?.length, `${data.slug}/${step.id}: un texto por paso`).toBe(BENCH_STEPS[v.scene]);
            else expect((v.desde ?? 0) + (v.notes?.length ?? 0), `${data.slug}/${step.id}: parte de la escena`).toBeLessThanOrEqual(BENCH_STEPS[v.scene]);
            expect(() => render(<LessonStepControlProvider><SlideBench block={v} /></LessonStepControlProvider>), `${data.slug}/${step.id}`).not.toThrow();
          }
        }
      }
    }
  }, 60000);
});

describe("tema 20 (ampliación): historia y fundamentos geométricos en la mesa de dibujo", () => {
  const theme = course.modules
    .find((module) => module.slug === "historia-fundamentos-geometricos")!
    .lessons.map(
      (lesson) => interactiveLessons[lesson.interactiveSlug as keyof typeof interactiveLessons],
    );

  it("tiene cuatro lecciones de teoría y una de ejercicios", () => {
    expect(theme.map((lesson) => lesson.title)).toEqual([
      "1. El dibujo técnico a lo largo de la historia",
      "2. Arte y geometría",
      "3. Lugares geométricos",
      "4. El arco capaz",
      "5. Ejercicios del tema",
    ]);
  });

  it("las lecciones de teoría se explican con dibujos de la mesa y las de construcción llevan su práctica", () => {
    const [historia, arte, lugares, arco] = theme;
    for (const lesson of [historia, arte, lugares, arco]) {
      expect(lesson!.steps.some((step) => step.type === "slide" && step.visual?.kind === "anim"), lesson!.slug).toBe(true);
    }
    for (const lesson of [arte, arco]) {
      expect(lesson!.steps.some((step) => step.type === "bench_task"), lesson!.slug).toBe(true);
    }
  });

  it("reserva cada concepto para la lección que lo desarrolla", () => {
    const [language, proof, loci, arc] = theme.map((lesson) => JSON.stringify(lesson));
    expect(language).toMatch(/d20-historia/);
    expect(proof).not.toMatch(/arco capaz/i);
    expect((loci!.match(/arco capaz/gi) ?? []).length).toBeLessThanOrEqual(1);
    expect(arc).toMatch(/arco-capaz/i);
  });
});

describe("tema 12 (sistema diédrico): ejercicios en sus lecciones y también sueltos", () => {
  const groups = allTopicPractices().find((t) => t.moduleSlug === "sistema-diedrico")!.groups;
  const steps = groups.flatMap((g) => g.steps);

  it("cada ejercicio suelto está también, una sola vez, en alguna lección del tema", () => {
    const temaLessons = lessons.filter((l) => l.module === "sistema-diedrico");
    const enLecciones = temaLessons.flatMap(({ data }) => data.steps).filter((s) => s.type === "bench_task").map((s) => s.id);
    expect([...enLecciones].sort()).toEqual(steps.map((s) => s.id).sort());
    expect(topicPracticeCount("dibujo-tecnico-1-bachillerato", "sistema-diedrico")).toBe(21);
  });

  it("cada ejercicio tiene id propio, enunciado y explicación, y la teoría enlazada existe en el tema", () => {
    const ids = steps.map((s) => s.id);
    expect(new Set(ids).size).toBe(ids.length);
    const temaSlugs = new Set(lessons.filter((l) => l.module === "sistema-diedrico").map((l) => l.lesson.interactiveSlug));
    for (const group of groups) {
      expect(group.steps.length, group.title).toBeGreaterThan(0);
      if (group.lessonSlug) expect(temaSlugs.has(group.lessonSlug), group.title).toBe(true);
    }
    for (const step of steps) {
      expect(step.type, step.id).toBe("bench_task");
      if (step.type !== "bench_task") continue;
      expect(step.question.length, step.id).toBeGreaterThan(10);
      expect(step.explanation?.length ?? 0, step.id).toBeGreaterThan(10);
    }
  });

  it("cada ejercicio se abre solo, como lección de un paso, y su mesa se monta", () => {
    for (const step of steps) {
      const lesson = topicPracticeLesson("dibujo-tecnico-1-bachillerato", "sistema-diedrico", step.id)!;
      expect(lesson.steps, step.id).toEqual([step]);
      expect(lesson.slug).not.toBe(step.id);
      const [v] = visuals(step);
      expect(v?.kind, step.id).toBe("bench");
      if (v?.kind !== "bench") continue;
      expect(v.notes?.length, `${step.id}: un texto por paso`).toBe(BENCH_STEPS[v.scene]);
      expect(() => render(<LessonStepControlProvider><SlideBench block={v} /></LessonStepControlProvider>), step.id).not.toThrow();
    }
    expect(topicPracticeLesson("dibujo-tecnico-1-bachillerato", "sistema-diedrico", "no-existe")).toBeUndefined();
  }, 60000);
});

describe("ejercicios sueltos de Dibujo Técnico: sacados de las lecciones", () => {
  const temas = allTopicPractices().filter((t) => t.courseSlug.startsWith("dibujo-tecnico-"));

  it("los temas de DT1 y DT2 con práctica en sus lecciones tienen ejercicios sueltos", () => {
    expect(temas.filter((t) => t.courseSlug === "dibujo-tecnico-1-bachillerato").length).toBeGreaterThan(10);
    expect(temas.filter((t) => t.courseSlug === "dibujo-tecnico-2-bachillerato").length).toBeGreaterThan(5);
    expect(temas.find((t) => t.moduleSlug === "roscas"), "un tema sin mesa no tiene ejercicios sueltos").toBeUndefined();
  });

  it.each(temas.map((t) => [`${t.courseSlug}/${t.moduleSlug}`, t] as const))("%s: cada ejercicio sigue en su lección y se abre solo", (_k, { courseSlug, moduleSlug, groups }) => {
    const curso = curriculum.courses.find((c) => c.slug === courseSlug)!;
    const tema = curso.modules.find((m) => m.slug === moduleSlug)!;
    const pasosLecciones = tema.lessons.flatMap((l) => interactiveLessons[l.interactiveSlug as keyof typeof interactiveLessons]?.steps ?? []);
    const ids = groups.flatMap((g) => g.steps.map((s) => s.id));
    expect(new Set(ids).size, "ids únicos en el tema").toBe(ids.length);
    for (const step of groups.flatMap((g) => g.steps)) {
      expect(step.type, `${step.id}: solo prácticas de la mesa`).toBe("bench_task");
      // El mismo paso (con su id, o con el de su lección delante si se repetía) está en alguna lección.
      expect(pasosLecciones.some((p) => p.id === step.id || step.id.endsWith(`--${p.id}`)), step.id).toBe(true);
      const lesson = topicPracticeLesson(courseSlug, moduleSlug, step.id)!;
      expect(lesson.steps, step.id).toEqual([step]);
      expect(lesson.subtitle.length, step.id).toBeGreaterThan(0);
    }
    expect(topicPracticeCount(courseSlug, moduleSlug)).toBe(ids.length);
  });
});
