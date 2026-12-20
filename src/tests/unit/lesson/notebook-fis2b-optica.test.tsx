import type React from "react";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import L32, { checkSpectrum, frequency14 } from "@/components/lesson/notebook/fis2b/L32Espectro";
import L33, { checkCoin, criticalAngle, landing, refracted } from "@/components/lesson/notebook/fis2b/L33Refraccion";
import L34, { checkYoung, fringeSpacing } from "@/components/lesson/notebook/fis2b/L34Young";
import L35, { checkMirror, mirrorImage } from "@/components/lesson/notebook/fis2b/L35Espejos";
import L36, { checkProjector, lensImage } from "@/components/lesson/notebook/fis2b/L36Lentes";
import L37, { checkGlasses, defocus } from "@/components/lesson/notebook/fis2b/L37Ojo";
import { notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";
import { getInteractiveLessonContext } from "@/content";

beforeEach(() => localStorage.clear());
afterEach(cleanup);
const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

const LESSONS = [
  ["fis2b-32", L32],
  ["fis2b-33", L33],
  ["fis2b-34", L34],
  ["fis2b-35", L35],
  ["fis2b-36", L36],
  ["fis2b-37", L37],
] as const;

const SLUGS = [
  "naturaleza-luz-espectro-f2b",
  "reflexion-refraccion-f2b",
  "dispersion-interferencia-polarizacion-f2b",
  "espejos-esfericos-f2b",
  "lentes-delgadas-f2b",
  "ojo-instrumentos-opticos-f2b",
];

const press = (el: HTMLElement, key: string, times = 1) => {
  for (let k = 0; k < times; k += 1) fireEvent.keyDown(el, { key });
};
const control = (name: RegExp) => screen.getByRole("button", { name });
const check = () => {
  fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
  return screen.getByRole("status").getAttribute("data-correct");
};

describe("Física 2.º Bachillerato; 7 Óptica", () => {
  it("las seis lecciones están en el curso y abren su libreta", () => {
    SLUGS.forEach((slug, i) => {
      expect(notebookTopicForLesson(slug)).toBe(LESSONS[i][0]);
      const context = getInteractiveLessonContext(slug);
      expect(context?.course.slug).toBe("fisica-2-bachillerato");
      expect(context?.module.slug).toBe("optica");
    });
  });

  it("cálculos del tema", () => {
    expect(frequency14(600)).toBe(5);
    expect(frequency14(400)).toBe(7.5);
    expect(refracted(60)).toBeCloseTo(40.63, 2);
    expect(landing(60)).toBeCloseTo(0.858, 3);
    expect(criticalAngle(1.33, 1)).toBeCloseTo(48.75, 2);
    expect(fringeSpacing(400)).toBe(3);
    expect(fringeSpacing(100)).toBe(12);
    expect(mirrorImage(15)).toEqual({ sp: -30, a: -2, real: true });
    expect(mirrorImage(5)).toEqual({ sp: 10, a: 2, real: false });
    expect(mirrorImage(10)).toBeNull();
    expect(lensImage(12)).toEqual({ sp: 60, a: -5 });
    expect(lensImage(20)).toEqual({ sp: 20, a: -1 });
    expect(defocus(-2)).toBe(0);
  });

  it("los retos del tema", () => {
    expect(checkSpectrum(600).ok).toBe(true);
    expect(checkSpectrum(400).message).toMatch(/alarga λ/);
    expect(checkSpectrum(750).message).toMatch(/acorta λ/);
    expect(checkCoin(60).ok).toBe(true);
    expect(checkCoin(55).message).toMatch(/inclina más/);
    expect(checkCoin(65).message).toMatch(/más vertical/);
    expect(checkYoung(400).ok).toBe(true);
    expect(checkYoung(300).message).toMatch(/separa más/);
    expect(checkYoung(500).message).toMatch(/acerca las rendijas/);
    expect(checkMirror(15).ok).toBe(true);
    expect(checkMirror(5).message).toMatch(/virtual/);
    expect(checkMirror(10).message).toMatch(/infinito/);
    expect(checkMirror(20).message).toMatch(/acerca el objeto/);
    expect(checkProjector(12).ok).toBe(true);
    expect(checkProjector(15).message).toMatch(/acerca la diapositiva/);
    expect(checkProjector(11).message).toMatch(/aleja la diapositiva/);
    expect(checkProjector(10).message).toMatch(/infinito/);
    expect(checkGlasses(-2).ok).toBe(true);
    expect(checkGlasses(-1).message).toMatch(/más divergente/);
    expect(checkGlasses(-3).message).toMatch(/te has pasado/);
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
    const solves: [string, () => React.ReactElement, RegExp, string, number][] = [
      ["fis2b-32", L32, /^λ: /, "ArrowRight", 8],
      ["fis2b-33", L33, /^ángulo: /, "ArrowRight", 12],
      ["fis2b-34", L34, /^separación d: /, "ArrowRight", 3],
      ["fis2b-35", L35, /^distancia: /, "ArrowLeft", 5],
      ["fis2b-36", L36, /^diapositiva: /, "ArrowLeft", 8],
      ["fis2b-37", L37, /^potencia: /, "ArrowLeft", 4],
    ];
    for (const [id, Lesson, name, key, times] of solves) {
      openAt(id, 2);
      render(<Lesson />);
      press(control(name), key, times);
      expect(check()).toBe("true");
      cleanup();
      localStorage.clear();
    }
  });
});
