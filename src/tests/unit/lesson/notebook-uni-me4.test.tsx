import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import W01 from "@/components/lesson/notebook/uni-me/W01Capacidad";
import W02 from "@/components/lesson/notebook/uni-me/W02Placa";
import W03 from "@/components/lesson/notebook/uni-me/W03Lineas";
import W04 from "@/components/lesson/notebook/uni-me/W04Scig";
import W05 from "@/components/lesson/notebook/uni-me/W05Dfig";
import W06 from "@/components/lesson/notebook/uni-me/W06Turbina";
import GeneradoresIIEjercicios, { EXERCISES } from "@/components/lesson/notebook/ejercicios/uni-me/GeneradoresIIEjercicios";
import {
  armatureQ, checkW1, checkW2, checkW3, checkW4, checkW5, checkW6, dfigSplit, fieldQ, w41Emax, w42Need, w42Rated, w43Pmax, w46Best, windPower,
} from "@/components/lesson/notebook/uni-me/generadores2";
import { UNIVERSITY_SUBJECTS, universityLesson } from "@/content/university/catalog";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);
const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

/** [id, lección, número de hojas, hoja del reto] */
const LESSONS = [
  ["me4-01", W01, 4, 3],
  ["me4-02", W02, 4, 3],
  ["me4-03", W03, 4, 3],
  ["me4-04", W04, 4, 3],
  ["me4-05", W05, 4, 3],
  ["me4-06", W06, 4, 3],
] as const;

const press = (el: HTMLElement, key: string, times = 1) => {
  for (let k = 0; k < times; k += 1) fireEvent.keyDown(el, { key });
};
const control = (name: RegExp | string) => screen.getByRole("button", { name });
const check = () => {
  fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
  return screen.getByRole("status").getAttribute("data-correct");
};

