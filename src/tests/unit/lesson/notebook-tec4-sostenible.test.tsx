import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import L46, { checkHome, perPerson } from "@/components/lesson/notebook/tec4/L46Huella";
import L47, { SUN, YIELD, checkRefuge, runRefuge } from "@/components/lesson/notebook/tec4/L47Autoconsumo";
import L48, { checkHouse, lossOf, finalOf } from "@/components/lesson/notebook/tec4/L48Edificio";
import L49, { checkShop, sumShop } from "@/components/lesson/notebook/tec4/L49Circular";
import L50, { checkSite, nameOf, noiseAt, taken } from "@/components/lesson/notebook/tec4/L50Impacto";
import L51, { checkEntry, contrast, slopeOf } from "@/components/lesson/notebook/tec4/L51Accesibilidad";
import L52, { checkTeam } from "@/components/lesson/notebook/tec4/L52Voluntariado";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);
const openAt = (id: string, page: number) => localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

const LESSONS = [
  ["tec4-46", L46],
  ["tec4-47", L47],
  ["tec4-48", L48],
  ["tec4-49", L49],
  ["tec4-50", L50],
  ["tec4-51", L51],
  ["tec4-52", L52],
] as const;

/** Soluciones de ejemplo, las mismas que van a `solutions.json`. */
const SOLVED = {
  "tec4-46": { heat: 1, commute: 1, trip: 2, power: 0 },
  "tec4-47": { panel: 1, battery: 2, pump: 1 },
  "tec4-48": { better: [true, true, false, false], system: 2 },
  "tec4-49": { fate: [1, 1, 2, 0, 1, 2] },
  "tec4-50": { cell: 19, model: 1 },
  "tec4-51": { flights: 1, length: 1, landing: 1, ink: 2 },
  "tec4-52": { who: [0, 1, 0, 2, 2] },
} as const;

const press = (name: string) => fireEvent.keyDown(screen.getByRole("button", { name }), { key: "Enter" });
const check = () => {
  fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
  return screen.getByRole("status").getAttribute("data-correct");
};
/** Rótulos del dibujo que se salen del marco; en la letra manuscrita el ancho es una estimación. */
const overflow = (root: HTMLElement) =>
  [...root.querySelectorAll(".nb-graph text")].flatMap((el) => {
    const at = (name: string) => Number(el.getAttribute(name) ?? 0);
    const w = (el.textContent ?? "").length * at("font-size") * 0.44;
    const anchor = el.getAttribute("text-anchor");
    const x = at("x") - (anchor === "middle" ? w / 2 : anchor === "end" ? w : 0);
    return x < 0 || x + w > 480 || at("y") < 8 || at("y") > 318 ? [`${el.textContent} (${x} a ${x + w}; ${at("y")})`] : [];
  });
const combos = (...sizes: number[]): number[][] => sizes.reduce<number[][]>((acc, size) => acc.flatMap((c) => Array.from({ length: size }, (_, k) => [...c, k])), [[]]);
const valid = (sizes: number[], ok: (x: number[]) => boolean) => combos(...sizes).filter(ok).map((x) => x.join(""));

const home = ([heat, commute, trip, power]: number[]) => ({ heat, commute, trip, power });
const refuge = ([panel, battery, pump]: number[]) => ({ panel, battery, pump });
const house = ([a, b, c, d, system]: number[]) => ({ better: [a, b, c, d].map(Boolean), system });
const entry = ([flights, length, landing, ink]: number[]) => ({ flights, length, landing, ink });

