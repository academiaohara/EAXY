"use client";

import { Formula, Note } from "../primitives";
import { ForceArrow, TPAL } from "../tec1/dibujo-tec";
import { leer } from "../tec1b/automatica";
import type { Hoja, Reto } from "../tec1b/leccion";
import { Mandos, Tabla } from "../tec1b/sostenible";
import { Lienzo, T } from "../tec3/hoja";
import { Caption, n } from "../tec3/piezas";
import { mark } from "../tec4/fila";
import { Bornes, Devanado, Hilos, Inducido, Nudo } from "./electricas";
import { Leccion2 } from "./piezas";

/** Tecnología Industrial II · 07 Magnetismo y electricidad. Motores eléctricos · 7. Tipos de motores de corriente continua. */

export const KINDS = ["serie", "derivación"] as const;
export const WIRES = [4, 40, 200] as const;
const [U, E, R, MAX] = [200, 160, 4, 12];
export type Wiring = { kind: number; wire: number };
/** Corriente del inductor, del inducido y de la red, en A. */
export function currents(s: Wiring) {
  const r = WIRES[s.wire];
  if (KINDS[s.kind] === "serie") {
    const i = Math.round(((U - E) / (R + r)) * 10) / 10;
    return { ex: i, arm: i, all: i };
  }
  const [ex, arm] = [U / r, (U - E) / R];
  return { ex, arm, all: ex + arm };
}

export function checkWiring(s: Wiring) {
  const { ex, arm, all } = currents(s);
  if (KINDS[s.kind] === "serie") return { ok: false, message: `En serie, por el inductor pasa la corriente del inducido. Al cargar la cinta cambia esa corriente, y con ella el flujo${arm < 2 ? `. Además, con ${WIRES[s.wire]} Ω solo circulan ${n(arm)} A` : ""}.` };
  if (all > MAX) return { ok: false, message: `En derivación, el inductor recibe los ${U} V. Con ${WIRES[s.wire]} Ω se lleva ${n(ex)} A, y la red da ${n(all)} A: más de ${MAX}.` };
  return { ok: true, message: `El inductor recibe siempre ${U} V y toma ${n(ex)} A. El inducido toma ${n(arm)} A y la red da ${n(all)} A. El flujo no depende de la carga.` };
}

type State = Wiring & { checked: boolean };
const INITIAL: State = { kind: 0, wire: 0, checked: false };

type Kind = "independiente" | "derivación" | "serie";
/** Esquema de un motor de continua. */
function Esquema({ kind, x = 96, y1 = 76, y2 = 232, w = 270, u, bad = false }: { kind: Kind; x?: number; y1?: number; y2?: number; w?: number; u: string; bad?: boolean }) {
  const mid = (y1 + y2) / 2;
  const color = bad ? TPAL.warn : TPAL.copperMid;
  if (kind === "serie")
    return (
      <>
        <Hilos d={`M${x},${y1} H${x + w} V${y2} H${x}`} />
        <path d={`M${x + w * 0.45 - 33},${y1} h66`} stroke="#ffffff" strokeWidth={6} pointerEvents="none" />
        <Devanado x={x + w * 0.45} y={y1} len={74} color={color} />
        <Inducido x={x + w} y={mid} />
        <Bornes x={x} y1={y1} y2={y2} text={u} />
      </>
    );
  const xi = x + w * 0.45;
  const apart = kind === "independiente";
  return (
    <>
      <Hilos d={apart ? `M${x},${y1} H${xi} V${y2} H${x}` : `M${x},${y1} H${x + w} V${mid - 34} M${x + w},${mid + 34} V${y2} H${x} M${xi},${y1} V${y2}`} />
      {!apart && <Nudo x={xi} y={y1} />}
      {!apart && <Nudo x={xi} y={y2} />}
      <Inducido x={xi} y={mid} />
      {apart && <Hilos d={`M${x + w + 46},${y1} H${x + w} V${mid - 34} M${x + w},${mid + 34} V${y2} H${x + w + 46}`} />}
      <Devanado x={x + w} y={mid} len={70} deg={90} color={color} />
      <Bornes x={x} y1={y1} y2={y2} text={u} />
      {apart &&
        [y1, y2].map((y, k) => (
          <g key={y} pointerEvents="none">
            <circle cx={x + w + 46} cy={y} r={5} fill="#ffffff" stroke={k ? "#2563eb" : "#dc2626"} strokeWidth={3} />
            <T x={x + w + 60} y={y + 7} size={22} bold color={k ? "#2563eb" : "#dc2626"} anchor="start">
              {k ? "−" : "+"}
            </T>
          </g>
        ))}
    </>
  );
}

function FluxScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Excitación independiente: dos fuentes" : "Excitación en derivación: una fuente y dos ramas"}>
      {() => (
        <>
          <Esquema kind={beat ? "derivación" : "independiente"} u="U" />
          <T x={184} y={162} size={20} bold anchor="end">
            inducido
          </T>
          <T x={350} y={162} size={20} bold color={TPAL.copperDark} anchor="end">
            inductor
          </T>
          <T x={240} y={286} size={22} bold color={TPAL.ok}>
            el flujo no cambia con la carga
          </T>
        </>
      )}
    </Lienzo>
  );
}

function SeriesScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Excitación en serie: la misma corriente por los dos" : "Los devanados de cada tipo"}>
      {() =>
        beat === 0 ? (
          <>
            <Esquema kind="serie" u="U" />
            <T x={218} y={52} size={20} bold color={TPAL.copperDark}>
              inductor
            </T>
            <T x={322} y={162} size={20} bold anchor="end">
              inducido
            </T>
            <ForceArrow x1={284} y1={58} x2={344} y2={58} color={TPAL.blueprint} width={4} />
            <T x={316} y={44} size={21} bold color={TPAL.blueprint}>
              I
            </T>
            <T x={240} y={286} size={22} bold color={TPAL.warn}>
              más carga, más corriente y más flujo
            </T>
          </>
        ) : (
          <Tabla
            x={30}
            y={62}
            cols={["inductor", "derivación", "serie"]}
            widths={[130, 146, 144]}
            rowH={50}
            size={21}
            rows={[
              ["hilo", "fino", "grueso"],
              ["espiras", "muchas", "pocas"],
              ["resistencia", "unos 200 Ω", "unos 4 Ω"],
            ]}
          />
        )
      }
    </Lienzo>
  );
}

function CurrentsScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Motor derivación: 1 y 10 amperios" : "Motor serie: 5 amperios"}>
      {() =>
        beat === 0 ? (
          <>
            <Esquema kind="derivación" u="200 V" x={110} w={250} />
            <T x={176} y={150} size={19} bold anchor="end">
              4 Ω
            </T>
            <T x={176} y={174} size={19} bold color={TPAL.ok} anchor="end">
              160 V
            </T>
            <T x={346} y={162} size={19} bold color={TPAL.copperDark} anchor="end">
              200 Ω
            </T>
            <ForceArrow x1={238} y1={92} x2={238} y2={122} color={TPAL.blueprint} width={4} />
            <T x={252} y={112} size={20} bold color={TPAL.blueprint} anchor="start">
              10 A
            </T>
            <ForceArrow x1={376} y1={86} x2={376} y2={116} color={TPAL.blueprint} width={4} />
            <T x={390} y={108} size={20} bold color={TPAL.blueprint} anchor="start">
              1 A
            </T>
            <ForceArrow x1={130} y1={58} x2={186} y2={58} color={TPAL.accent} width={4} />
            <T x={158} y={44} size={21} bold color={TPAL.accent}>
              11 A
            </T>
          </>
        ) : (
          <>
            <Esquema kind="serie" u="200 V" x={110} w={250} />
            <T x={222} y={112} size={19} bold color={TPAL.copperDark}>
              4 Ω
            </T>
            <T x={320} y={150} size={19} bold anchor="end">
              2 Ω
            </T>
            <T x={320} y={174} size={19} bold color={TPAL.ok} anchor="end">
              170 V
            </T>
            <ForceArrow x1={290} y1={58} x2={346} y2={58} color={TPAL.accent} width={4} />
            <T x={318} y={44} size={21} bold color={TPAL.accent}>
              5 A
            </T>
          </>
        )
      }
    </Lienzo>
  );
}

