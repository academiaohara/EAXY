import type React from "react";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import L20, { checkRates } from "@/components/lesson/notebook/qui2b/L20Velocidad";
import L21, { checkOrders, predicted } from "@/components/lesson/notebook/qui2b/L21Orden";
import L22, { checkDoubling, rateRatio } from "@/components/lesson/notebook/qui2b/L22Arrhenius";
import L23, { checkMechanism } from "@/components/lesson/notebook/qui2b/L23Catalizadores";
import { notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";
import { getInteractiveLessonContext } from "@/content";

beforeEach(() => localStorage.clear());
afterEach(cleanup);
const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

const LESSONS = [
  ["qui2b-20", L20],
  ["qui2b-21", L21],
  ["qui2b-22", L22],
  ["qui2b-23", L23],
] as const;

const SLUGS = ["velocidad-reaccion-q2b", "orden-reaccion-q2b", "arrhenius-q2b", "catalizadores-mecanismos-q2b"];

const press = (el: HTMLElement, key: string, times = 1) => {
  for (let k = 0; k < times; k += 1) fireEvent.keyDown(el, { key });
};
const control = (name: RegExp) => screen.getByRole("button", { name });
const check = () => {
  fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
  return screen.getByRole("status").getAttribute("data-correct");
};

describe("Química 2.º Bachillerato; 5 Cinética química", () => {
  it("las cuatro lecciones están en el curso y abren su libreta", () => {
    SLUGS.forEach((slug, i) => {
      expect(notebookTopicForLesson(slug)).toBe(LESSONS[i][0]);
      const context = getInteractiveLessonContext(slug);
      expect(context?.course.slug).toBe("quimica-2-bachillerato");
      expect(context?.module.slug).toBe("cinetica-quimica");
    });
  });

  it("cálculos y retos del tema", () => {
    expect(checkRates(0.4).ok).toBe(true);
    expect(checkRates(0.6).ok).toBe(false);
    expect(predicted(2, 1)).toEqual([2.5, 10, 5, 45]);
    expect(checkOrders(2, 1).ok).toBe(true);
    expect(checkOrders(1, 1).message).toMatch(/experimento 2 y 4/);
    expect(rateRatio(55)).toBeCloseTo(2.06, 2);
    expect(checkDoubling(55).ok).toBe(true);
    expect(checkDoubling(50).message).toMatch(/corta/);
    expect(checkDoubling(60).message).toMatch(/más del doble/);
    expect(checkMechanism(0, 2).ok).toBe(true);
    expect(checkMechanism(1, 2).message).toMatch(/CO/);
    expect(checkMechanism(0, 1).message).toMatch(/ecuación global/);
    expect(checkMechanism(-1, 2).ok).toBe(false);
  });

  it("cada hoja se dibuja en todos sus pasos y su título coincide con la pestaña", () => {
    for (const [id, Lesson] of LESSONS) {
      for (let page = 0; page < 3; page += 1) {
        openAt(id, page);
        render(<Lesson />);
        const heading = screen.getByRole("heading", { level: 2 }).textContent ?? "";
        expect(screen.getByRole("button", { name: new RegExp(`^Hoja ${page + 1}: `) })).toHaveAccessibleName(`Hoja ${page + 1}: ${heading}`);
        for (let k = 0; k < 6; k += 1) {
          const next = screen.queryByRole("button", { name: "Paso siguiente" });
          if (!next || next.hasAttribute("disabled")) break;
          fireEvent.click(next);
        }
        cleanup();
      }
    }
  });

  it("ningún reto se aprueba sin mover el dibujo", () => {
    for (const [id, Lesson] of LESSONS) {
      openAt(id, 2);
      render(<Lesson />);
      expect(check()).toBe("false");
      cleanup();
      localStorage.clear();
    }
  });

  it("los retos se resuelven con el teclado", () => {
    const run = (id: string, Lesson: () => React.ReactElement, act: () => void) => {
      openAt(id, 2);
      render(<Lesson />);
      act();
      expect(check()).toBe("true");
      cleanup();
      localStorage.clear();
    };
    run("qui2b-20", L20, () => press(control(/^NH₃: /), "ArrowRight", 3));
    run("qui2b-21", L21, () => {
      press(control(/^orden NO: /), "ArrowRight", 2);
      press(control(/^orden O₂: /), "ArrowRight", 1);
    });
    run("qui2b-22", L22, () => press(control(/^Eₐ: /), "ArrowRight", 7));
    run("qui2b-23", L23, () => {
      press(control(/^etapa 1: /), "Enter");
      press(control(/^NO₃: /), "Enter");
    });
  });
});
