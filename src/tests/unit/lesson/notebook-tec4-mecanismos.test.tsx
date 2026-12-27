import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import L14, { checkTrain, omegaOf } from "@/components/lesson/notebook/tec4/L14Transmision";
import L15, { checkGearbox } from "@/components/lesson/notebook/tec4/L15Reductora";
import L16, { checkSaw, cutOf } from "@/components/lesson/notebook/tec4/L16Biela";
import L17, { checkSlide, speedOf } from "@/components/lesson/notebook/tec4/L17Rozamiento";
import L18, { checkDrum } from "@/components/lesson/notebook/tec4/L18Ejes";
import L19, { barsOf, checkWiper } from "@/components/lesson/notebook/tec4/L19Simulacion";
import L20, { checkBelt, powerOf } from "@/components/lesson/notebook/tec4/L20Cinta";
import { simulate } from "@/components/lesson/notebook/tec4/mecanismos";
import { LESSON_NOTEBOOKS, notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import solutions from "@/components/lesson/notebook/solutions.json";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);
const openAt = (id: string, page: number) => localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

/** [id, lección, número de hojas, slug]. */
const LESSONS = [
  ["tec4-14", L14, 4, "relacion-transmision-velocidad-angular-4eso"],
  ["tec4-15", L15, 4, "par-potencia-reductoras-4eso"],
  ["tec4-16", L16, 4, "biela-manivela-cremallera-4eso"],
  ["tec4-17", L17, 4, "rozamiento-perdidas-lubricacion-4eso"],
  ["tec4-18", L18, 4, "elementos-soporte-acoplamiento-4eso"],
  ["tec4-19", L19, 4, "diseno-simulacion-mecanismos-4eso"],
  ["tec4-20", L20, 4, "aplicacion-cinta-transportadora-4eso"],
] as const;

const press = (name: RegExp | string) => fireEvent.keyDown(screen.getByRole("button", { name }), { key: "Enter" });
const check = () => {
  fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
  return screen.getByRole("status").getAttribute("data-correct");
};
/** Todas las combinaciones de índices con esos tamaños. */
const combos = (...sizes: number[]): number[][] => sizes.reduce<number[][]>((acc, size) => acc.flatMap((c) => Array.from({ length: size }, (_, k) => [...c, k])), [[]]);

const train = ([drive, idle, count, driven]: number[]) => ({ drive, idle, count, driven });
const box = ([motor, ...stages]: number[]) => ({ motor, stages });
const saw = ([crank, rod, speed]: number[]) => ({ crank, rod, speed });
const slide = ([slope, floor, mass]: number[]) => ({ slope, floor, mass });
const drum = ([link, support, brake, key]: number[]) => ({ link, support, brake, key });
const wiper = ([crank, rod, lever]: number[]) => ({ crank, rod, lever });
const belt = ([motor, ratio, d, guard, stop]: number[]) => ({ motor, ratio, drum: d, guard, stop });

