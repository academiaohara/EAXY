import { existsSync, statSync } from "node:fs";
import path from "node:path";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import L51, { checkAphelion, sweptArea } from "@/components/lesson/notebook/fq1b/L51Kepler";
import L52, { checkNull, fields } from "@/components/lesson/notebook/fq1b/L52Campo";
import L53, { checkOrbit, otherApsis } from "@/components/lesson/notebook/fq1b/L53Satelites";
import L54, { checkLaunch, maxHeight } from "@/components/lesson/notebook/fq1b/L54Energia";
import { miles } from "@/components/lesson/notebook/fq1b/gravedad";
import { TEMA12_FQ1B_READY_SRCS } from "@/components/lesson/notebook/fq1b/tema12-sketches";
import { notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);
const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

const LESSONS = [
  ["fq1b-51", L51],
  ["fq1b-52", L52],
  ["fq1b-53", L53],
  ["fq1b-54", L54],
] as const;

const press = (el: HTMLElement, key: string, times = 1) => {
  for (let k = 0; k < times; k += 1) fireEvent.keyDown(el, { key });
};
const control = (name: RegExp) => screen.getByRole("button", { name });
const check = () => {
  fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
  return screen.getByRole("status").getAttribute("data-correct");
};

describe("Física y Química 1.º Bachillerato; 12 Fuerzas gravitatorias", () => {
  it("las cuatro lecciones del tema abren su libreta", () => {
    expect(notebookTopicForLesson("leyes-kepler-fb1")).toBe("fq1b-51");
    expect(notebookTopicForLesson("gravitacion-universal-campo-fb1")).toBe("fq1b-52");
    expect(notebookTopicForLesson("satelites-orbitas-fb1")).toBe("fq1b-53");
    expect(notebookTopicForLesson("energia-gravitatoria-fb1")).toBe("fq1b-54");
  });

  it("cálculos del tema", () => {
    expect(sweptArea(2, 24)).toBe(24);
    expect(sweptArea(6, 8)).toBe(24);
    expect(fields(90)).toEqual({ earth: 100, moon: 100 });
    expect(otherApsis(5)).toBe(16000);
    expect(otherApsis(7.5)).toBe(Infinity);
    expect(maxHeight(4)).toBe(2000);
    expect(maxHeight(6)).toBe(Infinity);
    expect(miles(345600)).toBe("345 600");
  });

  it("los retos del tema", () => {
    expect(checkAphelion(8).ok).toBe(true);
    expect(checkAphelion(6).message).toMatch(/despacio/);
    expect(checkNull(90).ok).toBe(true);
    expect(checkNull(70).message).toMatch(/la Tierra: acércate a la Luna/);
    expect(checkNull(95).message).toMatch(/la Luna: acércate a la Tierra/);
    expect(checkOrbit(5).ok).toBe(true);
    expect(checkOrbit(3).message).toMatch(/choca/);
    expect(checkOrbit(4.5).message).toMatch(/se queda corto/);
    expect(checkOrbit(6).message).toMatch(/se aleja/);
    expect(checkLaunch(4).ok).toBe(true);
    expect(checkLaunch(3).message).toMatch(/más rápido/);
    expect(checkLaunch(6).message).toMatch(/escape/);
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

  it("ninguna hoja de práctica tiene campos de texto para responder", () => {
    for (const [id, Lesson] of LESSONS) {
      openAt(id, 2);
      render(<Lesson />);
      expect(screen.queryAllByRole("textbox")).toHaveLength(0);
      cleanup();
      localStorage.clear();
    }
  });

  it("las imágenes PNG reutilizadas existen en public/ y pesan menos de 150 KB", () => {
    for (const src of Object.values(TEMA12_FQ1B_READY_SRCS)) {
      const file = path.join(process.cwd(), "public", src.replace(/^\//, ""));
      expect(existsSync(file)).toBe(true);
      expect(statSync(file).size).toBeLessThan(150 * 1024);
    }
  });

  it("los gráficos SVG no contienen NaN ni Infinity en ningún paso", () => {
    const geomAttrs = ["d", "x1", "y1", "x2", "y2", "points", "cx", "cy", "r", "rx", "ry", "width", "height"];
    for (const [id, Lesson] of LESSONS) {
      for (let page = 0; page < 3; page += 1) {
        openAt(id, page);
        const { container } = render(<Lesson />);
        for (let k = 0; k < 6; k += 1) {
          for (const el of container.querySelectorAll("svg *")) {
            for (const attr of geomAttrs) {
              const val = el.getAttribute(attr);
              if (val !== null) expect(val).not.toMatch(/NaN|Infinity/);
            }
          }
          const next = screen.queryByRole("button", { name: "Paso siguiente" });
          if (!next || next.hasAttribute("disabled")) break;
          fireEvent.click(next);
        }
        cleanup();
      }
    }
  });

  it("el cometa y la nave se resuelven con el teclado", () => {
    openAt("fq1b-51", 2);
    render(<L51 />);
    press(control(/^velocidad en el afelio: /), "ArrowRight", 6);
    expect(check()).toBe("true");
    cleanup();

    openAt("fq1b-52", 2);
    render(<L52 />);
    press(control(/^posición de la nave: /), "ArrowRight", 8);
    expect(check()).toBe("true");
  });

  it("el satélite y el lanzamiento se resuelven con el teclado", () => {
    openAt("fq1b-53", 2);
    render(<L53 />);
    press(control(/^velocidad: /), "ArrowRight", 8);
    expect(check()).toBe("true");
    cleanup();

    openAt("fq1b-54", 2);
    render(<L54 />);
    press(control(/^velocidad de lanzamiento: /), "ArrowRight", 12);
    expect(check()).toBe("true");
  });
});