function WiringScene({ state, change }: { state: State; change: (p: Partial<State>) => void }) {
  const { kind, wire, checked } = state;
  const ok = checkWiring(state).ok;
  const name = KINDS[kind];
  const c = currents(state);
  const steady = name === "derivación";
  const burnt = checked && c.all > MAX;
  return (
    <Lienzo label={`Motor en ${name} con un inductor de ${WIRES[wire]} ohmios`}>
      {() => (
        <>
          <Caption x={14} y={20} text="Motor de una cinta" />
          <Esquema kind={name} u="" x={34} y1={76} y2={212} w={164} bad={burnt} />
          <T x={34} y={150} size={17} bold>
            200 V
          </T>
          <T x={name === "serie" ? 108 : 188} y={name === "serie" ? 108 : 150} size={17} bold color={burnt ? TPAL.warn : TPAL.copperDark} anchor={name === "serie" ? "middle" : "end"}>
            {`${WIRES[wire]} Ω`}
          </T>
          <T x={124} y={52} size={17} bold color={TPAL.accent}>
            {checked ? `la red da ${n(c.all)} A` : "sin corriente"}
          </T>
          <T x={122} y={278} size={18} bold color={checked ? (ok ? TPAL.ok : TPAL.warn) : TPAL.muted}>
            {!checked ? "motor parado" : burnt ? "el inductor se quema" : steady ? "giro estable" : "el giro cambia"}
          </T>
          <Mandos
            filas={[
              ["El inductor, con el inducido", "conexión", ["en serie", "en derivación"], kind, (k) => change({ kind: k })],
              ["Resistencia del inductor; Ω", "inductor", WIRES.map(String), wire, (k) => change({ wire: k })],
            ]}
            title="Cinta transportadora"
            rows={[
              ["Flujo constante", checked ? (steady ? "sí" : "no") : "sin probar", mark(checked, steady)],
              ["Red: hasta 12 A", checked ? `${n(c.all)} A` : "sin probar", mark(checked, c.all <= MAX)],
            ]}
            badge={checked ? (ok ? "bien conectado" : "mal conectado") : null}
            ok={ok}
          />
        </>
      )}
    </Lienzo>
  );
}

const HOJAS: Hoja[] = [
  {
    eyebrow: "flujo constante",
    title: "El inductor, por su lado",
    say: "Excitar un motor es dar corriente a su inductor para crear el campo.",
    steps: [
      <p key="a">En la excitación <strong>independiente</strong>, el inductor tiene su propia fuente. Se puede regular aparte.</p>,
      <p key="b">En la <strong>derivación</strong>, el inductor está en paralelo con el inducido. Recibe siempre la tensión de la red.</p>,
    ],
    scene: (beat) => <FluxScene beat={beat} />,
  },
  {
    eyebrow: "flujo variable",
    title: "Uno detrás del otro",
    say: "Como lleva toda la corriente del motor, el inductor en serie tiene que ser de hilo grueso.",
    doubt: ["¿Hay más tipos?", "Sí. El motor compuesto lleva dos inductores, uno en serie y otro en derivación, y mezcla lo bueno de ambos."],
    steps: [
      <p key="a">En la excitación <strong>serie</strong>, la <strong>misma corriente</strong> pasa por el inductor y por el inducido. El flujo depende de la carga.</p>,
      <p key="b">El inductor derivación soporta toda la tensión: necesita <strong>mucha resistencia</strong>. El inductor serie, <strong>muy poca</strong>.</p>,
    ],
    scene: (beat) => <SeriesScene beat={beat} />,
  },
  {
    eyebrow: "corrientes",
    title: "Qué pasa por cada rama",
    say: "La cifra verde es la fuerza contraelectromotriz del inducido.",
    steps: [
      <div key="a">
        <p>En derivación, la red da la <strong>suma</strong> de las dos ramas.</p>
        <Formula tex="I=\frac{200}{200}+\frac{200-160}{4}=11\ \text{A}" />
      </div>,
      <div key="b">
        <p>En serie hay <strong>un solo camino</strong> y las resistencias se suman.</p>
        <Formula tex="I=\frac{200-170}{2+4}=5\ \text{A}" />
        <Note tone="purple">En el arranque también frenan la corriente las dos.</Note>
      </div>,
    ],
    scene: (beat) => <CurrentsScene beat={beat} />,
  },
];

const RETO: Reto<State> = {
  eyebrow: "cinta transportadora",
  title: "Conecta el inductor",
  say: "Para que el giro no cambie con la carga, el flujo tiene que ser siempre el mismo.",
  pista: "Si el inductor recibe los 200 V, su corriente es 200 dividido entre su resistencia. El inducido toma otros 10 A.",
  lead: <>Conecta el inductor para que la cinta gire casi igual vacía que cargada.</>,
  hint: "La red da 12 A como mucho. El inducido tiene 4 Ω y genera 160 V.",
  action: "Conectar el motor",
  scene: (state, change) => <WiringScene state={state} change={change} />,
};

export default function L68Conexiones() {
  return <Leccion2 id="tec2b-68" title="Tipos de motores de corriente continua" initial={INITIAL} validate={(raw) => leer(raw, INITIAL, { kind: 2, wire: 3 })} check={checkWiring} hojas={HOJAS} reto={RETO} />;
}
