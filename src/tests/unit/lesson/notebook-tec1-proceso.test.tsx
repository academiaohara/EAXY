import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import L01 from "@/components/lesson/notebook/tec1/L01Necesidades";
import L02 from "@/components/lesson/notebook/tec1/L02Historia";
import L03 from "@/components/lesson/notebook/tec1/L03Ciencia";
import L04, { checkHolder, fits } from "@/components/lesson/notebook/tec1/L04Problema";
import L05 from "@/components/lesson/notebook/tec1/L05Fases";
import L06, { checkPlan, finish, loads } from "@/components/lesson/notebook/tec1/L06Planificacion";
import L07, { checkRack, total } from "@/components/lesson/notebook/tec1/L07Presupuesto";
import { euros } from "@/components/lesson/notebook/tec1/piezas";
import { notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);
const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

/** [id, lección, número de hojas, tiene reto] */
const LESSONS = [
  ["tec1-01", L01, 3, false],
  ["tec1-02", L02, 2, false],
  ["tec1-03", L03, 2, false],
  ["tec1-04", L04, 3, true],
  ["tec1-05", L05, 2, false],
  ["tec1-06", L06, 3, true],
  ["tec1-07", L07, 3, true],
] as const;

const press = (el: HTMLElement, key: string, times = 1) => {
  for (let k = 0; k < times; k += 1) fireEvent.keyDown(el, { key });
};
const control = (name: RegExp) => screen.getByRole("button", { name });
const check = () => {
  fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
  return screen.getByRole("status").getAttribute("data-correct");
};

