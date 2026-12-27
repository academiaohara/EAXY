import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import L24 from "@/components/lesson/notebook/tec1/L24Estructura";
import L25, { checkPillars, spans } from "@/components/lesson/notebook/tec1/L25Elementos";
import L26 from "@/components/lesson/notebook/tec1/L26Esfuerzos";
import L27, { cgHeight, checkStability, stands } from "@/components/lesson/notebook/tec1/L27Estabilidad";
import L28, { DIAGONALS, checkTruss, cross } from "@/components/lesson/notebook/tec1/L28Triangulacion";
import L29, { checkStay, tension, towerHeight } from "@/components/lesson/notebook/tec1/L29Puentes";
import L30 from "@/components/lesson/notebook/tec1/L30Ensayo";
import { notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);
const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

const LESSONS = [
  ["tec1-24", L24],
  ["tec1-25", L25],
  ["tec1-26", L26],
  ["tec1-27", L27],
  ["tec1-28", L28],
  ["tec1-29", L29],
  ["tec1-30", L30],
] as const;
const WITH_RETO = [
  ["tec1-25", L25],
  ["tec1-27", L27],
  ["tec1-28", L28],
  ["tec1-29", L29],
] as const;
const EXPLAIN_ONLY = [
  ["tec1-24", L24],
  ["tec1-26", L26],
  ["tec1-30", L30],
] as const;

const press = (el: HTMLElement, key: string, times = 1) => {
  for (let k = 0; k < times; k += 1) fireEvent.keyDown(el, { key });
};
const control = (name: RegExp) => screen.getByRole("button", { name });
const check = () => {
  fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
  return screen.getByRole("status").getAttribute("data-correct");
};
const on = (...names: string[]) => DIAGONALS.map(([i, j]) => names.includes(`${"ABCDEF"[i]}${"ABCDEF"[j]}`));

