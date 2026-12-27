import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import L50, { checkPlan, costs } from "@/components/lesson/notebook/tec1b/L50Automatizacion";
import L51, { checkTank, settle } from "@/components/lesson/notebook/tec1b/L51Estructura";
import L52, { checkRig, measure } from "@/components/lesson/notebook/tec1b/L52Sensores";
import L53, { checkGate, gate } from "@/components/lesson/notebook/tec1b/L53Actuadores";
import L54, { beam, checkLight } from "@/components/lesson/notebook/tec1b/L54Controladores";
import L55, { checkLamp, night, threshold } from "@/components/lesson/notebook/tec1b/L55Senales";
import L56, { ROWS, checkWiring, motor, wanted } from "@/components/lesson/notebook/tec1b/L56Logica";
import L57, { checkPilot, sail } from "@/components/lesson/notebook/tec1b/L57Lazo";
import L58, { checkLift, trial } from "@/components/lesson/notebook/tec1b/L58Procesos";
import L59, { checkTrip, travel } from "@/components/lesson/notebook/tec1b/L59Robotica";
import { LESSON_NOTEBOOKS, notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import solutions from "@/components/lesson/notebook/solutions.json";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);
const openAt = (id: string, page: number) => localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

/** [id, lección, número de hojas, slug, teclas que resuelven el reto]. */
const LESSONS: [string, () => React.ReactNode, number, string, string[]][] = [
  ["tec1b-50", L50, 4, "fundamentos-automatizacion", ["a medida: manual", "de deporte: semi", "de sol: automática"]],
  ["tec1b-51", L51, 4, "estructura-sistema-control", ["sensor: agua", "error: r − y", "calentador: el relé"]],
  ["tec1b-52", L52, 4, "sensores-transductores", ["sonda: termopar K", "amplificar: × 100", "corregir: −8 °C"]],
  ["tec1b-53", L53, 4, "actuadores-elementos-salida", ["reductora: 1:200", "conectar: puente H", "cortar: 5 A"]],
  ["tec1b-54", L54, 4, "controladores-programables", ["sensor: A0", "foco: ~9", "potencia: 40 %"]],
  ["tec1b-55", L55, 4, "senales-analogicas-digitales", ["encender: 1,5 V", "apagar: 3 V"]],
  ["tec1b-56", L56, 4, "logica-control-automatismos", ["cuchilla: directa", "primera puerta: O", "segunda puerta: Y"]],
  ["tec1b-57", L57, 4, "lazo-abierto-cerrado-control", ["timón: con brújula", "fuerza: 1,5", "mirar: 1 s"]],
  ["tec1b-58", L58, 4, "automatizacion-procesos-secuencias", ["contacto: cerrada", "freno: un muelle", "al volver: espera orden"]],
  ["tec1b-59", L59, 4, "robotica-simulacion-aplicaciones", ["repetir: 3 veces", "avanzar: 2 cas.", "girar: izquierda", "vueltas: 1,25"]],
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

describe("Tecnología e Ingeniería I; 06 Sistemas automáticos y control", () => {
  it("las diez lecciones del tema abren su libreta y están registradas", () => {
    for (const [id, , , slug] of LESSONS) {
      expect(notebookTopicForLesson(slug)).toBe(id);
      expect(LESSON_NOTEBOOKS).toContain(id);
    }
  });

  it("taller: cada cantidad pide su forma de fabricar", () => {
    const p = ([a, b, c]: number[]) => ({ a, b, c });
    expect(good([3, 3, 3], (x) => checkPlan(p(x)).ok)).toEqual(["012"]);
    expect(costs(p([0, 1, 2]))).toEqual([360, 9000, 45000]);
    expect(checkPlan(p([2, 0, 0])).message).toMatch(/60 000 gafas de sol/);
    expect(checkPlan(p([1, 1, 2])).message).toMatch(/78 € cada una/);
    expect(checkPlan(p([0, 1, 1])).message).toMatch(/0,50 €/);
    expect(checkPlan(p([0, 2, 2])).message).toMatch(/gafas de deporte/);
  });

  it("acuario: el sensor mide el agua, el error es r − y y la energía viene del relé", () => {
    const t = ([probe, error, feed]: number[]) => ({ probe, error, feed });
    expect(good([3, 2, 2], (x) => checkTank(t(x)).ok)).toEqual(["101"]);
    expect(settle(t([2, 0, 1]))).toBe(32);
    expect(checkTank(t([1, 0, 0])).message).toMatch(/0,1 W/);
    expect(checkTank(t([1, 1, 1])).message).toMatch(/−7/);
    expect(checkTank(t([0, 0, 1])).message).toMatch(/se queda a 19 °C/);
    expect(checkTank(t([2, 0, 1])).message).toMatch(/sube a 32 °C/);
  });

  it("horno: el termopar, por cien y corregido", () => {
    const r = ([probe, gain, shift]: number[]) => ({ probe, gain, shift });
    expect(good([3, 3, 3], (x) => checkRig(r(x)).ok)).toEqual(["210"]);
    expect(measure(r([2, 1, 0])).top).toBeCloseTo(4920);
    expect(measure(r([2, 1, 0])).step).toBeCloseTo(1.19, 2);
    expect(measure(r([2, 0, 0])).step).toBeCloseTo(11.9, 1);
    expect(5000 / (0.041 * 1000)).toBeCloseTo(122, 0);
    expect(checkRig(r([1, 1, 0])).message).toMatch(/850 °C/);
    expect(checkRig(r([2, 2, 0])).message).toMatch(/49 V/);
    expect(checkRig(r([2, 0, 0])).message).toMatch(/0,49 V.*12 °C/);
    expect(checkRig(r([2, 1, 2])).message).toMatch(/marca 116/);
  });

  it("barrera: par, tiempo, dos sentidos y protección", () => {
    const g = ([ratio, drive, limit]: number[]) => ({ ratio, drive, limit });
    expect(good([3, 3, 3], (x) => checkGate(g(x)).ok)).toEqual(["121"]);
    expect(gate(g([1, 2, 1]))).toEqual({ torque: 40, secs: 1 });
    expect(gate(g([2, 2, 1]))).toEqual({ torque: 200, secs: 5 });
    expect(checkGate(g([0, 2, 1])).message).toMatch(/da 10 N·m/);
    expect(checkGate(g([2, 2, 1])).message).toMatch(/tarda 5 s/);
    expect(checkGate(g([1, 1, 1])).message).toMatch(/ya no baja/);
    expect(checkGate(g([1, 2, 0])).message).toMatch(/corta a los 2/);
    expect(checkGate(g([1, 2, 2])).message).toMatch(/pide 12 A/);
  });

  it("faro: entrada analógica, salida PWM y potencia media", () => {
    const l = ([eye, lamp, duty]: number[]) => ({ eye, lamp, duty });
    expect(good([3, 3, 3], (x) => checkLight(l(x)).ok)).toEqual(["021"]);
    expect(beam(l([0, 2, 1])).reach).toBeCloseTo(18.97, 2);
    expect(beam(l([0, 2, 1])).hours).toBe(5);
    expect(beam(l([0, 1, 0])).hours).toBe(2);
    expect(checkLight(l([1, 2, 1])).message).toMatch(/entrada analógica/);
    expect(checkLight(l([0, 0, 1])).message).toMatch(/A1 es una entrada/);
    expect(checkLight(l([0, 1, 1])).message).toMatch(/2 h/);
    expect(checkLight(l([0, 2, 0])).message).toMatch(/solo alumbras 9 m/);
  });

  it("farola: el margen entre umbrales supera su propia luz", () => {
    const l = ([on, off]: number[]) => ({ on, off });
    expect(good([3, 4], (x) => checkLamp(l(x)).ok)).toEqual(["12"]);
    expect(night(l([1, 2])).changes).toBe(2);
    expect(night(l([1, 1])).changes).toBeGreaterThan(2);
    expect(checkLamp(l([1, 1])).message).toMatch(/Parpadea/);
    expect(checkLamp(l([2, 1])).message).toMatch(/no hay margen/);
    expect(checkLamp(l([0, 2])).message).toMatch(/a oscuras/);
    expect(checkLamp(l([2, 3])).message).toMatch(/luz de sobra/);
    expect(checkLamp(l([1, 3])).message).toMatch(/plena luz/);
    const flips = (a: number[]) => a.filter((v, k) => k > 0 && v !== a[k - 1]).length;
    expect(flips(threshold(2.5, 2.5))).toBeGreaterThan(1);
    expect(flips(threshold(3, 2))).toBe(1);
  });

  it("cortacésped: sentado, o con la cuchilla parada y el freno puesto", () => {
    const w = ([inv, one, two]: number[]) => ({ inv, one, two });
    expect(good([2, 2, 2], (x) => checkWiring(w(x)).ok)).toEqual(["101"]);
    expect(ROWS.map((r) => Number(wanted(r))).join("")).toBe("01001111");
    expect(ROWS.every((r) => motor(w([1, 0, 1]), r) === wanted(r))).toBe(true);
    expect(checkWiring(w([0, 1, 1])).message).toMatch(/Peligro/);
    expect(checkWiring(w([1, 0, 0])).message).toMatch(/Sentado tiene que bastar/);
    expect(checkWiring(w([1, 1, 1])).message).toMatch(/Peligro/);
  });

  it("velero: medir el rumbo y corregir bastante sin llegar tarde", () => {
    const p = ([mode, gain, every]: number[]) => ({ mode, gain, every });
    expect(good([2, 3, 3], (x) => checkPilot(p(x)).ok)).toEqual(["110", "111", "120"]);
    expect(sail(p([1, 1, 0])).side).toBeLessThan(sail(p([1, 0, 0])).side);
    expect(checkPilot(p([0, 1, 0])).message).toMatch(/da vueltas/);
    expect(checkPilot(p([1, 0, 0])).message).toMatch(/el viento gana/);
    expect(checkPilot(p([1, 2, 1])).message).toMatch(/zigzag/);
    expect(checkPilot(p([1, 1, 2])).message).toMatch(/espera 30 s/);
  });

  it("montacargas: cualquier avería lo deja quieto", () => {
    const l = ([door, brake, back]: number[]) => ({ door, brake, back });
    expect(good([2, 2, 2], (x) => checkLift(l(x)).ok)).toEqual(["111"]);
    expect(trial(l([0, 1, 1]))).toEqual({ open: true, cable: false, dark: true, back: true });
    expect(checkLift(l([1, 0, 1])).message).toMatch(/cae con la carga/);
    expect(checkLift(l([0, 1, 1])).message).toMatch(/cable del contacto cortado/);
    expect(checkLift(l([1, 1, 0])).message).toMatch(/arranca sin avisar/);
  });

  it("robot: el camino llega a la muestra si se compensa la arena", () => {
    const t = ([repeat, ahead, side, wheel]: number[]) => ({ repeat, ahead, side, wheel });
    expect(good([3, 3, 2, 3], (x) => checkTrip(t(x)).ok)).toEqual(["1101"]);
    expect(travel(t([1, 1, 0, 1])).miss).toBeCloseTo(0);
    expect(travel(t([1, 1, 0, 0]), 1).miss).toBeCloseTo(0);
    expect(checkTrip(t([1, 1, 0, 0])).message).toMatch(/la rueda patina/);
    expect(checkTrip(t([1, 1, 0, 2])).message).toMatch(/se pasa/);
    expect(checkTrip(t([1, 1, 1, 1])).message).toMatch(/hacia el sur/);
    expect(checkTrip(t([1, 2, 0, 1])).message).toMatch(/roca/);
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
