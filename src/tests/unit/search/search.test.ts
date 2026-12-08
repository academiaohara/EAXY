import { describe, expect, it } from "vitest";
import { buildSearchIndex } from "@/lib/search/search-index";
import {
  normalizeSearchText,
  prepareSearchIndex,
  searchEntries,
  type SearchEntry,
} from "@/lib/search/search";

function entry(partial: Partial<SearchEntry> & Pick<SearchEntry, "id" | "title">): SearchEntry {
  return {
    kind: "topic",
    context: "",
    href: `/x/${partial.id}`,
    subject: "matematicas",
    level: null,
    ...partial,
  };
}

describe("normalizeSearchText", () => {
  it("quita tildes, mayúsculas y signos", () => {
    expect(normalizeSearchText("¡Ecuación  de 2º GRADO!")).toBe("ecuacion de 2 grado");
  });
});

describe("searchEntries", () => {
  const index = prepareSearchIndex([
    entry({ id: "a", title: "Ecuaciones", level: "2-eso" }),
    entry({ id: "b", title: "Ecuaciones", level: "3-eso" }),
    entry({ id: "c", title: "Sistemas de ecuaciones", level: "4-eso" }),
    entry({ id: "d", kind: "lesson", title: "Fracciones equivalentes", extra: "simplificar" }),
  ]);

  it("encuentra sin tildes y exige todas las palabras", () => {
    expect(searchEntries(index, "ecuacion").map((r) => r.id)).toEqual(
      expect.arrayContaining(["a", "b", "c"]),
    );
    expect(searchEntries(index, "sistemas ecuacion").map((r) => r.id)).toEqual(["c"]);
    expect(searchEntries(index, "nada que ver")).toEqual([]);
  });

  it("prefiere el curso del alumno ante títulos iguales", () => {
    expect(searchEntries(index, "ecuaciones", { level: "3-eso" })[0]?.id).toBe("b");
  });

  it("busca también en el texto oculto", () => {
    expect(searchEntries(index, "simplificar").map((r) => r.id)).toEqual(["d"]);
  });
});

describe("buildSearchIndex", () => {
  it("incluye cursos, temas y lecciones con enlaces internos", () => {
    const built = buildSearchIndex();
    const kinds = new Set(built.map((item) => item.kind));
    expect(kinds).toEqual(new Set(["course", "topic", "lesson"]));
    expect(built.every((item) => item.href.startsWith("/aprender/"))).toBe(true);
    expect(new Set(built.map((item) => item.id)).size).toBe(built.length);
  });
});
