import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import L13, { chainFit, checkDrive, neededLinks, outRpm } from "@/components/lesson/notebook/tec3/L13PinonCadena";
import L14, { checkWinch, crownTorque, liftSpeed, runWinch } from "@/components/lesson/notebook/tec3/L14SinFinCorona";
import L15, { checkCam, jump, lift } from "@/components/lesson/notebook/tec3/L15LevasBielas";
import L16, { checkRoute, engineRpm, legFault, ROUTE, wheelTorque } from "@/components/lesson/notebook/tec3/L16CajaCambios";
import L17, { checkChain, runChain, torqueOf } from "@/components/lesson/notebook/tec3/L17PotenciaRendimiento";
import L18, { checkCrane, liftTime, power, safety } from "@/components/lesson/notebook/tec3/L18GruaPolipasto";
import L19, { checkWasher, drumTorque, gForce, motorRpm } from "@/components/lesson/notebook/tec3/L19MaquinasReales";
import { LESSON_NOTEBOOKS, notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import solutions from "@/components/lesson/notebook/solutions.json";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);
const openAt = (id: string, page: number) => localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

/** [id, lección, número de hojas, slug]. */
const LESSONS = [
  ["tec3-13", L13, 5, "transmision-pinon-cadena-3eso"],
  ["tec3-14", L14, 5, "tornillo-sin-fin-corona-3eso"],
  ["tec3-15", L15, 5, "levas-bielas-manivelas-3eso"],
  ["tec3-16", L16, 5, "trenes-engranajes-caja-cambios-3eso"],
  ["tec3-17", L17, 5, "potencia-par-rendimiento-3eso"],
  ["tec3-18", L18, 5, "gruas-polipastos-potencia-3eso"],
  ["tec3-19", L19, 5, "maquinas-reales-lavadora-bicicleta-3eso"],
] as const;

const press = (name: RegExp | string) => fireEvent.keyDown(screen.getByRole("button", { name }), { key: "Enter" });
const check = () => {
  fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
  return screen.getByRole("status").getAttribute("data-correct");
};
/** Todas las combinaciones de índices con esos tamaños. */
const combos = (...sizes: number[]): number[][] => sizes.reduce<number[][]>((acc, size) => acc.flatMap((c) => Array.from({ length: size }, (_, k) => [...c, k])), [[]]);

