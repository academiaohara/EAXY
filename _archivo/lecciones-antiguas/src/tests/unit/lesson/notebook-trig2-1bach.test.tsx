import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import type { ComponentType } from "react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";
import { H53, X53, checkAmbiguo, checkArea12, checkCosMedio, checkCoseno7, checkEcuacionSen, checkSumaProducto, checkTorre, ladoA } from "@/components/lesson/notebook/bach1/trig1b";

beforeEach(() => localStorage.clear());
afterEach(cleanup);

const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

const LESSONS = [
  ["identidades-transformaciones", "T47Identidades"],
  ["ecuaciones-trigonometricas", "T48Ecuaciones"],
  ["ecuaciones-trig-metodos", "T49Metodos"],
  ["teorema-coseno", "T50Coseno"],
  ["teorema-seno", "T51Seno"],
  ["resolucion-triangulos", "T52Resolucion"],
  ["problemas-trigonometria", "T53Problemas"],
] as const;
const key = (i: number) => `n1b-${47 + i}`;

const load = async (file: string) =>
  (await import(`@/components/lesson/notebook/bach1/${file}.tsx`)).default as ComponentType;

const press = (name: string, k: string, times: number) => {
  const el = screen.getByRole("button", { name });
  for (let i = 0; i < times; i++) fireEvent.keyDown(el, { key: k });
};
const comprobar = () => fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
const correct = () => screen.getByRole("status").getAttribute("data-correct");

describe("1.º Bachillerato; 04 Trigonometría (7 a 13)", () => {
  it("cada lección abre su libreta", () => {
    LESSONS.forEach(([slug], i) => expect(notebookTopicForLesson(`${slug}-1bach`)).toBe(key(i)));
  });

  it("correcciones", () => {
    expect(checkSumaProducto(45, 30).ok).toBe(true);
    expect(checkSumaProducto(60, 30).message).toMatch(/semisuma/);
    expect(checkCosMedio([240, 120]).ok).toBe(true);
    expect(checkCosMedio([60, 120]).message).toMatch(/cos 60°/);
    expect(checkEcuacionSen([330, 90, 210]).ok).toBe(true);
    expect(checkEcuacionSen([90, 30, 210]).ok).toBe(false);
    expect(ladoA(60)).toBeCloseTo(7);
    expect(checkCoseno7(60).ok).toBe(true);
    expect(checkCoseno7(90).message).toMatch(/largo/);
    expect(checkAmbiguo([304, 236]).ok).toBe(true);
    expect(checkAmbiguo([304, 304]).message).toMatch(/mismo punto/);
    expect(checkAmbiguo([270, 236]).ok).toBe(false);
    expect(checkArea12(30).ok).toBe(true);
    expect(checkArea12(150).ok).toBe(true);
    expect(checkArea12(90).ok).toBe(false);
    expect(H53).toBeCloseTo(27.32, 2);
    expect(checkTorre(47.5, 27.5).ok).toBe(true);
    expect(checkTorre(X53 - 5, (X53 - 5) * Math.tan(Math.PI / 6)).message).toMatch(/30°, pero no/);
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
      T47Identidades: () => {
        press("Semisuma", "ArrowDown", 1);
        press("Semidiferencia", "ArrowUp", 1);
      },
      T48Ecuaciones: () => {
        press("Solución 1", "ArrowUp", 4);
        press("Solución 2", "ArrowDown", 4);
      },
      T49Metodos: () => {
        press("Solución 1", "ArrowUp", 6);
        press("Solución 2", "ArrowUp", 11);
        press("Solución 3", "ArrowUp", 10);
      },
      T50Coseno: () => press("Vértice C", "ArrowDown", 30),
      T51Seno: () => {
        press("Lado a, posición 1", "ArrowUp", 34);
        press("Lado a, posición 2", "ArrowUp", 36);
      },
      T52Resolucion: () => press("Vértice C", "ArrowDown", 60),
      T53Problemas: () => {
        press("Cima de la torre", "ArrowRight", 15);
        press("Cima de la torre", "ArrowUp", 35);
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
