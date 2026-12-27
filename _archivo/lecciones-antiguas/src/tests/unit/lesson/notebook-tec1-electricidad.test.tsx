import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import L38 from "@/components/lesson/notebook/tec1/L38Corriente";
import L39 from "@/components/lesson/notebook/tec1/L39Circuito";
import L40, { checkSchematic } from "@/components/lesson/notebook/tec1/L40Simbolos";
import L41, { checkStairs, lit } from "@/components/lesson/notebook/tec1/L41Interruptores";
import L42, { checkGarland, lampVoltage } from "@/components/lesson/notebook/tec1/L42SerieParalelo";
import L43, { checkBoard, simulate } from "@/components/lesson/notebook/tec1/L43Montaje";
import L44, { TOTAL, checkFuse } from "@/components/lesson/notebook/tec1/L44Seguridad";
import { notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);
const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

/** [id, lección, número de hojas]. */
const LESSONS = [
  ["tec1-38", L38, 3],
  ["tec1-39", L39, 2],
  ["tec1-40", L40, 3],
  ["tec1-41", L41, 3],
  ["tec1-42", L42, 3],
  ["tec1-43", L43, 3],
  ["tec1-44", L44, 3],
] as const;
const EXPLAIN_ONLY = LESSONS.slice(0, 2);
const WITH_RETO = LESSONS.slice(2);

const press = (el: HTMLElement, key: string, times = 1) => {
  for (let k = 0; k < times; k += 1) fireEvent.keyDown(el, { key });
};
const control = (name: RegExp | string) => screen.getByRole("button", { name });
const check = () => {
  fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
  return screen.getByRole("status").getAttribute("data-correct");
};
/** Cables del montaje: + con interruptor, interruptor con lámpara, lámpara con −, + con lámpara, interruptor con −, + con −. */
const wires = (...on: number[]) => Array.from({ length: 6 }, (_, k) => on.includes(k));

