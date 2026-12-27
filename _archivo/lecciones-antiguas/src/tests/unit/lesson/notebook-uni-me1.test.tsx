import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import L01 from "@/components/lesson/notebook/uni-me/L01Flujo";
import L02 from "@/components/lesson/notebook/uni-me/L02Ensayos";
import L03 from "@/components/lesson/notebook/uni-me/L03Caida";
import L04 from "@/components/lesson/notebook/uni-me/L04Tomas";
import L05 from "@/components/lesson/notebook/uni-me/L05Rendimiento";
import L06 from "@/components/lesson/notebook/uni-me/L06Trifasico";
import L07 from "@/components/lesson/notebook/uni-me/L07Paralelo";
import L08 from "@/components/lesson/notebook/uni-me/L08PorUnidad";
import L09 from "@/components/lesson/notebook/uni-me/L09Calentamiento";
import L10 from "@/components/lesson/notebook/uni-me/L10Grupos";
import {
  checkL1, checkL2, checkL3, checkL4, checkL5, checkL6, checkL7, checkL9,
  efficiency, l1Secondary, l4Load, maxLoad, optimalLoad, parallelMax, peakFlux, sharing,
  t100EpsX, voltageDrop, zeroDropAngle,
} from "@/components/lesson/notebook/uni-me/transformador";
import { UNIVERSITY_SUBJECTS, universityLesson } from "@/content/university/catalog";
import { notebookKey } from "@/components/lesson/notebook/state";
import TransformadoresEjercicios, { EXERCISES } from "@/components/lesson/notebook/ejercicios/uni-me/TransformadoresEjercicios";

beforeEach(() => localStorage.clear());
afterEach(cleanup);
const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

/** [id, lección, número de hojas, hoja del reto o null] */
const LESSONS = [
  ["me1-01", L01, 6, 5],
  ["me1-02", L02, 4, 3],
  ["me1-03", L03, 5, 4],
  ["me1-04", L04, 3, 2],
  ["me1-05", L05, 4, 3],
  ["me1-06", L06, 4, 3],
  ["me1-07", L07, 4, 3],
  ["me1-08", L08, 3, null],
  ["me1-09", L09, 5, 4],
  ["me1-10", L10, 4, null],
] as const;

const press = (el: HTMLElement, key: string, times = 1) => {
  for (let k = 0; k < times; k += 1) fireEvent.keyDown(el, { key });
};
const control = (name: RegExp | string) => screen.getByRole("button", { name });
const check = () => {
  fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
  return screen.getByRole("status").getAttribute("data-correct");
};

