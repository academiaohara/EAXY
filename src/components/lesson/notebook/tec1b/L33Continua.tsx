"use client";

import { Formula, Note } from "../primitives";
import { CurrentFlow, Fuse, Motor, Switch, TechBattery, TechLamp } from "../tec1/circuitos";
import { Badge, TPAL, q, useLiveClock } from "../tec1/dibujo-tec";
import { Lienzo, T, index } from "../tec3/hoja";
import { Caption, SpecRow, n } from "../tec3/piezas";
import { Fila, mark } from "../tec4/fila";
import { Leccion, type Hoja, type Reto } from "./leccion";

/** Tecnología e Ingeniería I · 04 Sistemas eléctricos · 3. Corriente continua y elementos del circuito. */

export const S = [3, 4, 5, 6] as const;
export const P = [1, 2, 3] as const;
export const FUSES = [15, 25, 40] as const;
/** Celda: tensión (V), corriente máxima (A) y masa (g). */
export const CELL = { v: 3.6, a: 10, g: 47 } as const;
export const NEED = { v: 18, a: 20, g: 500, wire: 30 } as const;
export type Pack = { s: number; p: number; fuse: number };
export const pack = (k: Pack) => ({ v: S[k.s] * CELL.v, a: P[k.p] * CELL.a, g: S[k.s] * P[k.p] * CELL.g });
const volts = (k: Pack) => Math.abs(pack(k).v - NEED.v) < 0.01;
const amps = (k: Pack) => pack(k).a >= NEED.a;
const light = (k: Pack) => pack(k).g <= NEED.g;
const fused = (k: Pack) => FUSES[k.fuse] > NEED.a && FUSES[k.fuse] < NEED.wire;

export function checkPack(k: Pack) {
  const b = pack(k);
  if (!volts(k)) return { ok: false, message: b.v < NEED.v ? `La batería da ${n(b.v, 1)} V y el motor necesita 18: gira despacio. Para subir la tensión hay que poner más celdas en serie.` : `La batería da ${n(b.v, 1)} V y el motor es de 18: se calienta demasiado. Sobran celdas en serie.` };
  if (!amps(k)) return { ok: false, message: `La tensión es buena, pero cada fila da hasta 10 A y el motor pide 20. Las celdas se sobrecalientan. Hacen falta más filas en paralelo.` };
  if (!light(k)) return { ok: false, message: `Da corriente de sobra, pero son ${S[k.s] * P[k.p]} celdas y ${b.g} g. El límite es 500.` };
  if (!fused(k)) return { ok: false, message: FUSES[k.fuse] <= NEED.a ? "El fusible de 15 A se funde al taladrar, porque el motor ya consume 20." : "El fusible de 40 A no protege: el cable se quema a partir de 30 A y el fusible sigue entero." };
  return { ok: true, message: `Cinco celdas en serie dan 18 V y dos filas dan los 20 A, con ${b.g} g. El fusible de 25 A deja trabajar al motor y corta antes de que sufra el cable.` };
}

type State = Pack & { checked: boolean };
const INITIAL: State = { s: 0, p: 0, fuse: 0, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { s: index(s.s, 4, 0), p: index(s.p, 3, 0), fuse: index(s.fuse, 3, 0), checked: s.checked === true };
};

