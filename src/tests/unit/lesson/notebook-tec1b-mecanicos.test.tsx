import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import L21, { checkPress, mobility } from "@/components/lesson/notebook/tec1b/L21Maquinas";
import L22, { checkDrive, drive } from "@/components/lesson/notebook/tec1b/L22Correas";
import L23, { checkClock, hourTurns, teeth } from "@/components/lesson/notebook/tec1b/L23Trenes";
import L24, { checkPeg, pull } from "@/components/lesson/notebook/tec1b/L24SinFin";
import L25, { checkCutter } from "@/components/lesson/notebook/tec1b/L25Transformacion";
import L26, { checkCrane, moments } from "@/components/lesson/notebook/tec1b/L26Palancas";
import L27, { checkLathe, cutSpeed } from "@/components/lesson/notebook/tec1b/L27Velocidad";
import L28, { checkScooter, scooter } from "@/components/lesson/notebook/tec1b/L28Potencia";
import L29, { bill, checkBelt, flow } from "@/components/lesson/notebook/tec1b/L29Rendimiento";
import L30, { checkWiper, pose, sweep, turns } from "@/components/lesson/notebook/tec1b/L30Analisis";
import { LESSON_NOTEBOOKS, notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import solutions from "@/components/lesson/notebook/solutions.json";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);
const openAt = (id: string, page: number) => localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

