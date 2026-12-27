import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import type { ComponentType } from "react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";
import { checkEstratos, checkMediaMuestral, checkMuestra, checkProporcionMuestral, checkTCL, checkTercio } from "@/components/lesson/notebook/bach2/est2b";

beforeEach(() => localStorage.clear());
afterEach(cleanup);

const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

const LESSONS = [
  ["poblacion-muestra", "Es136Muestra", false],
  ["tipos-muestreo", "Es137Muestreo", false],
  ["tamano-representatividad", "Es138Tamano", false],
  ["teorema-central-limite", "Es139TCL", false],
  ["distribucion-media-muestral", "Es140MediaMuestral", false],
  ["distribucion-proporcion-muestral", "Es141Proporcion", false],
] as const;
const key = (i: number) => `n2b-${136 + i}`;

const load = async (file: string) =>
  (await import(`@/components/lesson/notebook/bach2/${file}.tsx`)).default as ComponentType;

const press = (name: string, k: string, times: number) => {
  const el = screen.getByRole("button", { name });
  for (let i = 0; i < times; i++) fireEvent.keyDown(el, { key: k });
};
const comprobar = () => fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
const correct = () => screen.getByRole("status").getAttribute("data-correct");

describe("CCSS II; 08 Estimación (1 a 6)", () => {
  it("cada lección abre su libreta", () => {
    LESSONS.forEach(([slug, , twin], i) => {
      expect(notebookTopicForLesson(`${slug}-ccss2`)).toBe(key(i));
      if (twin) expect(notebookTopicForLesson(`${slug}-ccss2`)).toBe(key(i));
    });
  });

  it("correcciones", () => {
    expect(checkMuestra([0, 19, 8, 9]).ok).toBe(true);
    expect(checkMuestra([0, 1, 2, 3]).ok).toBe(false);
    expect(checkMuestra([0, 19]).message).toMatch(/n = 4/);
    expect(checkEstratos(12, 6, 2).ok).toBe(true);
    expect(checkEstratos(10, 6, 4).message).toMatch(/no es proporcional/);
    expect(checkTercio(900).ok).toBe(true);
    expect(checkTercio(400).ok).toBe(false);
    expect(checkTCL(36).ok).toBe(true);
    expect(checkTCL(9).message).toMatch(/= 2, no 1/);
    expect(checkMediaMuestral(4).ok).toBe(true);
    expect(checkMediaMuestral(2).ok).toBe(false);
    expect(checkProporcionMuestral(400).ok).toBe(true);
    expect(checkProporcionMuestral(100).ok).toBe(false);
  });

  it("todas las hojas se dibujan y los retos empiezan sin resolver ni casillas", async () => {
    for (const [i, [, file]] of LESSONS.entries()) {
      const Lesson = await load(file);
      for (const page of [0, 1, 2, 3]) {
        openAt(key(i), page);
        render(<Lesson />);
        if (page < 3) fireEvent.click(screen.getAllByRole("button", { name: /^Ir al paso/ }).at(-1)!);
        else {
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
    const tap = (name: string) => fireEvent.click(screen.getByRole("button", { name }));
    const solve: Record<string, () => void> = {
      Es136Muestra: () => ["Individuo 1, valor 4", "Individuo 20, valor 16", "Individuo 9, valor 10", "Individuo 10, valor 10"].forEach(tap),
      Es137Muestreo: () => {
        press("Alumnos de 1.º", "ArrowRight", 8);
        press("Alumnos de 2.º", "ArrowRight", 2);
        press("Alumnos de 3.º", "ArrowLeft", 2);
      },
      Es138Tamano: () => press("Tamaño de la muestra n", "ArrowRight", 7),
      Es139TCL: () => press("Tamaño de las muestras n", "ArrowRight", 3),
      Es140MediaMuestral: () => press("Semiancho del intervalo", "ArrowRight", 2),
      Es141Proporcion: () => press("Tamaño de las muestras n", "ArrowRight", 3),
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
