"use client";

import { Formula, Note } from "../primitives";
import { Badge, TPAL, q } from "../tec1/dibujo-tec";
import { Gear, GearSide } from "../tec1/mecanismos";
import { Lienzo, T, Turn, index } from "../tec3/hoja";
import { Caption, SpecRow, n } from "../tec3/piezas";
import { Fila, mark } from "../tec4/fila";
import { Leccion, type Hoja, type Reto } from "./leccion";

/** Tecnología e Ingeniería I · 03 Sistemas mecánicos · 3. Engranajes y trenes de engranajes. */

export const PINIONS = [8, 10, 12] as const;
export const WHEELS = [24, 30, 32, 36] as const;
/** z1 (minutero) mueve z2; en el mismo eje, z3 mueve z4 (aguja horaria). */
export type Train = { z1: number; z2: number; z3: number; z4: number };
export const teeth = (t: Train) => [PINIONS[t.z1], WHEELS[t.z2], PINIONS[t.z3], WHEELS[t.z4]] as const;
/** Vueltas de la aguja horaria por cada 12 del minutero. */
export const hourTurns = (t: Train) => {
  const [a, b, c, d] = teeth(t);
  return (12 * a * c) / (b * d);
};

export function checkClock(t: Train) {
  const [a, b, c, d] = teeth(t);
  const v = hourTurns(t);
  if (Math.abs(v - 1) > 1e-6) return { ok: false, message: `Cuando el minutero da 12 vueltas, la aguja horaria da ${n(v)}. Tiene que dar 1. El reloj ${v > 1 ? "adelanta" : "atrasa"} las horas.` };
  if (a + b !== c + d) return { ok: false, message: `La reducción es de 12, pero la primera pareja suma ${a + b} dientes y la segunda, ${c + d}. Las distancias son distintas y las dos agujas no quedan en el mismo eje.` };
  return { ok: true, message: `La reducción es de 12 y las dos parejas suman ${a + b} dientes. Las agujas comparten eje y giran en el mismo sentido.` };
}

type State = Train & { checked: boolean };
const INITIAL: State = { z1: 0, z2: 0, z3: 0, z4: 0, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { z1: index(s.z1, 3, 0), z2: index(s.z2, 4, 0), z3: index(s.z3, 3, 0), z4: index(s.z4, 4, 0), checked: s.checked === true };
};

