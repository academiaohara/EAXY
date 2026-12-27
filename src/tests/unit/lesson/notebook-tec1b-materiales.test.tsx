import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import L09, { bins, checkLine } from "@/components/lesson/notebook/tec1b/L09Familias";
import L10, { checkAlloy as checkLattice, freePlanes } from "@/components/lesson/notebook/tec1b/L10Estructura";
import L11, { checkFit, sizes } from "@/components/lesson/notebook/tec1b/L11Propiedades";
import L12, { checkMark, echoes } from "@/components/lesson/notebook/tec1b/L12Ensayos";
import L13, { checkChoice } from "@/components/lesson/notebook/tec1b/L13Seleccion";
import L14, { checkAlloy, freeChrome } from "@/components/lesson/notebook/tec1b/L14Metales";
import L15, { checkRubber, stretch } from "@/components/lesson/notebook/tec1b/L15Polimeros";
import L16, { checkLaminate, stiffness } from "@/components/lesson/notebook/tec1b/L16Compuestos";
import L17, { checkTooth, tooth } from "@/components/lesson/notebook/tec1b/L17Tratamientos";
import L18, { bestOf, checkPlan, costOf } from "@/components/lesson/notebook/tec1b/L18Procesos";
import L19, { checkStack, costOf as stackCost, sumOf } from "@/components/lesson/notebook/tec1b/L19Tolerancias";
import L20, { checkNoise, noise, spent, total } from "@/components/lesson/notebook/tec1b/L20Seguridad";
import { LESSON_NOTEBOOKS, notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import solutions from "@/components/lesson/notebook/solutions.json";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);
const openAt = (id: string, page: number) => localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

