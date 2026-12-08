import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import L51, { checkFrequency, speed } from "@/components/lesson/notebook/fq4/L51Ondas";
import L52, { checkRadio, freqMHz } from "@/components/lesson/notebook/fq4/L52Electromagneticas";
import L53, { checkSonar, echoTime } from "@/components/lesson/notebook/fq4/L53Sonido";
import L54, { SNELL_LEFT, checkRefraction, snellRight } from "@/components/lesson/notebook/fq4/L54Luz";
import L55, { checkPanels, intensityFactor, levelWith } from "@/components/lesson/notebook/fq4/L55Acustica";
import { notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);
const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

const LESSONS = [
  ["fq4-51", L51],
  ["fq4-52", L52],
  ["fq4-53", L53],
  ["fq4-54", L54],
  ["fq4-55", L55],
] as const;

describe("Física y Química 4.º ESO · 12 Ondas", () => {
  it("las cinco lecciones del tema abren su libreta", () => {
    const slugs = ["movimiento-ondulatorio", "ondas-mecanicas-electromagneticas", "sonido", "luz-reflexion-refraccion", "aplicaciones-contaminacion-acustica"];
    slugs.forEach((s, i) => expect(notebookTopicForLesson(`${s}-fq4`)).toBe(`fq4-${51 + i}`));
  });

  it("cálculos del tema", () => {
    expect(speed(5)).toBe(10);
    expect(freqMHz(3)).toBe(100);
    expect(freqMHz(1)).toBe(300);
    expect(echoTime(300)).toBe(0.4);
    expect(snellRight(30)).toBe(SNELL_LEFT);
    expect(levelWith(3)).toBe(60);
    expect(intensityFactor(3)).toBe(1000);
  });

  it("los retos del tema", () => {
    expect(checkFrequency(5).ok).toBe(true);
    expect(checkFrequency(3).message).toMatch(/avanza 6 m/);
    expect(checkRadio(3).ok).toBe(true);
    expect(checkRadio(2).message).toMatch(/= 150 MHz/);
    expect(checkRadio(3.5).message).toMatch(/≈ 85,71 MHz/);
    expect(checkSonar(300).ok).toBe(true);
    expect(checkSonar(150).message).toMatch(/= 0,2 s/);
    expect(checkRefraction(30).ok).toBe(true);
    expect(checkRefraction(45).message).toMatch(/= 1,/);
    expect(checkPanels(3).ok).toBe(true);
    expect(checkPanels(1).message).toMatch(/1 panel llegan 80 dB/);
    expect(checkPanels(4).message).toMatch(/sobra/);
  });

  it("cada hoja se dibuja en todos sus pasos y su título coincide con la pestaña", () => {
    for (const [id, Lesson] of LESSONS) {
      for (let page = 0; page < 3; page += 1) {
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

  it("ningún reto se aprueba sin mover el dibujo", () => {
    for (const [id, Lesson] of LESSONS) {
      openAt(id, 2);
      render(<Lesson />);
      fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
      expect(screen.getByRole("status").getAttribute("data-correct")).toBe("false");
      cleanup();
      localStorage.clear();
    }
  });

  it("los paneles se ponen y se quitan con el teclado", () => {
    openAt("fq4-55", 2);
    render(<L55 />);
    const rail = screen.getByRole("button", { name: /^paneles: / });
    for (let k = 0; k < 4; k += 1) fireEvent.keyDown(rail, { key: "ArrowRight" });
    fireEvent.keyDown(rail, { key: "ArrowLeft" });
    fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
    expect(screen.getByRole("status").getAttribute("data-correct")).toBe("true");
  });
});
