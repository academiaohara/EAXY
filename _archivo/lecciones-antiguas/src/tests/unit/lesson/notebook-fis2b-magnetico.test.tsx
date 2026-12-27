import type React from "react";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import L12, { checkSlit, radius } from "@/components/lesson/notebook/fis2b/L12Lorentz";
import L13, { checkSelector, forceRatio } from "@/components/lesson/notebook/fis2b/L13Selector";
import L14, { checkLevitate, magneticForce } from "@/components/lesson/notebook/fis2b/L14Conductor";
import L15, { checkCancel, fieldsAtP, wireField } from "@/components/lesson/notebook/fis2b/L15CampoHilo";
import L16, { checkForce, forcePerMetre } from "@/components/lesson/notebook/fis2b/L16FuerzaCorrientes";
import { notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";
import { getInteractiveLessonContext } from "@/content";

beforeEach(() => localStorage.clear());
afterEach(cleanup);
const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

const LESSONS = [
  ["fis2b-12", L12],
  ["fis2b-13", L13],
  ["fis2b-14", L14],
  ["fis2b-15", L15],
  ["fis2b-16", L16],
] as const;

const SLUGS = [
  "fuerza-lorentz-espectrometro-f2b",
  "selector-velocidades-ciclotron-f2b",
  "fuerza-sobre-conductor-f2b",
  "campo-hilo-espira-solenoide-f2b",
  "fuerza-entre-corrientes-f2b",
];

const press = (el: HTMLElement, key: string, times = 1) => {
  for (let k = 0; k < times; k += 1) fireEvent.keyDown(el, { key });
};
const control = (name: RegExp) => screen.getByRole("button", { name });
const check = () => {
  fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
  return screen.getByRole("status").getAttribute("data-correct");
};

describe("Física 2.º Bachillerato; 3 Campo magnético", () => {
  it("las cinco lecciones están en el curso y abren su libreta", () => {
    SLUGS.forEach((slug, i) => {
      expect(notebookTopicForLesson(slug)).toBe(LESSONS[i][0]);
      const context = getInteractiveLessonContext(slug);
      expect(context?.course.slug).toBe("fisica-2-bachillerato");
      expect(context?.module.slug).toBe("campo-magnetico");
    });
  });

  it("cálculos del tema", () => {
    expect(radius(250)).toBe(5);
    expect(radius(50)).toBe(25);
    expect(forceRatio(200)).toBe(1);
    expect(magneticForce(2)).toBe(0.2);
    expect(wireField(6, 0.1)).toBe(12);
    expect(fieldsAtP(12)).toEqual({ b1: 12, b2: 12 });
    expect(forcePerMetre(20)).toBe(1);
    expect(forcePerMetre(5)).toBe(4);
  });

  it("los retos del tema", () => {
    expect(checkSlit(250).ok).toBe(true);
    expect(checkSlit(150).message).toMatch(/sube B/);
    expect(checkSlit(150).message).toMatch(/unos 16,67/);
    expect(checkSlit(500).message).toMatch(/baja B/);
    expect(checkSelector(200).ok).toBe(true);
    expect(checkSelector(100).message).toMatch(/abajo/);
    expect(checkSelector(300).message).toMatch(/arriba/);
    expect(checkLevitate(2).ok).toBe(true);
    expect(checkLevitate(1).message).toMatch(/sube la corriente/);
    expect(checkLevitate(3).message).toMatch(/Baja la corriente/);
    expect(checkCancel(12).ok).toBe(true);
    expect(checkCancel(8).message).toMatch(/sube/);
    expect(checkCancel(16).message).toMatch(/baja/);
    expect(checkForce(20).ok).toBe(true);
    expect(checkForce(10).message).toMatch(/sepáralos/);
    expect(checkForce(30).message).toMatch(/unos 0,67/);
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
    const solves: [string, () => React.ReactElement, RegExp, number][] = [
      ["fis2b-12", L12, /^campo: /, 4],
      ["fis2b-13", L13, /^campo: /, 3],
      ["fis2b-14", L14, /^corriente: /, 8],
      ["fis2b-15", L15, /^corriente del hilo 2: /, 6],
      ["fis2b-16", L16, /^separación: /, 3],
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
