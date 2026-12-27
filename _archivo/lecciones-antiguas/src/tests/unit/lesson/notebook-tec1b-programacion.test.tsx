import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import L40, { blackBox, checkBox } from "@/components/lesson/notebook/tec1b/L40Arquitectura";
import L41, { checkMode, mode } from "@/components/lesson/notebook/tec1b/L41SistemaOperativo";
import L42, { checkShot, shot } from "@/components/lesson/notebook/tec1b/L42Datos";
import L43, { checkPlan, giveBack } from "@/components/lesson/notebook/tec1b/L43Algoritmos";
import L44, { checkSpeed, run } from "@/components/lesson/notebook/tec1b/L44Python";
import L45, { DAYS, checkRule, code, flag } from "@/components/lesson/notebook/tec1b/L45Condicionales";
import L46, { checkDrill, drill } from "@/components/lesson/notebook/tec1b/L46Bucles";
import L47, { checkChain, pass, total, wanted } from "@/components/lesson/notebook/tec1b/L47Funciones";
import L48, { YEARS, checkTests, leap } from "@/components/lesson/notebook/tec1b/L48Pruebas";
import L49, { checkPedo, count } from "@/components/lesson/notebook/tec1b/L49Resolucion";
import { LESSON_NOTEBOOKS, notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import solutions from "@/components/lesson/notebook/solutions.json";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);
const openAt = (id: string, page: number) => localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

