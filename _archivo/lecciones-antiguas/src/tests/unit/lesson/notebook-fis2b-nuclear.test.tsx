import type React from "react";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import L47, { checkStable } from "@/components/lesson/notebook/fis2b/L47Nucleo";
import L48, { apply, checkChain, nuclide } from "@/components/lesson/notebook/fis2b/L48Radiactividad";
import L49, { checkAge, remaining } from "@/components/lesson/notebook/fis2b/L49Desintegracion";
import L50, { checkFission, rightA, rightZ } from "@/components/lesson/notebook/fis2b/L50FisionFusion";
import L51, { charge, checkHadrons, quarks } from "@/components/lesson/notebook/fis2b/L51ModeloEstandar";
import L52, { checkDose, doseRate } from "@/components/lesson/notebook/fis2b/L52Proteccion";
import { notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";
import { getInteractiveLessonContext } from "@/content";

beforeEach(() => localStorage.clear());
afterEach(cleanup);
const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

const LESSONS = [
  ["fis2b-47", L47],
  ["fis2b-48", L48],
  ["fis2b-49", L49],
  ["fis2b-50", L50],
  ["fis2b-51", L51],
  ["fis2b-52", L52],
] as const;

const SLUGS = ["nucleo-energia-enlace-f2b", "radiactividad-f2b", "ley-desintegracion-f2b", "fision-fusion-f2b", "modelo-estandar-f2b", "aplicaciones-proteccion-radiologica-f2b"];

const press = (el: HTMLElement, key: string, times = 1) => {
  for (let k = 0; k < times; k += 1) fireEvent.keyDown(el, { key });
};
const control = (name: RegExp) => screen.getByRole("button", { name });
const check = () => {
  fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
  return screen.getByRole("status").getAttribute("data-correct");
};

describe("Física 2.º Bachillerato; 10 Física nuclear y de partículas", () => {
  it("las seis lecciones están en el curso y abren su libreta", () => {
    SLUGS.forEach((slug, i) => {
      expect(notebookTopicForLesson(slug)).toBe(LESSONS[i][0]);
      const context = getInteractiveLessonContext(slug);
      expect(context?.course.slug).toBe("fisica-2-bachillerato");
      expect(context?.module.slug).toBe("fisica-nuclear-particulas");
    });
  });

  it("cálculos del tema", () => {
    expect(apply(["a", "a", "b", "b", "a"])).toEqual({ z: 82, n: 126 });
    expect(nuclide(86, 134)).toBe("²²⁰Rn");
    expect(remaining(11460)).toBe(0.25);
    expect(rightA(92)).toBe(236);
    expect(rightZ(36)).toBe(92);
    expect(quarks(2)).toBe("uud");
    expect(charge(1)).toBe(0);
    expect(doseRate(2, 3)).toBe(2.5);
    expect(doseRate(1, 0)).toBe(80);
  });

  it("los retos del tema", () => {
    expect(checkStable(5).ok).toBe(true);
    expect(checkStable(1).message).toMatch(/fusionándose/);
    expect(checkStable(8).message).toMatch(/fisionándose/);
    expect(checkChain(["a", "a", "b", "b", "a"]).ok).toBe(true);
    expect(checkChain(["a", "b", "a", "b", "a"]).ok).toBe(true);
    expect(checkChain([]).message).toMatch(/Aún no/);
    expect(checkChain(["a", "a", "a"]).message).toMatch(/β⁻/);
    expect(checkAge(11460).ok).toBe(true);
    expect(checkAge(5730).message).toMatch(/más antigua/);
    expect(checkAge(14325).message).toMatch(/más joven/);
    expect(checkFission(92, 36).ok).toBe(true);
    expect(checkFission(92, 35).message).toMatch(/Z suma 91/);
    expect(checkHadrons(2, 1).ok).toBe(true);
    expect(checkHadrons(1, 1).message).toMatch(/protón/);
    expect(checkDose(2, 3).ok).toBe(true);
    expect(checkDose(4, 1).ok).toBe(true);
    expect(checkDose(2, 2).message).toMatch(/más plomo/);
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
    const solves: [string, () => React.ReactElement, [RegExp, string, number][]][] = [
      ["fis2b-47", L47, [[/^núcleo: /, "Enter", 5]]],
      ["fis2b-48", L48, [[/^emitir: α/, "Enter", 2], [/^emitir: β⁻/, "Enter", 2], [/^emitir: α/, "Enter", 1]]],
      ["fis2b-49", L49, [[/^edad: /, "ArrowRight", 4]]],
      ["fis2b-50", L50, [[/^A: /, "ArrowRight", 12], [/^Z: /, "ArrowRight", 6]]],
      ["fis2b-51", L51, [[/^u en el protón: /, "ArrowRight", 2], [/^u en el neutrón: /, "ArrowRight", 1]]],
      ["fis2b-52", L52, [[/^distancia: /, "ArrowRight", 2], [/^plomo: /, "ArrowRight", 3]]],
    ];
    for (const [id, Lesson, moves] of solves) {
      openAt(id, 2);
      render(<Lesson />);
      for (const [name, key, times] of moves) press(control(name), key, times);
      expect(check()).toBe("true");
      cleanup();
      localStorage.clear();
    }
  });
});
