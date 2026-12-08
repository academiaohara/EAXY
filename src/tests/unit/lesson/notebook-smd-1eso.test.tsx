import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import N19, { checkTrack } from "@/components/lesson/notebook/naturales-1eso/N19Magnitudes";
import N20, { checkField } from "@/components/lesson/notebook/naturales-1eso/N20Longitud";
import N21, { checkLevel, complexCl } from "@/components/lesson/notebook/naturales-1eso/N21Capacidad";
import N22, { checkBalance, WEIGHTS } from "@/components/lesson/notebook/naturales-1eso/N22Peso";
import N23, { checkFarm } from "@/components/lesson/notebook/naturales-1eso/N23Superficie";
import { readTable } from "@/components/lesson/notebook/naturales-1eso/shared";
import { notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);
const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

describe("1.º ESO · Sistema métrico decimal", () => {
  it("las cinco lecciones del tema abren su libreta", () => {
    expect(notebookTopicForLesson("sistema-metrico-magnitudes")).toBe("n1e-19");
    expect(notebookTopicForLesson("sistema-metrico-longitud")).toBe("n1e-20");
    expect(notebookTopicForLesson("sistema-metrico-capacidad")).toBe("n1e-21");
    expect(notebookTopicForLesson("sistema-metrico-peso")).toBe("n1e-22");
    expect(notebookTopicForLesson("sistema-metrico-superficie")).toBe("n1e-23");
  });

  it("lee la tabla de unidades con ceros donde hacen falta", () => {
    const field = [null, "1", "0", "5", null, null, null];
    expect(readTable(field, 0)).toBe("0,105");
    expect(readTable(field, 3)).toBe("105");
    expect(readTable(field, 5)).toBe("10 500");
    expect(readTable([null, null, null, "2", "4", "3", null], 3)).toBe("2,43");
    const farm = [null, "03", "50", null, null, null, null];
    expect(readTable(farm, 1, 2)).toBe("3,5");
    expect(readTable(farm, 3, 2)).toBe("35 000");
    expect(readTable(farm, 0, 2)).toBe("0,035");
  });

  it("retos de la pista, el campo y la finca", () => {
    expect(checkTrack(350).ok).toBe(true);
    expect(checkTrack(300).message).toMatch(/3 hm/);
    expect(checkField(5).ok).toBe(true);
    expect(checkField(3).message).toMatch(/105 m/);
    expect(checkFarm(3).ok).toBe(true);
    expect(checkFarm(2).message).toMatch(/350 dam²/);
  });

  it("probeta y balanza", () => {
    expect(complexCl(135)).toBe("1 l 3 dl 5 cl");
    expect(checkLevel(135).ok).toBe(true);
    expect(checkLevel(130).message).toMatch(/Falta/);
    const on = WEIGHTS.map((w, i) => [0, 3, 4, 5].includes(i));
    expect(checkBalance(on).ok).toBe(true);
    expect(checkBalance(WEIGHTS.map(() => false)).message).toMatch(/faltan 1 350 g/);
  });

  it("los retos se resuelven sin teclear", () => {
    for (const [id, Lesson] of [
      ["n1e-19", N19],
      ["n1e-20", N20],
      ["n1e-21", N21],
      ["n1e-23", N23],
    ] as const) {
      openAt(id, 3);
      render(<Lesson />);
      expect(screen.queryAllByRole("textbox")).toHaveLength(0);
      expect(screen.getByRole("button", { name: "Comprobar construcción" })).toBeInTheDocument();
      cleanup();
    }
    openAt("n1e-22", 3);
    render(<N22 />);
    expect(screen.queryAllByRole("textbox")).toHaveLength(0);
    for (const name of ["Pesa de 1 kg", "Pesa de 200 g", "Pesa de 100 g", "Pesa de 50 g"])
      fireEvent.click(screen.getByRole("button", { name }));
    fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
    expect(screen.getByText(/Conseguido/)).toBeInTheDocument();
  });
});
