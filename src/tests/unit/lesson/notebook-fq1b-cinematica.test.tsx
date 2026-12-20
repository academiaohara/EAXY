import { existsSync, statSync } from "node:fs";
import path from "node:path";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import L36, { checkCurve, normalAcc } from "@/components/lesson/notebook/fq1b/L36Vectores";
import L37, { catchPos, catchTime, checkChase } from "@/components/lesson/notebook/fq1b/L37Mrua";
import L38, { checkShot, heightAtWall, range } from "@/components/lesson/notebook/fq1b/L38Parabolico";
import L39, { checkGrinder, stopAngle, stopTime } from "@/components/lesson/notebook/fq1b/L39Circular";
import L40, { checkCrossing, crossTime, drift } from "@/components/lesson/notebook/fq1b/L40Relativo";
import { TEMA9_FQ1B_READY_SRCS } from "@/components/lesson/notebook/fq1b/tema9-sketches";
import { notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);
const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

const LESSONS = [
  ["fq1b-36", L36],
  ["fq1b-37", L37],
  ["fq1b-38", L38],
  ["fq1b-39", L39],
  ["fq1b-40", L40],
] as const;

const press = (el: HTMLElement, key: string, times = 1) => {
  for (let k = 0; k < times; k += 1) fireEvent.keyDown(el, { key });
};
const control = (name: RegExp) => screen.getByRole("button", { name });
const check = () => {
  fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
  return screen.getByRole("status").getAttribute("data-correct");
};

describe("Física y Química 1.º Bachillerato; 09 Cinemática", () => {
  it("las cinco lecciones del tema abren su libreta", () => {
    expect(notebookTopicForLesson("sistemas-referencia-vectores-fb1")).toBe("fq1b-36");
    expect(notebookTopicForLesson("mru-mrua-graficas-fb1")).toBe("fq1b-37");
    expect(notebookTopicForLesson("caida-libre-movimiento-parabolico-fb1")).toBe("fq1b-38");
    expect(notebookTopicForLesson("movimiento-circular-fb1")).toBe("fq1b-39");
    expect(notebookTopicForLesson("graficas-problemas-cinematica-fb1")).toBe("fq1b-40");
  });

  it("cálculos del tema", () => {
    expect(normalAcc(15)).toBe(4.5);
    expect(catchTime(2)).toBe(20);
    expect(catchPos(2)).toBe(400);
    expect(range(45)).toBe(40);
    expect(range(30)).toBeCloseTo(34.641, 3);
    expect(range(60)).toBeCloseTo(range(30), 9);
    expect(heightAtWall(60)).toBeCloseTo(14.64, 2);
    expect(heightAtWall(30)).toBeCloseTo(4.88, 2);
    expect(heightAtWall(10)).toBeNull();
    expect(stopTime(2)).toBe(10);
    expect(stopAngle(2)).toBe(100);
    expect(crossTime(0)).toBe(25);
    expect(drift(0)).toBe(50);
    expect(drift(30)).toBe(0);
  });

  it("los retos del tema", () => {
    expect(checkCurve(15).ok).toBe(true);
    expect(checkCurve(14).message).toMatch(/más rápido/);
    expect(checkCurve(16).message).toMatch(/tangente/);
    expect(checkChase(2).ok).toBe(true);
    expect(checkChase(1.5).message).toMatch(/pasada la salida/);
    expect(checkChase(3).message).toMatch(/antes de la salida/);
    expect(checkShot(60).ok).toBe(true);
    expect(checkShot(30).message).toMatch(/choca/);
    expect(checkShot(45).message).toMatch(/no en el blanco/);
    expect(checkShot(10).message).toMatch(/antes del muro/);
    expect(checkGrinder(2).ok).toBe(true);
    expect(checkGrinder(1).message).toMatch(/frena más/);
    expect(checkCrossing(30).ok).toBe(true);
    expect(checkCrossing(0).message).toMatch(/50 m aguas abajo/);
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
    for (const src of Object.values(TEMA9_FQ1B_READY_SRCS)) {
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

  it("la curva, la persecución y el tiro se resuelven con el teclado", () => {
    openAt("fq1b-36", 2);
    render(<L36 />);
    press(control(/^rapidez: /), "ArrowRight", 15);
    expect(check()).toBe("true");
    cleanup();

    openAt("fq1b-37", 2);
    render(<L37 />);
    press(control(/^aceleración moto: /), "ArrowRight", 3);
    expect(check()).toBe("true");
    cleanup();

    openAt("fq1b-38", 2);
    render(<L38 />);
    press(control(/^ángulo: /), "ArrowRight", 6);
    expect(check()).toBe("false");
    press(control(/^ángulo: /), "ArrowRight", 6);
    expect(check()).toBe("true");
  });

  it("la muela y la barca se resuelven con el teclado", () => {
    openAt("fq1b-39", 2);
    render(<L39 />);
    press(control(/^deceleración α: /), "ArrowRight", 3);
    expect(check()).toBe("true");
    cleanup();

    openAt("fq1b-40", 2);
    render(<L40 />);
    press(control(/^proa aguas arriba: /), "ArrowRight", 6);
    expect(check()).toBe("true");
  });
});
