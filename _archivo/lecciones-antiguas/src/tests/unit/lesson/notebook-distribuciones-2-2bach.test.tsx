import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import type { ComponentType } from "react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";
import { checkCorreccion, checkIntervaloMedia, checkNoventaCinco, checkTamano, checkTipificar, checkUmbral } from "@/components/lesson/notebook/bach2/dist2b";

beforeEach(() => localStorage.clear());
afterEach(cleanup);

const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

const LESSONS = [
  ["distribucion-normal", "Ds130Normal", false],
  ["tipificacion-tabla-normal", "Ds131Tipificacion", false],
  ["problemas-normal", "Ds132Problemas", false],
  ["binomial-a-normal", "Ds133Aproximacion", false],
  ["intervalo-confianza-proporcion", "Ds134Proporcion", false],
  ["intervalo-confianza-media", "Ds135Media", false],
] as const;
const key = (i: number) => `n2b-${130 + i}`;

const load = async (file: string) =>
  (await import(`@/components/lesson/notebook/bach2/${file}.tsx`)).default as ComponentType;

const press = (name: string, k: string, times: number) => {
  const el = screen.getByRole("button", { name });
  for (let i = 0; i < times; i++) fireEvent.keyDown(el, { key: k });
};
const comprobar = () => fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
const correct = () => screen.getByRole("status").getAttribute("data-correct");

describe("2.º Bachillerato; 12 Distribuciones de probabilidad (7 a 12)", () => {
  it("cada lección abre su libreta", () => {
    LESSONS.forEach(([slug, , twin], i) => {
      expect(notebookTopicForLesson(`${slug}-2bach`)).toBe(key(i));
      if (twin) expect(notebookTopicForLesson(`${slug}-ccss2`)).toBe(key(i));
    });
  });

  it("correcciones", () => {
    expect(checkNoventaCinco(70, 130).ok).toBe(true);
    expect(checkNoventaCinco(85, 115).message).toMatch(/68 %/);
    expect(checkTipificar(10).ok).toBe(true);
    expect(checkTipificar(6).ok).toBe(false);
    expect(checkUmbral(180).ok).toBe(true);
    expect(checkUmbral(170).message).toMatch(/500 personas/);
    expect(checkCorreccion(9).ok).toBe(true);
    expect(checkCorreccion(10).message).toMatch(/corrección de continuidad/);
    expect(checkTamano(400).ok).toBe(true);
    expect(checkTamano(500).message).toMatch(/más pequeñas/);
    expect(checkTamano(300).ok).toBe(false);
    expect(checkIntervaloMedia(2, 100).ok).toBe(true);
    expect(checkIntervaloMedia(3, 100).ok).toBe(false);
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
      Ds130Normal: () => {
        press("Extremo izquierdo", "ArrowLeft", 4);
        press("Extremo derecho", "ArrowRight", 4);
      },
      Ds131Tipificacion: () => press("Valor x", "ArrowRight", 4),
      Ds132Problemas: () => press("Umbral", "ArrowRight", 8),
      Ds133Aproximacion: () => press("Línea de corte", "ArrowRight", 7),
      Ds134Proporcion: () => press("Tamaño de la muestra n", "ArrowRight", 4),
      Ds135Media: () => {
        press("Nivel de confianza", "ArrowRight", 2);
        press("Tamaño de la muestra n", "ArrowLeft", 4);
      },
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
