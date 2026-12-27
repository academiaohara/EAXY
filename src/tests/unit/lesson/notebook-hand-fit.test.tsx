import { describe, expect, it } from "vitest";
import {
  handProseLines,
  nextHandFit,
  renderHandKatex,
  splitAtRelations,
  splitHandClauses,
} from "@/components/lesson/notebook/ejercicios/hand-math";

const r = String.raw;

describe("cuentas que no caben en la pizarra", () => {
  it("parte delante de cada signo suelto y no dentro de paréntesis, llaves, \\left…\\right ni entornos", () => {
    expect(splitAtRelations("a = b = c").map((x) => x.trim())).toEqual(["a", "= b", "= c"]);
    for (const whole of [r`f(x = 2)`, r`\frac{a = b}{c}`, r`\left( a = b \right)`, r`\left\{ a = b \right.`, r`\begin{cases} x = 1 \end{cases}`]) {
      expect(splitAtRelations(whole)).toEqual([whole]);
    }
    expect(splitAtRelations(r`\left] 0, 1 \right[ = I`)).toHaveLength(2);
    expect(splitAtRelations(r`a \not= b`)).toHaveLength(1);
  });

  it("no pierde nada al partir y cada trozo se puede dibujar", () => {
    const tex = r`W_{CA} = \frac{1 + 4}{2}\,(1 - 3) = -5\ \mathrm{bar} = -500\ \mathrm{J}`;
    const parts = splitAtRelations(tex);
    expect(parts.join("")).toBe(tex);
    for (const part of parts) expect(renderHandKatex(part)).not.toContain("katex-error");
  });

  it("KaTeX conserva la caja con la que se mide el ancho", () => {
    expect(renderHandKatex("a = b")).toContain('class="katex-base"');
  });

  it("no deja una barra suelta al quitar el espacio TeX del final", () => {
    expect(splitHandClauses(r`11 > 10\ \Rightarrow \text{sí}`)[0]).toBe("11 > 10");
    expect(splitHandClauses(r`a = 2\ ;\ b = 3`)).toHaveLength(2);
  });

  it("reconoce las frases sueltas, y solo esas", () => {
    expect(handProseLines(r`\begin{array}{l}\text{caja: 5 \%}\\\text{banco}\end{array}`)).toEqual(["caja: 5 %", "banco"]);
    expect(handProseLines(r`\text{(DNI\_empleado; Horas)}`)).toEqual(["(DNI_empleado; Horas)"]);
    expect(handProseLines(r`x = \text{caja}`)).toBeNull();
  });

  it("si cabe no cambia; si no, primero baja de línea, luego encoge un poco y solo al final parte por los «+»", () => {
    const whole = { mode: "whole", scale: 1 } as const;
    const relations = { mode: "relations", scale: 1 } as const;
    expect(nextHandFit(whole, 500, 500)).toBe(whole);
    expect(nextHandFit(whole, 600, 500)).toEqual(relations);
    expect(nextHandFit(relations, 550, 500)).toEqual({ mode: "relations", scale: 0.9 });
    expect(nextHandFit(relations, 900, 500)).toEqual({ mode: "anywhere", scale: 1 });
  });

  it("siempre termina, aunque la cuenta no quepa nunca", () => {
    let fit: Parameters<typeof nextHandFit>[0] = { mode: "whole", scale: 1 };
    let tries = 0;
    for (; tries < 200; tries++) {
      const next = nextHandFit(fit, 9000, 100);
      if (next === fit) break;
      fit = next;
    }
    expect(tries).toBeLessThan(10);
    expect(fit.scale).toBeGreaterThanOrEqual(0.55);
  });
});
