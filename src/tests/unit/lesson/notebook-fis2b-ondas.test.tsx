import type React from "react";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import L22, { checkMAS, elongation } from "@/components/lesson/notebook/fis2b/L22MAS";
import L23, { checkSpring, energy, omega } from "@/components/lesson/notebook/fis2b/L23Oscilador";
import L24, { checkPendulum, pendulumPeriod } from "@/components/lesson/notebook/fis2b/L24Pendulo";
import L25, { checkWave, waveSpeed } from "@/components/lesson/notebook/fis2b/L25EcuacionOnda";
import L26, { checkMinimum, pathDiff, resultant } from "@/components/lesson/notebook/fis2b/L26Interferencia";
import L27, { checkHarmonic, harmonic } from "@/components/lesson/notebook/fis2b/L27Estacionarias";
import { notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";
import { getInteractiveLessonContext } from "@/content";

beforeEach(() => localStorage.clear());
afterEach(cleanup);
const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

const LESSONS = [
  ["fis2b-22", L22],
  ["fis2b-23", L23],
  ["fis2b-24", L24],
  ["fis2b-25", L25],
  ["fis2b-26", L26],
  ["fis2b-27", L27],
] as const;

const SLUGS = [
  "movimiento-armonico-simple-f2b",
  "energia-oscilador-f2b",
  "pendulo-simple-f2b",
  "ecuacion-onda-f2b",
  "interferencia-difraccion-f2b",
  "ondas-estacionarias-f2b",
];

const press = (el: HTMLElement, key: string, times = 1) => {
  for (let k = 0; k < times; k += 1) fireEvent.keyDown(el, { key });
};
const control = (name: RegExp) => screen.getByRole("button", { name });
const check = () => {
  fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
  return screen.getByRole("status").getAttribute("data-correct");
};

describe("Física 2.º Bachillerato; 5 Movimiento ondulatorio", () => {
  it("las seis lecciones están en el curso y abren su libreta", () => {
    SLUGS.forEach((slug, i) => {
      expect(notebookTopicForLesson(slug)).toBe(LESSONS[i][0]);
      const context = getInteractiveLessonContext(slug);
      expect(context?.course.slug).toBe("fisica-2-bachillerato");
      expect(context?.module.slug).toBe("movimiento-ondulatorio");
    });
  });

  it("cálculos del tema", () => {
    expect(elongation(4, 0.5, 90, 0)).toBeCloseTo(4, 9);
    expect(elongation(4, 0.5, 90, 1)).toBeCloseTo(-4, 9);
    expect(omega(200)).toBe(10);
    expect(energy(200)).toBe(1);
    expect(pendulumPeriod(1)).toBeCloseTo(2.007, 3);
    expect(waveSpeed(40)).toBe(2);
    expect(waveSpeed(70)).toBe(3.5);
    expect(pathDiff(9)).toBe(2);
    expect(resultant(9)).toBe(0);
    expect(resultant(10)).toBe(2);
    expect(harmonic(60)).toBe(3);
    expect(harmonic(30)).toBe(0);
  });

  it("los retos del tema", () => {
    expect(checkMAS(4, 0.5, 90).ok).toBe(true);
    expect(checkMAS(3, 0.5, 90).message).toMatch(/amplitud/);
    expect(checkMAS(4, 1, 90).message).toMatch(/período/);
    expect(checkMAS(4, 0.5, 0).message).toMatch(/extremo/);
    expect(checkSpring(200).ok).toBe(true);
    expect(checkSpring(100).message).toMatch(/blando/);
    expect(checkSpring(300).message).toMatch(/duro/);
    expect(checkPendulum(1).ok).toBe(true);
    expect(checkPendulum(0.75).message).toMatch(/alarga/);
    expect(checkPendulum(1.25).message).toMatch(/acórtalo/);
    expect(checkWave(40, 1).ok).toBe(true);
    expect(checkWave(40, -1).message).toMatch(/izquierda/);
    expect(checkWave(20, 1).message).toMatch(/alarga/);
    expect(checkMinimum(9).ok).toBe(true);
    expect(checkMinimum(11).ok).toBe(true);
    expect(checkMinimum(7).message).toMatch(/otro orden/);
    expect(checkMinimum(10).message).toMatch(/máximo/);
    expect(checkMinimum(8).message).toMatch(/máximo/);
    expect(checkHarmonic(60).ok).toBe(true);
    expect(checkHarmonic(40).message).toMatch(/armónico 2/);
    expect(checkHarmonic(50).message).toMatch(/no hay resonancia/);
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

  it("MAS: amplitud, frecuencia y fase", () => {
    openAt("fis2b-22", 2);
    render(<L22 />);
    press(control(/^amplitud: /), "ArrowRight", 3);
    press(control(/^frecuencia: /), "ArrowRight", 1);
    expect(check()).toBe("false");
    press(control(/^fase inicial: /), "ArrowRight", 2);
    expect(check()).toBe("true");
  });

  it("onda: longitud de onda y signo", () => {
    openAt("fis2b-25", 2);
    render(<L25 />);
    press(control(/^λ: /), "ArrowRight", 3);
    expect(check()).toBe("false");
    press(control(/^signo: /), "Enter");
    expect(control(/^signo: /)).toHaveAccessibleName("signo: menos");
    expect(check()).toBe("true");
  });

  it("los retos de una escala se resuelven con el teclado", () => {
    const solves: [string, () => React.ReactElement, RegExp, number][] = [
      ["fis2b-23", L23, /^constante k: /, 3],
      ["fis2b-24", L24, /^longitud: /, 3],
      ["fis2b-26", L26, /^P a: /, 7],
      ["fis2b-27", L27, /^frecuencia: /, 5],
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
