import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import type { ComponentType } from "react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";
import { checkCoplanares, checkCuartoVertice, checkNormal, checkPerp3, checkTetraedro, checkVectorial } from "@/components/lesson/notebook/bach2/vec2b";

beforeEach(() => localStorage.clear());
afterEach(cleanup);

const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

const LESSONS = [
  ["producto-vectorial", "V43Vectorial"],
  ["aplicaciones-producto-vectorial", "V44Areas"],
  ["producto-mixto", "V45Mixto"],
  ["volumen-paralelepipedo-tetraedro", "V46Volumen"],
  ["problemas-vectores-1", "V47Paralelogramo"],
  ["problemas-vectores-2", "V48Problemas"],
] as const;
const key = (i: number) => `n2b-${43 + i}`;

const load = async (file: string) =>
  (await import(`@/components/lesson/notebook/bach2/${file}.tsx`)).default as ComponentType;

const press = (name: string, k: string, times: number) => {
  const el = screen.getByRole("button", { name });
  for (let i = 0; i < times; i++) fireEvent.keyDown(el, { key: k });
};
const comprobar = () => fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
const correct = () => screen.getByRole("status").getAttribute("data-correct");

describe("2.º Bachillerato; 04 Vectores en el espacio (7 a 12)", () => {
  it("cada lección abre su libreta", () => {
    LESSONS.forEach(([slug], i) => expect(notebookTopicForLesson(`${slug}-2bach`)).toBe(key(i)));
  });

  it("correcciones", () => {
    expect(checkVectorial([0, 0, 6]).ok).toBe(true);
    expect(checkVectorial([0, 0, -6]).message).toMatch(/mano derecha/);
    expect(checkVectorial([1, 0, 6]).message).toMatch(/componente z/);
    expect(checkNormal([6, 3, 2]).ok).toBe(true);
    expect(checkNormal([1, 1, 1]).ok).toBe(false);
    expect(checkCoplanares(-1).ok).toBe(true);
    expect(checkCoplanares(0).message).toMatch(/1/);
    expect(checkTetraedro(4).ok).toBe(true);
    expect(checkTetraedro(2).ok).toBe(false);
    expect(checkCuartoVertice([3, 3, 2]).ok).toBe(true);
    expect(checkCuartoVertice([1, 1, 1]).message).toMatch(/AB/);
    expect(checkPerp3(1).ok).toBe(true);
    expect(checkPerp3(0).ok).toBe(false);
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
      V43Vectorial: () => press("Componente z de w", "ArrowRight", 6),
      V44Areas: () => {
        press("Componente x de n", "ArrowRight", 5);
        press("Componente y de n", "ArrowRight", 2);
        press("Componente z de n", "ArrowRight", 1);
      },
      V45Mixto: () => press("Componente c de w", "ArrowLeft", 3),
      V46Volumen: () => press("Altura h", "ArrowRight", 3),
      V47Paralelogramo: () => {
        press("Coordenada x de D", "ArrowRight", 2);
        press("Coordenada y de D", "ArrowRight", 2);
        press("Coordenada z de D", "ArrowRight", 1);
      },
      V48Problemas: () => press("Componente a", "ArrowRight", 3),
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
