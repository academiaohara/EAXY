import type React from "react";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import L39, { checkChiral } from "@/components/lesson/notebook/qui2b/L39Isomeria";
import L40, { checkReactions } from "@/components/lesson/notebook/qui2b/L40Reacciones";
import L41, { chainMass, checkPolymer, grams } from "@/components/lesson/notebook/qui2b/L41Polimeros";
import { notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";
import { getInteractiveLessonContext } from "@/content";

beforeEach(() => localStorage.clear());
afterEach(cleanup);
const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

const LESSONS = [
  ["qui2b-39", L39],
  ["qui2b-40", L40],
  ["qui2b-41", L41],
] as const;

const SLUGS = ["isomeria-espacial-q2b", "reacciones-organicas-q2b", "polimeros-q2b"];

const press = (el: HTMLElement, key: string, times = 1) => {
  for (let k = 0; k < times; k += 1) fireEvent.keyDown(el, { key });
};
const control = (name: RegExp) => screen.getByRole("button", { name });
const check = () => {
  fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
  return screen.getByRole("status").getAttribute("data-correct");
};

describe("Química 2.º Bachillerato; 9 Química orgánica", () => {
  it("las tres lecciones están en el curso y abren su libreta", () => {
    SLUGS.forEach((slug, i) => {
      expect(notebookTopicForLesson(slug)).toBe(LESSONS[i][0]);
      const context = getInteractiveLessonContext(slug);
      expect(context?.course.slug).toBe("quimica-2-bachillerato");
      expect(context?.module.slug).toBe("quimica-organica");
    });
  });

  it("cálculos y retos del tema", () => {
    expect(checkChiral([false, true, true, false, false]).ok).toBe(true);
    expect(checkChiral([false, true, false, false, false]).message).toMatch(/C3/);
    expect(checkChiral([false, true, true, true, false]).message).toMatch(/C4 no es quiral/);
    expect(checkReactions([0, 1, 2, 3, 0]).ok).toBe(true);
    expect(checkReactions([0, 1, 2, 3, 1]).message).toMatch(/bromoetano/);
    expect(chainMass(1, 1000)).toBe(62500);
    expect(grams(62500)).toBe("62 500");
    expect(checkPolymer(1, 1000).ok).toBe(true);
    expect(checkPolymer(0, 1000).message).toMatch(/polietileno/);
    expect(checkPolymer(1, 800).message).toMatch(/50 000/);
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
    run("qui2b-39", L39, () => {
      press(control(/^C2: /), "Enter");
      press(control(/^C3: /), "Enter");
    });
    run("qui2b-40", L40, () => {
      press(control(/^eteno \+ Br₂: /), "Enter", 1);
      press(control(/^etanol caliente: /), "Enter", 2);
      press(control(/^ácido \+ alcohol: /), "Enter", 3);
    });
    run("qui2b-41", L41, () => {
      press(control(/^monómero: /), "Enter", 1);
      press(control(/^unidades: /), "ArrowRight", 5);
    });
  });
});
