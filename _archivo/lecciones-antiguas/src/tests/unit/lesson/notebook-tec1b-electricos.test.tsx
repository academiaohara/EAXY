import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import L31, { checkCollar, daily, life } from "@/components/lesson/notebook/tec1b/L31Magnitudes";
import L32, { checkDimmer, lamp, point } from "@/components/lesson/notebook/tec1b/L32Ohm";
import L33, { checkPack, pack } from "@/components/lesson/notebook/tec1b/L33Continua";
import L34, { amps, checkVest, req } from "@/components/lesson/notebook/tec1b/L34Asociacion";
import L35, { checkVan, solve } from "@/components/lesson/notebook/tec1b/L35Kirchhoff";
import L36, { checkLine, line } from "@/components/lesson/notebook/tec1b/L36Energia";
import L37, { checkMeter, reading } from "@/components/lesson/notebook/tec1b/L37Medida";
import L38, { bridge, checkBridge } from "@/components/lesson/notebook/tec1b/L38Componentes";
import L39, { checkLight, light } from "@/components/lesson/notebook/tec1b/L39Montaje";
import { LESSON_NOTEBOOKS, notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import solutions from "@/components/lesson/notebook/solutions.json";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);
const openAt = (id: string, page: number) => localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

/** [id, lección, número de hojas, slug, teclas que resuelven el reto]. */
const LESSONS: [string, () => React.ReactNode, number, string, string[]][] = [
  ["tec1b-31", L31, 4, "magnitudes-electricas-fundamentales", ["batería: 1200 mAh", "chip: 0,05 mA", "envíos: 4"]],
  ["tec1b-32", L32, 4, "ley-de-ohm-circuitos", ["fuente: 9 V", "resistencia: 18 Ω"]],
  ["tec1b-33", L33, 4, "corriente-continua-elementos", ["serie: 5", "paralelo: 2", "fusible: 25 A"]],
  ["tec1b-34", L34, 4, "asociacion-resistencias", ["suave: serie", "media: solo 20", "fuerte: paralelo"]],
  ["tec1b-35", L35, 4, "kirchhoff-mallas-nudos", ["cargador: 14 V", "cable: 0,2 Ω"]],
  ["tec1b-36", L36, 4, "potencia-energia-electrica", ["tensión: 1000 V", "sección: 16 mm²"]],
  ["tec1b-37", L37, 4, "instrumentos-medida-electrica", ["escala: 2 V", "puntas: la de 10 Ω"]],
  ["tec1b-38", L38, 5, "componentes-electronicos-basicos", ["diodo 3", "diodo 4"]],
  ["tec1b-39", L39, 4, "montaje-simulacion-seguridad-electrica", ["por fila: 3", "resistencia: 470 Ω"]],
];

const press = (name: RegExp | string) => fireEvent.keyDown(screen.getByRole("button", { name }), { key: "Enter" });
const check = () => {
  fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
  return screen.getByRole("status").getAttribute("data-correct");
};
/** Todas las combinaciones de índices con esos tamaños. */
const combos = (...sizes: number[]): number[][] => sizes.reduce<number[][]>((acc, size) => acc.flatMap((c) => Array.from({ length: size }, (_, k) => [...c, k])), [[]]);
const bools = (len: number) => combos(...Array.from({ length: len }, () => 2)).map((x) => x.map((v) => v === 1));
const key = (x: (number | boolean)[]) => x.map(Number).join("");

