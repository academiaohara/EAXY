import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { CuadernoAnim } from "@/components/lesson/cuaderno/CuadernoAnim";
import { CuadernoTrabajo } from "@/components/lesson/cuaderno/CuadernoTrabajo";
import { CuadernoProvider, esCursoMatematicas, useCuaderno } from "@/components/lesson/cuaderno/context";
import { VisualConceptual } from "@/components/lesson/cuaderno/VisualConceptual";
import { LessonPersistedStateProvider } from "@/components/lesson/LessonPersistedStateContext";
import { LessonStepControlProvider } from "@/components/lesson/LessonStepControlContext";
import { isProseWithInlineMath, MathRenderer } from "@/components/lesson/MathRenderer";
import { SlideStepView } from "@/components/lesson/slide/SlideStepView";
import { FactorDenominadorTool, expansionDecimal } from "@/components/lesson/slide/tools/FactorDenominadorTool";
import { DivisibilityGrid } from "@/components/lesson/steps/DivisibilityGrid";
import { FractionPick } from "@/components/lesson/steps/FractionPick";
import { isPuzzleAreaCorrect, sumPuzzleArea } from "@/lib/lesson/fraction-puzzles";
import { InteractiveToolStepView } from "@/components/lesson/steps/InteractiveToolStep";
import { NumberLinePick } from "@/components/lesson/steps/NumberLinePick";
import { PredictStepView } from "@/components/lesson/steps/StageSteps";
import {
  construirProcedimiento,
  normalizarValor,
  revisarPasoCuaderno,
  type MathWorkSpec,
} from "@/lib/lesson/cuaderno/motor";
import type {
  DivisibilityGridStep,
  FractionPickStep,
  MathWorkStep,
  NumberLinePickStep,
  PredictStep,
  SlideStep,
  SystemGraphToolStep,
} from "@/lib/lesson/types";

afterEach(cleanup);

function SondaCuaderno() {
  const activo = useCuaderno();
  return <span data-testid="sonda-cuaderno">{activo ? "si" : "no"}</span>;
}

describe("CuadernoProvider y alcance exclusivo de Matemáticas", () => {
  it("reconoce solo los slugs de cursos de Matemáticas", () => {
    expect(esCursoMatematicas("matematicas-1-eso")).toBe(true);
    expect(esCursoMatematicas("matematicas-ccss-2-bachillerato")).toBe(true);
    expect(esCursoMatematicas("dibujo-tecnico-1-bachillerato")).toBe(false);
    expect(esCursoMatematicas("fisica-3-eso")).toBe(false);
    expect(esCursoMatematicas("tecnologia-2-eso")).toBe(false);
  });

  it("activa el cuaderno en Matemáticas y lo desactiva en otras asignaturas", () => {
    const { rerender } = render(
      <CuadernoProvider courseSlug="matematicas-2-eso">
        <SondaCuaderno />
      </CuadernoProvider>,
    );
    expect(screen.getByTestId("sonda-cuaderno").textContent).toBe("si");

    rerender(
      <CuadernoProvider courseSlug="fisica-2-eso">
        <SondaCuaderno />
      </CuadernoProvider>,
    );
    expect(screen.getByTestId("sonda-cuaderno").textContent).toBe("no");

    rerender(
      <CuadernoProvider courseSlug="dibujo-tecnico-1-bachillerato">
        <SondaCuaderno />
      </CuadernoProvider>,
    );
    expect(screen.getByTestId("sonda-cuaderno").textContent).toBe("no");
  });
});

