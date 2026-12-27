import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import L30, { TASKS, checkWash, runWash } from "@/components/lesson/notebook/tec4/L30Algoritmos";
import L31, { checkPacker, runPacker } from "@/components/lesson/notebook/tec4/L31Variables";
import L32, { GOAL, checkQueue, runQueue } from "@/components/lesson/notebook/tec4/L32Listas";
import L33, { DUE, checkAlarm, runAlarm } from "@/components/lesson/notebook/tec4/L33Bucles";
import L34, { checkPaint, runPaint } from "@/components/lesson/notebook/tec4/L34Funciones";
import L35, { LENGTH, MAX_VIEWS, TAPES, bounds, bubble, checkSearch } from "@/components/lesson/notebook/tec4/L35Busqueda";
import L36, { READINGS, checkFridge, summarize } from "@/components/lesson/notebook/tec4/L36Datos";
import L37, { CASES, checkPark, passes, runPark, tariff } from "@/components/lesson/notebook/tec4/L37Depuracion";
import { wrap } from "@/components/lesson/notebook/tec4/programacion";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);
const openAt = (id: string, page: number) => localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

const LESSONS = [
  ["tec4-30", L30],
  ["tec4-31", L31],
  ["tec4-32", L32],
  ["tec4-33", L33],
  ["tec4-34", L34],
  ["tec4-35", L35],
  ["tec4-36", L36],
  ["tec4-37", L37],
] as const;
const PAGES = 4;

const press = (name: RegExp | string) => fireEvent.keyDown(screen.getByRole("button", { name }), { key: "Enter" });
const check = () => {
  fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
  return screen.getByRole("status").getAttribute("data-correct");
};
/** Rótulos del dibujo que se salen del marco; en la letra manuscrita el ancho es una estimación. */
const overflow = (root: HTMLElement) =>
  [...root.querySelectorAll(".nb-graph text")].flatMap((el) => {
    const at = (name: string) => Number(el.getAttribute(name) ?? 0);
    const text = el.textContent ?? "";
    const w = at("textLength") || text.length * at("font-size") * 0.44;
    const anchor = el.getAttribute("text-anchor");
    const x = at("x") - (anchor === "middle" ? w / 2 : anchor === "end" ? w : 0);
    return x < 0 || x + w > 480 || at("y") < 8 || at("y") > 318 ? [`${text} (${x} a ${x + w}; ${at("y")})`] : [];
  });
/** Todas las combinaciones de índices con esos tamaños. */
const combos = (...sizes: number[]): number[][] => sizes.reduce<number[][]>((acc, size) => acc.flatMap((c) => Array.from({ length: size }, (_, k) => [...c, k])), [[]]);
const valid = (sizes: number[], ok: (x: number[]) => boolean) =>
  combos(...sizes)
    .filter(ok)
    .map((x) => x.join(""));
const orders = (xs: number[]): number[][] => (xs.length < 2 ? [xs] : xs.flatMap((x, i) => orders([...xs.slice(0, i), ...xs.slice(i + 1)]).map((r) => [x, ...r])));

const packer = ([read, op1, op2, say]: number[]) => ({ read, op1, op2, say });
const alarm = ([cmp, other, when, where]: number[]) => ({ cmp, other, when, where });
const paint = ([area, last, args]: number[]) => ({ area, last, args });
const fridge = (summary: number, ...ks: number[]) => ({ summary, out: READINGS.map((_, k) => ks.includes(k)) });
const park = (...fix: number[]) => ({ fix, probe: 1 });

const SOLVED = {
  "tec4-30": { order: [0, 1, 2, 3, 4, 5] },
  "tec4-31": { read: 1, op1: 1, op2: 2, say: 1 },
  "tec4-32": { picks: [1, 1, 2, 2] },
  "tec4-33": { cmp: 1, other: 2, when: 2, where: 1 },
  "tec4-34": { area: 2, last: 2, args: 2 },
  "tec4-35": { tape: 0, views: [16, 24, 20, 22, 21] },
  "tec4-36": { out: READINGS.map((_, k) => [2, 9, 11].includes(k)), summary: 2 },
  "tec4-37": { fix: [1, 0, 2], probe: 1 },
};

