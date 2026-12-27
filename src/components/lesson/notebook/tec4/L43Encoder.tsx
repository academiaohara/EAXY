"use client";

import { Notebook, type NotebookPage } from "../notebook";
import { Formula } from "../primitives";
import { useNotebookState } from "../state";
import { Badge, TPAL, q, useLiveClock } from "../tec1/dibujo-tec";
import { Flecha } from "../tec3/electronica";
import { ChallengeSheet, Lienzo, T, TheorySheet, index } from "../tec3/hoja";
import { Caption, SpecRow, n } from "../tec3/piezas";
import { Caja, Grafica, clamp, thin } from "./control";
import { Fila, mark } from "./fila";

/** Tecnología 4.º ESO · 06 Automatización y robótica · 6. Control de motores: velocidad, par y encoder. */

export const GEARS = [10, 20, 50] as const;
/** Pulsos por vuelta del motor. */
export const PULSES = [2, 20, 100] as const;
/** Cada cuánto cuenta y corrige el controlador, en ms. */
export const EVERY = [10, 100, 1000] as const;
export const TARGET = 1.2;
/** Margen de velocidad admitido desde los 4 s, en m/s. */
export const MARGIN = 0.2;
export const MAX_STEP = 0.05;
export type Chair = { gear: number; pulses: number; every: number };

const WHEEL = 0.15;
const MASS = 100;
const STALL = 1.8;
const FREE = 314;
export const SECONDS = 16;
export const RAMP: readonly [number, number] = [6, 12];
/** Escalón más pequeño de velocidad que distingue la cuenta de pulsos, en m/s. */
export const stepOf = (c: Chair) => (2 * Math.PI * WHEEL) / (GEARS[c.gear] * PULSES[c.pulses] * (EVERY[c.every] / 1000));
/** Fuerza que frena la silla: rodadura y, en la rampa, el peso. */
const load = (t: number) => (t >= RAMP[0] && t < RAMP[1] ? 98 : 20);

/** Silla de 100 kg; el motor pierde par al girar deprisa y un regulador PI corrige con los pulsos enteros de cada intervalo. */
export function drive(c: Chair) {
  const dt = 0.01;
  const gear = GEARS[c.gear];
  const per = EVERY[c.every] / 1000;
  const path = [0];
  let v = 0;
  let u = 0;
  let sum = 0;
  let travel = 0;
  let last = 0;
  const every = Math.max(1, Math.round(per / dt));
  for (let k = 1; k <= SECONDS / dt; k += 1) {
    const torque = STALL * (u - (v * gear) / WHEEL / FREE);
    const push = (0.85 * torque * gear) / WHEEL;
    v = Math.max(0, v + ((push - load(k * dt)) / MASS) * dt);
    travel += v * dt;
    path.push(v);
    if (k % every === 0) {
      const count = Math.floor((travel * gear * PULSES[c.pulses]) / (2 * Math.PI * WHEEL));
      const seen = (count - last) * stepOf(c);
      last = count;
      const e = TARGET - seen;
      const raw = 1.5 * e + 2 * (sum + e * per);
      if (raw >= 0 && raw <= 1) sum += e * per;
      u = clamp(raw, 0, 1);
    }
  }
  const late = path.slice(400);
  const end = path.slice(1000, 1200);
  return { path, min: Math.min(...late), max: Math.max(...late), uphill: end.reduce((a, b) => a + b, 0) / end.length };
}
const strong = (c: Chair) => drive(c).uphill >= TARGET - MARGIN;
const steady = (c: Chair) => {
  const r = drive(c);
  return r.min >= TARGET - MARGIN && r.max <= TARGET + MARGIN;
};
const fine = (c: Chair) => stepOf(c) <= MAX_STEP;

