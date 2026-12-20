import fs from "node:fs";
import path from "node:path";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import L35, { checkWork, work } from "@/components/lesson/notebook/fq3/L35Trabajo";
import L36, { available, checkHill, epKJ, maxHeight } from "@/components/lesson/notebook/fq3/L36Mecanica";
import L37, { C_IRON, C_WATER, checkHeating, heat, tempAfter } from "@/components/lesson/notebook/fq3/L37CalorEspecifico";
import L38, { checkMelt, heatingCurve, meltHeat } from "@/components/lesson/notebook/fq3/L38Latente";
import L39, { checkInsulation, heatLoss } from "@/components/lesson/notebook/fq3/L39Aislamiento";
import { TEMA8_READY_SKETCH_SRCS, TEMA8_SKETCH_SRCS } from "@/components/lesson/notebook/fq3/tema8-sketches";
import { notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);
const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

const LESSONS = [
  ["fq3-35", L35],
  ["fq3-36", L36],
  ["fq3-37", L37],
  ["fq3-38", L38],
  ["fq3-39", L39],
] as const;

describe("Física y Química 3.º ESO; 08 Energía y calor", () => {
  it("las cinco lecciones del tema abren su libreta", () => {
    const slugs = ["trabajo-potencia", "conservacion-energia-mecanica", "calor-temperatura-especifico", "cambios-estado-calor-latente", "aislamiento-rendimiento"];
    slugs.forEach((s, i) => expect(notebookTopicForLesson(`${s}-fq3`)).toBe(`fq3-${35 + i}`));
  });

  it("cálculos del tema", () => {
    expect(work(50, 20, 0)).toBe(1000);
    expect(work(100, 10, 60)).toBeCloseTo(500, 9);
    expect(work(100, 10, 90)).toBe(0);
    expect(epKJ(20)).toBe(100);
    expect(available()).toBe(80);
    expect(maxHeight()).toBe(16);
    expect(heat(2, C_WATER, 50)).toBe(418000);
    expect(tempAfter(C_IRON, 50)).toBe(120);
    expect(tempAfter(C_WATER, 50)).toBeCloseTo(30.77, 2);
    expect(meltHeat(5)).toBe(167);
    expect(heatingCurve(0)).toBe(-20);
    expect(heatingCurve(200)).toBe(0);
    expect(heatingCurve(900)).toBe(100);
    expect(heatLoss(10)).toBeCloseTo(160, 9);
    expect(heatLoss(16)).toBeCloseTo(100, 9);
  });

  it("los retos del tema", () => {
    expect(checkWork(60).ok).toBe(true);
    expect(checkWork(30).message).toMatch(/≈\s866\sJ.*Inclina\smás/);
    expect(checkWork(90).message).toMatch(/=\s0\sJ.*Baja/);
    expect(checkHill(16).ok).toBe(true);
    expect(checkHill(6).message).toMatch(/30 kJ.*quedarían 50 kJ.*sigue subiendo/);
    expect(checkHill(18).message).toMatch(/necesitaría 90 kJ/);
    expect(checkHeating(50).ok).toBe(true);
    expect(checkHeating(20).message).toMatch(/18000 J.*60 °C/);
    expect(checkMelt(5).ok).toBe(true);
    expect(checkMelt(8).message).toMatch(/267,2 kJ.*queda hielo/);
    expect(checkMelt(2).message).toMatch(/66,8 kJ.*sobran 100,2 kJ/);
    expect(checkInsulation(16).ok).toBe(true);
    expect(checkInsulation(4).message).toMatch(/16\s\/\s0,04\s=\s400\sW.*más\sespesor/);
    expect(checkInsulation(20).message).toMatch(/=\s80\sW.*Sobra/);
  });

  it.each([
    ["fq3-35", L35, /^Inclinación de la cuerda/, ["Up","Up"]],
  ] as const)("resuelve y modifica el dibujo de %s con teclado", (id, Lesson, name, keys) => {
    openAt(id, 2);
    render(<Lesson />);
    const point = screen.getByRole("button", { name });
    keys.forEach(direction => fireEvent.keyDown(point, {key:"Arrow"+direction}));
    const check = screen.getByRole("button", {name:"Comprobar construcción"});
    fireEvent.click(check);
    expect(screen.getByRole("status")).toHaveAttribute("data-correct", "true");
    fireEvent.keyDown(point, {key:"Arrow"+keys[0]});
    expect(screen.queryByRole("status")).toBeNull();
    fireEvent.click(check);
    expect(screen.getByRole("status")).toHaveAttribute("data-correct", "false");
  });

  it.each([
    ["fq3-37", L37, ["Calentar","Pausar", ...Array(4).fill("Pulso 10 s")], "Reiniciar"],
    ["fq3-38", L38, ["Añadir cubito 3","Añadir cubito 4","Añadir cubito 5"], "Retirar cubito 3"],
    ["fq3-39", L39, ["Instalar panel de 8 cm","Instalar panel de 4 cm"], "Retirar capa 2 de 8 cm"],
  ] as const)("resuelve y cambia el ensayo %s", (id, Lesson, solve, undo) => {
    openAt(id, 2);
    render(<Lesson />);
    const press = (name:string) => fireEvent.click(screen.getByRole("button", {name}));
    solve.forEach(press);
    press("Comprobar construcción");
    expect(screen.getByRole("status")).toHaveAttribute("data-correct", "true");
    press(undo);
    expect(screen.queryByRole("status")).toBeNull();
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

  it("los retos se resuelven con el teclado en los dos sentidos", () => {
    openAt("fq3-36", 2);
    render(<L36 />);
    const wagon = () => screen.getByRole("button", { name: /^Vagoneta a/ });
    for (let i = 0; i < 6; i += 1) fireEvent.keyDown(wagon(), { key: "ArrowUp" });
    expect(wagon()).toHaveAccessibleName("Vagoneta a 18 m de altura");
    fireEvent.keyDown(wagon(), { key: "ArrowLeft" });
    expect(wagon()).toHaveAccessibleName("Vagoneta a 16 m de altura");
    fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
    expect(screen.getByRole("status").getAttribute("data-correct")).toBe("true");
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
    for (const src of TEMA8_READY_SKETCH_SRCS) {
      const filePath = path.join(process.cwd(), "public", src.replace(/^\//, ""));
      expect(fs.existsSync(filePath)).toBe(true);
    }
    for (const src of TEMA8_SKETCH_SRCS) {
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
