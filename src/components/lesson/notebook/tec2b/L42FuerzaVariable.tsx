"use client";

import { Formula, Note } from "../primitives";
import { ForceArrow, TPAL, q } from "../tec1/dibujo-tec";
import { leer } from "../tec1b/automatica";
import type { Hoja, Reto } from "../tec1b/leccion";
import { Mandos } from "../tec1b/sostenible";
import { Lienzo, T } from "../tec3/hoja";
import { Caption, n } from "../tec3/piezas";
import { mark } from "../tec4/fila";
import { EjesPlano, Linea, Zona, en, type Plano, type Punto } from "./aleaciones";
import { Leccion2 } from "./piezas";
import { Cota, Muelle } from "./principios";

/** Tecnología Industrial II · 05 Principios generales de las máquinas · 3. Trabajo de una fuerza variable. */

/** Constante del muelle, en N/m, y compresión, en cm. */
export const K = [500, 1000, 2000] as const;
export const SQUEEZE = [4, 6, 8] as const;
const GOAL = 1.6;
const HAND = 50;
export type Shot = { k: number; x: number };
export const force = (s: Shot) => (K[s.k] * SQUEEZE[s.x]) / 100;
export const energy = (s: Shot) => Math.round(0.5 * force(s) * SQUEEZE[s.x]) / 100;

export function checkShot(s: Shot) {
  const [f, e] = [force(s), energy(s)];
  if (e < GOAL) return { ok: false, message: `El muelle solo guarda ${n(e)} J y la bola se queda corta. El área del triángulo tiene que ser de ${n(GOAL)} J.` };
  if (e > GOAL) return { ok: false, message: `El muelle guarda ${n(e)} J y la bola se pasa de largo. Sobra área: el recorrido cuenta al cuadrado.` };
  if (f > HAND) return { ok: false, message: `La energía es la justa, pero al final hay que tirar con ${n(f)} N. Con la mano se llega a ${HAND} N: hace falta un triángulo más bajo y más largo.` };
  return { ok: true, message: "Media base por altura: 0,5 · 0,08 m · 40 N = 1,6 J. Un muelle duro guarda lo mismo en 4 cm, pero pide el doble de fuerza." };
}

type State = Shot & { checked: boolean };
const INITIAL: State = { k: 2, x: 2, checked: false };

const A: Plano = { x: 70, y: 244, w: 360, h: 180, x0: 0, x1: 4, y0: 0, y1: 60 };
const curve = (x: number) => 18 + 30 * Math.sin(((x - 0.4) / 3.4) * Math.PI) ** 2 * (1 - x / 12);
function AreaScene({ beat }: { beat: number }) {
  const strips = Array.from({ length: 12 }, (_, k) => 0.4 + (k * 3.2) / 12);
  const line = Array.from({ length: 33 }, (_, k) => [0.4 + k * 0.1, curve(0.4 + k * 0.1)] as const);
  return (
    <Lienzo label={beat === 0 ? "Con fuerza constante, el trabajo es el área de un rectángulo" : "Con fuerza variable, el trabajo es la suma de muchas tiras"}>
      {() => (
        <>
          {beat === 0 ? (
            <>
              <Zona p={A} pts={[[0, 0], [0, 40], [3, 40], [3, 0]]} fill={TPAL.accentSoft} />
              <Linea p={A} pts={[[0, 40], [3, 40]]} color={TPAL.accent} />
              <Linea p={A} pts={[[3, 40], [3, 0]]} color={TPAL.accent} width={1.8} dash="5 5" />
              <T x={205} y={190} size={23} bold color={TPAL.accent}>
                área: 120 J
              </T>
            </>
          ) : (
            <>
              {strips.map((x) => {
                const [a, b] = en(A, x, curve(x + 0.133));
                return <rect key={x} x={a} y={b} width={q((3.2 / 12 / 4) * 360)} height={q(A.y - b)} fill={TPAL.accentSoft} stroke={TPAL.accent} strokeWidth={1.4} pointerEvents="none" />;
              })}
              <Linea p={A} pts={line} color={TPAL.accent} width={4} />
            </>
          )}
          <EjesPlano abierto p={A} xs={[0, 1, 2, 3, 4]} ys={[20, 40, 60]} xName="recorrido; m" yName="F; N" size={16} />
        </>
      )}
    </Lienzo>
  );
}

function SpringScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Un muelle estirado x necesita una fuerza k por x" : "La fuerza de un muelle crece en línea recta con el alargamiento"}>
      {() =>
        beat === 0 ? (
          <>
            {[86, 204].map((y, k) => (
              <g key={y}>
                <path d={`M46,${y - 40} V${y + 40}`} stroke={TPAL.steelStroke} strokeWidth={6} pointerEvents="none" />
                <Muelle x={49} y={y} len={k ? 270 : 180} r={20} />
                <circle cx={49 + (k ? 270 : 180)} cy={y} r={7} fill={TPAL.steelStroke} pointerEvents="none" />
              </g>
            ))}
            <path d="M229,96 V178 M229,230 V250" stroke={TPAL.muted} strokeWidth={1.8} strokeDasharray="5 5" pointerEvents="none" />
            <T x={256} y={92} size={20} color={TPAL.muted} anchor="start">
              en reposo
            </T>
            <ForceArrow x1={328} y1={204} x2={404} y2={204} color={TPAL.warn} width={5} />
            <T x={418} y={211} size={24} bold color={TPAL.warn} anchor="start">
              F
            </T>
            <Cota x1={229} y1={256} x2={319} y2={256} text="x" tx={274} ty={284} size={24} color={TPAL.blueprint} />
          </>
        ) : (
          <>
            <Zona p={A} pts={[[0, 0], [3, 45], [3, 0]]} fill={TPAL.accentSoft} />
            <Linea p={A} pts={[[0, 0], [3, 45]]} color={TPAL.accent} width={4} />
            <Linea p={A} pts={[[3, 45], [3, 0]]} color={TPAL.accent} width={1.8} dash="5 5" />
            <path d="M70,64 V244 H430" fill="none" stroke={TPAL.ink} strokeWidth={2.2} pointerEvents="none" />
            <T x={70} y={46} size={21} bold>
              F
            </T>
            <T x={430} y={272} size={21} bold anchor="end">
              alargamiento, x
            </T>
            <T x={352} y={186} size={22} bold color={TPAL.warn} anchor="start">
              k x
            </T>
            <T x={270} y={222} size={22} bold color={TPAL.accent}>
              trabajo
            </T>
          </>
        )
      }
    </Lienzo>
  );
}

const D: Plano = { x: 70, y: 250, w: 360, h: 190, x0: 0, x1: 9, y0: 0, y1: 180 };
const TRI: Punto[][] = [[[0, 0], [4, 80], [4, 0]], [[4, 0], [8, 80], [8, 0]], [[4, 80], [8, 160], [8, 80]], [[4, 0], [4, 80], [8, 80]]];
function DoubleScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Comprimir 4 cm un muelle de 2000 N/m cuesta 1,6 J" : "Comprimirlo 8 cm cuesta cuatro veces más"}>
      {() => (
        <>
          {TRI.slice(0, beat ? 4 : 1).map((pts, k) => (
            <g key={k}>
              <Zona p={D} pts={pts} fill={k === 0 ? TPAL.accentSoft : TPAL.blueprintSoft} />
              <Linea p={D} pts={[...pts, pts[0]]} color={k === 0 ? TPAL.accent : TPAL.blueprint} width={2} />
            </g>
          ))}
          <EjesPlano abierto p={D} xs={[0, 4, 8]} ys={[80, 160]} xName="cm" yName="F; N" size={16} />
          {beat === 0 ? (
            <T x={250} y={224} size={23} bold color={TPAL.accent} anchor="start">
              1,6 J
            </T>
          ) : (
            <T x={86} y={104} size={22} bold color={TPAL.blueprint} anchor="start">
              4 · 1,6 = 6,4 J
            </T>
          )}
        </>
      )}
    </Lienzo>
  );
}

const P: Plano = { x: 50, y: 264, w: 180, h: 118, x0: 0, x1: 10, y0: 0, y1: 170 };
function ShotScene({ state, change }: { state: State; change: (p: Partial<State>) => void }) {
  const { k, x, checked } = state;
  const ok = checkShot(state).ok;
  const [f, e] = [force(state), energy(state)];
  const cm = SQUEEZE[x];
  const tight = 104 - cm * 6;
  const color = !checked ? TPAL.accent : ok ? TPAL.ok : TPAL.warn;
  return (
    <Lienzo label={`Muelle de ${K[k]} N/m comprimido ${cm} cm`}>
      {() => (
        <>
          <Caption x={14} y={20} text="Lanzador de bolas" />
          <g pointerEvents="none">
            <path d="M22,36 V88 M22,36 H170 M22,88 H170" fill="none" stroke={TPAL.steelStroke} strokeWidth={3.4} />
            <Muelle x={24} y={62} len={tight} r={15} width={1.6 + k * 1.1} />
            <rect x={24 + tight} y={42} width={7} height={40} fill={TPAL.steelDark} stroke={TPAL.steelStroke} strokeWidth={1.6} />
            <circle cx={24 + tight + 22} cy={62} r={14} fill={TPAL.copperLight} stroke={TPAL.copperDark} strokeWidth={2.2} />
          </g>
          <Zona p={P} pts={[[0, 0], [cm, f], [cm, 0]]} fill={!checked ? TPAL.accentSoft : ok ? TPAL.okSoft : TPAL.warnSoft} />
          <Linea p={P} pts={[[0, 0], [cm, f], [cm, 0]]} color={color} width={3} />
          <Linea p={P} pts={[[0, HAND], [10, HAND]]} color={TPAL.muted} width={1.6} dash="5 4" />
          <EjesPlano abierto p={P} xs={[4, 6, 8]} ys={[50, 100, 150]} xName="cm" yName="N" size={14} />
          <Mandos
            filas={[
              ["Muelle; N/m", "muelle", K.map(String), k, (i) => change({ k: i })],
              ["Compresión; cm", "compresión", SQUEEZE.map(String), x, (i) => change({ x: i })],
            ]}
            title="Lanzamiento"
            rows={[
              ["Energía: 1,6 J", checked ? `${n(e)} J` : "sin probar", mark(checked, e === GOAL)],
              ["Con la mano: hasta 50 N", checked ? `${n(f)} N` : "sin probar", mark(checked, f <= HAND)],
            ]}
            badge={checked ? (ok ? "llega a la diana" : e < GOAL ? "se queda corta" : e > GOAL ? "se pasa" : "no se puede armar") : null}
            ok={ok}
          />
        </>
      )}
    </Lienzo>
  );
}

