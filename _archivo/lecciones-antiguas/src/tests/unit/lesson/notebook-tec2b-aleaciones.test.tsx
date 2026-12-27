import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import L16, { checkCharge, melt } from "@/components/lesson/notebook/tec2b/L16Aleaciones";
import L17, { checkMould } from "@/components/lesson/notebook/tec2b/L17Solidificacion";
import L18, { checkPath, readPath, step } from "@/components/lesson/notebook/tec2b/L18Gibbs";
import L19, { checkLoads } from "@/components/lesson/notebook/tec2b/L19Palanca";
import L20, { checkCast, liquid, liquidus, solidus } from "@/components/lesson/notebook/tec2b/L20CobreNiquel";
import L21, { checkSamples, primary } from "@/components/lesson/notebook/tec2b/L21Eutectico";
import L22, { austenite, checkSteel, hardness, pearlite } from "@/components/lesson/notebook/tec2b/L22HierroCarbono";
import L23, { checkBatch, iron } from "@/components/lesson/notebook/tec2b/L23Fundiciones";
import { LESSON_NOTEBOOKS, notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import solutions from "@/components/lesson/notebook/solutions.json";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);
const openAt = (id: string, page: number) => localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

/** [id, lección, número de hojas, slug, teclas que resuelven el reto]. */
const LESSONS: [string, () => React.ReactNode, number, string, string[]][] = [
  ["tec2b-16", L16, 4, "aleaciones-solucion-solida", ["cobre: poner uno", "cobre: poner uno", "cobre: poner uno", "cinc: quitar uno", "cinc: quitar uno", "cinc: quitar uno"]],
  ["tec2b-17", L17, 4, "solidificacion-metales", ["sitio: derecha", "mazarota: media", "afinador: con afinador"]],
  ["tec2b-18", L18, 4, "regla-fases-gibbs", ["ir a −30 °C y 100 kPa", "ir a −30 °C y 1 kPa", "ir a −30 °C y 100 Pa", "ir a 20 °C y 100 Pa"]],
  ["tec2b-19", L19, 4, "diagramas-regla-palanca", ["líquido en la colada más caliente: poner 10 kg", "líquido en la colada más caliente: poner 10 kg", "sólido en la colada más caliente: quitar 10 kg", "sólido en la colada más caliente: quitar 10 kg", "líquido en la colada más fría: quitar 10 kg", "líquido en la colada más fría: quitar 10 kg", "sólido en la colada más fría: poner 10 kg", "sólido en la colada más fría: poner 10 kg"]],
  ["tec2b-20", L20, 4, "diagrama-isomorfo-cu-ni", ["níquel: 40", "colada: 1300"]],
  ["tec2b-21", L21, 4, "diagrama-eutectico", ["muestra M", "composición: 45 % de B", "muestra N", "composición: 80 % de B"]],
  ["tec2b-22", L22, 4, "diagrama-hierro-carbono", ["carbono: 0,5", "horno: 840"]],
  ["tec2b-23", L23, 4, "aceros-fundiciones", ["rodillo: enfriamiento", "cigüeñal: magnesio", "engranaje: enfriamiento", "engranaje: recocido"]],
];

const press = (name: RegExp | string) => fireEvent.keyDown(screen.getByRole("button", { name }), { key: "Enter" });
const check = () => {
  fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
  return screen.getByRole("status").getAttribute("data-correct");
};
/** Todas las combinaciones de índices con esos tamaños. */
const combos = (...sizes: number[]): number[][] => sizes.reduce<number[][]>((acc, size) => acc.flatMap((c) => Array.from({ length: size }, (_, k) => [...c, k])), [[]]);
/** Combinaciones que aprueba el corrector, escritas como «012». */
const good = (sizes: number[], ok: (x: number[]) => boolean) => combos(...sizes).filter(ok).map((x) => x.join(""));