describe("Tecnología 1.º ESO; 04 Estructuras", () => {
  it("las siete lecciones del tema abren su libreta", () => {
    expect(notebookTopicForLesson("concepto-estructura-tipos")).toBe("tec1-24");
    expect(notebookTopicForLesson("elementos-estructurales")).toBe("tec1-25");
    expect(notebookTopicForLesson("esfuerzos-estructuras")).toBe("tec1-26");
    expect(notebookTopicForLesson("estabilidad-resistencia")).toBe("tec1-27");
    expect(notebookTopicForLesson("triangulacion-estructuras")).toBe("tec1-28");
    expect(notebookTopicForLesson("edificios-puentes-torres")).toBe("tec1-29");
    expect(notebookTopicForLesson("construccion-ensayo-estructuras")).toBe("tec1-30");
  });

  it("cálculos del tema", () => {
    expect(spans(8, 4)).toEqual([4, 4, 4]);
    expect(cgHeight(0)).toBe(40);
    expect(stands(20, 1)).toBe(true);
    expect(stands(20, 0.5)).toBe(false);
    expect(stands(15, 2)).toBe(false);
    expect(stands(15, 2.5)).toBe(true);
    expect(DIAGONALS).toHaveLength(9);
    expect(cross([0, 2], [1, 3])).toBe(true);
    expect(cross([0, 2], [0, 3])).toBe(false);
    expect(cross([1, 5], [2, 4])).toBe(false);
    expect(tension(30)).toBe(200);
    expect(towerHeight(30)).toBeCloseTo(34.64, 2);
  });

  it("los retos del tema", () => {
    expect(checkPillars(4, 8).ok).toBe(true);
    expect(checkPillars(5, 5).message).toMatch(/mismo sitio/);
    expect(checkPillars(3, 8).message).toMatch(/5 m/);
    expect(checkStability(20, 1).ok).toBe(true);
    expect(checkStability(10, 0).message).toMatch(/Vuelca/);
    expect(checkStability(20, 2).message).toMatch(/menos lastre/);
    expect(checkTruss(on("AC", "AD", "AE")).ok).toBe(true);
    expect(checkTruss(on("BF", "BD", "DF")).ok).toBe(true);
    expect(checkTruss(on("AC", "BD")).message).toMatch(/se cruzan/);
    expect(checkTruss(on("AD")).message).toMatch(/una diagonal/);
    expect(checkStay(30).ok).toBe(true);
    expect(checkStay(20).message).toMatch(/se rompe/);
    expect(checkStay(45).message).toMatch(/aguanta/);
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

  it("las lecciones de explicación no llevan reto", () => {
    for (const [id, Lesson] of EXPLAIN_ONLY) {
      for (let page = 0; page < 3; page += 1) {
        openAt(id, page);
        render(<Lesson />);
        expect(screen.queryByRole("button", { name: "Comprobar construcción" })).toBeNull();
        cleanup();
      }
    }
  });

  it("ningún reto se aprueba sin mover el dibujo", () => {
    for (const [id, Lesson] of WITH_RETO) {
      openAt(id, 2);
      render(<Lesson />);
      expect(check()).toBe("false");
      cleanup();
      localStorage.clear();
    }
  });

  it("los retos se resuelven con el teclado", () => {
    openAt("tec1-25", 2);
    render(<L25 />);
    press(control(/^pilar A: /), "ArrowRight", 2);
    press(control(/^pilar B: /), "ArrowLeft", 2);
    expect(check()).toBe("true");
    cleanup();

    openAt("tec1-27", 2);
    render(<L27 />);
    press(control(/^base: /), "ArrowRight", 2);
    press(control(/^lastre: /), "ArrowRight", 2);
    expect(check()).toBe("true");
    cleanup();

    openAt("tec1-28", 2);
    render(<L28 />);
    for (const name of [/^barra AC: /, /^barra AD: /, /^barra AE: /]) press(control(name), "Enter");
    expect(check()).toBe("true");
    cleanup();

    openAt("tec1-29", 2);
    render(<L29 />);
    press(control(/^inclinación: /), "ArrowRight", 4);
    expect(check()).toBe("true");
  });

  it("ninguna página de reto contiene campos textbox", () => {
    for (const [id, Component] of WITH_RETO) {
      openAt(id, 2);
      render(<Component />);
      expect(screen.queryAllByRole("textbox")).toHaveLength(0);
      cleanup();
    }
  });

  it("las exploraciones interactivas de L26, L28 y L30 responden y actualizan su estado", () => {
    openAt("tec1-26", 0);
    render(<L26 />);
    const toggleForces = screen.getByRole("button", { name: "Aplicar o soltar las fuerzas en los cinco esfuerzos" });
    expect(toggleForces.getAttribute("aria-pressed")).toBe("true");
    fireEvent.click(toggleForces);
    expect(toggleForces.getAttribute("aria-pressed")).toBe("false");
    expect(screen.getByText(/Probetas en reposo/)).toBeTruthy();
    cleanup();

    openAt("tec1-28", 0);
    render(<L28 />);
    const togglePush = screen.getByRole("button", { name: "Empujar lateralmente ambos marcos articulados" });
    expect(togglePush.getAttribute("aria-pressed")).toBe("true");
    fireEvent.click(togglePush);
    expect(togglePush.getAttribute("aria-pressed")).toBe("false");
    expect(screen.getByText(/Sin empuje/)).toBeTruthy();
    cleanup();

    openAt("tec1-30", 1);
    render(<L30 />);
    fireEvent.click(screen.getByRole("button", { name: "Ir al paso 2" }));
    const toggleMetric = screen.getByRole("button", { name: "Comparar solo carga máxima" });
    expect(toggleMetric.getAttribute("aria-pressed")).toBe("false");
    fireEvent.click(toggleMetric);
    expect(toggleMetric.getAttribute("aria-pressed")).toBe("true");
    expect(screen.getByText("500 g")).toBeTruthy();
    expect(screen.getByText("800 g")).toBeTruthy();
  });

  it("ningún path ni polygon del Tema 04 contiene NaN ni Infinity", () => {
    for (const [id, Component] of LESSONS) {
      for (const page of [0, 1, 2]) {
        openAt(id, page);
        const { container } = render(<Component />);
        for (const el of container.querySelectorAll("path, polygon")) {
          const d = el.getAttribute("d") ?? "";
          const points = el.getAttribute("points") ?? "";
          expect(`${d} ${points}`).not.toMatch(/NaN|Infinity/);
        }
        cleanup();
      }
    }
  });
});
