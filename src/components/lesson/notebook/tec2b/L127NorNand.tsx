"use client";

import { gateOut } from "../interactivos/Puertas";
import { TPAL } from "../tec1/dibujo-tec";
import { Tabla } from "../tec1b/sostenible";
import { T } from "../tec3/hoja";
import { Ec, Puerta } from "./logica";
import { P, bien, crear, hoja, mal, type Sel } from "./montaje";

/** Tecnología Industrial II · 12 Circuitos combinacionales · 7. Puertas NOR, NAND y XOR. */

const G = ["AND", "OR", "NAND", "NOR", "XOR"] as const;
type K = "esc" | "pre" | "dep";
const quiere = [(a: boolean, b: boolean) => a !== b, (a: boolean, b: boolean) => !(a && b), (a: boolean, b: boolean) => !(a || b)];
export function checkGates(s: Sel<K>) {
  const nombres = ["En la escalera", "En los precintos", "En el depósito"];
  const sel = [s.esc, s.pre, s.dep];
  for (let j = 0; j < 3; j += 1) for (const [a, b] of [[false, false], [false, true], [true, false], [true, true]] as const) {
    const out = gateOut(G[sel[j]], a, b);
    if (out !== quiere[j](a, b)) return mal(`${nombres[j]}, con ${+a} y ${+b} la puerta ${G[sel[j]]} da ${+out}, y ${["la luz", "la alarma", "la bomba"][j]} debe estar a ${+quiere[j](a, b)}.`);
  }
  return bien("XOR: cambia al mover cualquiera. NAND: salta en cuanto falta uno. NOR: solo funciona si los dos sensores están a cero.");
}

export default crear<K>({
  id: "tec2b-127",
  title: "Puertas NOR, NAND y XOR",
  hojas: [
    hoja("NOR", "Ni una ni otra", "Una OR con un inversor detrás.", [
      ["La salida es 1 solo si **todas** las entradas son **0**.", "=S = \\overline{a + b}"],
      ["El círculo del símbolo significa **negación**. El integrado **7402** lleva cuatro NOR de dos entradas."],
    ], [
      ["Puerta NOR", <><Puerta x={200} y={150} g="NOR" k={2.8} /><Ec x={64} y={134} text="a" size={27} /><Ec x={64} y={184} text="b" size={27} /><Ec x={384} y={160} text="{a + b}" size={28} color={TPAL.accent} /></>],
      ["Tabla de la NOR", <Tabla key="t" x={105} y={46} cols={["b", "a", "S"]} widths={[90, 90, 90]} rowH={46} size={25} hot={0} rows={[["0", "0", "1"], ["0", "1", "0"], ["1", "0", "0"], ["1", "1", "0"]]} />],
    ]),
    hoja("NAND", "No todas", "Una AND con un inversor detrás.", [
      ["La salida es 0 solo si **todas** las entradas son **1**. Con que falte una, es 1.", "=S = \\overline{a\\cdot b}"],
      ["El integrado **7400** lleva cuatro NAND. NAND y NOR son **universales**: con un solo tipo se construye cualquier circuito. Uniendo sus entradas, ya hacen de NOT."],
    ], [
      ["Puerta NAND", <><Puerta x={200} y={150} g="NAND" k={2.8} /><Ec x={64} y={134} text="a" size={27} /><Ec x={64} y={184} text="b" size={27} /><Ec x={384} y={160} text="{a·b}" size={28} color={TPAL.accent} /></>],
      ["Una NAND que hace de NOT", <><Puerta x={220} y={150} g="NAND" k={2.6} /><P d="M116,126.6 V173.4 M70,150 H116" w={3} /><circle cx={116} cy={150} r={6} fill={TPAL.ink} /><Ec x={48} y={158} text="a" size={27} /><Ec x={376} y={160} text="{a}" size={28} color={TPAL.accent} /></>],
    ]),
    hoja("XOR", "O una u otra, pero no las dos", "Se enciende cuando son distintas.", [
      ["La **OR exclusiva** da 1 si las entradas son **distintas**:", "=S = a\\oplus b = a\\cdot\\overline{b} + \\overline{a}\\cdot b"],
      ["Sirve para **comparar** bits, para **sumar** y para la luz de una escalera: si se mueve cualquiera de los dos interruptores, la salida cambia. Integrado **7486**."],
    ], [
      ["Puerta XOR", <><Puerta x={200} y={150} g="XOR" k={2.8} /><Ec x={64} y={134} text="a" size={27} /><Ec x={64} y={184} text="b" size={27} /><Ec x={384} y={160} text="a ⊕ b" size={28} color={TPAL.accent} /></>],
      ["Tabla de la XOR", <Tabla key="t" x={105} y={46} cols={["b", "a", "S"]} widths={[90, 90, 90]} rowH={46} size={25} rows={[["0", "0", "0"], ["0", "1", "1"], ["1", "0", "1"], ["1", "1", "0"]]} />],
    ]),
  ],
  eyebrow: "Una puerta para cada cosa",
  reto: "Tres encargos con dos entradas",
  say: "Imagina los cuatro casos de cada encargo. Luego busca la puerta que los cumple.",
  pista: "«Falta alguno» es lo contrario de «están los dos».",
  lead: "Luz de escalera que cambia al mover cualquier interruptor. Alarma que salta si falta algún precinto (1: puesto). Bomba que llena solo si ninguno de los dos sensores toca agua (1: toca).",
  hint: "Elige una puerta para cada encargo.",
  action: "Probar los cuatro casos",
  inicial: { esc: 1, pre: 0, dep: 1 },
  filas: [["esc", "Luz de la escalera", "escalera", G], ["pre", "Alarma de precintos", "precintos", G], ["dep", "Bomba del depósito", "depósito", G]],
  caption: "Tres puertas",
  panel: "Casos correctos",
  pruebas: (s) => [s.esc, s.pre, s.dep].map((g, j) => {
    const c = [0, 1, 2, 3].filter((k) => gateOut(G[g], k > 1, k % 2 === 1) === quiere[j](k > 1, k % 2 === 1)).length;
    return [["Escalera", "Precintos", "Depósito"][j], `${c} de 4`, c === 4] as const;
  }),
  parado: "Sin probar",
  estado: (_, ok) => (ok ? "Los tres funcionan" : "Alguno no cumple"),
  placa: ["Bien elegidas", "Revisa"],
  check: checkGates,
  dibujo: (s) => <>{[s.esc, s.pre, s.dep].map((g, k) => <g key={k}><Puerta x={92} y={72 + k * 80} g={G[g]} k={1.4} /><T x={194} y={78 + k * 80} size={18} bold color={TPAL.accent}>{["luz", "alarma", "bomba"][k]}</T></g>)}</>,
});
