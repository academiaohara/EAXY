import { describe, expect, it } from "vitest";
import { cotaCociente, errorRel, horner, raicesEstables, redondear } from "@/components/lesson/notebook/uni-num/metodos-1";
import { R4, checkR4, sumaR4 } from "@/components/lesson/notebook/uni-num/tema1";
import { EXERCISES } from "@/components/lesson/notebook/ejercicios/uni-num/ErroresEjercicios";
import { DUDAS_UNI_NUM1 } from "@/lib/tutor/dudas/uni-num1";

describe("Métodos Numéricos; Tema 1: cuentas", () => {
  it("redondea a k cifras, también con un 5 y con acarreo", () => {
    expect(redondear(106.05, 4)).toBe(106.1);
    expect(redondear(99995, 4)).toBe(100000);
    expect(redondear(99994.9, 4)).toBe(99990);
    expect(redondear(100050, 4)).toBe(100100);
    expect(redondear(100049, 4)).toBe(100000);
    expect(redondear(1.3525, 4)).toBe(1.353);
  });

  it("cotas de los datos redondeados, la rueda y el cociente", () => {
    expect(0.005 / 5.115).toBeCloseTo(0.00098, 5);
    expect(0.05 / 2.05).toBeCloseTo(0.0244, 4);
    expect(errorRel(Math.PI, 3.1)).toBeCloseTo(0.013, 3);
    expect(0.02 / 0.78).toBeCloseTo(0.026, 3);
    expect(errorRel(Math.PI, 3.1) + 0.02 / 0.78).toBeCloseTo(0.039, 3);
    expect(errorRel(Math.PI, 3.14) + 0.02 / 0.78).toBeCloseTo(0.026, 3);
    const c = cotaCociente(1.2, 1.1, 0.05, 0.05);
    expect(c.min).toBeCloseTo(1, 12);
    expect(c.max).toBeCloseTo(25 / 21, 12);
    expect(c.e).toBeCloseTo(23 / 231, 12);
    expect(c.rel).toBeCloseTo(23 / 231, 12);
  });

  it("punto medio, Horner y las dos expresiones de la parte real", () => {
    const [a, b] = [redondear(1.3524, 4), redondear(1.3528, 4)];
    expect(redondear(redondear(a + b, 4) / 2, 4)).toBe(1.353);
    expect(horner([3, 2, 0, -1], 1 / 3, 3)).toEqual([3, 3, 0.999, -0.667]);
    const fl = (x: number) => redondear(x, 4);
    const [ac, bd, c2] = [fl(105 * 1.01), fl(-100 * 1.01), fl(1.01 * 1.01)];
    expect([ac, bd, fl(ac + bd), c2, fl(c2 + c2)]).toEqual([106.1, -101, 5.1, 1.02, 2.04]);
    expect(fl(fl(ac + bd) / fl(c2 + c2))).toBe(2.5);
    const cociente = fl(fl(105 - 100) / 1.01);
    expect(cociente).toBe(4.95);
    expect(fl(cociente / 2)).toBe(2.475);
    const exacto = 5.05 / 2.0402;
    expect(errorRel(exacto, 2.5)).toBeCloseTo(0.01, 3);
    expect(errorRel(exacto, 2.475)).toBeCloseTo(0.0001, 4);
  });

  it("cancelación: segundo grado y raíces cúbicas", () => {
    const [x1, x2] = raicesEstables(1e16, 1);
    expect(x1).toBe(-1e16);
    expect(x2).toBeCloseTo(-1e-16, 30);
    const A = 1e15;
    expect(1 / (3 * 1e10)).toBeCloseTo(3.33e-11, 13);
    expect(A ** (-5 / 3) / 9).toBeLessThanOrEqual(1.12e-26);
    expect((1e-4 - 5.67e-5) / 5.67e-5).toBeCloseTo(0.76, 2);
  });

  it("el reto solo aprueba los órdenes que dan 1001", () => {
    expect(sumaR4(R4.inicial)).toBe(1000);
    expect(checkR4(R4.inicial).ok).toBe(false);
    expect(checkR4([1, 2, 3, 0]).ok).toBe(true);
    expect(checkR4([1, 0, 2, 3]).ok).toBe(false);
  });

  it("cada paso de cada ejercicio tiene su duda", () => {
    expect(EXERCISES).toHaveLength(12);
    expect(DUDAS_UNI_NUM1.map((d) => d.sections.length)).toEqual(EXERCISES.map((e) => e.steps.length));
    expect(new Set(EXERCISES.map((e) => e.lesson))).toEqual(new Set([1, 2, 3, 4, 5, 6, 7]));
  });
});
