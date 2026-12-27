import { existsSync, readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";

const root = join(process.cwd(), "src");

/** Ficheros del proyecto que arrastra una página, sin contar los `import type`. */
export function alcanzados(entry: string) {
  const seen = new Set<string>();
  const pending = [entry];
  while (pending.length) {
    const file = pending.pop()!;
    if (seen.has(file)) continue;
    seen.add(file);
    const code = readFileSync(file, "utf8").replace(/^(import|export) type [^;]*;/gm, "");
    for (const [, spec] of code.matchAll(/(?:from\s+|import\s*\(\s*|^import\s+)["']((?:@\/|\.)[^"']+)["']/gm)) {
      const base = spec.startsWith("@/") ? join(root, spec.slice(2)) : resolve(dirname(file), spec);
      const found = ["", ".ts", ".tsx", "/index.ts", "/index.tsx"].map((x) => base + x).find((p) => /\.tsx?$/.test(p) && existsSync(p));
      if (found) pending.push(resolve(found));
    }
  }
  return [...seen].map((p) => p.replace(/\\/g, "/"));
}
