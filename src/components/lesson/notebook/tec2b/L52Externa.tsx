"use client";

import { Formula, Note } from "../primitives";
import { ForceArrow, TPAL } from "../tec1/dibujo-tec";
import { leer } from "../tec1b/automatica";
import type { Hoja, Reto } from "../tec1b/leccion";
import { Mandos } from "../tec1b/sostenible";
import { Lienzo, T } from "../tec3/hoja";
import { Caption } from "../tec3/piezas";
import { mark } from "../tec4/fila";
import { Leccion2 } from "./piezas";
import { CALIENTE, CALOR, Cilindro, Equipo, Lazo, type Kind } from "./termicas";

/** Tecnología Industrial II · 06 Motores térmicos. Circuitos frigoríficos · 3. Clasificación de motores y combustión externa. */

export const PARTS = ["bomba", "turbina", "condensador"] as const;
const DRAW: readonly Kind[] = ["bomba", "turbina", "condensador"];
/** Equipo que sigue a la caldera, el siguiente y el último. */
export type Loop = { one: number; two: number; three: number };

export function checkLoop(s: Loop) {
  const order = [s.one, s.two, s.three];
  if (new Set(order).size < 3) {
    const missing = PARTS.filter((_, k) => !order.includes(k)).join(" ni ");
    return { ok: false, message: `Hay equipos repetidos y falta algo: no has puesto ${missing}.` };
  }
  if (s.one === 0) return { ok: false, message: "De la caldera sale vapor, y la bomba solo mueve líquido. Comprimir vapor gastaría casi todo el trabajo." };
  if (s.one === 2) return { ok: false, message: "El vapor recién hecho se condensa sin haber trabajado: toda su energía se va al río." };
  if (s.two === 0) return { ok: false, message: "A la salida de la turbina sigue habiendo vapor. Antes de la bomba hay que pasarlo a líquido." };
  return { ok: true, message: "El vapor a presión empuja la turbina, se condensa y la bomba devuelve el agua a la caldera. Es el ciclo de Rankine." };
}

type State = Loop & { checked: boolean };
const INITIAL: State = { one: 2, two: 0, three: 1, checked: false };

const llama = (x: number, y: number, s = 1) => <path d="M0,0 q-15,-17 4,-34 q0,13 11,9 q12,9 -1,25 Z" transform={`translate(${x} ${y}) scale(${s})`} fill={CALOR} pointerEvents="none" />;

function BurnScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Combustión externa: el fuego calienta agua y el vapor mueve la turbina" : "Combustión interna: los gases quemados empujan el pistón"}>
      {() =>
        beat === 0 ? (
          <>
            <path d="M150,122 H342 V130" fill="none" stroke={TPAL.muted} strokeWidth={7} strokeLinejoin="round" pointerEvents="none" />
            <rect x={60} y={92} width={122} height={84} rx={30} fill={TPAL.steelLight} stroke={TPAL.steelStroke} strokeWidth={3} pointerEvents="none" />
            <path d="M62,134 H180 V146 Q180,174 152,174 H90 Q62,174 62,146 Z" fill={TPAL.water} fillOpacity={0.35} pointerEvents="none" />
            <ForceArrow x1={220} y1={122} x2={270} y2={122} color={TPAL.steelStroke} width={4} />
            <g transform="translate(342 152) scale(1.35)">
              <Equipo kind="turbina" x={0} y={0} />
            </g>
            {llama(98, 222)}
            {llama(140, 222)}
            <T x={121} y={74} size={21} bold>
              caldera
            </T>
            <T x={246} y={102} size={21} bold color={TPAL.steelStroke}>
              vapor
            </T>
            <T x={342} y={220} size={21} bold color={TPAL.blueprint}>
              turbina
            </T>
            <T x={121} y={254} size={21} bold color={TPAL.warn}>
              fuego fuera
            </T>
          </>
        ) : (
          <>
            <Cilindro x={170} y={56} w={100} stroke={70} deg={50} gas={CALIENTE} />
            {llama(166, 92, 0.8)}
            <ForceArrow x1={246} y1={92} x2={194} y2={86} color={TPAL.warn} width={3.4} />
            <T x={254} y={98} size={21} bold color={TPAL.warn} anchor="start">
              fuego dentro
            </T>
            <T x={254} y={150} size={20} color={TPAL.muted} anchor="start">
              los gases empujan
            </T>
          </>
        )
      }
    </Lienzo>
  );
}

function SteamScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Máquina de vapor de doble efecto con biela, manivela y volante" : "La tobera acelera el vapor contra los álabes"}>
      {() =>
        beat === 0 ? (
          <>
            <g strokeLinejoin="round" pointerEvents="none">
              <rect x={46} y={122} width={70} height={74} fill={CALIENTE} />
              <rect x={46} y={120} width={148} height={78} fill="none" stroke={TPAL.steelStroke} strokeWidth={4} />
              <rect x={116} y={123} width={18} height={72} fill={TPAL.steelDark} stroke={TPAL.steelStroke} strokeWidth={2} />
              <path d="M134,159 H250" stroke={TPAL.steelStroke} strokeWidth={8} />
              <circle cx={366} cy={159} r={72} fill="none" stroke={TPAL.steelStroke} strokeWidth={12} />
              <path d="M366,159 L338,130" stroke={TPAL.ink} strokeWidth={9} strokeLinecap="round" />
              <path d="M250,159 L338,130" stroke={TPAL.copperMid} strokeWidth={8} strokeLinecap="round" />
              <circle cx={366} cy={159} r={8} fill="#ffffff" stroke={TPAL.ink} strokeWidth={3} />
              <circle cx={250} cy={159} r={6} fill={TPAL.ink} />
            </g>
            <ForceArrow x1={76} y1={74} x2={76} y2={117} color={TPAL.warn} width={5} />
            <T x={76} y={62} size={20} bold color={TPAL.warn}>
              vapor
            </T>
            <T x={120} y={226} size={20}>
              pistón
            </T>
            <T x={262} y={112} size={20} bold color={TPAL.copperDark}>
              biela
            </T>
            <T x={366} y={266} size={20}>
              volante
            </T>
          </>
        ) : (
          <>
            <path d="M40,96 H100 L176,128 H200 M40,216 H100 L176,172 H200" fill="none" stroke={TPAL.steelStroke} strokeWidth={4} strokeLinejoin="round" pointerEvents="none" />
            <path d="M40,98 H100 L176,130 H200 V170 H176 L100,214 H40 Z" fill={TPAL.steelLight} pointerEvents="none" />
            <ForceArrow x1={54} y1={156} x2={96} y2={156} color={TPAL.blueprint} width={3} />
            <ForceArrow x1={150} y1={150} x2={248} y2={150} color={TPAL.blueprint} width={5} />
            {[0, 1, 2].map((k) => (
              <path key={k} d={`M262,${70 + k * 60} Q306,${94 + k * 60} 268,${124 + k * 60} Q288,${96 + k * 60} 262,${70 + k * 60} Z`} fill={TPAL.copperMid} stroke={TPAL.copperDark} strokeWidth={2} pointerEvents="none" />
            ))}
            <ForceArrow x1={330} y1={196} x2={330} y2={104} color={TPAL.ok} width={5} />
            <T x={346} y={156} size={21} bold color={TPAL.ok} anchor="start">
              giro
            </T>
            <T x={110} y={76} size={21} bold>
              tobera
            </T>
            <T x={280} y={278} size={21} bold color={TPAL.copperDark}>
              álabes
            </T>
            <T x={126} y={254} size={19} color={TPAL.blueprint}>
              menos presión, más velocidad
            </T>
          </>
        )
      }
    </Lienzo>
  );
}

const TUBOS = [CALOR, TPAL.copperMid, TPAL.water, TPAL.blueprint] as const;
function RankineScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Ciclo de Rankine: caldera, turbina, condensador y bomba" : "Mejoras: recalentar el vapor y precalentar el agua"}>
      {() => (
        <>
          <Lazo l={130} r={330} t={70} b={240} colors={TUBOS} />
          <Equipo kind="caldera" x={230} y={70} />
          <Equipo kind="turbina" x={330} y={155} />
          <Equipo kind="condensador" x={230} y={240} />
          <Equipo kind="bomba" x={130} y={155} />
          <T x={230} y={36} size={20} bold>
            caldera
          </T>
          <T x={362} y={162} size={20} bold anchor="start">
            turbina
          </T>
          <T x={230} y={282} size={20} bold>
            condensador
          </T>
          <T x={98} y={162} size={20} bold anchor="end">
            bomba
          </T>
          {beat > 0 && (
            <>
              <path d="M308,172 H176 M176,172 V174" fill="none" stroke={CALOR} strokeWidth={3.4} strokeDasharray="8 5" pointerEvents="none" />
              <ForceArrow x1={186} y1={172} x2={154} y2={172} color={CALOR} width={3.2} />
              <T x={232} y={162} size={17} bold color={TPAL.warn}>
                vapor extraído
              </T>
            </>
          )}
        </>
      )}
    </Lienzo>
  );
}

