import fs from "node:fs";
import path from "node:path";
import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { HandMath, HandText, handTex, isHandSpecialChar, renderHandKatex, splitHandMath } from "@/components/lesson/notebook/ejercicios/hand-math";
import { ExerciseSheet, type ExerciseSpec } from "@/components/lesson/notebook/ejercicios/ExerciseSheet";
import { Notebook } from "@/components/lesson/notebook/notebook";
import FraccionesEjercicios from "@/components/lesson/notebook/ejercicios/eso1/FraccionesEjercicios";

beforeEach(() => localStorage.clear());
afterEach(cleanup);

const EJERCICIOS_DIR = path.resolve(process.cwd(), "src/components/lesson/notebook/ejercicios");

function collectExerciseFiles(dir: string): string[] {
  const files: string[] = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) files.push(...collectExerciseFiles(full));
    else if (entry.name.endsWith("Ejercicios.tsx")) files.push(full);
  }
  return files;
}

/** Caracteres que Caveat trae nativamente (latin) o diacríticos KaTeX inocuos. */
function isCaveatChar(ch: string): boolean {
  const cp = ch.codePointAt(0)!;
  if (cp >= 0x20 && cp <= 0x7e) return true;
  return (
    "\u00A0\u200B" +
    "¡¿ÁÉÍÓÚÜÑÅØáéíóúüñ°·×÷ªº«»" +
    "\u0131\u02CA" +
    "…€−"
  ).includes(ch);
}

/** Comprueba que no queden SVGs, delimitadores ni líneas de imprenta de KaTeX sin estilo a mano. */
function findUnstyledKatexElements(visual: string): string[] {
  const issues: string[] = [];
  for (const sm of visual.matchAll(/<svg\b([^>]*)>/g)) {
    const attrs = sm[1]!;
    const hasHand = /data-hand-glyph=/.test(attrs) || /class="[^"]*\b(?:pz-sqrt-bar|pz-overarrow-head)\b/.test(attrs);
    if (!hasHand) issues.push(`SVG de imprenta sin trazo a mano (${attrs.slice(0, 80)})`);
  }
  for (const dm of visual.matchAll(/<span class="delimsizing (size[1-4])"[^>]*>([^<]+)<\/span>/g)) {
    issues.push(`Delimitador ${dm[1]} '${dm[2]}' sin trazo a mano`);
  }
  for (const lm of visual.matchAll(/<span class="(overline-line|underline-line|vertical-separator)"[^>]*><\/span>/g)) {
    issues.push(`Línea ${lm[1]} sin trazo a mano`);
  }
  return issues;
}

