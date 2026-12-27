import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import L51, { checkIsland, greenOf, runDay } from "@/components/lesson/notebook/tec3/L51Mix";
import L52, { checkRoof, electricity, heat } from "@/components/lesson/notebook/tec3/L52Solar";
import L53, { checkMill, powerOf } from "@/components/lesson/notebook/tec3/L53EolicaHidraulica";
import L54, { checkHouse, lit, SUN_SUMMER, SUN_WINTER } from "@/components/lesson/notebook/tec3/L54Bioclimatica";
import L55, { bill, checkPlan, peakAt } from "@/components/lesson/notebook/tec3/L55Hogar";
import L56, { checkTrip, grams, minutes } from "@/components/lesson/notebook/tec3/L56Transporte";
import L57, { after, checkProject } from "@/components/lesson/notebook/tec3/L57Mejora";
import { LESSON_NOTEBOOKS, notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import solutions from "@/components/lesson/notebook/solutions.json";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);
const openAt = (id: string, page: number) => localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

/** [id, lección, número de hojas, slug]. */
const LESSONS = [
  ["tec3-51", L51, 4, "energias-renovables-mix-3eso"],
  ["tec3-52", L52, 4, "energia-solar-fotovoltaica-3eso"],
  ["tec3-53", L53, 4, "eolica-hidraulica-3eso"],
  ["tec3-54", L54, 4, "arquitectura-bioclimatica-3eso"],
  ["tec3-55", L55, 4, "eficiencia-ahorro-hogar-3eso"],
  ["tec3-56", L56, 4, "transporte-sostenible-3eso"],
  ["tec3-57", L57, 4, "proyecto-mejora-entorno-3eso"],
] as const;

const press = (name: RegExp | string) => fireEvent.keyDown(screen.getByRole("button", { name }), { key: "Enter" });
const check = () => {
  fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
  return screen.getByRole("status").getAttribute("data-correct");
};
/** Todas las combinaciones de índices con esos tamaños. */
const combos = (...sizes: number[]): number[][] => sizes.reduce<number[][]>((acc, size) => acc.flatMap((c) => Array.from({ length: size }, (_, k) => [...c, k])), [[]]);

