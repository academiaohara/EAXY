"use client";

import { Formula, Note } from "../primitives";
import { CurrentFlow } from "../tec1/circuitos";
import { Badge, TPAL, q, useLiveClock } from "../tec1/dibujo-tec";
import { Led, Res } from "../tec3/electronica";
import { Lienzo, T, index } from "../tec3/hoja";
import { Caption, SpecRow, n } from "../tec3/piezas";
import { Fila, mark } from "../tec4/fila";
import { Leccion, type Hoja, type Reto } from "./leccion";
import { Caja } from "./proyecto";

/** Tecnología e Ingeniería I · 04 Sistemas eléctricos · 9. Montaje, simulación y seguridad eléctrica. */

export const LEDS = 12;
export const VF = 2;
export const PER_ROW = [2, 3, 4, 6] as const;
export const RES = [220, 330, 470, 680] as const;
/** Tensión de la batería parada y con el motor en marcha. */
export const LOW = 11;
export const HIGH = 14.4;
export const TOTAL = 80;
export type Light = { per: number; r: number };
export function light(l: Light) {
  const k = PER_ROW[l.per];
  const ma = (v: number) => (Math.max(0, v - k * VF) / RES[l.r]) * 1000;
  return { rows: LEDS / k, low: ma(LOW), high: ma(HIGH), total: (ma(HIGH) * LEDS) / k };
}

export function checkLight(l: Light) {
  const { low, high, total, rows } = light(l);
  const k = PER_ROW[l.per];
  if (low === 0) return { ok: false, message: `${k} LED en fila piden ${k * VF} V. Con el motor parado la batería solo da 11 y no se enciende ninguno.` };
  if (high > 20) return { ok: false, message: `Con el motor en marcha pasan ${n(high, 1)} mA por cada LED y el máximo son 20. Hace falta más resistencia.` };
  if (low < 8) return { ok: false, message: `Con el motor parado solo pasan ${n(low, 1)} mA y la luz apenas se ve. Hacen falta 8.` };
  if (total > TOTAL) return { ok: false, message: `Cada LED va bien, pero las ${rows} filas gastan ${n(total, 0)} mA en total. Con más LED en cada fila, la misma corriente enciende más.` };
  return { ok: true, message: `Por cada LED pasan de ${n(low, 1)} a ${n(high, 1)} mA, y el conjunto gasta ${n(total, 0)}. Has comprobado los dos extremos, no solo los 12 V.` };
}

type State = Light & { checked: boolean };
const INITIAL: State = { per: 0, r: 0, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { per: index(s.per, 4, 0), r: index(s.r, 4, 0), checked: s.checked === true };
};

function StepsScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Calcular, simular, montar y medir" : "La simulación da 15 miliamperios y la medida, 13,8"}>
      {() => (
        <>
          {(["calcular", "simular", "montar", "medir"] as const).map((s, k) => (
            <g key={s}>
              <Caja x={16 + k * 116} y={50} w={98} h={48} text={s} tone={k === 3 ? "ok" : "blue"} size={19} />
              {k < 3 && <path d={`M${116 + k * 116},74 h12 m-5,-5 l5,5 l-5,5`} stroke={TPAL.ink} strokeWidth={2.4} fill="none" strokeLinecap="round" />}
            </g>
          ))}
          {beat >= 1 && (
            <g>
              <T x={60} y={166} size={19} bold anchor="start">
                simulado
              </T>
              <rect x={160} y={144} width={225} height={32} fill={TPAL.blueprintSoft} stroke={TPAL.blueprint} strokeWidth={2.4} />
              <T x={396} y={167} size={20} bold anchor="start" color={TPAL.blueprint}>
                15 mA
              </T>
              <T x={60} y={226} size={19} bold anchor="start">
                medido
              </T>
              <rect x={160} y={204} width={207} height={32} fill={TPAL.okSoft} stroke={TPAL.ok} strokeWidth={2.4} />
              <T x={378} y={227} size={20} bold anchor="start" color={TPAL.ok}>
                13,8 mA
              </T>
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

function WattScene({ beat }: { beat: number }) {
  const rows = [
    { i: "20 mA", w: "0,12 W", len: 96, ok: true },
    { i: "40 mA", w: "0,48 W", len: 384, ok: false },
  ];
  return (
    <Lienzo label={beat === 0 ? "Una resistencia de 300 ohmios con 20 miliamperios disipa 0,12 vatios" : "Con 40 miliamperios pasa del cuarto de vatio y se quema"}>
      {() => (
        <>
          {rows.slice(0, beat + 1).map((r, k) => (
            <g key={r.i}>
              <T x={40} y={86 + k * 100} size={20} bold anchor="start" color={TPAL.blueprint}>
                {`300 Ω con ${r.i}`}
              </T>
              <rect x={40} y={98 + k * 100} width={r.len} height={36} fill={r.ok ? TPAL.okSoft : TPAL.warnSoft} stroke={r.ok ? TPAL.ok : TPAL.warn} strokeWidth={2.4} />
              <T x={r.ok ? 150 : 330} y={123 + k * 100} size={20} bold anchor="start" color={r.ok ? TPAL.ok : TPAL.warn}>
                {r.w}
              </T>
            </g>
          ))}
          <path d="M240,56 V256" stroke={TPAL.ink} strokeWidth={2.6} strokeDasharray="7 5" />
          <T x={240} y={280} size={18} bold>
            límite: 0,25 W
          </T>
        </>
      )}
    </Lienzo>
  );
}

function BodyScene({ beat }: { beat: number }) {
  const cases = [
    { x: 40, v: "12 V", i: "8 mA", sub: "molesta", tone: "ok" as const },
    { x: 180, v: "230 V", i: "153 mA", sub: "puede matar", tone: "warn" as const },
  ];
  return (
    <Lienzo label={beat === 0 ? "Con 12 voltios pasan 8 miliamperios por el cuerpo; con 230, 153" : "El diferencial corta con 30 miliamperios"}>
      {() => (
        <>
          {cases.map((c) => (
            <g key={c.v}>
              <circle cx={c.x + 56} cy={80} r={17} fill={TPAL.steelMid} stroke={TPAL.steelStroke} strokeWidth={2.4} />
              <path d={`M${c.x + 56},100 V160 M${c.x + 24},120 H${c.x + 88} M${c.x + 56},160 l-20,44 M${c.x + 56},160 l20,44`} stroke={TPAL.steelStroke} strokeWidth={9} strokeLinecap="round" fill="none" />
              <T x={c.x + 56} y={48} size={21} bold color={TPAL.blueprint}>
                {c.v}
              </T>
              <Caja x={c.x} y={222} w={112} h={56} text={c.i} sub={c.sub} tone={c.tone} size={20} />
            </g>
          ))}
          {beat >= 1 && (
            <g>
              <rect x={344} y={84} width={92} height={116} rx={8} fill="#ffffff" stroke={TPAL.steelStroke} strokeWidth={2.6} />
              <rect x={376} y={104} width={28} height={42} rx={4} fill={TPAL.blueprint} />
              <rect x={380} y={126} width={20} height={16} rx={3} fill={TPAL.blueprintSoft} />
              <T x={390} y={182} size={19} bold>
                30 mA
              </T>
              <T x={390} y={240} size={18} bold color={TPAL.ok}>
                diferencial
              </T>
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

function TrailerScene({ state, change }: { state: State; change: (p: Partial<State>) => void }) {
  const { per, r, checked } = state;
  const l = light(state);
  const res = checkLight(state);
  const k = PER_ROW[per];
  const lit = checked && l.low > 0;
  const burnt = checked && l.high > 20;
  const t = useLiveClock(lit && !burnt, 1);
  const step = 30;
  const y0 = 138 - ((l.rows - 1) * step) / 2;
  const span = 142 / k;
  return (
    <Lienzo label={`Doce LED en ${l.rows} filas de ${k}, cada fila con ${RES[r]} ohmios`}>
      {() => (
        <>
          <Caption x={12} y={26} text="El piloto de un remolque" />
          <path d={`M20,${Math.min(138, y0)} V${y0 + (l.rows - 1) * step} M232,${y0} V${y0 + (l.rows - 1) * step}`} stroke={TPAL.blueprintDark} strokeWidth={2.4} strokeLinecap="round" />
          {Array.from({ length: l.rows }, (_, i) => {
            const y = y0 + i * step;
            return (
              <g key={i}>
                <CurrentFlow points={[[20, y], [232, y]]} active={lit && !burnt} phase={t} />
                <g transform={`translate(52 ${q(y)}) scale(0.75)`}>
                  <Res x={0} y={0} />
                </g>
                {Array.from({ length: k }, (_, j) => (
                  <g key={j} transform={`translate(${q(82 + span * (j + 0.5))} ${q(y)}) scale(0.72)`}>
                    {lit && !burnt && <circle r={15} fill="#ef4444" fillOpacity={0.28} />}
                    <Led x={0} y={0} plain burnt={burnt} />
                  </g>
                ))}
              </g>
            );
          })}
          <T x={122} y={244} size={13.5} bold>
            {`${l.rows} filas; ${RES[r]} Ω en cada una`}
          </T>
          {checked && <Badge x={122} y={274} text={res.ok ? "piloto a punto" : l.low === 0 ? "no enciende" : burnt ? "se queman" : l.low < 8 ? "apenas se ve" : "gasta demasiado"} tone={res.ok ? "ok" : "warn"} />}
          <Fila y={26} title="LED en cada fila" name="por fila" options={PER_ROW.map(String)} active={per} onPick={(v) => change({ per: v })} />
          <Fila y={76} title="Resistencia de cada fila" name="resistencia" options={RES.map((v) => `${v} Ω`)} active={r} onPick={(v) => change({ r: v })} />
          <Caption x={256} y={134} text="Prueba" />
          <SpecRow x={256} y={142} w={206} label="a 11 V: 8 mA o más" value={checked ? `${n(l.low, 1)} mA` : "sin medir"} status={mark(checked, l.low >= 8)} />
          <SpecRow x={256} y={170} w={206} label="a 14,4 V: hasta 20 mA" value={checked ? `${n(l.high, 1)} mA` : "sin medir"} status={mark(checked, l.high <= 20)} />
          <SpecRow x={256} y={198} w={206} label="total: hasta 80 mA" value={checked ? `${n(l.total, 0)} mA` : "sin medir"} status={mark(checked, l.total <= TOTAL)} />
          <T x={359} y={244} size={13} color={TPAL.muted}>
            cada LED se queda con 2 V
          </T>
        </>
      )}
    </Lienzo>
  );
}

const HOJAS: Hoja[] = [
  {
    eyebrow: "método",
    title: "Del cálculo a la medida",
    say: "Simular ahorra piezas quemadas, pero no sustituye a la medida.",
    doubt: ["¿Y si no se parecen nada?", "Entonces hay un fallo de montaje. Revisa en este orden: alimentación, contactos, polaridad y valores."],
    steps: [
      <p key="a">Un circuito se calcula y se <strong>simula</strong> antes de montarlo. Se monta sin alimentación y se mide al final.</p>,
      <p key="b">El simulador usa piezas ideales. Las reales tienen <strong>tolerancia</strong>, y la pila y los contactos también oponen resistencia.</p>,
    ],
    scene: (beat) => <StepsScene beat={beat} />,
  },
  {
    eyebrow: "potencia de las piezas",
    title: "Los vatios que aguanta",
    say: "No basta con acertar los ohmios. La pieza tiene que poder soltar el calor.",
    steps: [
      <div key="a">
        <p>Una resistencia corriente aguanta un cuarto de vatio. Con 20&nbsp;mA:</p>
        <Formula tex={String.raw`P = I^2 R = 0{,}02^2 \cdot 300 = 0{,}12\ \text{W}`} />
      </div>,
      <div key="b">
        <p>Con el doble de corriente, el calor se multiplica por cuatro:</p>
        <Formula tex={String.raw`0{,}04^2 \cdot 300 = 0{,}48\ \text{W}`} />
        <p>Se quema.</p>
      </div>,
    ],
    scene: (beat) => <WattScene beat={beat} />,
  },
  {
    eyebrow: "seguridad",
    title: "La corriente que cruza el cuerpo",
    say: "Practica solo con pilas o fuentes de baja tensión. La red de 230 V no se toca.",
    doubt: ["¿Con 12 V no hay peligro?", "Para el cuerpo, muy poco. Pero una batería en cortocircuito puede provocar quemaduras y un incendio."],
    steps: [
      <div key="a">
        <p>El cuerpo opone unos 1500&nbsp;Ω, y menos si está mojado.</p>
        <Formula tex={String.raw`\frac{230}{1500} \approx 0{,}153\ \text{A}`} />
      </div>,
      <div key="b">
        <p>El <strong>diferencial</strong> compara la corriente que entra y la que vuelve. Si faltan 30&nbsp;mA, corta.</p>
        <Note tone="red">Antes de tocar un montaje, desconecta la alimentación.</Note>
      </div>,
    ],
    scene: (beat) => <BodyScene beat={beat} />,
  },
];

const RETO: Reto<State> = {
  eyebrow: "las luces de un remolque",
  title: "Que luzca parado y en marcha",
  say: "La batería de un coche no da siempre 12 V. Prueba el circuito en los dos extremos.",
  pista: "Resta 2 V por cada LED de la fila y divide entre la resistencia. Hazlo con 11 V y con 14,4 V.",
  lead: <>Reparte 12 LED en filas. Deben funcionar con 11&nbsp;V, con el motor parado, y con 14,4&nbsp;V, en marcha.</>,
  hint: "Elige cuántos LED van en cada fila y su resistencia. Hay más de una solución.",
  action: "Simular los dos casos",
  scene: (state, change) => <TrailerScene state={state} change={change} />,
};

export default function L39Montaje() {
  return <Leccion id="tec1b-39" title="Montaje y seguridad" initial={INITIAL} validate={validate} check={checkLight} hojas={HOJAS} reto={RETO} />;
}
