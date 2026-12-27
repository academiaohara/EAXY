import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import L06, { breakLoad, checkRod, rodCost, rodMass, specific } from "@/components/lesson/notebook/tec3/L06Propiedades";
import L07, { checkMold, metal, partLength } from "@/components/lesson/notebook/tec3/L07Conformado";
import L08, { checkShaft, cutSpeed, turn } from "@/components/lesson/notebook/tec3/L08Mecanizado";
import L09, { checkSeam, HOLES, seamForce, seamMass } from "@/components/lesson/notebook/tec3/L09Uniones";
import L10, { blow, checkBottle } from "@/components/lesson/notebook/tec3/L10Plasticos";
import L11, { checkProgram, INNER, OUTER, runProgram, type Move } from "@/components/lesson/notebook/tec3/L11FabricacionDigital";
import L12, { checkSetup, risks, setupCost } from "@/components/lesson/notebook/tec3/L12Impacto";
import { LESSON_NOTEBOOKS, notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import solutions from "@/components/lesson/notebook/solutions.json";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);
const openAt = (id: string, page: number) => localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

/** [id, lección, número de hojas, slug]. */
const LESSONS = [
  ["tec3-06", L06, 5, "propiedades-prestaciones-seleccion-3eso"],
  ["tec3-07", L07, 5, "conformado-fundicion-forja-laminado-3eso"],
  ["tec3-08", L08, 5, "mecanizado-torno-fresadora-taladro-3eso"],
  ["tec3-09", L09, 5, "tecnicas-de-union-3eso"],
  ["tec3-10", L10, 5, "plasticos-compuestos-procesos-3eso"],
  ["tec3-11", L11, 5, "fabricacion-digital-cnc-laser-3eso"],
  ["tec3-12", L12, 5, "impacto-ambiental-riesgos-3eso"],
] as const;

const press = (name: RegExp | string, times = 1) => {
  for (let k = 0; k < times; k += 1) fireEvent.keyDown(screen.getByRole("button", { name }), { key: "Enter" });
};
const check = () => {
  fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
  return screen.getByRole("status").getAttribute("data-correct");
};

/** Costura con `kind` en los agujeros situados a esos milímetros. */
const seam = (at: number[], kind = 0) => HOLES.map((mm) => (at.includes(mm) ? kind : -1));
const window4: Move[] = [
  { g: 0, x: 3, y: 2 },
  { g: 1, x: 4, y: 2 },
  { g: 1, x: 4, y: 3 },
  { g: 1, x: 3, y: 3 },
  { g: 1, x: 3, y: 2 },
];
const contour: Move[] = [
  { g: 0, x: 1, y: 1 },
  { g: 1, x: 1, y: 4 },
  { g: 1, x: 6, y: 4 },
  { g: 1, x: 6, y: 1 },
  { g: 1, x: 1, y: 1 },
];

