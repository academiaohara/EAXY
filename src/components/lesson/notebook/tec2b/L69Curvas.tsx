"use client";

import { Formula, Note } from "../primitives";
import { TPAL, q } from "../tec1/dibujo-tec";
import { leer } from "../tec1b/automatica";
import type { Hoja, Reto } from "../tec1b/leccion";
import { Barras, Mandos, Tabla } from "../tec1b/sostenible";
import { Lienzo, T } from "../tec3/hoja";
import { Caption, n } from "../tec3/piezas";
import { mark } from "../tec4/fila";
import { EjesPlano, Linea, en, type Plano, type Punto } from "./aleaciones";
import { Leccion2 } from "./piezas";

/** Tecnología Industrial II · 07 Magnetismo y electricidad. Motores eléctricos · 8. Curvas características y balance de potencias. */

export const AMPS = [5, 10, 20, 30] as const;
export const BEARINGS = [450, 150] as const;
/** Motor derivación de 150 V: inductor de 150 Ω e inducido de 1 Ω. */
const [U, EX, NEED, BEST] = [150, 1, 2200, 76];
export type Belt = { amps: number; bearing: number };
/** Potencia absorbida, pérdidas y potencia útil, en W. */
export function balance(s: Belt) {
  const [i, fixed] = [AMPS[s.amps], BEARINGS[s.bearing]];
  const [taken, coil, arm] = [U * i, U * EX, (i - EX) ** 2];
  const useful = Math.max(0, taken - coil - arm - fixed);
  return { taken, coil, arm, fixed, useful, eta: Math.round((useful / taken) * 100) };
}

export function checkBelt(s: Belt) {
  const b = balance(s);
  const bad = BEARINGS[s.bearing] === 450;
  if (b.useful < NEED) return { ok: false, message: `Con ${AMPS[s.amps]} A absorbe ${n(b.taken)} W y entrega ${n(b.useful)} W. La cinta necesita ${n(NEED)} W${bad ? ", y los rodamientos gastados se quedan con 450 W" : ""}.` };
  if (b.eta < BEST) return { ok: false, message: bad ? `Entrega ${n(b.useful)} W, pero con un rendimiento del ${b.eta} %. Los rodamientos gastados se llevan 450 W.` : `Entrega ${n(b.useful)} W, pero el inducido se calienta con ${n(b.arm)} W: el rendimiento baja al ${b.eta} %.` };
  return { ok: true, message: `Absorbe ${n(b.taken)} W y pierde ${b.coil} en el inductor, ${b.arm} en el inducido y ${b.fixed} en hierro y rozamiento. Quedan ${n(b.useful)} W: el ${b.eta} %.` };
}

type State = Belt & { checked: boolean };
const INITIAL: State = { amps: 1, bearing: 0, checked: false };

const N: Plano = { x: 84, y: 250, w: 320, h: 180, x0: 0, x1: 32, y0: 0, y1: 3000 };
const M: Plano = { x: 84, y: 250, w: 320, h: 180, x0: 0, x1: 32, y0: 0, y1: 240 };
const seg = (a: number, b: number, f: (i: number) => number): Punto[] => Array.from({ length: 41 }, (_, k) => [a + ((b - a) * k) / 40, f(a + ((b - a) * k) / 40)]);
/** Giro del motor derivación del ejemplo: 230 V, 2 Ω y 1500 rpm con 226 V. */
export const shunt = (i: number) => (1500 * (230 - 2 * i)) / 226;
const series = (i: number) => 26000 / i;

function CurvesScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Giro según la corriente" : "Par según la corriente"}>
      {() =>
        beat === 0 ? (
          <>
            <EjesPlano abierto p={N} xs={[10, 20, 30]} ys={[1000, 2000, 3000]} xName="corriente; A" yName="giro; rpm" size={16} />
            <Linea p={N} pts={seg(0, 30, shunt)} color={TPAL.blueprint} width={4.4} />
            <Linea p={N} pts={seg(8.8, 30, series)} color={TPAL.warn} width={4.4} />
            <T x={200} y={112} size={21} bold color={TPAL.warn} anchor="start">
              serie
            </T>
            <T x={96} y={146} size={21} bold color={TPAL.blueprint} anchor="start">
              derivación
            </T>
          </>
        ) : (
          <>
            <EjesPlano abierto p={M} xs={[10, 20, 30]} ys={[100, 200]} xName="corriente; A" yName="par; N·m" size={16} />
            <Linea p={M} pts={seg(0, 30, (i) => 5 * i)} color={TPAL.blueprint} width={4.4} />
            <Linea p={M} pts={seg(0, 30, (i) => 0.25 * i * i)} color={TPAL.warn} width={4.4} />
            <circle cx={en(M, 20, 100)[0]} cy={en(M, 20, 100)[1]} r={7} fill={TPAL.accent} pointerEvents="none" />
            <T x={282} y={96} size={21} bold color={TPAL.warn} anchor="end">
              serie
            </T>
            <T x={352} y={186} size={21} bold color={TPAL.blueprint}>
              derivación
            </T>
          </>
        )
      }
    </Lienzo>
  );
}

function RunawayScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Sin carga, el motor serie se embala" : "Usos de cada tipo de motor"}>
      {() =>
        beat === 0 ? (
          <>
            <EjesPlano abierto p={N} xs={[10, 20, 30]} ys={[1000, 2000, 3000]} xName="corriente; A" yName="giro; rpm" size={16} />
            <rect x={N.x + 2} y={64} width={86} height={184} fill={TPAL.warnSoft} pointerEvents="none" />
            <Linea p={N} pts={seg(8.4, 30, series)} color={TPAL.warn} width={4.4} />
            <T x={127} y={150} size={20} bold color={TPAL.warn}>
              casi sin
            </T>
            <T x={127} y={174} size={20} bold color={TPAL.warn}>
              carga
            </T>
            <T x={212} y={84} size={21} bold color={TPAL.warn} anchor="start">
              el giro se dispara
            </T>
          </>
        ) : (
          <Tabla
            x={30}
            y={62}
            cols={["", "derivación", "serie"]}
            widths={[108, 158, 154]}
            rowH={50}
            size={21}
            rows={[
              ["giro", "casi fijo", "muy variable"],
              ["arranque", "normal", "muy fuerte"],
              ["uso", "tornos y cintas", "trenes y grúas"],
            ]}
          />
        )
      }
    </Lienzo>
  );
}

const LOSS = [["inductor", 150, TPAL.copperMid], ["inducido", 361, TPAL.warn], ["hierro y roce", 150, TPAL.steelStroke]] as const;
function BalanceScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Pérdidas de un motor que absorbe 3000 vatios" : "De 3000 vatios quedan 2339"}>
      {() =>
        beat === 0 ? (
          <Barras x={156} y={70} w={210} max={361} h={42} gap={72} size={21} rows={LOSS.map(([a, v, c]) => [a, v, `${v} W`, c] as const)} />
        ) : (
          <>
            <Barras
              x={132}
              y={62}
              w={230}
              max={3000}
              h={46}
              gap={84}
              size={21}
              rows={[
                ["de la red", 3000, "3000 W", TPAL.blueprint],
                ["en el eje", 2339, "2339 W", TPAL.ok],
              ]}
            />
            <T x={240} y={254} size={24} bold color={TPAL.ok}>
              rendimiento: 78 %
            </T>
          </>
        )
      }
    </Lienzo>
  );
}

function BeltScene({ state, change }: { state: State; change: (p: Partial<State>) => void }) {
  const { amps, bearing, checked } = state;
  const ok = checkBelt(state).ok;
  const b = balance(state);
  const parts = [["en el eje", b.useful, TPAL.ok], ["hierro y roce", b.fixed, TPAL.steelStroke], ["inducido", b.arm, TPAL.warn], ["inductor", b.coil, TPAL.copperMid]] as const;
  const [base, k] = [258, 190 / 4500];
  const tops = parts.map((_, i) => base - parts.slice(0, i + 1).reduce((s, p) => s + p[1], 0) * k);
  // Los nombres se separan al menos 18 px.
  const names = parts.reduce<number[]>((out, [, v], i) => [...out, Math.min(tops[i] + (v * k) / 2 + 6, i ? out[i - 1] - 18 : base - 6)], []);
  return (
    <Lienzo label={`Motor de cinta con ${AMPS[amps]} amperios`}>
      {() => (
        <>
          <Caption x={14} y={20} text="Motor derivación de 150 V" />
          {checked && b.useful > 0 ? (
            parts.map(([name, v, color], i) => (
              <g key={name} pointerEvents="none">
                <rect x={36} y={q(tops[i])} width={66} height={q(Math.max(1.5, v * k))} fill={color} fillOpacity={0.85} />
                <T x={112} y={names[i]} size={15} bold color={color} anchor="start">
                  {`${name}: ${n(v)} W`}
                </T>
              </g>
            ))
          ) : (
            <rect x={36} y={q(base - b.taken * k)} width={66} height={q(b.taken * k)} fill={TPAL.blueprintSoft} stroke={TPAL.blueprint} strokeWidth={2} strokeDasharray="6 5" pointerEvents="none" />
          )}
          <path d={`M26,${base} H112`} stroke={TPAL.ink} strokeWidth={2.4} pointerEvents="none" />
          <T x={69} y={base + 22} size={17} bold color={TPAL.blueprint}>
            {`${n(b.taken)} W`}
          </T>
          <T x={122} y={304} size={18} bold color={checked ? (ok ? TPAL.ok : TPAL.warn) : TPAL.muted}>
            {!checked ? "motor parado" : b.useful < NEED ? "la cinta se frena" : ok ? "la cinta avanza" : "se pierde demasiado"}
          </T>
          <Mandos
            filas={[
              ["Carga de la cinta; A", "corriente", AMPS.map(String), amps, (i) => change({ amps: i })],
              ["Rodamientos", "rodamientos", ["gastados", "nuevos"], bearing, (i) => change({ bearing: i })],
            ]}
            title="Motor"
            rows={[
              ["Eje: 2200 W o más", checked ? `${n(b.useful)} W` : "sin probar", mark(checked, b.useful >= NEED)],
              ["Rendimiento: 76 %", checked ? `${b.eta} %` : "sin probar", mark(checked, b.eta >= BEST)],
            ]}
            badge={checked ? (ok ? "punto correcto" : "punto descartado") : null}
            ok={ok}
          />
        </>
      )}
    </Lienzo>
  );
}

