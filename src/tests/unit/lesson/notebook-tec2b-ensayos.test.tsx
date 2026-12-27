import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import L01, { checkAtom } from "@/components/lesson/notebook/tec2b/L01Atomo";
import L02, { checkPair } from "@/components/lesson/notebook/tec2b/L02Enlace";
import L03, { checkPairs, kind } from "@/components/lesson/notebook/tec2b/L03Electronegatividad";
import L04, { checkBath } from "@/components/lesson/notebook/tec2b/L04Ionico";
import L05, { around, checkBonds } from "@/components/lesson/notebook/tec2b/L05Covalente";
import L06, { checkWaters } from "@/components/lesson/notebook/tec2b/L06Metalico";
import L07, { atoms, checkCell, nearest } from "@/components/lesson/notebook/tec2b/L07Cristal";
import L08, { checkSamples, look } from "@/components/lesson/notebook/tec2b/L08Alotropia";
import L09, { checkJobs } from "@/components/lesson/notebook/tec2b/L09Propiedades";
import L10, { checkTrial } from "@/components/lesson/notebook/tec2b/L10Tension";
import L11, { checkStretch, left } from "@/components/lesson/notebook/tec2b/L11Diagrama";
import L12, { checkRod, sigma, total } from "@/components/lesson/notebook/tec2b/L12Hooke";
import L13, { checkBrinell, dent } from "@/components/lesson/notebook/tec2b/L13Brinell";
import L14, { checkReading } from "@/components/lesson/notebook/tec2b/L14Rockwell";
import L15, { bend, checkAxle, life } from "@/components/lesson/notebook/tec2b/L15Fatiga";
import { LESSON_NOTEBOOKS, notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import solutions from "@/components/lesson/notebook/solutions.json";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);
const openAt = (id: string, page: number) => localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

