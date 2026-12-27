"use client";

import { Note } from "../primitives";
import { ForceArrow, TPAL } from "../tec1/dibujo-tec";
import { leer } from "../tec1b/automatica";
import type { Hoja, Reto } from "../tec1b/leccion";
import { Mandos } from "../tec1b/sostenible";
import { Lienzo, T } from "../tec3/hoja";
import { Caption } from "../tec3/piezas";
import { mark } from "../tec4/fila";
import { Leccion2 } from "./piezas";
import { CALIENTE, Cilindro } from "./termicas";

/** Tecnología Industrial II · 06 Motores térmicos. Circuitos frigoríficos · 5. Motor alternativo: cuatro y dos tiempos. */

export const VALVES = ["admisión", "cerradas", "escape"] as const;
const STROKES = ["baja", "sube", "baja", "sube"] as const;
/** Válvula abierta en cada uno de los cuatro tiempos. */
export type Timing = { t1: number; t2: number; t3: number; t4: number };

export function checkTiming(s: Timing) {
  if (s.t1 !== 0) return { ok: false, message: s.t1 === 2 ? "En el tiempo 1 el pistón baja con el escape abierto: aspira gases quemados." : "En el tiempo 1 el pistón baja con todo cerrado: no entra mezcla." };
  if (s.t2 !== 1) return { ok: false, message: `En el tiempo 2 el pistón sube, pero la mezcla se escapa por la válvula de ${VALVES[s.t2]}. Así no se comprime.` };
  if (s.t3 !== 1) return { ok: false, message: `En el tiempo 3 salta la chispa con la válvula de ${VALVES[s.t3]} abierta: los gases salen sin empujar el pistón.` };
  if (s.t4 !== 2) return { ok: false, message: s.t4 === 0 ? "En el tiempo 4 los gases quemados salen por la admisión y ensucian la mezcla nueva." : "En el tiempo 4 el pistón sube y los gases quemados no tienen salida." };
  return { ok: true, message: "Admisión, compresión, expansión y escape: dos vueltas de cigüeñal y un solo tiempo que da trabajo." };
}

type State = Timing & { checked: boolean };
const INITIAL: State = { t1: 1, t2: 0, t3: 2, t4: 1, checked: false };
/** Giro de la manivela con el que se dibuja cada tiempo. */
const DEG = [70, 290, 70, 290] as const;
const MIX = TPAL.waterSoft;
const BURNT = "#d6d3d1";

function PartsScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Pistón, biela y cigüeñal" : "Las válvulas de la culata, movidas por el árbol de levas"}>
      {() => (
        <>
          <Cilindro x={200} y={64} w={112} stroke={74} deg={60} adm={beat > 0} />
          {beat === 0 ? (
            <>
              <T x={276} y={126} size={21} bold anchor="start">
                pistón
              </T>
              <T x={276} y={186} size={21} bold color={TPAL.copperDark} anchor="start">
                biela
              </T>
              <T x={276} y={248} size={21} bold anchor="start">
                cigüeñal
              </T>
            </>
          ) : (
            <>
              {[170, 230].map((x, k) => (
                <path key={x} d={k ? "M-9,0 A9,9 0 0 0 9,0 Q8,-10 0,-19 Q-8,-10 -9,0 Z" : "M-9,0 A9,9 0 0 1 9,0 Q8,8 0,12 Q-8,8 -9,0 Z"} transform={`translate(${x} ${k ? 24 : 27})`} fill={TPAL.copperMid} stroke={TPAL.copperDark} strokeWidth={2} pointerEvents="none" />
              ))}
              <ForceArrow x1={98} y1={40} x2={154} y2={60} color={TPAL.water} width={4} />
              <T x={92} y={46} size={20} bold color={TPAL.water} anchor="end">
                admisión
              </T>
              <T x={270} y={72} size={20} bold color={TPAL.copperDark} anchor="start">
                escape
              </T>
              <T x={270} y={28} size={20} bold anchor="start">
                levas
              </T>
            </>
          )}
        </>
      )}
    </Lienzo>
  );
}

