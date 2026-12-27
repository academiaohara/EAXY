"use client";

import { TPAL } from "../tec1/dibujo-tec";
import { Tabla } from "../tec1b/sostenible";
import { T } from "../tec3/hoja";
import { n } from "../tec3/piezas";
import { Caja } from "../tec4/control";
import { Ec, Crono } from "./logica";
import { P, R, bien, crear, hoja, mal, type Sel } from "./montaje";

/** Tecnología Industrial II · 13 Circuitos secuenciales · 3. Biestables J-K, T y D. */

type K = "tipo" | "num" | "ent";
const NUM = [2, 3, 4] as const;
export function checkDivider({ tipo, num, ent }: Sel<K>) {
  if (tipo === 1) return mal("El D copia su entrada: con un valor fijo en D, la salida se queda quieta y no divide nada.");
  if (tipo === 0) return mal("Un R-S no sabe alternar: necesita que alguien le ordene cada vez poner o quitar.");
  if (!ent) return mal("Con T = 0 el biestable conserva su estado: la salida no cambia nunca.");
  const f = 8 / 2 ** NUM[num];
  if (f !== 1) return mal(`Cada biestable divide entre 2. Con ${NUM[num]}, los 8 Hz se quedan en ${n(f)} Hz.`);
  return bien("8, 4, 2 y 1: tres biestables T seguidos dejan un impulso por segundo.");
}

