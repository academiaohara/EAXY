"use client";

import { TPAL } from "../tec1/dibujo-tec";
import { Tabla } from "../tec1b/sostenible";
import { Flecha } from "../tec3/electronica";
import { T } from "../tec3/hoja";
import { Caja } from "../tec4/control";
import { Curvas } from "./lazo";
import { bien, crear, hoja, mal, type Sel } from "./montaje";

/** Tecnología Industrial II · 10 Sistemas automáticos · 5. La transformada de Laplace. */

type K = "a" | "b" | "c";
const F = ["1", "1/s", "1/s²", "1/(s+2)"] as const;
const TIEMPO: readonly ((t: number) => number)[] = [(t) => (t > 0.02 && t < 0.12 ? 1.4 : 0), () => 1, (t) => t * 0.45, (t) => Math.exp(-2 * t)];
const NOMBRE = ["un golpe instantáneo", "un escalón", "una rampa", "una exponencial que decae"] as const;
export function checkPairs({ a, b, c }: Sel<K>) {
  if (a !== 1) return mal(`La primera señal es un escalón, y ${F[a]} es la transformada de ${NOMBRE[a]}.`);
  if (b !== 2) return mal(`La segunda señal crece sin parar: es una rampa. Has puesto ${F[b]}, la de ${NOMBRE[b]}.`);
  if (c !== 3) return mal(`La tercera señal decae hasta cero. Has puesto ${F[c]}, la de ${NOMBRE[c]}.`);
  return bien("Escalón, 1/s. Rampa, 1/s²: integrar el escalón es dividir otra vez entre s. La exponencial que decae con a = −2 da 1/(s+2).");
}