const NAMES = ["admisión", "compresión", "expansión", "escape"] as const;
function StrokesScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Admisión y compresión" : "Expansión y escape"}>
      {() =>
        [0, 1].map((i) => {
          const k = beat * 2 + i;
          const x = 130 + i * 210;
          return (
            <g key={k}>
              <Cilindro x={x} y={62} w={86} stroke={64} deg={DEG[k]} adm={k === 0} esc={k === 3} spark={k === 2} gas={k === 2 ? CALIENTE : k === 3 ? BURNT : MIX} />
              <ForceArrow x1={x + 66} y1={k % 2 ? 146 : 92} x2={x + 66} y2={k % 2 ? 92 : 146} color={k === 2 ? TPAL.ok : TPAL.muted} width={k === 2 ? 6 : 3.4} />
              <T x={x} y={30} size={21} bold color={k === 2 ? TPAL.ok : TPAL.ink}>
                {`${k + 1}. ${NAMES[k]}`}
              </T>
            </g>
          );
        })
      }
    </Lienzo>
  );
}

function IgnitionScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Gasolina con chispa y gasóleo que se inflama solo" : "Motor de dos tiempos con lumbreras en la pared"}>
      {() =>
        beat === 0 ? (
          [0, 1].map((k) => {
            const x = 130 + k * 210;
            return (
              <g key={k}>
                <Cilindro x={x} y={76} w={90} stroke={62} deg={k ? 344 : 332} spark={k === 0} gas={CALIENTE} />
                {k === 1 && (
                  <g fill={TPAL.copperDark} pointerEvents="none">
                    <path d={`M${x - 4},52 h8 V76 L${x},81 L${x - 4},76 Z`} />
                    {[[-6, 84], [6, 84], [0, 86], [-12, 87], [12, 87]].map(([dx, y]) => (
                      <circle key={dx} cx={x + dx} cy={y} r={1.9} />
                    ))}
                  </g>
                )}
                <T x={x} y={36} size={21} bold color={k ? TPAL.copperDark : TPAL.warn}>
                  {k ? "gasóleo inyectado" : "chispa"}
                </T>
                <T x={x} y={292} size={20}>
                  {k ? "diésel" : "gasolina"}
                </T>
              </g>
            );
          })
        ) : (
          <>
            <g strokeLinejoin="round" pointerEvents="none">
              <rect x={176} y={54} width={96} height={86} fill={MIX} />
              <path d="M174,200 V54 H274 V200" fill="none" stroke={TPAL.steelStroke} strokeWidth={4} />
              <path d="M174,200 Q140,216 146,250 Q160,290 224,290 Q288,290 302,250 Q308,216 274,200" fill={TPAL.steelLight} stroke={TPAL.steelStroke} strokeWidth={4} />
              <rect x={177} y={140} width={94} height={46} rx={2} fill={TPAL.steelDark} stroke={TPAL.steelStroke} strokeWidth={2} />
              <path d="M224,168 L250,252 M224,240 L250,252" stroke={TPAL.copperDark} strokeWidth={9} strokeLinecap="round" />
              <circle cx={224} cy={240} r={6} fill="#ffffff" stroke={TPAL.ink} strokeWidth={2} />
              <path d="M174,112 V136" stroke="#ffffff" strokeWidth={8} />
              <path d="M274,98 V136" stroke="#ffffff" strokeWidth={8} />
            </g>
            <ForceArrow x1={112} y1={124} x2={196} y2={118} color={TPAL.water} width={4.6} />
            <ForceArrow x1={250} y1={116} x2={338} y2={116} color={TPAL.copperDark} width={4.6} />
            <T x={104} y={130} size={20} bold color={TPAL.water} anchor="end">
              mezcla
            </T>
            <T x={348} y={122} size={20} bold color={TPAL.copperDark} anchor="start">
              gases
            </T>
            <T x={318} y={262} size={20} anchor="start">
              cárter cerrado
            </T>
          </>
        )
      }
    </Lienzo>
  );
}

function TimingScene({ state, change }: { state: State; change: (p: Partial<State>) => void }) {
  const { checked } = state;
  const ok = checkTiming(state).ok;
  const v = [state.t1, state.t2, state.t3, state.t4];
  const good = [v[0] === 0, v[1] === 1, v[2] === 1, v[3] === 2];
  const works = good[0] && good[1] && good[2];
  return (
    <Lienzo label={`Válvulas en los cuatro tiempos: ${v.map((k) => VALVES[k]).join(", ")}`}>
      {() => (
        <>
          <Caption x={14} y={20} text="Los cuatro tiempos" />
          {v.map((k, i) => {
            const x = 36 + i * 58;
            return (
              <g key={i}>
                <Cilindro x={x} y={78} w={42} stroke={46} deg={DEG[i]} adm={k === 0} esc={k === 2} spark={i === 2} gas={i === 2 ? CALIENTE : i === 3 ? BURNT : MIX} />
                <T x={x} y={54} size={19} bold color={checked ? (good[i] ? TPAL.ok : TPAL.warn) : TPAL.ink}>
                  {String(i + 1)}
                </T>
                <T x={x} y={246} size={17} color={TPAL.muted}>
                  {STROKES[i]}
                </T>
              </g>
            );
          })}
          <T x={122} y={288} size={18} bold color={checked ? (ok ? TPAL.ok : TPAL.warn) : TPAL.muted}>
            {!checked ? "motor parado" : ok ? "el motor gira" : "el motor se cala"}
          </T>
          <Mandos
            filas={(["t1", "t2", "t3", "t4"] as const).map((key, i) => [`Tiempo ${i + 1}; el pistón ${STROKES[i]}`, `tiempo ${i + 1}`, VALVES, v[i], (k: number) => change({ [key]: k })] as const)}
            title="Motor"
            rows={[
              ["Da trabajo", checked ? (works ? "sí" : "no") : "sin probar", mark(checked, works)],
              ["Saca los gases", checked ? (good[3] ? "sí" : "no") : "sin probar", mark(checked, good[3])],
            ]}
            badge={null}
            ok={ok}
          />
        </>
      )}
    </Lienzo>
  );
}