describe("motor declarativo de Cuaderno de Matemáticas", () => {
  it("genera ecuación lineal con x en ambos lados y diagnostica errores de signo y división", () => {
    const proc = construirProcedimiento({ kind: "ecuacion-lineal", a: 6, b: 5, c: 2, d: 21 });
    expect(proc.pasos.map((p) => p.id)).toEqual(["agrupar", "despejar"]);

    const revSigno = revisarPasoCuaderno(proc.pasos[0]!, { coef: "8", rhs: "16" });
    expect(revSigno.ok).toBe(false);
    if (!revSigno.ok) {
      expect(revSigno.mal).toEqual(["coef"]);
      expect(revSigno.pista).toContain("cambia de signo");
    }

    expect(revisarPasoCuaderno(proc.pasos[0]!, { coef: "4", rhs: "16" }).ok).toBe(true);

    const revMul = revisarPasoCuaderno(proc.pasos[1]!, { sol: "64" });
    expect(revMul.ok).toBe(false);
    if (!revMul.ok) expect(revMul.pista).toContain("dividiendo");

    expect(revisarPasoCuaderno(proc.pasos[1]!, { sol: "4" }).ok).toBe(true);
  });

  it("soporta ecuaciones con solución fraccionaria simplificada", () => {
    const proc = construirProcedimiento({ kind: "ecuacion-lineal", a: 4, b: 2, c: 0, d: 4 });
    expect(proc.pasos).toHaveLength(2);
    // 4x = 2 -> x = 1/2 (no acepta 2/4 sin simplificar)
    const sinSimp = revisarPasoCuaderno(proc.pasos[1]!, { sn: "2", sd: "4" });
    expect(sinSimp.ok).toBe(false);
    if (!sinSimp.ok) expect(sinSimp.pista).toContain("simplificar");
    expect(revisarPasoCuaderno(proc.pasos[1]!, { sn: "1", sd: "2" }).ok).toBe(true);
  });

  it("genera operaciones combinadas y normaliza comas decimales y signos Unicode", () => {
    expect(normalizarValor("−2,5", "number")).toBe("-2.5");
    const proc = construirProcedimiento({
      kind: "operacion-combinada",
      inicio: "4 + 3 \\cdot (6 - 2)",
      pasos: [
        {
          titulo: "Paréntesis",
          antes: "4 + 3 \\cdot",
          resultado: "4",
          consigna: "Calcula el paréntesis.",
          guia: "6 − 2 = 4",
        },
        {
          titulo: "Producto",
          antes: "4 +",
          resultado: "12",
          consigna: "Haz el producto.",
          guia: "3 · 4 = 12",
          errores: [{ valor: "7", pista: "Primero multiplica antes de sumar." }],
        },
        {
          titulo: "Suma",
          resultado: "16",
          consigna: "Suma final.",
          guia: "4 + 12 = 16",
        },
      ],
    });
    expect(proc.pasos).toHaveLength(3);
    const err = revisarPasoCuaderno(proc.pasos[1]!, { val: "7" });
    expect(err.ok).toBe(false);
    if (!err.ok) expect(err.pista).toContain("Primero multiplica");
  });

  it("soporta fracciones con resultado negativo y simplificación", () => {
    const proc = construirProcedimiento({ kind: "fraccion-pasos", a: 1, b: 6, c: 1, d: 2, op: "-" });
    expect(proc.pasos.map((p) => p.id)).toEqual(["denominador", "equivalentes", "numeradores", "simplificar"]);
    expect(revisarPasoCuaderno(proc.pasos[2]!, { res: "−2" }).ok).toBe(true);
    expect(revisarPasoCuaderno(proc.pasos[3]!, { sn: "-1", sd: "3" }).ok).toBe(true);
  });

  it("genera multiplicación y división de fracciones con diagnóstico de errores típicos", () => {
    const prod = construirProcedimiento({ kind: "fraccion-producto-cociente", a: 2, b: 3, c: 9, d: 8, op: "*" });
    expect(prod.pasos.map((p) => p.id)).toEqual(["multiplicar", "simplificar"]);
    const cruz = revisarPasoCuaderno(prod.pasos[0]!, { num: "16", den: "27" });
    expect(cruz.ok).toBe(false);
    if (!cruz.ok) expect(cruz.pista).toContain("cruz");
    expect(revisarPasoCuaderno(prod.pasos[0]!, { num: "18", den: "24" }).ok).toBe(true);
    expect(revisarPasoCuaderno(prod.pasos[1]!, { sn: "3", sd: "4" }).ok).toBe(true);

    const div = construirProcedimiento({ kind: "fraccion-producto-cociente", a: 3, b: 5, c: 9, d: 10, op: "/" });
    expect(div.pasos.map((p) => p.id)).toEqual(["invertir", "multiplicar", "simplificar"]);
    const sinGirar = revisarPasoCuaderno(div.pasos[0]!, { invN: "9", invD: "10" });
    expect(sinGirar.ok).toBe(false);
    if (!sinGirar.ok) expect(sinGirar.pista).toContain("vuelta");
    expect(revisarPasoCuaderno(div.pasos[0]!, { invN: "10", invD: "9" }).ok).toBe(true);
    expect(revisarPasoCuaderno(div.pasos[1]!, { num: "30", den: "45" }).ok).toBe(true);
    expect(revisarPasoCuaderno(div.pasos[2]!, { sn: "2", sd: "3" }).ok).toBe(true);
  });

  it("genera ecuaciones con paréntesis y detecta no multiplicar el término independiente", () => {
    const proc = construirProcedimiento({ kind: "ecuacion-parentesis", k: 2, a: 1, b: -3, c: 1, d: 5 });
    expect(proc.pasos.map((p) => p.id)).toEqual(["distributiva", "agrupar"]);
    const olvido = revisarPasoCuaderno(proc.pasos[0]!, { dx: "2", db: "-3" });
    expect(olvido.ok).toBe(false);
    if (!olvido.ok) expect(olvido.pista).toContain("todo");
    expect(revisarPasoCuaderno(proc.pasos[0]!, { dx: "2", db: "-6" }).ok).toBe(true);
    expect(revisarPasoCuaderno(proc.pasos[1]!, { coef: "1", rhs: "11" }).ok).toBe(true);
  });

  it("genera ecuaciones cuadráticas con diagnóstico de discriminante, -b y 2a", () => {
    const proc = construirProcedimiento({ kind: "ecuacion-cuadratica", a: 1, b: -4, c: -5 });
    expect(proc.pasos.map((p) => p.id)).toEqual(["discriminante", "formula", "soluciones"]);

    const signoMal = revisarPasoCuaderno(proc.pasos[0]!, { delta: "-4" });
    expect(signoMal.ok).toBe(false);
    if (!signoMal.ok) expect(signoMal.pista).toContain("-4ac");
    expect(revisarPasoCuaderno(proc.pasos[0]!, { delta: "36" }).ok).toBe(true);

    const sinCambiarB = revisarPasoCuaderno(proc.pasos[1]!, { nb: "-4", raiz: "6", den: "2" });
    expect(sinCambiarB.ok).toBe(false);
    if (!sinCambiarB.ok) expect(sinCambiarB.pista).toContain("-b");
    expect(revisarPasoCuaderno(proc.pasos[1]!, { nb: "4", raiz: "6", den: "2" }).ok).toBe(true);

    expect(revisarPasoCuaderno(proc.pasos[2]!, { x1: "5", x2: "-1" }).ok).toBe(true);
  });

  it("genera regla de tres directa e inversa y detecta confundirlas", () => {
    const directa = construirProcedimiento({
      kind: "regla-de-tres",
      tipo: "directa",
      a: 400,
      b: 4.6,
      c: 320,
      magnitud1: "Peso",
      magnitud2: "Precio",
      unidad1: "g",
      unidad2: "€",
    });
    const confundida = revisarPasoCuaderno(directa.pasos[0]!, { prod: "1840" });
    expect(confundida.ok).toBe(false);
    if (!confundida.ok) expect(confundida.pista).toContain("directa");
    expect(revisarPasoCuaderno(directa.pasos[0]!, { prod: "1472" }).ok).toBe(true);
    expect(revisarPasoCuaderno(directa.pasos[1]!, { sol: "3,68" }).ok).toBe(true);
  });

  it("genera sistema lineal 2×2 por reducción paso a paso", () => {
    const proc = construirProcedimiento({
      kind: "sistema-lineal",
      a1: 1,
      b1: 1,
      c1: 50,
      a2: 1,
      b2: -1,
      c2: 10,
    });
    expect(proc.pasos.map((p) => p.id)).toEqual(["reducir", "primera", "segunda"]);
    expect(revisarPasoCuaderno(proc.pasos[0]!, { coef: "2", rhs: "60" }).ok).toBe(true);
    expect(revisarPasoCuaderno(proc.pasos[1]!, { sol1: "30" }).ok).toBe(true);
    expect(revisarPasoCuaderno(proc.pasos[2]!, { sol2: "20" }).ok).toBe(true);
  });
});

