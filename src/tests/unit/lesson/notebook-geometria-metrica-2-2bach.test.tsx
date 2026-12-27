import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import type { ComponentType } from "react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";
import { checkDistPlanos, checkDistPuntoPlano, checkDistPuntoRecta, checkDistRectas, checkPuntoDistancia, checkTetraedro, raiz } from "@/components/lesson/notebook/bach2/gm2b";

beforeEach(() => localStorage.clear());
afterEach(cleanup);

const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

const LESSONS = [
  ["distancia-punto-plano", "Gm67DistPlano"],
  ["distancia-punto-recta", "Gm68DistRecta"],
  ["distancia-planos-recta-plano", "Gm69DistPlanos"],
  ["distancia-rectas", "Gm70DistRectas"],
  ["problemas-metricos-1", "Gm71Problemas1"],
  ["problemas-metricos-2", "Gm72Problemas2"],
] as const;
const key = (i: number) => `n2b-${67 + i}`;

const load = async (file: string) =>
  (await import(`@/components/lesson/notebook/bach2/${file}.tsx`)).default as ComponentType;

const press = (name: string, k: string, times: number) => {
  const el = screen.getByRole("button", { name });
  for (let i = 0; i < times; i++) fireEvent.keyDown(el, { key: k });
};
const comprobar = () => fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
const correct = () => screen.getByRole("status").getAttribute("data-correct");

describe("2.º Bachillerato; 06 Geometría métrica (7 a 12)", () => {
  it("cada lección abre su libreta", () => {
    LESSONS.forEach(([slug], i) => expect(notebookTopicForLesson(`${slug}-2bach`)).toBe(key(i)));
  });

  it("correcciones", () => {
    expect(checkDistPuntoPlano(1).ok).toBe(true);
    expect(checkDistPuntoPlano(-11).ok).toBe(true);
    expect(checkDistPuntoPlano(4).message).toMatch(/9\/3 ≠ 2/);
    expect(checkDistPuntoRecta(2).ok).toBe(true);
    expect(checkDistPuntoRecta(0).ok).toBe(false);
    expect(checkDistPlanos(3).ok).toBe(true);
    expect(checkDistPlanos(-15).ok).toBe(true);
    expect(checkDistPlanos(0).ok).toBe(false);
    expect(checkDistRectas(2, 1).ok).toBe(true);
    expect(checkDistRectas(2, 0).ok).toBe(false);
    expect(checkPuntoDistancia(0).ok).toBe(true);
    expect(checkPuntoDistancia(6).ok).toBe(true);
    expect(checkPuntoDistancia(3).ok).toBe(false);
    expect(checkTetraedro(5).ok).toBe(true);
    expect(checkTetraedro(-1).ok).toBe(true);
    expect(checkTetraedro(2).ok).toBe(false);
    expect(raiz(9)).toBe("= 3");
    expect(raiz(6)).toBe("= √6 ≈ 2,45");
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
      Gm67DistPlano: () => press("Término D", "ArrowLeft", 4),
      Gm68DistRecta: () => press("Parámetro t", "ArrowRight", 3),
      Gm69DistPlanos: () => press("Término k", "ArrowRight", 9),
      Gm70DistRectas: () => {
        press("Mover P (t)", "ArrowRight", 2);
        press("Mover Q (λ)", "ArrowLeft", 2);
      },
      Gm71Problemas1: () => press("Coordenada a", "ArrowRight", 2),
      Gm72Problemas2: () => press("Altura de D (d)", "ArrowRight", 2),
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
