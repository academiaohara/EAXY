import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import type { ComponentType } from "react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";
import { checkAbsoluto, checkDesdeDerivada, checkExpMax, checkRacional, checkRamas, checkSeno } from "@/components/lesson/notebook/bach2/rep2b";

beforeEach(() => localStorage.clear());
afterEach(cleanup);

const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

const LESSONS = [
  ["funciones-polinomicas", "Rf91Polinomicas", true],
  ["funciones-racionales", "Rf92Racionales", true],
  ["funciones-radicales-valor-absoluto", "Rf93Absoluto", false],
  ["funciones-exponenciales-logaritmicas", "Rf94Exponencial", false],
  ["funciones-trigonometricas", "Rf95Trigonometricas", false],
  ["interpretar-graficas", "Rf96Interpretar", false],
] as const;
const key = (i: number) => `n2b-${91 + i}`;

const load = async (file: string) =>
  (await import(`@/components/lesson/notebook/bach2/${file}.tsx`)).default as ComponentType;

const press = (name: string, k: string, times: number) => {
  const el = screen.getByRole("button", { name });
  for (let i = 0; i < times; i++) fireEvent.keyDown(el, { key: k });
};
const comprobar = () => fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
const correct = () => screen.getByRole("status").getAttribute("data-correct");

describe("2.º Bachillerato; 09 Representación de funciones (7 a 12)", () => {
  it("cada lección abre su libreta", () => {
    LESSONS.forEach(([slug, , twin], i) => {
      expect(notebookTopicForLesson(`${slug}-2bach`)).toBe(key(i));
      if (twin) expect(notebookTopicForLesson(`${slug}-ccss2`)).toBe(key(i));
    });
  });

  it("correcciones", () => {
    expect(checkRamas(2, -1).ok).toBe(true);
    expect(checkRamas(4, -2).ok).toBe(true);
    expect(checkRamas(3, -1).message).toMatch(/impar/);
    expect(checkRamas(2, 1).ok).toBe(false);
    expect(checkRacional([-1, -2], [1, 2]).ok).toBe(true);
    expect(checkRacional([1, 2], [-1, -2]).message).toMatch(/cambiados/);
    expect(checkAbsoluto([0, 4]).ok).toBe(true);
    expect(checkAbsoluto([0, -4]).ok).toBe(false);
    expect(checkExpMax(2).ok).toBe(true);
    expect(checkExpMax(0).message).toMatch(/mínimo/);
    expect(checkSeno(2, 2).ok).toBe(true);
    expect(checkSeno(2, 1).ok).toBe(false);
    expect(checkDesdeDerivada(-1, 1, 3).ok).toBe(true);
    expect(checkDesdeDerivada(-1, 0, 3).message).toMatch(/vértice/);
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
      Rf91Polinomicas: () => {
        press("Grado n", "ArrowLeft", 1);
        press("Coeficiente a", "ArrowLeft", 2);
      },
      Rf92Racionales: () => {
        press("Máximo relativo", "ArrowRight", 2);
        press("Máximo relativo", "ArrowDown", 5);
        press("Mínimo relativo", "ArrowLeft", 2);
        press("Mínimo relativo", "ArrowUp", 5);
      },
      Rf93Absoluto: () => {
        press("Punto de |x² − 4|", "ArrowLeft", 2);
        press("Punto de |x² − 4|", "ArrowUp", 6);
      },
      Rf94Exponencial: () => press("Punto de la curva", "ArrowLeft", 3),
      Rf95Trigonometricas: () => {
        press("Amplitud A", "ArrowRight", 1);
        press("Frecuencia b", "ArrowRight", 1);
      },
      Rf96Interpretar: () => {
        press("Marca máx", "ArrowRight", 2);
        press("Marca infl", "ArrowLeft", 3);
        press("Marca mín", "ArrowLeft", 2);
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
