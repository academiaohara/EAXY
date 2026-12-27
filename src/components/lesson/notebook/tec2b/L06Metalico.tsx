"use client";

import { Note } from "../primitives";
import { Badge, TPAL, q } from "../tec1/dibujo-tec";
import { leer } from "../tec1b/automatica";
import { Barras } from "../tec1b/sostenible";
import type { Hoja, Reto } from "../tec1b/leccion";
import { Lienzo, T } from "../tec3/hoja";
import { Caption, Press } from "../tec3/piezas";
import { ANION, Bola, CATION, Leccion2 } from "./piezas";

/** Tecnología Industrial II · 01 Estructura de los materiales y ensayos · 6. Enlace metálico y enlaces secundarios. */

/** Hacia dónde apuntan los hidrógenos: 0 arriba, 1 derecha, 2 abajo, 3 izquierda. */
export type Waters = { a: number; b: number; c: number; d: number };
export const KEYS = ["a", "b", "c", "d"] as const;
/** Moléculas alrededor de cada ion: posición y sentido en que queda el ion. */
const PLACES = {
  a: { x: 46, y: 160, ion: 1, plus: true, name: "a la izquierda del ion sodio" },
  b: { x: 226, y: 160, ion: 3, plus: true, name: "a la derecha del ion sodio" },
  c: { x: 374, y: 70, ion: 2, plus: false, name: "encima del ion cloruro" },
  d: { x: 374, y: 250, ion: 0, plus: false, name: "debajo del ion cloruro" },
} as const;
/** El oxígeno (−) mira al catión y los hidrógenos (+) miran al anión. */
export const attracts = (k: (typeof KEYS)[number], dir: number) => (PLACES[k].plus ? (dir + 2) % 4 : dir) === PLACES[k].ion;

export function checkWaters(w: Waters) {
  const bad = KEYS.filter((k) => !attracts(k, w[k]));
  if (!bad.length) return { ok: true, message: "El oxígeno mira al ion sodio y los hidrógenos, al ion cloruro. Rodeados así, los iones se separan del cristal: la sal se disuelve." };
  const k = bad[0];
  const back = (PLACES[k].plus ? w[k] : (w[k] + 2) % 4) === PLACES[k].ion;
  const why = !back ? "está de lado y casi no lo atrae" : PLACES[k].plus ? "le acerca los hidrógenos, que son positivos, y lo repele" : "le acerca el oxígeno, que es negativo, y lo repele";
  return { ok: false, message: `La molécula ${PLACES[k].name} ${why}.${bad.length > 1 ? ` Quedan ${bad.length} por orientar.` : ""}` };
}

type State = Waters & { checked: boolean };
const INITIAL: State = { a: 0, b: 0, c: 1, d: 1, checked: false };

/** Molécula de agua: `dir` es el lado hacia el que apuntan los hidrógenos. */
function Agua({ x, y, dir, k = 1, signs = false }: { x: number; y: number; dir: number; k?: number; signs?: boolean }) {
  const at = (deg: number, d: number) => [q(x + d * k * Math.cos((deg * Math.PI) / 180)), q(y + d * k * Math.sin((deg * Math.PI) / 180))] as const;
  const base = dir * 90 - 90;
  const hs = [at(base - 52, 27), at(base + 52, 27)];
  return (
    <g pointerEvents="none">
      {hs.map(([hx, hy]) => (
        <Bola key={`${hx},${hy}`} x={hx} y={hy} r={11 * k} text={signs ? "+" : "H"} fill="#ffffff" stroke={signs ? CATION.stroke : TPAL.steelStroke} size={16 * k} />
      ))}
      <Bola x={x} y={y} r={19 * k} text={signs ? "−" : "O"} fill="#fee2e2" stroke={signs ? ANION.stroke : "#b91c1c"} size={19 * k} />
    </g>
  );
}

function CloudScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Cationes metálicos ordenados en una nube de electrones" : "Al conectar una pila, los electrones de la nube avanzan"}>
      {() => (
        <>
          <rect x={40} y={36} width={400} height={196} rx={14} fill={TPAL.blueprintSoft} stroke={TPAL.blueprint} strokeWidth={1.6} pointerEvents="none" />
          {Array.from({ length: 18 }, (_, k) => (
            <Bola key={k} x={78 + (k % 6) * 65} y={74 + Math.floor(k / 6) * 60} r={18} text="+" {...CATION} size={22} />
          ))}
          {Array.from({ length: 14 }, (_, k) => {
            const x = 108 + (k % 5) * 65 + (k >= 5 ? 6 : 0);
            const y = [54, 104, 164][Math.floor(k / 5)] + (k % 2) * 8;
            return (
              <g key={k} pointerEvents="none">
                {beat >= 1 && <path d={`M${x - 5},${y} h-10`} stroke={TPAL.blueprint} strokeWidth={2} strokeLinecap="round" />}
                <circle cx={x} cy={y} r={4.5} fill={TPAL.blueprintDark} />
              </g>
            );
          })}
          <T x={240} y={272} size={21} bold color={TPAL.blueprint}>
            {beat ? "la nube se mueve: conduce" : "nube de electrones de todos"}
          </T>
        </>
      )}
    </Lienzo>
  );
}

function StrengthScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Energías de enlace de tres metales" : "Los enlaces secundarios tienen energías mucho menores"}>
      {() => (
        <>
          <T x={240} y={40} size={20} bold>
            energía de enlace, en kcal/mol
          </T>
          <Barras
            x={176}
            y={62}
            w={230}
            max={203}
            h={24}
            gap={44}
            size={19}
            rows={[
              ["wolframio", 203, "203", TPAL.blueprint],
              ["titanio", 113, "113", TPAL.blueprint],
              ["potasio", 21.4, "21,4", TPAL.blueprint],
              ...(beat >= 1
                ? ([
                    ["agua con agua", 12.2, "12,2", TPAL.accent],
                    ["gas noble", 2, "2", TPAL.accent],
                  ] as const)
                : []),
            ]}
          />
        </>
      )}
    </Lienzo>
  );
}

function WaterScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "La molécula de agua tiene un lado negativo y otro positivo" : "Puente de hidrógeno entre dos moléculas de agua"}>
      {() =>
        beat === 0 ? (
          <>
            <Agua x={210} y={150} dir={1} k={2.6} />
            <T x={96} y={156} size={21} bold color={ANION.stroke}>
              lado −
            </T>
            <T x={376} y={156} size={21} bold color={CATION.stroke}>
              lado +
            </T>
            <T x={240} y={284} size={20}>
              ángulo de 105°
            </T>
          </>
        ) : (
          <>
            <Agua x={96} y={120} dir={1} k={1.9} />
            <Agua x={316} y={162} dir={1} k={1.9} />
            <path d="M152,163 H278" stroke={TPAL.accent} strokeWidth={4} strokeDasharray="3 9" strokeLinecap="round" pointerEvents="none" />
            <T x={214} y={148} size={20} bold color={TPAL.accent}>
              puente
            </T>
            <T x={240} y={262} size={20}>
              el H de una atrae al O de la otra
            </T>
          </>
        )
      }
    </Lienzo>
  );
}

function DissolveScene({ state, change }: { state: State; change: (p: Partial<State>) => void }) {
  const { checked } = state;
  const ok = checkWaters(state).ok;
  return (
    <Lienzo label={`Moléculas de agua bien orientadas: ${checked ? KEYS.filter((k) => attracts(k, state[k])).length : "sin probar"}`}>
      {() => (
        <>
          <Caption x={14} y={24} text="Pulsa una molécula para girarla" />
          <Bola x={136} y={160} r={29} text="Na⁺" {...CATION} size={20} />
          <Bola x={374} y={160} r={36} text="Cl⁻" {...ANION} size={21} />
          {KEYS.map((k) => {
            const p = PLACES[k];
            const good = attracts(k, state[k]);
            return (
              <Press key={k} label={`girar la molécula ${p.name}`} onPress={() => change({ [k]: (state[k] + 1) % 4 })}>
                <circle cx={p.x} cy={p.y} r={41} fill={!checked ? TPAL.panel : good ? TPAL.okSoft : TPAL.warnSoft} stroke={!checked ? TPAL.accent : good ? TPAL.ok : TPAL.warn} strokeWidth={1.8} strokeDasharray={checked ? undefined : "5 5"} />
                <Agua x={p.x} y={p.y} dir={state[k]} />
              </Press>
            );
          })}
          {checked && <Badge x={136} y={284} text={ok ? "la sal se disuelve" : "los iones siguen en el cristal"} tone={ok ? "ok" : "warn"} />}
        </>
      )}
    </Lienzo>
  );
}

