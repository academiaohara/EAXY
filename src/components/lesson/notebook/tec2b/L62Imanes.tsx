"use client";

import { Note } from "../primitives";
import { ForceArrow, TPAL, q } from "../tec1/dibujo-tec";
import { leer } from "../tec1b/automatica";
import type { Hoja, Reto } from "../tec1b/leccion";
import { Tabla } from "../tec1b/sostenible";
import { Lienzo, T } from "../tec3/hoja";
import { Caption, Press } from "../tec3/piezas";
import { Brujula, Hilos, Iman, Punta } from "./electricas";
import { Leccion2 } from "./piezas";

/** Tecnología Industrial II · 07 Magnetismo y electricidad. Motores eléctricos · 1. Imanes y experiencia de Oersted. */

/** Cada brújula apunta a 0 arriba, 1 derecha, 2 abajo o 3 izquierda. */
export type Compasses = { up: number; right: number; down: number; left: number };
const KEYS = ["up", "right", "down", "left"] as const;
const NAMES = ["arriba", "la derecha", "abajo", "la izquierda"] as const;
const PLACE = ["de arriba", "de la derecha", "de abajo", "de la izquierda"] as const;
/** La corriente sale del papel: el campo da vueltas al revés que el reloj. */
const FIELD = [3, 0, 1, 2] as const;

export function checkCompasses(s: Compasses) {
  const v = KEYS.map((k) => s[k]);
  if (v.every((d, i) => d === FIELD[i])) return { ok: true, message: "Las cuatro agujas rodean el hilo, al revés que el reloj. La corriente crea un campo en círculos." };
  if (v.every((d, i) => d === (FIELD[i] + 2) % 4)) return { ok: false, message: "Rodean el hilo, pero en el sentido del reloj. Así quedarían si la corriente entrara en el papel." };
  const i = v.findIndex((d, k) => d !== FIELD[k]);
  const radial = v[i] % 2 === i % 2;
  return { ok: false, message: radial ? `La brújula ${PLACE[i]} señala ${v[i] === i ? "hacia fuera del hilo" : "al hilo"}. El campo no va hacia el hilo ni sale de él: lo rodea.` : `La brújula ${PLACE[i]} señala a ${NAMES[v[i]].replace("arriba", "lo alto")}, al revés que el giro del campo.` };
}

type State = Compasses & { checked: boolean };
const INITIAL: State = { up: 0, right: 0, down: 0, left: 0, checked: false };

function PolesScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Polos distintos se atraen y polos iguales se repelen" : "Un imán partido da dos imanes completos"}>
      {() =>
        beat === 0 ? (
          <>
            <Iman x={126} y={94} />
            <Iman x={354} y={94} />
            <ForceArrow x1={196} y1={94} x2={232} y2={94} color={TPAL.ok} width={5} />
            <ForceArrow x1={284} y1={94} x2={248} y2={94} color={TPAL.ok} width={5} />
            <T x={240} y={54} size={22} bold color={TPAL.ok}>
              se atraen
            </T>
            <Iman x={126} y={226} />
            <Iman x={354} y={226} deg={180} />
            <ForceArrow x1={234} y1={226} x2={198} y2={226} color={TPAL.warn} width={5} />
            <ForceArrow x1={246} y1={226} x2={282} y2={226} color={TPAL.warn} width={5} />
            <T x={240} y={186} size={22} bold color={TPAL.warn}>
              se repelen
            </T>
          </>
        ) : (
          <>
            <Iman x={240} y={80} w={260} h={52} />
            <ForceArrow x1={240} y1={124} x2={240} y2={174} color={TPAL.muted} width={4} />
            <T x={258} y={156} size={21} anchor="start">
              se parte
            </T>
            <Iman x={144} y={224} w={130} h={52} />
            <Iman x={336} y={224} w={130} h={52} />
          </>
        )
      }
    </Lienzo>
  );
}

function OerstedScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "La aguja se cruza con el hilo cuando pasa corriente" : "El campo rodea el hilo en círculos"}>
      {() =>
        beat === 0 ? (
          [0, 1].map((k) => {
            const x = 130 + k * 220;
            return (
              <g key={k}>
                <Brujula x={x} y={164} r={64} deg={k ? -90 : 0} />
                <path d={`M${x},58 V270`} stroke={k ? TPAL.copperMid : TPAL.steelDark} strokeWidth={6} pointerEvents="none" />
                {k === 1 && <ForceArrow x1={x + 22} y1={96} x2={x + 22} y2={52} color={TPAL.copperDark} width={4} />}
                {k === 1 && (
                  <T x={x + 38} y={76} size={22} bold color={TPAL.copperDark} anchor="start">
                    I
                  </T>
                )}
                <T x={x} y={36} size={21} bold color={k ? TPAL.copperDark : TPAL.muted}>
                  {k ? "con corriente" : "sin corriente"}
                </T>
              </g>
            );
          })
        ) : (
          <>
            {[52, 88, 124].map((r) => (
              <circle key={r} cx={170} cy={160} r={r} fill="none" stroke={TPAL.blueprint} strokeWidth={2.6} pointerEvents="none" />
            ))}
            {[52, 88, 124].map((r) => (
              <path key={r} d={`M${170 + r - 7},166 L${170 + r},152 L${170 + r + 7},166 Z`} fill={TPAL.blueprint} pointerEvents="none" />
            ))}
            <Punta x={170} y={160} r={20} cur={1} />
            <T x={318} y={120} size={21} bold color={TPAL.copperDark} anchor="start">
              la corriente
            </T>
            <T x={318} y={146} size={21} bold color={TPAL.copperDark} anchor="start">
              viene hacia ti
            </T>
            <T x={318} y={196} size={21} bold color={TPAL.blueprint} anchor="start">
              el campo gira
            </T>
          </>
        )
      }
    </Lienzo>
  );
}

function LinesScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Líneas de campo de un imán recto" : "Campo eléctrico y campo magnético comparados"}>
      {() =>
        beat === 0 ? (
          <>
            {[1, -1].flatMap((s) =>
              [60, 105].map((h, k) => {
                const out = 40 + k * 38;
                const top = 160 - s * h;
                return (
                  <g key={`${s}${h}`}>
                    <Hilos d={`M306,${160 - s * 8} C${306 + out},${160 - s * 12} ${306 + out * 0.6},${top} 240,${top} C${174 - out * 0.6},${top} ${174 - out},${160 - s * 12} 174,${160 - s * 8}`} color={TPAL.blueprint} width={2.6} />
                    <path d={`M230,${top} l15,-7 v14 Z`} fill={TPAL.blueprint} pointerEvents="none" />
                  </g>
                );
              }),
            )}
            <Iman x={240} y={160} w={140} h={44} />
            <T x={240} y={302} size={21} bold color={TPAL.blueprint}>
              salen del norte y entran por el sur
            </T>
          </>
        ) : (
          <Tabla
            x={30}
            y={62}
            cols={["", "eléctrico", "magnético"]}
            widths={[116, 146, 158]}
            rowH={50}
            size={21}
            rows={[
              ["actúa sobre", "toda carga", "si se mueve"],
              ["la fuerza", "sigue al campo", "va cruzada"],
              ["las líneas", "abiertas", "cerradas"],
            ]}
          />
        )
      }
    </Lienzo>
  );
}

const SPOT = [[0, -98], [98, 0], [0, 98], [-98, 0]] as const;
function CompassScene({ state, change }: { state: State; change: (p: Partial<State>) => void }) {
  const { checked } = state;
  const [cx, cy] = [240, 164];
  return (
    <Lienzo label={`Brújulas alrededor de un hilo: ${KEYS.map((k, i) => `la ${PLACE[i]} señala a ${NAMES[state[k]]}`).join("; ")}`}>
      {() => (
        <>
          <Caption x={14} y={20} text="Hilo visto de punta" />
          {checked && checkCompasses(state).ok && <circle cx={cx} cy={cy} r={98} fill="none" stroke={TPAL.ok} strokeWidth={2.6} strokeDasharray="8 7" pointerEvents="none" />}
          <Punta x={cx} y={cy} r={24} cur={1} />
          <T x={18} y={52} size={18} color={TPAL.copperDark} anchor="start">
            la corriente
          </T>
          <T x={18} y={74} size={18} color={TPAL.copperDark} anchor="start">
            viene hacia ti
          </T>
          {KEYS.map((k, i) => {
            const [x, y] = [cx + SPOT[i][0], cy + SPOT[i][1]];
            const good = state[k] === FIELD[i];
            return (
              <Press key={k} label={`brújula ${PLACE[i]}: girar`} onPress={() => change({ [k]: (state[k] + 1) % 4 })}>
                <circle cx={q(x)} cy={q(y)} r={42} fill="#ffffff" fillOpacity={0.01} />
                <Brujula x={x} y={y} r={38} deg={state[k] * 90} stroke={checked ? (good ? TPAL.ok : TPAL.warn) : TPAL.accent} />
              </Press>
            );
          })}
        </>
      )}
    </Lienzo>
  );
}

