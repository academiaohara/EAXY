"use client";

import { TPAL } from "../tec1/dibujo-tec";
import { Tabla } from "../tec1b/sostenible";
import { T } from "../tec3/hoja";
import { Ec, Puerta } from "./logica";
import { P, bien, crear, hoja, mal, type Sel } from "./montaje";

/** Tecnología Industrial II · 12 Circuitos combinacionales · 5. Puertas OR, AND y NOT. */

type K = "neg" | "g1" | "g2";
/** Salida del circuito: primero cinturón y puerta en g1; después, el motor en g2. `neg` dice qué entrada se niega. */
export function belt({ neg, g1, g2 }: Sel<K>, m: boolean, c: boolean, p: boolean) {
  const [M, B, D] = [neg === 0 ? !m : m, neg === 1 ? !c : c, neg === 2 ? !p : p];
  const mid = g1 ? B || D : B && D;
  return g2 ? M || mid : M && mid;
}
const CASOS = [[true, false, false], [true, true, false], [true, true, true], [false, false, true]] as const;
const quiere = (m: boolean, c: boolean, p: boolean) => m && (!c || p);
export function checkBelt(s: Sel<K>) {
  for (let k = 0; k < 8; k += 1) {
    const [m, c, p] = [(k & 4) > 0, (k & 2) > 0, (k & 1) > 0];
    if (belt(s, m, c, p) !== quiere(m, c, p)) return mal(`Con el motor ${m ? "en marcha" : "parado"}, el cinturón ${c ? "puesto" : "suelto"} y la puerta ${p ? "abierta" : "cerrada"}, el aviso ${quiere(m, c, p) ? "debería lucir y no luce" : "luce sin motivo"}.`);
  }
  return bien("El NOT convierte «puesto» en «sin poner». La OR reúne los dos peligros y la AND exige que el motor esté en marcha.");
}

export default crear<K>({
  id: "tec2b-125",
  title: "Puertas OR, AND y NOT",
  hojas: [
    hoja("Suma lógica", "La puerta OR", "Basta con que una diga que sí.", [
      ["La salida es 1 si **alguna** entrada es 1. Se escribe como una suma:", "=S = a + b", "Ojo: 1 + 1 = 1. No es una suma de números, sino de condiciones."],
      ["Equivale a dos interruptores **en paralelo**. El integrado **7432** lleva cuatro puertas OR de dos entradas."],
    ], [
      ["Puerta OR", <><Puerta x={220} y={150} g="OR" k={3} /><Ec x={76} y={132} text="a" size={27} /><Ec x={76} y={186} text="b" size={27} /><Ec x={400} y={160} text="a + b" size={27} color={TPAL.accent} /></>],
      ["Tabla de la OR", <Tabla key="t" x={105} y={46} cols={["b", "a", "S"]} widths={[90, 90, 90]} rowH={46} size={25} rows={[["0", "0", "0"], ["0", "1", "1"], ["1", "0", "1"], ["1", "1", "1"]]} />],
    ]),
    hoja("Producto lógico", "La puerta AND", "Todas tienen que decir que sí.", [
      ["La salida es 1 solo si **todas** las entradas son 1. Se escribe como un producto:", "=S = a\\cdot b"],
      ["Equivale a dos interruptores **en serie**. El integrado **7408** lleva cuatro puertas AND de dos entradas."],
    ], [
      ["Puerta AND", <><Puerta x={220} y={150} g="AND" k={3} /><Ec x={76} y={132} text="a" size={27} /><Ec x={76} y={186} text="b" size={27} /><Ec x={396} y={160} text="a·b" size={27} color={TPAL.accent} /></>],
      ["Tabla de la AND", <Tabla key="t" x={105} y={46} cols={["b", "a", "S"]} widths={[90, 90, 90]} rowH={46} size={25} hot={3} rows={[["0", "0", "0"], ["0", "1", "0"], ["1", "0", "0"], ["1", "1", "1"]]} />],
    ]),
    hoja("Negación", "La puerta NOT", "Le da la vuelta a lo que entra.", [
      ["Tiene **una sola entrada** y saca lo contrario. Se escribe con una barra encima:", "=S = \\overline{a}", "El integrado **7404** lleva seis inversores."],
      ["Las puertas se **encadenan**: la salida de una es la entrada de otra. Para leer un circuito, escribe la expresión a la salida de cada puerta, de izquierda a derecha."],
    ], [
      ["Puerta NOT", <><Puerta x={220} y={150} g="NOT" k={3} /><Ec x={76} y={160} text="a" size={27} /><Ec x={390} y={160} text="{a}" size={29} color={TPAL.accent} /></>],
      ["Circuito con dos puertas", <>
        <Puerta x={170} y={110} g="NOT" k={1.8} /><Puerta x={330} y={126} g="AND" k={1.8} />
        <P d="M249,110 H258 M98,142 H258" w={2.8} />
        <Ec x={76} y={118} text="b" size={25} /><Ec x={76} y={152} text="a" size={25} /><Ec x={240} y={92} text="{b}" size={25} color={TPAL.accent} /><Ec x={424} y={112} text="a·{b}" size={25} color={TPAL.accent} />
      </>],
    ]),
  ],
  eyebrow: "Monta el circuito",
  reto: "El aviso del cinturón",
  say: "Di la frase en voz alta: motor en marcha y… ¿qué más?",
  pista: "La señal c vale 1 con el cinturón puesto, pero el peligro es que no lo esté.",
  lead: "El aviso luce con el motor en marcha si el cinturón está suelto o la puerta, abierta. Con 1: motor en marcha (m), cinturón puesto (c) y puerta abierta (p).",
  hint: "Elige qué señal se niega y las dos puertas.",
  action: "Probar los ocho casos",
  inicial: { neg: 0, g1: 0, g2: 1 },
  filas: [["neg", "El NOT va en", "negada", ["m", "c", "p"]], ["g1", "Puerta de c y p", "primera", ["AND", "OR"]], ["g2", "Puerta final, con m", "final", ["AND", "OR"]]],
  caption: "Circuito del aviso",
  panel: "Aviso: m c p",
  pruebas: (s) => CASOS.map(([m, c, p]) => [`${+m} ${+c} ${+p}`, belt(s, m, c, p) ? "luce" : "apagado", belt(s, m, c, p) === quiere(m, c, p)] as const),
  parado: "Contacto quitado",
  estado: (_, ok) => (ok ? "Avisa cuando debe" : "Falla algún caso"),
  check: checkBelt,
  dibujo: ({ neg, g1, g2 }, { tested, ok }) => (
    <>
      {["m", "c", "p"].map((t, k) => { const y = [80, 158, 222][k]; return <g key={t}><T x={16} y={y + 7} size={22} bold color={TPAL.blueprint}>{t}</T>{neg === k ? <Puerta x={66} y={y} g="NOT" k={0.9} /> : <P d={`M32,${y} H106`} w={2.8} />}</g>; })}
      <P d="M104,158 V181 H106 M104,222 V199 H106" w={2.8} />
      <Puerta x={146} y={190} g={g1 ? "OR" : "AND"} k={1} on={tested && ok} />
      <P d="M106,80 H136 V111 H150 M190,190 V150 H136 V129 H150" w={2.8} />
      <Puerta x={186} y={120} g={g2 ? "OR" : "AND"} k={1} on={tested && ok} />
      <T x={216} y={104} size={18} bold color={TPAL.accent}>S</T>
    </>
  ),
});
