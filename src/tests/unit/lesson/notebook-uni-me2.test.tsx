import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import G01 from "@/components/lesson/notebook/uni-me/G01Maquina";
import G02 from "@/components/lesson/notebook/uni-me/G02Fasores";
import G03 from "@/components/lesson/notebook/uni-me/G03Potencias";
import G04 from "@/components/lesson/notebook/uni-me/G04Linea";
import G05 from "@/components/lesson/notebook/uni-me/G05Estabilidad";
import G06 from "@/components/lesson/notebook/uni-me/G06Construccion";
import {
  checkS1, checkS2, checkS3, checkS4, checkS5, current, l22Target, l24Reactive, powers, syncSpeed, terminal,
} from "@/components/lesson/notebook/uni-me/sincrona";
import { UNIVERSITY_SUBJECTS, universityLesson } from "@/content/university/catalog";
import { notebookKey } from "@/components/lesson/notebook/state";
import GeneradoresIEjercicios, { EXERCISES } from "@/components/lesson/notebook/ejercicios/uni-me/GeneradoresIEjercicios";

beforeEach(() => localStorage.clear());
afterEach(cleanup);
const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

/** [id, lección, número de hojas, hoja del reto] */
const LESSONS = [
  ["me2-01", G01, 4, 3],
  ["me2-02", G02, 4, 3],
  ["me2-03", G03, 5, 4],
  ["me2-04", G04, 4, 3],
  ["me2-05", G05, 4, 3],
  ["me2-06", G06, 5, null],
] as const;

const press = (el: HTMLElement, key: string, times = 1) => {
  for (let k = 0; k < times; k += 1) fireEvent.keyDown(el, { key });
};
const control = (name: RegExp | string) => screen.getByRole("button", { name });
const check = () => {
  fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
  return screen.getByRole("status").getAttribute("data-correct");
};

describe("University; Máquinas Eléctricas; Tema 2 Generadores I", () => {
  it("el catálogo abre las cinco libretas del tema 2", () => {
    const topic = UNIVERSITY_SUBJECTS.find((s) => s.slug === "maquinas-electricas")!.topics[1]!;
    expect(topic.title).toBe("Generadores I");
    expect(topic.lessons.map((l) => l.notebook)).toEqual(LESSONS.map(([id]) => id));
    expect(universityLesson("maquinas-electricas", "tema-2", "potencia-activa-reactiva")?.lesson.notebook).toBe("me2-03");
  });

  it("cálculos del tema", () => {
    expect(syncSpeed(50, 10)).toBe(300);
    const t = l22Target();
    expect(t.ex).toBeCloseTo(1.6, 9);
    expect(t.ey).toBeCloseTo(0.8, 9);
    const p = powers(1.6, 0.8, 1.25);
    expect(p.p).toBeCloseTo(0.64, 9);
    expect(p.q).toBeCloseTo(0.48, 9);
    const i = current(1.6, 0.8, 1.25);
    expect(i.re).toBeCloseTo(0.64, 9);
    expect(i.im).toBeCloseTo(-0.48, 9);
    expect(terminal(1).ub).toBeLessThan(1.05);
    expect(terminal(1.19).ub).toBeGreaterThan(1.045);
    expect(l24Reactive(1.4).qTerm).toBeGreaterThan(l24Reactive(1.4).qNet);
  });

  it("la corrección de los retos", () => {
    expect(checkS1(10).ok).toBe(true);
    expect(checkS1(2).message).toMatch(/Faltan polos/);
    expect(checkS1(12).message).toMatch(/Sobran polos/);
    expect(checkS2(1.6, 0.8).ok).toBe(true);
    expect(checkS2(1.6, 0.5).message).toMatch(/altura/);
    expect(checkS2(1.3, 0.8).message).toMatch(/avance/);
    expect(checkS3(1).ok).toBe(true);
    expect(checkS3(1.2).message).toMatch(/sobreexcitado/);
    expect(checkS3(0.8).message).toMatch(/subexcitado/);
    expect([1.18, 1.19].some((ex) => checkS4(ex).ok)).toBe(true);
    expect(checkS4(1.4).message).toMatch(/Baja/);
    expect(checkS4(1).message).toMatch(/Sube/);
    expect(checkS5(0).ok).toBe(true);
    expect(checkS5(0.2).message).toMatch(/margen/);
    expect(checkS5(-0.1).message).toMatch(/sincronismo/);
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
    openAt("me2-01", 3);
    render(<G01 />);
    press(control("+ par"), "Enter", 8);
    expect(check()).toBe("true");
    cleanup();

    openAt("me2-02", 3);
    render(<G02 />);
    press(control(/^punta de E0/), "ArrowRight", 20);
    press(control(/^punta de E0/), "ArrowUp", 20);
    expect(control(/^punta de E0/)).toHaveAccessibleName("punta de E0: 1,6 ; 0,8");
    expect(check()).toBe("true");
    cleanup();

    openAt("me2-03", 4);
    render(<G03 />);
    press(control(/^excitación/), "ArrowLeft", 30);
    expect(check()).toBe("true");
    cleanup();

    openAt("me2-04", 3);
    render(<G04 />);
    press(control(/^excitación/), "ArrowLeft", 21);
    expect(check()).toBe("true");
    cleanup();

    openAt("me2-05", 3);
    render(<G05 />);
    press(control(/^excitación/), "ArrowLeft", 20);
    expect(check()).toBe("true");
    press(control(/^excitación/), "ArrowLeft");
    expect(check()).toBe("false");
  });

  it("las ilustraciones del tema 2 dibujan geometría SVG válida sin NaN ni cuadros de texto en los retos", () => {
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
  });

  it("todas las hojas del tema 2 tienen dudas del tutor accesibles en un clic desde Illi", () => {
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

describe("University; Máquinas Eléctricas; Tema 2: ejercicios resueltos", () => {
  it("los 10 problemas de los apuntes, cada uno con su tipo, su origen y la lección que practican", () => {
    expect(EXERCISES).toHaveLength(10);
    for (const spec of EXERCISES) expect(spec.source && spec.kind).toBeTruthy();
    expect(UNIVERSITY_SUBJECTS.find((s) => s.slug === "maquinas-electricas")!.topics[1]!.exercises).toBe(EXERCISES.length);
    for (const spec of EXERCISES) {
      expect(spec.lesson).toBeGreaterThanOrEqual(1);
      expect(spec.lesson).toBeLessThanOrEqual(5);
    }
  });

  it("los textos escritos a mano no llevan símbolos que la letra no trae", () => {
    for (const spec of EXERCISES) {
      for (const text of [...spec.steps.map((s) => s.say), ...spec.steps.map((s) => (typeof s.note === "string" ? s.note : "")), spec.answer]) {
        expect(text).not.toMatch(/[≈≤≥≠→⇒δεφηΩ∥⁴⁵⁶⁷⁸⁹π₀]/);
      }
    }
  });

  it("cada ejercicio se dibuja hasta el último paso y muestra su resultado", () => {
    for (let page = 0; page < EXERCISES.length; page += 1) {
      openAt("me2-ejercicios", page);
      render(<GeneradoresIEjercicios />);
      expect(screen.getByRole("heading", { level: 2 }).textContent).toContain(EXERCISES[page]!.title);
      const all = screen.queryAllByRole("button", { name: /^Ir al paso/ }).at(-1);
      if (all) fireEvent.click(all);
      cleanup();
    }
  });
});
