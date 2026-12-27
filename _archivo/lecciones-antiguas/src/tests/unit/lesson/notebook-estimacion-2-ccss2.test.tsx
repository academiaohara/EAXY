import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import type { ComponentType } from "react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";
import { checkCaras100, checkCobertura, checkContrasteMedia, checkIntervaloN, checkNivelProporcion, checkTamanoMinimo } from "@/components/lesson/notebook/bach2/est2b";

beforeEach(() => localStorage.clear());
afterEach(cleanup);

const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

const LESSONS = [
  ["estimadores-puntuales", "Es142Estimadores", false],
  ["intervalo-confianza-media", "Es143Media", false],
  ["error-confianza-tamano", "Es144Tamano", false],
  ["intervalo-confianza-proporcion", "Es145Proporcion", false],
  ["contraste-hipotesis-media", "Es146Contraste", false],
  ["contraste-proporcion-errores", "Es147ProporcionContraste", false],
] as const;
const key = (i: number) => `n2b-${142 + i}`;

const load = async (file: string) =>
  (await import(`@/components/lesson/notebook/bach2/${file}.tsx`)).default as ComponentType;

const press = (name: string, k: string, times: number) => {
  const el = screen.getByRole("button", { name });
  for (let i = 0; i < times; i++) fireEvent.keyDown(el, { key: k });
};
const comprobar = () => fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
const correct = () => screen.getByRole("status").getAttribute("data-correct");

describe("CCSS II; 08 Estimación (7 a 12)", () => {
  it("cada lección abre su libreta", () => {
    LESSONS.forEach(([slug, , twin], i) => {
      expect(notebookTopicForLesson(`${slug}-ccss2`)).toBe(key(i));
      if (twin) expect(notebookTopicForLesson(`${slug}-ccss2`)).toBe(key(i));
    });
  });

  it("correcciones", () => {
    expect(checkCobertura(2).ok).toBe(true);
    expect(checkCobertura(1).message).toMatch(/17 de 20/);
    expect(checkCobertura(3).message).toMatch(/20 de 20/);
    expect(checkIntervaloN(2).ok).toBe(true);
    expect(checkIntervaloN(0).ok).toBe(false);
    expect(checkTamanoMinimo(1600).ok).toBe(true);
    expect(checkTamanoMinimo(1500).ok).toBe(false);
    expect(checkTamanoMinimo(2000).message).toMatch(/menores/);
    expect(checkNivelProporcion(3).ok).toBe(true);
    expect(checkNivelProporcion(2).ok).toBe(false);
    expect(checkContrasteMedia(2).ok).toBe(true);
    expect(checkContrasteMedia(3).message).toMatch(/no se rechaza/);
    expect(checkContrasteMedia(1).message).toMatch(/más pequeño/);
    expect(checkCaras100(60).ok).toBe(true);
    expect(checkCaras100(59).ok).toBe(false);
    expect(checkCaras100(65).message).toMatch(/no es el menor/);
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
      Es142Estimadores: () => press("Nivel de confianza", "ArrowRight", 2),
      Es143Media: () => press("Tamaño de la muestra n", "ArrowRight", 2),
      Es144Tamano: () => press("Tamaño de la muestra n", "ArrowRight", 12),
      Es145Proporcion: () => press("Nivel de confianza", "ArrowRight", 3),
      Es146Contraste: () => press("Nivel de significación α", "ArrowLeft", 1),
      Es147ProporcionContraste: () => press("Número de caras", "ArrowRight", 8),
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
