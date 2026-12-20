import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { hsub } from "@/components/lesson/notebook/svg-sub";

const draw = (text: string) => render(<svg><text>{hsub(text)}</text></svg>).container.querySelector("text")!;

describe("hsub: subíndices de los rótulos SVG", () => {
  it("deja igual un texto sin subíndices", () => {
    expect(hsub("Capacidad del banco")).toBe("Capacidad del banco");
    expect(hsub(42)).toBe(42);
  });

  it("dibuja X_s y x_{T2} como subíndice sin el guion bajo", () => {
    const t = draw("S_V = √3 · x_{T2}");
    expect(t.textContent).toBe("SV = √3 · xT2");
    expect([...t.querySelectorAll('tspan[data-script]')].map((s) => s.textContent)).toEqual(["V", "T2"]);
  });

  it("cambia los subíndices y superíndices Unicode por la letra normal con dy y devuelve la línea base", () => {
    const t = draw("U′₂ = rₜ·U₂ · 10⁷ m²");
    expect(t.textContent).toBe("U′2 = rt·U2 · 107 m2");
    const scripts = [...t.querySelectorAll('tspan[data-script]')];
    expect(scripts.map((s) => [s.getAttribute("data-script"), s.getAttribute("dy")])).toEqual([
      ["sub", "0.375em"],
      ["sub", "0.375em"],
      ["sub", "0.375em"],
      ["super", "-0.75em"],
      ["super", "-0.75em"],
    ]);
    for (const s of t.querySelectorAll("tspan")) {
      expect(s.getAttribute("baseline-shift")).toBeNull();
    }
    const resets = [...t.querySelectorAll('tspan[data-script-reset="true"]')];
    expect(resets.map((s) => [s.getAttribute("dy"), s.textContent])).toEqual([
      ["-0.27em", " = r"],
      ["-0.27em", " "],
      ["0.54em", " m"],
    ]);
    // El punto de multiplicar, gordo: tras un subíndice vuelve él mismo a la línea base y lleva aire si va pegado.
    const dots = [...t.querySelectorAll('tspan[data-hand-dot="true"]')];
    expect(dots.map((s) => [s.getAttribute("dy"), s.getAttribute("dx")])).toEqual([
      ["-0.2348em", "0.16em"],
      [null, null],
    ]);
  });

  it("eleva exponentes en notación científica y unidades cúbicas (10⁸, 10⁻⁴, cm³)", () => {
    for (const [input, expectedText, expectedSup] of [
      ["3 · 10⁸", "3 · 108", "8"],
      ["4,2 · 10⁻⁴", "4,2 · 10−4", "−4"],
      ["5 × 4 × 5 = 100 cm³", "5 × 4 × 5 = 100 cm3", "3"],
    ] as const) {
      const t = draw(input);
      expect(t.textContent).toBe(expectedText);
      const sup = t.querySelector('tspan[data-script="super"]');
      expect(sup?.textContent).toBe(expectedSup);
      expect(sup?.getAttribute("dy")).toBe("-0.75em");
      expect(sup?.getAttribute("dx")).toBe("0.06em");
    }
  });

  it("dibuja el separador paralelo `∥` con trazos manuscritos y sus subíndices", () => {
    const t = draw("x_T2 ∥ x_T3");
    expect(t.textContent).toBe("xT2 || xT3");
    expect(t.textContent).not.toContain("∥");
    expect([...t.querySelectorAll('tspan[data-script="sub"]')].map((s) => s.textContent)).toEqual(["T2", "T3"]);
    const par = t.querySelector('tspan[data-hand-parallel="true"]');
    expect(par).not.toBeNull();
    expect(par?.textContent).toBe("||");
  });

  it("aparta el subíndice de la prima para que no se monten (U′₂, X′_2)", () => {
    const subs = (text: string) => [...draw(text).querySelectorAll('tspan[data-script="sub"]')].map((s) => s.getAttribute("dx"));
    expect(subs("U′₂ y U₁")).toEqual(["0.32em", "0.1em"]);
    expect(subs("X′_2 + X_1")).toEqual(["0.32em", "0.1em"]);
  });

  it("aparta el superíndice tras letras altas inclinadas como la l (Cl⁻)", () => {
    const sups = (text: string) => [...draw(text).querySelectorAll('tspan[data-script="super"]')].map((s) => s.getAttribute("dx"));
    expect(sups("Cl⁻")).toEqual(["0.34em"]);
    expect(sups("Na⁺ y 18 e⁻")).toEqual(["0.06em", "0.06em"]);
  });

  it("distingue las cifras de los índices de letras y mantiene juntos los números de dos cifras", () => {
    const t = draw("C₆H₁₂O₆ · x_{T2} · U₁ · rₜ · m²");
    const digits = t.querySelectorAll("tspan[data-digits]");
    expect(Array.from(digits, (el) => el.textContent)).toEqual(["6", "12", "6", "1"]);
    expect(t.textContent).toBe("C6H12O6 · xT2 · U1 · rt · m2");
  });

  it("deja hueco antes del paréntesis y acerca el índice exterior a su pie", () => {
    const t = draw("Ca(HCO₃)₂");
    const [inside, close, outside] = t.querySelectorAll("tspan");
    expect(close.textContent).toBe(")");
    expect(parseFloat(close.getAttribute("dx")!)).toBeGreaterThan(0);
    expect(parseFloat(outside.getAttribute("dx")!)).toBeLessThan(parseFloat(inside.getAttribute("dx")!));
    expect(outside.getAttribute("dy")).toBe(inside.getAttribute("dy"));
  });
});
