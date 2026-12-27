import { createElement } from "react";
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { DerivativesLesson } from "@/components/lesson/notebook/DerivativesLesson";
import { IntegralsLesson } from "@/components/lesson/notebook/IntegralsLesson";
import {
  checkDerivativeChallenge,
  checkIntegralChallenge,
  approachSecantPoint,
  derivativeSample,
  geometricArea,
  formatCalculusNumber,
  integralValue,
  refineAll,
  refinePartition,
  riemannEstimate,
  validateDerivativeState,
  validateIntegralState,
} from "@/components/lesson/notebook/calculus";

beforeEach(() => localStorage.clear());
afterEach(cleanup);

describe("cuaderno: secantes y tangentes", () => {
  it("mantiene ambos puntos en x² y distingue el cociente de la derivada", () => {
    const s = derivativeSample(1, 2);
    expect(s).toMatchObject({
      a: 1,
      b: 2,
      fa: 1,
      fb: 4,
      dx: 1,
      dy: 3,
      secant: 3,
      tangent: 2,
    });
    expect(derivativeSample(1, 0).secant).toBe(1);
    expect(derivativeSample(-2, -1).secant).toBe(-3);
  });

  it("no divide entre cero ni convierte puntos coincidentes en una secante", () => {
    expect(derivativeSample(1, 1)).toMatchObject({
      dx: 0,
      dy: 0,
      secant: null,
      tangent: 2,
    });
    expect(derivativeSample(0, 0).secant).toBeNull();
    expect(derivativeSample(1, 1 + 1e-10).secant).toBeCloseTo(2, 7);
  });

  it("se acerca a la misma pendiente por ambos lados sin confundir límite con h=0", () => {
    for (const h of [-0.1, -0.001, 0.001, 0.1]) {
      const s = derivativeSample(1.5, 1.5 + h);
      expect(s.secant).toBeCloseTo(3 + h, 9);
    }
    expect(derivativeSample(1.5, 1.5).secant).toBeNull();
  });

  it("no escribe cero para incrementos pequeños y permite salir de ambos extremos coincidentes", () => {
    let b = 2;
    for (let i = 0; i < 11; i++) b = approachSecantPoint(1, b);
    const sample = derivativeSample(1, b);
    expect(sample.dx).toBe(1 / 2048);
    expect(formatCalculusNumber(sample.dx).tex).not.toBe("0");
    expect(formatCalculusNumber(1e-20).tex).toContain("10^{-20}");
    expect(approachSecantPoint(2.5, 2.5)).toBeLessThan(2.5);
    expect(approachSecantPoint(-2.5, -2.5)).toBeGreaterThan(-2.5);
  });

  it("valida estado persistido hostil y exige una tangente construida con precisión", () => {
    expect(
      validateDerivativeState({ a: Infinity, b: -100, slope: "2" }),
    ).toEqual({ a: 1, b: -2.5, slope: 0 });
    expect(validateDerivativeState(null)).toEqual({ a: 1, b: 2, slope: 0 });
    expect(checkDerivativeChallenge(2).ok).toBe(true);
    expect(checkDerivativeChallenge(1.5).ok).toBe(false);
    expect(checkDerivativeChallenge(Number.NaN).ok).toBe(false);
  });
});

