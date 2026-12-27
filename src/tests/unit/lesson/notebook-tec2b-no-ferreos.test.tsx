import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import L24, { checkRods, rod } from "@/components/lesson/notebook/tec2b/L24NoFerreos";
import L25, { checkBike, lightest, PIECES } from "@/components/lesson/notebook/tec2b/L25Ligeros";
import L26, { checkCup, fired } from "@/components/lesson/notebook/tec2b/L26Ceramicos";
import L27, { chains, checkBatch, mean } from "@/components/lesson/notebook/tec2b/L27Polimerizacion";
import L28, { checkBottle } from "@/components/lesson/notebook/tec2b/L28Plasticos";
import L29, { checkPit, leak } from "@/components/lesson/notebook/tec2b/L29Residuos";
import L30, { checkChoice, footprint } from "@/components/lesson/notebook/tec2b/L30CicloVida";
import L31, { checkWasher, cost, index, linear } from "@/components/lesson/notebook/tec2b/L31Circular";
import { LESSON_NOTEBOOKS, notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import solutions from "@/components/lesson/notebook/solutions.json";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);
const openAt = (id: string, page: number) => localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

/** [id, lección, número de hojas, slug, teclas que resuelven el reto]. */
const LESSONS: [string, () => React.ReactNode, number, string, string[]][] = [
  ["tec2b-24", L24, 4, "no-ferreos-resistencia-especifica", ["metal de A: acero", "metal de B: aluminio", "diámetro de B: 16"]],
  ["tec2b-25", L25, 4, "cobre-aluminio-magnesio-titanio", ["llanta: magnesio", "culata: aluminio", "biela: titanio", "casquillo: bronce"]],
  ["tec2b-26", L26, 4, "materiales-ceramicos", ["molde: 100", "tiempo: 16", "horno: 1250"]],
  ["tec2b-27", L27, 4, "polimerizacion", ["monómeros: 30", "iniciador: 5"]],
  ["tec2b-28", L28, 4, "plasticos-elastomeros", ["material: PEAD", "temperatura: 180", "pared: 2"]],
  ["tec2b-29", L29, 4, "residuos-reciclaje", ["capa 1: grava", "capa 2: lámina", "capa 3: grava"]],
  ["tec2b-30", L30, 4, "sostenibilidad-materiales-acv-ti2", ["furgoneta: Al, 50 % reciclado", "coche de colección: acero"]],
  ["tec2b-31", L31, 4, "economia-circular-alternativas-tecnologicas-ti2", ["reciclado: 60", "recuperado: 50", "vida: 20"]],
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

describe("Tecnología Industrial II; 03 Materiales no férreos y ciclo de utilización", () => {
  it("las ocho lecciones de la unidad abren su libreta y están registradas", () => {
    for (const [id, , , slug] of LESSONS) {
      expect(notebookTopicForLesson(slug)).toBe(id);
      expect(LESSON_NOTEBOOKS).toContain(id);
    }
  });

  it("tirantes: acero donde falta sitio y aluminio donde importa la masa", () => {
    const r = ([am, ad, bm, bd]: number[]) => ({ am, ad, bm, bd });
    expect(good([3, 4, 3, 4], (x) => checkRods(r(x)).ok)).toEqual(["1022"]);
    expect(rod(1, 0).mass).toBeCloseTo(186.1, 1);
    expect(rod(2, 2).holds).toBeCloseTo(55.3, 1);
    expect(checkRods(r([2, 2, 2, 2])).message).toMatch(/no pasa por el agujero/);
    expect(checkRods(r([0, 0, 2, 2])).message).toMatch(/solo aguanta 27 kN/);
    expect(checkRods(r([1, 0, 1, 0])).message).toMatch(/pesa 186 g/);
    expect(checkRods(r([1, 0, 2, 3])).message).toMatch(/sobra sección/);
  });

  it("moto: la aleación más ligera que cumple en cada pieza", () => {
    const b = ([wheel, head, rodPiece, bush]: number[]) => ({ wheel, head, rod: rodPiece, bush });
    expect(good([4, 4, 4, 4], (x) => checkBike(b(x)).ok)).toEqual(["2130"]);
    expect(PIECES.map(lightest)).toEqual([2, 1, 3, 0]);
    expect(checkBike(b([1, 1, 3, 0])).message).toMatch(/menos densidad que 2,7/);
    expect(checkBike(b([2, 2, 3, 0])).message).toMatch(/hasta unos 120 °C/);
    expect(checkBike(b([2, 1, 1, 0])).message).toMatch(/unos 300 MPa y hacen falta 700/);
    expect(checkBike(b([2, 1, 3, 3])).message).toMatch(/se agarra al eje/);
  });

  it("taza: pared por la raíz del tiempo y molde con la contracción del horno", () => {
    const c = ([mould, time, kiln]: number[]) => ({ mould, time, kiln });
    expect(good([4, 4, 3], (x) => checkCup(c(x)).ok)).toEqual(["221"]);
    expect(fired(c([2, 2, 1]))).toBe(85);
    expect(checkCup(c([2, 1, 1])).message).toMatch(/3 mm.*demasiado fina/);
    expect(checkCup(c([1, 2, 0])).message).toMatch(/porosa/);
    expect(checkCup(c([2, 2, 2])).message).toMatch(/se hunde/);
    expect(checkCup(c([1, 2, 1])).message).toMatch(/taza de 76,5 mm/);
  });

  it("polietileno: masa total y longitud media de las cadenas", () => {
    const p = ([mono, init]: number[]) => ({ mono, init });
    expect(good([6, 6], (x) => checkBatch(p(x)).ok)).toEqual(["44"]);
    expect(chains(p([4, 4]))).toEqual([6, 6, 6, 6, 6]);
    expect(chains(p([5, 5]))).toEqual([6, 6, 6, 6, 6, 5]);
    expect(mean(p([4, 0]))).toBe(840);
    expect(checkBatch(p([3, 4])).message).toMatch(/son 700 u/);
    expect(checkBatch(p([4, 0])).message).toMatch(/1 cadena se queda.*demasiado largas/);
    expect(checkBatch(p([4, 5])).message).toMatch(/6 cadenas.*demasiado cortas/);
  });

  it("botella: termoplástico, en su temperatura y con la pared repartida", () => {
    const b = ([mat, heat, tube]: number[]) => ({ mat, heat, tube });
    expect(good([3, 3, 4], (x) => checkBottle(b(x)).ok)).toEqual(["011"]);
    expect(checkBottle(b([1, 1, 1])).message).toMatch(/termoestable/);
    expect(checkBottle(b([2, 1, 1])).message).toMatch(/recupera la forma/);
    expect(checkBottle(b([0, 0, 1])).message).toMatch(/no ha fundido/);
    expect(checkBottle(b([0, 2, 1])).message).toMatch(/se rompen/);
    expect(checkBottle(b([0, 1, 3])).message).toMatch(/pared de 1 mm.*de más/);
  });

  it("depósito: recoger, retener, vigilar y frenar", () => {
    const d = ([c1, c2, c3, c4]: number[]) => ({ c1, c2, c3, c4 });
    expect(good([3, 3, 3, 3], (x) => checkPit(d(x)).ok)).toEqual(["2120"]);
    expect(leak(d([2, 1, 2, 0]))).toBe(-1);
    expect(checkPit(d([1, 2, 2, 0])).message).toMatch(/se encharca/);
    expect(checkPit(d([2, 0, 2, 1])).message).toMatch(/primera barrera/);
    expect(checkPit(d([2, 1, 0, 0])).message).toMatch(/nadie se entera/);
    expect(checkPit(d([2, 1, 2, 1])).message).toMatch(/se puede pinchar/);
  });

  it("capó: manda el uso en la furgoneta y la fabricación en el coche de colección", () => {
    const c = ([van, old]: number[]) => ({ van, old });
    expect(good([4, 4], (x) => checkChoice(c(x)).ok)).toEqual(["20"]);
    expect([0, 1, 2, 3].map((m) => footprint(m, 200).total)).toEqual([330, 288, 224, 250]);
    expect([0, 1, 2, 3].map((m) => footprint(m, 10).total)).toEqual([45, 136, 72, 155]);
    expect(checkChoice(c([0, 0])).message).toMatch(/pesa más el uso/);
    expect(checkChoice(c([3, 0])).message).toMatch(/fabricarla emite demasiado/);
    expect(checkChoice(c([2, 2])).message).toMatch(/no compensa/);
  });

  it("lavadora: índice de circularidad dentro del presupuesto", () => {
    const w = ([inn, out, life]: number[]) => ({ inn, out, life });
    expect(good([3, 3, 3], (x) => checkWasher(w(x)).ok)).toEqual(["212"]);
    expect(linear(w([1, 1, 0]))).toBeCloseTo(0.6, 10);
    expect(index(w([1, 1, 0]))).toBe(0.46);
    expect(index(w([1, 1, 2]))).toBe(0.73);
    expect(cost(w([2, 1, 2]))).toBe(75);
    expect(checkWasher(w([2, 2, 0])).message).toMatch(/10 años de vida/);
    expect(checkWasher(w([1, 1, 2])).message).toMatch(/60 % del material/);
    expect(checkWasher(w([1, 2, 2])).message).toMatch(/cuesta 80 €/);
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
