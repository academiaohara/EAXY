/**
 * Regenerates src/data/lessons/index.ts from curriculum tree (solo Dibujo Técnico).
 * Run: npx tsx scripts/generate-lessons-index.ts
 */
import fs from "node:fs";
import path from "node:path";

import { fullCurriculum as curriculum } from "../src/content/curriculum";

const LESSONS_ROOT = path.join(process.cwd(), "src/data/lessons");

function pad2(n: number) {
  return String(n).padStart(2, "0");
}

function relImportPath(interactiveSlug: string, courseSlug: string, moduleOrder: number, moduleSlug: string, lessonOrder: number) {
  return `./${courseSlug}/${pad2(moduleOrder)}-${moduleSlug}/${pad2(lessonOrder)}-${interactiveSlug}`;
}

/** El nombre se lee del fichero: los números romanos no siguen una sola convención. */
function exportNameOf(importPath: string): string {
  const source = fs.readFileSync(path.join(LESSONS_ROOT, `${importPath}.ts`), "utf8");
  const name = source.match(/export const (\w+Lesson)\b/)?.[1];
  if (!name) throw new Error(`${importPath}: no exporta una lección`);
  return name;
}

const entries: { slug: string; exportName: string; importPath: string }[] = [];

for (const course of curriculum.courses) {
  // Solo Dibujo Técnico conserva lecciones de datos; el resto está en libreta (`notebook/`).
  if (!course.slug.startsWith("dibujo-tecnico")) continue;
  for (const courseModule of course.modules) {
    for (const lesson of courseModule.lessons) {
      const slug = lesson.interactiveSlug;
      if (!slug) continue;
      const importPath = relImportPath(
          slug,
          course.slug,
          courseModule.orderIndex,
          courseModule.slug,
          lesson.orderIndex,
        );
      entries.push({ slug, exportName: exportNameOf(importPath), importPath });
    }
  }
}

entries.sort((a, b) => a.slug.localeCompare(b.slug));

const importLines = entries.map(
  (e) => `import { ${e.exportName} } from "@/data/lessons/${e.importPath.replace(/^\.\//, "")}";`,
);

const mapLines = entries.map((e) => `  "${e.slug}": ${e.exportName},`);

const content = `${importLines.join("\n")}

export const interactiveLessons = {
${mapLines.join("\n")}
} as const;

export type InteractiveLessonSlug = keyof typeof interactiveLessons;
`;

const outPath = path.join(LESSONS_ROOT, "index.ts");
fs.writeFileSync(outPath, content);
console.log(`Wrote ${outPath} (${entries.length} lessons).`);
