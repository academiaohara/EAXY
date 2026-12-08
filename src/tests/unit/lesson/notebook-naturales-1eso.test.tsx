import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import N01, { checkRounding, roundTo } from "@/components/lesson/notebook/naturales-1eso/N01Numeracion";
import N02, { checkCompensation } from "@/components/lesson/notebook/naturales-1eso/N02SumaResta";
import N03, { checkRows } from "@/components/lesson/notebook/naturales-1eso/N03MultiplicacionDivision";
import N04, { STAGES, whyNot } from "@/components/lesson/notebook/naturales-1eso/N04OrdenOperaciones";
import { nat } from "@/components/lesson/notebook/naturales-1eso/shared";
import { notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);

const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

describe("1.º ESO · Números naturales", () => {
  it("las cuatro lecciones del tema abren su libreta", () => {
    expect(notebookTopicForLesson("sistemas-numeracion-naturales")).toBe("n1e-01");
    expect(notebookTopicForLesson("suma-resta-naturales")).toBe("n1e-02");
    expect(notebookTopicForLesson("multiplicacion-division-naturales")).toBe("n1e-03");
    expect(notebookTopicForLesson("division-orden-operaciones-naturales")).toBe("n1e-04");
  });

  it("escribe los números con espacio entre grupos de tres cifras", () => {
    expect(nat(24963)).toBe("24 963");
    expect(nat(1435)).toBe("1 435");
    expect(nat(305)).toBe("305");
  });

  it("redondeo: 24 963 → 25 000 a los millares y a las centenas", () => {
    expect(roundTo(24963, 1000)).toBe(25000);
    expect(roundTo(24499, 1000)).toBe(24000);
    expect(roundTo(24500, 1000)).toBe(25000);
    expect(checkRounding(25000).ok).toBe(true);
    expect(checkRounding(24900).message).toMatch(/decenas/);
    expect(checkRounding(24800).ok).toBe(false);
  });

  it("compensar: el primer salto acaba en 400", () => {
    expect(checkCompensation(400).ok).toBe(true);
    expect(checkCompensation(397).ok).toBe(false);
    expect(checkCompensation(500).message).toMatch(/\+103/);
    expect(checkCompensation(450).ok).toBe(false);
  });

  it("filas de 5 con 38 fichas: cociente 7, resto 3", () => {
    expect(checkRows(7).ok).toBe(true);
    expect(checkRows(6).message).toMatch(/Sobran 8/);
    expect(checkRows(8).message).toMatch(/40/);
    expect(checkRows(2).ok).toBe(false);
  });

  it("orden de operaciones: cada etapa se reduce bien y explica los fallos", () => {
    const value = (tokens: string[]) =>
      Function(`return ${tokens.join(" ").replace(/−/g, "-").replace(/·/g, "*").replace(/:/g, "/")}`)() as number;
    for (const stage of STAGES) expect(value(stage.tokens)).toBe(16);
    expect(whyNot(0, 6)).toBeNull();
    expect(whyNot(0, 3)).toMatch(/paréntesis/);
    expect(whyNot(1, 1)).toMatch(/Sumas y restas/);
    expect(whyNot(1, 5)).toMatch(/izquierda/);
  });

  it("los retos se resuelven sin teclear", () => {
    for (const [id, Lesson, page] of [
      ["n1e-01", N01, 5],
      ["n1e-02", N02, 5],
      ["n1e-03", N03, 5],
    ] as const) {
      openAt(id, page);
      render(<Lesson />);
      expect(screen.queryAllByRole("textbox")).toHaveLength(0);
      expect(screen.getByRole("button", { name: "Comprobar construcción" })).toBeInTheDocument();
      cleanup();
    }
  });

  it("el reto de orden de operaciones se completa pulsando", () => {
    openAt("n1e-04", 4);
    render(<N04 />);
    expect(screen.queryAllByRole("textbox")).toHaveLength(0);
    fireEvent.click(screen.getAllByRole("button", { name: "Hacer la operación ·" })[0]!);
    expect(screen.getByText(/Hay un paréntesis/)).toBeInTheDocument();
    for (const op of ["+", "·", ":", "−"]) fireEvent.click(screen.getByRole("button", { name: `Hacer la operación ${op}` }));
    expect(screen.getByText(/Conseguido/)).toBeInTheDocument();
  });
});