describe("Tecnología 4.º ESO; 03 Sistemas mecánicos", () => {
  it("las siete lecciones del tema abren su libreta y están registradas", () => {
    for (const [id, , , slug] of LESSONS) {
      expect(notebookTopicForLesson(slug)).toBe(id);
      expect(LESSON_NOTEBOOKS).toContain(id);
    }
  });

  it("plato giratorio: engranan, velocidad y sentido", () => {
    expect(combos(4, 3, 2, 4).filter((x) => checkTrain(train(x)).ok).map((x) => x.join(""))).toEqual(["0200", "1101", "2003"]);
    expect(omegaOf(train([0, 2, 0, 0]))).toBeCloseTo(3.14, 2);
    expect(checkTrain(train([3, 0, 0, 0])).message).toMatch(/20\smm de hueco/);
    expect(checkTrain(train([3, 2, 1, 3])).message).toMatch(/Se pisan/);
    expect(checkTrain(train([3, 0, 0, 2])).message).toMatch(/demasiado rápido/);
    expect(checkTrain(train([1, 0, 1, 1])).message).toMatch(/gira al revés/);
  });

  it("toldo: par, velocidad y precio", () => {
    const valid = combos(3, 4, 4, 4).filter((x) => checkGearbox(box(x)).ok);
    expect([...new Set(valid.map(([m, ...s]) => m + s.sort().join("")))].sort()).toEqual(["0133", "0223", "1113", "1122"]);
    expect(valid).toHaveLength(12);
    expect(checkGearbox(box([0, 0, 0, 0])).message).toMatch(/Hay que reducir más/);
    expect(checkGearbox(box([0, 3, 3, 3])).message).toMatch(/tarda demasiado/);
    expect(checkGearbox(box([2, 1, 1, 3])).message).toMatch(/cuesta 64\s€/);
  });

  it("sierra: vuelta, empuje, hueco, carrera y velocidad", () => {
    expect(combos(4, 4, 4).filter((x) => checkSaw(saw(x)).ok).map((x) => x.join(""))).toEqual(["112", "122", "221", "320", "321"]);
    expect(cutOf(saw([2, 2, 1]))).toBeCloseTo(0.32, 5);
    expect(checkSaw(saw([3, 0, 0])).message).toMatch(/se bloquea/);
    expect(checkSaw(saw([3, 1, 0])).message).toMatch(/se atasca/);
    expect(checkSaw(saw([0, 3, 0])).message).toMatch(/choca con la carcasa/);
    expect(checkSaw(saw([0, 2, 2])).message).toMatch(/a medias/);
    expect(checkSaw(saw([2, 2, 3])).message).toMatch(/pierde el filo/);
    expect(checkSaw(saw([1, 2, 0])).message).toMatch(/apenas corta/);
  });

  it("tobogán: resbala, baja un piso y no corre; la masa no influye", () => {
    expect(combos(4, 4, 2).filter((x) => checkSlide(slide(x)).ok).map((x) => x.join(""))).toEqual(["210", "211", "300", "301"]);
    expect(speedOf(slide([2, 1, 0]))).toBeCloseTo(speedOf(slide([2, 1, 1])), 9);
    expect(checkSlide(slide([0, 1, 0])).message).toMatch(/se queda arriba/);
    expect(checkSlide(slide([0, 3, 0])).message).toMatch(/no llega al piso/);
    expect(checkSlide(slide([3, 3, 0])).message).toMatch(/se golpea/);
  });

  it("tambor: chaveta, cojinete, embrague y freno", () => {
    expect(combos(3, 3, 3, 2).filter((x) => checkDrum(drum(x)).ok).map((x) => x.join(""))).toEqual(["2111", "2121", "2211", "2221"]);
    expect(checkDrum(drum([2, 2, 2, 0])).message).toMatch(/chaveta/);
    expect(checkDrum(drum([2, 0, 2, 1])).message).toMatch(/90\sW/);
    expect(checkDrum(drum([1, 2, 2, 1])).message).toMatch(/unión elástica/);
    expect(checkDrum(drum([2, 2, 0, 1])).message).toMatch(/tarda 4\ss/);
  });

  it("limpiaparabrisas: giro completo, empuje y barrido", () => {
    expect(combos(3, 3, 3).filter((x) => checkWiper(wiper(x)).ok).map((x) => x.join(""))).toEqual(["111", "121", "212"]);
    const s = simulate(barsOf(wiper([1, 1, 1])));
    expect(s.sweep).toBeCloseTo(74, 0);
    expect(s.push).toBeCloseTo(46, 0);
    expect(checkWiper(wiper([2, 0, 0])).message).toMatch(/no puede dar la vuelta/);
    expect(checkWiper(wiper([1, 2, 0])).message).toMatch(/se atasca/);
    expect(checkWiper(wiper([0, 1, 1])).message).toMatch(/solo barre 47°/);
  });

  it("cinta: velocidad, potencia, seguridad y precio", () => {
    expect(combos(3, 3, 3, 2, 2).filter((x) => checkBelt(belt(x)).ok).map((x) => x.join(""))).toEqual(["10011", "11111", "12211"]);
    expect(powerOf(belt([1, 1, 1, 1, 1]))).toBeCloseTo(97.7, 1);
    expect(checkBelt(belt([1, 0, 1, 1, 1])).message).toMatch(/se caerían/);
    expect(checkBelt(belt([1, 2, 0, 1, 1])).message).toMatch(/se amontonarían/);
    expect(checkBelt(belt([0, 1, 1, 1, 1])).message).toMatch(/se para/);
    expect(checkBelt(belt([1, 1, 1, 0, 1])).message).toMatch(/resguardo/);
    expect(checkBelt(belt([1, 1, 1, 1, 0])).message).toMatch(/un solo botón/);
    expect(checkBelt(belt([2, 1, 1, 1, 1])).message).toMatch(/cuesta 280\s€/);
  });

  it("las soluciones de ejemplo pasan el corrector", () => {
    const at = (id: string) => (solutions as unknown as Record<string, never>)[id] as never;
    expect(checkTrain(at("tec4-14")).ok).toBe(true);
    expect(checkGearbox(at("tec4-15")).ok).toBe(true);
    expect(checkSaw(at("tec4-16")).ok).toBe(true);
    expect(checkSlide(at("tec4-17")).ok).toBe(true);
    expect(checkDrum(at("tec4-18")).ok).toBe(true);
    expect(checkWiper(at("tec4-19")).ok).toBe(true);
    expect(checkBelt(at("tec4-20")).ok).toBe(true);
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
    ["tec4-14", L14, ["motor: 10", "rueda loca: 25"]],
    ["tec4-15", L15, ["motor: 0,2; 1500", "1.ª etapa: i = 4", "2.ª etapa: i = 4", "3.ª etapa: i = 8"]],
    ["tec4-16", L16, ["manivela: 50 mm", "biela: 150 mm"]],
    ["tec4-17", L17, ["inclinación: 40°", "superficie: goma"]],
    ["tec4-18", L18, ["unión: embrague", "cojinete: engrasado", "freno: 30 N·m", "chaveta: con chaveta"]],
    ["tec4-19", L19, ["manivela: 40 mm", "biela: 90 mm", "palanca: 70 mm"]],
    ["tec4-20", L20, ["motor: 120 W", "tambor: 60 mm", "resguardos: en los tambores", "parada: cable a lo largo"]],
  ] as const)("%s: el reto se monta y prueba con el teclado", (id, Lesson, names) => {
    openAt(id, 3);
    render(<Lesson />);
    names.forEach((name) => press(name));
    expect(check()).toBe("true");
  });
});
