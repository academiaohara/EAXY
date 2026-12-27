import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import L45 from "@/components/lesson/notebook/tec1/L45Algoritmos";
import L46, { WORLD as W46, checkSequence } from "@/components/lesson/notebook/tec1/L46Secuencias";
import L47, { BOXES, checkFlow } from "@/components/lesson/notebook/tec1/L47Diagramas";
import L48, { checkScore, raise, trace } from "@/components/lesson/notebook/tec1/L48Variables";
import L49, { WORLD as W49, checkDecision } from "@/components/lesson/notebook/tec1/L49Condiciones";
import L50, { checkLoop } from "@/components/lesson/notebook/tec1/L50Bucles";
import L51, { BUGGY, checkDebug } from "@/components/lesson/notebook/tec1/L51Depuracion";
import { repeat, run, runConditional, turn, type Cmd } from "@/components/lesson/notebook/tec1/robot";
import { notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);
const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

/** [id, lección, número de hojas]. */
const LESSONS = [
  ["tec1-45", L45, 3],
  ["tec1-46", L46, 3],
  ["tec1-47", L47, 3],
  ["tec1-48", L48, 3],
  ["tec1-49", L49, 3],
  ["tec1-50", L50, 3],
  ["tec1-51", L51, 3],
] as const;
const EXPLAIN_ONLY = LESSONS.slice(0, 1);
const WITH_RETO = LESSONS.slice(1);

const press = (el: HTMLElement, key: string, times = 1) => {
  for (let k = 0; k < times; k += 1) fireEvent.keyDown(el, { key });
};
const control = (name: RegExp | string) => screen.getByRole("button", { name });
const check = () => {
  fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
  return screen.getByRole("status").getAttribute("data-correct");
};
const prog = (s: string) => s.split("") as Cmd[];
const SOLUTION_46 = prog("LAARAAARALAALAA");

