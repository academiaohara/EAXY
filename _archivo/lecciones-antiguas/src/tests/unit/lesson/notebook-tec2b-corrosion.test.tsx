import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import L32, { checkChisel, chisel } from "@/components/lesson/notebook/tec2b/L32Temple";
import L33, { checkSpring, hitsNose } from "@/components/lesson/notebook/tec2b/L33CurvasTtt";
import L34, { checkRoute } from "@/components/lesson/notebook/tec2b/L34Recocidos";
import L35, { cam, checkCam } from "@/components/lesson/notebook/tec2b/L35Termoquimicos";
import L36, { checkPair, volts } from "@/components/lesson/notebook/tec2b/L36PilaCorrosion";
import L37, { checkPlate, layer, zinc } from "@/components/lesson/notebook/tec2b/L37NernstFaraday";
import L38, { checkTank, spots } from "@/components/lesson/notebook/tec2b/L38Proteccion";
import L39, { checkPump, left, OXIDES, ratio } from "@/components/lesson/notebook/tec2b/L39Desgaste";
import { LESSON_NOTEBOOKS, notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import solutions from "@/components/lesson/notebook/solutions.json";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);
const openAt = (id: string, page: number) => localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

/** [id, lección, número de hojas, slug, teclas que resuelven el reto]. */
const LESSONS: [string, () => React.ReactNode, number, string, string[]][] = [
  ["tec2b-32", L32, 4, "temple-martensita", ["carbono: 0,6", "calentar: 830", "enfriar: agua"]],
  ["tec2b-33", L33, 4, "curvas-ttt-templabilidad", ["bajada: 0,5", "baño: 320", "espera: 1000"]],
  ["tec2b-34", L34, 4, "recocido-normalizado-revenido", ["tras la forja: normalizado", "tras el torno, primero: temple", "tras el torno, después: revenido"]],
  ["tec2b-35", L35, 4, "tratamientos-termoquimicos", ["acero: con Al y Cr", "gas: amoníaco", "horno: 510", "después: nada"]],
  ["tec2b-36", L36, 4, "corrosion-pila-electroquimica", ["pila 1, metal: cobre", "pila 1, electrones: salen del Fe", "pila 2, metal: cinc"]],
  ["tec2b-37", L37, 4, "nernst-faraday-corrosion", ["polo: negativo", "intensidad: 10", "tiempo: 35"]],
  ["tec2b-38", L38, 4, "tipos-corrosion-proteccion", ["fondo: cónico", "unión: soldada", "recubrimiento: cinc", "grifo: con aislante"]],
  ["tec2b-39", L39, 4, "oxidacion-degradacion-desgaste", ["altura: 4", "velocidad: 1500"]],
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

describe("Tecnología Industrial II; 04 Tratamientos térmicos y superficiales. Corrosión", () => {
  it("las ocho lecciones de la unidad abren su libreta y están registradas", () => {
    for (const [id, , , slug] of LESSONS) {
      expect(notebookTopicForLesson(slug)).toBe(id);
      expect(LESSON_NOTEBOOKS).toContain(id);
    }
  });

  it("formón: austenita, enfriamiento rápido y el carbono justo", () => {
    const f = ([c, oven, cool]: number[]) => ({ c, oven, cool });
    expect(good([4, 3, 3], (x) => checkChisel(f(x)).ok)).toEqual(["212"]);
    expect([0, 1, 2, 3].map((c) => chisel(f([c, 1, 2])).hrc)).toEqual([47, 60, 65, 65]);
    expect(checkChisel(f([2, 0, 2])).message).toMatch(/no se forma austenita/);
    expect(checkChisel(f([2, 2, 2])).message).toMatch(/granos de austenita crecen/);
    expect(checkChisel(f([2, 1, 0])).message).toMatch(/perlita, que es blanda/);
    expect(checkChisel(f([2, 1, 1])).message).toMatch(/perlita fina/);
    expect(checkChisel(f([1, 1, 2])).message).toMatch(/0,4 % de carbono solo llega a 60 HRC/);
    expect(checkChisel(f([3, 1, 2])).message).toMatch(/austenita sin transformar/);
  });

  it("muelle: esquivar la nariz y esperar a que acabe la bainita", () => {
    const m = ([reach, bath, hold]: number[]) => ({ reach, bath, hold });
    expect(good([3, 3, 4], (x) => checkSpring(m(x)).ok)).toEqual(["012"]);
    expect([0, 1, 2].map((reach) => [0, 1, 2].map((bath) => hitsNose(m([reach, bath, 2]))))).toEqual([[false, false, false], [true, true, true], [true, true, true]]);
    expect(checkSpring(m([1, 1, 2])).message).toMatch(/Tardar 5 s/);
    expect(checkSpring(m([0, 0, 2])).message).toMatch(/zona de la perlita/);
    expect(checkSpring(m([0, 2, 2])).message).toMatch(/martensita, dura pero frágil/);
    expect(checkSpring(m([0, 1, 0])).message).toMatch(/no ha empezado/);
    expect(checkSpring(m([0, 1, 1])).message).toMatch(/solo se ha transformado una parte/);
    expect(checkSpring(m([0, 1, 3])).message).toMatch(/casi 3 horas/);
  });

  it("eje: normalizar, templar y revenir, en ese orden", () => {
    const e = ([a, b, c]: number[]) => ({ a, b, c });
    expect(good([4, 4, 4], (x) => checkRoute(e(x)).ok)).toEqual(["123"]);
    expect(checkRoute(e([2, 2, 3])).message).toMatch(/no se puede mecanizar/);
    expect(checkRoute(e([3, 2, 3])).message).toMatch(/todavía no lo ha habido/);
    expect(checkRoute(e([0, 2, 3])).message).toMatch(/grano sale grueso/);
    expect(checkRoute(e([1, 3, 0])).message).toMatch(/no hay temple/);
    expect(checkRoute(e([1, 3, 2])).message).toMatch(/recién templado/);
    expect(checkRoute(e([1, 2, 1])).message).toMatch(/El normalizado vuelve a formar austenita/);
  });

  it("leva: nitrurar sin formar austenita", () => {
    const l = ([steel, gas, heat, after]: number[]) => ({ steel, gas, heat, after });
    expect(good([2, 3, 3, 2], (x) => checkCam(l(x)).ok)).toEqual(["1110"]);
    expect(cam(l([1, 1, 1, 0]))).toEqual({ hv: 1100, warp: 3 });
    expect(cam(l([0, 2, 2, 1]))).toEqual({ hv: 750, warp: 40 });
    expect(checkCam(l([1, 0, 1, 0])).message).toMatch(/muy estable/);
    expect(checkCam(l([1, 2, 1, 0])).message).toMatch(/aporta carbono/);
    expect(checkCam(l([1, 1, 0, 0])).message).toMatch(/apenas se descompone/);
    expect(checkCam(l([1, 1, 2, 0])).message).toMatch(/pasa a austenita/);
    expect(checkCam(l([1, 1, 1, 1])).message).toMatch(/ya era dura/);
    expect(checkCam(l([0, 1, 1, 0])).message).toMatch(/450 HV/);
  });

  it("pilas: el hierro se corroe con el cobre y se salva con el cinc", () => {
    const p = ([ma, da, mb, db]: number[]) => ({ ma, da, mb, db });
    expect(good([4, 2, 4, 2], (x) => checkPair(p(x)).ok)).toEqual(["3011"]);
    expect([0, 1, 2, 3].map(volts)).toEqual([1.22, 0.32, 0.3, 0.78]);
    expect(checkPair(p([1, 1, 1, 1])).message).toMatch(/pila 1, el cinc tiene menos potencial/);
    expect(checkPair(p([2, 0, 1, 1])).message).toMatch(/hay 0,30 V.*marcar 0,78 V/);
    expect(checkPair(p([3, 1, 1, 1])).message).toMatch(/van al revés/);
    expect(checkPair(p([3, 0, 3, 0])).message).toMatch(/pila 2, el cobre tiene más potencial.*había que salvarlo/);
  });

  it("cincado: polo, densidad de corriente y carga", () => {
    const c = ([pole, amps, mins]: number[]) => ({ pole, amps, mins });
    expect(good([2, 3, 3], (x) => checkPlate(c(x)).ok)).toEqual(["111"]);
    expect(zinc(10, 3600)).toBeCloseTo(12.2, 1);
    expect(zinc(10, 2100)).toBeCloseTo(7.1, 1);
    expect([0, 1, 2].map((k) => layer(c([1, 1, k])))).toEqual([10, 20, 40]);
    expect(checkPlate(c([0, 1, 1])).message).toMatch(/se disuelve/);
    expect(checkPlate(c([1, 2, 0])).message).toMatch(/4 A\/dm².*quemado/);
    expect(checkPlate(c([1, 1, 0])).message).toMatch(/10 µm de cinc. Falta/);
    expect(checkPlate(c([1, 0, 2])).message).toMatch(/70 minutos/);
  });

  it("depósito: sin rendijas, charcos, estaño rayado ni contacto con el latón", () => {
    const d = ([bottom, join, coat, tap]: number[]) => ({ bottom, join, coat, tap });
    expect(good([2, 2, 3, 2], (x) => checkTank(d(x)).ok)).toEqual(["1121"]);
    expect(spots(d([0, 0, 0, 0]))).toEqual(["chapa", "unión", "fondo", "grifo"]);
    expect(checkTank(d([1, 1, 0, 1])).message).toMatch(/uniforme/);
    expect(checkTank(d([1, 1, 1, 1])).message).toMatch(/más deprisa que sin estaño/);
    expect(checkTank(d([1, 0, 2, 1])).message).toMatch(/aireación diferencial/);
    expect(checkTank(d([0, 1, 2, 1])).message).toMatch(/estancada/);
    expect(checkTank(d([1, 1, 2, 0])).message).toMatch(/dos metales distintos/);
  });

  it("bomba: caudal, presión en el rodete y crecida", () => {
    const b = ([speed, height]: number[]) => ({ speed, height });
    expect(good([3, 4], (x) => checkPump(b(x)).ok)).toEqual(["12"]);
    expect(left(b([1, 2]))).toBe(4);
    expect(OXIDES.map((o) => Math.round(ratio(o) * 100) / 100)).toEqual([0.81, 1.28, 2.12]);
    expect(checkPump(b([1, 3])).message).toMatch(/crecida cubre el motor/);
    expect(checkPump(b([2, 2])).message).toMatch(/A tanta velocidad/);
    expect(checkPump(b([1, 0])).message).toMatch(/ya no queda presión.*demasiado alta/);
    expect(checkPump(b([0, 2])).message).toMatch(/solo salen 20/);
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
