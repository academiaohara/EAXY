import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import type { ComponentType } from "react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";
import { checkAsintotas, checkBase, checkDominio, checkImpar, checkRaizTraslada, checkSigno } from "@/components/lesson/notebook/bach1/fun1b";

beforeEach(() => localStorage.clear());
afterEach(cleanup);

const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

const LESSONS = [
  ["funcion-dominio", "F67Dominio"],
  ["recorrido-simetrias", "F68Simetrias"],
  ["cortes-signo", "F69Signo"],
  ["funciones-racionales", "F70Racionales"],
  ["funcion-raiz", "F71Raiz"],
  ["exponencial-logaritmica", "F72Exponencial"],
] as const;
const key = (i: number) => `n1b-${67 + i}`;

const load = async (file: string) =>
  (await import(`@/components/lesson/notebook/bach1/${file}.tsx`)).default as ComponentType;

const press = (name: string, k: string, times: number) => {
  const el = screen.getByRole("button", { name });
  for (let i = 0; i < times; i++) fireEvent.keyDown(el, { key: k });
};
const comprobar = () => fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
const correct = () => screen.getByRole("status").getAttribute("data-correct");

describe("1.º Bachillerato; 06 Funciones (1 a 6)", () => {
  it("cada lección abre su libreta", () => {
    LESSONS.forEach(([slug], i) => {
      expect(notebookTopicForLesson(`${slug}-1bach`)).toBe(key(i));
      expect(notebookTopicForLesson(`${slug}-ccss1`)).toBe(key(i));
    });
  });

  it("correcciones", () => {
    expect(checkDominio({ a: null, b: 3, ca: false, cb: true }).ok).toBe(true);
    expect(checkDominio({ a: null, b: 3, ca: false, cb: false }).message).toMatch(/entra/);
    expect(checkDominio({ a: 3, b: null, ca: true, cb: false }).message).toMatch(/x ≥ 3/);
    expect(checkImpar([-2, -1, -3]).ok).toBe(true);
    expect(checkImpar([2, -1, -3]).message).toMatch(/−2/);
    expect(checkSigno([3, -2], [true, false, true]).ok).toBe(true);
    expect(checkSigno([-2, 3], [false, false, true]).message).toMatch(/f\(−3\)/);
    expect(checkSigno([-1, 3], [true, false, true]).ok).toBe(false);
    expect(checkAsintotas(1, 2).ok).toBe(true);
    expect(checkAsintotas(-1, 2).message).toMatch(/denominador/);
    expect(checkRaizTraslada(2, 1).ok).toBe(true);
    expect(checkRaizTraslada(-2, 1).ok).toBe(false);
    expect(checkBase(3).ok).toBe(true);
    expect(checkBase(2).message).toMatch(/vale 4/);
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
      F67Dominio: () => {
        press("Extremo izquierdo", "ArrowLeft", 13);
        press("Extremo derecho", "ArrowRight", 4);
      },
      F68Simetrias: () => {
        press("Punto en x = −1", "ArrowDown", 2);
        press("Punto en x = −2", "ArrowDown", 1);
        press("Punto en x = −3", "ArrowDown", 3);
      },
      F69Signo: () => {
        press("Corte 1", "ArrowLeft", 1);
        press("Corte 2", "ArrowRight", 2);
        fireEvent.click(screen.getByRole("button", { name: "Signo del tramo 1" }));
        fireEvent.click(screen.getByRole("button", { name: "Signo del tramo 3" }));
      },
      F70Racionales: () => {
        press("Asíntota vertical", "ArrowRight", 4);
        press("Asíntota horizontal", "ArrowUp", 4);
      },
      F71Raiz: () => {
        press("Inicio de la curva", "ArrowRight", 2);
        press("Inicio de la curva", "ArrowUp", 1);
      },
      F72Exponencial: () => fireEvent.click(screen.getByRole("button", { name: /^Base/ })),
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
