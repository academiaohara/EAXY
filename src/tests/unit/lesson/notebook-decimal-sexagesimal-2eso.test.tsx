import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import E10, { checkOrder, moveCard } from "@/components/lesson/notebook/eso2/E10Decimales";
import E11, { checkRound } from "@/components/lesson/notebook/eso2/E11Aproximacion";
import E12, { checkAlign, commaColumns } from "@/components/lesson/notebook/eso2/E12SumaRestaDecimales";
import E13, { checkShift, shifted } from "@/components/lesson/notebook/eso2/E13MultDivDecimales";
import E14, { checkSide } from "@/components/lesson/notebook/eso2/E14RaizDecimales";
import E15, { checkClock, toSeconds } from "@/components/lesson/notebook/eso2/E15Sexagesimal";
import E16, { checkTimes } from "@/components/lesson/notebook/eso2/E16OperacionesSexagesimales";
import { notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);
const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

describe("2.º ESO · Sistema decimal y sexagesimal", () => {
  it("las siete lecciones del tema abren su libreta", () => {
    const slugs = ["numeros-decimales", "aproximacion-decimales", "suma-resta-decimales", "multiplicacion-division-decimales", "raiz-decimales", "sistema-sexagesimal", "operaciones-sexagesimales"];
    slugs.forEach((s, i) => expect(notebookTopicForLesson(`${s}-2eso`)).toBe(`n2e-${10 + i}`));
  });

  it("ordenar y redondear", () => {
    expect(moveCard([0, 1, 2, 3, 4], 3, 0)).toEqual([3, 0, 1, 2, 4]);
    expect(checkOrder([3, 1, 4, 2, 0]).ok).toBe(true);
    expect(checkOrder([0, 1, 2, 3, 4]).message).toMatch(/2,4 está delante de 2,307/);
    expect(checkRound([7, 8]).ok).toBe(true);
    expect(checkRound([6, 8]).message).toMatch(/2,6/);
    expect(checkRound([7, 9]).message).toMatch(/2,69/);
  });

  it("columnas y comas", () => {
    expect(commaColumns([2, 3, 3])).toEqual([4, 4, 4]);
    expect(checkAlign([2, 3, 3]).ok).toBe(true);
    expect(checkAlign([1, 1, 1]).ok).toBe(false);
    expect(shifted(25, 2, 0)).toBe("0,25");
    expect(shifted(75, 1, 3)).toMatch(/^7.500$/);
    expect(checkShift(2, 2).ok).toBe(true);
    expect(checkShift(3, 3).ok).toBe(true);
    expect(checkShift(1, 2).message).toMatch(/el cociente cambia/);
    expect(checkShift(1, 1).message).toMatch(/todavía tiene decimales/);
  });

  it("raíz y sexagesimal", () => {
    expect(checkSide(35).ok).toBe(true);
    expect(checkSide(34).message).toMatch(/11,56/);
    expect(toSeconds(1, 6, 40)).toBe(4000);
    expect(checkClock(1, 6, 40).ok).toBe(true);
    expect(checkClock(1, 10, 0).message).toMatch(/4.200/);
    expect(checkTimes({ h: 4, m: 30 }, { h: 2, m: 55 }).ok).toBe(true);
    expect(checkTimes({ h: 3, m: 90 }, null).message).toMatch(/90 min/);
  });

  it("cada hoja se dibuja en todos sus pasos y su título coincide con la pestaña", () => {
    for (const [id, Lesson, sheets] of [
      ["n2e-10", E10, 5],
      ["n2e-11", E11, 4],
      ["n2e-12", E12, 3],
      ["n2e-13", E13, 5],
      ["n2e-14", E14, 4],
      ["n2e-15", E15, 5],
      ["n2e-16", E16, 5],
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

  it("el reto de las comas no enseña la suma antes de comprobar", () => {
    // Comas alineadas pero sin pulsar «Comprobar»: la suma 19,955 no aparece.
    localStorage.setItem(notebookKey("n2e-12"), JSON.stringify({ o: [1, 2, 2], checked: false }));
    openAt("n2e-12", 2);
    render(<E12 />);
    // La suma se escribe cifra a cifra en <tspan>: se busca el <text> que las reúne.
    const sum = (_: string, el: Element | null) => el?.tagName.toLowerCase() === "text" && el.textContent === "19,955";
    expect(screen.queryByText(sum)).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
    expect(screen.getByText(sum)).toBeInTheDocument();
  });

  it("las correcciones dicen qué orden de cifras falla", () => {
    expect(checkOrder([0, 1, 2, 3, 4]).message).toMatch(/en las décimas tiene 4 y 2,307 solo 3/);
    expect(checkOrder([3, 1, 2, 4, 0]).message).toMatch(/en las centésimas tiene 7 y 2,3699 solo 6/);
    expect(checkAlign([1, 1, 1]).message).toMatch(/Las unidades de 0,375 caen en la columna de las decenas de 12,5/);
    expect(checkAlign([1, 3, 2]).message).toMatch(/Las unidades de 0,375 caen en la columna de las décimas de 12,5/);
    expect(checkRound([6, 8]).message).toMatch(/primera cifra que se quita es 8/);
  });

  it("los retos se resuelven sin teclear", () => {
    for (const [id, Lesson, page] of [
      ["n2e-10", E10, 4],
      ["n2e-11", E11, 3],
      ["n2e-12", E12, 2],
      ["n2e-13", E13, 4],
      ["n2e-14", E14, 3],
      ["n2e-15", E15, 4],
    ] as const) {
      openAt(id, page);
      render(<Lesson />);
      expect(screen.queryAllByRole("textbox")).toHaveLength(0);
      expect(screen.getByRole("button", { name: "Comprobar construcción" })).toBeInTheDocument();
      cleanup();
    }
    openAt("n2e-16", 4);
    render(<E16 />);
    fireEvent.click(screen.getByRole("button", { name: "60 min → 1 h" }));
    fireEvent.click(screen.getByRole("button", { name: "Restar" }));
    expect(screen.getByText(/no llegan para quitar/)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Romper 1 h en 60 min" }));
    fireEvent.click(screen.getByRole("button", { name: "Restar" }));
    fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
    expect(screen.getByText(/Conseguido: 4 h 30 min y 2 h 55 min/)).toBeInTheDocument();
  });
});
