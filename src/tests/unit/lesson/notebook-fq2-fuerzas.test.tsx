import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import L30, { checkForce, modulus } from "@/components/lesson/notebook/fq2/L30Fuerzas";
import L31, { checkBackpack, G_EARTH, weight } from "@/components/lesson/notebook/fq2/L31Peso";
import L32, { checkSpring, stretchFor } from "@/components/lesson/notebook/fq2/L32Hooke";
import L33, { checkPush, forces } from "@/components/lesson/notebook/fq2/L33Rozamiento";
import L34, { checkBalance, FIXED, resultant } from "@/components/lesson/notebook/fq2/L34Resultante";
import { notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);
const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

describe("Física y Química 2.º ESO; 07 Las fuerzas", () => {
  it("las cinco lecciones del tema abren su libreta", () => {
    const slugs = ["concepto-fuerza-vectores", "peso-masa-gravedad", "fuerza-elastica-hooke", "rozamiento", "resultante-equilibrio"];
    slugs.forEach((s, i) => expect(notebookTopicForLesson(`${s}-fq2`)).toBe(`fq2-${30 + i}`));
  });

  it("cálculos del tema", () => {
    expect(modulus(3, 4)).toBe(50);
    expect(weight(50, G_EARTH)).toBe(490);
    expect(weight(10, 1.6)).toBe(16);
    expect(stretchFor(6, 2)).toBe(3);
    expect(forces(20)).toEqual({ friction: 20, net: 0 });
    expect(forces(45)).toEqual({ friction: 30, net: 15 });
    expect(resultant(FIXED)).toBe(-30);
  });

  it("los retos del tema", () => {
    expect(checkForce(3, 4).ok).toBe(true);
    expect(checkForce(4, 3).message).toMatch(/40 N/);
    expect(checkForce(3, -1).message).toMatch(/arriba/);
    expect(checkForce(3, 5).message).toMatch(/≈\s58,3 N/);
    expect(checkBackpack(10).ok).toBe(true);
    expect(checkBackpack(10).message).toMatch(/98 N/);
    expect(checkBackpack(16).message).toMatch(/25,6 N/);
    expect(checkSpring(13).ok).toBe(true);
    expect(checkSpring(16).message).toMatch(/cada newton/);
    expect(checkSpring(12).message).toMatch(/4 N/);
    expect(checkPush(45).ok).toBe(true);
    expect(checkPush(25).message).toMatch(/no se mueve/);
    expect(checkPush(60).message).toMatch(/30 N/);
    expect(checkBalance(30).ok).toBe(true);
    expect(checkBalance(-30).message).toMatch(/60 N hacia la izquierda/);
  });

  it("cada hoja se dibuja en todos sus pasos y su título coincide con la pestaña", () => {
    for (const [id, Lesson] of [
      ["fq2-30", L30],
      ["fq2-31", L31],
      ["fq2-32", L32],
      ["fq2-33", L33],
      ["fq2-34", L34],
    ] as const) {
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
    for (const [id, Lesson] of [
      ["fq2-30", L30],
      ["fq2-31", L31],
      ["fq2-32", L32],
      ["fq2-33", L33],
      ["fq2-34", L34],
    ] as const) {
      openAt(id, 2);
      render(<Lesson />);
      fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
      const feedback = screen.getAllByRole("status").filter(el => el.hasAttribute("data-correct"));
      expect(feedback).toHaveLength(1);
      expect(feedback[0]).toHaveAttribute("data-correct", "false");
      cleanup();
      localStorage.clear();
    }
  });
});
