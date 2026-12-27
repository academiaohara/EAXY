import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { GATES, combinations, gateOut } from "@/components/lesson/notebook/interactivos/Puertas";
import L29, { acts, checkGreenhouse } from "@/components/lesson/notebook/tec3/L29SistemaControl";
import L30, { checkHeating, simulateHeating } from "@/components/lesson/notebook/tec3/L30Lazos";
import L31, { checkAdc, reading, stepDeg } from "@/components/lesson/notebook/tec3/L31Conversor";
import L32, { checkLogic, type Logic } from "@/components/lesson/notebook/tec3/L32Puertas";
import L33, { checkSiren, type Slots } from "@/components/lesson/notebook/tec3/L33LogicaControl";
import L34, { checkDoor, runDoor, type Program } from "@/components/lesson/notebook/tec3/L34Estados";
import L35, { checkBottles, rate, runLine, travel } from "@/components/lesson/notebook/tec3/L35Automatizacion";
import { LESSON_NOTEBOOKS, notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import solutions from "@/components/lesson/notebook/solutions.json";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);
const openAt = (id: string, page: number) => localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

/** [id, lección, número de hojas, slug]. */
const LESSONS = [
  ["tec3-29", L29, 4, "sistemas-control-entrada-proceso-salida-3eso"],
  ["tec3-30", L30, 4, "lazo-abierto-cerrado-3eso"],
  ["tec3-31", L31, 4, "senales-analogicas-digitales-adc-3eso"],
  ["tec3-32", L32, 4, "puertas-logicas-3eso"],
  ["tec3-33", L33, 4, "logica-control-tablas-verdad-3eso"],
  ["tec3-34", L34, 4, "automatismos-estados-programables-3eso"],
  ["tec3-35", L35, 5, "aplicaciones-domesticas-industriales-3eso"],
] as const;

const press = (name: RegExp | string) => fireEvent.keyDown(screen.getByRole("button", { name }), { key: "Enter" });
const check = () => {
  fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
  return screen.getByRole("status").getAttribute("data-correct");
};
/** Todas las combinaciones de índices con esos tamaños. */
const combos = (...sizes: number[]): number[][] => sizes.reduce<number[][]>((acc, size) => acc.flatMap((c) => Array.from({ length: size }, (_, k) => [...c, k])), [[]]);

