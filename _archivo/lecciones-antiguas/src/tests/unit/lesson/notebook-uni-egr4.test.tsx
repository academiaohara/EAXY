import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import D01 from "@/components/lesson/notebook/uni-egr/D01Correspondencia";
import D02 from "@/components/lesson/notebook/uni-egr/D02Isometrico";
import D03 from "@/components/lesson/notebook/uni-egr/D03TerceraVista";
import D04 from "@/components/lesson/notebook/uni-egr/D04Perspectiva";
import D05 from "@/components/lesson/notebook/uni-egr/D05Escala";
import { D01_DOUBTS, D02_DOUBTS, D03_DOUBTS, D04_DOUBTS, D05_DOUBTS } from "@/components/lesson/notebook/uni-egr/tema4-dudas";
import { DATOS7, DATOS8, E1, E3, E4, E5, ESCALAS, L2, L3, P_E2, P_E7, P_E8, RETO4, S4A, SITIOS, SOL1, cabe, check1, check5 } from "@/components/lesson/notebook/uni-egr/tema4";
import { ISO, aristasVistas, caja3, piezaDe, proyectar, solucionTrama, tramosTrama } from "@/components/lesson/notebook/uni-egr/isometrica-datos";
import { corregirIso } from "@/components/lesson/notebook/uni-egr/isometrica";
import { corregir, fueraDeRejilla, resuelta } from "@/components/lesson/notebook/uni-egr/lamina-datos";
import { limites, vista } from "@/components/lesson/notebook/uni-egr/pieza";
import { EXERCISES, FIGURES } from "@/components/lesson/notebook/ejercicios/uni-egr/PerspectivaEjercicios";
import { DUDAS_UNI_EGR4 } from "@/lib/tutor/dudas/uni-egr4";
import { renderHandKatex, splitHandMath } from "@/components/lesson/notebook/ejercicios/hand-math";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);
const openAt = (id: string, page: number) => localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));
const LESSONS = [["egr4-01", D01, D01_DOUBTS], ["egr4-02", D02, D02_DOUBTS], ["egr4-03", D03, D03_DOUBTS], ["egr4-04", D04, D04_DOUBTS], ["egr4-05", D05, D05_DOUBTS]] as const;
const check = () => {
  fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
  return screen.getByRole("status").getAttribute("data-correct");
};
const click = (name: string | RegExp) => fireEvent.click(screen.getByRole("button", { name }));
/** Los tramos de la trama como líneas [a1, b1, a2, b2]. */
const lineasTrama = () => solucionTrama(RETO4.solido, RETO4.g).map((t) => t.split("|").flatMap((n) => {
  const [p, q] = n.split(",").map(Number) as [number, number];
  return [p - q, p + q];
}) as [number, number, number, number]);
const SIN_TRAZO = /[^\x20-\x7e\u00a0\u200b¡¿ÁÉÍÓÚÜÑáéíóúüñ°·×÷ªº«»ıˊ…€−]/u;

