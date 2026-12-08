import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import E37, { checkLinePoints } from "@/components/lesson/notebook/eso2/E37EcuacionesDosIncognitas";
import E38, { checkSystemPoint } from "@/components/lesson/notebook/eso2/E38SistemasEcuaciones";
import E39, { checkSubstitutionScale } from "@/components/lesson/notebook/eso2/E39MetodoSustitucion";
import E40, { checkCinemaSubstitution, checkCinemaTickets } from "@/components/lesson/notebook/eso2/E40ProblemasSistemas";
import { notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);

const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

describe("2.º ESO · 07 Sistemas de ecuaciones", () => {
  it("las cuatro lecciones del tema abren su libreta", () => {
    expect(notebookTopicForLesson("ecuaciones-dos-incognitas-2eso")).toBe("n2e-37");
    expect(notebookTopicForLesson("sistemas-ecuaciones-2eso")).toBe("n2e-38");
    expect(notebookTopicForLesson("metodo-sustitucion-2eso")).toBe("n2e-39");
    expect(notebookTopicForLesson("problemas-sistemas-2eso")).toBe("n2e-40");
  });

  it("validadores puros de los cuatro retos", () => {
    expect(checkLinePoints(1, 5, 3, 1).ok).toBe(true);
    expect(checkLinePoints(2, 3, 2, 3).ok).toBe(false);
    expect(checkLinePoints(2, 3, 2, 3).message).toMatch(/coinciden/i);
    expect(checkLinePoints(1, 2, 3, 1).message).toMatch(/A\(1, 2\)/);
    expect(checkLinePoints(1, 5, 3, 4).message).toMatch(/B\(3, 4\)/);

    expect(checkSystemPoint(3, 2).ok).toBe(true);
    expect(checkSystemPoint(1, 1).ok).toBe(false);
    expect(checkSystemPoint(1, 4).message).toMatch(/x \+ y = 5/);
    expect(checkSystemPoint(2, 1).message).toMatch(/x − y = 1/);

    // Balanza de 2x + y = 12 con x = y + 3.
    expect(checkSubstitutionScale({ lx: 2, ly: 1, lu: 0, ru: 12, back: false }).message).toMatch(/x = y \+ 3/);
    expect(checkSubstitutionScale({ lx: 0, ly: 3, lu: 6, ru: 12, back: false }).message).toMatch(/3y \+ 6 = 12/);
    expect(checkSubstitutionScale({ lx: 0, ly: 3, lu: 0, ru: 6, back: false }).message).toMatch(/3y = 6/);
    expect(checkSubstitutionScale({ lx: 0, ly: 1, lu: 0, ru: 2, back: false }).message).toMatch(/y = 2/);
    expect(checkSubstitutionScale({ lx: 0, ly: 1, lu: 0, ru: 2, back: true }).ok).toBe(true);

    expect(checkCinemaTickets(8, 5).ok).toBe(true);
    expect(checkCinemaTickets(4, 4).ok).toBe(false);
    expect(checkCinemaTickets(4, 4).message).toMatch(/12 €/);
    expect(checkCinemaTickets(10, 1).message).toMatch(/18 €/);
    expect(checkCinemaSubstitution({ a: 8, subs: 1 }).ok).toBe(false);
    expect(checkCinemaSubstitution({ a: 8, subs: 1 }).message).toMatch(/n = 21 − 2a/);
    expect(checkCinemaSubstitution({ a: 6, subs: 2 }).message).toMatch(/24 €/);
    expect(checkCinemaSubstitution({ a: 6, subs: 2 }).message).toMatch(/Alarga a/);
    expect(checkCinemaSubstitution({ a: 9, subs: 2 }).message).toMatch(/Acorta a/);
    expect(checkCinemaSubstitution({ a: 8, subs: 2 }).ok).toBe(true);
  });

  it("los retos se resuelven manipulando el dibujo y sin campos de texto", () => {
    for (const [id, Lesson] of [
      ["n2e-37", E37],
      ["n2e-38", E38],
      ["n2e-39", E39],
      ["n2e-40", E40],
    ] as const) {
      openAt(id, 3);
      render(<Lesson />);
      expect(screen.queryAllByRole("textbox")).toHaveLength(0);
      expect(screen.getByRole("button", { name: "Comprobar construcción" })).toBeInTheDocument();
      cleanup();
    }
  });

  it("el botón comprobar muestra la corrección de la construcción actual", () => {
    for (const [id, Lesson] of [
      ["n2e-37", E37],
      ["n2e-38", E38],
      ["n2e-39", E39],
      ["n2e-40", E40],
    ] as const) {
      openAt(id, 3);
      render(<Lesson />);
      fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
      expect(screen.getByRole("status")).toHaveAttribute("data-correct", "false");
      cleanup();
    }
  });

  it("en el reto del cine hay que sustituir las dos n antes de que cuente el precio", () => {
    openAt("n2e-40", 3);
    render(<E40 />);
    const pieces = screen.getAllByRole("button", { name: "Sustituir esta n por 21 − 2a" });
    expect(pieces).toHaveLength(2);
    fireEvent.click(pieces[0]!);
    fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
    expect(screen.getByRole("status")).toHaveTextContent(/queda una entrada de niño/);
    fireEvent.click(screen.getByRole("button", { name: "Sustituir esta n por 21 − 2a" }));
    expect(screen.queryAllByRole("button", { name: "Sustituir esta n por 21 − 2a" })).toHaveLength(0);
    fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
    expect(screen.getByRole("status")).toHaveTextContent(/Alarga a/);
  });
});
