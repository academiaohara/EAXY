import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import L11, { bonds, checkWater, OXYGENS } from "@/components/lesson/notebook/fq2/L11Clasificar";
import L12, { checkSolution, percent } from "@/components/lesson/notebook/fq2/L12Concentracion";
import L13, { checkHeat, MIN_TEMP, solubility } from "@/components/lesson/notebook/fq2/L13Solubilidad";
import L14, { checkDistill } from "@/components/lesson/notebook/fq2/L14Separacion";
import L15, { checkKarat } from "@/components/lesson/notebook/fq2/L15MezclasCotidianas";
import { notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);
const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

describe("Física y Química 2.º ESO; 03 Sustancias puras y mezclas", () => {
  it("las cinco lecciones del tema abren su libreta", () => {
    const slugs = ["sustancias-puras-mezclas", "disoluciones-concentracion", "solubilidad-saturacion", "tecnicas-separacion-mezclas", "mezclas-vida-cotidiana"];
    slugs.forEach((s, i) => expect(notebookTopicForLesson(`${s}-fq2`)).toBe(`fq2-${11 + i}`));
  });

  it("moléculas de agua: dos hidrógenos por oxígeno", () => {
    const [[ax, ay], [bx, by]] = OXYGENS;
    const near: [number, number][] = [
      [ax! - 30, ay!],
      [ax! + 30, ay!],
      [bx! - 30, by!],
      [bx! + 30, by!],
    ];
    expect(bonds(near)).toEqual([2, 2]);
    expect(checkWater(near).ok).toBe(true);
    const three: [number, number][] = [near[0]!, near[1]!, [ax!, ay! + 30], near[3]!];
    expect(checkWater(three).message).toMatch(/izquierda tiene 3/);
  });

  it("concentración, solubilidad, destilación y quilates", () => {
    expect(percent(20)).toBe(10);
    expect(checkSolution(20).ok).toBe(true);
    expect(checkSolution(45).message).toMatch(/225 g.*20 %.*demasiada/);
    expect(solubility(60)).toBeCloseTo(110.2, 1);
    expect(MIN_TEMP).toBe(35);
    expect(checkHeat(35).ok).toBe(true);
    expect(checkHeat(30).message).toMatch(/quedan 4 g/);
    expect(checkHeat(60).message).toMatch(/de más/);
    expect(checkDistill(85).ok).toBe(true);
    expect(checkDistill(70).message).toMatch(/no hierve ninguno/);
    expect(checkDistill(105).message).toMatch(/hierven los dos/);
    expect(checkKarat(18).ok).toBe(true);
    expect(checkKarat(12).message).toMatch(/12 quilates/);
  });

  it("cada hoja se dibuja en todos sus pasos y su título coincide con la pestaña", () => {
    for (const [id, Lesson] of [
      ["fq2-11", L11],
      ["fq2-12", L12],
      ["fq2-13", L13],
      ["fq2-14", L14],
      ["fq2-15", L15],
    ] as const) {
      for (let page = 0; page < 4; page += 1) {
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
    for (const [id, Lesson] of [
      ["fq2-11", L11],
      ["fq2-12", L12],
      ["fq2-13", L13],
      ["fq2-14", L14],
      ["fq2-15", L15],
    ] as const) {
      openAt(id, 3);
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
