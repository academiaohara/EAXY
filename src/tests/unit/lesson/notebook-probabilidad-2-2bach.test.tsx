import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import type { ComponentType } from "react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";
import { PAIRS5, TRES_CARAS, checkArbolConteo, checkBayes, checkDiagnostico, checkIdiomas, checkNewton, checkParejas, checkTotal, checkTresCaras } from "@/components/lesson/notebook/bach2/prob2b";

beforeEach(() => localStorage.clear());
afterEach(cleanup);

const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

const LESSONS = [
  ["probabilidad-total-2bach", "Pb116Total", "probabilidad-total-ccss2"],
  ["teorema-de-bayes-2bach", "Pb117Bayes", "teorema-de-bayes-ccss2"],
  ["combinatoria-conteo-2bach", "Pb118Conteo", null],
  ["combinaciones-numeros-combinatorios-2bach", "Pb119Combinaciones", null],
  ["binomio-de-newton-2bach", "Pb120Newton", null],
  ["combinatoria-probabilidad-2bach", "Pb121Probabilidad", null],
  ["problemas-tablas-probabilidad-ccss2", "Pb122Idiomas", null],
  ["problemas-bayes-diagnostico-ccss2", "Pb123Diagnostico", null],
] as const;
const key = (i: number) => `n2b-${116 + i}`;

const load = async (file: string) =>
  (await import(`@/components/lesson/notebook/bach2/${file}.tsx`)).default as ComponentType;

const press = (name: string, k: string, times: number) => {
  const el = screen.getByRole("button", { name });
  for (let i = 0; i < times; i++) fireEvent.keyDown(el, { key: k });
};
const comprobar = () => fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
const correct = () => screen.getByRole("status").getAttribute("data-correct");

describe("2.º Bachillerato; 11 Probabilidad y combinatoria (7 a 12) y las de CCSS II", () => {
  it("cada lección abre su libreta", () => {
    LESSONS.forEach(([slug, , twin], i) => {
      expect(notebookTopicForLesson(slug)).toBe(key(i));
      if (twin) expect(notebookTopicForLesson(twin)).toBe(key(i));
    });
  });

  it("correcciones", () => {
    expect(checkTotal(6).ok).toBe(true);
    expect(checkTotal(2).message).toMatch(/0,2 ≠ 0,4/);
    expect(checkBayes(6).ok).toBe(true);
    expect(checkBayes(4).ok).toBe(false);
    expect(checkArbolConteo(4, 3, 2).ok).toBe(true);
    expect(checkArbolConteo(4, 4, 4).message).toMatch(/con repetición/);
    expect(checkParejas([...PAIRS5]).ok).toBe(true);
    expect(checkParejas(["0-1"]).ok).toBe(false);
    expect(checkNewton(24).ok).toBe(true);
    expect(checkNewton(6).ok).toBe(false);
    expect(TRES_CARAS).toHaveLength(10);
    expect(checkTresCaras(TRES_CARAS).ok).toBe(true);
    expect(checkTresCaras(["CCCCC"]).message).toMatch(/no tiene exactamente 3 caras/);
    expect(checkIdiomas(40).ok).toBe(true);
    expect(checkIdiomas(50).ok).toBe(false);
    expect(checkDiagnostico(40).ok).toBe(true);
    expect(checkDiagnostico(10).message).toMatch(/10\/20/);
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
    const tap = (name: string) => fireEvent.click(screen.getByRole("button", { name }));
    const NAMES = ["Ana", "Bea", "Carlos", "Dani", "Eva"];
    const solve: Record<string, () => void> = {
      Pb116Total: () => press("Negras en la urna B", "ArrowRight", 4),
      Pb117Bayes: () => press("Fracción de negras de B", "ArrowRight", 4),
      Pb118Conteo: () => {
        press("Ramas de la 1.ª cifra", "ArrowRight", 2);
        press("Ramas de la 2.ª cifra", "ArrowRight", 1);
      },
      Pb119Combinaciones: () => PAIRS5.forEach((p) => {
        const [i, j] = p.split("-").map(Number) as [number, number];
        tap(`Pareja ${NAMES[i]} y ${NAMES[j]}`);
      }),
      Pb120Newton: () => press("Coeficiente de x²", "ArrowUp", 18),
      Pb121Probabilidad: () => TRES_CARAS.forEach((k) => tap(`Secuencia ${k}`)),
      Pb122Idiomas: () => press("Estudian los dos", "ArrowLeft", 3),
      Pb123Diagnostico: () => press("Falsos positivos", "ArrowLeft", 2),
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
