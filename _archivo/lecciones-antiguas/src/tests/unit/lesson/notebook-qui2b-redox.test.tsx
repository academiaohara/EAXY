import type React from "react";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import L34, { checkDichromate, ionSum } from "@/components/lesson/notebook/qui2b/L34Oxidacion";
import L35, { checkBalance, leftCharge } from "@/components/lesson/notebook/qui2b/L35IonElectron";
import L36, { cellEmf, checkCell } from "@/components/lesson/notebook/qui2b/L36Pilas";
import L37, { checkCurrent, massAg, massCu } from "@/components/lesson/notebook/qui2b/L37Electrolisis";
import L38, { checkBlock, protects } from "@/components/lesson/notebook/qui2b/L38Corrosion";
import { notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";
import { getInteractiveLessonContext } from "@/content";

beforeEach(() => localStorage.clear());
afterEach(cleanup);
const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

const LESSONS = [
  ["qui2b-34", L34],
  ["qui2b-35", L35],
  ["qui2b-36", L36],
  ["qui2b-37", L37],
  ["qui2b-38", L38],
] as const;

const SLUGS = ["numero-oxidacion-q2b", "ajuste-ion-electron-q2b", "pilas-potenciales-q2b", "electrolisis-faraday-q2b", "corrosion-proteccion-q2b"];

const press = (el: HTMLElement, key: string, times = 1) => {
  for (let k = 0; k < times; k += 1) fireEvent.keyDown(el, { key });
};
const control = (name: RegExp) => screen.getByRole("button", { name });
const check = () => {
  fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
  return screen.getByRole("status").getAttribute("data-correct");
};

describe("Química 2.º Bachillerato; 8 Reacciones redox", () => {
  it("las cinco lecciones están en el curso y abren su libreta", () => {
    SLUGS.forEach((slug, i) => {
      expect(notebookTopicForLesson(slug)).toBe(LESSONS[i][0]);
      const context = getInteractiveLessonContext(slug);
      expect(context?.course.slug).toBe("quimica-2-bachillerato");
      expect(context?.module.slug).toBe("reacciones-redox");
    });
  });

  it("cálculos y retos del tema", () => {
    expect(ionSum(6)).toBe(-2);
    expect(checkDichromate(6).ok).toBe(true);
    expect(checkDichromate(3).message).toMatch(/−8/);
    expect(leftCharge(5)).toBe(2);
    expect(checkBalance(5, 5).ok).toBe(true);
    expect(checkBalance(3, 3).message).toMatch(/carga/);
    expect(checkBalance(5, 1).message).toMatch(/ganados y perdidos/);
    expect(cellEmf(1, 3)).toBe(1.1);
    expect(checkCell(1, 3).ok).toBe(true);
    expect(checkCell(3, 1).message).toMatch(/no funciona/);
    expect(checkCell(1, 4).message).toMatch(/1,56/);
    expect(massAg(2)).toBeCloseTo(2.16, 2);
    expect(massCu(2)).toBeCloseTo(0.64, 2);
    expect(checkCurrent(2).ok).toBe(true);
    expect(checkCurrent(1).ok).toBe(false);
    expect(protects(3)).toBe(true);
    expect(protects(1)).toBe(false);
    expect(checkBlock(3).ok).toBe(true);
    expect(checkBlock(1).message).toMatch(/Sn/);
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
    run("qui2b-34", L34, () => press(control(/^Cr: /), "ArrowRight", 6));
    run("qui2b-35", L35, () => {
      press(control(/^e⁻ del MnO₄⁻: /), "ArrowRight", 4);
      press(control(/^× hierro: /), "ArrowRight", 4);
    });
    run("qui2b-36", L36, () => {
      press(control(/^ánodo: /), "Enter", 4);
      press(control(/^cátodo: /), "Enter", 1);
    });
    run("qui2b-37", L37, () => press(control(/^corriente: /), "ArrowRight", 3));
    run("qui2b-38", L38, () => press(control(/^bloque: /), "Enter", 3));
  });
});
