import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import L07, { checkNullField, fieldsAt } from "@/components/lesson/notebook/fis2b/L07Coulomb";
import L08, { checkFlux, enclosed, qText } from "@/components/lesson/notebook/fis2b/L08Gauss";
import L09, { checkZeroPotential, potentialAt } from "@/components/lesson/notebook/fis2b/L09PotencialElectrico";
import L10, { checkSpeed, finalSpeed } from "@/components/lesson/notebook/fis2b/L10Acelerar";
import L11, { checkGraze, deflection, hitAt } from "@/components/lesson/notebook/fis2b/L11Desviacion";
import { notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";
import { getInteractiveLessonContext } from "@/content";

beforeEach(() => localStorage.clear());
afterEach(cleanup);
const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

const LESSONS = [
  ["fis2b-07", L07],
  ["fis2b-08", L08],
  ["fis2b-09", L09],
  ["fis2b-10", L10],
  ["fis2b-11", L11],
] as const;

const SLUGS = [
  "ley-coulomb-campo-electrico-f2b",
  "lineas-flujo-gauss-f2b",
  "potencial-electrico-f2b",
  "trabajo-energia-cargas-f2b",
  "cargas-campos-uniformes-f2b",
];

const press = (el: HTMLElement, key: string, times = 1) => {
  for (let k = 0; k < times; k += 1) fireEvent.keyDown(el, { key });
};
const control = (name: RegExp) => screen.getByRole("button", { name });
const check = () => {
  fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
  return screen.getByRole("status").getAttribute("data-correct");
};

describe("Física 2.º Bachillerato; 2 Campo eléctrico", () => {
  it("las cinco lecciones están en el curso y abren su libreta", () => {
    SLUGS.forEach((slug, i) => {
      expect(notebookTopicForLesson(slug)).toBe(LESSONS[i][0]);
      const context = getInteractiveLessonContext(slug);
      expect(context?.course.slug).toBe("fisica-2-bachillerato");
      expect(context?.module.slug).toBe("campo-electrico");
    });
  });

  it("cálculos del tema", () => {
    expect(fieldsAt(20)).toEqual({ big: 0.01, small: 0.01 });
    expect(enclosed(1.5)).toBe(2);
    expect(enclosed(2.5)).toBe(-1);
    expect(enclosed(3.5)).toBe(0);
    expect(enclosed(5)).toBe(3);
    expect(qText(-1)).toBe("−q");
    expect(qText(3)).toBe("+3q");
    expect(potentialAt(10)).toBe(0);
    expect(finalSpeed(45)).toBe(4);
    expect(deflection(90)).toBe(1);
    expect(hitAt(90)).toBe(10);
    expect(hitAt(120)).toBeCloseTo(8.66, 2);
  });

  it("los retos del tema", () => {
    expect(checkNullField(20).ok).toBe(true);
    expect(checkNullField(10).message).toMatch(/acércate a \+q/);
    expect(checkNullField(26).message).toMatch(/acércate a \+4q/);
    expect(checkFlux(3.5).ok).toBe(true);
    expect(checkFlux(4).ok).toBe(true);
    expect(checkFlux(2.5).message).toMatch(/−q/);
    expect(checkZeroPotential(10).ok).toBe(true);
    expect(checkZeroPotential(4).message).toMatch(/positivo/);
    expect(checkZeroPotential(20).message).toMatch(/negativo/);
    expect(checkSpeed(45).ok).toBe(true);
    expect(checkSpeed(20).message).toMatch(/sube/);
    expect(checkSpeed(80).message).toMatch(/pasado/);
    expect(checkGraze(90).ok).toBe(true);
    expect(checkGraze(120).message).toMatch(/choca/);
    expect(checkGraze(40).message).toMatch(/sube la tensión/);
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

  it("los retos de campo, flujo y potencial se resuelven con el teclado", () => {
    openAt("fis2b-07", 2);
    render(<L07 />);
    press(control(/^posición: /), "ArrowRight", 9);
    expect(check()).toBe("true");
    cleanup();

    openAt("fis2b-08", 2);
    render(<L08 />);
    press(control(/^radio: /), "ArrowRight", 4);
    expect(check()).toBe("true");
    cleanup();

    openAt("fis2b-09", 2);
    render(<L09 />);
    press(control(/^posición: /), "ArrowRight", 4);
    expect(check()).toBe("true");
  });

  it("los retos de energía y desviación se resuelven con el teclado", () => {
    openAt("fis2b-10", 2);
    render(<L10 />);
    press(control(/^tensión: /), "ArrowRight", 9);
    expect(check()).toBe("true");
    cleanup();

    openAt("fis2b-11", 2);
    render(<L11 />);
    press(control(/^tensión: /), "ArrowRight", 9);
    expect(check()).toBe("true");
  });
});
