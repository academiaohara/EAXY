import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import L07, { checkRod } from "@/components/lesson/notebook/tec4/L07Traccion";
import L08, { checkTest } from "@/components/lesson/notebook/tec4/L08Dureza";
import L09, { checkSteel } from "@/components/lesson/notebook/tec4/L09Aceros";
import L10, { checkFit } from "@/components/lesson/notebook/tec4/L10Ajustes";
import L11, { badOf, checkLathe, cpk } from "@/components/lesson/notebook/tec4/L11Calidad";
import L12, { checkPrint } from "@/components/lesson/notebook/tec4/L12Impresion";
import L13, { checkKettle, perYear } from "@/components/lesson/notebook/tec4/L13CicloVida";
import { LESSON_NOTEBOOKS, notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import solutions from "@/components/lesson/notebook/solutions.json";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);
const openAt = (id: string, page: number) => localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

/** [id, lección, número de hojas, slug]. */
const LESSONS = [
  ["tec4-07", L07, 4, "ensayo-traccion-hooke-4eso"],
  ["tec4-08", L08, 4, "dureza-resiliencia-4eso"],
  ["tec4-09", L09, 4, "aceros-tratamientos-termicos-4eso"],
  ["tec4-10", L10, 4, "tolerancias-ajustes-4eso"],
  ["tec4-11", L11, 4, "control-calidad-estadistico-4eso"],
  ["tec4-12", L12, 4, "diseno-impresion-3d-prototipado-4eso"],
  ["tec4-13", L13, 4, "ciclo-vida-seguridad-materiales-4eso"],
] as const;

const press = (name: RegExp | string) => fireEvent.keyDown(screen.getByRole("button", { name }), { key: "Enter" });
const check = () => {
  fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
  return screen.getByRole("status").getAttribute("data-correct");
};
/** Todas las combinaciones de índices con esos tamaños. */
const combos = (...sizes: number[]): number[][] => sizes.reduce<number[][]>((acc, size) => acc.flatMap((c) => Array.from({ length: size }, (_, k) => [...c, k])), [[]]);

const rod = ([mat, dia]: number[]) => ({ mat, dia });
const sample = ([s, load, hammer]: number[]) => ({ sample: s, load, hammer });
const steel = ([carbon, heat, cool, temper]: number[]) => ({ carbon, heat, cool, temper });
const fit = ([shaft, bearing, wheel]: number[]) => ({ shaft, bearing, wheel });
const lathe = ([stop, a, b, c]: number[]) => ({ stop, fixes: [a === 1, b === 1, c === 1] });
const print = ([bevel, support, wall, gap, layer]: number[]) => ({ bevel: bevel === 1, support: support === 1, wall, gap, layer });
const kettle = ([recycled, ship, double, level, screws]: number[]) => ({ recycled, ship, double, level, screws });

