import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import L60, { checkTown, town } from "@/components/lesson/notebook/tec1b/L60Sociedad";
import L61, { checkBank, fish } from "@/components/lesson/notebook/tec1b/L61Recursos";
import L62, { checkPool, pool } from "@/components/lesson/notebook/tec1b/L62Eficiencia";
import L63, { checkCup, perDrink } from "@/components/lesson/notebook/tec1b/L63Impacto";
import L64, { checkCoffee, coffee } from "@/components/lesson/notebook/tec1b/L64Circular";
import L65, { checkHydro, hydro } from "@/components/lesson/notebook/tec1b/L65Renovables";
import L66, { checkPack, pack } from "@/components/lesson/notebook/tec1b/L66Ecodiseno";
import L67, { checkStudy, study } from "@/components/lesson/notebook/tec1b/L67CicloVida";
import L68, { checkCare, hits } from "@/components/lesson/notebook/tec1b/L68Etica";
import L69, { checkField, score } from "@/components/lesson/notebook/tec1b/L69Evaluacion";
import { LESSON_NOTEBOOKS, notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import solutions from "@/components/lesson/notebook/solutions.json";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);
const openAt = (id: string, page: number) => localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

/** [id, lección, número de hojas, slug, teclas que resuelven el reto]. */
const LESSONS: [string, () => React.ReactNode, number, string, string[]][] = [
  ["tec1b-60", L60, 4, "tecnologia-sociedad-sostenibilidad", ["tuberías: repararlas", "riego: del grifo", "tarifa: por tramos"]],
  ["tec1b-61", L61, 4, "recursos-naturales-consumo", ["pescar: 90 t", "veda: 2 años"]],
  ["tec1b-62", L62, 4, "eficiencia-energetica", ["manta: con manta", "calor: bomba de calor", "filtrado: 80 %"]],
  ["tec1b-63", L63, 4, "impacto-ambiental-productos", ["vaso: plástico", "fianza: 1 €", "lavado: allí mismo"]],
  ["tec1b-64", L64, 4, "economia-circular-residuos", ["unión: tornillos", "repuestos: 10 años", "carcasa: un plástico"]],
  ["tec1b-65", L65, 4, "energias-renovables-sistemas", ["subir: 10 y 16 h", "bajar: 18 y 24 h", "embalse: 100"]],
  ["tec1b-66", L66, 4, "ecodiseno-fabricacion-sostenible", ["grosor: 4 mm", "protección: cartón", "caja: ajustada"]],
  ["tec1b-67", L67, 4, "analisis-ciclo-vida", ["unidad: 1000 secados", "alcance: toda la vida", "conclusión: no se sabe"]],
  ["tec1b-68", L68, 4, "impacto-social-etica-tecnologica", ["detector: silueta", "entrenado: de todos", "avisa: enfermería"]],
  ["tec1b-69", L69, 4, "evaluacion-soluciones-sostenibles", ["coste: 20 años", "agua: el doble", "césped: híbrido"]],
];

const press = (name: RegExp | string) => fireEvent.keyDown(screen.getByRole("button", { name }), { key: "Enter" });
const check = () => {
  fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
  return screen.getByRole("status").getAttribute("data-correct");
};
/** Todas las combinaciones de índices con esos tamaños. */
const combos = (...sizes: number[]): number[][] => sizes.reduce<number[][]>((acc, size) => acc.flatMap((c) => Array.from({ length: size }, (_, k) => [...c, k])), [[]]);
/** Combinaciones que aprueba el corrector, escritas como «012». */
const good = (sizes: number[], ok: (x: number[]) => boolean) => combos(...sizes).filter(ok).map((x) => x.join(""));