const HOJAS: Hoja[] = [
  {
    eyebrow: "curvas características",
    title: "Dos maneras de responder",
    say: "Los dos motores del dibujo dan el mismo par con 20 amperios.",
    steps: [
      <div key="a">
        <p>En <strong>derivación</strong>, el giro baja muy poco con la carga. En <strong>serie</strong>, cae mucho.</p>
        <Formula tex="n=\frac{U-r_i\,I_i}{K'\,\Phi}" />
      </div>,
      <p key="b">El par derivación crece como la corriente: es una <strong>recta</strong>. En serie crece también el flujo, y sale una <strong>parábola</strong>.</p>,
    ],
    scene: (beat) => <CurvesScene beat={beat} />,
  },
  {
    eyebrow: "elegir motor",
    title: "Nunca en vacío",
    say: "Por eso un motor serie se une a su carga con engranajes, no con una correa que pueda soltarse.",
    doubt: ["¿Y el motor de un taladro?", "Es de tipo serie. En vacío lo frenan sus engranajes y el ventilador, y gira mucho más deprisa que taladrando."],
    steps: [
      <p key="a">Sin carga, en el motor <strong>serie</strong> apenas hay corriente ni flujo. Se <strong>embala</strong> hasta poder destruirse.</p>,
      <p key="b">A cambio, el motor serie da un <strong>par de arranque</strong> enorme. El derivación mantiene la <strong>velocidad</strong>.</p>,
    ],
    scene: (beat) => <RunawayScene beat={beat} />,
  },
  {
    eyebrow: "balance de potencias",
    title: "Adónde van los vatios",
    say: "El motor es de 150 voltios. De los 20 amperios que toma, 1 va al inductor y 19 al inducido.",
    doubt: ["¿Cómo se miden las pérdidas en el hierro?", "Con el motor en vacío. Absorbe 2 × 150 = 300 W; quitando los 150 W del inductor, quedan 150 W de hierro y rozamiento."],
    steps: [
      <div key="a">
        <p>Se pierde calor en el <strong>cobre</strong> de los devanados, en el <strong>hierro</strong> y por <strong>rozamiento</strong>.</p>
        <Formula tex="P_{Cu}=r_i\,I_i^2=1\cdot 19^2=361\ \text{W}" />
      </div>,
      <div key="b">
        <p>Lo que queda sale por el eje: es la <strong>potencia útil</strong>.</p>
        <Formula tex="\eta=\frac{P_u}{U\,I}=\frac{2339}{3000}\approx 0{,}78" />
        <Note tone="purple">La pérdida del inducido crece con el cuadrado de la corriente.</Note>
      </div>,
    ],
    scene: (beat) => <BalanceScene beat={beat} />,
  },
];

const RETO: Reto<State> = {
  eyebrow: "motor de una cinta",
  title: "Ni flojo ni ahogado",
  say: "Con poca carga pesan las pérdidas fijas. Con mucha, el calor del inducido.",
  pista: "El inducido, de 1 Ω, pierde el cuadrado de su corriente. Con 30 A de red son 29² = 841 W.",
  lead: <>Elige la carga y los rodamientos para dar 2200&nbsp;W o más con un rendimiento del 76&nbsp;% o más.</>,
  hint: "El inductor toma siempre 1 A y pierde 150 W. Hierro y rozamiento: 450 W con rodamientos gastados y 150 W con nuevos.",
  action: "Medir el motor",
  scene: (state, change) => <BeltScene state={state} change={change} />,
};

export default function L69Curvas() {
  return <Leccion2 id="tec2b-69" title="Curvas características y balance de potencias" initial={INITIAL} validate={(raw) => leer(raw, INITIAL, { amps: 4, bearing: 2 })} check={checkBelt} hojas={HOJAS} reto={RETO} />;
}
