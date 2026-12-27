"use client";

import { gateOut } from "../interactivos/Puertas";
import { TPAL } from "../tec1/dibujo-tec";
import { Barras, Lista } from "../tec1b/sostenible";
import { T } from "../tec3/hoja";
import { Ec, Puerta } from "./logica";
import { P, bien, crear, hoja, mal, type Sel } from "./montaje";

/** Tecnología Industrial II · 12 Circuitos combinacionales · 11. Implementación con puertas NAND y NOR. */

const PU = ["AND", "NAND", "NOR"] as const;
type K = "p" | "c" | "f";
export function nandOut({ p, c, f }: Sel<K>, a: boolean, b: boolean, x: boolean) {
  return gateOut(PU[f], gateOut(PU[p], a, b), c ? !x : x);
}
export function checkNand(s: Sel<K>) {
  if (PU[s.p] !== "NAND" || PU[s.f] !== "NAND") return mal(`Has usado una puerta ${PU[s.p] === "NAND" ? PU[s.f] : PU[s.p]}. En la caja solo hay un 7400, que lleva cuatro NAND.`);
  if (!s.c) return mal("Con a = 0, b = 0 y c = 0, la última NAND recibe 1 y 0 y da 1. Debería dar 0: la c tiene que llegar negada.");
  return bien("La última NAND niega las dos barras: sale a·b + c. Con la NAND que niega c, se usan tres de las cuatro del 7400.");
}

