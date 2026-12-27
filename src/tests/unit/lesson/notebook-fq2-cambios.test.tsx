import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import L21, { checkRearrange, zoneContents, ZONES } from "@/components/lesson/notebook/fq2/L21CambiosQuimicos";
import L22, { checkAmounts } from "@/components/lesson/notebook/fq2/L22Reacciones";
import L23, { checkBalance, tally } from "@/components/lesson/notebook/fq2/L23Ajuste";
import L24, { checkOxygen } from "@/components/lesson/notebook/fq2/L24Combustion";
import { notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);
const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

describe("Física y Química 2.º ESO; 05 Cambios físicos y químicos", () => {
  it("las cuatro lecciones del tema abren su libreta", () => {
    const slugs = ["cambios-fisicos-quimicos", "reacciones-quimicas", "conservacion-masa-ajuste", "combustion-oxidacion"];
    slugs.forEach((s, i) => expect(notebookTopicForLesson(`${s}-fq2`)).toBe(`fq2-${21 + i}`));
  });

  it("los retos del tema", () => {
    const solved: [number, number][] = [
      [ZONES[0].x - 10, ZONES[0].y],
      [ZONES[0].x + 10, ZONES[0].y],
      [ZONES[1].x - 10, ZONES[1].y],
      [ZONES[1].x + 10, ZONES[1].y],
      [ZONES[2].x - 15, ZONES[2].y],
      [ZONES[2].x + 15, ZONES[2].y],
    ];
    expect(zoneContents(solved)).toEqual([["H", "H"], ["H", "H"], ["O", "O"]]);
    expect(checkRearrange(solved).ok).toBe(true);
    const swapped = solved.map((p, i) => (i === 0 ? solved[4]! : i === 4 ? solved[0]! : p));
    expect(checkRearrange(swapped).ok).toBe(false);

    expect(checkAmounts(2, 4).ok).toBe(true);
    expect(checkAmounts(4, 4).message).toMatch(/hacen falta 2 O₂/);
    expect(checkAmounts(2, 2).message).toMatch(/salen 4 H₂O/);

    expect(tally(1, 3, 2)).toEqual({ nL: 2, hL: 6, nR: 2, hR: 6 });
    expect(checkBalance(1, 3, 2).ok).toBe(true);
    expect(checkBalance(2, 6, 4).message).toMatch(/simplificar/);
    expect(checkBalance(1, 1, 1).message).toMatch(/átomos de N/);
    expect(checkBalance(1, 2, 2).message).toMatch(/de H/);
    expect(checkBalance(0, 3, 2).ok).toBe(false);

    expect(checkOxygen(2).ok).toBe(true);
    expect(checkOxygen(1).message).toMatch(/menos/);
    expect(checkOxygen(3).message).toMatch(/más/);
  });

  it("cada hoja se dibuja en todos sus pasos y su título coincide con la pestaña", () => {
    for (const [id, Lesson, sheets] of [
      ["fq2-21", L21, 3],
      ["fq2-22", L22, 3],
      ["fq2-23", L23, 3],
      ["fq2-24", L24, 3],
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
      ["fq2-21", L21, 2],
      ["fq2-22", L22, 2],
      ["fq2-23", L23, 2],
      ["fq2-24", L24, 2],
    ] as const) {
      openAt(id, page);
      render(<Lesson />);
      fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
      expect(screen.getByRole("status").getAttribute("data-correct")).toBe("false");
      cleanup();
      localStorage.clear();
    }
  });

  it("permite ajustar el amoniaco añadiendo y quitando moléculas con ratón o teclado", () => {
    openAt("fq2-23", 2);
    render(<L23 />);
    const addHydrogen = screen.getByRole("button", { name: "Añadir una molécula de H₂" });
    fireEvent.click(addHydrogen);
    fireEvent.click(addHydrogen);
    fireEvent.click(addHydrogen);
    fireEvent.click(screen.getAllByRole("button", { name: "Quitar una molécula de H₂ (hay 4)" })[0]!);
    fireEvent.keyDown(screen.getByRole("button", { name: "Añadir una molécula de NH₃" }), { key: "Enter" });
    expect(screen.getByText("N: 2 = 2")).toBeInTheDocument();
    expect(screen.getByText("H: 6 = 6")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
    expect(screen.getByRole("status")).toHaveAttribute("data-correct", "true");
  });
});
