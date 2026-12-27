import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { notebookKey } from "@/components/lesson/notebook/state";
import L53, { SHIM, checkShim, readingOf, turn, type Bench } from "@/components/lesson/notebook/tec4/L53Metrologia";
import L54, { checkSetup, rpmFor, setBelt, setPlug, type Setup } from "@/components/lesson/notebook/tec4/L54Taladro";
import L55, { checkDesign, gapOf } from "@/components/lesson/notebook/tec4/L55Tolerancias";
import L56, { checkPrint, flowOf, gramsOf, minutesOf } from "@/components/lesson/notebook/tec4/L56Parametros";
import L57, { checkBoard, milliohms } from "@/components/lesson/notebook/tec4/L57Placa";
import L58, { checkPlan, lossOf, totalOf } from "@/components/lesson/notebook/tec4/L58Pruebas";
import { microScale } from "@/components/lesson/notebook/tec4/taller";

beforeEach(() => localStorage.clear());
afterEach(cleanup);
const openAt = (id: string, page: number) => localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

const LESSONS = [
  ["tec4-53", L53],
  ["tec4-54", L54],
  ["tec4-55", L55],
  ["tec4-56", L56],
  ["tec4-57", L57],
  ["tec4-58", L58],
] as const;

/** Soluciones de ejemplo propuestas para `solutions.json`. */
const SOLUTIONS = {
  "tec4-53": { inside: true, pos: 270, measured: true, zeroed: true, pick: 1 },
  "tec4-54": { plugged: true, key: false, clamp: 1, hands: 1, eyes: 1, belt: 1, risky: false },
  "tec4-55": { length: 1, making: 0, spring: 1 },
  "tec4-56": { layer: 1, rate: 1, fill: 1, pose: 0 },
  "tec4-57": { led: 0, cap: 1, width: 1, touch: 2, heat: 1 },
  "tec4-58": { tests: [false, true, false, true, true] },
} as const;

const press = (name: string) => fireEvent.keyDown(screen.getByRole("button", { name }), { key: "Enter" });
const check = () => {
  fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
  return screen.getByRole("status").getAttribute("data-correct");
};
const combos = (...sizes: number[]): number[][] => sizes.reduce<number[][]>((acc, size) => acc.flatMap((c) => Array.from({ length: size }, (_, k) => [...c, k])), [[]]);
const valid = (sizes: number[], ok: (x: number[]) => boolean) => combos(...sizes).filter(ok).map((x) => x.join(""));
/** Rótulos del dibujo que se salen del marco; en la letra manuscrita el ancho es una estimación. */
const overflow = (root: HTMLElement) =>
  [...root.querySelectorAll(".nb-graph text")].flatMap((el) => {
    const at = (name: string) => Number(el.getAttribute(name) ?? 0);
    const text = el.textContent ?? "";
    const w = text.length * at("font-size") * 0.44;
    const anchor = el.getAttribute("text-anchor");
    const x = at("x") - (anchor === "middle" ? w / 2 : anchor === "end" ? w : 0);
    return x < 0 || x + w > 480 || at("y") < 8 || at("y") > 318 ? [`${text} (${x} a ${x + w}; ${at("y")})`] : [];
  });

const setup = (x: number[]): Setup => ({ plugged: x[0] === 1, key: x[1] === 1, clamp: x[2], hands: x[3], eyes: x[4], belt: x[5], risky: x[6] === 1 });
const design = (x: number[]) => ({ length: x[0], making: x[1], spring: x[2] });
const print = (x: number[]) => ({ layer: x[0], rate: x[1], fill: x[2], pose: x[3] });
const board = (x: number[]) => ({ led: x[0], cap: x[1], width: x[2], touch: x[3], heat: x[4] });
const plan = (x: number[]) => ({ tests: x.map((v) => v === 1) });

