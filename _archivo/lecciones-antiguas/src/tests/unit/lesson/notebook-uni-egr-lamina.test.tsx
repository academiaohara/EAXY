import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import {
  caja, cilindro, colisa, comparar, corregir, corteGirado, corteTotal, definirLamina, fueraDeRejilla, mas, medioCorte, nervio, pieza, ponerTrazo, prisma, resuelta, revolucion,
  taladro, taladrosEnCirculo, useLamina, vista, aristasOlvidadas, type Lamina, type Linea,
} from "@/components/lesson/notebook/uni-egr";

beforeEach(() => localStorage.clear());
afterEach(cleanup);
const seg = (a: [number, number], b: [number, number], tipo: Linea["tipo"] = "vista"): Linea => ({ tipo, geo: { k: "seg", a, b } });
const bien = (l: Lamina) => l.validas.forEach((k) => expect(corregir(l, { ...resuelta(l, k), checked: true }), `opción ${k}`).toMatchObject({ ok: true }));

const ESCUADRA = pieza("Escuadra", [mas(caja(0, 60, 0, 40, 0, 15)), mas(caja(0, 20, 0, 40, 15, 45)), taladro("z", [40, 20], 20, 0, 15)]);
const TRAZAR = definirLamina({ modelo: ESCUADRA, vistas: ["alzado", "planta", "perfil"], trabajo: "planta", tareas: ["trazar"], bien: "Bien." });
const CASQUILLO = pieza("Casquillo", [mas(cilindro("z", [0, 0], 60, 0, 40)), taladro("z", [0, 0], 30, 0, 40)]);
const ELEGIR = definirLamina({
  modelo: CASQUILLO, vistas: ["alzado", "planta"], trabajo: "alzado", tareas: ["tipos", "rayar"], plano: { modo: "elige" }, bien: "Bien.",
  cortes: [
    { nombre: "Corte total", corte: corteTotal("alzado", 0) },
    { nombre: "Medio corte", corte: medioCorte("alzado", 0) },
    { nombre: "Corte por y = 25", corte: corteTotal("alzado", 25), valido: false, porque: "No pasa por el eje." },
  ],
});
const SOPORTE = pieza("Soporte", [mas(caja(-40, 40, -20, 20, 0, 10)), mas(cilindro("z", [0, 0], 30, 10, 50)), nervio(prisma("y", [[10, 10], [40, 10], [10, 45]], -4, 4)), taladro("z", [0, 0], 16, 0, 50)]);
const RAYAR = definirLamina({ modelo: SOPORTE, vistas: ["alzado", "planta"], trabajo: "alzado", tareas: ["rayar"], cortes: [{ corte: corteTotal("alzado", 0) }], bien: "Bien." });
const TIPOS = definirLamina({ modelo: ESCUADRA, vistas: ["alzado", "planta"], trabajo: "alzado", tareas: ["tipos"], bien: "Bien." });

function Prueba({ l }: { l: Lamina }) {
  const uso = useLamina("prueba", l);
  return <>{uso.hoja}<button onClick={uso.onCheck}>ver</button><output>{uso.result?.message ?? ""}</output></>;
}
const pulsa = (name: string | RegExp) => fireEvent.click(screen.getByRole("button", { name }));

