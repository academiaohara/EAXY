import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import L62, { checkCompasses } from "@/components/lesson/notebook/tec2b/L62Imanes";
import L63, { checkBars, field, force, push } from "@/components/lesson/notebook/tec2b/L63Hilos";
import L64, { checkMagnet, hit, radius } from "@/components/lesson/notebook/tec2b/L64Fuerza";
import L65, { checkLoop4 } from "@/components/lesson/notebook/tec2b/L65Espira";
import L66, { checkTorch, emf, volts } from "@/components/lesson/notebook/tec2b/L66Induccion";
import L67, { back, checkHoist, rpm } from "@/components/lesson/notebook/tec2b/L67MotorCC";
import L68, { checkWiring, currents } from "@/components/lesson/notebook/tec2b/L68Conexiones";
import L69, { balance, checkBelt, shunt } from "@/components/lesson/notebook/tec2b/L69Curvas";
import L70, { checkStarter, surge } from "@/components/lesson/notebook/tec2b/L70ArranqueCC";
import L71, { checkSignal, rms } from "@/components/lesson/notebook/tec2b/L71Alterna";
import L72, { amps, checkFilter, xc, xl } from "@/components/lesson/notebook/tec2b/L72Impedancia";
import L73, { checkPlug, sum } from "@/components/lesson/notebook/tec2b/L73Potencias";
import L74, { checkBank, cos, line } from "@/components/lesson/notebook/tec2b/L74Condensadores";
import L75, { checkOven, solve } from "@/components/lesson/notebook/tec2b/L75Trifasica";
import L76, { checkCrane, rotor, sync } from "@/components/lesson/notebook/tec2b/L76Giratorio";
import L77, { checkPlate, torque, winding } from "@/components/lesson/notebook/tec2b/L77Placa";
import L78, { checkSaw, peak } from "@/components/lesson/notebook/tec2b/L78ArranqueCA";
import { LESSON_NOTEBOOKS, notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import solutions from "@/components/lesson/notebook/solutions.json";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);
const openAt = (id: string, page: number) => localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

