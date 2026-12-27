"use client";

import { Formula, Note } from "../primitives";
import { CurrentFlow, TechBattery, TechLamp } from "../tec1/circuitos";
import { Badge, TPAL, useLiveClock } from "../tec1/dibujo-tec";
import { Display, Res } from "../tec3/electronica";
import { Lienzo, T, index } from "../tec3/hoja";
import { Caption, SpecRow, n } from "../tec3/piezas";
import { Fila, mark } from "../tec4/fila";
import { ResIn } from "./electrico";
import { Leccion, type Hoja, type Reto } from "./leccion";

/** Tecnología e Ingeniería I · 04 Sistemas eléctricos · 7. Instrumentos de medida. */

export const SUPPLY = 12;
export const SHUNT = 10;
/** Corriente real de la tira (A) y tensiones entre los puntos donde se pueden apoyar las puntas. */
export const REAL = 0.1484;
export const SPOTS = ["la fuente", "la de 10 Ω", "la tira"] as const;
const across = [SUPPLY, REAL * SHUNT, SUPPLY - REAL * SHUNT] as const;
/** Escalas: las tres primeras miden tensión; las dos últimas, corriente. */
export const RANGES = ["200 mV", "2 V", "20 V", "200 mA", "10 A"] as const;
export type Meter = { range: number; spot: number };

/** Lo que muestra la pantalla. */
export function reading({ range, spot }: Meter) {
  const v = across[spot];
  if (range === 3) return "fundido";
  if (range === 4) return spot === 0 ? "fundido" : spot === 2 ? "1,20 A" : "0,17 A";
  if (range === 0) return "OL";
  if (range === 1) return v < 2 ? `${n(v, 3)} V` : "OL";
  return `${v.toFixed(2).replace(".", ",")} V`;
}

export function checkMeter(m: Meter) {
  const { range, spot } = m;
  if (range >= 3) {
    if (range === 4 && spot === 1) return { ok: false, message: "Un amperímetro casi no tiene resistencia: la corriente se salta la de 10 Ω y la tira recibe 12 V. Marca 0,17 A, que ya no es la corriente normal." };
    if (range === 4 && spot === 2) return { ok: false, message: "El amperímetro deja la tira en cortocircuito y se apaga. Los 1,20 A son los que pasan por la de 10 Ω, no por la tira." };
    return { ok: false, message: "Un amperímetro en paralelo es un cortocircuito: se funde su fusible. Tendría que ir en serie, y aquí no se puede cortar el cable. Busca una tensión que te diga la corriente." };
  }
  if (spot !== 1) return { ok: false, message: `Entre los extremos de ${SPOTS[spot]} ${range === 2 ? `hay ${n(across[spot], 2)} V` : "hay más tensión que la escala: marca OL"}. Aunque la leas, no sabes su resistencia y no puedes hallar la corriente.` };
  if (range === 0) return { ok: false, message: "Marca OL: en la de 10 Ω caen más de 200 mV. Sube de escala." };
  if (range === 2) return { ok: false, message: "Marca 1,48 V. La última cifra son 0,01 V, que en 10 Ω equivalen a 1 mA. Una escala más ajustada da otra cifra." };
  return { ok: true, message: "Marca 1,484 V. Entre 10 Ω son 0,1484 A, es decir, 148,4 mA. Has medido una corriente sin cortar ningún cable." };
}

type State = Meter & { checked: boolean };
const INITIAL: State = { range: 3, spot: 2, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { range: index(s.range, 5, 3), spot: index(s.spot, 3, 2), checked: s.checked === true };
};

/** Aparato de medida: círculo con su letra. */
function Aparato({ x, y, letter, color }: { x: number; y: number; letter: string; color: string }) {
  return (
    <g pointerEvents="none">
      <circle cx={x} cy={y} r={19} fill="#ffffff" stroke={color} strokeWidth={3} />
      <T x={x} y={y + 7} size={21} bold color={color}>
        {letter}
      </T>
    </g>
  );
}

