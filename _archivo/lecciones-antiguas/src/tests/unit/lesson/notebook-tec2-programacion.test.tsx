import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import L39, { checkFlowchartShapes } from "@/components/lesson/notebook/tec2/L39AlgoritmosDiagramas";
import L40, { checkVarProgram } from "@/components/lesson/notebook/tec2/L40VariablesTipos";
import L41, { checkOperatorsBench } from "@/components/lesson/notebook/tec2/L41Operadores";
import L42, { checkThermostat } from "@/components/lesson/notebook/tec2/L42Condiciones";
import L43, { checkLoopBench } from "@/components/lesson/notebook/tec2/L43Bucles";
import L44, { checkFunctionBench, toFahrenheit } from "@/components/lesson/notebook/tec2/L44Funciones";
import L45, { checkDebugBench } from "@/components/lesson/notebook/tec2/L45Depuracion";
import L46, { checkGuessProject } from "@/components/lesson/notebook/tec2/L46AdivinaNumero";
import { LESSON_NOTEBOOKS, notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);
const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

const LESSONS = [
  ["tec2-39", L39, 4],
  ["tec2-40", L40, 4],
  ["tec2-41", L41, 4],
  ["tec2-42", L42, 4],
  ["tec2-43", L43, 4],
  ["tec2-44", L44, 4],
  ["tec2-45", L45, 4],
  ["tec2-46", L46, 4],
] as const;

const control = (name: RegExp | string) => screen.getByRole("button", { name });
const check = () => {
  fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
  return screen.getByRole("status").getAttribute("data-correct");
};

