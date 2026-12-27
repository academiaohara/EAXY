"use client";

import { Formula, Note } from "../primitives";
import { Badge, TPAL } from "../tec1/dibujo-tec";
import { Flecha } from "../tec3/electronica";
import { Lienzo, T, Turn, index } from "../tec3/hoja";
import { Caption, SpecRow, n } from "../tec3/piezas";
import { Fila, mark } from "../tec4/fila";
import { Leccion, type Hoja, type Reto } from "./leccion";
import { Barra } from "./maquinas";
import { Caja } from "./proyecto";

/** Tecnología e Ingeniería I · 03 Sistemas mecánicos · 8. Fuerza, par y potencia mecánica. */

export const WATTS = [250, 350, 500] as const;
export const RATIO = [5, 7, 10, 14] as const;
/** Radio de la rueda (m), régimen en el que el motor da su potencia y régimen máximo (rpm). */
export const WHEEL = 0.1;
export const BASE = 3000;
export const MAX = 5000;
export const NEED = 110;
export const TOP = 25;
export type Scooter = { watts: number; ratio: number };
export function scooter(s: Scooter) {
  const torque = WATTS[s.watts] / ((2 * Math.PI * BASE) / 60);
  const i = RATIO[s.ratio];
  return { torque, force: (torque * i) / WHEEL, top: ((2 * Math.PI * MAX) / 60 / i) * WHEEL * 3.6 };
}

export function checkScooter(s: Scooter) {
  const r = scooter(s);
  const climbs = r.force >= NEED;
  const fast = r.top >= TOP;
  if (climbs && fast) return { ok: true, message: `Empuja con ${n(r.force, 0)} N en la cuesta y llega a ${n(r.top, 0)} km/h. Hacen falta los 500 W: con menos potencia, lo que ganas en fuerza lo pierdes en velocidad.` };
  if (climbs) return { ok: false, message: `Sube con ${n(r.force, 0)} N, pero a 5000 rpm del motor solo va a ${n(r.top, 0)} km/h. ${WATTS[s.watts] < 500 ? "Si bajas la reducción, este motor no podrá con la cuesta." : "Sobra reducción."}` };
  if (fast) return { ok: false, message: `Llega a ${n(r.top, 0)} km/h, pero en la cuesta empuja con ${n(r.force, 0)} N y hacen falta 110. Se para.` };
  return { ok: false, message: `Empuja con ${n(r.force, 0)} N y llega a ${n(r.top, 0)} km/h. No cumple ninguna de las dos cosas.` };
}

type State = Scooter & { checked: boolean };
const INITIAL: State = { watts: 0, ratio: 0, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { watts: index(s.watts, 3, 0), ratio: index(s.ratio, 4, 0), checked: s.checked === true };
};

function WrenchScene({ beat }: { beat: number }) {
  const rows = [
    { y: 100, len: 130, f: "50 N", d: "40 cm" },
    { y: 250, len: 260, f: "25 N", d: "80 cm" },
  ];
  return (
    <Lienzo label={beat === 0 ? "Llave de 40 centímetros con 50 newtons" : "Con el doble de llave basta la mitad de fuerza"}>
      {() =>
        rows.slice(0, beat + 1).map((r) => (
          <g key={r.d}>
            <Barra from={[70, r.y]} to={[70 + r.len, r.y]} w={14} color={TPAL.steelDark} />
            <circle cx={70} cy={r.y} r={24} fill={TPAL.steelMid} stroke={TPAL.steelStroke} strokeWidth={2.4} />
            <path d="M12,0 L6,10.4 L-6,10.4 L-12,0 L-6,-10.4 L6,-10.4 Z" transform={`translate(70 ${r.y})`} fill={TPAL.copperMid} stroke={TPAL.copperDark} strokeWidth={2} />
            <Turn cx={70} cy={r.y} r={38} from={-140} to={-50} color={TPAL.accent} width={3} />
            <Flecha x1={70 + r.len} y1={r.y - 58} x2={70 + r.len} y2={r.y - 9} color={TPAL.warn} width={4} head={9} />
            <T x={70 + r.len + 38} y={r.y - 34} size={19} bold color={TPAL.warn}>
              {r.f}
            </T>
            <T x={70 + r.len / 2 + 14} y={r.y + 32} size={18} bold>
              {r.d}
            </T>
            <T x={414} y={r.y + 8} size={21} bold color={TPAL.accent}>
              20 N·m
            </T>
          </g>
        ))
      }
    </Lienzo>
  );
}

function LiftScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Una grúa sube 100 kilos a 10 metros" : "Lo hace en 20 segundos: 490 vatios"}>
      {() => (
        <>
          <path d="M60,280 H230 M80,280 V40 H180" stroke={TPAL.steelStroke} strokeWidth={6} fill="none" />
          <path d="M170,42 V92" stroke={TPAL.ink} strokeWidth={2.6} />
          <rect x={132} y={92} width={76} height={46} fill={TPAL.warnSoft} stroke={TPAL.warn} strokeWidth={2.4} />
          <rect x={132} y={232} width={76} height={46} fill="none" stroke={TPAL.steelDark} strokeWidth={2} strokeDasharray="6 5" />
          <Flecha x1={170} y1={226} x2={170} y2={146} color={TPAL.warn} width={3.4} head={9} />
          <T x={206} y={192} size={19} bold>
            10 m
          </T>
          <T x={170} y={121} size={17} bold color={TPAL.warn}>
            100 kg
          </T>
          <Caja x={290} y={92} w={156} h={48} text="9800 J" tone="warn" size={21} />
          {beat >= 1 && (
            <g>
              <Flecha x1={368} y1={146} x2={368} y2={184} width={3} head={7} />
              <T x={414} y={172} size={18} bold>
                en 20 s
              </T>
              <Caja x={290} y={190} w={156} h={48} text="490 W" tone="ok" size={21} />
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

function TradeScene({ beat }: { beat: number }) {
  const cases = [
    { x: 60, w: 150, h: 42, name: "motor", a: "157 rad/s", b: "2 N·m", color: TPAL.warn, soft: TPAL.warnSoft },
    { x: 330, w: 37.5, h: 168, name: "tras reducir 4 veces", a: "39,3 rad/s", b: "8 N·m", color: TPAL.blueprint, soft: TPAL.blueprintSoft },
  ];
  return (
    <Lienzo label={beat === 0 ? "Potencia del motor como un rectángulo de velocidad por par" : "Tras el reductor, el mismo área con otra forma"}>
      {() =>
        cases.slice(0, beat + 1).map((c) => (
          <g key={c.name}>
            <path d={`M${c.x},50 V240 H${c.x + 160 - (c.x > 200 ? 60 : 0)}`} fill="none" stroke={TPAL.ink} strokeWidth={2.4} />
            <rect x={c.x} y={240 - c.h} width={c.w} height={c.h} fill={c.soft} stroke={c.color} strokeWidth={2.6} />
            <T x={c.x + c.w / 2} y={264} size={18} bold color={c.color}>
              {c.a}
            </T>
            <T x={c.x + (c.x > 200 ? 74 : 75)} y={240 - c.h - 12 + (c.x > 200 ? 60 : 0)} size={18} bold color={c.color}>
              {c.b}
            </T>
            <T x={c.x + 60} y={296} size={18}>
              {c.name}
            </T>
          </g>
        ))
      }
    </Lienzo>
  );
}

function ScooterScene({ state, change }: { state: State; change: (p: Partial<State>) => void }) {
  const { watts, ratio, checked } = state;
  const r = scooter(state);
  const climbs = r.force >= NEED;
  const fast = r.top >= TOP;
  const ok = checked && climbs && fast;
  const at = checked && !climbs ? 0 : 1;
  return (
    <Lienzo label={`Patinete con motor de ${WATTS[watts]} vatios y reducción de ${RATIO[ratio]}`}>
      {() => (
        <>
          <Caption x={12} y={26} text="El patinete en la cuesta" />
          <path d="M10,236 L236,190 V236 Z" fill={TPAL.stoneMid} stroke={TPAL.stoneStroke} strokeWidth={2} strokeLinejoin="round" />
          <g transform={`translate(${at ? 118 : 70} ${at ? 214 : 223.8}) rotate(-11.5)`}>
            <path d="M-34,-12 H26 L38,-88 M26,-88 H46" fill="none" stroke={TPAL.ink} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />
            <circle cx={-40} cy={-13} r={12} fill={TPAL.warnSoft} stroke={TPAL.warn} strokeWidth={4} />
            <circle cx={28} cy={-13} r={12} fill="#ffffff" stroke={TPAL.ink} strokeWidth={4} />
            <path d="M-8,-16 L-4,-50 L2,-84 M6,-16 L-2,-50 M2,-80 L26,-86" fill="none" stroke={TPAL.blueprint} strokeWidth={9} strokeLinecap="round" />
            <circle cx={3} cy={-104} r={12} fill={TPAL.blueprint} />
          </g>
          {checked && <Badge x={118} y={272} text={ok ? "sube y corre" : climbs ? "demasiado lento" : "no sube"} tone={ok ? "ok" : "warn"} />}
          <Fila y={26} title="Potencia del motor" name="motor" options={WATTS.map((v) => `${v} W`)} active={watts} onPick={(k) => change({ watts: k })} />
          <Fila y={76} title="Reducción hasta la rueda" name="reducción" options={RATIO.map((v) => `${v} : 1`)} active={ratio} onPick={(k) => change({ ratio: k })} />
          <Caption x={256} y={134} text="Prueba" />
          <SpecRow x={256} y={142} w={206} label="empuje: 110 N o más" value={checked ? `${n(r.force, 0)} N` : "sin medir"} status={mark(checked, climbs)} />
          <SpecRow x={256} y={170} w={206} label="llano: 25 km/h o más" value={checked ? n(r.top, 0) : "sin medir"} status={mark(checked, fast)} />
          <T x={359} y={222} size={13} color={TPAL.muted}>
            {`par del motor: ${n(r.torque, 1)} N·m`}
          </T>
          <T x={359} y={242} size={13} color={TPAL.muted}>
            motor: hasta 5000 rpm
          </T>
          <T x={359} y={262} size={13} color={TPAL.muted}>
            radio de la rueda: 10 cm
          </T>
        </>
      )}
    </Lienzo>
  );
}

const HOJAS: Hoja[] = [
  {
    eyebrow: "par",
    title: "La fuerza que hace girar",
    say: "Para aflojar una tuerca dura puedes tirar más fuerte o usar una llave más larga.",
    doubt: ["¿Es lo mismo que un julio?", "No. Las unidades se parecen, pero el par mide el efecto de giro de una fuerza, y el julio mide energía."],
    steps: [
      <div key="a">
        <p>El <strong>par</strong> es la fuerza por la distancia al eje, medida en perpendicular.</p>
        <Formula tex={String.raw`M = F \, d = 50 \cdot 0{,}40 = 20\ \text{N·m}`} />
      </div>,
      <p key="b">Con una llave del doble de largo, la mitad de fuerza da el mismo par.</p>,
    ],
    scene: (beat) => <WrenchScene beat={beat} />,
  },
  {
    eyebrow: "trabajo y potencia",
    title: "Lo mismo en menos tiempo",
    say: "Dos grúas pueden hacer el mismo trabajo. La más potente tarda menos.",
    steps: [
      <div key="a">
        <p>El <strong>trabajo</strong> es la fuerza por el recorrido. Subir 100&nbsp;kg pide 980&nbsp;N.</p>
        <Formula tex={String.raw`W = 980 \cdot 10 = 9800\ \text{J}`} />
      </div>,
      <div key="b">
        <p>La <strong>potencia</strong> es el trabajo de cada segundo.</p>
        <Formula tex={String.raw`P = \frac{9800}{20} = 490\ \text{W}`} />
      </div>,
    ],
    scene: (beat) => <LiftScene beat={beat} />,
  },
  {
    eyebrow: "ejes que giran",
    title: "Cambiar velocidad por par",
    say: "Mira el área del rectángulo: es la potencia. El reductor le cambia la forma, no el tamaño.",
    doubt: ["¿Y las pérdidas?", "Aquí no se cuentan. En un reductor real, la potencia de salida es algo menor. Lo verás en la lección siguiente."],
    steps: [
      <div key="a">
        <p>En un eje, la potencia es el par por la velocidad angular.</p>
        <Formula tex={String.raw`P = M \, \omega = 2 \cdot 157 = 314\ \text{W}`} />
      </div>,
      <div key="b">
        <p>Un <strong>reductor</strong> divide la velocidad entre 4 y multiplica el par por 4.</p>
        <Note tone="blue">Con la misma potencia, o corres o empujas.</Note>
      </div>,
    ],
    scene: (beat) => <TradeScene beat={beat} />,
  },
];

const RETO: Reto<State> = {
  eyebrow: "un patinete eléctrico",
  title: "La cuesta y los 25 km/h",
  say: "Más reducción da más empuje y menos velocidad. Busca un motor con potencia para las dos cosas.",
  pista: "El empuje es el par del motor por la reducción, entre 0,1 m. Prueba primero qué reducciones llegan a 25 km/h.",
  lead: <>El patinete debe empujar con 110&nbsp;N para subir la cuesta y, en llano, llegar a 25&nbsp;km/h.</>,
  hint: "Elige el motor y la reducción. No se cuentan las pérdidas.",
  action: "Salir a probarlo",
  scene: (state, change) => <ScooterScene state={state} change={change} />,
};

export default function L28Potencia() {
  return <Leccion id="tec1b-28" title="Fuerza, par y potencia" initial={INITIAL} validate={validate} check={checkScooter} hojas={HOJAS} reto={RETO} />;
}
