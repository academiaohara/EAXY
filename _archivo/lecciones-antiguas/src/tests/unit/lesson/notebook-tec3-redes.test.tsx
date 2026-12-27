import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import L44, { checkDesk, copyTime } from "@/components/lesson/notebook/tec3/L44Componentes";
import L45, { EDGES, checkWiring, metres, offline } from "@/components/lesson/notebook/tec3/L45Topologias";
import L46, { checkNet } from "@/components/lesson/notebook/tec3/L46DireccionesIp";
import L47, { SPOTS, checkHome, wallsBetween } from "@/components/lesson/notebook/tec3/L47Wifi";
import L48, { EXITS, checkRouting, runTrip } from "@/components/lesson/notebook/tec3/L48Paquetes";
import L49, { checkNode, lifeDays } from "@/components/lesson/notebook/tec3/L49Iot";
import L50, { checkShield, crack } from "@/components/lesson/notebook/tec3/L50SeguridadRed";
import { duration } from "@/components/lesson/notebook/tec3/redes";
import { LESSON_NOTEBOOKS, notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import solutions from "@/components/lesson/notebook/solutions.json";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);
const openAt = (id: string, page: number) => localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

/** [id, lección, número de hojas, slug]. */
const LESSONS = [
  ["tec3-44", L44, 4, "componentes-perifericos-dispositivos-3eso"],
  ["tec3-45", L45, 4, "redes-locales-topologias-3eso"],
  ["tec3-46", L46, 5, "direcciones-ip-router-3eso"],
  ["tec3-47", L47, 4, "wifi-conexion-internet-3eso"],
  ["tec3-48", L48, 4, "paquetes-protocolos-internet-3eso"],
  ["tec3-49", L49, 4, "internet-de-las-cosas-3eso"],
  ["tec3-50", L50, 4, "seguridad-uso-critico-recursos-digitales-3eso"],
] as const;

const press = (name: RegExp | string) => fireEvent.keyDown(screen.getByRole("button", { name }), { key: "Enter" });
const check = () => {
  fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
  return screen.getByRole("status").getAttribute("data-correct");
};
/** Todas las combinaciones de índices con esos tamaños. */
const combos = (...sizes: number[]): number[][] => sizes.reduce<number[][]>((acc, size) => acc.flatMap((c) => Array.from({ length: size }, (_, k) => [...c, k])), [[]]);