describe("cobertura manuscrita de símbolos en ejercicios", () => {
  it("todo símbolo matemático en tex/answerTex de todos los ejercicios tiene versión manuscrita", () => {
    const files = collectExerciseFiles(EJERCICIOS_DIR);
    expect(files.length).toBeGreaterThan(0);

    const missing: string[] = [];
    for (const file of files) {
      const source = fs.readFileSync(file, "utf8");
      const rel = path.relative(EJERCICIOS_DIR, file);
      for (const match of source.matchAll(/(?:tex|answerTex):\s*String\.raw`([^`]*)`/g)) {
        const tex = match[1]!;
        for (const piece of splitHandMath(tex)) {
          if (!("tex" in piece)) continue;
          const html = renderHandKatex(piece.tex);
          const htmlStart = html.indexOf('<span class="katex-html"');
          if (htmlStart === -1) continue;
          const visual = html.slice(htmlStart);
          if (/<span class="[^"]*\bmathbb\b[^"]*"[^>]*>[A-Za-z]<\/span>/.test(visual)) {
            missing.push(`${rel}: mathbb sin SVG en \`${tex}\``);
          }
          for (const issue of findUnstyledKatexElements(visual)) {
            missing.push(`${rel}: ${issue} en \`${tex}\``);
          }
          const plain = visual.replace(/<svg[\s\S]*?<\/svg>/g, "").replace(/<[^>]+>/g, "");
          for (const ch of plain) {
            if (!isCaveatChar(ch)) {
              const code = `U+${ch.codePointAt(0)!.toString(16).toUpperCase().padStart(4, "0")}`;
              missing.push(`${rel}: '${ch}' (${code}) sin trazo manuscrito en \`${tex}\``);
            }
          }
        }
      }
    }
    expect(missing).toEqual([]);
  });

  it("todo rótulo visible en figuras SVG y answer sin answerTex usa caracteres disponibles en Caveat", () => {
    const files = collectExerciseFiles(EJERCICIOS_DIR);
    const missing: string[] = [];
    const allowedInPlain = (ch: string) => isCaveatChar(ch) || "²³¹—–".includes(ch);
    for (const file of files) {
      const source = fs.readFileSync(file, "utf8");
      const rel = path.relative(EJERCICIOS_DIR, file);
      const lines = source.split("\n");
      lines.forEach((line, i) => {
        const ansM = line.match(/\banswer:\s*"([^"]*)"/);
        if (ansM && !/\banswerTex\s*:/.test(lines.slice(i, i + 4).join("\n"))) {
          for (const ch of ansM[1]!) {
            if (!allowedInPlain(ch)) missing.push(`${rel}:${i + 1}: '${ch}' en answer sin answerTex`);
          }
        }
      });
      for (const tm of source.matchAll(/<text\b[^>]*>([\s\S]*?)<\/text>/g)) {
        const inner = tm[1]!.replace(/\{[^}]*\}/g, "").replace(/<[^>]+>/g, "");
        for (const ch of inner) {
          if (!allowedInPlain(ch) && !/[\r\n\t]/.test(ch)) {
            missing.push(`${rel}: '${ch}' en <text> de figura SVG`);
          }
        }
      }
      for (const lm of source.matchAll(/(?<!aria-)\blabel="([^"]*)"/g)) {
        const tag = source.slice(Math.max(0, lm.index! - 120), lm.index!);
        if (/<\s*(?:Ejes|NumberLine)\b/.test(tag)) continue;
        for (const ch of lm[1]!) {
          if (!allowedInPlain(ch)) missing.push(`${rel}: '${ch}' en label="${lm[1]}"`);
        }
      }
    }
    expect(missing).toEqual([]);
  });

  it("dibuja a mano operadores, griegas y conjuntos incluso dentro de fracciones, subíndices y exponentes", () => {
    const { container } = render(
      <HandMath
        tex={String.raw`\frac{\pi \alpha + \Delta \lambda \mu \sigma}{\mathbb{R} \cap \mathbb{N} \cup \mathbb{Z} \cup \mathbb{Q} \cup \mathbb{I}} \quad (-\infty,\ 60^{\circ}) \quad (f \circ g)(x) \quad m_\perp \quad 1{,}9\angle 28^{\circ} \quad \pm 2 \quad \bar X \sim N \quad (x^n)' \quad A^* \quad \sum \int`}
      />,
    );
    const glyphs = new Set(
      [...container.querySelectorAll("[data-hand-glyph]")].map((el) => el.getAttribute("data-hand-glyph")),
    );
    for (const expected of [
      "pi",
      "alpha",
      "Delta",
      "lambda",
      "mu",
      "sigma",
      "mathbb-R",
      "cap",
      "mathbb-N",
      "cup",
      "mathbb-Z",
      "mathbb-Q",
      "mathbb-I",
      "infty",
      "circ",
      "perp",
      "angle",
      "pm",
      "sim",
      "prime",
      "ast",
      "sum",
      "int",
    ]) {
      expect(glyphs.has(expected), expected).toBe(true);
    }
    expect(handTex(String.raw`2_{60^{\circ}}`)).toBe(String.raw`2_{60\text{°}}`);
    expect(container.textContent).toContain("60°");
    expect(container.querySelector(".math-display")?.className).not.toContain("overflow-x-auto");
  });

  it("dibuja las rayas de fracción y las raíces cuadradas con trazo manuscrito", () => {
    const { container } = render(
      <HandMath tex={String.raw`\frac{(2 + i)(1 + i)}{(1 - i)(1 + i)} = \frac{1}{2} \qquad \sqrt{3} \qquad \sqrt{1^2 + (\sqrt{3})^2} \qquad \tfrac{\sqrt{3}}{2}`} />,
    );
    expect(container.querySelectorAll('.frac-line [data-hand-glyph="frac-line"]')).toHaveLength(3);
    expect(container.querySelectorAll('.sqrt [data-hand-glyph="sqrt"]')).toHaveLength(4);
  });

  it("dibuja a mano flechas de vector (sin confundir con raíz), delimitadores grandes, rayas y medias", () => {
    const { container } = render(
      <HandMath
        tex={String.raw`\vec u + \overrightarrow{AP} \quad \left(\frac{a}{b}\right) \quad \left[\frac{x^3}{3}\right] \quad \begin{cases} x \\ y \end{cases} \quad \begin{pmatrix} 1 & 2 \\ 3 & 4 \end{pmatrix} \quad \begin{vmatrix} 1 & 2 \\ 3 & 4 \end{vmatrix} \quad \left(\begin{array}{cc|c} 1 & 2 & 3 \\ 4 & 5 & 6 \\ 7 & 8 & 9 \end{array}\right) \quad \overline{A} \quad \underline{6} \quad \bar{x}`}
      />,
    );
    const glyphs = new Set(
      [...container.querySelectorAll("[data-hand-glyph]")].map((el) => el.getAttribute("data-hand-glyph")),
    );
    expect(glyphs.has("sqrt")).toBe(false);
    for (const expected of [
      "vec",
      "overrightarrow",
      "delim-lparen",
      "delim-rparen",
      "delim-lbrack",
      "delim-rbrack",
      "delim-lbrace",
      "delim-bar",
      "vertical-separator",
      "overline",
      "underline",
      "bar",
    ]) {
      expect(glyphs.has(expected), expected).toBe(true);
    }
  });

  /** Lo que queda en imprenta de una fórmula: letras que Caveat no trae y piezas de KaTeX sin trazo. */
  const unstyled = (tex: string) =>
    splitHandMath(tex).flatMap((piece) => {
      if (!("tex" in piece)) return [];
      const html = renderHandKatex(piece.tex);
      const visual = html.slice(html.indexOf('<span class="katex-html"'));
      const plain = visual.replace(/<svg[\s\S]*?<\/svg>/g, "").replace(/<[^>]+>/g, "");
      return [...findUnstyledKatexElements(visual), ...[...plain].filter((ch) => !isCaveatChar(ch))];
    });

  it.each([
    [String.raw`\chi^2`, "chi"], [String.raw`\beta`, "beta"], [String.raw`\tau`, "tau"], [String.raw`\kappa`, "kappa"],
    [String.raw`\xi`, "xi"], [String.raw`\zeta`, "zeta"], [String.raw`\phi`, "phi"], [String.raw`\epsilon`, "epsilon"],
    [String.raw`\Sigma`, "Sigma"], [String.raw`\Lambda`, "Lambda"], [String.raw`\Theta`, "Theta"], [String.raw`\Pi`, "Pi"],
    [String.raw`\Psi`, "Psi"], [String.raw`\ell`, "ell"], [String.raw`\prod_{i=1}^{n} x_i`, "prod"], [String.raw`\frac{\prod x_i}{2}`, "prod"],
    [String.raw`\oint_C E`, "oint"], [String.raw`\oint E`, "oint"], [String.raw`\frac{\oint E}{2}`, "oint"], [String.raw`\iint_S B`, "iint"],
    [String.raw`\iint B`, "iint"], [String.raw`A \rightleftharpoons B`, "rightleftharpoons"], [String.raw`F \propto x`, "propto"],
    [String.raw`a \equiv b`, "equiv"], [String.raw`\mp 1`, "mp"], [String.raw`a \ll b`, "ll"], [String.raw`a \gg b`, "gg"],
    [String.raw`\dot x`, "dot"], [String.raw`\ddot x`, "ddot"], [String.raw`\overline{AB}`, "overline"], [String.raw`\underline{x}`, "underline"],
    [String.raw`\widehat{p}`, "widehat"], [String.raw`\widehat{ABC}`, "widehat"], [String.raw`\uparrow`, "uparrow"],
    [String.raw`\downarrow`, "downarrow"], [String.raw`a \leftarrow b`, "leftarrow"], [String.raw`3\ \text{µC}`, "mu"],
  ])("%s se dibuja a mano (%s)", (tex, name) => {
    expect(unstyled(tex)).toEqual([]);
    expect(splitHandMath(tex).map((piece) => ("tex" in piece ? renderHandKatex(piece.tex) : "")).join("")).toContain(`data-hand-glyph="${name}"`);
  });

  it("Å sale como una sola letra de Caveat y lo que no tiene trazo se sigue rechazando", () => {
    expect(unstyled(String.raw`1{,}54\ \text{Å}`)).toEqual([]);
    expect(renderHandKatex(String.raw`\text{Å}`)).toContain(">Å<");
    for (const tex of [String.raw`\aleph`, String.raw`\hbar`, String.raw`\underbrace{x}_{a}`, String.raw`\text{½}`]) expect(unstyled(tex), tex).not.toEqual([]);
    for (const ch of "½ℵ∴⁄☺") expect(isHandSpecialChar(ch), ch).toBe(false);
  });

  it("HandText escribe cargas, iones y las letras de Estadística y Química", () => {
    const { container } = render(<HandText text="SO₄²⁻ + H₃O⁺ ⇌ x₊; 10⁻⁴ ± 2 ≠ χ, β, τ, µ ∝ ↑ ↓ y n₋" />);
    expect([...container.querySelectorAll("sup.pz-hand-sup")].map((el) => el.textContent)).toEqual(["2-", "+", "-4"]);
    expect([...container.querySelectorAll("sub.pz-hand-sub")].map((el) => el.textContent)).toEqual(["4", "3", "+", "-"]);
    const glyphs = [...container.querySelectorAll("[data-hand-glyph]")].map((el) => el.getAttribute("data-hand-glyph"));
    expect(glyphs).toEqual(["rightleftharpoons", "pm", "neq", "chi", "beta", "tau", "mu", "propto", "uparrow", "downarrow"]);
  });

  it("HandText dibuja glifos y exponentes/subíndices a mano conservando el texto completo", () => {
    const sample = "¿Por qué 2π · √3 ∈ ℝ, Δx ≥ 0, f ∘ g ∩ A ≈ 1, α ≤ 90° y x² + A⁻¹ + a₁₀?";
    const { container } = render(<HandText text={sample} />);
    // El texto que se lee (sin los dibujos ocultos, como la raíz de KaTeX, que lleva su texto aparte).
    const read = container.cloneNode(true) as HTMLElement;
    for (const hidden of read.querySelectorAll("[aria-hidden='true']")) hidden.remove();
    expect(read.textContent).toBe("¿Por qué 2π · √3 ∈ ℝ, Δx ≥ 0, f ∘ g ∩ A ≈ 1, α ≤ 90° y x2 + A-1 + a10?");
    const glyphs = new Set(
      [...container.querySelectorAll("[data-hand-glyph]")].map((el) => el.getAttribute("data-hand-glyph")),
    );
    for (const expected of ["pi", "sqrt", "in", "mathbb-R", "Delta", "ge", "circ", "cap", "approx", "alpha", "le"]) {
      expect(glyphs.has(expected), expected).toBe(true);
    }
    expect([...container.querySelectorAll("sup.pz-hand-sup")].map((el) => el.textContent)).toEqual(["2", "-1"]);
    expect([...container.querySelectorAll("sub.pz-hand-sub")].map((el) => el.textContent)).toEqual(["10"]);
  });

  it("HandText escribe como subíndice lo que va tras `_` (R_Fe, X_μ, Φ_máx) y no lo separa de su letra", () => {
    const { container } = render(<HandText text="Se reparte entre R_Fe y X_μ: Φ_r + 2 · Φ_máx." />);
    expect(container.textContent).toBe("Se reparte entre RFe y Xμ: Φr + 2 · Φmáx.");
    expect([...container.querySelectorAll("sub.pz-hand-sub")].map((el) => el.textContent)).toEqual(["Fe", "μ", "r", "máx"]);
    // El subíndice va dentro del mismo trozo sin cortes que su letra.
    for (const sub of container.querySelectorAll("sub.pz-hand-sub")) expect(sub.closest(".pz-hand-nowrap")).not.toBeNull();
  });

  it("HandText dibuja la raíz como en las cuentas, con el número dentro (√3, √2,5, √x)", () => {
    const { container } = render(<HandText text="Entre √3, √2,5 y √x." />);
    const roots = [...container.querySelectorAll(".pz-math-inline")];
    expect(roots.map((root) => root.querySelector(".sr-only")?.textContent)).toEqual(["√3", "√2,5", "√x"]);
    for (const root of roots) {
      // La raíz de KaTeX con el gancho y la raya a mano, y el número dentro de ella.
      const sqrt = root.querySelector(".katex .sqrt");
      expect(sqrt).not.toBeNull();
      expect(sqrt!.querySelector("svg.pz-sqrt-hook")).not.toBeNull();
    }
    expect(roots[1]!.querySelector(".katex .sqrt")!.textContent).toContain("2,5");
  });
});