export function checkChair(c: Chair) {
  const r = drive(c);
  if (GEARS[c.gear] === 10) return { ok: false, message: `En la cuesta baja a ${n(r.uphill)} m/s con el motor a tope: falta par. Una reducción mayor multiplica la fuerza.` };
  if (GEARS[c.gear] === 50) return { ok: false, message: `Tiene fuerza de sobra, pero la rueda gira 50 veces más despacio que el motor y no pasa de ${n(r.max)} m/s.` };
  if (!fine(c)) return { ok: false, message: `Entre un pulso y el siguiente hay un salto de ${n(stepOf(c))} m/s: el controlador no distingue cambios menores. Hacen falta más pulsos o contar durante más tiempo.` };
  if (!steady(c)) return { ok: false, message: `Mide muy fino, pero corrige una vez cada ${EVERY[c.every] / 1000} s. Llega tarde a la cuesta y la velocidad va de ${n(r.min)} a ${n(r.max)} m/s.` };
  return { ok: true, message: `Mantiene entre ${n(r.min)} y ${n(r.max)} m/s, también en la cuesta. El encoder nota que se frena y el controlador da más potencia.` };
}

type State = Chair & { checked: boolean };
const INITIAL: State = { gear: 0, pulses: 0, every: 1, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { gear: index(s.gear, 3, 0), pulses: index(s.pulses, 3, 0), every: index(s.every, 3, 1), checked: s.checked === true };
};

function PwmScene({ beat }: { beat: number }) {
  const t = useLiveClock(true, 1);
  const duty = beat >= 1 ? 0.75 : 0.25;
  const a = q((t * duty * 540) % 360);
  return (
    <Lienzo label={beat === 0 ? "Con el 25 por ciento de PWM, 3 voltios de media" : "Con el 75 por ciento de PWM, 9 voltios de media"}>
      {() => (
        <>
          <path d={[0, 1, 2, 3].map((k) => `${k ? "L" : "M"}${60 + k * 60},200 V80 H${q(60 + (k + duty) * 60)} V200`).join(" ") + " H300"} fill="none" stroke={TPAL.blueprint} strokeWidth={3} strokeLinejoin="round" />
          <path d={`M60,${200 - 120 * duty} H300`} stroke={TPAL.warn} strokeWidth={2.4} strokeDasharray="7 5" />
          <T x={52} y={86} size={16} bold anchor="end" color={TPAL.blueprint}>
            12 V
          </T>
          <T x={52} y={q(206 - 120 * duty)} size={16} bold anchor="end" color={TPAL.warn}>
            {`${12 * duty} V`}
          </T>
          <T x={180} y={240} size={18} bold color={TPAL.blueprint}>
            {`encendido el ${duty * 100} %`}
          </T>
          <circle cx={395} cy={140} r={46} fill={TPAL.steelLight} stroke={TPAL.steelStroke} strokeWidth={2.4} />
          <g transform={`rotate(${a} 395 140)`}>
            <path d="M395,140 V104" stroke={TPAL.warn} strokeWidth={6} strokeLinecap="round" />
          </g>
          <circle cx={395} cy={140} r={8} fill={TPAL.ink} />
          <T x={395} y={216} size={18} bold color={TPAL.muted}>
            {beat >= 1 ? "deprisa" : "despacio"}
          </T>
        </>
      )}
    </Lienzo>
  );
}