export default crear<K>({
  id: "tec2b-131",
  title: "Implementación con puertas NAND y NOR",
  hojas: [
    hoja("Una sola pieza", "Todo con NAND", "Comprar un solo tipo de integrado sale más barato.", [
      ["NAND y NOR son **universales**. Con NAND se hace un **NOT** uniendo las entradas, y una **AND** poniendo un NOT detrás."],
      ["Y una **OR** negando antes las dos entradas, por De Morgan:", "=\\overline{\\overline{a}\\cdot\\overline{b}} = a + b"],
    ], [
      ["Una AND hecha con dos NAND", <>
        <Puerta x={150} y={150} g="NAND" k={1.9} /><Puerta x={330} y={150} g="NAND" k={1.9} />
        <P d="M233.6,150 H254 M254,132.9 V167.1" w={3} /><circle cx={254} cy={150} r={5} fill={TPAL.ink} />
        <Ec x={54} y={140} text="a" size={25} /><Ec x={54} y={176} text="b" size={25} /><Ec x={440} y={158} text="a·b" size={25} color={TPAL.accent} />
      </>],
      ["Una OR hecha con tres NAND", <>
        <Puerta x={150} y={90} g="NAND" k={1.5} una /><Puerta x={150} y={210} g="NAND" k={1.5} una /><Puerta x={320} y={150} g="NAND" k={1.7} />
        <P d="M216,90 V134.7 H252 M216,210 V165.3 H252" w={2.8} />
        <Ec x={70} y={98} text="a" size={25} /><Ec x={70} y={218} text="b" size={25} /><Ec x={432} y={158} text="a + b" size={25} color={TPAL.accent} />
      </>],
    ]),
    hoja("La receta", "Dos barras y De Morgan", "Se niega dos veces: el valor no cambia.", [
      ["1. Escribe la función como **suma de productos**. 2. Pon encima **dos barras**. 3. **Parte la de abajo** con De Morgan."],
      ["Con a·b + c:", "=\\overline{\\overline{a\\cdot b + c}} = \\overline{\\overline{a\\cdot b}\\cdot\\overline{c}}", "Cada barra es una NAND."],
    ], [
      ["Pasos de la receta", <Lista key="l" x={90} y={100} items={["1. Suma de productos", "2. Dos barras encima", "3. Partir la de abajo"]} size={25} gap={56} />],
      ["Circuito con AND y OR", <>
        <Puerta x={170} y={110} g="AND" k={1.7} /><Puerta x={320} y={134} g="OR" k={1.7} />
        <P d="M244.8,110 V118.7 H252 M100,149.3 H252" w={2.8} />
        <Ec x={82} y={102} text="a" size={25} /><Ec x={82} y={134} text="b" size={25} /><Ec x={82} y={168} text="c" size={25} /><Ec x={430} y={142} text="S" size={27} color={TPAL.accent} />
      </>],
    ]),
    hoja("Con NOR", "La misma idea, al revés", "Ahora interesa un producto de sumas.", [
      ["Para usar solo **NOR**, se parte de un **producto de sumas** y se hace lo mismo: dos barras y De Morgan.", "=(a + b)\\cdot c = \\overline{\\overline{a + b} + \\overline{c}}"],
      ["Un 7400 trae **cuatro** puertas. Si montas a·b + c con AND y OR gastas **dos integrados** y desaprovechas seis puertas. Con NAND, **uno**."],
    ], [
      ["Producto de sumas con NOR", <>
        <Puerta x={150} y={100} g="NOR" k={1.7} /><Puerta x={150} y={210} g="NOR" k={1.5} una /><Puerta x={320} y={155} g="NOR" k={1.7} />
        <P d="M224.8,100 V139.7 H252 M216,210 V170.3 H252" w={2.8} />
        <Ec x={62} y={92} text="a" size={25} /><Ec x={62} y={124} text="b" size={25} /><Ec x={62} y={218} text="c" size={25} /><Ec x={430} y={163} text="S" size={27} color={TPAL.accent} />
      </>],
      ["Integrados necesarios", <Barras key="b" x={150} y={90} w={190} max={2} h={36} gap={76} size={22} rows={[["AND y OR", 2, "2", TPAL.warn], ["solo NAND", 1, "1", TPAL.ok]]} />],
    ]),
  ],
  eyebrow: "Monta con un solo integrado",
  reto: "Solo queda un 7400",
  say: "Escribe la función con dos barras y mira qué puerta sale en cada sitio.",
  pista: "A la última puerta deben llegar «no (a·b)» y «no c».",
  lead: "Necesitas S = a·b + c, pero en la caja solo hay un 7400, con cuatro puertas NAND.",
  hint: "Elige las dos puertas y cómo entra la c.",
  action: "Probar los ocho casos",
  inicial: { p: 0, c: 0, f: 2 },
  filas: [["p", "Puerta de a y b", "primera", PU], ["c", "La señal c entra", "entrada c", ["Directa", "Negada"]], ["f", "Puerta final", "final", PU]],
  caption: "Circuito por montar",
  panel: "El montaje",
  pruebas: (s) => {
    const c = Array.from({ length: 8 }, (_, k) => k).filter((k) => nandOut(s, k % 2 === 1, (k & 2) > 0, k > 3) === ((k & 3) === 3 || k > 3)).length;
    const solo = PU[s.p] === "NAND" && PU[s.f] === "NAND";
    return [["Casos correctos", `${c} de 8`, c === 8], ["Solo NAND", solo ? "sí" : "no", solo]];
  },
  parado: "Sin probar",
  estado: (_, ok) => (ok ? "Funciona con un 7400" : "El montaje no vale"),
  placa: ["Bien montado", "Revisa"],
  check: checkNand,
  dibujo: ({ p, c, f }, { tested, ok }) => (
    <>
      <Puerta x={90} y={96} g={PU[p]} k={1.2} on={tested && ok} />
      {c ? <Puerta x={90} y={200} g="NAND" k={1.1} una on={tested && ok} /> : <P d="M42,200 H140" w={2.8} />}
      <Puerta x={186} y={148} g={PU[f]} k={1} on={tested && ok} />
      <P d="M142,96 V139 H146 M139,200 V157 H146" w={2.8} />
      <Ec x={28} y={92} text="a" size={21} /><Ec x={28} y={116} text="b" size={21} /><Ec x={28} y={207} text="c" size={21} /><T x={226} y={134} size={21} bold color={TPAL.accent}>S</T>
    </>
  ),
});
