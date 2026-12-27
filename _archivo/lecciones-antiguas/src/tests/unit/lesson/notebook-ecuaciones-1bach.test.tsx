import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import type { ComponentType } from "react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";
import {
  checkBicuadrada,
  checkIneqCuadratica,
  checkIneqLineal,
  checkSinSolucion,
  checkUnica,
  validateIv,
} from "@/components/lesson/notebook/bach1/ecuaciones";

beforeEach(() => localStorage.clear());
afterEach(cleanup);

const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

const LESSONS = [
  ["ecuaciones-primer-grado", "G22PrimerGrado"],
  ["ecuaciones-segundo-grado", "G23SegundoGrado"],
  ["ecuaciones-bicuadradas", "G24Bicuadradas"],
  ["inecuaciones-primer-grado", "G25InecuacionLineal"],
  ["inecuaciones-segundo-grado", "G26InecuacionCuadratica"],
] as const;
const key = (i: number) => `n1b-${22 + i}`;

const load = async (file: string) =>
  (await import(`@/components/lesson/notebook/bach1/${file}.tsx`)).default as ComponentType;

const tap = (name: string) => fireEvent.click(screen.getByRole("button", { name }));
const press = (name: string, k: string, times: number) => {
  const el = screen.getByRole("button", { name });
  for (let i = 0; i < times; i++) fireEvent.keyDown(el, { key: k });
};
const comprobar = () => fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
const correct = () => screen.getByRole("status").getAttribute("data-correct");

describe("1.º Bachillerato; 02 Álgebra: ecuaciones e inecuaciones", () => {
  it("cada lección y su gemela de CCSS I abren la misma libreta", () => {
    LESSONS.forEach(([slug], i) => {
      expect(notebookTopicForLesson(`${slug}-1bach`)).toBe(key(i));
      expect(notebookTopicForLesson(`${slug}-ccss1`)).toBe(key(i));
    });
  });

  it("correcciones", () => {
    expect(checkSinSolucion(-2, 2).ok).toBe(true);
    expect(checkSinSolucion(1, 5).message).toMatch(/infinitas/);
    expect(checkSinSolucion(-2, 4).message).toMatch(/una solución/);
    expect(checkUnica(4).ok).toBe(true);
    expect(checkUnica(1).message).toMatch(/dos soluciones/);
    expect(checkUnica(6).message).toMatch(/ninguna/);
    expect(checkBicuadrada([-3, -2, 2, 3]).ok).toBe(true);
    expect(checkBicuadrada([2, 3]).message).toMatch(/2 de 4/);
    expect(checkBicuadrada([4]).ok).toBe(false);
    expect(checkIneqLineal({ a: 2, b: null, ca: false, cb: false }).ok).toBe(true);
    expect(checkIneqLineal({ a: null, b: 2, ca: false, cb: false }).message).toMatch(/cambia el sentido/);
    expect(checkIneqLineal({ a: 2, b: null, ca: true, cb: false }).message).toMatch(/no entra/);
    expect(checkIneqCuadratica({ a: -2, b: 3, ca: false, cb: false }).ok).toBe(true);
    expect(checkIneqCuadratica({ a: -2, b: 3, ca: true, cb: true }).message).toMatch(/abiertos/);
    expect(validateIv({ iv: { a: null, b: 7.3, ca: false } }).iv).toEqual({ a: null, b: 6, ca: false, cb: true });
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
      G22PrimerGrado: () => press("Recta derecha en x = 2", "ArrowDown", 2),
      G23SegundoGrado: () => press("Vértice de la parábola", "ArrowUp", 3),
      G24Bicuadradas: () => ["−3", "−2", "2", "3"].forEach((n) => tap(`Número ${n}`)),
      G25InecuacionLineal: () => {
        press("Extremo derecho", "ArrowRight", 11);
        press("Extremo izquierdo", "ArrowRight", 4);
        tap("Abrir o cerrar el extremo izquierdo");
      },
      G26InecuacionCuadratica: () => {
        press("Extremo izquierdo", "ArrowLeft", 4);
        press("Extremo derecho", "ArrowRight", 4);
        tap("Abrir o cerrar el extremo izquierdo");
        tap("Abrir o cerrar el extremo derecho");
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
