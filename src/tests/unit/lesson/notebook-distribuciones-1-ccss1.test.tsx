import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import type { ComponentType } from "react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";
import { B134, COEF130, HYPER, ROW6, checkBinomial, checkBinomio, checkDistribucion, checkEsperanza, checkPascal, checkSigma, checkUrnaCombinatoria } from "@/components/lesson/notebook/bach1/dist1b";

beforeEach(() => localStorage.clear());
afterEach(cleanup);

const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

const LESSONS = [
  ["numeros-combinatorios", "D129Pascal"],
  ["binomio-newton", "D130Newton"],
  ["combinatoria-probabilidad", "D131Probabilidad"],
  ["variable-aleatoria-discreta", "D132Discreta"],
  ["esperanza-varianza", "D133Esperanza"],
  ["distribucion-binomial", "D134Binomial"],
  ["binomial-parametros", "D135Parametros"],
] as const;
const key = (i: number) => `n1b-${129 + i}`;

const load = async (file: string) =>
  (await import(`@/components/lesson/notebook/bach1/${file}.tsx`)).default as ComponentType;

const press = (name: string, k: string, times: number) => {
  const el = screen.getByRole("button", { name });
  for (let i = 0; i < times; i++) fireEvent.keyDown(el, { key: k });
};
const move = (name: string, by: number) => press(name, by < 0 ? "ArrowDown" : "ArrowUp", Math.abs(by));
const comprobar = () => fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
const correct = () => screen.getByRole("status").getAttribute("data-correct");

describe("CCSS I; Combinatoria (7 a 9) y Distribuciones (1 a 4)", () => {
  it("cada lección abre su libreta", () => {
    LESSONS.forEach(([slug], i) => expect(notebookTopicForLesson(`${slug}-ccss1`)).toBe(key(i)));
  });

  it("correcciones", () => {
    expect(ROW6).toEqual([1, 6, 15, 20, 15, 6, 1]);
    expect(checkPascal(ROW6).ok).toBe(true);
    expect(checkPascal([1, 6, 16, 20, 15, 6, 1]).message).toMatch(/5 \+ 10/);
    expect(COEF130).toEqual([1, 6, 12, 8]);
    expect(checkBinomio([1, 6, 12, 8]).ok).toBe(true);
    expect(HYPER).toEqual([20, 60, 36, 4]);
    expect(checkUrnaCombinatoria([20, 60, 36, 4]).ok).toBe(true);
    expect(checkUrnaCombinatoria([20, 60, 30, 4]).message).toMatch(/36/);
    expect(checkDistribucion([1, 4, 7, 8]).ok).toBe(true);
    expect(checkDistribucion([1, 3, 7, 8]).message).toMatch(/F\(1\)/);
    expect(checkEsperanza(5).ok).toBe(true);
    expect(checkEsperanza(4).ok).toBe(false);
    expect(B134).toEqual([8, 12, 6, 1]);
    expect(checkBinomial([8, 12, 6, 1]).ok).toBe(true);
    expect(checkSigma(3).ok).toBe(true);
    expect(checkSigma(7).ok).toBe(true);
    expect(checkSigma(5).message).toMatch(/2,5/);
  });

  it("todas las hojas se dibujan y los retos empiezan sin resolver ni casillas", async () => {
    for (const [i, [, file]] of LESSONS.entries()) {
      const Lesson = await load(file);
      for (const page of [0, 1, 2, 3]) {
        openAt(key(i), page);
        render(<Lesson />);
        if (page < 3) fireEvent.click(screen.getAllByRole("button", { name: /^Ir al paso/ }).at(-1)!);
        else {
          expect(screen.queryByRole("textbox")).toBeNull();
          expect(screen.queryByRole("spinbutton")).toBeNull();
          comprobar();
          expect(correct()).toBe("false");
        }
        cleanup();
      }
    }
  }, 60_000);

  it("los retos se resuelven manipulando el dibujo", async () => {
    const solve: Record<string, () => void> = {
      D129Pascal: () => [0, 5, 14, 19, 14, 5, 0].forEach((t, i) => move(`Barra de C(6, ${i})`, t)),
      D130Newton: () => [0, 5, 11, 7].forEach((t, i) => move(`Coeficiente de ${["x³", "x²", "x", "término independiente"][i]}`, t)),
      D131Probabilidad: () => [-10, 30, 6, -26].forEach((t, i) => move(`Casos con ${i} roja${i === 1 ? "" : "s"}`, t)),
      D132Discreta: () => [1, 4, 7, 8].forEach((t, i) => move(`Escalón de x = ${i}`, t)),
      D133Esperanza: () => press("Apoyo", "ArrowRight", 3),
      D134Binomial: () => [4, 8, 2, -3].forEach((t, i) => move(`P(X = ${i})`, t)),
      D135Parametros: () => press("Probabilidad de éxito p", "ArrowLeft", 2),
    };
    for (const [i, [, file]] of LESSONS.entries()) {
      openAt(key(i), 3);
      const Lesson = await load(file);
      render(<Lesson />);
      solve[file]();
      comprobar();
      expect(correct(), file).toBe("true");
      cleanup();
    }
  }, 60_000);
});
