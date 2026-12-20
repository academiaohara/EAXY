import { writeFile } from "node:fs/promises";
import path from "node:path";

/**
 * Solo en desarrollo: guarda en el proyecto las posiciones de rótulos que el autor
 * colocó a mano en el modo de edición (Ctrl + Alt + E). En producción no existe.
 */
export async function POST(request: Request) {
  if (process.env.NODE_ENV !== "development") return new Response(null, { status: 404 });
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "JSON no válido" }, { status: 400 });
  }
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return Response.json({ error: "Se esperaba un objeto" }, { status: 400 });
  }
  const pins: Record<string, [number, number]> = {};
  for (const [key, value] of Object.entries(body)) {
    if (
      Array.isArray(value) &&
      value.length === 2 &&
      value.every((n) => typeof n === "number" && Number.isFinite(n))
    ) {
      pins[key] = [value[0], value[1]];
    }
  }
  const sorted = Object.fromEntries(Object.entries(pins).sort(([a], [b]) => a.localeCompare(b)));
  const file = path.join(process.cwd(), "src/components/lesson/labels/positions.json");
  await writeFile(file, `${JSON.stringify(sorted, null, 2)}\n`, "utf8");
  return Response.json({ ok: true, count: Object.keys(sorted).length });
}