describe("Tecnología 4.º ESO; 07 Tecnología sostenible", () => {
  it("huella: bajar donde más pesa, sin frío ni trayectos largos", () => {
    expect(valid([3, 3, 3, 2], (x) => checkHome(home(x)).ok)).toEqual(["1111", "1120", "1121"]);
    expect(perPerson(home([1, 1, 2, 0]))).toBeCloseTo(1.248, 6);
    expect(checkHome(home([0, 1, 2, 1])).message).toMatch(/pasa frío/);
    expect(checkHome(home([1, 2, 2, 1])).message).toMatch(/110 minutos/);
    expect(checkHome(home([2, 0, 0, 0])).message).toMatch(/ir al trabajo: 2400/);
  });

  it("refugio: balance de energía de tres días", () => {
    expect(SUN.reduce((a, b) => a + b, 0)).toBeCloseTo(1, 9);
    expect(3 * YIELD).toBeCloseTo(12, 9);
    expect(valid([3, 3, 3], (x) => checkRefuge(refuge(x)).ok)).toEqual(["121"]);
    // Si no hay cortes, lo producido se gasta, se guarda o se pierde.
    const r = runRefuge(refuge([1, 2, 1]));
    expect(r.darkHours).toBe(0);
    expect(4.5 + 2 * YIELD * 2.25 - 3 * 6.4 - r.wasted).toBeCloseTo(r.level.at(-1)!, 6);
    expect(checkRefuge(refuge([0, 2, 1])).message).toMatch(/nunca se recupera/);
    expect(checkRefuge(refuge([1, 2, 2])).message).toMatch(/Cámbiala de hora/);
    expect(checkRefuge(refuge([1, 1, 1])).message).toMatch(/Falta sitio/);
    expect(checkRefuge(refuge([2, 2, 1])).message).toMatch(/Sobran paneles/);
  });

  it("casa: primero las fugas y después la bomba de calor", () => {
    expect(lossOf(house([0, 0, 0, 0, 0]))).toBeCloseTo(479, 9);
    expect(finalOf(house([1, 1, 0, 0, 2]))).toBeCloseTo((238 * 40) / 80 / 3.5, 9);
    expect(valid([2, 2, 2, 2, 3], (x) => checkHouse(house(x)).ok)).toEqual(["10102", "11002"]);
    expect(checkHouse(house([0, 0, 0, 0, 2])).message).toMatch(/9,6\skW/);
    expect(checkHouse(house([0, 0, 0, 0, 0])).message).toMatch(/Ninguna caldera/);
    expect(checkHouse(house([1, 1, 1, 0, 2])).message).toMatch(/24\s000/);
    expect(checkHouse(house([1, 1, 0, 0, 1])).message).toMatch(/Quemar gas/);
  });

  it("taller: un solo reparto aprovecha las horas y el dinero", () => {
    const ok = combos(3, 3, 3, 3, 3, 3).filter((fate) => checkShop({ fate }).ok);
    expect(ok).toEqual([[1, 1, 2, 0, 1, 2]]);
    expect(sumShop({ fate: ok[0] })).toEqual({ hours: 5, euros: 80, kg: 642 });
    expect(checkShop({ fate: [0, 2, 2, 0, 2, 2] }).message).toMatch(/Nadie puede usar «lavadora»/);
    expect(checkShop({ fate: [2, 2, 2, 1, 2, 2] }).message).toMatch(/no hay nada que reparar/);
    expect(checkShop({ fate: [1, 1, 2, 0, 1, 1] }).message).toMatch(/6 horas/);
    expect(checkShop({ fate: [2, 2, 1, 0, 2, 2] }).message).toMatch(/120\s€/);
    expect(checkShop({ fate: [1, 1, 2, 2, 1, 2] }).message).toMatch(/desguasando/);
  });

  it("aerogenerador: energía, ruido, nido y línea", () => {
    const ok = Array.from({ length: 96 }, (_, k) => ({ cell: k % 48, model: Math.floor(k / 48) })).filter((s) => !taken(s.cell) && checkSite(s).ok);
    expect(ok.map((s) => `${nameOf(s.cell)}-${s.model}`)).toEqual(["D3-1", "E4-1"]);
    // Al doblar la distancia, el sonido baja 6 dB.
    expect(noiseAt(105, 200) - noiseAt(105, 400)).toBeCloseTo(6.02, 2);
    const at = (name: string, model = 1) => checkSite({ cell: Array.from({ length: 48 }, (_, k) => nameOf(k)).indexOf(name), model }).message;
    expect(at("E3", 0)).toMatch(/este modelo da/);
    expect(at("A1")).toMatch(/busca la loma/);
    expect(at("D4")).toMatch(/se oirían/);
    expect(at("E3")).toMatch(/nido de águilas/);
    expect(at("F4")).toMatch(/línea eléctrica/);
  });

  it("biblioteca: pendiente, giro, espacio y contraste", () => {
    expect(contrast("#000000", "#ffffff")).toBeCloseTo(21, 6);
    expect(contrast("#9ca3af", "#ffffff")).toBeCloseTo(2.5, 1);
    expect(slopeOf(entry([1, 1, 1, 2]))).toBeCloseTo(7.2, 9);
    expect(valid([2, 3, 3, 3], (x) => checkEntry(entry(x)).ok)).toEqual(["1112", "1122"]);
    expect(checkEntry(entry([0, 2, 1, 2])).message).toMatch(/dar la vuelta/);
    expect(checkEntry(entry([1, 0, 1, 2])).message).toMatch(/Alarga/);
    expect(checkEntry(entry([1, 1, 0, 2])).message).toMatch(/no puede girar/);
    expect(checkEntry(entry([1, 2, 1, 2])).message).toMatch(/el patio mide 4/);
    expect(checkEntry(entry([1, 1, 1, 0])).message).toMatch(/contraste/);
  });

  it("voluntariado: tareas, conocimientos y horas", () => {
    const ok = combos(4, 4, 4, 4, 4).filter((who) => checkTeam({ who }).ok);
    expect(ok.length).toBe(13);
    expect(ok.every((who) => who[1] === 1)).toBe(true);
    expect(checkTeam({ who: [-1, 1, 0, 2, 2] }).message).toMatch(/Nadie ha preguntado/);
    expect(checkTeam({ who: [0, 1, 0, 2, -1] }).message).toMatch(/escribir la guía/);
    expect(checkTeam({ who: [0, 1, 0, 1, 2] }).message).toMatch(/no tiene esa formación/);
    expect(checkTeam({ who: [2, 0, 2, 3, 2] }).message).toMatch(/Ada tendría 4 horas/);
  });

  it.each(LESSONS)("%s: cada hoja se dibuja en todos sus pasos y su título coincide con la pestaña", (id, Lesson) => {
    for (let page = 0; page < 4; page += 1) {
      openAt(id, page);
      const { container } = render(<Lesson />);
      const heading = screen.getByRole("heading", { level: 2 }).textContent ?? "";
      expect(screen.getByRole("button", { name: new RegExp(`^Hoja ${page + 1}: `) })).toHaveAccessibleName(`Hoja ${page + 1}: ${heading}`);
      for (let k = 0; k < 6; k += 1) {
        expect(container.querySelector(".nb-graph")?.innerHTML).not.toMatch(/NaN|undefined|Infinity|&nbsp;/);
        expect(overflow(container)).toEqual([]);
        const next = screen.queryByRole("button", { name: "Paso siguiente" });
        if (!next || next.hasAttribute("disabled")) break;
        fireEvent.click(next);
      }
      cleanup();
    }
  });

  it.each(LESSONS)("%s: el reto no se aprueba sin mover el dibujo ni pide teclear un valor", (id, Lesson) => {
    openAt(id, 3);
    const { container } = render(<Lesson />);
    expect(screen.queryByRole("textbox")).toBeNull();
    expect(screen.queryByRole("slider")).toBeNull();
    expect(check()).toBe("false");
    expect(container.querySelector(".nb-graph")?.innerHTML).not.toMatch(/NaN|undefined|Infinity/);
    expect(overflow(container)).toEqual([]);
  });

  it.each([
    ["tec4-46", L46, ["casa: 21 °C", "trabajo: compartido", "vacaciones: tren"]],
    ["tec4-47", L47, ["paneles: 2 kWp", "batería: 9 kWh", "bomba: 12:00"]],
    ["tec4-48", L48, ["aislar: tejado", "aislar: ventanas", "calefacción: bomba calor"]],
    ["tec4-49", L49, ["cambiar destino: móvil", ...["lavadora", "portátil", "bicicleta"].flatMap((x) => [`cambiar destino: ${x}`, `cambiar destino: ${x}`])]],
    ["tec4-50", L50, ["casilla E4", "modelo: grande"]],
    ["tec4-51", L51, ["rampa: ida y vuelta", "tramo: 2,5 m", "rellano: 1,5 m", "letras: azul oscuro"]],
    ["tec4-52", L52, ["preguntar: Ada", "reparar: Bruno", "instalar: Ada", "formar: Dani", "escribir la guía: Carla"]],
  ] as const)("%s: el reto se monta y prueba con el teclado", (id, Lesson, names) => {
    openAt(id, 3);
    render(<Lesson />);
    names.forEach((name) => press(name));
    expect(check()).toBe("true");
  });

  it.each(LESSONS)("%s: la solución de ejemplo pasa el corrector y no deja filas en rojo", (id, Lesson) => {
    localStorage.setItem(notebookKey(id), JSON.stringify(SOLVED[id]));
    openAt(id, 3);
    const { container } = render(<Lesson />);
    expect(check()).toBe("true");
    expect(container.querySelectorAll('.nb-graph rect[height="22"][fill="#fff1ea"]')).toHaveLength(0);
    expect(overflow(container)).toEqual([]);
  });
});