describe("University; Máquinas Eléctricas; Tema 4 Generadores II", () => {
  it("el catálogo abre las seis libretas del tema 4", () => {
    const topic = UNIVERSITY_SUBJECTS.find((s) => s.slug === "maquinas-electricas")!.topics[3]!;
    expect(topic.title).toBe("Generadores II");
    expect(topic.lessons.map((l) => l.notebook)).toEqual(LESSONS.map(([id]) => id));
    expect(universityLesson("maquinas-electricas", "tema-4", "turbina-eolica")?.lesson.notebook).toBe("me4-06");
  });

  it("cálculos del tema", () => {
    expect(w41Emax).toBeCloseTo(1.9247, 3);
    expect(fieldQ(0.6)).toBeCloseTo(0.6541, 3);
    expect(armatureQ(0.6)).toBeCloseTo(0.8, 9);
    expect(fieldQ(0.85)).toBeCloseTo(armatureQ(0.85), 6);
    expect(w42Need(100)).toBeCloseTo(1.8147, 3);
    expect(w42Rated(0.9)).toBeCloseTo(1.8671, 3);
    expect(w42Rated(0.95)).toBeLessThan(w42Need(100));
    expect(w43Pmax(1)).toBeCloseTo(1.1429, 3);
    expect(dfigSplit(1800).rotor).toBeCloseTo(0.2, 9);
    expect(dfigSplit(1200).rotor).toBeCloseTo(-0.2, 9);
    expect(w46Best).toBe(15.5);
    expect(windPower(15.5) / 1e6).toBeCloseTo(2.31, 2);
  });

  it("la corrección de los retos", () => {
    expect(checkW1(0.65).ok).toBe(true);
    expect(checkW1(0.66).message).toMatch(/rotor/);
    expect(checkW1(0.5).message).toMatch(/más reactiva/);
    expect(checkW2(100, 0.9).ok).toBe(true);
    expect(checkW2(90, 0.9).message).toMatch(/sobrecarga/);
    expect(checkW2(100, 0.95).message).toMatch(/no llega/);
    expect(checkW2(100, 0.85).message).toMatch(/más alto/);
    expect(checkW2(110, 0.9).message).toMatch(/más pequeña/);
    expect(checkW3(1.1).ok).toBe(true);
    expect(checkW3(1.15).message).toMatch(/sincronismo/);
    expect(checkW3(1.05).message).toMatch(/podrías dar más/);
    expect(checkW4(1515).ok).toBe(true);
    expect(checkW4(1490).message).toMatch(/motor/);
    expect(checkW4(1510).ok).toBe(false);
    expect(checkW5(1800).ok).toBe(true);
    expect(checkW5(1200).message).toMatch(/meter potencia/);
    expect(checkW5(1650).ok).toBe(false);
    expect(checkW6(15.5).ok).toBe(true);
    expect(checkW6(12).message).toMatch(/lenta/);
    expect(checkW6(20).message).toMatch(/rápida/);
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
      openAt(id, reto);
      render(<Lesson />);
      expect(check()).toBe("false");
      cleanup();
      localStorage.clear();
    }
  });

  it("los retos se resuelven manipulando el dibujo con el teclado", () => {
    openAt("me4-01", 3);
    render(<W01 />);
    press(control(/^punto de trabajo/), "ArrowRight", 45);
    expect(control(/^punto de trabajo/)).toHaveAccessibleName("punto de trabajo, Q = 0,65");
    expect(check()).toBe("true");
    cleanup();

    openAt("me4-02", 3);
    render(<W02 />);
    press(control(/^S nominal/), "Enter", 2);
    press(control(/^fp nominal/), "Enter", 2);
    expect(check()).toBe("true");
    cleanup();

    openAt("me4-03", 3);
    render(<W03 />);
    press(control(/^turbina/), "ArrowUp", 10);
    expect(check()).toBe("true");
    cleanup();

    openAt("me4-04", 3);
    render(<W04 />);
    press(control(/^velocidad de la turbina/), "ArrowRight", 5);
    expect(check()).toBe("true");
    cleanup();

    openAt("me4-05", 3);
    render(<W05 />);
    press(control(/^velocidad de la turbina/), "ArrowRight", 30);
    expect(check()).toBe("true");
    cleanup();

    openAt("me4-06", 3);
    render(<W06 />);
    press(control(/^velocidad de las palas/), "ArrowLeft", 19);
    expect(check()).toBe("true");
  });

  it("las ilustraciones del tema 4 dibujan geometría SVG válida sin NaN ni cuadros de texto en los retos", () => {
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
      expect(graphSheets).toBeGreaterThanOrEqual(3);
    }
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

describe("University; Máquinas Eléctricas; Tema 4: ejercicios resueltos", () => {
  it("los dieciséis problemas de los apuntes, con su origen, su tipo y la lección que practican", () => {
    expect(EXERCISES).toHaveLength(16);
    for (const spec of EXERCISES) expect(spec.source && spec.kind).toBeTruthy();
    expect(UNIVERSITY_SUBJECTS.find((s) => s.slug === "maquinas-electricas")!.topics[3]!.exercises).toBe(EXERCISES.length);
    for (const spec of EXERCISES) {
      expect(spec.lesson).toBeGreaterThanOrEqual(1);
      expect(spec.lesson).toBeLessThanOrEqual(6);
    }
  });

  it("los textos escritos a mano no llevan símbolos que la letra no trae", () => {
    for (const spec of EXERCISES) {
      for (const text of [...spec.steps.map((s) => s.say), ...spec.steps.map((s) => (typeof s.note === "string" ? s.note : "")), spec.answer]) {
        expect(text).not.toMatch(/[≈≤≥≠→⇒δεφηΩωμλρ∥⁴⁵⁶⁷⁸⁹π₀₁₂]/);
      }
    }
  });

  it("cada ejercicio se dibuja hasta el último paso y muestra su resultado", () => {
    for (let page = 0; page < EXERCISES.length; page += 1) {
      openAt("me4-ejercicios", page);
      render(<GeneradoresIIEjercicios />);
      expect(screen.getByRole("heading", { level: 2 }).textContent).toContain(EXERCISES[page]!.title);
      const all = screen.queryAllByRole("button", { name: /^Ir al paso/ }).at(-1);
      if (all) fireEvent.click(all);
      cleanup();
    }
  });
});