describe("Tecnología e Ingeniería I; 07 Tecnología sostenible", () => {
  it("las diez lecciones del tema abren su libreta y están registradas", () => {
    for (const [id, , , slug] of LESSONS) {
      expect(notebookTopicForLesson(slug)).toBe(id);
      expect(LESSON_NOTEBOOKS).toContain(id);
    }
  });

  it("pueblo: acuífero, recibo y cuentas a la vez", () => {
    const w = ([pipe, garden, price]: number[]) => ({ pipe, garden, price });
    expect(good([2, 2, 3], (x) => checkTown(w(x)).ok)).toEqual(["102"]);
    expect(town(w([1, 0, 2]))).toEqual({ taken: 550, cost: 200, income: 210, bill: 9 });
    expect(checkTown(w([0, 1, 1])).message).toMatch(/600 m³/);
    expect(checkTown(w([1, 0, 1])).message).toMatch(/22 €/);
    expect(checkTown(w([1, 1, 2])).message).toMatch(/sobre una de las dos obras/);
  });

  it("pesca: descansar dos años y no pasar de lo que se repone", () => {
    const b = ([quota, wait]: number[]) => ({ quota, wait });
    expect(good([3, 3], (x) => checkBank(b(x)).ok)).toEqual(["11"]);
    expect(fish(b([1, 1])).caught).toBe(1620);
    expect(fish(b([1, 1])).end).toBeGreaterThan(600);
    expect(checkBank(b([1, 0])).message).toMatch(/desaparece/);
    expect(checkBank(b([2, 2])).message).toMatch(/el máximo son 100/);
    expect(checkBank(b([0, 0])).message).toMatch(/captura mayor/);
    expect(checkBank(b([1, 2])).message).toMatch(/Cinco años/);
  });

  it("piscina: tapar, bomba de calor y filtrar más despacio", () => {
    const p = ([cover, heater, speed]: number[]) => ({ cover, heater, speed });
    expect(good([2, 2, 3], (x) => checkPool(p(x)).ok)).toEqual(["111"]);
    expect(pool(p([0, 0, 0])).total).toBeCloseTo(504.4, 1);
    expect(pool(p([1, 1, 1])).total).toBeCloseTo(90.7, 1);
    expect(pool(p([1, 1, 1])).cost).toBeCloseTo(50);
    expect(checkPool(p([0, 1, 1])).message).toMatch(/62 000 €/);
    expect(checkPool(p([1, 0, 1])).message).toMatch(/caldera de gas/);
    expect(checkPool(p([1, 1, 0])).message).toMatch(/siempre a tope/);
    expect(checkPool(p([1, 1, 2])).message).toMatch(/Sanidad/);
  });

  it("festival: usos, fianza y lavado", () => {
    const c = ([cup, deposit, wash]: number[]) => ({ cup, deposit, wash });
    expect(good([3, 3, 2], (x) => checkCup(c(x)).ok)).toEqual(["110"]);
    expect(perDrink(c([1, 1, 0]))).toEqual({ make: 6, wash: 2, total: 8 });
    expect(checkCup(c([0, 0, 0])).message).toMatch(/14 g/);
    expect(checkCup(c([2, 2, 0])).message).toMatch(/30 g por bebida/);
    expect(checkCup(c([1, 0, 0])).message).toMatch(/Sin fianza/);
    expect(checkCup(c([1, 2, 0])).message).toMatch(/protesta/);
    expect(checkCup(c([1, 1, 1])).message).toMatch(/200 km/);
  });

  it("cafetera: abrir, reparar y separar", () => {
    const c = ([joint, parts, shell]: number[]) => ({ joint, parts, shell });
    expect(good([3, 2, 3], (x) => checkCoffee(c(x)).ok)).toEqual(["211"]);
    expect(coffee(c([2, 1, 1])).fresh).toBeCloseTo(0.25);
    expect(coffee(c([0, 0, 0])).fresh).toBeCloseTo(1.6);
    expect(checkCoffee(c([2, 1, 0])).message).toMatch(/0,5 kg/);
    expect(checkCoffee(c([1, 1, 1])).message).toMatch(/clips/);
    expect(checkCoffee(c([2, 0, 1])).message).toMatch(/dos años/);
    expect(checkCoffee(c([2, 1, 2])).message).toMatch(/140 €/);
  });

  it("isla: subir agua cuando sobra y soltarla cuando falta", () => {
    const h = ([up, down, volume]: number[]) => ({ up, down, volume });
    expect(good([3, 3, 3], (x) => checkHydro(h(x)).ok)).toEqual(["121"]);
    const r = hydro(h([1, 2, 1]));
    expect(r.room).toBeCloseTo(54.4, 1);
    expect(r.back).toBeGreaterThan(r.need);
    expect(checkHydro(h([0, 2, 1])).message).toMatch(/falta/);
    expect(checkHydro(h([1, 0, 1])).message).toMatch(/madrugada/);
    expect(checkHydro(h([1, 1, 1])).message).toMatch(/a la vez/);
    expect(checkHydro(h([1, 2, 2])).message).toMatch(/para nada/);
    expect(checkHydro(h([1, 2, 0])).message).toMatch(/pequeño/);
  });

  it("embalaje: el mínimo está en medio", () => {
    const p = ([thick, fill, box]: number[]) => ({ thick, fill, box });
    expect(good([3, 2, 2], (x) => checkPack(p(x)).ok)).toEqual(["100"]);
    expect([0, 1, 2].map((k) => pack(p([k, 0, 0])).total)).toEqual([200, 150, 225]);
    expect(checkPack(p([0, 0, 0])).message).toMatch(/10 platos/);
    expect(checkPack(p([2, 0, 0])).message).toMatch(/80 g de cartón/);
    expect(checkPack(p([1, 1, 0])).message).toMatch(/180 g/);
    expect(checkPack(p([1, 0, 1])).message).toMatch(/aire/);
  });

  it("estudio: mismo servicio, vida completa y conclusión prudente", () => {
    const s = ([unit, scope, claim]: number[]) => ({ unit, scope, claim });
    expect(good([2, 3, 3], (x) => checkStudy(s(x)).ok)).toEqual(["122"]);
    expect(study(s([1, 2, 0])).paper).toBeCloseTo(6);
    expect(study(s([1, 2, 0])).air).toBeCloseTo(5.7);
    expect(study(s([1, 2, 0])).overlap).toBe(true);
    expect(study(s([1, 0, 0])).overlap).toBe(false);
    expect(checkStudy(s([0, 2, 2])).message).toMatch(/200 000/);
    expect(checkStudy(s([1, 0, 1])).message).toMatch(/electricidad/);
    expect(checkStudy(s([1, 1, 2])).message).toMatch(/camión/);
    expect(checkStudy(s([1, 2, 1])).message).toMatch(/se pisan/);
  });

  it("residencia: acierto parejo, intimidad y alguien que responde", () => {
    const c = ([sensor, training, alert]: number[]) => ({ sensor, training, alert });
    expect(good([3, 3, 2], (x) => checkCare(c(x)).ok)).toEqual(["121"]);
    expect(hits(c([1, 2, 1]))).toEqual([92, 91]);
    expect(checkCare(c([0, 2, 1])).message).toMatch(/graba/);
    expect(checkCare(c([1, 0, 1])).message).toMatch(/95 y 60.*Con andador casi/);
    expect(checkCare(c([1, 1, 1])).message).toMatch(/Con gente sin andador casi/);
    expect(checkCare(c([2, 2, 1])).message).toMatch(/desmaya/);
    expect(checkCare(c([1, 2, 0])).message).toMatch(/nadie acude/);
  });

  it("césped: coste completo, pesos acordados y ninguna nota hundida", () => {
    const c = ([cost, weight, pick]: number[]) => ({ cost, weight, pick });
    expect(good([2, 2, 3], (x) => checkField(c(x)).ok)).toEqual(["112"]);
    expect([0, 1, 2].map((k) => score(c([1, 1, k]), k).total)).toEqual([2.75, 7.5, 6.75]);
    expect(checkField(c([0, 1, 2])).message).toMatch(/la compra/);
    expect(checkField(c([1, 0, 2])).message).toMatch(/cortes de agua/);
    expect(checkField(c([1, 1, 1])).message).toMatch(/un 3 en coste/);
    expect(checkField(c([1, 1, 0])).message).toMatch(/sequía/);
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