/** [id, lección, número de hojas, slug, teclas que resuelven el reto]. */
const LESSONS: [string, () => React.ReactNode, number, string, string[]][] = [
  ["tec1b-40", L40, 4, "arquitectura-sistemas-informaticos", ["copiar cada: 10 s", "RAM: 256 KB", "flash: 4 GB"]],
  ["tec1b-41", L41, 4, "sistemas-operativos-recursos", ["grupo: cambiar", "visitantes: leer", "visitantes: cambiar", "visitantes: ejecutar"]],
  ["tec1b-42", L42, 4, "representacion-datos-binario", ["tamaño: 320 × 240", "bits: 8", "compresión: sin pérdida"]],
  ["tec1b-43", L43, 4, "algoritmos-diagramas-flujo", ["signo: ≥", "tras dar: preguntar", "si no: otra menor"]],
  ["tec1b-44", L44, 4, "primeros-pasos-python", ["leer: float(input())", "calcular: d / t * 3.6", "escribir: round(v, 1)"]],
  ["tec1b-45", L45, 4, "condicionales-python", ["olas: olas >= 2", "unir: or", "primero: roja"]],
  ["tec1b-46", L46, 4, "bucles-for-while", ["inicio: 20", "final: 200", "paso: 40", "mientras: z < 12"]],
  ["tec1b-47", L47, 4, "funciones-modularidad", ["iva: return p * 1.21", "primero: cupón", "después: IVA", "al final: envío"]],
  ["tec1b-48", L48, 4, "pruebas-depuracion-codigo", ["probar 1996", "probar 2019", "probar 2023", "probar 2000", "probar 2022", "probar 2100"]],
  ["tec1b-49", L49, 4, "resolucion-problemas-programacion", ["umbral: 1.4", "paso: a[i] > u and a[i-1] <= u", "recorrer: range(1, len(a))"]],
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

describe("Tecnología e Ingeniería I; 05 Sistemas informáticos y programación", () => {
  it("las diez lecciones del tema abren su libreta y están registradas", () => {
    for (const [id, , , slug] of LESSONS) {
      expect(notebookTopicForLesson(slug)).toBe(id);
      expect(LESSON_NOTEBOOKS).toContain(id);
    }
  });

  it("caja negra: la RAM reúne los datos y la flash los conserva", () => {
    const b = ([every, ram, flash]: number[]) => ({ every, ram, flash });
    expect(combos(3, 3, 3).filter((x) => checkBox(b(x)).ok).map(key)).toEqual(["111"]);
    expect(blackBox(b([1, 1, 1])).years).toBeCloseTo(15.6, 1);
    expect(blackBox(b([0, 0, 2])).years).toBeCloseTo(6.2, 1);
    expect(checkBox(b([1, 0, 1])).message).toMatch(/llegan 80 KB y en la RAM solo caben 64/);
    expect(checkBox(b([2, 2, 1])).message).toMatch(/últimos 60 s/);
    expect(checkBox(b([0, 0, 0])).message).toMatch(/se gasta en 0,4 años/);
    expect(checkBox(b([1, 2, 1])).message).toMatch(/cuesta 13 €/);
  });

  it("riego: el único reparto de permisos que vale es 750", () => {
    expect(bools(9).filter((x) => checkMode(x).ok).map(mode)).toEqual(["750"]);
    const m = (text: string) => [...text].map((c) => c !== "-");
    expect(mode(m("rwxr-xr--"))).toBe("754");
    expect(checkMode(m("rwxrwxrwx")).message).toMatch(/leer, cambiar y ejecutar/);
    expect(checkMode(m("rwxrwx---")).message).toMatch(/sin querer/);
    expect(checkMode(m("rwx--x---")).message).toMatch(/hay que poder leerlo/);
    expect(checkMode(m("rw-r-x---")).message).toMatch(/ponerlo en marcha/);
  });

  it("globo: los bits justos y compresión sin pérdida", () => {
    const s = ([size, depth, pack]: number[]) => ({ size, depth, pack });
    expect(combos(3, 3, 3).filter((x) => checkShot(s(x)).ok).map(key)).toEqual(["111"]);
    expect(shot(s([1, 1, 0])).secs).toBeCloseTo(64);
    expect(shot(s([1, 2, 1])).secs).toBeCloseTo(64);
    expect(checkShot(s([1, 0, 0])).message).toMatch(/solo hay 16 valores/);
    expect(checkShot(s([2, 1, 2])).message).toMatch(/falsea las temperaturas/);
    expect(checkShot(s([2, 2, 0])).message).toMatch(/512 s/);
  });

  it("máquina: el diagrama devuelve cualquier cambio y siempre termina", () => {
    const p = ([ask, yes, no]: number[]) => ({ ask, yes, no });
    expect(combos(3, 3, 3).filter((x) => checkPlan(p(x)).ok).map(key)).toEqual(["101"]);
    expect(giveBack(p([1, 0, 1]), 240).given).toEqual([100, 100, 20, 20]);
    for (let c = 0; c <= 500; c += 10) expect(giveBack(p([1, 0, 1]), c)).toMatchObject({ left: 0, loop: false });
    expect(checkPlan(p([1, 0, 0])).message).toMatch(/no acaba nunca/);
    expect(checkPlan(p([0, 0, 1])).message).toMatch(/justo el valor/);
    expect(checkPlan(p([1, 1, 1])).message).toMatch(/dos iguales/);
    expect(checkPlan(p([1, 0, 2])).message).toMatch(/antes de tiempo/);
  });

  it("marcador: leer un decimal, dividir y redondear", () => {
    const p = ([read, expr, say]: number[]) => ({ read, expr, say });
    expect(combos(3, 3, 3).filter((x) => checkSpeed(p(x)).ok).map(key)).toEqual(["222"]);
    expect(run(p([2, 2, 2])).out).toBe("27.4");
    expect(run(p([1, 2, 2]))).toMatchObject({ bad: 1 });
    expect(run(p([0, 2, 2])).out).toMatch(/^TypeError.*'int' and 'str'/);
    expect(checkSpeed(p([2, 0, 2])).message).toMatch(/Escribe 2.1,/);
    expect(checkSpeed(p([2, 1, 2])).message).toMatch(/avión/);
  });

  it("playa: la condición más grave va primero y basta una causa", () => {
    const r = ([cmp, join, first]: number[]) => ({ cmp, join, first });
    expect(combos(3, 2, 2).filter((x) => checkRule(r(x)).ok).map(key)).toEqual(["110"]);
    expect(DAYS.map((d) => flag(r([1, 1, 1]), d.olas, d.medusas))).toEqual(["verde", "amarilla", "amarilla", "amarilla", "roja"]);
    expect(code(r([1, 1, 0]))[0]).toBe("if olas >= 2 or medusas:");
    expect(code(r([1, 1, 1]))[2]).toBe("elif olas >= 2 or medusas:");
    expect(checkRule(r([0, 1, 0])).message).toMatch(/valor límite/);
    expect(checkRule(r([2, 1, 0])).message).toMatch(/2,6 m/);
    expect(checkRule(r([1, 0, 0])).message).toMatch(/las dos causas/);
  });

  it("taladro: el final de range no se incluye y el while atraviesa la chapa", () => {
    const d = ([from, to, step, down]: number[]) => ({ from, to, step, down });
    expect(combos(3, 3, 3, 3).filter((x) => checkDrill(d(x)).ok).map(key)).toEqual(["1211"]);
    expect(drill(d([1, 2, 1, 1]))).toEqual({ holes: [20, 60, 100, 140, 180], depth: 15 });
    expect(drill(d([1, 2, 1, 2])).depth).toBe(25);
    expect(checkDrill(d([1, 1, 1, 1])).message).toMatch(/falta el de 180/);
    expect(checkDrill(d([1, 2, 1, 0])).message).toMatch(/no baja/);
    expect(checkDrill(d([1, 2, 0, 1])).message).toMatch(/Salen 9 agujeros/);
  });

  it("tienda: cupón, IVA y envío, y la función devuelve el precio", () => {
    const s = ([a, b, c, last]: number[]) => ({ a, b, c, last });
    expect(combos(3, 3, 3, 3).filter((x) => checkChain(s(x)).ok).map(key)).toEqual(["0122"]);
    expect(wanted(80)).toBeCloseTo(89.7);
    expect(total(s([0, 1, 2, 2]), 50)).toBeCloseTo(53.4);
    expect(pass(s([0, 1, 2, 1]), 80)).toEqual([80, 70, null]);
    expect(checkChain(s([0, 1, 2, 1])).message).toMatch(/None/);
    expect(checkChain(s([1, 0, 2, 2])).message).toMatch(/91,80 €.*sin IVA/);
    expect(checkChain(s([0, 2, 1, 2])).message).toMatch(/90,75 €.*otra vez/);
    expect(checkChain(s([0, 0, 2, 2])).message).toMatch(/Falta sumar el IVA/);
  });

  it("bisiestos: hacen falta cuatro clases de año distintas", () => {
    const good = bools(8).filter((x) => checkTests(x).ok);
    expect(good.map((x) => YEARS.filter((_, k) => x[k]).join())).toEqual(["2000,2022,2024,2200", "2000,2022,2024,2100", "1996,2000,2022,2200", "1996,2000,2022,2100"]);
    expect([1900, 2000, 2023, 2024, 2100].map(leap)).toEqual([false, true, false, true, false]);
    const t = (...years: number[]) => YEARS.map((y) => years.includes(y));
    expect(checkTests(YEARS.map(() => true)).message).toMatch(/solo puedes usar 4/);
    expect(checkTests(t(1996, 2000, 2022)).message).toMatch(/versión A/);
    expect(checkTests(t(1996, 2022, 2100)).message).toMatch(/versión B/);
    expect(checkTests(t(1996, 2000, 2100)).message).toMatch(/versión C/);
  });

  it("pulsera: cuenta las subidas por encima del umbral", () => {
    const p = ([limit, when, loop]: number[]) => ({ limit, when, loop });
    expect(combos(3, 2, 3).filter((x) => checkPedo(p(x)).ok).map(key)).toEqual(["111"]);
    expect(count(p([1, 1, 1])).hits).toEqual([3, 9, 13, 18, 22]);
    expect(count(p([0, 1, 1])).hits).toHaveLength(7);
    expect(count(p([2, 1, 1])).hits).toHaveLength(3);
    expect(count(p([1, 1, 0])).hits).toHaveLength(6);
    expect(checkPedo(p([1, 1, 2])).message).toMatch(/índices de 0 a 24/);
    expect(checkPedo(p([1, 1, 0])).message).toMatch(/uno de más/);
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