describe("Tecnología 4.º ESO; 05 Pensamiento computacional", () => {
  it("lavadora: solo un orden de los 720 acaba el programa", () => {
    const all = orders(TASKS.map((_, k) => k));
    expect(all).toHaveLength(720);
    expect(all.filter((order) => checkWash({ order }).ok)).toEqual([[0, 1, 2, 3, 4, 5]]);
    expect(checkWash({ order: [1, 0, 2, 3, 4, 5] }).message).toMatch(/suelo/);
    expect(checkWash({ order: [0, 1, 2, 4, 3, 5] }).message).toMatch(/^Orden 4.*lleno de agua/);
    expect(checkWash({ order: [0, 1, 3, 4, 2, 5] }).message).toMatch(/antes de lavarla/);
    expect(runWash([0, 1, 5, 2, 3, 4])).toHaveLength(3);
  });

  it("envasadora: tipos, operadores y mensajes de Python", () => {
    expect(valid([3, 3, 3, 3], (x) => checkPacker(packer(x)).ok)).toEqual(["1121", "1122"]);
    expect(runPacker(packer([1, 1, 2, 2])).out).toEqual(["Cajas: 19", "Sueltos: 2"]);
    expect(runPacker(packer([2, 1, 2, 1])).out).toEqual(["Cajas: 19.0", "Sueltos: 2.0"]);
    expect(runPacker(packer([1, 0, 2, 1])).out[0]).toBe("Cajas: 19.166666666666668");
    expect(runPacker(packer([0, 1, 2, 1])).error).toEqual({ line: 1, text: "TypeError: unsupported operand type(s) for //: 'str' and 'int'" });
    expect(runPacker(packer([0, 2, 2, 1])).error?.text).toMatch(/string formatting/);
    expect(runPacker(packer([1, 0, 2, 0])).error?.text).toMatch(/not "float"/);
    expect(checkPacker(packer([1, 1, 2, 0])).message).toMatch(/línea 4/);
  });

  it("taller: los índices cambian cuando alguien sale de la cola", () => {
    expect(valid([3, 3, 3, 3], (x) => checkQueue({ picks: x }).ok)).toEqual(["1122", "1222"]);
    for (const picks of combos(3, 3, 3, 3)) expect(checkQueue({ picks }).ok).toBe(runQueue({ picks })[4].join() === GOAL.join());
    expect(checkQueue({ picks: [0, 0, 0, 0] }).message).toMatch(/sacado a Noa/);
    expect(checkQueue({ picks: [1, 0, 2, 2] }).message).toMatch(/avanzado un puesto/);
    expect(checkQueue({ picks: [1, 1, 1, 2] }).message).toMatch(/borrado a Luis/);
    expect(checkQueue({ picks: [1, 1, 2, 0] }).message).toMatch(/borrado a Noa/);
  });

  it("ola de calor: un solo aviso, el día 6", () => {
    expect(DUE).toEqual([5]);
    expect(valid([3, 3, 3, 2], (x) => checkAlarm(alarm(x)).ok)).toEqual(["1221"]);
    expect(runAlarm(alarm([1, 2, 2, 1])).runs).toEqual([1, 2, 0, 1, 2, 3, 4, 5, 0, 1]);
    expect(checkAlarm(alarm([1, 2, 0, 1])).message).toMatch(/3 avisos/);
    expect(checkAlarm(alarm([1, 2, 1, 1])).message).toMatch(/día 7/);
    expect(checkAlarm(alarm([1, 2, 2, 0])).message).toMatch(/fuera del bucle/);
  });

  it("pintura: parámetros, valor devuelto y orden de la llamada", () => {
    expect(valid([3, 3, 3], (x) => checkPaint(paint(x)).ok)).toEqual(["222"]);
    expect(runPaint(paint([2, 2, 2])).litres).toEqual([1, 1, 1.2]);
    expect(checkPaint(paint([2, 2, 2])).message).toMatch(/3,2 litros/);
    expect(runPaint(paint([2, 0, 2]))).toMatchObject({ out: ["1.0"], error: expect.stringMatching(/NoneType/) });
    expect(checkPaint(paint([2, 1, 2])).message).toMatch(/variable local/);
    expect(checkPaint(paint([2, 2, 1])).message).toMatch(/Falta el hueco/);
    expect(checkPaint(paint([0, 2, 2])).message).toMatch(/no usa los parámetros/);
  });

  it("cámara: partir por la mitad siempre basta y los conjuntos válidos son los que cercan el minuto", () => {
    TAPES.forEach((gone, tape) => {
      const views: number[] = [];
      for (;;) {
        const { low, high } = bounds({ tape, views });
        if (high - low === 1) break;
        views.push((low + high) / 2);
      }
      expect(views.length).toBeLessThanOrEqual(MAX_VIEWS);
      expect(checkSearch({ tape, views }).ok).toBe(true);
      expect(bounds({ tape, views })).toEqual({ low: gone - 1, high: gone });
      // Con hasta 5 de los 31 minutos: aciertan los conjuntos que incluyen los dos vecinos del cambio.
      let sets = 0;
      let good = 0;
      const grow = (from: number, chosen: number[]) => {
        sets += 1;
        const { low, high } = bounds({ tape, views: chosen });
        if (high - low === 1) {
          good += 1;
          if (!chosen.includes(gone) || !chosen.includes(gone - 1)) throw new Error(`${chosen}`);
        }
        if (chosen.length < MAX_VIEWS) for (let m = from; m < LENGTH; m += 1) grow(m + 1, [...chosen, m]);
      };
      grow(1, []);
      expect(sets).toBe(206368);
      expect(good).toBe(4090);
    });
    expect(checkSearch({ tape: 0, views: [1, 2, 3, 4, 5] }).message).toMatch(/quedan 27 minutos/);
    expect(bubble([5, 2, 6, 3, 1], 4)).toEqual([2, 5, 3, 1, 6]);
  });

  it("nevera: se quitan los fallos, no el calentamiento real", () => {
    const good: number[][] = [];
    for (const x of combos(...READINGS.map(() => 2))) for (let summary = 0; summary < 3; summary += 1) if (checkFridge({ out: x.map((v) => v === 1), summary }).ok) good.push([summary, ...x.flatMap((v, k) => (v ? [k] : []))]);
    expect(good).toEqual([[2, 2, 9, 11]]);
    expect(summarize(fridge(0, 2, 9, 11))).toBeCloseTo(5.13, 2);
    expect(summarize(fridge(1, 2, 9, 11))).toBe(7.6);
    expect(summarize(fridge(2, 2, 9, 11))).toBe(3);
    expect(checkFridge(fridge(2)).message).toMatch(/hora 12/);
    expect(checkFridge(fridge(2, 11)).message).toMatch(/85\s°C/);
    expect(checkFridge(fridge(2, 2, 6, 9, 11)).message).toMatch(/se calentó de verdad/);
  });

  it("aparcamiento: solo una versión cobra bien las cinco pruebas", () => {
    expect(valid([3, 3, 3], (x) => checkPark(park(...x)).ok)).toEqual(["102"]);
    expect(CASES.map(tariff)).toEqual([0, 0, 3, 12, 12]);
    expect(runPark([1, 0, 2], 600)).toEqual({ value: 12, path: [0, 1, 3, 4, 5, 6] });
    expect(passes([0, 0, 2], 30)).toBe(false);
    expect(checkPark(park(0, 0, 2)).message).toMatch(/^Falla una prueba. Con 30 minutos cobra 1,5\s€/);
    // La versión correcta acierta también fuera de las pruebas.
    for (let m = 0; m <= 1440; m += 1) expect(passes([1, 0, 2], m)).toBe(true);
  });

  it("los errores largos se parten en renglones", () => {
    expect(wrap("uno dos tres", 7)).toEqual(["uno dos", "tres"]);
  });

  it.each(LESSONS)("%s: cada hoja se dibuja en todos sus pasos y su título coincide con la pestaña", (id, Lesson) => {
    for (let page = 0; page < PAGES; page += 1) {
      openAt(id, page);
      const { container } = render(<Lesson />);
      const heading = screen.getByRole("heading", { level: 2 }).textContent ?? "";
      expect(screen.getByRole("button", { name: new RegExp(`^Hoja ${page + 1}: `) })).toHaveAccessibleName(`Hoja ${page + 1}: ${heading}`);
      for (let k = 0; k < 6; k += 1) {
        expect(container.querySelector(".nb-graph")?.innerHTML).not.toMatch(/NaN|undefined|Infinity|&nbsp;/);
        expect(overflow(container), `hoja ${page + 1}, paso ${k + 1}`).toEqual([]);
        const next = screen.queryByRole("button", { name: "Paso siguiente" });
        if (!next || next.hasAttribute("disabled")) break;
        fireEvent.click(next);
      }
      cleanup();
    }
  });

  it("ningún reto se aprueba sin mover el dibujo ni pide teclear un valor", () => {
    for (const [id, Lesson] of LESSONS) {
      openAt(id, PAGES - 1);
      const { container } = render(<Lesson />);
      expect(screen.queryByRole("textbox")).toBeNull();
      expect(screen.queryByRole("slider")).toBeNull();
      expect(check()).toBe("false");
      expect(container.querySelector(".nb-graph")?.innerHTML).not.toMatch(/NaN|undefined|Infinity/);
      expect(overflow(container), id).toEqual([]);
      cleanup();
      localStorage.clear();
    }
  });

  it.each(LESSONS)("%s: la solución guardada se lee y pasa la comprobación", (id, Lesson) => {
    localStorage.setItem(notebookKey(id), JSON.stringify({ ...SOLVED[id], checked: false }));
    openAt(id, PAGES - 1);
    render(<Lesson />);
    expect(check()).toBe("true");
  });

  it.each([
    ["tec4-30", L30, ["subir: bloquear la puerta", "subir: bloquear la puerta", "bajar: abrir la puerta", "bajar: abrir la puerta"]],
    ["tec4-31", L31, ["leer: int(input())", "cajas: //", "sueltos: %", 'escribir: "Cajas:", cajas']],
    ["tec4-32", L32, ["línea 1: cola.pop(0)", 'línea 2: cola.remove("Eva")', 'línea 3: cola.insert(0, "Iván")', 'línea 4: cola.append("Sara")']],
    ["tec4-33", L33, ["comparar: >=", "si no: racha = 0", "aviso: racha == 3", "sangría: dentro del for"]],
    ["tec4-34", L34, ["superficie: ancho * alto - hueco", "final: return m2 / 10", "llamada: (ancho, alto, hueco)"]],
    ["tec4-35", L35, ["cambiar de grabación", "ver el minuto 16", "ver el minuto 8", "ver el minuto 12", "ver el minuto 10", "ver el minuto 11"]],
    ["tec4-36", L36, [/^descartar la hora 3:/, /^descartar la hora 10:/, /^descartar la hora 12:/, "resumen: sum(v > 5 for v in t)"]],
    ["tec4-37", L37, [/^cambiar la línea 2:/, /^cambiar la línea 5:/, /^cambiar la línea 5:/]],
  ] as const)("%s: el reto se monta y prueba con el teclado", (id, Lesson, names) => {
    openAt(id, 3);
    render(<Lesson />);
    names.forEach((name) => press(name));
    expect(check()).toBe("true");
  });

  it("aparcamiento: seguir otra prueba no borra el resultado", () => {
    openAt("tec4-37", 3);
    render(<L37 />);
    expect(check()).toBe("false");
    press("seguir la prueba de 600 minutos");
    expect(screen.getByRole("status")).toHaveAttribute("data-correct", "false");
  });
});