describe("cuaderno: integral orientada y área", () => {
  it("separa exactamente regiones positivas y negativas de x²−1", () => {
    expect(integralValue(-2, 2)).toBeCloseTo(4 / 3, 12);
    expect(geometricArea(-2, 2)).toBeCloseTo(4, 12);
    expect(integralValue(-1, 1)).toBeCloseTo(-4 / 3, 12);
    expect(geometricArea(-1, 1)).toBeCloseTo(4 / 3, 12);
  });

  it("invierte el signo de la integral al invertir límites y conserva el área", () => {
    for (const [a, b] of [
      [-2, 2],
      [0, 1.5],
      [-1, -2],
    ]) {
      expect(integralValue(a!, b!)).toBeCloseTo(-integralValue(b!, a!), 12);
      expect(geometricArea(a!, b!)).toBeCloseTo(geometricArea(b!, a!), 12);
    }
    expect(integralValue(1, 1)).toBe(0);
    expect(geometricArea(1, 1)).toBe(0);
    expect(riemannEstimate(1, 1, [0, 0.5, 1])).toBe(0);
  });

  it("refina un solo rectángulo conservando el resto y reduce el error global", () => {
    const partition = [0, 0.25, 0.5, 0.75, 1];
    expect(refinePartition(partition, 1)).toEqual([
      0, 0.25, 0.375, 0.5, 0.75, 1,
    ]);
    expect(partition).toEqual([0, 0.25, 0.5, 0.75, 1]);
    const error = (p: number[]) =>
      Math.abs(riemannEstimate(-2, 2, p) - integralValue(-2, 2));
    expect(error(refineAll(partition))).toBeLessThan(error(partition) / 3);
    expect(riemannEstimate(2, -2, partition)).toBeCloseTo(
      -riemannEstimate(-2, 2, partition),
      12,
    );
  });

  it("acota particiones y restaura valores finitos incluso con JSON corrupto", () => {
    let partition = [0, 1];
    for (let i = 0; i < 10; i++) partition = refineAll(partition);
    expect(partition).toHaveLength(65);
    expect(refinePartition(partition, 0)).toHaveLength(65);
    expect(refinePartition([0, 1], -1)).toEqual([0, 1]);
    const s = validateIntegralState({
      a: Infinity,
      b: 1000,
      t: -100,
      c: Number.NaN,
      partition: [0, 0.5, 0.5, 1],
    });
    expect(s).toEqual({
      a: -2,
      b: 2.5,
      t: -2.5,
      c: 0,
      partition: [0, 0.25, 0.5, 0.75, 1],
    });
    expect(validateIntegralState({ partition: [0, 0.3, 1] }).partition).toEqual(
      [0, 0.3, 1],
    );
  });

  it("comprueba el reto por construcción y error, rechazando intervalos degenerados", () => {
    const p = refineAll([0, 0.25, 0.5, 0.75, 1]);
    expect(checkIntegralChallenge(0, 1.5, p).ok).toBe(true);
    expect(checkIntegralChallenge(0, 1.5, [0, 1]).ok).toBe(false);
    expect(checkIntegralChallenge(0, 2, p).ok).toBe(false);
    expect(checkIntegralChallenge(1, 1, p).ok).toBe(false);
    expect(checkIntegralChallenge(1.5, 0, p).ok).toBe(false);
    expect(checkIntegralChallenge(0.9, 1.05, [0, 0.25, 0.5, 0.75, 1]).ok).toBe(
      true,
    );
  });
});

