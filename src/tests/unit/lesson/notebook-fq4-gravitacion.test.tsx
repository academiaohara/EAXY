import fs from "node:fs";
import path from "node:path";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import L38, { checkDistance, relForce } from "@/components/lesson/notebook/fq4/L38Gravitacion";
import L39, { checkPlanet, surfaceG, weightOn } from "@/components/lesson/notebook/fq4/L39PesoAstros";
import L40, { checkOrbit, periodAt } from "@/components/lesson/notebook/fq4/L40Orbitas";
import L41, { checkFullMoon, phaseAt } from "@/components/lesson/notebook/fq4/L41Fenomenos";
import { TEMA9_FQ4_READY_SRCS } from "@/components/lesson/notebook/fq4/tema9-sketches";
import { notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);
const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

const LESSONS = [
  ["fq4-38", L38],
  ["fq4-39", L39],
  ["fq4-40", L40],
  ["fq4-41", L41],
] as const;

describe("Física y Química 4.º ESO; 09 Fuerzas gravitatorias", () => {
  it("las cuatro lecciones del tema abren su libreta", () => {
    const slugs = ["ley-gravitacion-universal", "peso-cuerpos-celestes", "orbitas-satelites", "fenomenos-astronomicos"];
    slugs.forEach((s, i) => expect(notebookTopicForLesson(`${s}-fq4`)).toBe(`fq4-${38 + i}`));
  });

  it("cálculos del tema", () => {
    expect(relForce(2)).toBe(0.25);
    expect(relForce(1, 2)).toBe(2);
    expect(surfaceG(2, 2)).toBe(5);
    expect(weightOn(1, 1)).toBe(600);
    expect(periodAt(4)).toBe(16);
    expect(periodAt(1)).toBe(2);
    expect(phaseAt(0)).toBe("luna llena");
    expect(phaseAt(4)).toBe("luna nueva");
  });

  it("los retos del tema", () => {
    expect(checkDistance(2).ok).toBe(true);
    expect(checkDistance(3).message).toMatch(/F₀ \/ 9/);
    expect(checkPlanet(2, 2).ok).toBe(true);
    expect(checkPlanet(1, 1).message).toMatch(/=\s600 N/);
    expect(checkPlanet(1, 3).message).toMatch(/≈\s1,11 m\/s²/);
    expect(checkOrbit(4).ok).toBe(true);
    expect(checkOrbit(2).message).toMatch(/≈\s5,66 h/);
    expect(checkFullMoon(0).ok).toBe(true);
    expect(checkFullMoon(4).message).toMatch(/luna nueva/);
    expect(checkFullMoon(2).message).toMatch(/un cuarto/);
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

  it("el planeta se diseña con el teclado cambiando masa y radio", () => {
    openAt("fq4-39", 2);
    render(<L39 />);
    const surface = () => screen.getByRole("button", { name: /^radio: / });
    fireEvent.keyDown(screen.getByRole("button", { name: "Masa de 2 Tierras" }), { key: "Enter" });
    fireEvent.keyDown(surface(), { key: "ArrowRight" });
    fireEvent.keyDown(surface(), { key: "ArrowRight" });
    fireEvent.keyDown(surface(), { key: "ArrowLeft" });
    fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
    expect(screen.getByRole("status").getAttribute("data-correct")).toBe("true");
  });

  it("se duplica la separación entre las esferas", () => {
    openAt("fq4-38", 2);
    render(<L38 />);
    for (let i = 0; i < 2; i++) fireEvent.keyDown(screen.getByRole("button", { name: /^Separación de/ }), { key: "ArrowRight" });
    fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
    expect(screen.getByRole("status").getAttribute("data-correct")).toBe("true");
  });

  it("el satélite se coloca en la órbita de 16 horas", () => {
    openAt("fq4-40", 2);
    render(<L40 />);
    for (let i = 0; i < 4; i++) fireEvent.keyDown(screen.getByRole("button", { name: /^Radio orbital/ }), { key: "ArrowRight" });
    fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
    expect(screen.getByRole("status").getAttribute("data-correct")).toBe("true");
  });

  it("se distinguen la luna nueva y la llena desde la Tierra", () => {
    openAt("fq4-41", 2);
    render(<L41 />);
    const click = (name: string) => fireEvent.click(screen.getByRole("button", { name }));
    click("Luna en posición 5 de 8");
    expect(screen.getByText("0 % iluminado")).toBeTruthy();
    click("Comprobar construcción");
    expect(screen.getByRole("status").getAttribute("data-correct")).toBe("false");
    click("Luna en posición 1 de 8");
    expect(screen.getByText("100 % iluminado")).toBeTruthy();
    click("Comprobar construcción");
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

  it("los PNG reutilizados de tema9 existen en public y pesan menos de 150 KB", () => {
    for (const src of Object.values(TEMA9_FQ4_READY_SRCS)) {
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
