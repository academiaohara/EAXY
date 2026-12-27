import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import type { ComponentType } from "react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";
import {
  checkArbol,
  checkCometa,
  checkCoseno,
  checkHipotenusa,
  checkMedida,
  checkModo,
  checkSeno12,
  checkTangente,
  checkTgMedio,
  sinInMode,
} from "@/components/lesson/notebook/eso4b/trig";

beforeEach(() => localStorage.clear());
afterEach(cleanup);

const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

const LESSONS = [
  ["trig-razones", "B14TrigRazones"],
  ["trig-independiente-triangulo", "B15TrigIndependiente"],
  ["trig-relaciones", "B16TrigRelaciones"],
  ["trig-conocida-una-razon", "B17TrigUnaRazon"],
  ["trig-angulos-notables", "B18TrigNotables"],
  ["trig-calculadora", "B19TrigCalculadora"],
  ["trig-triangulo-dos-lados", "B20TrigDosLados"],
  ["trig-triangulo-lado-angulo", "B21TrigLadoAngulo"],
  ["trig-problemas", "B22TrigProblemas"],
] as const;

const load = async (file: string) =>
  (await import(`@/components/lesson/notebook/eso4b/${file}.tsx`)).default as ComponentType;

const press = (name: string, key: string, times: number) => {
  const el = screen.getByRole("button", { name });
  for (let i = 0; i < times; i++) fireEvent.keyDown(el, { key });
};

const comprobar = () => fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
const correct = () => screen.getByRole("status").getAttribute("data-correct");

describe("4.º ESO B · 07 Trigonometría", () => {
  it("cada lección abre su libreta", () => {
    LESSONS.forEach(([slug], i) => expect(notebookTopicForLesson(`${slug}-4esob`)).toBe(`n4b-${14 + i}`));
  });

  it("correcciones de los retos", () => {
    expect(checkTangente(4, 3).ok).toBe(true);
    expect(checkTangente(8, 6).ok).toBe(true);
    expect(checkTangente(6, 6).ok).toBe(false);
    expect(checkHipotenusa(2).ok).toBe(true);
    expect(checkHipotenusa(1).ok).toBe(false);
    expect(checkCoseno(37).ok).toBe(true);
    expect(checkCoseno(60).ok).toBe(false);
    expect(checkTgMedio(27).ok).toBe(true);
    expect(checkTgMedio(45).ok).toBe(false);
    expect(checkSeno12(30).ok).toBe(true);
    expect(checkSeno12(45).message).toMatch(/= 0,707/);
    expect(checkModo("DEG").ok).toBe(true);
    expect(checkModo("RAD").message).toMatch(/radianes/);
    expect(sinInMode(30, "DEG")).toBeCloseTo(0.5);
    expect(checkMedida(37).ok).toBe(true);
    expect(checkMedida(45).ok).toBe(false);
    expect(checkCometa(30).ok).toBe(true);
    expect(checkCometa(55).ok).toBe(false);
    expect(checkArbol(15).ok).toBe(true);
    expect(checkArbol(16).message).toMatch(/sobresale/);
  });

  it("todas las hojas se dibujan y los retos empiezan sin resolver ni casillas", async () => {
    for (const [i, [, file]] of LESSONS.entries()) {
      const id = `n4b-${14 + i}`;
      const Lesson = await load(file);
      for (const page of [0, 1, 2, 3]) {
        openAt(id, page);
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
      B14TrigRazones: () => press("Vértice B", "ArrowRight", 2),
      B15TrigIndependiente: () => press("Vértice B sobre la recta", "ArrowRight", 1),
      B16TrigRelaciones: () => press("Punto P de la circunferencia", "ArrowDown", 23),
      B17TrigUnaRazon: () => press("Punto P de la circunferencia", "ArrowDown", 18),
      B18TrigNotables: () => press("Punto P de la circunferencia", "ArrowDown", 8),
      B19TrigCalculadora: () => {
        fireEvent.click(screen.getByRole("button", { name: /Tecla MODE/ }));
        fireEvent.click(screen.getByRole("button", { name: /Tecla MODE/ }));
      },
      B20TrigDosLados: () => press("Extremo de la aguja", "ArrowDown", 23),
      B21TrigLadoAngulo: () => press("Cometa en el extremo del hilo", "ArrowDown", 25),
      B22TrigProblemas: () => press("Copa del árbol", "ArrowUp", 14),
    };
    for (const [i, [, file]] of LESSONS.entries()) {
      openAt(`n4b-${14 + i}`, 3);
      const Lesson = await load(file);
      render(<Lesson />);
      solve[file]();
      comprobar();
      expect(correct(), file).toBe("true");
      cleanup();
    }
  }, 60_000);
});
