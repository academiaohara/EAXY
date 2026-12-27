import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import type { ComponentType } from "react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";
import { checkAngulo, checkAnguloEscalar, checkCombinacion, checkDependientes, checkPerpendicular, checkPuntoMedio } from "@/components/lesson/notebook/bach2/vec2b";

beforeEach(() => localStorage.clear());
afterEach(cleanup);

const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

const LESSONS = [
  ["puntos-vectores-espacio", "V37Puntos"],
  ["operaciones-vectores-espacio", "V38Combinaciones"],
  ["dependencia-base-espacio", "V39Base"],
  ["producto-escalar-espacio", "V40Escalar"],
  ["angulos-cosenos", "V41Angulos"],
  ["proyeccion-ortogonalidad", "V42Perpendicular"],
] as const;
const key = (i: number) => `n2b-${37 + i}`;

const load = async (file: string) =>
  (await import(`@/components/lesson/notebook/bach2/${file}.tsx`)).default as ComponentType;

const press = (name: string, k: string, times: number) => {
  const el = screen.getByRole("button", { name });
  for (let i = 0; i < times; i++) fireEvent.keyDown(el, { key: k });
};
const comprobar = () => fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
const correct = () => screen.getByRole("status").getAttribute("data-correct");

describe("2.º Bachillerato; 04 Vectores en el espacio (1 a 6)", () => {
  it("cada lección abre su libreta", () => {
    LESSONS.forEach(([slug], i) => expect(notebookTopicForLesson(`${slug}-2bach`)).toBe(key(i)));
  });

  it("correcciones", () => {
    expect(checkPuntoMedio([3, 2, 5]).ok).toBe(true);
    expect(checkPuntoMedio([2, 2, 2]).ok).toBe(false);
    expect(checkCombinacion(2, -1).ok).toBe(true);
    expect(checkCombinacion(1, 1).message).toMatch(/2a = 4/);
    expect(checkDependientes(1).ok).toBe(true);
    expect(checkDependientes(2).ok).toBe(false);
    expect(checkAnguloEscalar(60).ok).toBe(true);
    expect(checkAnguloEscalar(45).ok).toBe(false);
    expect(checkAngulo(60).ok).toBe(true);
    expect(checkAngulo(90).ok).toBe(false);
    expect(checkPerpendicular(-3).ok).toBe(true);
    expect(checkPerpendicular(0).message).toMatch(/12/);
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
      V37Puntos: () => {
        press("Coordenada x de B", "ArrowRight", 1);
        press("Coordenada z de B", "ArrowRight", 3);
      },
      V38Combinaciones: () => {
        press("Coeficiente a", "ArrowRight", 1);
        press("Coeficiente b", "ArrowLeft", 2);
      },
      V39Base: () => press("Parámetro m", "ArrowLeft", 2),
      V40Escalar: () => press("Ángulo de v", "ArrowRight", 2),
      V41Angulos: () => press("Transportador", "ArrowLeft", 5),
      V42Perpendicular: () => press("Componente b", "ArrowLeft", 5),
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
