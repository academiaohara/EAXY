import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import L01, { checkSpec, standCost } from "@/components/lesson/notebook/tec2/L01Requisitos";
import L02, { checkLamp, lampMetrics } from "@/components/lesson/notebook/tec2/L02Scamper";
import L03, { BRIDGE_IDEAS, checkWeights, weightedScore } from "@/components/lesson/notebook/tec2/L03MatrizDecision";
import L04, { checkPlan, projectCost, projectDuration } from "@/components/lesson/notebook/tec2/L04GanttPresupuesto";
import L05, { checkPrototype, protoDeflection, protoMass, protoMaxLoad } from "@/components/lesson/notebook/tec2/L05PrototipoPruebas";
import L06, { checkPresentation, totalMinutes } from "@/components/lesson/notebook/tec2/L06MemoriaEquipo";
import { LESSON_NOTEBOOKS, notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);
const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

/** [id, lección, número de hojas]. */
const LESSONS = [
  ["tec2-01", L01, 4],
  ["tec2-02", L02, 3],
  ["tec2-03", L03, 4],
  ["tec2-04", L04, 4],
  ["tec2-05", L05, 4],
  ["tec2-06", L06, 4],
] as const;

const press = (el: HTMLElement, key: string, times = 1) => {
  for (let k = 0; k < times; k += 1) fireEvent.keyDown(el, { key });
};
const control = (name: RegExp | string) => screen.getByRole("button", { name });
const check = () => {
  fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
  return screen.getByRole("status").getAttribute("data-correct");
};