/** [id, lección, número de hojas, slug, teclas que resuelven el reto]. */
const LESSONS: [string, () => React.ReactNode, number, string, (string | RegExp)[]][] = [
  ["tec1b-09", L09, 4, "clasificacion-materiales-tecnicos", ["puesto 1: imán", "puesto 2: inducción", "puesto 3: baño de agua"]],
  ["tec1b-10", L10, 4, "estructura-composicion-materiales", [/^fila 2, átomo 3/, /^fila 4, átomo 3/, /^fila 6, átomo 3/]],
  ["tec1b-11", L11, 4, "propiedades-fisicas-mecanicas", ["rueda: 140 °C", "eje: −78 °C"]],
  ["tec1b-12", L12, 4, "ensayos-caracterizacion", ["posición 6", "profundidad: 24 mm"]],
  ["tec1b-13", L13, 4, "seleccion-materiales-criterios", ["criba: aísla la electricidad", "criba: E de 15 GPa o más", "material: fibra de vidrio"]],
  ["tec1b-14", L14, 5, "metales-y-aleaciones", ["carbono: 0,5 %", "cromo: 16 %"]],
  ["tec1b-15", L15, 4, "polimeros-plasticos-tecnicos", [1, 2, 3].flatMap((g) => [`puente 1 entre las cadenas ${g} y ${g + 1}`, `puente 4 entre las cadenas ${g} y ${g + 1}`])],
  ["tec1b-16", L16, 4, "ceramicos-petreos-compuestos", [/^capa 2:/, /^capa 5:/]],
  ["tec1b-17", L17, 4, "tratamientos-propiedades", ["acero: 0,15 %", "temperatura: 900 °C", "tiempo: 4 h", "enfriar: en aceite"]],
  ["tec1b-18", L18, 4, "procesos-fabricacion-industrial", ["pedido 1: CNC", "pedido 2: arena", "pedido 2: repasar", "pedido 3: inyección"]],
  ["tec1b-19", L19, 4, "fabricacion-digital-calidad", ["pieza A: ±0,05", "pieza B: ±0,1", "pieza C: ±0,05"]],
  ["tec1b-20", L20, 4, "seguridad-residuos-industria", ["medida: cabina en la prensa", "medida: compresor fuera"]],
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

describe("Tecnología e Ingeniería I; 02 Materiales y fabricación", () => {
  it("las doce lecciones del tema abren su libreta y están registradas", () => {
    for (const [id, , , slug] of LESSONS) {
      expect(notebookTopicForLesson(slug)).toBe(id);
      expect(LESSON_NOTEBOOKS).toContain(id);
    }
  });

  it("reciclaje: el acero sale antes de la inducción", () => {
    const valid = combos(4, 4, 4).filter((x) => checkLine(x).ok);
    expect(valid.map(key)).toEqual(["012", "013", "021", "023", "201", "203", "230"]);
    for (const x of valid) {
      expect(bins(x).every((b) => b.length === 1)).toBe(true);
      if (x.includes(1)) expect(x.indexOf(0)).toBeLessThan(x.indexOf(1));
    }
    expect(checkLine([1, 0, 2]).message).toMatch(/se queda pegado/);
    expect(checkLine([0, 3, 2]).message).toMatch(/puesto 2 caen juntos aluminio y polietileno/);
    expect(checkLine([0, -1, 2]).message).toMatch(/puesto 2 está vacío/);
  });

  it("aleación: tres átomos frenan los cinco planos", () => {
    expect(freePlanes([])).toHaveLength(5);
    const rows = combos(6, 6, 6).filter(([a, b, c]) => a < b && b < c && checkLattice([a * 5, b * 5 + 1, c * 5 + 2]).ok);
    expect(rows.map(key)).toEqual(["024", "124", "134", "135"]);
    expect(combos(6, 6).some(([a, b]) => checkLattice([a * 5, b * 5 + 1]).ok)).toBe(false);
    expect(checkLattice([0, 5, 10]).message).toMatch(/2 planos libres/);
    expect(checkLattice([0, 5, 15, 25]).message).toMatch(/máximo es 3/);
  });

  it("calado: calentar la rueda y enfriar el eje", () => {
    const f = ([gear, shaft]: number[]) => ({ gear, shaft });
    expect(combos(4, 3).filter((x) => checkFit(f(x)).ok).map(key)).toEqual(["22"]);
    expect(sizes(f([0, 0])).gap).toBeCloseTo(-0.06);
    expect(sizes(f([2, 2])).gap).toBeCloseTo(0.0709, 3);
    expect(checkFit(f([2, 1])).message).toMatch(/0,036 mm/);
    expect(checkFit(f([3, 0])).message).toMatch(/200 °C/);
    expect(checkFit(f([2, 0])).message).toMatch(/0,012|holgura/);
  });

  it("ultrasonidos: la mitad del recorrido", () => {
    const m = ([pos, depth]: number[]) => ({ pos, depth });
    expect(combos(8, 4).filter((x) => checkMark(m(x)).ok).map(key)).toEqual(["51"]);
    expect(echoes(5)).toEqual([8, 20]);
    expect(echoes(0)).toEqual([20]);
    expect(checkMark(m([5, 3])).message).toMatch(/ida y la vuelta/);
  });

  it("selección: dos restricciones y un objetivo", () => {
    const valid = bools(3).flatMap((filters) => [-1, 0, 1, 2, 3, 4, 5, 6].map((pick) => ({ filters, pick }))).filter((c) => checkChoice(c).ok);
    expect(valid).toEqual([{ filters: [true, true, false], pick: 4 }]);
    expect(checkChoice({ filters: [true, true, false], pick: 3 }).message).toMatch(/40 €\/kg/);
    expect(checkChoice({ filters: [true, true, false], pick: 2 }).message).toMatch(/descartado fibra de carbono/);
    expect(checkChoice({ filters: [true, true, true], pick: 4 }).message).toMatch(/objetivo/);
  });

  it("cuchillo: carbono para el filo y cromo libre", () => {
    const a = ([c, cr, ni]: number[]) => ({ c, cr, ni });
    expect(combos(4, 4, 2).filter((x) => checkAlloy(a(x)).ok).map(key)).toEqual(["230"]);
    expect(freeChrome(a([2, 3, 0]))).toBeCloseTo(11);
    expect(checkAlloy(a([3, 3, 0])).message).toMatch(/6 puntos.*retirado el resto/);
    expect(checkAlloy(a([2, 3, 1])).message).toMatch(/fregadero/);
    expect(checkAlloy(a([1, 3, 0])).message).toMatch(/45 HRC/);
  });

  it("goma: dos puentes en cada hueco", () => {
    expect(checkRubber([0, 3, 6, 9, 10, 13]).ok).toBe(true);
    expect(bools(15).map((x) => x.flatMap((v, k) => (v ? [k] : []))).filter((l) => checkRubber(l).ok).every((l) => l.length === 6)).toBe(true);
    expect(stretch([0, 3, 6, 9, 10, 13])).toBe(300);
    expect(checkRubber([0, 3, 10, 13]).message).toMatch(/cadenas 2 y 3 no están unidas/);
    expect(checkRubber([0, 3, 6, 10, 13]).message).toMatch(/Un solo puente entre las cadenas 2 y 3/);
    expect(checkRubber([0, 1, 3, 6, 9, 10, 13]).message).toMatch(/257 %/);
  });

  it("laminado: dos capas cruzadas en espejo", () => {
    expect(bools(6).filter((x) => checkLaminate(x).ok).map(key)).toEqual(["001100", "010010", "100001"]);
    expect(stiffness([false, true, false, false, true, false]).long).toBeCloseTo(79.6, 1);
    expect(stiffness([false, true, false, false, true, false]).wide).toBeCloseTo(42.8, 1);
    expect(checkLaminate([true, true, false, false, false, false]).message).toMatch(/alabeada/);
    expect(checkLaminate([true, false, true, true, false, false]).message).toMatch(/demasiadas capas/);
  });

  it("cementación: capa de 1 mm y núcleo tenaz", () => {
    const c = ([steel, temp, hours, cool]: number[]) => ({ steel, temp, hours, cool });
    expect(combos(2, 3, 3, 2).filter((x) => checkTooth(c(x)).ok).map(key)).toEqual(["0111"]);
    expect(tooth(c([0, 1, 2, 1])).depth).toBeCloseTo(1.5);
    expect(checkTooth(c([1, 1, 1, 1])).message).toMatch(/núcleo/);
    expect(checkTooth(c([0, 1, 1, 0])).message).toMatch(/Falta el temple/);
    expect(checkTooth(c([0, 2, 0, 1])).message).toMatch(/granos/);
  });

  it("pedidos: cada tirada tiene su proceso", () => {
    expect([0, 1, 2].map(bestOf)).toEqual([500, 9000, 27000]);
    const valid = combos(3, 3, 3).flatMap((proc) => bools(3).map((fine) => ({ proc, fine }))).filter((p) => checkPlan(p).ok);
    expect(valid).toEqual([{ proc: [0, 1, 2], fine: [false, true, false] }]);
    expect(costOf(1, 0, false)).toBe(16100);
    const no = [false, false, false];
    expect(checkPlan({ proc: [0, 1, 2], fine: no }).message).toMatch(/±0,05/);
    expect(checkPlan({ proc: [0, 1, 2], fine: [false, true, true] }).message).toMatch(/no hace falta/);
    expect(checkPlan({ proc: [2, 0, 2], fine: no }).message).toMatch(/1200 € de coste fijo/);
    expect(checkPlan({ proc: [0, -1, 2], fine: no }).message).toMatch(/400 piezas/);
  });

  it("cadena de cotas: margen para la pieza cara", () => {
    expect(combos(4, 4, 4).filter((x) => checkStack(x).ok).map(key)).toEqual(["212"]);
    expect([sumOf([2, 1, 2]), stackCost([2, 1, 2])]).toEqual([20, 12]);
    expect(checkStack([0, 0, 0]).message).toMatch(/60,6 mm/);
    expect(checkStack([2, 2, 2]).message).toMatch(/16 €/);
  });

  it("ruido: hay que actuar sobre las dos máquinas", () => {
    expect(total([90, 90])).toBeCloseTo(93, 1);
    expect(noise([false, false, false, false]).room).toBeGreaterThan(95);
    expect(bools(4).filter((on) => checkNoise(on).ok).map(key)).toEqual(["1100", "1101"]);
    expect(spent([true, true, true, false])).toBe(1300);
    expect(checkNoise([true, false, false, false]).message).toMatch(/90 dB.*manda el compresor/);
    expect(checkNoise([false, false, false, true]).message).toMatch(/no quitan el ruido/);
    expect(checkNoise([true, true, true, false]).message).toMatch(/1300 €/);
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