const eqSpec: MathWorkSpec = { kind: "ecuacion-lineal", a: 6, b: 5, c: 2, d: 21 };

const eqStep: MathWorkStep = {
  id: "eq-1",
  type: "math_work",
  title: "Ecuación paso a paso",
  question: "Resuelve $6x + 5 = 21 + 2x$ línea a línea.",
  spec: eqSpec,
};

describe("CuadernoTrabajo y CuadernoAnim (misma spec para práctica y explicación)", () => {
  it("valida línea a línea con ayudas progresivas en 3 niveles y completa al terminar", () => {
    const onCheck = vi.fn();
    render(
      <LessonStepControlProvider>
        <CuadernoTrabajo step={eqStep} onCheck={onCheck} />
      </LessonStepControlProvider>,
    );

    const check = () => fireEvent.click(screen.getByTestId("lesson-practice-check"));

    // 1.er fallo -> pista específica
    fireEvent.change(screen.getByTestId("math-work-coef"), { target: { value: "8" } });
    fireEvent.change(screen.getByTestId("math-work-rhs"), { target: { value: "16" } });
    check();
    expect(screen.getByTestId("math-work-pista").textContent).toContain("cambia de signo");
    expect(screen.queryByTestId("math-work-guia")).toBeNull();
    expect(screen.queryByTestId("math-work-desatasco")).toBeNull();

    // 2.º fallo -> guía visual en la hoja
    fireEvent.change(screen.getByTestId("math-work-coef"), { target: { value: "5" } });
    check();
    expect(screen.getByTestId("math-work-guia")).toBeInTheDocument();
    expect(screen.queryByTestId("math-work-desatasco")).toBeNull();

    // 3.er fallo -> botón «Ver este paso»
    fireEvent.change(screen.getByTestId("math-work-coef"), { target: { value: "3" } });
    check();
    fireEvent.click(screen.getByTestId("math-work-desatasco"));

    // Ahora pasa al paso 2 (despejar)
    expect(screen.getByTestId("lesson-math-work").dataset.pasoId).toBe("despejar");
    fireEvent.change(screen.getByTestId("math-work-sol"), { target: { value: "4" } });
    check();

    expect(screen.getByTestId("lesson-math-work").dataset.pasoId).toBe("hecho");
    expect(onCheck).toHaveBeenCalledWith({
      correct: true,
      snapshot: { kind: "math_work", isCorrect: true, helpedSteps: ["agrupar"] },
    });
  });

  it("CuadernoAnim recorre la misma spec paso a paso con Anterior / Siguiente", () => {
    render(<CuadernoAnim spec={eqSpec} titulo="Cómo se resuelve" />);
    expect(screen.getByTestId("cuaderno-anim")).toHaveAttribute("data-paso", "0");
    expect(screen.getByTestId("cuaderno-anim-inicio")).toBeInTheDocument();

    fireEvent.click(screen.getByTestId("cuaderno-anim-siguiente"));
    expect(screen.getByTestId("cuaderno-anim-fila-agrupar")).toBeInTheDocument();

    fireEvent.click(screen.getByTestId("cuaderno-anim-siguiente"));
    expect(screen.getByTestId("cuaderno-anim-fila-despejar")).toBeInTheDocument();
  });
});

