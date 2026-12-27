"use client";

import { Notebook, type NotebookPage } from "../notebook";
import { Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { Badge, TPAL, q, useLiveClock } from "../tec1/dibujo-tec";
import { Display, Flecha } from "../tec3/electronica";
import { ChallengeSheet, Lienzo, T, TheorySheet, index } from "../tec3/hoja";
import { Caption, SpecRow, n } from "../tec3/piezas";
import { Fila, mark } from "./fila";

/** Tecnología 4.º ESO · 04 Electricidad y electrónica · 8. Sensores y actuadores en un sistema electrónico. */

export const GAINS = [1, 2, 5, 10] as const;
export const BITS = [
  { bits: 8, cost: 2 },
  { bits: 10, cost: 3 },
  { bits: 12, cost: 9 },
] as const;
/** Etapa de salida: corriente que aguanta, en A, y precio. */
export const STAGES = [
  { name: "patilla", max: 0.02, cost: 0 },
  { name: "transistor", max: 0.1, cost: 1 },
  { name: "MOSFET", max: 5, cost: 2 },
  { name: "relé", max: 5, cost: 4 },
] as const;
/** El sensor da 0,01 V por grado; el conversor lee de 0 a 5 V. */
export const SENS = 0.01;
export const VREF = 5;
export const TOP = 80;
export const STEP = 0.25;
export const HEATER_A = 2;
export const BUDGET = 8;
export type Oven = { gain: number; adc: number; stage: number };
export const maxTemp = (o: Oven) => VREF / (SENS * GAINS[o.gain]);
export const stepOf = (o: Oven) => maxTemp(o) / 2 ** BITS[o.adc].bits;
export const costOf = (o: Oven) => (GAINS[o.gain] > 1 ? 1 : 0) + BITS[o.adc].cost + STAGES[o.stage].cost;
const reach = (o: Oven) => maxTemp(o) >= TOP;
const fine = (o: Oven) => stepOf(o) <= STEP;
const drives = (o: Oven) => STAGES[o.stage].max >= HEATER_A;

export function checkOven(o: Oven) {
  if (!drives(o)) return { ok: false, message: `La resistencia pide ${HEATER_A} A y la etapa de salida aguanta ${n(STAGES[o.stage].max)}: se quema y el horno no calienta.` };
  if (!reach(o)) return { ok: false, message: `La señal amplificada llega a 5 V con ${n(maxTemp(o), 0)} °C. A partir de ahí el conversor siempre lee lo mismo y el horno se pasa de temperatura. Amplifica menos.` };
  if (!fine(o)) return { ok: false, message: `Cada escalón del conversor son ${n(stepOf(o))} °C y el horno necesita ${n(STEP)}. Aprovecha mejor sus 5 V o usa más bits.` };
  if (costOf(o) > BUDGET) return { ok: false, message: `Funciona, pero cuesta ${costOf(o)} € y hay ${BUDGET}. Amplificar la señal sale más barato que comprar un conversor mejor.` };
  return { ok: true, message: `Mide hasta ${n(maxTemp(o), 0)} °C en escalones de ${n(stepOf(o))} °C, mueve los ${HEATER_A} A y cuesta ${costOf(o)} €.` };
}

type State = Oven & { checked: boolean };
const INITIAL: State = { gain: 0, adc: 0, stage: 0, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { gain: index(s.gain, 4, 0), adc: index(s.adc, 3, 0), stage: index(s.stage, 4, 0), checked: s.checked === true };
};

function ChainScene({ beat }: { beat: number }) {
  const parts = [
    { t: "sensor", s: "mide", c: TPAL.blueprint, bg: TPAL.blueprintSoft, at: 0 },
    { t: "control", s: "decide", c: TPAL.accent, bg: TPAL.accentSoft, at: 1 },
    { t: "actuador", s: "actúa", c: TPAL.ok, bg: TPAL.okSoft, at: 1 },
  ];
  const ex = ["temperatura", "placa", "ventilador"];
  return (
    <Lienzo label={beat === 0 ? "Un sensor convierte una magnitud física en una señal" : "El sensor informa al control y el control ordena al actuador"}>
      {() => (
        <>
          {parts.map((p, k) =>
            beat < p.at ? null : (
              <g key={p.t}>
                <rect x={28 + k * 152} y={104} width={120} height={66} rx={9} fill={p.bg} stroke={p.c} strokeWidth={2.6} />
                <T x={88 + k * 152} y={144} size={20} bold color={p.c}>
                  {p.t}
                </T>
                <T x={88 + k * 152} y={88} size={17} bold color={p.c}>
                  {p.s}
                </T>
                <T x={88 + k * 152} y={196} size={17} color={TPAL.ink}>
                  {ex[k]}
                </T>
                {k > 0 && <Flecha x1={-4 + k * 152} y1={137} x2={26 + k * 152} y2={137} width={3} head={8} />}
              </g>
            ),
          )}
        </>
      )}
    </Lienzo>
  );
}

function GainScene({ beat }: { beat: number }) {
  const bar = (x: number, v: number, name: string, color: string, over = false) => (
    <g>
      <rect x={x} y={60} width={64} height={170} rx={3} fill="#ffffff" stroke={TPAL.steelStroke} strokeWidth={2} />
      <rect x={x + 2} y={q(228 - Math.min(5, v) * 33.2)} width={60} height={q(Math.min(5, v) * 33.2)} fill={color} fillOpacity={0.75} />
      {over && <path d={`M${x},60 h64`} stroke={TPAL.warn} strokeWidth={6} />}
      <T x={x + 32} y={256} size={18} bold color={color}>
        {name}
      </T>
      <T x={x + 32} y={278} size={16} color={color}>
        {over ? "se sale" : `${n(v)} V`}
      </T>
    </g>
  );
  return (
    <Lienzo label={["La señal del sensor solo ocupa una quinta parte del rango", "Amplificada por 5, ocupa casi todo", "Amplificada por 10, se sale"][Math.min(beat, 2)]}>
      {() => (
        <>
          <T x={50} y={68} size={16} bold anchor="end">
            5 V
          </T>
          <T x={50} y={234} size={16} bold anchor="end">
            0 V
          </T>
          <T x={240} y={38} size={17} bold color={TPAL.muted}>
            a 80 °C
          </T>
          {bar(66, 0.8, "sin amplificar", TPAL.blueprint)}
          {beat >= 1 && bar(208, 4, "por 5", TPAL.ok)}
          {beat >= 2 && bar(350, 8, "por 10", TPAL.warn, true)}
        </>
      )}
    </Lienzo>
  );
}

function StageScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Una patilla de 20 miliamperios no puede mover un motor de 500" : "Un transistor o un relé llevan la corriente del motor"}>
      {() => (
        <>
          <rect x={30} y={118} width={92} height={72} rx={7} fill="#0f766e" stroke={TPAL.ink} strokeWidth={1.8} />
          <T x={76} y={160} size={18} bold color="#ffffff">
            placa
          </T>
          <T x={76} y={214} size={17} bold color={TPAL.warn}>
            da 20 mA
          </T>
          <circle cx={404} cy={154} r={34} fill="#ffffff" stroke={TPAL.ink} strokeWidth={2.2} />
          <T x={404} y={163} size={26} bold>
            M
          </T>
          <T x={404} y={214} size={17} bold>
            pide 500 mA
          </T>
          {beat === 0 ? (
            <g>
              <path d="M122,154 H370" stroke={TPAL.ink} strokeWidth={1.6} />
              <path d="M232,140 l28,28 M260,140 l-28,28" stroke={TPAL.warn} strokeWidth={4.4} strokeLinecap="round" />
            </g>
          ) : (
            <g>
              <Flecha x1={122} y1={154} x2={184} y2={154} width={1.8} />
              <rect x={186} y={122} width={118} height={64} rx={8} fill={TPAL.accentSoft} stroke={TPAL.accent} strokeWidth={2.6} />
              <T x={245} y={150} size={17} bold color={TPAL.accent}>
                etapa de
              </T>
              <T x={245} y={170} size={17} bold color={TPAL.accent}>
                potencia
              </T>
              <path d="M245,122 V70" stroke={TPAL.warn} strokeWidth={5} />
              <T x={245} y={58} size={17} bold color={TPAL.warn}>
                fuente del motor
              </T>
              <Flecha x1={304} y1={154} x2={368} y2={154} color={TPAL.warn} width={5} head={9} />
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

function OvenScene({ state, onChange }: { state: State; onChange: (o: Oven) => void }) {
  const o: Oven = { gain: state.gain, adc: state.adc, stage: state.stage };
  const tested = state.checked;
  const res = checkOven(o);
  const heats = tested && drives(o);
  const t = useLiveClock(heats, 1);
  const reading = Math.floor(Math.min(TOP, maxTemp(o)) / stepOf(o)) * stepOf(o);
  const volts = Math.min(VREF, TOP * SENS * GAINS[o.gain]);
  const box = (x: number, w: number, text: string, sub: string, bad: boolean) => (
    <g>
      <rect x={x} y={172} width={w} height={34} rx={5} fill={bad ? TPAL.warnSoft : "#ffffff"} stroke={bad ? TPAL.warn : TPAL.steelStroke} strokeWidth={1.6} />
      <T x={x + w / 2} y={186} size={12.5} bold color={bad ? TPAL.warn : TPAL.ink}>
        {text}
      </T>
      <T x={x + w / 2} y={200} size={10.5} color={TPAL.muted}>
        {sub}
      </T>
    </g>
  );
  return (
    <Lienzo label={`Horno con ganancia ${GAINS[o.gain]}, conversor de ${BITS[o.adc].bits} bits y salida por ${STAGES[o.stage].name}`}>
      {() => (
        <>
          <Caption x={12} y={20} text="Secador de filamento" />
          <rect x={30} y={34} width={190} height={104} rx={8} fill={TPAL.steelLight} stroke={TPAL.steelStroke} strokeWidth={2} />
          <rect x={42} y={46} width={166} height={80} rx={5} fill={heats ? "#ffedd5" : "#ffffff"} stroke={TPAL.steelDark} strokeWidth={1.4} />
          <circle cx={125} cy={82} r={27} fill="#60a5fa" stroke={TPAL.ink} strokeWidth={1.6} />
          <circle cx={125} cy={82} r={19} fill="none" stroke="#2563eb" strokeWidth={1.4} />
          <circle cx={125} cy={82} r={9} fill="#ffffff" stroke={TPAL.ink} strokeWidth={1.6} />
          <path d="M152,118 q6,-8 12,0 t12,0 t12,0 t12,0" fill="none" stroke={heats ? "#ea580c" : TPAL.steelStroke} strokeWidth={3} strokeLinecap="round" />
          {heats && [160, 176, 192].map((x, i) => <path key={x} d={`M${x},${q(102 - ((t * 8 + i * 4) % 10))} q3,-5 0,-9 q-3,-5 0,-9`} fill="none" stroke="#ea580c" strokeWidth={1.8} strokeLinecap="round" />)}
          <rect x={56} y={106} width={12} height={16} rx={2} fill="#334155" />
          <path d="M62,122 V156 H40 V172 M176,120 V156 H214 V172" fill="none" stroke={TPAL.ink} strokeWidth={1.8} />
          {box(14, 56, `× ${GAINS[o.gain]}`, `${n(volts)} V`, tested && !reach(o))}
          <Flecha x1={70} y1={189} x2={88} y2={189} />
          {box(88, 62, `${BITS[o.adc].bits} bits`, `${2 ** BITS[o.adc].bits} niveles`, tested && reach(o) && !fine(o))}
          <Flecha x1={150} y1={189} x2={168} y2={189} />
          {box(168, 72, STAGES[o.stage].name, `hasta ${n(STAGES[o.stage].max)} A`, tested && !drives(o))}
          <T x={74} y={236} size={13} bold color={TPAL.muted}>
            {`el horno, a ${TOP} °C`}
          </T>
          <T x={186} y={236} size={13} bold color={TPAL.muted}>
            la placa lee
          </T>
          <Display x={74} y={256} w={82} text={heats ? `${TOP},00 °C` : "frío"} />
          <Display x={186} y={256} w={82} text={heats ? `${reading.toFixed(2).replace(".", ",")} °C` : "--"} tone={!heats ? "neutral" : reach(o) && fine(o) ? "ok" : "warn"} />
          {tested && <Badge x={128} y={298} text={res.ok ? "horno controlado" : !drives(o) ? "se quema la salida" : !reach(o) ? "la lectura se atasca" : !fine(o) ? "escalones muy grandes" : "demasiado caro"} tone={res.ok ? "ok" : "warn"} />}

          <Fila y={20} title="Amplificación" options={GAINS.map((g) => (g === 1 ? "ninguna" : `× ${g}`))} active={o.gain} name="amplificación" onPick={(gain) => onChange({ ...o, gain })} />
          <Fila y={66} title="Conversor" options={BITS.map((b) => `${b.bits} bits; ${b.cost} €`)} active={o.adc} name="conversor" onPick={(adc) => onChange({ ...o, adc })} />
          <Fila w={214} y={112} title="Salida hacia la resistencia" options={STAGES.map((s) => s.name)} active={o.stage} name="salida" onPick={(stage) => onChange({ ...o, stage })} />
          <SpecRow x={256} y={164} w={208} label={`mueve ${HEATER_A} A`} value={!tested ? "sin probar" : drives(o) ? "sí" : `aguanta ${n(STAGES[o.stage].max)} A`} status={mark(tested, drives(o))} />
          <SpecRow x={256} y={192} w={208} label={`mide hasta ${TOP} °C`} value={tested ? `${n(maxTemp(o), 0)} °C` : "sin probar"} status={mark(tested, reach(o))} />
          <SpecRow x={256} y={220} w={208} label="escalón ≤ 0,25 °C" value={tested ? `${n(stepOf(o))} °C` : "sin probar"} status={mark(tested, fine(o))} />
          <SpecRow x={256} y={248} w={208} label={`precio ≤ ${BUDGET} €`} value={`${costOf(o)} €`} status={mark(tested, costOf(o) <= BUDGET)} />
        </>
      )}
    </Lienzo>
  );
}

export default function L28Sensores() {
  const [state, setState] = useNotebookState("tec4-28", INITIAL, validate);
  const result = state.checked ? checkOven(state) : null;
  const pages: NotebookPage[] = [
    { title: "Medir, decidir y actuar", beats: 2, tutor: { say: ["El sensor es la entrada del sistema; el actuador, la salida."] } },
    { title: "Una señal del tamaño justo", beats: 3, tutor: { say: ["Amplificar aprovecha el conversor. Amplificar de más recorta la medida."], doubts: [{ id: "adc", label: "¿Qué hace el conversor?", message: "Cambia la tensión por un número. Con 10 bits divide los 5 V en 1024 niveles." }] } },
    { title: "Una etapa para mover corriente", beats: 2, tutor: { say: ["La placa da la orden; la energía sale de otra fuente."], doubts: [{ id: "rele", label: "¿Transistor o relé?", message: "El transistor es rápido, silencioso y no se desgasta. El relé separa los dos circuitos y también sirve para alterna. Un MOSFET es un tipo de transistor para corrientes grandes." }] } },
    { title: "Controla un horno de secado", done: result?.ok === true, tutor: { say: ["Sigue la señal en orden: sensor, amplificador, conversor y salida."], doubts: [{ id: "pista", label: "Dame una pista", message: "A 80 °C el sensor da 0,8 V. Busca cuántas veces cabe en los 5 V del conversor." }] } },
  ];
  return (
    <Notebook lessonId="tec4-28" title="Sensores y actuadores en un sistema" level="Tecnología; 4.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <TheorySheet
              eyebrow="Explicar; sistema electrónico"
              title="Medir, decidir y actuar"
              beat={beat}
              steps={[
                <p key="a">Un <strong>sensor</strong> convierte una magnitud física en una señal eléctrica. Los hay de luz, de temperatura, de distancia o de contacto.</p>,
                <div key="b">
                  <p>El <strong>control</strong> compara la señal con lo que se quiere conseguir y da una orden. El <strong>actuador</strong> la cumple.</p>
                  <Note tone="blue">Son actuadores un motor, un zumbador, una resistencia que calienta o una electroválvula.</Note>
                </div>,
              ]}
            >
              <ChainScene beat={beat} />
            </TheorySheet>
          );
        if (page === 1)
          return (
            <TheorySheet
              eyebrow="Explicar; adaptar la señal"
              title="Una señal del tamaño justo"
              beat={beat}
              steps={[
                <p key="a">Este sensor da 0,01&nbsp;V por grado. A 80&nbsp;°C son 0,8&nbsp;V y el <strong>conversor</strong> de la placa lee hasta 5. Se desaprovechan casi todos sus niveles.</p>,
                <div key="b">
                  <p>Un amplificador por 5 la lleva a 4&nbsp;V. Con 10 bits, cada nivel vale:</p>
                  <Formula tex={String.raw`\dfrac{5}{1024 \cdot 5 \cdot 0{,}01} \approx 0{,}1\ ^\circ\text{C}`} />
                </div>,
                <p key="c">Por 10 saldrían 8&nbsp;V. El conversor se queda en su tope y todo lo que pase de 50&nbsp;°C se lee igual.</p>,
              ]}
            >
              <GainScene beat={beat} />
            </TheorySheet>
          );
        if (page === 2)
          return (
            <TheorySheet
              eyebrow="Explicar; salida"
              title="Una etapa para mover corriente"
              beat={beat}
              steps={[
                <p key="a">La patilla de una placa da unos 20&nbsp;mA. Un motor pequeño pide cientos. Si se conecta directamente, la placa se estropea.</p>,
                <p key="b">La <strong>etapa de potencia</strong>, un transistor o un relé, recibe la orden de la placa y deja pasar la corriente de otra fuente. Tiene que aguantar la que pide el actuador.</p>,
              ]}
            >
              <StageScene beat={beat} />
            </TheorySheet>
          );
        return (
          <ChallengeSheet
            eyebrow="un sistema completo"
            title="Controla un horno de secado"
            lead={<>El horno debe medir hasta {TOP}&nbsp;°C en escalones de 0,25&nbsp;°C o menos y manejar una resistencia de {HEATER_A}&nbsp;A. Hay {BUDGET}&nbsp;€.</>}
            hint="El sensor da 0,01 V por grado y el conversor lee de 0 a 5 V. El amplificador cuesta 1 €; el transistor, 1; el MOSFET, 2, y el relé, 4."
            action="Encender el horno"
            onCheck={() => setState((s) => ({ ...s, checked: true }))}
            result={result}
          >
            <OvenScene state={state} onChange={(o) => setState({ ...o, checked: false })} />
          </ChallengeSheet>
        );
      }}
    </Notebook>
  );
}
