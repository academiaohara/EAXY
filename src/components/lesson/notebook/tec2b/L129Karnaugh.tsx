"use client";

import { TPAL } from "../tec1/dibujo-tec";
import { Barras, Tabla } from "../tec1b/sostenible";
import { Flecha } from "../tec3/electronica";
import { T } from "../tec3/hoja";
import { Press } from "../tec3/piezas";
import { Ec, Karnaugh, cubre } from "./logica";
import { R, bien, crear, hoja, mal, type Sel } from "./montaje";

/** Tecnología Industrial II · 12 Circuitos combinacionales · 9. Simplificación: álgebra y mapas de Karnaugh. */

type K = "g" | "h";
const UNOS = [2, 4, 5, 6, 7] as const;
const GA = [[[2, 0, 1, 1]], [[2, 0, 2, 1]], [[2, 0, 2, 2]], [[1, 0, 3, 1]]] as const;
const GB = [[[1, 0, 1, 1]], [[1, 0, 1, 2]], [[1, 0, 2, 1]], [[1, 0, 2, 2]]] as const;
const EA = ["c·b·{a}", "c·{a}", "c", "?"] as const;
const EB = ["{c}·b·{a}", "{c}·b", "b·{a}", "b"] as const;
export function covered({ g, h }: Sel<K>) {
  const all = [...new Set([...cubre(GA[g], 3), ...cubre(GB[h], 3)])];
  return { falta: UNOS.filter((m) => !all.includes(m)).length, ceros: all.filter((m) => !(UNOS as readonly number[]).includes(m)).length };
}
export function checkLoops(s: Sel<K>) {
  if (s.g === 3) return mal("El grupo morado tiene 3 casillas. Solo valen 1, 2, 4 u 8: con tres no se elimina ninguna letra.");
  const { falta, ceros } = covered(s);
  if (ceros) return mal("Un grupo encierra una casilla vacía. Ahí la función vale 0 y tu expresión daría 1.");
  if (falta) return mal(`Queda${falta > 1 ? "n" : ""} ${falta} ${falta > 1 ? "unos" : "uno"} sin rodear. La función no valdría 1 en ${falta > 1 ? "esas casillas" : "esa casilla"}.`);
  if (s.h === 0) return mal("Todos los unos están cubiertos, pero el grupo verde puede crecer: comparte la casilla de al lado y pierde una letra.");
  return bien("El grupo de cuatro deja solo la c. El de dos deja la b y la a negada. No hay expresión más corta.");
}

