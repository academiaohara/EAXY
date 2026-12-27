"use client";

import { Formula, Note } from "../primitives";
import { TPAL } from "../tec1/dibujo-tec";
import { leer } from "../tec1b/automatica";
import type { Hoja, Reto } from "../tec1b/leccion";
import { Barras, Mandos, Tabla } from "../tec1b/sostenible";
import { Lienzo, T, Turn } from "../tec3/hoja";
import { Caption } from "../tec3/piezas";
import { mark } from "../tec4/fila";
import { EjesPlano, Linea, en, type Plano, type Punto } from "./aleaciones";
import { Alterna, Conden, Devanado, Hilos, Jaula, Nudo } from "./electricas";
import { Leccion2 } from "./piezas";

/** Tecnología Industrial II · 07 Magnetismo y electricidad. Motores eléctricos · 17. Arranque y regulación (CA) y motores monofásicos. */

/** Corriente de línea de un motor de 10 A en triángulo según el giro; en estrella es la tercera parte. */
export const delta = (rpm: number) => {
  const s = (1500 - rpm) / 1500;
  return (61.7 * s) / Math.sqrt(s * s + 0.0576);
};
export const STARTS = ["estrella", "triángulo"] as const;
export const SWAPS = [500, 1350, 1500] as const;
export const LOADS = ["cortando", "sin cortar"] as const;
const MAX = 30;
export type Saw = { start: number; swap: number; load: number };
/** Corriente máxima del arranque, en A. */
export const peak = (s: Saw) => Math.round(s.start ? delta(0) : s.swap === 2 ? delta(0) / 3 : Math.max(delta(0) / 3, delta(SWAPS[s.swap])));
const starts = (s: Saw) => s.start === 1 || s.load === 1;
const full = (s: Saw) => s.start === 1 || s.swap !== 2;

export function checkSaw(s: Saw) {
  const i = peak(s);
  if (s.start) return { ok: false, message: `Conectado de golpe en triángulo, el motor toma ${i} A: seis veces lo normal. La protección salta a ${MAX}.` };
  if (!starts(s)) return { ok: false, message: "En estrella, el par de arranque es la tercera parte. Con la madera ya metida, la sierra ni se mueve." };
  if (!full(s)) return { ok: false, message: "Arranca bien, pero si se queda en estrella solo tiene un tercio del par. Al meter la madera se cala." };
  if (i > MAX) return { ok: false, message: `Has pasado a triángulo a ${SWAPS[s.swap]} rpm. El motor aún va lento y la corriente salta a ${i} A.` };
  return { ok: true, message: `En estrella arranca con 20 A. A 1350 rpm ya casi ha acelerado, y al pasar a triángulo solo sube a ${i} A.` };
}

type State = Saw & { checked: boolean };
const INITIAL: State = { start: 1, swap: 0, load: 0, checked: false };

function StartScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Corriente en el arranque directo" : "Arranque en estrella y en triángulo"}>
      {() =>
        beat === 0 ? (
          <Barras
            x={132}
            y={74}
            w={240}
            max={60}
            h={46}
            gap={88}
            size={22}
            rows={[
              ["en marcha", 10, "10 A", TPAL.ok],
              ["al arrancar", 60, "60 A", TPAL.warn],
            ]}
          />
        ) : (
          <Tabla
            x={34}
            y={56}
            cols={["en el arranque", "triángulo", "estrella"]}
            widths={[172, 120, 120]}
            rowH={50}
            size={21}
            rows={[
              ["devanado", "400 V", "230 V"],
              ["línea", "60 A", "20 A"],
              ["par", "entero", "un tercio"],
            ]}
          />
        )
      }
    </Lienzo>
  );
}

