import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import type { ComponentType } from "react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";
import { checkAportacion, checkCuota, checkDuplica, checkIPC, checkSimple, checkTAE, checkTasa } from "@/components/lesson/notebook/bach1/fin1b";

beforeEach(() => localStorage.clear());
afterEach(cleanup);

const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

const LESSONS = [
  ["tasas-numeros-indice", "Fi115Tasas"],
  ["interes-simple", "Fi116Simple"],
  ["interes-compuesto", "Fi117Compuesto"],
  ["anualidades-capitalizacion", "Fi118Capitalizacion"],
  ["tae", "Fi119TAE"],
  ["anualidades-amortizacion", "Fi120Amortizacion"],
  ["problemas-financieros", "Fi121Problemas"],
] as const;
const key = (i: number) => `n1b-${115 + i}`;

const load = async (file: string) =>
  (await import(`@/components/lesson/notebook/bach1/${file}.tsx`)).default as ComponentType;

const press = (name: string, k: string, times: number) => {
  const el = screen.getByRole("button", { name });
  for (let i = 0; i < times; i++) fireEvent.keyDown(el, { key: k });
};
const comprobar = () => fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
const correct = () => screen.getByRole("status").getAttribute("data-correct");

describe("CCSS I · 02 Matemática financiera", () => {
  it("cada lección abre su libreta", () => {
    LESSONS.forEach(([slug], i) => expect(notebookTopicForLesson(`${slug}-ccss1`)).toBe(key(i)));
  });

  it("las lecciones de CCSS I idénticas a otras abren su libreta", () => {
    const same: Record<string, string> = {
      "racionales-irracionales": "n1b-01",
      "potencias-propiedades": "n3e-10",
      "potencias-exponente-negativo": "n3e-11",
      "raices-radicales": "n4a-19",
      "potencias-exponente-racional": "n4a-20",
      "simplificar-radicales": "n4a-21",
      "operaciones-radicales": "n4a-22",
      racionalizar: "n4a-23",
      "sistemas-no-lineales": "n4a-54",
      "comb-arbol": "n4b-24",
      "comb-variaciones-repeticion": "n4b-25",
      "comb-variaciones": "n4b-26",
      "comb-permutaciones": "n4b-27",
      "comb-sin-orden": "n4b-28",
      "comb-combinaciones": "n4b-29",
      "comb-problemas": "n4b-30",
    };
    Object.entries(same).forEach(([slug, k]) => expect(notebookTopicForLesson(`${slug}-ccss1`)).toBe(k));
  });

  it("correcciones", () => {
    expect(checkIPC(220, 198).ok).toBe(true);
    expect(checkIPC(220, 200).message).toMatch(/no deshace/);
    expect(checkSimple(6).ok).toBe(true);
    expect(checkSimple(5).message).toMatch(/250/);
    expect(checkDuplica(15).ok).toBe(true);
    expect(checkDuplica(14).ok).toBe(false);
    expect(checkAportacion(1000).ok).toBe(true);
    expect(checkAportacion(900).message).toMatch(/no llega/);
    expect(checkAportacion(1100).message).toMatch(/más pequeña/);
    expect(checkTAE(296).ok).toBe(true);
    expect(checkTAE(295).message).toMatch(/menos/);
    expect(checkCuota(2350).ok).toBe(true);
    expect(checkCuota(2300).message).toMatch(/se deben 54/);
    expect(checkTasa(6).ok).toBe(true);
    expect(checkTasa(5).ok).toBe(false);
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
      Fi115Tasas: () => {
        press("Precio del año 1", "ArrowUp", 10);
        press("Precio del año 2", "ArrowDown", 1);
      },
      Fi116Simple: () => press("Tiempo en años", "ArrowRight", 4),
      Fi117Compuesto: () => press("Año", "ArrowRight", 10),
      Fi118Capitalizacion: () => press("Aportación anual", "ArrowUp", 4),
      Fi119TAE: () => press("Rédito nominal de B", "ArrowRight", 11),
      Fi120Amortizacion: () => press("Cuota anual", "ArrowRight", 7),
      Fi121Problemas: () => press("Rédito anual", "ArrowRight", 4),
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