describe("Tecnología 3.º ESO; 02 Materiales y procesos", () => {
  it("las siete lecciones del tema abren su libreta y están registradas", () => {
    for (const [id, , , slug] of LESSONS) {
      expect(notebookTopicForLesson(slug)).toBe(id);
      expect(LESSON_NOTEBOOKS).toContain(id);
    }
  });

  it("tirante: descarta por calor, carga, masa y coste", () => {
    expect(specific(1)).toBe(102);
    expect(specific(3)).toBe(80);
    expect([breakLoad({ mat: 1, area: 0 }), rodMass({ mat: 1, area: 0 }), rodCost({ mat: 1, area: 0 })]).toEqual([5500, 54, 0.22]);
    const valid = [0, 1, 2, 3, 4].flatMap((mat) => [0, 1, 2, 3].filter((area) => checkRod({ mat, area }).ok).map((area) => [mat, area]));
    expect(valid).toEqual([[1, 0], [1, 1], [1, 2], [3, 3]]);
    expect(checkRod({ mat: 2, area: 3 }).message).toMatch(/se ablanda/);
    expect(checkRod({ mat: 0, area: 0 }).message).toMatch(/Se rompe a 4700 N/);
    expect(checkRod({ mat: 0, area: 1 }).message).toMatch(/pesa 235,5 g/);
    expect(checkRod({ mat: 4, area: 0 }).message).toMatch(/cuesta 1,28 €/);
  });

  it("molde: entrada, salida del aire, mazarota, crisol y contracción", () => {
    expect([0, 1, 2].map((model) => partLength({ model, slots: [] }))).toEqual([98.5, 100, 101.5]);
    expect(metal({ model: 1, slots: [2, 1, 3] })).toBe(730);
    expect(checkMold({ model: 1, slots: [2, 1, 3] }).ok).toBe(true);
    expect(checkMold({ model: 1, slots: [2, 0, 1] }).ok).toBe(true);
    expect(checkMold({ model: 1, slots: [2, 0, 3] }).message).toMatch(/falta un bebedero/);
    expect(checkMold({ model: 1, slots: [2, 1, 2] }).message).toMatch(/necesita 840 g/);
    expect(checkMold({ model: 1, slots: [2, 1, 0] }).message).toMatch(/extremo fino/);
    expect(checkMold({ model: 1, slots: [0, 0, 1] }).message).toMatch(/sobre la zona gruesa/);
    expect(checkMold({ model: 1, slots: [3, 1, 3] }).message).toMatch(/rechupe/);
    expect(checkMold({ model: 0, slots: [2, 1, 3] }).message).toMatch(/mide 98,5 mm.*mayor/);
    expect(checkMold({ model: 2, slots: [2, 1, 3] }).message).toMatch(/mide 101,5 mm.*menor/);
  });

  it("eje: medidas y velocidad de corte de cada pasada", () => {
    expect(cutSpeed(60, 250)).toBe(47.1);
    expect(cutSpeed(60, 350)).toBe(66);
    const good = [{ to: 1, rpm: 0 }, { to: 1, rpm: 1 }, { to: 2, rpm: 1 }, { to: 2, rpm: 2 }];
    expect(turn(good).dia).toEqual([60, 40, 20]);
    expect(checkShaft(good).ok).toBe(true);
    // La punta entera primero y el tramo central después también sirve.
    const other = [{ to: 2, rpm: 0 }, { to: 2, rpm: 1 }, { to: 2, rpm: 2 }, { to: 2, rpm: 2 }, { to: 1, rpm: 0 }, { to: 1, rpm: 1 }];
    expect(turn(other).dia).toEqual([60, 40, 20]);
    expect(checkShaft(other).ok).toBe(true);
    expect(checkShaft([]).ok).toBe(false);
    expect(checkShaft([{ to: 0, rpm: 0 }]).message).toMatch(/tramo 1 ha quedado en 50 mm/);
    expect(checkShaft([{ to: 1, rpm: 1 }]).message).toMatch(/se quema/);
    expect(checkShaft([{ to: 1, rpm: 0 }, { to: 1, rpm: 0 }]).message).toMatch(/rugosa/);
    expect(checkShaft(good.slice(0, 2)).message).toMatch(/tramo 3 mide 40 mm/);
  });

  it("costura: fuerza, separación y masa", () => {
    const six = seam([25, 75, 125, 175, 225, 275]);
    expect([seamForce(six), seamMass(six)]).toEqual([6000, 12]);
    expect(checkSeam(six).ok).toBe(true);
    expect(checkSeam(seam([50, 100, 150, 200, 250], 1)).ok).toBe(true);
    expect(checkSeam(seam([25, 150, 275])).message).toMatch(/se corta a 3000 N/);
    expect(checkSeam(seam([25, 50, 100, 150, 200, 250])).message).toMatch(/se rasga entre los agujeros de 25 y 50/);
    expect(checkSeam(seam([25, 125, 200, 275], 1)).message).toMatch(/entre 25 y 125 mm/);
    expect(checkSeam(seam([75, 125, 175, 225], 1)).message).toMatch(/El borde se levanta/);
    expect(checkSeam(seam([25, 75, 125, 175, 225, 275], 1)).message).toMatch(/pesan 36 g/);
    expect(checkSeam(seam([])).ok).toBe(false);
  });

  it("soplado: solo dos combinaciones dan una botella y cada fallo se distingue", () => {
    const valid: string[] = [];
    for (let mat = 0; mat < 3; mat += 1) for (let temp = 0; temp < 4; temp += 1) for (let nozzle = 0; nozzle < 2; nozzle += 1) for (let air = 0; air < 3; air += 1) if (checkBottle({ mat, temp, nozzle, air }).ok) valid.push([mat, temp, nozzle, air].join());
    expect(valid).toEqual(["1,1,1,2", "2,2,1,2"]);
    expect(blow({ mat: 0, temp: 2, nozzle: 1, air: 2 })).toBe("duro");
    expect(blow({ mat: 0, temp: 3, nozzle: 1, air: 2 })).toBe("quemado");
    expect(blow({ mat: 1, temp: 2, nozzle: 1, air: 2 })).toBe("cuelga");
    expect(blow({ mat: 1, temp: 1, nozzle: 0, air: 2 })).toBe("macizo");
    expect(blow({ mat: 1, temp: 1, nozzle: 1, air: 0 })).toBe("tubo");
    expect(blow({ mat: 1, temp: 1, nozzle: 1, air: 1 })).toBe("medio");
  });

  it("láser: contorno, ventana, orden y tramos repetidos", () => {
    expect([OUTER.length, INNER.length]).toEqual([16, 4]);
    expect(runProgram([...window4, ...contour]).length).toBe(400);
    expect(checkProgram([...window4, ...contour])).toMatchObject({ ok: true, message: expect.stringContaining("50 s") });
    expect(checkProgram([...contour, ...window4]).message).toMatch(/línea 7 la pieza ya estaba suelta/);
    expect(checkProgram([{ g: 1, x: 1, y: 1 }]).message).toMatch(/línea 1 corta por donde no hay contorno/);
    expect(checkProgram([...window4, { g: 1, x: 4, y: 2 }]).message).toMatch(/línea 6 vuelve a cortar/);
    expect(checkProgram(contour).message).toMatch(/ventana interior sigue sin cortar/);
    expect(checkProgram([...window4, ...contour.slice(0, 4)]).message).toMatch(/faltan 100 mm/);
    expect(checkProgram([{ g: 0, x: 3, y: 2 }]).message).toMatch(/no se ha encendido/);
  });

  it("taladro: las medidas bajan probabilidad o gravedad, y los guantes empeoran el enganche", () => {
    const none = [false, false, false, false, false, false];
    expect(risks(none).map((r) => r.value)).toEqual([16, 12, 15]);
    expect(checkSetup([true, true, false, true, false, false]).ok).toBe(true);
    expect(setupCost([true, true, false, true, false, false])).toBe(55);
    expect(checkSetup([false, true, true, true, true, false]).ok).toBe(true);
    expect(checkSetup([true, true, true, true, true, false]).message).toMatch(/cuestan 60 €/);
    expect(checkSetup([false, true, false, true, true, false]).message).toMatch(/4 × 2 = 8/);
    expect(checkSetup([true, true, false, true, false, true]).message).toMatch(/Los guantes empeoran/);
    expect(checkSetup(none).ok).toBe(false);
  });

  it("las soluciones de ejemplo pasan el corrector", () => {
    const s = solutions as unknown as Record<string, never>;
    const at = (id: string) => s[id] as never;
    expect(checkRod(at("tec3-06")).ok).toBe(true);
    expect(checkMold(at("tec3-07")).ok).toBe(true);
    expect(checkShaft((at("tec3-08") as { passes: never }).passes).ok).toBe(true);
    expect(checkSeam((at("tec3-09") as { seam: never }).seam).ok).toBe(true);
    expect(checkBottle(at("tec3-10")).ok).toBe(true);
    expect(checkProgram((at("tec3-11") as { moves: never }).moves).ok).toBe(true);
    expect(checkSetup((at("tec3-12") as { on: never }).on).ok).toBe(true);
  });

  it("cada hoja se dibuja en todos sus pasos y su título coincide con la pestaña", () => {
    for (const [id, Lesson, pages] of LESSONS) {
      for (let page = 0; page < pages; page += 1) {
        openAt(id, page);
        render(<Lesson />);
        const heading = screen.getByRole("heading", { level: 2 }).textContent ?? "";
        expect(screen.getByRole("button", { name: new RegExp(`^Hoja ${page + 1}: `) })).toHaveAccessibleName(`Hoja ${page + 1}: ${heading}`);
        for (let k = 0; k < 6; k += 1) {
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
      render(<Lesson />);
      expect(screen.queryByRole("textbox")).toBeNull();
      expect(screen.queryByRole("slider")).toBeNull();
      expect(check()).toBe("false");
      cleanup();
      localStorage.clear();
    }
  });

  it("los retos se montan y prueban con el teclado", () => {
    openAt("tec3-06", 4);
    render(<L06 />);
    press("material: Pino");
    press("sección: 150 mm²");
    expect(check()).toBe("true");
    press("material: PVC");
    expect(screen.queryByRole("status")).toBeNull();
    cleanup();

    openAt("tec3-07", 4);
    render(<L07 />);
    press(/^conducto sobre la zona gruesa/, 2);
    press(/^conducto en el extremo fino/, 3);
    expect(check()).toBe("false");
    press("modelo: 101,5 mm");
    expect(check()).toBe("true");
    cleanup();

    openAt("tec3-08", 4);
    render(<L08 />);
    press(/^tramo 2: 60 mm/);
    press("marcha: 700 rpm");
    press(/^tramo 2: 50 mm/);
    expect(check()).toBe("false");
    press("deshacer la última pasada");
    press("marcha: 350 rpm");
    press(/^tramo 2: 50 mm/);
    press(/^tramo 3: 40 mm/);
    press("marcha: 500 rpm");
    press(/^tramo 3: 30 mm/);
    expect(check()).toBe("true");
    cleanup();

    openAt("tec3-09", 4);
    render(<L09 />);
    for (const mm of [75, 125, 175, 225]) press(`agujero a ${mm} mm: vacío`);
    expect(check()).toBe("true");
    cleanup();

    openAt("tec3-10", 4);
    render(<L10 />);
    press("granza: PET");
    press("temperatura: 270 °C");
    press("boquilla anular");
    press("aire: 6 bar");
    expect(check()).toBe("true");
    cleanup();

    openAt("tec3-11", 4);
    render(<L11 />);
    for (const path of [window4, contour]) {
      press(/^G0: /);
      press(`punto X${path[0].x * 20} Y${path[0].y * 20}`);
      press(/^G1: /);
      for (const m of path.slice(1)) press(`punto X${m.x * 20} Y${m.y * 20}`);
    }
    expect(check()).toBe("true");
    cleanup();

    openAt("tec3-12", 4);
    render(<L12 />);
    press("Guantes: puesta");
    press("Mordaza: sin poner");
    press("Velocidad correcta: sin poner");
    expect(check()).toBe("false");
    press("Pelo y mangas recogidos: sin poner");
    expect(check()).toBe("true");
  });
});