const G: Plano = { x: 84, y: 250, w: 330, h: 180, x0: 0, x1: 1500, y0: 0, y1: 66 };
const line = (from: number, to: number, k: number): Punto[] => Array.from({ length: 61 }, (_, i) => [from + ((to - from) * i) / 60, delta(from + ((to - from) * i) / 60) * k]);
function MethodsScene({ beat }: { beat: number }) {
  const [x, y] = en(G, 1350, delta(1350));
  return (
    <Lienzo label={beat === 0 ? "Paso de estrella a triángulo" : "Otros métodos de arranque"}>
      {() =>
        beat === 0 ? (
          <>
            <EjesPlano abierto p={G} xs={[500, 1000, 1500]} ys={[20, 40, 60]} xName="giro; rpm" yName="corriente; A" size={16} />
            <Linea p={G} pts={line(0, 1350, 1)} color={TPAL.steelDark} width={3} dash="8 6" />
            <Linea p={G} pts={[...line(0, 1350, 1 / 3), ...line(1350, 1440, 1)]} color={TPAL.ok} width={5} />
            <circle cx={x} cy={y} r={6} fill={TPAL.accent} pointerEvents="none" />
            <T x={150} y={118} size={21} bold color={TPAL.steelStroke} anchor="start">
              directo
            </T>
            <T x={196} y={222} size={21} bold color={TPAL.ok}>
              estrella
            </T>
            <T x={x + 12} y={y - 2} size={21} bold color={TPAL.accent} anchor="start">
              cambio
            </T>
          </>
        ) : (
          <Tabla
            x={30}
            y={56}
            cols={["método", "qué hace"]}
            widths={[190, 236]}
            rowH={50}
            size={21}
            rows={[
              ["autotransformador", "baja la tensión y la sube"],
              ["arrancador suave", "la sube poco a poco"],
              ["rotor bobinado", "resistencias en el rotor"],
            ]}
          />
        )
      }
    </Lienzo>
  );
}

function SpeedScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "El variador cambia la frecuencia y la velocidad" : "Motor monofásico con condensador de arranque"}>
      {() =>
        beat === 0 ? (
          <Barras
            x={112}
            y={70}
            w={230}
            max={1500}
            h={42}
            gap={72}
            size={21}
            rows={[
              ["50 Hz", 1500, "1500 rpm", TPAL.blueprint],
              ["40 Hz", 1200, "1200 rpm", TPAL.water],
              ["20 Hz", 600, "600 rpm", TPAL.ok],
            ]}
          />
        ) : (
          <>
            <Hilos d="M70,134 V66 H410 V88 M250,66 V96 M250,232 V254 M70,188 V254 H410 V232" />
            <Alterna x={70} y={161} r={27} />
            <Nudo x={250} y={66} />
            <Nudo x={250} y={254} />
            <Devanado x={250} y={164} len={136} deg={90} color={TPAL.copperMid} />
            <Conden x={410} y={116} len={56} deg={90} />
            <Devanado x={410} y={188} len={88} deg={90} color={TPAL.accent} />
            <Jaula x={330} y={164} r={34} />
            <Turn cx={330} cy={164} r={48} from={-150} to={-30} width={3.6} color={TPAL.ok} />
            <T x={226} y={170} size={20} bold color={TPAL.copperDark} anchor="end">
              principal
            </T>
            <T x={410} y={286} size={20} bold color={TPAL.accent}>
              auxiliar
            </T>
          </>
        )
      }
    </Lienzo>
  );
}