describe("Tecnología e Ingeniería I; 04 Sistemas eléctricos y electrónicos", () => {
  it("las nueve lecciones del tema abren su libreta y están registradas", () => {
    for (const [id, , , slug] of LESSONS) {
      expect(notebookTopicForLesson(slug)).toBe(id);
      expect(LESSON_NOTEBOOKS).toContain(id);
    }
  });

  it("collar: el chip de menor consumo con la batería que cabe", () => {
    const c = ([cell, idle, sends]: number[]) => ({ cell, idle, sends });
    expect(combos(3, 3, 3).filter((x) => checkCollar(c(x)).ok).map(key)).toEqual(["121"]);
    expect(daily(c([1, 2, 1]))).toBeCloseTo(5.2);
    expect(life(c([1, 1, 1]))).toBeCloseTo(51.7, 1);
    expect(checkCollar(c([2, 2, 1])).message).toMatch(/pesa 70 g/);
    expect(checkCollar(c([1, 0, 1])).message).toMatch(/48 mAh cada día/);
    expect(checkCollar(c([1, 2, 2])).message).toMatch(/Dura 90 días/);
  });

  it("bombilla: a media luz no vale lo mismo que a plena luz", () => {
    const d = ([source, r]: number[]) => ({ source, r });
    expect(lamp(6)).toBeCloseTo(0.5);
    expect(lamp(3)).toBeCloseTo(0.35);
    expect(combos(3, 4).filter((x) => checkDimmer(d(x)).ok).map(key)).toEqual(["01", "12", "23"]);
    for (const [s, r, volts, ohm] of [[0, 1, 6, 8.2], [2, 0, 12, 5.6]]) {
      const p = point(d([s, r]));
      expect(p.v + p.i * ohm).toBeCloseTo(volts, 6);
      expect(p.i).toBeCloseTo(lamp(p.v), 6);
    }
    expect(checkDimmer(d([0, 0])).message).toMatch(/no vale 12 Ω/);
    expect(checkDimmer(d([2, 0])).message).toMatch(/se funde/);
    expect(checkDimmer(d([0, 3])).message).toMatch(/muy poco/);
  });

  it("taladro: cinco en serie, dos filas y fusible de 25 A", () => {
    const k = ([s, p, fuse]: number[]) => ({ s, p, fuse });
    expect(combos(4, 3, 3).filter((x) => checkPack(k(x)).ok).map(key)).toEqual(["211"]);
    expect(pack(k([2, 1, 1]))).toEqual({ v: 18, a: 20, g: 470 });
    expect(checkPack(k([1, 1, 1])).message).toMatch(/14,4 V.*despacio/);
    expect(checkPack(k([2, 0, 1])).message).toMatch(/más filas en paralelo/);
    expect(checkPack(k([2, 2, 1])).message).toMatch(/705 g/);
    expect(checkPack(k([2, 1, 2])).message).toMatch(/no protege/);
  });

  it("chaleco: una unión para cada posición", () => {
    expect(combos(4, 4, 4).filter((x) => checkVest(x).ok).map(key)).toEqual(["023"]);
    expect([0, 1, 2, 3].map(req)).toEqual([30, 10, 20, 200 / 30]);
    expect([0, 1, 2, 3].map((x) => Number(amps(x).toFixed(2)))).toEqual([0.4, 1.2, 0.6, 1.8]);
    expect(checkVest([1, 1, 1]).message).toMatch(/suave hay 10 Ω.*más resistencia/);
    expect(checkVest([0, 2, 0]).message).toMatch(/fuerte.*menos resistencia/);
  });

  it("furgoneta: se cumplen el nudo y las dos mallas", () => {
    const s = ([charger, wire]: number[]) => ({ charger, wire });
    expect(combos(3, 3).filter((x) => checkVan(s(x)).ok).map(key)).toEqual(["11"]);
    for (const x of combos(3, 3)) {
      const { i1, i2, i3 } = solve(s(x));
      expect(i1 + i2).toBeCloseTo(i3, 9);
      expect([13, 14, 15][x[0]]).toBeCloseTo(i1 * [0.1, 0.2, 0.4][x[1]] + i3 * 3, 9);
      expect(12).toBeCloseTo(i2 * 0.2 + i3 * 3, 9);
    }
    expect(checkVan(s([0, 2])).message).toMatch(/se descarga/);
    expect(checkVan(s([1, 2])).message).toMatch(/demasiado despacio/);
    expect(checkVan(s([2, 0])).message).toMatch(/se calienta/);
  });

  it("refugio: menos corriente antes que más cable", () => {
    const l = ([volts, section]: number[]) => ({ volts, section });
    expect(combos(3, 3).filter((x) => checkLine(l(x)).ok).map(key)).toEqual(["11"]);
    expect(line(l([0, 0])).loss).toBeCloseTo(5600);
    expect(line(l([1, 1])).loss).toBeCloseTo(74.06);
    expect(checkLine(l([0, 0])).message).toMatch(/más de lo que llega/);
    expect(checkLine(l([1, 0])).message).toMatch(/muy fino/);
    expect(checkLine(l([1, 2])).message).toMatch(/6000 €/);
  });

  it("polímetro: la corriente se halla midiendo tensión en una resistencia conocida", () => {
    const m = ([range, spot]: number[]) => ({ range, spot });
    expect(combos(5, 3).filter((x) => checkMeter(m(x)).ok).map(key)).toEqual(["11"]);
    expect([0, 1, 2].map((r) => reading(m([r, 1])))).toEqual(["OL", "1,484 V", "1,48 V"]);
    expect(reading(m([2, 0]))).toBe("12,00 V");
    expect(checkMeter(m([3, 1])).message).toMatch(/cortocircuito/);
    expect(checkMeter(m([2, 1])).message).toMatch(/equivalen a 1 mA/);
    expect(checkMeter(m([2, 2])).message).toMatch(/no sabes su resistencia/);
  });

  it("puente: los cuatro diodos bien orientados y ninguna otra combinación", () => {
    expect(bools(4).filter((f) => checkBridge(f).ok).map(key)).toEqual(["0000"]);
    expect(bridge([true, true, true, true], false)).toBe("atrás");
    expect(bridge([false, true, false, false], false)).toBe("corto");
    expect(bridge([false, false, true, true], false)).toBe("parado");
    // Girar la pila equivale a mirar el puente en un espejo.
    for (const [a, b, c, d] of bools(4)) expect(bridge([a, b, c, d], true)).toBe(bridge([b, a, d, c], false));
    expect(checkBridge([false, true, true, false]).message).toMatch(/cortocircuito/);
  });

  it("remolque: las filas funcionan a 11 y a 14,4 V", () => {
    const l = ([per, r]: number[]) => ({ per, r });
    expect(combos(4, 4).filter((x) => checkLight(l(x)).ok).map(key)).toEqual(["12", "21"]);
    expect(light(l([1, 2])).low).toBeCloseTo(10.64, 2);
    expect(light(l([1, 2])).high).toBeCloseTo(17.87, 2);
    expect(checkLight(l([3, 0])).message).toMatch(/piden 12 V/);
    expect(checkLight(l([0, 3])).message).toMatch(/92 mA en total/);
    expect(checkLight(l([1, 3])).message).toMatch(/7,4 mA/);
    expect(checkLight(l([0, 0])).message).toMatch(/47,3 mA/);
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
