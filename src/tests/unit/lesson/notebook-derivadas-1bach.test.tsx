import { cleanup, render, screen } from "@testing-library/react";
import { createElement, type ComponentType } from "react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import L01, { checkTvmChallenge } from "@/components/lesson/notebook/derivadas-1bach/L01TasaMedia";
import L02 from "@/components/lesson/notebook/derivadas-1bach/L02DerivadaPunto";
import L03 from "@/components/lesson/notebook/derivadas-1bach/L03DerivadaDefinicion";
import L04, { checkJoin } from "@/components/lesson/notebook/derivadas-1bach/L04Derivabilidad";
import L05, { checkMarks } from "@/components/lesson/notebook/derivadas-1bach/L05FuncionDerivada";
import L06 from "@/components/lesson/notebook/derivadas-1bach/L06ProductoCociente";
import L07 from "@/components/lesson/notebook/derivadas-1bach/L07ReglaCadena";
import L08, { checkOriginTangent } from "@/components/lesson/notebook/derivadas-1bach/L08ExpLog";
import L09, { checkSineMarks } from "@/components/lesson/notebook/derivadas-1bach/L09Trigonometricas";
import L10 from "@/components/lesson/notebook/derivadas-1bach/L10InversaArcos";
import L11, { checkParallel } from "@/components/lesson/notebook/derivadas-1bach/L11RectaTangente";
import L12, { checkSpeed } from "@/components/lesson/notebook/derivadas-1bach/L12VelocidadAceleracion";
import L13, { checkBorders } from "@/components/lesson/notebook/derivadas-1bach/L13Crecimiento";
import L14, { checkExtremes } from "@/components/lesson/notebook/derivadas-1bach/L14MaximosMinimos";
import L15, { checkBox } from "@/components/lesson/notebook/derivadas-1bach/L15Optimizacion";
import { checkTangent } from "@/components/lesson/notebook/derivadas-1bach/shared";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);

describe("Derivadas 1.º Bachillerato: retos", () => {
  it("TVM 7 en un intervalo de longitud 2 solo en [1, 3]", () => {
    expect(checkTvmChallenge(1, 3).ok).toBe(true);
    expect(checkTvmChallenge(3, 1).ok).toBe(true);
    expect(checkTvmChallenge(0, 2).message).toMatch(/derecha/);
    expect(checkTvmChallenge(1, 2).message).toMatch(/tiene que medir 2/);
    expect(checkTvmChallenge(1, 1).ok).toBe(false);
  });

  it("la tangente se acepta solo con la pendiente correcta", () => {
    expect(checkTangent(6, 6, 0.05).ok).toBe(true);
    expect(checkTangent(5.5, 6, 0.05).message).toMatch(/Sube/);
    expect(checkTangent(19.6, 19.6, 0.15).ok).toBe(true);
  });

  it("el empalme exige continuidad y después la misma pendiente", () => {
    expect(checkJoin(2, 2).message).toMatch(/salto/);
    expect(checkJoin(1, 3).message).toMatch(/esquina/);
    expect(checkJoin(1, 2).ok).toBe(true);
  });

  it("la tangente a eˣ pasa por el origen solo en x = 1", () => {
    expect(checkOriginTangent(1).ok).toBe(true);
    expect(checkOriginTangent(0.5).message).toMatch(/derecha/);
    expect(checkOriginTangent(1.5).message).toMatch(/izquierda/);
  });

  it("la derivada del seno se dibuja con el coseno", () => {
    expect(checkSineMarks([1, 0, -1, 0, 1]).ok).toBe(true);
    expect(checkSineMarks([1, 1, -1, 0, 1]).message).toMatch(/π\/2/);
  });

  it("la tangente paralela a y = 9x está en x = ±2", () => {
    expect(checkParallel(2).ok).toBe(true);
    expect(checkParallel(-2).ok).toBe(true);
    expect(checkParallel(1).message).toMatch(/Aleja/);
    expect(checkParallel(2.4).message).toMatch(/Acerca/);
  });

  it("el objeto baja a 20 m/s en t = 6", () => {
    expect(checkSpeed(6).ok).toBe(true);
    expect(checkSpeed(3).message).toMatch(/Avanza/);
    expect(checkSpeed(7).message).toMatch(/Retrocede/);
  });

  it("las fronteras del crecimiento son −1 y 3, en cualquier orden", () => {
    expect(checkBorders([3, -1]).ok).toBe(true);
    expect(checkBorders([-1, -1]).message).toMatch(/mismo sitio/);
    expect(checkBorders([-1, 2]).message).toMatch(/x = 2/);
  });

  it("los extremos de x³ − 6x² + 9x + 1 en [0; 4,5]", () => {
    expect(checkExtremes([1, 3, 4.5]).ok).toBe(true);
    expect(checkExtremes([3, 1, 4.5]).message).toMatch(/horizontal, pero/);
    expect(checkExtremes([1, 3, 1]).message).toMatch(/extremos del intervalo/);
  });

  it("la caja de volumen máximo se recorta con x = 2", () => {
    expect(checkBox(2).ok).toBe(true);
    expect(checkBox(1).message).toMatch(/derecha/);
    expect(checkBox(3).message).toMatch(/izquierda/);
  });

  it("la derivada dibujada tiene que pasar por 3x² − 3", () => {
    expect(checkMarks([9, 0, -3, 0, 9]).ok).toBe(true);
    expect(checkMarks([9, 0, 0, 0, 9]).message).toMatch(/x = 0/);
  });
});

const LESSONS: [string, string, ComponentType, number][] = [
  ["Tasa media", "d1b-01", L01, 3],
  ["Derivada en un punto", "d1b-02", L02, 3],
  ["Definición", "d1b-03", L03, 3],
  ["Derivabilidad", "d1b-04", L04, 3],
  ["Función derivada", "d1b-05", L05, 3],
  ["Producto y cociente", "d1b-06", L06, 3],
  ["Regla de la cadena", "d1b-07", L07, 3],
  ["Exponencial y logaritmo", "d1b-08", L08, 3],
  ["Trigonométricas", "d1b-09", L09, 3],
  ["Inversa y arcos", "d1b-10", L10, 3],
  ["Recta tangente", "d1b-11", L11, 3],
  ["Velocidad y aceleración", "d1b-12", L12, 3],
  ["Crecimiento", "d1b-13", L13, 3],
  ["Máximos y mínimos", "d1b-14", L14, 3],
  ["Optimización", "d1b-15", L15, 4],
];

describe("Derivadas 1.º Bachillerato: los retos se resuelven sin teclear", () => {
  it.each(LESSONS)("%s", (_, id, Lesson, page) => {
    localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));
    render(createElement(Lesson));
    expect(screen.queryAllByRole("textbox")).toHaveLength(0);
    expect(screen.getByRole("button", { name: "Comprobar construcción" })).toBeInTheDocument();
  });
});
