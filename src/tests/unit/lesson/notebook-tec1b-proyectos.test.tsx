import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import L01, { checkPlan, rates } from "@/components/lesson/notebook/tec1b/L01Problema";
import L02, { checkShelf } from "@/components/lesson/notebook/tec1b/L02Fuentes";
import L03, { checkConcept, costOf, pushOf } from "@/components/lesson/notebook/tec1b/L03Conceptos";
import L04, { checkStand, measure as measureStand } from "@/components/lesson/notebook/tec1b/L04Requisitos";
import L05, { checkRisks, spent, totalDelay } from "@/components/lesson/notebook/tec1b/L05Riesgos";
import L06, { checkTeam, loads } from "@/components/lesson/notebook/tec1b/L06Equipo";
import L07, { checkBoard, measure as measureBoard } from "@/components/lesson/notebook/tec1b/L07Prototipo";
import L08, { checkChart, shown } from "@/components/lesson/notebook/tec1b/L08Memoria";
import { LESSON_NOTEBOOKS, notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import solutions from "@/components/lesson/notebook/solutions.json";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);
const openAt = (id: string, page: number) => localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

/** [id, lección, número de hojas, slug]. */
const LESSONS = [
  ["tec1b-01", L01, 4, "tecnologia-necesidades-humanas"],
  ["tec1b-02", L02, 4, "investigacion-soluciones-fuentes"],
  ["tec1b-03", L03, 4, "diseno-conceptual-ideas"],
  ["tec1b-04", L04, 4, "especificaciones-requisitos-tecnicos"],
  ["tec1b-05", L05, 4, "planificacion-gestion-proyectos"],
  ["tec1b-06", L06, 4, "trabajo-cooperativo-equipo"],
  ["tec1b-07", L07, 4, "prototipos-ensayo-mejora"],
  ["tec1b-08", L08, 4, "memoria-tecnica-presentacion"],
] as const;

const press = (name: RegExp | string) => fireEvent.keyDown(screen.getByRole("button", { name }), { key: "Enter" });
const check = () => {
  fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
  return screen.getByRole("status").getAttribute("data-correct");
};
/** Todas las combinaciones de índices con esos tamaños. */
const combos = (...sizes: number[]): number[][] => sizes.reduce<number[][]>((acc, size) => acc.flatMap((c) => Array.from({ length: size }, (_, k) => [...c, k])), [[]]);
const bools = (len: number) => combos(...Array.from({ length: len }, () => 2)).map((x) => x.map((v) => v === 1));
const key = (x: (number | boolean)[]) => x.map(Number).join("");

