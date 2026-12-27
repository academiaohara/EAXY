import { describe, expect, it } from "vitest";
import { splitHandClauses } from "@/components/lesson/notebook/ejercicios/hand-math";

describe("splitHandClauses: la cuenta solo baja de línea entre expresiones completas", () => {
  it("corta tras «;», «,\\ » y «,\\quad», nunca junto a ≈, y convierte en «;» la coma entre ecuaciones", () => {
    expect(
      splitHandClauses(String.raw`R_{cc} \approx 12{,}96\ \Omega,\ X_{cc} \approx 29{,}7\ \Omega;\ I_{2cc} \approx 4\,831\ \text{A}`),
    ).toEqual([String.raw`R_{cc} \approx 12{,}96\ \Omega;`, String.raw`X_{cc} \approx 29{,}7\ \Omega;`, String.raw`I_{2cc} \approx 4\,831\ \text{A}`]);
    expect(splitHandClauses(String.raw`I_{1n} \approx 8{,}33\ \text{A},\quad \varepsilon_{cc} = 4{,}5\,\%`)).toEqual([
      String.raw`I_{1n} \approx 8{,}33\ \text{A};`,
      String.raw`\varepsilon_{cc} = 4{,}5\,\%`,
    ]);
    expect(splitHandClauses(String.raw`P = 200\ \text{W}, \quad Q = 100\ \text{var}`)).toEqual([
      String.raw`P = 200\ \text{W};`,
      String.raw`Q = 100\ \text{var}`,
    ]);
    expect(splitHandClauses(String.raw`x = 2,\; x = 3`)).toEqual([String.raw`x = 2;`, String.raw`x = 3`]);
  });

  it("puede bajar antes de ⇒ y no corta dentro de llaves ni de un entorno", () => {
    expect(splitHandClauses(String.raw`\Delta u \approx 2{,}66\,\% \;\Rightarrow\; U_2 \approx 389{,}4\ \text{V}`)).toEqual([
      String.raw`\Delta u \approx 2{,}66\,\% \;`,
      String.raw`\Rightarrow\; U_2 \approx 389{,}4\ \text{V}`,
    ]);
    expect(splitHandClauses(String.raw`\begin{aligned} a &= 1; \\ b &= 2 \end{aligned} \qquad \text{x; y}`)).toEqual([
      String.raw`\begin{aligned} a &= 1; \\ b &= 2 \end{aligned}`,
      String.raw`\text{x; y}`,
    ]);
  });

  it("conserva la coma en decimales, coordenadas, intervalos, conjuntos y listas de valores", () => {
    expect(splitHandClauses(String.raw`(1,\ 2)`)).toEqual([String.raw`(1,\ 2)`]);
    expect(splitHandClauses(String.raw`(-\infty,\ 1] \cup [3,\ +\infty)`)).toEqual([String.raw`(-\infty,\ 1] \cup [3,\ +\infty)`]);
    expect(splitHandClauses(String.raw`x \in \{-2,\ -1,\ 1,\ 2\}`)).toEqual([String.raw`x \in \{-2,\ -1,\ 1,\ 2\}`]);
    expect(splitHandClauses(String.raw`x = 1{,}25`)).toEqual([String.raw`x = 1{,}25`]);
    expect(splitHandClauses(String.raw`x = 1,\ 2,\ 3`)).toEqual([String.raw`x = 1,`, "2,", "3"]);
    expect(splitHandClauses(String.raw`\frac{0^{\circ} + 360^{\circ}\,k}{3} = 0^{\circ},\ 120^{\circ},\ 240^{\circ}`)).toEqual([
      String.raw`\frac{0^{\circ} + 360^{\circ}\,k}{3} = 0^{\circ},`,
      String.raw`120^{\circ},`,
      String.raw`240^{\circ}`,
    ]);
  });
});
