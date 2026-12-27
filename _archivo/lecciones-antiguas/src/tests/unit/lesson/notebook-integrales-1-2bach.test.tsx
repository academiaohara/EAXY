import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import type { ComponentType } from "react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";
import { checkCadena, checkCambio, checkCondicion, checkLogaritmo, checkPrimitiva, checkTrig } from "@/components/lesson/notebook/bach2/int2b";

beforeEach(() => localStorage.clear());
afterEach(cleanup);

const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

const LESSONS = [
  ["primitiva-integral-indefinida", "In97Primitiva", true],
  ["propiedades-condicion-inicial", "In98Condicion", true],
  ["integrales-inmediatas-potencias", "In99Potencias", true],
  ["integrales-exponenciales-trigonometricas", "In100Trig", false],
  ["integrales-cadena", "In101Cadena", true],
  ["cambio-de-variable", "In102Cambio", true],
] as const;
const key = (i: number) => `n2b-${97 + i}`;

const load = async (file: string) =>
  (await import(`@/components/lesson/notebook/bach2/${file}.tsx`)).default as ComponentType;

const press = (name: string, k: string, times: number) => {
  const el = screen.getByRole("button", { name });
  for (let i = 0; i < times; i++) fireEvent.keyDown(el, { key: k });
};
const comprobar = () => fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
const correct = () => screen.getByRole("status").getAttribute("data-correct");

describe("2.º Bachillerato; 10 Integrales (1 a 6)", () => {
  it("cada lección abre su libreta", () => {
    LESSONS.forEach(([slug, , twin], i) => {
      expect(notebookTopicForLesson(`${slug}-2bach`)).toBe(key(i));
      if (twin) expect(notebookTopicForLesson(`${slug}-ccss2`)).toBe(key(i));
    });
  });

  it("correcciones", () => {
    expect(checkPrimitiva(2, 3).ok).toBe(true);
    expect(checkPrimitiva(1, 1).message).toMatch(/F′\(x\) = 1, no 6x²/);
    expect(checkPrimitiva(3, 2).message).toMatch(/6x, no/);
    expect(checkCondicion(-1).ok).toBe(true);
    expect(checkCondicion(0).ok).toBe(false);
    expect(checkLogaritmo(2).ok).toBe(true);
    expect(checkLogaritmo(0).ok).toBe(false);
    expect(checkTrig(2, -1).ok).toBe(true);
    expect(checkTrig(2, 1).ok).toBe(false);
    expect(checkCadena(3).ok).toBe(true);
    expect(checkCadena(1).ok).toBe(false);
    expect(checkCambio(2).ok).toBe(true);
    expect(checkCambio(3).ok).toBe(false);
  });

  it("la integral definida sigue en su libreta", () => {
    expect(notebookTopicForLesson("integral-definida-tfc-2bach")).toBe("n2b-164");
    expect(notebookTopicForLesson("integral-definida-tfc-ccss2")).toBe("n2b-164");
    expect(notebookTopicForLesson("integrales-exponenciales-trigonometricas-ccss2")).toBe("n2b-162");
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
      In97Primitiva: () => {
        press("Coeficiente a", "ArrowRight", 1);
        press("Exponente n", "ArrowRight", 2);
      },
      In98Condicion: () => press("Constante C", "ArrowDown", 4),
      In99Potencias: () => press("Constante C", "ArrowUp", 4),
      In100Trig: () => {
        press("Coeficiente A", "ArrowRight", 1);
        press("Coeficiente B", "ArrowLeft", 2);
      },
      In101Cadena: () => press("Divisor d", "ArrowRight", 2),
      In102Cambio: () => press("Factor k", "ArrowLeft", 2),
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