const HOJAS: Hoja[] = [
  {
    eyebrow: "piezas del motor",
    title: "De un vaivén a un giro",
    say: "Los segmentos son aros del pistón que cierran el paso a los gases.",
    doubt: ["¿Cómo se engrasa y se enfría?", "Una bomba reparte el aceite del cárter a presión. El calor se lo lleva el aire, con aletas, o el agua, que se enfría en el radiador."],
    steps: [
      <p key="a">El <strong>pistón</strong> sube y baja en el cilindro. La <strong>biela</strong> lo une al <strong>cigüeñal</strong>, que gira.</p>,
      <p key="b">En la culata están las <strong>válvulas</strong> de admisión y de escape. Las abre el <strong>árbol de levas</strong> y las cierra un muelle.</p>,
    ],
    scene: (beat) => <PartsScene beat={beat} />,
  },
  {
    eyebrow: "cuatro tiempos",
    title: "Dos vueltas y una explosión",
    say: "Los puntos donde el pistón cambia de sentido se llaman punto muerto superior e inferior.",
    steps: [
      <p key="a">En la <strong>admisión</strong>, el pistón baja y entra la mezcla. En la <strong>compresión</strong> sube con las válvulas cerradas.</p>,
      <div key="b">
        <p>En la <strong>expansión</strong>, los gases quemados empujan el pistón. En el <strong>escape</strong> sube y los expulsa.</p>
        <Note tone="purple">Solo el tercer tiempo da trabajo. El volante de inercia mueve los otros tres.</Note>
      </div>,
    ],
    scene: (beat) => <StrokesScene beat={beat} />,
  },
  {
    eyebrow: "otras maneras",
    title: "Sin chispa y sin válvulas",
    say: "En la práctica, la chispa salta un poco antes de que el pistón llegue arriba, para que la presión máxima lo pille bajando.",
    doubt: ["¿Por qué quedan pocos motores de dos tiempos?", "Porque queman aceite mezclado con la gasolina y parte de la mezcla se va por el escape: contaminan más."],
    steps: [
      <p key="a">En el <strong>diésel</strong> entra solo aire. Se comprime tanto que el gasóleo se inflama <strong>al inyectarlo</strong>, sin bujía.</p>,
      <p key="b">El motor de <strong>dos tiempos</strong> hace el ciclo en una vuelta. En lugar de válvulas tiene <strong>lumbreras</strong>: agujeros que tapa y destapa el pistón.</p>,
    ],
    scene: (beat) => <IgnitionScene beat={beat} />,
  },
];

const RETO: Reto<State> = {
  eyebrow: "árbol de levas",
  title: "Cada válvula a su tiempo",
  say: "Fíjate en si el pistón sube o baja, y en qué hay dentro del cilindro.",
  pista: "Para comprimir y para empujar, el cilindro tiene que estar cerrado.",
  lead: <>Indica qué válvula está abierta en cada tiempo para que el motor gire.</>,
  hint: "La chispa salta en el tiempo 3. La válvula azul es la de admisión y la marrón, la de escape.",
  action: "Arrancar el motor",
  scene: (state, change) => <TimingScene state={state} change={change} />,
};

export default function L54Tiempos() {
  return <Leccion2 id="tec2b-54" title="Motor alternativo: cuatro y dos tiempos" initial={INITIAL} validate={(raw) => leer(raw, INITIAL, { t1: 3, t2: 3, t3: 3, t4: 3 })} check={checkTiming} hojas={HOJAS} reto={RETO} />;
}
