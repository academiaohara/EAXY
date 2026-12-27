import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import type { ComponentType } from "react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";
import { checkCompleto, checkDieta, checkInfinitas, checkProduccion, checkTransporte, checkTraducir } from "@/components/lesson/notebook/bach2/pl2b";

beforeEach(() => localStorage.clear());
afterEach(cleanup);

const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

const LESSONS = [
  ["tipos-soluciones-pl", "Pl154Tipos", false],
  ["problema-produccion", "Pl155Produccion", false],
  ["problema-dietas", "Pl156Dietas", false],
  ["problema-transporte", "Pl157Transporte", false],
  ["plantear-restricciones", "Pl158Traducir", false],
  ["problemas-pl", "Pl159Completo", false],
] as const;
const key = (i: number) => `n2b-${154 + i}`;

const load = async (file: string) =>
  (await import(`@/components/lesson/notebook/bach2/${file}.tsx`)).default as ComponentType;

const press = (name: string, k: string, times: number) => {
  const el = screen.getByRole("button", { name });
  for (let i = 0; i < times; i++) fireEvent.keyDown(el, { key: k });
};
const comprobar = () => fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
const correct = () => screen.getByRole("status").getAttribute("data-correct");

describe("CCSS II; 03 Programación lineal (7 a 12)", () => {
  it("cada lección abre su libreta", () => {
    LESSONS.forEach(([slug, , twin], i) => {
      expect(notebookTopicForLesson(`${slug}-ccss2`)).toBe(key(i));
      if (twin) expect(notebookTopicForLesson(`${slug}-ccss2`)).toBe(key(i));
    });
  });

  it("correcciones", () => {
    expect(checkInfinitas(20).ok).toBe(true);
    expect(checkInfinitas(40).ok).toBe(true);
    expect(checkInfinitas(30).ok).toBe(false);
    expect(checkProduccion([3, 4]).ok).toBe(true);
    expect(checkProduccion([4, 2]).ok).toBe(false);
    expect(checkProduccion([5, 5]).message).toMatch(/no cumple/);
    expect(checkDieta(14).ok).toBe(true);
    expect(checkDieta(12).message).toMatch(/no toca/);
    expect(checkTransporte(30, 5).ok).toBe(true);
    expect(checkTransporte(30, 20).message).toMatch(/240/);
    expect(checkTransporte(10, 10).message).toMatch(/B solo tiene 40/);
    expect(checkTraducir(2, 1, 8, true).ok).toBe(true);
    expect(checkTraducir(2, 1, 8, false).message).toMatch(/≥/);
    expect(checkCompleto([3, 4], [0, 0]).ok).toBe(true);
    expect(checkCompleto([5, 0], [0, 0]).ok).toBe(false);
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
      Pl154Tipos: () => press("Beneficio por mesa a", "ArrowLeft", 1),
      Pl155Produccion: () => {
        press("Plan de producción", "ArrowRight", 2);
        press("Plan de producción", "ArrowUp", 3);
      },
      Pl156Dietas: () => press("Coste Z", "ArrowLeft", 10),
      Pl157Transporte: () => {
        press("Envío de A a T₁", "ArrowRight", 4);
        press("Envío de A a T₂", "ArrowLeft", 5);
      },
      Pl158Traducir: () => {
        press("Coeficiente a", "ArrowRight", 1);
        press("Coeficiente b", "ArrowLeft", 1);
        press("Término c", "ArrowRight", 2);
        tap("Cambiar el símbolo");
      },
      Pl159Completo: () => {
        press("Punto del máximo", "ArrowRight", 2);
        press("Punto del máximo", "ArrowUp", 3);
        press("Punto del mínimo", "ArrowLeft", 2);
        press("Punto del mínimo", "ArrowDown", 2);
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