/** [id, lección, número de hojas, slug, teclas que resuelven el reto]. */
const LESSONS: [string, () => React.ReactNode, number, string, string[]][] = [
  ["tec2b-62", L62, 4, "magnetismo-imanes-oersted", ["brújula de arriba: girar", "brújula de arriba: girar", "brújula de arriba: girar", "brújula de abajo: girar", "brújula de la izquierda: girar", "brújula de la izquierda: girar"]],
  ["tec2b-63", L63, 4, "campo-induccion-biot-savart", ["separación: 80", "tramo: 1"]],
  ["tec2b-64", L64, 4, "fuerza-lorentz-conductor", ["campo: 2", "sentido: entra"]],
  ["tec2b-65", L65, 4, "espira-momento-motor", ["posición 2: ninguna", "posición 3: entra", "posición 4: ninguna"]],
  ["tec2b-66", L66, 4, "induccion-faraday-lenz", ["espiras: 400", "tiempo: 0,1"]],
  ["tec2b-67", L67, 4, "motor-cc-constitucion", ["tensión: 250", "cajas: 2"]],
  ["tec2b-68", L68, 4, "motor-cc-tipos-conexion", ["conexión: en derivación", "inductor: 200"]],
  ["tec2b-69", L69, 4, "motor-cc-curvas-balance", ["corriente: 20", "rodamientos: nuevos"]],
  ["tec2b-70", L70, 4, "motor-cc-arranque-regulacion", ["momento 1: 3", "momento 2: 1,5", "momento 3: 0"]],
  ["tec2b-71", L71, 4, "senal-alterna-desfase-ti2", ["pico: 325", "periodo: 20", "corriente: después"]],
  ["tec2b-72", L72, 4, "impedancia-circuitos-rlc-ti2", ["condensador: 100", "resistencia: 10"]],
  ["tec2b-73", L73, 4, "potencias-activa-reactiva-aparente-ti2", ["torno: quitar", "compresor: enchufar"]],
  ["tec2b-74", L74, 4, "correccion-factor-potencia-ti2", ["conexión: en paralelo", "condensadores: poner uno", "condensadores: poner uno"]],
  ["tec2b-75", L75, 4, "sistemas-trifasicos-resolucion-ti2", ["conexión: triángulo", "resistencia: 46"]],
  ["tec2b-76", L76, 4, "motor-trifasico-campo-giratorio", ["polos: 6", "fases: 1, 2, 3"]],
  ["tec2b-77", L77, 4, "motor-trifasico-conexion-balance", ["red de 230, conexión: triángulo", "red de 230, relé: 18", "red de 400, relé: 10,4"]],
  ["tec2b-78", L78, 4, "motor-trifasico-arranque-monofasico", ["inicio: estrella", "cambio: 1350", "sierra: sin cortar"]],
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

describe("Tecnología Industrial II; 07 Magnetismo y electricidad. Motores eléctricos", () => {
  it("las diecisiete lecciones de la unidad abren su libreta y están registradas", () => {
    for (const [id, , , slug] of LESSONS) {
      expect(notebookTopicForLesson(slug)).toBe(id);
      expect(LESSON_NOTEBOOKS).toContain(id);
    }
  });

  it("brújulas: el campo rodea el hilo", () => {
    const f = ([up, right, down, left]: number[]) => ({ up, right, down, left });
    expect(good([4, 4, 4, 4], (x) => checkCompasses(f(x)).ok)).toEqual(["3012"]);
    expect(checkCompasses(f([1, 2, 3, 0])).message).toMatch(/en el sentido del reloj/);
    expect(checkCompasses(f([0, 0, 0, 0])).message).toMatch(/de arriba señala hacia fuera del hilo/);
    expect(checkCompasses(f([2, 0, 1, 2])).message).toMatch(/señala al hilo/);
    expect(checkCompasses(f([3, 2, 1, 2])).message).toMatch(/de la derecha señala a abajo, al revés/);
  });

  it("dos corrientes: campo, fuerza y barras de un cuadro", () => {
    const f = ([gap, span]: number[]) => ({ gap, span });
    expect(good([4, 3], (x) => checkBars(f(x)).ok)).toEqual(["21"]);
    expect(field(50, 10)).toBeCloseTo(100, 6);
    expect(push(20, 20, 1.5, 1)).toBeCloseTo(0.12, 6);
    expect(push(10000, 10000, 2, 40)).toBeCloseTo(1000, 6);
    expect(force(f([2, 1]))).toBe(250);
    expect(checkBars(f([3, 1])).message).toMatch(/no caben/);
    expect(checkBars(f([2, 0])).message).toMatch(/son 5 apoyos/);
    expect(checkBars(f([1, 1])).message).toMatch(/500 N/);
  });

  it("protón en un imán: sentido y radio", () => {
    const f = ([b, way]: number[]) => ({ b, way });
    expect(good([4, 2], (x) => checkMagnet(f(x)).ok)).toEqual(["21"]);
    expect(radius(8e6, 2)).toBeCloseTo(4.175, 3);
    expect(hit(f([1, 1]))).toBe(16.7);
    expect(checkMagnet(f([2, 0])).message).toMatch(/hacia abajo/);
    expect(checkMagnet(f([1, 1])).message).toMatch(/demasiado abierta/);
    expect(checkMagnet(f([3, 1])).message).toMatch(/demasiado cerrada/);
  });

  it("espira: corriente en cada posición", () => {
    const f = ([p1, p2, p3, p4]: number[]) => ({ p1, p2, p3, p4 });
    expect(good([3, 3, 3, 3], (x) => checkLoop4(f(x)).ok)).toEqual(["0121"]);
    expect(checkLoop4(f([0, 0, 2, 1])).message).toMatch(/hacia fuera/);
    expect(checkLoop4(f([1, 1, 2, 1])).message).toMatch(/momento es máximo/);
    expect(checkLoop4(f([2, 1, 2, 1])).message).toMatch(/baja el lado izquierdo/);
    expect(checkLoop4(f([0, 1, 0, 1])).message).toMatch(/sube el lado derecho/);
  });

  it("linterna de agitar: espiras y rapidez", () => {
    const f = ([turns, time]: number[]) => ({ turns, time });
    expect(good([4, 4], (x) => checkTorch(f(x)).ok)).toEqual(["22"]);
    expect(emf(200, 2, 0.1)).toBeCloseTo(4, 6);
    expect(volts(f([2, 2]))).toBe(8);
    expect(checkTorch(f([3, 1])).message).toMatch(/caben 500 espiras/);
    expect(checkTorch(f([1, 3])).message).toMatch(/demasiado rápido/);
    expect(checkTorch(f([1, 2])).message).toMatch(/dan 4 V/);
  });

  it("montacargas: corriente, fuerza contraelectromotriz y giro", () => {
    const f = ([u, boxes]: number[]) => ({ u, boxes });
    expect(good([3, 4], (x) => checkHoist(f(x)).ok)).toEqual(["21"]);
    expect([back(f([2, 1])), rpm(f([2, 1]))]).toEqual([230, 1500]);
    expect(checkHoist(f([2, 2])).message).toMatch(/15 A/);
    expect(checkHoist(f([2, 0])).message).toMatch(/al menos 2/);
    expect(checkHoist(f([1, 1])).message).toMatch(/180 V.*1174 rpm/);
  });

  it("conexión del inductor", () => {
    const f = ([kind, wire]: number[]) => ({ kind, wire });
    expect(good([2, 3], (x) => checkWiring(f(x)).ok)).toEqual(["12"]);
    expect(currents(f([1, 2]))).toEqual({ ex: 1, arm: 10, all: 11 });
    expect(checkWiring(f([1, 0])).message).toMatch(/50 A.*60 A/);
    expect(checkWiring(f([0, 0])).message).toMatch(/cambia esa corriente/);
    expect(checkWiring(f([0, 2])).message).toMatch(/solo circulan 0,2 A/);
  });

  it("balance de un motor derivación", () => {
    const f = ([amps, bearing]: number[]) => ({ amps, bearing });
    expect(good([4, 2], (x) => checkBelt(f(x)).ok)).toEqual(["21"]);
    expect(balance(f([2, 1]))).toMatchObject({ taken: 3000, coil: 150, arm: 361, fixed: 150, useful: 2339, eta: 78 });
    expect(Math.round(shunt(15))).toBe(1327);
    expect(checkBelt(f([3, 1])).message).toMatch(/841 W.*75 %/);
    expect(checkBelt(f([2, 0])).message).toMatch(/rodamientos gastados/);
    expect(checkBelt(f([3, 0])).message).toMatch(/68 %/);
    expect(checkBelt(f([1, 1])).message).toMatch(/entrega 1119 W/);
  });

  it("reóstato de arranque por pasos", () => {
    const f = ([s1, s2, s3]: number[]) => ({ s1, s2, s3 });
    expect(good([3, 3, 3], (x) => checkStarter(f(x)).ok)).toEqual(["210"]);
    expect([surge(0, 0), surge(0, 2), surge(1, 1), surge(2, 0)]).toEqual([500, 71, 68, 40]);
    expect(checkStarter(f([1, 1, 0])).message).toMatch(/Parado, con 1,5 Ω pasan 125 A/);
    expect(checkStarter(f([2, 2, 0])).message).toMatch(/A medio giro, con 3 Ω solo pasan 39 A/);
    expect(checkStarter(f([2, 1, 1])).message).toMatch(/A giro normal.*10 A/);
  });

  it("señal de la red con una bobina", () => {
    const f = ([peak, period, shift]: number[]) => ({ peak, period, shift });
    expect(good([3, 3, 3], (x) => checkSignal(f(x)).ok)).toEqual(["212"]);
    expect(rms(325)).toBe(230);
    expect(checkSignal(f([2, 0, 2])).message).toMatch(/100 ciclos/);
    expect(checkSignal(f([1, 1, 2])).message).toMatch(/163 V eficaces/);
    expect(checkSignal(f([0, 1, 2])).message).toMatch(/115 V/);
    expect(checkSignal(f([2, 1, 1])).message).toMatch(/resistencia/);
    expect(checkSignal(f([2, 1, 0])).message).toMatch(/condensador/);
  });

  it("filtro en resonancia", () => {
    const f = ([c, r]: number[]) => ({ c, r });
    expect(good([4, 3], (x) => checkFilter(f(x)).ok)).toEqual(["21"]);
    expect([xl(50, 0.2), xc(50, 50), xl(50, 0.1), xc(50, 100)].map(Math.round)).toEqual([63, 64, 31, 32]);
    expect(amps(f([2, 1]))).toBe(1);
    expect(checkFilter(f([0, 1])).message).toMatch(/127 Ω.*gana el condensador/);
    expect(checkFilter(f([3, 1])).message).toMatch(/gana la bobina/);
    expect(checkFilter(f([2, 0])).message).toMatch(/son 2 A/);
  });

  it("toma de un taller: activa y aparente", () => {
    const f = ([a, b, c, d]: number[]) => ({ a, b, c, d });
    expect(good([2, 2, 2, 2], (x) => checkPlug(f(x)).ok)).toEqual(["1010"]);
    expect(sum(f([1, 0, 1, 0]))).toEqual({ p: 3200, r: 1600, s: 3578 });
    expect(checkPlug(f([0, 0, 0, 0])).message).toMatch(/nada enchufado/);
    expect(checkPlug(f([1, 1, 0, 0])).message).toMatch(/parecen caber.*3795 VA/);
    expect(checkPlug(f([1, 0, 0, 1])).message).toMatch(/solo 2900 W/);
    expect(checkPlug(f([1, 1, 1, 1])).message).toMatch(/^Suman 5700 W y 4000 var/);
  });

  it("condensadores: ni pocos ni demasiados", () => {
    const f = ([count, way]: number[]) => ({ count, way });
    expect(good([6, 2], (x) => checkBank(f(x)).ok)).toEqual(["31"]);
    expect([line(6), line(0), cos(f([0, 1])), cos(f([2, 1]))]).toEqual([43.5, 34.8, 0.8, 0.97]);
    expect(checkBank(f([3, 0])).message).toMatch(/En serie/);
    expect(checkBank(f([1, 1])).message).toMatch(/aún pone 4/);
    expect(checkBank(f([4, 1])).message).toMatch(/sobran 2 kvar/);
    expect(checkBank(f([0, 0])).message).toMatch(/Sin condensadores/);
  });

  it("horno trifásico en estrella o en triángulo", () => {
    const f = ([kind, ohm]: number[]) => ({ kind, ohm });
    expect(good([2, 3], (x) => checkOven(f(x)).ok)).toEqual(["11"]);
    expect(solve(f([1, 1]))).toEqual({ volts: 400, phase: 8.7, line: 15.1, kw: 10.4 });
    expect(solve(f([0, 0]))).toEqual({ volts: 231, phase: 10, line: 10, kw: 7 });
    expect(checkOven(f([1, 0])).message).toMatch(/30,1 A y salta/);
    expect(checkOven(f([1, 2])).message).toMatch(/5,2 kW/);
  });

  it("motor de una grúa: polos y orden de las fases", () => {
    const f = ([poles, order]: number[]) => ({ poles, order });
    expect(good([4, 2], (x) => checkCrane(f(x)).ok)).toEqual(["20"]);
    expect([sync(50, 4), sync(60, 2), rotor(f([2, 0]))]).toEqual([1500, 3600, 950]);
    expect(checkCrane(f([2, 1])).message).toMatch(/gira a la izquierda/);
    expect(checkCrane(f([1, 0])).message).toMatch(/demasiado deprisa/);
    expect(checkCrane(f([3, 0])).message).toMatch(/demasiado despacio/);
  });

  it("placa de un motor en dos redes", () => {
    const f = ([a, ra, b, rb]: number[]) => ({ a, ra, b, rb });
    expect(good([2, 3, 2, 3], (x) => checkPlate(f(x)).ok)).toEqual(["1201"]);
    expect([winding(0, 0), winding(0, 1), winding(1, 0), winding(1, 1)]).toEqual([133, 230, 231, 400]);
    expect(torque(1000, 0.7) / torque(1000)).toBeCloseTo(0.49, 6);
    expect(torque(1447)).toBeCloseTo(18, 0);
    expect(checkPlate(f([0, 2, 0, 1])).message).toMatch(/133 V/);
    expect(checkPlate(f([1, 2, 1, 1])).message).toMatch(/se quema/);
    expect(checkPlate(f([1, 1, 0, 1])).message).toMatch(/sin motivo/);
    expect(checkPlate(f([1, 2, 0, 2])).message).toMatch(/sin que saltara/);
  });

  it("arranque estrella-triángulo de una sierra", () => {
    const f = ([start, swap, load]: number[]) => ({ start, swap, load });
    expect(good([2, 3, 2], (x) => checkSaw(f(x)).ok)).toEqual(["011"]);
    expect([peak(f([1, 1, 1])), peak(f([0, 0, 1])), peak(f([0, 1, 1])), peak(f([0, 2, 1]))]).toEqual([60, 58, 24, 20]);
    expect(checkSaw(f([1, 1, 1])).message).toMatch(/seis veces/);
    expect(checkSaw(f([0, 1, 0])).message).toMatch(/ni se mueve/);
    expect(checkSaw(f([0, 0, 1])).message).toMatch(/salta a 58 A/);
    expect(checkSaw(f([0, 2, 1])).message).toMatch(/se cala/);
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