describe("University; Máquinas Eléctricas; Tema 1 Transformadores", () => {
  it("el catálogo abre las diez libretas del tema 1", () => {
    const subject = UNIVERSITY_SUBJECTS.find((s) => s.slug === "maquinas-electricas")!;
    expect(subject.topics.map((t) => `Tema ${t.number}. ${t.title}`)).toEqual([
      "Tema 1. Transformadores",
      "Tema 2. Generadores I",
      "Tema 3. Motores I",
      "Tema 4. Generadores II",
      "Tema 5. Motores II",
    ]);
    expect(subject.topics[0]!.lessons.map((l) => l.notebook)).toEqual(LESSONS.map(([id]) => id));
    expect(universityLesson("maquinas-electricas", "tema-1", "rendimiento")?.lesson.notebook).toBe("me1-05");
    expect(universityLesson("maquinas-electricas", "tema-2", "rendimiento")).toBeNull();
  });

  it("cálculos del tema", () => {
    expect(peakFlux(15000, 50, 1250)).toBeCloseTo(0.05405, 4);
    expect(l1Secondary(630)).toBeCloseTo(230, 9);
    expect(t100EpsX).toBeCloseTo(4.2426, 3);
    expect(voltageDrop(0.8, 36.87)).toBeCloseTo(3.0, 1);
    expect(voltageDrop(0.8, -36.87)).toBeCloseTo(-1.08, 2);
    expect(zeroDropAngle()).toBeCloseTo(-19.47, 2);
    expect(l4Load(2.5)).toBeCloseTo(397.46, 2);
    expect(optimalLoad()).toBeCloseTo(0.5164, 4);
    expect(efficiency(1)).toBeCloseTo(80000 / 81900, 9);
    expect(parallelMax()).toBe(880);
    expect(sharing(880).ca).toBeCloseTo(1, 9);
    expect(sharing(880).cb).toBeCloseTo(0.8, 9);
    expect(maxLoad(50)).toBe(0.91);
    expect(maxLoad(40)).toBe(1);
  });

  it("la corrección de los retos", () => {
    expect(checkL1(630).ok).toBe(true);
    expect(checkL1(600).message).toMatch(/codo/);
    expect(checkL1(660).message).toMatch(/no 230 V/);
    expect(checkL2(450).ok).toBe(true);
    expect(checkL2(600).message).toMatch(/protección/);
    expect(checkL2(300).ok).toBe(false);
    expect(checkL3(-19).ok).toBe(true);
    expect(checkL3(-20).ok).toBe(true);
    expect(checkL3(37).message).toMatch(/inductiva/);
    expect(checkL3(-40).message).toMatch(/Ferranti/);
    expect(checkL4(2.5).ok).toBe(true);
    expect(checkL4(0).ok).toBe(false);
    expect(checkL4(5).ok).toBe(false);
    expect(checkL5(0.52).ok).toBe(true);
    expect(checkL5(0.8).message).toMatch(/pasado el máximo/);
    expect(checkL6("D", "Y").ok).toBe(true);
    expect(checkL6("Y", "Y").message).toMatch(/triángulo/);
    expect(checkL6("D", "D").message).toMatch(/neutro/);
    expect(checkL7(880).ok).toBe(true);
    expect(checkL7(890).message).toMatch(/sobrecargado/);
    expect(checkL7(800).ok).toBe(false);
    expect(checkL9(0.91).ok).toBe(true);
    expect(checkL9(0.92).ok).toBe(false);
    expect(checkL9(0.8).ok).toBe(false);
  });

  it("cada hoja se dibuja en todos sus pasos y su título coincide con la pestaña", () => {
    for (const [id, Lesson, sheets] of LESSONS) {
      for (let page = 0; page < sheets; page += 1) {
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
    for (const [id, Lesson, , reto] of LESSONS) {
      if (reto === null) continue;
      openAt(id, reto);
      render(<Lesson />);
      expect(check()).toBe("false");
      cleanup();
      localStorage.clear();
    }
  });

  it("los retos se resuelven manipulando el dibujo con el teclado", () => {
    openAt("me1-01", 5);
    render(<L01 />);
    press(control("toma de 630 espiras"), "Enter");
    expect(check()).toBe("true");
    cleanup();

    openAt("me1-02", 3);
    render(<L02 />);
    press(control(/^escobilla del regulador/), "ArrowUp", 30);
    expect(control(/^escobilla del regulador/)).toHaveAccessibleName("escobilla del regulador: 450 V");
    expect(check()).toBe("true");
    cleanup();

    openAt("me1-03", 4);
    render(<L03 />);
    for (let k = 0; k < 80; k += 1) {
      const tip = control(/^punta de la corriente/);
      if (tip.getAttribute("aria-label") === "punta de la corriente: φ = -19°") break;
      press(tip, "ArrowUp");
    }
    expect(check()).toBe("true");
    cleanup();

    openAt("me1-04", 2);
    render(<L04 />);
    press(control("toma +2,5 %"), "Enter");
    expect(check()).toBe("true");
    cleanup();

    openAt("me1-05", 3);
    render(<L05 />);
    press(control(/^índice de carga/), "ArrowLeft", 48);
    expect(check()).toBe("true");
    cleanup();

    openAt("me1-06", 3);
    render(<L06 />);
    press(control("D"), "Enter");
    press(control("y"), "Enter");
    expect(check()).toBe("true");
    cleanup();

    openAt("me1-07", 3);
    render(<L07 />);
    press(control(/^carga total/), "ArrowRight", 38);
    expect(check()).toBe("true");
    cleanup();

    openAt("me1-09", 4);
    render(<L09 />);
    press(control(/^índice de carga/), "ArrowLeft", 9);
    expect(check()).toBe("true");
  });

  it("las ilustraciones del tema 1 dibujan geometría SVG válida sin NaN ni cuadros de texto en los retos", () => {
    const geomAttrs = ["d", "x1", "y1", "x2", "y2", "cx", "cy", "width", "height", "points"];
    for (const [id, Lesson, sheets, reto] of LESSONS) {
      let graphSheets = 0;
      for (let page = 0; page < sheets; page += 1) {
        openAt(id, page);
        const { container } = render(<Lesson />);
        if (page === reto) expect(screen.queryAllByRole("textbox")).toHaveLength(0);
        for (let step = 0; step < 4; step += 1) {
          const svg = container.querySelector("svg.nb-graph");
          if (svg) {
            if (step === 0) graphSheets += 1;
            expect(svg.getAttribute("viewBox")).toBe("0 0 480 320");
            for (const el of svg.querySelectorAll("*")) {
              for (const attr of geomAttrs) {
                const val = el.getAttribute(attr);
                if (val !== null) expect(val).not.toMatch(/NaN|Infinity/);
              }
            }
          }
          const next = screen.queryByRole("button", { name: "Paso siguiente" });
          if (!next || next.hasAttribute("disabled")) break;
          fireEvent.click(next);
        }
        cleanup();
      }
      expect(graphSheets).toBeGreaterThanOrEqual(2);
    }

    openAt("me1-01", 5);
    render(<L01 />);
    const tap630 = control("toma de 630 espiras");
    expect(tap630).toHaveAttribute("aria-pressed", "false");
    fireEvent.click(tap630);
    expect(tap630).toHaveAttribute("aria-pressed", "true");
  });

  it("todas las hojas tienen dudas del tutor accesibles en un clic desde Illi", () => {
    for (const [id, Lesson, sheets] of LESSONS) {
      for (let page = 0; page < sheets; page += 1) {
        openAt(id, page);
        render(<Lesson />);
        fireEvent.click(screen.getByTestId("lesson-tutor-button"));
        expect(screen.getByTestId("tutor-panel")).toBeInTheDocument();
        const optionsBox = screen.getByTestId("tutor-help-options");
        const doubtButtons = within(optionsBox)
          .getAllByRole("button")
          .filter((btn) => btn.getAttribute("data-testid") !== "tutor-help-option-nada");
        expect(doubtButtons.length).toBeGreaterThanOrEqual(2);
        fireEvent.click(doubtButtons[0]!);
        expect(screen.getByTestId("tutor-panel-log").querySelectorAll("[data-testid='tutor-log-explanation']").length).toBeGreaterThanOrEqual(1);
        cleanup();
      }
    }
  });
});

describe("University; Máquinas Eléctricas; Tema 1: ejercicios resueltos", () => {
  it("los 23 problemas de los apuntes, cada uno con su tipo, su origen y la lección que practican", () => {
    expect(EXERCISES).toHaveLength(23);
    for (const spec of EXERCISES) expect(spec.source && spec.kind).toBeTruthy();
    expect(UNIVERSITY_SUBJECTS.find((s) => s.slug === "maquinas-electricas")!.topics[0]!.exercises).toBe(EXERCISES.length);
    for (const spec of EXERCISES) {
      if (spec.lesson !== undefined) expect(spec.lesson).toBeGreaterThanOrEqual(1);
      if (spec.lesson !== undefined) expect(spec.lesson).toBeLessThanOrEqual(10);
    }
  });

  it("los textos escritos a mano no llevan símbolos que la letra no trae", () => {
    for (const spec of EXERCISES) {
      for (const text of [...spec.steps.map((s) => s.say), ...spec.steps.map((s) => (typeof s.note === "string" ? s.note : "")), spec.answer]) {
        expect(text).not.toMatch(/[≈≤≥≠→⇒εφηΩ∥⁴⁵⁶⁷⁸⁹π]/);
      }
    }
  });

  it("cada ejercicio se dibuja hasta el último paso y muestra su resultado", () => {
    for (let page = 0; page < EXERCISES.length; page += 1) {
      openAt("me1-ejercicios", page);
      render(<TransformadoresEjercicios />);
      expect(screen.getByRole("heading", { level: 2 }).textContent).toContain(EXERCISES[page]!.title);
      const all = screen.queryAllByRole("button", { name: /^Ir al paso/ }).at(-1);
      if (all) fireEvent.click(all);
      cleanup();
    }
  });
});