function PartsScene({ beat }: { beat: number }) {
  const t = useLiveClock(true, 1);
  return (
    <Lienzo label={beat === 0 ? "Circuito con pila, cables y lámpara" : "Se añaden un interruptor y un fusible"}>
      {() => (
        <>
          <CurrentFlow points={[[100, 160], [100, 70], [380, 70], [380, 250], [100, 250], [100, 160]]} active phase={t} width={3} />
          <TechBattery x={100} y={160} />
          <TechLamp x={380} y={160} glow={0.8} />
          <T x={68} y={166} size={18} bold anchor="end">
            pila
          </T>
          <T x={350} y={166} size={18} bold anchor="end">
            lámpara
          </T>
          <T x={240} y={276} size={18} bold>
            cable
          </T>
          {beat >= 1 && (
            <g>
              <Fuse x={180} y={70} />
              <Switch x={300} y={70} closed />
              <T x={180} y={48} size={18} bold color={TPAL.warn}>
                fusible
              </T>
              <T x={300} y={48} size={18} bold color={TPAL.ok}>
                interruptor
              </T>
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

function StatesScene({ beat }: { beat: number }) {
  const closed = beat >= 1;
  const short = beat >= 2;
  const t = useLiveClock(closed, 1);
  return (
    <Lienzo label={["Circuito abierto: no pasa corriente", "Circuito cerrado: la lámpara luce", "Cortocircuito: la corriente evita la lámpara"][Math.min(beat, 2)]}>
      {() => (
        <>
          {!short && <CurrentFlow points={[[90, 170], [90, 80], [370, 80], [370, 250], [90, 250], [90, 170]]} active={closed} phase={t} width={3} />}
          {short && (
            <g>
              <CurrentFlow points={[[270, 80], [370, 80], [370, 250], [270, 250]]} active={false} width={3} />
              <CurrentFlow points={[[90, 170], [90, 80], [270, 80], [270, 250], [90, 250], [90, 170]]} active short phase={t} width={5} />
            </g>
          )}
          <TechBattery x={90} y={170} />
          <T x={58} y={176} size={19} bold anchor="end">
            9 V
          </T>
          <Switch x={180} y={80} closed={closed} />
          <TechLamp x={370} y={165} glow={closed && !short ? 0.8 : 0} />
          <T x={180} y={52} size={20} bold color={closed ? TPAL.ok : TPAL.warn}>
            {closed ? "0 V" : "9 V"}
          </T>
          <T x={404} y={171} size={20} bold anchor="start" color={closed && !short ? TPAL.ok : TPAL.muted}>
            {closed && !short ? "9 V" : "0 V"}
          </T>
          <T x={230} y={290} size={21} bold color={short ? TPAL.warn : TPAL.ink}>
            {["abierto", "cerrado", "cortocircuito"][Math.min(beat, 2)]}
          </T>
        </>
      )}
    </Lienzo>
  );
}

/** Celda cilíndrica tumbada, con el polo positivo a la derecha. */
function Celda({ x, y, w, h, tone = TPAL.blueprint }: { x: number; y: number; w: number; h: number; tone?: string }) {
  return (
    <g pointerEvents="none">
      <rect x={q(x + w)} y={q(y - h * 0.2)} width={q(w * 0.09)} height={q(h * 0.4)} fill={TPAL.steelDark} stroke={TPAL.ink} strokeWidth={1} />
      <rect x={q(x)} y={q(y - h / 2)} width={q(w)} height={q(h)} rx={3} fill={TPAL.blueprintSoft} stroke={tone} strokeWidth={1.8} />
      <rect x={q(x + w * 0.76)} y={q(y - h / 2)} width={q(w * 0.24)} height={q(h)} rx={2} fill={TPAL.copperMid} stroke={tone} strokeWidth={1.2} />
    </g>
  );
}

function CellsScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Tres pilas en serie suman 4,5 voltios" : "Tres pilas en paralelo dan 1,5 voltios y el triple de corriente"}>
      {() => (
        <>
          <path d="M24,80 H296" stroke={TPAL.ink} strokeWidth={3} />
          {[0, 1, 2].map((k) => (
            <Celda key={k} x={42 + k * 82} y={80} w={66} h={32} />
          ))}
          <T x={160} y={42} size={19} bold>
            en serie
          </T>
          <T x={386} y={76} size={22} bold color={TPAL.blueprint}>
            4,5 V
          </T>
          <T x={386} y={102} size={18} color={TPAL.muted}>
            hasta 1 A
          </T>
          {beat >= 1 && (
            <g>
              <path d="M24,226 H94 V182 M94,226 V270 M94,182 H226 M94,226 H226 M94,270 H226 M226,182 V270 M226,226 H296" stroke={TPAL.ink} strokeWidth={3} fill="none" />
              {[182, 226, 270].map((y) => (
                <Celda key={y} x={124} y={y} w={66} h={32} />
              ))}
              <T x={160} y={150} size={19} bold>
                en paralelo
              </T>
              <T x={386} y={222} size={22} bold color={TPAL.blueprint}>
                1,5 V
              </T>
              <T x={386} y={248} size={18} color={TPAL.ok}>
                hasta 3 A
              </T>
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

function PackScene({ state, change }: { state: State; change: (p: Partial<State>) => void }) {
  const { s, p, fuse, checked } = state;
  const b = pack(state);
  const res = checkPack(state);
  const spins = checked && res.ok;
  const t = useLiveClock(spins, 1);
  const cols = S[s];
  const rows = P[p];
  const step = 184 / cols;
  const ys = Array.from({ length: rows }, (_, k) => 100 + (k - (rows - 1) / 2) * 36);
  const blown = checked && volts(state) && amps(state) && FUSES[fuse] <= NEED.a;
  return (
    <Lienzo label={`Batería de ${cols} celdas en serie y ${rows} en paralelo con fusible de ${FUSES[fuse]} amperios`}>
      {() => (
        <>
          <Caption x={12} y={26} text="La batería del taladro" />
          <CurrentFlow points={[[232, 100], [232, 214], [16, 214], [16, 100]]} active={spins} phase={t} />
          <path d={`M16,${ys[0]} V${Math.max(100, ys[rows - 1])} M232,${ys[0]} V${Math.max(100, ys[rows - 1])} ${ys.map((y) => `M16,${y} H232`).join(" ")}`} stroke={TPAL.blueprintDark} strokeWidth={2.4} fill="none" />
          {ys.map((y) => Array.from({ length: cols }, (_, k) => <Celda key={`${y}${k}`} x={32 + k * step} y={y} w={step - 11} h={24} tone={checked && volts(state) && !amps(state) ? TPAL.warn : TPAL.blueprint} />))}
          <Fuse x={176} y={214} blown={blown} />
          <T x={176} y={240} size={13} bold>
            {`${FUSES[fuse]} A`}
          </T>
          <Motor x={76} y={214} on={spins} angle={t * 6} />
          <T x={76} y={248} size={13} bold>
            18 V; 20 A
          </T>
          {checked && <Badge x={122} y={280} text={res.ok ? "taladra bien" : !volts(state) ? "mala tensión" : !amps(state) ? "celdas al límite" : !light(state) ? "pesa demasiado" : blown ? "fusible fundido" : "cable sin proteger"} tone={res.ok ? "ok" : "warn"} />}
          <Fila y={26} title="Celdas en serie" name="serie" options={S.map(String)} active={s} onPick={(k) => change({ s: k })} />
          <Fila y={76} title="Filas en paralelo" name="paralelo" options={P.map(String)} active={p} onPick={(k) => change({ p: k })} />
          <Fila y={126} title="Fusible" name="fusible" options={FUSES.map((v) => `${v} A`)} active={fuse} onPick={(k) => change({ fuse: k })} />
          <Caption x={256} y={178} text="Prueba" />
          <SpecRow x={256} y={186} w={206} label="tensión: 18 V" value={checked ? `${n(b.v, 1)} V` : "sin medir"} status={mark(checked, volts(state))} />
          <SpecRow x={256} y={212} w={206} label="corriente: 20 A o más" value={checked ? `${b.a} A` : "sin medir"} status={mark(checked, amps(state))} />
          <SpecRow x={256} y={238} w={206} label="peso: hasta 500 g" value={checked ? `${b.g} g` : "sin medir"} status={mark(checked, light(state))} />
          <SpecRow x={256} y={264} w={206} label="fusible adecuado" value={`${FUSES[fuse]} A`} status={mark(checked, fused(state))} />
        </>
      )}
    </Lienzo>
  );
}

const HOJAS: Hoja[] = [
  {
    eyebrow: "elementos",
    title: "Cada pieza tiene un trabajo",
    say: "En corriente continua, la corriente va siempre en el mismo sentido. Es la de pilas, baterías y paneles solares.",
    steps: [
      <p key="a">La pila es el <strong>generador</strong>: da energía. Los <strong>conductores</strong> la llevan y el <strong>receptor</strong>, aquí la lámpara, la transforma.</p>,
      <p key="b">El interruptor es un elemento de <strong>maniobra</strong>. El fusible es de <strong>protección</strong>: se funde si pasa demasiada corriente.</p>,
    ],
    scene: (beat) => <PartsScene beat={beat} />,
  },
  {
    eyebrow: "estados del circuito",
    title: "Abierto, cerrado y en corto",
    say: "Mira dónde aparece la tensión de la pila en cada caso.",
    doubt: ["¿Hay tensión si no hay corriente?", "Sí. En un enchufe vacío no circula corriente y hay 230 V entre sus contactos. Por eso un cable cortado también es peligroso."],
    steps: [
      <p key="a">Con el circuito <strong>abierto</strong> no pasa corriente. Los 9&nbsp;V están entre los contactos del interruptor.</p>,
      <p key="b">Al <strong>cerrarlo</strong>, los 9&nbsp;V pasan a la lámpara.</p>,
      <p key="c">En un <strong>cortocircuito</strong>, la corriente encuentra un camino casi sin resistencia y se dispara.</p>,
    ],
    scene: (beat) => <StatesScene beat={beat} />,
  },
  {
    eyebrow: "asociar pilas",
    title: "Más voltios o más amperios",
    say: "En serie, cada carga pasa por todas las pilas. En paralelo, se reparten el trabajo.",
    steps: [
      <div key="a">
        <p><strong>En serie</strong> se suman las tensiones.</p>
        <Formula tex={String.raw`1{,}5 + 1{,}5 + 1{,}5 = 4{,}5\ \text{V}`} />
      </div>,
      <div key="b">
        <p><strong>En paralelo</strong> la tensión no cambia y se suman las corrientes que puede dar cada una.</p>
        <Note tone="blue">Solo se unen en paralelo pilas iguales e igual de cargadas.</Note>
      </div>,
    ],
    scene: (beat) => <CellsScene beat={beat} />,
  },
];

const RETO: Reto<State> = {
  eyebrow: "un taladro de batería",
  title: "Celdas, filas y fusible",
  say: "Resuelve primero la tensión, después la corriente y deja el fusible para el final.",
  pista: "Divide 18 V entre lo que da una celda. Después mira cuántas filas hacen falta para 20 A.",
  lead: <>El taladro necesita 18&nbsp;V y 20&nbsp;A, con una batería de hasta 500&nbsp;g.</>,
  hint: "Cada celda da 3,6 V y hasta 10 A, y pesa 47 g. El cable aguanta 30 A.",
  action: "Taladrar",
  scene: (state, change) => <PackScene state={state} change={change} />,
};

export default function L33Continua() {
  return <Leccion id="tec1b-33" title="Corriente continua" initial={INITIAL} validate={validate} check={checkPack} hojas={HOJAS} reto={RETO} />;
}
