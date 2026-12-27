import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import L40, { checkLift, kpa, push, WEIGHT } from "@/components/lesson/notebook/tec2b/L40Maquina";
import L41, { base, checkLoad, pull } from "@/components/lesson/notebook/tec2b/L41PlanoInclinado";
import L42, { checkShot, energy, force } from "@/components/lesson/notebook/tec2b/L42FuerzaVariable";
import L43, { checkCoaster, speed, stop } from "@/components/lesson/notebook/tec2b/L43Conservacion";
import L44, { checkWheel, rim, spin } from "@/components/lesson/notebook/tec2b/L44Inercia";
import L45, { balance, checkBath, final } from "@/components/lesson/notebook/tec2b/L45Calor";
import L46, { carPower, chain, checkHoist, drag, time } from "@/components/lesson/notebook/tec2b/L46Potencia";
import L47, { checkWell, hand, turns } from "@/components/lesson/notebook/tec2b/L47Par";
import L48, { checkPath, route, stage } from "@/components/lesson/notebook/tec2b/L48Gas";
import L49, { amps, checkPlant, head, power } from "@/components/lesson/notebook/tec2b/L49Electrica";
import { LESSON_NOTEBOOKS, notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import solutions from "@/components/lesson/notebook/solutions.json";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);
const openAt = (id: string, page: number) => localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

