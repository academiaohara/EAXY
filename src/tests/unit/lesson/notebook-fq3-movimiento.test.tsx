import fs from "node:fs";
import path from "node:path";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import L25, { checkSection, timeFor } from "@/components/lesson/notebook/fq3/L25MRU";
import L26, { acceleration, checkAcceleration } from "@/components/lesson/notebook/fq3/L26Aceleracion";
import L27, { accelFrom, checkMarks, position } from "@/components/lesson/notebook/fq3/L27MRUA";
import L28, { checkTrip, tripDistance } from "@/components/lesson/notebook/fq3/L28GraficasVT";
import L29, { checkStop, stopping } from "@/components/lesson/notebook/fq3/L29Frenado";
import { TEMA6_READY_SKETCH_SRCS, TEMA6_SKETCH_SRCS } from "@/components/lesson/notebook/fq3/tema6-sketches";
import { notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);
const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

const LESSONS = [
  ["fq3-25", L25],
  ["fq3-26", L26],
  ["fq3-27", L27],
  ["fq3-28", L28],
  ["fq3-29", L29],
] as const;

describe("Física y Química 3.º ESO · 06 El movimiento", () => {
  it("las cinco lecciones del tema abren su libreta", () => {
    const slugs = ["repaso-velocidad-mru", "aceleracion", "mrua", "graficas-velocidad-tiempo", "caida-libre-frenada"];
    slugs.forEach((s, i) => expect(notebookTopicForLesson(`${s}-fq3`)).toBe(`fq3-${25 + i}`));
  });

  it("cálculos del tema", () => {
    expect(timeFor(1800, 6)).toBe(300);
    expect(acceleration(0, 20, 5)).toBe(4);
    expect(acceleration(10, 22, 4)).toBe(3);
    expect(position(2, 5)).toBe(25);
    expect(accelFrom(25, 5)).toBe(2);
    expect(tripDistance(10, 5, 10)).toBe(150);
    expect(tripDistance(12, 4, 6)).toBe(120);
    expect(stopping(20)).toEqual({ reaction: 10, braking: 40, total: 50 });
    expect(stopping(10).total).toBe(15);
  });

  it("los retos del tema", () => {
    expect(checkSection(6).ok).toBe(true);
    expect(checkSection(7).message).toMatch(/≈\s257,1\ss.*Más\sdespacio/);
    expect(checkSection(4).message).toMatch(/=\s450\ss.*Más\sdeprisa/);
    expect(checkAcceleration(22).ok).toBe(true);
    expect(checkAcceleration(6).message).toMatch(/=\s−1\sm\/s²:\sla\smoto\sfrenaría/);
    expect(checkAcceleration(14).message).toMatch(/=\s1\sm\/s²/);
    expect(checkMarks(25).ok).toBe(true);
    expect(checkMarks(40).message).toMatch(/=\s3,2\sm\/s²/);
    expect(checkTrip(10).ok).toBe(true);
    expect(checkTrip(4).message).toMatch(/=\s90\sm/);
    expect(checkStop(20).ok).toBe(true);
    expect(checkStop(26).message).toMatch(/80,6 m.*Invade/);
    expect(checkStop(18).message).toMatch(/41,4 m.*antes/);
  });

  it.each([
    ["fq3-25", L25, ["Pedalear a 6 m/s"], "Pedalear a 7 m/s"],
  ] as const)("resuelve y modifica el reto %s", (id, Lesson, solve, undo) => {
    openAt(id, 2);
    render(<Lesson />);
    const press = (name: string | RegExp) => fireEvent.click(screen.getByRole("button", {name}));
    solve.forEach(press);
    press("Comprobar construcción");
    expect(screen.getByRole("status")).toHaveAttribute("data-correct", "true");
    press(undo);
    expect(screen.queryByRole("status")).toBeNull();
    press("Comprobar construcción");
    expect(screen.getByRole("status")).toHaveAttribute("data-correct", "false");
  });

  it.each([
    ["fq3-26", L26, /^Velocidad a los 4 s/, ["Up", "Up"]],
    ["fq3-27", L27, /^Marca de los 5 s/, ["Left", "Left", "Left"]],
    ["fq3-28", L28, /^Velocidad constante durante/, ["Right", "Right", "Right"]],
  ] as const)("resuelve el dibujo de %s con teclado", (id, Lesson, name, keys) => {
    openAt(id, 2);
    render(<Lesson />);
    const point = screen.getByRole("button", { name });
    keys.forEach(direction => fireEvent.keyDown(point, {key:"Arrow"+direction}));
    if (id === "fq3-27") fireEvent.click(screen.getByRole("button", {name:"Ver salida"}));
    fireEvent.click(screen.getByRole("button", {name:"Comprobar construcción"}));
    expect(screen.getByRole("status")).toHaveAttribute("data-correct", "true");
    fireEvent.keyDown(point, {key:"Arrow"+keys[0]});
    expect(screen.queryByRole("status")).toBeNull();
  });

  it("ensaya la frenada y permite cambiar la velocidad después", () => {
    openAt("fq3-29", 2);
    render(<L29 />);
    const press = (name:string) => fireEvent.click(screen.getByRole("button", {name}));
    for (let k=0;k<3;k++) press("Reducir velocidad");
    press("Ensayar");
    press("Comprobar construcción");
    expect(screen.getByRole("status")).toHaveAttribute("data-correct", "true");
    press("Aumentar velocidad");
    press("Comprobar construcción");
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
    for (const src of TEMA6_READY_SKETCH_SRCS) {
      const filePath = path.join(process.cwd(), "public", src.replace(/^\//, ""));
      expect(fs.existsSync(filePath)).toBe(true);
    }
    for (const src of TEMA6_SKETCH_SRCS) {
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
