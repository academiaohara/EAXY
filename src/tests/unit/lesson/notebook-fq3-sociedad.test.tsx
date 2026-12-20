import fs from "node:fs";
import path from "node:path";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import L46, { checkRain, phOf, timesMoreAcid } from "@/components/lesson/notebook/fq3/L46Ph";
import L47, { checkDose, perLitre } from "@/components/lesson/notebook/fq3/L47Etiquetado";
import L48, { avoided, checkTrip, emissions } from "@/components/lesson/notebook/fq3/L48Combustibles";
import L49, { checkCO2, increase } from "@/components/lesson/notebook/fq3/L49Invernadero";
import L50, { checkRecycling, recycledKg } from "@/components/lesson/notebook/fq3/L50Residuos";
import { TEMA10_READY_SKETCH_SRCS, TEMA10_SKETCH_SRCS } from "@/components/lesson/notebook/fq3/tema10-sketches";
import { notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);
const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

const LESSONS = [
  ["fq3-46", L46],
  ["fq3-47", L47],
  ["fq3-48", L48],
  ["fq3-49", L49],
  ["fq3-50", L50],
] as const;

describe("Física y Química 3.º ESO; 10 Química y sociedad", () => {
  it("las cinco lecciones del tema abren su libreta", () => {
    const slugs = ["productos-cotidianos-acidos-bases-ph", "seguridad-etiquetado-productos", "combustibles-contaminacion-atmosferica", "efecto-invernadero-cambio-climatico", "residuos-sostenibilidad"];
    slugs.forEach((s, i) => expect(notebookTopicForLesson(`${s}-fq3`)).toBe(`fq3-${46 + i}`));
  });

  it("cálculos del tema", () => {
    expect(phOf(2)).toBe(3.6);
    expect(phOf(-1)).toBe(6.6);
    expect(timesMoreAcid(2)).toBe(100);
    expect(perLitre(100)).toBe(20);
    expect(emissions(400, 120)).toBe(48);
    expect(avoided(400)).toBeCloseTo(36, 9);
    expect(increase(420)).toBe(50);
    expect(recycledKg(40)).toBe(28);
  });

  it("los retos del tema", () => {
    expect(checkRain(2).ok).toBe(true);
    expect(checkRain(0).message).toMatch(/no es más ácida/);
    expect(checkRain(-2).message).toMatch(/es menos ácida/);
    expect(checkRain(1).message).toMatch(/pH 4,6.*1 unidad.*10 veces/);
    expect(checkDose(100).ok).toBe(true);
    expect(checkDose(40).message).toMatch(/8 mL por litro.*menos de lo que/);
    expect(checkDose(160).message).toMatch(/32 mL por litro.*más de lo que/);
    expect(checkTrip(400).ok).toBe(true);
    expect(checkTrip(200).message).toMatch(/18000\sg\s=\s18\skg/);
    expect(checkCO2(420).ok).toBe(true);
    expect(checkCO2(340).message).toMatch(/≈\s21,4\s%/);
    expect(checkRecycling(40).ok).toBe(true);
    expect(checkRecycling(70).message).toMatch(/49 kg.*menos porcentaje/);
    expect(checkRecycling(25).message).toMatch(/17,5 kg.*más porcentaje/);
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

  it("la selección de pH se mueve con el teclado en los dos sentidos", () => {
    openAt("fq3-46", 2);
    render(<L46 />);
    const drop = () => screen.getByRole("button", { name: /^Muestra elegida/ });
    fireEvent.keyDown(drop(), { key: "ArrowLeft" });
    fireEvent.keyDown(drop(), { key: "ArrowLeft" });
    fireEvent.keyDown(drop(), { key: "ArrowLeft" });
    expect(drop()).toHaveAccessibleName("Muestra elegida de pH 2,6");
    fireEvent.keyDown(drop(), { key: "ArrowRight" });
    expect(drop()).toHaveAccessibleName("Muestra elegida de pH 3,6");
    fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
    expect(screen.getByRole("status").getAttribute("data-correct")).toBe("true");
  });

  it("permite resolver los cinco retos y volver a modificar cada selección", () => {
    const actions = [
      ["Muestra de pH 3,6", "Muestra de pH 4,6"],
      [...Array(3).fill("Dosificar 20 mL"), "Retirar 20 mL"],
      ["Destino a 400 km", "Destino a 600 km"],
      [14, 6, 8, 11].map(n => `Añadir grupo ${n}`).concat("Quitar grupo 14"),
      [1, 3, 5, 6, 8, 13, 17, 20, 3].map(n => `Paquete ${n}`),
    ];
    LESSONS.forEach(([id, Lesson], i) => {
      openAt(id, 2);
      render(<Lesson />);
      const click = (name: string) => fireEvent.click(screen.getByRole("button", { name }));
      actions[i].slice(0, -1).forEach(click);
      click("Comprobar construcción");
      expect(screen.getByRole("status")).toHaveAttribute("data-correct", "true");
      cleanup();
      openAt(id, 2);
      render(<Lesson />);
      click(actions[i][actions[i].length - 1]);
      click("Comprobar construcción");
      expect(screen.getByRole("status")).toHaveAttribute("data-correct", "false");
      cleanup();
    });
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
    for (const src of TEMA10_READY_SKETCH_SRCS) {
      const filePath = path.join(process.cwd(), "public", src.replace(/^\//, ""));
      expect(fs.existsSync(filePath)).toBe(true);
    }
    for (const src of TEMA10_SKETCH_SRCS) {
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
