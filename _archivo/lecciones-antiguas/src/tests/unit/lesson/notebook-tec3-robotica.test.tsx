import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import L36, { checkBlink, runBlink } from "@/components/lesson/notebook/tec3/L36Placa";
import L37, { checkButton, readPin } from "@/components/lesson/notebook/tec3/L37Pulsadores";
import L38, { checkWatering } from "@/components/lesson/notebook/tec3/L38SensoresAnalogicos";
import L39, { angleOf, checkArm } from "@/components/lesson/notebook/tec3/L39Servos";
import L40, { checkCart, motorMove } from "@/components/lesson/notebook/tec3/L40PuenteH";
import L41, { checkFollower, runFollower } from "@/components/lesson/notebook/tec3/L41SeguidorLinea";
import L42, { braking, checkDrive, runDrive } from "@/components/lesson/notebook/tec3/L42Ultrasonidos";
import L43, { checkRepair, runTests } from "@/components/lesson/notebook/tec3/L43Depuracion";
import { LESSON_NOTEBOOKS, notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import solutions from "@/components/lesson/notebook/solutions.json";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);
const openAt = (id: string, page: number) => localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

/** [id, lección, número de hojas, slug]. */
const LESSONS = [
  ["tec3-36", L36, 4, "programar-placa-setup-loop-3eso"],
  ["tec3-37", L37, 5, "entradas-digitales-pulsadores-3eso"],
  ["tec3-38", L38, 4, "lectura-sensores-analogicos-3eso"],
  ["tec3-39", L39, 4, "pwm-motores-servos-3eso"],
  ["tec3-40", L40, 4, "puente-h-sentido-giro-3eso"],
  ["tec3-41", L41, 4, "robot-seguidor-linea-3eso"],
  ["tec3-42", L42, 4, "robot-ultrasonidos-obstaculos-3eso"],
  ["tec3-43", L43, 4, "pruebas-depuracion-robot-3eso"],
] as const;

const press = (name: RegExp | string) => fireEvent.keyDown(screen.getByRole("button", { name }), { key: "Enter" });
const check = () => {
  fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
  return screen.getByRole("status").getAttribute("data-correct");
};
/** Todas las combinaciones de índices con esos tamaños. */
const combos = (...sizes: number[]): number[][] => sizes.reduce<number[][]>((acc, size) => acc.flatMap((c) => Array.from({ length: size }, (_, k) => [...c, k])), [[]]);