describe("Tecnología 4.º ESO; 02 Materiales y fabricación", () => {
  it("las siete lecciones del tema abren su libreta y están registradas", () => {
    for (const [id, , , slug] of LESSONS) {
      expect(notebookTopicForLesson(slug)).toBe(id);
      expect(LESSON_NOTEBOOKS).toContain(id);
    }
  });

  it("varilla: rotura, límite elástico, seguridad, estirón y masa", () => {
    expect(combos(4, 4).filter((x) => checkRod(rod(x)).ok).map((x) => x.join(""))).toEqual(["12", "21"]);
    expect(checkRod(rod([3, 0])).message).toMatch(/se rompe/);
    expect(checkRod(rod([3, 2])).message).toMatch(/estirada para siempre|coeficiente/);
    expect(checkRod(rod([0, 0])).message).toMatch(/coeficiente de 1,8/);
    expect(checkRod(rod([1, 1])).message).toMatch(/se estira 2,3 mm/);
    expect(checkRod(rod([0, 1])).message).toMatch(/pesa 789 g/);
  });

  it("cincel: ensayos fiables, dureza y tenacidad", () => {
    expect(combos(5, 3, 2).filter((x) => checkTest(sample(x)).ok).map((x) => x.join(""))).toEqual(["211", "221", "411", "421"]);
    expect(checkTest(sample([0, 0, 1])).message).toMatch(/demasiado pequeña/);
    expect(checkTest(sample([2, 2, 0])).message).toMatch(/sin romper la probeta/);
    expect(checkTest(sample([0, 2, 1])).message).toMatch(/el filo se aplasta/);
    expect(checkTest(sample([1, 2, 1])).message).toMatch(/saltaría/);
    expect(checkTest(sample([3, 2, 1])).message).toMatch(/ni es bastante dura/);
  });

  it("hacha: carbono, temple y revenido", () => {
    expect(combos(4, 2, 3, 4).filter((x) => checkSteel(steel(x)).ok).map((x) => x.join(""))).toEqual(["1101", "1102", "2102"]);
    expect(checkSteel(steel([1, 0, 0, 1])).message).toMatch(/no llega a transformarse/);
    expect(checkSteel(steel([1, 1, 2, 0])).message).toMatch(/dentro del horno/);
    expect(checkSteel(steel([0, 1, 0, 0])).message).toMatch(/apenas endurece/);
    expect(checkSteel(steel([1, 1, 0, 0])).message).toMatch(/Le falta un revenido/);
    expect(checkSteel(steel([1, 1, 0, 3])).message).toMatch(/quitado demasiada dureza/);
    expect(checkSteel(steel([3, 1, 0, 1])).message).toMatch(/fundición/);
  });

  it("ajustes: el mismo eje gira en el cojinete y aprieta en la rueda", () => {
    expect(combos(3, 4, 3).filter((x) => checkFit(fit(x)).ok).map((x) => x.join(""))).toEqual(["122", "231"]);
    expect(checkFit(fit([0, 0, 0])).message).toMatch(/baila y vibra/);
    expect(checkFit(fit([2, 1, 1])).message).toMatch(/no gira/);
    expect(checkFit(fit([0, 1, 1])).message).toMatch(/la rueda patina/);
    expect(checkFit(fit([0, 1, 2])).message).toMatch(/19 µm de juego/);
    expect(checkFit(fit([2, 3, 2])).message).toMatch(/la rueda se raja/);
  });

  it("torno: media, dispersión y gasto", () => {
    expect(combos(4, 2, 2, 2).filter((x) => checkLathe(lathe(x)).ok).map((x) => x.join(""))).toEqual(["1101", "1110"]);
    expect(cpk(lathe([1, 1, 0, 1]))).toBeCloseTo(1.43, 2);
    expect(badOf({ stop: 2, fixes: [false, false, false] })).toBeGreaterThan(20);
    expect(checkLathe(lathe([0, 0, 0, 0])).message).toMatch(/piezas salen gruesas/);
    expect(checkLathe(lathe([2, 1, 0, 1])).message).toMatch(/piezas salen finas/);
    expect(checkLathe(lathe([2, 0, 1, 1])).message).toMatch(/campana es muy ancha/);
    expect(checkLathe(lathe([1, 1, 1, 1])).message).toMatch(/cuestan 300 €/);
  });

  it("percha: voladizo, pared, encaje y tiempo", () => {
    expect(combos(2, 2, 3, 3, 3).filter((x) => checkPrint(print(x)).ok).map((x) => x.join(""))).toEqual(["01112", "10111", "10112", "10212", "11112"]);
    expect(checkPrint(print([0, 0, 1, 1, 1])).message).toMatch(/se descuelga/);
    expect(checkPrint(print([1, 0, 0, 1, 1])).message).toMatch(/se rompe/);
    expect(checkPrint(print([1, 0, 1, 0, 1])).message).toMatch(/no entra/);
    expect(checkPrint(print([1, 0, 1, 2, 1])).message).toMatch(/baila/);
    expect(checkPrint(print([1, 0, 1, 1, 0])).message).toMatch(/tarda 120 min/);
  });

  it("hervidor: energía por año y precio", () => {
    expect(combos(2, 2, 2, 2, 2).filter((x) => checkKettle(kettle(x)).ok).map((x) => x.join(""))).toEqual(["11010", "11011", "11110"]);
    expect(perYear(kettle([1, 1, 0, 1, 1]))).toBeCloseTo(141.9, 1);
    expect(checkKettle(kettle([1, 1, 1, 0, 1])).message).toMatch(/hierva agua de más/);
    expect(checkKettle(kettle([1, 0, 0, 1, 1])).message).toMatch(/está en el transporte/);
    expect(checkKettle(kettle([1, 1, 1, 1, 1])).message).toMatch(/cuesta 52 €/);
  });

  it("las soluciones de ejemplo pasan el corrector", () => {
    const at = (id: string) => (solutions as unknown as Record<string, never>)[id] as never;
    expect(checkRod(at("tec4-07")).ok).toBe(true);
    expect(checkTest(at("tec4-08")).ok).toBe(true);
    expect(checkSteel(at("tec4-09")).ok).toBe(true);
    expect(checkFit(at("tec4-10")).ok).toBe(true);
    expect(checkLathe(at("tec4-11")).ok).toBe(true);
    expect(checkPrint(at("tec4-12")).ok).toBe(true);
    expect(checkKettle(at("tec4-13")).ok).toBe(true);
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
    ["tec4-07", L07, ["material: aluminio", "diámetro: 10 mm"]],
    ["tec4-08", L08, ["muestra: E", "carga: 1500 kp", "péndulo: 22 kg"]],
    ["tec4-09", L09, ["carbono: 0,45 %", "calentar: 850 °C", "enfriar: agua", "revenido: 200 °C"]],
    ["tec4-10", L10, ["eje: +22; +35", "cojinete: +40; +61", "rueda: 0; +21"]],
    ["tec4-11", L11, ["tope: −30", /^rodamientos nuevos/, /^temperatura estable/]],
    ["tec4-12", L12, ["brazo: con chaflán", "pared: 1,2 mm", "holgura: 0,3 mm"]],
    ["tec4-13", L13, ["aluminio: reciclado", "transporte: barco", "nivel: visible"]],
  ] as const)("%s: el reto se monta y prueba con el teclado", (id, Lesson, names) => {
    openAt(id, 3);
    render(<Lesson />);
    names.forEach((name) => press(name));
    expect(check()).toBe("true");
  });
});
