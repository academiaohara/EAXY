import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import type { ComponentType } from "react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";
import { checkCortes, checkEsquema, checkExtremos, checkImpar, checkInflexiones, checkOblicua2 } from "@/components/lesson/notebook/bach2/rep2b";

beforeEach(() => localStorage.clear());
afterEach(cleanup);

const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

const LESSONS = [
  ["dominio-cortes-signo", "Rf85Cortes", false],
  ["simetrias-periodicidad", "Rf86Simetrias", false],
  ["asintotas", "Rf87Asintotas", true],
  ["monotonia-extremos", "Rf88Extremos", false],
  ["curvatura-inflexion-rep", "Rf89Curvatura", false],
  ["esquema-estudio", "Rf90Esquema", true],
] as const;
const key = (i: number) => `n2b-${85 + i}`;

const load = async (file: string) =>
  (await import(`@/components/lesson/notebook/bach2/${file}.tsx`)).default as ComponentType;

const press = (name: string, k: string, times: number) => {
  const el = screen.getByRole("button", { name });
  for (let i = 0; i < times; i++) fireEvent.keyDown(el, { key: k });
};
const comprobar = () => fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
const correct = () => screen.getByRole("status").getAttribute("data-correct");

describe("2.º Bachillerato; 09 Representación de funciones (1 a 6)", () => {
  it("cada lección abre su libreta", () => {
    LESSONS.forEach(([slug, , twin], i) => {
      expect(notebookTopicForLesson(`${slug}-2bach`)).toBe(key(i));
      if (twin) expect(notebookTopicForLesson(`${slug}-ccss2`)).toBe(key(i));
    });
    const derivadas: [string, string][] = [
      ["derivada-definicion", "d1b-02"],
      ["derivabilidad", "d1b-04"],
      ["reglas-derivacion", "d1b-06"],
      ["regla-cadena", "d1b-07"],
      ["tangente-normal", "d2b-07"],
      ["crecimiento-extremos", "d1b-14"],
      ["curvatura-inflexion", "d2b-11"],
      ["optimizacion", "d1b-15"],
    ];
    derivadas.forEach(([slug, id]) => {
      expect(notebookTopicForLesson(`${slug}-2bach`)).toBe(id);
      expect(notebookTopicForLesson(`${slug}-ccss2`)).toBe(id);
    });
  });

  it("correcciones", () => {
    expect(checkCortes([1, -1, 0]).ok).toBe(true);
    expect(checkCortes([1, 1, 0]).message).toMatch(/falta/);
    expect(checkCortes([2, 1, 0]).ok).toBe(false);
    expect(checkImpar([-3, -2]).ok).toBe(true);
    expect(checkImpar([-3, 2]).message).toMatch(/par/);
    expect(checkOblicua2(-2, 6).ok).toBe(true);
    expect(checkOblicua2(0, 0).ok).toBe(false);
    expect(checkExtremos(1, 2).ok).toBe(true);
    expect(checkExtremos(2, 1).message).toMatch(/cambiados/);
    expect(checkInflexiones([1, -1]).ok).toBe(true);
    expect(checkInflexiones([0, 1]).ok).toBe(false);
    expect(checkEsquema([[0, 2], [1, 0], [2, -2]]).ok).toBe(true);
    expect(checkEsquema([[0, 2], [1, 1], [2, -2]]).message).toMatch(/Inflexión/);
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
      Rf85Cortes: () => {
        press("Corte 1", "ArrowRight", 2);
        press("Corte 2", "ArrowLeft", 2);
        press("Corte 3", "ArrowLeft", 2);
      },
      Rf86Simetrias: () => {
        press("Punto A′", "ArrowLeft", 2);
        press("Punto A′", "ArrowDown", 5);
      },
      Rf87Asintotas: () => {
        press("Extremo izquierdo", "ArrowDown", 2);
        press("Extremo derecho", "ArrowUp", 6);
      },
      Rf88Extremos: () => {
        press("Marca del máximo", "ArrowRight", 3);
        press("Marca del mínimo", "ArrowLeft", 2);
      },
      Rf89Curvatura: () => {
        press("Punto 1", "ArrowRight", 1);
        press("Punto 2", "ArrowLeft", 1);
      },
      Rf90Esquema: () => {
        press("Máximo", "ArrowRight", 2);
        press("Máximo", "ArrowUp", 5);
        press("Inflexión", "ArrowLeft", 2);
        press("Inflexión", "ArrowDown", 3);
        press("Mínimo", "ArrowRight", 3);
        press("Mínimo", "ArrowDown", 5);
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
