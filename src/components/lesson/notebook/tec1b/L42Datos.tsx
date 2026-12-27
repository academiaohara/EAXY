"use client";

import { Formula, Note } from "../primitives";
import { Badge, TPAL, q } from "../tec1/dibujo-tec";
import { Lienzo, T, index } from "../tec3/hoja";
import { Caption, SpecRow, n } from "../tec3/piezas";
import { Fila, mark } from "../tec4/fila";
import { Cells } from "../tec4/programacion";
import { Via } from "./informatica";
import { Leccion, type Hoja, type Reto } from "./leccion";

/** Tecnología e Ingeniería I · 05 Sistemas informáticos · 3. Representación y tratamiento de datos. */

export const SIZE = [
  [160, 120],
  [320, 240],
  [640, 480],
] as const;
export const DEPTH = [4, 8, 16] as const;
export const PACK = [
  { name: "ninguna", k: 1 },
  { name: "sin pérdida", k: 2 },
  { name: "con pérdida", k: 10 },
] as const;
/** Bits por segundo de la radio y tiempo disponible. */
export const RADIO = 9600;
export const PASS = 60;
export const LEVELS = 200;
export type Shot = { size: number; depth: number; pack: number };

export function shot(s: Shot) {
  const [w, h] = SIZE[s.size];
  const bits = (w * h * DEPTH[s.depth]) / PACK[s.pack].k;
  return { bits, secs: bits / RADIO, levels: 2 ** DEPTH[s.depth] };
}

export function checkShot(s: Shot) {
  const { secs, levels } = shot(s);
  if (levels < LEVELS) return { ok: false, message: `Con ${DEPTH[s.depth]} bits solo hay ${levels} valores distintos. Para 200 temperaturas hacen falta más bits.` };
  if (s.size === 0) return { ok: false, message: "Con 160 puntos de ancho cada punto abarca demasiado terreno y el foco del incendio no se ve." };
  if (s.pack === 2) return { ok: false, message: "La compresión con pérdida cambia un poco los valores. En una foto normal no se nota, pero aquí falsea las temperaturas." };
  if (secs > PASS) return { ok: false, message: `La foto tarda ${n(secs, 0)} s en llegar y el globo solo tiene cobertura durante ${PASS}. Hay que enviar menos bits.` };
  return { ok: true, message: `Son ${levels} valores posibles en cada punto y la foto llega en ${n(secs, 0)} s, con todas las temperaturas intactas.` };
}

type State = Shot & { checked: boolean };
const INITIAL: State = { size: 2, depth: 2, pack: 0, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { size: index(s.size, 3, 2), depth: index(s.depth, 3, 2), pack: index(s.pack, 3, 0), checked: s.checked === true };
};

