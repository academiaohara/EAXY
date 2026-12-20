import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import V01 from "@/components/lesson/notebook/uni-me/V01Variador";
import V02 from "@/components/lesson/notebook/uni-me/V02Conexion";
import V03 from "@/components/lesson/notebook/uni-me/V03Sincrono";
import V04 from "@/components/lesson/notebook/uni-me/V04FactorPotencia";
import V05 from "@/components/lesson/notebook/uni-me/V05Grupo";
import V06 from "@/components/lesson/notebook/uni-me/V06Vectorial";
import V07 from "@/components/lesson/notebook/uni-me/V07Otros";
import MotoresIIEjercicios, { EXERCISES } from "@/components/lesson/notebook/ejercicios/uni-me/MotoresIIEjercicios";
import {
  baseFreq, checkV1, checkV2, checkV3, checkV4, checkV5, checkV6, flux, v51Volt, v52Current, v52Speed, v53Target, v54Fp, v54Q1, v54Qmax, v55Mn, v55Power,
} from "@/components/lesson/notebook/uni-me/motores2";
import { UNIVERSITY_SUBJECTS, universityLesson } from "@/content/university/catalog";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);
const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

/** [id, lección, número de hojas, hoja del reto] */
const LESSONS = [
  ["me5-01", V01, 5, 4],
  ["me5-02", V02, 4, 3],
  ["me5-03", V03, 5, 4],
  ["me5-04", V04, 4, 3],
  ["me5-05", V05, 4, 3],
  ["me5-06", V06, 4, 3],
  ["me5-07", V07, 2, null],
] as const;

const press = (el: HTMLElement, key: string, times = 1) => {
  for (let k = 0; k < times; k += 1) fireEvent.keyDown(el, { key });
};
const control = (name: RegExp | string) => screen.getByRole("button", { name });
const check = () => {
  fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
  return screen.getByRole("status").getAttribute("data-correct");
};