describe("Tecnología 4.º ESO; 08 Taller, simulación y fabricación", () => {
  it("las cuentas de la teoría son correctas", () => {
    expect(microScale(388)).toEqual({ sleeve: 3.5, drum: 38 });
    expect(rpmFor(30, 10)).toBeCloseTo(955, 0);
    expect(rpmFor(25, 8)).toBeCloseTo(995, 0);
    expect(milliohms(0.3)).toBeCloseTo(82, 0);
    expect(milliohms(1)).toBeCloseTo(24.6, 1);
    expect(lossOf(plan([0, 0, 0, 1, 0]), 0)).toBe(25);
    expect(lossOf(plan([0, 0, 0, 0, 1]), 0)).toBe(115);
  });

  it("micrómetro: hay que medir, comprobar el cero y restarlo", () => {
    const start: Bench = { inside: true, pos: 350, measured: false, zeroed: false, pick: -1 };
    const touched = turn(turn(start, -50), -50);
    expect(touched.pos).toBe(SHIM);
    expect(touched.measured).toBe(true);
    expect(microScale(readingOf(touched))).toEqual({ sleeve: 2.5, drum: 23 });
    let b: Bench = { ...touched, inside: false };
    for (let k = 0; k < 6; k += 1) b = turn(b, -50);
    expect(b.zeroed).toBe(true);
    expect(microScale(readingOf(b))).toEqual({ sleeve: 0, drum: 3 });
    const ok = combos(2, 2, 5).filter((x) => checkShim({ ...b, measured: x[0] === 1, zeroed: x[1] === 1, pick: x[2] - 1 }).ok);
    expect(ok).toEqual([[1, 1, 2]]);
    expect(checkShim({ ...b, pick: 0 }).message).toMatch(/medio milímetro/);
    expect(checkShim({ ...b, pick: 2 }).message).toMatch(/ya marcaba 0,03/);
    expect(checkShim({ ...b, pick: 3 }).message).toMatch(/no volver a sumarlo/);
    expect(checkShim({ ...touched, pick: 1 }).message).toMatch(/Marca 0 este|marca 0/i);
  });

  it("taladro: una sola preparación segura", () => {
    expect(valid([2, 2, 2, 2, 2, 3, 2], (x) => checkSetup(setup(x)).ok)).toEqual(["1011110"]);
    const s = setup([1, 0, 1, 1, 1, 2, 0]);
    expect(checkSetup(setBelt(s, 1)).message).toMatch(/enchufado/);
    expect(checkSetup(setPlug(setBelt(setPlug(s, false), 1), true)).ok).toBe(true);
    expect(checkSetup(setup([1, 0, 1, 0, 1, 1, 0])).message).toMatch(/sin guantes/);
    expect(checkSetup(setup([1, 1, 1, 1, 1, 1, 0])).message).toMatch(/llave/);
    expect(checkSetup(setup([0, 0, 1, 1, 1, 1, 0])).message).toMatch(/desenchufado/);
  });

  it("linterna: cadena de tolerancias en el caso peor", () => {
    expect(valid([4, 3, 3], (x) => checkDesign(design(x)).ok)).toEqual(["101", "111", "202"]);
    expect(gapOf(design([1, 0, 1]))).toEqual({ min: 2, max: 6.9 });
    expect(checkDesign(design([0, 0, 0])).message).toMatch(/no cierra/);
    expect(checkDesign(design([2, 0, 1])).message).toMatch(/no se enciende/);
    expect(checkDesign(design([3, 0, 2])).message).toMatch(/caben 156/);
    expect(checkDesign(design([1, 2, 1])).message).toMatch(/26\s€/);
  });

  it("impresión: caudal, bobina, resistencia y tiempo", () => {
    expect(valid([3, 3, 3, 2], (x) => checkPrint(print(x)).ok)).toEqual(["1110", "2110"]);
    expect(flowOf(print([1, 1, 0, 0]))).toBeCloseTo(6.4, 9);
    expect(gramsOf(print([1, 1, 1, 0]))).toBeCloseTo(25.1, 1);
    expect(minutesOf(print([1, 1, 1, 0]))).toBeCloseTo(87.9, 1);
    expect(checkPrint(print([2, 2, 1, 0])).message).toMatch(/quedan huecos/);
    expect(checkPrint(print([1, 1, 2, 0])).message).toMatch(/en la bobina/);
    expect(checkPrint(print([1, 1, 1, 1])).message).toMatch(/separa las capas/);
    expect(checkPrint(print([0, 1, 1, 0])).message).toMatch(/tarda/);
  });

  it("placa: polaridad, pista y soldadura", () => {
    expect(valid([2, 2, 3, 3, 3], (x) => checkBoard(board(x)).ok)).toEqual(["01121"]);
    expect(checkBoard(board([0, 1, 2, 2, 1])).message).toMatch(/cortocircuito/);
    expect(checkBoard(board([0, 1, 0, 2, 1])).message).toMatch(/164\smV/);
    expect(checkBoard(board([1, 1, 1, 2, 1])).message).toMatch(/patilla larga/);
    expect(checkBoard(board([0, 0, 1, 2, 1])).message).toMatch(/franja/);
    expect(checkBoard(board([0, 1, 1, 0, 1])).message).toMatch(/bola mate/);
    expect(checkBoard(board([0, 1, 1, 2, 2])).message).toMatch(/se despega/);
  });

  it("buzón: las pruebas en su sitio", () => {
    expect(valid([2, 2, 2, 2, 2], (x) => checkPlan(plan(x)).ok)).toEqual(["00111", "01011"]);
    expect(totalOf(plan([0, 1, 0, 1, 1]))).toBe(35);
    expect(checkPlan(plan([1, 1, 1, 1, 0])).message).toMatch(/entra agua/);
    expect(checkPlan(plan([0, 0, 0, 0, 1])).message).toMatch(/antes de sellar/i);
    expect(checkPlan(plan([1, 1, 1, 1, 1])).message).toMatch(/no descubre nada/);
    expect(checkPlan(plan([0, 0, 0, 1, 1])).message).toMatch(/se descubre tarde/);
  });

  it.each(LESSONS)("%s: cada hoja se dibuja en todos sus pasos y su título coincide con la pestaña", (id, Lesson) => {
    for (let page = 0; page < 4; page += 1) {
      openAt(id, page);
      const { container } = render(<Lesson />);
      const heading = screen.getByRole("heading", { level: 2 }).textContent ?? "";
      expect(screen.getByRole("button", { name: new RegExp(`^Hoja ${page + 1}: `) })).toHaveAccessibleName(`Hoja ${page + 1}: ${heading}`);
      for (let k = 0; k < 6; k += 1) {
        expect(container.querySelector(".nb-graph")?.innerHTML).not.toMatch(/NaN|undefined|Infinity|&nbsp;/);
        expect(overflow(container)).toEqual([]);
        const next = screen.queryByRole("button", { name: "Paso siguiente" });
        if (!next || next.hasAttribute("disabled")) break;
        fireEvent.click(next);
      }
      cleanup();
    }
  });

  it.each(LESSONS)("%s: el reto no se aprueba sin mover el dibujo ni pide teclear", (id, Lesson) => {
    openAt(id, 3);
    const { container } = render(<Lesson />);
    expect(screen.queryByRole("textbox")).toBeNull();
    expect(screen.queryByRole("slider")).toBeNull();
    expect(check()).toBe("false");
    expect(container.querySelector(".nb-graph")?.innerHTML).not.toMatch(/NaN|undefined|Infinity/);
    expect(overflow(container)).toEqual([]);
  });

  const CLOSE = "mover: − 0,5";
  it.each([
    ["tec4-53", L53, ["poner la pastilla", CLOSE, CLOSE, "quitar la pastilla", CLOSE, CLOSE, CLOSE, CLOSE, CLOSE, CLOSE, "pedir: 2,70"]],
    ["tec4-54", L54, ["desenchufar", "correa: 1000", "guardar la llave", "sujeta: una mordaza", "manos: sin guantes", "ojos: con gafas", "enchufar"]],
    ["tec4-55", L55, ["largo: 154", "muelle: 2 a 7"]],
    ["tec4-56", L56, ["capa: 0,2", "velocidad: 80", "relleno: 50 %", "posición: tumbado"]],
    ["tec4-57", L57, ["LED: al +", "condensador: al −", "pista: 1", "toca: los dos", "calor: 3 s"]],
    ["tec4-58", L58, ["poner prueba tras cargar el programa", "poner prueba tras montar en la caja", "poner prueba tras sellar la tapa"]],
  ] as const)("%s: el reto se monta y prueba con el teclado", (id, Lesson, names) => {
    openAt(id, 3);
    render(<Lesson />);
    names.forEach((name) => press(name));
    expect(check()).toBe("true");
  });

  it.each(LESSONS)("%s: la solución de ejemplo pasa el corrector y no deja nada en rojo", (id, Lesson) => {
    localStorage.setItem(notebookKey(id), JSON.stringify(SOLUTIONS[id]));
    openAt(id, 3);
    const { container } = render(<Lesson />);
    expect(check()).toBe("true");
    expect(container.querySelector('.nb-graph circle[fill="#c2410c"]')).toBeNull();
    expect(overflow(container)).toEqual([]);
  });
});
