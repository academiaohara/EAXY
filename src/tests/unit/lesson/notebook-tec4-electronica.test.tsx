import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import L21, { checkGenset, rmsOf } from "@/components/lesson/notebook/tec4/L21Alterna";
import L22, { checkKettle } from "@/components/lesson/notebook/tec4/L22Potencia";
import L23, { checkMats, solve } from "@/components/lesson/notebook/tec4/L23Kirchhoff";
import L24, { checkSupply, crest, filtered, ripple } from "@/components/lesson/notebook/tec4/L24Fuente";
import L25, { checkAmp, outAt } from "@/components/lesson/notebook/tec4/L25Ganancia";
import L26, { capAt, checkBlink, freqOf } from "@/components/lesson/notebook/tec4/L26Temporizador";
import L27, { checkPump } from "@/components/lesson/notebook/tec4/L27Boole";
import L28, { checkOven } from "@/components/lesson/notebook/tec4/L28Sensores";
import L29, { BLOCKS, checkBench, readingAt } from "@/components/lesson/notebook/tec4/L29Proyecto";
import { LESSON_NOTEBOOKS, notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import solutions from "@/components/lesson/notebook/solutions.json";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);
const openAt = (id: string, page: number) => localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

/** [id, lección, número de hojas, slug]. */
const LESSONS = [
  ["tec4-21", L21, 4, "corriente-continua-alterna-4eso"],
  ["tec4-22", L22, 4, "potencia-energia-electrica-4eso"],
  ["tec4-23", L23, 4, "circuitos-mixtos-kirchhoff-4eso"],
  ["tec4-24", L24, 4, "transformador-fuente-alimentacion-4eso"],
  ["tec4-25", L25, 4, "transistor-ganancia-conmutacion-4eso"],
  ["tec4-26", L26, 4, "circuito-integrado-temporizador-555-4eso"],
  ["tec4-27", L27, 4, "electronica-digital-boole-4eso"],
  ["tec4-28", L28, 4, "sensores-actuadores-sistema-4eso"],
  ["tec4-29", L29, 4, "simulacion-montaje-proyecto-4eso"],
] as const;

const press = (name: RegExp | string) => fireEvent.keyDown(screen.getByRole("button", { name }), { key: "Enter" });
const check = () => {
  fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
  return screen.getByRole("status").getAttribute("data-correct");
};
/** Todas las combinaciones de índices con esos tamaños. */
const combos = (...sizes: number[]): number[][] => sizes.reduce<number[][]>((acc, size) => acc.flatMap((c) => Array.from({ length: size }, (_, k) => [...c, k])), [[]]);
const valid = (sizes: number[], ok: (x: number[]) => boolean) => combos(...sizes).filter(ok).map((x) => x.join(""));

const genset = ([rpm, pairs, turns, ins]: number[]) => ({ rpm, pairs, turns, ins });
const kettle = ([volt, res, cable]: number[]) => ({ volt, res, cable });
const mats = ([r1, r2, r3]: number[]) => ({ r1, r2, r3 });
const supply = ([sec, cap, sink]: number[]) => ({ sec, cap, sink });
const amp = ([rb, rc]: number[]) => ({ rb, rc });
const blink = ([ra, rb, c]: number[]) => ({ ra, rb, c });
const pump = ([sensor, first, g1, g2]: number[]) => ({ sensor, first, g1, g2 });
const oven = ([gain, adc, stage]: number[]) => ({ gain, adc, stage });
const bench = (...ks: number[]) => ({ probed: BLOCKS.map(() => false), fixed: BLOCKS.map((_, k) => ks.includes(k)) });

