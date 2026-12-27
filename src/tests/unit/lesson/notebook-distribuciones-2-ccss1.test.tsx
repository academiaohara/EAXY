import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import type { ComponentType } from "react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";
import { Phi, checkAproxima, checkCampana, checkCola, checkCritico, checkDensidad, checkSistematico, checkTipifica } from "@/components/lesson/notebook/bach1/dist1b";

beforeEach(() => localStorage.clear());
afterEach(cleanup);

const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

const LESSONS = [
  ["variable-continua-densidad", "N136Densidad"],
  ["distribucion-normal", "N137Normal"],
  ["normal-estandar-tabla", "N138Tabla"],
  ["tipificacion", "N139Tipificacion"],
  ["binomial-normal", "N140Aproximacion"],
  ["intervalos-confianza", "N141Confianza"],
  ["muestreo-estimacion", "N142Muestreo"],
] as const;
const key = (i: number) => `n1b-${136 + i}`;

const load = async (file: string) =>
  (await import(`@/components/lesson/notebook/bach1/${file}.tsx`)).default as ComponentType;

const press = (name: string, k: string, times: number) => {
  const el = screen.getByRole("button", { name });
  for (let i = 0; i < times; i++) fireEvent.keyDown(el, { key: k });
};
const comprobar = () => fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
const correct = () => screen.getByRole("status").getAttribute("data-correct");

describe("CCSS I; Distribuciones (5 a 11)", () => {
  it("cada lección abre su libreta", () => {
    LESSONS.forEach(([slug], i) => expect(notebookTopicForLesson(`${slug}-ccss1`)).toBe(key(i)));
  });

  it("la tabla de la normal", () => {
    expect(Phi(0)).toBeCloseTo(0.5, 6);
    expect(Phi(1)).toBeCloseTo(0.8413, 4);
    expect(Phi(1.96)).toBeCloseTo(0.975, 4);
    expect(Phi(-1.24)).toBeCloseTo(0.1075, 4);
  });

  it("correcciones", () => {
    expect(checkDensidad(5).ok).toBe(true);
    expect(checkDensidad(4).message).toMatch(/0,8/);
    expect(checkCampana(1, 3).ok).toBe(true);
    expect(checkCampana(0, 3).ok).toBe(false);
    expect(checkCampana(1, 2).message).toMatch(/estrecha/);
    expect(checkCola(10).ok).toBe(true);
    expect(checkCola(5).ok).toBe(false);
    expect(checkTipifica(110).ok).toBe(true);
    expect(checkTipifica(120).message).toMatch(/z = .* 2/);
    expect(checkAproxima(18, 6).ok).toBe(true);
    expect(checkAproxima(18, 4).message).toMatch(/√9/);
    expect(checkCritico(98).ok).toBe(true);
    expect(checkCritico(82).ok).toBe(false);
    expect(checkSistematico(4, 3).ok).toBe(true);
    expect(checkSistematico(4, 6).message).toMatch(/arranque/);
    expect(checkSistematico(5, 1).message).toMatch(/8 individuos/);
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
      N136Densidad: () => press("Altura de la densidad", "ArrowUp", 3),
      N137Normal: () => {
        press("Máximo de la campana", "ArrowRight", 3);
        press("Punto de inflexión", "ArrowRight", 1);
      },
      N138Tabla: () => press("Valor de z", "ArrowRight", 10),
      N139Tipificacion: () => press("Nota de corte", "ArrowRight", 10),
      N140Aproximacion: () => {
        press("Máximo de la campana", "ArrowRight", 6);
        press("Punto de inflexión", "ArrowLeft", 4);
      },
      N141Confianza: () => press("Valor crítico z", "ArrowRight", 48),
      N142Muestreo: () => press("Salto k", "ArrowRight", 2),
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