describe("University; Expresión Gráfica; Tema 4", () => {
  it("cada hoja se dibuja en todos sus pasos y tiene sus dudas", () => {
    for (const [id, Lesson, doubts] of LESSONS) {
      const ids = doubts.flat().map((d) => d.id);
      expect(new Set(ids).size, id).toBe(ids.length);
      for (let page = 0; page < doubts.length; page += 1) {
        openAt(id, page);
        const { container } = render(<Lesson />);
        const h2 = screen.getByRole("heading", { level: 2 }).textContent ?? "";
        expect(screen.getAllByRole("button").some((b) => b.getAttribute("aria-label")?.startsWith(`Hoja ${page + 1}: ${h2}`)), `${id} ${h2}`).toBe(true);
        for (let k = 0; k < 6; k += 1) {
          expect(container.innerHTML, `${id} ${h2}`).not.toMatch(/NaN|undefined|Infinity|katex-error/);
          const next = screen.queryByRole("button", { name: "Paso siguiente" });
          if (!next || next.hasAttribute("disabled")) break;
          fireEvent.click(next);
        }
        expect(screen.queryByRole("button", { name: `Hoja ${doubts.length + 1}` })).toBeNull();
        cleanup();
      }
    }
  }, 120_000);

  it("reto 1: las vistas se colocan en primer diedro", () => {
    openAt("egr4-01", 4);
    render(<D01 />);
    expect(check()).toBe("false");
    for (const { id, nombre } of SITIOS) {
      click(`Tarjeta ${SOL1[id]}`);
      click(new RegExp(`^Sitio ${nombre}:`));
    }
    expect(check()).toBe("true");
    expect(check1({ ...SOL1, izq: SOL1.der, der: SOL1.izq }).message).toMatch(/tercer diedro/);
  }, 60_000);

  it("retos 2 y 3: la solución de la lámina cuadra con la cuadrícula", () => {
    for (const L of [L2, L3]) {
      expect(fueraDeRejilla(L)).toEqual([]);
      expect(corregir(L, { ...L.estadoInicial, checked: true }).ok).toBe(false);
      expect(corregir(L, { ...resuelta(L), checked: true }).ok).toBe(true);
    }
    for (const [id, Lesson, L] of [["egr4-02", D02, L2], ["egr4-03", D03, L3]] as const) {
      localStorage.setItem(notebookKey(id), JSON.stringify({ ...resuelta(L), checked: true }));
      openAt(id, 4);
      render(<Lesson />);
      expect(screen.getByRole("status").getAttribute("data-correct"), id).toBe("true");
      cleanup();
    }
  }, 60_000);

  it("reto 4: la isométrica se dibuja uniendo nudos y eligiendo la elipse", () => {
    const sol = lineasTrama();
    expect(sol.length).toBeGreaterThan(20);
    expect(corregirIso(RETO4, { l: sol, e: "frontal", checked: true }).ok).toBe(true);
    expect(corregirIso(RETO4, { l: sol, e: "horizontal", checked: true }).ok).toBe(false);
    const dadas = new Set(RETO4.dadas.flatMap((x) => tramosTrama(...x)));
    const propias = sol.filter((x) => !tramosTrama(...x).some((t) => dadas.has(t)));
    expect(corregirIso(RETO4, { l: propias, e: "frontal", checked: true }).ok).toBe(true);
    expect(corregirIso(RETO4, { l: propias.slice(1), e: "frontal", checked: true }).message).toMatch(/faltan 1 /);
    openAt("egr4-04", 4);
    render(<D04 />);
    expect(screen.queryAllByRole("textbox")).toHaveLength(0);
    expect(check()).toBe("false");
    for (const [a, b, c, d] of sol) {
      click(`Nudo ${a}; ${b}`);
      click(`Nudo ${c}; ${d}`);
    }
    click("Elipse del agujero: horizontal");
    click("Elipse del agujero: lateral");
    expect(check()).toBe("true");
  }, 60_000);

  it("reto 5: solo una escala es la mayor que cabe", () => {
    expect(ESCALAS.map((_, k) => check5(k).ok)).toEqual([false, false, true, false, false]);
    expect(Math.max(...ESCALAS.map((e, k) => (cabe(k) ? e.f : 0)))).toBe(0.5);
    openAt("egr4-05", 4);
    render(<D05 />);
    expect(check()).toBe("false");
    click("Escala mayor");
    click("Escala mayor");
    expect(check()).toBe("true");
  }, 60_000);

  it("las perspectivas enseñan solo las aristas que se ven", () => {
    // Un bloque enseña 9 aristas: las 12 menos las 3 del vértice oculto.
    expect(aristasVistas(S4A, ISO).filter((l) => l.length > 2).length).toBeGreaterThanOrEqual(9);
    const puntos = aristasVistas(S4A, ISO).flat();
    expect(puntos.some((p) => Math.abs(p[0] - 60) < 0.1 && Math.abs(p[1] - 40) < 0.1 && p[2] < 0.1)).toBe(false);
    expect(proyectar(ISO, [10, 10, 0])[0]).toBeCloseTo(0);
    // La boca de la ventana en la cara inclinada: su borde de abajo, a 20 de altura, también se dibuja.
    const x20 = (20 - 10) * (18 / 40);
    expect(aristasVistas(E3, ISO).some((l) => l.every((p) => Math.abs(p[2] - 20) < 0.1 && Math.abs(p[0] - x20) < 0.1))).toBe(true);
  }, 60_000);

  it("ejercicios: las cuentas salen de los datos", () => {
    // 1. Totales del soporte.
    expect(caja3(E1)).toEqual([[0, 0, 0], [80, 50, 45]]);
    // 2. Alto de la peana: eje a 45 más radio 18.
    expect(limites(P_E2)[1][2]).toBeCloseTo(45 + 36 / 2);
    expect(limites(P_E2)[1][0]).toBeCloseTo(100);
    // 3. La cara inclinada entra 18 y la ventana se ve en el perfil.
    expect(30 - 12).toBe(18);
    expect(caja3(E3)).toEqual([[0, 0, 0], [90, 50, 50]]);
    expect(vista(piezaDe("v", E3), "perfil").tramos.some((t) => t.tipo === "vista" && t.geo.k === "seg" && Math.abs(t.geo.a[1] - 35) < 0.1 && Math.abs(t.geo.b[1] - 35) < 0.1)).toBe(true);
    // 4. Suelo de la ranura oculto en el perfil.
    expect(caja3(E4)).toEqual([[0, 0, 0], [70, 55, 45]]);
    expect(vista(piezaDe("p", E4), "perfil").tramos.some((t) => t.tipo === "oculta" && t.geo.k === "seg" && Math.abs(t.geo.a[1] - 30) < 0.1 && Math.abs(t.geo.b[1] - 30) < 0.1)).toBe(true);
    // 5 y 6. Elipse isométrica y fondos en caballera.
    expect(caja3(E5)).toEqual([[0, 0, 0], [70, 45, 48]]);
    expect(Math.sqrt(1.5) * 20).toBeCloseTo(24.5, 1);
    expect(Math.SQRT1_2 * 20).toBeCloseTo(14.1, 1);
    expect(0.6 * 45).toBeCloseTo(27);
    expect(0.6 * 33).toBeCloseTo(19.8);
    expect(0.6 * 12).toBeCloseTo(7.2);
    // 7. Escala de la palanca.
    const [lo7, hi7] = limites(P_E7);
    expect(hi7[0] - lo7[0]).toBeCloseTo(DATOS7.largo);
    const E = DATOS7.medido / DATOS7.cota;
    expect(E).toBeCloseTo(1 / 3);
    expect(DATOS7.largo * E).toBeCloseTo(80);
    expect(DATOS7.largo > DATOS7.util && DATOS7.largo / 2 <= DATOS7.util).toBe(true);
    // 8. Biela.
    const [lo8, hi8] = limites(P_E8);
    expect([hi8[0] - lo8[0], hi8[1] - lo8[1], hi8[2] - lo8[2]]).toEqual([DATOS8.largo, DATOS8.fondo, DATOS8.alto]);
    expect(DATOS8.medido / DATOS8.cota).toBe(0.5);
    expect(DATOS8.largo / 2).toBe(96.5);
    expect(DATOS8.largo).toBeGreaterThan(DATOS8.util);
  });

  it("ejercicios: trazos, dibujos y una duda por paso", () => {
    EXERCISES.forEach((e, k) => {
      for (const { tex = "" } of e.steps)
        for (const p of splitHandMath(tex)) {
          if (!("tex" in p)) continue;
          const html = renderHandKatex(p.tex);
          expect(html, `${e.title}: ${tex}`).not.toContain("katex-error");
          const plain = html.slice(Math.max(0, html.indexOf('<span class="katex-html"'))).replace(/<svg[\s\S]*?<\/svg>/g, "").replace(/<[^>]+>/g, "");
          expect(plain, `${e.title}: ${tex}`).not.toMatch(SIN_TRAZO);
        }
      const dudas = DUDAS_UNI_EGR4.find((d) => d.index === k);
      expect(dudas?.sections.map((x) => x.at), e.title).toEqual(e.steps.map((_, i) => i + 1));
      dudas!.sections.forEach((x) => x.doubts.forEach((d) => d.steps.forEach((p) => expect(p.say, d.id).toMatch(/(?<!\p{L})(nos|\p{L}+(amos|emos|imos))(?!\p{L})/iu))));
      const Figure = FIGURES[k]!;
      expect(Figure, e.title).toBeTruthy();
      for (let beat = 0; beat <= e.steps.length; beat += 1) {
        expect(render(<Figure beat={beat} />).container.innerHTML, `${e.title} ${beat}`).not.toMatch(/NaN|undefined|Infinity/);
        cleanup();
      }
    });
    expect(new Set(EXERCISES.map((e) => e.lesson)).size).toBe(5);
  }, 120_000);
});