describe("Expresión Gráfica; la lámina en todos sus modos", () => {
  it("compara por recorrido, no por trozos; el tipo cambiado no cuenta como falta y sobra", () => {
    expect(comparar([seg([0, 0], [10, 0]), seg([10, 0], [30, 0])], [seg([0, 0], [30, 0])])).toEqual({ faltan: [], sobran: [], cambian: [] });
    const r = comparar([seg([0, 0], [20, 0], "oculta"), seg([0, 5], [5, 5])], [seg([0, 0], [30, 0])]);
    expect([r.faltan.length, r.sobran.length, r.cambian.length]).toEqual([1, 1, 1]);
    expect(comparar([seg([5, -5], [5, 20], "eje")], [seg([5, -3], [5, 18], "eje")])).toEqual({ faltan: [], sobran: [], cambian: [] });
    expect(ponerTrazo([seg([0, 0], [30, 0])], { k: "seg", a: [10, 0], b: [20, 0] }, "nada")).toHaveLength(2);
    expect(ponerTrazo([seg([0, 0], [30, 0])], { k: "seg", a: [10, 0], b: [20, 0] }, "oculta")).toHaveLength(3);
  });
  it("la solución calculada aprueba en todos los modos y el estado inicial no", () => {
    for (const l of [TRAZAR, ELEGIR, RAYAR, TIPOS]) {
      bien(l);
      expect(corregir(l, l.estadoInicial).ok).toBe(false);
    }
    expect(fueraDeRejilla(TRAZAR)).toEqual([]);
    expect(corregir(ELEGIR, { ...resuelta(ELEGIR), c: 2, checked: true }).message).toBe("No pasa por el eje.");
    const k = RAYAR.soluciones[0]!.zonas.findIndex((z) => z.nervio);
    expect(corregir(RAYAR, { ...resuelta(RAYAR), z: [...resuelta(RAYAR).z, k], checked: true }).message).toContain("nervio");
  });
  it("conjunto: marcar todas las zonas de una pieza", () => {
    const base = pieza("Base", [mas(caja(0, 60, -20, 20, 0, 30)), taladro("z", [30, 0], 20, 0, 30)]);
    const casquillo = pieza("Casquillo", [mas(cilindro("z", [30, 0], 20, 0, 40)), taladro("z", [30, 0], 10, 0, 40)]);
    const l = definirLamina({ modelo: [base, casquillo], vistas: ["alzado", "planta"], trabajo: "alzado", tareas: ["rayar"], cortes: [{ corte: corteTotal("alzado", 0) }], marcar: 1, bien: "Bien." });
    bien(l);
    expect(corregir(l, { ...l.estadoInicial, z: [0] }).message).toContain("otra pieza");
    render(<Prueba l={l} />);
    expect(screen.getAllByRole("button", { name: /^Zona \d+: sin marcar/ }).length).toBeGreaterThan(3);
  });
  it("trazar con el teclado: línea, circunferencia, borrar y deshacer", () => {
    render(<Prueba l={TRAZAR} />);
    const tecla = (key: string, n = 1) => {
      for (let q = 0; q < n; q += 1) fireEvent.keyDown(screen.getByRole("button", { name: /^Cuadrícula de dibujo/ }), { key });
    };
    tecla("Enter");
    tecla("ArrowRight", 12);
    tecla("Enter");
    const guardado = () => JSON.parse(localStorage.getItem("eaxy:notebook:v1:prueba")!).s;
    expect(guardado()).toEqual([["v", 0, 0, 60, 0]]);
    pulsa("Herramienta: círculo visto");
    tecla("ArrowLeft", 4);
    tecla("ArrowUp", 4);
    tecla("Enter");
    tecla("ArrowRight", 2);
    tecla("Enter");
    expect(guardado()).toContainEqual(["v", 40, 20, 10]);
    pulsa("ver");
    expect(screen.getByRole("status").textContent).toMatch(/Faltan 4 tramos de línea vista\./);
    pulsa("Deshacer");
    expect(guardado()).toHaveLength(1);
  });
  it("elegir entre varios cortes: total y medio valen; la opción mala dice por qué", () => {
    render(<Prueba l={ELEGIR} />);
    pulsa("ver");
    expect(screen.getByRole("status").textContent).toBe("Elige primero el corte.");
    pulsa("Corte: Corte por y = 25");
    pulsa("ver");
    expect(screen.getByRole("status").textContent).toBe("No pasa por el eje.");
  });
  it("chavetero, corte girado y perfil calculados en láminas reales", () => {
    const eje = pieza("Eje", [revolucion({ exterior: [[0, 20], [40, 20], [40, 30], [80, 30]] }), colisa("y", [10, 0], [30, 0], 6, -12, -6)]);
    expect(aristasOlvidadas(eje, "alzado")).toEqual([]);
    expect(aristasOlvidadas(eje, "perfil", corteTotal("perfil", 20))).toEqual([]);
    const brida = pieza("Brida", [revolucion({ exterior: [[0, 100], [14, 100], [14, 50], [50, 50]], interior: [[0, 24], [50, 24]] }), taladrosEnCirculo("x", [0, 0], { n: 3, D: 76, d: 10, desde: 0, hasta: 14, giro: 90 })]);
    const v = vista(brida, "alzado", corteGirado(brida, 60));
    expect(v.zonas.filter((z) => z.rayada)).toHaveLength(4);
  });
});
