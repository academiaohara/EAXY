import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { getInteractiveLessonContext } from "@/content";
import { NOTEBOOK_LESSONS } from "@/components/lesson/notebook/registry";
import { alcanzados } from "./alcanzados";

const root = join(process.cwd(), "src");
const notebook = join(root, "components/lesson/notebook");
const LECCION = "tema/[moduleId]/leccion/[lessonSlug]";

/** Claves de libreta que usa cada curso, según el currículo. */
const porCurso = new Map<string, Set<string>>();
const sinCurso: string[] = [];
for (const [slug, key] of Object.entries(NOTEBOOK_LESSONS)) {
  const course = getInteractiveLessonContext(slug)?.course.slug;
  if (!course) sinCurso.push(slug);
  else porCurso.set(course, (porCurso.get(course) ?? new Set()).add(key));
}

/** Claves que dibuja la vista de un curso: las de las carpetas que compone. */
function piezasDe(course: string) {
  const vista = readFileSync(join(notebook, `vistas/curso/${course}.tsx`), "utf8");
  return [...vista.matchAll(/from "\.\.\/([a-z0-9-]+)";/g)]
    .filter(([, folder]) => folder !== "crear-vista")
    .flatMap(([, folder]) =>
      [...readFileSync(join(notebook, `vistas/${folder}.tsx`), "utf8").matchAll(/^ {2}"?([a-z0-9-]+)"?: dynamic\(/gm)].map((m) => m[1]),
    );
}

describe("cada curso de School carga solo sus piezas", () => {
  it("todas las lecciones en libreta pertenecen a un curso", () => {
    expect(sinCurso).toEqual([]);
  });

  it.each([...porCurso.keys()])("%s: ruta propia y todas sus libretas", (course) => {
    const dir = join(root, "app/aprender/curso", course, LECCION);
    for (const file of ["page.tsx", "layout.tsx"]) {
      expect(existsSync(join(dir, file)), `falta app/aprender/curso/${course}/${LECCION}/${file}`).toBe(true);
      expect(readFileSync(join(dir, file), "utf8")).toContain(`("${course}"`);
    }
    const piezas = new Set(piezasDe(course));
    expect([...porCurso.get(course)!].filter((key) => !piezas.has(key))).toEqual([]);
  });

  it("no sobran carpetas de curso", () => {
    const carpetas = readdirSync(join(root, "app/aprender/curso")).filter((name) => !name.startsWith("["));
    expect(carpetas.sort()).toEqual([...porCurso.keys()].sort());
  });

  it("la ruta genérica no arrastra ninguna libreta", () => {
    const files = alcanzados(join(root, "app/aprender/curso/[courseId]", LECCION, "page.tsx"));
    expect(files.filter((f) => /notebook\/(vistas\/|NotebookTopicView)/.test(f))).toEqual([]);
  });
});
