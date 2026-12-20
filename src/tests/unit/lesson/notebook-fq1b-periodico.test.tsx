import { statSync } from "node:fs";
import { join } from "node:path";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import L05, { blockOf, checkPlace, groupFrom } from "@/components/lesson/notebook/fq1b/L05Tabla";
import L06, { checkHalf, halfOfRef } from "@/components/lesson/notebook/fq1b/L06Propiedades";
import L07, { checkAlumina, ionCharge, netCharge } from "@/components/lesson/notebook/fq1b/L07Reactividad";
import { TEMA2_FQ1B_READY_SRCS } from "@/components/lesson/notebook/fq1b/tema2-sketches";
import { notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);
const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

const LESSONS = [
  ["fq1b-05", L05],
  ["fq1b-06", L06],
  ["fq1b-07", L07],
] as const;

const press = (el: HTMLElement, key: string, times = 1) => {
  for (let k = 0; k < times; k += 1) fireEvent.keyDown(el, { key });
};
const check = () => {
  fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
  return screen.getByRole("status").getAttribute("data-correct");
};

describe("Física y Química 1.º Bachillerato; 02 Sistema periódico", () => {
  it("las tres lecciones del tema abren su libreta", () => {
    expect(notebookTopicForLesson("organizacion-tabla-periodica-fb1")).toBe("fq1b-05");
    expect(notebookTopicForLesson("propiedades-periodicas-fb1")).toBe("fq1b-06");
    expect(notebookTopicForLesson("reactividad-estructura-electronica-fb1")).toBe("fq1b-07");
  });

  it("cálculos del tema", () => {
    expect(blockOf(8)).toBe("d");
    expect(groupFrom("p", 2, 5)).toBe(17);
    expect(groupFrom("d", 2, 6)).toBe(8);
    expect(groupFrom("s", 1)).toBe(1);
    expect(halfOfRef()).toBe(70);
    expect(ionCharge(16)).toBe(-2);
    expect(ionCharge(13)).toBe(3);
    expect(netCharge(2, 3)).toBe(0);
  });

  it("los retos del tema", () => {
    expect(checkPlace(4, 17).ok).toBe(true);
    expect(checkPlace(1, 5).message).toMatch(/no hay elemento/);
    expect(checkPlace(4, 7).message).toMatch(/bloque d/);
    expect(checkPlace(3, 17).message).toMatch(/Periodo 3/);
    expect(checkHalf(12).ok).toBe(true);
    expect(checkHalf(10).message).toMatch(/neón/);
    expect(checkHalf(8).message).toMatch(/anión/);
    expect(checkHalf(11).message).toMatch(/añade protones/);
    expect(checkHalf(13).message).toMatch(/quita protones/);
    expect(checkAlumina(2, 3).ok).toBe(true);
    expect(checkAlumina(1, 1).message).toMatch(/= \+1/);
    expect(checkAlumina(0, 2).message).toMatch(/los dos iones/);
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

  it("ningún reto se aprueba sin mover el dibujo", () => {
    for (const [id, Lesson] of LESSONS) {
      openAt(id, 2);
      render(<Lesson />);
      expect(check()).toBe("false");
      cleanup();
      localStorage.clear();
    }
  });

  it("el bromo se coloca con el teclado y pulsando su casilla", () => {
    openAt("fq1b-05", 2);
    render(<L05 />);
    press(screen.getByRole("button", { name: /^Ficha en el periodo/ }), "ArrowRight", 17);
    press(screen.getByRole("button", { name: /^Ficha en el periodo/ }), "ArrowLeft");
    press(screen.getByRole("button", { name: /^Ficha en el periodo/ }), "ArrowDown", 3);
    expect(check()).toBe("true");
    cleanup();
    localStorage.clear();

    openAt("fq1b-05", 2);
    render(<L05 />);
    fireEvent.click(screen.getByRole("button", { name: "Casilla periodo 1, grupo 18" }));
    expect(screen.getByText("Z = 2")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Casilla periodo 4, grupo 17" }));
    expect(screen.getByText("Z = 35")).toBeTruthy();
    expect(check()).toBe("true");
  });

  it("el ion y el óxido se construyen con el teclado y pulsando en la serie", () => {
    openAt("fq1b-06", 2);
    render(<L06 />);
    press(screen.getByRole("button", { name: "Elegir Z = 12" }), "Enter");
    expect(check()).toBe("true");
    cleanup();
    localStorage.clear();

    openAt("fq1b-06", 2);
    render(<L06 />);
    fireEvent.click(screen.getByRole("button", { name: "Elegir Z = 12" }));
    expect(check()).toBe("true");
    cleanup();

    openAt("fq1b-07", 2);
    render(<L07 />);
    press(screen.getByRole("button", { name: "Añadir aluminio" }), "Enter");
    press(screen.getByRole("button", { name: "Añadir oxígeno" }), "Enter", 3);
    press(screen.getByRole("button", { name: "Retirar oxígeno 3" }), "Enter");
    expect(check()).toBe("true");
  });

  it("sin cuadros de texto en la página de reto", () => {
    for (const [id, Lesson] of LESSONS) {
      openAt(id, 2);
      render(<Lesson />);
      expect(screen.queryAllByRole("textbox")).toHaveLength(0);
      cleanup();
      localStorage.clear();
    }
  });

  it("los PNG reutilizados existen en public y pesan menos de 150 KB", () => {
    for (const src of Object.values(TEMA2_FQ1B_READY_SRCS)) {
      const abs = join(process.cwd(), "public", src.replace(/^\//, ""));
      const stat = statSync(abs);
      expect(stat.isFile()).toBe(true);
      expect(stat.size).toBeGreaterThan(0);
      expect(stat.size).toBeLessThan(150 * 1024);
    }
  });

  it("geometría SVG libre de NaN e Infinity en todas las hojas", () => {
    const attrs = ["d", "x1", "y1", "x2", "y2", "points"] as const;
    for (const [id, Lesson] of LESSONS) {
      for (let page = 0; page < 3; page += 1) {
        openAt(id, page);
        const { container } = render(<Lesson />);
        for (const el of Array.from(container.querySelectorAll("svg *"))) {
          for (const attr of attrs) {
            const v = el.getAttribute(attr);
            if (v !== null) expect(v).not.toMatch(/NaN|Infinity/);
          }
        }
        cleanup();
      }
    }
  });
});
