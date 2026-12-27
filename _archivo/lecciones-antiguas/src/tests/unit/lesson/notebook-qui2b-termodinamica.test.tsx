import type React from "react";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import L15, { checkMix, deltaT } from "@/components/lesson/notebook/qui2b/L15Calorimetria";
import L16, { checkHess, combine, equationText } from "@/components/lesson/notebook/qui2b/L16Hess";
import L17, { checkAmmonia, deltaH } from "@/components/lesson/notebook/qui2b/L17Enlaces";
import L18, { checkSpread, microstates } from "@/components/lesson/notebook/qui2b/L18Entropia";
import L19, { checkKiln, crossover, gibbs } from "@/components/lesson/notebook/qui2b/L19Gibbs";
import { notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";
import { getInteractiveLessonContext } from "@/content";

beforeEach(() => localStorage.clear());
afterEach(cleanup);
const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

const LESSONS = [
  ["qui2b-15", L15],
  ["qui2b-16", L16],
  ["qui2b-17", L17],
  ["qui2b-18", L18],
  ["qui2b-19", L19],
] as const;

const SLUGS = ["entalpia-calorimetria-q2b", "ley-hess-q2b", "entalpias-enlace-q2b", "entropia-q2b", "energia-gibbs-q2b"];

const press = (el: HTMLElement, key: string, times = 1) => {
  for (let k = 0; k < times; k += 1) fireEvent.keyDown(el, { key });
};
const control = (name: RegExp) => screen.getByRole("button", { name });
const check = () => {
  fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
  return screen.getByRole("status").getAttribute("data-correct");
};

describe("Química 2.º Bachillerato; 4 Termodinámica química", () => {
  it("las cinco lecciones están en el curso y abren su libreta", () => {
    SLUGS.forEach((slug, i) => {
      expect(notebookTopicForLesson(slug)).toBe(LESSONS[i][0]);
      const context = getInteractiveLessonContext(slug);
      expect(context?.course.slug).toBe("quimica-2-bachillerato");
      expect(context?.module.slug).toBe("termodinamica-quimica");
    });
  });

  it("cálculos del tema", () => {
    expect(deltaT(50)).toBeCloseTo(6.83, 2);
    expect(deltaT(30)).toBeLessThan(deltaT(50));
    expect(combine([1, 2, -1]).dh).toBe(-74.8);
    expect(equationText(combine([1, 2, -1]).net)).toBe("C + 2 H₂ → CH₄");
    expect(deltaH(3, 6)).toBe(-93);
    expect(microstates(3)).toBe(20);
    expect(microstates(6)).toBe(1);
    expect(crossover()).toBeCloseTo(1110, 0);
    expect(gibbs(1100)).toBeGreaterThan(0);
    expect(gibbs(1150)).toBeLessThan(0);
  });

  it("los retos del tema", () => {
    expect(checkMix(50).ok).toBe(true);
    expect(checkMix(70).message).toMatch(/hidróxido se acaba/);
    expect(checkHess([1, 2, -1]).ok).toBe(true);
    expect(checkHess([1, 0, 0]).message).toMatch(/sobra/);
    expect(checkAmmonia(3, 6).ok).toBe(true);
    expect(checkAmmonia(3, 4).message).toMatch(/no cuadran/);
    expect(checkAmmonia(2, 4).message).toMatch(/tres H/);
    expect(checkSpread(3).ok).toBe(true);
    expect(checkSpread(6).message).toMatch(/1 forma/);
    expect(checkKiln(1150).ok).toBe(true);
    expect(checkKiln(1100).message).toMatch(/Sube/);
    expect(checkKiln(1200).message).toMatch(/ahorrar/);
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
    run("qui2b-15", L15, () => press(control(/^HCl: /), "ArrowRight", 3));
    run("qui2b-16", L16, () => {
      press(control(/^× \(1\): /), "ArrowRight", 1);
      press(control(/^× \(2\): /), "ArrowRight", 2);
      press(control(/^× \(3\): /), "ArrowLeft", 1);
    });
    run("qui2b-17", L17, () => {
      press(control(/^H–H rotos: /), "ArrowRight", 2);
      press(control(/^N–H formados: /), "ArrowRight", 6);
    });
    run("qui2b-18", L18, () => press(control(/^izquierda: /), "ArrowLeft", 3));
    run("qui2b-19", L19, () => press(control(/^T: /), "ArrowRight", 17));
  });
});
