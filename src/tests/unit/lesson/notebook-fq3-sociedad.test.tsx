import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import L46, { checkRain, phOf, timesMoreAcid } from "@/components/lesson/notebook/fq3/L46Ph";
import L47, { checkDose, perLitre } from "@/components/lesson/notebook/fq3/L47Etiquetado";
import L48, { avoided, checkTrip, emissions } from "@/components/lesson/notebook/fq3/L48Combustibles";
import L49, { checkCO2, increase } from "@/components/lesson/notebook/fq3/L49Invernadero";
import L50, { checkRecycling, recycledKg } from "@/components/lesson/notebook/fq3/L50Residuos";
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

describe("Física y Química 3.º ESO · 10 Química y sociedad", () => {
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
    expect(checkDose(40).message).toMatch(/8 mL por litro.*no desinfecta/);
    expect(checkDose(160).message).toMatch(/32 mL por litro.*más de lo que/);
    expect(checkTrip(400).ok).toBe(true);
    expect(checkTrip(200).message).toMatch(/18000 g = 18 kg/);
    expect(checkCO2(420).ok).toBe(true);
    expect(checkCO2(340).message).toMatch(/≈ 21,4 %/);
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

  it("la gota de pH se mueve con el teclado en los dos sentidos", () => {
    openAt("fq3-46", 2);
    render(<L46 />);
    const drop = () => screen.getByRole("button", { name: /^Lluvia ácida/ });
    fireEvent.keyDown(drop(), { key: "ArrowLeft" });
    fireEvent.keyDown(drop(), { key: "ArrowLeft" });
    fireEvent.keyDown(drop(), { key: "ArrowLeft" });
    expect(drop()).toHaveAccessibleName("Lluvia ácida con pH 2,6");
    fireEvent.keyDown(drop(), { key: "ArrowRight" });
    expect(drop()).toHaveAccessibleName("Lluvia ácida con pH 3,6");
    fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
    expect(screen.getByRole("status").getAttribute("data-correct")).toBe("true");
  });
});
