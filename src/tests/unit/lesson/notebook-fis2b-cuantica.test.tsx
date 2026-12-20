import type React from "react";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import L42, { checkStar, peakNm } from "@/components/lesson/notebook/fis2b/L42RadiacionTermica";
import L43, { checkPhoto, maxKinetic } from "@/components/lesson/notebook/fis2b/L43Fotoelectrico";
import L44, { checkElectron, deBroglieNm } from "@/components/lesson/notebook/fis2b/L44Dualidad";
import L45 from "@/components/lesson/notebook/fis2b/L45Incertidumbre";
import L46, { checkLaser, emittedNm, level } from "@/components/lesson/notebook/fis2b/L46AtomoCuantico";
import { notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";
import { getInteractiveLessonContext } from "@/content";

beforeEach(() => localStorage.clear());
afterEach(cleanup);
const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

const LESSONS = [
  ["fis2b-42", L42, 3],
  ["fis2b-43", L43, 3],
  ["fis2b-44", L44, 3],
  ["fis2b-45", L45, 2],
  ["fis2b-46", L46, 3],
] as const;

const SLUGS = ["radiacion-termica-f2b", "efecto-fotoelectrico-f2b", "dualidad-onda-particula-f2b", "principio-incertidumbre-f2b", "modelo-cuantico-atomo-f2b"];

const press = (el: HTMLElement, key: string, times = 1) => {
  for (let k = 0; k < times; k += 1) fireEvent.keyDown(el, { key });
};
const control = (name: RegExp) => screen.getByRole("button", { name });
const check = () => {
  fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
  return screen.getByRole("status").getAttribute("data-correct");
};

describe("Física 2.º Bachillerato; 9 Física cuántica", () => {
  it("las cinco lecciones están en el curso y abren su libreta", () => {
    SLUGS.forEach((slug, i) => {
      expect(notebookTopicForLesson(slug)).toBe(LESSONS[i][0]);
      const context = getInteractiveLessonContext(slug);
      expect(context?.course.slug).toBe("fisica-2-bachillerato");
      expect(context?.module.slug).toBe("fisica-cuantica");
    });
  });

  it("cálculos del tema", () => {
    expect(peakNm(5000)).toBe(580);
    expect(maxKinetic(10)).toBe(2);
    expect(maxKinetic(5)).toBeLessThan(0);
    expect(deBroglieNm(100)).toBeCloseTo(0.1228, 3);
    expect(level(2)).toBe(-3.4);
    expect(emittedNm(3, 2)).toBeCloseTo(656.5, 0);
    expect(emittedNm(2, 3)).toBeNull();
  });

  it("los retos del tema", () => {
    expect(checkStar(5000).ok).toBe(true);
    expect(checkStar(4000).message).toMatch(/más caliente/);
    expect(checkStar(6000).message).toMatch(/más fría/);
    expect(checkPhoto(10, 2).ok).toBe(true);
    expect(checkPhoto(4, 0).message).toMatch(/no salen/);
    expect(checkPhoto(9, 2).message).toMatch(/buscas 2 eV/);
    expect(checkPhoto(10, 1.75).message).toMatch(/sube el potencial/);
    expect(checkPhoto(10, 2.5).message).toMatch(/justo/);
    expect(checkElectron(100).ok).toBe(true);
    expect(checkElectron(80).message).toMatch(/acelera más/);
    expect(checkElectron(120).message).toMatch(/acelera menos/);
    expect(checkLaser(3, 2).ok).toBe(true);
    expect(checkLaser(2, 3).message).toMatch(/no baja/);
    expect(checkLaser(4, 2).message).toMatch(/486 nm/);
  });

  it("cada hoja se dibuja en todos sus pasos y su título coincide con la pestaña", () => {
    for (const [id, Lesson, sheets] of LESSONS) {
      for (let page = 0; page < sheets; page += 1) {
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

  it("ningún reto se aprueba sin mover el dibujo y la lección de incertidumbre no lleva reto", () => {
    for (const [id, Lesson, sheets] of LESSONS) {
      if (sheets < 3) continue;
      openAt(id, 2);
      render(<Lesson />);
      expect(check()).toBe("false");
      cleanup();
      localStorage.clear();
    }
    openAt("fis2b-45", 1);
    render(<L45 />);
    expect(screen.queryByRole("button", { name: "Comprobar construcción" })).toBeNull();
  });

  it("los retos se resuelven con el teclado", () => {
    const solves: [string, () => React.ReactElement, [RegExp, number][]][] = [
      ["fis2b-42", L42, [[/^T: /, 8]]],
      ["fis2b-43", L43, [[/^f: /, 12], [/^frenado: /, 8]]],
      ["fis2b-44", L44, [[/^tensión: /, 4]]],
      ["fis2b-46", L46, [[/^parte de n: /, 1], [/^llega a n: /, 1]]],
    ];
    for (const [id, Lesson, moves] of solves) {
      openAt(id, 2);
      render(<Lesson />);
      for (const [name, times] of moves) press(control(name), "ArrowRight", times);
      expect(check()).toBe("true");
      cleanup();
      localStorage.clear();
    }
  });
});
