import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import type { ComponentType } from "react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";
import { checkAmpliada, checkGaussAmp, checkGaussEc, checkIncompatible, checkPuntoSolucion, checkRouche } from "@/components/lesson/notebook/bach2/mat2b";

beforeEach(() => localStorage.clear());
afterEach(cleanup);

const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

const LESSONS = [
  ["sistemas-clasificacion", "Sx25Clasificacion"],
  ["sistema-matricial", "Sx26Matricial"],
  ["gauss-eliminacion", "Sx27Gauss"],
  ["gauss-ampliada", "Sx28GaussAmpliada"],
  ["sistema-inversa", "Sx29Inversa"],
  ["rouche-frobenius", "Sx30Rouche"],
] as const;
const key = (i: number) => `n2b-${25 + i}`;

const load = async (file: string) =>
  (await import(`@/components/lesson/notebook/bach2/${file}.tsx`)).default as ComponentType;

const press = (name: string, k: string, times: number) => {
  const el = screen.getByRole("button", { name });
  for (let i = 0; i < times; i++) fireEvent.keyDown(el, { key: k });
};
const tap = (name: string) => fireEvent.click(screen.getByRole("button", { name }));
const comprobar = () => fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
const correct = () => screen.getByRole("status").getAttribute("data-correct");

describe("2.º Bachillerato; 03 Sistemas (1 a 6)", () => {
  it("cada lección y su gemela de CCSS II abren su libreta", () => {
    LESSONS.forEach(([slug], i) => {
      expect(notebookTopicForLesson(`${slug}-2bach`)).toBe(key(i));
      expect(notebookTopicForLesson(`${slug}-ccss2`)).toBe(key(i));
    });
  });

  it("correcciones", () => {
    expect(checkIncompatible(6, -2).ok).toBe(true);
    expect(checkIncompatible(7, -1).message).toMatch(/coinciden/);
    expect(checkIncompatible(1, 1).message).toMatch(/determinado/);
    expect(checkAmpliada({ "11": 0, "12": 1, "13": 2, "14": 3, "21": 4, "22": 5, "23": 6, "24": 7 }).ok).toBe(true);
    expect(checkAmpliada({ "11": 1 }).ok).toBe(false);
    expect(checkGaussEc(["a21-2", "a31-1", "s23", "a32-5"]).ok).toBe(true);
    expect(checkGaussEc(["a21-2"]).ok).toBe(false);
    expect(checkGaussAmp(["a21-2", "a31-3", "a32-1"]).ok).toBe(true);
    expect(checkPuntoSolucion(1, 2).ok).toBe(true);
    expect(checkPuntoSolucion(2, 1).ok).toBe(false);
    expect(checkRouche(2, 4).ok).toBe(true);
    expect(checkRouche(2, 3).message).toMatch(/incompatible/);
    expect(checkRouche(1, 4).message).toMatch(/determinado/);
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
      Sx25Clasificacion: () => {
        press("Recta naranja en x = −4", "ArrowUp", 5);
        press("Recta naranja en x = 4", "ArrowDown", 3);
      },
      Sx26Matricial: () => {
        for (let e = 1; e <= 2; e++)
          for (let t = 1; t <= 4; t++) {
            fireEvent.click(screen.getAllByRole("button", { name: new RegExp(`de la ecuación ${e}, posición ${t}$`) })[0]!);
            tap(`Casilla de A* en fila ${e}, columna ${t}`);
          }
      },
      Sx27Gauss: () => ["Aplicar E₂ → E₂ − 2E₁", "Aplicar E₃ → E₃ − E₁", "Aplicar E₂ ↔ E₃", "Aplicar E₃ → E₃ − 5E₂"].forEach(tap),
      Sx28GaussAmpliada: () => ["Aplicar F₂ → F₂ − 2F₁", "Aplicar F₃ → F₃ − 3F₁", "Aplicar F₃ → F₃ − F₂"].forEach(tap),
      Sx29Inversa: () => {
        press("Punto X", "ArrowLeft", 2);
        press("Punto X", "ArrowUp", 2);
      },
      Sx30Rouche: () => {
        press("Coeficiente k", "ArrowRight", 2);
        press("Término m", "ArrowRight", 4);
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