export default crear<K>({
  id: "tec2b-136",
  title: "Biestables J-K, T y D",
  hojas: [
    hoja("J-K", "Sin combinación prohibida", "La que sobraba ahora sirve para algo.", [
      ["El **J-K** funciona como el R-S: **J** pone a 1 y **K** pone a 0. Pero si las dos valen 1, la salida **cambia** al estado contrario."],
      ["Actúa en el **flanco** del reloj. Es el más completo: con él se construyen los demás."],
    ], [
      ["Símbolo del J-K", <><Caja x={240} y={150} w={140} h={170} text="" /><P d="M100,100 H170 M100,150 H170 M100,200 H170 M310,100 H380 M310,200 H380 M170,138 L188,150 L170,162" w={3.4} /><T x={196} y={109} size={26} bold color={TPAL.ok}>J</T><T x={196} y={209} size={26} bold color={TPAL.warn}>K</T><T x={286} y={109} size={26} bold color={TPAL.accent}>Q</T><Ec x={286} y={209} text="{Q}" size={26} color={TPAL.accent} /><T x={72} y={157} size={21} bold color={TPAL.blueprint}>reloj</T></>],
      ["Tabla del J-K", <Tabla key="t" x={80} y={46} cols={["J", "K", "Q"]} widths={[80, 80, 160]} rowH={46} size={24} hot={3} rows={[["0", "0", "no cambia"], ["1", "0", "1"], ["0", "1", "0"], ["1", "1", "se invierte"]]} />],
    ]),
    hoja("T", "El que alterna", "Como el botón de un bolígrafo.", [
      ["El **T** es un J-K con las dos entradas **unidas**. Con **T = 1**, la salida cambia en **cada flanco**. Con T = 0, se queda igual."],
      ["Hacen falta **dos** flancos para completar un ciclo: la frecuencia de salida es la **mitad**. Encadenando varios, se divide entre 4, 8, 16…"],
    ], [
      ["Un J-K con las entradas unidas", <><Caja x={270} y={150} w={140} h={150} text="" /><P d="M80,110 H200 M130,110 V190 H200 M340,110 H400" w={3.4} /><circle cx={130} cy={110} r={6} fill={TPAL.ink} /><T x={224} y={119} size={26} bold>J</T><T x={224} y={199} size={26} bold>K</T><T x={316} y={119} size={26} bold color={TPAL.accent}>Q</T><T x={60} y={118} size={26} bold color={TPAL.ok}>T</T></>],
      ["La salida va a la mitad", <Crono key="c" x={100} y={130} w={40} gap={90} h={40} size={22} filas={[["reloj", [0, 1, 0, 1, 0, 1, 0, 1], TPAL.steelDark], ["Q", [0, 1, 1, 0, 0, 1, 1, 0], TPAL.accent]]} />],
    ]),
    hoja("D", "El que copia", "Hace una foto en cada flanco.", [
      ["El **D** tiene una sola entrada de datos. En cada flanco, la salida **copia** lo que haya en D y lo **guarda** hasta el siguiente."],
      ["Es la pieza básica de los **registros** y las memorias. Si se activa por **nivel** se llama **latch**; por **flanco**, **flip-flop**."],
    ], [
      ["El D copia en cada flanco", <Crono key="c" x={100} y={100} w={36} gap={76} h={36} size={22} filas={[["reloj", [0, 1, 0, 1, 0, 1, 0, 1, 0], TPAL.steelDark], ["D", [1, 1, 0, 0, 1, 1, 1, 0, 0], TPAL.blueprint], ["Q", [0, 1, 1, 0, 0, 1, 1, 0, 0], TPAL.accent]]} />],
      ["Qué hace cada biestable", <Tabla key="t" x={70} y={46} cols={["tipo", "qué hace"]} widths={[90, 250]} rowH={46} size={23} rows={[["R-S", "pone o quita"], ["J-K", "también invierte"], ["T", "alterna"], ["D", "copia"]]} />],
    ]),
  ],
  eyebrow: "Divide la frecuencia",
  reto: "Un segundero a partir de 8 Hz",
  say: "¿Cuántas veces hay que partir 8 por la mitad para llegar a 1?",
  pista: "Ocho, cuatro, dos, uno. Cuenta los pasos.",
  lead: "Un cristal da 8 impulsos por segundo y el segundero necesita uno. Los biestables van en cadena: cada salida es el reloj del siguiente.",
  hint: "Elige el tipo de biestable, cuántos pones y el valor fijo de su entrada.",
  action: "Conectar el cristal",
  inicial: { tipo: 0, num: 0, ent: 0 },
  filas: [["tipo", "Biestable", "tipo", ["R-S", "D", "T"]], ["num", "Cuántos en cadena", "número", ["2", "3", "4"]], ["ent", "Entrada fija a", "entrada", ["0", "1"]]],
  caption: "Cadena de biestables",
  panel: "El segundero",
  pruebas: ({ tipo, num, ent }) => [["Alterna", tipo === 2 && ent ? "sí" : "no", tipo === 2 && ent === 1], ["Impulsos por s", tipo === 2 && ent ? n(8 / 2 ** NUM[num]) : "0", tipo === 2 && ent === 1 && num === 1]],
  parado: "Sin cristal",
  estado: (_, ok) => (ok ? "Un impulso por segundo" : "El segundero no va bien"),
  placa: ["Bien dividido", "Revisa"],
  check: checkDivider,
  dibujo: ({ tipo, num, ent }, { tested }) => {
    const c = NUM[num];
    const w = 34;
    const x0 = 122 - ((c - 1) * 52) / 2;
    const gira = tipo === 2 && ent === 1;
    const f = 8 / 2 ** c;
    return (
      <>
        {Array.from({ length: c }, (_, k) => <g key={k}><R x={x0 + k * 52 - w / 2} y={66} w={w} h={60} f={TPAL.accentSoft} s={TPAL.accent} sw={3} rx={5} /><T x={x0 + k * 52} y={102} size={tipo ? 19 : 12} bold color={TPAL.accent}>{["R-S", "D", "T"][tipo]}</T><P d={`M${x0 + k * 52 - w / 2 - 18},96 h16`} w={3} /></g>)}
        <P d={`M${x0 + (c - 1) * 52 + w / 2},96 h16`} w={3} />
        <T x={122} y={52} size={17} color={TPAL.muted}>{`entrada a ${ent}`}</T>
        <T x={46} y={164} size={17} bold color={TPAL.steelDark}>8 Hz</T>
        <P d={`M22,196 ${"h6.25 v-20 h6.25 v20 ".repeat(16)}`} s={TPAL.steelDark} w={2.6} />
        <T x={46} y={228} size={17} bold color={TPAL.accent}>salida</T>
        <P d={tested && gira ? `M22,264 ${f === 2 ? "h25 v-24 h25 v24 ".repeat(4) : f === 1 ? "h50 v-24 h50 v24 ".repeat(2) : "h100 v-24 h100 v24"}` : "M22,264 H222"} s={TPAL.accent} w={3.4} />
      </>
    );
  },
});
