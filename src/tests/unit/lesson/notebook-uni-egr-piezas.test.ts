import { describe, expect, it } from "vitest";
import {
  abierta, aristasOlvidadas, bridaOvalada, caja, camara, cilindro, colisa, cono, corteParcial, cortePlanos, corteTotal, escalonado, esfera, girada, lineas3D, mas,
  medioCorte, menos, nervio, pieza, placaRedondeada, prisma, revolucion, roscado, roscaExterior, taladro, taladroCiego, taladrosEnCirculo, vista,
  type Corte, type Geo, type Modelo, type NombreVista, type Tipo, type Vista,
} from "@/components/lesson/notebook/uni-egr/pieza";

const r1 = (v: number) => Math.round(v * 10) / 10 + 0;
const nom = (g: Geo) => {
  if (g.k === "arc") return `c ${r1(g.c[0])},${r1(g.c[1])} r${r1(g.r)}${g.a1 - g.a0 > 6.28 ? "" : " arco"}`;
  if (g.k === "poli") return `curva ${g.pts.length}`;
  const [a, b] = [g.a, g.b].map((p) => p.map(r1)).sort((x, y) => x[0]! - y[0]! || x[1]! - y[1]!);
  return `${a!.join()} ${b!.join()}`;
};
const lista = (v: Vista, tipo: Tipo) => v.tramos.filter((t) => t.tipo === tipo).map((t) => nom(t.geo)).sort();
const VISTAS: NombreVista[] = ["alzado", "planta", "perfil", "perfilDerecho", "posterior", "inferior"];
const completa = (m: Modelo, cortes: Corte[] = []) => {
  for (const v of VISTAS) expect(aristasOlvidadas(m, v), v).toEqual([]);
  for (const c of cortes) expect(aristasOlvidadas(m, c.vista, c), `corte ${c.vista}`).toEqual([]);
};

