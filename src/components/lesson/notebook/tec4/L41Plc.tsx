"use client";

import { Notebook, type NotebookPage } from "../notebook";
import { Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { Badge, TPAL, q, useLiveClock } from "../tec1/dibujo-tec";
import { Flecha } from "../tec3/electronica";
import { ChallengeSheet, Lienzo, T, TheorySheet, index } from "../tec3/hoja";
import { Caption, SpecRow, n } from "../tec3/piezas";
import { Caja } from "./control";
import { Fila, mark } from "./fila";

/** Tecnología 4.º ESO · 06 Automatización y robótica · 4. Controladores: microcontroladores y PLC. */

export const UNITS = [
  { name: "placa", volts: 3.3, inputs: 14, scan: 1, cost: 30 },
  { name: "PLC lento", volts: 24, inputs: 8, scan: 35, cost: 150 },
  { name: "PLC rápido", volts: 24, inputs: 8, scan: 15, cost: 300 },
] as const;
export const MODULES = [
  { extra: 0, scan: 0, cost: 0 },
  { extra: 8, scan: 10, cost: 60 },
  { extra: 16, scan: 20, cost: 110 },
] as const;
/** Velocidad de la cinta, en m/s. */
export const SPEEDS = [0.5, 1, 2] as const;
export const NEED_INPUTS = 12;
export const NEED_RATE = 500;
export const BUDGET = 400;
/** Naranja de 70 mm y hueco de 40 mm: en milímetros. */
export const FRUIT = 70;
export const GAP = 40;
export const PASSING = 20;
export type Line = { unit: number; module: number; speed: number };
export const scanOf = (l: Line) => UNITS[l.unit].scan + MODULES[l.module].scan;
export const inputsOf = (l: Line) => UNITS[l.unit].inputs + MODULES[l.module].extra;
export const costOf = (l: Line) => UNITS[l.unit].cost + MODULES[l.module].cost;
export const rateOf = (l: Line) => Math.round((SPEEDS[l.speed] * 1000 * 60) / (FRUIT + GAP));
/** ¿Hay una naranja delante del sensor en el milisegundo `t`? */
export const present = (t: number, speed: number) => {
  const mm = t * speed - GAP;
  return mm >= 0 && mm < PASSING * (FRUIT + GAP) - GAP && mm % (FRUIT + GAP) < FRUIT;
};
/**
 * Naranjas que cuenta el programa: solo ve la entrada una vez por ciclo y suma cada paso de 0 a 1.
 * El primer ciclo puede empezar en cualquier momento, así que vale el peor de todos los arranques.
 */
export function counted(l: Line) {
  const speed = SPEEDS[l.speed];
  const end = (PASSING * (FRUIT + GAP) + GAP) / speed;
  let worst = PASSING;
  for (let start = 0; start < scanOf(l); start += 1) {
    let before = false;
    let total = 0;
    for (let t = start; t <= end; t += scanOf(l)) {
      const now = present(t, speed);
      if (now && !before) total += 1;
      before = now;
    }
    worst = Math.min(worst, total);
  }
  return worst;
}
const gapMs = (l: Line) => GAP / SPEEDS[l.speed];
const sees = (l: Line) => counted(l) === PASSING;

export function checkLine(l: Line) {
  const u = UNITS[l.unit];
  if (u.volts !== 24) return { ok: false, message: `Los sensores de la fábrica dan 24 V y las entradas de la placa admiten ${n(u.volts)}. Se quema al conectarla.` };
  if (inputsOf(l) < NEED_INPUTS) return { ok: false, message: `Hay ${NEED_INPUTS} señales que leer y solo ${inputsOf(l)} entradas. Añade un módulo.` };
  if (!sees(l)) return { ok: false, message: `Ha contado ${counted(l)} naranjas de ${PASSING}. El hueco entre dos dura ${n(gapMs(l))} ms y el autómata mira cada ${scanOf(l)}: a veces no lo ve y las toma por una sola.` };
  if (rateOf(l) < NEED_RATE) return { ok: false, message: `Las cuenta todas, pero pasan ${rateOf(l)} por minuto. La cinta puede ir más deprisa.` };
  if (costOf(l) > BUDGET) return { ok: false, message: `Funciona, pero cuesta ${costOf(l)} €. Sobran entradas: no hacen falta tantas.` };
  return { ok: true, message: `Cuenta las ${PASSING} naranjas: el hueco dura ${n(gapMs(l))} ms y el autómata mira cada ${scanOf(l)}. Pasan ${rateOf(l)} por minuto.` };
}

type State = Line & { checked: boolean };
const INITIAL: State = { unit: 0, module: 0, speed: 0, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { unit: index(s.unit, 3, 0), module: index(s.module, 3, 0), speed: index(s.speed, 3, 0), checked: s.checked === true };
};

function BothScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Una placa con microcontrolador" : "Una placa con microcontrolador y un PLC industrial"}>
      {() => (
        <>
          <rect x={40} y={84} width={150} height={96} rx={8} fill="#0f766e" stroke={TPAL.ink} strokeWidth={2} />
          <rect x={90} y={114} width={50} height={36} rx={3} fill="#1e293b" />
          {Array.from({ length: 9 }, (_, k) => (
            <g key={k}>
              <rect x={56 + k * 13} y={90} width={8} height={8} fill={TPAL.ink} />
              <rect x={56 + k * 13} y={166} width={8} height={8} fill={TPAL.ink} />
            </g>
          ))}
          <T x={115} y={212} size={18} bold color={TPAL.ok}>
            microcontrolador
          </T>
          <T x={115} y={236} size={16} color={TPAL.muted}>
            3,3 o 5 V; barato
          </T>
          {beat >= 1 && (
            <g>
              <rect x={274} y={66} width={166} height={118} rx={6} fill={TPAL.steelMid} stroke={TPAL.steelStroke} strokeWidth={2} />
              <rect x={296} y={98} width={122} height={52} rx={4} fill={TPAL.panel} stroke={TPAL.steelStroke} strokeWidth={1.4} />
              {Array.from({ length: 8 }, (_, k) => (
                <g key={k}>
                  <circle cx={290 + k * 19} cy={80} r={5} fill="#ffffff" stroke={TPAL.ink} strokeWidth={1.4} />
                  <circle cx={290 + k * 19} cy={169} r={5} fill="#ffffff" stroke={TPAL.ink} strokeWidth={1.4} />
                  <rect x={304 + k * 14} y={106} width={7} height={5} fill={k < 5 ? "#22c55e" : TPAL.steelDark} />
                </g>
              ))}
              <T x={357} y={138} size={17} bold>
                PLC
              </T>
              <T x={357} y={212} size={18} bold color={TPAL.blueprint}>
                autómata o PLC
              </T>
              <T x={357} y={236} size={16} color={TPAL.muted}>
                24 V; robusto
              </T>
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

function CycleScene({ beat }: { beat: number }) {
  const t = useLiveClock(true, 1);
  const on = Math.floor(t / 0.8) % 3;
  const names = ["leer entradas", "ejecutar", "escribir salidas"];
  const at = [[240, 60], [366, 210], [114, 210]] as const;
  return (
    <Lienzo label="Ciclo del autómata: leer entradas, ejecutar el programa y escribir salidas">
      {() => (
        <>
          <Flecha x1={284} y1={90} x2={344} y2={180} width={2.6} head={8} />
          <Flecha x1={290} y1={210} x2={190} y2={210} width={2.6} head={8} />
          <Flecha x1={136} y1={180} x2={196} y2={90} width={2.6} head={8} />
          {names.map((name, k) => (
            <Caja key={name} x={at[k][0]} y={at[k][1]} w={142} h={50} size={17} text={name} color={on === k ? TPAL.ok : TPAL.blueprint} fill={on === k ? TPAL.okSoft : TPAL.blueprintSoft} />
          ))}
          {beat >= 1 && (
            <T x={240} y={160} size={22} bold color={TPAL.accent}>
              5 ms
            </T>
          )}
        </>
      )}
    </Lienzo>
  );
}

function SampleScene({ beat }: { beat: number }) {
  const step = beat >= 1 ? 70 : 20;
  const up = (x: number) => (x >= 110 && x < 200) || (x >= 240 && x < 330);
  const marks = Array.from({ length: Math.floor(330 / step) + 1 }, (_, k) => 70 + k * step);
  return (
    <Lienzo label={beat === 0 ? "Con un ciclo corto, el autómata ve las dos piezas" : "Con un ciclo largo, no ve el hueco y cuenta una sola pieza"}>
      {() => (
        <>
          <T x={60} y={76} size={16} bold anchor="end" color={TPAL.blueprint}>
            sensor
          </T>
          <path d="M70,110 H110 V54 H200 V110 H240 V54 H330 V110 H420" fill="none" stroke={TPAL.blueprint} strokeWidth={3} strokeLinejoin="round" />
          <T x={60} y={206} size={16} bold anchor="end" color={TPAL.warn}>
            lee
          </T>
          {marks.map((x) => (
            <g key={x}>
              <path d={`M${x},${up(x) ? 54 : 110} V222`} stroke={TPAL.steelDark} strokeWidth={1.1} strokeDasharray="3 4" />
              <circle cx={x} cy={up(x) ? 184 : 222} r={5} fill={up(x) ? TPAL.warn : "#ffffff"} stroke={TPAL.warn} strokeWidth={2} />
            </g>
          ))}
          <T x={245} y={270} size={20} bold color={beat >= 1 ? TPAL.warn : TPAL.ok}>
            {beat >= 1 ? "ciclo largo; cuenta 1" : "ciclo corto; cuenta 2"}
          </T>
        </>
      )}
    </Lienzo>
  );
}

function LineScene({ state, onChange }: { state: State; onChange: (l: Line) => void }) {
  const l: Line = { unit: state.unit, module: state.module, speed: state.speed };
  const tested = state.checked;
  const res = checkLine(l);
  const fried = UNITS[l.unit].volts !== 24;
  const runs = tested && !fried;
  const t = useLiveClock(runs, 1);
  const speed = SPEEDS[l.speed];
  const shift = (t * speed * 44) % 44;
  // 300 ms de señal con las lecturas del autómata encima.
  const span = 300;
  const px = (ms: number) => 14 + (ms / span) * 222;
  const wave = Array.from({ length: span + 1 }, (_, k) => `${k ? "L" : "M"}${q(px(k))},${present(k, speed) ? 186 : 214}`).join(" ");
  const reads = Array.from({ length: Math.floor(span / scanOf(l)) + 1 }, (_, k) => k * scanOf(l));
  return (
    <Lienzo label={`Cinta de naranjas a ${n(speed)} metros por segundo con ${UNITS[l.unit].name}`}>
      {(id) => (
        <>
          <Caption x={12} y={20} text="Contador de naranjas" />
          <clipPath id={`${id}-b`}>
            <rect x={14} y={30} width={222} height={90} />
          </clipPath>
          <rect x={14} y={100} width={222} height={12} rx={6} fill={TPAL.steelMid} stroke={TPAL.steelStroke} strokeWidth={1.6} />
          <g clipPath={`url(#${id}-b)`}>
            {Array.from({ length: 7 }, (_, k) => (
              <circle key={k} cx={q(-8 + k * 44 + shift)} cy={86} r={14} fill="#fb923c" stroke={TPAL.copperDark} strokeWidth={1.8} />
            ))}
          </g>
          <rect x={114} y={34} width={22} height={18} rx={3} fill="#1e293b" />
          <path d="M125,52 V100" stroke="#ef4444" strokeWidth={1.8} strokeDasharray="4 3" />
          <T x={144} y={48} size={12} bold anchor="start" color={TPAL.muted}>
            sensor; 24 V
          </T>
          <rect x={14} y={150} width={222} height={76} rx={6} fill={TPAL.panel} stroke={TPAL.steelStroke} strokeWidth={1.6} />
          <Caption x={14} y={143} text="Señal y lecturas" />
          {runs && (
            <g>
              <path d={wave} fill="none" stroke={TPAL.blueprint} strokeWidth={1.8} />
              {reads.map((ms) => (
                <circle key={ms} cx={q(px(ms))} cy={present(ms, speed) ? 186 : 214} r={scanOf(l) < 5 ? 1.2 : 3} fill={TPAL.warn} />
              ))}
              <T x={125} y={170} size={13} bold color={res.ok ? TPAL.ok : sees(l) ? TPAL.ink : TPAL.warn}>
                {`cuenta ${counted(l)} de ${PASSING}`}
              </T>
            </g>
          )}
          <T x={125} y={244} size={12} color={TPAL.muted}>
            0,3 segundos; puntos: lecturas
          </T>
          {tested && <Badge x={125} y={272} text={res.ok ? "cuenta bien" : fried ? "entrada quemada" : inputsOf(l) < NEED_INPUTS ? "faltan entradas" : !sees(l) ? "se salta naranjas" : rateOf(l) < NEED_RATE ? "cinta muy lenta" : "demasiado caro"} tone={res.ok ? "ok" : "warn"} />}

          <Fila y={20} title="Controlador" options={UNITS.map((u) => u.name)} active={l.unit} name="controlador" onPick={(unit) => onChange({ ...l, unit })} />
          <Fila y={70} title="Módulo de entradas" options={["ninguno", "+ 8", "+ 16"]} active={l.module} name="módulo" onPick={(module) => onChange({ ...l, module })} />
          <Fila y={120} title="Velocidad de la cinta" options={SPEEDS.map((v) => `${n(v)} m/s`)} active={l.speed} name="cinta" onPick={(v) => onChange({ ...l, speed: v })} />
          <SpecRow x={256} y={170} w={208} label={`entradas ≥ ${NEED_INPUTS}`} value={String(inputsOf(l))} status={mark(tested, inputsOf(l) >= NEED_INPUTS)} />
          <SpecRow x={256} y={196} w={208} label="ciclo del programa" value={`${scanOf(l)} ms`} status={mark(tested, runs && sees(l))} />
          <SpecRow x={256} y={222} w={208} label={`por minuto ≥ ${NEED_RATE}`} value={String(rateOf(l))} status={mark(tested, rateOf(l) >= NEED_RATE)} />
          <SpecRow x={256} y={248} w={208} label={`precio ≤ ${BUDGET} €`} value={`${costOf(l)} €`} status={mark(tested, costOf(l) <= BUDGET)} />
          <T x={258} y={290} size={12} anchor="start" color={TPAL.muted}>
            cada módulo de 8 suma 10 ms al ciclo
          </T>
        </>
      )}
    </Lienzo>
  );
}

export default function L41Plc() {
  const [state, setState] = useNotebookState("tec4-41", INITIAL, validate);
  const result = state.checked ? checkLine(state) : null;
  const pages: NotebookPage[] = [
    { title: "Dos cerebros distintos", beats: 2, tutor: { say: ["No hay uno mejor: depende de dónde vaya a trabajar."], doubts: [{ id: "programa", label: "¿Cómo se programan?", message: "Un microcontrolador, en C++ o Python. Un PLC, en lenguajes normalizados; uno muy usado dibuja contactos y bobinas como un esquema eléctrico." }] } },
    { title: "Leer, ejecutar y escribir", beats: 2, tutor: { say: ["Entre dos lecturas, el autómata no se entera de lo que pasa fuera."] } },
    { title: "Lo que pasa entre dos lecturas", beats: 2, tutor: { say: ["Compara siempre la duración del ciclo con la señal más corta."], doubts: [{ id: "rapidas", label: "¿Y si la señal es rapidísima?", message: "Muchos autómatas tienen entradas rápidas, con un contador propio que no espera al ciclo." }] } },
    { title: "Cuenta naranjas sin saltarte ninguna", done: result?.ok === true, tutor: { say: ["Al subir la velocidad, el hueco dura menos."], doubts: [{ id: "pista", label: "Dame una pista", message: "A 1 m/s, un hueco de 40 mm dura 40 ms. Suma el ciclo del autómata y lo que añade el módulo." }] } },
  ];
  return (
    <Notebook lessonId="tec4-41" title="Microcontroladores y PLC" level="Tecnología; 4.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <TheorySheet
              eyebrow="Explicar; controladores"
              title="Dos cerebros distintos"
              beat={beat}
              steps={[
                <p key="a">Una placa con <strong>microcontrolador</strong>, como Arduino o ESP32, es barata y flexible. Va bien en prototipos, robots y aparatos de casa.</p>,
                <p key="b">Un <strong>PLC</strong> o autómata programable está hecho para la fábrica. Trabaja a 24&nbsp;V y soporta ruido eléctrico, calor y vibraciones.</p>,
              ]}
            >
              <BothScene beat={beat} />
            </TheorySheet>
          );
        if (page === 1)
          return (
            <TheorySheet
              eyebrow="Explicar; ciclo del autómata"
              title="Leer, ejecutar y escribir"
              beat={beat}
              steps={[
                <p key="a">El autómata repite siempre el mismo <strong>ciclo</strong>: lee todas las entradas, ejecuta el programa y escribe las salidas.</p>,
                <div key="b">
                  <p>Si un ciclo dura 5&nbsp;ms, en un segundo hace:</p>
                  <Formula tex={String.raw`\dfrac{1000}{5} = 200\ \text{ciclos}`} />
                </div>,
              ]}
            >
              <CycleScene beat={beat} />
            </TheorySheet>
          );
        if (page === 2)
          return (
            <TheorySheet
              eyebrow="Explicar; tiempo de ciclo"
              title="Lo que pasa entre dos lecturas"
              beat={beat}
              steps={[
                <p key="a">Dos piezas pasan ante un sensor. Con un ciclo corto, el autómata lee varias veces cada pieza y también el hueco.</p>,
                <div key="b">
                  <p>Con un ciclo largo puede saltarse el hueco. Las dos piezas parecen una.</p>
                  <Note tone="blue">El ciclo debe durar menos que la pieza y menos que el hueco.</Note>
                </div>,
              ]}
            >
              <SampleScene beat={beat} />
            </TheorySheet>
          );
        return (
          <ChallengeSheet
            eyebrow="una línea de fruta"
            title="Cuenta naranjas sin saltarte ninguna"
            lead={<>La línea tiene {NEED_INPUTS} señales de 24&nbsp;V y debe contar {NEED_RATE} naranjas por minuto o más. Hay {BUDGET}&nbsp;€.</>}
            hint="Elige el controlador, el módulo y la velocidad. Cada naranja mide 70 mm y entre dos hay un hueco de 40 mm."
            action="Arrancar la cinta"
            onCheck={() => setState((s) => ({ ...s, checked: true }))}
            result={result}
          >
            <LineScene state={state} onChange={(v) => setState({ ...v, checked: false })} />
          </ChallengeSheet>
        );
      }}
    </Notebook>
  );
}
