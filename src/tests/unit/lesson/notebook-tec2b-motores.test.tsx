import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import L50, { checkEngine, performance, useful } from "@/components/lesson/notebook/tec2b/L50Focos";
import L51, { carnot, checkFoci, limit } from "@/components/lesson/notebook/tec2b/L51Carnot";
import L52, { checkLoop } from "@/components/lesson/notebook/tec2b/L52Externa";
import L53, { brayton, checkTurbine, eta, given, net, spent } from "@/components/lesson/notebook/tec2b/L53Brayton";
import L54, { checkTiming } from "@/components/lesson/notebook/tec2b/L54Tiempos";
import L55, { checkMotor, diesel, otto, peak } from "@/components/lesson/notebook/tec2b/L55OttoDiesel";
import L56, { checkCar, kw, power } from "@/components/lesson/notebook/tec2b/L56PotenciaMotor";
import L57, { air, checkBoost, temperature } from "@/components/lesson/notebook/tec2b/L57Turbo";
import L58, { checkFreezer, cop, watts } from "@/components/lesson/notebook/tec2b/L58Frio";
import L59, { checkCircuit } from "@/components/lesson/notebook/tec2b/L59Frigorifico";
import L60, { checkHouse, factor, heating, warmth } from "@/components/lesson/notebook/tec2b/L60BombaCalor";
import L61, { checkPlant, electric, total, warm } from "@/components/lesson/notebook/tec2b/L61Cogeneracion";
import { LESSON_NOTEBOOKS, notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import solutions from "@/components/lesson/notebook/solutions.json";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);
const openAt = (id: string, page: number) => localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

