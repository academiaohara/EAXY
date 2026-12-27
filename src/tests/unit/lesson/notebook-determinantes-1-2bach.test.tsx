import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import type { ComponentType } from "react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";
import { checkAdjunto, checkCizalla, checkDet5, checkEscalarDet, checkFactor, checkLinea } from "@/components/lesson/notebook/bach2/det2b";

beforeEach(() => localStorage.clear());
afterEach(cleanup);

const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

const LESSONS = [
  ["concepto-determinante", "Dt13Concepto"],
  ["propiedades-det-1", "Dt14Propiedades1"],
  ["propiedades-det-2", "Dt15Propiedades2"],
  ["det-producto-inversa", "Dt16Producto"],
  ["menores-adjuntos", "Dt17Adjuntos"],
  ["desarrollo-adjuntos", "Dt18Desarrollo"],
] as const;
const key = (i: number) => `n2b-${13 + i}`;

const load = async (file: string) =>
  (await import(`@/components/lesson/notebook/bach2/${file}.tsx`)).default as ComponentType;

const press = (name: string, k: string, times: number) => {
  const el = screen.getByRole("button", { name });
  for (let i = 0; i < times; i++) fireEvent.keyDown(el, { key: k });
};
const tap = (name: string) => fireEvent.click(screen.getByRole("button", { name }));
const comprobar = () => fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
const correct = () => screen.getByRole("status").getAttribute("data-correct");

describe("2.º Bachillerato; 02 Determinantes (1 a 6)", () => {
  it("cada lección abre su libreta", () => {
    LESSONS.forEach(([slug], i) => expect(notebookTopicForLesson(`${slug}-2bach`)).toBe(key(i)));
  });

  it("correcciones", () => {
    expect(checkDet5([1, 3]).ok).toBe(true);
    expect(checkDet5([3, 4]).ok).toBe(true);
    expect(checkDet5([-1, -3]).message).toMatch(/orden contrario/);
    expect(checkFactor(-3).ok).toBe(true);
    expect(checkFactor(3).message).toMatch(/12/);
    expect(checkCizalla(-3).ok).toBe(true);
    expect(checkCizalla(-2).ok).toBe(false);
    expect(checkEscalarDet(3).ok).toBe(true);
    expect(checkEscalarDet(-3).ok).toBe(true);
    expect(checkEscalarDet(2).message).toMatch(/8/);
    expect(checkAdjunto(2, 1, -1).ok).toBe(true);
    expect(checkAdjunto(2, 1, 1).message).toMatch(/signo/);
    expect(checkAdjunto(1, 2, -1).ok).toBe(false);
    expect(checkLinea("c2").ok).toBe(true);
    expect(checkLinea("f1").message).toMatch(/un solo cero/);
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
          if (i >= 1 && i <= 3) {
            const last = [...frames].at(-1)!;
            expect(last.match(/\|[^|]+\| =/g)?.length).toBeGreaterThanOrEqual(3);
          }
          if (i === 0 && page === 2) {
            const sums = [...frames].map((frame) => frame.replaceAll("-", "−"));
            expect(sums[4]).toContain("15 + (−6) + 48 = 57");
            expect(sums[6]).toContain("27 + (−4) = 23");
            expect(sums[7]).toContain("27 + (−4) + 40 = 63");
            expect(sums[8]).toContain("15 + (−6) + 48 = 57");
            expect(sums[8]).toContain("27 + (−4) + 40 = 63");
            expect(sums[8]).toContain("57 − 63 = −6");
          }
          if (i === 1 && page === 1) {
            const comparison = [...frames].at(-1);
            expect(comparison).toContain("|A| = 2 · 2 − 1 · 0 = 4");
            expect(comparison).toContain("|B| = 4 · 2 − 1 · 0 = 8");
            expect(comparison).toContain("|B| = 2 · |A| = 2 · 4 = 8");
          }
        } else {
          if (i >= 1 && i <= 3) {
            expect(document.querySelector(".nb-columns > div:first-child .nb-drag-point")).toBeTruthy();
            expect(document.querySelector(".nb-graph .nb-drag-point")).toBeNull();
          }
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
      Dt13Concepto: () => press("Punta de la segunda columna", "ArrowUp", 1),
      Dt14Propiedades1: () => press("Factor k", "ArrowLeft", 4),
      Dt15Propiedades2: () => press("Múltiplo k", "ArrowLeft", 3),
      Dt16Producto: () => press("Número k", "ArrowRight", 2),
      Dt17Adjuntos: () => {
        tap("Fila 2");
        tap("Columna 1");
        tap("Signo: más");
      },
      Dt18Desarrollo: () => tap("Columna 2"),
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