const HOJAS: Hoja[] = [
  {
    eyebrow: "enlace metálico",
    title: "Una nube de todos",
    say: "Por eso un metal se puede laminar: los cationes resbalan y la nube los sigue uniendo.",
    steps: [
      <p key="a">En un metal los cationes forman una red ordenada. Los electrones externos no pertenecen a ningún átomo: forman una <strong>nube</strong> que los une a todos.</p>,
      <p key="b">Esa nube se mueve con facilidad. Transporta la carga y el calor, y permite deformar el metal sin romper el enlace.</p>,
    ],
    scene: (beat) => <CloudScene beat={beat} />,
  },
  {
    eyebrow: "enlaces secundarios",
    title: "Fuertes y débiles",
    say: "El mercurio es la excepción entre los metales: con 16 kcal/mol, es líquido a temperatura ambiente.",
    doubt: ["¿Dónde quedaría el iridio?", "Funde a 2454 °C, entre el titanio y el wolframio. Lo esperable es que su energía de enlace también esté entre las de los dos."],
    steps: [
      <p key="a">La fuerza del enlace metálico cambia mucho de un metal a otro. El potasio funde a 63,5&nbsp;°C y el wolframio a 3410&nbsp;°C.</p>,
      <p key="b">Los <strong>enlaces secundarios</strong> unen moléculas o átomos ya completos y son mucho más débiles. Los de <strong>Van der Waals</strong> nacen de dipolos que aparecen y desaparecen.</p>,
    ],
    scene: (beat) => <StrengthScene beat={beat} />,
  },
  {
    eyebrow: "puente de hidrógeno",
    title: "El agua tiene dos lados",
    say: "La molécula es neutra en total, pero la carga no está repartida por igual.",
    steps: [
      <p key="a">El oxígeno atrae más los electrones y los dos hidrógenos quedan en el mismo lado. La molécula es un <strong>dipolo</strong> permanente.</p>,
      <div key="b">
        <p>El hidrógeno de una molécula atrae al oxígeno de otra. Es el <strong>puente de hidrógeno</strong>.</p>
        <Note tone="purple">Es el más fuerte de los enlaces secundarios.</Note>
      </div>,
    ],
    scene: (beat) => <WaterScene beat={beat} />,
  },
];

const RETO: Reto<State> = {
  eyebrow: "agua y sal",
  title: "Disuelve la sal",
  say: "Las cargas opuestas se atraen. Piensa qué lado de la molécula es el negativo.",
  pista: "El oxígeno es el lado negativo. Tiene que quedar junto al ion positivo.",
  lead: <>Gira cada molécula de agua para que atraiga con fuerza al ion que tiene al lado.</>,
  hint: "Cada toque gira la molécula un cuarto de vuelta. El oxígeno es la bola grande y los hidrógenos, las pequeñas.",
  action: "Comprobar la atracción",
  scene: (state, change) => <DissolveScene state={state} change={change} />,
};

export default function L06Metalico() {
  return <Leccion2 id="tec2b-06" title="Enlace metálico y enlaces secundarios" initial={INITIAL} validate={(raw) => leer(raw, INITIAL, { a: 4, b: 4, c: 4, d: 4 })} check={checkWaters} hojas={HOJAS} reto={RETO} />;
}
