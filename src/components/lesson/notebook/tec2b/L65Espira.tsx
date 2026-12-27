"use client";

import { Formula, Note } from "../primitives";
import { TPAL } from "../tec1/dibujo-tec";
import { leer } from "../tec1b/automatica";
import type { Hoja, Reto } from "../tec1b/leccion";
import { Mandos } from "../tec1b/sostenible";
import { Lienzo, T, Turn } from "../tec3/hoja";
import { Caption } from "../tec3/piezas";
import { mark } from "../tec4/fila";
import { EjesPlano, Linea, en, type Plano, type Punto } from "./aleaciones";
import { Espira, Polos } from "./electricas";
import { Leccion2 } from "./piezas";

/** Tecnología Industrial II · 07 Magnetismo y electricidad. Motores eléctricos · 4. Momento sobre una espira: el principio del motor. */

export const CURRENTS = ["sale", "ninguna", "entra"] as const;
const CUR = [1, 0, -1] as const;
const SIDE = ["a la izquierda", "arriba", "a la derecha", "abajo"] as const;
/** Corriente en el lado A en cada una de las cuatro posiciones. */
export type Loop = { p1: number; p2: number; p3: number; p4: number };
const KEYS = ["p1", "p2", "p3", "p4"] as const;
const GOOD = [0, 1, 2, 1] as const;

export function checkLoop4(s: Loop) {
  const v = KEYS.map((k) => s[k]);
  const i = v.findIndex((c, k) => c !== GOOD[k]);
  if (i < 0) return { ok: true, message: "El lado de la izquierda siempre sube y el de la derecha siempre baja. Para lograrlo, la corriente en A se invierte cada media vuelta: es el trabajo del colector." };
  if (i % 2) return { ok: false, message: `Con A ${SIDE[i]}, las dos fuerzas tiran de la espira hacia fuera, en la misma línea. Hay corriente y ningún giro.` };
  if (v[i] === 1) return { ok: false, message: `Con A ${SIDE[i]} no has dado corriente, y es donde el momento es máximo.` };
  return { ok: false, message: `Con A ${SIDE[i]}, esa corriente ${i ? "sube el lado derecho" : "baja el lado izquierdo"}: la espira gira al revés que el reloj.` };
}

type State = Loop & { checked: boolean };
const INITIAL: State = { p1: 0, p2: 0, p3: 0, p4: 0, checked: false };

function PairScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Dos fuerzas opuestas hacen girar la espira" : "La espira se para cuando queda vertical"}>
      {() => (
        <>
          <Polos x={240} y={160} r={118} w={62} h={130} size={34} />
          <Espira x={240} y={160} r={72} deg={beat ? 90 : 0} cur={1} size={16} force={beat ? 30 : 46} />
          {beat === 0 && <Turn cx={240} cy={160} r={34} from={-150} to={-30} width={3.4} />}
          <T x={240} y={302} size={22} bold color={beat ? TPAL.warn : TPAL.ok}>
            {beat ? "las fuerzas ya no la giran" : "una sube y la otra baja: gira"}
          </T>
        </>
      )}
    </Lienzo>
  );
}

const G: Plano = { x: 84, y: 250, w: 340, h: 180, x0: 0, x1: 180, y0: 0, y1: 1.2 };
const wave = (f: (d: number) => number): Punto[] => Array.from({ length: 91 }, (_, k) => [k * 2, f(k * 2)]);
const sin = (d: number) => Math.abs(Math.sin((d * Math.PI) / 180));
const YS = [0.5, 1] as const;
function Ejes({ yName = "M; N·m" }: { yName?: string }) {
  return (
    <>
      <EjesPlano abierto p={G} xs={[0, 30, 90, 180]} ys={[]} xName="ángulo; °" yName={yName} size={16} />
      {YS.map((v) => (
        <T key={v} x={G.x - 6} y={en(G, 0, v)[1] + 6} size={16} color={TPAL.muted} anchor="end">
          {String(v).replace(".", ",")}
        </T>
      ))}
    </>
  );
}

function TorqueScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Bobina de cien espiras de diez por diez centímetros" : "El momento sigue la curva del seno"}>
      {() =>
        beat === 0 ? (
          <>
            {[24, 16, 8, 0].map((d) => (
              <rect key={d} x={150 + d} y={74 - d} width={150} height={150} rx={6} fill={d ? "none" : TPAL.accentSoft} fillOpacity={0.6} stroke={TPAL.copperMid} strokeWidth={5} pointerEvents="none" />
            ))}
            <T x={225} y={142} size={22} bold color={TPAL.accent}>
              S = 0,01 m²
            </T>
            <T x={225} y={176} size={20}>
              10 × 10 cm
            </T>
            <T x={350} y={104} size={22} bold color={TPAL.copperDark} anchor="start">
              N = 100
            </T>
            <T x={350} y={144} size={22} bold color={TPAL.copperDark} anchor="start">
              I = 2 A
            </T>
            <T x={350} y={184} size={22} bold color={TPAL.blueprint} anchor="start">
              B = 0,5 T
            </T>
            <T x={225} y={276} size={24} bold color={TPAL.ok}>
              momento máximo: 1 N·m
            </T>
          </>
        ) : (
          <>
            <Ejes />
            <Linea p={G} pts={wave(sin)} color={TPAL.ok} width={4.4} />
            {([[30, "0,5"], [90, "1"]] as const).map(([d, text]) => {
              const [x, y] = en(G, d, sin(d));
              return (
                <g key={d}>
                  <circle cx={x} cy={y} r={7} fill={TPAL.accent} pointerEvents="none" />
                  <T x={d === 30 ? x + 14 : x} y={d === 30 ? y + 16 : y - 14} size={20} bold color={TPAL.accent} anchor={d === 30 ? "start" : "middle"}>
                    {`${text} N·m`}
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

function CommutatorScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Colector de dos delgas con sus escobillas" : "Con tres bobinas, el momento casi no baja"}>
      {() =>
        beat === 0 ? (
          <>
            <g pointerEvents="none" strokeLinejoin="round">
              <path d="M240,78 A72,72 0 0 1 240,222 V190 A40,40 0 0 0 240,110 Z" transform="translate(6 0)" fill={TPAL.copperLight} stroke={TPAL.copperDark} strokeWidth={3} />
              <path d="M240,78 A72,72 0 0 0 240,222 V190 A40,40 0 0 1 240,110 Z" transform="translate(-6 0)" fill={TPAL.copperMid} stroke={TPAL.copperDark} strokeWidth={3} />
              <circle cx={240} cy={150} r={22} fill={TPAL.steelMid} stroke={TPAL.ink} strokeWidth={2.4} />
              <path d="M110,150 H72 M370,150 H408" stroke={TPAL.ink} strokeWidth={4} />
              <rect x={110} y={134} width={50} height={32} rx={2} fill={TPAL.steelStroke} stroke={TPAL.ink} strokeWidth={2.4} />
              <rect x={320} y={134} width={50} height={32} rx={2} fill={TPAL.steelStroke} stroke={TPAL.ink} strokeWidth={2.4} />
            </g>
            <Turn cx={240} cy={150} r={94} from={-125} to={-55} width={3.4} />
            <T x={62} y={158} size={24} bold color="#dc2626">
              +
            </T>
            <T x={418} y={158} size={24} bold color="#2563eb">
              −
            </T>
            <T x={112} y={200} size={21} bold>
              escobilla
            </T>
            <T x={240} y={258} size={21} bold color={TPAL.copperDark}>
              dos delgas de cobre
            </T>
          </>
        ) : (
          <>
            <Ejes yName="M" />
            {[0, 60, 120].map((d) => (
              <Linea key={d} p={G} pts={wave((x) => sin(x + d))} color={TPAL.steelDark} width={2.4} />
            ))}
            <Linea p={G} pts={wave((x) => Math.max(sin(x), sin(x + 60), sin(x + 120)))} color={TPAL.ok} width={5} />
            <T x={254} y={52} size={21} bold color={TPAL.ok}>
              siempre hay una en buen sitio
            </T>
          </>
        )
      }
    </Lienzo>
  );
}

function LoopScene({ state, change }: { state: State; change: (p: Partial<State>) => void }) {
  const { checked } = state;
  const ok = checkLoop4(state).ok;
  const v = KEYS.map((k) => state[k]);
  const good = v.map((c, i) => c === GOOD[i]);
  return (
    <Lienzo label={`Corriente en el lado A en cuatro posiciones: ${v.map((c) => CURRENTS[c]).join(", ")}`}>
      {() => (
        <>
          <Caption x={14} y={20} text="Cuatro momentos de una vuelta" />
          {v.map((c, i) => {
            const x = 66 + (i % 2) * 118;
            const y = 90 + Math.floor(i / 2) * 124;
            const a = (i * 90 * Math.PI) / 180;
            const color = checked ? (good[i] ? TPAL.ok : TPAL.warn) : TPAL.ink;
            return (
              <g key={i}>
                <Polos x={x} y={y} r={33} w={15} h={38} size={13} />
                <Espira x={x} y={y} r={18} deg={i * 90} cur={CUR[c]} size={7} force={checked ? 17 : 0} arrow={color} />
                <T x={i % 2 ? x - 17 : x - Math.cos(a) * 6} y={i % 2 ? y - Math.sin(a) * 18 + 5 : y - 7} size={14} bold color={TPAL.accent}>
                  A
                </T>
                <T x={x} y={y - 46} size={17} bold color={color}>
                  {String(i + 1)}
                </T>
              </g>
            );
          })}
          <T x={125} y={300} size={18} bold color={checked ? (ok ? TPAL.ok : TPAL.warn) : TPAL.muted}>
            {!checked ? "motor parado" : ok ? "gira sin pararse" : "el giro se corta"}
          </T>
          <Mandos
            filas={KEYS.map((key, i) => [`${i + 1}; A está ${SIDE[i]}`, `posición ${i + 1}`, CURRENTS, v[i], (k: number) => change({ [key]: k })] as const)}
            title="Motor"
            rows={[
              ["Empuja al tumbarse", checked ? (good[0] && good[2] ? "sí" : "no") : "sin probar", mark(checked, good[0] && good[2])],
              ["No gasta de pie", checked ? (good[1] && good[3] ? "sí" : "no") : "sin probar", mark(checked, good[1] && good[3])],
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
    eyebrow: "espira en un campo",
    title: "Dos fuerzas que giran",
    say: "La espira se ve de perfil. Un lado lleva la corriente hacia ti y el otro, hacia el papel.",
    doubt: ["¿Por qué una espira y no un hilo?", "Porque la corriente tiene que volver a la fuente. Los dos lados llevan corrientes opuestas y sus fuerzas también lo son."],
    steps: [
      <p key="a">Las fuerzas de los dos lados son iguales y opuestas: no desplazan la espira, pero forman un <strong>par</strong> y la hacen <strong>girar</strong>.</p>,
      <p key="b">Al ponerse <strong>de pie</strong>, las dos fuerzas quedan en la misma línea. El momento es <strong>cero</strong> y la espira se queda ahí.</p>,
    ],
    scene: (beat) => <PairScene beat={beat} />,
  },
  {
    eyebrow: "momento",
    title: "Cuánto gira",
    say: "El ángulo se mide entre el campo y la perpendicular a la espira.",
    steps: [
      <div key="a">
        <p>El momento crece con las <strong>espiras</strong>, la <strong>corriente</strong>, la <strong>superficie</strong> y el <strong>campo</strong>.</p>
        <Formula tex="M=N\,I\,S\,B\,\operatorname{sen}\varphi" />
      </div>,
      <div key="b">
        <p>Al girar, el brazo se acorta. A <strong>30°</strong> queda la mitad del momento máximo.</p>
        <Note tone="purple">Con un muelle que frene la espira, su giro mide la corriente: así funciona un amperímetro de aguja.</Note>
      </div>,
    ],
    scene: (beat) => <TorqueScene beat={beat} />,
  },
  {
    eyebrow: "colector",
    title: "De la espira al motor",
    say: "Las delgas giran con la espira. Las escobillas están quietas y solo rozan.",
    steps: [
      <p key="a">El <strong>colector</strong> es un anillo partido. Cada media vuelta, las <strong>escobillas</strong> cambian de delga y la corriente se invierte en la espira.</p>,
      <p key="b">Con <strong>varias bobinas</strong> repartidas, siempre hay alguna cerca del momento máximo, y el motor gira sin tirones.</p>,
    ],
    scene: (beat) => <CommutatorScene beat={beat} />,
  },
];

const RETO: Reto<State> = {
  eyebrow: "el trabajo del colector",
  title: "Media vuelta y cambio",
  say: "El campo va del norte al sur. Donde la corriente viene hacia ti, la fuerza va hacia arriba.",
  pista: "Para girar como el reloj, el lado que esté a la izquierda tiene que subir siempre, sea A o no.",
  lead: <>Elige la corriente del lado A en cada posición para que la espira gire como el reloj.</>,
  hint: "«Sale» viene hacia ti. Donde la corriente no sirva para girar, no la des.",
  action: "Girar la espira",
  scene: (state, change) => <LoopScene state={state} change={change} />,
};

export default function L65Espira() {
  return <Leccion2 id="tec2b-65" title="Momento sobre una espira: el principio del motor" initial={INITIAL} validate={(raw) => leer(raw, INITIAL, { p1: 3, p2: 3, p3: 3, p4: 3 })} check={checkLoop4} hojas={HOJAS} reto={RETO} />;
}
