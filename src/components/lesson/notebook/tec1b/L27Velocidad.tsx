"use client";

import { Formula, Note } from "../primitives";
import { Badge, TPAL, q } from "../tec1/dibujo-tec";
import { Flecha } from "../tec3/electronica";
import { Lienzo, T, Turn, index } from "../tec3/hoja";
import { Caption, SpecRow, n } from "../tec3/piezas";
import { Fila, mark } from "../tec4/fila";
import { Leccion, type Hoja, type Reto } from "./leccion";

/** Tecnología e Ingeniería I · 03 Sistemas mecánicos · 7. Velocidad lineal y angular. */

export const DIAM = [20, 50, 100] as const;
export const RPM = [160, 320, 640, 1600] as const;
/** Velocidad del borde en m/min, como se da en los talleres. */
export const cutSpeed = (d: number, rpm: number) => (Math.PI * d * rpm) / 1000;
export const RANGE = [90, 110] as const;
const fits = (v: number) => v >= RANGE[0] && v <= RANGE[1];

export function checkLathe(rpm: readonly number[]) {
  const speeds = rpm.map((k, i) => cutSpeed(DIAM[i], RPM[k]));
  const bad = speeds.findIndex((v) => !fits(v));
  if (bad < 0) return { ok: true, message: "En los tres tramos el borde pasa a unos 100 m/min. Cuanto más grueso es el tramo, más despacio gira." };
  const where = `En el tramo de ${DIAM[bad]} mm, el borde pasa a ${n(speeds[bad], 0)} m/min.`;
  if (new Set(rpm).size === 1) return { ok: false, message: `${where} Con las mismas vueltas en los tres, el borde del grueso va cinco veces más rápido que el del fino.` };
  return { ok: false, message: speeds[bad] > RANGE[1] ? `${where} La cuchilla se quema. Baja las vueltas.` : `${where} Es poco: arranca mal la viruta y deja la superficie áspera. Sube las vueltas.` };
}

type State = { rpm: number[]; checked: boolean };
const INITIAL: State = { rpm: [2, 2, 2], checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { rpm: DIAM.map((_, k) => index(s.rpm?.[k], 4, 2)), checked: s.checked === true };
};

