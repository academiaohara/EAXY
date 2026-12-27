import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import type { ComponentType } from "react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";
import { checkEquivalente, checkExpTrig, checkRecta2x2 } from "@/components/lesson/notebook/bach2/ccss2b";

beforeEach(() => localStorage.clear());
afterEach(cleanup);

const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

const LESSONS = [
  ["repaso-sistemas-2x2", "Cc160Sistemas", false],
  ["sistemas-equivalentes", "Cc161Equivalentes", false],
  ["integrales-exponenciales-trigonometricas", "Cc162ExpTrig", false],
] as const;
const key = (i: number) => `n2b-${160 + i}`;

const load = async (file: string) =>
  (await import(`@/components/lesson/notebook/bach2/${file}.tsx`)).default as ComponentType;

const press = (name: string, k: string, times: number) => {
  const el = screen.getByRole("button", { name });
  for (let i = 0; i < times; i++) fireEvent.keyDown(el, { key: k });
};
const comprobar = () => fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
const correct = () => screen.getByRole("status").getAttribute("data-correct");

describe("CCSS II; lecciones sueltas", () => {
  it("cada lección abre su libreta", () => {
    LESSONS.forEach(([slug, , twin], i) => {
      expect(notebookTopicForLesson(`${slug}-ccss2`)).toBe(key(i));
      if (twin) expect(notebookTopicForLesson(`${slug}-ccss2`)).toBe(key(i));
    });
  });

  it("correcciones", () => {
    expect(checkRecta2x2([2, 0], [5, 3]).ok).toBe(true);
    expect(checkRecta2x2([2, 0], [2, 0]).message).toMatch(/coinciden/);
    expect(checkRecta2x2([1, 4], [5, 3]).message).toMatch(/no cumple/);
    expect(checkEquivalente(1).ok).toBe(true);
    expect(checkEquivalente(0).message).toMatch(/no cambia/);
    expect(checkEquivalente(2).ok).toBe(false);
    expect(checkExpTrig(3, 2).ok).toBe(true);
    expect(checkExpTrig(3, -2).ok).toBe(false);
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
      Cc160Sistemas: () => {
        press("Primer punto", "ArrowRight", 1);
        press("Primer punto", "ArrowDown", 4);
        press("Segundo punto", "ArrowUp", 2);
      },
      Cc161Equivalentes: () => press("Multiplicador k", "ArrowRight", 3),
      Cc162ExpTrig: () => {
        press("Coeficiente A", "ArrowRight", 2);
        press("Coeficiente B", "ArrowRight", 3);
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