function ConnectScene({ beat }: { beat: number }) {
  const t = useLiveClock(true, 1);
  return (
    <Lienzo label={beat === 0 ? "El voltímetro se conecta en paralelo con la lámpara" : "El amperímetro se intercala en serie"}>
      {() => (
        <>
          <CurrentFlow points={[[100, 170], [100, 80], [300, 80], [300, 250], [100, 250], [100, 170]]} active phase={t} width={3} />
          <path d="M300,120 H400 V210 H300" fill="none" stroke={TPAL.blueprint} strokeWidth={2.6} />
          <TechBattery x={100} y={170} />
          <T x={68} y={176} size={20} bold anchor="end">
            9 V
          </T>
          <TechLamp x={300} y={165} glow={0.8} />
          <Aparato x={400} y={165} letter="V" color={TPAL.blueprint} />
          <T x={400} y={240} size={18} bold color={TPAL.blueprint}>
            en paralelo
          </T>
          {beat >= 1 && (
            <g>
              <Aparato x={200} y={80} letter="A" color={TPAL.warn} />
              <T x={200} y={46} size={18} bold color={TPAL.warn}>
                en serie
              </T>
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

function RangeScene({ beat }: { beat: number }) {
  const rows = [
    ["escala de 200 V", "4,7 V"],
    ["escala de 20 V", "4,73 V"],
    ["escala de 2 V", "OL"],
  ] as const;
  return (
    <Lienzo label={beat === 0 ? "La misma pila en las escalas de 200 y 20 voltios" : "En la escala de 2 voltios se sale de rango"}>
      {() =>
        rows.slice(0, beat + 2).map(([name, v], k) => (
          <g key={name}>
            <T x={40} y={77 + k * 86} size={21} bold anchor="start">
              {name}
            </T>
            <g transform={`translate(350 ${70 + k * 86}) scale(1.6)`}>
              <Display x={0} y={0} w={92} text={v} tone={k === 1 ? "ok" : k === 2 ? "warn" : "neutral"} />
            </g>
          </g>
        ))
      }
    </Lienzo>
  );
}

function OhmScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Un óhmetro mide una resistencia suelta: 100 ohmios" : "Con otra en paralelo marca 50 ohmios"}>
      {() => (
        <>
          <path d="M70,90 H230 M70,90 V60 M230,90 V60" stroke={TPAL.ink} strokeWidth={3} fill="none" />
          <Res x={150} y={90} />
          <T x={150} y={126} size={19} bold>
            100 Ω, suelta
          </T>
          <g transform="translate(370 90) scale(1.6)">
            <Display x={0} y={0} w={84} text="100 Ω" tone="ok" />
          </g>
          {beat >= 1 && (
            <g>
              <path d="M70,210 H230 M70,210 V250 H230 V210 M70,210 V184 M230,210 V184" stroke={TPAL.ink} strokeWidth={3} fill="none" />
              <Res x={150} y={210} />
              <Res x={150} y={250} color={TPAL.muted} />
              <T x={150} y={288} size={19} bold>
                dentro del circuito
              </T>
              <g transform="translate(370 226) scale(1.6)">
                <Display x={0} y={0} w={84} text="50 Ω" tone="warn" />
              </g>
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

/** Puntos donde se apoyan las puntas roja y negra en cada caso. */
const TIPS = [
  [[36, 72], [36, 138]],
  [[84, 56], [148, 56]],
  [[204, 72], [204, 138]],
] as const;

function ShuntScene({ state, change }: { state: State; change: (p: Partial<State>) => void }) {
  const { range, spot, checked } = state;
  const res = checkMeter(state);
  const text = reading(state);
  const lit = checked && !(range >= 3 && spot === 2) && !(range >= 3 && spot === 0);
  const t = useLiveClock(lit, 1);
  const [a, b] = TIPS[spot];
  const safe = range < 3;
  return (
    <Lienzo label={`Polímetro en la escala de ${RANGES[range]} con las puntas en ${SPOTS[spot]}`}>
      {() => (
        <>
          <Caption x={12} y={26} text="Una tira de LED en marcha" />
          <path d={`M108,216 C96,176 ${(108 + a[0]) / 2},${a[1] + 60} ${a[0]},${a[1]}`} fill="none" stroke="#dc2626" strokeWidth={2.6} />
          <path d={`M140,216 C152,176 ${(140 + b[0]) / 2},${b[1] + 40} ${b[0]},${b[1]}`} fill="none" stroke="#1f2937" strokeWidth={2.6} />
          <CurrentFlow points={[[36, 104], [36, 56], [204, 56], [204, 154], [36, 154], [36, 104]]} active={lit} phase={t} />
          <TechBattery x={36} y={104} />
          <T x={48} y={141} size={13} bold anchor="start">
            12 V
          </T>
          <ResIn x={116} y={56} text="10 Ω" />
          <rect x={195} y={82} width={18} height={46} rx={4} fill={lit ? "#fde047" : "#ffffff"} stroke={TPAL.ink} strokeWidth={2} />
          {[91, 105, 119].map((y) => (
            <circle key={y} cx={204} cy={y} r={3.2} fill={TPAL.copperMid} />
          ))}
          <T x={218} y={109} size={13} bold anchor="start">
            tira
          </T>
          <circle cx={a[0]} cy={a[1]} r={5} fill="#dc2626" stroke="#ffffff" strokeWidth={1.4} />
          <circle cx={b[0]} cy={b[1]} r={5} fill="#1f2937" stroke="#ffffff" strokeWidth={1.4} />
          <rect x={62} y={202} width={124} height={62} rx={8} fill={TPAL.copperMid} stroke={TPAL.copperDark} strokeWidth={2.2} />
          <Display x={124} y={224} w={100} text={checked ? text : "– – –"} tone={!checked ? "neutral" : res.ok ? "ok" : "warn"} />
          <T x={124} y={256} size={13} bold color="#ffffff">
            {RANGES[range]}
          </T>
          {checked && <Badge x={124} y={284} text={res.ok ? "148,4 mA" : !safe ? "mal conectado" : text === "OL" ? "fuera de escala" : spot !== 1 ? "medida inútil" : "falta una cifra"} tone={res.ok ? "ok" : "warn"} />}
          <Fila y={26} title="Medir tensión" name="escala" options={RANGES.slice(0, 3)} active={range} onPick={(k) => change({ range: k })} />
          <Fila y={76} title="Medir corriente" name="escala" options={RANGES.slice(3)} active={range - 3} onPick={(k) => change({ range: k + 3 })} />
          <Fila y={126} title="Puntas en los extremos de" name="puntas" options={SPOTS} active={spot} onPick={(k) => change({ spot: k })} />
          <Caption x={256} y={182} text="Prueba" />
          <SpecRow x={256} y={190} w={206} label="no altera el circuito" status={mark(checked, safe)} />
          <SpecRow x={256} y={218} w={206} label="permite hallar la corriente" status={mark(checked, safe && spot === 1 && range > 0)} />
          <SpecRow x={256} y={246} w={206} label="afina hasta 0,1 mA" status={mark(checked, res.ok)} />
        </>
      )}
    </Lienzo>
  );
}

const HOJAS: Hoja[] = [
  {
    eyebrow: "conexión",
    title: "Al lado o en medio",
    say: "La tensión se mide entre dos puntos. La corriente tiene que atravesar el aparato.",
    doubt: ["¿Y si pongo el amperímetro en paralelo?", "Casi no tiene resistencia, así que haces un cortocircuito. Con suerte solo se funde su fusible."],
    steps: [
      <p key="a">El <strong>voltímetro</strong> va en paralelo. Tiene mucha resistencia, para que apenas pase corriente por él.</p>,
      <p key="b">El <strong>amperímetro</strong> va en serie: hay que abrir el circuito e intercalarlo. Tiene muy poca resistencia, para no estorbar.</p>,
    ],
    scene: (beat) => <ConnectScene beat={beat} />,
  },
  {
    eyebrow: "escala y resolución",
    title: "Empezar por la escala grande",
    say: "Baja de escala mientras la lectura quepa. Cada paso te da una cifra más.",
    steps: [
      <p key="a">Una escala menor da más <strong>resolución</strong>: muestra cambios más pequeños.</p>,
      <p key="b">Si la medida supera la escala, aparece <strong>OL</strong>. Entonces hay que volver a la anterior.</p>,
    ],
    scene: (beat) => <RangeScene beat={beat} />,
  },
  {
    eyebrow: "óhmetro",
    title: "La resistencia, suelta y sin tensión",
    say: "El óhmetro usa su propia pila. Cualquier otro camino le falsea la medida.",
    steps: [
      <p key="a">Para medir una resistencia se quita la alimentación y se <strong>suelta</strong> al menos una patilla.</p>,
      <div key="b">
        <p>Si sigue conectada a otra de 100&nbsp;Ω, el aparato mide las dos en paralelo:</p>
        <Formula tex={String.raw`\frac{100 \cdot 100}{100 + 100} = 50\ \Omega`} />
        <Note tone="blue">Una lectura baja no siempre es una pieza rota.</Note>
      </div>,
    ],
    scene: (beat) => <OhmScene beat={beat} />,
  },
];

const RETO: Reto<State> = {
  eyebrow: "una tira de LED",
  title: "Una corriente sin cortar el cable",
  say: "No puedes poner el amperímetro en serie. Usa lo que sabes de la resistencia de 10 Ω.",
  pista: "Por la resistencia y por la tira pasa la misma corriente. Si mides la tensión en la resistencia, la ley de Ohm te da la corriente.",
  lead: <>Halla la corriente de la tira con una precisión de 0,1&nbsp;mA. El cable no se puede cortar.</>,
  hint: "Elige una escala del polímetro y dónde se apoyan las puntas.",
  action: "Medir",
  scene: (state, change) => <ShuntScene state={state} change={change} />,
};

export default function L37Medida() {
  return <Leccion id="tec1b-37" title="Instrumentos de medida" initial={INITIAL} validate={validate} check={checkMeter} hojas={HOJAS} reto={RETO} />;
}
