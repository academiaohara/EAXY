import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import L01, { checkBalance, fieldsAtP } from "@/components/lesson/notebook/fis2b/L01Superposicion";
import L02, { checkWork, fieldWork, potentialEnergy } from "@/components/lesson/notebook/fis2b/L02Potencial";
import L03, { checkSlope, fieldAt, potential } from "@/components/lesson/notebook/fis2b/L03CampoPotencial";
import L04, { checkGeo, hours } from "@/components/lesson/notebook/fis2b/L04MomentoAngular";
import L05, { checkTransfer, newRadius, orbitEnergy } from "@/components/lesson/notebook/fis2b/L05EnergiaOrbital";
import L06, { SCHWARZSCHILD, checkBlackHole, trapsLight } from "@/components/lesson/notebook/fis2b/L06Escape";
import { notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";
import { getInteractiveLessonContext } from "@/content";

beforeEach(() => localStorage.clear());
afterEach(cleanup);
const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

const LESSONS = [
  ["fis2b-01", L01],
  ["fis2b-02", L02],
  ["fis2b-03", L03],
  ["fis2b-04", L04],
  ["fis2b-05", L05],
  ["fis2b-06", L06],
] as const;

const SLUGS = [
  "campo-varias-masas-f2b",
  "potencial-energia-potencial-f2b",
  "relacion-campo-potencial-f2b",
  "momento-angular-kepler-f2b",
  "energia-satelites-cambio-orbita-f2b",
  "velocidad-escape-astrofisica-f2b",
];

const press = (el: HTMLElement, key: string, times = 1) => {
  for (let k = 0; k < times; k += 1) fireEvent.keyDown(el, { key });
};
const control = (name: RegExp) => screen.getByRole("button", { name });
const check = () => {
  fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
  return screen.getByRole("status").getAttribute("data-correct");
};

describe("Física 2.º Bachillerato; 1 Campo gravitatorio", () => {
  it("las seis lecciones están en el curso y abren su libreta", () => {
    SLUGS.forEach((slug, i) => {
      expect(notebookTopicForLesson(slug)).toBe(LESSONS[i][0]);
      const context = getInteractiveLessonContext(slug);
      expect(context?.course.slug).toBe("fisica-2-bachillerato");
      expect(context?.module.slug).toBe("campo-gravitatorio");
    });
  });

  it("cálculos del tema", () => {
    expect(fieldsAtP(5)).toEqual({ down: 0.64, up: 0.64 });
    expect(potentialEnergy(20000)).toBe(-2);
    expect(fieldWork(10000)).toBe(2);
    expect(fieldWork(40000)).toBe(-1);
    expect(potential(20000)).toBe(-20);
    expect(fieldAt(20000)).toBe(1);
    expect(fieldAt(10000)).toBe(4);
    expect(hours(42000)).toBeCloseTo(23.75, 2);
    expect(orbitEnergy(10000)).toBe(-20);
    expect(newRadius(10)).toBe(20000);
    expect(newRadius(20)).toBe(Infinity);
    expect(SCHWARZSCHILD).toBeCloseTo(2.964, 3);
    expect(trapsLight(2.75)).toBe(true);
    expect(trapsLight(3)).toBe(false);
  });

  it("los retos del tema", () => {
    expect(checkBalance(5).ok).toBe(true);
    expect(checkBalance(3).message).toMatch(/aléjala/);
    expect(checkBalance(8).message).toMatch(/acércala/);
    expect(checkWork(10000).ok).toBe(true);
    expect(checkWork(20000).message).toMatch(/trabajo nulo/);
    expect(checkWork(30000).message).toMatch(/negativo/);
    expect(checkWork(14000).message).toMatch(/acércala más/);
    expect(checkWork(8000).message).toMatch(/demasiado/);
    expect(checkSlope(20000).ok).toBe(true);
    expect(checkSlope(10000).message).toMatch(/aléjate/);
    expect(checkSlope(30000).message).toMatch(/acércate/);
    expect(checkGeo(42000).ok).toBe(true);
    expect(checkGeo(40000).message).toMatch(/súbelo/);
    expect(checkGeo(44000).message).toMatch(/bájalo/);
    expect(checkTransfer(10).ok).toBe(true);
    expect(checkTransfer(5).message).toMatch(/aporta más/);
    expect(checkTransfer(15).message).toMatch(/te has pasado/);
    expect(checkTransfer(20).message).toMatch(/escapa/);
    expect(checkBlackHole(2.75).ok).toBe(true);
    expect(checkBlackHole(2).message).toMatch(/de más/);
    expect(checkBlackHole(5).message).toMatch(/Comprímelo más/);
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

  it("los retos de campo y potencial se resuelven con el teclado", () => {
    openAt("fis2b-01", 2);
    render(<L01 />);
    press(control(/^distancia a P: /), "ArrowRight", 6);
    expect(check()).toBe("true");
    cleanup();

    openAt("fis2b-02", 2);
    render(<L02 />);
    press(control(/^distancia de B: /), "ArrowLeft", 5);
    expect(check()).toBe("true");
    cleanup();

    openAt("fis2b-03", 2);
    render(<L03 />);
    press(control(/^distancia al centro: /), "ArrowRight", 6);
    expect(check()).toBe("true");
  });

  it("los retos de órbitas y escape se resuelven con el teclado", () => {
    openAt("fis2b-04", 2);
    render(<L04 />);
    press(control(/^radio de la órbita: /), "ArrowRight", 16);
    expect(check()).toBe("true");
    cleanup();

    openAt("fis2b-05", 2);
    render(<L05 />);
    press(control(/^energía aportada: /), "ArrowRight", 4);
    expect(check()).toBe("true");
    cleanup();

    openAt("fis2b-06", 2);
    render(<L06 />);
    press(control(/^radio: /), "ArrowLeft", 29);
    expect(check()).toBe("true");
  });
});
