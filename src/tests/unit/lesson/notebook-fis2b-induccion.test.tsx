import type React from "react";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import L17, { checkFlux, flux } from "@/components/lesson/notebook/fis2b/L17Flujo";
import L18, { checkInduction, emf } from "@/components/lesson/notebook/fis2b/L18FaradayLenz";
import L19, { checkRod, rodEmf } from "@/components/lesson/notebook/fis2b/L19Varilla";
import L20, { TARGET, checkGenerator, peak } from "@/components/lesson/notebook/fis2b/L20Generador";
import L21, { checkTransformer, secondary } from "@/components/lesson/notebook/fis2b/L21Transformador";
import { notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";
import { getInteractiveLessonContext } from "@/content";

beforeEach(() => localStorage.clear());
afterEach(cleanup);
const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

const LESSONS = [
  ["fis2b-17", L17],
  ["fis2b-18", L18],
  ["fis2b-19", L19],
  ["fis2b-20", L20],
  ["fis2b-21", L21],
] as const;

const SLUGS = [
  "flujo-magnetico-f2b",
  "faraday-lenz-f2b",
  "varilla-movil-f2b",
  "generador-alterna-f2b",
  "transformador-transporte-f2b",
];

const press = (el: HTMLElement, key: string, times = 1) => {
  for (let k = 0; k < times; k += 1) fireEvent.keyDown(el, { key });
};
const control = (name: RegExp) => screen.getByRole("button", { name });
const check = () => {
  fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
  return screen.getByRole("status").getAttribute("data-correct");
};

describe("Física 2.º Bachillerato; 4 Inducción electromagnética", () => {
  it("las cinco lecciones están en el curso y abren su libreta", () => {
    SLUGS.forEach((slug, i) => {
      expect(notebookTopicForLesson(slug)).toBe(LESSONS[i][0]);
      const context = getInteractiveLessonContext(slug);
      expect(context?.course.slug).toBe("fisica-2-bachillerato");
      expect(context?.module.slug).toBe("induccion-electromagnetica");
    });
  });

  it("cálculos del tema", () => {
    expect(flux(0)).toBe(20);
    expect(flux(60)).toBe(10);
    expect(flux(90)).toBe(0);
    expect(emf(400)).toBe(0.5);
    expect(emf(1000)).toBe(0.2);
    expect(rodEmf(5)).toBe(1);
    expect(peak(50, 500)).toBeCloseTo(100 * Math.PI, 4);
    expect(TARGET).toBe(peak(50, 500));
    expect(secondary(60)).toBe(12);
    expect(secondary(10)).toBe(2);
  });

  it("los retos del tema", () => {
    expect(checkFlux(60).ok).toBe(true);
    expect(checkFlux(30).message).toMatch(/gira más/);
    expect(checkFlux(75).message).toMatch(/gírala menos/);
    expect(checkInduction(400, 1).ok).toBe(true);
    expect(checkInduction(400, 0).message).toMatch(/Falta el sentido/);
    expect(checkInduction(400, -1).message).toMatch(/Lenz/);
    expect(checkInduction(800, 1).message).toMatch(/más deprisa/);
    expect(checkInduction(200, 1).message).toMatch(/más despacio/);
    expect(checkRod(5).ok).toBe(true);
    expect(checkRod(2).message).toMatch(/más deprisa/);
    expect(checkGenerator(50, 500).ok).toBe(true);
    expect(checkGenerator(100, 250).message).toMatch(/más despacio/);
    expect(checkGenerator(50, 300).message).toMatch(/más espiras/);
    expect(checkGenerator(50, 800).message).toMatch(/menos espiras/);
    expect(checkTransformer(60).ok).toBe(true);
    expect(checkTransformer(100).message).toMatch(/quita/);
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

  it("los retos de una escala se resuelven con el teclado", () => {
    const solves: [string, () => React.ReactElement, RegExp, number][] = [
      ["fis2b-17", L17, /^ángulo θ: /, 4],
      ["fis2b-19", L19, /^velocidad: /, 10],
      ["fis2b-21", L21, /^espiras: /, 5],
    ];
    for (const [id, Lesson, name, times] of solves) {
      openAt(id, 2);
      render(<Lesson />);
      press(control(name), "ArrowRight", times);
      expect(check()).toBe("true");
      cleanup();
      localStorage.clear();
    }
  });

  it("Faraday y Lenz: el tiempo y el sentido se eligen sobre el dibujo", () => {
    openAt("fis2b-18", 2);
    render(<L18 />);
    press(control(/^tiempo: /), "ArrowLeft", 6);
    expect(check()).toBe("false");
    const arrow = control(/^sentido de la corriente: /);
    fireEvent.click(arrow);
    fireEvent.click(arrow);
    expect(control(/^sentido de la corriente: /)).toHaveAccessibleName("sentido de la corriente: hacia abajo");
    expect(check()).toBe("false");
    press(control(/^sentido de la corriente: /), "Enter");
    press(control(/^sentido de la corriente: /), "Enter");
    expect(control(/^sentido de la corriente: /)).toHaveAccessibleName("sentido de la corriente: hacia arriba");
    expect(check()).toBe("true");
  });

  it("generador: frecuencia y espiras", () => {
    openAt("fis2b-20", 2);
    render(<L20 />);
    press(control(/^frecuencia: /), "ArrowRight", 4);
    expect(check()).toBe("false");
    press(control(/^espiras: /), "ArrowRight", 4);
    expect(check()).toBe("true");
  });
});