describe("Tecnología 3.º ESO; 03 Mecanismos y máquinas", () => {
  it("las siete lecciones del tema abren su libreta y están registradas", () => {
    for (const [id, , , slug] of LESSONS) {
      expect(notebookTopicForLesson(slug)).toBe(id);
      expect(LESSON_NOTEBOOKS).toContain(id);
    }
  });

  it("cadena: velocidad y ajuste; cada pareja de piñones tiene una sola longitud par", () => {
    expect(outRpm({ small: 0, big: 0, links: 0 })).toBe(40);
    expect(neededLinks({ small: 0, big: 0, links: 0 })).toBe(85.4);
    for (const [small, big] of combos(3, 3)) expect([0, 1, 2, 3, 4, 5].filter((links) => chainFit({ small, big, links }) === "bien")).toHaveLength(1);
    const valid = combos(3, 3, 6).filter(([small, big, links]) => checkDrive({ small, big, links }).ok);
    expect(valid).toEqual([[0, 0, 1], [1, 1, 3], [1, 2, 5], [2, 2, 5]]);
    expect(checkDrive({ small: 0, big: 0, links: 0 }).message).toMatch(/no cierra/);
    expect(checkDrive({ small: 0, big: 0, links: 2 }).message).toMatch(/cuelga/);
    expect(checkDrive({ small: 2, big: 0, links: 2 }).message).toMatch(/58,2 rpm y el máximo/);
    expect(checkDrive({ small: 0, big: 2, links: 4 }).message).toMatch(/30 rpm y el mínimo/);
  });

  it("torno: fuerza, velocidad y autobloqueo", () => {
    expect([crownTorque({ crown: 1, worm: 0, drum: 0 }), liftSpeed({ crown: 1, worm: 0, drum: 0 })]).toEqual([6, 0.105]);
    const valid = combos(4, 3, 2).filter(([crown, worm, drum]) => checkWinch({ crown, worm, drum }).ok);
    expect(valid).toEqual([[0, 0, 0], [1, 0, 0], [2, 0, 1], [3, 0, 1]]);
    expect(runWinch({ crown: 0, worm: 2, drum: 1 })).toBe("calado");
    expect(runWinch({ crown: 3, worm: 2, drum: 0 })).toBe("cae");
    expect(runWinch({ crown: 3, worm: 0, drum: 0 })).toBe("lento");
  });

  it("leva: apertura, cierre y golpes", () => {
    const good = [0, 1, 3, 1, 0, 0, 0, 0];
    expect(checkCam(good).ok).toBe(true);
    expect(checkCam([2, 3, 3, 2, 0, 0, 0, 0]).ok).toBe(true);
    expect([lift(good, 90), lift(good, 225), lift(good, 360)]).toEqual([12, 0, 0]);
    expect(jump(good)).toBe(8);
    expect(checkCam([0, 1, 2, 1, 0, 0, 0, 0]).message).toMatch(/solo se abre 8 mm/);
    expect(checkCam([0, 1, 3, 2, 1, 0, 0, 0]).message).toMatch(/A 180° la válvula sigue abierta 4 mm/);
    expect(checkCam([0, 0, 3, 1, 0, 0, 0, 0]).message).toMatch(/Entre 45° y 90° hay un escalón de 12 mm/);
  });

  it("caja de cambios: revoluciones y par en cada tramo", () => {
    expect([0, 1, 2, 3, 4].map(wheelTorque)).toEqual([1728, 1008, 672, 480, 384]);
    expect(engineRpm(50, 2)).toBe(2476);
    expect(ROUTE.map((_, leg) => [0, 1, 2, 3, 4].filter((g) => legFault(leg, g) === null))).toEqual([[0], [1, 2, 3], [2], [4]]);
    expect(checkRoute([0, 3, 2, 4]).ok).toBe(true);
    expect(checkRoute([1, 3, 2, 4]).message).toMatch(/se cala/);
    expect(checkRoute([0, 0, 2, 4]).message).toMatch(/pasa de 4000/);
    expect(checkRoute([0, 3, 3, 4]).message).toMatch(/reciben 480 N·m y hacen falta 600/);
  });

  it("hormigonera: reducción, potencia y correa", () => {
    expect(Math.round(torqueOf(628, 3000))).toBe(2);
    expect(runChain([3, 0, 1])).toMatchObject({ outRpm: 25, outW: 812, slip: null });
    const valid = combos(6, 6, 6).map((c) => c.map((v) => v - 1)).filter((c) => checkChain(c).ok);
    expect(valid).toHaveLength(10);
    expect(checkChain([0, 1, 3]).message).toMatch(/correa del puesto 3 resbala.*115 N·m/);
    expect(checkChain([4, -1, -1]).message).toMatch(/solo llegan 500 W/);
    expect(checkChain([0, 1, -1]).message).toMatch(/gira a 75 rpm/);
    expect(checkChain([-1, -1, -1]).message).toMatch(/Hay que reducir/);
  });

  it("grúa: seguridad, potencia y tiempo", () => {
    expect([safety({ falls: 2, cable: 0, reel: 2 }), power({ falls: 2, cable: 0, reel: 2 }), liftTime({ falls: 2, cable: 0, reel: 2 })]).toEqual([8.2, 1452, 40]);
    const valid = combos(3, 3, 3).filter(([falls, cable, reel]) => checkCrane({ falls, cable, reel }).ok);
    expect(valid).toEqual([[0, 2, 0], [1, 1, 1], [1, 2, 1], [2, 0, 2], [2, 1, 2], [2, 2, 2]]);
    expect(checkCrane({ falls: 0, cable: 0, reel: 2 }).message).toMatch(/coeficiente de seguridad es 2/);
    expect(checkCrane({ falls: 0, cable: 2, reel: 1 }).message).toMatch(/El motor se para/);
    expect(checkCrane({ falls: 2, cable: 0, reel: 0 }).message).toMatch(/tarda 120 s/);
  });

  it("lavadora: par al lavar, límite del motor y centrifugado", () => {
    expect(gForce(1500)).toBe(629);
    expect([drumTorque({ motor: 1, drum: 1, spin: 2 }), motorRpm({ motor: 1, drum: 1, spin: 2 })]).toEqual([30, 14400]);
    const valid = combos(3, 3, 4).filter(([motor, drum, spin]) => checkWasher({ motor, drum, spin }).ok);
    expect(valid).toEqual([[0, 0, 2], [1, 1, 2], [2, 1, 2], [2, 1, 3], [2, 2, 2]]);
    expect(checkWasher({ motor: 2, drum: 0, spin: 2 }).message).toMatch(/recibe 20 N·m/);
    expect(checkWasher({ motor: 0, drum: 2, spin: 2 }).message).toMatch(/21600 rpm/);
    expect(checkWasher({ motor: 2, drum: 2, spin: 1 }).message).toMatch(/empapada/);
  });

  it("las soluciones de ejemplo pasan el corrector", () => {
    const at = (id: string) => (solutions as unknown as Record<string, never>)[id] as never;
    expect(checkDrive(at("tec3-13")).ok).toBe(true);
    expect(checkWinch(at("tec3-14")).ok).toBe(true);
    expect(checkCam((at("tec3-15") as { profile: never }).profile).ok).toBe(true);
    expect(checkRoute((at("tec3-16") as { gears: never }).gears).ok).toBe(true);
    expect(checkChain((at("tec3-17") as { slots: never }).slots).ok).toBe(true);
    expect(checkCrane(at("tec3-18")).ok).toBe(true);
    expect(checkWasher(at("tec3-19")).ok).toBe(true);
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
      render(<Lesson />);
      expect(screen.queryByRole("textbox")).toBeNull();
      expect(screen.queryByRole("slider")).toBeNull();
      expect(check()).toBe("false");
      cleanup();
      localStorage.clear();
    }
  });

  it("los retos se montan y prueban con el teclado", () => {
    const play = (id: string, Lesson: () => React.ReactNode, names: string[]) => {
      openAt(id, 4);
      render(<Lesson />);
      names.forEach(press);
      expect(check()).toBe("true");
      cleanup();
    };
    play("tec3-13", L13, ["piñón del motor: 13 dientes", "piñón de la cinta: 38 dientes", "cadena: 90 eslabones"]);
    play("tec3-14", L14, ["tornillo: 1 entrada", "corona: 60 dientes"]);
    play("tec3-15", L15, ["giro 45°: altura 8 mm", "giro 90°: altura 12 mm", "giro 135°: altura 8 mm"]);
    play("tec3-16", L16, ["rampa del garaje: marcha 1", "puerto: marcha 3", "autopista: marcha 5"]);
    play("tec3-17", L17, ["etapa: Cadena 3:1", "puesto 1: vacío", "etapa: Engranajes 4:1", "puesto 2: vacío", "etapa: Engranajes 5:1", "puesto 3: vacío"]);
    play("tec3-18", L18, ["tramos: 2", "cable: 6 mm", "torno: 0,8 m/s"]);
    play("tec3-19", L19, ["polea del tambor: 300 mm", "centrifugado: 1400 rpm"]);
  });
});
