import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import L01, { checkSeries, lineNm, seriesRange } from "@/components/lesson/notebook/qui2b/L01Series";
import L02, { checkOrbital, radialNodes } from "@/components/lesson/notebook/qui2b/L02Orbitales";
import L03, { checkOxygen } from "@/components/lesson/notebook/qui2b/L03PauliHund";
import L04, { checkIon, configOf } from "@/components/lesson/notebook/qui2b/L04Iones";
import { notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";
import { getInteractiveLessonContext } from "@/content";

beforeEach(() => localStorage.clear());
afterEach(cleanup);
const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

const LESSONS = [
  ["qui2b-01", L01],
  ["qui2b-02", L02],
  ["qui2b-03", L03],
  ["qui2b-04", L04],
] as const;

const SLUGS = ["espectros-series-q2b", "numeros-cuanticos-orbitales-q2b", "pauli-hund-aufbau-q2b", "configuracion-iones-q2b"];

const press = (el: HTMLElement, key: string, times = 1) => {
  for (let k = 0; k < times; k += 1) fireEvent.keyDown(el, { key });
};
const control = (name: RegExp) => screen.getByRole("button", { name });
const check = () => {
  fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
  return screen.getByRole("status").getAttribute("data-correct");
};

describe("Química 2.º Bachillerato; 1 Estructura atómica", () => {
  it("las cuatro lecciones están en el curso y abren su libreta", () => {
    SLUGS.forEach((slug, i) => {
      expect(notebookTopicForLesson(slug)).toBe(LESSONS[i][0]);
      const context = getInteractiveLessonContext(slug);
      expect(context?.course.slug).toBe("quimica-2-bachillerato");
      expect(context?.module.slug).toBe("estructura-atomica");
    });
  });

  it("cálculos del tema", () => {
    expect(lineNm(2, 3)).toBeCloseTo(656.3, 0);
    expect(seriesRange(3).first).toBeCloseTo(1875, -1);
    expect(seriesRange(3).limit).toBeCloseTo(820, -1);
    expect(radialNodes(3, 0)).toBe(2);
    expect(configOf(0, 5)).toBe("[Ar] 3d⁵");
  });

  it("los retos del tema", () => {
    expect(checkSeries(3).ok).toBe(true);
    expect(checkSeries(2).message).toMatch(/se sale/);
    expect(checkSeries(4).message).toMatch(/más allá/);
    expect(checkOrbital(4, 1).ok).toBe(true);
    expect(checkOrbital(2, 2).message).toMatch(/no existe/);
    expect(checkOrbital(3, 1).message).toMatch(/1 nodo radial/);
    expect(checkOxygen([3, 1, 1]).ok).toBe(true);
    expect(checkOxygen([3, 3, 0]).message).toMatch(/Hund/);
    expect(checkOxygen([3, 1, 2]).message).toMatch(/mismo espín/);
    expect(checkIon(0, 5).ok).toBe(true);
    expect(checkIon(2, 3).message).toMatch(/4s/);
    expect(checkIon(0, 6).message).toMatch(/Fe²⁺/);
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
    openAt("qui2b-01", 2);
    render(<L01 />);
    press(control(/^nivel final: /), "ArrowRight", 2);
    expect(check()).toBe("true");
    cleanup();

    openAt("qui2b-02", 2);
    render(<L02 />);
    press(control(/^n: /), "ArrowRight", 3);
    press(control(/^l: /), "ArrowRight", 1);
    expect(check()).toBe("true");
    cleanup();

    openAt("qui2b-03", 2);
    render(<L03 />);
    press(control(/^2p, caja 1:/), "Enter", 3);
    press(control(/^2p, caja 2:/), "Enter", 1);
    press(control(/^2p, caja 3:/), "Enter", 1);
    expect(check()).toBe("true");
    cleanup();

    openAt("qui2b-04", 2);
    render(<L04 />);
    press(control(/^quitar del 4s: /), "Enter", 2);
    press(control(/^quitar del 3d: /), "Enter", 1);
    expect(check()).toBe("true");
  });
});