function BinaryScene({ beat }: { beat: number }) {
  const bits = [1, 0, 1, 1, 0];
  const worth = [16, 8, 4, 2, 1];
  return (
    <Lienzo label={beat === 0 ? "Cinco posiciones que valen 16, 8, 4, 2 y 1" : "10110 en binario es 16 más 4 más 2, 22"}>
      {() => (
        <>
          {worth.map((v, k) => (
            <T key={v} x={95.5 + k * 72} y={72} size={22} bold color={TPAL.accent}>
              {String(v)}
            </T>
          ))}
          <Cells x={64} y={90} w={72} h={66} size={34} values={bits} tones={(k) => (bits[k] ? "plain" : "off")} indexes={false} />
          {beat >= 1 && (
            <g>
              {bits.map((b, k) =>
                b ? (
                  <g key={k}>
                    <Via points={[[98.5 + k * 72, 166], [98.5 + k * 72, 196]]} color={TPAL.ok} />
                    <T x={98.5 + k * 72} y={222} size={24} bold color={TPAL.ok}>
                      {String(worth[k])}
                    </T>
                  </g>
                ) : null,
              )}
              <T x={240} y={272} size={26} bold>
                16 + 4 + 2 = 22
              </T>
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

function DivideScene({ beat }: { beat: number }) {
  const rows = [
    ["13 : 2 = 6", "1"],
    ["6 : 2 = 3", "0"],
    ["3 : 2 = 1", "1"],
    ["1 : 2 = 0", "1"],
  ];
  return (
    <Lienzo label={beat === 0 ? "Trece se divide entre 2 cuatro veces; los restos son 1, 0, 1 y 1" : "Los restos de abajo arriba forman 1101"}>
      {() => (
        <>
          <T x={286} y={42} size={18} bold color={TPAL.accent}>
            resto
          </T>
          {rows.map(([t, r], k) => (
            <g key={t}>
              <T x={210} y={82 + k * 46} size={24} bold anchor="end">
                {t}
              </T>
              <rect x={264} y={56 + k * 46} width={44} height={38} rx={6} fill={TPAL.accentSoft} stroke={TPAL.accent} strokeWidth={2} />
              <T x={286} y={83 + k * 46} size={24} bold color={TPAL.accent}>
                {r}
              </T>
            </g>
          ))}
          {beat >= 1 && (
            <g>
              <Via points={[[338, 228], [338, 62]]} color={TPAL.ok} width={3} />
              <T x={354} y={150} size={18} bold anchor="start" color={TPAL.ok}>
                de abajo arriba
              </T>
              <T x={240} y={290} size={28} bold color={TPAL.ok}>
                13 → 1101
              </T>
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

const WAVE = Array.from({ length: 13 }, (_, k) => Math.sin(k * 0.8) * 20);
const PIX = ["#1d4ed8", "#1d4ed8", "#3b82f6", "#fbbf24", "#1d4ed8", "#3b82f6", "#fbbf24", "#ea580c", "#3b82f6", "#fbbf24", "#ea580c", "#ea580c"];

function NumbersScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={["La letra A se guarda como 65", "Una imagen es una cuadrícula de puntos de color", "El sonido se guarda como muestras"][beat]}>
      {() => (
        <>
          <T x={92} y={78} size={52} bold color={TPAL.blueprint}>
            A
          </T>
          <Via points={[[156, 60], [204, 60]]} />
          <T x={330} y={70} size={26} bold color={TPAL.blueprint}>
            65 → 01000001
          </T>
          {beat >= 1 && (
            <g>
              {PIX.map((c, k) => (
                <rect key={k} x={48 + (k % 4) * 22} y={118 + Math.floor(k / 4) * 22} width={22} height={22} fill={c} stroke="#ffffff" strokeWidth={1.4} />
              ))}
              <Via points={[[156, 151], [204, 151]]} />
              <T x={330} y={158} size={22} bold color={TPAL.accent}>
                3 números por punto
              </T>
            </g>
          )}
          {beat >= 2 && (
            <g>
              <path d={WAVE.map((v, k) => `${k ? "L" : "M"}${q(44 + k * 8)},${q(250 - v)}`).join(" ")} fill="none" stroke={TPAL.ok} strokeWidth={2} />
              {WAVE.map((v, k) => (
                <circle key={k} cx={q(44 + k * 8)} cy={q(250 - v)} r={3} fill={TPAL.ok} />
              ))}
              <Via points={[[156, 250], [204, 250]]} />
              <T x={330} y={257} size={22} bold color={TPAL.ok}>
                44 100 por segundo
              </T>
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

const RAMP = ["#1e3a8a", "#2563eb", "#38bdf8", "#a3e635", "#facc15", "#f97316", "#dc2626"];
/** Temperatura de 0 a 1 en un punto del terreno, con un foco pequeño. */
const heat = (u: number, v: number) => Math.min(0.99, 0.1 + 0.42 * (1 - v) * (0.6 + 0.4 * Math.sin(u * 5)) + 0.85 * Math.exp(-((u - 0.75) ** 2 + (v - 0.667) ** 2) / 0.005));

function BalloonScene({ state, change }: { state: State; change: (p: Partial<State>) => void }) {
  const { size, depth, pack, checked } = state;
  const s = shot(state);
  const res = checkShot(state);
  const cols = [8, 16, 32][size];
  const rows = (cols * 3) / 4;
  const side = 192 / cols;
  const color = (c: number, r: number) => {
    let t = heat((c + 0.5) / cols, (r + 0.5) / rows);
    if (pack === 2) t += ((c * 7 + r * 13) % 5) * 0.045 - 0.09;
    const levels = depth === 0 ? 3 : RAMP.length;
    const k = Math.max(0, Math.min(levels - 1, Math.floor(t * levels)));
    return RAMP[depth === 0 ? k * 3 : k];
  };
  return (
    <Lienzo label={`Foto térmica de ${SIZE[size][0]} por ${SIZE[size][1]} puntos con ${DEPTH[depth]} bits por punto`}>
      {() => (
        <>
          <Caption x={12} y={26} text="El bosque desde un globo" />
          <g pointerEvents="none" shapeRendering="crispEdges">
            {Array.from({ length: cols * rows }, (_, k) => {
              const [c, r] = [k % cols, Math.floor(k / cols)];
              return <rect key={k} x={q(28 + c * side)} y={q(40 + r * side)} width={q(side + 0.3)} height={q(side + 0.3)} fill={color(c, r)} />;
            })}
            <rect x={28} y={40} width={192} height={144} fill="none" stroke={TPAL.ink} strokeWidth={2} />
          </g>
          <T x={124} y={206} size={13} color={TPAL.muted}>
            la foto se dibuja simplificada
          </T>
          <T x={124} y={234} size={14.5} bold>
            {`${n(s.bits / 1000, 0)} kilobits a ${n(RADIO / 1000, 1)} por segundo`}
          </T>
          {checked && <Badge x={124} y={266} text={res.ok ? "foto recibida" : s.levels < LEVELS ? "faltan temperaturas" : size === 0 ? "no se ve el foco" : pack === 2 ? "temperaturas falsas" : "se corta la señal"} tone={res.ok ? "ok" : "warn"} />}
          <Fila y={26} title="Puntos de ancho por alto" name="tamaño" options={SIZE.map(([w, h]) => `${w} × ${h}`)} active={size} onPick={(k) => change({ size: k })} />
          <Fila y={74} title="Bits para cada punto" name="bits" options={DEPTH.map(String)} active={depth} onPick={(k) => change({ depth: k })} />
          <Fila y={122} title="Compresión" name="compresión" options={PACK.map((p) => p.name)} active={pack} onPick={(k) => change({ pack: k })} />
          <Caption x={256} y={176} text="Prueba" />
          <SpecRow x={256} y={184} w={206} label="200 temperaturas" value={checked ? `${s.levels}` : "sin probar"} status={mark(checked, s.levels >= LEVELS)} />
          <SpecRow x={256} y={211} w={206} label="se ve el foco" value={checked ? (size > 0 ? "sí" : "no") : "sin probar"} status={mark(checked, size > 0)} />
          <SpecRow x={256} y={238} w={206} label="valores exactos" value={checked ? (pack < 2 ? "sí" : "no") : "sin probar"} status={mark(checked, pack < 2)} />
          <SpecRow x={256} y={265} w={206} label="llega en 60 s" value={checked ? `${n(s.secs, 0)} s` : "sin probar"} status={mark(checked, s.secs <= PASS)} />
        </>
      )}
    </Lienzo>
  );
}

const HOJAS: Hoja[] = [
  {
    eyebrow: "sistema binario",
    title: "Cada posición vale el doble",
    say: "Es el mismo truco que usas con unidades, decenas y centenas, pero de dos en dos.",
    doubt: ["¿Por qué solo 0 y 1?", "Porque en un circuito es fácil distinguir dos estados, con tensión o sin ella. Con diez sería mucho más fácil equivocarse."],
    steps: [
      <p key="a">Un <strong>bit</strong> es un 0 o un 1. Cada posición vale el doble que la de su derecha.</p>,
      <div key="b">
        <p>Se suman las posiciones que tienen un 1.</p>
        <Formula tex={String.raw`10110_2 = 22`} />
        <p>Con <em>n</em> bits hay 2<sup>n</sup> valores. Un byte son 8 bits: 256 valores.</p>
      </div>,
    ],
    scene: (beat) => <BinaryScene beat={beat} />,
  },
  {
    eyebrow: "conversión",
    title: "Dividir entre 2 y mirar el resto",
    say: "El primer resto dice si el número es par o impar: es la última cifra.",
    steps: [
      <p key="a">Para pasar un número a binario se divide entre 2 hasta llegar a 0. Cada <strong>resto</strong> es un bit.</p>,
      <div key="b">
        <p>Los restos se leen del último al primero.</p>
        <Formula tex={String.raw`1101_2 = 8 + 4 + 1 = 13`} />
      </div>,
    ],
    scene: (beat) => <DivideScene beat={beat} />,
  },
  {
    eyebrow: "texto, imagen y sonido",
    title: "Todo acaba en números",
    say: "Un archivo ocupa lo que ocupan sus números. Por eso puedes calcular su tamaño antes de crearlo.",
    doubt: ["¿Qué hace comprimir?", "Sin pérdida, escribe lo mismo con menos bits y se recupera igual. Con pérdida, elimina detalles que apenas se notan."],
    steps: [
      <p key="a">Una tabla da un número a cada carácter. La más usada es <strong>Unicode</strong>.</p>,
      <div key="b">
        <p>Una imagen guarda el color de cada punto: rojo, verde y azul, con un byte cada uno.</p>
        <Formula tex={String.raw`800 \cdot 600 \cdot 3 = 1\,440\,000\ \text{B}`} />
      </div>,
      <Note key="c" tone="blue">Un sonido se mide muchas veces por segundo. En un CD, 44&nbsp;100, con 16&nbsp;bits en cada muestra y canal.</Note>,
    ],
    scene: (beat) => <NumbersScene beat={beat} />,
  },
];

const RETO: Reto<State> = {
  eyebrow: "un globo sonda",
  title: "Una foto que llegue a tiempo",
  say: "La radio del globo es muy lenta. No cabe la mejor foto posible, sino la que hace falta.",
  pista: "Con n bits hay 2 elevado a n valores. Busca los bits justos para 200 temperaturas y ajusta después el resto.",
  lead: <>La foto debe distinguir 200 temperaturas exactas y mostrar el foco. Hay 60&nbsp;s para enviarla.</>,
  hint: "Elige el tamaño, los bits de cada punto y la compresión. Sin pérdida, los datos se quedan en la mitad.",
  action: "Enviar la foto",
  scene: (state, change) => <BalloonScene state={state} change={change} />,
};

export default function L42Datos() {
  return <Leccion id="tec1b-42" title="Representación de datos" initial={INITIAL} validate={validate} check={checkShot} hojas={HOJAS} reto={RETO} />;
}
