import type React from "react";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import L29, { checkRoles } from "@/components/lesson/notebook/qui2b/L29Bronsted";
import L30, { checkKa, phWeak } from "@/components/lesson/notebook/qui2b/L30Ka";
import L31, { checkSalts } from "@/components/lesson/notebook/qui2b/L31Hidrolisis";
import L32, { bufferPh, checkBuffer } from "@/components/lesson/notebook/qui2b/L32Reguladoras";
import L33, { checkTitration, titrationPh } from "@/components/lesson/notebook/qui2b/L33Valoracion";
import { notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";
import { getInteractiveLessonContext } from "@/content";

beforeEach(() => localStorage.clear());
afterEach(cleanup);
const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

const LESSONS = [
  ["qui2b-29", L29],
  ["qui2b-30", L30],
  ["qui2b-31", L31],
  ["qui2b-32", L32],
  ["qui2b-33", L33],
] as const;

const SLUGS = ["bronsted-lowry-q2b", "acidos-debiles-ka-q2b", "hidrolisis-sales-q2b", "reguladoras-indicadores-q2b", "curvas-valoracion-q2b"];

const press = (el: HTMLElement, key: string, times = 1) => {
  for (let k = 0; k < times; k += 1) fireEvent.keyDown(el, { key });
};
const control = (name: RegExp) => screen.getByRole("button", { name });
const check = () => {
  fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
  return screen.getByRole("status").getAttribute("data-correct");
};

describe("Química 2.º Bachillerato; 7 Ácidos y bases", () => {
  it("las cinco lecciones están en el curso y abren su libreta", () => {
    SLUGS.forEach((slug, i) => {
      expect(notebookTopicForLesson(slug)).toBe(LESSONS[i][0]);
      const context = getInteractiveLessonContext(slug);
      expect(context?.course.slug).toBe("quimica-2-bachillerato");
      expect(context?.module.slug).toBe("acidos-bases");
    });
  });

  it("cálculos y retos del tema", () => {
    expect(checkRoles([2, 1, 1, 2]).ok).toBe(true);
    expect(checkRoles([1, 1, 1, 2]).message).toMatch(/NH₃/);
    expect(phWeak(5)).toBe(3);
    expect(phWeak(4.74)).toBeCloseTo(2.87, 2);
    expect(checkKa(5).ok).toBe(true);
    expect(checkKa(4).message).toMatch(/más débil/);
    expect(checkSalts([1, 0, 2, 1, 2]).ok).toBe(true);
    expect(checkSalts([1, 1, 2, 1, 2]).message).toMatch(/NH₄Cl/);
    expect(bufferPh(80)).toBeCloseTo(5.34, 2);
    expect(checkBuffer(80).ok).toBe(true);
    expect(titrationPh(0, Infinity)).toBe(1);
    expect(titrationPh(12.5)).toBeCloseTo(4.74, 1);
    expect(titrationPh(25)).toBeCloseTo(8.72, 1);
    expect(checkTitration(25, 1).ok).toBe(true);
    expect(checkTitration(25, 0).message).toMatch(/naranja de metilo/);
    expect(checkTitration(20, 1).message).toMatch(/queda ácido/);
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
    run("qui2b-29", L29, () => {
      press(control(/^NH₃: /), "Enter", 2);
      press(control(/^H₂O: /), "Enter", 1);
      press(control(/^NH₄⁺: /), "Enter", 1);
      press(control(/^OH⁻: /), "Enter", 2);
    });
    run("qui2b-30", L30, () => press(control(/^pKa: /), "ArrowRight", 6));
    run("qui2b-31", L31, () => {
      press(control(/^NH₄Cl: /), "Enter", 2);
      press(control(/^CH₃COONa: /), "Enter", 1);
      press(control(/^Na₂CO₃: /), "Enter", 1);
    });
    run("qui2b-32", L32, () => press(control(/^acetato: /), "ArrowRight", 5));
    run("qui2b-33", L33, () => {
      press(control(/^NaOH: /), "ArrowRight", 8);
      press(control(/^indicador: /), "Enter", 1);
    });
  });
});
