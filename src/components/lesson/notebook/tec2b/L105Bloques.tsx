"use client";

import { TPAL } from "../tec1/dibujo-tec";
import { Barras } from "../tec1b/sostenible";
import { Flecha } from "../tec3/electronica";
import { T } from "../tec3/hoja";
import { n } from "../tec3/piezas";
import { Caja } from "../tec4/control";
import { Lazo, Fila } from "./lazo";
import { P, bien, crear, hoja, mal, type Sel } from "./montaje";

/** Tecnología Industrial II · 10 Sistemas automáticos · 7. Diagramas de bloques y su álgebra. */

const G = [10, 100, 1000] as const;
const H = [0.05, 0.2, 0.5] as const;
type K = "tipo" | "g" | "h";
/** Ganancia total de los dos bloques en serie, en paralelo o en anillo. */
export const total = (tipo: number, g: number, h: number) => [g * h, g + h, g / (1 + g * h)][tipo];
export const drift = (tipo: number, g: number, h: number) => 100 * (1 - total(tipo, g / 2, h) / total(tipo, g, h));
export function checkAmp({ tipo, g, h }: Sel<K>) {
  const [t, d] = [total(tipo, G[g], H[h]), drift(tipo, G[g], H[h])];
  if (Math.abs(t - 5) > 0.1) return mal(`${["En serie, los bloques se multiplican", "En paralelo, se suman", "En anillo, G/(1 + GH)"][tipo]}: la ganancia sale ${n(t, t > 100 ? 0 : 2)}. Hace falta entre 4,9 y 5,1.`);
  if (d > 5) return mal(`La ganancia es 5, pero al calentarse el amplificador pierde la mitad y el volumen cae un ${n(d, 0)} %. Nada lo corrige.`);
  return bien(`En anillo la ganancia es ${n(t, 2)}, casi 1/H. Aunque el amplificador pierda la mitad, solo cambia un ${n(d, 1)} %.`);
}

