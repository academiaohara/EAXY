import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import H01 from "@/components/lesson/notebook/uni-egr/H01Capas";
import H02 from "@/components/lesson/notebook/uni-egr/H02Precision";
import H03 from "@/components/lesson/notebook/uni-egr/H03Papel";
import H04 from "@/components/lesson/notebook/uni-egr/H04Comprobacion";
import { EXERCISES, FIGURES } from "@/components/lesson/notebook/ejercicios/uni-egr/CadEjercicios";
import { DUDAS_UNI_EGR8 } from "@/lib/tutor/dudas/uni-egr8";
import * as T from "@/components/lesson/notebook/uni-egr/tema8";
import { H01_DOUBTS, H02_DOUBTS, H03_DOUBTS, H04_DOUBTS } from "@/components/lesson/notebook/uni-egr/tema8-dudas";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);
const openAt = (id: string, page: number) => localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));
const LESSONS = [["egr8-01", H01, H01_DOUBTS], ["egr8-02", H02, H02_DOUBTS], ["egr8-03", H03, H03_DOUBTS], ["egr8-04", H04, H04_DOUBTS]] as const;
const check = () => {
  fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
  return screen.getByRole("status").getAttribute("data-correct");
};
const pulsa = (name: RegExp) => fireEvent.click(screen.getByRole("button", { name }));

describe("University; Expresión Gráfica; Tema 8", () => {
  it("cada hoja se dibuja en todos sus pasos y tiene sus dudas", () => {
    for (const [id, Lesson, doubts] of LESSONS) {
      expect(doubts).toHaveLength(4);
      for (let page = 0; page < doubts.length; page += 1) {
        openAt(id, page);
        const { container } = render(<Lesson />);
        for (let k = 0; k < 8; k += 1) {
          expect(container.innerHTML, `${id} ${page}`).not.toMatch(/NaN|undefined|Infinity|katex-error/);
          const next = screen.queryByRole("button", { name: "Paso siguiente" });
          if (!next || next.hasAttribute("disabled")) break;
          fireEvent.click(next);
        }
        cleanup();
      }
    }
  }, 120_000);

  it("reto de capas: falla de entrada y se aprueba poniendo cada línea en la suya", () => {
    openAt("egr8-01", 3);
    render(<H01 />);
    expect(check()).toBe("false");
    T.GRUPOS.forEach((g) => {
      const veces = T.OPCIONES_CAPA.indexOf(g.capa as (typeof T.OPCIONES_CAPA)[number]);
      for (let k = 0; k < veces; k += 1) pulsa(new RegExp(`^${g.nombre}: capa`));
    });
    expect(check()).toBe("true");
    pulsa(/^Cota del ancho: capa/);
    expect(check()).toBe("false");
  });

  it("reto de órdenes: una orden mala no avanza y las buenas terminan la placa", () => {
    openAt("egr8-02", 3);
    render(<H02 />);
    pulsa(/^Orden RECORTA$/);
    expect(screen.getByRole("status").textContent).toContain("Llevas 0 de 7");
    for (const p of T.PLACA2) pulsa(new RegExp(`^Orden ${p.orden}$`));
    expect(check()).toBe("true");
  });

  it("reto de ventana: solo vale 1:2 en los dos sitios y sin marco", () => {
    openAt("egr8-03", 3);
    render(<H03 />);
    expect(check()).toBe("false");
    pulsa(/^Escala de la ventana/);
    pulsa(/^Escala del cajetín/);
    pulsa(/^¿Se imprime el marco\?/);
    expect(check()).toBe("true");
    expect(T.cabe(T.PIEZA3.ancho, T.PIEZA3.alto, "1:1")).toBe(false);
    expect(T.cabe(T.PIEZA3.ancho, T.PIEZA3.alto, "1:2")).toBe(true);
  });

  it("reto de orden: de entrada falla y las dos secuencias posibles valen", () => {
    openAt("egr8-04", 3);
    render(<H04 />);
    expect(check()).toBe("false");
    expect(T.checkR4([0, 1, 2, 3, 4]).ok).toBe(true);
    expect(T.checkR4([1, 0, 2, 3, 4]).ok).toBe(true);
    expect(T.checkR4([0, 1, 3, 2, 4]).ok).toBe(false);
  });

  it("ejercicios: cuentas recalculadas desde los datos", () => {
    expect(T.UTIL).toEqual({ ancho: 210 - 20 - 10, alto: 297 - 10 - 10 - 40 });
    // Brida: la recta entre los puntos de contacto es perpendicular a los dos radios.
    const tan = T.EJ2.pasos[3]!.items[0]!;
    if (tan.k !== "l") throw new Error("falta la tangente");
    const dir = [tan.b[0] - tan.a[0], tan.b[1] - tan.a[1]];
    expect(Math.hypot(...(tan.a as [number, number]))).toBeCloseTo(T.BR.R);
    expect(Math.hypot(tan.b[0] - T.BR.d, tan.b[1])).toBeCloseTo(T.BR.r);
    expect(tan.a[0] * dir[0]! + tan.a[1] * dir[1]!).toBeCloseTo(0);
    expect(2 * T.BR.d).toBe(110);
    expect([T.PL.a - 2 * T.PL.r, T.PL.b - 2 * T.PL.r, T.PL.a / 2, T.PL.b / 2]).toEqual([106, 60, 65, 42]);
    expect([T.CQ.brida / 2, T.CQ.cuello / 2, T.CQ.caja / 2, T.CQ.taladro / 2]).toEqual([45, 28, 22, 13]);
    expect(Math.max(...T.PERFIL.map((q) => q[0]))).toBe(T.CQ.largo);
    // Pletina y chapa: la mayor escala normalizada que cabe.
    const mayor = (c: { ancho: number; alto: number }) => T.ESCALAS.find((e) => T.cabe(c.ancho, c.alto, e));
    expect(T.PT_CONJUNTO).toEqual({ ancho: 160, alto: 280 });
    expect(mayor(T.PT_CONJUNTO)).toBe("1:2");
    expect(T.EX_CONJUNTO).toEqual({ ancho: 120, alto: 110 });
    expect(mayor(T.EX_CONJUNTO)).toBe("1:1");
    expect(T.PT.alto - T.PT.ancho).toBe(T.PT.entre);
  });

  it("ejercicios: figuras en todos sus pasos y una duda por paso", () => {
    expect(EXERCISES).toHaveLength(T.EJ.length);
    FIGURES.forEach((F, k) => {
      const Figura = F!;
      for (let beat = 0; beat <= EXERCISES[k]!.steps.length; beat += 1) {
        const { container } = render(<Figura beat={beat} />);
        expect(container.innerHTML, `${k} ${beat}`).not.toMatch(/NaN|undefined|Infinity/);
        cleanup();
      }
    });
    expect(DUDAS_UNI_EGR8.map((d) => d.sections.length)).toEqual(EXERCISES.map((e) => e.steps.length));
  }, 60_000);
});
