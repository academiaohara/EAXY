import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { heat, roll } from "@/components/lesson/notebook/tec4/control";
import L38, { checkTank, runTank } from "@/components/lesson/notebook/tec4/L38Lazo";
import L39, { checkIncubator, runIncubator } from "@/components/lesson/notebook/tec4/L39Regulacion";
import L40, { checkPid, fly } from "@/components/lesson/notebook/tec4/L40Pid";
import L41, { checkLine, counted } from "@/components/lesson/notebook/tec4/L41Plc";
import L42, { checkProgram, runBoard } from "@/components/lesson/notebook/tec4/L42Secuencias";
import L43, { checkChair, stepOf } from "@/components/lesson/notebook/tec4/L43Encoder";
import L44, { checkRoute, runRoute } from "@/components/lesson/notebook/tec4/L44Robotica";
import L45, { checkNode, daysOf } from "@/components/lesson/notebook/tec4/L45Iot";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);
const openAt = (id: string, page: number) => localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

/** [id, lección, número de hojas]. */
const LESSONS = [
  ["tec4-38", L38, 4],
  ["tec4-39", L39, 4],
  ["tec4-40", L40, 4],
  ["tec4-41", L41, 4],
  ["tec4-42", L42, 4],
  ["tec4-43", L43, 4],
  ["tec4-44", L44, 4],
  ["tec4-45", L45, 4],
] as const;

const press = (name: string) => fireEvent.keyDown(screen.getByRole("button", { name }), { key: "Enter" });
const check = () => {
  fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
  return screen.getByRole("status").getAttribute("data-correct");
};
/** Todas las combinaciones de índices con esos tamaños. */
const combos = (...sizes: number[]): number[][] => sizes.reduce<number[][]>((acc, size) => acc.flatMap((c) => Array.from({ length: size }, (_, k) => [...c, k])), [[]]);
const valid = (sizes: number[], ok: (x: number[]) => boolean) => combos(...sizes).filter(ok).map((x) => x.join(""));

const tank = ([sensor, sign, pump]: number[]) => ({ sensor, sign, pump });
const incubator = ([kind, tune, power]: number[]) => ({ kind, tune, power });
const pid = ([p, i, d]: number[]) => ({ p, i, d });
const line = ([unit, module, speed]: number[]) => ({ unit, module, speed });
const chair = ([gear, pulses, every]: number[]) => ({ gear, pulses, every });
const route = (x: number[]) => ({ left: x.slice(0, 3), right: x.slice(3) });
const node = ([radio, every, decider, key]: number[]) => ({ radio, every, decider, key });