export default crear<K>({
  id: "tec2b-105",
  title: "Diagramas de bloques y su álgebra",
  hojas: [
    hoja("Un bloque", "De la causa al efecto", "Entra la causa, sale el efecto. Nunca al revés.", [
      ["Cada componente es un **bloque** con su función de transferencia. Las **flechas** llevan las señales. La salida es la entrada **por** el bloque."],
      ["Una fuerza cambia la velocidad de una masa. Causa, la fuerza; efecto, la velocidad:", "=\\dfrac{v(s)}{F(s)} = \\dfrac{1}{m\\,s}"],
    ], [
      ["Bloque que multiplica", <><Caja x={240} y={140} w={130} h={80} text="× 4" size={32} /><Flecha x1={70} y1={140} x2={168} y2={140} width={5} head={10} color={TPAL.blueprint} /><Flecha x1={310} y1={140} x2={410} y2={140} width={5} head={10} color={TPAL.warn} /><T x={110} y={116} size={26} bold color={TPAL.blueprint}>3</T><T x={370} y={116} size={26} bold color={TPAL.warn}>12</T></>],
      ["De la fuerza a la velocidad", <><Caja x={240} y={140} w={130} h={80} text="1/(m s)" size={27} /><Flecha x1={70} y1={140} x2={168} y2={140} width={5} head={10} color={TPAL.blueprint} /><Flecha x1={310} y1={140} x2={410} y2={140} width={5} head={10} color={TPAL.warn} /><T x={110} y={116} size={23} bold color={TPAL.blueprint}>fuerza</T><T x={370} y={116} size={23} bold color={TPAL.warn}>velocidad</T></>],
    ]),
    hoja("Serie y paralelo", "Multiplicar o sumar", "Uno detrás de otro, por. Uno al lado del otro, más.", [
      ["En **serie**, la salida de uno entra en el siguiente. Las funciones se **multiplican**, en el orden que quieras:", "=G = G_1\\,G_2"],
      ["En **paralelo**, los dos reciben la misma entrada y un sumador junta las salidas. Las funciones se **suman**:", "=G = G_1 + G_2"],
    ], [
      ["Bloques en serie", <><Fila x={36} y={120} items={["4", "2,5"]} w={120} h={64} size={28} /><T x={240} y={230} size={26} bold color={TPAL.accent}>4 · 2,5 = 10</T></>],
      ["Bloques en paralelo", <>
        <P d="M40,140 H110 M110,80 V200 M110,80 H176 M110,200 H176 M284,80 H350 V118 M284,200 H350 V162" w={3} />
        <circle cx={110} cy={140} r={5} fill={TPAL.ink} />
        <Caja x={230} y={80} w={108} h={56} text="4" size={28} />
        <Caja x={230} y={200} w={108} h={56} text="2,5" size={28} />
        <circle cx={350} cy={140} r={20} fill="#ffffff" stroke={TPAL.accent} strokeWidth={3} />
        <P d="M340,140 H360 M350,130 V150" s={TPAL.accent} w={3} />
        <Flecha x1={372} y1={140} x2={440} y2={140} width={3} head={8} />
        <T x={240} y={280} size={26} bold color={TPAL.accent}>4 + 2,5 = 6,5</T>
      </>],
    ]),
    hoja("En anillo", "El lazo cerrado", "La realimentación cambia ganancia por estabilidad.", [
      ["Si la salida vuelve por un bloque H y se **resta** a la entrada:", "=\\dfrac{V}{U} = \\dfrac{G}{1 + G\\,H}", "Con G = 4 y H = 0,5 queda 4/3 = 1,33."],
      ["Si G es **muy grande**, el 1 casi no cuenta y la ganancia vale **1/H**. Ya no importa que G envejezca o se caliente: manda H, que se elige con piezas precisas."],
    ], [
      ["Anillo con realimentación", <Lazo key="l" y={36} reg="4" planta="1" cap="0,5" />],
      ["Al aumentar G, la ganancia tiende a 1/H", <Barras key="b" x={130} y={64} w={220} max={5} h={34} gap={66} size={21} rows={[["G = 10", 3.33, "3,33", TPAL.steelDark], ["G = 100", 4.76, "4,76", TPAL.blueprint], ["G = 1 000", 4.98, "4,98", TPAL.accent]]} />],
    ]),
  ],
  eyebrow: "Combina los bloques",
  reto: "Un volumen que no cambie",
  say: "Hay más de una forma de llegar a 5. Solo una aguanta el calor.",
  pista: "En anillo y con G muy grande, la ganancia es 1/H. ¿Qué H da 5?",
  lead: "Un amplificador debe multiplicar por 5 (entre 4,9 y 5,1). Al calentarse, G baja a la mitad y el total no puede variar más de un 5 %.",
  hint: "Elige la conexión y el valor de los dos bloques.",
  action: "Calentar el amplificador",
  inicial: { tipo: 0, g: 0, h: 0 },
  filas: [["tipo", "Conexión", "conexión", ["Serie", "Paralelo", "Anillo"]], ["g", "Amplificador G", "G", ["10", "100", "1 000"]], ["h", "Bloque H", "H", ["0,05", "0,2", "0,5"]]],
  caption: "Dos bloques",
  panel: "Resultado",
  pruebas: ({ tipo, g, h }) => {
    const [t, d] = [total(tipo, G[g], H[h]), drift(tipo, G[g], H[h])];
    return [["De 4,9 a 5,1", n(t, t > 100 ? 0 : 2), Math.abs(t - 5) <= 0.1], ["Cambia ≤ 5 %", `${n(d, d < 10 ? 1 : 0)} %`, d <= 5]];
  },
  parado: "En frío",
  estado: (_, ok) => (ok ? "El volumen no cambia" : "El sonido no es el pedido"),
  placa: ["Buen diseño", "No cumple"],
  check: checkAmp,
  dibujo: ({ tipo, g, h }) => {
    const [a, b] = [`${n(G[g], 0)}`, n(H[h])];
    if (tipo === 0) return <><P d="M12,150 H232" w={3} /><Caja x={78} y={150} w={72} h={50} text={a} size={22} /><Caja x={174} y={150} w={72} h={50} text={b} size={22} color={TPAL.accent} fill={TPAL.accentSoft} /></>;
    const anillo = tipo === 2;
    return (
      <>
        <P d={anillo ? "M10,100 H232 M208,100 V210 H52 V118" : "M10,150 H44 V96 H196 V136 M44,150 V204 H196 V164 M210,150 H234"} w={3} />
        <Caja x={anillo ? 134 : 120} y={anillo ? 100 : 96} w={80} h={50} text={a} size={22} />
        <Caja x={anillo ? 134 : 120} y={anillo ? 210 : 204} w={80} h={50} text={b} size={22} color={TPAL.accent} fill={TPAL.accentSoft} />
        <circle cx={anillo ? 52 : 196} cy={anillo ? 100 : 150} r={15} fill="#ffffff" stroke={TPAL.accent} strokeWidth={2.6} />
        <P d={anillo ? "M45,100 H59" : "M189,150 H203 M196,143 V157"} s={TPAL.accent} w={2.8} />
      </>
    );
  },
});
