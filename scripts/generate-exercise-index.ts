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

export type IndexEntry = { title: string; level: string; lesson?: number };

/** Lee los cuadernos registrados en `ExercisesView.tsx` y saca `title` y `level` de cada ejercicio. */
export function buildExerciseIndex(): Record<string, IndexEntry[]> {
  const view = fs.readFileSync(path.join(DIR, "ExercisesView.tsx"), "utf8");
  const out: Record<string, IndexEntry[]> = {};
  for (const m of view.matchAll(/"([\w-]+)": dynamic\(\(\) => import\("\.\/([\w/]+)"\)\)/g)) {
    const [, id, rel] = m;
    const src = fs.readFileSync(path.join(DIR, `${rel}.tsx`), "utf8");
    out[id!] = [...src.matchAll(/^ {4}title: ("(?:[^"\\]|\\.)*"),\r?\n {4}level: "(\w+)",(?:\r?\n {4}lesson: (\d+),)?/gm)].map((e) => ({
      title: JSON.parse(e[1]!) as string,
      level: e[2]!,
      ...(e[3] ? { lesson: Number(e[3]) } : {}),
    }));
  }
  return out;
}

export function renderExerciseIndex(index: Record<string, IndexEntry[]>): string {
  const body = Object.entries(index)
    .map(([id, list]) => `  ${JSON.stringify(id)}: [\n${list.map((e) => `    { title: ${JSON.stringify(e.title)}, level: ${JSON.stringify(e.level)}${e.lesson ? `, lesson: ${e.lesson}` : ""} },\n`).join("")}  ],\n`)
    .join("");
  return `// Generado por scripts/generate-exercise-index.ts: no editar a mano.
import type { ExerciseSetId } from "./registry";

/** lesson: número de la lección del tema que practica; sin él, el ejercicio mezcla varias (repaso del tema). */
export type ExerciseIndexEntry = { title: string; level: "basico" | "medio" | "reto"; lesson?: number };

/** Título y nivel de cada ejercicio resuelto, en el orden del cuaderno. */
export const EXERCISE_INDEX: Record<ExerciseSetId, ExerciseIndexEntry[]> = {
${body}};
`;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  fs.writeFileSync(INDEX_PATH, renderExerciseIndex(buildExerciseIndex()));
  console.log(`Escrito ${path.relative(ROOT, INDEX_PATH)}`);
}