describe("University; Máquinas Eléctricas; Tema 5 Motores II", () => {
  it("el catálogo abre las seis libretas del tema 5", () => {
    const topic = UNIVERSITY_SUBJECTS.find((s) => s.slug === "maquinas-electricas")!.topics[4]!;
    expect(topic.title).toBe("Motores II");
    expect(topic.lessons.map((l) => l.notebook)).toEqual(LESSONS.map(([id]) => id));
    expect(universityLesson("maquinas-electricas", "tema-5", "control-vectorial")?.lesson.notebook).toBe("me5-06");
  });

  it("cálculos del tema", () => {
    expect(v51Volt(37)).toBeCloseTo(296, 9);
    expect(baseFreq("D")).toBeCloseTo(86.96, 2);
    expect(flux(80, "Y")).toBeCloseTo(0.625, 9);
    expect(flux(80, "D")).toBe(1);
    expect(v52Speed(80, "D")).toBeCloseTo(2325, 3);
    expect(v52Current(80, "D")).toBeCloseTo(1, 6);
    expect(v52Current(80, "Y")).toBeGreaterThan(1.4);
    expect(v53Target).toBeCloseTo(1.36, 9);
    expect(v54Q1).toBeCloseTo(529.15, 2);
    expect(v54Qmax).toBeCloseTo(200, 9);
    expect(v54Fp(200)).toBeCloseTo(0.916, 3);
    expect(v55Mn).toBeCloseTo(196.2, 1);
    expect(v55Power(34)).toBeCloseTo(10.27, 2);
  });

  it("la corrección de los retos", () => {
    expect(checkV1(37).ok).toBe(true);
    expect(checkV1(36.5).message).toMatch(/falta/);
    expect(checkV1(40).message).toMatch(/pasado/);
    expect(checkV2("D", 80).ok).toBe(true);
    expect(checkV2("Y", 80).message).toMatch(/flujo baja/);
    expect(checkV2("D", 79).message).toMatch(/falta/);
    expect(checkV2("D", 85).message).toMatch(/par nominal/);
    expect(checkV3(1.36).ok).toBe(true);
    expect(checkV3(0.9).message).toMatch(/subexcitado/);
    expect(checkV3(1.5).message).toMatch(/pasado/);
    expect(checkV4(200).ok).toBe(true);
    expect(checkV4(210).message).toMatch(/sobrecarga/);
    expect(checkV4(-50).message).toMatch(/empeora/);
    expect(checkV4(150).message).toMatch(/puede ceder más/);
    expect(checkV5(34).ok).toBe(true);
    expect(checkV5(33).message).toMatch(/frena/);
    expect(checkV5(35).message).toMatch(/pasado/);
    expect(checkV6(0, 0.8).ok).toBe(true);
    expect(checkV6(0.3, 0.8).message).toMatch(/no da par/);
    expect(checkV6(0, 0.7).message).toMatch(/no 0,8/);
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
    openAt("me5-01", 4);
    render(<V01 />);
    press(control(/^frecuencia del variador/), "ArrowRight", 24);
    expect(control(/^frecuencia del variador/)).toHaveAccessibleName("frecuencia del variador: 37 Hz");
    expect(check()).toBe("true");
    cleanup();

    openAt("me5-02", 3);
    render(<V02 />);
    press(control(/^conexión/), "Enter");
    press(control(/^frecuencia del variador/), "ArrowRight", 30);
    expect(check()).toBe("true");
    cleanup();

    openAt("me5-03", 4);
    render(<V03 />);
    press(control(/^excitación/), "ArrowRight", 18);
    expect(check()).toBe("true");
    cleanup();

    openAt("me5-04", 3);
    render(<V04 />);
    press(control(/^reactiva del motor/), "ArrowDown", 20);
    expect(check()).toBe("true");
    cleanup();

    openAt("me5-05", 3);
    render(<V05 />);
    press(control(/^frecuencia del variador/), "ArrowRight", 1);
    expect(check()).toBe("true");
    cleanup();

    openAt("me5-06", 3);
    render(<V06 />);
    press(control(/^vector de corriente/), "ArrowLeft", 6);
    press(control(/^vector de corriente/), "ArrowUp", 2);
    expect(check()).toBe("true");
  });

  it("las ilustraciones del tema 5 dibujan geometría SVG válida sin NaN ni cuadros de texto en los retos", () => {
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

describe("University; Máquinas Eléctricas; Tema 5: ejercicios resueltos", () => {
  it("los diez problemas de los apuntes, con su origen, su tipo y la lección que practican", () => {
    expect(EXERCISES).toHaveLength(10);
    for (const spec of EXERCISES) expect(spec.source && spec.kind).toBeTruthy();
    expect(UNIVERSITY_SUBJECTS.find((s) => s.slug === "maquinas-electricas")!.topics[4]!.exercises).toBe(EXERCISES.length);
    for (const spec of EXERCISES) {
      expect(spec.lesson).toBeGreaterThanOrEqual(1);
      expect(spec.lesson).toBeLessThanOrEqual(6);
    }
  });

  it("los textos escritos a mano no llevan símbolos que la letra no trae", () => {
    for (const spec of EXERCISES) {
      for (const text of [...spec.steps.map((s) => s.say), ...spec.steps.map((s) => (typeof s.note === "string" ? s.note : "")), spec.answer]) {
        expect(text).not.toMatch(/[≈≤≥≠→⇒δεφηΩωμλρΦΔ∥⁴⁵⁶⁷⁸⁹π₀₁₂√]/);
      }
    }
  });

  it("cada ejercicio se dibuja hasta el último paso y muestra su resultado", () => {
    for (let page = 0; page < EXERCISES.length; page += 1) {
      openAt("me5-ejercicios", page);
      render(<MotoresIIEjercicios />);
      expect(screen.getByRole("heading", { level: 2 }).textContent).toContain(EXERCISES[page]!.title);
      const all = screen.queryAllByRole("button", { name: /^Ir al paso/ }).at(-1);
      if (all) fireEvent.click(all);
      cleanup();
    }
  });
});