describe("Tecnología 1.º ESO; 07 Pensamiento computacional", () => {
  it("las siete lecciones del tema abren su libreta", () => {
    expect(notebookTopicForLesson("algoritmos-concepto")).toBe("tec1-45");
    expect(notebookTopicForLesson("secuencias-instrucciones-robot")).toBe("tec1-46");
    expect(notebookTopicForLesson("diagramas-flujo-eso")).toBe("tec1-47");
    expect(notebookTopicForLesson("variables-datos-iniciacion")).toBe("tec1-48");
    expect(notebookTopicForLesson("condiciones-decisiones-eso")).toBe("tec1-49");
    expect(notebookTopicForLesson("repeticiones-bucles-eso")).toBe("tec1-50");
    expect(notebookTopicForLesson("bloques-creacion-depuracion")).toBe("tec1-51");
  });

  it("cálculos del tema", () => {
    expect(turn(0, "L")).toBe(3);
    expect(turn(3, "R")).toBe(0);
    expect(run(W46, SOLUTION_46).atGoal).toBe(true);
    expect(run(W46, prog("AAA")).crashed).toBe(true);
    expect(trace([0, 1, 2])).toEqual([0, 10, 20, 16]);
    expect(raise([1, 2, 0], 2)).toEqual([1, 0, 2]);
    expect(raise([1, 2, 0], 0)).toEqual([2, 0, 1]);
    expect(runConditional(W49, 6, "L").atGoal).toBe(true);
    expect(runConditional(W49, 13, "R").atGoal).toBe(true);
    expect(runConditional(W49, 6, "R").atGoal).toBe(false);
    expect(repeat(prog("AL"), 3)).toEqual(prog("ALALAL"));
  });

  it("los retos del tema", () => {
    expect(checkSequence(SOLUTION_46).ok).toBe(true);
    expect(checkSequence([]).message).toMatch(/vacío/);
    expect(checkSequence(prog("AAA")).message).toMatch(/bloque 2 .* muro/);
    expect(checkSequence(prog("A")).message).toMatch(/no está en la meta/);
    expect(checkFlow(BOXES.map((b) => b.answer as 0 | 1 | 2 | 3)).ok).toBe(true);
    expect(checkFlow([1, 1, 2, 3, 3, 0]).message).toMatch(/«leer las notas a y b» no va en rectángulo/);
    expect(checkScore([0, 1, 2]).ok).toBe(true);
    expect(checkScore([1, 2, 0]).message).toMatch(/0 → 0 → −4 → 6 y acaba en 6/);
    expect(checkDecision(6, "L").ok).toBe(true);
    expect(checkDecision(6, "R").message).toMatch(/no está en la meta/);
    expect(checkLoop(prog("ALAR"), 4).ok).toBe(true);
    expect(checkLoop(prog("LARA"), 4).message).toMatch(/serían 16 bloques/);
    expect(checkLoop([], 4).message).toMatch(/vacío/);
    expect(checkLoop(prog("A"), 4).message).toMatch(/repetición 2 .* muro/);
    expect(checkLoop(prog("ALAR"), 3).message).toMatch(/peldaños/);
    expect(checkDebug(BUGGY).message).toMatch(/bloque 8/);
    expect(checkDebug(BUGGY.map((c, k) => (k === 6 ? "L" : c))).message).toMatch(/un solo bloque/);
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

  it("las lecciones de explicación no llevan reto", () => {
    for (const [id, Lesson, pages] of EXPLAIN_ONLY) {
      for (let page = 0; page < pages; page += 1) {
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
    const add: Record<Cmd, string> = { A: "añadir avanzar", L: "añadir girar a la izquierda", R: "añadir girar a la derecha" };

    openAt("tec1-46", 2);
    render(<L46 />);
    for (const c of SOLUTION_46) press(control(add[c]), "Enter");
    expect(check()).toBe("true");
    cleanup();

    openAt("tec1-47", 2);
    render(<L47 />);
    press(control(/^caja «leer las notas a y b»/), "Enter", 2);
    press(control(/^caja «¿m ≥ 5\?»/), "Enter", 1);
    press(control(/^caja «escribir «aprobado»»/), "Enter", 2);
    press(control(/^caja «escribir «suspenso»»/), "Enter", 2);
    press(control(/^caja «fin»/), "Enter", 3);
    expect(check()).toBe("true");
    cleanup();

    openAt("tec1-48", 2);
    render(<L48 />);
    press(control(/^línea 4: /), "Enter");
    press(control(/^línea 3: /), "Enter");
    expect(check()).toBe("true");
    cleanup();

    openAt("tec1-49", 2);
    render(<L49 />);
    press(control(/^giro: /), "Enter");
    press(control(/^repeticiones: /), "ArrowRight", 5);
    expect(check()).toBe("true");
    cleanup();

    openAt("tec1-50", 2);
    render(<L50 />);
    for (const c of prog("ALAR")) press(control(add[c]), "Enter");
    press(control(/^repeticiones: /), "ArrowRight", 3);
    expect(check()).toBe("true");
    cleanup();

    openAt("tec1-51", 2);
    render(<L51 />);
    press(control(/^bloque 7: /), "Enter", 2);
    expect(control("bloque 7: girar a la izquierda")).toBeTruthy();
    expect(check()).toBe("true");
  });

  it("ninguna página de reto contiene campos textbox", () => {
    for (const [id, Lesson] of WITH_RETO) {
      openAt(id, 2);
      render(<Lesson />);
      expect(screen.queryAllByRole("textbox")).toHaveLength(0);
      cleanup();
    }
  });

  it("las exploraciones interactivas de L45, L47 y L49 responden y actualizan su estado", () => {
    openAt("tec1-45", 1);
    render(<L45 />);
    fireEvent.click(screen.getByRole("button", { name: "Ir al paso 2" }));
    const vagueBtn = screen.getByRole("button", { name: "Comparar instrucción precisa frente a instrucción vaga" });
    expect(vagueBtn.getAttribute("aria-pressed")).toBe("false");
    fireEvent.click(vagueBtn);
    expect(vagueBtn.getAttribute("aria-pressed")).toBe("true");
    expect(screen.getByText("vago · ? g")).toBeTruthy();
    cleanup();

    openAt("tec1-47", 1);
    render(<L47 />);
    fireEvent.click(screen.getByRole("button", { name: "Ir al paso 2" }));
    const passBtn = screen.getByRole("button", { name: "Probar con notas aprobadas o suspensas" });
    expect(passBtn.getAttribute("aria-pressed")).toBe("false");
    fireEvent.click(passBtn);
    expect(passBtn.getAttribute("aria-pressed")).toBe("true");
    expect(screen.getByText("Notas: 8 y 6 (m = 7)")).toBeTruthy();
    cleanup();

    openAt("tec1-49", 0);
    render(<L49 />);
    fireEvent.click(screen.getByRole("button", { name: "Ir al paso 2" }));
    const wallBtn = screen.getByRole("button", { name: "Simular muro delante o camino libre" });
    expect(wallBtn.getAttribute("aria-pressed")).toBe("true");
    fireEvent.click(wallBtn);
    expect(wallBtn.getAttribute("aria-pressed")).toBe("false");
    expect(screen.getByText("camino elegido: no → avanzar")).toBeTruthy();
  });

  it("ningún path ni polygon del Tema 07 contiene NaN ni Infinity", () => {
    for (const [id, Lesson, pages] of LESSONS) {
      for (let page = 0; page < pages; page += 1) {
        openAt(id, page);
        const { container } = render(<Lesson />);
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
