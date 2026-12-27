"use client";

import { Formula } from "../primitives";
import { ForceArrow, TPAL, q } from "../tec1/dibujo-tec";
import { leer } from "../tec1b/automatica";
import type { Hoja, Reto } from "../tec1b/leccion";
import { Mandos, Tabla } from "../tec1b/sostenible";
import { Lienzo, T } from "../tec3/hoja";
import { Caption, n } from "../tec3/piezas";
import { mark } from "../tec4/fila";
import { EjesPlano, Linea, en, type Plano, type Punto } from "./aleaciones";
import { Punta } from "./electricas";
import { Leccion2 } from "./piezas";
import { Cota } from "./principios";

/** Tecnología Industrial II · 07 Magnetismo y electricidad. Motores eléctricos · 2. Inducción magnética y fuerza entre corrientes. */

/** Campo de un hilo largo, en µT, a `cm` centímetros. */
export const field = (amps: number, cm: number) => (0.2 * amps) / (cm / 100);
/** Fuerza entre dos hilos paralelos, en N. */
export const push = (i1: number, i2: number, metres: number, mm: number) => (2e-7 * i1 * i2 * metres) / (mm / 1000);

export const GAPS = [20, 40, 80, 160] as const;
export const SPANS = [0.5, 1, 2] as const;
const [SHORT, LONG, HOLD, ROOM, POSTS] = [10000, 2, 300, 100, 3];
export type Bars = { gap: number; span: number };
export const force = (s: Bars) => Math.round(push(SHORT, SHORT, SPANS[s.span], GAPS[s.gap]));
export const posts = (s: Bars) => LONG / SPANS[s.span] + 1;

export function checkBars(s: Bars) {
  if (GAPS[s.gap] > ROOM) return { ok: false, message: `Con ${GAPS[s.gap]} mm de separación las barras no caben: el armario deja ${ROOM} mm.` };
  if (posts(s) > POSTS) return { ok: false, message: `Un apoyo cada ${n(SPANS[s.span])} m son ${posts(s)} apoyos, y tienes ${POSTS}.` };
  if (force(s) > HOLD) return { ok: false, message: `En el cortocircuito, cada tramo de ${n(SPANS[s.span])} m se empuja con ${n(force(s))} N. Las barras se doblan a partir de ${HOLD} N.` };
  return { ok: true, message: `A ${GAPS[s.gap]} mm y con apoyos cada metro, cada tramo soporta ${force(s)} N. Las corrientes son opuestas y las barras se repelen.` };
}

type State = Bars & { checked: boolean };
const INITIAL: State = { gap: 0, span: 2, checked: false };

function PairScene({ beat }: { beat: number }) {
  const s = beat ? -1 : 1;
  return (
    <Lienzo label={beat === 0 ? "Corrientes del mismo sentido: los hilos se atraen" : "Corrientes opuestas: los hilos se repelen"}>
      {() => (
        <>
          {[150, 330].map((x, k) => {
            const up = !k || !beat;
            const side = k ? 1 : -1;
            return (
              <g key={x}>
                <path d={`M${x},52 V256`} stroke={TPAL.copperMid} strokeWidth={12} pointerEvents="none" />
                <ForceArrow x1={x + side * 28} y1={up ? 130 : 74} x2={x + side * 28} y2={up ? 74 : 130} color={TPAL.copperDark} width={4} />
                <T x={x + side * 48} y={108} size={22} bold color={TPAL.copperDark}>
                  I
                </T>
                <ForceArrow x1={x - side * s * 12} y1={190} x2={x - side * s * 66} y2={190} color={beat ? TPAL.warn : TPAL.ok} width={6} />
              </g>
            );
          })}
          <T x={240} y={294} size={22} bold color={beat ? TPAL.warn : TPAL.ok}>
            {beat ? "se repelen" : "se atraen"}
          </T>
        </>
      )}
    </Lienzo>
  );
}

