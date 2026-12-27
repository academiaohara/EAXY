import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import E01 from "@/components/lesson/notebook/uni-egr/E01CorteTotal";
import E02 from "@/components/lesson/notebook/uni-egr/E02MedioCorte";
import E03 from "@/components/lesson/notebook/uni-egr/E03PlanosGirado";
import E04 from "@/components/lesson/notebook/uni-egr/E04NoSeCorta";
import E05 from "@/components/lesson/notebook/uni-egr/E05SeccionDetalle";
import E06 from "@/components/lesson/notebook/uni-egr/E06Corregir";
import { EXERCISES, FIGURES } from "@/components/lesson/notebook/ejercicios/uni-egr/CortesEjercicios";
import { DUDAS_UNI_EGR5 } from "@/lib/tutor/dudas/uni-egr5";
import * as T from "@/components/lesson/notebook/uni-egr/tema5";
import { E02_DOUBTS, E03_DOUBTS, E04_DOUBTS, E05_DOUBTS, E06_DOUBTS, E01_DOUBTS } from "@/components/lesson/notebook/uni-egr/tema5-dudas";
import { BRIDA, BRIDA_AA, L1, PLACA, SOPORTE, SOPORTE_AA } from "@/components/lesson/notebook/uni-egr/tema5";
import { MARCA, corregir, resuelta, validarEstado, type Lamina } from "@/components/lesson/notebook/uni-egr/lamina-datos";
import { aristasOlvidadas, corteTotal } from "@/components/lesson/notebook/uni-egr/pieza";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);
const openAt = (id: string, page: number) => localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));
const LESSONS = [
  ["egr5-01", E01, E01_DOUBTS], ["egr5-02", E02, E02_DOUBTS], ["egr5-03", E03, E03_DOUBTS],
  ["egr5-04", E04, E04_DOUBTS], ["egr5-05", E05, E05_DOUBTS], ["egr5-06", E06, E06_DOUBTS],
] as const;
const check = () => {
  fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
  return screen.getByRole("status").getAttribute("data-correct");
};
/** Resuelve la lámina con la interfaz: plano, tipo de cada línea y rayado. */
const resolver = (l: Lamina) => {
  const s = resuelta(l);
  if (l.plano?.modo === "desliza") {
    const p = l.plano;
    for (let k = 0; k < Math.round((s.c! - p.inicial) / p.paso); k += 1) fireEvent.keyDown(screen.getByRole("slider", { name: "Plano de corte" }), { key: "ArrowUp" });
  }
  for (const [marca, boton] of [["v", "vista"], ["o", "oculta"], ["n", "borrar"]] as const) {
    const cuales = [...s.t].flatMap((x, k) => (x === marca && l.estadoInicial.t[k] !== x ? [k] : []));
    if (!cuales.length) continue;
    fireEvent.click(screen.getByRole("button", { name: `Herramienta: ${boton}` }));
    for (const k of cuales) fireEvent.keyDown(screen.getByRole("button", { name: new RegExp(`^Línea ${k + 1},`) }), { key: "Enter" });
  }
  fireEvent.click(screen.getByRole("button", { name: "Herramienta: rayar" }));
  for (const k of s.z) fireEvent.click(screen.getByRole("button", { name: new RegExp(`^Zona ${k + 1}:`) }));
};