/** [id, lección, número de hojas, slug, teclas que resuelven el reto]. */
const LESSONS: [string, () => React.ReactNode, number, string, string[]][] = [
  ["tec1b-21", L21, 4, "maquinas-mecanismos-elementos", ["eje y manivela: girar", "manivela y biela: girar", "biela y émbolo: girar", "émbolo y bastidor: deslizar"]],
  ["tec1b-22", L22, 4, "poleas-correas-friccion", ["motor: 100 mm", "ventilador: 150 mm", "correa: cruzada"]],
  ["tec1b-23", L23, 4, "engranajes-trenes-engranajes", ["z1: 10", "z2: 30", "z3: 8", "z4: 32"]],
  ["tec1b-24", L24, 4, "cadenas-sin-fin-transmision", ["entradas: 1", "corona: 14", "eje: 3 mm"]],
  ["tec1b-25", L25, 4, "transformacion-movimiento", ["avance: cremall.", "altura: paso 2", "cuchilla: biela"]],
  ["tec1b-26", L26, 4, "palancas-poleas-equilibrio", ["contrapeso: 4 t", "distancia: 10 m"]],
  ["tec1b-27", L27, 4, "velocidad-lineal-angular", ["tramo de 20 mm: 1600", "tramo de 50 mm: 640", "tramo de 100 mm: 320"]],
  ["tec1b-28", L28, 4, "fuerza-par-potencia", ["motor: 500 W", "reducción: 7 : 1"]],
  ["tec1b-29", L29, 4, "rendimiento-perdidas-mecanicas", ["reparación: tensar la correa", "reparación: sinfín por engranajes"]],
  ["tec1b-30", L30, 4, "analisis-simulacion-mecanismos", ["manivela: 35 mm", "biela: 110 mm", "balancín: 50 mm"]],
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

describe("Tecnología e Ingeniería I; 03 Sistemas mecánicos", () => {
  it("las diez lecciones del tema abren su libreta y están registradas", () => {
    for (const [id, , , slug] of LESSONS) {
      expect(notebookTopicForLesson(slug)).toBe(id);
      expect(LESSON_NOTEBOOKS).toContain(id);
    }
  });

  it("prensa: tres articulaciones y una guía", () => {
    expect(combos(3, 3, 3, 3).filter((j) => checkPress(j).ok).map(key)).toEqual(["1112"]);
    expect([mobility([1, 1, 1, 2]), mobility([1, 1, 1, 0])]).toEqual([1, 0]);
    expect(checkPress([1, 1, 1, 0]).message).toMatch(/una unión soldada/);
    expect(checkPress([1, 1, 1, 1]).message).toMatch(/se balancea/);
    expect(checkPress([1, 2, 1, 2]).message).toMatch(/dos extremos/);
  });

  it("extractor: poleas grandes y correa cruzada", () => {
    const s = ([d1, d2, belt]: number[]) => ({ d1, d2, belt });
    expect(combos(3, 3, 2).filter((x) => checkDrive(s(x)).ok).map(key)).toEqual(["221"]);
    expect(drive(s([0, 0, 1])).rpm).toBeCloseTo(1000);
    expect(drive(s([0, 0, 1])).force).toBeCloseTo(350.1, 1);
    expect(drive(s([2, 2, 1])).force).toBeCloseTo(140.1, 1);
    expect(checkDrive(s([1, 1, 1])).message).toMatch(/233 N. Patina/);
    expect(checkDrive(s([2, 2, 0])).message).toMatch(/mismo sentido/);
    expect(checkDrive(s([0, 2, 0])).message).toMatch(/400 rpm/);
  });

  it("reloj: reducción de 12 y ejes alineados", () => {
    const t = ([z1, z2, z3, z4]: number[]) => ({ z1, z2, z3, z4 });
    expect(combos(3, 4, 3, 4).filter((x) => checkClock(t(x)).ok).map((x) => teeth(t(x)))).toEqual([
      [8, 32, 10, 30],
      [8, 36, 12, 32],
      [10, 30, 8, 32],
      [12, 32, 8, 36],
    ]);
    expect(hourTurns(t([0, 0, 0, 0]))).toBeCloseTo(4 / 3);
    expect(checkClock(t([0, 1, 1, 2])).message).toMatch(/suma 38 dientes y la segunda, 42/);
    expect(checkClock(t([0, 0, 0, 0])).message).toMatch(/da 1,33.*adelanta/);
  });

  it("clavija: recorrido corto y una sola entrada", () => {
    const p = ([starts, crown, post]: number[]) => ({ starts, crown, post });
    expect(combos(2, 4, 2).filter((x) => checkPeg(p(x)).ok).map(key)).toEqual(["010"]);
    expect(pull(p([0, 1, 0]))).toBeCloseTo(1.346, 3);
    expect(checkPeg(p([1, 3, 0])).message).toMatch(/1,26 mm.*se afloja sola/);
    expect(checkPeg(p([0, 3, 0])).message).toMatch(/19 vueltas/);
    expect(checkPeg(p([1, 0, 1])).message).toMatch(/no hay forma de afinar/);
  });

  it("cortadora: un mecanismo para cada movimiento", () => {
    expect(combos(4, 4, 4).filter((x) => checkCutter(x).ok).map(key)).toEqual(["130"]);
    expect(checkCutter([2, 3, 0]).message).toMatch(/50 mm\/s/);
    expect(checkCutter([1, 2, 0]).message).toMatch(/0,05 mm/);
    expect(checkCutter([1, 3, 1]).message).toMatch(/invertir el giro/);
  });

  it("grúa: el contrapeso compensa parte de la carga", () => {
    const c = ([mass, arm]: number[]) => ({ mass, arm });
    expect(combos(5, 3).filter((x) => checkCrane(c(x)).ok).map(key)).toEqual(["12", "21", "30"]);
    expect(moments(c([2, 1]))).toEqual({ back: 400, empty: -300, full: 300 });
    expect(checkCrane(c([0, 0])).message).toMatch(/540 kN·m/);
    expect(checkCrane(c([4, 2])).message).toMatch(/hacia atrás con 620/);
  });

  it("torno: menos vueltas cuanto más grueso", () => {
    expect(combos(4, 4, 4).filter((x) => checkLathe(x).ok).map(key)).toEqual(["321"]);
    expect(cutSpeed(50, 640)).toBeCloseTo(100.5, 1);
    expect(checkLathe([2, 2, 2]).message).toMatch(/cinco veces/);
    expect(checkLathe([3, 2, 2]).message).toMatch(/201 m\/min.*se quema/);
    expect(checkLathe([3, 1, 1]).message).toMatch(/50 m\/min. Es poco/);
  });

  it("patinete: potencia para subir y para correr", () => {
    const s = ([watts, ratio]: number[]) => ({ watts, ratio });
    expect(combos(3, 4).filter((x) => checkScooter(s(x)).ok).map(key)).toEqual(["21"]);
    expect(scooter(s([2, 1])).force).toBeCloseTo(111.4, 1);
    expect(scooter(s([2, 1])).top).toBeCloseTo(26.9, 1);
    expect(checkScooter(s([1, 2])).message).toMatch(/19 km\/h/);
    expect(checkScooter(s([2, 0])).message).toMatch(/80 N/);
  });

  it("cinta: primero la etapa que más pierde", () => {
    expect(bools(4).filter((on) => checkBelt(on).ok).map(key)).toEqual(["1100"]);
    expect(flow([false, false, false, false])[3]).toBeCloseTo(816);
    expect(flow([true, true, false, false])[3]).toBeCloseTo(1534.25);
    expect(bill([true, true, true, false])).toBe(330);
    expect(checkBelt([true, false, true, true]).message).toMatch(/el 35 %/);
    expect(checkBelt([false, true, true, false]).message).toMatch(/1474 W/);
    expect(checkBelt([true, true, false, true]).message).toMatch(/su aceite ya no hace falta/);
  });

  it("limpiaparabrisas: vuelta completa y barrido de 90°", () => {
    const b = ([crank, rod, rocker]: number[]) => ({ crank, rod, rocker });
    expect(combos(3, 3, 3).filter((x) => checkWiper(b(x)).ok).map(key)).toEqual(["111"]);
    expect(sweep(b([1, 1, 1]))).toBeCloseTo(90.1, 1);
    for (const x of combos(3, 3, 3).map(b)) {
      const angles = Array.from({ length: 720 }, (_, k) => pose(x, (k * Math.PI) / 360));
      expect(angles.every(Boolean)).toBe(turns(x));
      if (!turns(x)) continue;
      const rocker = angles.map((p) => ((Math.atan2(-p!.B[1], 120 - p!.B[0]) * 180) / Math.PI + 360) % 360);
      expect(Math.max(...rocker) - Math.min(...rocker)).toBeCloseTo(sweep(x)!, 1);
    }
    expect(checkWiper(b([2, 0, 0])).message).toMatch(/no es la barra más corta/);
    expect(checkWiper(b([1, 0, 1])).message).toMatch(/suman 155 mm; las otras dos, 130/);
    expect(checkWiper(b([0, 1, 2])).message).toMatch(/solo barre 36°/);
    expect(checkWiper(b([2, 1, 2])).message).toMatch(/101°/);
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
