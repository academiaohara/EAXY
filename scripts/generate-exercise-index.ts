/**
 * Genera `src/components/lesson/notebook/ejercicios/indice.ts`: título y nivel de cada ejercicio resuelto, sin React,
 * para que la página del tema liste los ejercicios uno a uno sin cargar los cuadernos.
 *
 *   npx tsx scripts/generate-exercise-index.ts
 *
 * El test `notebook-ejercicios-indice.test.ts` comprueba que el índice está al día.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const DIR = path.join(ROOT, "src/components/lesson/notebook/ejercicios");
export const INDEX_PATH = path.join(DIR, "indice.ts");

export type IndexEntry = { title: string; level: string; lesson?: number; lessonKey?: string };

const LESSONS_DIR = path.join(ROOT, "src/data/lessons");

/** Nombre de la lección sin número ni curso: `09-ecuaciones-bicuadradas-1bach.ts` → `ecuaciones-bicuadradas`. */
export function lessonStem(slug: string): string {
  return slug.replace(/\.ts$/, "").replace(/^\d+-/, "").replace(/-[^-]+$/, "");
}

/**
 * Cuadernos que comparten varios cursos (mismo `id` en `registry.ts`). El número de lección de cada ejercicio se
 * refiere al primer curso que lo registra; en los demás la lección puede tener otro número.
 */
function sharedOwners(): Map<string, { course: string; module: string }> {
  const reg = fs.readFileSync(path.join(DIR, "registry.ts"), "utf8");
  const seen = new Map<string, { course: string; module: string; count: number }>();
  for (const [, course, module, id] of reg.matchAll(/"([\w-]+)\/([\w-]+)": \{ id: "([\w-]+)"/g)) {
    const prev = seen.get(id!);
    if (prev) prev.count += 1;
    else seen.set(id!, { course: course!, module: module!, count: 1 });
  }
  return new Map([...seen].filter(([, v]) => v.count > 1).map(([id, v]) => [id, { course: v.course, module: v.module }]));
}

/** Lecciones del tema en orden, leídas de `src/data/lessons/<curso>/<NN-tema>/`. */
function moduleLessonStems(course: string, module: string): string[] {
  const base = path.join(LESSONS_DIR, course);
  const dir = fs.readdirSync(base).find((name) => name.replace(/^\d+-/, "") === module);
  if (!dir) throw new Error(`No encuentro las lecciones de ${course}/${module}`);
  return fs
    .readdirSync(path.join(base, dir))
    .filter((name) => /^\d+-.*\.ts$/.test(name))
    .sort()
    .map(lessonStem);
}

/** Lee los cuadernos registrados en `ExercisesView.tsx` y saca `title` y `level` de cada ejercicio. */
export function buildExerciseIndex(): Record<string, IndexEntry[]> {
  const view = fs.readFileSync(path.join(DIR, "ExercisesView.tsx"), "utf8");
  const out: Record<string, IndexEntry[]> = {};
  const owners = sharedOwners();
  for (const m of view.matchAll(/"([\w-]+)": dynamic\(\(\) => import\("\.\/([\w/]+)"\)\)/g)) {
    const [, id, rel] = m;
    const src = fs.readFileSync(path.join(DIR, `${rel}.tsx`), "utf8");
    out[id!] = [...src.matchAll(/^ {4}title: ("(?:[^"\\]|\\.)*"),\r?\n {4}level: "(\w+)",(?:\r?\n {4}lesson: (\d+),)?/gm)].map((e) => ({
      title: JSON.parse(e[1]!) as string,
      level: e[2]!,
      ...(e[3] ? { lesson: Number(e[3]) } : {}),
    }));
    const owner = owners.get(id!);
    if (owner) {
      const stems = moduleLessonStems(owner.course, owner.module);
      for (const entry of out[id!]!) {
        if (!entry.lesson) continue;
        const key = stems[entry.lesson - 1];
        if (!key) throw new Error(`${id}: «${entry.title}» pide la lección ${entry.lesson} y ${owner.course}/${owner.module} tiene ${stems.length}`);
        entry.lessonKey = key;
      }
    }
  }
  return out;
}

export function renderExerciseIndex(index: Record<string, IndexEntry[]>): string {
  const body = Object.entries(index)
    .map(([id, list]) => `  ${JSON.stringify(id)}: [\n${list.map((e) => `    { title: ${JSON.stringify(e.title)}, level: ${JSON.stringify(e.level)}${e.lesson ? `, lesson: ${e.lesson}` : ""}${e.lessonKey ? `, lessonKey: ${JSON.stringify(e.lessonKey)}` : ""} },\n`).join("")}  ],\n`)
    .join("");
  return `// Generado por scripts/generate-exercise-index.ts: no editar a mano.
import type { ExerciseSetId } from "./registry";

/**
 * lesson: número de la lección del tema que practica; sin él, el ejercicio mezcla varias (repaso del tema).
 * lessonKey: en los cuadernos que comparten varios cursos, nombre de esa lección sin número ni curso
 * (\`ecuaciones-bicuadradas\`), porque en cada curso puede tener otro número.
 */
export type ExerciseIndexEntry = { title: string; level: "basico" | "medio" | "reto"; lesson?: number; lessonKey?: string };

/** Título y nivel de cada ejercicio resuelto, en el orden del cuaderno. */
export const EXERCISE_INDEX: Record<ExerciseSetId, ExerciseIndexEntry[]> = {
${body}};
`;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  fs.writeFileSync(INDEX_PATH, renderExerciseIndex(buildExerciseIndex()));
  console.log(`Escrito ${path.relative(ROOT, INDEX_PATH)}`);
}