/** [id, lección, número de hojas, slug, teclas que resuelven el reto]. */
const LESSONS: [string, () => React.ReactNode, number, string, string[]][] = [
  ["tec2b-01", L01, 4, "atomo-nucleo-corteza", ["protones: poner uno", "neutrones: quitar uno", "electrones: poner uno"]],
  ["tec2b-02", L02, 4, "fuerzas-energia-enlace", ["distancia: 0,3", "energía: 97 kcal"]],
  ["tec2b-03", L03, 4, "electronegatividad-reactividad", ["ficha: K", "hueco: iónico", "ficha: O", "hueco: iónico", "ficha: H", "hueco: covalente", "ficha: Cl", "hueco: covalente", "ficha: Al", "hueco: metálico", "ficha: Cu", "hueco: metálico"]],
  ["tec2b-04", L04, 4, "enlace-ionico", ["magnesio: 2", "cloro: 4", "temperatura: 750 °C"]],
  ["tec2b-05", L05, 4, "enlace-covalente-carbono", ["enlace izquierdo", "enlace derecho", "enlace derecho", "pares del nitrógeno"]],
  ["tec2b-06", L06, 4, "enlace-metalico-secundario", ["girar la molécula a la izquierda del ion sodio", "girar la molécula a la izquierda del ion sodio", "girar la molécula a la izquierda del ion sodio", "girar la molécula a la derecha del ion sodio", "girar la molécula encima del ion cloruro", "girar la molécula debajo del ion cloruro", "girar la molécula debajo del ion cloruro", "girar la molécula debajo del ion cloruro"]],
  ["tec2b-07", L07, 4, "estructura-cristalina", ["vértices", "caras de delante y detrás", "caras de los lados", "caras de arriba y abajo"]],
  ["tec2b-08", L08, 4, "alotropia-amorfos", ["horno: 750 °C", "ficha: aluminio", "hueco: muestra B", "ficha: calcio", "hueco: muestra C", "ficha: níquel", "hueco: muestra A"]],
  ["tec2b-09", L09, 4, "propiedades-mecanicas-ensayos", ["ficha: ultrasonidos", "hueco: soldadura de un puente", "ficha: análisis químico", "hueco: montón de chatarra", "ficha: fatiga", "hueco: biela de un motor", "ficha: microscopio", "hueco: chapa muy calentada"]],
  ["tec2b-10", L10, 4, "tension-deformacion-traccion", ["sección: 50 mm²", "fuerza: 10 kN", "alargamiento: 0,05 mm"]],
  ["tec2b-11", L11, 4, "diagrama-traccion", ["acero: estirar 1,15 mm", "aluminio: estirar 1,3 mm"]],
  ["tec2b-12", L12, 4, "ley-hooke-tension-trabajo", ["corto: 13 mm", "largo: 20 mm"]],
  ["tec2b-13", L13, 4, "dureza-brinell", ["bola: 5 mm", "carga: 250 kp"]],
  ["tec2b-14", L14, 4, "dureza-vickers-rockwell", ["penetrador: cono de diamante", "carga: 140 kp", "lectura: tras quitarla"]],
  ["tec2b-15", L15, 4, "resiliencia-fatiga-tecnologicos", ["diámetro: 45 mm", "superficie: pulido"]],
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

describe("Tecnología Industrial II; 01 Estructura de los materiales y ensayos", () => {
  it("las quince lecciones de la unidad abren su libreta y están registradas", () => {
    for (const [id, , , slug] of LESSONS) {
      expect(notebookTopicForLesson(slug)).toBe(id);
      expect(LESSON_NOTEBOOKS).toContain(id);
    }
  });

  it("átomo: solo el nitrógeno-14 neutro cumple las tres condiciones", () => {
    const a = ([p, n, e]: number[]) => ({ p, n, e });
    expect(combos(11, 11, 11).filter((x) => checkAtom(a(x)).ok)).toEqual([[7, 7, 7]]);
    expect(checkAtom(a([6, 8, 6])).message).toMatch(/sigue siendo carbono/);
    expect(checkAtom(a([7, 6, 7])).message).toMatch(/número másico es 13/);
    expect(checkAtom(a([8, 6, 8])).message).toMatch(/isótonos/);
    expect(checkAtom(a([7, 7, 6])).message).toMatch(/ion/);
  });

  it("enlace: distancia de equilibrio y profundidad del pozo", () => {
    const p = ([pos, give]: number[]) => ({ pos, give });
    expect(good([5, 3], (x) => checkPair(p(x)).ok)).toEqual(["21"]);
    expect(checkPair(p([0, 1])).message).toMatch(/repulsión/);
    expect(checkPair(p([4, 1])).message).toMatch(/atracción/);
    expect(checkPair(p([2, 0])).message).toMatch(/vuelve a caer/);
    expect(checkPair(p([2, 2])).message).toMatch(/sobran 106/);
  });

  it("electronegatividad: un solo reparto, salvo el orden", () => {
    expect(combos(3, 3, 3, 3, 3, 3).filter((x) => checkPairs(x).ok)).toEqual([[0, 2, 1, 0, 1, 2]]);
    expect(kind([0, 3])).toBe(0);
    expect(checkPairs([-1, 2, 1, 0, 1, 2]).message).toMatch(/Faltan/);
    expect(checkPairs([0, 0, 1, 2, 1, 2]).message).toMatch(/diferencia de 2/);
    expect(checkPairs([1, 2, 0, 0, 1, 2]).message).toMatch(/diferencia de 1,3/);
    expect(checkPairs([1, 0, 0, 1, 2, 2]).message).toMatch(/no forman/);
  });

  it("cuba: sal neutra y fundida, sin hervir", () => {
    const b = ([mg, cl, temp]: number[]) => ({ mg, cl, temp });
    expect(good([3, 4, 4], (x) => checkBath(b(x)).ok)).toEqual(["002", "122", "232"]);
    expect(checkBath(b([2, 0, 0])).message).toMatch(/Sobran 4 cargas/);
    expect(checkBath(b([0, 1, 2])).message).toMatch(/1 carga positiva/);
    expect(checkBath(b([1, 2, 1])).message).toMatch(/sigue sólida/);
    expect(checkBath(b([1, 2, 3])).message).toMatch(/hierve/);
  });

  it("acrilonitrilo: doble, simple, triple y un par libre", () => {
    const b = ([l, mid, right, lone]: number[]) => ({ left: l, mid, right, lone });
    expect(good([3, 3, 3, 3], (x) => checkBonds(b(x)).ok)).toEqual(["1021"]);
    expect(around(b([0, 0, 0, 0]))).toEqual([6, 6, 4, 2]);
    expect(checkBonds(b([0, 0, 0, 0])).message).toMatch(/primer carbono tiene 6/);
    expect(checkBonds(b([1, 0, 2, 2])).message).toMatch(/Le sobran/);
  });

  it("agua: el oxígeno mira al catión y los hidrógenos al anión", () => {
    const w = ([a, b, c, d]: number[]) => ({ a, b, c, d });
    expect(good([4, 4, 4, 4], (x) => checkWaters(w(x)).ok)).toEqual(["3120"]);
    expect(checkWaters(w([1, 1, 2, 0])).message).toMatch(/hidrógenos, que son positivos/);
    expect(checkWaters(w([3, 1, 0, 0])).message).toMatch(/oxígeno, que es negativo/);
    expect(checkWaters(w([0, 0, 1, 1])).message).toMatch(/de lado.*Quedan 4/);
  });

  it("celda del aluminio: cuatro átomos sin solaparse", () => {
    const c = ([corner, front, side, top, body]: number[]) => ({ corner, front, side, top, body });
    expect(good([2, 2, 2, 2, 2], (x) => checkCell(c(x)).ok)).toEqual(["11110"]);
    expect(combos(2, 2, 2, 2, 2).filter((x) => atoms(c(x)) === 4)).toHaveLength(5);
    expect(nearest(c([1, 1, 1, 1, 0]))).toBeCloseTo(0.2864, 3);
    expect(nearest(c([1, 1, 1, 0, 1]))).toBeCloseTo(0.2025, 3);
    expect(checkCell(c([1, 0, 0, 0, 1])).message).toMatch(/2 átomos propios/);
    expect(checkCell(c([0, 1, 1, 1, 1])).message).toMatch(/se montan/);
  });

  it("horno: iguales en frío y distintas a 750 °C", () => {
    expect([0, 1, 2].map((m) => look(m, 20))).toEqual(["FCC", "FCC", "FCC"]);
    expect([0, 1, 2].map((m) => look(m, 750))).toEqual(["líquido", "BCC", "FCC"]);
    expect(combos(3, 3, 3).filter((x) => new Set(x).size === 3 && checkSamples(x).ok)).toEqual([[1, 2, 0]]);
    expect(checkSamples([1, -1, 0]).message).toMatch(/Falta/);
    expect(checkSamples([0, 2, 1]).message).toMatch(/muestra A no es aluminio: a 750 °C está FCC/);
  });

  it("encargos: un ensayo para cada pregunta", () => {
    expect(checkJobs([-1, 1, 3, -1, 0, 2]).ok).toBe(true);
    expect(checkJobs([-1, 1, 3, -1, -1, 2]).message).toMatch(/soldadura de un puente/);
    expect(checkJobs([-1, 1, 3, 0, -1, 2]).message).toMatch(/el puente está en uso/);
    expect(checkJobs([2, 1, 3, -1, 0, -1]).message).toMatch(/choque.*biela/);
  });

  it("probeta a escala: misma tensión y misma deformación", () => {
    const t = ([area, force, stop]: number[]) => ({ area, force, stop });
    expect(good([3, 3, 3], (x) => checkTrial(t(x)).ok)).toEqual(["110"]);
    expect(checkTrial(t([0, 1, 0])).message).toMatch(/333 MPa/);
    expect(checkTrial(t([2, 1, 0])).message).toMatch(/Falta fuerza/);
    expect(checkTrial(t([1, 1, 1])).message).toMatch(/0,2 %/);
  });

  it("descarga: hay que pasarse, y más con el aluminio", () => {
    const s = ([steel, alu]: number[]) => ({ steel, alu });
    expect(good([4, 4], (x) => checkStretch(s(x)).ok)).toEqual(["22"]);
    expect(left(0, 1.15)).toBeCloseTo(1, 2);
    expect(left(1, 1.3)).toBeCloseTo(1, 2);
    expect(checkStretch(s([0, 2])).message).toMatch(/límite elástico/);
    expect(checkStretch(s([1, 2])).message).toMatch(/Queda corta/);
    expect(checkStretch(s([2, 3])).message).toMatch(/Te has pasado/);
  });

  it("tirante: hueco, tensión de trabajo y alargamiento", () => {
    const r = ([short, long]: number[]) => ({ short, long });
    expect(good([4, 4], (x) => checkRod(r(x)).ok)).toEqual(["13"]);
    expect(sigma(13)).toBeCloseTo(142, 0);
    expect(total(r([1, 3]))).toBeCloseTo(0.25, 2);
    expect(checkRod(r([2, 1])).message).toMatch(/no entra/);
    expect(checkRod(r([0, 3])).message).toMatch(/240 MPa/);
    expect(checkRod(r([1, 2])).message).toMatch(/se alarga 0,31/);
  });

  it("Brinell: espesor, huella válida y lectura", () => {
    const p = ([ball, load]: number[]) => ({ ball, load });
    expect(good([3, 3], (x) => checkBrinell(p(x)).ok)).toEqual(["11"]);
    expect(dent(p([1, 1])).d).toBeCloseTo(1.756, 2);
    expect(checkBrinell(p([2, 2])).message).toMatch(/3,2 mm de chapa/);
    expect(checkBrinell(p([0, 0])).message).toMatch(/lupa/);
    expect(checkBrinell(p([2, 1])).message).toMatch(/Falta carga/);
  });

  it("Rockwell: cono, 140 kp y sin la carga", () => {
    const r = ([tip, extra, when]: number[]) => ({ tip, extra, when });
    expect(good([2, 2, 2], (x) => checkReading(r(x)).ok)).toEqual(["111"]);
    expect(checkReading(r([0, 1, 1])).message).toMatch(/aplasta la bola/);
    expect(checkReading(r([1, 0, 1])).message).toMatch(/10 \+ 140/);
    expect(checkReading(r([1, 1, 0])).message).toMatch(/55 unidades/);
  });

  it("eje: el más ligero por debajo del límite de fatiga", () => {
    const a = ([dia, finish]: number[]) => ({ dia, finish });
    expect(good([4, 3], (x) => checkAxle(a(x)).ok)).toEqual(["22"]);
    expect(bend(45)).toBeCloseTo(134.1, 1);
    expect(life(120, 160)).toBe(Infinity);
    expect(life(285, 160)).toBeGreaterThan(3);
    expect(checkAxle(a([2, 1])).message).toMatch(/120 MPa/);
    expect(checkAxle(a([3, 2])).message).toMatch(/pesa más/);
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