const HOJAS: Hoja[] = [
  {
    eyebrow: "gráfica fuerza-recorrido",
    title: "El trabajo es un área",
    say: "Cuanto más finas son las tiras, más se parece su suma al trabajo real.",
    steps: [
      <div key="a">
        <p>Si la fuerza es constante, el trabajo es el <strong>área del rectángulo</strong>: base por altura.</p>
        <Formula tex="W=F\,e=40\cdot 3=120\ \text{J}" />
      </div>,
      <div key="b">
        <p>Si la fuerza cambia, se divide en tiras tan finas que en cada una casi no varía. El trabajo es el <strong>área bajo la curva</strong>.</p>
        <Formula tex="W=\sum F\,\Delta x" />
      </div>,
    ],
    scene: (beat) => <AreaScene beat={beat} />,
  },
  {
    eyebrow: "ley de Hooke",
    title: "Un muelle tira cada vez más",
    say: "La constante k dice lo duro que es: cuántos newtons pide cada metro.",
    doubt: ["¿Por qué a veces se escribe −k x?", "Porque así se expresa la fuerza que hace el muelle, que se opone al alargamiento. Aquí se usa la que hacemos nosotros."],
    steps: [
      <div key="a">
        <p>La fuerza para deformar un muelle es proporcional a lo que se <strong>alarga o se comprime</strong>.</p>
        <Formula tex="F=k\,x" />
      </div>,
      <div key="b">
        <p>La gráfica es una recta y el área, un <strong>triángulo</strong>: media base por altura.</p>
        <Formula tex="W=\frac{1}{2}\,x\cdot k\,x=\frac{1}{2}\,k\,x^2" />
      </div>,
    ],
    scene: (beat) => <SpringScene beat={beat} />,
  },
  {
    eyebrow: "el recorrido al cuadrado",
    title: "El doble cuesta cuatro veces más",
    say: "Al doblar el recorrido se doblan la base y la altura del triángulo.",
    steps: [
      <div key="a">
        <p>Un muelle que cede 3&nbsp;cm con 60&nbsp;N tiene <strong>k = 2000&nbsp;N/m</strong>. Comprimirlo 4&nbsp;cm cuesta:</p>
        <Formula tex="W=\frac{1}{2}\cdot 2000\cdot 0{,}04^2=1{,}6\ \text{J}" />
      </div>,
      <div key="b">
        <p>Con 8&nbsp;cm caben <strong>cuatro triángulos</strong> iguales.</p>
        <Formula tex="W=\frac{1}{2}\cdot 2000\cdot 0{,}08^2=6{,}4\ \text{J}" />
        <Note tone="purple">La fuerza se duplica; el trabajo se multiplica por cuatro.</Note>
      </div>,
    ],
    scene: (beat) => <DoubleScene beat={beat} />,
  },
];

const RETO: Reto<State> = {
  eyebrow: "lanzador de bolas",
  title: "La energía justa",
  say: "Dos triángulos distintos pueden tener la misma área.",
  pista: "Hay dos formas de guardar 1,6 J. Quédate con la que pide menos fuerza al final.",
  lead: <>Elige el muelle y cuánto se comprime para que la bola reciba 1,6&nbsp;J y llegue a la diana.</>,
  hint: "El área del triángulo es la energía guardada. La línea a trazos son los 50 N que se pueden hacer con la mano.",
  action: "Soltar la bola",
  scene: (state, change) => <ShotScene state={state} change={change} />,
};

export default function L42FuerzaVariable() {
  return <Leccion2 id="tec2b-42" title="Trabajo de una fuerza variable" initial={INITIAL} validate={(raw) => leer(raw, INITIAL, { k: 3, x: 3 })} check={checkShot} hojas={HOJAS} reto={RETO} />;
}
