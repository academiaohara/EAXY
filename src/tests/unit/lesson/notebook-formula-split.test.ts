import { describe, expect, it } from "vitest";
import { splitFormula } from "@/components/lesson/notebook/formula-split";

describe("splitFormula: varias fórmulas en una línea", () => {
  it("parte en «,\\quad» y separa con «;»", () => {
    expect(
      splitFormula(String.raw`\varepsilon_{cc} = \frac{U_{cc}}{U_{1n}},\quad \varepsilon_{Rcc} = \frac{P_{cc}}{S_n},\quad \varepsilon_{Xcc} = \sqrt{\varepsilon_{cc}^2 - \varepsilon_{Rcc}^2}`),
    ).toEqual([
      String.raw`\varepsilon_{cc} = \frac{U_{cc}}{U_{1n}};`,
      String.raw`\varepsilon_{Rcc} = \frac{P_{cc}}{S_n};`,
      String.raw`\varepsilon_{Xcc} = \sqrt{\varepsilon_{cc}^2 - \varepsilon_{Rcc}^2}`,
    ]);
    expect(splitFormula(String.raw`P_0 = P_{Fe}, \quad \cos\varphi_0 = 1`)).toEqual([String.raw`P_0 = P_{Fe};`, String.raw`\cos\varphi_0 = 1`]);
    expect(splitFormula(String.raw`a = 1;\qquad b = 2`)).toEqual(["a = 1;", "b = 2"]);
  });

  it("parte en «,\\ » y «,\\;» entre ecuaciones o relaciones y las separa con «;»", () => {
    expect(splitFormula(String.raw`x^2 - 5x + 6 = 0 \;\Rightarrow\; x = 2,\; x = 3`)).toEqual([
      String.raw`x^2 - 5x + 6 = 0 \;\Rightarrow\; x = 2;`,
      String.raw`x = 3`,
    ]);
    expect(splitFormula(String.raw`P(2.º) = \tfrac{1}{2},\ P(3.º) = \tfrac{1}{4},\ P(4.º) = \tfrac{1}{8}`)).toEqual([
      String.raw`P(2.º) = \tfrac{1}{2};`,
      String.raw`P(3.º) = \tfrac{1}{4};`,
      String.raw`P(4.º) = \tfrac{1}{8}`,
    ]);
    expect(splitFormula(String.raw`\int x^n\,dx = \dfrac{x^{n+1}}{n + 1} + C,\ n \ne -1`)).toEqual([
      String.raw`\int x^n\,dx = \dfrac{x^{n+1}}{n + 1} + C;`,
      String.raw`n \ne -1`,
    ]);
  });

  it("parte en «\\qquad» suelto, pero no si lo que sigue aclara la fórmula anterior", () => {
    expect(splitFormula(String.raw`\bar{x} = 6 \qquad Me = 5 \qquad Mo = 4`)).toEqual([String.raw`\bar{x} = 6;`, "Me = 5;", "Mo = 4"]);
    expect(splitFormula(String.raw`x = 3 \qquad (x \neq 4)`)).toEqual([String.raw`x = 3 \qquad (x \neq 4)`]);
    expect(splitFormula(String.raw`a = 2 \qquad \text{días} \to 5`)).toEqual([String.raw`a = 2 \qquad \text{días} \to 5`]);
  });

  it("no parte dentro de llaves, paréntesis, intervalos, conjuntos ni listas de valores sin relación", () => {
    expect(splitFormula(String.raw`f(1,\quad 2) = 3`)).toEqual([String.raw`f(1,\quad 2) = 3`]);
    expect(splitFormula(String.raw`\frac{a,\quad b}{c}`)).toEqual([String.raw`\frac{a,\quad b}{c}`]);
    expect(splitFormula(String.raw`\begin{aligned}a &= 1,\quad b = 2\end{aligned}`)).toHaveLength(1);
    expect(splitFormula(String.raw`x\,\quad y \quad z`)).toEqual([String.raw`x\,\quad y \quad z`]);
    expect(splitFormula("x = 1")).toEqual(["x = 1"]);
    expect(splitFormula(String.raw`(-\infty,\ 1] \cup [3,\ +\infty)`)).toEqual([String.raw`(-\infty,\ 1] \cup [3,\ +\infty)`]);
    expect(splitFormula(String.raw`x \in \{-2,\ -1,\ 1,\ 2\}`)).toEqual([String.raw`x \in \{-2,\ -1,\ 1,\ 2\}`]);
    expect(splitFormula(String.raw`B(n, p) \approx N\left(np,\ \sqrt{npq}\right)`)).toEqual([
      String.raw`B(n, p) \approx N\left(np,\ \sqrt{npq}\right)`,
    ]);
    expect(splitFormula(String.raw`\dfrac{180^\circ + 360^\circ k}{3} = 60^\circ,\; 180^\circ,\; 300^\circ`)).toEqual([
      String.raw`\dfrac{180^\circ + 360^\circ k}{3} = 60^\circ,\; 180^\circ,\; 300^\circ`,
    ]);
    expect(splitFormula(String.raw`\dfrac{x - 1}{x + 2}:\ (0, -\tfrac12),\ (1, 0)`)).toEqual([
      String.raw`\dfrac{x - 1}{x + 2}:\ (0, -\tfrac12),\ (1, 0)`,
    ]);
    expect(splitFormula(String.raw`y = 1{,}25x + 0{,}5`)).toEqual([String.raw`y = 1{,}25x + 0{,}5`]);
  });
});