describe("Integración unificada de pasos existentes en el Cuaderno de Matemáticas", () => {
  it("PredictHoja muestra el enunciado en la hoja también antes de responder un test", () => {
    const predictChoice: PredictStep = {
      id: "p-test",
      type: "predict",
      title: "Problema",
      question: "Una botella tiene 1 litro y se sirven dos vasos de 1/4 de litro. ¿Cuánto queda?",
      mode: "choice",
      choices: [
        { id: "a", label: "1/2 litro" },
        { id: "b", label: "3/4 litro", incorrectFeedback: "Falta quitar el segundo vaso." },
      ],
      correctChoiceId: "a",
      explanation: "Queda medio litro.",
    };
    render(
      <CuadernoProvider force>
        <LessonPersistedStateProvider toolState={{}} onToolStateChange={() => {}}>
          <LessonStepControlProvider>
            <PredictStepView step={predictChoice} theme="board" onCheck={vi.fn()} />
          </LessonStepControlProvider>
        </LessonPersistedStateProvider>
      </CuadernoProvider>,
    );
    const hoja = screen.getByTestId("predict-hoja");
    expect(hoja.className).toContain("hoja-cuaderno");
    expect(hoja.textContent).toContain("Una botella tiene 1 litro");
  });

  it("FractionPick, NumberLinePick y DivisibilityGrid renderizan sobre la hoja del cuaderno", () => {
    const fpStep: FractionPickStep = {
      id: "fp",
      type: "fraction_pick",
      title: "Colorea",
      question: "Colorea 3/4 de la barra.",
      shape: "bar",
      numerator: 3,
      denominator: 4,
    };
    const nlStep: NumberLinePickStep = {
      id: "nl",
      type: "number_line_pick",
      title: "Recta",
      question: "Marca el 2 en la recta.",
      min: 0,
      max: 4,
      target: 2,
    };
    const dgStep: DivisibilityGridStep = {
      id: "dg",
      type: "divisibility_grid",
      title: "Divisibilidad",
      question: "Marca los divisibles.",
      numbers: [10],
      divisors: [2, 3],
    };

    const { rerender } = render(
      <CuadernoProvider force>
        <LessonStepControlProvider>
          <FractionPick step={fpStep} onCheck={vi.fn()} />
        </LessonStepControlProvider>
      </CuadernoProvider>,
    );
    expect(screen.getByTestId("practica-hoja").className).toContain("hoja-cuaderno");

    rerender(
      <CuadernoProvider force>
        <LessonStepControlProvider>
          <NumberLinePick step={nlStep} onCheck={vi.fn()} />
        </LessonStepControlProvider>
      </CuadernoProvider>,
    );
    expect(screen.getByTestId("practica-hoja").className).toContain("hoja-cuaderno");
    expect(screen.getByTestId("number-line-track")).toBeInTheDocument();

    rerender(
      <CuadernoProvider force>
        <LessonStepControlProvider>
          <DivisibilityGrid step={dgStep} onCheck={vi.fn()} />
        </LessonStepControlProvider>
      </CuadernoProvider>,
    );
    expect(screen.getByTestId("practica-hoja").className).toContain("hoja-cuaderno");
    expect(screen.getByTestId("grid-explanation")).toBeInTheDocument();
  });

  it("SlideStepView con bloque cuaderno muestra CuadernoAnim a pantalla completa", () => {
    const slideStep: SlideStep = {
      id: "s-cuaderno",
      type: "slide",
      title: "Ejemplo en el cuaderno",
      blocks: [],
      visual: { kind: "cuaderno", spec: eqSpec },
    };
    render(
      <CuadernoProvider force>
        <LessonStepControlProvider>
          <SlideStepView step={slideStep} theme="board" onContinue={vi.fn()} />
        </LessonStepControlProvider>
      </CuadernoProvider>,
    );
    expect(screen.getByTestId("lesson-slide")).toHaveAttribute("data-arrange", "cuaderno");
    expect(screen.getByTestId("cuaderno-anim")).toBeInTheDocument();
  });

  it("SystemGraphInteractiveStep se integra en CuadernoShell en Matemáticas", () => {
    const graphStep: SystemGraphToolStep = {
      id: "graf",
      type: "interactive_tool",
      title: "Solución gráfica",
      tool: "system-graph",
      content: ["El punto de corte es la solución."],
      graph: {
        lines: [
          { id: "r1", label: "$x + y = 3$", form: "standard", a: 1, b: 1, c: 3 },
          { id: "r2", label: "$x - y = 1$", form: "standard", a: 1, b: -1, c: 1 },
        ],
      },
    };
    render(
      <CuadernoProvider force>
        <LessonStepControlProvider>
          <InteractiveToolStepView step={graphStep} onContinue={vi.fn()} />
        </LessonStepControlProvider>
      </CuadernoProvider>,
    );
    expect(screen.getByTestId("cuaderno-grafica").className).toContain("hoja-cuaderno");
  });

  it("PredictHoja estilo Brilliant muestra cuadrícula 2×2 para opciones cortas y feedback inline inmediato", () => {
    const predictFracs: PredictStep = {
      id: "p-fracs",
      type: "predict",
      title: "Decimal exacto",
      question: "Una de estas fracciones tiene una expresión decimal **exacta**. ¿Cuál?",
      mode: "choice",
      choices: [
        { id: "a", label: "$\\dfrac{7}{8}$" },
        { id: "b", label: "$\\dfrac{2}{3}$", incorrectFeedback: "El denominador es $3$: da periódico." },
        { id: "c", label: "$\\dfrac{7}{30}$", incorrectFeedback: "$30$ tiene factor $3$." },
        { id: "d", label: "$\\dfrac{9}{11}$", incorrectFeedback: "$11$ no es $2$ ni $5$." },
      ],
      correctChoiceId: "a",
      explanation: "$8 = 2^3$ solo tiene factor $2$, así que es exacto.",
    };
    const onCheck = vi.fn();
    render(
      <CuadernoProvider force>
        <LessonPersistedStateProvider toolState={{}} onToolStateChange={() => {}}>
          <LessonStepControlProvider>
            <PredictStepView step={predictFracs} theme="board" onCheck={onCheck} />
          </LessonStepControlProvider>
        </LessonPersistedStateProvider>
      </CuadernoProvider>,
    );

    expect(screen.getByTestId("predict-hoja")).toHaveAttribute("data-layout", "brilliant");
    expect(screen.getByRole("group", { name: "Opciones" }).className).toContain("grid-cols-2");

    // Fallar con 2/3 muestra el feedback inline sin ocultar las tarjetas ni paginar
    fireEvent.click(screen.getByTestId("predict-choice-b"));
    fireEvent.click(screen.getByTestId("lesson-check-button"));

    expect(onCheck).toHaveBeenCalledWith(expect.objectContaining({ correct: false }));
    const fb = screen.getByTestId("lesson-predict-feedback");
    expect(fb.textContent).toContain("El denominador es");
    expect(fb.textContent).toContain("solo tiene factor");
    expect(screen.getByTestId("predict-choice-a")).toBeInTheDocument();
  });

  it("completar-fichas permite resolver pasos tocando fichas estilo Brilliant", () => {
    const fichasStep: MathWorkStep = {
      id: "fichas-gen",
      type: "math_work",
      title: "Fracción generatriz",
      question: "Construye la fracción generatriz de $2{,}3\\overline{6}$.",
      spec: {
        kind: "completar-fichas",
        inicio: "2{,}3\\overline{6}",
        pasos: [
          {
            id: "plantear",
            titulo: "Plantear la regla",
            consigna: "Coloca numerador y denominador.",
            guia: "236 − 23 entre 90.",
            pistaDefecto: "Revisa el denominador.",
            errores: [{ cuando: { den: "99" }, pista: "Con anteperiodo lleva un 0: es 90." }],
            fichas: [
              { valor: "236", etiqueta: "$236$" },
              { valor: "23", etiqueta: "$23$" },
              { valor: "90", etiqueta: "$90$" },
              { valor: "99", etiqueta: "$99$" },
            ],
            celdas: [
              { kind: "tex", tex: "=" },
              {
                kind: "frac",
                num: [
                  { kind: "input", id: "todo", label: "Todo", answer: "236", format: "int" },
                  { kind: "tex", tex: "-" },
                  { kind: "input", id: "antes", label: "Antes", answer: "23", format: "int" },
                ],
                den: [{ kind: "input", id: "den", label: "Den", answer: "90", format: "int" }],
              },
            ],
          },
        ],
        resumen: "$2{,}3\\overline{6} = \\dfrac{71}{30}$.",
      },
    };
    const onCheck = vi.fn();
    render(
      <CuadernoProvider force>
        <LessonStepControlProvider>
          <CuadernoTrabajo step={fichasStep} onCheck={onCheck} />
        </LessonStepControlProvider>
      </CuadernoProvider>,
    );

    expect(screen.getByTestId("math-work-fichas")).toBeInTheDocument();
    // Colocar 236, 23 y 99 (error diagnosticado)
    fireEvent.click(screen.getByTestId("math-work-ficha-236"));
    fireEvent.click(screen.getByTestId("math-work-ficha-23"));
    fireEvent.click(screen.getByTestId("math-work-ficha-99"));
    fireEvent.click(screen.getByTestId("lesson-practice-check"));
    expect(screen.getByTestId("math-work-pista").textContent).toContain("es 90");

    // Corregir el denominador tocando el hueco y luego la ficha 90
    fireEvent.click(screen.getByTestId("math-work-ficha-90"));
    fireEvent.click(screen.getByTestId("lesson-practice-check"));
    expect(onCheck).toHaveBeenCalledWith(expect.objectContaining({ correct: true }));
  });

  it("FactorDenominadorTool funciona sin sliders y detecta decimales exactos y periódicos", () => {
    expect(expansionDecimal(7, 30)).toMatchObject({ tipo: "periodico", plano: "0,2(3)" });
    expect(expansionDecimal(7, 10)).toMatchObject({ tipo: "exacto", plano: "0,7" });
    expect(expansionDecimal(24, 8)).toMatchObject({ tipo: "entero", plano: "3" });

    render(<FactorDenominadorTool block={{ kind: "tool", tool: "factor-denominador", params: { n: 7, d: 30 } }} />);
    expect(screen.getByTestId("factor-estado").textContent).toContain("Decimal periódico");

    // Quitar el factor 3 convierte 7/30 en 7/10 (Decimal exacto)
    fireEvent.click(screen.getByTestId("factor-activo-3-1"));
    expect(screen.getByTestId("factor-estado").textContent).toContain("Decimal exacto");

    // Añadir 7 simplifica 7/70 = 1/10 (sigue siendo Decimal exacto)
    fireEvent.click(screen.getByTestId("factor-add-7"));
    expect(screen.getByTestId("factor-estado").textContent).toContain("Decimal exacto");

    // Añadir 3 produce 7/210 = 1/30 (Decimal periódico)
    fireEvent.click(screen.getByTestId("factor-add-3"));
    expect(screen.getByTestId("factor-estado").textContent).toContain("Decimal periódico");
  });

  it("MathRenderer ajusta fracciones inline en prosa sin encoger fórmulas aisladas", () => {
    expect(isProseWithInlineMath("Colorea $\\dfrac{1}{2}$ de la figura.")).toBe(true);
    expect(isProseWithInlineMath("$\\dfrac{7}{8}$")).toBe(false);

    const { container: prose } = render(<MathRenderer text="Toca piezas para colorear $\\dfrac{1}{2}$ del cuadrado." />);
    expect(prose.querySelector(".math-prose")).not.toBeNull();
    // En prosa \dfrac se normaliza a \frac (estilo texto, sin \displaystyle forzado)
    expect(prose.innerHTML).not.toContain("\\dfrac");

    const { container: solo } = render(<MathRenderer text="$\\dfrac{7}{8}$" />);
    expect(solo.querySelector(".math-standalone")).not.toBeNull();
    expect(solo.innerHTML).toContain("\\dfrac");
  });

  it("FractionPick en modo puzzle valida áreas exactas en piezas desiguales", () => {
    expect(sumPuzzleArea("mitad-desigual", [true, false, false])).toEqual({ numerator: 1, denominator: 2 });
    expect(sumPuzzleArea("mitad-desigual", [false, true, true])).toEqual({ numerator: 1, denominator: 2 });
    expect(isPuzzleAreaCorrect("tercios-sextos", [true, true, false, false], 1, 2)).toBe(true);
    expect(isPuzzleAreaCorrect("tercios-sextos", [true, false, false, false], 1, 2)).toBe(false);

    const puzzleStep: FractionPickStep = {
      id: "puzle-test",
      type: "fraction_pick",
      title: "Mitad desigual",
      question: "Colorea $\\frac{1}{2}$ de la figura.",
      shape: "puzzle",
      puzzle: "mitad-desigual",
      numerator: 1,
      denominator: 2,
      explanation: "Dos cuartos equivalen a un medio.",
    };
    const onCheck = vi.fn();
    render(
      <CuadernoProvider force>
        <LessonStepControlProvider>
          <FractionPick step={puzzleStep} onCheck={onCheck} />
        </LessonStepControlProvider>
      </CuadernoProvider>,
    );

    // Marcar los dos cuartos inferiores (piezas 1 y 2) equivale a 1/2
    fireEvent.click(screen.getByTestId("fraction-piece-1"));
    fireEvent.click(screen.getByTestId("fraction-piece-2"));
    fireEvent.click(screen.getByTestId("lesson-practice-check"));

    expect(onCheck).toHaveBeenCalledWith(expect.objectContaining({ correct: true }));
    expect(screen.getByTestId("fraction-readout").textContent).toContain("Área coloreada");
  });

  it("VisualConceptual renderiza todos los esquemas transversales (báscula, platos, recta, barra, máquina)", () => {
    const { rerender } = render(
      <VisualConceptual visual={{ kind: "balanza-digital", incognitas: 4, letra: "c", constante: 3, pantalla: "11" }} />,
    );
    expect(screen.getByTestId("visual-balanza-digital")).toBeInTheDocument();

    rerender(
      <VisualConceptual
        visual={{
          kind: "balanza-platos",
          izquierda: { incognitas: 3, constante: 2 },
          derecha: { incognitas: 1, constante: 8 },
        }}
      />,
    );
    expect(screen.getByTestId("visual-balanza-platos")).toBeInTheDocument();

    rerender(
      <VisualConceptual
        visual={{
          kind: "recta-saltos",
          min: -10,
          max: 4,
          inicio: -4,
          saltos: [{ delta: -5, etiqueta: "−5" }],
          ocultarFinal: true,
        }}
      />,
    );
    expect(screen.getByTestId("visual-recta-saltos")).toBeInTheDocument();

    rerender(
      <VisualConceptual
        visual={{
          kind: "barra-proporcion",
          total: "100 % = 80 €",
          partes: [
            { peso: 25, etiqueta: "25 %", subtitulo: "?" },
            { peso: 75, etiqueta: "75 %", tono: "muted" },
          ],
        }}
      />,
    );
    expect(screen.getByTestId("visual-barra-proporcion")).toBeInTheDocument();

    rerender(
      <VisualConceptual visual={{ kind: "maquina-funcion", entrada: "$x = 3$", regla: "$2x + 1$", salida: "$?$" }} />,
    );
    expect(screen.getByTestId("visual-maquina-funcion")).toBeInTheDocument();

    rerender(
      <VisualConceptual
        visual={{
          kind: "plano-coordenadas",
          guias: true,
          puntos: [{ x: 3, y: -2, interrogacion: true }],
        }}
      />,
    );
    expect(screen.getByTestId("visual-plano-coordenadas")).toBeInTheDocument();

    rerender(
      <VisualConceptual
        visual={{
          kind: "angulo-visual",
          modo: "triangulo",
          etiquetas: ["?", "55°", "65°"],
        }}
      />,
    );
    expect(screen.getByTestId("visual-angulo")).toBeInTheDocument();

    rerender(
      <VisualConceptual
        visual={{
          kind: "urna-probabilidad",
          grupos: [
            { cantidad: 3, color: "blue", nombre: "azules" },
            { cantidad: 2, color: "orange", nombre: "naranjas" },
          ],
        }}
      />,
    );
    expect(screen.getByTestId("visual-urna-probabilidad")).toBeInTheDocument();
  });
});