function EncoderScene({ beat }: { beat: number }) {
  const t = useLiveClock(true, 1);
  const a = (t * 40) % 360;
  return (
    <Lienzo label={beat === 0 ? "Un disco con 20 ranuras gira delante de un sensor" : "Cuenta 50 pulsos en una décima de segundo"}>
      {() => (
        <>
          <g transform={`rotate(${q(a)} 140 150)`}>
            <circle cx={140} cy={150} r={78} fill={TPAL.steelMid} stroke={TPAL.steelStroke} strokeWidth={2.2} />
            {Array.from({ length: 20 }, (_, k) => (
              <rect key={k} x={136} y={78} width={8} height={20} rx={1.5} fill="#ffffff" stroke={TPAL.steelStroke} strokeWidth={1} transform={`rotate(${k * 18} 140 150)`} />
            ))}
          </g>
          <circle cx={140} cy={150} r={9} fill={TPAL.ink} />
          <rect x={128} y={44} width={24} height={20} rx={3} fill="#1e293b" />
          <path d="M140,64 V88" stroke="#ef4444" strokeWidth={2.4} />
          <T x={164} y={52} size={16} bold anchor="start" color={TPAL.warn}>
            sensor
          </T>
          <T x={140} y={264} size={17} bold color={TPAL.muted}>
            20 pulsos por vuelta
          </T>
          {beat >= 1 && (
            <g>
              <path d={Array.from({ length: 6 }, (_, k) => `${k ? "L" : "M"}${260 + k * 32},170 V120 H${276 + k * 32} V170`).join(" ") + " H452"} fill="none" stroke={TPAL.blueprint} strokeWidth={2.8} strokeLinejoin="round" />
              <T x={356} y={206} size={18} bold color={TPAL.blueprint}>
                50 pulsos en 0,1 s
              </T>
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

function CloseScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "El encoder cierra el lazo de velocidad" : "La reductora baja la velocidad y sube el par"}>
      {() => (
        <>
          <Caja x={76} y={100} w={108} size={17} text="controlador" color={TPAL.accent} fill={TPAL.accentSoft} />
          <Flecha x1={132} y1={100} x2={182} y2={100} width={2.2} head={7} />
          <T x={157} y={86} size={14} bold color={TPAL.muted}>
            PWM
          </T>
          <Caja x={222} y={100} w={76} size={17} text="motor" color={TPAL.warn} fill={TPAL.warnSoft} />
          {beat >= 1 && (
            <g>
              <Flecha x1={262} y1={100} x2={288} y2={100} width={2.2} head={7} />
              <Caja x={332} y={100} w={86} size={17} text="reductora" color={TPAL.copperDark} fill={TPAL.copperLight} />
              <Flecha x1={377} y1={100} x2={400} y2={100} width={2.2} head={7} />
              <T x={332} y={64} size={16} bold color={TPAL.copperDark}>
                divide entre 20
              </T>
              <T x={332} y={150} size={16} bold color={TPAL.copperDark}>
                más par
              </T>
            </g>
          )}
          {beat === 0 && <Flecha x1={262} y1={100} x2={400} y2={100} width={2.2} head={7} />}
          <circle cx={434} cy={100} r={31} fill={TPAL.ink} />
          <circle cx={434} cy={100} r={18} fill={TPAL.steelMid} />
          <path d="M222,122 V178 M180,200 H76 V144" fill="none" stroke={TPAL.ok} strokeWidth={2.4} />
          <Flecha x1={76} y1={156} x2={76} y2={126} color={TPAL.ok} width={2.4} head={7} />
          <Caja x={222} y={200} w={84} size={17} text="encoder" color={TPAL.ok} fill={TPAL.okSoft} />
          <T x={90} y={222} size={16} bold anchor="start" color={TPAL.ok}>
            pulsos
          </T>
        </>
      )}
    </Lienzo>
  );
}

function ChairScene({ state, onChange }: { state: State; onChange: (c: Chair) => void }) {
  const c: Chair = { gear: state.gear, pulses: state.pulses, every: state.every };
  const tested = state.checked;
  const res = checkChair(c);
  const r = drive(c);
  const t = useLiveClock(tested, 2);
  const time = t > 0 ? t % (SECONDS + 1) : SECONDS;
  // Perfil dibujado: llano, cuesta y llano. La silla avanza con el tiempo del ensayo.
  const ground = (x: number) => 118 - clamp((x - 96) / 84, 0, 1) * 34;
  const x = tested ? 28 + Math.min(1, time / SECONDS) * 194 : 28;
  const tilt = x > 96 && x < 180 ? -22 : 0;
  return (
    <Lienzo label={`Silla de ruedas con reductora de ${GEARS[c.gear]}, ${PULSES[c.pulses]} pulsos por vuelta y una lectura cada ${EVERY[c.every]} milisegundos`}>
      {(id) => (
        <>
          <Caption x={12} y={20} text="Silla de ruedas eléctrica" />
          <path d="M14,118 H96 L180,84 H236 V130 H14 Z" fill={TPAL.stoneMid} stroke={TPAL.stoneStroke} strokeWidth={1.8} strokeLinejoin="round" />
          <g transform={`translate(${q(x)} ${q(ground(x))}) rotate(${tilt})`}>
            <path d="M-10,-40 V-18 H12 V-8 H18" fill="none" stroke={TPAL.blueprint} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />
            <path d="M-10,-28 H8" stroke={TPAL.ink} strokeWidth={2.4} strokeLinecap="round" />
            <circle cx={-4} cy={-11} r={10} fill="#ffffff" stroke={TPAL.ink} strokeWidth={3} />
            <circle cx={15} cy={-4} r={4} fill={TPAL.ink} />
          </g>
          <Grafica id={`${id}-v`} x={42} y={150} w={194} h={104} min={0} max={2} target={TARGET} band={[TARGET - MARGIN, TARGET + MARGIN]} series={tested ? [{ pts: thin(r.path, 400), color: res.ok ? TPAL.ok : TPAL.warn, width: 2.2 }] : []}>
            <path d={`M${q(42 + (194 * RAMP[0]) / SECONDS)},150 V254 M${q(42 + (194 * RAMP[1]) / SECONDS)},150 V254`} stroke={TPAL.muted} strokeWidth={1.4} strokeDasharray="4 4" />
          </Grafica>
          <T x={36} y={196} size={12} bold anchor="end" color={TPAL.accent}>
            1,2
          </T>
          <T x={36} y={252} size={12} bold anchor="end" color={TPAL.muted}>
            0
          </T>
          <T x={139} y={270} size={12} color={TPAL.muted}>
            m/s en 16 s; entre trazos, la cuesta
          </T>
          {tested && <Badge x={139} y={295} text={res.ok ? "velocidad constante" : !strong(c) ? (c.gear === 0 ? "no puede subir" : "va muy lenta") : fine(c) ? "corrige tarde" : "mide a saltos"} tone={res.ok ? "ok" : "warn"} />}

          <Fila y={20} title="Reductora; divide entre" options={GEARS.map(String)} active={c.gear} name="reductora" onPick={(gear) => onChange({ ...c, gear })} />
          <Fila y={70} title="Encoder; pulsos por vuelta" options={PULSES.map(String)} active={c.pulses} name="encoder" onPick={(pulses) => onChange({ ...c, pulses })} />
          <Fila y={120} title="Cuenta y corrige cada" options={EVERY.map((v) => `${v} ms`)} active={c.every} name="intervalo" onPick={(every) => onChange({ ...c, every })} />
          <SpecRow x={256} y={176} w={208} label="cuesta ≥ 1 m/s" value={tested ? `${n(r.uphill)} m/s` : "sin probar"} status={mark(tested, strong(c))} />
          <SpecRow x={256} y={204} w={208} label="salto ≤ 0,05 m/s" value={!tested ? "sin probar" : stepOf(c) < 0.001 ? "< 0,001" : n(stepOf(c), 3)} status={mark(tested, fine(c))} />
          <SpecRow x={256} y={232} w={208} label="de 1 a 1,4 m/s" value={!tested ? "sin probar" : steady(c) ? "siempre" : "se sale"} status={mark(tested, steady(c))} />
        </>
      )}
    </Lienzo>
  );
}

export default function L43Encoder() {
  const [state, setState] = useNotebookState("tec4-43", INITIAL, validate);
  const result = state.checked ? checkChair(state) : null;
  const pages: NotebookPage[] = [
    { title: "La velocidad se regula con pulsos", beats: 2, tutor: { say: ["El motor no nota los cortes: son demasiado rápidos y él tiene inercia."], doubts: [{ id: "tipos", label: "¿Todos los motores van así?", message: "No. Un servo recibe un ángulo y un motor paso a paso avanza en pasos fijos. En ruedas se usa casi siempre un motor de continua con reductora." }] } },
    { title: "Contar pulsos para medir", beats: 2, tutor: { say: ["Con más ranuras o contando más tiempo, la medida es más fina."] } },
    { title: "Mantener la velocidad", beats: 2, tutor: { say: ["Sin encoder, el robot no sabría que se ha frenado."], doubts: [{ id: "lineal", label: "¿Y la velocidad del vehículo?", message: "Cada vuelta de rueda avanza su perímetro. Una rueda de 0,3 m de diámetro avanza unos 0,94 m por vuelta." }] } },
    { title: "Sube una cuesta sin frenar", done: result?.ok === true, tutor: { say: ["Resuelve primero la fuerza y después la medida."], doubts: [{ id: "pista", label: "Dame una pista", message: "Contar durante mucho tiempo da una medida fina, pero llega tarde. Un encoder con más pulsos permite contar menos tiempo." }] } },
  ];
  return (
    <Notebook lessonId="tec4-43" title="Motores con encoder" level="Tecnología; 4.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <TheorySheet
              eyebrow="Explicar; PWM"
              title="La velocidad se regula con pulsos"
              beat={beat}
              steps={[
                <div key="a">
                  <p>El <strong>PWM</strong> enciende y apaga el motor muy deprisa. Lo que cuenta es la tensión media:</p>
                  <Formula tex={String.raw`12 \cdot 0{,}25 = 3\ \text{V}`} />
                </div>,
                <div key="b">
                  <p>Si está encendido el 75&nbsp;% del tiempo, la media sube y el motor gira más deprisa:</p>
                  <Formula tex={String.raw`12 \cdot 0{,}75 = 9\ \text{V}`} />
                </div>,
              ]}
            >
              <PwmScene beat={beat} />
            </TheorySheet>
          );
        if (page === 1)
          return (
            <TheorySheet
              eyebrow="Explicar; encoder"
              title="Contar pulsos para medir"
              beat={beat}
              steps={[
                <p key="a">Un <strong>encoder</strong> da un pulso cada vez que pasa una ranura. Contándolos se sabe cuánto ha girado el eje.</p>,
                <div key="b">
                  <p>Son 50 pulsos en 0,1&nbsp;s, con 20 por vuelta:</p>
                  <Formula tex={String.raw`\dfrac{50}{20} = 2{,}5\ \text{vueltas}`} />
                  <p>En un minuto caben 600 intervalos de 0,1&nbsp;s:</p>
                  <Formula tex={String.raw`2{,}5 \cdot 600 = 1500\ \text{rpm}`} />
                </div>,
              ]}
            >
              <EncoderScene beat={beat} />
            </TheorySheet>
          );
        if (page === 2)
          return (
            <TheorySheet
              eyebrow="Explicar; lazo de velocidad"
              title="Mantener la velocidad"
              beat={beat}
              steps={[
                <p key="a">En una cuesta, el motor se frena. El encoder lo nota y el controlador sube el PWM hasta recuperar la velocidad.</p>,
                <p key="b">Si falta <strong>par</strong>, el controlador no puede hacer nada. Una <strong>reductora</strong> multiplica el par, pero divide la velocidad.</p>,
              ]}
            >
              <CloseScene beat={beat} />
            </TheorySheet>
          );
        return (
          <ChallengeSheet
            eyebrow="una silla de ruedas eléctrica"
            title="Sube una cuesta sin frenar"
            lead={<>La silla debe ir a {n(TARGET, 1)}&nbsp;m/s, con {n(MARGIN)} de margen, también al subir la cuesta y al terminarla.</>}
            hint="Elige la reductora, el encoder y cada cuánto se corrige. El arranque no cuenta: se mide desde los 4 s."
            action="Probar el recorrido"
            onCheck={() => setState((s) => ({ ...s, checked: true }))}
            result={result}
          >
            <ChairScene state={state} onChange={(v) => setState({ ...v, checked: false })} />
          </ChallengeSheet>
        );
      }}
    </Notebook>
  );
}