describe("Tecnología 1.º ESO; 06 Iniciación a la electricidad", () => {
  it("las siete lecciones del tema abren su libreta", () => {
    expect(notebookTopicForLesson("corriente-electrica-basica")).toBe("tec1-38");
    expect(notebookTopicForLesson("circuito-electrico-componentes")).toBe("tec1-39");
    expect(notebookTopicForLesson("simbolos-esquemas-electricos")).toBe("tec1-40");
    expect(notebookTopicForLesson("interruptores-pulsadores-lamparas")).toBe("tec1-41");
    expect(notebookTopicForLesson("circuitos-serie-paralelo-eso")).toBe("tec1-42");
    expect(notebookTopicForLesson("montaje-circuitos-sencillos")).toBe("tec1-43");
    expect(notebookTopicForLesson("seguridad-electrica-eso")).toBe("tec1-44");
  });

  it("cálculos del tema", () => {
    expect(lit(1, 2, 1, 1)).toBe(true);
    expect(lit(1, 2, 2, 1)).toBe(false);
    expect(lit(1, 1, 2, 2)).toBe(false);
    expect(lampVoltage("serie", 3)).toBe(1.5);
    expect(lampVoltage("serie", 2)).toBe(2.25);
    expect(lampVoltage("paralelo", 4)).toBe(4.5);
    expect(simulate(wires(0, 1, 2), true)).toEqual({ short: false, lit: true });
    expect(simulate(wires(0, 1, 2), false)).toEqual({ short: false, lit: false });
    expect(simulate(wires(5), false).short).toBe(true);
    expect(simulate(wires(0, 4), true).short).toBe(true);
    expect(TOTAL).toBe(10);
  });

  it("los retos del tema", () => {
    expect(checkSchematic([1, 2, 3]).ok).toBe(true);
    expect(checkSchematic([1, 0, 3]).message).toMatch(/sin símbolo/);
    expect(checkSchematic([2, 1, 3]).message).toMatch(/hueco 1 .* una lámpara/);
    expect(checkStairs(1, 2).ok).toBe(true);
    expect(checkStairs(2, 1).ok).toBe(true);
    expect(checkStairs(2, 2).message).toMatch(/borne b2/);
    expect(checkGarland("serie", 3).ok).toBe(true);
    expect(checkGarland("paralelo", 3).message).toMatch(/se funden/);
    expect(checkGarland("serie", 2).message).toMatch(/=\s2,25\sV,\smás\sde\s1,5/);
    expect(checkGarland("serie", 4).message).toMatch(/≈\s1,13\sV,\smenos\sde\s1,5/);
    expect(checkBoard(wires(0, 1, 2)).ok).toBe(true);
    expect(checkBoard(wires(0, 1, 2, 5)).message).toMatch(/Cortocircuito: con el interruptor abierto/);
    expect(checkBoard(wires(0, 1, 2, 4)).message).toMatch(/Cortocircuito: con el interruptor cerrado/);
    expect(checkBoard(wires(1, 2, 3)).message).toMatch(/aunque el interruptor esté abierto/);
    expect(checkBoard(wires(0, 1)).message).toMatch(/no luce/);
    expect(checkFuse(10).ok).toBe(true);
    expect(checkFuse(6).message).toMatch(/salta sin que haya/);
    expect(checkFuse(16).message).toMatch(/aguanta 12 A/);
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
    openAt("tec1-40", 2);
    render(<L40 />);
    press(control(/^hueco 1: /), "Enter", 1);
    press(control(/^hueco 2: /), "Enter", 2);
    press(control(/^hueco 3: /), "Enter", 3);
    expect(check()).toBe("true");
    cleanup();

    openAt("tec1-41", 2);
    render(<L41 />);
    press(control(/^cable desde a2: /), "Enter");
    expect(check()).toBe("true");
    cleanup();

    openAt("tec1-42", 2);
    render(<L42 />);
    press(control(/^montaje: /), "Enter");
    press(control(/^lámparas: /), "ArrowRight");
    expect(check()).toBe("true");
    cleanup();

    openAt("tec1-43", 2);
    render(<L43 />);
    for (const name of ["cable + con el interruptor: quitado", "cable interruptor con la lámpara: quitado", "cable lámpara con −: quitado"]) press(control(name), "Enter");
    press(control(/^interruptor: /), "Enter");
    expect(screen.getByRole("button", { name: "interruptor: cerrado" })).toBeTruthy();
    expect(check()).toBe("true");
    cleanup();

    openAt("tec1-44", 2);
    render(<L44 />);
    press(control(/^fusible: /), "Enter", 2);
    expect(control("fusible: 10 A")).toBeTruthy();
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

  it("las exploraciones interactivas de L38, L39 y L42 responden y actualizan su estado", () => {
    openAt("tec1-38", 2);
    render(<L38 />);
    fireEvent.click(screen.getByRole("button", { name: "Ir al paso 2" }));
    const plastic = screen.getByRole("button", { name: "Probar plástico" });
    expect(plastic.getAttribute("aria-pressed")).toBe("false");
    fireEvent.click(plastic);
    expect(plastic.getAttribute("aria-pressed")).toBe("true");
    expect(screen.getByText("AÍSLA")).toBeTruthy();
    cleanup();

    openAt("tec1-39", 1);
    render(<L39 />);
    fireEvent.click(screen.getByRole("button", { name: "Ir al paso 2" }));
    const motorBtn = screen.getByRole("button", { name: "Probar receptor motor" });
    expect(motorBtn.getAttribute("aria-pressed")).toBe("false");
    fireEvent.click(motorBtn);
    expect(motorBtn.getAttribute("aria-pressed")).toBe("true");
    expect(screen.getByText("receptor: movimiento")).toBeTruthy();
    cleanup();

    openAt("tec1-42", 1);
    render(<L42 />);
    const faultToggle = screen.getByRole("button", { name: "Fundir o reponer la segunda lámpara para comparar serie y paralelo" });
    expect(faultToggle.getAttribute("aria-pressed")).toBe("true");
    fireEvent.click(faultToggle);
    expect(faultToggle.getAttribute("aria-pressed")).toBe("false");
    expect(screen.getByText("serie: ambas lucen débiles")).toBeTruthy();
  });

  it("ningún path ni polygon del Tema 06 contiene NaN ni Infinity", () => {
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