describe("Tecnología 4.º ESO; 06 Automatización y robótica", () => {
  it("las simulaciones cumplen la física que explican", () => {
    // Equilibrio del regulador P: potencia · Kp · e = pérdidas · (T − ambiente).
    const last = heat({ law: { kind: "p", kp: 1 }, power: 80, target: 37.5, start: 34, ambient: () => 14, hours: 24 }).temps.at(-1)!;
    expect(80 * (37.5 - last)).toBeCloseTo(2 * (last - 14), 3);
    // Con P y D el dron queda por debajo en peso / Kp; la acción I lo corrige.
    expect(fly(2, 0, 3).path.at(-1)!).toBeCloseTo(9.5, 1);
    expect(fly(2, 0.4, 3).path.at(-1)!).toBeCloseTo(10, 1);
    // Ruedas a 40 y 20 cm/s con 40 cm de vía: arco de 60 cm de radio con centro a la derecha.
    const p = roll({ x: 0, y: 0, a: Math.PI / 2 }, 40, 20, 40, 3);
    expect(Math.hypot(p.x - 60, p.y)).toBeCloseTo(60, 9);
    expect(roll({ x: 0, y: 0, a: 0 }, 20, 20, 40, 3)).toEqual({ x: 60, y: 0, a: 0 });
    const spin = roll({ x: 0, y: 0, a: 0 }, -20, 20, 40, 3);
    expect(Math.hypot(spin.x, spin.y)).toBeCloseTo(0, 9);
  });

  it("depósito: sensor en su sitio, resta y bomba", () => {
    expect(valid([3, 2, 4], (x) => checkTank(tank(x)).ok)).toEqual(["202"]);
    expect(runTank(tank([2, 0, 2])).min).toBeCloseTo(525, 0);
    expect(checkTank(tank([0, 0, 2])).message).toMatch(/lazo abierto/);
    expect(checkTank(tank([1, 0, 2])).message).toMatch(/no el agua que hay/);
    expect(checkTank(tank([2, 1, 2])).message).toMatch(/resta al revés/);
    expect(checkTank(tank([2, 0, 1])).message).toMatch(/hora punta/);
    expect(checkTank(tank([2, 0, 3])).message).toMatch(/se quema/);
  });

  it("incubadora: margen, desgaste del relé y error permanente", () => {
    expect(valid([2, 3, 3], (x) => checkIncubator(incubator(x)).ok)).toEqual(["011", "112", "121", "122"]);
    expect(runIncubator(incubator([0, 0, 1])).perHour).toBeGreaterThan(6);
    expect(checkIncubator(incubator([0, 0, 1])).message).toMatch(/se desgastará/);
    expect(checkIncubator(incubator([0, 2, 1])).message).toMatch(/demasiado ancha/);
    expect(checkIncubator(incubator([0, 1, 2])).message).toMatch(/tan potente/);
    expect(checkIncubator(incubator([1, 0, 1])).message).toMatch(/error permanente/);
    expect(checkIncubator(incubator([1, 2, 0])).message).toMatch(/47 W/);
  });

  it("dron: error final, sobreoscilación y tiempo", () => {
    expect(valid([3, 3, 3], (x) => checkPid(pid(x)).ok)).toEqual(["112", "212"]);
    expect(checkPid(pid([1, 0, 0])).message).toMatch(/Le falta freno/);
    expect(checkPid(pid([1, 0, 2])).message).toMatch(/falta la acción I/);
    expect(checkPid(pid([1, 2, 2])).message).toMatch(/ha acumulado demasiado/);
  });

  it("naranjas: tensión, entradas, ciclo, ritmo y precio", () => {
    expect(valid([3, 3, 3], (x) => checkLine(line(x)).ok)).toEqual(["211"]);
    expect(counted(line([2, 1, 1]))).toBe(20);
    expect(counted(line([1, 2, 1]))).toBeLessThan(20);
    expect(checkLine(line([0, 1, 1])).message).toMatch(/Se quema/);
    expect(checkLine(line([2, 0, 1])).message).toMatch(/solo 8 entradas/);
    expect(checkLine(line([1, 1, 1])).message).toMatch(/cada 45/);
    expect(checkLine(line([2, 1, 0])).message).toMatch(/más deprisa/);
    expect(checkLine(line([2, 2, 1])).message).toMatch(/410 €/);
  });

  it("taladradora: un solo orden y la señal del sensor", () => {
    const orders = combos(5, 5, 5, 5, 5).filter((x) => new Set(x).size === 5);
    const ok = orders.flatMap((seq) => [0, 1, 2].filter((end) => checkProgram({ seq, end }).ok).map((end) => `${seq.join("")}-${end}`));
    expect(ok).toEqual(["01234-2"]);
    const fault = (seq: number[], end = 2, board = 40) => runBoard({ seq, end }, board).fault;
    expect(fault([1, 0, 2, 3, 4])).toBe("suelta");
    expect(fault([0, 1, 3, 2, 4])).toBe("broca dentro");
    expect(fault([0, 1, 2, 4, 3])).toBe("sujeta");
    expect(fault([0, 1, 2, 3, 4], 0)).toBe("corta");
    expect(fault([0, 1, 2, 3, 4], 1, 20)).toBe("mesa");
    expect(checkProgram({ seq: [0, 1], end: 2 }).message).toMatch(/Faltan etapas/);
  });

  it("silla: par, medida fina y corrección a tiempo", () => {
    expect(valid([3, 3, 3], (x) => checkChair(chair(x)).ok)).toEqual(["111", "120", "121"]);
    expect(stepOf(chair([1, 1, 1]))).toBeCloseTo((2 * Math.PI * 0.15) / 40, 9);
    expect(checkChair(chair([0, 1, 1])).message).toMatch(/falta par/);
    expect(checkChair(chair([2, 1, 1])).message).toMatch(/fuerza de sobra/);
    expect(checkChair(chair([1, 0, 1])).message).toMatch(/salto de 0,24/);
    expect(checkChair(chair([1, 2, 2])).message).toMatch(/Llega tarde/);
  });

  it("robot: una ruta sin choques que acaba en el muelle", () => {
    expect(valid([4, 4, 4, 4, 4, 4], (x) => checkRoute(route(x)).ok)).toEqual(["333323"]);
    expect(runRoute(route([3, 3, 3, 2, 3, 3])).crash).not.toBeNull();
    expect(checkRoute(route([3, 3, 3, 3, 3, 3])).message).toMatch(/Choca con la pared/);
    expect(checkRoute(route([3, 1, 1, 3, 1, 1])).message).toMatch(/del muelle/);
  });

  it("crecida: alcance, aviso, batería y decisión segura", () => {
    expect(valid([4, 4, 2, 2], (x) => checkNode(node(x)).ok)).toEqual(["2111", "2211"]);
    expect(daysOf(node([2, 2, 1, 1]))).toBeCloseTo(779, 0);
    expect(checkNode(node([1, 2, 1, 1])).message).toMatch(/100\sm/);
    expect(checkNode(node([2, 3, 1, 1])).message).toMatch(/antes que el aviso/);
    expect(checkNode(node([3, 2, 1, 1])).message).toMatch(/se agota/);
    expect(checkNode(node([2, 2, 0, 1])).message).toMatch(/corta la red/);
    expect(checkNode(node([2, 2, 1, 0])).message).toMatch(/contraseña de fábrica/);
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
    ["tec4-38", L38, ["medir en: depósito", "error: consigna − medida", "bomba: 40"]],
    ["tec4-39", L39, ["regulador: proporcional", "ganancia: 3", "resistencia: 80 W"]],
    ["tec4-40", L40, ["Ki: 0,4", "Kd: 3"]],
    ["tec4-41", L41, ["controlador: PLC rápido", "módulo: + 8", "cinta: 1 m/s"]],
    ["tec4-42", L42, ["añadir: sujetar", "añadir: bajar broca", "añadir: subir broca", "añadir: soltar", "añadir: expulsar", "bajar termina: sensor abajo"]],
    ["tec4-43", L43, ["reductora: 20", "encoder: 20"]],
    ["tec4-44", L44, ["izquierda: 40", "derecha: 40", "tramo: 2", "izquierda: 40", "derecha: 20", "tramo: 3", "izquierda: 40", "derecha: 40"]],
    ["tec4-45", L45, ["radio: LoRa", "cada: 10 min", "decide: el nodo", "contraseña: propia y cifrada"]],
  ] as const)("%s: el reto se monta y prueba con el teclado", (id, Lesson, names) => {
    openAt(id, 3);
    render(<Lesson />);
    names.forEach((name) => press(name));
    expect(check()).toBe("true");
  });

  /** Soluciones de ejemplo propuestas para `solutions.json`. */
  it.each([
    ["tec4-38", L38, {sensor: 2, sign: 0, pump: 2}],
    ["tec4-39", L39, {kind: 0, tune: 1, power: 1}],
    ["tec4-40", L40, {p: 1, i: 1, d: 2}],
    ["tec4-41", L41, {unit: 2, module: 1, speed: 1}],
    ["tec4-42", L42, {seq: [0, 1, 2, 3, 4], end: 2}],
    ["tec4-43", L43, {gear: 1, pulses: 2, every: 0}],
    ["tec4-44", L44, {left: [3, 3, 3], right: [3, 2, 3], leg: 0}],
    ["tec4-45", L45, {radio: 2, every: 2, decider: 1, key: 1}],
  ] as const)("%s: la solución de ejemplo guardada pasa el corrector", (id, Lesson, solution) => {
    localStorage.setItem(notebookKey(id), JSON.stringify(solution));
    openAt(id, 3);
    render(<Lesson />);
    expect(check()).toBe("true");
  });
});
