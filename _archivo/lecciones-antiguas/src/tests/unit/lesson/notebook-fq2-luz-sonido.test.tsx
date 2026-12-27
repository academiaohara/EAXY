import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import L40, { checkShadow, shadow } from "@/components/lesson/notebook/fq2/L40Sombras";
import L41, { bounce, checkMirror } from "@/components/lesson/notebook/fq2/L41Reflexion";
import L42, { checkGlass, index, refracted } from "@/components/lesson/notebook/fq2/L42Refraccion";
import L43, { checkEcho, echoTime } from "@/components/lesson/notebook/fq2/L43Sonido";
import L44, { checkNoise, distance, level } from "@/components/lesson/notebook/fq2/L44Ruido";
import { notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);
const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

/** [id, lección, número de hojas]: el reto es siempre la última. */
const LESSONS = [
  ["fq2-40", L40, 3],
  ["fq2-41", L41, 3],
  ["fq2-42", L42, 3],
  ["fq2-43", L43, 4],
  ["fq2-44", L44, 3],
] as const;

describe("Física y Química 2.º ESO · 09 La luz y el sonido", () => {
  it("las cinco lecciones del tema abren su libreta", () => {
    const slugs = ["propagacion-luz-sombras", "reflexion-luz", "refraccion-luz", "el-sonido", "contaminacion-acustica"];
    slugs.forEach((s, i) => expect(notebookTopicForLesson(`${s}-fq2`)).toBe(`fq2-${40 + i}`));
  });

  it("cálculos del tema", () => {
    expect(shadow(50)).toBe(30);
    expect(shadow(50, 10, 150)).toBe(30);
    expect(bounce(60).h).toBe(40);
    expect(bounce(60).i).toBeCloseTo(45);
    expect(index(200)).toBe(1.5);
    expect(index(300)).toBe(1);
    expect(refracted(1)).toBeCloseTo(50);
    expect(refracted(1.5)).toBeLessThan(50);
    expect(echoTime(340)).toBe(2);
    expect(echoTime(170)).toBe(1);
    expect(distance(3)).toBe(8);
    expect(level(3)).toBe(72);
  });

  it("los retos del tema", () => {
    expect(checkShadow(50).ok).toBe(true);
    expect(checkShadow(100).message).toMatch(/=\s15 cm.*Acerca/);
    expect(checkShadow(75).message).toMatch(/=\s20 cm/);
    expect(checkShadow(25).message).toMatch(/=\s60 cm.*Aleja/);
    expect(checkMirror(60).ok).toBe(true);
    expect(checkMirror(30).message).toMatch(/i ≈\s27°.*a 140 cm.*derecha/);
    expect(checkMirror(80).message).toMatch(/a 15 cm.*izquierda/);
    expect(checkGlass(200).ok).toBe(true);
    expect(checkGlass(275).message).toMatch(/n = 300 000 \/ 275 000 ≈\s1,09.*más despacio/);
    expect(checkGlass(125).message).toMatch(/=\s2,4.*más deprisa/);
    expect(checkEcho(340).ok).toBe(true);
    expect(checkEcho(170).message).toMatch(/340 \/ 340 = 1 s/);
    expect(checkEcho(255).message).toMatch(/= 1,5 s/);
    expect(checkNoise(3).ok).toBe(true);
    expect(checkNoise(1).message).toMatch(/1 vez: 90 − 6 · 1 = 84 dB/);
    expect(checkNoise(0).message).toMatch(/= 90 dB/);
  });

  it("cada hoja se dibuja en todos sus pasos y su título coincide con la pestaña", () => {
    for (const [id, Lesson, pages] of LESSONS) {
      for (let page = 0; page < pages; page += 1) {
        openAt(id, page);
        render(<Lesson />);
        const heading = screen.getByRole("heading", { level: 2 }).textContent ?? "";
        expect(screen.getByRole("button", { name: new RegExp(`^Hoja ${page + 1}: `) })).toHaveAccessibleName(`Hoja ${page + 1}: ${heading}`);
        for (let k = 0; k < 6; k += 1) {
          const next = screen.queryByRole("button", { name: "Paso siguiente" });
          if (!next || next.hasAttribute("disabled")) break;
          fireEvent.click(next);
        }
        cleanup();
      }
    }
  });

  it("resuelve los cuatro montajes desde el propio dibujo y borra la corrección al moverlo", () => {
    for (const [id, Lesson, page, name, key, steps] of [
      ["fq2-41", L41, 2, /^Punto del espejo/, "ArrowRight", 6],
      ["fq2-42", L42, 2, /^Rayo refractado/, "ArrowLeft", 3],
      ["fq2-43", L43, 3, /^Pared a /, "ArrowRight", 2],
      ["fq2-44", L44, 2, /^Sonómetro a /, "ArrowRight", 2],
    ] as const) {
      openAt(id, page);
      render(<Lesson />);
      const point = screen.getByRole("button", { name });
      for (let i = 0; i < steps; i++) fireEvent.keyDown(point, { key });
      fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
      expect(screen.getByRole("status")).toHaveAttribute("data-correct", "true");
      fireEvent.keyDown(point, { key });
      expect(screen.queryByRole("status")).toBeNull();
      cleanup();
      localStorage.clear();
    }
  });

  it("ningún reto se aprueba sin mover el dibujo", () => {
    for (const [id, Lesson, pages] of LESSONS) {
      openAt(id, pages - 1);
      render(<Lesson />);
      fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
      expect(screen.getByRole("status").getAttribute("data-correct")).toBe("false");
      cleanup();
      localStorage.clear();
    }
  });
});