export default crear<K>({
  id: "tec2b-129",
  title: "Simplificación: álgebra y mapas de Karnaugh",
  hojas: [
    hoja("Con álgebra", "Una letra que sobra", "Si da igual cuánto valga, fuera.", [
      ["Si dos productos solo se diferencian en **una letra**, esa letra desaparece:", "=b\\cdot\\overline{a} + b\\cdot a = b\\,(\\overline{a} + a) = b"],
      ["Con álgebra funciona, pero hay que **ver** las parejas. Con tres o cuatro variables es fácil pasar alguna por alto."],
    ], [
      ["Una pareja que se simplifica", <><Ec x={150} y={110} text="b·{a}" size={34} /><T x={240} y={110} size={30} bold>+</T><Ec x={326} y={110} text="b·a" size={34} /><Flecha x1={240} y1={136} x2={240} y2={188} color={TPAL.accent} width={5} head={11} /><Ec x={240} y={238} text="b" size={42} color={TPAL.accent} /></>],
      ["Puertas antes y después", <Barras key="b" x={130} y={90} w={200} max={4} h={36} gap={76} size={22} rows={[["antes", 4, "4 puertas", TPAL.warn], ["después", 0.12, "ninguna", TPAL.ok]]} />],
    ]),
    hoja("El mapa", "La tabla, doblada", "Las casillas vecinas solo se diferencian en una letra.", [
      ["El **mapa de Karnaugh** tiene una casilla por cada fila de la tabla. Las columnas van en orden **00, 01, 11, 10**, para que entre vecinas cambie **un solo bit**."],
      ["Se pone un 1 en las casillas de la función. La última columna también es vecina de la primera: el mapa se **enrolla** como un cilindro."],
    ], [
      ["Número de fila de cada casilla", <><Karnaugh x={110} y={90} vars={3} unos={[]} cell={66} />{[0, 2, 6, 4, 1, 3, 7, 5].map((m, k) => <T key={m} x={143 + (k % 4) * 66} y={132 + Math.floor(k / 4) * 66} size={25} bold color={TPAL.steelDark}>{String(m)}</T>)}</>],
      ["Mapa con sus unos", <Karnaugh key="k" x={110} y={90} vars={3} unos={[2, 6]} cell={66} />],
    ]),
    hoja("Agrupar", "Cuanto más grande, mejor", "Cada vez que doblas el grupo, pierdes una letra.", [
      ["Se rodean los unos en grupos de **1, 2, 4 u 8**, lo más grandes posible. Un 1 puede estar en **varios grupos**."],
      ["De cada grupo quedan las letras que **no cambian** dentro de él. Aquí c cambia, b es siempre 1 y a, siempre 0:", "=S = b\\cdot\\overline{a}"],
    ], [
      ["Un grupo de dos", <Karnaugh key="k" x={110} y={90} vars={3} unos={[2, 6]} cell={66} lazos={[[[[1, 0, 2, 1]], TPAL.accent]]} />],
      ["Letras según el tamaño del grupo", <Tabla key="t" x={90} y={60} cols={["casillas", "letras"]} widths={[150, 150]} rowH={46} size={24} rows={[["1", "3"], ["2", "2"], ["4", "1"], ["8", "ninguna"]]} />],
    ]),
  ],
  eyebrow: "Rodea los unos",
  reto: "Dos grupos para cinco unos",
  say: "Que cubran todos los unos, ninguna casilla vacía y sean lo más grandes posible.",
  pista: "Los dos grupos pueden compartir una casilla.",
  lead: "La función vale 1 en las casillas 2, 4, 5, 6 y 7. Cambia el tamaño de los dos grupos hasta dejar la expresión más corta.",
  hint: "Pulsa cada botón para cambiar su grupo.",
  action: "Comprobar los grupos",
  inicial: { g: 3, h: 0 },
  toques: [["g", "grupo morado", 4], ["h", "grupo verde", 4]],
  caption: "Mapa de tres variables",
  panel: "Los grupos",
  pruebas: (s) => { const c = covered(s); return [["Unos sin cubrir", String(c.falta), c.falta === 0], ["Casillas vacías", String(c.ceros), c.ceros === 0], ["Tamaño", s.g === 3 ? "3, no vale" : s.g === 2 && s.h === 2 ? "máximo" : "mejorable", s.g === 2 && s.h === 2]]; },
  parado: "Sin comprobar",
  estado: (_, ok) => (ok ? "No se puede reducir más" : "Aún no"),
  placa: ["Función mínima", "Cambia un grupo"],
  check: checkLoops,
  dibujo: ({ g, h }, { toca }) => (
    <>
      <Karnaugh x={52} y={72} vars={3} unos={UNOS} cell={44} lazos={[[GA[g], TPAL.accent], [GB[h], TPAL.ok]]} />
      {([["g", "morado", EA[g], TPAL.accent, TPAL.accentSoft], ["h", "verde", EB[h], TPAL.ok, TPAL.okSoft]] as const).map(([k, t, e, col, f], i) => (
        <g key={k}>
          <Press {...toca(k)}><R x={24} y={186 + i * 46} w={96} h={36} f={f} s={col} sw={3} rx={8} /><T x={72} y={211 + i * 46} size={19} bold color={col}>{t}</T></Press>
          <Ec x={180} y={212 + i * 46} text={e} size={22} color={col} />
        </g>
      ))}
    </>
  ),
});