describe("Tecnología 3.º ESO; 08 Tecnología sostenible", () => {
  it("las siete lecciones del tema abren su libreta y están registradas", () => {
    for (const [id, , , slug] of LESSONS) {
      expect(notebookTopicForLesson(slug)).toBe(id);
      expect(LESSON_NOTEBOOKS).toContain(id);
    }
  });

  it("isla: apagones, parte renovable y presupuesto", () => {
    const isla = ([solar, wind, battery, diesel]: number[]) => ({ solar, wind, battery, diesel });
    const valid = combos(5, 5, 5, 2).filter((x) => checkIsland(isla(x)).ok).map((x) => x.join(""));
    expect(valid).toEqual(["1210", "2110", "2111", "2120", "3020", "3021", "3030"]);
    for (const h of runDay(isla([4, 0, 0, 0]))) expect(h.sun + h.wind + h.battery + h.diesel + h.missing).toBeGreaterThan(0);
    expect(checkIsland(isla([4, 0, 0, 0])).message).toMatch(/apagón a partir de las 0 h.*no hay sol/);
    expect(checkIsland(isla([4, 0, 1, 1])).message).toMatch(/solo el 86 % es renovable/);
    expect(checkIsland(isla([4, 4, 4, 0])).message).toMatch(/cuesta 40 millones y hay 15/);
    expect(greenOf(isla([2, 1, 1, 0]))).toBe(100);
  });

  it("tejado: sombra, cara norte, agua caliente y precio", () => {
    expect(electricity([1, 1, 0, 1, 1, 1, 1, 1, 0, 0, 0, 0])).toBeCloseTo(11.2);
    expect(electricity([1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0])).toBeCloseTo(1.28);
    expect(heat([0, 0, 2, 0, 0, 0, 0, 0, 0, 0, 0, 0])).toBeCloseTo(1.2);
    expect(checkRoof([1, 2, 0, 0, 1, 1, 1, 1, 0, 0, 0, 0]).ok).toBe(true);
    expect(checkRoof([0, 1, 0, 1, 1, 1, 1, 2, 0, 0, 0, 0]).ok).toBe(true);
    expect(checkRoof([1, 2, 1, 0, 1, 1, 1, 1, 0, 0, 0, 0]).message).toMatch(/frena a toda su fila/);
    expect(checkRoof([0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 0, 0]).message).toMatch(/cara norte/);
    expect(checkRoof([1, 0, 0, 0, 1, 1, 1, 1, 0, 0, 0, 0]).message).toMatch(/sale fría/);
    expect(checkRoof([1, 0, 2, 0, 1, 1, 1, 1, 0, 0, 0, 0]).message).toMatch(/no llega a calentarse/);
    expect(checkRoof([1, 2, 0, 1, 1, 1, 1, 1, 1, 0, 0, 0]).message).toMatch(/cuesta 3000 €/);
  });

  it("aerogenerador: potencia con el cubo del viento y entorno", () => {
    const m = ([place, blade, tower, storm]: number[]) => ({ place, blade, tower, storm });
    expect(combos(4, 3, 2, 2).filter((x) => checkMill(m(x)).ok).map((x) => x.join(""))).toEqual(["1110", "2100", "2110", "2210"]);
    expect(powerOf(m([2, 2, 1, 0])) / powerOf(m([2, 0, 1, 0]))).toBeCloseTo(9);
    expect(checkMill(m([2, 2, 0, 0])).message).toMatch(/tocan el suelo/);
    expect(checkMill(m([3, 1, 1, 0])).message).toMatch(/aves migratorias/);
    expect(checkMill(m([1, 2, 1, 0])).message).toMatch(/demasiado ruido/);
    expect(checkMill(m([2, 1, 1, 1])).message).toMatch(/palas se rompen/);
  });

  it("casa: el alero para el sol de verano y deja pasar el de invierno", () => {
    const h = ([window, eave, layer, vent]: number[]) => ({ window, eave, layer, vent });
    const valid = combos(2, 4, 3, 2).filter((x) => checkHouse(h(x)).ok);
    expect(valid.length).toBeGreaterThanOrEqual(4);
    expect(valid.every((x) => x[2] > 0 && x[3] === 1)).toBe(true);
    expect(lit(h([1, 1, 0, 0]), SUN_SUMMER)).toBe(0);
    expect(lit(h([1, 1, 0, 0]), SUN_WINTER)).toBeGreaterThan(0.8);
    expect(checkHouse(h([1, 1, 0, 1])).message).toMatch(/sin aislar/);
    expect(checkHouse(h([1, 3, 1, 1])).message).toMatch(/tapa buena parte del sol de invierno/);
    expect(checkHouse(h([1, 0, 2, 1])).message).toMatch(/le falta sombra/);
    expect(checkHouse(h([1, 1, 2, 0])).message).toMatch(/no se le deja salir/);
  });

  it("aparatos: potencia a la vez, horarios y factura", () => {
    const p = (x: number[]) => ({ at: x.slice(0, 4), power: x[4] });
    const valid = combos(5, 5, 5, 5, 2).filter((x) => checkPlan(p(x)).ok);
    expect(valid).toHaveLength(10);
    expect(valid.every((x) => x[0] === 2 && x[1] !== 0 && x[4] === 0)).toBe(true);
    expect(peakAt(p([3, 3, 3, 3, 0]), 3)).toBeCloseTo(6.8);
    expect(bill(p([2, 1, 0, 0, 0]))).toBeCloseTo(96.5);
    expect(checkPlan(p([3, 3, 3, 4, 0])).message).toMatch(/De 20 a 22 h salta el interruptor/);
    expect(checkPlan(p([0, 1, 4, 4, 0])).message).toMatch(/nadie come ni cena/);
    expect(checkPlan(p([2, 0, 4, 4, 0])).message).toMatch(/despierta a los vecinos/);
    expect(checkPlan(p([3, 1, 0, 0, 0])).message).toMatch(/hora más cara: horno/);
    expect(checkPlan(p([2, 1, 0, 0, 1])).message).toMatch(/potencia que no necesitas/);
  });

  it("viaje: tiempo, emisiones y dónde está el coche", () => {
    const all = combos(5, 5, 5).filter((x) => x[0] !== 3 && x[2] !== 3);
    expect(all.filter((x) => checkTrip(x).ok).map((x) => x.join(""))).toEqual(["031", "130", "131", "132"]);
    expect(grams([4, 4, 4])).toBe(2210);
    expect(minutes([1, 3, 0])).toBeCloseTo(35);
    expect(checkTrip([4, 4, 4]).message).toMatch(/Llegas a tiempo, pero emites 2210 g/);
    expect(checkTrip([1, 4, 0]).message).toMatch(/Se quedó en casa/);
    expect(checkTrip([4, 3, 4]).message).toMatch(/Se quedó en la estación/);
    expect(checkTrip([1, 1, 1]).message).toMatch(/Llegas tarde.*de la estación al centro/);
  });

  it("instituto: ahorro encadenado, presupuesto y meses comparables", () => {
    const p = (x: number[]) => ({ on: x.slice(0, 5).map((v) => v === 1), compare: x[5] });
    expect(combos(2, 2, 2, 2, 2, 2).filter((x) => checkProject(p(x)).ok).map((x) => x.join(""))).toEqual(["100111", "110011", "110101"]);
    expect(after(p([1, 1, 0, 0, 0, 1]))).toBe(3500 + 420);
    expect(checkProject(p([0, 0, 1, 0, 0, 1])).message).toMatch(/cuestan 2400 €/);
    expect(checkProject(p([1, 0, 0, 0, 0, 1])).message).toMatch(/se queda en el 18 %/);
    expect(checkProject(p([1, 1, 0, 1, 0, 0])).message).toMatch(/en octubre apenas hay calefacción/);
  });

  it("las soluciones de ejemplo pasan el corrector", () => {
    const at = (id: string) => (solutions as unknown as Record<string, never>)[id] as never;
    expect(checkIsland(at("tec3-51")).ok).toBe(true);
    expect(checkRoof((at("tec3-52") as { roof: number[] }).roof).ok).toBe(true);
    expect(checkMill(at("tec3-53")).ok).toBe(true);
    expect(checkHouse(at("tec3-54")).ok).toBe(true);
    expect(checkPlan(at("tec3-55")).ok).toBe(true);
    expect(checkTrip((at("tec3-56") as { trip: number[] }).trip).ok).toBe(true);
    expect(checkProject(at("tec3-57")).ok).toBe(true);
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

  it("los retos se montan y prueban con el teclado", () => {
    const play = (id: string, Lesson: () => React.ReactNode, page: number, names: (string | RegExp)[]) => {
      openAt(id, page);
      render(<Lesson />);
      names.forEach(press);
      expect(check()).toBe("true");
      cleanup();
    };
    play("tec3-51", L51, 3, ["1 parques eólicos", "1 baterías"]);
    play("tec3-52", L52, 3, [/^hueco 1 de la fila 1/, /^hueco 2 de la fila 1/, /^hueco 2 de la fila 1/, /^hueco 1 de la fila 2/, /^hueco 2 de la fila 2/, /^hueco 3 de la fila 2/, /^hueco 4 de la fila 2/]);
    play("tec3-53", L53, 3, ["colocar en: collado", "palas de 20 m", "en la tormenta: frenar"]);
    play("tec3-54", L54, 3, ["ventana de 1,5 m", "alero de 0,5 m", "aislante de 5 cm", "noches de verano: ventilar"]);
    play("tec3-55", L55, 3, [/^horno/, /^horno/, /^horno/, /^horno/, /^lavadora/, /^lavavajillas/, /^lavavajillas/, /^termo/]);
    play("tec3-56", L56, 3, ["de casa a la estación: bici", "de la estación al centro: tren", "del centro al instituto: a pie"]);
    play("tec3-57", L57, 3, [/^luces LED/, /^sensores/, /^regletas/, "comparar enero y enero"]);
  });
});