describe("Enunciado fijo y contraíble en ExerciseSheet", () => {
  const SPEC: ExerciseSpec = {
    title: "Enunciado con datos",
    level: "basico",
    datos: true,
    statement: <p>Calcula el área del triángulo con los datos del dibujo.</p>,
    steps: [
      { tex: "b = 4,\\ h = 3", say: "Identificamos la base y la altura." },
      { tex: "A = 6", say: "Base por altura entre dos." },
    ],
    answer: "6",
  };
  const Fig = () => <svg aria-label="Dibujo" />;

  it("mantiene el enunciado fuera del área desplazable, empieza contraído al pasar del paso 1 y permite abrirlo y cerrarlo", () => {
    const { container, rerender } = render(<ExerciseSheet number={1} spec={SPEC} beat={0} Figure={Fig} />);
    const statement = screen.getByTestId("exercise-statement");
    const scroll = container.querySelector(".pz-scroll");
    expect(scroll).toBeTruthy();
    expect(scroll?.contains(statement)).toBe(false);
    expect(statement.hasAttribute("data-collapsed")).toBe(false);
    expect(screen.queryByTestId("exercise-statement-toggle")).toBeNull();

    rerender(<ExerciseSheet number={1} spec={SPEC} beat={1} Figure={Fig} />);
    const toggle = screen.getByTestId("exercise-statement-toggle");
    expect(toggle).toHaveAttribute("aria-expanded", "false");
    expect(statement.hasAttribute("data-collapsed")).toBe(true);

    fireEvent.click(toggle);
    expect(toggle).toHaveAttribute("aria-expanded", "true");
    expect(statement.hasAttribute("data-collapsed")).toBe(false);

    rerender(<ExerciseSheet number={1} spec={SPEC} beat={2} Figure={Fig} />);
    expect(screen.getByTestId("exercise-statement-toggle")).toHaveAttribute("aria-expanded", "true");
    expect(statement.hasAttribute("data-collapsed")).toBe(false);

    fireEvent.click(screen.getByTestId("exercise-statement-toggle"));
    expect(screen.getByTestId("exercise-statement-toggle")).toHaveAttribute("aria-expanded", "false");
    expect(statement.hasAttribute("data-collapsed")).toBe(true);

    fireEvent.click(screen.getByTestId("exercise-statement-toggle"));
    expect(statement.hasAttribute("data-collapsed")).toBe(false);

    rerender(<ExerciseSheet number={1} spec={SPEC} beat={0} Figure={Fig} />);
    expect(statement.hasAttribute("data-collapsed")).toBe(false);
    expect(screen.queryByTestId("exercise-statement-toggle")).toBeNull();

    rerender(<ExerciseSheet number={1} spec={SPEC} beat={1} Figure={Fig} />);
    expect(screen.getByTestId("exercise-statement-toggle")).toHaveAttribute("aria-expanded", "false");
    expect(statement.hasAttribute("data-collapsed")).toBe(true);
  });
});