describe("Expresión Gráfica; vistas calculadas", () => {
  it("cubo con taladro: contorno, dos ocultas y eje; sin duplicados", () => {
    const p = pieza("cubo", [mas(caja(0, 40, 0, 40, 0, 40)), taladro("z", [20, 20], 20, 0, 40)]);
    const a = vista(p, "alzado");
    expect(lista(a, "vista")).toEqual(["0,0 0,40", "0,0 40,0", "0,40 40,40", "40,0 40,40"]);
    expect(lista(a, "oculta")).toEqual(["10,0 10,40", "30,0 30,40"]);
    expect(lista(a, "eje")).toHaveLength(1);
    expect(lista(vista(p, "planta"), "vista")).toContain("c 20,20 r10");
    completa(p);
  });

  it("dos bloques a paño no dejan línea entre ellos y la tangencia no se dibuja", () => {
    const p = pieza("paño", [mas(caja(0, 20, 0, 20, 0, 20)), mas(caja(20, 50, 0, 20, 0, 20)), mas(caja(20, 50, 0, 10, 20, 30))]);
    expect(lista(vista(p, "alzado"), "vista")).toEqual(["0,0 0,20", "0,0 50,0", "0,20 20,20", "20,20 20,30", "20,30 50,30", "50,0 50,30"]);
    const ov = pieza("ovalada", [bridaOvalada([0, 0], 45, 30, 15, 0, 12)]);
    expect(lista(vista(ov, "alzado"), "vista")).toHaveLength(4);
    expect(lista(vista(ov, "planta"), "oculta")).toEqual([]);
    completa(p);
    completa(ov);
    completa(pieza("placa", [placaRedondeada("z", [0, 0], [60, 40], 8, 0, 10), taladro("z", [30, 20], 10, 0, 10)]));
  });

  it("agujero escalonado en corte: la arista del escalón cruza el hueco y las ocultas desaparecen", () => {
    const p = pieza("escalón", [mas(cilindro("z", [0, 0], 50, 0, 45)), escalonado("z", [0, 0], 45, [[32, 25], [20, 0]])]);
    const antes = vista(p, "alzado");
    expect(lista(antes, "oculta")).toEqual(["-10,0 -10,25", "-16,25 -16,45", "-16,25 16,25", "10,0 10,25", "16,25 16,45"]);
    const c = corteTotal("alzado", 0);
    const v = vista(p, "alzado", c);
    expect(lista(v, "vista")).toContain("-16,25 16,25");
    expect(lista(v, "oculta")).toEqual([]);
    expect(v.zonas.filter((z) => z.rayada)).toHaveLength(2);
    expect(v.zonas.filter((z) => !z.rayada)).toHaveLength(2);
    expect(v.zonas.filter((z) => z.rayada).reduce((s, z) => s + z.area, 0)).toBeCloseTo(2 * (15 * 25 + 9 * 20), 3);
    completa(p, [c]);
    const m = medioCorte("alzado", 0);
    const w = vista(p, "alzado", m);
    expect(w.zonas.filter((z) => z.rayada)).toHaveLength(1);
    expect(lista(w, "vista")).not.toContain("0,0 0,45");
    completa(p, [m]);
  });

  it("nervio: el plano lo recorre y no se raya; atravesado, sí", () => {
    const p = pieza("soporte", [
      mas(caja(-40, 40, -20, 20, 0, 10)), mas(cilindro("z", [0, 0], 30, 10, 50)), nervio(prisma("y", [[10, 10], [40, 10], [10, 45]], -4, 4)),
      taladro("z", [0, 0], 16, 0, 50),
    ]);
    const c = corteTotal("alzado", 0);
    const v = vista(p, "alzado", c);
    expect(v.zonas.filter((z) => z.nervio && !z.rayada).length).toBeGreaterThan(0);
    expect(v.zonas.filter((z) => z.nervio && z.rayada)).toHaveLength(0);
    completa(p, [c, corteTotal("perfil", 25)]);
  });

  it("planos paralelos, corte parcial, chavetero, conos y taladros que se cruzan", () => {
    const p = pieza("placa", [mas(caja(0, 100, 0, 60, 0, 20)), taladro("z", [20, 15], 12, 0, 20), taladroCiego("z", [70, 45], 16, 20, 8), colisa("z", [40, 30], [52, 30], 10, 0, 20)]);
    const c = cortePlanos("alzado", [{ en: 15, hasta: 32 }, { en: 45 }]);
    const v = vista(p, "alzado", c);
    expect(lista(v, "vista").filter((l) => l.startsWith("32,"))).toEqual([]);
    completa(p, [c, corteParcial("alzado", 45, [[55, -2], [90, -2], [90, 22], [55, 22]])]);
    const eje = pieza("eje", [
      revolucion({ exterior: [[0, 16], [2, 20], [40, 20], [40, 32], [70, 32], [70, 24], [100, 24]], interior: [[80, 10], [100, 10]] }),
      menos(caja(10, 30, -3, 3, 6, 20)), taladro("z", [0, 0].map((x) => x + 55) as unknown as [number, number], 8, -20, 20),
    ]);
    completa(eje, [corteTotal("alzado", 0), corteTotal("perfil", 20)]);
    completa(pieza("bola", [mas(caja(-20, 20, -20, 20, 0, 10)), mas(esfera([0, 0, 20], 30)), mas(cono("z", [0, 0], 8, 4, 30, 50))]));
  });

  it("brida con taladros en círculo y corte girado; roscas", () => {
    const b = pieza("brida", [revolucion({ exterior: [[0, 100], [14, 100], [14, 50], [50, 50]], interior: [[0, 24], [50, 24]] }), taladrosEnCirculo("x", [0, 0], { n: 3, D: 76, d: 10, desde: 0, hasta: 14, giro: 90 })]);
    const g: Corte = { vista: "alzado", zonas: [{ en: 0, v: [0, 1e4] }, { en: 0, v: [-1e4, 0], pieza: girada(b, "x", [0, 0], 60) }], letra: "A" };
    const v = vista(b, "alzado", g);
    expect(lista(v, "vista")).toEqual(expect.arrayContaining(["0,33 14,33", "0,43 14,43", "0,-43 14,-43", "0,-33 14,-33"]));
    expect(vista(b, "perfil").tramos.filter((t) => t.tipo === "eje" && t.geo.k === "arc")).toHaveLength(1);
    completa(b, [g]);
    const t = pieza("tuerca", [mas(caja(0, 40, 0, 40, 0, 30)), roscado("z", [20, 20], 12, 30, 12, 6, true)]);
    const c = vista(t, "alzado", corteTotal("alzado", 20));
    expect(lista(c, "fina")).toEqual(["14,12 14,30", "26,12 26,30"]);
    expect(lista(vista(t, "planta"), "fina")).toEqual(["c 20,20 r6 arco"]);
    expect(lista(vista(t, "inferior"), "fina")).toEqual([]);
    completa(t);
    const esp = pieza("espárrago", [roscaExterior("x", [0, 0], 12, 0, 30), mas(cilindro("x", [0, 0], 14, 30, 50))]);
    expect(lista(vista(esp, "alzado"), "fina")).toHaveLength(2);
  });

  it("conjunto: el eje no se raya y cada pieza tiene sus zonas", () => {
    const casquillo = pieza("casquillo", [mas(caja(0, 60, -25, 25, -25, 25)), taladro("x", [0, 0], 20, 0, 60)]);
    const eje = pieza("eje", [mas(cilindro("x", [0, 0], 20, -20, 80))], { entera: true });
    const c = corteTotal("alzado", 0);
    const v = vista([casquillo, eje], "alzado", c);
    expect(v.zonas.filter((z) => z.rayada).map((z) => z.pz)).toEqual([0, 0]);
    expect(v.zonas.some((z) => !z.rayada && z.pz === 1)).toBe(true);
    completa([casquillo, eje], [c]);
  });

  it("3D: la isométrica de un cubo tiene 9 aristas vistas; abierta enseña el corte; es rápida", () => {
    const cubo = pieza("cubo", [mas(caja(0, 40, 0, 40, 0, 40))]);
    expect(lineas3D(cubo, camara(45, 35.264)).filter((t) => t.tipo === "vista")).toHaveLength(9);
    const p = pieza("brida", [bridaOvalada([0, 0], 45, 30, 15, 0, 12), mas(cilindro("z", [0, 0], 50, 12, 45)), escalonado("z", [0, 0], 45, [[32, 25], [20, 0]]), taladro("z", [-45, 0], 12, 0, 12), taladro("z", [45, 0], 12, 0, 12)]);
    const m = abierta(p, corteTotal("alzado", 0));
    lineas3D(m, camara(30, 25));
    const t0 = performance.now();
    for (let k = 0; k < 5; k += 1) expect(lineas3D(m, camara(30 + k, 25)).filter((t) => t.geo.k === "poli").length).toBeGreaterThan(8);
    process.stderr.write("ms por giro " + ((performance.now() - t0) / 5).toFixed(1));
    const t1 = performance.now();
    for (const v of VISTAS) vista(pieza("copia", p.ops), v);
    process.stderr.write(" ms por vista " + ((performance.now() - t1) / 6).toFixed(1));
    completa(p, [corteTotal("alzado", 0)]);
  });
});
