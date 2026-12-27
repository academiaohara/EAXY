"use client";

import { Formula, Note } from "../primitives";
import { Badge, TPAL, q } from "../tec1/dibujo-tec";
import { Pliego, leer } from "../tec1b/automatica";
import type { Hoja, Reto } from "../tec1b/leccion";
import { Flecha } from "../tec3/electronica";
import { Lienzo, T } from "../tec3/hoja";
import { Caption, n } from "../tec3/piezas";
import { mark } from "../tec4/fila";
import { Contador, Leccion2 } from "./piezas";

/** Tecnología Industrial II · 02 Aleaciones. Diagramas de equilibrio · 1. Aleaciones y disoluciones sólidas. */

/** Chatarra de latón que ya está en el crisol (kg y kg de cinc), lingote de cada metal (kg) y objetivo. */
export const SCRAP = { mass: 50, zinc: 20 } as const;
export const INGOT = 5;
export const TOTAL = 100;
export const TARGET = 30;
export type Charge = { cu: number; zn: number };
export function melt(c: Charge) {
  const mass = SCRAP.mass + INGOT * (c.cu + c.zn);
  const zinc = SCRAP.zinc + INGOT * c.zn;
  return { mass, zinc, share: (100 * zinc) / mass };
}

export function checkCharge(c: Charge) {
  const { mass, zinc, share } = melt(c);
  if (mass > TOTAL) return { ok: false, message: `Hay ${mass} kg y en el crisol caben 100: se desborda.` };
  if (mass < TOTAL) return { ok: false, message: `Hay ${mass} kg. Para llenar el crisol faltan ${TOTAL - mass} kg.` };
  if (zinc !== TARGET) return { ok: false, message: `De los 100 kg, ${zinc} son de cinc: es un latón al ${n(share)} %. Cuenta también los 20 kg de cinc que trae la chatarra.` };
  return { ok: true, message: "La chatarra ya trae 20 kg de cinc, así que bastan 10 kg más. Con 40 kg de cobre se llega a 30 kg de cinc en 100 kg de aleación." };
}

type State = Charge & { checked: boolean };
const INITIAL: State = { cu: 5, zn: 5, checked: false };

const COLS = [0, 1, 2, 3, 4];
const ROWS = [0, 1, 2, 3];
/** Red plana de átomos. `swap` cambia algunos por otros de radio `big` y `gaps` mete átomos pequeños en huecos. */
function Red({ x, y, step = 34, swap = [], big = 14, gaps = [] }: { x: number; y: number; step?: number; swap?: readonly string[]; big?: number; gaps?: readonly (readonly [number, number])[] }) {
  const moved = (c: number, r: number) => {
    // Los vecinos de un átomo grande se apartan un poco de él.
    const push = big > 14 ? 4 : 0;
    const at = swap.map((s) => s.split(",").map(Number)).find(([a, b]) => Math.abs(a - c) + Math.abs(b - r) === 1);
    return at ? [(c - at[0]) * push, (r - at[1]) * push] : [0, 0];
  };
  return (
    <g pointerEvents="none">
      {ROWS.flatMap((r) =>
        COLS.map((c) => {
          const other = swap.includes(`${c},${r}`);
          const [dx, dy] = other ? [0, 0] : moved(c, r);
          return <circle key={`${c},${r}`} cx={q(x + c * step + dx)} cy={q(y + r * step + dy)} r={other ? big : 14} fill={other ? TPAL.copperLight : TPAL.steelMid} stroke={other ? TPAL.copperDark : TPAL.steelStroke} strokeWidth={2} />;
        }),
      )}
      {gaps.map(([c, r]) => (
        <circle key={`g${c},${r}`} cx={q(x + (c + 0.5) * step)} cy={q(y + (r + 0.5) * step)} r={6.5} fill={TPAL.ink} />
      ))}
    </g>
  );
}

function WhatScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Un metal puro y una aleación vistos por dentro" : "Tres aleaciones y sus elementos"}>
      {() =>
        beat === 0 ? (
          <>
            <Red x={46} y={82} />
            <Red x={298} y={82} swap={["1,1", "3,0", "4,2", "2,3"]} />
            <T x={114} y={234} size={21} bold>
              metal puro
            </T>
            <T x={366} y={234} size={21} bold color={TPAL.copperDark}>
              aleación
            </T>
          </>
        ) : (
          (
            [
              ["latón", "cobre + cinc"],
              ["acero", "hierro + carbono"],
              ["acero rápido", "hierro + carbono + 5 más"],
            ] as const
          ).map(([a, b], k) => (
            <g key={a}>
              <rect x={24} y={46 + k * 78} width={432} height={58} rx={8} fill={TPAL.panel} stroke={TPAL.steelDark} strokeWidth={1.6} pointerEvents="none" />
              <T x={44} y={82 + k * 78} size={22} bold color={TPAL.accent} anchor="start">
                {a}
              </T>
              <T x={196} y={82 + k * 78} size={21} anchor="start">
                {b}
              </T>
            </g>
          ))
        )
      }
    </Lienzo>
  );
}

