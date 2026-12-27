import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import type { ComponentType } from "react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";
import {
  arit,
  checkAritmetica,
  checkGeometrica,
  checkOscilaConverge,
  checkSumaInfinita,
  checkTerminoGeneral,
  geo,
  partial35,
  sumaArit,
} from "@/components/lesson/notebook/bach1/sucesiones";

beforeEach(() => localStorage.clear());
afterEach(cleanup);

const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

const LESSONS = [
  ["sucesiones-definicion", "S31Sucesiones"],
  ["progresiones-aritmeticas", "S32Aritmeticas"],
  ["progresiones-geometricas", "S33Geometricas"],
  ["sucesiones-tipos", "S34Tipos"],
  ["suma-infinita", "S35SumaInfinita"],
] as const;
const key = (i: number) => `n1b-${31 + i}`;

const load = async (file: string) =>
  (await import(`@/components/lesson/notebook/bach1/${file}.tsx`)).default as ComponentType;

const press = (name: string, k: string, times: number) => {
  const el = screen.getByRole("button", { name });
  for (let i = 0; i < times; i++) fireEvent.keyDown(el, { key: k });
};
const comprobar = () => fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
const correct = () => screen.getByRole("status").getAttribute("data-correct");

describe("1.º Bachillerato; 03 Sucesiones (1 a 5)", () => {
  it("cada lección abre su libreta", () => {
    LESSONS.forEach(([slug], i) => expect(notebookTopicForLesson(`${slug}-1bach`)).toBe(key(i)));
  });

  it("fórmulas y correcciones", () => {
    expect(arit(2, 3, 5)).toBe(14);
    expect(sumaArit(2, 3, 5)).toBe(40);
    expect(geo(3, 2, 5)).toBe(48);
    expect(partial35(1)).toBeCloseTo(6);
    expect(partial35(30)).toBeCloseTo(9);
    expect(checkTerminoGeneral(2, 1).ok).toBe(true);
    expect(checkTerminoGeneral(1, 2).ok).toBe(false);
    expect(checkAritmetica(2, 3).ok).toBe(true);
    expect(checkAritmetica(6, 2).message).toMatch(/S₅/);
    expect(checkAritmetica(1, 1).message).toMatch(/quinto término/);
    expect(checkGeometrica(3, 2).ok).toBe(true);
    expect(checkGeometrica(2, 3).ok).toBe(false);
    expect(checkOscilaConverge(-0.5).ok).toBe(true);
    expect(checkOscilaConverge(-1).message).toMatch(/no se acerca/);
    expect(checkOscilaConverge(0.5).message).toMatch(/no oscila/);
    expect(checkSumaInfinita(9).ok).toBe(true);
    expect(checkSumaInfinita(8.5).message).toMatch(/más a la derecha/);
    expect(checkSumaInfinita(10).message).toMatch(/nunca llegan/);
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
      S31Sucesiones: () => {
        press("Recta en n = 0", "ArrowUp", 1);
        press("Recta en n = 5", "ArrowUp", 6);
      },
      S32Aritmeticas: () => {
        press("Altura de a₁", "ArrowUp", 1);
        press("Altura de a₂", "ArrowUp", 3);
      },
      S33Geometricas: () => {
        press("Altura de a₁", "ArrowUp", 2);
        fireEvent.click(screen.getByRole("button", { name: /^Razón/ }));
      },
      S34Tipos: () => press("Valor de r", "ArrowLeft", 4),
      S35SumaInfinita: () => press("Marcador de la suma", "ArrowRight", 8),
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
