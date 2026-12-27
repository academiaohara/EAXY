"use client";

import { TPAL } from "../tec1/dibujo-tec";
import { Resta } from "../tec1b/automatica";
import { Tabla } from "../tec1b/sostenible";
import { T } from "../tec3/hoja";
import { Caja } from "../tec4/control";
import { P, R, bien, crear, hoja, mal, type Sel } from "./montaje";

/** Tecnología Industrial II · 10 Sistemas automáticos · 8. Simplificar un diagrama de bloques. */

type K = "a" | "b" | "c";
const PASO = ["Serie", "Lazo A", "Lazo B"] as const;
export function checkOrder({ a, b, c }: Sel<K>) {
  if (a === 0) return mal("Aún no están en serie: entre los dos bloques hay un sumador al que llega el lazo A. Primero hay que quitarlo.");
  if (a === 2) return mal("El lazo B abarca todo. No se puede cerrar hasta que dentro quede un solo bloque.");
  if (b === 1) return mal("El lazo A ya está resuelto. Ahora quedan dos bloques seguidos.");
  if (b === 2) return mal("Dentro del lazo B todavía hay dos bloques. Júntalos antes.");
  if (c !== 2) return mal("Solo queda el lazo exterior, el B. Ciérralo para tener un único bloque.");
  return bien("Lazo A: 6/(1 + 6 · 0,5) = 1,5. En serie: 4 · 1,5 = 6. Lazo B: 6/(1 + 6 · 0,5) = 1,5. El sistema entero equivale a un bloque de 1,5.");
}