const G: Plano = { x: 84, y: 250, w: 340, h: 190, x0: 0, x1: 40, y0: 0, y1: 200 };
const CURVE: Punto[] = Array.from({ length: 71 }, (_, k) => [5 + k / 2, field(50, 5 + k / 2)]);
function FieldScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Campo a 10 centímetros de un hilo con 50 amperios" : "El campo cae a la mitad al doblar la distancia"}>
      {() =>
        beat === 0 ? (
          <>
            <circle cx={210} cy={156} r={110} fill="none" stroke={TPAL.blueprint} strokeWidth={2.6} pointerEvents="none" />
            <ForceArrow x1={320} y1={156} x2={320} y2={84} color={TPAL.blueprint} width={5} />
            <Punta x={210} y={156} r={20} cur={1} />
            <path d="M232,156 H318" stroke={TPAL.muted} strokeWidth={2.4} strokeDasharray="7 5" pointerEvents="none" />
            <T x={274} y={182} size={21} bold>
              10 cm
            </T>
            <T x={210} y={122} size={21} bold color={TPAL.copperDark}>
              50 A
            </T>
            <T x={338} y={112} size={22} bold color={TPAL.blueprint} anchor="start">
              B = 100 µT
            </T>
          </>
        ) : (
          <>
            <EjesPlano abierto p={G} xs={[10, 20, 30, 40]} ys={[50, 100, 150, 200]} xName="distancia; cm" yName="B; µT" size={16} />
            <Linea p={G} pts={CURVE} color={TPAL.blueprint} width={4} />
            {[10, 20].map((a) => {
              const [x, y] = en(G, a, field(50, a));
              return (
                <g key={a}>
                  <circle cx={x} cy={y} r={7} fill={TPAL.accent} pointerEvents="none" />
                  <T x={x + 12} y={y - 10} size={20} bold color={TPAL.accent} anchor="start">
                    {`${a} cm; ${n(field(50, a))} µT`}
                  </T>
                </g>
              );
            })}
          </>
        )
      }
    </Lienzo>
  );
}

function ForceScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Dos hilos de una trenza, a un milímetro" : "Valores habituales del campo magnético"}>
      {() =>
        beat === 0 ? (
          <>
            {[124, 184].map((y) => (
              <path key={y} d={`M70,${y} H410`} stroke={TPAL.copperMid} strokeWidth={16} strokeLinecap="round" pointerEvents="none" />
            ))}
            {[124, 184].map((y) => (
              <T key={y} x={112} y={y - 12} size={20} bold color={TPAL.copperDark}>
                20 A
              </T>
            ))}
            <Cota x1={70} y1={82} x2={410} y2={82} text="1,5 m" tx={240} ty={68} size={21} />
            <T x={440} y={162} size={20} bold color={TPAL.accent}>
              1 mm
            </T>
            <T x={240} y={254} size={24} bold color={TPAL.ok}>
              F = 0,12 N
            </T>
          </>
        ) : (
          <Tabla
            x={58}
            y={56}
            cols={["campo", "inducción B"]}
            widths={[212, 152]}
            rowH={50}
            size={21}
            rows={[
              ["la Tierra", "0,00005 T"],
              ["imán de nevera", "0,005 T"],
              ["electroimán potente", "2,5 T"],
            ]}
          />
        )
      }
    </Lienzo>
  );
}

function BarsScene({ state, change }: { state: State; change: (p: Partial<State>) => void }) {
  const { gap, span, checked } = state;
  const ok = checkBars(state).ok;
  const [mm, f] = [GAPS[gap], force(state)];
  const d = mm * 0.8;
  const [top, base] = [56, 266];
  const count = posts(state);
  const bent = checked && f > HOLD;
  const spanPx = (base - top) / (count - 1);
  const bar = (s: number) => {
    const x = 124 + (s * d) / 2;
    if (!bent) return `M${x},${top} V${base}`;
    return `M${x},${top} ${Array.from({ length: count - 1 }, (_, k) => `Q${x + s * 26},${q(top + spanPx * (k + 0.5))} ${x},${q(top + spanPx * (k + 1))}`).join(" ")}`;
  };
  return (
    <Lienzo label={`Barras a ${mm} milímetros con ${count} apoyos`}>
      {() => (
        <>
          <Caption x={14} y={20} text="Barras de un cuadro eléctrico" />
          <path d={`M${124 - 50},${top - 14} V${base + 14} M${124 + 50},${top - 14} V${base + 14}`} stroke={checked && mm > ROOM ? TPAL.warn : TPAL.muted} strokeWidth={2.4} strokeDasharray="7 5" pointerEvents="none" />
          {[-1, 1].map((s) => (
            <path key={s} d={bar(s)} fill="none" stroke={bent ? TPAL.warn : TPAL.copperMid} strokeWidth={9} pointerEvents="none" />
          ))}
          {Array.from({ length: count }, (_, k) => (
            <rect key={k} x={q(124 - d / 2 - 12)} y={q(top + spanPx * k - 5)} width={q(d + 24)} height={10} rx={3} fill={TPAL.steelMid} stroke={checked && count > POSTS ? TPAL.warn : TPAL.steelStroke} strokeWidth={2} pointerEvents="none" />
          ))}
          <T x={124} y={304} size={18} bold color={checked ? (ok ? TPAL.ok : TPAL.warn) : TPAL.muted}>
            {!checked ? "2 m de barras" : mm > ROOM ? "no caben" : count > POSTS ? "faltan apoyos" : `${n(f)} N por tramo`}
          </T>
          <Mandos
            filas={[
              ["Separación; mm", "separación", GAPS.map(String), gap, (i) => change({ gap: i })],
              ["Un apoyo cada; m", "tramo", SPANS.map((v) => n(v)), span, (i) => change({ span: i })],
            ]}
            title="Cortocircuito de 10 000 A"
            rows={[
              ["Empuje: hasta 300 N", checked ? `${n(f)} N` : "sin probar", mark(checked, f <= HOLD)],
              ["Hueco: 100 mm", checked ? `${mm} mm` : "sin probar", mark(checked, mm <= ROOM)],
              ["Apoyos: hasta 3", checked ? `${count}` : "sin probar", mark(checked, count <= POSTS)],
            ]}
            badge={checked ? (ok ? "barras seguras" : "montaje rechazado") : null}
            ok={ok}
          />
        </>
      )}
    </Lienzo>
  );
}

