import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import L38, { checkDistance, relForce } from "@/components/lesson/notebook/fq4/L38Gravitacion";
import L39, { checkPlanet, surfaceG, weightOn } from "@/components/lesson/notebook/fq4/L39PesoAstros";
import L40, { checkOrbit, periodAt } from "@/components/lesson/notebook/fq4/L40Orbitas";
import L41, { checkFullMoon, phaseAt } from "@/components/lesson/notebook/fq4/L41Fenomenos";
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

describe("Física y Química 4.º ESO · 09 Fuerzas gravitatorias", () => {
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
    expect(checkPlanet(1, 1).message).toMatch(/= 600 N/);
    expect(checkPlanet(1, 3).message).toMatch(/≈ 1,11 m\/s²/);
    expect(checkOrbit(4).ok).toBe(true);
    expect(checkOrbit(2).message).toMatch(/≈ 5,66 h/);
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

  it("el planeta se diseña con el teclado en los dos carriles", () => {
    openAt("fq4-39", 2);
    render(<L39 />);
    const rail = (name: string) => screen.getByRole("button", { name: new RegExp(`^${name}: `) });
    fireEvent.keyDown(rail("masa"), { key: "ArrowRight" });
    fireEvent.keyDown(rail("radio"), { key: "ArrowRight" });
    fireEvent.keyDown(rail("radio"), { key: "ArrowRight" });
    fireEvent.keyDown(rail("radio"), { key: "ArrowLeft" });
    fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
    expect(screen.getByRole("status").getAttribute("data-correct")).toBe("true");
  });
});
