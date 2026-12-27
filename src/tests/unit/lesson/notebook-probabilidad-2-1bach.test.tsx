import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import type { ComponentType } from "react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";
import { checkArbolDesdeTabla, checkBayes, checkExactamenteUno, checkMere, checkTabla, checkTotal } from "@/components/lesson/notebook/bach1/prob1b";

beforeEach(() => localStorage.clear());
afterEach(cleanup);

const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

const LESSONS = [
  ["diagramas-arbol", "P97Arboles"],
  ["tablas-contingencia", "P98Tablas"],
  ["arbol-tabla", "P99ArbolTabla"],
  ["probabilidad-total", "P100Total"],
  ["teorema-bayes", "P101Bayes"],
  ["problemas-famosos", "P102Famosos"],
] as const;
const key = (i: number) => `n1b-${97 + i}`;

const load = async (file: string) =>
  (await import(`@/components/lesson/notebook/bach1/${file}.tsx`)).default as ComponentType;

const press = (name: string, k: string, times: number) => {
  const el = screen.getByRole("button", { name });
  for (let i = 0; i < times; i++) fireEvent.keyDown(el, { key: k });
};
const tap = (name: string, times = 1) => {
  for (let i = 0; i < times; i++) fireEvent.click(screen.getByRole("button", { name }));
};
const comprobar = () => fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
const correct = () => screen.getByRole("status").getAttribute("data-correct");

describe("1.º Bachillerato; 09 Probabilidad (7 a 12)", () => {
  it("cada lección abre su libreta", () => {
    LESSONS.forEach(([slug], i) => {
      expect(notebookTopicForLesson(`${slug}-1bach`)).toBe(key(i));
      expect(notebookTopicForLesson(`${slug}-ccss1`)).toBe(key(i));
    });
  });

  it("correcciones", () => {
    expect(checkExactamenteUno(["NI", "IN"]).ok).toBe(true);
    expect(checkExactamenteUno(["IN", "II"]).message).toMatch(/II/);
    expect(checkExactamenteUno(["IN"]).message).toMatch(/Falta/);
    expect(checkTabla(2, 3, 2).ok).toBe(true);
    expect(checkTabla(1, 3, 2).message).toMatch(/fila/);
    expect(checkTabla(2, 2, 2).message).toMatch(/columna/);
    expect(checkTabla(2, 3, 3).message).toMatch(/1,1/);
    expect(checkArbolDesdeTabla(4, 8, 3).ok).toBe(true);
    expect(checkArbolDesdeTabla(5, 8, 3).message).toMatch(/columna A/);
    expect(checkArbolDesdeTabla(4, 3, 3).message).toMatch(/P\(B\/A\)/);
    expect(checkTotal(3, 1).ok).toBe(true);
    expect(checkTotal(6, 2).ok).toBe(true);
    expect(checkTotal(1, 1).ok).toBe(false);
    expect(checkBayes(5).ok).toBe(true);
    expect(checkBayes(9).message).toMatch(/P\(M\/D\)/);
    expect(checkMere(25).ok).toBe(true);
    expect(checkMere(24).message).toMatch(/0,4914/);
    expect(checkMere(30).ok).toBe(false);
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
      P97Arboles: () => {
        tap("Camino IN");
        tap("Camino NI");
      },
      P98Tablas: () => {
        tap("Subir V ∩ U");
        tap("Subir M ∩ C", 2);
        tap("Subir M ∩ U");
      },
      P99ArbolTabla: () => {
        press("Frontera de A", "ArrowLeft", 1);
        press("Altura de B dentro de A", "ArrowUp", 3);
        press("Altura de B dentro de Aᶜ", "ArrowDown", 2);
      },
      P100Total: () => {
        tap("Meter una bola roja en la urna 2", 2);
      },
      P101Bayes: () => press("Línea de P(D/M)", "ArrowLeft", 4),
      P102Famosos: () => press("Número de tiradas", "ArrowRight", 15),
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