function RadianScene({ beat }: { beat: number }) {
  const at = (deg: number, r: number) => [q(150 + r * Math.cos((deg * Math.PI) / 180)), q(156 - r * Math.sin((deg * Math.PI) / 180))];
  return (
    <Lienzo label={beat === 0 ? "Un radián: el arco mide lo mismo que el radio" : "Una vuelta son dos pi radianes"}>
      {() => (
        <>
          <circle cx={150} cy={156} r={104} fill={TPAL.panel} stroke={TPAL.steelStroke} strokeWidth={2.4} />
          <path d={`M150,156 L${at(0, 104)} A104,104 0 0 0 ${at(57.3, 104)} Z`} fill={TPAL.accentSoft} stroke="none" />
          <path d={`M${at(57.3, 104)} L150,156 L${at(0, 104)}`} fill="none" stroke={TPAL.blueprint} strokeWidth={3.4} />
          <path d={`M${at(0, 104)} A104,104 0 0 0 ${at(57.3, 104)}`} fill="none" stroke={TPAL.warn} strokeWidth={5} />
          <T x={202} y={180} size={19} bold color={TPAL.blueprint}>
            r
          </T>
          <T x={264} y={98} size={19} bold color={TPAL.warn}>
            r
          </T>
          <T x={190} y={138} size={18} bold color={TPAL.accent}>
            1 rad
          </T>
          {beat >= 1 && (
            <g>
              <T x={382} y={136} size={20} bold>
                1 vuelta
              </T>
              <T x={382} y={164} size={20} bold color={TPAL.accent}>
                2π ≈ 6,28 rad
              </T>
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

function DiscScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Un punto a 5 centímetros del eje de un disco" : "El punto a 20 centímetros va cuatro veces más rápido"}>
      {() => (
        <>
          <circle cx={150} cy={170} r={128} fill={TPAL.blueprintSoft} stroke={TPAL.blueprint} strokeWidth={2.6} />
          <circle cx={150} cy={170} r={32} fill="none" stroke={TPAL.warn} strokeWidth={2} strokeDasharray="6 5" />
          <circle cx={150} cy={170} r={5} fill={TPAL.ink} />
          <Turn cx={150} cy={170} r={62} from={120} to={200} color={TPAL.ink} width={3} />
          <circle cx={182} cy={170} r={6} fill={TPAL.warn} />
          <Flecha x1={182} y1={170} x2={182} y2={200} color={TPAL.warn} width={3.4} head={8} />
          <T x={382} y={94} size={19} bold color={TPAL.warn}>
            a 5 cm: 1,57 m/s
          </T>
          {beat >= 1 && (
            <g>
              <circle cx={278} cy={170} r={6} fill={TPAL.accent} />
              <Flecha x1={278} y1={170} x2={278} y2={290} color={TPAL.accent} width={3.4} head={8} />
              <T x={382} y={230} size={19} bold color={TPAL.accent}>
                a 20 cm: 6,28 m/s
              </T>
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

function RoadScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Una rueda de 60 centímetros a 300 vueltas por minuto" : "La bici avanza a 33,9 kilómetros por hora"}>
      {() => (
        <>
          <path d="M30,240 H450" stroke={TPAL.ink} strokeWidth={3} />
          <circle cx={140} cy={150} r={88} fill="none" stroke={TPAL.ink} strokeWidth={5} />
          {[0, 45, 90, 135].map((g) => (
            <path key={g} d="M-84,0 H84" transform={`translate(140 150) rotate(${g})`} stroke={TPAL.steelDark} strokeWidth={1.8} />
          ))}
          <circle cx={140} cy={150} r={8} fill={TPAL.ink} />
          <Turn cx={140} cy={150} r={108} from={-130} to={-70} color={TPAL.warn} width={3} />
          <T x={140} y={28} size={19} bold color={TPAL.warn}>
            300 rpm
          </T>
          <T x={140} y={274} size={19} bold>
            d = 60 cm
          </T>
          {beat >= 1 && (
            <g>
              <Flecha x1={250} y1={150} x2={350} y2={150} color={TPAL.blueprint} width={5} head={11} />
              <T x={340} y={196} size={22} bold color={TPAL.blueprint}>
                33,9 km/h
              </T>
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

function LatheScene({ state, change }: { state: State; change: (p: Partial<State>) => void }) {
  const { rpm, checked } = state;
  const ok = checked && checkLathe(rpm).ok;
  const speeds = rpm.map((k, i) => cutSpeed(DIAM[i], RPM[k]));
  // Del más grueso, junto al plato, al más fino; 1,1 px por mm de diámetro.
  const parts = [
    { i: 2, x: 48, w: 58 },
    { i: 1, x: 106, w: 58 },
    { i: 0, x: 164, w: 58 },
  ];
  return (
    <Lienzo label={`Eje de tres tramos: ${DIAM.map((d, i) => `${d} mm a ${RPM[rpm[i]]} rpm`).join(", ")}`}>
      {(id) => (
        <>
          <Caption x={12} y={26} text="Eje en el torno" />
          <rect x={14} y={66} width={34} height={140} rx={4} fill={`url(#${id}-steel-dark)`} stroke={TPAL.steelStroke} strokeWidth={2} />
          <path d="M8,136 H232" stroke={TPAL.muted} strokeWidth={1.4} strokeDasharray="10 4 2 4" />
          {parts.map((p) => {
            const h = DIAM[p.i] * 1.1;
            const good = fits(speeds[p.i]);
            const color = !checked ? TPAL.steelStroke : good ? TPAL.ok : TPAL.warn;
            return (
              <g key={p.i}>
                <rect x={p.x} y={q(136 - h / 2)} width={p.w} height={q(h)} fill={checked ? (good ? TPAL.okSoft : TPAL.warnSoft) : TPAL.steelMid} stroke={color} strokeWidth={2} />
                <T x={p.x + p.w / 2} y={214} size={13} bold>
                  {`${DIAM[p.i]} mm`}
                </T>
              </g>
            );
          })}
          <path d="M187,152 l-7,18 v24 h14 v-24 Z" fill={TPAL.copperMid} stroke={TPAL.copperDark} strokeWidth={1.8} strokeLinejoin="round" />
          {checked && <Badge x={118} y={262} text={ok ? "buen acabado" : "mal acabado"} tone={ok ? "ok" : "warn"} />}
          {DIAM.map((d, i) => (
            <Fila key={d} y={26 + i * 48} title={`Vueltas en el tramo de ${d}`} name={`tramo de ${d} mm`} options={RPM.map(String)} active={rpm[i]} onPick={(k) => change({ rpm: rpm.map((v, j) => (j === i ? k : v)) })} />
          ))}
          <Caption x={256} y={178} text="De 90 a 110 m por minuto" />
          {DIAM.map((d, i) => (
            <SpecRow key={d} x={256} y={186 + i * 28} w={206} label={`borde del tramo de ${d}`} value={checked ? n(speeds[i], 0) : "sin medir"} status={mark(checked, fits(speeds[i]))} />
          ))}
        </>
      )}
    </Lienzo>
  );
}

const HOJAS: Hoja[] = [
  {
    eyebrow: "velocidad angular",
    title: "Contar en radianes",
    say: "Las rpm son cómodas para leer un motor, pero las fórmulas piden radianes por segundo.",
    doubt: ["¿Y el periodo?", "Es lo que dura una vuelta. A 1200 rpm hay 20 vueltas por segundo, así que cada una dura 0,05 s."],
    steps: [
      <p key="a">Un <strong>radián</strong> es el ángulo cuyo arco mide lo mismo que el radio.</p>,
      <div key="b">
        <p>Una vuelta tiene 2π radianes y un minuto, 60 segundos. A 300&nbsp;rpm:</p>
        <Formula tex={String.raw`\omega = \frac{2\pi \cdot 300}{60} \approx 31{,}4\ \text{rad/s}`} />
      </div>,
    ],
    scene: (beat) => <RadianScene beat={beat} />,
  },
  {
    eyebrow: "velocidad lineal",
    title: "Más lejos, más rápido",
    say: "Todo el disco da las mismas vueltas. Pero el borde recorre una circunferencia mayor en el mismo tiempo.",
    steps: [
      <div key="a">
        <p>Todos los puntos del disco tienen la misma velocidad angular. La <strong>velocidad lineal</strong> depende del radio.</p>
        <Formula tex={String.raw`v = \omega \, r = 31{,}4 \cdot 0{,}05 \approx 1{,}57\ \text{m/s}`} />
      </div>,
      <p key="b">A 20&nbsp;cm del eje el radio es cuatro veces mayor, y la velocidad también.</p>,
    ],
    scene: (beat) => <DiscScene beat={beat} />,
  },
  {
    eyebrow: "ruedas",
    title: "Del giro a la carretera",
    say: "Si la rueda no patina, la bici avanza a la velocidad del borde.",
    doubt: ["¿Hay una forma directa?", "Sí: multiplica el perímetro por las vueltas. Con 0,6 m de diámetro son 1,885 m por vuelta, y a 5 vueltas por segundo salen los mismos 9,42 m/s."],
    steps: [
      <p key="a">Una rueda de 60&nbsp;cm gira a 300&nbsp;rpm. Su radio es de 0,30&nbsp;m.</p>,
      <div key="b">
        <Formula tex={String.raw`v = 31{,}4 \cdot 0{,}30 \approx 9{,}42\ \text{m/s}`} />
        <Formula tex={String.raw`9{,}42 \cdot 3{,}6 \approx 33{,}9\ \text{km/h}`} />
        <Note tone="blue">El radio, siempre en metros.</Note>
      </div>,
    ],
    scene: (beat) => <RoadScene beat={beat} />,
  },
];

const RETO: Reto<State> = {
  eyebrow: "un eje en el torno",
  title: "La misma velocidad de corte",
  say: "A la cuchilla no le importan las vueltas, sino la velocidad a la que pasa el metal.",
  pista: "Calcula el perímetro de cada tramo en metros. Las vueltas por minuto son 100 entre ese perímetro.",
  lead: <>El borde del eje debe pasar ante la cuchilla a unos 100&nbsp;m/min en los tres tramos.</>,
  hint: "Elige las vueltas por minuto para cada tramo. La velocidad del borde sale de su diámetro.",
  action: "Tornear el eje",
  scene: (state, change) => <LatheScene state={state} change={change} />,
};

export default function L27Velocidad() {
  return <Leccion id="tec1b-27" title="Velocidad lineal y angular" initial={INITIAL} validate={validate} check={(s) => checkLathe(s.rpm)} hojas={HOJAS} reto={RETO} />;
}
