import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import L35, { checkHeater, consumed } from "@/components/lesson/notebook/fq2/L35Formas";
import L36, { checkBall, kinetic, potential } from "@/components/lesson/notebook/fq2/L36CineticaPotencial";
import L37, { checkRamp, split } from "@/components/lesson/notebook/fq2/L37Conservacion";
import L38, { checkMix, mixTemperature } from "@/components/lesson/notebook/fq2/L38Calor";
import L39, { checkMachine, efficiency } from "@/components/lesson/notebook/fq2/L39Eficiencia";
import { notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);
const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

const LESSONS = [
  ["fq2-35", L35],
  ["fq2-36", L36],
  ["fq2-37", L37],
  ["fq2-38", L38],
  ["fq2-39", L39],
] as const;

describe("Física y Química 2.º ESO · 08 La energía", () => {
  it("las cinco lecciones del tema abren su libreta", () => {
    const slugs = ["formas-transformaciones-energia", "energia-cinetica-potencial", "conservacion-energia", "calor-temperatura", "fuentes-energia-eficiencia"];
    slugs.forEach((s, i) => expect(notebookTopicForLesson(`${s}-fq2`)).toBe(`fq2-${35 + i}`));
  });

  it("cálculos del tema", () => {
    expect(consumed(2, 3)).toBe(6);
    expect(kinetic(70, 10)).toBe(3500);
    expect(kinetic(2, 14)).toBe(196);
    expect(potential(2, 10)).toBe(196);
    expect(split(10)).toEqual({ ep: 196, ec: 0, total: 196 });
    expect(split(5)).toEqual({ ep: 98, ec: 98, total: 196 });
    expect(split(2.5).ec).toBe(147);
    expect(mixTemperature(200, 80, 300, 20)).toBe(44);
    expect(mixTemperature(100, 60, 100, 20)).toBe(40);
    expect(efficiency(150, 500)).toBe(30);
  });

  it("los retos del tema", () => {
    expect(checkHeater(3).ok).toBe(true);
    expect(checkHeater(2.5).message).toMatch(/2 · 2,5 = 5 kWh/);
    expect(checkBall(14).ok).toBe(true);
    expect(checkBall(10).message).toMatch(/100 J.*Más deprisa/);
    expect(checkBall(15).message).toMatch(/Más despacio/);
    expect(checkRamp(2.5).ok).toBe(true);
    expect(checkRamp(5).message).toMatch(/Ec = 196 − 98 = 98 J.*Baja más/);
    expect(checkRamp(0).message).toMatch(/Súbela/);
    expect(checkMix(300).ok).toBe(true);
    expect(checkMix(250).message).toMatch(/T ≈\s46,7 °C.*más agua fría/);
    expect(checkMix(0).message).toMatch(/T =\s80 °C/);
    expect(checkMachine(150).ok).toBe(true);
    expect(checkMachine(125).message).toMatch(/= 25 %/);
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

  it("se resuelven los retos manipulando la flecha, la bola, las dosis y las fichas", () => {
    for (const [id, Lesson, name, key, steps] of [
      ["fq2-36", L36, /^Velocidad de la pelota/, "ArrowRight", 9],
      ["fq2-37", L37, /^Bola a /, "ArrowDown", 15],
      ["fq2-38", L38, /^Dosis /, "", 4],
      ["fq2-39", L39, /^Paquete /, "", 10],
    ] as const) {
      openAt(id, 2);
      render(<Lesson />);
      const buttons = screen.getAllByRole("button", { name });
      for (let i = 0; i < steps; i++) {
        if (key) fireEvent.keyDown(buttons[0], { key });
        else fireEvent.click(buttons[i + 2]);
      }
      fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
      expect(screen.getByRole("status")).toHaveAttribute("data-correct", "true");
      cleanup();
      localStorage.clear();
    }
  });

  it("ningún reto se aprueba sin mover el dibujo", () => {
    for (const [id, Lesson] of LESSONS) {
      openAt(id, 2);
      render(<Lesson />);
      fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
      const feedback = screen.getAllByRole("status").filter(el => el.hasAttribute("data-correct"));
      expect(feedback).toHaveLength(1);
      expect(feedback[0]).toHaveAttribute("data-correct", "false");
      cleanup();
      localStorage.clear();
    }
  });
});