describe("Saltar al final de la pista sin animaciones", () => {
  it("marca la hoja como instantánea al saltar al último paso y vuelve a animar al navegar por pasos", () => {
    const { container } = render(
      <Notebook
        lessonId="instant-test"
        title="Prueba"
        level="ESO"
        pages={[{ title: "Hoja", beats: 4 }]}
        onReset={() => {}}
      >
        {(_page, beat) => <p>Paso {beat}</p>}
      </Notebook>,
    );
    const content = () => container.querySelector(".nb-page-content");
    expect(content()?.hasAttribute("data-instant")).toBe(false);

    fireEvent.click(screen.getAllByRole("button", { name: /^Ir al paso/ }).at(-1)!);
    expect(content()?.getAttribute("data-instant")).toBe("true");
    expect(screen.getByText("Paso 3")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Paso anterior" }));
    expect(content()?.hasAttribute("data-instant")).toBe(false);
    expect(screen.getByText("Paso 2")).toBeInTheDocument();
  });

  it("en ejercicios resueltos muestra directamente el último paso y la respuesta al saltar al último paso", () => {
    const { container } = render(<FraccionesEjercicios />);
    fireEvent.click(screen.getAllByRole("button", { name: /^Ir al paso/ }).at(-1)!);
    expect(container.querySelector(".nb-page-content")?.getAttribute("data-instant")).toBe("true");
    expect(screen.getByTestId("exercise-answer")).toBeInTheDocument();
  });
});

describe("Jerarquía de cada paso en ExerciseSheet", () => {
  const SPEC: ExerciseSpec = {
    title: "Masa molecular",
    level: "medio",
    statement: "Calcula la masa molecular del agua.",
    steps: [
      {
        tex: String.raw`\mathrm{H_2O} \to 2\mkern2mu\mathrm{H} + \mathrm{O}`,
        say: "Contamos cuántos átomos de cada elemento contiene la molécula.",
        note: { q: "¿Por qué no aparece un 1 junto al oxígeno?", a: "Porque sin subíndice hay un solo átomo." },
      },
      { tex: String.raw`M = 2 \cdot 1 + 16 = 18`, say: "Sumamos las masas.", note: "La u es la unidad de masa atómica." },
    ],
    answer: "18 u",
  };

  it("pone primero la frase del paso y debajo la operación; la aclaración es un símbolo al final de la frase que se abre al pasar o pulsar", () => {
    render(<ExerciseSheet number={1} spec={SPEC} beat={2} />);
    const [first, second] = within(screen.getByTestId("exercise-steps")).getAllByRole("listitem");
    const line = first!.querySelector(".pz-line")!;
    expect([...line.children].map((el) => el.className.split(" ")[0])).toEqual(["pz-lead", "pz-math"]);
    const lead = first!.querySelector(".pz-lead")!;
    expect(lead.querySelector(".pz-lead-n")!.textContent).toBe("Paso 1.");
    expect(lead.querySelector(".pz-lead-say")!.textContent).toBe("Contamos cuántos átomos de cada elemento contiene la molécula.");
    expect(within(lead as HTMLElement).getByTestId("exercise-step-note")).toBeTruthy();

    const question = within(first!).getByRole("button", { name: /Por qué no aparece un 1/ });
    expect(question).toHaveAttribute("aria-expanded", "false");
    expect(within(first!).queryByRole("tooltip")).toBeNull();
    fireEvent.mouseEnter(question.parentElement!);
    expect(within(first!).getByRole("tooltip").textContent).toMatch(/sin subíndice hay un solo átomo/);
    fireEvent.mouseLeave(question.parentElement!);
    expect(within(first!).queryByRole("tooltip")).toBeNull();
    fireEvent.click(question);
    expect(question).toHaveAttribute("aria-expanded", "true");
    expect(within(first!).getByRole("tooltip")).toBeVisible();

    const info = within(second!).getByRole("button", { name: "Aclaración" });
    fireEvent.click(info);
    expect(within(second!).getByRole("tooltip").textContent).toMatch(/unidad de masa atómica/);
  });
});
