import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { notebookKey } from "@/components/lesson/notebook/state";
import { exerciseSetFor, exercisesHref } from "@/components/lesson/notebook/ejercicios/registry";
import { HandMath, handTex, splitHandMath } from "@/components/lesson/notebook/ejercicios/hand-math";
import { StatementText } from "@/components/lesson/notebook/ejercicios/ExerciseSheet";
import FraccionesEjercicios, {
  FRACCIONES_EJERCICIOS,
} from "@/components/lesson/notebook/ejercicios/eso1/FraccionesEjercicios";

beforeEach(() => localStorage.clear());
afterEach(cleanup);

const openAt = (page: number) =>
  localStorage.setItem(notebookKey("reading:e1e-fracciones"), JSON.stringify({ page, visited: [page] }));
const next = () => fireEvent.keyDown(window, { key: "ArrowRight" });

describe("Ejercicios resueltos; 1.º ESO Las fracciones", () => {
  it("el tema tiene su cuaderno de ejercicios y el recuento coincide", () => {
    const set = exerciseSetFor("matematicas-1-eso", "fracciones");
    expect(set?.id).toBe("e1e-fracciones");
    expect(set?.count).toBe(FRACCIONES_EJERCICIOS.length);
    expect(exerciseSetFor("matematicas-1-eso", "tema-que-no-existe")).toBeNull();
    expect(exercisesHref("matematicas-1-eso", "fracciones")).toBe(
      "/aprender/curso/matematicas-1-eso/tema/fracciones/ejercicios",
    );
  });

  it("en el paso 0 solo se ve el enunciado; cada paso añade uno y al final sale la respuesta", () => {
    render(<FraccionesEjercicios />);
    expect(screen.getByTestId("exercise-statement").textContent).toMatch(/12 onzas/);
    expect(screen.queryByTestId("exercise-steps")).toBeNull();
    expect(screen.queryByTestId("exercise-answer")).toBeNull();
    expect(screen.queryByText("Ana: 5/12")?.closest("[data-on]") ?? null).toBeNull();

    next();
    const steps = () => within(screen.getByTestId("exercise-steps")).getAllByRole("listitem");
    expect(steps()).toHaveLength(1);
    expect(steps()[0]!.textContent).toMatch(/denominador/);
    expect(screen.queryByTestId("exercise-answer")).toBeNull();

    next();
    next();
    expect(steps()).toHaveLength(3);
    expect(screen.queryByTestId("exercise-answer")).toBeNull();
    next();
    expect(steps()).toHaveLength(4);
    expect(screen.getByTestId("exercise-answer").textContent).toMatch(/5\/12.*7\/12/);
  });

  it("cada ejercicio se dibuja entero, empieza sin solución y termina con su respuesta", () => {
    FRACCIONES_EJERCICIOS.forEach((spec, page) => {
      openAt(page);
      render(<FraccionesEjercicios />);
      expect(screen.getByRole("heading", { level: 2, name: spec.title })).toBeTruthy();
      expect(screen.queryByTestId("exercise-steps")).toBeNull();
      fireEvent.click(screen.getAllByRole("button", { name: /^Ir al paso/ }).at(-1)!);
      expect(within(screen.getByTestId("exercise-steps")).getAllByRole("listitem")).toHaveLength(spec.steps.length);
      expect(screen.getByTestId("exercise-answer")).toBeTruthy();
      cleanup();
      localStorage.clear();
    });
  });

  it("escribe los decimales con coma", () => {
    const text = JSON.stringify(FRACCIONES_EJERCICIOS.map((e) => [e.answer, e.steps.map((s) => s.say)]));
    expect(text).not.toMatch(/\d\.\d/);
    expect(text).toMatch(/1,75/);
  });

  it("los signos que la letra manuscrita no trae se dibujan a mano", () => {
    expect(splitHandMath(String.raw`12 - 5 = 7 \;\Rightarrow\; \frac{7}{12}`)).toEqual([
      { tex: String.raw`12 - 5 = 7 \;` },
      { symbol: "implies" },
      { tex: String.raw`\; \frac{7}{12}` },
    ]);
    expect(splitHandMath(String.raw`x \leq 3 \to y \approx 2`).filter((p) => "symbol" in p)).toEqual([
      { symbol: "le" },
      { symbol: "to" },
      { symbol: "approx" },
    ]);
    // Dentro de llaves no se parte: la fracción tiene que seguir entera.
    expect(splitHandMath(String.raw`\frac{a \to b}{2}`)).toHaveLength(1);
    // Ni se confunde \top con \to, ni \left con \le.
    expect(splitHandMath(String.raw`\top \left( 1 \right)`)).toHaveLength(1);
    expect(handTex(String.raw`\frac{\square}{12}`)).toBe(String.raw`\frac{\boxed{\phantom{0}}}{12}`);
    expect(handTex(String.raw`3 \cdot 5`)).toBe(String.raw`3 \mathbin{⋅} 5`);
    expect(splitHandMath(String.raw`|x - 3| < 2 \iff x \in (1,\ 5)`)).toEqual([
      { tex: String.raw`\text{|}x - 3\text{|} < 2 ` },
      { symbol: "iff" },
      { tex: " x " },
      { symbol: "in" },
      { tex: String.raw` (1,\ 5)` },
    ]);
    expect(splitHandMath(String.raw`a \notin B`).filter((p) => "symbol" in p)).toEqual([{ symbol: "notin" }]);
    expect(splitHandMath(String.raw`\infty \int_0^1 x\,dx`)).toHaveLength(1);
    expect(handTex(String.raw`\frac{|a|}{2}`)).toBe(String.raw`\frac{\text{|}a\text{|}}{2}`);
    expect(handTex(String.raw`P(D \mid M)`)).toBe(String.raw`P(D \mathrel{\text{|}} M)`);
    expect(handTex(String.raw`\lvert x \rvert`)).toBe(String.raw`\text{|} x \text{|}`);
    expect(handTex(String.raw`\begin{array}{ccc|c} 1 & 2 \end{array}`)).toBe(
      String.raw`\begin{array}{ccc|c} 1 & 2 \end{array}`,
    );
    expect(handTex(String.raw`\left|x\right|`)).toBe(String.raw`\left|x\right|`);
    expect(handTex(String.raw`\|v\|`)).toBe(String.raw`\|v\|`);
    expect(handTex(String.raw`\text{|}`)).toBe(String.raw`\text{|}`);
  });

  it("las cuentas de la pizarra salen con las flechas dibujadas", () => {
    render(<FraccionesEjercicios />);
    fireEvent.click(screen.getAllByRole("button", { name: /^Ir al paso/ }).at(-1)!);
    expect(screen.getAllByRole("img", { name: "implica" }).length).toBeGreaterThan(0);
  });

  it("en la pizarra también salen a mano ⇔ y ∈ en expresiones de valor absoluto", () => {
    render(<HandMath tex={String.raw`|x - 3| < 2 \iff x \in (1,\ 5)`} />);
    expect(screen.getByRole("img", { name: "equivale a" })).toBeTruthy();
    expect(screen.getByRole("img", { name: "pertenece a" })).toBeTruthy();
  });
});

describe("Enunciados con fórmulas", () => {
  it("tipografía las fórmulas: $…$ dentro de la frase y $$…$$ en su propio renglón", () => {
    const { container } = render(
      <StatementText text={String.raw`Resuelve: $$\frac{x - 1}{4} = 1$$ y comprueba que $x = 5$.`} />,
    );
    const paragraphs = container.querySelectorAll("p");
    expect(paragraphs).toHaveLength(2);
    expect(paragraphs[0]!.textContent).toBe("Resuelve:");
    expect(container.querySelector(".pz-statement-eq .katex-display .mfrac")).not.toBeNull();
    expect(paragraphs[1]!.querySelector(".katex")).not.toBeNull();
    expect(container.textContent).not.toContain("$");
    expect(container.querySelector(".katex-error")).toBeNull();
  });
});