describe("Tecnología 2.º ESO; 01 Proyecto tecnológico", () => {
  it("las seis lecciones del tema abren su libreta y están registradas", () => {
    expect(notebookTopicForLesson("necesidades-requisitos-2eso")).toBe("tec2-01");
    expect(notebookTopicForLesson("generacion-ideas-scamper-2eso")).toBe("tec2-02");
    expect(notebookTopicForLesson("seleccion-ideas-matriz-2eso")).toBe("tec2-03");
    expect(notebookTopicForLesson("planificacion-gantt-presupuesto-2eso")).toBe("tec2-04");
    expect(notebookTopicForLesson("prototipo-pruebas-mejoras-2eso")).toBe("tec2-05");
    expect(notebookTopicForLesson("memoria-presentacion-equipo-2eso")).toBe("tec2-06");
    for (const [id] of LESSONS) expect(LESSON_NOTEBOOKS).toContain(id);
  });

  it("cálculos del tema", () => {
    expect(standCost(10, true)).toBe(4.5);
    expect(standCost(12, true)).toBe(5);
    expect(lampMetrics({ cordless: true, led: true, woodBase: true, usb: true })).toEqual({ powerW: 6, massG: 450, costEur: 19 });
    expect(weightedScore(BRIDGE_IDEAS[1].scores, [3, 5, 2])).toBe(4.3);
    expect(projectDuration(5)).toBe(10);
    expect(projectDuration(3)).toBe(8);
    expect(projectCost(6, 0)).toBe(17);
    expect(protoMass(4, 2)).toBe(100);
    expect(protoMaxLoad(4, 2)).toBe(640);
    expect(protoDeflection(4, 2)).toBe(3.8);
    expect(totalMinutes([2, 1, 3, 2])).toBe(8);
  });

  it("los retos del tema", () => {
    expect(checkSpec(60, 10, true).ok).toBe(true);
    expect(checkSpec(30, 10, true).message).toMatch(/entre 50° y 70°/);
    expect(checkSpec(60, 8, true).message).toMatch(/al menos 10 cm/);
    expect(checkSpec(60, 10, false).message).toMatch(/aristas vivas/);

    expect(checkLamp({ cordless: true, led: true, woodBase: true, usb: true }).ok).toBe(true);
    expect(checkLamp({ cordless: false, led: true, woodBase: true, usb: true }).message).toMatch(/llevando cable/);
    expect(checkLamp({ cordless: true, led: false, woodBase: true, usb: true }).message).toMatch(/LED de 6 W/);

    expect(checkWeights(3, 5, 2).ok).toBe(true);
    expect(checkWeights(2, 2, 4).message).toMatch(/suma de pesos es 8/);
    expect(checkWeights(4, 4, 2).message).toMatch(/peso ≥ 5/);

    expect(checkPlan(3, 6, 0).ok).toBe(true);
    expect(checkPlan(5, 6, 0).message).toMatch(/tarda 10 días/);
    expect(checkPlan(3, 5, 0).message).toMatch(/al menos 6 listones/);
    expect(checkPlan(3, 7, 0).message).toMatch(/19,00 €/);

    expect(checkPrototype(4, 2).ok).toBe(true);
    expect(checkPrototype(2, 0).message).toMatch(/140 g antes de fallar/);
    expect(checkPrototype(6, 2).message).toMatch(/132 g y supera/);

    expect(checkPresentation([2, 1, 3, 2], true).ok).toBe(true);
    expect(checkPresentation([2, 1, 3, 2], false).message).toMatch(/demostración del prototipo/);
    expect(checkPresentation([4, 2, 1, 3], true).message).toMatch(/suma 10 minutos/);
    expect(checkPresentation([4, 1, 2, 1], true).message).toMatch(/pasar de 3 minutos/);
  });

  it("cada hoja se dibuja en todos sus pasos y su título coincide con la pestaña", () => {
    for (const [id, Lesson, pages] of LESSONS) {
      for (let page = 0; page < pages; page += 1) {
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
    for (const [id, Lesson, pages] of LESSONS) {
      openAt(id, pages - 1);
      render(<Lesson />);
      expect(check()).toBe("false");
      cleanup();
      localStorage.clear();
    }
  });

  it("los retos se resuelven con el teclado", () => {
    openAt("tec2-01", 3);
    render(<L01 />);
    press(control(/^ángulo: /), "ArrowRight", 3);
    press(control(/^base: /), "ArrowRight", 2);
    press(control(/^aristas: /), "Enter");
    expect(check()).toBe("true");
    cleanup();

    openAt("tec2-02", 2);
    render(<L02 />);
    for (const name of [/^cable: /, /^luz: /, /^base: /, /^extra: /]) press(control(name), "Enter");
    expect(check()).toBe("true");
    cleanup();

    openAt("tec2-03", 3);
    render(<L03 />);
    press(control(/^coste: /), "ArrowRight", 1);
    press(control(/^resistencia: /), "ArrowRight", 3);
    press(control(/^tiempo: /), "ArrowLeft", 2);
    expect(check()).toBe("true");
    cleanup();

    openAt("tec2-04", 3);
    render(<L04 />);
    press(control(/^inicio cablear: /), "ArrowLeft", 3);
    press(control(/^listones: /), "ArrowLeft", 2);
    press(control(/^motor: /), "Enter");
    expect(check()).toBe("true");
    cleanup();

    openAt("tec2-05", 3);
    render(<L05 />);
    press(control(/^espesor: /), "ArrowRight", 1);
    press(control(/^refuerzo: /), "Enter", 2);
    expect(check()).toBe("true");
    cleanup();

    openAt("tec2-06", 3);
    render(<L06 />);
    press(control(/^problema: /), "ArrowLeft", 2);
    press(control(/^demostración: /), "ArrowRight", 2);
    press(control(/^conclusiones: /), "ArrowLeft", 2);
    press(control(/^recurso: /), "Enter");
    expect(check()).toBe("true");
  });

  it("ningún reto usa campos de texto (solo manipulación del dibujo)", () => {
    for (const [id, Lesson, pages] of LESSONS) {
      openAt(id, pages - 1);
      render(<Lesson />);
      expect(screen.queryAllByRole("textbox").length).toBe(0);
      cleanup();
      localStorage.clear();
    }
  });

  it("exploraciones interactivas en hojas de explicación", () => {
    const cases: Array<[string, (typeof LESSONS)[number][1], number, string]> = [
      ["tec2-01", L01, 1, "Concretar requisito fuerte"],
      ["tec2-02", L02, 1, "SCAMPER E"],
      ["tec2-03", L03, 2, "Priorizar resistencia"],
      ["tec2-04", L04, 1, "Retrasar tarea crítica"],
      ["tec2-05", L05, 1, "Cambiar dos variables a la vez"],
      ["tec2-06", L06, 0, "Ver cuándo se redacta"],
    ];
    for (const [id, Lesson, page, label] of cases) {
      openAt(id, page);
      render(<Lesson />);
      const btn = control(label);
      expect(btn.getAttribute("aria-pressed")).toBe("false");
      fireEvent.click(btn);
      expect(btn.getAttribute("aria-pressed")).toBe("true");
      cleanup();
      localStorage.clear();
    }
  });

  it("todos los controles interactivos de los retos bloquean la navegación del lector", () => {
    const controlsByLesson: Array<[string, (typeof LESSONS)[number][1], number, Array<RegExp | string>]> = [
      ["tec2-01", L01, 3, [/^aristas: /, /^ángulo: /, /^base: /]],
      ["tec2-02", L02, 2, [/^cable: /, /^luz: /, /^base: /, /^extra: /]],
      ["tec2-03", L03, 3, [/^coste: /, /^resistencia: /, /^tiempo: /]],
      ["tec2-04", L04, 3, [/^motor: /, /^inicio cablear: /, /^listones: /]],
      ["tec2-05", L05, 3, [/^refuerzo: /, /^espesor: /]],
      ["tec2-06", L06, 3, [/^recurso: /, /^problema: /, /^diseño: /, /^demostración: /, /^conclusiones: /]],
    ];
    for (const [id, Lesson, page, patterns] of controlsByLesson) {
      openAt(id, page);
      render(<Lesson />);
      for (const pat of patterns) {
        expect(control(pat).getAttribute("data-notebook-interactive")).toBe("true");
      }
      cleanup();
      localStorage.clear();
    }
  });

  it("ningún trazado SVG contiene NaN o Infinity", () => {
    for (const [id, Lesson, pages] of LESSONS) {
      for (let page = 0; page < pages; page += 1) {
        openAt(id, page);
        const { container } = render(<Lesson />);
        for (let k = 0; k < 6; k += 1) {
          container.querySelectorAll("path").forEach((el) => {
            const d = el.getAttribute("d") ?? "";
            expect(d).not.toMatch(/NaN|Infinity/);
          });
          container.querySelectorAll("polygon").forEach((el) => {
            const pts = el.getAttribute("points") ?? "";
            expect(pts).not.toMatch(/NaN|Infinity/);
          });
          const next = screen.queryByRole("button", { name: "Paso siguiente" });
          if (!next || next.hasAttribute("disabled")) break;
          fireEvent.click(next);
        }
        cleanup();
      }
    }
  });
});
