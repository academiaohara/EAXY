import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { EMPTY_PARTS, looseLegs, nodeOf, simulate, type Parts } from "@/components/lesson/notebook/interactivos/Protoboard";
import L20, { checkLine, lampVolts, lineMass, lineOhms } from "@/components/lesson/notebook/tec3/L20ResistenciaConductor";
import L21, { checkBands, currents, nominal, type Bands } from "@/components/lesson/notebook/tec3/L21CodigoColores";
import L22, { chainCurrent, checkLeds, runLeds } from "@/components/lesson/notebook/tec3/L22DiodoLed";
import L23, { baseMa, checkDriver, motorMa, runDriver } from "@/components/lesson/notebook/tec3/L23Transistor";
import L24, { checkDivider, divide, swing } from "@/components/lesson/notebook/tec3/L24DivisorTension";
import L25, { OFF_V, checkTimer, tau } from "@/components/lesson/notebook/tec3/L25Condensador";
import L26, { checkBoard, pressHole } from "@/components/lesson/notebook/tec3/L26Protoboard";
import L27, { checkFan, startTemp } from "@/components/lesson/notebook/tec3/L27Comparador";
import L28, { checkLight, ledLimit, lights } from "@/components/lesson/notebook/tec3/L28LuzAutomatica";
import { LESSON_NOTEBOOKS, notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import solutions from "@/components/lesson/notebook/solutions.json";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);
const openAt = (id: string, page: number) => localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

/** [id, lección, número de hojas, slug]. */
const LESSONS = [
  ["tec3-20", L20, 5, "resistencia-conductor-ohm-3eso"],
  ["tec3-21", L21, 5, "resistencias-codigo-colores-3eso"],
  ["tec3-22", L22, 5, "diodos-led-3eso"],
  ["tec3-23", L23, 5, "transistor-interruptor-3eso"],
  ["tec3-24", L24, 5, "sensores-divisor-tension-3eso"],
  ["tec3-25", L25, 5, "condensador-carga-rc-3eso"],
  ["tec3-26", L26, 5, "protoboard-montaje-simulacion-3eso"],
  ["tec3-27", L27, 4, "comparador-electronica-analogica-3eso"],
  ["tec3-28", L28, 4, "proyecto-luz-automatica-3eso"],
] as const;

const press = (name: RegExp | string) => fireEvent.keyDown(screen.getByRole("button", { name }), { key: "Enter" });
const check = () => {
  fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
  return screen.getByRole("status").getAttribute("data-correct");
};
/** Todas las combinaciones de índices con esos tamaños. */
const combos = (...sizes: number[]): number[][] => sizes.reduce<number[][]>((acc, size) => acc.flatMap((c) => Array.from({ length: size }, (_, k) => [...c, k])), [[]]);