function PairScene({ beat }: { beat: number }) {
  return (
    <Lienzo label="Piñón de 15 dientes que mueve una rueda de 45">
      {() => (
        <>
          <Gear cx={92} cy={140} z={15} m={5} color={TPAL.warn} />
          <Gear cx={242.5} cy={140} z={45} m={5} phase={Math.PI / 45 + Math.PI} />
          <Turn cx={92} cy={140} r={54} from={-150} to={-85} color={TPAL.warn} width={3} />
          <Turn cx={242.5} cy={140} r={128} from={0} to={-32} color={TPAL.blueprint} width={3} />
          <T x={70} y={214} size={19} bold color={TPAL.warn}>
            15 dientes
          </T>
          <T x={242} y={286} size={19} bold color={TPAL.blueprint}>
            45 dientes
          </T>
          {beat >= 1 && (
            <g>
              <T x={70} y={240} size={19} bold color={TPAL.warn}>
                900 rpm
              </T>
              <T x={242} y={311} size={19} bold color={TPAL.blueprint}>
                300 rpm
              </T>
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

function ModuleScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Dos ruedas con el mismo módulo" : "La distancia entre ejes sale de la suma de dientes"}>
      {() => (
        <>
          <Gear cx={110} cy={130} z={12} m={7} color={TPAL.warn} />
          <Gear cx={250} cy={130} z={28} m={7} phase={Math.PI / 28 + Math.PI} />
          <T x={110} y={200} size={19} bold color={TPAL.warn}>
            z = 12
          </T>
          <T x={250} y={262} size={19} bold color={TPAL.blueprint}>
            z = 28
          </T>
          {beat >= 1 && (
            <g>
              <circle cx={110} cy={130} r={4} fill={TPAL.ink} />
              <circle cx={250} cy={130} r={4} fill={TPAL.ink} />
              <path d="M110,130 V14 M250,130 V14 M110,22 H250" stroke={TPAL.accent} strokeWidth={2} fill="none" />
              <path d="M110,22 l9,-4 v8 Z M250,22 l-9,-4 v8 Z" fill={TPAL.accent} />
              <T x={180} y={15} size={18} bold color={TPAL.accent}>
                20 mm
              </T>
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

/** Tren de dos parejas visto de canto. `split` separa el segundo eje si las distancias no coinciden. */
function Canto({ z, k, x, y, gap }: { z: readonly number[]; k: number; x: number; y: number; gap: number }) {
  const y1 = y + ((z[0] + z[1]) * k) / 2;
  const y2 = y + ((z[2] + z[3]) * k) / 2;
  return (
    <g>
      <path d={`M${x - 34},${y} H${x + gap + 34}`} stroke={TPAL.steelStroke} strokeWidth={5} />
      <path d={`M${x - 20},${q(y1)} H${x + gap / 2} M${x + gap / 2},${q(y2)} H${x + gap + 20}`} stroke={y1 === y2 ? TPAL.steelStroke : TPAL.warn} strokeWidth={5} />
      <GearSide x={x} y={y} z={z[0]} k={k} color={TPAL.warn} />
      <GearSide x={x} y={y1} z={z[1]} k={k} />
      <GearSide x={x + gap} y={y2} z={z[2]} k={k} color={TPAL.warn} />
      <GearSide x={x + gap} y={y} z={z[3]} k={k} />
    </g>
  );
}

function TrainScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Primera pareja de 20 y 60 dientes" : "Tren de dos parejas: 20 y 60, 15 y 45"}>
      {() => (
        <>
          <path d="M40,80 H140" stroke={TPAL.steelStroke} strokeWidth={6} />
          <path d={`M90,190 H${beat === 0 ? 220 : 260}`} stroke={TPAL.steelStroke} strokeWidth={6} />
          <GearSide x={120} y={80} z={20} k={2.75} w={24} color={TPAL.warn} />
          <GearSide x={120} y={190} z={60} k={2.75} w={24} />
          <T x={62} y={62} size={18} bold color={TPAL.warn}>
            z₁ = 20
          </T>
          <T x={58} y={172} size={18} bold color={TPAL.blueprint}>
            z₂ = 60
          </T>
          {beat >= 1 && (
            <g>
              <path d="M200,107.5 H400" stroke={TPAL.steelStroke} strokeWidth={6} />
              <GearSide x={236} y={190} z={15} k={2.75} w={24} color={TPAL.warn} />
              <GearSide x={236} y={107.5} z={45} k={2.75} w={24} />
              <T x={300} y={220} size={18} bold color={TPAL.warn}>
                z₃ = 15
              </T>
              <T x={300} y={76} size={18} bold color={TPAL.blueprint}>
                z₄ = 45
              </T>
              <T x={370} y={136} size={18} bold color={TPAL.ok}>
                9 veces más lento
              </T>
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

function ClockScene({ state, change }: { state: State; change: (p: Partial<State>) => void }) {
  const { checked } = state;
  const z = teeth(state);
  const v = hourTurns(state);
  const ratio = Math.abs(v - 1) < 1e-6;
  const ok = checked && checkClock(state).ok;
  // A las 3:00 más 12 vueltas del minutero, la horaria tiene que volver a las 3.
  const hour = checked ? 90 + v * 360 : 90;
  return (
    <Lienzo label={`Tren del reloj con ${z.join(", ")} dientes`}>
      {() => (
        <>
          <Caption x={12} y={26} text="El tren, visto de canto" />
          <Canto z={z} k={3} x={52} y={98} gap={84} />
          <T x={52} y={246} size={13} bold>
            {`${z[0]} y ${z[1]}`}
          </T>
          <T x={136} y={246} size={13} bold>
            {`${z[2]} y ${z[3]}`}
          </T>
          <circle cx={204} cy={98} r={32} fill="#ffffff" stroke={TPAL.ink} strokeWidth={2.4} />
          {[0, 90, 180, 270].map((g) => (
            <path key={g} d="M0,-28 V-23" transform={`translate(204 98) rotate(${g})`} stroke={TPAL.ink} strokeWidth={2.4} />
          ))}
          <path d="M204,98 V74" stroke={TPAL.warn} strokeWidth={2.6} strokeLinecap="round" />
          <path d="M0,0 V-16" transform={`translate(204 98) rotate(${q(hour)})`} stroke={TPAL.blueprint} strokeWidth={4} strokeLinecap="round" />
          <circle cx={204} cy={98} r={3} fill={TPAL.ink} />
          {checked && <Badge x={118} y={282} text={ok ? "marca bien la hora" : ratio ? "los ejes no coinciden" : "marca mal la hora"} tone={ok ? "ok" : "warn"} />}
          <Fila y={26} title="Piñón del minutero" name="z1" options={PINIONS.map(String)} active={state.z1} onPick={(k) => change({ z1: k })} />
          <Fila y={74} title="Rueda que mueve" name="z2" options={WHEELS.map(String)} active={state.z2} onPick={(k) => change({ z2: k })} />
          <Fila y={122} title="Piñón del mismo eje" name="z3" options={PINIONS.map(String)} active={state.z3} onPick={(k) => change({ z3: k })} />
          <Fila y={170} title="Rueda de la aguja horaria" name="z4" options={WHEELS.map(String)} active={state.z4} onPick={(k) => change({ z4: k })} />
          <SpecRow x={256} y={216} w={206} label="1 vuelta cada 12" value={checked ? n(v) : "sin probar"} status={mark(checked, ratio)} />
          <SpecRow x={256} y={244} w={206} label="misma distancia entre ejes" status={mark(checked, z[0] + z[1] === z[2] + z[3])} />
        </>
      )}
    </Lienzo>
  );
}

const HOJAS: Hoja[] = [
  {
    eyebrow: "engranajes",
    title: "Diente a diente",
    say: "Aquí no hay deslizamiento posible: la relación es exacta, y por eso los relojes usan engranajes.",
    doubt: ["¿Y si quiero que giren igual?", "Pon una rueda intermedia entre las dos. Cambia el sentido, pero no la velocidad final, porque pasa los mismos dientes que recibe."],
    steps: [
      <p key="a">Dos ruedas que <strong>engranan</strong> giran siempre en sentidos contrarios.</p>,
      <div key="b">
        <p>Por el punto de contacto pasan los mismos dientes de las dos.</p>
        <Formula tex={String.raw`n_1 z_1 = n_2 z_2`} />
        <Formula tex={String.raw`n_2 = \frac{900 \cdot 15}{45} = 300\ \text{rpm}`} />
      </div>,
    ],
    scene: (beat) => <PairScene beat={beat} />,
  },
  {
    eyebrow: "módulo",
    title: "El tamaño del diente",
    say: "Con el mismo módulo, los dientes encajan. Y la suma de dientes te dice a qué distancia van los ejes.",
    steps: [
      <p key="a">El <strong>módulo</strong> mide el tamaño del diente: es el diámetro dividido entre el número de dientes. Dos ruedas solo engranan si es el mismo.</p>,
      <div key="b">
        <p>La distancia entre ejes es la suma de los dos radios. Con módulo 1&nbsp;mm:</p>
        <Formula tex={String.raw`a = \frac{m \,(z_1 + z_2)}{2} = \frac{12 + 28}{2} = 20\ \text{mm}`} />
      </div>,
    ],
    scene: (beat) => <ModuleScene beat={beat} />,
  },
  {
    eyebrow: "trenes compuestos",
    title: "Las reducciones se multiplican",
    say: "Con una sola pareja, reducir 9 veces pediría una rueda enorme. Con dos basta con ruedas medianas.",
    steps: [
      <p key="a">La primera pareja reduce tres veces. En el eje de la rueda grande se monta otro piñón, que gira con ella.</p>,
      <div key="b">
        <p>Ese piñón mueve la última rueda, que reduce otras tres.</p>
        <Formula tex={String.raw`\frac{n_4}{n_1} = \frac{20}{60} \cdot \frac{15}{45} = \frac{1}{9}`} />
        <Note tone="blue">Dos parejas invierten dos veces: la salida gira como la entrada.</Note>
      </div>,
    ],
    scene: (beat) => <TrainScene beat={beat} />,
  },
];

const RETO: Reto<State> = {
  eyebrow: "un reloj de agujas",
  title: "Doce vueltas por una",
  say: "Hay que cumplir dos cosas a la vez: la reducción y que las dos agujas salgan del mismo eje.",
  pista: "Doce es tres por cuatro: una pareja reduce 3 veces y la otra, 4. Después busca que las dos parejas sumen los mismos dientes.",
  lead: "La aguja horaria debe dar una vuelta por cada 12 del minutero. Las dos giran alrededor del mismo eje.",
  hint: "Elige los dientes de las cuatro ruedas. Todas tienen el mismo módulo.",
  action: "Dar cuerda al reloj",
  scene: (state, change) => <ClockScene state={state} change={change} />,
};

export default function L23Trenes() {
  return <Leccion id="tec1b-23" title="Engranajes y trenes" initial={INITIAL} validate={validate} check={checkClock} hojas={HOJAS} reto={RETO} />;
}
