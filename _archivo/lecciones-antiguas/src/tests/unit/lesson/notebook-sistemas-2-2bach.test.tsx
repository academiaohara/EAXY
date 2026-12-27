import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import type { ComponentType } from "react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";
import { checkBilletes, checkCafe, checkCramer, checkHomogeneo, checkParam1, checkParam2 } from "@/components/lesson/notebook/bach2/mat2b";

beforeEach(() => localStorage.clear());
afterEach(cleanup);

const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

const LESSONS = [
  ["regla-cramer", "Sx31Cramer", false],
  ["sistemas-parametro-1", "Sx32Parametro1", true],
  ["sistemas-parametro-2", "Sx33Parametro2", false],
  ["sistemas-homogeneos", "Sx34Homogeneos", true],
  ["problemas-sistemas-1", "Sx35Billetes", true],
  ["problemas-sistemas-2", "Sx36Mezclas", true],
] as const;
const key = (i: number) => `n2b-${31 + i}`;

const load = async (file: string) =>
  (await import(`@/components/lesson/notebook/bach2/${file}.tsx`)).default as ComponentType;

const press = (name: string, k: string, times: number) => {
  const el = screen.getByRole("button", { name });
  for (let i = 0; i < times; i++) fireEvent.keyDown(el, { key: k });
};
const comprobar = () => fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
const correct = () => screen.getByRole("status").getAttribute("data-correct");

describe("2.º Bachillerato; 03 Sistemas (7 a 12)", () => {
  it("cada lección (y su gemela de CCSS II, si la tiene) abre su libreta", () => {
    LESSONS.forEach(([slug, , twin], i) => {
      expect(notebookTopicForLesson(`${slug}-2bach`)).toBe(key(i));
      if (twin) expect(notebookTopicForLesson(`${slug}-ccss2`)).toBe(key(i));
    });
  });

  it("correcciones", () => {
    expect(checkCramer(2).ok).toBe(true);
    expect(checkCramer(1).message).toMatch(/A_x/);
    expect(checkParam1(0).ok).toBe(true);
    expect(checkParam1(3).message).toMatch(/indeterminado/);
    expect(checkParam2(1).ok).toBe(true);
    expect(checkParam2(-2).message).toMatch(/0 = 3/);
    expect(checkHomogeneo(2).ok).toBe(true);
    expect(checkHomogeneo(1).ok).toBe(false);
    expect(checkBilletes(100, 75, 50).ok).toBe(true);
    expect(checkBilletes(100, 75, 25).message).toMatch(/225/);
    expect(checkCafe(50, 20, 10).ok).toBe(true);
    expect(checkCafe(40, 40, 0).message).toMatch(/doble/);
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
      Sx31Cramer: () => fireEvent.click(screen.getByRole("button", { name: "Columna 2" })),
      Sx32Parametro1: () => press("Parámetro a", "ArrowLeft", 2),
      Sx33Parametro2: () => press("Parámetro a", "ArrowRight", 1),
      Sx34Homogeneos: () => press("Coeficiente k", "ArrowRight", 4),
      Sx35Billetes: () => {
        press("Billetes de 50", "ArrowUp", 2);
        press("Billetes de 20", "ArrowUp", 1);
      },
      Sx36Mezclas: () => {
        press("Kilos del café de 6 €", "ArrowUp", 2);
        press("Kilos del café de 8 €", "ArrowDown", 1);
        press("Kilos del café de 10 €", "ArrowDown", 1);
      },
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
