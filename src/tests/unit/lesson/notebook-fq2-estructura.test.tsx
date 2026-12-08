import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import L16, { checkNucleus, HIT } from "@/components/lesson/notebook/fq2/L16Modelos";
import L17, { checkAtom } from "@/components/lesson/notebook/fq2/L17Particulas";
import L18, { chargeText, checkIon } from "@/components/lesson/notebook/fq2/L18Iones";
import L19, { checkPlace, placeOf } from "@/components/lesson/notebook/fq2/L19TablaPeriodica";
import L20, { checkMethane, molarMass } from "@/components/lesson/notebook/fq2/L20Formulas";
import { shells } from "@/components/lesson/notebook/fq2/atomo";
import { notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);
const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

describe("Física y Química 2.º ESO · 04 Estructura de la materia", () => {
  it("las cinco lecciones del tema abren su libreta", () => {
    const slugs = ["modelos-atomicos", "particulas-atomo-numeros", "iones-isotopos", "tabla-periodica", "atomos-moleculas-iones"];
    slugs.forEach((s, i) => expect(notebookTopicForLesson(`${s}-fq2`)).toBe(`fq2-${16 + i}`));
  });

  it("capas, posiciones y cargas", () => {
    expect(shells(17)).toEqual([2, 8, 7]);
    expect(shells(11)).toEqual([2, 8, 1]);
    expect(placeOf(17)).toEqual({ period: 3, col: 6 });
    expect(placeOf(2)).toEqual({ period: 1, col: 7 });
    expect(chargeText(12, 10)).toBe("2+");
    expect(chargeText(17, 18)).toBe("1−");
  });

  it("los retos del tema", () => {
    expect(checkNucleus(HIT).ok).toBe(true);
    expect(checkNucleus(80).ok).toBe(false);
    expect(checkAtom(6, 8, 6).ok).toBe(true);
    expect(checkAtom(7, 7, 7).message).toMatch(/nitrógeno/);
    expect(checkAtom(6, 6, 6).message).toMatch(/másico es 12/);
    expect(checkAtom(6, 8, 7).message).toMatch(/carga −1/);
    expect(checkIon(10).ok).toBe(true);
    expect(checkIon(12).message).toMatch(/neutro/);
    expect(checkIon(13).message).toMatch(/negativo/);
    expect(checkPlace(3, 6).ok).toBe(true);
    expect(checkPlace(2, 6).message).toMatch(/periodo 2/);
    expect(checkPlace(3, 5).message).toMatch(/grupo 16/);
    expect(molarMass(1, 4)).toBe(16);
    expect(checkMethane(1, 4).ok).toBe(true);
    expect(checkMethane(2, 4).message).toMatch(/un solo carbono/);
    expect(checkMethane(1, 3).message).toMatch(/cuatro hidrógenos/);
  });

  it("cada hoja se dibuja en todos sus pasos y su título coincide con la pestaña", () => {
    for (const [id, Lesson, sheets] of [
      ["fq2-16", L16, 4],
      ["fq2-17", L17, 3],
      ["fq2-18", L18, 3],
      ["fq2-19", L19, 4],
      ["fq2-20", L20, 4],
    ] as const) {
      for (let page = 0; page < sheets; page += 1) {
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
    for (const [id, Lesson, page] of [
      ["fq2-16", L16, 3],
      ["fq2-17", L17, 2],
      ["fq2-18", L18, 2],
      ["fq2-19", L19, 3],
      ["fq2-20", L20, 3],
    ] as const) {
      openAt(id, page);
      render(<Lesson />);
      fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
      expect(screen.getByRole("status").getAttribute("data-correct")).toBe("false");
      cleanup();
      localStorage.clear();
    }
  });
});