describe("Tecnología 3.º ESO; 05 Control y automatización", () => {
  it("las siete lecciones del tema abren su libreta y están registradas", () => {
    for (const [id, , , slug] of LESSONS) {
      expect(notebookTopicForLesson(slug)).toBe(id);
      expect(LESSON_NOTEBOOKS).toContain(id);
    }
  });

  it("invernadero: sensor, regla y actuador", () => {
    expect(acts({ sensor: 2, rule: 1, out: 2 })).toEqual([false, true, true, false]);
    const valid = combos(3, 2, 4).filter(([sensor, rule, out]) => checkGreenhouse({ sensor, rule, out }).ok);
    expect(valid).toEqual([[2, 1, 2], [2, 1, 3]]);
    expect(checkGreenhouse({ sensor: 0, rule: 1, out: 2 }).message).toMatch(/Por la mañana hay 8 °C y el sistema actúa: la LDR/);
    expect(checkGreenhouse({ sensor: 2, rule: 0, out: 2 }).message).toMatch(/al revés/);
    expect(checkGreenhouse({ sensor: 2, rule: 1, out: 0 }).message).toMatch(/solo avisa/);
  });

  it("calefacción: el reloj no corrige y el margen reparte los arranques", () => {
    const valid = combos(4, 4).filter(([set, margin]) => checkHeating({ closed: true, timer: 0, set, margin }).ok);
    expect(valid).toEqual([[1, 1], [1, 2], [2, 1], [2, 2]]);
    for (const timer of [0, 1, 2]) expect(checkHeating({ closed: false, timer, set: 2, margin: 2 }).ok).toBe(false);
    expect(simulateHeating({ closed: true, timer: 0, set: 2, margin: 2 })).toMatchObject({ min: 20, max: 22, starts: 10 });
    expect(checkHeating({ closed: true, timer: 0, set: 2, margin: 0 }).message).toMatch(/arranca 82 veces/);
    expect(checkHeating({ closed: true, timer: 0, set: 1, margin: 3 }).message).toMatch(/margen es demasiado amplio/);
  });

  it("conversor: alcance, escalón y bits", () => {
    expect(stepDeg({ bits: 2, ref: 2 })).toBeCloseTo(0.488, 3);
    expect(reading({ bits: 1, ref: 0 }, 38)).toBeLessThan(25);
    const valid = combos(4, 3).filter(([bits, ref]) => checkAdc({ bits, ref }).ok);
    expect(valid).toEqual([[1, 1], [2, 1], [2, 2]]);
    expect(checkAdc({ bits: 2, ref: 0 }).message).toMatch(/clavada/);
    expect(checkAdc({ bits: 1, ref: 2 }).message).toMatch(/escalón son 1,95 °C/);
    expect(checkAdc({ bits: 3, ref: 1 }).message).toMatch(/Sobra precisión/);
  });

  it("puertas: tablas de verdad y circuitos equivalentes", () => {
    const table = GATES.map((g) => combinations(2).map(([a, b]) => Number(gateOut(g, a, b))).join(""));
    expect(table).toEqual(["0001", "0111", "0110", "1110", "1000"]);
    const valid = combos(5, 5, 2, 2, 2).filter(([g1, g2, a, b, c]) => checkLogic({ g1, g2, inv: [a === 1, b === 1, c === 1] } as Logic).ok);
    expect(valid).toEqual([[0, 0, 0, 0, 1], [1, 4, 1, 1, 0], [3, 4, 0, 0, 0], [4, 0, 1, 1, 1]]);
    expect(checkLogic({ g1: 0, g2: 0, inv: [false, false, false] }).message).toMatch(/aunque esté sobrecalentado/);
  });

  it("alarma: serie, paralelo y paréntesis", () => {
    const valid = combos(5, 5, 5, 5).filter((s) => checkSiren(s as Slots).ok);
    expect(valid).toHaveLength(12);
    expect(valid).toContainEqual([0, 2, 4, 3]);
    expect(checkSiren([0, 0, 3, 4]).message).toMatch(/sin ningún contacto/);
    expect(checkSiren([1, 0, 3, 4]).message).toMatch(/Desarmada, con la ventana abierta, la sirena suena/);
    expect(checkSiren([2, 0, 3, 0]).message).toMatch(/Armada, con la ventana abierta, la sirena se queda callada/);
  });

  it("garaje: solo dos programas funcionan y cada fallo se distingue", () => {
    const valid = combos(5, 5, 5, 5).filter((p) => checkDoor(p as Program).ok);
    expect(valid).toEqual([[1, 0, 2, 3], [1, 4, 2, 3]]);
    const cases: [Program, string][] = [
      [[2, 0, 2, 3], "a-medias"],
      [[4, 0, 2, 3], "fuerza-arriba"],
      [[1, 1, 2, 3], "se-cierra-ya"],
      [[1, 2, 2, 3], "no-cierra"],
      [[1, 0, 2, 0], "aplasta"],
      [[1, 0, 0, 3], "fuerza-abajo"],
      [[1, 0, 1, 3], "no-llega"],
    ];
    for (const [p, out] of cases) expect(runDoor(p)).toBe(out);
  });

  it("embotelladora: espera, cámara y producción", () => {
    expect([rate({ speed: 1, place: 0, delay: 0 }), travel({ speed: 1, place: 0, delay: 2 })]).toEqual([120, 60]);
    const valid = combos(3, 4, 4).filter(([speed, place, delay]) => checkBottles({ speed, place, delay }).ok);
    expect(valid).toEqual([[1, 0, 0], [1, 1, 1], [1, 2, 2], [1, 3, 3]]);
    expect(runLine({ speed: 2, place: 1, delay: 0 })).toBe("borrosa");
    expect(runLine({ speed: 0, place: 0, delay: 1 })).toBe("lenta");
    expect(checkBottles({ speed: 1, place: 1, delay: 0 }).message).toMatch(/Se adelanta y golpea una botella buena/);
    expect(checkBottles({ speed: 0, place: 1, delay: 0 }).message).toMatch(/hueco entre dos botellas/);
    expect(checkBottles({ speed: 1, place: 1, delay: 3 }).message).toMatch(/Llega tarde/);
  });

  it("las soluciones de ejemplo pasan el corrector", () => {
    const at = (id: string) => (solutions as unknown as Record<string, never>)[id] as never;
    expect(checkGreenhouse(at("tec3-29")).ok).toBe(true);
    expect(checkHeating(at("tec3-30")).ok).toBe(true);
    expect(checkAdc(at("tec3-31")).ok).toBe(true);
    expect(checkLogic(at("tec3-32")).ok).toBe(true);
    expect(checkSiren((at("tec3-33") as { slots: Slots }).slots).ok).toBe(true);
    expect(checkDoor((at("tec3-34") as { program: Program }).program).ok).toBe(true);
    expect(checkBottles(at("tec3-35")).ok).toBe(true);
  });

  it("cada hoja se dibuja en todos sus pasos y su título coincide con la pestaña", () => {
    for (const [id, Lesson, pages] of LESSONS) {
      for (let page = 0; page < pages; page += 1) {
        openAt(id, page);
        const { container } = render(<Lesson />);
        const heading = screen.getByRole("heading", { level: 2 }).textContent ?? "";
        expect(screen.getByRole("button", { name: new RegExp(`^Hoja ${page + 1}: `) })).toHaveAccessibleName(`Hoja ${page + 1}: ${heading}`);
        for (let k = 0; k < 6; k += 1) {
          expect(container.querySelector(".nb-graph")?.innerHTML).not.toMatch(/NaN|undefined|Infinity/);
          const next = screen.queryByRole("button", { name: "Paso siguiente" });
          if (!next || next.hasAttribute("disabled")) break;
          fireEvent.click(next);
        }
        cleanup();
      }
    }
  });

  it("ningún reto se aprueba sin mover el dibujo ni pide teclear un valor", () => {
    for (const [id, Lesson, pages] of LESSONS) {
      openAt(id, pages - 1);
      const { container } = render(<Lesson />);
      expect(screen.queryByRole("textbox")).toBeNull();
      expect(screen.queryByRole("slider")).toBeNull();
      expect(check()).toBe("false");
      expect(container.querySelector(".nb-graph")?.innerHTML).not.toMatch(/NaN|undefined|Infinity/);
      cleanup();
      localStorage.clear();
    }
  });

  it("los retos se montan y prueban con el teclado", () => {
    const play = (id: string, Lesson: () => React.ReactNode, page: number, names: (string | RegExp)[]) => {
      openAt(id, page);
      render(<Lesson />);
      names.forEach(press);
      expect(check()).toBe("true");
      cleanup();
    };
    play("tec3-29", L29, 3, ["entrada: Sensor de temperatura", "proceso: supera el umbral", "salida: ventilador"]);
    play("tec3-30", L30, 3, ["control: termostato", "consigna: 20 °C", "margen: 0,5 °C"]);
    play("tec3-31", L31, 3, ["bits: 10"]);
    play("tec3-32", L32, 3, ["puerta 1: NAND", "puerta 2: NOR"]);
    play("tec3-33", L33, 3, ["poner puerta", /^hueco 2/, "poner ventana", /^hueco 4/, "poner armada"]);
    play("tec3-34", L34, 3, ["evento: tope arriba", /^flecha 2/, "evento: 10 segundos", "elegir flecha 3", "evento: tope abajo", "elegir flecha 4", "evento: obstáculo"]);
    play("tec3-35", L35, 4, ["velocidad: 40 cm/s", "espera: 1,5 s"]);
  });
});
