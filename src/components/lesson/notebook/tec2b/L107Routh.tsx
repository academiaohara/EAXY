"use client";

import { TPAL } from "../tec1/dibujo-tec";
import { Tabla } from "../tec1b/sostenible";
import { T } from "../tec3/hoja";
import { n } from "../tec3/piezas";
import { Curvas, segundo, Polo } from "./lazo";
import { P, R, bien, crear, hoja, mal, type Sel } from "./montaje";

/** Tecnología Industrial II · 10 Sistemas automáticos · 9. Estabilidad: el criterio de Routh. */

const A = [2, 4, 8] as const;
const KS = [20, 90, 200] as const;
type K = "a" | "k";
/** Primera columna de la tabla de Routh de s³ + a s² + 17 s + (10 + k). */
export const column = (a: number, k: number) => [1, a, (17 * a - 10 - k) / a, 10 + k] as const;
export const changes = (c: readonly number[]) => c.slice(1).filter((v, i) => v * c[i] < 0).length;
export const pointing = (k: number) => 100 / (1 + k / 10);
export function checkDish({ a, k }: Sel<K>) {
  const c = column(A[a], KS[k]);
  if (changes(c)) return mal(`En la tercera fila sale ${n(c[2], 1)}: hay ${changes(c)} cambios de signo. Dos polos caen a la derecha y la antena se pone a oscilar cada vez más.`);
  if (pointing(KS[k]) > 10) return mal(`Es estable, pero el error de apuntado es del ${n(pointing(KS[k]), 0)} %. Hace falta más ganancia.`);
  return bien(`La primera columna es toda positiva, así que es estable, y el error queda en el ${n(pointing(KS[k]), 0)} %.`);
}