export default crear<K>({
  id: "tec2b-103",
  title: "La transformada de Laplace",
  hojas: [
    hoja("Para qué", "Cambiar de idioma", "Un problema difícil en el tiempo se vuelve fácil en s.", [
      ["Los sistemas se describen con ecuaciones **diferenciales**. La **transformada de Laplace** las convierte en ecuaciones **algebraicas**, con sumas y productos. Se resuelven y se vuelve al tiempo."],
      ["Convierte una función del tiempo en otra de la variable compleja s:", "=F(s) = \\int_0^{\\infty} e^{-st}\\,f(t)\\,dt", "La integral no hay que hacerla cada vez: está en **tablas**."],
    ], [
      ["Ida y vuelta entre el tiempo y la variable s", <>
        <Caja x={110} y={90} w={150} h={56} text="tiempo" size={22} />
        <Caja x={370} y={90} w={150} h={56} text="variable s" color={TPAL.accent} fill={TPAL.accentSoft} size={22} />
        <Caja x={370} y={220} w={150} h={56} text="resuelto" color={TPAL.accent} fill={TPAL.accentSoft} size={22} />
        <Caja x={110} y={220} w={150} h={56} text="solución" size={22} />
        <Flecha x1={190} y1={90} x2={290} y2={90} width={4} head={9} color={TPAL.accent} />
        <Flecha x1={370} y1={122} x2={370} y2={186} width={4} head={9} color={TPAL.ok} />
        <Flecha x1={290} y1={220} x2={190} y2={220} width={4} head={9} color={TPAL.accent} />
        <T x={240} y={74} size={21} bold color={TPAL.accent}>Laplace</T>
        <T x={240} y={254} size={21} bold color={TPAL.accent}>inversa</T>
        <T x={326} y={160} size={21} bold color={TPAL.ok}>fácil</T>
      </>],
      ["Una función del tiempo y su transformada", <>
        <Curvas p={{ x: 60, y: 220, w: 160, h: 130, x0: 0, x1: 4, y0: 0, y1: 1.2 }} xn="t" curvas={[[() => 1, TPAL.blueprint]]} />
        <Flecha x1={250} y1={150} x2={320} y2={150} width={5} head={10} color={TPAL.accent} />
        <T x={390} y={164} size={36} bold color={TPAL.accent}>1/s</T>
      </>],
    ]),
    hoja("La tabla", "Las cuatro que más usarás", "Un golpe, un interruptor, un arranque y algo que se apaga.", [
      ["El **impulso** es un golpe brevísimo: su transformada es 1. El **escalón** unidad da 1/s y la **rampa**, 1/s²."],
      ["Una **exponencial** solo desplaza la variable:", "=\\mathcal{L}[e^{at}] = \\dfrac{1}{s - a}", "Si **decae**, a es negativa. Para a = −2 queda 1/(s + 2)."],
    ], [
      ["Impulso, escalón y rampa", <>
        {([["impulso", "1", (t: number) => (t > 0.3 && t < 0.42 ? 1 : 0)], ["escalón", "1/s", () => 0.7], ["rampa", "1/s²", (t: number) => t * 0.28]] as const).map(([t, f, g], k) => <g key={t}><Curvas p={{ x: 34 + k * 150, y: 180, w: 112, h: 100, x0: 0, x1: 4, y0: 0, y1: 1.1 }} xn="" curvas={[[g, TPAL.blueprint]]} /><T x={90 + k * 150} y={214} size={21}>{t}</T><T x={90 + k * 150} y={256} size={26} bold color={TPAL.accent}>{f}</T></g>)}
      </>],
      ["Exponencial que decae", <>
        <Curvas p={{ x: 60, y: 230, w: 210, h: 150, x0: 0, x1: 3, y0: 0, y1: 1.1 }} xn="t" curvas={[[(t) => Math.exp(-2 * t), TPAL.warn]]} />
        <T x={380} y={140} size={30} bold color={TPAL.accent}>1/(s + 2)</T>
        <T x={380} y={186} size={21}>a = −2</T>
      </>],
    ]),
    hoja("Lo que simplifica", "Derivar es multiplicar por s", "Aquí está todo el truco.", [
      ["Si el sistema parte del reposo, **derivar** equivale a **multiplicar por s**, e **integrar**, a **dividir entre s**:", "=\\mathcal{L}[f'] = s\\,F \\qquad \\mathcal{L}[f''] = s^2 F"],
      ["Además es **lineal**: la transformada de una suma es la suma de las transformadas. Y el valor final se lee sin volver al tiempo:", "=\\lim_{t\\to\\infty} f(t) = \\lim_{s\\to 0} s\\,F(s)"],
    ], [
      ["Integrar el escalón da la rampa", <>
        <Curvas p={{ x: 40, y: 190, w: 130, h: 110, x0: 0, x1: 4, y0: 0, y1: 1.1 }} xn="" curvas={[[() => 0.7, TPAL.blueprint]]} />
        <Curvas p={{ x: 310, y: 190, w: 130, h: 110, x0: 0, x1: 4, y0: 0, y1: 1.1 }} xn="" curvas={[[(t) => t * 0.26, TPAL.blueprint]]} />
        <Flecha x1={196} y1={140} x2={286} y2={140} width={5} head={10} color={TPAL.accent} />
        <T x={240} y={120} size={23} bold color={TPAL.accent}>: s</T>
        <T x={105} y={236} size={26} bold>1/s</T>
        <T x={375} y={236} size={26} bold>1/s²</T>
      </>],
      ["Operaciones en el tiempo y en la variable s", <Tabla key="t" x={50} y={64} cols={["en el tiempo", "en s"]} widths={[190, 190]} rowH={50} size={22} rows={[["derivar", "por s"], ["integrar", "entre s"], ["sumar", "sumar"]]} />],
    ]),
  ],
  eyebrow: "Empareja",
  reto: "Traduce tres señales",
  say: "La línea a trazos es la señal que corresponde a la transformada que has elegido.",
  pista: "Cada división entre s es una integración. Y una exponencial que decae tiene el signo + abajo.",
  lead: "Tienes tres señales dibujadas en azul. Elige la transformada de cada una hasta que las dos curvas coincidan.",
  hint: "Elige una transformada para cada señal y mira la curva a trazos.",
  action: "Comprobar",
  inicial: { a: 0, b: 1, c: 1 },
  filas: [["a", "Señal de arriba", "señal de arriba", F], ["b", "Señal del medio", "señal del medio", F], ["c", "Señal de abajo", "señal de abajo", F]],
  caption: "Tres señales",
  panel: "¿Coinciden?",
  pruebas: ({ a, b, c }) => [["Arriba", F[a], a === 1], ["En medio", F[b], b === 2], ["Abajo", F[c], c === 3]],
  parado: "Sin comprobar",
  estado: (_, ok) => (ok ? "Las tres coinciden" : "Alguna no coincide"),
  placa: ["Bien traducidas", "Revisa"],
  check: checkPairs,
  dibujo: ({ a, b, c }) => (
    <>
      {([[a, 1], [b, 2], [c, 3]] as const).map(([v, good], k) => <Curvas key={k} p={{ x: 34, y: 100 + k * 84, w: 180, h: 54, x0: 0, x1: 3, y0: 0, y1: 1.4 }} xn="" curvas={[[TIEMPO[good], TPAL.blueprint], [TIEMPO[v], TPAL.accent, "8 7"]]} />)}
    </>
  ),
});