const HOJAS: Hoja[] = [
  {
    eyebrow: "dos corrientes",
    title: "Hilos que se empujan",
    say: "Cada hilo está dentro del campo que crea el otro.",
    doubt: ["¿No es al revés que con los polos?", "Sí. Con los imanes, lo igual se repele; con las corrientes, las del mismo sentido se atraen."],
    steps: [
      <p key="a">Dos hilos paralelos con corrientes del <strong>mismo sentido</strong> se atraen.</p>,
      <p key="b">Si las corrientes van en <strong>sentidos opuestos</strong>, como en los dos hilos de un cable, se repelen.</p>,
    ],
    scene: (beat) => <PairScene beat={beat} />,
  },
  {
    eyebrow: "ley de Biot y Savart",
    title: "El campo de un hilo",
    say: "La letra griega mu con un cero mide cómo deja pasar el campo el vacío.",
    doubt: ["¿Por qué no hay un cuadrado en la distancia?", "Porque un hilo largo no es un punto. Su campo se reparte en círculos, y el contorno de un círculo crece como el radio."],
    steps: [
      <div key="a">
        <p>La <strong>inducción B</strong> mide lo intenso que es el campo. Se da en <strong>teslas</strong> (T).</p>
        <Formula tex="B=\frac{\mu_0}{2\pi}\,\frac{I}{a}=2\cdot 10^{-7}\,\frac{I}{a}" />
      </div>,
      <p key="b">A <strong>doble distancia</strong>, la mitad de campo. Con 50&nbsp;A, a 10&nbsp;cm hay 100&nbsp;µT: el doble que el campo de la Tierra.</p>,
    ],
    scene: (beat) => <FieldScene beat={beat} />,
  },
  {
    eyebrow: "fuerza entre hilos",
    title: "Cuánto se empujan",
    say: "Con las corrientes de casa el empuje ni se nota. En un cortocircuito puede arrancar las barras de un cuadro.",
    steps: [
      <div key="a">
        <p>La fuerza crece con las dos <strong>corrientes</strong> y con la <strong>longitud</strong>, y baja con la <strong>distancia</strong>.</p>
        <Formula tex="F=2\cdot 10^{-7}\,\frac{I_1\,I_2\,l}{a}" />
      </div>,
      <p key="b">Un <strong>tesla</strong> es el campo que empuja con 1&nbsp;N un hilo de 1&nbsp;m con 1&nbsp;A, colocado de través. Es una unidad muy grande.</p>,
    ],
    scene: (beat) => <ForceScene beat={beat} />,
  },
];

const RETO: Reto<State> = {
  eyebrow: "cuadro eléctrico",
  title: "Barras que no se doblen",
  say: "La corriente va por una barra y vuelve por la otra: se repelen.",
  pista: "A 40 mm, un tramo de 2 m se empuja con 1000 N. Doble separación, mitad de fuerza; mitad de tramo, mitad de fuerza.",
  lead: <>Separa las barras y reparte los apoyos para que aguanten un cortocircuito de 10&nbsp;000&nbsp;A.</>,
  hint: "Las barras miden 2 m y siempre hay un apoyo en cada extremo. Las rayas marcan el hueco del armario.",
  action: "Provocar el cortocircuito",
  scene: (state, change) => <BarsScene state={state} change={change} />,
};

export default function L63Hilos() {
  return <Leccion2 id="tec2b-63" title="Inducción magnética y fuerza entre corrientes" initial={INITIAL} validate={(raw) => leer(raw, INITIAL, { gap: 4, span: 3 })} check={checkBars} hojas={HOJAS} reto={RETO} />;
}
