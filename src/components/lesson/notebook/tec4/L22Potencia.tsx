"use client";

import { Notebook, type NotebookPage } from "../notebook";
import { Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { CurrentFlow, TechBattery } from "../tec1/circuitos";
import { Badge, TPAL, q, useLiveClock } from "../tec1/dibujo-tec";
import { ChallengeSheet, Lienzo, T, TheorySheet, index } from "../tec3/hoja";
import { Caption, SpecRow, n } from "../tec3/piezas";
import { Fila, mark } from "./fila";

/** Tecnología 4.º ESO · 04 Electricidad y electrónica · 2. Potencia y energía eléctricas. */

export const VOLTS = [12, 24, 48] as const;
export const HEATERS = [0.5, 1, 2, 4, 8] as const;
export const CABLES = [
  { mm2: 1.5, max: 15 },
  { mm2: 4, max: 30 },
  { mm2: 10, max: 60 },
] as const;
/** Longitud total de cable (ida y vuelta), en m, y resistividad del cobre, en Ω·mm²/m. */
export const LENGTH = 4;
export const RHO = 0.0175;
/** Energía para calentar 1 litro de 20 a 80 °C, en julios. */
export const HEAT = 4180 * 60;
export const MAX_W = 400;
export const MAX_MIN = 15;
export type Kettle = { volt: number; res: number; cable: number };
export const cableOhm = (k: Kettle) => (RHO * LENGTH) / CABLES[k.cable].mm2;
export const ampsOf = (k: Kettle) => VOLTS[k.volt] / (HEATERS[k.res] + cableOhm(k));
export const usefulOf = (k: Kettle) => ampsOf(k) ** 2 * HEATERS[k.res];
export const totalOf = (k: Kettle) => ampsOf(k) * VOLTS[k.volt];
export const minutesOf = (k: Kettle) => HEAT / usefulOf(k) / 60;
const battery = (k: Kettle) => totalOf(k) <= MAX_W;
const cool = (k: Kettle) => ampsOf(k) <= CABLES[k.cable].max;
const quick = (k: Kettle) => minutesOf(k) <= MAX_MIN;

export function checkKettle(k: Kettle) {
  if (!battery(k)) return { ok: false, message: `La resistencia pide ${n(totalOf(k), 0)} W y la batería da ${MAX_W} como máximo: salta su protección. Con más ohmios, pasa menos corriente.` };
  if (!cool(k)) return { ok: false, message: `Pasan ${n(ampsOf(k), 1)} A por un cable que admite ${CABLES[k.cable].max}: se recalienta. Usa un cable más grueso, o más tensión para la misma potencia.` };
  if (!quick(k)) return { ok: false, message: `Llegan ${n(usefulOf(k), 0)} W al agua y tarda ${n(minutesOf(k), 0)} minutos. Hacen falta unos 280 W.` };
  return { ok: true, message: `Con ${n(ampsOf(k), 1)} A llegan ${n(usefulOf(k), 0)} W al agua. Está lista en ${n(minutesOf(k), 1)} minutos y el cable no se calienta.` };
}

type State = Kettle & { checked: boolean };
const INITIAL: State = { volt: 0, res: 2, cable: 0, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { volt: index(s.volt, 3, 0), res: index(s.res, 5, 2), cable: index(s.cable, 3, 0), checked: s.checked === true };
};

/** Hervidor con agua; `heat` va de 0 a 1. */
function Pot({ x, y, heat, k = 1, phase = 0 }: { x: number; y: number; heat: number; k?: number; phase?: number }) {
  return (
    <g pointerEvents="none" transform={`translate(${q(x)} ${q(y)}) scale(${k})`}>
      <path d="M-30,-34 H30 L36,40 H-36 Z" fill="#ffffff" stroke={TPAL.steelStroke} strokeWidth={2} strokeLinejoin="round" />
      <path d="M-31.5,-14 H31.5 L35,38 H-35 Z" fill={TPAL.waterSoft} />
      <path d="M-31.5,-14 H31.5 L35,38 H-35 Z" fill="#f97316" fillOpacity={q(0.45 * heat)} />
      <path d="M-30,-34 L-42,-24 L-31,-18" fill="#ffffff" stroke={TPAL.steelStroke} strokeWidth={2} strokeLinejoin="round" />
      <path d="M31,-24 Q58,-24 54,6 Q51,24 35,24" fill="none" stroke={TPAL.steelStroke} strokeWidth={5} strokeLinecap="round" />
      <path d="M-22,28 q5.5,-9 11,0 t11,0 t11,0 t11,0" fill="none" stroke={heat > 0.1 ? "#ea580c" : TPAL.steelStroke} strokeWidth={3.4} strokeLinecap="round" />
      {heat > 0.6 && [-14, 2, 16].map((dx, i) => <circle key={dx} cx={dx} cy={q(18 - ((phase * 16 + i * 9) % 28))} r={2.6} fill="#ffffff" stroke={TPAL.water} strokeWidth={1} />)}
    </g>
  );
}

function PowerScene({ beat }: { beat: number }) {
  const t = useLiveClock(true, 1);
  return (
    <Lienzo label="Un hervidor de 230 voltios y 5 amperios transforma 1150 julios cada segundo">
      {() => (
        <>
          <CurrentFlow points={[[70, 120], [70, 70], [240, 70], [240, 102]]} active phase={t} />
          <CurrentFlow points={[[240, 178], [240, 226], [70, 226], [70, 176]]} active phase={t} />
          <circle cx={70} cy={148} r={28} fill="#ffffff" stroke={TPAL.ink} strokeWidth={2} />
          <path d="M54,148 q8,-16 16,0 t16,0" fill="none" stroke={TPAL.ink} strokeWidth={2.4} />
          <T x={70} y={252} size={18} bold color={TPAL.blueprint}>
            230 V
          </T>
          <T x={155} y={56} size={18} bold color={TPAL.blueprint}>
            5 A
          </T>
          <Pot x={240} y={138} heat={0.7} phase={t} />
          {beat >= 1 && (
            <g>
              <path d="M306,140 H352 l-7,-7 M352,140 l-7,7" fill="none" stroke={TPAL.warn} strokeWidth={3} strokeLinecap="round" />
              <T x={408} y={134} size={24} bold color={TPAL.warn}>
                1150 W
              </T>
              <T x={408} y={170} size={16} color={TPAL.muted}>
                1150 J cada segundo
              </T>
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

function EnergyScene({ beat }: { beat: number }) {
  const rows = [
    { name: "hervidor", w: 1150, h: "6 min", min: 6, kwh: "0,115 kWh", color: TPAL.warn, soft: TPAL.warnSoft },
    { name: "rúter", w: 10, h: "24 h", min: 1440, kwh: "0,24 kWh", color: TPAL.blueprint, soft: TPAL.blueprintSoft },
  ];
  return (
    <Lienzo label={beat === 0 ? "El hervidor tiene mucha más potencia que el rúter" : "En un día, el rúter gasta más energía que el hervidor"}>
      {() => (
        <>
          {rows.map((r, i) => {
            const y = 56 + i * 124;
            return (
              <g key={r.name}>
                <T x={26} y={y} size={19} bold anchor="start" color={r.color}>
                  {`${r.name}; ${n(r.w, 0)} W`}
                </T>
                <rect x={26} y={y + 12} width={q(Math.max(4, r.w * 0.16))} height={18} rx={2} fill={r.color} />
                {beat >= 1 && (
                  <g>
                    <T x={250} y={y + 27} size={17} bold anchor="start">
                      {r.h}
                    </T>
                    <rect x={26} y={y + 42} width={q(r.min === 6 ? 0.115 * 1100 : 0.24 * 1100)} height={26} rx={3} fill={r.soft} stroke={r.color} strokeWidth={2} />
                    <T x={r.min === 6 ? 166 : 304} y={y + 61} size={17} bold anchor="start" color={r.color}>
                      {r.kwh}
                    </T>
                  </g>
                )}
              </g>
            );
          })}
          {beat >= 1 && (
            <T x={240} y={290} size={16} color={TPAL.muted}>
              barra llena: potencia; barra clara: energía de un día
            </T>
          )}
        </>
      )}
    </Lienzo>
  );
}

function JouleScene({ beat }: { beat: number }) {
  const t = useLiveClock(true, 1);
  const line = (y: number, v: string, a: string, lost: string, hot: boolean) => (
    <g>
      <CurrentFlow points={[[96, y], [360, y]]} active phase={t} speed={hot ? 60 : 30} color={hot ? TPAL.warn : TPAL.blueprintDark} width={3} />
      {hot && [150, 210, 290].map((x) => <path key={x} d={`M${x},${y - 12} q5,-7 0,-14 q-5,-7 0,-14`} fill="none" stroke={TPAL.warn} strokeWidth={2.2} strokeLinecap="round" />)}
      <T x={56} y={y + 6} size={20} bold color={TPAL.blueprint}>
        {v}
      </T>
      <T x={418} y={y + 6} size={19} bold>
        240 W
      </T>
      <T x={228} y={y + 28} size={17} bold color={hot ? TPAL.warn : TPAL.ok}>
        {`${a}; pierde ${lost}`}
      </T>
    </g>
  );
  return (
    <Lienzo label={beat === 0 ? "A 12 voltios pasan 20 amperios y el cable pierde 20 vatios" : "A 24 voltios pasa la mitad de corriente y se pierde la cuarta parte"}>
      {() => (
        <>
          <T x={228} y={40} size={17} bold color={TPAL.muted}>
            el mismo cable, de 0,05 Ω
          </T>
          {line(116, "12 V", "20 A", "20 W", true)}
          {beat >= 1 && line(226, "24 V", "10 A", "5 W", false)}
        </>
      )}
    </Lienzo>
  );
}

function KettleScene({ state, onChange }: { state: State; onChange: (k: Kettle) => void }) {
  const k: Kettle = { volt: state.volt, res: state.res, cable: state.cable };
  const tested = state.checked;
  const res = checkKettle(k);
  const runs = tested && battery(k);
  const t = useLiveClock(runs, 1);
  const hot = runs && !cool(k);
  const wire = 1.8 + k.cable * 1.5;
  return (
    <Lienzo label={`Batería de ${VOLTS[k.volt]} voltios, resistencia de ${n(HEATERS[k.res])} ohmios y cable de ${n(CABLES[k.cable].mm2)} milímetros cuadrados`}>
      {() => (
        <>
          <Caption x={12} y={20} text="Un litro de 20 a 80 °C" />
          <CurrentFlow points={[[50, 134], [50, 60], [170, 60], [170, 112]]} active={runs} phase={t} width={wire} color={hot ? TPAL.warn : TPAL.blueprintDark} />
          <CurrentFlow points={[[170, 176], [170, 216], [50, 216], [50, 146]]} active={runs} phase={t} width={wire} color={hot ? TPAL.warn : TPAL.blueprintDark} />
          {hot && [90, 116, 142].map((x) => <path key={x} d={`M${x},52 q4,-6 0,-11 q-4,-6 0,-11`} fill="none" stroke={TPAL.warn} strokeWidth={2} strokeLinecap="round" />)}
          <TechBattery x={50} y={140} />
          <T x={98} y={172} size={15} bold color={TPAL.blueprint}>
            {`${VOLTS[k.volt]} V`}
          </T>
          <Pot x={170} y={142} heat={runs ? Math.min(1, usefulOf(k) / 280) : 0} phase={t} />
          <T x={176} y={206} size={14} bold anchor="start">
            {`${n(HEATERS[k.res])} Ω`}
          </T>
          {runs && (
            <T x={110} y={240} size={15} bold color={cool(k) ? TPAL.blueprint : TPAL.warn}>
              {`${n(ampsOf(k), 1)} A`}
            </T>
          )}
          {tested && <Badge x={118} y={276} text={res.ok ? "agua lista" : !battery(k) ? "salta la protección" : !cool(k) ? "el cable se recalienta" : "calienta muy despacio"} tone={res.ok ? "ok" : "warn"} />}

          <Fila y={20} title="Tensión de la batería" options={VOLTS.map((v) => `${v} V`)} active={k.volt} name="batería" onPick={(volt) => onChange({ ...k, volt })} />
          <Fila y={66} title="Resistencia del hervidor" options={HEATERS.map((v) => `${n(v)} Ω`)} active={k.res} name="resistencia" onPick={(r) => onChange({ ...k, res: r })} />
          <Fila y={112} title="Sección del cable" options={CABLES.map((c) => `${n(c.mm2)} mm²`)} active={k.cable} name="cable" onPick={(cable) => onChange({ ...k, cable })} />
          <SpecRow x={256} y={170} w={208} label={`batería ≤ ${MAX_W} W`} value={tested ? `${n(totalOf(k), 0)} W` : "sin probar"} status={mark(tested, battery(k))} />
          <SpecRow x={256} y={198} w={208} label={`cable ≤ ${CABLES[k.cable].max} A`} value={!tested ? "sin probar" : runs ? `${n(ampsOf(k), 1)} A` : "cortado"} status={!tested || !runs ? "pending" : mark(true, cool(k))} />
          <SpecRow x={256} y={226} w={208} label={`lista en ≤ ${MAX_MIN} min`} value={!tested ? "sin probar" : runs ? `${n(minutesOf(k), 1)} min` : "no calienta"} status={mark(tested, runs && quick(k))} />
        </>
      )}
    </Lienzo>
  );
}

export default function L22Potencia() {
  const [state, setState] = useNotebookState("tec4-22", INITIAL, validate);
  const result = state.checked ? checkKettle(state) : null;
  const pages: NotebookPage[] = [
    { title: "Energía cada segundo", beats: 2, tutor: { say: ["Un vatio es un julio cada segundo."] } },
    { title: "Lo que marca el contador", beats: 2, tutor: { say: ["En la factura cuenta la potencia, pero también las horas."], doubts: [{ id: "kwh", label: "¿Qué es un kWh?", message: "La energía que gasta un aparato de 1000 W en una hora: 3,6 millones de julios." }] } },
    { title: "El calor de los cables", beats: 2, tutor: { say: ["La corriente está al cuadrado: con el doble de amperios, cuatro veces más calor."], doubts: [{ id: "red", label: "¿Por eso hay alta tensión?", message: "Sí. Las líneas transportan mucha potencia con poca corriente y así pierden menos energía." }] } },
    { title: "Calienta agua con una batería", done: result?.ok === true, tutor: { say: ["Calcula primero qué resistencia da unos 280 W a cada tensión."], doubts: [{ id: "pista", label: "Dame una pista", message: "P = V²/R. A 24 V, para 288 W hacen falta 2 Ω. Después comprueba los amperios del cable." }] } },
  ];
  return (
    <Notebook lessonId="tec4-22" title="Potencia y energía eléctricas" level="Tecnología; 4.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <TheorySheet
              eyebrow="Explicar; potencia"
              title="Energía cada segundo"
              beat={beat}
              steps={[
                <p key="a">Este hervidor funciona a 230&nbsp;V y por él pasan 5&nbsp;A.</p>,
                <div key="b">
                  <p>Su <strong>potencia</strong> es la energía que transforma en cada segundo:</p>
                  <Formula tex={String.raw`P = V \cdot I = 230 \cdot 5 = 1150\ \text{W}`} />
                  <p>Con la ley de Ohm se escribe de otras dos formas:</p>
                  <Formula tex={String.raw`P = I^2 \cdot R = \dfrac{V^2}{R}`} />
                </div>,
              ]}
            >
              <PowerScene beat={beat} />
            </TheorySheet>
          );
        if (page === 1)
          return (
            <TheorySheet
              eyebrow="Explicar; energía"
              title="Lo que marca el contador"
              beat={beat}
              steps={[
                <p key="a">El hervidor tiene 115 veces más potencia que el rúter.</p>,
                <div key="b">
                  <p>Pero el hervidor funciona 6 minutos y el rúter, todo el día. La <strong>energía</strong> es potencia por tiempo:</p>
                  <Formula tex={String.raw`1{,}15\ \text{kW} \cdot 0{,}1\ \text{h} = 0{,}115\ \text{kWh}`} />
                  <Formula tex={String.raw`0{,}01\ \text{kW} \cdot 24\ \text{h} = 0{,}24\ \text{kWh}`} />
                  <p>El rúter gasta más del doble.</p>
                </div>,
              ]}
            >
              <EnergyScene beat={beat} />
            </TheorySheet>
          );
        if (page === 2)
          return (
            <TheorySheet
              eyebrow="Explicar; efecto Joule"
              title="El calor de los cables"
              beat={beat}
              steps={[
                <div key="a">
                  <p>Todo cable se calienta al pasar corriente. Es el <strong>efecto Joule</strong>. Para 240&nbsp;W a 12&nbsp;V hacen falta 20&nbsp;A:</p>
                  <Formula tex={String.raw`P = I^2 \cdot R = 20^2 \cdot 0{,}05 = 20\ \text{W}`} />
                </div>,
                <div key="b">
                  <p>A 24&nbsp;V bastan 10&nbsp;A y se pierde la cuarta parte:</p>
                  <Formula tex={String.raw`10^2 \cdot 0{,}05 = 5\ \text{W}`} />
                  <Note tone="blue">Cada sección de cable admite una corriente máxima.</Note>
                </div>,
              ]}
            >
              <JouleScene beat={beat} />
            </TheorySheet>
          );
        return (
          <ChallengeSheet
            eyebrow="un hervidor portátil"
            title="Calienta agua con una batería"
            lead={<>Un litro de agua tiene que pasar de 20 a 80&nbsp;°C en {MAX_MIN} minutos como máximo. La batería da hasta {MAX_W}&nbsp;W.</>}
            hint={<>Elige las piezas y conecta. En ese tiempo hacen falta unos 280&nbsp;W.</>}
            action="Conectar el hervidor"
            onCheck={() => setState((s) => ({ ...s, checked: true }))}
            result={result}
          >
            <KettleScene state={state} onChange={(k) => setState({ ...k, checked: false })} />
          </ChallengeSheet>
        );
      }}
    </Notebook>
  );
}