function ShareScene({ beat }: { beat: number }) {
  const w = 400;
  const co = q((w * 85) / 1085);
  return (
    <Lienzo label={beat === 0 ? "85 kg de cobalto y 1 000 kg de acero" : "El cobalto es el 7,8 % de la masa total"}>
      {() => (
        <>
          <g pointerEvents="none">
            <rect x={40} y={110} width={co} height={64} fill={TPAL.copperMid} />
            <rect x={40 + co} y={110} width={w - co} height={64} fill={TPAL.steelMid} />
            <rect x={40} y={110} width={w} height={64} rx={4} fill="none" stroke={TPAL.ink} strokeWidth={2.2} />
          </g>
          <T x={40} y={92} size={20} bold color={TPAL.copperDark} anchor="start">
            cobalto; 85 kg
          </T>
          <T x={440} y={92} size={20} bold color={TPAL.steelStroke} anchor="end">
            acero; 1000 kg
          </T>
          {beat >= 1 && (
            <g>
              <Flecha x1={240} y1={206} x2={440} y2={206} color={TPAL.accent} width={2.2} head={7} />
              <Flecha x1={240} y1={206} x2={40} y2={206} color={TPAL.accent} width={2.2} head={7} />
              <T x={240} y={236} size={22} bold color={TPAL.accent}>
                aleación: 1085 kg
              </T>
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

function KindsScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Disolución por sustitución y por inserción" : "Un átomo grande deforma la red"}>
      {() =>
        beat === 0 ? (
          <>
            <Red x={46} y={64} swap={["1,1", "3,0", "4,2", "2,3"]} />
            <Red x={298} y={64} gaps={[[0, 1], [2, 0], [3, 2]]} />
            <T x={114} y={214} size={21} bold color={TPAL.copperDark}>
              sustitución
            </T>
            <T x={114} y={242} size={18}>
              cinc en cobre
            </T>
            <T x={366} y={214} size={21} bold>
              inserción
            </T>
            <T x={366} y={242} size={18}>
              carbono en hierro
            </T>
          </>
        ) : (
          <>
            <Red x={156} y={62} step={42} swap={["2,1"]} big={21} />
            <T x={240} y={238} size={21} bold color={TPAL.warn}>
              la red se deforma
            </T>
            <T x={240} y={268} size={19}>
              cuesta más que deslice
            </T>
          </>
        )
      }
    </Lienzo>
  );
}

function CrucibleScene({ state, change }: { state: State; change: (p: Partial<State>) => void }) {
  const { cu, zn, checked } = state;
  const { mass, share } = melt(state);
  const ok = checkCharge(state).ok;
  const k = 2.1;
  const base = 270;
  const layers = [
    [SCRAP.mass, "#e8c46a", "chatarra; 50 kg"],
    [cu * INGOT, TPAL.copperMid, "cobre"],
    [zn * INGOT, TPAL.steelDark, "cinc"],
  ] as const;
  return (
    <Lienzo label={`Crisol con ${mass} kg de metal`}>
      {() => (
        <>
          <Caption x={14} y={20} text="Crisol de 100 kg" />
          {layers.map(([kg, fill, name], i) => {
            const h = kg * k;
            const top = base - k * layers.slice(0, i + 1).reduce((sum, [v]) => sum + v, 0);
            return (
              <g key={name}>
                <rect x={44} y={q(top)} width={140} height={q(h)} fill={fill} stroke={TPAL.ink} strokeWidth={h ? 1.2 : 0} pointerEvents="none" />
                {h >= 20 && (
                  <T x={114} y={top + h / 2 + 6} size={17} bold color={fill === TPAL.copperMid ? "#ffffff" : TPAL.ink}>
                    {name}
                  </T>
                )}
              </g>
            );
          })}
          <g pointerEvents="none">
            <path d={`M38,46 V${base + 6} H190 V46`} fill="none" stroke={TPAL.steelStroke} strokeWidth={10} strokeLinejoin="round" />
            <path d={`M44,${base - TOTAL * k} H184`} stroke={TPAL.accent} strokeWidth={2.4} strokeDasharray="6 4" />
          </g>
          <T x={200} y={base - TOTAL * k + 5} size={15} bold color={TPAL.accent} anchor="start">
            100 kg
          </T>
          <Contador x={256} y={76} title="Cobre; lingotes de 5 kg" name="cobre" value={cu} max={12} onChange={(v) => change({ cu: v })} />
          <Contador x={256} y={130} title="Cinc; lingotes de 5 kg" name="cinc" value={zn} max={12} onChange={(v) => change({ zn: v })} />
          <Caption x={256} y={192} text="Colada" />
          <Pliego
            x={256}
            y={200}
            w={206}
            rows={[
              ["Masa: 100 kg", checked ? `${mass} kg` : "sin colar", mark(checked, mass === TOTAL)],
              ["Cinc: 30 %", checked ? `${n(share, 1)} %` : "sin colar", mark(checked, Math.abs(share - TARGET) < 0.05)],
            ]}
          />
          {checked && <Badge x={359} y={274} text={ok ? "latón 70-30" : "no es la colada pedida"} tone={ok ? "ok" : "warn"} />}
        </>
      )}
    </Lienzo>
  );
}

const HOJAS: Hoja[] = [
  {
    eyebrow: "mezclar metales",
    title: "Un metal y algo más",
    say: "Casi ningún metal se usa puro. Hasta el oro de una joya lleva plata o cobre.",
    doubt: ["¿El agua con sal es una aleación?", "No. Uno de los elementos tiene que ser un metal y el resultado debe conservar el enlace metálico."],
    steps: [
      <p key="a">Una <strong>aleación</strong> es un producto con carácter metálico formado por dos o más elementos. Al menos uno es un metal.</p>,
      <p key="b">Los elementos se mezclan en estado <strong>líquido</strong>. Al solidificar queda un producto homogéneo, con mejores propiedades que el metal puro.</p>,
    ],
    scene: (beat) => <WhatScene beat={beat} />,
  },
  {
    eyebrow: "concentración",
    title: "Tanto por ciento de la mezcla",
    say: "El error típico es dividir entre el disolvente. Se divide entre todo lo que hay.",
    doubt: ["¿Quién es el disolvente?", "Normalmente, el que está en mayor proporción. Si los elementos tienen redes distintas, el que conserva la suya."],
    steps: [
      <p key="a">El elemento principal es el <strong>disolvente</strong> y el añadido, el <strong>soluto</strong>. Aquí se añaden 85&nbsp;kg de cobalto a una tonelada de acero.</p>,
      <div key="b">
        <p>La concentración compara el soluto con la masa <strong>total</strong>.</p>
        <Formula tex="C=\frac{85}{85+1000}\cdot 100\approx 7{,}8\,\%" />
      </div>,
    ],
    scene: (beat) => <ShareScene beat={beat} />,
  },
  {
    eyebrow: "disolución sólida",
    title: "Ocupar un sitio o un hueco",
    say: "El carbono es tan pequeño que se cuela entre los átomos de hierro.",
    steps: [
      <p key="a">Por <strong>sustitución</strong>, el soluto ocupa el sitio de un átomo del disolvente. Por <strong>inserción</strong>, se mete en un hueco de la red.</p>,
      <div key="b">
        <p>Un átomo que no encaja deforma la red. Los planos deslizan peor y sube el <strong>límite elástico</strong>.</p>
        <Note tone="purple">A cambio, el material se vuelve más frágil.</Note>
      </div>,
    ],
    scene: (beat) => <KindsScene beat={beat} />,
  },
];

const RETO: Reto<State> = {
  eyebrow: "fundición",
  title: "Latón con chatarra",
  say: "La chatarra no es cobre puro. Cuenta el cinc que ya hay dentro.",
  pista: "En 100 kg de latón al 30 % hay 30 kg de cinc. La chatarra pone 20.",
  lead: <>En el crisol hay 50&nbsp;kg de chatarra de latón con un 40&nbsp;% de cinc. Complétalo hasta 100&nbsp;kg de latón con un 30&nbsp;% de cinc.</>,
  hint: "Añade o quita lingotes con los botones.",
  action: "Colar",
  scene: (state, change) => <CrucibleScene state={state} change={change} />,
};

export default function L16Aleaciones() {
  return <Leccion2 id="tec2b-16" title="Aleaciones y disoluciones sólidas" initial={INITIAL} validate={(raw) => leer(raw, INITIAL, { cu: 13, zn: 13 })} check={checkCharge} hojas={HOJAS} reto={RETO} />;
}
