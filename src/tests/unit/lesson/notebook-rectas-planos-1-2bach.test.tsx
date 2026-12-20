import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import type { ComponentType } from "react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";
import { checkContinua, checkCoplanario, checkParalelos, checkParametro, checkPlanoParam, checkTerminoD } from "@/components/lesson/notebook/bach2/rp2b";

beforeEach(() => localStorage.clear());
afterEach(cleanup);

const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

const LESSONS = [
  ["recta-vectorial-parametricas", "Rp49Recta"],
  ["recta-continua-implicitas", "Rp50Continua"],
  ["plano-vectorial-parametricas", "Rp51Plano"],
  ["plano-general-normal", "Rp52General"],
  ["plano-tres-puntos-coplanarios", "Rp53TresPuntos"],
  ["dos-planos-posicion", "Rp54DosPlanos"],
] as const;
const key = (i: number) => `n2b-${49 + i}`;

const load = async (file: string) =>
  (await import(`@/components/lesson/notebook/bach2/${file}.tsx`)).default as ComponentType;

const press = (name: string, k: string, times: number) => {
  const el = screen.getByRole("button", { name });
  for (let i = 0; i < times; i++) fireEvent.keyDown(el, { key: k });
};
const comprobar = () => fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
const correct = () => screen.getByRole("status").getAttribute("data-correct");

describe("2.º Bachillerato; 05 Rectas y planos (1 a 6)", () => {
  it("cada lección abre su libreta", () => {
    LESSONS.forEach(([slug], i) => expect(notebookTopicForLesson(`${slug}-2bach`)).toBe(key(i)));
  });

  it("correcciones", () => {
    expect(checkParametro(1).ok).toBe(true);
    expect(checkParametro(0).message).toMatch(/\(1, 2, 3\)/);
    expect(checkContinua(5).ok).toBe(true);
    expect(checkContinua(3).ok).toBe(false);
    expect(checkPlanoParam(1, 2).ok).toBe(true);
    expect(checkPlanoParam(2, 1).ok).toBe(false);
    expect(checkTerminoD(-12).ok).toBe(true);
    expect(checkTerminoD(0).message).toMatch(/12 ≠ 0/);
    expect(checkCoplanario(-3).ok).toBe(true);
    expect(checkCoplanario(0).ok).toBe(false);
    expect(checkParalelos(2, 5).ok).toBe(true);
    expect(checkParalelos(2, 2).message).toMatch(/coinciden/);
    expect(checkParalelos(1, 5).message).toMatch(/recta/);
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
      Rp49Recta: () => press("Parámetro t", "ArrowRight", 2),
      Rp50Continua: () => press("Coordenada a", "ArrowRight", 4),
      Rp51Plano: () => {
        press("Parámetro s", "ArrowRight", 1);
        press("Parámetro t", "ArrowRight", 2);
      },
      Rp52General: () => press("Término D", "ArrowLeft", 12),
      Rp53TresPuntos: () => press("Coordenada m", "ArrowLeft", 5),
      Rp54DosPlanos: () => press("Coeficiente k", "ArrowRight", 2),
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