describe("University; Expresión Gráfica; Tema 5", () => {
  it("a las vistas y a los cortes no les falta ninguna arista", () => {
    for (const [m, c] of [[BRIDA, BRIDA_AA], [PLACA, corteTotal("alzado", 20)], [SOPORTE, SOPORTE_AA]] as const) {
      for (const v of ["alzado", "planta", "perfil"] as const) expect(aristasOlvidadas(m, v), `${m.nombre}; ${v}`).toEqual([]);
      expect(aristasOlvidadas(m, "alzado", c), m.nombre).toEqual([]);
    }
  });

  it("cada hoja se dibuja en todos sus pasos y tiene sus dudas", () => {
    for (const [id, Lesson, doubts] of LESSONS) {
      const ids = doubts.flat().map((d) => d.id);
      expect(new Set(ids).size, id).toBe(ids.length);
      for (let page = 0; page < doubts.length; page += 1) {
        openAt(id, page);
        const { container } = render(<Lesson />);
        const h2 = screen.getByRole("heading", { level: 2 }).textContent ?? "";
        expect(screen.getAllByRole("button").some((b) => b.getAttribute("aria-label")?.startsWith(`Hoja ${page + 1}: ${h2}`)), `${id} ${h2}`).toBe(true);
        for (let k = 0; k < 8; k += 1) {
          expect(container.innerHTML).not.toMatch(/NaN|undefined|Infinity|katex-error/);
          const next = screen.queryByRole("button", { name: "Paso siguiente" });
          if (!next || next.hasAttribute("disabled")) break;
          fireEvent.click(next);
        }
        cleanup();
      }
    }
  }, 120_000);

  it("la lámina solo se aprueba manipulando, y dice qué falla", () => {
    openAt("egr5-01", 4);
    render(<E01 />);
    expect(screen.queryAllByRole("textbox")).toHaveLength(0);
    expect(check()).toBe("false");
    expect(screen.getByRole("status").textContent).toContain("aún no toca la pieza");
    resolver(L1);
    expect(check()).toBe("true");
    fireEvent.click(screen.getByRole("button", { name: "Deshacer" }));
    expect(check()).toBe("false");
    expect(screen.getByRole("status").textContent).toContain("Falta una zona por rayar");
  }, 60_000);

  it("la solución es única: cambiar cualquier tramo o zona la estropea", () => {
    const s = { ...resuelta(L1), checked: true };
    expect(corregir(L1, s).ok).toBe(true);
    expect(corregir(L1, L1.estadoInicial).ok).toBe(false);
    expect(corregir(L1, { ...s, c: 30 }).message).toContain("cruces de los taladros");
    [...s.t].forEach((x, k) => {
      for (const otra of Object.keys(MARCA)) if (otra !== x) expect(corregir(L1, { ...s, t: s.t.slice(0, k) + otra + s.t.slice(k + 1) }).ok, `${k} ${otra}`).toBe(false);
    });
    L1.soluciones[0]!.zonas.forEach((_, k) => expect(corregir(L1, { ...s, z: s.z.includes(k) ? s.z.filter((z) => z !== k) : [...s.z, k] }).ok, `zona ${k}`).toBe(false));
    expect(validarEstado(L1, { t: 3, z: ["a", 99], c: 1e9 })).toEqual(L1.estadoInicial);
  });

  it("en papel: la solución se abre por capas y la lista se marca", () => {
    openAt("egr5-01", 5);
    render(<E01 />);
    expect(screen.getByRole("img", { name: "Lámina para hacer en papel" })).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Capa: rayado" }));
    expect(screen.getByRole("img", { name: "Solución por capas" }).querySelectorAll("path[fill^='url']").length).toBeGreaterThan(2);
    fireEvent.click(screen.getAllByRole("checkbox")[0]!);
    expect((screen.getAllByRole("checkbox")[0] as HTMLInputElement).checked).toBe(true);
  });

  it("las láminas de las lecciones 2 a 6 se aprueban con su solución y no de entrada", () => {
    for (const l of [T.L2, T.L3, T.L4, T.L5, T.L6]) {
      expect(corregir(l, { ...resuelta(l), checked: true }).ok, l.bien).toBe(true);
      expect(corregir(l, { ...l.estadoInicial, checked: true }).ok, l.bien).toBe(false);
    }
    expect(T.L4.soluciones[0]!.zonas.length).toBeGreaterThan(0);
    expect([...T.L6.estadoInicial.t].filter((x) => x === "o").length).toBeGreaterThanOrEqual(2);
  });

  it("a las piezas de las lecciones 2 a 6 y de los ejercicios no les falta ninguna arista", () => {
    const casos = [
      [T.MANGUITO, T.MANGUITO_MC], [T.CASQUILLO, T.CASQUILLO_MC], [T.DOS_PLANOS, T.DOS_PLANOS_AA], [T.PALETA, T.PALETA_AA],
      [T.APOYO, T.APOYO_AA], [T.ESCUADRA, T.ESCUADRA_AA], [T.MALA, T.MALA_AA], [T.SECCION, T.EJE_SEC],
      ...T.EJ.flatMap((e) => e.cortes.filter((c) => c.zonas.every((z) => !z.poli && !z.pieza)).map((c) => [e.modelo, c] as const)),
    ] as const;
    for (const [m, c] of casos) expect(aristasOlvidadas(m, c.vista, c), JSON.stringify(c.zonas).slice(0, 80)).toEqual([]);
  }, 120_000);

  it("ejercicios: cuentas, figuras en todos sus pasos y una duda por paso", () => {
    expect(EXERCISES).toHaveLength(T.EJ.length);
    T.EJ.forEach((e, k) => {
      if (!e.escala) return;
      const { papel, real, de, a } = e.escala;
      expect(Math.hypot(a[0] - de[0], a[1] - de[1])).toBe(real);
      expect(real / papel).toBe(2);
      expect(EXERCISES[k]!.answer).toContain("1:2");
      expect(String(EXERCISES[k]!.statement)).toContain(`${papel} mm y su cota dice ${real}`);
    });
    expect(180 - 120).toBe(60);
    expect(36 / 2 - 13).toBe(5);
    FIGURES.forEach((F, k) => {
      const Figura = F!;
      for (let beat = 0; beat <= EXERCISES[k]!.steps.length; beat += 1) {
        const { container } = render(<Figura beat={beat} />);
        expect(container.innerHTML, `${k} ${beat}`).not.toMatch(/NaN|undefined|Infinity/);
        cleanup();
      }
    });
    expect(DUDAS_UNI_EGR5.map((d) => d.sections.length)).toEqual(EXERCISES.map((e) => e.steps.length));
  }, 120_000);
});