describe("Tecnología Industrial II; 02 Aleaciones. Diagramas de equilibrio", () => {
  it("las ocho lecciones de la unidad abren su libreta y están registradas", () => {
    for (const [id, , , slug] of LESSONS) {
      expect(notebookTopicForLesson(slug)).toBe(id);
      expect(LESSON_NOTEBOOKS).toContain(id);
    }
  });

  it("latón: 100 kg justos contando el cinc de la chatarra", () => {
    const c = ([cu, zn]: number[]) => ({ cu, zn });
    expect(good([13, 13], (x) => checkCharge(c(x)).ok)).toEqual(["82"]);
    expect(melt(c([8, 2]))).toEqual({ mass: 100, zinc: 30, share: 30 });
    expect(checkCharge(c([10, 2])).message).toMatch(/se desborda/);
    expect(checkCharge(c([3, 0])).message).toMatch(/faltan 35 kg/);
    expect(checkCharge(c([4, 6])).message).toMatch(/20 kg de cinc que trae la chatarra/);
  });

  it("mazarota: sobre lo grueso, más lenta que la pieza y sin derroche", () => {
    const m = ([place, size, seed]: number[]) => ({ place, size, seed });
    expect(good([3, 3, 2], (x) => checkMould(m(x)).ok)).toEqual(["211"]);
    expect(checkMould(m([0, 2, 1])).message).toMatch(/cierra el paso/);
    expect(checkMould(m([2, 0, 1])).message).toMatch(/antes que la parte gruesa/);
    expect(checkMould(m([2, 2, 1])).message).toMatch(/8 kg/);
    expect(checkMould(m([2, 1, 0])).message).toMatch(/grano es grueso/);
  });

  it("café: solo rodeando el punto triple por debajo", () => {
    expect(checkPath({ path: [0, 1, 3, 5, 4] }).ok).toBe(true);
    expect(checkPath({ path: [0] }).ok).toBe(false);
    expect(checkPath({ path: [0, 2, 4] }).message).toMatch(/hierve/);
    expect(checkPath({ path: [0, 1, 3, 2, 4] }).message).toMatch(/se funde/);
    expect(checkPath({ path: [0, 1, 3, 5] }).message).toMatch(/termina a −30 °C y 100 Pa/);
    expect(step([0], 4)).toEqual([0]);
    expect(step([0, 1], 3)).toEqual([0, 1, 3]);
    expect(step([0, 1, 3], 1)).toEqual([0, 1]);
    expect(readPath({ path: [0, 5], checked: true })).toEqual({ path: [0], checked: false });
    expect(readPath({ path: [0, 1], checked: true })).toEqual({ path: [0, 1], checked: true });
  });

  it("balanzas: misma masa y momentos iguales", () => {
    const w = ([l1, s1, l2, s2]: number[]) => ({ l1, s1, l2, s2 });
    expect(good([9, 9, 9, 9], (x) => checkLoads(w(x)).ok)).toEqual(["6226"]);
    expect(checkLoads(w([3, 1, 2, 6])).message).toMatch(/has repartido 40 kg/);
    expect(checkLoads(w([2, 6, 2, 6])).message).toMatch(/están cambiadas: el 35 % queda más cerca del líquido/);
    expect(checkLoads(w([6, 2, 6, 2])).message).toMatch(/más fría están cambiadas: el 35 % queda más cerca del sólido/);
    expect(checkLoads(w([4, 4, 2, 6])).message).toMatch(/cae hacia el sólido/);
  });

  it("Cu-Ni: por debajo del solidus en uso y por encima del liquidus al colar", () => {
    const c = ([ni, heat]: number[]) => ({ ni, heat });
    expect(good([5, 4], (x) => checkCast(c(x)).ok)).toEqual(["23"]);
    expect(liquid(35, 1250)).toBeCloseTo(8 / 11, 5);
    expect([solidus(50), liquidus(50)]).toEqual([1280, 1320]);
    expect(checkCast(c([1, 3])).message).toMatch(/unos 1199 °C/);
    expect(checkCast(c([2, 2])).message).toMatch(/unos 1281 °C/);
    expect(checkCast(c([3, 3])).message).toMatch(/no pasa de 1300/);
  });

  it("eutéctico: lado y cantidad de los cristales primarios", () => {
    const s = ([m, n]: number[]) => ({ m, n });
    expect(good([6, 6], (x) => checkSamples(s(x)).ok)).toEqual(["14"]);
    expect(primary(30)).toBe(0.5);
    expect(primary(80)).toBe(-0.5);
    expect(checkSamples(s([2, 4])).message).toMatch(/todo es eutéctico/);
    expect(checkSamples(s([3, 4])).message).toMatch(/otro lado del punto eutéctico/);
    expect(checkSamples(s([1, 3])).message).toMatch(/serían el 25 %/);
  });

  it("eje de acero: perlita para 150 HB y austenita sin pasarse", () => {
    const a = ([c, t]: number[]) => ({ c, t });
    expect(good([5, 4], (x) => checkSteel(a(x)).ok)).toEqual(["21"]);
    expect(pearlite(0.5)).toBeCloseTo(0.562, 3);
    expect(1 - pearlite(1.2)).toBeCloseTo(0.054, 3);
    expect(hardness(0.5)).toBeCloseTo(151.8, 1);
    expect(austenite(0.5)).toBeCloseTo(805, 0);
    expect(checkSteel(a([1, 1])).message).toMatch(/Falta carbono/);
    expect(checkSteel(a([4, 2])).message).toMatch(/Sobra carbono/);
    expect(checkSteel(a([2, 0])).message).toMatch(/todavía tiene ferrita/);
    expect(checkSteel(a([2, 2])).message).toMatch(/145 °C por encima/);
  });

  it("fundiciones: tres procesos distintos y ninguna operación de más", () => {
    const b = ([roll, crank, gear]: number[]) => ({ roll, crank, gear });
    expect(good([8, 8, 8], (x) => checkBatch(b(x)).ok)).toEqual(["125"]);
    expect([0, 1, 2, 5].map(iron)).toEqual(["gris", "blanca", "esferoidal", "maleable"]);
    expect(checkBatch(b([1, 0, 5])).message).toMatch(/fundición gris.*láminas/);
    expect(checkBatch(b([3, 2, 5])).message).toMatch(/magnesio no sirve/);
    expect(checkBatch(b([1, 6, 5])).message).toMatch(/no hay cementita que recocer/);
  });

  it.each(LESSONS)("%s: cada hoja se dibuja en todos sus pasos y su título coincide con la pestaña", (id, Lesson, pages) => {
    for (let page = 0; page < pages; page += 1) {
      openAt(id, page);
      const { container } = render(<Lesson />);
      const heading = screen.getByRole("heading", { level: 2 }).textContent ?? "";
      expect(screen.getByRole("button", { name: new RegExp(`^Hoja ${page + 1}: `) })).toHaveAccessibleName(`Hoja ${page + 1}: ${heading}`);
      for (let k = 0; k < 6; k += 1) {
        expect(container.querySelector(".nb-graph")?.innerHTML).not.toMatch(/NaN|undefined|Infinity|&nbsp;/);
        const next = screen.queryByRole("button", { name: "Paso siguiente" });
        if (!next || next.hasAttribute("disabled")) break;
        fireEvent.click(next);
      }
      cleanup();
    }
  });

  it.each(LESSONS)("%s: el reto no se aprueba sin mover el dibujo ni pide teclear un valor", (id, Lesson, pages) => {
    openAt(id, pages - 1);
    const { container } = render(<Lesson />);
    expect(screen.queryByRole("textbox")).toBeNull();
    expect(screen.queryByRole("slider")).toBeNull();
    expect(check()).toBe("false");
    expect(container.querySelector(".nb-graph")?.innerHTML).not.toMatch(/NaN|undefined|Infinity/);
  });

  it.each(LESSONS)("%s: el reto se resuelve con el teclado", (id, Lesson, pages, _slug, names) => {
    openAt(id, pages - 1);
    render(<Lesson />);
    names.forEach(press);
    expect(check()).toBe("true");
  });

  it.each(LESSONS)("%s: la solución de ejemplo pasa el corrector", (id, Lesson, pages) => {
    openAt(id, pages - 1);
    localStorage.setItem(notebookKey(id), JSON.stringify((solutions as Record<string, unknown>)[id]));
    render(<Lesson />);
    expect(check()).toBe("true");
  });
});
