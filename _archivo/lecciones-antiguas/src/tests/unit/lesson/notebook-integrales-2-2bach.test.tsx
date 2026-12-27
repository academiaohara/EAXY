import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import type { ComponentType } from "react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";
import { checkAreaCurvas, checkBarrow, checkEspacio, checkFracciones, checkPartes, checkRiemann, checkVolumen } from "@/components/lesson/notebook/bach2/int2b";

beforeEach(() => localStorage.clear());
afterEach(cleanup);

const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

const LESSONS = [
  ["integracion-por-partes-2bach", "In103Partes", "integracion-por-partes-ccss2"],
  ["integrales-racionales-2bach", "In104Racionales", null],
  ["area-bajo-curva-riemann-2bach", "In105Riemann", "area-bajo-curva-riemann-ccss2"],
  ["regla-de-barrow-2bach", "In106Barrow", "regla-de-barrow-ccss2"],
  ["areas-y-volumenes-2bach", "In107Volumenes", null],
  ["areas-entre-curvas-ccss2", "In108AreaCurvas", null],
  ["problemas-integrales-ccss2", "In109Problemas", null],
] as const;
const key = (i: number) => `n2b-${103 + i}`;

const load = async (file: string) =>
  (await import(`@/components/lesson/notebook/bach2/${file}.tsx`)).default as ComponentType;

const press = (name: string, k: string, times: number) => {
  const el = screen.getByRole("button", { name });
  for (let i = 0; i < times; i++) fireEvent.keyDown(el, { key: k });
};
const comprobar = () => fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
const correct = () => screen.getByRole("status").getAttribute("data-correct");

describe("2.º Bachillerato; 10 Integrales (7 a 12) y las de CCSS II", () => {
  it("cada lección abre su libreta", () => {
    LESSONS.forEach(([slug, , twin], i) => {
      expect(notebookTopicForLesson(slug)).toBe(key(i));
      if (twin) expect(notebookTopicForLesson(twin)).toBe(key(i));
    });
  });

  it("correcciones", () => {
    expect(checkPartes(-1).ok).toBe(true);
    expect(checkPartes(0).message).toMatch(/\(x \+ 1\)eˣ, no/);
    expect(checkFracciones(2, 1).ok).toBe(true);
    expect(checkFracciones(1, 2).ok).toBe(false);
    expect(checkRiemann(8).ok).toBe(true);
    expect(checkRiemann(10).message).toMatch(/no es el menor/);
    expect(checkRiemann(4).message).toMatch(/= 0,5 > 0,25/);
    expect(checkBarrow(2).ok).toBe(true);
    expect(checkBarrow(3).message).toMatch(/30 ≠ 10/);
    expect(checkVolumen(4).ok).toBe(true);
    expect(checkVolumen(2).ok).toBe(false);
    expect(checkAreaCurvas(3).ok).toBe(true);
    expect(checkAreaCurvas(2).message).toMatch(/≈ 1,33/);
    expect(checkEspacio(4).ok).toBe(true);
    expect(checkEspacio(3).ok).toBe(false);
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
    const solve: Record<string, () => void> = {
      In103Partes: () => press("Constante a", "ArrowLeft", 3),
      In104Racionales: () => {
        press("Numerador A", "ArrowRight", 3);
        press("Numerador B", "ArrowLeft", 1);
      },
      In105Riemann: () => press("Rectángulos n", "ArrowRight", 6),
      In106Barrow: () => press("Límite superior b", "ArrowLeft", 1),
      In107Volumenes: () => press("Límite b", "ArrowRight", 2),
      In108AreaCurvas: () => press("Pendiente m", "ArrowRight", 2),
      In109Problemas: () => press("Instante final T", "ArrowRight", 2),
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
