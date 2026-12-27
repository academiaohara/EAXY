import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import A33Monomios, { checkMonomioConstruct4, INITIAL_MONOMIO4 } from "@/components/lesson/notebook/eso4a/A33Monomios";
import A34OperacionesMonomios, {
  checkMonomioOps4,
  INITIAL_OP4,
  pickDenOp4,
  pickNumOp4,
} from "@/components/lesson/notebook/eso4a/A34OperacionesMonomios";
import A35Polinomios, {
  checkPolinomioReduce4,
  INITIAL_POLY4,
  pickDegree4,
  pickTerm4,
} from "@/components/lesson/notebook/eso4a/A35Polinomios";
import A36SumaRestaPolinomios, {
  checkPolySub4,
  INITIAL_SUB4,
  toggleSignQ4,
} from "@/components/lesson/notebook/eso4a/A36SumaRestaPolinomios";
import { notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);

const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

describe("4.º ESO A · 05 Expresiones algebraicas (lecciones 1–4)", () => {
  it("las cuatro primeras lecciones del tema abren su libreta", () => {
    expect(notebookTopicForLesson("monomios-4eso")).toBe("n4a-33");
    expect(notebookTopicForLesson("operaciones-monomios-4eso")).toBe("n4a-34");
    expect(notebookTopicForLesson("polinomios-4eso")).toBe("n4a-35");
    expect(notebookTopicForLesson("suma-resta-polinomios-4eso")).toBe("n4a-36");
  });

  it("validadores puros de las cuatro lecciones", () => {
    // A33: monomio semejante a −3x²y con valor −20 en (2, −1) -> 5x²y
    expect(checkMonomioConstruct4(INITIAL_MONOMIO4.k, INITIAL_MONOMIO4.a, INITIAL_MONOMIO4.b).ok).toBe(false);
    expect(checkMonomioConstruct4(0, 2, 1).ok).toBe(false);
    expect(checkMonomioConstruct4(5, 1, 1).message).toMatch(/semejante/);
    expect(checkMonomioConstruct4(3, 2, 1).message).toMatch(/−12/);
    expect(checkMonomioConstruct4(5, 2, 1).ok).toBe(true);

    // A34: ((2x²)² · 3y) : (−6x³) = −2xy
    expect(checkMonomioOps4(INITIAL_OP4).ok).toBe(false);
    let s34 = pickNumOp4(INITIAL_OP4, 0); // abre (2x²)² -> 2, 2, x, x, x, x, 3, y
    expect(checkMonomioOps4(s34).message).toMatch(/−6/);
    s34 = pickDenOp4(s34, 0); // abre −6 -> −1, 2, 3, x, x, x
    expect(checkMonomioOps4(s34).message).toMatch(/−1/);
    s34 = pickDenOp4(s34, 0); // pasa −1 al signo global
    s34 = pickNumOp4(s34, 0); // 2 arriba
    s34 = pickDenOp4(s34, 1); // 2 abajo
    s34 = pickNumOp4(s34, 6); // 3 arriba
    s34 = pickDenOp4(s34, 2); // 3 abajo
    s34 = pickNumOp4(s34, 2); // x arriba
    s34 = pickDenOp4(s34, 3); // x abajo
    s34 = pickNumOp4(s34, 3); // x arriba
    s34 = pickDenOp4(s34, 4); // x abajo
    s34 = pickNumOp4(s34, 4); // x arriba
    s34 = pickDenOp4(s34, 5); // x abajo
    expect(checkMonomioOps4(s34).ok).toBe(true);

    // A35: reducir 4x³ − 2x² + 5x − 4x³ + 5x² − 2x − 3 = 3x² + 3x − 3 (grado 2)
    expect(checkPolinomioReduce4(INITIAL_POLY4).ok).toBe(false);
    let s35 = pickTerm4(INITIAL_POLY4, 0); // +4x³
    s35 = pickTerm4(s35, 1); // −2x² (no semejante)
    expect(s35.clashMsg).toMatch(/semejantes/);
    s35 = pickTerm4(s35, 0);
    s35 = pickTerm4(s35, 3); // anula x³
    s35 = pickTerm4(s35, 1);
    s35 = pickTerm4(s35, 4); // +3x²
    s35 = pickTerm4(s35, 2);
    s35 = pickTerm4(s35, 5); // +3x
    expect(checkPolinomioReduce4(s35).message).toMatch(/grado/);
    expect(checkPolinomioReduce4(pickDegree4(s35, 3)).message).toMatch(/anularon/);
    expect(checkPolinomioReduce4(pickDegree4(s35, 2)).ok).toBe(true);

    // A36: P − Q = 2x² − 4x + 5 con −Q = −2x³ + 2x² − x + 1
    expect(checkPolySub4(INITIAL_SUB4.signsQ, INITIAL_SUB4.res).ok).toBe(false);
    let s36 = INITIAL_SUB4;
    for (let i = 0; i < 4; i += 1) s36 = toggleSignQ4(s36, i);
    expect(checkPolySub4(s36.signsQ, [1, 2, -4, 5]).message).toMatch(/x³/);
    expect(checkPolySub4(s36.signsQ, [0, 2, -4, 5]).ok).toBe(true);
  });

  it("los cuatro retos se resuelven manipulando el dibujo y sin campos de texto", () => {
    for (const [id, Lesson] of [
      ["n4a-33", A33Monomios],
      ["n4a-34", A34OperacionesMonomios],
      ["n4a-35", A35Polinomios],
      ["n4a-36", A36SumaRestaPolinomios],
    ] as const) {
      openAt(id, 3);
      render(<Lesson />);
      expect(screen.queryAllByRole("textbox")).toHaveLength(0);
      expect(screen.getByRole("button", { name: "Comprobar construcción" })).toBeInTheDocument();
      cleanup();
    }
  });

  it("las hojas de teoría (0–2) se dibujan sin errores", () => {
    for (const [id, Lesson] of [
      ["n4a-33", A33Monomios],
      ["n4a-34", A34OperacionesMonomios],
      ["n4a-35", A35Polinomios],
      ["n4a-36", A36SumaRestaPolinomios],
    ] as const) {
      for (const page of [0, 1, 2]) {
        openAt(id, page);
        render(<Lesson />);
        expect(screen.getByRole("heading", { level: 2 })).toBeInTheDocument();
        cleanup();
      }
    }
  });

  it("el botón comprobar muestra la corrección de la construcción actual", () => {
    for (const [id, Lesson] of [
      ["n4a-33", A33Monomios],
      ["n4a-34", A34OperacionesMonomios],
      ["n4a-35", A35Polinomios],
      ["n4a-36", A36SumaRestaPolinomios],
    ] as const) {
      openAt(id, 3);
      render(<Lesson />);
      fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
      expect(screen.getByRole("status")).toHaveAttribute("data-correct", "false");
      cleanup();
    }
  });
});