describe("Tecnología 3.º ESO; 04 Electricidad y electrónica", () => {
  it("las nueve lecciones del tema abren su libreta y están registradas", () => {
    for (const [id, , , slug] of LESSONS) {
      expect(notebookTopicForLesson(slug)).toBe(id);
      expect(LESSON_NOTEBOOKS).toContain(id);
    }
  });

  it("cable: caída de tensión y peso", () => {
    expect([lineOhms({ metal: 0, section: 0 }), lampVolts({ metal: 0, section: 0 }), lineMass({ metal: 0, section: 2 })]).toEqual([0.85, 10.3, 1120]);
    const valid = combos(3, 5).filter(([metal, section]) => checkLine({ metal, section }).ok);
    expect(valid).toEqual([[0, 2], [1, 3], [1, 4]]);
    expect(checkLine({ metal: 2, section: 4 }).message).toMatch(/solo llegan 10,33 V/);
    expect(checkLine({ metal: 0, section: 3 }).message).toMatch(/pesa 1792 g/);
  });

  it("código de colores: valor, serie E12 y tolerancia", () => {
    expect(nominal([4, 7, 2, 0])).toBe(4700);
    expect(nominal([1, 0, 3, 0])).toBe(10000);
    expect(currents([4, 7, 2, 0])).toEqual([1.82, 2.02]);
    const valid = combos(10, 10, 10, 2).filter((b) => checkBands(b as Bands).ok);
    expect(valid).toEqual([[3, 9, 2, 0], [4, 7, 2, 0], [4, 7, 2, 1], [5, 6, 2, 0]]);
    expect(checkBands([4, 5, 2, 0]).message).toMatch(/dicen 45/);
    expect(checkBands([3, 9, 2, 1]).message).toMatch(/la tolerancia permite que pasen 2,56 mA/);
    expect(checkBands([5, 6, 2, 1]).message).toMatch(/solo pasen 1,46 mA/);
    expect(checkBands([1, 0, 1, 1]).message).toMatch(/Falta resistencia/);
  });

  it("LED en serie: sentido, tensión y corriente", () => {
    expect(chainCurrent({ cell: 1, res: 2, red: true, blue: true })).toBe(18.2);
    const all = combos(2, 6, 2, 2).map(([cell, res, red, blue]) => ({ cell, res, red: red === 1, blue: blue === 1 }));
    expect(all.filter((c) => checkLeds(c).ok).map((c) => [c.cell, c.res])).toEqual([[1, 2], [1, 3], [1, 4]]);
    expect(runLeds({ cell: 0, res: 2, red: true, blue: true })).toBe("poca-tension");
    expect(runLeds({ cell: 1, res: 0, red: true, blue: true })).toBe("fundido");
    expect(runLeds({ cell: 1, res: 5, red: true, blue: true })).toBe("tenue");
    expect(checkLeds({ cell: 1, res: 3, red: true, blue: false }).message).toMatch(/LED azul está al revés/);
  });

  it("transistor: patilla, corriente máxima, saturación y pico", () => {
    expect([baseMa({ tr: 1, rb: 4, diode: true }), motorMa({ tr: 1, rb: 4, diode: true })]).toEqual([0.43, 43]);
    const all = combos(2, 5, 2).map(([tr, rb, d]) => ({ tr, rb, diode: d === 1 }));
    expect(all.filter((d) => checkDriver(d).ok)).toEqual([{ tr: 1, rb: 1, diode: true }, { tr: 1, rb: 2, diode: true }]);
    expect(runDriver({ tr: 1, rb: 0, diode: true })).toBe("patilla");
    expect(runDriver({ tr: 0, rb: 2, diode: true })).toBe("quemado");
    expect(runDriver({ tr: 1, rb: 3, diode: true })).toBe("flojo");
    expect(runDriver({ tr: 1, rb: 2, diode: false })).toBe("pico");
  });

  it("divisor: reparto, sentido y sensibilidad", () => {
    expect([divide(5, 10, 10), divide(5, 10, 30)]).toEqual([2.5, 3.75]);
    const valid = combos(2, 5).filter(([top, fixed]) => checkDivider({ top: top === 1, fixed }).ok);
    expect(valid).toEqual([[1, 1], [1, 2], [1, 3]]);
    expect(swing({ top: false, fixed: 2 })).toBeLessThan(0);
    expect(checkDivider({ top: true, fixed: 0 }).message).toMatch(/demasiado pequeña/);
    expect(checkDivider({ top: true, fixed: 4 }).message).toMatch(/demasiado grande/);
  });

  it("temporizador: polaridad y constante de tiempo", () => {
    expect([tau({ r: 0, c: 1, flip: false }), OFF_V]).toEqual([1, 1.84]);
    const valid = combos(4, 4).filter(([r, c]) => checkTimer({ r, c, flip: false }).ok);
    expect(valid).toEqual([[1, 3], [2, 2], [3, 1]]);
    expect(checkTimer({ r: 2, c: 2, flip: true }).message).toMatch(/al revés/);
    expect(checkTimer({ r: 3, c: 3, flip: false }).message).toMatch(/gasta de más/);
  });

  it("placa de pruebas: sigue las uniones reales de la placa", () => {
    expect([nodeOf("a3"), nodeOf("e3"), nodeOf("f3"), nodeOf("+9")]).toEqual(["arriba3", "arriba3", "abajo3", "+"]);
    const p = (d: Partial<Parts>): Parts => ({ ...EMPTY_PARTS, ...d });
    const good = p({ res: ["+4", "a4"], led: ["c4", "c7"], w1: ["a7", "-7"] });
    expect(simulate(good)).toBe("bien");
    // Otras soluciones: la resistencia detrás del LED, sin cables, y cruzando el canal.
    expect(simulate(p({ led: ["+2", "a2"], res: ["b2", "-3"] }))).toBe("bien");
    expect(simulate(p({ res: ["+4", "a4"], led: ["e4", "f4"], w1: ["j4", "-9"] }))).toBe("bien");
    expect(simulate(p({ w1: ["+1", "-1"] }))).toBe("corto");
    expect(simulate(p({ w1: ["+1", "a1"], w2: ["b1", "-1"] }))).toBe("corto");
    expect(simulate(p({ res: ["+4", "a4"] }))).toBe("sin-led");
    expect(simulate({ ...good, led: ["c4", "d4"] })).toBe("puenteado");
    expect(simulate({ ...good, led: ["c7", "c4"] })).toBe("invertido");
    expect(simulate(p({ w1: ["+4", "a4"], led: ["c4", "c7"], w2: ["a7", "-7"] }))).toBe("fundido");
    expect(simulate(p({ res: ["+1", "-1"], led: ["+4", "-4"] }))).toBe("fundido");
    expect(simulate(p({ res: ["+1", "-1"], led: ["+4", "a4"] }))).toBe("abierto");
    const gap = { ...good, led: ["f4", "f7"] as const };
    expect(simulate(gap)).toBe("abierto");
    expect(looseLegs(gap)).toEqual(["a4", "f4", "f7", "a7"]);
    expect(checkBoard(gap).message).toMatch(/agujero a4 no toca nada/);
  });

  it("placa de pruebas: colocar, mover y no compartir agujero", () => {
    const start = { parts: EMPTY_PARTS, sel: "res" as const, pending: null };
    const one = pressHole(start, "+4");
    expect(one.pending).toBe("+4");
    expect(pressHole(one, "+4").pending).toBeNull();
    const two = pressHole(one, "a4");
    expect(two).toMatchObject({ sel: "led", pending: null });
    expect(two.parts.res).toEqual(["+4", "a4"]);
    expect(pressHole(two, "a4")).toBe(two);
  });

  it("ventilador: umbral y sentido", () => {
    expect(startTemp({ r1: 0, r2: 1, sensorPlus: true })).toBe(30);
    const valid = combos(5, 5).filter(([r1, r2]) => checkFan({ r1, r2, sensorPlus: true }).ok);
    expect(valid).toEqual([[0, 1], [1, 2], [2, 3], [3, 4]]);
    expect(checkFan({ r1: 0, r2: 1, sensorPlus: false }).message).toMatch(/cambia las entradas/);
    expect(checkFan({ r1: 4, r2: 0, sensorPlus: true }).message).toMatch(/no se para/);
    expect(checkFan({ r1: 0, r2: 4, sensorPlus: true }).message).toMatch(/no arranca nunca/);
    expect(checkFan({ r1: 0, r2: 0, sensorPlus: true }).message).toMatch(/demasiado pronto/);
  });

  it("luz automática: cuatro momentos y corriente del LED", () => {
    expect(lights({ ldrDown: true, pot: 2, res: 1 })).toEqual([false, false, true, true]);
    expect(lights({ ldrDown: false, pot: 2, res: 1 })).toEqual([true, true, true, false]);
    expect(ledLimit({ ldrDown: true, pot: 2, res: 1 })).toBe(9.1);
    const valid = combos(2, 5, 4).filter(([d, pot, res]) => checkLight({ ldrDown: d === 1, pot, res }).ok);
    expect(valid).toEqual([[1, 2, 1], [1, 2, 2], [1, 3, 1], [1, 3, 2]]);
    expect(checkLight({ ldrDown: true, pot: 1, res: 1 }).message).toMatch(/Basta una nube/);
    expect(checkLight({ ldrDown: true, pot: 4, res: 1 }).message).toMatch(/sigue apagada/);
    expect(checkLight({ ldrDown: true, pot: 2, res: 0 }).message).toMatch(/se funde/);
  });

  it("las soluciones de ejemplo pasan el corrector", () => {
    const at = (id: string) => (solutions as unknown as Record<string, never>)[id] as never;
    expect(checkLine(at("tec3-20")).ok).toBe(true);
    expect(checkBands((at("tec3-21") as { bands: never }).bands).ok).toBe(true);
    expect(checkLeds(at("tec3-22")).ok).toBe(true);
    expect(checkDriver(at("tec3-23")).ok).toBe(true);
    expect(checkDivider(at("tec3-24")).ok).toBe(true);
    expect(checkTimer(at("tec3-25")).ok).toBe(true);
    expect(checkBoard((at("tec3-26") as { parts: never }).parts).ok).toBe(true);
    expect(checkFan(at("tec3-27")).ok).toBe(true);
    expect(checkLight(at("tec3-28")).ok).toBe(true);
  });

  it("cada hoja se dibuja en todos sus pasos y su título coincide con la pestaña", () => {
    for (const [id, Lesson, pages] of LESSONS) {
      for (let page = 0; page < pages; page += 1) {
        openAt(id, page);
        const { container } = render(<Lesson />);
        const heading = screen.getByRole("heading", { level: 2 }).textContent ?? "";
        expect(screen.getByRole("button", { name: new RegExp(`^Hoja ${page + 1}: `) })).toHaveAccessibleName(`Hoja ${page + 1}: ${heading}`);
        for (let k = 0; k < 6; k += 1) {
          expect(container.querySelector(".nb-graph")?.innerHTML).not.toMatch(/NaN|undefined|Infinity/);
          const next = screen.queryByRole("button", { name: "Paso siguiente" });
          if (!next || next.hasAttribute("disabled")) break;
          fireEvent.click(next);
        }
        cleanup();
      }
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

  it("los retos se montan y prueban con el teclado", () => {
    const play = (id: string, Lesson: () => React.ReactNode, page: number, names: (string | RegExp)[]) => {
      openAt(id, page);
      render(<Lesson />);
      names.forEach(press);
      expect(check()).toBe("true");
      cleanup();
    };
    play("tec3-20", L20, 4, ["metal: Aluminio", "sección: 6 mm²"]);
    play("tec3-21", L21, 4, ["pintar verde", /^banda 2/, "pintar azul", /^banda 3/, "pintar rojo", /^banda 4/, "pintar oro"]);
    play("tec3-22", L22, 4, ["pila: 9 V", "resistencia: 470 Ω", /^girar LED azul/]);
    play("tec3-23", L23, 4, ["transistor: Mediano", "resistencia de base: 470 Ω", "poner un diodo en el motor"]);
    play("tec3-24", L24, 4, [/^arriba/, "resistencia fija: 22 kΩ"]);
    play("tec3-25", L25, 4, [/^girar condensador/, "resistencia: 220 kΩ"]);
    play("tec3-26", L26, 4, ["agujero b2", "agujero negativo 3", "agujero positivo 2", "agujero a2"]);
    play("tec3-27", L27, 3, [/^entradas/, "resistencia de arriba: 3,3 kΩ", "resistencia de abajo: 4,7 kΩ"]);
    play("tec3-28", L28, 3, [/^abajo/, "potenciómetro: 47 kΩ", "resistencia del LED: 680 Ω"]);
  });
});