describe("Tecnología 3.º ESO; 07 Redes y dispositivos digitales", () => {
  it("las siete lecciones del tema abren su libreta y están registradas", () => {
    for (const [id, , , slug] of LESSONS) {
      expect(notebookTopicForLesson(slug)).toBe(id);
      expect(LESSON_NOTEBOOKS).toContain(id);
    }
  });

  it("puesto de vídeo: puertos, vídeo y el tramo más lento", () => {
    const valid = combos(5, 5, 5, 5, 3).filter((x) => checkDesk({ conn: x.slice(0, 4), unit: x[4] }).ok);
    expect(valid).toHaveLength(6);
    expect(valid.every((x) => x[0] === 1 && x[1] === 3 && x[4] > 0)).toBe(true);
    expect(copyTime({ conn: [1, 3, 2, 4], unit: 1 })).toBe(250);
    expect(checkDesk({ conn: [1, 2, 4, 4], unit: 2 }).message).toMatch(/freno es la conexión: USB 2.0/);
    expect(checkDesk({ conn: [1, 3, 4, 4], unit: 0 }).message).toMatch(/freno es la unidad/);
    expect(checkDesk({ conn: [1, 3, 2, 2], unit: 1 }).message).toMatch(/solo cabe un aparato.*teclado y ratón/);
    expect(checkDesk({ conn: [4, 3, 2, 4], unit: 1 }).message).toMatch(/no lleva vídeo/);
  });

  it("oficina: caminos, cortes y metros", () => {
    const valid = combos(...EDGES.map(() => 2)).map((c) => c.map((v) => v === 1)).filter((w) => checkWiring(w).ok);
    expect(valid).toHaveLength(6);
    expect(valid.every((w) => w[0] && w[1] && w[2] && metres(w) <= 65)).toBe(true);
    const on = (...ks: number[]) => EDGES.map((_, k) => ks.includes(k));
    expect(offline(on(0, 1, 3, 4, 5, 6))).toEqual([]);
    expect(checkWiring(on(0, 1, 3, 4, 5, 6)).message).toMatch(/2 ordenadores se quedan sin ella/);
    expect(checkWiring(on(0, 1, 2, 4, 5, 6, 9)).message).toMatch(/PC 1 no tiene red: está unido a otro ordenador/);
    expect(checkWiring(on(0, 1, 2, 3, 4, 5, 6, 7)).message).toMatch(/usa 68 m/);
  });

  it("direcciones: reservadas, ocupadas, otra red y puerta de enlace", () => {
    const valid = combos(8, 8, 8, 3).filter((x) => checkNet({ ip: x.slice(0, 3), gate: x[3] }).ok);
    expect(valid).toHaveLength(6);
    expect(valid.every((x) => x[3] === 0 && [...x.slice(0, 3)].sort().join("") === "234")).toBe(true);
    expect(checkNet({ ip: [0, 3, 4], gate: 0 }).message).toMatch(/El portátil no se conecta: el 0 final/);
    expect(checkNet({ ip: [2, 6, 4], gate: 0 }).message).toMatch(/La impresora no se conecta: el 255 final/);
    expect(checkNet({ ip: [2, 3, 5], gate: 0 }).message).toMatch(/el móvil ya usa/);
    expect(checkNet({ ip: [2, 2, 4], gate: 0 }).message).toMatch(/conflicto: el portátil y la impresora/);
    expect(checkNet({ ip: [2, 3, 4], gate: 2 }).message).toMatch(/está en otra red/);
  });

  it("Wi-Fi: paredes, bandas y sitio del router", () => {
    const valid = combos(SPOTS.length, 2, 2, 2).filter(([spot, ...band]) => checkHome({ spot, band }).ok);
    expect(valid).toEqual([[1, 1, 0, 0], [1, 1, 1, 0], [2, 1, 0, 0], [2, 1, 1, 0]]);
    expect(wallsBetween(SPOTS[2], [204, 66])).toBe(1);
    expect(wallsBetween(SPOTS[2], [44, 66])).toBe(0);
    expect(checkHome({ spot: 2, band: [0, 0, 0] }).message).toMatch(/no pasa de 100 Mbps/);
    expect(checkHome({ spot: 4, band: [1, 1, 1] }).message).toMatch(/pierde mucho en cada pared/);
  });

  it("paquetes: tres rutas buenas, bucles, avería y reenvío", () => {
    const routes = new Set<string>();
    for (const exits of combos(...EXITS.slice(0, 6).map((e) => e.length))) {
      expect(checkRouting({ exits, tcp: false }).ok).toBe(false);
      if (checkRouting({ exits, tcp: true }).ok) routes.add(runTrip({ exits, tcp: true }).path.join(""));
    }
    expect([...routes].sort()).toEqual(["01346", "02346", "0256"]);
    expect(checkRouting({ exits: [0, 2, 2, 2, 2, 2], tcp: true }).message).toMatch(/tardan 55 ms/);
    expect(checkRouting({ exits: [0, 1, 2, 3, 2, 2], tcp: true }).message).toMatch(/entre C y E/);
    expect(checkRouting({ exits: [0, 0, 0, 0, 0, 0], tcp: true }).message).toMatch(/vuelven a la casa/);
    expect(checkRouting({ exits: [0, 1, 2, 2, 2, 2], tcp: false }).message).toMatch(/le falta un trozo/);
  });

  it("huerto: alcance, batería y estado seguro", () => {
    const valid = combos(3, 4, 2, 2).filter(([radio, every, battery, lost]) => checkNode({ radio, every, battery, lost }).ok);
    expect(valid).toEqual([[2, 1, 1, 0], [2, 2, 0, 0], [2, 2, 1, 0]]);
    expect(lifeDays({ radio: 2, every: 0, battery: 1, lost: 0 })).toBeLessThan(60);
    expect(checkNode({ radio: 1, every: 2, battery: 1, lost: 0 }).message).toMatch(/alcanza unos 50 m/);
    expect(checkNode({ radio: 2, every: 3, battery: 1, lost: 0 }).message).toMatch(/un solo dato al día/);
    expect(checkNode({ radio: 2, every: 2, battery: 1, lost: 1 }).message).toMatch(/se inunda/);
  });

  it("seguridad: cifrado, clave y reparto de aparatos", () => {
    const valid = combos(4, 5, 2, 2, 2, 2).filter((x) => checkShield({ cipher: x[0], key: x[1], guest: x.slice(2).map((v) => v === 1) }).ok);
    expect(valid).toEqual([2, 3].flatMap((c) => [3, 4].map((k) => [c, k, 0, 0, 1, 1])));
    expect(crack(1)).toBeCloseTo(0.1);
    const guest = [false, false, true, true];
    expect(checkShield({ cipher: 3, key: 2, guest }).message).toMatch(/en 3,5 min como máximo/);
    expect(checkShield({ cipher: 3, key: 4, guest: [false, true, true, true] }).message).toMatch(/no puede imprimir/);
    expect(checkShield({ cipher: 3, key: 4, guest: [false, false, false, true] }).message).toMatch(/cámara/);
    expect(duration(4.74e9)).toBe("150 años");
  });

  it("las soluciones de ejemplo pasan el corrector", () => {
    const at = (id: string) => (solutions as unknown as Record<string, never>)[id] as never;
    expect(checkDesk(at("tec3-44")).ok).toBe(true);
    expect(checkWiring((at("tec3-45") as { wires: boolean[] }).wires).ok).toBe(true);
    expect(checkNet(at("tec3-46")).ok).toBe(true);
    expect(checkHome(at("tec3-47")).ok).toBe(true);
    expect(checkRouting(at("tec3-48")).ok).toBe(true);
    expect(checkNode(at("tec3-49")).ok).toBe(true);
    expect(checkShield(at("tec3-50")).ok).toBe(true);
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
    play("tec3-44", L44, 3, ["conectar por HDMI", /^unidad de copia/, "conectar por USB 3.0", /^unidad: SSD/, /^teclado/, "conectar por Bluetooth", /^ratón/, "conectar por Bluetooth"]);
    play("tec3-45", L45, 3, [/router a switch A/, /router a switch B/, /switch A a switch B/, /switch A a PC 1/, /switch A a PC 2/, /switch A a PC 3/, /switch B a PC 4/]);
    play("tec3-46", L46, 4, ["dirección 192.168.1.60", /^impresora/, "dirección 192.168.1.25", /^tele/, "dirección 192.168.1.40", "puerta de enlace 192.168.1.1"]);
    play("tec3-47", L47, 3, ["router en el punto 2", "tele en 5 GHz"]);
    play("tec3-48", L48, 3, [/^casa envía/, /^B envía/, /^B envía/, /^E envía/, /^E envía/, "TCP; reenviar lo que falte"]);
    play("tec3-49", L49, 3, ["conexión LoRa", "un dato cada 1 h", "cerrar la válvula"]);
    play("tec3-50", L50, 3, ["cifrado: WPA2", "clave: 12 letras y cifras", /^cámara/, /^visita/]);
  });
});