describe("Tecnología 2.º ESO; 06 Programación", () => {
  it("las ocho lecciones del tema abren su libreta y están registradas", () => {
    expect(notebookTopicForLesson("algoritmos-diagramas-2eso")).toBe("tec2-39");
    expect(notebookTopicForLesson("variables-tipos-datos-2eso")).toBe("tec2-40");
    expect(notebookTopicForLesson("operadores-2eso")).toBe("tec2-41");
    expect(notebookTopicForLesson("condiciones-2eso")).toBe("tec2-42");
    expect(notebookTopicForLesson("bucles-2eso")).toBe("tec2-43");
    expect(notebookTopicForLesson("funciones-2eso")).toBe("tec2-44");
    expect(notebookTopicForLesson("depuracion-pruebas-2eso")).toBe("tec2-45");
    expect(notebookTopicForLesson("proyecto-adivina-numero-2eso")).toBe("tec2-46");
    for (const [id] of LESSONS) expect(LESSON_NOTEBOOKS).toContain(id);
  });

  it("cálculos y retos del tema", () => {
    expect(toFahrenheit(0)).toBe(32);
    expect(toFahrenheit(100)).toBe(212);

    expect(checkFlowchartShapes(0, 1, 2, 3).ok).toBe(true);
    expect(checkFlowchartShapes(2, 1, 2, 3).message).toMatch(/óvalo/);

    expect(checkVarProgram(2, 1, 1).ok).toBe(true);
    expect(checkVarProgram(0, 1, 1).message).toMatch(/espacios/);

    expect(checkOperatorsBench(1, 1, true).ok).toBe(true);
    expect(checkOperatorsBench(0, 1, true).message).toMatch(/5/);

    expect(checkThermostat(1, 1, true).ok).toBe(true);
    expect(checkThermostat(0, 1, true).message).toMatch(/temp < 18/);

    expect(checkLoopBench(1, 1, true).ok).toBe(true);
    expect(checkLoopBench(1, 0, true).message).toMatch(/8 vueltas/);

    expect(checkFunctionBench(2, true, true).ok).toBe(true);
    expect(checkFunctionBench(0, true, true).message).toMatch(/212/);

    expect(checkDebugBench(true, 2, 1).ok).toBe(true);
    expect(checkDebugBench(true, 0, 1).message).toMatch(/lógico/);

    expect(checkGuessProject(1, 1, true, true).ok).toBe(true);
    expect(checkGuessProject(0, 1, true, true).message).toMatch(/50/);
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

  it("ningún reto se aprueba sin mover el dibujo, ni usa textbox, ni genera NaN en SVG", () => {
    for (const [id, Lesson, pages] of LESSONS) {
      openAt(id, pages - 1);
      const { container } = render(<Lesson />);
      expect(screen.queryAllByRole("textbox")).toHaveLength(0);
      for (const el of container.querySelectorAll("svg *")) {
        for (const attr of Array.from(el.attributes)) {
          expect(attr.value).not.toMatch(/NaN|Infinity/);
        }
      }
      expect(check()).toBe("false");
      cleanup();
    }
  });

  it("cada reto se resuelve manipulando sus controles SVG interactivos", () => {
    // L39 (initial 2, 2, 1, 0 -> 0, 1, 2, 3)
    openAt("tec2-39", 3);
    render(<L39 />);
    fireEvent.click(control(/Cambiar figura de Inicio/));
    fireEvent.click(control(/Cambiar figura de Inicio/));
    fireEvent.click(control(/Cambiar figura de Leer nota/));
    fireEvent.click(control(/Cambiar figura de Leer nota/));
    fireEvent.click(control(/Cambiar figura de Leer nota/));
    fireEvent.click(control(/Cambiar figura de cálculo/));
    fireEvent.click(control(/Cambiar figura de decisión/));
    fireEvent.click(control(/Cambiar figura de decisión/));
    fireEvent.click(control(/Cambiar figura de decisión/));
    expect(check()).toBe("true");
    cleanup();

    // L40 (initial 0, 0, 0 -> 2, 1, 1)
    openAt("tec2-40", 3);
    render(<L40 />);
    fireEvent.click(control(/Cambiar nombre de variable/));
    fireEvent.click(control(/Cambiar nombre de variable/));
    fireEvent.click(control(/Cambiar tipo de dato/));
    fireEvent.click(control(/Cambiar orden de operaciones/));
    expect(check()).toBe("true");
    cleanup();

    // L41 (initial 0, 0, false -> 1, 1, true)
    openAt("tec2-41", 3);
    render(<L41 />);
    fireEvent.click(control(/Cambiar resultado de 29/));
    fireEvent.click(control(/Cambiar expresión lógica/));
    fireEvent.click(control(/Cambiar entre asignación/));
    expect(check()).toBe("true");
    cleanup();

    // L42
    openAt("tec2-42", 3);
    render(<L42 />);
    fireEvent.click(control(/Cambiar condición de calefacción/));
    fireEvent.click(control(/Cambiar condición de ventilación/));
    fireEvent.click(control(/Cambiar número de ramas/));
    expect(check()).toBe("true");
    cleanup();

    // L43
    openAt("tec2-43", 3);
    render(<L43 />);
    fireEvent.click(control(/Cambiar tipo de bucle/));
    fireEvent.click(control(/Cambiar número de vueltas/));
    fireEvent.click(control(/Añadir o quitar actualización/));
    expect(check()).toBe("true");
    cleanup();

    // L44
    openAt("tec2-44", 3);
    render(<L44 />);
    fireEvent.click(control(/Cambiar argumento celsius/));
    fireEvent.click(control(/Cambiar argumento celsius/));
    fireEvent.click(control(/Cambiar rol de celsius/));
    fireEvent.click(control(/Cambiar estrategia de reutilización/));
    expect(check()).toBe("true");
    cleanup();

    // L45
    openAt("tec2-45", 3);
    render(<L45 />);
    fireEvent.click(control(/Corregir regla de año bisiesto/));
    fireEvent.click(control(/Cambiar tipo de error/));
    fireEvent.click(control(/Cambiar tipo de error/));
    fireEvent.click(control(/Cambiar conjunto de pruebas/));
    expect(check()).toBe("true");
    cleanup();

    // L46
    openAt("tec2-46", 3);
    render(<L46 />);
    fireEvent.click(control(/Cambiar primer intento/));
    fireEvent.click(control(/Cambiar máximo de intentos/));
    fireEvent.click(control(/Cambiar tipo de bucle/));
    fireEvent.click(control(/Activar o desactivar incremento/));
    expect(check()).toBe("true");
    cleanup();
  });
});
