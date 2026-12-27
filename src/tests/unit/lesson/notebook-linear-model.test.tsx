import katex from "katex";
import { describe, expect, it } from "vitest";
import { linearModelTex, splitModelRow } from "@/components/lesson/notebook/primitives";
import { renderHandKatex, splitHandMath } from "@/components/lesson/notebook/ejercicios/hand-math";

const r = String.raw;

describe("modelo lineal (min/max, s.a. y restricciones alineadas)", () => {
  it("parte cada restricción por su relación del nivel de arriba", () => {
    expect(splitModelRow(r`\sum_j x_{ij} \le a_i`)).toEqual([r`\sum_j x_{ij}`, r`\le`, "a_i"]);
    expect(splitModelRow(r`x_{ij} \ge 0`)).toEqual(["x_{ij}", r`\ge`, "0"]);
    expect(splitModelRow(r`y_j \in \{0, 1\}`)).toEqual(["y_j", r`\in`, r`\{0, 1\}`]);
    expect(splitModelRow(r`\sum_{i \le j} x_i = 1`)).toEqual([r`\sum_{i \le j} x_i`, "=", "1"]);
  });

  it("escribe un TeX que KaTeX acepta, con «s.a.» y «∀» a mano", () => {
    const tex = linearModelTex({
      sense: "min",
      objective: r`\sum_i \sum_j c_{ij}\,x_{ij}`,
      constraints: [
        { tex: r`\sum_j x_{ij} \le a_i`, forall: "i" },
        { tex: r`x_{ij} \ge 0`, forall: "i, j" },
      ],
    });
    expect(tex).toContain(r`\min`);
    expect(tex.match(/\\mathrlap\{\\text\{s\.a\.\}\}/g)).toHaveLength(1); // «s.a.» solo en la primera restricción
    expect(() => katex.renderToString(tex, { displayMode: true, throwOnError: true })).not.toThrow();
    // El entorno no se parte por los signos: va entero a KaTeX.
    expect(splitHandMath(tex)).toHaveLength(1);
    const html = renderHandKatex(tex);
    expect(html).toContain('data-hand-glyph="forall"');
    expect(html).toContain('data-hand-glyph="le"');
  });

  it("un sumatorio con índices no se separa de su ≤: misma línea base", () => {
    expect(splitHandMath(r`\sum_j x_{ij} \le a_i`)).toHaveLength(1);
    expect(splitHandMath(r`x \le 3`)).toHaveLength(3);
    expect(renderHandKatex(r`\sum_j x_{ij}`)).toContain('style="height:1.6em;width:1.2em;vertical-align:-0.55em"');
  });
});
