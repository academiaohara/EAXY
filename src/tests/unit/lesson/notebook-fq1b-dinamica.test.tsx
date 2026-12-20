import { existsSync, statSync } from "node:fs";
import path from "node:path";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import L41, { checkLift, scaleReading } from "@/components/lesson/notebook/fq1b/L41Newton";
import L42, { checkRamp, friction, slopePull, upAcc } from "@/components/lesson/notebook/fq1b/L42Plano";
import L43, { checkPulley, systemAcc, tension } from "@/components/lesson/notebook/fq1b/L43Enlazados";
import L44, { checkBucket, neededAcc } from "@/components/lesson/notebook/fq1b/L44Elastica";
import L45, { checkCoupling, finalSpeed, lostEnergy } from "@/components/lesson/notebook/fq1b/L45Momento";
import { TEMA10_FQ1B_READY_SRCS } from "@/components/lesson/notebook/fq1b/tema10-sketches";
import { notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);
const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

const LESSONS = [
  ["fq1b-41", L41],
  ["fq1b-42", L42],
  ["fq1b-43", L43],
  ["fq1b-44", L44],
  ["fq1b-45", L45],
] as const;

const press = (el: HTMLElement, key: string, times = 1) => {
  for (let k = 0; k < times; k += 1) fireEvent.keyDown(el, { key });
};
const control = (name: RegExp) => screen.getByRole("button", { name });
const check = () => {
  fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
  return screen.getByRole("status").getAttribute("data-correct");
};

describe("Física y Química 1.º Bachillerato; 10 Estática y dinámica", () => {
  it("las cinco lecciones del tema abren su libreta", () => {
    expect(notebookTopicForLesson("fuerzas-leyes-newton-fb1")).toBe("fq1b-41");
    expect(notebookTopicForLesson("plano-inclinado-rozamiento-fb1")).toBe("fq1b-42");
    expect(notebookTopicForLesson("poleas-cuerpos-enlazados-fb1")).toBe("fq1b-43");
    expect(notebookTopicForLesson("muelles-hooke-fb1")).toBe("fq1b-44");
    expect(notebookTopicForLesson("momento-lineal-impulso-fb1")).toBe("fq1b-45");
  });

  it("cálculos del tema", () => {
    expect(scaleReading(2)).toBe(720);
    expect(scaleReading(-2)).toBe(480);
    expect(slopePull).toBe(300);
    expect(friction).toBe(100);
    expect(upAcc(400)).toBe(0);
    expect(upAcc(500)).toBe(2);
    expect(systemAcc(1)).toBe(0);
    expect(systemAcc(2.5)).toBe(2);
    expect(tension(2.5)).toBe(20);
    expect(neededAcc(3)).toBe(10);
    expect(finalSpeed(4000)).toBe(1);
    expect(lostEnergy(4000)).toBe(6000);
  });

  it("los retos del tema", () => {
    expect(checkLift(2).ok).toBe(true);
    expect(checkLift(-1).message).toMatch(/540 N/);
    expect(checkRamp(400).ok).toBe(true);
    expect(checkRamp(300).message).toMatch(/frena/);
    expect(checkRamp(500).message).toMatch(/acelera/);
    expect(checkPulley(2.5).ok).toBe(true);
    expect(checkPulley(1).message).toMatch(/no se mueve/);
    expect(checkPulley(4).message).toMatch(/Sobra/);
    expect(checkBucket(3).ok).toBe(true);
    expect(checkBucket(2).message).toMatch(/cae/);
    expect(checkBucket(4).message).toMatch(/más despacio/);
    expect(checkCoupling(4000).ok).toBe(true);
    expect(checkCoupling(2000).message).toMatch(/más masa/);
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
    for (const src of Object.values(TEMA10_FQ1B_READY_SRCS)) {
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

  it("el ascensor, la rampa y el contrapeso se resuelven con el teclado", () => {
    openAt("fq1b-41", 2);
    render(<L41 />);
    press(control(/^aceleración: /), "ArrowRight", 2);
    expect(check()).toBe("true");
    cleanup();

    openAt("fq1b-42", 2);
    render(<L42 />);
    press(control(/^fuerza: /), "ArrowRight", 20);
    expect(check()).toBe("true");
    cleanup();

    openAt("fq1b-43", 2);
    render(<L43 />);
    press(control(/^masa colgante: /), "ArrowRight", 5);
    expect(check()).toBe("true");
  });

  it("el cubo y los vagones se resuelven con el teclado", () => {
    openAt("fq1b-44", 2);
    render(<L44 />);
    press(control(/^rapidez arriba: /), "ArrowRight", 6);
    expect(check()).toBe("true");
    cleanup();

    openAt("fq1b-45", 2);
    render(<L45 />);
    press(control(/^vagón parado: /), "ArrowRight", 8);
    expect(check()).toBe("true");
  });
});