describe("Tecnología e Ingeniería I; 01 Proyectos", () => {
  it("las ocho lecciones del tema abren su libreta y están registradas", () => {
    for (const [id, , , slug] of LESSONS) {
      expect(notebookTopicForLesson(slug)).toBe(id);
      expect(LESSON_NOTEBOOKS).toContain(id);
    }
  });

  it("cafetería: manda el puesto más lento y la app no hace falta", () => {
    const plans = combos(7, 7, 7).filter((x) => x[0] + x[1] + x[2] <= 6);
    expect(plans.filter((people) => checkPlan({ people, app: false }).ok).map(key)).toEqual(["132"]);
    expect(plans.some((people) => checkPlan({ people, app: true }).ok)).toBe(false);
    expect(rates({ people: [2, 2, 2], app: false })).toEqual([12, 4, 8]);
    expect(checkPlan({ people: [2, 2, 2], app: false }).message).toMatch(/preparar: atiende a 4 .* 30 minutos/);
    expect(checkPlan({ people: [2, 4, 0], app: false }).message).toMatch(/nadie en cobrar/);
    expect(checkPlan({ people: [2, 2, 2], app: true }).message).toMatch(/300 €.*se forma en preparar/);
  });

  it("fuentes: dos independientes y el valor más bajo", () => {
    const valid = bools(5).flatMap((used) => [0, 1, 2, 3, 4].map((count) => ({ used, count }))).filter((s) => checkShelf(s).ok);
    expect(valid).toEqual([{ used: [true, false, true, false, false], count: 2 }]);
    const s = (used: number[], count: number) => checkShelf({ used: used.map(Boolean), count }).message;
    expect(s([1, 1, 0, 0, 0], 2)).toMatch(/mismo dato dos veces/);
    expect(s([1, 0, 0, 0, 0], 2)).toMatch(/una sola fuente/);
    expect(s([0, 0, 1, 1, 0], 2)).toMatch(/no explica cómo se midió/);
    expect(s([1, 0, 1, 0, 0], 1)).toMatch(/aguantan 120 kg/);
    expect(s([1, 0, 1, 0, 0], 3)).toMatch(/una escuadra menos/);
  });

  it("abrebotes: fuerza, tapas y precio", () => {
    const c = ([hold, turn, grip]: number[]) => ({ hold, turn, grip });
    expect(combos(3, 3, 3).filter((x) => checkConcept(c(x)).ok).map(key)).toEqual(["112", "212"]);
    expect(pushOf(c([1, 0, 2]))).toBeCloseTo(50);
    expect(costOf(c([1, 2, 2]))).toBe(21);
    expect(checkConcept(c([1, 2, 2])).message).toMatch(/cuesta 21 €/);
    expect(checkConcept(c([1, 1, 1])).message).toMatch(/60 mm/);
  });

  it("soporte: altura, inclinación, flecha y masa", () => {
    const s = ([len, ang, thick]: number[]) => ({ len, ang, thick });
    expect(combos(3, 3, 3).filter((x) => checkStand(s(x)).ok).map(key)).toEqual(["111", "112"]);
    expect(measureStand(s([1, 1, 1])).height).toBeCloseTo(13);
    expect(measureStand(s([1, 1, 1])).mass).toBeCloseTo(463.3, 1);
    expect(measureStand(s([1, 1, 1])).sag).toBeCloseTo(2.8, 1);
    expect(checkStand(s([2, 1, 1])).message).toMatch(/se hunde 4,3 mm/);
    expect(checkStand(s([2, 1, 2])).message).toMatch(/802 g/);
    expect(checkStand(s([0, 2, 1])).message).toMatch(/resbala/);
  });

  it("riesgos: probabilidad por impacto con 85 €", () => {
    expect(totalDelay([false, false, false, false])).toBeCloseTo(9.5);
    expect(bools(4).filter((on) => checkRisks(on).ok).map(key)).toEqual(["1011", "1110"]);
    expect(spent([true, true, true, true])).toBe(95);
    expect(checkRisks([true, true, false, true]).message).toMatch(/única máquina: 3 días/);
    expect(checkRisks([true, true, true, true]).message).toMatch(/95 €/);
  });

  it("equipo: siete horas y ensayo independiente", () => {
    const valid = combos(3, 3, 3, 3, 3).filter((x) => checkTeam(x).ok);
    expect(valid.map(key)).toEqual(["01210", "02120"]);
    expect(valid.every((x) => Math.max(...loads(x)) <= 7 && x[2] !== x[3])).toBe(true);
    expect(checkTeam([0, 1, 2, 2, 0]).message).toMatch(/Iris monta el prototipo y también lo ensaya/);
    expect(checkTeam([0, 0, 2, 1, 0]).message).toMatch(/Ana acumula 12 h/);
    expect(checkTeam([0, 1, -1, 2, 0]).message).toMatch(/montaje/);
  });

  it("balda: el listón a lo largo da rigidez y a lo ancho no", () => {
    const b = ([thick, rib]: number[]) => ({ thick, rib });
    expect(combos(4, 3).filter((x) => checkBoard(b(x)).ok).map(key)).toEqual(["02", "12"]);
    expect(measureBoard(b([0, 0])).sag).toBeCloseTo(7.2);
    expect(measureBoard(b([0, 1])).sag).toBeCloseTo(7.2);
    expect(measureBoard(b([0, 2])).sag).toBeCloseTo(0.84, 1);
    expect(checkBoard(b([2, 0])).message).toMatch(/pesa 1,44 kg/);
    expect(checkBoard(b([0, 1])).message).toMatch(/a lo ancho/);
  });

  it("gráfica: desde cero, con la media, el límite y la conclusión que toca", () => {
    const c = ([origin, value, line, claim]: number[]) => ({ origin, value, line, claim });
    expect(shown(0)).toEqual([738, 697, 684]);
    expect(shown(1)).toEqual([742, 706, 690]);
    expect(combos(2, 2, 2, 3).filter((x) => checkChart(c(x)).ok).map(key)).toEqual(["1112"]);
    expect(checkChart(c([1, 0, 1, 1])).message).toMatch(/más favorable/);
    expect(checkChart(c([0, 1, 1, 2])).message).toMatch(/empiezan en 680/);
    expect(checkChart(c([1, 1, 0, 2])).message).toMatch(/línea de 700/);
    expect(checkChart(c([1, 1, 1, 1])).message).toMatch(/706 g/);
  });

  it("las soluciones de ejemplo pasan el corrector", () => {
    const at = (id: string) => (solutions as unknown as Record<string, never>)[id] as never;
    expect(checkPlan(at("tec1b-01")).ok).toBe(true);
    expect(checkShelf(at("tec1b-02")).ok).toBe(true);
    expect(checkConcept(at("tec1b-03")).ok).toBe(true);
    expect(checkStand(at("tec1b-04")).ok).toBe(true);
    expect(checkRisks((at("tec1b-05") as { on: boolean[] }).on).ok).toBe(true);
    expect(checkTeam((at("tec1b-06") as { who: number[] }).who).ok).toBe(true);
    expect(checkBoard(at("tec1b-07")).ok).toBe(true);
    expect(checkChart(at("tec1b-08")).ok).toBe(true);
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

  it.each([
    ["tec1b-01", L01, ["quitar de pedir", "poner en preparar"]],
    ["tec1b-02", L02, [/^fuente: Ficha/, /^fuente: Informe/, "escuadras: 4"]],
    ["tec1b-03", L03, ["sujetar: ventosa", "girar: mango 20 cm", "agarrar: correa"]],
    ["tec1b-04", L04, ["largo: 26 cm", "inclinación: 30°", "grosor: 2 mm"]],
    ["tec1b-05", L05, ["medida: Pedir el material antes", "medida: Comprar otra broca", "medida: Reservar otra máquina"]],
    ["tec1b-06", L06, [/^planos: Ana/, /^programa: Leo/, /^montaje: Iris/, /^ensayo: Leo/, /^memoria: Ana/]],
    ["tec1b-07", L07, ["listón: a lo largo"]],
    ["tec1b-08", L08, ["origen: 0 g", "valor: la media", "línea: con límite", "cumple: solo P3"]],
  ] as [string, () => React.ReactNode, (string | RegExp)[]][])("%s: el reto se resuelve con el teclado", (id, Lesson, names) => {
    openAt(id, 3);
    render(<Lesson />);
    names.forEach(press);
    expect(check()).toBe("true");
  });
});
