import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import type { ReactNode } from "react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { LESSON_NOTEBOOKS, notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import solutions from "@/components/lesson/notebook/solutions.json";
import { notebookKey } from "@/components/lesson/notebook/state";
import { suction } from "@/components/lesson/notebook/tec2b/L79Presion";
import { freeAir, thrust } from "@/components/lesson/notebook/tec2b/L80Caudal";
import { airSpeed } from "@/components/lesson/notebook/tec2b/L82RedAire";
import { forward } from "@/components/lesson/notebook/tec2b/L84FuerzaConsumo";
import { pressForce } from "@/components/lesson/notebook/tec2b/L86Mandos";
import { inlet, mass } from "@/components/lesson/notebook/tec2b/L89Densidad";
import { visc } from "@/components/lesson/notebook/tec2b/L90Viscosidad";
import { flow, life, reynolds } from "@/components/lesson/notebook/tec2b/L91Aceite";
import { push, strokes } from "@/components/lesson/notebook/tec2b/L92Pascal";
import { drop } from "@/components/lesson/notebook/tec2b/L93Bernoulli";
import { loss, need } from "@/components/lesson/notebook/tec2b/L94Potencia";
import { pumpFlow } from "@/components/lesson/notebook/tec2b/L95Bombas";
import { back, load, out } from "@/components/lesson/notebook/tec2b/L97CilindroHidraulico";
import { residual } from "@/components/lesson/notebook/tec2b/L101Lazos";
import { over, settle } from "@/components/lesson/notebook/tec2b/L102Respuesta";
import { drift, total } from "@/components/lesson/notebook/tec2b/L105Bloques";
import { changes, column, pointing } from "@/components/lesson/notebook/tec2b/L107Routh";
import { levels } from "@/components/lesson/notebook/tec2b/L108Proporcional";
import { measure, response } from "@/components/lesson/notebook/tec2b/L109Pid";
import { jump } from "@/components/lesson/notebook/tec2b/L110Senales";
import { gauge, strain } from "@/components/lesson/notebook/tec2b/L115Galgas";
import { pulses, step } from "@/components/lesson/notebook/tec2b/L116Velocidad";
import { platinum } from "@/components/lesson/notebook/tec2b/L117PresionTemperatura";
import { dusk } from "@/components/lesson/notebook/tec2b/L118LuzError";
import { opOut } from "@/components/lesson/notebook/tec2b/L119Operacional";
import { weigh } from "@/components/lesson/notebook/tec2b/L121Binario";
import { buzzer } from "@/components/lesson/notebook/tec2b/L124Boole";
import { fullAdder } from "@/components/lesson/notebook/tec2b/L133Sumadores";
import { memory } from "@/components/lesson/notebook/tec2b/L134Memoria";
import { resetAt } from "@/components/lesson/notebook/tec2b/L137Contadores";
import { fanOn } from "@/components/lesson/notebook/tec2b/L140Temporizados";
import { peak } from "@/components/lesson/notebook/tec2b/L141ControlMotores";
import { freeSpots } from "@/components/lesson/notebook/tec2b/L142Cpu";
import { copies } from "@/components/lesson/notebook/tec2b/L143Celdas";
import { frame } from "@/components/lesson/notebook/tec2b/L145Video";
import { dropped } from "@/components/lesson/notebook/tec2b/L146Algoritmo";
import { chip } from "@/components/lesson/notebook/tec2b/L148Buses";
import { moves } from "@/components/lesson/notebook/tec2b/L154Pasos";
import { getCourseBySlug } from "@/content";

type Vals = Record<string, number>;
type Montada = (() => ReactNode) & {
  datos: { id: string; inicial: Vals; sizes: Vals; filas: readonly (readonly [string, string, string, readonly string[]])[]; toques: readonly (readonly [string, string, number])[]; check: (s: Vals) => { ok: boolean; message: string } };
};
const modules = import.meta.glob("../../../components/lesson/notebook/tec2b/L*.tsx", { eager: true }) as Record<string, { default: Montada }>;
/** Lecciones montadas con `crear` (unidades 8 a 14), en orden. */
const LESSONS = Object.values(modules)
  .map((m) => m.default)
  .filter((l) => l.datos)
  .sort((a, b) => Number(a.datos.id.slice(6)) - Number(b.datos.id.slice(6)))
  .map((l) => [l.datos.id, l] as const);
const SOL = solutions as unknown as Record<string, Vals>;

beforeEach(() => localStorage.clear());
afterEach(cleanup);
const RETO = 3;
const openAt = (id: string, page: number) => localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));
const press = (name: string) => fireEvent.keyDown(screen.getByRole("button", { name }), { key: "Enter" });
const check = () => {
  fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
  return screen.getByRole("status").getAttribute("data-correct");
};
const combos = (sizes: Vals) => Object.entries(sizes).reduce<Vals[]>((acc, [k, size]) => acc.flatMap((c) => Array.from({ length: size }, (_, v) => ({ ...c, [k]: v }))), [{}]);