export default crear<K>({
  id: "tec2b-106",
  title: "Simplificar un diagrama de bloques",
  hojas: [
    hoja("El método", "De dentro hacia fuera", "Como con los paréntesis: se empieza por el más interior.", [
      ["Para reducir un diagrama a **un solo bloque** se repiten tres operaciones: **serie**, multiplicar; **paralelo**, sumar; **lazo**, G/(1 + G H)."],
      ["Se resuelven primero los **lazos interiores** y se termina con el **exterior**.", "Un lazo solo se puede cerrar cuando dentro queda un único bloque."],
    ], [
      ["Las tres reducciones", <Tabla key="t" x={60} y={64} cols={["conexión", "queda"]} widths={[170, 190]} rowH={50} size={22} rows={[["serie", "G₁ · G₂"], ["paralelo", "G₁ + G₂"], ["lazo", "G/(1 + G H)"]]} />],
      ["Lazo interior dentro de otro exterior", <>
        <R x={150} y={70} w={210} h={130} f={TPAL.accentSoft} s={TPAL.accent} rx={12} />
        <R x={60} y={40} w={350} h={220} f="none" s={TPAL.blueprint} rx={14} sw={3} />
        <T x={255} y={144} size={24} bold color={TPAL.accent}>primero</T>
        <T x={235} y={236} size={24} bold color={TPAL.blueprint}>después</T>
      </>],
    ]),
    hoja("Mover una rama", "Que todo siga igual", "Puedes cambiar una rama de sitio si compensas lo que se pierde.", [
      ["A veces ninguna regla sirve porque una rama **estorba**. Entonces se **traslada** al otro lado de un bloque. La señal que lleva debe seguir siendo **la misma**."],
      ["Si una rama que salía **después** de G pasa a salir **antes**, hay que añadirle un bloque **G**. En el sentido contrario, un bloque **1/G**."],
    ], [
      ["Rama tomada después del bloque", <>
        <P d="M50,110 H430 M330,110 V220 H430" w={3} />
        <circle cx={330} cy={110} r={5} fill={TPAL.ink} />
        <Caja x={200} y={110} w={100} h={56} text="× 4" size={26} />
        <T x={90} y={92} size={24} bold color={TPAL.blueprint}>3</T>
        <T x={400} y={92} size={24} bold color={TPAL.warn}>12</T>
        <T x={400} y={206} size={24} bold color={TPAL.warn}>12</T>
      </>],
      ["La misma rama tomada antes", <>
        <P d="M50,110 H430 M110,110 V220 H430" w={3} />
        <circle cx={110} cy={110} r={5} fill={TPAL.ink} />
        <Caja x={240} y={110} w={100} h={56} text="× 4" size={26} />
        <Caja x={240} y={220} w={100} h={56} text="× 4" size={26} color={TPAL.accent} fill={TPAL.accentSoft} />
        <T x={76} y={92} size={24} bold color={TPAL.blueprint}>3</T>
        <T x={400} y={92} size={24} bold color={TPAL.warn}>12</T>
        <T x={400} y={206} size={24} bold color={TPAL.warn}>12</T>
      </>],
    ]),
    hoja("Un ejemplo", "Dos bloques y un lazo", "Números pequeños para ver el camino.", [
      ["Dos bloques, 2 y 3, en serie dentro de un lazo con H = 1. Primero, la **serie**:", "=G = 2\\cdot 3 = 6"],
      ["Después se **cierra el lazo**:", "=\\dfrac{6}{1 + 6\\cdot 1} = \\dfrac{6}{7} \\approx 0{,}86", "Con letras se hace igual. Solo cambia que las expresiones son más largas."],
    ], [
      ["Dos bloques en serie dentro de un lazo", <>
        <P d="M20,110 H460 M430,110 V230 H70 V132" w={3} />
        <Resta x={70} y={110} />
        <Caja x={180} y={110} w={96} h={56} text="2" size={27} color={TPAL.accent} fill={TPAL.accentSoft} />
        <Caja x={330} y={110} w={96} h={56} text="3" size={27} color={TPAL.accent} fill={TPAL.accentSoft} />
        <Caja x={255} y={230} w={96} h={50} text="1" size={25} />
      </>],
      ["El lazo reducido a un bloque", <>
        <P d="M20,90 H460 M410,90 V190 H90 V112" w={3} />
        <Resta x={90} y={90} />
        <Caja x={250} y={90} w={96} h={56} text="6" size={27} color={TPAL.accent} fill={TPAL.accentSoft} />
        <Caja x={250} y={190} w={96} h={48} text="1" size={25} />
        <T x={250} y={270} size={27} bold color={TPAL.accent}>equivale a 0,86</T>
      </>],
    ]),
  ],
  eyebrow: "Reduce el diagrama",
  reto: "Dos lazos, uno dentro de otro",
  say: "Busca siempre lo que se puede reducir ya, sin nada en medio.",
  pista: "Un lazo está listo cuando dentro tiene un solo bloque. ¿Cuál lo cumple al empezar?",
  lead: "El control de un motor tiene un lazo interior, A, y otro exterior, B. Hay que dejarlo en un solo bloque.",
  hint: "Elige qué reducción haces en cada paso.",
  action: "Reducir",
  inicial: { a: 0, b: 0, c: 0 },
  filas: [["a", "Primero", "primero", PASO], ["b", "Segundo", "segundo", PASO], ["c", "Tercero", "tercero", PASO]],
  caption: "Diagrama del motor",
  panel: "Los pasos",
  pruebas: ({ a, b, c }) => {
    const k = a !== 1 ? 0 : b !== 0 ? 1 : c !== 2 ? 2 : 3;
    return ["Paso 1", "Paso 2", "Paso 3"].map((t, i) => [t, k > i ? "bien" : k === i ? "imposible" : "no se llega", k > i] as const);
  },
  parado: "Sin reducir",
  estado: (_, ok) => (ok ? "Un solo bloque; 1,5" : "Te has quedado atascado"),
  placa: ["Reducido", "Cambia el orden"],
  check: checkOrder,
  dibujo: ({ a, b, c }, { tested }) => {
    const k = !tested || a !== 1 ? 0 : b !== 0 ? 1 : c !== 2 ? 2 : 3;
    const suma = (x: number) => <><circle cx={x} cy={110} r={11} fill="#ffffff" stroke={TPAL.accent} strokeWidth={2.4} /><P d={`M${x - 5},110 h10`} s={TPAL.accent} w={2.4} /></>;
    if (k === 3) return <><P d="M20,130 H226" w={3} /><Caja x={123} y={130} w={90} h={56} text="1,5" size={26} color={TPAL.accent} fill={TPAL.accentSoft} /></>;
    return (
      <>
        <P d="M8,110 H234 M222,110 V232 H30 V121" w={2.8} />
        {suma(30)}
        <Caja x={126} y={232} w={52} h={34} text="0,5" size={18} />
        <T x={170} y={222} size={18} bold color={TPAL.blueprint}>B</T>
        {k < 2 && <Caja x={72} y={110} w={40} h={38} text="4" size={21} />}
        {k === 0 && <><P d="M204,110 V172 H118 V121" w={2.8} />{suma(118)}<Caja x={164} y={110} w={40} h={38} text="6" size={21} /><Caja x={162} y={172} w={46} h={32} text="0,5" size={18} /><T x={106} y={166} size={18} bold color={TPAL.accent}>A</T></>}
        {k === 1 && <Caja x={164} y={110} w={52} h={38} text="1,5" size={21} color={TPAL.accent} fill={TPAL.accentSoft} />}
        {k === 2 && <Caja x={126} y={110} w={52} h={38} text="6" size={21} color={TPAL.accent} fill={TPAL.accentSoft} />}
      </>
    );
  },
});
