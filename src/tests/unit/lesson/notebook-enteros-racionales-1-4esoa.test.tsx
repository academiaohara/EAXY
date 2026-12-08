import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import A01, { checkAbsoluteLine } from "@/components/lesson/notebook/eso4a/A01EnterosRecta";
import A02, {
  checkCombinedIntegers,
  INITIAL_COMBINED_INTEGERS,
  toggleProductSign,
  toggleTermFlip,
} from "@/components/lesson/notebook/eso4a/A02OperacionesEnteros";
import A03, {
  checkIntPowerSimplify,
  INITIAL_INT_POWER,
  pickIntPowerChip,
  toggleIntPowerSign,
} from "@/components/lesson/notebook/eso4a/A03PotenciasEntera";
import A04, { checkRationalMidpoint } from "@/components/lesson/notebook/eso4a/A04NumerosRacionales";
import { notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);

const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

describe("4.º ESO A · 01 Números enteros y racionales (lecciones 1–4)", () => {
  it("las cuatro primeras lecciones del tema abren su libreta", () => {
    expect(notebookTopicForLesson("enteros-recta-valor-absoluto-4eso")).toBe("n4a-01");
    expect(notebookTopicForLesson("operaciones-enteros-4eso")).toBe("n4a-02");
    expect(notebookTopicForLesson("potencias-base-entera-4eso")).toBe("n4a-03");
    expect(notebookTopicForLesson("numeros-racionales-4eso")).toBe("n4a-04");
  });

  it("validador puro A01: valor absoluto, opuestos y distancia", () => {
    expect(checkAbsoluteLine(-7, 7, -2).ok).toBe(true);
    expect(checkAbsoluteLine(7, -7, -2).ok).toBe(false);
    expect(checkAbsoluteLine(7, -7, -2).message).toMatch(/negativo/);
    expect(checkAbsoluteLine(-5, 5, -2).message).toMatch(/−7/);
    expect(checkAbsoluteLine(-7, 4, -2).message).toMatch(/opuesto/);
    expect(checkAbsoluteLine(-7, 7, 1).message).toMatch(/entre A/);
    expect(checkAbsoluteLine(-7, 7, -4).message).toMatch(/distancia/);
  });

  it("validador puro A02: paréntesis, regla de signos y resultado en recta", () => {
    let s = INITIAL_COMBINED_INTEGERS;
    expect(checkCombinedIntegers(s).ok).toBe(false);
    expect(checkCombinedIntegers(s).message).toMatch(/tres términos/);

    s = toggleTermFlip(s, 0);
    expect(checkCombinedIntegers(s).message).toMatch(/primer término/);

    s = toggleTermFlip(toggleTermFlip(s, 1), 2);
    expect(checkCombinedIntegers(s).message).toMatch(/dos negativos/);

    s = toggleProductSign(s);
    expect(checkCombinedIntegers(s).message).toMatch(/17/);

    s = { ...s, r: 17 };
    expect(checkCombinedIntegers(s).ok).toBe(true);
    expect(checkCombinedIntegers(s).message).toMatch(/17/);
  });

  it("validador puro A03: signo de potencia, partir 6 en 2·3 y tachar factores", () => {
    let s = INITIAL_INT_POWER;
    expect(checkIntPowerSimplify(s).ok).toBe(false);
    expect(checkIntPowerSimplify(s).message).toMatch(/signo/);

    s = toggleIntPowerSign(s);
    expect(checkIntPowerSimplify(s).message).toMatch(/denominador/);

    // Parte los dos 6 en 2 · 3 (en índice 0 y luego en índice 2)
    s = pickIntPowerChip(s, "num", 0);
    s = pickIntPowerChip(s, "num", 2);
    // Ahora num = [2, 3, 2, 3, 5, 5, 5], den = [3, 3, 5, 5]
    s = pickIntPowerChip(pickIntPowerChip(s, "num", 1), "den", 0);
    s = pickIntPowerChip(pickIntPowerChip(s, "num", 3), "den", 1);
    s = pickIntPowerChip(pickIntPowerChip(s, "num", 4), "den", 2);
    s = pickIntPowerChip(pickIntPowerChip(s, "num", 5), "den", 3);
    expect(checkIntPowerSimplify(s).ok).toBe(true);
    expect(checkIntPowerSimplify(s).message).toMatch(/−20/);
  });

  it("validador puro A04: racionales negativos, positivos y punto medio en quintos", () => {
    expect(checkRationalMidpoint(-7, 13, 3).ok).toBe(true);
    expect(checkRationalMidpoint(-3, 13, 3).ok).toBe(false);
    expect(checkRationalMidpoint(-3, 13, 3).message).toMatch(/izquierda de −1/);
    expect(checkRationalMidpoint(-7, 5, 3).message).toMatch(/13\/5/);
    expect(checkRationalMidpoint(-7, 13, 0).message).toMatch(/3\/5/);
  });

  it("las cuatro hojas de reto carecen de textbox y muestran «Comprobar construcción»", () => {
    for (const [id, Lesson] of [
      ["n4a-01", A01],
      ["n4a-02", A02],
      ["n4a-03", A03],
      ["n4a-04", A04],
    ] as const) {
      openAt(id, 3);
      render(<Lesson />);
      expect(screen.queryAllByRole("textbox")).toHaveLength(0);
      const checkBtn = screen.getByRole("button", { name: "Comprobar construcción" });
      expect(checkBtn).toBeInTheDocument();
      fireEvent.click(checkBtn);
      expect(screen.getByRole("status")).toHaveAttribute("data-correct", "false");
      cleanup();
    }
  });

  it("el reto A03 se resuelve manipulando signo y fichas sin escribir", () => {
    openAt("n4a-03", 3);
    render(<A03 />);
    fireEvent.click(screen.getByRole("button", { name: "Signo del resultado: +" }));
    // Parte los dos 6 en 2 · 3
    fireEvent.click(screen.getAllByRole("button", { name: "Numerador 6" })[0]!);
    fireEvent.click(screen.getAllByRole("button", { name: "Numerador 6" })[0]!);
    // Tacha dos 3 y dos 5
    fireEvent.click(screen.getAllByRole("button", { name: "Numerador 3" })[0]!);
    fireEvent.click(screen.getAllByRole("button", { name: "Denominador 3" })[0]!);
    fireEvent.click(screen.getAllByRole("button", { name: "Numerador 3" })[1]!);
    fireEvent.click(screen.getAllByRole("button", { name: "Denominador 3" })[1]!);
    fireEvent.click(screen.getAllByRole("button", { name: "Numerador 5" })[0]!);
    fireEvent.click(screen.getAllByRole("button", { name: "Denominador 5" })[0]!);
    fireEvent.click(screen.getAllByRole("button", { name: "Numerador 5" })[1]!);
    fireEvent.click(screen.getAllByRole("button", { name: "Denominador 5" })[1]!);
    fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
    expect(screen.getByRole("status")).toHaveAttribute("data-correct", "true");
  });
});
