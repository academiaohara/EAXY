import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { LessonStepControlProvider } from "@/components/lesson/LessonStepControlContext";
import { FractionWork } from "@/components/lesson/steps/FractionWork";
import { planFraccion, revisarEtapa, type FractionWorkParams } from "@/lib/lesson/fraction-work";
import type { FractionWorkStep } from "@/lib/lesson/types";

const medioMasTercio: FractionWorkParams = { a: 1, b: 2, c: 1, d: 3, op: "+" };
const resta: FractionWorkParams = { a: 5, b: 6, c: 1, d: 2, op: "-" };

describe("planFraccion", () => {
  it("usa el m.c.m. y no añade la etapa de simplificar si no hace falta", () => {
    const plan = planFraccion(medioMasTercio);
    expect(plan).toMatchObject({ m: 6, n1: 3, n2: 2, res: 5, sn: 5, sd: 6 });
    expect(plan.etapas).toEqual(["denominador", "equivalentes", "numeradores"]);
  });

  it("acepta otro denominador común y entonces hay que simplificar", () => {
    const plan = planFraccion(medioMasTercio, 12);
    expect(plan).toMatchObject({ m: 12, n1: 6, n2: 4, res: 10, sn: 5, sd: 6 });
    expect(plan.etapas).toContain("simplificar");
  });

  it("ignora un denominador que no es múltiplo de los dos", () => {
    expect(planFraccion(medioMasTercio, 5).m).toBe(6);
  });

  it("resta y simplifica", () => {
    expect(planFraccion(resta)).toMatchObject({ m: 6, n1: 5, n2: 3, res: 2, sn: 1, sd: 3 });
  });
});

describe("revisarEtapa", () => {
  const plan = planFraccion(resta);

  it("avisa cuando se han sumado los denominadores", () => {
    const r = revisarEtapa(medioMasTercio, planFraccion(medioMasTercio), "denominador", { m: "5" });
    expect(r.ok).toBe(false);
    if (!r.ok) expect(r.pista).toContain("no se suman");
  });

  it("da por bueno cualquier múltiplo común", () => {
    expect(revisarEtapa(resta, plan, "denominador", { m: "12" }).ok).toBe(true);
    expect(revisarEtapa(resta, plan, "denominador", { m: "4" }).ok).toBe(false);
  });

  it("señala solo el numerador que está mal", () => {
    const r = revisarEtapa(resta, plan, "equivalentes", { n1: "5", n2: "1" });
    expect(r).toMatchObject({ ok: false, mal: ["n2"] });
  });

  it("distingue sumar de restar los numeradores", () => {
    const r = revisarEtapa(resta, plan, "numeradores", { res: "8" });
    expect(r.ok).toBe(false);
    if (!r.ok) expect(r.pista).toContain("resta");
    expect(revisarEtapa(resta, plan, "numeradores", { res: "2" }).ok).toBe(true);
  });

  it("no acepta una fracción equivalente sin simplificar del todo", () => {
    const doce = planFraccion(medioMasTercio, 24);
    expect(revisarEtapa(medioMasTercio, doce, "simplificar", { sn: "10", sd: "12" }).ok).toBe(false);
    expect(revisarEtapa(medioMasTercio, doce, "simplificar", { sn: "5", sd: "6" }).ok).toBe(true);
  });
});

const step: FractionWorkStep = {
  id: "t",
  type: "fraction_work",
  title: "Resta",
  question: "Calcula $\\frac{5}{6} - \\frac{1}{2}$.",
  ...resta,
};

function escribir(campo: string, valor: string) {
  fireEvent.change(screen.getByTestId(`fraction-work-${campo}`), { target: { value: valor } });
}

describe("FractionWork", () => {
  it("se resuelve línea a línea y cuenta como correcto sin ayudas", () => {
    const onCheck = vi.fn();
    render(
      <LessonStepControlProvider>
        <FractionWork step={step} onCheck={onCheck} />
      </LessonStepControlProvider>,
    );
    const comprobar = () => fireEvent.click(screen.getByTestId("lesson-practice-check"));

    escribir("m", "8");
    comprobar();
    expect(screen.getByTestId("fraction-work-pista")).toBeTruthy();
    expect(screen.getByTestId("lesson-fraction-work").dataset.etapa).toBe("denominador");

    escribir("m", "6");
    comprobar();
    escribir("n1", "5");
    escribir("n2", "3");
    comprobar();
    escribir("res", "2");
    comprobar();
    expect(onCheck).not.toHaveBeenCalled();
    escribir("sn", "1");
    escribir("sd", "3");
    comprobar();

    expect(screen.getByTestId("lesson-fraction-work").dataset.etapa).toBe("hecho");
    expect(onCheck).toHaveBeenCalledWith({ correct: true, snapshot: { kind: "fraction_work", m: 6, isCorrect: true } });
  });

  it("ofrece ayudas progresivas (1.º pista, 2.º guía en la hoja, 3.º Ver este paso) y completa el ejercicio", () => {
    const onCheck = vi.fn();
    render(
      <LessonStepControlProvider>
        <FractionWork step={{ ...step, ...medioMasTercio }} onCheck={onCheck} />
      </LessonStepControlProvider>,
    );
    const comprobar = () => fireEvent.click(screen.getByTestId("lesson-practice-check"));

    // 1.er fallo: solo pista específica
    escribir("m", "5");
    comprobar();
    expect(screen.getByTestId("fraction-work-pista")).toBeTruthy();
    expect(screen.queryByTestId("fraction-work-guia")).toBeNull();
    expect(screen.queryByTestId("fraction-work-escribir")).toBeNull();

    // 2.º fallo: se enciende la guía visual sobre la hoja
    escribir("m", "7");
    comprobar();
    expect(screen.getByTestId("fraction-work-guia")).toBeTruthy();
    expect(screen.queryByTestId("fraction-work-escribir")).toBeNull();

    // 3.er fallo: aparece «Ver este paso» para desatascar
    escribir("m", "9");
    comprobar();
    fireEvent.click(screen.getByTestId("fraction-work-escribir"));
    expect(screen.getByTestId("fraction-work-m").textContent).toBe("6");

    escribir("n1", "3");
    escribir("n2", "2");
    comprobar();
    escribir("res", "5");
    comprobar();
    expect(onCheck).toHaveBeenCalledWith({ correct: true, snapshot: { kind: "fraction_work", m: 6, isCorrect: true } });
    expect(screen.getByTestId("lesson-practice-feedback").textContent).toContain("ámbar");
  });

  it("restaura el trabajo terminado", () => {
    render(
      <LessonStepControlProvider>
        <FractionWork step={step} onCheck={vi.fn()} saved={{ kind: "fraction_work", m: 6, isCorrect: true }} />
      </LessonStepControlProvider>,
    );
    expect(screen.getByTestId("lesson-fraction-work").dataset.etapa).toBe("hecho");
    expect(screen.getByTestId("fraction-work-sd").textContent).toBe("3");
  });
});