/** [id, lección, número de hojas, slug, teclas que resuelven el reto]. */
const LESSONS: [string, () => React.ReactNode, number, string, string[]][] = [
  ["tec2b-40", L40, 4, "maquina-sistema-internacional", ["presión: 4", "émbolo: 30"]],
  ["tec2b-41", L41, 4, "trabajo-plano-inclinado", ["rampa: 3,2", "cajas: 2"]],
  ["tec2b-42", L42, 4, "trabajo-fuerza-variable", ["muelle: 500", "compresión: 8"]],
  ["tec2b-43", L43, 4, "energia-cinetica-potencial", ["salida: 20", "freno: 32"]],
  ["tec2b-44", L44, 4, "energia-rotacion-inercia", ["forma: aro", "radio: 20", "giro: 200"]],
  ["tec2b-45", L45, 4, "calor-primer-principio", ["agua: 60", "temperatura: 20"]],
  ["tec2b-46", L46, 4, "potencia-rendimiento", ["motor: 4", "transmisión: correa"]],
  ["tec2b-47", L47, 4, "trabajo-rotacion-par", ["manivela: 30", "tambor: 10"]],
  ["tec2b-48", L48, 4, "transformaciones-gas", ["primera: isobárica", "segunda: isocora"]],
  ["tec2b-49", L49, 4, "potencia-electrica-hidraulica", ["salto: 40", "caudal: 1", "línea: 20 000"]],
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

describe("Tecnología Industrial II; 05 Principios generales de las máquinas", () => {
  it("las diez lecciones de la unidad abren su libreta y están registradas", () => {
    for (const [id, , , slug] of LESSONS) {
      expect(notebookTopicForLesson(slug)).toBe(id);
      expect(LESSON_NOTEBOOKS).toContain(id);
    }
  });

  it("elevador: peso en newtons, tubo y hueco", () => {
    const f = ([p, s]: number[]) => ({ p, s });
    expect(good([3, 4], (x) => checkLift(f(x)).ok)).toEqual(["12"]);
    expect([WEIGHT, push(f([1, 2])), kpa(f([1, 2])), kpa(f([2, 2]))]).toEqual([1078, 1176, 392, 588]);
    expect(checkLift(f([2, 2])).message).toMatch(/588 kPa.*Revienta/);
    expect(checkLift(f([0, 3])).message).toMatch(/no cabe en el hueco/);
    expect(checkLift(f([1, 1])).message).toMatch(/784 N y la moto pesa 1078 N/);
  });

  it("rampa: fuerza, sitio y carga por viaje", () => {
    const f = ([ramp, boxes]: number[]) => ({ ramp, boxes });
    expect(good([4, 3], (x) => checkLoad(f(x)).ok)).toEqual(["21"]);
    expect([0, 1, 2, 3].map((ramp) => pull(f([ramp, 1])))).toEqual([588, 392, 294, 196]);
    expect(base(f([2, 1]))).toBeCloseTo(3.1, 1);
    expect(checkLoad(f([3, 1])).message).toMatch(/no cabe/);
    expect(checkLoad(f([1, 1])).message).toMatch(/392 N y el cabrestante da 300 N/);
    expect(checkLoad(f([2, 0])).message).toMatch(/solo 60 kg por viaje/);
  });

  it("lanzador: la misma energía con menos fuerza", () => {
    const f = ([k, x]: number[]) => ({ k, x });
    expect(good([3, 3], (x) => checkShot(f(x)).ok)).toEqual(["02"]);
    expect([energy(f([2, 0])), force(f([2, 0]))]).toEqual([1.6, 80]);
    expect([energy(f([0, 2])), force(f([0, 2]))]).toEqual([1.6, 40]);
    expect(energy(f([2, 2]))).toBe(6.4);
    expect(checkShot(f([2, 0])).message).toMatch(/tirar con 80 N/);
    expect(checkShot(f([0, 0])).message).toMatch(/0,4 J y la bola se queda corta/);
    expect(checkShot(f([1, 1])).message).toMatch(/1,8 J y la bola se pasa/);
  });

  it("montaña rusa: cima, velocidad y freno", () => {
    const f = ([start, brake]: number[]) => ({ start, brake });
    expect(good([4, 4], (x) => checkCoaster(f(x)).ok)).toEqual(["22"]);
    expect([speed(f([2, 0])), stop(f([2, 0]))]).toEqual([64, 32]);
    expect(checkCoaster(f([0, 2])).message).toMatch(/vuelve atrás/);
    expect(checkCoaster(f([1, 2])).message).toMatch(/se queda parado/);
    expect(checkCoaster(f([3, 2])).message).toMatch(/75 km\/h/);
    expect(checkCoaster(f([2, 1])).message).toMatch(/Hacen falta 32 m y solo hay 24 m/);
    expect(checkCoaster(f([2, 3])).message).toMatch(/invade la estación/);
  });

  it("volante: energía sin que se rompa el borde", () => {
    const f = ([shape, r, w]: number[]) => ({ shape, r, w });
    expect(good([2, 3, 3], (x) => checkWheel(f(x)).ok)).toEqual(["111"]);
    expect([spin(f([1, 1, 1])), spin(f([0, 1, 1])), rim(f([1, 1, 1]))]).toEqual([8000, 4000, 40]);
    expect(checkWheel(f([1, 2, 1])).message).toMatch(/60 m\/s y el volante se rompe/);
    expect(checkWheel(f([0, 1, 1])).message).toMatch(/4000 J.*cerca del eje/);
    expect(checkWheel(f([1, 2, 0])).message).toMatch(/4500 J.*falta radio o velocidad/);
  });

  it("temple: reparto del calor entre el acero y el agua", () => {
    const f = ([m, t]: number[]) => ({ m, t });
    expect(good([4, 3], (x) => checkBath(f(x)).ok)).toEqual(["21"]);
    expect([0, 1, 2].map((m) => final(f([m, 1])))).toEqual([62, 41, 34]);
    expect(balance(23, 821, 400, 25)).toBeCloseTo(30, 1);
    expect(checkBath(f([1, 0])).message).toMatch(/se agrieta/);
    expect(checkBath(f([3, 1])).message).toMatch(/no caben/);
    expect(checkBath(f([1, 1])).message).toMatch(/41 °C. Hay poca agua/);
    expect(checkBath(f([2, 2])).message).toMatch(/Partiendo de 30 °C/);
  });

  it("montacargas: la potencia que llega a la cabina", () => {
    const f = ([motor, drive]: number[]) => ({ motor, drive });
    expect(good([3, 3], (x) => checkHoist(f(x)).ok)).toEqual(["11"]);
    expect(time(f([1, 1]))).toBe(19.6);
    expect(chain[4]).toBeCloseTo(19.7, 1);
    expect([carPower(60), carPower(120)].map((p) => Math.round(p * 10) / 10)).toEqual([5.3, 22.4]);
    expect(Math.round(drag(120))).toBe(476);
    expect(checkHoist(f([2, 0])).message).toMatch(/2,75 kW.*sinfín/);
    expect(checkHoist(f([0, 2])).message).toMatch(/Falta potencia/);
    expect(checkHoist(f([1, 2])).message).toMatch(/Sobra potencia/);
  });

  it("torno de pozo: fuerza, vueltas y sitio", () => {
    const f = ([crank, drum]: number[]) => ({ crank, drum });
    expect(good([3, 3], (x) => checkWell(f(x)).ok)).toEqual(["11"]);
    expect([hand(f([1, 1])), turns(f([1, 1]))]).toEqual([131, 9.5]);
    expect(checkWell(f([2, 1])).message).toMatch(/choca con el brocal/);
    expect(checkWell(f([1, 2])).message).toMatch(/196 N.*tambor es muy ancho/);
    expect(checkWell(f([0, 1])).message).toMatch(/196 N.*le falta brazo/);
    expect(checkWell(f([1, 0])).message).toMatch(/19,1 vueltas/);
  });

  it("gas: el trabajo depende del camino", () => {
    const f = ([one, two]: number[]) => ({ one, two });
    expect(good([4, 4], (x) => checkPath(f(x)).ok)).toEqual(["01"]);
    expect([[0, 1], [1, 0], [2, 1], [3, 1]].map((x) => route(f(x)).work)).toEqual([400, 200, 277, 242]);
    expect(stage(3, [1, 4]).end[1]).toBeCloseTo(1.52, 2);
    expect(checkPath(f([0, 0])).message).toMatch(/2 L y 4 bar/);
    expect(checkPath(f([1, 0])).message).toMatch(/200 J. Al bajar primero la presión/);
    expect(checkPath(f([3, 1])).message).toMatch(/242 J. La curva cae/);
  });

  it("minicentral: tubería, río, potencia y cable", () => {
    const f = ([h, fl, u]: number[]) => ({ h, f: fl, u });
    expect(good([3, 3, 3], (x) => checkPlant(f(x)).ok)).toEqual(["112"]);
    expect([head(f([1, 1, 2])), power(f([1, 1, 2])), amps(f([1, 1, 2]))]).toEqual([392, 314, 16]);
    expect(checkPlant(f([2, 0, 2])).message).toMatch(/784 kPa.*Revienta/);
    expect(checkPlant(f([0, 2, 2])).message).toMatch(/dejan seco el río/);
    expect(checkPlant(f([1, 0, 2])).message).toMatch(/157 kW/);
    expect(checkPlant(f([1, 1, 0])).message).toMatch(/785 A/);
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
