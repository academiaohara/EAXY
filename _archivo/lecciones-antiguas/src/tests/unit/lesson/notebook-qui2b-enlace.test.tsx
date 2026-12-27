import type React from "react";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import L09, { checkCycle, latticeEnergy } from "@/components/lesson/notebook/qui2b/L09BornHaber";
import L10, { checkClF3, shapeOf } from "@/components/lesson/notebook/qui2b/L10Rpecv";
import L11, { checkApolar, dipole } from "@/components/lesson/notebook/qui2b/L11Polaridad";
import L12, { checkEthyne, piFree, sigma } from "@/components/lesson/notebook/qui2b/L12Hibridacion";
import L13, { checkAlcohol, solText } from "@/components/lesson/notebook/qui2b/L13Intermoleculares";
import L14, { checkBrittle, likeFacing } from "@/components/lesson/notebook/qui2b/L14Metalico";
import { notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";
import { getInteractiveLessonContext } from "@/content";

beforeEach(() => localStorage.clear());
afterEach(cleanup);
const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

const LESSONS = [
  ["qui2b-09", L09],
  ["qui2b-10", L10],
  ["qui2b-11", L11],
  ["qui2b-12", L12],
  ["qui2b-13", L13],
  ["qui2b-14", L14],
] as const;

const SLUGS = ["born-haber-q2b", "rpecv-q2b", "polaridad-moleculas-q2b", "hibridacion-q2b", "fuerzas-intermoleculares-q2b", "enlace-metalico-q2b"];

const press = (el: HTMLElement, key: string, times = 1) => {
  for (let k = 0; k < times; k += 1) fireEvent.keyDown(el, { key });
};
const control = (name: RegExp) => screen.getByRole("button", { name });
const check = () => {
  fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
  return screen.getByRole("status").getAttribute("data-correct");
};

describe("Química 2.º Bachillerato; 3 Enlace químico", () => {
  it("las seis lecciones están en el curso y abren su libreta", () => {
    SLUGS.forEach((slug, i) => {
      expect(notebookTopicForLesson(slug)).toBe(LESSONS[i][0]);
      const context = getInteractiveLessonContext(slug);
      expect(context?.course.slug).toBe("quimica-2-bachillerato");
      expect(context?.module.slug).toBe("enlace-quimico");
    });
  });

  it("cálculos del tema", () => {
    expect(latticeEnergy()).toBe(-785);
    expect(shapeOf(3, 2)).toBe("forma de T");
    expect(shapeOf(3, 1)).toBe("pirámide trigonal");
    expect(dipole([true, false, false, true]).m).toBe(0);
    expect(dipole([true, false, true, false]).m).toBeCloseTo(1, 6);
    expect(sigma(2)).toBe(3);
    expect(piFree(1)).toBe(2);
    expect(solText(3)).toBe("miscible");
    expect(likeFacing(1)).toBe(true);
  });

  it("los retos del tema", () => {
    expect(checkCycle(-785).ok).toBe(true);
    expect(checkCycle(-780).message).toMatch(/más energía/);
    expect(checkCycle(-790).message).toMatch(/pasado/);
    expect(checkClF3(3, 2).ok).toBe(true);
    expect(checkClF3(4, 1).message).toMatch(/3 pares enlazantes/);
    expect(checkClF3(3, 1).message).toMatch(/4 electrones/);
    expect(checkApolar([true, false, false, true]).ok).toBe(true);
    expect(checkApolar([true, true, false, false]).message).toMatch(/polar/);
    expect(checkApolar([true, false, false, false]).message).toMatch(/dos/);
    expect(checkEthyne(1).ok).toBe(true);
    expect(checkEthyne(2).message).toMatch(/eteno/);
    expect(checkAlcohol(3).ok).toBe(true);
    expect(checkAlcohol(2).message).toMatch(/más largos/);
    expect(checkAlcohol(4).message).toMatch(/7,7/);
    expect(checkBrittle(1).ok).toBe(true);
    expect(checkBrittle(2).message).toMatch(/más pequeño/);
    expect(checkBrittle(3).message).toMatch(/mínimo/);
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
    run("qui2b-09", L09, () => press(control(/^U: /), "ArrowLeft", 17));
    run("qui2b-10", L10, () => {
      press(control(/^enlazantes: /), "ArrowRight", 1);
      press(control(/^libres: /), "ArrowRight", 2);
    });
    run("qui2b-11", L11, () => {
      press(control(/^posición 1: /), "Enter");
      press(control(/^posición 4: /), "Enter");
    });
    run("qui2b-12", L12, () => press(control(/^p mezclados: /), "ArrowLeft", 2));
    run("qui2b-13", L13, () => press(control(/^carbonos: /), "ArrowRight", 2));
    run("qui2b-14", L14, () => press(control(/^desplazamiento: /), "ArrowRight", 1));
  });
});