export default crear<K>({
  id: "tec2b-107",
  title: "Estabilidad: el criterio de Routh",
  hojas: [
    hoja("Para qué sirve", "Estable, sin resolver", "Hallar las raíces de un polinomio de grado cuatro no le apetece a nadie.", [
      ["Un sistema es estable si todos sus polos tienen parte real negativa. El **criterio de Routh** dice cuántos están en el lado malo **sin calcularlos**."],
      ["Primer vistazo a la ecuación característica: si algún coeficiente **falta o es negativo** y hay otros positivos, el sistema **no es estable**. No hace falta seguir.", "Que todos sean positivos es necesario, pero no basta."],
    ], [
      ["Routh cuenta los polos de la derecha", <>
        <R x={60} y={40} w={180} h={220} f={TPAL.okSoft} s="none" />
        <R x={240} y={40} w={180} h={220} f={TPAL.warnSoft} s="none" />
        <P d="M50,150 H430 M240,34 V266" w={2.6} />
        <Polo x={110} y={150} color={TPAL.ok} r={9} />
        <Polo x={320} y={90} color={TPAL.warn} r={9} />
        <Polo x={320} y={210} color={TPAL.warn} r={9} />
        <T x={376} y={98} size={22} bold color={TPAL.warn}>dos</T>
      </>],
      ["Primer vistazo a tres ecuaciones", <Tabla key="t" x={34} y={64} cols={["ecuación", "¿y bien?"]} widths={[250, 160]} rowH={50} size={21} rows={[["s³ + 4s² − s + 6", "inestable"], ["s³ + 2s + 5", "inestable"], ["s³ + 8s² + 17s + 10", "hay que mirar"]]} />],
    ]),
    hoja("La tabla", "Una columna que lo dice todo", "Rellena, mira la primera columna y cuenta los cambios de signo.", [
      ["Las dos primeras filas son los coeficientes, saltando de dos en dos. Cada término nuevo sale de las dos filas de encima:", "=b_1 = \\dfrac{a_1 a_2 - a_0 a_3}{a_1}"],
      ["Es estable si en la **primera columna no hay cambios de signo**. Cada cambio es un polo a la derecha.", "Si aparece un cero, se sustituye por un número positivo muy pequeño y se sigue."],
    ], [
      ["Tabla de Routh de un polinomio de tercer grado", <Tabla key="t" x={90} y={44} cols={["fila", "1.ª", "2.ª"]} widths={[80, 110, 110]} rowH={46} size={23} rows={[["s³", "1", "17"], ["s²", "8", "100"], ["s", "4,5", "0"], ["1", "100", "0"]]} />],
      ["Dos cambios de signo en la primera columna", <>
        {["1", "2", "1", "−6", "5"].map((t, k) => <T key={k} x={200} y={60 + k * 48} size={28} bold color={t === "−6" ? TPAL.warn : TPAL.ink}>{t}</T>)}
        {[0, 1].map((k) => <g key={k}><P d={`M228,${148 + k * 48} q26,24 0,46`} s={TPAL.warn} w={3.4} /><T x={320} y={178 + k * 48} size={21} bold color={TPAL.warn}>cambio</T></g>)}
      </>],
    ]),
    hoja("La ganancia límite", "¿Hasta dónde puedo subir K?", "Subir la ganancia mejora la precisión hasta que lo estropea todo.", [
      ["En lazo cerrado la ganancia K aparece en la ecuación. Con", "=s^3 + 8s^2 + 17s + 10 + K = 0", "la tercera fila vale (136 − 10 − K)/8."],
      ["Para que sea positiva:", "=136 - 10 - K > 0 \\;\\Rightarrow\\; K < 126", "Con K = 126 está en el límite y por encima es inestable. En la práctica se deja **margen**."],
    ], [
      ["Valores de K que mantienen la estabilidad", <>
        <P d="M50,150 H430" w={3} />
        <R x={70} y={132} w={210} h={36} f={TPAL.okSoft} s={TPAL.ok} />
        <R x={280} y={132} w={140} h={36} f={TPAL.warnSoft} s={TPAL.warn} />
        <T x={175} y={112} size={22} bold color={TPAL.ok}>estable</T>
        <T x={350} y={112} size={22} bold color={TPAL.warn}>inestable</T>
        <T x={70} y={198} size={22} bold>0</T>
        <T x={280} y={198} size={22} bold>K = 126</T>
      </>],
      ["Respuesta con dos ganancias", <>
        <Curvas p={{ x: 50, y: 250, w: 270, h: 200, x0: 0, x1: 10, y0: 0, y1: 2 }} xn="tiempo" target={1} curvas={[[segundo(0.3, 2.2), TPAL.ok], [(t) => 1 - 0.16 * Math.exp(0.18 * t) * Math.cos(3 * t), TPAL.warn]]} />
        <T x={394} y={110} size={21} bold color={TPAL.warn}>K = 150</T>
        <T x={394} y={166} size={21} bold color={TPAL.ok}>K = 60</T>
      </>],
    ]),
  ],
  eyebrow: "Ajusta la antena",
  reto: "Apuntar al satélite sin temblar",
  say: "La ganancia mejora la puntería. El freno te deja subirla sin perder la estabilidad.",
  pista: "La tercera fila vale (17a − 10 − K)/a. Tiene que ser positiva.",
  lead: "La ecuación de la antena es s³ + a s² + 17 s + 10 + K = 0. Debe ser estable y apuntar con un error del 10 % como mucho.",
  hint: "Elige el freno del motor, a, y la ganancia K.",
  action: "Apuntar",
  inicial: { a: 0, k: 0 },
  filas: [["a", "Freno del motor", "freno", ["2", "4", "8"]], ["k", "Ganancia", "ganancia", ["20", "90", "200"]]],
  caption: "Primera columna de Routh",
  panel: "La antena",
  pruebas: ({ a, k }) => {
    const c = changes(column(A[a], KS[k]));
    return [["Cambios de signo", String(c), c === 0], ["Error ≤ 10 %", c ? "sin medida" : `${n(pointing(KS[k]), 0)} %`, !c && pointing(KS[k]) <= 10]];
  },
  parado: "Antena parada",
  estado: (_, ok) => (ok ? "Fija en el satélite" : "No apunta bien"),
  placa: ["Buen ajuste", "No vale"],
  check: checkDish,
  dibujo: ({ a, k }, { tested }) => {
    const c = column(A[a], KS[k]);
    return (
      <>
        <R x={46} y={44} w={150} h={208} sw={2.4} rx={6} />
        {["s³", "s²", "s", "1"].map((t, i) => (
          <g key={t}>
            {i > 0 && <P d={`M46,${44 + i * 52} H196`} s={TPAL.steelMid} w={1.6} />}
            <T x={76} y={78 + i * 52} size={21} color={TPAL.muted}>{t}</T>
            <T x={148} y={78 + i * 52} size={24} bold color={!tested ? TPAL.ink : c[i] < 0 ? TPAL.warn : TPAL.ok}>{i === 2 && !tested ? "¿?" : n(c[i], 1)}</T>
          </g>
        ))}
        <P d="M104,44 V252" s={TPAL.steelMid} w={1.6} />
      </>
    );
  },
});
