import fs from "node:fs";
import path from "node:path";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import L51, { checkFrequency, speed } from "@/components/lesson/notebook/fq4/L51Ondas";
import L52, { checkRadio, freqMHz } from "@/components/lesson/notebook/fq4/L52Electromagneticas";
import L53, { checkSonar, echoTime } from "@/components/lesson/notebook/fq4/L53Sonido";
import L54, { SNELL_LEFT, checkRefraction, snellRight } from "@/components/lesson/notebook/fq4/L54Luz";
import L55, { checkPanels, intensityFactor, levelWith } from "@/components/lesson/notebook/fq4/L55Acustica";
import { TEMA12_FQ4_READY_SRCS } from "@/components/lesson/notebook/fq4/tema12-sketches";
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

describe("Física y Química 4.º ESO; 12 Ondas", () => {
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
    expect(checkRadio(2).message).toMatch(/=\s150 MHz/);
    expect(checkRadio(3.5).message).toMatch(/≈\s85,71 MHz/);
    expect(checkSonar(300).ok).toBe(true);
    expect(checkSonar(150).message).toMatch(/=\s0,2 s/);
    expect(checkRefraction(30).ok).toBe(true);
    expect(checkRefraction(45).message).toMatch(/=\s1,/);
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
    for (let k = 1; k <= 4; k++) fireEvent.keyDown(screen.getByRole("button", { name: `Colocar panel ${k}` }), { key: "Enter" });
    fireEvent.keyDown(screen.getByRole("button", { name: "Retirar panel 2" }), { key: " " });
    fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
    expect(screen.getByRole("status").getAttribute("data-correct")).toBe("true");
  });

  it("la cuerda se puede ensayar a cinco hercios", () => {
    openAt("fq4-51", 2);
    render(<L51 />);
    for (let i = 0; i < 1; i++) fireEvent.keyDown(screen.getByRole("button", { name: /^Ensayar a 5 Hz/ }), { key: "Enter" });
    fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
    expect(screen.getByRole("status").getAttribute("data-correct")).toBe("true");
  });

  it("se puede mover la cresta hasta los tres metros", () => {
    openAt("fq4-52", 2);
    render(<L52 />);
    for (let i = 0; i < 4; i++) fireEvent.keyDown(screen.getByRole("button", { name: /^Segunda cresta/ }), { key: "ArrowRight" });
    fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
    expect(screen.getByRole("status").getAttribute("data-correct")).toBe("true");
  });

  it("el sonar registra la profundidad elegida", () => {
    openAt("fq4-53", 2);
    render(<L53 />);
    for (let i = 0; i < 4; i++) fireEvent.keyDown(screen.getByRole("button", { name: /^Fondo a/ }), { key: "ArrowDown" });
    fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
    expect(screen.getByRole("status").getAttribute("data-correct")).toBe("true");
  });

  it("se puede orientar el rayo con el teclado", () => {
    openAt("fq4-54", 2);
    render(<L54 />);
    for (let i = 0; i < 3; i++) fireEvent.keyDown(screen.getByRole("button", { name: /^Rayo a/ }), { key: "ArrowLeft" });
    fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
    expect(screen.getByRole("status").getAttribute("data-correct")).toBe("true");
  });

  it("ninguna hoja de reto usa cuadros de texto", () => {
    for (const [id, Comp] of LESSONS) {
      openAt(id, 2);
      render(<Comp />);
      expect(screen.queryAllByRole("textbox")).toHaveLength(0);
      cleanup();
    }
  });

  it("los PNG reutilizados de tema12 existen en public y pesan menos de 150 KB", () => {
    for (const src of Object.values(TEMA12_FQ4_READY_SRCS)) {
      const full = path.join(process.cwd(), "public", src.replace(/^\/+/, ""));
      expect(fs.existsSync(full)).toBe(true);
      expect(fs.statSync(full).size).toBeLessThan(150 * 1024);
    }
  });

  it("ningún SVG genera NaN o Infinity en su geometría", () => {
    for (const [id, Comp] of LESSONS) {
      for (const page of [0, 1, 2]) {
        openAt(id, page);
        const { container } = render(<Comp />);
        for (const el of container.querySelectorAll("svg [d], svg [x1], svg [y1], svg [x2], svg [y2], svg [points]")) {
          for (const attr of ["d", "x1", "y1", "x2", "y2", "points"]) {
            const val = el.getAttribute(attr);
            if (val !== null) expect(val).not.toMatch(/NaN|Infinity/);
          }
        }
        cleanup();
      }
    }
  });
});
