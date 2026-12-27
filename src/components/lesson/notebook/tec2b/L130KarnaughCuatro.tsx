"use client";

import { TPAL } from "../tec1/dibujo-tec";
import { T } from "../tec3/hoja";
import { Press } from "../tec3/piezas";
import { Karnaugh } from "./logica";
import { bien, crear, hoja, mal, type Sel } from "./montaje";

/** Tecnología Industrial II · 12 Circuitos combinacionales · 10. Karnaugh con cuatro variables, indiferentes y ceros. */

type K = "x15" | "x2" | "x8" | "f";
const XK = [["x15", 15], ["x2", 2], ["x8", 8]] as const;
export function checkDontCare({ x15, x2, x8, f }: Sel<K>) {
  if (x2 || x8) return mal(`La casilla ${x2 ? "2" : "8"} queda lejos de los demás unos. Si la pones a 1, tendrás que cubrirla con otro producto.`);
  if (!x15) return mal("Con la casilla 15 a 0 hacen falta dos grupos de dos. Si vale 1, los cuatro unos forman un cuadrado.");
  if (f) return mal("Mira qué letras no cambian dentro del cuadrado: en sus dos columnas c vale 1, y en sus dos filas a vale 1.");
  return bien("La casilla 15 completa el cuadrado y las otras dos se dejan a 0. Queda S = c·a, una sola puerta.");
}

export default crear<K>({
  id: "tec2b-130",
  title: "Karnaugh con cuatro variables, indiferentes y ceros",
  hojas: [
    hoja("Dieciséis casillas", "Cuatro variables", "Los bordes también se tocan.", [
      ["Con **cuatro variables** el mapa es de 4 × 4, con filas y columnas en orden 00, 01, 11, 10. Un grupo de 4 deja **dos letras**; uno de 8, **una**."],
      ["La primera fila es vecina de la última, y la primera columna, de la última. Por eso las **cuatro esquinas** forman un grupo:", "=S = \\overline{c}\\cdot\\overline{a}"],
    ], [
      ["Grupo de cuatro en el centro", <Karnaugh key="k" x={130} y={62} vars={4} unos={[5, 7, 13, 15]} cell={54} lazos={[[[[1, 1, 2, 2]], TPAL.accent]]} />],
      ["Las cuatro esquinas", <Karnaugh key="k" x={130} y={62} vars={4} unos={[0, 2, 8, 10]} cell={54} lazos={[[[[0, 0, 1, 1], [3, 0, 1, 1], [0, 3, 1, 1], [3, 3, 1, 1]], TPAL.accent]]} />],
    ]),
    hoja("Indiferentes", "Casos que nunca pasan", "Si no va a ocurrir, elige lo que te convenga.", [
      ["A veces una combinación **no se da nunca** o su salida **da igual**. Se marca con una **X**. En BCD, por ejemplo, del 10 al 15."],
      ["Cada X se puede tomar como **1 o como 0**, lo que más ayude. Solo se usa como 1 si **agranda** un grupo."],
    ], [
      ["Cifra 8 o 9 en BCD", <Karnaugh key="k" x={130} y={62} vars={4} unos={[8, 9]} libres={[10, 11, 12, 13, 14, 15]} cell={54} />],
      ["Con las X, un grupo de ocho", <Karnaugh key="k" x={130} y={62} vars={4} unos={[8, 9]} libres={[10, 11, 12, 13, 14, 15]} cell={54} lazos={[[[[2, 0, 2, 4]], TPAL.accent]]} />],
    ]),
    hoja("Por los ceros", "Agrupar lo que no hay", "Si hay más unos que ceros, da la vuelta.", [
      ["También se pueden agrupar los **ceros**. Sale la función **negada**, con menos términos cuando hay pocos ceros."],
      ["Aquí los ceros dan d·c. Al negar y aplicar De Morgan:", "=\\overline{S} = d\\cdot c \\;\\Rightarrow\\; S = \\overline{d} + \\overline{c}"],
    ], [
      ["Mapa con pocos ceros", <Karnaugh key="k" x={130} y={62} vars={4} unos={[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]} cell={54} ceros />],
      ["Los cuatro ceros agrupados", <Karnaugh key="k" x={130} y={62} vars={4} unos={[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]} cell={54} ceros lazos={[[[[2, 0, 1, 4]], TPAL.warn]]} />],
    ]),
  ],
  eyebrow: "Decide las X",
  reto: "Tres casillas que dan igual",
  say: "Una X a 1 solo si completa un grupo. Si no, a 0.",
  pista: "¿Qué casilla falta para hacer un cuadrado con los tres unos?",
  lead: "La función vale 1 en 5, 7 y 13. Las casillas 2, 8 y 15 no ocurren nunca. Dales el valor que deje la función más corta.",
  hint: "Pulsa las casillas punteadas y elige la función.",
  action: "Comprobar",
  inicial: { x15: 0, x2: 1, x8: 0, f: 1 },
  filas: [["f", "La función es S =", "función", ["c·a", "c·b", "d·a"]]],
  toques: XK.map(([k, m]) => [k, `casilla ${m}`, 2] as const),
  caption: "Mapa de cuatro variables",
  panel: "El resultado",
  pruebas: ({ x15, x2, x8, f }) => [["Cuadrado de 4", x15 ? "completo" : "falta una", x15 === 1], ["Unos sueltos", String(x2 + x8), x2 + x8 === 0], ["Letras", f ? "no son esas" : "c y a", f === 0]],
  parado: "Sin comprobar",
  estado: (_, ok) => (ok ? "Basta una puerta" : "Se puede mejorar"),
  placa: ["Función mínima", "Prueba otra vez"],
  check: checkDontCare,
  dibujo: (s, { tested, ok, toca }) => (
    <Karnaugh x={46} y={72} vars={4} unos={[5, 7, 13]} libres={[15, 2, 8]} cell={46} lazos={tested && ok ? [[[[1, 1, 2, 2]], TPAL.ok]] : []} toca={(m, dibujo) => {
      const k = XK.find(([, v]) => v === m)![0];
      const [c, r] = [[2, 2], [0, 3], [3, 0]][XK.findIndex(([, v]) => v === m)];
      return <Press {...toca(k)}>{dibujo}<T x={46 + (c + 0.5) * 46} y={72 + (r + 0.5) * 46 + 8} size={22} bold color={TPAL.copperDark}>{String(s[k])}</T></Press>;
    }} />
  ),
});
