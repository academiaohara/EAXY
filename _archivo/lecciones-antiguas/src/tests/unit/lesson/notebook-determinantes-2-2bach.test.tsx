import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import type { ComponentType } from "react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";
import { checkAdjunta, checkInversaDet, checkRangoMenor, checkRangoParam, checkSingular, checkTriangula } from "@/components/lesson/notebook/bach2/det2b";

beforeEach(() => localStorage.clear());
afterEach(cleanup);

const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

const LESSONS = [
  ["det-orden-superior", "Dt19Triangular"],
  ["det-parametros", "Dt20Parametros"],
  ["matriz-adjunta", "Dt21Adjunta"],
  ["inversa-determinantes", "Dt22Inversa"],
  ["rango-menores", "Dt23RangoMenores"],
  ["rango-parametro", "Dt24RangoParam"],
] as const;
const key = (i: number) => `n2b-${19 + i}`;

const load = async (file: string) =>
  (await import(`@/components/lesson/notebook/bach2/${file}.tsx`)).default as ComponentType;

const press = (name: string, k: string, times: number) => {
  const el = screen.getByRole("button", { name });
  for (let i = 0; i < times; i++) fireEvent.keyDown(el, { key: k });
};
const tap = (name: string) => fireEvent.click(screen.getByRole("button", { name }));
const comprobar = () => fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
const correct = () => screen.getByRole("status").getAttribute("data-correct");

describe("2.º Bachillerato; 02 Determinantes (7 a 12)", () => {
  it("cada lección abre su libreta", () => {
    LESSONS.forEach(([slug], i) => expect(notebookTopicForLesson(`${slug}-2bach`)).toBe(key(i)));
  });

  it("correcciones", () => {
    expect(checkTriangula(["a21-2", "a31-1", "a32-2"]).ok).toBe(true);
    expect(checkTriangula(["a21-2"]).ok).toBe(false);
    expect(checkSingular([1, -2]).ok).toBe(true);
    expect(checkSingular([0, 1]).message).toMatch(/a = 0/);
    expect(checkAdjunta({ "11": 3, "12": 2, "21": 1, "22": 0 }, { "12": -1, "21": -1 }).ok).toBe(true);
    expect(checkAdjunta({ "11": 3, "12": 2, "21": 1, "22": 0 }, {}).message).toMatch(/signo/);
    expect(checkInversaDet(["diag", "anti"]).ok).toBe(true);
    expect(checkInversaDet(["diag", "tras"]).ok).toBe(false);
    expect(checkRangoMenor([1, 2, 3]).ok).toBe(true);
    expect(checkRangoMenor([1, 2]).ok).toBe(false);
    expect(checkRangoParam(-2).ok).toBe(true);
    expect(checkRangoParam(1).message).toMatch(/rango 1/);
  });

  it("todas las hojas se dibujan y los retos empiezan sin resolver ni casillas", async () => {
    for (const [i, [, file]] of LESSONS.entries()) {
      const Lesson = await load(file);
      for (const page of [0, 1, 2, 3]) {
        openAt(key(i), page);
        render(<Lesson />);
        if (page < 3) {
          const steps = screen.getAllByRole("button", { name: /^Ir al paso/ });
          expect(steps.length).toBeGreaterThanOrEqual(4);
          const frames = new Set<string>();
          for (const step of steps) {
            fireEvent.click(step);
            frames.add(document.querySelector(".nb-graph")!.textContent!);
          }
          expect(frames.size, file + " · " + page).toBe(steps.length);
        } else {
          expect(screen.queryByRole("textbox")).toBeNull();
          expect(screen.queryByRole("spinbutton")).toBeNull();
          comprobar();
          expect(correct()).toBe("false");
        }
        cleanup();
      }
    }
  }, 60_000);

  it("los retos se resuelven manipulando el dibujo", async () => {
    const solve: Record<string, () => void> = {
      Dt19Triangular: () => ["Aplicar F₂ → F₂ − 2F₁", "Aplicar F₃ → F₃ − F₁", "Aplicar F₃ → F₃ − 2F₂"].forEach(tap),
      Dt20Parametros: () => {
        press("Marcador 1", "ArrowRight", 2);
        press("Marcador 2", "ArrowLeft", 2);
      },
      Dt21Adjunta: () => {
        const put = (src: string, dst: string) => {
          tap(`Elemento de A en ${src}`);
          tap(`Casilla de la adjunta en ${dst}`);
        };
        put("fila 2, columna 2", "fila 1, columna 1");
        put("fila 2, columna 1", "fila 1, columna 2");
        put("fila 1, columna 2", "fila 2, columna 1");
        put("fila 1, columna 1", "fila 2, columna 2");
        tap("Signo de la casilla 1, 2");
        tap("Signo de la casilla 2, 1");
      },
      Dt22Inversa: () => ["Aplicar a ↔ d", "Aplicar b, c → −b, −c"].forEach(tap),
      Dt23RangoMenores: () => ["Fila 1", "Fila 2", "Fila 3"].forEach(tap),
      Dt24RangoParam: () => press("Parámetro a", "ArrowLeft", 2),
    };
    for (const [i, [, file]] of LESSONS.entries()) {
      openAt(key(i), 3);
      const Lesson = await load(file);
      render(<Lesson />);
      solve[file]();
      comprobar();
      expect(correct(), file).toBe("true");
      cleanup();
    }
  }, 60_000);
});