describe("Tecnología 3.º ESO; 06 Programación y robótica", () => {
  it("las ocho lecciones del tema abren su libreta y están registradas", () => {
    for (const [id, , , slug] of LESSONS) {
      expect(notebookTopicForLesson(slug)).toBe(id);
      expect(LESSON_NOTEBOOKS).toContain(id);
    }
  });

  it("faro: pin de salida, esperas y ritmo", () => {
    const valid = combos(7, 7, 7, 7, 7).filter((p) => checkBlink(p).ok);
    expect(valid).toHaveLength(12);
    expect(valid.every((p) => p[0] === 1)).toBe(true);
    expect(runBlink([1, 2, 4, 3, 5])).toMatchObject({ on: 500, off: 1000 });
    expect(checkBlink([0, 2, 4, 3, 5]).message).toMatch(/pin 13 es una salida/);
    expect(checkBlink([1, 2, 3, 0, 0]).message).toMatch(/Sin esperas/);
    expect(checkBlink([1, 2, 4, 3, 0]).message).toMatch(/siempre encendido/);
    expect(checkBlink([1, 2, 5, 3, 4]).message).toMatch(/Luce 1 s y descansa 0,5 s/);
  });

  it("pulsador: reposo, cortocircuito y lectura", () => {
    const valid = combos(4, 4, 2).filter(([up, down, when]) => checkButton({ up, down, when }).ok);
    expect(valid).toEqual([[2, 3, 0], [3, 2, 1]]);
    expect(readPin({ up: 3, down: 0 }, false)).toBe("flota");
    expect(checkButton({ up: 1, down: 3, when: 0 }).message).toMatch(/Al pulsar, los 5 V .*cortocircuito/);
    expect(checkButton({ up: 3, down: 0, when: 1 }).message).toMatch(/suelto, el pin queda al aire/);
    expect(checkButton({ up: 2, down: 3, when: 1 }).message).toMatch(/luce al revés/);
  });

  it("riego: pin analógico, comparación y umbral", () => {
    const valid = combos(2, 2, 5).filter(([pin, sign, limit]) => checkWatering({ pin, sign, limit }).ok);
    expect(valid).toEqual([[1, 1, 2], [1, 1, 3]]);
    expect(checkWatering({ pin: 0, sign: 1, limit: 2 }).message).toMatch(/Riega todas/);
    expect(checkWatering({ pin: 1, sign: 0, limit: 2 }).message).toMatch(/al revés/);
    expect(checkWatering({ pin: 1, sign: 1, limit: 1 }).message).toMatch(/maceta C está seca, da 350 y se queda sin agua. El umbral es demasiado bajo/);
    expect(checkWatering({ pin: 1, sign: 1, limit: 4 }).message).toMatch(/maceta B está húmeda, da 540 y se riega/);
  });

  it("brazo: pulsos, agarre y cajas", () => {
    expect([1, 1.25, 1.5, 2].map(angleOf)).toEqual([0, 45, 90, 180]);
    const valid = combos(8, 8, 8, 8).filter((p) => checkArm(p).ok);
    expect(valid).toEqual([[2, 6, 4, 7], [2, 6, 5, 7]]);
    expect(checkArm([3, 6, 5, 7]).message).toMatch(/se cierra a 90°.*Agarra el aire/);
    expect(checkArm([2, 6, 5, 0]).message).toMatch(/no abre la pinza/);
    expect(checkArm([2, 6, 3, 7]).message).toMatch(/cae a 90°/);
  });

  it("puente en H: 16 combinaciones y tres fases", () => {
    const moves = Array.from({ length: 16 }, (_, m) => motorMove(m));
    const count = (m: string) => moves.filter((x) => x === m).length;
    expect([count("adelante"), count("atras"), count("freno"), count("corto"), count("libre")]).toEqual([1, 1, 2, 7, 5]);
    const valid = combos(16, 16, 16).filter((p) => checkCart(p).ok);
    expect(valid).toEqual([[9, 5, 6], [9, 10, 6]]);
    expect(checkCart([3, 0, 0]).message).toMatch(/Fase 1: .*cortocircuito/);
    expect(checkCart([9, 0, 6]).message).toMatch(/inercia/);
  });

  it("seguidor: las reglas correctas funcionan salvo a velocidad rápida", () => {
    const rules = [0, 1, 2, 3];
    expect([0, 1, 2].map((speed) => runFollower({ rules, speed }).outcome)).toEqual(["bien", "bien", "sale"]);
    expect(checkFollower({ rules, speed: 2 }).message).toMatch(/va tan rápido/);
    expect(runFollower({ rules: [0, 2, 1, 3], speed: 0 }).outcome).toBe("sale");
    expect(runFollower({ rules: [3, 1, 2, 3], speed: 0 }).outcome).toBe("quieto");
    expect(runFollower({ rules: [0, 1, 2, 0], speed: 0 }).outcome).toBe("pasa");
  });

  it("ultrasonidos: frenada, giro y tiempo", () => {
    expect([20, 40, 60].map(braking)).toEqual([4, 12, 24]);
    const valid = combos(3, 4, 2).filter(([speed, limit, side]) => checkDrive({ speed, limit, side }).ok);
    expect(valid).toEqual([[1, 1, 0], [1, 2, 0], [2, 2, 0], [2, 3, 0]]);
    expect(runDrive({ speed: 2, limit: 1, side: 0 })).toBe("choca");
    expect(runDrive({ speed: 1, limit: 3, side: 0 })).toBe("esquina");
    expect(runDrive({ speed: 1, limit: 1, side: 1 })).toBe("cerrado");
    expect(runDrive({ speed: 0, limit: 0, side: 0 })).toBe("lento");
  });

  it("depuración: dos averías y un umbral", () => {
    const valid = combos(2, 2, 2, 2, 2, 4).filter((c) => checkRepair({ fixes: c.slice(0, 5).map((v) => v === 1), limit: c[5] }).ok);
    expect(valid).toEqual([[1, 0, 0, 1, 0, 1], [1, 0, 0, 1, 0, 2]]);
    const fixes = [true, false, false, true, false];
    expect(runTests({ fixes, limit: 3 })).toEqual([true, true, true, true, false]);
    expect(checkRepair({ fixes: [true, true, false, true, false], limit: 1 }).message).toMatch(/3 reparaciones/);
    expect(checkRepair({ fixes: [false, false, false, true, false], limit: 1 }).message).toMatch(/curva a la izquierda/);
  });

  it("las soluciones de ejemplo pasan el corrector", () => {
    const at = (id: string) => (solutions as unknown as Record<string, never>)[id] as never;
    expect(checkBlink((at("tec3-36") as { prog: number[] }).prog).ok).toBe(true);
    expect(checkButton(at("tec3-37")).ok).toBe(true);
    expect(checkWatering(at("tec3-38")).ok).toBe(true);
    expect(checkArm((at("tec3-39") as { prog: number[] }).prog).ok).toBe(true);
    expect(checkCart((at("tec3-40") as { plan: number[] }).plan).ok).toBe(true);
    expect(checkFollower(at("tec3-41")).ok).toBe(true);
    expect(checkDrive(at("tec3-42")).ok).toBe(true);
    expect(checkRepair(at("tec3-43")).ok).toBe(true);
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
    play("tec3-36", L36, 3, ["poner pin 13; salida", /^casilla 2/, "poner encender", /^casilla 3/, "poner esperar 1 s", /^casilla 4/, "poner apagar", /^casilla 5/, "poner esperar 2 s"]);
    play("tec3-37", L37, 4, ["poner pulsador", /^hueco de abajo/, "poner 10 kΩ"]);
    play("tec3-38", L38, 3, ["medir la maceta C", "sensor en el pin A0; analógico", "lectura menor que", "umbral: 500"]);
    play("tec3-39", L39, 3, ["poner pulso de 1,25 ms", /^paso 2/, "poner cerrar la pinza", /^paso 3/, "poner pulso de 1,75 ms", /^paso 4/, "poner abrir la pinza"]);
    play("tec3-40", L40, 3, [/S1, abierto/, /S4, abierto/, "fase 2: frenar", /S1, abierto/, /S3, abierto/, "fase 3: volver", /S2, abierto/, /S3, abierto/]);
    play("tec3-41", L41, 3, [/^caso negro; blanco/, "orden: girar a la izquierda", /^caso blanco; negro/, "orden: girar a la derecha", /^caso negro; negro/, "orden: parar", "velocidad media"]);
    play("tec3-42", L42, 3, ["velocidad: 60 cm/s", "umbral: 40 cm", "girar a la izquierda"]);
    play("tec3-43", L43, 3, ["probar motor derecho", "reparar motor derecho", "reparar sensor izquierdo", "umbral: 30 cm"]);
  });
});