describe("Tecnología Industrial II; unidades 8 a 14", () => {
  it("son las 77 lecciones, de la 79 a la 155, y están registradas", () => {
    expect(LESSONS.map(([id]) => id)).toEqual(Array.from({ length: 77 }, (_, k) => `tec2b-${79 + k}`));
    for (const [id] of LESSONS) expect(LESSON_NOTEBOOKS).toContain(id);
  });

  it("todas las lecciones de la asignatura abren una libreta distinta", () => {
    const course = getCourseBySlug("tecnologia-industrial-2-bachillerato")!;
    const slugs = course.modules.flatMap((t) => t.lessons.map((l) => l.interactiveSlug ?? ""));
    const ids = slugs.map((s) => notebookTopicForLesson(s));
    expect(slugs.filter((_, k) => !ids[k])).toEqual([]);
    expect(new Set(ids).size).toBe(155);
  });

  it.each(LESSONS)("%s: una sola solución y todos los fallos se explican", (id, { datos }) => {
    const all = combos(datos.sizes);
    expect(Object.keys(datos.sizes).sort()).toEqual(Object.keys(datos.inicial).sort());
    expect(all.filter((s) => datos.check(s).ok)).toEqual([expect.objectContaining(SOL[id])]);
    expect(datos.check(datos.inicial).ok).toBe(false);
    for (const s of all) {
      const { message } = datos.check(s);
      expect(message.length).toBeGreaterThan(20);
      expect(message).not.toMatch(/NaN|undefined|Infinity|\d\.\d{1,2}(?!\d)/);
    }
  });

  it.each(LESSONS)("%s: cada hoja se dibuja en todos sus pasos y su título coincide con la pestaña", (id, Lesson) => {
    for (let page = 0; page <= RETO; page += 1) {
      openAt(id, page);
      const { container } = render(<Lesson />);
      const heading = screen.getByRole("heading", { level: 2 }).textContent ?? "";
      expect(screen.getByRole("button", { name: new RegExp(`^Hoja ${page + 1}: `) })).toHaveAccessibleName(`Hoja ${page + 1}: ${heading}`);
      for (let k = 0; k < 6; k += 1) {
        expect(container.querySelectorAll(".nb-graph text, .nb-graph path, .nb-graph rect, .nb-graph circle").length).toBeGreaterThan(3);
        expect(container.querySelector(".nb-graph")?.innerHTML).not.toMatch(/NaN|undefined|Infinity|&nbsp;/);
        const next = screen.queryByRole("button", { name: "Paso siguiente" });
        if (!next || next.hasAttribute("disabled")) break;
        fireEvent.click(next);
      }
      cleanup();
    }
  });

  it.each(LESSONS)("%s: el reto se maneja en el dibujo, sin teclear valores, y al empezar no está resuelto", (id, Lesson) => {
    openAt(id, RETO);
    const { container } = render(<Lesson />);
    expect(screen.queryByRole("textbox")).toBeNull();
    expect(screen.queryByRole("slider")).toBeNull();
    for (const [, , name, options] of Lesson.datos.filas) for (const o of options) expect(screen.getByRole("button", { name: `${name}: ${o}` })).toBeInTheDocument();
    for (const [, name] of Lesson.datos.toques) expect(screen.getByRole("button", { name })).toBeInTheDocument();
    expect(check()).toBe("false");
    expect(container.querySelector(".nb-graph")?.innerHTML).not.toMatch(/NaN|undefined|Infinity/);
  });

  it.each(LESSONS)("%s: el reto se resuelve con el teclado", (id, Lesson) => {
    openAt(id, RETO);
    render(<Lesson />);
    const { filas, toques, inicial } = Lesson.datos;
    for (const [key, , name, options] of filas) if (inicial[key] !== SOL[id][key]) press(`${name}: ${options[SOL[id][key]]}`);
    for (const [key, name, states] of toques) for (let k = (SOL[id][key] - inicial[key] + states) % states; k > 0; k -= 1) press(name);
    expect(check()).toBe("true");
  });

  it.each(LESSONS)("%s: la solución de ejemplo pasa el corrector", (id, Lesson) => {
    openAt(id, RETO);
    localStorage.setItem(notebookKey(id), JSON.stringify(SOL[id]));
    render(<Lesson />);
    expect(check()).toBe("true");
  });

  it("neumática: ventosa, cilindros y tuberías", () => {
    expect(suction(100, 0.8)).toBeCloseTo(565.5, 1);
    expect(thrust(50)).toBeCloseTo(1178.1, 1);
    expect(freeAir(50, 0.5)).toBeCloseTo(412.3, 1);
    expect(airSpeed(32)).toBeCloseTo(6.22, 2);
    expect(forward(80, 6)).toBeCloseTo(2714.3, 1);
    expect(pressForce(6)).toBeCloseTo(1683.3, 1);
  });

  it("oleohidráulica: aceite, bomba, tubos y cilindro", () => {
    expect(mass(1100)).toBeCloseTo(990, 6);
    expect(inlet(1, 30)).toBeCloseTo(0.914, 3);
    expect(visc(46, 0.02, 40)).toBe(46);
    expect([life(60), life(70), life(80)]).toEqual([4000, 2000, 1000]);
    expect([Math.round(reynolds(5)), Math.round(flow(5))]).toEqual([1739, 60]);
    expect([push(5, 300), strokes(5, 300)]).toEqual([196, 86]);
    expect(drop(8)).toBeCloseTo(1.7, 1);
    expect(loss(25)).toBeCloseTo(1.66, 2);
    expect(need(25)).toBeCloseTo(17.01, 2);
    expect(pumpFlow(50)).toBeCloseTo(68.9, 1);
    expect(load(50)).toBeCloseTo(26507, 0);
    expect(out(50, 30)).toBeCloseTo(0.2546, 4);
    expect(back(50, 30)).toBeGreaterThan(out(50, 30));
  });

  it("control: error, respuesta, bloques, Routh y PID", () => {
    expect(residual(11)).toBe(0.5);
    expect(over(0.5)).toBeCloseTo(16.3, 1);
    expect([over(1.5), settle(0.5, 2)]).toEqual([0, 4]);
    expect([total(0, 4, 2.5), total(1, 4, 2.5)]).toEqual([10, 6.5]);
    expect(total(2, 1000, 0.2)).toBeCloseTo(4.975, 3);
    expect(drift(2, 1000, 0.2)).toBeCloseTo(0.495, 2);
    expect(column(8, 90)).toEqual([1, 8, 4.5, 100]);
    expect([changes([1, 2, 1, -6, 5]), changes(column(2, 90))]).toEqual([2, 2]);
    expect(pointing(90)).toBe(10);
    expect(levels(10, 52)).toEqual([52, 50]);
    expect(measure(response(1, 0, 0)).error).toBeCloseTo(50, 0);
    expect(measure(response(6, 12, 0)).peak).toBeGreaterThan(measure(response(6, 12, 0.5)).peak);
  });

  it("sensores: resolución, galga, impulsos, platino, LDR y operacional", () => {
    expect(jump(6)).toBeCloseTo(3.17, 2);
    expect(strain(50) * 1e6).toBeCloseTo(454.5, 1);
    expect(gauge(50, 4)).toBeCloseTo(9.09, 2);
    expect([pulses(100), step(100), dusk(10)]).toEqual([5000, 6, 20]);
    expect(platinum(300)).toBeCloseTo(215.5, 6);
    expect(opOut({ ent: 1, r: 1, v: 1 }).real).toBeCloseTo(4.5, 6);
  });

  it("lógica: pesos, tablas, sumador, memoria, contador, temporizadores y arranque", () => {
    expect(weigh([1, 0, 1, 1, 0, 1, 1, 1])).toBe(45.75);
    expect([0, 1, 2, 3, 4, 5, 6, 7].map(buzzer)).toEqual([0, 0, 0, 0, 0, 1, 1, 1]);
    expect([fullAdder(1, 1, 1), fullAdder(1, 1, 0), fullAdder(0, 1, 0)]).toEqual([[1, 1], [0, 1], [1, 0]]);
    expect(memory([0, 1, 0, 0, 0], [0, 0, 0, 1, 0])).toEqual([0, 1, 1, 0, 0]);
    expect([resetAt({ g: 0, q3: 1, q2: 1, q1: 0, q0: 0 }), resetAt({ g: 1, q3: 1, q2: 0, q1: 1, q0: 0 })]).toEqual([12, 2]);
    expect([5, 15, 39, 45].map((t) => fanOn({ a: 0, ca: 0, b: 2, cb: 1 }, t))).toEqual([false, true, true, false]);
    expect([peak(0, true), peak(1, false)].map((v) => Math.round(v * 10) / 10)).toEqual([6, 2.3]);
  });

  it("ordenador y autómatas: programa, memoria, imagen, contador, buses y válvulas", () => {
    expect(freeSpots({ c: 0, e: 1, s: 0 })).toBe(31);
    expect(copies({ p1: 0, p2: 1, p3: 2 })).toEqual([[7, 4, 7], [4, 4, 7], [4, 7, 7]]);
    expect([frame(0, 1), frame(1, 1), frame(2, 0)]).toEqual([600, 937.5, 768]);
    expect([dropped({ i: 0, p: 2, f: 0 }), dropped({ i: 0, p: 0, f: 1 }), dropped({ i: 1, p: 1, f: 0 })]).toEqual([24, 25, null]);
    expect(chip({ m: 1, n: 1 })).toEqual({ kb: 1024, reads: 2, pins: 36 });
    expect(moves({ y1: 2, y2: 0, y3: 0, y4: 1 })).toEqual({ a: true, b: true, c: true, pelea: false });
    expect(moves({ y1: 2, y2: 0, y3: 0, y4: 2 })).toEqual({ a: true, b: true, c: false, pelea: true });
  });
});
