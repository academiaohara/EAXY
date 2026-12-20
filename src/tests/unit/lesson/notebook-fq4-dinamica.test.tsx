import fs from "node:fs";
import path from "node:path";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import L33, { accel, checkForce } from "@/components/lesson/notebook/fq4/L33Newton";
import L34, { accelWith, checkPush, friction, normal } from "@/components/lesson/notebook/fq4/L34Rozamiento";
import L35, { checkRamp, slideAccel } from "@/components/lesson/notebook/fq4/L35PlanoInclinado";
import L36, { atwoodAccel, atwoodTension, checkAtwood } from "@/components/lesson/notebook/fq4/L36Poleas";
import L37, { checkCurve, maxCurveSpeed, springForce } from "@/components/lesson/notebook/fq4/L37ElasticaCentripeta";
import { TEMA8_FQ4_READY_SRCS } from "@/components/lesson/notebook/fq4/tema8-sketches";
import { notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);
const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

const LESSONS = [
  ["fq4-33", L33],
  ["fq4-34", L34],
  ["fq4-35", L35],
  ["fq4-36", L36],
  ["fq4-37", L37],
] as const;

describe("Física y Química 4.º ESO; 08 Dinámica", () => {
  it("las cinco lecciones del tema abren su libreta", () => {
    const slugs = ["leyes-de-newton", "peso-normal-rozamiento", "plano-inclinado", "tension-poleas", "fuerza-elastica-centripeta"];
    slugs.forEach((s, i) => expect(notebookTopicForLesson(`${s}-fq4`)).toBe(`fq4-${33 + i}`));
  });

  it("cálculos del tema", () => {
    expect(accel(10)).toBe(5);
    expect(normal()).toBe(100);
    expect(friction()).toBe(30);
    expect(accelWith(30)).toBe(0);
    expect(slideAccel(30)).toBe(5);
    expect(slideAccel(90 - 90)).toBe(0);
    expect(atwoodAccel(6)).toBe(5);
    expect(atwoodTension(6)).toBe(30);
    expect(maxCurveSpeed()).toBe(20);
    expect(springForce(200, 0.1)).toBe(20);
  });

  it("los retos del tema", () => {
    expect(checkForce(10).ok).toBe(true);
    expect(checkForce(0).message).toMatch(/7,5 m\/s² hacia la derecha/);
    expect(checkForce(40).message).toMatch(/= −10 N.*hacia la izquierda/);
    expect(checkForce(30).message).toMatch(/a = 0 m\/s²\. /);
    expect(checkPush(30).ok).toBe(true);
    expect(checkPush(40).message).toMatch(/acelera a 1 m\/s²/);
    expect(checkPush(20).message).toMatch(/frenando a 1 m\/s²/);
    expect(checkRamp(30).ok).toBe(true);
    expect(checkRamp(25).message).toMatch(/≈\s4,23 m\/s²/);
    expect(checkAtwood(6).ok).toBe(true);
    expect(checkAtwood(2).message).toMatch(/equilibrio/);
    expect(checkAtwood(1).message).toMatch(/baja m₁/);
    expect(checkAtwood(4).message).toMatch(/≈\s3,33/);
    expect(checkCurve(20).ok).toBe(true);
    expect(checkCurve(25).message).toMatch(/=\s12,5 m\/s².*derrapa/);
    expect(checkCurve(15).message).toMatch(/más rápido/);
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
      fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
      expect(screen.getByRole("status").getAttribute("data-correct")).toBe("false");
      cleanup();
      localStorage.clear();
    }
  });

  it("la masa de la polea se ajusta con el teclado en las dos direcciones", () => {
    openAt("fq4-36", 2);
    render(<L36 />);
    const m2 = () => screen.getByRole("button", { name: /^m₂ \(kg\): / });
    for (let i = 0; i < 4; i += 1) fireEvent.keyDown(m2(), { key: "ArrowRight" });
    fireEvent.keyDown(m2(), { key: "ArrowLeft" });
    expect(m2()).toHaveAccessibleName("m₂ (kg): 6");
    fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
    expect(screen.getByRole("status").getAttribute("data-correct")).toBe("true");
  });

  it("la fuerza opuesta crece hacia la izquierda", () => {
    openAt("fq4-33", 2);
    render(<L33 />);
    for (let i = 0; i < 2; i++) {
      fireEvent.keyDown(screen.getByRole("button", { name: /^Fuerza izquierda/ }), { key: "ArrowLeft" });
    }
    fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
    expect(screen.getByRole("status").getAttribute("data-correct")).toBe("true");
  });

  it("se suman los empujes de los pistones", () => {
    openAt("fq4-34", 2);
    render(<L34 />);
    fireEvent.click(screen.getByRole("button", { name: "Conectar pistón de 20 N" }));
    fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
    expect(screen.getByRole("status").getAttribute("data-correct")).toBe("true");
  });

  it("la rampa se levanta por el vértice", () => {
    openAt("fq4-35", 2);
    render(<L35 />);
    for (let i = 0; i < 3; i++) {
      fireEvent.keyDown(screen.getByRole("button", { name: /^Rampa a / }), { key: "ArrowUp" });
    }
    fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
    expect(screen.getByRole("status").getAttribute("data-correct")).toBe("true");
  });

  it("se pueden colgar pesas y retirar un kilo de la polea", () => {
    openAt("fq4-36", 2);
    render(<L36 />);
    const click = (name: string) => fireEvent.click(screen.getByRole("button", { name }));
    click("Colgar 2 kg");
    click("Colgar 2 kg");
    click("m₂ (kg): 7");
    click("Comprobar construcción");
    expect(screen.getByRole("status").getAttribute("data-correct")).toBe("true");
  });

  it("el coche derrapa por encima del límite y puede repetir la curva", () => {
    openAt("fq4-37", 2);
    render(<L37 />);
    const click = (name: string) => fireEvent.click(screen.getByRole("button", { name }));
    click("Entrar a 25 m/s");
    click("Comprobar construcción");
    expect(screen.getByRole("status").getAttribute("data-correct")).toBe("false");
    click("Entrar a 20 m/s");
    click("Comprobar construcción");
    expect(screen.getByRole("status").getAttribute("data-correct")).toBe("true");
  });

  it("ninguna hoja de reto usa cuadros de texto", () => {
    for (const [id, Comp] of LESSONS) {
      openAt(id, 2);
      render(<Comp />);
      expect(screen.queryAllByRole("textbox")).toHaveLength(0);
      cleanup();
    }
  });

  it("los PNG reutilizados de tema8 existen en public y pesan menos de 150 KB", () => {
    for (const src of Object.values(TEMA8_FQ4_READY_SRCS)) {
      const full = path.join(process.cwd(), "public", src.replace(/^\/+/, ""));
      expect(fs.existsSync(full)).toBe(true);
      expect(fs.statSync(full).size).toBeLessThan(150 * 1024);
    }
  });

  it("ningún SVG genera NaN o Infinity en su geometría", () => {
    for (const [id, Comp] of LESSONS) {
      for (const page of [0, 1, 2]) {
        openAt(id, page);
        const { container } = render(<Comp />);
        for (const el of container.querySelectorAll("svg [d], svg [x1], svg [y1], svg [x2], svg [y2], svg [points]")) {
          for (const attr of ["d", "x1", "y1", "x2", "y2", "points"]) {
            const val = el.getAttribute(attr);
            if (val !== null) expect(val).not.toMatch(/NaN|Infinity/);
          }
        }
        cleanup();
      }
    }
  });
});
