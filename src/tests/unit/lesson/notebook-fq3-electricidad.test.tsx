import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import L40, { checkDistance, coulombAt } from "@/components/lesson/notebook/fq3/L40Carga";
import L41, { checkMeters, intensity, voltage } from "@/components/lesson/notebook/fq3/L41Corriente";
import L42, { checkOhm, ohm } from "@/components/lesson/notebook/fq3/L42Ohm";
import L43, { checkEquivalent, equivalent } from "@/components/lesson/notebook/fq3/L43SerieParalelo";
import L44, { checkSaving, monthly, saving } from "@/components/lesson/notebook/fq3/L44Potencia";
import L45, { bodyCurrentMA, checkFuse, current } from "@/components/lesson/notebook/fq3/L45Seguridad";
import { notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);
const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

const LESSONS = [
  ["fq3-40", L40],
  ["fq3-41", L41],
  ["fq3-42", L42],
  ["fq3-43", L43],
  ["fq3-44", L44],
  ["fq3-45", L45],
] as const;

describe("Física y Química 3.º ESO · 09 Electricidad", () => {
  it("las seis lecciones del tema abren su libreta", () => {
    const slugs = ["carga-electrica-electrizacion", "corriente-intensidad-tension", "resistencia-ley-ohm", "circuitos-serie-paralelo", "potencia-energia-electrica", "seguridad-electrica-consumo"];
    slugs.forEach((s, i) => expect(notebookTopicForLesson(`${s}-fq3`)).toBe(`fq3-${40 + i}`));
  });

  it("cálculos del tema", () => {
    expect(coulombAt(2)).toBe(2);
    expect(coulombAt(0.5)).toBe(32);
    expect(intensity(6, 3)).toBe(2);
    expect(voltage(36, 6)).toBe(6);
    expect(ohm(12, 20)).toBeCloseTo(0.6, 9);
    expect(equivalent(10, 20, "serie")).toBe(30);
    expect(equivalent(10, 40, "paralelo")).toBe(8);
    expect(equivalent(20, 20, "paralelo")).toBe(10);
    expect(monthly(60, 4)).toBe(7.2);
    expect(saving(4)).toBeCloseTo(6, 9);
    expect(current(2000)).toBeCloseTo(8.7, 1);
    expect(bodyCurrentMA(1000)).toBe(230);
    expect(bodyCurrentMA(100000)).toBeCloseTo(2.3, 9);
  });

  it("los retos del tema", () => {
    expect(checkDistance(4).ok).toBe(true);
    expect(checkDistance(2).message).toMatch(/= 8 N.*Sepáralas/);
    expect(checkDistance(6).message).toMatch(/≈ 0,89 N.*Acércalas/);
    expect(checkMeters("serie", "paralelo").ok).toBe(true);
    expect(checkMeters("paralelo", "serie").message).toMatch(/amperímetro tiene que estar en serie.*voltímetro va en paralelo/);
    expect(checkMeters("serie", "serie").message).toMatch(/voltímetro/);
    expect(checkOhm(20).ok).toBe(true);
    expect(checkOhm(40).message).toMatch(/= 0,3 A.*Menos resistencia/);
    expect(checkOhm(10).message).toMatch(/= 1,2 A.*Más resistencia/);
    expect(checkEquivalent(40, "paralelo").ok).toBe(true);
    expect(checkEquivalent(20, "serie").message).toMatch(/= 30 Ω.*mayor/);
    expect(checkEquivalent(20, "paralelo").message).toMatch(/≈ 6,67 Ω/);
    expect(checkSaving(4).ok).toBe(true);
    expect(checkSaving(2).message).toMatch(/3000 Wh = 3 kWh/);
    expect(checkFuse(1).ok).toBe(true);
    expect(checkFuse(0).message).toMatch(/≈ 8,7 A.*se fundiría/);
    expect(checkFuse(3).message).toMatch(/protege peor/);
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

  it("los retos de pulsar se resuelven con ratón y teclado", () => {
    openAt("fq3-41", 2);
    render(<L41 />);
    fireEvent.click(screen.getByRole("button", { name: /^Amperímetro en paralelo/ }));
    fireEvent.keyDown(screen.getByRole("button", { name: /^Voltímetro en serie/ }), { key: "Enter" });
    fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
    expect(screen.getByRole("status").getAttribute("data-correct")).toBe("true");
    cleanup();

    openAt("fq3-43", 2);
    render(<L43 />);
    fireEvent.keyDown(screen.getByRole("button", { name: /^Conexión en serie/ }), { key: " " });
    const knob = () => screen.getByRole("button", { name: /^R₂:/ });
    fireEvent.keyDown(knob(), { key: "ArrowRight" });
    fireEvent.keyDown(knob(), { key: "ArrowRight" });
    fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
    expect(screen.getByRole("status").getAttribute("data-correct")).toBe("true");
    cleanup();

    openAt("fq3-45", 2);
    render(<L45 />);
    fireEvent.click(screen.getByRole("button", { name: /^Fusible de 5 A/ }));
    fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
    expect(screen.getByRole("status").getAttribute("data-correct")).toBe("true");
  });
});
