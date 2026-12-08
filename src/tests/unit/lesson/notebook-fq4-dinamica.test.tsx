import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import L33, { accel, checkForce } from "@/components/lesson/notebook/fq4/L33Newton";
import L34, { accelWith, checkPush, friction, normal } from "@/components/lesson/notebook/fq4/L34Rozamiento";
import L35, { checkRamp, slideAccel } from "@/components/lesson/notebook/fq4/L35PlanoInclinado";
import L36, { atwoodAccel, atwoodTension, checkAtwood } from "@/components/lesson/notebook/fq4/L36Poleas";
import L37, { checkCurve, maxCurveSpeed, springForce } from "@/components/lesson/notebook/fq4/L37ElasticaCentripeta";
import { notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);
const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

const LESSONS = [
  ["fq4-33", L33],
  ["fq4-34", L34],
  ["fq4-35", L35],
  ["fq4-36", L36],
  ["fq4-37", L37],
] as const;

describe("Física y Química 4.º ESO · 08 Dinámica", () => {
  it("las cinco lecciones del tema abren su libreta", () => {
    const slugs = ["leyes-de-newton", "peso-normal-rozamiento", "plano-inclinado", "tension-poleas", "fuerza-elastica-centripeta"];
    slugs.forEach((s, i) => expect(notebookTopicForLesson(`${s}-fq4`)).toBe(`fq4-${33 + i}`));
  });

  it("cálculos del tema", () => {
    expect(accel(10)).toBe(5);
    expect(normal()).toBe(100);
    expect(friction()).toBe(30);
    expect(accelWith(30)).toBe(0);
    expect(slideAccel(30)).toBe(5);
    expect(slideAccel(90 - 90)).toBe(0);
    expect(atwoodAccel(6)).toBe(5);
    expect(atwoodTension(6)).toBe(30);
    expect(maxCurveSpeed()).toBe(20);
    expect(springForce(200, 0.1)).toBe(20);
  });

  it("los retos del tema", () => {
    expect(checkForce(10).ok).toBe(true);
    expect(checkForce(0).message).toMatch(/7,5 m\/s² hacia la derecha/);
    expect(checkForce(40).message).toMatch(/= −10 N.*hacia la izquierda/);
    expect(checkForce(30).message).toMatch(/a = 0 m\/s²\. /);
    expect(checkPush(30).ok).toBe(true);
    expect(checkPush(40).message).toMatch(/acelera a 1 m\/s²/);
    expect(checkPush(20).message).toMatch(/frenando a 1 m\/s²/);
    expect(checkRamp(30).ok).toBe(true);
    expect(checkRamp(25).message).toMatch(/≈ 4,23 m\/s²/);
    expect(checkAtwood(6).ok).toBe(true);
    expect(checkAtwood(2).message).toMatch(/equilibrio/);
    expect(checkAtwood(1).message).toMatch(/baja m₁/);
    expect(checkAtwood(4).message).toMatch(/≈ 3,33/);
    expect(checkCurve(20).ok).toBe(true);
    expect(checkCurve(25).message).toMatch(/= 12,5 m\/s².*derrapa/);
    expect(checkCurve(15).message).toMatch(/más rápido/);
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

  it("la masa de la polea se ajusta con el teclado en las dos direcciones", () => {
    openAt("fq4-36", 2);
    render(<L36 />);
    const m2 = () => screen.getByRole("button", { name: /^m₂ \(kg\): / });
    for (let i = 0; i < 4; i += 1) fireEvent.keyDown(m2(), { key: "ArrowRight" });
    fireEvent.keyDown(m2(), { key: "ArrowLeft" });
    expect(m2()).toHaveAccessibleName("m₂ (kg): 6");
    fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
    expect(screen.getByRole("status").getAttribute("data-correct")).toBe("true");
  });
});
