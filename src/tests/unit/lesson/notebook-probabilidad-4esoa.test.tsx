import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import A105 from "@/components/lesson/notebook/eso4a/A105ProbExperiencias";
import A106 from "@/components/lesson/notebook/eso4a/A106ProbLaplace";
import A107 from "@/components/lesson/notebook/eso4a/A107ProbDosDados";
import A108 from "@/components/lesson/notebook/eso4a/A108ProbCompuestas";
import A109 from "@/components/lesson/notebook/eso4a/A109ProbIndependientes";
import A110 from "@/components/lesson/notebook/eso4a/A110ProbDependientes";
import A111 from "@/components/lesson/notebook/eso4a/A111ProbArbol";
import A112 from "@/components/lesson/notebook/eso4a/A112ProbRepaso";
import {
  ALGUN_6,
  checkAlgun6,
  checkCuadrado,
  checkDiferencia,
  checkDosCaras,
  checkEstimacion,
  checkPrimos,
  checkRamas,
  checkUrnaTras,
  DIF_MAYOR_3,
  DOS_CARAS,
  frac,
  tiradas,
} from "@/components/lesson/notebook/eso4a/probabilidad";
import { notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);

const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

const LESSONS = [
  ["n4a-105", A105],
  ["n4a-106", A106],
  ["n4a-107", A107],
  ["n4a-108", A108],
  ["n4a-109", A109],
  ["n4a-110", A110],
  ["n4a-111", A111],
  ["n4a-112", A112],
] as const;

describe("4.º ESO A · 14 Cálculo de probabilidades", () => {
  it("las ocho lecciones y sus gemelas de 4.º B abren su libreta", () => {
    const names = ["experiencias", "laplace", "dos-dados", "compuestas", "independientes", "dependientes", "arbol", "repaso"];
    names.forEach((n, i) => {
      expect(notebookTopicForLesson(`prob-${n}-4eso`)).toBe(`n4a-${105 + i}`);
      expect(notebookTopicForLesson(`prob-${n}-4esob`)).toBe(`n4a-${105 + i}`);
    });
  });

  it("los sucesos de los retos tienen los casos que dice la teoría", () => {
    expect(DIF_MAYOR_3).toHaveLength(6);
    expect(ALGUN_6).toHaveLength(11);
    expect(DOS_CARAS).toHaveLength(3);
    expect(frac(6, 36)).toBe("1/6");
    expect(frac(12, 1560)).toBe("1/130");
    // La frecuencia de la chincheta se estabiliza cerca de 0,37.
    expect(Math.abs(tiradas(1000) / 1000 - 0.37)).toBeLessThan(0.04);
  });

  it("validadores puros de los ocho retos", () => {
    expect(checkEstimacion(50, 0.35).message).toMatch(/al menos 100/);
    const h = tiradas(200) / 200;
    expect(checkEstimacion(200, Math.round(h * 20) / 20).ok).toBe(true);
    expect(checkEstimacion(200, 0.8).ok).toBe(false);

    expect(checkPrimos([2, 3, 5, 7, 11]).ok).toBe(true);
    expect(checkPrimos([1, 2, 3, 5, 7, 11]).message).toMatch(/El 1 no es primo/);
    expect(checkPrimos([2, 3, 5]).message).toMatch(/2 primos más/);

    expect(checkDiferencia(DIF_MAYOR_3).ok).toBe(true);
    expect(checkDiferencia([0]).message).toMatch(/\(1, 1\)/);

    expect(checkUrnaTras(2, 2).ok).toBe(true);
    expect(checkUrnaTras(3, 2).message).toMatch(/reemplazamiento/);

    expect(checkDosCaras(DOS_CARAS).ok).toBe(true);
    expect(checkDosCaras([7]).message).toMatch(/CCC tiene 3 caras/);

    expect(checkCuadrado(2, 3).ok).toBe(true);
    expect(checkCuadrado(3, 3).message).toMatch(/2\/4/);
    expect(checkCuadrado(2, 2).message).toMatch(/3\/4/);

    expect(checkRamas(["VV", "RV"]).ok).toBe(true);
    expect(checkRamas(["VR"]).message).toMatch(/roja/);

    expect(checkAlgun6(ALGUN_6).ok).toBe(true);
    expect(checkAlgun6(ALGUN_6.slice(0, 6)).ok).toBe(false);
  });

  it("las hojas de teoría se dibujan en todos sus pasos", () => {
    for (const [id, Lesson] of LESSONS) {
      for (const page of [0, 1, 2]) {
        openAt(id, page);
        render(<Lesson />);
        expect(screen.getByLabelText(/4\.º de ESO A/)).toBeInTheDocument();
        fireEvent.click(screen.getAllByRole("button", { name: /^Ir al paso/ }).at(-1)!);
        cleanup();
      }
    }
  });

  it("los retos no tienen campos de texto y no se aprueban sin tocar el dibujo", () => {
    for (const [id, Lesson] of LESSONS) {
      openAt(id, 3);
      render(<Lesson />);
      expect(screen.queryAllByRole("textbox")).toHaveLength(0);
      fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
      expect(screen.getByRole("status")).toHaveAttribute("data-correct", "false");
      cleanup();
    }
  });

  it("cada reto se resuelve manipulando el dibujo", () => {
    const check = (id: string) => {
      fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
      expect(screen.getByRole("status"), id).toHaveAttribute("data-correct", "true");
      cleanup();
    };
    const tap = (name: string) => fireEvent.click(screen.getAllByRole("button", { name })[0]!);
    const press = (name: string, key: string, n: number) => {
      const h = screen.getByRole("button", { name });
      for (let i = 0; i < n; i++) fireEvent.keyDown(h, { key });
    };

    openAt("n4a-105", 3);
    render(<A105 />);
    tap("Lanzar 100 veces");
    tap("Lanzar 100 veces");
    press("Estimación P", "ArrowDown", Math.round((0.8 - tiradas(200) / 200) / 0.05));
    check("n4a-105");

    openAt("n4a-106", 3);
    render(<A106 />);
    for (const k of [2, 3, 5, 7, 11]) tap(`Cara ${k}`);
    check("n4a-106");

    openAt("n4a-107", 3);
    render(<A107 />);
    for (const [r, v] of [[1, 5], [1, 6], [2, 6], [5, 1], [6, 1], [6, 2]]) tap(`Casilla rojo ${r}, verde ${v}`);
    check("n4a-107");

    openAt("n4a-108", 3);
    render(<A108 />);
    tap("Quitar una bola verde de la urna");
    check("n4a-108");

    openAt("n4a-109", 3);
    render(<A109 />);
    for (const n of ["CCX", "CXC", "XCC"]) tap(`Resultado ${n}`);
    check("n4a-109");

    openAt("n4a-110", 3);
    render(<A110 />);
    press("Corte de la columna 1.ª verde", "ArrowUp", 1);
    press("Corte de la columna 1.ª roja", "ArrowDown", 2);
    check("n4a-110");

    openAt("n4a-111", 3);
    render(<A111 />);
    tap("Camino VV");
    tap("Camino RV");
    check("n4a-111");

    openAt("n4a-112", 3);
    render(<A112 />);
    for (let k = 1; k <= 6; k++) tap(`Casilla rojo 6, verde ${k}`);
    for (let k = 1; k <= 5; k++) tap(`Casilla rojo ${k}, verde 6`);
    check("n4a-112");
  });
});