function LoopScene({ state, change }: { state: State; change: (p: Partial<State>) => void }) {
  const { one, two, three, checked } = state;
  const ok = checkLoop(state).ok;
  const spots = [[196, 152], [126, 232], [56, 152]] as const;
  const good = [one === 1, two === 2, three === 0];
  const set = (key: keyof Loop) => (k: number) => change({ [key]: k });
  return (
    <Lienzo label={`Después de la caldera: ${PARTS[one]}, ${PARTS[two]} y ${PARTS[three]}`}>
      {() => (
        <>
          <Caption x={14} y={20} text="Central de vapor" />
          <Lazo l={56} r={196} t={74} b={232} colors={checked && ok ? TUBOS : [CALOR, TPAL.steelStroke, TPAL.steelStroke, TPAL.steelStroke]} />
          <Equipo kind="caldera" x={126} y={74} />
          {[one, two, three].map((p, k) => (
            <Equipo key={k} kind={DRAW[p]} x={spots[k][0]} y={spots[k][1]} bad={checked && !good[k]} />
          ))}
          <T x={126} y={42} size={17} bold>
            caldera
          </T>
          {["1", "2", "3"].map((s, k) => (
            <T key={s} x={[241, 126, 11][k]} y={[158, 270, 158][k]} size={19} bold color={TPAL.muted}>
              {s}
            </T>
          ))}
          <T x={126} y={304} size={18} bold color={checked ? (ok ? TPAL.ok : TPAL.warn) : TPAL.muted}>
            {!checked ? "circuito sin agua" : ok ? "la turbina gira" : "el circuito se para"}
          </T>
          <Mandos
            filas={[
              ["1; tras la caldera", "puesto 1", PARTS, one, set("one")],
              ["2; después", "puesto 2", PARTS, two, set("two")],
              ["3; antes de la caldera", "puesto 3", PARTS, three, set("three")],
            ]}
            title="Circuito"
            rows={[
              ["El vapor trabaja", checked ? (good[0] ? "sí" : "no") : "sin probar", mark(checked, good[0])],
              ["Vuelve a ser líquido", checked ? (good[1] ? "sí" : "no") : "sin probar", mark(checked, good[1])],
              ["Entra a presión", checked ? (good[2] ? "sí" : "no") : "sin probar", mark(checked, good[2])],
            ]}
            badge={checked ? (ok ? "circuito correcto" : "circuito mal montado") : null}
            ok={ok}
          />
        </>
      )}
    </Lienzo>
  );
}

const HOJAS: Hoja[] = [
  {
    eyebrow: "motores térmicos",
    title: "Quemar fuera o dentro",
    say: "La pregunta es si el fuego toca o no lo que se mueve.",
    doubt: ["¿Hay más clases?", "Por el movimiento: alternativos, con pistones; rotativos, como las turbinas; y de chorro, que empujan por reacción."],
    steps: [
      <p key="a">En la <strong>combustión externa</strong>, el calor atraviesa una pared y pasa a otro fluido, casi siempre agua. Por encima de unos 600&nbsp;°C, esa pared pierde resistencia.</p>,
      <p key="b">En la <strong>combustión interna</strong> se quema dentro del motor. Los gases empujan directamente y se alcanzan temperaturas mucho mayores.</p>,
    ],
    scene: (beat) => <BurnScene beat={beat} />,
  },
  {
    eyebrow: "máquinas de vapor",
    title: "Del pistón a la turbina",
    say: "La turbina gira siempre en el mismo sentido: no tiene que frenar y arrancar en cada carrera.",
    steps: [
      <p key="a">En la <strong>máquina de vapor</strong>, el vapor empuja el pistón por un lado y luego por el otro. Biela y manivela lo convierten en giro, y el <strong>volante</strong> lo suaviza.</p>,
      <p key="b">En la <strong>turbina</strong>, el vapor se acelera en una tobera y golpea los álabes. Un difusor hace lo contrario: frena el fluido y sube su presión.</p>,
    ],
    scene: (beat) => <SteamScene beat={beat} />,
  },
  {
    eyebrow: "ciclo de Rankine",
    title: "La misma agua, una y otra vez",
    say: "Es el ciclo de las centrales térmicas y nucleares.",
    doubt: ["¿Por qué se condensa el vapor?", "Porque subir la presión de un líquido cuesta muy poco trabajo. Comprimir vapor costaría casi tanto como el que da la turbina."],
    steps: [
      <p key="a">La <strong>bomba</strong> sube la presión del agua, la <strong>caldera</strong> la evapora, la <strong>turbina</strong> saca trabajo y el <strong>condensador</strong> la devuelve a líquido.</p>,
      <div key="b">
        <p>En el ciclo <strong>regenerativo</strong>, parte del vapor precalienta el agua. Con <strong>recalentamiento</strong>, el vapor vuelve a la caldera y pasa por otra turbina.</p>
        <Formula tex="\eta=1-\frac{T_{\text{media fría}}}{T_{\text{media caliente}}}" />
        <Note tone="purple">Las dos mejoras suben la temperatura media a la que entra el calor.</Note>
      </div>,
    ],
    scene: (beat) => <RankineScene beat={beat} />,
  },
];

const RETO: Reto<State> = {
  eyebrow: "central de vapor",
  title: "Montar el circuito",
  say: "Sigue el agua con las flechas y pregúntate si llega como líquido o como vapor.",
  pista: "El vapor a presión debe trabajar cuanto antes. La bomba solo admite líquido.",
  lead: <>Coloca los tres equipos que faltan para que el agua recorra el ciclo completo.</>,
  hint: "La caldera ya está puesta. El agua circula en el sentido de las flechas y pasa por los puestos 1, 2 y 3.",
  action: "Encender la caldera",
  scene: (state, change) => <LoopScene state={state} change={change} />,
};

export default function L52Externa() {
  return <Leccion2 id="tec2b-52" title="Clasificación de motores y combustión externa" initial={INITIAL} validate={(raw) => leer(raw, INITIAL, { one: 3, two: 3, three: 3 })} check={checkLoop} hojas={HOJAS} reto={RETO} />;
}
