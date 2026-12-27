import type React from "react";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import L38 from "@/components/lesson/notebook/fis2b/L38Postulados";
import L39, { checkMuon, classicKm, relativisticKm } from "@/components/lesson/notebook/fis2b/L39Dilatacion";
import L40, { checkHangar, contracted } from "@/components/lesson/notebook/fis2b/L40Contraccion";
import L41, { checkMass, restEnergy16, yearEnergy16 } from "@/components/lesson/notebook/fis2b/L41MasaEnergia";
import { gamma } from "@/components/lesson/notebook/fis2b/relatividad";
import { notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";
import { getInteractiveLessonContext } from "@/content";

beforeEach(() => localStorage.clear());
afterEach(cleanup);
const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

const LESSONS = [
  ["fis2b-38", L38],
  ["fis2b-39", L39],
  ["fis2b-40", L40],
  ["fis2b-41", L41],
] as const;

const SLUGS = ["postulados-relatividad-f2b", "dilatacion-tiempo-f2b", "contraccion-longitudes-f2b", "masa-energia-f2b"];

const press = (el: HTMLElement, key: string, times = 1) => {
  for (let k = 0; k < times; k += 1) fireEvent.keyDown(el, { key });
};
const control = (name: RegExp) => screen.getByRole("button", { name });
const check = () => {
  fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
  return screen.getByRole("status").getAttribute("data-correct");
};

describe("Física 2.º Bachillerato; 8 Relatividad", () => {
  it("las cuatro lecciones están en el curso y abren su libreta", () => {
    SLUGS.forEach((slug, i) => {
      expect(notebookTopicForLesson(slug)).toBe(LESSONS[i][0]);
      const context = getInteractiveLessonContext(slug);
      expect(context?.course.slug).toBe("fisica-2-bachillerato");
      expect(context?.module.slug).toBe("relatividad");
    });
  });

  it("cálculos del tema", () => {
    expect(gamma(0.8)).toBeCloseTo(5 / 3, 5);
    expect(classicKm(99.5)).toBeCloseTo(0.6567, 4);
    expect(relativisticKm(99.5)).toBeCloseTo(6.575, 3);
    expect(contracted(80)).toBe(60);
    expect(yearEnergy16).toBe(3.1536);
    expect(restEnergy16(350)).toBe(3.15);
  });

  it("los retos del tema", () => {
    expect(checkMuon(99.5).ok).toBe(true);
    expect(checkMuon(99.25).message).toMatch(/más deprisa/);
    expect(checkMuon(99.75).message).toMatch(/más despacio/);
    expect(checkHangar(80).ok).toBe(true);
    expect(checkHangar(75).message).toMatch(/no cabe/);
    expect(checkHangar(85).message).toMatch(/holgura/);
    expect(checkMass(350).ok).toBe(true);
    expect(checkMass(300).message).toMatch(/más masa/);
    expect(checkMass(400).message).toMatch(/menos masa/);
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

  it("ningún reto se aprueba sin mover el dibujo y la lección de postulados no lleva reto", () => {
    for (const [id, Lesson] of LESSONS.slice(1)) {
      openAt(id, 2);
      render(<Lesson />);
      expect(check()).toBe("false");
      cleanup();
      localStorage.clear();
    }
    openAt("fis2b-38", 2);
    render(<L38 />);
    expect(screen.queryByRole("button", { name: "Comprobar construcción" })).toBeNull();
  });

  it("los retos se resuelven con el teclado", () => {
    const solves: [string, () => React.ReactElement, RegExp, number][] = [
      ["fis2b-39", L39, /^v: /, 18],
      ["fis2b-40", L40, /^v: /, 6],
      ["fis2b-41", L41, /^masa: /, 6],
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
});