describe("Tecnología 4.º ESO; 04 Electricidad y electrónica", () => {
  it("las nueve lecciones del tema abren su libreta y están registradas", () => {
    for (const [id, , , slug] of LESSONS) {
      expect(notebookTopicForLesson(slug)).toBe(id);
      expect(LESSON_NOTEBOOKS).toContain(id);
    }
  });

  it("grupo electrógeno: frecuencia, tensión eficaz y aislante", () => {
    expect(valid([4, 3, 4, 3], (x) => checkGenset(genset(x)).ok)).toEqual(["0222", "1122", "2022"]);
    expect(rmsOf(genset([2, 0, 2, 2]))).toBeCloseTo(230, 0);
    expect(checkGenset(genset([3, 0, 2, 2])).message).toMatch(/60 ciclos/);
    expect(checkGenset(genset([2, 0, 1, 2])).message).toMatch(/Faltan espiras/);
    expect(checkGenset(genset([2, 0, 3, 2])).message).toMatch(/Sobran espiras/);
    expect(checkGenset(genset([2, 0, 2, 1])).message).toMatch(/325\sV en cada cresta/);
  });

  it("hervidor: batería, cable y tiempo", () => {
    expect(valid([3, 5, 3], (x) => checkKettle(kettle(x)).ok)).toEqual(["002", "121", "122", "240", "241", "242"]);
    expect(checkKettle(kettle([2, 0, 2])).message).toMatch(/salta su protección/);
    expect(checkKettle(kettle([0, 0, 0])).message).toMatch(/se recalienta/);
    expect(checkKettle(kettle([0, 4, 2])).message).toMatch(/minutos/);
  });

  it("terrario: fuente, tensión y reparto; se cumplen las leyes de Kirchhoff", () => {
    expect(valid([4, 4, 4], (x) => checkMats(mats(x)).ok)).toEqual(["111", "232"]);
    for (const x of combos(4, 4, 4)) {
      const s = solve(mats(x));
      expect(s.i2 + s.i3).toBeCloseTo(s.i1, 9);
      expect(s.v1 + s.v).toBeCloseTo(12, 9);
    }
    expect(checkMats(mats([0, 0, 0])).message).toMatch(/3 A/);
    expect(checkMats(mats([3, 0, 0])).message).toMatch(/Es poco/);
    expect(checkMats(mats([0, 3, 3])).message).toMatch(/Es demasiado/);
    expect(checkMats(mats([2, 2, 2])).message).toMatch(/doble de corriente|Es poco/);
  });

  it("fuente: entrada mínima y calor del regulador", () => {
    expect(valid([4, 4, 3], (x) => checkSupply(supply(x)).ok)).toEqual(["121", "122", "131", "132", "212", "222", "232"]);
    const s = supply([1, 2, 1]);
    expect(filtered(0.5, crest(s), ripple(s))).toBeCloseTo(crest(s), 6);
    expect(checkSupply(supply([0, 3, 2])).message).toMatch(/Faltan espiras/);
    expect(checkSupply(supply([1, 0, 2])).message).toMatch(/zumba/);
    expect(checkSupply(supply([3, 2, 2])).message).toMatch(/en calor/);
  });

  it("amplificador: sin recortes y con onda suficiente", () => {
    expect(valid([4, 4], (x) => checkAmp(amp(x)).ok)).toEqual(["11", "21", "22"]);
    expect(checkAmp(amp([3, 1])).message).toMatch(/llega a corte/);
    expect(checkAmp(amp([0, 3])).message).toMatch(/se satura/);
    expect(checkAmp(amp([0, 0])).message).toMatch(/solo mide 0,5\sV/);
    expect(outAt(amp([0, 3]), 0.25)).toBe(0.2);
  });

  it("intermitente: ritmo y tiempo encendida", () => {
    expect(valid([4, 3, 3], (x) => checkBlink(blink(x)).ok)).toEqual(["002", "011", "111"]);
    expect(freqOf(blink([0, 1, 1]))).toBeCloseTo(1.52, 2);
    expect(capAt(0, 0.6)).toBeCloseTo(1 / 3, 9);
    expect(capAt(0.6, 0.6)).toBeCloseTo(2 / 3, 9);
    expect(checkBlink(blink([0, 0, 0])).message).toMatch(/siempre encendida/);
    expect(checkBlink(blink([3, 2, 2])).message).toMatch(/tarda/);
    expect(checkBlink(blink([2, 1, 1])).message).toMatch(/67\s%/);
  });

  it("riego: dos circuitos equivalentes aciertan las ocho situaciones", () => {
    expect(valid([2, 3, 4, 4], (x) => checkPump(pump(x)).ok)).toEqual(["0010", "1020"]);
    expect(checkPump(pump([0, 0, 1, 1])).message).toMatch(/depósito vacío/);
    expect(checkPump(pump([0, 0, 0, 0])).message).toMatch(/no arranca/);
  });

  it("horno: potencia, alcance, escalón y precio", () => {
    expect(valid([4, 3, 4], (x) => checkOven(oven(x)).ok)).toEqual(["112", "113", "212", "213"]);
    expect(checkOven(oven([2, 1, 1])).message).toMatch(/se quema/);
    expect(checkOven(oven([3, 1, 2])).message).toMatch(/50\s°C/);
    expect(checkOven(oven([0, 1, 2])).message).toMatch(/0,49\s°C/);
    expect(checkOven(oven([0, 2, 2])).message).toMatch(/cuesta 11\s€/);
  });

  it("baliza: dos averías y ningún cambio de más", () => {
    const sets = combos(2, 2, 2, 2, 2, 2).map((x) => x.flatMap((v, k) => (v ? [k] : [])));
    expect(sets.filter((s) => checkBench(bench(...s)).ok)).toEqual([[2, 5]]);
    expect(readingAt(4, bench().fixed)).toBe("9 V fijos");
    expect(checkBench(bench(5)).message).toMatch(/primer bloque/);
    expect(checkBench(bench(2)).message).toMatch(/más de una avería/);
    expect(checkBench(bench(0, 2, 5)).message).toMatch(/has cambiado 3 cosas/);
  });

  it("las soluciones de ejemplo pasan el corrector", () => {
    const at = (id: string) => (solutions as unknown as Record<string, never>)[id] as never;
    const checks = [checkGenset, checkKettle, checkMats, checkSupply, checkAmp, checkBlink, checkPump, checkOven, checkBench] as ((s: never) => { ok: boolean })[];
    checks.forEach((fn, k) => expect(fn(at(LESSONS[k][0])).ok, LESSONS[k][0]).toBe(true));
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

  it("ningún reto se aprueba sin mover el dibujo ni pide teclear un valor", () => {
    for (const [id, Lesson, pages] of LESSONS) {
      openAt(id, pages - 1);
      const { container } = render(<Lesson />);
      expect(screen.queryByRole("textbox")).toBeNull();
      expect(screen.queryByRole("slider")).toBeNull();
      expect(check()).toBe("false");
      expect(container.querySelector(".nb-graph")?.innerHTML).not.toMatch(/NaN|undefined|Infinity/);
      cleanup();
      localStorage.clear();
    }
  });

  it.each([
    ["tec4-21", L21, ["velocidad: 3000", "espiras: 200", "aislante: 400 V"]],
    ["tec4-22", L22, ["batería: 48 V", "resistencia: 8 Ω"]],
    ["tec4-23", L23, ["R1: 8 Ω", "manta pequeña: 24 Ω", "manta grande: 12 Ω"]],
    ["tec4-24", L24, ["secundario: 60", "condensador: 1000 µF", "disipador: grande"]],
    ["tec4-25", L25, ["base: 470 kΩ", "colector: 2,2 kΩ"]],
    ["tec4-26", L26, ["RA: 10 kΩ", "RB: 47 kΩ", "condensador: 10 µF"]],
    ["tec4-27", L27, ["sensor: si está húmeda", "primera puerta: B y C", "puerta 1: NAND", "puerta 2: AND"]],
    ["tec4-28", L28, ["amplificación: × 2", "conversor: 10 bits; 3 €", "salida: relé"]],
    ["tec4-29", L29, ["medir: comparador", "reparar: soldar su cable", "medir: LED", "reparar: girar el LED"]],
  ] as const)("%s: el reto se monta y prueba con el teclado", (id, Lesson, names) => {
    openAt(id, 3);
    render(<Lesson />);
    names.forEach((name) => press(name));
    expect(check()).toBe("true");
  });
});
