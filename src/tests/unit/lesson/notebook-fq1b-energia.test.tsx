import { existsSync, statSync } from "node:fs";
import path from "node:path";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import L46, { checkSpring, springWork } from "@/components/lesson/notebook/fq1b/L46Trabajo";
import L47, { brakingDistance, checkBrake, kinetic } from "@/components/lesson/notebook/fq1b/L47Cinetica";
import L48, { checkLauncher, elasticEnergy, launchHeight } from "@/components/lesson/notebook/fq1b/L48Potencial";
import L49, { checkLoop, topSpeed2 } from "@/components/lesson/notebook/fq1b/L49Conservacion";
import L50, { checkLift, liftTime, usefulPower } from "@/components/lesson/notebook/fq1b/L50Potencia";
import { TEMA11_FQ1B_READY_SRCS } from "@/components/lesson/notebook/fq1b/tema11-sketches";
import { notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);
const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

const LESSONS = [
  ["fq1b-46", L46],
  ["fq1b-47", L47],
  ["fq1b-48", L48],
  ["fq1b-49", L49],
  ["fq1b-50", L50],
] as const;

const press = (el: HTMLElement, key: string, times = 1) => {
  for (let k = 0; k < times; k += 1) fireEvent.keyDown(el, { key });
};
const control = (name: RegExp) => screen.getByRole("button", { name });
const check = () => {
  fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
  return screen.getByRole("status").getAttribute("data-correct");
};

describe("Física y Química 1.º Bachillerato; 11 Trabajo, energía y potencia", () => {
  it("las cinco lecciones del tema abren su libreta", () => {
    expect(notebookTopicForLesson("trabajo-fuerza-fb1")).toBe("fq1b-46");
    expect(notebookTopicForLesson("energia-cinetica-teorema-fb1")).toBe("fq1b-47");
    expect(notebookTopicForLesson("energia-potencial-fuerzas-conservativas-fb1")).toBe("fq1b-48");
    expect(notebookTopicForLesson("conservacion-energia-mecanica-fb1")).toBe("fq1b-49");
    expect(notebookTopicForLesson("potencia-rendimiento-fb1")).toBe("fq1b-50");
  });

  it("cálculos del tema", () => {
    expect(springWork(0.2)).toBe(8);
    expect(springWork(0.1)).toBe(2);
    expect(kinetic).toBe(200000);
    expect(brakingDistance(5000)).toBe(40);
    expect(elasticEnergy(0.1)).toBe(10);
    expect(launchHeight(0.1)).toBe(2);
    expect(launchHeight(0.2)).toBe(8);
    expect(topSpeed2(12.5)).toBe(50);
    expect(topSpeed2(8)).toBeLessThan(0);
    expect(usefulPower).toBe(1600);
    expect(liftTime(320)).toBe(20);
  });

  it("los retos del tema", () => {
    expect(checkSpring(0.2).ok).toBe(true);
    expect(checkSpring(0.1).message).toMatch(/Comprime más/);
    expect(checkBrake(5000).ok).toBe(true);
    expect(checkBrake(4000).message).toMatch(/choca/);
    expect(checkBrake(8000).message).toMatch(/antes del obstáculo/);
    expect(checkLauncher(0.1).ok).toBe(true);
    expect(checkLauncher(0.15).message).toMatch(/Te has pasado/);
    expect(checkLoop(12.5).ok).toBe(true);
    expect(checkLoop(8).message).toMatch(/ni siquiera/);
    expect(checkLoop(11).message).toMatch(/despega/);
    expect(checkLoop(15).message).toMatch(/más bajo/);
    expect(checkLift(320).ok).toBe(true);
    expect(checkLift(400).message).toMatch(/Demasiada/);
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
    for (const src of Object.values(TEMA11_FQ1B_READY_SRCS)) {
      const file = path.join(process.cwd(), "public", src.replace(/^\//, ""));
      expect(existsSync(file)).toBe(true);
      expect(statSync(file).size).toBeLessThan(150 * 1024);
    }
  });

  it("los gráficos SVG no contienen NaN ni Infinity en ningún paso", () => {
    const geomAttrs = ["d", "x1", "y1", "x2", "y2", "points", "cx", "cy", "r", "width", "height"];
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

  it("el muelle, la frenada y el lanzador se resuelven con el teclado", () => {
    openAt("fq1b-46", 2);
    render(<L46 />);
    press(control(/^compresión: /), "ArrowRight", 10);
    expect(check()).toBe("true");
    cleanup();

    openAt("fq1b-47", 2);
    render(<L47 />);
    press(control(/^fuerza de frenado: /), "ArrowRight", 8);
    expect(check()).toBe("true");
    cleanup();

    openAt("fq1b-48", 2);
    render(<L48 />);
    press(control(/^compresión: /), "ArrowRight", 10);
    expect(check()).toBe("true");
  });

  it("el rizo y el montacargas se resuelven con el teclado", () => {
    openAt("fq1b-49", 2);
    render(<L49 />);
    press(control(/^altura de salida: /), "ArrowRight", 15);
    expect(check()).toBe("true");
    cleanup();

    openAt("fq1b-50", 2);
    render(<L50 />);
    press(control(/^carga: /), "ArrowRight", 16);
    expect(check()).toBe("true");
  });
});