const S: Plano = { x: 46, y: 216, w: 186, h: 150, x0: 0, x1: 1500, y0: 0, y1: 66 };
function SawScene({ state, change }: { state: State; change: (p: Partial<State>) => void }) {
  const { start, swap, load, checked } = state;
  const ok = checkSaw(state).ok;
  const [i, go, all] = [peak(state), starts(state), full(state)];
  const turn = SWAPS[swap];
  const path = start ? line(0, 1440, 1) : swap === 2 ? line(0, 1440, 1 / 3) : [...line(0, turn, 1 / 3), ...line(turn, 1440, 1)];
  const [, limit] = en(S, 0, MAX);
  return (
    <Lienzo label={`Arranque en ${STARTS[start]}, con la sierra ${LOADS[load]}`}>
      {() => (
        <>
          <Caption x={14} y={20} text="Sierra de mesa; motor de 10 A" />
          <EjesPlano abierto p={S} xs={[500, 1000, 1500]} ys={[20, 40, 60]} xName="giro; rpm" yName="A" size={14} />
          <path d={`M${S.x},${limit} H${S.x + S.w}`} stroke={TPAL.warn} strokeWidth={2.4} strokeDasharray="7 5" pointerEvents="none" />
          {checked && (go ? <Linea p={S} pts={path} color={ok ? TPAL.ok : TPAL.warn} width={4} /> : <circle cx={S.x} cy={en(S, 0, 20.6)[1]} r={7} fill={TPAL.warn} pointerEvents="none" />)}
          <T x={S.x + 68} y={limit - 7} size={14} bold color={TPAL.warn} anchor="start">
            salta a 30 A
          </T>
          <T x={124} y={298} size={18} bold color={checked ? (ok ? TPAL.ok : TPAL.warn) : TPAL.muted}>
            {!checked ? "sierra parada" : !go ? "no arranca" : i > MAX ? "salta la protección" : !all ? "se cala al cortar" : "corta sin problemas"}
          </T>
          <Mandos
            filas={[
              ["Conectar primero en", "inicio", STARTS, start, (k) => change({ start: k })],
              ["Pasar a triángulo a; rpm", "cambio", ["500", "1350", "nunca"], swap, (k) => change({ swap: k })],
              ["Al arrancar, la sierra está", "sierra", LOADS, load, (k) => change({ load: k })],
            ]}
            title="Arranque"
            rows={[
              ["Empieza a girar", checked ? (go ? "sí" : "no") : "sin probar", mark(checked, go)],
              ["Corriente: hasta 30 A", checked ? `${i} A` : "sin probar", mark(checked, i <= MAX)],
              ["Corta con todo el par", checked ? (all ? "sí" : "no") : "sin probar", mark(checked, all)],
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
    eyebrow: "arranque",
    title: "Seis veces la corriente",
    say: "Por encima de 0,75 kilovatios, el reglamento obliga a limitar la corriente de arranque.",
    doubt: ["¿Qué protege al motor?", "Los fusibles lo protegen de los cortocircuitos. El relé térmico, de las sobrecargas: abre si pasa demasiada corriente durante un rato."],
    steps: [
      <p key="a">En el <strong>arranque directo</strong>, el motor toma de <strong>3 a 8 veces</strong> su corriente normal. Solo vale para motores pequeños.</p>,
      <div key="b">
        <p>Si se arranca en <strong>estrella</strong>, la corriente de la línea baja a la <strong>tercera parte</strong>. El par, también.</p>
        <Note tone="purple">Sirve para motores que trabajan en triángulo con la tensión de la red.</Note>
      </div>,
    ],
    scene: (beat) => <StartScene beat={beat} />,
  },
  {
    eyebrow: "métodos",
    title: "Subir por etapas",
    say: "Si se cambia demasiado pronto, la corriente vuelve a dar un salto.",
    steps: [
      <p key="a">Se arranca en estrella y se pasa a <strong>triángulo</strong> cuando el motor casi ha llegado a su velocidad.</p>,
      <p key="b">Todos los que <strong>bajan la tensión</strong> quitan también par. Con <strong>rotor bobinado</strong> no pasa: arranca con mucho par y poca corriente.</p>,
    ],
    scene: (beat) => <MethodsScene beat={beat} />,
  },
  {
    eyebrow: "velocidad y una sola fase",
    title: "Variadores y motores de casa",
    say: "Las barras son la velocidad del campo en un motor de cuatro polos.",
    doubt: ["¿Cómo se frena?", "Si la carga lo empuja por encima de la velocidad del campo, devuelve energía a la red, como una grúa al bajar. También se puede dar corriente continua al estator."],
    steps: [
      <div key="a">
        <p>La velocidad se cambia con los <strong>polos</strong>, a saltos, o con la <strong>frecuencia</strong>, de forma continua. Eso hace un <strong>variador</strong>.</p>
        <Formula tex="n_2=(1-S)\,\frac{60\,f}{p}" />
      </div>,
      <p key="b">Con una sola fase, el campo va y viene, pero <strong>no gira</strong>. Un devanado <strong>auxiliar</strong> con un condensador lo hace girar para arrancar.</p>,
    ],
    scene: (beat) => <SpeedScene beat={beat} />,
  },
];

const RETO: Reto<State> = {
  eyebrow: "sierra de mesa",
  title: "Arrancar sin que salte",
  say: "En estrella se arranca con poca corriente y poco par. En triángulo se trabaja.",
  pista: "En triángulo, la corriente solo baja de 30 A cuando el motor pasa de unas 1300 rpm.",
  lead: <>Prepara el arranque de la sierra para que no salte la protección y pueda cortar.</>,
  hint: "La protección salta por encima de 30 A. En triángulo, el arranque pide 60 A y en estrella, 20 A.",
  action: "Arrancar la sierra",
  scene: (state, change) => <SawScene state={state} change={change} />,
};

export default function L78ArranqueCA() {
  return <Leccion2 id="tec2b-78" title="Arranque y regulación (CA) y motores monofásicos" initial={INITIAL} validate={(raw) => leer(raw, INITIAL, { start: 2, swap: 3, load: 2 })} check={checkSaw} hojas={HOJAS} reto={RETO} />;
}