describe("cuaderno: manipulación del cálculo", () => {
  it("separa puntos coincidentes sin cambiar la hoja y mantiene la curva al usar el teclado", () => {
    render(createElement(DerivativesLesson));
    const q = screen.getByLabelText("Abscisa de Q");
    fireEvent.change(q, { target: { value: "1" } });
    fireEvent.keyDown(q, { key: "Enter" });
    expect(screen.getByText(/P y Q coinciden/)).toBeInTheDocument();
    fireEvent.keyDown(screen.getByRole("button", { name: "Q" }), {
      key: "ArrowRight",
    });
    expect(screen.queryByText(/P y Q coinciden/)).not.toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "Entre dos puntos, una pendiente" }),
    ).toBeInTheDocument();
    expect(screen.getByLabelText("Abscisa de Q")).toHaveValue("1,05");
  });

  it("no conserva una corrección de tangente cuando cambia la construcción", () => {
    render(createElement(DerivativesLesson));
    fireEvent.click(screen.getByRole("button", { name: /^Hoja 5:/ }));
    fireEvent.click(
      screen.getByRole("button", { name: "Comprobar construcción" }),
    );
    expect(screen.getByRole("status")).toHaveTextContent(
      "su pendiente aún no coincide",
    );
    fireEvent.keyDown(screen.getByRole("button", { name: "H" }), {
      key: "ArrowUp",
    });
    expect(screen.queryByRole("status")).not.toBeInTheDocument();
  });

  it("restaura la corrección del reto junto a la construcción tras recargar", () => {
    const first = render(createElement(DerivativesLesson));
    fireEvent.click(screen.getByRole("button", { name: /^Hoja 5:/ }));
    fireEvent.click(
      screen.getByRole("button", { name: "Comprobar construcción" }),
    );
    first.unmount();
    render(createElement(DerivativesLesson));
    expect(screen.getByRole("status")).toHaveTextContent(
      "su pendiente aún no coincide",
    );
  });

  it("subdivide rectángulos mediante clic y teclado sin navegar; la partición persiste", () => {
    const first = render(createElement(IntegralsLesson));
    fireEvent.click(screen.getByRole("button", { name: /^Hoja 3:/ }));
    expect(
      screen.getAllByRole("button", { name: /Subdividir rectángulo/ }),
    ).toHaveLength(4);
    fireEvent.click(
      screen.getByRole("button", { name: "Subdividir rectángulo 2" }),
    );
    expect(
      screen.getAllByRole("button", { name: /Subdividir rectángulo/ }),
    ).toHaveLength(5);
    const firstRectangle = screen.getByRole("button", {
      name: "Subdividir rectángulo 1",
    });
    firstRectangle.focus();
    fireEvent.keyDown(firstRectangle, { key: "Enter" });
    expect(
      screen.getAllByRole("button", { name: /Subdividir rectángulo/ }),
    ).toHaveLength(6);
    expect(document.activeElement).toBe(firstRectangle);
    fireEvent.keyDown(firstRectangle, { key: "Enter" });
    expect(
      screen.getAllByRole("button", { name: /Subdividir rectángulo/ }),
    ).toHaveLength(7);
    expect(document.activeElement).toBe(firstRectangle);
    fireEvent.keyDown(firstRectangle, { key: "ArrowRight" });
    expect(
      screen.getByRole("heading", {
        name: "Parte un rectángulo y observa el error",
      }),
    ).toBeInTheDocument();
    first.unmount();
    render(createElement(IntegralsLesson));
    expect(
      screen.getAllByRole("button", { name: /Subdividir rectángulo/ }),
    ).toHaveLength(7);
  });

  it("muestra incrementos no nulos muy pequeños y avisa solo si P y Q coinciden", () => {
    render(createElement(DerivativesLesson));
    fireEvent.click(screen.getAllByRole("button", { name: /^Ir al paso/ }).at(-1)!);
    const q = screen.getByLabelText("Abscisa de Q");
    fireEvent.change(q, { target: { value: "1,0001" } });
    fireEvent.keyDown(q, { key: "Enter" });
    const formulas = [...document.querySelectorAll("annotation")].map(
      (node) => node.textContent ?? "",
    );
    expect(formulas.some((text) => text.includes("10^{-4}"))).toBe(true);
    expect(document.querySelector(".katex-error")).toBeNull();
    for (const a of [2.5, -2.5]) {
      for (const label of ["Abscisa de P", "Abscisa de Q"]) {
        const input = screen.getByLabelText(label);
        fireEvent.change(input, { target: { value: String(a) } });
        fireEvent.keyDown(input, { key: "Enter" });
      }
      expect(screen.getByText(/P y Q coinciden/)).toBeInTheDocument();
      const input = screen.getByLabelText("Abscisa de Q");
      fireEvent.change(input, { target: { value: String(a / 2) } });
      fireEvent.keyDown(input, { key: "Enter" });
      expect(screen.queryByText(/P y Q coinciden/)).not.toBeInTheDocument();
    }
  });

  it("la explicación avanza por pasos con → antes de pasar de hoja y se reproduce con espacio", () => {
    const expectStep = (step: number, total: number) => {
      const steps = screen.getAllByRole("button", { name: /^Ir al paso/ });
      expect(steps).toHaveLength(total);
      expect(steps[step - 1]).toHaveAttribute("aria-current", "step");
    };
    vi.useFakeTimers();
    render(createElement(DerivativesLesson));
    expectStep(1, 3);
    fireEvent.keyDown(window, { key: "ArrowRight" });
    expectStep(2, 3);
    fireEvent.keyDown(window, { key: "ArrowRight" });
    fireEvent.keyDown(window, { key: "ArrowRight" });
    expect(
      screen.getByRole("heading", { name: "Acercar Q no es hacerlo coincidir" }),
    ).toBeInTheDocument();
    expectStep(1, 4);
    fireEvent.keyDown(window, { key: " " });
    act(() => {
      vi.advanceTimersByTime(3000);
    });
    expectStep(2, 4);
    fireEvent.keyDown(window, { key: "ArrowLeft" });
    fireEvent.keyDown(window, { key: "ArrowLeft" });
    expect(
      screen.getByRole("heading", { name: "Entre dos puntos, una pendiente" }),
    ).toBeInTheDocument();
    expectStep(3, 3);
    vi.useRealTimers();
  });

  it("restaura también la comprobación de integrales sin aceptar un intervalo vacío", () => {
    const first = render(createElement(IntegralsLesson));
    fireEvent.click(screen.getByRole("button", { name: /^Hoja 6:/ }));
    fireEvent.click(
      screen.getByRole("button", { name: "Comprobar construcción" }),
    );
    first.unmount();
    render(createElement(IntegralsLesson));
    expect(screen.getByRole("status")).toHaveTextContent(
      "coloca a entre 0 y 1",
    );
  });
});
