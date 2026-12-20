import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import type { ComponentType } from "react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";
import { ALPHA46, checkCoseno35, checkCuadranteIV, checkDoble, checkRadianes, checkRelacionados, checkSuma75, norm360 } from "@/components/lesson/notebook/bach1/trig1b";

beforeEach(() => localStorage.clear());
afterEach(cleanup);

const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

const LESSONS = [
  ["radianes", "T41Radianes"],
  ["razones-agudas", "T42Razones"],
  ["circunferencia-goniometrica", "T43Goniometrica"],
  ["angulos-relacionados", "T44Reduccion"],
  ["suma-resta-angulos", "T45Suma"],
  ["angulo-doble-mitad", "T46Doble"],
] as const;
const key = (i: number) => `n1b-${41 + i}`;

const load = async (file: string) =>
  (await import(`@/components/lesson/notebook/bach1/${file}.tsx`)).default as ComponentType;

const press = (name: string, k: string, times: number) => {
  const el = screen.getByRole("button", { name });
  for (let i = 0; i < times; i++) fireEvent.keyDown(el, { key: k });
};
const comprobar = () => fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
const correct = () => screen.getByRole("status").getAttribute("data-correct");

describe("1.º Bachillerato; 04 Trigonometría (1 a 6)", () => {
  it("cada lección abre su libreta", () => {
    LESSONS.forEach(([slug], i) => expect(notebookTopicForLesson(`${slug}-1bach`)).toBe(key(i)));
  });

  it("correcciones", () => {
    expect(norm360(-30)).toBe(330);
    expect(checkRadianes(135).ok).toBe(true);
    expect(checkRadianes(120).ok).toBe(false);
    expect(checkCoseno35(53).ok).toBe(true);
    expect(checkCoseno35(307).message).toMatch(/agudo/);
    expect(checkCuadranteIV(330).ok).toBe(true);
    expect(checkCuadranteIV(210).message).toMatch(/coseno es negativo/);
    expect(checkRelacionados([320, 140, 220]).ok).toBe(true);
    expect(checkRelacionados([140, 140, 220]).message).toMatch(/mismo ángulo/);
    expect(checkRelacionados([150, 220, 320]).message).toMatch(/150°/);
    expect(checkSuma75(30, 45).ok).toBe(true);
    expect(checkSuma75(15, 60).message).toMatch(/notable/);
    expect(ALPHA46).toBeCloseTo(53.13, 2);
    expect(checkDoble(106).ok).toBe(true);
    expect(checkDoble(100).ok).toBe(false);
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
    const P = "Punto de la circunferencia";
    const solve: Record<string, () => void> = {
      T41Radianes: () => press(P, "ArrowUp", 7),
      T42Razones: () => press(P, "ArrowUp", 23),
      T43Goniometrica: () => press(P, "ArrowDown", 5),
      T44Reduccion: () => {
        press("Ángulo 1", "ArrowUp", 16);
        press("Ángulo 2", "ArrowUp", 24);
        press("Ángulo 3", "ArrowUp", 10);
      },
      T45Suma: () => {
        press("Punto de α", "ArrowUp", 1);
        press("Punto de α + β", "ArrowUp", 3);
      },
      T46Doble: () => press("Punto de 2α", "ArrowUp", 46),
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
