import fs from "node:fs";
import path from "node:path";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import L30, { checkEquilibrium, modulus, sumWith } from "@/components/lesson/notebook/fq3/L30Composicion";
import L31, { accel, checkReaction } from "@/components/lesson/notebook/fq3/L31Newton";
import L32, { checkPull, maxFriction, motion } from "@/components/lesson/notebook/fq3/L32SegundaLey";
import L33, { area, checkSnowshoe, pressure } from "@/components/lesson/notebook/fq3/L33Presion";
import L34, { buoyancy, checkFloat, cubeWeight, hydrostatic } from "@/components/lesson/notebook/fq3/L34Arquimedes";
import { TEMA7_READY_SKETCH_SRCS, TEMA7_SKETCH_SRCS } from "@/components/lesson/notebook/fq3/tema7-sketches";
import { notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);
const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

const LESSONS = [
  ["fq3-30", L30],
  ["fq3-31", L31],
  ["fq3-32", L32],
  ["fq3-33", L33],
  ["fq3-34", L34],
] as const;

describe("Física y Química 3.º ESO; 07 Las fuerzas y sus efectos", () => {
  it("las cinco lecciones del tema abren su libreta", () => {
    const slugs = ["composicion-fuerzas-equilibrio", "inercia-accion-reaccion", "segunda-ley-newton-rozamiento", "presion", "fluidos-arquimedes"];
    slugs.forEach((s, i) => expect(notebookTopicForLesson(`${s}-fq3`)).toBe(`fq3-${30 + i}`));
  });

  it("cálculos del tema", () => {
    expect(modulus(3, 4)).toBe(50);
    expect(sumWith(-3, -4)).toEqual([0, 0]);
    expect(accel(150, 50)).toBe(3);
    expect(accel(150, 75)).toBe(2);
    expect(maxFriction()).toBe(40);
    expect(motion(30)).toEqual({ friction: 30, net: 0, a: 0 });
    expect(motion(60).a).toBe(1);
    expect(area(5, 6)).toBe(0.3);
    expect(pressure(600, area(3, 10))).toBe(2000);
    expect(cubeWeight()).toBe(6);
    expect(buoyancy(6)).toBe(6);
    expect(hydrostatic(5)).toBe(50000);
  });

  it("los retos del tema", () => {
    expect(checkEquilibrium(-3, -4).ok).toBe(true);
    expect(checkEquilibrium(3, 4).message).toMatch(/sentido contrario/);
    expect(checkEquilibrium(-3, 0).message).toMatch(/mide\s40\sN/);
    expect(checkEquilibrium(-1, -1).message).toMatch(/mide\s≈\s36,1\sN/);
    expect(checkReaction(-150).ok).toBe(true);
    expect(checkReaction(150).message).toMatch(/sentido contrario/);
    expect(checkReaction(-100).message).toMatch(/no depende de la masa/);
    expect(checkPull(60).ok).toBe(true);
    expect(checkPull(20).message).toMatch(/olvidado el rozamiento/);
    expect(checkPull(80).message).toMatch(/=\s2\sm\/s²/);
    expect(checkSnowshoe(5, 6).ok).toBe(true);
    expect(checkSnowshoe(3, 10).ok).toBe(true);
    expect(checkSnowshoe(4, 5).message).toMatch(/3000 Pa: más de 2000 Pa, se hunde/);
    expect(checkSnowshoe(8, 5).message).toMatch(/no se hunde/);
    expect(checkFloat(6).ok).toBe(true);
    expect(checkFloat(4).message).toMatch(/se hundiría más/);
    expect(checkFloat(10).message).toMatch(/subiría/);
  });

  it.each([
    ["fq3-30", L30, /^Punta de la tercera fuerza/, ["Left", "Left", "Down", "Down", "Down", "Down", "Down"]],
  ] as const)("resuelve el dibujo de %s con teclado", (id, Lesson, name, keys) => {
    openAt(id, 2);
    render(<Lesson />);
    const point = screen.getByRole("button", { name });
    keys.forEach(direction => fireEvent.keyDown(point, {key:"Arrow"+direction}));
    fireEvent.click(screen.getByRole("button", {name:"Comprobar construcción"}));
    expect(screen.getByRole("status")).toHaveAttribute("data-correct", "true");
    fireEvent.keyDown(point, {key:"Arrow"+keys[0]});
    expect(screen.queryByRole("status")).toBeNull();
  });

  it.each([
    ["fq3-31", L31, /^Fuerza de B sobre A/, Array(6).fill("Left")],
    ["fq3-32", L32, /^Fuerza con que tiras/, Array(4).fill("Right")],
    ["fq3-33", L33, /^Esquina de la raqueta/, ["Right","Right","Right","Down","Down","Down"]],
    ["fq3-34", L34, /^Cubo sumergido/, Array(4).fill("Down")],
  ] as const)("resuelve y modifica el dibujo de %s con teclado", (id, Lesson, name, keys) => {
    openAt(id, 2);
    render(<Lesson />);
    const point = screen.getByRole("button", { name });
    keys.forEach(direction => fireEvent.keyDown(point, {key:"Arrow"+direction}));
    if (id === "fq3-34") expect(screen.getByText("equilibrio")).toBeInTheDocument();
    const check = screen.getByRole("button", {name:"Comprobar construcción"});
    fireEvent.click(check);
    expect(screen.getByRole("status")).toHaveAttribute("data-correct", "true");
    fireEvent.keyDown(point, {key:"Arrow"+keys[0]});
    expect(screen.queryByRole("status")).toBeNull();
    fireEvent.click(check);
    expect(screen.getByRole("status")).toHaveAttribute("data-correct", "false");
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

  it("ningún reto incluye entradas de texto", () => {
    for (const [id, Lesson] of LESSONS) {
      openAt(id, 2);
      render(<Lesson />);
      expect(screen.queryAllByRole("textbox").length).toBe(0);
      cleanup();
      localStorage.clear();
    }
  });

  it("los PNG marcados como listos del tema existen en public/ y pesan menos de 150 KB", () => {
    for (const src of TEMA7_READY_SKETCH_SRCS) {
      const filePath = path.join(process.cwd(), "public", src.replace(/^\//, ""));
      expect(fs.existsSync(filePath)).toBe(true);
    }
    for (const src of TEMA7_SKETCH_SRCS) {
      const filePath = path.join(process.cwd(), "public", src.replace(/^\//, ""));
      if (fs.existsSync(filePath)) {
        expect(fs.statSync(filePath).size).toBeLessThan(150 * 1024);
      }
    }
  });

  it("ninguna hoja dibuja trazos con NaN o Infinity", () => {
    for (const [id, Lesson] of LESSONS) {
      for (let page = 0; page < 3; page += 1) {
        openAt(id, page);
        const { container } = render(<Lesson />);
        for (let k = 0; k < 6; k += 1) {
          for (const el of container.querySelectorAll("path, line, polygon, polyline")) {
            for (const attr of ["d", "x1", "y1", "x2", "y2", "points"]) {
              const val = el.getAttribute(attr);
              if (val) {
                expect(val).not.toMatch(/NaN|Infinity/);
              }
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
});