/** [id, lección, número de hojas, slug, teclas que resuelven el reto]. */
const LESSONS: [string, () => React.ReactNode, number, string, string[]][] = [
  ["tec2b-50", L50, 4, "ciclos-reversibles-focos", ["entra: 500", "cedido: 300"]],
  ["tec2b-51", L51, 4, "ciclo-carnot", ["caliente: 700", "frío: 40"]],
  ["tec2b-52", L52, 4, "motores-combustion-externa", ["puesto 1: turbina", "puesto 2: condensador", "puesto 3: bomba"]],
  ["tec2b-53", L53, 4, "turbina-gas-brayton", ["presiones: 10", "gases: 1200"]],
  ["tec2b-54", L54, 4, "motor-alternativo-tiempos", ["tiempo 1: admisión", "tiempo 2: cerradas", "tiempo 3: cerradas", "tiempo 4: escape"]],
  ["tec2b-55", L55, 4, "ciclos-otto-diesel", ["combustible: gasóleo", "compresión: 18"]],
  ["tec2b-56", L56, 4, "potencia-rendimiento-motor", ["cilindros: 4", "giro: 4500"]],
  ["tec2b-57", L57, 4, "sobrealimentacion-turbocompresor", ["presión: 2", "intercooler: con"]],
  ["tec2b-58", L58, 4, "refrigeracion-carnot-eficiencia", ["placa: −25", "rejilla: 35"]],
  ["tec2b-59", L59, 4, "instalacion-frigorifica", ["baja: 2", "alta: 10"]],
  ["tec2b-60", L60, 4, "bomba-calor", ["válvula: invierno", "motor: 2", "agua: 35"]],
  ["tec2b-61", L61, 4, "eficiencia-energetica-cogeneracion-ti2", ["gas: 1000", "calor: papelera"]],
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

describe("Tecnología Industrial II; 06 Motores térmicos. Circuitos frigoríficos", () => {
  it("las doce lecciones de la unidad abren su libreta y están registradas", () => {
    for (const [id, , , slug] of LESSONS) {
      expect(notebookTopicForLesson(slug)).toBe(id);
      expect(LESSON_NOTEBOOKS).toContain(id);
    }
  });

  it("motor entre dos focos: trabajo, límite y calor cedido", () => {
    const f = ([hot, cold]: number[]) => ({ hot, cold });
    expect(good([4, 4], (x) => checkEngine(f(x)).ok)).toEqual(["22"]);
    expect([useful(f([2, 2])), performance(f([2, 2]))]).toEqual([200, 40]);
    expect(checkEngine(f([0, 2])).message).toMatch(/no queda nada/);
    expect(checkEngine(f([3, 2])).message).toMatch(/50 %.*nadie pasa del 45 %/);
    expect(checkEngine(f([3, 3])).message).toMatch(/solo evacua 320 MJ/);
    expect(checkEngine(f([1, 1])).message).toMatch(/400 − 250 = 150 MJ/);
  });

  it("Carnot: temperaturas en kelvin, tubos y río", () => {
    const f = ([hot, cold]: number[]) => ({ hot, cold });
    expect(good([4, 3], (x) => checkFoci(f(x)).ok)).toEqual(["21"]);
    expect(limit(f([2, 1]))).toBe(68);
    expect([[900, 20], [300, 40], [540, 90], [540, 40], [900, 40]].map(([h, c]) => Math.round(carnot(h, c)))).toEqual([75, 45, 55, 62, 73]);
    expect(checkFoci(f([2, 0])).message).toMatch(/río está a 15 °C/);
    expect(checkFoci(f([3, 1])).message).toMatch(/tubos pierden resistencia/);
    expect(checkFoci(f([2, 2])).message).toMatch(/63 %.*demasiado caliente/);
    expect(checkFoci(f([1, 1])).message).toMatch(/60 %.*Falta temperatura/);
  });

  it("Rankine: orden de los equipos", () => {
    const f = ([one, two, three]: number[]) => ({ one, two, three });
    expect(good([3, 3, 3], (x) => checkLoop(f(x)).ok)).toEqual(["120"]);
    expect(checkLoop(f([1, 1, 0])).message).toMatch(/no has puesto condensador/);
    expect(checkLoop(f([0, 1, 2])).message).toMatch(/solo mueve líquido/);
    expect(checkLoop(f([2, 0, 1])).message).toMatch(/sin haber trabajado/);
    expect(checkLoop(f([1, 0, 2])).message).toMatch(/pasarlo a líquido/);
  });

  it("Brayton: lo que queda al descontar el compresor", () => {
    const f = ([r, t]: number[]) => ({ r, t });
    expect(good([3, 3], (x) => checkTurbine(f(x)).ok)).toEqual(["11"]);
    expect([given(f([1, 1])), spent(f([1, 1])), net(f([1, 1])), eta(f([1, 1]))]).toEqual([710, 279, 431, 48]);
    expect(Math.round(brayton(5))).toBe(37);
    expect(checkTurbine(f([1, 2])).message).toMatch(/Se deforman/);
    expect(checkTurbine(f([0, 1])).message).toMatch(/37 %/);
    expect(checkTurbine(f([2, 1])).message).toMatch(/Comprimir tanto gasta demasiado/);
    expect(checkTurbine(f([1, 0])).message).toMatch(/poco calientes/);
  });

  it("cuatro tiempos: válvula abierta en cada uno", () => {
    const f = ([t1, t2, t3, t4]: number[]) => ({ t1, t2, t3, t4 });
    expect(good([3, 3, 3, 3], (x) => checkTiming(f(x)).ok)).toEqual(["0112"]);
    expect(checkTiming(f([1, 1, 1, 2])).message).toMatch(/no entra mezcla/);
    expect(checkTiming(f([2, 1, 1, 2])).message).toMatch(/aspira gases quemados/);
    expect(checkTiming(f([0, 0, 1, 2])).message).toMatch(/no se comprime/);
    expect(checkTiming(f([0, 1, 2, 2])).message).toMatch(/sin empujar/);
    expect(checkTiming(f([0, 1, 1, 0])).message).toMatch(/ensucian/);
    expect(checkTiming(f([0, 1, 1, 1])).message).toMatch(/no tienen salida/);
  });

  it("Otto y Diesel: compresión, encendido y rendimiento", () => {
    const f = ([fuel, r]: number[]) => ({ fuel, r });
    expect(good([2, 4], (x) => checkMotor(f(x)).ok)).toEqual(["12"]);
    expect([otto(10), diesel(10), diesel(18)].map(Math.round)).toEqual([60, 53, 63]);
    expect(peak(f([1, 2]))).toBe(57);
    expect(checkMotor(f([0, 1])).message).toMatch(/gasolina detona/);
    expect(checkMotor(f([1, 0])).message).toMatch(/no se inflama/);
    expect(checkMotor(f([1, 3])).message).toMatch(/76 bar/);
    expect(checkMotor(f([0, 0])).message).toMatch(/otro combustible/);
    expect(checkMotor(f([1, 1])).message).toMatch(/comprimir más/);
  });

  it("potencia: aire por segundo", () => {
    const f = ([cyl, rpm]: number[]) => ({ cyl, rpm });
    expect(good([4, 4], (x) => checkCar(f(x)).ok)).toEqual(["22"]);
    expect(power(3000, 2, 0.3)).toBeCloseTo(52.8, 1);
    expect(kw(f([2, 2]))).toBe(79);
    expect(checkCar(f([3, 1])).message).toMatch(/caben 4 cilindros/);
    expect(checkCar(f([1, 3])).message).toMatch(/demasiado deprisa/);
    expect(checkCar(f([2, 1])).message).toMatch(/da 53 kW/);
  });

  it("turbo: presión y temperatura del aire", () => {
    const f = ([bar, cooler]: number[]) => ({ bar, cooler });
    expect(good([4, 2], (x) => checkBoost(f(x)).ok)).toEqual(["21"]);
    expect([air(f([2, 0])), air(f([2, 1])), temperature(f([2, 0])), temperature(f([0, 1]))]).toEqual([1.5, 1.8, 115, 20]);
    expect(checkBoost(f([3, 1])).message).toMatch(/rompe los pistones/);
    expect(checkBoost(f([2, 0])).message).toMatch(/115 °C.*1,5 veces/);
    expect(checkBoost(f([1, 1])).message).toMatch(/1,4 veces el aire/);
    expect(checkBoost(f([0, 0])).message).toMatch(/Sin presión extra/);
  });

  it("congelador: sentido del calor y salto de temperatura", () => {
    const f = ([cold, hot]: number[]) => ({ cold, hot });
    expect(good([3, 3], (x) => checkFreezer(f(x)).ok)).toEqual(["11"]);
    expect([cop(23, 35), cop(-10, 28), cop(-25, 35)].map((x) => Math.round(x * 10) / 10)).toEqual([24.7, 6.9, 4.1]);
    expect(watts(f([1, 1]))).toBe(48);
    expect(checkFreezer(f([0, 1])).message).toMatch(/entraría en vez de salir/);
    expect(checkFreezer(f([1, 0])).message).toMatch(/sitio más caliente/);
    expect(checkFreezer(f([2, 1])).message).toMatch(/El foco frío está/);
    expect(checkFreezer(f([1, 2])).message).toMatch(/El foco caliente está/);
  });

  it("circuito frigorífico: las dos presiones", () => {
    const f = ([low, high]: number[]) => ({ low, high });
    expect(good([3, 3], (x) => checkCircuit(f(x)).ok)).toEqual(["11"]);
    expect(checkCircuit(f([2, 1])).message).toMatch(/9 °C, más caliente que la nevera/);
    expect(checkCircuit(f([1, 0])).message).toMatch(/16 °C, por debajo/);
    expect(checkCircuit(f([0, 1])).message).toMatch(/multiplicar la presión por 10/);
  });

  it("bomba de calor: válvula, motor y temperatura del agua", () => {
    const f = ([valve, motor, water]: number[]) => ({ valve, motor, water });
    expect(good([2, 3, 3], (x) => checkHouse(f(x)).ok)).toEqual(["110"]);
    expect([factor(f([1, 1, 0])), warmth(f([1, 1, 0]))]).toEqual([3.5, 7]);
    expect(heating(0, 35)).toBeCloseTo(3.52, 2);
    expect(checkHouse(f([0, 1, 0])).message).toMatch(/válvula está en verano/);
    expect(checkHouse(f([1, 2, 0])).message).toMatch(/Salta el automático/);
    expect(checkHouse(f([1, 1, 2])).message).toMatch(/4,2 kW y la casa pierde 6 kW/);
  });

  it("cogeneración: luz suficiente y calor con destino", () => {
    const f = ([fuel, place]: number[]) => ({ fuel, place });
    expect(good([3, 3], (x) => checkPlant(f(x)).ok)).toEqual(["12"]);
    expect([electric(f([1, 2])), warm(f([1, 2])), total(f([1, 2]))]).toEqual([350, 450, 80]);
    expect(checkPlant(f([1, 0])).message).toMatch(/se tiran al río/);
    expect(checkPlant(f([0, 2])).message).toMatch(/175 kW eléctricos/);
    expect(checkPlant(f([1, 1])).message).toMatch(/piscina solo usa 150 kW/);
    expect(checkPlant(f([2, 2])).message).toMatch(/60 %/);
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