describe("Tecnología 1.º ESO · 01 La tecnología y el proceso tecnológico", () => {
  it("las siete lecciones del tema abren su libreta", () => {
    expect(notebookTopicForLesson("que-es-tecnologia-necesidades")).toBe("tec1-01");
    expect(notebookTopicForLesson("historia-tecnologia-evolucion")).toBe("tec1-02");
    expect(notebookTopicForLesson("ciencia-tecnica-tecnologia-ingenieria")).toBe("tec1-03");
    expect(notebookTopicForLesson("problemas-necesidades-informacion")).toBe("tec1-04");
    expect(notebookTopicForLesson("fases-proyecto-tecnologico")).toBe("tec1-05");
    expect(notebookTopicForLesson("planificacion-reparto-tareas")).toBe("tec1-06");
    expect(notebookTopicForLesson("presupuesto-evaluacion-mejora")).toBe("tec1-07");
  });

  it("cálculos del tema", () => {
    expect(fits(4, 3)).toBe(true);
    expect(fits(5, 2)).toBe(false);
    expect(loads([0, 1, 1, 0, 2, 2])).toEqual([6, 6, 6]);
    expect(finish([0, 0, 0, 0, 0, 0])).toBe(18);
    expect(total(3, 25)).toBe(22.55);
    expect(total(4, 25)).toBe(26.4);
    expect(euros(22.55)).toBe("22,55 €");
  });

  it("los retos del tema", () => {
    expect(checkHolder(4, 3).ok).toBe(true);
    expect(checkHolder(5, 2).message).toMatch(/restricción/);
    expect(checkHolder(3, 3).message).toMatch(/requisito/);
    expect(checkPlan([0, 1, 1, 0, 2, 2]).ok).toBe(true);
    expect(checkPlan([0, 0, 0, 0, 0, 0]).message).toMatch(/Alba, con 18 h/);
    expect(checkRack(3, 25).ok).toBe(true);
    expect(checkRack(3, 20).message).toMatch(/no cuelgan/);
    expect(checkRack(2, 25).message).toMatch(/necesitan 3 listones/);
    expect(checkRack(4, 25).message).toMatch(/Te pasas/);
    expect(checkRack(3, 28).message).toMatch(/sobran 3 ganchos/);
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

  it("las lecciones sin práctica no tienen pregunta", () => {
    for (const [id, Lesson, sheets, hasReto] of LESSONS) {
      if (hasReto) continue;
      for (let page = 0; page < sheets; page += 1) {
        openAt(id, page);
        render(<Lesson />);
        expect(screen.queryByRole("button", { name: "Comprobar construcción" })).toBeNull();
        cleanup();
      }
    }
  });

  it("ningún reto se aprueba sin mover el dibujo", () => {
    for (const [id, Lesson, , hasReto] of LESSONS) {
      if (!hasReto) continue;
      openAt(id, 2);
      render(<Lesson />);
      expect(check()).toBe("false");
      cleanup();
      localStorage.clear();
    }
  });

  it("los tres retos se resuelven con el teclado", () => {
    openAt("tec1-04", 2);
    render(<L04 />);
    press(control(/^columnas: /), "ArrowRight", 3);
    press(control(/^filas: /), "ArrowRight", 2);
    expect(check()).toBe("true");
    cleanup();

    openAt("tec1-06", 2);
    render(<L06 />);
    press(control(/^lijar, /), "Enter");
    press(control(/^taladrar, /), "Enter");
    press(control(/^planos, /), "Enter", 2);
    press(control(/^memoria, /), "Enter", 2);
    expect(check()).toBe("true");
    cleanup();

    openAt("tec1-07", 2);
    render(<L07 />);
    press(control(/^listones: /), "ArrowRight", 3);
    press(control(/^ganchos: /), "ArrowRight", 25);
    expect(check()).toBe("true");
  });

  it("ninguna página de reto contiene campos textbox", () => {
    for (const [id, Lesson, , hasReto] of LESSONS) {
      if (!hasReto) continue;
      openAt(id, 2);
      render(<Lesson />);
      expect(screen.queryByRole("textbox")).toBeNull();
      cleanup();
    }
  });

  it("las exploraciones interactivas de L01, L02, L03 y L05 responden y actualizan su estado", () => {
    openAt("tec1-01", 0);
    render(<L01 />);
    const sealBtn = control(/cinta termosellada/);
    expect(sealBtn).toHaveAttribute("aria-pressed", "false");
    fireEvent.click(sealBtn);
    expect(sealBtn).toHaveAttribute("aria-pressed", "true");
    cleanup();

    openAt("tec1-02", 1);
    render(<L02 />);
    const neoBtn = control(/Neolítico/);
    fireEvent.click(neoBtn);
    expect(screen.getByText(/Neolítico · Agricultura/)).toBeInTheDocument();
    cleanup();

    openAt("tec1-03", 0);
    render(<L03 />);
    const keyBtn = control(/piedra clave central/);
    expect(keyBtn).toHaveAttribute("aria-pressed", "false");
    fireEvent.click(keyBtn);
    expect(keyBtn).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByText("Sin clave: el arco cede")).toBeInTheDocument();
    cleanup();

    openAt("tec1-05", 0);
    render(<L05 />);
    const failBtn = control(/Simular un fallo en la evaluación/);
    expect(failBtn).toHaveAttribute("aria-pressed", "false");
    fireEvent.click(failBtn);
    expect(failBtn).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByText("Iteración activa")).toBeInTheDocument();
  });

  it("ningún path ni polygon de las siete lecciones contiene NaN ni Infinity", () => {
    for (const [id, Lesson, sheets] of LESSONS) {
      for (let page = 0; page < sheets; page += 1) {
        openAt(id, page);
        const { container } = render(<Lesson />);
        for (const el of container.querySelectorAll("path")) {
          const d = el.getAttribute("d") ?? "";
          expect(d).not.toMatch(/NaN|Infinity/);
        }
        for (const el of container.querySelectorAll("polygon")) {
          const pts = el.getAttribute("points") ?? "";
          expect(pts).not.toMatch(/NaN|Infinity/);
        }
        cleanup();
      }
    }
  });
});