const HOJAS: Hoja[] = [
  {
    eyebrow: "imanes",
    title: "Dos polos inseparables",
    say: "El polo norte de la aguja mira al norte geográfico, que en realidad es un polo sur magnético.",
    doubt: ["¿De qué está hecho un imán natural?", "De magnetita, un óxido de hierro: Fe₃O₄. Atrae sobre todo por los extremos; en el centro casi no tira."],
    steps: [
      <p key="a">Polos <strong>distintos</strong> se atraen y polos <strong>iguales</strong> se repelen, como las cargas eléctricas.</p>,
      <p key="b">Al partir un imán salen <strong>dos imanes completos</strong>. No se puede tener un polo norte suelto.</p>,
    ],
    scene: (beat) => <PolesScene beat={beat} />,
  },
  {
    eyebrow: "experiencia de Oersted",
    title: "Una corriente es un imán",
    say: "Oersted lo vio en 1820. Hasta entonces, la electricidad y los imanes parecían cosas distintas.",
    doubt: ["¿Por qué se cruza la aguja con el hilo?", "Porque el campo de la corriente rodea el hilo. Justo encima o debajo, ese círculo va atravesado."],
    steps: [
      <p key="a">Una aguja bajo un hilo <strong>se cruza con él</strong> cuando pasa corriente. Si la corriente se invierte, gira al otro lado.</p>,
      <div key="b">
        <p>El campo forma <strong>círculos</strong> alrededor del hilo.</p>
        <Note tone="purple">Mano derecha: el pulgar sigue la corriente y los dedos se cierran como el campo.</Note>
      </div>,
    ],
    scene: (beat) => <OerstedScene beat={beat} />,
  },
  {
    eyebrow: "campo magnético",
    title: "Líneas que se cierran",
    say: "Con limaduras de hierro sobre un papel se ven las líneas de un imán de verdad.",
    steps: [
      <p key="a">El <strong>campo</strong> es la zona donde el imán ejerce fuerza a distancia. Donde las líneas están más juntas, es más intenso.</p>,
      <p key="b">El campo eléctrico empuja <strong>cualquier</strong> carga. El magnético, solo las que <strong>se mueven</strong>, y las empuja de lado.</p>,
    ],
    scene: (beat) => <LinesScene beat={beat} />,
  },
];

const RETO: Reto<State> = {
  eyebrow: "cuatro brújulas",
  title: "Alrededor del hilo",
  say: "Apunta el pulgar derecho hacia ti y mira hacia dónde se cierran los dedos.",
  pista: "La brújula de la derecha señala hacia arriba. Sigue el círculo a partir de ella.",
  lead: <>Pasa una corriente muy intensa. Gira cada brújula hasta la posición que tomaría.</>,
  hint: "Cada toque gira la aguja un cuarto de vuelta. El campo de la Tierra no se tiene en cuenta.",
  action: "Dar corriente",
  scene: (state, change) => <CompassScene state={state} change={change} />,
};

export default function L62Imanes() {
  return <Leccion2 id="tec2b-62" title="Imanes y experiencia de Oersted" initial={INITIAL} validate={(raw) => leer(raw, INITIAL, { up: 4, right: 4, down: 4, left: 4 })} check={checkCompasses} hojas={HOJAS} reto={RETO} />;
}
