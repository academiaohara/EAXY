import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { UNIVERSITY_SUBJECTS } from "@/content/university/catalog";
import { alcanzados } from "./alcanzados";

const root = join(process.cwd(), "src");

describe("cada asignatura de University carga solo sus piezas", () => {
  it.each(UNIVERSITY_SUBJECTS.map((s) => [s.slug, s] as const))("%s: rutas propias y todas sus lecciones", (slug, subject) => {
    const app = join(root, "app/universidad", slug);
    for (const file of ["layout.tsx", "[tema]/[leccion]/page.tsx", "[tema]/ejercicios/page.tsx", "[tema]/test/page.tsx"]) {
      expect(existsSync(join(app, file)), `falta app/universidad/${slug}/${file}`).toBe(true);
      if (file !== "layout.tsx") expect(readFileSync(join(app, file), "utf8")).toContain(`("${slug}"`);
    }
    const page = readFileSync(join(app, "[tema]/[leccion]/page.tsx"), "utf8");
    const vista = page.match(/notebook\/vistas\/(uni-[a-z]+)/)?.[1];
    const piezas = readFileSync(join(root, `components/lesson/notebook/vistas/${vista}.tsx`), "utf8");
    const faltan = subject.topics.flatMap((t) => t.lessons).filter((l) => !piezas.includes(`"${l.notebook}": dynamic(`));
    expect(faltan.map((l) => l.notebook)).toEqual([]);
  });

  it.each(UNIVERSITY_SUBJECTS.map((s) => [s.slug]))("%s: la lección no arrastra otras asignaturas", (slug) => {
    const files = alcanzados(join(root, "app/universidad", slug, "[tema]/[leccion]/page.tsx"));
    expect(files.filter((f) => /exercise-books|content\/university\/tests\//.test(f))).toEqual([]);
    expect(files.filter((f) => /notebook\/vistas\/uni-/.test(f))).toHaveLength(1);
    expect(files.filter((f) => /notebook\/NotebookTopicView/.test(f))).toEqual([]);
  });
});
