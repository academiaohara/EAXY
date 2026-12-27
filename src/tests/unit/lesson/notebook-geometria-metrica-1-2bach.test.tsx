import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import type { ComponentType } from "react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";
import { checkAnguloRectaPlano, checkPlanosPerp, checkProyRecta, checkProyeccion, checkSimetricoEje, checkSimetricoPlano } from "@/components/lesson/notebook/bach2/gm2b";

beforeEach(() => localStorage.clear());
afterEach(cleanup);

const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

const LESSONS = [
  ["angulo-rectas-recta-plano", "Gm61Angulos"],
  ["angulo-planos-perpendicularidad", "Gm62Planos"],
  ["proyeccion-punto", "Gm63Proyeccion"],
  ["proyeccion-recta-plano", "Gm64ProyRecta"],
  ["simetrico-punto-plano", "Gm65SimPlano"],
  ["simetrico-recta", "Gm66SimRecta"],
] as const;
const key = (i: number) => `n2b-${61 + i}`;

const load = async (file: string) =>
  (await import(`@/components/lesson/notebook/bach2/${file}.tsx`)).default as ComponentType;

const press = (name: string, k: string, times: number) => {
  const el = screen.getByRole("button", { name });
  for (let i = 0; i < times; i++) fireEvent.keyDown(el, { key: k });
};
const comprobar = () => fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
const correct = () => screen.getByRole("status").getAttribute("data-correct");

describe("2.º Bachillerato; 06 Geometría métrica (1 a 6)", () => {
  it("cada lección abre su libreta", () => {
    LESSONS.forEach(([slug], i) => expect(notebookTopicForLesson(`${slug}-2bach`)).toBe(key(i)));
  });

  it("correcciones", () => {
    expect(checkAnguloRectaPlano(1).ok).toBe(true);
    expect(checkAnguloRectaPlano(-1).ok).toBe(true);
    expect(checkAnguloRectaPlano(0).message).toMatch(/0°/);
    expect(checkAnguloRectaPlano(2).ok).toBe(false);
    expect(checkPlanosPerp(5).ok).toBe(true);
    expect(checkPlanosPerp(0).message).toMatch(/= 5 ≠ 0/);
    expect(checkProyeccion(1, 0).ok).toBe(true);
    expect(checkProyeccion(0, 0).ok).toBe(false);
    expect(checkProyRecta(2, 2).ok).toBe(true);
    expect(checkProyRecta(0, 0).ok).toBe(false);
    expect(checkProyRecta(1, 0).ok).toBe(false);
    expect(checkSimetricoPlano(-2).ok).toBe(true);
    expect(checkSimetricoPlano(-1).ok).toBe(false);
    expect(checkSimetricoEje(-3, -1).ok).toBe(true);
    expect(checkSimetricoEje(3, -1).ok).toBe(false);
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
      Gm61Angulos: () => press("Inclinación k", "ArrowLeft", 2),
      Gm62Planos: () => press("Componente k", "ArrowRight", 5),
      Gm63Proyeccion: () => {
        press("Mover F en s", "ArrowRight", 2);
        press("Mover F en t", "ArrowLeft", 1);
      },
      Gm64ProyRecta: () => press("Componente b", "ArrowRight", 3),
      Gm65SimPlano: () => press("Parámetro t", "ArrowLeft", 3),
      Gm66SimRecta: () => {
        press("Coordenada a", "ArrowLeft", 4);
        press("Coordenada b", "ArrowLeft", 3);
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
