import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import L05, { checkZef, radiusPm, zef } from "@/components/lesson/notebook/qui2b/L05CargaEfectiva";
import L06, { checkJump, jumpAt } from "@/components/lesson/notebook/qui2b/L06Ionizacion";
import L07, { checkAffinity } from "@/components/lesson/notebook/qui2b/L07Afinidad";
import L08, { checkMetal, kindOf } from "@/components/lesson/notebook/qui2b/L08Metalico";
import { notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";
import { getInteractiveLessonContext } from "@/content";

beforeEach(() => localStorage.clear());
afterEach(cleanup);
const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

const LESSONS = [
  ["qui2b-05", L05],
  ["qui2b-06", L06],
  ["qui2b-07", L07],
  ["qui2b-08", L08],
] as const;

const SLUGS = ["carga-efectiva-radio-q2b", "energias-ionizacion-q2b", "afinidad-electronegatividad-q2b", "caracter-metalico-q2b"];

const press = (el: HTMLElement, key: string, times = 1) => {
  for (let k = 0; k < times; k += 1) fireEvent.keyDown(el, { key });
};
const control = (name: RegExp) => screen.getByRole("button", { name });
const check = () => {
  fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
  return screen.getByRole("status").getAttribute("data-correct");
};

describe("Química 2.º Bachillerato; 2 Sistema periódico", () => {
  it("las cuatro lecciones están en el curso y abren su libreta", () => {
    SLUGS.forEach((slug, i) => {
      expect(notebookTopicForLesson(slug)).toBe(LESSONS[i][0]);
      const context = getInteractiveLessonContext(slug);
      expect(context?.course.slug).toBe("quimica-2-bachillerato");
      expect(context?.module.slug).toBe("sistema-periodico");
    });
  });

  it("cálculos del tema", () => {
    expect(zef(11)).toBe(2.2);
    expect(zef(15)).toBe(4.8);
    expect(radiusPm(11)).toBeGreaterThan(radiusPm(18));
    expect(jumpAt(3)).toBeGreaterThan(4);
    expect(jumpAt(1)).toBeLessThan(4);
    expect(kindOf(3, 3)).toBe("M");
    expect(kindOf(2, 3)).toBe("S");
  });

  it("los retos del tema", () => {
    expect(checkZef(15).ok).toBe(true);
    expect(checkZef(14).message).toMatch(/Avanza/);
    expect(checkZef(16).message).toMatch(/no es el primero/);
    expect(checkJump(3).ok).toBe(true);
    expect(checkJump(2).message).toMatch(/salto grande/);
    expect(checkAffinity(4).ok).toBe(true);
    expect(checkAffinity(1).message).toMatch(/metal/);
    expect(checkAffinity(6).message).toMatch(/328/);
    expect(checkMetal(3, 3).ok).toBe(true);
    expect(checkMetal(2, 3).message).toMatch(/Sigue bajando/);
    expect(checkMetal(3, 2).message).toMatch(/grupo 13/);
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
    openAt("qui2b-05", 2);
    render(<L05 />);
    press(control(/^Z: /), "ArrowRight", 4);
    expect(check()).toBe("true");
    cleanup();

    openAt("qui2b-06", 2);
    render(<L06 />);
    press(control(/^corte: /), "ArrowRight", 2);
    expect(check()).toBe("true");
    cleanup();

    openAt("qui2b-07", 2);
    render(<L07 />);
    press(control(/^elemento: /), "Enter", 4);
    expect(check()).toBe("true");
    cleanup();

    openAt("qui2b-08", 2);
    render(<L08 />);
    press(control(/^Sn, periodo 5/), "Enter");
    expect(check()).toBe("true");
  });
});
